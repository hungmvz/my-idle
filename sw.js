/* Service worker: lưu sẵn toàn bộ game để chơi offline. Không chạy trực tiếp file này:
   lúc build, vite.config.js chép nó ra dist/sw.js, điền danh sách file của bản build và mã phiên bản.
   Mỗi bản build có cache riêng; bản mới cài xong thì xoá cache cũ. */
const CACHE = 'pntt-1797951503184';
const FILES = ["./","assets/battle-CGcw6spF.js","assets/index-1Js8hUi2.js","assets/baseTexture.polynomial.pure-q4cJ2oL1.js","assets/basisTextureLoader-CIsSsu_e.js","assets/battle_view-BvVoJfzB.js","assets/cubemapToSphericalPolynomial-pSaU_nB3.js","assets/dds.pure-y53gemm9.js","assets/ddsTextureLoader-cGBkQ3ws.js","assets/envTextureLoader-2xyP4eGi.js","assets/exrTextureLoader-BG6MU3_m.js","assets/hdrTextureLoader-BThQ9An8.js","assets/iesTextureLoader-CzPKxWcj.js","assets/ktxTextureLoader-DUEID98z.js","assets/mesh.vertexData.functions-CD4JOR2q.js","assets/play-B5er1guF.js","assets/postprocess.vertex-CFRGSnDB.js","assets/postprocess.vertex-ErKJVMTf.js","assets/preload-helper-CUiqC6xI.js","assets/rgbdDecode.fragment-BQjbi0_I.js","assets/rgbdDecode.fragment-DRnhqeMO.js","assets/tgaTextureLoader-CLzB4fgK.js","assets/battle-CS3e4uaM.css","assets/index-Dw_iGww8.css","battle.html","index.html","manifest.webmanifest","chapters/son_lo.svg","chapters/thanh_ha_thon.svg","characters/nhan_vat_chinh_chan.svg","characters/nhan_vat_chinh_dau.svg","characters/nhan_vat_chinh_than.svg","enemies/dau_muc_son_tac.svg","enemies/doc_xa.svg","enemies/hac_hung.svg","enemies/son_lang.svg","enemies/son_tac.svg","enemies/son_tac_tinh_nhue.svg","fonts/baloo2-latin-ext.woff2","fonts/baloo2-latin.woff2","fonts/baloo2-vietnamese.woff2","icons/icon-180.png","icons/icon-192.png","icons/icon-512.png","icons/icon.svg","enemies/vu_khi/dai_dao_dau_muc.svg","enemies/vu_khi/dao_son_tac.svg","equipment/dai_lung/thuong/dai_da.svg","equipment/day_chuyen/thuong/day_chuyen_dong.svg","equipment/day_chuyen/tot/day_chuyen_nanh_soi.svg","equipment/giay/thuong/giay_co.svg","equipment/mu/su_thi/mu_u_minh.svg","equipment/mu/thuong/mu_vai.svg","equipment/mu/tien_pham/mu_lac_nhat.svg","equipment/mu/truyen_thuyet/mu_thien_phong.svg","equipment/ngoc_boi/hiem/xa_lan_ngoc_boi.svg","equipment/nhan/thuong/nhan_dong.svg","equipment/phap_bao/tot/tieu_ho_lo.svg","equipment/trang_phuc/hiem/hac_thiet_giap.svg","equipment/trang_phuc/su_thi/giap_u_minh.svg","equipment/trang_phuc/thuong/ao_da.svg","equipment/trang_phuc/thuong/y_phuc_vai_tho.svg","equipment/trang_phuc/tien_pham/giap_lac_nhat.svg","equipment/trang_phuc/tot/hung_bi_giap.svg","equipment/trang_phuc/truyen_thuyet/giap_thien_phong.svg","equipment/vong_tay/thuong/vong_tay_go.svg","equipment/vu_khi/hiem/lang_nha_kiem.svg","equipment/vu_khi/su_thi/kiem_u_minh.svg","equipment/vu_khi/thuong/doan_kiem_cu.svg","equipment/vu_khi/thuong/doan_kiem_sat.svg","equipment/vu_khi/tien_pham/kiem_lac_nhat.svg","equipment/vu_khi/tot/kiem_sac.svg","equipment/vu_khi/truyen_thuyet/kiem_thien_phong.svg"];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

// Có trong cache thì dùng luôn (chạy được khi mất mạng), không thì tải
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(hit => hit ?? fetch(e.request)));
});
