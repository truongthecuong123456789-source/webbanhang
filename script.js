// =====================================================
// HUONG DAN THEM ANH (doc truoc khi them anh)
// 1. Tai anh tu google ve, bo vao thu muc img (cung cho voi file index.html).
// 2. Mo index.html, tim khoi "KHO ANH SAN PHAM" (ngay dau phan body).
//    Moi dong <img data-sp="1" src="img/anh8.webp"> la anh cua 1 san pham.
//    Chi viec sua duong dan trong src thanh ten anh cua ban, vi du src="img/sofa-sintra.jpg".
//    Duoi file .webp / .jpg / .jpeg / .png deu duoc. Khong xoa data-sp.
// 3. Anh phu o trang chi tiet tu dong lay them -2, -3, -4 (vi du img/sofa-sintra-2.jpg).
// 4. Banner, danh muc, theo phong cung nam trong index.html (tim dong co chu "ANH").
// 5. Cot cuoi cua bien data (vi du "anh8") chi la du phong, dung khi index.html khong khai bao anh.
// Chua co anh thi o do hien nen xam kem ten file can them.
// =====================================================
// =====================================================
// PHAN 1: DU LIEU SAN PHAM
// (muon them san pham moi thi them 1 dong vao bien data)
// =====================================================
var tenLoai = {
    sofa: "Sofa", tham: "Thảm", giuong: "Giường", ban: "Bàn",
    ghe: "Ghế", tuke: "Tủ & Kệ", den: "Đèn", decor: "Decor"
};

var dsChat = ["Vải bọc", "Da", "Gỗ", "Kim loại", "Len / sợi", "Gốm"];

var dsGia = [
    { ten: "Dưới 2 triệu", min: 0, max: 2000000 },
    { ten: "2 - 10 triệu", min: 2000000, max: 10000000 },
    { ten: "10 - 20 triệu", min: 10000000, max: 20000000 },
    { ten: "Trên 20 triệu", min: 20000000, max: Infinity }
];

var moTaLoai = {
    sofa: "Thiết kế gọn gàng, nệm êm và khung chắc chắn, phù hợp phòng khách hiện đại.",
    tham: "Bề mặt mềm, dễ phối với nhiều phong cách, giúp căn phòng ấm cúng hơn.",
    giuong: "Khung giường chắc chắn, đường nét tối giản, mang lại giấc ngủ thoải mái.",
    ban: "Mặt bàn rộng, chân vững, hợp cả không gian nhỏ lẫn lớn.",
    ghe: "Ngồi êm, kiểu dáng gọn, dễ kết hợp với bàn ăn hoặc góc đọc sách.",
    tuke: "Nhiều ngăn tiện dụng, giúp cất đồ gọn gàng và làm đẹp căn phòng.",
    den: "Ánh sáng dịu, tạo điểm nhấn cho góc phòng.",
    decor: "Món decor nhỏ nhưng tạo khác biệt cho cả căn nhà."
};

var mauList = [
    { ten: "Be", ma: "#d8c7b5" },
    { ten: "Nâu", ma: "#8a6f5a" },
    { ten: "Xám", ma: "#4a4a4a" }
];

// moi dong: ten, loai, gia, gia cu (0 = khong giam), chat lieu, nhan (best / moi / de trong), TEN ANH
// TEN ANH la cot cuoi cung, ghi khong can duoi file. Vi du "anh8" se tim img/anh8.webp (hoac .jpg / .png)
var data = [
    ["Ghế sofa giường Sintra tay rời", "sofa", 18900000, 0, "Vải bọc", "best", "anh8"],
    ["Ghế sofa giường chỉnh điện Tencha 3 ghế", "sofa", 51690000, 0, "Da", "best", "anh9"],
    ["Giường Lauran", "giuong", 18690000, 0, "Gỗ", "", "anh10"],
    ["Bàn ăn thông minh Holic chân đen", "ban", 14990000, 0, "Kim loại", "moi", "anh11"],
    ["Ghế sofa giường Lubben tay rời", "sofa", 16790000, 0, "Vải bọc", "", "anh15"],
    ["Ghế sofa Balena", "sofa", 21290000, 0, "Vải bọc", "best", "anh16"],
    ["Thảm trải sàn Shifu dệt 3D", "tham", 5990000, 0, "Len / sợi", "", "anh17"],
    ["Thảm trải sàn Waffle Trắng lông thỏ", "tham", 1490000, 0, "Len / sợi", "", "anh18"],
    ["Giường Pora", "giuong", 15590000, 0, "Gỗ", "", "anh19"],
    ["Bàn trà Lyra", "ban", 7590000, 0, "Gỗ", "moi", "anh20"],
    ["Bàn trà Dera", "ban", 5490000, 6090000, "Kim loại", "", "anh21"],
    ["Đèn thả thông tầng Luxy", "den", 4890000, 5490000, "Kim loại", "", "anh22"],
    ["Ghế sofa góc Mây", "sofa", 24500000, 0, "Vải bọc", "moi", "sp13"],
    ["Ghế sofa da Oslo 2 chỗ", "sofa", 32900000, 36500000, "Da", "", "sp14"],
    ["Armchair Nami", "ghe", 7290000, 0, "Vải bọc", "", "sp15"],
    ["Ghế đôn tròn Pebble", "ghe", 1890000, 0, "Vải bọc", "moi", "sp16"],
    ["Ghế ăn Kibo", "ghe", 1290000, 0, "Gỗ", "", "sp17"],
    ["Ghế băng dài Hallie", "ghe", 3490000, 3890000, "Gỗ", "", "sp18"],
    ["Ghế bar Orion", "ghe", 2190000, 0, "Kim loại", "", "sp19"],
    ["Giường bọc nỉ Cloud", "giuong", 19990000, 0, "Vải bọc", "moi", "sp20"],
    ["Giường gỗ sồi Mộc", "giuong", 12500000, 13900000, "Gỗ", "", "sp21"],
    ["Bàn ăn gỗ óc chó Sora", "ban", 9900000, 0, "Gỗ", "best", "sp22"],
    ["Bàn làm việc Aria", "ban", 4590000, 0, "Gỗ", "", "sp23"],
    ["Bàn trang trí Mono", "ban", 2890000, 0, "Kim loại", "", "sp24"],
    ["Thảm lông Cocoa", "tham", 2650000, 0, "Len / sợi", "", "sp25"],
    ["Thảm tufted Aurora", "tham", 4290000, 4890000, "Len / sợi", "", "sp26"],
    ["Thảm lì Linen", "tham", 1950000, 0, "Len / sợi", "", "sp27"],
    ["Tủ kệ TV Hana", "tuke", 6450000, 7200000, "Gỗ", "", "sp28"],
    ["Tủ giày Nori", "tuke", 3790000, 0, "Gỗ", "", "sp29"],
    ["Kệ sách Stella", "tuke", 2990000, 0, "Kim loại", "moi", "sp30"],
    ["Tủ quần áo Kano 3 cánh", "tuke", 11900000, 0, "Gỗ", "", "sp31"],
    ["Đèn sàn Arc", "den", 1890000, 2390000, "Kim loại", "", "sp32"],
    ["Đèn bàn Luna", "den", 890000, 0, "Kim loại", "", "sp33"],
    ["Đèn cây Orbit", "den", 2490000, 0, "Kim loại", "moi", "sp34"],
    ["Gối trang trí Fleur (bộ 2)", "decor", 690000, 0, "Vải bọc", "", "sp35"],
    ["Chăn phủ sofa Wooly", "decor", 1190000, 1390000, "Len / sợi", "", "sp36"],
    ["Bình gốm Terra", "decor", 590000, 0, "Gốm", "", "sp37"],
    ["Gương treo tường Halo", "decor", 2390000, 0, "Kim loại", "moi", "sp38"],
    ["Tranh canvas Dawn", "decor", 1590000, 0, "Gỗ", "", "sp39"],
    ["Đèn tường Wave", "den", 1390000, 0, "Kim loại", "", "sp40"],
    ["Ghế sofa văng Milan 3 chỗ", "sofa", 17490000, 0, "Vải bọc", "moi", "sp41"],
    ["Ghế sofa chữ L Aspen", "sofa", 28900000, 31900000, "Vải bọc", "", "sp42"],
    ["Ghế sofa da Verona 3 chỗ", "sofa", 38500000, 0, "Da", "best", "sp43"],
    ["Thảm lông xù Cloudy", "tham", 3190000, 0, "Len / sợi", "moi", "sp44"],
    ["Thảm họa tiết Boho Sahara", "tham", 2790000, 3290000, "Len / sợi", "", "sp45"],
    ["Giường ngủ bọc da Milo", "giuong", 22900000, 0, "Da", "", "sp46"],
    ["Giường gỗ thông Nordic", "giuong", 14500000, 15900000, "Gỗ", "", "sp47"],
    ["Bàn ăn tròn mặt đá Kalo", "ban", 12900000, 0, "Kim loại", "best", "sp48"],
    ["Bàn console Arlo", "ban", 3890000, 0, "Gỗ", "", "sp49"],
    ["Bàn trà nhún Tilo (bộ 2)", "ban", 4990000, 5590000, "Gỗ", "", "sp50"],
    ["Ghế bành đọc sách Bruno", "ghe", 8990000, 0, "Vải bọc", "moi", "sp51"],
    ["Ghế ăn bọc nỉ Velo", "ghe", 1590000, 0, "Vải bọc", "", "sp52"],
    ["Ghế thư giãn bập bênh Wavy", "ghe", 5490000, 5990000, "Gỗ", "", "sp53"],
    ["Tủ trang trí Oakly", "tuke", 8490000, 0, "Gỗ", "", "sp54"],
    ["Kệ treo tường Float (bộ 3)", "tuke", 1290000, 0, "Gỗ", "moi", "sp55"],
    ["Tủ đầu giường Pico", "tuke", 1990000, 2290000, "Gỗ", "", "sp56"],
    ["Đèn chùm mây Nimbus", "den", 3290000, 0, "Kim loại", "", "sp57"],
    ["Đèn ngủ gốm Pearl", "den", 790000, 0, "Gốm", "moi", "sp58"],
    ["Bộ lọ hoa Aqua (3 chiếc)", "decor", 490000, 0, "Gốm", "", "sp59"],
    ["Đồng hồ treo tường Orbit", "decor", 1190000, 1490000, "Kim loại", "", "sp60"]
];

// lay duong dan anh san pham tu index.html (khoi <template id="kho-anh">)
// neu index.html khong khai bao thi dung ten anh o cot cuoi cua bien data
var khoAnh = {};
var khoTpl = document.getElementById("kho-anh");
if (khoTpl && khoTpl.content) {
    var dsAnh = khoTpl.content.querySelectorAll("img[data-sp]");
    for (var q = 0; q < dsAnh.length; q++) {
        khoAnh[dsAnh[q].getAttribute("data-sp")] = dsAnh[q].getAttribute("src");
    }
}

// san pham mac dinh (tu bien data o tren)
var spMacDinh = data.map(function (d, i) {
    var id = i + 1;
    return {
        id: id, ten: d[0], loai: d[1], gia: d[2], giaCu: d[3], chat: d[4], nhan: d[5],
        anh: d[6], mota: "", an: false,
        src: khoAnh[id] || ("img/" + d[6] + ".webp")
    };
});

// neu admin da sua danh sach san pham thi doc ban da luu trong trinh duyet
function docSP() {
    try {
        var ds = JSON.parse(localStorage.getItem("typhSP"));
        if (ds && ds.length) return ds;
    } catch (e) { }
    return spMacDinh.map(function (p) { return Object.assign({}, p); });
}

function luuSP() {
    localStorage.setItem("typhSP", JSON.stringify(products));
}

var products = docSP();


// =====================================================
// PHAN 2: HAM DUNG CHUNG
// =====================================================
function $(id) {
    return document.getElementById(id);
}

function fmt(n) {
    return Number(n).toLocaleString("vi-VN") + " VND";
}

// bo dau tieng viet de tim kiem "ghe sofa" van ra "Ghế sofa"
function boDau(s) {
    return s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D").toLowerCase();
}

function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function timSP(id) {
    return products.filter(function (p) { return p.id === id; })[0];
}

// khung anh: src la duong dan day du (vi du img/anh8.jpg)
// chua co anh thi hien ten file can them (xem .anh::before trong css)
function khung(src, them, loai, id) {
    var ten = src.indexOf("data:") === 0 ? "anh-tai-len" : src.replace(/^.*\//, "").replace(/\.[A-Za-z0-9]+$/, "");
    return '<div class="anh" data-ten="' + ten + '"' + (loai ? ' data-loai="' + loai + '" data-id="' + id + '"' : '') + '>' + (them || "") +
        '<img src="' + src + '" alt=""></div>';
}

// anh phu: them -2, -3, -4 truoc duoi file (img/anh8.jpg -> img/anh8-2.jpg)
function anhPhu(src, hau) {
    return src.replace(/(\.[A-Za-z0-9]+)$/, hau + "$1");
}

// =====================================================
// HINH MINH HOA: ve san bang SVG, tu hien khi chua co anh that
// (anh that bo vao thu muc img se tu thay the, khong can sua code)
// =====================================================
var bangMau = [   // [tuong, san, mau chinh, mau phu]
    ["#efe7dc", "#d9cbb8", "#8a6f5a", "#c9a27e"],
    ["#e6ebe9", "#cfd8d4", "#5f7a72", "#b7c9c1"],
    ["#ece6ef", "#d8cfdf", "#6e5a7e", "#bfa9cc"],
    ["#f1e8e4", "#e0cdc6", "#9b624c", "#d8a48f"],
    ["#e8e9ee", "#cfd2de", "#4a5368", "#9aa5c0"],
    ["#efece3", "#ddd6c2", "#7a7a4e", "#c4c08a"]
];

function veSVG(noiDung, w, h) {
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + ' ' + h + '" preserveAspectRatio="xMidYMid slice">' + noiDung + '</svg>';
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}

function nenPhong(m, bien) {
    var s = '<rect width="400" height="500" fill="' + m[0] + '"/>' +
        '<rect y="350" width="400" height="150" fill="' + m[1] + '"/>' +
        '<rect y="346" width="400" height="6" fill="#000" opacity=".07"/>';
    if (bien % 2 === 0) {
        s += '<rect x="290" y="70" width="70" height="90" rx="3" fill="#fff" opacity=".7"/><rect x="298" y="78" width="54" height="74" fill="' + m[3] + '" opacity=".6"/>';
    } else {
        s += '<circle cx="320" cy="110" r="38" fill="#fff" opacity=".55"/><circle cx="320" cy="110" r="28" fill="' + m[3] + '" opacity=".5"/>';
    }
    return s;
}

function bongDo(cx, cy, rx) {
    return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="10" fill="#000" opacity=".13"/>';
}

function veSofa(m) {
    return bongDo(200, 410, 160) +
        '<rect x="62" y="236" width="276" height="132" rx="30" fill="' + m[2] + '"/>' +
        '<rect x="36" y="288" width="64" height="106" rx="26" fill="' + m[2] + '"/>' +
        '<rect x="300" y="288" width="64" height="106" rx="26" fill="' + m[2] + '"/>' +
        '<rect x="86" y="318" width="228" height="70" rx="20" fill="' + m[3] + '"/>' +
        '<rect x="96" y="262" width="92" height="62" rx="18" fill="' + m[3] + '" opacity=".9"/>' +
        '<rect x="212" y="262" width="92" height="62" rx="18" fill="' + m[3] + '" opacity=".9"/>' +
        '<rect x="86" y="318" width="228" height="10" rx="5" fill="#000" opacity=".08"/>' +
        '<rect x="64" y="394" width="10" height="20" rx="3" fill="#3b2a20"/><rect x="326" y="394" width="10" height="20" rx="3" fill="#3b2a20"/>';
}

function veTham(m) {
    return '<ellipse cx="200" cy="400" rx="176" ry="54" fill="' + m[2] + '"/>' +
        '<ellipse cx="200" cy="400" rx="150" ry="42" fill="' + m[3] + '"/>' +
        '<ellipse cx="200" cy="400" rx="118" ry="30" fill="none" stroke="#fff" stroke-width="3" opacity=".55"/>' +
        '<ellipse cx="200" cy="400" rx="78" ry="18" fill="none" stroke="' + m[2] + '" stroke-width="3" opacity=".6"/>' +
        '<ellipse cx="200" cy="400" rx="36" ry="8" fill="' + m[2] + '" opacity=".7"/>' +
        '<rect x="150" y="300" width="100" height="14" rx="6" fill="#3b2a20" opacity=".85"/>' +
        '<rect x="162" y="314" width="8" height="46" fill="#3b2a20" opacity=".85"/><rect x="230" y="314" width="8" height="46" fill="#3b2a20" opacity=".85"/>';
}

function veGiuong(m) {
    return bongDo(200, 412, 170) +
        '<rect x="64" y="190" width="272" height="130" rx="18" fill="' + m[2] + '"/>' +
        '<rect x="50" y="290" width="300" height="82" rx="16" fill="#fbfaf7"/>' +
        '<rect x="50" y="322" width="300" height="54" rx="14" fill="' + m[3] + '"/>' +
        '<rect x="84" y="262" width="100" height="44" rx="18" fill="#fff"/><rect x="216" y="262" width="100" height="44" rx="18" fill="#fff"/>' +
        '<rect x="62" y="372" width="12" height="34" rx="3" fill="#3b2a20"/><rect x="326" y="372" width="12" height="34" rx="3" fill="#3b2a20"/>' +
        '<rect x="356" y="318" width="34" height="56" rx="4" fill="' + m[2] + '"/><rect x="361" y="306" width="24" height="14" rx="3" fill="' + m[3] + '"/>';
}

function veBan(m) {
    return bongDo(200, 410, 140) +
        '<rect x="70" y="270" width="260" height="20" rx="10" fill="' + m[2] + '"/>' +
        '<rect x="104" y="288" width="12" height="118" rx="4" fill="' + m[2] + '"/><rect x="284" y="288" width="12" height="118" rx="4" fill="' + m[2] + '"/>' +
        '<rect x="124" y="238" width="60" height="32" rx="5" fill="' + m[3] + '"/><rect x="132" y="224" width="52" height="14" rx="4" fill="#fff" opacity=".85"/>' +
        '<path d="M258 270 C244 244 248 214 258 200 C268 214 272 244 258 270 Z" fill="' + m[3] + '"/>' +
        '<path d="M258 200 C250 176 236 168 232 150 M258 200 C262 176 276 170 282 152" stroke="#5e7a4c" stroke-width="4" fill="none" stroke-linecap="round"/>';
}

function veGhe(m) {
    return bongDo(200, 410, 120) +
        '<rect x="128" y="206" width="144" height="130" rx="46" fill="' + m[2] + '"/>' +
        '<rect x="96" y="290" width="44" height="86" rx="20" fill="' + m[2] + '"/><rect x="260" y="290" width="44" height="86" rx="20" fill="' + m[2] + '"/>' +
        '<rect x="124" y="316" width="152" height="58" rx="22" fill="' + m[3] + '"/>' +
        '<rect x="108" y="372" width="9" height="40" rx="3" fill="#3b2a20"/><rect x="283" y="372" width="9" height="40" rx="3" fill="#3b2a20"/>';
}

function veTuke(m) {
    return bongDo(200, 412, 130) +
        '<rect x="90" y="150" width="220" height="250" rx="8" fill="' + m[2] + '"/>' +
        '<rect x="102" y="162" width="196" height="106" fill="#fbfaf7" opacity=".9"/>' +
        '<rect x="199" y="162" width="3" height="106" fill="' + m[2] + '"/>' +
        '<rect x="112" y="224" width="16" height="44" fill="' + m[3] + '"/><rect x="130" y="214" width="14" height="54" fill="' + m[2] + '"/><rect x="146" y="228" width="18" height="40" fill="' + m[3] + '"/>' +
        '<rect x="214" y="236" width="40" height="32" rx="4" fill="' + m[3] + '"/><circle cx="276" cy="250" r="14" fill="' + m[2] + '"/>' +
        '<rect x="102" y="280" width="94" height="108" rx="3" fill="' + m[3] + '"/><rect x="204" y="280" width="94" height="108" rx="3" fill="' + m[3] + '"/>' +
        '<rect x="178" y="326" width="6" height="22" rx="3" fill="' + m[2] + '"/><rect x="216" y="326" width="6" height="22" rx="3" fill="' + m[2] + '"/>' +
        '<rect x="100" y="400" width="10" height="14" fill="#3b2a20"/><rect x="290" y="400" width="10" height="14" fill="#3b2a20"/>';
}

function veDen(m) {
    return '<defs><radialGradient id="a"><stop offset="0" stop-color="#fff4c9" stop-opacity=".95"/><stop offset="1" stop-color="#fff4c9" stop-opacity="0"/></radialGradient></defs>' +
        '<circle cx="200" cy="210" r="150" fill="url(#a)"/>' +
        bongDo(200, 408, 70) +
        '<ellipse cx="200" cy="402" rx="52" ry="9" fill="#2f2f2f"/>' +
        '<rect x="197" y="196" width="6" height="206" fill="#2f2f2f"/>' +
        '<path d="M142 120 L258 120 L232 206 L168 206 Z" fill="' + m[3] + '"/>' +
        '<path d="M142 120 L258 120 L254 134 L146 134 Z" fill="' + m[2] + '" opacity=".5"/>';
}

function veDecor(m) {
    return bongDo(200, 410, 90) +
        '<path d="M150 400 C132 340 140 290 172 262 L228 262 C260 290 268 340 250 400 Z" fill="' + m[2] + '"/>' +
        '<rect x="168" y="244" width="64" height="22" rx="6" fill="' + m[3] + '"/>' +
        '<path d="M200 244 C196 190 170 170 160 130 M200 244 C204 184 230 166 244 126 M200 244 C200 190 200 160 202 112" stroke="#5e7a4c" stroke-width="5" fill="none" stroke-linecap="round"/>' +
        '<ellipse cx="160" cy="128" rx="14" ry="22" fill="#6f9a5a" transform="rotate(-24 160 128)"/><ellipse cx="244" cy="124" rx="14" ry="22" fill="#6f9a5a" transform="rotate(24 244 124)"/><ellipse cx="202" cy="108" rx="13" ry="22" fill="#7aa866"/>' +
        '<rect x="60" y="150" width="70" height="90" rx="3" fill="#fff" opacity=".85"/><rect x="68" y="158" width="54" height="74" fill="' + m[3] + '" opacity=".7"/>';
}

// anh minh hoa cho 1 san pham (loai = sofa, tham, giuong...; id de doi mau)
function hinhMinhHoa(loai, id) {
    var m = bangMau[Math.abs(id) % bangMau.length];
    var ve = { sofa: veSofa, tham: veTham, giuong: veGiuong, ban: veBan, ghe: veGhe, tuke: veTuke, den: veDen, decor: veDecor }[loai] || veDecor;
    return veSVG(nenPhong(m, id) + ve(m), 400, 500);
}

// anh minh hoa cho banner rong (mot phong khach)
function canhPhong(k) {
    var m = bangMau[Math.abs(k) % bangMau.length];
    var s = '<rect width="1600" height="700" fill="' + m[0] + '"/><rect y="530" width="1600" height="170" fill="' + m[1] + '"/><rect y="526" width="1600" height="8" fill="#000" opacity=".07"/>' +
        '<rect x="1040" y="80" width="330" height="400" fill="#fff" opacity=".8"/><rect x="1056" y="96" width="140" height="368" fill="#dcecf3" opacity=".8"/><rect x="1214" y="96" width="140" height="368" fill="#dcecf3" opacity=".8"/>' +
        '<polygon points="1056,464 1196,464 1040,640 700,640" fill="#fff" opacity=".12"/>' +
        '<rect x="330" y="110" width="170" height="220" fill="#fff" opacity=".7"/><rect x="342" y="122" width="146" height="196" fill="' + m[3] + '" opacity=".6"/><circle cx="415" cy="190" r="34" fill="' + m[2] + '" opacity=".5"/>' +
        '<rect x="530" y="150" width="110" height="150" fill="#fff" opacity=".7"/><rect x="540" y="160" width="90" height="130" fill="' + m[2] + '" opacity=".35"/>' +
        '<ellipse cx="640" cy="600" rx="470" ry="56" fill="' + m[3] + '" opacity=".65"/>' +
        '<rect x="300" y="340" width="680" height="200" rx="50" fill="' + m[2] + '"/><rect x="262" y="410" width="110" height="160" rx="44" fill="' + m[2] + '"/><rect x="908" y="410" width="110" height="160" rx="44" fill="' + m[2] + '"/>' +
        '<rect x="356" y="456" width="568" height="100" rx="30" fill="' + m[3] + '"/><rect x="380" y="372" width="200" height="104" rx="28" fill="' + m[3] + '" opacity=".9"/><rect x="700" y="372" width="200" height="104" rx="28" fill="' + m[3] + '" opacity=".9"/>' +
        '<rect x="520" y="560" width="240" height="22" rx="10" fill="#3b2a20" opacity=".85"/><rect x="544" y="580" width="14" height="50" fill="#3b2a20" opacity=".85"/><rect x="722" y="580" width="14" height="50" fill="#3b2a20" opacity=".85"/>' +
        '<rect x="1118" y="260" width="8" height="330" fill="#2f2f2f"/><path d="M1060 200 L1184 200 L1160 290 L1084 290 Z" fill="' + m[3] + '"/><ellipse cx="1122" cy="594" rx="56" ry="10" fill="#2f2f2f"/>' +
        '<path d="M170 590 C150 520 160 470 200 440 L250 440 C290 470 300 520 280 590 Z" fill="' + m[2] + '"/><ellipse cx="190" cy="400" rx="24" ry="48" fill="#6f9a5a" transform="rotate(-26 190 400)"/><ellipse cx="262" cy="396" rx="24" ry="50" fill="#7aa866" transform="rotate(26 262 396)"/><ellipse cx="226" cy="376" rx="22" ry="54" fill="#5e8a4c"/>';
    return veSVG(s, 1600, 700);
}

// logo doi tac gia lap
function logoMinhHoa(ten) {
    var t = String(ten).replace(/&/g, "&amp;").replace(/</g, "&lt;");
    return veSVG('<rect width="300" height="120" fill="#f1efeb"/><text x="150" y="70" text-anchor="middle" font-family="Arial,sans-serif" font-size="26" font-weight="700" letter-spacing="4" fill="#8c7965">' + t + '</text>', 300, 120);
}

// khung anh chua co anh that thi dung hinh minh hoa tuong ung
function dungMinhHoa(img) {
    var kh = img.closest ? img.closest(".anh") : null;
    if (!kh || img.getAttribute("data-mh")) {
        img.style.display = "none";
        return;
    }
    var uri = null;
    if (kh.getAttribute("data-loai")) uri = hinhMinhHoa(kh.getAttribute("data-loai"), Number(kh.getAttribute("data-id")) || 1);
    else if (kh.getAttribute("data-canh")) uri = canhPhong(Number(kh.getAttribute("data-canh")) || 0);
    else if (kh.getAttribute("data-logo")) uri = logoMinhHoa(kh.getAttribute("data-logo"));

    if (uri) {
        img.setAttribute("data-mh", "1");
        img.style.display = "";
        img.src = uri;
    } else {
        img.style.display = "none";
    }
}

// anh bi loi: thu lan luot cac duoi file khac (webp, jpg, jpeg, png), van khong co thi dung hinh minh hoa
var duoiAnh = ["webp", "jpg", "jpeg", "png"];

document.addEventListener("error", function (e) {
    var img = e.target;
    if (img.tagName !== "IMG") return;
    if (img.getAttribute("data-mh")) {
        img.style.display = "none";
        return;
    }

    var goc = img.getAttribute("data-goc");
    var m = (img.getAttribute("src") || "").match(/^(.*)\.(webp|jpg|jpeg|png)$/i);
    if (!goc && m) {
        goc = m[1];
        img.setAttribute("data-goc", goc);
        img.setAttribute("data-ext0", m[2].toLowerCase());
    }
    if (!goc) {
        dungMinhHoa(img);
        return;
    }

    var ext0 = img.getAttribute("data-ext0");
    var thuTu = [ext0].concat(duoiAnh.filter(function (x) { return x !== ext0; }));
    var thu = Number(img.getAttribute("data-thu") || 0) + 1;

    if (thu < thuTu.length) {
        img.setAttribute("data-thu", thu);
        img.src = goc + "." + thuTu[thu];
    } else {
        dungMinhHoa(img);
    }
}, true);

var toastTimer;
function thongBao(noiDung) {
    var t = $("toast");
    t.innerText = noiDung;
    t.classList.add("hien");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove("hien"); }, 2200);
}


// =====================================================
// PHAN 3: GIO HANG (luu trong localStorage)
// =====================================================
function layGio() {
    try {
        return (JSON.parse(localStorage.getItem("typhGio")) || []).filter(function (x) {
            var p = timSP(x.id);
            return p && !p.an;
        });
    } catch (e) {
        return [];
    }
}

function luuGio(g) {
    localStorage.setItem("typhGio", JSON.stringify(g));
    capNhatSoLuong();
}

function capNhatSoLuong() {
    var tong = 0;
    layGio().forEach(function (x) { tong += x.sl; });
    var badge = $("cart-count");
    badge.innerText = tong;
    badge.style.display = tong > 0 ? "flex" : "none";
}

function themVaoGio(id, sl, mau, yenLang) {
    var g = layGio();
    var daCo = false;

    g.forEach(function (x) {
        if (x.id === id && x.mau === mau) {
            x.sl += sl;
            daCo = true;
        }
    });
    if (!daCo) {
        g.push({ id: id, sl: sl, mau: mau });
    }

    luuGio(g);
    if (yenLang) return;
    thongBao("Đã thêm vào giỏ hàng");

    var badge = $("cart-count");
    badge.classList.remove("nay");
    void badge.offsetWidth;
    badge.classList.add("nay");
}

// tinh tien: tam tinh, giam gia (ma TYPH10), phi ship, tong
function tinhTien() {
    var tam = 0;
    layGio().forEach(function (x) { tam += timSP(x.id).gia * x.sl; });

    var ma = localStorage.getItem("typhMa") || "";
    var giam = ma === "TYPH10" ? Math.round(tam * 0.1) : 0;
    var ship = (tam - giam >= 10000000 || tam === 0) ? 0 : 300000;

    return { tam: tam, giam: giam, ship: ship, tong: tam - giam + ship, ma: ma };
}

function dongTien(ten, giaTri, cls) {
    return '<div class="row ' + (cls || "") + '"><span>' + ten + '</span><span>' + giaTri + '</span></div>';
}

function tomTatTien(t) {
    var h = dongTien("Tạm tính", fmt(t.tam));
    if (t.giam > 0) h += dongTien("Giảm giá (" + t.ma + ")", "- " + fmt(t.giam));
    h += dongTien("Phí vận chuyển", t.ship === 0 ? "Miễn phí" : fmt(t.ship));
    h += dongTien("Tổng cộng", fmt(t.tong), "total");
    return h;
}


// =====================================================
// PHAN 3B: TAI KHOAN (dang ky / dang nhap / dang xuat)
// Luu trong localStorage cua trinh duyet (chi la demo, chua co may chu that)
// =====================================================
var sauDangNhap = "#/";   // dang nhap xong thi quay ve trang nay

function layUsers() {
    try {
        return JSON.parse(localStorage.getItem("typhUsers")) || [];
    } catch (e) {
        return [];
    }
}

function timUser(email) {
    return layUsers().filter(function (u) { return u.email === email; })[0] || null;
}

// nguoi dang dang nhap (hoac null)
// Phien dang nhap luu bang sessionStorage nen MOI TAB co phien rieng:
// tab 1 dang nhap khach hang, tab 2 dang nhap admin van dung dong thoi duoc.
// (dong xoa ban cu luu chung trong localStorage tu phien ban truoc)
localStorage.removeItem("typhUser");

function layUser() {
    var email = sessionStorage.getItem("typhUser");
    var u = email ? timUser(email) : null;
    return u && !u.khoa ? u : null;
}

// khong luu mat khau that, chi luu ban ma hoa SHA-256
function bamMatKhau(email, mk) {
    var chuoi = "typh:" + email + ":" + mk;

    if (window.crypto && window.crypto.subtle && typeof TextEncoder !== "undefined") {
        return window.crypto.subtle.digest("SHA-256", new TextEncoder().encode(chuoi)).then(function (buf) {
            return Array.prototype.map.call(new Uint8Array(buf), function (b) {
                return ("0" + b.toString(16)).slice(-2);
            }).join("");
        });
    }

    // du phong neu trinh duyet cu khong ho tro
    var h = 5381;
    for (var i = 0; i < chuoi.length; i++) {
        h = ((h << 5) + h + chuoi.charCodeAt(i)) | 0;
    }
    return Promise.resolve("s" + (h >>> 0).toString(16));
}

// hien icon dang nhap / dang ky (hoac ten nguoi dung) tren header
function capNhatUser() {
    var u = layUser();
    var box = $("tai-khoan");
    capNhatSoYT();

    if (!u) {
        box.innerHTML =
            '<a href="#/login" class="nut-tk" title="Đăng nhập"><i class="fa-solid fa-right-to-bracket"></i><span>Đăng nhập</span></a>' +
            '<a href="#/register" class="nut-tk dk" title="Đăng ký"><i class="fa-solid fa-user-plus"></i><span>Đăng ký</span></a>';
        return;
    }

    var ten = u.ten.split(" ").pop();
    box.innerHTML =
        '<div class="user-menu">' +
        '<button class="nut-tk" data-mo-user title="Tài khoản"><i class="fa-solid fa-circle-user"></i><span>' + esc(ten) + '</span><i class="fa-solid fa-angle-down nho"></i></button>' +
        '<div class="user-drop" id="user-drop"><p><b>' + esc(u.ten) + '</b><small>' + esc(u.email) + '</small></p>' +
        '<a href="#/account/profile"><i class="fa-regular fa-user"></i> Hồ sơ của tôi</a>' +
        '<a href="#/account/orders"><i class="fa-solid fa-box-open"></i> Đơn hàng của tôi</a>' +
        '<a href="#/wishlist"><i class="fa-regular fa-heart"></i> Yêu thích</a>' +
        (u.role === "admin" ? '<a href="#/admin"><i class="fa-solid fa-gauge-high"></i> Trang quản trị</a>' : '') +
        '<button data-dang-xuat><i class="fa-solid fa-right-from-bracket"></i> Đăng xuất</button></div></div>';
}

// hien thong bao loi duoi tung o nhap (va to vien do o nhap sai)
function hienLoi(f, trang, truong, loi) {
    truong.forEach(function (k) {
        var el = $("loi-" + trang + "-" + k);
        if (el) el.innerText = loi[k] || "";

        var o = f.elements[k] ? f.elements[k].closest(".o-nhap") : null;
        if (o) {
            if (loi[k]) o.classList.add("sai");
            else o.classList.remove("sai");
        }
    });
}

// xoa chu do + xoa noi dung cu moi khi mo trang dang nhap / dang ky
function xoaLoiAuth() {
    ["login-email", "login-matkhau", "login-chung", "register-hoten", "register-email", "register-sdt", "register-matkhau", "register-nhaplai"].forEach(function (id) {
        var el = $("loi-" + id);
        if (el) el.innerText = "";
    });
    var all = document.querySelectorAll(".o-nhap");
    for (var i = 0; i < all.length; i++) all[i].classList.remove("sai");
    if ($("form-login").reset) $("form-login").reset();
    if ($("form-register").reset) $("form-register").reset();
}

function vaoTaiKhoan(user) {
    sessionStorage.setItem("typhUser", user.email);
    capNhatUser();
    var den = sauDangNhap;
    sauDangNhap = "#/";
    if (den === "#/" && user.role === "admin") den = "#/admin";
    if (location.hash === den) route();
    else location.hash = den;
}

function dangKy(f) {
    var ten = f.elements["hoten"].value.trim();
    var email = f.elements["email"].value.trim().toLowerCase();
    var sdt = f.elements["sdt"].value.replace(/\s/g, "");
    var mk = f.elements["matkhau"].value;
    var mk2 = f.elements["nhaplai"].value;

    var loi = {};
    if (ten.length < 2) loi.hoten = "Vui lòng nhập họ tên (ít nhất 2 ký tự)";

    if (!/^\S+@\S+\.\S+$/.test(email)) loi.email = "Email chưa đúng định dạng (ví dụ: ten@gmail.com)";
    else if (timUser(email)) loi.email = "Email này đã được đăng ký, hãy đăng nhập";

    if (sdt && !/^(0|\+84)\d{9,10}$/.test(sdt)) loi.sdt = "Số điện thoại chưa đúng";

    if (mk.length < 6) loi.matkhau = "Mật khẩu phải có ít nhất 6 ký tự";
    else if (!/[A-Za-z]/.test(mk) || !/\d/.test(mk)) loi.matkhau = "Mật khẩu cần có cả chữ và số";

    if (!loi.matkhau && mk2 !== mk) loi.nhaplai = "Mật khẩu nhập lại không khớp";
    if (!loi.matkhau && !mk2) loi.nhaplai = "Vui lòng nhập lại mật khẩu";

    hienLoi(f, "register", ["hoten", "email", "sdt", "matkhau", "nhaplai"], loi);
    if (Object.keys(loi).length > 0) return;

    bamMatKhau(email, mk).then(function (hash) {
        var ds = layUsers();
        var user = { ten: ten, email: email, sdt: sdt, mk: hash, role: "user", khoa: false, diachi: "", ngay: new Date().toLocaleDateString("vi-VN"), ts: Date.now() };
        ds.push(user);
        localStorage.setItem("typhUsers", JSON.stringify(ds));
        thongBao("Đăng ký thành công! Xin chào " + ten);
        vaoTaiKhoan(user);
    });
}

function dangNhap(f) {
    var email = f.elements["email"].value.trim().toLowerCase();
    var mk = f.elements["matkhau"].value;
    var user = null;

    var loi = {};
    if (!email) loi.email = "Vui lòng nhập email";
    else if (!/^\S+@\S+\.\S+$/.test(email)) loi.email = "Email chưa đúng định dạng";
    else {
        user = timUser(email);
        if (!user) loi.email = "Email này chưa được đăng ký";
    }
    if (!mk) loi.matkhau = "Vui lòng nhập mật khẩu";

    hienLoi(f, "login", ["email", "matkhau"], loi);
    $("loi-login-chung").innerText = "";
    if (Object.keys(loi).length > 0) return;

    bamMatKhau(email, mk).then(function (hash) {
        if (hash !== user.mk) {
            hienLoi(f, "login", ["email", "matkhau"], { matkhau: "Mật khẩu không đúng" });
            return;
        }
        if (user.khoa) {
            hienLoi(f, "login", ["email", "matkhau"], { email: "Tài khoản này đã bị khóa, hãy liên hệ quản trị viên" });
            return;
        }
        thongBao("Đăng nhập thành công! Xin chào " + user.ten);
        vaoTaiKhoan(user);
    });
}


// =====================================================
// PHAN 4: HIEN THI CAC TRANG
// =====================================================

// the san pham (dung o trang chu, trang san pham, san pham lien quan)
function theSP(p) {
    var nhan = "";
    if (p.giaCu) {
        nhan = '<span class="tag tag-sale">-' + Math.round((1 - p.gia / p.giaCu) * 100) + '%</span>';
    } else if (p.nhan === "best") {
        nhan = '<span class="tag">BEST SELLER</span>';
    } else if (p.nhan === "moi") {
        nhan = '<span class="tag">MỚI</span>';
    }

    return '<div class="sp">' +
        '<div class="sp-hinh">' +
        '<a href="#/product/' + p.id + '">' + khung(p.src, nhan, p.loai, p.id) + '</a>' +
        '<button class="nut-tim' + (daYeuThich(p.id) ? ' on' : '') + '" data-yt="' + p.id + '" aria-label="Yêu thích"><i class="fa-' + (daYeuThich(p.id) ? 'solid' : 'regular') + ' fa-heart"></i></button>' +
        '<button class="nut-xem" data-xem="' + p.id + '" aria-label="Xem nhanh"><i class="fa-regular fa-eye"></i></button>' +
        '<button class="nut-them" data-add="' + p.id + '"><i class="fa-solid fa-cart-plus"></i> Thêm vào giỏ</button>' +
        '</div>' +
        '<p class="loai">' + tenLoai[p.loai].toUpperCase() + '</p>' +
        '<h4><a href="#/product/' + p.id + '">' + esc(p.ten) + '</a></h4>' +
        '<div class="gia">' + fmt(p.gia) + (p.giaCu ? ' <s>' + fmt(p.giaCu) + '</s>' : '') + '</div>' +
        '</div>';
}

// ---------- trang chu ----------
// best seller: tab Sofa / Thảm / Giường / Bàn, truot ngang duoc bang mui ten
function veBest(tab) {
    var ds = products.filter(function (p) { return p.loai === tab && !p.an; });
    ds.sort(function (a, b) { return (b.nhan === "best" ? 1 : 0) - (a.nhan === "best" ? 1 : 0); });

    $("ds-best").innerHTML = ds.slice(0, 8).map(theSP).join("");
    $("ds-best").scrollLeft = 0;
    $("best-xem").setAttribute("href", "#/shop/" + tab);

    var tabs = document.querySelectorAll("[data-tab]");
    for (var i = 0; i < tabs.length; i++) {
        if (tabs[i].getAttribute("data-tab") === tab) tabs[i].classList.add("chon");
        else tabs[i].classList.remove("chon");
    }
}

// cac slider tren trang chu: banner chinh (hero) va banner phong
var sliders = {
    phong: { now: 0, slide: "#slider-phong .slide", cham: "#slider-phong .cham", track: "slides" },
    hero: { now: 0, slide: "#hero .hslide", cham: "#hero .cham", track: "hslides" }
};

function dungSlide(i, ten) {
    var s = sliders[ten || "phong"];
    var ds = document.querySelectorAll(s.slide);
    if (ds.length === 0) return;

    s.now = (i + ds.length) % ds.length;
    $(s.track).style.transform = "translateX(-" + (s.now * 100) + "%)";

    for (var j = 0; j < ds.length; j++) {
        if (j === s.now) ds[j].classList.add("dang");
        else ds[j].classList.remove("dang");
    }
    var cham = document.querySelectorAll(s.cham);
    for (var k = 0; k < cham.length; k++) {
        if (k === s.now) cham[k].classList.add("chon");
        else cham[k].classList.remove("chon");
    }
}

function veHome() {
    veBest("sofa");
    // sale cuoi nam: 4 san pham dau tien dang giam gia
    $("ds-sale").innerHTML = products.filter(function (p) { return p.giaCu > 0 && !p.an; }).slice(0, 4).map(theSP).join("");
    $("ds-moi").innerHTML = products.filter(function (p) { return p.nhan === "moi" && !p.an; }).slice(0, 8).map(theSP).join("");
}

// form lien he o cuoi trang (luu vao localStorage, chua gui di dau)
function lienHe(f) {
    var ten = f.elements["ten"].value.trim();
    var sdt = f.elements["sdt"].value.replace(/\s/g, "");

    var loi = {};
    if (ten.length < 2) loi.ten = "Vui lòng nhập họ tên";
    if (!/^(0|\+84)\d{9,10}$/.test(sdt)) loi.sdt = "Số điện thoại chưa đúng";

    $("loi-lh-ten").innerText = loi.ten || "";
    $("loi-lh-sdt").innerText = loi.sdt || "";
    if (Object.keys(loi).length > 0) return;

    var ds = [];
    try { ds = JSON.parse(localStorage.getItem("typhLienHe")) || []; } catch (e) { ds = []; }
    ds.push({ ten: ten, sdt: sdt, noidung: f.elements["noidung"].value.trim(), ngay: new Date().toLocaleString("vi-VN") });
    localStorage.setItem("typhLienHe", JSON.stringify(ds));

    thongBao("Đã gửi thông tin! TYPH sẽ liên hệ với bạn sớm.");
    f.reset();
}

// ---------- trang san pham: loc + tim kiem + sap xep ----------
var loc = { cat: "all", gia: [], chat: [], q: "", sort: "moi", trang: 1 };

function locSP() {
    var tuKhoa = boDau(loc.q.trim());

    var kq = products.filter(function (p) {
        if (p.an) return false;
        if (loc.cat === "sale") {
            if (!p.giaCu) return false;
        } else if (loc.cat !== "all" && p.loai !== loc.cat) {
            return false;
        }

        if (tuKhoa && boDau(p.ten + " " + tenLoai[p.loai] + " " + p.chat).indexOf(tuKhoa) === -1) return false;

        if (loc.chat.length && loc.chat.indexOf(p.chat) === -1) return false;

        if (loc.gia.length) {
            var ok = false;
            loc.gia.forEach(function (i) {
                if (p.gia >= dsGia[i].min && p.gia < dsGia[i].max) ok = true;
            });
            if (!ok) return false;
        }
        return true;
    });

    kq.sort(function (a, b) {
        if (loc.sort === "gia-tang") return a.gia - b.gia;
        if (loc.sort === "gia-giam") return b.gia - a.gia;
        if (loc.sort === "ten") return a.ten.localeCompare(b.ten, "vi");
        return b.id - a.id;
    });
    return kq;
}

function itemCat(k, ten) {
    return '<li><a href="#/shop' + (k === "all" ? "" : "/" + k) + '"' + (loc.cat === k ? ' class="dang"' : '') + '>' + ten + '</a></li>';
}

function veSidebar() {
    var h = '<h4>Danh mục</h4><ul class="loc-cat">' + itemCat("all", "Tất cả sản phẩm");
    for (var k in tenLoai) {
        h += itemCat(k, tenLoai[k]);
    }
    h += itemCat("sale", "Đang giảm giá") + '</ul>';

    h += '<h4>Khoảng giá</h4>';
    dsGia.forEach(function (g, i) {
        h += '<label><input type="checkbox" data-gia="' + i + '"' + (loc.gia.indexOf(i) > -1 ? " checked" : "") + '> ' + g.ten + '</label>';
    });

    h += '<h4>Chất liệu</h4>';
    dsChat.forEach(function (c) {
        h += '<label><input type="checkbox" data-chat="' + c + '"' + (loc.chat.indexOf(c) > -1 ? " checked" : "") + '> ' + c + '</label>';
    });

    h += '<button class="btn-dark xoa-loc" id="xoa-loc">Xóa bộ lọc</button>';
    $("sidebar").innerHTML = h;
}

function veShop() {
    veSidebar();
    var kq = locSP();

    var tieuDe = loc.cat === "all" ? "Tất cả sản phẩm" : (loc.cat === "sale" ? "Đang giảm giá" : tenLoai[loc.cat]);
    $("shop-tieude").innerText = loc.q.trim() ? 'Kết quả cho "' + loc.q.trim() + '"' : tieuDe;
    $("shop-dem").innerText = kq.length + " sản phẩm";
    $("sort-select").value = loc.sort;

    var allInput = document.querySelectorAll(".form-tim input");
    for (var i = 0; i < allInput.length; i++) {
        allInput[i].value = loc.q;
    }

    var hien = kq.slice(0, loc.trang * 12);
    if (hien.length === 0) {
        $("ds-shop").innerHTML = '<p class="khong-co">Không tìm thấy sản phẩm phù hợp. Hãy thử bỏ bớt bộ lọc hoặc đổi từ khóa khác.</p>';
    } else {
        $("ds-shop").innerHTML = hien.map(theSP).join("");
    }
    $("xem-them").style.display = kq.length > hien.length ? "inline-block" : "none";
}

function resetLoc() {
    loc.q = "";
    loc.gia = [];
    loc.chat = [];
    loc.sort = "moi";
    loc.trang = 1;
}

function timKiem(q) {
    resetLoc();
    loc.q = q;
    loc.cat = "all";
    if (location.hash === "#/shop") {
        veShop();
    } else {
        location.hash = "#/shop";
    }
}

// ---------- trang chi tiet san pham ----------
function veChiTiet(id) {
    var p = timSP(id);
    if (!p || p.an) {
        location.hash = "#/shop";
        return;
    }

    var thumbs = "";
    [p.src, anhPhu(p.src, "-2"), anhPhu(p.src, "-3"), anhPhu(p.src, "-4")].forEach(function (a, i) {
        thumbs += '<div class="thumb' + (i === 0 ? " chon" : "") + '" data-thumb="' + a + '" data-bien="' + (p.id + i * 7) + '">' + khung(a, "", p.loai, p.id + i * 7) + '</div>';
    });

    var mau = "";
    mauList.forEach(function (m, i) {
        mau += '<span class="mau-chip' + (i === 0 ? " chon" : "") + '" data-mau="' + m.ten + '" title="' + m.ten + '" style="background-color:' + m.ma + '"></span>';
    });

    var lienQuan = products.filter(function (x) { return x.loai === p.loai && x.id !== p.id && !x.an; }).slice(0, 4).map(theSP).join("");
    var baoHanh = (p.loai === "sofa" || p.loai === "giuong") ? "36 tháng" : "12 tháng";

    $("chi-tiet-noidung").innerHTML =
        '<p class="duong-dan pad"><a href="#/">Trang chủ</a> / <a href="#/shop/' + p.loai + '">' + tenLoai[p.loai] + '</a> / ' + esc(p.ten) + '</p>' +
        '<div id="ct">' +
        '<div><div id="anh-lon">' + khung(p.src, "", p.loai, p.id) + '</div><div class="thumbs">' + thumbs + '</div></div>' +
        '<div class="info" data-id="' + p.id + '">' +
        '<h2>' + esc(p.ten) + '</h2>' +
        '<div class="stars"><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star-half-stroke"></i> <span>4.8 (126 đánh giá)</span></div>' +
        '<div class="gia-lon">' + fmt(p.gia) + (p.giaCu ? ' <s>' + fmt(p.giaCu) + '</s>' : '') + '</div>' +
        '<p class="short">' + esc(p.mota || moTaLoai[p.loai]) + '</p>' +
        '<h5>Màu sắc</h5><div class="mau">' + mau + '</div>' +
        '<h5>Số lượng</h5><div class="sl-box"><button data-sl="-1">-</button><input type="text" id="sl" value="1" readonly><button data-sl="1">+</button></div>' +
        '<div class="btn-row"><button class="btn btn-dark" data-add-ct>Thêm vào giỏ hàng</button><button class="btn btn-out" data-mua-ngay>Mua ngay</button><button class="btn btn-out yt-ct' + (daYeuThich(p.id) ? ' on' : '') + '" data-yt="' + p.id + '"><i class="fa-' + (daYeuThich(p.id) ? 'solid' : 'regular') + ' fa-heart"></i> Yêu thích</button></div>' +
        '<ul class="policy"><li><i class="fa-solid fa-truck"></i> Miễn phí vận chuyển cho đơn từ 10 triệu</li><li><i class="fa-solid fa-shield-halved"></i> Bảo hành ' + baoHanh + '</li><li><i class="fa-solid fa-rotate-left"></i> Đổi trả linh hoạt trong 7 ngày</li></ul>' +
        '</div></div>' +
        '<h3 class="tieu-de-nho">Thông tin sản phẩm</h3>' +
        '<table class="thong-so"><tr><td>Danh mục</td><td>' + tenLoai[p.loai] + '</td></tr><tr><td>Chất liệu</td><td>' + p.chat + '</td></tr><tr><td>Bảo hành</td><td>' + baoHanh + '</td></tr><tr><td>Mã sản phẩm</td><td>TYPH-' + (1000 + p.id) + '</td></tr></table>' +
        '<h3 class="tieu-de-nho">Sản phẩm liên quan</h3><div class="shop-grid four">' + lienQuan + '</div>';
}

// ---------- trang gio hang ----------
function veGio() {
    var g = layGio();
    var box = $("gio-noidung");

    if (g.length === 0) {
        box.innerHTML = '<div class="trong"><i class="fa-solid fa-bag-shopping"></i><p>Giỏ hàng của bạn đang trống.</p><a href="#/shop" class="btn btn-dark">Tiếp tục mua sắm</a></div>';
        return;
    }

    var hang = "";
    g.forEach(function (x, i) {
        var p = timSP(x.id);
        hang += '<tr><td><div class="item"><a href="#/product/' + p.id + '" class="item-anh">' + khung(p.src, "", p.loai, p.id) + '</a>' +
            '<div><h4>' + esc(p.ten) + '</h4><p>Màu: ' + esc(x.mau) + '</p></div></div></td>' +
            '<td>' + fmt(p.gia) + '</td>' +
            '<td><div class="sl-box"><button data-gio-sl="' + i + ':-1">-</button><span>' + x.sl + '</span><button data-gio-sl="' + i + ':1">+</button></div></td>' +
            '<td>' + fmt(p.gia * x.sl) + '</td>' +
            '<td><i class="fa-regular fa-trash-can xoa" data-xoa="' + i + '"></i></td></tr>';
    });

    var t = tinhTien();
    box.innerHTML =
        '<p class="duong-dan pad"><a href="#/">Trang chủ</a> / Giỏ hàng</p>' +
        '<h2 class="tieu-de-nho">Giỏ hàng của bạn</h2>' +
        '<div class="gio-layout"><div>' +
        '<div class="table-wrap"><table class="bang-gio"><thead><tr><th>Sản phẩm</th><th>Đơn giá</th><th>Số lượng</th><th>Thành tiền</th><th></th></tr></thead><tbody>' + hang + '</tbody></table></div>' +
        '<a href="#/shop" class="quay-lai"><i class="fa-solid fa-arrow-left"></i> Tiếp tục mua sắm</a></div>' +
        '<div class="summary"><h3>Tóm tắt đơn hàng</h3>' + tomTatTien(t) +
        '<div class="coupon"><input type="text" id="ma-giam" placeholder="Mã giảm giá (thử TYPH10)"><button data-ap-ma>Áp dụng</button></div>' +
        '<a href="#/checkout" class="btn btn-dark full">Tiến hành đặt hàng</a></div></div>';
}

// ---------- trang thanh toan ----------
function veThanhToan() {
    var g = layGio();
    if (g.length === 0) {
        location.hash = "#/cart";
        return;
    }

    var ds = "";
    g.forEach(function (x) {
        var p = timSP(x.id);
        ds += '<div class="tt-sp"><span>' + esc(p.ten) + ' <small>(' + esc(x.mau) + ') × ' + x.sl + '</small></span><b>' + fmt(p.gia * x.sl) + '</b></div>';
    });

    var tp = ["Hà Nội", "TP. Hồ Chí Minh", "Đà Nẵng", "Cần Thơ", "Hải Phòng", "Tỉnh / thành khác"];
    var opt = tp.map(function (t) { return '<option>' + t + '</option>'; }).join("");

    var u = layUser();
    var nhac = u ? "" : '<p class="nhac-dn">Bạn đã có tài khoản? <a href="#/login" data-sau="#/checkout">Đăng nhập</a> để điền nhanh thông tin. Chưa có? <a href="#/register" data-sau="#/checkout">Đăng ký</a></p>';

    $("tt-noidung").innerHTML =
        '<p class="duong-dan pad"><a href="#/">Trang chủ</a> / <a href="#/cart">Giỏ hàng</a> / Đặt hàng</p>' + nhac +
        '<h2 class="tieu-de-nho">Thông tin đặt hàng</h2>' +
        '<form id="form-dat-hang" class="gio-layout" novalidate><div class="form-tt">' +
        '<label>Họ và tên *<input type="text" name="ten"><em class="loi" id="loi-ten"></em></label>' +
        '<label>Số điện thoại *<input type="text" name="sdt" placeholder="0901234567"><em class="loi" id="loi-sdt"></em></label>' +
        '<label>Email<input type="text" name="email"><em class="loi" id="loi-email"></em></label>' +
        '<label>Tỉnh / thành phố<select name="thanhpho">' + opt + '</select></label>' +
        '<label>Địa chỉ nhận hàng *<input type="text" name="diachi" placeholder="Số nhà, đường, phường / xã, quận / huyện"><em class="loi" id="loi-diachi"></em></label>' +
        '<label>Ghi chú<textarea name="ghichu" rows="3"></textarea></label>' +
        '<h4>Phương thức thanh toán</h4>' +
        '<label class="radio"><input type="radio" name="thanhtoan" value="Thanh toán khi nhận hàng (COD)" checked> Thanh toán khi nhận hàng (COD)</label>' +
        '<label class="radio"><input type="radio" name="thanhtoan" value="Chuyển khoản ngân hàng"> Chuyển khoản ngân hàng</label>' +
        '</div><div class="summary"><h3>Đơn hàng của bạn</h3>' + ds + '<div class="gach"></div>' + tomTatTien(tinhTien()) +
        '<button type="submit" class="btn btn-dark full">Đặt hàng</button></div></form>';

    // da dang nhap thi dien san ho ten, so dien thoai, email
    if (u) {
        var form = $("form-dat-hang");
        form.elements["ten"].value = u.ten;
        form.elements["sdt"].value = u.sdt || "";
        form.elements["email"].value = u.email;
    }
}

function datHang(f) {
    var ten = f.elements["ten"].value.trim();
    var sdt = f.elements["sdt"].value.replace(/\s/g, "");
    var email = f.elements["email"].value.trim();
    var diachi = f.elements["diachi"].value.trim();

    var loi = {};
    if (ten.length < 2) loi.ten = "Vui lòng nhập họ tên";
    if (!/^(0|\+84)\d{9,10}$/.test(sdt)) loi.sdt = "Số điện thoại chưa đúng";
    if (email && !/^\S+@\S+\.\S+$/.test(email)) loi.email = "Email chưa đúng";
    if (diachi.length < 5) loi.diachi = "Vui lòng nhập địa chỉ nhận hàng";

    ["ten", "sdt", "email", "diachi"].forEach(function (k) {
        $("loi-" + k).innerText = loi[k] || "";
    });
    if (Object.keys(loi).length > 0) return;

    var hang = layGio().map(function (x) {
        var p = timSP(x.id);
        return { ten: p.ten, mau: x.mau, sl: x.sl, gia: p.gia };
    });

    var don = {
        ma: "TYPH" + Date.now().toString().slice(-6),
        ngay: new Date().toLocaleString("vi-VN"),
        khach: { ten: ten, sdt: sdt, email: email, diachi: diachi + ", " + f.elements["thanhpho"].value },
        thanhtoan: f.elements["thanhtoan"].value,
        nguoiDung: layUser() ? layUser().email : "",
        ts: Date.now(),
        trangthai: "Chờ xác nhận",
        hang: hang,
        tien: tinhTien()
    };

    var all = [];
    try { all = JSON.parse(localStorage.getItem("typhDon")) || []; } catch (e) { all = []; }
    all.push(don);
    localStorage.setItem("typhDon", JSON.stringify(all));
    localStorage.setItem("typhLast", JSON.stringify(don));

    luuGio([]);
    localStorage.removeItem("typhMa");
    location.hash = "#/done";
}

// ---------- trang dat hang thanh cong ----------
function veXong() {
    var don = null;
    try { don = JSON.parse(localStorage.getItem("typhLast")); } catch (e) { don = null; }
    if (!don) {
        location.hash = "#/";
        return;
    }

    var ds = "";
    don.hang.forEach(function (x) {
        ds += '<div class="tt-sp"><span>' + esc(x.ten) + ' <small>(' + esc(x.mau) + ') × ' + x.sl + '</small></span><b>' + fmt(x.gia * x.sl) + '</b></div>';
    });

    $("xong-noidung").innerHTML =
        '<div class="xong"><i class="fa-regular fa-circle-check"></i>' +
        '<h2>Đặt hàng thành công!</h2>' +
        '<p>Cảm ơn <b>' + esc(don.khach.ten) + '</b>. Mã đơn hàng của bạn là <b>' + esc(don.ma) + '</b>.</p>' +
        '<p class="nho">Giao đến: ' + esc(don.khach.diachi) + ' · SĐT: ' + esc(don.khach.sdt) + '<br>Thanh toán: ' + esc(don.thanhtoan) + '</p>' +
        '<div class="summary">' + ds + '<div class="gach"></div>' + tomTatTien(don.tien) + '</div>' +
        '<a href="#/shop" class="btn btn-dark">Tiếp tục mua sắm</a></div>';
}


// =====================================================
// PHAN 4B: HOP THOAI, YEU THICH, TAI KHOAN CUA TOI
// =====================================================
var dsTrangThai = ["Chờ xác nhận", "Đang giao", "Hoàn thành", "Đã hủy"];
var mauTrangThai = { "Chờ xác nhận": "cho", "Đang giao": "giao", "Hoàn thành": "xong", "Đã hủy": "huy" };

function layDon() {
    var ds = [];
    try { ds = JSON.parse(localStorage.getItem("typhDon")) || []; } catch (e) { ds = []; }
    ds.forEach(function (d) { d.trangthai = d.trangthai || "Chờ xác nhận"; });
    return ds;
}

function luuDon(ds) {
    localStorage.setItem("typhDon", JSON.stringify(ds));
}

function timDon(ma) {
    return layDon().filter(function (d) { return d.ma === ma; })[0] || null;
}

function badgeTT(tt) {
    return '<span class="bd bd-' + (mauTrangThai[tt] || "cho") + '">' + esc(tt || "Chờ xác nhận") + '</span>';
}

function ngayGio(ts) {
    return ts ? new Date(ts).toLocaleString("vi-VN") : "-";
}

function laAdmin() {
    var u = layUser();
    return !!u && u.role === "admin";
}

function luuUsers(ds) {
    localStorage.setItem("typhUsers", JSON.stringify(ds));
}

// ---------- hop thoai (modal) ----------
var hanhDongCho = null;

function moModal(html) {
    $("modal-hop").innerHTML = html;
    $("modal").classList.add("mo");
    document.body.classList.add("khoa-cuon");
}

function dongModal() {
    $("modal").classList.remove("mo");
    document.body.classList.remove("khoa-cuon");
    hanhDongCho = null;
}

// hop thoai xac nhan (noiDung phai la chuoi da esc)
function xacNhan(noiDung, hanhDong, nhan) {
    hanhDongCho = hanhDong;
    moModal('<div class="xn"><h3>Xác nhận</h3><p>' + noiDung + '</p><div class="xn-nut"><button class="btn btn-out" data-dong-modal>Hủy</button><button class="btn btn-dark" data-xn-ok>' + (nhan || "Đồng ý") + '</button></div></div>');
}

// ---------- yeu thich ----------
function layYT() {
    try { return JSON.parse(localStorage.getItem("typhYT")) || {}; } catch (e) { return {}; }
}

function dsYT() {
    var u = layUser();
    if (!u) return [];
    return (layYT()[u.email] || []).filter(function (id) {
        var p = timSP(id);
        return p && !p.an;
    });
}

function daYeuThich(id) {
    return dsYT().indexOf(id) > -1;
}

// tra ve true neu vua them, false neu vua bo, null neu chua dang nhap
function doiYeuThich(id) {
    var u = layUser();
    if (!u) return null;
    var all = layYT();
    var ds = all[u.email] || [];
    var vt = ds.indexOf(id);
    if (vt > -1) ds.splice(vt, 1);
    else ds.push(id);
    all[u.email] = ds;
    localStorage.setItem("typhYT", JSON.stringify(all));
    return vt === -1;
}

// cap nhat con so tren bieu tuong tim o header
function capNhatSoYT(hieuUng) {
    var badge = $("wish-count");
    if (!badge) return;
    var n = dsYT().length;
    badge.innerText = n;
    badge.style.display = n > 0 ? "flex" : "none";
    if (hieuUng) {
        badge.classList.remove("nay");
        void badge.offsetWidth;
        badge.classList.add("nay");
    }
}

// trang rieng: #/wishlist
function veYeuThich() {
    var ds = dsYT().map(timSP);
    var nd = '<p class="duong-dan pad"><a href="#/">Trang chủ</a> / Sản phẩm yêu thích</p>' +
        '<div class="yt-dau"><h2 class="tieu-de-nho">Sản phẩm yêu thích</h2>' +
        (ds.length > 0 ? '<span class="yt-dem">' + ds.length + ' sản phẩm</span>' : '') + '</div>';
    if (ds.length === 0) {
        nd += '<div class="trong"><i class="fa-regular fa-heart"></i><p>Bạn chưa lưu sản phẩm nào. Bấm biểu tượng trái tim trên sản phẩm để lưu lại.</p><a href="#/shop" class="btn btn-dark">Khám phá sản phẩm</a></div>';
    } else {
        nd += '<div class="shop-grid yt-luoi">' + ds.map(theSP).join("") + '</div>';
    }
    $("wishlist-noidung").innerHTML = nd;
}

// ---------- xem nhanh san pham ----------
function moXemNhanh(id) {
    var p = timSP(id);
    if (!p || p.an) return;

    var mau = mauList.map(function (m, i) {
        return '<span class="qv-mau' + (i === 0 ? " chon" : "") + '" data-qv-mau="' + m.ten + '" title="' + m.ten + '" style="background-color:' + m.ma + '"></span>';
    }).join("");

    moModal('<div class="qv"><button class="modal-x" data-dong-modal aria-label="Đóng"><i class="fa-solid fa-xmark"></i></button>' +
        '<div class="qv-anh">' + khung(p.src, "", p.loai, p.id) + '</div>' +
        '<div class="qv-chu" data-qv-id="' + p.id + '"><p class="loai">' + tenLoai[p.loai].toUpperCase() + '</p><h3>' + esc(p.ten) + '</h3>' +
        '<div class="gia-lon">' + fmt(p.gia) + (p.giaCu ? ' <s>' + fmt(p.giaCu) + '</s>' : '') + '</div>' +
        '<p class="short">' + esc(p.mota || moTaLoai[p.loai]) + '</p>' +
        '<h5>Màu sắc</h5><div class="mau">' + mau + '</div>' +
        '<h5>Số lượng</h5><div class="sl-box"><button data-qv-sl="-1">-</button><input type="text" id="qv-sl" value="1" readonly><button data-qv-sl="1">+</button></div>' +
        '<div class="btn-row"><button class="btn btn-dark" data-qv-add>Thêm vào giỏ</button><a class="btn btn-out" href="#/product/' + p.id + '" data-dong-modal>Xem chi tiết</a></div></div></div>');
}

// ---------- chi tiet 1 don hang (dung cho khach va admin) ----------
function chiTietDon(ma) {
    var d = timDon(ma);
    if (!d) return;
    var ds = d.hang.map(function (x) {
        return '<div class="tt-sp"><span>' + esc(x.ten) + ' <small>(' + esc(x.mau) + ') × ' + x.sl + '</small></span><b>' + fmt(x.gia * x.sl) + '</b></div>';
    }).join("");

    moModal('<div class="fm"><button class="modal-x" data-dong-modal aria-label="Đóng"><i class="fa-solid fa-xmark"></i></button>' +
        '<h3>Đơn hàng ' + esc(d.ma) + ' ' + badgeTT(d.trangthai) + '</h3>' +
        '<p class="nho-chu">Đặt lúc: ' + esc(d.ts ? ngayGio(d.ts) : d.ngay) + '</p>' +
        '<div class="ct-don"><div><h4>Người nhận</h4><p>' + esc(d.khach.ten) + '<br>' + esc(d.khach.sdt) + (d.khach.email ? '<br>' + esc(d.khach.email) : '') + '<br>' + esc(d.khach.diachi) + '</p></div>' +
        '<div><h4>Thanh toán</h4><p>' + esc(d.thanhtoan) + '</p></div></div>' +
        '<div class="summary">' + ds + '<div class="gach"></div>' + tomTatTien(d.tien) + '</div></div>');
}

// khach huy don cua minh (chi khi con "Cho xac nhan")
function huyDonUser(ma) {
    var u = layUser();
    var ds = layDon();
    var d = ds.filter(function (x) { return x.ma === ma; })[0];
    if (!u || !d || d.nguoiDung !== u.email || d.trangthai !== "Chờ xác nhận") return false;
    d.trangthai = "Đã hủy";
    luuDon(ds);
    return true;
}

// mua lai cac san pham cua mot don cu
function muaLai(ma) {
    var d = timDon(ma);
    if (!d) return 0;
    var them = 0;
    d.hang.forEach(function (x) {
        var p = products.filter(function (s) { return s.ten === x.ten && !s.an; })[0];
        if (p) {
            themVaoGio(p.id, x.sl, x.mau, true);
            them++;
        }
    });
    return them;
}

// ---------- trang tai khoan cua toi ----------
function ndHoSo(u) {
    return '<h2 class="tieu-de-nho tk-h">Hồ sơ của tôi</h2>' +
        '<form id="form-ho-so" class="khung-form" novalidate>' +
        '<label>Họ và tên<span class="o-nhap"><i class="fa-regular fa-user"></i><input type="text" name="hoten" value="' + esc(u.ten) + '"></span><em class="loi" id="loi-hs-hoten"></em></label>' +
        '<label>Email<span class="o-nhap tat"><i class="fa-regular fa-envelope"></i><input type="text" value="' + esc(u.email) + '" disabled></span></label>' +
        '<label>Số điện thoại<span class="o-nhap"><i class="fa-solid fa-phone"></i><input type="text" name="sdt" value="' + esc(u.sdt || "") + '"></span><em class="loi" id="loi-hs-sdt"></em></label>' +
        '<label>Địa chỉ nhận hàng<span class="o-nhap"><i class="fa-solid fa-location-dot"></i><input type="text" name="diachi" value="' + esc(u.diachi || "") + '"></span></label>' +
        '<button type="submit" class="btn btn-dark">Lưu thay đổi</button></form>' +
        '<h3 class="tieu-de-nho tk-h">Đổi mật khẩu</h3>' +
        '<form id="form-doi-mk" class="khung-form" novalidate>' +
        '<label>Mật khẩu hiện tại<span class="o-nhap"><i class="fa-solid fa-lock"></i><input type="password" name="hientai" autocomplete="current-password"></span><em class="loi" id="loi-mk-hientai"></em></label>' +
        '<label>Mật khẩu mới <small>(ít nhất 6 ký tự, có chữ và số)</small><span class="o-nhap"><i class="fa-solid fa-lock"></i><input type="password" name="moi" autocomplete="new-password"></span><em class="loi" id="loi-mk-moi"></em></label>' +
        '<label>Nhập lại mật khẩu mới<span class="o-nhap"><i class="fa-solid fa-lock"></i><input type="password" name="nhaplai" autocomplete="new-password"></span><em class="loi" id="loi-mk-nhaplai"></em></label>' +
        '<button type="submit" class="btn btn-out">Đổi mật khẩu</button></form>';
}

function htmlDonKhach(d) {
    var ds = d.hang.map(function (x) { return '<li>' + esc(x.ten) + ' <small>(' + esc(x.mau) + ') × ' + x.sl + '</small></li>'; }).join("");
    var nut = '<button class="btn btn-out nho" data-chi-tiet-don="' + esc(d.ma) + '">Chi tiết</button>';
    if (d.trangthai === "Chờ xác nhận") nut += '<button class="btn btn-out nho do" data-huy-don="' + esc(d.ma) + '">Hủy đơn</button>';
    nut += '<button class="btn btn-dark nho" data-mua-lai="' + esc(d.ma) + '">Mua lại</button>';
    return '<div class="don-card"><div class="don-dau"><b>' + esc(d.ma) + '</b><span>' + esc(d.ts ? ngayGio(d.ts) : d.ngay) + '</span>' + badgeTT(d.trangthai) + '</div>' +
        '<ul class="don-ds">' + ds + '</ul><div class="don-cuoi"><span>Tổng: <b>' + fmt(d.tien.tong) + '</b></span><div>' + nut + '</div></div></div>';
}

function ndDonCuaToi(u) {
    var ds = layDon().filter(function (d) { return d.nguoiDung === u.email; }).sort(function (a, b) { return (b.ts || 0) - (a.ts || 0); });
    var h = '<h2 class="tieu-de-nho tk-h">Đơn hàng của tôi</h2>';
    if (ds.length === 0) {
        return h + '<div class="trong"><i class="fa-solid fa-box-open"></i><p>Bạn chưa có đơn hàng nào.</p><a href="#/shop" class="btn btn-dark">Mua sắm ngay</a></div>';
    }
    return h + ds.map(htmlDonKhach).join("");
}

function ndYeuThich() {
    var ds = dsYT().map(timSP);
    var h = '<h2 class="tieu-de-nho tk-h">Sản phẩm yêu thích</h2>';
    if (ds.length === 0) {
        return h + '<div class="trong"><i class="fa-regular fa-heart"></i><p>Bạn chưa lưu sản phẩm nào. Bấm biểu tượng trái tim trên sản phẩm để lưu lại.</p><a href="#/shop" class="btn btn-dark">Khám phá sản phẩm</a></div>';
    }
    return h + '<div class="shop-grid">' + ds.map(theSP).join("") + '</div>';
}

function veTaiKhoan(tab) {
    var u = layUser();
    if (!u) return;
    if (["profile", "orders", "wishlist"].indexOf(tab) === -1) tab = "profile";

    var muc = [["profile", "fa-regular fa-user", "Hồ sơ của tôi"], ["orders", "fa-solid fa-box-open", "Đơn hàng của tôi"], ["wishlist", "fa-regular fa-heart", "Sản phẩm yêu thích"]];
    var menu = muc.map(function (m) {
        return '<a href="#/account/' + m[0] + '" class="' + (m[0] === tab ? "dang" : "") + '"><i class="' + m[1] + '"></i> ' + m[2] + '</a>';
    }).join("");
    if (u.role === "admin") menu += '<a href="#/admin"><i class="fa-solid fa-gauge-high"></i> Trang quản trị</a>';
    menu += '<button data-dang-xuat><i class="fa-solid fa-right-from-bracket"></i> Đăng xuất</button>';

    var nd = tab === "profile" ? ndHoSo(u) : (tab === "orders" ? ndDonCuaToi(u) : ndYeuThich());

    $("account-noidung").innerHTML =
        '<p class="duong-dan pad"><a href="#/">Trang chủ</a> / Tài khoản</p>' +
        '<div class="tk-layout"><aside class="tk-menu"><div class="tk-the"><i class="fa-solid fa-circle-user"></i><b>' + esc(u.ten) + '</b><small>' + esc(u.email) + '</small>' +
        (u.role === "admin" ? '<span class="bd bd-giao">Quản trị viên</span>' : '') + '</div>' + menu + '</aside><div class="tk-noidung">' + nd + '</div></div>';
}

function luuHoSo(f) {
    var u = layUser();
    var ten = f.elements["hoten"].value.trim();
    var sdt = f.elements["sdt"].value.replace(/\s/g, "");
    var loi = {};
    if (ten.length < 2) loi.hoten = "Vui lòng nhập họ tên (ít nhất 2 ký tự)";
    if (sdt && !/^(0|\+84)\d{9,10}$/.test(sdt)) loi.sdt = "Số điện thoại chưa đúng";
    hienLoi(f, "hs", ["hoten", "sdt"], loi);
    if (!u || Object.keys(loi).length > 0) return false;

    var ds = layUsers();
    ds.forEach(function (x) {
        if (x.email === u.email) {
            x.ten = ten;
            x.sdt = sdt;
            x.diachi = f.elements["diachi"].value.trim();
        }
    });
    luuUsers(ds);
    capNhatUser();
    thongBao("Đã lưu thay đổi hồ sơ");
    veTaiKhoan("profile");
    return true;
}

function doiMatKhau(f) {
    var u = layUser();
    var cu = f.elements["hientai"].value;
    var moi = f.elements["moi"].value;
    var nl = f.elements["nhaplai"].value;
    var loi = {};
    if (!cu) loi.hientai = "Vui lòng nhập mật khẩu hiện tại";
    if (moi.length < 6) loi.moi = "Mật khẩu mới phải có ít nhất 6 ký tự";
    else if (!/[A-Za-z]/.test(moi) || !/\d/.test(moi)) loi.moi = "Mật khẩu mới cần có cả chữ và số";
    else if (moi === cu) loi.moi = "Mật khẩu mới phải khác mật khẩu cũ";
    if (!loi.moi && nl !== moi) loi.nhaplai = "Mật khẩu nhập lại không khớp";
    hienLoi(f, "mk", ["hientai", "moi", "nhaplai"], loi);
    if (!u || Object.keys(loi).length > 0) return Promise.resolve(false);

    return bamMatKhau(u.email, cu).then(function (h) {
        if (h !== u.mk) {
            hienLoi(f, "mk", ["hientai", "moi", "nhaplai"], { hientai: "Mật khẩu hiện tại không đúng" });
            return false;
        }
        return bamMatKhau(u.email, moi).then(function (h2) {
            var ds = layUsers();
            ds.forEach(function (x) { if (x.email === u.email) x.mk = h2; });
            luuUsers(ds);
            thongBao("Đã đổi mật khẩu thành công");
            f.reset();
            return true;
        });
    });
}

// =====================================================
// PHAN 4C: TRANG QUAN TRI (ADMIN)
// Tai khoan demo: admin@typh.vn / Admin@123 (tu tao lan dau mo trang)
// =====================================================
var adLoc = { sp: "", spLoai: "", don: "", donTT: "", user: "", kh: "", khLoai: "" };

function taoAdminMacDinh() {
    if (layUsers().some(function (u) { return u.role === "admin"; })) return Promise.resolve(false);
    return bamMatKhau("admin@typh.vn", "Admin@123").then(function (h) {
        var ds = layUsers();
        ds.unshift({ ten: "Quản trị viên", email: "admin@typh.vn", sdt: "", mk: h, role: "admin", khoa: false, ngay: new Date().toLocaleDateString("vi-VN"), ts: Date.now() });
        luuUsers(ds);
        return true;
    });
}

// ---------- thong ke cho dashboard ----------
function khoaNgay(d) {
    return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate();
}

function thongKe() {
    var dons = layDon();
    var hopLe = dons.filter(function (d) { return d.trangthai !== "Đã hủy"; });
    var doanhThu = 0;
    var theoSP = {};
    hopLe.forEach(function (d) {
        doanhThu += d.tien ? d.tien.tong : 0;
        d.hang.forEach(function (h) { theoSP[h.ten] = (theoSP[h.ten] || 0) + h.sl; });
    });

    // doanh thu 7 ngay gan nhat
    var ngay = [];
    for (var i = 6; i >= 0; i--) {
        var d0 = new Date();
        d0.setHours(0, 0, 0, 0);
        d0.setDate(d0.getDate() - i);
        ngay.push({ khoa: khoaNgay(d0), nhan: d0.getDate() + "/" + (d0.getMonth() + 1), tien: 0 });
    }
    hopLe.forEach(function (d) {
        if (!d.ts) return;
        var k = khoaNgay(new Date(d.ts));
        ngay.forEach(function (n) { if (n.khoa === k) n.tien += d.tien ? d.tien.tong : 0; });
    });

    var tt = {};
    dsTrangThai.forEach(function (t) { tt[t] = 0; });
    dons.forEach(function (d) { tt[d.trangthai] = (tt[d.trangthai] || 0) + 1; });

    var top = Object.keys(theoSP).map(function (k) { return { ten: k, sl: theoSP[k] }; })
        .sort(function (a, b) { return b.sl - a.sl; }).slice(0, 5);

    var lh = [];
    try { lh = JSON.parse(localStorage.getItem("typhLienHe")) || []; } catch (e) { lh = []; }

    return {
        doanhThu: doanhThu, soDon: dons.length, soDonCho: tt["Chờ xác nhận"],
        soSP: products.length, soSPHien: products.filter(function (p) { return !p.an; }).length,
        soUser: layUsers().length, soLienHe: lh.filter(function (x) { return !x.xong; }).length,
        ngay: ngay, tt: tt, top: top,
        gan: dons.slice().sort(function (a, b) { return (b.ts || 0) - (a.ts || 0); }).slice(0, 5)
    };
}

// ---------- du lieu mau cho dashboard ----------
function taoDuLieuMau() {
    var ten = ["Nguyễn Minh Anh", "Trần Thu Hà", "Lê Quốc Bảo", "Phạm Ngọc Linh", "Võ Thanh Tùng", "Đặng Hoài Nam", "Bùi Khánh Vy"];
    var tp = ["Hà Nội", "TP. Hồ Chí Minh", "Đà Nẵng", "Cần Thơ"];
    var ds = layDon();
    var khaDung = products.filter(function (p) { return !p.an; });
    if (khaDung.length === 0) return 0;

    for (var i = 0; i < 14; i++) {
        var hang = [], tam = 0;
        var n = 1 + Math.floor(Math.random() * 3);
        for (var k = 0; k < n; k++) {
            var p = khaDung[Math.floor(Math.random() * khaDung.length)];
            var sl = 1 + Math.floor(Math.random() * 2);
            hang.push({ ten: p.ten, mau: mauList[Math.floor(Math.random() * 3)].ten, sl: sl, gia: p.gia });
            tam += p.gia * sl;
        }
        var ship = tam >= 10000000 ? 0 : 300000;
        var ts = Date.now() - Math.floor(Math.random() * 7 * 86400000);
        ds.push({
            ma: "DEMO" + (1000 + i), ngay: new Date(ts).toLocaleString("vi-VN"), ts: ts, demo: true,
            khach: { ten: ten[i % ten.length], sdt: "09" + String(10000000 + Math.floor(Math.random() * 89999999)), email: "", diachi: "Số " + (i + 1) + " Đường Mẫu, " + tp[i % tp.length] },
            thanhtoan: i % 2 ? "Chuyển khoản ngân hàng" : "Thanh toán khi nhận hàng (COD)", nguoiDung: "", hang: hang,
            tien: { tam: tam, giam: 0, ship: ship, tong: tam + ship, ma: "" },
            trangthai: dsTrangThai[Math.floor(Math.random() * dsTrangThai.length)]
        });
    }
    luuDon(ds);
    return 14;
}

function xoaDuLieuMau() {
    luuDon(layDon().filter(function (d) { return !d.demo; }));
}

// ---------- khung trang quan tri ----------
function veAdmin(tab) {
    var u = layUser();
    var muc = [["dashboard", "fa-solid fa-chart-pie", "Tổng quan"], ["products", "fa-solid fa-couch", "Sản phẩm"], ["orders", "fa-solid fa-receipt", "Đơn hàng"],
        ["customers", "fa-solid fa-user-group", "Khách hàng"], ["users", "fa-solid fa-users", "Tài khoản"], ["contacts", "fa-regular fa-envelope", "Liên hệ"]];
    var tk = thongKe();
    var soBadge = { orders: tk.soDonCho, contacts: tk.soLienHe };
    var hien = muc.filter(function (m) { return m[0] === tab; })[0] || muc[0];
    tab = hien[0];

    var menu = muc.map(function (m) {
        return '<a href="#/admin/' + m[0] + '" class="' + (m[0] === tab ? "dang" : "") + '"><i class="' + m[1] + '"></i> ' + m[2] + (soBadge[m[0]] ? '<span class="ad-sl">' + soBadge[m[0]] + '</span>' : '') + '</a>';
    }).join("");

    var nd = tab === "dashboard" ? ndDashboard() : tab === "products" ? ndAdSP() : tab === "orders" ? ndAdDon() : tab === "customers" ? ndAdKhach() : tab === "users" ? ndAdUser() : ndAdLienHe();

    $("admin-noidung").innerHTML =
        '<div class="ad"><aside class="ad-menu"><div class="ad-logo">TYPH <small>ADMIN</small></div><nav>' + menu + '</nav>' +
        '<div class="ad-chan"><a href="#/"><i class="fa-solid fa-arrow-left"></i> Về trang web</a><button data-dang-xuat><i class="fa-solid fa-right-from-bracket"></i> Đăng xuất</button></div></aside>' +
        '<div class="ad-chinh"><header class="ad-top"><h2>' + hien[2] + '<small>' + new Date().toLocaleDateString("vi-VN", { weekday: "long", day: "numeric", month: "numeric", year: "numeric" }) + '</small></h2><div class="ad-user"><i class="fa-solid fa-circle-user"></i> ' + esc(u ? u.ten : "") + '</div></header>' +
        '<div class="ad-noidung">' + nd + '</div></div></div>';

    if (tab === "dashboard") {
        var so = document.querySelectorAll(".so-dem");
        for (var i = 0; i < so.length; i++) chaySo(so[i], Number(so[i].getAttribute("data-den")), so[i].getAttribute("data-kieu"));
    }
    if (tab === "products") veBangSP();
    if (tab === "orders") veBangDon();
    if (tab === "customers") veBangKhach();
    if (tab === "users") veBangUser();
}

// ---------- tong quan ----------
function ndDashboard() {
    var s = thongKe();
    var the = [
        ["fa-solid fa-sack-dollar", "#6366f1", "Doanh thu", s.doanhThu, "tien", "Không tính đơn đã hủy"],
        ["fa-solid fa-receipt", "#0ea5e9", "Đơn hàng", s.soDon, "", s.soDonCho + " đơn chờ xác nhận"],
        ["fa-solid fa-couch", "#10b981", "Sản phẩm", s.soSP, "", s.soSPHien + " đang hiển thị"],
        ["fa-solid fa-users", "#f59e0b", "Người dùng", s.soUser, "", s.soLienHe + " liên hệ chưa xử lý"]
    ];
    var hThe = the.map(function (t) {
        return '<div class="the-so"><i class="' + t[0] + '" style="background:' + t[1] + '"></i><div><small>' + t[2] + '</small><b class="so-dem" data-den="' + t[3] + '" data-kieu="' + t[4] + '">' + (t[4] === "tien" ? fmt(t[3]) : t[3]) + '</b><span>' + t[5] + '</span></div></div>';
    }).join("");

    var max = Math.max.apply(null, s.ngay.map(function (n) { return n.tien; }).concat([1]));
    var cot = s.ngay.map(function (n) {
        return '<div class="cot"><span class="gt">' + (n.tien ? rutGon(n.tien) : "") + '</span><div class="thanh" style="height:' + Math.round(n.tien / max * 100) + '%"></div><small>' + n.nhan + '</small></div>';
    }).join("");

    var mauTT = ["#f59e0b", "#0ea5e9", "#10b981", "#ef4444"];
    var tong = 0;
    dsTrangThai.forEach(function (t) { tong += s.tt[t]; });
    var goc = 0, seg = [];
    dsTrangThai.forEach(function (t, i) {
        var pct = tong ? s.tt[t] / tong * 100 : 0;
        seg.push(mauTT[i] + " " + goc + "% " + (goc + pct) + "%");
        goc += pct;
    });
    var nen = tong ? "conic-gradient(" + seg.join(",") + ")" : "#e5e1da";
    var chuThich = dsTrangThai.map(function (t, i) {
        return '<li><i style="background:' + mauTT[i] + '"></i>' + t + ' <b>' + s.tt[t] + '</b></li>';
    }).join("");

    var maxSL = s.top.length ? s.top[0].sl : 1;
    var top = s.top.length ? s.top.map(function (t) {
        return '<div class="top-dong"><span>' + esc(t.ten) + '</span><div class="top-thanh"><i style="width:' + Math.round(t.sl / maxSL * 100) + '%"></i></div><b>' + t.sl + '</b></div>';
    }).join("") : '<p class="trong-bang">Chưa có dữ liệu bán hàng</p>';

    var gan = s.gan.length ? s.gan.map(function (d) {
        return '<tr><td><b>' + esc(d.ma) + '</b></td><td>' + esc(d.khach.ten) + '</td><td>' + fmt(d.tien.tong) + '</td><td>' + badgeTT(d.trangthai) + '</td></tr>';
    }).join("") : '<tr><td colspan="4" class="trong-bang">Chưa có đơn hàng</td></tr>';

    var timSo = demTimSP();
    var topTim = products.filter(function (p) { return timSo[p.id] > 0; })
        .sort(function (a, b) { return timSo[b.id] - timSo[a.id]; }).slice(0, 5);
    var hTim = topTim.length ? topTim.map(function (p) {
        return '<div class="top-dong"><span>' + esc(p.ten) + '</span><div class="top-thanh"><i style="width:' + Math.round(timSo[p.id] / timSo[topTim[0].id] * 100) + '%"></i></div><b>' + timSo[p.id] + '</b></div>';
    }).join("") : '<p class="trong-bang">Chưa có sản phẩm nào được thả tim</p>';
    var topKhach = dsKhachMua().filter(function (c) { return c.chi > 0; }).sort(function (a, b) { return b.chi - a.chi; }).slice(0, 5);
    var hKhach = topKhach.length ? topKhach.map(function (c) {
        return '<div class="top-dong"><span>' + esc(c.ten) + '</span><div class="top-thanh"><i style="width:' + Math.round(c.chi / topKhach[0].chi * 100) + '%"></i></div><b>' + rutGon(c.chi) + '</b></div>';
    }).join("") : '<p class="trong-bang">Chưa có dữ liệu khách hàng</p>';

    return '<div class="ad-bar" style="justify-content:flex-end">' +
        '<button class="btn btn-dark nho" data-ad-mau><i class="fa-solid fa-wand-magic-sparkles"></i> Tạo dữ liệu mẫu</button>' +
        '<button class="btn btn-out nho" data-ad-xoa-mau>Xóa dữ liệu mẫu</button></div>' +
        '<div class="the-luoi">' + hThe + '</div>' +
        '<div class="ad-luoi2"><div class="ad-the"><h3>Doanh thu 7 ngày gần nhất</h3><div class="bieu-do">' + cot + '</div></div>' +
        '<div class="ad-the"><h3>Đơn hàng theo trạng thái</h3><div class="donut-hop"><div class="donut" style="background:' + nen + '"><span>' + tong + '<small>đơn</small></span></div><ul class="chu-thich">' + chuThich + '</ul></div></div></div>' +
        '<div class="ad-luoi2"><div class="ad-the"><h3>Sản phẩm bán chạy</h3>' + top + '</div>' +
        '<div class="ad-the"><h3>Đơn hàng gần đây</h3><div class="table-wrap"><table class="ad-bang"><thead><tr><th>Mã</th><th>Khách</th><th>Tổng</th><th>Trạng thái</th></tr></thead><tbody>' + gan + '</tbody></table></div></div></div>' +
        '<div class="ad-luoi2"><div class="ad-the"><h3>Sản phẩm được yêu thích nhất</h3>' + hTim + '</div>' +
        '<div class="ad-the"><h3>Khách hàng chi tiêu nhiều nhất</h3>' + hKhach + '</div></div>';
}

// ---------- quan ly san pham ----------
function ndAdSP() {
    var opt = '<option value="">Tất cả danh mục</option>' + Object.keys(tenLoai).map(function (k) {
        return '<option value="' + k + '"' + (adLoc.spLoai === k ? " selected" : "") + '>' + tenLoai[k] + '</option>';
    }).join("");
    return '<div class="ad-bar"><input type="text" id="ad-sp-q" class="ad-in" placeholder="Tìm theo tên sản phẩm..." value="' + esc(adLoc.sp) + '">' +
        '<select id="ad-sp-loai" class="ad-in">' + opt + '</select>' +
        '<button class="btn btn-dark nho" data-ad-them-sp><i class="fa-solid fa-plus"></i> Thêm sản phẩm</button>' +
        '<button class="btn btn-out nho" data-ad-khoi-phuc>Khôi phục mặc định</button></div>' +
        '<div class="ad-the"><div class="table-wrap"><table class="ad-bang"><thead><tr><th>#</th><th>Ảnh</th><th>Tên sản phẩm</th><th>Danh mục</th><th>Giá</th><th>Đã bán</th><th>Lượt thích</th><th>Trạng thái</th><th>Thao tác</th></tr></thead><tbody id="ad-sp-bang"></tbody></table></div></div>';
}

function veBangSP() {
    var q = boDau(adLoc.sp.trim());
    var ds = products.filter(function (p) {
        return (!adLoc.spLoai || p.loai === adLoc.spLoai) && (!q || boDau(p.ten).indexOf(q) > -1);
    });
    var ban = thongKeBan();
    var tim = demTimSP();
    $("ad-sp-bang").innerHTML = ds.length === 0 ? '<tr><td colspan="9" class="trong-bang">Không có sản phẩm phù hợp</td></tr>' : ds.map(function (p) {
        var b = ban[p.ten] ? ban[p.ten].sl : 0;
        return '<tr><td>' + p.id + '</td><td class="o-anh">' + khung(p.src, "", p.loai, p.id) + '</td><td><b>' + esc(p.ten) + '</b><br><small>' + esc(p.chat) + '</small></td><td>' + tenLoai[p.loai] + '</td>' +
            '<td>' + fmt(p.gia) + (p.giaCu ? '<br><s>' + fmt(p.giaCu) + '</s>' : '') + '</td><td>' + b + '</td><td><i class="fa-solid fa-heart ad-tim"></i> ' + (tim[p.id] || 0) + '</td>' +
            '<td>' + (p.an ? '<span class="bd bd-huy">Đang ẩn</span>' : '<span class="bd bd-xong">Hiển thị</span>') + '</td>' +
            '<td class="ad-tt"><button data-ad-xem-sp="' + p.id + '" title="Xem thông tin"><i class="fa-regular fa-eye"></i></button><button data-ad-sua-sp="' + p.id + '" title="Sửa"><i class="fa-solid fa-pen"></i></button>' +
            '<button data-ad-an-sp="' + p.id + '" title="' + (p.an ? "Hiện" : "Ẩn") + '"><i class="fa-regular ' + (p.an ? "fa-circle-check" : "fa-ban") + '"></i></button>' +
            '<button class="do" data-ad-xoa-sp="' + p.id + '" title="Xóa"><i class="fa-regular fa-trash-can"></i></button></td></tr>';
    }).join("");
}

// doc anh nguoi dung chon, thu nho con toi da 800px roi doi thanh chuoi (de luu duoc trong localStorage)
function nenAnh(file, cb) {
    var r = new FileReader();
    r.onload = function () {
        var im = new Image();
        im.onload = function () {
            var t = Math.min(1, 800 / Math.max(im.width, im.height));
            var cv = document.createElement("canvas");
            cv.width = Math.round(im.width * t);
            cv.height = Math.round(im.height * t);
            cv.getContext("2d").drawImage(im, 0, 0, cv.width, cv.height);
            cb(cv.toDataURL("image/jpeg", 0.8));
        };
        im.onerror = function () { cb(null); };
        im.src = r.result;
    };
    r.readAsDataURL(file);
}

function moFormSP(id) {
    var p = id ? timSP(id) : { id: 0, ten: "", loai: "sofa", gia: "", giaCu: "", chat: dsChat[0], nhan: "", src: "", mota: "", an: false };
    if (!p) return;
    var loai = Object.keys(tenLoai).map(function (k) { return '<option value="' + k + '"' + (p.loai === k ? " selected" : "") + '>' + tenLoai[k] + '</option>'; }).join("");
    var chat = dsChat.map(function (c) { return '<option' + (p.chat === c ? " selected" : "") + '>' + c + '</option>'; }).join("");
    var nhan = [["", "Không có"], ["best", "Best seller"], ["moi", "Mới"]].map(function (n) { return '<option value="' + n[0] + '"' + (p.nhan === n[0] ? " selected" : "") + '>' + n[1] + '</option>'; }).join("");
    var duongDan = p.src && p.src.indexOf("data:") !== 0 ? p.src : "";

    moModal('<div class="fm"><button class="modal-x" data-dong-modal aria-label="Đóng"><i class="fa-solid fa-xmark"></i></button>' +
        '<h3>' + (id ? "Sửa sản phẩm #" + id : "Thêm sản phẩm mới") + '</h3>' +
        '<form id="form-sp" data-id="' + p.id + '" novalidate>' +
        '<label>Tên sản phẩm *<input type="text" name="ten" class="ad-in" value="' + esc(p.ten) + '"><em class="loi" id="loi-sp-ten"></em></label>' +
        '<div class="luoi2"><label>Danh mục<select name="loai" class="ad-in">' + loai + '</select></label><label>Chất liệu<select name="chat" class="ad-in">' + chat + '</select></label></div>' +
        '<div class="luoi2"><label>Giá bán (VND) *<input type="number" name="gia" class="ad-in" min="0" value="' + esc(p.gia) + '"><em class="loi" id="loi-sp-gia"></em></label>' +
        '<label>Giá cũ (để trống nếu không giảm)<input type="number" name="giacu" class="ad-in" min="0" value="' + (p.giaCu ? esc(p.giaCu) : "") + '"><em class="loi" id="loi-sp-giacu"></em></label></div>' +
        '<label>Nhãn<select name="nhan" class="ad-in">' + nhan + '</select></label>' +
        '<label>Đường dẫn ảnh (ví dụ img/sofa-moi.jpg)<input type="text" name="anh" class="ad-in" value="' + esc(duongDan) + '" placeholder="img/ten-anh.jpg"></label>' +
        '<label>Hoặc tải ảnh từ máy<input type="file" id="sp-file" accept="image/*"></label>' +
        '<input type="hidden" name="anhData" id="sp-data" value="">' +
        '<img id="sp-xem" class="sp-xem" alt="" style="display:none">' +
        '<label>Mô tả ngắn<textarea name="mota" rows="3" class="ad-in">' + esc(p.mota || "") + '</textarea></label>' +
        '<label class="chk"><input type="checkbox" name="an"' + (p.an ? " checked" : "") + '> Ẩn khỏi cửa hàng</label>' +
        '<div class="xn-nut"><button type="button" class="btn btn-out" data-dong-modal>Hủy</button><button type="submit" class="btn btn-dark">Lưu sản phẩm</button></div></form></div>');
}

function adminLuuSP(f) {
    var id = Number(f.getAttribute("data-id"));
    var ten = f.elements["ten"].value.trim();
    var gia = Number(f.elements["gia"].value);
    var giaCu = Number(f.elements["giacu"].value) || 0;

    var loi = {};
    if (ten.length < 3) loi.ten = "Tên sản phẩm cần ít nhất 3 ký tự";
    if (!(gia >= 1000)) loi.gia = "Giá bán phải từ 1.000 VND trở lên";
    if (giaCu && giaCu <= gia) loi.giacu = "Giá cũ phải lớn hơn giá bán";
    hienLoi(f, "sp", ["ten", "gia", "giacu"], loi);
    if (Object.keys(loi).length > 0) return false;

    var p = id ? timSP(id) : null;
    if (id && !p) return false;
    if (!p) {
        var maxId = 0;
        products.forEach(function (x) { if (x.id > maxId) maxId = x.id; });
        p = { id: maxId + 1, anh: "", src: "" };
        products.push(p);
    }

    var duong = f.elements["anh"].value.trim();
    var data = f.elements["anhData"].value;
    var src = p.src;
    if (data) src = data;
    else if (duong) src = (duong.indexOf("/") === -1 && duong.indexOf(".") === -1) ? "img/" + duong + ".webp" : (duong.indexOf("/") === -1 ? "img/" + duong : duong);
    else if (!src) src = "img/sp" + p.id + ".webp";

    p.ten = ten;
    p.loai = f.elements["loai"].value;
    p.chat = f.elements["chat"].value;
    p.gia = gia;
    p.giaCu = giaCu;
    p.nhan = f.elements["nhan"].value;
    p.mota = f.elements["mota"].value.trim();
    p.an = !!f.elements["an"].checked;
    p.src = src;
    p.anh = src.indexOf("data:") === 0 ? "sp" + p.id : src.replace(/^.*\//, "").replace(/\.[A-Za-z0-9]+$/, "");

    if (!luuSPAnToan()) return false;
    thongBao(id ? "Đã cập nhật sản phẩm" : "Đã thêm sản phẩm mới");
    dongModal();
    if ($("ad-sp-bang")) veBangSP();
    return true;
}

// luu danh sach san pham, neu bo nho trinh duyet day thi bao loi
function luuSPAnToan() {
    try {
        luuSP();
        return true;
    } catch (e) {
        thongBao("Bộ nhớ trình duyệt đã đầy, hãy dùng ảnh nhỏ hơn hoặc nhập đường dẫn ảnh");
        return false;
    }
}

function adminXoaSP(id) {
    var vt = -1;
    products.forEach(function (p, i) { if (p.id === id) vt = i; });
    if (vt === -1) return false;
    products.splice(vt, 1);
    luuSPAnToan();
    capNhatSoLuong();
    thongBao("Đã xóa sản phẩm");
    if ($("ad-sp-bang")) veBangSP();
    return true;
}

function adminAnHienSP(id) {
    var p = timSP(id);
    if (!p) return false;
    p.an = !p.an;
    luuSPAnToan();
    capNhatSoLuong();
    thongBao(p.an ? "Đã ẩn sản phẩm khỏi cửa hàng" : "Sản phẩm đã hiển thị lại");
    if ($("ad-sp-bang")) veBangSP();
    return true;
}

function adminKhoiPhucSP() {
    localStorage.removeItem("typhSP");
    products = docSP();
    capNhatSoLuong();
    thongBao("Đã khôi phục danh sách sản phẩm mặc định");
    if ($("ad-sp-bang")) veBangSP();
}

// ---------- quan ly don hang ----------
function ndAdDon() {
    var opt = '<option value="">Tất cả trạng thái</option>' + dsTrangThai.map(function (t) { return '<option' + (adLoc.donTT === t ? " selected" : "") + '>' + t + '</option>'; }).join("");
    return '<div class="ad-bar"><input type="text" id="ad-don-q" class="ad-in" placeholder="Tìm theo mã đơn, tên, số điện thoại..." value="' + esc(adLoc.don) + '"><select id="ad-don-tt" class="ad-in">' + opt + '</select></div>' +
        '<div class="ad-the"><div class="table-wrap"><table class="ad-bang"><thead><tr><th>Mã đơn</th><th>Khách hàng</th><th>Ngày đặt</th><th>Tổng tiền</th><th>Thanh toán</th><th>Trạng thái</th><th></th></tr></thead><tbody id="ad-don-bang"></tbody></table></div></div>';
}

function veBangDon() {
    var q = boDau(adLoc.don.trim());
    var ds = layDon().filter(function (d) {
        var chuoi = boDau(d.ma + " " + d.khach.ten + " " + d.khach.sdt);
        return (!adLoc.donTT || d.trangthai === adLoc.donTT) && (!q || chuoi.indexOf(q) > -1);
    }).sort(function (a, b) { return (b.ts || 0) - (a.ts || 0); });

    $("ad-don-bang").innerHTML = ds.length === 0 ? '<tr><td colspan="7" class="trong-bang">Không có đơn hàng nào</td></tr>' : ds.map(function (d) {
        var sel = dsTrangThai.map(function (t) { return '<option' + (d.trangthai === t ? " selected" : "") + '>' + t + '</option>'; }).join("");
        return '<tr><td><b>' + esc(d.ma) + '</b>' + (d.demo ? ' <small class="demo">mẫu</small>' : '') + '</td><td>' + esc(d.khach.ten) + '<br><small>' + esc(d.khach.sdt) + '</small></td>' +
            '<td>' + esc(d.ts ? ngayGio(d.ts) : d.ngay) + '</td><td><b>' + fmt(d.tien.tong) + '</b></td><td><small>' + esc(d.thanhtoan) + '</small></td>' +
            '<td><select class="ad-in ad-tt-sel bd-' + (mauTrangThai[d.trangthai] || "cho") + '" data-ad-tt="' + esc(d.ma) + '">' + sel + '</select></td>' +
            '<td class="ad-tt"><button data-chi-tiet-don="' + esc(d.ma) + '" title="Chi tiết"><i class="fa-regular fa-eye"></i></button></td></tr>';
    }).join("");
}

function adminDoiTrangThai(ma, tt) {
    if (dsTrangThai.indexOf(tt) === -1) return false;
    var ds = layDon();
    var d = ds.filter(function (x) { return x.ma === ma; })[0];
    if (!d) return false;
    d.trangthai = tt;
    luuDon(ds);
    thongBao("Đơn " + ma + ": " + tt);
    if ($("ad-don-bang")) veBangDon();
    return true;
}

// ---------- thong ke ban hang / luot thich theo san pham ----------
function thongKeBan() {
    var kq = {};
    layDon().forEach(function (d) {
        if (d.trangthai === "Đã hủy") return;
        d.hang.forEach(function (h) {
            if (!kq[h.ten]) kq[h.ten] = { sl: 0, tien: 0, don: 0 };
            kq[h.ten].sl += h.sl;
            kq[h.ten].tien += h.gia * h.sl;
            kq[h.ten].don += 1;
        });
    });
    return kq;
}

function demTimSP() {
    var kq = {};
    var all = layYT();
    Object.keys(all).forEach(function (email) {
        (all[email] || []).forEach(function (id) { kq[id] = (kq[id] || 0) + 1; });
    });
    return kq;
}

// ---------- quan ly khach hang (nguoi mua) ----------
// gop tai khoan thanh vien + nguoi dat hang khong dang nhap thanh mot danh sach khach
function dsKhachMua() {
    var map = {};
    var yt = layYT();
    layUsers().forEach(function (u) {
        if (u.role === "admin") return;
        map[u.email] = { khoa: u.email, ten: u.ten, email: u.email, sdt: u.sdt || "", diachi: u.diachi || "", thanhVien: true, daKhoa: !!u.khoa, ngay: u.ngay || "", don: [], chi: 0, yt: (yt[u.email] || []) };
    });
    layDon().forEach(function (d) {
        var k = d.nguoiDung || d.khach.email || d.khach.sdt || d.ma;
        if (!map[k]) map[k] = { khoa: k, ten: d.khach.ten, email: d.khach.email || "", sdt: d.khach.sdt || "", diachi: d.khach.diachi || "", thanhVien: false, daKhoa: false, ngay: "", don: [], chi: 0, yt: [] };
        map[k].don.push(d);
        if (d.trangthai !== "Đã hủy") map[k].chi += d.tien ? d.tien.tong : 0;
    });
    return Object.keys(map).map(function (k) {
        var c = map[k];
        c.don.sort(function (a, b) { return (b.ts || 0) - (a.ts || 0); });
        if (c.don[0]) {
            if (!c.sdt) c.sdt = c.don[0].khach.sdt || "";
            if (!c.diachi) c.diachi = c.don[0].khach.diachi || "";
        }
        c.gan = c.don[0] ? (c.don[0].ts || 0) : 0;
        return c;
    });
}

function ndAdKhach() {
    return '<div class="ad-bar"><input type="text" id="ad-kh-q" class="ad-in" placeholder="Tìm theo tên, email, số điện thoại..." value="' + esc(adLoc.kh) + '">' +
        '<select id="ad-kh-loai" class="ad-in"><option value="">Tất cả khách hàng</option><option value="tv"' + (adLoc.khLoai === "tv" ? " selected" : "") + '>Thành viên</option>' +
        '<option value="le"' + (adLoc.khLoai === "le" ? " selected" : "") + '>Khách vãng lai</option><option value="mua"' + (adLoc.khLoai === "mua" ? " selected" : "") + '>Đã từng mua hàng</option></select>' +
        '<span class="goi-y" id="ad-kh-dem"></span></div>' +
        '<div class="ad-the"><div class="table-wrap"><table class="ad-bang"><thead><tr><th>Khách hàng</th><th>Liên hệ</th><th>Loại</th><th>Số đơn</th><th>Tổng chi tiêu</th><th>Đơn gần nhất</th><th></th></tr></thead><tbody id="ad-kh-bang"></tbody></table></div></div>';
}

function veBangKhach() {
    var q = boDau(adLoc.kh.trim());
    var ds = dsKhachMua().filter(function (c) {
        var okLoai = !adLoc.khLoai || (adLoc.khLoai === "tv" && c.thanhVien) || (adLoc.khLoai === "le" && !c.thanhVien) || (adLoc.khLoai === "mua" && c.don.length > 0);
        return okLoai && (!q || boDau(c.ten + " " + c.email + " " + c.sdt).indexOf(q) > -1);
    }).sort(function (a, b) { return b.chi - a.chi || b.gan - a.gan; });

    $("ad-kh-dem").innerText = ds.length + " khách hàng";
    $("ad-kh-bang").innerHTML = ds.length === 0 ? '<tr><td colspan="7" class="trong-bang">Chưa có khách hàng nào</td></tr>' : ds.map(function (c) {
        return '<tr class="hang-bam" data-ad-xem-kh="' + esc(c.khoa) + '"><td><span class="ad-avt">' + esc(c.ten.charAt(0).toUpperCase()) + '</span><b>' + esc(c.ten) + '</b>' + (c.daKhoa ? ' <span class="bd bd-huy">Đã khóa</span>' : '') + '</td>' +
            '<td>' + esc(c.sdt || "-") + '<br><small>' + esc(c.email || "-") + '</small></td>' +
            '<td>' + (c.thanhVien ? '<span class="bd bd-giao">Thành viên</span>' : '<span class="bd bd-cho">Khách vãng lai</span>') + '</td>' +
            '<td>' + c.don.length + '</td><td><b>' + fmt(c.chi) + '</b></td><td><small>' + (c.gan ? esc(ngayGio(c.gan)) : "Chưa mua") + '</small></td>' +
            '<td class="ad-tt"><button data-ad-xem-kh="' + esc(c.khoa) + '" title="Xem thông tin"><i class="fa-regular fa-eye"></i></button></td></tr>';
    }).join("");
}

function moChiTietKhach(khoa) {
    var c = dsKhachMua().filter(function (x) { return x.khoa === khoa; })[0];
    if (!c) return;

    var tb = c.don.length ? Math.round(c.chi / Math.max(1, c.don.filter(function (d) { return d.trangthai !== "Đã hủy"; }).length)) : 0;
    var hDon = c.don.length ? c.don.map(function (d) {
        return '<div class="kh-don"><div><b>' + esc(d.ma) + '</b><small>' + esc(d.ts ? ngayGio(d.ts) : d.ngay) + ' · ' + d.hang.length + ' mặt hàng</small></div>' +
            '<span>' + fmt(d.tien.tong) + '</span>' + badgeTT(d.trangthai) +
            '<button class="btn btn-out nho" data-chi-tiet-don="' + esc(d.ma) + '">Chi tiết</button></div>';
    }).join("") : '<p class="nho-chu">Khách này chưa đặt đơn nào.</p>';

    var yt = c.yt.map(timSP).filter(function (p) { return p && !p.an; });
    var hYT = yt.length ? '<div class="kh-yt">' + yt.map(function (p) {
        return '<div class="kh-yt-sp">' + khung(p.src, "", p.loai, p.id) + '<span>' + esc(p.ten) + '</span></div>';
    }).join("") + '</div>' : '<p class="nho-chu">' + (c.thanhVien ? "Chưa có sản phẩm yêu thích." : "Khách vãng lai không có danh sách yêu thích.") + '</p>';

    moModal('<div class="fm kh-ct"><button class="modal-x" data-dong-modal aria-label="Đóng"><i class="fa-solid fa-xmark"></i></button>' +
        '<div class="kh-dau"><span class="ad-avt lon">' + esc(c.ten.charAt(0).toUpperCase()) + '</span><div><h3>' + esc(c.ten) + '</h3>' +
        (c.thanhVien ? '<span class="bd bd-giao">Thành viên</span>' : '<span class="bd bd-cho">Khách vãng lai</span>') + (c.daKhoa ? ' <span class="bd bd-huy">Đã khóa</span>' : '') + '</div></div>' +
        '<div class="kh-so"><div><small>Số đơn</small><b>' + c.don.length + '</b></div><div><small>Tổng chi tiêu</small><b>' + fmt(c.chi) + '</b></div><div><small>Trung bình / đơn</small><b>' + fmt(tb) + '</b></div></div>' +
        '<div class="kh-tin"><div><small>Email</small>' + esc(c.email || "-") + '</div><div><small>Số điện thoại</small>' + esc(c.sdt || "-") + '</div>' +
        '<div class="rong"><small>Địa chỉ giao hàng</small>' + esc(c.diachi || "-") + '</div>' +
        (c.thanhVien ? '<div><small>Ngày đăng ký</small>' + esc(c.ngay || "-") + '</div>' : '') + '</div>' +
        '<h4 class="kh-h">Lịch sử đơn hàng</h4>' + hDon +
        '<h4 class="kh-h">Sản phẩm yêu thích (' + yt.length + ')</h4>' + hYT + '</div>');
}

// ---------- thong tin chi tiet 1 san pham (trang quan tri) ----------
function moChiTietSP(id) {
    var p = timSP(id);
    if (!p) return;
    var ban = thongKeBan()[p.ten] || { sl: 0, tien: 0, don: 0 };
    var tim = demTimSP()[p.id] || 0;
    var giam = p.giaCu ? Math.round((1 - p.gia / p.giaCu) * 100) : 0;
    var nhan = p.nhan === "best" ? "Best seller" : (p.nhan === "moi" ? "Mới" : "Không có");

    moModal('<div class="fm sp-ct"><button class="modal-x" data-dong-modal aria-label="Đóng"><i class="fa-solid fa-xmark"></i></button>' +
        '<div class="sp-ct-luoi"><div class="sp-ct-anh">' + khung(p.src, "", p.loai, p.id) + '</div><div>' +
        '<p class="nho-chu">Mã sản phẩm #' + p.id + ' · ' + esc(tenLoai[p.loai]) + '</p><h3>' + esc(p.ten) + '</h3>' +
        '<div class="sp-ct-gia">' + fmt(p.gia) + (p.giaCu ? ' <s>' + fmt(p.giaCu) + '</s> <span class="bd bd-huy">-' + giam + '%</span>' : '') + '</div>' +
        '<div class="kh-tin"><div><small>Chất liệu</small>' + esc(p.chat || "-") + '</div><div><small>Nhãn</small>' + nhan + '</div>' +
        '<div><small>Trạng thái</small>' + (p.an ? '<span class="bd bd-huy">Đang ẩn</span>' : '<span class="bd bd-xong">Hiển thị</span>') + '</div><div><small>Màu có sẵn</small>' + mauList.map(function (m) { return esc(m.ten); }).join(", ") + '</div></div>' +
        '<p class="sp-ct-mota">' + esc(p.mota || moTaLoai[p.loai] || "") + '</p></div></div>' +
        '<div class="kh-so"><div><small>Đã bán</small><b>' + ban.sl + '</b></div><div><small>Doanh thu</small><b>' + fmt(ban.tien) + '</b></div><div><small>Lượt yêu thích</small><b><i class="fa-solid fa-heart ad-tim"></i> ' + tim + '</b></div></div>' +
        '<div class="xn-nut"><button class="btn btn-out" data-dong-modal>Đóng</button><button class="btn btn-dark" data-ad-sua-sp="' + p.id + '">Chỉnh sửa sản phẩm</button></div></div>');
}

// ---------- quan ly nguoi dung ----------
function ndAdUser() {
    return '<div class="ad-bar"><input type="text" id="ad-user-q" class="ad-in" placeholder="Tìm theo tên hoặc email..." value="' + esc(adLoc.user) + '"><button class="btn btn-dark nho" data-ad-them-user><i class="fa-solid fa-user-plus"></i> Thêm người dùng</button></div>' +
        '<div class="ad-the"><div class="table-wrap"><table class="ad-bang"><thead><tr><th>Họ tên</th><th>Email</th><th>Số điện thoại</th><th>Vai trò</th><th>Ngày đăng ký</th><th>Trạng thái</th><th>Thao tác</th></tr></thead><tbody id="ad-user-bang"></tbody></table></div></div>';
}

function veBangUser() {
    var me = layUser();
    var q = boDau(adLoc.user.trim());
    var ds = layUsers().filter(function (u) { return !q || boDau(u.ten + " " + u.email).indexOf(q) > -1; });
    $("ad-user-bang").innerHTML = ds.length === 0 ? '<tr><td colspan="7" class="trong-bang">Không có người dùng</td></tr>' : ds.map(function (u) {
        var laToi = me && me.email === u.email;
        var admin = (u.role || "user") === "admin";
        return '<tr><td><b>' + esc(u.ten) + '</b>' + (laToi ? ' <small class="demo">bạn</small>' : '') + '</td><td>' + esc(u.email) + '</td><td>' + esc(u.sdt || "-") + '</td>' +
            '<td>' + (admin ? '<span class="bd bd-giao">Quản trị</span>' : '<span class="bd bd-cho">Người dùng</span>') + '</td><td>' + esc(u.ngay || "-") + '</td>' +
            '<td>' + (u.khoa ? '<span class="bd bd-huy">Đã khóa</span>' : '<span class="bd bd-xong">Hoạt động</span>') + '</td>' +
            '<td class="ad-tt"><button data-ad-vai-tro="' + esc(u.email) + '" title="Đổi vai trò"><i class="fa-solid fa-user-shield"></i></button>' +
            '<button data-ad-khoa="' + esc(u.email) + '" title="' + (u.khoa ? "Mở khóa" : "Khóa") + '"><i class="fa-solid ' + (u.khoa ? "fa-lock-open" : "fa-lock") + '"></i></button>' +
            '<button class="do" data-ad-xoa-user="' + esc(u.email) + '" title="Xóa"><i class="fa-regular fa-trash-can"></i></button></td></tr>';
    }).join("");
}

function demAdminHoatDong() {
    return layUsers().filter(function (u) { return u.role === "admin" && !u.khoa; }).length;
}

function adminDoiVaiTro(email) {
    var me = layUser();
    var ds = layUsers();
    var u = ds.filter(function (x) { return x.email === email; })[0];
    if (!u) return false;
    if (me && me.email === email) { thongBao("Bạn không thể tự đổi vai trò của chính mình"); return false; }
    if (u.role === "admin" && demAdminHoatDong() <= 1) { thongBao("Hệ thống phải còn ít nhất 1 quản trị viên"); return false; }
    u.role = u.role === "admin" ? "user" : "admin";
    luuUsers(ds);
    thongBao("Đã đổi " + email + " thành " + (u.role === "admin" ? "quản trị viên" : "người dùng"));
    if ($("ad-user-bang")) veBangUser();
    return true;
}

function adminKhoaUser(email) {
    var me = layUser();
    var ds = layUsers();
    var u = ds.filter(function (x) { return x.email === email; })[0];
    if (!u) return false;
    if (me && me.email === email) { thongBao("Bạn không thể tự khóa tài khoản của mình"); return false; }
    if (!u.khoa && u.role === "admin" && demAdminHoatDong() <= 1) { thongBao("Hệ thống phải còn ít nhất 1 quản trị viên hoạt động"); return false; }
    u.khoa = !u.khoa;
    luuUsers(ds);
    thongBao(u.khoa ? "Đã khóa tài khoản " + email : "Đã mở khóa " + email);
    if ($("ad-user-bang")) veBangUser();
    return true;
}

function adminXoaUser(email) {
    var me = layUser();
    var ds = layUsers();
    var u = ds.filter(function (x) { return x.email === email; })[0];
    if (!u) return false;
    if (me && me.email === email) { thongBao("Bạn không thể tự xóa tài khoản của mình"); return false; }
    if (u.role === "admin" && demAdminHoatDong() <= 1 && !u.khoa) { thongBao("Hệ thống phải còn ít nhất 1 quản trị viên"); return false; }
    luuUsers(ds.filter(function (x) { return x.email !== email; }));
    thongBao("Đã xóa người dùng " + email);
    if ($("ad-user-bang")) veBangUser();
    return true;
}

function moFormUser() {
    moModal('<div class="fm"><button class="modal-x" data-dong-modal aria-label="Đóng"><i class="fa-solid fa-xmark"></i></button><h3>Thêm người dùng</h3>' +
        '<form id="form-user" novalidate>' +
        '<label>Họ và tên *<input type="text" name="hoten" class="ad-in"><em class="loi" id="loi-us-hoten"></em></label>' +
        '<label>Email *<input type="text" name="email" class="ad-in"><em class="loi" id="loi-us-email"></em></label>' +
        '<div class="luoi2"><label>Mật khẩu * (ít nhất 6 ký tự, có chữ và số)<input type="text" name="matkhau" class="ad-in"><em class="loi" id="loi-us-matkhau"></em></label>' +
        '<label>Vai trò<select name="role" class="ad-in"><option value="user">Người dùng</option><option value="admin">Quản trị viên</option></select></label></div>' +
        '<div class="xn-nut"><button type="button" class="btn btn-out" data-dong-modal>Hủy</button><button type="submit" class="btn btn-dark">Thêm</button></div></form></div>');
}

function adminThemUser(f) {
    var ten = f.elements["hoten"].value.trim();
    var email = f.elements["email"].value.trim().toLowerCase();
    var mk = f.elements["matkhau"].value;
    var role = f.elements["role"].value === "admin" ? "admin" : "user";
    var loi = {};
    if (ten.length < 2) loi.hoten = "Vui lòng nhập họ tên";
    if (!/^\S+@\S+\.\S+$/.test(email)) loi.email = "Email chưa đúng định dạng";
    else if (timUser(email)) loi.email = "Email này đã tồn tại";
    if (mk.length < 6 || !/[A-Za-z]/.test(mk) || !/\d/.test(mk)) loi.matkhau = "Mật khẩu cần ít nhất 6 ký tự, có cả chữ và số";
    hienLoi(f, "us", ["hoten", "email", "matkhau"], loi);
    if (Object.keys(loi).length > 0) return Promise.resolve(false);

    return bamMatKhau(email, mk).then(function (h) {
        var ds = layUsers();
        ds.push({ ten: ten, email: email, sdt: "", mk: h, role: role, khoa: false, ngay: new Date().toLocaleDateString("vi-VN"), ts: Date.now() });
        luuUsers(ds);
        thongBao("Đã thêm người dùng " + email);
        dongModal();
        if ($("ad-user-bang")) veBangUser();
        return true;
    });
}

// ---------- lien he tu khach ----------
function layLienHe() {
    try { return JSON.parse(localStorage.getItem("typhLienHe")) || []; } catch (e) { return []; }
}

function ndAdLienHe() {
    var ds = layLienHe();
    if (ds.length === 0) return '<div class="ad-the"><p class="trong-bang">Chưa có yêu cầu liên hệ nào. Khi khách gửi form "Liên hệ với TYPH" ở cuối trang chủ, yêu cầu sẽ hiện ở đây.</p></div>';
    return ds.map(function (x, i) {
        return '<div class="ad-the lh' + (x.xong ? " xong" : "") + '"><div><b>' + esc(x.ten) + '</b> · ' + esc(x.sdt) + ' <small>' + esc(x.ngay || "") + '</small>' +
            (x.xong ? ' <span class="bd bd-xong">Đã xử lý</span>' : ' <span class="bd bd-cho">Chưa xử lý</span>') + '<p>' + (esc(x.noidung) || "<i>(Không có nội dung)</i>") + '</p></div>' +
            '<div class="ad-tt">' + (x.xong ? '' : '<button data-ad-lh-xong="' + i + '" title="Đánh dấu đã xử lý"><i class="fa-solid fa-check"></i></button>') +
            '<button class="do" data-ad-lh-xoa="' + i + '" title="Xóa"><i class="fa-regular fa-trash-can"></i></button></div></div>';
    }).join("");
}

function adminLienHe(i, hanhDong) {
    var ds = layLienHe();
    if (!ds[i]) return false;
    if (hanhDong === "xong") ds[i].xong = true;
    else ds.splice(i, 1);
    localStorage.setItem("typhLienHe", JSON.stringify(ds));
    thongBao(hanhDong === "xong" ? "Đã đánh dấu đã xử lý" : "Đã xóa yêu cầu");
    veAdmin("contacts");
    return true;
}

// =====================================================
// PHAN 5: CHUYEN TRANG (dua vao dia chi sau dau #)
// #/  #/shop  #/shop/sofa  #/product/5  #/cart  #/checkout  #/done
// =====================================================
var navbar = $("navbar");

function route() {
    var parts = (location.hash || "#/").replace("#/", "").split("/");
    var trang = parts[0] || "home";
    if (["home", "shop", "product", "cart", "checkout", "done", "login", "register", "account", "wishlist", "admin"].indexOf(trang) === -1) {
        trang = "home";
    }

    // da dang nhap roi thi khong vao trang dang nhap / dang ky nua
    if ((trang === "login" || trang === "register") && layUser()) {
        location.hash = "#/";
        return;
    }

    // trang tai khoan can dang nhap, trang quan tri can quyen admin
    if (trang === "account" && !layUser()) {
        sauDangNhap = location.hash;
        thongBao("Hãy đăng nhập để xem tài khoản của bạn");
        location.hash = "#/login";
        return;
    }
    if (trang === "wishlist" && !layUser()) {
        sauDangNhap = "#/wishlist";
        thongBao("Hãy đăng nhập để xem sản phẩm yêu thích");
        location.hash = "#/login";
        return;
    }
    if (trang === "admin" && !laAdmin()) {
        sauDangNhap = "#/admin";
        thongBao(layUser() ? "Bạn không có quyền vào trang quản trị" : "Hãy đăng nhập bằng tài khoản quản trị");
        location.hash = layUser() ? "#/" : "#/login";
        return;
    }
    document.body.classList.toggle("admin-mode", trang === "admin");

    var all = document.querySelectorAll(".trang");
    for (var i = 0; i < all.length; i++) {
        all[i].classList.remove("hien");
    }
    $("trang-" + trang).classList.add("hien");
    if (trang === "login" || trang === "register") xoaLoiAuth();

    if (trang === "shop") {
        var c = parts[1] || "all";
        if (c !== "all" && c !== "sale" && !tenLoai[c]) c = "all";
        loc.cat = c;
        loc.trang = 1;
        veShop();
    }
    if (trang === "product") veChiTiet(Number(parts[1]));
    if (trang === "cart") veGio();
    if (trang === "checkout") veThanhToan();
    if (trang === "done") veXong();
    if (trang === "account") veTaiKhoan(parts[1]);
    if (trang === "wishlist") veYeuThich();
    if (trang === "admin") veAdmin(parts[1]);
    hienKhiCuon();

    // to sang muc menu dang xem
    var hashHT = location.hash || "#/";
    var lkMenu = navbar.querySelectorAll("li a");
    for (var m = 0; m < lkMenu.length; m++) {
        lkMenu[m].classList.toggle("dang", lkMenu[m].getAttribute("href") === hashHT);
    }

    navbar.classList.remove("active");
    window.scrollTo(0, 0);
}

window.addEventListener("hashchange", route);


// =====================================================
// PHAN 6: SU KIEN (bam nut, doi bo loc, gui form)
// =====================================================
document.addEventListener("click", function (e) {
    var t = e.target;
    var nut;

    // bam ra ngoai thi dong menu tai khoan
    if (!t.closest(".user-menu") && $("user-drop")) {
        $("user-drop").classList.remove("mo");
    }

    // tai khoan: mo menu, dang xuat, hien / an mat khau
    if ((nut = t.closest("[data-mo-user]"))) {
        $("user-drop").classList.toggle("mo");
        return;
    }
    if (t.closest("[data-dang-xuat]")) {
        sessionStorage.removeItem("typhUser");
        capNhatUser();
        thongBao("Đã đăng xuất");
        location.hash = "#/";
        return;
    }
    if ((nut = t.closest("[data-hien-mk]"))) {
        var o = nut.parentNode.querySelector("input");
        var hien = o.type === "password";
        o.type = hien ? "text" : "password";
        nut.className = (hien ? "fa-regular fa-eye-slash" : "fa-regular fa-eye") + " mat";
        return;
    }
    // link "dang nhap de dien nhanh" o trang thanh toan: dang nhap xong quay lai do
    if ((nut = t.closest("[data-sau]"))) {
        sauDangNhap = nut.getAttribute("data-sau");
    }

    // hop thoai: dong, xac nhan
    if (t.id === "modal") {
        dongModal();
        return;
    }
    if (t.closest("[data-xn-ok]")) {
        var hd = hanhDongCho;
        dongModal();
        if (hd) hd();
        return;
    }
    if ((nut = t.closest("[data-dong-modal]"))) {
        dongModal();
        if (nut.tagName !== "A") return;
    }
    if (t.closest("[data-len-dau]")) {
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
    }

    // yeu thich (tim), xem nhanh
    if ((nut = t.closest("[data-yt]"))) {
        var idYT = Number(nut.getAttribute("data-yt"));
        var kqYT = doiYeuThich(idYT);
        if (kqYT === null) {
            sauDangNhap = location.hash || "#/";
            thongBao("Hãy đăng nhập để lưu sản phẩm yêu thích");
            location.hash = "#/login";
            return;
        }
        var nutYT = document.querySelectorAll('[data-yt="' + idYT + '"]');
        for (var y = 0; y < nutYT.length; y++) {
            if (kqYT) nutYT[y].classList.add("on");
            else nutYT[y].classList.remove("on");
            var ic = nutYT[y].querySelector("i");
            if (ic) ic.className = "fa-" + (kqYT ? "solid" : "regular") + " fa-heart";
            nutYT[y].classList.add("pop");
        }
        thongBao(kqYT ? "Đã thêm vào danh sách yêu thích" : "Đã bỏ khỏi danh sách yêu thích");
        capNhatSoYT(true);
        if (location.hash === "#/account/wishlist") veTaiKhoan("wishlist");
        if (location.hash === "#/wishlist") veYeuThich();
        return;
    }
    if ((nut = t.closest("[data-xem]"))) {
        moXemNhanh(Number(nut.getAttribute("data-xem")));
        return;
    }
    if ((nut = t.closest("[data-qv-mau]"))) {
        var qm = document.querySelectorAll(".qv-mau");
        for (var q1 = 0; q1 < qm.length; q1++) qm[q1].classList.remove("chon");
        nut.classList.add("chon");
        return;
    }
    if ((nut = t.closest("[data-qv-sl]"))) {
        var qs = $("qv-sl");
        qs.value = Math.max(1, Number(qs.value) + Number(nut.getAttribute("data-qv-sl")));
        return;
    }
    if (t.closest("[data-qv-add]")) {
        var qid = Number(document.querySelector("[data-qv-id]").getAttribute("data-qv-id"));
        var qmau = document.querySelector(".qv-mau.chon").getAttribute("data-qv-mau");
        themVaoGio(qid, Number($("qv-sl").value), qmau);
        dongModal();
        return;
    }

    // trang quan tri: xem thong tin khach hang, san pham
    if ((nut = t.closest("[data-ad-xem-kh]"))) {
        moChiTietKhach(nut.getAttribute("data-ad-xem-kh"));
        return;
    }
    if ((nut = t.closest("[data-ad-xem-sp]"))) {
        moChiTietSP(Number(nut.getAttribute("data-ad-xem-sp")));
        return;
    }

    // don hang: chi tiet, huy, mua lai
    if ((nut = t.closest("[data-chi-tiet-don]"))) {
        chiTietDon(nut.getAttribute("data-chi-tiet-don"));
        return;
    }
    if ((nut = t.closest("[data-huy-don]"))) {
        var maHuy = nut.getAttribute("data-huy-don");
        xacNhan("Bạn có chắc muốn hủy đơn <b>" + esc(maHuy) + "</b>?", function () {
            if (huyDonUser(maHuy)) {
                thongBao("Đã hủy đơn " + maHuy);
                veTaiKhoan("orders");
            }
        }, "Hủy đơn");
        return;
    }
    if ((nut = t.closest("[data-mua-lai]"))) {
        var kqML = muaLai(nut.getAttribute("data-mua-lai"));
        thongBao(kqML ? "Đã thêm " + kqML + " sản phẩm vào giỏ hàng" : "Các sản phẩm trong đơn này hiện không còn bán");
        if (kqML) location.hash = "#/cart";
        return;
    }

    // trang quan tri
    if (t.closest("[data-ad-mau]")) {
        taoDuLieuMau();
        thongBao("Đã tạo 14 đơn hàng mẫu");
        veAdmin("dashboard");
        return;
    }
    if (t.closest("[data-ad-xoa-mau]")) {
        xoaDuLieuMau();
        thongBao("Đã xóa dữ liệu mẫu");
        veAdmin("dashboard");
        return;
    }
    if (t.closest("[data-ad-them-sp]")) {
        moFormSP(0);
        return;
    }
    if ((nut = t.closest("[data-ad-sua-sp]"))) {
        moFormSP(Number(nut.getAttribute("data-ad-sua-sp")));
        return;
    }
    if ((nut = t.closest("[data-ad-an-sp]"))) {
        adminAnHienSP(Number(nut.getAttribute("data-ad-an-sp")));
        return;
    }
    if ((nut = t.closest("[data-ad-xoa-sp]"))) {
        var idX = Number(nut.getAttribute("data-ad-xoa-sp"));
        var spX = timSP(idX);
        xacNhan("Xóa sản phẩm <b>" + esc(spX ? spX.ten : "") + "</b>? Thao tác này không hoàn tác được.", function () { adminXoaSP(idX); }, "Xóa");
        return;
    }
    if (t.closest("[data-ad-khoi-phuc]")) {
        xacNhan("Khôi phục danh sách sản phẩm về mặc định? Các sản phẩm bạn đã thêm hoặc sửa sẽ mất.", adminKhoiPhucSP, "Khôi phục");
        return;
    }
    if ((nut = t.closest("[data-ad-vai-tro]"))) {
        adminDoiVaiTro(nut.getAttribute("data-ad-vai-tro"));
        return;
    }
    if ((nut = t.closest("[data-ad-khoa]"))) {
        adminKhoaUser(nut.getAttribute("data-ad-khoa"));
        return;
    }
    if ((nut = t.closest("[data-ad-xoa-user]"))) {
        var emX = nut.getAttribute("data-ad-xoa-user");
        xacNhan("Xóa người dùng <b>" + esc(emX) + "</b>?", function () { adminXoaUser(emX); }, "Xóa");
        return;
    }
    if (t.closest("[data-ad-them-user]")) {
        moFormUser();
        return;
    }
    if ((nut = t.closest("[data-ad-lh-xong]"))) {
        adminLienHe(Number(nut.getAttribute("data-ad-lh-xong")), "xong");
        return;
    }
    if ((nut = t.closest("[data-ad-lh-xoa]"))) {
        adminLienHe(Number(nut.getAttribute("data-ad-lh-xoa")), "xoa");
        return;
    }

    // link chua co trang that (blog, mang xa hoi...) thi chi bao "dang cap nhat"
    if (t.closest("[data-sap]")) {
        e.preventDefault();
        thongBao("Trang này đang được cập nhật");
        return;
    }

    // trang chu: doi tab best seller, mui ten truot ngang, slider phong, showroom
    if ((nut = t.closest("[data-tab]"))) {
        veBest(nut.getAttribute("data-tab"));
        return;
    }
    if ((nut = t.closest("[data-cuon]"))) {
        var kc = nut.getAttribute("data-cuon").split(":");
        var kh = $(kc[0]);
        kh.scrollBy({ left: Number(kc[1]) * kh.clientWidth * 0.8, behavior: "smooth" });
        return;
    }
    if ((nut = t.closest("[data-slide-next]"))) {
        var tn = nut.getAttribute("data-slide-next") || "phong";
        dungSlide(sliders[tn].now + 1, tn);
        return;
    }
    if ((nut = t.closest("[data-slide-prev]"))) {
        var tp = nut.getAttribute("data-slide-prev") || "phong";
        dungSlide(sliders[tp].now - 1, tp);
        return;
    }
    if ((nut = t.closest("[data-slide-to]"))) {
        var tt = nut.getAttribute("data-slide-to-ten") || "phong";
        dungSlide(Number(nut.getAttribute("data-slide-to")), tt);
        return;
    }
    if ((nut = t.closest("[data-showroom]"))) {
        var so = nut.getAttribute("data-showroom");
        var sb = document.querySelectorAll("[data-showroom]");
        for (var s1 = 0; s1 < sb.length; s1++) {
            if (sb[s1].getAttribute("data-showroom") === so) sb[s1].classList.add("chon");
            else sb[s1].classList.remove("chon");
        }
        var sx = document.querySelectorAll("[data-sr]");
        for (var s2 = 0; s2 < sx.length; s2++) {
            if (sx[s2].getAttribute("data-sr") === so) sx[s2].classList.add("hien");
            else sx[s2].classList.remove("hien");
        }
        return;
    }

    // bam vao link vao trang san pham (ngoai thanh loc) thi xoa bo loc cu
    var link = t.closest('a[href^="#/shop"]');
    if (link && !t.closest("#sidebar")) {
        resetLoc();
        if (link.getAttribute("href") === location.hash) route();
    }

    // them nhanh vao gio tu the san pham
    if ((nut = t.closest("[data-add]"))) {
        themVaoGio(Number(nut.getAttribute("data-add")), 1, "Be");
        return;
    }

    // trang chi tiet: doi anh, chon mau, so luong, them gio, mua ngay
    if ((nut = t.closest("[data-thumb]"))) {
        var pid = Number(document.querySelector(".info").getAttribute("data-id"));
        var spx = timSP(pid);
        $("anh-lon").innerHTML = khung(nut.getAttribute("data-thumb"), "", spx ? spx.loai : "", Number(nut.getAttribute("data-bien")));
        var all = document.querySelectorAll(".thumb");
        for (var i = 0; i < all.length; i++) all[i].classList.remove("chon");
        nut.classList.add("chon");
        return;
    }
    if ((nut = t.closest(".mau-chip"))) {
        var chips = document.querySelectorAll(".mau-chip");
        for (var j = 0; j < chips.length; j++) chips[j].classList.remove("chon");
        nut.classList.add("chon");
        return;
    }
    if ((nut = t.closest("[data-sl]"))) {
        var o = $("sl");
        o.value = Math.max(1, Number(o.value) + Number(nut.getAttribute("data-sl")));
        return;
    }
    if ((nut = t.closest("[data-add-ct],[data-mua-ngay]"))) {
        var id = Number(document.querySelector(".info").getAttribute("data-id"));
        var mau = document.querySelector(".mau-chip.chon").getAttribute("data-mau");
        themVaoGio(id, Number($("sl").value), mau);
        if (nut.hasAttribute("data-mua-ngay")) location.hash = "#/checkout";
        return;
    }

    // trang gio hang: tang giam, xoa, ma giam gia
    if ((nut = t.closest("[data-gio-sl]"))) {
        var kq = nut.getAttribute("data-gio-sl").split(":");
        var g = layGio();
        g[Number(kq[0])].sl = Math.max(1, g[Number(kq[0])].sl + Number(kq[1]));
        luuGio(g);
        veGio();
        return;
    }
    if ((nut = t.closest("[data-xoa]"))) {
        var g2 = layGio();
        g2.splice(Number(nut.getAttribute("data-xoa")), 1);
        luuGio(g2);
        veGio();
        return;
    }
    if (t.closest("[data-ap-ma]")) {
        var ma = $("ma-giam").value.trim().toUpperCase();
        if (ma === "TYPH10") {
            localStorage.setItem("typhMa", ma);
            thongBao("Đã áp dụng mã TYPH10");
            veGio();
        } else {
            thongBao("Mã giảm giá không hợp lệ");
        }
        return;
    }

    // trang san pham: xem them, xoa loc, nut bo loc tren dien thoai
    if (t.closest("#xem-them")) {
        loc.trang++;
        veShop();
        return;
    }
    if (t.closest("#xoa-loc")) {
        resetLoc();
        veShop();
        return;
    }
    if (t.closest("#btn-loc")) {
        $("sidebar").classList.toggle("mo");
    }
});

document.addEventListener("change", function (e) {
    var t = e.target;

    if (t.hasAttribute("data-gia") || t.hasAttribute("data-chat")) {
        var ds = t.hasAttribute("data-gia") ? loc.gia : loc.chat;
        var giaTri = t.hasAttribute("data-gia") ? Number(t.getAttribute("data-gia")) : t.getAttribute("data-chat");
        var vt = ds.indexOf(giaTri);
        if (t.checked && vt === -1) ds.push(giaTri);
        if (!t.checked && vt > -1) ds.splice(vt, 1);
        loc.trang = 1;
        veShop();
    }
    if (t.id === "sort-select") {
        loc.sort = t.value;
        loc.trang = 1;
        veShop();
    }

    // trang quan tri: loc va doi trang thai
    if (t.id === "ad-sp-loai") {
        adLoc.spLoai = t.value;
        veBangSP();
    }
    if (t.id === "ad-don-tt") {
        adLoc.donTT = t.value;
        veBangDon();
    }
    if (t.id === "ad-kh-loai") {
        adLoc.khLoai = t.value;
        veBangKhach();
    }
    if (t.hasAttribute("data-ad-tt")) {
        adminDoiTrangThai(t.getAttribute("data-ad-tt"), t.value);
    }
    if (t.id === "sp-file" && t.files && t.files[0]) {
        nenAnh(t.files[0], function (uri) {
            if (!uri) {
                thongBao("Không đọc được ảnh này");
                return;
            }
            $("sp-data").value = uri;
            $("sp-xem").src = uri;
            $("sp-xem").style.display = "block";
        });
    }
});

// go chu la loc ngay trong bang quan tri
document.addEventListener("input", function (e) {
    var t = e.target;
    if (t.id === "ad-sp-q") {
        adLoc.sp = t.value;
        veBangSP();
    }
    if (t.id === "ad-don-q") {
        adLoc.don = t.value;
        veBangDon();
    }
    if (t.id === "ad-user-q") {
        adLoc.user = t.value;
        veBangUser();
    }
    if (t.id === "ad-kh-q") {
        adLoc.kh = t.value;
        veBangKhach();
    }
});

// bam ESC de dong hop thoai
document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") dongModal();
});

document.addEventListener("submit", function (e) {
    var f = e.target;

    if (f.classList.contains("form-tim")) {
        e.preventDefault();
        timKiem(f.querySelector("input").value);
    }
    if (f.id === "form-email") {
        e.preventDefault();
        thongBao("Cảm ơn bạn đã đăng ký! (giao diện demo)");
        f.reset();
    }
    if (f.id === "form-dat-hang") {
        e.preventDefault();
        datHang(f);
    }
    if (f.id === "form-lien-he") {
        e.preventDefault();
        lienHe(f);
    }
    if (f.id === "form-ho-so") {
        e.preventDefault();
        luuHoSo(f);
    }
    if (f.id === "form-doi-mk") {
        e.preventDefault();
        doiMatKhau(f);
    }
    if (f.id === "form-sp") {
        e.preventDefault();
        adminLuuSP(f);
    }
    if (f.id === "form-user") {
        e.preventDefault();
        adminThemUser(f);
    }
    if (f.id === "form-login") {
        e.preventDefault();
        dangNhap(f);
    }
    if (f.id === "form-register") {
        e.preventDefault();
        dangKy(f);
    }
});

// mo / dong menu tren dien thoai
$("menu-icon").addEventListener("click", function () {
    navbar.classList.toggle("active");
});


// =====================================================
// PHAN 6B: HIEU UNG (hien dan khi cuon, header thu nho, dem nguoc, chay so)
// =====================================================
document.documentElement.classList.add("js");

// cac khoi hien dan khi cuon toi
var quanSat = ("IntersectionObserver" in window) ? new IntersectionObserver(function (ds) {
    ds.forEach(function (e) {
        if (e.isIntersecting) {
            e.target.classList.add("in");
            quanSat.unobserve(e.target);
        }
    });
}, { threshold: 0.1 }) : null;

function hienKhiCuon() {
    var ds = document.querySelectorAll(".rv:not(.in)");
    for (var i = 0; i < ds.length; i++) {
        if (quanSat) quanSat.observe(ds[i]);
        else ds[i].classList.add("in");
    }
}

// danh dau cac khoi cua trang chu se hien dan
function chuanBiHieuUng() {
    var ds = document.querySelectorAll("#trang-home > section:not(#hero), #trang-home #room > .wrap");
    for (var i = 0; i < ds.length; i++) ds[i].classList.add("rv");
    hienKhiCuon();
}

// header thu nho + nut len dau trang khi cuon xuong
window.addEventListener("scroll", function () {
    var y = window.pageYOffset || 0;
    $("header").classList.toggle("nho", y > 40);
    $("len-dau").classList.toggle("hien", y > 600);
}, { passive: true });

// dem nguoc chuong trinh sale cuoi nam
var HAN_SALE = new Date("2026-12-31T23:59:59");

function demNguoc(ms) {
    if (ms < 0) ms = 0;
    var s = Math.floor(ms / 1000);
    return { ngay: Math.floor(s / 86400), gio: Math.floor((s % 86400) / 3600), phut: Math.floor((s % 3600) / 60), giay: s % 60 };
}

function capNhatDem() {
    var el = $("dem-nguoc");
    var ms = HAN_SALE - new Date();
    if (ms <= 0) {
        el.innerHTML = '<span class="het">Chương trình đã kết thúc</span>';
        return;
    }
    var t = demNguoc(ms);
    function o(so, nhan) {
        return '<div><b>' + (so < 10 ? "0" + so : so) + '</b><small>' + nhan + '</small></div>';
    }
    el.innerHTML = o(t.ngay, "NGÀY") + o(t.gio, "GIỜ") + o(t.phut, "PHÚT") + o(t.giay, "GIÂY");
}

// so chay tu 0 den gia tri that (dung o trang quan tri)
function chaySo(el, den, kieu) {
    var dem = 0, buoc = Math.max(1, Math.ceil(den / 30));
    function ghi(v) { el.innerText = kieu === "tien" ? fmt(v) : v; }
    if (den <= 0) { ghi(0); return; }
    var h = setInterval(function () {
        dem += buoc;
        if (dem >= den) { dem = den; clearInterval(h); }
        ghi(dem);
    }, 25);
}

// rut gon tien cho truc bieu do: 1500000 -> 1.5tr
function rutGon(n) {
    if (n >= 1000000) return (Math.round(n / 100000) / 10) + "tr";
    if (n >= 1000) return Math.round(n / 1000) + "k";
    return String(n);
}

// =====================================================
// PHAN 7: CHAY LAN DAU
// =====================================================
capNhatSoLuong();
capNhatUser();
veHome();
chuanBiHieuUng();
capNhatDem();
taoAdminMacDinh();
route();

// dem nguoc moi giay, cac slider tu chuyen (chi khi dang o trang chu)
setInterval(capNhatDem, 1000);
setInterval(function () {
    if ($("trang-home").classList.contains("hien")) dungSlide(sliders.phong.now + 1, "phong");
}, 5000);
setInterval(function () {
    if ($("trang-home").classList.contains("hien")) dungSlide(sliders.hero.now + 1, "hero");
}, 6500);
// =====================================================
// VIDEO YOUTUBE: bấm Play thì video chạy ngay trong khung ảnh
// =====================================================
function layIdYoutube(link) {
    var m = String(link).match(/(?:v=|youtu\.be\/|shorts\/|embed\/)([A-Za-z0-9_-]{11})/);
    return m ? m[1] : "";
}

function batVideo(khung) {
    var id = layIdYoutube(khung.getAttribute("data-youtube"));
    if (!id) { thongBao("Link YouTube chưa đúng"); return; }

    khung.classList.add("dang-phat");
    khung.insertAdjacentHTML("beforeend",
        '<iframe class="video-trong" src="https://www.youtube-nocookie.com/embed/' + id +
        '?autoplay=1&rel=0&playsinline=1" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>' +
        '<button type="button" class="video-tat" aria-label="Tắt video"><i class="fa-solid fa-xmark"></i></button>');
}

function tatVideo(khung) {
    khung.classList.remove("dang-phat");
    var f = khung.querySelector(".video-trong");
    var b = khung.querySelector(".video-tat");
    if (f) f.remove();   // gỡ iframe thì video dừng hẳn
    if (b) b.remove();
}

document.addEventListener("click", function (e) {
    var tat = e.target.closest(".video-tat");
    if (tat) { tatVideo(tat.closest("[data-youtube]")); return; }

    var khung = e.target.closest("[data-youtube]");
    if (khung && !khung.classList.contains("dang-phat")) batVideo(khung);
});

// =====================================================
// PHAN 8: THANH TRUOT, TAB, SLIDE, SHOWROOM, FORM LIEN HE
// =====================================================

// --- nút mũi tên của các thanh trượt ngang (data-cuon="id:1" hoặc "id:-1") ---
document.addEventListener("click", function (e) {
    var nut = e.target.closest("[data-cuon]");
    if (!nut) return;
    var p = nut.getAttribute("data-cuon").split(":");
    var ds = $(p[0]);
    if (!ds) return;
    var huong = Number(p[1]);
    var cuoi = ds.scrollLeft + ds.clientWidth >= ds.scrollWidth - 5;
    if (huong > 0 && cuoi) ds.scrollTo({ left: 0, behavior: "smooth" });      // hết thì quay về đầu
    else ds.scrollBy({ left: huong * ds.clientWidth * 0.8, behavior: "smooth" });
});

// --- kéo thanh trượt bằng chuột ---
(function () {
    var keo = false, daKeo = false, el = null, x0 = 0, left0 = 0;
    document.addEventListener("mousedown", function (e) {
        var s = e.target.closest(".slider-ngang");
        if (!s || e.button !== 0) return;
        keo = true; daKeo = false; el = s; x0 = e.pageX; left0 = s.scrollLeft;
    });
    window.addEventListener("mousemove", function (e) {
        if (!keo) return;
        var dx = e.pageX - x0;
        if (Math.abs(dx) > 5) {
            daKeo = true;
            el.classList.add("keo");
            el.scrollLeft = left0 - dx;
        }
    });
    window.addEventListener("mouseup", function () {
        keo = false;
        if (el) el.classList.remove("keo");
    });
    // vừa kéo xong thì không mở link của ảnh dưới chuột
    document.addEventListener("click", function (e) {
        if (daKeo) { e.preventDefault(); e.stopPropagation(); daKeo = false; }
    }, true);
    document.addEventListener("dragstart", function (e) {
        if (e.target.closest(".slider-ngang")) e.preventDefault();
    });
})();

// --- tab Best seller (Sofa / Thảm / Giường / Bàn) ---
function veBest(loai) {
    var ds = products.filter(function (p) { return p.loai === loai; });
    var best = ds.filter(function (p) { return p.nhan === "best"; });
    var con = ds.filter(function (p) { return p.nhan !== "best"; });
    $("ds-best").innerHTML = best.concat(con).slice(0, 8).map(theSP).join("");
    $("ds-best").scrollLeft = 0;
    $("best-xem").setAttribute("href", "#/shop/" + loai);
}
document.addEventListener("click", function (e) {
    var t = e.target.closest("[data-tab]");
    if (!t) return;
    var all = document.querySelectorAll("[data-tab]");
    for (var i = 0; i < all.length; i++) all[i].classList.remove("chon");
    t.classList.add("chon");
    veBest(t.getAttribute("data-tab"));
});
veBest("sofa");

// --- banner phòng khách / phòng ngủ / phòng ăn ---
var slideIdx = 0;
function chuyenSlide(i) {
    var n = document.querySelectorAll("#slides .slide").length;
    if (!n) return;
    slideIdx = (i + n) % n;
    $("slides").style.transform = "translateX(-" + slideIdx * 100 + "%)";
    var cham = document.querySelectorAll("[data-slide-to]");
    for (var k = 0; k < cham.length; k++) cham[k].classList.toggle("chon", k === slideIdx);
}
document.addEventListener("click", function (e) {
    if (e.target.closest("[data-slide-prev]")) chuyenSlide(slideIdx - 1);
    else if (e.target.closest("[data-slide-next]")) chuyenSlide(slideIdx + 1);
    else {
        var c = e.target.closest("[data-slide-to]");
        if (c) chuyenSlide(Number(c.getAttribute("data-slide-to")));
    }
});
setInterval(function () { chuyenSlide(slideIdx + 1); }, 5000);

// --- tab Showroom 1 / 2 ---
document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-showroom]");
    if (!b) return;
    var so = b.getAttribute("data-showroom");
    var nut = document.querySelectorAll("[data-showroom]");
    for (var i = 0; i < nut.length; i++) nut[i].classList.toggle("chon", nut[i] === b);
    var box = document.querySelectorAll(".sr-box");
    for (var j = 0; j < box.length; j++) box[j].classList.toggle("hien", box[j].getAttribute("data-sr") === so);
});

// --- form liên hệ ---
document.addEventListener("submit", function (e) {
    var f = e.target;
    if (f.id !== "form-lien-he") return;
    e.preventDefault();
    var ten = f.elements["ten"].value.trim();
    var sdt = f.elements["sdt"].value.replace(/\s/g, "");
    $("loi-lh-ten").innerText = ten.length < 2 ? "Vui lòng nhập họ tên" : "";
    $("loi-lh-sdt").innerText = /^(0|\+84)\d{9,10}$/.test(sdt) ? "" : "Số điện thoại chưa đúng";
    if (ten.length < 2 || !/^(0|\+84)\d{9,10}$/.test(sdt)) return;
    thongBao("TYPH đã nhận thông tin và sẽ gọi lại cho bạn sớm nhất!");
    f.reset();
});

// --- link chưa có trang (Giới thiệu, Blog, mạng xã hội...) ---
document.addEventListener("click", function (e) {
    var a = e.target.closest("a[data-sap]");
    if (a) { e.preventDefault(); thongBao("Nội dung đang được cập nhật"); }
});