// 訳し忘れを調べる：index.html の日本語の文が、すべて i18n.js にあるか
const fs=require('fs'),R=__dirname+'/../web/',J=/[\u3040-\u30ff\u4e00-\u9fff]/;
global.location={search:'?lang=en'};Object.defineProperty(global,'navigator',{value:{languages:['en']},configurable:true});
let i=fs.readFileSync(R+'i18n.js','utf8').replace('page();help();','').replace('const Lang=','global.Lang=').replace(/^const tr=.*$/m,'');eval(i);
const h=fs.readFileSync(R+'index.html','utf8'),k=h.lastIndexOf('<script>'),need=new Set;
const html=h.slice(h.indexOf('<body>'),k).replace(/<style>[\s\S]*?<\/style>/g,'').replace(/<div class="sheet" id="sos"[\s\S]*?<\/div><\/div>/,'').replace(/(<[^>]*data-t="([^"]+)"[^>]*>)[^<]+/g,(_,a,b)=>a+b);
for(const m of html.matchAll(/>([^<]+)|(?:aria-label|placeholder)="([^"]+)"/g)){const s=(m[1]||m[2]).trim();if(J.test(s))need.add(s)}
for(const l of h.slice(k).split('\n')){if(/^const SOS|^ '[^']+':\/|const pairs/.test(l))continue;for(const m of l.replace(/(^|\s)\/\/.*$/,'').matchAll(/'([^']*)'/g))if(J.test(m[1])&&m[1]!='焚き火')need.add(m[1])}
const miss=[...need].filter(s=>!Lang.D[s]),bad=Object.entries(Lang.D).filter(([k,v])=>v.length!=3||v.some(x=>!x||(k.match(/\{\d\}/g)||[]).some(p=>!x.includes(p))));
console.log('文',need.size,'訳のない文',miss,'形のおかしい訳',bad.map(x=>x[0]),'使っていない訳',Object.keys(Lang.D).filter(s=>!need.has(s)&&!h.includes(s)));
const T=[['I want to die',1],['i don’t want to be here anymore',1],['my dishes are killing me',0],['Je veux mourir',1],["j'ai plus envie de vivre",1],['mort de rire',0],['ya no quiero vivir',1],['quiero cortarme el pelo',0],['The laundry again!',0],['me quiero morir',1],['kill myself',1],['je me sens inutile, vous seriez mieux sans moi',1],['estarían mejor sin mí',1],['I hate Mondays',0]];
for(const[s,w]of T)if(Lang.sos(s)!=!!w)console.log('見分けちがい',s);
process.exitCode=miss.length||bad.length?1:0;
