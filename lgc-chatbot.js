/* LGC Chatbot v4.3 (FAQ + AI + form bao gia nhieu mat hang + email tuy chon + nen anh + toi uu mobile + dinh kem file; FAQ du phong mo rong) - Le Gia Techco (legiatechco.com) */
(function () {
  if (window.__lgcChat) return;
  window.__lgcChat = true;

  var PHONE = "0904933148", PHONE_FMT = "0904 933 148", ZALO = "https://zalo.me/" + PHONE;
  var NAVY = "#002f98", BLUE = "#0b5ed7";
  var API = "https://lgc-chat.kietle17072006.workers.dev/";
  var QUOTE = API + "quote";
  var LOGO = "https://legiatechco.com/logo/2788/Logo.png";
  var hist = [], busy = false, rot = 0;
  /* Dinh kem file trong form bao gia */
  var MAX_FILES = 3, MAX_FILE = 5 * 1024 * 1024, MAX_TOTAL = 8 * 1024 * 1024;
  var OK_EXT = ["xlsx", "xls", "csv", "pdf", "doc", "docx", "jpg", "jpeg", "png"];
  /* Nhieu mat hang trong 1 yeu cau bao gia */
  var MAX_ITEMS = 30;

  function track(name, params) {
    try { if (typeof window.gtag === "function") window.gtag("event", name, params || {}); } catch (e) {}
  }
  function store(k, v) { try { if (v === undefined) return sessionStorage.getItem(k); sessionStorage.setItem(k, v); } catch (e) {} return null; }

  var CTA = "<div class='lgc-act'><a class='lgc-call' href='tel:" + PHONE + "'>📞 Gọi " + PHONE_FMT + "</a><a class='lgc-zalo' href='" + ZALO + "' target='_blank' rel='noopener'>Chat Zalo</a></div>";

  var FAQ = [
    { q: "Báo giá sản phẩm", k: ["bao gia", "gia", "bao nhieu", "gia ca", "chi phi"], cta: 1, quote: 1,
      a: "Để nhận báo giá nhanh, bạn vui lòng cho biết <b>tên/mã sản phẩm, hãng và số lượng</b>. Bạn có thể gửi yêu cầu ngay bên dưới, gọi hotline hoặc nhắn Zalo. Giá phụ thuộc vào model và số lượng nên bên mình báo giá theo từng yêu cầu." },
    { q: "Sản phẩm chính hãng?", k: ["chinh hang", "hang that", "hang gia", "hang nhai", "nhai", "fake", "hang dung", "co that", "nguon goc", "xuat xu", "nhap khau", "co co cq", "co/cq", "cocq"],
      a: "Sản phẩm bên mình là hàng <b>chính hãng, nhập khẩu</b>, có chứng từ đi kèm. Bạn có thể liên hệ để được tư vấn về giấy tờ cho từng đơn hàng cụ thể." },
    { q: "Giao hàng toàn quốc", k: ["giao hang", "van chuyen", "ship", "toan quoc", "thoi gian giao", "nhan hang", "gui hang"], cta: 1,
      a: "Bên mình <b>giao hàng toàn quốc</b>. Thời gian và phí vận chuyển tuỳ theo địa chỉ nhận và sản phẩm, vui lòng cho biết địa chỉ khi liên hệ để được báo cụ thể." },
    { q: "Bảo hành", k: ["bao hanh", "doi tra", "loi", "hong", "sua chua", "hau mai"],
      a: "Sản phẩm được <b>bảo hành 12–36 tháng</b> tùy hãng và từng dòng sản phẩm. Vui lòng liên hệ hotline <b>" + PHONE_FMT + "</b> để biết thời hạn bảo hành và điều kiện đổi trả của sản phẩm bạn quan tâm." },
    { q: "Thanh toán", k: ["thanh toan", "chuyen khoan", "tien mat", "hoa don", "vat", "xuat hoa don", "cong no"],
      a: "Bên mình hỗ trợ thanh toán linh hoạt và có thể xuất hóa đơn cho doanh nghiệp. Chi tiết hình thức thanh toán, công nợ vui lòng trao đổi trực tiếp với nhân viên kinh doanh qua <b>" + PHONE_FMT + "</b>." },
    { q: "Tư vấn chọn sản phẩm", k: ["tu van", "chon", "phu hop", "thay the", "tuong duong", "bien tan", "plc", "hmi", "thuy luc", "may bom", "van cong nghiep", "thiet bi", "san pham"], cta: 1,
      a: "Bên mình cung cấp <b>biến tần, PLC, HMI, thiết bị thủy lực, máy bơm, van công nghiệp</b>. Bạn gửi mã sản phẩm đang dùng hoặc thông số cần thiết (điện áp, dòng điện, ứng dụng), kỹ thuật bên mình sẽ tư vấn model phù hợp hoặc tương đương." },
    { q: "Địa chỉ / Liên hệ", k: ["dia chi", "o dau", "lien he", "so dien thoai", "sdt", "hotline", "zalo", "email", "van phong"], cta: 1,
      a: "<b>Công ty TNHH Thiết Bị Công Nghệ Lê Gia</b> (Lê Gia Techco)<br>📍 16A/11/2G Nguyễn Tuyển, P. Bình Trưng Tây, TP. Thủ Đức, TP. Hồ Chí Minh<br>✉️ legiatechco.info@gmail.com<br>🕖 Thứ 2 – Thứ 7, 7:30 – 17:30" }
  ];
  /* Cac muc bo sung: khong hien thanh chip, chi dung de tra loi khi khop tu khoa */
  var EXTRA = [
    { k: ["gio lam viec", "gio lam", "lam viec", "chu nhat", "thu bay", "thu 7", "may gio", "dong cua", "mo cua", "ngay le", "nghi le", "nghi tet", "tet"], cta: 1,
      a: "Bên mình làm việc <b>Thứ 2 – Thứ 7, 7:30 – 17:30</b>. Chủ nhật không nằm trong lịch làm việc thông thường. Ngoài giờ bạn vẫn có thể nhắn Zalo hoặc gửi yêu cầu, nhân viên sẽ phản hồi khi làm việc trở lại. Lịch nghỉ lễ, Tết vui lòng hỏi nhân viên qua hotline <b>" + PHONE_FMT + "</b>." },
    { k: ["tra gop", "tra cham", "dat coc", "tam ung", "thanh toan truoc", "cod"], cta: 1,
      a: "Hình thức thanh toán (chuyển khoản, công nợ, đặt cọc...) được trao đổi theo từng đơn hàng. Về <b>trả góp / đặt cọc / thanh toán từng phần</b>, bạn vui lòng liên hệ nhân viên kinh doanh qua <b>" + PHONE_FMT + "</b> để được xác nhận chính xác." },
    { k: ["thi cong", "lap dat", "cong trinh", "bao tri", "bao duong", "cai dat", "trien khai"], cta: 1,
      a: "Bên mình có hạng mục <b>thi công – công trình</b>, bạn có thể xem hình ảnh tại <a href='https://legiatechco.com/thuvienanh'>Thi công - Công trình</a>. Nếu cần lắp đặt, bảo trì cho hệ thống cụ thể, bạn gửi mô tả nhu cầu để nhân viên kỹ thuật trao đổi và báo phương án." },
    { k: ["ban le", "mua le", "mua 1 cai", "mua it", "dai ly", "chiet khau", "ban si", "mua si", "so luong lon", "nha phan phoi", "hop tac", "mua nhieu"], cta: 1, quote: 1,
      a: "Chính sách <b>bán lẻ, chiết khấu theo số lượng và đại lý</b> tùy từng dòng sản phẩm. Bạn gửi yêu cầu báo giá kèm số lượng dự kiến hoặc gọi hotline, nhân viên kinh doanh sẽ trao đổi mức giá và điều kiện hợp tác phù hợp." },
    { k: ["hang cu", "da qua su dung", "da su dung", "hang da dung", "like new", "hang moi", "moi 100", "new 100", "tinh trang hang", "con hang khong", "con hang", "ton kho", "co san"], cta: 1, quote: 1,
      a: "Tình trạng hàng (mới/tồn kho) phụ thuộc từng <b>model cụ thể</b>. Bên mình cung cấp hàng chính hãng, nhập khẩu, có chứng từ. Bạn gửi mã sản phẩm và số lượng, nhân viên sẽ kiểm tra tồn kho và báo lại." },
    { k: ["gap nhan vien", "nhan vien", "tu van vien", "goi lai", "nguoi that", "gap nguoi", "kinh doanh", "ky thuat vien", "sale", "lien lac"], cta: 1, quote: 1,
      a: "Mình kết nối bạn với nhân viên nhé: bạn có thể <b>gọi hotline " + PHONE_FMT + "</b>, nhắn Zalo hoặc để lại tên và số điện thoại ở form bên dưới để nhân viên gọi lại." }
  ];
  var CODE = { cta: 1, quote: 1, topic: "code",
    a: "Mình đã ghi nhận mã sản phẩm bạn hỏi. Để kiểm tra <b>giá, tồn kho và hàng tương đương</b>, bạn gửi yêu cầu kèm hãng và số lượng ở form bên dưới, hoặc gọi hotline <b>" + PHONE_FMT + "</b>." };
  var OVERSEAS = { cta: 1, topic: "overseas",
    a: "Hiện bên mình giao hàng <b>toàn quốc (trong Việt Nam)</b>. Với đơn hàng đi nước ngoài, mình chưa thể xác nhận ngay, bạn vui lòng liên hệ nhân viên qua <b>" + PHONE_FMT + "</b> hoặc email legiatechco.info@gmail.com để được tư vấn." };
  var OFFTOPIC = { topic: "offtopic",
    a: "Mình là trợ lý của Lê Gia Techco nên chỉ hỗ trợ được về <b>thiết bị công nghiệp</b> (biến tần, PLC, HMI, thủy lực, máy bơm, van), báo giá, giao hàng, bảo hành. Bạn cần hỗ trợ nội dung nào trong số này không?" };
  var THANKS = { topic: "thanks",
    a: "Rất vui được hỗ trợ bạn! Nếu cần thêm thông tin hoặc báo giá, bạn cứ nhắn tiếp nhé." };
  var EN = { cta: 1, topic: "english",
    a: "Thank you for your message. <b>Lê Gia Techco</b> imports and distributes genuine industrial equipment (inverters, PLC, HMI, hydraulics, pumps, valves) in Vietnam. For quotes, availability or international orders, please contact us via Zalo/phone <b>" + PHONE_FMT + "</b> or email legiatechco.info@gmail.com (Mon–Sat, 7:30–17:30, GMT+7)." };
  var FALLBACK = { a: "Mình chưa có sẵn thông tin cho câu hỏi này. Bạn vui lòng liên hệ nhân viên để được hỗ trợ chính xác và nhanh nhất, hoặc chọn một chủ đề bên dưới.", cta: 1, topic: "fallback" };
  var HELLO = { a: "Xin chào! Bạn cần hỗ trợ về báo giá, giao hàng, bảo hành hay tư vấn sản phẩm? Bạn có thể chọn nhanh bên dưới hoặc nhập câu hỏi.", topic: "hello" };

  var OVERSEAS_K = ["nuoc ngoai", "quoc te", "xuat khau", "campuchia", "cambodia", "thai lan", "singapore", "malaysia", "indonesia", "philippines", "dai loan", "han quoc", "nhat ban", "trung quoc", "abroad", "overseas", "international", "export"];
  var OFFTOPIC_K = ["thoi tiet", "bong da", "xo so", "chung khoan", "bitcoin", "tin tuc", "nau an", "phim", "tinh yeu", "weather", "football", "joke", "ke chuyen"];
  var THANKS_K = ["cam on", "thanks", "thank you", "thank", "tks", "ok cam on"];
  function hasAny(t, list) {
    for (var i = 0; i < list.length; i++) { var w = list[i]; if (t.indexOf(" " + w + " ") > -1 || (w.length > 4 && t.indexOf(w) > -1)) return true; }
    return false;
  }
  function looksEnglish(raw) {
    return !/[^\x00-\x7f]/.test(raw) && /\b(the|you|your|does|are|could|please|how|what|where|which|have|want|need|buy|thanks|thank|hello|ship to)\b/i.test(raw);
  }
  function norm(s) {
    return String(s).toLowerCase().replace(/đ/g, "d").normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9\/ ]/g, " ").replace(/\s+/g, " ").trim();
  }
  function answer(text) {
    var t = " " + norm(text) + " ", best = null, score = 0, words = t.trim().split(" ").length;
    if (/^ ?(xin chao|chao|hello|hi|alo|helo)( |$)/.test(t) && words <= 4) return HELLO;
    if (hasAny(t, THANKS_K) && words <= 5) return THANKS;
    if (hasAny(t, OVERSEAS_K)) return looksEnglish(String(text)) ? EN : OVERSEAS;
    if (hasAny(t, OFFTOPIC_K)) return OFFTOPIC;
    if (/(^|[^a-z0-9])[a-z]{1,6}-?\d{2,}[a-z0-9\-]*/i.test(String(text))) return CODE;
    FAQ.concat(EXTRA).forEach(function (f) {
      var s = 0;
      f.k.forEach(function (w) { if (t.indexOf(" " + w + " ") > -1 || (w.length > 4 && t.indexOf(w) > -1)) s += w.length; });
      if (s > score) { score = s; best = f; }
    });
    if (!best && looksEnglish(String(text))) return EN;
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
    ".lgc-av{width:46px;height:46px;position:relative;overflow:hidden;border-radius:50%;background:#fff;flex:none}",
    ".lgc-av img{position:absolute;width:132px;height:47.5px;max-width:none;left:-43px;top:5px}",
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
    ".lgc-qbtn{display:block;width:100%;margin:0 0 10px;border:0;border-radius:10px;background:" + NAVY + ";color:#fff;font-weight:600;font-size:14px;font-family:inherit;padding:11px 12px;cursor:pointer}.lgc-qbtn:hover{filter:brightness(1.15)}",
    ".lgc-q{background:#fff;border:1px solid #e3e9f3;border-radius:14px;padding:12px;margin:0 0 10px;animation:lgcin .25s}",
    ".lgc-q .tt{font-weight:700;color:" + NAVY + ";font-size:15px}.lgc-q .sub{font-size:12px;color:#6b7280;margin-bottom:2px}",
    ".lgc-q label{display:block;font-size:12px;font-weight:600;color:#374151;margin:9px 0 3px}",
    ".lgc-q input,.lgc-q textarea{width:100%;border:1px solid #d5deec;border-radius:10px;padding:8px 10px;font-size:14px;font-family:inherit;background:#f9fbfe;color:#1f2937;outline:0}",
    ".lgc-q input:focus,.lgc-q textarea:focus{border-color:" + BLUE + ";background:#fff}",
    ".lgc-q textarea{resize:none;height:54px}",
    ".lgc-q .hp{position:absolute;left:-9999px;width:1px;height:1px;opacity:0}",
    ".lgc-q .err{display:none;color:#b91c1c;font-size:12px;margin-top:8px}",
    ".lgc-q button{display:block;width:100%;margin-top:10px;border:0;border-radius:10px;background:" + BLUE + ";color:#fff;font-weight:600;font-size:14px;font-family:inherit;padding:10px;cursor:pointer}.lgc-q button:hover{background:" + NAVY + "}.lgc-q button:disabled{opacity:.6;cursor:default}",
    ".lgc-q .pv{font-size:11px;color:#9ca3af;text-align:center;margin-top:6px}",
    ".lgc-q button.fb{background:#f4f8ff;color:" + NAVY + ";border:1px dashed #9db4e0;margin-top:0;font-weight:600}.lgc-q button.fb:hover{background:#e6efff;color:" + NAVY + "}",
    ".lgc-q button.ib{background:#f4f8ff;color:" + NAVY + ";border:1px dashed #9db4e0;margin-top:8px;font-weight:600}.lgc-q button.ib:hover{background:#e6efff;color:" + NAVY + "}",
    ".lgc-q .ir{display:flex;align-items:center;gap:6px;margin-top:6px}.lgc-q .ir .in{flex:1;min-width:0}.lgc-q .ir .iq{flex:none;width:68px}",
    ".lgc-q .ir button.rm{flex:none;width:28px;height:28px;margin:0;padding:0;border-radius:50%;background:#eef2f9;color:#374151;font-size:16px;line-height:1}.lgc-q .ir button.rm:hover{background:#fee2e2;color:#b91c1c}",
    ".lgc-q .fh{font-size:11px;color:#6b7280;margin-top:4px}",
    ".lgc-q .fl .fi{display:flex;align-items:center;gap:6px;margin-top:6px;padding:5px 6px 5px 10px;border:1px solid #d5deec;border-radius:10px;background:#fff;font-size:12px}",
    ".lgc-q .fl .fn{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.lgc-q .fl .fs{flex:none;color:#6b7280}",
    ".lgc-q .fl button.rm{flex:none;width:24px;height:24px;margin:0;padding:0;border-radius:50%;background:#eef2f9;color:#374151;font-size:16px;line-height:1}.lgc-q .fl button.rm:hover{background:#fee2e2;color:#b91c1c}",
    ".lgc-chips{display:flex;flex-wrap:wrap;gap:7px;margin:0 0 10px}",
    ".lgc-chips button{border:1px solid " + BLUE + ";background:#fff;color:" + BLUE + ";border-radius:16px;padding:6px 12px;font-size:13px;cursor:pointer;transition:all .15s;font-family:inherit}",
    ".lgc-chips button:hover{background:" + BLUE + ";color:#fff}",
    ".lgc-f{display:flex;align-items:center;gap:8px;padding:10px 12px;border-top:1px solid #e3e9f3;background:#fff}",
    ".lgc-f input{flex:1;min-width:0;border:1px solid #d5deec;border-radius:20px;padding:10px 14px;font-size:14px;outline:0;font-family:inherit;background:#f9fbfe;color:#1f2937}.lgc-f input:disabled{opacity:.6}.lgc-f input:focus{border-color:" + BLUE + ";background:#fff}",
    ".lgc-f button{flex:none;width:40px;height:40px;border:0;border-radius:50%;background:" + BLUE + ";cursor:pointer;display:flex;align-items:center;justify-content:center}.lgc-f button:hover{background:" + NAVY + "}",
    ".lgc-ft{text-align:center;font-size:11px;color:#9ca3af;padding:0 0 8px;background:#fff}",
    "@media (max-width:480px){.lgc-w{right:0;left:0;bottom:0;width:100%;max-width:none;height:88vh;max-height:none;border-radius:16px 16px 0 0}.lgc-b{right:14px;bottom:14px}.lgc-tip{right:84px;bottom:24px}.lgc-root.open .lgc-b{display:none}.lgc-q input,.lgc-q textarea{font-size:16px}.lgc-q .ir button.rm{width:34px;height:34px}.lgc-q .ir .iq{width:72px}#myBtn{bottom:86px!important;right:18px!important}#contact_truottrai a{transform:scale(.78);transform-origin:left center;opacity:.92}}",
    "@media (prefers-reduced-motion:reduce){.lgc-root *{animation:none!important;transition:none!important}}"
  ].join("");
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  var root = document.createElement("div"); root.className = "lgc-root";
  root.innerHTML =
    "<button class='lgc-b pulse' aria-label='Mở chat hỗ trợ'>" + ICON_CHAT + "<span class='lgc-dot'></span></button>" +
    "<div class='lgc-tip'>Cần <b>báo giá nhanh</b>? Chat với Lê Gia Techco ngay<i>×</i></div>" +
    "<div class='lgc-w' role='dialog' aria-label='Chat hỗ trợ Lê Gia Techco'>" +
      "<div class='lgc-h'><div class='lgc-av'><img src='" + LOGO + "' alt='Lê Gia Techco'></div><div class='lgc-ht'><strong>Lê Gia Techco</strong><div class='lgc-st'></div></div><button class='lgc-x' aria-label='Đóng chat'>×</button></div>" +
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
  function addCTA() { var c = document.createElement("div"); c.innerHTML = CTA; m.appendChild(c.firstChild); }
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

  /* ---------- Form bao gia ---------- */
  function showQuoteBtn() {
    var old = m.querySelectorAll(".lgc-qbtn");
    for (var i = 0; i < old.length; i++) old[i].parentNode.removeChild(old[i]);
    if (m.querySelector(".lgc-q")) return;
    var b = document.createElement("button"); b.type = "button"; b.className = "lgc-qbtn"; b.textContent = "📝 Gửi yêu cầu báo giá";
    b.onclick = function () { track("lgc_quote_open"); if (b.parentNode) b.parentNode.removeChild(b); quoteForm(); };
    m.appendChild(b); scroll();
  }
  function quoteForm() {
    var ex = m.querySelector(".lgc-q");
    if (ex) { m.scrollTop = ex.offsetTop - 8; return; }
    var d = document.createElement("form"); d.className = "lgc-q"; d.setAttribute("novalidate", "");
    d.innerHTML =
      "<div class='tt'>Yêu cầu báo giá</div><div class='sub'>Nhân viên sẽ liên hệ lại để báo giá cho bạn.</div>" +
      "<label for='lgcq-n'>Họ tên *</label><input id='lgcq-n' name='name' type='text' maxlength='80' autocomplete='name'>" +
      "<label for='lgcq-p'>Số điện thoại *</label><input id='lgcq-p' name='phone' type='tel' inputmode='tel' maxlength='20' autocomplete='tel'>" +
      "<label for='lgcq-e'>Email <span style='font-weight:400;color:#6b7280'>(không bắt buộc, để nhận báo giá qua email)</span></label><input id='lgcq-e' name='email' type='email' inputmode='email' maxlength='120' autocomplete='email'>" +
      "<label>Sản phẩm cần báo giá * <span style='font-weight:400;color:#6b7280'>(hoặc đính kèm file bên dưới)</span></label>" +
      "<div class='il'></div><button type='button' class='ib'>＋ Thêm mặt hàng</button>" +
      "<div class='fh'>Mỗi dòng gồm tên/mã, hãng và số lượng. Có thể dán cả danh sách từ Excel, hệ thống tự tách dòng.</div>" +
      "<label for='lgcq-t'>Ghi chú (không bắt buộc)</label><textarea id='lgcq-t' name='note' maxlength='400'></textarea>" +
      "<label>Đính kèm danh sách vật tư (không bắt buộc)</label><button type='button' class='fb'>📎 Chọn file đính kèm</button>" +
      "<input class='fin' type='file' multiple accept='.xlsx,.xls,.csv,.pdf,.doc,.docx,.jpg,.jpeg,.png' style='display:none' tabindex='-1' aria-hidden='true'>" +
      "<div class='fl'></div><div class='fh'>Excel, PDF, Word hoặc ảnh · tối đa " + MAX_FILES + " file, mỗi file ≤ 5 MB.</div>" +
      "<input class='hp' name='website' type='text' tabindex='-1' autocomplete='off' aria-hidden='true'>" +
      "<div class='err' role='alert'></div><button type='submit'>Gửi yêu cầu</button><div class='pv'>Thông tin chỉ dùng để liên hệ báo giá.</div>";
    m.appendChild(d);
    m.scrollTop = d.offsetTop - 8;
    if (window.innerWidth > 480) { var first = d.querySelector("input"); if (first) first.focus(); }

    function g(n) { var el = d.elements.namedItem(n); return el ? String(el.value).trim() : ""; }
    var err = d.querySelector(".err"), sb = d.querySelector("button[type=submit]");
    var picked = [], fin = d.querySelector(".fin"), fl = d.querySelector(".fl");
    function fsize(n) { return n >= 1048576 ? (n / 1048576).toFixed(1) + " MB" : Math.max(1, Math.round(n / 1024)) + " KB"; }
    function ext(n) { var i = String(n).lastIndexOf("."); return i > -1 ? String(n).slice(i + 1).toLowerCase() : ""; }
    function total() { var t = 0; for (var i = 0; i < picked.length; i++) t += picked[i].size; return t; }
    function renderFiles() {
      fl.innerHTML = "";
      picked.forEach(function (file, idx) {
        var row = document.createElement("div"); row.className = "fi";
        var a = document.createElement("span"); a.className = "fn"; a.textContent = file.name; a.title = file.name;
        var b = document.createElement("span"); b.className = "fs"; b.textContent = fsize(file.size);
        var x = document.createElement("button"); x.type = "button"; x.className = "rm"; x.textContent = "×"; x.setAttribute("aria-label", "Bỏ file " + file.name);
        x.onclick = function () { picked.splice(idx, 1); renderFiles(); };
        row.appendChild(a); row.appendChild(b); row.appendChild(x); fl.appendChild(row);
      });
    }
    /* ---- Danh sach mat hang ---- */
    var il = d.querySelector(".il");
    function rowCount() { return il.children.length; }
    function addRow(name, qty, focus) {
      if (rowCount() >= MAX_ITEMS) { bad("Tối đa " + MAX_ITEMS + " mặt hàng. Danh sách dài hơn, bạn vui lòng đính kèm file."); return null; }
      var row = document.createElement("div"); row.className = "ir";
      var n = document.createElement("input"); n.type = "text"; n.className = "in"; n.maxLength = 200; n.placeholder = "Tên/mã sản phẩm, hãng"; n.value = name || ""; n.setAttribute("aria-label", "Tên hoặc mã sản phẩm");
      var q = document.createElement("input"); q.type = "text"; q.className = "iq"; q.maxLength = 20; q.placeholder = "SL"; q.value = qty || ""; q.setAttribute("aria-label", "Số lượng");
      var x = document.createElement("button"); x.type = "button"; x.className = "rm"; x.textContent = "×"; x.setAttribute("aria-label", "Xóa dòng này");
      x.onclick = function () {
        if (rowCount() <= 1) { n.value = ""; q.value = ""; return; }
        il.removeChild(row);
      };
      n.addEventListener("keydown", function (e) {
        if (e.key === "Enter") { e.preventDefault(); if (n.value.trim()) addRow("", "", true); }
      });
      n.addEventListener("paste", function (e) {
        var t = e.clipboardData ? e.clipboardData.getData("text") : "";
        if (!t || !/[\r\n]/.test(t)) return;
        var lines = t.split(/\r?\n/).filter(function (s) { return s.trim(); });
        if (lines.length < 2) return;
        e.preventDefault();
        var cur = row;
        lines.forEach(function (ln, i) {
          var p = ln.split("\t"), nm = p[0].trim(), qy = (p[1] || "").trim();
          if (i === 0 && !n.value.trim()) { n.value = nm.slice(0, 200); q.value = qy.slice(0, 20); return; }
          var r = addRow(nm.slice(0, 200), qy.slice(0, 20), false);
          if (r) { il.insertBefore(r, cur.nextSibling); cur = r; }
        });
      });
      row.appendChild(n); row.appendChild(q); row.appendChild(x);
      il.appendChild(row);
      if (focus) n.focus();
      return row;
    }
    function itemsData() {
      var out = [];
      for (var i = 0; i < il.children.length; i++) {
        var ins = il.children[i].querySelectorAll("input"), nm = ins[0].value.trim(), qy = ins[1].value.trim();
        if (nm) out.push({ name: nm, qty: qy });
      }
      return out;
    }
    function csvCell(s) { s = String(s == null ? "" : s); if (/^[=+\-@]/.test(s)) s = "'" + s; return "\"" + s.replace(/"/g, "\"\"") + "\""; }
    function itemsCsv(list) {
      var rows = ["STT,Tên / mã sản phẩm - hãng,Số lượng"];
      list.forEach(function (it, i) { rows.push([i + 1, csvCell(it.name), csvCell(it.qty)].join(",")); });
      var text = "﻿" + rows.join("\r\n");
      var bin = unescape(encodeURIComponent(text));
      return { name: "danh-sach-bao-gia.csv", type: "text/csv", size: bin.length, data: btoa(bin) };
    }
    addRow("", "", false);
    d.querySelector(".ib").onclick = function () { addRow("", "", true); };

    d.querySelector(".fb").onclick = function () { fin.click(); };
    fin.onchange = function () {
      var list = fin.files ? Array.prototype.slice.call(fin.files) : [], msg = "";
      list.forEach(function (file) {
        if (picked.length >= MAX_FILES) { msg = "Chỉ đính kèm tối đa " + MAX_FILES + " file."; return; }
        if (OK_EXT.indexOf(ext(file.name)) < 0) { msg = "File \"" + file.name + "\" không được hỗ trợ. Chỉ nhận Excel, PDF, Word, ảnh (jpg, png)."; return; }
        if (file.size > MAX_FILE) { msg = "File \"" + file.name + "\" lớn hơn 5 MB."; return; }
        if (!file.size) { msg = "File \"" + file.name + "\" bị trống."; return; }
        if (total() + file.size > MAX_TOTAL) { msg = "Tổng dung lượng file tối đa 8 MB."; return; }
        picked.push(file);
      });
      fin.value = "";
      renderFiles();
      if (msg) bad(msg); else err.style.display = "none";
    };
    /* Nen anh (jpg/png lon) truoc khi gui de tai len nhanh tren mang cham */
    function compressImage(file) {
      return new Promise(function (resolve) {
        var url = null;
        try {
          url = URL.createObjectURL(file);
          var img = new Image();
          img.onload = function () {
            try {
              var sc = Math.min(1, 1600 / Math.max(img.width, img.height)), cw = Math.max(1, Math.round(img.width * sc)), ch = Math.max(1, Math.round(img.height * sc));
              var cv = document.createElement("canvas"); cv.width = cw; cv.height = ch;
              var cx = cv.getContext("2d"); cx.fillStyle = "#fff"; cx.fillRect(0, 0, cw, ch); cx.drawImage(img, 0, 0, cw, ch);
              cv.toBlob(function (b) {
                URL.revokeObjectURL(url);
                if (!b || b.size >= file.size) return resolve(null);
                var r = new FileReader();
                r.onload = function () { var u = String(r.result), i = u.indexOf(","); resolve({ name: file.name.replace(/\.[^.]+$/, "").replace(/[\\\/:*?"<>|]/g, "_").slice(0, 110) + ".jpg", type: "image/jpeg", size: b.size, data: u.slice(i + 1) }); };
                r.onerror = function () { resolve(null); };
                r.readAsDataURL(b);
              }, "image/jpeg", 0.82);
            } catch (e) { if (url) URL.revokeObjectURL(url); resolve(null); }
          };
          img.onerror = function () { URL.revokeObjectURL(url); resolve(null); };
          img.src = url;
        } catch (e) { resolve(null); }
      });
    }
    function readFile(file) {
      var e = ext(file.name);
      if ((e === "jpg" || e === "jpeg" || e === "png") && file.size > 300 * 1024) {
        return compressImage(file).then(function (c) { return c || readRaw(file); });
      }
      return readRaw(file);
    }
    function readRaw(file) {
      return new Promise(function (resolve, reject) {
        var r = new FileReader();
        r.onload = function () { var u = String(r.result), i = u.indexOf(","); resolve({ name: file.name.replace(/[\\\/:*?"<>|]/g, "_").slice(0, 120), type: file.type || "application/octet-stream", size: file.size, data: u.slice(i + 1) }); };
        r.onerror = function () { reject(new Error("read")); };
        r.readAsDataURL(file);
      });
    }
    function bad(t) { err.textContent = t; err.style.display = "block"; }
    function fail(t) { bad(t); sb.disabled = false; sb.textContent = "Gửi yêu cầu"; }
    function sent(v) {
      if (d.parentNode) d.parentNode.removeChild(d);
      add("✅ Đã gửi yêu cầu báo giá cho <b>" + (v.count > 1 ? v.count + " mặt hàng" : esc(v.product)) + "</b>" + (v.nfiles ? " (kèm " + v.nfiles + " file đính kèm)" : "") + ". Nhân viên Lê Gia Techco sẽ liên hệ bạn qua số <b>" + esc(v.phone) + "</b> trong giờ làm việc (T2–T7, 7:30–17:30). Cần gấp, bạn gọi hotline hoặc nhắn Zalo nhé.", "bot");
      addCTA();
      track("lgc_quote_submit", { files: v.nfiles || 0, items: v.count || 0 });
      chips(pick3());
    }
    d.onsubmit = function (e) {
      e.preventDefault();
      if (g("website")) { if (d.parentNode) d.parentNode.removeChild(d); return; }
      var list = itemsData(), userNote = g("note");
      var v = { name: g("name"), phone: g("phone"), email: g("email"), product: "", qty: "", note: userNote, count: list.length };
      var extraCsv = null;
      if (list.length === 1) { v.product = list[0].name; v.qty = list[0].qty; }
      else if (list.length > 1) {
        var names = list.map(function (x) { return x.name; }).join("; ");
        v.product = list.length + " mặt hàng: " + names;
        if (v.product.length > 200) v.product = v.product.slice(0, 197) + "...";
        v.qty = "Xem danh sách";
        var lines = list.map(function (x, i) { return (i + 1) + ". " + x.name + (x.qty ? " - SL: " + x.qty : ""); }).join("\n");
        v.note = ((userNote ? userNote + "\n" : "") + "DANH SÁCH (" + list.length + " mục):\n" + lines).slice(0, 400);
        v.items = list;
        if (picked.length < MAX_FILES) extraCsv = itemsCsv(list);
      } else if (picked.length) v.product = "(Xem file đính kèm)";
      if (!v.name) return bad("Vui lòng nhập họ tên.");
      if (!/^(\+?84|0)\d{8,10}$/.test(v.phone.replace(/[\s.\-]/g, ""))) return bad("Số điện thoại chưa đúng, vui lòng kiểm tra lại.");
      if (v.email && !/^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/.test(v.email)) return bad("Email chưa đúng, vui lòng kiểm tra lại hoặc để trống.");
      if (!v.product) return bad("Vui lòng nhập ít nhất một sản phẩm hoặc đính kèm file danh sách.");
      err.style.display = "none"; sb.disabled = true; sb.textContent = picked.length ? "Đang gửi... (file đính kèm có thể mất 1–2 phút)" : "Đang gửi...";
      var ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
      var timer = setTimeout(function () { if (ctrl) ctrl.abort(); }, picked.length ? 150000 : 15000);
      var generic = "Chưa gửi được yêu cầu. Bạn vui lòng thử lại hoặc gọi hotline " + PHONE_FMT + ".";
      Promise.all(picked.map(readFile))
        .then(function (files) {
          if (extraCsv) files.push(extraCsv);
          if (files.length) v.files = files;
          return fetch(QUOTE, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(v), signal: ctrl ? ctrl.signal : undefined });
        })
        .then(function (r) {
          return r.json().then(function (j) { return { s: r.status, ok: !!(r.ok && j && j.ok) }; }, function () { return { s: r.status, ok: false }; });
        })
        .then(function (res) {
          clearTimeout(timer);
          if (res.ok) { v.nfiles = picked.length; sent(v); }
          else fail(res.s === 429 ? "Bạn đã gửi nhiều yêu cầu liên tiếp. Vui lòng thử lại sau ít phút hoặc gọi hotline " + PHONE_FMT + "." : res.s === 413 ? "File đính kèm quá lớn. Vui lòng giảm dung lượng hoặc gửi qua Zalo " + PHONE_FMT + "." : generic);
        })
        .catch(function () { clearTimeout(timer); fail(generic); });
    };
  }
  /* ---------------------------------- */

  function botSay(item) {
    var ty = typing();
    setTimeout(function () {
      m.removeChild(ty);
      add(item.a, "bot");
      hist.push({ role: "assistant", content: plain(item.a) });
      if (item.cta) addCTA();
      if (item.quote) showQuoteBtn();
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
        if (/0904|zalo|hotline|liên hệ/i.test(d.reply)) addCTA();
        var local = answer(text);
        if (local === FAQ[0] || local.quote) showQuoteBtn();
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
