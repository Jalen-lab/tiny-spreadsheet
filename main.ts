import{mkdirSync as A,readdirSync as B,readFileSync as C,writeFileSync as D}from'node:fs';
const e=process.env,I=e.MAKEFUN_INPUT_DIR??'/input',O=e.MAKEFUN_OUTPUT_DIR??'/output';
const E=e=>({e}),Z=v=>v&&typeof v=='object',th=v=>{if(Z(v))throw v;return v;};
const T=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![\w.(])|([A-Za-z]\w*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const a=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function P(s){
let t=[],m,i=0;T.lastIndex=0;while(T.lastIndex<s.length&&(m=T.exec(s)))t.push(m);
const o=v=>t[i]?.[5]===v;
const q=()=>{let u=t[i++];if(!u)return['l',E('#VALUE!')];if(u[1])return['l',+u[1]];
if(u[2])return['l',u[2].slice(1,-1).replaceAll('""','"')];
if(u[3]){let y=u[3].replaceAll('$','').split(':').map(a),[g,h]=y;h=h||g;return['g',[Math.min(g[0],h[0]),Math.min(g[1],h[1]),Math.max(g[0],h[0]),Math.max(g[1],h[1])],y.length===1];}
if(u[4]){let w=u[4].toUpperCase(),z=[];if(!o('('))return['l',w==='TRUE'?true:w==='FALSE'?false:E('#NAME?')];for(i++;!o(')');o(',')&&i++)z.push(ex(0));i++;return['f',w,z];}
let x=ex(0);i++;return x;};
const pc=()=>{let x=q();for(;o('%');i++)x=['p',x];return x;};
const un=()=>o('-')|o('+')?['n',t[i++][5],un()]:pc();
const ex=l=>{if(l>4)return un();let x=ex(l+1),o=['=<><=>=','&','+-','*/','^'][l];while(t[i]&&o.includes(t[i][5]))x=['b',t[i++][5],x,ex(l+1)];return x;};
return ex(0);}
const M=/^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?%?$/i;
const N=v=>{if(Z(v))throw v;if(typeof v=='number')return v;if(typeof v=='boolean')return v?1:0;if(v===null)return 0;let s=v.trim();if(!M.test(s))throw E('#VALUE!');return s.endsWith('%')?+s.slice(0,-1)/100:+s;};
const S=v=>{if(Z(v))throw v;return typeof v=='string'?v:v===null?'':typeof v=='boolean'?(v?'TRUE':'FALSE'): +v.toPrecision(15)+'';};
const W=v=>{if(Z(v))throw v;if(typeof v=='boolean')return v;if(typeof v=='number')return v!==0;if(v===null)return false;v=v.toLowerCase();if(v==='true')return true;if(v==='false')return false;throw E('#VALUE!');};
const K={number:0,string:'',boolean:false};
const U=(x,y)=>{x??=K[typeof y]??0;y??=K[typeof x];let a=typeof x,b=typeof y;if(a!==b)return a==='number'?-1:a==='string'?(b==='number'?1:-1):1;if(a==='string'){x=x.toLowerCase();y=y.toLowerCase();}return x<y?-1:x>y?1:0;};
const L=(v,l,t)=>{let n=-1;for(let k=0;k<l.length;k++){let x=l[k];if(x===null||Z(x)||typeof x!==typeof v)continue;let c=U(x,v);if(t===0){if(!c)return k;}else{if(t>0?c>0:c<0)break;n=k;}}return n;};
const ck=(y,a,b)=>{if(y.length<a|y.length>b)throw E('#VALUE!');};
function wb(t){
let cs=new Map(),od=[];
let fk=[];
for(let l of t.split('\n')){if(!l)continue;let[r,s]=l.split('\t'),p=a(r),x={},k=p[1]*32+p[0];
if(s[0]==='='){x.ast=P(s.slice(1));od.push(r);fk.push(k);}else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
cs.set(k,x);}
let ed=new Map();
for(let k of fk){let s=new Set();
const wk=n=>{if(!Array.isArray(n))return;if(n[0]==='g'){let q=n[1];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++){let k2=r*32+c,x=cs.get(k2);if(x&&x.ast)s.add(k2);}return;}for(let c of n)if(Array.isArray(c))wk(c);};
wk(cs.get(k).ast);ed.set(k,s);}
let cy=new Set();
const c2=k=>{let sn=new Set([k]),st=[...ed.get(k)];while(st.length){let n=st.pop();if(n===k)return 1;if(!sn.has(n)){sn.add(n);st.push(...ed.get(n));}}return 0;};
for(let k of fk)if(c2(k))cy.add(k);
const gt=(c,r)=>{let k=r*32+c,x=cs.get(k);if(!x||!x.ast)return x?x.v:null;if(cy.has(k))return E('#CIRC!');if('v' in x)return x.v;try{x.v=ev(x.ast);}catch(e){x.v=e?.e?e:E('#VALUE!');}return x.v;};
const eN=n=>Math.trunc(N(ev(n)));
const rc=n=>n[0]==='g'?n[1]:null;
const al=q=>{let o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(gt(c,r));return o;};
const rN=y=>{let o=[];for(let n of y){let q=rc(n);
if(q){for(let v of al(q)){if(Z(v))throw v;if(typeof v==='number')o.push(v);}}
else o.push(N(ev(n)));}return o;};
const aU=y=>{let n=rN(y),s=0;for(let x of n){s+=x;if(!isFinite(s))throw E('#NUM!');}return[s,n.length];};
const pt=(y,k)=>{ck(y,1,1);let s=Math.floor(N(ev(y[0])));return s>=61&&s<=2958465?new Date((s-25569)*864e5).toISOString().slice(0,10).split('-').map(Number)[k]:E('#NUM!');};
const sd=(y,l)=>{ck(y,1,2);let s=S(ev(y[0])),n=1;
if(y[1])n=eN(y[1]);if(n<0)throw E('#VALUE!');return l?s.slice(0,n):n?s.slice(-n):'';};
const H={
SUM:y=>{ck(y,1,99);return aU(y)[0];},
AVERAGE:y=>{ck(y,1,99);let r=aU(y);if(!r[1])throw E('#DIV/0!');return r[0]/r[1];},
MIN:y=>{ck(y,1,99);let n=rN(y);return n.length?Math.min(...n):0;},MAX:y=>{ck(y,1,99);let n=rN(y);return n.length?Math.max(...n):0;},
COUNT:y=>{ck(y,1,99);let n=0;
for(let x of y){let q=rc(x);if(q){for(let v of al(q))if(typeof v==='number')n++;}
else{let v=ev(x);if(Z(v))continue;if(typeof v==='string'?M.test(v.trim()):typeof v==='number'||typeof v==='boolean')n++;}}
return n;},
IF:y=>{ck(y,2,3);return W(ev(y[0]))?ev(y[1]):y[2]?ev(y[2]):false;},
VLOOKUP:y=>{ck(y,3,4);let v=th(ev(y[0]));if(v===null)throw E('#N/A');
let q=rc(y[1]);if(!q)throw E('#VALUE!');let c=eN(y[2]),t=true;
if(y[3])t=W(ev(y[3]));
if(c<1)throw E('#VALUE!');if(c>q[2]-q[0]+1)throw E('#REF!');
let k=L(v,al([q[0],q[1],q[0],q[3]]),t?1:0);if(k<0)throw E('#N/A');return gt(q[0]+c-1,q[1]+k);},
INDEX:y=>{ck(y,2,3);let q=rc(y[0]);if(!q)throw E('#VALUE!');
let r=1,c=eN(y[1]);if(y.length===3){r=c;c=eN(y[2]);}else if(!(q[1]===q[3]&&q[2]>q[0])){r=c;c=1;}
if(r<1|c<1)throw E('#VALUE!');if(r>q[3]-q[1]+1|c>q[2]-q[0]+1)throw E('#REF!');return gt(q[0]+c-1,q[1]+r-1);},
MATCH:y=>{ck(y,2,3);let v=th(ev(y[0]));if(v===null)throw E('#N/A');
let q=rc(y[1]);if(!q)throw E('#VALUE!');let t=1;
if(y[2])t=Math.sign(eN(y[2]));
if(q[3]>q[1]&q[2]>q[0])throw E('#N/A');
let k=L(v,al(q),t);return k<0?E('#N/A'):k+1;},
CONCAT:y=>{ck(y,1,99);let s='';
for(let n of y){let q=rc(n);if(q){for(let v of al(q))s+=S(v);}else s+=S(ev(n));}
return s;},
LEFT:y=>sd(y,1),RIGHT:y=>sd(y,0),
LEN:y=>{ck(y,1,1);return S(ev(y[0])).length;},
DATE:y=>{ck(y,3,3);let a=eN(y[0]),b=eN(y[1]),d=eN(y[2]);
if(a<1900|a>9999)throw E('#NUM!');let T=a*12+b-1,yy=Math.floor(T/12),mm=T-yy*12+1,d2=yy>=0&&yy<100?400:0,s=Date.UTC(yy+d2,mm-1,1)/864e5-d2*146097/400+d-1+25569;return s>=61&&s<=2958465?s:E('#NUM!');},
YEAR:y=>pt(y,0),MONTH:y=>pt(y,1),DAY:y=>pt(y,2)};
function ev(n){
let k=n[0];
if(k==='l')return n[1];
if(k==='g')return n[2]?gt(n[1][0],n[1][1]):E('#VALUE!');
if(k==='n'){if(n[1]==='+')return ev(n[2]);return-N(ev(n[2]))||0;}
if(k==='p')return N(ev(n[1]))/100;
if(k==='f')return H[n[1]]?H[n[1]](n[2]):E('#NAME?');
let a=th(ev(n[2])),b=th(ev(n[3])),o=n[1];
if(o==='&')return S(a)+S(b);
if('=<><=>='.includes(o)){let c=U(a,b);return o==='='?!c:o==='<>'?!!c:o==='<'?c<0:o==='>'?c>0:o==='<='?c<1:c>-1;}
let x=N(a),y=N(b),r;
if(o==='/'){if(y===0)throw E('#DIV/0!');}
else if(o==='^'){if(x===0&y===0)throw E('#NUM!');if(x===0&y<0)throw E('#DIV/0!');}
r=o==='+'?x+y:o==='-'?x-y:o==='*'?x*y:o==='/'?x/y:x**y;
if(!isFinite(r))throw E('#NUM!');return r;}
const fm=v=>v===null?'0':Z(v)?v.e:typeof v==='string'?JSON.stringify(v):typeof v==='boolean'?(v?'TRUE':'FALSE'):v||0;
return od.map(r=>{let p=a(r);return r+'\t'+fm(gt(p[0],p[1]))+'\n';}).join('');}
for(let id of B(I)){
A(O+'/'+id,{recursive:true});
D(O+'/'+id+'/values.txt',wb(C(I+'/'+id+'/workbook.txt','utf8')));}
