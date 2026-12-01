(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();function e(e,t){let n=new URLSearchParams(t).get(`trip`);n&&/^\d{4}-\d{2}-\d{2}$/.test(n)&&e.setItem(`kana-trip`,n);let r=e.getItem(`kana-trip`);return r&&/^\d{4}-\d{2}-\d{2}$/.test(r)?r:null}var t=`あa いi うu えe おo かka きki くku けke こko さsa しshi すsu せse そso たta ちchi つtsu てte とto なna にni ぬnu ねne のno はha ひhi ふfu へhe ほho まma みmi むmu めme もmo やya ゆyu よyo らra りri るru れre ろro わwa をo んn がga ぎgi ぐgu げge ごgo ざza じji ずzu ぜze ぞzo だda ぢji づzu でde どdo ばba びbi ぶbu べbe ぼbo ぱpa ぴpi ぷpu ぺpe ぽpo`,n={},r={},i=e=>String.fromCharCode(e.charCodeAt(0)+96);for(let e of t.split(` `))n[e[0]]=e.slice(1),n[i(e[0])]=e.slice(1);for(let e of`きぎしじちにひびぴみり`)for(let[t,a]of[[`ゃ`,`a`],[`ゅ`,`u`],[`ょ`,`o`]]){let o=n[e],s=/(sh|ch|j)i$/.test(o)?o.slice(0,-1):o.slice(0,-1)+`y`;r[e+t]=s+a,r[i(e)+i(t)]=s+a}for(let e of`ファfa フィfi フェfe フォfo ティti ディdi ウィwi ウェwe ウォwo シェshe ジェje チェche`.split(` `))r[e.slice(0,2)]=e.slice(2);function a(e){let t=``;for(let i=0;i<e.length;i++){let a=e[i],o=e.slice(i,i+2);if(r[o])t+=r[o],i++;else if(a===`っ`||a===`ッ`)t+=`*`;else if(a===`ー`)t+=t.slice(-1);else if(n[a]!==void 0)t+=n[a];else throw Error(`No romaji for `+a)}return t.replace(/\*(.)/g,`$1$1`)}var o=`とうきょう|toukyou|Tokyo|Station
しんじゅく|shinjuku|Shinjuku|Station
しぶや|shibuya|Shibuya|Station
うえの|ueno|Ueno|Station
あきはばら|akihabara|Akihabara|Station
しながわ|shinagawa|Shinagawa|Station
いけぶくろ|ikebukuro|Ikebukuro|Station
はらじゅく|harajuku|Harajuku|Station
ゆうらくちょう|yuurakuchou|Yurakucho|Station
しんばし|shinbashi|Shinbashi|Station
えびす|ebisu|Ebisu|Station
にっぽり|nippori|Nippori|Station
あさくさ|asakusa|Asakusa|Station
ぎんざ|ginza|Ginza|Station
なりた|narita|Narita|Station
はねだ|haneda|Haneda|Station
きょうと|kyouto|Kyoto|Station
おおさか|oosaka|Osaka|Station
さっぽろ|sapporo|Sapporo|Station
おたる|otaru|Otaru|Station
はこだて|hakodate|Hakodate|Station
でぐち|deguchi|exit|Sign
いりぐち|iriguchi|entrance|Sign
のりば|noriba|boarding area|Sign
きっぷ|kippu|ticket|Sign
おてあらい|otearai|restroom|Sign
ひだり|hidari|left|Sign
みぎ|migi|right|Sign
ゆ|yu|hot bath|Sign
おとこ|otoko|men|Sign
おんな|onna|women|Sign
いらっしゃいませ|irasshaimase|welcome|Shop
ありがとう|arigatou|thank you|Shop
トイレ|toire|toilet|Sign
タクシー|takushii|taxi|Sign
バス|basu|bus|Sign
ホーム|hoomu|platform|Sign
ホテル|hoteru|hotel|Sign
エレベーター|erebeetaa|elevator|Sign
エスカレーター|esukareetaa|escalator|Sign
コインロッカー|koinrokkaa|coin locker|Sign
チケット|chiketto|ticket|Sign
スイカ|suika|Suica card|Sign
コンビニ|konbini|convenience store|Shop
ローソン|rooson|Lawson|Shop
ファミリーマート|famiriimaato|FamilyMart|Shop
セブンイレブン|sebunirebun|7-Eleven|Shop
レジ|reji|register|Shop
セール|seeru|sale|Shop
ラーメン|raamen|ramen|Menu
うどん|udon|udon|Menu
そば|soba|soba|Menu
すし|sushi|sushi|Menu
てんぷら|tenpura|tempura|Menu
ぎょうざ|gyouza|gyoza|Menu
やきとり|yakitori|grilled chicken|Menu
おにぎり|onigiri|rice ball|Menu
たこやき|takoyaki|octopus balls|Menu
とんかつ|tonkatsu|pork cutlet|Menu
からあげ|karaage|fried chicken|Menu
みそしる|misoshiru|miso soup|Menu
ていしょく|teishoku|set meal|Menu
おかわり|okawari|refill|Menu
おちゃ|ocha|tea|Menu
みず|mizu|water|Menu
カレー|karee|curry|Menu
ビール|biiru|beer|Menu
コーヒー|koohii|coffee|Menu
メニュー|menyuu|menu|Menu
ランチ|ranchi|lunch|Menu
セット|setto|set|Menu
デザート|dezaato|dessert|Menu
ソフトクリーム|sofutokuriimu|soft serve|Menu
めいじじんぐうまえ|meijijinguumae|Meiji-jingumae (Meiji Shrine)|Station|trip
めいじじんぐう|meijijinguu|Meiji Shrine|Shrine|trip
よよぎ|yoyogi|Yoyogi|Station|trip
さんぐうばし|sanguubashi|Sangubashi|Station|trip
ろっぽんぎ|roppongi|Roppongi|Station|trip
おもてさんどう|omotesandou|Omotesando|Station|trip
まるのうち|marunouchi|Marunouchi|Station|trip
こうえんじ|kouenji|Koenji|Station|trip
つきじ|tsukiji|Tsukiji|Station|trip
とよす|toyosu|Toyosu|Station|trip
とちょうまえ|tochoumae|Tochomae (Metropolitan Government Building)|Station|trip
せんそうじ|sensouji|Senso-ji|Temple|trip
はつもうで|hatsumoude|first shrine visit of the year|Shrine|trip
おみくじ|omikuji|fortune slip|Shrine|trip
たかおさんぐち|takaosanguchi|Takaosanguchi (Mt. Takao)|Station|trip
よこはま|yokohama|Yokohama|Station|trip
みなとみらい|minatomirai|Minatomirai|Station|trip
かまくら|kamakura|Kamakura|Station|trip
かわごえ|kawagoe|Kawagoe|Station|trip
すすきの|susukino|Susukino|Station|trip
おおどおり|oodoori|Odori|Station|trip
しんちとせくうこう|shinchitosekuukou|New Chitose Airport|Station|trip
じょうざんけい|jouzankei|Jozankei|Station|trip
ミッドタウン|middotaun|Tokyo Midtown|Place|trip
ヒルズ|hiruzu|Hills (Roppongi Hills)|Place|trip
イルミネーション|irumineeshon|lights display|Sign|trip
モノレール|monoreeru|Tokyo Monorail|Sign|trip
リムジンバス|rimujinbasu|Limousine Bus|Sign|trip
ターミナル|taaminaru|terminal|Sign|trip
ケンタッキー|kentakkii|KFC|Shop|trip`.split(`
`).map(e=>{let[t,n,r,i,a]=e.split(`|`);return{kana:t,romaji:n,en:r,where:i,tags:a?a.split(`,`):[]}}),s=e=>/[゠-ヿ]/.test(e),c=Object.keys(n).map(e=>({kana:e,romaji:n[e],en:``,where:s(e)?`Katakana`:`Hiragana`,tags:[]})),l={hira:{name:`Hiragana words`,items:o.filter(e=>!s(e.kana))},kata:{name:`Katakana words`,items:o.filter(e=>s(e.kana))},mixed:{name:`Mixed words`,items:o},trip:{name:`Trip words`,items:o.filter(e=>e.tags.includes(`trip`))},single:{name:`Single kana`,items:c}},u=`シツ.ソン.ワウフ.クタケ.コユロ.チテ.ルレ.ヌスマ.ノメ.ナメ.ねれわ.ぬめ.はほ.るろ.さきち.いり.あおめ.たな.こに.ちら.うつ.しつ.へく.かが.きぎ.くぐ.けげ.こご.さざ.しじ.すず.せぜ.そぞ.ただ.てで.とど.はばぱ.ひびぴ.ふぶぷ.へべぺ.ほぼぽ.やゃ.ゆゅ.よょ`.split(`.`),d=e=>{let t=new Set;for(let n of u)for(let r of[n,[...n].map(i).join(``)])if(r.includes(e))for(let n of r)n!==e&&t.add(n);return[...t]},ee=e=>{try{return a(e)}catch{return null}};function f(e,t,n=Math.random){let r=new Set,i=[...e.kana];i.forEach((e,t)=>{for(let n of d(e))r.add(i.map((e,r)=>r===t?n:e).join(``));`ーっッ`.includes(e)&&r.add(i.filter((e,n)=>n!==t).join(``))});let a=p([...r].filter(t=>{let n=ee(t);return n!==null&&n!==e.romaji}),n).slice(0,3),o=p(t.filter(t=>t.romaji!==e.romaji&&s(t.kana)===s(e.kana)&&!a.includes(t.kana)),n);for(;a.length<3&&o.length;)a.push(o.pop().kana);return p([e.kana,...a],n)}function p(e,t=Math.random){for(let n=e.length-1;n>0;n--){let r=Math.floor(t()*(n+1));[e[n],e[r]]=[e[r],e[n]]}return e}var m=e=>String(e).padStart(2,`0`),h=e=>`${e.getFullYear()}-${m(e.getMonth()+1)}-${m(e.getDate())}`,g=(e,t)=>{let n=new Date(e+`T12:00:00`);return n.setDate(n.getDate()+t),h(n)},_=[[0,`Hamlet`],[50,`Village`],[200,`Town`],[500,`City`],[1e3,`Kingdom`]],te=e=>_.filter(t=>e>=t[0]).length,v=[0,1,2,4,8,16],ne=()=>({rows:1,intro:0,cards:{}}),re=()=>({days:{},streak:0,lastGoal:null,best:0,total:0,cards:{},learn:ne()});function ie(e,t,n,r,i=e.cards){let a=n?Math.min((i[t]?.box??0)+1,5):1;i[t]={box:a,due:n?g(r,v[a]):r}}var y=(e,t,n)=>t.filter(t=>e.cards[t.kana]&&e.cards[t.kana].due<=n);function ae(e,t,n,r,i=Math.random){let a=t.filter(e=>!r.includes(e.kana)),o=a.length?a:t,s=y(e,o,n);if(s.length){let t=Math.min(...s.map(t=>e.cards[t.kana].box));return b(s.filter(n=>e.cards[n.kana].box===t),i)}let c=o.filter(t=>!e.cards[t.kana]);return b(c.length?c:o,i)}var b=(e,t)=>e[Math.floor(t()*e.length)];function x(e,t,n){e.days[t]=(e.days[t]||0)+1,e.total+=n,e.best=Math.max(e.best,n),e.days[t]===5&&(e.streak=e.lastGoal===g(t,-1)?e.streak+1:1,e.lastGoal=t)}var S=(e,t)=>e.lastGoal===t||e.lastGoal===g(t,-1)?e.streak:0,C=[[`a`,`あいうえお`],[`ka`,`かきくけこ`],[`sa`,`さしすせそ`],[`ta`,`たちつてと`],[`na`,`なにぬねの`],[`ha`,`はひふへほ`],[`ma`,`まみむめも`],[`ya`,`や.ゆ.よ`],[`ra`,`らりるれろ`],[`wa and n`,`わ.ん.を`],[`ga`,`がぎぐげご`],[`za`,`ざじずぜぞ`],[`da`,`だぢづでど`],[`ba`,`ばびぶべぼ`],[`pa`,`ぱぴぷぺぽ`]],w=[`hira`,`kata`].flatMap(e=>C.map(([t,n])=>{let r=e===`hira`?n:[...n].map(e=>e===`.`?e:i(e)).join(``);return{id:e+`-`+t,script:e,name:t,layout:r,kana:[...r].filter(e=>e!==`.`)}})),T=e=>w.slice(0,e).flatMap(e=>e.kana);function oe(e){let t=e.filter(e=>e.lang.toLowerCase().replace(`_`,`-`).startsWith(`ja`));return t.find(e=>e.localService&&e.lang.toLowerCase().replace(`_`,`-`)===`ja-jp`)??t.find(e=>e.localService)??t[0]??null}var se=e=>({kana:e,romaji:n[e],en:``,where:s(e)?`Katakana`:`Hiragana`,tags:[]});function E(e){let t=e.learn;return t.rows>=w.length||!T(t.rows).every(e=>(t.cards[e]?.box??0)>=3)?!1:(t.rows++,!0)}var D=(e,t)=>T(e.learn.rows).includes(t)?(e.learn.cards[t]?.box??0)>=3?`learned`:`learning`:`locked`;function ce(e,t,r=Math.random){let i=t.filter(t=>t!==e&&s(t)===s(e)&&n[t]!==n[e]),a=[],o=e=>{a.length<3&&!a.some(t=>n[t]===n[e])&&a.push(e)};return p(d(e).filter(e=>i.includes(e)),r).forEach(o),p(i,r).forEach(o),p([e,...a],r)}function le(e,t,n,r,i=Math.random){let a=t.filter(e=>!r.includes(e)),o=a.length?a:t,s=e.learn.cards,c=o.filter(e=>s[e]&&s[e].due<=n),l=o.filter(e=>!s[e]),u=c.length?c:l.length?l:o,d=Math.min(...u.map(e=>s[e]?.box??0));return b(u.filter(e=>(s[e]?.box??0)===d),i)}function O(e){let t=re(),n;try{n=JSON.parse(e||`null`)}catch{return t}if(!n||typeof n!=`object`)return t;let r=e=>{let t={};if(e&&typeof e==`object`)for(let[n,r]of Object.entries(e))r&&Number.isInteger(r.box)&&r.box>=1&&r.box<=5&&/^\d{4}-\d{2}-\d{2}$/.test(r.due)&&(t[n]={box:r.box,due:r.due});return t};for(let e of[`streak`,`best`,`total`])Number.isFinite(n[e])&&(t[e]=n[e]);if(typeof n.lastGoal==`string`&&(t.lastGoal=n.lastGoal),n.days&&typeof n.days==`object`)for(let[e,r]of Object.entries(n.days))Number.isFinite(r)&&(t.days[e]=r);t.cards=r(n.cards);let i=n.learn;if(i&&typeof i==`object`){let e=Number.isInteger(i.rows)?Math.min(Math.max(i.rows,1),w.length):1;t.learn={rows:e,intro:Number.isInteger(i.intro)?Math.min(Math.max(i.intro,0),e):0,cards:r(i.cards)}}return t}var k=e=>document.getElementById(e),A=`kana-sprint-pwa-v1`,j;try{j=O(localStorage.getItem(A))}catch{j=O(null)}var M=()=>{try{localStorage.setItem(A,JSON.stringify(j))}catch{}},N=null;try{N=e(localStorage,location.search)}catch{}location.search.includes(`trip=`)&&history.replaceState(null,``,location.pathname);var P=e=>e.replace(/[&<>"]/g,e=>`&#${e.charCodeAt(0)};`),F=`speechSynthesis`in window,I=!0;try{I=localStorage.getItem(`kana-sound`)!==`off`}catch{}function L(e){if(!F||!I)return;speechSynthesis.cancel();let t=new SpeechSynthesisUtterance(e);t.lang=`ja-JP`,t.rate=.8;let n=oe(speechSynthesis.getVoices());n&&(t.voice=n),speechSynthesis.speak(t)}function R(){let e=k(`sound`);e.hidden=!F,e.setAttribute(`aria-pressed`,String(I)),e.textContent=I?`Sound on`:`Sound off`}k(`sound`).onclick=()=>{I=!I;try{localStorage.setItem(`kana-sound`,I?`on`:`off`)}catch{}R(),I&&L(w[0].layout[0])},document.addEventListener(`click`,e=>{let t=e.target.closest(`[data-say]`);t&&L(t.dataset.say)}),document.addEventListener(`keydown`,e=>{let t=e.target.closest(`[data-say]`);t&&(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),L(t.dataset.say))});var z=e=>`data-say="${P(e)}" role="button" tabindex="0" title="Tap to hear"`,B=`hira`,V=`learn`,H=null;function U(){let e=h(new Date),t=te(j.total);k(`rank`).textContent=`Rank ${t} · ${_[t-1][1]}`+(t<5?` · next at ${_[t][0]} read`:``),k(`today`).textContent=new Date().toLocaleDateString(`en-US`,{weekday:`short`,month:`short`,day:`numeric`});let n=S(j,e);k(`streak`).textContent=`Streak ${n} day${n===1?``:`s`}`;let r=N?Math.ceil((+new Date(N+`T00:00:00`)-new Date(e+`T00:00:00`))/864e5):0;k(`ship`).textContent=N?r>0?`Ship sails in ${r} days`:`Trip time`:``,k(`ship`).hidden=!N,k(`rounds`).textContent=`Rounds today ${j.days[e]||0} / 5`;let i=[...Array(7)].map((t,n)=>g(e,n-6));k(`lanterns`).innerHTML=i.map(e=>`<div class="lan${(j.days[e]||0)>=5?` lit`:``}" title="${e}: ${j.days[e]||0} rounds"></div>`).join(``),k(`lanlabels`).innerHTML=i.map(e=>`<span>${`SMTWTFS`[new Date(e+`T12:00:00`).getDay()]}</span>`).join(``),k(`due`).textContent=`Reviews due ${y(j,l.mixed.items.concat(l.single.items),e).length+T(j.learn.rows).filter(t=>j.learn.cards[t]&&j.learn.cards[t].due<=e).length}`,k(`best`).textContent=`Best round ${j.best}`,k(`total`).textContent=`Read in rounds ${j.total}`}function W(){k(`sets`).innerHTML=Object.entries(l).map(([e,t])=>`<button data-set="${e}" aria-pressed="${e===B}">${t.name}</button>`).join(``)}k(`sets`).onclick=e=>{let t=e.target.closest(`button`);t&&(B=t.dataset.set,W())};var G=[[`learn`,`Learn`,`Learn the kana`],[`words`,`Words`,`Sign reading`],[`chart`,`Chart`,`Kana chart`]];function K(){k(`modes`).innerHTML=G.map(([e,t])=>`<button data-mode="${e}" aria-pressed="${e===V}">${t}</button>`).join(``),k(`h-game`).textContent=G.find(e=>e[0]===V)[2]}k(`modes`).onclick=e=>{let t=e.target.closest(`button`);t&&(V=t.dataset.mode,K(),J())};var q=e=>{for(let t of[`pick`,`intro`,`chart`,`play`,`done`])k(t).hidden=t!==e;k(`modes`).hidden=e!==`pick`&&e!==`chart`};function J(){k(`learnbox`).hidden=V!==`learn`,k(`wordsbox`).hidden=V!==`words`;let e=j.learn,t=T(e.rows),n=t.filter(e=>D(j,e)===`learned`).length;k(`progress`).textContent=`Row ${e.rows} of ${w.length} open (${w[e.rows-1].name}). ${n} of ${t.length} open characters at box 3 or higher.`,V===`chart`?(de(),q(`chart`)):q(`pick`)}var ue=e=>{let t=D(j,e);return`<div class="cell ${t}" ${z(e)} aria-label="${e} ${n[e]}, ${t===`learning`?`in progress`:t}"><span class="kana" lang="ja">${e}</span><span class="px">${n[e]}</span></div>`};function de(){k(`chartbody`).innerHTML=[`hira`,`kata`].map(e=>`<div class="chart"><h3 class="px">${e===`hira`?`Hiragana`:`Katakana`}</h3><div class="cells">`+w.filter(t=>t.script===e).map(e=>`<span class="rowname px">${e.name}</span>`+[...e.layout].map(e=>e===`.`?`<div class="cell gap"></div>`:ue(e)).join(``)).join(``)+`</div></div>`).join(``)}function Y(){let e=w[j.learn.intro];k(`introtitle`).textContent=`New row: ${e.name} (${e.script===`hira`?`hiragana`:`katakana`})`,k(`introgrid`).innerHTML=[...e.layout].map(e=>e===`.`?`<div class="gap"></div>`:`<div ${z(e)} aria-label="${e} ${n[e]}, tap to hear"><span class="kana" lang="ja">${e}</span><span class="px">${n[e]}</span></div>`).join(``),q(`intro`)}k(`introgo`).onclick=()=>{j.learn.intro++,M(),j.learn.intro<j.learn.rows?Y():Z()};function fe(){let e=H,t=h(new Date),r=T(j.learn.rows),i=le(j,r,t,e.recent);e.cur=se(i),e.recent=[i,...e.recent].slice(0,3),e.reverse=(j.learn.cards[i]?.box??0)>=3&&Math.random()<.35;let a=ce(i,r),o=k(`prompt`);k(`where`).textContent=e.cur.where,k(`en`).textContent=``,o.className=e.reverse?`big px`:`big kana`,o.lang=e.reverse?`en`:`ja`,o.textContent=e.reverse?e.cur.romaji:i,k(`opts`).innerHTML=a.map(t=>e.reverse?`<button class="kana opt" lang="ja" data-k="${P(t)}">${P(t)}</button>`:`<button class="opt rom" data-k="${P(n[t])}">${P(n[t])}</button>`).join(``)}function X(){if(H.learn)return fe();let e=H,t=l[B].items;k(`prompt`).className=`big`,k(`prompt`).lang=`en`,e.cur=ae(j,t,h(new Date),e.recent),e.recent=[e.cur.kana,...e.recent].slice(0,3),k(`where`).textContent=e.cur.where,k(`prompt`).textContent=e.cur.romaji,k(`en`).textContent=e.cur.en,k(`opts`).innerHTML=f(e.cur,t).map(e=>`<button class="kana opt" lang="ja" data-k="${P(e)}">${P(e)}</button>`).join(``)}k(`opts`).onclick=e=>{let t=e.target.closest(`button`);if(!t||!H)return;let n=H.cur,r=t.dataset.k===(H.learn&&!H.reverse?n.romaji:n.kana);ie(j,n.kana,r,h(new Date),H.learn?j.learn.cards:j.cards),H.learn&&E(j)&&(H.unlocked=!0),M(),r?H.score++:H.missed.push(n),k(`feedback`).innerHTML=`<span class="${r?`ok`:`no`}">${r?`Yes`:`It was`}: <span class="kana" lang="ja" ${z(n.kana)}>${P(n.kana)}</span> = ${P(n.romaji)}</span>`,L(n.kana),H.unlocked?$():X()};function Z(){if(V===`learn`&&j.learn.intro<j.learn.rows)return Y();H={score:0,missed:[],cur:l[B].items[0],recent:[],end:Date.now()+12e4,timer:0,learn:V===`learn`,reverse:!1,unlocked:!1},k(`feedback`).textContent=``,q(`play`),X(),Q(),H.timer=window.setInterval(Q,250)}function Q(){let e=H,t=Math.max(0,e.end-Date.now());k(`timebar`).style.width=t/1200+`%`,k(`clock`).textContent=`${Math.ceil(t/1e3)}s left · ${e.score} read`,t===0&&$()}function $(){let e=H;clearInterval(e.timer),x(j,h(new Date),e.score),M(),k(`score`).textContent=e.unlocked?`${e.score} read. Round ends early: new row open.`:`${e.score} read in 2 minutes`,k(`newrow`).innerHTML=e.unlocked?`<p class="ok">Row unlocked: ${w[j.learn.rows-1].name}. Start the next round to see it.</p>`:``;let t=[...new Map(e.missed.map(e=>[e.kana,e])).values()];k(`missed`).innerHTML=t.length?`<div class="px">Missed (these come back first)</div><ul>`+t.map(e=>`<li><span class="kana" lang="ja">${P(e.kana)}</span> = ${P(e.romaji)}${e.en?` (${P(e.en)})`:``}</li>`).join(``)+`</ul>`:`No misses.`,H=null,q(`done`),U(),k(`again`).focus()}k(`start`).onclick=Z,k(`again`).onclick=J,K(),W(),U(),R(),J(),`serviceWorker`in navigator&&navigator.serviceWorker.register(`./sw.js`);