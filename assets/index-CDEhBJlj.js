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
`).map(e=>{let[t,n,r,i,a]=e.split(`|`);return{kana:t,romaji:n,en:r,where:i,tags:a?a.split(`,`):[]}}),s=e=>/[゠-ヿ]/.test(e),c=Object.keys(n).map(e=>({kana:e,romaji:n[e],en:``,where:s(e)?`Katakana`:`Hiragana`,tags:[]})),l={hira:{name:`Hiragana words`,items:o.filter(e=>!s(e.kana))},kata:{name:`Katakana words`,items:o.filter(e=>s(e.kana))},mixed:{name:`Mixed words`,items:o},trip:{name:`Trip words`,items:o.filter(e=>e.tags.includes(`trip`))},single:{name:`Single kana`,items:c}},u=`シツ.ソン.ワウフ.クタケ.コユロ.チテ.ルレ.ヌスマ.ノメ.ナメ.ねれわ.ぬめ.はほ.るろ.さきち.いり.あおめ.たな.こに.ちら.うつ.しつ.へく.かが.きぎ.くぐ.けげ.こご.さざ.しじ.すず.せぜ.そぞ.ただ.てで.とど.はばぱ.ひびぴ.ふぶぷ.へべぺ.ほぼぽ.やゃ.ゆゅ.よょ`.split(`.`),d=e=>{let t=new Set;for(let n of u)for(let r of[n,[...n].map(i).join(``)])if(r.includes(e))for(let n of r)n!==e&&t.add(n);return[...t]},f=e=>{try{return a(e)}catch{return null}};function p(e,t,n=Math.random){let r=new Set,i=[...e.kana];i.forEach((e,t)=>{for(let n of d(e))r.add(i.map((e,r)=>r===t?n:e).join(``));`ーっッ`.includes(e)&&r.add(i.filter((e,n)=>n!==t).join(``))});let a=m([...r].filter(t=>{let n=f(t);return n!==null&&n!==e.romaji}),n).slice(0,3),o=m(t.filter(t=>t.romaji!==e.romaji&&s(t.kana)===s(e.kana)&&!a.includes(t.kana)),n);for(;a.length<3&&o.length;)a.push(o.pop().kana);return m([e.kana,...a],n)}function m(e,t=Math.random){for(let n=e.length-1;n>0;n--){let r=Math.floor(t()*(n+1));[e[n],e[r]]=[e[r],e[n]]}return e}var h=e=>String(e).padStart(2,`0`),g=e=>`${e.getFullYear()}-${h(e.getMonth()+1)}-${h(e.getDate())}`,_=(e,t)=>{let n=new Date(e+`T12:00:00`);return n.setDate(n.getDate()+t),g(n)},v=[[0,`Hamlet`],[50,`Village`],[200,`Town`],[500,`City`],[1e3,`Kingdom`]],y=e=>v.filter(t=>e>=t[0]).length,b=[0,1,2,4,8,16],x=()=>({days:{},streak:0,lastGoal:null,best:0,total:0,cards:{}});function S(e,t,n,r){let i=n?Math.min((e.cards[t]?.box??0)+1,5):1;e.cards[t]={box:i,due:n?_(r,b[i]):r}}var C=(e,t,n)=>t.filter(t=>e.cards[t.kana]&&e.cards[t.kana].due<=n);function w(e,t,n,r,i=Math.random){let a=t.filter(e=>!r.includes(e.kana)),o=a.length?a:t,s=C(e,o,n);if(s.length){let t=Math.min(...s.map(t=>e.cards[t.kana].box));return T(s.filter(n=>e.cards[n.kana].box===t),i)}let c=o.filter(t=>!e.cards[t.kana]);return T(c.length?c:o,i)}var T=(e,t)=>e[Math.floor(t()*e.length)];function E(e,t,n){e.days[t]=(e.days[t]||0)+1,e.total+=n,e.best=Math.max(e.best,n),e.days[t]===5&&(e.streak=e.lastGoal===_(t,-1)?e.streak+1:1,e.lastGoal=t)}var D=(e,t)=>e.lastGoal===t||e.lastGoal===_(t,-1)?e.streak:0,O=e=>document.getElementById(e),k=`kana-sprint-pwa-v1`,A;try{A=Object.assign(x(),JSON.parse(localStorage.getItem(k)||`null`)||{})}catch{A=x()}var j=()=>{try{localStorage.setItem(k,JSON.stringify(A))}catch{}},M=null;try{M=e(localStorage,location.search)}catch{}location.search.includes(`trip=`)&&history.replaceState(null,``,location.pathname);var N=e=>e.replace(/[&<>"]/g,e=>`&#${e.charCodeAt(0)};`),P=`hira`,F=null;function I(){let e=g(new Date),t=y(A.total);O(`rank`).textContent=`Rank ${t} · ${v[t-1][1]}`+(t<5?` · next at ${v[t][0]} read`:``),O(`today`).textContent=new Date().toLocaleDateString(`en-US`,{weekday:`short`,month:`short`,day:`numeric`});let n=D(A,e);O(`streak`).textContent=`Streak ${n} day${n===1?``:`s`}`;let r=M?Math.ceil((+new Date(M+`T00:00:00`)-new Date(e+`T00:00:00`))/864e5):0;O(`ship`).textContent=M?r>0?`Ship sails in ${r} days`:`Trip time`:``,O(`rounds`).textContent=`Rounds today ${A.days[e]||0} / 5`;let i=[...Array(7)].map((t,n)=>_(e,n-6));O(`lanterns`).innerHTML=i.map(e=>`<div class="lan${(A.days[e]||0)>=5?` lit`:``}" title="${e}: ${A.days[e]||0} rounds"></div>`).join(``),O(`lanlabels`).innerHTML=i.map(e=>`<span>${`SMTWTFS`[new Date(e+`T12:00:00`).getDay()]}</span>`).join(``),O(`due`).textContent=`Reviews due ${C(A,l.mixed.items.concat(l.single.items),e).length}`,O(`best`).textContent=`Best round ${A.best}`,O(`total`).textContent=`Words read ${A.total}`}function L(){O(`sets`).innerHTML=Object.entries(l).map(([e,t])=>`<button data-set="${e}" aria-pressed="${e===P}">${t.name}</button>`).join(``)}O(`sets`).onclick=e=>{let t=e.target.closest(`button`);t&&(P=t.dataset.set,L())};var R=e=>{for(let t of[`pick`,`play`,`done`])O(t).hidden=t!==e};function z(){let e=F,t=l[P].items;e.cur=w(A,t,g(new Date),e.recent),e.recent=[e.cur.kana,...e.recent].slice(0,3),O(`where`).textContent=e.cur.where,O(`prompt`).textContent=e.cur.romaji,O(`en`).textContent=e.cur.en,O(`opts`).innerHTML=p(e.cur,t).map(e=>`<button class="kana opt" lang="ja" data-k="${N(e)}">${N(e)}</button>`).join(``)}O(`opts`).onclick=e=>{let t=e.target.closest(`button`);if(!t||!F)return;let n=F.cur,r=t.dataset.k===n.kana;S(A,n.kana,r,g(new Date)),j(),r?F.score++:F.missed.push(n),O(`feedback`).innerHTML=`<span class="${r?`ok`:`no`}">${r?`Yes`:`It was`}: <span class="kana" lang="ja">${N(n.kana)}</span> = ${N(n.romaji)}</span>`,z()};function B(){let e=F,t=Math.max(0,e.end-Date.now());O(`timebar`).style.width=t/1200+`%`,O(`clock`).textContent=`${Math.ceil(t/1e3)}s left · ${e.score} read`,t===0&&V()}function V(){let e=F;clearInterval(e.timer),E(A,g(new Date),e.score),j(),O(`score`).textContent=`${e.score} read in 2 minutes`;let t=[...new Map(e.missed.map(e=>[e.kana,e])).values()];O(`missed`).innerHTML=t.length?`<div class="px">Missed (these come back first)</div><ul>`+t.map(e=>`<li><span class="kana" lang="ja">${N(e.kana)}</span> = ${N(e.romaji)}${e.en?` (${N(e.en)})`:``}</li>`).join(``)+`</ul>`:`No misses.`,F=null,R(`done`),I(),O(`again`).focus()}O(`start`).onclick=function(){F={score:0,missed:[],cur:l[P].items[0],recent:[],end:Date.now()+12e4,timer:0},O(`feedback`).textContent=``,R(`play`),z(),B(),F.timer=window.setInterval(B,250)},O(`again`).onclick=()=>{R(`pick`)},L(),I(),`serviceWorker`in navigator&&navigator.serviceWorker.register(`./sw.js`);