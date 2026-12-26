import Cocoa
import WebKit
import UniformTypeIdentifiers

final class Parallax:NSObject,NSApplicationDelegate,WKUIDelegate,WKNavigationDelegate,WKScriptMessageHandler {
    var window:NSWindow!
    var web:WKWebView!
    let test=CommandLine.arguments.contains("--verify")
    func applicationDidFinishLaunching(_ n:Notification){
        let menu=NSMenu()
        func group(_ name:String,_ items:[(String,Selector,String)]) {
            let child=NSMenu(title:name)
            for (title,selector,key) in items {child.addItem(withTitle:title,action:selector,keyEquivalent:key)}
            let item=NSMenuItem();item.submenu=child;menu.addItem(item)
        }
        group("Parallax",[("退出比照",#selector(NSApplication.terminate(_:)),"q")])
        group("编辑",[("粘贴",#selector(NSText.paste(_:)),"v"),("复制",#selector(NSText.copy(_:)),"c")])
        NSApp.mainMenu=menu
        let config=WKWebViewConfiguration()
        config.websiteDataStore = .nonPersistent()
        config.userContentController.add(self,name:"savePNG")
        web=WKWebView(frame:NSRect(x:0,y:0,width:1100,height:760),configuration:config)
        web.uiDelegate=self;web.navigationDelegate=self
        window=NSWindow(contentRect:web.frame,styleMask:[.titled,.closable,.miniaturizable,.resizable],backing:.buffered,defer:false)
        window.title="比照   ·   Parallax";window.contentView=web;window.minSize=NSSize(width:740,height:610)
        window.isReleasedWhenClosed=false;window.center()
        if !test {window.makeKeyAndOrderFront(nil);NSApp.activate(ignoringOtherApps:true)}
        guard let url=Bundle.main.url(forResource:"Parallax",withExtension:"html"),let html=try? String(contentsOf:url,encoding:.utf8) else{exit(1)}
        web.loadHTMLString(html,baseURL:nil)
        if test {DispatchQueue.main.asyncAfter(deadline:.now()+15){exit(9)}}
    }
    func applicationShouldTerminateAfterLastWindowClosed(_ sender:NSApplication)->Bool{true}
    func webView(_ webView:WKWebView,decidePolicyFor action:WKNavigationAction,decisionHandler:@escaping(WKNavigationActionPolicy)->Void){
        decisionHandler(action.request.url?.absoluteString=="about:blank" ? .allow:.cancel)
    }
    func webView(_ w:WKWebView,didFinish navigation:WKNavigation!){
        guard test else{return}
        w.evaluateJavaScript("selfTest()") {value,error in
            guard value as? Bool == true else{print(String(describing:error));exit(2)}
            w.evaluateJavaScript("exportCanvas().toDataURL('image/png').split(',')[1]"){value,error in
                guard let text=value as? String,let png=Data(base64Encoded:text),let result=NSBitmapImageRep(data:png) else{print("Invalid PNG");exit(3)}
                guard result.pixelsWide==480,result.pixelsHigh==300,result.samplesPerPixel==4,result.bitsPerSample==8 else{exit(3)}
                // Compare encoded samples, without display profile conversion.
                var raw=[Int](repeating:0,count:4)
                result.getPixel(&raw,atX:80,y:90)
                guard raw == [255,117,51,255] else{print(raw);exit(4)}
                try! png.write(to:URL(fileURLWithPath:FileManager.default.currentDirectoryPath+"/parallax-test.png"))
                print("PASS WebKit launch, 8000 changed pixels, threshold, offset, lens, PNG");exit(0)
            }
        }
    }
    func webView(_ w:WKWebView,runOpenPanelWith p:WKOpenPanelParameters,initiatedByFrame f:WKFrameInfo,completionHandler:@escaping([URL]?)->Void){
        let box=NSOpenPanel();box.allowedContentTypes=[.png,.jpeg,.webP];box.allowsMultipleSelection=true
        box.beginSheetModal(for:window){response in completionHandler(response == .OK ? box.urls:nil)}
    }
    func webView(_ w:WKWebView,runJavaScriptAlertPanelWithMessage message:String,initiatedByFrame f:WKFrameInfo,completionHandler:@escaping()->Void){
        let a=NSAlert();a.messageText="比照";a.informativeText=message;a.beginSheetModal(for:window){_ in completionHandler()}
    }
    func webView(_ w:WKWebView,runJavaScriptConfirmPanelWithMessage message:String,initiatedByFrame f:WKFrameInfo,completionHandler:@escaping(Bool)->Void){
        let a=NSAlert();a.messageText=message;a.addButton(withTitle:"移除");a.addButton(withTitle:"取消")
        a.beginSheetModal(for:window){result in completionHandler(result == .alertFirstButtonReturn)}
    }
    func userContentController(_ c:WKUserContentController,didReceive message:WKScriptMessage){
        guard message.frameInfo.isMainFrame,message.name=="savePNG",let text=message.body as? String,
              let data=Data(base64Encoded:text),data.starts(with:[137,80,78,71,13,10,26,10]) else{return}
        let dialog=NSSavePanel();dialog.allowedContentTypes=[.png];dialog.nameFieldStringValue="Parallax-\(Int(Date().timeIntervalSince1970)).png"
        dialog.beginSheetModal(for:window){response in
            guard response == .OK,let url=dialog.url else{return}
            do {try data.write(to:url,options:.atomic)}
            catch {NSApp.presentError(error)}
        }
    }
}
let app=NSApplication.shared,delegate=Parallax()
app.setActivationPolicy(.regular);app.delegate=delegate;app.run()
