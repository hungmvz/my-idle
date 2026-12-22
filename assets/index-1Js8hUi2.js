const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./play-B5er1guF.js","./preload-helper-CUiqC6xI.js","./battle_view-BvVoJfzB.js"])))=>i.map(i=>d[i]);
import{A as e,B as t,C as n,D as r,E as i,F as a,G as o,H as s,I as c,K as l,L as u,M as d,N as f,O as p,P as m,R as h,T as g,U as ee,W as _,_ as te,b as v,j as y,k as b,m as ne,p as re,r as ie,t as ae,u as oe,v as x,w as S,x as C,y as se,z as w}from"./preload-helper-CUiqC6xI.js";var ce=oe.length,le=oe.reduce((e,t)=>e+Object.values(t).reduce((e,t)=>e+t,0),0),ue=e=>!!v[e];function de(e,t=Math.random){return e.run?.chapter!==e.chapter&&(e.run={chapter:e.chapter,stage:1,roster:te(e.chapter,1,t),rolled:[],stones:0,qi:0,loot:[]}),e.run}function et(e,t,n=Math.random){let r=e.run,i=re(r.roster[t]),a=ne(i,r.chapter);e.stones+=a.stones,r.stones+=a.stones,r.qi+=a.qi;let o=w(e,a.qi),s=null,c=`${r.stage}:${t}`;if(!r.rolled.includes(c)){r.rolled.push(c);let t=v[r.chapter].foes.find(e=>e.id===i.id)?.drop;t&&n()*100<t[1]&&(r.loot.push(S(e,t[0])),s=t[0])}return{...a,reached:o,drop:s}}function tt(e,t=Math.random){let n=e.run;if(n.stage<ce)return n.stage++,n.roster=te(n.chapter,n.stage,t),null;let r=C(n.chapter);return e.stones+=r,e.chests.push({uid:e.nextUid++,chest:`ngau_nhien`,chapter:n.chapter}),e.chapter++,delete e.run,{run:n,stones:r}}var T=e=>e.toLocaleString(`vi-VN`),nt={thuong:30,tot:70,hiem:150,su_thi:320,truyen_thuyet:700,tien_pham:1500},rt=s.filter(e=>e.buy),E={thuong:{price:150,weights:{thuong:90,tot:10}},tot:{price:400,weights:{tot:90,hiem:10}},hiem:{price:1e3,weights:{hiem:90,su_thi:10}}},D={linh_thao:{name:`Linh Thảo`,realm:1,price:40,qi:30},linh_tuyen:{name:`Linh Tuyền`,realm:2,price:120,qi:100}};function it(e,t,n){return d(e)<n?`Cần ${h[n]}`:e.stones<t?`Thiếu ${T(t-e.stones)} Linh thạch`:null}function O(e,t,n){let r=it(e,t,n);return r||(e.stones-=t),r}function at(t,n){let r=e(t,n);if(y(t,n))return b(`${r.name} đang mặc, tháo ra mới bán được`);t.gear=t.gear.filter(e=>e.uid!==n);let i=nt[r.rarity];return t.stones+=i,g(`Đã bán ${r.name}: +${T(i)} Linh thạch`)}function k(e){return e.chest===`ngau_nhien`?{name:`Rương Ngẫu Nhiên: ${x[e.chapter-1].name}`,weights:se[e.chapter].weights}:{name:`Rương ${o[e.chest].name}`,weights:E[e.chest].weights}}function ot(e,t,n=Math.random){let r=e.chests.find(e=>e.uid===t),i=Object.entries(k(r).weights),a=n()*100,c=i[i.length-1][0];for(let[e,t]of i){if(a<t){c=e;break}a-=t}let l=se[r.chapter].pool.map(e=>s.find(t=>t.id===e)),u=_.indexOf(c),d=[];for(;!(d=l.filter(e=>_.indexOf(e.rarity)===u)).length;)u--;let f=d[Math.floor(n()*d.length)];return e.chests=e.chests.filter(e=>e!==r),S(e,f.id),g(`Nhận được ${f.name} (${o[f.rarity].name})`)}var st=(e,t)=>`+${T(e)} Linh khí`+(t.length?`. Lên ${t[t.length-1]}!`:``);function ct(e,n){if(e.stones<n)return{...b(`Thiếu ${T(n-e.stones)} Linh thạch`),qi:0};e.stones-=n;let r=0,i=0,a=[];for(let o=0;o<n;o++){r+=t(d(e));let n=Math.floor(r+1e-9);n&&(r-=n,i+=n,a.push(...w(e,n)))}return{...g(st(i,a)),qi:i}}var A=class{constructor(e){this.s=e}toString(){return this.s}},j=e=>new A(e),lt={"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`};function M(e){return e instanceof A?e.s:Array.isArray(e)?e.map(M).join(``):e==null||e===!1?``:String(e).replace(/[&<>"']/g,e=>lt[e])}function N(e,...t){return j(e.reduce((e,n,r)=>e+M(t[r-1])+n))}var ut=new Intl.NumberFormat(`vi-VN`,{maximumFractionDigits:1}),dt=new Intl.NumberFormat(`vi-VN`,{minimumFractionDigits:2,maximumFractionDigits:2}),P=e=>ut.format(e),en=new Set(n.filter(e=>e.pct).map(e=>e.key)),F=(e,t)=>e===`aspd`?dt.format(t):en.has(e)?`${P(t)}%`:P(t),tn=Object.fromEntries(n.map(e=>[e.key,e.name])),nn=(e,t)=>`+${P(t)}${en.has(e)||e===`aspd`?`%`:``}`,rn=e=>Object.entries(e).map(([e,t])=>`${nn(e,t)} ${tn[e]}`).join(`, `),an=e=>Object.entries(e).map(([e,t])=>`${t}% ${o[e].name}`).join(`, `),I=e=>`q${_.indexOf(e)+1}`,L=e=>o[e].name,R=e=>N`<svg class="i" aria-hidden="true"><use href="#i-${e}"/></svg>`,z=(e=15)=>N`<svg width="${e}" height="${e}" aria-hidden="true"><use href="#i-stone"/></svg>`,B=e=>N`<svg class="pic" aria-hidden="true"><use href="#${e}"/></svg>`,V=e=>B(e===`ngau_nhien`?`i-chest-rand`:`i-chest`),H=e=>N`<div class="plaque"><h1>${e}</h1></div>`,on={vu_khi:`sword`,trang_phuc:`robe`,mu:`hat`,dai_lung:`belt`,giay:`boot`,day_chuyen:`necklace`,nhan:`ring`,vong_tay:`bracelet`,ngoc_boi:`jade`,phap_bao:`gourd`};function U(e){let t=`./`+e.src;if(e.slot===`vu_khi`){let[n,r,i,a]=e.box;return N`<svg class="art" viewBox="-170 -470 640 640" aria-hidden="true"><g transform="rotate(-45)"><image href="${t}" x="${n}" y="${r}" width="${i}" height="${a}"/></g></svg>`}let[n,r,i,a]=e.box??[0,0,1024,1024];return N`<svg class="art" viewBox="${(e.icon??e.box??[]).join(` `)}" aria-hidden="true"><image href="${t}" x="${n}" y="${r}" width="${i}" height="${a}"/></svg>`}function sn(t){let n=n=>t.equipped[n]?e(t,t.equipped[n]):null,r=ee.map(e=>{let t=e.base??(e.slot&&n(e.slot)?.src);return t?N`<image href="${`./`+t}" width="1024" height="1024"/>`:``}),i=n(`vu_khi`),a=ie.rest,[o,s,c,l]=i?.box??[];return N`<svg class="fig" viewBox="250 80 760 800" aria-hidden="true">${r}${i&&N`<g transform="translate(${a.x} ${a.y}) rotate(${a.a})"><image href="${`./`+i.src}" x="${o}" y="${s}" width="${c}" height="${l}"/></g>`}</svg>`}function cn(e){let t=u[e.realm],n=u[e.realm+1]?.name??`${h[t.major+1]} Sơ kỳ`;return N`
    <div class="cult">
      <div class="realm">${t.name}</div>
      <div class="qi-row">
        <div class="meter" role="meter" aria-label="Linh khí tới ${n}" aria-valuemin="0" aria-valuemax="${t.need}" aria-valuenow="${e.qi}"><i style="width:${Math.min(100,e.qi/t.need*100)}%"></i></div>
        <span class="val num">Linh khí ${P(e.qi)}/${P(t.need)}</span>
      </div>
    </div>
    <span class="purse num">${z(20)}${P(e.stones)}<span class="sr"> Linh thạch</span></span>`}var W={linh_thao:[`qqi`,`p-linh-thao`],linh_tuyen:[`qexp`,`p-linh-tuyen`]},ln=(e,t)=>Math.max(10,Math.min(t,Math.floor(e.stones/10)*10)),un=e=>N`<span class="fx">${e.map(([e,t])=>N`<span>${B(e)}${t}</span>`)}</span>`;function G(e,t){let n=it(e,t.price,t.realm);return N`
    <div class="ctile ${t.cls}">
      ${d(e)<t.realm&&N`<span class="lockbadge">${R(`lock`)}</span>`}
      ${t.count?N`<span class="count num">×${P(t.count)}</span>`:``}
      <span class="nm">${t.name}</span>
      ${t.pic}${t.fx}
      <button class="buy num ${n&&`off`}" data-act="${t.act}" data-id="${t.id}" aria-disabled="${n?`true`:`false`}"
        aria-label="Mua ${t.name}, ${P(t.price)} Linh thạch${n&&`. ${n}`}">${z(17)}${P(t.price)}</button>
    </div>`}function dn(e,n){let r=d(e),i=t(r),a=ln(e,n.cult),o=structuredClone(e);o.stones=a;let s=ct(o,a).qi,c=Object.entries(D).find(([,e])=>r>=e.realm&&e.qi/e.price>i);return N`
    <section class="panel qibox" aria-labelledby="cv-h">
      <h2 id="cv-h">Tu luyện</h2>
      <div class="conv" aria-hidden="true">
        <span class="o s">${z(46)}<b class="num">${P(a)}</b></span>
        <span class="chev"><i></i><i></i><i></i></span>
        <span class="o q">${B(`i-qi`)}<b class="num">+${P(s)}</b></span>
      </div>
      <p class="rate">${h[r]}: 1 Linh thạch → ${P(i)} Linh khí</p>
      <div class="ctrl">
        <div class="step">
          <button data-act="cult" data-id="-10" aria-label="Bớt 10 Linh thạch">−</button>
          <output class="num" aria-label="Số Linh thạch dùng">${P(a)}</output>
          <button data-act="cult" data-id="10" aria-label="Thêm 10 Linh thạch">+</button>
        </div>
        <button class="b3 green" data-act="cultivate" data-id="${a}">Tu luyện</button>
      </div>
      ${c&&N`<p class="hint">${B(W[c[0]][1])}<span>${c[1].name} lợi hơn: ${c[1].price} Linh thạch được ${c[1].qi} Linh khí.</span></p>`}
    </section>`}var er=[[`chest`,`Rương`,()=>V(`thuong`)],[`gear`,`Trang bị`,()=>B(`s-atk`)],[`qi`,`Tu vi`,()=>B(`p-linh-thao`)]],tr=(e,t)=>e.art?N`<img class="${t}" src="${`./`+e.art}" alt="">`:N`<div class="${t} none"></div>`;function nr(e,t){let n=x[e-1],r=t?`Đã vượt qua`:`Vượt Chapter ${e-1} để mở`;return N`
    <article class="tablet" aria-label="Chapter ${e}, ${n.name}: ${r.toLowerCase()}, khóa">
      <span class="no">${e}</span>
      ${tr(n,`thumb`)}
      ${!t&&N`<span class="chain"></span>`}
      <span class="vname">${n.name}</span>
      ${t?N`<span class="stamp">${R(`check`)}</span>`:N`<span class="bigl">${R(`lock`)}</span>`}
      <span class="why">${r}</span>
    </article>`}var rr=e=>l.find(t=>t.id===e)?.name,ir=e=>e===`ngau_nhien`?`qrand`:I(e);function ar(t,n,r){let i=t.equipped[n.id],a=r.sel&&(i===r.sel||!y(t,r.sel)&&e(t,r.sel)?.slot===n.id)?`sel`:``;if(!i)return N`<span class="slot empty ${a}" role="img" aria-label="${n.name}: trống">${R(on[n.id])}</span>`;let o=e(t,i);return N`
    <button class="slot ${I(o.rarity)} ${a}" data-act="sel" data-id="${i}" aria-label="${n.name}: ${o.name}, ${L(o.rarity)}">
      ${U(o)}</button>`}var or=e=>e===1?``:e?N`<span class="tag">35%</span>`:N`<span class="tag lock">${R(`lock`)}</span>`,sr=e=>Array.from({length:Math.max(10,Math.ceil(e/5)*5)-e},()=>N`<span class="cell empty"></span>`),K=(e,t,n)=>N`
  <div class="modal">
    <button class="scrim" data-act="close" aria-label="Đóng"></button>
    <div class="pop ${e}" role="dialog" aria-modal="true" aria-label="${t}">
      <button class="x" data-act="close" aria-label="Đóng">${R(`x`)}</button>
      ${n}
    </div>
  </div>`,q=(e,t,n,r)=>N`
  <div class="hd"><span class="cell ${e}">${t}</span><div><h3>${n}</h3><div class="chips">${r}</div></div></div>`;function cr(t,r){let i=e(t,r),o=a(t),s=a(t,{...t.equipped,[i.slot]:r}),c=n.filter(e=>Math.abs(s[e.key]-o[e.key])>1e-9).map(e=>{let t=s[e.key]-o[e.key];return N`<div>${B(`s-`+e.key)}<dt>${e.name}</dt><dd>${F(e.key,o[e.key])} → ${F(e.key,s[e.key])}</dd>
      <dd class="${t>0?`up`:`dn`}"><span aria-hidden="true">${t>0?`▲`:`▼`}</span> ${t>0?`+`:`−`}${F(e.key,Math.abs(t))}</dd></div>`});return c.length?N`<dl class="cmp num">${c}</dl>`:N`<p class="pnote">Chỉ số không đổi.</p>`}function lr(t,n){let a=e(t,n),o=d(t),s=r(a,o),c=rn(a.stats??{}),u=I(a.rarity),f=q(u,U(a),a.name,N`
    <span class="chip q">${L(a.rarity)}</span><span class="chip s">${rr(a.slot)}</span>
    ${s<1&&N`<span class="chip p">${s?`35%`:`Khóa`}</span>`}`);if(y(t,n)){let e=l.find(e=>e.id===a.slot)?.required;return K(u,a.name,N`${f}
      <p class="pnote">Đang mặc: ${rn(i(a,s))}${s<1&&N` (gốc ${c}, chỉ phát huy <b>35%</b>)`}.
        ${e&&`Vũ khí luôn phải có: mặc món khác để thay.`}</p>
      ${!e&&N`<div class="acts one"><button class="b3 steel" data-act="unequip" data-id="${a.slot}">Tháo</button></div>`}`)}let p=t.equipped[a.slot]?e(t,t.equipped[a.slot]):null,m=s?s<1?N`Gốc ${c}. Ở ${h[o]} chỉ phát huy <b>35%</b>.`:`${c}.`:N`Gốc ${c}; cần <b>${h[_.indexOf(a.rarity)-1]}</b> mới mặc được.`;return K(u,a.name,N`${f}
    <p class="pnote">${m}</p>
    ${s>0&&N`
      <div class="vs">${p?N`<span class="cell ${I(p.rarity)}">${U(p)}</span>So với ${p.name} đang mặc`:`Ô ${rr(a.slot)} đang trống`}</div>
      ${cr(t,n)}`}
    <div class="acts">
      <button class="b3 green" data-act="equip" data-id="${n}" ${!s&&`disabled`}>Mặc</button>
      <button class="b3 gold num" data-act="sell" data-id="${n}">${z(18)}Bán ${P(nt[a.rarity])}</button>
    </div>`)}function ur(e,t){let n=e.chests.find(e=>e.uid===t);if(!n)return``;let r=k(n),i=ir(n.chest);return K(i,r.name,N`
    ${q(i,V(n.chest),r.name,N`<span class="chip s">Chapter ${n.chapter}</span>`)}
    <p class="pnote">Ra 1 trang bị Chapter ${n.chapter}: ${an(r.weights)}.</p>
    <div class="acts one"><button class="b3 gold" data-act="open" data-id="${n.uid}">Mở</button></div>`)}function dr(e,t){let n=e.herbs[t];if(!n)return``;let r=D[t],[i,a]=W[t];return K(i,r.name,N`
    ${q(i,N`${B(a)}<span class="cnt num">${P(n)}</span>`,r.name,N`<span class="chip s">Còn ${P(n)}</span>`)}
    <p class="pnote">+${P(r.qi)} Linh khí mỗi lần dùng.</p>
    <div class="acts one"><button class="b3 green" data-act="herb" data-id="${t}">Dùng</button></div>`)}function ei(e,t){let n=d(e);return t.map(({uid:e,item:t})=>{let i=r(t,n);return N`
      <button class="cell ${I(t.rarity)} ${!i&&`lockd`}" data-act="sel" data-id="${e}"
        aria-label="${t.name}, ${L(t.rarity)}${i===1?``:i?`, phát huy 35%`:`, chưa mặc được`}">${U(t)}${or(i)}</button>`})}function ti(e){return[...e.chests.map(e=>N`
      <button class="cell ${ir(e.chest)}" data-act="pick" data-id="chest:${e.uid}" aria-label="${k(e).name}">${V(e.chest)}</button>`),...Object.entries(e.herbs).filter(([,e])=>e>0).map(([e,t])=>N`
      <button class="cell ${W[e][0]}" data-act="pick" data-id="herb:${e}" aria-label="${D[e].name}, còn ${P(t)}">
        ${B(W[e][1])}<span class="cnt num">${P(t)}</span></button>`)]}var ni=`pham-nhan-tu-tien`,ri=1,J=()=>localStorage.setItem(ni,JSON.stringify(Y)),Y=location.hash===`#mau`?m():function(){try{let e=JSON.parse(localStorage.getItem(ni)??``);if(e.version===ri)return e}catch{}return f()}();J();var X={tab:`chapter`,shop:`chest`,sel:0,pick:``,bag:`gear`,cult:100},Z=e=>document.getElementById(e),ii={shop:[Z(`scr-shop`),function(e,t){let n={chest:()=>Object.entries(E).map(([t,n])=>G(e,{act:`buy-chest`,id:t,cls:I(t),name:`Rương ${L(t)}`,pic:V(t),price:n.price,realm:_.indexOf(t)})),gear:()=>rt.map(t=>G(e,{act:`buy-item`,id:t.id,cls:I(t.rarity),name:t.name,pic:U(t),fx:un(Object.entries(t.stats??{}).map(([e,t])=>[`s-${e}`,nn(e,t)])),price:t.buy,realm:_.indexOf(t.rarity)})),qi:()=>Object.entries(D).map(([t,n])=>G(e,{act:`buy-herb`,id:t,cls:W[t][0],name:n.name,pic:B(W[t][1]),fx:un([[`i-qi`,`+${P(n.qi)}`]]),count:e.herbs[t],price:n.price,realm:n.realm}))}[t.shop];return N`
    ${H(`Cửa hàng`)}
    <nav class="tabs" role="tablist" aria-label="Nhóm hàng">
      ${er.map(([e,n,r])=>N`
        <button role="tab" aria-selected="${String(t.shop===e)}" data-act="shop" data-id="${e}"><span class="tic">${r()}</span>${n}</button>`)}
    </nav>
    <div class="grid3" role="tabpanel">${n()}</div>
    ${t.shop===`qi`&&dn(e,t)}`}],chapter:[Z(`scr-chapter`),function(e){let t=e.chapter,n=x[t-1],r=C(t),i=t-1;return N`
    ${H(`Chapter`)}
    <div class="prog">
      <div class="bar" role="meter" aria-label="Chapter đã vượt qua" aria-valuemin="0" aria-valuemax="${x.length}" aria-valuenow="${i}">
        <i style="width:${i/x.length*100}%"></i></div>
      Đã vượt qua ${i}/${x.length}
    </div>
    <div class="chapters">
      ${t>1?nr(t-1,!0):N`<div></div>`}
      <article class="card" aria-labelledby="cur-h">
        <span class="medal" aria-hidden="true">${t}</span>
        <div class="artw">${tr(n,`art`)}</div>
        <h2 class="ribbon" id="cur-h"><span class="sr">Chapter ${t}: </span>${n.name}</h2>
        <div class="cbody">
          <div class="area">${n.area}</div>
          <div class="lbl">Thưởng hoàn thành</div>
          <div class="reward" aria-label="Thưởng khi hoàn thành: ${P(r)} Linh thạch và 1 Rương Ngẫu Nhiên">
            <span class="rw" title="${P(r)} Linh thạch">${z(36)}<b class="num">x${P(r)}</b></span>
            <span class="rw" title="Rương Ngẫu Nhiên">${V(`ngau_nhien`)}<b class="num">x1</b></span>
          </div>
          <button class="b3 gold start" data-act="start">Bắt đầu</button>
        </div>
      </article>
      ${t<x.length?nr(t+1,!1):N`<div></div>`}
    </div>`}],char:[Z(`scr-char`),function(t,r){let i=a(t),o=e=>l.findIndex(t=>t.id===e),s=t.gear.filter(e=>!y(t,e.uid)).map(n=>({uid:n.uid,item:e(t,n.uid)})).sort((e,t)=>_.indexOf(t.item.rarity)-_.indexOf(e.item.rarity)||o(e.item.slot)-o(t.item.slot)),c=r.bag===`gear`?ei(t,s):ti(t),d=t.chests.length+Object.values(t.herbs).filter(e=>e>0).length,[f,p]=r.pick.split(`:`),m=t.gear.some(e=>e.uid===r.sel)?lr(t,r.sel):f===`chest`?ur(t,Number(p)):f===`herb`?dr(t,p):``;return N`
    ${H(`Nhân vật`)}
    <div class="doll">
      <div class="slots" aria-label="Ô trang bị bên trái">${l.slice(0,5).map(e=>ar(t,e,r))}</div>
      <section class="stage" aria-label="Nhân vật">
        <span class="worn num" aria-label="Đang mặc ${Object.keys(t.equipped).length} trên ${l.length} ô">${Object.keys(t.equipped).length}/${l.length}</span>
        ${sn(t)}
        <span class="pedestal"></span>
        <span class="rrib">${u[t.realm].name}</span>
      </section>
      <div class="slots" aria-label="Ô trang bị bên phải">${l.slice(5).map(e=>ar(t,e,r))}</div>
    </div>
    <dl class="panel stats num">${n.map(e=>N`<div>${B(`s-`+e.key)}<dt>${e.name}</dt><dd>${F(e.key,i[e.key])}</dd></div>`)}</dl>
    <section class="bag" aria-label="Túi đồ">
      <div class="btabs" role="tablist">
        <button role="tab" aria-selected="${String(r.bag===`gear`)}" data-act="bag" data-id="gear"><span class="tic">${B(`s-atk`)}</span>Trang bị<span class="n num">${P(s.length)}</span></button>
        <button role="tab" aria-selected="${String(r.bag===`items`)}" data-act="bag" data-id="items"><span class="tic">${V(`thuong`)}</span>Vật phẩm<span class="n num">${P(d)}</span></button>
      </div>
      <div class="bagbox" role="tabpanel"><div class="grid5">${c}${sr(c.length)}</div></div>
    </section>
    ${m}`}]};function Q(){let e=document.activeElement instanceof HTMLElement?document.activeElement.dataset:{};Z(`top`).innerHTML=String(cn(Y));for(let[e,[t,n]]of Object.entries(ii))t.hidden=e!==X.tab,e===X.tab&&(t.innerHTML=String(n(Y,X)));for(let e of document.querySelectorAll(`.tabbar button`))e.setAttribute(`aria-current`,String(e.dataset.id===X.tab&&`page`));e.act&&document.querySelector(`[data-act="${e.act}"][data-id="${e.id}"]`)?.focus()}var ai=0;function oi(e){for(let t of[Z(`top`),document.querySelector(`.screens`),document.querySelector(`.tabbar`)])t.hidden=e;Z(`scr-battle`).hidden=!e}var si=()=>{X.sel=0,X.pick=``},$=e=>(e.ok&&si(),e),ci={tab:e=>{X.tab=e},shop:e=>{X.shop=e},"buy-item":e=>function(e,t){let n=rt.find(e=>e.id===t),r=O(e,n.buy,_.indexOf(n.rarity));return r?b(r):(S(e,t),g(`Đã mua ${n.name}`))}(Y,e),"buy-chest":e=>function(e,t){let n=O(e,E[t].price,_.indexOf(t));return n?b(n):(e.chests.push({uid:e.nextUid++,chest:t,chapter:e.chapter}),g(`Đã mua Rương ${o[t].name}`))}(Y,e),"buy-herb":e=>function(e,t){let n=D[t],r=O(e,n.price,n.realm);return r?b(r):(e.herbs[t]=(e.herbs[t]??0)+1,g(`Đã mua ${n.name}`))}(Y,e),cult:e=>{X.cult=ln(Y,X.cult+Number(e))},cultivate:e=>ct(Y,Number(e)),bag:e=>{X.bag=e},sel:e=>{X.sel=Number(e)},pick:e=>{X.pick=e},close:si,equip:e=>$(p(Y,Number(e))),unequip:e=>$(c(Y,e)),sell:e=>$(at(Y,Number(e))),open:e=>$(ot(Y,Number(e))),herb:e=>function(e,t){return e.herbs[t]?(e.herbs[t]--,g(st(D[t].qi,w(e,D[t].qi)))):b(`Hết ${D[t].name}`)}(Y,e),start:function(){if(!ue(Y.chapter))return b(`Chapter ${Y.chapter} chưa mở trong bản này`);oi(!0),ae(()=>import(`./play-B5er1guF.js`).then(e=>e.enterBattle(Y,Z(`scr-battle`),{save:J,exit:()=>{oi(!1),Q()}})),__vite__mapDeps([0,1,2]),import.meta.url)}};document.addEventListener(`click`,e=>{let t=e.target instanceof Element?e.target.closest(`[data-act]`):null;if(!t?.dataset.act)return;let n=ci[t.dataset.act](t.dataset.id??``);n&&(function(e){let t=Z(`toast`);t.textContent=e.msg,t.className=`toast show ${e.ok?``:`bad`}`,clearTimeout(ai),ai=window.setTimeout(()=>{t.className=`toast`},2200)}(n),n.ok&&J()),Q()}),Q(),`serviceWorker`in navigator&&navigator.serviceWorker.register(`./sw.js`);export{P as a,j as c,le as d,ce as f,de as g,et as h,U as i,F as l,tt as m,sn as n,B as o,ue as p,N as r,I as s,V as t,z as u};