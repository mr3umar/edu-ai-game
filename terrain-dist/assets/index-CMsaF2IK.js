const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./comparison-DccOAQlv.js","./comparison-BSnF33kh.css"])))=>i.map(i=>d[i]);
(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const Ju="modulepreload",zu=function(i,t){return new URL(i,t).href},Xc={},ic=function(t,e,n){let s=Promise.resolve();if(e&&e.length>0){let l=function(h){return Promise.all(h.map(u=>Promise.resolve(u).then(f=>({status:"fulfilled",value:f}),f=>({status:"rejected",reason:f}))))};const o=document.getElementsByTagName("link"),a=document.querySelector("meta[property=csp-nonce]"),c=a?.nonce||a?.getAttribute("nonce");s=l(e.map(h=>{if(h=zu(h,n),h in Xc)return;Xc[h]=!0;const u=h.endsWith(".css"),f=u?'[rel="stylesheet"]':"";if(n)for(let A=o.length-1;A>=0;A--){const w=o[A];if(w.href===h&&(!u||w.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${h}"]${f}`))return;const d=document.createElement("link");if(d.rel=u?"stylesheet":Ju,u||(d.as="script"),d.crossOrigin="",d.href=h,c&&d.setAttribute("nonce",c),document.head.appendChild(d),u)return new Promise((A,w)=>{d.addEventListener("load",A),d.addEventListener("error",()=>w(new Error(`Unable to preload CSS for ${h}`)))})}))}function r(o){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=o,window.dispatchEvent(a),!a.defaultPrevented)throw o}return s.then(o=>{for(const a of o||[])a.status==="rejected"&&r(a.reason);return t().catch(r)})};const sc="187",ds={ROTATE:0,DOLLY:1,PAN:2},us={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Yu=0,Kc=1,Wu=2,zs=1,Xu=2,Gs=3,Li=0,rn=1,ye=2,As=0,Ys=1,ao=2,jc=3,qc=4,Ku=5,hs=100,ju=101,qu=102,Zu=103,$u=104,tf=200,ef=201,nf=202,sf=203,Eh=204,wh=205,rf=206,of=207,af=208,cf=209,lf=210,hf=211,uf=212,ff=213,df=214,ca=0,la=1,ha=2,Zs=3,ua=4,fa=5,da=6,Aa=7,Mh=0,Af=1,pf=2,ii=0,xh=1,vh=2,Ch=3,Sh=4,Bh=5,Dh=6,Rh=7,bh=300,Es=301,$s=302,Zr=303,Ro=304,ws=1e3,ei=1001,co=1002,Ve=1003,gf=1004,Mr=1005,Pe=1006,bo=1007,Pn=1008,mf=1008,pn=1009,Qh=1010,yh=1011,tr=1012,rc=1013,Yn=1014,vn=1015,Dn=1016,oc=1017,ac=1018,Ms=1020,Th=35902,_h=35899,Uh=1021,Ph=1022,Fn=1023,vi=1026,wi=1027,Mo=1028,cc=1029,Ii=1030,lc=1031,hc=1033,$r=33776,to=33777,eo=33778,no=33779,pa=35840,ga=35841,ma=35842,Ea=35843,wa=36196,Ma=37492,xa=37496,va=37488,Ca=37489,lo=37490,Sa=37491,Ba=37808,Da=37809,Ra=37810,ba=37811,Qa=37812,ya=37813,Ta=37814,_a=37815,Ua=37816,Pa=37817,Fa=37818,La=37819,Ia=37820,Oa=37821,Na=36492,Ga=36494,ka=36495,Ha=36283,Va=36284,ho=36285,Ja=36286,Ef=3200,za=0,wf=1,pi="",He="srgb",er="srgb-linear",uo="linear",ge="srgb",Qo=7680,Mf=519,xf=512,vf=513,Cf=514,Fh=515,Sf=516,Bf=517,Lh=518,Ih=519,Oh=35044,Df=35048,Zc="300 es",Ln=2e3,nr=2001;function Rf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ir(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function bf(){const i=ir("canvas");return i.style.display="block",i}const $c={};function fo(...i){const t="THREE."+i.shift();console.log(t,...i)}function Nh(i){const t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function zt(...i){i=Nh(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function he(...i){i=Nh(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ps(...i){const t=i.join(" ");t in $c||($c[t]=!0,zt(...i))}function Qf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const yf={[ca]:ca,[ha]:da,[ua]:ua,[Zs]:fa,[la]:la,[da]:ha,[Aa]:Aa,[fa]:Zs};class Di{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const Xe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let tl=1234567;const Ws=Math.PI/180,sr=180/Math.PI;function ri(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Xe[i&255]+Xe[i>>8&255]+Xe[i>>16&255]+Xe[i>>24&255]+"-"+Xe[t&255]+Xe[t>>8&255]+"-"+Xe[t>>16&15|64]+Xe[t>>24&255]+"-"+Xe[e&63|128]+Xe[e>>8&255]+"-"+Xe[e>>16&255]+Xe[e>>24&255]+Xe[n&255]+Xe[n>>8&255]+Xe[n>>16&255]+Xe[n>>24&255]).toLowerCase()}function Zt(i,t,e){return Math.max(t,Math.min(e,i))}function uc(i,t){return(i%t+t)%t}function Tf(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function _f(i,t,e){return i!==t?(e-i)/(t-i):0}function Xs(i,t,e){return(1-e)*i+e*t}function Uf(i,t,e,n){return Xs(i,t,1-Math.exp(-e*n))}function Pf(i,t=1){return t-Math.abs(uc(i,t*2)-t)}function Ff(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Lf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function If(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Of(i,t){return i+Math.random()*(t-i)}function Nf(i){return i*(.5-Math.random())}function Gf(i){i!==void 0&&(tl=i);let t=tl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function kf(i){return i*Ws}function Hf(i){return i*sr}function Vf(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Jf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Gh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function zf(i,t,e,n,s){const r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),d=r((n-t)/2),A=o((n-t)/2);switch(s){case"XYX":i.set(a*h,c*u,c*f,a*l);break;case"YZY":i.set(c*f,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*f,a*h,a*l);break;case"XZX":i.set(a*h,c*A,c*d,a*l);break;case"YXY":i.set(c*d,a*h,c*A,a*l);break;case"ZYZ":i.set(c*A,c*d,a*h,a*l);break;default:zt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function xo(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function fc(i,t){if(t.constructor===Float32Array)return i;const e=xo(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function dc(i,t){if(t.constructor===Float32Array)return i;const e=xo(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}const ee={DEG2RAD:Ws,RAD2DEG:sr,generateUUID:ri,clamp:Zt,euclideanModulo:uc,mapLinear:Tf,inverseLerp:_f,lerp:Xs,damp:Uf,pingpong:Pf,smoothstep:Ff,smootherstep:Lf,randInt:If,randFloat:Of,randFloatSpread:Nf,seededRandom:Gf,degToRad:kf,radToDeg:Hf,isPowerOfTwo:Vf,ceilPowerOfTwo:Jf,floorPowerOfTwo:Gh,setQuaternionFromProperEuler:zf,normalize:dc,denormalize:fc},Uc=class Uc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Zt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Uc.prototype.isVector2=!0;let lt=Uc;class be{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],A=r[o+2],w=r[o+3];if(u!==w||c!==f||l!==d||h!==A){let g=c*f+l*d+h*A+u*w;g<0&&(f=-f,d=-d,A=-A,w=-w,g=-g);let p=1-a;if(g<.9995){const x=Math.acos(g),M=Math.sin(x);p=Math.sin(p*x)/M,a=Math.sin(a*x)/M,c=c*p+f*a,l=l*p+d*a,h=h*p+A*a,u=u*p+w*a}else{c=c*p+f*a,l=l*p+d*a,h=h*p+A*a,u=u*p+w*a;const x=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=x,l*=x,h*=x,u*=x}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],A=r[o+3];return t[e]=a*A+h*u+c*d-l*f,t[e+1]=c*A+h*f+l*u-a*d,t[e+2]=l*A+h*d+a*f-c*u,t[e+3]=h*A-a*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),f=c(n/2),d=c(s/2),A=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*A,this._y=l*d*u-f*h*A,this._z=l*h*A+f*d*u,this._w=l*h*u-f*d*A;break;case"YXZ":this._x=f*h*u+l*d*A,this._y=l*d*u-f*h*A,this._z=l*h*A-f*d*u,this._w=l*h*u+f*d*A;break;case"ZXY":this._x=f*h*u-l*d*A,this._y=l*d*u+f*h*A,this._z=l*h*A+f*d*u,this._w=l*h*u-f*d*A;break;case"ZYX":this._x=f*h*u-l*d*A,this._y=l*d*u+f*h*A,this._z=l*h*A-f*d*u,this._w=l*h*u+f*d*A;break;case"YZX":this._x=f*h*u+l*d*A,this._y=l*d*u+f*h*A,this._z=l*h*A-f*d*u,this._w=l*h*u-f*d*A;break;case"XZY":this._x=f*h*u-l*d*A,this._y=l*d*u-f*h*A,this._z=l*h*A+f*d*u,this._w=l*h*u+f*d*A;break;default:zt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>u){const d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){const d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{const d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Zt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){const l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Pc=class Pc{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(el.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(el.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return yo.copy(this).projectOnVector(t),this.sub(yo)}reflect(t){return this.sub(yo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Zt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Pc.prototype.isVector3=!0;let L=Pc;const yo=new L,el=new be,Fc=class Fc{constructor(t,e,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],A=n[8],w=s[0],g=s[3],p=s[6],x=s[1],M=s[4],E=s[7],v=s[2],C=s[5],m=s[8];return r[0]=o*w+a*x+c*v,r[3]=o*g+a*M+c*C,r[6]=o*p+a*E+c*m,r[1]=l*w+h*x+u*v,r[4]=l*g+h*M+u*C,r[7]=l*p+h*E+u*m,r[2]=f*w+d*x+A*v,r[5]=f*g+d*M+A*C,r[8]=f*p+d*E+A*m,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,A=e*u+n*f+s*d;if(A===0)return this.set(0,0,0,0,0,0,0,0,0);const w=1/A;return t[0]=u*w,t[1]=(s*l-h*n)*w,t[2]=(a*n-s*o)*w,t[3]=f*w,t[4]=(h*e-s*c)*w,t[5]=(s*r-a*e)*w,t[6]=d*w,t[7]=(n*c-l*e)*w,t[8]=(o*e-n*r)*w,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return ps("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(To.makeScale(t,e)),this}rotate(t){return ps("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(To.makeRotation(-t)),this}translate(t,e){return ps("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(To.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Fc.prototype.isMatrix3=!0;let Wt=Fc;const To=new Wt,nl=new Wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),il=new Wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Yf(){const i={enabled:!0,workingColorSpace:er,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ge&&(s.r=si(s.r),s.g=si(s.g),s.b=si(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ge&&(s.r=gs(s.r),s.g=gs(s.g),s.b=gs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===pi?uo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[er]:{primaries:t,whitePoint:n,transfer:uo,toXYZ:nl,fromXYZ:il,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:He},outputColorSpaceConfig:{drawingBufferColorSpace:He}},[He]:{primaries:t,whitePoint:n,transfer:ge,toXYZ:nl,fromXYZ:il,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:He}}}),i}const oe=Yf();function si(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function gs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Ji;class Wf{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ji===void 0&&(Ji=ir("canvas")),Ji.width=t.width,Ji.height=t.height;const s=Ji.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ji}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ir("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=si(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(si(e[n]/255)*255):e[n]=si(e[n]);return{data:e,width:t.width,height:t.height}}else return zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Xf=0;class Ac{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Xf++}),this.uuid=ri(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(_o(s[o].image)):r.push(_o(s[o]))}else r=_o(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function _o(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Wf.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(zt("Texture: Unable to serialize Texture."),{})}let Kf=0;const Uo=new L;class Je extends Di{constructor(t=Je.DEFAULT_IMAGE,e=Je.DEFAULT_MAPPING,n=ei,s=ei,r=Pe,o=Pn,a=Fn,c=pn,l=Je.DEFAULT_ANISOTROPY,h=pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Kf++}),this.uuid=ri(),this.name="",this.source=new Ac(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new lt(0,0),this.repeat=new lt(1,1),this.center=new lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Wt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Uo).x}get height(){return this.source.getSize(Uo).y}get depth(){return this.source.getSize(Uo).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){zt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==bh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ws:t.x=t.x-Math.floor(t.x);break;case ei:t.x=t.x<0?0:1;break;case co:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ws:t.y=t.y-Math.floor(t.y);break;case ei:t.y=t.y<0?0:1;break;case co:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Je.DEFAULT_IMAGE=null;Je.DEFAULT_MAPPING=bh;Je.DEFAULT_ANISOTROPY=1;const Lc=class Lc{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],A=c[9],w=c[2],g=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-w)<.01&&Math.abs(A-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+w)<.1&&Math.abs(A+g)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(l+1)/2,E=(d+1)/2,v=(p+1)/2,C=(h+f)/4,m=(u+w)/4,S=(A+g)/4;return M>E&&M>v?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=C/n,r=m/n):E>v?E<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),n=C/s,r=S/s):v<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(v),n=m/r,s=S/r),this.set(n,s,r,e),this}let x=Math.sqrt((g-A)*(g-A)+(u-w)*(u-w)+(f-h)*(f-h));return Math.abs(x)<.001&&(x=1),this.x=(g-A)/x,this.y=(u-w)/x,this.z=(f-h)/x,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this.w=Zt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this.w=Zt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Lc.prototype.isVector4=!0;let Ce=Lc;class jf extends Di{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ce(0,0,t,e),this.scissorTest=!1,this.viewport=new Ce(0,0,t,e),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Je({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:Pe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ac(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Sn extends jf{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class kh extends Je{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ve,this.minFilter=Ve,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Hh extends Je{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ve,this.minFilter=Ve,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const wo=class wo{constructor(t,e,n,s,r,o,a,c,l,h,u,f,d,A,w,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,f,d,A,w,g)}set(t,e,n,s,r,o,a,c,l,h,u,f,d,A,w,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=A,p[11]=w,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new wo().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,n=t.elements,s=1/zi.setFromMatrixColumn(t,0).length(),r=1/zi.setFromMatrixColumn(t,1).length(),o=1/zi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=o*h,d=o*u,A=a*h,w=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+A*l,e[5]=f-w*l,e[9]=-a*c,e[2]=w-f*l,e[6]=A+d*l,e[10]=o*c}else if(t.order==="YXZ"){const f=c*h,d=c*u,A=l*h,w=l*u;e[0]=f+w*a,e[4]=A*a-d,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-A,e[6]=w+f*a,e[10]=o*c}else if(t.order==="ZXY"){const f=c*h,d=c*u,A=l*h,w=l*u;e[0]=f-w*a,e[4]=-o*u,e[8]=A+d*a,e[1]=d+A*a,e[5]=o*h,e[9]=w-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const f=o*h,d=o*u,A=a*h,w=a*u;e[0]=c*h,e[4]=A*l-d,e[8]=f*l+w,e[1]=c*u,e[5]=w*l+f,e[9]=d*l-A,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const f=o*c,d=o*l,A=a*c,w=a*l;e[0]=c*h,e[4]=w-f*u,e[8]=A*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*u+A,e[10]=f-w*u}else if(t.order==="XZY"){const f=o*c,d=o*l,A=a*c,w=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+w,e[5]=o*h,e[9]=d*u-A,e[2]=A*u-d,e[6]=a*h,e[10]=w*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(qf,t,Zf)}lookAt(t,e,n){const s=this.elements;return un.subVectors(t,e),un.lengthSq()===0&&(un.z=1),un.normalize(),ci.crossVectors(n,un),ci.lengthSq()===0&&(Math.abs(n.z)===1?un.x+=1e-4:un.z+=1e-4,un.normalize(),ci.crossVectors(n,un)),ci.normalize(),xr.crossVectors(un,ci),s[0]=ci.x,s[4]=xr.x,s[8]=un.x,s[1]=ci.y,s[5]=xr.y,s[9]=un.y,s[2]=ci.z,s[6]=xr.z,s[10]=un.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],A=n[2],w=n[6],g=n[10],p=n[14],x=n[3],M=n[7],E=n[11],v=n[15],C=s[0],m=s[4],S=s[8],G=s[12],y=s[1],Q=s[5],_=s[9],I=s[13],R=s[2],T=s[6],O=s[10],b=s[14],P=s[3],N=s[7],H=s[11],X=s[15];return r[0]=o*C+a*y+c*R+l*P,r[4]=o*m+a*Q+c*T+l*N,r[8]=o*S+a*_+c*O+l*H,r[12]=o*G+a*I+c*b+l*X,r[1]=h*C+u*y+f*R+d*P,r[5]=h*m+u*Q+f*T+d*N,r[9]=h*S+u*_+f*O+d*H,r[13]=h*G+u*I+f*b+d*X,r[2]=A*C+w*y+g*R+p*P,r[6]=A*m+w*Q+g*T+p*N,r[10]=A*S+w*_+g*O+p*H,r[14]=A*G+w*I+g*b+p*X,r[3]=x*C+M*y+E*R+v*P,r[7]=x*m+M*Q+E*T+v*N,r[11]=x*S+M*_+E*O+v*H,r[15]=x*G+M*I+E*b+v*X,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],A=t[3],w=t[7],g=t[11],p=t[15],x=c*d-l*f,M=a*d-l*u,E=a*f-c*u,v=o*d-l*h,C=o*f-c*h,m=o*u-a*h;return e*(w*x-g*M+p*E)-n*(A*x-g*v+p*C)+s*(A*M-w*v+p*m)-r*(A*E-w*C+g*m)}determinantAffine(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],c=t[2],l=t[6],h=t[10];return e*(o*h-a*l)-n*(r*h-a*c)+s*(r*l-o*c)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],A=t[12],w=t[13],g=t[14],p=t[15],x=e*a-n*o,M=e*c-s*o,E=e*l-r*o,v=n*c-s*a,C=n*l-r*a,m=s*l-r*c,S=h*w-u*A,G=h*g-f*A,y=h*p-d*A,Q=u*g-f*w,_=u*p-d*w,I=f*p-d*g,R=x*I-M*_+E*Q+v*y-C*G+m*S;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/R;return t[0]=(a*I-c*_+l*Q)*T,t[1]=(s*_-n*I-r*Q)*T,t[2]=(w*m-g*C+p*v)*T,t[3]=(f*C-u*m-d*v)*T,t[4]=(c*y-o*I-l*G)*T,t[5]=(e*I-s*y+r*G)*T,t[6]=(g*E-A*m-p*M)*T,t[7]=(h*m-f*E+d*M)*T,t[8]=(o*_-a*y+l*S)*T,t[9]=(n*y-e*_-r*S)*T,t[10]=(A*C-w*E+p*x)*T,t[11]=(u*E-h*C-d*x)*T,t[12]=(a*G-o*Q-c*S)*T,t[13]=(e*Q-n*G+s*S)*T,t[14]=(w*M-A*v-g*x)*T,t[15]=(h*v-u*M+f*x)*T,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,A=r*u,w=o*h,g=o*u,p=a*u,x=c*l,M=c*h,E=c*u,v=n.x,C=n.y,m=n.z;return s[0]=(1-(w+p))*v,s[1]=(d+E)*v,s[2]=(A-M)*v,s[3]=0,s[4]=(d-E)*C,s[5]=(1-(f+p))*C,s[6]=(g+x)*C,s[7]=0,s[8]=(A+M)*m,s[9]=(g-x)*m,s[10]=(1-(f+w))*m,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=zi.set(s[0],s[1],s[2]).length();const a=zi.set(s[4],s[5],s[6]).length(),c=zi.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Qn.copy(this);const l=1/o,h=1/a,u=1/c;return Qn.elements[0]*=l,Qn.elements[1]*=l,Qn.elements[2]*=l,Qn.elements[4]*=h,Qn.elements[5]*=h,Qn.elements[6]*=h,Qn.elements[8]*=u,Qn.elements[9]*=u,Qn.elements[10]*=u,e.setFromRotationMatrix(Qn),n.x=o,n.y=a,n.z=c,this}makePerspective(t,e,n,s,r,o,a=Ln,c=!1){const l=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s);let A,w;if(c)A=r/(o-r),w=o*r/(o-r);else if(a===Ln)A=-(o+r)/(o-r),w=-2*o*r/(o-r);else if(a===nr)A=-o/(o-r),w=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=A,l[14]=w,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Ln,c=!1){const l=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s);let A,w;if(c)A=1/(o-r),w=o/(o-r);else if(a===Ln)A=-2/(o-r),w=-(o+r)/(o-r);else if(a===nr)A=-1/(o-r),w=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=A,l[14]=w,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};wo.prototype.isMatrix4=!0;let ie=wo;const zi=new L,Qn=new ie,qf=new L(0,0,0),Zf=new L(1,1,1),ci=new L,xr=new L,un=new L,sl=new ie,rl=new be;class Bn{constructor(t=0,e=0,n=0,s=Bn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Zt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Zt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Zt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Zt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Zt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Zt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return sl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(sl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return rl.setFromEuler(this),this.setFromQuaternion(rl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Bn.DEFAULT_ORDER="XYZ";class Vh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let $f=0;const ol=new L,Yi=new be,Kn=new ie,vr=new L,Qs=new L,td=new L,ed=new be,al=new L(1,0,0),cl=new L(0,1,0),ll=new L(0,0,1),hl={type:"added"},nd={type:"removed"},Wi={type:"childadded",child:null},Po={type:"childremoved",child:null};class me extends Di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$f++}),this.uuid=ri(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=me.DEFAULT_UP.clone();const t=new L,e=new Bn,n=new be,s=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ie},normalMatrix:{value:new Wt}}),this.matrix=new ie,this.matrixWorld=new ie,this.matrixAutoUpdate=me.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Vh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Yi.setFromAxisAngle(t,e),this.quaternion.multiply(Yi),this}rotateOnWorldAxis(t,e){return Yi.setFromAxisAngle(t,e),this.quaternion.premultiply(Yi),this}rotateX(t){return this.rotateOnAxis(al,t)}rotateY(t){return this.rotateOnAxis(cl,t)}rotateZ(t){return this.rotateOnAxis(ll,t)}translateOnAxis(t,e){return ol.copy(t).applyQuaternion(this.quaternion),this.position.add(ol.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(al,t)}translateY(t){return this.translateOnAxis(cl,t)}translateZ(t){return this.translateOnAxis(ll,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Kn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?vr.copy(t):vr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Qs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Kn.lookAt(Qs,vr,this.up):Kn.lookAt(vr,Qs,this.up),this.quaternion.setFromRotationMatrix(Kn),s&&(Kn.extractRotation(s.matrixWorld),Yi.setFromRotationMatrix(Kn),this.quaternion.premultiply(Yi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(he("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(hl),Wi.child=t,this.dispatchEvent(Wi),Wi.child=null):he("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(nd),Po.child=t,this.dispatchEvent(Po),Po.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Kn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Kn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Kn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(hl),Wi.child=t,this.dispatchEvent(Wi),Wi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qs,t,td),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qs,ed,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){const r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),A=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),A.length>0&&(n.nodes=A)}return n.object=s,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}me.DEFAULT_UP=new L(0,1,0);me.DEFAULT_MATRIX_AUTO_UPDATE=!0;me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class hn extends me{constructor(){super(),this.isGroup=!0,this.type="Group"}}const id={type:"move"};class Fo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new hn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new hn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new hn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const w of t.hand.values()){const g=e.getJointPose(w,n),p=this._getHandJoint(l,w);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,A=.005;l.inputState.pinching&&f>d+A?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-A&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(id)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new hn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Jh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},li={h:0,s:0,l:0},Cr={h:0,s:0,l:0};function Lo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class It{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=He){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=oe.workingColorSpace){return this.r=t,this.g=e,this.b=n,oe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=oe.workingColorSpace){if(t=uc(t,1),e=Zt(e,0,1),n=Zt(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Lo(o,r,t+1/3),this.g=Lo(o,r,t),this.b=Lo(o,r,t-1/3)}return oe.colorSpaceToWorking(this,s),this}setStyle(t,e=He){function n(r){r!==void 0&&parseFloat(r)<1&&zt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:zt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=He){const n=Jh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=si(t.r),this.g=si(t.g),this.b=si(t.b),this}copyLinearToSRGB(t){return this.r=gs(t.r),this.g=gs(t.g),this.b=gs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=He){return oe.workingToColorSpace(Ke.copy(this),t),Math.round(Zt(Ke.r*255,0,255))*65536+Math.round(Zt(Ke.g*255,0,255))*256+Math.round(Zt(Ke.b*255,0,255))}getHexString(t=He){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.workingToColorSpace(Ke.copy(this),e);const n=Ke.r,s=Ke.g,r=Ke.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=oe.workingColorSpace){return oe.workingToColorSpace(Ke.copy(this),e),t.r=Ke.r,t.g=Ke.g,t.b=Ke.b,t}getStyle(t=He){oe.workingToColorSpace(Ke.copy(this),t);const e=Ke.r,n=Ke.g,s=Ke.b;return t!==He?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(li),this.setHSL(li.h+t,li.s+e,li.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(li),t.getHSL(Cr);const n=Xs(li.h,Cr.h,e),s=Xs(li.s,Cr.s,e),r=Xs(li.l,Cr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ke=new It;It.NAMES=Jh;class pc{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new It(t),this.density=e}clone(){return new pc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class gc extends me{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bn,this.environmentIntensity=1,this.environmentRotation=new Bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const yn=new L,jn=new L,Io=new L,qn=new L,Xi=new L,Ki=new L,ul=new L,Oo=new L,No=new L,Go=new L,ko=new Ce,Ho=new Ce,Vo=new Ce;class Mn{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),yn.subVectors(t,e),s.cross(yn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){yn.subVectors(s,e),jn.subVectors(n,e),Io.subVectors(t,e);const o=yn.dot(yn),a=yn.dot(jn),c=yn.dot(Io),l=jn.dot(jn),h=jn.dot(Io),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(l*c-a*h)*f,A=(o*h-a*c)*f;return r.set(1-d-A,A,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,qn)===null?!1:qn.x>=0&&qn.y>=0&&qn.x+qn.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,qn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,qn.x),c.addScaledVector(o,qn.y),c.addScaledVector(a,qn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return ko.setScalar(0),Ho.setScalar(0),Vo.setScalar(0),ko.fromBufferAttribute(t,e),Ho.fromBufferAttribute(t,n),Vo.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(ko,r.x),o.addScaledVector(Ho,r.y),o.addScaledVector(Vo,r.z),o}static isFrontFacing(t,e,n,s){return yn.subVectors(n,e),jn.subVectors(t,e),yn.cross(jn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return yn.subVectors(this.c,this.b),jn.subVectors(this.a,this.b),yn.cross(jn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Mn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Mn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return Mn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return Mn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Mn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;Xi.subVectors(s,n),Ki.subVectors(r,n),Oo.subVectors(t,n);const c=Xi.dot(Oo),l=Ki.dot(Oo);if(c<=0&&l<=0)return e.copy(n);No.subVectors(t,s);const h=Xi.dot(No),u=Ki.dot(No);if(h>=0&&u<=h)return e.copy(s);const f=c*u-h*l;if(f<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),e.copy(n).addScaledVector(Xi,o);Go.subVectors(t,r);const d=Xi.dot(Go),A=Ki.dot(Go);if(A>=0&&d<=A)return e.copy(r);const w=d*l-c*A;if(w<=0&&l>=0&&A<=0)return a=l/(l-A),e.copy(n).addScaledVector(Ki,a);const g=h*A-d*u;if(g<=0&&u-h>=0&&d-A>=0)return ul.subVectors(r,s),a=(u-h)/(u-h+(d-A)),e.copy(s).addScaledVector(ul,a);const p=1/(g+w+f);return o=w*p,a=f*p,e.copy(n).addScaledVector(Xi,o).addScaledVector(Ki,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class ki{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Tn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Tn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Tn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Tn):Tn.fromBufferAttribute(r,o),Tn.applyMatrix4(t.matrixWorld),this.expandByPoint(Tn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Sr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Sr.copy(n.boundingBox)),Sr.applyMatrix4(t.matrixWorld),this.union(Sr)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Tn),Tn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ys),Br.subVectors(this.max,ys),ji.subVectors(t.a,ys),qi.subVectors(t.b,ys),Zi.subVectors(t.c,ys),hi.subVectors(qi,ji),ui.subVectors(Zi,qi),yi.subVectors(ji,Zi);let e=[0,-hi.z,hi.y,0,-ui.z,ui.y,0,-yi.z,yi.y,hi.z,0,-hi.x,ui.z,0,-ui.x,yi.z,0,-yi.x,-hi.y,hi.x,0,-ui.y,ui.x,0,-yi.y,yi.x,0];return!Jo(e,ji,qi,Zi,Br)||(e=[1,0,0,0,1,0,0,0,1],!Jo(e,ji,qi,Zi,Br))?!1:(Dr.crossVectors(hi,ui),e=[Dr.x,Dr.y,Dr.z],Jo(e,ji,qi,Zi,Br))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Tn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Tn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Zn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Zn=[new L,new L,new L,new L,new L,new L,new L,new L],Tn=new L,Sr=new ki,ji=new L,qi=new L,Zi=new L,hi=new L,ui=new L,yi=new L,ys=new L,Br=new L,Dr=new L,Ti=new L;function Jo(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ti.fromArray(i,r);const a=s.x*Math.abs(Ti.x)+s.y*Math.abs(Ti.y)+s.z*Math.abs(Ti.z),c=t.dot(Ti),l=e.dot(Ti),h=n.dot(Ti);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const _e=new L,Rr=new lt;let sd=0;class gn extends Di{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:sd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Oh,this.updateRanges=[],this.gpuType=vn,this.version=0,this._normalizationScale=t!==void 0?xo(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Rr.fromBufferAttribute(this,e),Rr.applyMatrix3(t),this.setXY(e,Rr.x,Rr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyMatrix3(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyMatrix4(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyNormalMatrix(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.transformDirection(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):fc(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):dc(t,this.array)}}class zh extends gn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Yh extends gn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Vt extends gn{constructor(t,e,n){super(new Float32Array(t),e,n)}}const rd=new ki,Ts=new L,zo=new L;class Ss{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):rd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ts.subVectors(t,this.center);const e=Ts.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ts,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(zo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ts.copy(t.center).add(zo)),this.expandByPoint(Ts.copy(t.center).sub(zo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let od=0;const mn=new ie,Yo=new me,$i=new L,fn=new ki,_s=new ki,Ge=new L;class ve extends Di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:od++}),this.uuid=ri(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Rf(t)?Yh:zh)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Wt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return mn.makeRotationFromQuaternion(t),this.applyMatrix4(mn),this}rotateX(t){return mn.makeRotationX(t),this.applyMatrix4(mn),this}rotateY(t){return mn.makeRotationY(t),this.applyMatrix4(mn),this}rotateZ(t){return mn.makeRotationZ(t),this.applyMatrix4(mn),this}translate(t,e,n){return mn.makeTranslation(t,e,n),this.applyMatrix4(mn),this}scale(t,e,n){return mn.makeScale(t,e,n),this.applyMatrix4(mn),this}lookAt(t){return Yo.lookAt(t),Yo.updateMatrix(),this.applyMatrix4(Yo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($i).negate(),this.translate($i.x,$i.y,$i.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Vt(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ki);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){he("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];fn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ge.addVectors(this.boundingBox.min,fn.min),this.boundingBox.expandByPoint(Ge),Ge.addVectors(this.boundingBox.max,fn.max),this.boundingBox.expandByPoint(Ge)):(this.boundingBox.expandByPoint(fn.min),this.boundingBox.expandByPoint(fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&he('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ss);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){he("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){const n=this.boundingSphere.center;if(fn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];_s.setFromBufferAttribute(a),this.morphTargetsRelative?(Ge.addVectors(fn.min,_s.min),fn.expandByPoint(Ge),Ge.addVectors(fn.max,_s.max),fn.expandByPoint(Ge)):(fn.expandByPoint(_s.min),fn.expandByPoint(_s.max))}fn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ge.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ge));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Ge.fromBufferAttribute(a,l),c&&($i.fromBufferAttribute(t,l),Ge.add($i)),s=Math.max(s,n.distanceToSquared(Ge))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&he('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){he("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new gn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));const a=[],c=[],l=new Uint8Array(n.count);for(let G=0;G<n.count;G++)a[G]=new L,c[G]=new L;const h=new L,u=new L,f=new L,d=new lt,A=new lt,w=new lt,g=new L,p=new L;function x(G,y,Q){l[G]=l[y]=l[Q]=1,h.fromBufferAttribute(n,G),u.fromBufferAttribute(n,y),f.fromBufferAttribute(n,Q),d.fromBufferAttribute(r,G),A.fromBufferAttribute(r,y),w.fromBufferAttribute(r,Q),u.sub(h),f.sub(h),A.sub(d),w.sub(d);const _=1/(A.x*w.y-w.x*A.y);isFinite(_)&&(g.copy(u).multiplyScalar(w.y).addScaledVector(f,-A.y).multiplyScalar(_),p.copy(f).multiplyScalar(A.x).addScaledVector(u,-w.x).multiplyScalar(_),a[G].add(g),a[y].add(g),a[Q].add(g),c[G].add(p),c[y].add(p),c[Q].add(p))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let G=0,y=M.length;G<y;++G){const Q=M[G],_=Q.start,I=Q.count;for(let R=_,T=_+I;R<T;R+=3)x(t.getX(R+0),t.getX(R+1),t.getX(R+2))}const E=new L,v=new L,C=new L,m=new L;function S(G){C.fromBufferAttribute(s,G),m.copy(C);const y=a[G];E.copy(y),E.sub(C.multiplyScalar(C.dot(y))).normalize(),v.crossVectors(m,y);const _=v.dot(c[G])<0?-1:1;o.setXYZW(G,E.x,E.y,E.z,_)}for(let G=0,y=n.count;G<y;++G)l[G]&&S(G);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new gn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new L,r=new L,o=new L,a=new L,c=new L,l=new L,h=new L,u=new L;if(t)for(let f=0,d=t.count;f<d;f+=3){const A=t.getX(f+0),w=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,A),r.fromBufferAttribute(e,w),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,A),c.fromBufferAttribute(n,w),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(A,a.x,a.y,a.z),n.setXYZ(w,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ge.fromBufferAttribute(t,e),Ge.normalize(),t.setXYZ(e,Ge.x,Ge.y,Ge.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h);let d=0,A=0;for(let w=0,g=c.length;w<g;w++){a.isInterleavedBufferAttribute?d=c[w]*a.data.stride+a.offset:d=c[w]*h;for(let p=0;p<h;p++)f[A++]=l[d++]}return new gn(f,h,u)}if(this.index===null)return zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ve,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){const f=l[h],d=t(f,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){const d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,h=o.length;l<h;l++){const u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ad{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Oh,this.updateRanges=[],this.version=0,this.uuid=ri()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=fl(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);const n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=fl(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function fl(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ri()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}const $e=new L;class Ao{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?xo(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix4(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyNormalMatrix(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.transformDirection(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){fo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new gn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Ao(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){fo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):fc(t,this.data.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):dc(t,this.data.array)}}const Wo=new L,cd=new L,ld=new Wt;class Jn{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Wo.subVectors(n,e).cross(cd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){const s=t.delta(Wo),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||ld.getNormalMatrix(t),s=this.coplanarPoint(Wo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let hd=0;class Hi extends Di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hd++}),this.uuid=ri(),this.name="",this.type="Material",this.blending=Ys,this.side=Li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Eh,this.blendDst=wh,this.blendEquation=hs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new It(0,0,0),this.blendAlpha=0,this.depthFunc=Zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Mf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qo,this.stencilZFail=Qo,this.stencilZPass=Qo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){zt(`Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new It().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Jn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new lt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new lt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Wh extends Hi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new It(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let ts;const Us=new L,es=new L,ns=new L,is=new lt,Ps=new lt,Xh=new ie,br=new L,Fs=new L,Qr=new L,dl=new lt,Xo=new lt,Al=new lt;class ud extends me{constructor(t=new Wh){if(super(),this.isSprite=!0,this.type="Sprite",ts===void 0){ts=new ve;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ad(e,5);ts.setIndex([0,1,2,0,2,3]),ts.setAttribute("position",new Ao(n,3,0,!1)),ts.setAttribute("uv",new Ao(n,2,3,!1))}this.geometry=ts,this.material=t,this.center=new lt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&he('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),es.setFromMatrixScale(this.matrixWorld),Xh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ns.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&es.multiplyScalar(-ns.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;yr(br.set(-.5,-.5,0),ns,o,es,s,r),yr(Fs.set(.5,-.5,0),ns,o,es,s,r),yr(Qr.set(.5,.5,0),ns,o,es,s,r),dl.set(0,0),Xo.set(1,0),Al.set(1,1);let a=t.ray.intersectTriangle(br,Fs,Qr,!1,Us);if(a===null&&(yr(Fs.set(-.5,.5,0),ns,o,es,s,r),Xo.set(0,1),a=t.ray.intersectTriangle(br,Qr,Fs,!1,Us),a===null))return;const c=t.ray.origin.distanceTo(Us);c<t.near||c>t.far||e.push({distance:c,point:Us.clone(),uv:Mn.getInterpolation(Us,br,Fs,Qr,dl,Xo,Al,new lt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){const e=super.toJSON(t);return e.object.center=this.center.toArray(),e}}function yr(i,t,e,n,s,r){is.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Ps.x=r*is.x-s*is.y,Ps.y=s*is.x+r*is.y):Ps.copy(is),i.copy(t),i.x+=Ps.x,i.y+=Ps.y,i.applyMatrix4(Xh)}const $n=new L,Ko=new L,Tr=new L,_r=new L;class mc{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,$n)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=$n.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):($n.copy(this.origin).addScaledVector(this.direction,e),$n.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ko.copy(t).add(e).multiplyScalar(.5),Tr.copy(e).sub(t).normalize(),_r.copy(this.origin).sub(Ko);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Tr),a=_r.dot(this.direction),c=-_r.dot(Tr),l=_r.lengthSq(),h=Math.abs(1-o*o);let u,f,d,A;if(h>0)if(u=o*c-a,f=o*a-c,A=r*h,u>=0)if(f>=-A)if(f<=A){const w=1/h;u*=w,f*=w,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-A?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=A?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ko).addScaledVector(Tr,f),d}intersectSphere(t,e){if(t.radius<0)return null;$n.subVectors(t.center,this.origin);const n=$n.dot(this.direction),s=$n.dot($n)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,$n)!==null}intersectTriangle(t,e,n,s,r){const o=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,u=t.x-o.x,f=t.y-o.y,d=t.z-o.z,A=e.x-o.x,w=e.y-o.y,g=e.z-o.z,p=n.x-o.x,x=n.y-o.y,M=n.z-o.z,E=Math.abs(c),v=Math.abs(l),C=Math.abs(h);let m,S,G,y,Q,_,I,R,T,O,b,P;if(E>=v&&E>=C?(G=c,_=u,T=A,P=p,c>=0?(m=l,S=h,y=f,Q=d,I=w,R=g,O=x,b=M):(m=h,S=l,y=d,Q=f,I=g,R=w,O=M,b=x)):v>=C?(G=l,_=f,T=w,P=x,l>=0?(m=h,S=c,y=d,Q=u,I=g,R=A,O=M,b=p):(m=c,S=h,y=u,Q=d,I=A,R=g,O=p,b=M)):(G=h,_=d,T=g,P=M,h>=0?(m=c,S=l,y=u,Q=f,I=A,R=w,O=p,b=x):(m=l,S=c,y=f,Q=u,I=w,R=A,O=x,b=p)),G===0)return null;const N=m/G,H=S/G,X=1/G,ht=y-N*_,Et=Q-H*_,j=I-N*T,z=R-H*T,F=O-N*P,k=b-H*P,J=F*z-k*j,K=ht*k-Et*F,et=j*Et-z*ht;if(s){if(J<0||K<0||et<0)return null}else if((J<0||K<0||et<0)&&(J>0||K>0||et>0))return null;const st=J+K+et;if(st===0)return null;const pt=X*(J*_+K*T+et*P);return(st>0?pt<0:pt>0)?null:this.at(pt/st,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class rr extends Hi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.combine=Mh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const pl=new ie,_i=new mc,Ur=new Ss,gl=new L,Pr=new L,Fr=new L,Lr=new L,jo=new L,Ir=new L,ml=new L,Or=new L;class qt extends me{constructor(t=new ve,e=new rr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){Ir.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],u=r[c];h!==0&&(jo.fromBufferAttribute(u,t),o?Ir.addScaledVector(jo,h):Ir.addScaledVector(jo.sub(e),h))}e.add(Ir)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ur.copy(n.boundingSphere),Ur.applyMatrix4(r),_i.copy(t.ray).recast(t.near),!(Ur.containsPoint(_i.origin)===!1&&(_i.intersectSphere(Ur,gl)===null||_i.origin.distanceToSquared(gl)>(t.far-t.near)**2))&&(pl.copy(r).invert(),_i.copy(t.ray).applyMatrix4(pl),!(n.boundingBox!==null&&_i.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,_i)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let A=0,w=f.length;A<w;A++){const g=f[A],p=o[g.materialIndex],x=Math.max(g.start,d.start),M=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let E=x,v=M;E<v;E+=3){const C=a.getX(E),m=a.getX(E+1),S=a.getX(E+2);s=Nr(this,p,t,n,l,h,u,C,m,S),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const A=Math.max(0,d.start),w=Math.min(a.count,d.start+d.count);for(let g=A,p=w;g<p;g+=3){const x=a.getX(g),M=a.getX(g+1),E=a.getX(g+2);s=Nr(this,o,t,n,l,h,u,x,M,E),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let A=0,w=f.length;A<w;A++){const g=f[A],p=o[g.materialIndex],x=Math.max(g.start,d.start),M=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let E=x,v=M;E<v;E+=3){const C=E,m=E+1,S=E+2;s=Nr(this,p,t,n,l,h,u,C,m,S),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const A=Math.max(0,d.start),w=Math.min(c.count,d.start+d.count);for(let g=A,p=w;g<p;g+=3){const x=g,M=g+1,E=g+2;s=Nr(this,o,t,n,l,h,u,x,M,E),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function fd(i,t,e,n,s,r,o,a){let c;if(t.side===rn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Li,a),c===null)return null;Or.copy(a),Or.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Or);return l<e.near||l>e.far?null:{distance:l,point:Or.clone(),object:i}}function Nr(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Pr),i.getVertexPosition(c,Fr),i.getVertexPosition(l,Lr);const h=fd(i,t,e,n,Pr,Fr,Lr,ml);if(h){const u=new L;Mn.getBarycoord(ml,Pr,Fr,Lr,u),s&&(h.uv=Mn.getInterpolatedAttribute(s,a,c,l,u,new lt)),r&&(h.uv1=Mn.getInterpolatedAttribute(r,a,c,l,u,new lt)),o&&(h.normal=Mn.getInterpolatedAttribute(o,a,c,l,u,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:c,c:l,normal:new L,materialIndex:0};Mn.getNormal(Pr,Fr,Lr,f.normal),h.face=f,h.barycoord=u}return h}class Vi extends Je{constructor(t=null,e=1,n=1,s,r,o,a,c,l=Ve,h=Ve,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class El extends gn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const ss=new ie,wl=new ie,Gr=[],Ml=new ki,dd=new ie,Ls=new qt,Is=new Ss;class ze extends qt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new El(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,dd)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ki),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ss),Ml.copy(t.boundingBox).applyMatrix4(ss),this.boundingBox.union(Ml)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ss),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ss),Is.copy(t.boundingSphere).applyMatrix4(ss),this.boundingSphere.union(Is)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Ls.geometry=this.geometry,Ls.material=this.material,Ls.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Is.copy(this.boundingSphere),Is.applyMatrix4(n),t.ray.intersectsSphere(Is)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ss),wl.multiplyMatrices(n,ss),Ls.matrixWorld=wl,Ls.raycast(t,Gr);for(let o=0,a=Gr.length;o<a;o++){const c=Gr[o];c.instanceId=r,c.object=this,e.push(c)}Gr.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new El(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Vi(new Float32Array(s*this.count),s,this.count,Mo,vn));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ui=new Ss,Ad=new lt(.5,.5),kr=new L;class or{constructor(t=new Jn,e=new Jn,n=new Jn,s=new Jn,r=new Jn,o=new Jn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ln,n=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],A=r[8],w=r[9],g=r[10],p=r[11],x=r[12],M=r[13],E=r[14],v=r[15];if(s[0].setComponents(l-o,d-h,p-A,v-x).normalize(),s[1].setComponents(l+o,d+h,p+A,v+x).normalize(),s[2].setComponents(l+a,d+u,p+w,v+M).normalize(),s[3].setComponents(l-a,d-u,p-w,v-M).normalize(),n)s[4].setComponents(c,f,g,E).normalize(),s[5].setComponents(l-c,d-f,p-g,v-E).normalize();else if(s[4].setComponents(l-c,d-f,p-g,v-E).normalize(),e===Ln)s[5].setComponents(l+c,d+f,p+g,v+E).normalize();else if(e===nr)s[5].setComponents(c,f,g,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ui.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ui.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ui)}intersectsSprite(t){Ui.center.set(0,0,0);const e=Ad.distanceTo(t.center);return Ui.radius=.7071067811865476+e,Ui.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ui)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(kr.x=s.normal.x>0?t.max.x:t.min.x,kr.y=s.normal.y>0?t.max.y:t.min.y,kr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(kr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const xl=new ie;class Ec{constructor(){this.coordinateSystem=Ln,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){const r=e[s];xl.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new or),n[s].setFromProjectionMatrix(xl,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new or),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new Ec().copy(this)}}class pd extends Hi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new It(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const vl=new ie,Ya=new mc,Hr=new Ss,Vr=new L;class gd extends me{constructor(t=new ve,e=new pd){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Hr.copy(n.boundingSphere),Hr.applyMatrix4(s),Hr.radius+=r,t.ray.intersectsSphere(Hr)===!1)return;vl.copy(s).invert(),Ya.copy(t.ray).applyMatrix4(vl);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){const f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let A=f,w=d;A<w;A++){const g=l.getX(A);Vr.fromBufferAttribute(u,g),Cl(Vr,g,c,s,t,e,this)}}else{const f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let A=f,w=d;A<w;A++)Vr.fromBufferAttribute(u,A),Cl(Vr,A,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Cl(i,t,e,n,s,r,o){const a=Ya.distanceSqToPoint(i);if(a<e){const c=new L;Ya.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class Kh extends Je{constructor(t=[],e=Es,n,s,r,o,a,c,l,h){super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Bs extends Je{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Oi extends Je{constructor(t,e,n=Yn,s,r,o,a=Ve,c=Ve,l,h=vi,u=1){if(h!==vi&&h!==wi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:u};super(f,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ac(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class jh extends Oi{constructor(t,e=Yn,n=Es,s,r,o=Ve,a=Ve,c,l=vi){const h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class qh extends Je{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class en extends ve{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],u=[];let f=0,d=0;A("z","y","x",-1,-1,n,e,t,o,r,0),A("z","y","x",1,-1,n,e,-t,o,r,1),A("x","z","y",1,1,t,n,e,s,o,2),A("x","z","y",1,-1,t,n,-e,s,o,3),A("x","y","z",1,-1,t,e,n,s,r,4),A("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Vt(l,3)),this.setAttribute("normal",new Vt(h,3)),this.setAttribute("uv",new Vt(u,2));function A(w,g,p,x,M,E,v,C,m,S,G){const y=E/m,Q=v/S,_=E/2,I=v/2,R=C/2,T=m+1,O=S+1;let b=0,P=0;const N=new L;for(let H=0;H<O;H++){const X=H*Q-I;for(let ht=0;ht<T;ht++){const Et=ht*y-_;N[w]=Et*x,N[g]=X*M,N[p]=R,l.push(N.x,N.y,N.z),N[w]=0,N[g]=0,N[p]=C>0?1:-1,h.push(N.x,N.y,N.z),u.push(ht/m),u.push(1-H/S),b+=1}}for(let H=0;H<S;H++)for(let X=0;X<m;X++){const ht=f+X+T*H,Et=f+X+T*(H+1),j=f+(X+1)+T*(H+1),z=f+(X+1)+T*H;c.push(ht,Et,z),c.push(Et,j,z),P+=6}a.addGroup(d,P,G),d+=P,f+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new en(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class nn extends ve{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],f=[],d=[];let A=0;const w=[],g=n/2;let p=0;x(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Vt(u,3)),this.setAttribute("normal",new Vt(f,3)),this.setAttribute("uv",new Vt(d,2));function x(){const E=new L,v=new L;let C=0;const m=(e-t)/n;for(let S=0;S<=r;S++){const G=[],y=S/r,Q=y*(e-t)+t;for(let _=0;_<=s;_++){const I=_/s,R=I*c+a,T=Math.sin(R),O=Math.cos(R);v.x=Q*T,v.y=-y*n+g,v.z=Q*O,u.push(v.x,v.y,v.z),E.set(T,m,O).normalize(),f.push(E.x,E.y,E.z),d.push(I,1-y),G.push(A++)}w.push(G)}for(let S=0;S<s;S++)for(let G=0;G<r;G++){const y=w[G][S],Q=w[G+1][S],_=w[G+1][S+1],I=w[G][S+1];(t>0||G!==0)&&(h.push(y,Q,I),C+=3),(e>0||G!==r-1)&&(h.push(Q,_,I),C+=3)}l.addGroup(p,C,0),p+=C}function M(E){const v=A,C=new lt,m=new L;let S=0;const G=E===!0?t:e,y=E===!0?1:-1;for(let _=1;_<=s;_++)u.push(0,g*y,0),f.push(0,y,0),d.push(.5,.5),A++;const Q=A;for(let _=0;_<=s;_++){const R=_/s*c+a,T=Math.cos(R),O=Math.sin(R);m.x=G*O,m.y=g*y,m.z=G*T,u.push(m.x,m.y,m.z),f.push(0,y,0),C.x=T*.5+.5,C.y=O*.5*y+.5,d.push(C.x,C.y),A++}for(let _=0;_<s;_++){const I=v+_,R=Q+_;E===!0?h.push(R,R+1,I):h.push(R+1,R,I),S+=3}l.addGroup(p,S,E===!0?1:2),p+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new nn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Wn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){zt("Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);const h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new lt:new L);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new L,s=[],r=[],o=[],a=new L,c=new ie;for(let d=0;d<=t;d++){const A=d/t;s[d]=this.getTangentAt(A,new L)}r[0]=new L,o[0]=new L;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const A=Math.acos(Zt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,A))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Zt(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let A=1;A<=t;A++)r[A].applyMatrix4(c.makeRotationAxis(s[A],d*A)),o[A].crossVectors(s[A],r[A])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}class wc extends Wn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new lt){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class md extends wc{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Mc(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const Sl=new L,Bl=new L,qo=new Mc,Zo=new Mc,$o=new Mc;class qe extends Wn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new L){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Bl.subVectors(s[0],s[1]).add(s[0]),l=Bl);const u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Sl.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Sl),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let A=Math.pow(l.distanceToSquared(u),d),w=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);w<1e-4&&(w=1),A<1e-4&&(A=w),g<1e-4&&(g=w),qo.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,A,w,g),Zo.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,A,w,g),$o.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,A,w,g)}else this.curveType==="catmullrom"&&(qo.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Zo.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),$o.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(qo.calc(c),Zo.calc(c),$o.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Dl(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function Ed(i,t){const e=1-i;return e*e*t}function wd(i,t){return 2*(1-i)*i*t}function Md(i,t){return i*i*t}function Ks(i,t,e,n){return Ed(i,t)+wd(i,e)+Md(i,n)}function xd(i,t){const e=1-i;return e*e*e*t}function vd(i,t){const e=1-i;return 3*e*e*i*t}function Cd(i,t){return 3*(1-i)*i*i*t}function Sd(i,t){return i*i*i*t}function js(i,t,e,n,s){return xd(i,t)+vd(i,e)+Cd(i,n)+Sd(i,s)}class Zh extends Wn{constructor(t=new lt,e=new lt,n=new lt,s=new lt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new lt){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(js(t,s.x,r.x,o.x,a.x),js(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Bd extends Wn{constructor(t=new L,e=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new L){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(js(t,s.x,r.x,o.x,a.x),js(t,s.y,r.y,o.y,a.y),js(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class $h extends Wn{constructor(t=new lt,e=new lt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new lt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new lt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Dd extends Wn{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class tu extends Wn{constructor(t=new lt,e=new lt,n=new lt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new lt){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ks(t,s.x,r.x,o.x),Ks(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class eu extends Wn{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ks(t,s.x,r.x,o.x),Ks(t,s.y,r.y,o.y),Ks(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class nu extends Wn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new lt){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Dl(a,c.x,l.x,h.x,u.x),Dl(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new lt().fromArray(s))}return this}}var po=Object.freeze({__proto__:null,ArcCurve:md,CatmullRomCurve3:qe,CubicBezierCurve:Zh,CubicBezierCurve3:Bd,EllipseCurve:wc,LineCurve:$h,LineCurve3:Dd,QuadraticBezierCurve:tu,QuadraticBezierCurve3:eu,SplineCurve:nu});class Rd extends Wn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new po[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new po[s.type]().fromJSON(s))}return this.cacheLengths=null,this}}class Rl extends Rd{constructor(t){super(),this.type="Path",this.currentPoint=new lt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new $h(this.currentPoint.clone(),new lt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new tu(this.currentPoint.clone(),new lt(t,e),new lt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){const a=new Zh(this.currentPoint.clone(),new lt(t,e),new lt(n,s),new lt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new nu(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){const l=new wc(t,e,n,s,r,o,a,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class iu extends Rl{constructor(t){super(t),this.uuid=ri(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new Rl().fromJSON(s))}return this}}function bd(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=su(i,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=Ud(i,t,r,e)),i.length>80*e){a=i[0],c=i[1];let h=a,u=c;for(let f=e;f<s;f+=e){const d=i[f],A=i[f+1];d<a&&(a=d),A<c&&(c=A),d>h&&(h=d),A>u&&(u=A)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return ar(r,o,e,a,c,l,0),o}function su(i,t,e,n,s){let r;if(s===Jd(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=bl(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=bl(o/n|0,i[o],i[o+1],r);return r&&xs(r,r.next)&&(lr(r),r=r.next),r}function Ni(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(xs(e,e.next)||De(e.prev,e,e.next)===0)){if(lr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ar(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Od(i,n,s,r);let a=i;for(;i.prev!==i.next;){const c=i.prev,l=i.next;if(r?yd(i,n,s,r):Qd(i)){t.push(c.i,i.i,l.i),lr(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Td(Ni(i),t),ar(i,t,e,n,s,r,2)):o===2&&_d(i,t,e,n,s,r):ar(Ni(i),t,e,n,s,r,1);break}}}function Qd(i){const t=i.prev,e=i,n=i.next;if(De(t,e,n)>=0)return!1;const s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=Math.min(s,r,o),u=Math.min(a,c,l),f=Math.max(s,r,o),d=Math.max(a,c,l);let A=n.next;for(;A!==t;){if(A.x>=h&&A.x<=f&&A.y>=u&&A.y<=d&&ks(s,a,r,c,o,l,A.x,A.y)&&De(A.prev,A,A.next)>=0)return!1;A=A.next}return!0}function yd(i,t,e,n){const s=i.prev,r=i,o=i.next;if(De(s,r,o)>=0)return!1;const a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,c,l),A=Math.min(h,u,f),w=Math.max(a,c,l),g=Math.max(h,u,f),p=Wa(d,A,t,e,n),x=Wa(w,g,t,e,n);let M=i.prevZ,E=i.nextZ;for(;M&&M.z>=p&&E&&E.z<=x;){if(M.x>=d&&M.x<=w&&M.y>=A&&M.y<=g&&M!==s&&M!==o&&ks(a,h,c,u,l,f,M.x,M.y)&&De(M.prev,M,M.next)>=0||(M=M.prevZ,E.x>=d&&E.x<=w&&E.y>=A&&E.y<=g&&E!==s&&E!==o&&ks(a,h,c,u,l,f,E.x,E.y)&&De(E.prev,E,E.next)>=0))return!1;E=E.nextZ}for(;M&&M.z>=p;){if(M.x>=d&&M.x<=w&&M.y>=A&&M.y<=g&&M!==s&&M!==o&&ks(a,h,c,u,l,f,M.x,M.y)&&De(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;E&&E.z<=x;){if(E.x>=d&&E.x<=w&&E.y>=A&&E.y<=g&&E!==s&&E!==o&&ks(a,h,c,u,l,f,E.x,E.y)&&De(E.prev,E,E.next)>=0)return!1;E=E.nextZ}return!0}function Td(i,t){let e=i;do{const n=e.prev,s=e.next.next;!xs(n,s)&&ou(n,e,e.next,s)&&cr(n,s)&&cr(s,n)&&(t.push(n.i,e.i,s.i),lr(e),lr(e.next),e=i=s),e=e.next}while(e!==i);return Ni(e)}function _d(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&kd(o,a)){let c=au(o,a);o=Ni(o,o.next),c=Ni(c,c.next),ar(o,t,e,n,s,r,0),ar(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Ud(i,t,e,n){const s=[];for(let r=0,o=t.length;r<o;r++){const a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=su(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(Gd(l))}s.sort(Pd);for(let r=0;r<s.length;r++)e=Fd(s[r],e);return e}function Pd(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Fd(i,t){const e=Ld(i,t);if(!e)return t;const n=au(e,i);return Ni(n,n.next),Ni(e,e.next)}function Ld(i,t){let e=t;const n=i.x,s=i.y;let r=-1/0,o;if(xs(i,e))return e;do{if(xs(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,c=o.x,l=o.y;let h=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&ru(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){const u=Math.abs(s-e.y)/(n-e.x);cr(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&Id(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function Id(i,t){return De(i.prev,i,t.prev)<0&&De(t.next,i,i.next)<0}function Od(i,t,e,n){let s=i;do s.z===0&&(s.z=Wa(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Nd(s)}function Nd(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Wa(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Gd(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function ru(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function ks(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&ru(i,t,e,n,s,r,o,a)}function kd(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Hd(i,t)&&(cr(i,t)&&cr(t,i)&&Vd(i,t)&&(De(i.prev,i,t.prev)||De(i,t.prev,t))||xs(i,t)&&De(i.prev,i,i.next)>0&&De(t.prev,t,t.next)>0)}function De(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function xs(i,t){return i.x===t.x&&i.y===t.y}function ou(i,t,e,n){const s=zr(De(i,t,e)),r=zr(De(i,t,n)),o=zr(De(e,n,i)),a=zr(De(e,n,t));return!!(s!==r&&o!==a||s===0&&Jr(i,e,t)||r===0&&Jr(i,n,t)||o===0&&Jr(e,i,n)||a===0&&Jr(e,t,n))}function Jr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function zr(i){return i>0?1:i<0?-1:0}function Hd(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&ou(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function cr(i,t){return De(i.prev,i,i.next)<0?De(i,t,i.next)>=0&&De(i,i.prev,t)>=0:De(i,t,i.prev)<0||De(i,i.next,t)<0}function Vd(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function au(i,t){const e=Xa(i.i,i.x,i.y),n=Xa(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function bl(i,t,e,n){const s=Xa(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function lr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Xa(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Jd(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class zd{static triangulate(t,e,n=2){return bd(t,e,n)}}class fs{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return fs.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];Ql(t),yl(n,t);let o=t.length;e.forEach(Ql);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,yl(n,e[c]);const a=zd.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function Ql(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function yl(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class xc extends ve{constructor(t=new iu([new lt(.5,.5),new lt(-.5,.5),new lt(-.5,-.5),new lt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];o(l)}this.setAttribute("position",new Vt(s,3)),this.setAttribute("uv",new Vt(r,2)),this.computeVertexNormals();function o(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,A=e.bevelSize!==void 0?e.bevelSize:d-.1,w=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:Yd;let M,E=!1,v,C,m,S;if(p){M=p.getSpacedPoints(h),E=!0,f=!1;const $=p.isCatmullRomCurve3?p.closed:!1;v=p.computeFrenetFrames(h,$),C=new L,m=new L,S=new L}f||(g=0,d=0,A=0,w=0);const G=a.extractPoints(l);let y=G.shape;const Q=G.holes;if(!fs.isClockWise(y)){y=y.reverse();for(let $=0,ut=Q.length;$<ut;$++){const dt=Q[$];fs.isClockWise(dt)&&(Q[$]=dt.reverse())}}function I($){const dt=10000000000000001e-36;let vt=$[0];for(let mt=1;mt<=$.length;mt++){const Gt=mt%$.length,Ut=$[Gt],Jt=Ut.x-vt.x,Kt=Ut.y-vt.y,Yt=Jt*Jt+Kt*Kt,Y=Math.max(Math.abs(Ut.x),Math.abs(Ut.y),Math.abs(vt.x),Math.abs(vt.y)),de=dt*Y*Y;if(Yt<=de){$.splice(Gt,1),mt--;continue}vt=Ut}}I(y),Q.forEach(I);const R=Q.length,T=y;for(let $=0;$<R;$++){const ut=Q[$];y=y.concat(ut)}function O($,ut,dt){return ut||he("ExtrudeGeometry: vec does not exist"),$.clone().addScaledVector(ut,dt)}const b=y.length;function P($,ut,dt){let vt,mt,Gt;const Ut=$.x-ut.x,Jt=$.y-ut.y,Kt=dt.x-$.x,Yt=dt.y-$.y,Y=Ut*Ut+Jt*Jt,de=Ut*Yt-Jt*Kt;if(Math.abs(de)>Number.EPSILON){const Xt=Math.sqrt(Y),ce=Math.sqrt(Kt*Kt+Yt*Yt),Ct=ut.x-Jt/Xt,we=ut.y+Ut/Xt,kt=dt.x-Yt/ce,ft=dt.y+Kt/ce,U=((kt-Ct)*Yt-(ft-we)*Kt)/(Ut*Yt-Jt*Kt);vt=Ct+Ut*U-$.x,mt=we+Jt*U-$.y;const B=vt*vt+mt*mt;if(B<=2)return new lt(vt,mt);Gt=Math.sqrt(B/2)}else{let Xt=!1;Ut>Number.EPSILON?Kt>Number.EPSILON&&(Xt=!0):Ut<-Number.EPSILON?Kt<-Number.EPSILON&&(Xt=!0):Math.sign(Jt)===Math.sign(Yt)&&(Xt=!0),Xt?(vt=-Jt,mt=Ut,Gt=Math.sqrt(Y)):(vt=Ut,mt=Jt,Gt=Math.sqrt(Y/2))}return new lt(vt/Gt,mt/Gt)}const N=[];for(let $=0,ut=T.length,dt=ut-1,vt=$+1;$<ut;$++,dt++,vt++)dt===ut&&(dt=0),vt===ut&&(vt=0),N[$]=P(T[$],T[dt],T[vt]);const H=[];let X,ht=N.concat();for(let $=0,ut=R;$<ut;$++){const dt=Q[$];X=[];for(let vt=0,mt=dt.length,Gt=mt-1,Ut=vt+1;vt<mt;vt++,Gt++,Ut++)Gt===mt&&(Gt=0),Ut===mt&&(Ut=0),X[vt]=P(dt[vt],dt[Gt],dt[Ut]);H.push(X),ht=ht.concat(X)}let Et;if(g===0)Et=fs.triangulateShape(T,Q);else{const $=[],ut=[];for(let dt=0;dt<g;dt++){const vt=dt/g,mt=d*Math.cos(vt*Math.PI/2),Gt=A*Math.sin(vt*Math.PI/2)+w;for(let Ut=0,Jt=T.length;Ut<Jt;Ut++){const Kt=O(T[Ut],N[Ut],Gt);K(Kt.x,Kt.y,-mt),vt===0&&$.push(Kt)}for(let Ut=0,Jt=R;Ut<Jt;Ut++){const Kt=Q[Ut];X=H[Ut];const Yt=[];for(let Y=0,de=Kt.length;Y<de;Y++){const Xt=O(Kt[Y],X[Y],Gt);K(Xt.x,Xt.y,-mt),vt===0&&Yt.push(Xt)}vt===0&&ut.push(Yt)}}Et=fs.triangulateShape($,ut)}const j=Et.length,z=A+w;for(let $=0;$<b;$++){const ut=f?O(y[$],ht[$],z):y[$];E?(m.copy(v.normals[0]).multiplyScalar(ut.x),C.copy(v.binormals[0]).multiplyScalar(ut.y),S.copy(M[0]).add(m).add(C),K(S.x,S.y,S.z)):K(ut.x,ut.y,0)}for(let $=1;$<=h;$++)for(let ut=0;ut<b;ut++){const dt=f?O(y[ut],ht[ut],z):y[ut];E?(m.copy(v.normals[$]).multiplyScalar(dt.x),C.copy(v.binormals[$]).multiplyScalar(dt.y),S.copy(M[$]).add(m).add(C),K(S.x,S.y,S.z)):K(dt.x,dt.y,u/h*$)}for(let $=g-1;$>=0;$--){const ut=$/g,dt=d*Math.cos(ut*Math.PI/2),vt=A*Math.sin(ut*Math.PI/2)+w;for(let mt=0,Gt=T.length;mt<Gt;mt++){const Ut=O(T[mt],N[mt],vt);K(Ut.x,Ut.y,u+dt)}for(let mt=0,Gt=Q.length;mt<Gt;mt++){const Ut=Q[mt];X=H[mt];for(let Jt=0,Kt=Ut.length;Jt<Kt;Jt++){const Yt=O(Ut[Jt],X[Jt],vt);E?K(Yt.x,Yt.y+M[h-1].y,M[h-1].x+dt):K(Yt.x,Yt.y,u+dt)}}}F(),k();function F(){const $=s.length/3;if(f){let ut=0,dt=b*ut;for(let vt=0;vt<j;vt++){const mt=Et[vt];et(mt[2]+dt,mt[1]+dt,mt[0]+dt)}ut=h+g*2,dt=b*ut;for(let vt=0;vt<j;vt++){const mt=Et[vt];et(mt[0]+dt,mt[1]+dt,mt[2]+dt)}}else{for(let ut=0;ut<j;ut++){const dt=Et[ut];et(dt[2],dt[1],dt[0])}for(let ut=0;ut<j;ut++){const dt=Et[ut];et(dt[0]+b*h,dt[1]+b*h,dt[2]+b*h)}}n.addGroup($,s.length/3-$,0)}function k(){const $=s.length/3;let ut=0;J(T,ut),ut+=T.length;for(let dt=0,vt=Q.length;dt<vt;dt++){const mt=Q[dt];J(mt,ut),ut+=mt.length}n.addGroup($,s.length/3-$,1)}function J($,ut){let dt=$.length;for(;--dt>=0;){const vt=dt;let mt=dt-1;mt<0&&(mt=$.length-1);for(let Gt=0,Ut=h+g*2;Gt<Ut;Gt++){const Jt=b*Gt,Kt=b*(Gt+1),Yt=ut+vt+Jt,Y=ut+mt+Jt,de=ut+mt+Kt,Xt=ut+vt+Kt;st(Yt,Y,de,Xt)}}}function K($,ut,dt){c.push($),c.push(ut),c.push(dt)}function et($,ut,dt){pt($),pt(ut),pt(dt);const vt=s.length/3,mt=x.generateTopUV(n,s,vt-3,vt-2,vt-1);At(mt[0]),At(mt[1]),At(mt[2])}function st($,ut,dt,vt){pt($),pt(ut),pt(vt),pt(ut),pt(dt),pt(vt);const mt=s.length/3,Gt=x.generateSideWallUV(n,s,mt-6,mt-3,mt-2,mt-1);At(Gt[0]),At(Gt[1]),At(Gt[3]),At(Gt[1]),At(Gt[2]),At(Gt[3])}function pt($){s.push(c[$*3+0]),s.push(c[$*3+1]),s.push(c[$*3+2])}function At($){r.push($.x),r.push($.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Wd(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new po[s.type]().fromJSON(s)),new xc(n,t.options)}}const Yd={generateTopUV:function(i,t,e,n,s){const r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new lt(r,o),new lt(a,c),new lt(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){const o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],d=t[s*3+1],A=t[s*3+2],w=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new lt(o,1-c),new lt(l,1-u),new lt(f,1-A),new lt(w,1-p)]:[new lt(a,1-c),new lt(h,1-u),new lt(d,1-A),new lt(g,1-p)]}};function Wd(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Ar extends ve{constructor(t=[new lt(0,-.5),new lt(.5,0),new lt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Zt(s,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],h=1/e,u=new L,f=new lt,d=new L,A=new L,w=new L;let g=0,p=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:g=t[x+1].x-t[x].x,p=t[x+1].y-t[x].y,d.x=p*1,d.y=-g,d.z=p*0,w.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:w.normalize(),c.push(w.x,w.y,w.z);break;default:g=t[x+1].x-t[x].x,p=t[x+1].y-t[x].y,d.x=p*1,d.y=-g,d.z=p*0,A.copy(d),d.x+=w.x,d.y+=w.y,d.z+=w.z,d.normalize(),c.push(d.x,d.y,d.z),w.copy(A)}for(let x=0;x<=e;x++){const M=n+x*h*s,E=Math.sin(M),v=Math.cos(M);for(let C=0;C<=t.length-1;C++){u.x=t[C].x*E,u.y=t[C].y,u.z=t[C].x*v,o.push(u.x,u.y,u.z),f.x=x/e,f.y=C/(t.length-1),a.push(f.x,f.y);const m=c[3*C+0]*E,S=c[3*C+1],G=c[3*C+0]*v;l.push(m,S,G)}}for(let x=0;x<e;x++)for(let M=0;M<t.length-1;M++){const E=M+x*t.length,v=E,C=E+t.length,m=E+t.length+1,S=E+1;r.push(v,C,S),r.push(m,S,C)}this.setIndex(r),this.setAttribute("position",new Vt(o,3)),this.setAttribute("uv",new Vt(a,2)),this.setAttribute("normal",new Vt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ar(t.points,t.segments,t.phiStart,t.phiLength)}}class on extends ve{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,f=e/c,d=[],A=[],w=[],g=[];for(let p=0;p<h;p++){const x=p*f-o;for(let M=0;M<l;M++){const E=M*u-r;A.push(E,-x,0),w.push(0,0,1),g.push(M/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let x=0;x<a;x++){const M=x+l*p,E=x+l*(p+1),v=x+1+l*(p+1),C=x+1+l*p;d.push(M,E,C),d.push(E,v,C)}this.setIndex(d),this.setAttribute("position",new Vt(A,3)),this.setAttribute("normal",new Vt(w,3)),this.setAttribute("uv",new Vt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new on(t.width,t.height,t.widthSegments,t.heightSegments)}}class xe extends ve{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const h=[],u=new L,f=new L,d=[],A=[],w=[],g=[];for(let p=0;p<=n;p++){const x=[],M=p/n,E=o+M*a,v=t*Math.cos(E),C=Math.sqrt(t*t-v*v);let m=0;p===0&&o===0?m=.5/e:p===n&&c===Math.PI&&(m=-.5/e);for(let S=0;S<=e;S++){const G=S/e,y=s+G*r;u.x=-C*Math.cos(y),u.y=v,u.z=C*Math.sin(y),A.push(u.x,u.y,u.z),f.copy(u).normalize(),w.push(f.x,f.y,f.z),g.push(G+m,1-M),x.push(l++)}h.push(x)}for(let p=0;p<n;p++)for(let x=0;x<e;x++){const M=h[p][x+1],E=h[p][x],v=h[p+1][x],C=h[p+1][x+1];(p!==0||o>0)&&d.push(M,E,C),(p!==n-1||c<Math.PI)&&d.push(E,v,C)}this.setIndex(d),this.setAttribute("position",new Vt(A,3)),this.setAttribute("normal",new Vt(w,3)),this.setAttribute("uv",new Vt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xe(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class qs extends ve{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);const c=[],l=[],h=[],u=[],f=new L,d=new L,A=new L;for(let w=0;w<=n;w++){const g=o+w/n*a;for(let p=0;p<=s;p++){const x=p/s*r;d.x=(t+e*Math.cos(g))*Math.cos(x),d.y=(t+e*Math.cos(g))*Math.sin(x),d.z=e*Math.sin(g),l.push(d.x,d.y,d.z),f.x=t*Math.cos(x),f.y=t*Math.sin(x),A.subVectors(d,f).normalize(),h.push(A.x,A.y,A.z),u.push(p/s),u.push(w/n)}}for(let w=1;w<=n;w++)for(let g=1;g<=s;g++){const p=(s+1)*w+g-1,x=(s+1)*(w-1)+g-1,M=(s+1)*(w-1)+g,E=(s+1)*w+g;c.push(p,x,E),c.push(x,M,E)}this.setIndex(c),this.setAttribute("position",new Vt(l,3)),this.setAttribute("normal",new Vt(h,3)),this.setAttribute("uv",new Vt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qs(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}class Nn extends ve{constructor(t=new eu(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new L,c=new L,l=new lt;let h=new L;const u=[],f=[],d=[],A=[];w(),this.setIndex(A),this.setAttribute("position",new Vt(u,3)),this.setAttribute("normal",new Vt(f,3)),this.setAttribute("uv",new Vt(d,2));function w(){for(let M=0;M<e;M++)g(M);g(r===!1?e:0),x(),p()}function g(M){h=t.getPointAt(M/e,h);const E=o.normals[M],v=o.binormals[M];for(let C=0;C<=s;C++){const m=C/s*Math.PI*2,S=Math.sin(m),G=-Math.cos(m);c.x=G*E.x+S*v.x,c.y=G*E.y+S*v.y,c.z=G*E.z+S*v.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function p(){for(let M=1;M<=e;M++)for(let E=1;E<=s;E++){const v=(s+1)*(M-1)+(E-1),C=(s+1)*M+(E-1),m=(s+1)*M+E,S=(s+1)*(M-1)+E;A.push(v,C,S),A.push(C,m,S)}}function x(){for(let M=0;M<=e;M++)for(let E=0;E<=s;E++)l.x=M/e,l.y=E/s,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Nn(new po[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}function vs(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];if(Tl(s))s.isRenderTargetTexture?(zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Tl(s[0])){const r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function tn(i){const t={};for(let e=0;e<i.length;e++){const n=vs(i[e]);for(const s in n)t[s]=n[s]}return t}function Tl(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Xd(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function cu(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oe.workingColorSpace}const Kd={clone:vs,merge:tn};var jd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class On extends Hi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jd,this.fragmentShader=qd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=vs(t.uniforms),this.uniformsGroups=Xd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const n in t.uniforms){const s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new It().setHex(s.value);break;case"v2":this.uniforms[n].value=new lt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new L().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ce().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Wt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ie().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class Zd extends On{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ae extends Hi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new It(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=za,this.normalScale=new lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class vc extends ae{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new lt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Zt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new It(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new It(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new It(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return ps('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){ps('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class $d extends Hi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ef,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class t0 extends Hi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const ta={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(_l(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!_l(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function _l(i){try{const t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}class e0{constructor(t,e,n){const s=this;let r=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){const u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){const d=l[u],A=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return A}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const n0=new e0;class Cc{constructor(t){this.manager=t!==void 0?t:n0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}}Cc.DEFAULT_MATERIAL_NAME="__DEFAULT";const rs=new WeakMap;class i0 extends Cc{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=ta.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let u=rs.get(o);u===void 0&&(u=[],rs.set(o,u)),u.push({onLoad:e,onError:s})}return o}const a=ir("img");function c(){h(),e&&e(this);const u=rs.get(this)||[];for(let f=0;f<u.length;f++){const d=u[f];d.onLoad&&d.onLoad(this)}rs.delete(this),r.manager.itemEnd(t)}function l(u){h(),s&&s(u),ta.remove(`image:${t}`);const f=rs.get(this)||[];for(let d=0;d<f.length;d++){const A=f[d];A.onError&&A.onError(u)}rs.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ta.add(`image:${t}`,a),r.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}}class s0 extends Cc{constructor(t){super(t)}load(t,e,n,s){const r=new Je,o=new i0(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}}class lu extends me{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new It(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}const ea=new ie,Ul=new L,Pl=new L;class hu{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new lt(512,512),this.mapType=pn,this.map=null,this.mapPass=null,this.matrix=new ie,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new or,this._frameExtents=new lt(1,1),this._viewportCount=1,this._viewports=[new Ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;Ul.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ul),Pl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Pl),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){ea.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(ea,t.coordinateSystem,t.reversedDepth);const r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===nr||t.reversedDepth?e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),e.multiply(ea)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Yr=new L,Wr=new be,Gn=new L;class uu extends me{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ie,this.projectionMatrix=new ie,this.projectionMatrixInverse=new ie,this.coordinateSystem=Ln,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Yr,Wr,Gn),Gn.x===1&&Gn.y===1&&Gn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Yr,Wr,Gn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Yr,Wr,Gn),Gn.x===1&&Gn.y===1&&Gn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Yr,Wr,Gn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const fi=new L,Fl=new lt,Ll=new lt;class dn extends uu{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=sr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ws*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return sr*2*Math.atan(Math.tan(Ws*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){fi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(fi.x,fi.y).multiplyScalar(-t/fi.z),fi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(fi.x,fi.y).multiplyScalar(-t/fi.z)}getViewSize(t,e){return this.getViewBounds(t,Fl,Ll),e.subVectors(Ll,Fl)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ws*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class r0 extends hu{constructor(){super(new dn(90,1,.5,500)),this.isPointLightShadow=!0}}class o0 extends lu{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new r0}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class fu extends uu{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class a0 extends hu{constructor(){super(new fu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class du extends lu{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(me.DEFAULT_UP),this.updateMatrix(),this.target=new me,this.shadow=new a0}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}const os=-90,as=1;class Ka extends me{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new dn(os,as,t,e);s.layers=this.layers,this.add(s);const r=new dn(os,as,t,e);r.layers=this.layers,this.add(r);const o=new dn(os,as,t,e);o.layers=this.layers,this.add(o);const a=new dn(os,as,t,e);a.layers=this.layers,this.add(a);const c=new dn(os,as,t,e);c.layers=this.layers,this.add(c);const l=new dn(os,as,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===Ln)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===nr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),A=t.xr.enabled;t.xr.enabled=!1;const w=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=w,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=A,n.texture.needsPMREMUpdate=!0}}class c0 extends dn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}class Il{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Zt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Zt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class l0 extends Di{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}}function Ol(i,t,e,n){const s=h0(n);switch(e){case Uh:return i*t;case Mo:return i*t/s.components*s.byteLength;case cc:return i*t/s.components*s.byteLength;case Ii:return i*t*2/s.components*s.byteLength;case lc:return i*t*2/s.components*s.byteLength;case Ph:return i*t*3/s.components*s.byteLength;case Fn:return i*t*4/s.components*s.byteLength;case hc:return i*t*4/s.components*s.byteLength;case $r:case to:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case eo:case no:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ga:case Ea:return Math.max(i,16)*Math.max(t,8)/4;case pa:case ma:return Math.max(i,8)*Math.max(t,8)/2;case wa:case Ma:case va:case Ca:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case xa:case lo:case Sa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ba:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Da:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ra:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ba:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Qa:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ya:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ta:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case _a:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ua:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Pa:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Fa:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case La:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ia:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Oa:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Na:case Ga:case ka:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ha:case Va:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ho:case Ja:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function h0(i){switch(i){case pn:case Qh:return{byteLength:1,components:1};case tr:case yh:case Dn:return{byteLength:2,components:1};case oc:case ac:return{byteLength:2,components:4};case Yn:case rc:case vn:return{byteLength:4,components:1};case Th:case _h:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:sc}}));typeof window<"u"&&(window.__THREE__?zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=sc);function Au(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function u0(i){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){const h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,A)=>d.start-A.start);let f=0;for(let d=1;d<u.length;d++){const A=u[f],w=u[d];w.start<=A.start+A.count+1?A.count=Math.max(A.count,w.start+w.count-A.start):(++f,u[f]=w)}u.length=f+1;for(let d=0,A=u.length;d<A;d++){const w=u[d];i.bufferSubData(l,w.start*h.BYTES_PER_ELEMENT,h,w.start,w.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var f0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,d0=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,A0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,p0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,g0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,m0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,E0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,w0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,M0=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,x0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,v0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,C0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,S0=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,B0=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,D0=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,R0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,b0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Q0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,y0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,T0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,_0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,U0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,P0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,F0=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,L0=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,I0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,O0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,N0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,G0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,k0="gl_FragColor = linearToOutputTexel( gl_FragColor );",H0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,V0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,J0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,z0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Y0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,W0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,X0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,K0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,j0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,q0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Z0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,$0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,tA=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,eA=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,nA=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,iA=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,sA=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,rA=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,oA=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,aA=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cA=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lA=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,hA=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,uA=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,fA=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,dA=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,AA=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,pA=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gA=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mA=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,EA=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,wA=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,MA=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,xA=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vA=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,CA=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,SA=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,BA=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,DA=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,RA=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,bA=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,QA=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,yA=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,TA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_A=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,UA=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,PA=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,FA=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,LA=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,IA=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,OA=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,NA=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,GA=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,kA=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,HA=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,VA=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,JA=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,zA=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,YA=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,WA=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,XA=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,KA=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,jA=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,qA=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ZA=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,$A=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,tp=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,ep=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,np=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ip=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sp=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,rp=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,op=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,ap=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,cp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,lp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,hp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const up=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,fp=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ap=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mp=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Ep=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,wp=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Mp=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,xp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,vp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cp=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Sp=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Bp=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Dp=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Rp=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,bp=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Qp=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,yp=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Tp=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,_p=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Up=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Pp=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Fp=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Lp=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ip=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Op=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Np=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Gp=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,kp=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Hp=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Vp=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Jp=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,te={alphahash_fragment:f0,alphahash_pars_fragment:d0,alphamap_fragment:A0,alphamap_pars_fragment:p0,alphatest_fragment:g0,alphatest_pars_fragment:m0,aomap_fragment:E0,aomap_pars_fragment:w0,batching_pars_vertex:M0,batching_vertex:x0,begin_vertex:v0,beginnormal_vertex:C0,bsdfs:S0,iridescence_fragment:B0,bumpmap_pars_fragment:D0,clipping_planes_fragment:R0,clipping_planes_pars_fragment:b0,clipping_planes_pars_vertex:Q0,clipping_planes_vertex:y0,color_fragment:T0,color_pars_fragment:_0,color_pars_vertex:U0,color_vertex:P0,common:F0,defaultnormal_vertex:L0,displacementmap_pars_vertex:I0,displacementmap_vertex:O0,emissivemap_fragment:N0,emissivemap_pars_fragment:G0,colorspace_fragment:k0,colorspace_pars_fragment:H0,envmap_fragment:V0,envmap_common_pars_fragment:J0,envmap_pars_fragment:z0,envmap_pars_vertex:Y0,envmap_physical_pars_fragment:iA,envmap_vertex:W0,fog_vertex:X0,fog_pars_vertex:K0,fog_fragment:j0,fog_pars_fragment:q0,gradientmap_pars_fragment:Z0,lightmap_pars_fragment:$0,lights_lambert_fragment:tA,lights_lambert_pars_fragment:eA,lights_pars_begin:nA,lights_toon_fragment:sA,lights_toon_pars_fragment:rA,lights_phong_fragment:oA,lights_phong_pars_fragment:aA,lights_physical_fragment:cA,lights_physical_pars_fragment:lA,lights_fragment_begin:hA,lights_fragment_maps:uA,lights_fragment_end:fA,lightprobes_pars_fragment:dA,logdepthbuf_fragment:AA,logdepthbuf_pars_fragment:pA,logdepthbuf_pars_vertex:gA,logdepthbuf_vertex:mA,map_fragment:EA,map_pars_fragment:wA,map_particle_fragment:MA,map_particle_pars_fragment:xA,metalnessmap_fragment:vA,metalnessmap_pars_fragment:CA,morphinstance_vertex:SA,morphcolor_vertex:BA,morphnormal_vertex:DA,morphtarget_pars_vertex:RA,morphtarget_vertex:bA,normal_fragment_begin:QA,normal_fragment_maps:yA,normal_pars_fragment:TA,normal_pars_vertex:_A,normal_vertex:UA,normalmap_pars_fragment:PA,clearcoat_normal_fragment_begin:FA,clearcoat_normal_fragment_maps:LA,clearcoat_pars_fragment:IA,iridescence_pars_fragment:OA,opaque_fragment:NA,packing:GA,premultiplied_alpha_fragment:kA,project_vertex:HA,dithering_fragment:VA,dithering_pars_fragment:JA,roughnessmap_fragment:zA,roughnessmap_pars_fragment:YA,shadowmap_pars_fragment:WA,shadowmap_pars_vertex:XA,shadowmap_vertex:KA,shadowmask_pars_fragment:jA,skinbase_vertex:qA,skinning_pars_vertex:ZA,skinning_vertex:$A,skinnormal_vertex:tp,specularmap_fragment:ep,specularmap_pars_fragment:np,tonemapping_fragment:ip,tonemapping_pars_fragment:sp,transmission_fragment:rp,transmission_pars_fragment:op,uv_pars_fragment:ap,uv_pars_vertex:cp,uv_vertex:lp,worldpos_vertex:hp,background_vert:up,background_frag:fp,backgroundCube_vert:dp,backgroundCube_frag:Ap,cube_vert:pp,cube_frag:gp,depth_vert:mp,depth_frag:Ep,distance_vert:wp,distance_frag:Mp,equirect_vert:xp,equirect_frag:vp,linedashed_vert:Cp,linedashed_frag:Sp,meshbasic_vert:Bp,meshbasic_frag:Dp,meshlambert_vert:Rp,meshlambert_frag:bp,meshmatcap_vert:Qp,meshmatcap_frag:yp,meshnormal_vert:Tp,meshnormal_frag:_p,meshphong_vert:Up,meshphong_frag:Pp,meshphysical_vert:Fp,meshphysical_frag:Lp,meshtoon_vert:Ip,meshtoon_frag:Op,points_vert:Np,points_frag:Gp,shadow_vert:kp,shadow_frag:Hp,sprite_vert:Vp,sprite_frag:Jp},Tt={common:{diffuse:{value:new It(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Wt}},envmap:{envMap:{value:null},envMapRotation:{value:new Wt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Wt},normalScale:{value:new lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new It(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new It(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0},uvTransform:{value:new Wt}},sprite:{diffuse:{value:new It(16777215)},opacity:{value:1},center:{value:new lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}}},zn={basic:{uniforms:tn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:tn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new It(0)},envMapIntensity:{value:1}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:tn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new It(0)},specular:{value:new It(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:tn([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new It(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:tn([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new It(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:tn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:tn([Tt.points,Tt.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:tn([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:tn([Tt.common,Tt.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:tn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:tn([Tt.sprite,Tt.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new Wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Wt}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distance:{uniforms:tn([Tt.common,Tt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distance_vert,fragmentShader:te.distance_frag},shadow:{uniforms:tn([Tt.lights,Tt.fog,{color:{value:new It(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};zn.physical={uniforms:tn([zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Wt},clearcoatNormalScale:{value:new lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Wt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Wt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Wt},sheen:{value:0},sheenColor:{value:new It(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Wt},transmissionSamplerSize:{value:new lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Wt},attenuationDistance:{value:0},attenuationColor:{value:new It(0)},specularColor:{value:new It(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Wt},anisotropyVector:{value:new lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Wt}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};const Xr={r:0,b:0,g:0},zp=new ie,pu=new Wt;pu.set(-1,0,0,0,1,0,0,0,1);function Yp(i,t,e,n,s,r){const o=new It(0);let a=s===!0?0:1,c,l,h=null,u=0,f=null;function d(x){let M=x.isScene===!0?x.background:null;if(M&&M.isTexture){const E=x.backgroundBlurriness>0;M=t.get(M,E)}return M}function A(x){let M=!1;const E=d(x);E===null?g(o,a):E&&E.isColor&&(g(E,1),M=!0);const v=i.xr.getEnvironmentBlendMode();v==="additive"?e.buffers.color.setClear(0,0,0,1,r):v==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function w(x,M){const E=d(M);E&&E.isCubeTexture?(l===void 0&&(l=new qt(new en(1,1,1),new On({name:"BackgroundCubeMaterial",uniforms:vs(zn.backgroundCube.uniforms),vertexShader:zn.backgroundCube.vertexShader,fragmentShader:zn.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(v,C,m){this.matrixWorld.copyPosition(m.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=E,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(zp.makeRotationFromEuler(M.backgroundRotation)).transpose(),E.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(pu),l.material.toneMapped=oe.getTransfer(E.colorSpace)!==ge,(h!==E||u!==E.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=E,u=E.version,f=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new qt(new on(2,2),new On({name:"BackgroundMaterial",uniforms:vs(zn.background.uniforms),vertexShader:zn.background.vertexShader,fragmentShader:zn.background.fragmentShader,side:Li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=oe.getTransfer(E.colorSpace)!==ge,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(h!==E||u!==E.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=E,u=E.version,f=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function g(x,M){x.getRGB(Xr,cu(i)),e.buffers.color.setClear(Xr.r,Xr.g,Xr.b,M,r)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,M=1){o.set(x),a=M,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(x){a=x,g(o,a)},render:A,addToRenderList:w,dispose:p}}function Wp(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,o=!1;function a(Q,_,I,R,T){let O=!1;const b=u(Q,R,I,_);r!==b&&(r=b,l(r.object)),O=d(Q,R,I,T),O&&A(Q,R,I,T),T!==null&&t.update(T,i.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,E(Q,_,I,R),T!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(T).buffer))}function c(){return i.createVertexArray()}function l(Q){return i.bindVertexArray(Q)}function h(Q){return i.deleteVertexArray(Q)}function u(Q,_,I,R){const T=R.wireframe===!0;let O=n[_.id];O===void 0&&(O={},n[_.id]=O);const b=Q.isInstancedMesh===!0?Q.id:0;let P=O[b];P===void 0&&(P={},O[b]=P);let N=P[I.id];N===void 0&&(N={},P[I.id]=N);let H=N[T];return H===void 0&&(H=f(c()),N[T]=H),H}function f(Q){const _=[],I=[],R=[];for(let T=0;T<e;T++)_[T]=0,I[T]=0,R[T]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:_,enabledAttributes:I,attributeDivisors:R,object:Q,attributes:{},index:null}}function d(Q,_,I,R){const T=r.attributes,O=_.attributes;let b=0;const P=I.getAttributes();for(const N in P)if(P[N].location>=0){const X=T[N];let ht=O[N];if(ht===void 0&&(N==="instanceMatrix"&&Q.instanceMatrix&&(ht=Q.instanceMatrix),N==="instanceColor"&&Q.instanceColor&&(ht=Q.instanceColor)),X===void 0||X.attribute!==ht||ht&&X.data!==ht.data)return!0;b++}return r.attributesNum!==b||r.index!==R}function A(Q,_,I,R){const T={},O=_.attributes;let b=0;const P=I.getAttributes();for(const N in P)if(P[N].location>=0){let X=O[N];X===void 0&&(N==="instanceMatrix"&&Q.instanceMatrix&&(X=Q.instanceMatrix),N==="instanceColor"&&Q.instanceColor&&(X=Q.instanceColor));const ht={};ht.attribute=X,X&&X.data&&(ht.data=X.data),T[N]=ht,b++}r.attributes=T,r.attributesNum=b,r.index=R}function w(){const Q=r.newAttributes;for(let _=0,I=Q.length;_<I;_++)Q[_]=0}function g(Q){p(Q,0)}function p(Q,_){const I=r.newAttributes,R=r.enabledAttributes,T=r.attributeDivisors;I[Q]=1,R[Q]===0&&(i.enableVertexAttribArray(Q),R[Q]=1),T[Q]!==_&&(i.vertexAttribDivisor(Q,_),T[Q]=_)}function x(){const Q=r.newAttributes,_=r.enabledAttributes;for(let I=0,R=_.length;I<R;I++)_[I]!==Q[I]&&(i.disableVertexAttribArray(I),_[I]=0)}function M(Q,_,I,R,T,O,b){b===!0?i.vertexAttribIPointer(Q,_,I,T,O):i.vertexAttribPointer(Q,_,I,R,T,O)}function E(Q,_,I,R){w();const T=R.attributes,O=I.getAttributes(),b=_.defaultAttributeValues;for(const P in O){const N=O[P];if(N.location>=0){let H=T[P];if(H===void 0&&(P==="instanceMatrix"&&Q.instanceMatrix&&(H=Q.instanceMatrix),P==="instanceColor"&&Q.instanceColor&&(H=Q.instanceColor)),H!==void 0){const X=H.normalized,ht=H.itemSize,Et=t.get(H);if(Et===void 0)continue;const j=Et.buffer,z=Et.type,F=Et.bytesPerElement,k=z===i.INT||z===i.UNSIGNED_INT||H.gpuType===rc;if(H.isInterleavedBufferAttribute){const J=H.data,K=J.isInterleavedBuffer===!0?J.stride:J.itemSize,et=H.offset;if(J.isInstancedInterleavedBuffer||J.isInstancedBufferAttribute){for(let st=0;st<N.locationSize;st++)p(N.location+st,J.meshPerAttribute);Q.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let st=0;st<N.locationSize;st++)g(N.location+st);i.bindBuffer(i.ARRAY_BUFFER,j);for(let st=0;st<N.locationSize;st++)M(N.location+st,ht/N.locationSize,z,X,K*F,(et+ht/N.locationSize*st)*F,k)}else{if(H.isInstancedBufferAttribute){for(let J=0;J<N.locationSize;J++)p(N.location+J,H.meshPerAttribute);Q.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let J=0;J<N.locationSize;J++)g(N.location+J);i.bindBuffer(i.ARRAY_BUFFER,j);for(let J=0;J<N.locationSize;J++)M(N.location+J,ht/N.locationSize,z,X,ht*F,ht/N.locationSize*J*F,k)}}else if(b!==void 0){const X=b[P];if(X!==void 0)switch(X.length){case 2:i.vertexAttrib2fv(N.location,X);break;case 3:i.vertexAttrib3fv(N.location,X);break;case 4:i.vertexAttrib4fv(N.location,X);break;default:i.vertexAttrib1fv(N.location,X)}}}}x()}function v(){G();for(const Q in n){const _=n[Q];for(const I in _){const R=_[I];for(const T in R){const O=R[T];for(const b in O)h(O[b].object),delete O[b];delete R[T]}}delete n[Q]}}function C(Q){if(n[Q.id]===void 0)return;const _=n[Q.id];for(const I in _){const R=_[I];for(const T in R){const O=R[T];for(const b in O)h(O[b].object),delete O[b];delete R[T]}}delete n[Q.id]}function m(Q){for(const _ in n){const I=n[_];for(const R in I){const T=I[R];if(T[Q.id]===void 0)continue;const O=T[Q.id];for(const b in O)h(O[b].object),delete O[b];delete T[Q.id]}}}function S(Q){for(const _ in n){const I=n[_],R=Q.isInstancedMesh===!0?Q.id:0,T=I[R];if(T!==void 0){for(const O in T){const b=T[O];for(const P in b)h(b[P].object),delete b[P];delete T[O]}delete I[R],Object.keys(I).length===0&&delete n[_]}}}function G(){y(),o=!0,r!==s&&(r=s,l(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:G,resetDefaultState:y,dispose:v,releaseStatesOfGeometry:C,releaseStatesOfObject:S,releaseStatesOfProgram:m,initAttributes:w,enableAttribute:g,disableUnusedAttributes:x}}function Xp(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function o(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function a(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let f=0;for(let d=0;d<h;d++)f+=l[d];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Kp(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const m=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(m){return!(m!==Fn&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(m){const S=m===Dn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(m!==pn&&m!==vn&&!S&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(m){if(m==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(zt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&zt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),A=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),v=i.getParameter(i.MAX_SAMPLES),C=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:A,maxTextureSize:w,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:x,maxVaryings:M,maxFragmentUniforms:E,maxSamples:v,samples:C}}function jp(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new Jn,a=new Wt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const A=u.clippingPlanes,w=u.clipIntersection,g=u.clipShadows,p=i.get(u);if(!s||A===null||A.length===0||r&&!g)r?h(null):l();else{const x=r?0:n,M=x*4;let E=p.clippingState||null;c.value=E,E=h(A,f,M,d);for(let v=0;v!==M;++v)E[v]=e[v];p.clippingState=E,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,A){const w=u!==null?u.length:0;let g=null;if(w!==0){if(g=c.value,A!==!0||g===null){const p=d+w*4,x=f.matrixWorldInverse;a.getNormalMatrix(x),(g===null||g.length<p)&&(g=new Float32Array(p));for(let M=0,E=d;M!==w;++M,E+=4)o.copy(u[M]).applyMatrix4(x,a),o.normal.toArray(g,E),g[E+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=w,t.numIntersection=0,g}}class Sc extends Sn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Kh(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new en(5,5,5),r=new On({name:"CubemapFromEquirect",uniforms:vs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:rn,blending:As});r.uniforms.tEquirect.value=e;const o=new qt(s,r),a=e.minFilter;return e.minFilter===Pn&&(e.minFilter=Pe),new Ka(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}const Nl=256,qp=3,Zp=20,gu=256,mu=16,$p=3,tg=new L,eg=new It;class go{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ka(1,10,null),this._boxMesh=new qt(new en(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){const{size:o=256,position:a=tg}=r,c=this._renderer;this._setSize(o);const l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);const u=c.autoClear,f=c.autoClearColor,d=c.autoClearDepth,A=c.autoClearStencil,w=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,w===null&&(t.background=c.getClearColor(eg));const g=new Ka(n,s,h);return g.position.copy(a),g.update(c,t),c.autoClear=u,c.autoClearColor=f,c.autoClearDepth=d,c.autoClearStencil=A,t.background=w,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=kl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Nl,Gh(t))}_fromTexture(t,e){t.mapping===Es||t.mapping===$s?this._setSize(t.image.length===0?Nl:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){const t=this._cubeSize,e=Gl(t,!1,!1),n=Math.log2(t)-qp;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Gl(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;const o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Es||t.mapping===$s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hl()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=kl()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ng(),this._integrationMaterial=ig());const e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/mu);for(let o=0;o<=n;o++){const a=go.lodToRoughness(o,n);if(o>n-$p)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{const c=a>0?Math.log2(e)+.5*Math.log2(6/(gu*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=sg());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}}function Gl(i,t,e){return new Sc(i,{minFilter:Pn,generateMipmaps:t,type:Dn,colorSpace:er,depthBuffer:e})}function pr(i,t,e){return new On({name:i,uniforms:t,vertexShader:te.cube_vert,fragmentShader:e,side:rn,blending:As,depthTest:!1,depthWrite:!1})}function ng(){return pr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${gu}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function ig(){return pr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:mu}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function sg(){return pr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Zp}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function kl(){return pr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Hl(){return pr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function rg(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){const d=f.mapping;if(d===Zr||d===Ro)if(t.has(f)){const A=t.get(f).texture;return a(A,f.mapping)}else{const A=f.image;if(A&&A.height>0){const w=new Sc(A.height);return w.fromEquirectangularTexture(i,f),t.set(f,w),f.addEventListener("dispose",l),a(w.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const d=f.mapping,A=d===Zr||d===Ro,w=d===Es||d===$s;if(A||w){let g=e.get(f);const p=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==p)return n===null&&(n=new go(i)),g=A?n.fromEquirectangular(f,g):n.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),g.texture;if(g!==void 0)return g.texture;{const x=f.image;return A&&x&&x.height>0||w&&x&&c(x)?(n===null&&(n=new go(i)),g=A?n.fromEquirectangular(f):n.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),f.addEventListener("dispose",h),g.texture):null}}}return f}function a(f,d){return d===Zr?f.mapping=Es:d===Ro&&(f.mapping=$s),f}function c(f){let d=0;const A=6;for(let w=0;w<A;w++)f[w]!==void 0&&d++;return d===A}function l(f){const d=f.target;d.removeEventListener("dispose",l);const A=t.get(d);A!==void 0&&(t.delete(d),A.dispose())}function h(f){const d=f.target;d.removeEventListener("dispose",h);const A=e.get(d);A!==void 0&&(e.delete(d),A.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function og(i){const t={};function e(n){if(t[n]!==void 0)return t[n];const s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&ps("WebGLRenderer: "+n+" extension not supported."),s}}}function ag(i,t,e,n){const s={},r=new WeakMap,o=new FinalizationRegistry(A=>delete s[A]);function a(A){c(A.target)}function c(A){A.index!==null&&t.remove(A.index);for(const g in A.attributes)t.remove(A.attributes[g]);A.removeEventListener("dispose",a),delete s[A.id],o.unregister(A);const w=r.get(A);w&&(t.remove(w),r.delete(A)),n.releaseStatesOfGeometry(A),A.isInstancedBufferGeometry===!0&&delete A._maxInstanceCount,e.memory.geometries--}function l(A,w){return s[w.id]!==void 0||(w.addEventListener("dispose",a),s[w.id]=new WeakRef(w),o.register(w,w.id,w),e.memory.geometries++),w}function h(A){const w=A.attributes;for(const g in w)t.update(w[g],i.ARRAY_BUFFER)}function u(A){const w=A.index,g=A.attributes.position;let p=0;if(g===void 0)return;const x=w!==null?w.array.length:g.array.length/3-1,M=g.count>=65535?Yh:zh,E=new M(Math.ceil(x/3)*6,1),v=E.array;if(w!==null){const m=w.array;p=w.version;for(let S=0,G=0;S<x;S+=3){const y=m[S+0],Q=m[S+1],_=m[S+2];v[G++]=y,v[G++]=Q,v[G++]=Q,v[G++]=_,v[G++]=_,v[G++]=y}}else{p=g.version;for(let m=0,S=0;m<x;m+=3){const G=m+0,y=m+1,Q=m+2;v[S++]=G,v[S++]=y,v[S++]=y,v[S++]=Q,v[S++]=Q,v[S++]=G}}E.version=p;const C=r.get(A);C&&t.remove(C),r.set(A,E)}function f(A){const w=r.get(A);if(w){const g=A.index;g!==null&&w.version<g.version&&u(A)}else u(A);return r.get(A)}function d(){for(const A in s){const w=s[A].deref();w!==void 0&&c(w)}}return{get:l,update:h,getWireframeAttribute:f,dispose:d}}function cg(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,f){i.drawElements(n,f,r,u*o),e.update(f,n,1)}function l(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*o,d),e.update(f,n,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let w=0;for(let g=0;g<d;g++)w+=f[g];e.update(w,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function lg(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:he("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function hg(i,t,e){const n=new WeakMap,s=new Ce;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(a);if(f===void 0||f.count!==u){let G=function(){m.dispose(),n.delete(a),a.removeEventListener("dispose",G)};f!==void 0&&f.texture.dispose();const d=a.morphAttributes.position!==void 0,A=a.morphAttributes.normal!==void 0,w=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let M=0;d===!0&&(M=1),A===!0&&(M=2),w===!0&&(M=3);let E=a.attributes.position.count*M,v=1;E>t.maxTextureSize&&(v=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);const C=new Float32Array(E*v*4*u),m=new kh(C,E,v,u);m.type=vn,m.needsUpdate=!0;const S=M*4;for(let y=0;y<u;y++){const Q=g[y],_=p[y],I=x[y],R=E*v*4*y;for(let T=0;T<Q.count;T++){const O=T*S;d===!0&&(s.fromBufferAttribute(Q,T),C[R+O+0]=s.x,C[R+O+1]=s.y,C[R+O+2]=s.z,C[R+O+3]=0),A===!0&&(s.fromBufferAttribute(_,T),C[R+O+4]=s.x,C[R+O+5]=s.y,C[R+O+6]=s.z,C[R+O+7]=0),w===!0&&(s.fromBufferAttribute(I,T),C[R+O+8]=s.x,C[R+O+9]=s.y,C[R+O+10]=s.z,C[R+O+11]=I.itemSize===4?s.w:1)}}f={count:u,texture:m,size:new lt(E,v)},n.set(a,f),a.addEventListener("dispose",G)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let w=0;w<l.length;w++)d+=l[w];const A=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",A),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function ug(i,t,e,n,s){let r=new WeakMap;function o(l){const h=s.render.frame,u=l.geometry,f=t.get(l,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){const d=l.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function a(){r=new WeakMap}function c(l){const h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}const fg={[xh]:"LINEAR_TONE_MAPPING",[vh]:"REINHARD_TONE_MAPPING",[Ch]:"CINEON_TONE_MAPPING",[Sh]:"ACES_FILMIC_TONE_MAPPING",[Dh]:"AGX_TONE_MAPPING",[Rh]:"NEUTRAL_TONE_MAPPING",[Bh]:"CUSTOM_TONE_MAPPING"};function dg(i,t,e,n,s,r){const o=new Sn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,c=null,l=null;const h=new ve;h.setAttribute("position",new Vt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Vt([0,2,0,0,2,0],2));const u=new Zd({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new qt(h,u),d=new fu(-1,1,1,-1,0,1);let A=null,w=null,g=!1,p,x=null,M=[],E=!1;this.setSize=function(v,C){o.setSize(v,C),a!==null&&a.setSize(v,C),c!==null&&c.setSize(v,C);for(let m=0;m<M.length;m++){const S=M[m];S.setSize&&S.setSize(v,C)}},this.setEffects=function(v){M=v,E=M.length>0&&M[0].isRenderPass===!0;const C=o.width,m=o.height;M.length>0&&a===null&&(a=new Sn(C,m,{type:Dn,depthBuffer:!1,stencilBuffer:!1}),c=new Sn(C,m,{type:Dn,depthBuffer:!1,stencilBuffer:!1}));const S=s===!0&&M.some(G=>G.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&l===null&&(l=new Oi(C,m),r===!0&&(l.format=wi,l.type=Ms)),o.dispose(),o.depthTexture=S?l:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let G=0;G<M.length;G++){const y=M[G];y.setSize&&y.setSize(C,m),S&&y.needsDepthTexture===!0&&y.setDepthTexture&&y.setDepthTexture(l)}},this.begin=function(v,C){if(g||v.toneMapping===ii&&M.length===0)return!1;if(x=C,C!==null){const m=C.width,S=C.height;(o.width!==m||o.height!==S)&&this.setSize(m,S)}return E===!1&&v.setRenderTarget(o),p=v.toneMapping,v.toneMapping=ii,!0},this.hasRenderPass=function(){return E},this.end=function(v,C){v.toneMapping=p,g=!0;let m=o,S=a;for(let G=0;G<M.length;G++){const y=M[G];y.enabled!==!1&&(y.render(v,S,m,C),y.needsSwap!==!1&&(m=S,S=S===a?c:a))}if(A!==v.outputColorSpace||w!==v.toneMapping){A=v.outputColorSpace,w=v.toneMapping,u.defines={},oe.getTransfer(A)===ge&&(u.defines.SRGB_TRANSFER="");const G=fg[w];G&&(u.defines[G]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=m.texture,v.setRenderTarget(x),v.render(f,d),x=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}const Eu=new Je,wu=new Oi(1,1),Mu=new jh(1),xu=new kh,vu=new Hh,Cu=new Kh,Vl=[],Jl=[],zl=new Float32Array(16),Yl=new Float32Array(9),Wl=new Float32Array(4);function Ds(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Vl[s];if(r===void 0&&(r=new Float32Array(s),Vl[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Le(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ie(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function vo(i,t){let e=Jl[t];e===void 0&&(e=new Int32Array(t),Jl[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Ag(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function pg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;i.uniform2fv(this.addr,t),Ie(e,t)}}function gg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Le(e,t))return;i.uniform3fv(this.addr,t),Ie(e,t)}}function mg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;i.uniform4fv(this.addr,t),Ie(e,t)}}function Eg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ie(e,t)}else{if(Le(e,n))return;Wl.set(n),i.uniformMatrix2fv(this.addr,!1,Wl),Ie(e,n)}}function wg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ie(e,t)}else{if(Le(e,n))return;Yl.set(n),i.uniformMatrix3fv(this.addr,!1,Yl),Ie(e,n)}}function Mg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ie(e,t)}else{if(Le(e,n))return;zl.set(n),i.uniformMatrix4fv(this.addr,!1,zl),Ie(e,n)}}function xg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function vg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;i.uniform2iv(this.addr,t),Ie(e,t)}}function Cg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;i.uniform3iv(this.addr,t),Ie(e,t)}}function Sg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;i.uniform4iv(this.addr,t),Ie(e,t)}}function Bg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Dg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;i.uniform2uiv(this.addr,t),Ie(e,t)}}function Rg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;i.uniform3uiv(this.addr,t),Ie(e,t)}}function bg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;i.uniform4uiv(this.addr,t),Ie(e,t)}}function Co(i){return i.version===0&&(i.compareFunction=Ih,i.needsUpdate=!0),i}function Qg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Co(wu):r=Eu,e.setTexture2D(t||r,s)}function yg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||vu,s)}function Tg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Co(Mu):r=Cu,e.setTextureCube(t||r,s)}function _g(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||xu,s)}function Ug(i){switch(i){case 5126:return Ag;case 35664:return pg;case 35665:return gg;case 35666:return mg;case 35674:return Eg;case 35675:return wg;case 35676:return Mg;case 5124:case 35670:return xg;case 35667:case 35671:return vg;case 35668:case 35672:return Cg;case 35669:case 35673:return Sg;case 5125:return Bg;case 36294:return Dg;case 36295:return Rg;case 36296:return bg;case 35678:case 36198:case 36298:case 36306:case 35682:return Qg;case 35679:case 36299:case 36307:return yg;case 35680:case 36300:case 36308:case 36293:return Tg;case 36289:case 36303:case 36311:case 36292:return _g}}function Pg(i,t){i.uniform1fv(this.addr,t)}function Fg(i,t){const e=Ds(t,this.size,2);i.uniform2fv(this.addr,e)}function Lg(i,t){const e=Ds(t,this.size,3);i.uniform3fv(this.addr,e)}function Ig(i,t){const e=Ds(t,this.size,4);i.uniform4fv(this.addr,e)}function Og(i,t){const e=Ds(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Ng(i,t){const e=Ds(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Gg(i,t){const e=Ds(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function kg(i,t){i.uniform1iv(this.addr,t)}function Hg(i,t){i.uniform2iv(this.addr,t)}function Vg(i,t){i.uniform3iv(this.addr,t)}function Jg(i,t){i.uniform4iv(this.addr,t)}function zg(i,t){i.uniform1uiv(this.addr,t)}function Yg(i,t){i.uniform2uiv(this.addr,t)}function Wg(i,t){i.uniform3uiv(this.addr,t)}function Xg(i,t){i.uniform4uiv(this.addr,t)}function Kg(i,t,e){const n=this.cache,s=t.length,r=vo(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),Ie(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Co(wu):o=Eu;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function jg(i,t,e){const n=this.cache,s=t.length,r=vo(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),Ie(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||vu,r[o])}function qg(i,t,e){const n=this.cache,s=t.length,r=vo(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),Ie(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Co(Mu):o=Cu;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function Zg(i,t,e){const n=this.cache,s=t.length,r=vo(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),Ie(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||xu,r[o])}function $g(i){switch(i){case 5126:return Pg;case 35664:return Fg;case 35665:return Lg;case 35666:return Ig;case 35674:return Og;case 35675:return Ng;case 35676:return Gg;case 5124:case 35670:return kg;case 35667:case 35671:return Hg;case 35668:case 35672:return Vg;case 35669:case 35673:return Jg;case 5125:return zg;case 36294:return Yg;case 36295:return Wg;case 36296:return Xg;case 35678:case 36198:case 36298:case 36306:case 35682:return Kg;case 35679:case 36299:case 36307:return jg;case 35680:case 36300:case 36308:case 36293:return qg;case 36289:case 36303:case 36311:case 36292:return Zg}}class tm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Ug(e.type)}}class em{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=$g(e.type)}}class nm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const na=/(\w+)(\])?(\[|\.)?/g;function Xl(i,t){i.seq.push(t),i.map[t.id]=t}function im(i,t,e){const n=i.name,s=n.length;for(na.lastIndex=0;;){const r=na.exec(n),o=na.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Xl(e,l===void 0?new tm(a,i,t):new em(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new nm(a),Xl(e,u)),e=u}}}class io{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){const a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);im(a,c,this)}const s=[],r=[];for(const o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function Kl(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const sm=37297;let rm=0;function om(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const jl=new Wt;function am(i){oe._getMatrix(jl,oe.workingColorSpace,i);const t=`mat3( ${jl.elements.map(e=>e.toFixed(4))} )`;switch(oe.getTransfer(i)){case uo:return[t,"LinearTransferOETF"];case ge:return[t,"sRGBTransferOETF"];default:return zt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function ql(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+om(i.getShaderSource(t),a)}else return r}function cm(i,t){const e=am(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const lm={[xh]:"Linear",[vh]:"Reinhard",[Ch]:"Cineon",[Sh]:"ACESFilmic",[Dh]:"AgX",[Rh]:"Neutral",[Bh]:"Custom"};function hm(i,t){const e=lm[t];return e===void 0?(zt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Kr=new L;function um(){oe.getLuminanceCoefficients(Kr);const i=Kr.x.toFixed(4),t=Kr.y.toFixed(4),e=Kr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function fm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Hs).join(`
`)}function dm(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Am(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Hs(i){return i!==""}function Zl(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function $l(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const pm=/^[ \t]*#include +<([\w\d./]+)>/gm;function ja(i){return i.replace(pm,gm)}function gm(i,t){const e=te[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return ja(e)}const mm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function th(i){return i.replace(mm,Em)}function Em(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function eh(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}const wm={[zs]:"SHADOWMAP_TYPE_PCF",[Gs]:"SHADOWMAP_TYPE_VSM"};function Mm(i){return wm[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const xm={[$s]:"ENVMAP_MODE_REFRACTION"};function vm(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":xm[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Cm={[Mh]:"ENVMAP_BLENDING_MULTIPLY",[Af]:"ENVMAP_BLENDING_MIX",[pf]:"ENVMAP_BLENDING_ADD"};function Sm(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Cm[i.combine]||"ENVMAP_BLENDING_NONE"}function Bm(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=Mm(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=vm(e),u=Sm(e),f=fm(e),d=dm(r),A=s.createProgram();let w,g,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(w=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Hs).join(`
`),w.length>0&&(w+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Hs).join(`
`),g.length>0&&(g+=`
`)):(w=[eh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Hs).join(`
`),g=[eh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ii?"#define TONE_MAPPING":"",e.toneMapping!==ii?te.tonemapping_pars_fragment:"",e.toneMapping!==ii?hm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,cm("linearToOutputTexel",e.outputColorSpace),um(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Hs).join(`
`)),o=ja(o),o=Zl(o,e),o=$l(o,e),a=ja(a),a=Zl(a,e),a=$l(a,e),o=th(o),a=th(a),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,w=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+w,g=["#define varying in",e.glslVersion===Zc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Zc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const x=p+w+o,M=p+g+a,E=Kl(s,s.VERTEX_SHADER,x),v=Kl(s,s.FRAGMENT_SHADER,M);s.attachShader(A,E),s.attachShader(A,v),e.index0AttributeName!==void 0?s.bindAttribLocation(A,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(A,0,"position"),s.linkProgram(A);function C(y){if(i.debug.checkShaderErrors){const Q=s.getProgramInfoLog(A)||"",_=s.getShaderInfoLog(E)||"",I=s.getShaderInfoLog(v)||"",R=Q.trim(),T=_.trim(),O=I.trim();let b=!0,P=!0;if(s.getProgramParameter(A,s.LINK_STATUS)===!1)if(b=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,A,E,v);else{const N=ql(s,E,"vertex"),H=ql(s,v,"fragment");he("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(A,s.VALIDATE_STATUS)+`

Material Name: `+y.name+`
Material Type: `+y.type+`

Program Info Log: `+R+`
`+N+`
`+H)}else R!==""?zt("WebGLProgram: Program Info Log:",R):(T===""||O==="")&&(P=!1);P&&(y.diagnostics={runnable:b,programLog:R,vertexShader:{log:T,prefix:w},fragmentShader:{log:O,prefix:g}})}s.deleteShader(E),s.deleteShader(v),m=new io(s,A),S=Am(s,A)}let m;this.getUniforms=function(){return m===void 0&&C(this),m};let S;this.getAttributes=function(){return S===void 0&&C(this),S};let G=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return G===!1&&(G=s.getProgramParameter(A,sm)),G},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(A),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=rm++,this.cacheKey=t,this.usedTimes=1,this.program=A,this.vertexShader=E,this.fragmentShader=v,this}let Dm=0;class Rm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){const s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new bm(t),e.set(t,n)),n}}class bm{constructor(t){this.id=Dm++,this.code=t,this.usedTimes=0}}function Qm(i){return i===Ii||i===lo||i===ho}function ym(i,t,e,n,s,r){const o=new Vh,a=new Rm,c=new Set,l=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(m){return c.add(m),m===0?"uv":`uv${m}`}function A(m,S,G,y,Q,_){const I=y.fog,R=Q.geometry,T=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?y.environment:null,O=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,b=t.get(m.envMap||T,O),P=f[m.type];let N=n.precision;m.precision!==null&&(N=n.getMaxPrecision(m.precision),N!==m.precision&&zt("WebGLProgram.getParameters:",m.precision,"not supported, using",N,"instead."));const H=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,X=H!==void 0?H.length:0;let ht=0;R.morphAttributes.position!==void 0&&(ht=1),R.morphAttributes.normal!==void 0&&(ht=2),R.morphAttributes.color!==void 0&&(ht=3);let Et,j,z,F;if(P){const yt=zn[P];Et=yt.vertexShader,j=yt.fragmentShader}else{Et=m.vertexShader,j=m.fragmentShader;const yt=a.getVertexShaderStage(m),Ae=a.getFragmentShaderStage(m);a.update(m,yt,Ae),z=yt.id,F=Ae.id}const k=i.getRenderTarget(),J=i.state.buffers.depth.getReversed(),K=Q.isInstancedMesh===!0,et=Q.isBatchedMesh===!0,st=!!m.map,pt=!!m.matcap,At=!!b,$=At&&b.isPMREMTexture===!0,ut=!!m.aoMap,dt=!!m.lightMap,vt=!!m.bumpMap&&m.wireframe===!1,mt=!!m.normalMap,Gt=!!m.displacementMap,Ut=!!m.emissiveMap,Jt=!!m.metalnessMap,Kt=!!m.roughnessMap,Yt=m.anisotropy>0,Y=m.clearcoat>0,de=m.diffuseRoughness>0,Xt=m.dispersion>0,ce=m.retroreflectivity>0,Ct=m.iridescence>0,we=m.sheen>0,kt=m.transmission>0,ft=Yt&&!!m.anisotropyMap,U=Y&&!!m.clearcoatMap,B=Y&&!!m.clearcoatNormalMap,q=Y&&!!m.clearcoatRoughnessMap,gt=de&&!!m.diffuseRoughnessMap,rt=Ct&&!!m.iridescenceMap,wt=Ct&&!!m.iridescenceThicknessMap,Dt=we&&!!m.sheenColorMap,nt=we&&!!m.sheenRoughnessMap,at=!!m.specularMap,Rt=!!m.specularColorMap,V=!!m.specularIntensityMap,ct=kt&&!!m.transmissionMap,ot=kt&&!!m.thicknessMap,St=!!m.gradientMap,xt=!!m.alphaMap,Bt=m.alphaTest>0,Ot=!!m.alphaHash,ne=!!m.extensions;let Mt=ii;m.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(Mt=i.toneMapping);const Ht=$?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,$t={shaderID:P,shaderType:m.type,shaderName:m.name,vertexShader:Et,fragmentShader:j,defines:m.defines,customVertexShaderID:z,customFragmentShaderID:F,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:N,batching:et,batchingColor:et&&Q._colorsTexture!==null,instancing:K,instancingColor:K&&Q.instanceColor!==null,instancingMorph:K&&Q.morphTexture!==null,outputColorSpace:k===null?i.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:oe.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:st,matcap:pt,envMap:At,envMapMode:At&&b.mapping,envMapPMREM:$,envMapMaxLod:$?Ht.length-1:null,envMapSize:$?Ht[0].width:null,aoMap:ut,lightMap:dt,bumpMap:vt,normalMap:mt,displacementMap:Gt,emissiveMap:Ut,normalMapObjectSpace:mt&&m.normalMapType===wf,normalMapTangentSpace:mt&&m.normalMapType===za,packedNormalMap:mt&&m.normalMapType===za&&Qm(m.normalMap.format),metalnessMap:Jt,roughnessMap:Kt,anisotropy:Yt,anisotropyMap:ft,clearcoat:Y,clearcoatMap:U,clearcoatNormalMap:B,clearcoatRoughnessMap:q,diffuseRoughness:de,diffuseRoughnessMap:gt,dispersion:Xt,retroreflection:ce,iridescence:Ct,iridescenceMap:rt,iridescenceThicknessMap:wt,sheen:we,sheenColorMap:Dt,sheenRoughnessMap:nt,specularMap:at,specularColorMap:Rt,specularIntensityMap:V,transmission:kt,transmissionMap:ct,thicknessMap:ot,gradientMap:St,opaque:m.transparent===!1&&m.blending===Ys&&m.alphaToCoverage===!1,alphaMap:xt,alphaTest:Bt,alphaHash:Ot,combine:m.combine,mapUv:st&&d(m.map.channel),aoMapUv:ut&&d(m.aoMap.channel),lightMapUv:dt&&d(m.lightMap.channel),bumpMapUv:vt&&d(m.bumpMap.channel),normalMapUv:mt&&d(m.normalMap.channel),displacementMapUv:Gt&&d(m.displacementMap.channel),emissiveMapUv:Ut&&d(m.emissiveMap.channel),metalnessMapUv:Jt&&d(m.metalnessMap.channel),roughnessMapUv:Kt&&d(m.roughnessMap.channel),anisotropyMapUv:ft&&d(m.anisotropyMap.channel),clearcoatMapUv:U&&d(m.clearcoatMap.channel),clearcoatNormalMapUv:B&&d(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&d(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:gt&&d(m.diffuseRoughnessMap.channel),iridescenceMapUv:rt&&d(m.iridescenceMap.channel),iridescenceThicknessMapUv:wt&&d(m.iridescenceThicknessMap.channel),sheenColorMapUv:Dt&&d(m.sheenColorMap.channel),sheenRoughnessMapUv:nt&&d(m.sheenRoughnessMap.channel),specularMapUv:at&&d(m.specularMap.channel),specularColorMapUv:Rt&&d(m.specularColorMap.channel),specularIntensityMapUv:V&&d(m.specularIntensityMap.channel),transmissionMapUv:ct&&d(m.transmissionMap.channel),thicknessMapUv:ot&&d(m.thicknessMap.channel),alphaMapUv:xt&&d(m.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(mt||Yt),vertexNormals:!!R.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:Q.isPoints===!0&&!!R.attributes.uv&&(st||xt),fog:!!I,useFog:m.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||R.attributes.normal===void 0&&mt===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:J,skinning:Q.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:X,morphTextureStride:ht,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:_.filter(yt=>yt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&G.length>0,shadowMapType:i.shadowMap.type,toneMapping:Mt,decodeVideoTexture:st&&m.map.isVideoTexture===!0&&oe.getTransfer(m.map.colorSpace)===ge,decodeVideoTextureEmissive:Ut&&m.emissiveMap.isVideoTexture===!0&&oe.getTransfer(m.emissiveMap.colorSpace)===ge,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===ye,flipSided:m.side===rn,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:ne&&m.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ne&&m.extensions.multiDraw===!0||et)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return $t.vertexUv1s=c.has(1),$t.vertexUv2s=c.has(2),$t.vertexUv3s=c.has(3),c.clear(),$t}function w(m){const S=[];if(m.shaderID?S.push(m.shaderID):(S.push(m.customVertexShaderID),S.push(m.customFragmentShaderID)),m.defines!==void 0)for(const G in m.defines)S.push(G),S.push(m.defines[G]);return m.isRawShaderMaterial===!1&&(g(S,m),p(S,m),S.push(i.outputColorSpace)),S.push(m.customProgramCacheKey),S.join()}function g(m,S){m.push(S.precision),m.push(S.outputColorSpace),m.push(S.envMapMode),m.push(S.envMapPMREM),m.push(S.envMapMaxLod),m.push(S.envMapSize),m.push(S.mapUv),m.push(S.alphaMapUv),m.push(S.lightMapUv),m.push(S.aoMapUv),m.push(S.bumpMapUv),m.push(S.normalMapUv),m.push(S.displacementMapUv),m.push(S.emissiveMapUv),m.push(S.metalnessMapUv),m.push(S.roughnessMapUv),m.push(S.anisotropyMapUv),m.push(S.clearcoatMapUv),m.push(S.clearcoatNormalMapUv),m.push(S.clearcoatRoughnessMapUv),m.push(S.diffuseRoughnessMapUv),m.push(S.iridescenceMapUv),m.push(S.iridescenceThicknessMapUv),m.push(S.sheenColorMapUv),m.push(S.sheenRoughnessMapUv),m.push(S.specularMapUv),m.push(S.specularColorMapUv),m.push(S.specularIntensityMapUv),m.push(S.transmissionMapUv),m.push(S.thicknessMapUv),m.push(S.combine),m.push(S.fogExp2),m.push(S.sizeAttenuation),m.push(S.morphTargetsCount),m.push(S.numSunLights),m.push(S.numDirLights),m.push(S.numPointLights),m.push(S.numSpotLights),m.push(S.numSpotLightMaps),m.push(S.numHemiLights),m.push(S.numRectAreaLights),m.push(S.numSunLightShadows),m.push(S.numDirLightShadows),m.push(S.numPointLightShadows),m.push(S.numSpotLightShadows),m.push(S.numSpotLightShadowsWithMaps),m.push(S.numLightProbes),m.push(S.numLightProbeGrids),m.push(S.shadowMapType),m.push(S.toneMapping),m.push(S.numClippingPlanes),m.push(S.numClipIntersection),m.push(S.depthPacking)}function p(m,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),m.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),m.push(o.mask)}function x(m){const S=f[m.type];let G;if(S){const y=zn[S];G=Kd.clone(y.uniforms)}else G=m.uniforms;return G}function M(m,S){let G=h.get(S);return G!==void 0?++G.usedTimes:(G=new Bm(i,S,m,s),l.push(G),h.set(S,G)),G}function E(m){if(--m.usedTimes===0){const S=l.indexOf(m);l[S]=l[l.length-1],l.pop(),h.delete(m.cacheKey),m.destroy()}}function v(m){a.remove(m)}function C(){a.dispose()}return{getParameters:A,getProgramCacheKey:w,getUniforms:x,acquireProgram:M,releaseProgram:E,releaseShaderCache:v,programs:l,dispose:C}}function Tm(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function _m(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function nh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function ih(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,A,w,g,p){let x=i[t];return x===void 0?(x={id:f.id,object:f,geometry:d,material:A,materialVariant:o(f),groupOrder:w,renderOrder:f.renderOrder,z:g,group:p},i[t]=x):(x.id=f.id,x.object=f,x.geometry=d,x.material=A,x.materialVariant=o(f),x.groupOrder=w,x.renderOrder=f.renderOrder,x.z=g,x.group=p),t++,x}function c(f,d,A,w,g,p,x){x.reversedDepth===!0&&(g=-g);const M=a(f,d,A,w,g,p);A.transmission>0?n.push(M):A.transparent===!0?s.push(M):e.push(M)}function l(f,d,A,w,g,p){const x=a(f,d,A,w,g,p);A.transmission>0?n.unshift(x):A.transparent===!0?s.unshift(x):e.unshift(x)}function h(f,d){e.length>1&&e.sort(f||_m),n.length>1&&n.sort(d||nh),s.length>1&&s.sort(d||nh)}function u(){for(let f=t,d=i.length;f<d;f++){const A=i[f];if(A.id===null)break;A.id=null,A.object=null,A.geometry=null,A.material=null,A.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function Um(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new ih,i.set(n,[o])):s>=r.length?(o=new ih,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Pm(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new L,color:new It};break;case"SpotLight":e={position:new L,direction:new L,color:new It,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new It,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new It,groundColor:new It};break;case"RectAreaLight":e={color:new It,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function Fm(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Lm=0;function Im(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Om(i){const t=new Pm,e=Fm(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new L);const s=new L,r=new ie,o=new ie;function a(l){let h=0,u=0,f=0;for(let _=0;_<9;_++)n.probe[_].set(0,0,0);let d=0,A=0,w=0,g=0,p=0,x=0,M=0,E=0,v=0,C=0,m=0,S=0,G=0,y=0;l.sort(Im);for(let _=0,I=l.length;_<I;_++){const R=l[_],T=R.color,O=R.intensity,b=R.distance;let P=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===Ii?P=R.shadow.map.texture:P=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)h+=T.r*O,u+=T.g*O,f+=T.b*O;else if(R.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(R.sh.coefficients[N],O);y++}else if(R.isSunLight){const N=t.get(R);if(N.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const H=R.shadow,X=e.get(R);X.shadowIntensity=H.intensity,X.shadowBias=H.bias,X.shadowNormalBias=H.normalBias,X.shadowRadius=H.radius,X.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),n.sunShadow[A]=X,n.sunShadowMap[A]=P;const ht=H.getViewportCount();for(let Et=0;Et<ht;Et++)n.sunShadowMatrix[w+Et]=H.getMatrix(Et),n.sunShadowCascade[w+Et]=H._cascadeData[Et];w+=ht,A++}n.sun[d]=N,d++}else if(R.isDirectionalLight){const N=t.get(R);if(N.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const H=R.shadow,X=e.get(R);X.shadowIntensity=H.intensity,X.shadowBias=H.bias,X.shadowNormalBias=H.normalBias,X.shadowRadius=H.radius,X.shadowMapSize=H.mapSize,n.directionalShadow[g]=X,n.directionalShadowMap[g]=P,n.directionalShadowMatrix[g]=R.shadow.matrix,v++}n.directional[g]=N,g++}else if(R.isSpotLight){const N=t.get(R);N.position.setFromMatrixPosition(R.matrixWorld),N.color.copy(T).multiplyScalar(O),N.distance=b,N.coneCos=Math.cos(R.angle),N.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),N.decay=R.decay,n.spot[x]=N;const H=R.shadow;if(R.map&&(n.spotLightMap[S]=R.map,S++,H.updateMatrices(R),R.castShadow&&G++),n.spotLightMatrix[x]=H.matrix,R.castShadow){const X=e.get(R);X.shadowIntensity=H.intensity,X.shadowBias=H.bias,X.shadowNormalBias=H.normalBias,X.shadowRadius=H.radius,X.shadowMapSize=H.mapSize,n.spotShadow[x]=X,n.spotShadowMap[x]=P,m++}x++}else if(R.isRectAreaLight){const N=t.get(R);N.color.copy(T).multiplyScalar(O),N.halfWidth.set(R.width*.5,0,0),N.halfHeight.set(0,R.height*.5,0),n.rectArea[M]=N,M++}else if(R.isPointLight){const N=t.get(R);if(N.color.copy(R.color).multiplyScalar(R.intensity),N.distance=R.distance,N.decay=R.decay,R.castShadow){const H=R.shadow,X=e.get(R);X.shadowIntensity=H.intensity,X.shadowBias=H.bias,X.shadowNormalBias=H.normalBias,X.shadowRadius=H.radius,X.shadowMapSize=H.mapSize,X.shadowCameraNear=H.camera.near,X.shadowCameraFar=H.camera.far,n.pointShadow[p]=X,n.pointShadowMap[p]=P,n.pointShadowMatrix[p]=R.shadow.matrix,C++}n.point[p]=N,p++}else if(R.isHemisphereLight){const N=t.get(R);N.skyColor.copy(R.color).multiplyScalar(O),N.groundColor.copy(R.groundColor).multiplyScalar(O),n.hemi[E]=N,E++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Tt.LTC_FLOAT_1,n.rectAreaLTC2=Tt.LTC_FLOAT_2):(n.rectAreaLTC1=Tt.LTC_HALF_1,n.rectAreaLTC2=Tt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const Q=n.hash;(Q.sunLength!==d||Q.directionalLength!==g||Q.pointLength!==p||Q.spotLength!==x||Q.rectAreaLength!==M||Q.hemiLength!==E||Q.numSunShadows!==A||Q.numDirectionalShadows!==v||Q.numPointShadows!==C||Q.numSpotShadows!==m||Q.numSpotMaps!==S||Q.numLightProbes!==y)&&(n.sun.length=d,n.directional.length=g,n.spot.length=x,n.rectArea.length=M,n.point.length=p,n.hemi.length=E,n.sunShadow.length=A,n.sunShadowMap.length=A,n.sunShadowMatrix.length=w,n.sunShadowCascade.length=w,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.directionalShadowMatrix.length=v,n.pointShadow.length=C,n.pointShadowMap.length=C,n.pointShadowMatrix.length=C,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+S-G,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=G,n.numLightProbes=y,Q.sunLength=d,Q.directionalLength=g,Q.pointLength=p,Q.spotLength=x,Q.rectAreaLength=M,Q.hemiLength=E,Q.numSunShadows=A,Q.numDirectionalShadows=v,Q.numPointShadows=C,Q.numSpotShadows=m,Q.numSpotMaps=S,Q.numLightProbes=y,n.version=Lm++)}function c(l,h){let u=0,f=0,d=0,A=0,w=0,g=0;const p=h.matrixWorldInverse;for(let x=0,M=l.length;x<M;x++){const E=l[x];if(E.isSunLight){const v=n.sun[u];v.direction.setFromMatrixPosition(E.matrixWorld),v.direction.transformDirection(p),u++}else if(E.isDirectionalLight){const v=n.directional[f];v.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(p),f++}else if(E.isSpotLight){const v=n.spot[A];v.position.setFromMatrixPosition(E.matrixWorld),v.position.applyMatrix4(p),v.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(p),A++}else if(E.isRectAreaLight){const v=n.rectArea[w];v.position.setFromMatrixPosition(E.matrixWorld),v.position.applyMatrix4(p),o.identity(),r.copy(E.matrixWorld),r.premultiply(p),o.extractRotation(r),v.halfWidth.set(E.width*.5,0,0),v.halfHeight.set(0,E.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),w++}else if(E.isPointLight){const v=n.point[d];v.position.setFromMatrixPosition(E.matrixWorld),v.position.applyMatrix4(p),d++}else if(E.isHemisphereLight){const v=n.hemi[g];v.direction.setFromMatrixPosition(E.matrixWorld),v.direction.transformDirection(p),g++}}}return{setup:a,setupView:c,state:n}}function sh(i){const t=new Om(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){n.push(u)}function c(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function l(u){t.setupView(e,u)}const h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function Nm(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new sh(i),t.set(s,[a])):r>=o.length?(a=new sh(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const Gm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,km=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Hm=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],Vm=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],rh=new ie,Os=new L,ia=new L;function Jm(i,t,e){let n=new or;const s=new lt,r=new lt,o=new Ce,a=new $d,c=new t0,l={},h=e.maxTextureSize,u={[Li]:rn,[rn]:Li,[ye]:ye},f=new On({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new lt},radius:{value:4}},vertexShader:Gm,fragmentShader:km}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const A=new ve;A.setAttribute("position",new gn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const w=new qt(A,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=zs;let p=this.type;this.render=function(C,m,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||C.length===0)return;this.type===Xu&&(zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=zs);const G=i.getRenderTarget(),y=i.getActiveCubeFace(),Q=i.getActiveMipmapLevel(),_=i.state;_.setBlending(As),_.buffers.depth.getReversed()===!0?_.buffers.color.setClear(0,0,0,0):_.buffers.color.setClear(1,1,1,1),_.buffers.depth.setTest(!0),_.setScissorTest(!1);const I=p!==this.type;I&&m.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(T=>T.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,T=C.length;R<T;R++){const O=C[R],b=O.shadow;if(b===void 0){zt("WebGLShadowMap:",O,"has no shadow.");continue}if(b.autoUpdate===!1&&b.needsUpdate===!1)continue;s.copy(b.mapSize);const P=b.getFrameExtents();s.multiply(P),r.copy(b.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/P.x),s.x=r.x*P.x,b.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/P.y),s.y=r.y*P.y,b.mapSize.y=r.y));const N=i.state.buffers.depth.getReversed();if(b.camera._reversedDepth=N,b.map===null||I===!0){if(b.map!==null&&(b.map.depthTexture!==null&&(b.map.depthTexture.dispose(),b.map.depthTexture=null),b.map.dispose()),this.type===Gs){if(O.isPointLight){zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}b.map=new Sn(s.x,s.y,{format:Ii,type:Dn,minFilter:Pe,magFilter:Pe,generateMipmaps:!1}),b.map.texture.name=O.name+".shadowMap",b.map.depthTexture=new Oi(s.x,s.y,vn),b.map.depthTexture.name=O.name+".shadowMapDepth",b.map.depthTexture.format=vi,b.map.depthTexture.compareFunction=null,b.map.depthTexture.minFilter=Ve,b.map.depthTexture.magFilter=Ve}else O.isPointLight?(b.map=new Sc(s.x),b.map.depthTexture=new jh(s.x,Yn)):(b.map=new Sn(s.x,s.y),b.map.depthTexture=new Oi(s.x,s.y,Yn)),b.map.depthTexture.name=O.name+".shadowMap",b.map.depthTexture.format=vi,this.type===zs?(b.map.depthTexture.compareFunction=N?Lh:Fh,b.map.depthTexture.minFilter=Pe,b.map.depthTexture.magFilter=Pe):(b.map.depthTexture.compareFunction=null,b.map.depthTexture.minFilter=Ve,b.map.depthTexture.magFilter=Ve);b.camera.updateProjectionMatrix()}b.map.isWebGLCubeRenderTarget!==!0&&(b.map.width!==s.x||b.map.height!==s.y)&&b.map.setSize(s.x,s.y);const H=b.map.isWebGLCubeRenderTarget?6:b.getViewportCount();O.isPointLight!==!0&&b.updateMatrices(O,S);const X=(b.camera.layers.mask&4294967294)!==0?b.camera.layers:S.layers;for(let ht=0;ht<H;ht++){const Et=b.getCamera(ht);if(O.isPointLight){const j=b.camera,z=b.matrix,F=O.distance||j.far;F!==j.far&&(j.far=F,j.updateProjectionMatrix()),Os.setFromMatrixPosition(O.matrixWorld),j.position.copy(Os),ia.copy(j.position),ia.add(Hm[ht]),j.up.copy(Vm[ht]),j.lookAt(ia),j.updateMatrixWorld(),z.makeTranslation(-Os.x,-Os.y,-Os.z),rh.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),b._frustum.setFromProjectionMatrix(rh,j.coordinateSystem,j.reversedDepth)}if(b.map.isWebGLCubeRenderTarget)i.setRenderTarget(b.map,ht),i.clear();else{ht===0&&(i.setRenderTarget(b.map),i.clear());const j=b.getViewport(ht);o.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),_.viewport(o)}n=b.getFrustum(ht),E(m,S,Et,O,X,this.type)}b.isPointLightShadow!==!0&&this.type===Gs&&x(b,S),b.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(G,y,Q)};function x(C,m){const S=t.update(w);f.defines.VSM_SAMPLES!==C.blurSamples&&(f.defines.VSM_SAMPLES=C.blurSamples,d.defines.VSM_SAMPLES=C.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),C.mapPass===null?C.mapPass=new Sn(s.x,s.y,{format:Ii,type:Dn}):(C.mapPass.width!==C.map.width||C.mapPass.height!==C.map.height)&&C.mapPass.setSize(C.map.width,C.map.height),f.uniforms.shadow_pass.value=C.map.depthTexture,f.uniforms.resolution.value.set(C.map.width,C.map.height),f.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(m,null,S,f,w,null),d.uniforms.shadow_pass.value=C.mapPass.texture,d.uniforms.resolution.value.set(C.map.width,C.map.height),d.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(m,null,S,d,w,null)}function M(C,m,S,G){let y=null;const Q=S.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(Q!==void 0)y=Q;else if(y=S.isPointLight===!0?c:a,i.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){const _=y.uuid,I=m.uuid;let R=l[_];R===void 0&&(R={},l[_]=R);let T=R[I];T===void 0&&(T=y.clone(),R[I]=T,m.addEventListener("dispose",v)),y=T}if(y.visible=m.visible,y.wireframe=m.wireframe,G===Gs?y.side=m.shadowSide!==null?m.shadowSide:m.side:y.side=m.shadowSide!==null?m.shadowSide:u[m.side],y.alphaMap=m.alphaMap,y.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,y.map=m.map,y.clipShadows=m.clipShadows,y.clippingPlanes=m.clippingPlanes,y.clipIntersection=m.clipIntersection,y.displacementMap=m.displacementMap,y.displacementScale=m.displacementScale,y.displacementBias=m.displacementBias,y.wireframeLinewidth=m.wireframeLinewidth,y.linewidth=m.linewidth,S.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const _=i.properties.get(y);_.light=S}return y}function E(C,m,S,G,y,Q){if(C.visible===!1)return;if(C.layers.test(y)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&Q===Gs)&&(!C.frustumCulled||C.intersectsFrustum(n))){C.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,C.matrixWorld);const R=t.update(C),T=C.material;if(Array.isArray(T)){const O=R.groups;for(let b=0,P=O.length;b<P;b++){const N=O[b],H=T[N.materialIndex];if(H&&H.visible){const X=M(C,H,G,Q);C.onBeforeShadow(i,C,m,S,R,X,N),i.renderBufferDirect(S,null,R,X,C,N),C.onAfterShadow(i,C,m,S,R,X,N)}}}else if(T.visible){const O=M(C,T,G,Q);C.onBeforeShadow(i,C,m,S,R,O,null),i.renderBufferDirect(S,null,R,O,C,null),C.onAfterShadow(i,C,m,S,R,O,null)}}const I=C.children;for(let R=0,T=I.length;R<T;R++)E(I[R],m,S,G,y,Q)}function v(C){C.target.removeEventListener("dispose",v);for(const S in l){const G=l[S],y=C.target.uuid;y in G&&(G[y].dispose(),delete G[y])}}}function zm(i,t){function e(){let V=!1;const ct=new Ce;let ot=null;const St=new Ce(0,0,0,0);return{setMask:function(xt){ot!==xt&&!V&&(i.colorMask(xt,xt,xt,xt),ot=xt)},setLocked:function(xt){V=xt},setClear:function(xt,Bt,Ot,ne,Mt){Mt===!0&&(xt*=ne,Bt*=ne,Ot*=ne),ct.set(xt,Bt,Ot,ne),St.equals(ct)===!1&&(i.clearColor(xt,Bt,Ot,ne),St.copy(ct))},reset:function(){V=!1,ot=null,St.set(-1,0,0,0)}}}function n(){let V=!1,ct=!1,ot=null,St=null,xt=null;return{setReversed:function(Bt){if(ct!==Bt){const Ot=t.get("EXT_clip_control");Bt?Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.ZERO_TO_ONE_EXT):Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.NEGATIVE_ONE_TO_ONE_EXT),ct=Bt;const ne=xt;xt=null,this.setClear(ne)}},getReversed:function(){return ct},setTest:function(Bt){Bt?J(i.DEPTH_TEST):K(i.DEPTH_TEST)},setMask:function(Bt){ot!==Bt&&!V&&(i.depthMask(Bt),ot=Bt)},setFunc:function(Bt){if(ct&&(Bt=yf[Bt]),St!==Bt){switch(Bt){case ca:i.depthFunc(i.NEVER);break;case la:i.depthFunc(i.ALWAYS);break;case ha:i.depthFunc(i.LESS);break;case Zs:i.depthFunc(i.LEQUAL);break;case ua:i.depthFunc(i.EQUAL);break;case fa:i.depthFunc(i.GEQUAL);break;case da:i.depthFunc(i.GREATER);break;case Aa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}St=Bt}},setLocked:function(Bt){V=Bt},setClear:function(Bt){xt!==Bt&&(xt=Bt,ct&&(Bt=1-Bt),i.clearDepth(Bt))},reset:function(){V=!1,ot=null,St=null,xt=null,ct=!1}}}function s(){let V=!1,ct=null,ot=null,St=null,xt=null,Bt=null,Ot=null,ne=null,Mt=null;return{setTest:function(Ht){V||(Ht?J(i.STENCIL_TEST):K(i.STENCIL_TEST))},setMask:function(Ht){ct!==Ht&&!V&&(i.stencilMask(Ht),ct=Ht)},setFunc:function(Ht,$t,yt){(ot!==Ht||St!==$t||xt!==yt)&&(i.stencilFunc(Ht,$t,yt),ot=Ht,St=$t,xt=yt)},setOp:function(Ht,$t,yt){(Bt!==Ht||Ot!==$t||ne!==yt)&&(i.stencilOp(Ht,$t,yt),Bt=Ht,Ot=$t,ne=yt)},setLocked:function(Ht){V=Ht},setClear:function(Ht){Mt!==Ht&&(i.clearStencil(Ht),Mt=Ht)},reset:function(){V=!1,ct=null,ot=null,St=null,xt=null,Bt=null,Ot=null,ne=null,Mt=null}}}const r=new e,o=new n,a=new s;let c={};const l=new WeakMap;let h={},u={},f={},d=new WeakMap,A=[],w=null,g=!1,p=null,x=null,M=null,E=null,v=null,C=null,m=null,S=new It(0,0,0),G=0,y=!1,Q=null,_=null,I=null,R=null,T=null;const O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let b=!1,P=0;const N=i.getParameter(i.VERSION);N.indexOf("WebGL")!==-1?(P=parseFloat(/^WebGL (\d)/.exec(N)[1]),b=P>=1):N.indexOf("OpenGL ES")!==-1&&(P=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),b=P>=2);let H=null,X={};const ht=i.getParameter(i.SCISSOR_BOX),Et=i.getParameter(i.VIEWPORT),j=new Ce().fromArray(ht),z=new Ce().fromArray(Et);function F(V,ct,ot,St){const xt=new Uint8Array(4),Bt=i.createTexture();i.bindTexture(V,Bt),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ot=0;Ot<ot;Ot++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(ct,0,i.RGBA,1,1,St,0,i.RGBA,i.UNSIGNED_BYTE,xt):i.texImage2D(ct+Ot,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xt);return Bt}const k={};k[i.TEXTURE_2D]=F(i.TEXTURE_2D,i.TEXTURE_2D,1),k[i.TEXTURE_CUBE_MAP]=F(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),k[i.TEXTURE_2D_ARRAY]=F(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),k[i.TEXTURE_3D]=F(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),J(i.DEPTH_TEST),o.setFunc(Zs),vt(!1),mt(Kc),J(i.CULL_FACE),ut(As);function J(V){h[V]!==!0&&(i.enable(V),h[V]=!0)}function K(V){h[V]!==!1&&(i.disable(V),h[V]=!1)}function et(V,ct){return f[V]!==ct?(i.bindFramebuffer(V,ct),f[V]=ct,V===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=ct),V===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=ct),!0):!1}function st(V,ct){let ot=A,St=!1;if(V){ot=d.get(ct),ot===void 0&&(ot=[],d.set(ct,ot));const xt=V.textures;if(ot.length!==xt.length||ot[0]!==i.COLOR_ATTACHMENT0){for(let Bt=0,Ot=xt.length;Bt<Ot;Bt++)ot[Bt]=i.COLOR_ATTACHMENT0+Bt;ot.length=xt.length,St=!0}}else ot[0]!==i.BACK&&(ot[0]=i.BACK,St=!0);St&&i.drawBuffers(ot)}function pt(V){return w!==V?(i.useProgram(V),w=V,!0):!1}const At={[hs]:i.FUNC_ADD,[ju]:i.FUNC_SUBTRACT,[qu]:i.FUNC_REVERSE_SUBTRACT};At[Zu]=i.MIN,At[$u]=i.MAX;const $={[tf]:i.ZERO,[ef]:i.ONE,[nf]:i.SRC_COLOR,[Eh]:i.SRC_ALPHA,[lf]:i.SRC_ALPHA_SATURATE,[af]:i.DST_COLOR,[rf]:i.DST_ALPHA,[sf]:i.ONE_MINUS_SRC_COLOR,[wh]:i.ONE_MINUS_SRC_ALPHA,[cf]:i.ONE_MINUS_DST_COLOR,[of]:i.ONE_MINUS_DST_ALPHA,[hf]:i.CONSTANT_COLOR,[uf]:i.ONE_MINUS_CONSTANT_COLOR,[ff]:i.CONSTANT_ALPHA,[df]:i.ONE_MINUS_CONSTANT_ALPHA};function ut(V,ct,ot,St,xt,Bt,Ot,ne,Mt,Ht){if(V===As){g===!0&&(K(i.BLEND),g=!1);return}if(g===!1&&(J(i.BLEND),g=!0),V!==Ku){if(V!==p||Ht!==y){if((x!==hs||v!==hs)&&(i.blendEquation(i.FUNC_ADD),x=hs,v=hs),Ht)switch(V){case Ys:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ao:i.blendFunc(i.ONE,i.ONE);break;case jc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case qc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:he("WebGLState: Invalid blending: ",V);break}else switch(V){case Ys:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ao:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case jc:he("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case qc:he("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:he("WebGLState: Invalid blending: ",V);break}M=null,E=null,C=null,m=null,S.set(0,0,0),G=0,p=V,y=Ht}return}xt=xt||ct,Bt=Bt||ot,Ot=Ot||St,(ct!==x||xt!==v)&&(i.blendEquationSeparate(At[ct],At[xt]),x=ct,v=xt),(ot!==M||St!==E||Bt!==C||Ot!==m)&&(i.blendFuncSeparate($[ot],$[St],$[Bt],$[Ot]),M=ot,E=St,C=Bt,m=Ot),(ne.equals(S)===!1||Mt!==G)&&(i.blendColor(ne.r,ne.g,ne.b,Mt),S.copy(ne),G=Mt),p=V,y=!1}function dt(V,ct){V.side===ye?K(i.CULL_FACE):J(i.CULL_FACE);let ot=V.side===rn;ct&&(ot=!ot),vt(ot),V.blending===Ys&&V.transparent===!1?ut(As):ut(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),r.setMask(V.colorWrite);const St=V.stencilWrite;a.setTest(St),St&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),Ut(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?J(i.SAMPLE_ALPHA_TO_COVERAGE):K(i.SAMPLE_ALPHA_TO_COVERAGE)}function vt(V){Q!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),Q=V)}function mt(V){V!==Yu?(J(i.CULL_FACE),V!==_&&(V===Kc?i.cullFace(i.BACK):V===Wu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):K(i.CULL_FACE),_=V}function Gt(V){V!==I&&(b&&i.lineWidth(V),I=V)}function Ut(V,ct,ot){V?(J(i.POLYGON_OFFSET_FILL),(R!==ct||T!==ot)&&(R=ct,T=ot,o.getReversed()&&(ct=-ct,ot=-ot),i.polygonOffset(ct,ot))):K(i.POLYGON_OFFSET_FILL)}function Jt(V){V?J(i.SCISSOR_TEST):K(i.SCISSOR_TEST)}function Kt(V){V===void 0&&(V=i.TEXTURE0+O-1),H!==V&&(i.activeTexture(V),H=V)}function Yt(V,ct,ot){ot===void 0&&(H===null?ot=i.TEXTURE0+O-1:ot=H);let St=X[ot];St===void 0&&(St={type:void 0,texture:void 0},X[ot]=St),(St.type!==V||St.texture!==ct)&&(H!==ot&&(i.activeTexture(ot),H=ot),i.bindTexture(V,ct||k[V]),St.type=V,St.texture=ct)}function Y(){const V=X[H];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function de(){try{i.compressedTexImage2D(...arguments)}catch(V){he("WebGLState:",V)}}function Xt(){try{i.compressedTexImage3D(...arguments)}catch(V){he("WebGLState:",V)}}function ce(){try{i.texSubImage2D(...arguments)}catch(V){he("WebGLState:",V)}}function Ct(){try{i.texSubImage3D(...arguments)}catch(V){he("WebGLState:",V)}}function we(){try{i.compressedTexSubImage2D(...arguments)}catch(V){he("WebGLState:",V)}}function kt(){try{i.compressedTexSubImage3D(...arguments)}catch(V){he("WebGLState:",V)}}function ft(){try{i.texStorage2D(...arguments)}catch(V){he("WebGLState:",V)}}function U(){try{i.texStorage3D(...arguments)}catch(V){he("WebGLState:",V)}}function B(){try{i.texImage2D(...arguments)}catch(V){he("WebGLState:",V)}}function q(){try{i.texImage3D(...arguments)}catch(V){he("WebGLState:",V)}}function gt(V){return u[V]!==void 0?u[V]:i.getParameter(V)}function rt(V,ct){u[V]!==ct&&(i.pixelStorei(V,ct),u[V]=ct)}function wt(V){j.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),j.copy(V))}function Dt(V){z.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),z.copy(V))}function nt(V,ct){let ot=l.get(ct);ot===void 0&&(ot=new WeakMap,l.set(ct,ot));let St=ot.get(V);St===void 0&&(St=i.getUniformBlockIndex(ct,V.name),i.uniformBlockBinding(ct,St,St),ot.set(V,St))}function at(V,ct,ot){const xt=l.get(ct).get(V);c[xt]!==ot&&(i.bindBufferBase(i.UNIFORM_BUFFER,xt,ot),c[xt]=ot)}function Rt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},H=null,X={},f={},c={},d=new WeakMap,A=[],w=null,g=!1,p=null,x=null,M=null,E=null,v=null,C=null,m=null,S=new It(0,0,0),G=0,y=!1,Q=null,_=null,I=null,R=null,T=null,j.set(0,0,i.canvas.width,i.canvas.height),z.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:J,disable:K,bindFramebuffer:et,drawBuffers:st,useProgram:pt,setBlending:ut,setMaterial:dt,setFlipSided:vt,setCullFace:mt,setLineWidth:Gt,setPolygonOffset:Ut,setScissorTest:Jt,activeTexture:Kt,bindTexture:Yt,unbindTexture:Y,compressedTexImage2D:de,compressedTexImage3D:Xt,texImage2D:B,texImage3D:q,pixelStorei:rt,getParameter:gt,updateUBOMapping:nt,uniformBlockBinding:at,texStorage2D:ft,texStorage3D:U,texSubImage2D:ce,texSubImage3D:Ct,compressedTexSubImage2D:we,compressedTexSubImage3D:kt,scissor:wt,viewport:Dt,reset:Rt}}function Ym(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new lt,h=new WeakMap,u=new Set;let f;const d=new WeakMap,A=new Set,w=new FinalizationRegistry(U=>A.delete(U));let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(U,B){return g?new OffscreenCanvas(U,B):ir("canvas")}function x(U,B,q){let gt=1;const rt=ft(U);if((rt.width>q||rt.height>q)&&(gt=q/Math.max(rt.width,rt.height)),gt<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){const wt=Math.floor(gt*rt.width),Dt=Math.floor(gt*rt.height);f===void 0&&(f=p(wt,Dt));const nt=B?p(wt,Dt):f;return nt.width=wt,nt.height=Dt,nt.getContext("2d").drawImage(U,0,0,wt,Dt),zt("WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+wt+"x"+Dt+")."),nt}else return"data"in U&&zt("WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),U;return U}function M(U){return U.generateMipmaps}function E(U){i.generateMipmap(U)}function v(U){return U.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?i.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function C(U,B,q,gt,rt,wt=!1){if(U!==null){if(i[U]!==void 0)return i[U];zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let Dt;gt&&(Dt=t.get("EXT_texture_norm16"),Dt||zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let nt=B;if(B===i.RED&&(q===i.FLOAT&&(nt=i.R32F),q===i.HALF_FLOAT&&(nt=i.R16F),q===i.UNSIGNED_BYTE&&(nt=i.R8),q===i.UNSIGNED_SHORT&&Dt&&(nt=Dt.R16_EXT),q===i.SHORT&&Dt&&(nt=Dt.R16_SNORM_EXT)),B===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(nt=i.R8UI),q===i.UNSIGNED_SHORT&&(nt=i.R16UI),q===i.UNSIGNED_INT&&(nt=i.R32UI),q===i.BYTE&&(nt=i.R8I),q===i.SHORT&&(nt=i.R16I),q===i.INT&&(nt=i.R32I)),B===i.RG&&(q===i.FLOAT&&(nt=i.RG32F),q===i.HALF_FLOAT&&(nt=i.RG16F),q===i.UNSIGNED_BYTE&&(nt=i.RG8),q===i.UNSIGNED_SHORT&&Dt&&(nt=Dt.RG16_EXT),q===i.SHORT&&Dt&&(nt=Dt.RG16_SNORM_EXT)),B===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(nt=i.RG8UI),q===i.UNSIGNED_SHORT&&(nt=i.RG16UI),q===i.UNSIGNED_INT&&(nt=i.RG32UI),q===i.BYTE&&(nt=i.RG8I),q===i.SHORT&&(nt=i.RG16I),q===i.INT&&(nt=i.RG32I)),B===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(nt=i.RGB8UI),q===i.UNSIGNED_SHORT&&(nt=i.RGB16UI),q===i.UNSIGNED_INT&&(nt=i.RGB32UI),q===i.BYTE&&(nt=i.RGB8I),q===i.SHORT&&(nt=i.RGB16I),q===i.INT&&(nt=i.RGB32I)),B===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(nt=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(nt=i.RGBA16UI),q===i.UNSIGNED_INT&&(nt=i.RGBA32UI),q===i.BYTE&&(nt=i.RGBA8I),q===i.SHORT&&(nt=i.RGBA16I),q===i.INT&&(nt=i.RGBA32I)),B===i.RGB&&(q===i.UNSIGNED_SHORT&&Dt&&(nt=Dt.RGB16_EXT),q===i.SHORT&&Dt&&(nt=Dt.RGB16_SNORM_EXT),q===i.UNSIGNED_INT_5_9_9_9_REV&&(nt=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(nt=i.R11F_G11F_B10F)),B===i.RGBA){const at=wt?uo:oe.getTransfer(rt);q===i.FLOAT&&(nt=i.RGBA32F),q===i.HALF_FLOAT&&(nt=i.RGBA16F),q===i.UNSIGNED_BYTE&&(nt=at===ge?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT&&Dt&&(nt=Dt.RGBA16_EXT),q===i.SHORT&&Dt&&(nt=Dt.RGBA16_SNORM_EXT),q===i.UNSIGNED_SHORT_4_4_4_4&&(nt=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(nt=i.RGB5_A1)}return(nt===i.R16F||nt===i.R32F||nt===i.RG16F||nt===i.RG32F||nt===i.RGBA16F||nt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function m(U,B){let q;return U?B===null||B===Yn||B===Ms?q=i.DEPTH24_STENCIL8:B===vn?q=i.DEPTH32F_STENCIL8:B===tr&&(q=i.DEPTH24_STENCIL8,zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):B===null||B===Yn||B===Ms?q=i.DEPTH_COMPONENT24:B===vn?q=i.DEPTH_COMPONENT32F:B===tr&&(q=i.DEPTH_COMPONENT16),q}function S(U,B){return M(U)===!0||U.isFramebufferTexture&&U.minFilter!==Ve&&U.minFilter!==Pe?Math.log2(Math.max(B.width,B.height))+1:U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?B.mipmaps.length:1}function G(U){const B=new WeakRef(U);n.get(U).__ref=B,A.add(B),w.register(U,B,B)}function y(U){const B=n.get(U).__ref;B!==void 0&&(A.delete(B),w.unregister(B))}function Q(U){I(U.target)}function _(U){R(U.target)}function I(U){U.removeEventListener("dispose",Q),y(U),O(U),U.isVideoTexture&&h.delete(U),U.isHTMLTexture&&u.delete(U)}function R(U){U.removeEventListener("dispose",_),y(U),P(U)}function T(){for(const U of A){const B=U.deref();B!==void 0&&(B.isRenderTarget===!0?R(B):I(B))}A.clear(),u.clear()}function O(U){const B=n.get(U);if(B.__webglInit===void 0)return;const q=U.source,gt=d.get(q);if(gt){const rt=gt[B.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&b(U),Object.keys(gt).length===0&&d.delete(q)}n.remove(U)}function b(U){const B=n.get(U);i.deleteTexture(B.__webglTexture);const q=U.source,gt=d.get(q);delete gt[B.__cacheKey],o.memory.textures--}function P(U){const B=n.get(U);B.__depthDisposeCallback&&B.__depthDisposeCallback();const q=U.depthTexture;if(q&&q.renderTarget===U&&I(q),U.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(B.__webglFramebuffer[rt]))for(let wt=0;wt<B.__webglFramebuffer[rt].length;wt++)i.deleteFramebuffer(B.__webglFramebuffer[rt][wt]);else i.deleteFramebuffer(B.__webglFramebuffer[rt]);B.__webglDepthbuffer&&i.deleteRenderbuffer(B.__webglDepthbuffer[rt])}else{if(Array.isArray(B.__webglFramebuffer))for(let rt=0;rt<B.__webglFramebuffer.length;rt++)i.deleteFramebuffer(B.__webglFramebuffer[rt]);else i.deleteFramebuffer(B.__webglFramebuffer);if(B.__webglDepthbuffer&&i.deleteRenderbuffer(B.__webglDepthbuffer),B.__webglMultisampledFramebuffer&&i.deleteFramebuffer(B.__webglMultisampledFramebuffer),B.__webglColorRenderbuffer)for(let rt=0;rt<B.__webglColorRenderbuffer.length;rt++)B.__webglColorRenderbuffer[rt]&&i.deleteRenderbuffer(B.__webglColorRenderbuffer[rt]);B.__webglDepthRenderbuffer&&i.deleteRenderbuffer(B.__webglDepthRenderbuffer)}const gt=U.textures;for(let rt=0,wt=gt.length;rt<wt;rt++){const Dt=n.get(gt[rt]);Dt.__webglTexture&&(i.deleteTexture(Dt.__webglTexture),o.memory.textures--),n.remove(gt[rt])}n.remove(U)}let N=0;function H(){N=0}function X(){return N}function ht(U){N=U}function Et(){const U=N;return U>=s.maxTextures&&zt("WebGLTextures: Trying to use "+(U+1)+" texture units while this GPU supports only "+s.maxTextures),N+=1,U}function j(U){const B=[];return B.push(U.wrapS),B.push(U.wrapT),B.push(U.wrapR||0),B.push(U.magFilter),B.push(U.minFilter),B.push(U.anisotropy),B.push(U.internalFormat),B.push(U.format),B.push(U.type),B.push(U.generateMipmaps),B.push(U.mipmapsAutoUpdate),B.push(U.premultiplyAlpha),B.push(U.flipY),B.push(U.unpackAlignment),B.push(U.colorSpace),B.join()}function z(U,B){const q=n.get(U);if(U.isVideoTexture&&we(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&q.__version!==U.version){const gt=U.image;if(gt===null)zt("WebGLRenderer: Texture marked for update but no image data found.");else if(gt.complete===!1)zt("WebGLRenderer: Texture marked for update but image is incomplete");else{dt(q,U,B);return}}else U.isExternalTexture&&(q.__webglTexture=U.sourceTexture?U.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+B)}function F(U,B){const q=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&q.__version!==U.version){dt(q,U,B);return}else U.isExternalTexture&&(q.__webglTexture=U.sourceTexture?U.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+B)}function k(U,B){const q=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&q.__version!==U.version){dt(q,U,B);return}e.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+B)}function J(U,B){const q=n.get(U);if(U.version>0&&q.__version!==U.version){vt(q,U,B);return}e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+B)}const K={[ws]:i.REPEAT,[ei]:i.CLAMP_TO_EDGE,[co]:i.MIRRORED_REPEAT},et={[Ve]:i.NEAREST,[gf]:i.NEAREST_MIPMAP_NEAREST,[Mr]:i.NEAREST_MIPMAP_LINEAR,[Pe]:i.LINEAR,[bo]:i.LINEAR_MIPMAP_NEAREST,[Pn]:i.LINEAR_MIPMAP_LINEAR},st={[xf]:i.NEVER,[Ih]:i.ALWAYS,[vf]:i.LESS,[Fh]:i.LEQUAL,[Cf]:i.EQUAL,[Lh]:i.GEQUAL,[Sf]:i.GREATER,[Bf]:i.NOTEQUAL};function pt(U,B){if(B.type===vn&&t.has("OES_texture_float_linear")===!1&&(B.magFilter===Pe||B.magFilter===bo||B.magFilter===Mr||B.magFilter===Pn||B.minFilter===Pe||B.minFilter===bo||B.minFilter===Mr||B.minFilter===Pn)&&zt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(U,i.TEXTURE_WRAP_S,K[B.wrapS]),i.texParameteri(U,i.TEXTURE_WRAP_T,K[B.wrapT]),(U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY)&&i.texParameteri(U,i.TEXTURE_WRAP_R,K[B.wrapR]),i.texParameteri(U,i.TEXTURE_MAG_FILTER,et[B.magFilter]),i.texParameteri(U,i.TEXTURE_MIN_FILTER,et[B.minFilter]),B.compareFunction&&(i.texParameteri(U,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(U,i.TEXTURE_COMPARE_FUNC,st[B.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(B.magFilter===Ve||B.minFilter!==Mr&&B.minFilter!==Pn||B.type===vn&&t.has("OES_texture_float_linear")===!1)return;if(B.anisotropy>1||n.get(B).__currentAnisotropy){const q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(U,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(B.anisotropy,s.getMaxAnisotropy())),n.get(B).__currentAnisotropy=B.anisotropy}}}function At(U,B){let q=!1;U.__webglInit===void 0&&(U.__webglInit=!0,B.addEventListener("dispose",Q),G(B));const gt=B.source;let rt=d.get(gt);rt===void 0&&(rt={},d.set(gt,rt));const wt=j(B);if(wt!==U.__cacheKey){rt[wt]===void 0&&(rt[wt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,q=!0),rt[wt].usedTimes++;const Dt=rt[U.__cacheKey];Dt!==void 0&&(rt[U.__cacheKey].usedTimes--,Dt.usedTimes===0&&b(B)),U.__cacheKey=wt,U.__webglTexture=rt[wt].texture}return q}function $(U,B,q){return Math.floor(Math.floor(U/q)/B)}function ut(U,B,q,gt){const wt=U.updateRanges;if(wt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,B.width,B.height,q,gt,B.data);else{wt.sort((V,ct)=>V.start-ct.start);let Dt=0;for(let V=1;V<wt.length;V++){const ct=wt[Dt],ot=wt[V],St=ct.start+ct.count,xt=$(ot.start,B.width,4),Bt=$(ct.start,B.width,4);ot.start<=St+1&&xt===Bt&&$(ot.start+ot.count-1,B.width,4)===xt?ct.count=Math.max(ct.count,ot.start+ot.count-ct.start):(++Dt,wt[Dt]=ot)}wt.length=Dt+1;const nt=e.getParameter(i.UNPACK_ROW_LENGTH),at=e.getParameter(i.UNPACK_SKIP_PIXELS),Rt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,B.width);for(let V=0,ct=wt.length;V<ct;V++){const ot=wt[V],St=Math.floor(ot.start/4),xt=Math.ceil(ot.count/4),Bt=St%B.width,Ot=Math.floor(St/B.width),ne=xt,Mt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Bt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ot),e.texSubImage2D(i.TEXTURE_2D,0,Bt,Ot,ne,Mt,q,gt,B.data)}U.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,nt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,at),e.pixelStorei(i.UNPACK_SKIP_ROWS,Rt)}}function dt(U,B,q){let gt=i.TEXTURE_2D;(B.isDataArrayTexture||B.isCompressedArrayTexture)&&(gt=i.TEXTURE_2D_ARRAY),B.isData3DTexture&&(gt=i.TEXTURE_3D);const rt=At(U,B),wt=B.source;e.bindTexture(gt,U.__webglTexture,i.TEXTURE0+q);const Dt=n.get(wt);if(wt.version!==Dt.__version||rt===!0){if(e.activeTexture(i.TEXTURE0+q),(typeof ImageBitmap<"u"&&B.image instanceof ImageBitmap)===!1){const Mt=oe.getPrimaries(oe.workingColorSpace),Ht=B.colorSpace===pi?null:oe.getPrimaries(B.colorSpace),$t=B.colorSpace===pi||Mt===Ht?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,B.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$t)}e.pixelStorei(i.UNPACK_ALIGNMENT,B.unpackAlignment);let at=x(B.image,!1,s.maxTextureSize);at=kt(B,at);const Rt=r.convert(B.format,B.colorSpace),V=r.convert(B.type);let ct=C(B.internalFormat,Rt,V,B.normalized,B.colorSpace,B.isVideoTexture);pt(gt,B);let ot;const St=B.mipmaps,xt=B.isVideoTexture!==!0,Bt=Dt.__version===void 0||rt===!0,Ot=wt.dataReady,ne=S(B,at);if(B.isDepthTexture)ct=m(B.format===wi,B.type),Bt&&(xt?e.texStorage2D(i.TEXTURE_2D,1,ct,at.width,at.height):e.texImage2D(i.TEXTURE_2D,0,ct,at.width,at.height,0,Rt,V,null));else if(B.isDataTexture)if(St.length>0){xt&&Bt&&e.texStorage2D(i.TEXTURE_2D,ne,ct,St[0].width,St[0].height);for(let Mt=0,Ht=St.length;Mt<Ht;Mt++)ot=St[Mt],xt?Ot&&e.texSubImage2D(i.TEXTURE_2D,Mt,0,0,ot.width,ot.height,Rt,V,ot.data):e.texImage2D(i.TEXTURE_2D,Mt,ct,ot.width,ot.height,0,Rt,V,ot.data);B.generateMipmaps=!1}else xt?(Bt&&e.texStorage2D(i.TEXTURE_2D,ne,ct,at.width,at.height),Ot&&ut(B,at,Rt,V)):e.texImage2D(i.TEXTURE_2D,0,ct,at.width,at.height,0,Rt,V,at.data);else if(B.isCompressedTexture)if(B.isCompressedArrayTexture){xt&&Bt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ne,ct,St[0].width,St[0].height,at.depth);for(let Mt=0,Ht=St.length;Mt<Ht;Mt++)if(ot=St[Mt],B.format!==Fn)if(Rt!==null)if(xt){if(Ot)if(B.layerUpdates.size>0){const $t=Ol(ot.width,ot.height,B.format,B.type);for(const yt of B.layerUpdates){const Ae=ot.data.subarray(yt*$t/ot.data.BYTES_PER_ELEMENT,(yt+1)*$t/ot.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Mt,0,0,yt,ot.width,ot.height,1,Rt,Ae)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Mt,0,0,0,ot.width,ot.height,at.depth,Rt,ot.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Mt,ct,ot.width,ot.height,at.depth,0,ot.data,0,0);else zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xt?Ot&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Mt,0,0,0,ot.width,ot.height,at.depth,Rt,V,ot.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Mt,ct,ot.width,ot.height,at.depth,0,Rt,V,ot.data);B.layerUpdates.size>0&&B.clearLayerUpdates()}else{xt&&Bt&&e.texStorage2D(i.TEXTURE_2D,ne,ct,St[0].width,St[0].height);for(let Mt=0,Ht=St.length;Mt<Ht;Mt++)ot=St[Mt],B.format!==Fn?Rt!==null?xt?Ot&&e.compressedTexSubImage2D(i.TEXTURE_2D,Mt,0,0,ot.width,ot.height,Rt,ot.data):e.compressedTexImage2D(i.TEXTURE_2D,Mt,ct,ot.width,ot.height,0,ot.data):zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xt?Ot&&e.texSubImage2D(i.TEXTURE_2D,Mt,0,0,ot.width,ot.height,Rt,V,ot.data):e.texImage2D(i.TEXTURE_2D,Mt,ct,ot.width,ot.height,0,Rt,V,ot.data)}else if(B.isDataArrayTexture)if(xt){if(Bt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ne,ct,at.width,at.height,at.depth),Ot)if(B.layerUpdates.size>0){const Mt=Ol(at.width,at.height,B.format,B.type);for(const Ht of B.layerUpdates){const $t=at.data.subarray(Ht*Mt/at.data.BYTES_PER_ELEMENT,(Ht+1)*Mt/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ht,at.width,at.height,1,Rt,V,$t)}B.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,Rt,V,at.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,ct,at.width,at.height,at.depth,0,Rt,V,at.data);else if(B.isData3DTexture)xt?(Bt&&e.texStorage3D(i.TEXTURE_3D,ne,ct,at.width,at.height,at.depth),Ot&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,Rt,V,at.data)):e.texImage3D(i.TEXTURE_3D,0,ct,at.width,at.height,at.depth,0,Rt,V,at.data);else if(B.isFramebufferTexture){if(Bt)if(xt)e.texStorage2D(i.TEXTURE_2D,ne,ct,at.width,at.height);else{let Mt=at.width,Ht=at.height;for(let $t=0;$t<ne;$t++)e.texImage2D(i.TEXTURE_2D,$t,ct,Mt,Ht,0,Rt,V,null),Mt>>=1,Ht>>=1}}else if(B.isHTMLTexture){if("texElementImage2D"in i){const Mt=i.canvas;if(Mt.hasAttribute("layoutsubtree")||Mt.setAttribute("layoutsubtree","true"),at.parentNode!==Mt){Mt.appendChild(at),u.add(B),Mt.onpaint=Ht=>{const $t=Ht.changedElements;for(const yt of u)$t.includes(yt.image)&&(yt.needsUpdate=!0)},Mt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,at);else{const $t=i.RGBA,yt=i.RGBA,Ae=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,$t,yt,Ae,at)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(St.length>0){if(xt&&Bt){const Mt=ft(St[0]);e.texStorage2D(i.TEXTURE_2D,ne,ct,Mt.width,Mt.height)}for(let Mt=0,Ht=St.length;Mt<Ht;Mt++)ot=St[Mt],xt?Ot&&e.texSubImage2D(i.TEXTURE_2D,Mt,0,0,Rt,V,ot):e.texImage2D(i.TEXTURE_2D,Mt,ct,Rt,V,ot);B.generateMipmaps=!1}else if(xt){if(Bt){const Mt=ft(at);e.texStorage2D(i.TEXTURE_2D,ne,ct,Mt.width,Mt.height)}Ot&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Rt,V,at)}else e.texImage2D(i.TEXTURE_2D,0,ct,Rt,V,at);M(B)&&B.mipmapsAutoUpdate===!0&&E(gt),Dt.__version=wt.version,B.onUpdate&&B.onUpdate(B)}U.__version=B.version}function vt(U,B,q){if(B.image.length!==6)return;const gt=At(U,B),rt=B.source;e.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+q);const wt=n.get(rt);if(rt.version!==wt.__version||gt===!0){e.activeTexture(i.TEXTURE0+q);const Dt=oe.getPrimaries(oe.workingColorSpace),nt=B.colorSpace===pi?null:oe.getPrimaries(B.colorSpace),at=B.colorSpace===pi||Dt===nt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,B.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,B.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,at);const Rt=B.isCompressedTexture||B.image[0].isCompressedTexture,V=B.image[0]&&B.image[0].isDataTexture,ct=[];for(let yt=0;yt<6;yt++)!Rt&&!V?ct[yt]=x(B.image[yt],!0,s.maxCubemapSize):ct[yt]=V?B.image[yt].image:B.image[yt],ct[yt]=kt(B,ct[yt]);const ot=ct[0],St=r.convert(B.format,B.colorSpace),xt=r.convert(B.type);let Bt=C(B.internalFormat,St,xt,B.normalized,B.colorSpace);const Ot=B.isVideoTexture!==!0,ne=wt.__version===void 0||gt===!0,Mt=rt.dataReady;let Ht=S(B,ot);pt(i.TEXTURE_CUBE_MAP,B);let $t;if(B.isDepthTexture){if(Bt=m(B.format===wi,B.type),ne)if(Ot)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Bt,ot.width,ot.height);else for(let yt=0;yt<6;yt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,Bt,ot.width,ot.height,0,St,xt,null)}else if(Rt){Ot&&ne&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ht,Bt,ot.width,ot.height);for(let yt=0;yt<6;yt++){$t=ct[yt].mipmaps;for(let Ae=0;Ae<$t.length;Ae++){const Oe=$t[Ae];B.format!==Fn?St!==null?Ot?Mt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Ae,0,0,Oe.width,Oe.height,St,Oe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Ae,Bt,Oe.width,Oe.height,0,Oe.data):zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ot?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Ae,0,0,Oe.width,Oe.height,St,xt,Oe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Ae,Bt,Oe.width,Oe.height,0,St,xt,Oe.data)}}}else{if($t=B.mipmaps,Ot&&ne){$t.length>0&&Ht++;const yt=ft(ct[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ht,Bt,yt.width,yt.height)}for(let yt=0;yt<6;yt++)if(V){Ot?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,ct[yt].width,ct[yt].height,St,xt,ct[yt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,Bt,ct[yt].width,ct[yt].height,0,St,xt,ct[yt].data);for(let Ae=0;Ae<$t.length;Ae++){const oi=$t[Ae].image[yt].image;Ot?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Ae+1,0,0,oi.width,oi.height,St,xt,oi.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Ae+1,Bt,oi.width,oi.height,0,St,xt,oi.data)}}else{Ot?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,St,xt,ct[yt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,Bt,St,xt,ct[yt]);for(let Ae=0;Ae<$t.length;Ae++){const Oe=$t[Ae];Ot?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Ae+1,0,0,St,xt,Oe.image[yt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Ae+1,Bt,St,xt,Oe.image[yt])}}}M(B)&&B.mipmapsAutoUpdate===!0&&E(i.TEXTURE_CUBE_MAP),wt.__version=rt.version,B.onUpdate&&B.onUpdate(B)}U.__version=B.version}function mt(U,B,q,gt,rt,wt){const Dt=r.convert(q.format,q.colorSpace),nt=r.convert(q.type),at=C(q.internalFormat,Dt,nt,q.normalized,q.colorSpace),Rt=n.get(B),V=n.get(q);if(V.__renderTarget=B,!Rt.__hasExternalTextures){const ct=Math.max(1,B.width>>wt),ot=Math.max(1,B.height>>wt);rt===i.TEXTURE_3D||rt===i.TEXTURE_2D_ARRAY?e.texImage3D(rt,wt,at,ct,ot,B.depth,0,Dt,nt,null):e.texImage2D(rt,wt,at,ct,ot,0,Dt,nt,null)}e.bindFramebuffer(i.FRAMEBUFFER,U),Ct(B)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,gt,rt,V.__webglTexture,0,ce(B)):(rt===i.TEXTURE_2D||rt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,gt,rt,V.__webglTexture,wt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Gt(U,B,q){if(i.bindRenderbuffer(i.RENDERBUFFER,U),B.depthBuffer){const gt=B.depthTexture,rt=gt&&gt.isDepthTexture?gt.type:null,wt=m(B.stencilBuffer,rt),Dt=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ct(B)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ce(B),wt,B.width,B.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,ce(B),wt,B.width,B.height):i.renderbufferStorage(i.RENDERBUFFER,wt,B.width,B.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Dt,i.RENDERBUFFER,U)}else{const gt=B.textures;for(let rt=0;rt<gt.length;rt++){const wt=gt[rt],Dt=r.convert(wt.format,wt.colorSpace),nt=r.convert(wt.type),at=C(wt.internalFormat,Dt,nt,wt.normalized,wt.colorSpace);Ct(B)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ce(B),at,B.width,B.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,ce(B),at,B.width,B.height):i.renderbufferStorage(i.RENDERBUFFER,at,B.width,B.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ut(U,B,q){const gt=B.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,U),!(B.depthTexture&&B.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const rt=n.get(B.depthTexture);rt.__renderTarget=B;const wt=gt?B.depthTexture.image[0]:B.depthTexture.image;(!rt.__webglTexture||wt.width!==B.width||wt.height!==B.height)&&(wt.width=B.width,wt.height=B.height,B.depthTexture.needsUpdate=!0),gt?J(B.depthTexture,0):z(B.depthTexture,0);const Dt=rt.__webglTexture,nt=ce(B),at=gt?i.TEXTURE_CUBE_MAP_POSITIVE_X+q:i.TEXTURE_2D,Rt=B.depthTexture.format===wi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(B.depthTexture.format===vi)Ct(B)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Rt,at,Dt,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,Rt,at,Dt,0);else if(B.depthTexture.format===wi)Ct(B)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Rt,at,Dt,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,Rt,at,Dt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Jt(U){const B=n.get(U),q=U.isWebGLCubeRenderTarget===!0;if(B.__boundDepthTexture!==U.depthTexture){const gt=U.depthTexture;if(B.__depthDisposeCallback&&B.__depthDisposeCallback(),gt){const rt=()=>{delete B.__boundDepthTexture,delete B.__depthDisposeCallback,gt.removeEventListener("dispose",rt)};gt.addEventListener("dispose",rt),B.__depthDisposeCallback=rt}B.__boundDepthTexture=gt}if(U.depthTexture&&!B.__autoAllocateDepthBuffer)if(q)for(let gt=0;gt<6;gt++)Ut(B.__webglFramebuffer[gt],U,gt);else U.texture.mipmaps.length>0?Ut(B.__webglFramebuffer[0],U,0):Ut(B.__webglFramebuffer,U,0);else if(q){B.__webglDepthbuffer=[];for(let gt=0;gt<6;gt++)if(e.bindFramebuffer(i.FRAMEBUFFER,B.__webglFramebuffer[gt]),B.__webglDepthbuffer[gt]===void 0)B.__webglDepthbuffer[gt]=i.createRenderbuffer(),Gt(B.__webglDepthbuffer[gt],U,!1);else{const rt=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=B.__webglDepthbuffer[gt];i.bindRenderbuffer(i.RENDERBUFFER,wt),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,wt)}}else if(U.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,B.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,B.__webglFramebuffer),B.__webglDepthbuffer===void 0)B.__webglDepthbuffer=i.createRenderbuffer(),Gt(B.__webglDepthbuffer,U,!1);else{const rt=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=B.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,wt),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,wt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Kt(U,B,q){const gt=n.get(U);B!==void 0&&mt(gt.__webglFramebuffer,U,U.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&Jt(U)}function Yt(U){const B=U.texture,q=n.get(U),gt=n.get(B);U.addEventListener("dispose",_),G(U);const rt=U.textures,wt=U.isWebGLCubeRenderTarget===!0,Dt=rt.length>1;if(Dt||(gt.__webglTexture===void 0&&(gt.__webglTexture=i.createTexture()),gt.__version=B.version,o.memory.textures++),wt){q.__webglFramebuffer=[];for(let nt=0;nt<6;nt++)if(B.mipmaps.length>0){q.__webglFramebuffer[nt]=[];for(let at=0;at<B.mipmaps.length;at++)q.__webglFramebuffer[nt][at]=i.createFramebuffer()}else q.__webglFramebuffer[nt]=i.createFramebuffer()}else{if(B.mipmaps.length>0){q.__webglFramebuffer=[];for(let nt=0;nt<B.mipmaps.length;nt++)q.__webglFramebuffer[nt]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(Dt)for(let nt=0,at=rt.length;nt<at;nt++){const Rt=n.get(rt[nt]);Rt.__webglTexture===void 0&&(Rt.__webglTexture=i.createTexture(),o.memory.textures++)}if(U.samples>0&&Ct(U)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let nt=0;nt<rt.length;nt++){const at=rt[nt];q.__webglColorRenderbuffer[nt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[nt]);const Rt=r.convert(at.format,at.colorSpace),V=r.convert(at.type),ct=C(at.internalFormat,Rt,V,at.normalized,at.colorSpace,U.isXRRenderTarget===!0),ot=ce(U);i.renderbufferStorageMultisample(i.RENDERBUFFER,ot,ct,U.width,U.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+nt,i.RENDERBUFFER,q.__webglColorRenderbuffer[nt])}i.bindRenderbuffer(i.RENDERBUFFER,null),U.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),Gt(q.__webglDepthRenderbuffer,U,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(wt){e.bindTexture(i.TEXTURE_CUBE_MAP,gt.__webglTexture),pt(i.TEXTURE_CUBE_MAP,B);for(let nt=0;nt<6;nt++)if(B.mipmaps.length>0)for(let at=0;at<B.mipmaps.length;at++)mt(q.__webglFramebuffer[nt][at],U,B,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,at);else mt(q.__webglFramebuffer[nt],U,B,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0);M(B)?E(i.TEXTURE_CUBE_MAP):B.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,B.mipmaps.length-1),e.unbindTexture()}else if(Dt){for(let nt=0,at=rt.length;nt<at;nt++){const Rt=rt[nt],V=n.get(Rt);let ct=i.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(ct=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ct,V.__webglTexture),pt(ct,Rt),mt(q.__webglFramebuffer,U,Rt,i.COLOR_ATTACHMENT0+nt,ct,0),M(Rt)&&E(ct)}e.unbindTexture()}else{let nt=i.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(nt=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(nt,gt.__webglTexture),pt(nt,B),B.mipmaps.length>0)for(let at=0;at<B.mipmaps.length;at++)mt(q.__webglFramebuffer[at],U,B,i.COLOR_ATTACHMENT0,nt,at);else mt(q.__webglFramebuffer,U,B,i.COLOR_ATTACHMENT0,nt,0);M(B)?E(nt):B.mipmaps.length>0&&i.texParameteri(nt,i.TEXTURE_MAX_LEVEL,B.mipmaps.length-1),e.unbindTexture()}U.depthBuffer&&Jt(U)}function Y(U){const B=U.textures;for(let q=0,gt=B.length;q<gt;q++){const rt=B[q];if(M(rt)&&rt.mipmapsAutoUpdate===!0){const wt=v(U),Dt=n.get(rt).__webglTexture;e.bindTexture(wt,Dt),E(wt),e.unbindTexture()}}}const de=[];function Xt(U){if(U.samples>0){if(Ct(U)===!1){const B=U.textures,q=U.width,gt=U.height;let rt=i.COLOR_BUFFER_BIT;const wt=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Dt=n.get(U),nt=B.length>1;if(nt)for(let Rt=0;Rt<B.length;Rt++)e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),U.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let Rt=0;Rt<B.length;Rt++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(rt|=i.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(rt|=i.STENCIL_BUFFER_BIT)),nt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Dt.__webglColorRenderbuffer[Rt]);const V=n.get(B[Rt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,V,0)}i.blitFramebuffer(0,0,q,gt,0,0,q,gt,rt,i.NEAREST),c===!0&&(de.length=0,de.push(i.COLOR_ATTACHMENT0+Rt),U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&de.push(wt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,de))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),nt)for(let Rt=0;Rt<B.length;Rt++){e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.RENDERBUFFER,Dt.__webglColorRenderbuffer[Rt]);const V=n.get(B[Rt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.TEXTURE_2D,V,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&c){const B=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[B])}}}function ce(U){return Math.min(s.maxSamples,U.samples)}function Ct(U){const B=n.get(U);return U.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&B.__useRenderToTexture!==!1}function we(U){const B=o.render.frame;h.get(U)!==B&&(h.set(U,B),U.update())}function kt(U,B){const q=U.colorSpace,gt=U.format,rt=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||q!==er&&q!==pi&&(oe.getTransfer(q)===ge?(gt!==Fn||rt!==pn)&&zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):he("WebGLTextures: Unsupported texture color space:",q)),B}function ft(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(l.width=U.naturalWidth||U.width,l.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(l.width=U.displayWidth,l.height=U.displayHeight):(l.width=U.width,l.height=U.height),l}this.allocateTextureUnit=Et,this.resetTextureUnits=H,this.getTextureUnits=X,this.setTextureUnits=ht,this.setTexture2D=z,this.setTexture2DArray=F,this.setTexture3D=k,this.setTextureCube=J,this.rebindTextures=Kt,this.setupRenderTarget=Yt,this.updateRenderTargetMipmap=Y,this.updateMultisampleRenderTarget=Xt,this.setupDepthRenderbuffer=Jt,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=Ct,this.dispose=T}function Wm(i,t){function e(n,s=pi){let r;const o=oe.getTransfer(s);if(n===pn)return i.UNSIGNED_BYTE;if(n===oc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ac)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Th)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===_h)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Qh)return i.BYTE;if(n===yh)return i.SHORT;if(n===tr)return i.UNSIGNED_SHORT;if(n===rc)return i.INT;if(n===Yn)return i.UNSIGNED_INT;if(n===vn)return i.FLOAT;if(n===Dn)return i.HALF_FLOAT;if(n===Uh)return i.ALPHA;if(n===Ph)return i.RGB;if(n===Fn)return i.RGBA;if(n===vi)return i.DEPTH_COMPONENT;if(n===wi)return i.DEPTH_STENCIL;if(n===Mo)return i.RED;if(n===cc)return i.RED_INTEGER;if(n===Ii)return i.RG;if(n===lc)return i.RG_INTEGER;if(n===hc)return i.RGBA_INTEGER;if(n===$r||n===to||n===eo||n===no)if(o===ge)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===$r)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===to)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===no)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===$r)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===to)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===eo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===no)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===pa||n===ga||n===ma||n===Ea)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===pa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ga)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ma)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ea)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===wa||n===Ma||n===xa||n===va||n===Ca||n===lo||n===Sa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===wa||n===Ma)return o===ge?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===xa)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===va)return r.COMPRESSED_R11_EAC;if(n===Ca)return r.COMPRESSED_SIGNED_R11_EAC;if(n===lo)return r.COMPRESSED_RG11_EAC;if(n===Sa)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ba||n===Da||n===Ra||n===ba||n===Qa||n===ya||n===Ta||n===_a||n===Ua||n===Pa||n===Fa||n===La||n===Ia||n===Oa)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ba)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Da)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ra)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ba)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Qa)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ya)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ta)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===_a)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ua)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Pa)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Fa)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===La)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ia)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Oa)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Na||n===Ga||n===ka)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Na)return o===ge?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ga)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ka)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ha||n===Va||n===ho||n===Ja)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ha)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Va)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ho)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ja)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ms?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const Xm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Km=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class jm{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new qh(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new On({vertexShader:Xm,fragmentShader:Km,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new qt(new on(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class qm extends Di{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,A=null;const w=typeof XRWebGLBinding<"u",g=new jm,p={},x=e.getContextAttributes();let M=null,E=null;const v=[],C=[],m=new lt;let S=null,G=null;const y=new dn;y.viewport=new Ce;const Q=new dn;Q.viewport=new Ce;const _=[y,Q],I=new c0;let R=null,T=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let z=v[j];return z===void 0&&(z=new Fo,v[j]=z),z.getTargetRaySpace()},this.getControllerGrip=function(j){let z=v[j];return z===void 0&&(z=new Fo,v[j]=z),z.getGripSpace()},this.getHand=function(j){let z=v[j];return z===void 0&&(z=new Fo,v[j]=z),z.getHandSpace()};function O(j){const z=C.indexOf(j.inputSource);if(z===-1)return;const F=v[z];F!==void 0&&(F.update(j.inputSource,j.frame,l||o),F.dispatchEvent({type:j.type,data:j.inputSource}))}function b(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",b),s.removeEventListener("inputsourceschange",P);for(let j=0;j<v.length;j++){const z=C[j];z!==null&&(C[j]=null,v[j].disconnect(z))}R=null,T=null,g.reset();for(const j in p)delete p[j];if(t.setRenderTarget(M),d=null,f=null,u=null,s=null,E=null,Et.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(m.width,m.height,!1),G!==null){const j=G.camera;j.fov=G.fov,j.zoom=G.zoom,j.updateProjectionMatrix(),G=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&w&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return A},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",b),s.addEventListener("inputsourceschange",P),x.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(m),w&&"createProjectionLayer"in XRWebGLBinding.prototype){let F=null,k=null,J=null;x.depth&&(J=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,F=x.stencil?wi:vi,k=x.stencil?Ms:Yn);const K={colorFormat:e.RGBA8,depthFormat:J,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(K),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),E=new Sn(f.textureWidth,f.textureHeight,{format:Fn,type:pn,depthTexture:new Oi(f.textureWidth,f.textureHeight,k,void 0,void 0,void 0,void 0,void 0,void 0,F),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const F={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,F),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),E=new Sn(d.framebufferWidth,d.framebufferHeight,{format:Fn,type:pn,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Et.setContext(s),Et.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function P(j){for(let z=0;z<j.removed.length;z++){const F=j.removed[z],k=C.indexOf(F);k>=0&&(C[k]=null,v[k].disconnect(F))}for(let z=0;z<j.added.length;z++){const F=j.added[z];let k=C.indexOf(F);if(k===-1){for(let K=0;K<v.length;K++)if(K>=C.length){C.push(F),k=K;break}else if(C[K]===null){C[K]=F,k=K;break}if(k===-1)break}const J=v[k];J&&J.connect(F)}}function N(j,z){z===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(z.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let z=j.near,F=j.far;g.texture!==null&&(g.depthNear>0&&(z=g.depthNear),g.depthFar>0&&(F=g.depthFar)),I.near=Q.near=y.near=z,I.far=Q.far=y.far=F,(R!==I.near||T!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),R=I.near,T=I.far),I.layers.mask=j.layers.mask|6,y.layers.mask=I.layers.mask&-5,Q.layers.mask=I.layers.mask&-3;const k=j.parent,J=I.cameras;N(I,k);for(let K=0;K<J.length;K++)N(J[K],k);I.projectionMatrix.copy(y.projectionMatrix),I.projectionMatrixInverse.copy(y.projectionMatrixInverse),G===null&&j.isPerspectiveCamera&&(G={camera:j,fov:j.fov,zoom:j.zoom}),H(j,I,k)};function H(j,z,F){F===null?j.matrix.copy(z.matrixWorld):(j.matrix.copy(F.matrixWorld),j.matrix.invert(),j.matrix.multiply(z.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(z.projectionMatrix),j.projectionMatrixInverse.copy(z.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=sr*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(j){c=j,f!==null&&(f.fixedFoveation=j),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=j)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(I)},this.getCameraTexture=function(j){return p[j]};let X=null;function ht(j,z){if(h=z.getViewerPose(l||o),A=z,h!==null){const F=h.views;d!==null&&(t.setRenderTargetFramebuffer(E,d.framebuffer),t.setRenderTarget(E));let k=!1;F.length!==I.cameras.length&&(I.cameras.length=0,k=!0);for(let st=0;st<F.length;st++){const pt=F[st];let At=null;if(d!==null)At=d.getViewport(pt);else{const ut=u.getViewSubImage(f,pt);At=ut.viewport,st===0&&(t.setRenderTargetTextures(E,ut.colorTexture,ut.depthStencilTexture),t.setRenderTarget(E))}let $=_[st];$===void 0&&($=new dn,$.layers.enable(st),$.viewport=new Ce,_[st]=$),$.matrix.fromArray(pt.transform.matrix),$.matrix.decompose($.position,$.quaternion,$.scale),$.projectionMatrix.fromArray(pt.projectionMatrix),$.projectionMatrixInverse.copy($.projectionMatrix).invert(),$.viewport.set(At.x,At.y,At.width,At.height),st===0&&(I.matrix.copy($.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),k===!0&&I.cameras.push($)}const J=s.enabledFeatures;if(J&&J.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&w){u=n.getBinding();const st=u.getDepthInformation(F[0]);st&&st.isValid&&st.texture&&g.init(st,s.renderState)}if(J&&J.includes("camera-access")&&w){t.state.unbindTexture(),u=n.getBinding();for(let st=0;st<F.length;st++){const pt=F[st].camera;if(pt){let At=p[pt];At||(At=new qh,p[pt]=At);const $=u.getCameraImage(pt);At.sourceTexture=$}}}}for(let F=0;F<v.length;F++){const k=C[F],J=v[F];k!==null&&J!==void 0&&J.update(k,z,l||o)}X&&X(j,z),z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:z}),A=null}const Et=new Au;Et.setAnimationLoop(ht),this.setAnimationLoop=function(j){X=j},this.dispose=function(){}}}const Zm=new ie,Su=new Wt;Su.set(-1,0,0,0,1,0,0,0,1);function $m(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,cu(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,x,M,E){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,E)):p.isMeshMatcapMaterial?(r(g,p),A(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),w(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,x,M):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===rn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===rn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const x=t.get(p),M=x.envMap,E=x.envMapRotation;M&&(g.envMap.value=M,g.envMapRotation.value.setFromMatrix4(Zm.makeRotationFromEuler(E)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Su),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,x,M){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*x,g.scale.value=M*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,x){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===rn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function A(g,p){p.matcap&&(g.matcap.value=p.matcap)}function w(g,p){const x=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function tE(i,t,e,n){let s={},r={};function o(x,M){const E=M.program;n.uniformBlockBinding(x,E,s[x.id])}function a(x,M){let E=s[x.id];E===void 0&&(A(x),E=c(x),s[x.id]=E,x.addEventListener("dispose",g));const v=M.program;n.updateUBOMapping(x,v);const C=t.render.frame;r[x.id]!==C&&(l(x),r[x.id]=C)}function c(x){const M=i.createBuffer(),E=x.__size,v=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,E,v),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function l(x){const M=s[x.id],E=x.uniforms,v=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let C=0,m=E.length;C<m;C++){const S=E[C];if(Array.isArray(S))for(let G=0,y=S.length;G<y;G++)h(S[G],C,G,v);else h(S,C,0,v)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(x,M,E,v){if(f(x,M,E,v)===!0){const C=x.__offset,m=x.value;if(Array.isArray(m)){let S=0;for(let G=0;G<m.length;G++){const y=m[G],Q=w(y,!0);u(y,x.__data,S),S+=Q.storage/Float32Array.BYTES_PER_ELEMENT}}else u(m,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,C,x.__data)}}function u(x,M,E){typeof x=="number"||typeof x=="boolean"?M[E]=x:x.isMatrix3?(M[E]=x.elements[0],M[E+1]=x.elements[1],M[E+2]=x.elements[2],M[E+3]=0,M[E+4]=x.elements[3],M[E+5]=x.elements[4],M[E+6]=x.elements[5],M[E+7]=0,M[E+8]=x.elements[6],M[E+9]=x.elements[7],M[E+10]=x.elements[8],M[E+11]=0):ArrayBuffer.isView(x)?M.set(x.subarray(0,M.length-E),E):x.toArray(M,E)}function f(x,M,E,v){const C=x.value,m=M+"_"+E;if(Array.isArray(C)){v[m]===void 0&&(v[m]=[]);const S=v[m];let G=!1;for(let y=0;y<C.length;y++)d(C[y],S,y)===!0&&(G=!0);return G}return d(C,v,m)}function d(x,M,E){if(M[E]===void 0)return typeof x=="number"||typeof x=="boolean"?M[E]=x:ArrayBuffer.isView(x)?M[E]=x.slice():M[E]=x.clone(),!0;{const v=M[E];if(typeof x=="number"||typeof x=="boolean"){if(v!==x)return M[E]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(v.equals(x)===!1)return v.copy(x),!0}}return!1}function A(x){const M=x.uniforms;let E=0;const v=16;for(let m=0,S=M.length;m<S;m++){const G=Array.isArray(M[m])?M[m]:[M[m]];for(let y=0,Q=G.length;y<Q;y++){const _=G[y],I=Array.isArray(_.value)?_.value:[_.value],R=Array.isArray(M[m])||Array.isArray(_.value);let T=E;for(let b=0,P=I.length;b<P;b++){const N=I[b],H=w(N,R),X=E%v,ht=X%H.boundary,Et=X+ht;E+=ht,Et!==0&&v-Et<H.storage&&(E+=v-Et),b===0&&(T=E),E+=H.storage}const O=_.type==="int"?Int32Array:_.type==="uint"?Uint32Array:Float32Array;_.__data=new O((E-T)/Float32Array.BYTES_PER_ELEMENT),_.__offset=T}}const C=E%v;return C>0&&(E+=v-C),x.__size=E,x.__cache={},this}function w(x,M){const E={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(E.boundary=4,E.storage=4):x.isVector2?(E.boundary=8,E.storage=8):x.isVector3||x.isColor?(E.boundary=16,E.storage=12):x.isVector4?(E.boundary=16,E.storage=16):x.isMatrix3?(E.boundary=16,E.storage=48):x.isMatrix4?(E.boundary=16,E.storage=64):x.isTexture?zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(E.boundary=16,E.storage=x.byteLength):zt("WebGLRenderer: Unsupported uniform value type.",x),M===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function g(x){const M=x.target;M.removeEventListener("dispose",g),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(const x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:o,update:a,dispose:p}}const eE=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let kn=null;function nE(){return kn===null&&(kn=new Vi(eE,16,16,Ii,Dn),kn.name="DFG_LUT",kn.minFilter=Pe,kn.magFilter=Pe,kn.wrapS=ei,kn.wrapT=ei,kn.generateMipmaps=!1,kn.needsUpdate=!0),kn}class iE{constructor(t={}){const{canvas:e=bf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=pn}=t;this.isWebGLRenderer=!0;let A;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");A=n.getContextAttributes().alpha}else A=o;const w=d,g=new Set([hc,lc,cc]),p=new Set([pn,Yn,tr,Ms,oc,ac]),x=new Uint32Array(4),M=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[]};let v=null,C=null;const m=[],S=[];let G=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ii,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const y=this;let Q=!1,_=null,I=null,R=null,T=null;this._outputColorSpace=He;let O=0,b=0,P=null,N=-1,H=null;const X=new Ce,ht=new Ce;let Et=null;const j=new It(0);let z=0,F=e.width,k=e.height,J=1,K=null,et=null;const st=new Ce(0,0,F,k),pt=new Ce(0,0,F,k);let At=!1;const $=new or,ut=new Ec;let dt=!1,vt=!1;const mt=new ie,Gt=new L,Ut=new Ce,Jt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Kt=!1;function Yt(){return P===null?J:1}let Y=n;function de(D,W){return e.getContext(D,W)}let Xt,ce,Ct,we,kt,ft,U,B,q,gt,rt,wt,Dt,nt,at,Rt,V,ct,ot,St,xt,Bt,Ot;try{const D={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${sc}`),e.addEventListener("webglcontextlost",Ht,!1),e.addEventListener("webglcontextrestored",$t,!1),e.addEventListener("webglcontextcreationerror",yt,!1),Y===null){const W="webgl2";if(Y=de(W,D),Y===null)throw de(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ne()}catch(D){throw e.removeEventListener("webglcontextlost",Ht,!1),e.removeEventListener("webglcontextrestored",$t,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),he("WebGLRenderer: "+D.message),D}function ne(){Xt=new og(Y),Xt.init(),xt=new Wm(Y,Xt),ce=new Kp(Y,Xt,t,xt),Ct=new zm(Y,Xt),ce.reversedDepthBuffer&&f&&Ct.buffers.depth.setReversed(!0),I=Y.createFramebuffer(),R=Y.createFramebuffer(),T=Y.createFramebuffer(),we=new lg(Y),kt=new Tm,ft=new Ym(Y,Xt,Ct,kt,ce,xt,we),U=new rg(y),B=new u0(Y),Bt=new Wp(Y,B),q=new ag(Y,B,we,Bt),gt=new ug(Y,q,B,Bt,we),ct=new hg(Y,ce,ft),at=new jp(kt),rt=new ym(y,U,Xt,ce,Bt,at),wt=new $m(y,kt),Dt=new Um,nt=new Nm(Xt),V=new Yp(y,U,Ct,gt,A,c),Rt=new Jm(y,gt,ce),Ot=new tE(Y,we,ce,Ct),ot=new Xp(Y,Xt,we),St=new cg(Y,Xt,we),we.programs=rt.programs,y.capabilities=ce,y.extensions=Xt,y.properties=kt,y.renderLists=Dt,y.shadowMap=Rt,y.state=Ct,y.info=we}w!==pn&&(G=new dg(w,e.width,e.height,a,s,r));const Mt=new qm(y,Y);this.xr=Mt,this.getContext=function(){return Y},this.getContextAttributes=function(){return Y.getContextAttributes()},this.forceContextLoss=function(){const D=Xt.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){const D=Xt.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(D){D!==void 0&&(J=D,this.setSize(F,k,!1))},this.getSize=function(D){return D.set(F,k)},this.setSize=function(D,W,it=!0){if(Mt.isPresenting){zt("WebGLRenderer: Can't change size while VR device is presenting.");return}F=D,k=W,e.width=Math.floor(D*J),e.height=Math.floor(W*J),it===!0&&(e.style.width=D+"px",e.style.height=W+"px"),G!==null&&G.setSize(e.width,e.height),this.setViewport(0,0,D,W)},this.getDrawingBufferSize=function(D){return D.set(F*J,k*J).floor()},this.setDrawingBufferSize=function(D,W,it){F=D,k=W,J=it,e.width=Math.floor(D*it),e.height=Math.floor(W*it),this.setViewport(0,0,D,W)},this.setEffects=function(D){if(w===pn){he("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(D){for(let W=0;W<D.length;W++)if(D[W].isOutputPass===!0){zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}G.setEffects(D||[])},this.getCurrentViewport=function(D){return D.copy(X)},this.getViewport=function(D){return D.copy(st)},this.setViewport=function(D,W,it,Z){D.isVector4?st.set(D.x,D.y,D.z,D.w):st.set(D,W,it,Z),Ct.viewport(X.copy(st).multiplyScalar(Yt()).round())},this.getScissor=function(D){return D.copy(pt)},this.setScissor=function(D,W,it,Z){D.isVector4?pt.set(D.x,D.y,D.z,D.w):pt.set(D,W,it,Z),Ct.scissor(ht.copy(pt).multiplyScalar(Yt()).round())},this.getScissorTest=function(){return At},this.setScissorTest=function(D){Ct.setScissorTest(At=D)},this.setOpaqueSort=function(D){K=D},this.setTransparentSort=function(D){et=D},this.getClearColor=function(D){return D.copy(V.getClearColor())},this.setClearColor=function(){V.setClearColor(...arguments)},this.getClearAlpha=function(){return V.getClearAlpha()},this.setClearAlpha=function(){V.setClearAlpha(...arguments)},this.clear=function(D=!0,W=!0,it=!0){let Z=0;if(D){let tt=!1;if(P!==null){const Qt=P.texture.format;tt=g.has(Qt)}if(tt){const Qt=P.texture.type,Pt=p.has(Qt),bt=V.getClearColor(),_t=V.getClearAlpha(),Nt=bt.r,jt=bt.g,se=bt.b;Pt?(x[0]=Nt,x[1]=jt,x[2]=se,x[3]=_t,Y.clearBufferuiv(Y.COLOR,0,x)):(M[0]=Nt,M[1]=jt,M[2]=se,M[3]=_t,Y.clearBufferiv(Y.COLOR,0,M))}else Z|=Y.COLOR_BUFFER_BIT}W&&(Z|=Y.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),it&&(Z|=Y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&Y.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(D){D.setRenderer(this),_=D},this.dispose=function(){e.removeEventListener("webglcontextlost",Ht,!1),e.removeEventListener("webglcontextrestored",$t,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),V.dispose(),Dt.dispose(),nt.dispose(),ft.dispose(),kt.dispose(),U.dispose(),gt.dispose(),q.dispose(),Bt.dispose(),Ot.dispose(),rt.dispose(),Mt.dispose(),Mt.removeEventListener("sessionstart",Oc),Mt.removeEventListener("sessionend",Nc),Ri.stop()};function Ht(D){D.preventDefault(),fo("WebGLRenderer: Context Lost."),Q=!0}function $t(){fo("WebGLRenderer: Context Restored."),Q=!1;const D=we.autoReset,W=Rt.enabled,it=Rt.autoUpdate,Z=Rt.needsUpdate,tt=Rt.type;ne(),we.autoReset=D,Rt.enabled=W,Rt.autoUpdate=it,Rt.needsUpdate=Z,Rt.type=tt}function yt(D){he("WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function Ae(D){const W=D.target;W.removeEventListener("dispose",Ae),Oe(W)}function Oe(D){oi(D),kt.remove(D)}function oi(D){const W=kt.get(D).programs;W!==void 0&&(W.forEach(function(it){rt.releaseProgram(it)}),D.isShaderMaterial&&rt.releaseShaderCache(D))}this.renderBufferDirect=function(D,W,it,Z,tt,Qt){W===null&&(W=Jt);const Pt=tt.isMesh&&tt.matrixWorld.determinantAffine()<0,bt=ku(D,W,it,Z,tt);Ct.setMaterial(Z,Pt);let _t=it.index,Nt=1;if(Z.wireframe===!0){if(_t=q.getWireframeAttribute(it),_t===void 0)return;Nt=2}const jt=it.drawRange,se=it.attributes.position;let Ft=jt.start*Nt,re=(jt.start+jt.count)*Nt;Qt!==null&&(Ft=Math.max(Ft,Qt.start*Nt),re=Math.min(re,(Qt.start+Qt.count)*Nt)),_t!==null?(Ft=Math.max(Ft,0),re=Math.min(re,_t.count)):se!=null&&(Ft=Math.max(Ft,0),re=Math.min(re,se.count));const Te=re-Ft;if(Te<0||Te===1/0)return;Bt.setup(tt,Z,bt,it,_t);let Me,Ee=ot;if(_t!==null&&(Me=B.get(_t),Ee=St,Ee.setIndex(Me)),tt.isMesh)Z.wireframe===!0?(Ct.setLineWidth(Z.wireframeLinewidth*Yt()),Ee.setMode(Y.LINES)):Ee.setMode(Y.TRIANGLES);else if(tt.isLine){let Ye=Z.linewidth;Ye===void 0&&(Ye=1),Ct.setLineWidth(Ye*Yt()),tt.isLineSegments?Ee.setMode(Y.LINES):tt.isLineLoop?Ee.setMode(Y.LINE_LOOP):Ee.setMode(Y.LINE_STRIP)}else tt.isPoints?Ee.setMode(Y.POINTS):tt.isSprite&&Ee.setMode(Y.TRIANGLES);if(tt.isBatchedMesh)if(Xt.get("WEBGL_multi_draw"))Ee.renderMultiDraw(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount);else{const Ye=tt._multiDrawStarts,Lt=tt._multiDrawCounts,Ze=tt._multiDrawCount,ue=_t?B.get(_t).bytesPerElement:1,bi=kt.get(Z).currentProgram.getUniforms();for(let We=0;We<Ze;We++)bi.setValue(Y,"_gl_DrawID",We),Ee.render(Ye[We]/ue,Lt[We])}else if(tt.isInstancedMesh)Ee.renderInstances(Ft,Te,tt.count);else if(it.isInstancedBufferGeometry){const Ye=it._maxInstanceCount!==void 0?it._maxInstanceCount:1/0,Lt=Math.min(it.instanceCount,Ye);Ee.renderInstances(Ft,Te,Lt)}else Ee.render(Ft,Te)};function Ic(D,W,it,Z){_!==null&&D.isNodeMaterial&&_.setObject(Z,D),dt===!0&&at.setState(D,it,!1),D.transparent===!0&&D.side===ye&&D.forceSinglePass===!1?(D.side=rn,D.needsUpdate=!0,bs(D,W,Z),D.side=Li,D.needsUpdate=!0,bs(D,W,Z),D.side=ye):bs(D,W,Z)}this.compile=function(D,W,it=null){it===null&&(it=D),_!==null&&_.renderStart(D,W,it),C=nt.get(it),C.init(W),S.push(C),it.traverseVisible(function(tt){tt.isLight&&tt.layers.test(W.layers)&&(C.pushLight(tt),tt.castShadow&&C.pushShadow(tt))}),D!==it&&D.traverseVisible(function(tt){tt.isLight&&tt.layers.test(W.layers)&&(C.pushLight(tt),tt.castShadow&&C.pushShadow(tt))}),C.setupLights(),_!==null&&_.updateLights(C.state.lightsArray),vt=this.localClippingEnabled,dt=at.init(this.clippingPlanes,vt),dt===!0&&at.setGlobalState(this.clippingPlanes,W),_!==null&&Rt.render(C.state.shadowsArray,it,W);const Z=new Set;return D.traverse(function(tt){if(!(tt.isMesh||tt.isPoints||tt.isLine||tt.isSprite))return;const Qt=tt.material;if(Qt)if(Array.isArray(Qt))for(let Pt=0;Pt<Qt.length;Pt++){const bt=Qt[Pt];Ic(bt,it,W,tt),Z.add(bt)}else Ic(Qt,it,W,tt),Z.add(Qt)}),C=S.pop(),_!==null&&_.renderEnd(),Z},this.compileAsync=function(D,W,it=null){const Z=this.compile(D,W,it);return new Promise(tt=>{function Qt(){if(Z.forEach(function(Pt){const _t=kt.get(Pt).currentProgram;(_t===void 0||_t.isReady())&&Z.delete(Pt)}),Z.size===0){tt(D);return}setTimeout(Qt,10)}Xt.get("KHR_parallel_shader_compile")!==null?Qt():setTimeout(Qt,10)})};let Bo=null;function Nu(D){Bo&&Bo(D)}function Oc(){Ri.stop()}function Nc(){Ri.start()}const Ri=new Au;Ri.setAnimationLoop(Nu),typeof self<"u"&&Ri.setContext(self),this.setAnimationLoop=function(D){Bo=D,Mt.setAnimationLoop(D),D===null?Ri.stop():Ri.start()},Mt.addEventListener("sessionstart",Oc),Mt.addEventListener("sessionend",Nc),this.render=function(D,W){if(W!==void 0&&W.isCamera!==!0){he("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(Q===!0)return;_!==null&&_.renderStart(D,W);const it=Mt.enabled===!0&&Mt.isPresenting===!0,Z=G!==null&&(P===null||it)&&G.begin(y,P);if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),Mt.enabled===!0&&Mt.isPresenting===!0&&(G===null||G.isCompositing()===!1)&&(Mt.cameraAutoUpdate===!0&&Mt.updateCamera(W),W=Mt.getCamera()),D.isScene===!0&&D.onBeforeRender(y,D,W,P),C=nt.get(D,S.length),C.init(W),C.state.textureUnits=ft.getTextureUnits(),S.push(C),mt.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?ut.setFromArrayCamera(W):$.setFromProjectionMatrix(mt,Ln,W.reversedDepth),vt=this.localClippingEnabled,dt=at.init(this.clippingPlanes,vt),v=Dt.get(D,m.length),v.init(),m.push(v),this.info.render.frame++,Mt.enabled===!0&&Mt.isPresenting===!0){const Pt=y.xr.getDepthSensingMesh();Pt!==null&&Do(Pt,W,-1/0,y.sortObjects)}Do(D,W,0,y.sortObjects),v.finish(),_!==null&&_.updateLights(C.state.lightsArray),y.sortObjects===!0&&v.sort(K,et),Kt=Mt.enabled===!1||Mt.isPresenting===!1||Mt.hasDepthSensing()===!1,Kt&&V.addToRenderList(v,D),this.info.autoReset===!0&&this.info.reset(),dt===!0&&at.beginShadows();const tt=C.state.shadowsArray;if(Rt.render(tt,D,W),dt===!0&&at.endShadows(),(Z&&G.hasRenderPass())===!1){const Pt=v.opaque,bt=v.transmissive;if(C.setupLights(),W.isArrayCamera){const _t=W.cameras;if(bt.length>0)for(let Nt=0,jt=_t.length;Nt<jt;Nt++){const se=_t[Nt];kc(Pt,bt,D,se)}Kt&&V.render(D);for(let Nt=0,jt=_t.length;Nt<jt;Nt++){const se=_t[Nt];Gc(v,D,se,se.viewport)}}else bt.length>0&&kc(Pt,bt,D,W),Kt&&V.render(D),Gc(v,D,W)}P!==null&&b===0&&(ft.updateMultisampleRenderTarget(P),ft.updateRenderTargetMipmap(P)),Z&&G.end(y),D.isScene===!0&&D.onAfterRender(y,D,W),Bt.resetDefaultState(),N=-1,H=null,S.pop(),S.length>0?(C=S[S.length-1],ft.setTextureUnits(C.state.textureUnits),dt===!0&&at.setGlobalState(y.clippingPlanes,C.state.camera)):C=null,m.pop(),m.length>0?v=m[m.length-1]:v=null,_!==null&&_.renderEnd()};function Do(D,W,it,Z){if(D.visible===!1)return;if(D.layers.test(W.layers)){if(D.isGroup)it=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(W);else if(D.isLight)C.pushLight(D),D.castShadow&&C.pushShadow(D);else if(D.isSprite){const Pt=W.isArrayCamera?ut:$;if(!D.frustumCulled||D.intersectsFrustum(Pt)){Z&&Ut.setFromMatrixPosition(D.matrixWorld).applyMatrix4(mt);const bt=gt.update(D),_t=D.material;_t.visible&&v.push(D,bt,_t,it,Ut.z,null,W)}}else if(D.isMesh||D.isLine||D.isPoints){const Pt=W.isArrayCamera?ut:$;if(!D.frustumCulled||D.intersectsFrustum(Pt)){const bt=gt.update(D),_t=D.material;if(Z&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),Ut.copy(D.boundingSphere.center)):(bt.boundingSphere===null&&bt.computeBoundingSphere(),Ut.copy(bt.boundingSphere.center)),Ut.applyMatrix4(D.matrixWorld).applyMatrix4(mt)),Array.isArray(_t)){const Nt=bt.groups;for(let jt=0,se=Nt.length;jt<se;jt++){const Ft=Nt[jt],re=_t[Ft.materialIndex];re&&re.visible&&v.push(D,bt,re,it,Ut.z,Ft,W)}}else _t.visible&&v.push(D,bt,_t,it,Ut.z,null,W)}}}const Qt=D.children;for(let Pt=0,bt=Qt.length;Pt<bt;Pt++)Do(Qt[Pt],W,it,Z)}function Gc(D,W,it,Z){const{opaque:tt,transmissive:Qt,transparent:Pt}=D;C.setupLightsView(it),dt===!0&&at.setGlobalState(y.clippingPlanes,it),Z&&Ct.viewport(X.copy(Z)),tt.length>0&&Er(tt,W,it),Qt.length>0&&Er(Qt,W,it),Pt.length>0&&Er(Pt,W,it),Ct.buffers.depth.setTest(!0),Ct.buffers.depth.setMask(!0),Ct.buffers.color.setMask(!0),Ct.setPolygonOffset(!1)}function kc(D,W,it,Z){if((it.isScene===!0?it.overrideMaterial:null)!==null)return;if(C.state.transmissionRenderTarget[Z.id]===void 0){const Ft=Xt.has("EXT_color_buffer_half_float")||Xt.has("EXT_color_buffer_float");C.state.transmissionRenderTarget[Z.id]=new Sn(1,1,{generateMipmaps:!0,type:Ft?Dn:pn,minFilter:Pn,samples:Math.max(4,ce.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:oe.workingColorSpace})}const Qt=C.state.transmissionRenderTarget[Z.id],Pt=Z.viewport||X;Qt.setSize(Pt.z*y.transmissionResolutionScale,Pt.w*y.transmissionResolutionScale);const bt=y.getRenderTarget(),_t=y.getActiveCubeFace(),Nt=y.getActiveMipmapLevel();y.setRenderTarget(Qt),y.getClearColor(j),z=y.getClearAlpha(),z<1&&y.setClearColor(16777215,.5),y.clear(),Kt&&V.render(it);const jt=y.toneMapping;y.toneMapping=ii;const se=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),C.setupLightsView(Z),dt===!0&&at.setGlobalState(y.clippingPlanes,Z),Er(D,it,Z),ft.updateMultisampleRenderTarget(Qt),ft.updateRenderTargetMipmap(Qt),Xt.has("WEBGL_multisampled_render_to_texture")===!1){let Ft=!1;for(let re=0,Te=W.length;re<Te;re++){const Me=W[re],{object:Ee,geometry:Ye,material:Lt,group:Ze}=Me;if(Lt.side===ye&&Ee.layers.test(Z.layers)){const ue=Lt.side;Lt.side=rn,Lt.needsUpdate=!0,Hc(Ee,it,Z,Ye,Lt,Ze),Lt.side=ue,Lt.needsUpdate=!0,Ft=!0}}Ft===!0&&(ft.updateMultisampleRenderTarget(Qt),ft.updateRenderTargetMipmap(Qt))}y.setRenderTarget(bt,_t,Nt),y.setClearColor(j,z),se!==void 0&&(Z.viewport=se),y.toneMapping=jt}function Er(D,W,it){const Z=W.isScene===!0?W.overrideMaterial:null;for(let tt=0,Qt=D.length;tt<Qt;tt++){const Pt=D[tt],{object:bt,geometry:_t,group:Nt}=Pt;let jt=Pt.material;jt.allowOverride===!0&&Z!==null&&(jt=Z),bt.layers.test(it.layers)&&Hc(bt,W,it,_t,jt,Nt)}}function Hc(D,W,it,Z,tt,Qt){_!==null&&tt.isNodeMaterial&&_.setObject(D,tt),D.onBeforeRender(y,W,it,Z,tt,Qt),D.modelViewMatrix.multiplyMatrices(it.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),tt.onBeforeRender(y,W,it,Z,D,Qt),tt.transparent===!0&&tt.side===ye&&tt.forceSinglePass===!1?(tt.side=rn,tt.needsUpdate=!0,y.renderBufferDirect(it,W,Z,tt,D,Qt),tt.side=Li,tt.needsUpdate=!0,y.renderBufferDirect(it,W,Z,tt,D,Qt),tt.side=ye):y.renderBufferDirect(it,W,Z,tt,D,Qt),D.onAfterRender(y,W,it,Z,tt,Qt)}function Vc(D){let W=0;for(const it of D)it.texture!==null&&W++;return W}function bs(D,W,it){W.isScene!==!0&&(W=Jt);const Z=kt.get(D),tt=C.state.lights,Qt=C.state.shadowsArray,Pt=tt.state.version,bt=rt.getParameters(D,tt.state,Qt,W,it,C.state.lightProbeGridArray),_t=rt.getProgramCacheKey(bt);let Nt=Z.programs;Z.environment=D.isMeshStandardMaterial||D.isMeshLambertMaterial||D.isMeshPhongMaterial?W.environment:null,Z.fog=W.fog;const jt=D.isMeshStandardMaterial||D.isMeshLambertMaterial&&!D.envMap||D.isMeshPhongMaterial&&!D.envMap;Z.envMap=U.get(D.envMap||Z.environment,jt),Z.envMapRotation=Z.environment!==null&&D.envMap===null?W.environmentRotation:D.envMapRotation,Nt===void 0&&(D.addEventListener("dispose",Ae),Nt=new Map,Z.programs=Nt,Z.programVariants=new Map);let se=Nt.get(_t);if(se!==void 0){if(Z.currentProgram===se&&Z.lightsStateVersion===Pt)return zc(D,bt),se}else bt.uniforms=rt.getUniforms(D),_!==null&&D.isNodeMaterial&&_.build(D,it,bt),D.onBeforeCompile(bt,y),se=rt.acquireProgram(bt,_t),Nt.set(_t,se),Z.uniforms=bt.uniforms;const Ft=Z.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(Ft.clippingPlanes=at.uniform),zc(D,bt),Z.needsLights=Vu(D),Z.lightsStateVersion=Pt,Z.needsLights&&(Ft.ambientLightColor.value=tt.state.ambient,Ft.lightProbe.value=tt.state.probe,Ft.sunLights.value=tt.state.sun,Ft.sunLightShadows.value=tt.state.sunShadow,Ft.directionalLights.value=tt.state.directional,Ft.directionalLightShadows.value=tt.state.directionalShadow,Ft.spotLights.value=tt.state.spot,Ft.spotLightShadows.value=tt.state.spotShadow,Ft.rectAreaLights.value=tt.state.rectArea,Ft.ltc_1.value=tt.state.rectAreaLTC1,Ft.ltc_2.value=tt.state.rectAreaLTC2,Ft.pointLights.value=tt.state.point,Ft.pointLightShadows.value=tt.state.pointShadow,Ft.hemisphereLights.value=tt.state.hemi,Ft.sunShadowMatrix.value=tt.state.sunShadowMatrix,Ft.sunShadowCascade.value=tt.state.sunShadowCascade,Ft.directionalShadowMatrix.value=tt.state.directionalShadowMatrix,Ft.spotLightMatrix.value=tt.state.spotLightMatrix,Ft.spotLightMap.value=tt.state.spotLightMap,Ft.pointShadowMatrix.value=tt.state.pointShadowMatrix),Z.numLightProbeGrids=Vc(C.state.lightProbeGridArray),Z.currentProgram=se,Z.uniformsList=null,se}function Gu(D,W,it,Z,tt){const Qt=kt.get(D),Pt=Qt.currentProgram.id+","+Z+","+tt;let bt=Qt.programVariants.get(Pt);return bt===void 0?(bt=bs(D,W,it),Qt.programVariants.set(Pt,bt)):(Qt.currentProgram=bt,Qt.uniformsList=null,Qt.outputColorSpace=Z,Qt.toneMapping=tt),bt}function Jc(D){if(D.uniformsList===null){const W=D.currentProgram.getUniforms();D.uniformsList=io.seqWithValue(W.seq,D.uniforms)}return D.uniformsList}function zc(D,W){const it=kt.get(D);it.outputColorSpace=W.outputColorSpace,it.batching=W.batching,it.batchingColor=W.batchingColor,it.instancing=W.instancing,it.instancingColor=W.instancingColor,it.instancingMorph=W.instancingMorph,it.skinning=W.skinning,it.morphTargets=W.morphTargets,it.morphNormals=W.morphNormals,it.morphColors=W.morphColors,it.morphTargetsCount=W.morphTargetsCount,it.numClippingPlanes=W.numClippingPlanes,it.numIntersection=W.numClipIntersection,it.vertexAlphas=W.vertexAlphas,it.vertexTangents=W.vertexTangents,it.toneMapping=W.toneMapping}function ku(D,W,it,Z,tt){W.isScene!==!0&&(W=Jt),ft.resetTextureUnits();const Qt=W.fog,Pt=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?W.environment:null,bt=P===null?y.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:oe.workingColorSpace,_t=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,Nt=U.get(Z.envMap||Pt,_t),jt=Z.vertexColors===!0&&!!it.attributes.color&&it.attributes.color.itemSize===4,se=!!it.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Ft=!!it.morphAttributes.position,re=!!it.morphAttributes.normal,Te=!!it.morphAttributes.color;let Me=ii;Z.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Me=y.toneMapping);const Ee=it.morphAttributes.position||it.morphAttributes.normal||it.morphAttributes.color,Ye=Ee!==void 0?Ee.length:0,Lt=kt.get(Z),Ze=C.state.lights;if(dt===!0&&(vt===!0||D!==H)){const Se=D===H&&Z.id===N;at.setState(Z,D,Se)}let ue=!1,bi=!1;Z.version===Lt.__version?Lt.needsLights&&Lt.lightsStateVersion!==Ze.state.version||tt.isBatchedMesh&&Lt.batching===!1||!tt.isBatchedMesh&&Lt.batching===!0||tt.isBatchedMesh&&Lt.batchingColor===!0&&tt._colorsTexture===null||tt.isBatchedMesh&&Lt.batchingColor===!1&&tt._colorsTexture!==null||tt.isInstancedMesh&&Lt.instancing===!1||!tt.isInstancedMesh&&Lt.instancing===!0||tt.isSkinnedMesh&&Lt.skinning===!1||!tt.isSkinnedMesh&&Lt.skinning===!0||tt.isInstancedMesh&&Lt.instancingColor===!0&&tt.instanceColor===null||tt.isInstancedMesh&&Lt.instancingColor===!1&&tt.instanceColor!==null||tt.isInstancedMesh&&Lt.instancingMorph===!0&&tt.morphTexture===null||tt.isInstancedMesh&&Lt.instancingMorph===!1&&tt.morphTexture!==null||Lt.envMap!==Nt||Z.fog===!0&&Lt.fog!==Qt||Lt.numClippingPlanes!==void 0&&(Lt.numClippingPlanes!==at.numPlanes||Lt.numIntersection!==at.numIntersection)||Lt.vertexAlphas!==jt||Lt.vertexTangents!==se||Lt.morphTargets!==Ft||Lt.morphNormals!==re||Lt.morphColors!==Te||Lt.morphTargetsCount!==Ye||Lt.numLightProbeGrids!==Vc(C.state.lightProbeGridArray)?ue=!0:(Lt.outputColorSpace!==bt||Lt.toneMapping!==Me)&&(bi=!0):(ue=!0,Lt.__version=Z.version);let We=Lt.currentProgram;(ue===!0||bi===!0)&&(We=bi===!0?Gu(Z,W,tt,bt,Me):bs(Z,W,tt),_&&Z.isNodeMaterial&&_.onUpdateProgram(Z,We,Lt));let wr=!1,ai=!1,Qi=!1;const le=We.getUniforms(),ke=Lt.uniforms;if(Ct.useProgram(We.program)&&(wr=!0,ai=!0,Qi=!0),Z.id!==N&&(N=Z.id,ai=!0),wr||H!==D){Ct.buffers.depth.getReversed()&&D.reversedDepth!==!0&&(D._reversedDepth=!0,D.updateProjectionMatrix()),le.setValue(Y,"projectionMatrix",D.projectionMatrix),le.setValue(Y,"viewMatrix",D.matrixWorldInverse);const Ne=le.map.cameraPosition;Ne!==void 0&&Ne.setValue(Y,Gt.setFromMatrixPosition(D.matrixWorld)),ce.logarithmicDepthBuffer&&le.setValue(Y,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&le.setValue(Y,"isOrthographic",D.isOrthographicCamera===!0),H!==D&&(H=D,ai=!0,Qi=!0)}if(Lt.needsLights&&(Ze.state.sunShadowMap.length>0&&le.setValue(Y,"sunShadowMap",Ze.state.sunShadowMap,ft),Ze.state.directionalShadowMap.length>0&&le.setValue(Y,"directionalShadowMap",Ze.state.directionalShadowMap,ft),Ze.state.spotShadowMap.length>0&&le.setValue(Y,"spotShadowMap",Ze.state.spotShadowMap,ft),Ze.state.pointShadowMap.length>0&&le.setValue(Y,"pointShadowMap",Ze.state.pointShadowMap,ft)),tt.isSkinnedMesh){le.setOptional(Y,tt,"bindMatrix"),le.setOptional(Y,tt,"bindMatrixInverse");const Se=tt.skeleton;Se&&(Se.boneTexture===null&&Se.computeBoneTexture(),le.setValue(Y,"boneTexture",Se.boneTexture,ft))}tt.isBatchedMesh&&(le.setOptional(Y,tt,"batchingTexture"),le.setValue(Y,"batchingTexture",tt._matricesTexture,ft),le.setOptional(Y,tt,"batchingIdTexture"),le.setValue(Y,"batchingIdTexture",tt._indirectTexture,ft),le.setOptional(Y,tt,"batchingColorTexture"),tt._colorsTexture!==null&&le.setValue(Y,"batchingColorTexture",tt._colorsTexture,ft));const bn=it.morphAttributes;if((bn.position!==void 0||bn.normal!==void 0||bn.color!==void 0)&&ct.update(tt,it,We),(ai||Lt.receiveShadow!==tt.receiveShadow)&&(Lt.receiveShadow=tt.receiveShadow,le.setValue(Y,"receiveShadow",tt.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&W.environment!==null&&(ke.envMapIntensity.value=W.environmentIntensity),ke.dfgLUT!==void 0&&(ke.dfgLUT.value=nE()),ai){if(le.setValue(Y,"toneMappingExposure",y.toneMappingExposure),Lt.needsLights&&Hu(ke,Qi),Qt&&Z.fog===!0&&wt.refreshFogUniforms(ke,Qt),wt.refreshMaterialUniforms(ke,Z,J,k,C.state.transmissionRenderTarget[D.id]),Lt.needsLights&&Lt.numLightProbeGrids>0){const Se=E;let Ne=0;for(const Xn of C.state.lightProbeGridArray)Xn.texture!==null&&(Se.textures[Ne]=Xn.texture,Se.min[Ne]=Xn.boundingBox.min,Se.max[Ne]=Xn.boundingBox.max,Se.resolution[Ne]=Xn.resolution,Ne++);for(const Xn in Se)Se[Xn].length=Ne;ke.probesSH.value=Se.textures,ke.probesMin.value=Se.min,ke.probesMax.value=Se.max,ke.probesResolution.value=Se.resolution}io.upload(Y,Jc(Lt),ke,ft)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(io.upload(Y,Jc(Lt),ke,ft),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&le.setValue(Y,"center",tt.center),le.setValue(Y,"modelViewMatrix",tt.modelViewMatrix),le.setValue(Y,"normalMatrix",tt.normalMatrix),le.setValue(Y,"modelMatrix",tt.matrixWorld),Z.uniformsGroups!==void 0){const Se=Z.uniformsGroups;for(let Ne=0,Xn=Se.length;Ne<Xn;Ne++){const Wc=Se[Ne];Ot.update(Wc,We),Ot.bind(Wc,We)}}return We}function Hu(D,W){D.ambientLightColor.needsUpdate=W,D.lightProbe.needsUpdate=W,D.sunLights.needsUpdate=W,D.sunLightShadows.needsUpdate=W,D.directionalLights.needsUpdate=W,D.directionalLightShadows.needsUpdate=W,D.pointLights.needsUpdate=W,D.pointLightShadows.needsUpdate=W,D.spotLights.needsUpdate=W,D.spotLightShadows.needsUpdate=W,D.rectAreaLights.needsUpdate=W,D.hemisphereLights.needsUpdate=W}function Vu(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(D,W,it){const Z=kt.get(D);Z.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),kt.get(D.texture).__webglTexture=W,kt.get(D.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:it,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,W){const it=kt.get(D);it.__webglFramebuffer=W,it.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(D,W=0,it=0){P=D,O=W,b=it;let Z=null,tt=!1,Qt=!1;if(D){const bt=kt.get(D);if(bt.__useDefaultFramebuffer!==void 0){Ct.bindFramebuffer(Y.FRAMEBUFFER,bt.__webglFramebuffer),X.copy(D.viewport),ht.copy(D.scissor),Et=D.scissorTest,Ct.viewport(X),Ct.scissor(ht),Ct.setScissorTest(Et),N=-1;return}else if(bt.__webglFramebuffer===void 0)ft.setupRenderTarget(D);else if(bt.__hasExternalTextures)ft.rebindTextures(D,kt.get(D.texture).__webglTexture,kt.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){const jt=D.depthTexture;if(bt.__boundDepthTexture!==jt){if(jt!==null&&kt.has(jt)&&(D.width!==jt.image.width||D.height!==jt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ft.setupDepthRenderbuffer(D)}}const _t=D.texture;(_t.isData3DTexture||_t.isDataArrayTexture||_t.isCompressedArrayTexture)&&(Qt=!0);const Nt=kt.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(Nt[W])?Z=Nt[W][it]:Z=Nt[W],tt=!0):D.samples>0&&ft.useMultisampledRTT(D)===!1?Z=kt.get(D).__webglMultisampledFramebuffer:Array.isArray(Nt)?Z=Nt[it]:Z=Nt,X.copy(D.viewport),ht.copy(D.scissor),Et=D.scissorTest}else X.copy(st).multiplyScalar(J).floor(),ht.copy(pt).multiplyScalar(J).floor(),Et=At;if(it!==0&&(Z=I),Ct.bindFramebuffer(Y.FRAMEBUFFER,Z)&&Ct.drawBuffers(D,Z),Ct.viewport(X),Ct.scissor(ht),Ct.setScissorTest(Et),tt){const bt=kt.get(D.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_CUBE_MAP_POSITIVE_X+W,bt.__webglTexture,it)}else if(Qt){const bt=W;for(let _t=0;_t<D.textures.length;_t++){const Nt=kt.get(D.textures[_t]);Y.framebufferTextureLayer(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0+_t,Nt.__webglTexture,it,bt)}}else if(D!==null&&it!==0){const bt=kt.get(D.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,bt.__webglTexture,it)}N=-1};function Yc(D){const W=kt.get(D);return(W.__readFormat!==D.format||W.__readType!==D.type)&&(W.__readFormat=D.format,W.__readType=D.type,W.__formatReadable=ce.textureFormatReadable(D.format),W.__typeReadable=ce.textureTypeReadable(D.type)),W}this.readRenderTargetPixels=function(D,W,it,Z,tt,Qt,Pt,bt=0){if(!(D&&D.isWebGLRenderTarget)){he("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _t=kt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Pt!==void 0&&(_t=_t[Pt],Array.isArray(_t)&&(_t=_t[0])),_t){Ct.bindFramebuffer(Y.FRAMEBUFFER,_t);try{const Nt=D.textures[bt],jt=Nt.format,se=Nt.type;D.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+bt);const Ft=Yc(Nt);if(Ft.__formatReadable===!1){he("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ft.__typeReadable===!1){he("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=D.width-Z&&it>=0&&it<=D.height-tt&&Y.readPixels(W,it,Z,tt,xt.convert(jt),xt.convert(se),Qt)}finally{const Nt=P!==null?kt.get(P).__webglFramebuffer:null;Ct.bindFramebuffer(Y.FRAMEBUFFER,Nt)}}},this.readRenderTargetPixelsAsync=async function(D,W,it,Z,tt,Qt,Pt,bt=0){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _t=kt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Pt!==void 0&&(_t=_t[Pt],Array.isArray(_t)&&(_t=_t[0])),_t)if(W>=0&&W<=D.width-Z&&it>=0&&it<=D.height-tt){Ct.bindFramebuffer(Y.FRAMEBUFFER,_t);const Nt=D.textures[bt],jt=Nt.format,se=Nt.type;D.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+bt);const Ft=Yc(Nt);if(Ft.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ft.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const re=Y.createBuffer();Y.bindBuffer(Y.PIXEL_PACK_BUFFER,re),Y.bufferData(Y.PIXEL_PACK_BUFFER,Qt.byteLength,Y.STREAM_READ),Y.readPixels(W,it,Z,tt,xt.convert(jt),xt.convert(se),0),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null);const Te=P!==null?kt.get(P).__webglFramebuffer:null;Ct.bindFramebuffer(Y.FRAMEBUFFER,Te);const Me=Y.fenceSync(Y.SYNC_GPU_COMMANDS_COMPLETE,0);return Y.flush(),await Qf(Y,Me,4),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,re),Y.getBufferSubData(Y.PIXEL_PACK_BUFFER,0,Qt),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null),Y.deleteBuffer(re),Y.deleteSync(Me),Qt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,W=null,it=0){const Z=Math.pow(2,-it),tt=Math.floor(D.image.width*Z),Qt=Math.floor(D.image.height*Z),Pt=W!==null?W.x:0,bt=W!==null?W.y:0;ft.setTexture2D(D,0),Y.copyTexSubImage2D(Y.TEXTURE_2D,it,0,0,Pt,bt,tt,Qt),Ct.unbindTexture()},this.copyTextureToTexture=function(D,W,it=null,Z=null,tt=0,Qt=0){let Pt,bt,_t,Nt,jt,se,Ft,re,Te;const Me=D.isCompressedTexture?D.mipmaps[Qt]:D.image;if(it!==null)Pt=it.max.x-it.min.x,bt=it.max.y-it.min.y,_t=it.isBox3?it.max.z-it.min.z:1,Nt=it.min.x,jt=it.min.y,se=it.isBox3?it.min.z:0;else{const le=Math.pow(2,-tt);Pt=Math.floor(Me.width*le),bt=Math.floor(Me.height*le),D.isDataArrayTexture?_t=Me.depth:D.isData3DTexture?_t=Math.floor(Me.depth*le):_t=1,Nt=0,jt=0,se=0}Z!==null?(Ft=Z.x,re=Z.y,Te=Z.z):(Ft=0,re=0,Te=0);const Ee=xt.convert(W.format),Ye=xt.convert(W.type);let Lt;W.isData3DTexture?(ft.setTexture3D(W,0),Lt=Y.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(ft.setTexture2DArray(W,0),Lt=Y.TEXTURE_2D_ARRAY):(ft.setTexture2D(W,0),Lt=Y.TEXTURE_2D),Ct.activeTexture(Y.TEXTURE0),Ct.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,W.flipY),Ct.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),Ct.pixelStorei(Y.UNPACK_ALIGNMENT,W.unpackAlignment);const Ze=Ct.getParameter(Y.UNPACK_ROW_LENGTH),ue=Ct.getParameter(Y.UNPACK_IMAGE_HEIGHT),bi=Ct.getParameter(Y.UNPACK_SKIP_PIXELS),We=Ct.getParameter(Y.UNPACK_SKIP_ROWS),wr=Ct.getParameter(Y.UNPACK_SKIP_IMAGES);Ct.pixelStorei(Y.UNPACK_ROW_LENGTH,Me.width),Ct.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,Me.height),Ct.pixelStorei(Y.UNPACK_SKIP_PIXELS,Nt),Ct.pixelStorei(Y.UNPACK_SKIP_ROWS,jt),Ct.pixelStorei(Y.UNPACK_SKIP_IMAGES,se);const ai=D.isDataArrayTexture||D.isData3DTexture,Qi=W.isDataArrayTexture||W.isData3DTexture;if(D.isDepthTexture){const le=kt.get(D),ke=kt.get(W),bn=kt.get(le.__renderTarget),Se=kt.get(ke.__renderTarget);Ct.bindFramebuffer(Y.READ_FRAMEBUFFER,bn.__webglFramebuffer),Ct.bindFramebuffer(Y.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let Ne=0;Ne<_t;Ne++)ai&&(Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,kt.get(D).__webglTexture,tt,se+Ne),Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,kt.get(W).__webglTexture,Qt,Te+Ne)),Y.blitFramebuffer(Nt,jt,Nt+Pt,jt+bt,Ft,re,Ft+Pt,re+bt,Y.DEPTH_BUFFER_BIT,Y.NEAREST);Ct.bindFramebuffer(Y.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else if(tt!==0||D.isRenderTargetTexture||kt.has(D)){const le=kt.get(D),ke=kt.get(W);Ct.bindFramebuffer(Y.READ_FRAMEBUFFER,R),Ct.bindFramebuffer(Y.DRAW_FRAMEBUFFER,T);for(let bn=0;bn<_t;bn++)ai?Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,le.__webglTexture,tt,se+bn):Y.framebufferTexture2D(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,le.__webglTexture,tt),Qi?Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,ke.__webglTexture,Qt,Te+bn):Y.framebufferTexture2D(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,ke.__webglTexture,Qt),tt!==0?Y.blitFramebuffer(Nt,jt,Nt+Pt,jt+bt,Ft,re,Ft+Pt,re+bt,Y.COLOR_BUFFER_BIT,Y.NEAREST):Qi?Y.copyTexSubImage3D(Lt,Qt,Ft,re,Te+bn,Nt,jt,Pt,bt):Y.copyTexSubImage2D(Lt,Qt,Ft,re,Nt,jt,Pt,bt);Ct.bindFramebuffer(Y.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else Qi?D.isDataTexture||D.isData3DTexture?Y.texSubImage3D(Lt,Qt,Ft,re,Te,Pt,bt,_t,Ee,Ye,Me.data):W.isCompressedArrayTexture?Y.compressedTexSubImage3D(Lt,Qt,Ft,re,Te,Pt,bt,_t,Ee,Me.data):Y.texSubImage3D(Lt,Qt,Ft,re,Te,Pt,bt,_t,Ee,Ye,Me):D.isDataTexture?Y.texSubImage2D(Y.TEXTURE_2D,Qt,Ft,re,Pt,bt,Ee,Ye,Me.data):D.isCompressedTexture?Y.compressedTexSubImage2D(Y.TEXTURE_2D,Qt,Ft,re,Me.width,Me.height,Ee,Me.data):Y.texSubImage2D(Y.TEXTURE_2D,Qt,Ft,re,Pt,bt,Ee,Ye,Me);Ct.pixelStorei(Y.UNPACK_ROW_LENGTH,Ze),Ct.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,ue),Ct.pixelStorei(Y.UNPACK_SKIP_PIXELS,bi),Ct.pixelStorei(Y.UNPACK_SKIP_ROWS,We),Ct.pixelStorei(Y.UNPACK_SKIP_IMAGES,wr),Qt===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&Y.generateMipmap(Lt),Ct.unbindTexture()},this.initRenderTarget=function(D){kt.get(D).__webglFramebuffer===void 0&&ft.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?ft.setTextureCube(D,0):D.isData3DTexture?ft.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?ft.setTexture2DArray(D,0):ft.setTexture2D(D,0),Ct.unbindTexture()},this.resetState=function(){O=0,b=0,P=null,Ct.reset(),Bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=oe._getUnpackColorSpace()}}function sE(i){const t=i.querySelector("span"),e=new Set,n=["KeyW","KeyS","KeyA","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"],s=new lt,r=new lt;let o;function a(){t.style.transform=`translate(${r.x*32}%,${r.y*32}%)`,i.classList.toggle("active",r.lengthSq()>0)}function c(){const f=(d,A)=>Number(e.has(d)||e.has(A));r.set(f("KeyD","ArrowRight")-f("KeyA","ArrowLeft"),f("KeyS","ArrowDown")-f("KeyW","ArrowUp")).add(s).clampLength(0,1),a()}function l(f){if(f.pointerId!==o)return;const d=i.getBoundingClientRect();s.set(f.clientX-d.left-d.width/2,f.clientY-d.top-d.height/2).divideScalar(d.width*.32),s.length()<.13&&s.set(0,0),s.clampLength(0,1),c()}function h(){o=void 0,s.set(0,0),c()}function u(){e.clear(),h()}return i.onpointerdown=f=>{o!==void 0||f.button!==0||(f.preventDefault(),o=f.pointerId,i.setPointerCapture(o),l(f))},i.onpointermove=l,i.onpointerup=i.onpointercancel=i.onlostpointercapture=f=>{o===f.pointerId&&h()},window.addEventListener("keydown",f=>{f.altKey||f.ctrlKey||f.metaKey||!n.includes(f.code)||i.closest(".quiet")||(f.preventDefault(),f.repeat||(e.add(f.code),c()))}),window.addEventListener("keyup",f=>{e.delete(f.code)&&c()}),window.addEventListener("blur",u),document.addEventListener("visibilitychange",u),{input:r,reset:u}}function xn(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new ve;c.morphTargetsRelative=a;let l=0;for(let h=0;h<i.length;++h){const u=i[h];let f=0,d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const A in u.attributes){if(!n.has(A))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+A+'" attribute exists among all geometries, or in none of them.'),null;r[A]===void 0&&(r[A]=[]),r[A].push(u.attributes[A]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const A in u.morphAttributes){if(!s.has(A))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[A].length!==i[0].morphAttributes[A].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+A+'" morph attribute.'),null;o[A]===void 0&&(o[A]=[]),o[A].push(u.morphAttributes[A]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let A;if(e)A=u.index.count;else if(u.attributes.position!==void 0)A=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,A,h),l+=A}}if(e){let h=0;const u=[];for(let f=0;f<i.length;++f){const d=i[f].index;for(let A=0;A<d.count;++A)u.push(d.getX(A)+h);h+=i[f].attributes.position.count}c.setIndex(u)}for(const h in r){const u=oh(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let w=0;w<o[h].length;++w)d.push(o[h][w][f]);const A=oh(d);if(!A)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(A)}}}return c}function oh(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){const h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const o=new t(r),a=new gn(o,e,n);let c=0;for(let l=0;l<i.length;++l){const h=i[l];if(h.isInterleavedBufferAttribute){const u=c/e;for(let f=0,d=h.count;f<d;f++)for(let A=0;A<e;A++){const w=h.getComponent(f,A);a.setComponent(f+u,A,w)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}let _n;function Bc(){if(_n)return _n;const i=512,t=1024,e=new Uint8Array(i*t*4);let n=58351;const s=()=>((n=Math.imul(1664525,n)+1013904223|0)>>>0)/4294967296,r=Float32Array.from({length:256*256},()=>s()-.5);function o(a,c){const l=Math.floor(a),h=Math.floor(c),u=a-l,f=c-h,d=u*u*(3-2*u),A=f*f*(3-2*f),w=(g,p)=>r[(g&255)+256*(p&255)];return(1-A)*((1-d)*w(l,h)+d*w(l+1,h))+A*((1-d)*w(l,h+1)+d*w(l+1,h+1))}for(let a=0;a<i*t;a++){const c=a%i/i,l=Math.floor(a/i)/t;let h=c+.049*o(6*c,4*l)+.009*o(24*c,12*l),u=0;for(const[A,w]of rE){const g=c-A,p=(l-w)*1.28,x=g*g+p*p;x>.014||(h+=g*2.8*Math.exp(-x*720),u+=.21*Math.exp(-x*13e3)+.07*Math.cos(Math.sqrt(x)*445)*Math.exp(-x*1550))}const f=.92+.12*o(21*h,l*2)+.115*o(80*h,l*6)+.105*o(185*h,l*13)+.06*(s()-.5)-u,d=a*4;e[d]=Math.min(255,255*f),e[d+1]=Math.min(255,255*(1.15*f-.14)),e[d+2]=Math.min(255,255*(1.26*f-.24)),e[d+3]=255}return _n=new Vi(e,i,t),_n.wrapS=_n.wrapT=co,_n.generateMipmaps=!0,_n.minFilter=Pn,_n.magFilter=Pe,_n.anisotropy=4,_n.needsUpdate=!0,_n}const rE=[[.18,.22],[.63,.76],[.84,.32],[.38,.57]],Cn=new L(.87,1.06,.14).normalize();function oE(i,t){const s=new Float32Array(131072),r=new L,o=new It(.51,.64,.81),a=new It(.24,.42,.8),c=new It(.29,.155,.084),l=new It(.15,.21,.067),h=new It,u=new It(1,.87,.63);for(let A=0;A<128;A++){const w=((A+.5)/128-.5)*Math.PI;for(let g=0;g<256;g++){const p=((g+.5)/256-.5)*2*Math.PI;r.set(Math.cos(p)*Math.cos(w),Math.sin(w),Math.sin(p)*Math.cos(w)),r.y>0?h.copy(o).lerp(a,r.y):h.copy(c).lerp(l,.5+.5*Math.cos(3*p));const x=Math.max(0,r.dot(t));h.add(u.setRGB(1,.87,.63).multiplyScalar(4.2*x**19+32*x**310)),h.add(u.setRGB(1,.87,.63).multiplyScalar(.51*Math.max(0,r.z*.84-r.y*.54)**5)),s.set([h.r,h.g,h.b,1],4*(A*256+g))}}const f=new Vi(s,256,128,Fn,vn);f.mapping=Zr,f.needsUpdate=!0,i.environment=f,i.environmentIntensity=.61;const d=new du("#ffeddf",.94);return d.position.set(-3,2,4),i.add(d),d}const ah=new Map;function Gi(i){const t=ah.get(i);if(t)return t;const e=256;let n=731;const s=()=>(n=1664525*n+1013904223>>>0,n/4294967296),r=new Float32Array(e*e);for(let h=4;h<=e;h*=2){const u=Float32Array.from({length:h*h},()=>s()-.5),f=(d,A)=>u[A%h*h+d%h];for(let d=0;d<r.length;d++){const A=d%e*h/e,w=Math.floor(d/e)*h/e,g=Math.floor(A),p=Math.floor(w),x=f(g,p)*(1-A+g)+f(g+1,p)*(A-g),M=f(g,p+1)*(1-A+g)+f(g+1,p+1)*(A-g);r[d]+=(x*(1-w+p)+M*(w-p))*Math.pow(16/h,.72)}}const o=new Uint8Array(e*e*4),a=(h,u)=>r[(u+e)%e*e+(h+e)%e],c=new L;for(let h=0;h<e*e;h++){const u=h%e,f=Math.floor(h/e),d=u*Math.PI/128,A=f*Math.PI/128,w=a(u,f)*.24;let g=a(u+1,f)-a(u-1,f),p=a(u,f+1)-a(u,f-1);i==="cloth"&&(g+=.36*Math.sin(39*d+Math.cos(39*A)),p+=.36*Math.sin(39*A+Math.cos(39*d))),i==="wood"&&(g+=.23*Math.sin(37*d+w*6+Math.sin(3*A)),p*=.22),i==="hair"&&(g+=.55*Math.sin(22*d+3*Math.sin(2*A)+w),p*=.48),c.set(-g,-p,1).normalize(),o.set([127.5*(c.x+1),127.5*(c.y+1),127.5*(c.z+1),255],4*h)}const l=new Vi(o,e,e);return l.wrapS=l.wrapT=ws,l.generateMipmaps=!0,l.minFilter=mf,l.magFilter=Pe,l.anisotropy=4,l.needsUpdate=!0,ah.set(i,l),l}function hr(i,t){const e=t==="bark",n=Gi("wood"),s=new vc({color:i,side:ye,metalness:0,ior:1.5,roughness:e?.58:.43,envMapIntensity:e?1.18:1.35,clearcoat:e?.14:.33,clearcoatRoughness:e?.48:.34,normalMap:n,normalScale:new lt(e?.39:.22,.18),clearcoatNormalMap:n,clearcoatNormalScale:new lt(.095,.05)});return s.customProgramCacheKey=()=>"cove-wood-"+t,s.onBeforeCompile=r=>{const o=e?"vec3(uv,0.)":"position";r.vertexShader=`varying vec3 fibrePoint;
`+r.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      fibrePoint=${o};`),r.uniforms.timberMap={value:Bc()};const a=e?`
      vec2 cut=vec2(q.x*2.,q.y*.93+.04*sin(q.x*6.283185));`:`
      float radius=length(q.xy-vec2(0.,.96));
      float growth=mix(q.y+.19*q.z,radius+.26*q.z,smoothstep(1.21,1.38,radius));
      vec2 cut=vec2(growth*.86,q.x*.38+.19*q.z);`;r.fragmentShader=`uniform sampler2D timberMap; varying vec3 fibrePoint;
`+r.fragmentShader.replace("#include <color_fragment>",`
        #include <color_fragment>
        vec3 q=fibrePoint;
        ${a}
        vec3 fibres=texture2D(timberMap,cut).rgb;
        float ring=texture2D(timberMap,cut*vec2(.38,.63)+.32).g;
        diffuseColor.rgb*=fibres*1.095*(.29+.78*ring);
      `).replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        roughnessFactor+=.51*(.91-fibres.g);
      `)},s}function Bu(i){const e=i?22:14,n=[],s=[],r=[];for(let a=0;a<=e;a++){const c=.5-.5*Math.cos(Math.PI*a/e),l=(4*c*(1-c))**.45*(.64+.52*c);for(let h=0;h<20;h++){const u=2*Math.PI*h/20,f=Math.cos(u),d=Math.sin(u),A=.5*f*l,w=i?-.29*Math.sin(Math.PI*c)+.11*c*c:-.13*Math.sin(Math.PI*c)+.085*c*c,g=(i?.093:.055)*l*(f*f-1),p=(i?.078:.135)*l*d;if(n.push(A,c,w+g+p),s.push(.5+A,c),a){const x=(a-1)*20+h,M=(a-1)*20+(h+1)%20;r.push(x,x+20,M,M,x+20,M+20)}}}const o=new ve;o.setAttribute("position",new Vt(n,3)),o.setAttribute("uv",new Vt(s,2)),o.setIndex(r),o.computeVertexNormals();for(let a=0;a<20;a++)o.attributes.normal.setXYZ(a,0,-1,0),o.attributes.normal.setXYZ(e*20+a,0,1,0);return o}function gi(i={}){const t=new ae({roughness:.79,...i});return t.onBeforeCompile=e=>{e.uniforms.velvetSun={value:Cn},e.fragmentShader=`uniform vec3 velvetSun;
`+e.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 lightDir=normalize(mat3(viewMatrix)*velvetSun);
      float incidence=dot(normal,lightDir);
      float grazing=clamp(1.-abs(dot(normal,normalize(vViewPosition))),0.,1.);
      float nap=grazing*grazing*(.34+.66*smoothstep(-.6,.68,incidence));
      vec3 fibreColor=sqrt(max(diffuseColor.rgb,vec3(0.)));
      float wrap=smoothstep(-.56,.54,incidence);
      float transmitted=pow(max(0.,dot(-lightDir,normalize(vViewPosition))),3.);
      outgoingLight+=fibreColor*(vec3(.48,.47,.28)*nap+.035+.055*wrap);
      outgoingLight+=vec3(1.,.87,.39)*fibreColor*transmitted*(.08+.34*grazing);
      outgoingLight+=diffuseColor.rgb*vec3(.49,.45,.24)*max(0.,-incidence);
      #include <opaque_fragment>`)},t}function Du(i){const t=new xe(1,36,28),e=t.attributes.position,n=[],s=[];for(let r=0;r<e.count;r++){const o=e.getX(r),a=e.getZ(r),c=(1+e.getY(r))*.5,l=1-Math.abs(a),h=Math.sin(c*Math.PI);if(i!==null){const u=i*2*Math.PI/5,f=u+o*(.78+.17*c)+.095*c*c,d=.105+.78*c**.69+.15*c**6+.11*h+.096*a-.1*o*o*h+.032*Math.cos(3*u)*h,A=.5-c+.065*o*o*c-.044*Math.sin(2*u)*c;e.setXYZ(r,Math.sin(f)*d,A,Math.cos(f)*d);const w=.72+.28*Math.max(0,a)+.06*c;n.push(w,w*(.48+.52*c),.12+.44*c)}else{const u=h*Math.exp(-o*o*82),f=.075*o*o-.16*h+.095*c*c+.034*u;e.setXYZ(r,o*(.42+.17*c)+.04*h,c,f+.155*a+.048*o*c);const d=.48+.65*c+.13*u;n.push(d,d+.06,.83*d)}s.push(o,c,l)}if(t.setAttribute("tissue",new Vt(s,3)),t.setAttribute("color",new Vt(n,3)),i!==null){const r=t.index;for(let o=0;o<r.count;o+=3){const a=r.getX(o);r.setX(o,r.getX(o+1)),r.setX(o+1,a)}}return t.computeVertexNormals(),t}const aE=()=>Du(null),cE=()=>xn(Array.from({length:5},(i,t)=>Du(t)));function ch(i){const t=new ae({vertexColors:!0,roughness:i?.54:.66});return t.customProgramCacheKey=()=>i?"silk-petal":"silk-leaf",t.onBeforeCompile=e=>{e.uniforms.botanicalSun={value:Cn},e.vertexShader=`attribute vec3 tissue; varying vec3 tissueUV;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 tissueUV=tissue;`),e.fragmentShader=`varying vec3 tissueUV; uniform vec3 botanicalSun;
`+e.fragmentShader.replace("#include <color_fragment>",`
        #include <color_fragment>
        float across=abs(tissueUV.x), lengthwise=tissueUV.y;
        float thin=smoothstep(.05,.95,tissueUV.z);
        float phase=${i?"across*6.+.28*sin(lengthwise*5.)":"(lengthwise-.21*across-.085*across*across)*7."};
        float detail=1.-smoothstep(.08,.48,fwidth(phase));
        float vein=1.-smoothstep(.01,.078+fwidth(phase),abs(fract(phase+.5)-.5));
        float rib=1.-smoothstep(.012,.065+fwidth(across),across);
        diffuseColor.rgb*=1.+detail*(.105*vein+.125*rib)*sin(3.14159*lengthwise);
      `).replace("#include <opaque_fragment>",`
        vec3 sunRay=normalize(mat3(viewMatrix)*botanicalSun);
        vec3 eyeRay=normalize(vViewPosition);
        float nl=dot(normal,sunRay);
        float edge=pow(1.-clamp(dot(normal,eyeRay),0.,1.),2.);
        float through=smoothstep(.02,1.,-nl)*(.27+.73*thin);
        float fuzz=edge*smoothstep(-.75,.75,nl);
        vec3 pigment=sqrt(max(diffuseColor.rgb,vec3(0.)));
        vec3 warmth=${i?"vec3(1.,.70,.20)":"vec3(.86,1.,.46)"};
        outgoingLight+=pigment*warmth*(.07+.12*thin+.46*through+.28*fuzz);
        outgoingLight+=vec3(1.,.91,.66)*(.093*edge+.09*thin*max(0.,nl));
        #include <opaque_fragment>`)},t}function lE(){const i=document.createElement("canvas"),t=i.width=i.height=512,e=i.getContext("2d");let n=843;function s(){return n=Math.imul(n,1664525)+1013904223>>>0,n/4294967296}e.fillStyle="#808080",e.fillRect(0,0,t,t),e.lineCap="round";for(let o=0;o<5400;o++){const a=t*s(),c=t*s(),l=.55*Math.sin(a*.039)+.44*Math.sin(c*.061)+s()-.5;for(let h=0;h<6;h++){const u=l+(s()-.5)*1.65,f=4+s()*12,d=f*Math.sin(u),A=f*Math.cos(u);e.lineWidth=.55+s()*1.25,e.strokeStyle=s()<.52?"rgba(24,24,24,.36)":"rgba(244,244,244,.38)";for(const w of a<17?[a,a+t]:a>t-17?[a,a-t]:[a])for(const g of c<17?[c,c+t]:c>t-17?[c,c-t]:[c])e.beginPath(),e.moveTo(w,g),e.quadraticCurveTo(w+d*.21,g-A*.61,w+d,g-A),e.stroke()}}const r=new Bs(i);return r.wrapS=r.wrapT=ws,r.anisotropy=4,r}const Mi=768,qa=new Uint8Array(Mi*Mi),Rs=new Vi(qa,Mi,Mi,Mo);Rs.magFilter=Pe;Rs.minFilter=Pn;Rs.generateMipmaps=!0;Rs.needsUpdate=!0;function An(i,t,e){const n=Mi/18,s=e*n,r=(i+9)*n-.5,o=(t+9)*n-.5;for(let a=Math.max(0,Math.ceil(o-s));a<=Math.min(Mi-1,o+s);a++)for(let c=Math.max(0,Math.ceil(r-s));c<=Math.min(Mi-1,r+s);c++){const l=Math.max(0,1-((c-r)**2+(a-o)**2)/(s*s)),h=a*Mi+c;qa[h]=Math.max(qa[h],Math.round(255*l*l))}}const gr=i=>-4.06+1.57*ee.smoothstep(i,1.38,4)-.53*ee.smoothstep(i,4,6.65);function Ci(i,t){return Math.max(Math.abs(t-gr(i))-.81,1.32-i,i-6.45)}const hE=`
float trailDistance(vec2 p){
  float z=-4.06+1.57*smoothstep(1.38,4.00,p.x)-.53*smoothstep(4.00,6.65,p.x);
  return max(abs(p.y-z)-.81,max(1.32-p.x,p.x-6.45));
}`,Dc=(i,t)=>i>1.6&&i<3.17&&t<-4.13&&t>-5.98,uE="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CWlL0+QgluTyaplxCWm65KEh6+T+and0CWnV9gIdneOxbXd092srCWIcEOSmbZlx92tGGycbmOSQbe9r92u1LFcZL+VxbZxj92sLPQEXwuVHbdZY92vfSzMUQOYWbd9L92vWWAERqObdbAs992ucY4QN/uaebLUs92vva9QJMudbbEYb92uZcQsGg+cWbCsJ92t3dEQC3ObQa9X292t3dJf+PuWKa7rk92uZcRn7w+NHa0vT92vva973K+IJa/XC92ucY/j0f+DQaiG092vWWHXyuN6eaiqn92vfS2Lw4dx1amSc92sLPcruJNtVahGU92u1LLTtudk/ameO92tGGyjtydg0aomL92srCSjtaNg0aomL92vV9rTtldg/ameO92u65MruPtlVahGU92tL02LwStp1amSc92v1wnXypNueaiqn92shtPj0LN3QaiG092sqp973sd4Ja/XC92tknBn7/t9Ha0vT92sRlJf++uCKa7rk92tnjkQCSeHQa9X292uJiwsG8eEWbCsJ92uJi9QJ7uJbbEYb92tnjoQNOOOebLUs92sRlAERLePdbAs992tknDMU7eIWbd9L92sqpwEXreJHbdZY92shtFcZmOJxbZxj92v1wicbseKQbe9r92tL02Ic7eKmbZlx92u65AIdPeOxbXd092vV9kYYP+L7b3d0hG4rCcMXn+Lyb5lxhG5GG8IWCePgb+9rhG61LEcVeePFb5xjhG4LPV0T5OOib9ZYhG7fSxARSuR3b99LhG7WWHAOr+RHbws9hG6cY5ILDOUSb7UshG7va4gIQOXZbkYbhG6ZcWkFfOWebisJhG53dEoC7+RibtX2hG53dEH/nOMnbrrkhG6ZcV/8VuLvbUvThG7va7X57OC6bfXChG6cY1H3eN+JbSG0hG7WWED1AN5fbSqnhG7fS4vzh9w8bWSchG4LPTzyJNshbRGUhG61LFjx/NkObWeOhG5GG+XwNdkFbYmLhG4rCeXw4tgFbYmLhG7V9ljxBtkObWeOhG665DzyldkhbRGUhG5L04vzfdo8bWSchG71wkD1pttfbSqnhG4htFH36dyJbSG0hG4qp7X5GN66bfXChG5knF/8E9/vbUvThG4RlEH/2N8nbrrkhG5njkoCH+BibtX2hG6Ji2kFrOCebisJhG6Ji4gIfOHZbkYbhG5njpILyOESb7Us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lxCDBQAAhAWYEAAAmBCCBQgA+gqYEAgAmBCEBQcAggWYEAcAmBD6CgAAhQWZEAAAmRCEBQkAhgWZEAkAmRCFBQgAhAWZEAgAmRCGBQAAhwWaEAAAmhCFBQoA+wqaEAoAmhCHBQkAhQWaEAkAmhD7CgAAiAWbEAAAmxCHBQsAiQWbEAsAmxCIBQoAhwWbEAoAmxCJBQAAigWcEAAAnBCIBQwA/AqcEAwAnBCKBQsAiAWcEAsAnBD8CgAAiwWdEAAAnRCKBQ0AjAWdEA0AnRCLBQwAigWdEAwAnRCMBQAAjQWeEAAAnhCLBQ4A/QqeEA4AnhCNBQ0AiwWeEA0AnhD9CgAAjgWfEAAAnxCNBQ8AjwWfEA8AnxCOBQ4AjQWfEA4AnxCPBQAAkAWgEAAAoBCOBRAA/gqgEBAAoBCQBQ8AjgWgEA8AoBD+CgAAkQWhEAAAoRCQBREAkgWhEBEAoRCRBRAAkAWhEBAAoRCSBQAAkwWiEAAAohCRBRIA/wqiEBIAohCTBREAkQWiEBEAohD/CgAAlAWjEAAAoxCTBRMAlQWjEBMAoxCUBRIAkwWjEBIAoxCVBQAAlgWkEAAApBCUBRQAAAukEBQApBCWBRMAlAWkEBMApBAACwAAlwWlEAAApRCWBRUAmAWlEBUApRCXBRQAlgWlEBQApRCYBQAAmQWmEAAAphCXBRYAAQumEBYAphCZBRUAlwWmEBUAphABCwAAmgWZBZoFpxCZBRcAmwWnEBcApxCaBRYAmQWbBZkFpxCbBQAAnAWoEAAAqBCaBRgAAguoEBgAqBCcBRcAmgWoEBcAqBACCwAAnQWpEAAAqRCcBRkAngWpEBkAqRCdBRgAnAWpEBgAqRCeBQAAnwWqEAAAqhCdBRoAAwuqEBoAqhCfBRkAnQWqEBkAqhADCwAAoAWrEAAAqxCfBRsAoQWrEBsAqxCgBRoAnwWrEBoAqxChBQAAogWsEAAArBCgBRwABAusEBwArBCiBRsAoAWsEBsArBAECwAAowWtEAAArRCiBR0ApAWtEB0ArRCjBRwAogWtEBwArRCkBQAApQWuEAAArhCjBR4ABQuuEB4ArhClBR0AowWuEB0ArhAFCwAApgWvEAAArxClBR8ApwWvEB8ArxCmBR4ApQWvEB4ArxCnBQAAqAWwEAAAsBCmBSAABguwECAAsBCoBR8ApgWwEB8AsBAGCwAAqQWxEAAAsRCoBSEAqgWxECEAsRCpBSAAqAWxECAAsRCqBQAAqwWyEAAAshCpBSIABwuyECIAshCrBSEAqQWyECEAshAHCwAArAWzEAAAsxCrBSMArQWzECMAsxCsBSIAqwWzECIAsxCtBQAArgW0EAAAtBCsBSQACAu0ECQAtBCuBSMArAW0ECMAtBAICwAArwW1EAAAtRCuBSUAsAW1ECUAtRCvBSQArgW1ECQAtRCwBQAAsQW2EAAAthCvBSYACQu2ECYAthCxBSUArwW2ECUAthAJCwAAsgW3EAAAtxCxBScAswW3ECcAtxCyBSYAsQW3ECYAtxCzBQAAtAW4EAAAuBCyBSgACgu4ECgAuBC0BScAsgW4ECcAuBAKCwAAegW5EAAAuRC0BQEACwu5EAEAuRB6BSgAtAW5ECgAuRALCwEA9wq6EAEAuhAMC/cKAgC1BfcKtQW6ELoQtQUqALoQKgANCwwLuhANCwwLDQspAAIAfQW7EAIAuxC1BX0FAwAOC30FDgu7ELsQDgsrALsQKwC2BbUFuxC2BbUFtgUqAAMA+Aq8EAMAvBAOC/gKBAC3BfgKtwW8ELwQtwUsALwQLAAPCw4LvBAPCw4LDwsrAAQAgAW9EAQAvRC3BYAFBQAQC4AFEAu9EL0QEAstAL0QLQC4BbcFvRC4BbcFuAUsAAUA+Qq+EAUAvhAQC/kKBgC5BfkKuQW+EL4QuQUuAL4QLgARCxALvhARCxALEQstAAYAgwW/EAYAvxC5BYMFBwASC4MFEgu/EL8QEgsvAL8QLwC6BbkFvxC6BbkFugUuAAcA+grAEAcAwBASC/oKCAC7BfoKuwXAEMAQuwUwAMAQMAATCxILwBATCxILEwsvAAgAhgXBEAgAwRC7BYYFCQAUC4YFFAvBEMEQFAsxAMEQMQC8BbsFwRC8BbsFvAUwAAkA+wrCEAkAwhAUC/sKCgC9BfsKvQXCEMIQvQUyAMIQMgAVCxQLwhAVCxQLFQsxAAoAiQXDEAoAwxC9BYkFCwAWC4kFFgvDEMMQFgszAMMQMwC+Bb0FwxC+Bb0FvgUyAAsA/ArEEAsAxBAWC/wKDAC/BfwKvwXEEMQQvwU0AMQQNAAXCxYLxBAXCxYLFwszAAwAjAXFEAwAxRC/BYwFDQAYC4wFGAvFEMUQGAs1AMUQNQDABb8FxRDABb8FwAU0AA0A/QrGEA0AxhAYC/0KDgDBBf0KwQXGEMYQwQU2AMYQNgAZCxgLxhAZCxgLGQs1AA4AjwXHEA4AxxDBBY8FDwAaC48FGgvHEMcQGgs3AMcQNwDCBcEFxxDCBcEFwgU2AA8A/grIEA8AyBAaC/4KEADDBf4KwwXIEMgQwwU4AMgQOAAbCxoLyBAbCxoLGws3ABAAkgXJEBAAyRDDBZIFEQAcC5IFHAvJEMkQHAs5AMkQOQDEBcMFyRDEBcMFxAU4ABEA/wrKEBEAyhAcC/8KEgDFBf8KxQXKEMoQxQU6AMoQOgAdCxwLyhAdCxwLHQs5ABIAlQXLEBIAyxDFBZUFEwAeC5UFHgvLEMsQHgs7AMsQOwDGBcUFyxDGBcUFxgU6ABMAAAvMEBMAzBAeCwALFADHBQALxwXMEMwQxwU8AMwQPAAfCx4LzBAfCx4LHws7ABQAmAXNEBQAzRDHBZgFFQAgC5gFIAvNEM0QIAs9AM0QPQDIBccFzRDIBccFyAU8ABUAAQvOEBUAzhAgCwELFgDJBQELyQXOEM4QyQU+AM4QPgAhCyALzhAhCyALIQs9ABYAmwXPEBYAzxDJBZsFFwAiC5sFIgvPEM8QIgs/AM8QPwDKBckFzxDKBckFygU+ABcAAgvQEBcA0BAiCwILGADLBQILywXQENAQywVAANAQQAAjCyIL0BAjCyILIws/ABgAngXREBgA0RDLBZ4FGQAkC54FJAvRENEQJAtBANEQQQDMBcsF0RDMBcsFzAVAABkAAwvSEBkA0hAkCwMLGgDNBQMLzQXSENIQzQVCANIQQgAlCyQL0hAlCyQLJQtBABoAoQXTEBoA0xDNBaEFGwAmC6EFJgvTENMQJgtDANMQQwDOBc0F0xDOBc0FzgVCABsABAvUEBsA1BAmCwQLHADPBQQLzwXUENQQzwVEANQQRAAnCyYL1BAnCyYLJwtDABwApAXVEBwA1RDPBaQFHQAoC6QFKAvVENUQKAtFANUQRQDQBc8F1RDQBc8F0AVEAB0ABQvWEB0A1hAoCwULHgDRBQUL0QXWENYQ0QVGANYQRgApCygL1hApCygLKQtFAB4ApwXXEB4A1xDRBacFHwAqC6cFKgvXENcQKgtHANcQRwDSBdEF1xDSBdEF0gVGAB8ABgvYEB8A2BAqCwYLIADTBQYL0wXYENgQ0wVIANgQSAArCyoL2BArCyoLKwtHACAAqgXZECAA2RDTBaoFIQAsC6oFLAvZENkQLAtJANkQSQDUBdMF2RDUBdMF1AVIACEABwvaECEA2hAsCwcLIgDVBQcL1QXaENoQ1QVKANoQSgAtCywL2hAtCywLLQtJACIArQXbECIA2xDVBa0FIwAuC60FLgvbENsQLgtLANsQSwDWBdUF2xDWBdUF1gVKACMACAvcECMA3BAuCwgLJADXBQgL1wXcENwQ1wVMANwQTAAvCy4L3BAvCy4LLwtLACQAsAXdECQA3RDXBbAFJQAwC7AFMAvdEN0QMAtNAN0QTQDYBdcF3RDYBdcF2AVMACUACQveECUA3hAwCwkLJgDZBQkL2QXeEN4Q2QVOAN4QTgAxCzAL3hAxCzALMQtNACYAswXfECYA3xDZBbMFJwAyC7MFMgvfEN8QMgtPAN8QTwDaBdkF3xDaBdkF2gVOACcACgvgECcA4BAyCwoLKADbBQoL2wXgEOAQ2wVQAOAQUAAzCzIL4BAzCzILMwtPACgACwvhECgA4RDbBQsLAQAMCwsLDAvhEOEQDAspAOEQKQA0C9sF4RA0C9sFNAtQACkADQviECkA4hA1Cw0LKgDcBQ0L3AXiEOIQ3AVSAOIQUgA2CzUL4hA2CzULNgtRACoAtgXjECoA4xDcBbYFKwA3C7YFNwvjEOMQNwtTAOMQUwDdBdwF4xDdBdwF3QVSACsADwvkECsA5BA3Cw8LLADeBQ8L3gXkEOQQ3gVUAOQQVAA4CzcL5BA4CzcLOAtTACwAuAXlECwA5RDeBbgFLQA5C7gFOQvlEOUQOQtVAOUQVQDfBd4F5RDfBd4F3wVUAC0AEQvmEC0A5hA5CxELLgDgBREL4AXmEOYQ4AVWAOYQVgA6CzkL5hA6CzkLOgtVAC4AugXnEC4A5xDgBboFLwA7C7oFOwvnEOcQOwtXAOcQVwDhBeAF5xDhBeAF4QVWAC8AEwvoEC8A6BA7CxMLMADiBRML4gXoEOgQ4gVYAOgQWAA8CzsL6BA8CzsLPAtXADAAvAXpEDAA6RDiBbwFMQA9C7wFPQvpEOkQPQtZAOkQWQDjBeIF6RDjBeIF4wVYADEAFQvqEDEA6hA9CxULMgDkBRUL5AXqEOoQ5AVaAOoQWgA+Cz0L6hA+Cz0LPgtZADIAvgXrEDIA6xDkBb4FMwA/C74FPwvrEOsQPwtbAOsQWwDlBeQF6xDlBeQF5QVaADMAFwvsEDMA7BA/CxcLNADmBRcL5gXsEOwQ5gVcAOwQXABACz8L7BBACz8LQAtbADQAwAXtEDQA7RDmBcAFNQBBC8AFQQvtEO0QQQtdAO0QXQDnBeYF7RDnBeYF5wVcADUAGQvuEDUA7hBBCxkLNgDoBRkL6AXuEO4Q6AVeAO4QXgBCC0EL7hBCC0ELQgtdADYAwgXvEDYA7xDoBcIFNwBDC8IFQwvvEO8QQwtfAO8QXwDpBegF7xDpBegF6QVeADcAGwvwEDcA8BBDCxsLOADqBRsL6gXwEPAQ6gVgAPAQYABEC0ML8BBEC0MLRAtfADgAxAXxEDgA8RDqBcQFOQBFC8QFRQvxEPEQRQthAPEQYQDrBeoF8RDrBeoF6wVgADkAHQvyEDkA8hBFCx0LOgDsBR0L7AXyEPIQ7AViAPIQYgBGC0UL8hBGC0ULRgthADoAxgXzEDoA8xDsBcYFOwBHC8YFRwvzEPMQRwtjAPMQYwDtBewF8xDtBewF7QViADsAHwv0EDsA9BBHCx8LPADuBR8L7gX0EPQQ7gVkAPQQZABIC0cL9BBIC0cLSAtjADwAyAX1EDwA9RDuBcgFPQBJC8gFSQv1EPUQSQtlAPUQZQDvBe4F9RDvBe4F7wVkAD0AIQv2ED0A9hBJCyELPgDwBSEL8AX2EPYQ8AVmAPYQZgBKC0kL9hBKC0kLSgtlAD4AygX3ED4A9xDwBcoFPwBLC8oFSwv3EPcQSwtnAPcQZwDxBfAF9xDxBfAF8QVmAD8AIwv4ED8A+BBLCyMLQADyBSML8gX4EPgQ8gVoAPgQaABMC0sL+BBMC0sLTAtnAEAAzAX5EEAA+RDyBcwFQQBNC8wFTQv5EPkQTQtpAPkQaQDzBfIF+RDzBfIF8wVoAEEAJQv6EEEA+hBNCyULQgD0BSUL9AX6EPoQ9AVqAPoQagBOC00L+hBOC00LTgtpAEIAzgX7EEIA+xD0Bc4FQwBPC84FTwv7EPsQTwtrAPsQawD1BfQF+xD1BfQF9QVqAEMAJwv8EEMA/BBPCycLRAD2BScL9gX8EPwQ9gVsAPwQbABQC08L/BBQC08LUAtrAEQA0AX9EEQA/RD2BdAFRQBRC9AFUQv9EP0QUQttAP0QbQD3BfYF/RD3BfYF9wVsAEUAKQv+EEUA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kwAcBhsGIxEcBhsGHAaSAGsAUAskEWsAJBF4C1ALbAAdBlALHQYkESQRHQaUACQRlAB5C3gLJBF5C3gLeQuTAGwA9wUlEWwAJREdBvcFbQB6C/cFegslESUReguVACURlQAeBh0GJREeBh0GHgaUAG0AUgsmEW0AJhF6C1ILbgAfBlILHwYmESYRHwaWACYRlgB7C3oLJhF7C3oLewuVAG4A+QUnEW4AJxEfBvkFbwB8C/kFfAsnEScRfAuXACcRlwAgBh8GJxEgBh8GIAaWAG8AVAsoEW8AKBF8C1QLcAAhBlQLIQYoESgRIQaYACgRmAB9C3wLKBF9C3wLfQuXAHAA+wUpEXAAKREhBvsFcQB+C/sFfgspESkRfguZACkRmQAiBiEGKREiBiEGIgaYAHEAVgsqEXEAKhF+C1YLcgAjBlYLIwYqESoRIwaaACoRmgB/C34LKhF/C34LfwuZAHIA/QUrEXIAKxEjBv0FcwCAC/0FgAsrESsRgAubACsRmwAkBiMGKxEkBiMGJAaaAHMAWAssEXMALBGAC1gLdAAlBlgLJQYsESwRJQacACwRnACBC4ALLBGBC4ALgQubAHQA/wUtEXQALRElBv8FdQCCC/8FggstES0RggudAC0RnQAmBiUGLREmBiUGJgacAHUAWgsuEXUALhGCC1oLdgAnBloLJwYuES4RJwaeAC4RngCDC4ILLhGDC4ILgwudAHYAAQYvEXYALxEnBgEGdwCECwEGhAsvES8RhAufAC8RnwAoBicGLxEoBicGKAaeAHcAXAswEXcAMBGEC1wLeAApBlwLKQYwETARKQagADARoACFC4QLMBGFC4QLhQufAHgAXQsxEXgAMREpBl0LUQBeC10LXgsxETERXgt5ADEReQCGCykGMRGGCykGhgugAHkAXwsyEXkAMhGHC18LegAqBl8LKgYyETIRKgaiADIRogCIC4cLMhGIC4cLiAuhAHoABAYzEXoAMxEqBgQGewCJCwQGiQszETMRiQujADMRowArBioGMxErBioGKwaiAHsAYQs0EXsANBGJC2ELfAAsBmELLAY0ETQRLAakADQRpACKC4kLNBGKC4kLigujAHwABgY1EXwANREsBgYGfQCLCwYGiws1ETURiwulADURpQAtBiwGNREtBiwGLQakAH0AYws2EX0ANhGLC2MLfgAuBmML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";function fE(i){const t=document.createElement("canvas");t.width=t.height=i;const e=t.getContext("2d");e.scale(i,i),e.fillStyle="#808080",e.fillRect(0,0,1,1),e.lineCap="round";function n(r,o,a){for(const[c,l]of[[2.5,"#656565"],[1.52,"#484848"],[1,a]])e.lineWidth=o*c,e.strokeStyle=l,e.stroke(r)}for(const r of[-1,1]){const o=a=>.5+r*a;for(let a=0;a<6;a++){const c=.066+.135*a+(r>0?.027:0),l=.44-.055*Math.cos(a*1.73)-.11*(a/5)**4,h=new Path2D;h.moveTo(.5,c),h.bezierCurveTo(o(.13),c+.085,o(l*.74),c+.049,o(l),c+.167);const u=new Path2D;u.moveTo(o(.158),c+.064),u.bezierCurveTo(o(.22),c+.145,o(.29),c+.17,o(l*.91),c+.188),n(u,.0027,"#999999"),n(h,.0076-55e-5*a,"#bcbcbc")}}const s=new Path2D;return s.moveTo(.5,0),s.lineTo(.5,1),n(s,.016,"#efefef"),e.getImageData(0,0,i,i).data}function dE(){const t=fE(768),e=new Uint8Array(768*768*4),n=e.slice(),s=e.slice(),r=new Float32Array(768*768);let o=581;const a=()=>((o=Math.imul(1664525,o)+1013904223|0)>>>0)/4294967296-.5,c=ee.smoothstep;for(let f=0;f<768*768;f++){const d=2*(f%768)/767-1,A=Math.floor(f/768)/767,w=Math.abs(d),g=c(A+.155*w**3+.045*Math.sin(6*d+A*3),.665,1.045),p=c(w,.84,1),x=(t[4*f]-128)/127,M=Math.sin(182*d+5*Math.sin(21*A+d*9))+Math.cos(310*d+17*A),E=a(),v=E*.045+.009*M+.018*Math.sin(40*A+8*d),C=.87+.11*c(A,0,.3)+.056*p+.54*x+v,m=[179+65*g,129+102*g,216-65*g];for(let S=0;S<3;S++)e[4*f+S]=Math.min(255,m[S]*C);e[4*f+3]=255,r[f]=x+.037*E+.013*M,s.set([0,165-43*x+22*E,0,255],f*4)}const l=new L;for(let f=0;f<768*768;f++){const d=f%768,A=r[d?f-1:f]-r[d<767?f+1:f],w=r[f>=768?f-768:f]-r[f<768*767?f+768:f];l.set(A,w,1.14).normalize(),n.set([127.5*(1+l.x),127.5*(1+l.y),127.5*(1+l.z),255],4*f)}function h(f){const d=new Vi(f,768,768);return d.generateMipmaps=!0,d.minFilter=Pn,d.magFilter=Pe,d.anisotropy=4,d.needsUpdate=!0,d}const u=h(e);return u.colorSpace=He,{map:u,normalMap:h(n),roughnessMap:h(s)}}function AE(){const i=new ae({...dE(),roughness:1,normalScale:new lt(.63,.63)});return i.onBeforeCompile=t=>{t.uniforms.leafSun={value:Cn},t.vertexShader=`attribute float sectionDepth; varying float thickness;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 thickness=sectionDepth;`),t.fragmentShader=`uniform vec3 leafSun; varying float thickness;
`+t.fragmentShader.replace("#include <opaque_fragment>",`
      float thin=1.-smoothstep(.05,.95,thickness);
      float incidence=dot(normal,mat3(viewMatrix)*leafSun);
      float edge=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.);
      vec3 scatter=sqrt(max(diffuseColor.rgb,vec3(0.)))*vec3(1.,.93,.71);
      outgoingLight+=scatter*(.055+.19*edge+.12*thin+max(0.,-incidence)*(.19+.36*thin));
      #include <opaque_fragment>`)},i}function pE(){const i=Uint8Array.from(atob(uE),l=>l.charCodeAt(0)),[t,e]=new Uint16Array(i.buffer,0,2),n=new Int16Array(i.buffer,4,t*6),s=[],r=[],o=[];for(let l=0;l<t;l++){const h=l*6;s.push(n[h]/3e4,n[h+1]/3e4,n[h+2]/3e4),r.push(.5+n[h+3]/6e4,n[h+4]/3e4),o.push(Math.abs(n[h+5])/3e4)}const a=new ve;a.setAttribute("position",new Vt(s,3)),a.setAttribute("uv",new Vt(r,2)),a.setAttribute("sectionDepth",new Vt(o,1)),a.setIndex(new gn(new Uint16Array(i.buffer,4+t*12,e*3),1)),a.computeVertexNormals();const c=new qt(a,AE());return c.name="Lavender leaf",c.position.set(-.27,5.39,.48),c.rotation.set(.146,.35,.123,"YXZ"),c.scale.set(2.58,2.95,3.07),c}function sa(i,t,e){const r=[],o=[],a=[],c=[];for(let h=0;h<=64;h++){const u=.5-.5*Math.cos(Math.PI*h/64),f=Math.pow(4*u*(1-u),.58)*(1.06-.18*u);for(let d=0;d<56;d++){const A=2*Math.PI*d/56,w=Math.cos(A),g=Math.sin(A),p=.5*w*f,x=Math.exp(-w*w*300),M=5.5*(u-.18*Math.abs(w)**1.33)+.046*w,E=Math.exp(-55*(M-Math.round(M))**2)*(1-w*w),v=f*(.051*g-.122*w*w+.012*g*x+.006*g*E),C=i*Math.sin(Math.PI*u)-t*u*u+v+e*p*u;r.push(p+.032*Math.sin(u*6.28),C,u),o.push(.5+.5*w,u);const m=Math.abs(w)**12,S=.58+.48*Math.sqrt(u)+.12*m+.13*x+.07*E;if(a.push(S+.08*m,S,S-.09*m),h){const G=h*56+d,y=h*56+(d+1)%56;c.push(G-56,y-56,G,y-56,y,G)}}}const l=new ve;for(const[h,u]of Object.entries({position:r,uv:o,color:a}))l.setAttribute(h,new Vt(u,h==="uv"?2:3));l.setIndex(c),l.computeVertexNormals();for(let h=0;h<56;h++)l.attributes.normal.setXYZ(h,0,0,-1),l.attributes.normal.setXYZ(3584+h,0,0,1);return l}function gE(){const i=new ae({roughness:.57,vertexColors:!0});return i.onBeforeCompile=t=>{t.uniforms.crownSun={value:Cn},t.vertexShader=`varying vec2 crownUV;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 crownUV=uv;`),t.fragmentShader=`uniform vec3 crownSun; varying vec2 crownUV;
`+t.fragmentShader.replace("#include <color_fragment>",`
        #include <color_fragment>
        float u=crownUV.x*2.-1., t=crownUV.y;
        float phase=5.5*(t-.18*pow(abs(u),1.33))+.046*u;
        float aa=max(.014,fwidth(phase));
        float vein=1.-smoothstep(.012,.045+aa,abs(fract(phase+.5)-.5));
        float groove=1.-smoothstep(.01,.05+aa,abs(fract(phase+.61)-.5));
        float rib=1.-smoothstep(.006,.025+fwidth(u),abs(u));
        float detail=(1.-smoothstep(.22,.74,aa))*sin(3.14159*t);
        float sheen=pow(abs(u),8.);
        diffuseColor.rgb*=1.+detail*((.26*vein-.44*groove)*(1.-u*u)+.34*rib);
        float crease=1.-smoothstep(.01,.045+fwidth(u),abs(u-.055));
        diffuseColor.rgb*=1.-.29*crease*detail;
        diffuseColor.rgb+=vec3(.105,.091,.04)*detail*rib;
      `).replace("#include <opaque_fragment>",`
        vec3 n=normalize(normal);
        float incident=dot(n,mat3(viewMatrix)*crownSun);
        float rim=pow(1.-clamp(dot(n,normalize(vViewPosition)),0.,1.),2.);
        float transmit=max(0.,-incident)*(.22+.44*sheen+.18*t);
        vec3 tint=sqrt(max(diffuseColor.rgb,vec3(0.)));
        outgoingLight+=tint*vec3(1.,.93,.57)*(.22*rim+.13*sheen+transmit*.53);
        outgoingLight+=vec3(.15,.12,.06)*smoothstep(.0,.8,incident)*rim;
        #include <opaque_fragment>`)},i}function mE(i){const t=gE(),n=[sa(.195,.37,.14),sa(.176,.28,-.17),sa(.22,.16,.095)].map(a=>{const c=new ze(a,t,24);return c.count=0,c.name="Treehouse canopy",i.add(c),c}),s=new me,r=["#a9d672","#73b882","#53ad8c","#c9df75","#c59ade","#a881ce","#e5b4d5","#69b9a2"];function o(a,c,l,h,u,f,d,A,w,g){const p=n[a];s.position.set(c,l,h),s.rotation.set(A,u,w,"YXZ"),s.scale.set(d,f,f),s.updateMatrix(),p.setMatrixAt(p.count,s.matrix),p.setColorAt(p.count++,new It(r[g]))}for(const a of[-1,1]){const c=a*1.87,l=4.18+.055*a;for(let h=0;h<7;h++){const u=a*(.31+h*.76),f=2.28+.22*Math.sin(3.6*h+a);o(0,c,l,-.19,u,f,1.94+.16*Math.cos(h),h>=5?-.31:h===0?-.105:.02,.08*a*Math.cos(h),h===0?a<0?5:4:[1,0,2,3,1,7,2][h])}for(let h=0;h<5;h++)o(1,c,l+.36,-.39,a*(.55+h*1.12),2.36,2.06,h===4?-.19:-.04,.105*a,[7,0,3,1,2][h])}o(0,-.26,4.78,.08,-.48,2.87,2.41,-.054,-.11,4),i.add(pE());for(let a=0;a<7;a++){const c=1.06+a*.69;o(1,0,4.71,-.24,c,3.05+.15*Math.cos(3*a),2.58,.015,.095*Math.sin(a),[1,0,7,3,0,1,2][a])}for(let a=0;a<8;a++){const c=.12+a*Math.PI/4;o(2,.09,5.02,-.48,c,2.6+.19*Math.cos(a*2),2.14,-.068,.08*Math.sin(c),[1,0,3,7,1,3,0,2][a])}}const Ns=new L;function En(i,t,e,n,s,r){const o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;Ns.copy(t),Ns[n]=0,Ns.normalize();const l=.5*o/(o+a),h=1-Ns.angleTo(i)/c;return Math.sign(Ns[e])===1?h*l:a/(o+a)+l+l*(1-h)}class sn extends en{constructor(t=1,e=1,n=1,s=2,r=.1){const o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const c=new L,l=new L,h=new L(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,A=u.length/6,w=new L,g=.5/o;for(let p=0,x=0;p<u.length;p+=3,x+=2)switch(c.fromArray(u,p),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),u[p+0]=h.x*Math.sign(c.x)+l.x*r,u[p+1]=h.y*Math.sign(c.y)+l.y*r,u[p+2]=h.z*Math.sign(c.z)+l.z*r,f[p+0]=l.x,f[p+1]=l.y,f[p+2]=l.z,Math.floor(p/A)){case 0:w.set(1,0,0),d[x+0]=En(w,l,"z","y",r,n),d[x+1]=1-En(w,l,"y","z",r,e);break;case 1:w.set(-1,0,0),d[x+0]=1-En(w,l,"z","y",r,n),d[x+1]=1-En(w,l,"y","z",r,e);break;case 2:w.set(0,1,0),d[x+0]=1-En(w,l,"x","z",r,t),d[x+1]=En(w,l,"z","x",r,n);break;case 3:w.set(0,-1,0),d[x+0]=1-En(w,l,"x","z",r,t),d[x+1]=1-En(w,l,"z","x",r,n);break;case 4:w.set(0,0,1),d[x+0]=1-En(w,l,"x","y",r,t),d[x+1]=1-En(w,l,"y","x",r,e);break;case 5:w.set(0,0,-1),d[x+0]=En(w,l,"x","y",r,t),d[x+1]=1-En(w,l,"y","x",r,e);break}}static fromJSON(t){return new sn(t.width,t.height,t.depth,t.segments,t.radius)}}function cs(i){const t=hr(i,"timber");return t.map=Bc(),t.color.multiplyScalar(1.085),t.roughnessMap=t.map,t.roughness=.53,t.clearcoat=.22,t.onBeforeCompile=()=>{},t.customProgramCacheKey=()=>"treehouse-cedar",t}function EE(i,t){const{position:e,uv:n}=i.attributes,s=Math.abs(Math.sin(t*34.49))*.81,r=Math.abs(Math.sin(t*16.33))*.62,o=.89+.19*Math.sin(t*74.1);i.computeBoundingBox();const a=i.boundingBox.getSize(new L),c=a.y>Math.max(a.x,a.z);for(let l=0;l<e.count;l++){const h=e.getX(l),u=e.getY(l),f=e.getZ(l);let d=h+f*.53,A=u;i instanceof Nn?(d=n.getY(l)*.29,A=n.getX(l)*a.length()):i instanceof nn&&c?d=n.getX(l)*a.x*Math.PI:c||(d=u+f*.69,A=h,a.z>a.x&&(d=u+.69*h,A=f)),n.setXY(l,s+d*o,r+A*.36)}}const{sin:so,cos:ro,PI:Un}=Math,Rc=new L(3.1,.574,-6.81),Ru=-.36,xi=2.08,mi=16,bu=1.16+.8*Un,wE=Rc.y+xi,ME=i=>i.applyAxisAngle(new L(0,1,0),Ru).add(Rc);function Za(i,t=0){const e=bu*i/mi,n=Math.max(0,(e-1.16)/.8);return new L(Math.min(.34+e,1.5)+(.8+t)*so(n),xi*i/mi,1.13+(.8+t)*ro(n))}const xE=wE;function vE(){return[new L(-.24,0,2.14),new L(-.04,0,1.9),...Array.from({length:mi+1},(i,t)=>Za(t)),new L(1.18,xi,.4),new L(.82,xi,.7),new L(.43,xi,.94),new L(.02,xi,1)].map(ME)}function CE(i){const t=new hn;t.position.copy(Rc),t.rotation.y=Ru,t.updateMatrix(),i.add(t);const e=cs("#cc8650"),n=cs("#ffcd88"),s=cs("#eca967"),r=cs("#844427"),o=cs("#81ab68"),a=new ae({color:"#fff2ac",emissive:"#ffb658",emissiveIntensity:1.36}),c=new Map;let l=0;function h(M,E,v=new L,C=0){M instanceof vc&&EE(E,++l);const m=E.index?E.toNonIndexed():E;m.rotateY(C).translate(v.x,v.y,v.z),c.has(M)||c.set(M,[]),c.get(M).push(m)}function u(M,E,v,C,m=v){h(M,new nn(m,v,C,32),E.clone().add(new L(0,C/2,0)))}function f(M,E,v){h(M,new Nn(new qe(E),E.length*3,v,10,!1))}function d(M,E,v){h(M,new xe(v,14,10),E)}for(let M=0;M<4;M++)h(M%2?n:s,new sn(.216,.13,1.18,4,.025),new L(.23-M*.216,-.065,1.8));for(let M=1;M<=mi;M++){const E=Za(M-.5);E.y=xi*M/mi-.075;const v=Math.max(0,(bu*(M-.5)/mi-1.16)/.8),C=new sn(.256,.15,.88,3,.028),m=C.attributes.position;if(v>0)for(let S=0;S<m.count;S++)m.setX(S,m.getX(S)*(1+m.getZ(S)/.8));C.computeVertexNormals(),h(M%3===1?n:s,C,E,v),(M===3||M===8||M===13)&&u(e,new L(E.x,-.53,E.z),.125,E.y+.45,.085)}for(const M of[-1,1]){const E=Array.from({length:mi+1},(v,C)=>Za(C,M*.38));f(r,E.map(v=>v.clone().add(new L(0,-.135,0))),.084),f(s,E.map(v=>v.clone().add(new L(0,.59,0))),.045),E.forEach((v,C)=>{C%2||(u(e,v.clone().add(new L(0,-.08,0)),.044,.67,.032),(!C||C===mi)&&d(n,v.clone().add(new L(0,.61,0)),.072))})}const A=(M,E,v)=>new L(M,xi+E,v);u(r,A(0,-.21,0),1.32,.11,1.5),u(s,A(0,-.12,0),1.52,.12),u(n,A(0,-.06,0),1.535,.04);const w=(M,E=0)=>A(1.448*so(M),E,1.448*ro(M)),g=Array.from({length:21},(M,E)=>w(1.05-E*.282,.59));f(n,g,.044);const p=cs("#ffe0a7");for(let M=0;M<20;M++){const E=1.05-(M+.5)*.282;h(p,new nn(1.434,1.434,.41,8,1,!0,E-.14,.28),A(0,.211,0));const v=w(E,-.11);M%3===0&&f(e,[v,w(E,-.28).multiply(new L(.83,1,.83)),A(.32*Math.sin(E),-.67,.32*Math.cos(E))],.046)}g.forEach((M,E)=>{if(u(n,M.clone().add(new L(0,-.59,0)),.048,.59,.032),E%2===1)for(const v of[-1,1]){const C=new xe(1,14,10).scale(.078,.144,.036).rotateZ(v*.66),m=1.05-E*.282;h(o,C,w(m+v*.066,.23),m)}});const x=(M,E,v)=>A(-.23+v*so(M),E,-.39+v*ro(M));u(e,x(0,0,0),.924,1.53,.924);for(let M=0;M<38;M++){const E=M*2*Un/38;h(Math.sin(M*14.79)>.47?e:s,new sn(.153,1.5,.05,2,.012),x(E,.75,.92),E)}u(r,x(0,1.42,0),1.03,.12,1.12),u(e,x(0,1.54,0),1.16,.62,.23);for(const M of[.55,-.57,1.72,-1.72,Un]){const E=M===.55,v=E||M===Un,C=E?1.115:M===-.57?.84:1,m=v?.29-.29/C:.29,S=(G,y,Q)=>x(M,.29+(y-.29)*C,Q).add(new L(G*ro(M),0,-G*so(M)));for(const[G,y,Q]of[[r,.95,.335],[n,.981,.299],[v?o:a,1,.25]])h(G,new en(2*Q*C,(.99-m)*C,.049),S(0,(.99+m)/2,y),M),h(G,new nn(Q*C,Q*C,.049,24,1,!1,Un/2,Un).rotateX(Un/2),S(0,.99,y),M);if(h(n,new sn(.74,.063,.18,2,.02),S(0,m,1),M),E){for(const G of[-.165,-.055,.055,.165])h(r,new en(.009,.71,.009),S(G,.32,1.025),M);for(const[G,y,Q]of[[r,.198,1.034],[n,.178,1.048],[a,.15,1.062]])h(G,new en(2*y,.206,.022),S(0,.862,Q),M),h(G,new nn(y,y,.022,24,1,!1,Un/2,Un).rotateX(Un/2),S(0,.965,Q),M);h(e,new en(.024,.38,.018),S(0,.93,1.08),M),h(e,new en(.31,.024,.018),S(0,.965,1.08),M),h(r,new sn(.085,.152,.025,3,.012),S(.19,.625,1.047),M),d(new ae({color:"#ffbf50",metalness:.42,roughness:.24}),S(.19,.625,1.095),.052)}else v?(d(s,S(.18,.49,1.055),.045),h(a,new nn(.139,.139,.04,30).rotateX(Un/2),S(0,.93,1.044),M)):(h(e,new en(.044,.95*C,.042),S(0,.765,1.035),M),h(e,new en(.52*C,.044,.042),S(0,.82,1.035),M))}for(const[M,E]of c)t.add(new qt(xn(E),M)),E.forEach(v=>v.dispose());return t}const ur=Math.PI,ti=2*ur;function pe(i){const t=new qe(i.map(([l,h,u])=>new L(l,h,u))),e=(i.length-1)*8,n=22,s=t.computeFrenetFrames(e,!1),r=new on(1,1,n,e),{position:o,uv:a}=r.attributes,c=[];for(let l=0;l<=e;l++){const h=l/e,u=t.getUtoTmapping(h,0)*(i.length-1),f=Math.min(Math.floor(u),i.length-2),d=ee.lerp(i[f][3],i[f+1][3],u-f),A=t.getPointAt(h);for(let w=0;w<=n;w++){const g=-ti*w/n,p=Math.sin(5*g+5*h+Math.sin(h*7)),x=d*(1+.094*p+.032*Math.sin(9*g-4*h)),M=A.clone().addScaledVector(s.normals[l],Math.cos(g)*x).addScaledVector(s.binormals[l],Math.sin(g)*x);o.setXYZ(l*(n+1)+w,M.x,M.y,M.z),a.setXY(l*(n+1)+w,w/n,h*t.getLength());const E=(.78+.22*p)*(.77+.23*ee.smoothstep(M.y,0,.35));c.push(E,E*.96,E*.89)}}return r.setAttribute("color",new Vt(c,3)),r.computeVertexNormals(),r}function ra(i,t){const e=new on(1,1,24,32),{position:n,uv:s}=e.attributes,r=[];for(let o=0;o<n.count;o++){const a=s.getX(o)*2-1,c=1-s.getY(o),l=Math.sin(ur*c)**.61*(1.08-.23*c),h=.5*a*l,u=Math.exp(-a*a*190),f=Math.cos(37*(c-.16*Math.abs(a)**.78)),d=.26*Math.sin(ur*c)-i*c*c+l*(.025*u+.012*f-.147*a*a)+t*c*h;n.setXYZ(o,h+.052*Math.sin(c*ti),d,c);const A=Math.abs(a)**14,w=.65+.39*c+.14*A+.24*u+.07*f;r.push(w+.17*A,w,w-.095*A)}return e.setAttribute("color",new Vt(r,3)),e.computeVertexNormals(),e}function SE(){const i=document.createElement("canvas");i.width=384,i.height=512;const t=i.getContext("2d");t.fillStyle="#faf9ee",t.fillRect(0,0,384,512),t.lineCap="round";for(const n of[!0,!1]){t.strokeStyle=n?"#918676":"#fffed5";for(let s=0;s<7;s++)for(const r of[-1,1]){const o=30+s*62+(r===1?0:9)+(n?3:0);t.lineWidth=n?5:4,t.beginPath(),t.moveTo(192,o),t.bezierCurveTo(192+r*57,o+38,192+r*115,o+28,192+r*178,o+85),t.stroke()}t.lineWidth=n?11:8,t.beginPath(),t.moveTo(n?195:192,0),t.lineTo(n?195:192,510),t.stroke()}const e=new Bs(i);return e.colorSpace=He,e.anisotropy=4,e}function BE(i,t){const e=hr("#bd814e","bark");e.vertexColors=!0;const n=new ae({color:"#87a948",roughness:.66}),s=SE(),r=new ae({map:s,vertexColors:!0,roughness:.44,side:ye,bumpMap:s,bumpScale:.013});r.onBeforeCompile=v=>{v.uniforms.sunDirection={value:Cn},v.fragmentShader=`uniform vec3 sunDirection;
`+v.fragmentShader.replace("#include <opaque_fragment>",`
      float rim=pow(1.-abs(dot(normal,normalize(vViewPosition))),2.);
      float glow=max(0.,dot(-normal,mat3(viewMatrix)*sunDirection));
      outgoingLight+=diffuseColor.rgb*(.12+.64*glow+.19*rim)*vec3(1.,.94,.65);
      outgoingLight+=vec3(.62,.48,.24)*rim*smoothstep(-.24,.68,dot(normal,mat3(viewMatrix)*sunDirection));
      if(studio){
        float base=smoothstep(.56,1.,vMapUv.y);
        float edge=smoothstep(.39,.50,abs(vMapUv.x-.5));
        outgoingLight*=vec3(.93,.995,.97)*(1.-.39*base);
        outgoingLight+=diffuseColor.rgb*edge*vec3(.39,.30,.09)*(.36+glow);
      }
      #include <opaque_fragment>`)};const a=[ra(.43,.18),ra(.22,-.25),ra(.06,.12)].map(v=>new ze(v,r,256));for(const v of a)v.count=0,i.add(v);const c=new me;function l(v,C,m,S,G,y,Q,_,I,R){const T=a[R];v.scale.x>3&&m>1.29&&(Q*=1.37,_*=1.36),c.position.set(C,m,S),c.rotation.set(y,G,0,"YXZ"),c.scale.set(_,Q,Q),c.updateMatrix(),T.setMatrixAt(T.count,new ie().multiplyMatrices(v.matrix,c.matrix)),T.setColorAt(T.count++,new It(I))}const h=new ae({color:10179876,metalness:.32,roughness:.42}),u=new ae({color:16755235,emissive:16749589,emissiveIntensity:1.22,vertexColors:!0}),f=[[0,-.096],[.014,-.078],[.042,-.044],[.059,-.002],[.056,.023],[.04,.044],[.015,.056],[0,.059]],d=new Ar(f.map(([v,C])=>new lt(v,C)),36),A=[];for(let v=0;v<d.attributes.position.count;v++){const C=d.attributes.position.getY(v);A.push(1,.55+.45*Math.cos(C*24),.32)}d.setAttribute("color",new Vt(A,3));const w=Array.from({length:6},(v,C)=>{const m=C*ti/6,S=new qe(f.map(([G,y])=>new L(G*Math.sin(m),y,G*Math.cos(m))));return new Nn(S,16,.0036,5,!1)}),g=xn([...w,new nn(.007,.007,.16,8).translate(0,.14,0),new nn(.011,.038,.025,12).translate(0,.058,0),new xe(.009,10,6).translate(0,-.095,0)]);function p(v,C){const m=new hn;m.name="seed-lantern",m.add(new qt(d,u),new qt(g,h)),m.position.set(C*.6,(C>0?.99:.81)-.21,.085),v.add(m)}function x(v,C,m,S,G){const y=new hn;y.position.set(v,t(v,C)-.035,C),y.rotation.y=S,y.scale.set(m,m*(v>0?1.12:1.05),m),y.updateMatrix(),i.add(y);const Q=[pe([[0,-.13,0,.255],[-.09,.23,.02,.164],[.052,.56,0,.139],[.025,.87,-.04,.106],[-.09,1.12,0,.087],[.04,1.42,0,.031]]),pe([[.018,.46,.015,.11],[-.24,.69,.062,.091],[-.44,.94,.04,.062],[-.37,1.14,.015,.049],[-.12,1.31,0,.027]]),pe([[.01,.62,0,.117],[.28,.84,.04,.093],[.46,.93,.09,.071],[.56,1.12,.08,.046],[.31,1.26,.03,.022]]),pe([[-.068,.16,.055,.077],[-.16,.38,.1,.057],[-.019,.62,.132,.041],[.09,.72,.122,.042],[.255,.82,.091,.012]])];for(const T of[-1,1]){const O=T>0?.99:.81,b=[[T*.36,O+.04,.05,.052],[T*.6,O,.085,.044]];for(let P=0;P<=16;P++){const N=P*.46,H=.238-.013*P;b.push([T*(.66+H*Math.sin(N)),O+.214-H*Math.cos(N),.085+.027*Math.sin(N),.043-.00175*P])}Q.push(pe(b)),m>1.6&&(C<-5||T*v<0)&&p(y,T);for(let P=0;P<5;P++){const[N,H,X]=b[P+3];l(y,N,H,X,T*(1.1+P*.25),-.04-P*.25,.225,.122,P%2?"#cee37b":"#99c970",2)}}for(let T=0;T<6;T++){const O=T*2.4,b=Math.sin(O),P=Math.cos(O);Q.push(pe([[0,.27,0,.096],[b*.19,.088,P*.19,.075],[b*.32,.032,P*.32,.043],[b*.46,-.075,P*.46,.014]]))}y.add(new qt(xn(Q),e)),Q.forEach(T=>T.dispose());const _=[[-.22,.01,.15,.017],[-.155,.24,.164,.016],[-.033,.5,.156,.015],[.15,.692,.137,.011],[.31,.845,.107,.005]];y.add(new qt(pe(_),n));const I=new qe(_.map(([T,O,b])=>new L(T,O,b)));for(let T=0;T<15;T++){const O=I.getPointAt(.07+T*.061);l(y,O.x,O.y,O.z,T%2?1.42:-1.1,-.74,.082+T%3*.014,.054,T%2?"#a3ca61":"#c1dc72",2)}const R=["#a5ce75","#80c4a0","#dbdf87","#a6d88d","#84cbb5"];for(let T=0;T<10;T++){const O=ti*T/10+.23;l(y,0,1.32,0,O,.035*Math.cos(T),.76+.108*Math.sin(T*4.2),.62,R[T%5],0)}for(let T=0;T<8;T++){const O=ti*T/8-.11;l(y,0,1.4,0,O,-.19+.085*Math.cos(T),.68+.104*Math.sin(T*2),.54,R[(T+3)%5],1)}for(let T=0;T<5;T++)l(y,0,1.44,0,ti*T/5,-.49,.48,.43,T%2?"#cfe48a":"#acdca4",2)}function M(){const v=new hn;v.position.set(-7.56,t(-7.56,-.85)-.05,-.85),v.rotation.y=.57,v.updateMatrix(),i.add(v);const C=[pe([[0,-.25,0,.52],[-.15,.5,.05,.37],[.04,1.21,-.03,.31],[-.15,1.94,-.07,.275],[.08,2.65,-.15,.236],[.54,3.18,-.32,.2],[1.14,3.55,-.35,.17],[1.46,4.15,-.39,.117],[1.35,4.62,-.4,.04]]),pe([[-.03,.24,.21,.185],[.13,.8,.13,.154],[-.09,1.45,.217,.127],[-.21,1.99,.109,.096],[.16,2.69,.023,.082],[.5,3.06,-.21,.035]]),pe([[-.14,1.88,-.08,.214],[-.62,2.5,-.26,.186],[-.61,3.14,-.26,.145],[-.04,3.73,-.32,.113],[.08,4.18,-.15,.043]]),pe([[.12,2.64,-.19,.19],[.32,3.31,-.09,.156],[.23,3.7,.04,.128],[.69,4.23,-.09,.08],[1.08,4.46,-.33,.028]]),pe([[.91,3.43,-.42,.14],[1.58,3.61,-.78,.12],[2.22,3.81,-.83,.104],[2.71,4.19,-.86,.078],[2.6,4.42,-.8,.028]])];for(let Q=0;Q<5;Q++){const _=1.48*Q,I=Math.sin(_),R=Math.cos(_);C.push(pe([[0,.59,0,.18],[I*.29,.23,R*.29,.16],[I*.53,.05,R*.53,.113],[I*.86,-.22,R*.86,.022]]))}const m=[[-.49,2.51,-.24,.128],[-.93,2.84,-.15,.108]];for(let Q=0;Q<22;Q++){const _=Q*.39,I=.48-.02*Q;m.push([-1.13-I*Math.sin(_),3.29-I*Math.cos(_),-.13+.08*Math.sin(_),.093-.0036*Q])}C.push(pe(m)),v.add(new qt(xn(C),e)),C.forEach(Q=>Q.dispose());const S=[[-.24,.02,.33,.039],[.06,.49,.36,.031],[.22,.98,.18,.028],[-.16,1.57,.29,.024],[-.31,2.07,.18,.018],[-.56,2.49,-.06,.008]];v.add(new qt(pe(S),n));const G=new qe(S.map(([Q,_,I])=>new L(Q,_,I)));for(let Q=0;Q<13;Q++){const _=G.getPointAt(.06+Q*.074);l(v,_.x,_.y,_.z,Q%2?1.13:-1.03,-.68,.23,.14,Q%2?"#b4d965":"#96c55f",2)}const y=["#bda6d7","#94c987","#bfdb84","#94cdb1","#e4c2dd"];for(const[Q,_,I,R]of[[.03,4.1,-.22,1.37],[1.28,4.46,-.41,1.86],[2.51,4.31,-.82,1.24]]){for(let T=0;T<9;T++){const O=ti*T/9+Q*.41,b=R*(1+.1*Math.sin(T*4.3));l(v,Q,_,I,O,.028*Math.cos(T),b,b*.77,y[T%5],0)}for(let T=0;T<7;T++)l(v,Q,_+.07,I,ti*T/7+.38,-.23,R*.81,R*.64,y[(T+2)%5],1)}}M(),x(5.32,-1.1,1.77,-.84);function E(){const v=CE(i),C=[pe([[.2,-.73,-.42,.67],[.03,.45,-.25,.44],[-.23,1.27,-.37,.29],[.28,2,-.48,.33],[-.22,4.57,-.38,.27]]),pe([[-1.34,-.65,.32,.58],[-1.46,.31,.47,.39],[-1.76,1.23,.35,.32],[-1.48,2.14,.4,.24],[-1.55,2.92,.2,.21],[-.97,3.67,.16,.16],[-.65,4.47,.03,.08]]),pe([[-1.58,.45,.55,.22],[-1.39,1.07,.63,.18],[-1.67,1.73,.44,.14],[-1.56,2.46,.27,.11],[-1.93,3.26,.22,.074],[-1.68,4.15,.04,.025]]),pe([[-.1,.29,-.07,.29],[-.53,.97,.11,.245],[-1.27,1.57,.22,.21],[-1.52,2.11,.36,.15]]),pe([[.73,-.86,-.69,.58],[1.12,.39,-.56,.38],[1.43,1.08,-.58,.28],[1.29,1.86,-.72,.27],[1.56,2.69,-.78,.235],[1.26,3.37,-.45,.19],[.57,3.99,-.17,.14],[.51,4.58,-.03,.08]]),pe([[.25,.15,-.2,.26],[.69,.99,-.23,.213],[1.31,1.61,-.55,.18],[1.53,2.6,-.69,.074]])];for(const _ of[-1,1]){const I=_===1?-.66:.28;C.push(pe([[1.45*_,2.47,I,.18],[1.8*_,3.04,I,.155],[2.27*_,3.28,.19,.13],[2.58*_,3.52,.43,.089],[2.35*_,3.94,.52,.028]]),pe([[1.55*_,2.96,I,.143],[1.92*_,3.58,I-.19,.116],[1.79*_,4.3,I-.37,.047]]));for(let R=0;R<5;R++){const T=_<0?-1.39:1.1,O=R*1.28;C.push(pe([[T,.48,I,.21],[T+.4*Math.sin(O),.03,I+.37*Math.cos(O),.18],[T+.78*Math.sin(O),-.27,I+.72*Math.cos(O),.12],[T+Math.sin(O),-.74,I+Math.cos(O),.03]]))}C.push(pe([[1.49*_,2.63,I,.17],[1.35*_,3.21,.39,.142],[.92*_,3.74,.75,.115],[1.05*_,4.19,.67,.087],[1.57*_,4.62,.21,.039]]),pe([[1.82*_,3.1,I,.124],[2.02*_,3.58,.04,.093],[2.46*_,3.88,-.13,.061],[2.8*_,4.16,-.24,.023]]))}C.push(pe([[-1.51,2.08,.51,.19],[-1.25,2.87,.84,.17],[-.77,3.35,.93,.138],[-.35,3.89,1.01,.105],[.22,4.2,1.19,.068],[.66,4.46,1.38,.026]])),v.add(new qt(xn(C),e)),C.forEach(_=>_.dispose());const m=[[[-1.28,-.02,.9,.052],[-1.43,.54,.77,.039],[-1.76,1.1,.72,.034],[-1.65,1.66,.67,.027],[-1.48,2.13,.69,.024],[-1.31,2.64,.97,.011]],[[1.09,.01,-.12,.052],[1.39,.64,-.28,.042],[1.54,1.19,-.31,.036],[1.33,1.8,-.42,.03],[1.55,2.54,-.5,.027],[1.37,3.17,.49,.009]]],S=hr("#c1a060","timber");for(const _ of m){v.add(new qt(pe(_),S));const I=new qe(_.map(([R,T,O])=>new L(R,T,O)));for(let R=0;R<15;R++){const T=I.getPointAt(.07+.062*R);l(v,T.x,T.y,T.z,R%2?1.29:-1.2,-.72,.245,.13,R%2?"#b8c963":"#9db954",2)}}const G=new ae({roughness:.95,vertexColors:!0}),y=[];for(let _=0;_<32;_++){const I=_<18?-1:1,R=_*2.4,T=.24+.135*Math.cos(_*8.9),O=I*(1.35+.69*Math.sin(R)),b=(I<0?.79:-.17)+.46*Math.cos(R),P=new xe(1,24,16),N=P.attributes.position,H=[];for(let X=0;X<N.count;X++){const ht=N.getY(X),Et=.97+.037*Math.sin(X*731+_*23),j=new It(_%3?"#9ebc40":"#7ea142").multiplyScalar((.62+.34*ht)*Et**6);H.push(j.r,j.g,j.b),N.setXYZ(X,O+N.getX(X)*T*1.25*Et,t(v.position.x+Math.cos(v.rotation.y)*O+Math.sin(v.rotation.y)*b,v.position.z-Math.sin(v.rotation.y)*O+Math.cos(v.rotation.y)*b)-v.position.y+.045+ht*T*Et,b+N.getZ(X)*T*Et)}P.setAttribute("color",new Vt(H,3)),y.push(P)}v.add(new qt(xn(y),G)),y.forEach(_=>_.dispose());const Q=new ae({color:16749356,emissive:16739602,emissiveIntensity:.59,vertexColors:!0});Q.onBeforeCompile=_=>{_.fragmentShader=_.fragmentShader.replace("#include <opaque_fragment>",`
        float core=pow(abs(dot(normal,normalize(vViewPosition))),3.);
        outgoingLight+=vec3(2.9,1.65,.53)*core;
        #include <opaque_fragment>`)};for(const[_,I,R,T]of[[-2.35,2.82,.27,3.39],[2.35,2.62,.27,3.39],[-.19,3.54,1.1,4.09]]){const O=new hn;O.name="seed-lantern",O.scale.setScalar(3.14),O.add(new qt(d,Q),new qt(g,h)),O.position.set(_,I,R),v.add(O),O.scale.y=(T-I)/.22}mE(v)}E(),x(-5.21,-5.43,1.04,-.1)}function DE(){const i=[];for(let t=0;t<5;t++){const e=new on(1,1,18,22),{position:n,uv:s}=e.attributes,r=[];for(let o=0;o<n.count;o++){const a=s.getX(o)*2-1,c=1-s.getY(o),l=ti*t/5+a*(.68+.087*Math.sin(ur*c)),h=.09+.65*c**.63+.23*c**4+.164*(1-a*a)*Math.sin(c*ur)-.045*Math.pow(Math.abs(a),6),u=.5-c+.23*a*a*c**3-.042*(1-a*a)*c;n.setXYZ(o,Math.sin(l)*h,u,Math.cos(l)*h);const f=.81+.19*(1-a*a);r.push(f,(.52+.47*c)*f,.1+.6*c)}e.setAttribute("color",new Vt(r,3)),e.computeVertexNormals(),i.push(e)}return xn(i)}const Vs=.57,$a=-6.32,tc=-1.94;function Cs(i,t){const e=(i-$a)*Math.cos(Vs)-(t-tc)*Math.sin(Vs),n=(i-$a)*Math.sin(Vs)+(t-tc)*Math.cos(Vs);return Math.abs(e)<1.72&&n>-2.12&&n<.53}function RE(i){const t=new hn;t.position.set($a,.46,tc),t.rotation.y=Vs,i.add(t);const e=Math.PI,n=L,s=new Map;function r(F,k=!1,J=.055){const K=k?hr(F,"timber"):new ae({color:F,roughness:.68,side:ye});return K.emissive.set(F),K.emissiveIntensity=J,s.set(K,[]),K}const o=r("#d38b51",!0),a=r("#ffe1b6",!0),c=r("#f9b973",!0),l=r("#955333",!0);r("#633523",!0);const h=r("#ffbb46"),u=r("#d86061",!0),f=r("#f28a74",!0),d=r("#ffb47b"),A=r("#89b844"),w=r("#b6d465"),g=r("#ffebbb"),p=r("#a279a7"),x=r("#d4a9bd"),M=r("#418d99"),E=["#e48c4c","#6da9a0","#e15949","#473f63","#ecbf70","#7c9360","#b96452","#768bb1"].map(F=>r(F,!1,.14));function v(F,k){s.get(k).push(F.index?F.toNonIndexed():F),F.index&&F.dispose()}function C(F,k,J,K,et,st,pt,At=.016,$=0){v(new sn(k,J,K,1,At).rotateZ($).translate(et,st,pt),F)}function m(F,k,J,K,et,st,pt,At=0){v(new xe(1,18,12).scale(et,st,pt).rotateZ(At).translate(k,J,K),F)}function S(F,k,J,K,et,st){v(new nn(k,k,J,48).translate(K,et,st),F)}function G(F,k,J){const K=new qe(J.map(et=>new n(...et)));v(new Nn(K,Math.max(12,J.length*2),k,10),F)}const y=(F,k,J=-.67,K=e+.67)=>Array.from({length:65},(et,st)=>{const pt=J+(K-J)*st/64;return[F*Math.cos(pt),.96+F*Math.sin(pt),k]});function Q(F,k,J,K){const et=new on(1,1,k,J),st=et.attributes.position;for(let pt=0;pt<=J;pt++)for(let At=0;At<=k;At++){const[$,ut,dt]=K(At/k,pt/J);st.setXYZ(pt*(k+1)+At,$,ut,dt)}et.computeVertexNormals(),v(et,F)}function _(F,k,J,K=36){G(F,k,Array.from({length:K+1},(et,st)=>J(st/K)))}function I(F,k,J){const K=Math.sin(F),et=Math.cos(F),st=Math.max(0,K)**9;return[k*et*(1.016-.095*K)+.135*st,.96+k*K+.12*st*(1-Math.abs(et)),J]}const R=F=>-.89+(e+1.78)*F;Q(o,96,22,(F,k)=>I(R(F),1.52+.095*Math.sin(e*k),.14-2.02*k)),v(new nn(1.64,1.64,.14,80).rotateX(e/2).translate(0,1,-1.86),l),C(l,2.99,1.56,2.12,0,-.85,-.88,.16),C(o,3,.16,2.1,0,-.09,-.81,.06);for(let F=-6;F<=6;F++){const k=.35-.004*F*F;C(F%3?c:a,.225,.068,1.84+k,F*.226,0,(k-1.84)/2,.011)}Q(a,48,10,(F,k)=>[(F-.5)*(2.8-.24*k),.036-.149*k,.35+.52*k-.155*(2*F-1)**2]),_(c,.033,F=>[(F-.5)*2.56,-.114,.87-.155*(2*F-1)**2]);for(const F of[-1,1])C(o,.14,.15,.54,F*1.325,-.067,.35,.051);const T=F=>Math.sign(F)*Math.pow(Math.abs(F),.47);for(const F of[-1,1]){const k=et=>e/2-F*2.404*et,J=et=>1.414+.018*Math.sin(7*et+F)*Math.sin(e*et);Q(a,32,78,(et,st)=>I(k(st),J(st)+(.172+.032*Math.sin(st*e))*T(Math.cos(2*e*et)),.106+.203*T(Math.sin(2*e*et)))),_(o,.022,et=>I(k(et),J(et)-.166-.03*Math.sin(et*e),.225)),_(u,.091,et=>I(k(et),1.66,.153)),_(d,.027,et=>I(k(et),1.61,.24));const K=(et,st=0,pt=.312)=>I(k(et),J(et)+.026*Math.sin(13*et)+st,pt);_(o,.008,et=>K(.08+.87*et));for(let et=0;et<12;et++){const st=.138+et*.071,pt=et%2?-1:1,At=($,ut)=>K(st-.053*ut,pt*(.096*ut+$*.034*Math.sin(e*ut)**.77),.313+.005*(1-$*$));Q(et%2?c:o,5,12,($,ut)=>At(2*$-1,ut));for(const $ of[-1,1])_(l,.0045,ut=>At($,ut),9)}_(c,.054,et=>I(k(et),1.46,-.65))}m(c,.135,2.51,.312,.048,.162,.023),m(a,.135,2.51,.33,.037,.148,.018),Q(u,96,20,(F,k)=>I(R(F),1.64+.19*Math.sin(e*k),.084-2.08*k));for(let F=0;F<7;F++){const k=(J,K)=>{const et=R((F-.048+1.096*J)/7)+.065*Math.sin(e*K+F*.58),st=Math.sin(J*e),At=1.659+.285*Math.sin(K*e)+.108*st+.035*Math.sin(F*2.4)+.19*Math.max(0,Math.sin(et))**6*(1-K);return I(et,At,.14-2.18*K+.099*st*(1-K))};Q(F%2?f:u,20,32,k),_(u,.037,J=>k(0,J)),_(f,.045,J=>k(J,0)),_(u,.048,J=>k(J,1)),_(d,.014,J=>k(.5,J))}function O(F,k,J,K){const et=new qe(k.map(([pt,At,$])=>new n(pt,At,$))),st=(pt,At)=>{const $=et.getPointAt(At),ut=et.getTangentAt(At),dt=2*pt-1,vt=J*Math.sin(e*At)**.64*(1.48-At),mt=K+.58*Math.sin(4*At),Gt=dt*vt*Math.cos(mt);return[$.x-ut.y*Gt,$.y+ut.x*Gt,$.z+dt*vt*Math.sin(mt)+vt*(.23-.38*dt*dt)]};Q(F,22,44,st);for(const pt of[0,1])_(u,.026,At=>st(pt,At));_(d,.012,pt=>st(.5,pt));for(const pt of[-1,1])for(let At=1;At<=5;At++)_(c,.005,$=>st(.5+pt*.42*$,.09*At+.18*$+.03*Math.sin(e*$)),9)}O(u,[[.115,2.66,.325],[-.24,2.74,.34],[-.89,2.48,.3],[-1.44,1.95,.2]],.265,-.1),O(f,[[.17,2.68,.334],[.65,2.72,.32],[1.04,2.47,.28],[1.2,2.17,.23]],.23,.04),O(d,[[-.54,2.86,.28],[.076,2.922,.41],[.56,3.092,.28],[.9,3.35,.18],[1.11,3.32,.14],[1.19,3.21,.11]],.193,-.36),O(u,[[-.43,3.04,.3],[-.13,2.99,.43],[.135,2.68,.415]],.175,.1);const b=r("#918e39",!0),P=r("#d5df73"),N=r("#92bb65");function H(F,k){const J=pe(k);J.deleteAttribute("color"),v(J,F)}function X(F,k,J,K,et,st=0){const pt=new on(1,1,8,12),{position:At,uv:$}=pt.attributes,ut=[];for(let dt=0;dt<At.count;dt++){const vt=2*$.getX(dt)-1,mt=$.getY(dt),Gt=Math.sin(e*mt),Ut=vt*et*Math.pow(Gt,.62)*(.69+.58*mt),Jt=K*mt,Kt=K*(.16*Gt+st*mt-.076*Gt*Math.abs(vt)),Yt=k[0]+Math.sin(J)*Jt+Math.cos(J)*Ut,Y=k[1]+Math.cos(J)*Jt-Math.sin(J)*Ut-.14*K*mt*mt,de=k[2]+Kt;At.setXYZ(dt,Yt,Y,de),dt%9===4&&ut.push([Yt,Y,de+.003])}pt.computeVertexNormals(),v(pt,F),G(P,Math.max(.004,et*.043),ut)}function ht(F,k,J,K,et){const st=F[F.length-1][2];for(let At=0;At<=24;At++){const $=At*.33,ut=K*(1-.94*At/24);F.push([k-et*ut*Math.cos($),J+ut*Math.sin($),st+.07*Math.sin(.48*$),K*(.132-.097*At/24)])}H(b,F);const pt=F[F.length-1];m(b,pt[0],pt[1],pt[2],K*.045,K*.045,K*.045);for(const At of[0,3,6,9]){const $=F[F.length-25+At];X(At%2?w:N,$,et*(.33*At-1.12),K*(At===0?.95:.73),K*.224,.18)}}H(o,[[-.12,2.65,-.49,.23],[-.18,2.85,-.46,.22],[-.08,3.13,-.46,.18],[-.16,3.52,-.49,.14],[-.01,3.82,-.54,.054]]),H(l,[[-.17,2.62,-.28,.084],[.025,3.06,-.4,.079],[-.13,3.35,-.34,.064],[-.29,3.57,-.44,.024]]);for(const[F,k,J]of[[-1.45,.88,.22],[-.84,.68,.46],[1.43,.79,.26],[.98,.55,.77],[-1.79,.58,.73]])X(F<0?N:w,[-.12,2.83,-.22],F,k,k*.32,J);X(w,[-.14,3.51,-.47],-.97,.64,.2,.27),X(N,[-.08,3.69,-.49],1.17,.61,.21,.19),ht([[.87,2.42,-.65,.145],[1.09,2.46,-.63,.102],[1.25,2.82,-.57,.084]],1.81,3.16,.45,1),ht([[1.49,.07,-.48,.128],[1.76,.68,-.49,.099],[1.81,1.16,-.56,.07],[1.69,1.73,-.52,.06],[1.86,2.07,-.55,.049]],2.17,2.31,.27,1),ht([[1.75,.88,-.51,.075],[1.92,1.28,-.47,.057],[2.13,1.42,-.38,.04]],2.4,1.62,.2,1),ht([[-1.29,2.04,-.74,.15],[-1.46,2.11,-.65,.084],[-1.54,2.4,-.61,.067]],-1.88,2.68,.36,-1);for(const[F,k,J,K,et]of[[1.18,2.69,-.58,1.05,.34],[1.72,1.84,-.5,.72,.28],[1.81,1.13,-.53,1.1,.31],[1.71,.65,-.47,1.39,.33],[-1.53,2.37,-.59,-1.36,.38]])X(w,[F,k,J],K,et,et*.29,.23);for(const F of[-1,1])for(let k=0;k<(F===1?5:8);k++){const J=F*(1.44+.054*k);if(X(k%2?A:N,[J,-.082,.24],F*(k*.29-.44),.24+.18*Math.sin(k*1.36)**2,.084,.36),k%3===1){for(let K=0;K<6;K++)m(g,J+.045*Math.cos(K*e/3),.15+.045*Math.sin(K*e/3),.394,.038,.032,.026);m(h,J,.15,.411,.03,.031,.028)}}for(let F=0;F<4;F++){const k=[];for(let J=0;J<=9;J++){const K=J/9,et=-1.26+.15*F+.055*Math.sin(6*K+F),st=1.83+.17*F-K*(.88-.093*F),pt=.395-.049*F+.055*Math.cos(K*4);k.push([et,st,pt]);const At=J%2?1:-1,$=.112*(1-.4*K);X(J%3?A:w,[et,st,pt],At*2.46,$*1.58,$*.54,.26)}G(A,.012,k)}const Et=F=>-1.15+.51*Math.max(0,Math.abs(F)-.31)**2;for(let F=0;F<6;F++){const k=.12+F*.37,J=[1.255,1.41,1.43,1.35,1.19,.94][F],K=new en(2*J,.057,.54,56,1,1),et=K.attributes.position;for(let st=0;st<et.count;st++)et.setZ(st,et.getZ(st)+Et(et.getX(st))-.268);K.computeVertexNormals(),v(K.translate(0,k,0),o),_(c,.021,st=>{const pt=(2*st-1)*J;return[pt,k+.012,Et(pt)]});for(const st of[-1,1]){let pt=.075+.42*(F<4?1:0);for(let At=0;At<15;At++){const $=At+F*13+st*37,ut=.071+.043*(.5+.5*Math.sin($*7.63)),dt=.195+.112*(.5+.5*Math.cos($*4.1)),vt=At===2&&F%2===0?st*.18:0,mt=st*(pt+ut/2+.025*(vt!==0?1:0));if(Math.abs(mt)+ut*.5>J-(F===5?.31:F===4?.19:.045))break;const Gt=Et(mt)-.138+.017*Math.sin($),Ut=-Math.atan(st*Math.max(0,Math.abs(mt)-.31)),Jt=(Kt,Yt,Y,de,Xt,ce)=>{const Ct=new sn(de,Xt,ce,1,.007);Ct.translate(0,Yt,Y).rotateZ(vt).rotateY(Ut).translate(mt,k+.039+dt/2,Gt),v(Ct,Kt)};Jt(E[Math.abs($*3+F)%8],0,0,ut,dt,.242),Jt(g,dt/2-.004,0,ut*.79,.006,.196),$%3&&Jt(h,-dt*.28,.121,ut*.88,.011,.005),$%4===0&&Jt(g,.037,.121,ut*.62,.033,.006),pt+=ut+.006+(vt?.056:0)}}}for(const F of[-1,1])_(o,.052,k=>[F*(.435+.055*Math.sin(k*5)),.105+k*2.16,-1.168]),_(l,.051,k=>[F*(1.22+.165*Math.sin(k*4.5)-.205*k),.102+k*1.91,-.935]);for(const F of[-1,1]){const k=new en(.077,2.12,.53,1,32,1),J=k.attributes.position;for(let K=0;K<J.count;K++){const et=J.getY(K)+1.18;J.setX(K,J.getX(K)+F*(.435+.055*Math.sin((et-.105)*5/2.16)))}k.computeVertexNormals(),v(k.translate(0,1.18,-1.435),l)}for(const[F,k,J,K]of[[.17,1.29,.365,1.29],[.365,1.29,.17,1.51],[.17,1.51,.17,1.29]])C(h,Math.hypot(J-F,K-k)+.014,.026,.037,(F+J)/2,(k+K)/2,-1.199,.005,Math.atan2(K-k,J-F));S(l,.13,.038,0,1.302,-1.26),G(h,.018,[[0,1.31,-1.26],[0,1.425,-1.26]]),m(g,0,1.49,-1.26,.134,.134,.134),G(h,.012,y(.157,-1.26,-1.8,1.83).map(([F,k,J])=>[F,k+.53,J])),C(M,.41,.069,.12,0,.575,-1.21,.033),G(o,.008,[[0,.59,-1.21],[0,.84,-1.21]]);for(const F of[-1,1]){const k=new ve;k.setAttribute("position",new Vt([F*.014,.64,-1.21,F*.014,.81,-1.21,F*.158,.64,-1.21],3)),k.computeVertexNormals(),k.setAttribute("uv",new Vt([0,0,0,1,1,0],2)),v(k,F>0?g:h)}C(E[2],.42,.074,.18,0,.94,-1.26),C(E[1],.34,.065,.2,-.026,1.01,-1.26);for(const F of[-.057,.057])v(new qs(.122,.003,5,36).rotateX(e/2).translate(0,1.49+F,-1.26),c);C(u,.088,.035,.012,.045,.823,-1.212,.005,-.09),m(g,0,.541,-1.21,.186,.027,.053);for(const F of[p,x])F.normalMap=Gi("cloth"),F.normalScale.set(.43,.43),F.roughness=.91;for(const[F,k]of[[-.83,-.39],[.36,-.56],[.72,-.13]])S(p,.224,.205,F,.161,k),m(x,F,.248,k,.232,.082,.232),v(new qs(.224,.009,7,32).rotateX(e/2).translate(F,.231,k),g);for(const[F,k,J]of[[M,1.02,.04],[g,.96,.046],[M,.933,.05]])v(new nn(k,k,.009,56).scale(1,1,.626).translate(0,J,-.444),F);const j=[[.25,.048],[.253,.073],[.226,.096],[.179,.121],[.142,.264],[.163,.362],[.216,.42],[.25,.442]];v(new Ar(j.map(([F,k])=>new lt(F,k)),40).translate(-.28,0,-.34),o);for(const[F,k]of[[.23,.081],[.17,.376],[.47,.477]])v(new qs(F,.009,7,48).rotateX(e/2).translate(-.28,k,-.34),a);C(E[3],.17,.032,.22,-.6,.53,-.4,.008),C(E[0],.18,.035,.21,-.58,.565,-.39,.008),S(o,.476,.083,-.28,.46,-.34),m(c,-.28,.494,-.34,.478,.034,.478);for(const F of[-1,1])C(M,.197,.017,.263,-.28+F*.098,.537,-.29,.006,F*.09),C(g,.186,.021,.25,-.28+F*.095,.555,-.29,.006,F*.09);C(u,.016,.008,.22,-.244,.574,-.201,.002);for(let F=0;F<5;F++)for(const k of[-1,1])C(o,F===4?.064:.117,.003,.005,-.28+k*.097,.567,-.358+F*.034,.001,k*.09);G(l,.014,[[.34,2.49,-.48],[.34,2.15,-.48]]),v(new nn(.045,.18,.136,28).translate(.34,2.112,-.48),h);for(let F=0;F<8;F++){const k=F*e/4;_(l,.006,J=>[.34+(.045+.135*J)*Math.cos(k),2.18-.136*J,-.48+(.045+.135*J)*Math.sin(k)],5)}m(r("#ffe5a1",!1,1.25),.34,2.044,-.48,.103,.068,.103);const z=new o0(16762746,2.1,2.9,1.65);z.position.set(.34,1.96,-.48),t.add(z);for(const[F,k]of s){k.length&&t.add(new qt(xn(k),F));for(const J of k)J.dispose()}}const Rn=new lt(-2.88,-1.45),mo=new lt(1.36,-4.06),bE=new Ce(Rn.x,Rn.y,mo.x,mo.y),je=Rn.distanceTo(mo),Si=mo.clone().sub(Rn).normalize(),bc=(i,t)=>(i-Rn.x)*Si.x+(t-Rn.y)*Si.y,Qu=(i,t)=>(t-Rn.y)*Si.x-(i-Rn.x)*Si.y;function ms(i,t,e=0){const n=bc(i,t);return n>-.51-e&&n<je+.66+e&&Math.abs(Qu(i,t))<.84+e}function So(i,t,e=0){const n=bc(i,t);return ms(i,t,e)&&(n<.55+e||n>je-.55-e)}function lh(i,t,e){const n=bc(i,t),s=1-ee.smoothstep(Math.abs(Qu(i,t)),.8,1.24);return n<je/2?ee.lerp(e,.327,s*(1-ee.smoothstep(Math.abs(n),.29,.69))):ee.lerp(e,.54,s*(1-ee.smoothstep(Math.abs(n-je-.24),.57,1.04)))}const Js=i=>.364+.21*i/je+.635*Math.sin(Math.PI*i/je);function QE(){return Array.from({length:26},(i,t)=>{const e=je*t/24;return new L(Rn.x+e*Si.x,Js(Math.min(je,e)),Rn.y+e*Si.y)})}function yE(i,t){const e=new hn;e.position.set(Rn.x,0,Rn.y),e.rotation.y=-Math.atan2(Si.y,Si.x),i.add(e);function n(E){const v=new ae({color:E,roughness:.47,normalMap:Gi("wood"),normalScale:new lt(.32,.32)});return v.onBeforeCompile=C=>{C.uniforms.plankMap={value:Bc()},C.vertexShader=`varying vec3 timber;
`+C.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 timber=position;`),C.fragmentShader=`uniform sampler2D plankMap; varying vec3 timber;
`+C.fragmentShader.replace("#include <color_fragment>",`
        #include <color_fragment>
        float u=timber.x+.012*timber.z+.008*sin(timber.y*15.+timber.x*4.+timber.z*5.)+.003*sin(timber.y*26.+timber.z*8.);
        vec3 cut=texture2D(plankMap,vec2(u+timber.y*.29,timber.z*.52+timber.y*.17)).rgb;
        diffuseColor.rgb*=cut*1.096;`).replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        roughnessFactor+=.58*(.91-cut.g);`)},v}const s=n("#ffe4ae"),r=n("#d8935b"),o=n("#9ac582"),a=n("#719949"),c=["#f59b78","#ffb28b","#ffbd8d","#fca981"].map(n),l=E=>Math.atan((.21+.635*Math.PI*Math.cos(Math.PI*E/je))/je);function h(E,v,C,m,S){const G=new qt(E,v);return G.position.set(C,m,S),e.add(G),G}function u(E,v,C){h(new Nn(new qe(E),E.length*3,v,12),C,0,0,0)}const f=je/17;for(let E=0;E<17;E++){const v=(E+.5)*f,C=new sn(f/Math.cos(l(v))+.003,.144,1.62,5,.055);h(C,c[(E*7+Math.floor(E/3))%4],v,Js(v)-.069,0).rotation.z=l(v)}for(let E=0;E<2;E++)h(new sn(.36,.1,1.6+E*.06,4,.045),s,-.17-E*.34,.313,0),h(new sn(.36,.105,1.6-E*.12,4,.05),s,je+.17+E*.34,.513,0);const d=new xe(.076,20,12),A=new xe(.038,16,10),w=n("#eaa447");for(const E of[.24,je-.24])h(new sn(.52,.36,1.66,4,.08),r,E,Js(E)-.295,0);const g=new ae({color:"#d3b49e",map:t,bumpMap:t,bumpScale:.034,roughness:.91}),p=new xe(1,28,18);for(const E of[.29,je-.37])for(const v of[-1,0,1]){const C=h(p,g,E,.031,v*.67);C.scale.set(.46,.39+(E>1?.19:0),.48),C.rotation.y=v*.58}h(new sn(.58,.099,1.59,4,.048),s,-.27,.303,0);const x=new Ar(Array.from({length:31},(E,v)=>{const C=v/30,m=.044+.103*(1-ee.smoothstep(C,.14,.95));return new lt(m,-.14+.746*C)}),28),M=x.attributes.position;for(let E=0;E<M.count;E++){const v=M.getY(E),C=(v+.14)/.746,m=-.097*Math.sin(Math.PI*C)*C*1.67;M.setXYZ(E,M.getX(E)+m,v,M.getZ(E)*(.74+.36*C))}x.computeVertexNormals();for(const E of[-1,1]){const v=(m,S)=>Array.from({length:41},(G,y)=>{const Q=je*y/40;return new L(Q,Js(Q)+m,S*E)});u(v(-.13,.734),.1,r),u(v(-.06,.792),.048,s);const C=v(.625,.77);u(C,.076,o);for(const m of[C[0],C[40]])h(d,o,m.x,m.y,m.z);for(let m=0;m<=7;m++){const S=.062+m*(je-.124)/7,G=Js(S),y=h(x,s,S,G,E*.77);if(y.rotation.y=m>3?Math.PI:0,h(A,w,S,G-.022,E*.88),m===0||m===7){const Q=(_,I)=>new L(S-.153,G+_,E*.77+I);u([Q(-.053,0),Q(.08,0),Q(.227,0)],.007,a);for(const _ of[-1,1]){const I=h(new xe(1,16,10),a,S-.154,G+.072+_*.044,E*.77+_*.028);I.scale.set(.015,.056,.02),I.rotation.x=_*.53}}}}}function TE(i){const t=[],e=[],n=[],s=[-1,-.89,-.12,0,.12,.89,1];for(let o=0;o<=14;o++){const a=1-(1-o/14)**1.55,c=a*i,l=.137*(.45+.55*Math.sin(Math.PI*a*.72))*Math.sqrt(1-a**7);s.forEach((h,u)=>{const f=l*(.25*h*h+.095*Math.cos(Math.PI*h*1.6));t.push(l*h,Math.sin(c)/i+f*Math.sin(c),(1-Math.cos(c))/i-f*Math.cos(c));const d=Math.abs(h)===1||h===0,A=(.26+1.05*Math.sqrt(a))*(d?1.23:1);if(e.push(A*(.72+a*.46),A,A*.86),o&&u){const w=o*7+u;n.push(w-8,w-1,w,w-8,w,w-7)}})}const r=new ve;return r.setAttribute("position",new Vt(t,3)),r.setAttribute("color",new Vt(e,3)),r.setIndex(n),r.computeVertexNormals(),r}function _E(i,t,e,n,s){const r=new ae({vertexColors:!0,side:ye,roughness:.64});r.onBeforeCompile=h=>{h.fragmentShader=h.fragmentShader.replace("#include <opaque_fragment>",`
      outgoingLight+=diffuseColor.rgb*vec3(.25,.18,.02);
      #include <opaque_fragment>`)};const o=[1.33,2.12,3.01].map(h=>{const u=new ze(TE(h),r,1800);return u.count=0,i.add(u),u}),a=new me,c=new It;function l(h,u,f){if(Ci(h,u)<.28||Cs(h,u)||ms(h,u,.23)||e(h,u)<.035||Math.abs(h-n(u))<1.25)return;const d=Dc(h,u);d||An(h,u,f*.67);const A=t(h,u)-.028,w=.233+.069*s(),g=s()*6.28;for(let p=0;p<14;p++){const x=o[Math.floor(p/5)];if(x.count>=1800)continue;const M=p*2.4+g,E=f*(.68+s()*.45);a.position.set(h+Math.sin(M)*E*.1,A,u+Math.cos(M)*E*.1),a.scale.set(E*(.53+s()*.52),E,E),a.rotation.set(s()*.29,M,s()*.27-.135,"YXZ"),a.updateMatrix(),c.setHSL(w+s()*.024,.61+s()*.2,.28+s()*.116),!d&&(x.setMatrixAt(x.count,a.matrix),x.setColorAt(x.count++,c))}}for(const[h,u,f]of[[2.32,-1,.9],[1.93,-1,.6],[1.15,1,.53],[-.31,-1,.46],[-1.5,1,.32],[-3.6,-1,.71],[-4.7,1,.38],[2.13,1,.38]])l(n(h)+u*1.42,h,f);for(let h=0;h<140;h++){const u=s()*11-6,f=h%3===0?n(u)+(s()<.5?-1:1)*(1.35+s()*.32):s()*11-5,d=.15+s()**2*.55;Math.abs(f-n(u))<1.88&&u>-.9||(l(f,u,d),l(f+.18,u+.12,d*.6),l(f-.23,u-.08,d*.52))}}function Qc(i,t,e,n=16500){const s=new ve,r=[],o=[],a=[],c=t.geometry.attributes.position,l=t.geometry.index,h=new ie,u=new It,f=new L,d=f.clone(),A=f.clone(),w=f.clone(),g=f.clone(),p=new Wt,x=new L;for(let v=0;v<t.count;v++){t.getMatrixAt(v,h),t.getColorAt(v,u),p.getNormalMatrix(h);const C=h.getMaxScaleOnAxis();for(let m=0;m<C*C*n;m++){const S=3*Math.floor(e()*(l.count/3));f.fromBufferAttribute(c,l.getX(S)),d.fromBufferAttribute(c,l.getX(S+1)),A.fromBufferAttribute(c,l.getX(S+2));const G=Math.sqrt(e()),y=e();if(w.copy(f).multiplyScalar(1-G).addScaledVector(d,G*(1-y)).addScaledVector(A,G*y),w.y<.03)continue;x.copy(w).applyNormalMatrix(p);const Q=w.clone().applyMatrix4(h),_=Math.min(C*.09,.019)*(.48+.61*e());g.set(e()-.5,e()-.5,e()-.5).cross(x).normalize().multiplyScalar(_*.22),f.copy(Q).add(g),d.copy(Q).sub(g),A.copy(Q).addScaledVector(x,_),A.x+=_*.32*Math.sin(Q.z*27+Q.x*19),r.push(...f.toArray(),...d.toArray(),...A.toArray());for(const I of[.74,.74,1.06+e()*.17])o.push(u.r*I,u.g*I,u.b*I),a.push(x.x,x.y,x.z)}}s.setAttribute("normal",new Vt(a,3)),s.setAttribute("position",new Vt(r,3)),s.setAttribute("color",new Vt(o,3));const M=new ae({vertexColors:!0,side:ye,roughness:1});M.onBeforeCompile=v=>{v.fragmentShader=v.fragmentShader.replace("#include <normal_fragment_begin>",`
      #include <normal_fragment_begin>
      normal*=faceDirection;`)};const E=new qt(s,M);E.userData.fibres=!0,i.add(E)}const Qe=L;function UE(i,t,e,n,s){const r=[],o=gi({color:"#88a63b"});function a(I,R){const T=new qe(I);return r.push(new Nn(T,42,R,10,!1)),T}function c(I,R,T){const O=new ze(I,R,T);O.count=0,i.add(O);const b=new ie;return{mesh:O,put(P,N,H,X=new be){O.setMatrixAt(O.count,b.compose(P,X,N)),O.setColorAt(O.count++,new It(H))}}}const l=c(aE(),ch(!1),128),h=new Qe(-2.37,t(-2.37,.02)-.026,.02);An(h.x,h.z,.37);const u=new Qe(0,1,0);function f(I,R,T,O){const b=(H,X)=>h.clone().add(new Qe(I*H,T*X,R*H)),P=a([h,b(.14,.5),b(.48,.91),b(.79,1),b(.97,.88),b(1,.72),b(.94,.67),b(.91,.74)],.009),N=new Qe(-R,0,I).normalize();for(let H=0;H<13;H++){const X=H/12,ht=.13+.695*X,Et=P.getTangentAt(ht),j=N.clone().cross(Et).normalize();for(const z of[-1,1]){const F=N.clone().multiplyScalar(z).addScaledVector(Et,.39+.7*X).addScaledVector(u,-.54+.15*X).normalize(),k=F.clone().cross(j).normalize(),J=new be().setFromRotationMatrix(new ie().makeBasis(k,F,k.clone().cross(F)));J.multiply(new be().setFromAxisAngle(u,.16*Math.sin(2*H+I*7)*z));const K=(.82+.24*Math.sin(X*3.6))*(1-.59*X**3);l.put(P.getPointAt(ht+.007*z),new Qe(.068,.182,.171).multiplyScalar(K),O,J)}}}f(.52,-.24,.44,"#78aa69"),f(-.14,-.42,.39,"#568947"),f(.51,.32,.285,"#b0c94e"),f(-.19,.25,.235,"#82aa42");const d=c(cE(),ch(!0),3),A=c(new xe(1,22,14),gi(),16),w=new Qe(-2.55,t(-2.55,-.16)-.03,-.16);An(w.x,w.z,.23);for(const[I,R,T,O]of[[-.15,.12,.59,.87],[.267,-.06,.75,.91],[.035,.155,.68,1.05]]){const b=(X,ht)=>w.clone().add(new Qe(I*X,T*ht,R*X)),P=b(1,1);a([w,b(.05,.45),b(.26,.91),b(.55,1.075),b(.84,1.08),P],.011*O);const N=new be().setFromEuler(new Bn(-.13,I*6,I*1.42)),H=(X,ht,Et)=>new Qe(X,ht,Et).multiplyScalar(O).applyQuaternion(N).add(P);A.put(P,new Qe(.034,.026,.034).multiplyScalar(O),"#799727",N),d.put(H(0,-.091,0),new Qe(.094,.172,.094).multiplyScalar(O),"#ffcd28",N);for(let X=0;X<3;X++)A.put(H(.02*Math.cos(X*2.1),-.155,.02*Math.sin(X*2.1)),new Qe(.011,.024,.011),"#f39b12",N)}i.add(new qt(xn(r),o)),r.forEach(I=>I.dispose());const g=new xe(1,32,20),p=g.attributes.position;for(let I=0;I<p.count;I++){const R=p.getX(I),T=p.getY(I),O=p.getZ(I),b=1+.064*Math.sin(4*R+O)*Math.cos(3*T-2*O)+.026*Math.cos(7*O+3*R);p.setXYZ(I,b*R,b*T,b*O)}g.computeVertexNormals();const x=c(g,new ae({roughness:.86,map:n,bumpMap:n,bumpScale:.009}),48),M=c(g,new ae({roughness:1,map:n,bumpMap:n,bumpScale:.003}),28);for(let I=0;I<13;I++){const R=-1.14+I*.164,T=-1.89+.29*R+.065*Math.sin(I*2.4),O=.108+.115*s(),b=t(T,R);An(T,R,O*1.9),x.put(new Qe(T,b-.024,R),new Qe(O*1.15,O*.83,O),["#d7b59c","#eee0bf","#c6a995"][I%3]),I%3!==1&&M.put(new Qe(T-.066,b+O*.48,R-.015),new Qe(O*.99,O*.61,O*.92),I%2?"#88a331":"#9baa36");for(let P=0;P<2;P++){const N=T+.14+s()*.22,H=R+.11*s(),X=.046+s()*.109;x.put(new Qe(N,t(N,H),H),new Qe(X,X*.75,X),"#e1c8b3")}}for(let I=0;I<16;I++){if(I%4===2||I%4===3)continue;const R=-.93+.105*I,T=e(R)+1.35+.18*s(),O=.059+s()*.064;M.put(new Qe(T,t(T,R)-.024,R),new Qe(O,O*.56,O*.99),I%2?"#839e32":"#9caf3c"),An(T,R,O*1.5)}const E=c(new xe(1,7,5),gi({roughness:.97}),3600),v=new ie,C=new Qe;for(let I=0;I<M.mesh.count;I++){M.mesh.getMatrixAt(I,v);const R=v.getMaxScaleOnAxis();for(let T=0;T<200;T++){const O=2.39996*T+I,b=(T+.5)/200,P=Math.sqrt(1-b*b),N=P*Math.cos(O),H=P*Math.sin(O),X=1+.064*Math.sin(4*N+H)*Math.cos(3*b-2*H)+.026*Math.cos(7*H+3*N);C.set(N,b,H).multiplyScalar(X-.012).applyMatrix4(v);const ht=R*(.042+.035*s());E.put(C,new Qe(ht,ht*.86,ht),["#899f35","#8da436","#839432"][T%3])}}E.mesh.userData.fibres=!0,Qc(i,M.mesh,s,105e3);const m=[],S=[],G=[];for(let I=0;I<38e3;I++){const R=-.95+s()*1.86,T=e(R)+1.215+s()*.72,O=t(T,R);if(O<.16)continue;const b=Math.sin(T*26-R*12)*Math.cos(R*22+T*12),P=.025+.009*b+.018*s(),N=s()*Math.PI,H=.0028*Math.cos(N),X=.0028*Math.sin(N),ht=.01*Math.sin(T*14+R*18)+.005*s();m.push(T-H,O-.011,R-X,T+H,O-.011,R+X,T+ht,O+P,R-.006);const Et=.83+.11*b+.1*s();for(const j of[.58,.58,1.15]){const z=Et*j;S.push(.226*z,.344*z,.034*z),G.push(-ht*12,.98,.075)}}const y=new ve;for(const[I,R]of Object.entries({position:m,color:S,normal:G}))y.setAttribute(I,new Vt(R,3));const Q=new ae({vertexColors:!0,side:ye,roughness:1});Q.onBeforeCompile=I=>{I.fragmentShader=I.fragmentShader.replace("#include <normal_fragment_begin>",`
      #include <normal_fragment_begin>
      normal*=faceDirection;`).replace("#include <opaque_fragment>",`
      float fringe=1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.);
      outgoingLight+=sqrt(diffuseColor.rgb)*vec3(.22,.20,.11)*fringe*fringe;
      #include <opaque_fragment>`)};const _=new qt(y,Q);_.userData.fibres=!0,i.add(_)}class PE{level=0;elapsed=0;frames=0;headroom=0;reset(){this.elapsed=this.frames=this.headroom=0}sample(t,e){if(!e||t<=0||t>500)return this.reset(),!1;if(this.frames++,this.elapsed+=t,this.elapsed<1800||this.frames<12)return!1;const n=this.elapsed/this.frames;if(this.elapsed=this.frames=0,this.headroom=n<21?this.headroom+1:0,n>38&&this.level<2)this.level++;else if(this.headroom>=4&&this.level>0)this.level--;else return!1;return this.reset(),!0}ratio(t,e,n,s){const r=Math.sqrt((s?95e4:23e5)/(t*e));return Math.min(n,s?1.45:1.55,r)*[1,.84,.7][this.level]}}const In={value:!1};async function FE(){const{default:i}=await ic(async()=>{const{default:e}=await import("./bounce-CpSaDVr4.js");return{default:e}},[],import.meta.url),t=await new s0().loadAsync(i);return t.flipY=!1,t.generateMipmaps=!1,t.minFilter=Pe,t}const LE=`
uniform sampler2D studioAtlas;
uniform bool studio;
vec3 studioLayer(vec2 p,float i){
  vec2 tile=vec2(mod(i,8.),8.+floor(i/8.));
  vec2 uv=(tile+clamp(p,vec2(.00625),vec2(.99375)))/vec2(8.,12.);
  vec3 rgb=texture2D(studioAtlas,uv).rgb;
  return 1.5*rgb*rgb;
}
vec4 studioBounce(vec3 point,vec3 n){
  vec3 q=point+n*.115;
  vec2 p=vec2(q.x,-q.z)/16.+.5;
  float h=clamp((q.y+.4)*5.-.5,0.,31.);
  vec3 low=studioLayer(p,floor(h)),high=studioLayer(p,ceil(h));
  vec3 bounce=mix(low,high,fract(h));
  vec2 uv=vec2(point.x,-point.z)/26.+.5;
  vec4 ground=texture2D(studioAtlas,clamp(uv,.001,.999)*vec2(1.,2./3.));
  float turf=(1.-smoothstep(.48,.95,point.y))*smoothstep(.32,.9,n.y);
  float facingFloor=smoothstep(-.6,.94,-n.y);
  vec3 reflected=bounce*mix(vec3(.61,.65,.73),vec3(1.32,1.11,.93),facingFloor);
  float visibility=clamp((ground.a-.35)/.65,0.,1.);
  return vec4(mix(reflected,1.5*ground.rgb*ground.rgb,turf),mix(1.,visibility,turf));
}`;function IE(i,t,e){i.color.set("#ffe6c5"),i.intensity=4.22,i.shadow.radius=8.1,i.shadow.intensity=.93,t.color.set("#dce8ff"),t.intensity=.67,e.environmentIntensity=.56}const yc=`
vec3 studioShoulder(vec3 c){
  vec3 excess=max(c-.52,vec3(0.));
  return min(c,vec3(.52))+.48*excess/(.48+excess);
}
vec3 studioPrint(vec3 rgb,vec2 uv){
  vec3 c=max(rgb,vec3(0.));
  float y=dot(c,vec3(.213,.715,.072));
  float low=1.-smoothstep(.025,.34,y);
  // Add midtone contrast below the shoulder without crushing dark detail.
  float contrast=mix(.81,1.035,smoothstep(.018,.43,y));
  float chroma=(max(max(c.r,c.g),c.b)-min(min(c.r,c.g),c.b))/max(y,.01);
  float vibrance=.078*(1.-smoothstep(.48,1.42,chroma));
  c=max(vec3(0.),mix(vec3(y),c,1.+vibrance))*contrast;
  c*=mix(vec3(1.043,1.019,.992),vec3(.945,.968,1.04),low);
  c+=vec3(.002,.0025,.004)*low;
  c*=1.067-.078*smoothstep(.08,.48,dot(uv-.5,uv-.5));
  float hi=max(max(c.r,c.g),c.b);
  vec3 preserve=c*(studioShoulder(vec3(hi)).r/max(hi,.0001));
  return mix(preserve,studioShoulder(c),.75);
}`;function OE(i){const t=new Set;i.traverse(e=>{if(!(e instanceof qt)||!e.material.isMeshStandardMaterial||t.has(e.material))return;const n=e.material;t.add(n);const s=n.onBeforeCompile,r=n.customProgramCacheKey();n.customProgramCacheKey=()=>r+"-explorer",n.onBeforeCompile=(o,a)=>{s.call(n,o,a),o.fragmentShader=yc+`
`+o.fragmentShader.replace("#include <opaque_fragment>",`
        if(studio)outgoingLight=studioPrint(outgoingLight,vec2(.5));
        #include <opaque_fragment>`)}})}function Fi(i,t,e){const n=.86*i-.74*t-.33*e;return .64*Math.sin(n)+.26*Math.sin(1.74*n+.38*e)+.1*Math.sin(2.4*i+.65*t)}function NE(i,t){const e=document.createElement("canvas");e.width=e.height=256;const n=e.getContext("2d");n.beginPath(),n.moveTo(9,136),n.bezierCurveTo(24,88,188,-24,233,18),n.bezierCurveTo(260,53,206,119,150,142),n.bezierCurveTo(230,209,140,267,85,241),n.bezierCurveTo(47,225,18,180,9,136),n.closePath();const s=n.createRadialGradient(0,139,10,0,139,233);s.addColorStop(0,"#56354a"),s.addColorStop(.46,i),s.addColorStop(.85,t),s.addColorStop(1,"#633458"),n.fillStyle=s,n.fill(),n.clip(),n.strokeStyle="#492f52",n.lineWidth=23,n.stroke(),n.lineWidth=3,n.strokeStyle="#452e5366";for(const[c,l]of[[220,14],[237,56],[201,107],[158,143],[181,199],[110,248],[70,242]])n.beginPath(),n.moveTo(12,137),n.quadraticCurveTo(c*.62,136+(l-136)*.23,c,l),n.stroke();for(const[c,l,h]of[[180,48,16],[201,72,8],[173,99,5],[127,205,12],[91,220,5]])n.fillStyle="#fff3c1",n.beginPath(),n.arc(c,l,h,0,Math.PI*2),n.fill();const r=new Bs(e);r.colorSpace=He;const o=new on(.105,.129,10,8),a=o.attributes.position;for(let c=0;c<a.count;c++){const l=o.attributes.uv.getX(c);a.setXYZ(c,.105*l,.014*l*l,-a.getY(c))}return o.computeVertexNormals(),new qt(o,new ae({map:r,alphaTest:.42,side:ye,roughness:.77,emissive:i,emissiveIntensity:.12}))}function GE(i,t,e){const n=[["#76dbf2","#2483ca"],["#ffbe53","#fb6549"],["#d6a6ff","#9267e7"]],s=new ae({color:"#40293d"}),r=n.map(([h,u],f)=>{const d=new hn,A=NE(h,u),w=A.clone();w.scale.x=-1;const g=new qt(new xe(1,12,8),s);g.scale.set(.008,.008,.044),d.add(g,A,w),i.add(d);const[p,x]=[[-5.13,1.35],[-1.94,.5],[2.6,-2.15]][f],E=t.slice().sort((S,G)=>Math.hypot(S.x-p,S.z-x)-Math.hypot(G.x-p,G.z-x))[0].clone();E.y+=.028;const v=f===0?1:-1,C=(S,G,y)=>E.clone().add(new L(v*S,G,y)),m=new qe([E,C(.12,.34,.02),C(.37,.62,-.42),C(.61,.48,-.96),C(.24,.64,-1.34),C(.05,.48,-.95),C(-.08,.38,-.27),C(.03,.18,.09),E]);return{root:d,right:A,left:w,route:m,perch:E}}),o=new ve,a=78,c=new Vt(new Float32Array(a*3),3);o.setAttribute("position",c);const l=new gd(o,new On({transparent:!0,depthWrite:!1,blending:ao,uniforms:{...e,studio:In},vertexShader:`varying float shine;
      uniform highp sampler2DShadow sunDepth;
      uniform mat4 sunMatrix;
      uniform bool studio;
      void main(){
        vec4 p=modelViewMatrix*vec4(position,1.);
        gl_Position=projectionMatrix*p;
        gl_PointSize=clamp(12./max(.6,-p.z),1.,5.);
        vec3 uvz=(sunMatrix*vec4(position,1.)).xyz;
        float lit=texture(sunDepth,clamp(uvz,vec3(.001),vec3(.999)));
        if(studio)gl_PointSize*=1.+.53*lit;
        shine=(studio?.09+1.23*lit:1.)*(.26+.23*sin(position.y*9.+position.x*7.))*smoothstep(.65,2.,-p.z)*(1.-smoothstep(5.,11.,-p.z));
      }`,fragmentShader:`varying float shine;
      void main(){gl_FragColor=vec4(1.,.88,.51,shine*(1.-smoothstep(.06,.5,length(gl_PointCoord-.5))));}`}));return l.frustumCulled=!1,i.add(l),h=>{r.forEach(({root:u,right:f,left:d,route:A,perch:w},g)=>{const p=13.8+2.1*g,x=(h+[2.5,8.2,11.6][g])%p,M=ee.clamp(ee.smootherstep(x,.8,p-3),0,1),E=ee.smoothstep(x,.5,1.8)*(1-ee.smoothstep(x,p-4,p-2.65)),v=A.getTangentAt(M);u.position.copy(A.getPointAt(M)),u.position.x+=E*.09*Fi(h,w.x,w.z),u.position.y+=E*.034*Math.sin(h*4.3+g),u.rotation.set(E*v.y*.38,Math.atan2(-v.x,-v.z),E*.17*Math.sin(3*h+g),"YXZ"),f.rotation.z=ee.lerp(.94+.17*Math.sin(h*2+g),.43+.82*Math.sin(34*h+2*Math.sin(4*h)+g),E),d.rotation.z=-f.rotation.z});for(let u=0;u<a;u++){const f=u*2.39996,d=h*(.18+.04*Math.sin(u))+f,A=-1.5+4.3*Math.sin(f),w=-1.65+4.1*Math.cos(f*1.39);c.setXYZ(u,A+.36*Math.sin(d)+.16*Fi(h,A,w),.61+2.55*(u*.618%1)+.18*Math.cos(d*2),w+.27*Math.cos(d))}c.needsUpdate=!0}}function kE(i,t){const e=new on(1,1,1,4),n=e.attributes.position;for(let l=0;l<n.count;l++){const h=n.getY(l)+.5;n.setXYZ(l,n.getX(l)*.008*(1-h*h),h*.08,h*h*.019)}const s=new ze(e,new rr({side:ye}),1400);s.material.onBeforeCompile=l=>{l.uniforms.studio=In,l.vertexShader=`varying float bladeHeight;
`+l.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      bladeHeight=uv.y;`),l.fragmentShader=`uniform bool studio; varying float bladeHeight;
`+l.fragmentShader.replace("#include <opaque_fragment>",`
      if(studio){
        vec3 root=vec3(.123,.182,.031);
        vec3 tip=min(outgoingLight,vec3(.329,.443,.085));
        outgoingLight=mix(root,tip,smoothstep(.0,1.,bladeHeight)*.79);
      }
      #include <opaque_fragment>`)};const r=new me,o=new It,a=[[-5.35,1.22],[-1.81,1.24],[-5.56,.14],[-2.12,.24],[2.45,-2.02],[3.75,-1.07],[-5.4,2.13]],c=Array.from({length:s.count},(l,h)=>{const[u,f]=a[h%a.length],d=h*2.39996,A=.29*Math.sqrt(h*.4142%1),w=u+.71*A*Math.cos(d),g=f+A*Math.sin(d);return s.setColorAt(h,o.setHSL(.199+.021*Math.sin(h*3),.54,.35+.074*Math.cos(h*.83))),{x:w,z:g,y:t(w,g)-.012,a:d,size:.78+.28*Math.sin(h*3.7)}});return s.instanceMatrix.setUsage(Df),i.add(s),l=>{c.forEach(({x:h,y:u,z:f,a:d,size:A},w)=>{r.position.set(h,u,f),r.scale.setScalar(A),r.rotation.set(.18*Math.sin(d),d,-.29*Fi(l,h,f)+.19*Math.cos(d),"ZXY"),r.updateMatrix(),s.setMatrixAt(w,r.matrix)}),s.instanceMatrix.needsUpdate=!0}}function HE(i){i.onBeforeCompile=t=>{t.uniforms.studio=In,t.uniforms.frondSun={value:Cn},t.vertexShader=`varying vec3 frondNormal,frondEye;
`+t.vertexShader.replace("#include <project_vertex>",`
      #include <project_vertex>
      mat3 basis=mat3(modelMatrix)*mat3(instanceMatrix);
      vec3 scale2=vec3(dot(basis[0],basis[0]),dot(basis[1],basis[1]),dot(basis[2],basis[2]));
      frondNormal=normalize(basis*(normal/max(scale2,vec3(.00001))));
      frondEye=cameraPosition-(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;
    `),t.fragmentShader=`uniform bool studio;uniform vec3 frondSun;varying vec3 frondNormal,frondEye;
`+t.fragmentShader.replace("#include <opaque_fragment>",`
      if(studio){
        vec3 n=normalize(frondNormal),eye=normalize(frondEye);
        float facing=dot(n,frondSun);
        float back=max(0.,-facing);
        float rim=pow(1.-clamp(abs(dot(n,eye)),0.,1.),2.4);
        float wrap=smoothstep(-.36,.96,facing);
        vec2 q=vMapUv;
        float u=abs(q.x-.5),v=q.y;
        float phase=(v-.46*u-.27*u*u)*6.5;
        float rib=abs(fract(phase+.5)-.5);
        float blur=max(.022,fwidth(phase));
        float vein=(1.-smoothstep(.0,blur+.035,rib))*(1.-smoothstep(.18,.46,u));
        float mid=1.-smoothstep(.003,.012+fwidth(q.x),u);
        vec3 tint=vec3(.55,.70,.68)+wrap*vec3(.64,.49,.34)+back*vec3(.42,.30,.03);
        outgoingLight*=tint;
        outgoingLight+=vec3(.64,.71,.24)*(.33*rim+.17*mid+.095*vein)*(.32+.68*v);
        outgoingLight+=vec3(.98,.94,.68)*.19*pow(max(dot(n,normalize(eye+frondSun)),0.),14.);
      }
      #include <opaque_fragment>`)}}const yu=`
  vec2 stoneUV=probePosition.xz+probePosition.y*vec2(.36,.77);
  vec3 mineral=texture2D(map,stoneUV*1.97).rgb;
  float flour=texture2D(map,stoneUV*.57).g;
  float vein=sin(stoneUV.x*15.+stoneUV.y*24.+flour*12.+mineral.r*5.);
  float seam=smoothstep(.78,1.,vein)*(1.-smoothstep(.025,.22,fwidth(vein)));
  diffuseColor.rgb*=clamp(vec3(1.)+.65*(mineral-vec3(.86,.84,.81))+
    .48*(flour-.84)+vec3(.05,.045,.035)*seam,vec3(.76),vec3(1.18));
`;function VE(i){i.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("#include <map_fragment>",`
        #include <map_fragment>
        float damp=0.;
        if(studio){
          ${yu}
          float shore=probePosition.y+.12+.018*(flour-.75)+.012*sin(stoneUV.x*16.);
          damp=1.-smoothstep(.01,.145,shore);
          diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.84,.59,.47),.27);
          diffuseColor.rgb*=mix(vec3(1.08,1.026,1.02),vec3(.49,.61,.63),damp);
        }`).replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        roughnessFactor=mix(roughnessFactor,.24,damp);`)}}function JE(i,t,e,n){i.color.set(n?"#ffe7cb":"#fff1db"),i.intensity=n?4.65:3.89,i.shadow.radius=n?7.6:4.6,i.shadow.intensity=n?.96:.92,t.color.set(n?"#d8e6ff":"#ffeddf"),t.intensity=n?.88:.94,e.environmentIntensity=n?.71:.61}const Tu=`
float canopyNoise(vec2 p){
  vec2 cell=floor(p),f=fract(p);
  f=f*f*(3.-2.*f);
  vec4 n=fract(sin(dot(cell,vec2(37.,93.))+vec4(0.,37.,93.,130.))*4321.71);
  return mix(mix(n.x,n.y,f.x),mix(n.z,n.w,f.x),f.y);
}
vec3 gradeCove(vec3 c,vec2 uv){
  c=max(c,vec3(0.));
  float l=dot(c,vec3(.2126,.7152,.0722));
  float shade=1.-smoothstep(.035,.43,l);
  c=mix(vec3(l),c,1.025);
  c*=mix(vec3(1.06,1.016,1.012),vec3(.99,1.025,1.12),shade);
  c+=vec3(.006,.009,.016)*shade;
  vec2 q=uv-.5;
  c*=1.04-.115*smoothstep(.11,.53,dot(q,q));
  vec3 peak=max(c-.54,vec3(0.));
  return min(c,vec3(.54))+.46*(1.-exp(-peak/.46));
}`;function ec(i,t,e){const n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"));const s=new Bs(n);return s.colorSpace=He,s.anisotropy=4,s}function _u(){return ec(128,256,i=>{const t=i.createLinearGradient(0,0,128,0);t.addColorStop(0,"#fffedc"),t.addColorStop(.18,"#edf0d6"),t.addColorStop(.49,"#e2e9ca"),t.addColorStop(.51,"#f9f9dd"),t.addColorStop(.84,"#edf0d6"),t.addColorStop(1,"#fffedc"),i.fillStyle=t,i.fillRect(0,0,128,256);const e=i.createLinearGradient(0,0,0,256);e.addColorStop(0,"#fff4ba08"),e.addColorStop(.55,"#4662240c"),e.addColorStop(1,"#24481888"),i.fillStyle=e,i.fillRect(0,0,128,256),i.lineCap="round";for(const n of[-1,1])for(let s=0;s<7;s++){const r=225-s*28,o=54*Math.sin(Math.PI*(s+1)/9);i.beginPath(),i.moveTo(64,r),i.bezierCurveTo(64+n*o*.28,r-5,64+n*o*.83,r-18,64+n*o,r-38),i.strokeStyle="#46622528",i.lineWidth=3,i.stroke(),i.strokeStyle="#ffffb98a",i.lineWidth=1.3,i.stroke()}})}function Uu(){return Bu(!0)}function di(i,t,e,n){if(!n.length)return;const s=new ze(t,e,n.length),r=new ie;return n.forEach((o,a)=>{s.setMatrixAt(a,r.compose(o.position,o.rotation,o.scale)),s.setColorAt(a,o.color)}),i.add(s),s}const jr=new L(0,1,0);function Hn(i,t,e,n=new be){return{position:i,scale:new L(...t),color:new It(e),rotation:n}}function ls(i,t,e,n,s=16){const r=new qe(t),o=e>.012?14:9,a=new Nn(r,s,e,o,!1);if(e>.025){const l=a.attributes.position;for(let h=0;h<=s;h++){const u=h/s,f=r.getPointAt(u);for(let d=0;d<=o;d++){const A=h*(o+1)+d,w=1.13-.79*u+.44*Math.exp(-16*u),g=new L().fromBufferAttribute(l,A).sub(f).multiplyScalar(w).add(f);l.setXYZ(A,g.x,g.y,g.z)}}a.computeVertexNormals()}const c=new qt(a,n);return i.add(c),r}function zE(i,t,e,n){const s=[],r=[],o=[],a=[],c=[],l=[],h=[],u=[],f=gi({color:"#729338"}),d=gi({color:"#a6b951"}),A=hr("#b88b47","bark");A.emissive.setHex(3941387);const w=new gc,g=(()=>{let b=7083;return()=>(b=Math.imul(b,1664525)+1013904223>>>0,b/4294967296)})(),p=(b,P)=>new L(b,t(b,P),P),x=(b,P,N,H)=>b.clone().add(new L(P,N,H));function M(b,P,N,H,X,ht){const Et=new be().setFromEuler(new Bn(N,P,0,"YXZ"));s.push(Hn(b,[X,H,H*.65],ht,Et))}function E(b,P,N){An(b.x,b.z,P*1.72),o.push(Hn(x(b,0,P*.21,0),[P,P*.58,P*.87],N))}function v(b,P){An(b.x,b.z,P*.76);const N=["#6f942e","#7eaa41","#a5bc55","#51772a"];for(let H=0;H<8;H++){const X=P*(.74+.25*g());M(x(b,0,.025,0),H*2.4,.62+g()*.62,X,X*(.35+g()*.16),N[H%4])}}function C(b,P){An(b.x,b.z,P*.76);const N=["#7eae66","#a8c95c","#609966","#9bbb52"];for(let H=0;H<4;H++){const X=H*1.57+.31,ht=Math.sin(X),Et=Math.cos(X),j=[b,x(b,ht*.12*P,P*.33,Et*.12*P),x(b,ht*.39*P,P*.72,Et*.39*P),x(b,ht*.72*P,P*.8,Et*.72*P),x(b,ht*.81*P,P*.68,Et*.81*P)],z=ls(w,j,.015*P,d,32),F=new L(Et,0,-ht);for(let k=0;k<10;k++){const J=.21+k*.079,K=z.getTangentAt(J),et=K.clone().cross(F).normalize();for(const st of[-1,1]){const pt=z.getPointAt(J+.009*st),At=F.clone().multiplyScalar(st).addScaledVector(K,.38+.51*J).normalize(),$=At.clone().cross(et).normalize(),ut=new be().setFromRotationMatrix(new ie().makeBasis($,At,et)),dt=P*(.31-.16*J)*(.88+.13*Math.sin(3*J));r.push(Hn(pt,[P*(.127-.032*J),dt,dt*.74],N[H],ut))}}M(z.getPointAt(.94),X,1.92,P*.14,P*.073,N[H])}}function m(b,P){An(b.x,b.z,P*.76);for(let N=0;N<3;N++){const H=N*2.39+.22,X=Math.sin(H),ht=Math.cos(H),Et=P*(.74+N*.14),j=x(b,X*.27*P,Et-.085*P,ht*.27*P);ls(w,[b,x(b,X*.1*P,Et*.49,ht*.1*P),x(b,X*.19*P,Et,ht*.19*P),x(b,X*.255*P,Et-.016*P,ht*.255*P),j],.019*P,f,32);const z=new be().setFromEuler(new Bn(.12,H,-.14+N*.08));c.push(Hn(j,[P*.052,P*.042,P*.052],"#83a43c",z));const F=new L(0,-P*.103,0).applyQuaternion(z).add(j);a.push(Hn(F,[P*.126,P*.226,P*.126],N%2?"#ffc535":"#ffd740",z))}v(b,P*.56)}function S(b,P){An(b.x,b.z,P*.76);for(let N=0;N<5;N++){const H=N*2.4,X=b.x+Math.cos(H)*P*.29,ht=b.z+Math.sin(H)*P*.29;if(Math.abs(X-n(ht))<1.23||e(X,ht)<-.09)continue;const Et=p(X,ht),j=x(Et,.015,P*(.21+g()*.2),.01),z=.35+g()*.5,F=new be().setFromEuler(new Bn(z,g()*2-1,0,"YXZ"));ls(w,[Et,Et.clone().lerp(j,.48),j],.008*P,f,5),h.push(Hn(j,[P*.046,P*.028,P*.046],"#ffb62b",F));for(let k=0;k<5;k++){const J=k*Math.PI*.4+H,K=new L(Math.cos(J)*P*.064,P*.002,Math.sin(J)*P*.064).applyQuaternion(F).add(j),et=F.clone().multiply(new be().setFromAxisAngle(jr,-J)).multiply(new be().setFromAxisAngle(new L(0,0,1),.29));l.push(Hn(K,[P*.053,P*.018,P*.042],N%2?"#fff6d3":"#fff9e7",et))}}}function G(b,P){An(b.x,b.z,P*.76);const N=Math.atan2(-3.54-b.x,4.25-b.z)+.36*(g()-.5),H=(j,z,F=0)=>new L(j,z,F).multiplyScalar(P).applyAxisAngle(jr,N).add(b),X=ls(w,[H(0,-.08),H(-.09,.29),H(.03,.71),H(-.06,1.01),H(.07,1.22)],.084*P,A,26),ht=["#a8d363","#8bc99d","#d8e883","#69b689","#b0d975"];for(let j=0;j<4;j++){const z=j*Math.PI*.5;ls(w,[H(0,.22),H(.13*Math.cos(z),.065,.13*Math.sin(z)),H(.29*Math.cos(z),-.065,.29*Math.sin(z))],.047*P,A)}for(const j of[-1,1]){const z=j===1?.41:.25,F=X.getPoint(z),k=j*(.55+.12*g()),J=z+.52,K=[F,H(k*.32,z+.18),H(k*.59,J-.12)];for(let st=0;st<=26;st++){const pt=st*.27,At=.23-.0075*st;K.push(H(k-j*At*Math.cos(pt),J+At*Math.sin(pt),.04*Math.sin(pt)))}const et=ls(w,K,.048*P,A,56);for(let st=0;st<7;st++){const pt=st*.48,At=et.getPoint((2+st*1.75)/28);M(At,N+j*(st%2?.84:2.35),.54+pt*.37,P*(.38-.016*st),P*.2,ht[st%5])}}for(let j=0;j<15;j++){const z=j>8,F=P*(z?.54:.67)*(.87+g()*.24);M(X.getPoint(z?.99:.89),N+2.4*j,z?.85+g()*.29:1.42+g()*.34,F,F*.95,ht[j%5])}const Et=["#a6ce87","#8dcaac","#c6df8d","#e0b5df","#dec2ed"];for(let j=0;j<11;j++){const z=N+j*2.4,F=P*(.44+.14*Math.cos(j*13.7));M(X.getPoint(.825),z,1.84+.13*Math.sin(j),F,F*.94,Et[j*3%5])}v(b,P*.38)}C(p(-1.91,1.24),.64);for(const[b,P,N]of[[-5.11,2.69,.58],[-5.3,2.52,.75],[-1.76,2.49,.73]])if(e(b,P)>.05&&Math.abs(b-n(P))>1.22)for(let H=0;H<6;H++)M(p(b,P),2.4*H,.7+.12*H,N*(1-.052*H),N*.49,["#539c61","#93b447","#6eba80"][H%3]);m(p(-5.13,1.28),.61),C(p(-5.24,1.015),.465),v(p(-5.11,2.25),.79);const y=[[-1,2.15,.68,1],[1,1.6,.62,1],[-1,1.82,.59,2],[1,2.1,.63,2],[-1,1.13,.58,2],[1,.38,.57,2],[-1,.21,.32,0],[1,-.51,.51,1],[-1,-.74,.29,0],[1,-2.1,.61,1],[-1,-3.03,.59,2],[1,-4.37,.58,1],[-1,-4.84,.64,0],[1,-5.87,.62,2]];for(const[b,P,N,H]of y){const X=n(P)+b*(1.38+.12*g());if(Cs(X,P)||ms(X,P,.2)||e(X,P)<.02)continue;const ht=p(X,P);H===0?C(ht,N):H===1?m(ht,N):S(ht,N)}for(const[b,P,N]of[[3.61,1.56,1.02],[3.44,-1.44,1.25],[5.84,-4.36,.8],[-5.83,-3.47,1.5],[-5.25,-1.85,1.03],[-2.75,-4.74,1.14],[-5.21,4.12,.85],[1.73,4.99,1.12]])if(Ci(b,P)>.27&&!Cs(b,P)&&e(b,P)>.23&&Math.abs(b-n(P))>1.35){const H=p(b,P);[-5.25,3.44,2.72,-5.83].includes(b)?v(H,N*.52):G(H,N),E(x(H,.28,0,.2),N*.27,"#8da43d")}for(const[b,P,N]of[[2.3,2.09,.79],[2.61,.25,.64],[3.74,-1.24,.71],[1.89,-3.44,.65],[5.83,-4.03,.45],[-5.2,3.25,.58]])if(Ci(b,P)>.44&&!ms(b,P,.3)&&e(b,P)>.02){const H=p(b,P);C(H,N),m(p(b+.23,P-.25),N*.87),S(x(H,-.2,0,.23),N*.84),E(x(H,.3,0,.17),N*.46,"#6e852c")}for(const[b,P,N]of[[-.12,-.64,.27],[.22,-1.04,.24],[.3,-.53,.18],[.68,-.92,.17]])if(!ms(b,P,.21)&&e(b,P)<-.42){const H=new L(b,-.1,P);if(u.push(Hn(H,[N,.017,N*.83],"#8aab48",new be().setFromAxisAngle(jr,b*6.1))),P===-1.04){for(let X=0;X<15;X++){const ht=X*2.4,Et=X<9?.45:.97,j=X<9?.069:.036;l.push(Hn(x(H,Math.cos(ht)*j,.018+.084*Math.sin(Et),Math.sin(ht)*j),[.088,.019,.036],X%2?"#fff2cf":"#fff9e4",new be().setFromAxisAngle(jr,-ht).multiply(new be().setFromAxisAngle(new L(0,0,1),Et))))}h.push(Hn(x(H,0,.097,0),[.058,.036,.058],"#ffd34f"))}}C(p(-6.47,-.1),.54),S(p(-6.18,.06),.5),m(p(-6.35,.12),.55);for(const b of[A,f,d]){const P=w.children.flatMap(N=>N instanceof qt&&N.material===b?[N.geometry]:[]);P.length&&i.add(new qt(xn(P),b));for(const N of P)N.dispose()}const Q=new xe(1,13,9),_=gi(),I=ec(128,128,b=>{b.fillStyle="#d6dd8c",b.fillRect(0,0,128,128);for(let P=0;P<3600;P++){const N=101+Math.floor(g()*145);b.fillStyle="rgba("+N+","+(N+4)+","+N*.7+",.24)";const H=g()*128,X=g()*128;b.beginPath(),b.ellipse(H,X,.5+g()*2.3,.5+g()*1.6,0,0,Math.PI*2),b.fill()}}),R=di(i,new xe(1,24,16),new ae({roughness:.96,map:I}),o);R&&Qc(i,R,g);const T=gi({map:_u()});di(i,Uu(),T,s),di(i,Bu(!1),T,r),BE(i,t),di(i,Q,_,c),di(i,DE(),gi({vertexColors:!0,side:ye,emissive:16753428,emissiveIntensity:.13}),a),di(i,Q,_,l),di(i,Q,_,h);const O=ec(256,256,b=>{const P=b.createRadialGradient(128,128,0,128,128,128);P.addColorStop(0,"#d0df80"),P.addColorStop(.94,"#f5ffce"),P.addColorStop(1,"#fffff0"),b.fillStyle=P,b.fillRect(0,0,256,256),b.strokeStyle="#ffffed";for(let N=0;N<21;N++)b.beginPath(),b.moveTo(128,128),b.lineTo(128+Math.cos(N*.3)*124,128+Math.sin(N*.3)*124),b.stroke()});return di(i,new nn(1,1,.6,48,1,!1,.27,Math.PI*2-.32),new ae({map:O,roughness:.57}),u),h.map(b=>b.position).filter(b=>b.y>.14)}function YE(i,t,e,n,s){const r=GE(i,n,s),o=Uu(),a=[];for(let y=0;y<o.attributes.position.count;y++){const Q=o.attributes.uv.getY(y);a.push(.32+.84*Q,.42+.68*Q,.3+.35*Q)}o.setAttribute("color",new Vt(a,3));const c=new ze(o,new rr({side:ye,map:_u(),vertexColors:!0}),30);HE(c.material);const l=new me,h=[[-5.42,2.53,.77],[-1.64,2.13,.72],[-2.03,.35,.43],[1.78,-2.92,.48],[2.17,-1.53,.41]],u=h.map(([y,Q])=>new L(y,e(y,Q)-.02,Q));for(let y=0;y<30;y++)c.setColorAt(y,new It(["#98c666","#73ae64","#c2d757"][y%3]));i.add(c);const f=new on(1,1,8,10),d=f.attributes.position,A=[];for(let y=0;y<d.count;y++){const Q=d.getY(y)+.5,_=d.getX(y)*2,I=Math.sin(Math.PI*Q)**.56;d.setXYZ(y,.37*_*I,.13*_*_*I+.16*Q*Q,Q-.5),A.push(1,.42+.48*Q,.56+.4*Q)}const w=new ze(f,new rr({vertexColors:!0,side:ye}),8);f.setAttribute("color",new Vt(A,3)),w.frustumCulled=!1,i.add(w);const g=Array.from({length:3},()=>new L),p=[[-.87,-.54],[.46,-1.86],[-.18,.43],[-4.83,-.05],[-3.62,-1.43],[2.81,-3.54],[1.96,-4.92],[-4.48,-2.74]],x=p.map(([y,Q],_)=>_<3?-.103:e(y,Q)+.045),M=document.createElement("canvas");M.width=M.height=96;const E=M.getContext("2d"),v=E.createRadialGradient(48,48,0,48,48,48);v.addColorStop(0,"#fff5c9"),v.addColorStop(.22,"#ffcd65af"),v.addColorStop(.5,"#ff982447"),v.addColorStop(1,"#ff9b3200"),E.fillStyle=v,E.fillRect(0,0,96,96);const C=new Wh({map:new Bs(M),blending:ao,depthWrite:!1});t.updateMatrixWorld(!0);const m=[];t.traverse(y=>{y.name==="seed-lantern"&&m.push(y)});const S=m.map(y=>{const Q=new ud(C),_=new hn;return _.position.copy(y.localToWorld(new L(0,.22,0))),i.add(_),_.attach(y),Q.scale.setScalar(y.scale.x*.49),Q.position.copy(y.position),_.add(Q),_});function G(y){r(y);for(const Q of S){const{x:_,z:I}=Q.position;Q.rotation.z=.101*Fi(y-.45,_,I)+.029*Math.sin(3.2*y+_),Q.rotation.x=.047*Fi(y-.84,_,I)}C.opacity=.53+.055*Math.sin(y*.93);for(let Q=0;Q<c.count;Q++){const _=Math.floor(Q/6),I=Q%6,R=h[_][2]*(.74+.22*Math.sin(Q*4)),T=.107*Fi(y-.055*I,u[_].x,u[_].z)+.016*Math.cos(y*1.77+Q);l.position.copy(u[_]),l.rotation.set(.28+.13*I+T,Q*2.4,.12+T,"YXZ"),l.scale.set(R*.51,R,R),l.updateMatrix(),c.setMatrixAt(Q,l.matrix)}c.instanceMatrix.needsUpdate=!0;for(let Q=0;Q<w.count;Q++){const[_,I]=p[Q],R=16+Q*.87,T=(y+9+Q*5.32)%R,O=Math.max(0,1-T/10),b=Math.max(0,T-10),P=Math.sin(T*1.54+Q*2.1);l.position.set(_+O*(.41*P-.48+.23*Fi(y,_,I))+b*.025,x[Q]+O*(3.1+.12*P),I+.38*O*Math.cos(T*1.12)+b*.039),l.rotation.set(O*.86*P,T*.48+Q,O*.61*Math.sin(T*2+Q)),l.scale.setScalar((.087+.015*(Q%3))*ee.smoothstep(T,0,1.8)*ee.smoothstep(R-T,0,2.8)),l.updateMatrix(),w.setMatrixAt(Q,l.matrix),Q<3&&g[Q].set(_,I,T-10)}w.instanceMatrix.needsUpdate=!0}return G(0),{update:G,rings:g}}function WE(i){let t=320;function e(){return t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296}const n=new xe(1,28,20),s=n.attributes.position;for(let h=0;h<s.count;h++){const u=s.getX(h),f=s.getY(h),d=s.getZ(h),A=Math.atan2(u,d),w=1+.09*Math.cos(6*A+f*.7)+.055*Math.sin(11*A-f*1.1)-.37*f;s.setXYZ(h,u*w+.15*f,Math.sign(f)*Math.pow(Math.abs(f),.91),d*w)}n.computeVertexNormals();const r=new ze(n,new ae({roughness:.91}),160),o=new ze(new xe(1,10,8),new ae({roughness:.96}),1900);r.count=o.count=0;const a=new me;function c(h,u,f,d,A,w,g,p){a.position.set(u,f,d),a.scale.set(A,w,g),a.rotation.set(0,e()*6.28,.24*e()-.12),a.updateMatrix(),h.setMatrixAt(h.count,a.matrix),h.setColorAt(h.count++,p)}for(const[h,u,f]of[[-8,-31,.92],[-.65,-37,.48],[13,-35,1.12],[20,-27,.71],[-22,-27,.84],[32,-7,1.06],[28,14,.75],[-27,10,1.15],[2,34,.98]])for(let d=0;d<15;d++){const A=d/14,w=A*6.28*2.4,g=h+Math.cos(w)*A*f*5.2,p=u+Math.sin(w)*A*f*3.3,x=f*(.83+e()*.72)*(1.35-.6*A),M=f*(.6+3.65*(1-A)**1.25)*(.66+e()*.36);c(r,g,-.22,p,x,M+.2,x*.87,new It().setHSL(.068+e()*.04,.28,.53+e()*.13));for(let E=0;E<12;E++){const v=E*2.4,C=Math.sqrt(e())*.77,m=(.23+e()*.21)*x;c(o,g+x*C*Math.cos(v),M*(1-.64*C*C),p+x*.86*C*Math.sin(v),m,m*(.42+e()*.4),m*.92,new It().setHSL(.227+e()*.139,.39+e()*.25,.22+e()*.18))}}const l=new ze(n,o.material,180);l.count=0;for(let h=0;h<r.count;h++){const u=new ie;r.getMatrixAt(h,u);const f=new L().setFromMatrixPosition(u),d=new L().setFromMatrixScale(u);c(l,f.x,-.18,f.z,d.x*1.65,.24+d.y*.33,d.z*1.44,new It().setHSL(.265+e()*.07,.47,.27+e()*.09))}i.add(r,o,l)}const fr=te.shadowmap_pars_fragment,nc=fr.indexOf("vec2 texelSize = vec2( 1.0 ) / shadowMapSize;",fr.indexOf("float getShadow( sampler2DShadow")),hh=fr.indexOf(") * 0.2;",nc);function XE(){if(nc<0||hh<0)throw new Error("Unsupported Three.js directional shadow shader");return fr.slice(0,nc)+`
    vec2 texel=1.0/shadowMapSize;
    vec3 probe=shadowCoord.xyz;
    probe.z-=.12/36.;
    vec2 h=texel*2.4;
    float farShade=1.-.25*(
      texture(shadowMap,probe+vec3(h.x,0.,0.))+
      texture(shadowMap,probe-vec3(h.x,0.,0.))+
      texture(shadowMap,probe+vec3(0.,h.y,0.))+
      texture(shadowMap,probe-vec3(0.,h.y,0.)));
    vec2 stepUV=texel*mix(.76,shadowRadius*.5,smoothstep(.0,.68,farShade));
    if(studio){
      // Estimate separation by testing a second, deeper shadow plane.
      // Keep a small kernel at the feet and spread it under tall canopies.
      vec3 distant=shadowCoord.xyz-vec3(0.,0.,.62/36.);
      vec2 h2=4.*texel;
      float high=1.-.25*(
        texture(shadowMap,distant+vec3(h2,0.))+
        texture(shadowMap,distant-vec3(h2,0.))+
        texture(shadowMap,distant+vec3(h2.x,-h2.y,0.))+
        texture(shadowMap,distant+vec3(-h2.x,h2.y,0.)));
      stepUV=texel*(.83+2.05*farShade+2.85*high);
    }
    const float weights[5]=float[5](.075,.245,.36,.245,.075);
    shadow=0.;
    for(int row=0;row<5;row++){
      for(int col=0;col<5;col++){
        vec2 offset=vec2(float(col-2),float(row-2))*stepUV;
        shadow+=weights[row]*weights[col]*texture(shadowMap,
          vec3(shadowCoord.xy+offset,shadowCoord.z));
      }
    }
  `+fr.slice(hh+8)}const KE=XE();function jE(i){return i.replace("#include <shadowmap_pars_fragment>",KE)}const Ue=112,ni=28,oo=.16,oa=(i,t,e)=>i+Ue*(t+ni*e),uh=(i,t,e)=>i>=0&&t>=0&&e>=0&&i<Ue&&t<ni&&e<Ue;function fh(i,t,e,n){const s=Ue*Ue*ni,r=new Uint32Array(s),o=new Uint8Array(s*4);i.updateMatrixWorld(!0);const a=new L,c=new ie,l=new It;i.traverse(d=>{if(!(d instanceof qt)||d===e||!d.material.isMeshStandardMaterial)return;const A=d.geometry.attributes.position,w=d instanceof ze?d.count:1;for(let g=0;g<w;g++){l.copy(d.material.color),d instanceof ze?(d.getMatrixAt(g,c),c.premultiply(d.matrixWorld),d.instanceColor&&d.getColorAt(g,l)):c.copy(d.matrixWorld);const p=l.getHex(er);for(let x=0;x<A.count;x+=w>300?5:1){a.fromBufferAttribute(A,x).applyMatrix4(c);const M=Math.floor(a.x/oo+Ue/2),E=Math.floor(a.z/oo+Ue/2),v=Math.floor(a.y/oo+5);uh(M,v,E)&&(r[oa(M,v,E)]=d===n?a.y<0?808275:3494921:p)}}});function h(d,A,w,g,p){for(let x=1;x<=p;x++){const M=Math.round(d+x*g.x),E=Math.round(A+x*g.y),v=Math.round(w+x*g.z);if(!uh(M,E,v))break;const C=oa(M,E,v);if(r[C])return C}return-1}const u=new Float32Array(s);for(let d=0;d<s;d++)r[d]&&(u[d]=h(d%Ue,Math.floor(d/Ue)%ni,Math.floor(d/(Ue*ni)),t,24)<0?1:.19);const f=Array.from({length:40},(d,A)=>{const w=(A+.5)/20-1,g=Math.sqrt(1-w*w);return new L(g*Math.cos(2.4*A),w,g*Math.sin(2.4*A))});for(let d=0;d<Ue;d++)for(let A=0;A<Ue;A++)for(let w=0;w<ni;w++){let g=0,p=0,x=0,M=0;const E=oa(A,w,d);for(const v of f){const C=h(A,w,d,v,14);if(C<0){v.y>0&&M++;continue}const m=u[C],S=r[C];g+=m*(S>>16),p+=m*(S>>8&255),x+=m*(S&255)}o[4*E]=Math.min(255,g/14),o[4*E+1]=Math.min(255,p/14),o[4*E+2]=Math.min(255,x/14),o[4*E+3]=Math.round(255*M/20)}return Pu(o)}function Pu(i){const t=new Hh(i,Ue,ni,Ue);return t.minFilter=t.magFilter=Pe,t.needsUpdate=!0,t}function qE(i,t,e){const n=new Set;i.traverse(s=>{if(!(s instanceof qt)||!s.material.isMeshStandardMaterial||n.has(s.material))return;const r=s.material;n.add(r);const o=r.onBeforeCompile,a=r.customProgramCacheKey();r.customProgramCacheKey=()=>a+"-cove",r.onBeforeCompile=(c,l)=>{o.call(r,c,l),c.fragmentShader=jE(c.fragmentShader),c.uniforms.coveVolume={value:t},c.uniforms.studio=In,c.uniforms.studioAtlas={value:e},c.vertexShader=`varying vec3 probePosition;
`+c.vertexShader.replace("#include <project_vertex>",`
        #include <project_vertex>
        probePosition=cameraPosition+mvPosition.xyz*mat3(viewMatrix);`),c.fragmentShader=LE+`varying vec3 probePosition; uniform highp sampler3D coveVolume;
`+c.fragmentShader.replace("#include <lights_fragment_end>",`
        #include <lights_fragment_end>
        vec3 worldN=inverseTransformDirection(normal,viewMatrix);
        vec3 coord=((probePosition+worldN*.19)/${oo}+vec3(${Ue/2}.,5.,${Ue/2}.))/vec3(${Ue}.,${ni}.,${Ue}.);
        vec4 lightField=texture(coveVolume,coord);
        reflectedLight.indirectDiffuse*=.41+.59*lightField.a;
        if(studio){
          vec4 bounced=studioBounce(probePosition,worldN);
          reflectedLight.indirectDiffuse+=diffuseColor.rgb*(bounced.rgb*.72+lightField.rgb*.065);
          reflectedLight.indirectDiffuse*=mix(vec3(.47,.49,.56),vec3(1.),bounced.a);
          reflectedLight.indirectSpecular*=.54+.46*bounced.a;
        }else reflectedLight.indirectDiffuse+=diffuseColor.rgb*lightField.rgb*.26;
        reflectedLight.indirectSpecular*=.55+.45*lightField.a;`)}})}async function ZE(){if(!(typeof DecompressionStream>"u"))try{const{default:i}=await ic(async()=>{const{default:s}=await import("./indirect-BuAaE7ba.js");return{default:s}},[],import.meta.url),e=(await fetch(i)).body.pipeThrough(new DecompressionStream("gzip")),n=new Uint8Array(await new Response(e).arrayBuffer());if(n.length===Ue*Ue*ni*4)return Pu(n)}catch{}}function $E(i,t,e){const n=i.getLength(),s=i.getSpacedPoints(480),r=p=>s.findIndex(x=>x.x>=p),o=r(1.53),a=r(2.62),c=[s[o],...Array.from({length:90},(p,x)=>{const M=1.58+x*.052,E=gr(M);return new L(M,e(M,E)+.023,E)})],l=[s[0],...Array.from({length:70},(p,x)=>{const M=1.36+x*.06,E=t(M);return new L(E,e(E,M)+.023,M)})];let h,u=0;const f=new L,d=new L,A=new L;function w(p,x,M){const E=p.clone().add(x),v=M/n*480;let C=1/0,m=M,S,G=0;function y(R,T,O,b){for(let P=Math.max(0,T);P<Math.min(O,R.length-1);P++){const N=R[P];d.subVectors(R[P+1],N);const H=ee.clamp(((E.x-N.x)*d.x+(E.z-N.z)*d.z)/(d.x**2+d.z**2),0,1),X=(N.x+d.x*H-E.x)**2+(N.z+d.z*H-E.z)**2;X>=C||(C=X,A.copy(N).addScaledVector(d,H),S=R===s?void 0:R,G=P,m=(R===s?P+H:b)*n/480)}}const Q=Math.round(v);(!h||u<16)&&y(s,Q-24,Q+24,0),Math.abs(v-o)<24&&y(c,0,c.length,o),v<24&&y(l,0,l.length,0),h=S,u=G;const _=h===l?.76:h===c?.52:m*480/n>=a?.13:A.x>1.45?.3:A.x>-3.28?.48:.68;f.subVectors(E,A),f.y=0;const I=A.clone().add(f.clampLength(0,_));return(h||A.x<-3.58)&&(I.y=e(I.x,I.z)+.023),p.add(I.sub(p).clampLength(0,x.length())),m}function g(p,x,M){const E=h?h[u]:i.getPointAt(x/n);if(p.distanceTo(E)<=M){if(p.copy(E),!h)return!1;u===0?h=void 0:u--}else p.add(f.subVectors(E,p).setLength(M));return!0}return{step:w,rejoin:g}}function tw(i,t,e){const n=(z,F=0,k=0,J=0)=>{const K=new hn;return z.add(K),K.position.set(F,k,J),K},s=n(i),r=n(s),o=n(r,0,.805,0),a=new xe(1,24,16),c=new Map;function l(z,F,k,J,K,et){c.has(F)||c.set(F,new ae({color:F,roughness:.68,normalMap:Gi("cloth"),normalScale:new lt(.28,.28)}));const st=new qt(k,c.get(F));return z.add(st),st.position.set(J,K,et),st}function h(z,F,k,J,K,et,st,pt){const At=l(z,F,a,k,J,K);return At.scale.set(et,st,pt),At}function u(z,F,k,J,K,et,st,pt,At){return l(z,F,new sn(et,st,pt,4,At),k,J,K)}function f(z,F,k,J){const K=new qe(J.map(([et,st,pt])=>new L(et,st,pt)));return l(z,F,new Nn(K,20,k,8),0,0,0)}const d="#ae603b",A="#ff8724",w="#ce5922",g="#44866d",p="#ffce70",x="#efcca1";h(o,d,0,0,-.014,.146,.148,.14),h(o,d,0,-.035,-.15,.021,.016,.019),f(o,"#652e27",.004,[[-.028,-.061,-.139],[0,-.071,-.136],[.028,-.061,-.139]]),h(o,"#321f22",0,.069,.021,.174,.148,.168);const M=new xe(1,28,18),E=M.attributes.position;for(let z=0;z<E.count;z++){const F=E.getX(z),k=E.getY(z),J=E.getZ(z),K=7*Math.atan2(J,F)+5*k,et=1+.12*Math.cos(K)+.044*Math.cos(K*2);E.setXYZ(z,F*et+.14*Math.sin(k*4),k,J*et)}M.computeVertexNormals();const v=new ze(M,new vc({roughness:.5,sheen:.5,sheenColor:11957320,normalMap:Gi("hair"),normalScale:new lt(.54,.54)}),120),C=new me;let m=0;for(let z=0;z<6;z++){const F=[16,21,20,17,12,5][z];for(let k=0;k<F;k++){const J=k*2*Math.PI/F+z*1.73,K=z*.31-.12,et=.035+.013*(.5+.5*Math.sin(k*31+z*13));C.position.set(.161*Math.sin(J)*Math.cos(K),.045+.15*Math.sin(K)-.09*Math.cos(J)*Math.max(0,1-z*.32),.016+.16*Math.cos(J)*Math.cos(K)),C.scale.set(et,et*1.14,et),C.rotation.set(J*.31,K+k,.69*Math.sin(k)),C.updateMatrix(),v.setMatrixAt(m,C.matrix),v.setColorAt(m++,new It(["#4b3025","#342125","#563128","#472725"][(k+z)%4]))}}v.count=m,o.add(v),h(r,d,0,.68,0,.067,.087,.066),u(r,A,0,.515,0,.31,.332,.224,.087),h(r,w,0,.651,.025,.179,.072,.141),h(r,A,0,.669,.032,.166,.053,.13),u(r,w,0,.37,0,.303,.035,.213,.017),u(r,p,0,.5,-.112,.009,.25,.007,.003);const S=n(r,0,.53,.149);S.scale.set(.94,.92,1),f(S,"#c79451",.009,[[-.041,.12,0],[-.029,.154,0],[.029,.154,0],[.041,.12,0]]),f(S,"#a1c397",.003,[[-.109,.075,.082],[-.106,.017,.082],[0,.001,.083],[.106,.017,.082],[.109,.075,.082]]),u(S,g,0,0,0,.255,.273,.136,.052),u(S,"#619f7e",0,.059,.045,.252,.137,.074,.036),u(S,"#488b69",0,-.078,.055,.195,.068,.057,.02),f(S,p,.004,[[0,.023,.084],[0,.05,.085],[.007,.083,.084]]);const G=[],y=[-1,1].map(z=>{const F=z*.054;h(o,d,z*.143,-.016,0,.026,.034,.021),G.push(h(o,"#251922",F,-.01,-.144,.014,.019,.009)),G.push(h(o,"#fff8de",F-.003,-.005,-.152,.004,.005,.003)),h(o,"#41241d",F,.024,-.138,.023,.006,.005).rotation.z=z*.09;const k=n(r,z*.149,.596);k.rotation.z=.12*z,h(k,A,0,-.091,0,.058,.14,.067),h(k,w,0,-.208,0,.049,.027,.055),h(k,d,0,-.244,-.004,.035,.038,.036);for(let et=0;et<4;et++)h(k,d,z*.005,-.27,-.027+et*.016,.016,.024+.004*Math.sin(et),.01);f(k,p,.003,[[z*.037,-.2,.025],[z*.049,-.181,.02],[z*.049,-.154,.008]]);for(const et of[-1,1])h(k,p,z*.048,-.17+.012*et,.019+et*.011,.007,.017,.006).rotation.x=et*.68;h(k,d,-z*.02,-.235,-.036,.017,.028,.016);const J=n(r,z*.076,.368);h(J,x,0,-.091,0,.071,.134,.078);const K=n(J,0,-.17);h(K,x,0,-.045,0,.062,.093,.068),u(K,"#764169",0,-.124,-.02,.12,.112,.183,.045),h(K,"#ac658a",0,-.079,0,.067,.031,.068),u(K,"#713d28",0,-.176,-.022,.128,.039,.19,.017),f(K,p,.003,[[0,-.154,.071],[0,-.13,.072],[.009,-.107,.069]]);for(const et of[-1,1])h(K,p,.013*et,-.127+.006*et,.071,.006,.013,.004).rotation.z=-et*.69;f(r,g,.016,[[z*.104,.551,.14],[z*.123,.647,.056],[z*.12,.645,-.071],[z*.108,.56,-.106],[z*.14,.435,-.075]]),u(S,"#ba743d",z*.083,-.029,.084,.024,.088,.012,.005),u(S,p,z*.083,-.028,.092,.033,.026,.009,.004),u(S,"#7a502a",z*.083,-.028,.098,.019,.012,.003,.001),f(S,"#a0bf88",.0035,[[z*.104,.09,.053],[z*.117,.025,.063],[z*.117,-.081,.055],[z*.096,-.116,.051],[z*.043,-.129,.044]]),f(r,p,.003,[[z*.064,.369,.107],[z*.105,.393,.105],[z*.126,.419,.091]]);for(let et=0;et<3;et++)h(r,p,z*(.086+.016*et),.385+.012*et,.111-et*.006,.007,.014,.004).rotation.z=.44*z;return h(S,p,z*.016,.063+z*.009,.084,.009,.023,.004).rotation.z=-z*.78,{side:z,arm:k,leg:J,shin:K}}),Q=[1.3,.98,.55,.12,-.35,-.65].map(z=>{const F=ee.lerp(t(z),-3.87,ee.smoothstep(z,-.65,1.08));return new L(F,e(F,z)+.023,z)});Q.push(new L(-3.8,.36,-.95),new L(-3.36,.36,-1.18));const _=new qe([...Q,...QE(),...vE()]);_.arcLengthDivisions=1e3;const I=_.getLength(),R=$E(_,t,e);let T=!1,O=0,b=0,P=1;function N(z,F){P=z,o.rotation.set(0,0,0),r.rotation.x=r.rotation.z=S.rotation.x=0,r.scale.y=1,G.forEach((K,et)=>K.scale.y=et%2?.005:.019);const k=b/I;s.position.copy(_.getPointAt(k));const J=_.getTangentAt(k).multiplyScalar(z);s.rotation.y=Math.atan2(-J.x,-J.z),z>0&&(s.rotation.y+=1.43*ee.smoothstep(k,.976,1)),H(b*10,F,z,k===0)}function H(z,F,k,J=!1){r.position.y=F?.011*Math.sin(z)**2:0,r.rotation.y=F?.055*Math.sin(z):0,S.rotation.z=F?.04*Math.sin(z):0;for(const{side:K,arm:et,leg:st,shin:pt}of y){const At=F?K*Math.sin(z)*k:J?K*.52:0,$=F?Math.max(0,K*Math.cos(z))*.54:0;et.rotation.x=-At*.39,st.rotation.x=At*.45+$*.45,pt.rotation.x=-$}}N(1,!1);function X(z){return _.getPointAt(ee.clamp((b+z*P)/I,0,1)).sub(s.position)}function ht(z,F,k=!1){T=!0;const J=s.position.clone();if(k){if(!R.rejoin(s.position,b,z.length())){T=!1;return}}else b=R.step(s.position,z,b);const K=s.position.clone().sub(J);if(O+=K.length(),K.lengthSq()>1e-9){const et=Math.atan2(-K.x,-K.z)-s.rotation.y;s.rotation.y+=Math.atan2(Math.sin(et),Math.cos(et))*(1-Math.exp(-F*16))}o.rotation.set(0,0,0),r.rotation.x=0,r.scale.y=1,H(O*10,K.lengthSq()>1e-9,1)}function Et(z,F){if(T&&(ht(new L(z,0,0),F,!0),T))return!1;const k=s.rotation.y,J=z>0?I-b:b;z*=.32+.68*ee.smoothstep(J,0,.45),b=ee.clamp(b+z,0,I);const K=b===0||b===I;if(N(Math.sign(z),!K),!K){const et=s.rotation.y-k;s.rotation.y=k+Math.atan2(Math.sin(et),Math.cos(et))*(1-Math.exp(-F*13));const st=X(.22).y;r.rotation.x=-.33*st,o.rotation.x=.46*st,r.rotation.z=.024*Math.cos(b*10),S.rotation.x=.028*Math.sin(b*20-.6)}return K}function j(z){const F=Math.sin(z*1.69),k=Math.sin(z*.65)*(.5+.5*Math.sin(z*.93));r.scale.y=1+.008*F,o.rotation.set(-.042+.038*Math.cos(.83*z),.26*k,.037*Math.sin(1.22*z)),S.rotation.z=.008*F;const J=1-.95*Math.exp(-Math.pow((z%5.37-3.21)/.066,2));G.forEach((K,et)=>K.scale.y=(et%2?.005:.019)*J)}return{root:s,move:Et,steer:ht,idle:j,lookAhead:()=>X(.63),stop:()=>T?H(0,!1,1):N(P,!1),atEnd:()=>!T&&b===I,atStart:()=>!T&&b===0}}function ew(i,t,e,n){const s=new Oi(1,1),r=new Sn(1,1,{type:Dn,depthTexture:s}),o=new gc,a={value:4},c={value:!1},l={value:null},h=new On({uniforms:{sunDepth:l,sunMatrix:{value:n},focus:a,closeLens:c,studio:In,cinematic:e,clock:t,eyeMatrix:{value:i.matrixWorld},inverseLens:{value:i.projectionMatrixInverse},base:{value:r.texture},depthMap:{value:s},near:{value:i.near},far:{value:i.far}},vertexShader:`
      varying vec2 screen;
      void main(){ screen=uv; gl_Position=vec4(position.xy,0.,1.); }`,fragmentShader:`
      varying vec2 screen;
      uniform sampler2D base,depthMap;
      uniform bool cinematic,studio,closeLens;
      ${yc}
      ${Tu}
      uniform float near,far,clock,focus;
      uniform mat4 eyeMatrix,inverseLens,sunMatrix;
      uniform highp sampler2DShadow sunDepth;
      // Integrate lit air along the visible ray up to the first opaque surface.
      float shafts(vec3 world){
        vec3 ray=world-cameraPosition;
        float reach=min(length(ray),13.);
        vec3 stepRay=normalize(ray)*(reach/12.);
        // Stagger ray samples on a stationary screen pattern to break up bands.
        float jitter=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))));
        vec3 samplePoint=cameraPosition+(.22+.56*jitter)*stepRay;
        float sum=0.;
        for(int i=0;i<12;i++){
          vec3 uv=(sunMatrix*vec4(samplePoint,1.)).xyz;
          float height=1.-smoothstep(1.1,4.7,samplePoint.y);
          float light=texture(sunDepth,clamp(uv,vec3(.001),vec3(.999)));
          float canopy=1.-smoothstep(2.2,4.9,abs(samplePoint.x-1.));
          sum+=light*height*smoothstep(.18,.62,samplePoint.y)*(.68+.67*canopy);
          samplePoint+=stepRay;
        }
        return sum*reach/144.;
      }
      float distanceAt(float z){return near*far/(far-z*(far-near));}
      void main(){
        float z=texture2D(depthMap,screen).r;
        gl_FragDepth=z;
        vec3 c=texture2D(base,screen).rgb;
        if(z<1.){
          float d=distanceAt(z);
          vec2 size=vec2(textureSize(base,0));
          vec2 tap=vec2(studio?.55:.42)/size;
          vec3 soft=(texture2D(base,screen+tap).rgb+texture2D(base,screen-tap).rgb+texture2D(base,screen+vec2(tap.x,-tap.y)).rgb+texture2D(base,screen-vec2(tap.x,-tap.y)).rgb)*.25;
          // Smooth high-contrast silhouettes while retaining fine mineral grain.
          float edgeContrast=length(c-soft)/(.18+length(c));
          c=mix(c,soft,studio?mix(.13,.56,smoothstep(.075,.43,edgeContrast)):.29);
          if(studio){
            // Smooth along the local edge, preserving the contrast across it.
            float greyEdge=dot(c,vec3(.213,.715,.072));
            vec2 gradient=vec2(dFdx(greyEdge),dFdy(greyEdge));
            if(edgeContrast>.085){
              vec2 tangent=vec2(-gradient.y,gradient.x)/max(length(gradient),.001);
              vec2 stepUV=tangent*.74/size;
              vec3 along=.5*(texture2D(base,screen+stepUV).rgb+texture2D(base,screen-stepUV).rgb);
              c=mix(c,along,.33*smoothstep(.085,.38,edgeContrast));
            }
            // Reduce contrast in fine vegetation without blurring its outline.
            float foliage=smoothstep(.025,.14,c.g-max(c.b,c.r*.88));
            c=mix(c,soft,.34*foliage*(1.-smoothstep(.22,.58,edgeContrast)));
          }
          // Defocus in reciprocal depth. Keep a broad focal band on the path,
          // isolate blossoms at close range and leave the overhead map sharp.
          if(cinematic && focus<15.){
            float close=1.-smoothstep(1.,3.4,focus);
            float error=abs(1./max(.25,d)-1./max(.25,focus));
            float coc=smoothstep(.16-.12*close,.56+.38*close,error);
            if(studio){
              float delta=1./max(.25,d)-1./max(.25,focus);
              float falloff=delta<0.?.235:.40;
              coc=smoothstep(mix(.108,.13,close),mix(falloff,.85,close),error);
              // Hold the flower bed in focus and let the far bank fall away.
              if(closeLens && delta<0.)coc=smoothstep(.145,.53,error);
            }
            float radiusPx=coc*min(5.,size.y*(studio?.0065:.0055));
            if(radiusPx>.35){
              vec3 sum=c*.65;
              float weights=.65;
              vec2 dir=vec2(1.,0.);
              for(int j=0;j<12;j++){
                vec2 st=screen+dir*radiusPx*sqrt((float(j)+.5)/12.)/size;
                float neighbour=distanceAt(texture2D(depthMap,st).r);
                // Exclude nearer silhouettes from the blurred background.
                float w=smoothstep(.65,.94,neighbour/d);
                sum+=texture2D(base,st).rgb*w;
                weights+=w;
                dir=mat2(-.73737,.67549,-.67549,-.73737)*dir;
              }
              c=mix(c,sum/weights,smoothstep(.35,1.4,radiusPx));
            }
          }
          vec2 radius=clamp(.115*size.y/d,4.,42.)/size;
          float blocked=0.;
          // Sample each direction in pairs to avoid darkening flat slopes.
          vec2 v=vec2(.14,.04);
          for(int i=0;i<8;i++){
            vec2 delta=v*radius;
            float a=d-distanceAt(texture2D(depthMap,screen+delta).r);
            float b=d-distanceAt(texture2D(depthMap,screen-delta).r);
            float w=1.-smoothstep(.11,.5,max(abs(a),abs(b)));
            blocked+=smoothstep(.003,.065,a+b)*w;
            v=mat2(.362,.932,-.932,.362)*v*(1.+1./float(i+1));
          }
          // Wider neighbourhood for grounding the feet, posts and shoreline.
          float contact=0.;
          vec2 ring=vec2(1.,0.);
          for(int i=0;i<6;i++){
            vec2 offset=ring*radius*1.7;
            float a=d-distanceAt(texture2D(depthMap,screen+offset).r);
            float b=d-distanceAt(texture2D(depthMap,screen-offset).r);
            contact+=smoothstep(.016,.18,a+b)*(1.-smoothstep(.26,.79,max(abs(a),abs(b))));
            ring=mat2(.866,.5,-.5,.866)*ring;
          }
          if(cinematic){
            if(studio){
              // Tight bilateral contact shade at pebbles and plant bases.
              float gap=0.;
              for(int k=0;k<4;k++){
                vec2 delta=ring*min(radius*.38,vec2(4.)/size);
                float h=d-distanceAt(texture2D(depthMap,screen+delta).r);
                gap+=smoothstep(.004,.038,h)*(1.-smoothstep(.04,.115,h));
                ring=vec2(-ring.y,ring.x);
              }
              c*=exp(-gap*vec3(.048,.045,.036));
            }
            // Retain crisp contacts while softening broader ambient shade.
            c*=exp(-blocked*vec3(.092,.095,.093)*(studio?.82:1.)-contact*vec3(.027,.03,.034));
          }else c*=exp(-blocked*vec3(.071,.079,.084)-contact*vec3(.037,.045,.052));
          // Slow moving pools of warm sunlight, anchored in world space.
          vec4 view=inverseLens*vec4(screen*2.-1.,z*2.-1.,1.);
          vec3 world=(eyeMatrix*vec4(view.xyz/view.w,1.)).xyz;
          vec2 p=world.xz+vec2(.82,.13)*world.y;
          float drift=clock*.19;
          float veil=sin(p.x*1.7+sin(p.y*1.55+drift)+drift)+cos(p.y*2.1-p.x*.47-drift*.71);
          float warmth=smoothstep(-.5,1.8,veil)*(1.-smoothstep(8.,22.,d));
          if(cinematic){
            vec2 leaf=world.xz-vec2(.82,.13)*world.y;
            float patches=canopyNoise(leaf*1.18+vec2(.13*sin(drift),.08*cos(drift)));
            float flecks=canopyNoise(leaf*4.1+vec2(.13*sin(drift*2.),.16*cos(drift)));
            float sunlit=smoothstep(.38,.78,patches*.71+flecks*.29);
            float nearField=1.-smoothstep(10.,24.,d);
            c*=mix(vec3(1.),mix(vec3(.94,.958,.997),vec3(1.17,1.115,1.06),sunlit),nearField);
            c+=vec3(.018,.011,.005)*sunlit*nearField*(studio?.35:1.);
          }else{
          c*=mix(vec3(.98,.99,1.),vec3(1.105,1.063,1.012),warmth);
          c+=vec3(.018,.011,.005)*warmth;
          }
          float grey=dot(c,vec3(.2126,.7152,.0722));
          if(!cinematic)c=mix(vec3(grey),c,1.085)*vec3(1.055,1.012,1.);
          // A small halo around the brightest sunlit edges.
          vec2 spread=vec2(3.5)/size;
          vec3 radiance=vec3(0.);
          for(int j=0;j<6;j++){
            vec3 sampleLight=texture2D(base,screen+ring*spread).rgb;
            if(studio){
              float luma=dot(sampleLight,vec3(.213,.715,.072));
              radiance+=min(sampleLight,vec3(1.65))*smoothstep(.68,1.5,luma);
            }else radiance+=min(max(sampleLight-.84,vec3(0.)),vec3(1.5));
            ring=mat2(.5,.866,-.866,.5)*ring;
          }
          if(studio){
            float lowAir=1.-smoothstep(.2,4.,world.y);
            // Preserve local contrast across the full island. Separate only the horizon.
            float air=1.-exp(-(.006+.004*lowAir)*max(0.,d-16.));
            c=mix(c,mix(vec3(.43,.69,.94),vec3(.67,.79,.89),lowAir),min(.145,air));
            float mist=shafts(world)*(1.-smoothstep(12.,18.,focus));
            c+=vec3(.023,.018,.009)*mist*smoothstep(.04,.38,grey);
            c+=radiance*vec3(.010,.009,.007)*(1.-.7*smoothstep(.38,1.,grey));
            c=studioPrint(c,screen);
          }else if(cinematic){
            c+=radiance*vec3(.022,.018,.013);
            c=gradeCove(c,screen);
          }else{
          c+=radiance*vec3(.015,.012,.008);
          // Ease back bright paving and pale wood without darkening the shade.
          float exposure=mix(1.045,.93,smoothstep(.12,.86,grey));
          c=pow(max(c,vec3(0.)),vec3(1.035))*exposure;
          vec3 peak=max(c-.55,vec3(0.));
          c=min(c,vec3(.55))+.45*(1.-exp(-peak/.45));
          }
        }
        gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
      }`}),u=new qt(new on(2,2),h);return u.frustumCulled=!1,u.renderOrder=-2,o.add(u),{scene:o,target:r,focus:a,sunDepth:l,closeLens:c}}const dh={type:"change"},Tc={type:"start"},Fu={type:"end"},qr=new mc,Ah=new Jn,nw=Math.cos(70*ee.DEG2RAD),Fe=new L,an=2*Math.PI,fe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},aa=1e-6;class iw extends l0{constructor(t,e=null){super(t,e),this.state=fe.NONE,this.target=new L,this.cursor=new L,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ds.ROTATE,MIDDLE:ds.DOLLY,RIGHT:ds.PAN},this.touches={ONE:us.ROTATE,TWO:us.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new L,this._lastQuaternion=new be,this._lastTargetPosition=new L,this._quat=new be().setFromUnitVectors(t.up,new L(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Il,this._sphericalDelta=new Il,this._scale=1,this._panOffset=new L,this._rotateStart=new lt,this._rotateEnd=new lt,this._rotateDelta=new lt,this._panStart=new lt,this._panEnd=new lt,this._panDelta=new lt,this._dollyStart=new lt,this._dollyEnd=new lt,this._dollyDelta=new lt,this._dollyDirection=new L,this._mouse=new lt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=rw.bind(this),this._onPointerDown=sw.bind(this),this._onPointerUp=ow.bind(this),this._onContextMenu=dw.bind(this),this._onMouseWheel=lw.bind(this),this._onKeyDown=hw.bind(this),this._onTouchStart=uw.bind(this),this._onTouchMove=fw.bind(this),this._onMouseDown=aw.bind(this),this._onMouseMove=cw.bind(this),this._interceptControlDown=Aw.bind(this),this._interceptControlUp=pw.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=fe.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(dh),this.update(),this.state=fe.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){const e=this.object.position;Fe.copy(e).sub(this.target),Fe.applyQuaternion(this._quat),this._spherical.setFromVector3(Fe),this.autoRotate&&this.state===fe.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=an:n>Math.PI&&(n-=an),s<-Math.PI?s+=an:s>Math.PI&&(s-=an),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Fe.setFromSpherical(this._spherical),Fe.applyQuaternion(this._quatInverse),e.copy(this.target).add(Fe),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=Fe.length();o=this._clampDistance(a*this._scale);const c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){const a=new L(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;const l=new L(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=Fe.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(qr.origin.copy(this.object.position),qr.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(qr.direction))<nw?this.object.lookAt(this.target):(Ah.setFromNormalAndCoplanarPoint(this.object.up,this.target),qr.intersectPlane(Ah,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>aa||8*(1-this._lastQuaternion.dot(this.object.quaternion))>aa||this._lastTargetPosition.distanceToSquared(this.target)>aa?(this.dispatchEvent(dh),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?an/60*this.autoRotateSpeed*t:an/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Fe.setFromMatrixColumn(e,0),Fe.multiplyScalar(-t),this._panOffset.add(Fe)}_panUp(t,e){this.screenSpacePanning===!0?Fe.setFromMatrixColumn(e,1):(Fe.setFromMatrixColumn(e,0),Fe.crossVectors(this.object.up,Fe)),Fe.multiplyScalar(t),this._panOffset.add(Fe)}_pan(t,e){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;Fe.copy(s).sub(this.target);let r=Fe.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(an*this._rotateDelta.x/e.clientHeight),this._rotateUp(an*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(an*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-an*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(an*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-an*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(an*this._rotateDelta.x/e.clientHeight),this._rotateUp(an*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new lt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function sw(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function rw(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function ow(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Fu),this.state=fe.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function aw(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case ds.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=fe.DOLLY;break;case ds.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=fe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=fe.ROTATE}break;case ds.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=fe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=fe.PAN}break;default:this.state=fe.NONE}this.state!==fe.NONE&&this.dispatchEvent(Tc)}function cw(i){switch(this.state){case fe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case fe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case fe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function lw(i){this.enabled===!1||this.enableZoom===!1||this.state!==fe.NONE||(i.preventDefault(),this.dispatchEvent(Tc),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Fu))}function hw(i){this.enabled!==!1&&this._handleKeyDown(i)}function uw(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case us.ROTATE:if(this.enableRotate===!1){this.state=fe.NONE;break}this._handleTouchStartRotate(i),this.state=fe.TOUCH_ROTATE;break;case us.PAN:if(this.enablePan===!1){this.state=fe.NONE;break}this._handleTouchStartPan(i),this.state=fe.TOUCH_PAN;break;default:this.state=fe.NONE}break;case 2:switch(this.touches.TWO){case us.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=fe.TOUCH_DOLLY_PAN;break;case us.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=fe.TOUCH_DOLLY_ROTATE;break;default:this.state=fe.NONE}break;default:this.state=fe.NONE}this.state!==fe.NONE&&this.dispatchEvent(Tc)}function fw(i){switch(this._trackPointer(i),this.state){case fe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case fe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case fe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case fe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=fe.NONE}}function dw(i){this.enabled!==!1&&i.preventDefault()}function Aw(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function pw(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function gw(i,t,e){const n=[];for(let s=0;s<i.length;s++){const r=i[s],o=i[(s+1)%i.length],a=r.dot(t)-e,c=o.dot(t)-e;a<=0&&n.push(r),a<0!=c<0&&n.push(r.clone().lerp(o,a/(a-c)))}return n}function ph(i,t,e,n,s,r=!1){const o=r?.81:1.14,a=r?1.32:-6.57,c=r?6.45:6.6,l=r?11:27,h=r?p=>-gr(p):n,u=[];let f=349;const d=()=>(f=Math.imul(1664525,f)+1013904223>>>0,f/4294967296),A=["#eac09f","#e7aa91","#ffbd9f","#f0caa3","#dfb194","#e9baa4","#ffd7af"],w=A.map(()=>[]);for(let p=0;p<l;p++){const x=(r?2:3)+(p%4===1?0:1);for(let M=0;M<x;M++)u.push(new lt(-o+(M+.5)*o*2/x+(d()-.5)*.28,a+(p+.5)*(c-a)/l+(d()-.5)*.37+M%2*.13))}let g=0;for(const p of u){const x=h(p.y)+p.x;if((r?e(p.y,-x):e(x,p.y))<.38)continue;let M=[new lt(-o,a),new lt(o,a),new lt(o,c),new lt(-o,c)];for(const R of u){if(R===p)continue;const T=R.clone().sub(p);if(M=gw(M,T,T.dot(p.clone().lerp(R,.5))),M.length<3)break}if(M.length<3)continue;const E=M.map(R=>{const T=p.clone().lerp(R,.818);return new lt(h(T.y)+T.x-x,-(T.y-p.y))}),v=new iu,C=.39+d()*.09;for(let R=0;R<E.length;R++){const T=E[(R+E.length-1)%E.length],O=E[R],b=E[(R+1)%E.length],P=O.clone().lerp(T,C),N=O.clone().lerp(b,C);R===0?v.moveTo(P.x,P.y):v.lineTo(P.x,P.y),v.quadraticCurveTo(O.x,O.y,N.x,N.y)}v.closePath();const m=new xc(v,{depth:.016+d()*.006,bevelEnabled:!0,bevelSize:.031,bevelThickness:.019,bevelSegments:5,curveSegments:5});m.rotateX(-Math.PI*.5);const S=m.getAttribute("position"),G=m.getAttribute("uv"),y=new Float32Array(S.count*2),Q=g++%9===4,_=Math.sin(p.y*8)*.9,I=Math.min(...M.map((R,T)=>{const O=M[(T+1)%M.length].clone().sub(R);return Math.abs(O.cross(p.clone().sub(R)))/Math.max(1e-4,O.length())}));for(let R=0;R<S.count;R++){const T=S.getX(R),O=S.getZ(R),b=x+T,P=p.y+O,N=r?P:b,H=r?-b:P;S.setXYZ(R,N,S.getY(R)+t(N,H)-.025,H),G.setXY(R,N*.82,H*.82),Q&&I>.104?(y[2*R]=(Math.cos(_)*T-Math.sin(_)*O)/I,y[2*R+1]=(Math.sin(_)*T+Math.cos(_)*O)/I):y[2*R]=2}m.setAttribute("stamp",new gn(y,2)),m.computeVertexNormals(),m.clearGroups(),w[Math.floor(d()*A.length)].push(m)}for(const[p,x]of w.entries()){if(!x.length)continue;const M=xn(x),E=new qt(M,new ae({color:A[p],map:s,normalMap:Gi("stone"),normalScale:new lt(.67,.67),roughness:.71}));E.material.onBeforeCompile=v=>{v.vertexShader=`attribute vec2 stamp; varying vec2 leaf;
`+v.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 leaf=stamp;`),v.fragmentShader=`varying vec2 leaf;
`+v.fragmentShader.replace("#include <map_fragment>",`
          #include <map_fragment>
          if(studio){
            ${yu}
            diffuseColor.rgb*=vec3(1.04,1.015,.965);
          }`).replace("#include <opaque_fragment>",`
        if(studio){
          float bevel=1.-smoothstep(.5,.992,worldN.y);
          outgoingLight*=1.-.21*bevel;
          outgoingLight+=vec3(.10,.066,.034)*bevel*max(0.,dot(worldN,vec3(.82,.4,.35)));
        }
        if(abs(leaf.x)<.78){
          vec2 q=leaf;
          q.y+=.085*sin(q.x*5.);
          float stem=abs(q.y)+max(abs(q.x)-.62,0.);
          for(int i=0;i<4;i++){
            float signY=i%2==0?1.:-1.;
            vec2 petal=vec2(q.x+.48-.23*float(i),q.y*signY);
            float h=clamp((petal.x+petal.y)*1.83,0.,1.);
            float rim=abs(abs(petal.x-petal.y)-.119*sin(3.14159*h));
            stem=min(stem,rim+max(0.,abs(petal.x+petal.y-.273)-.273));
          }
          outgoingLight*=1.-.35*(1.-smoothstep(.009,.044,stem));
        }
        #include <opaque_fragment>`)},i.add(E),x.forEach(v=>v.dispose())}}function gh(i,t,e,n,s=!1){const r=new ae({color:"#e7b395",roughness:.94});r.onBeforeCompile=o=>{o.vertexShader=`varying vec3 curb;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 curb=position;`),o.fragmentShader=`varying vec3 curb;
`+o.fragmentShader.replace("#include <opaque_fragment>",`
      float joint=abs(fract(curb.z*2.35+.12*sin(curb.x*5.))-.5);
      float speckle=fract(sin(dot(floor(curb.xz*400.),vec2(12.9,78.2)))*43758.54);
      outgoingLight*=(.90+.16*speckle)*(.62+.38*smoothstep(.0,.026,joint));
      #include <opaque_fragment>`)};for(const o of[-1,1]){let a=[];const c=()=>{if(a.length>2){const l=new qe(a);i.add(new qt(new Nn(l,Math.max(12,a.length*3),.048,16,!1),r))}a=[]};for(let l=0;l<64;l++){const h=s?1.32+l*5.13/63:-6.42+l*.201,u=o*((s?.828:1.158)+.012*Math.sin(h*4.3)),f=s?h:n(h)+u,d=s?gr(h)+u:h;if(s&&o<0&&f<2.88||!s&&o<0&&d>-2.85&&d<-.57){c();continue}if(ms(f,d,.09)||e(f,d)<.25){c();continue}a.push(new L(f,t(f,d)+.012,d))}c()}}const mr=`
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float noise(vec2 p){
  vec2 i=floor(p),f=fract(p);vec2 u=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),u.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1)),u.x),u.y);
}
float riverCenter(float z){return .96*sin(z*.285)+.36*sin(z*.69+1.2);}
float riverWidth(float z){return 1.70+.29*sin(z*.35+1.1)+.19*cos(z*.72);}
float islandEdge(vec2 p){
  return (1.-length(vec2((p.x+.42)/8.4,(p.y+.48)/8.04)))*8.
    +2.15*smoothstep(-.5,2.,p.x)*smoothstep(4.8,7.,-p.y)+.95*smoothstep(5.,8.,-p.x)+.47*sin(p.x*.67+p.y*.52)+.21*cos(p.x*1.23-p.y*.63);
}
float innerBank(vec2 p){
  float z=min(p.y,1.42);
  return length(vec2((p.x-riverCenter(z))*.94,max(0.,p.y-z)*.91))-riverWidth(z)+max(0.,-p.x)*.085;
}
${hE}
float pathCenter(float z){return -3.84+.56*sin(z*.55)+.27*sin(z*1.25)-.47*smoothstep(-.55,1.45,z);}
float distanceToBank(vec2 p){
  float a=innerBank(p), b=islandEdge(p);
  float corner=max(.96-abs(a-b),0.);
  return min(a,b)-corner*corner/(4.*.96);
}
vec3 air(vec3 c, float distanceToEye){return mix(c,vec3(.27,.58,.76),1.-exp(-.004*distanceToEye));}
`,mw=`
varying vec3 positionWorld;
varying vec3 normalWorld;
void main(){
  positionWorld=(modelMatrix*vec4(position,1.)).xyz;
  normalWorld=normalize(mat3(modelMatrix)*normal);
  gl_Position=projectionMatrix*viewMatrix*vec4(positionWorld,1.);
}`,Be=ee.smoothstep,Eo=i=>.96*Math.sin(i*.285)+.36*Math.sin(i*.69+1.2),_c=i=>1.7+.29*Math.sin(i*.35+1.1)+.19*Math.cos(i*.72),Ew=(i,t)=>(1-Math.hypot((i+.42)/8.4,(t+.48)/8.04))*8+2.15*Be(i,-.5,2)*Be(-t,4.8,7)+.95*Be(-i,5,8)+.47*Math.sin(i*.67+t*.52)+.21*Math.cos(i*1.23-t*.63);function ww(i,t){const e=Math.min(t,1.42);return Math.hypot((i-Eo(e))*.94,Math.max(0,t-e)*.91)-_c(e)+Math.max(0,-i)*.085}function ln(i,t){const e=ww(i,t),n=Ew(i,t),s=Math.max(.96-Math.abs(e-n),0);return Math.min(e,n)-s*s/(4*.96)}const cn=i=>-3.84+.56*Math.sin(i*.55)+.27*Math.sin(i*1.25)-.47*Be(i,-.55,1.45);function wn(i,t){const e=ln(i,t),n=ee.lerp(-1.17,.36,Be(e,-2,.86)),s=Be(e,.36,2.6),r=(.17*Math.sin(i*.41+t*.2)+.15*Math.cos(t*.68-i*.23)+.23*Math.sin(i*.32+t*.24))*s,o=(.58*Math.exp(-((i-4.8)**2+(t+3)**2)/7)+.51*Math.exp(-((i-5.4)**2+(t-1)**2)/2.7)+.34*Math.exp(-((i+5.8)**2+(t+2.6)**2)/3.4))*s,a=n<-.12?-.12+(n+.12)*.59:n,c=.12*Math.sin(t*2.2+i*.4)*Math.cos(i*2.7-t*.65)+.045*Math.sin(t*5.1+i*2.4),l=a+r+o+(.063*Math.sin(t*.9+i*1.3)+c)*Be(e,-.27,1.05),h=(1-Be(Math.abs(i-cn(t)),1.17,1.88))*Be(e,.02,.68)*Be(6.88-Math.abs(t),0,1);if(i>.35){const u=.54+.045*Be(i,2.25,4.65),f=Be(t-gr(i),.76,1.42)*(1-Be(t,-.9,.62))*Be(i,.62,1.7)*(1-Be(i,5.3,6.6)),d=Be(i,.62,1.72)*(1-Be(i,5.32,6.15))*Be(-t,3.7,4.48)*(1-Be(-t,7.46,8.58)),A=ee.lerp(ee.lerp(l,Math.min(l,.195+.04*Math.sin(3*i+t)),f),.524,d),w=1-Be(Ci(i,t),.07,.86);return lh(i,t,ee.lerp(A,u,w))}return lh(i,t,ee.lerp(Cs(i,t)?Math.min(.28,l):l,.34+.036*Math.cos(t*1.25),h))}const Lu=`
  uniform sampler2D rootShade;
  vec3 meadow(vec3 lit,vec2 p){
    float shade=texture2D(rootShade,p/18.+.5).r;
    float patchTone=noise(p*1.68+.47*noise(p*3.7));
    float warm=smoothstep(.12,.91,patchTone);
    vec3 leaf=mix(vec3(.175,.31,.047),vec3(.332,.428,.049),warm);
    float exposure=.54+.58*smoothstep(.035,.64,lit.g);
    return mix(leaf*exposure,lit,.16)*(1.-vec3(.49,.39,.28)*shade);
  }
  vec3 softPile(vec3 lit,vec2 p){
    float fold=sin(5.1*p.x+2.7*p.y)*cos(4.2*p.y-1.7*p.x);
    float sun=smoothstep(.08,.74,lit.g);
    vec3 velvet=mix(vec3(.123,.192,.014),vec3(.29,.424,.044),sun);
    return mix(lit,velvet,.62)*(.97+.095*fold);
  }
`,Iu=new ae({roughness:.89}),Mw=lE();Iu.onBeforeCompile=i=>{i.uniforms.rootShade={value:Rs},i.uniforms.grassFibre={value:Mw},i.uniforms.filmTurf=Vn,i.vertexShader=`varying vec3 groundPoint;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 groundPoint=position;`),i.fragmentShader=`uniform sampler2D grassFibre; uniform bool filmTurf;
`+mr+Lu+`varying vec3 groundPoint;
`+i.fragmentShader.replace("#include <color_fragment>",`
  vec2 p=groundPoint.xz;
  float d=distanceToBank(p), large=noise(p*.46), detail=noise(p*19.), grain=noise(p*116.);
  float grassMask=smoothstep(-.22,.41,d+(large-.47)*.48+noise(p*4.7)*.19);
  float moisture=1.-smoothstep(-.39,.36,d);
  vec3 sand=mix(vec3(.57,.39,.22),vec3(.49,.31,.15),moisture*.44);
  sand*=.83+.18*detail+.12*grain;
  vec3 grass=mix(vec3(.115,.224,.018),vec3(.32,.46,.048),large*.79+detail*.18);
  grass*=.82+.22*noise(p*3.1)+.09*detail+.06*grain;
  float center=pathCenter(p.y);
  float edge=min(abs(p.x-center)-1.14,trailDistance(p));
  float pathEdge=edge+.91+.075*noise(p*3.8);
  vec3 tile=vec3(.73,.456,.344)*(.88+.17*detail+.12*grain);
  vec3 color=mix(sand,grass,grassMask);
  float pathEnds=smoothstep(-6.8,-5.58,p.y)*(1.-smoothstep(5.10,6.68,p.y));
  color=mix(color,tile,(1.-smoothstep(.94,1.015,pathEdge))*pathEnds*smoothstep(.16,.59,d));
  float border=abs(edge-.021);
  color*=1.-.36*exp(-16.*border)*pathEnds;
  color*=.46+.54*smoothstep(-.22,.47,d);
  diffuseColor.rgb=color;
  `).replace("#include <opaque_fragment>",`
    vec3 bed=softPile(outgoingLight,groundPoint.xz);
    if(filmTurf){
      vec2 tuftUV=groundPoint.xz;
      float fibres=texture2D(grassFibre,tuftUV*1.12).r-.5;
      float nap=texture2D(grassFibre,mat2(.79,.61,-.61,.79)*tuftUV*.59).r-.5;
      bed=meadow(outgoingLight,tuftUV)*(.98+.44*fibres+.25*nap);
    }
    outgoingLight=mix(outgoingLight,bed,grassMask*smoothstep(.97,1.1,pathEdge));
    #include <opaque_fragment>`)};const Vn={value:!0},Ai=new On({uniforms:{studio:In,cinematic:Vn,bridgeEnds:{value:bE},floorDepth:{value:null},unproject:{value:new ie},time:{value:0},sun:{value:Cn},reflected:{value:null},substrate:{value:null},screenSize:{value:new lt(1,1)}},vertexShader:mw,fragmentShader:`
varying vec3 positionWorld;
uniform float time;
uniform vec3 sun;
uniform bool studio;
uniform bool cinematic;
${yc}
${Tu}
uniform vec4 bridgeEnds;
uniform vec3 rings[3];
uniform sampler2D substrate, reflected, floorDepth;
uniform mat4 unproject;
uniform vec2 screenSize;
${mr}
float wave(vec2 p){
  p+=vec2(sin(p.y*1.12+p.x*.34),sin(p.x*.89-p.y*.44))*.23;
  return sin(dot(p,vec2(2.6,1.4))+time*1.50)*.030
       + sin(dot(p,vec2(-1.7,3.6))+time*2.0)*.020
       + sin(dot(p,vec2(6.9,.72))+time*2.4)*.009
       + sin(dot(p,vec2(1.4,-9.1))+time*2.7)*.005;
}
float lightNet(vec2 p){
  vec2 q=p+vec2(sin(p.y*2.7+time*.65),cos(p.x*2.5-time*.72))*.33;
  float s=sin(q.x*7.+sin(q.y*2.2))+sin(q.y*7.1+sin(q.x*2.5));
  return pow(1.-min(1.,abs(s)*.66),7.);
}
void main(){
  vec2 p=positionWorld.xz;
  float d=distanceToBank(p);
  if(d>.78)discard;
  float depth=1.-smoothstep(-2.16,.38,d);
  float ocean=1.-smoothstep(-6.7,-.5,islandEdge(p));
  vec3 n=normalize(vec3(wave(p-vec2(.04,0))-wave(p+vec2(.04,0)),.08,wave(p-vec2(0,.04))-wave(p+vec2(0,.04))));
  vec3 eye=normalize(cameraPosition-positionWorld);
  n.xz+=vec2(noise(p*vec2(12.,19.)+time*.5)-.5,noise(p*vec2(10.,24.)-time*.45)-.5)*.086;
  for(int i=0;i<3;i++){
    vec3 ring=rings[i];
    if(ring.z>0. && ring.z<4.8){
      vec2 delta=p-ring.xy;
      float r=length(delta);
      float front=r-.24*ring.z;
      float fade=smoothstep(0.,.28,ring.z)*(1.-smoothstep(.4,4.8,ring.z));
      n.xz+=.079*delta/max(.001,r)*cos(46.*front)*exp(-56.*front*front)*fade;
    }
  }
  n=normalize(n);

  vec2 uv=clamp(gl_FragCoord.xy/screenSize+n.xz*(.003+depth*.014),vec2(.002),vec2(.998));
  float z=texture2D(floorDepth,uv).r;
  if(z<gl_FragCoord.z){
    uv=gl_FragCoord.xy/screenSize;
    z=texture2D(floorDepth,uv).r;
  }
  vec4 hit=unproject*vec4(vec3(uv,z)*2.-1.,1.);
  vec3 floorPos=hit.xyz/hit.w;
  float column=clamp(positionWorld.y-floorPos.y,0.,1.4);
  vec2 bed=floorPos.xz+column*sun.xz*.48;
  vec3 refracted=texture2D(substrate,uv).rgb;
  vec2 lightField=mix(p+n.xz*.11,bed,.31);
  float caustics=lightNet(lightField*1.29)*.55+lightNet(lightField*2.53+.84)*.24;
  vec3 absorption=exp(-vec3(4.4,1.82,1.49)*(column+.08));
  vec3 shallows=refracted*absorption+vec3(.002,.39,.36)*(1.-absorption);
  shallows+=vec3(1.,1.06,.64)*caustics*exp(-1.78*column);
  vec3 blue=mix(vec3(.002,.322,.314),vec3(.008,.325,.68),ocean);
  vec3 color=mix(shallows,blue,mix(smoothstep(.40,1.,depth)*.31,1.,ocean));
  vec3 mirror=reflect(-eye,n);
  vec3 reflection=mix(vec3(.48,.68,.72),vec3(.17,.43,.66),smoothstep(.05,.68,mirror.y));
  reflection+=.14*noise(mirror.xz*7.+mirror.y*2.);
  vec2 screen=gl_FragCoord.xy/screenSize;
  vec2 reflectedUv=vec2(screen.x,1.-screen.y)+n.xz*vec2(.096,.24);
  vec3 shore=texture2D(reflected,clamp(reflectedUv,.002,.998)).rgb;
  reflection=mix(shore,reflection,ocean);
  vec2 ripple=p+vec2(sin(4.7*p.y+time)+sin(p.x*3.-time),sin(p.x*5.3+p.y*2.+time))*.076;
  float stripes=noise(ripple*vec2(8.,15.)+vec2(time*.27,time*.92)+1.5*n.xz);
  stripes=.64*stripes+.36*noise(ripple.yx*vec2(20.,12.)+vec2(-time*.47,time*.64));
  float fresnel=.038+.99*pow(1.-max(0.,dot(eye,n)+.25*(stripes-.52)),2.8);
  color*=.43+.57*smoothstep(.0,.63,depth);
  // Broad occlusion beneath the deck and along the shaded edge of the stream.
  vec2 span=normalize(bridgeEnds.zw-bridgeEnds.xy);
  vec2 delta=p-bridgeEnds.xy;
  float side=abs(dot(delta,vec2(-span.y,span.x)));
  float deckShade=(1.-smoothstep(.48,1.68,side))*step(0.,dot(delta,span))*step(dot(delta,span),length(bridgeEnds.zw-bridgeEnds.xy));
  color*=mix(vec3(1.),vec3(.34,.51,.55),deckShade);
  reflection*=mix(vec3(1.),vec3(.56,.79,.87),deckShade);
  color=mix(color,reflection,clamp(fresnel,0.,1.));
  color=mix(color,vec3(.009,.40,.68),.44*ocean);
  float gloss=smoothstep(.68,.88,stripes+.32*n.z);
  color+=vec3(.59,.86,.93)*gloss*(1.-ocean)*(.072+.28*pow(1.-eye.y,2.));
  float spark=pow(max(0.,dot(n,normalize(eye+sun))),185.);
  spark+=smoothstep(.125,.235,dot(n.xz,vec2(.28,-1.)))*smoothstep(.47,.72,noise(p*9.+time*.22));
  color+=vec3(.93,.78,.50)*spark*mix(.46,.22,ocean)*(.25+.75*noise(p*5.6+time*.12));
  float shoreline=d+.22+sin(p.y*.9+p.x*1.3)*.11;
  float foam=smoothstep(.32,.88,noise(p*8.+vec2(0,time*.42)))*exp(-24.*abs(shoreline+wave(p)*1.5));
  float wash=exp(-7.*abs(shoreline+.33+sin(time*.73+p.y*.47)*.10))*smoothstep(.44,.82,noise(p*6.3));
  color=mix(color,vec3(.66,.87,.76),foam*.45+wash*ocean*.28);
  color=air(color,length(cameraPosition-positionWorld));
  if(studio){
    vec3 pool=color*vec3(.79,1.055,1.12)+vec3(.0,.015,.02)*(1.-ocean);
    pool=mix(pool,pool*vec3(.73,.91,.96),deckShade*.64);
    pool+=vec3(.98,.87,.68)*spark*(1.-ocean)*.18;
    color=studioPrint(pool,screen);
  }else if(cinematic)color=gradeCove(color*vec3(.965,1.04,1.035),gl_FragCoord.xy/screenSize);
  gl_FragColor=vec4(color,1.);
  #include <colorspace_fragment>
}`}),xw=new On({side:rn,depthWrite:!1,uniforms:{studio:In,sun:{value:Cn}},vertexShader:"varying vec3 ray;void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`
varying vec3 ray;
uniform bool studio;
uniform vec3 sun;
${mr}
void main(){
  vec3 r=normalize(ray);
  vec3 color=mix(vec3(.55,.79,.85),vec3(.056,.40,.91),smoothstep(-.015,.31,r.y));
  if(studio)color=mix(vec3(.62,.82,.97),vec3(.095,.455,.98),smoothstep(-.035,.35,r.y));
  vec2 p=r.xz / max(.035,r.y+.08);
  float cloud=noise(p*.53+vec2(7.,4.))* .61 + noise(p*1.14+32.)*.28+noise(p*2.1)*.11;
  vec2 billow=vec2(atan(r.x,-r.z),r.y)*vec2(6.,9.);
  float lumps=noise(billow)*.52+noise(billow*2.15)*.27+noise(billow*4.7)*.14+noise(billow*10.)*.07;
  cloud=mix(cloud,lumps,.77);
  float fade=smoothstep(.0,.075,r.y);
  color=mix(color,vec3(.94,.95,.88),smoothstep(.502,.65,cloud)*fade*.9);
  color+=vec3(.62,.44,.22)*pow(max(0.,dot(r,sun)),55.)*.72;
  gl_FragColor=vec4(color,1.);
  #include <colorspace_fragment>
}`}),mh={leaf:{eye:[2.28,7.62,-3.24],aim:[2.71,5.65,-5.11]},bend:{eye:[-2.84,1.213,1.005],aim:[-2.265,.636,-.028]},garden:{eye:[-5.83,.972,1.65],aim:[-5.19,.669,1.16]},path:{eye:[-4.18,2.09,4.64],aim:[-1.35,1.02,-3.2]},library:{eye:[-3.28,2.84,2.03],aim:[-6.32,2.25,-1.94]},treehouse:{eye:[.1,3.83,.39],aim:[3.1,2.29,-6.35]},shore:{eye:[-1.95,1.31,2.69],aim:[1.19,-.64,-3.94]},map:{eye:[7.75,20,11.3],aim:[0,0,0]}},Re=document.querySelector("#viewport"),Pi=matchMedia("(prefers-reduced-motion: reduce)");function Bi(i){return()=>(i=Math.imul(1664525,i)+1013904223>>>0,i/4294967296)}function dr(i,t){const e=wn(i,t);if(Dc(i,t)||Ci(i,t)<.09||So(i,t,.13))return e;const n=Be(Math.abs(i-cn(t)),1.21,1.51)*Be(ln(i,t),-.12,.39),s=Math.sin(5.1*i+2.7*t)*Math.cos(4.2*t-1.7*i),r=Math.sin(9.8*i-3.3*t)*Math.sin(7.8*t+2.6*i);return e+n*(.047+.041*s+.019*r)}function vw(){const i=new on(26,26,280,280);i.rotateX(-Math.PI*.5);const t=i.attributes.position;for(let e=0;e<t.count;e++){const n=t.getX(e),s=t.getZ(e);t.setY(e,dr(n,s))}return i.computeVertexNormals(),new qt(i,Iu)}function Cw(i){const t=Bi(524),e=new Float32Array(21);e.set([-.02,0,0,.02,0,0,-.016,.29,.018,.014,.29,.018,-.01,.53,.1,.009,.53,.1,-.005,.71,.208]);const n=new ve;n.setAttribute("position",new gn(e,3)),n.setIndex([0,1,2,1,3,2,2,3,4,3,5,4,4,5,6]),n.computeVertexNormals();const s=134e3,r=new ze(n,new ae({color:16777215,roughness:1,side:ye}),s);r.material.onBeforeCompile=h=>{h.uniforms.rootShade={value:Rs},h.uniforms.filmTurf=Vn,h.vertexShader=`varying float tip;
`+h.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 tip=position.y;`),h.fragmentShader=mr+Lu+`uniform bool filmTurf; varying float tip;
`+h.fragmentShader.replace("#include <opaque_fragment>",`
      float fibre=smoothstep(.0,.72,tip);
      if(filmTurf){
        // Let fine blades merge with the bed beyond the flower border.
        float nearBlade=1.-smoothstep(1.8,6.2,length(vViewPosition));
        float sheen=mix(.99, .71+.53*fibre,nearBlade);
        outgoingLight=meadow(outgoingLight,probePosition.xz)*sheen
          +vec3(.027,.024,.008)*nearBlade*fibre*fibre;
      }else{
      float edge=pow(1.-abs(dot(normal,normalize(vViewPosition))),3.);
      outgoingLight=softPile(outgoingLight,probePosition.xz)*(.82+.32*fibre)
        +vec3(.065,.061,.018)*edge*fibre;
      }
      #include <opaque_fragment>`),h.fragmentShader=h.fragmentShader.replace("#include <normal_fragment_begin>",`
      #include <normal_fragment_begin>
      normal=normalize(mix(normal,mat3(viewMatrix)*vec3(0.,1.,0.),.86));`)};const o=new me,a=new It;let c=0;for(let h=0;h<37e3&&c<104993;h++){const u=-8.5+t()*17,f=-8.4+t()*16.8,d=ln(f,u);if(Dc(f,u)||Ci(f,u)<.09||Cs(f,u)||So(f,u,.07)||d<-.26+t()*.32||Math.abs(u)<6.55&&Math.abs(f-cn(u))<1.17+t()*.08)continue;const A=.5+.5*Math.sin(f*4+u*2.1)*Math.cos(u*3.7-f),w=.04+A*.044+Math.pow(t(),3)*.034,g=t();for(let p=0;p<7;p++){const x=f+(t()-.5)*.22,M=u+(t()-.5)*.22;o.position.set(x,dr(x,M)-.012,M),o.rotation.set(0,t()*6.28,(t()-.5)*.54),o.scale.set(.33+t()*.23,w*(.66+t()*.49),w*.95),o.updateMatrix(),a.setHSL(.195+g*.012+A*.022,.62+t()*.12,.183+t()*.026+A*.033),r.setMatrixAt(c,o.matrix),r.setColorAt(c++,a)}}const l=Bi(383);for(const[h,u]of[[-5.31,1.19],[-1.91,1.24]])for(let f=0;f<12800&&c<s;f++){const d=h+1.48*(l()-.5),A=u+1.56*(l()-.5),w=1-Be(Math.hypot(d-h,A-u),.4,.74);if(l()>w||Math.abs(d-cn(A))<1.245||ln(d,A)<.12||Cs(d,A))continue;o.position.set(d,dr(d,A)-.009,A),o.rotation.set(0,l()*6.28,(l()-.5)*.65);const g=Math.sin(d*22+A*7)*Math.sin(A*16-d*6);o.scale.set(.13+.08*l(),.052+.034*l()+.013*g,.058),o.updateMatrix(),a.setHSL(.194+.023*l(),.61,.2+.058*l()),r.setMatrixAt(c,o.matrix),r.setColorAt(c++,a)}return r.count=c,i.add(r),r}function Ou(){const i=document.createElement("canvas");i.width=i.height=384;const t=i.getContext("2d"),e=Bi(24013),n=t.createImageData(384,384);for(let r=0;r<n.data.length;r+=4){const o=224+Math.round(e()*31);n.data.set([o,o,o,255],r)}t.putImageData(n,0,0),t.fillStyle="rgba(88,69,49,.13)";for(let r=0;r<1150;r++){const o=.2+e()*1.16;t.beginPath(),t.ellipse(e()*384,e()*384,o,o*.5,e()*Math.PI,0,Math.PI*2),t.fill()}for(let r=0;r<750;r++){const o=e()*384,a=e()*384,c=1+e()**3*24,l=t.createRadialGradient(o,a,0,o,a,c);l.addColorStop(0,e()<.58?"rgba(255,244,221,.39)":"rgba(175,107,75,.15)"),l.addColorStop(1,"rgba(245,209,166,0)"),t.fillStyle=l,t.fillRect(o-c,a-c,c*2,c*2)}const s=new Bs(i);return s.wrapS=s.wrapT=ws,s.colorSpace=He,s.anisotropy=4,s}let Ei;function Sw(i){const t=Bi(783),e=new xe(1,20,14),n=e.getAttribute("position");for(let c=0;c<n.count;c++){const l=n.getX(c),h=n.getY(c),u=n.getZ(c),f=1+Math.sin(l*7.4+u*2.1)*Math.sin(h*5.2+u*4.8)*.061;n.setXYZ(c,l*f,h*f,u*f)}e.computeVertexNormals();const s=new ze(e,new ae({color:16777215,roughness:.68,map:Ei??=Ou(),normalMap:Gi("stone"),normalScale:new lt(.57,.57)}),760);VE(s.material);const r=new me,o=new It;let a=0;for(let c=0;c<1500&&a<440;c++){const l=c%3===0,h=t()*Math.PI*2,u=l?-.45+Math.sin(h)*(7.26+t()*.7):-7.3+t()*10.75,f=c%2===0?-1:1,d=l?-.42+Math.cos(h)*(7.72+t()*.53):Eo(Math.min(u,1.42))+f*(_c(Math.min(u,1.42))-.56+t()*.72),A=ln(d,u);if(Ci(d,u)<.21||So(d,u,.08)||A<-.55||A>.51||Math.abs(u)<6.4&&Math.abs(d-cn(u))<1.19)continue;const w=.044+Math.pow(t(),2.4)*.254;An(d,u,w*1.85),r.position.set(d,wn(d,u)-w*.06,u),r.scale.set(w*(1+t()*.52),w*(.42+t()*.35),w*(.73+t()*.45)),r.rotation.set(t()*.2,t()*6.28,t()*.25),r.updateMatrix(),o.setHSL(.065+t()*.068,.15+t()*.15,.52+t()*.22),s.setMatrixAt(a,r.matrix),s.setColorAt(a++,o)}for(let c=0;c<420&&a<630;c++){const l=-7.8+t()*12.5,h=Eo(Math.min(l,1.42))+(t()-.5)*4,u=ln(h,l);if(u>-.44||u<-1.49)continue;const f=.044+Math.pow(t(),1.6)*.205,d=Math.min(wn(h,l)+f*.34,-.14-f*.62);r.position.set(h,d,l),r.rotation.set(t()*.25,t()*6.28,t()*.28),r.scale.set(f*(1+t()*.36),f*.62,f*(.72+t()*.31)),r.updateMatrix(),o.setHSL(.1+t()*.09,.13+t()*.24,.38+t()*.26),s.setMatrixAt(a,r.matrix),s.setColorAt(a++,o)}s.count=a,i.add(s)}function Bw(i){const t=new xe(1,20,14),e=t.getAttribute("position");for(let c=0;c<e.count;c++){const l=e.getX(c),h=e.getY(c),u=e.getZ(c),f=1+.061*Math.sin(l*6+u*4)*Math.sin(u*7+h*3);e.setXYZ(c,l*f,h*f,u*f)}t.computeVertexNormals();const n=new ze(t,new ae({color:16777215,roughness:.96,map:Ei,bumpMap:Ei,bumpScale:.006}),78);n.material.onBeforeCompile=c=>{c.fragmentShader=mr+c.fragmentShader.replace("#include <opaque_fragment>",`
      vec2 moss=vMapUv*vec2(218.,104.);
      float tufts=noise(moss)*.52+noise(moss*.24)*.33+noise(moss*2.)*.15;
      float fuzz=pow(1.-abs(dot(normal,normalize(vViewPosition))),2.);
      outgoingLight*=.81+.34*tufts;
      outgoingLight+=vec3(.12,.135,.023)*fuzz;
      if(studio){
        float tuftLight=smoothstep(-.34,.84,dot(worldN,vec3(.63,.75,.18)));
        outgoingLight*=mix(vec3(.62,.78,.67),vec3(1.21,1.16,.88),tuftLight);
        outgoingLight+=vec3(.23,.24,.042)*tuftLight*fuzz*(.55+tufts);
      }
      #include <opaque_fragment>`)};const s=Bi(882),r=new me,o=new It;let a=0;for(let c=0;c<490&&a<78;c++){const l=-7.07+s()*12.23,h=s()<.5?-1:1,u=Eo(Math.min(l,1.42))+h*(_c(Math.min(l,1.42))+-.22+s()*.55);if(Ci(u,l)<.23||So(u,l,.18)||ln(u,l)<-.1||ln(u,l)>1||Math.abs(u-cn(l))<1.39)continue;const f=.085+Math.pow(s(),1.8)*.3;An(u,l,f*1.85),r.position.set(u,wn(u,l)-f*.08,l),r.rotation.set(0,s()*6.28,0),r.scale.set(f*(.87+s()*.36),f*(.44+s()*.34),f*(.76+s()*.41)),r.updateMatrix(),o.setHSL(.191+s()*.042,.62+s()*.19,.31+s()*.095),n.setMatrixAt(a,r.matrix),n.setColorAt(a++,o)}n.count=a,i.add(n),Qc(i,n,Bi(104))}async function Dw(){const i=new iE({antialias:!0,powerPreference:"high-performance"});i.shadowMap.enabled=!0,i.shadowMap.type=zs,i.shadowMap.autoUpdate=!1,i.shadowMap.needsUpdate=!0;const t=new PE;i.domElement.setAttribute("aria-hidden","true"),Re.append(i.domElement);const e=new gc,n=new pc("#bbe0ff",.018);e.fog=n;const s=oE(e,Cn),r=new du("#fff1db",3.89);r.position.copy(Cn).multiplyScalar(30),r.castShadow=!0,r.shadow.mapSize.set(2048,2048),Object.assign(r.shadow.camera,{left:-9,right:9,bottom:-9,top:9,near:12,far:48}),r.shadow.camera.updateProjectionMatrix(),r.shadow.normalBias=.008,r.shadow.bias=-1e-4,r.shadow.radius=4.6,r.shadow.intensity=.92,e.add(r);const o=new qt(new xe(120,32,18),xw);o.renderOrder=-1,e.add(o);const a=vw();e.add(a),Ei=Ou(),ph(e,wn,ln,cn,Ei),gh(e,wn,ln,cn),ph(e,wn,ln,cn,Ei,!0),gh(e,wn,ln,cn,!0);const c=new qt(new on(200,200).rotateX(-Math.PI*.5),Ai);c.position.y=-.12;const l=new dn(52,1,.08,180),h={value:0},{scene:u,target:f,focus:d,sunDepth:A,closeLens:w}=ew(l,h,Vn,r.shadow.matrix);Ai.uniforms.substrate.value=f.texture,Ai.uniforms.floorDepth.value=f.depthTexture,u.add(c),Sw(e);const g=Cw(e);Bw(e),_E(e,wn,ln,cn,Bi(535));const p=zE(e,wn,ln,cn);if(UE(e,dr,cn,Ei,Bi(4711)),yE(e,Ei),RE(e),new URLSearchParams(location.search).has("bake")){Object.assign(window,{coveBake:fh(e,Cn,g,a).image.data});return}const x=await ZE()??fh(e,Cn,g,a),M=tw(e,cn,wn),E=await FE().catch(ft=>(console.warn("Studio lighting unavailable",ft),null));OE(M.root),qE(e,x,E),e.traverse(ft=>{ft instanceof qt&&ft.material.isMeshStandardMaterial&&(ft.receiveShadow=!0,ft.castShadow=ft!==g&&!ft.userData.fibres)}),WE(e);const v=kE(u,dr);v(0);const C=YE(u,e,wn,p,{sunDepth:A,sunMatrix:{value:r.shadow.matrix}}),m=M.root.clone(),S=new rr({colorWrite:!1,depthWrite:!1});m.traverse(ft=>{ft instanceof qt&&(ft.material=S)});const G=[],y=[];M.root.traverse(ft=>G.push(ft)),m.traverse(ft=>y.push(ft)),e.add(m),u.add(M.root),u.environment=e.environment;const Q=r.clone(),_=s.clone();Q.shadow=r.shadow,u.add(Q,_),Ai.uniforms.rings={value:C.rings};const I=new dn,R=new Sn(1,1,{type:Dn}),T=new Jn(new L(0,1,0),.12);Ai.uniforms.reflected.value=R.texture;const O=new iw(l,i.domElement);O.enableDamping=!0,O.enablePan=!1,O.minDistance=2.62,O.maxDistance=40,O.minPolarAngle=.73,O.maxPolarAngle=Math.PI*.471;const b=new L,P=new L;let N=!0,H=!1;const X=new L,ht=new L;let Et=0,j=1;const z=document.querySelectorAll("[data-look]");function F(ft){In.value=ft==="studio"&&!!E,Vn.value=ft!=="original",JE(r,s,e,Vn.value),n.density=In.value?0:.018,In.value&&IE(r,s,e),Q.color.copy(r.color),Q.intensity=r.intensity,_.color.copy(s.color),_.intensity=s.intensity,u.environmentIntensity=e.environmentIntensity;const U=In.value?"studio":Vn.value?"cinematic":"original";for(const B of z)B.disabled=B.dataset.look==="studio"&&!E,B.setAttribute("aria-pressed",String(B.dataset.look===U));i.shadowMap.needsUpdate=!0,N=!0}for(const ft of z)ft.onclick=()=>F(ft.dataset.look);const k=new URLSearchParams(location.search);F(k.has("original")?"original":k.has("cinematic")?"cinematic":"studio");const J=document.querySelector("#walk");let K=0,et=0,st=1;function pt(){K&&(K=0,M.stop(),J.textContent="Continue",N=!0,i.shadowMap.needsUpdate=!0)}function At(ft){w.value!==ft&&(w.value=ft,Re.clientWidth&&Re.clientHeight&&we(Re.clientWidth,Re.clientHeight))}function $(ft){mt(),!(ft===1&&M.atEnd()||ft===-1&&M.atStart())&&(O.minDistance=2.62,Gt=!1,At(!1),Jt=!1,et=0,st=K=ft,H=!1,J.textContent="Stop",document.querySelectorAll("[data-view]").forEach(U=>U.setAttribute("aria-pressed","false")))}J.onclick=()=>K?pt():$(st);const ut=sE(document.querySelector("#stick"));let dt=!1,vt=!1;function mt(){ut.reset(),vt&&(M.stop(),N=!0),vt=dt=!1}window.addEventListener("blur",pt);let Gt=!1;function Ut(ft,U){if(mt(),Gt=ft==="leaf",pt(),At(ft==="bend"||ft==="leaf"),O.minDistance=.83,b.set(...mh[ft].eye),P.set(...mh[ft].aim),ft==="path"&&Re.clientWidth/Re.clientHeight<.82&&(b.set(-3.86,1.89,4.62),P.set(-3.15,.54,-3.08)),(ft==="bend"||ft==="leaf")&&b.sub(P).multiplyScalar(Math.max(1,.76*Re.clientHeight/Re.clientWidth)).add(P),ft==="library"||ft==="treehouse"){const B=Math.max(1,.88*Re.clientHeight/Re.clientWidth);b.sub(P).multiplyScalar(B).add(P)}ft==="map"&&Re.clientWidth/Re.clientHeight<.72&&b.multiplyScalar(1.31),H=U&&!Pi.matches,X.copy(l.position),ht.copy(O.target),Et=0,j=ee.clamp(.68+.074*X.distanceTo(b),.74,1.9),H||(O.minDistance=ft==="garden"||ft==="bend"?.83:2.62,l.position.copy(b),O.target.copy(P),O.update()),N=!0;for(const B of document.querySelectorAll("[data-view]"))B.setAttribute("aria-pressed",String(B.dataset.view===ft))}let Jt=!1;O.addEventListener("start",()=>{Gt=!1,H=!1,K&&(Jt=!0)}),O.addEventListener("change",()=>{N=!0}),Ut(k.has("leaf")?"leaf":k.has("bend")?"bend":k.has("garden")?"garden":new URLSearchParams(location.search).has("treehouse")?"treehouse":new URLSearchParams(location.search).has("library")?"library":"path",!1);const Kt=document.querySelector("#water");let Yt=Pi.matches;const Y=document.querySelector("#study"),de=document.querySelector("#quiet");function Xt(ft){ft&&(mt(),pt(),H=!1),O.enabled=!ft,Y.classList.toggle("quiet",ft),de.setAttribute("aria-pressed",String(ft)),ft||de.focus({preventScroll:!0})}de.onclick=()=>Xt(!0),Re.addEventListener("click",()=>{O.enabled||Xt(!1)}),window.addEventListener("keydown",ft=>{!O.enabled&&(ft.key==="Escape"||ft.key==="Tab"||ft.key==="Enter")&&(ft.preventDefault(),Xt(!1))}),new URLSearchParams(location.search).has("quiet")&&Xt(!0);function ce(){Kt.textContent=Yt?"Play motion":"Pause motion",Kt.setAttribute("aria-pressed",String(Yt))}ce(),Pi.addEventListener("change",()=>{Yt=Pi.matches,N=!0,ce()}),Kt.addEventListener("click",()=>{Yt=!Yt,N=!0,ce()});for(const ft of document.querySelectorAll("[data-view]"))ft.addEventListener("click",()=>Ut(ft.dataset.view,!0));function Ct(){const{width:ft,height:U}=Re.getBoundingClientRect();!ft||!U||(l.aspect=ft/U,l.fov=l.aspect<.82?64:60,document.querySelector('[data-view="path"][aria-pressed="true"]')&&Ut("path",!1),document.querySelector("[data-view=treehouse][aria-pressed=true]")&&Ut("treehouse",!1),document.querySelector("[data-view=library][aria-pressed=true]")&&Ut("library",!1),document.querySelector("[data-view=bend][aria-pressed=true]")&&Ut("bend",!1),Gt&&Ut("leaf",!1),l.updateProjectionMatrix(),we(ft,U))}function we(ft,U){const B=matchMedia("(pointer: coarse)").matches,q=w.value&&!B&&t.level===0,gt=t.ratio(ft,U,q?Math.max(1.4,devicePixelRatio):devicePixelRatio,B);i.setDrawingBufferSize(ft,U,gt),Re.dataset.quality=["full","balanced","light"][t.level];const rt=i.getDrawingBufferSize(Ai.uniforms.screenSize.value);R.setSize(Math.ceil(rt.x*.55),Math.ceil(rt.y*.55)),f.setSize(rt.x,rt.y),N=!0}new ResizeObserver(Ct).observe(Re),Ct();let kt=performance.now();i.setAnimationLoop(ft=>{const U=ft-kt;t.sample(U,!document.hidden&&(!Yt||K!==0||vt||H)&&Re.clientWidth>0&&Re.clientHeight>0)&&we(Re.clientWidth,Re.clientHeight);const B=Math.max(0,Math.min(.05,U/1e3));kt=ft;const q=ut.input;if(q.lengthSq()>0&&B>0){vt||(pt(),vt=!0,H=Gt=!1,At(!1),st=1,J.textContent="Walk to treehouse",document.querySelectorAll("[data-view]").forEach(nt=>nt.setAttribute("aria-pressed","false")));const rt=O.getAzimuthalAngle(),wt=new L(q.x,0,q.y).applyAxisAngle(new L(0,1,0),rt).multiplyScalar(B*1.55),Dt=M.root.position.clone();if(M.steer(wt,B),dt){const nt=M.root.position.clone().sub(Dt);l.position.add(nt),O.target.add(nt)}else{const nt=l.position.clone().sub(O.target);nt.setLength(ee.clamp(nt.length(),2.8,4.1)),nt.y=Math.max(1.03,nt.y),O.minDistance=1.4,O.target.copy(M.root.position),O.target.y+=.82,l.position.copy(O.target).add(nt),dt=!0}i.shadowMap.needsUpdate=N=!0}else vt&&(M.stop(),vt=!1,i.shadowMap.needsUpdate=N=!0);if(K){const rt=M.root.position.clone();et+=B;const wt=Pi.matches?1:.24+.76*ee.smootherstep(et,0,.38),Dt=M.move(K*B*.99*wt,B),nt=M.root.position,at=ee.smoothstep(1.3-nt.z,0,3.2),Rt=new L(.53-3.31*at,1.62,3.41-1.25*at),V=ee.smoothstep(1.3-nt.z,0,2.45),ct=l.aspect<.82;b.set(ct?-.1:-.04,1.52,ct?3.32:3).lerp(Rt,V).add(nt),P.set(ct?.2:1.07,ct?.94:1.16,0).lerp(new L(.53-.53*at,.66,0),V).add(nt);const ot=ee.smoothstep(nt.x,-.46,1.65),St=ee.smoothstep(nt.y,1.48,xE),xt=new L(-2.69+1.33*St,2.29-1.16*St,1.32+1.17*St);b.lerp(xt.add(nt),ot),P.lerp(nt.clone().add(new L(0,.82,0)),ot),Vn.value&&!Pi.matches&&P.addScaledVector(M.lookAhead(),.32);const Bt=1-Math.exp(-B*(Vn.value?4.4:6));if(Jt){const Ot=nt.clone().sub(rt);l.position.add(Ot),O.target.add(Ot)}else l.position.lerp(b,Bt),O.target.lerp(P,Bt);i.shadowMap.needsUpdate=!0,N=!0,Dt&&(K=0,st=M.atEnd()?-1:1,J.textContent=st===1?"Walk to treehouse":"Walk back")}if(H){if(Et+=B,Vn.value){const rt=ee.smootherstep(Et,0,j);l.position.lerpVectors(X,b,rt),O.target.lerpVectors(ht,P,rt),l.position.y+=Math.sin(Math.PI*rt)*Math.min(.89,.097*X.distanceTo(b)),H=rt<1}else{const rt=1-Math.exp(-B*7.4);l.position.lerp(b,rt),O.target.lerp(P,rt),H=l.position.distanceToSquared(b)>5e-5}H||(O.minDistance=b.distanceTo(P)<2.62?.83:2.62),N=!0}if(O.update(),Yt&&!N)return;const gt=l.position.distanceTo(O.target);d.value=N&&!Pi.matches&&(K||H)?ee.lerp(d.value,gt,1-Math.exp(-B*7)):gt,o.position.copy(l.position),N&&(y.forEach((rt,wt)=>{rt.position.copy(G[wt].position),rt.quaternion.copy(G[wt].quaternion),rt.scale.copy(G[wt].scale)}),i.setRenderTarget(f),i.render(e,l),A.value=r.shadow.map.depthTexture,Ai.uniforms.unproject.value.multiplyMatrices(l.matrixWorld,l.projectionMatrixInverse),I.copy(l),I.position.y=-.24-l.position.y,I.up.set(0,1,0),I.lookAt(O.target.x,-.24-O.target.y,O.target.z),o.position.copy(I.position),i.clippingPlanes=[T],i.setRenderTarget(R),i.render(e,I),i.clippingPlanes=[],o.position.copy(l.position),i.setRenderTarget(null)),Yt||(h.value+=B,v(h.value),C.update(h.value),!K&&!vt&&M.idle(h.value),Ai.uniforms.time.value=h.value*.47),i.render(u,l),N=!1}),Re.dataset.ready="true"}new URLSearchParams(location.search).has("compare")?ic(()=>import("./comparison-DccOAQlv.js"),__vite__mapDeps([0,1]),import.meta.url):Dw().catch(i=>{console.warn("Could not start the terrain study.",i),document.querySelector("#fallback").hidden=!1});
