import AVFoundation
import CoreHaptics
import SwiftUI
import UIKit
import WebKit

@main
struct BazaarGoldApp: App {
    init() {
        // Telefon sessizdeyken oyun da susar, arkada çalan müziği kesmez.
        try? AVAudioSession.sharedInstance().setCategory(.ambient)
    }
    var body: some Scene {
        WindowGroup {
            OyunGorunumu()
                .ignoresSafeArea()
                .statusBarHidden(true)
                .persistentSystemOverlays(.hidden)
                .defersSystemGestures(on: .all)
        }
    }
}

/// Oyun dosyalarını uygulamanın içinden `bazaargold://localhost/` adresiyle sunar.
/// Böylece ses dosyaları ve kayıt, internet olmadan web sürümündeki gibi çalışır.
final class DosyaSunucusu: NSObject, WKURLSchemeHandler {
    private let turler = ["html": "text/html", "js": "text/javascript", "woff2": "font/woff2", "mp3": "audio/mpeg",
                          "m4a": "audio/mp4", "wav": "audio/wav", "webp": "image/webp"]

    func webView(_ webView: WKWebView, start task: WKURLSchemeTask) {
        guard let url = task.request.url, let kok = Bundle.main.resourceURL?.standardizedFileURL else { return }
        let yol = url.path.isEmpty || url.path == "/" ? "index.html" : String(url.path.dropFirst())
        let dosya = kok.appendingPathComponent(yol).standardizedFileURL
        let tur = turler[dosya.pathExtension.lowercased()]
        let veri = tur != nil && dosya.path.hasPrefix(kok.path + "/") ? try? Data(contentsOf: dosya) : nil
        let basliklar = ["Content-Type": tur ?? "text/plain", "Content-Length": String(veri?.count ?? 0), "Cache-Control": "no-store"]
        guard let yanit = HTTPURLResponse(url: url, statusCode: veri == nil ? 404 : 200, httpVersion: "HTTP/1.1", headerFields: basliklar) else { return }
        task.didReceive(yanit)
        task.didReceive(veri ?? Data())
        task.didFinish()
    }

    func webView(_ webView: WKWebView, stop task: WKURLSchemeTask) {}
}

/// Oyunun gönderdiği vuruşları titreşime çevirir. Desenler js/titresim.js içindedir.
final class Titresim: NSObject, WKScriptMessageHandler {
    private var motor: CHHapticEngine?
    private(set) var sayi = 0

    override init() {
        super.init()
        guard CHHapticEngine.capabilitiesForHardware().supportsHaptics else { return }
        motor = try? CHHapticEngine()
        motor?.playsHapticsOnly = true
        motor?.isAutoShutdownEnabled = true
        motor?.resetHandler = { [weak self] in try? self?.motor?.start() }
    }

    func userContentController(_ denetci: WKUserContentController, didReceive ileti: WKScriptMessage) {
        guard let vuruslar = ileti.body as? [[Double]] else { return }
        sayi += 1
        guard let motor else { return }
        let olaylar = vuruslar.filter { $0.count == 4 }.map { v in
            CHHapticEvent(eventType: v[1] > 0 ? .hapticContinuous : .hapticTransient,
                          parameters: [.init(parameterID: .hapticIntensity, value: Float(v[2])),
                                       .init(parameterID: .hapticSharpness, value: Float(v[3]))],
                          relativeTime: v[0], duration: v[1])
        }
        do {
            try motor.start()
            try motor.makePlayer(with: CHHapticPattern(events: olaylar, parameters: [])).start(atTime: CHHapticTimeImmediate)
        } catch {}
    }
}

struct OyunGorunumu: UIViewRepresentable {
    func makeCoordinator() -> Koordinator { Koordinator() }

    func makeUIView(context: Context) -> WKWebView {
        let ayar = WKWebViewConfiguration()
        ayar.setURLSchemeHandler(DosyaSunucusu(), forURLScheme: "bazaargold")
        ayar.allowsInlineMediaPlayback = true
        // Oyunun sesi dokunuş beklemeden açılabilsin.
        ayar.mediaTypesRequiringUserActionForPlayback = []
        ayar.websiteDataStore = .default()
        ayar.userContentController.add(context.coordinator.titresim, name: "titre")
        let web = WKWebView(frame: .zero, configuration: ayar)
        web.navigationDelegate = context.coordinator
        web.isOpaque = false
        web.backgroundColor = UIColor(red: 0.039, green: 0.2, blue: 0.169, alpha: 1)
        web.scrollView.contentInsetAdjustmentBehavior = .never
        web.scrollView.isScrollEnabled = false
        web.scrollView.bounces = false
        web.allowsLinkPreview = false
        context.coordinator.web = web
        context.coordinator.ac(web)
        return web
    }

    func updateUIView(_ web: WKWebView, context: Context) {}

    final class Koordinator: NSObject, WKNavigationDelegate {
        weak var web: WKWebView?
        let titresim = Titresim()
        private var yonTakibi: NSKeyValueObservation?

        override init() {
            super.init()
            let merkez = NotificationCenter.default
            UIDevice.current.beginGeneratingDeviceOrientationNotifications()
            merkez.addObserver(forName: UIDevice.orientationDidChangeNotification, object: nil, queue: .main) { [weak self] _ in
                for sure in [0.1, 0.8] { DispatchQueue.main.asyncAfter(deadline: .now() + sure) { self?.adaYaniBildir() } }
            }
            merkez.addObserver(forName: UIApplication.didBecomeActiveNotification, object: nil, queue: .main) { [weak self] _ in self?.sesiUyandir(); self?.adaYaniBildir() }
            merkez.addObserver(forName: AVAudioSession.interruptionNotification, object: nil, queue: .main) { [weak self] not in
                guard let ham = not.userInfo?[AVAudioSessionInterruptionTypeKey] as? UInt,
                      AVAudioSession.InterruptionType(rawValue: ham) == .ended else { return }
                self?.sesiUyandir()
            }
        }

        // Dinamik ada ya da çentik ekranın hangi yanında, oyuna söyler. Oyun o yanı boş bırakır.
        private func adaYaniBildir() {
            guard let sahne = web?.window?.windowScene else { return }
            if yonTakibi == nil {
                yonTakibi = sahne.observe(\.effectiveGeometry) { [weak self] _, _ in DispatchQueue.main.async { self?.adaYaniBildir() } }
            }
            let yan = sahne.interfaceOrientation == .landscapeLeft ? "sag" : "sol"
            web?.evaluateJavaScript("typeof adaYeri==='function'&&adaYeri('\(yan)');0", completionHandler: nil)
        }

        private func sesiUyandir() {
            try? AVAudioSession.sharedInstance().setActive(true)
            web?.evaluateJavaScript("typeof Ses!=='undefined'&&Ses.acik&&Ses.devam();0", completionHandler: nil)
        }

        func ac(_ web: WKWebView) {
            guard let url = URL(string: "bazaargold://localhost/index.html") else { return }
            web.load(URLRequest(url: url))
        }

        func webView(_ webView: WKWebView, didFinish navigation: WKNavigation!) {
            adaYaniBildir()
            #if DEBUG
            dene(webView)
            #endif
        }

        #if DEBUG
        // Simülatör denemesi: oyun açıldı mı, kayıt ve dosyalar çalışıyor mu, derleme kaydına yazar. Sonra ekranı ters çevirip adaya bakar.
        private func dene(_ webView: WKWebView) {
            DispatchQueue.main.asyncAfter(deadline: .now() + 6) {
                webView.window?.windowScene?.requestGeometryUpdate(.iOS(interfaceOrientations: .landscapeLeft)) { print("TERS HATA", $0) }
            }
            DispatchQueue.main.asyncAfter(deadline: .now() + 9) {
                webView.evaluateJavaScript("JSON.stringify({ADA,yan:adaYani,en:innerWidth,ox,ex})") { v, _ in
                    print("TERS", v ?? "yok", "arayuz", webView.window?.windowScene?.interfaceOrientation.rawValue ?? -1); fflush(stdout)
                }
                webView.window?.windowScene?.requestGeometryUpdate(.iOS(interfaceOrientations: .landscapeRight))
            }
            DispatchQueue.main.asyncAfter(deadline: .now() + 14) {
                let js = """
                const once=localStorage.getItem('deneme');localStorage.setItem('deneme','1');
                const yanit=async(d)=>fetch(d).then(async r=>r.status+'/'+(await r.arrayBuffer()).byteLength).catch(e=>String(e));
                const resim=await yanit('gorsel/taki-0.webp'),yazi=await yanit('font/baslik-latin.woff2');
                const giris=G.ekran;yeniOyun(3);dukkanAc();for(let i=0;i<120;i++){G.sn+=1/30;guncel(1/30)}ciz();
                const p=g0.getImageData(cv.width/2,cv.height/2,1,1).data;Ses.basla();await new Promise(r=>setTimeout(r,4000));
                const ses={ac:Ses.ac?.state||'yok',yuklenen:Object.keys(Ses.buf).length,dongu:Object.keys(Ses.dongu).filter(k=>Ses.dongu[k].w).length,acik:Ses.acik};
                Titre.el=performance.now()/1000;Titre.cal('koy');Titre.cal('muhur');G.pen='ayar';ciz();const ayar=BTN.length;G.pen='basarim';ciz();G.pen=null;let takili=0;for(const h of HAM)if(h)takili++;sakla();
                return JSON.stringify({titre:Titre.var(),ayarSatir:ayar-1,basarim:BASARIM.length,giris,ekran:G.ekran,en:innerWidth,boy:innerHeight,rot,H,ada:ADA,yan:adaYani,pay:getComputedStyle(document.getElementById('guvenli')).padding,yaziTipi:document.fonts.check('30px "BG Baslik"'),resim,yazi,takili,ses,piksel:[...p],kayit:(localStorage.getItem(KAYIT)||'').length,oncekiAcilis:once});
                """
                webView.callAsyncJavaScript(js, arguments: [:], in: nil, in: .page) { sonuc in
                    switch sonuc {
                    case .success(let v): print("DENEME", v, "arayuz", webView.window?.windowScene?.interfaceOrientation.rawValue ?? -1, "titresim", self.titresim.sayi); case .failure(let e): print("DENEME HATA", e)
                    }
                    fflush(stdout)
                }
            }
        }
        #endif

        // iOS belleği boşaltırsa oyun yeniden açılır, kayıt yerinde durur.
        func webViewWebContentProcessDidTerminate(_ webView: WKWebView) { ac(webView) }

        func webView(_ webView: WKWebView, decidePolicyFor navigationAction: WKNavigationAction,
                     decisionHandler: @escaping (WKNavigationActionPolicy) -> Void) {
            decisionHandler(navigationAction.request.url?.scheme == "bazaargold" ? .allow : .cancel)
        }
    }
}
