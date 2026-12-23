/* Service worker: lưu sẵn toàn bộ game để chơi offline. Không chạy trực tiếp file này:
   lúc build, vite.config.js chép nó ra dist/sw.js, điền danh sách file của bản build và mã phiên bản.
   Mỗi bản build có cache riêng; bản mới cài xong thì xoá cache cũ. */
const CACHE = 'pntt-1798030529393';
const FILES = ["./","assets/index-glzThi8Q.js","assets/baseTexture.polynomial.pure-DAAZmVny.js","assets/basisTextureLoader-CtiW5HF-.js","assets/cubemapToSphericalPolynomial-B-v27VbC.js","assets/dds.pure-BPsh6IFN.js","assets/ddsTextureLoader-CYyAok6H.js","assets/envTextureLoader-Dr_Xsmu8.js","assets/exrTextureLoader-CPjtj3W5.js","assets/hdrTextureLoader-BThQ9An8.js","assets/iesTextureLoader-CwK6BBdV.js","assets/ktxTextureLoader-CkAo8W97.js","assets/mesh.vertexData.functions-CD4JOR2q.js","assets/play-vqaKhvQj.js","assets/postprocess.vertex-DQQXkcfZ.js","assets/postprocess.vertex-DR1LQ9nk.js","assets/rgbdDecode.fragment-6uUBzI6g.js","assets/rgbdDecode.fragment-BcLhL7iT.js","assets/tgaTextureLoader-Cgdc5qSk.js","assets/index-BwPEjEK8.css","index.html","manifest.webmanifest","chapters/son_lo.svg","chapters/thanh_ha_thon.svg","characters/nhan_vat_chinh_chan.svg","characters/nhan_vat_chinh_dau.svg","characters/nhan_vat_chinh_than.svg","enemies/dau_muc_son_tac.svg","enemies/doc_xa.svg","enemies/hac_hung.svg","enemies/son_lang.svg","enemies/son_tac.svg","enemies/son_tac_tinh_nhue.svg","fonts/baloo2-latin-ext.woff2","fonts/baloo2-latin.woff2","fonts/baloo2-vietnamese.woff2","icons/icon-180.png","icons/icon-192.png","icons/icon-512.png","icons/icon.svg","enemies/vu_khi/dai_dao_dau_muc.svg","enemies/vu_khi/dao_son_tac.svg","equipment/day_chuyen/thuong/day_chuyen_dong.svg","equipment/day_chuyen/tot/day_chuyen_nanh_soi.svg","equipment/giay/thuong/giay_co.svg","equipment/mu/su_thi/mu_u_minh.svg","equipment/mu/thuong/mu_vai.svg","equipment/mu/tien_pham/mu_lac_nhat.svg","equipment/mu/truyen_thuyet/mu_thien_phong.svg","equipment/ngoc_boi/hiem/xa_lan_ngoc_boi.svg","equipment/nhan/thuong/nhan_dong.svg","equipment/trang_phuc/hiem/hac_thiet_giap.svg","equipment/trang_phuc/su_thi/giap_u_minh.svg","equipment/trang_phuc/thuong/ao_da.svg","equipment/trang_phuc/thuong/y_phuc_vai_tho.svg","equipment/trang_phuc/tien_pham/giap_lac_nhat.svg","equipment/trang_phuc/tot/hung_bi_giap.svg","equipment/trang_phuc/truyen_thuyet/giap_thien_phong.svg","equipment/vong_tay/thuong/vong_tay_go.svg","equipment/vu_khi/hiem/lang_nha_kiem.svg","equipment/vu_khi/su_thi/kiem_u_minh.svg","equipment/vu_khi/thuong/doan_kiem_cu.svg","equipment/vu_khi/thuong/doan_kiem_sat.svg","equipment/vu_khi/tien_pham/kiem_lac_nhat.svg","equipment/vu_khi/tot/kiem_sac.svg","equipment/vu_khi/truyen_thuyet/kiem_thien_phong.svg"];

// cache: 'reload': tải thẳng từ máy chủ. Lấy qua HTTP cache (GitHub Pages cho giữ 10 phút) thì 2 lần deploy gần nhau
// có thể lưu index.html của bản trước, trỏ tới file JS / CSS đã bị xoá: mở app chỉ còn trang trắng không CSS.
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

// Trang (index.html): lấy mạng trước (no-cache: hỏi lại máy chủ, không đổi thì 304) để luôn khớp file JS / CSS đang có trên máy chủ;
// mất mạng thì dùng bản đã lưu. File khác: có trong cache thì dùng luôn (tên có mã băm theo nội dung), không thì tải
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  if (e.request.mode === 'navigate') {
    e.respondWith(fetch(new Request(e.request, { cache: 'no-cache' })).catch(() => caches.match(e.request, { ignoreSearch: true })));
    return;
  }
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(hit => hit ?? fetch(e.request)));
});
