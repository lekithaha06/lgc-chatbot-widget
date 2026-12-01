/* LGC FAQ Chatbot - Le Gia Techco (legiatechco.com) */
(function () {
  if (window.__lgcChat) return;
  window.__lgcChat = true;
  var PHONE = "0904933148", PHONE_FMT = "0904 933 148", ZALO = "https://zalo.me/" + PHONE;
  var FAQ = [
    { q: "Báo giá sản phẩm", k: ["bao gia", "gia", "bao nhieu", "gia ca", "chi phi"],
      a: "Để nhận báo giá nhanh, bạn vui lòng cho biết <b>tên/mã sản phẩm, hãng và số lượng</b>. Bạn có thể gọi hotline <b>" + PHONE_FMT + "</b>, nhắn Zalo hoặc điền form báo giá trên website. Giá phụ thuộc vào model và số lượng nên bên mình báo giá theo từng yêu cầu." },
    { q: "Sản phẩm chính hãng?", k: ["chinh hang", "hang that", "hang gia", "co that", "nguon goc", "xuat xu", "nhap khau", "co co cq", "co/cq", "cocq"],
      a: "Sản phẩm bên mình là hàng <b>chính hãng, nhập khẩu</b>, có chứng từ đi kèm. Bạn có thể liên hệ để được tư vấn về giấy tờ cho từng đơn hàng cụ thể." },
    { q: "Giao hàng toàn quốc", k: ["giao hang", "van chuyen", "ship", "toan quoc", "thoi gian giao", "nhan hang", "gui hang"],
      a: "Bên mình <b>giao hàng toàn quốc</b>. Thời gian và phí vận chuyển tuỳ theo địa chỉ nhận và sản phẩm, vui lòng cho biết địa chỉ khi liên hệ để được báo cụ thể." },
    { q: "Bảo hành", k: ["bao hanh", "doi tra", "loi", "hong", "sua chua", "hau mai"],
      a: "Sản phẩm được <b>bảo hành 12–36 tháng</b> tùy hãng và từng dòng sản phẩm. Vui lòng liên hệ hotline <b>" + PHONE_FMT + "</b> để biết thời hạn bảo hành và điều kiện đổi trả của sản phẩm bạn quan tâm." },
    { q: "Thanh toán", k: ["thanh toan", "chuyen khoan", "tien mat", "hoa don", "vat", "xuat hoa don", "cong no"],
      a: "Bên mình hỗ trợ thanh toán linh hoạt và có thể xuất hóa đơn cho doanh nghiệp. Chi tiết hình thức thanh toán, công nợ vui lòng trao đổi trực tiếp với nhân viên kinh doanh qua <b>" + PHONE_FMT + "</b>." },
    { q: "Tư vấn chọn sản phẩm", k: ["tu van", "chon", "phu hop", "thay the", "tuong duong", "bien tan", "plc", "hmi", "thuy luc", "may bom", "van cong nghiep", "thiet bi", "san pham"],
      a: "Bên mình cung cấp <b>biến tần, PLC, HMI, thiết bị thủy lực, máy bơm, van công nghiệp</b>. Bạn gửi mã sản phẩm đang dùng hoặc thông số cần thiết (điện áp, dòng điện, ứng dụng), kỹ thuật bên mình sẽ tư vấn model phù hợp hoặc tương đương." },
    { q: "Địa chỉ / Liên hệ", k: ["dia chi", "o dau", "lien he", "so dien thoai", "sdt", "hotline", "zalo", "email", "gio lam", "mo cua", "van phong"],
      a: "<b>Công ty TNHH Thiết Bị Công Nghệ Lê Gia</b> (Lê Gia Techco)<br>Địa chỉ: 16A/11/2G Nguyễn Tuyển, P. Bình Trưng Tây, TP. Thủ Đức, TP. Hồ Chí Minh<br>Email: legiatechco.info@gmail.com<br>Giờ làm việc: Thứ 2 – Thứ 7, 7:30 – 17:30<br>Hotline: <a href='tel:" + PHONE + "'>" + PHONE_FMT + "</a><br>Zalo: <a href='" + ZALO + "' target='_blank' rel='noopener'>Nhắn Zalo</a>" }
  ];
  var FALLBACK = "Cảm ơn bạn. Câu hỏi này cần nhân viên hỗ trợ trực tiếp. Bạn vui lòng gọi <a href='tel:" + PHONE + "'><b>" + PHONE_FMT + "</b></a> hoặc <a href='" + ZALO + "' target='_blank' rel='noopener'>nhắn Zalo</a> để được tư vấn nhanh nhất.";

  function norm(s) {
    return String(s).toLowerCase().replace(/đ/g, "d").normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9\/ ]/g, " ").replace(/\s+/g, " ").trim();
  }
  function answer(text) {
    var t = " " + norm(text) + " ", best = null, score = 0;
    if (/^ ?(xin chao|chao|hello|hi|alo|helo)( |$)/.test(t) && t.trim().split(" ").length <= 4) return "Xin chào! Bạn cần hỗ trợ về báo giá, giao hàng, bảo hành hay tư vấn sản phẩm? Bạn có thể chọn nhanh các mục bên dưới hoặc nhập câu hỏi.";
    FAQ.forEach(function (f) {
      var s = 0;
      f.k.forEach(function (w) { if (t.indexOf(" " + w + " ") > -1 || (w.length > 4 && t.indexOf(w) > -1)) s += w.length; });
      if (s > score) { score = s; best = f; }
    });
    return best ? best.a : FALLBACK;
  }

  var css = ".lgc-b{position:fixed;right:18px;bottom:18px;z-index:99998;width:56px;height:56px;border-radius:50%;border:0;background:#0b5ed7;color:#fff;font-size:26px;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.3)}" +
    ".lgc-w{position:fixed;right:18px;bottom:84px;z-index:99999;width:340px;max-width:calc(100vw - 24px);height:480px;max-height:calc(100vh - 110px);background:#fff;border-radius:12px;box-shadow:0 6px 28px rgba(0,0,0,.3);display:none;flex-direction:column;overflow:hidden;font:14px/1.45 Arial,sans-serif;color:#222}" +
    ".lgc-w.o{display:flex}.lgc-h{background:#0b5ed7;color:#fff;padding:10px 14px;font-weight:700;display:flex;justify-content:space-between;align-items:center}" +
    ".lgc-h span{cursor:pointer;font-size:20px;line-height:1}.lgc-m{flex:1;overflow-y:auto;padding:10px;background:#f3f6fb}" +
    ".lgc-r{margin:6px 0;padding:8px 10px;border-radius:10px;max-width:88%;word-wrap:break-word}.lgc-r.bot{background:#fff;border:1px solid #dde4ef}" +
    ".lgc-r.me{background:#0b5ed7;color:#fff;margin-left:auto}.lgc-r a{color:#0b5ed7}.lgc-r.me a{color:#fff}" +
    ".lgc-q{display:flex;flex-wrap:wrap;gap:6px;padding:6px 10px;background:#f3f6fb;max-height:84px;overflow-y:auto}" +
    ".lgc-q button{border:1px solid #0b5ed7;background:#fff;color:#0b5ed7;border-radius:14px;padding:4px 10px;font-size:12px;cursor:pointer}" +
    ".lgc-f{display:flex;border-top:1px solid #dde4ef}.lgc-f input{flex:1;border:0;padding:10px;font-size:14px;outline:0}" +
    ".lgc-f button{border:0;background:#0b5ed7;color:#fff;padding:0 16px;cursor:pointer}";
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  var box = document.createElement("div");
  box.innerHTML = "<button class='lgc-b' aria-label='Chat hỗ trợ'>💬</button>" +
    "<div class='lgc-w'><div class='lgc-h'>Hỗ trợ Lê Gia Techco<span>×</span></div><div class='lgc-m'></div><div class='lgc-q'></div>" +
    "<form class='lgc-f'><input type='text' placeholder='Nhập câu hỏi của bạn...' maxlength='200'><button type='submit'>Gửi</button></form></div>";
  document.body.appendChild(box);
  var btn = box.querySelector(".lgc-b"), w = box.querySelector(".lgc-w"), m = box.querySelector(".lgc-m"),
      q = box.querySelector(".lgc-q"), f = box.querySelector("form"), inp = box.querySelector("input");

  function add(html, who, raw) {
    var d = document.createElement("div"); d.className = "lgc-r " + who;
    if (raw) d.textContent = html; else d.innerHTML = html;
    m.appendChild(d); m.scrollTop = m.scrollHeight;
  }
  function ask(text) { add(text, "me", true); setTimeout(function () { add(answer(text), "bot"); }, 300); }
  FAQ.forEach(function (x) {
    var b = document.createElement("button"); b.type = "button"; b.textContent = x.q;
    b.onclick = function () { ask(x.q); }; q.appendChild(b);
  });
  var opened = false;
  function toggle() {
    w.classList.toggle("o");
    if (w.classList.contains("o") && !opened) {
      opened = true;
      add("Xin chào! Mình là trợ lý của <b>Lê Gia Techco</b>. Bạn cần hỗ trợ về báo giá, giao hàng, bảo hành hay tư vấn sản phẩm?", "bot");
    }
  }
  btn.onclick = toggle; box.querySelector(".lgc-h span").onclick = toggle;
  f.onsubmit = function (e) { e.preventDefault(); var v = inp.value.trim(); if (!v) return; inp.value = ""; ask(v); };
})();
