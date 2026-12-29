// 空：実際の時刻から、太陽の高さ・月の位置・月の満ち欠けを計算する。
// 位置情報は使わず、経度は端末の時差から、緯度は36度（日本の中ほど）とみなす。
// 北米の時間帯は、その地域の代表的な都市の緯度・経度を使う。
const Sky=(()=>{
const r=Math.PI/180,{sin,cos,tan,asin,acos,atan2,PI}=Math,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),sm=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)};
const Z={'New_York':[40.7,-74],Detroit:[42.3,-83],Toronto:[43.7,-79.4],Montreal:[45.5,-73.6],Halifax:[44.6,-63.6],Moncton:[46.1,-64.8],St_Johns:[47.6,-52.7],Chicago:[41.9,-87.6],Winnipeg:[49.9,-97.1],Regina:[50.4,-104.6],Denver:[39.7,-105],Boise:[43.6,-116.2],Edmonton:[52.5,-113.8],Phoenix:[33.4,-112],Los_Angeles:[35.5,-119],Vancouver:[49.2,-123.1],Whitehorse:[60.7,-135],Anchorage:[61.2,-149.9],Honolulu:[21.3,-157.9],Puerto_Rico:[18.4,-66.1]},zn=(Intl.DateTimeFormat().resolvedOptions().timeZone||'').split('/').pop(),at0=Z[zn];
const wrap=x=>x-2*PI*Math.round(x/2/PI),LAT=(at0?at0[0]:36)*r,Y=new Date().getFullYear(),off=-Math.max(new Date(Y,0,1).getTimezoneOffset(),new Date(Y,6,1).getTimezoneOffset()),LON=(at0?at0[1]:off==540?138:off/4)*r,E=23.44*r;
const eq=(l,b)=>({ra:atan2(sin(l)*cos(E)-tan(b)*sin(E),cos(l)),de:asin(sin(b)*cos(E)+cos(b)*sin(E)*sin(l))});
const place=(d,q)=>{const H=wrap((280.16+360.9856235*d)*r+LON-q.ra);return{H,alt:asin(sin(LAT)*sin(q.de)+cos(LAT)*cos(q.de)*cos(H)),half:acos(cl(-tan(LAT)*tan(q.de),-1,1))}};
function raw(ms){const d=ms/864e5-10957.5,M=(357.5291+.98560028*d)*r,ls=M+(1.9148*sin(M)+.02*sin(2*M)+282.9372)*r,mm=(134.963+13.064993*d)*r,lm=(218.316+13.176396*d)*r+6.289*r*sin(mm),b=5.128*r*sin((93.272+13.22935*d)*r);
 const s=place(d,eq(ls,0)),m=place(d,eq(lm,b));return{sun:s.alt/r,east:s.H<0,moon:m.alt/r,u:.5+.5*m.H/Math.max(.2,m.half),ph:((wrap(lm-ls)/2/PI)+1)%1,hour:(ms/36e5+off/60)%24}}
// ms=null なら、いつも同じ月夜
function at(ms){const a=ms==null?{sun:-40,east:false,moon:42,u:.36,ph:.40,hour:0}:raw(ms),up=sm(-1.5,3,a.moon),il=(1-cos(a.ph*2*PI))/2,s=a.sun;
 return{...a,il,day:.05*sm(-14,-5,s)+.30*sm(-7,1,s)+.65*sm(-1,16,s),dusk:sm(-13,-3,s)*(1-sm(1,13,s)),side:a.east?-1:1,star:1-sm(-14,-5,s),up,ml:.74+.26*il*up}}
// 月を画面のどこに描くか（狭い画面でも見えるよう、動く幅は画面に合わせてちぢめる）
const xy=(a,w,X,Yy,S)=>{const l=-X/S/2.3,q=(w-X)/S/2.3,t=(Yy/S-.52)/2.3;return[l+(q-l)*(.06+.88*cl(a.u)),t*(.10+.66*Math.pow(cl(sin(a.moon*r)/sin(80*r)),.8))-(1-a.up)*.06]};
const diff=(a,b)=>Math.abs(a.sun-b.sun)*(a.day+b.day+a.dusk+b.dusk>.02?1:0)/.6+Math.abs(a.u-b.u)*(a.up+b.up>0?1:0)/.004+Math.abs(a.up-b.up)*8+(Math.abs(a.hour-b.hour)>.4?1:0);
return{at,xy,diff}})();
