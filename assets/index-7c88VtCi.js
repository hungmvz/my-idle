(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e={thuong:{name:`Thường`,color:`#8d949c`,maxTier:3},tot:{name:`Tốt`,color:`#4f9a5b`,maxTier:4},hiem:{name:`Hiếm`,color:`#3f7fc4`,maxTier:5},su_thi:{name:`Sử Thi`,color:`#8a5cc4`,maxTier:6},truyen_thuyet:{name:`Truyền Thuyết`,color:`#c99a3a`,maxTier:6},tien_pham:{name:`Tiên Phẩm`,color:`#c4473f`,maxTier:6}},t=Object.keys(e),n=[``,`Hạ phẩm`,`Trung phẩm`,`Thượng phẩm`,`Cực phẩm`,`Tuyệt phẩm`,`Thần phẩm`],r=[{id:`vu_khi`,name:`Vũ khí`,required:!0},{id:`trang_phuc`,name:`Trang phục`},{id:`mu`,name:`Mũ`},{id:`giay`,name:`Giày`},{id:`day_chuyen`,name:`Dây chuyền`},{id:`nhan`,name:`Nhẫn`,onBody:!1},{id:`vong_tay`,name:`Vòng tay`,onBody:!1},{id:`ngoc_boi`,name:`Ngọc bội`}],i=[{base:`characters/nhan_vat_chinh_chan.svg`},{slot:`giay`},{base:`characters/nhan_vat_chinh_than.svg`},{slot:`trang_phuc`},{slot:`ngoc_boi`},{slot:`day_chuyen`},{base:`characters/nhan_vat_chinh_dau.svg`},{slot:`mu`}],a=[{id:`doan_kiem_cu`,slot:`vu_khi`,rarity:`thuong`,name:`Đoản Kiếm Cũ`,box:[-160,-100,740,200],tip:560,stats:{atk:3}},{id:`doan_kiem_sat`,slot:`vu_khi`,rarity:`thuong`,name:`Đoản Kiếm Sắt`,box:[-160,-100,720,200],tip:540,stats:{atk:5},buy:80},{id:`kiem_sac`,slot:`vu_khi`,rarity:`tot`,name:`Kiếm Sắc`,box:[-170,-100,750,200],tip:560,stats:{atk:10},buy:180},{id:`lang_nha_kiem`,slot:`vu_khi`,rarity:`hiem`,name:`Lang Nha Kiếm`,box:[-170,-110,760,230],tip:570,stats:{atk:14,crit:5}},{id:`kiem_u_minh`,slot:`vu_khi`,rarity:`su_thi`,name:`Kiếm U Minh`,box:[-170,-120,790,240],tip:570},{id:`kiem_thien_phong`,slot:`vu_khi`,rarity:`truyen_thuyet`,name:`Kiếm Thiên Phong`,box:[-170,-120,800,240],tip:580},{id:`kiem_lac_nhat`,slot:`vu_khi`,rarity:`tien_pham`,name:`Kiếm Lạc Nhật`,box:[-180,-130,820,260],tip:580},{id:`y_phuc_vai_tho`,slot:`trang_phuc`,rarity:`thuong`,name:`Y Phục Vải Thô`,icon:[320,500,340,340],stats:{def:0}},{id:`ao_da`,slot:`trang_phuc`,rarity:`thuong`,name:`Áo Da`,icon:[320,500,340,340],stats:{def:4},buy:100},{id:`hung_bi_giap`,slot:`trang_phuc`,rarity:`tot`,name:`Hùng Bì Giáp`,icon:[320,500,340,340],stats:{def:7,hp:20}},{id:`hac_thiet_giap`,slot:`trang_phuc`,rarity:`hiem`,name:`Hắc Thiết Giáp`,icon:[320,500,340,340],stats:{def:10,hp:40}},{id:`giap_u_minh`,slot:`trang_phuc`,rarity:`su_thi`,name:`Giáp U Minh`,icon:[320,500,340,340]},{id:`giap_thien_phong`,slot:`trang_phuc`,rarity:`truyen_thuyet`,name:`Giáp Thiên Phong`,icon:[320,500,340,340]},{id:`giap_lac_nhat`,slot:`trang_phuc`,rarity:`tien_pham`,name:`Giáp Lạc Nhật`,icon:[320,500,340,340]},{id:`mu_vai`,slot:`mu`,rarity:`thuong`,name:`Mũ Vải`,icon:[150,70,510,400],stats:{hp:15},buy:50},{id:`mu_u_minh`,slot:`mu`,rarity:`su_thi`,name:`Mũ U Minh`,icon:[230,80,480,480]},{id:`mu_thien_phong`,slot:`mu`,rarity:`truyen_thuyet`,name:`Mũ Thiên Phong`,icon:[210,10,360,360]},{id:`mu_lac_nhat`,slot:`mu`,rarity:`tien_pham`,name:`Mũ Lạc Nhật`,icon:[214,0,340,340]},{id:`giay_co`,slot:`giay`,rarity:`thuong`,name:`Giày Cỏ`,icon:[370,740,285,130],stats:{eva:2},buy:50},{id:`day_chuyen_dong`,slot:`day_chuyen`,rarity:`thuong`,name:`Dây Chuyền Đồng`,icon:[500,540,130,120],stats:{crit:2},buy:60},{id:`day_chuyen_nanh_soi`,slot:`day_chuyen`,rarity:`tot`,name:`Dây Chuyền Nanh Sói`,icon:[500,540,130,130],stats:{crit:4}},{id:`nhan_dong`,slot:`nhan`,rarity:`thuong`,name:`Nhẫn Đồng`,box:[0,0,256,256],stats:{critDmg:10},buy:60},{id:`vong_tay_go`,slot:`vong_tay`,rarity:`thuong`,name:`Vòng Tay Gỗ`,box:[0,0,256,256],stats:{aspd:5},buy:60},{id:`xa_lan_ngoc_boi`,slot:`ngoc_boi`,rarity:`hiem`,name:`Xà Lân Ngọc Bội`,icon:[440,705,130,140],stats:{ls:3}}].map(e=>({...e,src:`equipment/${e.slot}/${e.rarity}/${e.id}.svg`})),o=(e,t,n)=>[-e,0,0,e,1024-t+e*t,n-e*n],s=o(1,0,0),c=o(1.15,516,840),l={src:`enemies/vu_khi/dao_son_tac.svg`,box:[-170,-110,730,220],tip:530,frame:s},u=[{id:`son_lang`,name:`Sơn Lang`,info:`Dã thú, Thường`,group:`da_thu`,tier:`thuong`,head:[380,170],aspd:1,lunge:{dx:-230,jump:40}},{id:`doc_xa`,name:`Độc Xà`,info:`Độc vật, Thường`,group:`doc_vat`,tier:`thuong`,head:[400,300],aspd:1,lunge:{dx:-240,jump:0}},{id:`hac_hung`,name:`Hắc Hùng`,info:`Yêu thú, Tinh nhuệ`,group:`yeu_thu`,tier:`tinh_nhue`,head:[480,90],aspd:.8,lunge:{dx:-250,jump:110}},{id:`son_tac`,name:`Sơn Tặc`,info:`Đạo tặc, Thường`,group:`dao_tac`,tier:`thuong`,head:[554,110],aspd:1.1,weapon:l},{id:`son_tac_tinh_nhue`,name:`Sơn Tặc tinh nhuệ`,info:`Đạo tặc, Tinh nhuệ`,group:`dao_tac`,tier:`tinh_nhue`,head:[554,110],aspd:1.1,weapon:l},{id:`dau_muc_son_tac`,name:`Đầu Mục Sơn Tặc`,info:`Đạo tặc, Boss`,group:`dao_tac`,tier:`boss`,head:[560,60],aspd:1.1,weapon:{src:`enemies/vu_khi/dai_dao_dau_muc.svg`,box:[-200,-110,730,220],tip:500,frame:c,rest:{x:700,y:650,a:-75}}}].map(e=>({...e,src:`enemies/${e.id}.svg`})),d={hp:100,atk:10,def:2,aspd:1,crit:5,critDmg:150,eva:3,counter:0,ls:0},f=[{key:`hp`,name:`Máu`},{key:`atk`,name:`Tấn công`},{key:`def`,name:`Phòng thủ`},{key:`aspd`,name:`Tốc đánh`},{key:`crit`,name:`Chí mạng`,pct:!0},{key:`critDmg`,name:`ST chí mạng`,pct:!0},{key:`eva`,name:`Né tránh`,pct:!0},{key:`counter`,name:`Phản đòn`,pct:!0},{key:`ls`,name:`Hút máu`,pct:!0}];function p(){let e={version:3,gold:0,chapter:1,gear:[],equipped:{},chests:[],nextUid:1};for(let t of[`doan_kiem_cu`,`y_phuc_vai_tho`])re(e,m(e,t));return e}function ee(e){if(e?.version===1&&(e.gold=e.stones,delete e.stones,delete e.realm,delete e.qi,delete e.herbs,e.run&&(e.run.gold=e.run.stones,delete e.run.stones,delete e.run.qi),e.version=2),e?.version===2){e.gear=e.gear.filter(e=>a.some(t=>t.id===e.id));for(let t of Object.keys(e.equipped))r.some(e=>e.id===t)||delete e.equipped[t];e.run&&(e.run.loot=e.run.loot.filter(t=>e.gear.some(e=>e.uid===t))),e.version=3}return e?.version===3?e:null}function m(e,t){let n=e.nextUid++;return e.gear.push({uid:n,id:t}),n}function te(e,t=0){let r=a.find(t=>t.id===e);if(!t||!r)return r;let i=Object.fromEntries(Object.entries(r.stats??{}).map(([e,n])=>[e,Math.round(n*1.5**t)]));return{...r,tier:t,name:`${r.name} ${n[t]}`,stats:i}}function h(e,t){let n=e.gear.find(e=>e.uid===t);return te(n?.id,n?.tier)}var g=(e,t)=>Object.values(e.equipped).includes(t);function _(e,t=e.equipped){let n={...d},r=0;for(let i of Object.values(t))for(let[t,a]of Object.entries(h(e,i).stats??{}))t===`aspd`?r+=a:n[t]+=a;return n.aspd=d.aspd*(1+r/100),n}function ne(e,t){let n=h(e,t);if(!e.equipped[n.slot])return!0;let r=_(e),i=_(e,{...e.equipped,[n.slot]:t});return f.every(e=>i[e.key]>=r[e.key]-1e-9)&&f.some(e=>i[e.key]>r[e.key]+1e-9)}var v=e=>({ok:!0,msg:e}),y=e=>({ok:!1,msg:e});function re(e,t){let n=h(e,t);return e.equipped[n.slot]=t,v(`Đã mặc ${n.name}`)}function ie(e,t){let n=r.find(e=>e.id===t);if(n?.required)return y(`${n.name} không tháo được, chỉ thay bằng món khác`);let i=h(e,e.equipped[t]);return delete e.equipped[t],v(`Đã tháo ${i.name}`)}var b=[[`Sơn Lộ`,`Đường núi`,`chapters/son_lo.svg`],[`Thanh Hà Thôn`,`Thôn làng`],[`Hắc Tùng Lâm`,`Rừng đen`],[`Bạch Thạch Cốc`,`Sơn cốc`],[`Ngoại Môn Tiên Viện`,`Tiên viện`],[`Lạc Nhật Sơn Mạch`,`Sơn mạch`],[`U Minh Địa Huyệt`,`Địa huyệt`],[`Vạn Thú Sơn`,`Thú vực`],[`Huyết Sắc Bí Cảnh`,`Bí cảnh`],[`Thiên Phong Quan`,`Quan ải`],[`Vạn Độc Trạch`,`Đầm lầy`],[`Thanh Vân Tông Ngoại Vực`,`Tông môn`],[`Cửu Khúc Hoàng Hà`,`Hà vực`],[`Tử Vụ Cấm Địa`,`Cấm địa`],[`Bắc Hàn Băng Nguyên`,`Băng nguyên`],[`Lôi Minh Sơn`,`Lôi vực`],[`Vô Danh Kiếm Trủng`,`Kiếm trủng`],[`Thiên Cơ Di Tích`,`Di tích`],[`Thập Vạn Đại Sơn`,`Đại sơn`],[`Hư Thiên Bí Cảnh`,`Bí cảnh`],[`Thiên Ngoại Chi Thành`,`Thành cổ`],[`Vạn Linh Hải Vực`,`Hải vực`],[`Cửu U Ma Vực`,`Ma vực`],[`Hóa Thần Thiên Kiếp`,`Thiên kiếp`],[`Không Gian Loạn Giới`,`Không gian`],[`Thái Cổ Chiến Trường`,`Cổ chiến trường`],[`Tinh Thần Cổ Vực`,`Tinh vực`],[`Luyện Hư Thánh Địa`,`Thánh địa`],[`Cửu Thiên Tiên Sơn`,`Tiên sơn`],[`Thượng Cổ Long Uyên`,`Long vực`],[`Vạn Đạo Thần Điện`,`Thần điện`],[`Hợp Thể Thánh Vực`,`Thánh vực`],[`Côn Luân Tiên Giới`,`Tiên giới`],[`Vạn Kiếp Thiên Vực`,`Thiên vực`],[`Luân Hồi Cổ Giới`,`Cổ giới`],[`Đại Thừa Thiên Môn`,`Thiên môn`]].map(([e,t,n])=>({name:e,area:t,art:n})),ae=e=>Math.round(200*1.5**(e-1)),oe={1:{weights:{thuong:60,tot:30,hiem:10},pool:[`doan_kiem_sat`,`ao_da`,`mu_vai`,`giay_co`,`day_chuyen_dong`,`nhan_dong`,`vong_tay_go`,`kiem_sac`,`hung_bi_giap`,`day_chuyen_nanh_soi`,`lang_nha_kiem`,`xa_lan_ngoc_boi`]}},x={1:{stages:[`Đường Núi`,`Rừng Rậm`,`Sơn Trại`,`Sơn Trại Chủ`],foes:[{id:`son_lang`,stages:[1,2],drop:[`day_chuyen_nanh_soi`,3]},{id:`doc_xa`,stages:[2],drop:[`xa_lan_ngoc_boi`,1]},{id:`hac_hung`,stages:[2],drop:[`hung_bi_giap`,8]},{id:`son_tac`,stages:[3,4],drop:[`doan_kiem_sat`,5]},{id:`son_tac_tinh_nhue`,stages:[3,4]},{id:`dau_muc_son_tac`,stages:[4],drop:[`hac_thiet_giap`,100],skill:`thiet_bi`}]}},S={thuong:{name:`Thường`,hp:1,atk:1,def:1,reward:1},tinh_nhue:{name:`Tinh nhuệ`,hp:2,atk:1.3,def:1.5,reward:2.5},boss:{name:`Boss`,hp:7,atk:1.6,def:2.5,reward:10}},se={da_thu:{name:`Dã thú`,hp:1,atk:1,def:1,aspd:1,eva:3,skill:null},doc_vat:{name:`Độc vật`,hp:.8,atk:1.1,def:.5,aspd:1,eva:5,skill:`doc`},dao_tac:{name:`Đạo tặc`,hp:.9,atk:1.4,def:1.2,aspd:1.1,eva:8,skill:`don_manh`},yeu_thu:{name:`Yêu thú`,hp:1.4,atk:1.2,def:2,aspd:.8,eva:0,skill:`dap_manh`},ta_tu:{name:`Tà tu`,hp:1,atk:1.3,def:1.2,aspd:1,eva:3,skill:`hut_mau`}},ce={doc:{name:`Gây độc`,chance:.3,dot:.25,ms:3e3},don_manh:{name:`Đòn Mạnh`,cd:4e3,mult:1.6},dap_manh:{name:`Đập Mạnh`,cd:6e3,mult:1.8},hut_mau:{name:`Hút Máu`,heal:.3},thiet_bi:{name:`Thiết Bì`,cd:12e3,below:.5,def:1.5,ms:5e3}},le=[{thuong:7},{thuong:6,tinh_nhue:2},{thuong:5,tinh_nhue:3},{thuong:1,tinh_nhue:4,boss:1}],C=e=>Math.round(e+1e-9),ue=e=>u.find(t=>t.id===e);function de(e,t,n){let r=S[e.tier],i=se[e.group],a=1.2**(t-1)*(1+.1*(n-1));return{hp:C(32*a*r.hp*i.hp),atk:C(5*a*r.atk*i.atk),def:C(a*r.def*i.def),aspd:i.aspd,eva:i.eva}}var et=e=>C(20*1.5**(e-1));function tt(e,t){let n=x[t]?.foes.find(t=>t.id===e.id)?.skill;return[se[e.group].skill,n].filter(Boolean)}function nt(e,t,n=Math.random){let r=x[e].foes.filter(e=>e.stages.includes(t)),i=e=>{let t=r.filter(t=>ue(t.id).tier===e);return t[Math.floor(n()*t.length)].id},a=le[t-1],o=[];for(let e of[`thuong`,`tinh_nhue`])for(let t=0;t<(a[e]??0);t++)o.push(i(e));for(let e=o.length-1;e>0;e--){let t=Math.floor(n()*(e+1));[o[e],o[t]]=[o[t],o[e]]}for(let e=0;e<(a.boss??0);e++)o.push(i(`boss`));return o}var rt=e=>e.toLocaleString(`vi-VN`),it={thuong:30,tot:70,hiem:150,su_thi:320,truyen_thuyet:700,tien_pham:1500},at=e=>it[e.rarity]*3**(e.tier??0),ot=a.filter(e=>e.buy),st={thuong:{price:150,weights:{thuong:90,tot:10}},tot:{price:400,weights:{tot:90,hiem:10}},hiem:{price:1e3,weights:{hiem:90,su_thi:10}}};function w(e,t){return e.gold<t?`Thiếu ${rt(t-e.gold)} Vàng`:null}function ct(e,t){let n=w(e,t);return n||(e.gold-=t),n}function lt(e,t,n=Math.random){let r=ct(e,st[t].price);if(r)return y(r);let i=e.nextUid++;return e.chests.push({uid:i,chest:t,chapter:e.chapter}),dt(e,i,n)}function ut(e,t){let n=h(e,t);if(g(e,t))return y(`${n.name} đang mặc, tháo ra mới bán được`);e.gear=e.gear.filter(e=>e.uid!==t);let r=at(n);return e.gold+=r,v(`Đã bán ${n.name}: +${rt(r)} Vàng`)}function dt(n,r,i=Math.random){let o=n.chests.find(e=>e.uid===r),s=Object.entries((o.chest===`ngau_nhien`?{name:`Rương Ngẫu Nhiên: ${b[o.chapter-1].name}`,weights:oe[o.chapter].weights}:{name:`Rương ${e[o.chest].name}`,weights:st[o.chest].weights}).weights),c=i()*100,l=s[s.length-1][0];for(let[e,t]of s){if(c<t){l=e;break}c-=t}let u=oe[o.chapter].pool.map(e=>a.find(t=>t.id===e)),d=t.indexOf(l),f=[];for(;!(f=u.filter(e=>t.indexOf(e.rarity)===d)).length;)d--;let p=f[Math.floor(i()*f.length)];return n.chests=n.chests.filter(e=>e!==o),{...v(`Nhận được ${p.name} (${e[p.rarity].name})`),uid:m(n,p.id)}}var T=le.length;le.reduce((e,t)=>e+Object.values(t).reduce((e,t)=>e+t,0),0);var en=e=>!!x[e];function tn(e,t=Math.random){return e.run?.chapter!==e.chapter&&(e.run={chapter:e.chapter,stage:1,roster:[],rolled:[],gold:0,loot:[]}),e.run.stage=1,e.run.roster=nt(e.chapter,1,t),e.run}function nn(e,t,n=Math.random){let r=e.run,i=ue(r.roster[t]),a=function(e,t){return{gold:C(et(t)*S[e.tier].reward),exp:C(10*S[e.tier].reward)}}(i,r.chapter);e.gold+=a.gold,r.gold+=a.gold;let o=null,s=`${r.stage}:${t}`;if(!r.rolled.includes(s)){r.rolled.push(s);let t=x[r.chapter].foes.find(e=>e.id===i.id)?.drop;t&&n()*100<t[1]&&(r.loot.push(m(e,t[0])),o=t[0])}return{...a,drop:o}}function rn(e,t=Math.random){let n=e.run;if(n.stage<T)return n.stage++,n.roster=nt(n.chapter,n.stage,t),null;let r=ae(n.chapter);e.gold+=r;let i=e.nextUid++;e.chests.push({uid:i,chest:`ngau_nhien`,chapter:n.chapter});let a=dt(e,i,t).uid;return e.chapter++,delete e.run,{run:n,gold:r,got:a}}var an=e=>it[e.rarity]*2**(e.tier??0);function E(n){let i=new Map;for(let e of n.gear){let t=h(n,e.uid);if(!Object.values(t.stats??{}).some(e=>e>0))continue;let r=`${e.id}:${e.tier??0}`,a=i.get(r)??{key:r,item:t,uids:[],worn:!1,why:null};a.uids.push(e.uid),a.worn||=g(n,e.uid),i.set(r,a)}let a=[...i.values()];for(let t of a)t.why=t.uids.length<3?`Cần 3 món cùng tên, cùng bậc`:(t.item.tier??0)>=e[t.item.rarity].maxTier?`${t.item.name} đã ở bậc tối đa`:null;let o=e=>r.findIndex(t=>t.id===e);return a.sort((e,n)=>Number(!n.why)-Number(!e.why)||t.indexOf(n.item.rarity)-t.indexOf(e.item.rarity)||o(e.item.slot)-o(n.item.slot)||(n.item.tier??0)-(e.item.tier??0))}function on(e,t){let n=E(e).find(e=>e.key===t);if(!n||n.why)return y(n?.why??`Cần 3 món cùng tên, cùng bậc`);let r=an(n.item),i=w(e,r);if(i)return y(i);e.gold-=r;let a=[...n.uids].sort((t,n)=>Number(g(e,n))-Number(g(e,t))).slice(0,3),o=a.includes(e.equipped[n.item.slot]);e.gear=e.gear.filter(e=>!a.includes(e.uid));let s=e.nextUid++;return e.gear.push({uid:s,id:n.item.id,tier:(n.item.tier??0)+1}),o&&(e.equipped[n.item.slot]=s),{...v(`Đã rèn ${h(e,s).name}`),uid:s}}var sn=e=>e*Math.PI/180,D=(e,t,n)=>e+(t-e)*n,cn=(e,t,n,r)=>(1-r)*(1-r)*e+2*(1-r)*r*t+r*r*n,O={outCubic:e=>1-(1-e)**3,inQuad:e=>e*e,outQuad:e=>1-(1-e)**2,inOutCubic:e=>e<.5?4*e**3:1-(-2*e+2)**3/2},k={rest:{x:500,y:710,a:-32},top:{x:580,y:170,a:-155},hit:{x:700,y:640,a:15},follow:{x:710,y:670,a:24}},ln=.9,un={windup:{to:k.top,via:{x:700,y:420},ms:260,ease:`outCubic`},strike:{to:k.hit,via:{x:840,y:300},ms:130,ease:`inQuad`},follow:{to:k.follow,ms:80,ease:`outQuad`},lift:{to:k.top,via:{x:640,y:420},ms:300,ease:`outQuad`},settle:{to:k.rest,via:{x:320,y:820},ms:340,ease:`inOutCubic`}},dn={windup:`strike`,strike:`follow`,lift:`strike`};function er({rest:e=k.rest,aspd:t,tip:n,onHit:r}){let i={pose:{...e},act:null,queued:!1,auto:!1,aspd:t,lastHit:null,trail:{pts:[],fadeFrom:null},attack:s,update:function(e){for(i.auto&&!i.act&&s(e);i.act;){let t=i.act,n=a[t.name],s=Math.min(1,(e-t.t0)/t.ms),u=O[n.ease](s),d=t.from;if(i.pose.x=n.via?cn(d.x,n.via.x,n.to.x,u):D(d.x,n.to.x,u),i.pose.y=n.via?cn(d.y,n.via.y,n.to.y,u):D(d.y,n.to.y,u),i.pose.a=D(d.a,n.to.a,u),t.name===`strike`&&(i.trail.pts.push(l()),!t.hit&&s>=.9&&(t.hit=!0,i.lastHit=t.t0+t.ms*ln,r())),s<1)break;t.name===`strike`&&(i.trail.fadeFrom=e),dn[t.name]?o(dn[t.name],e):t.name===`follow`?c(e):i.queued?(i.queued=!1,o(`windup`,e)):i.act=null}}},a={...un,settle:{...un.settle,to:e}};function o(e,t,n){i.act={name:e,ms:n??a[e].ms,t0:i.act?i.act.t0+i.act.ms:t,from:{...i.pose},hit:!1},e===`strike`&&(i.trail.pts=[],i.trail.fadeFrom=null)}function s(e){i.act?i.queued=!0:o(`windup`,e)}function c(e){let t=i.act;if(i.auto||i.queued){i.queued=!1;let n=a.lift.ms;if(i.auto&&i.lastHit!==null){let e=i.lastHit+1e3/i.aspd-130*ln;n=Math.max(220,e-(t.t0+t.ms))}o(`lift`,e,n)}else o(`settle`,e)}function l(){let e=sn(i.pose.a),t=n(),r=t=>({x:i.pose.x+t*Math.cos(e),y:i.pose.y+t*Math.sin(e)});return{mid:r(t*.4),tip:r(t)}}return i}var tr={windup:{ms:220,ease:`outQuad`},strike:{ms:150,ease:`inQuad`},bite:{ms:90,ease:`outQuad`},back:{ms:320,ease:`inOutCubic`}},nr={windup:`strike`,strike:`bite`,bite:`back`};function rr({dx:e,jump:t},n,r){let i={offset:{x:0,y:0,a:0},act:null,auto:!1,lastHit:null,nextAt:0,update:function(e){for(i.auto&&!i.act&&e>=i.nextAt&&(o(`windup`,e-i.nextAt<50?i.nextAt:e),i.nextAt=i.act.t0+1e3/n);i.act;){let n=i.act,s=tr[n.name],c=a[n.name],l=Math.min(1,(e-n.t0)/n.ms),u=O[s.ease](l);if(i.offset.x=D(n.from.x,c.x,u),i.offset.a=D(n.from.a,c.a,u),i.offset.y=n.name===`strike`?-t*Math.sin(Math.PI*u):D(n.from.y,c.y,u),n.name===`strike`&&!n.hit&&l>=.9&&(n.hit=!0,i.lastHit=n.t0+n.ms*ln,r()),l<1)break;nr[n.name]?o(nr[n.name]):i.act=null}}},a={windup:{x:40,y:0,a:8},strike:{x:e,y:0,a:-10},bite:{x:e-12,y:0,a:-12},back:{x:0,y:0,a:0}};function o(e,t){let n=i.act;i.act={name:e,ms:tr[e].ms,t0:t??n.t0+n.ms,from:{...i.offset},hit:!1}}return i}function ir(e,t){let n=e.weapon;return n?er({rest:n.rest,aspd:e.aspd,tip:()=>n.tip,onHit:t}):rr(e.lunge,e.aspd,t)}function ar(e,t,n){if(e===null||t<e)return{tilt:0,flash:!1};let r=t-e;return{tilt:n*Math.exp(-r/140)*Math.cos(2*Math.PI*r/240),flash:r<90}}function or(e,t){let n=.55;return e.fadeFrom!==null&&(n*=1-(t-e.fadeFrom)/180),n<=0&&(e.pts=[]),e.pts.length<2||n<=0?null:{pts:e.pts,opacity:n}}function sr(e){let t=e/700;return t>=1?null:{rise:90*O.outCubic(t),opacity:t<.6?1:1-(t-.6)/.4}}var cr=class{constructor(e){this.s=e}toString(){return this.s}},A=e=>new cr(e),lr={"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`};function ur(e){return e instanceof cr?e.s:Array.isArray(e)?e.map(ur).join(``):e==null||e===!1?``:String(e).replace(/[&<>"']/g,e=>lr[e])}function j(e,...t){return A(e.reduce((e,n,r)=>e+ur(t[r-1])+n))}var dr=new Intl.NumberFormat(`vi-VN`,{maximumFractionDigits:1}),ei=new Intl.NumberFormat(`vi-VN`,{minimumFractionDigits:2,maximumFractionDigits:2}),M=e=>dr.format(e),ti=new Set(f.filter(e=>e.pct).map(e=>e.key)),N=(e,t)=>e===`aspd`?ei.format(t):ti.has(e)?`${M(t)}%`:M(t),ni=(e,t)=>`+${M(t)}${ti.has(e)||e===`aspd`?`%`:``}`,P=e=>`q${t.indexOf(e)+1}`,F=t=>e[t].name,I=e=>j`<svg class="i" aria-hidden="true"><use href="#i-${e}"/></svg>`,L=(e=15)=>j`<svg width="${e}" height="${e}" aria-hidden="true"><use href="#i-gold"/></svg>`,R=e=>j`<svg class="pic" aria-hidden="true"><use href="#${e}"/></svg>`,z=e=>R(e===`ngau_nhien`?`i-chest-rand`:`i-chest`),ri={vu_khi:`sword`,trang_phuc:`robe`,mu:`hat`,giay:`boot`,day_chuyen:`necklace`,nhan:`ring`,vong_tay:`bracelet`,ngoc_boi:`jade`};function B(e){let t=`./`+e.src;if(e.slot===`vu_khi`){let[n,r,i,a]=e.box;return j`<svg class="art" viewBox="-170 -470 640 640" aria-hidden="true"><g transform="rotate(-45)"><image href="${t}" x="${n}" y="${r}" width="${i}" height="${a}"/></g></svg>`}let[n,r,i,a]=e.box??[0,0,1024,1024];return j`<svg class="art" viewBox="${(e.icon??e.box??[]).join(` `)}" aria-hidden="true"><image href="${t}" x="${n}" y="${r}" width="${i}" height="${a}"/></svg>`}var V=t=>t.tier?j`<i class="tier ${t.tier>=e[t.rarity].maxTier?`max`:``}">${n[t.tier].split(` `)[0]}</i>`:``;function ii(e,t=k.rest){let n=t=>e.equipped[t]?h(e,e.equipped[t]):null,r=i.map(e=>{let t=e.base??(e.slot&&n(e.slot)?.src);return t?j`<image href="${`./`+t}" width="1024" height="1024"/>`:``}),a=n(`vu_khi`),o=t,[s,c,l,u]=a?.box??[];return j`<svg class="fig" viewBox="250 80 760 800" aria-hidden="true">${r}${a&&j`<g transform="translate(${o.x} ${o.y}) rotate(${o.a})"><image href="${`./`+a.src}" x="${s}" y="${c}" width="${l}" height="${u}"/></g>`}</svg>`}var ai=e=>j`<span class="purse num"><svg aria-hidden="true"><use href="#i-pouch"/></svg>${M(e.gold)}<span class="sr"> Vàng</span></span>`,oi=A(`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg>`),si=(e,t)=>j`<h1 class="ttl">${t}</h1>${ai(e)}<button class="menu" data-act="menu" aria-label="Cài đặt">${oi}</button>`,ci=A(`<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M9 25h15a6 6 0 0 0 1-11.9A8 8 0 0 0 9.6 11 7 7 0 0 0 9 25z" fill="#d6ebff" stroke="#161616" stroke-width="2.4" stroke-linejoin="round"/><path d="M16 22v-8m-3.6 3.6L16 14l3.6 3.6" fill="none" stroke="#2f6fc0" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`),li=A(`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>`),ui=A(`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>`),di=A(`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>`);function ea(e){let t=new Date(e),n=e=>String(e).padStart(2,`0`);return`${n(t.getHours())}:${n(t.getMinutes())}, ${n(t.getDate())}/${n(t.getMonth()+1)}`}function ta(e,t){let n=e.link;return j`<div class="banner gold" id="set-h">Đồng bộ</div><button class="mtop" data-set="back" aria-label="Quay lại"${t}>${li}</button>
    ${!e.battle&&j`<button class="mtop mx" data-set="close" aria-label="Đóng"${t}>${di}</button>`}
    ${n?j`<div class="tokrow"><span>Token</span><b>${n.token.slice(0,4)}••••••••${n.token.slice(-4)}</b><button class="lnk" data-set="unlink"${t}>Gỡ</button></div>
      <div class="sinfo ${n.at?``:`none`}"><span>Bản trên GitHub</span><b>${n.at?`Lưu lúc ${ea(n.at)}`:`Chưa có`}</b></div>
      <div class="acts"><button class="b3 steel" data-set="ask"${n.gist?t:A(` disabled`)}>Tải về</button><button class="b3 gold" data-set="up"${t}>${e.busy===`up`?`Đang lưu…`:`Lưu lên`}</button></div>
      <p class="pzn">Tải về sẽ thay dữ liệu máy này bằng bản trên GitHub.</p>`:j`<p class="sdesc">Lưu dữ liệu lên GitHub Gist (bí mật) để chơi tiếp ở máy khác.</p>
      <label class="tok"><span>GitHub token (quyền gist)</span><input type="password" value="${e.tok}" placeholder="ghp_…" autocomplete="off"${t}></label>
      <button class="b3 gold" data-set="connect"${t}>${e.busy===`connect`?`Đang kết nối…`:`Kết nối`}</button>`}`}var na=(e,t)=>j`<div class="banner red" id="set-h">Tải về?</div>
  <p class="sdesc">Dữ liệu trên máy này sẽ bị thay bằng bản trên GitHub <b>(lưu lúc ${ea(e.link?.at??``)})</b>. Không hoàn tác được.</p>
  <div class="acts"><button class="b3 steel" data-set="back"${t}>Huỷ</button><button class="b3 gold" data-set="down"${t}>${e.busy===`down`?`Đang tải…`:`Tải về`}</button></div>`;function ra(e){let t=e.busy&&A(` disabled`);return j`<div class="dim col" role="dialog" aria-modal="true" aria-labelledby="set-h"><div class="panel mpop">
    ${e.page===`menu`?function(e){let t=e.link;return j`<div class="banner gold" id="set-h">Cài đặt</div>
    ${!e.battle&&j`<button class="mtop mx" data-set="close" aria-label="Đóng">${di}</button>`}
    <button class="mrow" data-set="sync"><span class="mi">${ci}</span><span class="mt"><b>Đồng bộ</b>
      ${t?t.at?j`<small class="ok">Đã lưu lên lúc ${ea(t.at)}</small>`:j`<small>Đã kết nối, chưa lưu lên</small>`:j`<small>Chưa kết nối GitHub</small>`}</span><span class="chev">${ui}</span></button>
    ${e.battle&&j`<div class="acts"><button class="b3 steel" data-bact="lobby">Thoát trận</button><button class="b3 gold" data-bact="resume">Tiếp tục</button></div>
      <p class="pzn">Thoát thì lần sau đánh lại từ Stage 1. Thưởng đã nhận vẫn giữ.</p>`}
    <p class="ver">Phiên bản ${`0.1.0`}</p>`}(e):e.page===`sync`?ta(e,t):na(e,t)}
    ${e.msg&&j`<p class="smsg ${e.bad?`bad`:``}" role="status">${e.msg}</p>`}</div>
    ${e.battle?j`<button class="scrim" data-bact="resume" aria-label="Tiếp tục"${t}></button>`:j`<button class="scrim" data-set="close" aria-label="Đóng"${t}></button>`}</div>`}var ia=`pham-nhan-tu-tien-sync`,aa=`pham-nhan-tu-tien.json`,oa=()=>JSON.parse(localStorage.getItem(ia)??`null`),sa=e=>localStorage.setItem(ia,JSON.stringify(e));async function ca(e,t=``,n={}){let r;try{r=await fetch(`https://api.github.com/gists${t}`,{...n,headers:{Authorization:`Bearer ${e}`,Accept:`application/vnd.github+json`,"Content-Type":`application/json`}})}catch{throw Error(`Không kết nối được GitHub, kiểm tra mạng.`)}if(r.status===401)throw Error(`Token sai hoặc đã hết hạn.`);if(r.status===403||r.status===404)throw Error(`Token thiếu quyền gist, hoặc Gist đã bị xoá.`);if(!r.ok)throw Error(`GitHub báo lỗi ${r.status}.`);return r.json()}var H={box:null,backup:null,battle:!1,page:`menu`,busy:``,msg:``,bad:!1,tok:``};function la(e,t,n=!1){Object.assign(H,{box:e,backup:t,battle:n}),e.onclick=to,delete e.dataset.follow,ua(),W(`menu`),requestAnimationFrame(()=>{e.dataset.follow=``})}function ua(){let e=window.visualViewport;e&&H.box&&H.box.style.setProperty(`--mid`,`${e.offsetTop+e.height/2}px`)}window.visualViewport?.addEventListener(`resize`,ua),window.visualViewport?.addEventListener(`scroll`,ua);function U(){H.box&&(H.box.innerHTML=String(ra({...H,link:oa()})),H.box.firstElementChild?.addEventListener(`touchmove`,e=>e.preventDefault(),{passive:!1}))}function W(e){H.page=e,H.msg=``,U(),(H.box?.querySelector(`button`))?.focus({preventScroll:!0})}async function da(e,t){H.busy=e,H.msg=``,U();try{H.msg=await t(),H.bad=!1}catch(e){H.msg=e.message,H.bad=!0}H.busy=``,U()}var eo={sync:()=>W(`sync`),back:()=>W(H.page===`ask`?`sync`:`menu`),close:()=>{H.box&&(H.box.innerHTML=``)},connect:()=>{if(H.tok=(H.box?.querySelector(`input`)).value.trim(),!H.tok)return H.msg=`Dán token vào ô trên trước.`,H.bad=!0,U();da(`connect`,async()=>{let e=(await ca(H.tok,`?per_page=100`)).find(e=>aa in e.files);return sa({token:H.tok,gist:e?.id??``,at:e?.updated_at??``}),H.tok=``,e?`Đã kết nối, có bản lưu trên GitHub.`:`Đã kết nối. Bấm Lưu lên để tạo bản lưu đầu tiên.`})},up:()=>da(`up`,async()=>{let e=oa(),t={[aa]:{content:H.backup.data()}},n=await ca(e.token,e.gist?`/${e.gist}`:``,{method:e.gist?`PATCH`:`POST`,body:JSON.stringify(e.gist?{files:t}:{description:`Phàm Nhân Tu Tiên: bản lưu`,public:!1,files:t})});return sa({...e,gist:n.id,at:n.updated_at}),`Đã lưu lên GitHub.`}),ask:()=>W(`ask`),down:()=>da(`down`,async()=>{let e=oa(),t=await ca(e.token,`/${e.gist}`);return H.backup.restore(t.files[aa]?.content??``),``}),unlink:()=>{localStorage.removeItem(ia),H.msg=``,U()}};function to(e){let t=e.target instanceof Element?e.target.closest(`[data-set]`):null;t?.dataset.set&&eo[t.dataset.set]()}var no=e=>Math.round(30*e**1.35),ro=[{id:`luyen_the`,name:`Luyện Thể`,group:`Sinh tồn`,icon:`s-hp`,key:`hp`,v:15,pct:!1},{id:`cuong_luc`,name:`Cường Lực`,group:`Công kích`,icon:`s-atk`,key:`atk`,v:15,pct:!0},{id:`thiet_giap`,name:`Thiết Giáp`,group:`Phòng ngự`,icon:`s-def`,key:`def`,v:15,pct:!0},{id:`than_phap`,name:`Thân Pháp`,group:`Sinh tồn`,icon:`s-eva`,key:`eva`,v:8,pct:!1},{id:`tan_tat`,name:`Tấn Tật`,group:`Công kích`,icon:`s-aspd`,key:`aspd`,v:10,pct:!0},{id:`nhat_kich`,name:`Nhất Kích`,group:`Chí mạng`,icon:`s-crit`,key:`crit`,v:5,pct:!1},{id:`trong_kich`,name:`Trọng Kích`,group:`Chí mạng`,icon:`s-critDmg`,key:`critDmg`,v:25,pct:!1},{id:`hap_huyet`,name:`Hấp Huyết`,group:`Hồi phục`,icon:`s-ls`,key:`ls`,v:2,pct:!1},{id:`phan_kich`,name:`Phản Kích`,group:`Phòng ngự`,icon:`s-counter`,key:`counter`,v:10,pct:!1},{id:`sinh_sinh`,name:`Sinh Sinh Bất Tức`,group:`Hồi phục`,icon:`s-regen`,key:`regen`,v:1,pct:!1}],G=e=>ro.find(t=>t.id===e),K=[{key:`thuong`,name:`Thường`,w:70,mult:1},{key:`hiem`,name:`Hiếm`,w:25,mult:1.5},{key:`su_thi`,name:`Sử Thi`,w:5,mult:2}],io=Object.fromEntries(K.map(e=>[e.key,e.mult])),ao=3e3,oo=()=>({level:1,exp:0,ups:[]});function so(e,t){e.exp+=t;let n=0;for(;e.exp>=no(e.level);)e.exp-=no(e.level),e.level++,n++;return n}var co=e=>G(e.id).v*io[e.rarity];function lo(e=Math.random){let t=[...ro],n=[];for(;n.length<3;){let[r]=t.splice(Math.floor(e()*t.length),1),i=e()*100,a=K[0].key;for(let e of K){if(i<e.w){a=e.key;break}i-=e.w}n.push({id:r.id,rarity:a})}return n}function uo(e,t){let n={...e,regen:0},r={};for(let e of t){let t=G(e.id);t.pct?r[t.key]=(r[t.key]??0)+co(e):n[t.key]+=co(e)}for(let[e,t]of Object.entries(r))n[e]*=1+t/100;for(let e of[`hp`,`atk`,`def`])n[e]=Math.round(n[e]);return n}var es=[{top:`#16122e`,sky:[`#2a2452`,`#c46e5a`],glow:`#ffd9a0`,moon:`#f6c27a`,star:.25,mtn:`#4a3a5e`,far:`#3a2f4f`,hill:`#3d4a3a`,near:`#2a2a38`,road:`#7a5e42`,edge:`#4a3a2a`,pebble:`#8c7052`,tuft:`#4f6040`},{top:`#060c1c`,sky:[`#0c1730`,`#26395c`],glow:`#f3ecd0`,moon:`#e9e2c6`,star:.7,mtn:`#1c2b48`,far:`#172a3d`,hill:`#22382f`,near:`#0f1f29`,road:`#5b4a37`,edge:`#3a2f23`,pebble:`#6c5842`,tuft:`#2e4a3b`},{top:`#08111a`,sky:[`#12202e`,`#3b5a64`],glow:`#dfe6dc`,moon:`#dfe6dc`,star:.5,mtn:`#23363f`,far:`#1b2c33`,hill:`#2a3a2c`,near:`#141f24`,road:`#5e4c3a`,edge:`#3a2f23`,pebble:`#70604a`,tuft:`#33493a`},{top:`#0c050a`,sky:[`#1a0b14`,`#5a2030`],glow:`#ff9a7a`,moon:`#e8826a`,star:.4,mtn:`#2e1824`,far:`#24141e`,hill:`#2c2a24`,near:`#170d14`,road:`#5a4436`,edge:`#362820`,pebble:`#6e5444`,tuft:`#3e3a2e`}],ts=(e,t,n)=>{let r=n*.42;return`M${e} ${t-n}L${e+r*.55} ${t-n*.5}L${e+r*.3} ${t-n*.5}L${e+r} ${t}L${e-r} ${t}L${e-r*.3} ${t-n*.5}L${e-r*.55} ${t-n*.5}Z`},ns=390,rs=e=>[0,ns,2*ns].map(e).join(``),is=[[12,345,78],[44,340,100],[78,348,64],[150,346,48],[238,348,56],[318,345,84],[352,338,108],[386,348,70]],as=[[14,384,160],[34,380,104],[366,380,120],[386,384,150]];function q(e,t=`bg${e}`){let n=es[e-1],r=e=>rs(t=>e.map(([e,n,r])=>ts(e+t,n,r)).join(``)),i=rs(e=>`<g transform="translate(${e} 0)"><g fill="${n.pebble}"><ellipse cx="70" cy="430" rx="9" ry="3"/><ellipse cx="250" cy="438" rx="6" ry="2.4"/><ellipse cx="330" cy="420" rx="7" ry="2.6"/></g><g fill="${n.tuft}"><path d="M20 470l5-14 4 14Z"/><path d="M130 476l4-11 4 11Z"/><path d="M300 474l5-15 4 15Z"/><path d="M360 468l4-10 4 10Z"/></g></g>`);return A(`<svg class="bg" viewBox="0 -300 390 800" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
    <defs><linearGradient id="${t}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${n.top}"/><stop offset=".375" stop-color="${n.sky[0]}"/><stop offset=".84" stop-color="${n.sky[1]}"/></linearGradient>
      <radialGradient id="${t}m"><stop offset="0" stop-color="${n.glow}" stop-opacity=".38"/><stop offset="1" stop-color="${n.glow}" stop-opacity="0"/></radialGradient></defs>
    <rect y="-300" width="390" height="800" fill="url(#${t}s)"/>
    <g fill="#cfd8ea" opacity="${n.star}"><circle cx="30" cy="-250" r="1.2"/><circle cx="96" cy="-190" r="1.5"/><circle cx="160" cy="-268" r="1"/><circle cx="214" cy="-150" r="1.3"/><circle cx="282" cy="-226" r="1"/>
      <circle cx="350" cy="-120" r="1.4"/><circle cx="62" cy="-80" r="1"/><circle cx="330" cy="-40" r="1.1"/><circle cx="140" cy="-30" r="1.2"/><circle cx="250" cy="-70" r="1"/><circle cx="40" cy="70" r="1.3"/><circle cx="120" cy="40" r="1"/><circle cx="190" cy="95" r="1.4"/><circle cx="235" cy="50" r="1"/><circle cx="360" cy="175" r="1.2"/><circle cx="85" cy="150" r="1"/></g>
    <circle cx="298" cy="112" r="74" fill="url(#${t}m)"/><circle cx="298" cy="112" r="24" fill="${n.moon}"/>
    <path d="M0 300 L55 228 L105 268 L170 196 L235 262 L300 214 L390 272 V500 H0Z" fill="${n.mtn}"/>
    <g class="px" data-k=".3"><path fill="${n.far}" d="${r(is)}"/></g>
    <path d="M0 372 Q195 356 390 372 V500 H0Z" fill="${n.hill}"/>
    <g class="px" data-k=".6"><path fill="${n.near}" d="${r(as)}"/></g>
    <path d="M0 400 Q195 386 390 400 L390 456 Q195 444 0 456Z" fill="${n.road}"/>
    <path d="M0 400 Q195 386 390 400 M0 456 Q195 444 390 456" stroke="${n.edge}" stroke-width="3" fill="none"/>
    <g class="px" data-k="1">${i}</g>
  </svg>`)}var os=A(`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a8 8 0 0 0-8 8c0 2.6 1.2 4.5 3 5.6V20h10v-3.4c1.8-1.1 3-3 3-5.6a8 8 0 0 0-8-8z" fill="#fff3dc" stroke="#161616" stroke-width="2"/><circle cx="9" cy="11.5" r="2" fill="#161616"/><circle cx="15" cy="11.5" r="2" fill="#161616"/></svg>`),ss=(e,t,n,r,i)=>j`<div class="bar ${e}" role="meter" aria-label="${t}" aria-valuemin="0" aria-valuemax="${r}" aria-valuenow="${n}"><i style="width:${Math.min(100,n/r*100)}%"></i><span class="num">${i}</span></div>`;function cs(e,t,n){let r=t.roster.length,i=Array.from({length:T},(e,i)=>i+1<t.stage?100:i+1===t.stage?n/r*100:0);return j`
    <div class="brow">
      <span class="kills num"><span class="sr">Đã hạ </span>${os}${n}/${r}</span>
      ${ai(e)}
      <button class="menu" data-bact="pause" aria-label="Cài đặt">${oi}</button>
    </div>
    <div class="splate"><small>Chapter ${t.chapter}: ${b[t.chapter-1].name} <span class="schip">Stage ${t.stage}/${T}</span></small>
      <h1>${x[t.chapter].stages[t.stage-1]}</h1></div>
    <div class="cprog" aria-hidden="true">${i.map(e=>j`<span><i style="width:${e}%"></i></span>`)}</div>`}var ls=e=>j`<div class="hp ${e}"><i class="lag"></i><i class="cur"></i><span class="num"></span></div>`;function us(e,t=!1){return j`<div class="mk">${e===`boss`?j`<b class="tb boss">${os}</b>`:e===`tinh_nhue`?j`<b class="tb el"></b>`:``}${ls(t?`me`:``)}</div>`}function ds(e){let t=no(e.level);return j`${R(`s-exp`)}${ss(`exp`,`EXP`,e.exp,t,`${e.exp}/${t}`)}`}var ec={thuong:`q1`,hiem:`q3`,su_thi:`q4`},tc=Object.fromEntries(K.map(e=>[e.key,e.name])),J=(e,t)=>j`<em>+${e}</em> <i>${t}</i>`,nc={hp:e=>J(e,`Máu`),atk:e=>J(`${e}%`,`Tấn công`),def:e=>J(`${e}%`,`Phòng thủ`),eva:e=>J(`${e}%`,`Né tránh`),aspd:e=>J(`${e}%`,`Tốc đánh`),crit:e=>J(`${e}%`,`Chí mạng`),critDmg:e=>J(`${e}%`,`ST chí mạng`),ls:e=>J(`${e}%`,`Hút máu`),counter:e=>J(`${e}%`,`Phản đòn`),regen:e=>j`Hồi <em>${e}%</em> <i>Máu</i> mỗi 3 giây`},rc=e=>nc[G(e.id).key](M(co(e))),ic={...Object.fromEntries(f.map(e=>[e.key,e.name])),regen:`Hồi máu`},ac=(e,t)=>f.some(t=>t.key===e)?N(e,t):`${M(t)}%`,oc=[[`atk`,`Tấn công`],[`aspd`,`Tốc đánh`],[`crit`,`Chí mạng`],[`critDmg`,`ST chí mạng`],[`def`,`Phòng thủ`],[`eva`,`Né tránh`],[`counter`,`Phản đòn`],[`ls`,`Hút máu`]];function sc(e,t,n){return j`<dl class="stats num">${oc.map(([n,r])=>j`<div>${R(`s-`+n)}<dt>${r}</dt><dd class="${t[n]===e[n]?``:`up`}">${N(n,t[n])}</dd></div>`)}</dl>
    <div class="ups">${n.length?n.map(e=>{let t=G(e.id);return j`<span class="uc ${ec[e.rarity]}" role="img" aria-label="${t.name} (${tc[e.rarity]})">${R(t.icon)}</span>`}):j`<span class="none">Lên cấp để chọn nâng cấp</span>`}</div>`}var cc=A(`<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 0C11 7 13 9 20 10C13 11 11 13 10 20C9 13 7 11 0 10C7 9 9 7 10 0Z"/></svg>`);function lc(e,t,n){let r=uo(t,n);return j`<div class="dim col" role="dialog" aria-modal="true" aria-labelledby="lv-h">
    <div class="lvhead"><span class="lvglow" aria-hidden="true"></span><span class="spk">${cc}${cc}</span><div class="banner gold" id="lv-h">Lên cấp!</div><p class="outl">Chọn 1 nâng cấp</p></div>
    <div class="ucards">${e.map((e,i)=>{let a=G(e.id),o=uo(t,[...n,e]);return j`<button class="ucard ${ec[e.rarity]}" data-bact="pick" data-id="${i}"><span class="rar">${tc[e.rarity]}</span><span class="ic">${R(a.icon)}</span>
        <span class="ut"><b>${a.name}</b>: ${rc(e)}</span>
        <span class="ba">${ic[a.key]} ${ac(a.key,r[a.key])} → <b>${ac(a.key,o[a.key])}</b></span></button>`})}</div></div>`}function uc(e,t){return j`<div class="result" role="dialog" aria-modal="true" aria-labelledby="win-h">${q(T)}<div class="rays"></div>
    <div class="rbody">
      <div class="banner gold" id="win-h">Chiến thắng!</div>
      <p class="sub">Hoàn thành Chapter ${t.chapter}: ${b[t.chapter-1].name}</p>
      <div class="victor">${ii(e)}<span class="pedestal"></span></div>
      <div class="lbl">Nhặt được</div>
      <div class="loot"><span class="rw" title="${M(t.gold)} Vàng">${L(36)}<b class="num">x${M(t.gold)}</b></span>${t.loot.map(e=>j`<span class="cell ${P(e.rarity)}" title="${e.name}">${B(e)}</span>`)}</div>
      <div class="lbl">Thưởng hoàn thành</div>
      <div class="reward"><span class="rw">${L(36)}<b class="num">x${M(t.completion)}</b></span><span class="rw">${z(`ngau_nhien`)}<b class="num">x1</b></span></div>
      <div class="acts ${t.next?``:`one`}"><button class="b3 steel" data-bact="lobby">Về sảnh</button>${t.next&&j`<button class="b3 gold" data-bact="next">Chapter ${t.chapter+1}</button>`}</div>
    </div></div>`}function dc(e){let t=e.enemy,[n,r]=t.head,i=Math.max(e.dealt,e.taken,1),a=t.tier===`boss`?`boss`:t.tier===`tinh_nhue`?`el`:`s`;return j`<div class="dim col" role="dialog" aria-modal="true" aria-labelledby="lose-h">
    <div class="banner red" id="lose-h">Thất bại</div>
    <div class="panel lcard">
      <div class="hd"><span class="cell ${t.tier===`boss`?`q6`:t.tier===`tinh_nhue`?`q4`:`q1`}">
        <svg class="art" viewBox="${n-310} ${Math.max(0,r-30)} 620 620" aria-hidden="true"><image href="${`./`+t.src}" width="1024" height="1024"/></svg></span>
        <div><h3>${t.name}</h3>
          <div class="chips"><span class="chip ${a}">${S[t.tier].name}</span><span class="chip s">Stage ${e.stage}/${T}</span></div>
          <div class="hp"><i style="width:${e.hp/e.max*100}%"></i><span class="num">Còn ${M(e.hp)}/${M(e.max)}</span></div></div></div>
      <div class="lbl">Vì sao thua</div>
      <div class="dps num">
        <div><span>Bạn gây</span><div class="dbar"><i style="width:${e.dealt/i*100}%"></i></div><b>${M(Math.round(e.dealt))} / giây</b></div>
        <div><span>${t.tier===`boss`?`Boss`:`Kẻ thù`} gây</span><div class="dbar foe"><i style="width:${e.taken/i*100}%"></i></div><b>${M(Math.round(e.taken))} / giây</b></div>
      </div>
      <div class="tips"><span>${R(`i-tab-shop`)}Mua giáp tốt hơn ở Cửa hàng</span></div>
      <p class="keep">Vẫn giữ ${L(16)}<b class="num">+${M(e.gold)}</b> Vàng đã nhận.</p>
    </div>
    <div class="acts"><button class="b3 steel" data-bact="lobby">Về sảnh</button><button class="b3 gold" data-bact="retry">Thử lại</button></div></div>`}var Y=e=>r.find(t=>t.id===e)?.name,el={x:830,y:270,a:90};function tl(e,t,n){let r=e.equipped[t.id],i=n.sel&&(r===n.sel||!g(e,n.sel)&&h(e,n.sel)?.slot===t.id)?`sel`:``,a=j`<small aria-hidden="true">${t.name}</small>`;if(!r)return j`<div class="sl"><span class="slot empty ${i}" role="img" aria-label="${t.name}: trống">${I(ri[t.id])}</span>${a}</div>`;let o=h(e,r);return j`<div class="sl">
    <button class="slot ${P(o.rarity)} ${i}" data-act="sel" data-id="${r}" aria-label="${t.name}: ${o.name}, ${F(o.rarity)}">
      ${B(o)}${V(o)}</button>${a}</div>`}var nl=[`hp`,`atk`,`def`],rl=A(`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>`);function il(e){let t=f.filter(e=>nl.includes(e.key)).map(t=>({...t,v:function(e){let[t,n]=e>=1e6?[1e6,`M`]:e>=1e3?[1e3,`k`]:[0,``];return t?`${dr.format(e>=100*t?Math.floor(e/t):Math.floor(e/(t/10))/10)}${n}`:M(e)}(e[t.key])})),n=t.reduce((e,t)=>e+t.v.length,0);return j`<button class="plate num ${n>13?`xs`:n>9?`s`:n>6?`m`:``}" data-act="pick" data-id="stats"
    aria-label="${t.map(t=>`${t.name} ${N(t.key,e[t.key])}`).join(`, `)}. Xem chi tiết chỉ số">
    ${t.map(e=>j`<span>${R(`s-`+e.key)}<b>${e.v}</b></span>`)}${rl}</button>`}var al=e=>Array.from({length:Math.max(10,Math.ceil(e/5)*5)-e},()=>j`<span class="cell empty"></span>`),ol=(e,t,n,r=``)=>j`
  <div class="modal">
    <button class="scrim" data-act="close" aria-label="Đóng"></button>
    <div class="pop ${e}" role="dialog" aria-modal="true" aria-label="${t}">
      <button class="x" data-act="close" aria-label="Đóng">${I(`x`)}</button>
      ${n}
    </div>
    ${r&&j`<p class="tapclose" aria-hidden="true">${r}</p>`}
  </div>`,sl=(e,t,n,r)=>j`
  <div class="hd"><span class="cell ${e}">${t}</span><div><h3>${n}</h3><div class="chips">${r}</div></div></div>`;function cl(e,t,n){let r=n>t?`up`:`dn`;return j`<span class="cv"><span class="o">${N(e,t)}</span><span class="a">→</span><b class="${r}">${N(e,n)}</b><small class="${r}">(${n>t?`+`:`−`}${N(e,Math.abs(n-t))})</small></span>`}function ll(e,t){let n={...e,gear:[...e.gear,{uid:-1,id:t.id,tier:t.tier}]},r=_(e),i=_(n,{...e.equipped,[t.slot]:-1});return f.filter(e=>Math.abs(i[e.key]-r[e.key])>1e-9).map(e=>j`<div>${R(`s-`+e.key)}<dt>${e.name}</dt><dd>${cl(e.key,r[e.key],i[e.key])}</dd></div>`)}var ul=j`<p class="pnote">Chỉ số không đổi.</p>`,dl=e=>j`
  <span class="chip q">${F(e.rarity)}</span><span class="chip s">${Y(e.slot)}</span>`,eu=(e,t)=>j`
  <div class="acts">
    <button class="b3 green" data-act="equip" data-id="${t}">Mặc</button>
    <button class="b3 gold num" data-act="sell" data-id="${t}">${L(18)}Bán ${M(at(e))}</button>
  </div>`;function tu(e,t,n,r,i=!1){let a=P(t.rarity),o=!n&&e.equipped[t.slot]?h(e,e.equipped[t.slot]):null,s=o?`so với ${o.name} đang mặc`:``,c=Object.entries(t.stats??{}).map(([e,t])=>j`<div>${R(`s-`+e)}<dt>${f.find(t=>t.key===e)?.name}</dt><dd class="up">${ni(e,t)}</dd></div>`),l=(e,t,n)=>j`
    <section class="isec num"><h4>${e}${t&&j`<small>${t}</small>`}</h4>${n.length?j`<dl>${n}</dl>`:ul}</section>`;return ol(`${a} gp`,t.name,j`
    <div class="banner">${F(t.rarity)}</div>
    ${sl(a,j`${B(t)}${V(t)}`,t.name,j`<span class="chip s">${Y(t.slot)}</span>${n&&j`<span class="chip n">Đang mặc</span>`}`)}
    ${n||i?l(`Chỉ số`,``,c):l(`Chỉ số`,s,ll(e,t))}
    ${i&&l(`Nếu mặc vào`,s||`Ô ${Y(t.slot)} đang trống`,ll(e,t))}
    ${r}`,`Chạm ra ngoài để đóng`)}function nu(e,t,n,r=0){let i=h(e,n),a=P(i.rarity),o=ll(e,i),s=e.equipped[i.slot]?h(e,e.equipped[i.slot]):null;return ol(a,i.name,j`
    <div class="rv">
      <div class="rv-t">${z(t)}Mở Rương ${t===`ngau_nhien`?`Ngẫu Nhiên`:F(t)}</div>
      <div class="rv-art"><span class="cell ${a}">${B(i)}</span></div>
      <h3>${i.name}</h3>
      <div class="chips">${dl(i)}<span class="chip n">Mới</span></div>
      ${i.stats&&j`<div class="rv-fx">${Object.entries(i.stats).map(([e,t])=>j`<span>${R(`s-`+e)}<b class="num">${ni(e,t)}</b>${f.find(t=>t.key===e)?.name}</span>`)}</div>`}
      <p class="pnote">${r?`Hoàn thành Chapter ${r}: rương đã tự mở, món đã cất vào Trang bị.`:`Đã cất vào Trang bị.`}</p>
    </div>
    <div class="vs">${s?j`<span class="cell ${P(s.rarity)}">${B(s)}</span>So với ${s.name} đang mặc`:`Ô ${Y(i.slot)} đang trống`}</div>
    ${o.length?j`<dl class="cmp num">${o}</dl>`:ul}
    ${eu(i,n)}`)}var ru=e=>j`
  <div class="dim col" role="dialog" aria-modal="true" aria-labelledby="st-h"><div class="panel mpop stp">
    <div class="banner gold" id="st-h">Chỉ số</div>
    <button class="mtop mx" data-act="close" aria-label="Đóng">${I(`x`)}</button>
    <dl class="smain num">${f.filter(e=>nl.includes(e.key)).map(t=>j`<div class="k-${t.key}">${R(`s-`+t.key)}<dt>${t.name}</dt><dd>${N(t.key,e[t.key])}</dd></div>`)}</dl>
    <dl class="srest num">${f.filter(e=>!nl.includes(e.key)).map(t=>j`<div>${R(`s-`+t.key)}<dt>${t.name}</dt><dd>${N(t.key,e[t.key])}</dd></div>`)}</dl>
  </div><button class="scrim" data-act="close" aria-label="Đóng"></button></div>`,iu=A(`<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 2.5 L17.5 10.5 H13 V17.5 H7 V10.5 H2.5 Z" fill="#fff" stroke="#161616" stroke-width="2.2" stroke-linejoin="round"/></svg>`),au=(e,t)=>t.map(({uid:t,item:n})=>{let r=ne(e,t);return j`<button class="cell ${P(n.rarity)} ${r&&`up`}" data-act="sel" data-id="${t}"
    aria-label="${n.name}, ${F(n.rarity)}${r?`, mạnh hơn món đang mặc`:``}">${B(n)}${V(n)}${r&&j`<span class="upb">${iu}</span>`}</button>`}),ou=e=>j`<span class="fx">${e.map(([e,t])=>j`<span>${R(e)}${t}</span>`)}</span>`,su=r.map(e=>({slot:e,items:ot.filter(t=>t.slot===e.id).sort((e,n)=>t.indexOf(e.rarity)-t.indexOf(n.rarity))})).filter(e=>e.items.length),cu=(e,t,n)=>j`
  <section class="spart" aria-labelledby="${e}"><h2 class="shd outl" id="${e}">${t}</h2>${n}</section>`,lu=(e,t)=>`${M(e)} Vàng${t?`. ${t}`:``}`;function uu(e,t,n){let r=st[t],i=w(e,r.price),a=`Rương ${F(t)}`;return j`
    <article class="ck ${n?`big`:`sm`} ${P(t)}">
      <div class="ck-art">${z(t)}</div>
      <h3 class="ck-nm outl">${a}</h3>
      <p class="ck-desc">Mở ra 1 món trang bị</p>
      <ul class="ck-odds">${Object.entries(r.weights).map(([e,t])=>j`<li class="${P(e)}"><b>${F(e)}</b><span class="num">${t}%</span></li>`)}</ul>
      <button class="ck-buy ${i&&`off`}" data-act="buy-chest" data-id="${t}" aria-disabled="${i?`true`:`false`}"
        aria-label="Mở ${a}, ${lu(r.price,i)}"><small>Mở</small><span class="num">${L(20)}${M(r.price)}</span></button>
    </article>`}function du(e,t){let n=t.buy,r=w(e,n);return j`
    <div class="gt ${P(t.rarity)}">
      <button class="gt-see" data-act="view-item" data-id="${t.id}" aria-label="Xem chi tiết ${t.name}"></button>
      <span class="gt-q">${F(t.rarity)}</span>
      <span class="gt-nm outl">${t.name}</span>
      ${B(t)}
      ${ou(Object.entries(t.stats??{}).map(([e,t])=>[`s-${e}`,ni(e,t)]))}
      <button class="gt-buy num ${r&&`off`}" data-act="buy-item" data-id="${t.id}" aria-disabled="${r?`true`:`false`}"
        aria-label="Mua ${t.name}, ${lu(n,r)}">${L(18)}${M(n)}</button>
    </div>`}var ed=(e,t,n,r,i)=>j`
  <button class="gchip" data-act="gear-filter" data-id="${e}" aria-pressed="${i?`true`:`false`}">${t}${n}<span class="n">${r}</span></button>`,td=e=>j`<span class="lt ${e}"><svg class="lantern"><use href="#i-lantern"/></svg></span>`,nd=j`<div class="eave" aria-hidden="true"><i class="tiles"></i><i class="beam"></i>${td(`l`)}${td(`r`)}</div>`,rd=A(`<svg class="fbg" viewBox="0 0 393 290" preserveAspectRatio="xMinYMax slice" aria-hidden="true">
  <rect width="393" height="290" fill="#3a2b27"/>
  <g stroke="#2a1d1a" stroke-width="3" fill="none">
    ${[26,52,78,104,130,156,182,208].map(e=>`<path d="M0 ${e} H393"/>`).join(``)}
    ${[0,1,2,3,4,5,6,7].map(e=>[0,1,2,3,4,5,6,7,8].map(t=>`<path d="M${t*52+(e%2?26:0)} ${e*26} V${e*26+26}"/>`).join(``)).join(``)}
  </g>
  <rect y="214" width="393" height="76" fill="#4d382a"/><path d="M0 214 H393" stroke="#161616" stroke-width="3"/>
  <g stroke="#3a2a1f" stroke-width="2.5">${[238,262].map(e=>`<path d="M0 ${e} H393"/>`).join(``)}${[60,170,280,350].map(e=>`<path d="M${e} 214 V290"/>`).join(``)}</g>
  <circle cx="322" cy="176" r="96" fill="#ff8a3a" opacity=".13"/>
  <path d="M262 0 H384 L372 64 H274 Z" fill="#4e5562" stroke="#161616" stroke-width="3" stroke-linejoin="round"/>
  <rect x="252" y="64" width="141" height="150" fill="#5d6574" stroke="#161616" stroke-width="3"/>
  <g stroke="#4a515e" stroke-width="2.5">${[94,124,154,184].map(e=>`<path d="M252 ${e} H393"/>`).join(``)}</g>
  <path d="M282 214 V170 Q282 136 322 136 Q362 136 362 170 V214 Z" fill="#2a1712" stroke="#161616" stroke-width="3"/>
  <path d="M292 214 Q290 188 304 178 Q304 192 312 196 Q312 174 326 162 Q328 182 338 188 Q342 176 350 172 Q356 196 352 214 Z" fill="#f08a3a"/>
  <path d="M306 214 Q306 200 316 194 Q318 204 326 206 Q328 192 336 186 Q342 202 338 214 Z" fill="#ffd36a"/>
  <g stroke="#161616" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round">
    <path d="M232 20 L232 68" stroke-width="6"/><path d="M232 20 L232 68" stroke="#a87650" stroke-width="2.6"/><rect x="222" y="12" width="20" height="12" rx="2" fill="#9aa6b6"/>
  </g>
  <g fill="#ffb347"><circle cx="270" cy="118" r="2.2"/><circle cx="296" cy="104" r="1.6"/><circle cx="246" cy="146" r="1.8"/></g>
  <ellipse cx="115" cy="252" rx="64" ry="8" fill="#000" opacity=".28"/>
  <path d="M62 190 H168 V246 Q115 256 62 246 Z" fill="#8a5a3a" stroke="#161616" stroke-width="3.2" stroke-linejoin="round"/>
  <ellipse cx="115" cy="190" rx="53" ry="8" fill="#b07a48" stroke="#161616" stroke-width="3.2"/>
  <ellipse cx="115" cy="190" rx="28" ry="4" fill="none" stroke="#8a5a3a" stroke-width="2"/>
  <path d="M40 116 H170 Q184 116 184 128 H160 Q148 134 144 152 L154 172 H76 L86 152 Q82 134 64 130 Q46 127 40 116 Z" fill="#5b6575" stroke="#161616" stroke-width="3.4" stroke-linejoin="round"/>
  <path d="M70 172 H160 V186 H70 Z" fill="#4a5362" stroke="#161616" stroke-width="3.2" stroke-linejoin="round"/>
  <path d="M50 120 H168" stroke="#8b96a8" stroke-width="3" stroke-linecap="round"/>
</svg>`),id=A(`<svg class="anv" viewBox="0 0 48 48" aria-hidden="true"><path d="M4 14 H36 Q44 14 44 20 H34 Q30 26 30 30 H36 V36 H12 V30 H18 Q18 24 12 22 Q6 20 4 14 Z" fill="#8a9ab0"/></svg>`),ad=A(`<svg class="plus" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4 V20 M4 12 H20" stroke="currentColor" stroke-width="4.5" stroke-linecap="round"/></svg>`),od=A(`<svg viewBox="0 0 30 30" aria-hidden="true"><path d="M15 2 L27 15 H20 V28 H10 V15 H3 Z" fill="#4fdc6e" stroke="#161616" stroke-width="2.6" stroke-linejoin="round"/></svg>`),sd=(e,t)=>Object.entries(t.stats??{}).map(([t,n])=>j`<span>${R(`s-`+t)}${cl(t,e.stats?.[t]??0,n)}</span>`);function cd(e,t){let n=h(e,t),i=P(n.rarity),a=g(e,t);return ol(`${i} fz`,n.name,j`
    <div class="rv">
      <div class="rv-t">${R(`i-hammer`)}Rèn thành công</div>
      <div class="rv-art"><span class="cell ${i}">${B(n)}${V(n)}</span></div>
      <h3>${n.name}</h3>
      <div class="chips"><span class="chip q">${F(n.rarity)}</span><span class="chip s">${r.find(e=>e.id===n.slot)?.name}</span>
        ${a&&j`<span class="chip n">Đang mặc</span>`}</div>
      <div class="rv-fx">${sd(te(n.id,(n.tier??1)-1),n)}</div>
      <p class="pnote">${a?`Món mới đã mặc vào thay món cũ.`:`Đã cất vào Trang bị.`}</p>
    </div>`,`Chạm ra ngoài để đóng`)}var ld=`modulepreload`,ud=function(e,t){return new URL(e,t).href},dd={},ef={},tf=function(e){return e.pathname.endsWith(`.css`)},nf=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},rf=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=ud(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=tf(i);return nf(dd,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?ef[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:ld,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete ef[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(ef[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})};document.body.insertAdjacentHTML(`afterbegin`,`<!-- Bộ icon dùng chung (sprite): mỗi icon là một <symbol>, chỗ dùng gọi <svg><use href="#id"/></svg> (ui/parts.js: icon, pic, coin, chest; thanh tab trong index.html).
     app.js import file này dạng chuỗi (?raw) và chèn vào đầu <body> lúc khởi động: symbol nằm sẵn trong trang nên nhận màu từ CSS (currentColor)
     và không phải tải lại khi dựng lại màn (iPhone tải lại ảnh thì hình nháy). Đường dẫn ảnh bên trong viết tương đối theo trang (không có / đầu). -->
<svg xmlns="http://www.w3.org/2000/svg" width="0" height="0" style="position:absolute" aria-hidden="true">
  <defs>
    <!-- Biểu tượng nét (lấy từ mock sảnh): nét theo màu chữ (style.css: .i) -->
    <symbol id="i-sword" viewBox="0 0 24 24"><path d="M19.5 4.5 L19 8.5 L9.5 18 L6 14.5 L15.5 5 Z"/><path d="M4.5 13 L11 19.5"/><path d="M7 17 L3.5 20.5"/></symbol>
    <symbol id="i-robe" viewBox="0 0 24 24"><path d="M8.5 3.5 L12 6 L15.5 3.5 L20.5 7.5 L18 11 L16.5 10 V20.5 H7.5 V10 L6 11 L3.5 7.5 Z"/><path d="M9 4 L12 10 L15 4"/><path d="M12 10 V20.5"/></symbol>
    <symbol id="i-hat" viewBox="0 0 24 24"><path d="M3 15.5 Q12 19.5 21 15.5"/><path d="M7 15 Q7 8 12 8 Q17 8 17 15"/><path d="M12 8 V5.5"/><circle cx="12" cy="4.5" r="1"/></symbol>
    <symbol id="i-boot" viewBox="0 0 24 24"><path d="M8 3.5 H13 V12.5 L18.5 14.5 Q21 15.5 20.5 19.5 H7 Z"/><path d="M7 16.5 H20.5"/></symbol>
    <symbol id="i-necklace" viewBox="0 0 24 24"><path d="M5 3.5 Q5.5 11.5 12 13.5 Q18.5 11.5 19 3.5"/><path d="M12 13.5 L9.8 16.8 L12 20.5 L14.2 16.8 Z"/></symbol>
    <symbol id="i-ring" viewBox="0 0 24 24"><circle cx="12" cy="14.5" r="6"/><path d="M9.5 8.5 L12 4.5 L14.5 8.5"/></symbol>
    <symbol id="i-bracelet" viewBox="0 0 24 24"><ellipse cx="12" cy="12" rx="8.5" ry="5.5"/><ellipse cx="12" cy="12" rx="5.5" ry="3"/></symbol>
    <symbol id="i-jade" viewBox="0 0 24 24"><circle cx="12" cy="13" r="6.5"/><circle cx="12" cy="13" r="2"/><path d="M12 2.5 V6.5"/><path d="M12 19.5 V22"/></symbol>
    <symbol id="i-check" viewBox="0 0 24 24"><path d="M5 12.5 L10 17 L19 7.5"/></symbol>
    <symbol id="i-x" viewBox="0 0 24 24"><path d="M6 6 L18 18 M18 6 L6 18"/></symbol>
    <!-- Hình màu kiểu chibi (viền đen dày), theo specs/mockup/pham_nhan_tu_tien_mock_icon.html -->
    <!-- Vàng: đồng xu vàng lỗ vuông (mặt trên + vành dưới cho có độ dày) -->
    <symbol id="i-gold" viewBox="0 0 64 64">
      <g stroke="#161616" stroke-width="3.4">
        <circle cx="32" cy="35" r="26" fill="#b9791d"/>
        <circle cx="32" cy="30" r="26" fill="#f5c142"/>
      </g>
      <circle cx="32" cy="30" r="18.5" fill="none" stroke="#c98a1c" stroke-width="2.5"/>
      <rect x="25.5" y="23.5" width="13" height="13" rx="1.5" fill="#9a6214" stroke="#161616" stroke-width="2.6"/>
      <path d="M13.5 25 A19 19 0 0 1 24 12.5" fill="none" stroke="#fff3c4" stroke-width="3.5" stroke-linecap="round"/>
    </symbol>
    <!-- Túi Vàng: túi vải buộc dây vàng, đồng xu ở giữa (thanh trên) -->
    <symbol id="i-pouch" viewBox="0 0 64 64">
      <g stroke="#161616" stroke-width="3.2" stroke-linejoin="round">
        <path d="M20 8 C24 12 27 10 32 12 C37 10 40 12 44 8 L42 21 L22 21 Z" fill="#a8743f"/>
        <path d="M22 21 C8 31 7 47 14 53 C19 58 45 58 50 53 C57 47 56 31 42 21 Z" fill="#c08a52"/>
        <rect x="19" y="18" width="26" height="6.5" rx="3.2" fill="#e0b04a"/>
        <circle cx="32" cy="41" r="9.5" fill="#f5c142"/>
      </g>
      <rect x="28.5" y="37.5" width="7" height="7" rx="1" fill="#9a6214" stroke="#161616" stroke-width="2"/>
      <path d="M15.5 39 C15.5 34 18.5 30 22.5 27" fill="none" stroke="#dcae7c" stroke-width="3" stroke-linecap="round"/>
    </symbol>
    <!-- Đèn lồng đỏ treo dưới xà gỗ (trang trí đầu màn Cửa hàng) -->
    <symbol id="i-lantern" viewBox="0 0 40 66">
      <path d="M20 0V10" stroke="#161616" stroke-width="2"/>
      <rect x="12" y="9" width="16" height="6" rx="1.5" fill="#e2ac3f" stroke="#161616" stroke-width="2"/>
      <ellipse cx="20" cy="29" rx="17" ry="15" fill="#d8473a" stroke="#161616" stroke-width="2.5"/>
      <path d="M20 14.5v29M11.5 16.8c-4.5 7.5-4.5 16.9 0 24.4M28.5 16.8c4.5 7.5 4.5 16.9 0 24.4" stroke="#8e2a22" stroke-width="2" fill="none"/>
      <ellipse cx="13.5" cy="24" rx="3" ry="5.5" fill="#ff9a84" opacity=".75"/>
      <rect x="12" y="42" width="16" height="6" rx="1.5" fill="#e2ac3f" stroke="#161616" stroke-width="2"/>
      <path d="M17 48v15M20 48v17M23 48v15" stroke="#e2ac3f" stroke-width="2" stroke-linecap="round"/>
    </symbol>
    <!-- Rương gỗ: đai lấy màu chữ (currentColor) = màu phẩm chất -->
    <symbol id="i-chest" viewBox="0 0 64 64">
      <g stroke="#161616" stroke-width="3" stroke-linejoin="round">
        <path d="M7 31 V22 Q7 11 19 11 H45 Q57 11 57 22 V31 Z" fill="#c27e47"/>
        <rect x="7" y="31" width="50" height="24" rx="3" fill="#a8693a"/>
      </g>
      <rect x="8.5" y="46" width="47" height="7.5" fill="#8a5330"/>
      <path d="M14 13.5 Q16 12.5 18 12.5 H46" stroke="#dc9a62" stroke-width="2.4" fill="none" stroke-linecap="round"/>
      <g stroke="#161616" stroke-width="2.6" stroke-linejoin="round" fill="currentColor">
        <path d="M15 12 H22 V55 H15 Z"/>
        <path d="M42 12 H49 V55 H42 Z"/>
        <rect x="5.5" y="28" width="53" height="6" rx="2"/>
        <rect x="26" y="25" width="12" height="15" rx="2.5" fill="#e7b85c"/>
      </g>
      <path d="M32 30 v4.5" stroke="#161616" stroke-width="2.6" stroke-linecap="round"/>
      <circle cx="32" cy="30" r="2" fill="#161616"/>
    </symbol>
    <!-- Rương Ngẫu Nhiên (thưởng hoàn thành Chapter): sơn son, đai vàng, dán bùa -->
    <symbol id="i-chest-rand" viewBox="0 0 64 64">
      <g stroke="#161616" stroke-width="3" stroke-linejoin="round">
        <path d="M7 31 V22 Q7 11 19 11 H45 Q57 11 57 22 V31 Z" fill="#cf5446"/>
        <rect x="7" y="31" width="50" height="24" rx="3" fill="#b8433a"/>
      </g>
      <rect x="8.5" y="46" width="47" height="7.5" fill="#963229"/>
      <path d="M14 13.5 Q16 12.5 18 12.5 H46" stroke="#e57a6c" stroke-width="2.4" fill="none" stroke-linecap="round"/>
      <g stroke="#161616" stroke-width="2.6" stroke-linejoin="round" fill="#e7b85c">
        <path d="M15 12 H22 V55 H15 Z"/>
        <path d="M42 12 H49 V55 H42 Z"/>
        <rect x="5.5" y="28" width="53" height="6" rx="2"/>
      </g>
      <g transform="rotate(-8 32 32)">
        <path d="M27 18 H37 V47 L34.5 45 L32 47 L29.5 45 L27 47 Z" fill="#f3dc8a" stroke="#161616" stroke-width="2.4" stroke-linejoin="round"/>
        <path d="M32 22 v3 M29.5 27 h5 M32 27 q-3 4 0 6 q3 2 0 6 M30 41 h4" stroke="#c4473f" stroke-width="1.8" fill="none" stroke-linecap="round"/>
      </g>
    </symbol>
    <!-- Thanh dưới: Cửa hàng = quầy hàng mái cong -->
    <symbol id="i-tab-shop" viewBox="0 0 64 64">
      <path d="M12 26 V52 M52 26 V52" stroke="#161616" stroke-width="7" stroke-linecap="round"/>
      <path d="M12 26 V52 M52 26 V52" stroke="#c4473f" stroke-width="3.4" stroke-linecap="round"/>
      <path d="M8 22 H56 V30 Q53 34 50 30 Q47 34 44 30 Q41 34 38 30 Q35 34 32 30 Q29 34 26 30 Q23 34 20 30 Q17 34 14 30 Q11 34 8 30 Z" fill="#f1e6cf"/>
      <path d="M14 22 V31.5 M26 22 V31.5 M38 22 V31.5 M50 22 V31.5" stroke="#c4473f" stroke-width="5"/>
      <path d="M8 22 H56 V30 Q53 34 50 30 Q47 34 44 30 Q41 34 38 30 Q35 34 32 30 Q29 34 26 30 Q23 34 20 30 Q17 34 14 30 Q11 34 8 30 Z" fill="none" stroke="#161616" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M2 21 Q8 20 12 12 H52 Q56 20 62 21 L58 24 H6 Z" fill="#3f6f7c" stroke="#161616" stroke-width="3" stroke-linejoin="round"/>
      <path d="M14 15 H50" stroke="#5f93a0" stroke-width="2.4" stroke-linecap="round"/>
      <rect x="22" y="7" width="20" height="5" rx="1.5" fill="#2c5260" stroke="#161616" stroke-width="2.6"/>
      <use href="#i-gold" x="17" y="31" width="19.2" height="19.2"/>
      <g stroke="#161616" stroke-width="2.4" stroke-linejoin="round" fill="#e7b85c">
        <circle cx="42" cy="43" r="5"/>
        <circle cx="42" cy="36" r="3"/>
      </g>
      <path d="M42 33 v-2" stroke="#8a5a3a" stroke-width="2.4" stroke-linecap="round"/>
      <rect x="5" y="47" width="54" height="11" rx="2" fill="#b0723f" stroke="#161616" stroke-width="3" stroke-linejoin="round"/>
      <path d="M8 51 H56" stroke="#cf9058" stroke-width="2.2" stroke-linecap="round"/>
    </symbol>
    <!-- Thanh dưới: Chapter = bản đồ cuộn, đường đi tới lá cờ -->
    <symbol id="i-tab-map" viewBox="0 0 64 64">
      <path d="M12 13 H52 V51 H12 Z" fill="#efdcaa"/>
      <path d="M12 44 H52 V51 H12 Z" fill="#dcc185"/>
      <path d="M15 38 L23 26 L28 32 L34 22 L43 36" fill="#7fae6b" stroke="#161616" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M34 22 L31 27 M34 22 L36 26" stroke="#f4f4f4" stroke-width="2" stroke-linecap="round"/>
      <path d="M17 47 Q26 47 28 41 Q30 36 38 37 Q44 38 44 31" stroke="#c4473f" stroke-width="2.4" fill="none" stroke-dasharray="3 3" stroke-linecap="round"/>
      <path d="M44 31 V17" stroke="#161616" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M44 17 L52 20 L44 23 Z" fill="#c4473f" stroke="#161616" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M12 13 H52 V51 H12 Z" fill="none" stroke="#161616" stroke-width="3" stroke-linejoin="round"/>
      <g stroke="#161616" stroke-width="3" stroke-linejoin="round" fill="#8a5a3a">
        <rect x="5" y="8" width="9" height="48" rx="4.5"/>
        <rect x="50" y="8" width="9" height="48" rx="4.5"/>
      </g>
      <path d="M8 13 V50 M53 13 V50" stroke="#a87650" stroke-width="2" stroke-linecap="round"/>
    </symbol>
    <!-- Thanh dưới: Trang bị = mũ trụ: vòm thép, khung vàng quanh mặt, tấm che mặt 3 khe dọc, vành vàng dưới loe hai bên -->
    <symbol id="i-tab-char" viewBox="0 0 64 64">
      <g stroke="#161616" stroke-linejoin="round" stroke-linecap="round">
        <path d="M32 4 C43 6 52.5 14 52.5 30 V46 H11.5 V30 C11.5 14 21 6 32 4 Z" fill="#aeb9c7" stroke-width="3.2"/>
        <path d="M32 4 V18" stroke="#8e9aab" stroke-width="2.4"/>
        <path d="M18 24 Q19.5 14 28.5 9.2" stroke="#e3e9ef" stroke-width="2.8" fill="none"/>
        <path d="M47.5 24 Q48 29 48.5 35" stroke="#8e9aab" stroke-width="2.2" fill="none"/>
        <path d="M9 44 Q20 40.5 32 40.5 Q44 40.5 55 44 L57.5 52 Q52 55.5 46 53 Q39.5 50 32 50 Q24.5 50 18 53 Q12 55.5 6.5 52 Z" fill="#e7b85c" stroke-width="3"/>
        <path d="M10.5 45.6 Q21 42.8 32 42.8 Q43 42.8 53.5 45.6" stroke="#fbe3a8" stroke-width="1.8" fill="none"/>
        <path d="M17.5 48 V30 Q17.5 17 32 17 Q46.5 17 46.5 30 V48 Z" fill="#e7b85c" stroke-width="3"/>
        <path d="M20.5 28.5 Q21.5 20.5 30 19.6" stroke="#fbe3a8" stroke-width="1.8" fill="none"/>
        <path d="M22.5 47 V31 Q22.5 22 32 22 Q41.5 22 41.5 31 V47 Z" fill="#9aa6b6" stroke-width="2.6"/>
        <g fill="#1d2b42" stroke-width="1.4"><rect x="25.8" y="28" width="3" height="13" rx="1.5"/><rect x="30.5" y="26.4" width="3" height="14.6" rx="1.5"/><rect x="35.2" y="28" width="3" height="13" rx="1.5"/></g>
      </g>
    </symbol>
    <!-- Nút Rèn (màn Trang bị): búa tạ thép 2 đầu bọc vàng, đai vàng giữa gắn viên kim cương đỏ, cán gỗ đỏ có khâu vàng -->
    <symbol id="i-hammer" viewBox="0 0 64 64">
      <g transform="translate(32 32) scale(.8) translate(-32 -32)"><g transform="rotate(45 32 32)" stroke="#161616" stroke-linejoin="round" stroke-linecap="round">
      <rect x="28.2" y="26" width="7.6" height="32" rx="3.8" fill="#7a2f2a" stroke-width="3.2"/>
      <path d="M30.6 33 V50" stroke="#a8463c" stroke-width="2"/>
      <rect x="26.6" y="38" width="10.8" height="5" rx="2" fill="#e7b85c" stroke-width="2.6"/>
      <rect x="26.6" y="52" width="10.8" height="6" rx="2.4" fill="#e7b85c" stroke-width="2.6"/>
      <rect x="13" y="8" width="38" height="22" rx="4" fill="#9aa6b6" stroke-width="3.2"/>
      <path d="M17 12.5 H24 M40 12.5 H47" stroke="#c9d2dd" stroke-width="2.6"/>
      <rect x="8" y="5" width="9" height="28" rx="3" fill="#e7b85c" stroke-width="3.2"/>
      <rect x="47" y="5" width="9" height="28" rx="3" fill="#e7b85c" stroke-width="3.2"/>
      <rect x="24.5" y="6.5" width="15" height="25" rx="2" fill="#c98f2e" stroke-width="3"/>
      <path d="M10.6 9 V28 M49.6 9 V28" stroke="#fbe3a8" stroke-width="2"/>
      <path d="M32 9.5 L38.5 19 L32 28.5 L25.5 19 Z" fill="#e5525a" stroke-width="2.8"/>
      <path d="M32 9.5 L38.5 19 H25.5 Z" fill="#f07a80" stroke="none"/>
      <path d="M32 9.5 L38.5 19 L32 28.5 L25.5 19 Z" fill="none" stroke-width="2.8"/>
      <path d="M29.6 14.6 L31.6 12.6" stroke="#ffd6d8" stroke-width="2"/>
      </g></g>
    </symbol>
    <!-- Nút quay lại (thanh dưới màn Rèn) -->
    <symbol id="i-back" viewBox="0 0 32 32"><path d="M14 6 L4 16 L14 26 V20 H27 V12 H14 Z" fill="#fff" stroke="#161616" stroke-width="2.6" stroke-linejoin="round"/></symbol>
    <!-- Chỉ số: s-<khoá trong STATS> (game/player.js) -->
    <symbol id="s-hp" viewBox="0 0 24 24"><path d="M12 20.8 C5 15.8 2.6 12.2 2.6 8.7 C2.6 5.7 4.9 3.5 7.5 3.5 C9.4 3.5 11 4.6 12 6.3 C13 4.6 14.6 3.5 16.5 3.5 C19.1 3.5 21.4 5.7 21.4 8.7 C21.4 12.2 19 15.8 12 20.8 Z" fill="#e5525a" stroke="#161616" stroke-width="1.7" stroke-linejoin="round"/><ellipse cx="7.6" cy="8.2" rx="1.8" ry="1.3" fill="#ffc6c9" transform="rotate(-30 7.6 8.2)"/></symbol>
    <symbol id="s-regen" viewBox="0 0 24 24"><path d="M12 20.8 C5 15.8 2.6 12.2 2.6 8.7 C2.6 5.7 4.9 3.5 7.5 3.5 C9.4 3.5 11 4.6 12 6.3 C13 4.6 14.6 3.5 16.5 3.5 C19.1 3.5 21.4 5.7 21.4 8.7 C21.4 12.2 19 15.8 12 20.8 Z" fill="#3fbf6a" stroke="#161616" stroke-width="1.7" stroke-linejoin="round"/><path d="M12 8.4 V15.2 M8.6 11.8 H15.4" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/></symbol>
    <symbol id="s-exp" viewBox="0 0 44 36"><path d="M3.6 6.2 Q3.6 3.4 6.4 3.4 H17.6 Q20.6 3.4 22 5 Q23.4 3.4 26.4 3.4 H37.6 Q40.4 3.4 40.4 6.2 V14.6 Q40.4 25.6 22 33 Q3.6 25.6 3.6 14.6 Z" fill="#a8e64a" stroke="#161616" stroke-width="2.4" stroke-linejoin="round"/><path d="M6.6 7.4 Q6.6 6.2 7.8 6.2 H17.2 Q19.6 6.2 22 8 Q24.4 6.2 26.8 6.2 H36.2 Q37.4 6.2 37.4 7.4 V14.4 Q37.4 23.4 22 29.8 Q6.6 23.4 6.6 14.4 Z" fill="#45b636"/><path d="M6.6 7.4 Q6.6 6.2 7.8 6.2 H17.2 Q19.6 6.2 22 8 Q24.4 6.2 26.8 6.2 H36.2 Q37.4 6.2 37.4 7.4 V13.4 Q22 16.8 6.6 13.4 Z" fill="#7cd64c"/><text x="22" y="19.8" text-anchor="middle" font-size="17" font-weight="800" font-family="'Baloo 2', system-ui" letter-spacing="-.4" fill="#fff" stroke="#161616" stroke-width="3.2" stroke-linejoin="round" paint-order="stroke">EXP</text></symbol>
    <symbol id="s-atk" viewBox="0 0 24 24"><path d="M17.6 3 H21 V6.4 L10.3 17.1 L6.9 13.7 Z" fill="#dfe7ef" stroke="#161616" stroke-width="1.6" stroke-linejoin="round"/><path d="M19.6 4.4 L9.4 14.6" stroke="#9aa8b8" stroke-width="1.3"/><path d="M4.6 12.2 L11.8 19.4" stroke="#161616" stroke-width="4.4" stroke-linecap="round"/><path d="M4.6 12.2 L11.8 19.4" stroke="#e7b85c" stroke-width="2" stroke-linecap="round"/><path d="M7.4 16.6 L3.6 20.4" stroke="#161616" stroke-width="4.4" stroke-linecap="round"/><path d="M7.4 16.6 L3.6 20.4" stroke="#8a5a3a" stroke-width="2" stroke-linecap="round"/></symbol>
    <symbol id="s-def" viewBox="0 0 24 24"><path d="M12 2.6 L20.2 5.6 V11.4 C20.2 16.4 16.7 19.8 12 21.4 C7.3 19.8 3.8 16.4 3.8 11.4 V5.6 Z" fill="#5b9bf0" stroke="#161616" stroke-width="1.7" stroke-linejoin="round"/><path d="M12 5 V19 M6.2 10.5 H17.8" stroke="#bcd8fb" stroke-width="1.8"/></symbol>
    <symbol id="s-aspd" viewBox="0 0 24 24"><path d="M13.8 2.4 L4.8 13.6 H11 L9.4 21.6 L19.2 9.6 H13 Z" fill="#f6d04a" stroke="#161616" stroke-width="1.7" stroke-linejoin="round"/></symbol>
    <symbol id="s-crit" viewBox="0 0 24 24"><path d="M12 1.8 L14.3 9.7 L22.2 12 L14.3 14.3 L12 22.2 L9.7 14.3 L1.8 12 L9.7 9.7 Z" fill="#ffb347" stroke="#161616" stroke-width="1.6" stroke-linejoin="round"/><circle cx="12" cy="12" r="2" fill="#fff3d6"/></symbol>
    <symbol id="s-critDmg" viewBox="0 0 24 24"><path d="M12 1.6 L14 8 L19.6 4.4 L16 10 L22.4 12 L16 14 L19.6 19.6 L14 16 L12 22.4 L10 16 L4.4 19.6 L8 14 L1.6 12 L8 10 L4.4 4.4 L10 8 Z" fill="#ef6a4a" stroke="#161616" stroke-width="1.5" stroke-linejoin="round"/><circle cx="12" cy="12" r="3" fill="#ffd37a"/></symbol>
    <symbol id="s-eva" viewBox="0 0 24 24"><path d="M20 3.2 C19.6 11.2 15 16.6 7.2 17.6 C7.4 10.4 12.2 4.8 20 3.2 Z" fill="#8fe3d4" stroke="#161616" stroke-width="1.6" stroke-linejoin="round"/><path d="M18 5.6 L5.4 18.6 L3.6 20.8" stroke="#161616" stroke-width="1.7" fill="none" stroke-linecap="round"/><path d="M15.4 9.6 L11.2 9.2 M13 12.6 L9.2 12.4" stroke="#3f9e8e" stroke-width="1.3" stroke-linecap="round"/></symbol>
    <symbol id="s-counter" viewBox="0 0 24 24"><path d="M17.6 3 H21 V6.4 L10.3 17.1 L6.9 13.7 Z" fill="#dfe7ef" stroke="#161616" stroke-width="1.6" stroke-linejoin="round"/><path d="M19.6 4.4 L9.4 14.6" stroke="#9aa8b8" stroke-width="1.3"/><path d="M8.8 8 L14.6 10.1 V14.4 C14.6 18 12.2 20.2 8.8 21.6 C5.4 20.2 3 18 3 14.4 V10.1 Z" fill="#a57cf0" stroke="#161616" stroke-width="1.6" stroke-linejoin="round"/><path d="M8.8 10.2 V19.4" stroke="#d9c7ff" stroke-width="1.7"/></symbol>
    <symbol id="s-ls" viewBox="0 0 24 24"><path d="M12 2.4 C12 2.4 4.8 10.6 4.8 15.2 A7.2 7.2 0 0 0 19.2 15.2 C19.2 10.6 12 2.4 12 2.4 Z" fill="#c0303a" stroke="#161616" stroke-width="1.7" stroke-linejoin="round"/><path d="M9.6 13.4 C9.6 12.2 11.2 11.8 12 13 C12.8 11.8 14.4 12.2 14.4 13.4 C14.4 14.8 12 16.4 12 16.4 C12 16.4 9.6 14.8 9.6 13.4 Z" fill="#ffc6c9"/></symbol>
  </defs>
</svg>
`),document.addEventListener(`gesturestart`,e=>e.preventDefault()),document.addEventListener(`wheel`,e=>{e.ctrlKey&&e.preventDefault()},{passive:!1}),document.addEventListener(`keydown`,e=>{(e.ctrlKey||e.metaKey)&&[`+`,`=`,`-`,`0`].includes(e.key)&&e.preventDefault()});var af=`pham-nhan-tu-tien`,X=()=>localStorage.setItem(af,JSON.stringify(Z)),Z=location.hash===`#mau`?function(){let e=p();Object.assign(e,{gold:286,gear:[],equipped:{}});for(let t of[`kiem_sac`,`hung_bi_giap`,`mu_vai`,`giay_co`,`day_chuyen_nanh_soi`,`vong_tay_go`])re(e,m(e,t));for(let t of[`lang_nha_kiem`,`doan_kiem_sat`,`doan_kiem_cu`,`y_phuc_vai_tho`])m(e,t);return e}():function(){try{let e=ee(JSON.parse(localStorage.getItem(af)??``));if(e)return e}catch{}return p()}();X();var of={data:()=>JSON.stringify(Z),restore:e=>{let t=null;try{t=ee(JSON.parse(e))}catch{}if(!t)throw Error(`Bản trên GitHub không đọc được.`);localStorage.setItem(af,e),location.replace(location.pathname+location.search)}},Q={tab:`chapter`,sel:0,pick:``,got:``,gs:``,view:``,forge:``,forged:0},$=e=>document.getElementById(e),sf={shop:[$(`scr-shop`),function(e,t){let n=Object.keys(st),r=j`
    <div class="ckwrap">${uu(e,n[n.length-1],!0)}
      <div class="ck2">${n.slice(0,-1).map(t=>uu(e,t,!1))}</div></div>`,i=j`
    <div class="gfil" role="group" aria-label="Lọc trang bị theo loại">
      ${ed(``,``,`Tất cả`,ot.length,!t.gs)}
      ${su.map(({slot:e,items:n})=>ed(e.id,I(ri[e.id]),e.name,n.length,t.gs===e.id))}
    </div>`,a=su.filter(e=>!t.gs||e.slot.id===t.gs).flatMap(e=>e.items).map(t=>du(e,t));return j`
    ${nd}
    ${cu(`h-chest`,`Rương`,r)}
    ${cu(`h-gear`,`Trang bị`,j`${i}<div class="ggrid">${a}</div>`)}
    ${t.view&&function(e,t){let n=ot.find(e=>e.id===t),r=n.buy,i=w(e,r);return tu(e,n,!1,j`<div class="acts one">
    <button class="b3 gold num ${i&&`off`}" data-act="buy-item" data-id="${n.id}" aria-disabled="${i?`true`:`false`}"
      aria-label="Mua ${n.name}, ${lu(r,i)}">${L(18)}Mua ${M(r)}</button></div>`,!0)}(e,t.view)}
    ${t.got&&nu(e,t.got.split(`:`)[0],Number(t.got.split(`:`)[1]))}`},`Cửa hàng`],chapter:[$(`scr-chapter`),function(e,t){let n=e.chapter,r=b[n-1],i=ae(n),[a,o,s]=t.got.split(`:`);return j`
    <div class="chbg">${q(1,`chbg`)}</div>
    <article class="chcur" aria-labelledby="cur-h">
      <div class="chead">
        <span class="medal" aria-hidden="true">${n}</span>
        <h2 class="ribbon" id="cur-h"><span class="sr">Chapter ${n}: </span>${r.name}</h2>
        <div class="area">${r.area}</div>
      </div>
      ${r.art&&j`<img class="chart" src="${`./`+r.art}" alt="">`}
      <div class="cbody">
        <div class="lbl">Thưởng hoàn thành</div>
        <div class="reward" aria-label="Thưởng khi hoàn thành: ${M(i)} Vàng và 1 Rương Ngẫu Nhiên">
          <span class="rw" title="${M(i)} Vàng">${L(36)}<b class="num">x${M(i)}</b></span>
          <span class="rw" title="Rương Ngẫu Nhiên">${z(`ngau_nhien`)}<b class="num">x1</b></span>
        </div>
        <button class="b3 gold start" data-act="start">Bắt đầu</button>
      </div>
    </article>
    ${t.got&&nu(e,a,Number(o),Number(s))}`},`Chapter`],char:[$(`scr-char`),function(e,n){let i=_(e),a=e=>r.findIndex(t=>t.id===e),o=au(e,e.gear.filter(t=>!g(e,t.uid)).map(t=>({uid:t.uid,item:h(e,t.uid)})).sort((e,n)=>t.indexOf(n.item.rarity)-t.indexOf(e.item.rarity)||a(e.item.slot)-a(n.item.slot))),s=e.gear.some(e=>e.uid===n.sel)?function(e,t){let n=h(e,t),i=g(e,t);return tu(e,n,i,i?r.find(e=>e.id===n.slot)?.required?j`<p class="pnote">Vũ khí luôn phải có: mặc món khác để thay.</p>`:j`<div class="acts one"><button class="b3 steel" data-act="unequip" data-id="${n.slot}">Tháo</button></div>`:eu(n,t))}(e,n.sel):n.pick===`stats`?ru(i):``;return j`
    <div class="cscene">${q(2,`nvbg`)}
      <div class="slots l" aria-label="Ô trang bị bên trái">${r.slice(0,r.length/2).map(t=>tl(e,t,n))}</div>
      <section class="hero" aria-label="Nhân vật">${ii(e,el)}<span class="shadow"></span></section>
      <div class="slots r" aria-label="Ô trang bị bên phải">${r.slice(r.length/2).map(t=>tl(e,t,n))}</div>
      ${il(i)}
    </div>
    <div class="fstrip"><button class="b3 gold" data-act="tab" data-id="forge">${R(`i-hammer`)}Rèn</button></div>
    <section class="bag" aria-label="Trang bị chưa mặc">
      <div class="bagbox"><div class="grid5">${o}${al(o.length)}</div></div>
    </section>
    ${s}`},`Trang bị`],forge:[$(`scr-forge`),function(e,t){let n=E(e),r=n.find(e=>e.key===t.forge&&!e.why),i=r&&te(r.item.id,(r.item.tier??0)+1),a=(e,t)=>r?j`<span class="slot ${e} ${P(r.item.rarity)}">${B(r.item)}${V(r.item)}</span>`:j`<span class="slot ${e} empty">${t}</span>`,o=r&&i?j`<div class="finfo"><small>Kết quả</small><span class="cell ${P(i.rarity)}">${B(i)}${V(i)}</span>
        <b>${i.name}</b><div class="fst num">${sd(r.item,i)}</div></div>`:j`<div class="finfo"><b>Chọn trang bị để rèn</b><small>Cần 3 món cùng tên, cùng bậc</small></div>`,s=n.map(e=>j`<button class="cell ${P(e.item.rarity)} ${e.why&&`few`} ${e===r&&`picked`}" data-act="forge-pick" data-id="${e.key}"
      aria-label="${e.item.name}, ${e.uids.length} món${e.worn?`, có món đang mặc`:``}${e.why?`: ${e.why}`:``}">
      ${B(e.item)}${V(e.item)}<i class="cnt num">×${e.uids.length}</i>${e.worn&&j`<i class="worn">Đang mặc</i>`}</button>`);return j`
    <div class="fscene">${rd}
      <div class="fslots">
        ${a(`main`,id)}<span class="farr a1">${od}</span><span class="farr a2">${od}</span>${a(`m1`,ad)}${a(`m2`,ad)}
      </div>
      ${o}
    </div>
    <div class="fbar">
      <button class="b3 steel" data-act="forge-auto">Tự động</button>
      <button class="b3 gold num" data-act="forge" data-id="${r?.key??``}" ${r?``:`disabled`}>Rèn${r&&j`${L(20)}${M(an(r.item))}`}</button>
    </div>
    <section class="bag" aria-label="Trang bị để rèn"><div class="bagbox"><div class="grid5">${s}${al(s.length)}</div></div></section>
    ${e.gear.some(e=>e.uid===t.forged)?cd(e,t.forged):``}`},`Rèn`]},cf=new WeakMap;function lf(e,t){cf.get(e)!==t&&(cf.set(e,t),e.innerHTML=t)}function uf(){let e=document.activeElement instanceof HTMLElement?document.activeElement.dataset:{},t=()=>document.querySelector(`#scr-shop .gfil`),n=t()?.scrollLeft??0;lf($(`top`),String(si(Z,sf[Q.tab][2])));for(let[e,[t,n]]of Object.entries(sf))t.hidden=e!==Q.tab,e===Q.tab&&lf(t,String(n(Z,Q)));let r=t();r&&(r.scrollLeft=n);let i=!$(`scr-battle`).hidden;document.querySelector(`.tabbar`).hidden=i||Q.tab===`forge`,$(`backbar`).hidden=i||Q.tab!==`forge`;for(let e of document.querySelectorAll(`.tabbar button`))e.setAttribute(`aria-current`,String(e.dataset.id===Q.tab&&`page`));e.act&&document.querySelector(`[data-act="${e.act}"][data-id="${e.id}"]`)?.focus()}var df=0;function ep(e){let t=$(`toast`);t.textContent=e.msg,t.className=`toast show ${e.ok?``:`bad`}`,clearTimeout(df),df=window.setTimeout(()=>{t.className=`toast`},2200)}function tp(e){for(let t of[$(`top`),document.querySelector(`.screens`),document.querySelector(`.tabbar`)])t.hidden=e;$(`scr-battle`).hidden=!e}var np=()=>{Q.sel=0,Q.pick=``,Q.got=``,Q.view=``,Q.forged=0},rp=e=>(e.ok&&np(),e),ip={tab:e=>{Q.tab=e},"buy-item":e=>rp(function(e,t){let n=ot.find(e=>e.id===t),r=ct(e,n.buy);return r?y(r):(m(e,t),v(`Đã mua ${n.name}`))}(Z,e)),"view-item":e=>{Q.view=e},"gear-filter":e=>{Q.gs=e},"buy-chest":e=>{let t=lt(Z,e);if(!(`uid`in t))return t;Q.got=`${e}:${t.uid}`,X()},sel:e=>{Q.sel=Number(e)},pick:e=>{Q.pick=e},close:np,equip:e=>rp(re(Z,Number(e))),unequip:e=>rp(ie(Z,e)),sell:e=>rp(ut(Z,Number(e))),"forge-pick":e=>{let t=E(Z).find(t=>t.key===e)?.why;if(t)return y(t);Q.forge=Q.forge===e?``:e},"forge-auto":()=>{let e=E(Z).find(e=>!e.why);if(!e)return y(`Chưa có món nào đủ 3 món cùng tên, cùng bậc`);Q.forge=e.key},forge:e=>{let t=on(Z,e);if(!(`uid`in t))return t;Q.forged=t.uid,X()},start:function(){if(!en(Z.chapter))return y(`Chapter ${Z.chapter} chưa mở trong bản này`);tp(!0);let e=(e,t)=>{Q.got=`ngau_nhien:${e}:${t}`};rf(()=>import(`./play-2BjZJ1vV.js`).then(t=>t.enterBattle(Z,$(`scr-battle`),{save:X,exit:()=>{tp(!1),uf()},got:e,backup:of})),[],import.meta.url)},menu:()=>la($(`set`),of)};document.addEventListener(`click`,e=>{let t=e.target instanceof Element?e.target.closest(`[data-act]`):null;if(!t?.dataset.act)return;let n=ip[t.dataset.act](t.dataset.id??``);n&&(ep(n),n.ok&&X()),uf()});var ap=Z.chests.length;for(let e of[...Z.chests])dt(Z,e.uid);ap&&(X(),ep(v(`Đã mở ${ap} rương`))),uf(),`serviceWorker`in navigator&&navigator.serviceWorker.register(`./sw.js`);export{nn as A,ir as C,or as D,sn as E,de as F,h as I,_ as L,ce as M,ue as N,en as O,tt as P,a as R,er as S,sr as T,j as _,ls as a,O as b,dc as c,ao as d,so as f,la as g,uo as h,ds as i,tn as j,rn as k,us as l,lo as m,q as n,cs as o,oo as p,sc as r,lc as s,rf as t,uc as u,M as v,ar as w,k as x,R as y,i as z};