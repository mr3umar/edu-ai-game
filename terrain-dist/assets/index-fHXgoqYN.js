const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./comparison-DccOAQlv.js","./comparison-BSnF33kh.css"])))=>i.map(i=>d[i]);
(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(s){if(s.ep)return;s.ep=!0;const o=e(s);fetch(s.href,o)}})();const Uf="modulepreload",Ff=function(i,t){return new URL(i,t).href},Tl={},Kn=function(t,e,n){let s=Promise.resolve();if(e&&e.length>0){let l=function(h){return Promise.all(h.map(f=>Promise.resolve(f).then(u=>({status:"fulfilled",value:u}),u=>({status:"rejected",reason:u}))))};const r=document.getElementsByTagName("link"),a=document.querySelector("meta[property=csp-nonce]"),c=a?.nonce||a?.getAttribute("nonce");s=l(e.map(h=>{if(h=Ff(h,n),h in Tl)return;Tl[h]=!0;const f=h.endsWith(".css"),u=f?'[rel="stylesheet"]':"";if(n)for(let p=r.length-1;p>=0;p--){const E=r[p];if(E.href===h&&(!f||E.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${h}"]${u}`))return;const d=document.createElement("link");if(d.rel=f?"stylesheet":Uf,f||(d.as="script"),d.crossOrigin="",d.href=h,c&&d.setAttribute("nonce",c),document.head.appendChild(d),f)return new Promise((p,E)=>{d.addEventListener("load",p),d.addEventListener("error",()=>E(new Error(`Unable to preload CSS for ${h}`)))})}))}function o(r){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=r,window.dispatchEvent(a),!a.defaultPrevented)throw r}return s.then(r=>{for(const a of r||[])a.status==="rejected"&&o(a.reason);return t().catch(o)})};const Oc="187",Us={ROTATE:0,DOLLY:1,PAN:2},_s={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Lf=0,_l=1,If=2,uo=1,Of=2,ro=3,ts=0,on=1,Te=2,Fs=0,fo=1,_r=2,Pl=3,Ul=4,Nf=5,ys=100,kf=101,Gf=102,Hf=103,zf=104,Vf=200,Jf=201,Yf=202,Wf=203,su=204,ou=205,Xf=206,Kf=207,jf=208,qf=209,Zf=210,$f=211,td=212,ed=213,nd=214,Va=0,Ja=1,Ya=2,Eo=3,Wa=4,Xa=5,Ka=6,ja=7,ru=0,id=1,sd=2,di=0,au=1,cu=2,lu=3,hu=4,uu=5,fu=6,du=7,pu=300,Os=301,wo=302,Cr=303,ra=304,es=1e3,li=1001,Pr=1002,Ke=1003,od=1004,Ho=1005,Fe=1006,aa=1007,kn=1008,rd=1008,Cn=1009,Au=1010,gu=1011,Mo=1012,Nc=1013,qn=1014,Tn=1015,Dn=1016,kc=1017,Gc=1018,Ns=1020,mu=35902,Eu=35899,wu=1021,Mu=1022,Gn=1023,Fi=1026,Pi=1027,qr=1028,Hc=1029,ns=1030,zc=1031,Vc=1033,Sr=33776,Br=33777,Dr=33778,br=33779,qa=35840,Za=35841,$a=35842,tc=35843,ec=36196,nc=37492,ic=37496,sc=37488,oc=37489,Ur=37490,rc=37491,ac=37808,cc=37809,lc=37810,hc=37811,uc=37812,fc=37813,dc=37814,pc=37815,Ac=37816,gc=37817,mc=37818,Ec=37819,wc=37820,Mc=37821,xc=36492,vc=36494,Cc=36495,Sc=36283,Bc=36284,Fr=36285,Dc=36286,ad=3200,bc=0,cd=1,Qi="",Ye="srgb",xo="srgb-linear",Lr="linear",we="srgb",ca=7680,ld=519,hd=512,ud=513,fd=514,xu=515,dd=516,pd=517,vu=518,Cu=519,Su=35044,Ad=35048,Fl="300 es",Hn=2e3,vo=2001;function gd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Co(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function md(){const i=Co("canvas");return i.style.display="block",i}const Ll={};function Ir(...i){const t="THREE."+i.shift();console.log(t,...i)}function Bu(i){const t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function jt(...i){i=Bu(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ue(...i){i=Bu(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Ls(...i){const t=i.join(" ");t in Ll||(Ll[t]=!0,jt(...i))}function Ed(i,t,e){return new Promise(function(n,s){function o(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:n()}}setTimeout(o,e)})}const wd={[Va]:Va,[Ya]:Ka,[Wa]:Wa,[Eo]:Xa,[Ja]:Ja,[Ka]:Ya,[ja]:ja,[Xa]:Eo};class Gi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,t);t.target=null}}}const en=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Il=1234567;const po=Math.PI/180,So=180/Math.PI;function Ei(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(en[i&255]+en[i>>8&255]+en[i>>16&255]+en[i>>24&255]+"-"+en[t&255]+en[t>>8&255]+"-"+en[t>>16&15|64]+en[t>>24&255]+"-"+en[e&63|128]+en[e>>8&255]+"-"+en[e>>16&255]+en[e>>24&255]+en[n&255]+en[n>>8&255]+en[n>>16&255]+en[n>>24&255]).toLowerCase()}function ne(i,t,e){return Math.max(t,Math.min(e,i))}function Jc(i,t){return(i%t+t)%t}function Md(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function xd(i,t,e){return i!==t?(e-i)/(t-i):0}function Ao(i,t,e){return(1-e)*i+e*t}function vd(i,t,e,n){return Ao(i,t,1-Math.exp(-e*n))}function Cd(i,t=1){return t-Math.abs(Jc(i,t*2)-t)}function Sd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Bd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Dd(i,t){return i+Math.floor(Math.random()*(t-i+1))}function bd(i,t){return i+Math.random()*(t-i)}function Rd(i){return i*(.5-Math.random())}function Qd(i){i!==void 0&&(Il=i);let t=Il+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function yd(i){return i*po}function Td(i){return i*So}function _d(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Pd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Du(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ud(i,t,e,n,s){const o=Math.cos,r=Math.sin,a=o(e/2),c=r(e/2),l=o((t+n)/2),h=r((t+n)/2),f=o((t-n)/2),u=r((t-n)/2),d=o((n-t)/2),p=r((n-t)/2);switch(s){case"XYX":i.set(a*h,c*f,c*u,a*l);break;case"YZY":i.set(c*u,a*h,c*f,a*l);break;case"ZXZ":i.set(c*f,c*u,a*h,a*l);break;case"XZX":i.set(a*h,c*p,c*d,a*l);break;case"YXY":i.set(c*d,a*h,c*p,a*l);break;case"ZYZ":i.set(c*p,c*d,a*h,a*l);break;default:jt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Zr(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Yc(i,t){if(t.constructor===Float32Array)return i;const e=Zr(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Wc(i,t){if(t.constructor===Float32Array)return i;const e=Zr(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}const Gt={DEG2RAD:po,RAD2DEG:So,generateUUID:Ei,clamp:ne,euclideanModulo:Jc,mapLinear:Md,inverseLerp:xd,lerp:Ao,damp:vd,pingpong:Cd,smoothstep:Sd,smootherstep:Bd,randInt:Dd,randFloat:bd,randFloatSpread:Rd,seededRandom:Qd,degToRad:yd,radToDeg:Td,isPowerOfTwo:_d,ceilPowerOfTwo:Pd,floorPowerOfTwo:Du,setQuaternionFromProperEuler:Ud,normalize:Wc,denormalize:Yc},gl=class gl{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*n-r*s+t.x,this.y=o*s+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};gl.prototype.isVector2=!0;let pt=gl;class Be{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,o,r,a){let c=n[s+0],l=n[s+1],h=n[s+2],f=n[s+3],u=o[r+0],d=o[r+1],p=o[r+2],E=o[r+3];if(f!==E||c!==u||l!==d||h!==p){let g=c*u+l*d+h*p+f*E;g<0&&(u=-u,d=-d,p=-p,E=-E,g=-g);let A=1-a;if(g<.9995){const M=Math.acos(g),S=Math.sin(M);A=Math.sin(A*M)/S,a=Math.sin(a*M)/S,c=c*A+u*a,l=l*A+d*a,h=h*A+p*a,f=f*A+E*a}else{c=c*A+u*a,l=l*A+d*a,h=h*A+p*a,f=f*A+E*a;const M=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=M,l*=M,h*=M,f*=M}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,o,r){const a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],f=o[r],u=o[r+1],d=o[r+2],p=o[r+3];return t[e]=a*p+h*f+c*d-l*u,t[e+1]=c*p+h*u+l*f-a*d,t[e+2]=l*p+h*d+a*u-c*f,t[e+3]=h*p-a*f-c*u-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,o=t._z,r=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),f=a(o/2),u=c(n/2),d=c(s/2),p=c(o/2);switch(r){case"XYZ":this._x=u*h*f+l*d*p,this._y=l*d*f-u*h*p,this._z=l*h*p+u*d*f,this._w=l*h*f-u*d*p;break;case"YXZ":this._x=u*h*f+l*d*p,this._y=l*d*f-u*h*p,this._z=l*h*p-u*d*f,this._w=l*h*f+u*d*p;break;case"ZXY":this._x=u*h*f-l*d*p,this._y=l*d*f+u*h*p,this._z=l*h*p+u*d*f,this._w=l*h*f-u*d*p;break;case"ZYX":this._x=u*h*f-l*d*p,this._y=l*d*f+u*h*p,this._z=l*h*p-u*d*f,this._w=l*h*f+u*d*p;break;case"YZX":this._x=u*h*f+l*d*p,this._y=l*d*f+u*h*p,this._z=l*h*p-u*d*f,this._w=l*h*f-u*d*p;break;case"XZY":this._x=u*h*f-l*d*p,this._y=l*d*f-u*h*p,this._z=l*h*p+u*d*f,this._w=l*h*f+u*d*p;break;default:jt("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],o=e[8],r=e[1],a=e[5],c=e[9],l=e[2],h=e[6],f=e[10],u=n+a+f;if(u>0){const d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-c)*d,this._y=(o-l)*d,this._z=(r-s)*d}else if(n>a&&n>f){const d=2*Math.sqrt(1+n-a-f);this._w=(h-c)/d,this._x=.25*d,this._y=(s+r)/d,this._z=(o+l)/d}else if(a>f){const d=2*Math.sqrt(1+a-n-f);this._w=(o-l)/d,this._x=(s+r)/d,this._y=.25*d,this._z=(c+h)/d}else{const d=2*Math.sqrt(1+f-n-a);this._w=(r-s)/d,this._x=(o+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ne(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,o=t._z,r=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+r*a+s*l-o*c,this._y=s*h+r*c+o*a-n*l,this._z=o*h+r*l+n*c-s*a,this._w=r*h-n*a-s*c-o*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,o=t._z,r=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,o=-o,r=-r,a=-a);let c=1-e;if(a<.9995){const l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+o*e,this._w=this._w*c+r*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+o*e,this._w=this._w*c+r*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const ml=class ml{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ol.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ol.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6]*s,this.y=o[1]*e+o[4]*n+o[7]*s,this.z=o[2]*e+o[5]*n+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=t.elements,r=1/(o[3]*e+o[7]*n+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*n+o[8]*s+o[12])*r,this.y=(o[1]*e+o[5]*n+o[9]*s+o[13])*r,this.z=(o[2]*e+o[6]*n+o[10]*s+o[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,o=t.x,r=t.y,a=t.z,c=t.w,l=2*(r*s-a*n),h=2*(a*e-o*s),f=2*(o*n-r*e);return this.x=e+c*l+r*f-a*h,this.y=n+c*h+a*l-o*f,this.z=s+c*f+o*h-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s,this.y=o[1]*e+o[5]*n+o[9]*s,this.z=o[2]*e+o[6]*n+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,o=t.z,r=e.x,a=e.y,c=e.z;return this.x=s*c-o*a,this.y=o*r-n*c,this.z=n*a-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return la.copy(this).projectOnVector(t),this.sub(la)}reflect(t){return this.sub(la.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};ml.prototype.isVector3=!0;let O=ml;const la=new O,Ol=new Be,El=class El{constructor(t,e,n,s,o,r,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,c,l)}set(t,e,n,s,o,r,a,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=o,h[5]=c,h[6]=n,h[7]=r,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[3],c=n[6],l=n[1],h=n[4],f=n[7],u=n[2],d=n[5],p=n[8],E=s[0],g=s[3],A=s[6],M=s[1],S=s[4],v=s[7],w=s[2],C=s[5],m=s[8];return o[0]=r*E+a*M+c*w,o[3]=r*g+a*S+c*C,o[6]=r*A+a*v+c*m,o[1]=l*E+h*M+f*w,o[4]=l*g+h*S+f*C,o[7]=l*A+h*v+f*m,o[2]=u*E+d*M+p*w,o[5]=u*g+d*S+p*C,o[8]=u*A+d*v+p*m,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*r*h-e*a*l-n*o*h+n*a*c+s*o*l-s*r*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=h*r-a*l,u=a*c-h*o,d=l*o-r*c,p=e*f+n*u+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const E=1/p;return t[0]=f*E,t[1]=(s*l-h*n)*E,t[2]=(a*n-s*r)*E,t[3]=u*E,t[4]=(h*e-s*c)*E,t[5]=(s*o-a*e)*E,t[6]=d*E,t[7]=(n*c-l*e)*E,t[8]=(r*e-n*o)*E,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,o,r,a){const c=Math.cos(o),l=Math.sin(o);return this.set(n*c,n*l,-n*(c*r+l*a)+r+t,-s*l,s*c,-s*(-l*r+c*a)+a+e,0,0,1),this}scale(t,e){return Ls("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ha.makeScale(t,e)),this}rotate(t){return Ls("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ha.makeRotation(-t)),this}translate(t,e){return Ls("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ha.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};El.prototype.isMatrix3=!0;let $t=El;const ha=new $t,Nl=new $t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),kl=new $t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Fd(){const i={enabled:!0,workingColorSpace:xo,spaces:{},convert:function(s,o,r){return this.enabled===!1||o===r||!o||!r||(this.spaces[o].transfer===we&&(s.r=pi(s.r),s.g=pi(s.g),s.b=pi(s.b)),this.spaces[o].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[o].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===we&&(s.r=Is(s.r),s.g=Is(s.g),s.b=Is(s.b))),s},workingToColorSpace:function(s,o){return this.convert(s,this.workingColorSpace,o)},colorSpaceToWorking:function(s,o){return this.convert(s,o,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Qi?Lr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,o=this.workingColorSpace){return s.fromArray(this.spaces[o].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,o,r){return s.copy(this.spaces[r].fromXYZ).multiply(this.spaces[o].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[xo]:{primaries:t,whitePoint:n,transfer:Lr,toXYZ:Nl,fromXYZ:kl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ye},outputColorSpaceConfig:{drawingBufferColorSpace:Ye}},[Ye]:{primaries:t,whitePoint:n,transfer:we,toXYZ:Nl,fromXYZ:kl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ye}}}),i}const ce=Fd();function pi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Is(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let ls;class Ld{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ls===void 0&&(ls=Co("canvas")),ls.width=t.width,ls.height=t.height;const s=ls.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ls}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Co("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=pi(o[r]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(pi(e[n]/255)*255):e[n]=pi(e[n]);return{data:e,width:t.width,height:t.height}}else return jt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Id=0;class Xc{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Id++}),this.uuid=Ei(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(ua(s[r].image)):o.push(ua(s[r]))}else o=ua(s);n.url=o}return e||(t.images[this.uuid]=n),n}}function ua(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ld.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(jt("Texture: Unable to serialize Texture."),{})}let Od=0;const fa=new O;class Ze extends Gi{constructor(t=Ze.DEFAULT_IMAGE,e=Ze.DEFAULT_MAPPING,n=li,s=li,o=Fe,r=kn,a=Gn,c=Cn,l=Ze.DEFAULT_ANISOTROPY,h=Qi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Od++}),this.uuid=Ei(),this.name="",this.source=new Xc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $t,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(fa).x}get height(){return this.source.getSize(fa).y}get depth(){return this.source.getSize(fa).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){jt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){jt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==pu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case es:t.x=t.x-Math.floor(t.x);break;case li:t.x=t.x<0?0:1;break;case Pr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case es:t.y=t.y-Math.floor(t.y);break;case li:t.y=t.y<0?0:1;break;case Pr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ze.DEFAULT_IMAGE=null;Ze.DEFAULT_MAPPING=pu;Ze.DEFAULT_ANISOTROPY=1;const wl=class wl{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s+r[12]*o,this.y=r[1]*e+r[5]*n+r[9]*s+r[13]*o,this.z=r[2]*e+r[6]*n+r[10]*s+r[14]*o,this.w=r[3]*e+r[7]*n+r[11]*s+r[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,o;const c=t.elements,l=c[0],h=c[4],f=c[8],u=c[1],d=c[5],p=c[9],E=c[2],g=c[6],A=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-E)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+E)<.1&&Math.abs(p+g)<.1&&Math.abs(l+d+A-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const S=(l+1)/2,v=(d+1)/2,w=(A+1)/2,C=(h+u)/4,m=(f+E)/4,x=(p+g)/4;return S>v&&S>w?S<.01?(n=0,s=.707106781,o=.707106781):(n=Math.sqrt(S),s=C/n,o=m/n):v>w?v<.01?(n=.707106781,s=0,o=.707106781):(s=Math.sqrt(v),n=C/s,o=x/s):w<.01?(n=.707106781,s=.707106781,o=0):(o=Math.sqrt(w),n=m/o,s=x/o),this.set(n,s,o,e),this}let M=Math.sqrt((g-p)*(g-p)+(f-E)*(f-E)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(g-p)/M,this.y=(f-E)/M,this.z=(u-h)/M,this.w=Math.acos((l+d+A-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this.w=ne(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this.w=ne(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};wl.prototype.isVector4=!0;let De=wl;class Nd extends Gi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new De(0,0,t,e),this.scissorTest=!1,this.viewport=new De(0,0,t,e),this.textures=[];const s=n.count;for(let o=0;o<s;o++)this.textures[o]=new Ze({width:t,height:e,depth:n.depth}),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:Fe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Xc(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Sn extends Nd{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class bu extends Ze{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ke,this.minFilter=Ke,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ru extends Ze{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ke,this.minFilter=Ke,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const jr=class jr{constructor(t,e,n,s,o,r,a,c,l,h,f,u,d,p,E,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,c,l,h,f,u,d,p,E,g)}set(t,e,n,s,o,r,a,c,l,h,f,u,d,p,E,g){const A=this.elements;return A[0]=t,A[4]=e,A[8]=n,A[12]=s,A[1]=o,A[5]=r,A[9]=a,A[13]=c,A[2]=l,A[6]=h,A[10]=f,A[14]=u,A[3]=d,A[7]=p,A[11]=E,A[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new jr().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,n=t.elements,s=1/hs.setFromMatrixColumn(t,0).length(),o=1/hs.setFromMatrixColumn(t,1).length(),r=1/hs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*o,e[5]=n[5]*o,e[6]=n[6]*o,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,o=t.z,r=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(o),f=Math.sin(o);if(t.order==="XYZ"){const u=r*h,d=r*f,p=a*h,E=a*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=d+p*l,e[5]=u-E*l,e[9]=-a*c,e[2]=E-u*l,e[6]=p+d*l,e[10]=r*c}else if(t.order==="YXZ"){const u=c*h,d=c*f,p=l*h,E=l*f;e[0]=u+E*a,e[4]=p*a-d,e[8]=r*l,e[1]=r*f,e[5]=r*h,e[9]=-a,e[2]=d*a-p,e[6]=E+u*a,e[10]=r*c}else if(t.order==="ZXY"){const u=c*h,d=c*f,p=l*h,E=l*f;e[0]=u-E*a,e[4]=-r*f,e[8]=p+d*a,e[1]=d+p*a,e[5]=r*h,e[9]=E-u*a,e[2]=-r*l,e[6]=a,e[10]=r*c}else if(t.order==="ZYX"){const u=r*h,d=r*f,p=a*h,E=a*f;e[0]=c*h,e[4]=p*l-d,e[8]=u*l+E,e[1]=c*f,e[5]=E*l+u,e[9]=d*l-p,e[2]=-l,e[6]=a*c,e[10]=r*c}else if(t.order==="YZX"){const u=r*c,d=r*l,p=a*c,E=a*l;e[0]=c*h,e[4]=E-u*f,e[8]=p*f+d,e[1]=f,e[5]=r*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*f+p,e[10]=u-E*f}else if(t.order==="XZY"){const u=r*c,d=r*l,p=a*c,E=a*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=u*f+E,e[5]=r*h,e[9]=d*f-p,e[2]=p*f-d,e[6]=a*h,e[10]=E*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(kd,t,Gd)}lookAt(t,e,n){const s=this.elements;return En.subVectors(t,e),En.lengthSq()===0&&(En.z=1),En.normalize(),vi.crossVectors(n,En),vi.lengthSq()===0&&(Math.abs(n.z)===1?En.x+=1e-4:En.z+=1e-4,En.normalize(),vi.crossVectors(n,En)),vi.normalize(),zo.crossVectors(En,vi),s[0]=vi.x,s[4]=zo.x,s[8]=En.x,s[1]=vi.y,s[5]=zo.y,s[9]=En.y,s[2]=vi.z,s[6]=zo.z,s[10]=En.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[4],c=n[8],l=n[12],h=n[1],f=n[5],u=n[9],d=n[13],p=n[2],E=n[6],g=n[10],A=n[14],M=n[3],S=n[7],v=n[11],w=n[15],C=s[0],m=s[4],x=s[8],P=s[12],D=s[1],B=s[5],R=s[9],F=s[13],y=s[2],U=s[6],L=s[10],H=s[14],N=s[3],b=s[7],V=s[11],Y=s[15];return o[0]=r*C+a*D+c*y+l*N,o[4]=r*m+a*B+c*U+l*b,o[8]=r*x+a*R+c*L+l*V,o[12]=r*P+a*F+c*H+l*Y,o[1]=h*C+f*D+u*y+d*N,o[5]=h*m+f*B+u*U+d*b,o[9]=h*x+f*R+u*L+d*V,o[13]=h*P+f*F+u*H+d*Y,o[2]=p*C+E*D+g*y+A*N,o[6]=p*m+E*B+g*U+A*b,o[10]=p*x+E*R+g*L+A*V,o[14]=p*P+E*F+g*H+A*Y,o[3]=M*C+S*D+v*y+w*N,o[7]=M*m+S*B+v*U+w*b,o[11]=M*x+S*R+v*L+w*V,o[15]=M*P+S*F+v*H+w*Y,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],o=t[12],r=t[1],a=t[5],c=t[9],l=t[13],h=t[2],f=t[6],u=t[10],d=t[14],p=t[3],E=t[7],g=t[11],A=t[15],M=c*d-l*u,S=a*d-l*f,v=a*u-c*f,w=r*d-l*h,C=r*u-c*h,m=r*f-a*h;return e*(E*M-g*S+A*v)-n*(p*M-g*w+A*C)+s*(p*S-E*w+A*m)-o*(p*v-E*C+g*m)}determinantAffine(){const t=this.elements,e=t[0],n=t[4],s=t[8],o=t[1],r=t[5],a=t[9],c=t[2],l=t[6],h=t[10];return e*(r*h-a*l)-n*(o*h-a*c)+s*(o*l-r*c)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=t[9],u=t[10],d=t[11],p=t[12],E=t[13],g=t[14],A=t[15],M=e*a-n*r,S=e*c-s*r,v=e*l-o*r,w=n*c-s*a,C=n*l-o*a,m=s*l-o*c,x=h*E-f*p,P=h*g-u*p,D=h*A-d*p,B=f*g-u*E,R=f*A-d*E,F=u*A-d*g,y=M*F-S*R+v*B+w*D-C*P+m*x;if(y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const U=1/y;return t[0]=(a*F-c*R+l*B)*U,t[1]=(s*R-n*F-o*B)*U,t[2]=(E*m-g*C+A*w)*U,t[3]=(u*C-f*m-d*w)*U,t[4]=(c*D-r*F-l*P)*U,t[5]=(e*F-s*D+o*P)*U,t[6]=(g*v-p*m-A*S)*U,t[7]=(h*m-u*v+d*S)*U,t[8]=(r*R-a*D+l*x)*U,t[9]=(n*D-e*R-o*x)*U,t[10]=(p*C-E*v+A*M)*U,t[11]=(f*v-h*C-d*M)*U,t[12]=(a*P-r*B-c*x)*U,t[13]=(e*B-n*P+s*x)*U,t[14]=(E*S-p*w-g*M)*U,t[15]=(h*w-f*S+u*M)*U,this}scale(t){const e=this.elements,n=t.x,s=t.y,o=t.z;return e[0]*=n,e[4]*=s,e[8]*=o,e[1]*=n,e[5]*=s,e[9]*=o,e[2]*=n,e[6]*=s,e[10]*=o,e[3]*=n,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),o=1-n,r=t.x,a=t.y,c=t.z,l=o*r,h=o*a;return this.set(l*r+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*r,0,l*c-s*a,h*c+s*r,o*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,o,r){return this.set(1,n,o,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,o=e._x,r=e._y,a=e._z,c=e._w,l=o+o,h=r+r,f=a+a,u=o*l,d=o*h,p=o*f,E=r*h,g=r*f,A=a*f,M=c*l,S=c*h,v=c*f,w=n.x,C=n.y,m=n.z;return s[0]=(1-(E+A))*w,s[1]=(d+v)*w,s[2]=(p-S)*w,s[3]=0,s[4]=(d-v)*C,s[5]=(1-(u+A))*C,s[6]=(g+M)*C,s[7]=0,s[8]=(p+S)*m,s[9]=(g-M)*m,s[10]=(1-(u+E))*m,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];const o=this.determinantAffine();if(o===0)return n.set(1,1,1),e.identity(),this;let r=hs.set(s[0],s[1],s[2]).length();const a=hs.set(s[4],s[5],s[6]).length(),c=hs.set(s[8],s[9],s[10]).length();o<0&&(r=-r),Un.copy(this);const l=1/r,h=1/a,f=1/c;return Un.elements[0]*=l,Un.elements[1]*=l,Un.elements[2]*=l,Un.elements[4]*=h,Un.elements[5]*=h,Un.elements[6]*=h,Un.elements[8]*=f,Un.elements[9]*=f,Un.elements[10]*=f,e.setFromRotationMatrix(Un),n.x=r,n.y=a,n.z=c,this}makePerspective(t,e,n,s,o,r,a=Hn,c=!1){const l=this.elements,h=2*o/(e-t),f=2*o/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s);let p,E;if(c)p=o/(r-o),E=r*o/(r-o);else if(a===Hn)p=-(r+o)/(r-o),E=-2*r*o/(r-o);else if(a===vo)p=-r/(r-o),E=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=f,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=E,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,o,r,a=Hn,c=!1){const l=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),d=-(n+s)/(n-s);let p,E;if(c)p=1/(r-o),E=r/(r-o);else if(a===Hn)p=-2/(r-o),E=-(r+o)/(r-o);else if(a===vo)p=-1/(r-o),E=-o/(r-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=f,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=E,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};jr.prototype.isMatrix4=!0;let oe=jr;const hs=new O,Un=new oe,kd=new O(0,0,0),Gd=new O(1,1,1),vi=new O,zo=new O,En=new O,Gl=new oe,Hl=new Be;class Bn{constructor(t=0,e=0,n=0,s=Bn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,o=s[0],r=s[4],a=s[8],c=s[1],l=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ne(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,o),this._z=0);break;case"ZXY":this._x=Math.asin(ne(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,o));break;case"ZYX":this._y=Math.asin(-ne(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(c,o)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(ne(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,o)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ne(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-h,d),this._y=0);break;default:jt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Gl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Gl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Hl.setFromEuler(this),this.setFromQuaternion(Hl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Bn.DEFAULT_ORDER="XYZ";class Qu{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Hd=0;const zl=new O,us=new Be,ti=new oe,Vo=new O,Xs=new O,zd=new O,Vd=new Be,Vl=new O(1,0,0),Jl=new O(0,1,0),Yl=new O(0,0,1),Wl={type:"added"},Jd={type:"removed"},fs={type:"childadded",child:null},da={type:"childremoved",child:null};class Me extends Gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hd++}),this.uuid=Ei(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Me.DEFAULT_UP.clone();const t=new O,e=new Bn,n=new Be,s=new O(1,1,1);function o(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(o),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new oe},normalMatrix:{value:new $t}}),this.matrix=new oe,this.matrixWorld=new oe,this.matrixAutoUpdate=Me.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Qu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return us.setFromAxisAngle(t,e),this.quaternion.multiply(us),this}rotateOnWorldAxis(t,e){return us.setFromAxisAngle(t,e),this.quaternion.premultiply(us),this}rotateX(t){return this.rotateOnAxis(Vl,t)}rotateY(t){return this.rotateOnAxis(Jl,t)}rotateZ(t){return this.rotateOnAxis(Yl,t)}translateOnAxis(t,e){return zl.copy(t).applyQuaternion(this.quaternion),this.position.add(zl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Vl,t)}translateY(t){return this.translateOnAxis(Jl,t)}translateZ(t){return this.translateOnAxis(Yl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ti.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Vo.copy(t):Vo.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Xs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ti.lookAt(Xs,Vo,this.up):ti.lookAt(Vo,Xs,this.up),this.quaternion.setFromRotationMatrix(ti),s&&(ti.extractRotation(s.matrixWorld),us.setFromRotationMatrix(ti),this.quaternion.premultiply(us.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ue("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Wl),fs.child=t,this.dispatchEvent(fs),fs.child=null):ue("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Jd),da.child=t,this.dispatchEvent(da),da.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ti.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ti.multiply(t.parent.matrixWorld)),t.applyMatrix4(ti),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Wl),fs.child=t,this.dispatchEvent(fs),fs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xs,t,zd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xs,Vd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,s=t.z,o=this.matrix.elements;o[12]+=e-o[0]*e-o[4]*n-o[8]*s,o[13]+=n-o[1]*e-o[5]*n-o[9]*s,o[14]+=s-o[2]*e-o[6]*n-o[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){const o=this.children;for(let r=0,a=o.length;r<a;r++)o[r].updateWorldMatrix(!1,!0,n)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function o(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const f=c[l];o(t.shapes,f)}else o(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(o(t.materials,this.material[c]));s.material=a}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(o(t.animations,c))}}if(e){const a=r(t.geometries),c=r(t.materials),l=r(t.textures),h=r(t.images),f=r(t.shapes),u=r(t.skeletons),d=r(t.animations),p=r(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function r(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Me.DEFAULT_UP=new O(0,1,0);Me.DEFAULT_MATRIX_AUTO_UPDATE=!0;Me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class je extends Me{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Yd={type:"move"};class pa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new je,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new je,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new je,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,o=null,r=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(const E of t.hand.values()){const g=e.getJointPose(E,n),A=this._getHandJoint(l,E);g!==null&&(A.matrix.fromArray(g.transform.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale),A.matrixWorldNeedsUpdate=!0,A.jointRadius=g.radius),A.visible=g!==null}const h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,p=.005;l.inputState.pinching&&u>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,n),o!==null&&(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity)):c.hasLinearVelocity=!1,o.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Yd)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=o!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new je;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const yu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ci={h:0,s:0,l:0},Jo={h:0,s:0,l:0};function Aa(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class It{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ye){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ce.workingColorSpace){return this.r=t,this.g=e,this.b=n,ce.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ce.workingColorSpace){if(t=Jc(t,1),e=ne(e,0,1),n=ne(n,0,1),e===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+e):n+e-n*e,r=2*n-o;this.r=Aa(r,o,t+1/3),this.g=Aa(r,o,t),this.b=Aa(r,o,t-1/3)}return ce.colorSpaceToWorking(this,s),this}setStyle(t,e=Ye){function n(o){o!==void 0&&parseFloat(o)<1&&jt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(100,parseFloat(o[1]))/100,Math.min(100,parseFloat(o[2]))/100,Math.min(100,parseFloat(o[3]))/100,e);break;case"hsl":case"hsla":if(o=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:jt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);jt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ye){const n=yu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):jt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=pi(t.r),this.g=pi(t.g),this.b=pi(t.b),this}copyLinearToSRGB(t){return this.r=Is(t.r),this.g=Is(t.g),this.b=Is(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ye){return ce.workingToColorSpace(nn.copy(this),t),Math.round(ne(nn.r*255,0,255))*65536+Math.round(ne(nn.g*255,0,255))*256+Math.round(ne(nn.b*255,0,255))}getHexString(t=Ye){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ce.workingColorSpace){ce.workingToColorSpace(nn.copy(this),e);const n=nn.r,s=nn.g,o=nn.b,r=Math.max(n,s,o),a=Math.min(n,s,o);let c,l;const h=(a+r)/2;if(a===r)c=0,l=0;else{const f=r-a;switch(l=h<=.5?f/(r+a):f/(2-r-a),r){case n:c=(s-o)/f+(s<o?6:0);break;case s:c=(o-n)/f+2;break;case o:c=(n-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ce.workingColorSpace){return ce.workingToColorSpace(nn.copy(this),e),t.r=nn.r,t.g=nn.g,t.b=nn.b,t}getStyle(t=Ye){ce.workingToColorSpace(nn.copy(this),t);const e=nn.r,n=nn.g,s=nn.b;return t!==Ye?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ci),this.setHSL(Ci.h+t,Ci.s+e,Ci.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ci),t.getHSL(Jo);const n=Ao(Ci.h,Jo.h,e),s=Ao(Ci.s,Jo.s,e),o=Ao(Ci.l,Jo.l,e);return this.setHSL(n,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*n+o[6]*s,this.g=o[1]*e+o[4]*n+o[7]*s,this.b=o[2]*e+o[5]*n+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const nn=new It;It.NAMES=yu;class Kc{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new It(t),this.density=e}clone(){return new Kc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class jc extends Me{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bn,this.environmentIntensity=1,this.environmentRotation=new Bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const Fn=new O,ei=new O,ga=new O,ni=new O,ds=new O,ps=new O,Xl=new O,ma=new O,Ea=new O,wa=new O,Ma=new De,xa=new De,va=new De;class yn{constructor(t=new O,e=new O,n=new O){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Fn.subVectors(t,e),s.cross(Fn);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,n,s,o){Fn.subVectors(s,e),ei.subVectors(n,e),ga.subVectors(t,e);const r=Fn.dot(Fn),a=Fn.dot(ei),c=Fn.dot(ga),l=ei.dot(ei),h=ei.dot(ga),f=r*l-a*a;if(f===0)return o.set(0,0,0),null;const u=1/f,d=(l*c-a*h)*u,p=(r*h-a*c)*u;return o.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ni)===null?!1:ni.x>=0&&ni.y>=0&&ni.x+ni.y<=1}static getInterpolation(t,e,n,s,o,r,a,c){return this.getBarycoord(t,e,n,s,ni)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(o,ni.x),c.addScaledVector(r,ni.y),c.addScaledVector(a,ni.z),c)}static getInterpolatedAttribute(t,e,n,s,o,r){return Ma.setScalar(0),xa.setScalar(0),va.setScalar(0),Ma.fromBufferAttribute(t,e),xa.fromBufferAttribute(t,n),va.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(Ma,o.x),r.addScaledVector(xa,o.y),r.addScaledVector(va,o.z),r}static isFrontFacing(t,e,n,s){return Fn.subVectors(n,e),ei.subVectors(t,e),Fn.cross(ei).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Fn.subVectors(this.c,this.b),ei.subVectors(this.a,this.b),Fn.cross(ei).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return yn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return yn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,o){return yn.getInterpolation(t,this.a,this.b,this.c,e,n,s,o)}containsPoint(t){return yn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return yn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,o=this.c;let r,a;ds.subVectors(s,n),ps.subVectors(o,n),ma.subVectors(t,n);const c=ds.dot(ma),l=ps.dot(ma);if(c<=0&&l<=0)return e.copy(n);Ea.subVectors(t,s);const h=ds.dot(Ea),f=ps.dot(Ea);if(h>=0&&f<=h)return e.copy(s);const u=c*f-h*l;if(u<=0&&c>=0&&h<=0&&c-h>0)return r=c/(c-h),e.copy(n).addScaledVector(ds,r);wa.subVectors(t,o);const d=ds.dot(wa),p=ps.dot(wa);if(p>=0&&d<=p)return e.copy(o);const E=d*l-c*p;if(E<=0&&l>=0&&p<=0)return a=l/(l-p),e.copy(n).addScaledVector(ps,a);const g=h*p-d*f;if(g<=0&&f-h>=0&&d-p>=0)return Xl.subVectors(o,s),a=(f-h)/(f-h+(d-p)),e.copy(s).addScaledVector(Xl,a);const A=1/(g+E+u);return r=E*A,a=u*A,e.copy(n).addScaledVector(ds,r).addScaledVector(ps,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class os{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ln.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ln.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Ln.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const o=n.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,Ln):Ln.fromBufferAttribute(o,r),Ln.applyMatrix4(t.matrixWorld),this.expandByPoint(Ln);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Yo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Yo.copy(n.boundingBox)),Yo.applyMatrix4(t.matrixWorld),this.union(Yo)}const s=t.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ln),Ln.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ks),Wo.subVectors(this.max,Ks),As.subVectors(t.a,Ks),gs.subVectors(t.b,Ks),ms.subVectors(t.c,Ks),Si.subVectors(gs,As),Bi.subVectors(ms,gs),Ji.subVectors(As,ms);let e=[0,-Si.z,Si.y,0,-Bi.z,Bi.y,0,-Ji.z,Ji.y,Si.z,0,-Si.x,Bi.z,0,-Bi.x,Ji.z,0,-Ji.x,-Si.y,Si.x,0,-Bi.y,Bi.x,0,-Ji.y,Ji.x,0];return!Ca(e,As,gs,ms,Wo)||(e=[1,0,0,0,1,0,0,0,1],!Ca(e,As,gs,ms,Wo))?!1:(Xo.crossVectors(Si,Bi),e=[Xo.x,Xo.y,Xo.z],Ca(e,As,gs,ms,Wo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ln).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ln).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ii),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const ii=[new O,new O,new O,new O,new O,new O,new O,new O],Ln=new O,Yo=new os,As=new O,gs=new O,ms=new O,Si=new O,Bi=new O,Ji=new O,Ks=new O,Wo=new O,Xo=new O,Yi=new O;function Ca(i,t,e,n,s){for(let o=0,r=i.length-3;o<=r;o+=3){Yi.fromArray(i,o);const a=s.x*Math.abs(Yi.x)+s.y*Math.abs(Yi.y)+s.z*Math.abs(Yi.z),c=t.dot(Yi),l=e.dot(Yi),h=n.dot(Yi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const Ie=new O,Ko=new pt;let Wd=0;class rn extends Gi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Wd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Su,this.updateRanges=[],this.gpuType=Tn,this.version=0,this._normalizationScale=t!==void 0?Zr(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ko.fromBufferAttribute(this,e),Ko.applyMatrix3(t),this.setXY(e,Ko.x,Ko.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix3(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix4(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyNormalMatrix(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.transformDirection(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),o=this._normalize(o)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Yc(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):Wc(t,this.array)}}class Tu extends rn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class _u extends rn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class zt extends rn{constructor(t,e,n){super(new Float32Array(t),e,n)}}const Xd=new os,js=new O,Sa=new O;class zs{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Xd.setFromPoints(t).getCenter(n);let s=0;for(let o=0,r=t.length;o<r;o++)s=Math.max(s,n.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;js.subVectors(t,this.center);const e=js.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(js,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Sa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(js.copy(t.center).add(Sa)),this.expandByPoint(js.copy(t.center).sub(Sa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let Kd=0;const bn=new oe,Ba=new Me,Es=new O,wn=new os,qs=new os,Je=new O;class xe extends Gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=Ei(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(gd(t)?_u:Tu)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new $t().getNormalMatrix(t);n.applyNormalMatrix(o),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return bn.makeRotationFromQuaternion(t),this.applyMatrix4(bn),this}rotateX(t){return bn.makeRotationX(t),this.applyMatrix4(bn),this}rotateY(t){return bn.makeRotationY(t),this.applyMatrix4(bn),this}rotateZ(t){return bn.makeRotationZ(t),this.applyMatrix4(bn),this}translate(t,e,n){return bn.makeTranslation(t,e,n),this.applyMatrix4(bn),this}scale(t,e,n){return bn.makeScale(t,e,n),this.applyMatrix4(bn),this}lookAt(t){return Ba.lookAt(t),Ba.updateMatrix(),this.applyMatrix4(Ba.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Es).negate(),this.translate(Es.x,Es.y,Es.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,o=t.length;s<o;s++){const r=t[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new zt(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const o=t[s];e.setXYZ(s,o.x,o.y,o.z||0)}t.length>e.count&&jt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new os);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ue("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const o=e[n];wn.setFromBufferAttribute(o),this.morphTargetsRelative?(Je.addVectors(this.boundingBox.min,wn.min),this.boundingBox.expandByPoint(Je),Je.addVectors(this.boundingBox.max,wn.max),this.boundingBox.expandByPoint(Je)):(this.boundingBox.expandByPoint(wn.min),this.boundingBox.expandByPoint(wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ue('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ue("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){const n=this.boundingSphere.center;if(wn.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const a=e[o];qs.setFromBufferAttribute(a),this.morphTargetsRelative?(Je.addVectors(wn.min,qs.min),wn.expandByPoint(Je),Je.addVectors(wn.max,qs.max),wn.expandByPoint(Je)):(wn.expandByPoint(qs.min),wn.expandByPoint(qs.max))}wn.getCenter(n);let s=0;for(let o=0,r=t.count;o<r;o++)Je.fromBufferAttribute(t,o),s=Math.max(s,n.distanceToSquared(Je));if(e)for(let o=0,r=e.length;o<r;o++){const a=e[o],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Je.fromBufferAttribute(a,l),c&&(Es.fromBufferAttribute(t,l),Je.add(Es)),s=Math.max(s,n.distanceToSquared(Je))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ue('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ue("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,o=e.uv;let r=this.getAttribute("tangent");(r===void 0||r.count!==n.count)&&(r=new rn(new Float32Array(4*n.count),4),this.setAttribute("tangent",r));const a=[],c=[],l=new Uint8Array(n.count);for(let P=0;P<n.count;P++)a[P]=new O,c[P]=new O;const h=new O,f=new O,u=new O,d=new pt,p=new pt,E=new pt,g=new O,A=new O;function M(P,D,B){l[P]=l[D]=l[B]=1,h.fromBufferAttribute(n,P),f.fromBufferAttribute(n,D),u.fromBufferAttribute(n,B),d.fromBufferAttribute(o,P),p.fromBufferAttribute(o,D),E.fromBufferAttribute(o,B),f.sub(h),u.sub(h),p.sub(d),E.sub(d);const R=1/(p.x*E.y-E.x*p.y);isFinite(R)&&(g.copy(f).multiplyScalar(E.y).addScaledVector(u,-p.y).multiplyScalar(R),A.copy(u).multiplyScalar(p.x).addScaledVector(f,-E.x).multiplyScalar(R),a[P].add(g),a[D].add(g),a[B].add(g),c[P].add(A),c[D].add(A),c[B].add(A))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let P=0,D=S.length;P<D;++P){const B=S[P],R=B.start,F=B.count;for(let y=R,U=R+F;y<U;y+=3)M(t.getX(y+0),t.getX(y+1),t.getX(y+2))}const v=new O,w=new O,C=new O,m=new O;function x(P){C.fromBufferAttribute(s,P),m.copy(C);const D=a[P];v.copy(D),v.sub(C.multiplyScalar(C.dot(D))).normalize(),w.crossVectors(m,D);const R=w.dot(c[P])<0?-1:1;r.setXYZW(P,v.x,v.y,v.z,R)}for(let P=0,D=n.count;P<D;++P)l[P]&&x(P);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new rn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);const s=new O,o=new O,r=new O,a=new O,c=new O,l=new O,h=new O,f=new O;if(t)for(let u=0,d=t.count;u<d;u+=3){const p=t.getX(u+0),E=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,p),o.fromBufferAttribute(e,E),r.fromBufferAttribute(e,g),h.subVectors(r,o),f.subVectors(s,o),h.cross(f),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,E),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(E,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),o.fromBufferAttribute(e,u+1),r.fromBufferAttribute(e,u+2),h.subVectors(r,o),f.subVectors(s,o),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Je.fromBufferAttribute(t,e),Je.normalize(),t.setXYZ(e,Je.x,Je.y,Je.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,f=a.normalized,u=new l.constructor(c.length*h);let d=0,p=0;for(let E=0,g=c.length;E<g;E++){a.isInterleavedBufferAttribute?d=c[E]*a.data.stride+a.offset:d=c[E]*h;for(let A=0;A<h;A++)u[p++]=l[d++]}return new rn(u,h,f)}if(this.index===null)return jt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new xe,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const o=this.morphAttributes;for(const a in o){const c=[],l=o[a];for(let h=0,f=l.length;h<f;h++){const u=l[h],d=t(u,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,c=r.length;a<c;a++){const l=r[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let o=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let f=0,u=l.length;f<u;f++){const d=l[f];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const o=t.morphAttributes;for(const l in o){const h=[],f=o[l];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let l=0,h=r.length;l<h;l++){const f=r[l];this.addGroup(f.start,f.count,f.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class jd{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Su,this.updateRanges=[],this.version=0,this.uuid=Ei()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,o=this.stride;s<o;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=Kl(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);const n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=Kl(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function Kl(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ei()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}const ln=new O;class Or{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Zr(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.applyMatrix4(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.applyNormalMatrix(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.transformDirection(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),o=this._normalize(o)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=o,this}clone(t){if(t===void 0){Ir("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return new rn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Or(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Ir("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Yc(t,this.data.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):Wc(t,this.data.array)}}const Da=new O,qd=new O,Zd=new $t;class Wn{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Da.subVectors(n,e).cross(qd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){const s=t.delta(Da),o=this.normal.dot(s);if(o===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/o;return n===!0&&(r<0||r>1)?null:e.copy(t.start).addScaledVector(s,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Zd.getNormalMatrix(t),s=this.coplanarPoint(Da).applyMatrix4(t),o=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let $d=0;class rs extends Gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$d++}),this.uuid=Ei(),this.name="",this.type="Material",this.blending=fo,this.side=ts,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=su,this.blendDst=ou,this.blendEquation=ys,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new It(0,0,0),this.blendAlpha=0,this.depthFunc=Eo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ld,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ca,this.stencilZFail=ca,this.stencilZPass=ca,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){jt(`Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){jt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(o=>o.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(o){const r=[];for(const a in o){const c=o[a];delete c.metadata,r.push(c)}return r}if(e){const o=s(t.textures),r=s(t.images);o.length>0&&(n.textures=o),r.length>0&&(n.images=r)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new It().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Wn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new pt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new pt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let o=0;o!==s;++o)n[o]=e[o].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Pu extends rs{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new It(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let ws;const Zs=new O,Ms=new O,xs=new O,vs=new pt,$s=new pt,Uu=new oe,jo=new O,to=new O,qo=new O,jl=new pt,ba=new pt,ql=new pt;class t0 extends Me{constructor(t=new Pu){if(super(),this.isSprite=!0,this.type="Sprite",ws===void 0){ws=new xe;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new jd(e,5);ws.setIndex([0,1,2,0,2,3]),ws.setAttribute("position",new Or(n,3,0,!1)),ws.setAttribute("uv",new Or(n,2,3,!1))}this.geometry=ws,this.material=t,this.center=new pt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&ue('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ms.setFromMatrixScale(this.matrixWorld),Uu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),xs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ms.multiplyScalar(-xs.z);const n=this.material.rotation;let s,o;n!==0&&(o=Math.cos(n),s=Math.sin(n));const r=this.center;Zo(jo.set(-.5,-.5,0),xs,r,Ms,s,o),Zo(to.set(.5,-.5,0),xs,r,Ms,s,o),Zo(qo.set(.5,.5,0),xs,r,Ms,s,o),jl.set(0,0),ba.set(1,0),ql.set(1,1);let a=t.ray.intersectTriangle(jo,to,qo,!1,Zs);if(a===null&&(Zo(to.set(-.5,.5,0),xs,r,Ms,s,o),ba.set(0,1),a=t.ray.intersectTriangle(jo,qo,to,!1,Zs),a===null))return;const c=t.ray.origin.distanceTo(Zs);c<t.near||c>t.far||e.push({distance:c,point:Zs.clone(),uv:yn.getInterpolation(Zs,jo,to,qo,jl,ba,ql,new pt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){const e=super.toJSON(t);return e.object.center=this.center.toArray(),e}}function Zo(i,t,e,n,s,o){vs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?($s.x=o*vs.x-s*vs.y,$s.y=s*vs.x+o*vs.y):$s.copy(vs),i.copy(t),i.x+=$s.x,i.y+=$s.y,i.applyMatrix4(Uu)}const si=new O,Ra=new O,$o=new O,tr=new O;class qc{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,si)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=si.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(si.copy(this.origin).addScaledVector(this.direction,e),si.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ra.copy(t).add(e).multiplyScalar(.5),$o.copy(e).sub(t).normalize(),tr.copy(this.origin).sub(Ra);const o=t.distanceTo(e)*.5,r=-this.direction.dot($o),a=tr.dot(this.direction),c=-tr.dot($o),l=tr.lengthSq(),h=Math.abs(1-r*r);let f,u,d,p;if(h>0)if(f=r*c-a,u=r*a-c,p=o*h,f>=0)if(u>=-p)if(u<=p){const E=1/h;f*=E,u*=E,d=f*(f+r*u+2*a)+u*(r*f+u+2*c)+l}else u=o,f=Math.max(0,-(r*u+a)),d=-f*f+u*(u+2*c)+l;else u=-o,f=Math.max(0,-(r*u+a)),d=-f*f+u*(u+2*c)+l;else u<=-p?(f=Math.max(0,-(-r*o+a)),u=f>0?-o:Math.min(Math.max(-o,-c),o),d=-f*f+u*(u+2*c)+l):u<=p?(f=0,u=Math.min(Math.max(-o,-c),o),d=u*(u+2*c)+l):(f=Math.max(0,-(r*o+a)),u=f>0?o:Math.min(Math.max(-o,-c),o),d=-f*f+u*(u+2*c)+l);else u=r>0?-o:o,f=Math.max(0,-(r*u+a)),d=-f*f+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Ra).addScaledVector($o,u),d}intersectSphere(t,e){if(t.radius<0)return null;si.subVectors(t.center,this.origin);const n=si.dot(this.direction),s=si.dot(si)-n*n,o=t.radius*t.radius;if(s>o)return null;const r=Math.sqrt(o-s),a=n-r,c=n+r;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,o,r,a,c;const l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(o=(t.min.y-u.y)*h,r=(t.max.y-u.y)*h):(o=(t.max.y-u.y)*h,r=(t.min.y-u.y)*h),n>r||o>s||((o>n||isNaN(n))&&(n=o),(r<s||isNaN(s))&&(s=r),f>=0?(a=(t.min.z-u.z)*f,c=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,c=(t.min.z-u.z)*f),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,si)!==null}intersectTriangle(t,e,n,s,o){const r=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,f=t.x-r.x,u=t.y-r.y,d=t.z-r.z,p=e.x-r.x,E=e.y-r.y,g=e.z-r.z,A=n.x-r.x,M=n.y-r.y,S=n.z-r.z,v=Math.abs(c),w=Math.abs(l),C=Math.abs(h);let m,x,P,D,B,R,F,y,U,L,H,N;if(v>=w&&v>=C?(P=c,R=f,U=p,N=A,c>=0?(m=l,x=h,D=u,B=d,F=E,y=g,L=M,H=S):(m=h,x=l,D=d,B=u,F=g,y=E,L=S,H=M)):w>=C?(P=l,R=u,U=E,N=M,l>=0?(m=h,x=c,D=d,B=f,F=g,y=p,L=S,H=A):(m=c,x=h,D=f,B=d,F=p,y=g,L=A,H=S)):(P=h,R=d,U=g,N=S,h>=0?(m=c,x=l,D=f,B=u,F=p,y=E,L=A,H=M):(m=l,x=c,D=u,B=f,F=E,y=p,L=M,H=A)),P===0)return null;const b=m/P,V=x/P,Y=1/P,nt=D-b*R,ut=B-V*R,Z=F-b*U,at=y-V*U,ct=L-b*N,T=H-V*N,I=ct*at-T*Z,J=nt*T-ut*ct,ot=Z*ut-at*nt;if(s){if(I<0||J<0||ot<0)return null}else if((I<0||J<0||ot<0)&&(I>0||J>0||ot>0))return null;const $=I+J+ot;if($===0)return null;const z=Y*(I*R+J*U+ot*N);return($>0?z<0:z>0)?null:this.at(z/$,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Li extends rs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.combine=ru,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Zl=new oe,Wi=new qc,er=new zs,$l=new O,nr=new O,ir=new O,sr=new O,Qa=new O,or=new O,th=new O,rr=new O;class Zt extends Me{constructor(t=new xe,e=new Li){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,o=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(o&&a){or.set(0,0,0);for(let c=0,l=o.length;c<l;c++){const h=a[c],f=o[c];h!==0&&(Qa.fromBufferAttribute(f,t),r?or.addScaledVector(Qa,h):or.addScaledVector(Qa.sub(e),h))}e.add(or)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),er.copy(n.boundingSphere),er.applyMatrix4(o),Wi.copy(t.ray).recast(t.near),!(er.containsPoint(Wi.origin)===!1&&(Wi.intersectSphere(er,$l)===null||Wi.origin.distanceToSquared($l)>(t.far-t.near)**2))&&(Zl.copy(o).invert(),Wi.copy(t.ray).applyMatrix4(Zl),!(n.boundingBox!==null&&Wi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Wi)))}_computeIntersections(t,e,n){let s;const o=this.geometry,r=this.material,a=o.index,c=o.attributes.position,l=o.attributes.uv,h=o.attributes.uv1,f=o.attributes.normal,u=o.groups,d=o.drawRange;if(a!==null)if(Array.isArray(r))for(let p=0,E=u.length;p<E;p++){const g=u[p],A=r[g.materialIndex],M=Math.max(g.start,d.start),S=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let v=M,w=S;v<w;v+=3){const C=a.getX(v),m=a.getX(v+1),x=a.getX(v+2);s=ar(this,A,t,n,l,h,f,C,m,x),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const p=Math.max(0,d.start),E=Math.min(a.count,d.start+d.count);for(let g=p,A=E;g<A;g+=3){const M=a.getX(g),S=a.getX(g+1),v=a.getX(g+2);s=ar(this,r,t,n,l,h,f,M,S,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(r))for(let p=0,E=u.length;p<E;p++){const g=u[p],A=r[g.materialIndex],M=Math.max(g.start,d.start),S=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let v=M,w=S;v<w;v+=3){const C=v,m=v+1,x=v+2;s=ar(this,A,t,n,l,h,f,C,m,x),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const p=Math.max(0,d.start),E=Math.min(c.count,d.start+d.count);for(let g=p,A=E;g<A;g+=3){const M=g,S=g+1,v=g+2;s=ar(this,r,t,n,l,h,f,M,S,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function e0(i,t,e,n,s,o,r,a){let c;if(t.side===on?c=n.intersectTriangle(r,o,s,!0,a):c=n.intersectTriangle(s,o,r,t.side===ts,a),c===null)return null;rr.copy(a),rr.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(rr);return l<e.near||l>e.far?null:{distance:l,point:rr.clone(),object:i}}function ar(i,t,e,n,s,o,r,a,c,l){i.getVertexPosition(a,nr),i.getVertexPosition(c,ir),i.getVertexPosition(l,sr);const h=e0(i,t,e,n,nr,ir,sr,th);if(h){const f=new O;yn.getBarycoord(th,nr,ir,sr,f),s&&(h.uv=yn.getInterpolatedAttribute(s,a,c,l,f,new pt)),o&&(h.uv1=yn.getInterpolatedAttribute(o,a,c,l,f,new pt)),r&&(h.normal=yn.getInterpolatedAttribute(r,a,c,l,f,new O),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a,b:c,c:l,normal:new O,materialIndex:0};yn.getNormal(nr,ir,sr,u.normal),h.face=u,h.barycoord=f}return h}class as extends Ze{constructor(t=null,e=1,n=1,s,o,r,a,c,l=Ke,h=Ke,f,u){super(null,r,a,c,l,h,s,o,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class eh extends rn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Cs=new oe,nh=new oe,cr=[],ih=new os,n0=new oe,eo=new Zt,no=new zs;class an extends Zt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new eh(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,n0)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new os),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Cs),ih.copy(t.boundingBox).applyMatrix4(Cs),this.boundingBox.union(ih)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new zs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Cs),no.copy(t.boundingSphere).applyMatrix4(Cs),this.boundingSphere.union(no)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,o=n.length+1,r=t*o+1;for(let a=0;a<n.length;a++)n[a]=s[r+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(eo.geometry=this.geometry,eo.material=this.material,eo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),no.copy(this.boundingSphere),no.applyMatrix4(n),t.ray.intersectsSphere(no)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,Cs),nh.multiplyMatrices(n,Cs),eo.matrixWorld=nh,eo.raycast(t,cr);for(let r=0,a=cr.length;r<a;r++){const c=cr[r];c.instanceId=o,c.object=this,e.push(c)}cr.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new eh(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new as(new Float32Array(s*this.count),s,this.count,qr,Tn));const o=this.morphTexture.source.data.data;let r=0;for(let l=0;l<n.length;l++)r+=n[l];const a=this.geometry.morphTargetsRelative?1:1-r,c=s*t;return o[c]=a,o.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Xi=new zs,i0=new pt(.5,.5),lr=new O;class Bo{constructor(t=new Wn,e=new Wn,n=new Wn,s=new Wn,o=new Wn,r=new Wn){this.planes=[t,e,n,s,o,r]}set(t,e,n,s,o,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Hn,n=!1){const s=this.planes,o=t.elements,r=o[0],a=o[1],c=o[2],l=o[3],h=o[4],f=o[5],u=o[6],d=o[7],p=o[8],E=o[9],g=o[10],A=o[11],M=o[12],S=o[13],v=o[14],w=o[15];if(s[0].setComponents(l-r,d-h,A-p,w-M).normalize(),s[1].setComponents(l+r,d+h,A+p,w+M).normalize(),s[2].setComponents(l+a,d+f,A+E,w+S).normalize(),s[3].setComponents(l-a,d-f,A-E,w-S).normalize(),n)s[4].setComponents(c,u,g,v).normalize(),s[5].setComponents(l-c,d-u,A-g,w-v).normalize();else if(s[4].setComponents(l-c,d-u,A-g,w-v).normalize(),e===Hn)s[5].setComponents(l+c,d+u,A+g,w+v).normalize();else if(e===vo)s[5].setComponents(c,u,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Xi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Xi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Xi)}intersectsSprite(t){Xi.center.set(0,0,0);const e=i0.distanceTo(t.center);return Xi.radius=.7071067811865476+e,Xi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Xi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(lr.x=s.normal.x>0?t.max.x:t.min.x,lr.y=s.normal.y>0?t.max.y:t.min.y,lr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(lr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const sh=new oe;class Zc{constructor(){this.coordinateSystem=Hn,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){const o=e[s];sh.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),n[s]===void 0&&(n[s]=new Bo),n[s].setFromProjectionMatrix(sh,o.coordinateSystem,o.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Bo),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new Zc().copy(this)}}class s0 extends rs{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new It(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const oh=new oe,Rc=new qc,hr=new zs,ur=new O;class o0 extends Me{constructor(t=new xe,e=new s0){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.matrixWorld,o=t.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),hr.copy(n.boundingSphere),hr.applyMatrix4(s),hr.radius+=o,t.ray.intersectsSphere(hr)===!1)return;oh.copy(s).invert(),Rc.copy(t.ray).applyMatrix4(oh);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,f=n.attributes.position;if(l!==null){const u=Math.max(0,r.start),d=Math.min(l.count,r.start+r.count);for(let p=u,E=d;p<E;p++){const g=l.getX(p);ur.fromBufferAttribute(f,g),rh(ur,g,c,s,t,e,this)}}else{const u=Math.max(0,r.start),d=Math.min(f.count,r.start+r.count);for(let p=u,E=d;p<E;p++)ur.fromBufferAttribute(f,p),rh(ur,p,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function rh(i,t,e,n,s,o,r){const a=Rc.distanceSqToPoint(i);if(a<e){const c=new O;Rc.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;o.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class Fu extends Ze{constructor(t=[],e=Os,n,s,o,r,a,c,l,h){super(t,e,n,s,o,r,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Vs extends Ze{constructor(t,e,n,s,o,r,a,c,l){super(t,e,n,s,o,r,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class mi extends Ze{constructor(t,e,n=qn,s,o,r,a=Ke,c=Ke,l,h=Fi,f=1){if(h!==Fi&&h!==Pi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:t,height:e,depth:f};super(u,s,o,r,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Xc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class Lu extends mi{constructor(t,e=qn,n=Os,s,o,r=Ke,a=Ke,c,l=Fi){const h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,o,r,a,c,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class Iu extends Ze{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class fn extends xe{constructor(t=1,e=1,n=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:o,depthSegments:r};const a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);const c=[],l=[],h=[],f=[];let u=0,d=0;p("z","y","x",-1,-1,n,e,t,r,o,0),p("z","y","x",1,-1,n,e,-t,r,o,1),p("x","z","y",1,1,t,n,e,s,r,2),p("x","z","y",1,-1,t,n,-e,s,r,3),p("x","y","z",1,-1,t,e,n,s,o,4),p("x","y","z",-1,-1,t,e,-n,s,o,5),this.setIndex(c),this.setAttribute("position",new zt(l,3)),this.setAttribute("normal",new zt(h,3)),this.setAttribute("uv",new zt(f,2));function p(E,g,A,M,S,v,w,C,m,x,P){const D=v/m,B=w/x,R=v/2,F=w/2,y=C/2,U=m+1,L=x+1;let H=0,N=0;const b=new O;for(let V=0;V<L;V++){const Y=V*B-F;for(let nt=0;nt<U;nt++){const ut=nt*D-R;b[E]=ut*M,b[g]=Y*S,b[A]=y,l.push(b.x,b.y,b.z),b[E]=0,b[g]=0,b[A]=C>0?1:-1,h.push(b.x,b.y,b.z),f.push(nt/m),f.push(1-V/x),H+=1}}for(let V=0;V<x;V++)for(let Y=0;Y<m;Y++){const nt=u+Y+U*V,ut=u+Y+U*(V+1),Z=u+(Y+1)+U*(V+1),at=u+(Y+1)+U*V;c.push(nt,ut,at),c.push(ut,Z,at),N+=6}a.addGroup(d,N,P),d+=N,u+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class $c extends xe{constructor(t=1,e=1,n=4,s=8,o=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:o},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),o=Math.max(1,Math.floor(o));const r=[],a=[],c=[],l=[],h=e/2,f=Math.PI/2*t,u=e,d=2*f+u,p=n*2+o,E=s+1,g=new O,A=new O;for(let M=0;M<=p;M++){let S=0,v=0,w=0,C=0;if(M<=n){const P=M/n,D=P*Math.PI/2;v=-h-t*Math.cos(D),w=t*Math.sin(D),C=-t*Math.cos(D),S=P*f}else if(M<=n+o){const P=(M-n)/o;v=-h+P*e,w=t,C=0,S=f+P*u}else{const P=(M-n-o)/n,D=P*Math.PI/2;v=h+t*Math.sin(D),w=t*Math.cos(D),C=t*Math.sin(D),S=f+u+P*f}const m=Math.max(0,Math.min(1,S/d));let x=0;M===0?x=.5/s:M===p&&(x=-.5/s);for(let P=0;P<=s;P++){const D=P/s,B=D*Math.PI*2,R=Math.sin(B),F=Math.cos(B);A.x=-w*F,A.y=v,A.z=w*R,a.push(A.x,A.y,A.z),g.set(-w*F,C,w*R),g.normalize(),c.push(g.x,g.y,g.z),l.push(D+x,m)}if(M>0){const P=(M-1)*E;for(let D=0;D<s;D++){const B=P+D,R=P+D+1,F=M*E+D,y=M*E+D+1;r.push(B,R,F),r.push(R,y,F)}}}this.setIndex(r),this.setAttribute("position",new zt(a,3)),this.setAttribute("normal",new zt(c,3)),this.setAttribute("uv",new zt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $c(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class Re extends xe{constructor(t=1,e=1,n=1,s=32,o=1,r=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),o=Math.floor(o);const h=[],f=[],u=[],d=[];let p=0;const E=[],g=n/2;let A=0;M(),r===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new zt(f,3)),this.setAttribute("normal",new zt(u,3)),this.setAttribute("uv",new zt(d,2));function M(){const v=new O,w=new O;let C=0;const m=(e-t)/n;for(let x=0;x<=o;x++){const P=[],D=x/o,B=D*(e-t)+t;for(let R=0;R<=s;R++){const F=R/s,y=F*c+a,U=Math.sin(y),L=Math.cos(y);w.x=B*U,w.y=-D*n+g,w.z=B*L,f.push(w.x,w.y,w.z),v.set(U,m,L).normalize(),u.push(v.x,v.y,v.z),d.push(F,1-D),P.push(p++)}E.push(P)}for(let x=0;x<s;x++)for(let P=0;P<o;P++){const D=E[P][x],B=E[P+1][x],R=E[P+1][x+1],F=E[P][x+1];(t>0||P!==0)&&(h.push(D,B,F),C+=3),(e>0||P!==o-1)&&(h.push(B,R,F),C+=3)}l.addGroup(A,C,0),A+=C}function S(v){const w=p,C=new pt,m=new O;let x=0;const P=v===!0?t:e,D=v===!0?1:-1;for(let R=1;R<=s;R++)f.push(0,g*D,0),u.push(0,D,0),d.push(.5,.5),p++;const B=p;for(let R=0;R<=s;R++){const y=R/s*c+a,U=Math.cos(y),L=Math.sin(y);m.x=P*L,m.y=g*D,m.z=P*U,f.push(m.x,m.y,m.z),u.push(0,D,0),C.x=U*.5+.5,C.y=L*.5*D+.5,d.push(C.x,C.y),p++}for(let R=0;R<s;R++){const F=w+R,y=B+R;v===!0?h.push(y,y+1,F):h.push(y+1,y,F),x+=3}l.addGroup(A,x,v===!0?1:2),A+=x}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Re(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class tl extends Re{constructor(t=1,e=1,n=32,s=1,o=!1,r=0,a=Math.PI*2){super(0,t,e,n,s,o,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(t){return new tl(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Zn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){jt("Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),o=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),o+=n.distanceTo(s),e.push(o),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const o=n.length;let r;e?r=e:r=t*n[o-1];let a=0,c=o-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-r,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===r)return s/(o-1);const h=n[s],u=n[s+1]-h,d=(r-h)/u;return(s+d)/(o-1)}getTangent(t,e){let s=t-1e-4,o=t+1e-4;s<0&&(s=0),o>1&&(o=1);const r=this.getPoint(s),a=this.getPoint(o),c=e||(r.isVector2?new pt:new O);return c.copy(a).sub(r).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new O,s=[],o=[],r=[],a=new O,c=new oe;for(let d=0;d<=t;d++){const p=d/t;s[d]=this.getTangentAt(p,new O)}o[0]=new O,r[0]=new O;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),u<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),o[0].crossVectors(s[0],a),r[0].crossVectors(s[0],o[0]);for(let d=1;d<=t;d++){if(o[d]=o[d-1].clone(),r[d]=r[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(ne(s[d-1].dot(s[d]),-1,1));o[d].applyMatrix4(c.makeRotationAxis(a,p))}r[d].crossVectors(s[d],o[d])}if(e===!0){let d=Math.acos(ne(o[0].dot(o[t]),-1,1));d/=t,s[0].dot(a.crossVectors(o[0],o[t]))>0&&(d=-d);for(let p=1;p<=t;p++)o[p].applyMatrix4(c.makeRotationAxis(s[p],d*p)),r[p].crossVectors(s[p],o[p])}return{tangents:s,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}class el extends Zn{constructor(t=0,e=0,n=1,s=1,o=0,r=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new pt){const n=e,s=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(r?o=0:o=s),this.aClockwise===!0&&!r&&(o===s?o=-s:o=o-s);const a=this.aStartAngle+t*o;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=c-this.aX,d=l-this.aY;c=u*h-d*f+this.aX,l=u*f+d*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class r0 extends el{constructor(t,e,n,s,o,r){super(t,e,n,n,s,o,r),this.isArcCurve=!0,this.type="ArcCurve"}}function nl(){let i=0,t=0,e=0,n=0;function s(o,r,a,c){i=o,t=a,e=-3*o+3*r-2*a-c,n=2*o-2*r+a+c}return{initCatmullRom:function(o,r,a,c,l){s(r,a,l*(a-o),l*(c-r))},initNonuniformCatmullRom:function(o,r,a,c,l,h,f){let u=(r-o)/l-(a-o)/(l+h)+(a-r)/h,d=(a-r)/h-(c-r)/(h+f)+(c-a)/f;u*=h,d*=h,s(r,a,u,d)},calc:function(o){const r=o*o,a=r*o;return i+t*o+e*r+n*a}}}const ah=new O,ch=new O,ya=new nl,Ta=new nl,_a=new nl;class Pe extends Zn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new O){const n=e,s=this.points,o=s.length,r=(o-(this.closed?0:1))*t;let a=Math.floor(r),c=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:c===0&&a===o-1&&(a=o-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%o]:(ch.subVectors(s[0],s[1]).add(s[0]),l=ch);const f=s[a%o],u=s[(a+1)%o];if(this.closed||a+2<o?h=s[(a+2)%o]:(ah.subVectors(s[o-1],s[o-2]).add(s[o-1]),h=ah),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let p=Math.pow(l.distanceToSquared(f),d),E=Math.pow(f.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(h),d);E<1e-4&&(E=1),p<1e-4&&(p=E),g<1e-4&&(g=E),ya.initNonuniformCatmullRom(l.x,f.x,u.x,h.x,p,E,g),Ta.initNonuniformCatmullRom(l.y,f.y,u.y,h.y,p,E,g),_a.initNonuniformCatmullRom(l.z,f.z,u.z,h.z,p,E,g)}else this.curveType==="catmullrom"&&(ya.initCatmullRom(l.x,f.x,u.x,h.x,this.tension),Ta.initCatmullRom(l.y,f.y,u.y,h.y,this.tension),_a.initCatmullRom(l.z,f.z,u.z,h.z,this.tension));return n.set(ya.calc(c),Ta.calc(c),_a.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new O().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function lh(i,t,e,n,s){const o=(n-t)*.5,r=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+o+r)*c+(-3*e+3*n-2*o-r)*a+o*i+e}function a0(i,t){const e=1-i;return e*e*t}function c0(i,t){return 2*(1-i)*i*t}function l0(i,t){return i*i*t}function go(i,t,e,n){return a0(i,t)+c0(i,e)+l0(i,n)}function h0(i,t){const e=1-i;return e*e*e*t}function u0(i,t){const e=1-i;return 3*e*e*i*t}function f0(i,t){return 3*(1-i)*i*i*t}function d0(i,t){return i*i*i*t}function mo(i,t,e,n,s){return h0(i,t)+u0(i,e)+f0(i,n)+d0(i,s)}class Ou extends Zn{constructor(t=new pt,e=new pt,n=new pt,s=new pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new pt){const n=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(mo(t,s.x,o.x,r.x,a.x),mo(t,s.y,o.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class p0 extends Zn{constructor(t=new O,e=new O,n=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new O){const n=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(mo(t,s.x,o.x,r.x,a.x),mo(t,s.y,o.y,r.y,a.y),mo(t,s.z,o.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Nu extends Zn{constructor(t=new pt,e=new pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new pt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class A0 extends Zn{constructor(t=new O,e=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new O){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new O){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ku extends Zn{constructor(t=new pt,e=new pt,n=new pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new pt){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set(go(t,s.x,o.x,r.x),go(t,s.y,o.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Gu extends Zn{constructor(t=new O,e=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new O){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set(go(t,s.x,o.x,r.x),go(t,s.y,o.y,r.y),go(t,s.z,o.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Uo extends Zn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new pt){const n=e,s=this.points,o=(s.length-1)*t,r=Math.floor(o),a=o-r,c=s[r===0?r:r-1],l=s[r],h=s[r>s.length-2?s.length-1:r+1],f=s[r>s.length-3?s.length-1:r+2];return n.set(lh(a,c.x,l.x,h.x,f.x),lh(a,c.y,l.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new pt().fromArray(s))}return this}}var Nr=Object.freeze({__proto__:null,ArcCurve:r0,CatmullRomCurve3:Pe,CubicBezierCurve:Ou,CubicBezierCurve3:p0,EllipseCurve:el,LineCurve:Nu,LineCurve3:A0,QuadraticBezierCurve:ku,QuadraticBezierCurve3:Gu,SplineCurve:Uo});class g0 extends Zn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Nr[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let o=0;for(;o<s.length;){if(s[o]>=n){const r=s[o]-n,a=this.curves[o],c=a.getLength(),l=c===0?0:1-r/c;return a.getPointAt(l,e)}o++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,o=this.curves;s<o.length;s++){const r=o[s],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,c=r.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Nr[s.type]().fromJSON(s))}return this.cacheLengths=null,this}}class hh extends g0{constructor(t){super(),this.type="Path",this.currentPoint=new pt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Nu(this.currentPoint.clone(),new pt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const o=new ku(this.currentPoint.clone(),new pt(t,e),new pt(n,s));return this.curves.push(o),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,o,r){const a=new Ou(this.currentPoint.clone(),new pt(t,e),new pt(n,s),new pt(o,r));return this.curves.push(a),this.currentPoint.set(o,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Uo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,o,r){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,o,r),this}absarc(t,e,n,s,o,r){return this.absellipse(t,e,n,n,s,o,r),this}ellipse(t,e,n,s,o,r,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,o,r,a,c),this}absellipse(t,e,n,s,o,r,a,c){const l=new el(t,e,n,s,o,r,a,c);if(this.curves.length>0){const f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class kr extends hh{constructor(t){super(t),this.uuid=Ei(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new hh().fromJSON(s))}return this}}function m0(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let o=Hu(i,0,s,e,!0);const r=[];if(!o||o.next===o.prev)return r;let a,c,l;if(n&&(o=v0(i,t,o,e)),i.length>80*e){a=i[0],c=i[1];let h=a,f=c;for(let u=e;u<s;u+=e){const d=i[u],p=i[u+1];d<a&&(a=d),p<c&&(c=p),d>h&&(h=d),p>f&&(f=p)}l=Math.max(h-a,f-c),l=l!==0?32767/l:0}return Do(o,r,e,a,c,l,0),r}function Hu(i,t,e,n,s){let o;if(s===P0(i,t,e,n)>0)for(let r=t;r<e;r+=n)o=uh(r/n|0,i[r],i[r+1],o);else for(let r=e-n;r>=t;r-=n)o=uh(r/n|0,i[r],i[r+1],o);return o&&ks(o,o.next)&&(Ro(o),o=o.next),o}function is(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ks(e,e.next)||_e(e.prev,e,e.next)===0)){if(Ro(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Do(i,t,e,n,s,o,r){if(!i)return;!r&&o&&b0(i,n,s,o);let a=i;for(;i.prev!==i.next;){const c=i.prev,l=i.next;if(o?w0(i,n,s,o):E0(i)){t.push(c.i,i.i,l.i),Ro(i),i=l.next,a=l.next;continue}if(i=l,i===a){r?r===1?(i=M0(is(i),t),Do(i,t,e,n,s,o,2)):r===2&&x0(i,t,e,n,s,o):Do(is(i),t,e,n,s,o,1);break}}}function E0(i){const t=i.prev,e=i,n=i.next;if(_e(t,e,n)>=0)return!1;const s=t.x,o=e.x,r=n.x,a=t.y,c=e.y,l=n.y,h=Math.min(s,o,r),f=Math.min(a,c,l),u=Math.max(s,o,r),d=Math.max(a,c,l);let p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=f&&p.y<=d&&ao(s,a,o,c,r,l,p.x,p.y)&&_e(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function w0(i,t,e,n){const s=i.prev,o=i,r=i.next;if(_e(s,o,r)>=0)return!1;const a=s.x,c=o.x,l=r.x,h=s.y,f=o.y,u=r.y,d=Math.min(a,c,l),p=Math.min(h,f,u),E=Math.max(a,c,l),g=Math.max(h,f,u),A=Qc(d,p,t,e,n),M=Qc(E,g,t,e,n);let S=i.prevZ,v=i.nextZ;for(;S&&S.z>=A&&v&&v.z<=M;){if(S.x>=d&&S.x<=E&&S.y>=p&&S.y<=g&&S!==s&&S!==r&&ao(a,h,c,f,l,u,S.x,S.y)&&_e(S.prev,S,S.next)>=0||(S=S.prevZ,v.x>=d&&v.x<=E&&v.y>=p&&v.y<=g&&v!==s&&v!==r&&ao(a,h,c,f,l,u,v.x,v.y)&&_e(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;S&&S.z>=A;){if(S.x>=d&&S.x<=E&&S.y>=p&&S.y<=g&&S!==s&&S!==r&&ao(a,h,c,f,l,u,S.x,S.y)&&_e(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;v&&v.z<=M;){if(v.x>=d&&v.x<=E&&v.y>=p&&v.y<=g&&v!==s&&v!==r&&ao(a,h,c,f,l,u,v.x,v.y)&&_e(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function M0(i,t){let e=i;do{const n=e.prev,s=e.next.next;!ks(n,s)&&Vu(n,e,e.next,s)&&bo(n,s)&&bo(s,n)&&(t.push(n.i,e.i,s.i),Ro(e),Ro(e.next),e=i=s),e=e.next}while(e!==i);return is(e)}function x0(i,t,e,n,s,o){let r=i;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&y0(r,a)){let c=Ju(r,a);r=is(r,r.next),c=is(c,c.next),Do(r,t,e,n,s,o,0),Do(c,t,e,n,s,o,0);return}a=a.next}r=r.next}while(r!==i)}function v0(i,t,e,n){const s=[];for(let o=0,r=t.length;o<r;o++){const a=t[o]*n,c=o<r-1?t[o+1]*n:i.length,l=Hu(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(Q0(l))}s.sort(C0);for(let o=0;o<s.length;o++)e=S0(s[o],e);return e}function C0(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function S0(i,t){const e=B0(i,t);if(!e)return t;const n=Ju(e,i);return is(n,n.next),is(e,e.next)}function B0(i,t){let e=t;const n=i.x,s=i.y;let o=-1/0,r;if(ks(i,e))return e;do{if(ks(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>o&&(o=f,r=e.x<e.next.x?e:e.next,f===n))return r}e=e.next}while(e!==t);if(!r)return null;const a=r,c=r.x,l=r.y;let h=1/0;e=r;do{if(n>=e.x&&e.x>=c&&n!==e.x&&zu(s<l?n:o,s,c,l,s<l?o:n,s,e.x,e.y)){const f=Math.abs(s-e.y)/(n-e.x);bo(e,i)&&(f<h||f===h&&(e.x>r.x||e.x===r.x&&D0(r,e)))&&(r=e,h=f)}e=e.next}while(e!==a);return r}function D0(i,t){return _e(i.prev,i,t.prev)<0&&_e(t.next,i,i.next)<0}function b0(i,t,e,n){let s=i;do s.z===0&&(s.z=Qc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,R0(s)}function R0(i){let t,e=1;do{let n=i,s;i=null;let o=null;for(t=0;n;){t++;let r=n,a=0;for(let l=0;l<e&&(a++,r=r.nextZ,!!r);l++);let c=e;for(;a>0||c>0&&r;)a!==0&&(c===0||!r||n.z<=r.z)?(s=n,n=n.nextZ,a--):(s=r,r=r.nextZ,c--),o?o.nextZ=s:i=s,s.prevZ=o,o=s;n=r}o.nextZ=null,e*=2}while(t>1);return i}function Qc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Q0(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function zu(i,t,e,n,s,o,r,a){return(s-r)*(t-a)>=(i-r)*(o-a)&&(i-r)*(n-a)>=(e-r)*(t-a)&&(e-r)*(o-a)>=(s-r)*(n-a)}function ao(i,t,e,n,s,o,r,a){return!(i===r&&t===a)&&zu(i,t,e,n,s,o,r,a)}function y0(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!T0(i,t)&&(bo(i,t)&&bo(t,i)&&_0(i,t)&&(_e(i.prev,i,t.prev)||_e(i,t.prev,t))||ks(i,t)&&_e(i.prev,i,i.next)>0&&_e(t.prev,t,t.next)>0)}function _e(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ks(i,t){return i.x===t.x&&i.y===t.y}function Vu(i,t,e,n){const s=dr(_e(i,t,e)),o=dr(_e(i,t,n)),r=dr(_e(e,n,i)),a=dr(_e(e,n,t));return!!(s!==o&&r!==a||s===0&&fr(i,e,t)||o===0&&fr(i,n,t)||r===0&&fr(e,i,n)||a===0&&fr(e,t,n))}function fr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function dr(i){return i>0?1:i<0?-1:0}function T0(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Vu(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function bo(i,t){return _e(i.prev,i,i.next)<0?_e(i,t,i.next)>=0&&_e(i,i.prev,t)>=0:_e(i,t,i.prev)<0||_e(i,i.next,t)<0}function _0(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,o=(i.y+t.y)/2;do e.y>o!=e.next.y>o&&e.next.y!==e.y&&s<(e.next.x-e.x)*(o-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Ju(i,t){const e=yc(i.i,i.x,i.y),n=yc(t.i,t.x,t.y),s=i.next,o=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,o.next=n,n.prev=o,n}function uh(i,t,e,n){const s=yc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ro(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function yc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function P0(i,t,e,n){let s=0;for(let o=t,r=e-n;o<e;o+=n)s+=(i[r]-i[o])*(i[o+1]+i[r+1]),r=o;return s}class U0{static triangulate(t,e,n=2){return m0(t,e,n)}}class Ps{static area(t){const e=t.length;let n=0;for(let s=e-1,o=0;o<e;s=o++)n+=t[s].x*t[o].y-t[o].x*t[s].y;return n*.5}static isClockWise(t){return Ps.area(t)<0}static triangulateShape(t,e){const n=[],s=[],o=[];fh(t),dh(n,t);let r=t.length;e.forEach(fh);for(let c=0;c<e.length;c++)s.push(r),r+=e[c].length,dh(n,e[c]);const a=U0.triangulate(n,s);for(let c=0;c<a.length;c+=3)o.push(a.slice(c,c+3));return o}}function fh(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function dh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Qo extends xe{constructor(t=new kr([new pt(.5,.5),new pt(-.5,.5),new pt(-.5,-.5),new pt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],o=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];r(l)}this.setAttribute("position",new zt(s,3)),this.setAttribute("uv",new zt(o,2)),this.computeVertexNormals();function r(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1;let u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,E=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const A=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:F0;let S,v=!1,w,C,m,x;if(A){S=A.getSpacedPoints(h),v=!0,u=!1;const G=A.isCatmullRomCurve3?A.closed:!1;w=A.computeFrenetFrames(h,G),C=new O,m=new O,x=new O}u||(g=0,d=0,p=0,E=0);const P=a.extractPoints(l);let D=P.shape;const B=P.holes;if(!Ps.isClockWise(D)){D=D.reverse();for(let G=0,tt=B.length;G<tt;G++){const et=B[G];Ps.isClockWise(et)&&(B[G]=et.reverse())}}function F(G){const et=10000000000000001e-36;let dt=G[0];for(let ft=1;ft<=G.length;ft++){const At=ft%G.length,xt=G[At],Ut=xt.x-dt.x,Jt=xt.y-dt.y,Kt=Ut*Ut+Jt*Jt,W=Math.max(Math.abs(xt.x),Math.abs(xt.y),Math.abs(dt.x),Math.abs(dt.y)),Ae=et*W*W;if(Kt<=Ae){G.splice(At,1),ft--;continue}dt=xt}}F(D),B.forEach(F);const y=B.length,U=D;for(let G=0;G<y;G++){const tt=B[G];D=D.concat(tt)}function L(G,tt,et){return tt||ue("ExtrudeGeometry: vec does not exist"),G.clone().addScaledVector(tt,et)}const H=D.length;function N(G,tt,et){let dt,ft,At;const xt=G.x-tt.x,Ut=G.y-tt.y,Jt=et.x-G.x,Kt=et.y-G.y,W=xt*xt+Ut*Ut,Ae=xt*Kt-Ut*Jt;if(Math.abs(Ae)>Number.EPSILON){const Xt=Math.sqrt(W),le=Math.sqrt(Jt*Jt+Kt*Kt),Bt=tt.x-Ut/Xt,Ee=tt.y+xt/Xt,Vt=et.x-Kt/le,Yt=et.y+Jt/le,k=((Vt-Bt)*Kt-(Yt-Ee)*Jt)/(xt*Kt-Ut*Jt);dt=Bt+xt*k-G.x,ft=Ee+Ut*k-G.y;const Q=dt*dt+ft*ft;if(Q<=2)return new pt(dt,ft);At=Math.sqrt(Q/2)}else{let Xt=!1;xt>Number.EPSILON?Jt>Number.EPSILON&&(Xt=!0):xt<-Number.EPSILON?Jt<-Number.EPSILON&&(Xt=!0):Math.sign(Ut)===Math.sign(Kt)&&(Xt=!0),Xt?(dt=-Ut,ft=xt,At=Math.sqrt(W)):(dt=xt,ft=Ut,At=Math.sqrt(W/2))}return new pt(dt/At,ft/At)}const b=[];for(let G=0,tt=U.length,et=tt-1,dt=G+1;G<tt;G++,et++,dt++)et===tt&&(et=0),dt===tt&&(dt=0),b[G]=N(U[G],U[et],U[dt]);const V=[];let Y,nt=b.concat();for(let G=0,tt=y;G<tt;G++){const et=B[G];Y=[];for(let dt=0,ft=et.length,At=ft-1,xt=dt+1;dt<ft;dt++,At++,xt++)At===ft&&(At=0),xt===ft&&(xt=0),Y[dt]=N(et[dt],et[At],et[xt]);V.push(Y),nt=nt.concat(Y)}let ut;if(g===0)ut=Ps.triangulateShape(U,B);else{const G=[],tt=[];for(let et=0;et<g;et++){const dt=et/g,ft=d*Math.cos(dt*Math.PI/2),At=p*Math.sin(dt*Math.PI/2)+E;for(let xt=0,Ut=U.length;xt<Ut;xt++){const Jt=L(U[xt],b[xt],At);J(Jt.x,Jt.y,-ft),dt===0&&G.push(Jt)}for(let xt=0,Ut=y;xt<Ut;xt++){const Jt=B[xt];Y=V[xt];const Kt=[];for(let W=0,Ae=Jt.length;W<Ae;W++){const Xt=L(Jt[W],Y[W],At);J(Xt.x,Xt.y,-ft),dt===0&&Kt.push(Xt)}dt===0&&tt.push(Kt)}}ut=Ps.triangulateShape(G,tt)}const Z=ut.length,at=p+E;for(let G=0;G<H;G++){const tt=u?L(D[G],nt[G],at):D[G];v?(m.copy(w.normals[0]).multiplyScalar(tt.x),C.copy(w.binormals[0]).multiplyScalar(tt.y),x.copy(S[0]).add(m).add(C),J(x.x,x.y,x.z)):J(tt.x,tt.y,0)}for(let G=1;G<=h;G++)for(let tt=0;tt<H;tt++){const et=u?L(D[tt],nt[tt],at):D[tt];v?(m.copy(w.normals[G]).multiplyScalar(et.x),C.copy(w.binormals[G]).multiplyScalar(et.y),x.copy(S[G]).add(m).add(C),J(x.x,x.y,x.z)):J(et.x,et.y,f/h*G)}for(let G=g-1;G>=0;G--){const tt=G/g,et=d*Math.cos(tt*Math.PI/2),dt=p*Math.sin(tt*Math.PI/2)+E;for(let ft=0,At=U.length;ft<At;ft++){const xt=L(U[ft],b[ft],dt);J(xt.x,xt.y,f+et)}for(let ft=0,At=B.length;ft<At;ft++){const xt=B[ft];Y=V[ft];for(let Ut=0,Jt=xt.length;Ut<Jt;Ut++){const Kt=L(xt[Ut],Y[Ut],dt);v?J(Kt.x,Kt.y+S[h-1].y,S[h-1].x+et):J(Kt.x,Kt.y,f+et)}}}ct(),T();function ct(){const G=s.length/3;if(u){let tt=0,et=H*tt;for(let dt=0;dt<Z;dt++){const ft=ut[dt];ot(ft[2]+et,ft[1]+et,ft[0]+et)}tt=h+g*2,et=H*tt;for(let dt=0;dt<Z;dt++){const ft=ut[dt];ot(ft[0]+et,ft[1]+et,ft[2]+et)}}else{for(let tt=0;tt<Z;tt++){const et=ut[tt];ot(et[2],et[1],et[0])}for(let tt=0;tt<Z;tt++){const et=ut[tt];ot(et[0]+H*h,et[1]+H*h,et[2]+H*h)}}n.addGroup(G,s.length/3-G,0)}function T(){const G=s.length/3;let tt=0;I(U,tt),tt+=U.length;for(let et=0,dt=B.length;et<dt;et++){const ft=B[et];I(ft,tt),tt+=ft.length}n.addGroup(G,s.length/3-G,1)}function I(G,tt){let et=G.length;for(;--et>=0;){const dt=et;let ft=et-1;ft<0&&(ft=G.length-1);for(let At=0,xt=h+g*2;At<xt;At++){const Ut=H*At,Jt=H*(At+1),Kt=tt+dt+Ut,W=tt+ft+Ut,Ae=tt+ft+Jt,Xt=tt+dt+Jt;$(Kt,W,Ae,Xt)}}}function J(G,tt,et){c.push(G),c.push(tt),c.push(et)}function ot(G,tt,et){z(G),z(tt),z(et);const dt=s.length/3,ft=M.generateTopUV(n,s,dt-3,dt-2,dt-1);K(ft[0]),K(ft[1]),K(ft[2])}function $(G,tt,et,dt){z(G),z(tt),z(dt),z(tt),z(et),z(dt);const ft=s.length/3,At=M.generateSideWallUV(n,s,ft-6,ft-3,ft-2,ft-1);K(At[0]),K(At[1]),K(At[3]),K(At[1]),K(At[2]),K(At[3])}function z(G){s.push(c[G*3+0]),s.push(c[G*3+1]),s.push(c[G*3+2])}function K(G){o.push(G.x),o.push(G.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return L0(e,n,t)}static fromJSON(t,e){const n=[];for(let o=0,r=t.shapes.length;o<r;o++){const a=e[t.shapes[o]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Nr[s.type]().fromJSON(s)),new Qo(n,t.options)}}const F0={generateTopUV:function(i,t,e,n,s){const o=t[e*3],r=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new pt(o,r),new pt(a,c),new pt(l,h)]},generateSideWallUV:function(i,t,e,n,s,o){const r=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],f=t[n*3+2],u=t[s*3],d=t[s*3+1],p=t[s*3+2],E=t[o*3],g=t[o*3+1],A=t[o*3+2];return Math.abs(a-h)<Math.abs(r-l)?[new pt(r,1-c),new pt(l,1-f),new pt(u,1-p),new pt(E,1-A)]:[new pt(a,1-c),new pt(h,1-f),new pt(d,1-p),new pt(g,1-A)]}};function L0(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const o=i[n];e.shapes.push(o.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Fo extends xe{constructor(t=[new pt(0,-.5),new pt(.5,0),new pt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ne(s,0,Math.PI*2);const o=[],r=[],a=[],c=[],l=[],h=1/e,f=new O,u=new pt,d=new O,p=new O,E=new O;let g=0,A=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:g=t[M+1].x-t[M].x,A=t[M+1].y-t[M].y,d.x=A*1,d.y=-g,d.z=A*0,E.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:E.normalize(),c.push(E.x,E.y,E.z);break;default:g=t[M+1].x-t[M].x,A=t[M+1].y-t[M].y,d.x=A*1,d.y=-g,d.z=A*0,p.copy(d),d.x+=E.x,d.y+=E.y,d.z+=E.z,d.normalize(),c.push(d.x,d.y,d.z),E.copy(p)}for(let M=0;M<=e;M++){const S=n+M*h*s,v=Math.sin(S),w=Math.cos(S);for(let C=0;C<=t.length-1;C++){f.x=t[C].x*v,f.y=t[C].y,f.z=t[C].x*w,r.push(f.x,f.y,f.z),u.x=M/e,u.y=C/(t.length-1),a.push(u.x,u.y);const m=c[3*C+0]*v,x=c[3*C+1],P=c[3*C+0]*w;l.push(m,x,P)}}for(let M=0;M<e;M++)for(let S=0;S<t.length-1;S++){const v=S+M*t.length,w=v,C=v+t.length,m=v+t.length+1,x=v+1;o.push(w,C,x),o.push(m,x,C)}this.setIndex(o),this.setAttribute("position",new zt(r,3)),this.setAttribute("uv",new zt(a,2)),this.setAttribute("normal",new zt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fo(t.points,t.segments,t.phiStart,t.phiLength)}}class We extends xe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const o=t/2,r=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,f=t/a,u=e/c,d=[],p=[],E=[],g=[];for(let A=0;A<h;A++){const M=A*u-r;for(let S=0;S<l;S++){const v=S*f-o;p.push(v,-M,0),E.push(0,0,1),g.push(S/a),g.push(1-A/c)}}for(let A=0;A<c;A++)for(let M=0;M<a;M++){const S=M+l*A,v=M+l*(A+1),w=M+1+l*(A+1),C=M+1+l*A;d.push(S,v,C),d.push(v,w,C)}this.setIndex(d),this.setAttribute("position",new zt(p,3)),this.setAttribute("normal",new zt(E,3)),this.setAttribute("uv",new zt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new We(t.width,t.height,t.widthSegments,t.heightSegments)}}class il extends xe{constructor(t=.5,e=1,n=32,s=1,o=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:o,thetaLength:r},n=Math.max(3,n),s=Math.max(1,s);const a=[],c=[],l=[],h=[];let f=t;const u=(e-t)/s,d=new O,p=new pt;for(let E=0;E<=s;E++){for(let g=0;g<=n;g++){const A=o+g/n*r;d.x=f*Math.cos(A),d.y=f*Math.sin(A),c.push(d.x,d.y,d.z),l.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,h.push(p.x,p.y)}f+=u}for(let E=0;E<s;E++){const g=E*(n+1);for(let A=0;A<n;A++){const M=A+g,S=M,v=M+n+1,w=M+n+2,C=M+1;a.push(S,v,C),a.push(v,w,C)}}this.setIndex(a),this.setAttribute("position",new zt(c,3)),this.setAttribute("normal",new zt(l,3)),this.setAttribute("uv",new zt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new il(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class pe extends xe{constructor(t=1,e=32,n=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(r+a,Math.PI);let l=0;const h=[],f=new O,u=new O,d=[],p=[],E=[],g=[];for(let A=0;A<=n;A++){const M=[],S=A/n,v=r+S*a,w=t*Math.cos(v),C=Math.sqrt(t*t-w*w);let m=0;A===0&&r===0?m=.5/e:A===n&&c===Math.PI&&(m=-.5/e);for(let x=0;x<=e;x++){const P=x/e,D=s+P*o;f.x=-C*Math.cos(D),f.y=w,f.z=C*Math.sin(D),p.push(f.x,f.y,f.z),u.copy(f).normalize(),E.push(u.x,u.y,u.z),g.push(P+m,1-S),M.push(l++)}h.push(M)}for(let A=0;A<n;A++)for(let M=0;M<e;M++){const S=h[A][M+1],v=h[A][M],w=h[A+1][M],C=h[A+1][M+1];(A!==0||r>0)&&d.push(S,v,C),(A!==n-1||c<Math.PI)&&d.push(v,w,C)}this.setIndex(d),this.setAttribute("position",new zt(p,3)),this.setAttribute("normal",new zt(E,3)),this.setAttribute("uv",new zt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pe(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Ai extends xe{constructor(t=1,e=.4,n=12,s=48,o=Math.PI*2,r=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:o,thetaStart:r,thetaLength:a},n=Math.floor(n),s=Math.floor(s);const c=[],l=[],h=[],f=[],u=new O,d=new O,p=new O;for(let E=0;E<=n;E++){const g=r+E/n*a;for(let A=0;A<=s;A++){const M=A/s*o;d.x=(t+e*Math.cos(g))*Math.cos(M),d.y=(t+e*Math.cos(g))*Math.sin(M),d.z=e*Math.sin(g),l.push(d.x,d.y,d.z),u.x=t*Math.cos(M),u.y=t*Math.sin(M),p.subVectors(d,u).normalize(),h.push(p.x,p.y,p.z),f.push(A/s),f.push(E/n)}}for(let E=1;E<=n;E++)for(let g=1;g<=s;g++){const A=(s+1)*E+g-1,M=(s+1)*(E-1)+g-1,S=(s+1)*(E-1)+g,v=(s+1)*E+g;c.push(A,M,v),c.push(M,S,v)}this.setIndex(c),this.setAttribute("position",new zt(l,3)),this.setAttribute("normal",new zt(h,3)),this.setAttribute("uv",new zt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ai(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}class dn extends xe{constructor(t=new Gu(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),e=64,n=1,s=8,o=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:o};const r=t.computeFrenetFrames(e,o);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;const a=new O,c=new O,l=new pt;let h=new O;const f=[],u=[],d=[],p=[];E(),this.setIndex(p),this.setAttribute("position",new zt(f,3)),this.setAttribute("normal",new zt(u,3)),this.setAttribute("uv",new zt(d,2));function E(){for(let S=0;S<e;S++)g(S);g(o===!1?e:0),M(),A()}function g(S){h=t.getPointAt(S/e,h);const v=r.normals[S],w=r.binormals[S];for(let C=0;C<=s;C++){const m=C/s*Math.PI*2,x=Math.sin(m),P=-Math.cos(m);c.x=P*v.x+x*w.x,c.y=P*v.y+x*w.y,c.z=P*v.z+x*w.z,c.normalize(),u.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,f.push(a.x,a.y,a.z)}}function A(){for(let S=1;S<=e;S++)for(let v=1;v<=s;v++){const w=(s+1)*(S-1)+(v-1),C=(s+1)*S+(v-1),m=(s+1)*S+v,x=(s+1)*(S-1)+v;p.push(w,C,x),p.push(C,m,x)}}function M(){for(let S=0;S<=e;S++)for(let v=0;v<=s;v++)l.x=S/e,l.y=v/s,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new dn(new Nr[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}function Gs(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];if(ph(s))s.isRenderTargetTexture?(jt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(ph(s[0])){const o=[];for(let r=0,a=s.length;r<a;r++)o[r]=s[r].clone();t[e][n]=o}else t[e][n]=s.slice();else t[e][n]=s}}return t}function hn(i){const t={};for(let e=0;e<i.length;e++){const n=Gs(i[e]);for(const s in n)t[s]=n[s]}return t}function ph(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function I0(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Yu(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ce.workingColorSpace}const O0={clone:Gs,merge:hn};var N0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,k0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class zn extends rs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=N0,this.fragmentShader=k0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Gs(t.uniforms),this.uniformsGroups=I0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const n in t.uniforms){const s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new It().setHex(s.value);break;case"v2":this.uniforms[n].value=new pt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new O().fromArray(s.value);break;case"v4":this.uniforms[n].value=new De().fromArray(s.value);break;case"m3":this.uniforms[n].value=new $t().fromArray(s.value);break;case"m4":this.uniforms[n].value=new oe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class G0 extends zn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ee extends rs{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new It(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bc,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Lo extends ee{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new pt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ne(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new It(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new It(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new It(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Ls('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Ls('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class H0 extends rs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ad,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class z0 extends rs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Pa={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Ah(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Ah(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Ah(i){try{const t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}class V0{constructor(t,e,n){const s=this;let o=!1,r=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,o===!1&&s.onStart!==void 0&&s.onStart(h,r,a),o=!0},this.itemEnd=function(h){r++,s.onProgress!==void 0&&s.onProgress(h,r,a),r===a&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){const f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=l.length;f<u;f+=2){const d=l[f],p=l[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const J0=new V0;class sl{constructor(t){this.manager=t!==void 0?t:J0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,o){n.load(t,s,e,o)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}}sl.DEFAULT_MATERIAL_NAME="__DEFAULT";const Ss=new WeakMap;class Y0 extends sl{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const o=this,r=Pa.get(`image:${t}`);if(r!==void 0){if(r.complete===!0)o.manager.itemStart(t),setTimeout(function(){e&&e(r),o.manager.itemEnd(t)},0);else{let f=Ss.get(r);f===void 0&&(f=[],Ss.set(r,f)),f.push({onLoad:e,onError:s})}return r}const a=Co("img");function c(){h(),e&&e(this);const f=Ss.get(this)||[];for(let u=0;u<f.length;u++){const d=f[u];d.onLoad&&d.onLoad(this)}Ss.delete(this),o.manager.itemEnd(t)}function l(f){h(),s&&s(f),Pa.remove(`image:${t}`);const u=Ss.get(this)||[];for(let d=0;d<u.length;d++){const p=u[d];p.onError&&p.onError(f)}Ss.delete(this),o.manager.itemError(t),o.manager.itemEnd(t)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Pa.add(`image:${t}`,a),o.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}}class ol extends sl{constructor(t){super(t)}load(t,e,n,s){const o=new Ze,r=new Y0(this.manager);return r.setPriority(this.priority),r.setCache(this.cache),r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(t,function(a){o.image=a,o.needsUpdate=!0,e!==void 0&&e(o)},n,s),o}}class Wu extends Me{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new It(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}const Ua=new oe,gh=new O,mh=new O;class Xu{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pt(512,512),this.mapType=Cn,this.map=null,this.mapPass=null,this.matrix=new oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Bo,this._frameExtents=new pt(1,1),this._viewportCount=1,this._viewports=[new De(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;gh.setFromMatrixPosition(t.matrixWorld),e.position.copy(gh),mh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(mh),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Ua.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Ua,t.coordinateSystem,t.reversedDepth);const o=this._frameExtents,r=s?s.z/o.x:1,a=s?s.w/o.y:1,c=s?s.x/o.x:0,l=s?s.y/o.y:0;t.coordinateSystem===vo||t.reversedDepth?e.set(.5*r,0,0,.5*r+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):e.set(.5*r,0,0,.5*r+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),e.multiply(Ua)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const pr=new O,Ar=new Be,Vn=new O;class Ku extends Me{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new oe,this.projectionMatrix=new oe,this.projectionMatrixInverse=new oe,this.coordinateSystem=Hn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(pr,Ar,Vn),Vn.x===1&&Vn.y===1&&Vn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pr,Ar,Vn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(pr,Ar,Vn),Vn.x===1&&Vn.y===1&&Vn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pr,Ar,Vn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Di=new O,Eh=new pt,wh=new pt;class xn extends Ku{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=So*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(po*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return So*2*Math.atan(Math.tan(po*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Di.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Di.x,Di.y).multiplyScalar(-t/Di.z),Di.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Di.x,Di.y).multiplyScalar(-t/Di.z)}getViewSize(t,e){return this.getViewBounds(t,Eh,wh),e.subVectors(wh,Eh)}setViewOffset(t,e,n,s,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(po*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,o=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,l=r.fullHeight;o+=r.offsetX*s/c,e-=r.offsetY*n/l,s*=r.width/c,n*=r.height/l}const a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class W0 extends Xu{constructor(){super(new xn(90,1,.5,500)),this.isPointLightShadow=!0}}class X0 extends Wu{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new W0}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class ju extends Ku{constructor(t=-1,e=1,n=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=n-t,r=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=l*this.view.offsetX,r=o+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class K0 extends Xu{constructor(){super(new ju(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class qu extends Wu{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Me.DEFAULT_UP),this.updateMatrix(),this.target=new Me,this.shadow=new K0}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}const Bs=-90,Ds=1;class Tc extends Me{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new xn(Bs,Ds,t,e);s.layers=this.layers,this.add(s);const o=new xn(Bs,Ds,t,e);o.layers=this.layers,this.add(o);const r=new xn(Bs,Ds,t,e);r.layers=this.layers,this.add(r);const a=new xn(Bs,Ds,t,e);a.layers=this.layers,this.add(a);const c=new xn(Bs,Ds,t,e);c.layers=this.layers,this.add(c);const l=new xn(Bs,Ds,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,o,r,a,c]=e;for(const l of e)this.remove(l);if(t===Hn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===vo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,c,l,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const E=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=E,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class j0 extends xn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}class Mh{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ne(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(ne(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class q0 extends Gi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}}function xh(i,t,e,n){const s=Z0(n);switch(e){case wu:return i*t;case qr:return i*t/s.components*s.byteLength;case Hc:return i*t/s.components*s.byteLength;case ns:return i*t*2/s.components*s.byteLength;case zc:return i*t*2/s.components*s.byteLength;case Mu:return i*t*3/s.components*s.byteLength;case Gn:return i*t*4/s.components*s.byteLength;case Vc:return i*t*4/s.components*s.byteLength;case Sr:case Br:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Dr:case br:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Za:case tc:return Math.max(i,16)*Math.max(t,8)/4;case qa:case $a:return Math.max(i,8)*Math.max(t,8)/2;case ec:case nc:case sc:case oc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ic:case Ur:case rc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ac:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case cc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case lc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case hc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case uc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case fc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case dc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case pc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ac:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case gc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case mc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ec:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case wc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Mc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case xc:case vc:case Cc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Sc:case Bc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Fr:case Dc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Z0(i){switch(i){case Cn:case Au:return{byteLength:1,components:1};case Mo:case gu:case Dn:return{byteLength:2,components:1};case kc:case Gc:return{byteLength:2,components:4};case qn:case Nc:case Tn:return{byteLength:4,components:1};case mu:case Eu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Oc}}));typeof window<"u"&&(window.__THREE__?jt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Oc);function Zu(){let i=null,t=!1,e=null,n=null;function s(o,r){n=i.requestAnimationFrame(s),e(o,r)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){i=o}}}function $0(i){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,f=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){const h=c.array,f=c.updateRanges;if(i.bindBuffer(l,a),f.length===0)i.bufferSubData(l,0,h);else{f.sort((d,p)=>d.start-p.start);let u=0;for(let d=1;d<f.length;d++){const p=f[u],E=f[d];E.start<=p.start+p.count+1?p.count=Math.max(p.count,E.start+E.count-p.start):(++u,f[u]=E)}f.length=u+1;for(let d=0,p=f.length;d<p;d++){const E=f[d];i.bufferSubData(l,E.start*h.BYTES_PER_ELEMENT,h,E.start,E.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function r(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:o,update:r}}var tp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ep=`#ifdef USE_ALPHAHASH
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
#endif`,np=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ip=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,op=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,rp=`#ifdef USE_AOMAP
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
#endif`,ap=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,cp=`#ifdef USE_BATCHING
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
#endif`,lp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,hp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,up=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,fp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,dp=`#ifdef USE_IRIDESCENCE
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
#endif`,pp=`#ifdef USE_BUMPMAP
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
#endif`,Ap=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,gp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,mp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ep=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,wp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Mp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,xp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,vp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Cp=`#define PI 3.141592653589793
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
} // validated`,Sp=`vec3 transformedNormal = objectNormal;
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
#endif`,Bp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Dp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,bp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Rp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Qp="gl_FragColor = linearToOutputTexel( gl_FragColor );",yp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Tp=`#ifdef USE_ENVMAP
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
#endif`,_p=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Pp=`#ifdef USE_ENVMAP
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
#endif`,Up=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Fp=`#ifdef USE_ENVMAP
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
#endif`,Lp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ip=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Op=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Np=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,kp=`#ifdef USE_GRADIENTMAP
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
}`,Gp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Hp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Vp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Jp=`#ifdef USE_ENVMAP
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
#endif`,Yp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Wp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Xp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Kp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,jp=`PhysicalMaterial material;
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
#endif`,qp=`uniform sampler2D dfgLUT;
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
}`,Zp=`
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
#endif`,$p=`#if defined( RE_IndirectDiffuse )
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
#endif`,tA=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,eA=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,nA=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,iA=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sA=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,oA=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,rA=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,aA=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,cA=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,lA=`#if defined( USE_POINTS_UV )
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
#endif`,hA=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,uA=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,fA=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,dA=`#if defined( USE_MORPHCOLORS )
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
#endif`,pA=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,AA=`#ifdef USE_MORPHTARGETS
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
#endif`,gA=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mA=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,EA=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,wA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,MA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xA=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,vA=`#ifdef USE_NORMALMAP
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
#endif`,CA=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,SA=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,BA=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,DA=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,bA=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,RA=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,QA=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,yA=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,TA=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_A=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,PA=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,UA=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,FA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,LA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,IA=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,OA=`float getShadowMask() {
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
}`,NA=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,kA=`#ifdef USE_SKINNING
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
#endif`,GA=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,HA=`#ifdef USE_SKINNING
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
#endif`,zA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,VA=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,JA=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,YA=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,WA=`#ifdef USE_TRANSMISSION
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
#endif`,XA=`#ifdef USE_TRANSMISSION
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
#endif`,KA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ZA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const $A=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,tg=`uniform sampler2D t2D;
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
}`,eg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ng=`uniform float backgroundBlurriness;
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
}`,ig=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,og=`#include <common>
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
}`,rg=`#if DEPTH_PACKING == 3200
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
}`,ag=`#define DISTANCE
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
}`,cg=`#define DISTANCE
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
}`,lg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,hg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ug=`uniform float scale;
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
}`,fg=`uniform vec3 diffuse;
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
}`,dg=`#include <common>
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
}`,pg=`uniform vec3 diffuse;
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
}`,Ag=`#define LAMBERT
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
}`,gg=`#define LAMBERT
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
}`,mg=`#define MATCAP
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
}`,Eg=`#define MATCAP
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
}`,wg=`#define NORMAL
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
}`,Mg=`#define NORMAL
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
}`,xg=`#define PHONG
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
}`,vg=`#define PHONG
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
}`,Cg=`#define STANDARD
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
}`,Sg=`#define STANDARD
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
}`,Bg=`#define TOON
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
}`,Dg=`#define TOON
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
}`,bg=`uniform float size;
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
}`,Rg=`uniform vec3 diffuse;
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
}`,Qg=`#include <common>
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
}`,yg=`uniform vec3 color;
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
}`,Tg=`uniform float rotation;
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
}`,_g=`uniform vec3 diffuse;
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
}`,ie={alphahash_fragment:tp,alphahash_pars_fragment:ep,alphamap_fragment:np,alphamap_pars_fragment:ip,alphatest_fragment:sp,alphatest_pars_fragment:op,aomap_fragment:rp,aomap_pars_fragment:ap,batching_pars_vertex:cp,batching_vertex:lp,begin_vertex:hp,beginnormal_vertex:up,bsdfs:fp,iridescence_fragment:dp,bumpmap_pars_fragment:pp,clipping_planes_fragment:Ap,clipping_planes_pars_fragment:gp,clipping_planes_pars_vertex:mp,clipping_planes_vertex:Ep,color_fragment:wp,color_pars_fragment:Mp,color_pars_vertex:xp,color_vertex:vp,common:Cp,defaultnormal_vertex:Sp,displacementmap_pars_vertex:Bp,displacementmap_vertex:Dp,emissivemap_fragment:bp,emissivemap_pars_fragment:Rp,colorspace_fragment:Qp,colorspace_pars_fragment:yp,envmap_fragment:Tp,envmap_common_pars_fragment:_p,envmap_pars_fragment:Pp,envmap_pars_vertex:Up,envmap_physical_pars_fragment:Jp,envmap_vertex:Fp,fog_vertex:Lp,fog_pars_vertex:Ip,fog_fragment:Op,fog_pars_fragment:Np,gradientmap_pars_fragment:kp,lightmap_pars_fragment:Gp,lights_lambert_fragment:Hp,lights_lambert_pars_fragment:zp,lights_pars_begin:Vp,lights_toon_fragment:Yp,lights_toon_pars_fragment:Wp,lights_phong_fragment:Xp,lights_phong_pars_fragment:Kp,lights_physical_fragment:jp,lights_physical_pars_fragment:qp,lights_fragment_begin:Zp,lights_fragment_maps:$p,lights_fragment_end:tA,lightprobes_pars_fragment:eA,logdepthbuf_fragment:nA,logdepthbuf_pars_fragment:iA,logdepthbuf_pars_vertex:sA,logdepthbuf_vertex:oA,map_fragment:rA,map_pars_fragment:aA,map_particle_fragment:cA,map_particle_pars_fragment:lA,metalnessmap_fragment:hA,metalnessmap_pars_fragment:uA,morphinstance_vertex:fA,morphcolor_vertex:dA,morphnormal_vertex:pA,morphtarget_pars_vertex:AA,morphtarget_vertex:gA,normal_fragment_begin:mA,normal_fragment_maps:EA,normal_pars_fragment:wA,normal_pars_vertex:MA,normal_vertex:xA,normalmap_pars_fragment:vA,clearcoat_normal_fragment_begin:CA,clearcoat_normal_fragment_maps:SA,clearcoat_pars_fragment:BA,iridescence_pars_fragment:DA,opaque_fragment:bA,packing:RA,premultiplied_alpha_fragment:QA,project_vertex:yA,dithering_fragment:TA,dithering_pars_fragment:_A,roughnessmap_fragment:PA,roughnessmap_pars_fragment:UA,shadowmap_pars_fragment:FA,shadowmap_pars_vertex:LA,shadowmap_vertex:IA,shadowmask_pars_fragment:OA,skinbase_vertex:NA,skinning_pars_vertex:kA,skinning_vertex:GA,skinnormal_vertex:HA,specularmap_fragment:zA,specularmap_pars_fragment:VA,tonemapping_fragment:JA,tonemapping_pars_fragment:YA,transmission_fragment:WA,transmission_pars_fragment:XA,uv_pars_fragment:KA,uv_pars_vertex:jA,uv_vertex:qA,worldpos_vertex:ZA,background_vert:$A,background_frag:tg,backgroundCube_vert:eg,backgroundCube_frag:ng,cube_vert:ig,cube_frag:sg,depth_vert:og,depth_frag:rg,distance_vert:ag,distance_frag:cg,equirect_vert:lg,equirect_frag:hg,linedashed_vert:ug,linedashed_frag:fg,meshbasic_vert:dg,meshbasic_frag:pg,meshlambert_vert:Ag,meshlambert_frag:gg,meshmatcap_vert:mg,meshmatcap_frag:Eg,meshnormal_vert:wg,meshnormal_frag:Mg,meshphong_vert:xg,meshphong_frag:vg,meshphysical_vert:Cg,meshphysical_frag:Sg,meshtoon_vert:Bg,meshtoon_frag:Dg,points_vert:bg,points_frag:Rg,shadow_vert:Qg,shadow_frag:yg,sprite_vert:Tg,sprite_frag:_g},_t={common:{diffuse:{value:new It(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $t}},envmap:{envMap:{value:null},envMapRotation:{value:new $t},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $t},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new It(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new It(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0},uvTransform:{value:new $t}},sprite:{diffuse:{value:new It(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}}},Xn={basic:{uniforms:hn([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.fog]),vertexShader:ie.meshbasic_vert,fragmentShader:ie.meshbasic_frag},lambert:{uniforms:hn([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new It(0)},envMapIntensity:{value:1}}]),vertexShader:ie.meshlambert_vert,fragmentShader:ie.meshlambert_frag},phong:{uniforms:hn([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new It(0)},specular:{value:new It(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ie.meshphong_vert,fragmentShader:ie.meshphong_frag},standard:{uniforms:hn([_t.common,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.roughnessmap,_t.metalnessmap,_t.fog,_t.lights,{emissive:{value:new It(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag},toon:{uniforms:hn([_t.common,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.gradientmap,_t.fog,_t.lights,{emissive:{value:new It(0)}}]),vertexShader:ie.meshtoon_vert,fragmentShader:ie.meshtoon_frag},matcap:{uniforms:hn([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,{matcap:{value:null}}]),vertexShader:ie.meshmatcap_vert,fragmentShader:ie.meshmatcap_frag},points:{uniforms:hn([_t.points,_t.fog]),vertexShader:ie.points_vert,fragmentShader:ie.points_frag},dashed:{uniforms:hn([_t.common,_t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ie.linedashed_vert,fragmentShader:ie.linedashed_frag},depth:{uniforms:hn([_t.common,_t.displacementmap]),vertexShader:ie.depth_vert,fragmentShader:ie.depth_frag},normal:{uniforms:hn([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,{opacity:{value:1}}]),vertexShader:ie.meshnormal_vert,fragmentShader:ie.meshnormal_frag},sprite:{uniforms:hn([_t.sprite,_t.fog]),vertexShader:ie.sprite_vert,fragmentShader:ie.sprite_frag},background:{uniforms:{uvTransform:{value:new $t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ie.background_vert,fragmentShader:ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $t}},vertexShader:ie.backgroundCube_vert,fragmentShader:ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ie.cube_vert,fragmentShader:ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ie.equirect_vert,fragmentShader:ie.equirect_frag},distance:{uniforms:hn([_t.common,_t.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ie.distance_vert,fragmentShader:ie.distance_frag},shadow:{uniforms:hn([_t.lights,_t.fog,{color:{value:new It(0)},opacity:{value:1}}]),vertexShader:ie.shadow_vert,fragmentShader:ie.shadow_frag}};Xn.physical={uniforms:hn([Xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $t},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $t},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new $t},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $t},sheen:{value:0},sheenColor:{value:new It(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $t},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $t},attenuationDistance:{value:0},attenuationColor:{value:new It(0)},specularColor:{value:new It(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $t},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $t}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag};const gr={r:0,b:0,g:0},Pg=new oe,$u=new $t;$u.set(-1,0,0,0,1,0,0,0,1);function Ug(i,t,e,n,s,o){const r=new It(0);let a=s===!0?0:1,c,l,h=null,f=0,u=null;function d(M){let S=M.isScene===!0?M.background:null;if(S&&S.isTexture){const v=M.backgroundBlurriness>0;S=t.get(S,v)}return S}function p(M){let S=!1;const v=d(M);v===null?g(r,a):v&&v.isColor&&(g(v,1),S=!0);const w=i.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,o),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function E(M,S){const v=d(S);v&&v.isCubeTexture?(l===void 0&&(l=new Zt(new fn(1,1,1),new zn({name:"BackgroundCubeMaterial",uniforms:Gs(Xn.backgroundCube.uniforms),vertexShader:Xn.backgroundCube.vertexShader,fragmentShader:Xn.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(w,C,m){this.matrixWorld.copyPosition(m.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=v,l.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Pg.makeRotationFromEuler(S.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply($u),l.material.toneMapped=ce.getTransfer(v.colorSpace)!==we,(h!==v||f!==v.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=v,f=v.version,u=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Zt(new We(2,2),new zn({name:"BackgroundMaterial",uniforms:Gs(Xn.background.uniforms),vertexShader:Xn.background.vertexShader,fragmentShader:Xn.background.fragmentShader,side:ts,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=ce.getTransfer(v.colorSpace)!==we,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||f!==v.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,f=v.version,u=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function g(M,S){M.getRGB(gr,Yu(i)),e.buffers.color.setClear(gr.r,gr.g,gr.b,S,o)}function A(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return r},setClearColor:function(M,S=1){r.set(M),a=S,g(r,a)},getClearAlpha:function(){return a},setClearAlpha:function(M){a=M,g(r,a)},render:p,addToRenderList:E,dispose:A}}function Fg(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let o=s,r=!1;function a(B,R,F,y,U){let L=!1;const H=f(B,y,F,R);o!==H&&(o=H,l(o.object)),L=d(B,y,F,U),L&&p(B,y,F,U),U!==null&&t.update(U,i.ELEMENT_ARRAY_BUFFER),(L||r)&&(r=!1,v(B,R,F,y),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function c(){return i.createVertexArray()}function l(B){return i.bindVertexArray(B)}function h(B){return i.deleteVertexArray(B)}function f(B,R,F,y){const U=y.wireframe===!0;let L=n[R.id];L===void 0&&(L={},n[R.id]=L);const H=B.isInstancedMesh===!0?B.id:0;let N=L[H];N===void 0&&(N={},L[H]=N);let b=N[F.id];b===void 0&&(b={},N[F.id]=b);let V=b[U];return V===void 0&&(V=u(c()),b[U]=V),V}function u(B){const R=[],F=[],y=[];for(let U=0;U<e;U++)R[U]=0,F[U]=0,y[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:F,attributeDivisors:y,object:B,attributes:{},index:null}}function d(B,R,F,y){const U=o.attributes,L=R.attributes;let H=0;const N=F.getAttributes();for(const b in N)if(N[b].location>=0){const Y=U[b];let nt=L[b];if(nt===void 0&&(b==="instanceMatrix"&&B.instanceMatrix&&(nt=B.instanceMatrix),b==="instanceColor"&&B.instanceColor&&(nt=B.instanceColor)),Y===void 0||Y.attribute!==nt||nt&&Y.data!==nt.data)return!0;H++}return o.attributesNum!==H||o.index!==y}function p(B,R,F,y){const U={},L=R.attributes;let H=0;const N=F.getAttributes();for(const b in N)if(N[b].location>=0){let Y=L[b];Y===void 0&&(b==="instanceMatrix"&&B.instanceMatrix&&(Y=B.instanceMatrix),b==="instanceColor"&&B.instanceColor&&(Y=B.instanceColor));const nt={};nt.attribute=Y,Y&&Y.data&&(nt.data=Y.data),U[b]=nt,H++}o.attributes=U,o.attributesNum=H,o.index=y}function E(){const B=o.newAttributes;for(let R=0,F=B.length;R<F;R++)B[R]=0}function g(B){A(B,0)}function A(B,R){const F=o.newAttributes,y=o.enabledAttributes,U=o.attributeDivisors;F[B]=1,y[B]===0&&(i.enableVertexAttribArray(B),y[B]=1),U[B]!==R&&(i.vertexAttribDivisor(B,R),U[B]=R)}function M(){const B=o.newAttributes,R=o.enabledAttributes;for(let F=0,y=R.length;F<y;F++)R[F]!==B[F]&&(i.disableVertexAttribArray(F),R[F]=0)}function S(B,R,F,y,U,L,H){H===!0?i.vertexAttribIPointer(B,R,F,U,L):i.vertexAttribPointer(B,R,F,y,U,L)}function v(B,R,F,y){E();const U=y.attributes,L=F.getAttributes(),H=R.defaultAttributeValues;for(const N in L){const b=L[N];if(b.location>=0){let V=U[N];if(V===void 0&&(N==="instanceMatrix"&&B.instanceMatrix&&(V=B.instanceMatrix),N==="instanceColor"&&B.instanceColor&&(V=B.instanceColor)),V!==void 0){const Y=V.normalized,nt=V.itemSize,ut=t.get(V);if(ut===void 0)continue;const Z=ut.buffer,at=ut.type,ct=ut.bytesPerElement,T=at===i.INT||at===i.UNSIGNED_INT||V.gpuType===Nc;if(V.isInterleavedBufferAttribute){const I=V.data,J=I.isInterleavedBuffer===!0?I.stride:I.itemSize,ot=V.offset;if(I.isInstancedInterleavedBuffer||I.isInstancedBufferAttribute){for(let $=0;$<b.locationSize;$++)A(b.location+$,I.meshPerAttribute);B.isInstancedMesh!==!0&&y._maxInstanceCount===void 0&&(y._maxInstanceCount=I.meshPerAttribute*I.count)}else for(let $=0;$<b.locationSize;$++)g(b.location+$);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let $=0;$<b.locationSize;$++)S(b.location+$,nt/b.locationSize,at,Y,J*ct,(ot+nt/b.locationSize*$)*ct,T)}else{if(V.isInstancedBufferAttribute){for(let I=0;I<b.locationSize;I++)A(b.location+I,V.meshPerAttribute);B.isInstancedMesh!==!0&&y._maxInstanceCount===void 0&&(y._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let I=0;I<b.locationSize;I++)g(b.location+I);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let I=0;I<b.locationSize;I++)S(b.location+I,nt/b.locationSize,at,Y,nt*ct,nt/b.locationSize*I*ct,T)}}else if(H!==void 0){const Y=H[N];if(Y!==void 0)switch(Y.length){case 2:i.vertexAttrib2fv(b.location,Y);break;case 3:i.vertexAttrib3fv(b.location,Y);break;case 4:i.vertexAttrib4fv(b.location,Y);break;default:i.vertexAttrib1fv(b.location,Y)}}}}M()}function w(){P();for(const B in n){const R=n[B];for(const F in R){const y=R[F];for(const U in y){const L=y[U];for(const H in L)h(L[H].object),delete L[H];delete y[U]}}delete n[B]}}function C(B){if(n[B.id]===void 0)return;const R=n[B.id];for(const F in R){const y=R[F];for(const U in y){const L=y[U];for(const H in L)h(L[H].object),delete L[H];delete y[U]}}delete n[B.id]}function m(B){for(const R in n){const F=n[R];for(const y in F){const U=F[y];if(U[B.id]===void 0)continue;const L=U[B.id];for(const H in L)h(L[H].object),delete L[H];delete U[B.id]}}}function x(B){for(const R in n){const F=n[R],y=B.isInstancedMesh===!0?B.id:0,U=F[y];if(U!==void 0){for(const L in U){const H=U[L];for(const N in H)h(H[N].object),delete H[N];delete U[L]}delete F[y],Object.keys(F).length===0&&delete n[R]}}}function P(){D(),r=!0,o!==s&&(o=s,l(o.object))}function D(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:D,dispose:w,releaseStatesOfGeometry:C,releaseStatesOfObject:x,releaseStatesOfProgram:m,initAttributes:E,enableAttribute:g,disableUnusedAttributes:M}}function Lg(i,t,e){let n;function s(c){n=c}function o(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function r(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function a(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let u=0;for(let d=0;d<h;d++)u+=l[d];e.update(u,n,1)}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a}function Ig(i,t,e,n){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const m=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(m){return!(m!==Gn&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(m){const x=m===Dn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(m!==Cn&&m!==Tn&&!x&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(m){if(m==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(jt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&jt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&jt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),E=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),A=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),C=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:E,maxCubemapSize:g,maxAttributes:A,maxVertexUniforms:M,maxVaryings:S,maxFragmentUniforms:v,maxSamples:w,samples:C}}function Og(i){const t=this;let e=null,n=0,s=!1,o=!1;const r=new Wn,a=new $t,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){const d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){o=!0,h(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){const p=f.clippingPlanes,E=f.clipIntersection,g=f.clipShadows,A=i.get(f);if(!s||p===null||p.length===0||o&&!g)o?h(null):l();else{const M=o?0:n,S=M*4;let v=A.clippingState||null;c.value=v,v=h(p,u,S,d);for(let w=0;w!==S;++w)v[w]=e[w];A.clippingState=v,this.numIntersection=E?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,p){const E=f!==null?f.length:0;let g=null;if(E!==0){if(g=c.value,p!==!0||g===null){const A=d+E*4,M=u.matrixWorldInverse;a.getNormalMatrix(M),(g===null||g.length<A)&&(g=new Float32Array(A));for(let S=0,v=d;S!==E;++S,v+=4)r.copy(f[S]).applyMatrix4(M,a),r.normal.toArray(g,v),g[v+3]=r.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=E,t.numIntersection=0,g}}class rl extends Sn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Fu(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new fn(5,5,5),o=new zn({name:"CubemapFromEquirect",uniforms:Gs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:on,blending:Fs});o.uniforms.tEquirect.value=e;const r=new Zt(s,o),a=e.minFilter;return e.minFilter===kn&&(e.minFilter=Fe),new Tc(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,s);t.setRenderTarget(o)}}const vh=256,Ng=3,kg=20,tf=256,ef=16,Gg=3,Hg=new O,zg=new It;class Gr{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Tc(1,10,null),this._boxMesh=new Zt(new fn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,o={}){const{size:r=256,position:a=Hg}=o,c=this._renderer;this._setSize(r);const l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);const f=c.autoClear,u=c.autoClearColor,d=c.autoClearDepth,p=c.autoClearStencil,E=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,E===null&&(t.background=c.getClearColor(zg));const g=new Tc(n,s,h);return g.position.copy(a),g.update(c,t),c.autoClear=f,c.autoClearColor=u,c.autoClearDepth=d,c.autoClearStencil=p,t.background=E,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(vh,Du(t))}_fromTexture(t,e){t.mapping===Os||t.mapping===wo?this._setSize(t.image.length===0?vh:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){const t=this._cubeSize,e=Ch(t,!1,!1),n=Math.log2(t)-Ng;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ch(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){const s=this._boxMesh,o=this._cubeCamera;s.material=n,o.renderTarget=t,o.activeMipmapLevel=e;const r=t.width>>e;t.viewport.set(0,0,r,r),o.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Os||t.mapping===wo?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bh()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Sh()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Vg(),this._integrationMaterial=Jg());const e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const o=this._integrationMaterial.uniforms;o.envMap.value=this._sourceTarget.texture,o.sourceLod.value=Math.log2(e/ef);for(let r=0;r<=n;r++){const a=Gr.lodToRoughness(r,n);if(r>n-Gg)o.roughness.value=a,this._renderCube(t,r,this._integrationMaterial);else{const c=a>0?Math.log2(e)+.5*Math.log2(6/(tf*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._renderCube(t,r,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Yg());const n=this._blurMaterial,s=n.uniforms,o=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=o.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(o,0,n)}}function Ch(i,t,e){return new rl(i,{minFilter:kn,generateMipmaps:t,type:Dn,colorSpace:xo,depthBuffer:e})}function Io(i,t,e){return new zn({name:i,uniforms:t,vertexShader:ie.cube_vert,fragmentShader:e,side:on,blending:Fs,depthTest:!1,depthWrite:!1})}function Vg(){return Io("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${tf}u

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
	`)}function Jg(){return Io("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ef}},`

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
	`)}function Yg(){return Io("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${kg}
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
	`)}function Sh(){return Io("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Bh(){return Io("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Wg(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?r(u):o(u)}function o(u){if(u&&u.isTexture){const d=u.mapping;if(d===Cr||d===ra)if(t.has(u)){const p=t.get(u).texture;return a(p,u.mapping)}else{const p=u.image;if(p&&p.height>0){const E=new rl(p.height);return E.fromEquirectangularTexture(i,u),t.set(u,E),u.addEventListener("dispose",l),a(E.texture,u.mapping)}else return null}}return u}function r(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){const d=u.mapping,p=d===Cr||d===ra,E=d===Os||d===wo;if(p||E){let g=e.get(u);const A=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==A)return n===null&&(n=new Gr(i)),g=p?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{const M=u.image;return p&&M&&M.height>0||E&&M&&c(M)?(n===null&&(n=new Gr(i)),g=p?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function a(u,d){return d===Cr?u.mapping=Os:d===ra&&(u.mapping=wo),u}function c(u){let d=0;const p=6;for(let E=0;E<p;E++)u[E]!==void 0&&d++;return d===p}function l(u){const d=u.target;d.removeEventListener("dispose",l);const p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(u){const d=u.target;d.removeEventListener("dispose",h);const p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Xg(i){const t={};function e(n){if(t[n]!==void 0)return t[n];const s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Ls("WebGLRenderer: "+n+" extension not supported."),s}}}function Kg(i,t,e,n){const s={},o=new WeakMap,r=new FinalizationRegistry(p=>delete s[p]);function a(p){c(p.target)}function c(p){p.index!==null&&t.remove(p.index);for(const g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",a),delete s[p.id],r.unregister(p);const E=o.get(p);E&&(t.remove(E),o.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function l(p,E){return s[E.id]!==void 0||(E.addEventListener("dispose",a),s[E.id]=new WeakRef(E),r.register(E,E.id,E),e.memory.geometries++),E}function h(p){const E=p.attributes;for(const g in E)t.update(E[g],i.ARRAY_BUFFER)}function f(p){const E=p.index,g=p.attributes.position;let A=0;if(g===void 0)return;const M=E!==null?E.array.length:g.array.length/3-1,S=g.count>=65535?_u:Tu,v=new S(Math.ceil(M/3)*6,1),w=v.array;if(E!==null){const m=E.array;A=E.version;for(let x=0,P=0;x<M;x+=3){const D=m[x+0],B=m[x+1],R=m[x+2];w[P++]=D,w[P++]=B,w[P++]=B,w[P++]=R,w[P++]=R,w[P++]=D}}else{A=g.version;for(let m=0,x=0;m<M;m+=3){const P=m+0,D=m+1,B=m+2;w[x++]=P,w[x++]=D,w[x++]=D,w[x++]=B,w[x++]=B,w[x++]=P}}v.version=A;const C=o.get(p);C&&t.remove(C),o.set(p,v)}function u(p){const E=o.get(p);if(E){const g=p.index;g!==null&&E.version<g.version&&f(p)}else f(p);return o.get(p)}function d(){for(const p in s){const E=s[p].deref();E!==void 0&&c(E)}}return{get:l,update:h,getWireframeAttribute:u,dispose:d}}function jg(i,t,e){let n;function s(f){n=f}let o,r;function a(f){o=f.type,r=f.bytesPerElement}function c(f,u){i.drawElements(n,u,o,f*r),e.update(u,n,1)}function l(f,u,d){d!==0&&(i.drawElementsInstanced(n,u,o,f*r,d),e.update(u,n,d))}function h(f,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,o,f,0,d);let E=0;for(let g=0;g<d;g++)E+=u[g];e.update(E,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function qg(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,r,a){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=a*(o/3);break;case i.LINES:e.lines+=a*(o/2);break;case i.LINE_STRIP:e.lines+=a*(o-1);break;case i.LINE_LOOP:e.lines+=a*o;break;case i.POINTS:e.points+=a*o;break;default:ue("WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Zg(i,t,e){const n=new WeakMap,s=new De;function o(r,a,c){const l=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0;let u=n.get(a);if(u===void 0||u.count!==f){let P=function(){m.dispose(),n.delete(a),a.removeEventListener("dispose",P)};u!==void 0&&u.texture.dispose();const d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,E=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],A=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let S=0;d===!0&&(S=1),p===!0&&(S=2),E===!0&&(S=3);let v=a.attributes.position.count*S,w=1;v>t.maxTextureSize&&(w=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);const C=new Float32Array(v*w*4*f),m=new bu(C,v,w,f);m.type=Tn,m.needsUpdate=!0;const x=S*4;for(let D=0;D<f;D++){const B=g[D],R=A[D],F=M[D],y=v*w*4*D;for(let U=0;U<B.count;U++){const L=U*x;d===!0&&(s.fromBufferAttribute(B,U),C[y+L+0]=s.x,C[y+L+1]=s.y,C[y+L+2]=s.z,C[y+L+3]=0),p===!0&&(s.fromBufferAttribute(R,U),C[y+L+4]=s.x,C[y+L+5]=s.y,C[y+L+6]=s.z,C[y+L+7]=0),E===!0&&(s.fromBufferAttribute(F,U),C[y+L+8]=s.x,C[y+L+9]=s.y,C[y+L+10]=s.z,C[y+L+11]=F.itemSize===4?s.w:1)}}u={count:f,texture:m,size:new pt(v,w)},n.set(a,u),a.addEventListener("dispose",P)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let d=0;for(let E=0;E<l.length;E++)d+=l[E];const p=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:o}}function $g(i,t,e,n,s){let o=new WeakMap;function r(l){const h=s.render.frame,f=l.geometry,u=t.get(l,f);if(o.get(u)!==h&&(t.update(u),o.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),o.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),o.set(l,h))),l.isSkinnedMesh){const d=l.skeleton;o.get(d)!==h&&(d.update(),o.set(d,h))}return u}function a(){o=new WeakMap}function c(l){const h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:a}}const tm={[au]:"LINEAR_TONE_MAPPING",[cu]:"REINHARD_TONE_MAPPING",[lu]:"CINEON_TONE_MAPPING",[hu]:"ACES_FILMIC_TONE_MAPPING",[fu]:"AGX_TONE_MAPPING",[du]:"NEUTRAL_TONE_MAPPING",[uu]:"CUSTOM_TONE_MAPPING"};function em(i,t,e,n,s,o){const r=new Sn(t,e,{type:i,depthBuffer:s,stencilBuffer:o,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,c=null,l=null;const h=new xe;h.setAttribute("position",new zt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new zt([0,2,0,0,2,0],2));const f=new G0({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Zt(h,f),d=new ju(-1,1,1,-1,0,1);let p=null,E=null,g=!1,A,M=null,S=[],v=!1;this.setSize=function(w,C){r.setSize(w,C),a!==null&&a.setSize(w,C),c!==null&&c.setSize(w,C);for(let m=0;m<S.length;m++){const x=S[m];x.setSize&&x.setSize(w,C)}},this.setEffects=function(w){S=w,v=S.length>0&&S[0].isRenderPass===!0;const C=r.width,m=r.height;S.length>0&&a===null&&(a=new Sn(C,m,{type:Dn,depthBuffer:!1,stencilBuffer:!1}),c=new Sn(C,m,{type:Dn,depthBuffer:!1,stencilBuffer:!1}));const x=s===!0&&S.some(P=>P.needsDepthTexture===!0);x!==(r.depthTexture!==null)&&(x===!0&&l===null&&(l=new mi(C,m),o===!0&&(l.format=Pi,l.type=Ns)),r.dispose(),r.depthTexture=x?l:null,r.resolveDepthBuffer=x,r.storeMultisampledDepthBuffer=x);for(let P=0;P<S.length;P++){const D=S[P];D.setSize&&D.setSize(C,m),x&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(l)}},this.begin=function(w,C){if(g||w.toneMapping===di&&S.length===0)return!1;if(M=C,C!==null){const m=C.width,x=C.height;(r.width!==m||r.height!==x)&&this.setSize(m,x)}return v===!1&&w.setRenderTarget(r),A=w.toneMapping,w.toneMapping=di,!0},this.hasRenderPass=function(){return v},this.end=function(w,C){w.toneMapping=A,g=!0;let m=r,x=a;for(let P=0;P<S.length;P++){const D=S[P];D.enabled!==!1&&(D.render(w,x,m,C),D.needsSwap!==!1&&(m=x,x=x===a?c:a))}if(p!==w.outputColorSpace||E!==w.toneMapping){p=w.outputColorSpace,E=w.toneMapping,f.defines={},ce.getTransfer(p)===we&&(f.defines.SRGB_TRANSFER="");const P=tm[E];P&&(f.defines[P]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=m.texture,w.setRenderTarget(M),w.render(u,d),M=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){r.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}const nf=new Ze,sf=new mi(1,1),of=new Lu(1),rf=new bu,af=new Ru,cf=new Fu,Dh=[],bh=[],Rh=new Float32Array(16),Qh=new Float32Array(9),yh=new Float32Array(4);function Js(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let o=Dh[s];if(o===void 0&&(o=new Float32Array(s),Dh[s]=o),t!==0){n.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,i[r].toArray(o,a)}return o}function Ge(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function He(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function $r(i,t){let e=bh[t];e===void 0&&(e=new Int32Array(t),bh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function nm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function im(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;i.uniform2fv(this.addr,t),He(e,t)}}function sm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ge(e,t))return;i.uniform3fv(this.addr,t),He(e,t)}}function om(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;i.uniform4fv(this.addr,t),He(e,t)}}function rm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),He(e,t)}else{if(Ge(e,n))return;yh.set(n),i.uniformMatrix2fv(this.addr,!1,yh),He(e,n)}}function am(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),He(e,t)}else{if(Ge(e,n))return;Qh.set(n),i.uniformMatrix3fv(this.addr,!1,Qh),He(e,n)}}function cm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),He(e,t)}else{if(Ge(e,n))return;Rh.set(n),i.uniformMatrix4fv(this.addr,!1,Rh),He(e,n)}}function lm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function hm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;i.uniform2iv(this.addr,t),He(e,t)}}function um(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;i.uniform3iv(this.addr,t),He(e,t)}}function fm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;i.uniform4iv(this.addr,t),He(e,t)}}function dm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function pm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;i.uniform2uiv(this.addr,t),He(e,t)}}function Am(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;i.uniform3uiv(this.addr,t),He(e,t)}}function gm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;i.uniform4uiv(this.addr,t),He(e,t)}}function ta(i){return i.version===0&&(i.compareFunction=Cu,i.needsUpdate=!0),i}function mm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let o;this.type===i.SAMPLER_2D_SHADOW?o=ta(sf):o=nf,e.setTexture2D(t||o,s)}function Em(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||af,s)}function wm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let o;this.type===i.SAMPLER_CUBE_SHADOW?o=ta(of):o=cf,e.setTextureCube(t||o,s)}function Mm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||rf,s)}function xm(i){switch(i){case 5126:return nm;case 35664:return im;case 35665:return sm;case 35666:return om;case 35674:return rm;case 35675:return am;case 35676:return cm;case 5124:case 35670:return lm;case 35667:case 35671:return hm;case 35668:case 35672:return um;case 35669:case 35673:return fm;case 5125:return dm;case 36294:return pm;case 36295:return Am;case 36296:return gm;case 35678:case 36198:case 36298:case 36306:case 35682:return mm;case 35679:case 36299:case 36307:return Em;case 35680:case 36300:case 36308:case 36293:return wm;case 36289:case 36303:case 36311:case 36292:return Mm}}function vm(i,t){i.uniform1fv(this.addr,t)}function Cm(i,t){const e=Js(t,this.size,2);i.uniform2fv(this.addr,e)}function Sm(i,t){const e=Js(t,this.size,3);i.uniform3fv(this.addr,e)}function Bm(i,t){const e=Js(t,this.size,4);i.uniform4fv(this.addr,e)}function Dm(i,t){const e=Js(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function bm(i,t){const e=Js(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Rm(i,t){const e=Js(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Qm(i,t){i.uniform1iv(this.addr,t)}function ym(i,t){i.uniform2iv(this.addr,t)}function Tm(i,t){i.uniform3iv(this.addr,t)}function _m(i,t){i.uniform4iv(this.addr,t)}function Pm(i,t){i.uniform1uiv(this.addr,t)}function Um(i,t){i.uniform2uiv(this.addr,t)}function Fm(i,t){i.uniform3uiv(this.addr,t)}function Lm(i,t){i.uniform4uiv(this.addr,t)}function Im(i,t,e){const n=this.cache,s=t.length,o=$r(e,s);Ge(n,o)||(i.uniform1iv(this.addr,o),He(n,o));let r;this.type===i.SAMPLER_2D_SHADOW?r=ta(sf):r=nf;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||r,o[a])}function Om(i,t,e){const n=this.cache,s=t.length,o=$r(e,s);Ge(n,o)||(i.uniform1iv(this.addr,o),He(n,o));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||af,o[r])}function Nm(i,t,e){const n=this.cache,s=t.length,o=$r(e,s);Ge(n,o)||(i.uniform1iv(this.addr,o),He(n,o));let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ta(of):r=cf;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||r,o[a])}function km(i,t,e){const n=this.cache,s=t.length,o=$r(e,s);Ge(n,o)||(i.uniform1iv(this.addr,o),He(n,o));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||rf,o[r])}function Gm(i){switch(i){case 5126:return vm;case 35664:return Cm;case 35665:return Sm;case 35666:return Bm;case 35674:return Dm;case 35675:return bm;case 35676:return Rm;case 5124:case 35670:return Qm;case 35667:case 35671:return ym;case 35668:case 35672:return Tm;case 35669:case 35673:return _m;case 5125:return Pm;case 36294:return Um;case 36295:return Fm;case 36296:return Lm;case 35678:case 36198:case 36298:case 36306:case 35682:return Im;case 35679:case 36299:case 36307:return Om;case 35680:case 36300:case 36308:case 36293:return Nm;case 36289:case 36303:case 36311:case 36292:return km}}class Hm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=xm(e.type)}}class zm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Gm(e.type)}}class Vm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let o=0,r=s.length;o!==r;++o){const a=s[o];a.setValue(t,e[a.id],n)}}}const Fa=/(\w+)(\])?(\[|\.)?/g;function Th(i,t){i.seq.push(t),i.map[t.id]=t}function Jm(i,t,e){const n=i.name,s=n.length;for(Fa.lastIndex=0;;){const o=Fa.exec(n),r=Fa.lastIndex;let a=o[1];const c=o[2]==="]",l=o[3];if(c&&(a=a|0),l===void 0||l==="["&&r+2===s){Th(e,l===void 0?new Hm(a,i,t):new zm(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new Vm(a),Th(e,f)),e=f}}}class Rr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const a=t.getActiveUniform(e,r),c=t.getUniformLocation(e,a.name);Jm(a,c,this)}const s=[],o=[];for(const r of this.seq)r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(r):o.push(r);s.length>0&&(this.seq=s.concat(o))}setValue(t,e,n,s){const o=this.map[e];o!==void 0&&o.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let o=0,r=e.length;o!==r;++o){const a=e[o],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,o=t.length;s!==o;++s){const r=t[s];r.id in e&&n.push(r)}return n}}function _h(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Ym=37297;let Wm=0;function Xm(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=s;r<o;r++){const a=r+1;n.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return n.join(`
`)}const Ph=new $t;function Km(i){ce._getMatrix(Ph,ce.workingColorSpace,i);const t=`mat3( ${Ph.elements.map(e=>e.toFixed(4))} )`;switch(ce.getTransfer(i)){case Lr:return[t,"LinearTransferOETF"];case we:return[t,"sRGBTransferOETF"];default:return jt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Uh(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),o=(i.getShaderInfoLog(t)||"").trim();if(n&&o==="")return"";const r=/ERROR: 0:(\d+)/.exec(o);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+o+`

`+Xm(i.getShaderSource(t),a)}else return o}function jm(i,t){const e=Km(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const qm={[au]:"Linear",[cu]:"Reinhard",[lu]:"Cineon",[hu]:"ACESFilmic",[fu]:"AgX",[du]:"Neutral",[uu]:"Custom"};function Zm(i,t){const e=qm[t];return e===void 0?(jt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const mr=new O;function $m(){ce.getLuminanceCoefficients(mr);const i=mr.x.toFixed(4),t=mr.y.toFixed(4),e=mr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function tE(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(co).join(`
`)}function eE(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function nE(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const o=i.getActiveAttrib(t,s),r=o.name;let a=1;o.type===i.FLOAT_MAT2&&(a=2),o.type===i.FLOAT_MAT3&&(a=3),o.type===i.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:i.getAttribLocation(t,r),locationSize:a}}return e}function co(i){return i!==""}function Fh(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Lh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const iE=/^[ \t]*#include +<([\w\d./]+)>/gm;function _c(i){return i.replace(iE,sE)}function sE(i,t){const e=ie[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return _c(e)}const oE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ih(i){return i.replace(oE,rE)}function rE(i,t,e,n){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function Oh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}const aE={[uo]:"SHADOWMAP_TYPE_PCF",[ro]:"SHADOWMAP_TYPE_VSM"};function cE(i){return aE[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const lE={[wo]:"ENVMAP_MODE_REFRACTION"};function hE(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":lE[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const uE={[ru]:"ENVMAP_BLENDING_MULTIPLY",[id]:"ENVMAP_BLENDING_MIX",[sd]:"ENVMAP_BLENDING_ADD"};function fE(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":uE[i.combine]||"ENVMAP_BLENDING_NONE"}function dE(i,t,e,n){const s=i.getContext(),o=e.defines;let r=e.vertexShader,a=e.fragmentShader;const c=cE(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=hE(e),f=fE(e),u=tE(e),d=eE(o),p=s.createProgram();let E,g,A=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(E=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(co).join(`
`),E.length>0&&(E+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(co).join(`
`),g.length>0&&(g+=`
`)):(E=[Oh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(co).join(`
`),g=[Oh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==di?"#define TONE_MAPPING":"",e.toneMapping!==di?ie.tonemapping_pars_fragment:"",e.toneMapping!==di?Zm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ie.colorspace_pars_fragment,jm("linearToOutputTexel",e.outputColorSpace),$m(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(co).join(`
`)),r=_c(r),r=Fh(r,e),r=Lh(r,e),a=_c(a),a=Fh(a,e),a=Lh(a,e),r=Ih(r),a=Ih(a),e.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,E=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+E,g=["#define varying in",e.glslVersion===Fl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Fl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const M=A+E+r,S=A+g+a,v=_h(s,s.VERTEX_SHADER,M),w=_h(s,s.FRAGMENT_SHADER,S);s.attachShader(p,v),s.attachShader(p,w),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function C(D){if(i.debug.checkShaderErrors){const B=s.getProgramInfoLog(p)||"",R=s.getShaderInfoLog(v)||"",F=s.getShaderInfoLog(w)||"",y=B.trim(),U=R.trim(),L=F.trim();let H=!0,N=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,v,w);else{const b=Uh(s,v,"vertex"),V=Uh(s,w,"fragment");ue("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+y+`
`+b+`
`+V)}else y!==""?jt("WebGLProgram: Program Info Log:",y):(U===""||L==="")&&(N=!1);N&&(D.diagnostics={runnable:H,programLog:y,vertexShader:{log:U,prefix:E},fragmentShader:{log:L,prefix:g}})}s.deleteShader(v),s.deleteShader(w),m=new Rr(s,p),x=nE(s,p)}let m;this.getUniforms=function(){return m===void 0&&C(this),m};let x;this.getAttributes=function(){return x===void 0&&C(this),x};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(p,Ym)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Wm++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=v,this.fragmentShader=w,this}let pE=0;class AE{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){const s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new gE(t),e.set(t,n)),n}}class gE{constructor(t){this.id=pE++,this.code=t,this.usedTimes=0}}function mE(i){return i===ns||i===Ur||i===Fr}function EE(i,t,e,n,s,o){const r=new Qu,a=new AE,c=new Set,l=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(m){return c.add(m),m===0?"uv":`uv${m}`}function p(m,x,P,D,B,R){const F=D.fog,y=B.geometry,U=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?D.environment:null,L=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,H=t.get(m.envMap||U,L),N=u[m.type];let b=n.precision;m.precision!==null&&(b=n.getMaxPrecision(m.precision),b!==m.precision&&jt("WebGLProgram.getParameters:",m.precision,"not supported, using",b,"instead."));const V=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,Y=V!==void 0?V.length:0;let nt=0;y.morphAttributes.position!==void 0&&(nt=1),y.morphAttributes.normal!==void 0&&(nt=2),y.morphAttributes.color!==void 0&&(nt=3);let ut,Z,at,ct;if(N){const yt=Xn[N];ut=yt.vertexShader,Z=yt.fragmentShader}else{ut=m.vertexShader,Z=m.fragmentShader;const yt=a.getVertexShaderStage(m),se=a.getFragmentShaderStage(m);a.update(m,yt,se),at=yt.id,ct=se.id}const T=i.getRenderTarget(),I=i.state.buffers.depth.getReversed(),J=B.isInstancedMesh===!0,ot=B.isBatchedMesh===!0,$=!!m.map,z=!!m.matcap,K=!!H,G=K&&H.isPMREMTexture===!0,tt=!!m.aoMap,et=!!m.lightMap,dt=!!m.bumpMap&&m.wireframe===!1,ft=!!m.normalMap,At=!!m.displacementMap,xt=!!m.emissiveMap,Ut=!!m.metalnessMap,Jt=!!m.roughnessMap,Kt=m.anisotropy>0,W=m.clearcoat>0,Ae=m.diffuseRoughness>0,Xt=m.dispersion>0,le=m.retroreflectivity>0,Bt=m.iridescence>0,Ee=m.sheen>0,Vt=m.transmission>0,Yt=Kt&&!!m.anisotropyMap,k=W&&!!m.clearcoatMap,Q=W&&!!m.clearcoatNormalMap,it=W&&!!m.clearcoatRoughnessMap,vt=Ae&&!!m.diffuseRoughnessMap,mt=Bt&&!!m.iridescenceMap,Dt=Bt&&!!m.iridescenceThicknessMap,Rt=Ee&&!!m.sheenColorMap,ht=Ee&&!!m.sheenRoughnessMap,gt=!!m.specularMap,bt=!!m.specularColorMap,X=!!m.specularIntensityMap,Et=Vt&&!!m.transmissionMap,j=Vt&&!!m.thicknessMap,St=!!m.gradientMap,wt=!!m.alphaMap,Ct=m.alphaTest>0,Ft=!!m.alphaHash,Wt=!!m.extensions;let Mt=di;m.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Mt=i.toneMapping);const Ot=G?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,qt={shaderID:N,shaderType:m.type,shaderName:m.name,vertexShader:ut,fragmentShader:Z,defines:m.defines,customVertexShaderID:at,customFragmentShaderID:ct,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:b,batching:ot,batchingColor:ot&&B._colorsTexture!==null,instancing:J,instancingColor:J&&B.instanceColor!==null,instancingMorph:J&&B.morphTexture!==null,outputColorSpace:T===null?i.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:ce.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:$,matcap:z,envMap:K,envMapMode:K&&H.mapping,envMapPMREM:G,envMapMaxLod:G?Ot.length-1:null,envMapSize:G?Ot[0].width:null,aoMap:tt,lightMap:et,bumpMap:dt,normalMap:ft,displacementMap:At,emissiveMap:xt,normalMapObjectSpace:ft&&m.normalMapType===cd,normalMapTangentSpace:ft&&m.normalMapType===bc,packedNormalMap:ft&&m.normalMapType===bc&&mE(m.normalMap.format),metalnessMap:Ut,roughnessMap:Jt,anisotropy:Kt,anisotropyMap:Yt,clearcoat:W,clearcoatMap:k,clearcoatNormalMap:Q,clearcoatRoughnessMap:it,diffuseRoughness:Ae,diffuseRoughnessMap:vt,dispersion:Xt,retroreflection:le,iridescence:Bt,iridescenceMap:mt,iridescenceThicknessMap:Dt,sheen:Ee,sheenColorMap:Rt,sheenRoughnessMap:ht,specularMap:gt,specularColorMap:bt,specularIntensityMap:X,transmission:Vt,transmissionMap:Et,thicknessMap:j,gradientMap:St,opaque:m.transparent===!1&&m.blending===fo&&m.alphaToCoverage===!1,alphaMap:wt,alphaTest:Ct,alphaHash:Ft,combine:m.combine,mapUv:$&&d(m.map.channel),aoMapUv:tt&&d(m.aoMap.channel),lightMapUv:et&&d(m.lightMap.channel),bumpMapUv:dt&&d(m.bumpMap.channel),normalMapUv:ft&&d(m.normalMap.channel),displacementMapUv:At&&d(m.displacementMap.channel),emissiveMapUv:xt&&d(m.emissiveMap.channel),metalnessMapUv:Ut&&d(m.metalnessMap.channel),roughnessMapUv:Jt&&d(m.roughnessMap.channel),anisotropyMapUv:Yt&&d(m.anisotropyMap.channel),clearcoatMapUv:k&&d(m.clearcoatMap.channel),clearcoatNormalMapUv:Q&&d(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:it&&d(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:vt&&d(m.diffuseRoughnessMap.channel),iridescenceMapUv:mt&&d(m.iridescenceMap.channel),iridescenceThicknessMapUv:Dt&&d(m.iridescenceThicknessMap.channel),sheenColorMapUv:Rt&&d(m.sheenColorMap.channel),sheenRoughnessMapUv:ht&&d(m.sheenRoughnessMap.channel),specularMapUv:gt&&d(m.specularMap.channel),specularColorMapUv:bt&&d(m.specularColorMap.channel),specularIntensityMapUv:X&&d(m.specularIntensityMap.channel),transmissionMapUv:Et&&d(m.transmissionMap.channel),thicknessMapUv:j&&d(m.thicknessMap.channel),alphaMapUv:wt&&d(m.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(ft||Kt),vertexNormals:!!y.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!y.attributes.uv&&($||wt),fog:!!F,useFog:m.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||y.attributes.normal===void 0&&ft===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:I,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:y.attributes.position!==void 0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:Y,morphTextureStride:nt,numSunLights:x.sun.length,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numSunLightShadows:x.sunShadowMap.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numLightProbeGrids:R.filter(yt=>yt.texture!==null).length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:Mt,decodeVideoTexture:$&&m.map.isVideoTexture===!0&&ce.getTransfer(m.map.colorSpace)===we,decodeVideoTextureEmissive:xt&&m.emissiveMap.isVideoTexture===!0&&ce.getTransfer(m.emissiveMap.colorSpace)===we,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Te,flipSided:m.side===on,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Wt&&m.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Wt&&m.extensions.multiDraw===!0||ot)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return qt.vertexUv1s=c.has(1),qt.vertexUv2s=c.has(2),qt.vertexUv3s=c.has(3),c.clear(),qt}function E(m){const x=[];if(m.shaderID?x.push(m.shaderID):(x.push(m.customVertexShaderID),x.push(m.customFragmentShaderID)),m.defines!==void 0)for(const P in m.defines)x.push(P),x.push(m.defines[P]);return m.isRawShaderMaterial===!1&&(g(x,m),A(x,m),x.push(i.outputColorSpace)),x.push(m.customProgramCacheKey),x.join()}function g(m,x){m.push(x.precision),m.push(x.outputColorSpace),m.push(x.envMapMode),m.push(x.envMapPMREM),m.push(x.envMapMaxLod),m.push(x.envMapSize),m.push(x.mapUv),m.push(x.alphaMapUv),m.push(x.lightMapUv),m.push(x.aoMapUv),m.push(x.bumpMapUv),m.push(x.normalMapUv),m.push(x.displacementMapUv),m.push(x.emissiveMapUv),m.push(x.metalnessMapUv),m.push(x.roughnessMapUv),m.push(x.anisotropyMapUv),m.push(x.clearcoatMapUv),m.push(x.clearcoatNormalMapUv),m.push(x.clearcoatRoughnessMapUv),m.push(x.diffuseRoughnessMapUv),m.push(x.iridescenceMapUv),m.push(x.iridescenceThicknessMapUv),m.push(x.sheenColorMapUv),m.push(x.sheenRoughnessMapUv),m.push(x.specularMapUv),m.push(x.specularColorMapUv),m.push(x.specularIntensityMapUv),m.push(x.transmissionMapUv),m.push(x.thicknessMapUv),m.push(x.combine),m.push(x.fogExp2),m.push(x.sizeAttenuation),m.push(x.morphTargetsCount),m.push(x.numSunLights),m.push(x.numDirLights),m.push(x.numPointLights),m.push(x.numSpotLights),m.push(x.numSpotLightMaps),m.push(x.numHemiLights),m.push(x.numRectAreaLights),m.push(x.numSunLightShadows),m.push(x.numDirLightShadows),m.push(x.numPointLightShadows),m.push(x.numSpotLightShadows),m.push(x.numSpotLightShadowsWithMaps),m.push(x.numLightProbes),m.push(x.numLightProbeGrids),m.push(x.shadowMapType),m.push(x.toneMapping),m.push(x.numClippingPlanes),m.push(x.numClipIntersection),m.push(x.depthPacking)}function A(m,x){r.disableAll(),x.instancing&&r.enable(0),x.instancingColor&&r.enable(1),x.instancingMorph&&r.enable(2),x.matcap&&r.enable(3),x.envMap&&r.enable(4),x.normalMapObjectSpace&&r.enable(5),x.normalMapTangentSpace&&r.enable(6),x.clearcoat&&r.enable(7),x.iridescence&&r.enable(8),x.alphaTest&&r.enable(9),x.vertexColors&&r.enable(10),x.vertexAlphas&&r.enable(11),x.vertexUv1s&&r.enable(12),x.vertexUv2s&&r.enable(13),x.vertexUv3s&&r.enable(14),x.vertexTangents&&r.enable(15),x.anisotropy&&r.enable(16),x.alphaHash&&r.enable(17),x.batching&&r.enable(18),x.dispersion&&r.enable(19),x.retroreflection&&r.enable(24),x.diffuseRoughness&&r.enable(25),x.batchingColor&&r.enable(20),x.gradientMap&&r.enable(21),x.packedNormalMap&&r.enable(22),x.vertexNormals&&r.enable(23),m.push(r.mask),r.disableAll(),x.fog&&r.enable(0),x.useFog&&r.enable(1),x.flatShading&&r.enable(2),x.logarithmicDepthBuffer&&r.enable(3),x.reversedDepthBuffer&&r.enable(4),x.skinning&&r.enable(5),x.morphTargets&&r.enable(6),x.morphNormals&&r.enable(7),x.morphColors&&r.enable(8),x.premultipliedAlpha&&r.enable(9),x.shadowMapEnabled&&r.enable(10),x.doubleSided&&r.enable(11),x.flipSided&&r.enable(12),x.useDepthPacking&&r.enable(13),x.dithering&&r.enable(14),x.transmission&&r.enable(15),x.sheen&&r.enable(16),x.opaque&&r.enable(17),x.pointsUvs&&r.enable(18),x.decodeVideoTexture&&r.enable(19),x.decodeVideoTextureEmissive&&r.enable(20),x.alphaToCoverage&&r.enable(21),x.numLightProbeGrids>0&&r.enable(22),x.hasPositionAttribute&&r.enable(23),m.push(r.mask)}function M(m){const x=u[m.type];let P;if(x){const D=Xn[x];P=O0.clone(D.uniforms)}else P=m.uniforms;return P}function S(m,x){let P=h.get(x);return P!==void 0?++P.usedTimes:(P=new dE(i,x,m,s),l.push(P),h.set(x,P)),P}function v(m){if(--m.usedTimes===0){const x=l.indexOf(m);l[x]=l[l.length-1],l.pop(),h.delete(m.cacheKey),m.destroy()}}function w(m){a.remove(m)}function C(){a.dispose()}return{getParameters:p,getProgramCacheKey:E,getUniforms:M,acquireProgram:S,releaseProgram:v,releaseShaderCache:w,programs:l,dispose:C}}function wE(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function n(r){i.delete(r)}function s(r,a,c){i.get(r)[a]=c}function o(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:o}}function ME(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Nh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function kh(){const i=[];let t=0;const e=[],n=[],s=[];function o(){t=0,e.length=0,n.length=0,s.length=0}function r(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function a(u,d,p,E,g,A){let M=i[t];return M===void 0?(M={id:u.id,object:u,geometry:d,material:p,materialVariant:r(u),groupOrder:E,renderOrder:u.renderOrder,z:g,group:A},i[t]=M):(M.id=u.id,M.object=u,M.geometry=d,M.material=p,M.materialVariant=r(u),M.groupOrder=E,M.renderOrder=u.renderOrder,M.z=g,M.group=A),t++,M}function c(u,d,p,E,g,A,M){M.reversedDepth===!0&&(g=-g);const S=a(u,d,p,E,g,A);p.transmission>0?n.push(S):p.transparent===!0?s.push(S):e.push(S)}function l(u,d,p,E,g,A){const M=a(u,d,p,E,g,A);p.transmission>0?n.unshift(M):p.transparent===!0?s.unshift(M):e.unshift(M)}function h(u,d){e.length>1&&e.sort(u||ME),n.length>1&&n.sort(d||Nh),s.length>1&&s.sort(d||Nh)}function f(){for(let u=t,d=i.length;u<d;u++){const p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:o,push:c,unshift:l,finish:f,sort:h}}function xE(){let i=new WeakMap;function t(n,s){const o=i.get(n);let r;return o===void 0?(r=new kh,i.set(n,[r])):s>=o.length?(r=new kh,o.push(r)):r=o[s],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function vE(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new O,color:new It};break;case"SpotLight":e={position:new O,direction:new O,color:new It,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new It,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new It,groundColor:new It};break;case"RectAreaLight":e={color:new It,position:new O,halfWidth:new O,halfHeight:new O};break}return i[t.id]=e,e}}}function CE(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let SE=0;function BE(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function DE(i){const t=new vE,e=CE(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new O);const s=new O,o=new oe,r=new oe;function a(l){let h=0,f=0,u=0;for(let R=0;R<9;R++)n.probe[R].set(0,0,0);let d=0,p=0,E=0,g=0,A=0,M=0,S=0,v=0,w=0,C=0,m=0,x=0,P=0,D=0;l.sort(BE);for(let R=0,F=l.length;R<F;R++){const y=l[R],U=y.color,L=y.intensity,H=y.distance;let N=null;if(y.shadow&&y.shadow.map&&(y.shadow.map.texture.format===ns?N=y.shadow.map.texture:N=y.shadow.map.depthTexture||y.shadow.map.texture),y.isAmbientLight)h+=U.r*L,f+=U.g*L,u+=U.b*L;else if(y.isLightProbe){for(let b=0;b<9;b++)n.probe[b].addScaledVector(y.sh.coefficients[b],L);D++}else if(y.isSunLight){const b=t.get(y);if(b.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){const V=y.shadow,Y=e.get(y);Y.shadowIntensity=V.intensity,Y.shadowBias=V.bias,Y.shadowNormalBias=V.normalBias,Y.shadowRadius=V.radius,Y.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),n.sunShadow[p]=Y,n.sunShadowMap[p]=N;const nt=V.getViewportCount();for(let ut=0;ut<nt;ut++)n.sunShadowMatrix[E+ut]=V.getMatrix(ut),n.sunShadowCascade[E+ut]=V._cascadeData[ut];E+=nt,p++}n.sun[d]=b,d++}else if(y.isDirectionalLight){const b=t.get(y);if(b.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){const V=y.shadow,Y=e.get(y);Y.shadowIntensity=V.intensity,Y.shadowBias=V.bias,Y.shadowNormalBias=V.normalBias,Y.shadowRadius=V.radius,Y.shadowMapSize=V.mapSize,n.directionalShadow[g]=Y,n.directionalShadowMap[g]=N,n.directionalShadowMatrix[g]=y.shadow.matrix,w++}n.directional[g]=b,g++}else if(y.isSpotLight){const b=t.get(y);b.position.setFromMatrixPosition(y.matrixWorld),b.color.copy(U).multiplyScalar(L),b.distance=H,b.coneCos=Math.cos(y.angle),b.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),b.decay=y.decay,n.spot[M]=b;const V=y.shadow;if(y.map&&(n.spotLightMap[x]=y.map,x++,V.updateMatrices(y),y.castShadow&&P++),n.spotLightMatrix[M]=V.matrix,y.castShadow){const Y=e.get(y);Y.shadowIntensity=V.intensity,Y.shadowBias=V.bias,Y.shadowNormalBias=V.normalBias,Y.shadowRadius=V.radius,Y.shadowMapSize=V.mapSize,n.spotShadow[M]=Y,n.spotShadowMap[M]=N,m++}M++}else if(y.isRectAreaLight){const b=t.get(y);b.color.copy(U).multiplyScalar(L),b.halfWidth.set(y.width*.5,0,0),b.halfHeight.set(0,y.height*.5,0),n.rectArea[S]=b,S++}else if(y.isPointLight){const b=t.get(y);if(b.color.copy(y.color).multiplyScalar(y.intensity),b.distance=y.distance,b.decay=y.decay,y.castShadow){const V=y.shadow,Y=e.get(y);Y.shadowIntensity=V.intensity,Y.shadowBias=V.bias,Y.shadowNormalBias=V.normalBias,Y.shadowRadius=V.radius,Y.shadowMapSize=V.mapSize,Y.shadowCameraNear=V.camera.near,Y.shadowCameraFar=V.camera.far,n.pointShadow[A]=Y,n.pointShadowMap[A]=N,n.pointShadowMatrix[A]=y.shadow.matrix,C++}n.point[A]=b,A++}else if(y.isHemisphereLight){const b=t.get(y);b.skyColor.copy(y.color).multiplyScalar(L),b.groundColor.copy(y.groundColor).multiplyScalar(L),n.hemi[v]=b,v++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=_t.LTC_FLOAT_1,n.rectAreaLTC2=_t.LTC_FLOAT_2):(n.rectAreaLTC1=_t.LTC_HALF_1,n.rectAreaLTC2=_t.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;const B=n.hash;(B.sunLength!==d||B.directionalLength!==g||B.pointLength!==A||B.spotLength!==M||B.rectAreaLength!==S||B.hemiLength!==v||B.numSunShadows!==p||B.numDirectionalShadows!==w||B.numPointShadows!==C||B.numSpotShadows!==m||B.numSpotMaps!==x||B.numLightProbes!==D)&&(n.sun.length=d,n.directional.length=g,n.spot.length=M,n.rectArea.length=S,n.point.length=A,n.hemi.length=v,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=E,n.sunShadowCascade.length=E,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=C,n.pointShadowMap.length=C,n.pointShadowMatrix.length=C,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+x-P,n.spotLightMap.length=x,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=D,B.sunLength=d,B.directionalLength=g,B.pointLength=A,B.spotLength=M,B.rectAreaLength=S,B.hemiLength=v,B.numSunShadows=p,B.numDirectionalShadows=w,B.numPointShadows=C,B.numSpotShadows=m,B.numSpotMaps=x,B.numLightProbes=D,n.version=SE++)}function c(l,h){let f=0,u=0,d=0,p=0,E=0,g=0;const A=h.matrixWorldInverse;for(let M=0,S=l.length;M<S;M++){const v=l[M];if(v.isSunLight){const w=n.sun[f];w.direction.setFromMatrixPosition(v.matrixWorld),w.direction.transformDirection(A),f++}else if(v.isDirectionalLight){const w=n.directional[u];w.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(A),u++}else if(v.isSpotLight){const w=n.spot[p];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(A),w.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(A),p++}else if(v.isRectAreaLight){const w=n.rectArea[E];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(A),r.identity(),o.copy(v.matrixWorld),o.premultiply(A),r.extractRotation(o),w.halfWidth.set(v.width*.5,0,0),w.halfHeight.set(0,v.height*.5,0),w.halfWidth.applyMatrix4(r),w.halfHeight.applyMatrix4(r),E++}else if(v.isPointLight){const w=n.point[d];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(A),d++}else if(v.isHemisphereLight){const w=n.hemi[g];w.direction.setFromMatrixPosition(v.matrixWorld),w.direction.transformDirection(A),g++}}}return{setup:a,setupView:c,state:n}}function Gh(i){const t=new DE(i),e=[],n=[],s=[];function o(f){h.camera=f,e.length=0,n.length=0,s.length=0}function r(f){f.isLightProbeGrid?s.push(f):e.push(f)}function a(f){n.push(f)}function c(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function l(f){t.setupView(e,f)}const h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:o,state:h,setupLights:c,setupLightsView:l,pushLight:r,pushShadow:a}}function bE(i){let t=new WeakMap;function e(s,o=0){const r=t.get(s);let a;return r===void 0?(a=new Gh(i),t.set(s,[a])):o>=r.length?(a=new Gh(i),r.push(a)):a=r[o],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const RE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,QE=`uniform sampler2D shadow_pass;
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
}`,yE=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],TE=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],Hh=new oe,io=new O,La=new O;function _E(i,t,e){let n=new Bo;const s=new pt,o=new pt,r=new De,a=new H0,c=new z0,l={},h=e.maxTextureSize,f={[ts]:on,[on]:ts,[Te]:Te},u=new zn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:RE,fragmentShader:QE}),d=u.clone();d.defines.HORIZONTAL_PASS=1;const p=new xe;p.setAttribute("position",new rn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const E=new Zt(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=uo;let A=this.type;this.render=function(C,m,x){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||C.length===0)return;this.type===Of&&(jt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=uo);const P=i.getRenderTarget(),D=i.getActiveCubeFace(),B=i.getActiveMipmapLevel(),R=i.state;R.setBlending(Fs),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);const F=A!==this.type;F&&m.traverse(function(y){y.material&&(Array.isArray(y.material)?y.material.forEach(U=>U.needsUpdate=!0):y.material.needsUpdate=!0)});for(let y=0,U=C.length;y<U;y++){const L=C[y],H=L.shadow;if(H===void 0){jt("WebGLShadowMap:",L,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);const N=H.getFrameExtents();s.multiply(N),o.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(o.x=Math.floor(h/N.x),s.x=o.x*N.x,H.mapSize.x=o.x),s.y>h&&(o.y=Math.floor(h/N.y),s.y=o.y*N.y,H.mapSize.y=o.y));const b=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=b,H.map===null||F===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===ro){if(L.isPointLight){jt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Sn(s.x,s.y,{format:ns,type:Dn,minFilter:Fe,magFilter:Fe,generateMipmaps:!1}),H.map.texture.name=L.name+".shadowMap",H.map.depthTexture=new mi(s.x,s.y,Tn),H.map.depthTexture.name=L.name+".shadowMapDepth",H.map.depthTexture.format=Fi,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Ke,H.map.depthTexture.magFilter=Ke}else L.isPointLight?(H.map=new rl(s.x),H.map.depthTexture=new Lu(s.x,qn)):(H.map=new Sn(s.x,s.y),H.map.depthTexture=new mi(s.x,s.y,qn)),H.map.depthTexture.name=L.name+".shadowMap",H.map.depthTexture.format=Fi,this.type===uo?(H.map.depthTexture.compareFunction=b?vu:xu,H.map.depthTexture.minFilter=Fe,H.map.depthTexture.magFilter=Fe):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Ke,H.map.depthTexture.magFilter=Ke);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);const V=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();L.isPointLight!==!0&&H.updateMatrices(L,x);const Y=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:x.layers;for(let nt=0;nt<V;nt++){const ut=H.getCamera(nt);if(L.isPointLight){const Z=H.camera,at=H.matrix,ct=L.distance||Z.far;ct!==Z.far&&(Z.far=ct,Z.updateProjectionMatrix()),io.setFromMatrixPosition(L.matrixWorld),Z.position.copy(io),La.copy(Z.position),La.add(yE[nt]),Z.up.copy(TE[nt]),Z.lookAt(La),Z.updateMatrixWorld(),at.makeTranslation(-io.x,-io.y,-io.z),Hh.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Hh,Z.coordinateSystem,Z.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,nt),i.clear();else{nt===0&&(i.setRenderTarget(H.map),i.clear());const Z=H.getViewport(nt);r.set(o.x*Z.x,o.y*Z.y,o.x*Z.z,o.y*Z.w),R.viewport(r)}n=H.getFrustum(nt),v(m,x,ut,L,Y,this.type)}H.isPointLightShadow!==!0&&this.type===ro&&M(H,x),H.needsUpdate=!1}A=this.type,g.needsUpdate=!1,i.setRenderTarget(P,D,B)};function M(C,m){const x=t.update(E);u.defines.VSM_SAMPLES!==C.blurSamples&&(u.defines.VSM_SAMPLES=C.blurSamples,d.defines.VSM_SAMPLES=C.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),C.mapPass===null?C.mapPass=new Sn(s.x,s.y,{format:ns,type:Dn}):(C.mapPass.width!==C.map.width||C.mapPass.height!==C.map.height)&&C.mapPass.setSize(C.map.width,C.map.height),u.uniforms.shadow_pass.value=C.map.depthTexture,u.uniforms.resolution.value.set(C.map.width,C.map.height),u.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(m,null,x,u,E,null),d.uniforms.shadow_pass.value=C.mapPass.texture,d.uniforms.resolution.value.set(C.map.width,C.map.height),d.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(m,null,x,d,E,null)}function S(C,m,x,P){let D=null;const B=x.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(B!==void 0)D=B;else if(D=x.isPointLight===!0?c:a,i.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){const R=D.uuid,F=m.uuid;let y=l[R];y===void 0&&(y={},l[R]=y);let U=y[F];U===void 0&&(U=D.clone(),y[F]=U,m.addEventListener("dispose",w)),D=U}if(D.visible=m.visible,D.wireframe=m.wireframe,P===ro?D.side=m.shadowSide!==null?m.shadowSide:m.side:D.side=m.shadowSide!==null?m.shadowSide:f[m.side],D.alphaMap=m.alphaMap,D.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,D.map=m.map,D.clipShadows=m.clipShadows,D.clippingPlanes=m.clippingPlanes,D.clipIntersection=m.clipIntersection,D.displacementMap=m.displacementMap,D.displacementScale=m.displacementScale,D.displacementBias=m.displacementBias,D.wireframeLinewidth=m.wireframeLinewidth,D.linewidth=m.linewidth,x.isPointLight===!0&&D.isMeshDistanceMaterial===!0){const R=i.properties.get(D);R.light=x}return D}function v(C,m,x,P,D,B){if(C.visible===!1)return;if(C.layers.test(D)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&B===ro)&&(!C.frustumCulled||C.intersectsFrustum(n))){C.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,C.matrixWorld);const y=t.update(C),U=C.material;if(Array.isArray(U)){const L=y.groups;for(let H=0,N=L.length;H<N;H++){const b=L[H],V=U[b.materialIndex];if(V&&V.visible){const Y=S(C,V,P,B);C.onBeforeShadow(i,C,m,x,y,Y,b),i.renderBufferDirect(x,null,y,Y,C,b),C.onAfterShadow(i,C,m,x,y,Y,b)}}}else if(U.visible){const L=S(C,U,P,B);C.onBeforeShadow(i,C,m,x,y,L,null),i.renderBufferDirect(x,null,y,L,C,null),C.onAfterShadow(i,C,m,x,y,L,null)}}const F=C.children;for(let y=0,U=F.length;y<U;y++)v(F[y],m,x,P,D,B)}function w(C){C.target.removeEventListener("dispose",w);for(const x in l){const P=l[x],D=C.target.uuid;D in P&&(P[D].dispose(),delete P[D])}}}function PE(i,t){function e(){let X=!1;const Et=new De;let j=null;const St=new De(0,0,0,0);return{setMask:function(wt){j!==wt&&!X&&(i.colorMask(wt,wt,wt,wt),j=wt)},setLocked:function(wt){X=wt},setClear:function(wt,Ct,Ft,Wt,Mt){Mt===!0&&(wt*=Wt,Ct*=Wt,Ft*=Wt),Et.set(wt,Ct,Ft,Wt),St.equals(Et)===!1&&(i.clearColor(wt,Ct,Ft,Wt),St.copy(Et))},reset:function(){X=!1,j=null,St.set(-1,0,0,0)}}}function n(){let X=!1,Et=!1,j=null,St=null,wt=null;return{setReversed:function(Ct){if(Et!==Ct){const Ft=t.get("EXT_clip_control");Ct?Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.ZERO_TO_ONE_EXT):Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.NEGATIVE_ONE_TO_ONE_EXT),Et=Ct;const Wt=wt;wt=null,this.setClear(Wt)}},getReversed:function(){return Et},setTest:function(Ct){Ct?I(i.DEPTH_TEST):J(i.DEPTH_TEST)},setMask:function(Ct){j!==Ct&&!X&&(i.depthMask(Ct),j=Ct)},setFunc:function(Ct){if(Et&&(Ct=wd[Ct]),St!==Ct){switch(Ct){case Va:i.depthFunc(i.NEVER);break;case Ja:i.depthFunc(i.ALWAYS);break;case Ya:i.depthFunc(i.LESS);break;case Eo:i.depthFunc(i.LEQUAL);break;case Wa:i.depthFunc(i.EQUAL);break;case Xa:i.depthFunc(i.GEQUAL);break;case Ka:i.depthFunc(i.GREATER);break;case ja:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}St=Ct}},setLocked:function(Ct){X=Ct},setClear:function(Ct){wt!==Ct&&(wt=Ct,Et&&(Ct=1-Ct),i.clearDepth(Ct))},reset:function(){X=!1,j=null,St=null,wt=null,Et=!1}}}function s(){let X=!1,Et=null,j=null,St=null,wt=null,Ct=null,Ft=null,Wt=null,Mt=null;return{setTest:function(Ot){X||(Ot?I(i.STENCIL_TEST):J(i.STENCIL_TEST))},setMask:function(Ot){Et!==Ot&&!X&&(i.stencilMask(Ot),Et=Ot)},setFunc:function(Ot,qt,yt){(j!==Ot||St!==qt||wt!==yt)&&(i.stencilFunc(Ot,qt,yt),j=Ot,St=qt,wt=yt)},setOp:function(Ot,qt,yt){(Ct!==Ot||Ft!==qt||Wt!==yt)&&(i.stencilOp(Ot,qt,yt),Ct=Ot,Ft=qt,Wt=yt)},setLocked:function(Ot){X=Ot},setClear:function(Ot){Mt!==Ot&&(i.clearStencil(Ot),Mt=Ot)},reset:function(){X=!1,Et=null,j=null,St=null,wt=null,Ct=null,Ft=null,Wt=null,Mt=null}}}const o=new e,r=new n,a=new s;let c={};const l=new WeakMap;let h={},f={},u={},d=new WeakMap,p=[],E=null,g=!1,A=null,M=null,S=null,v=null,w=null,C=null,m=null,x=new It(0,0,0),P=0,D=!1,B=null,R=null,F=null,y=null,U=null;const L=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,N=0;const b=i.getParameter(i.VERSION);b.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec(b)[1]),H=N>=1):b.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(b)[1]),H=N>=2);let V=null,Y={};const nt=i.getParameter(i.SCISSOR_BOX),ut=i.getParameter(i.VIEWPORT),Z=new De().fromArray(nt),at=new De().fromArray(ut);function ct(X,Et,j,St){const wt=new Uint8Array(4),Ct=i.createTexture();i.bindTexture(X,Ct),i.texParameteri(X,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(X,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ft=0;Ft<j;Ft++)X===i.TEXTURE_3D||X===i.TEXTURE_2D_ARRAY?i.texImage3D(Et,0,i.RGBA,1,1,St,0,i.RGBA,i.UNSIGNED_BYTE,wt):i.texImage2D(Et+Ft,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,wt);return Ct}const T={};T[i.TEXTURE_2D]=ct(i.TEXTURE_2D,i.TEXTURE_2D,1),T[i.TEXTURE_CUBE_MAP]=ct(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),T[i.TEXTURE_2D_ARRAY]=ct(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),T[i.TEXTURE_3D]=ct(i.TEXTURE_3D,i.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),I(i.DEPTH_TEST),r.setFunc(Eo),dt(!1),ft(_l),I(i.CULL_FACE),tt(Fs);function I(X){h[X]!==!0&&(i.enable(X),h[X]=!0)}function J(X){h[X]!==!1&&(i.disable(X),h[X]=!1)}function ot(X,Et){return u[X]!==Et?(i.bindFramebuffer(X,Et),u[X]=Et,X===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Et),X===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Et),!0):!1}function $(X,Et){let j=p,St=!1;if(X){j=d.get(Et),j===void 0&&(j=[],d.set(Et,j));const wt=X.textures;if(j.length!==wt.length||j[0]!==i.COLOR_ATTACHMENT0){for(let Ct=0,Ft=wt.length;Ct<Ft;Ct++)j[Ct]=i.COLOR_ATTACHMENT0+Ct;j.length=wt.length,St=!0}}else j[0]!==i.BACK&&(j[0]=i.BACK,St=!0);St&&i.drawBuffers(j)}function z(X){return E!==X?(i.useProgram(X),E=X,!0):!1}const K={[ys]:i.FUNC_ADD,[kf]:i.FUNC_SUBTRACT,[Gf]:i.FUNC_REVERSE_SUBTRACT};K[Hf]=i.MIN,K[zf]=i.MAX;const G={[Vf]:i.ZERO,[Jf]:i.ONE,[Yf]:i.SRC_COLOR,[su]:i.SRC_ALPHA,[Zf]:i.SRC_ALPHA_SATURATE,[jf]:i.DST_COLOR,[Xf]:i.DST_ALPHA,[Wf]:i.ONE_MINUS_SRC_COLOR,[ou]:i.ONE_MINUS_SRC_ALPHA,[qf]:i.ONE_MINUS_DST_COLOR,[Kf]:i.ONE_MINUS_DST_ALPHA,[$f]:i.CONSTANT_COLOR,[td]:i.ONE_MINUS_CONSTANT_COLOR,[ed]:i.CONSTANT_ALPHA,[nd]:i.ONE_MINUS_CONSTANT_ALPHA};function tt(X,Et,j,St,wt,Ct,Ft,Wt,Mt,Ot){if(X===Fs){g===!0&&(J(i.BLEND),g=!1);return}if(g===!1&&(I(i.BLEND),g=!0),X!==Nf){if(X!==A||Ot!==D){if((M!==ys||w!==ys)&&(i.blendEquation(i.FUNC_ADD),M=ys,w=ys),Ot)switch(X){case fo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _r:i.blendFunc(i.ONE,i.ONE);break;case Pl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ul:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ue("WebGLState: Invalid blending: ",X);break}else switch(X){case fo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _r:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Pl:ue("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ul:ue("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ue("WebGLState: Invalid blending: ",X);break}S=null,v=null,C=null,m=null,x.set(0,0,0),P=0,A=X,D=Ot}return}wt=wt||Et,Ct=Ct||j,Ft=Ft||St,(Et!==M||wt!==w)&&(i.blendEquationSeparate(K[Et],K[wt]),M=Et,w=wt),(j!==S||St!==v||Ct!==C||Ft!==m)&&(i.blendFuncSeparate(G[j],G[St],G[Ct],G[Ft]),S=j,v=St,C=Ct,m=Ft),(Wt.equals(x)===!1||Mt!==P)&&(i.blendColor(Wt.r,Wt.g,Wt.b,Mt),x.copy(Wt),P=Mt),A=X,D=!1}function et(X,Et){X.side===Te?J(i.CULL_FACE):I(i.CULL_FACE);let j=X.side===on;Et&&(j=!j),dt(j),X.blending===fo&&X.transparent===!1?tt(Fs):tt(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),r.setFunc(X.depthFunc),r.setTest(X.depthTest),r.setMask(X.depthWrite),o.setMask(X.colorWrite);const St=X.stencilWrite;a.setTest(St),St&&(a.setMask(X.stencilWriteMask),a.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),a.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),xt(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?I(i.SAMPLE_ALPHA_TO_COVERAGE):J(i.SAMPLE_ALPHA_TO_COVERAGE)}function dt(X){B!==X&&(X?i.frontFace(i.CW):i.frontFace(i.CCW),B=X)}function ft(X){X!==Lf?(I(i.CULL_FACE),X!==R&&(X===_l?i.cullFace(i.BACK):X===If?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):J(i.CULL_FACE),R=X}function At(X){X!==F&&(H&&i.lineWidth(X),F=X)}function xt(X,Et,j){X?(I(i.POLYGON_OFFSET_FILL),(y!==Et||U!==j)&&(y=Et,U=j,r.getReversed()&&(Et=-Et,j=-j),i.polygonOffset(Et,j))):J(i.POLYGON_OFFSET_FILL)}function Ut(X){X?I(i.SCISSOR_TEST):J(i.SCISSOR_TEST)}function Jt(X){X===void 0&&(X=i.TEXTURE0+L-1),V!==X&&(i.activeTexture(X),V=X)}function Kt(X,Et,j){j===void 0&&(V===null?j=i.TEXTURE0+L-1:j=V);let St=Y[j];St===void 0&&(St={type:void 0,texture:void 0},Y[j]=St),(St.type!==X||St.texture!==Et)&&(V!==j&&(i.activeTexture(j),V=j),i.bindTexture(X,Et||T[X]),St.type=X,St.texture=Et)}function W(){const X=Y[V];X!==void 0&&X.type!==void 0&&(i.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function Ae(){try{i.compressedTexImage2D(...arguments)}catch(X){ue("WebGLState:",X)}}function Xt(){try{i.compressedTexImage3D(...arguments)}catch(X){ue("WebGLState:",X)}}function le(){try{i.texSubImage2D(...arguments)}catch(X){ue("WebGLState:",X)}}function Bt(){try{i.texSubImage3D(...arguments)}catch(X){ue("WebGLState:",X)}}function Ee(){try{i.compressedTexSubImage2D(...arguments)}catch(X){ue("WebGLState:",X)}}function Vt(){try{i.compressedTexSubImage3D(...arguments)}catch(X){ue("WebGLState:",X)}}function Yt(){try{i.texStorage2D(...arguments)}catch(X){ue("WebGLState:",X)}}function k(){try{i.texStorage3D(...arguments)}catch(X){ue("WebGLState:",X)}}function Q(){try{i.texImage2D(...arguments)}catch(X){ue("WebGLState:",X)}}function it(){try{i.texImage3D(...arguments)}catch(X){ue("WebGLState:",X)}}function vt(X){return f[X]!==void 0?f[X]:i.getParameter(X)}function mt(X,Et){f[X]!==Et&&(i.pixelStorei(X,Et),f[X]=Et)}function Dt(X){Z.equals(X)===!1&&(i.scissor(X.x,X.y,X.z,X.w),Z.copy(X))}function Rt(X){at.equals(X)===!1&&(i.viewport(X.x,X.y,X.z,X.w),at.copy(X))}function ht(X,Et){let j=l.get(Et);j===void 0&&(j=new WeakMap,l.set(Et,j));let St=j.get(X);St===void 0&&(St=i.getUniformBlockIndex(Et,X.name),i.uniformBlockBinding(Et,St,St),j.set(X,St))}function gt(X,Et,j){const wt=l.get(Et).get(X);c[wt]!==j&&(i.bindBufferBase(i.UNIFORM_BUFFER,wt,j),c[wt]=j)}function bt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},V=null,Y={},u={},c={},d=new WeakMap,p=[],E=null,g=!1,A=null,M=null,S=null,v=null,w=null,C=null,m=null,x=new It(0,0,0),P=0,D=!1,B=null,R=null,F=null,y=null,U=null,Z.set(0,0,i.canvas.width,i.canvas.height),at.set(0,0,i.canvas.width,i.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:I,disable:J,bindFramebuffer:ot,drawBuffers:$,useProgram:z,setBlending:tt,setMaterial:et,setFlipSided:dt,setCullFace:ft,setLineWidth:At,setPolygonOffset:xt,setScissorTest:Ut,activeTexture:Jt,bindTexture:Kt,unbindTexture:W,compressedTexImage2D:Ae,compressedTexImage3D:Xt,texImage2D:Q,texImage3D:it,pixelStorei:mt,getParameter:vt,updateUBOMapping:ht,uniformBlockBinding:gt,texStorage2D:Yt,texStorage3D:k,texSubImage2D:le,texSubImage3D:Bt,compressedTexSubImage2D:Ee,compressedTexSubImage3D:Vt,scissor:Dt,viewport:Rt,reset:bt}}function UE(i,t,e,n,s,o,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new pt,h=new WeakMap,f=new Set;let u;const d=new WeakMap,p=new Set,E=new FinalizationRegistry(k=>p.delete(k));let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function A(k,Q){return g?new OffscreenCanvas(k,Q):Co("canvas")}function M(k,Q,it){let vt=1;const mt=Yt(k);if((mt.width>it||mt.height>it)&&(vt=it/Math.max(mt.width,mt.height)),vt<1)if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&k instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&k instanceof ImageBitmap||typeof VideoFrame<"u"&&k instanceof VideoFrame){const Dt=Math.floor(vt*mt.width),Rt=Math.floor(vt*mt.height);u===void 0&&(u=A(Dt,Rt));const ht=Q?A(Dt,Rt):u;return ht.width=Dt,ht.height=Rt,ht.getContext("2d").drawImage(k,0,0,Dt,Rt),jt("WebGLRenderer: Texture has been resized from ("+mt.width+"x"+mt.height+") to ("+Dt+"x"+Rt+")."),ht}else return"data"in k&&jt("WebGLRenderer: Image in DataTexture is too big ("+mt.width+"x"+mt.height+")."),k;return k}function S(k){return k.generateMipmaps}function v(k){i.generateMipmap(k)}function w(k){return k.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:k.isWebGL3DRenderTarget?i.TEXTURE_3D:k.isWebGLArrayRenderTarget||k.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function C(k,Q,it,vt,mt,Dt=!1){if(k!==null){if(i[k]!==void 0)return i[k];jt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+k+"'")}let Rt;vt&&(Rt=t.get("EXT_texture_norm16"),Rt||jt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ht=Q;if(Q===i.RED&&(it===i.FLOAT&&(ht=i.R32F),it===i.HALF_FLOAT&&(ht=i.R16F),it===i.UNSIGNED_BYTE&&(ht=i.R8),it===i.UNSIGNED_SHORT&&Rt&&(ht=Rt.R16_EXT),it===i.SHORT&&Rt&&(ht=Rt.R16_SNORM_EXT)),Q===i.RED_INTEGER&&(it===i.UNSIGNED_BYTE&&(ht=i.R8UI),it===i.UNSIGNED_SHORT&&(ht=i.R16UI),it===i.UNSIGNED_INT&&(ht=i.R32UI),it===i.BYTE&&(ht=i.R8I),it===i.SHORT&&(ht=i.R16I),it===i.INT&&(ht=i.R32I)),Q===i.RG&&(it===i.FLOAT&&(ht=i.RG32F),it===i.HALF_FLOAT&&(ht=i.RG16F),it===i.UNSIGNED_BYTE&&(ht=i.RG8),it===i.UNSIGNED_SHORT&&Rt&&(ht=Rt.RG16_EXT),it===i.SHORT&&Rt&&(ht=Rt.RG16_SNORM_EXT)),Q===i.RG_INTEGER&&(it===i.UNSIGNED_BYTE&&(ht=i.RG8UI),it===i.UNSIGNED_SHORT&&(ht=i.RG16UI),it===i.UNSIGNED_INT&&(ht=i.RG32UI),it===i.BYTE&&(ht=i.RG8I),it===i.SHORT&&(ht=i.RG16I),it===i.INT&&(ht=i.RG32I)),Q===i.RGB_INTEGER&&(it===i.UNSIGNED_BYTE&&(ht=i.RGB8UI),it===i.UNSIGNED_SHORT&&(ht=i.RGB16UI),it===i.UNSIGNED_INT&&(ht=i.RGB32UI),it===i.BYTE&&(ht=i.RGB8I),it===i.SHORT&&(ht=i.RGB16I),it===i.INT&&(ht=i.RGB32I)),Q===i.RGBA_INTEGER&&(it===i.UNSIGNED_BYTE&&(ht=i.RGBA8UI),it===i.UNSIGNED_SHORT&&(ht=i.RGBA16UI),it===i.UNSIGNED_INT&&(ht=i.RGBA32UI),it===i.BYTE&&(ht=i.RGBA8I),it===i.SHORT&&(ht=i.RGBA16I),it===i.INT&&(ht=i.RGBA32I)),Q===i.RGB&&(it===i.UNSIGNED_SHORT&&Rt&&(ht=Rt.RGB16_EXT),it===i.SHORT&&Rt&&(ht=Rt.RGB16_SNORM_EXT),it===i.UNSIGNED_INT_5_9_9_9_REV&&(ht=i.RGB9_E5),it===i.UNSIGNED_INT_10F_11F_11F_REV&&(ht=i.R11F_G11F_B10F)),Q===i.RGBA){const gt=Dt?Lr:ce.getTransfer(mt);it===i.FLOAT&&(ht=i.RGBA32F),it===i.HALF_FLOAT&&(ht=i.RGBA16F),it===i.UNSIGNED_BYTE&&(ht=gt===we?i.SRGB8_ALPHA8:i.RGBA8),it===i.UNSIGNED_SHORT&&Rt&&(ht=Rt.RGBA16_EXT),it===i.SHORT&&Rt&&(ht=Rt.RGBA16_SNORM_EXT),it===i.UNSIGNED_SHORT_4_4_4_4&&(ht=i.RGBA4),it===i.UNSIGNED_SHORT_5_5_5_1&&(ht=i.RGB5_A1)}return(ht===i.R16F||ht===i.R32F||ht===i.RG16F||ht===i.RG32F||ht===i.RGBA16F||ht===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ht}function m(k,Q){let it;return k?Q===null||Q===qn||Q===Ns?it=i.DEPTH24_STENCIL8:Q===Tn?it=i.DEPTH32F_STENCIL8:Q===Mo&&(it=i.DEPTH24_STENCIL8,jt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):Q===null||Q===qn||Q===Ns?it=i.DEPTH_COMPONENT24:Q===Tn?it=i.DEPTH_COMPONENT32F:Q===Mo&&(it=i.DEPTH_COMPONENT16),it}function x(k,Q){return S(k)===!0||k.isFramebufferTexture&&k.minFilter!==Ke&&k.minFilter!==Fe?Math.log2(Math.max(Q.width,Q.height))+1:k.mipmaps.length>0?k.mipmaps.length:k.isCompressedTexture&&Array.isArray(k.image)?Q.mipmaps.length:1}function P(k){const Q=new WeakRef(k);n.get(k).__ref=Q,p.add(Q),E.register(k,Q,Q)}function D(k){const Q=n.get(k).__ref;Q!==void 0&&(p.delete(Q),E.unregister(Q))}function B(k){F(k.target)}function R(k){y(k.target)}function F(k){k.removeEventListener("dispose",B),D(k),L(k),k.isVideoTexture&&h.delete(k),k.isHTMLTexture&&f.delete(k)}function y(k){k.removeEventListener("dispose",R),D(k),N(k)}function U(){for(const k of p){const Q=k.deref();Q!==void 0&&(Q.isRenderTarget===!0?y(Q):F(Q))}p.clear(),f.clear()}function L(k){const Q=n.get(k);if(Q.__webglInit===void 0)return;const it=k.source,vt=d.get(it);if(vt){const mt=vt[Q.__cacheKey];mt.usedTimes--,mt.usedTimes===0&&H(k),Object.keys(vt).length===0&&d.delete(it)}n.remove(k)}function H(k){const Q=n.get(k);i.deleteTexture(Q.__webglTexture);const it=k.source,vt=d.get(it);delete vt[Q.__cacheKey],r.memory.textures--}function N(k){const Q=n.get(k);Q.__depthDisposeCallback&&Q.__depthDisposeCallback();const it=k.depthTexture;if(it&&it.renderTarget===k&&F(it),k.isWebGLCubeRenderTarget)for(let mt=0;mt<6;mt++){if(Array.isArray(Q.__webglFramebuffer[mt]))for(let Dt=0;Dt<Q.__webglFramebuffer[mt].length;Dt++)i.deleteFramebuffer(Q.__webglFramebuffer[mt][Dt]);else i.deleteFramebuffer(Q.__webglFramebuffer[mt]);Q.__webglDepthbuffer&&i.deleteRenderbuffer(Q.__webglDepthbuffer[mt])}else{if(Array.isArray(Q.__webglFramebuffer))for(let mt=0;mt<Q.__webglFramebuffer.length;mt++)i.deleteFramebuffer(Q.__webglFramebuffer[mt]);else i.deleteFramebuffer(Q.__webglFramebuffer);if(Q.__webglDepthbuffer&&i.deleteRenderbuffer(Q.__webglDepthbuffer),Q.__webglMultisampledFramebuffer&&i.deleteFramebuffer(Q.__webglMultisampledFramebuffer),Q.__webglColorRenderbuffer)for(let mt=0;mt<Q.__webglColorRenderbuffer.length;mt++)Q.__webglColorRenderbuffer[mt]&&i.deleteRenderbuffer(Q.__webglColorRenderbuffer[mt]);Q.__webglDepthRenderbuffer&&i.deleteRenderbuffer(Q.__webglDepthRenderbuffer)}const vt=k.textures;for(let mt=0,Dt=vt.length;mt<Dt;mt++){const Rt=n.get(vt[mt]);Rt.__webglTexture&&(i.deleteTexture(Rt.__webglTexture),r.memory.textures--),n.remove(vt[mt])}n.remove(k)}let b=0;function V(){b=0}function Y(){return b}function nt(k){b=k}function ut(){const k=b;return k>=s.maxTextures&&jt("WebGLTextures: Trying to use "+(k+1)+" texture units while this GPU supports only "+s.maxTextures),b+=1,k}function Z(k){const Q=[];return Q.push(k.wrapS),Q.push(k.wrapT),Q.push(k.wrapR||0),Q.push(k.magFilter),Q.push(k.minFilter),Q.push(k.anisotropy),Q.push(k.internalFormat),Q.push(k.format),Q.push(k.type),Q.push(k.generateMipmaps),Q.push(k.mipmapsAutoUpdate),Q.push(k.premultiplyAlpha),Q.push(k.flipY),Q.push(k.unpackAlignment),Q.push(k.colorSpace),Q.join()}function at(k,Q){const it=n.get(k);if(k.isVideoTexture&&Ee(k),k.isRenderTargetTexture===!1&&k.isExternalTexture!==!0&&k.version>0&&it.__version!==k.version){const vt=k.image;if(vt===null)jt("WebGLRenderer: Texture marked for update but no image data found.");else if(vt.complete===!1)jt("WebGLRenderer: Texture marked for update but image is incomplete");else{et(it,k,Q);return}}else k.isExternalTexture&&(it.__webglTexture=k.sourceTexture?k.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,it.__webglTexture,i.TEXTURE0+Q)}function ct(k,Q){const it=n.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&it.__version!==k.version){et(it,k,Q);return}else k.isExternalTexture&&(it.__webglTexture=k.sourceTexture?k.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,it.__webglTexture,i.TEXTURE0+Q)}function T(k,Q){const it=n.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&it.__version!==k.version){et(it,k,Q);return}e.bindTexture(i.TEXTURE_3D,it.__webglTexture,i.TEXTURE0+Q)}function I(k,Q){const it=n.get(k);if(k.version>0&&it.__version!==k.version){dt(it,k,Q);return}e.bindTexture(i.TEXTURE_CUBE_MAP,it.__webglTexture,i.TEXTURE0+Q)}const J={[es]:i.REPEAT,[li]:i.CLAMP_TO_EDGE,[Pr]:i.MIRRORED_REPEAT},ot={[Ke]:i.NEAREST,[od]:i.NEAREST_MIPMAP_NEAREST,[Ho]:i.NEAREST_MIPMAP_LINEAR,[Fe]:i.LINEAR,[aa]:i.LINEAR_MIPMAP_NEAREST,[kn]:i.LINEAR_MIPMAP_LINEAR},$={[hd]:i.NEVER,[Cu]:i.ALWAYS,[ud]:i.LESS,[xu]:i.LEQUAL,[fd]:i.EQUAL,[vu]:i.GEQUAL,[dd]:i.GREATER,[pd]:i.NOTEQUAL};function z(k,Q){if(Q.type===Tn&&t.has("OES_texture_float_linear")===!1&&(Q.magFilter===Fe||Q.magFilter===aa||Q.magFilter===Ho||Q.magFilter===kn||Q.minFilter===Fe||Q.minFilter===aa||Q.minFilter===Ho||Q.minFilter===kn)&&jt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(k,i.TEXTURE_WRAP_S,J[Q.wrapS]),i.texParameteri(k,i.TEXTURE_WRAP_T,J[Q.wrapT]),(k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY)&&i.texParameteri(k,i.TEXTURE_WRAP_R,J[Q.wrapR]),i.texParameteri(k,i.TEXTURE_MAG_FILTER,ot[Q.magFilter]),i.texParameteri(k,i.TEXTURE_MIN_FILTER,ot[Q.minFilter]),Q.compareFunction&&(i.texParameteri(k,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(k,i.TEXTURE_COMPARE_FUNC,$[Q.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(Q.magFilter===Ke||Q.minFilter!==Ho&&Q.minFilter!==kn||Q.type===Tn&&t.has("OES_texture_float_linear")===!1)return;if(Q.anisotropy>1||n.get(Q).__currentAnisotropy){const it=t.get("EXT_texture_filter_anisotropic");i.texParameterf(k,it.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(Q.anisotropy,s.getMaxAnisotropy())),n.get(Q).__currentAnisotropy=Q.anisotropy}}}function K(k,Q){let it=!1;k.__webglInit===void 0&&(k.__webglInit=!0,Q.addEventListener("dispose",B),P(Q));const vt=Q.source;let mt=d.get(vt);mt===void 0&&(mt={},d.set(vt,mt));const Dt=Z(Q);if(Dt!==k.__cacheKey){mt[Dt]===void 0&&(mt[Dt]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,it=!0),mt[Dt].usedTimes++;const Rt=mt[k.__cacheKey];Rt!==void 0&&(mt[k.__cacheKey].usedTimes--,Rt.usedTimes===0&&H(Q)),k.__cacheKey=Dt,k.__webglTexture=mt[Dt].texture}return it}function G(k,Q,it){return Math.floor(Math.floor(k/it)/Q)}function tt(k,Q,it,vt){const Dt=k.updateRanges;if(Dt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,Q.width,Q.height,it,vt,Q.data);else{Dt.sort((X,Et)=>X.start-Et.start);let Rt=0;for(let X=1;X<Dt.length;X++){const Et=Dt[Rt],j=Dt[X],St=Et.start+Et.count,wt=G(j.start,Q.width,4),Ct=G(Et.start,Q.width,4);j.start<=St+1&&wt===Ct&&G(j.start+j.count-1,Q.width,4)===wt?Et.count=Math.max(Et.count,j.start+j.count-Et.start):(++Rt,Dt[Rt]=j)}Dt.length=Rt+1;const ht=e.getParameter(i.UNPACK_ROW_LENGTH),gt=e.getParameter(i.UNPACK_SKIP_PIXELS),bt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,Q.width);for(let X=0,Et=Dt.length;X<Et;X++){const j=Dt[X],St=Math.floor(j.start/4),wt=Math.ceil(j.count/4),Ct=St%Q.width,Ft=Math.floor(St/Q.width),Wt=wt,Mt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Ct),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ft),e.texSubImage2D(i.TEXTURE_2D,0,Ct,Ft,Wt,Mt,it,vt,Q.data)}k.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,ht),e.pixelStorei(i.UNPACK_SKIP_PIXELS,gt),e.pixelStorei(i.UNPACK_SKIP_ROWS,bt)}}function et(k,Q,it){let vt=i.TEXTURE_2D;(Q.isDataArrayTexture||Q.isCompressedArrayTexture)&&(vt=i.TEXTURE_2D_ARRAY),Q.isData3DTexture&&(vt=i.TEXTURE_3D);const mt=K(k,Q),Dt=Q.source;e.bindTexture(vt,k.__webglTexture,i.TEXTURE0+it);const Rt=n.get(Dt);if(Dt.version!==Rt.__version||mt===!0){if(e.activeTexture(i.TEXTURE0+it),(typeof ImageBitmap<"u"&&Q.image instanceof ImageBitmap)===!1){const Mt=ce.getPrimaries(ce.workingColorSpace),Ot=Q.colorSpace===Qi?null:ce.getPrimaries(Q.colorSpace),qt=Q.colorSpace===Qi||Mt===Ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,Q.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt)}e.pixelStorei(i.UNPACK_ALIGNMENT,Q.unpackAlignment);let gt=M(Q.image,!1,s.maxTextureSize);gt=Vt(Q,gt);const bt=o.convert(Q.format,Q.colorSpace),X=o.convert(Q.type);let Et=C(Q.internalFormat,bt,X,Q.normalized,Q.colorSpace,Q.isVideoTexture);z(vt,Q);let j;const St=Q.mipmaps,wt=Q.isVideoTexture!==!0,Ct=Rt.__version===void 0||mt===!0,Ft=Dt.dataReady,Wt=x(Q,gt);if(Q.isDepthTexture)Et=m(Q.format===Pi,Q.type),Ct&&(wt?e.texStorage2D(i.TEXTURE_2D,1,Et,gt.width,gt.height):e.texImage2D(i.TEXTURE_2D,0,Et,gt.width,gt.height,0,bt,X,null));else if(Q.isDataTexture)if(St.length>0){wt&&Ct&&e.texStorage2D(i.TEXTURE_2D,Wt,Et,St[0].width,St[0].height);for(let Mt=0,Ot=St.length;Mt<Ot;Mt++)j=St[Mt],wt?Ft&&e.texSubImage2D(i.TEXTURE_2D,Mt,0,0,j.width,j.height,bt,X,j.data):e.texImage2D(i.TEXTURE_2D,Mt,Et,j.width,j.height,0,bt,X,j.data);Q.generateMipmaps=!1}else wt?(Ct&&e.texStorage2D(i.TEXTURE_2D,Wt,Et,gt.width,gt.height),Ft&&tt(Q,gt,bt,X)):e.texImage2D(i.TEXTURE_2D,0,Et,gt.width,gt.height,0,bt,X,gt.data);else if(Q.isCompressedTexture)if(Q.isCompressedArrayTexture){wt&&Ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Wt,Et,St[0].width,St[0].height,gt.depth);for(let Mt=0,Ot=St.length;Mt<Ot;Mt++)if(j=St[Mt],Q.format!==Gn)if(bt!==null)if(wt){if(Ft)if(Q.layerUpdates.size>0){const qt=xh(j.width,j.height,Q.format,Q.type);for(const yt of Q.layerUpdates){const se=j.data.subarray(yt*qt/j.data.BYTES_PER_ELEMENT,(yt+1)*qt/j.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Mt,0,0,yt,j.width,j.height,1,bt,se)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Mt,0,0,0,j.width,j.height,gt.depth,bt,j.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Mt,Et,j.width,j.height,gt.depth,0,j.data,0,0);else jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else wt?Ft&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Mt,0,0,0,j.width,j.height,gt.depth,bt,X,j.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Mt,Et,j.width,j.height,gt.depth,0,bt,X,j.data);Q.layerUpdates.size>0&&Q.clearLayerUpdates()}else{wt&&Ct&&e.texStorage2D(i.TEXTURE_2D,Wt,Et,St[0].width,St[0].height);for(let Mt=0,Ot=St.length;Mt<Ot;Mt++)j=St[Mt],Q.format!==Gn?bt!==null?wt?Ft&&e.compressedTexSubImage2D(i.TEXTURE_2D,Mt,0,0,j.width,j.height,bt,j.data):e.compressedTexImage2D(i.TEXTURE_2D,Mt,Et,j.width,j.height,0,j.data):jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):wt?Ft&&e.texSubImage2D(i.TEXTURE_2D,Mt,0,0,j.width,j.height,bt,X,j.data):e.texImage2D(i.TEXTURE_2D,Mt,Et,j.width,j.height,0,bt,X,j.data)}else if(Q.isDataArrayTexture)if(wt){if(Ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Wt,Et,gt.width,gt.height,gt.depth),Ft)if(Q.layerUpdates.size>0){const Mt=xh(gt.width,gt.height,Q.format,Q.type);for(const Ot of Q.layerUpdates){const qt=gt.data.subarray(Ot*Mt/gt.data.BYTES_PER_ELEMENT,(Ot+1)*Mt/gt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ot,gt.width,gt.height,1,bt,X,qt)}Q.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,gt.width,gt.height,gt.depth,bt,X,gt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Et,gt.width,gt.height,gt.depth,0,bt,X,gt.data);else if(Q.isData3DTexture)wt?(Ct&&e.texStorage3D(i.TEXTURE_3D,Wt,Et,gt.width,gt.height,gt.depth),Ft&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,gt.width,gt.height,gt.depth,bt,X,gt.data)):e.texImage3D(i.TEXTURE_3D,0,Et,gt.width,gt.height,gt.depth,0,bt,X,gt.data);else if(Q.isFramebufferTexture){if(Ct)if(wt)e.texStorage2D(i.TEXTURE_2D,Wt,Et,gt.width,gt.height);else{let Mt=gt.width,Ot=gt.height;for(let qt=0;qt<Wt;qt++)e.texImage2D(i.TEXTURE_2D,qt,Et,Mt,Ot,0,bt,X,null),Mt>>=1,Ot>>=1}}else if(Q.isHTMLTexture){if("texElementImage2D"in i){const Mt=i.canvas;if(Mt.hasAttribute("layoutsubtree")||Mt.setAttribute("layoutsubtree","true"),gt.parentNode!==Mt){Mt.appendChild(gt),f.add(Q),Mt.onpaint=Ot=>{const qt=Ot.changedElements;for(const yt of f)qt.includes(yt.image)&&(yt.needsUpdate=!0)},Mt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,gt);else{const qt=i.RGBA,yt=i.RGBA,se=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,qt,yt,se,gt)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(St.length>0){if(wt&&Ct){const Mt=Yt(St[0]);e.texStorage2D(i.TEXTURE_2D,Wt,Et,Mt.width,Mt.height)}for(let Mt=0,Ot=St.length;Mt<Ot;Mt++)j=St[Mt],wt?Ft&&e.texSubImage2D(i.TEXTURE_2D,Mt,0,0,bt,X,j):e.texImage2D(i.TEXTURE_2D,Mt,Et,bt,X,j);Q.generateMipmaps=!1}else if(wt){if(Ct){const Mt=Yt(gt);e.texStorage2D(i.TEXTURE_2D,Wt,Et,Mt.width,Mt.height)}Ft&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,bt,X,gt)}else e.texImage2D(i.TEXTURE_2D,0,Et,bt,X,gt);S(Q)&&Q.mipmapsAutoUpdate===!0&&v(vt),Rt.__version=Dt.version,Q.onUpdate&&Q.onUpdate(Q)}k.__version=Q.version}function dt(k,Q,it){if(Q.image.length!==6)return;const vt=K(k,Q),mt=Q.source;e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+it);const Dt=n.get(mt);if(mt.version!==Dt.__version||vt===!0){e.activeTexture(i.TEXTURE0+it);const Rt=ce.getPrimaries(ce.workingColorSpace),ht=Q.colorSpace===Qi?null:ce.getPrimaries(Q.colorSpace),gt=Q.colorSpace===Qi||Rt===ht?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,Q.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,Q.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);const bt=Q.isCompressedTexture||Q.image[0].isCompressedTexture,X=Q.image[0]&&Q.image[0].isDataTexture,Et=[];for(let yt=0;yt<6;yt++)!bt&&!X?Et[yt]=M(Q.image[yt],!0,s.maxCubemapSize):Et[yt]=X?Q.image[yt].image:Q.image[yt],Et[yt]=Vt(Q,Et[yt]);const j=Et[0],St=o.convert(Q.format,Q.colorSpace),wt=o.convert(Q.type);let Ct=C(Q.internalFormat,St,wt,Q.normalized,Q.colorSpace);const Ft=Q.isVideoTexture!==!0,Wt=Dt.__version===void 0||vt===!0,Mt=mt.dataReady;let Ot=x(Q,j);z(i.TEXTURE_CUBE_MAP,Q);let qt;if(Q.isDepthTexture){if(Ct=m(Q.format===Pi,Q.type),Wt)if(Ft)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ct,j.width,j.height);else for(let yt=0;yt<6;yt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,Ct,j.width,j.height,0,St,wt,null)}else if(bt){Ft&&Wt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ot,Ct,j.width,j.height);for(let yt=0;yt<6;yt++){qt=Et[yt].mipmaps;for(let se=0;se<qt.length;se++){const ze=qt[se];Q.format!==Gn?St!==null?Ft?Mt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,se,0,0,ze.width,ze.height,St,ze.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,se,Ct,ze.width,ze.height,0,ze.data):jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ft?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,se,0,0,ze.width,ze.height,St,wt,ze.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,se,Ct,ze.width,ze.height,0,St,wt,ze.data)}}}else{if(qt=Q.mipmaps,Ft&&Wt){qt.length>0&&Ot++;const yt=Yt(Et[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ot,Ct,yt.width,yt.height)}for(let yt=0;yt<6;yt++)if(X){Ft?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,Et[yt].width,Et[yt].height,St,wt,Et[yt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,Ct,Et[yt].width,Et[yt].height,0,St,wt,Et[yt].data);for(let se=0;se<qt.length;se++){const Mi=qt[se].image[yt].image;Ft?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,se+1,0,0,Mi.width,Mi.height,St,wt,Mi.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,se+1,Ct,Mi.width,Mi.height,0,St,wt,Mi.data)}}else{Ft?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,St,wt,Et[yt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,Ct,St,wt,Et[yt]);for(let se=0;se<qt.length;se++){const ze=qt[se];Ft?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,se+1,0,0,St,wt,ze.image[yt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,se+1,Ct,St,wt,ze.image[yt])}}}S(Q)&&Q.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),Dt.__version=mt.version,Q.onUpdate&&Q.onUpdate(Q)}k.__version=Q.version}function ft(k,Q,it,vt,mt,Dt){const Rt=o.convert(it.format,it.colorSpace),ht=o.convert(it.type),gt=C(it.internalFormat,Rt,ht,it.normalized,it.colorSpace),bt=n.get(Q),X=n.get(it);if(X.__renderTarget=Q,!bt.__hasExternalTextures){const Et=Math.max(1,Q.width>>Dt),j=Math.max(1,Q.height>>Dt);mt===i.TEXTURE_3D||mt===i.TEXTURE_2D_ARRAY?e.texImage3D(mt,Dt,gt,Et,j,Q.depth,0,Rt,ht,null):e.texImage2D(mt,Dt,gt,Et,j,0,Rt,ht,null)}e.bindFramebuffer(i.FRAMEBUFFER,k),Bt(Q)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,vt,mt,X.__webglTexture,0,le(Q)):(mt===i.TEXTURE_2D||mt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&mt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,vt,mt,X.__webglTexture,Dt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function At(k,Q,it){if(i.bindRenderbuffer(i.RENDERBUFFER,k),Q.depthBuffer){const vt=Q.depthTexture,mt=vt&&vt.isDepthTexture?vt.type:null,Dt=m(Q.stencilBuffer,mt),Rt=Q.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Bt(Q)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,le(Q),Dt,Q.width,Q.height):it?i.renderbufferStorageMultisample(i.RENDERBUFFER,le(Q),Dt,Q.width,Q.height):i.renderbufferStorage(i.RENDERBUFFER,Dt,Q.width,Q.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Rt,i.RENDERBUFFER,k)}else{const vt=Q.textures;for(let mt=0;mt<vt.length;mt++){const Dt=vt[mt],Rt=o.convert(Dt.format,Dt.colorSpace),ht=o.convert(Dt.type),gt=C(Dt.internalFormat,Rt,ht,Dt.normalized,Dt.colorSpace);Bt(Q)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,le(Q),gt,Q.width,Q.height):it?i.renderbufferStorageMultisample(i.RENDERBUFFER,le(Q),gt,Q.width,Q.height):i.renderbufferStorage(i.RENDERBUFFER,gt,Q.width,Q.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function xt(k,Q,it){const vt=Q.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,k),!(Q.depthTexture&&Q.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const mt=n.get(Q.depthTexture);mt.__renderTarget=Q;const Dt=vt?Q.depthTexture.image[0]:Q.depthTexture.image;(!mt.__webglTexture||Dt.width!==Q.width||Dt.height!==Q.height)&&(Dt.width=Q.width,Dt.height=Q.height,Q.depthTexture.needsUpdate=!0),vt?I(Q.depthTexture,0):at(Q.depthTexture,0);const Rt=mt.__webglTexture,ht=le(Q),gt=vt?i.TEXTURE_CUBE_MAP_POSITIVE_X+it:i.TEXTURE_2D,bt=Q.depthTexture.format===Pi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(Q.depthTexture.format===Fi)Bt(Q)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,bt,gt,Rt,0,ht):i.framebufferTexture2D(i.FRAMEBUFFER,bt,gt,Rt,0);else if(Q.depthTexture.format===Pi)Bt(Q)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,bt,gt,Rt,0,ht):i.framebufferTexture2D(i.FRAMEBUFFER,bt,gt,Rt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ut(k){const Q=n.get(k),it=k.isWebGLCubeRenderTarget===!0;if(Q.__boundDepthTexture!==k.depthTexture){const vt=k.depthTexture;if(Q.__depthDisposeCallback&&Q.__depthDisposeCallback(),vt){const mt=()=>{delete Q.__boundDepthTexture,delete Q.__depthDisposeCallback,vt.removeEventListener("dispose",mt)};vt.addEventListener("dispose",mt),Q.__depthDisposeCallback=mt}Q.__boundDepthTexture=vt}if(k.depthTexture&&!Q.__autoAllocateDepthBuffer)if(it)for(let vt=0;vt<6;vt++)xt(Q.__webglFramebuffer[vt],k,vt);else k.texture.mipmaps.length>0?xt(Q.__webglFramebuffer[0],k,0):xt(Q.__webglFramebuffer,k,0);else if(it){Q.__webglDepthbuffer=[];for(let vt=0;vt<6;vt++)if(e.bindFramebuffer(i.FRAMEBUFFER,Q.__webglFramebuffer[vt]),Q.__webglDepthbuffer[vt]===void 0)Q.__webglDepthbuffer[vt]=i.createRenderbuffer(),At(Q.__webglDepthbuffer[vt],k,!1);else{const mt=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Dt=Q.__webglDepthbuffer[vt];i.bindRenderbuffer(i.RENDERBUFFER,Dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,mt,i.RENDERBUFFER,Dt)}}else if(k.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,Q.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,Q.__webglFramebuffer),Q.__webglDepthbuffer===void 0)Q.__webglDepthbuffer=i.createRenderbuffer(),At(Q.__webglDepthbuffer,k,!1);else{const mt=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Dt=Q.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,mt,i.RENDERBUFFER,Dt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Jt(k,Q,it){const vt=n.get(k);Q!==void 0&&ft(vt.__webglFramebuffer,k,k.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),it!==void 0&&Ut(k)}function Kt(k){const Q=k.texture,it=n.get(k),vt=n.get(Q);k.addEventListener("dispose",R),P(k);const mt=k.textures,Dt=k.isWebGLCubeRenderTarget===!0,Rt=mt.length>1;if(Rt||(vt.__webglTexture===void 0&&(vt.__webglTexture=i.createTexture()),vt.__version=Q.version,r.memory.textures++),Dt){it.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(Q.mipmaps.length>0){it.__webglFramebuffer[ht]=[];for(let gt=0;gt<Q.mipmaps.length;gt++)it.__webglFramebuffer[ht][gt]=i.createFramebuffer()}else it.__webglFramebuffer[ht]=i.createFramebuffer()}else{if(Q.mipmaps.length>0){it.__webglFramebuffer=[];for(let ht=0;ht<Q.mipmaps.length;ht++)it.__webglFramebuffer[ht]=i.createFramebuffer()}else it.__webglFramebuffer=i.createFramebuffer();if(Rt)for(let ht=0,gt=mt.length;ht<gt;ht++){const bt=n.get(mt[ht]);bt.__webglTexture===void 0&&(bt.__webglTexture=i.createTexture(),r.memory.textures++)}if(k.samples>0&&Bt(k)===!1){it.__webglMultisampledFramebuffer=i.createFramebuffer(),it.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,it.__webglMultisampledFramebuffer);for(let ht=0;ht<mt.length;ht++){const gt=mt[ht];it.__webglColorRenderbuffer[ht]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,it.__webglColorRenderbuffer[ht]);const bt=o.convert(gt.format,gt.colorSpace),X=o.convert(gt.type),Et=C(gt.internalFormat,bt,X,gt.normalized,gt.colorSpace,k.isXRRenderTarget===!0),j=le(k);i.renderbufferStorageMultisample(i.RENDERBUFFER,j,Et,k.width,k.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,it.__webglColorRenderbuffer[ht])}i.bindRenderbuffer(i.RENDERBUFFER,null),k.depthBuffer&&(it.__webglDepthRenderbuffer=i.createRenderbuffer(),At(it.__webglDepthRenderbuffer,k,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Dt){e.bindTexture(i.TEXTURE_CUBE_MAP,vt.__webglTexture),z(i.TEXTURE_CUBE_MAP,Q);for(let ht=0;ht<6;ht++)if(Q.mipmaps.length>0)for(let gt=0;gt<Q.mipmaps.length;gt++)ft(it.__webglFramebuffer[ht][gt],k,Q,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,gt);else ft(it.__webglFramebuffer[ht],k,Q,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);S(Q)?v(i.TEXTURE_CUBE_MAP):Q.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,Q.mipmaps.length-1),e.unbindTexture()}else if(Rt){for(let ht=0,gt=mt.length;ht<gt;ht++){const bt=mt[ht],X=n.get(bt);let Et=i.TEXTURE_2D;(k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(Et=k.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Et,X.__webglTexture),z(Et,bt),ft(it.__webglFramebuffer,k,bt,i.COLOR_ATTACHMENT0+ht,Et,0),S(bt)&&v(Et)}e.unbindTexture()}else{let ht=i.TEXTURE_2D;if((k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(ht=k.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ht,vt.__webglTexture),z(ht,Q),Q.mipmaps.length>0)for(let gt=0;gt<Q.mipmaps.length;gt++)ft(it.__webglFramebuffer[gt],k,Q,i.COLOR_ATTACHMENT0,ht,gt);else ft(it.__webglFramebuffer,k,Q,i.COLOR_ATTACHMENT0,ht,0);S(Q)?v(ht):Q.mipmaps.length>0&&i.texParameteri(ht,i.TEXTURE_MAX_LEVEL,Q.mipmaps.length-1),e.unbindTexture()}k.depthBuffer&&Ut(k)}function W(k){const Q=k.textures;for(let it=0,vt=Q.length;it<vt;it++){const mt=Q[it];if(S(mt)&&mt.mipmapsAutoUpdate===!0){const Dt=w(k),Rt=n.get(mt).__webglTexture;e.bindTexture(Dt,Rt),v(Dt),e.unbindTexture()}}}const Ae=[];function Xt(k){if(k.samples>0){if(Bt(k)===!1){const Q=k.textures,it=k.width,vt=k.height;let mt=i.COLOR_BUFFER_BIT;const Dt=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Rt=n.get(k),ht=Q.length>1;if(ht)for(let bt=0;bt<Q.length;bt++)e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),k.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let bt=0;bt<Q.length;bt++){if(k.resolveDepthBuffer&&(k.depthBuffer&&(mt|=i.DEPTH_BUFFER_BIT),k.stencilBuffer&&k.resolveStencilBuffer&&(mt|=i.STENCIL_BUFFER_BIT)),ht){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Rt.__webglColorRenderbuffer[bt]);const X=n.get(Q[bt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,X,0)}i.blitFramebuffer(0,0,it,vt,0,0,it,vt,mt,i.NEAREST),c===!0&&(Ae.length=0,Ae.push(i.COLOR_ATTACHMENT0+bt),k.depthBuffer&&k.storeMultisampledDepthBuffer===!1&&Ae.push(Dt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ae))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ht)for(let bt=0;bt<Q.length;bt++){e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,Rt.__webglColorRenderbuffer[bt]);const X=n.get(Q[bt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,X,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(k.depthBuffer&&k.storeMultisampledDepthBuffer===!1&&c){const Q=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[Q])}}}function le(k){return Math.min(s.maxSamples,k.samples)}function Bt(k){const Q=n.get(k);return k.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&Q.__useRenderToTexture!==!1}function Ee(k){const Q=r.render.frame;h.get(k)!==Q&&(h.set(k,Q),k.update())}function Vt(k,Q){const it=k.colorSpace,vt=k.format,mt=k.type;return k.isCompressedTexture===!0||k.isVideoTexture===!0||it!==xo&&it!==Qi&&(ce.getTransfer(it)===we?(vt!==Gn||mt!==Cn)&&jt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ue("WebGLTextures: Unsupported texture color space:",it)),Q}function Yt(k){return typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement?(l.width=k.naturalWidth||k.width,l.height=k.naturalHeight||k.height):typeof VideoFrame<"u"&&k instanceof VideoFrame?(l.width=k.displayWidth,l.height=k.displayHeight):(l.width=k.width,l.height=k.height),l}this.allocateTextureUnit=ut,this.resetTextureUnits=V,this.getTextureUnits=Y,this.setTextureUnits=nt,this.setTexture2D=at,this.setTexture2DArray=ct,this.setTexture3D=T,this.setTextureCube=I,this.rebindTextures=Jt,this.setupRenderTarget=Kt,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=Xt,this.setupDepthRenderbuffer=Ut,this.setupFrameBufferTexture=ft,this.useMultisampledRTT=Bt,this.dispose=U}function FE(i,t){function e(n,s=Qi){let o;const r=ce.getTransfer(s);if(n===Cn)return i.UNSIGNED_BYTE;if(n===kc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Gc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===mu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Eu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Au)return i.BYTE;if(n===gu)return i.SHORT;if(n===Mo)return i.UNSIGNED_SHORT;if(n===Nc)return i.INT;if(n===qn)return i.UNSIGNED_INT;if(n===Tn)return i.FLOAT;if(n===Dn)return i.HALF_FLOAT;if(n===wu)return i.ALPHA;if(n===Mu)return i.RGB;if(n===Gn)return i.RGBA;if(n===Fi)return i.DEPTH_COMPONENT;if(n===Pi)return i.DEPTH_STENCIL;if(n===qr)return i.RED;if(n===Hc)return i.RED_INTEGER;if(n===ns)return i.RG;if(n===zc)return i.RG_INTEGER;if(n===Vc)return i.RGBA_INTEGER;if(n===Sr||n===Br||n===Dr||n===br)if(r===we)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===Sr)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Br)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Dr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===br)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===Sr)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Br)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Dr)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===br)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===qa||n===Za||n===$a||n===tc)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===qa)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Za)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===$a)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===tc)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ec||n===nc||n===ic||n===sc||n===oc||n===Ur||n===rc)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(n===ec||n===nc)return r===we?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===ic)return r===we?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC;if(n===sc)return o.COMPRESSED_R11_EAC;if(n===oc)return o.COMPRESSED_SIGNED_R11_EAC;if(n===Ur)return o.COMPRESSED_RG11_EAC;if(n===rc)return o.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ac||n===cc||n===lc||n===hc||n===uc||n===fc||n===dc||n===pc||n===Ac||n===gc||n===mc||n===Ec||n===wc||n===Mc)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(n===ac)return r===we?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===cc)return r===we?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===lc)return r===we?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===hc)return r===we?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===uc)return r===we?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===fc)return r===we?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===dc)return r===we?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===pc)return r===we?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ac)return r===we?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===gc)return r===we?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===mc)return r===we?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ec)return r===we?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===wc)return r===we?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Mc)return r===we?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===xc||n===vc||n===Cc)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(n===xc)return r===we?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===vc)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Cc)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Sc||n===Bc||n===Fr||n===Dc)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(n===Sc)return o.COMPRESSED_RED_RGTC1_EXT;if(n===Bc)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Fr)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Dc)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ns?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const LE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,IE=`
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

}`;class OE{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Iu(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new zn({vertexShader:LE,fragmentShader:IE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Zt(new We(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class NE extends Gi{constructor(t,e){super();const n=this;let s=null,o=1,r=null,a="local-floor",c=1,l=null,h=null,f=null,u=null,d=null,p=null;const E=typeof XRWebGLBinding<"u",g=new OE,A={},M=e.getContextAttributes();let S=null,v=null;const w=[],C=[],m=new pt;let x=null,P=null;const D=new xn;D.viewport=new De;const B=new xn;B.viewport=new De;const R=[D,B],F=new j0;let y=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let at=w[Z];return at===void 0&&(at=new pa,w[Z]=at),at.getTargetRaySpace()},this.getControllerGrip=function(Z){let at=w[Z];return at===void 0&&(at=new pa,w[Z]=at),at.getGripSpace()},this.getHand=function(Z){let at=w[Z];return at===void 0&&(at=new pa,w[Z]=at),at.getHandSpace()};function L(Z){const at=C.indexOf(Z.inputSource);if(at===-1)return;const ct=w[at];ct!==void 0&&(ct.update(Z.inputSource,Z.frame,l||r),ct.dispatchEvent({type:Z.type,data:Z.inputSource}))}function H(){s.removeEventListener("select",L),s.removeEventListener("selectstart",L),s.removeEventListener("selectend",L),s.removeEventListener("squeeze",L),s.removeEventListener("squeezestart",L),s.removeEventListener("squeezeend",L),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",N);for(let Z=0;Z<w.length;Z++){const at=C[Z];at!==null&&(C[Z]=null,w[Z].disconnect(at))}y=null,U=null,g.reset();for(const Z in A)delete A[Z];if(t.setRenderTarget(S),d=null,u=null,f=null,s=null,v=null,ut.stop(),n.isPresenting=!1,t.setPixelRatio(x),t.setSize(m.width,m.height,!1),P!==null){const Z=P.camera;Z.fov=P.fov,Z.zoom=P.zoom,Z.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){o=Z,n.isPresenting===!0&&jt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&jt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&E&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",L),s.addEventListener("selectstart",L),s.addEventListener("selectend",L),s.addEventListener("squeeze",L),s.addEventListener("squeezestart",L),s.addEventListener("squeezeend",L),s.addEventListener("end",H),s.addEventListener("inputsourceschange",N),M.xrCompatible!==!0&&await e.makeXRCompatible(),x=t.getPixelRatio(),t.getSize(m),E&&"createProjectionLayer"in XRWebGLBinding.prototype){let ct=null,T=null,I=null;M.depth&&(I=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ct=M.stencil?Pi:Fi,T=M.stencil?Ns:qn);const J={colorFormat:e.RGBA8,depthFormat:I,scaleFactor:o};f=this.getBinding(),u=f.createProjectionLayer(J),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),v=new Sn(u.textureWidth,u.textureHeight,{format:Gn,type:Cn,depthTexture:new mi(u.textureWidth,u.textureHeight,T,void 0,void 0,void 0,void 0,void 0,void 0,ct),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const ct={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:o};d=new XRWebGLLayer(s,e,ct),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new Sn(d.framebufferWidth,d.framebufferHeight,{format:Gn,type:Cn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await s.requestReferenceSpace(a),ut.setContext(s),ut.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function N(Z){for(let at=0;at<Z.removed.length;at++){const ct=Z.removed[at],T=C.indexOf(ct);T>=0&&(C[T]=null,w[T].disconnect(ct))}for(let at=0;at<Z.added.length;at++){const ct=Z.added[at];let T=C.indexOf(ct);if(T===-1){for(let J=0;J<w.length;J++)if(J>=C.length){C.push(ct),T=J;break}else if(C[J]===null){C[J]=ct,T=J;break}if(T===-1)break}const I=w[T];I&&I.connect(ct)}}function b(Z,at){at===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(at.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let at=Z.near,ct=Z.far;g.texture!==null&&(g.depthNear>0&&(at=g.depthNear),g.depthFar>0&&(ct=g.depthFar)),F.near=B.near=D.near=at,F.far=B.far=D.far=ct,(y!==F.near||U!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),y=F.near,U=F.far),F.layers.mask=Z.layers.mask|6,D.layers.mask=F.layers.mask&-5,B.layers.mask=F.layers.mask&-3;const T=Z.parent,I=F.cameras;b(F,T);for(let J=0;J<I.length;J++)b(I[J],T);F.projectionMatrix.copy(D.projectionMatrix),F.projectionMatrixInverse.copy(D.projectionMatrixInverse),P===null&&Z.isPerspectiveCamera&&(P={camera:Z,fov:Z.fov,zoom:Z.zoom}),V(Z,F,T)};function V(Z,at,ct){ct===null?Z.matrix.copy(at.matrixWorld):(Z.matrix.copy(ct.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(at.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(at.projectionMatrix),Z.projectionMatrixInverse.copy(at.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=So*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(u===null&&d===null))return c},this.setFoveation=function(Z){c=Z,u!==null&&(u.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(F)},this.getCameraTexture=function(Z){return A[Z]};let Y=null;function nt(Z,at){if(h=at.getViewerPose(l||r),p=at,h!==null){const ct=h.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let T=!1;ct.length!==F.cameras.length&&(F.cameras.length=0,T=!0);for(let $=0;$<ct.length;$++){const z=ct[$];let K=null;if(d!==null)K=d.getViewport(z);else{const tt=f.getViewSubImage(u,z);K=tt.viewport,$===0&&(t.setRenderTargetTextures(v,tt.colorTexture,tt.depthStencilTexture),t.setRenderTarget(v))}let G=R[$];G===void 0&&(G=new xn,G.layers.enable($),G.viewport=new De,R[$]=G),G.matrix.fromArray(z.transform.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale),G.projectionMatrix.fromArray(z.projectionMatrix),G.projectionMatrixInverse.copy(G.projectionMatrix).invert(),G.viewport.set(K.x,K.y,K.width,K.height),$===0&&(F.matrix.copy(G.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),T===!0&&F.cameras.push(G)}const I=s.enabledFeatures;if(I&&I.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&E){f=n.getBinding();const $=f.getDepthInformation(ct[0]);$&&$.isValid&&$.texture&&g.init($,s.renderState)}if(I&&I.includes("camera-access")&&E){t.state.unbindTexture(),f=n.getBinding();for(let $=0;$<ct.length;$++){const z=ct[$].camera;if(z){let K=A[z];K||(K=new Iu,A[z]=K);const G=f.getCameraImage(z);K.sourceTexture=G}}}}for(let ct=0;ct<w.length;ct++){const T=C[ct],I=w[ct];T!==null&&I!==void 0&&I.update(T,at,l||r)}Y&&Y(Z,at),at.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:at}),p=null}const ut=new Zu;ut.setAnimationLoop(nt),this.setAnimationLoop=function(Z){Y=Z},this.dispose=function(){}}}const kE=new oe,lf=new $t;lf.set(-1,0,0,0,1,0,0,0,1);function GE(i,t){function e(g,A){g.matrixAutoUpdate===!0&&g.updateMatrix(),A.value.copy(g.matrix)}function n(g,A){A.color.getRGB(g.fogColor.value,Yu(i)),A.isFog?(g.fogNear.value=A.near,g.fogFar.value=A.far):A.isFogExp2&&(g.fogDensity.value=A.density)}function s(g,A,M,S,v){A.isNodeMaterial?A.uniformsNeedUpdate=!1:A.isMeshBasicMaterial?o(g,A):A.isMeshLambertMaterial?(o(g,A),A.envMap&&(g.envMapIntensity.value=A.envMapIntensity)):A.isMeshToonMaterial?(o(g,A),f(g,A)):A.isMeshPhongMaterial?(o(g,A),h(g,A),A.envMap&&(g.envMapIntensity.value=A.envMapIntensity)):A.isMeshStandardMaterial?(o(g,A),u(g,A),A.isMeshPhysicalMaterial&&d(g,A,v)):A.isMeshMatcapMaterial?(o(g,A),p(g,A)):A.isMeshDepthMaterial?o(g,A):A.isMeshDistanceMaterial?(o(g,A),E(g,A)):A.isMeshNormalMaterial?o(g,A):A.isLineBasicMaterial?(r(g,A),A.isLineDashedMaterial&&a(g,A)):A.isPointsMaterial?c(g,A,M,S):A.isSpriteMaterial?l(g,A):A.isShadowMaterial?(g.color.value.copy(A.color),g.opacity.value=A.opacity):A.isShaderMaterial&&(A.uniformsNeedUpdate=!1)}function o(g,A){g.opacity.value=A.opacity,A.color&&g.diffuse.value.copy(A.color),A.emissive&&g.emissive.value.copy(A.emissive).multiplyScalar(A.emissiveIntensity),A.map&&(g.map.value=A.map,e(A.map,g.mapTransform)),A.alphaMap&&(g.alphaMap.value=A.alphaMap,e(A.alphaMap,g.alphaMapTransform)),A.bumpMap&&(g.bumpMap.value=A.bumpMap,e(A.bumpMap,g.bumpMapTransform),g.bumpScale.value=A.bumpScale,A.side===on&&(g.bumpScale.value*=-1)),A.normalMap&&(g.normalMap.value=A.normalMap,e(A.normalMap,g.normalMapTransform),g.normalScale.value.copy(A.normalScale),A.side===on&&g.normalScale.value.negate()),A.displacementMap&&(g.displacementMap.value=A.displacementMap,e(A.displacementMap,g.displacementMapTransform),g.displacementScale.value=A.displacementScale,g.displacementBias.value=A.displacementBias),A.emissiveMap&&(g.emissiveMap.value=A.emissiveMap,e(A.emissiveMap,g.emissiveMapTransform)),A.specularMap&&(g.specularMap.value=A.specularMap,e(A.specularMap,g.specularMapTransform)),A.alphaTest>0&&(g.alphaTest.value=A.alphaTest);const M=t.get(A),S=M.envMap,v=M.envMapRotation;S&&(g.envMap.value=S,g.envMapRotation.value.setFromMatrix4(kE.makeRotationFromEuler(v)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(lf),g.reflectivity.value=A.reflectivity,g.ior.value=A.ior,g.refractionRatio.value=A.refractionRatio),A.lightMap&&(g.lightMap.value=A.lightMap,g.lightMapIntensity.value=A.lightMapIntensity,e(A.lightMap,g.lightMapTransform)),A.aoMap&&(g.aoMap.value=A.aoMap,g.aoMapIntensity.value=A.aoMapIntensity,e(A.aoMap,g.aoMapTransform))}function r(g,A){g.diffuse.value.copy(A.color),g.opacity.value=A.opacity,A.map&&(g.map.value=A.map,e(A.map,g.mapTransform))}function a(g,A){g.dashSize.value=A.dashSize,g.totalSize.value=A.dashSize+A.gapSize,g.scale.value=A.scale}function c(g,A,M,S){g.diffuse.value.copy(A.color),g.opacity.value=A.opacity,g.size.value=A.size*M,g.scale.value=S*.5,A.map&&(g.map.value=A.map,e(A.map,g.uvTransform)),A.alphaMap&&(g.alphaMap.value=A.alphaMap,e(A.alphaMap,g.alphaMapTransform)),A.alphaTest>0&&(g.alphaTest.value=A.alphaTest)}function l(g,A){g.diffuse.value.copy(A.color),g.opacity.value=A.opacity,g.rotation.value=A.rotation,A.map&&(g.map.value=A.map,e(A.map,g.mapTransform)),A.alphaMap&&(g.alphaMap.value=A.alphaMap,e(A.alphaMap,g.alphaMapTransform)),A.alphaTest>0&&(g.alphaTest.value=A.alphaTest)}function h(g,A){g.specular.value.copy(A.specular),g.shininess.value=Math.max(A.shininess,1e-4)}function f(g,A){A.gradientMap&&(g.gradientMap.value=A.gradientMap)}function u(g,A){g.metalness.value=A.metalness,A.metalnessMap&&(g.metalnessMap.value=A.metalnessMap,e(A.metalnessMap,g.metalnessMapTransform)),g.roughness.value=A.roughness,A.roughnessMap&&(g.roughnessMap.value=A.roughnessMap,e(A.roughnessMap,g.roughnessMapTransform)),A.envMap&&(g.envMapIntensity.value=A.envMapIntensity)}function d(g,A,M){g.ior.value=A.ior,A.diffuseRoughness>0&&(g.diffuseRoughness.value=A.diffuseRoughness,A.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=A.diffuseRoughnessMap,e(A.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),A.sheen>0&&(g.sheenColor.value.copy(A.sheenColor).multiplyScalar(A.sheen),g.sheenRoughness.value=A.sheenRoughness,A.sheenColorMap&&(g.sheenColorMap.value=A.sheenColorMap,e(A.sheenColorMap,g.sheenColorMapTransform)),A.sheenRoughnessMap&&(g.sheenRoughnessMap.value=A.sheenRoughnessMap,e(A.sheenRoughnessMap,g.sheenRoughnessMapTransform))),A.clearcoat>0&&(g.clearcoat.value=A.clearcoat,g.clearcoatRoughness.value=A.clearcoatRoughness,A.clearcoatMap&&(g.clearcoatMap.value=A.clearcoatMap,e(A.clearcoatMap,g.clearcoatMapTransform)),A.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=A.clearcoatRoughnessMap,e(A.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),A.clearcoatNormalMap&&(g.clearcoatNormalMap.value=A.clearcoatNormalMap,e(A.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(A.clearcoatNormalScale),A.side===on&&g.clearcoatNormalScale.value.negate())),A.dispersion>0&&(g.dispersion.value=A.dispersion),A.retroreflectivity>0&&(g.retroreflectivity.value=A.retroreflectivity),A.iridescence>0&&(g.iridescence.value=A.iridescence,g.iridescenceIOR.value=A.iridescenceIOR,g.iridescenceThicknessMinimum.value=A.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=A.iridescenceThicknessMaximum,A.iridescenceMap&&(g.iridescenceMap.value=A.iridescenceMap,e(A.iridescenceMap,g.iridescenceMapTransform)),A.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=A.iridescenceThicknessMap,e(A.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),A.transmission>0&&(g.transmission.value=A.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),A.transmissionMap&&(g.transmissionMap.value=A.transmissionMap,e(A.transmissionMap,g.transmissionMapTransform)),g.thickness.value=A.thickness,A.thicknessMap&&(g.thicknessMap.value=A.thicknessMap,e(A.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=A.attenuationDistance,g.attenuationColor.value.copy(A.attenuationColor)),A.anisotropy>0&&(g.anisotropyVector.value.set(A.anisotropy*Math.cos(A.anisotropyRotation),A.anisotropy*Math.sin(A.anisotropyRotation)),A.anisotropyMap&&(g.anisotropyMap.value=A.anisotropyMap,e(A.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=A.specularIntensity,g.specularColor.value.copy(A.specularColor),A.specularColorMap&&(g.specularColorMap.value=A.specularColorMap,e(A.specularColorMap,g.specularColorMapTransform)),A.specularIntensityMap&&(g.specularIntensityMap.value=A.specularIntensityMap,e(A.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,A){A.matcap&&(g.matcap.value=A.matcap)}function E(g,A){const M=t.get(A).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function HE(i,t,e,n){let s={},o={};function r(M,S){const v=S.program;n.uniformBlockBinding(M,v,s[M.id])}function a(M,S){let v=s[M.id];v===void 0&&(p(M),v=c(M),s[M.id]=v,M.addEventListener("dispose",g));const w=S.program;n.updateUBOMapping(M,w);const C=t.render.frame;o[M.id]!==C&&(l(M),o[M.id]=C)}function c(M){const S=i.createBuffer(),v=M.__size,w=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,v,w),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function l(M){const S=s[M.id],v=M.uniforms,w=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let C=0,m=v.length;C<m;C++){const x=v[C];if(Array.isArray(x))for(let P=0,D=x.length;P<D;P++)h(x[P],C,P,w);else h(x,C,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(M,S,v,w){if(u(M,S,v,w)===!0){const C=M.__offset,m=M.value;if(Array.isArray(m)){let x=0;for(let P=0;P<m.length;P++){const D=m[P],B=E(D,!0);f(D,M.__data,x),x+=B.storage/Float32Array.BYTES_PER_ELEMENT}}else f(m,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,C,M.__data)}}function f(M,S,v){typeof M=="number"||typeof M=="boolean"?S[v]=M:M.isMatrix3?(S[v]=M.elements[0],S[v+1]=M.elements[1],S[v+2]=M.elements[2],S[v+3]=0,S[v+4]=M.elements[3],S[v+5]=M.elements[4],S[v+6]=M.elements[5],S[v+7]=0,S[v+8]=M.elements[6],S[v+9]=M.elements[7],S[v+10]=M.elements[8],S[v+11]=0):ArrayBuffer.isView(M)?S.set(M.subarray(0,S.length-v),v):M.toArray(S,v)}function u(M,S,v,w){const C=M.value,m=S+"_"+v;if(Array.isArray(C)){w[m]===void 0&&(w[m]=[]);const x=w[m];let P=!1;for(let D=0;D<C.length;D++)d(C[D],x,D)===!0&&(P=!0);return P}return d(C,w,m)}function d(M,S,v){if(S[v]===void 0)return typeof M=="number"||typeof M=="boolean"?S[v]=M:ArrayBuffer.isView(M)?S[v]=M.slice():S[v]=M.clone(),!0;{const w=S[v];if(typeof M=="number"||typeof M=="boolean"){if(w!==M)return S[v]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(w.equals(M)===!1)return w.copy(M),!0}}return!1}function p(M){const S=M.uniforms;let v=0;const w=16;for(let m=0,x=S.length;m<x;m++){const P=Array.isArray(S[m])?S[m]:[S[m]];for(let D=0,B=P.length;D<B;D++){const R=P[D],F=Array.isArray(R.value)?R.value:[R.value],y=Array.isArray(S[m])||Array.isArray(R.value);let U=v;for(let H=0,N=F.length;H<N;H++){const b=F[H],V=E(b,y),Y=v%w,nt=Y%V.boundary,ut=Y+nt;v+=nt,ut!==0&&w-ut<V.storage&&(v+=w-ut),H===0&&(U=v),v+=V.storage}const L=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new L((v-U)/Float32Array.BYTES_PER_ELEMENT),R.__offset=U}}const C=v%w;return C>0&&(v+=w-C),M.__size=v,M.__cache={},this}function E(M,S){const v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=16,v.storage=48):M.isMatrix4?(v.boundary=16,v.storage=64):M.isTexture?jt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(v.boundary=16,v.storage=M.byteLength):jt("WebGLRenderer: Unsupported uniform value type.",M),S===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function g(M){const S=M.target;S.removeEventListener("dispose",g),i.deleteBuffer(s[S.id]),delete s[S.id],delete o[S.id]}function A(){for(const M in s)i.deleteBuffer(s[M]);s={},o={}}return{bind:r,update:a,dispose:A}}const zE=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Jn=null;function VE(){return Jn===null&&(Jn=new as(zE,16,16,ns,Dn),Jn.name="DFG_LUT",Jn.minFilter=Fe,Jn.magFilter=Fe,Jn.wrapS=li,Jn.wrapT=li,Jn.generateMipmaps=!1,Jn.needsUpdate=!0),Jn}class JE{constructor(t={}){const{canvas:e=md(),context:n=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=Cn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=r;const E=d,g=new Set([Vc,zc,Hc]),A=new Set([Cn,qn,Mo,Ns,kc,Gc]),M=new Uint32Array(4),S=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]};let w=null,C=null;const m=[],x=[];let P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const D=this;let B=!1,R=null,F=null,y=null,U=null;this._outputColorSpace=Ye;let L=0,H=0,N=null,b=-1,V=null;const Y=new De,nt=new De;let ut=null;const Z=new It(0);let at=0,ct=e.width,T=e.height,I=1,J=null,ot=null;const $=new De(0,0,ct,T),z=new De(0,0,ct,T);let K=!1;const G=new Bo,tt=new Zc;let et=!1,dt=!1;const ft=new oe,At=new O,xt=new De,Ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Jt=!1;function Kt(){return N===null?I:1}let W=n;function Ae(_,q){return e.getContext(_,q)}let Xt,le,Bt,Ee,Vt,Yt,k,Q,it,vt,mt,Dt,Rt,ht,gt,bt,X,Et,j,St,wt,Ct,Ft;try{const _={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Oc}`),e.addEventListener("webglcontextlost",Ot,!1),e.addEventListener("webglcontextrestored",qt,!1),e.addEventListener("webglcontextcreationerror",yt,!1),W===null){const q="webgl2";if(W=Ae(q,_),W===null)throw Ae(q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Wt()}catch(_){throw e.removeEventListener("webglcontextlost",Ot,!1),e.removeEventListener("webglcontextrestored",qt,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),ue("WebGLRenderer: "+_.message),_}function Wt(){Xt=new Xg(W),Xt.init(),wt=new FE(W,Xt),le=new Ig(W,Xt,t,wt),Bt=new PE(W,Xt),le.reversedDepthBuffer&&u&&Bt.buffers.depth.setReversed(!0),F=W.createFramebuffer(),y=W.createFramebuffer(),U=W.createFramebuffer(),Ee=new qg(W),Vt=new wE,Yt=new UE(W,Xt,Bt,Vt,le,wt,Ee),k=new Wg(D),Q=new $0(W),Ct=new Fg(W,Q),it=new Kg(W,Q,Ee,Ct),vt=new $g(W,it,Q,Ct,Ee),Et=new Zg(W,le,Yt),gt=new Og(Vt),mt=new EE(D,k,Xt,le,Ct,gt),Dt=new GE(D,Vt),Rt=new xE,ht=new bE(Xt),X=new Ug(D,k,Bt,vt,p,c),bt=new _E(D,vt,le),Ft=new HE(W,Ee,le,Bt),j=new Lg(W,Xt,Ee),St=new jg(W,Xt,Ee),Ee.programs=mt.programs,D.capabilities=le,D.extensions=Xt,D.properties=Vt,D.renderLists=Rt,D.shadowMap=bt,D.state=Bt,D.info=Ee}E!==Cn&&(P=new em(E,e.width,e.height,a,s,o));const Mt=new NE(D,W);this.xr=Mt,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){const _=Xt.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){const _=Xt.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return I},this.setPixelRatio=function(_){_!==void 0&&(I=_,this.setSize(ct,T,!1))},this.getSize=function(_){return _.set(ct,T)},this.setSize=function(_,q,lt=!0){if(Mt.isPresenting){jt("WebGLRenderer: Can't change size while VR device is presenting.");return}ct=_,T=q,e.width=Math.floor(_*I),e.height=Math.floor(q*I),lt===!0&&(e.style.width=_+"px",e.style.height=q+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,_,q)},this.getDrawingBufferSize=function(_){return _.set(ct*I,T*I).floor()},this.setDrawingBufferSize=function(_,q,lt){ct=_,T=q,I=lt,e.width=Math.floor(_*lt),e.height=Math.floor(q*lt),this.setViewport(0,0,_,q)},this.setEffects=function(_){if(E===Cn){ue("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(_){for(let q=0;q<_.length;q++)if(_[q].isOutputPass===!0){jt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(_||[])},this.getCurrentViewport=function(_){return _.copy(Y)},this.getViewport=function(_){return _.copy($)},this.setViewport=function(_,q,lt,st){_.isVector4?$.set(_.x,_.y,_.z,_.w):$.set(_,q,lt,st),Bt.viewport(Y.copy($).multiplyScalar(Kt()).round())},this.getScissor=function(_){return _.copy(z)},this.setScissor=function(_,q,lt,st){_.isVector4?z.set(_.x,_.y,_.z,_.w):z.set(_,q,lt,st),Bt.scissor(nt.copy(z).multiplyScalar(Kt()).round())},this.getScissorTest=function(){return K},this.setScissorTest=function(_){Bt.setScissorTest(K=_)},this.setOpaqueSort=function(_){J=_},this.setTransparentSort=function(_){ot=_},this.getClearColor=function(_){return _.copy(X.getClearColor())},this.setClearColor=function(){X.setClearColor(...arguments)},this.getClearAlpha=function(){return X.getClearAlpha()},this.setClearAlpha=function(){X.setClearAlpha(...arguments)},this.clear=function(_=!0,q=!0,lt=!0){let st=0;if(_){let rt=!1;if(N!==null){const Tt=N.texture.format;rt=g.has(Tt)}if(rt){const Tt=N.texture.type,Lt=A.has(Tt),Qt=X.getClearColor(),Pt=X.getClearAlpha(),Ht=Qt.r,te=Qt.g,re=Qt.b;Lt?(M[0]=Ht,M[1]=te,M[2]=re,M[3]=Pt,W.clearBufferuiv(W.COLOR,0,M)):(S[0]=Ht,S[1]=te,S[2]=re,S[3]=Pt,W.clearBufferiv(W.COLOR,0,S))}else st|=W.COLOR_BUFFER_BIT}q&&(st|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),lt&&(st|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),st!==0&&W.clear(st)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(_){_.setRenderer(this),R=_},this.dispose=function(){e.removeEventListener("webglcontextlost",Ot,!1),e.removeEventListener("webglcontextrestored",qt,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),X.dispose(),Rt.dispose(),ht.dispose(),Yt.dispose(),Vt.dispose(),k.dispose(),vt.dispose(),it.dispose(),Ct.dispose(),Ft.dispose(),mt.dispose(),Mt.dispose(),Mt.removeEventListener("sessionstart",xl),Mt.removeEventListener("sessionend",vl),Hi.stop()};function Ot(_){_.preventDefault(),Ir("WebGLRenderer: Context Lost."),B=!0}function qt(){Ir("WebGLRenderer: Context Restored."),B=!1;const _=Ee.autoReset,q=bt.enabled,lt=bt.autoUpdate,st=bt.needsUpdate,rt=bt.type;Wt(),Ee.autoReset=_,bt.enabled=q,bt.autoUpdate=lt,bt.needsUpdate=st,bt.type=rt}function yt(_){ue("WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function se(_){const q=_.target;q.removeEventListener("dispose",se),ze(q)}function ze(_){Mi(_),Vt.remove(_)}function Mi(_){const q=Vt.get(_).programs;q!==void 0&&(q.forEach(function(lt){mt.releaseProgram(lt)}),_.isShaderMaterial&&mt.releaseShaderCache(_))}this.renderBufferDirect=function(_,q,lt,st,rt,Tt){q===null&&(q=Ut);const Lt=rt.isMesh&&rt.matrixWorld.determinantAffine()<0,Qt=Tf(_,q,lt,st,rt);Bt.setMaterial(st,Lt);let Pt=lt.index,Ht=1;if(st.wireframe===!0){if(Pt=it.getWireframeAttribute(lt),Pt===void 0)return;Ht=2}const te=lt.drawRange,re=lt.attributes.position;let Nt=te.start*Ht,ae=(te.start+te.count)*Ht;Tt!==null&&(Nt=Math.max(Nt,Tt.start*Ht),ae=Math.min(ae,(Tt.start+Tt.count)*Ht)),Pt!==null?(Nt=Math.max(Nt,0),ae=Math.min(ae,Pt.count)):re!=null&&(Nt=Math.max(Nt,0),ae=Math.min(ae,re.count));const Le=ae-Nt;if(Le<0||Le===1/0)return;Ct.setup(rt,st,Qt,lt,Pt);let Ce,ve=j;if(Pt!==null&&(Ce=Q.get(Pt),ve=St,ve.setIndex(Ce)),rt.isMesh)st.wireframe===!0?(Bt.setLineWidth(st.wireframeLinewidth*Kt()),ve.setMode(W.LINES)):ve.setMode(W.TRIANGLES);else if(rt.isLine){let $e=st.linewidth;$e===void 0&&($e=1),Bt.setLineWidth($e*Kt()),rt.isLineSegments?ve.setMode(W.LINES):rt.isLineLoop?ve.setMode(W.LINE_LOOP):ve.setMode(W.LINE_STRIP)}else rt.isPoints?ve.setMode(W.POINTS):rt.isSprite&&ve.setMode(W.TRIANGLES);if(rt.isBatchedMesh)if(Xt.get("WEBGL_multi_draw"))ve.renderMultiDraw(rt._multiDrawStarts,rt._multiDrawCounts,rt._multiDrawCount);else{const $e=rt._multiDrawStarts,kt=rt._multiDrawCounts,cn=rt._multiDrawCount,fe=Pt?Q.get(Pt).bytesPerElement:1,zi=Vt.get(st).currentProgram.getUniforms();for(let tn=0;tn<cn;tn++)zi.setValue(W,"_gl_DrawID",tn),ve.render($e[tn]/fe,kt[tn])}else if(rt.isInstancedMesh)ve.renderInstances(Nt,Le,rt.count);else if(lt.isInstancedBufferGeometry){const $e=lt._maxInstanceCount!==void 0?lt._maxInstanceCount:1/0,kt=Math.min(lt.instanceCount,$e);ve.renderInstances(Nt,Le,kt)}else ve.render(Nt,Le)};function Ml(_,q,lt,st){R!==null&&_.isNodeMaterial&&R.setObject(st,_),et===!0&&gt.setState(_,lt,!1),_.transparent===!0&&_.side===Te&&_.forceSinglePass===!1?(_.side=on,_.needsUpdate=!0,Ws(_,q,st),_.side=ts,_.needsUpdate=!0,Ws(_,q,st),_.side=Te):Ws(_,q,st)}this.compile=function(_,q,lt=null){lt===null&&(lt=_),R!==null&&R.renderStart(_,q,lt),C=ht.get(lt),C.init(q),x.push(C),lt.traverseVisible(function(rt){rt.isLight&&rt.layers.test(q.layers)&&(C.pushLight(rt),rt.castShadow&&C.pushShadow(rt))}),_!==lt&&_.traverseVisible(function(rt){rt.isLight&&rt.layers.test(q.layers)&&(C.pushLight(rt),rt.castShadow&&C.pushShadow(rt))}),C.setupLights(),R!==null&&R.updateLights(C.state.lightsArray),dt=this.localClippingEnabled,et=gt.init(this.clippingPlanes,dt),et===!0&&gt.setGlobalState(this.clippingPlanes,q),R!==null&&bt.render(C.state.shadowsArray,lt,q);const st=new Set;return _.traverse(function(rt){if(!(rt.isMesh||rt.isPoints||rt.isLine||rt.isSprite))return;const Tt=rt.material;if(Tt)if(Array.isArray(Tt))for(let Lt=0;Lt<Tt.length;Lt++){const Qt=Tt[Lt];Ml(Qt,lt,q,rt),st.add(Qt)}else Ml(Tt,lt,q,rt),st.add(Tt)}),C=x.pop(),R!==null&&R.renderEnd(),st},this.compileAsync=function(_,q,lt=null){const st=this.compile(_,q,lt);return new Promise(rt=>{function Tt(){if(st.forEach(function(Lt){const Pt=Vt.get(Lt).currentProgram;(Pt===void 0||Pt.isReady())&&st.delete(Lt)}),st.size===0){rt(_);return}setTimeout(Tt,10)}Xt.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let sa=null;function Qf(_){sa&&sa(_)}function xl(){Hi.stop()}function vl(){Hi.start()}const Hi=new Zu;Hi.setAnimationLoop(Qf),typeof self<"u"&&Hi.setContext(self),this.setAnimationLoop=function(_){sa=_,Mt.setAnimationLoop(_),_===null?Hi.stop():Hi.start()},Mt.addEventListener("sessionstart",xl),Mt.addEventListener("sessionend",vl),this.render=function(_,q){if(q!==void 0&&q.isCamera!==!0){ue("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;R!==null&&R.renderStart(_,q);const lt=Mt.enabled===!0&&Mt.isPresenting===!0,st=P!==null&&(N===null||lt)&&P.begin(D,N);if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),Mt.enabled===!0&&Mt.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(Mt.cameraAutoUpdate===!0&&Mt.updateCamera(q),q=Mt.getCamera()),_.isScene===!0&&_.onBeforeRender(D,_,q,N),C=ht.get(_,x.length),C.init(q),C.state.textureUnits=Yt.getTextureUnits(),x.push(C),ft.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),q.isArrayCamera?tt.setFromArrayCamera(q):G.setFromProjectionMatrix(ft,Hn,q.reversedDepth),dt=this.localClippingEnabled,et=gt.init(this.clippingPlanes,dt),w=Rt.get(_,m.length),w.init(),m.push(w),this.info.render.frame++,Mt.enabled===!0&&Mt.isPresenting===!0){const Lt=D.xr.getDepthSensingMesh();Lt!==null&&oa(Lt,q,-1/0,D.sortObjects)}oa(_,q,0,D.sortObjects),w.finish(),R!==null&&R.updateLights(C.state.lightsArray),D.sortObjects===!0&&w.sort(J,ot),Jt=Mt.enabled===!1||Mt.isPresenting===!1||Mt.hasDepthSensing()===!1,Jt&&X.addToRenderList(w,_),this.info.autoReset===!0&&this.info.reset(),et===!0&&gt.beginShadows();const rt=C.state.shadowsArray;if(bt.render(rt,_,q),et===!0&&gt.endShadows(),(st&&P.hasRenderPass())===!1){const Lt=w.opaque,Qt=w.transmissive;if(C.setupLights(),q.isArrayCamera){const Pt=q.cameras;if(Qt.length>0)for(let Ht=0,te=Pt.length;Ht<te;Ht++){const re=Pt[Ht];Sl(Lt,Qt,_,re)}Jt&&X.render(_);for(let Ht=0,te=Pt.length;Ht<te;Ht++){const re=Pt[Ht];Cl(w,_,re,re.viewport)}}else Qt.length>0&&Sl(Lt,Qt,_,q),Jt&&X.render(_),Cl(w,_,q)}N!==null&&H===0&&(Yt.updateMultisampleRenderTarget(N),Yt.updateRenderTargetMipmap(N)),st&&P.end(D),_.isScene===!0&&_.onAfterRender(D,_,q),Ct.resetDefaultState(),b=-1,V=null,x.pop(),x.length>0?(C=x[x.length-1],Yt.setTextureUnits(C.state.textureUnits),et===!0&&gt.setGlobalState(D.clippingPlanes,C.state.camera)):C=null,m.pop(),m.length>0?w=m[m.length-1]:w=null,R!==null&&R.renderEnd()};function oa(_,q,lt,st){if(_.visible===!1)return;if(_.layers.test(q.layers)){if(_.isGroup)lt=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(q);else if(_.isLight)C.pushLight(_),_.castShadow&&C.pushShadow(_);else if(_.isSprite){const Lt=q.isArrayCamera?tt:G;if(!_.frustumCulled||_.intersectsFrustum(Lt)){st&&xt.setFromMatrixPosition(_.matrixWorld).applyMatrix4(ft);const Qt=vt.update(_),Pt=_.material;Pt.visible&&w.push(_,Qt,Pt,lt,xt.z,null,q)}}else if(_.isMesh||_.isLine||_.isPoints){const Lt=q.isArrayCamera?tt:G;if(!_.frustumCulled||_.intersectsFrustum(Lt)){const Qt=vt.update(_),Pt=_.material;if(st&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),xt.copy(_.boundingSphere.center)):(Qt.boundingSphere===null&&Qt.computeBoundingSphere(),xt.copy(Qt.boundingSphere.center)),xt.applyMatrix4(_.matrixWorld).applyMatrix4(ft)),Array.isArray(Pt)){const Ht=Qt.groups;for(let te=0,re=Ht.length;te<re;te++){const Nt=Ht[te],ae=Pt[Nt.materialIndex];ae&&ae.visible&&w.push(_,Qt,ae,lt,xt.z,Nt,q)}}else Pt.visible&&w.push(_,Qt,Pt,lt,xt.z,null,q)}}}const Tt=_.children;for(let Lt=0,Qt=Tt.length;Lt<Qt;Lt++)oa(Tt[Lt],q,lt,st)}function Cl(_,q,lt,st){const{opaque:rt,transmissive:Tt,transparent:Lt}=_;C.setupLightsView(lt),et===!0&&gt.setGlobalState(D.clippingPlanes,lt),st&&Bt.viewport(Y.copy(st)),rt.length>0&&ko(rt,q,lt),Tt.length>0&&ko(Tt,q,lt),Lt.length>0&&ko(Lt,q,lt),Bt.buffers.depth.setTest(!0),Bt.buffers.depth.setMask(!0),Bt.buffers.color.setMask(!0),Bt.setPolygonOffset(!1)}function Sl(_,q,lt,st){if((lt.isScene===!0?lt.overrideMaterial:null)!==null)return;if(C.state.transmissionRenderTarget[st.id]===void 0){const Nt=Xt.has("EXT_color_buffer_half_float")||Xt.has("EXT_color_buffer_float");C.state.transmissionRenderTarget[st.id]=new Sn(1,1,{generateMipmaps:!0,type:Nt?Dn:Cn,minFilter:kn,samples:Math.max(4,le.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ce.workingColorSpace})}const Tt=C.state.transmissionRenderTarget[st.id],Lt=st.viewport||Y;Tt.setSize(Lt.z*D.transmissionResolutionScale,Lt.w*D.transmissionResolutionScale);const Qt=D.getRenderTarget(),Pt=D.getActiveCubeFace(),Ht=D.getActiveMipmapLevel();D.setRenderTarget(Tt),D.getClearColor(Z),at=D.getClearAlpha(),at<1&&D.setClearColor(16777215,.5),D.clear(),Jt&&X.render(lt);const te=D.toneMapping;D.toneMapping=di;const re=st.viewport;if(st.viewport!==void 0&&(st.viewport=void 0),C.setupLightsView(st),et===!0&&gt.setGlobalState(D.clippingPlanes,st),ko(_,lt,st),Yt.updateMultisampleRenderTarget(Tt),Yt.updateRenderTargetMipmap(Tt),Xt.has("WEBGL_multisampled_render_to_texture")===!1){let Nt=!1;for(let ae=0,Le=q.length;ae<Le;ae++){const Ce=q[ae],{object:ve,geometry:$e,material:kt,group:cn}=Ce;if(kt.side===Te&&ve.layers.test(st.layers)){const fe=kt.side;kt.side=on,kt.needsUpdate=!0,Bl(ve,lt,st,$e,kt,cn),kt.side=fe,kt.needsUpdate=!0,Nt=!0}}Nt===!0&&(Yt.updateMultisampleRenderTarget(Tt),Yt.updateRenderTargetMipmap(Tt))}D.setRenderTarget(Qt,Pt,Ht),D.setClearColor(Z,at),re!==void 0&&(st.viewport=re),D.toneMapping=te}function ko(_,q,lt){const st=q.isScene===!0?q.overrideMaterial:null;for(let rt=0,Tt=_.length;rt<Tt;rt++){const Lt=_[rt],{object:Qt,geometry:Pt,group:Ht}=Lt;let te=Lt.material;te.allowOverride===!0&&st!==null&&(te=st),Qt.layers.test(lt.layers)&&Bl(Qt,q,lt,Pt,te,Ht)}}function Bl(_,q,lt,st,rt,Tt){R!==null&&rt.isNodeMaterial&&R.setObject(_,rt),_.onBeforeRender(D,q,lt,st,rt,Tt),_.modelViewMatrix.multiplyMatrices(lt.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),rt.onBeforeRender(D,q,lt,st,_,Tt),rt.transparent===!0&&rt.side===Te&&rt.forceSinglePass===!1?(rt.side=on,rt.needsUpdate=!0,D.renderBufferDirect(lt,q,st,rt,_,Tt),rt.side=ts,rt.needsUpdate=!0,D.renderBufferDirect(lt,q,st,rt,_,Tt),rt.side=Te):D.renderBufferDirect(lt,q,st,rt,_,Tt),_.onAfterRender(D,q,lt,st,rt,Tt)}function Dl(_){let q=0;for(const lt of _)lt.texture!==null&&q++;return q}function Ws(_,q,lt){q.isScene!==!0&&(q=Ut);const st=Vt.get(_),rt=C.state.lights,Tt=C.state.shadowsArray,Lt=rt.state.version,Qt=mt.getParameters(_,rt.state,Tt,q,lt,C.state.lightProbeGridArray),Pt=mt.getProgramCacheKey(Qt);let Ht=st.programs;st.environment=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?q.environment:null,st.fog=q.fog;const te=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap;st.envMap=k.get(_.envMap||st.environment,te),st.envMapRotation=st.environment!==null&&_.envMap===null?q.environmentRotation:_.envMapRotation,Ht===void 0&&(_.addEventListener("dispose",se),Ht=new Map,st.programs=Ht,st.programVariants=new Map);let re=Ht.get(Pt);if(re!==void 0){if(st.currentProgram===re&&st.lightsStateVersion===Lt)return Rl(_,Qt),re}else Qt.uniforms=mt.getUniforms(_),R!==null&&_.isNodeMaterial&&R.build(_,lt,Qt),_.onBeforeCompile(Qt,D),re=mt.acquireProgram(Qt,Pt),Ht.set(Pt,re),st.uniforms=Qt.uniforms;const Nt=st.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(Nt.clippingPlanes=gt.uniform),Rl(_,Qt),st.needsLights=Pf(_),st.lightsStateVersion=Lt,st.needsLights&&(Nt.ambientLightColor.value=rt.state.ambient,Nt.lightProbe.value=rt.state.probe,Nt.sunLights.value=rt.state.sun,Nt.sunLightShadows.value=rt.state.sunShadow,Nt.directionalLights.value=rt.state.directional,Nt.directionalLightShadows.value=rt.state.directionalShadow,Nt.spotLights.value=rt.state.spot,Nt.spotLightShadows.value=rt.state.spotShadow,Nt.rectAreaLights.value=rt.state.rectArea,Nt.ltc_1.value=rt.state.rectAreaLTC1,Nt.ltc_2.value=rt.state.rectAreaLTC2,Nt.pointLights.value=rt.state.point,Nt.pointLightShadows.value=rt.state.pointShadow,Nt.hemisphereLights.value=rt.state.hemi,Nt.sunShadowMatrix.value=rt.state.sunShadowMatrix,Nt.sunShadowCascade.value=rt.state.sunShadowCascade,Nt.directionalShadowMatrix.value=rt.state.directionalShadowMatrix,Nt.spotLightMatrix.value=rt.state.spotLightMatrix,Nt.spotLightMap.value=rt.state.spotLightMap,Nt.pointShadowMatrix.value=rt.state.pointShadowMatrix),st.numLightProbeGrids=Dl(C.state.lightProbeGridArray),st.currentProgram=re,st.uniformsList=null,re}function yf(_,q,lt,st,rt){const Tt=Vt.get(_),Lt=Tt.currentProgram.id+","+st+","+rt;let Qt=Tt.programVariants.get(Lt);return Qt===void 0?(Qt=Ws(_,q,lt),Tt.programVariants.set(Lt,Qt)):(Tt.currentProgram=Qt,Tt.uniformsList=null,Tt.outputColorSpace=st,Tt.toneMapping=rt),Qt}function bl(_){if(_.uniformsList===null){const q=_.currentProgram.getUniforms();_.uniformsList=Rr.seqWithValue(q.seq,_.uniforms)}return _.uniformsList}function Rl(_,q){const lt=Vt.get(_);lt.outputColorSpace=q.outputColorSpace,lt.batching=q.batching,lt.batchingColor=q.batchingColor,lt.instancing=q.instancing,lt.instancingColor=q.instancingColor,lt.instancingMorph=q.instancingMorph,lt.skinning=q.skinning,lt.morphTargets=q.morphTargets,lt.morphNormals=q.morphNormals,lt.morphColors=q.morphColors,lt.morphTargetsCount=q.morphTargetsCount,lt.numClippingPlanes=q.numClippingPlanes,lt.numIntersection=q.numClipIntersection,lt.vertexAlphas=q.vertexAlphas,lt.vertexTangents=q.vertexTangents,lt.toneMapping=q.toneMapping}function Tf(_,q,lt,st,rt){q.isScene!==!0&&(q=Ut),Yt.resetTextureUnits();const Tt=q.fog,Lt=st.isMeshStandardMaterial||st.isMeshLambertMaterial||st.isMeshPhongMaterial?q.environment:null,Qt=N===null?D.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:ce.workingColorSpace,Pt=st.isMeshStandardMaterial||st.isMeshLambertMaterial&&!st.envMap||st.isMeshPhongMaterial&&!st.envMap,Ht=k.get(st.envMap||Lt,Pt),te=st.vertexColors===!0&&!!lt.attributes.color&&lt.attributes.color.itemSize===4,re=!!lt.attributes.tangent&&(!!st.normalMap||st.anisotropy>0),Nt=!!lt.morphAttributes.position,ae=!!lt.morphAttributes.normal,Le=!!lt.morphAttributes.color;let Ce=di;st.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(Ce=D.toneMapping);const ve=lt.morphAttributes.position||lt.morphAttributes.normal||lt.morphAttributes.color,$e=ve!==void 0?ve.length:0,kt=Vt.get(st),cn=C.state.lights;if(et===!0&&(dt===!0||_!==V)){const Qe=_===V&&st.id===b;gt.setState(st,_,Qe)}let fe=!1,zi=!1;st.version===kt.__version?kt.needsLights&&kt.lightsStateVersion!==cn.state.version||rt.isBatchedMesh&&kt.batching===!1||!rt.isBatchedMesh&&kt.batching===!0||rt.isBatchedMesh&&kt.batchingColor===!0&&rt._colorsTexture===null||rt.isBatchedMesh&&kt.batchingColor===!1&&rt._colorsTexture!==null||rt.isInstancedMesh&&kt.instancing===!1||!rt.isInstancedMesh&&kt.instancing===!0||rt.isSkinnedMesh&&kt.skinning===!1||!rt.isSkinnedMesh&&kt.skinning===!0||rt.isInstancedMesh&&kt.instancingColor===!0&&rt.instanceColor===null||rt.isInstancedMesh&&kt.instancingColor===!1&&rt.instanceColor!==null||rt.isInstancedMesh&&kt.instancingMorph===!0&&rt.morphTexture===null||rt.isInstancedMesh&&kt.instancingMorph===!1&&rt.morphTexture!==null||kt.envMap!==Ht||st.fog===!0&&kt.fog!==Tt||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==gt.numPlanes||kt.numIntersection!==gt.numIntersection)||kt.vertexAlphas!==te||kt.vertexTangents!==re||kt.morphTargets!==Nt||kt.morphNormals!==ae||kt.morphColors!==Le||kt.morphTargetsCount!==$e||kt.numLightProbeGrids!==Dl(C.state.lightProbeGridArray)?fe=!0:(kt.outputColorSpace!==Qt||kt.toneMapping!==Ce)&&(zi=!0):(fe=!0,kt.__version=st.version);let tn=kt.currentProgram;(fe===!0||zi===!0)&&(tn=zi===!0?yf(st,q,rt,Qt,Ce):Ws(st,q,rt),R&&st.isNodeMaterial&&R.onUpdateProgram(st,tn,kt));let Go=!1,xi=!1,Vi=!1;const he=tn.getUniforms(),Xe=kt.uniforms;if(Bt.useProgram(tn.program)&&(Go=!0,xi=!0,Vi=!0),st.id!==b&&(b=st.id,xi=!0),Go||V!==_){Bt.buffers.depth.getReversed()&&_.reversedDepth!==!0&&(_._reversedDepth=!0,_.updateProjectionMatrix()),he.setValue(W,"projectionMatrix",_.projectionMatrix),he.setValue(W,"viewMatrix",_.matrixWorldInverse);const Ve=he.map.cameraPosition;Ve!==void 0&&Ve.setValue(W,At.setFromMatrixPosition(_.matrixWorld)),le.logarithmicDepthBuffer&&he.setValue(W,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(st.isMeshPhongMaterial||st.isMeshToonMaterial||st.isMeshLambertMaterial||st.isMeshBasicMaterial||st.isMeshStandardMaterial||st.isShaderMaterial)&&he.setValue(W,"isOrthographic",_.isOrthographicCamera===!0),V!==_&&(V=_,xi=!0,Vi=!0)}if(kt.needsLights&&(cn.state.sunShadowMap.length>0&&he.setValue(W,"sunShadowMap",cn.state.sunShadowMap,Yt),cn.state.directionalShadowMap.length>0&&he.setValue(W,"directionalShadowMap",cn.state.directionalShadowMap,Yt),cn.state.spotShadowMap.length>0&&he.setValue(W,"spotShadowMap",cn.state.spotShadowMap,Yt),cn.state.pointShadowMap.length>0&&he.setValue(W,"pointShadowMap",cn.state.pointShadowMap,Yt)),rt.isSkinnedMesh){he.setOptional(W,rt,"bindMatrix"),he.setOptional(W,rt,"bindMatrixInverse");const Qe=rt.skeleton;Qe&&(Qe.boneTexture===null&&Qe.computeBoneTexture(),he.setValue(W,"boneTexture",Qe.boneTexture,Yt))}rt.isBatchedMesh&&(he.setOptional(W,rt,"batchingTexture"),he.setValue(W,"batchingTexture",rt._matricesTexture,Yt),he.setOptional(W,rt,"batchingIdTexture"),he.setValue(W,"batchingIdTexture",rt._indirectTexture,Yt),he.setOptional(W,rt,"batchingColorTexture"),rt._colorsTexture!==null&&he.setValue(W,"batchingColorTexture",rt._colorsTexture,Yt));const Pn=lt.morphAttributes;if((Pn.position!==void 0||Pn.normal!==void 0||Pn.color!==void 0)&&Et.update(rt,lt,tn),(xi||kt.receiveShadow!==rt.receiveShadow)&&(kt.receiveShadow=rt.receiveShadow,he.setValue(W,"receiveShadow",rt.receiveShadow)),(st.isMeshStandardMaterial||st.isMeshLambertMaterial||st.isMeshPhongMaterial)&&st.envMap===null&&q.environment!==null&&(Xe.envMapIntensity.value=q.environmentIntensity),Xe.dfgLUT!==void 0&&(Xe.dfgLUT.value=VE()),xi){if(he.setValue(W,"toneMappingExposure",D.toneMappingExposure),kt.needsLights&&_f(Xe,Vi),Tt&&st.fog===!0&&Dt.refreshFogUniforms(Xe,Tt),Dt.refreshMaterialUniforms(Xe,st,I,T,C.state.transmissionRenderTarget[_.id]),kt.needsLights&&kt.numLightProbeGrids>0){const Qe=v;let Ve=0;for(const $n of C.state.lightProbeGridArray)$n.texture!==null&&(Qe.textures[Ve]=$n.texture,Qe.min[Ve]=$n.boundingBox.min,Qe.max[Ve]=$n.boundingBox.max,Qe.resolution[Ve]=$n.resolution,Ve++);for(const $n in Qe)Qe[$n].length=Ve;Xe.probesSH.value=Qe.textures,Xe.probesMin.value=Qe.min,Xe.probesMax.value=Qe.max,Xe.probesResolution.value=Qe.resolution}Rr.upload(W,bl(kt),Xe,Yt)}if(st.isShaderMaterial&&st.uniformsNeedUpdate===!0&&(Rr.upload(W,bl(kt),Xe,Yt),st.uniformsNeedUpdate=!1),st.isSpriteMaterial&&he.setValue(W,"center",rt.center),he.setValue(W,"modelViewMatrix",rt.modelViewMatrix),he.setValue(W,"normalMatrix",rt.normalMatrix),he.setValue(W,"modelMatrix",rt.matrixWorld),st.uniformsGroups!==void 0){const Qe=st.uniformsGroups;for(let Ve=0,$n=Qe.length;Ve<$n;Ve++){const yl=Qe[Ve];Ft.update(yl,tn),Ft.bind(yl,tn)}}return tn}function _f(_,q){_.ambientLightColor.needsUpdate=q,_.lightProbe.needsUpdate=q,_.sunLights.needsUpdate=q,_.sunLightShadows.needsUpdate=q,_.directionalLights.needsUpdate=q,_.directionalLightShadows.needsUpdate=q,_.pointLights.needsUpdate=q,_.pointLightShadows.needsUpdate=q,_.spotLights.needsUpdate=q,_.spotLightShadows.needsUpdate=q,_.rectAreaLights.needsUpdate=q,_.hemisphereLights.needsUpdate=q}function Pf(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(_,q,lt){const st=Vt.get(_);st.__autoAllocateDepthBuffer=_.resolveDepthBuffer===!1,st.__autoAllocateDepthBuffer===!1&&(st.__useRenderToTexture=!1),Vt.get(_.texture).__webglTexture=q,Vt.get(_.depthTexture).__webglTexture=st.__autoAllocateDepthBuffer?void 0:lt,st.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(_,q){const lt=Vt.get(_);lt.__webglFramebuffer=q,lt.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(_,q=0,lt=0){N=_,L=q,H=lt;let st=null,rt=!1,Tt=!1;if(_){const Qt=Vt.get(_);if(Qt.__useDefaultFramebuffer!==void 0){Bt.bindFramebuffer(W.FRAMEBUFFER,Qt.__webglFramebuffer),Y.copy(_.viewport),nt.copy(_.scissor),ut=_.scissorTest,Bt.viewport(Y),Bt.scissor(nt),Bt.setScissorTest(ut),b=-1;return}else if(Qt.__webglFramebuffer===void 0)Yt.setupRenderTarget(_);else if(Qt.__hasExternalTextures)Yt.rebindTextures(_,Vt.get(_.texture).__webglTexture,Vt.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){const te=_.depthTexture;if(Qt.__boundDepthTexture!==te){if(te!==null&&Vt.has(te)&&(_.width!==te.image.width||_.height!==te.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Yt.setupDepthRenderbuffer(_)}}const Pt=_.texture;(Pt.isData3DTexture||Pt.isDataArrayTexture||Pt.isCompressedArrayTexture)&&(Tt=!0);const Ht=Vt.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(Ht[q])?st=Ht[q][lt]:st=Ht[q],rt=!0):_.samples>0&&Yt.useMultisampledRTT(_)===!1?st=Vt.get(_).__webglMultisampledFramebuffer:Array.isArray(Ht)?st=Ht[lt]:st=Ht,Y.copy(_.viewport),nt.copy(_.scissor),ut=_.scissorTest}else Y.copy($).multiplyScalar(I).floor(),nt.copy(z).multiplyScalar(I).floor(),ut=K;if(lt!==0&&(st=F),Bt.bindFramebuffer(W.FRAMEBUFFER,st)&&Bt.drawBuffers(_,st),Bt.viewport(Y),Bt.scissor(nt),Bt.setScissorTest(ut),rt){const Qt=Vt.get(_.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+q,Qt.__webglTexture,lt)}else if(Tt){const Qt=q;for(let Pt=0;Pt<_.textures.length;Pt++){const Ht=Vt.get(_.textures[Pt]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+Pt,Ht.__webglTexture,lt,Qt)}}else if(_!==null&&lt!==0){const Qt=Vt.get(_.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Qt.__webglTexture,lt)}b=-1};function Ql(_){const q=Vt.get(_);return(q.__readFormat!==_.format||q.__readType!==_.type)&&(q.__readFormat=_.format,q.__readType=_.type,q.__formatReadable=le.textureFormatReadable(_.format),q.__typeReadable=le.textureTypeReadable(_.type)),q}this.readRenderTargetPixels=function(_,q,lt,st,rt,Tt,Lt,Qt=0){if(!(_&&_.isWebGLRenderTarget)){ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=Vt.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&Lt!==void 0&&(Pt=Pt[Lt],Array.isArray(Pt)&&(Pt=Pt[0])),Pt){Bt.bindFramebuffer(W.FRAMEBUFFER,Pt);try{const Ht=_.textures[Qt],te=Ht.format,re=Ht.type;_.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Qt);const Nt=Ql(Ht);if(Nt.__formatReadable===!1){ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Nt.__typeReadable===!1){ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=_.width-st&&lt>=0&&lt<=_.height-rt&&W.readPixels(q,lt,st,rt,wt.convert(te),wt.convert(re),Tt)}finally{const Ht=N!==null?Vt.get(N).__webglFramebuffer:null;Bt.bindFramebuffer(W.FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(_,q,lt,st,rt,Tt,Lt,Qt=0){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=Vt.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&Lt!==void 0&&(Pt=Pt[Lt],Array.isArray(Pt)&&(Pt=Pt[0])),Pt)if(q>=0&&q<=_.width-st&&lt>=0&&lt<=_.height-rt){Bt.bindFramebuffer(W.FRAMEBUFFER,Pt);const Ht=_.textures[Qt],te=Ht.format,re=Ht.type;_.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Qt);const Nt=Ql(Ht);if(Nt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Nt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ae=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,ae),W.bufferData(W.PIXEL_PACK_BUFFER,Tt.byteLength,W.STREAM_READ),W.readPixels(q,lt,st,rt,wt.convert(te),wt.convert(re),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null);const Le=N!==null?Vt.get(N).__webglFramebuffer:null;Bt.bindFramebuffer(W.FRAMEBUFFER,Le);const Ce=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await Ed(W,Ce,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,ae),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,Tt),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(ae),W.deleteSync(Ce),Tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(_,q=null,lt=0){const st=Math.pow(2,-lt),rt=Math.floor(_.image.width*st),Tt=Math.floor(_.image.height*st),Lt=q!==null?q.x:0,Qt=q!==null?q.y:0;Yt.setTexture2D(_,0),W.copyTexSubImage2D(W.TEXTURE_2D,lt,0,0,Lt,Qt,rt,Tt),Bt.unbindTexture()},this.copyTextureToTexture=function(_,q,lt=null,st=null,rt=0,Tt=0){let Lt,Qt,Pt,Ht,te,re,Nt,ae,Le;const Ce=_.isCompressedTexture?_.mipmaps[Tt]:_.image;if(lt!==null)Lt=lt.max.x-lt.min.x,Qt=lt.max.y-lt.min.y,Pt=lt.isBox3?lt.max.z-lt.min.z:1,Ht=lt.min.x,te=lt.min.y,re=lt.isBox3?lt.min.z:0;else{const he=Math.pow(2,-rt);Lt=Math.floor(Ce.width*he),Qt=Math.floor(Ce.height*he),_.isDataArrayTexture?Pt=Ce.depth:_.isData3DTexture?Pt=Math.floor(Ce.depth*he):Pt=1,Ht=0,te=0,re=0}st!==null?(Nt=st.x,ae=st.y,Le=st.z):(Nt=0,ae=0,Le=0);const ve=wt.convert(q.format),$e=wt.convert(q.type);let kt;q.isData3DTexture?(Yt.setTexture3D(q,0),kt=W.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(Yt.setTexture2DArray(q,0),kt=W.TEXTURE_2D_ARRAY):(Yt.setTexture2D(q,0),kt=W.TEXTURE_2D),Bt.activeTexture(W.TEXTURE0),Bt.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,q.flipY),Bt.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),Bt.pixelStorei(W.UNPACK_ALIGNMENT,q.unpackAlignment);const cn=Bt.getParameter(W.UNPACK_ROW_LENGTH),fe=Bt.getParameter(W.UNPACK_IMAGE_HEIGHT),zi=Bt.getParameter(W.UNPACK_SKIP_PIXELS),tn=Bt.getParameter(W.UNPACK_SKIP_ROWS),Go=Bt.getParameter(W.UNPACK_SKIP_IMAGES);Bt.pixelStorei(W.UNPACK_ROW_LENGTH,Ce.width),Bt.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Ce.height),Bt.pixelStorei(W.UNPACK_SKIP_PIXELS,Ht),Bt.pixelStorei(W.UNPACK_SKIP_ROWS,te),Bt.pixelStorei(W.UNPACK_SKIP_IMAGES,re);const xi=_.isDataArrayTexture||_.isData3DTexture,Vi=q.isDataArrayTexture||q.isData3DTexture;if(_.isDepthTexture){const he=Vt.get(_),Xe=Vt.get(q),Pn=Vt.get(he.__renderTarget),Qe=Vt.get(Xe.__renderTarget);Bt.bindFramebuffer(W.READ_FRAMEBUFFER,Pn.__webglFramebuffer),Bt.bindFramebuffer(W.DRAW_FRAMEBUFFER,Qe.__webglFramebuffer);for(let Ve=0;Ve<Pt;Ve++)xi&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Vt.get(_).__webglTexture,rt,re+Ve),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Vt.get(q).__webglTexture,Tt,Le+Ve)),W.blitFramebuffer(Ht,te,Ht+Lt,te+Qt,Nt,ae,Nt+Lt,ae+Qt,W.DEPTH_BUFFER_BIT,W.NEAREST);Bt.bindFramebuffer(W.READ_FRAMEBUFFER,null),Bt.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(rt!==0||_.isRenderTargetTexture||Vt.has(_)){const he=Vt.get(_),Xe=Vt.get(q);Bt.bindFramebuffer(W.READ_FRAMEBUFFER,y),Bt.bindFramebuffer(W.DRAW_FRAMEBUFFER,U);for(let Pn=0;Pn<Pt;Pn++)xi?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,he.__webglTexture,rt,re+Pn):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,he.__webglTexture,rt),Vi?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Xe.__webglTexture,Tt,Le+Pn):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Xe.__webglTexture,Tt),rt!==0?W.blitFramebuffer(Ht,te,Ht+Lt,te+Qt,Nt,ae,Nt+Lt,ae+Qt,W.COLOR_BUFFER_BIT,W.NEAREST):Vi?W.copyTexSubImage3D(kt,Tt,Nt,ae,Le+Pn,Ht,te,Lt,Qt):W.copyTexSubImage2D(kt,Tt,Nt,ae,Ht,te,Lt,Qt);Bt.bindFramebuffer(W.READ_FRAMEBUFFER,null),Bt.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else Vi?_.isDataTexture||_.isData3DTexture?W.texSubImage3D(kt,Tt,Nt,ae,Le,Lt,Qt,Pt,ve,$e,Ce.data):q.isCompressedArrayTexture?W.compressedTexSubImage3D(kt,Tt,Nt,ae,Le,Lt,Qt,Pt,ve,Ce.data):W.texSubImage3D(kt,Tt,Nt,ae,Le,Lt,Qt,Pt,ve,$e,Ce):_.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,Tt,Nt,ae,Lt,Qt,ve,$e,Ce.data):_.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,Tt,Nt,ae,Ce.width,Ce.height,ve,Ce.data):W.texSubImage2D(W.TEXTURE_2D,Tt,Nt,ae,Lt,Qt,ve,$e,Ce);Bt.pixelStorei(W.UNPACK_ROW_LENGTH,cn),Bt.pixelStorei(W.UNPACK_IMAGE_HEIGHT,fe),Bt.pixelStorei(W.UNPACK_SKIP_PIXELS,zi),Bt.pixelStorei(W.UNPACK_SKIP_ROWS,tn),Bt.pixelStorei(W.UNPACK_SKIP_IMAGES,Go),Tt===0&&q.generateMipmaps===!0&&q.mipmapsAutoUpdate===!0&&W.generateMipmap(kt),Bt.unbindTexture()},this.initRenderTarget=function(_){Vt.get(_).__webglFramebuffer===void 0&&Yt.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?Yt.setTextureCube(_,0):_.isData3DTexture?Yt.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?Yt.setTexture2DArray(_,0):Yt.setTexture2D(_,0),Bt.unbindTexture()},this.resetState=function(){L=0,H=0,N=null,Bt.reset(),Ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=ce._getUnpackColorSpace()}}function $i(i,t,e=!1){return i.userData.petal=e,i.userData.thinness=t,i}function YE(i,t){return`
  #if defined(USE_SHADOWMAP) && defined(SHADOWMAP_TYPE_PCF) && NUM_DIR_LIGHT_SHADOWS > 0
    if(studio){
      // Test just beyond the leaf's own shell, in the same 36 m light frustum
      // as the contact filter. Overlapping leaves still block the sun.
      vec3 samplePos=vDirectionalShadowCoord[0].xyz/vDirectionalShadowCoord[0].w;
      float membrane=clamp(${i},0.,1.);
      samplePos.z-=mix(.145,.046,membrane)/36.;
      vec2 texel=1.65/vec2(textureSize(directionalShadowMap[0],0));
      float sunlight=.25*(
        texture(directionalShadowMap[0],samplePos+vec3(texel,0.))+
        texture(directionalShadowMap[0],samplePos-vec3(texel,0.))+
        texture(directionalShadowMap[0],samplePos+vec3(texel.x,-texel.y,0.))+
        texture(directionalShadowMap[0],samplePos+vec3(-texel.x,texel.y,0.)));
      vec3 L=directionalLights[0].direction;
      vec3 V=normalize(vViewPosition);
      float grazing=1.-clamp(dot(normal,V),0.,1.);
      float nl=dot(normal,L);
      float forward=pow(max(0.,dot(-L,V)),3.);
      float back=smoothstep(-.24,.84,-nl);
      vec3 pigment=sqrt(max(vec3(0.),diffuseColor.rgb));
      // Retain a little of each plant's painted rim. In shade the baked
      // diffuse light carries most of the color, even on paper-thin petals.
      vec3 litSurface=totalDiffuse+totalSpecular+totalEmissiveRadiance;
      outgoingLight=mix(litSurface,outgoingLight,.19+.26*sunlight);
      float edge=grazing*grazing;
      float wrap=smoothstep(-.68,.5,nl);
      float scatter=back*(.18+.59*membrane)*(.78+.68*forward);
      vec3 tint=${t?"vec3(1.,.83,.57)":"mix(vec3(1.,.91,.81),vec3(1.,1.,.37),smoothstep(.0,.27,pigment.g-pigment.r))"};
      // Fine nap on leaves, a narrower silky reflection on flower petals.
      float nap=${t?"edge*edge*.19":"edge*.24"};
      vec3 sheen=mix(pigment,vec3(1.,.96,.72),.38)*nap*wrap;
      vec3 transmitted=pigment*tint*(scatter+membrane*(.095+.27*edge));
      outgoingLight+=sunlight*(transmitted+sheen);
    }
  #endif
  #include <opaque_fragment>`}const WE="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CWlL0+QgluTyaplxCWm65KEh6+T+and0CWnV9gIdneOxbXd092srCWIcEOSmbZlx92tGGycbmOSQbe9r92u1LFcZL+VxbZxj92sLPQEXwuVHbdZY92vfSzMUQOYWbd9L92vWWAERqObdbAs992ucY4QN/uaebLUs92vva9QJMudbbEYb92uZcQsGg+cWbCsJ92t3dEQC3ObQa9X292t3dJf+PuWKa7rk92uZcRn7w+NHa0vT92vva973K+IJa/XC92ucY/j0f+DQaiG092vWWHXyuN6eaiqn92vfS2Lw4dx1amSc92sLPcruJNtVahGU92u1LLTtudk/ameO92tGGyjtydg0aomL92srCSjtaNg0aomL92vV9rTtldg/ameO92u65MruPtlVahGU92tL02LwStp1amSc92v1wnXypNueaiqn92shtPj0LN3QaiG092sqp973sd4Ja/XC92tknBn7/t9Ha0vT92sRlJf++uCKa7rk92tnjkQCSeHQa9X292uJiwsG8eEWbCsJ92uJi9QJ7uJbbEYb92tnjoQNOOOebLUs92sRlAERLePdbAs992tknDMU7eIWbd9L92sqpwEXreJHbdZY92shtFcZmOJxbZxj92v1wicbseKQbe9r92tL02Ic7eKmbZlx92u65AIdPeOxbXd092vV9kYYP+L7b3d0hG4rCcMXn+Lyb5lxhG5GG8IWCePgb+9rhG61LEcVeePFb5xjhG4LPV0T5OOib9ZYhG7fSxARSuR3b99LhG7WWHAOr+RHbws9hG6cY5ILDOUSb7UshG7va4gIQOXZbkYbhG6ZcWkFfOWebisJhG53dEoC7+RibtX2hG53dEH/nOMnbrrkhG6ZcV/8VuLvbUvThG7va7X57OC6bfXChG6cY1H3eN+JbSG0hG7WWED1AN5fbSqnhG7fS4vzh9w8bWSchG4LPTzyJNshbRGUhG61LFjx/NkObWeOhG5GG+XwNdkFbYmLhG4rCeXw4tgFbYmLhG7V9ljxBtkObWeOhG665DzyldkhbRGUhG5L04vzfdo8bWSchG71wkD1pttfbSqnhG4htFH36dyJbSG0hG4qp7X5GN66bfXChG5knF/8E9/vbUvThG4RlEH/2N8nbrrkhG5njkoCH+BibtX2hG6Ji2kFrOCebisJhG6Ji4gIfOHZbkYbhG5njpILyOESb7UshG4RlHAO2+FHbws9hG5knBARu+F3b99LhG4qp10TiuGib9ZYhG4htEcVb+HFb5xjhG71wsIWe+Hgb+9rhG5L08MXqeHyb5lxhG665EYY7eH7b3d0hG7V9o8TNOHacXd0rXArCSkTfeHTcZlxrXBGG2ASzOHEce9rrXC1LDgRHOKucZxjrXALPbkPbeKScdZYrXDfS+wNxOJwcd9LrXDWWN0LIuNJcQs9rXCcY5wJc+MecbUsrXDvazkHl+PwcEYbrXCZccQEuuPBcCsJrXB3dE8CSeORcNX2rXB3dOr/SOJhcLrkrXCZcaT9SeEzcEvTrXDva4r7IeAIcPXCrXCcY6j5697hbyG0rXDWWAj4ut2/byqnrXDfS7D2lNyjb2ScrXALPaj1gtuNbxGUrXC1LPb0ntp+b2eOrXBGG5v0BNp3b4mLrXArCZv0w9l3b4mLrXDV9vb04dl+b2eOrXC65Kj1VtqNbxGUrXBL07D2E9ujb2ScrXD1wgj4/9u/byqnrXAhtKj59dzhbyG0rXAqp4r71N0IcPXCrXBknKT9kN4zcEvTrXARlOr/L99hcLrkrXBnjk8Cc9+RcNX2rXCJi8QE5N/BcCsJrXCJizkHf+DwcEYbrXBnjpwJueAecbUsrXARlN0L1eBJcQs9rXBknOwNzuBwcd9LrXAqp7kPseCScdZYrXAhtDgRnOCucZxjrXD1wmASoODEce9rrXBL0ykTwODTcZlxrXC65I8T9ODacXd0rXDV9v8OdeBNc3d0bHIrCbUOqOBHc5lxbHJGGyIO3uA8c+9rbHK1LEkNF+Esc5xjbHILPTEMU+EXc9ZYbHLfS98KmuH9ct9LbHLWWF0J5uHgcgs9bHKcY7YHIuLAcrUsbHLva/QFNOKdckYbbHKZcSUEROJ6cisJbHJ3dFYC8OFWctX2bHJ3dJMAOuEycrrkbHKZceb+heAQckvTbHLva1r9qd/vcfXCbHKcY/f7vd7ScSG0bHLWWMT61d25cSqnbHLfS8f5+tyjcWScbHILPQX5M9yTcRGUbHK1LIL4jtuIcWeObHJGGz/4H9uCcYmLbHIrCT/48dqCcYmLbHLV9oL4CduIcWeObHK65AX5YtuTcRGUbHJL08f579ujcWScbHL1wsT6m9y5cSqnbHIhtPf7SN3ScSG0bHIqp1r95N3vcfXCbHJknOb+bt4QckvTbHIRlJMA694ycrrkbHJnjlYCJ99WctX2bHKJiyUEet96cisJbHKJi/QF5d+dckYbbHJnjrYHCuDAcrUsbHIRlF0JIeDgcgs9bHJknN8KJeD9ct9LbHIqpzEMGeAXc9ZYbHIhtEkNDOAsc5xjbHL1wiIODeA8c+9rbHJL07UOI+BHc5lxbHK65P8OR+BNc3d0bHLV9roK9t9TdHd0v3MrCYkKFuBQdJlxv3NGGykKOOBIdO9rv3O1LJsJXeA9dJxjv3MLPeMIh+AvdNZYv3PfSwUIueAedN9Lv3PWWAcH7eAKdAs9v3OcY/EFEuH1c7Usv3Pva8kEGeHec0Ybv3OZcZcDHuHGcysJv3N3dGYC5+Cuc9X2v3N3dDwBc+CWc7rkv3OZcSEAAOB/c0vTv3Pvaxv/cd9pc/XCv3OcYzD+0t5WcyG0v3PWWGb9Nd5Fcyqnv3PfS7/8ot03c2Scv3MLPT/8H90scxGUv3O1LOn7s9wkc2eOv3NGG737a9wgc4mLv3MrCb37Ttwgc4mLv3PV9un7X9wkc2eOv3O65D/8m9wscxGUv3NL07/8+dw3c2Scv3P1wmb9Z91Fcyqnv3MhtDD+1t1WcyG0v3Mqpxv/Ot5pc/XCv3NknCEAl95/c0vTv3MRlDwB796Wc7rkv3NnjmYCG9+uc9X2v3OJi5cDU9/GcysJv3OJi8kEld/ec0Ybv3NnjvEFqd/1c7Usv3MRlAcHt98KdAs9v3NknAUIvd8edN9Lv3Mqp+MIut8vdNZYv3MhtJsJtN89dJxjv3P1wikKtd9IdO9rv3NL04kKwt9QdJlxv3O65LoK2d9TdHd0v3PV9vIGrd/vdHd0onQrCdgGvd/tdJlxonRGG6QGz9/pdO9ronS1LFkG49/jdJxjonQLPfcF+t/cdNZYonTfS4AFFuDSdN9LonTWWPkEM+DIdAs9onScY2QEReC8dLUsonTva8YDRuCwdEYbonSZcSMDSOCjdCsJonR3dH8CKuCWdNX2onR3dOAB7d+JdLrkonSZcUgBsd99dEvTonTva7wAZt9xdPXConScYz8AEN9mdCG0onTWWNL/u95ddCqnonTfS3n/a95WdGSconQLPTX/Jd5QdBGUonS1LAb/7N1MdGeOonRGG+/+xt1KdImLonQrCe/+t91KdImLonTV9gb/wN1MdGeOonS65DX/4d1QdBGUonRL03n/E95WdGSconT1wtL/Td5ddCqnonQhtD8Ah95mdCG0onQqp7wAvN5xdPXConRknEgB7959dEvTonQRlOABIN+JdLrkonRnjn8COd+WdNX2onSJiyMDV9+jdCsJonSJi8YDed+wdEYbonRnjmQEgt+8dLUsonQRlPkEid/IdAs9onRknIAFjN/SdN9LonQqp/cFjN/cdNZYonQhtFkGit/jdJxjonT1wqQGi9/pdO9ronRL09gGkt/tdJlxonS65PIGnt/vdHd0onTV9nEEkd8ndaVNCnUcBmYEmN8mdbtLCnUvElEEn98kdfVHCnXOHTIEqN8idWhCCnWyKAkEst8fdTk7CnWVMtgDvd8bdZUyCnU5O6ADyd8WdbIoCnVoQmMD0N8Rdc4dCnX1RyED0N8MdS8SCnW7S90C0N8HdRwGCnWlTZoCxN8BdeT5CnWlTVcCq9/8dNHtCnW7SxkCk9/3dDLiCnX1R94BdN/ydE7XCnVoQqoBUN/udGvNCnU5O30BLd/qdMfECnWVMlgBC9/ndJi9CnWyKDwB7t7kdAu4CnXOHSkB197jdEW0CnUvEh8Bx97idFuyCnUcBh8Bwd7idFuyCnXk+SkBxd7jdEW0CnXR7TwB0t7kdAu4CnUy4lgB597ndJi9CnVO130B/97qdMfECnVrzaoBFt/udGvNCnXHxN4BLd/ydE7XCnWYvRkCQt/3dDLiCnULuFcCV9/8dNHtCnVFtJoCYt8BdeT5CnVbst0Cbt8HdRwGCnVbsiEDfN8MdS8SCnVFtGMDf98Rdc4dCnULuKADgt8WdbIoCnWYvdgDg98bdZUyCnXHxAkEhN8fdTk7CnVrzTIEg98idWhCCnVO11EEhN8kdfVHCnUy4mYEht8mdbtLCnXR7XEEi98ndaVNCnXk+QAAewWSEAAAkhB6BQIA9wqSEAIAkhB7BQEAegWSEAEAkhD3CgAAfAWTEAAAkxB7BQMAfQWTEAMAkxB8BQIAewWTEAIAkxB9BQAAfgWUEAAAlBB8BQQA+AqUEAQAlBB+BQMAfAWUEAMAlBD4CgAAfwWVEAAAlRB+BQUAgAWVEAUAlRB/BQQAfgWVEAQAlRCABQAAgQWWEAAAlhB/BQYA+QqWEAYAlhCBBQUAfwWWEAUAlhD5CgAAggWXEAAAlxCBBQcAgwWXEAcAlxCCBQYAgQWXEAYAlxCDBQAAhAWYEAAAmBCCBQgA+gqYEAgAmBCEBQcAggWYEAcAmBD6CgAAhQWZEAAAmRCEBQkAhgWZEAkAmRCFBQgAhAWZEAgAmRCGBQAAhwWaEAAAmhCFBQoA+wqaEAoAmhCHBQkAhQWaEAkAmhD7CgAAiAWbEAAAmxCHBQsAiQWbEAsAmxCIBQoAhwWbEAoAmxCJBQAAigWcEAAAnBCIBQwA/AqcEAwAnBCKBQsAiAWcEAsAnBD8CgAAiwWdEAAAnRCKBQ0AjAWdEA0AnRCLBQwAigWdEAwAnRCMBQAAjQWeEAAAnhCLBQ4A/QqeEA4AnhCNBQ0AiwWeEA0AnhD9CgAAjgWfEAAAnxCNBQ8AjwWfEA8AnxCOBQ4AjQWfEA4AnxCPBQAAkAWgEAAAoBCOBRAA/gqgEBAAoBCQBQ8AjgWgEA8AoBD+CgAAkQWhEAAAoRCQBREAkgWhEBEAoRCRBRAAkAWhEBAAoRCSBQAAkwWiEAAAohCRBRIA/wqiEBIAohCTBREAkQWiEBEAohD/CgAAlAWjEAAAoxCTBRMAlQWjEBMAoxCUBRIAkwWjEBIAoxCVBQAAlgWkEAAApBCUBRQAAAukEBQApBCWBRMAlAWkEBMApBAACwAAlwWlEAAApRCWBRUAmAWlEBUApRCXBRQAlgWlEBQApRCYBQAAmQWmEAAAphCXBRYAAQumEBYAphCZBRUAlwWmEBUAphABCwAAmgWZBZoFpxCZBRcAmwWnEBcApxCaBRYAmQWbBZkFpxCbBQAAnAWoEAAAqBCaBRgAAguoEBgAqBCcBRcAmgWoEBcAqBACCwAAnQWpEAAAqRCcBRkAngWpEBkAqRCdBRgAnAWpEBgAqRCeBQAAnwWqEAAAqhCdBRoAAwuqEBoAqhCfBRkAnQWqEBkAqhADCwAAoAWrEAAAqxCfBRsAoQWrEBsAqxCgBRoAnwWrEBoAqxChBQAAogWsEAAArBCgBRwABAusEBwArBCiBRsAoAWsEBsArBAECwAAowWtEAAArRCiBR0ApAWtEB0ArRCjBRwAogWtEBwArRCkBQAApQWuEAAArhCjBR4ABQuuEB4ArhClBR0AowWuEB0ArhAFCwAApgWvEAAArxClBR8ApwWvEB8ArxCmBR4ApQWvEB4ArxCnBQAAqAWwEAAAsBCmBSAABguwECAAsBCoBR8ApgWwEB8AsBAGCwAAqQWxEAAAsRCoBSEAqgWxECEAsRCpBSAAqAWxECAAsRCqBQAAqwWyEAAAshCpBSIABwuyECIAshCrBSEAqQWyECEAshAHCwAArAWzEAAAsxCrBSMArQWzECMAsxCsBSIAqwWzECIAsxCtBQAArgW0EAAAtBCsBSQACAu0ECQAtBCuBSMArAW0ECMAtBAICwAArwW1EAAAtRCuBSUAsAW1ECUAtRCvBSQArgW1ECQAtRCwBQAAsQW2EAAAthCvBSYACQu2ECYAthCxBSUArwW2ECUAthAJCwAAsgW3EAAAtxCxBScAswW3ECcAtxCyBSYAsQW3ECYAtxCzBQAAtAW4EAAAuBCyBSgACgu4ECgAuBC0BScAsgW4ECcAuBAKCwAAegW5EAAAuRC0BQEACwu5EAEAuRB6BSgAtAW5ECgAuRALCwEA9wq6EAEAuhAMC/cKAgC1BfcKtQW6ELoQtQUqALoQKgANCwwLuhANCwwLDQspAAIAfQW7EAIAuxC1BX0FAwAOC30FDgu7ELsQDgsrALsQKwC2BbUFuxC2BbUFtgUqAAMA+Aq8EAMAvBAOC/gKBAC3BfgKtwW8ELwQtwUsALwQLAAPCw4LvBAPCw4LDwsrAAQAgAW9EAQAvRC3BYAFBQAQC4AFEAu9EL0QEAstAL0QLQC4BbcFvRC4BbcFuAUsAAUA+Qq+EAUAvhAQC/kKBgC5BfkKuQW+EL4QuQUuAL4QLgARCxALvhARCxALEQstAAYAgwW/EAYAvxC5BYMFBwASC4MFEgu/EL8QEgsvAL8QLwC6BbkFvxC6BbkFugUuAAcA+grAEAcAwBASC/oKCAC7BfoKuwXAEMAQuwUwAMAQMAATCxILwBATCxILEwsvAAgAhgXBEAgAwRC7BYYFCQAUC4YFFAvBEMEQFAsxAMEQMQC8BbsFwRC8BbsFvAUwAAkA+wrCEAkAwhAUC/sKCgC9BfsKvQXCEMIQvQUyAMIQMgAVCxQLwhAVCxQLFQsxAAoAiQXDEAoAwxC9BYkFCwAWC4kFFgvDEMMQFgszAMMQMwC+Bb0FwxC+Bb0FvgUyAAsA/ArEEAsAxBAWC/wKDAC/BfwKvwXEEMQQvwU0AMQQNAAXCxYLxBAXCxYLFwszAAwAjAXFEAwAxRC/BYwFDQAYC4wFGAvFEMUQGAs1AMUQNQDABb8FxRDABb8FwAU0AA0A/QrGEA0AxhAYC/0KDgDBBf0KwQXGEMYQwQU2AMYQNgAZCxgLxhAZCxgLGQs1AA4AjwXHEA4AxxDBBY8FDwAaC48FGgvHEMcQGgs3AMcQNwDCBcEFxxDCBcEFwgU2AA8A/grIEA8AyBAaC/4KEADDBf4KwwXIEMgQwwU4AMgQOAAbCxoLyBAbCxoLGws3ABAAkgXJEBAAyRDDBZIFEQAcC5IFHAvJEMkQHAs5AMkQOQDEBcMFyRDEBcMFxAU4ABEA/wrKEBEAyhAcC/8KEgDFBf8KxQXKEMoQxQU6AMoQOgAdCxwLyhAdCxwLHQs5ABIAlQXLEBIAyxDFBZUFEwAeC5UFHgvLEMsQHgs7AMsQOwDGBcUFyxDGBcUFxgU6ABMAAAvMEBMAzBAeCwALFADHBQALxwXMEMwQxwU8AMwQPAAfCx4LzBAfCx4LHws7ABQAmAXNEBQAzRDHBZgFFQAgC5gFIAvNEM0QIAs9AM0QPQDIBccFzRDIBccFyAU8ABUAAQvOEBUAzhAgCwELFgDJBQELyQXOEM4QyQU+AM4QPgAhCyALzhAhCyALIQs9ABYAmwXPEBYAzxDJBZsFFwAiC5sFIgvPEM8QIgs/AM8QPwDKBckFzxDKBckFygU+ABcAAgvQEBcA0BAiCwILGADLBQILywXQENAQywVAANAQQAAjCyIL0BAjCyILIws/ABgAngXREBgA0RDLBZ4FGQAkC54FJAvRENEQJAtBANEQQQDMBcsF0RDMBcsFzAVAABkAAwvSEBkA0hAkCwMLGgDNBQMLzQXSENIQzQVCANIQQgAlCyQL0hAlCyQLJQtBABoAoQXTEBoA0xDNBaEFGwAmC6EFJgvTENMQJgtDANMQQwDOBc0F0xDOBc0FzgVCABsABAvUEBsA1BAmCwQLHADPBQQLzwXUENQQzwVEANQQRAAnCyYL1BAnCyYLJwtDABwApAXVEBwA1RDPBaQFHQAoC6QFKAvVENUQKAtFANUQRQDQBc8F1RDQBc8F0AVEAB0ABQvWEB0A1hAoCwULHgDRBQUL0QXWENYQ0QVGANYQRgApCygL1hApCygLKQtFAB4ApwXXEB4A1xDRBacFHwAqC6cFKgvXENcQKgtHANcQRwDSBdEF1xDSBdEF0gVGAB8ABgvYEB8A2BAqCwYLIADTBQYL0wXYENgQ0wVIANgQSAArCyoL2BArCyoLKwtHACAAqgXZECAA2RDTBaoFIQAsC6oFLAvZENkQLAtJANkQSQDUBdMF2RDUBdMF1AVIACEABwvaECEA2hAsCwcLIgDVBQcL1QXaENoQ1QVKANoQSgAtCywL2hAtCywLLQtJACIArQXbECIA2xDVBa0FIwAuC60FLgvbENsQLgtLANsQSwDWBdUF2xDWBdUF1gVKACMACAvcECMA3BAuCwgLJADXBQgL1wXcENwQ1wVMANwQTAAvCy4L3BAvCy4LLwtLACQAsAXdECQA3RDXBbAFJQAwC7AFMAvdEN0QMAtNAN0QTQDYBdcF3RDYBdcF2AVMACUACQveECUA3hAwCwkLJgDZBQkL2QXeEN4Q2QVOAN4QTgAxCzAL3hAxCzALMQtNACYAswXfECYA3xDZBbMFJwAyC7MFMgvfEN8QMgtPAN8QTwDaBdkF3xDaBdkF2gVOACcACgvgECcA4BAyCwoLKADbBQoL2wXgEOAQ2wVQAOAQUAAzCzIL4BAzCzILMwtPACgACwvhECgA4RDbBQsLAQAMCwsLDAvhEOEQDAspAOEQKQA0C9sF4RA0C9sFNAtQACkADQviECkA4hA1Cw0LKgDcBQ0L3AXiEOIQ3AVSAOIQUgA2CzUL4hA2CzULNgtRACoAtgXjECoA4xDcBbYFKwA3C7YFNwvjEOMQNwtTAOMQUwDdBdwF4xDdBdwF3QVSACsADwvkECsA5BA3Cw8LLADeBQ8L3gXkEOQQ3gVUAOQQVAA4CzcL5BA4CzcLOAtTACwAuAXlECwA5RDeBbgFLQA5C7gFOQvlEOUQOQtVAOUQVQDfBd4F5RDfBd4F3wVUAC0AEQvmEC0A5hA5CxELLgDgBREL4AXmEOYQ4AVWAOYQVgA6CzkL5hA6CzkLOgtVAC4AugXnEC4A5xDgBboFLwA7C7oFOwvnEOcQOwtXAOcQVwDhBeAF5xDhBeAF4QVWAC8AEwvoEC8A6BA7CxMLMADiBRML4gXoEOgQ4gVYAOgQWAA8CzsL6BA8CzsLPAtXADAAvAXpEDAA6RDiBbwFMQA9C7wFPQvpEOkQPQtZAOkQWQDjBeIF6RDjBeIF4wVYADEAFQvqEDEA6hA9CxULMgDkBRUL5AXqEOoQ5AVaAOoQWgA+Cz0L6hA+Cz0LPgtZADIAvgXrEDIA6xDkBb4FMwA/C74FPwvrEOsQPwtbAOsQWwDlBeQF6xDlBeQF5QVaADMAFwvsEDMA7BA/CxcLNADmBRcL5gXsEOwQ5gVcAOwQXABACz8L7BBACz8LQAtbADQAwAXtEDQA7RDmBcAFNQBBC8AFQQvtEO0QQQtdAO0QXQDnBeYF7RDnBeYF5wVcADUAGQvuEDUA7hBBCxkLNgDoBRkL6AXuEO4Q6AVeAO4QXgBCC0EL7hBCC0ELQgtdADYAwgXvEDYA7xDoBcIFNwBDC8IFQwvvEO8QQwtfAO8QXwDpBegF7xDpBegF6QVeADcAGwvwEDcA8BBDCxsLOADqBRsL6gXwEPAQ6gVgAPAQYABEC0ML8BBEC0MLRAtfADgAxAXxEDgA8RDqBcQFOQBFC8QFRQvxEPEQRQthAPEQYQDrBeoF8RDrBeoF6wVgADkAHQvyEDkA8hBFCx0LOgDsBR0L7AXyEPIQ7AViAPIQYgBGC0UL8hBGC0ULRgthADoAxgXzEDoA8xDsBcYFOwBHC8YFRwvzEPMQRwtjAPMQYwDtBewF8xDtBewF7QViADsAHwv0EDsA9BBHCx8LPADuBR8L7gX0EPQQ7gVkAPQQZABIC0cL9BBIC0cLSAtjADwAyAX1EDwA9RDuBcgFPQBJC8gFSQv1EPUQSQtlAPUQZQDvBe4F9RDvBe4F7wVkAD0AIQv2ED0A9hBJCyELPgDwBSEL8AX2EPYQ8AVmAPYQZgBKC0kL9hBKC0kLSgtlAD4AygX3ED4A9xDwBcoFPwBLC8oFSwv3EPcQSwtnAPcQZwDxBfAF9xDxBfAF8QVmAD8AIwv4ED8A+BBLCyMLQADyBSML8gX4EPgQ8gVoAPgQaABMC0sL+BBMC0sLTAtnAEAAzAX5EEAA+RDyBcwFQQBNC8wFTQv5EPkQTQtpAPkQaQDzBfIF+RDzBfIF8wVoAEEAJQv6EEEA+hBNCyULQgD0BSUL9AX6EPoQ9AVqAPoQagBOC00L+hBOC00LTgtpAEIAzgX7EEIA+xD0Bc4FQwBPC84FTwv7EPsQTwtrAPsQawD1BfQF+xD1BfQF9QVqAEMAJwv8EEMA/BBPCycLRAD2BScL9gX8EPwQ9gVsAPwQbABQC08L/BBQC08LUAtrAEQA0AX9EEQA/RD2BdAFRQBRC9AFUQv9EP0QUQttAP0QbQD3BfYF/RD3BfYF9wVsAEUAKQv+EEUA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kwAcBhsGIxEcBhsGHAaSAGsAUAskEWsAJBF4C1ALbAAdBlALHQYkESQRHQaUACQRlAB5C3gLJBF5C3gLeQuTAGwA9wUlEWwAJREdBvcFbQB6C/cFegslESUReguVACURlQAeBh0GJREeBh0GHgaUAG0AUgsmEW0AJhF6C1ILbgAfBlILHwYmESYRHwaWACYRlgB7C3oLJhF7C3oLewuVAG4A+QUnEW4AJxEfBvkFbwB8C/kFfAsnEScRfAuXACcRlwAgBh8GJxEgBh8GIAaWAG8AVAsoEW8AKBF8C1QLcAAhBlQLIQYoESgRIQaYACgRmAB9C3wLKBF9C3wLfQuXAHAA+wUpEXAAKREhBvsFcQB+C/sFfgspESkRfguZACkRmQAiBiEGKREiBiEGIgaYAHEAVgsqEXEAKhF+C1YLcgAjBlYLIwYqESoRIwaaACoRmgB/C34LKhF/C34LfwuZAHIA/QUrEXIAKxEjBv0FcwCAC/0FgAsrESsRgAubACsRmwAkBiMGKxEkBiMGJAaaAHMAWAssEXMALBGAC1gLdAAlBlgLJQYsESwRJQacACwRnACBC4ALLBGBC4ALgQubAHQA/wUtEXQALRElBv8FdQCCC/8FggstES0RggudAC0RnQAmBiUGLREmBiUGJgacAHUAWgsuEXUALhGCC1oLdgAnBloLJwYuES4RJwaeAC4RngCDC4ILLhGDC4ILgwudAHYAAQYvEXYALxEnBgEGdwCECwEGhAsvES8RhAufAC8RnwAoBicGLxEoBicGKAaeAHcAXAswEXcAMBGEC1wLeAApBlwLKQYwETARKQagADARoACFC4QLMBGFC4QLhQufAHgAXQsxEXgAMREpBl0LUQBeC10LXgsxETERXgt5ADEReQCGCykGMRGGCykGhgugAHkAXwsyEXkAMhGHC18LegAqBl8LKgYyETIRKgaiADIRogCIC4cLMhGIC4cLiAuhAHoABAYzEXoAMxEqBgQGewCJCwQGiQszETMRiQujADMRowArBioGMxErBioGKwaiAHsAYQs0EXsANBGJC2ELfAAsBmELLAY0ETQRLAakADQRpACKC4kLNBGKC4kLigujAHwABgY1EXwANREsBgYGfQCLCwYGiws1ETURiwulADURpQAtBiwGNREtBiwGLQakAH0AYws2EX0ANhGLC2MLfgAuBmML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";let In;function al(){if(In)return In;const i=512,t=1024,e=new Uint8Array(i*t*4);let n=58351;const s=()=>((n=Math.imul(1664525,n)+1013904223|0)>>>0)/4294967296,o=Float32Array.from({length:256*256},()=>s()-.5);function r(a,c){const l=Math.floor(a),h=Math.floor(c),f=a-l,u=c-h,d=f*f*(3-2*f),p=u*u*(3-2*u),E=(g,A)=>o[(g&255)+256*(A&255)];return(1-p)*((1-d)*E(l,h)+d*E(l+1,h))+p*((1-d)*E(l,h+1)+d*E(l+1,h+1))}for(let a=0;a<i*t;a++){const c=a%i/i,l=Math.floor(a/i)/t;let h=c+.049*r(6*c,4*l)+.009*r(24*c,12*l),f=0;for(const[p,E]of XE){const g=c-p,A=(l-E)*1.28,M=g*g+A*A;M>.014||(h+=g*2.8*Math.exp(-M*720),f+=.21*Math.exp(-M*13e3)+.07*Math.cos(Math.sqrt(M)*445)*Math.exp(-M*1550))}const u=.92+.12*r(21*h,l*2)+.115*r(80*h,l*6)+.105*r(185*h,l*13)+.06*(s()-.5)-f,d=a*4;e[d]=Math.min(255,255*u),e[d+1]=Math.min(255,255*(1.15*u-.14)),e[d+2]=Math.min(255,255*(1.26*u-.24)),e[d+3]=255}return In=new as(e,i,t),In.wrapS=In.wrapT=Pr,In.generateMipmaps=!0,In.minFilter=kn,In.magFilter=Fe,In.anisotropy=4,In.needsUpdate=!0,In}const XE=[[.18,.22],[.63,.76],[.84,.32],[.38,.57]],Pc=new O(.87,1.06,.14).normalize(),zh=new O(.996,.6745,-.09).normalize(),mn=Pc.clone();function hf(i){const n=new Float32Array(131072),s=new O,o=new It(.51,.64,.81),r=new It(.24,.42,.8),a=new It(.29,.155,.084),c=new It(.15,.21,.067),l=new It,h=new It(1,.87,.63);for(let u=0;u<128;u++){const d=((u+.5)/128-.5)*Math.PI;for(let p=0;p<256;p++){const E=((p+.5)/256-.5)*2*Math.PI;s.set(Math.cos(E)*Math.cos(d),Math.sin(d),Math.sin(E)*Math.cos(d)),s.y>0?l.copy(o).lerp(r,s.y):l.copy(a).lerp(c,.5+.5*Math.cos(3*E));const g=Math.max(0,s.dot(i));l.add(h.setRGB(1,.87,.63).multiplyScalar(4.2*g**19+32*g**310)),l.add(h.setRGB(1,.87,.63).multiplyScalar(.51*Math.max(0,s.z*.84-s.y*.54)**5)),n.set([l.r,l.g,l.b,1],4*(u*256+p))}}const f=new as(n,256,128,Gn,Tn);return f.mapping=Cr,f.needsUpdate=!0,f}function KE(i,t){i.environment=hf(t),i.environmentIntensity=.61;const e=new qu("#ffeddf",.94);return e.position.set(-3,2,4),i.add(e),e}const Vh=new Map;function wi(i){const t=Vh.get(i);if(t)return t;const e=256;let n=731;const s=()=>(n=1664525*n+1013904223>>>0,n/4294967296),o=new Float32Array(e*e);for(let h=4;h<=e;h*=2){const f=Float32Array.from({length:h*h},()=>s()-.5),u=(d,p)=>f[p%h*h+d%h];for(let d=0;d<o.length;d++){const p=d%e*h/e,E=Math.floor(d/e)*h/e,g=Math.floor(p),A=Math.floor(E),M=u(g,A)*(1-p+g)+u(g+1,A)*(p-g),S=u(g,A+1)*(1-p+g)+u(g+1,A+1)*(p-g);o[d]+=(M*(1-E+A)+S*(E-A))*Math.pow(16/h,.72)}}const r=new Uint8Array(e*e*4),a=(h,f)=>o[(f+e)%e*e+(h+e)%e],c=new O;for(let h=0;h<e*e;h++){const f=h%e,u=Math.floor(h/e),d=f*Math.PI/128,p=u*Math.PI/128,E=a(f,u)*.24;let g=a(f+1,u)-a(f-1,u),A=a(f,u+1)-a(f,u-1);i==="cloth"&&(g+=.36*Math.sin(39*d+Math.cos(39*p)),A+=.36*Math.sin(39*p+Math.cos(39*d))),i==="wood"&&(g+=.23*Math.sin(37*d+E*6+Math.sin(3*p)),A*=.22),i==="hair"&&(g+=.55*Math.sin(22*d+3*Math.sin(2*p)+E),A*=.48),c.set(-g,-A,1).normalize(),r.set([127.5*(c.x+1),127.5*(c.y+1),127.5*(c.z+1),255],4*h)}const l=new as(r,e,e);return l.wrapS=l.wrapT=es,l.generateMipmaps=!0,l.minFilter=rd,l.magFilter=Fe,l.anisotropy=4,l.needsUpdate=!0,Vh.set(i,l),l}function yo(i,t){const e=t==="bark",n=wi("wood"),s=new Lo({color:i,side:Te,metalness:0,ior:1.5,roughness:e?.58:.43,envMapIntensity:e?1.18:1.35,clearcoat:e?.14:.33,clearcoatRoughness:e?.48:.34,normalMap:n,normalScale:new pt(e?.39:.22,.18),clearcoatNormalMap:n,clearcoatNormalScale:new pt(.095,.05)});return s.userData.satin=!e,s.userData.studioHeight=e?".014*fibres.g+.012*ring":".006*fibres.g+.004*ring",s.customProgramCacheKey=()=>"cove-wood-"+t,s.onBeforeCompile=o=>{const r=e?"vec3(uv,0.)":"position";o.vertexShader=`varying vec3 fibrePoint;
`+o.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      fibrePoint=${r};`),o.uniforms.timberMap={value:al()};const a=e?`
      vec2 cut=vec2(q.x*2.,q.y*.93+.04*sin(q.x*6.283185));`:`
      float radius=length(q.xy-vec2(0.,.96));
      float growth=mix(q.y+.19*q.z,radius+.26*q.z,smoothstep(1.21,1.38,radius));
      vec2 cut=vec2(growth*.86,q.x*.38+.19*q.z);`;o.fragmentShader=`uniform sampler2D timberMap; varying vec3 fibrePoint;
`+o.fragmentShader.replace("#include <color_fragment>",`
        #include <color_fragment>
        vec3 q=fibrePoint;
        ${a}
        vec3 fibres=texture2D(timberMap,cut).rgb;
        float ring=texture2D(timberMap,cut*vec2(.38,.63)+.32).g;
        diffuseColor.rgb*=fibres*1.095*(.29+.78*ring);
      `).replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        roughnessFactor+=.51*(.91-fibres.g);
        if(studio){
          float pore=clamp(.915-fibres.g,-.08,.19);
          roughnessFactor+=.045+.73*pore;
          diffuseColor.rgb*=1.-vec3(.42,.64,.8)*pore;
        }
      `)},s}function jE(i){const t=document.createElement("canvas");t.width=t.height=i;const e=t.getContext("2d");e.scale(i,i),e.fillStyle="#808080",e.fillRect(0,0,1,1),e.lineCap="round";function n(o,r,a){for(const[c,l]of[[2.5,"#656565"],[1.52,"#484848"],[1,a]])e.lineWidth=r*c,e.strokeStyle=l,e.stroke(o)}for(const o of[-1,1]){const r=a=>.5+o*a;for(let a=0;a<6;a++){const c=.066+.135*a+(o>0?.027:0),l=.44-.055*Math.cos(a*1.73)-.11*(a/5)**4,h=new Path2D;h.moveTo(.5,c),h.bezierCurveTo(r(.13),c+.085,r(l*.74),c+.049,r(l),c+.167);const f=new Path2D;f.moveTo(r(.158),c+.064),f.bezierCurveTo(r(.22),c+.145,r(.29),c+.17,r(l*.91),c+.188),n(f,.0027,"#999999"),n(h,.0076-55e-5*a,"#bcbcbc")}}const s=new Path2D;return s.moveTo(.5,0),s.lineTo(.5,1),n(s,.016,"#efefef"),e.getImageData(0,0,i,i).data}function qE(){const t=jE(768),e=new Uint8Array(768*768*4),n=e.slice(),s=e.slice(),o=new Float32Array(768*768);let r=581;const a=()=>((r=Math.imul(1664525,r)+1013904223|0)>>>0)/4294967296-.5,c=Gt.smoothstep;for(let u=0;u<768*768;u++){const d=2*(u%768)/767-1,p=Math.floor(u/768)/767,E=Math.abs(d),g=c(p+.155*E**3+.045*Math.sin(6*d+p*3),.665,1.045),A=c(E,.84,1),M=(t[4*u]-128)/127,S=Math.sin(182*d+5*Math.sin(21*p+d*9))+Math.cos(310*d+17*p),v=a(),w=v*.045+.009*S+.018*Math.sin(40*p+8*d),C=.87+.11*c(p,0,.3)+.056*A+.54*M+w,m=[179+65*g,129+102*g,216-65*g];for(let x=0;x<3;x++)e[4*u+x]=Math.min(255,m[x]*C);e[4*u+3]=255,o[u]=M+.037*v+.013*S,s.set([0,165-43*M+22*v,0,255],u*4)}const l=new O;for(let u=0;u<768*768;u++){const d=u%768,p=o[d?u-1:u]-o[d<767?u+1:u],E=o[u>=768?u-768:u]-o[u<768*767?u+768:u];l.set(p,E,1.14).normalize(),n.set([127.5*(1+l.x),127.5*(1+l.y),127.5*(1+l.z),255],4*u)}function h(u){const d=new as(u,768,768);return d.generateMipmaps=!0,d.minFilter=kn,d.magFilter=Fe,d.anisotropy=4,d.needsUpdate=!0,d}const f=h(e);return f.colorSpace=Ye,{map:f,normalMap:h(n),roughnessMap:h(s)}}function ZE(){const i=new ee({...qE(),roughness:1,normalScale:new pt(.63,.63)});return i.onBeforeCompile=t=>{t.uniforms.leafSun={value:mn},t.vertexShader=`attribute float sectionDepth; varying float thickness;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 thickness=sectionDepth;`),t.fragmentShader=`uniform vec3 leafSun; varying float thickness;
`+t.fragmentShader.replace("#include <opaque_fragment>",`
      float thin=1.-smoothstep(.05,.95,thickness);
      float incidence=dot(normal,mat3(viewMatrix)*leafSun);
      float edge=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.);
      vec3 scatter=sqrt(max(diffuseColor.rgb,vec3(0.)))*vec3(1.,.93,.71);
      outgoingLight+=scatter*(.055+.19*edge+.12*thin+max(0.,-incidence)*(.19+.36*thin));
      #include <opaque_fragment>`)},$i(i,"thin")}function $E(){const i=Uint8Array.from(atob(WE),l=>l.charCodeAt(0)),[t,e]=new Uint16Array(i.buffer,0,2),n=new Int16Array(i.buffer,4,t*6),s=[],o=[],r=[];for(let l=0;l<t;l++){const h=l*6;s.push(n[h]/3e4,n[h+1]/3e4,n[h+2]/3e4),o.push(.5+n[h+3]/6e4,n[h+4]/3e4),r.push(Math.abs(n[h+5])/3e4)}const a=new xe;a.setAttribute("position",new zt(s,3)),a.setAttribute("uv",new zt(o,2)),a.setAttribute("sectionDepth",new zt(r,1)),a.setIndex(new rn(new Uint16Array(i.buffer,4+t*12,e*3),1)),a.computeVertexNormals();const c=new Zt(a,ZE());return c.name="Lavender leaf",c.position.set(-.27,5.39,.48),c.rotation.set(.146,.35,.123,"YXZ"),c.scale.set(2.58,2.95,3.07),c}function Ia(i,t,e){const o=[],r=[],a=[],c=[];for(let h=0;h<=64;h++){const f=.5-.5*Math.cos(Math.PI*h/64),u=Math.pow(4*f*(1-f),.58)*(1.06-.18*f);for(let d=0;d<56;d++){const p=2*Math.PI*d/56,E=Math.cos(p),g=Math.sin(p),A=.5*E*u,M=Math.exp(-E*E*300),S=5.5*(f-.18*Math.abs(E)**1.33)+.046*E,v=Math.exp(-55*(S-Math.round(S))**2)*(1-E*E),w=u*(.051*g-.122*E*E+.012*g*M+.006*g*v),C=i*Math.sin(Math.PI*f)-t*f*f+w+e*A*f;o.push(A+.032*Math.sin(f*6.28),C,f),r.push(.5+.5*E,f);const m=Math.abs(E)**12,x=.58+.48*Math.sqrt(f)+.12*m+.13*M+.07*v;if(a.push(x+.08*m,x,x-.09*m),h){const P=h*56+d,D=h*56+(d+1)%56;c.push(P-56,D-56,P,D-56,D,P)}}}const l=new xe;for(const[h,f]of Object.entries({position:o,uv:r,color:a}))l.setAttribute(h,new zt(f,h==="uv"?2:3));l.setIndex(c),l.computeVertexNormals();for(let h=0;h<56;h++)l.attributes.normal.setXYZ(h,0,0,-1),l.attributes.normal.setXYZ(3584+h,0,0,1);return l}function tw(){const i=new ee({roughness:.57,vertexColors:!0});return i.userData.studioHeight="detail*(.008*rib+.0035*vein-.002*groove-.003*crease)",i.onBeforeCompile=t=>{t.uniforms.crownSun={value:mn},t.vertexShader=`varying vec2 crownUV;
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
      `).replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        if(studio)roughnessFactor+=.09-.13*detail*(rib+.7*vein)-.08*sheen;
      `).replace("#include <opaque_fragment>",`
        vec3 n=normalize(normal);
        float incident=dot(n,mat3(viewMatrix)*crownSun);
        float rim=pow(1.-clamp(dot(n,normalize(vViewPosition)),0.,1.),2.);
        float transmit=max(0.,-incident)*(.22+.44*sheen+.18*t);
        vec3 tint=sqrt(max(diffuseColor.rgb,vec3(0.)));
        outgoingLight+=tint*vec3(1.,.93,.57)*(.22*rim+.13*sheen+transmit*.53);
        outgoingLight+=vec3(.15,.12,.06)*smoothstep(.0,.8,incident)*rim;
        #include <opaque_fragment>`)},$i(i,"(.21+.79*sheen+.23*t)*(1.-.52*rib)")}function ew(i){const t=tw(),n=[Ia(.195,.37,.14),Ia(.176,.28,-.17),Ia(.22,.16,.095)].map(a=>{const c=new an(a,t,24);return c.count=0,c.name="Treehouse canopy",i.add(c),c}),s=new Me,o=["#a9d672","#73b882","#53ad8c","#c9df75","#c59ade","#a881ce","#e5b4d5","#69b9a2"];function r(a,c,l,h,f,u,d,p,E,g){const A=n[a];s.position.set(c,l,h),s.rotation.set(p,f,E,"YXZ"),s.scale.set(d,u,u),s.updateMatrix(),A.setMatrixAt(A.count,s.matrix),A.setColorAt(A.count++,new It(o[g]))}for(const a of[-1,1]){const c=a*1.87,l=4.18+.055*a;for(let h=0;h<7;h++){const f=a*(.31+h*.76),u=2.28+.22*Math.sin(3.6*h+a);r(0,c,l,-.19,f,u,1.94+.16*Math.cos(h),h>=5?-.31:h===0?-.105:.02,.08*a*Math.cos(h),h===0?a<0?5:4:[1,0,2,3,1,7,2][h])}for(let h=0;h<5;h++)r(1,c,l+.36,-.39,a*(.55+h*1.12),2.36,2.06,h===4?-.19:-.04,.105*a,[7,0,3,1,2][h])}r(0,-.26,4.78,.08,-.48,2.87,2.41,-.054,-.11,4),i.add($E());for(let a=0;a<7;a++){const c=1.06+a*.69;r(1,0,4.71,-.24,c,3.05+.15*Math.cos(3*a),2.58,.015,.095*Math.sin(a),[1,0,7,3,0,1,2][a])}for(let a=0;a<8;a++){const c=.12+a*Math.PI/4;r(2,.09,5.02,-.48,c,2.6+.19*Math.cos(a*2),2.14,-.068,.08*Math.sin(c),[1,0,3,7,1,3,0,2][a])}}const so=new O;function Rn(i,t,e,n,s,o){const r=2*Math.PI*s/4,a=Math.max(o-2*s,0),c=Math.PI/4;so.copy(t),so[n]=0,so.normalize();const l=.5*r/(r+a),h=1-so.angleTo(i)/c;return Math.sign(so[e])===1?h*l:a/(r+a)+l+l*(1-h)}class qe extends fn{constructor(t=1,e=1,n=1,s=2,o=.1){const r=s*2+1;if(o=Math.min(t/2,e/2,n/2,o),super(1,1,1,r,r,r),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:o},r===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const c=new O,l=new O,h=new O(t,e,n).divideScalar(2).subScalar(o),f=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,p=f.length/6,E=new O,g=.5/r;for(let A=0,M=0;A<f.length;A+=3,M+=2)switch(c.fromArray(f,A),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),f[A+0]=h.x*Math.sign(c.x)+l.x*o,f[A+1]=h.y*Math.sign(c.y)+l.y*o,f[A+2]=h.z*Math.sign(c.z)+l.z*o,u[A+0]=l.x,u[A+1]=l.y,u[A+2]=l.z,Math.floor(A/p)){case 0:E.set(1,0,0),d[M+0]=Rn(E,l,"z","y",o,n),d[M+1]=1-Rn(E,l,"y","z",o,e);break;case 1:E.set(-1,0,0),d[M+0]=1-Rn(E,l,"z","y",o,n),d[M+1]=1-Rn(E,l,"y","z",o,e);break;case 2:E.set(0,1,0),d[M+0]=1-Rn(E,l,"x","z",o,t),d[M+1]=Rn(E,l,"z","x",o,n);break;case 3:E.set(0,-1,0),d[M+0]=1-Rn(E,l,"x","z",o,t),d[M+1]=1-Rn(E,l,"z","x",o,n);break;case 4:E.set(0,0,1),d[M+0]=1-Rn(E,l,"x","y",o,t),d[M+1]=1-Rn(E,l,"y","x",o,e);break;case 5:E.set(0,0,-1),d[M+0]=Rn(E,l,"x","y",o,t),d[M+1]=1-Rn(E,l,"y","x",o,e);break}}static fromJSON(t){return new qe(t.width,t.height,t.depth,t.segments,t.radius)}}function Ue(i){const t=yo(i,"timber");return t.map=al(),t.color.multiplyScalar(1.085),t.roughnessMap=t.map,t.roughness=.53,t.clearcoat=.22,t.userData.studioHeight=".006*texelRoughness.g",t.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <roughnessmap_fragment>",`
      #include <roughnessmap_fragment>
      if(studio){
        float pore=clamp(.915-texelRoughness.g,-.08,.19);
        roughnessFactor=.48+1.2*pore;
        diffuseColor.rgb*=1.-vec3(.54,.69,.86)*pore;
      }`)},t.customProgramCacheKey=()=>"treehouse-cedar",t}function uf(i,t){const{position:e,uv:n}=i.attributes,s=Math.abs(Math.sin(t*34.49))*.81,o=Math.abs(Math.sin(t*16.33))*.62,r=.89+.19*Math.sin(t*74.1);i.computeBoundingBox();const a=i.boundingBox.getSize(new O),c=a.y>Math.max(a.x,a.z);for(let l=0;l<e.count;l++){const h=e.getX(l),f=e.getY(l),u=e.getZ(l);let d=h+u*.53,p=f;i instanceof dn?(d=n.getY(l)*.29,p=n.getX(l)*a.length()):i instanceof Re&&c?d=n.getX(l)*a.x*Math.PI:c||(d=f+u*.69,p=h,a.z>a.x&&(d=f+.69*h,p=u)),n.setXY(l,s+d*r,o+p*.36)}}const Hs=.24;function nw(i,t,e){const{oak:n,maple:s,honey:o,dark:r,birch:a,light:c}=e,l=B=>new ee({color:B,roughness:.63,emissive:B,emissiveIntensity:.14}),h=Ue("#569a83"),f=l("#ffc053"),u=l("#27857c"),d=l("#bd5463"),p=l("#9682c1"),E=l("#487dac"),g=l("#fff0ce"),A=(B,R,F)=>new O(B,R,F),M=A(0,1,0);function S(B,R,F,y,U,L=0){i(B,R,A(F,y,U).applyAxisAngle(M,Hs).add(t),Hs+L)}function v(B,R,F,y,U,L,H,N=.012){S(B,new qe(U,L,H,2,N),R,F,y)}function w(B,R,F,y,U,L,H=U){S(B,new Re(H,U,L,32),R,F,y)}function C(B,R,F,y,U){S(B,new pe(U,16,10),R,F,y)}const m=.47,x=.94,P=new kr;P.moveTo(-.57,1.45),P.lineTo(-.57,x),P.absarc(0,x,m,Math.PI,0,!0),P.lineTo(.57,x),P.lineTo(.57,1.45),P.closePath(),S(n,new Qo(P,{depth:.115,bevelEnabled:!1}),0,0,.68);for(const[B,R,F,y]of[[r,.55,.79,.066],[s,.505,.845,.047],[a,.473,.86,.019]]){const U=new Ai(R,y,10,40,Math.PI);S(B,U,0,x,F);for(const L of[-1,1])w(B,L*R,x/2,F,y,x)}v(s,0,.012,.788,1.13,.036,.22);for(const B of[-1,1]){let R=function(L,H,N,b,V){const Y=A(-B*N,b,V).applyAxisAngle(M,F);S(L,H,Y.x+B*m,b,Y.z+.86,F)};const F=B<0?-2.43:2.91,y=new kr;y.moveTo(0,.035),y.lineTo(.46,.035),y.absarc(.46,x,.46,Math.PI/2,Math.PI,!1),y.closePath(),R(h,new Qo(y,{depth:.045,bevelSegments:3,bevelSize:.009,bevelThickness:.009}).rotateY(B===1?Math.PI:0),0,0,0);const U=B===1?-.06:-.014;R(s,new Ai(.139,.02,10,36),.24,.965,U),R(c,new Re(.127,.127,.012,36).rotateX(Math.PI/2),.24,.965,U);for(const L of[!0,!1])R(n,new fn(L?.255:.019,L?.019:.255,.025),.24,.965,U-.01);for(let L=1;L<4;L++)R(u,new fn(.009,.67,.009),L*.115,.412,U);for(const L of[.22,.72])R(f,new qe(.126,.032,.012,2,.006),.061,L,U-.014);R(f,new pe(.041,16,12),.387,.55,U-.034)}for(const[B,R,F]of[[u,.56,.006],[f,.52,.009],[u,.495,.012]])S(B,new Re(R,R,.006,48).scale(1,1,.81),0,F,.16);for(const B of[-1,1]){for(const R of[-.515,-.15])w(n,B*.475,.26,R,.031,.52,.052);v(n,B*.262,.455,-.33,.51,.125,.413),v(o,B*.262,.455,-.115,.48,.1,.027),C(f,B*.262,.455,-.09,.018)}v(s,0,.55,-.33,1.16,.075,.51,.032);for(const B of[-1,1]){for(const[R,F,y]of[[d,.603,.013],[g,.625,.031]])S(R,new qe(.176,y,.229,2,.006).rotateZ(B*.1),B*.088,F,-.246);for(let R=0;R<8;R++){const F=R===7?.078:.125-.006*(R%3),y=B*.088+(F-.125)/2;S(r,new fn(F,.001,.004).rotateZ(B*.1),y,.6415+(y-B*.088)*B*.1,-.326+R*.022)}}v(d,.025,.637,-.16,.014,.005,.14),w(u,-.403,.607,-.32,.084,.04),w(f,-.403,.726,-.32,.014,.21),w(c,-.403,.882,-.32,.128,.148,.071),w(f,-.403,.813,-.32,.132,.013),C(f,-.403,.966,-.32,.022);const D=[u,d,f,E,p];for(let B=0;B<3;B++)v(D[B+1],.362,.61+.043*B,-.315,.236,.041,.17);w(u,.38,.775,-.32,.048,.116,.055);for(let B=0;B<4;B++)S(D[B+1],new Re(.009,.009,.18,8).rotateZ((B-1.5)*.24),.35+B*.02,.852,-.32);for(const B of[.835,1.125]){v(o,0,B,-.638,1.04,.038,.164);for(let R=0;R<12;R++){const F=(R-5.5)*.077,y=.13+.084*(.5+.5*Math.sin(R*7.4+B*12));v(D[(R+(B>1?2:0))%5],F,B+.019+y/2,-.632,.069,y,.124,.006),v(a,F,B+.063,-.568,.057,.012,.006,.002)}}for(const B of[-.097,.097])for(const R of[-.085,.085])w(n,-.24+B,.16,.195+R,.023,.29,.033);w(s,-.24,.294,.195,.183,.036),S(p,new pe(1,24,14).scale(.193,.066,.191),-.24,.345,.195)}function sn(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),o={},r={},a=i[0].morphTargetsRelative,c=new xe;c.morphTargetsRelative=a;let l=0;for(let h=0;h<i.length;++h){const f=i[h];let u=0,d=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in f.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(f.attributes[p]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in f.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(f.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,h),l+=p}}if(e){let h=0;const f=[];for(let u=0;u<i.length;++u){const d=i[u].index;for(let p=0;p<d.count;++p)f.push(d.getX(p)+h);h+=i[u].attributes.position.count}c.setIndex(f)}for(const h in o){const f=Jh(o[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,f)}for(const h in r){const f=r[h][0].length;if(f!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let u=0;u<f;++u){const d=[];for(let E=0;E<r[h].length;++E)d.push(r[h][E][u]);const p=Jh(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(p)}}}return c}function Jh(i){let t,e,n,s=-1,o=0;for(let l=0;l<i.length;++l){const h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=h.count*e}const r=new t(o),a=new rn(r,e,n);let c=0;for(let l=0;l<i.length;++l){const h=i[l];if(h.isInterleavedBufferAttribute){const f=c/e;for(let u=0,d=h.count;u<d;u++)for(let p=0;p<e;p++){const E=h.getComponent(u,p);a.setComponent(u+f,p,E)}}else r.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}const{sin:Qr,cos:lo,PI:ri}=Math,cl=new O(3.1,.574,-6.81),ll=-.36,hi=2.08,yi=16,ff=1.16+.8*ri;cl.y+hi;const df=i=>i.applyAxisAngle(new O(0,1,0),ll).add(cl);function Uc(i,t=0){const e=ff*i/yi,n=Math.max(0,(e-1.16)/.8);return new O(Math.min(.34+e,1.5)+(.8+t)*Qr(n),hi*i/yi,1.13+(.8+t)*lo(n))}function Ki(i,t,e){const n=new O(i,t,e).applyAxisAngle(new O(0,1,0),Hs);return df(n.add(new O(-.23,hi,-.39)))}const iw=ll+Hs-Math.atan2(.24,.195+.246);function sw(){return[new O(-.24,0,2.14),new O(-.04,0,1.9),...Array.from({length:yi+1},(i,t)=>Uc(t)),new O(1.18,hi,.4),new O(.82,hi,.7),new O(.43,hi,.94),new O(.02,hi,1)].map(df)}function ow(i){const t=new je;t.position.copy(cl),t.rotation.y=ll,t.updateMatrix(),i.add(t);const e=Ue("#cc8650"),n=Ue("#ffcd88"),s=Ue("#eca967"),o=Ue("#844427"),r=Ue("#81ab68"),a=new ee({color:"#fff2ac",emissive:"#ffb658",emissiveIntensity:1.36}),c=new Map;let l=0;function h(w,C,m=new O,x=0){w instanceof Lo&&uf(C,++l);const P=C.index?C.toNonIndexed():C;P.rotateY(x).translate(m.x,m.y,m.z),c.has(w)||c.set(w,[]),c.get(w).push(P)}function f(w,C,m,x,P=m){h(w,new Re(P,m,x,32),C.clone().add(new O(0,x/2,0)))}function u(w,C,m){h(w,new dn(new Pe(C),C.length*3,m,m>=.035?24:10,!1))}function d(w,C,m){h(w,new pe(m,14,10),C)}for(let w=0;w<4;w++)h(w%2?n:s,new qe(.216,.13,1.18,4,.025),new O(.23-w*.216,-.065,1.8));for(let w=1;w<=yi;w++){const C=Uc(w-.5);C.y=hi*w/yi-.075;const m=Math.max(0,(ff*(w-.5)/yi-1.16)/.8),x=new qe(.256,.15,.88,3,.028),P=x.attributes.position;if(m>0)for(let D=0;D<P.count;D++)P.setX(D,P.getX(D)*(1+P.getZ(D)/.8));x.computeVertexNormals(),h(w%3===1?n:s,x,C,m),(w===3||w===8||w===13)&&f(e,new O(C.x,-.53,C.z),.125,C.y+.45,.085)}for(const w of[-1,1]){const C=Array.from({length:yi+1},(m,x)=>Uc(x,w*.38));u(o,C.map(m=>m.clone().add(new O(0,-.135,0))),.084),u(s,C.map(m=>m.clone().add(new O(0,.59,0))),.045),C.forEach((m,x)=>{x%2||(f(e,m.clone().add(new O(0,-.08,0)),.044,.67,.032),(!x||x===yi)&&d(n,m.clone().add(new O(0,.61,0)),.072))})}const p=(w,C,m)=>new O(w,hi+C,m);f(o,p(0,-.21,0),1.32,.11,1.5),f(s,p(0,-.12,0),1.52,.12),f(n,p(0,-.06,0),1.535,.04);const E=(w,C=0)=>p(1.448*Qr(w),C,1.448*lo(w)),g=Array.from({length:21},(w,C)=>E(1.05-C*.282,.59));u(n,g,.044);const A=Ue("#ffe0a7");for(let w=0;w<20;w++){const C=1.05-(w+.5)*.282;h(A,new Re(1.434,1.434,.41,8,1,!0,C-.14,.28),p(0,.211,0));const m=E(C,-.11);w%3===0&&u(e,[m,E(C,-.28).multiply(new O(.83,1,.83)),p(.32*Math.sin(C),-.67,.32*Math.cos(C))],.046)}g.forEach((w,C)=>{if(f(n,w.clone().add(new O(0,-.59,0)),.048,.59,.032),C%2===1)for(const m of[-1,1]){const x=new pe(1,14,10).scale(.078,.144,.036).rotateZ(m*.66),P=1.05-C*.282;h(r,x,E(P+m*.066,.23),P)}});const M=(w,C,m)=>p(-.23+m*Qr(w),C,-.39+m*lo(w)),S=.61,v=Ue("#bb7547");v.side=Te,h(v,new Re(.89,.89,1.46,60,1,!0,Hs+S,2*(ri-S)),M(0,.73,0));for(let w=0;w<38;w++){const C=w*2*ri/38;Math.cos(C-Hs)>lo(S-.02)||h(Math.sin(w*14.79)>.47?e:s,new qe(.153,1.5,.05,2,.012),M(C,.75,.92),C)}f(o,M(0,1.42,0),1.03,.12,1.12),f(e,M(0,1.54,0),1.16,.62,.23),nw(h,M(0,0,0),{oak:e,maple:n,honey:s,dark:o,birch:A,light:a});for(const w of[-.84,1.72,-1.72,ri]){const C=w===ri,m=w===-.84?.84:1,x=C?.29-.29/m:.29,P=(D,B,R)=>M(w,.29+(B-.29)*m,R).add(new O(D*lo(w),0,-D*Qr(w)));for(const[D,B,R]of[[o,.95,.335],[n,.981,.299],[C?r:a,1,.25]])h(D,new fn(2*R*m,(.99-x)*m,.049),P(0,(.99+x)/2,B),w),h(D,new Re(R*m,R*m,.049,24,1,!1,ri/2,ri).rotateX(ri/2),P(0,.99,B),w);h(n,new qe(.74,.063,.18,2,.02),P(0,x,1),w),C?(d(s,P(.18,.49,1.055),.045),h(a,new Re(.139,.139,.04,30).rotateX(ri/2),P(0,.93,1.044),w)):(h(e,new fn(.044,.95*m,.042),P(0,.765,1.035),w),h(e,new fn(.52*m,.044,.042),P(0,.82,1.035),w))}for(const[w,C]of c)t.add(new Zt(sn(C),w)),C.forEach(m=>m.dispose());return t}const To=Math.PI,ai=2*To;function me(i){const t=new Pe(i.map(([l,h,f])=>new O(l,h,f))),e=(i.length-1)*8,n=22,s=t.computeFrenetFrames(e,!1),o=new We(1,1,n,e),{position:r,uv:a}=o.attributes,c=[];for(let l=0;l<=e;l++){const h=l/e,f=t.getUtoTmapping(h,0)*(i.length-1),u=Math.min(Math.floor(f),i.length-2),d=Gt.lerp(i[u][3],i[u+1][3],f-u),p=t.getPointAt(h);for(let E=0;E<=n;E++){const g=-ai*E/n,A=Math.sin(5*g+5*h+Math.sin(h*7)),M=d*(1+.094*A+.032*Math.sin(9*g-4*h)),S=p.clone().addScaledVector(s.normals[l],Math.cos(g)*M).addScaledVector(s.binormals[l],Math.sin(g)*M);r.setXYZ(l*(n+1)+E,S.x,S.y,S.z),a.setXY(l*(n+1)+E,E/n,h*t.getLength());const v=(.78+.22*A)*(.77+.23*Gt.smoothstep(S.y,0,.35));c.push(v,v*.96,v*.89)}}return o.setAttribute("color",new zt(c,3)),o.computeVertexNormals(),o}function Oa(i,t){const e=new We(1,1,24,32),{position:n,uv:s}=e.attributes,o=[];for(let r=0;r<n.count;r++){const a=s.getX(r)*2-1,c=1-s.getY(r),l=Math.sin(To*c)**.61*(1.08-.23*c),h=.5*a*l,f=Math.exp(-a*a*190),u=Math.cos(37*(c-.16*Math.abs(a)**.78)),d=.26*Math.sin(To*c)-i*c*c+l*(.025*f+.012*u-.147*a*a)+t*c*h;n.setXYZ(r,h+.052*Math.sin(c*ai),d,c);const p=Math.abs(a)**14,E=.65+.39*c+.14*p+.24*f+.07*u;o.push(E+.17*p,E,E-.095*p)}return e.setAttribute("color",new zt(o,3)),e.computeVertexNormals(),e}function rw(){const i=document.createElement("canvas");i.width=384,i.height=512;const t=i.getContext("2d");t.fillStyle="#faf9ee",t.fillRect(0,0,384,512),t.lineCap="round";for(const n of[!0,!1]){t.strokeStyle=n?"#918676":"#fffed5";for(let s=0;s<7;s++)for(const o of[-1,1]){const r=30+s*62+(o===1?0:9)+(n?3:0);t.lineWidth=n?5:4,t.beginPath(),t.moveTo(192,r),t.bezierCurveTo(192+o*57,r+38,192+o*115,r+28,192+o*178,r+85),t.stroke()}t.lineWidth=n?11:8,t.beginPath(),t.moveTo(n?195:192,0),t.lineTo(n?195:192,510),t.stroke()}const e=new Vs(i);return e.colorSpace=Ye,e.anisotropy=4,e}function aw(i,t){const e=yo("#bd814e","bark");e.vertexColors=!0;const n=new ee({color:"#87a948",roughness:.66}),s=rw(),o=new ee({map:s,vertexColors:!0,roughness:.44,side:Te,bumpMap:s,bumpScale:.013});$i(o,"smoothstep(.08,.5,abs(vMapUv.x-.5))"),o.onBeforeCompile=w=>{w.uniforms.sunDirection={value:mn},w.fragmentShader=`uniform vec3 sunDirection;
`+w.fragmentShader.replace("#include <opaque_fragment>",`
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
      #include <opaque_fragment>`)};const a=[Oa(.43,.18),Oa(.22,-.25),Oa(.06,.12)].map(w=>new an(w,o,256));for(const w of a)w.count=0,i.add(w);const c=new Me;function l(w,C,m,x,P,D,B,R,F,y){const U=a[y];w.scale.x>3&&m>1.29&&(B*=1.37,R*=1.36),c.position.set(C,m,x),c.rotation.set(D,P,0,"YXZ"),c.scale.set(R,B,B),c.updateMatrix(),U.setMatrixAt(U.count,new oe().multiplyMatrices(w.matrix,c.matrix)),U.setColorAt(U.count++,new It(F))}const h=new ee({color:10179876,metalness:.32,roughness:.42}),f=new ee({color:16755235,emissive:16749589,emissiveIntensity:1.22,vertexColors:!0}),u=[[0,-.096],[.014,-.078],[.042,-.044],[.059,-.002],[.056,.023],[.04,.044],[.015,.056],[0,.059]],d=new Fo(u.map(([w,C])=>new pt(w,C)),36),p=[];for(let w=0;w<d.attributes.position.count;w++){const C=d.attributes.position.getY(w);p.push(1,.55+.45*Math.cos(C*24),.32)}d.setAttribute("color",new zt(p,3));const E=Array.from({length:6},(w,C)=>{const m=C*ai/6,x=new Pe(u.map(([P,D])=>new O(P*Math.sin(m),D,P*Math.cos(m))));return new dn(x,16,.0036,5,!1)}),g=sn([...E,new Re(.007,.007,.16,8).translate(0,.14,0),new Re(.011,.038,.025,12).translate(0,.058,0),new pe(.009,10,6).translate(0,-.095,0)]);function A(w,C){const m=new je;m.name="seed-lantern",m.add(new Zt(d,f),new Zt(g,h)),m.position.set(C*.6,(C>0?.99:.81)-.21,.085),w.add(m)}function M(w,C,m,x,P){const D=new je;D.position.set(w,t(w,C)-.035,C),D.rotation.y=x,D.scale.set(m,m*(w>0?1.12:1.05),m),D.updateMatrix(),i.add(D);const B=[me([[0,-.13,0,.255],[-.09,.23,.02,.164],[.052,.56,0,.139],[.025,.87,-.04,.106],[-.09,1.12,0,.087],[.04,1.42,0,.031]]),me([[.018,.46,.015,.11],[-.24,.69,.062,.091],[-.44,.94,.04,.062],[-.37,1.14,.015,.049],[-.12,1.31,0,.027]]),me([[.01,.62,0,.117],[.28,.84,.04,.093],[.46,.93,.09,.071],[.56,1.12,.08,.046],[.31,1.26,.03,.022]]),me([[-.068,.16,.055,.077],[-.16,.38,.1,.057],[-.019,.62,.132,.041],[.09,.72,.122,.042],[.255,.82,.091,.012]])];for(const U of[-1,1]){const L=U>0?.99:.81,H=[[U*.36,L+.04,.05,.052],[U*.6,L,.085,.044]];for(let N=0;N<=16;N++){const b=N*.46,V=.238-.013*N;H.push([U*(.66+V*Math.sin(b)),L+.214-V*Math.cos(b),.085+.027*Math.sin(b),.043-.00175*N])}B.push(me(H)),m>1.6&&(C<-5||U*w<0)&&A(D,U);for(let N=0;N<5;N++){const[b,V,Y]=H[N+3];l(D,b,V,Y,U*(1.1+N*.25),-.04-N*.25,.225,.122,N%2?"#cee37b":"#99c970",2)}}for(let U=0;U<6;U++){const L=U*2.4,H=Math.sin(L),N=Math.cos(L);B.push(me([[0,.27,0,.096],[H*.19,.088,N*.19,.075],[H*.32,.032,N*.32,.043],[H*.46,-.075,N*.46,.014]]))}D.add(new Zt(sn(B),e)),B.forEach(U=>U.dispose());const R=[[-.22,.01,.15,.017],[-.155,.24,.164,.016],[-.033,.5,.156,.015],[.15,.692,.137,.011],[.31,.845,.107,.005]];D.add(new Zt(me(R),n));const F=new Pe(R.map(([U,L,H])=>new O(U,L,H)));for(let U=0;U<15;U++){const L=F.getPointAt(.07+U*.061);l(D,L.x,L.y,L.z,U%2?1.42:-1.1,-.74,.082+U%3*.014,.054,U%2?"#a3ca61":"#c1dc72",2)}const y=["#a5ce75","#80c4a0","#dbdf87","#a6d88d","#84cbb5"];for(let U=0;U<10;U++){const L=ai*U/10+.23;l(D,0,1.32,0,L,.035*Math.cos(U),.76+.108*Math.sin(U*4.2),.62,y[U%5],0)}for(let U=0;U<8;U++){const L=ai*U/8-.11;l(D,0,1.4,0,L,-.19+.085*Math.cos(U),.68+.104*Math.sin(U*2),.54,y[(U+3)%5],1)}for(let U=0;U<5;U++)l(D,0,1.44,0,ai*U/5,-.49,.48,.43,U%2?"#cfe48a":"#acdca4",2)}function S(){const w=new je;w.position.set(-7.56,t(-7.56,-.85)-.05,-.85),w.rotation.y=.57,w.updateMatrix(),i.add(w);const C=[me([[0,-.25,0,.52],[-.15,.5,.05,.37],[.04,1.21,-.03,.31],[-.15,1.94,-.07,.275],[.08,2.65,-.15,.236],[.54,3.18,-.32,.2],[1.14,3.55,-.35,.17],[1.46,4.15,-.39,.117],[1.35,4.62,-.4,.04]]),me([[-.03,.24,.21,.185],[.13,.8,.13,.154],[-.09,1.45,.217,.127],[-.21,1.99,.109,.096],[.16,2.69,.023,.082],[.5,3.06,-.21,.035]]),me([[-.14,1.88,-.08,.214],[-.62,2.5,-.26,.186],[-.61,3.14,-.26,.145],[-.04,3.73,-.32,.113],[.08,4.18,-.15,.043]]),me([[.12,2.64,-.19,.19],[.32,3.31,-.09,.156],[.23,3.7,.04,.128],[.69,4.23,-.09,.08],[1.08,4.46,-.33,.028]]),me([[.91,3.43,-.42,.14],[1.58,3.61,-.78,.12],[2.22,3.81,-.83,.104],[2.71,4.19,-.86,.078],[2.6,4.42,-.8,.028]])];for(let B=0;B<5;B++){const R=1.48*B,F=Math.sin(R),y=Math.cos(R);C.push(me([[0,.59,0,.18],[F*.29,.23,y*.29,.16],[F*.53,.05,y*.53,.113],[F*.86,-.22,y*.86,.022]]))}const m=[[-.49,2.51,-.24,.128],[-.93,2.84,-.15,.108]];for(let B=0;B<22;B++){const R=B*.39,F=.48-.02*B;m.push([-1.13-F*Math.sin(R),3.29-F*Math.cos(R),-.13+.08*Math.sin(R),.093-.0036*B])}C.push(me(m)),w.add(new Zt(sn(C),e)),C.forEach(B=>B.dispose());const x=[[-.24,.02,.33,.039],[.06,.49,.36,.031],[.22,.98,.18,.028],[-.16,1.57,.29,.024],[-.31,2.07,.18,.018],[-.56,2.49,-.06,.008]];w.add(new Zt(me(x),n));const P=new Pe(x.map(([B,R,F])=>new O(B,R,F)));for(let B=0;B<13;B++){const R=P.getPointAt(.06+B*.074);l(w,R.x,R.y,R.z,B%2?1.13:-1.03,-.68,.23,.14,B%2?"#b4d965":"#96c55f",2)}const D=["#bda6d7","#94c987","#bfdb84","#94cdb1","#e4c2dd"];for(const[B,R,F,y]of[[.03,4.1,-.22,1.37],[1.28,4.46,-.41,1.86],[2.51,4.31,-.82,1.24]]){for(let U=0;U<9;U++){const L=ai*U/9+B*.41,H=y*(1+.1*Math.sin(U*4.3));l(w,B,R,F,L,.028*Math.cos(U),H,H*.77,D[U%5],0)}for(let U=0;U<7;U++)l(w,B,R+.07,F,ai*U/7+.38,-.23,y*.81,y*.64,D[(U+2)%5],1)}}S(),M(6.26,1.84,1.38,-.84);function v(){const w=ow(i),C=[me([[.2,-.73,-.42,.67],[.03,.45,-.25,.44],[-.23,1.27,-.37,.29],[.15,1.66,-.46,.33],[.15,1.95,-.46,.33]]),me([[-.17,3.55,-.39,.32],[-.22,4.57,-.38,.27]]),me([[-1.34,-.65,.32,.58],[-1.46,.31,.47,.39],[-1.76,1.23,.35,.32],[-1.48,2.14,.4,.24],[-1.55,2.92,.2,.21],[-.97,3.67,.16,.16],[-.65,4.47,.03,.08]]),me([[-1.58,.45,.55,.22],[-1.39,1.07,.63,.18],[-1.67,1.73,.44,.14],[-1.56,2.46,.27,.11],[-1.93,3.26,.22,.074],[-1.68,4.15,.04,.025]]),me([[-.1,.29,-.07,.29],[-.53,.97,.11,.245],[-1.27,1.57,.22,.21],[-1.52,2.11,.36,.15]]),me([[.73,-.86,-.69,.58],[1.12,.39,-.56,.38],[1.43,1.08,-.58,.28],[1.29,1.86,-.72,.27],[1.56,2.69,-.78,.235],[1.26,3.37,-.45,.19],[.57,3.99,-.17,.14],[.51,4.58,-.03,.08]]),me([[.25,.15,-.2,.26],[.69,.99,-.23,.213],[1.31,1.61,-.55,.18],[1.53,2.6,-.69,.074]])];for(const R of[-1,1]){const F=R===1?-.66:.28;C.push(me([[1.45*R,2.47,F,.18],[1.8*R,3.04,F,.155],[2.27*R,3.28,.19,.13],[2.58*R,3.52,.43,.089],[2.35*R,3.94,.52,.028]]),me([[1.55*R,2.96,F,.143],[1.92*R,3.58,F-.19,.116],[1.79*R,4.3,F-.37,.047]]));for(let y=0;y<5;y++){const U=R<0?-1.39:1.1,L=y*1.28;C.push(me([[U,.48,F,.21],[U+.4*Math.sin(L),.03,F+.37*Math.cos(L),.18],[U+.78*Math.sin(L),-.27,F+.72*Math.cos(L),.12],[U+Math.sin(L),-.74,F+Math.cos(L),.03]]))}C.push(me([[1.49*R,2.63,F,.17],[1.35*R,3.21,.39,.142],[.92*R,3.74,.75,.115],[1.05*R,4.19,.67,.087],[1.57*R,4.62,.21,.039]]),me([[1.82*R,3.1,F,.124],[2.02*R,3.58,.04,.093],[2.46*R,3.88,-.13,.061],[2.8*R,4.16,-.24,.023]]))}C.push(me([[-1.51,2.08,.51,.19],[-1.25,2.87,.84,.17],[-.77,3.35,.93,.138],[-.35,3.89,1.01,.105],[.22,4.2,1.19,.068],[.66,4.46,1.38,.026]])),w.add(new Zt(sn(C),e)),C.forEach(R=>R.dispose());const m=[[[-1.28,-.02,.9,.052],[-1.43,.54,.77,.039],[-1.76,1.1,.72,.034],[-1.65,1.66,.67,.027],[-1.48,2.13,.69,.024],[-1.31,2.64,.97,.011]],[[1.09,.01,-.12,.052],[1.39,.64,-.28,.042],[1.54,1.19,-.31,.036],[1.33,1.8,-.42,.03],[1.55,2.54,-.5,.027],[1.37,3.17,.49,.009]]],x=yo("#c1a060","timber");for(const R of m){w.add(new Zt(me(R),x));const F=new Pe(R.map(([y,U,L])=>new O(y,U,L)));for(let y=0;y<15;y++){const U=F.getPointAt(.07+.062*y);l(w,U.x,U.y,U.z,y%2?1.29:-1.2,-.72,.245,.13,y%2?"#b8c963":"#9db954",2)}}const P=new ee({roughness:.95,vertexColors:!0}),D=[];for(let R=0;R<32;R++){const F=R<18?-1:1,y=R*2.4,U=.24+.135*Math.cos(R*8.9),L=F*(1.35+.69*Math.sin(y)),H=(F<0?.79:-.17)+.46*Math.cos(y),N=new pe(1,24,16),b=N.attributes.position,V=[];for(let Y=0;Y<b.count;Y++){const nt=b.getY(Y),ut=.97+.037*Math.sin(Y*731+R*23),Z=new It(R%3?"#9ebc40":"#7ea142").multiplyScalar((.62+.34*nt)*ut**6);V.push(Z.r,Z.g,Z.b),b.setXYZ(Y,L+b.getX(Y)*U*1.25*ut,t(w.position.x+Math.cos(w.rotation.y)*L+Math.sin(w.rotation.y)*H,w.position.z-Math.sin(w.rotation.y)*L+Math.cos(w.rotation.y)*H)-w.position.y+.045+nt*U*ut,H+b.getZ(Y)*U*ut)}N.setAttribute("color",new zt(V,3)),D.push(N)}w.add(new Zt(sn(D),P)),D.forEach(R=>R.dispose());const B=new ee({color:16749356,emissive:16739602,emissiveIntensity:.59,vertexColors:!0});B.onBeforeCompile=R=>{R.fragmentShader=R.fragmentShader.replace("#include <opaque_fragment>",`
        float core=pow(abs(dot(normal,normalize(vViewPosition))),3.);
        outgoingLight+=vec3(2.9,1.65,.53)*core;
        #include <opaque_fragment>`)};for(const[R,F,y,U]of[[-2.35,2.82,.27,3.39],[2.35,2.62,.27,3.39],[-.19,3.54,1.1,4.09]]){const L=new je;L.name="seed-lantern",L.scale.setScalar(3.14),L.add(new Zt(d,B),new Zt(g,h)),L.position.set(R,F,y),w.add(L),L.scale.y=(U-F)/.22}ew(w)}v(),M(-5.21,-5.43,1.04,-.1)}function cw(){const i=[];for(let t=0;t<5;t++){const e=new We(1,1,18,22),{position:n,uv:s}=e.attributes,o=[];for(let r=0;r<n.count;r++){const a=s.getX(r)*2-1,c=1-s.getY(r),l=ai*t/5+a*(.68+.087*Math.sin(To*c)),h=.09+.65*c**.63+.23*c**4+.164*(1-a*a)*Math.sin(c*To)-.045*Math.pow(Math.abs(a),6),f=.5-c+.23*a*a*c**3-.042*(1-a*a)*c;n.setXYZ(r,Math.sin(l)*h,f,Math.cos(l)*h);const u=.81+.19*(1-a*a);o.push(u,(.52+.47*c)*u,.1+.6*c)}e.setAttribute("color",new zt(o,3)),e.computeVertexNormals(),i.push(e)}return sn(i)}const jn=.57,Hr=-6.32,zr=-1.94;function ss(i,t){const e=(i-Hr)*Math.cos(jn)-(t-zr)*Math.sin(jn),n=(i-Hr)*Math.sin(jn)+(t-zr)*Math.cos(jn);return Math.abs(e)<1.72&&n>-2.12&&n<.53}function lw(i){const t=new je;t.position.set(Hr,.46,zr),t.rotation.y=jn,i.add(t);const e=Math.PI,n=O,s=new Map;function o(T,I=!1,J=.055){const ot=I?yo(T,"timber"):new ee({color:T,roughness:.68,side:Te});return ot.emissive.set(T),ot.emissiveIntensity=J,s.set(ot,[]),ot}const r=o("#d38b51",!0),a=o("#ffe1b6",!0),c=o("#f9b973",!0),l=o("#955333",!0);o("#633523",!0);const h=o("#ffbb46"),f=o("#d86061",!0),u=o("#f28a74",!0),d=o("#ffb47b"),p=o("#89b844"),E=o("#b6d465"),g=o("#ffebbb"),A=o("#a279a7"),M=o("#d4a9bd"),S=o("#418d99"),v=["#e48c4c","#6da9a0","#e15949","#473f63","#ecbf70","#7c9360","#b96452","#768bb1"].map(T=>o(T,!1,.14));function w(T,I){s.get(I).push(T.index?T.toNonIndexed():T),T.index&&T.dispose()}function C(T,I,J,ot,$,z,K,G=.016,tt=0){w(new qe(I,J,ot,1,G).rotateZ(tt).translate($,z,K),T)}function m(T,I,J,ot,$,z,K,G=0){const tt=Math.max($,K)>.2;w(new pe(1,tt?72:18,tt?24:12).scale($,z,K).rotateZ(G).translate(I,J,ot),T)}function x(T,I,J,ot,$,z){w(new Re(I,I,J,I>.2?72:48).translate(ot,$,z),T)}function P(T,I,J){const ot=new Pe(J.map($=>new n(...$)));w(new dn(ot,Math.max(12,J.length*2),I,I>.04?24:10),T)}const D=(T,I,J=-.67,ot=e+.67)=>Array.from({length:65},($,z)=>{const K=J+(ot-J)*z/64;return[T*Math.cos(K),.96+T*Math.sin(K),I]});function B(T,I,J,ot){const $=new We(1,1,I,J),z=$.attributes.position;for(let K=0;K<=J;K++)for(let G=0;G<=I;G++){const[tt,et,dt]=ot(G/I,K/J);z.setXYZ(K*(I+1)+G,tt,et,dt)}$.computeVertexNormals(),w($,T)}function R(T,I,J,ot=36){P(T,I,Array.from({length:ot+1},($,z)=>J(z/ot)))}function F(T,I,J){const ot=Math.sin(T),$=Math.cos(T),z=Math.max(0,ot)**9;return[I*$*(1.016-.095*ot)+.135*z,.96+I*ot+.12*z*(1-Math.abs($)),J]}const y=T=>-.89+(e+1.78)*T;B(r,96,22,(T,I)=>F(y(T),1.52+.095*Math.sin(e*I),.14-2.02*I)),w(new Re(1.64,1.64,.14,80).rotateX(e/2).translate(0,1,-1.86),l),C(l,2.99,1.56,2.12,0,-.85,-.88,.16),C(r,3,.16,2.1,0,-.09,-.81,.06);for(let T=-6;T<=6;T++){const I=.35-.004*T*T;C(T%3?c:a,.225,.068,1.84+I,T*.226,0,(I-1.84)/2,.011)}B(a,48,10,(T,I)=>[(T-.5)*(2.8-.24*I),.036-.149*I,.35+.52*I-.155*(2*T-1)**2]),R(c,.033,T=>[(T-.5)*2.56,-.114,.87-.155*(2*T-1)**2]);for(const T of[-1,1])C(r,.14,.15,.54,T*1.325,-.067,.35,.051);const U=T=>Math.sign(T)*Math.pow(Math.abs(T),.47);for(const T of[-1,1]){const I=$=>e/2-T*2.404*$,J=$=>1.414+.018*Math.sin(7*$+T)*Math.sin(e*$);B(a,32,78,($,z)=>F(I(z),J(z)+(.172+.032*Math.sin(z*e))*U(Math.cos(2*e*$)),.106+.203*U(Math.sin(2*e*$)))),R(r,.022,$=>F(I($),J($)-.166-.03*Math.sin($*e),.225)),R(f,.091,$=>F(I($),1.66,.153)),R(d,.027,$=>F(I($),1.61,.24));const ot=($,z=0,K=.312)=>F(I($),J($)+.026*Math.sin(13*$)+z,K);R(r,.008,$=>ot(.08+.87*$));for(let $=0;$<12;$++){const z=.138+$*.071,K=$%2?-1:1,G=(tt,et)=>ot(z-.053*et,K*(.096*et+tt*.034*Math.sin(e*et)**.77),.313+.005*(1-tt*tt));B($%2?c:r,5,12,(tt,et)=>G(2*tt-1,et));for(const tt of[-1,1])R(l,.0045,et=>G(tt,et),9)}R(c,.054,$=>F(I($),1.46,-.65))}m(c,.135,2.51,.312,.048,.162,.023),m(a,.135,2.51,.33,.037,.148,.018),B(f,96,20,(T,I)=>F(y(T),1.64+.19*Math.sin(e*I),.084-2.08*I));for(let T=0;T<7;T++){const I=(J,ot)=>{const $=y((T-.048+1.096*J)/7)+.065*Math.sin(e*ot+T*.58),z=Math.sin(J*e),G=1.659+.285*Math.sin(ot*e)+.108*z+.035*Math.sin(T*2.4)+.19*Math.max(0,Math.sin($))**6*(1-ot);return F($,G,.14-2.18*ot+.099*z*(1-ot))};B(T%2?u:f,20,32,I),R(f,.037,J=>I(0,J)),R(u,.045,J=>I(J,0)),R(f,.048,J=>I(J,1)),R(d,.014,J=>I(.5,J))}function L(T,I,J,ot){const $=new Pe(I.map(([K,G,tt])=>new n(K,G,tt))),z=(K,G)=>{const tt=$.getPointAt(G),et=$.getTangentAt(G),dt=2*K-1,ft=J*Math.sin(e*G)**.64*(1.48-G),At=ot+.58*Math.sin(4*G),xt=dt*ft*Math.cos(At);return[tt.x-et.y*xt,tt.y+et.x*xt,tt.z+dt*ft*Math.sin(At)+ft*(.23-.38*dt*dt)]};B(T,22,44,z);for(const K of[0,1])R(f,.026,G=>z(K,G));R(d,.012,K=>z(.5,K));for(const K of[-1,1])for(let G=1;G<=5;G++)R(c,.005,tt=>z(.5+K*.42*tt,.09*G+.18*tt+.03*Math.sin(e*tt)),9)}L(f,[[.115,2.66,.325],[-.24,2.74,.34],[-.89,2.48,.3],[-1.44,1.95,.2]],.265,-.1),L(u,[[.17,2.68,.334],[.65,2.72,.32],[1.04,2.47,.28],[1.2,2.17,.23]],.23,.04),L(d,[[-.54,2.86,.28],[.076,2.922,.41],[.56,3.092,.28],[.9,3.35,.18],[1.11,3.32,.14],[1.19,3.21,.11]],.193,-.36),L(f,[[-.43,3.04,.3],[-.13,2.99,.43],[.135,2.68,.415]],.175,.1);const H=o("#918e39",!0),N=o("#d5df73"),b=o("#92bb65");function V(T,I){const J=me(I);J.deleteAttribute("color"),w(J,T)}function Y(T,I,J,ot,$,z=0){const K=new We(1,1,8,12),{position:G,uv:tt}=K.attributes,et=[];for(let dt=0;dt<G.count;dt++){const ft=2*tt.getX(dt)-1,At=tt.getY(dt),xt=Math.sin(e*At),Ut=ft*$*Math.pow(xt,.62)*(.69+.58*At),Jt=ot*At,Kt=ot*(.16*xt+z*At-.076*xt*Math.abs(ft)),W=I[0]+Math.sin(J)*Jt+Math.cos(J)*Ut,Ae=I[1]+Math.cos(J)*Jt-Math.sin(J)*Ut-.14*ot*At*At,Xt=I[2]+Kt;G.setXYZ(dt,W,Ae,Xt),dt%9===4&&et.push([W,Ae,Xt+.003])}K.computeVertexNormals(),w(K,T),P(N,Math.max(.004,$*.043),et)}function nt(T,I,J,ot,$){const z=T[T.length-1][2];for(let G=0;G<=24;G++){const tt=G*.33,et=ot*(1-.94*G/24);T.push([I-$*et*Math.cos(tt),J+et*Math.sin(tt),z+.07*Math.sin(.48*tt),ot*(.132-.097*G/24)])}V(H,T);const K=T[T.length-1];m(H,K[0],K[1],K[2],ot*.045,ot*.045,ot*.045);for(const G of[0,3,6,9]){const tt=T[T.length-25+G];Y(G%2?E:b,tt,$*(.33*G-1.12),ot*(G===0?.95:.73),ot*.224,.18)}}V(r,[[-.12,2.65,-.49,.23],[-.18,2.85,-.46,.22],[-.08,3.13,-.46,.18],[-.16,3.52,-.49,.14],[-.01,3.82,-.54,.054]]),V(l,[[-.17,2.62,-.28,.084],[.025,3.06,-.4,.079],[-.13,3.35,-.34,.064],[-.29,3.57,-.44,.024]]);for(const[T,I,J]of[[-1.45,.88,.22],[-.84,.68,.46],[1.43,.79,.26],[.98,.55,.77],[-1.79,.58,.73]])Y(T<0?b:E,[-.12,2.83,-.22],T,I,I*.32,J);Y(E,[-.14,3.51,-.47],-.97,.64,.2,.27),Y(b,[-.08,3.69,-.49],1.17,.61,.21,.19),nt([[.87,2.42,-.65,.145],[1.09,2.46,-.63,.102],[1.25,2.82,-.57,.084]],1.81,3.16,.45,1),nt([[1.49,.07,-.48,.128],[1.76,.68,-.49,.099],[1.81,1.16,-.56,.07],[1.69,1.73,-.52,.06],[1.86,2.07,-.55,.049]],2.17,2.31,.27,1),nt([[1.75,.88,-.51,.075],[1.92,1.28,-.47,.057],[2.13,1.42,-.38,.04]],2.4,1.62,.2,1),nt([[-1.29,2.04,-.74,.15],[-1.46,2.11,-.65,.084],[-1.54,2.4,-.61,.067]],-1.88,2.68,.36,-1);for(const[T,I,J,ot,$]of[[1.18,2.69,-.58,1.05,.34],[1.72,1.84,-.5,.72,.28],[1.81,1.13,-.53,1.1,.31],[1.71,.65,-.47,1.39,.33],[-1.53,2.37,-.59,-1.36,.38]])Y(E,[T,I,J],ot,$,$*.29,.23);for(const T of[-1,1])for(let I=0;I<(T===1?5:8);I++){const J=T*(1.44+.054*I);if(Y(I%2?p:b,[J,-.082,.24],T*(I*.29-.44),.24+.18*Math.sin(I*1.36)**2,.084,.36),I%3===1){for(let ot=0;ot<6;ot++)m(g,J+.045*Math.cos(ot*e/3),.15+.045*Math.sin(ot*e/3),.394,.038,.032,.026);m(h,J,.15,.411,.03,.031,.028)}}for(let T=0;T<4;T++){const I=[];for(let J=0;J<=9;J++){const ot=J/9,$=-1.26+.15*T+.055*Math.sin(6*ot+T),z=1.83+.17*T-ot*(.88-.093*T),K=.395-.049*T+.055*Math.cos(ot*4);I.push([$,z,K]);const G=J%2?1:-1,tt=.112*(1-.4*ot);Y(J%3?p:E,[$,z,K],G*2.46,tt*1.58,tt*.54,.26)}P(p,.012,I)}const ut=T=>-1.15+.51*Math.max(0,Math.abs(T)-.31)**2;for(let T=0;T<6;T++){const I=.12+T*.37,J=[1.255,1.41,1.43,1.35,1.19,.94][T],ot=new fn(2*J,.057,.54,56,1,1),$=ot.attributes.position;for(let z=0;z<$.count;z++)$.setZ(z,$.getZ(z)+ut($.getX(z))-.268);ot.computeVertexNormals(),w(ot.translate(0,I,0),r),R(c,.021,z=>{const K=(2*z-1)*J;return[K,I+.012,ut(K)]});for(const z of[-1,1]){let K=.075+.42*(T<4?1:0);for(let G=0;G<15;G++){const tt=G+T*13+z*37,et=.071+.043*(.5+.5*Math.sin(tt*7.63)),dt=.195+.112*(.5+.5*Math.cos(tt*4.1)),ft=G===2&&T%2===0?z*.18:0,At=z*(K+et/2+.025*(ft!==0?1:0));if(Math.abs(At)+et*.5>J-(T===5?.31:T===4?.19:.045))break;const xt=ut(At)-.138+.017*Math.sin(tt),Ut=-Math.atan(z*Math.max(0,Math.abs(At)-.31)),Jt=(Kt,W,Ae,Xt,le,Bt)=>{const Ee=new qe(Xt,le,Bt,1,.007);Ee.translate(0,W,Ae).rotateZ(ft).rotateY(Ut).translate(At,I+.039+dt/2,xt),w(Ee,Kt)};Jt(v[Math.abs(tt*3+T)%8],0,0,et,dt,.242),Jt(g,dt/2-.004,0,et*.79,.006,.196),tt%3&&Jt(h,-dt*.28,.121,et*.88,.011,.005),tt%4===0&&Jt(g,.037,.121,et*.62,.033,.006),K+=et+.006+(ft?.056:0)}}}for(const T of[-1,1])R(r,.052,I=>[T*(.435+.055*Math.sin(I*5)),.105+I*2.16,-1.168]),R(l,.051,I=>[T*(1.22+.165*Math.sin(I*4.5)-.205*I),.102+I*1.91,-.935]);for(const T of[-1,1]){const I=new fn(.077,2.12,.53,1,32,1),J=I.attributes.position;for(let ot=0;ot<J.count;ot++){const $=J.getY(ot)+1.18;J.setX(ot,J.getX(ot)+T*(.435+.055*Math.sin(($-.105)*5/2.16)))}I.computeVertexNormals(),w(I.translate(0,1.18,-1.435),l)}for(const[T,I,J,ot]of[[.17,1.29,.365,1.29],[.365,1.29,.17,1.51],[.17,1.51,.17,1.29]])C(h,Math.hypot(J-T,ot-I)+.014,.026,.037,(T+J)/2,(I+ot)/2,-1.199,.005,Math.atan2(ot-I,J-T));x(l,.13,.038,0,1.302,-1.26),P(h,.018,[[0,1.31,-1.26],[0,1.425,-1.26]]),m(g,0,1.49,-1.26,.134,.134,.134),P(h,.012,D(.157,-1.26,-1.8,1.83).map(([T,I,J])=>[T,I+.53,J])),C(S,.41,.069,.12,0,.575,-1.21,.033),P(r,.008,[[0,.59,-1.21],[0,.84,-1.21]]);for(const T of[-1,1]){const I=new xe;I.setAttribute("position",new zt([T*.014,.64,-1.21,T*.014,.81,-1.21,T*.158,.64,-1.21],3)),I.computeVertexNormals(),I.setAttribute("uv",new zt([0,0,0,1,1,0],2)),w(I,T>0?g:h)}C(v[2],.42,.074,.18,0,.94,-1.26),C(v[1],.34,.065,.2,-.026,1.01,-1.26);for(const T of[-.057,.057])w(new Ai(.122,.003,5,36).rotateX(e/2).translate(0,1.49+T,-1.26),c);C(f,.088,.035,.012,.045,.823,-1.212,.005,-.09),m(g,0,.541,-1.21,.186,.027,.053);for(const T of[A,M])T.normalMap=wi("cloth"),T.normalScale.set(.43,.43),T.roughness=.91;for(const[T,I]of[[-.83,-.39],[.36,-.56],[.72,-.13]])x(A,.224,.205,T,.161,I),m(M,T,.248,I,.232,.082,.232),w(new Ai(.228,.009,10,72).rotateX(e/2).translate(T,.231,I),g);w(new Re(1.02,1.02,.0195,96,1,!0).scale(1,1,.626).translate(0,.04475,-.444),S);for(const[T,I,J]of[[S,0,.933],[g,.933,.96],[S,.96,1.02]])w(new il(I,J,96).rotateX(-e/2).scale(1,1,.626).translate(0,.0545,-.444),T);const Z=[[.25,.048],[.253,.073],[.226,.096],[.179,.121],[.142,.264],[.163,.362],[.216,.42],[.25,.442]],at=new Uo(Z.map(([T,I])=>new pt(T,I))).getPoints(42);w(new Fo(at,72).translate(-.28,0,-.34),r);for(const{x:T,y:I}of[at[6],at[30],new pt(.476,.477)])w(new Ai(T,.006,10,72).rotateX(e/2).translate(-.28,I,-.34),a);C(v[3],.17,.032,.22,-.6,.53,-.4,.008),C(v[0],.18,.035,.21,-.58,.565,-.39,.008),x(r,.476,.083,-.28,.46,-.34),m(c,-.28,.494,-.34,.478,.034,.478);for(const T of[-1,1])C(S,.197,.017,.263,-.28+T*.098,.537,-.29,.006,T*.09),C(g,.186,.021,.25,-.28+T*.095,.555,-.29,.006,T*.09);C(f,.016,.008,.22,-.244,.574,-.201,.002);for(let T=0;T<5;T++)for(const I of[-1,1])C(r,T===4?.064:.117,.003,.005,-.28+I*.097,.567,-.358+T*.034,.001,I*.09);P(l,.014,[[.34,2.49,-.48],[.34,2.15,-.48]]),w(new Re(.045,.18,.136,28).translate(.34,2.112,-.48),h);for(let T=0;T<8;T++){const I=T*e/4;R(l,.006,J=>[.34+(.045+.135*J)*Math.cos(I),2.18-.136*J,-.48+(.045+.135*J)*Math.sin(I)],5)}m(o("#ffe5a1",!1,1.25),.34,2.044,-.48,.103,.068,.103);const ct=new X0(16762746,2.1,2.9,1.65);ct.position.set(.34,1.96,-.48),t.add(ct);for(const[T,I]of s){I.length&&t.add(new Zt(sn(I),T));for(const J of I)J.dispose()}}function ji(i,t,e){return new O(Hr+i*Math.cos(jn)+e*Math.sin(jn),.46+t,zr-i*Math.sin(jn)+e*Math.cos(jn))}const hw=jn+Math.PI/2+.16,Vr=new O(5.17,.62,-.84),Ts=.29,ea=-Math.PI/2+.32,Jr=Math.cos(ea),Yr=Math.sin(ea);function qi(i,t,e){return new O(i*Jr+e*Yr,t,e*Jr-i*Yr).add(Vr)}function cs(i,t){const e=i-Vr.x,n=t-Vr.z;return Math.max(Math.abs(e*Jr-n*Yr)-1.78,Math.abs(e*Yr+n*Jr)-1.31)}function uw(i){const t=new je;t.position.copy(Vr),t.rotation.y=ea,i.add(t);const e=(T,I,J)=>new O(T,I,J),n=T=>new ee({color:T,roughness:.58}),s=Ue("#ffda96"),o=Ue("#c37942"),r=Ue("#aa80ad");Ue("#e1a6bd");const a=n("#229c98"),c=n("#477ac1"),l=n("#ed6851"),h=n("#ffbc38"),f=n("#fff1c8"),u=n("#80b453"),d=n("#9d532c"),p=new ee({color:"#fff290",emissive:"#ffa01a",emissiveIntensity:1.35}),E=[a,l,h,c,u],g=[t,...Array.from({length:3},()=>new je)];t.add(...g.slice(1));let A=0,M=0,S=0;const v=g.map(()=>new Map);function w(T,I,J=e(0,0,0)){T instanceof Lo&&uf(I,++M);const ot=I.index?I.toNonIndexed():I;ot.translate(J.x,J.y,J.z+S);const $=v[A];$.has(T)||$.set(T,[]),$.get(T).push(ot)}function C(T,I,J,ot,$,z,K,G=.014,tt=0){w(T,new qe($,z,K,2,G).rotateZ(tt),e(I,J,ot))}function m(T,I,J,ot,$,z,K=$){w(T,new Re(K,$,z,22),e(I,J,ot))}function x(T,I,J,ot=J,$=J,z=0){w(T,new pe(1,16,12).scale(J,ot,$).rotateZ(z),I)}function P(T,I,J){const ot=J<.016;w(T,new dn(new Pe(I),I.length*(ot?1:3),J,ot?6:10))}const D=Ue("#eda462"),B=Ue("#ffe3ad"),R=Ue("#875134"),F=Ue("#d2a8d2"),y=Ue("#784963"),U=Ue("#ff8652"),L=Ue("#ffac5b"),H=Ue("#ffcf8b"),N=(T,I=16)=>Array.from({length:I+1},(J,ot)=>T(ot/I));function b(T,I,J,ot=1){const $=new Pe(I),z=new dn($,48,1,20),K=z.attributes.position;for(let G=0;G<=48;G++){const tt=G/48,et=$.getPointAt(tt),dt=J(tt);for(let ft=0;ft<=20;ft++){const At=G*21+ft;K.setXYZ(At,et.x+(K.getX(At)-et.x)*dt,et.y+(K.getY(At)-et.y)*dt,et.z+(K.getZ(At)-et.z)*dt*ot)}}z.computeVertexNormals(),w(T,z)}C(o,0,-.16,0,3.58,.23,2.63,.11),C(D,0,-.075,0,3.59,.075,2.64,.036);for(let T=-6;T<=6;T++)C([s,B,s,D,s][(T+6)%5],0,-.032,T*.201,3.55,.064,.2,.009);function V(T,I,J,ot,$){const z=K=>e(T+J*.047*Math.sin(4*K),ot+$*K,I);P(R,N(z,8),.008);for(let K=0;K<5;K++){const G=K%2?1:-1,tt=z(.12+K*.185).add(e(.039*G,.05,0));x(R,tt,.028,.08,.011,-.57*G),x(s,tt.clone().add(e(0,0,.006)),.021,.069,.009,-.57*G)}}for(const T of[!1,!0]){const I=T?-1.06:.86,J=T?1.28:1.54,ot=[e(0,2.035,I)];for(const $ of[-1,1]){const z=$*J,K=[e(.51*$,2.005,I),e(.99*$,1.814,I),e(z*.924,1.36,I),e(z*1.038,.84,I),e(z*1.047,.42,I),e(z,-.02,I)];$===-1?ot.unshift(...K.reverse()):ot.push(...K);const G=J*.926*$;x(y,e(G,1.399,I+.112),.106,.106,.035),x(D,e(G,1.399,I+.142),.09,.09,.042),P(R,N(tt=>e(G+.04*(1-tt)*Math.cos(8*tt),1.399+.04*(1-tt)*Math.sin(8*tt),I+.184)),.005),b(F,[e(z*1.02,.87,I),e(G,1.37,I),e($*1.54,1.53,I),e($*1.63,1.71,I*.62)],tt=>.102*(1-.62*tt)),V(z*1.042,I+.158,$,.16,.68)}b(F,ot,$=>.124+.088*Math.pow(2*$-1,6),.98),b(r,ot.map($=>$.clone().add(e(0,-.06,-.055))),()=>.095)}for(const T of[-1,1])b(o,[e(T*1.18,1.4,-1.06),e(T*1.34,1.59,0),e(T*1.43,1.4,.86)],()=>.075);const Y=Ue("#ff9f41"),nt=Ue("#ff9965");Y.emissive.set("#ff882d"),Y.emissiveIntensity=.26;function ut(T,I,J,ot){const $=[T,I,J].map(At=>new Pe(At.map(xt=>e(...xt))));function z(At,xt){const[Ut,Jt,Kt]=$.map(W=>W.getPoint(At));return Ut.multiplyScalar((1-xt)**2).addScaledVector(Jt,2*xt*(1-xt)).addScaledVector(Kt,xt*xt)}const K=64,G=22,tt=new We(1,1,K,G);for(let At=0;At<=G;At++)for(let xt=0;xt<=K;xt++){const Ut=z(xt/K,At/G);tt.attributes.position.setXYZ(At*(K+1)+xt,Ut.x,Ut.y,Ut.z)}const et=tt.index;for(let At=0;At<et.count;At+=3){const xt=et.getX(At);et.setX(At,et.getX(At+2)),et.setX(At+2,xt)}tt.computeVertexNormals();const dt=tt.clone().translate(0,-.042,0);Y.side=on,w(ot,tt),w(Y,dt);for(const At of[0,1])P(L,N(xt=>z(xt,At).add(e(0,-.021,0)),48),.026),P(L,N(xt=>z(At,xt).add(e(0,-.021,0)),22),.025);const ft=(At,xt)=>z(At,xt).add(e(0,.005,0));for(const At of[.14,.31,.51,.69,.86]){const xt=Ut=>At+(.49-At)*.41*Ut+.051*Math.sin(Math.PI*Ut);P(H,N(Ut=>ft(xt(Ut),Ut),26),.009);for(const Ut of[-1,1])for(const Jt of[.085,.29,.48])P(L,N(Kt=>ft(xt(Jt+Kt*.16)+Ut*.065*Kt*Kt,Jt+Kt*.16),9),.004)}}ut([[-2.18,1.67,.44],[-1.93,1.54,.89],[-1.42,1.67,1.04],[-.8,1.95,1.21],[0,2.18,1.11],[.84,1.97,1.16],[1.47,1.65,.95],[1.91,1.73,.8],[2.16,1.68,.44]],[[-2.14,1.83,-.16],[-1.87,2.24,-.35],[-1.52,2.48,-.23],[-.9,2.69,-.2],[0,2.85,-.18],[.82,2.68,-.28],[1.47,2.52,-.28],[1.88,2.36,-.26],[2.12,1.96,-.21]],[[-1.95,1.57,-.93],[-1.64,1.43,-1.4],[-1.21,1.61,-1.55],[-.62,1.75,-1.61],[0,1.68,-1.81],[.62,1.51,-1.77],[1.18,1.63,-1.59],[1.62,1.45,-1.46],[1.97,1.56,-.98]],nt),ut([[-2.03,1.69,.96],[-1.78,1.91,1.36],[-1.21,1.829,1.61],[-.62,1.879,1.69],[-.05,2.134,1.61],[.52,2.487,1.41],[.985,2.407,1.19],[1.51,1.713,1.15],[2.005,1.765,.9]],[[-2,2.24,.03],[-1.69,2.57,.31],[-1.26,2.95,.44],[-.61,3.39,.55],[0,3.46,.53],[.58,3.16,.22],[1.08,2.85,.02],[1.58,2.54,-.04],[2,2.17,-.02]],[[-1.82,1.69,-.81],[-1.46,1.87,-1.21],[-1.03,2.19,-1.37],[-.49,2.32,-1.51],[0,2.17,-1.43],[.55,1.97,-1.31],[1.03,1.83,-1.21],[1.5,1.89,-1.12],[1.86,1.77,-.86]],U);for(const T of[-1,1]){const I=T===1?.59:-.73,J=T===1?.51:-.91,ot=T===1?1.635:1.43,$=T===1?1.99:1.9;P(d,[e(I,$,T===1?.86:-1.06),e(I,$,J),e(I,$-.044,J)],.018),m(d,I,($+ot)/2,J,.015,$-ot);const z=[[0,-.205],[.05,-.14],[.113,-.046],[.119,.048],[.088,.124],[.04,.157],[0,.166]];w(p,new Fo(z.map(([K,G])=>new pt(K,G)),32),e(I,ot,J)),m(d,I,ot+.16,J,.068,.052,.031),x(h,e(I,ot-.197,J),.032);for(let K=0;K<6;K++){const G=K*Math.PI/3;P(d,z.map(([tt,et])=>e(I+tt*1.03*Math.sin(G),ot+et,J+tt*1.03*Math.cos(G))),.007)}}C(o,.69,.69,-1.2,1.1,1.13,.063);for(const T of[.18,1.2])C(o,T,.63,-1.085,.072,1.26,.29);for(const T of[.14,.51,.92,1.26])C(D,.69,T,-1.065,1.19,.058,.35,.025);b(o,[e(.14,1.19,-1.13),e(.26,1.42,-1.13),e(.61,1.54,-1.13),e(.97,1.46,-1.13),e(1.2,1.21,-1.13)],()=>.044);for(let T=0;T<7;T++){const I=.295+T*.132,J=.18+.076*Math.sin(T*1.5)**2;C(E[T%5],I,.54+J/2,-1.02,.112,J,.186),C(s,I,.59,-.923,.112,.014,.008)}for(let T=0;T<4;T++){const I=.36+T*.213;m(E[T],I,1.046,-1.02,.085,.19),m(s,I,1.15,-1.02,.089,.034),C(f,I,1.04,-.939,.088,.051,.009)}C(s,-.62,.45,-.9,1.25,.082,.42,.028);for(const T of[-1.11,-.14])C(o,T,.214,-.89,.103,.425,.31);for(let T=0;T<3;T++)C(E[T],-.97+T*.162,.57,-.89,.156,.156,.156);for(let T=0;T<2;T++)C(E[3+T],-.89+T*.162,.726,-.89,.15,.15,.15);S=Ts;for(const T of[-1,1]){for(const I of[-.415,.11])C(D,T*.797,.274,I,.326,.568,.131,.025,T*.177);C(o,T*.807,.19,-.15,.151,.093,.615),V(T*.785,.183,T,.065,.35)}C(o,0,.502,-.14,1.91,.073,.5),C(s,0,.567,-.14,2.145,.088,.807,.04),m(a,.814,.718,-.314,.084,.214,.098);for(let T=0;T<5;T++){const I=(T-2)*.15;w(E[T],new Re(.014,.014,.286,8).rotateZ(I),e(.814-I*.23,.858,-.314)),w(s,new tl(.014,.051,8).rotateZ(I),e(.814-I*.23-.168*Math.sin(I),.858+.168*Math.cos(I),-.314))}for(let T=0;T<3;T++)C(E[T],-.83,.65+.078*T,-.256,.234,.077,.2,.015),m(E[T+1],.813,.64+T*.057,.078,.106-.012*T,.056);C(a,0,.632,-.112,1.21,.042,.478);for(const T of[-1,1])C(u,.487*T,.684,-.112,.227,.085,.466,.023);A=1;for(let T=-5;T<=5;T++)C(s,T*.096,.751,-.112,.095,.048,.337,.009);A=2;for(const T of[-.262,.038]){for(let I=0;I<4;I++){const J=-.48+I*.24;P(s,[e(J,.78,T),e(J+.12,1.052,T)],.021),P(s,[e(J+.12,1.052,T),e(J+.24,.78,T)],.021),x(D,e(J+.12,1.052,T),.044),x(f,e(J+.12,1.052,T+.033),.022)}for(let I=-2;I<=2;I++)x(l,e(I*.24,.777,T),.03)}A=3;for(const T of[-.262,.038])C(s,0,1.052,T,.756,.038,.038);for(const T of[-.36,.36])C(s,T,1.052,-.112,.036,.036,.321);m(d,.487,.93,-.112,.012,.325),C(l,.553,1.059,-.112,.125,.075,.017,.008);for(const[T,I]of v.entries())for(const[J,ot]of I)g[T].add(new Zt(sn(ot),J)),ot.forEach($=>$.dispose());let Z=0;const at=["Lay deck","Add triangles","Finish bridge","Build again"];function ct(T=!1){return g.forEach((I,J)=>I.visible=T||J<=Z),at[Z]}return{show:ct,advance(){return Z=(Z+1)%at.length,ct()}}}const ui={library:{approach:[ji(.55,-.071,.79),ji(.44,.045,.35)],station:ji(.43,.051,.16),seat:ji(.64,.025,-.12),yaw:hw,eye:ji(-.32,1.23,1.92),aim:ji(.21,.68,-.19),companion:ji(-.76,1.11,.03),returnView:"path",near:(i,t)=>i.x<-4.46&&i.z>-1.67&&i.z<-.27&&t.x<-.001},study:{approach:[Ki(0,.035,.85),Ki(.055,.02,.54)],station:Ki(.06,.018,.295),seat:Ki(-.259,.079,.231),yaw:iw,eye:Ki(.38,1.17,1.16),aim:Ki(-.115,.72,.015),companion:Ki(.59,.86,1.26),returnView:"treehouse",near:(i,t,e)=>e},workshop:{approach:[qi(-1.41,.02,.28),qi(-1.18,.02,.52),qi(-.85,.006,.52+Ts)],station:qi(-.48,.01,.51+Ts),yaw:ea-.64,eye:qi(.52,1.32,1.72+Ts),aim:qi(-.06,.76,.02+Ts),companion:qi(.64,1.18,-.36+Ts),returnView:"east",near:(i,t)=>i.x>4.48&&i.z<-2.23&&i.z>-3.31&&i.y<1&&t.x>0}};function Er(i){return Object.hasOwn(ui,i)}const fw=Object.keys(ui);function dw(i){let t="outside",e="library",n,s,o=0,r=0;function a(u,d){const p=fw.find(E=>ui[E].near(i.position,u,d));if(n!==p)return n=void 0,p}function c(){const{approach:u,station:d}=ui[e];s=new Pe([i.position.clone(),...u,d]),o=0,t="enter"}const l=()=>t==="active";function h(u,d,p){if(t==="outside"&&(n=e=u,t="approach",(d||e!=="library")&&c(),p))for(let E=0;E<800&&!l();E++)f(.04)}function f(u){switch(t){case"approach":i.reach(u)&&c();break;case"enter":case"exit":{const d=s.getLength();o=Gt.clamp(o+(t==="enter"?1:-1)*u*1.09,0,d),i.walk(s.getPointAt(o/d),u),t==="enter"&&o===d?t="settle":t==="exit"&&o===0&&(t="outside");break}case"settle":case"release":{const{station:d,seat:p,yaw:E}=ui[e];r=Gt.clamp(r+(t==="settle"?1:-1)*u/(p?1.02:.56),0,1);const g=Gt.smootherstep(r,.23,1),A=d.clone();p&&(A.lerp(p,g),A.y+=.048*Math.sin(g*Math.PI)),i.settle(A,E,g,e),r===1?t="active":r||(t="exit");break}}}return{start:h,advance:f,isActive:l,nearby:a,get room(){return e},get phase(){return t},get activity(){return ui[e]},leave(){t==="active"&&(t="release")}}}const pw=`
  vec3 transformed=position;
  transformed.z+=.069*smoothstep(.0,.31,-position.x)*sin(swim+position.x*5.);
`,pf=`
float wave(vec2 p){
  p+=vec2(sin(p.y*1.12+p.x*.34),sin(p.x*.89-p.y*.44))*.23;
  return sin(dot(p,vec2(2.6,1.4))+time*1.50)*.030
       + sin(dot(p,vec2(-1.7,3.6))+time*2.0)*.020
       + sin(dot(p,vec2(6.9,.72))+time*2.4)*.009
       + sin(dot(p,vec2(1.4,-9.1))+time*2.7)*.005;
}
vec3 waveNormal(vec2 p){
  return normalize(vec3(wave(p-vec2(.04,0))-wave(p+vec2(.04,0)),.08,
                        wave(p-vec2(0,.04))-wave(p+vec2(0,.04))));
}
vec2 rippleSlope(vec2 p,vec3 ring){
  if(ring.z<=0. || ring.z>=4.8)return vec2(0.);
  vec2 delta=p-ring.xy;
  float r=length(delta);
  float front=r-.24*ring.z;
  float fade=smoothstep(0.,.28,ring.z)*(1.-smoothstep(.4,4.8,ring.z));
  return .079*delta/max(.001,r)*cos(46.*front)*exp(-56.*front*front)*fade;
}
`,Ii=-.12,Na=new O;function Aw(i,t){t.copy(i),t.position.y=2*Ii-i.position.y,i.getWorldDirection(Na),Na.y*=-1,t.up.setFromMatrixColumn(i.matrixWorld,1),t.up.set(-t.up.x,t.up.y,-t.up.z),t.lookAt(Na.add(t.position)),t.updateMatrixWorld()}function gw(i,t,e,n){for(const c of[...t,...e,n])c.traverse(l=>l.layers.enable(1));const o=new Sn(1,1,{depthTexture:new mi(1,1),type:Dn}),r=new It;function a(c,l,h){const f=c.getClearAlpha(),u=c.clippingPlanes,d=l.layers.mask;c.getClearColor(r),c.setClearColor(0,0),l.layers.set(1),c.clippingPlanes=[h],c.setRenderTarget(o),c.render(i,l),c.setRenderTarget(null),l.layers.mask=d,c.clippingPlanes=u,c.setClearColor(r,f)}return{target:o,render:a}}const mw=`
uniform vec2 mirrorRange;
uniform highp sampler2DShadow waterSunDepth;
uniform mat4 waterSunMatrix;
uniform vec3 contacts[10];

float mirrorTravel(float z,float surfaceW){
  float nearZ=mirrorRange.x,farZ=mirrorRange.y;
  float hitW=nearZ*farZ/(farZ-z*(farZ-nearZ));
  return clamp((hitW-surfaceW)/max(.25,surfaceW),0.,1.25)*surfaceW;
}

vec2 contactSlope(vec2 p){
  vec2 slope=vec2(0.);
  for(int i=0;i<10;i++){
    vec3 contact=contacts[i];
    vec2 v=p-contact.xy;
    float r2=dot(v,v);
    if(contact.z<=0. || r2>.64)continue;
    float r=sqrt(r2),d=r-contact.z;
    float pulse=.5+.5*sin(1.7*time+float(i)*2.4);
    float fade=smoothstep(-.036,.022,d)*(1.-smoothstep(.03,.38,d));
    slope+=v/max(.001,r)*sin(54.*d-5.*time+float(i))*(.006+.014*pulse)*fade;
  }
  return slope;
}

// Short wind waves cross the broader swell. Vary phase along the
// crests so the reflected silhouettes break up in short moving strokes.
vec2 windSlope(vec2 p){
  vec2 q=p+.052*sin(4.2*p.yx+vec2(.81,-.63)*time);
  float gust=.64+.26*sin(2.7*p.x+1.3*p.y-1.55*time)+.1*cos(p.y*4.+time);
  vec2 a=vec2(.45,-.89),b=vec2(.82,.57),c=vec2(-.19,.98);
  return gust*(.037*a*cos(29.*dot(q,a)-6.3*time)
              +.024*b*cos(37.*dot(q,b)+7.8*time)
              +.016*c*cos(56.*dot(q,c)-9.7*time));
}

// Broken ribbons of focused light from crossing wave fronts. No cell
// boundaries or tiled edges. Fade subpixel highlights in the distance.
float bedLight(vec2 bed){
  vec2 q=bed*6.3;
  float footprint=length(fwidth(q));
  q+=.62*sin(q.yx*1.14+vec2(.76,-1.04)*time)
    +.31*sin(vec2(q.x-q.y,q.x+q.y)*1.68+time*.82);
  float a=sin(dot(q,vec2(1.37,.54))+time)+.56*cos(q.y*2.16-time*.95);
  float b=cos(dot(q,vec2(-.86,1.72))-time*.87)+.52*sin(q.x*2.37+time);
  float width=.22+.17*min(footprint,1.);
  vec2 strands=1.-smoothstep(vec2(.0),vec2(width),abs(vec2(a,b)));
  float light=dot(strands,smoothstep(vec2(-.42),vec2(.92),vec2(b,-a)));
  return light*(1.-smoothstep(.13,.84,footprint));
}

float poolSun(vec3 point){
  vec3 uv=(waterSunMatrix*vec4(point,1.)).xyz;
  if(any(lessThan(uv,vec3(0.)))||any(greaterThan(uv,vec3(1.))))return 1.;
  vec2 tap=3.5/vec2(textureSize(waterSunDepth,0));
  return .25*(texture(waterSunDepth,uv+vec3(tap,0.))+
              texture(waterSunDepth,uv-vec3(tap,0.))+
              texture(waterSunDepth,uv+vec3(tap.x,-tap.y,0.))+
              texture(waterSunDepth,uv+vec3(-tap.x,tap.y,0.)));
}
`,ka=Ii,{sin:bs,cos:wr,PI:Yh}=Math;function Ew(i,t,e,n){const s=[];function o(l,h,f,u,d,p,E,g=0,A=0){const M=new pe(1,20,12),S=M.attributes.position,v=[];for(let w=0;w<S.count;w++){const C=S.getX(w),m=S.getY(w),x=new It(l);if(!s.length){const P=1+.34*C;S.setY(w,m*P),S.setZ(w,S.getZ(w)*P),x.lerp(new It("#fff2ae"),Gt.smoothstep(-m,.02,.85)*.93),x.lerp(new It("#ed5114"),Gt.smoothstep(m,.2,1)*.62)}v.push(x.r,x.g,x.b)}M.setAttribute("color",new zt(v,3)),M.scale(d,p,E).rotateZ(g).rotateY(A).translate(h,f,u),M.computeVertexNormals(),s.push(M)}o(i,0,0,0,.165,.083,.066),o("#ff9631",-.045,.078,0,.066,.026,.009,-.32);for(const l of[-1,1])o("#ff8526",-.198,l*.03,0,.082,.029,.013,-l*.51),o("#ffd56a",-.216,l*.052,0,.062,.013,.014,-l*.54),o("#ffbc43",.002,-.02,l*.074,.061,.015,.025,.43,l*.55),o("#ffeeb5",.103,.02,l*.053,.023,.024,.011),o("#392031",.106,.021,l*.061,.016,.018,.008),o("#fffbea",.112,.028,l*.068,.005,.005,.003);const r={value:t},a=new ee({vertexColors:!0,roughness:.34,metalness:.06});a.onBeforeCompile=l=>{l.uniforms.swim=r,l.uniforms.time=n,l.uniforms.impacts={value:e},l.vertexShader=`
      uniform float swim,time;
      uniform vec3 impacts[2];
      varying vec3 poolPos;
      ${pf}
    `+l.vertexShader.replace("#include <begin_vertex>",`
      ${pw}
      poolPos=(modelMatrix*vec4(transformed,1.)).xyz;
    `).replace("#include <project_vertex>",`
      // Apparent depth from Snell's law, then bend the ray at the wave face.
      vec3 apparent=poolPos;
      float submersion=max(0.,-.12-poolPos.y);
      if(submersion>0. && cameraPosition.y>-.12){
        vec3 sight=normalize(cameraPosition-poolPos);
        float cosine=max(.03,sight.y);
        float ratio=cosine/sqrt(1.333*1.333-1.+cosine*cosine);
        apparent.y+=submersion*(1.-ratio);
        vec2 intercept=poolPos.xz+sight.xz*(submersion*ratio/cosine);
        vec2 slope=waveNormal(intercept).xz;
        slope+=rippleSlope(intercept,impacts[0])+rippleSlope(intercept,impacts[1]);
        apparent.xz+=slope*submersion*.45;
      }
      vec4 mvPosition=viewMatrix*vec4(apparent,1.);
      gl_Position=projectionMatrix*mvPosition;
    `),l.fragmentShader=`varying vec3 poolPos;
`+l.fragmentShader.replace("#include <opaque_fragment>",`
      float depth=max(0.,-.12-poolPos.y);
      float wet=smoothstep(0.,.06,depth);
      outgoingLight=mix(outgoingLight,outgoingLight*vec3(.86,.94,.96)+vec3(.018,.12,.14),wet);
      diffuseColor.a=1.-.48*smoothstep(.01,.36,depth);
      #include <opaque_fragment>
    `)},a.transparent=!0;const c=new Zt(sn(s),a);return c.rotation.order="YXZ",{mesh:c,time:r,phase:t}}function ww(i,t){const e=[new O(0,0,10),new O(0,0,10)],n={value:0},s=Array.from({length:3},()=>new De),o=["#ff9816","#ff6712","#ffbe18"].map((h,f)=>{const u=Ew(h,f*2.2,e,n);return u.mesh.scale.setScalar([1.26,1.02,.88][f]),i.add(u.mesh),u}),r=new an(new pe(1,8,6),new Li({color:"#dcffff",transparent:!0,opacity:.82,depthWrite:!1}),14);r.frustumCulled=!1,r.renderOrder=1,i.add(r);const a=new Me;let c=0;function l(h){const f=h-c;c=h,n.value=h*.47;for(const v of e)v.z+=f;const u=(h+3)%13-6.5,d=Gt.clamp(u/.76,0,1),p=Gt.clamp((u+.28)/1.32,0,1),E=(2*Yh-1.08)/13,g=(u-.38)*E+1.08*(p*p*(3-2*p)-.5),A=E+1.08*6*p*(1-p)/1.32;o.forEach(({mesh:v,time:w,phase:C},m)=>{const x=[A,-.51,.58][m],P=m===0?g:C+h*x,D=[-.12,-.25,.05][m]+(.95-.1*m)*bs(P),B=[-.32,-1.46,-.86][m]+.23*wr(P)+.16*D,R=(.95-.1*m)*wr(P)*x,F=-.23*bs(P)*x+.16*R;let y=.05*bs(h*2+C),U=-.117-.018*m+.019*bs(C+h*2);if(m===0){const L=Math.min(u,.76-u);L>=0?U=4*.69*d*(1-d):L>-.09&&(U*=1-(1+L/.09)**2);const H=Math.atan2(4*.69*(1-2*d)/.76,Math.hypot(R,F));y=Gt.lerp(y,H,Gt.smoothstep(L,-.31,0)),u>=0&&u<f&&e[0].set(D,B,0),u>=.76&&u-.76<f&&(e[1].set(D,B,0),t(v.position.set(D,ka,B)))}v.position.set(D,ka+U,B),v.rotation.y=Math.atan2(-F,R),v.rotation.z=y,s[m].set(D,v.position.y,B,v.rotation.y),w.value=C+h*9+d*Yh*2*(m===0?1:0)});const M=e[1],S=M.z;if(r.visible=S<.55,!!r.visible){for(let v=0;v<r.count;v++){const w=v*2.4,C=S*(.46+.34*bs(v*4)),m=S*(1.98+.65*wr(v*7)-4.9*S);a.position.set(M.x+C*wr(w),ka+m,M.y+C*bs(w));const x=m>0?.014*(1-S/.55):0;a.scale.set(x,x*1.65,x),a.updateMatrix(),r.setMatrixAt(v,a.matrix)}r.instanceMatrix.needsUpdate=!0}}return l(0),{update:l,rings:e,lead:o[0].mesh,shadows:s}}function Mw(){const i=document.querySelector("#sound"),t="discovery-island.sound";let e=!0;try{e=localStorage.getItem(t)!=="off"}catch{}let n,s,o,r,a,c=.14,l,h,f=0;function u(x,P=1.5){if(!l||h||!e||document.hidden)return;const D=x.createBufferSource(),B=x.createGain(),R=x.currentTime+P;D.buffer=l,D.playbackRate.value=.92+Math.random()*.08,B.gain.value=.02875,D.connect(B).connect(s),h=D,D.onended=()=>{h=void 0,f=(f+1)%2,u(x,5+Math.random()*9)},D.start(R,f*4,4)}function d(){h&&(h.onended=null,h.stop(),h=void 0)}function p(){i.textContent=e?"Sound on":"Sound off",i.setAttribute("aria-pressed",String(e))}function E(){e=!1,p(),i.disabled=!0,i.textContent="Sound unavailable"}async function g(x,P){const D=await fetch((await P).default);return x.decodeAudioData(await D.arrayBuffer())}function A(x){s=x.createGain(),s.connect(x.destination),o=x.createGain(),o.gain.value=0,o.connect(s),g(x,Kn(()=>import("./beach-BuImy4jy.js"),[],import.meta.url)).then(P=>{const D=x.createBufferSource();D.buffer=P,D.loop=!0,D.connect(o),D.start(),o.gain.setTargetAtTime(c,x.currentTime,1.1)}).catch(P=>console.warn("Beach audio unavailable",P)),g(x,Kn(()=>import("./birds-BB-WBc6z.js"),[],import.meta.url)).then(P=>{l=P,u(x)}).catch(P=>console.warn("Bird calls unavailable",P)),g(x,Kn(()=>import("./splash-iOzdtxie.js"),[],import.meta.url)).then(P=>r=P).catch(P=>console.warn("Splash unavailable",P)),g(x,Kn(()=>import("./steps-CUU2WH5t.js"),[],import.meta.url)).then(P=>a=P).catch(P=>console.warn("Footsteps unavailable",P))}function M(){if(!(!e||document.hidden)){if(!n)try{n=new AudioContext,A(n)}catch{E();return}u(n),n.state!=="running"&&n.resume().catch(()=>{})}}p(),typeof AudioContext>"u"&&E();for(const x of["pointerdown","pointerup","keydown","touchend"])window.addEventListener(x,M,{capture:!0,passive:!0});i.addEventListener("click",()=>{e=!e,p();try{localStorage.setItem(t,e?"on":"off")}catch{}e?M():d(),n&&s.gain.setTargetAtTime(e?1:0,n.currentTime,.025)}),document.addEventListener("visibilitychange",()=>{n&&(document.hidden?n.suspend():M())});let S,v=0,w=0;function C(x){if(!e||!r||n?.state!=="running"||document.hidden||!S)return;const P=Math.sqrt(x.distanceToSquared(S));if(P>=6)return;const D=Math.max(0,(P-3)/3),B=1-D*D*(3-2*D),R=n.createBufferSource(),F=n.createGain();R.buffer=r,R.playbackRate.value=.94+.12*Math.random(),F.gain.value=.16*B/(1+.04*P*P),R.connect(F).connect(s),R.start()}function m(x,P,D,B){const R=S?.distanceTo(x)??0;S??=x.clone(),S.copy(x);const F=D?.07:.14;if(F!==c&&(c=F,n&&o.gain.setTargetAtTime(c,n.currentTime,2.2)),B||R>.18){v=0;return}if(v+=R,v<Math.PI/10||(v%=Math.PI/10,!e||!a||n?.state!=="running"||document.hidden))return;const y=P||D||x.y>.64;w=(w+1+Math.floor(Math.random()*3))%4;const U=n.createBufferSource(),L=n.createGain();U.buffer=a,U.playbackRate.value=.93+Math.random()*.14,L.gain.value=.06+Math.random()*.01125,U.connect(L).connect(s),U.start(0,(y?2:0)+w*.5,.45)}return{update:m,splash:C}}const Ri=O,{sin:ye,cos:oo,PI:Wh}=Math;function ho(i,t=0,e=0,n=0){const s=new je;return s.position.set(t,e,n),i.add(s),s}function ci(i,t,e,n=0,s=0,o=0){const r=new Zt(e,t);return r.position.set(n,s,o),i.add(r),r}function yr(i,t){return new dn(new Pe(i),14,t,6,!1)}function Mr(i,t,e,n,s){const o=ho(i,0,-.45,0);o.rotation.y=e;const r=(p,E)=>{const g=Math.pow(Math.max(0,ye(Wh*p)),.68);return new Ri(.32*g*E,-s*p+.062*ye(Wh*2*p)+.08*g*E*E,-p*n)},a=[],c=[],l=[];for(let p=0;p<=32;p++)for(let E=0;E<=16;E++){const g=p/32;a.push(...r(g,E/8-1).toArray()),l.push(E/16,g);const A=p*17+E;p&&E&&c.push(A-18,A-17,A,A-18,A,A-1)}const h=new xe;h.setAttribute("position",new zt(a,3)),h.setAttribute("uv",new zt(l,2)),h.setIndex(c),h.computeVertexNormals(),ci(o,new ee({color:t,side:Te,roughness:.84,normalMap:wi("cloth"),normalScale:new pt(.25,.25)}),h);const f=new ee({color:"#f4c465",metalness:.23,roughness:.52}),u=[],d=[];d.push(yr(Array.from({length:24},(p,E)=>r(E/24,0)),.008));for(const p of[-1,1]){u.push(yr(Array.from({length:30},(E,g)=>r(g/29,p)),.012));for(let E=0;E<4;E++){const g=.18+.145*E;d.push(yr(Array.from({length:9},(A,M)=>r(g+.022*M,p*.09*M)),.005))}}return ci(o,f,sn(d)),ci(o,new ee({color:"#ccda87"}),sn(u)),o}function xw(i){const t=ho(i),e=ho(t),n=ho(e);t.name="Leaf companion",t.scale.setScalar(.33);const s=new Lo({color:"#211f26",roughness:.96,sheen:1,sheenColor:"#77615b",sheenRoughness:.65,normalMap:wi("cloth"),normalScale:new pt(.19,.19)}),o=new pe(1,32,20);function r(F,y,U,L,H,N,b,V){const Y=ci(F,y,o,U,L,H);return Y.scale.set(N,b,V),Y}const a=new qe(1,.94,.77,10,.335),c=a.attributes.position;for(let F=0;F<c.count;F++){const y=c.getX(F),U=c.getY(F),L=c.getZ(F);c.setZ(F,L*(1.09-.32*y*y-.34*U*U))}a.computeVertexNormals(),ci(n,s,a);const l=new Li({color:"#60ecff"}),h=[-.181,.181].map(F=>ci(n,l,new $c(.039,.094,8,18),F,.014,.415)),f=new ee({color:"#7cb4bb",emissive:"#235564",metalness:.35,roughness:.36});ci(n,f,new Ai(.143,.012,10,64),.181,.014,.433).rotation.y=.12,ci(n,f,yr([new Ri(.2,-.128,.429),new Ri(.24,-.228,.41),new Ri(.31,-.302,.375),new Ri(.388,-.331,.31)],.006));const u=r(n,l,0,-.195,.418,.058,.012,.01);u.visible=!1,r(e,s,0,-.715,0,.22,.263,.215);const d=[Mr(e,"#74964a",-.16,1.02,.63),Mr(e,"#689852",.59,.86,.42),Mr(e,"#88ad57",-.72,1.1,.39),Mr(e,"#99bd69",-1.2,.97,.17)],p=new ee({color:"#739555",roughness:.86});r(e,p,0,-.464,0,.297,.098,.257);const E=new ee({color:"#dfa143",metalness:.52,roughness:.37}),g=new ee({color:"#ffe59e",metalness:.32,roughness:.4});r(e,E,0,-.485,.26,.087,.087,.029),ci(e,g,new Ai(.07,.005,8,36),0,-.485,.28);for(const F of[-1,1])r(e,g,F*.021,-.493,.289,.011,.031,.006).rotation.z=-F*.72;r(e,g,0,-.46,.289,.012,.025,.006);const A=[-1,1].map(F=>{const y=ho(e,F*.4,-.69,.14);r(y,s,0,0,0,.096,.097,.064);for(let U=-1;U<=1;U++)r(y,s,U*.055,.078,.001,.034,U===0?.082:.068,.036).rotation.z=-.18*U;return r(y,s,-F*.088,.024,.026,.039,.07,.04).rotation.z=F*.56,y}),M=new Ri,S=new Ri,v=new Ri;let w=!1,C=!1,m=-1,x=Math.PI-.45,P=0,D=-10;const B=(F,y)=>Math.atan2(ye(y-F),oo(y-F));function R(F,y,U,L,H,N,b,V){const Y=N?.52:.72,nt=H?0:U,ut=w?Math.min(1,F.distanceTo(S)/Math.max(L,.001)):0;ut>.025&&(x=Math.atan2(F.x-S.x,F.z-S.z),D=nt,P+=B(P,y)*(1-Math.exp(-L*3))),S.copy(F),M.set(Y*oo(P)-.14*ye(P),.918,-Y*ye(P)-.14*oo(P)).add(F),V&&M.copy(V),!w||H?t.position.copy(M):t.position.lerp(M,1-Math.exp(-L*8)),v.subVectors(M,t.position);const at=H?0:1-Gt.smoothstep(nt,.65,1.65),ct=H?0:Gt.smoothstep(nt-D,.55,1.55),T=nt%18,I=ct*(Gt.smoothstep(T,8,8.65)-Gt.smoothstep(T,9.2,9.9)),J=x+ct*(.74*ye(.83*nt)+.32*ye(1.37*nt)),ot=Math.atan2(F.x-t.position.x,F.z-t.position.z),$=V?ot-.31+.24*ye(.73*nt):J+B(J,ot)*I,z=b?Math.atan2(b.x-t.position.x,b.z-t.position.z):y,K=B(z,$);ye(K)*m<-.55&&oo(K)>-.72&&(m=-m);const G=.59+.36*Math.abs(ye(K))+.11*ct*ye(.94*nt),tt=m*Gt.lerp(G,1.04,I),et=V?.54+.18*ye(.73*nt):Gt.lerp(tt,-.35,at),dt=B(z,t.rotation.y),ft=!w||H?et:Gt.clamp(Gt.lerp(dt,et,1-Math.exp(-L*5)),-1.12,1.12);t.rotation.y=z+ft,w=!0,e.position.y=.078*ye(nt*2.06)+.019*ye(nt*3.4);const At=.09*ye(.79*nt)+.21*(et-ft);n.rotation.set(-.07+.035*ye(nt*1.66)+ct*.14*ye(.98*nt),At,-.104+.065*ye(1.48*nt));const xt=Math.exp(-(((nt+1.87)%4.73-2.4)**2)/.003);for(const Jt of h)Jt.scale.y=1-.93*xt;u.visible=C,u.scale.y=.017+.015*ye(16*nt);const Ut=at*Math.max(0,1-nt/2.4)**2;A[0].position.y=-.695+.244*Ut+.035*ye(nt*2),A[0].rotation.z=2.72-2.14*Ut+.36*Ut*ye(nt*11),A[1].rotation.z=-2.57+.13*ye(nt*2.1),A[1].position.y=-.74+.04*oo(nt*2),d.forEach((Jt,Kt)=>Jt.rotation.x=.06*ye(2.67*nt+Kt*.58)+.21*Math.min(1,v.length()*3)+.06*ut)}return{root:t,update:R,setSpeaking:F=>{C=F}}}const na={cloudMap:{value:null},skySun:{value:mn},skyTime:{value:0}};async function vw(){const{default:i}=await Kn(async()=>{const{default:e}=await import("./cumulus-BV9EHAG9.js");return{default:e}},[],import.meta.url),t=await new ol().loadAsync(i);t.flipY=!1,t.generateMipmaps=!1,t.minFilter=Fe,t.wrapS=es,na.cloudMap.value=t}const Af=`
uniform sampler2D cloudMap;
uniform vec3 skySun;
uniform float skyTime;
vec3 cloudLayer(vec3 sky,vec2 uv,float side,float strength){
  vec3 field=textureLod(cloudMap,uv,0.).rgb;
  float light=mix(field.r,field.g,side);
  vec3 shadow=vec3(.48,.65,.86);
  vec3 lit=mix(shadow,vec3(1.14,1.10,1.045),min(1.,1.21*light/max(.001,field.b)));
  return mix(sky,lit,field.b*strength);
}
vec3 islandSky(vec3 r){
  float elevation=asin(clamp(r.y,-1.,1.));
  float u=.5+atan(r.x,-r.z)*.159154943;
  float v=max(elevation,0.)*1.273239545;
  vec3 sky=mix(vec3(.65,.886,.998),vec3(.092,.456,.961),smoothstep(-.06,.32,elevation));
  sky=mix(sky,vec3(.047,.293,.806),smoothstep(.32,1.32,elevation));
  float side=.5+.5*dot(vec2(-r.z,r.x),skySun.xz);
  if(v<.24) sky=cloudLayer(sky,vec2(u-.000042*skyTime,.75+v),side,.69*smoothstep(.0,.035,elevation));
  if(v<.74) sky=cloudLayer(sky,vec2(u-.00013*skyTime,v),side,.97*smoothstep(.025,.11,elevation));
  // Chord distance gives a stable angular radius at any field of view.
  float angle=length(r-skySun);
  float disc=1.-smoothstep(.021,.025,angle);
  float halo=exp(-angle*angle*142.);
  sky+=vec3(.46,.36,.24)*pow(max(0.,dot(r,skySun)),42.);
  sky=mix(sky,vec3(1.,.855,.51),.54*halo);
  return mix(sky,vec3(1.,.973,.79),disc);
}`;function Cw(i){const t=i.querySelector("span"),e=new Set,n=["KeyW","KeyS","KeyA","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"],s=new pt,o=new pt;let r;function a(){t.style.transform=`translate(${o.x*32}%,${o.y*32}%)`,i.classList.toggle("active",o.lengthSq()>0)}function c(){const u=(d,p)=>Number(e.has(d)||e.has(p));o.set(u("KeyD","ArrowRight")-u("KeyA","ArrowLeft"),u("KeyS","ArrowDown")-u("KeyW","ArrowUp")).add(s).clampLength(0,1),a()}function l(u){if(u.pointerId!==r)return;const d=i.getBoundingClientRect();s.set(u.clientX-d.left-d.width/2,u.clientY-d.top-d.height/2).divideScalar(d.width*.32),s.length()<.13&&s.set(0,0),s.clampLength(0,1),c()}function h(){r=void 0,s.set(0,0),c()}function f(){e.clear(),h()}return i.onpointerdown=u=>{r!==void 0||u.button!==0||(u.preventDefault(),r=u.pointerId,i.setPointerCapture(r),l(u))},i.onpointermove=l,i.onpointerup=i.onpointercancel=i.onlostpointercapture=u=>{r===u.pointerId&&h()},window.addEventListener("keydown",u=>{u.altKey||u.ctrlKey||u.metaKey||!n.includes(u.code)||(u.preventDefault(),u.repeat||(e.add(u.code),c()))}),window.addEventListener("keyup",u=>{e.delete(u.code)&&c()}),window.addEventListener("blur",f),document.addEventListener("visibilitychange",f),{input:o,reset:f}}function gf(i){const e=i?22:14,n=[],s=[],o=[];for(let a=0;a<=e;a++){const c=.5-.5*Math.cos(Math.PI*a/e),l=(4*c*(1-c))**.45*(.64+.52*c);for(let h=0;h<20;h++){const f=2*Math.PI*h/20,u=Math.cos(f),d=Math.sin(f),p=.5*u*l,E=i?-.29*Math.sin(Math.PI*c)+.11*c*c:-.13*Math.sin(Math.PI*c)+.085*c*c,g=(i?.093:.055)*l*(u*u-1),A=(i?.078:.135)*l*d;if(n.push(p,c,E+g+A),s.push(.5+p,c),a){const M=(a-1)*20+h,S=(a-1)*20+(h+1)%20;o.push(M,M+20,S,S,M+20,S+20)}}}const r=new xe;r.setAttribute("position",new zt(n,3)),r.setAttribute("uv",new zt(s,2)),r.setIndex(o),r.computeVertexNormals();for(let a=0;a<20;a++)r.attributes.normal.setXYZ(a,0,-1,0),r.attributes.normal.setXYZ(e*20+a,0,1,0);return r}function Nn(i={}){const t=new ee({roughness:.79,...i});return t.onBeforeCompile=e=>{e.uniforms.velvetSun={value:mn},e.fragmentShader=`uniform vec3 velvetSun;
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
      #include <opaque_fragment>`)},t}function mf(i){const t=new pe(1,36,28),e=t.attributes.position,n=[],s=[];for(let o=0;o<e.count;o++){const r=e.getX(o),a=e.getZ(o),c=(1+e.getY(o))*.5,l=1-Math.abs(a),h=Math.sin(c*Math.PI);if(i!==null){const f=i*2*Math.PI/5,u=f+r*(.78+.17*c)+.095*c*c,d=.105+.78*c**.69+.15*c**6+.11*h+.096*a-.1*r*r*h+.032*Math.cos(3*f)*h,p=.5-c+.065*r*r*c-.044*Math.sin(2*f)*c;e.setXYZ(o,Math.sin(u)*d,p,Math.cos(u)*d);const E=.72+.28*Math.max(0,a)+.06*c;n.push(E,E*(.48+.52*c),.12+.44*c)}else{const f=h*Math.exp(-r*r*82),u=Math.abs(r),d=(c-.19*u-.11*u*u)*5.2,p=Math.pow(.5+.5*Math.cos(2*Math.PI*d),5)*h*(1-u),E=.125*r*r-.072*r**6-.165*h+.14*c*c+.038*f+.012*p;e.setXYZ(o,r*(.42+.17*c)+.04*h,c,E+.185*a+.068*r*c);const g=.43+.71*c+.14*f+.09*p+.1*u**4;n.push(g,g+.06,.83*g)}s.push(r,c,l)}if(t.setAttribute("tissue",new zt(s,3)),t.setAttribute("color",new zt(n,3)),i!==null){const o=t.index;for(let r=0;r<o.count;r+=3){const a=o.getX(r);o.setX(r,o.getX(r+1)),o.setX(r+1,a)}}return t.computeVertexNormals(),t}const Sw=()=>mf(null),Bw=()=>sn(Array.from({length:5},(i,t)=>mf(t)));function Xh(i){const t=new ee({vertexColors:!0,roughness:i?.54:.66});return t.customProgramCacheKey=()=>i?"silk-petal":"silk-leaf",t.onBeforeCompile=e=>{e.uniforms.botanicalSun={value:mn},e.vertexShader=`attribute vec3 tissue; varying vec3 tissueUV;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 tissueUV=tissue;`),e.fragmentShader=`varying vec3 tissueUV; uniform vec3 botanicalSun;
`+e.fragmentShader.replace("#include <color_fragment>",`
        #include <color_fragment>
        float across=abs(tissueUV.x), lengthwise=tissueUV.y;
        float thin=smoothstep(.05,.95,tissueUV.z);
        float phase=${i?"across*6.+.28*sin(lengthwise*5.)":"(lengthwise-.19*across-.11*across*across)*5.2"};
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
        #include <opaque_fragment>`)},$i(t,"thin*(1.-.38*rib)",i)}const _n=new pt(-2.88,-1.45),Wr=new pt(1.36,-4.06),Dw=new De(_n.x,_n.y,Wr.x,Wr.y),ke=_n.distanceTo(Wr),Oi=Wr.clone().sub(_n).normalize(),hl=(i,t)=>(i-_n.x)*Oi.x+(t-_n.y)*Oi.y,Ef=(i,t)=>(t-_n.y)*Oi.x-(i-_n.x)*Oi.y;function gi(i,t,e=0){const n=hl(i,t);return n>-.51-e&&n<ke+.66+e&&Math.abs(Ef(i,t))<.84+e}function ia(i,t,e=0){const n=hl(i,t);return gi(i,t,e)&&(n<.55+e||n>ke-.55-e)}function Kh(i,t,e){const n=hl(i,t),s=1-Gt.smoothstep(Math.abs(Ef(i,t)),.8,1.24);return n<ke/2?Gt.lerp(e,.327,s*(1-Gt.smoothstep(Math.abs(n),.29,.69))):Gt.lerp(e,.54,s*(1-Gt.smoothstep(Math.abs(n-ke-.24),.57,1.04)))}const bw=i=>(.21+.635*Math.PI*Math.cos(Math.PI*i/ke))/ke,Mn=i=>.364+.21*i/ke+.635*Math.sin(Math.PI*i/ke);function Rw(){return Array.from({length:26},(i,t)=>{const e=ke*t/24;return new O(_n.x+e*Oi.x,Mn(Math.min(ke,e)),_n.y+e*Oi.y)})}function Qw(i,t){const e=new je;e.position.set(_n.x,0,_n.y),e.rotation.y=-Math.atan2(Oi.y,Oi.x),i.add(e);function n(x){const P=new ee({color:x,roughness:.47,normalMap:wi("wood"),normalScale:new pt(.12,.12)});return P.userData.satin=!0,P.userData.studioHeight=".007*cut.g",P.onBeforeCompile=D=>{D.uniforms.plankMap={value:al()},D.vertexShader=`varying vec3 timber;
`+D.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 timber=position;`),D.fragmentShader=`uniform sampler2D plankMap; varying vec3 timber;
`+D.fragmentShader.replace("#include <color_fragment>",`
        #include <color_fragment>
        float u=timber.x+.012*timber.z+.008*sin(timber.y*15.+timber.x*4.+timber.z*5.)+.003*sin(timber.y*26.+timber.z*8.);
        vec3 cut=texture2D(plankMap,vec2(u+timber.y*.29,timber.z*.52+timber.y*.17)).rgb;
        diffuseColor.rgb*=cut*1.096;`).replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        roughnessFactor+=.58*(.91-cut.g);
        if(studio){
          float pore=clamp(.915-cut.g,-.08,.19);
          roughnessFactor+=.78*pore;
          diffuseColor.rgb*=1.-vec3(.57,.7,.83)*pore;
        }`)},P}const s=n("#ffe2bf"),o=n("#c38451"),r=n("#edaa73"),a=new ee({color:"#78a77b",roughness:.41}),c=["#ef9172","#f99f7c","#f69b78","#f39273"].map(n);function l(x,P,D=0,B=0,R=0){const F=new Zt(x,P);return F.position.set(D,B,R),e.add(F),F}function h(x,P,D){l(new dn(new Pe(x),x.length*2,P,P>=.045?28:12),D)}const f=x=>.335+.095*(2*x/ke-1)**2,u=new fn(ke,1,1.55,96,1,1),d=u.attributes.position;for(let x=0;x<d.count;x++){const P=d.getX(x)+ke/2;d.setXYZ(x,P,Mn(P)-.12-(.5-d.getY(x))*(f(P)-.12),d.getZ(x))}u.computeVertexNormals(),l(u,o);const p=ke/15,E=n("#f6b689");for(const x of[E,...c])x.vertexColors=!0;for(let x=0;x<15;x++){const P=(x+.5)*p,D=new qe(p+.016,.176,1.51,5,.037),B=new rn(new Float32Array(D.attributes.position.count*3),3);D.setAttribute("color",B);const R=D.attributes.position,F=D.attributes.normal;for(let y=0;y<R.count;y++){const U=P+R.getX(y),L=bw(U),H=Gt.smoothstep(Math.abs(R.getX(y)),p/2-.03,p/2+.006);B.setXYZ(y,1-.31*H,1-.43*H,1-.49*H),R.setY(y,R.getY(y)+Mn(U)-Mn(P)),F.setX(y,F.getX(y)-L*F.getY(y))}D.normalizeNormals(),l(D,x===0||x===14?E:c[x%4],P,Mn(P)-.088,0)}for(let x=0;x<2;x++)l(new qe(.36,.1,1.6+x*.06,4,.028),s,-.17-x*.34,.313,0),l(new qe(.36,.105,1.6-x*.12,4,.028),s,ke+.17+x*.34,.52,0);const g=new ee({color:"#c6aba0",map:t,bumpMap:t,bumpScale:.034,roughness:.91}),A=new pe(1,32,22);for(const x of[.23,ke-.29])for(const P of[-1,0,1]){const D=l(A,g,x,.005,P*.69);D.scale.set(.48,.36+(x>1?.16:0),.48),D.rotation.y=P*.58}const M=new pe(.084,32,20),S=new pe(1,20,12),v=n("#ac6a34"),w=n("#f0b76d"),C=n("#aab77a"),m=x=>Mn(x)+.605+.145*Math.sin(Math.PI*x/ke);for(const x of[-1,1]){const P=(B,R,F=0)=>Array.from({length:51},(y,U)=>{const L=(ke+2*F)*U/50-F;return new O(L,B(L),R*x)});h(P(B=>Mn(B)-.065,.77),.074,r);const D=P(m,.798,.045);h(D,.084,a);for(const B of[D[0],D[50]])l(M,a,B.x,B.y,B.z);for(let B=0;B<7;B++){const R=B===0||B===6,F=.105+B*(ke-.21)/6,y=B<3?1:-1,U=ct=>R?y*.079*Gt.smoothstep(ct,.12,.63):y*(-.118*Math.sin(Math.PI*(ct+.32)/.99)+.045),L=40,H=32,N=[],b=[],V=[],Y=ct=>Math.sign(ct)*Math.abs(ct)**(R?.47:.78),nt=R?-.34:-f(F)-.038,ut=m(F+U(.68))-Mn(F);for(let ct=0;ct<=L;ct++){const T=ct/L,I=Gt.lerp(nt,ut,T),J=Gt.smoothstep(I,.035,ut),ot=R?0:Math.pow(Math.max(0,1-T),2.4),$=(R?.157:.155)*(1-.48*J),z=(R?.204:.122)*(1-.63*J);for(let K=0;K<H;K++){const G=2*Math.PI*K/H,tt=U(I)+$*Y(Math.cos(G)),et=x*(.798+.13*Math.sin(Math.PI*ot)-.16*ot)+z*Y(Math.sin(G)),dt=R?0:1-Gt.smoothstep(I,0,.55);if(N.push(tt,I+dt*(Mn(F+tt)-Mn(F)),et),V.push(K/H,T),ct<L){const ft=ct*H+K,At=ct*H+(K+1)%H;b.push(ft,ft+H,At,At,ft+H,At+H)}}}for(let ct=1;ct<H-1;ct++){const T=L*H;b.push(0,ct,ct+1,T,T+ct+1,T+ct)}const Z=new xe;if(Z.setAttribute("position",new zt(N,3)),Z.setAttribute("uv",new zt(V,2)),Z.setIndex(b),Z.computeVertexNormals(),l(Z,s,F,Mn(F),0),!R)continue;for(const[ct,T,I]of[[v,.044,.999],[w,.032,1.011]])l(S,ct,F,Mn(F)+.025,x*I).scale.set(T,T,.015);const at=(ct,T,I=0)=>new O(F+y*(-.157+.155*Gt.smoothstep(ct,.12,.63)-I),Mn(F)+ct,x*.798+T);h([at(-.029,0),at(.09,0),at(.18,0),at(.246,0)],.008,v);for(const ct of[-1,0,1]){const T=ct?.113:.245;for(const[I,J,ot]of[[v,1,.005],[C,.79,.009]]){const $=new pe(1,20,16),z=$.attributes.position;for(let K=0;K<z.count;K++){const G=z.getY(K),tt=z.getZ(K)*Math.sqrt(1-G*G),et=at(T+J*(.075*G-.022*tt*ct),ct*.048+J*(.047*ct*G+.039*tt),ot+.006*z.getX(K)*y);z.setXYZ(K,et.x,et.y,et.z)}$.computeVertexNormals(),l($,I)}}}}}function yw(){const i=document.createElement("canvas"),t=i.width=i.height=512,e=i.getContext("2d");let n=843;function s(){return n=Math.imul(n,1664525)+1013904223>>>0,n/4294967296}e.fillStyle="#808080",e.fillRect(0,0,t,t),e.lineCap="round";for(let r=0;r<5400;r++){const a=t*s(),c=t*s(),l=.55*Math.sin(a*.039)+.44*Math.sin(c*.061)+s()-.5;for(let h=0;h<6;h++){const f=l+(s()-.5)*1.65,u=4+s()*12,d=u*Math.sin(f),p=u*Math.cos(f);e.lineWidth=.55+s()*1.25,e.strokeStyle=s()<.52?"rgba(24,24,24,.36)":"rgba(244,244,244,.38)";for(const E of a<17?[a,a+t]:a>t-17?[a,a-t]:[a])for(const g of c<17?[c,c+t]:c>t-17?[c,c-t]:[c])e.beginPath(),e.moveTo(E,g),e.quadraticCurveTo(E+d*.21,g-p*.61,E+d,g-p),e.stroke()}}const o=new Vs(i);return o.wrapS=o.wrapT=es,o.anisotropy=4,o}const Ui=768,Fc=new Uint8Array(Ui*Ui),Ys=new as(Fc,Ui,Ui,qr);Ys.magFilter=Fe;Ys.minFilter=kn;Ys.generateMipmaps=!0;Ys.needsUpdate=!0;function An(i,t,e){const n=Ui/18,s=e*n,o=(i+9)*n-.5,r=(t+9)*n-.5;for(let a=Math.max(0,Math.ceil(r-s));a<=Math.min(Ui-1,r+s);a++)for(let c=Math.max(0,Math.ceil(o-s));c<=Math.min(Ui-1,o+s);c++){const l=Math.max(0,1-((c-o)**2+(a-r)**2)/(s*s)),h=a*Ui+c;Fc[h]=Math.max(Fc[h],Math.round(255*l*l))}}const Oo=i=>-4.06+1.57*Gt.smoothstep(i,1.38,4)-.53*Gt.smoothstep(i,4,6.65);function Ni(i,t){return Math.max(Math.abs(t-Oo(i))-.81,1.32-i,i-6.45)}const Tw=`
float trailDistance(vec2 p){
  float z=-4.06+1.57*smoothstep(1.38,4.00,p.x)-.53*smoothstep(4.00,6.65,p.x);
  return max(abs(p.y-z)-.81,max(1.32-p.x,p.x-6.45));
}`,ul=(i,t)=>i>1.6&&i<3.17&&t<-4.13&&t>-5.98;function _w(i){const t=[],e=[],n=[],s=[-1,-.89,-.12,0,.12,.89,1];for(let r=0;r<=14;r++){const a=1-(1-r/14)**1.55,c=a*i,l=.137*(.45+.55*Math.sin(Math.PI*a*.72))*Math.sqrt(1-a**7);s.forEach((h,f)=>{const u=l*(.25*h*h+.095*Math.cos(Math.PI*h*1.6));t.push(l*h,Math.sin(c)/i+u*Math.sin(c),(1-Math.cos(c))/i-u*Math.cos(c));const d=Math.abs(h)===1||h===0,p=(.26+1.05*Math.sqrt(a))*(d?1.23:1);if(e.push(p*(.72+a*.46),p,p*.86),r&&f){const E=r*7+f;n.push(E-8,E-1,E,E-8,E,E-7)}})}const o=new xe;return o.setAttribute("position",new zt(t,3)),o.setAttribute("color",new zt(e,3)),o.setIndex(n),o.computeVertexNormals(),o}function Pw(i,t,e,n,s){const o=new ee({vertexColors:!0,side:Te,roughness:.64});o.onBeforeCompile=h=>{h.fragmentShader=h.fragmentShader.replace("#include <opaque_fragment>",`
      outgoingLight+=diffuseColor.rgb*vec3(.25,.18,.02);
      #include <opaque_fragment>`)};const r=[1.33,2.12,3.01].map(h=>{const f=new an(_w(h),o,1800);return f.count=0,i.add(f),f}),a=new Me,c=new It;function l(h,f,u){if(Ni(h,f)<.28||ss(h,f)||gi(h,f,.23)||e(h,f)<.035||Math.abs(h-n(f))<1.25)return;const d=ul(h,f)||cs(h,f)<.2+u*.4;d||An(h,f,u*.67);const p=t(h,f)-.028,E=.233+.069*s(),g=s()*6.28;for(let A=0;A<14;A++){const M=r[Math.floor(A/5)];if(M.count>=1800)continue;const S=A*2.4+g,v=u*(.68+s()*.45);a.position.set(h+Math.sin(S)*v*.1,p,f+Math.cos(S)*v*.1),a.scale.set(v*(.53+s()*.52),v,v),a.rotation.set(s()*.29,S,s()*.27-.135,"YXZ"),a.updateMatrix(),c.setHSL(E+s()*.024,.61+s()*.2,.28+s()*.116),!d&&(M.setMatrixAt(M.count,a.matrix),M.setColorAt(M.count++,c))}}for(const[h,f,u]of[[2.32,-1,.9],[1.93,-1,.6],[1.15,1,.53],[-.31,-1,.46],[-1.5,1,.32],[-3.6,-1,.71],[-4.7,1,.38],[2.13,1,.38]])l(n(h)+f*1.42,h,u);for(let h=0;h<140;h++){const f=s()*11-6,u=h%3===0?n(f)+(s()<.5?-1:1)*(1.35+s()*.32):s()*11-5,d=.15+s()**2*.55;Math.abs(u-n(f))<1.88&&f>-.9||(l(u,f,d),l(u+.18,f+.12,d*.6),l(u-.23,f-.08,d*.52))}}function fl(i,t,e,n=16500){const s=new xe,o=[],r=[],a=[],c=t.geometry.attributes.position,l=t.geometry.index,h=new oe,f=new It,u=new O,d=u.clone(),p=u.clone(),E=u.clone(),g=u.clone(),A=new $t,M=new O;for(let w=0;w<t.count;w++){t.getMatrixAt(w,h),t.getColorAt(w,f),A.getNormalMatrix(h);const C=h.getMaxScaleOnAxis();for(let m=0;m<C*C*n;m++){const x=3*Math.floor(e()*(l.count/3));u.fromBufferAttribute(c,l.getX(x)),d.fromBufferAttribute(c,l.getX(x+1)),p.fromBufferAttribute(c,l.getX(x+2));const P=Math.sqrt(e()),D=e();if(E.copy(u).multiplyScalar(1-P).addScaledVector(d,P*(1-D)).addScaledVector(p,P*D),E.y<.03)continue;M.copy(E).applyNormalMatrix(A);const B=E.clone().applyMatrix4(h),R=Math.min(C*.09,.019)*(.48+.61*e());g.set(e()-.5,e()-.5,e()-.5).cross(M).normalize().multiplyScalar(R*.22),u.copy(B).add(g),d.copy(B).sub(g),p.copy(B).addScaledVector(M,R),p.x+=R*.32*Math.sin(B.z*27+B.x*19),o.push(...u.toArray(),...d.toArray(),...p.toArray());for(const F of[.74,.74,1.06+e()*.17])r.push(f.r*F,f.g*F,f.b*F),a.push(M.x,M.y,M.z)}}s.setAttribute("normal",new zt(a,3)),s.setAttribute("position",new zt(o,3)),s.setAttribute("color",new zt(r,3));const S=new ee({vertexColors:!0,side:Te,roughness:1});S.onBeforeCompile=w=>{w.fragmentShader=w.fragmentShader.replace("#include <normal_fragment_begin>",`
      #include <normal_fragment_begin>
      normal*=faceDirection;`)};const v=new Zt(s,S);v.userData.fibres=!0,i.add(v)}const ge=O;function Uw(i,t,e,n,s){const o=[],r=Nn({color:"#88a63b"});function a(L,H){const N=new Pe(L);return o.push(new dn(N,72,H,18,!1)),N}function c(L,H,N){const b=new an(L,H,N);b.count=0,i.add(b);const V=new oe;return{mesh:b,put(Y,nt,ut,Z=new Be){b.setMatrixAt(b.count,V.compose(Y,Z,nt)),b.setColorAt(b.count++,new It(ut))}}}const l=c(Sw(),Xh(!1),128),h=new ge(-2.37,t(-2.37,.02)-.026,.02);An(h.x,h.z,.37);const f=new ge(0,1,0);function u(L,H,N,b){const V=(ut,Z)=>h.clone().add(new ge(L*ut,N*Z,H*ut)),Y=a([h,V(.14,.5),V(.48,.91),V(.79,1),V(.97,.88),V(1,.72),V(.94,.67),V(.91,.74)],.009),nt=new ge(-H,0,L).normalize();for(let ut=0;ut<13;ut++){const Z=ut/12,at=.125+.69*Z+.006*Math.sin(ut*1.85),ct=Y.getTangentAt(at),T=nt.clone().cross(ct).normalize();for(const I of[-1,1]){const J=nt.clone().multiplyScalar(I).addScaledVector(ct,.39+.7*Z).addScaledVector(f,-.54+.15*Z).normalize(),ot=J.clone().cross(T).normalize(),$=new Be().setFromRotationMatrix(new oe().makeBasis(ot,J,ot.clone().cross(J)));$.multiply(new Be().setFromAxisAngle(f,.16*Math.sin(2*ut+L*7)*I));const z=(.8+.28*Math.sin(Z*3.6))*(1-.59*Z**3)*(1+.078*Math.sin(2.3*ut+I+L));l.put(Y.getPointAt(at+.007*I),new ge(.077,.188,.177).multiplyScalar(z),b,$)}}}u(.53,-.24,.46,"#6f9f62"),u(-.14,-.42,.39,"#568947"),u(.56,.31,.31,"#a4c647"),u(-.19,.25,.235,"#82aa42");const d=c(Bw(),Xh(!0),3),p=c(new pe(1,22,14),Nn(),16),E=new ge(-2.55,t(-2.55,-.16)-.03,-.16);An(E.x,E.z,.23);for(const[L,H,N,b]of[[-.15,.12,.59,.87],[.267,-.06,.75,.91],[.035,.155,.68,1.05]]){const V=(Z,at)=>E.clone().add(new ge(L*Z,N*at,H*Z)),Y=V(1,1);a([E,V(.05,.45),V(.26,.91),V(.55,1.075),V(.84,1.08),Y],.011*b);const nt=new Be().setFromEuler(new Bn(-.13,L*6,L*1.42)),ut=(Z,at,ct)=>new ge(Z,at,ct).multiplyScalar(b).applyQuaternion(nt).add(Y);p.put(Y,new ge(.034,.026,.034).multiplyScalar(b),"#799727",nt),d.put(ut(0,-.091,0),new ge(.094,.172,.094).multiplyScalar(b),"#ffcd28",nt);for(let Z=0;Z<3;Z++)p.put(ut(.02*Math.cos(Z*2.1),-.155,.02*Math.sin(Z*2.1)),new ge(.011,.024,.011),"#f39b12",nt)}const g=c(new pe(1,14,10),Nn({roughness:.63}),96),A=c(new pe(1,16,10),Nn(),16);for(const[L,H,N]of[[-.415,1.42,4],[-.205,1.31,3],[.27,1.32,3],[.7,1.38,5]])for(let b=0;b<N;b++){const V=L+.063*(b-N*.5),Y=e(V)+H+.048*Math.sin(4*b+L),nt=new ge(Y,t(Y,V)-.016,V),ut=.74+.22*Math.cos(9*V+b*2.4),Z=nt.clone().add(new ge(-.025,.12+.084*ut,.028*Math.sin(b)));a([nt,nt.clone().lerp(Z,.53).add(new ge(.013,0,0)),Z],.0032);const at=new Be().setFromEuler(new Bn(.35+.3*Math.cos(b*4),0,.24+.3*Math.sin(b)));A.put(Z,new ge(.016,.013,.016).multiplyScalar(ut),"#ffae35",at);for(let ct=0;ct<6;ct++){const T=ct*Math.PI/3+b,I=at.clone().multiply(new Be().setFromAxisAngle(f,T)),J=new ge(0,.006,.024).multiplyScalar(ut).applyQuaternion(I).add(Z);I.multiply(new Be().setFromAxisAngle(new ge(1,0,0),-.31-.13*Math.sin(5*T))),g.put(J,new ge(.014,.009,.023).multiplyScalar(ut),ct%2?"#fff7d8":"#ffeac7",I)}}i.add(new Zt(sn(o),r)),o.forEach(L=>L.dispose());const M=new pe(1,32,20),S=M.attributes.position;for(let L=0;L<S.count;L++){const H=S.getX(L),N=S.getY(L),b=S.getZ(L),V=1+.064*Math.sin(4*H+b)*Math.cos(3*N-2*b)+.026*Math.cos(7*b+3*H);S.setXYZ(L,V*H,V*N,V*b)}M.computeVertexNormals();const v=c(M,new ee({roughness:.86,map:n,bumpMap:n,bumpScale:.009}),48),w=c(M,new ee({roughness:1,map:n,bumpMap:n,bumpScale:.003}),28);for(let L=0;L<13;L++){const H=-1.14+L*.164,N=-1.89+.29*H+.065*Math.sin(L*2.4),b=.108+.115*s(),V=t(N,H);An(N,H,b*1.9),v.put(new ge(N,V-.024,H),new ge(b*1.15,b*.83,b),["#d7b59c","#eee0bf","#c6a995"][L%3]),L%3!==1&&w.put(new ge(N-.066,V+b*.48,H-.015),new ge(b*.99,b*.61,b*.92),L%2?"#88a331":"#9baa36");for(let Y=0;Y<2;Y++){const nt=N+.14+s()*.22,ut=H+.11*s(),Z=.046+s()*.109;v.put(new ge(nt,t(nt,ut),ut),new ge(Z,Z*.75,Z),"#e1c8b3")}}for(let L=0;L<16;L++){if(L%4===2||L%4===3)continue;const H=-.93+.105*L,N=e(H)+1.35+.18*s(),b=.059+s()*.064;gi(N,H,b*.65)||(w.put(new ge(N,t(N,H)-.024,H),new ge(b,b*.56,b*.99),L%2?"#839e32":"#9caf3c"),An(N,H,b*1.5))}for(const[L,H,N]of[[-.42,1.58,.138],[-.32,1.43,.105],[.17,1.39,.126],[.55,1.47,.164],[.73,1.52,.11]]){const b=e(L)+H;w.put(new ge(b,t(b,L)+.007,L),new ge(N,N*.78,N*.91),N>.13?"#88a139":"#a8b949"),An(b,L,N*1.36)}const C=c(new pe(1,7,5),Nn({roughness:.97}),4480),m=new oe,x=new ge;for(let L=0;L<w.mesh.count;L++){w.mesh.getMatrixAt(L,m);const H=m.getMaxScaleOnAxis();for(let N=0;N<160;N++){const b=2.39996*N+L,V=(N+.5)/160,Y=Math.sqrt(1-V*V),nt=Y*Math.cos(b),ut=Y*Math.sin(b),Z=1+.064*Math.sin(4*nt+ut)*Math.cos(3*V-2*ut)+.026*Math.cos(7*ut+3*nt);x.set(nt,V,ut).multiplyScalar(Z-.012).applyMatrix4(m);const at=H*(.042+.035*s());C.put(x,new ge(at,at*.86,at),["#899f35","#8da436","#839432"][N%3])}}C.mesh.userData.fibres=!0,fl(i,w.mesh,s,138e3);const P=new We(1,1,1,4),D=P.attributes.position,B=new rn(new Float32Array(D.count*3),3);for(let L=0;L<D.count;L++){const H=D.getY(L)+.5;D.setXYZ(L,D.getX(L)*(1-.97*H*H),H-.17*H**3,.44*H*H),P.attributes.normal.setXYZ(L,0,.97,.24),B.setXYZ(L,.33+.92*H,.47+.69*H,.38+.46*H)}P.setAttribute("color",B);const R=new ee({vertexColors:!0,side:Te,roughness:1});R.onBeforeCompile=L=>{L.fragmentShader=L.fragmentShader.replace("#include <normal_fragment_begin>",`
      #include <normal_fragment_begin>
      normal*=faceDirection;`).replace("#include <opaque_fragment>",`
      float fringe=1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.);
      outgoingLight+=sqrt(diffuseColor.rgb)*vec3(.22,.20,.11)*fringe*fringe;
      #include <opaque_fragment>`)};const F=new an(P,R,32e3);F.count=0;const y=new Me,U=new It;for(let L=0;L<F.instanceMatrix.count;L++){const H=-.92+s()*1.83,N=e(H)+1.225+s()*.675,b=t(N,H);if(b<.16||gi(N,H,.025+.065*s()))continue;const V=Math.sin(N*26-H*12)*Math.cos(H*22+N*12),Y=.061+.021*V+.029*s();y.position.set(N,b-.014,H),y.rotation.y=1.4*Math.sin(N*12+H*15)+3.1*s(),y.scale.set(.004+.004*s(),Y,Y*(.64+.55*s())),y.updateMatrix(),F.setMatrixAt(F.count,y.matrix),U.setHSL(.214+.016*V+.015*s(),.61,.193+.061*s()+.032*V),F.setColorAt(F.count++,U)}F.userData.fibres=!0,i.add(F)}class Fw{level=0;elapsed=0;frames=0;headroom=0;reset(){this.elapsed=this.frames=this.headroom=0}sample(t,e){if(!e||t<=0||t>500)return this.reset(),!1;if(this.frames++,this.elapsed+=t,this.elapsed<1800||this.frames<12)return!1;const n=this.elapsed/this.frames;if(this.elapsed=this.frames=0,this.headroom=n<21?this.headroom+1:0,n>38&&this.level<2)this.level++;else if(this.headroom>=4&&this.level>0)this.level--;else return!1;return this.reset(),!0}ratio(t,e,n,s){const o=Math.sqrt((s?95e4:23e5)/(t*e)),r=Math.max(n,s?1:1.25),a=Math.min(r,s?1.45:1.55)*[1,.84,.7][this.level];return Math.min(Math.max(1,a),o*[1,.92,.8][this.level])}}function Lw(i,t){if(!("getInternalformatParameter"in i))return 0;const e=o=>i.getInternalformatParameter(i.RENDERBUFFER,o,i.SAMPLES)??new Int32Array,n=e(i.RGBA16F),s=e(i.DEPTH_COMPONENT24);for(const o of t?[2,4]:[4,2])if(n.includes(o)&&s.includes(o))return o;return 0}const vn={value:!1};async function Iw(){const{default:i}=await Kn(async()=>{const{default:e}=await import("./bounce-Drc35uM7.js");return{default:e}},[],import.meta.url),t=await new ol().loadAsync(i);return t.flipY=!1,t.generateMipmaps=!1,t.minFilter=Fe,t}const Ow=`
uniform sampler2D studioAtlas;
uniform bool studio;
vec3 studioLayer(vec2 p,float i){
  vec2 tile=vec2(mod(i,8.),8.+floor(i/8.));
  vec2 uv=(tile+clamp(p,vec2(.00625),vec2(.99375)))/vec2(8.,12.);
  vec3 rgb=texture2D(studioAtlas,uv).rgb;
  return 1.5*rgb*rgb;
}
vec4 studioBounce(vec3 point,vec3 n,bool explorer){
  vec3 q=point+n*.115;
  vec2 p=vec2(q.x,-q.z)/16.+.5;
  float h=clamp((q.y+.4)*5.-.5,0.,31.);
  vec3 low=studioLayer(p,floor(h)),high=studioLayer(p,ceil(h));
  vec3 bounce=mix(low,high,fract(h));
  vec2 uv=vec2(point.x,-point.z)/26.+.5;
  vec4 ground=texture2D(studioAtlas,clamp(uv,.001,.999)*vec2(1.,2./3.));
  // The ground atlas stores irradiance on the terrain itself. Moving
  // clothing samples only the 3D light volume, even close to the floor.
  float turf=explorer?0.:(1.-smoothstep(.48,.95,point.y))*smoothstep(.32,.9,n.y);
  float facingFloor=smoothstep(-.6,.94,-n.y);
  // Preserve the local hue measured by Cycles. Neutral light stays neutral,
  // while grass, paving and timber spill more color onto adjacent surfaces.
  float energy=dot(bounce,vec3(.2126,.7152,.0722));
  vec3 spill=max(vec3(0.),mix(vec3(energy),bounce,1.08));
  vec3 reflected=spill*mix(.64,1.29,facingFloor);
  float visibility=clamp((ground.a-.35)/.65,0.,1.);
  return vec4(mix(reflected,1.5*ground.rgb*ground.rgb,turf),mix(1.,visibility,turf));
}`;function Nw(i,t,e){i.color.set("#ffe4c7"),i.intensity=5.35,i.shadow.radius=10,i.shadow.intensity=.965,t.color.set("#d6e8ff"),t.intensity=.56,e.environmentIntensity=.43}const dl=`
vec3 studioShoulder(vec3 c){
  vec3 excess=max(c-.46,vec3(0.));
  return min(c,vec3(.46))+.54*excess/(.54+excess);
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
  c*=mix(vec3(1.025,1.012,1.),vec3(.945,.968,1.04),low);
  c+=vec3(.002,.0025,.004)*low;
  c*=1.035-.066*smoothstep(.08,.48,dot(uv-.5,uv-.5));
  float hi=max(max(c.r,c.g),c.b);
  vec3 preserve=c*(studioShoulder(vec3(hi)).r/max(hi,.0001));
  return mix(preserve,studioShoulder(c),.62);
}`;function kw(i){const t=new Set;i.traverse(e=>{if(!(e instanceof Zt)||!e.material.isMeshStandardMaterial||t.has(e.material))return;const n=e.material;t.add(n),n.userData.explorer=!0;const s=n.onBeforeCompile,o=n.customProgramCacheKey();n.customProgramCacheKey=()=>o+"-explorer",n.onBeforeCompile=(r,a)=>{s.call(n,r,a),r.uniforms.coatDye={value:n.userData.coat?.87:1},r.fragmentShader=dl+`
uniform float coatDye;
`+r.fragmentShader.replace("#include <color_fragment>",`
          #include <color_fragment>
          if(studio)diffuseColor.rgb*=coatDye;`).replace("#include <opaque_fragment>",`
        if(studio){
          #if NUM_DIR_LIGHTS > 0
            // Restrict the warm edge to the side facing the morning sun.
            float edgeLight=1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.);
            float facingSun=smoothstep(.02,.75,dot(normal,directionalLights[0].direction));
            outgoingLight+=vec3(.16,.125,.078)*edgeLight*edgeLight*facingSun;
          #endif
          outgoingLight=studioPrint(outgoingLight,vec2(.5));
        }
        #include <opaque_fragment>`)}})}function Zi(i,t,e){const n=.86*i-.74*t-.33*e;return .64*Math.sin(n)+.26*Math.sin(1.74*n+.38*e)+.1*Math.sin(2.4*i+.65*t)}function Gw(i,t){const e=document.createElement("canvas");e.width=e.height=256;const n=e.getContext("2d");n.beginPath(),n.moveTo(9,136),n.bezierCurveTo(24,88,188,-24,233,18),n.bezierCurveTo(260,53,206,119,150,142),n.bezierCurveTo(230,209,140,267,85,241),n.bezierCurveTo(47,225,18,180,9,136),n.closePath();const s=n.createRadialGradient(0,139,10,0,139,233);s.addColorStop(0,"#56354a"),s.addColorStop(.46,i),s.addColorStop(.85,t),s.addColorStop(1,"#633458"),n.fillStyle=s,n.fill(),n.clip(),n.strokeStyle="#492f52",n.lineWidth=23,n.stroke(),n.lineWidth=3,n.strokeStyle="#452e5366";for(const[c,l]of[[220,14],[237,56],[201,107],[158,143],[181,199],[110,248],[70,242]])n.beginPath(),n.moveTo(12,137),n.quadraticCurveTo(c*.62,136+(l-136)*.23,c,l),n.stroke();for(const[c,l,h]of[[180,48,16],[201,72,8],[173,99,5],[127,205,12],[91,220,5]])n.fillStyle="#fff3c1",n.beginPath(),n.arc(c,l,h,0,Math.PI*2),n.fill();const o=new Vs(e);o.colorSpace=Ye;const r=new We(.105,.129,10,8),a=r.attributes.position;for(let c=0;c<a.count;c++){const l=r.attributes.uv.getX(c);a.setXYZ(c,.105*l,.014*l*l,-a.getY(c))}return r.computeVertexNormals(),new Zt(r,new ee({map:o,alphaTest:.42,side:Te,roughness:.77,emissive:i,emissiveIntensity:.12}))}function Hw(i,t,e){const n=[["#76dbf2","#2483ca"],["#ffbe53","#fb6549"],["#d6a6ff","#9267e7"]],s=new ee({color:"#40293d"}),o=n.map(([h,f],u)=>{const d=new je,p=Gw(h,f),E=p.clone();E.scale.x=-1;const g=new Zt(new pe(1,12,8),s);g.scale.set(.008,.008,.044),d.add(g,p,E),i.add(d);const[A,M]=[[-5.13,1.35],[-1.94,.5],[2.6,-2.15]][u],v=t.slice().sort((x,P)=>Math.hypot(x.x-A,x.z-M)-Math.hypot(P.x-A,P.z-M))[0].clone();v.y+=.028;const w=u===0?1:-1,C=(x,P,D)=>v.clone().add(new O(w*x,P,D)),m=new Pe([v,C(.12,.34,.02),C(.37,.62,-.42),C(.61,.48,-.96),C(.24,.64,-1.34),C(.05,.48,-.95),C(-.08,.38,-.27),C(.03,.18,.09),v]);return{root:d,right:p,left:E,route:m,perch:v}}),r=new xe,a=78,c=new zt(new Float32Array(a*3),3);r.setAttribute("position",c);const l=new o0(r,new zn({transparent:!0,depthWrite:!1,blending:_r,uniforms:{...e,studio:vn},vertexShader:`varying float shine;
      uniform highp sampler2DShadow sunDepth;
      uniform mat4 sunMatrix;
      uniform bool studio;
      void main(){
        vec4 p=modelViewMatrix*vec4(position,1.);
        gl_Position=projectionMatrix*p;
        gl_PointSize=clamp(12./max(.6,-p.z),1.,5.);
        vec3 uvz=(sunMatrix*vec4(position,1.)).xyz;
        float lit=texture(sunDepth,clamp(uvz,vec3(.001),vec3(.999)));
        if(studio)gl_PointSize*=.73+.18*lit;
        shine=(studio?.027+.369*lit:1.)*(.26+.23*sin(position.y*9.+position.x*7.))*smoothstep(.65,2.,-p.z)*(1.-smoothstep(5.,11.,-p.z));
      }`,fragmentShader:`varying float shine;
      uniform bool studio;
      void main(){
        float r=length(gl_PointCoord-.5);
        float falloff=studio?exp(-18.*r*r)*(1.-smoothstep(.36,.5,r)):1.-smoothstep(.06,.5,r);
        gl_FragColor=vec4(1.,.88,.51,shine*falloff);
      }`}));return l.frustumCulled=!1,i.add(l),h=>{o.forEach(({root:f,right:u,left:d,route:p,perch:E},g)=>{const A=13.8+2.1*g,M=(h+[2.5,8.2,11.6][g])%A,S=Gt.clamp(Gt.smootherstep(M,.8,A-3),0,1),v=Gt.smoothstep(M,.5,1.8)*(1-Gt.smoothstep(M,A-4,A-2.65)),w=p.getTangentAt(S);f.position.copy(p.getPointAt(S)),f.position.x+=v*.09*Zi(h,E.x,E.z),f.position.y+=v*.034*Math.sin(h*4.3+g),f.rotation.set(v*w.y*.38,Math.atan2(-w.x,-w.z),v*.17*Math.sin(3*h+g),"YXZ"),u.rotation.z=Gt.lerp(.94+.17*Math.sin(h*2+g),.43+.82*Math.sin(34*h+2*Math.sin(4*h)+g),v),d.rotation.z=-u.rotation.z});for(let f=0;f<a;f++){const u=f*2.39996,d=h*(.18+.04*Math.sin(f))+u,p=-1.5+4.3*Math.sin(u),E=-1.65+4.1*Math.cos(u*1.39);c.setXYZ(f,p+.36*Math.sin(d)+.16*Zi(h,p,E),.61+2.55*(f*.618%1)+.18*Math.cos(d*2),E+.27*Math.cos(d))}c.needsUpdate=!0}}function zw(i,t,e){const n=new We(1,1,1,4),s=n.attributes.position;for(let f=0;f<s.count;f++){const u=s.getY(f)+.5;s.setXYZ(f,s.getX(f)*.008*(1-u*u),u*.08,u*u*.019)}const o=1400,r=new an(n,new Li({side:Te}),o+720);r.material.onBeforeCompile=f=>{f.uniforms.studio=vn,f.vertexShader=`varying float bladeHeight;
`+f.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      bladeHeight=uv.y;`),f.fragmentShader=`uniform bool studio; varying float bladeHeight;
`+f.fragmentShader.replace("#include <opaque_fragment>",`
      if(studio){
        vec3 root=vec3(.123,.182,.031);
        vec3 tip=min(outgoingLight,vec3(.329,.443,.085));
        outgoingLight=mix(root,tip,smoothstep(.0,1.,bladeHeight)*.79);
      }
      #include <opaque_fragment>`)};const a=new Me,c=new It,l=[[-5.35,1.22],[-1.81,1.24],[-5.56,.14],[-2.12,.24],[2.45,-2.02],[3.75,-1.07],[-5.4,2.13]],h=Array.from({length:r.count},(f,u)=>{if(u>=o){const S=-.455+1.275*(u*.618034%1),v=e(S)+1.24+.36*(u*.414214%1),w=Math.sin(v*26-S*12)*Math.cos(S*22+v*12);return r.setColorAt(u,c.setHSL(.221+.013*w,.56,.265+.038*w)),{x:v,z:S,y:t(v,S)-.009,a:u*2.39996,size:.98+.22*w+.12*Math.cos(u)}}const[d,p]=l[u%l.length],E=u*2.39996,g=.29*Math.sqrt(u*.4142%1),A=d+.71*g*Math.cos(E),M=p+g*Math.sin(E);return r.setColorAt(u,c.setHSL(.199+.021*Math.sin(u*3),.54,.35+.074*Math.cos(u*.83))),{x:A,z:M,y:t(A,M)-.012,a:E,size:.78+.28*Math.sin(u*3.7)}});return r.instanceMatrix.setUsage(Ad),i.add(r),f=>{h.forEach(({x:u,y:d,z:p,a:E,size:g},A)=>{a.position.set(u,d,p),a.scale.setScalar(g),a.rotation.set(.18*Math.sin(E),E,-.29*Zi(f,u,p)+.19*Math.cos(E),"ZXY"),a.updateMatrix(),r.setMatrixAt(A,a.matrix)}),r.instanceMatrix.needsUpdate=!0}}function Vw(i){i.onBeforeCompile=t=>{t.uniforms.studio=vn,t.uniforms.frondSun={value:mn},t.vertexShader=`varying vec3 frondNormal,frondEye;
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
      #include <opaque_fragment>`)}}const wf=`
  vec2 stoneUV=probePosition.xz+probePosition.y*vec2(.36,.77);
  vec3 mineral=texture2D(map,stoneUV*1.97).rgb;
  float flour=texture2D(map,stoneUV*.57).g;
  float vein=sin(stoneUV.x*15.+stoneUV.y*24.+flour*12.+mineral.r*5.);
  float seam=smoothstep(.78,1.,vein)*(1.-smoothstep(.025,.22,fwidth(vein)));
  diffuseColor.rgb*=clamp(vec3(1.)+.65*(mineral-vec3(.86,.84,.81))+
    .48*(flour-.84)+vec3(.05,.045,.035)*seam,vec3(.76),vec3(1.18));
`;function Jw(i){i.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("#include <map_fragment>",`
        #include <map_fragment>
        float damp=0.,polish=0.;
        if(studio){
          ${wf}
          polish=smoothstep(.69,.98,mineral.g*.62+flour*.38);
          float shore=probePosition.y+.12+.018*(flour-.75)+.012*sin(stoneUV.x*16.);
          damp=1.-smoothstep(.01,.145,shore);
          diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.84,.59,.47),.27);
          diffuseColor.rgb*=mix(vec3(1.08,1.026,1.02),vec3(.49,.61,.63),damp);
        }`).replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        if(studio)roughnessFactor=mix(.68-.23*polish,.215,damp);`)}}function Yw(i,t,e,n){i.color.set(n?"#ffe7cb":"#fff1db"),i.intensity=n?4.65:3.89,i.shadow.radius=n?7.6:4.6,i.shadow.intensity=n?.96:.92,t.color.set(n?"#d8e6ff":"#ffeddf"),t.intensity=n?.88:.94,e.environmentIntensity=n?.71:.61}const Mf=`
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
}`;function Lc(i,t,e){const n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"));const s=new Vs(n);return s.colorSpace=Ye,s.anisotropy=4,s}function xf(){return Lc(128,256,i=>{const t=i.createLinearGradient(0,0,128,0);t.addColorStop(0,"#fffedc"),t.addColorStop(.18,"#edf0d6"),t.addColorStop(.49,"#e2e9ca"),t.addColorStop(.51,"#f9f9dd"),t.addColorStop(.84,"#edf0d6"),t.addColorStop(1,"#fffedc"),i.fillStyle=t,i.fillRect(0,0,128,256);const e=i.createLinearGradient(0,0,0,256);e.addColorStop(0,"#fff4ba08"),e.addColorStop(.55,"#4662240c"),e.addColorStop(1,"#24481888"),i.fillStyle=e,i.fillRect(0,0,128,256),i.lineCap="round";for(const n of[-1,1])for(let s=0;s<7;s++){const o=225-s*28,r=54*Math.sin(Math.PI*(s+1)/9);i.beginPath(),i.moveTo(64,o),i.bezierCurveTo(64+n*r*.28,o-5,64+n*r*.83,o-18,64+n*r,o-38),i.strokeStyle="#46622528",i.lineWidth=3,i.stroke(),i.strokeStyle="#ffffb98a",i.lineWidth=1.3,i.stroke()}})}function vf(){return gf(!0)}function bi(i,t,e,n){if(!n.length)return;const s=new an(t,e,n.length),o=new oe;return n.forEach((r,a)=>{s.setMatrixAt(a,o.compose(r.position,r.rotation,r.scale)),s.setColorAt(a,r.color)}),i.add(s),s}const xr=new O(0,1,0);function Yn(i,t,e,n=new Be){return{position:i,scale:new O(...t),color:new It(e),rotation:n}}function Rs(i,t,e,n,s=16){const o=new Pe(t),r=e>.025?22:e>.012?16:9;e>.01&&t.length>=5&&(s=Math.max(s,40));const a=new dn(o,s,e,r,!1);if(e>.025){const l=a.attributes.position;for(let h=0;h<=s;h++){const f=h/s,u=o.getPointAt(f);for(let d=0;d<=r;d++){const p=h*(r+1)+d,E=1.13-.79*f+.44*Math.exp(-16*f),g=new O().fromBufferAttribute(l,p).sub(u).multiplyScalar(E).add(u);l.setXYZ(p,g.x,g.y,g.z)}}a.computeVertexNormals()}const c=new Zt(a,n);return i.add(c),o}function Ww(i,t,e,n){const s=[],o=[],r=[],a=[],c=[],l=[],h=[],f=[],u=Nn({color:"#729338"}),d=Nn({color:"#a6b951"}),p=yo("#b88b47","bark");p.emissive.setHex(3941387);const E=new jc,g=(()=>{let N=7083;return()=>(N=Math.imul(N,1664525)+1013904223>>>0,N/4294967296)})(),A=(N,b)=>new O(N,t(N,b),b),M=(N,b,V,Y)=>N.clone().add(new O(b,V,Y));function S(N,b,V,Y,nt,ut){const Z=new Be().setFromEuler(new Bn(V,b,0,"YXZ"));s.push(Yn(N,[nt,Y,Y*.65],ut,Z))}function v(N,b,V){An(N.x,N.z,b*1.72),r.push(Yn(M(N,0,b*.21,0),[b,b*.58,b*.87],V))}function w(N,b){An(N.x,N.z,b*.76);const V=["#6f942e","#7eaa41","#a5bc55","#51772a"];for(let Y=0;Y<8;Y++){const nt=b*(.74+.25*g());S(M(N,0,.025,0),Y*2.4,.62+g()*.62,nt,nt*(.35+g()*.16),V[Y%4])}}function C(N,b){An(N.x,N.z,b*.76);const V=["#7eae66","#a8c95c","#609966","#9bbb52"];for(let Y=0;Y<4;Y++){const nt=Y*1.57+.31,ut=Math.sin(nt),Z=Math.cos(nt),at=[N,M(N,ut*.12*b,b*.33,Z*.12*b),M(N,ut*.39*b,b*.72,Z*.39*b),M(N,ut*.72*b,b*.8,Z*.72*b),M(N,ut*.81*b,b*.68,Z*.81*b)],ct=Rs(E,at,.015*b,d,32),T=new O(Z,0,-ut);for(let I=0;I<10;I++){const J=.21+I*.079,ot=ct.getTangentAt(J),$=ot.clone().cross(T).normalize();for(const z of[-1,1]){const K=ct.getPointAt(J+.009*z),G=T.clone().multiplyScalar(z).addScaledVector(ot,.38+.51*J).normalize(),tt=G.clone().cross($).normalize(),et=new Be().setFromRotationMatrix(new oe().makeBasis(tt,G,$)),dt=b*(.31-.16*J)*(.88+.13*Math.sin(3*J));o.push(Yn(K,[b*(.127-.032*J),dt,dt*.74],V[Y],et))}}S(ct.getPointAt(.94),nt,1.92,b*.14,b*.073,V[Y])}}function m(N,b){An(N.x,N.z,b*.76);for(let V=0;V<3;V++){const Y=V*2.39+.22,nt=Math.sin(Y),ut=Math.cos(Y),Z=b*(.74+V*.14),at=M(N,nt*.27*b,Z-.085*b,ut*.27*b);Rs(E,[N,M(N,nt*.1*b,Z*.49,ut*.1*b),M(N,nt*.19*b,Z,ut*.19*b),M(N,nt*.255*b,Z-.016*b,ut*.255*b),at],.019*b,u,32);const ct=new Be().setFromEuler(new Bn(.12,Y,-.14+V*.08));c.push(Yn(at,[b*.052,b*.042,b*.052],"#83a43c",ct));const T=new O(0,-b*.103,0).applyQuaternion(ct).add(at);a.push(Yn(T,[b*.126,b*.226,b*.126],V%2?"#ffc535":"#ffd740",ct))}w(N,b*.56)}function x(N,b){An(N.x,N.z,b*.76);for(let V=0;V<5;V++){const Y=V*2.4,nt=N.x+Math.cos(Y)*b*.29,ut=N.z+Math.sin(Y)*b*.29;if(Math.abs(nt-n(ut))<1.23||e(nt,ut)<-.09)continue;const Z=A(nt,ut),at=M(Z,.015,b*(.21+g()*.2),.01),ct=.35+g()*.5,T=new Be().setFromEuler(new Bn(ct,g()*2-1,0,"YXZ"));Rs(E,[Z,Z.clone().lerp(at,.48),at],.008*b,u,5),h.push(Yn(at,[b*.046,b*.028,b*.046],"#ffb62b",T));for(let I=0;I<5;I++){const J=I*Math.PI*.4+Y,ot=new O(Math.cos(J)*b*.064,b*.002,Math.sin(J)*b*.064).applyQuaternion(T).add(at),$=T.clone().multiply(new Be().setFromAxisAngle(xr,-J)).multiply(new Be().setFromAxisAngle(new O(0,0,1),.29));l.push(Yn(ot,[b*.053,b*.018,b*.042],V%2?"#fff6d3":"#fff9e7",$))}}}function P(N,b){An(N.x,N.z,b*.76);const V=Math.atan2(-3.54-N.x,4.25-N.z)+.36*(g()-.5),Y=(at,ct,T=0)=>new O(at,ct,T).multiplyScalar(b).applyAxisAngle(xr,V).add(N),nt=Rs(E,[Y(0,-.08),Y(-.09,.29),Y(.03,.71),Y(-.06,1.01),Y(.07,1.22)],.084*b,p,26),ut=["#a8d363","#8bc99d","#d8e883","#69b689","#b0d975"];for(let at=0;at<4;at++){const ct=at*Math.PI*.5;Rs(E,[Y(0,.22),Y(.13*Math.cos(ct),.065,.13*Math.sin(ct)),Y(.29*Math.cos(ct),-.065,.29*Math.sin(ct))],.047*b,p)}for(const at of[-1,1]){const ct=at===1?.41:.25,T=nt.getPoint(ct),I=at*(.55+.12*g()),J=ct+.52,ot=[T,Y(I*.32,ct+.18),Y(I*.59,J-.12)];for(let z=0;z<=26;z++){const K=z*.27,G=.23-.0075*z;ot.push(Y(I-at*G*Math.cos(K),J+G*Math.sin(K),.04*Math.sin(K)))}const $=Rs(E,ot,.048*b,p,56);for(let z=0;z<7;z++){const K=z*.48,G=$.getPoint((2+z*1.75)/28);S(G,V+at*(z%2?.84:2.35),.54+K*.37,b*(.38-.016*z),b*.2,ut[z%5])}}for(let at=0;at<15;at++){const ct=at>8,T=b*(ct?.54:.67)*(.87+g()*.24);S(nt.getPoint(ct?.99:.89),V+2.4*at,ct?.85+g()*.29:1.42+g()*.34,T,T*.95,ut[at%5])}const Z=["#a6ce87","#8dcaac","#c6df8d","#e0b5df","#dec2ed"];for(let at=0;at<11;at++){const ct=V+at*2.4,T=b*(.44+.14*Math.cos(at*13.7));S(nt.getPoint(.825),ct,1.84+.13*Math.sin(at),T,T*.94,Z[at*3%5])}w(N,b*.38)}C(A(-2.36,1.24),.49);for(const[N,b,V]of[[-5.11,2.69,.58],[-5.3,2.52,.75],[-2.24,2.49,.46]])if(e(N,b)>.05&&Math.abs(N-n(b))>1.22)for(let Y=0;Y<6;Y++)S(A(N,b),2.4*Y,.7+.12*Y,V*(1-.052*Y),V*.49,["#539c61","#93b447","#6eba80"][Y%3]);m(A(-5.13,1.28),.61),C(A(-5.24,1.015),.465),w(A(-5.11,2.25),.79);const D=[[-1,2.15,.68,1],[1,1.6,.62,1],[-1,1.82,.59,2],[1,2.1,.63,2],[-1,1.13,.58,2],[1,.38,.57,2],[-1,.21,.32,0],[1,-.51,.51,1],[-1,-.74,.29,0],[1,-2.1,.61,1],[-1,-3.03,.59,2],[1,-4.37,.58,1],[-1,-4.84,.64,0],[1,-5.87,.62,2]];for(const[N,b,V,Y]of D){const nt=n(b)+N*(1.38+.12*g());if(ss(nt,b)||gi(nt,b,.2)||e(nt,b)<.02)continue;const ut=A(nt,b);Y===0?C(ut,V):Y===1?m(ut,V):x(ut,V)}for(const[N,b,V]of[[4.31,1.76,.92],[3.44,-1.44,1.25],[5.84,-4.36,.8],[-5.83,-3.47,1.5],[-5.25,-1.85,1.03],[-2.75,-4.74,1.14],[-5.21,4.12,.85],[1.73,4.99,1.12]])if(Ni(N,b)>.27&&!ss(N,b)&&e(N,b)>.23&&Math.abs(N-n(b))>1.35){const Y=A(N,b);[-5.25,3.44,2.72,-5.83].includes(N)?w(Y,V*.52):P(Y,V),v(M(Y,.28,0,.2),V*.27,"#8da43d")}for(const[N,b,V]of[[2.3,2.09,.79],[2.61,.25,.64],[3.28,-1.24,.37],[1.89,-3.44,.65],[5.83,-4.03,.45],[-5.2,3.25,.58]])if(Ni(N,b)>.44&&!gi(N,b,.3)&&e(N,b)>.02){const Y=A(N,b);C(Y,V),m(A(N+.23,b-.25),V*.87),x(M(Y,-.2,0,.23),V*.84),v(M(Y,.3,0,.17),V*.46,"#6e852c")}for(const[N,b,V]of[[.42,-.53,.29],[.95,-.65,.31]])if(!gi(N,b,.21)&&e(N,b)<-.42){const Y=new O(N,-.1,b);if(f.push(Yn(Y,[V,.017,V*.83],"#8aab48",new Be().setFromAxisAngle(xr,N*6.1))),N===.95){for(let nt=0;nt<15;nt++){const ut=nt*2.4,Z=nt<9?.45:.97,at=nt<9?.069:.036;l.push(Yn(M(Y,Math.cos(ut)*at,.018+.084*Math.sin(Z),Math.sin(ut)*at),[.088,.019,.036],nt%2?"#fff2cf":"#fff9e4",new Be().setFromAxisAngle(xr,-ut).multiply(new Be().setFromAxisAngle(new O(0,0,1),Z))))}h.push(Yn(M(Y,0,.097,0),[.058,.036,.058],"#ffd34f"))}}C(A(-6.47,-.1),.54),x(A(-6.18,.06),.5),m(A(-6.35,.12),.55);for(const N of[p,u,d]){const b=E.children.flatMap(V=>V instanceof Zt&&V.material===N?[V.geometry]:[]);b.length&&i.add(new Zt(sn(b),N));for(const V of b)V.dispose()}const B=new pe(1,13,9),R=Nn(),F=Lc(128,128,N=>{N.fillStyle="#d6dd8c",N.fillRect(0,0,128,128);for(let b=0;b<3600;b++){const V=101+Math.floor(g()*145);N.fillStyle="rgba("+V+","+(V+4)+","+V*.7+",.24)";const Y=g()*128,nt=g()*128;N.beginPath(),N.ellipse(Y,nt,.5+g()*2.3,.5+g()*1.6,0,0,Math.PI*2),N.fill()}}),y=bi(i,new pe(1,24,16),new ee({roughness:.96,map:F}),r);y&&fl(i,y,g);const U=$i(Nn({map:xf()}),"smoothstep(.1,.49,abs(vMapUv.x-.5))");bi(i,vf(),U,s),bi(i,gf(!1),U,o),aw(i,t),bi(i,B,R,c);const L=Nn({vertexColors:!0,side:Te,emissive:16753428,emissiveIntensity:.13});bi(i,cw(),$i(L,".83",!0),a),bi(i,B,$i(Nn(),".78",!0),l),bi(i,B,R,h);const H=Lc(256,256,N=>{const b=N.createRadialGradient(128,128,0,128,128,128);b.addColorStop(0,"#d0df80"),b.addColorStop(.94,"#f5ffce"),b.addColorStop(1,"#fffff0"),N.fillStyle=b,N.fillRect(0,0,256,256),N.strokeStyle="#ffffed";for(let V=0;V<21;V++)N.beginPath(),N.moveTo(128,128),N.lineTo(128+Math.cos(V*.3)*124,128+Math.sin(V*.3)*124),N.stroke()});return bi(i,new Re(1,1,.6,48,1,!1,.27,Math.PI*2-.32),new ee({map:H,roughness:.57}),f),{flowers:h.map(N=>N.position).filter(N=>N.y>.14),padEdges:f.map(N=>new O(N.position.x,N.position.z,N.scale.x*.93))}}function Xw(i,t,e,n,s){const o=Hw(i,n,s),r=vf(),a=[];for(let D=0;D<r.attributes.position.count;D++){const B=r.attributes.uv.getY(D);a.push(.32+.84*B,.42+.68*B,.3+.35*B)}r.setAttribute("color",new zt(a,3));const c=new an(r,new Li({side:Te,map:xf(),vertexColors:!0}),30);Vw(c.material);const l=new Me,h=[[-5.42,2.53,.77],[-1.64,2.13,.72],[-2.03,.35,.43],[1.78,-2.92,.48],[2.17,-1.53,.41]],f=h.map(([D,B])=>new O(D,e(D,B)-.02,B));for(let D=0;D<30;D++)c.setColorAt(D,new It(["#98c666","#73ae64","#c2d757"][D%3]));i.add(c);const u=new We(1,1,8,10),d=u.attributes.position,p=[];for(let D=0;D<d.count;D++){const B=d.getY(D)+.5,R=d.getX(D)*2,F=Math.sin(Math.PI*B)**.56;d.setXYZ(D,.37*R*F,.13*R*R*F+.16*B*B,B-.5),p.push(1,.42+.48*B,.56+.4*B)}const E=new an(u,new Li({vertexColors:!0,side:Te}),8);u.setAttribute("color",new zt(p,3)),E.frustumCulled=!1,i.add(E);const g=Array.from({length:3},()=>new O),A=[[-.87,-.54],[.46,-1.86],[-.18,.43],[-4.83,-.05],[-3.62,-1.43],[2.81,-3.54],[1.96,-4.92],[-4.48,-2.74]],M=A.map(([D,B],R)=>R<3?-.103:e(D,B)+.045),S=document.createElement("canvas");S.width=S.height=96;const v=S.getContext("2d"),w=v.createRadialGradient(48,48,0,48,48,48);w.addColorStop(0,"#fff5c9"),w.addColorStop(.22,"#ffcd65af"),w.addColorStop(.5,"#ff982447"),w.addColorStop(1,"#ff9b3200"),v.fillStyle=w,v.fillRect(0,0,96,96);const C=new Pu({map:new Vs(S),blending:_r,depthWrite:!1});t.updateMatrixWorld(!0);const m=[];t.traverse(D=>{D.name==="seed-lantern"&&m.push(D)});const x=m.map(D=>{const B=new t0(C),R=new je;return R.position.copy(D.localToWorld(new O(0,.22,0))),i.add(R),R.attach(D),B.scale.setScalar(D.scale.x*.49),B.position.copy(D.position),R.add(B),R});function P(D){o(D);for(const B of x){const{x:R,z:F}=B.position;B.rotation.z=.101*Zi(D-.45,R,F)+.029*Math.sin(3.2*D+R),B.rotation.x=.047*Zi(D-.84,R,F)}C.opacity=.53+.055*Math.sin(D*.93);for(let B=0;B<c.count;B++){const R=Math.floor(B/6),F=B%6,y=h[R][2]*(.74+.22*Math.sin(B*4)),U=.107*Zi(D-.055*F,f[R].x,f[R].z)+.016*Math.cos(D*1.77+B);l.position.copy(f[R]),l.rotation.set(.28+.13*F+U,B*2.4,.12+U,"YXZ"),l.scale.set(y*.51,y,y),l.updateMatrix(),c.setMatrixAt(B,l.matrix)}c.instanceMatrix.needsUpdate=!0;for(let B=0;B<E.count;B++){const[R,F]=A[B],y=16+B*.87,U=(D+9+B*5.32)%y,L=Math.max(0,1-U/10),H=Math.max(0,U-10),N=Math.sin(U*1.54+B*2.1);l.position.set(R+L*(.41*N-.48+.23*Zi(D,R,F))+H*.025,M[B]+L*(3.1+.12*N),F+.38*L*Math.cos(U*1.12)+H*.039),l.rotation.set(L*.86*N,U*.48+B,L*.61*Math.sin(U*2+B)),l.scale.setScalar((.087+.015*(B%3))*Gt.smoothstep(U,0,1.8)*Gt.smoothstep(y-U,0,2.8)),l.updateMatrix(),E.setMatrixAt(B,l.matrix),B<3&&g[B].set(R,F,U-10)}E.instanceMatrix.needsUpdate=!0}return P(0),{update:P,rings:g}}const Kw=`
float seaBand(vec2 uv){
  vec2 footprint=fwidth(uv);
  return (noise(uv)-.5)*(1.-smoothstep(.55,2.3,max(footprint.x,footprint.y)));
}
vec3 openWater(vec2 p,vec3 eye,float travel){
  float t=time;
  vec2 drift=vec2(.19,.34)*t;
  float shelf=noise(p*.081)+.38*noise(p*.174);
  float deep=smoothstep(14.,43.,length(p)+8.*(shelf-.65));
  vec2 warp=vec2(noise(p*.18+drift*.32),noise(p*.24-drift*.26))-.5;
  vec2 q=p+warp*.76;
  float swell=seaBand(q*vec2(.26,.52)+drift);
  float crossSea=seaBand(mat2(.8,.6,-.6,.8)*q*vec2(.53,.94)-drift);
  vec2 crest=q+vec2(crossSea,swell)*.34;
  float ripple=seaBand(crest*vec2(1.36,3.8)+vec2(-.35,.81)*t);
  float chop=seaBand(mat2(.92,-.39,.39,.92)*crest*vec2(2.8,6.1)-drift*2.);
  float wave=.57*swell+.44*crossSea+.55*ripple+.31*chop;
  vec3 blue=mix(vec3(.008,.49,.62),vec3(.012,.192,.47),deep);
  blue+=vec3(.008,.082,.061)*(shelf-.65);
  float grazing=pow(1.-clamp(eye.y+.22*wave,0.,1.),5.);
  vec3 water=mix(blue,vec3(.23,.61,.91),.24*grazing);
  water+=vec3(.053,.19,.22)*wave;

  // Reuse the landscape mirror. Reject sky and nearby objects, and break
  // the distant silhouettes into short strokes with the moving surface.
  vec4 clip=mirrorVP*vec4(positionWorld,1.);
  vec2 uv=.5+.5*clip.xy/clip.w+vec2(.021*crossSea,.086*wave);
  vec2 edge=min(uv,1.-uv);
  float z=texture2D(reflectedDepth,uv).r;
  float reflectedZ=mirrorRange.x*mirrorRange.y/(mirrorRange.y-z*(mirrorRange.y-mirrorRange.x));
  float land=step(38.,reflectedZ)*(1.-step(1.,z))*smoothstep(0.,.032,min(edge.x,edge.y));
  vec3 tint=texture2D(reflected,uv).rgb*vec3(.51,.68,.75)+vec3(.004,.046,.115);
  water=mix(water,tint,land*.43*smoothstep(16.,62.,travel));
  float sunward=max(0.,dot(-eye.xz,normalize(sun.xz)));
  float glint=smoothstep(.31,.52,ripple+.58*chop+.29*swell);
  float reflection=pow(sunward,6.);
  vec3 highlight=mix(vec3(.69,.85,.84),vec3(1.,.76,.39),studio?reflection:0.);
  water+=highlight*glint*(.11+.49*reflection);
  return mix(water,distantSea(-eye,vec3(.58,.84,.98)),smoothstep(85.,153.,travel));
}
`,jw={name:"North",top:85,beach:595,bearing:.093,span:.432,distance:100,height:11.2},qw=[{name:"Twin falls",top:12,beach:372,bearing:1.29,span:.48,distance:118,height:15.8},{name:"Palm cay",top:415,beach:602,bearing:3.08,span:.54,distance:105,height:8.4},{name:"West arch",top:632,beach:946,bearing:-1.52,span:.52,distance:122,height:16.3},{name:"Northwest ridge",top:976,beach:1207,bearing:-.294,span:.635,distance:148,height:15.5}];function Zw(i,t,e){const n=new We(1,1,48,1),{position:s,uv:o}=n.attributes,{distance:r,span:a,bearing:c,height:l,beach:h,top:f}=i;for(let d=0;d<s.count;d++){const p=c+(o.getX(d)-.5)*a,E=o.getY(d);o.setY(d,1-(h-E*(h-f))/e),s.setXYZ(d,r*Math.sin(p),Ii+E*l,-r*Math.cos(p))}const u=new Zt(n,t);return u.name=i.name,u}async function jh(i,t,e){const n=await new ol().loadAsync(t);n.colorSpace=Ye,n.anisotropy=4;const s=new Li({map:n,alphaTest:.46,fog:!1});s.onBeforeCompile=o=>{o.vertexShader=`varying vec2 airPath;
`+o.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      airPath=vec2(position.y-(${Ii.toFixed(3)}),distance(position,cameraPosition));`),o.fragmentShader=pl+`
varying vec2 airPath;
`+o.fragmentShader.replace("#include <opaque_fragment>",`
      float coast=1.-smoothstep(0.,1.45,airPath.x);
      float haze=smoothstep(95.,155.,airPath.y);
      outgoingLight=mix(outgoingLight,vec3(.39,.68,.89),.052+.135*haze+.058*coast);
      // Fade the cropped bottom into the same water seen beyond the ocean mesh.
      float y=airPath.x+(${Ii.toFixed(3)})-cameraPosition.y;
      vec3 ray=vec3(sqrt(max(.001,airPath.y*airPath.y-y*y)),y,0.);
      vec3 water=distantSea(ray,vec3(.58,.84,.98));
      float u=vMapUv.x;
      float shore=.17+.075*sin(31.*u)+.052*sin(79.*u)+.024*sin(193.*u);
      float aa=max(.09,fwidth(airPath.x));
      float beach=smoothstep(shore-aa,shore+.32+aa,airPath.x);
      outgoingLight=mix(water,outgoingLight,beach);
      #include <opaque_fragment>`)};for(const o of e)i.add(Zw(o,s,n.image.height))}async function $w(i){const t=await Promise.allSettled([Kn(()=>import("./north-island-DWur_A1Z.js"),[],import.meta.url).then(e=>jh(i,e.default,[jw])),Kn(()=>import("./archipelago-D9TFOADg.js"),[],import.meta.url).then(e=>jh(i,e.default,qw))]);for(const e of t)e.status==="rejected"&&console.warn("Island artwork unavailable",e.reason)}const pl=`
vec3 distantSea(vec3 ray,vec3 skyColor){
  float slope=ray.y/max(.001,length(ray.xz));
  float mist=exp(-abs(slope)*49.);
  vec3 sea=mix(vec3(.044,.263,.53),vec3(.17,.445,.705),mist);
  vec3 sky=mix(skyColor,vec3(.55,.78,.94),mist*.54);
  return mix(sea,sky,smoothstep(-.004,.005,slope));
}`;function t1(i){return`
    #include <normal_fragment_maps>
    if(studio){
      float microHeight=${i};
      vec3 dx=dFdx(-vViewPosition),dy=dFdy(-vViewPosition);
      vec3 xAxis=cross(dy,normal),yAxis=cross(normal,dx);
      float det=dot(dx,xAxis);
      vec3 slope=(dFdx(microHeight)*xAxis+dFdy(microHeight)*yAxis)*sign(det);
      // Bound the tilt at grazing angles and across coarse pixel footprints.
      float limit=max(abs(det),1e-9)+6.*length(slope);
      normal=normalize(normal-slope/limit);
    }`}const _o=ie.shadowmap_pars_fragment,Ic=_o.indexOf("vec2 texelSize = vec2( 1.0 ) / shadowMapSize;",_o.indexOf("float getShadow( sampler2DShadow")),qh=_o.indexOf(") * 0.2;",Ic);function e1(){if(Ic<0||qh<0)throw new Error("Unsupported Three.js directional shadow shader");return _o.slice(0,Ic)+`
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
      stepUV=texel*(1.06+shadowRadius*(.226*smoothstep(.02,.95,farShade)+.407*smoothstep(.02,.95,high)));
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
  `+_o.slice(qh+8)}const n1=e1();function i1(i){return i.replace("#include <shadowmap_pars_fragment>",n1)}const Oe=112,fi=28,Tr=.16,Ga=(i,t,e)=>i+Oe*(t+fi*e),Zh=(i,t,e)=>i>=0&&t>=0&&e>=0&&i<Oe&&t<fi&&e<Oe;function $h(i,t,e,n){const s=Oe*Oe*fi,o=new Uint32Array(s),r=new Uint8Array(s*4);i.updateMatrixWorld(!0);const a=new O,c=new oe,l=new It;i.traverse(d=>{if(!(d instanceof Zt)||d===e||!d.material.isMeshStandardMaterial)return;const p=d.geometry.attributes.position,E=d instanceof an?d.count:1;for(let g=0;g<E;g++){l.copy(d.material.color),d instanceof an?(d.getMatrixAt(g,c),c.premultiply(d.matrixWorld),d.instanceColor&&d.getColorAt(g,l)):c.copy(d.matrixWorld);const A=l.getHex(xo);for(let M=0;M<p.count;M+=E>300?5:1){a.fromBufferAttribute(p,M).applyMatrix4(c);const S=Math.floor(a.x/Tr+Oe/2),v=Math.floor(a.z/Tr+Oe/2),w=Math.floor(a.y/Tr+5);Zh(S,w,v)&&(o[Ga(S,w,v)]=d===n?a.y<0?808275:3494921:A)}}});function h(d,p,E,g,A){for(let M=1;M<=A;M++){const S=Math.round(d+M*g.x),v=Math.round(p+M*g.y),w=Math.round(E+M*g.z);if(!Zh(S,v,w))break;const C=Ga(S,v,w);if(o[C])return C}return-1}const f=new Float32Array(s);for(let d=0;d<s;d++)o[d]&&(f[d]=h(d%Oe,Math.floor(d/Oe)%fi,Math.floor(d/(Oe*fi)),t,24)<0?1:.19);const u=Array.from({length:40},(d,p)=>{const E=(p+.5)/20-1,g=Math.sqrt(1-E*E);return new O(g*Math.cos(2.4*p),E,g*Math.sin(2.4*p))});for(let d=0;d<Oe;d++)for(let p=0;p<Oe;p++)for(let E=0;E<fi;E++){let g=0,A=0,M=0,S=0;const v=Ga(p,E,d);for(const w of u){const C=h(p,E,d,w,14);if(C<0){w.y>0&&S++;continue}const m=f[C],x=o[C];g+=m*(x>>16),A+=m*(x>>8&255),M+=m*(x&255)}r[4*v]=Math.min(255,g/14),r[4*v+1]=Math.min(255,A/14),r[4*v+2]=Math.min(255,M/14),r[4*v+3]=Math.round(255*S/20)}return Cf(r)}function Cf(i){const t=new Ru(i,Oe,fi,Oe);return t.minFilter=t.magFilter=Fe,t.needsUpdate=!0,t}function s1(i,t,e){const n=new Set;i.traverse(s=>{if(!(s instanceof Zt)||!s.material.isMeshStandardMaterial||n.has(s.material))return;const o=s.material;n.add(o);const r=o.onBeforeCompile,a=o.customProgramCacheKey(),c=o.userData.thinness,l=o.userData.studioHeight,h=!!o.userData.petal,f=!!o.userData.satin;o.customProgramCacheKey=()=>[a,"cove",c,l,h,f].join("|"),o.onBeforeCompile=(u,d)=>{r.call(o,u,d),u.fragmentShader=i1(u.fragmentShader),l&&(u.fragmentShader=u.fragmentShader.replace("#include <normal_fragment_maps>",t1(l))),c&&(u.fragmentShader=u.fragmentShader.replace("#include <opaque_fragment>",YE(c,h))),f&&(u.fragmentShader=u.fragmentShader.replace("#include <lights_physical_fragment>",`
        if(studio){
          // Broad satin reflection across the grain, duller in open pores.
          roughnessFactor=clamp(.42+1.28*(roughnessFactor-.485),.34,.68);
        }
        #include <lights_physical_fragment>
        if(studio)material.specularColor*=vec3(1.34,1.22,1.08);`)),u.uniforms.coveVolume={value:t},u.uniforms.studio=vn,u.uniforms.studioAtlas={value:e},u.vertexShader=`varying vec3 probePosition;
`+u.vertexShader.replace("#include <project_vertex>",`
        #include <project_vertex>
        probePosition=cameraPosition+mvPosition.xyz*mat3(viewMatrix);`),u.fragmentShader=Ow+`varying vec3 probePosition; uniform highp sampler3D coveVolume;
`+u.fragmentShader.replace("#include <lights_fragment_end>",`
        #include <lights_fragment_end>
        vec3 worldN=inverseTransformDirection(normal,viewMatrix);
        vec3 coord=((probePosition+worldN*.19)/${Tr}+vec3(${Oe/2}.,5.,${Oe/2}.))/vec3(${Oe}.,${fi}.,${Oe}.);
        vec4 lightField=texture(coveVolume,coord);
        reflectedLight.indirectDiffuse*=.41+.59*lightField.a;
        if(studio){
          vec4 bounced=studioBounce(probePosition,worldN,${o.userData.explorer?"true":"false"});
          // Warm reflected light beneath eaves, cooler sky on upward faces.
          float under=1.-smoothstep(-.65,.7,worldN.y);
          vec3 bounceTint=mix(vec3(.9,.94,1.),vec3(1.035,1.015,.995),under);
          vec3 spill=bounced.rgb*bounceTint+lightField.rgb*(.055+.055*under);
          reflectedLight.indirectDiffuse+=diffuseColor.rgb*spill*.85;
          reflectedLight.indirectDiffuse*=mix(vec3(.39,.42,.49),vec3(1.),bounced.a);
          reflectedLight.indirectSpecular*=.54+.46*bounced.a;
        }else reflectedLight.indirectDiffuse+=diffuseColor.rgb*lightField.rgb*.26;
        reflectedLight.indirectSpecular*=.55+.45*lightField.a;`)}})}async function o1(){if(!(typeof DecompressionStream>"u"))try{const{default:i}=await Kn(async()=>{const{default:s}=await import("./indirect-BY1jbHjv.js");return{default:s}},[],import.meta.url),e=(await fetch(i)).body.pipeThrough(new DecompressionStream("gzip")),n=new Uint8Array(await new Response(e).arrayBuffer());if(n.length===Oe*Oe*fi*4)return Cf(n)}catch{}}function r1(i){const t=Array.from({length:33},(h,f)=>{const u=f/32,d=u*i,p=.9-.76*u;return new O(p*Math.cos(d),p*Math.sin(d),.47*Math.sin(u*2.7)-.69*(1-u)**4)}),e=new Pe(t),n=new dn(e,36,1,12),{position:s,normal:o,uv:r}=n.attributes,a=new rn(new Float32Array(3*s.count),3),c=new O,l=new O;for(let h=0;h<s.count;h++){const f=r.getX(h),u=r.getY(h)*Math.PI*2,d=Math.sin(u*4+f*5),p=(.45+.054*d)*Math.sqrt((1-f**6)*(1-(1-f)**18));c.fromBufferAttribute(s,h).addScaledVector(l.fromBufferAttribute(o,h),p-1),s.setXYZ(h,c.x,c.y,c.z);const E=.34+.63*Gt.smoothstep(c.z,-.15,.78)+.045*d;a.setXYZ(h,E,E,E)}return n.setAttribute("color",a),n.computeVertexNormals(),n}function a1(i){const t=new Lo({vertexColors:!0,roughness:.64,sheen:.55,sheenColor:9853760,normalMap:wi("hair"),normalScale:new pt(.18,.18)}),e=[7.2,9.1].map(r=>{const a=new an(r1(r),t,96);return a.count=0,i.add(a),a}),n=new Me;let s=127;const o=()=>(s=s*16807%2147483647)/2147483647;[17,21,21,18,13,6].forEach((r,a)=>{for(let c=0;c<r;c++){const l=(c+o()*.32)*2*Math.PI/r+a*1.73,h=a*.3-.12+(o()-.5)*.12,f=Math.sin(l)*Math.cos(h),u=Math.cos(l)*Math.cos(h),d=Math.sin(h),p=.039+.015*o();n.position.set(.169*f,.055+.163*d-.083*Math.cos(l)*Math.max(0,1-a*.27),.017+.179*u),n.quaternion.setFromUnitVectors(new O(0,0,1),new O(f,d-.36*Math.max(0,u),u).normalize()),n.rotateZ(o()*Math.PI*2),n.rotateX((o()-.5)*.9),n.scale.set(p,p*(.84+o()*.43),p),n.updateMatrix();const E=e[o()<.4?0:1];E.setMatrixAt(E.count,n.matrix),E.setColorAt(E.count++,new It(["#482b23","#382322","#583329","#422623"][Math.floor(o()*4)]))}})}function c1(){const i=new Re(1,1,1,36,40,!0),t=i.attributes.position,e=new Uo([[.043,-.215],[.058,-.188],[.061,-.142],[.058,-.106],[.059,-.055],[.055,-.012],[.038,.025],[0,.042]].map(([n,s])=>new pt(n,s)));for(let n=0;n<t.count;n++){const s=Math.atan2(t.getZ(n),t.getX(n)),{x:o,y:r}=e.getPoint(t.getY(n)+.5),a=r+.013*Math.cos(s*2)+.009*Math.sin(s),c=o*(1+.045*Math.sin(3*s+9*r))-.006*Math.exp(-(((a+.169)/.007)**2))-.005*Math.exp(-(((a+.112)/.009)**2));t.setXYZ(n,c*Math.cos(s),r,1.12*c*Math.sin(s)-.014*Math.max(0,(-r-.1)*9))}return i.computeVertexNormals(),i}function oi(i,t=1,e){const n=new Pe(i.map(([c,l,h])=>new O(l,c,h)),!1,"catmullrom",.35),s=new Uo(i.map(([c,,,l])=>new pt(c,l??0))),o=new Re(1,1,1,48,4*(i.length-1),!0),r=o.attributes.position,a=c=>Math.sign(c)*Math.pow(Math.abs(c),t);for(let c=0;c<r.count;c++){const l=r.getY(c)+.5,h=n.getPoint(l),f=a(r.getX(c))*h.x,u=a(r.getZ(c))*h.z+s.getPoint(l).y;r.setXYZ(c,f,h.y+(e?.(f,h.y,u)??0),u)}return o.computeVertexNormals(),o}function l1(i,t,e){const n=i.getLength(),s=i.getSpacedPoints(480),o=M=>s.findIndex(S=>S.x>=M),r=o(1.53),a=o(2.62),c=[s[r],...Array.from({length:62},(M,S)=>{const v=1.58+S*.052,w=Oo(v);return new O(v,e(v,w)+.023,w)})],l=[s[0],...Array.from({length:70},(M,S)=>{const v=1.36+S*.06,w=t(v);return new O(w,e(w,v)+.023,v)})];let h,f=0;const u=new O,d=new O,p=new O;function E(M,S,v){const w=M.clone().add(S),C=v/n*480;let m=1/0,x=v,P,D=0;function B(U,L,H,N){for(let b=Math.max(0,L);b<Math.min(H,U.length-1);b++){const V=U[b];d.subVectors(U[b+1],V);const Y=Gt.clamp(((w.x-V.x)*d.x+(w.z-V.z)*d.z)/(d.x**2+d.z**2),0,1),nt=(V.x+d.x*Y-w.x)**2+(V.z+d.z*Y-w.z)**2;nt>=m||(m=nt,p.copy(V).addScaledVector(d,Y),P=U===s?void 0:U,D=b,x=(U===s?b+Y:N)*n/480)}}const R=Math.round(C);(!h||f<16)&&B(s,R-24,R+24,0),Math.abs(C-r)<24&&B(c,0,c.length,r),C<24&&B(l,0,l.length,0),h=P,f=D;const F=h===l?.76:h===c?.52:x*480/n>=a?.13:p.x>1.45?.3:p.x>-3.28?.48:.68;u.subVectors(w,p),u.y=0;const y=p.clone().add(u.clampLength(0,F));return(h||p.x<-3.58)&&(y.y=e(y.x,y.z)+.023),M.add(y.sub(M).clampLength(0,S.length())),x}function g(M,S,v){const w=h?h[f]:i.getPointAt(S/n);if(M.distanceTo(w)<=v){if(M.copy(w),!h)return!1;f===0?h=void 0:f--}else M.add(u.subVectors(w,M).setLength(v));return!0}function A(M){return h=c,f=c.findIndex(S=>S.x>=4.48),M.copy(c[f]),r*n/480}return{step:E,rejoin:g,workshopStart:A,reset(){h=void 0,f=0}}}function h1(i,t,e){const n=(z,K=0,G=0,tt=0)=>{const et=new je;return z.add(et),et.position.set(K,G,tt),et},s=n(i),o=n(s),r=n(o,0,.805,0),a=new pe(1,24,16),c=new Map;function l(z,K,G,tt,et,dt){c.has(K)||c.set(K,new ee({color:K,roughness:K===A?.36:.68,metalness:K===A?.3:0,normalMap:K===d||K===A?null:wi("cloth"),normalScale:new pt(.11,.11)}));const ft=new Zt(G,c.get(K));return z.add(ft),ft.position.set(tt,et,dt),ft}function h(z,K,G,tt,et,dt,ft,At){const xt=l(z,K,a,G,tt,et);return xt.scale.set(dt,ft,At),xt}function f(z,K,G,tt,et,dt,ft,At,xt){return l(z,K,new qe(dt,ft,At,4,xt),G,tt,et)}function u(z,K,G,tt){const et=new Pe(tt.map(([dt,ft,At])=>new O(dt,ft,At)));return l(z,K,new dn(et,20,G,8),0,0,0)}const d="#ae603b",p="#ff8724",E="#ce5922",g="#44866d",A="#ffce70",M="#efcca1";h(r,d,0,0,-.014,.146,.148,.14),h(r,d,0,-.035,-.15,.021,.016,.019),u(r,"#652e27",.004,[[-.028,-.061,-.139],[0,-.071,-.136],[.028,-.061,-.139]]),h(r,"#321f22",0,.069,.021,.162,.136,.151),a1(r);const S=c1();h(o,d,0,.68,0,.067,.087,.066),l(o,p,oi([[.352,0,0],[.357,.142,.104],[.378,.161,.122],[.414,.157,.12],[.474,.14,.107],[.551,.143,.111],[.594,.146,.109],[.632,.125,.091],[.655,0,0]],.89,(z,K,G)=>.004*Math.sin(37*z+14*G)*Math.exp(-(((K-.395)/.05)**2))),0,0,0).material.userData.coat=!0,h(o,E,0,.649,.026,.161,.068,.15),h(o,p,0,.659,.028,.167,.068,.158);const v=Array.from({length:17},(z,K)=>{const G=K*Math.PI/8;return[.144*Math.sin(G),.667-.035*Math.cos(G),.025+.127*Math.cos(G)]});u(o,"#ff922f",.034,v),u(o,"#e66620",.003,v.map(([z,K,G])=>[z*1.18,K-.008,.025+(G-.025)*1.21])),l(o,E,oi([[.348,0,0],[.35,.139,.105],[.36,.159,.121],[.372,.161,.122],[.379,.155,.118]],.89),0,0,0),u(o,A,.004,[[0,.351,-.106],[0,.382,-.123],[0,.413,-.121],[0,.474,-.108],[0,.551,-.112],[0,.61,-.108]]),h(o,A,0,.573,-.116,.008,.015,.004);const w=n(o,0,.53,.149);w.scale.set(.97,.92,1),u(w,"#c79451",.009,[[-.041,.12,0],[-.029,.154,0],[.029,.154,0],[.041,.12,0]]),l(w,g,oi([[-.139,0,0],[-.13,.082,.054],[-.11,.115,.068],[-.065,.127,.074],[.015,.123,.072],[.083,.112,.066],[.12,.083,.05],[.138,0,0]],.8),0,0,0),l(w,"#598f6d",oi([[-.118,0,0],[-.107,.077,.025],[-.079,.104,.035],[-.035,.104,.035],[.004,.082,.024],[.014,0,0]],.78),0,0,.061);const C=oi([[-.021,0,0],[-.014,.08,.032],[.012,.113,.048],[.053,.12,.057],[.094,.11,.048],[.126,.075,.033],[.14,0,0]],.83,(z,K)=>1.8*z*z*(1-Gt.smoothstep(K,-.02,.125)));l(w,"#315f50",C,0,-.009,.047),l(w,"#68a17a",C,0,0,.05),u(w,"#cfdb9e",.002,[[-.104,.066,.085],[-.096,.038,.085],[-.073,.015,.089],[0,-.003,.094],[.073,.015,.089],[.096,.038,.085],[.104,.066,.085]]),u(w,A,.003,[[0,.018,.101],[0,.052,.108],[.008,.094,.099]]),h(w,A,.006,.086,.102,.008,.019,.004).rotation.z=-.22;const m=oi([[-.206,0,0],[-.192,.05,.056],[-.162,.066,.07],[-.095,.071,.081],[-.035,.076,.083],[.014,.066,.074],[.034,0,0]]),x=oi([[-.073,0,0],[-.065,.055,.06],[-.053,.068,.071],[-.036,.066,.07],[-.027,.062,.066],[-.007,.068,.073],[.024,.061,.063],[.048,0,0]],1,(z,K,G)=>.008*Math.sin(32*z+19*G+40*K)),P=oi([[-.178,0,0,-.026],[-.17,.061,.093,-.026],[-.146,.062,.094,-.027],[-.126,.059,.082,-.018],[-.111,.056,.063,-.002],[-.073,.057,.06],[-.066,0,0]],.89),D=oi([[-.195,0,0],[-.194,.053,.087],[-.187,.064,.098],[-.168,.065,.099],[-.162,.057,.092],[-.16,0,0]],.83,(z,K,G)=>.012*Gt.smoothstep(-G,.058,.1)),B=[],R=[-1,1].map(z=>{const K=z*.054;h(r,d,z*.143,-.016,0,.026,.034,.021),B.push(h(r,"#251922",K,-.01,-.144,.014,.019,.009)),B.push(h(r,"#fff8de",K-.003,-.005,-.152,.004,.005,.003)),h(r,"#41241d",K,.024,-.138,.023,.006,.005).rotation.z=z*.09;const G=n(o,z*.149,.596);G.rotation.z=.15*z,l(G,p,S,0,0,0),h(G,E,0,-.208,-.012,.054,.025,.06),h(G,"#ff9e42",0,-.196,-.01,.055,.014,.061),h(G,d,0,-.244,-.004,.035,.038,.036);for(let At=0;At<4;At++)h(G,d,z*.005,-.27,-.027+At*.016,.016,.024+.004*Math.sin(At),.01);u(G,A,.003,[[z*.022,-.194,.046],[z*.028,-.171,.055],[z*.02,-.139,.058]]);for(const At of[-1,1])h(G,A,z*(.025+.012*At),-.16+.005*At,.056-.006*At,.006,.016,.004).rotation.z=-z*At*.68;h(G,d,-z*.02,-.235,-.036,.017,.028,.016);const tt=n(o,z*.076,.368);l(tt,M,m,0,0,0);const et=n(tt,0,-.17);l(et,M,x,0,0,0),h(et,"#e2b786",0,-.056,0,.069,.016,.073).rotation.z=.08*z,l(et,"#814465",P,0,0,0),h(et,"#ac658a",0,-.084,0,.062,.016,.065),l(et,"#713d28",D,0,0,-.026),u(et,A,.0025,[[0,-.155,.068],[0,-.128,.065],[.006,-.103,.06]]);for(const At of[-1,1])h(et,A,.011*At,-.127+.005*At,.064,.006,.012,.004).rotation.z=-At*.69;const dt=[[z*.102,.551,.14],[z*.116,.62,.088],[z*.115,.637,-.071],[z*.099,.56,-.107],[z*.118,.46,-.094],[z*.154,.431,-.026],[z*.141,.433,.061],[z*.09,.445,.15]];u(o,g,.019,dt),u(o,"#8eb78a",.002,dt.slice(0,5).map(([At,xt,Ut])=>[At+z*.008,xt,Ut-.016])),f(o,"#285846",z*.112,.49,-.113,.047,.026,.026,.008).rotation.z=z*.2,f(o,A,z*.112,.49,-.128,.039,.008,.006,.003).rotation.z=z*.2;const ft=n(w,z*.069,-.034,.089);ft.rotation.y=z*.22,f(ft,"#99552e",0,0,0,.026,.11,.012,.006),f(ft,"#d38b48",0,-.002,.004,.021,.105,.012,.006),f(ft,A,0,.005,.012,.037,.032,.009,.004),f(ft,"#70422a",0,.005,.017,.023,.017,.003,.001),f(ft,A,0,.001,.019,.004,.016,.004,.002),h(ft,A,0,-.036,.01,.004,.004,.003),u(o,A,.0025,[[z*.056,.369,.117],[z*.092,.39,.107],[z*.118,.421,.088]]);for(let At=0;At<3;At++)h(o,A,z*(.076+.016*At),.381+.012*At,.115-At*.009,.006,.014,.004).rotation.z=.44*z;return h(w,A,z*.017,.054+z*.004,.107,.009,.022,.004).rotation.z=-z*.78,{side:z,arm:G,leg:tt,shin:et}}),F=[1.3,.98,.55,.12,-.35,-.65].map(z=>{const K=Gt.lerp(t(z),-3.87,Gt.smoothstep(z,-.65,1.08));return new O(K,e(K,z)+.023,z)});F.push(new O(-3.8,.36,-.95),new O(-3.36,.36,-1.18));const y=new Pe([...F,...Rw(),...sw()]);y.arcLengthDivisions=1e3;const U=y.getLength(),L=l1(y,t,e);let H=!1,N=0,b=0,V=1;function Y(z,K){V=z,r.rotation.set(0,0,0),o.rotation.x=o.rotation.z=w.rotation.x=0,o.scale.y=1,B.forEach((et,dt)=>et.scale.y=dt%2?.005:.019);const G=b/U;s.position.copy(y.getPointAt(G));const tt=y.getTangentAt(G).multiplyScalar(z);s.rotation.y=Math.atan2(-tt.x,-tt.z),z>0&&(s.rotation.y+=1.43*Gt.smoothstep(G,.976,1)),nt(b*10,K,z,G===0)}function nt(z,K,G,tt=!1){o.position.y=K?.011*Math.sin(z)**2:0,o.rotation.y=K?.055*Math.sin(z):0,w.rotation.z=K?.047*Math.sin(z-.36):0,w.position.y=.53+(K?.005*Math.sin(2*z-.65):0),w.rotation.x=K?.031*Math.cos(2*z):0;for(const{side:et,arm:dt,leg:ft,shin:At}of R){const xt=K?et*Math.sin(z)*G:tt?et*.52:0,Ut=K?Math.max(0,et*Math.cos(z))*.54:0;dt.rotation.x=-xt*.39,ft.rotation.x=xt*.45+Ut*.45,At.rotation.x=-Ut}}Y(1,!1);function ut(z){return y.getPointAt(Gt.clamp((b+z*V)/U,0,1)).sub(s.position)}function Z(z,K,G=!1){H=!0;const tt=s.position.clone();if(G){if(!L.rejoin(s.position,b,z.length())){H=!1;return}}else b=L.step(s.position,z,b);const et=s.position.clone().sub(tt);if(N+=et.length(),et.lengthSq()>1e-9){const dt=Math.atan2(-et.x,-et.z)-s.rotation.y;s.rotation.y+=Math.atan2(Math.sin(dt),Math.cos(dt))*(1-Math.exp(-K*16))}r.rotation.set(0,0,0),o.rotation.x=0,o.scale.y=1,nt(N*10,et.lengthSq()>1e-9,1)}function at(z,K){if(H&&(Z(new O(z,0,0),K,!0),H))return!1;const G=s.rotation.y,tt=z>0?U-b:b;z*=.32+.68*Gt.smoothstep(tt,0,.45),b=Gt.clamp(b+z,0,U);const et=b===0||b===U;if(Y(Math.sign(z),!et),!et){const dt=s.rotation.y-G;s.rotation.y=G+Math.atan2(Math.sin(dt),Math.cos(dt))*(1-Math.exp(-K*13));const ft=ut(.22).y;o.rotation.x=-.33*ft,r.rotation.x=.46*ft,o.rotation.z=.024*Math.cos(b*10),w.rotation.x=.028*Math.sin(b*20-.6)}return et}const ct=y.getLengths(1e3)[Math.round(5*1e3/(y.points.length-1))],T=dw({position:s.position,reach(z){const K=ct-b;return!H&&Math.abs(K)<.025?!0:(at(Math.sign(K||1)*Math.min(z*1.65,Math.max(.01,Math.abs(K))),z),!1)},walk(z,K){const G=z.clone().sub(s.position);if(N+=G.length(),G.lengthSq()>1e-9){const tt=Math.atan2(-G.x,-G.z)-s.rotation.y;s.rotation.y+=Math.atan2(Math.sin(tt),Math.cos(tt))*(1-Math.exp(-K*14))}s.position.copy(z),r.rotation.set(0,0,0),o.rotation.set(0,0,0),nt(N*10,!0,1)},settle(z,K,G,tt){const et=tt==="study",dt=K-s.rotation.y;if(s.rotation.y+=Math.atan2(Math.sin(dt),Math.cos(dt))*.23,s.position.copy(z),nt(0,!1,1),tt==="workshop"){o.rotation.x=-.045*G,r.rotation.set(-.13*G,0,0);for(const{arm:ft}of R)ft.rotation.x=.52*G;return}r.rotation.set((et?-.47:-.21)*G,0,0),o.rotation.x=(et?-.115:-.055)*G;for(const{arm:ft,leg:At,shin:xt}of R)At.rotation.x=1.49*G,xt.rotation.x=-1.57*G,ft.rotation.x=(et?1.31:.66)*G}});function I(z){const K=Math.sin(z*1.69),G=Math.sin(z*.65)*(.5+.5*Math.sin(z*.93));o.scale.y=1+.008*K,r.rotation.set(-.042+.038*Math.cos(.83*z),.26*G,.037*Math.sin(1.22*z)),T.phase==="active"&&T.room==="study"?r.rotation.set(-.47+.017*K,.072*Math.sin(1.38*z),.014*G):T.isActive()&&T.room==="workshop"?r.rotation.set(-.13+.02*K,.09*G,0):T.phase==="active"&&(r.rotation.x-=.23,r.rotation.y=.28+.043*G),w.rotation.z=.008*K;const tt=1-.95*Math.exp(-Math.pow((z%5.37-3.21)/.066,2));B.forEach((et,dt)=>et.scale.y=(dt%2?.005:.019)*tt)}function J(){b=L.workshopStart(s.position),H=!0,s.rotation.y=-Math.PI/2,nt(0,!1,1)}function ot(){L.reset(),b=U,H=!1,Y(1,!1)}function $(z){R.forEach(({shin:K},G)=>K.localToWorld(z[G].set(0,-.195,-.022)))}return{root:s,visit:T,updateSoles:$,goToWorkshop:J,goToBalcony:ot,nearStudy:()=>U-b<.26,move:at,steer:Z,idle:I,lookAhead:()=>ut(.63),stop:()=>H?nt(0,!1,1):Y(V,!1),atEnd:()=>!H&&b===U,atStart:()=>!H&&b===0}}function u1(i,t,e,n){const s=new mi(1,1),o=new Sn(1,1,{type:Dn,depthTexture:s}),r=new jc,a=[new O,new O],c={value:4},l={value:!1},h={value:null},f=new zn({uniforms:{soles:{value:a},...na,sunDepth:h,sunMatrix:{value:n},focus:c,closeLens:l,studio:vn,cinematic:e,clock:t,eyeMatrix:{value:i.matrixWorld},inverseLens:{value:i.projectionMatrixInverse},base:{value:o.texture},depthMap:{value:s},near:{value:i.near},far:{value:i.far}},vertexShader:`
      varying vec2 screen;
      void main(){ screen=uv; gl_Position=vec4(position.xy,0.,1.); }`,fragmentShader:`
      varying vec2 screen;
      uniform sampler2D base,depthMap;
      uniform bool cinematic,studio,closeLens;
      ${Af}
      ${pl}
      ${dl}
      ${Mf}
      uniform float near,far,clock,focus;
      uniform vec3 soles[2];
      uniform mat4 eyeMatrix,inverseLens,sunMatrix;
      uniform highp sampler2DShadow sunDepth;
      // Integrate scattering up to the visible surface. Comparing neighbouring
      // sun rays confines the extra light to gaps beside occluders.
      float shafts(vec3 direction,float limit){
        float forward=smoothstep(.24,.98,dot(direction,skySun));
        if(forward<=0. || limit<.2)return 0.;
        float reach=min(limit,11.);
        vec3 stepRay=direction*(reach/16.);
        float jitter=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))));
        vec3 point=cameraPosition+(.3+.4*jitter)*stepRay;
        vec3 uv=(sunMatrix*vec4(point,1.)).xyz;
        vec3 delta=(sunMatrix*vec4(stepRay,0.)).xyz;
        float sum=0.;
        for(int i=0;i<16;i++){
          float height=smoothstep(.24,.85,point.y)*(1.-smoothstep(3.6,5.7,point.y));
          float bounds=max(abs(uv.x-.5),abs(uv.y-.5));
          if(height>0. && bounds<.47){
            float lit=texture(sunDepth,uv);
            vec3 offset=vec3(.022,.009,0.);
            float adjacent=.5*(texture(sunDepth,uv+offset)+texture(sunDepth,uv-offset));
            sum+=height*lit*(1.-adjacent);
          }
          uv+=delta;
          point+=stepRay;
        }
        return forward*sum*reach/16.;
      }
      float distanceAt(float z){return near*far/(far-z*(far-near));}
      void main(){
        float z=texture2D(depthMap,screen).r;
        gl_FragDepth=z;
        vec3 c=texture2D(base,screen).rgb;
        // The painted horizon already includes atmospheric perspective.
        // Depth precision there is too low for centimetre-scale contact shadows.
        vec4 viewPoint=inverseLens*vec4(screen*2.-1.,z*2.-1.,1.);
        if(z<1. && length(viewPoint.xyz)<55.*viewPoint.w){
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
                vec2 delta=ring*min(radius*.42,vec2(5.)/size);
                float h=d-distanceAt(texture2D(depthMap,screen+delta).r);
                float opposite=d-distanceAt(texture2D(depthMap,screen-delta).r);
                float span=max(abs(h),abs(opposite));
                gap+=smoothstep(.002,.033,h+opposite)*(1.-smoothstep(.055,.16,span));
                ring=mat2(.7071,.7071,-.7071,.7071)*ring;
              }
              c*=exp(-gap*vec3(.099,.107,.114));
            }
            // Retain crisp contacts while softening broader ambient shade.
            c*=exp(-blocked*vec3(.092,.095,.093)*(studio?1.16:1.)-contact*vec3(.027,.03,.034));
          }else c*=exp(-blocked*vec3(.071,.079,.084)-contact*vec3(.037,.045,.052));
          // Slow moving pools of warm sunlight, anchored in world space.
          vec4 view=inverseLens*vec4(screen*2.-1.,z*2.-1.,1.);
          vec3 world=(eyeMatrix*vec4(view.xyz/view.w,1.)).xyz;
          if(studio){
            // Fade contact out as each boot lifts. Reject walls and surfaces
            // above the sole, including the seat during reading visits.
            float shade=0.;
            for(int i=0;i<2;i++){
              vec3 gap=soles[i]-world;
              float h=max(0.,gap.y);
              float reach=.093+.42*h;
              float contactWeight=exp(-dot(gap.xz,gap.xz)/(reach*reach));
              shade+=contactWeight*smoothstep(-.055,-.006,gap.y)*(1.-smoothstep(.025,.21,h));
            }
            c*=exp(-min(shade,1.)*vec3(.81,.74,.64));
          }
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
        vec3 direction=normalize(mat3(eyeMatrix)*viewPoint.xyz);
        if(z>=1.){
          if(studio)c=islandSky(direction);
          c=distantSea(direction,c);
        }
        if(studio && focus<18.){
          float limit=length(viewPoint.xyz)/viewPoint.w;
          float beam=shafts(direction,limit)*(1.-smoothstep(12.,18.,focus));
          c+=vec3(.084,.063,.033)*beam*(1.-clamp(c,0.,1.));
        }
        gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
      }`}),u=new Zt(new We(2,2),f);return u.frustumCulled=!1,u.renderOrder=-2,r.add(u),{scene:r,target:o,soles:a,focus:c,sunDepth:h,closeLens:l}}const tu={type:"change"},Al={type:"start"},Sf={type:"end"},vr=new qc,eu=new Wn,f1=Math.cos(70*Gt.DEG2RAD),Ne=new O,pn=2*Math.PI,de={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ha=1e-6;class d1 extends q0{constructor(t,e=null){super(t,e),this.state=de.NONE,this.target=new O,this.cursor=new O,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Us.ROTATE,MIDDLE:Us.DOLLY,RIGHT:Us.PAN},this.touches={ONE:_s.ROTATE,TWO:_s.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new O,this._lastQuaternion=new Be,this._lastTargetPosition=new O,this._quat=new Be().setFromUnitVectors(t.up,new O(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Mh,this._sphericalDelta=new Mh,this._scale=1,this._panOffset=new O,this._rotateStart=new pt,this._rotateEnd=new pt,this._rotateDelta=new pt,this._panStart=new pt,this._panEnd=new pt,this._panDelta=new pt,this._dollyStart=new pt,this._dollyEnd=new pt,this._dollyDelta=new pt,this._dollyDirection=new O,this._mouse=new pt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=A1.bind(this),this._onPointerDown=p1.bind(this),this._onPointerUp=g1.bind(this),this._onContextMenu=C1.bind(this),this._onMouseWheel=w1.bind(this),this._onKeyDown=M1.bind(this),this._onTouchStart=x1.bind(this),this._onTouchMove=v1.bind(this),this._onMouseDown=m1.bind(this),this._onMouseMove=E1.bind(this),this._interceptControlDown=S1.bind(this),this._interceptControlUp=B1.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=de.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(tu),this.update(),this.state=de.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){const e=this.object.position;Ne.copy(e).sub(this.target),Ne.applyQuaternion(this._quat),this._spherical.setFromVector3(Ne),this.autoRotate&&this.state===de.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=pn:n>Math.PI&&(n-=pn),s<-Math.PI?s+=pn:s>Math.PI&&(s-=pn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let o=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),o=r!=this._spherical.radius}if(Ne.setFromSpherical(this._spherical),Ne.applyQuaternion(this._quatInverse),e.copy(this.target).add(Ne),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){const a=Ne.length();r=this._clampDistance(a*this._scale);const c=a-r;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),o=!!c}else if(this.object.isOrthographicCamera){const a=new O(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),o=c!==this.object.zoom;const l=new O(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),r=Ne.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;r!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position):(vr.origin.copy(this.object.position),vr.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(vr.direction))<f1?this.object.lookAt(this.target):(eu.setFromNormalAndCoplanarPoint(this.object.up,this.target),vr.intersectPlane(eu,this.target))))}else if(this.object.isOrthographicCamera){const r=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom&&(this.object.updateProjectionMatrix(),o=!0)}return this._scale=1,this._performCursorZoom=!1,o||this._lastPosition.distanceToSquared(this.object.position)>Ha||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ha||this._lastTargetPosition.distanceToSquared(this.target)>Ha?(this.dispatchEvent(tu),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?pn/60*this.autoRotateSpeed*t:pn/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Ne.setFromMatrixColumn(e,0),Ne.multiplyScalar(-t),this._panOffset.add(Ne)}_panUp(t,e){this.screenSpacePanning===!0?Ne.setFromMatrixColumn(e,1):(Ne.setFromMatrixColumn(e,0),Ne.crossVectors(this.object.up,Ne)),Ne.multiplyScalar(t),this._panOffset.add(Ne)}_pan(t,e){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;Ne.copy(s).sub(this.target);let o=Ne.length();o*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*o/n.clientHeight,this.object.matrix),this._panUp(2*e*o/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=t-n.left,o=e-n.top,r=n.width,a=n.height;this._mouse.x=s/r*2-1,this._mouse.y=-(o/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(pn*this._rotateDelta.x/e.clientHeight),this._rotateUp(pn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(pn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-pn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(pn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-pn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,o=Math.sqrt(n*n+s*s);this._dollyStart.set(0,o)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),o=.5*(t.pageY+n.y);this._rotateEnd.set(s,o)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(pn*this._rotateDelta.x/e.clientHeight),this._rotateUp(pn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,o=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,o),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const r=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(r,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new pt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function p1(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function A1(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function g1(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Sf),this.state=de.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function m1(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Us.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=de.DOLLY;break;case Us.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=de.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=de.ROTATE}break;case Us.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=de.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=de.PAN}break;default:this.state=de.NONE}this.state!==de.NONE&&this.dispatchEvent(Al)}function E1(i){switch(this.state){case de.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case de.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case de.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function w1(i){this.enabled===!1||this.enableZoom===!1||this.state!==de.NONE||(i.preventDefault(),this.dispatchEvent(Al),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Sf))}function M1(i){this.enabled!==!1&&this._handleKeyDown(i)}function x1(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case _s.ROTATE:if(this.enableRotate===!1){this.state=de.NONE;break}this._handleTouchStartRotate(i),this.state=de.TOUCH_ROTATE;break;case _s.PAN:if(this.enablePan===!1){this.state=de.NONE;break}this._handleTouchStartPan(i),this.state=de.TOUCH_PAN;break;default:this.state=de.NONE}break;case 2:switch(this.touches.TWO){case _s.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=de.TOUCH_DOLLY_PAN;break;case _s.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=de.TOUCH_DOLLY_ROTATE;break;default:this.state=de.NONE}break;default:this.state=de.NONE}this.state!==de.NONE&&this.dispatchEvent(Al)}function v1(i){switch(this._trackPointer(i),this.state){case de.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case de.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case de.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case de.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=de.NONE}}function C1(i){this.enabled!==!1&&i.preventDefault()}function S1(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function B1(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function D1(i,t,e){const n=[];for(let s=0;s<i.length;s++){const o=i[s],r=i[(s+1)%i.length],a=o.dot(t)-e,c=r.dot(t)-e;a<=0&&n.push(o),a<0!=c<0&&n.push(o.clone().lerp(r,a/(a-c)))}return n}function nu(i,t,e,n,s,o=!1){const r=o?.81:1.14,a=o?1.32:-6.57,c=o?6.45:6.6,l=o?11:27,h=o?A=>-Oo(A):n,f=[];let u=349;const d=()=>(u=Math.imul(1664525,u)+1013904223>>>0,u/4294967296),p=["#eac09f","#e7aa91","#ffbd9f","#f0caa3","#dfb194","#e9baa4","#ffd7af"],E=p.map(()=>[]);for(let A=0;A<l;A++){const M=(o?2:3)+(A%4===1?0:1);for(let S=0;S<M;S++)f.push(new pt(-r+(S+.5)*r*2/M+(d()-.5)*.28,a+(A+.5)*(c-a)/l+(d()-.5)*.37+S%2*.13))}let g=0;for(const A of f){const M=h(A.y)+A.x;if((o?e(A.y,-M):e(M,A.y))<.38)continue;let S=[new pt(-r,a),new pt(r,a),new pt(r,c),new pt(-r,c)];for(const y of f){if(y===A)continue;const U=y.clone().sub(A);if(S=D1(S,U,U.dot(A.clone().lerp(y,.5))),S.length<3)break}if(S.length<3)continue;const v=S.map(y=>{const U=A.clone().lerp(y,.818);return new pt(h(U.y)+U.x-M,-(U.y-A.y))}),w=new kr,C=.39+d()*.09;for(let y=0;y<v.length;y++){const U=v[(y+v.length-1)%v.length],L=v[y],H=v[(y+1)%v.length],N=L.clone().lerp(U,C),b=L.clone().lerp(H,C);y===0?w.moveTo(N.x,N.y):w.lineTo(N.x,N.y),w.quadraticCurveTo(L.x,L.y,b.x,b.y)}w.closePath();const m=new Qo(w,{depth:.016+d()*.006,bevelEnabled:!0,bevelSize:.031,bevelThickness:.019,bevelSegments:5,curveSegments:5});m.rotateX(-Math.PI*.5);const x=m.getAttribute("position"),P=m.getAttribute("uv"),D=new Float32Array(x.count*2),B=g++%9===4,R=Math.sin(A.y*8)*.9,F=Math.min(...S.map((y,U)=>{const L=S[(U+1)%S.length].clone().sub(y);return Math.abs(L.cross(A.clone().sub(y)))/Math.max(1e-4,L.length())}));for(let y=0;y<x.count;y++){const U=x.getX(y),L=x.getZ(y),H=M+U,N=A.y+L,b=o?N:H,V=o?-H:N;x.setXYZ(y,b,x.getY(y)+t(b,V)-.025,V),P.setXY(y,b*.82,V*.82),B&&F>.104?(D[2*y]=(Math.cos(R)*U-Math.sin(R)*L)/F,D[2*y+1]=(Math.sin(R)*U+Math.cos(R)*L)/F):D[2*y]=2}m.setAttribute("stamp",new rn(D,2)),m.computeVertexNormals(),m.clearGroups(),E[Math.floor(d()*p.length)].push(m)}for(const[A,M]of E.entries()){if(!M.length)continue;const S=sn(M),v=new Zt(S,new ee({color:p[A],map:s,normalMap:wi("stone"),normalScale:new pt(.67,.67),roughness:.71}));v.material.userData.studioHeight=".006*mineralHeight",v.material.onBeforeCompile=w=>{w.vertexShader=`attribute vec2 stamp; varying vec2 leaf;
`+w.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 leaf=stamp;`),w.fragmentShader=`varying vec2 leaf;
`+w.fragmentShader.replace("#include <map_fragment>",`
          #include <map_fragment>
          float mineralHeight=0.;
          if(studio){
            ${wf}
            mineralHeight=mineral.g-.84+.32*(flour-.84)+.05*seam;
            diffuseColor.rgb*=vec3(1.04,1.015,.965);
          }`).replace("#include <roughnessmap_fragment>",`
          #include <roughnessmap_fragment>
          if(studio)roughnessFactor=clamp(.565-1.18*mineralHeight,.395,.76);`).replace("#include <opaque_fragment>",`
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
        #include <opaque_fragment>`)},i.add(v),M.forEach(w=>w.dispose())}}function iu(i,t,e,n,s=!1){const o=new ee({color:"#e7b395",roughness:.94});o.onBeforeCompile=r=>{r.vertexShader=`varying vec3 curb;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 curb=position;`),r.fragmentShader=`varying vec3 curb;
`+r.fragmentShader.replace("#include <opaque_fragment>",`
      float joint=abs(fract(curb.z*2.35+.12*sin(curb.x*5.))-.5);
      float speckle=fract(sin(dot(floor(curb.xz*400.),vec2(12.9,78.2)))*43758.54);
      outgoingLight*=(.90+.16*speckle)*(.62+.38*smoothstep(.0,.026,joint));
      #include <opaque_fragment>`)};for(const r of[-1,1]){let a=[];const c=()=>{if(a.length>2){const l=new Pe(a);i.add(new Zt(new dn(l,Math.max(12,a.length*3),.048,16,!1),o))}a=[]};for(let l=0;l<64;l++){const h=s?1.32+l*5.13/63:-6.42+l*.201,f=r*((s?.828:1.158)+.012*Math.sin(h*4.3)),u=s?h:n(h)+f,d=s?Oo(h)+f:h;if(s&&r<0&&u<2.88||!s&&r<0&&d>-2.85&&d<-.57){c();continue}if(gi(u,d,.09)||e(u,d)<.25){c();continue}a.push(new O(u,t(u,d)+.012,d))}c()}}const No=`
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float noise(vec2 p){
  vec2 i=floor(p),f=fract(p);vec2 u=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),u.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1)),u.x),u.y);
}
float poolBend(float z){return smoothstep(-3.95,-1.38,z);}
float riverCenter(float z){return .96*sin(z*.285)+.36*sin(z*.69+1.2)+poolBend(z)*(.31-.18*smoothstep(-.8,1.42,z));}
float riverWidth(float z){return 1.70+.29*sin(z*.35+1.1)+.19*cos(z*.72)+.74*poolBend(z);}
float islandEdge(vec2 p){
  return (1.-length(vec2((p.x+.42)/8.4,(p.y+.48)/8.04)))*8.
    +2.15*smoothstep(-.5,2.,p.x)*smoothstep(4.8,7.,-p.y)+.95*smoothstep(5.,8.,-p.x)+.47*sin(p.x*.67+p.y*.52)+.21*cos(p.x*1.23-p.y*.63);
}
float innerBank(vec2 p){
  float z=min(p.y,1.42);
  return length(vec2((p.x-riverCenter(z))*.94,max(0.,p.y-z)*.91))-riverWidth(z)+max(0.,-p.x)*.085;
}
${Tw}
float pathCenter(float z){return -3.84+.56*sin(z*.55)+.27*sin(z*1.25)-.47*smoothstep(-.55,1.45,z);}
float distanceToBank(vec2 p){
  float a=innerBank(p), b=islandEdge(p);
  float corner=max(.96-abs(a-b),0.);
  return min(a,b)-corner*corner/(4.*.96);
}
vec3 air(vec3 c, float distanceToEye){return mix(c,vec3(.27,.58,.76),1.-exp(-.004*distanceToEye));}
`,b1=`
varying vec3 positionWorld;
varying vec3 normalWorld;
void main(){
  positionWorld=(modelMatrix*vec4(position,1.)).xyz;
  normalWorld=normalize(mat3(modelMatrix)*normal);
  gl_Position=projectionMatrix*viewMatrix*vec4(positionWorld,1.);
}`,Se=Gt.smoothstep,Bf=i=>Se(i,-3.95,-1.38),Xr=i=>.96*Math.sin(i*.285)+.36*Math.sin(i*.69+1.2)+Bf(i)*(.31-.18*Se(i,-.8,1.42)),Kr=i=>1.7+.29*Math.sin(i*.35+1.1)+.19*Math.cos(i*.72)+.74*Bf(i),R1=(i,t)=>(1-Math.hypot((i+.42)/8.4,(t+.48)/8.04))*8+2.15*Se(i,-.5,2)*Se(-t,4.8,7)+.95*Se(-i,5,8)+.47*Math.sin(i*.67+t*.52)+.21*Math.cos(i*1.23-t*.63);function Q1(i,t){const e=Math.min(t,1.42);return Math.hypot((i-Xr(e))*.94,Math.max(0,t-e)*.91)-Kr(e)+Math.max(0,-i)*.085}function gn(i,t){const e=Q1(i,t),n=R1(i,t),s=Math.max(.96-Math.abs(e-n),0);return Math.min(e,n)-s*s/(4*.96)}const un=i=>-3.84+.56*Math.sin(i*.55)+.27*Math.sin(i*1.25)-.47*Se(i,-.55,1.45);function Qn(i,t){const e=gn(i,t),n=Gt.lerp(-1.17,.36,Se(e,-2,.86)),s=Se(e,.36,2.6),o=(.17*Math.sin(i*.41+t*.2)+.15*Math.cos(t*.68-i*.23)+.23*Math.sin(i*.32+t*.24))*s,r=(.58*Math.exp(-((i-4.8)**2+(t+3)**2)/7)+.51*Math.exp(-((i-5.4)**2+(t-1)**2)/2.7)+.34*Math.exp(-((i+5.8)**2+(t+2.6)**2)/3.4))*s,a=n<-.12?-.12+(n+.12)*.59:n,c=.12*Math.sin(t*2.2+i*.4)*Math.cos(i*2.7-t*.65)+.045*Math.sin(t*5.1+i*2.4),l=a+o+r+(.063*Math.sin(t*.9+i*1.3)+c)*Se(e,-.27,1.05),h=(1-Se(Math.abs(i-un(t)),1.17,1.88))*Se(e,.02,.68)*Se(6.88-Math.abs(t),0,1);if(i>.35){const f=.54+.045*Se(i,2.25,4.65),u=Se(t-Oo(i),.76,1.42)*(1-Se(t,-.9,.62))*Se(i,.62,1.7)*(1-Se(i,5.3,6.6)),d=Se(i,.62,1.72)*(1-Se(i,5.32,6.15))*Se(-t,3.7,4.48)*(1-Se(-t,7.46,8.58)),p=Gt.lerp(Gt.lerp(l,Math.min(l,.195+.04*Math.sin(3*i+t)),u),.524,d),E=1-Se(Ni(i,t),.07,.86),g=Kh(i,t,Gt.lerp(p,f,E));return Gt.lerp(.555,g,Se(cs(i,t),0,.33))}return Kh(i,t,Gt.lerp(ss(i,t)?Math.min(.28,l):l,.34+.036*Math.cos(t*1.25),h))}const Df=`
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
`,bf=new ee({roughness:.89}),y1=yw();bf.onBeforeCompile=i=>{i.uniforms.rootShade={value:Ys},i.uniforms.grassFibre={value:y1},i.uniforms.filmTurf=Ti,i.vertexShader=`varying vec3 groundPoint;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 groundPoint=position;`),i.fragmentShader=`uniform sampler2D grassFibre; uniform bool filmTurf;
`+No+Df+`varying vec3 groundPoint;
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
    #include <opaque_fragment>`)};const Ti={value:!0},On=new zn({uniforms:{studio:vn,cinematic:Ti,bridgeEnds:{value:Dw},floorDepth:{value:null},unproject:{value:new oe},time:{value:0},sun:{value:mn},reflected:{value:null},substrate:{value:null},screenSize:{value:new pt(1,1)}},vertexShader:b1,fragmentShader:`
varying vec3 positionWorld;
uniform float time;
uniform vec3 sun;
uniform bool studio;
uniform bool cinematic;
${dl}
${Mf}
uniform vec4 bridgeEnds;
uniform vec3 rings[5];
uniform vec4 fishPose[3];
uniform mat4 mirrorVP;
uniform sampler2D reflectedDepth, movingImage, movingDepth;
uniform sampler2D substrate, reflected, floorDepth;
uniform mat4 unproject;
uniform vec2 screenSize;
${No}
${pf}
${mw}
${pl}
${Kw}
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
  vec3 eye=normalize(cameraPosition-positionWorld);
  float viewDistance=length(cameraPosition-positionWorld);
  float offshore=ocean*smoothstep(12.,25.,length(p));
  vec3 sea=vec3(0.);
  if(offshore>0.)sea=openWater(p,eye,viewDistance);
  if(offshore>=1.){
    gl_FragColor=vec4(sea,1.);
    #include <colorspace_fragment>
    return;
  }
  vec3 n=waveNormal(p);
  float calm=studio?1.-ocean:0.;
  n.xz*=mix(.55,1.,ocean)*(1.-.39*calm);
  n.xz+=vec2(noise(p*vec2(12.,19.)+time*.5)-.5,noise(p*vec2(10.,24.)-time*.45)-.5)*mix(.045,.027,calm);
  if(calm>.01)n.xz+=(contactSlope(p)+windSlope(p))*calm;
  for(int i=0;i<5;i++)n.xz+=rippleSlope(p,rings[i]);
  n=normalize(n);

  vec2 screen=gl_FragCoord.xy/screenSize;
  // Project the normal onto camera right/up, including when orbiting.
  vec2 bend=mix(n.xz,(mat3(viewMatrix)*vec3(n.x,0.,n.z)).xy,calm);
  vec2 uv=clamp(screen+bend*(.003+depth*.014),vec2(.002),vec2(.998));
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
  float direct=calm>.01?poolSun(positionWorld):1.;
  vec2 lightField=mix(p+n.xz*.11,bed,.31);
  float caustics=lightNet(lightField*1.29)*.55+lightNet(lightField*2.53+.84)*.24;
  vec3 absorption=exp(-vec3(4.4,1.82,1.49)*(column+.08));
  vec3 shallows=refracted*absorption+vec3(.002,.39,.36)*(1.-absorption);
  shallows+=vec3(1.,1.06,.64)*caustics*exp(-1.78*column);
  if(studio){
    // Red attenuates first. Keep the warm stone visible through the first
    // few centimetres, then transition through jade to deeper turquoise.
    float travel=column*mix(1.28,1.,eye.y);
    vec3 clear=exp(-vec3(3.48,1.27,1.05)*travel);
    vec3 scatter=mix(vec3(.012,.45,.38),vec3(.003,.31,.365),smoothstep(.12,.74,column));
    vec3 bottom=refracted*clear+scatter*(1.-clear);
    float net=bedLight(bed+.06*n.xz);
    float focus=smoothstep(.008,.11,column)*exp(-1.36*column);
    bottom+=vec3(.46,.61,.38)*net*focus*direct*(.19+.64*noise(bed*3.1+time*.21));
    shallows=mix(shallows,bottom,calm);
  }
  // Trace the light from the refracted riverbed up to each fish. Broaden
  // the penumbra as the body moves farther from the bottom.
  if(length(p-vec2(0.,-.7))<3.5){
    vec3 wetSun=refract(-sun,vec3(0.,1.,0.),.75);
    for(int i=0;i<3;i++){
      vec4 pose=fishPose[i];
      float gap=max(0.,pose.y-floorPos.y);
      float airGap=max(0.,pose.y-positionWorld.y);
      vec2 offset=wetSun.xz/max(.1,-wetSun.y)*min(column,gap)-sun.xz/sun.y*airGap;
      vec2 d=floorPos.xz-offset-pose.xz;
      vec2 axis=vec2(cos(pose.w),-sin(pose.w));
      vec2 ellipse=vec2(dot(d,axis),dot(d,vec2(-axis.y,axis.x)));
      ellipse/=vec2(.21,.077)*(1.26-.19*float(i))+.11*gap;
      float shade=exp(-1.35*dot(ellipse,ellipse))*exp(-1.22*gap);
      shallows*=1.-.68*shade*smoothstep(.0,.06,gap);
    }
  }
  vec3 blue=mix(vec3(.002,.322,.314),vec3(.008,.325,.68),ocean);
  vec3 color=mix(shallows,blue,mix(smoothstep(.40,1.,depth)*.31,1.,ocean));
  vec3 mirror=reflect(-eye,n);
  vec3 reflection=mix(vec3(.48,.68,.72),vec3(.17,.43,.66),smoothstep(.05,.68,mirror.y));
  reflection+=.14*noise(mirror.xz*7.+mirror.y*2.);
  // Project the actual water point into the reflected camera. Perturb the
  // reflected ray in world space so waves stay aligned through every turn.
  vec4 flatClip=mirrorVP*vec4(positionWorld,1.);
  vec2 flatUv=.5+.5*flatClip.xy/flatClip.w;
  float travelToShore=mirrorTravel(texture2D(reflectedDepth,flatUv).r,flatClip.w);
  float travelToActor=mirrorTravel(texture2D(movingDepth,flatUv).r,flatClip.w);
  float rayLength=mix(1.65,clamp(travelToShore,.035,2.8),calm);
  vec4 waveClip=mirrorVP*vec4(positionWorld+mirror*rayLength,1.);
  vec2 offset=.5+.5*waveClip.xy/max(.001,waveClip.w)-flatUv;
  vec2 edge=min(flatUv,1.-flatUv);
  offset*=smoothstep(.0,.055,min(edge.x,edge.y));
  vec2 reflectedUv=clamp(flatUv+offset,.001,.999);
  vec3 shore=texture2D(reflected,reflectedUv).rgb;
  // Near subjects have less distance for their reflected rays to diverge.
  vec4 actorClip=mirrorVP*vec4(positionWorld+mirror*min(travelToActor,.93),1.);
  vec2 actorOffset=.5+.5*actorClip.xy/max(.001,actorClip.w)-flatUv;
  vec2 actorUv=clamp(flatUv+mix(offset*.42,actorOffset,calm),.001,.999);
  vec4 subject=texture2D(movingImage,actorUv);
  float visible=float(texture2D(movingDepth,actorUv).r<texture2D(reflectedDepth,actorUv).r);
  shore=mix(shore,subject.rgb,visible*subject.a);
  reflection=mix(shore,reflection,ocean);
  vec2 ripple=p+vec2(sin(4.7*p.y+time)+sin(p.x*3.-time),sin(p.x*5.3+p.y*2.+time))*.076;
  float stripes=noise(ripple*vec2(8.,15.)+vec2(time*.27,time*.92)+1.5*n.xz);
  stripes=.64*stripes+.36*noise(ripple.yx*vec2(20.,12.)+vec2(-time*.47,time*.64));
  float facing=clamp(dot(eye,n),0.,1.);
  float fresnel=.035+.965*pow(1.-facing,3.7);
  float poolReflection=.14+.82*pow(1.-facing,2.15);
  // A shallow stone close to the surface is a stronger cue than remote sky.
  float clarity=smoothstep(.015,.45,column);
  float glass=.037+.87*pow(1.-facing,3.15);
  poolReflection=mix(poolReflection,glass*(.51+.49*clarity),calm);
  fresnel=mix(poolReflection,fresnel,ocean);
  color*=.43+.57*smoothstep(.0,.63,depth);
  // Broad occlusion beneath the deck and along the shaded edge of the stream.
  vec2 span=normalize(bridgeEnds.zw-bridgeEnds.xy);
  vec2 delta=p-bridgeEnds.xy;
  float side=abs(dot(delta,vec2(-span.y,span.x)));
  float deckShade=(1.-smoothstep(.48,1.68,side))*step(0.,dot(delta,span))*step(dot(delta,span),length(bridgeEnds.zw-bridgeEnds.xy));
  float arch=(1.-smoothstep(.54,1.25,side))*smoothstep(-.12,.26,dot(delta,span))*
    smoothstep(-.12,.26,length(bridgeEnds.zw-bridgeEnds.xy)-dot(delta,span));
  deckShade=mix(deckShade,arch,calm);
  color*=mix(vec3(1.),vec3(.34,.51,.55),deckShade);
  color*=mix(vec3(1.),vec3(.55,.68,.73),calm*(1.-direct));
  reflection*=mix(vec3(1.),vec3(.53,.76,.79),calm*deckShade);
  color*=1.+.29*calm*(1.-smoothstep(.03,.53,depth));
  fresnel=max(fresnel,.52*visible*subject.a);
  color=mix(color,reflection,clamp(fresnel,0.,1.));
  color=mix(color,vec3(.009,.40,.68),.44*ocean);
  float gloss=smoothstep(.68,.88,stripes+(.32+.63*calm)*n.z);
  color+=vec3(.59,.86,.93)*gloss*(1.-ocean)*(.072+.28*pow(1.-eye.y,2.));
  float spark=pow(max(0.,dot(n,normalize(eye+sun))),185.);
  spark+=smoothstep(.125,.235,dot(n.xz,vec2(.28,-1.)))*smoothstep(.47,.72,noise(p*9.+time*.22));
  color+=vec3(.93,.78,.50)*spark*mix(.46,.22,ocean)*(.25+.75*noise(p*5.6+time*.12));
  float shoreline=d+.22+sin(p.y*.9+p.x*1.3)*.11;
  float foam=smoothstep(.32,.88,noise(p*8.+vec2(0,time*.42)))*exp(-24.*abs(shoreline+wave(p)*1.5));
  float wash=exp(-7.*abs(shoreline+.33+sin(time*.73+p.y*.47)*.10))*smoothstep(.44,.82,noise(p*6.3));
  color=mix(color,vec3(.66,.87,.76),foam*.45*(1.-.87*calm)+wash*ocean*.28);
  float shelfFade=ocean*smoothstep(8.,24.,length(p));
  color*=mix(vec3(1.),vec3(.32,.55,.83),shelfFade);
  color=air(color,mix(viewDistance,min(viewDistance,23.),shelfFade));
  if(studio){
    vec3 pool=color*vec3(.94,1.015,1.045)+vec3(.0,.006,.009)*(1.-ocean);
    pool=mix(pool,pool*vec3(.73,.91,.96),deckShade*.64);
    pool+=vec3(.98,.87,.68)*spark*(1.-ocean)*.18;
    color=studioPrint(pool,screen);
  }else if(cinematic)color=gradeCove(color*vec3(.965,1.04,1.035),gl_FragCoord.xy/screenSize);
  gl_FragColor=vec4(mix(color,sea,offshore),1.);
  #include <colorspace_fragment>
}`}),T1=new zn({side:on,depthWrite:!1,uniforms:{...na,studio:vn,sun:{value:mn}},vertexShader:"varying vec3 ray;void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`
varying vec3 ray;
${Af}
uniform bool studio;
uniform vec3 sun;
${No}
void main(){
  vec3 r=normalize(ray);
  vec3 color=mix(vec3(.55,.79,.85),vec3(.056,.40,.91),smoothstep(-.015,.31,r.y));
  if(studio){ color=islandSky(r); }else{
  vec2 p=r.xz / max(.035,r.y+.08);
  float cloud=noise(p*.53+vec2(7.,4.))* .61 + noise(p*1.14+32.)*.28+noise(p*2.1)*.11;
  vec2 billow=vec2(atan(r.x,-r.z),r.y)*vec2(6.,9.);
  float lumps=noise(billow)*.52+noise(billow*2.15)*.27+noise(billow*4.7)*.14+noise(billow*10.)*.07;
  cloud=mix(cloud,lumps,.77);
  float fade=smoothstep(.0,.075,r.y);
  color=mix(color,vec3(.94,.95,.88),smoothstep(.502,.65,cloud)*fade*.9);
  color+=vec3(.62,.44,.22)*pow(max(0.,dot(r,sun)),55.)*.72;
  }
  gl_FragColor=vec4(color,1.);
  #include <colorspace_fragment>
}`}),za={sunlight:{eye:[-2.75,2.22,-2.65],aim:[-.15,3.11,-4.05]},companion:{eye:[0,0,0],aim:[0,0,0]},leaf:{eye:[2.28,7.62,-3.24],aim:[2.71,5.65,-5.11]},bend:{eye:[-2.84,1.213,1.005],aim:[-2.265,.636,-.028]},garden:{eye:[-5.83,.972,1.65],aim:[-5.19,.669,1.16]},path:{eye:[-4.18,2.09,4.64],aim:[-1.35,1.02,-3.2]},east:{eye:[.77,2.15,-.67],aim:[5.17,1.91,-.84]},treehouse:{eye:[.1,3.83,.39],aim:[3.1,2.29,-6.35]},shore:{eye:[-1.95,1.31,2.69],aim:[1.19,-.64,-3.94]},map:{eye:[7.75,20,11.3],aim:[0,0,0]}},be=document.querySelector("#viewport"),Qs=matchMedia("(prefers-reduced-motion: reduce)");function ki(i){return()=>(i=Math.imul(1664525,i)+1013904223>>>0,i/4294967296)}function Po(i,t){const e=Qn(i,t);if(cs(i,t)<.08||ul(i,t)||Ni(i,t)<.09||ia(i,t,.13))return e;const n=Se(Math.abs(i-un(t)),1.21,1.51)*Se(gn(i,t),-.12,.39),s=Math.sin(5.1*i+2.7*t)*Math.cos(4.2*t-1.7*i),o=Math.sin(9.8*i-3.3*t)*Math.sin(7.8*t+2.6*i);return e+n*(.047+.041*s+.019*o)}function _1(){const i=new We(26,26,280,280);i.rotateX(-Math.PI*.5);const t=i.attributes.position;for(let e=0;e<t.count;e++){const n=t.getX(e),s=t.getZ(e);t.setY(e,Po(n,s))}return i.computeVertexNormals(),new Zt(i,bf)}function P1(i){const t=ki(524),e=new Float32Array(21);e.set([-.02,0,0,.02,0,0,-.016,.29,.018,.014,.29,.018,-.01,.53,.1,.009,.53,.1,-.005,.71,.208]);const n=new xe;n.setAttribute("position",new rn(e,3)),n.setIndex([0,1,2,1,3,2,2,3,4,3,5,4,4,5,6]),n.computeVertexNormals();const s=134e3,o=new an(n,new ee({color:16777215,roughness:1,side:Te}),s);o.material.onBeforeCompile=h=>{h.uniforms.rootShade={value:Ys},h.uniforms.filmTurf=Ti,h.vertexShader=`varying float tip;
`+h.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 tip=position.y;`),h.fragmentShader=No+Df+`uniform bool filmTurf; varying float tip;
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
      normal=normalize(mix(normal,mat3(viewMatrix)*vec3(0.,1.,0.),.86));`)};const r=new Me,a=new It;let c=0;for(let h=0;h<37e3&&c<104993;h++){const f=-8.5+t()*17,u=-8.4+t()*16.8,d=gn(u,f);if(cs(u,f)<.08||ul(u,f)||Ni(u,f)<.09||ss(u,f)||ia(u,f,.07)||d<-.26+t()*.32||Math.abs(f)<6.55&&Math.abs(u-un(f))<1.17+t()*.08)continue;const p=.5+.5*Math.sin(u*4+f*2.1)*Math.cos(f*3.7-u),E=.04+p*.044+Math.pow(t(),3)*.034,g=t();for(let A=0;A<7;A++){const M=u+(t()-.5)*.22,S=f+(t()-.5)*.22;r.position.set(M,Po(M,S)-.012,S),r.rotation.set(0,t()*6.28,(t()-.5)*.54),r.scale.set(.33+t()*.23,E*(.66+t()*.49),E*.95),r.updateMatrix(),a.setHSL(.195+g*.012+p*.022,.62+t()*.12,.183+t()*.026+p*.033),o.setMatrixAt(c,r.matrix),o.setColorAt(c++,a)}}const l=ki(383);for(const[h,f]of[[-5.31,1.19],[-1.91,1.24]])for(let u=0;u<12800&&c<s;u++){const d=h+1.48*(l()-.5),p=f+1.56*(l()-.5),E=1-Se(Math.hypot(d-h,p-f),.4,.74);if(l()>E||Math.abs(d-un(p))<1.245||gn(d,p)<.12||ss(d,p))continue;r.position.set(d,Po(d,p)-.009,p),r.rotation.set(0,l()*6.28,(l()-.5)*.65);const g=Math.sin(d*22+p*7)*Math.sin(p*16-d*6);r.scale.set(.13+.08*l(),.052+.034*l()+.013*g,.058),r.updateMatrix(),a.setHSL(.194+.023*l(),.61,.2+.058*l()),o.setMatrixAt(c,r.matrix),o.setColorAt(c++,a)}return o.count=c,i.add(o),o}function Rf(){const i=document.createElement("canvas");i.width=i.height=384;const t=i.getContext("2d"),e=ki(24013),n=t.createImageData(384,384);for(let o=0;o<n.data.length;o+=4){const r=224+Math.round(e()*31);n.data.set([r,r,r,255],o)}t.putImageData(n,0,0),t.fillStyle="rgba(88,69,49,.13)";for(let o=0;o<1150;o++){const r=.2+e()*1.16;t.beginPath(),t.ellipse(e()*384,e()*384,r,r*.5,e()*Math.PI,0,Math.PI*2),t.fill()}for(let o=0;o<750;o++){const r=e()*384,a=e()*384,c=1+e()**3*24,l=t.createRadialGradient(r,a,0,r,a,c);l.addColorStop(0,e()<.58?"rgba(255,244,221,.39)":"rgba(175,107,75,.15)"),l.addColorStop(1,"rgba(245,209,166,0)"),t.fillStyle=l,t.fillRect(r-c,a-c,c*2,c*2)}const s=new Vs(i);return s.wrapS=s.wrapT=es,s.colorSpace=Ye,s.anisotropy=4,s}let _i;function U1(i){const t=ki(783),e=new pe(1,20,14),n=e.getAttribute("position");for(let l=0;l<n.count;l++){const h=n.getX(l),f=n.getY(l),u=n.getZ(l),d=1+Math.sin(h*7.4+u*2.1)*Math.sin(f*5.2+u*4.8)*.061;n.setXYZ(l,h*d,f*d,u*d)}e.computeVertexNormals();const s=new an(e,new ee({color:16777215,roughness:.68,map:_i??=Rf(),normalMap:wi("stone"),normalScale:new pt(.57,.57)}),760);Jw(s.material);const o=new Me,r=new It,a=[];let c=0;for(let l=0;l<1500&&c<440;l++){const h=l%3===0,f=t()*Math.PI*2,u=h?-.45+Math.sin(f)*(7.26+t()*.7):-7.3+t()*10.75,d=l%2===0?-1:1,p=h?-.42+Math.cos(f)*(7.72+t()*.53):Xr(Math.min(u,1.42))+d*(Kr(Math.min(u,1.42))-.56+t()*.72),E=gn(p,u);if(cs(p,u)<.08||Ni(p,u)<.21||ia(p,u,.08)||E<-.55||E>.51||Math.abs(u)<6.4&&Math.abs(p-un(u))<1.19)continue;const g=.044+Math.pow(t(),2.4)*.254;An(p,u,g*1.85),o.position.set(p,Qn(p,u)-g*.06,u),o.scale.set(g*(1+t()*.52),g*(.42+t()*.35),g*(.73+t()*.45)),o.rotation.set(t()*.2,t()*6.28,t()*.25),o.updateMatrix();const A=(Ii-o.position.y)/o.scale.y;Math.abs(A)<.94&&g>.09&&u>-3.5&&u<2.3&&Math.abs(p)<3.6&&a.push(new O(p,u,Math.sqrt(1-A*A)*Math.sqrt(o.scale.x*o.scale.z))),r.setHSL(.065+t()*.068,.15+t()*.15,.52+t()*.22),s.setMatrixAt(c,o.matrix),s.setColorAt(c++,r)}for(let l=0;l<420&&c<630;l++){const h=-7.8+t()*12.5,f=Xr(Math.min(h,1.42))+(t()-.5)*2*Kr(Math.min(h,1.42)),u=gn(f,h);if(u>-.44||u<-1.49)continue;const d=.044+Math.pow(t(),1.6)*.205,p=Math.min(Qn(f,h)+d*.34,-.14-d*.62);o.position.set(f,p,h),o.rotation.set(t()*.25,t()*6.28,t()*.28),o.scale.set(d*(1+t()*.36),d*.62,d*(.72+t()*.31)),o.updateMatrix(),r.setHSL(.1+t()*.09,.13+t()*.24,.38+t()*.26),s.setMatrixAt(c,o.matrix),s.setColorAt(c++,r)}return s.count=c,i.add(s),a.sort((l,h)=>h.z-l.z)}function F1(i){const t=new pe(1,20,14),e=t.getAttribute("position");for(let c=0;c<e.count;c++){const l=e.getX(c),h=e.getY(c),f=e.getZ(c),u=1+.061*Math.sin(l*6+f*4)*Math.sin(f*7+h*3);e.setXYZ(c,l*u,h*u,f*u)}t.computeVertexNormals();const n=new an(t,new ee({color:16777215,roughness:.96,map:_i,bumpMap:_i,bumpScale:.006}),78);n.material.onBeforeCompile=c=>{c.fragmentShader=No+c.fragmentShader.replace("#include <opaque_fragment>",`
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
      #include <opaque_fragment>`)};const s=ki(882),o=new Me,r=new It;let a=0;for(let c=0;c<490&&a<78;c++){const l=-7.07+s()*12.23,h=s()<.5?-1:1,f=Xr(Math.min(l,1.42))+h*(Kr(Math.min(l,1.42))+-.22+s()*.55);if(cs(f,l)<.08||Ni(f,l)<.23||ia(f,l,.18)||gn(f,l)<-.1||gn(f,l)>1||Math.abs(f-un(l))<1.39)continue;const u=.085+Math.pow(s(),1.8)*.3;An(f,l,u*1.85),o.position.set(f,Qn(f,l)-u*.08,l),o.rotation.set(0,s()*6.28,0),o.scale.set(u*(.87+s()*.36),u*(.44+s()*.34),u*(.76+s()*.41)),o.updateMatrix(),r.setHSL(.191+s()*.042,.62+s()*.19,.31+s()*.095),n.setMatrixAt(a,o.matrix),n.setColorAt(a++,r)}n.count=a,i.add(n),fl(i,n,ki(104))}async function L1(){const i=new JE({antialias:!0,powerPreference:"high-performance"});await vw(),i.shadowMap.enabled=!0,i.shadowMap.type=uo,i.shadowMap.autoUpdate=!1,i.shadowMap.needsUpdate=!0;const t=new Fw;i.domElement.setAttribute("aria-hidden","true"),be.append(i.domElement);const e=new jc,n=new Kc("#bbe0ff",.018);e.fog=n;const s=KE(e,Pc),o=e.environment;let r;const a=new qu("#fff1db",3.89);a.position.copy(mn).multiplyScalar(30),a.castShadow=!0,a.shadow.mapSize.set(2048,2048),Object.assign(a.shadow.camera,{left:-9,right:9,bottom:-9,top:9,near:12,far:48}),a.shadow.camera.updateProjectionMatrix(),a.shadow.normalBias=.008,a.shadow.bias=-1e-4,a.shadow.radius=4.6,a.shadow.intensity=.92,e.add(a);const c=new Zt(new pe(120,32,18),T1);c.renderOrder=-1,e.add(c);const l=_1();e.add(l),_i=Rf(),nu(e,Qn,gn,un,_i),iu(e,Qn,gn,un),nu(e,Qn,gn,un,_i,!0),iu(e,Qn,gn,un,!0);const h=new Zt(new We(350,350).rotateX(-Math.PI*.5),On);h.position.y=Ii;const f=new xn(52,1,.08,180),u={value:0},{scene:d,target:p,soles:E,focus:g,sunDepth:A,closeLens:M}=u1(f,u,Ti,a.shadow.matrix);On.uniforms.substrate.value=p.texture,On.uniforms.floorDepth.value=p.depthTexture,h.renderOrder=-1,On.depthWrite=!1,d.add(h);const S=U1(e),v=P1(e);F1(e),Pw(e,Qn,gn,un,ki(535));const{flowers:w,padEdges:C}=Ww(e,Qn,gn,un),m=[...C,...S].slice(0,10);for(;m.length<10;)m.push(new O);Object.assign(On.uniforms,{contacts:{value:m},mirrorRange:{value:new pt(f.near,f.far)},waterSunDepth:A,waterSunMatrix:{value:a.shadow.matrix}}),Uw(e,Po,un,_i,ki(4711)),Qw(e,_i),lw(e);const x=uw(e);if(x.show(!0),new URLSearchParams(location.search).has("bake")){Object.assign(window,{coveBake:$h(e,mn,v,l).image.data});return}const P=Lw(i.getContext(),matchMedia("(pointer: coarse)").matches);p.samples=P,be.dataset.samples=String(P);const D=await o1()??$h(e,mn,v,l),B=h1(e,un,Qn),R=Mw(),F=await Iw().catch(j=>(console.warn("Studio lighting unavailable",j),null));kw(B.root),s1(e,D,F),e.traverse(j=>{j instanceof Zt&&j.material.isMeshStandardMaterial&&(j.receiveShadow=!0,j.castShadow=j!==v&&!j.userData.fibres)}),await $w(e);const y=zw(d,Po,un);y(0);const U=Xw(d,e,Qn,w,{sunDepth:A,sunMatrix:{value:a.shadow.matrix}}),L=B.root.clone(),H=new Li({colorWrite:!1,depthWrite:!1});L.traverse(j=>{j instanceof Zt&&(j.material=H)});const N=[],b=[];B.root.traverse(j=>N.push(j)),L.traverse(j=>b.push(j)),e.add(L),d.add(B.root);const V=xw(d);d.environment=e.environment;const Y=a.clone(),nt=s.clone();Y.shadow=a.shadow,d.add(Y,nt);const ut=ww(d,R.splash);On.uniforms.rings={value:[...U.rings,...ut.rings]},On.uniforms.fishPose={value:ut.shadows};const Z=gw(d,[B.root,V.root],[Y,nt],ut.lead),at=new xn,ct=new Sn(1,1,{type:Dn,depthTexture:new mi(1,1)}),T=new Wn(new O(0,1,0),-Ii),I=new oe;Object.assign(On.uniforms,{reflected:{value:ct.texture},reflectedDepth:{value:ct.depthTexture},movingImage:{value:Z.target.texture},movingDepth:{value:Z.target.depthTexture},mirrorVP:{value:I}});const J=new d1(f,i.domElement);J.enableDamping=!0,J.enablePan=!1,J.minDistance=2.62,J.maxDistance=40,J.minPolarAngle=.73;function ot(j){J.maxPolarAngle=j?2.19:Math.PI*.471,J.maxDistance=j?3.95:40}ot(!1);const $=new O,z=new O;let K=!0,G=!1;const tt=new O,et=new O;let dt=0,ft=1;const At=document.querySelector("#options");At.addEventListener("click",j=>{j.target instanceof Element&&j.target.closest("button")&&At.hidePopover()});const xt=document.querySelectorAll("[data-look]");function Ut(j){vn.value=j==="studio"&&!!F,Ti.value=j!=="original",Yw(a,s,e,Ti.value),n.density=vn.value?0:.018,mn.copy(vn.value?zh:Pc),a.position.copy(mn).multiplyScalar(30),Y.position.copy(a.position),vn.value?(Nw(a,s,e),r??=hf(zh),e.environment=r):e.environment=o,d.environment=e.environment,Y.color.copy(a.color),Y.intensity=a.intensity,nt.color.copy(s.color),nt.intensity=s.intensity,d.environmentIntensity=e.environmentIntensity;const St=vn.value?"studio":Ti.value?"cinematic":"original";for(const wt of xt)wt.disabled=wt.dataset.look==="studio"&&!F,wt.setAttribute("aria-pressed",String(wt.dataset.look===St));i.shadowMap.needsUpdate=!0,K=!0}for(const j of xt)j.onclick=()=>Ut(j.dataset.look);const Jt=new URLSearchParams(location.search);Ut(Jt.has("original")?"original":Jt.has("cinematic")?"cinematic":"studio");function Kt(j){M.value!==j&&(M.value=j,be.clientWidth&&be.clientHeight&&X(be.clientWidth,be.clientHeight))}const W=B.visit,Ae=document.querySelector("#stand"),Xt=document.querySelector("#build");function le(){Ae.hidden=!W.isActive(),Ae.textContent=W.activity.seat?"Stand up":"Leave",Xt.hidden=Ae.hidden||W.room!=="workshop",W.room==="workshop"&&(Xt.textContent=x.show(Xt.hidden))}Xt.onclick=()=>{Xt.textContent=x.advance(),i.shadowMap.needsUpdate=K=!0};let Bt="path";function Ee(j=W.activity.returnView){Vt.reset(),Bt=j,W.leave(),le()}Ae.onclick=()=>Ee();const Vt=Cw(document.querySelector("#stick"));let Yt=!1,k=!1;function Q(){Vt.reset(),k&&(B.stop(),K=!0),k=Yt=!1}let it=!1,vt=!1;function mt(j,St,wt=!1){if(W.phase!=="outside"&&j!==W.room){W.phase==="active"&&Ee(j);return}if(Q(),vt=j==="sunlight",ot(vt),it=j==="leaf",Kt(j==="bend"||j==="leaf"),J.minDistance=.83,Er(j)?(W.phase==="outside"&&(!wt&&j==="study"&&B.goToBalcony(),!wt&&j==="workshop"&&B.goToWorkshop(),W.start(j,wt,!St||Qs.matches),J.enabled=!1,le(),i.shadowMap.needsUpdate=!0),$.copy(ui[j].eye),z.copy(ui[j].aim)):($.set(...za[j].eye),z.set(...za[j].aim)),j==="companion"){const Ct=be.clientWidth/be.clientHeight<.82;z.copy(B.root.position).add(new O(Ct?.29:.39,.84,-.05)),$.copy(z).add(new O(0,.16,Ct?1.93:.88))}if(j==="path"&&be.clientWidth/be.clientHeight<.82&&($.set(-3.86,1.89,4.62),z.set(-3.15,.54,-3.08)),(j==="bend"||j==="leaf")&&$.sub(z).multiplyScalar(Math.max(1,.76*be.clientHeight/be.clientWidth)).add(z),Er(j)||j==="treehouse"){const Ct=Math.max(1,.88*be.clientHeight/be.clientWidth);$.sub(z).multiplyScalar(Ct).add(z)}j==="map"&&be.clientWidth/be.clientHeight<.72&&$.multiplyScalar(1.31),G=St&&!Qs.matches,tt.copy(f.position),et.copy(J.target),dt=0,ft=Gt.clamp(.68+.074*tt.distanceTo($),.74,1.9),G?(J.maxDistance=40,J.maxPolarAngle=2.19):(J.minDistance=Er(j)||j==="companion"||j==="garden"||j==="bend"?.83:2.62,f.position.copy($),J.target.copy(z),J.update()),K=!0;for(const Ct of document.querySelectorAll("[data-view]"))Ct.setAttribute("aria-pressed",String(Ct.dataset.view===j))}J.addEventListener("start",()=>{it=!1,G&&ot(vt),G=!1}),J.addEventListener("change",()=>{K=!0});const Dt=Object.keys({...za,...ui}).find(j=>Jt.has(j))??"path";mt(Dt,!1);const Rt=document.querySelector("#water");let ht=Qs.matches;function gt(){Rt.textContent=ht?"Play motion":"Pause motion",Rt.setAttribute("aria-pressed",String(ht))}gt(),Qs.addEventListener("change",()=>{ht=Qs.matches,K=!0,gt()}),Rt.addEventListener("click",()=>{ht=!ht,K=!0,gt()});for(const j of document.querySelectorAll("[data-view]"))j.addEventListener("click",()=>mt(j.dataset.view,!0));function bt(){const{width:j,height:St}=be.getBoundingClientRect();if(!j||!St)return;f.aspect=j/St,f.fov=f.aspect<.82?64:60;const wt=document.querySelector("[data-view][aria-pressed=true]")?.dataset.view;wt&&(Er(wt)||wt==="path"||wt==="treehouse"||wt==="bend")&&mt(wt,!1),it&&mt("leaf",!1),f.updateProjectionMatrix(),X(j,St)}function X(j,St){const wt=matchMedia("(pointer: coarse)").matches,Ct=M.value&&!wt&&t.level===0,Ft=t.ratio(j,St,Ct?Math.max(1.4,devicePixelRatio):devicePixelRatio,wt);i.setDrawingBufferSize(j,St,Ft),be.dataset.quality=["full","balanced","light"][t.level];const Wt=i.getDrawingBufferSize(On.uniforms.screenSize.value),Mt=wt?.6:.8;ct.setSize(Math.ceil(Wt.x*Mt),Math.ceil(Wt.y*Mt)),Z.target.setSize(Math.ceil(Wt.x*.5),Math.ceil(Wt.y*.5)),p.setSize(Wt.x,Wt.y),K=!0}new ResizeObserver(bt).observe(be),bt();let Et=performance.now();i.setAnimationLoop(j=>{const St=j-Et;t.sample(St,!document.hidden&&(!ht||k||G)&&be.clientWidth>0&&be.clientHeight>0)&&X(be.clientWidth,be.clientHeight);const wt=Math.max(0,Math.min(.05,St/1e3));Et=j;const Ct=Vt.input;if(W.phase!=="outside")if(W.phase==="active")Ct.lengthSq()>0&&Ee();else{const Mt=W.phase==="approach",Ot=B.root.position.clone();W.advance(wt);const qt=B.visit.phase;if(Mt){G=!1;const yt=B.root.position.clone().sub(Ot);f.position.add(yt),J.target.add(yt),qt==="enter"&&mt(W.room,!0)}qt==="active"?(Vt.reset(),le()):qt==="outside"&&(J.enabled=!0,mt(Bt,!0)),i.shadowMap.needsUpdate=K=!0}else if(Ct.lengthSq()>0&&wt>0){k||(k=!0,ot(!1),G=it=!1,Kt(!1),document.querySelectorAll("[data-view]").forEach(se=>se.setAttribute("aria-pressed","false")));const Mt=J.getAzimuthalAngle(),Ot=new O(Ct.x,0,Ct.y).applyAxisAngle(new O(0,1,0),Mt).multiplyScalar(wt*1.55),qt=B.root.position.clone();B.steer(Ot,wt),B.root.position;const yt=W.nearby(Ot,B.nearStudy());if(yt){mt(yt,!0,!0);return}if(Yt){const se=B.root.position.clone().sub(qt);f.position.add(se),J.target.add(se)}else{const se=f.position.clone().sub(J.target);se.setLength(Gt.clamp(se.length(),2.8,4.1)),se.y=Math.max(1.03,se.y),J.minDistance=1.4,J.target.copy(B.root.position),J.target.y+=.82,f.position.copy(J.target).add(se),Yt=!0}i.shadowMap.needsUpdate=K=!0}else k&&(B.stop(),k=!1,i.shadowMap.needsUpdate=K=!0);if(G){if(dt+=wt,Ti.value){const Mt=Gt.smootherstep(dt,0,ft);f.position.lerpVectors(tt,$,Mt),J.target.lerpVectors(et,z,Mt),f.position.y+=Math.sin(Math.PI*Mt)*Math.min(.89,.097*tt.distanceTo($)),G=Mt<1}else{const Mt=1-Math.exp(-wt*7.4);f.position.lerp($,Mt),J.target.lerp(z,Mt),G=f.position.distanceToSquared($)>5e-5}G||(ot(vt),J.minDistance=$.distanceTo(z)<2.62?.83:2.62),K=!0}W.phase==="settle"||W.phase==="active"?(G=!1,f.position.copy($),J.target.copy(z),f.lookAt(z)):J.update();const Ft=B.root.position;if(R.update(Ft,gi(Ft.x,Ft.z),ss(Ft.x,Ft.z)||cs(Ft.x,Ft.z)<0,W.phase==="settle"||W.phase==="active"||W.phase==="release"),ht&&!K)return;const Wt=f.position.distanceTo(J.target);g.value=K&&!Qs.matches&&G?Gt.lerp(g.value,Wt,1-Math.exp(-wt*7)):Wt,ht||(na.skyTime.value+=wt),c.position.copy(f.position),K&&(b.forEach((Mt,Ot)=>{Mt.position.copy(N[Ot].position),Mt.quaternion.copy(N[Ot].quaternion),Mt.scale.copy(N[Ot].scale)}),i.setRenderTarget(p),i.render(e,f),A.value=a.shadow.map.depthTexture,On.uniforms.unproject.value.multiplyMatrices(f.matrixWorld,f.projectionMatrixInverse),Aw(f,at),I.multiplyMatrices(at.projectionMatrix,at.matrixWorldInverse),c.position.copy(at.position),i.clippingPlanes=[T],i.setRenderTarget(ct),i.render(e,at),i.clippingPlanes=[],c.position.copy(f.position),i.setRenderTarget(null)),ht||(u.value+=wt,y(u.value),U.update(u.value),ut.update(u.value),!k&&(W.phase==="outside"||W.phase==="active")&&B.idle(u.value),On.uniforms.time.value=u.value*.47),V.update(B.root.position,J.getAzimuthalAngle(),u.value,wt,ht,f.aspect<.82,f.position,W.phase!=="outside"&&W.phase!=="approach"?W.activity.companion:void 0),vn.value&&B.updateSoles(E),Z.render(i,at,T),i.render(d,f),K=!1}),be.dataset.ready="true"}new URLSearchParams(location.search).has("compare")?Kn(()=>import("./comparison-DccOAQlv.js"),__vite__mapDeps([0,1]),import.meta.url):L1().catch(i=>{console.warn("Could not start the terrain study.",i),document.querySelector("#fallback").hidden=!1});
