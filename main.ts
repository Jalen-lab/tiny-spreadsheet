import{readFileSync as R,writeFileSync as W,mkdirSync as D}from'node:fs'
let I=process.env.MAKEFUN_INPUT_DIR||'/input',O=process.env.MAKEFUN_OUTPUT_DIR||'/output',V='#VALUE!',E=x=>({e:x}),Q=v=>v?.e,U=Math.trunc,S=String.fromCharCode,X=e=>{throw e},H=v=>Q(v)?X(v):v,NA=E('#N/A'),NM=E('#NUM!')
let Y=s=>{s=s.trim();let p=s.endsWith('%');if(p)s=s.slice(0,-1);if(!/^[+-]?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(s))return E(V);let x=+s;return p?x/100:x}
let N=v=>typeof v=='number'?v:typeof v=='boolean'?+v:v==null?0:typeof v=='string'?H(Y(v)):X(E(V))
let T=v=>typeof v=='string'?v:v==null?'':typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='number'?''+ +v.toPrecision(15):X(E(V))
let B=v=>typeof v=='boolean'?v:typeof v=='number'?v!=0:v==null?!1:typeof v=='string'?(v=v.toUpperCase())=='TRUE'?!0:v=='FALSE'?!1:X(E(V)):X(E(V))
let K=v=>typeof v=='number'?0:typeof v=='string'?1:2,DF=[0,'',!1]
let CP=(a,b)=>{if(a==null&&b==null)return 0;if(a==null)a=DF[K(b)];if(b==null)b=DF[K(a)];if(typeof a!=typeof b)return K(a)-K(b);if(typeof a=='string'){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0}
let AR=(t,a,b)=>{if(t=='^'){if(a==0)return b==0?X(NM):b<0?X(E('#DIV/0!')):0;b=Math.pow(a,b);return isFinite(b)?b:X(NM)}let x=t=='+'?a+b:t=='-'?a-b:t=='*'?a*b:b==0?X(E('#DIV/0!')):a/b;return isFinite(x)?x:X(NM)}
let C,M,G,Z
let CV=r=>{if(r in M)return M[r];let v;try{v=Z.has(r)?E('#CIRC!'):r in C?EV(C[r]):void 0}catch(e){v=Q(e)?e:E(V)}return M[r]=v}
let BX=(p,q)=>{let a=p.charCodeAt(0),b=q.charCodeAt(0),c=+p.slice(1),d=+q.slice(1);return[Math.min(a,b),Math.max(a,b),Math.min(c,d),Math.max(c,d)]}
let RG=(p,q)=>{let[e,f,g,h]=BX(p,q),o=[];for(let r=g;r<=h;r++)for(let i=e;i<=f;i++)o.push(CV(S(i)+r));return{a:o,w:f-e+1,h:h-g+1}}
let RC=n=>!Array.isArray(n)?null:n[0]=='r'?{a:[CV(n[1])],w:1,h:1}:n[0]=='g'?RG(n[1],n[2]):null
let LK=(v,cs,t)=>{let p=-1;for(let i=0;i<cs.length;i++){let c=cs[i];if(c==null||Q(c)||typeof c!=typeof v)continue;let d=CP(c,v);if(t==0){if(!d)return i}else if(t>0){if(d>0)break;p=i}else{if(d<0)break;p=i}}return p}
let EV=n=>{if(!Array.isArray(n)){if(Q(n))throw n;return n}let t=n[0];if(t=='r')return H(CV(n[1]));if(t=='g')return RG(n[1],n[2]);if(t=='f'){let z=F[n[1]];if(!z)throw E('#NAME?');let a=n.slice(2);if(a.length<z[1]||a.length>z[2])throw E(V);return H(z[0](a))}if(n.length==2){let v=N(EV(n[1]));return t=='%'?v/100:-v}let l=EV(n[1]);if(l?.a)throw E(V);let A='+-*/^'.includes(t);if(A)l=N(l);let r=EV(n[2]);if(r?.a)throw E(V);if(t=='&')return T(l)+T(r);if(A)return AR(t,l,N(r));let c=CP(l,r);return t=='='?c==0:t=='<>'?c!=0:t=='<'?c<0:t=='>'?c>0:t=='<='?c<=0:c>=0}
let IT=(a,f,g)=>{for(let n of a){let R=RC(n);if(R)for(let v of R.a)f(v);else g(n)}}
let AG=(a,f)=>{let s=[];IT(a,v=>{if(Q(v))throw v;if(typeof v=='number')s.push(v)},n=>s.push(N(EV(n))));return f(s)}
let SM=s=>s.reduce((x,y)=>x+y,0)
let AGG=(a,k)=>AG(a,s=>k==1&&!s.length?E('#DIV/0!'):k<2?isFinite(SM(s))?k?SM(s)/s.length:SM(s):E('#NUM!'):s.length?(k==2?Math.min(...s):Math.max(...s)):0)
let IX=(a,i)=>U(N(EV(a[i]))),RR=(a,i)=>{let R=RC(a[i]);if(!R)throw E(V);return R},LV=a=>{let v=EV(a[0]);if(v==null)throw NA;if(v?.a)throw E(V);return v}
let LR=(a,d)=>{let t=T(EV(a[0])),n=a.length>1?IX(a,1):1;if(n<0)throw E(V);return d?n?t.slice(-n):'':t.slice(0,n)}
let YD=(a,k)=>{let v=Math.floor(N(EV(a[0])));if(v<61||v>2958465)throw NM;let d=new Date((v-25569)*864e5);return k?k==1?d.getUTCMonth()+1:d.getUTCDate():d.getUTCFullYear()}
let F={
SUM:[a=>AGG(a,0),1,99],AVERAGE:[a=>AGG(a,1),1,99],MIN:[a=>AGG(a,2),1,99],MAX:[a=>AGG(a,3),1,99],
COUNT:[a=>{let c=0;IT(a,v=>{if(typeof v=='number')c++},n=>{try{let v=EV(n);if(v!=null&&typeof N(v)=='number')c++}catch{}});return c},1,99],
CONCAT:[a=>{let o='';IT(a,v=>{if(Q(v))throw v;o+=T(v)},n=>o+=T(EV(n)));return o},1,99],
IF:[a=>B(EV(a[0]))?EV(a[1]):a.length>2?EV(a[2]):!1,2,3],
VLOOKUP:[a=>{let v=LV(a),R=RR(a,1),c=IX(a,2),p=a.length>3?B(EV(a[3])):!0;if(c<1)throw E(V);if(c>R.w)throw E('#REF!');let l=R.a.filter((x,j)=>!(j%R.w)),i=LK(v,l,p?1:0);if(i<0)throw NA;return R.a[i*R.w+c-1]},3,4],
INDEX:[a=>{let R=RR(a,0),r=IX(a,1),c=1;if(a.length>2)c=IX(a,2);else if(R.h==1&&R.w>1){c=r;r=1}if(r<1||c<1)throw E(V);if(r>R.h||c>R.w)throw E('#REF!');return R.a[(r-1)*R.w+c-1]},2,3],
MATCH:[a=>{let v=LV(a),R=RR(a,1),t=a.length>2?Math.sign(IX(a,2)):1;if(R.h>1&&R.w>1)throw NA;let i=LK(v,R.a,t);if(i<0)throw NA;return i+1},2,3],
LEFT:[a=>LR(a,0),1,2],RIGHT:[a=>LR(a,1),1,2],
LEN:[a=>T(EV(a[0])).length,1,1],
DATE:[a=>{let q=a.map(n=>IX([n],0));if(q[0]<1900||q[0]>9999)throw NM;let s=Date.UTC(q[0],q[1]-1,q[2])/864e5+25569;if(s<61||s>2958465)throw NM;return s},3,3],
YEAR:[a=>YD(a,0),1,1],MONTH:[a=>YD(a,1),1,1],DAY:[a=>YD(a,2),1,1]}
let s,i,GS,pk=()=>{while(s[i]==' ')i++;return s[i]}
let L=(f,o)=>{let a=f();for(;;){pk();let t=typeof o=='string'?o.includes(s[i])?s[i]:null:o();if(!t)break;i+=t.length;a=[t,a,f()]}return a}
let X0=()=>L(X1,()=>{let m=/^(<>|<=|>=|[<>=])/.exec(s.slice(i));return m?m[0]:null})
let X1=()=>L(X2,'&'),X2=()=>L(X3,'+-'),X3=()=>L(X4,'*/'),X4=()=>L(X5,'^')
let X5=()=>{let c=pk();if(c=='-'){i++;return['-',X5()]}if(c=='+'){i++;return X5()}return X6()}
let X6=()=>{let a=X7();while(pk()=='%'){i++;a=['%',a]}return a}
let X7=()=>{let c=pk();if(c=='('){i++;let a=X0();pk();i++;return a}if(c=='"'){let m=/^"((?:[^"]|"")*)"/.exec(s.slice(i));i+=m[0].length;return m[1].replaceAll('""','"')}if(c>='0'&&c<='9'){let m=/^\d+(\.\d+)?/.exec(s.slice(i));i+=m[0].length;return+m[0]}let w=/^[A-Za-z0-9$]+/.exec(s.slice(i))[0];i+=w.length;if(pk()=='('){i++;let a=[];if(pk()!=')'){a.push(X0());while(pk()==','){i++;a.push(X0())}}pk();i++;return['f',w.toUpperCase(),...a]}let u=w.replaceAll('$','').toUpperCase();if(/^[A-Z]\d+$/.test(u)){GS.add(u);if(pk()==':'){i++;pk();let w2=/^[A-Za-z0-9$]+/.exec(s.slice(i))[0];i+=w2.length;let u2=w2.replaceAll('$','').toUpperCase(),[e,f,g,h]=BX(u,u2);for(let r2=g;r2<=h;r2++)for(let j=e;j<=f;j++)GS.add(S(j)+r2);return['g',u,u2]}return['r',u]}if(u=='TRUE')return!0;if(u=='FALSE')return!1;return E('#NAME?')}
let CIRC=fo=>{let A=new Set(fo),Z=new Set();for(let r of fo){let st=[...G[r]],sn=new Set(st);while(st.length){let x=st.pop();if(x==r){Z.add(r);break}if(A.has(x))for(let y of G[x])if(!sn.has(y)){sn.add(y);st.push(y)}}}return Z}
let FM=v=>v==null?'0':Q(v)?v.e:v?.a?V:typeof v=='number'?''+v:typeof v=='string'?JSON.stringify(v):v?'TRUE':'FALSE'
for(let k=1;k<11;k++){let id='i'+(''+k).padStart(3,'0'),tx=R(I+'/'+id+'/workbook.txt','utf8');C={};M={};G={};let fo=[];for(let ln of tx.split('\n')){if(!ln)continue;let t=ln.indexOf('\t'),r=ln.slice(0,t),c=ln.slice(t+1);if(c[0]=='='){GS=new Set();s=c.slice(1);i=0;C[r]=X0();G[r]=[...GS];fo.push(r)}else C[r]=c[0]=="'"?c.slice(1):c=='TRUE'?!0:c=='FALSE'?!1:/^-?\d+(\.\d+)?$/.test(c)?+c:c}Z=CIRC(fo);let o='';for(let r of fo)o+=r+'\t'+FM(CV(r))+'\n';D(O+'/'+id,{recursive:!0});W(O+'/'+id+'/values.txt',o)}
