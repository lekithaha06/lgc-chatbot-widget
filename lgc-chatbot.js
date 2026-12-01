/* LGC Chatbot v3 (FAQ + AI) - Le Gia Techco (legiatechco.com) */
(function () {
  if (window.__lgcChat) return;
  window.__lgcChat = true;

  var PHONE = "0904933148", PHONE_FMT = "0904 933 148", ZALO = "https://zalo.me/" + PHONE;
  var NAVY = "#002f98", BLUE = "#0b5ed7";
  var API = "https://lgc-chat.kietle17072006.workers.dev/";
  var hist = [], busy = false, rot = 0;

  function track(name, params) {
    try { if (typeof window.gtag === "function") window.gtag("event", name, params || {}); } catch (e) {}
  }
  function store(k, v) { try { if (v === undefined) return sessionStorage.getItem(k); sessionStorage.setItem(k, v); } catch (e) {} return null; }

  var CTA = "<div class='lgc-act'><a class='lgc-call' href='tel:" + PHONE + "'>📞 Gọi " + PHONE_FMT + "</a><a class='lgc-zalo' href='" + ZALO + "' target='_blank' rel='noopener'>Chat Zalo</a></div>";

  var FAQ = [
    { q: "Báo giá sản phẩm", k: ["bao gia", "gia", "bao nhieu", "gia ca", "chi phi"], cta: 1,
      a: "Để nhận báo giá nhanh, bạn vui lòng cho biết <b>tên/mã sản phẩm, hãng và số lượng</b>. Bạn có thể gọi hotline, nhắn Zalo hoặc điền form báo giá trên website. Giá phụ thuộc vào model và số lượng nên bên mình báo giá theo từng yêu cầu." },
    { q: "Sản phẩm chính hãng?", k: ["chinh hang", "hang that", "hang gia", "co that", "nguon goc", "xuat xu", "nhap khau", "co co cq", "co/cq", "cocq"],
      a: "Sản phẩm bên mình là hàng <b>chính hãng, nhập khẩu</b>, có chứng từ đi kèm. Bạn có thể liên hệ để được tư vấn về giấy tờ cho từng đơn hàng cụ thể." },
    { q: "Giao hàng toàn quốc", k: ["giao hang", "van chuyen", "ship", "toan quoc", "thoi gian giao", "nhan hang", "gui hang"], cta: 1,
      a: "Bên mình <b>giao hàng toàn quốc</b>. Thời gian và phí vận chuyển tuỳ theo địa chỉ nhận và sản phẩm, vui lòng cho biết địa chỉ khi liên hệ để được báo cụ thể." },
    { q: "Bảo hành", k: ["bao hanh", "doi tra", "loi", "hong", "sua chua", "hau mai"],
      a: "Sản phẩm được <b>bảo hành 12–36 tháng</b> tùy hãng và từng dòng sản phẩm. Vui lòng liên hệ hotline <b>" + PHONE_FMT + "</b> để biết thời hạn bảo hành và điều kiện đổi trả của sản phẩm bạn quan tâm." },
    { q: "Thanh toán", k: ["thanh toan", "chuyen khoan", "tien mat", "hoa don", "vat", "xuat hoa don", "cong no"],
      a: "Bên mình hỗ trợ thanh toán linh hoạt và có thể xuất hóa đơn cho doanh nghiệp. Chi tiết hình thức thanh toán, công nợ vui lòng trao đổi trực tiếp với nhân viên kinh doanh qua <b>" + PHONE_FMT + "</b>." },
    { q: "Tư vấn chọn sản phẩm", k: ["tu van", "chon", "phu hop", "thay the", "tuong duong", "bien tan", "plc", "hmi", "thuy luc", "may bom", "van cong nghiep", "thiet bi", "san pham"], cta: 1,
      a: "Bên mình cung cấp <b>biến tần, PLC, HMI, thiết bị thủy lực, máy bơm, van công nghiệp</b>. Bạn gửi mã sản phẩm đang dùng hoặc thông số cần thiết (điện áp, dòng điện, ứng dụng), kỹ thuật bên mình sẽ tư vấn model phù hợp hoặc tương đương." },
    { q: "Địa chỉ / Liên hệ", k: ["dia chi", "o dau", "lien he", "so dien thoai", "sdt", "hotline", "zalo", "email", "gio lam", "mo cua", "van phong"], cta: 1,
      a: "<b>Công ty TNHH Thiết Bị Công Nghệ Lê Gia</b> (Lê Gia Techco)<br>📍 16A/11/2G Nguyễn Tuyển, P. Bình Trưng Tây, TP. Thủ Đức, TP. Hồ Chí Minh<br>✉️ legiatechco.info@gmail.com<br>🕖 Thứ 2 – Thứ 7, 7:30 – 17:30" }
  ];
  var FALLBACK = { a: "Cảm ơn bạn. Câu hỏi này cần nhân viên hỗ trợ trực tiếp, bạn vui lòng liên hệ để được tư vấn nhanh nhất.", cta: 1, topic: "fallback" };
  var HELLO = { a: "Xin chào! Bạn cần hỗ trợ về báo giá, giao hàng, bảo hành hay tư vấn sản phẩm? Bạn có thể chọn nhanh bên dưới hoặc nhập câu hỏi.", topic: "hello" };

  function norm(s) {
    return String(s).toLowerCase().replace(/đ/g, "d").normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9\/ ]/g, " ").replace(/\s+/g, " ").trim();
  }
  function answer(text) {
    var t = " " + norm(text) + " ", best = null, score = 0;
    if (/^ ?(xin chao|chao|hello|hi|alo|helo)( |$)/.test(t) && t.trim().split(" ").length <= 4) return HELLO;
    FAQ.forEach(function (f) {
      var s = 0;
      f.k.forEach(function (w) { if (t.indexOf(" " + w + " ") > -1 || (w.length > 4 && t.indexOf(w) > -1)) s += w.length; });
      if (s > score) { score = s; best = f; }
    });
    return best || FALLBACK;
  }
  function isOnline() {
    try {
      var p = new Date(new Date().toLocaleString("en-US", { timeZone: "Asia/Ho_Chi_Minh" }));
      var d = p.getDay(), m = p.getHours() * 60 + p.getMinutes();
      return d >= 1 && d <= 6 && m >= 450 && m <= 1050;
    } catch (e) { return true; }
  }

  var ICON_CHAT = "<svg viewBox='0 0 24 24' width='28' height='28' fill='#fff' aria-hidden='true'><path d='M12 3C6.5 3 2 6.9 2 11.7c0 2.6 1.3 4.9 3.4 6.5L4.7 21l3.4-1.8c1.2.4 2.4.5 3.9.5 5.5 0 10-3.9 10-8.7S17.5 3 12 3z'/><circle cx='8' cy='11.7' r='1.3' fill='" + BLUE + "'/><circle cx='12' cy='11.7' r='1.3' fill='" + BLUE + "'/><circle cx='16' cy='11.7' r='1.3' fill='" + BLUE + "'/></svg>";
  var ICON_SEND = "<svg viewBox='0 0 24 24' width='20' height='20' style='flex:none;min-width:20px' fill='#fff' aria-hidden='true'><path d='M3.4 20.4l17.5-7.5a1 1 0 000-1.8L3.4 3.6a1 1 0 00-1.4 1.2L4 11l9 1-9 1-2 6.2a1 1 0 001.4 1.2z'/></svg>";

  var css = [
    ".lgc-root,.lgc-root *{box-sizing:border-box}",
    ".lgc-root{font:14px/1.5 -apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Arial,sans-serif;color:#1f2937}",
    ".lgc-b{position:fixed;right:20px;bottom:20px;z-index:99998;width:60px;height:60px;border-radius:50%;border:0;padding:0;background:linear-gradient(135deg," + NAVY + "," + BLUE + ");cursor:pointer;display:flex;align-items:center;justify-content:center;box-shadow:0 6px 20px rgba(0,47,152,.45);transition:transform .2s}",
    ".lgc-b:hover{transform:scale(1.08)}.lgc-b:focus-visible,.lgc-f button:focus-visible,.lgc-x:focus-visible{outline:3px solid #93c5fd;outline-offset:2px}",
    ".lgc-b.pulse::after{content:'';position:absolute;inset:0;border-radius:50%;border:2px solid " + BLUE + ";animation:lgcp 2s infinite}",
    "@keyframes lgcp{0%{transform:scale(1);opacity:.8}100%{transform:scale(1.6);opacity:0}}",
    ".lgc-dot{position:absolute;top:2px;right:2px;width:14px;height:14px;border-radius:50%;background:#ef4444;border:2px solid #fff}",
    ".lgc-tip{position:fixed;right:90px;bottom:30px;z-index:99998;background:#fff;border-radius:12px;padding:10px 30px 10px 14px;box-shadow:0 6px 24px rgba(0,0,0,.2);max-width:240px;cursor:pointer;display:none;font-size:13px;animation:lgcin .3s}",
    ".lgc-tip.s{display:block}.lgc-tip b{color:" + NAVY + "}.lgc-tip i{position:absolute;right:8px;top:4px;font-style:normal;color:#9ca3af;font-size:18px}",
    ".lgc-w{position:fixed;right:20px;bottom:92px;z-index:99999;width:370px;max-width:calc(100vw - 24px);height:560px;max-height:calc(100vh - 112px);background:#fff;border-radius:16px;box-shadow:0 12px 40px rgba(0,0,0,.28);display:none;flex-direction:column;overflow:hidden}",
    ".lgc-w.o{display:flex;animation:lgcin .25s ease-out}",
    "@keyframes lgcin{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}",
    ".lgc-h{background:linear-gradient(135deg," + NAVY + "," + BLUE + ");color:#fff;padding:14px 16px;display:flex;align-items:center;gap:12px}",
    ".lgc-av img{position:absolute;width:132px;height:47.5px;max-width:none;left:-43px;top:5px}.lgc-av{width:46px;height:46px;position:relative;overflow:hidden;border-radius:50%;background:#fff;color:" + NAVY + ";font-weight:800;display:flex;align-items:center;justify-content:center;flex:none;font-size:15px}",
    ".lgc-ht{flex:1;min-width:0}.lgc-ht strong{display:block;font-size:15px;line-height:1.2}",
    ".lgc-st{font-size:12px;opacity:.95;display:flex;align-items:center;gap:6px;margin-top:2px}.lgc-st:before{content:'';width:8px;height:8px;border-radius:50%;background:#9ca3af}.lgc-st.on:before{background:#22c55e}",
    ".lgc-x{background:rgba(255,255,255,.18);border:0;color:#fff;width:30px;height:30px;border-radius:50%;font-size:20px;line-height:1;cursor:pointer;flex:none}.lgc-x:hover{background:rgba(255,255,255,.32)}",
    ".lgc-m{flex:1;overflow-y:auto;padding:14px;background:#f4f7fc;scroll-behavior:smooth}",
    ".lgc-r{margin:0 0 10px;padding:9px 12px;border-radius:14px;max-width:86%;word-wrap:break-word;animation:lgcin .25s}",
    ".lgc-r.bot{background:#fff;border:1px solid #e3e9f3;border-top-left-radius:4px;box-shadow:0 1px 2px rgba(0,0,0,.04)}",
    ".lgc-r.me{background:linear-gradient(135deg," + NAVY + "," + BLUE + ");color:#fff;margin-left:auto;border-top-right-radius:4px}",
    ".lgc-r a{color:" + BLUE + "}.lgc-r b{color:" + NAVY + "}.lgc-r.me a,.lgc-r.me b{color:#fff}",
    ".lgc-ty{display:inline-flex;gap:4px;padding:12px 14px}.lgc-ty span{width:7px;height:7px;border-radius:50%;background:#9ca3af;animation:lgcb 1s infinite}.lgc-ty span:nth-child(2){animation-delay:.15s}.lgc-ty span:nth-child(3){animation-delay:.3s}",
    "@keyframes lgcb{0%,60%,100%{transform:translateY(0);opacity:.5}30%{transform:translateY(-4px);opacity:1}}",
    ".lgc-act{display:flex;gap:8px;margin:0 0 10px;flex-wrap:wrap}.lgc-act a{flex:1;min-width:120px;text-align:center;text-decoration:none;padding:9px 10px;border-radius:10px;font-weight:600;font-size:13px}",
    ".lgc-act .lgc-call{background:#16a34a;color:#fff}.lgc-act .lgc-zalo{background:#0068ff;color:#fff}.lgc-act a:hover{filter:brightness(1.08)}",
    ".lgc-chips{display:flex;flex-wrap:wrap;gap:7px;margin:0 0 10px}",
    ".lgc-chips button{border:1px solid " + BLUE + ";background:#fff;color:" + BLUE + ";border-radius:16px;padding:6px 12px;font-size:13px;cursor:pointer;transition:all .15s;font-family:inherit}",
    ".lgc-chips button:hover{background:" + BLUE + ";color:#fff}",
    ".lgc-f{display:flex;align-items:center;gap:8px;padding:10px 12px;border-top:1px solid #e3e9f3;background:#fff}",
    ".lgc-f input{flex:1;min-width:0;border:1px solid #d5deec;border-radius:20px;padding:10px 14px;font-size:14px;outline:0;font-family:inherit;background:#f9fbfe;color:#1f2937}.lgc-f input:disabled{opacity:.6}.lgc-f input:focus{border-color:" + BLUE + ";background:#fff}",
    ".lgc-f button{flex:none;width:40px;height:40px;border:0;border-radius:50%;background:" + BLUE + ";cursor:pointer;display:flex;align-items:center;justify-content:center}.lgc-f button:hover{background:" + NAVY + "}",
    ".lgc-ft{text-align:center;font-size:11px;color:#9ca3af;padding:0 0 8px;background:#fff}",
    "@media (max-width:480px){.lgc-w{right:0;left:0;bottom:0;width:100%;max-width:none;height:88vh;max-height:none;border-radius:16px 16px 0 0}.lgc-b{right:14px;bottom:14px}.lgc-tip{right:84px;bottom:24px}.lgc-root.open .lgc-b{display:none}}",
    "@media (prefers-reduced-motion:reduce){.lgc-root *{animation:none!important;transition:none!important}}"
  ].join("");
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  var root = document.createElement("div"); root.className = "lgc-root";
  root.innerHTML =
    "<button class='lgc-b pulse' aria-label='Mở chat hỗ trợ'>" + ICON_CHAT + "<span class='lgc-dot'></span></button>" +
    "<div class='lgc-tip'>Cần <b>báo giá nhanh</b>? Chat với Lê Gia Techco ngay<i>×</i></div>" +
    "<div class='lgc-w' role='dialog' aria-label='Chat hỗ trợ Lê Gia Techco'>" +
      "<div class='lgc-h'><div class='lgc-av'><img src='https://legiatechco.com/logo/2788/Logo.png' alt='Lê Gia Techco'></div><div class='lgc-ht'><strong>Lê Gia Techco</strong><div class='lgc-st'></div></div><button class='lgc-x' aria-label='Đóng chat'>×</button></div>" +
      "<div class='lgc-m' aria-live='polite'></div>" +
      "<form class='lgc-f'><input type='text' placeholder='Nhập câu hỏi của bạn...' maxlength='200' aria-label='Nhập câu hỏi'><button type='submit' aria-label='Gửi'>" + ICON_SEND + "</button></form>" +
      "<div class='lgc-ft'>Hotline " + PHONE_FMT + " · T2–T7, 7:30–17:30</div>" +
    "</div>";
  document.body.appendChild(root);
  var btn = root.querySelector(".lgc-b"), dot = root.querySelector(".lgc-dot"), tip = root.querySelector(".lgc-tip"),
      w = root.querySelector(".lgc-w"), m = root.querySelector(".lgc-m"), f = root.querySelector("form"),
      inp = root.querySelector("input"), stEl = root.querySelector(".lgc-st");

  function setStatus() {
    var on = isOnline();
    stEl.className = "lgc-st" + (on ? " on" : "");
    stEl.textContent = on ? "Đang online · phản hồi nhanh" : "Ngoài giờ làm việc · hãy để lại câu hỏi hoặc nhắn Zalo";
  }
  setStatus();

  function scroll() { m.scrollTop = m.scrollHeight; }
  function add(html, who, raw) {
    var d = document.createElement("div"); d.className = "lgc-r " + who;
    if (raw) d.textContent = html; else d.innerHTML = html;
    m.appendChild(d); scroll(); return d;
  }
  function clearChips() { var c = m.querySelectorAll(".lgc-chips"); for (var i = 0; i < c.length; i++) c[i].parentNode.removeChild(c[i]); }
  function chips(list) {
    var box = document.createElement("div"); box.className = "lgc-chips";
    list.forEach(function (x) {
      var b = document.createElement("button"); b.type = "button"; b.textContent = x.q;
      b.onclick = function () { track("lgc_chat_quick", { topic: x.q }); ask(x.q, true); };
      box.appendChild(b);
    });
    m.appendChild(box); scroll();
  }
  function suggest(current) {
    var others = FAQ.filter(function (x) { return x !== current; });
    var i = current ? FAQ.indexOf(current) : -1, out = [];
    for (var n = 0; n < others.length && out.length < 4; n++) out.push(others[(Math.max(i, 0) + n) % others.length]);
    return current ? out.slice(0, 3) : FAQ;
  }
  function typing() {
    var ty = document.createElement("div"); ty.className = "lgc-r bot lgc-ty"; ty.innerHTML = "<span></span><span></span><span></span>";
    m.appendChild(ty); scroll(); return ty;
  }
  function plain(html) { return String(html).replace(/<br\s*\/?>/g, " ").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim(); }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
  function fmtAI(s) {
    return esc(s).replace(/\*\*/g, "").replace(/\n+/g, "<br>").replace(/0904[ .]?933[ .]?148/g, "<a href='tel:" + PHONE + "'>" + PHONE_FMT + "</a>");
  }
  function pick3() { var out = []; for (var i = 0; i < 3; i++) out.push(FAQ[(rot + i) % FAQ.length]); rot = (rot + 3) % FAQ.length; return out; }
  function setBusy(v) { busy = v; inp.disabled = v; if (!v && window.innerWidth > 480) inp.focus(); }
  function botSay(item) {
    var ty = typing();
    setTimeout(function () {
      m.removeChild(ty);
      add(item.a, "bot");
      hist.push({ role: "assistant", content: plain(item.a) });
      if (item.cta) { var c = document.createElement("div"); c.innerHTML = CTA; m.appendChild(c.firstChild); }
      chips(suggest(FAQ.indexOf(item) > -1 ? item : null));
      setBusy(false);
    }, 550);
  }
  function askAI(text) {
    setBusy(true);
    var ty = typing(), done = false;
    var ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctrl) ctrl.abort(); }, 16000);
    function fail() {
      if (done) return; done = true; clearTimeout(timer);
      m.removeChild(ty); track("lgc_chat_message", { topic: "faq_fallback" });
      botSay(answer(text));
    }
    fetch(API, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ messages: hist.slice(-8) }), signal: ctrl ? ctrl.signal : undefined })
      .then(function (r) { if (!r.ok) throw new Error("http"); return r.json(); })
      .then(function (d) {
        if (done) return;
        if (!d || !d.reply) throw new Error("empty");
        done = true; clearTimeout(timer);
        m.removeChild(ty);
        add(fmtAI(d.reply), "bot");
        hist.push({ role: "assistant", content: String(d.reply).slice(0, 500) });
        track("lgc_chat_message", { topic: "ai" });
        if (/0904|zalo|hotline|liên hệ/i.test(d.reply)) { var c = document.createElement("div"); c.innerHTML = CTA; m.appendChild(c.firstChild); }
        chips(pick3());
        setBusy(false);
      })
      .catch(fail);
  }
  function ask(text, quick) {
    if (busy) return;
    clearChips();
    add(text, "me", true);
    hist.push({ role: "user", content: text });
    if (quick) { setBusy(true); botSay(answer(text)); return; }
    askAI(text);
  }

  var opened = false;
  function open() {
    w.classList.add("o"); root.classList.add("open"); tip.classList.remove("s");
    btn.classList.remove("pulse"); dot.style.display = "none"; btn.setAttribute("aria-label", "Đóng chat hỗ trợ");
    store("lgc_open", "1");
    if (!opened) {
      opened = true; track("lgc_chat_open");
      add("Xin chào! Mình là trợ lý của <b>Lê Gia Techco</b> 👋<br>Bạn cần hỗ trợ về báo giá, giao hàng, bảo hành hay tư vấn sản phẩm?", "bot");
      chips(FAQ);
    }
    if (window.innerWidth > 480) setTimeout(function () { inp.focus(); }, 100);
  }
  function close() {
    w.classList.remove("o"); root.classList.remove("open"); btn.setAttribute("aria-label", "Mở chat hỗ trợ"); store("lgc_open", "0");
  }
  btn.onclick = function () { w.classList.contains("o") ? close() : open(); };
  root.querySelector(".lgc-x").onclick = close;
  tip.onclick = function (e) { if (e.target.tagName === "I") { tip.classList.remove("s"); } else { open(); } };
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && w.classList.contains("o")) close(); });
  f.onsubmit = function (e) { e.preventDefault(); if (busy) return; var v = inp.value.trim(); if (!v) return; inp.value = ""; ask(v, false); };
  root.addEventListener("click", function (e) {
    var a = e.target.closest ? e.target.closest("a") : null; if (!a) return;
    var h = a.getAttribute("href") || "";
    if (h.indexOf("tel:") === 0) track("lgc_chat_call"); else if (h.indexOf("zalo.me") > -1) track("lgc_chat_zalo");
  });

  if (store("lgc_open") === "1") { open(); }
  else if (!store("lgc_tip")) {
    setTimeout(function () { if (!w.classList.contains("o")) { tip.classList.add("s"); store("lgc_tip", "1"); setTimeout(function () { tip.classList.remove("s"); }, 12000); } }, 4000);
  }
})();
