(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const ac="170",Zh=0,jc=1,Kh=2,Ed=1,Td=2,vi=3,Ai=0,cn=1,vn=2,qi=0,Zs=1,tr=2,Qc=3,tu=4,Jh=5,ls=100,jh=101,Qh=102,tf=103,ef=104,nf=200,sf=201,rf=202,af=203,nl=204,il=205,of=206,lf=207,cf=208,uf=209,df=210,hf=211,ff=212,pf=213,mf=214,sl=0,rl=1,al=2,er=3,ol=4,ll=5,cl=6,ul=7,Ad=0,gf=1,vf=2,Yi=0,_f=1,xf=2,yf=3,oc=4,Mf=5,Sf=6,bf=7,Cd=300,nr=301,ir=302,dl=303,hl=304,to=306,Or=1e3,hs=1001,fl=1002,qn=1003,wf=1004,ia=1005,jn=1006,fo=1007,fs=1008,Ci=1009,Rd=1010,Pd=1011,zr=1012,lc=1013,vs=1014,yi=1015,Kr=1016,cc=1017,uc=1018,sr=1020,Ld=35902,Dd=1021,Id=1022,Wn=1023,Ud=1024,Nd=1025,Ks=1026,rr=1027,Fd=1028,dc=1029,kd=1030,hc=1031,fc=1033,Ia=33776,Ua=33777,Na=33778,Fa=33779,pl=35840,ml=35841,gl=35842,vl=35843,_l=36196,xl=37492,yl=37496,Ml=37808,Sl=37809,bl=37810,wl=37811,El=37812,Tl=37813,Al=37814,Cl=37815,Rl=37816,Pl=37817,Ll=37818,Dl=37819,Il=37820,Ul=37821,ka=36492,Nl=36494,Fl=36495,Od=36283,kl=36284,Ol=36285,zl=36286,Ef=3200,Tf=3201,zd=0,Af=1,Vi="",Qe="srgb",pr="srgb-linear",eo="linear",ge="srgb",Ts=7680,eu=519,Cf=512,Rf=513,Pf=514,Bd=515,Lf=516,Df=517,If=518,Uf=519,Bl=35044,nu="300 es",Mi=2e3,Ga=2001;class mr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const Ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],po=Math.PI/180,Wa=180/Math.PI;function $i(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ke[i&255]+Ke[i>>8&255]+Ke[i>>16&255]+Ke[i>>24&255]+"-"+Ke[t&255]+Ke[t>>8&255]+"-"+Ke[t>>16&15|64]+Ke[t>>24&255]+"-"+Ke[e&63|128]+Ke[e>>8&255]+"-"+Ke[e>>16&255]+Ke[e>>24&255]+Ke[n&255]+Ke[n>>8&255]+Ke[n>>16&255]+Ke[n>>24&255]).toLowerCase()}function Ye(i,t,e){return Math.max(t,Math.min(e,i))}function Nf(i,t){return(i%t+t)%t}function mo(i,t,e){return(1-e)*i+e*t}function Jn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ve(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class _t{constructor(t=0,e=0){_t.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ye(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Wt{constructor(t,e,n,s,r,a,o,l,c){Wt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){const u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],g=n[8],v=s[0],m=s[3],p=s[6],y=s[1],b=s[4],M=s[7],D=s[2],C=s[5],A=s[8];return r[0]=a*v+o*y+l*D,r[3]=a*m+o*b+l*C,r[6]=a*p+o*M+l*A,r[1]=c*v+u*y+h*D,r[4]=c*m+u*b+h*C,r[7]=c*p+u*M+h*A,r[2]=d*v+f*y+g*D,r[5]=d*m+f*b+g*C,r[8]=d*p+f*M+g*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=u*a-o*c,d=o*l-u*r,f=c*r-a*l,g=e*h+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=h*v,t[1]=(s*c-u*n)*v,t[2]=(o*n-s*a)*v,t[3]=d*v,t[4]=(u*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=f*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(go.makeScale(t,e)),this}rotate(t){return this.premultiply(go.makeRotation(-t)),this}translate(t,e){return this.premultiply(go.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const go=new Wt;function Hd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Xa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ff(){const i=Xa("canvas");return i.style.display="block",i}const iu={};function Ir(i){i in iu||(iu[i]=!0,console.warn(i))}function kf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Of(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function zf(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const oe={enabled:!0,workingColorSpace:pr,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ge&&(i.r=bi(i.r),i.g=bi(i.g),i.b=bi(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ge&&(i.r=Js(i.r),i.g=Js(i.g),i.b=Js(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Vi?eo:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function bi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Js(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const su=[.64,.33,.3,.6,.15,.06],ru=[.2126,.7152,.0722],au=[.3127,.329],ou=new Wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),lu=new Wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);oe.define({[pr]:{primaries:su,whitePoint:au,transfer:eo,toXYZ:ou,fromXYZ:lu,luminanceCoefficients:ru,workingColorSpaceConfig:{unpackColorSpace:Qe},outputColorSpaceConfig:{drawingBufferColorSpace:Qe}},[Qe]:{primaries:su,whitePoint:au,transfer:ge,toXYZ:ou,fromXYZ:lu,luminanceCoefficients:ru,outputColorSpaceConfig:{drawingBufferColorSpace:Qe}}});let As;class Bf{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{As===void 0&&(As=Xa("canvas")),As.width=t.width,As.height=t.height;const n=As.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=As}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Xa("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=bi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(bi(e[n]/255)*255):e[n]=bi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Hf=0;class Vd{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Hf++}),this.uuid=$i(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(vo(s[a].image)):r.push(vo(s[a]))}else r=vo(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function vo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Bf.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Vf=0;class un extends mr{constructor(t=un.DEFAULT_IMAGE,e=un.DEFAULT_MAPPING,n=hs,s=hs,r=jn,a=fs,o=Wn,l=Ci,c=un.DEFAULT_ANISOTROPY,u=Vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Vf++}),this.uuid=$i(),this.name="",this.source=new Vd(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new _t(0,0),this.repeat=new _t(1,1),this.center=new _t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Wt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Cd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Or:t.x=t.x-Math.floor(t.x);break;case hs:t.x=t.x<0?0:1;break;case fl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Or:t.y=t.y-Math.floor(t.y);break;case hs:t.y=t.y<0?0:1;break;case fl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}un.DEFAULT_IMAGE=null;un.DEFAULT_MAPPING=Cd;un.DEFAULT_ANISOTROPY=1;class _e{constructor(t=0,e=0,n=0,s=1){_e.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const b=(c+1)/2,M=(f+1)/2,D=(p+1)/2,C=(u+d)/4,A=(h+v)/4,P=(g+m)/4;return b>M&&b>D?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=C/n,r=A/n):M>D?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=C/s,r=P/s):D<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),n=A/r,s=P/r),this.set(n,s,r,e),this}let y=Math.sqrt((m-g)*(m-g)+(h-v)*(h-v)+(d-u)*(d-u));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(h-v)/y,this.z=(d-u)/y,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Gf extends mr{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new _e(0,0,t,e),this.scissorTest=!1,this.viewport=new _e(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:jn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new un(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Vd(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class _s extends Gf{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Gd extends un{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=qn,this.minFilter=qn,this.wrapR=hs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Wf extends un{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=qn,this.minFilter=qn,this.wrapR=hs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ss{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3];const d=r[a+0],f=r[a+1],g=r[a+2],v=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h;return}if(o===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=v;return}if(h!==v||l!==d||c!==f||u!==g){let m=1-o;const p=l*d+c*f+u*g+h*v,y=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){const D=Math.sqrt(b),C=Math.atan2(D,p*y);m=Math.sin(m*C)/D,o=Math.sin(o*C)/D}const M=o*y;if(l=l*m+d*M,c=c*m+f*M,u=u*m+g*M,h=h*m+v*M,m===1-o){const D=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=D,c*=D,u*=D,h*=D}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+u*h+l*f-c*d,t[e+1]=l*g+u*d+c*h-o*f,t[e+2]=c*g+u*f+o*d-l*h,t[e+3]=u*g-o*h-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),h=o(r/2),d=l(n/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"YXZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"ZXY":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"ZYX":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"YZX":this._x=d*u*h+c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h-d*f*g;break;case"XZY":this._x=d*u*h-c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],h=e[10],d=n+o+h;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>h){const f=2*Math.sqrt(1+n-o-h);this._w=(u-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>h){const f=2*Math.sqrt(1+o-n-h);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+u)/f}else{const f=2*Math.sqrt(1+h-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ye(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,o),h=Math.sin((1-e)*u)/c,d=Math.sin(e*u)/c;return this._w=a*h+this._w*d,this._x=n*h+this._x*d,this._y=s*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class T{constructor(t=0,e=0,n=0){T.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(cu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(cu.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),u=2*(o*e-r*s),h=2*(r*n-a*e);return this.x=e+l*c+a*h-o*u,this.y=n+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return _o.copy(this).projectOnVector(t),this.sub(_o)}reflect(t){return this.sub(_o.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ye(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const _o=new T,cu=new Ss;class Ki{constructor(t=new T(1/0,1/0,1/0),e=new T(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(zn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(zn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=zn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,zn):zn.fromBufferAttribute(r,a),zn.applyMatrix4(t.matrixWorld),this.expandByPoint(zn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),sa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),sa.copy(n.boundingBox)),sa.applyMatrix4(t.matrixWorld),this.union(sa)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,zn),zn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Sr),ra.subVectors(this.max,Sr),Cs.subVectors(t.a,Sr),Rs.subVectors(t.b,Sr),Ps.subVectors(t.c,Sr),Ui.subVectors(Rs,Cs),Ni.subVectors(Ps,Rs),Qi.subVectors(Cs,Ps);let e=[0,-Ui.z,Ui.y,0,-Ni.z,Ni.y,0,-Qi.z,Qi.y,Ui.z,0,-Ui.x,Ni.z,0,-Ni.x,Qi.z,0,-Qi.x,-Ui.y,Ui.x,0,-Ni.y,Ni.x,0,-Qi.y,Qi.x,0];return!xo(e,Cs,Rs,Ps,ra)||(e=[1,0,0,0,1,0,0,0,1],!xo(e,Cs,Rs,Ps,ra))?!1:(aa.crossVectors(Ui,Ni),e=[aa.x,aa.y,aa.z],xo(e,Cs,Rs,Ps,ra))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,zn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(zn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(hi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const hi=[new T,new T,new T,new T,new T,new T,new T,new T],zn=new T,sa=new Ki,Cs=new T,Rs=new T,Ps=new T,Ui=new T,Ni=new T,Qi=new T,Sr=new T,ra=new T,aa=new T,ts=new T;function xo(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ts.fromArray(i,r);const o=s.x*Math.abs(ts.x)+s.y*Math.abs(ts.y)+s.z*Math.abs(ts.z),l=t.dot(ts),c=e.dot(ts),u=n.dot(ts);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const Xf=new Ki,br=new T,yo=new T;class no{constructor(t=new T,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Xf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;br.subVectors(t,this.center);const e=br.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(br,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(yo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(br.copy(t.center).add(yo)),this.expandByPoint(br.copy(t.center).sub(yo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const fi=new T,Mo=new T,oa=new T,Fi=new T,So=new T,la=new T,bo=new T;class Wd{constructor(t=new T,e=new T(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,fi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=fi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(fi.copy(this.origin).addScaledVector(this.direction,e),fi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Mo.copy(t).add(e).multiplyScalar(.5),oa.copy(e).sub(t).normalize(),Fi.copy(this.origin).sub(Mo);const r=t.distanceTo(e)*.5,a=-this.direction.dot(oa),o=Fi.dot(this.direction),l=-Fi.dot(oa),c=Fi.lengthSq(),u=Math.abs(1-a*a);let h,d,f,g;if(u>0)if(h=a*l-o,d=a*o-l,g=r*u,h>=0)if(d>=-g)if(d<=g){const v=1/u;h*=v,d*=v,f=h*(h+a*d+2*o)+d*(a*h+d+2*l)+c}else d=r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d<=-g?(h=Math.max(0,-(-a*r+o)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=g?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(a*r+o)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=a>0?-r:r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Mo).addScaledVector(oa,d),f}intersectSphere(t,e){fi.subVectors(t.center,this.origin);const n=fi.dot(this.direction),s=fi.dot(fi)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),u>=0?(r=(t.min.y-d.y)*u,a=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,a=(t.min.y-d.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(t.min.z-d.z)*h,l=(t.max.z-d.z)*h):(o=(t.max.z-d.z)*h,l=(t.min.z-d.z)*h),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,fi)!==null}intersectTriangle(t,e,n,s,r){So.subVectors(e,t),la.subVectors(n,t),bo.crossVectors(So,la);let a=this.direction.dot(bo),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Fi.subVectors(this.origin,t);const l=o*this.direction.dot(la.crossVectors(Fi,la));if(l<0)return null;const c=o*this.direction.dot(So.cross(Fi));if(c<0||l+c>a)return null;const u=-o*Fi.dot(bo);return u<0?null:this.at(u/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class be{constructor(t,e,n,s,r,a,o,l,c,u,h,d,f,g,v,m){be.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,u,h,d,f,g,v,m)}set(t,e,n,s,r,a,o,l,c,u,h,d,f,g,v,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new be().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Ls.setFromMatrixColumn(t,0).length(),r=1/Ls.setFromMatrixColumn(t,1).length(),a=1/Ls.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){const d=a*u,f=a*h,g=o*u,v=o*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=f+g*c,e[5]=d-v*c,e[9]=-o*l,e[2]=v-d*c,e[6]=g+f*c,e[10]=a*l}else if(t.order==="YXZ"){const d=l*u,f=l*h,g=c*u,v=c*h;e[0]=d+v*o,e[4]=g*o-f,e[8]=a*c,e[1]=a*h,e[5]=a*u,e[9]=-o,e[2]=f*o-g,e[6]=v+d*o,e[10]=a*l}else if(t.order==="ZXY"){const d=l*u,f=l*h,g=c*u,v=c*h;e[0]=d-v*o,e[4]=-a*h,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*u,e[9]=v-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const d=a*u,f=a*h,g=o*u,v=o*h;e[0]=l*u,e[4]=g*c-f,e[8]=d*c+v,e[1]=l*h,e[5]=v*c+d,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const d=a*l,f=a*c,g=o*l,v=o*c;e[0]=l*u,e[4]=v-d*h,e[8]=g*h+f,e[1]=h,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=f*h+g,e[10]=d-v*h}else if(t.order==="XZY"){const d=a*l,f=a*c,g=o*l,v=o*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=d*h+v,e[5]=a*u,e[9]=f*h-g,e[2]=g*h-f,e[6]=o*u,e[10]=v*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(qf,t,Yf)}lookAt(t,e,n){const s=this.elements;return wn.subVectors(t,e),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),ki.crossVectors(n,wn),ki.lengthSq()===0&&(Math.abs(n.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),ki.crossVectors(n,wn)),ki.normalize(),ca.crossVectors(wn,ki),s[0]=ki.x,s[4]=ca.x,s[8]=wn.x,s[1]=ki.y,s[5]=ca.y,s[9]=wn.y,s[2]=ki.z,s[6]=ca.z,s[10]=wn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],g=n[2],v=n[6],m=n[10],p=n[14],y=n[3],b=n[7],M=n[11],D=n[15],C=s[0],A=s[4],P=s[8],w=s[12],x=s[1],R=s[5],W=s[9],z=s[13],$=s[2],Y=s[6],q=s[10],it=s[14],H=s[3],ot=s[7],vt=s[11],Rt=s[15];return r[0]=a*C+o*x+l*$+c*H,r[4]=a*A+o*R+l*Y+c*ot,r[8]=a*P+o*W+l*q+c*vt,r[12]=a*w+o*z+l*it+c*Rt,r[1]=u*C+h*x+d*$+f*H,r[5]=u*A+h*R+d*Y+f*ot,r[9]=u*P+h*W+d*q+f*vt,r[13]=u*w+h*z+d*it+f*Rt,r[2]=g*C+v*x+m*$+p*H,r[6]=g*A+v*R+m*Y+p*ot,r[10]=g*P+v*W+m*q+p*vt,r[14]=g*w+v*z+m*it+p*Rt,r[3]=y*C+b*x+M*$+D*H,r[7]=y*A+b*R+M*Y+D*ot,r[11]=y*P+b*W+M*q+D*vt,r[15]=y*w+b*z+M*it+D*Rt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],h=t[6],d=t[10],f=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+r*l*h-s*c*h-r*o*d+n*c*d+s*o*f-n*l*f)+v*(+e*l*f-e*c*d+r*a*d-s*a*f+s*c*u-r*l*u)+m*(+e*c*h-e*o*f-r*a*h+n*a*f+r*o*u-n*c*u)+p*(-s*o*u-e*l*h+e*o*d+s*a*h-n*a*d+n*l*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=t[9],d=t[10],f=t[11],g=t[12],v=t[13],m=t[14],p=t[15],y=h*m*c-v*d*c+v*l*f-o*m*f-h*l*p+o*d*p,b=g*d*c-u*m*c-g*l*f+a*m*f+u*l*p-a*d*p,M=u*v*c-g*h*c+g*o*f-a*v*f-u*o*p+a*h*p,D=g*h*l-u*v*l-g*o*d+a*v*d+u*o*m-a*h*m,C=e*y+n*b+s*M+r*D;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/C;return t[0]=y*A,t[1]=(v*d*r-h*m*r-v*s*f+n*m*f+h*s*p-n*d*p)*A,t[2]=(o*m*r-v*l*r+v*s*c-n*m*c-o*s*p+n*l*p)*A,t[3]=(h*l*r-o*d*r-h*s*c+n*d*c+o*s*f-n*l*f)*A,t[4]=b*A,t[5]=(u*m*r-g*d*r+g*s*f-e*m*f-u*s*p+e*d*p)*A,t[6]=(g*l*r-a*m*r-g*s*c+e*m*c+a*s*p-e*l*p)*A,t[7]=(a*d*r-u*l*r+u*s*c-e*d*c-a*s*f+e*l*f)*A,t[8]=M*A,t[9]=(g*h*r-u*v*r-g*n*f+e*v*f+u*n*p-e*h*p)*A,t[10]=(a*v*r-g*o*r+g*n*c-e*v*c-a*n*p+e*o*p)*A,t[11]=(u*o*r-a*h*r-u*n*c+e*h*c+a*n*f-e*o*f)*A,t[12]=D*A,t[13]=(u*v*s-g*h*s+g*n*d-e*v*d-u*n*m+e*h*m)*A,t[14]=(g*o*s-a*v*s-g*n*l+e*v*l+a*n*m-e*o*m)*A,t[15]=(a*h*s-u*o*s+u*n*l-e*h*l-a*n*d+e*o*d)*A,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,h=o+o,d=r*c,f=r*u,g=r*h,v=a*u,m=a*h,p=o*h,y=l*c,b=l*u,M=l*h,D=n.x,C=n.y,A=n.z;return s[0]=(1-(v+p))*D,s[1]=(f+M)*D,s[2]=(g-b)*D,s[3]=0,s[4]=(f-M)*C,s[5]=(1-(d+p))*C,s[6]=(m+y)*C,s[7]=0,s[8]=(g+b)*A,s[9]=(m-y)*A,s[10]=(1-(d+v))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=Ls.set(s[0],s[1],s[2]).length();const a=Ls.set(s[4],s[5],s[6]).length(),o=Ls.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Bn.copy(this);const c=1/r,u=1/a,h=1/o;return Bn.elements[0]*=c,Bn.elements[1]*=c,Bn.elements[2]*=c,Bn.elements[4]*=u,Bn.elements[5]*=u,Bn.elements[6]*=u,Bn.elements[8]*=h,Bn.elements[9]*=h,Bn.elements[10]*=h,e.setFromRotationMatrix(Bn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Mi){const l=this.elements,c=2*r/(e-t),u=2*r/(n-s),h=(e+t)/(e-t),d=(n+s)/(n-s);let f,g;if(o===Mi)f=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Ga)f=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Mi){const l=this.elements,c=1/(e-t),u=1/(n-s),h=1/(a-r),d=(e+t)*c,f=(n+s)*u;let g,v;if(o===Mi)g=(a+r)*h,v=-2*h;else if(o===Ga)g=r*h,v=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Ls=new T,Bn=new be,qf=new T(0,0,0),Yf=new T(1,1,1),ki=new T,ca=new T,wn=new T,uu=new be,du=new Ss;class ri{constructor(t=0,e=0,n=0,s=ri.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ye(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ye(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ye(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ye(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return uu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(uu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return du.setFromEuler(this),this.setFromQuaternion(du,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ri.DEFAULT_ORDER="XYZ";class Xd{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let $f=0;const hu=new T,Ds=new Ss,pi=new be,ua=new T,wr=new T,Zf=new T,Kf=new Ss,fu=new T(1,0,0),pu=new T(0,1,0),mu=new T(0,0,1),gu={type:"added"},Jf={type:"removed"},Is={type:"childadded",child:null},wo={type:"childremoved",child:null};class Re extends mr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$f++}),this.uuid=$i(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Re.DEFAULT_UP.clone();const t=new T,e=new ri,n=new Ss,s=new T(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new be},normalMatrix:{value:new Wt}}),this.matrix=new be,this.matrixWorld=new be,this.matrixAutoUpdate=Re.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Re.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Xd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ds.setFromAxisAngle(t,e),this.quaternion.multiply(Ds),this}rotateOnWorldAxis(t,e){return Ds.setFromAxisAngle(t,e),this.quaternion.premultiply(Ds),this}rotateX(t){return this.rotateOnAxis(fu,t)}rotateY(t){return this.rotateOnAxis(pu,t)}rotateZ(t){return this.rotateOnAxis(mu,t)}translateOnAxis(t,e){return hu.copy(t).applyQuaternion(this.quaternion),this.position.add(hu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(fu,t)}translateY(t){return this.translateOnAxis(pu,t)}translateZ(t){return this.translateOnAxis(mu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(pi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ua.copy(t):ua.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),wr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pi.lookAt(wr,ua,this.up):pi.lookAt(ua,wr,this.up),this.quaternion.setFromRotationMatrix(pi),s&&(pi.extractRotation(s.matrixWorld),Ds.setFromRotationMatrix(pi),this.quaternion.premultiply(Ds.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(gu),Is.child=t,this.dispatchEvent(Is),Is.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Jf),wo.child=t,this.dispatchEvent(wo),wo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),pi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),pi.multiply(t.parent.matrixWorld)),t.applyMatrix4(pi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(gu),Is.child=t,this.dispatchEvent(Is),Is.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wr,t,Zf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wr,Kf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),h=a(t.shapes),d=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Re.DEFAULT_UP=new T(0,1,0);Re.DEFAULT_MATRIX_AUTO_UPDATE=!0;Re.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Hn=new T,mi=new T,Eo=new T,gi=new T,Us=new T,Ns=new T,vu=new T,To=new T,Ao=new T,Co=new T,Ro=new _e,Po=new _e,Lo=new _e;class Dn{constructor(t=new T,e=new T,n=new T){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Hn.subVectors(t,e),s.cross(Hn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Hn.subVectors(s,e),mi.subVectors(n,e),Eo.subVectors(t,e);const a=Hn.dot(Hn),o=Hn.dot(mi),l=Hn.dot(Eo),c=mi.dot(mi),u=mi.dot(Eo),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;const d=1/h,f=(c*l-o*u)*d,g=(a*u-o*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,gi)===null?!1:gi.x>=0&&gi.y>=0&&gi.x+gi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,gi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,gi.x),l.addScaledVector(a,gi.y),l.addScaledVector(o,gi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Ro.setScalar(0),Po.setScalar(0),Lo.setScalar(0),Ro.fromBufferAttribute(t,e),Po.fromBufferAttribute(t,n),Lo.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Ro,r.x),a.addScaledVector(Po,r.y),a.addScaledVector(Lo,r.z),a}static isFrontFacing(t,e,n,s){return Hn.subVectors(n,e),mi.subVectors(t,e),Hn.cross(mi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Hn.subVectors(this.c,this.b),mi.subVectors(this.a,this.b),Hn.cross(mi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Dn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Dn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return Dn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return Dn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Dn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;Us.subVectors(s,n),Ns.subVectors(r,n),To.subVectors(t,n);const l=Us.dot(To),c=Ns.dot(To);if(l<=0&&c<=0)return e.copy(n);Ao.subVectors(t,s);const u=Us.dot(Ao),h=Ns.dot(Ao);if(u>=0&&h<=u)return e.copy(s);const d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return a=l/(l-u),e.copy(n).addScaledVector(Us,a);Co.subVectors(t,r);const f=Us.dot(Co),g=Ns.dot(Co);if(g>=0&&f<=g)return e.copy(r);const v=f*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(Ns,o);const m=u*g-f*h;if(m<=0&&h-u>=0&&f-g>=0)return vu.subVectors(r,s),o=(h-u)/(h-u+(f-g)),e.copy(s).addScaledVector(vu,o);const p=1/(m+v+d);return a=v*p,o=d*p,e.copy(n).addScaledVector(Us,a).addScaledVector(Ns,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const qd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Oi={h:0,s:0,l:0},da={h:0,s:0,l:0};function Do(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Jt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Qe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=oe.workingColorSpace){return this.r=t,this.g=e,this.b=n,oe.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=oe.workingColorSpace){if(t=Nf(t,1),e=Ye(e,0,1),n=Ye(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Do(a,r,t+1/3),this.g=Do(a,r,t),this.b=Do(a,r,t-1/3)}return oe.toWorkingColorSpace(this,s),this}setStyle(t,e=Qe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Qe){const n=qd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=bi(t.r),this.g=bi(t.g),this.b=bi(t.b),this}copyLinearToSRGB(t){return this.r=Js(t.r),this.g=Js(t.g),this.b=Js(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Qe){return oe.fromWorkingColorSpace(Je.copy(this),t),Math.round(Ye(Je.r*255,0,255))*65536+Math.round(Ye(Je.g*255,0,255))*256+Math.round(Ye(Je.b*255,0,255))}getHexString(t=Qe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.fromWorkingColorSpace(Je.copy(this),e);const n=Je.r,s=Je.g,r=Je.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=oe.workingColorSpace){return oe.fromWorkingColorSpace(Je.copy(this),e),t.r=Je.r,t.g=Je.g,t.b=Je.b,t}getStyle(t=Qe){oe.fromWorkingColorSpace(Je.copy(this),t);const e=Je.r,n=Je.g,s=Je.b;return t!==Qe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Oi),this.setHSL(Oi.h+t,Oi.s+e,Oi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Oi),t.getHSL(da);const n=mo(Oi.h,da.h,e),s=mo(Oi.s,da.s,e),r=mo(Oi.l,da.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Je=new Jt;Jt.NAMES=qd;let jf=0;class bs extends mr{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:jf++}),this.uuid=$i(),this.name="",this.blending=Zs,this.side=Ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nl,this.blendDst=il,this.blendEquation=ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Jt(0,0,0),this.blendAlpha=0,this.depthFunc=er,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=eu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ts,this.stencilZFail=Ts,this.stencilZPass=Ts,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Zs&&(n.blending=this.blending),this.side!==Ai&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==nl&&(n.blendSrc=this.blendSrc),this.blendDst!==il&&(n.blendDst=this.blendDst),this.blendEquation!==ls&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==er&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==eu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ts&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ts&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ts&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ji extends bs{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.combine=Ad,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Fe=new T,ha=new _t;class Un{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Bl,this.updateRanges=[],this.gpuType=yi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ha.fromBufferAttribute(this,e),ha.applyMatrix3(t),this.setXY(e,ha.x,ha.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix3(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix4(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyNormalMatrix(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.transformDirection(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Jn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ve(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Jn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ve(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Jn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ve(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Jn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ve(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Jn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ve(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ve(e,this.array),n=ve(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ve(e,this.array),n=ve(n,this.array),s=ve(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=ve(e,this.array),n=ve(n,this.array),s=ve(s,this.array),r=ve(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Bl&&(t.usage=this.usage),t}}class Yd extends Un{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class $d extends Un{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Ie extends Un{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Qf=0;const Ln=new be,Io=new Re,Fs=new T,En=new Ki,Er=new Ki,We=new T;class fn extends mr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qf++}),this.uuid=$i(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Hd(t)?$d:Yd)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Wt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ln.makeRotationFromQuaternion(t),this.applyMatrix4(Ln),this}rotateX(t){return Ln.makeRotationX(t),this.applyMatrix4(Ln),this}rotateY(t){return Ln.makeRotationY(t),this.applyMatrix4(Ln),this}rotateZ(t){return Ln.makeRotationZ(t),this.applyMatrix4(Ln),this}translate(t,e,n){return Ln.makeTranslation(t,e,n),this.applyMatrix4(Ln),this}scale(t,e,n){return Ln.makeScale(t,e,n),this.applyMatrix4(Ln),this}lookAt(t){return Io.lookAt(t),Io.updateMatrix(),this.applyMatrix4(Io.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fs).negate(),this.translate(Fs.x,Fs.y,Fs.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ie(n,3))}else{for(let n=0,s=e.count;n<s;n++){const r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ki);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new T(-1/0,-1/0,-1/0),new T(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];En.setFromBufferAttribute(r),this.morphTargetsRelative?(We.addVectors(this.boundingBox.min,En.min),this.boundingBox.expandByPoint(We),We.addVectors(this.boundingBox.max,En.max),this.boundingBox.expandByPoint(We)):(this.boundingBox.expandByPoint(En.min),this.boundingBox.expandByPoint(En.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new no);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new T,1/0);return}if(t){const n=this.boundingSphere.center;if(En.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];Er.setFromBufferAttribute(o),this.morphTargetsRelative?(We.addVectors(En.min,Er.min),En.expandByPoint(We),We.addVectors(En.max,Er.max),En.expandByPoint(We)):(En.expandByPoint(Er.min),En.expandByPoint(Er.max))}En.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)We.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(We));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)We.fromBufferAttribute(o,c),l&&(Fs.fromBufferAttribute(t,c),We.add(Fs)),s=Math.max(s,n.distanceToSquared(We))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Un(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let P=0;P<n.count;P++)o[P]=new T,l[P]=new T;const c=new T,u=new T,h=new T,d=new _t,f=new _t,g=new _t,v=new T,m=new T;function p(P,w,x){c.fromBufferAttribute(n,P),u.fromBufferAttribute(n,w),h.fromBufferAttribute(n,x),d.fromBufferAttribute(r,P),f.fromBufferAttribute(r,w),g.fromBufferAttribute(r,x),u.sub(c),h.sub(c),f.sub(d),g.sub(d);const R=1/(f.x*g.y-g.x*f.y);isFinite(R)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(R),m.copy(h).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(R),o[P].add(v),o[w].add(v),o[x].add(v),l[P].add(m),l[w].add(m),l[x].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let P=0,w=y.length;P<w;++P){const x=y[P],R=x.start,W=x.count;for(let z=R,$=R+W;z<$;z+=3)p(t.getX(z+0),t.getX(z+1),t.getX(z+2))}const b=new T,M=new T,D=new T,C=new T;function A(P){D.fromBufferAttribute(s,P),C.copy(D);const w=o[P];b.copy(w),b.sub(D.multiplyScalar(D.dot(w))).normalize(),M.crossVectors(C,w);const R=M.dot(l[P])<0?-1:1;a.setXYZW(P,b.x,b.y,b.z,R)}for(let P=0,w=y.length;P<w;++P){const x=y[P],R=x.start,W=x.count;for(let z=R,$=R+W;z<$;z+=3)A(t.getX(z+0)),A(t.getX(z+1)),A(t.getX(z+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Un(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const s=new T,r=new T,a=new T,o=new T,l=new T,c=new T,u=new T,h=new T;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),v=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(u),l.add(u),c.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)We.fromBufferAttribute(t,e),We.normalize(),t.setXYZ(e,We.x,We.y,We.z)}toNonIndexed(){function t(o,l){const c=o.array,u=o.itemSize,h=o.normalized,d=new c.constructor(l.length*u);let f=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*u;for(let p=0;p<u;p++)d[g++]=c[f++]}return new Un(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new fn,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,n);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){const d=c[u],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){const f=c[h];u.push(f.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(e))}const r=t.morphAttributes;for(const c in r){const u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,u=a.length;c<u;c++){const h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const _u=new be,es=new Wd,fa=new no,xu=new T,pa=new T,ma=new T,ga=new T,Uo=new T,va=new T,yu=new T,_a=new T;class Xt extends Re{constructor(t=new fn,e=new Ji){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){va.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=o[l],h=r[l];u!==0&&(Uo.fromBufferAttribute(h,t),a?va.addScaledVector(Uo,u):va.addScaledVector(Uo.sub(e),u))}e.add(va)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),fa.copy(n.boundingSphere),fa.applyMatrix4(r),es.copy(t.ray).recast(t.near),!(fa.containsPoint(es.origin)===!1&&(es.intersectSphere(fa,xu)===null||es.origin.distanceToSquared(xu)>(t.far-t.near)**2))&&(_u.copy(r).invert(),es.copy(t.ray).applyMatrix4(_u),!(n.boundingBox!==null&&es.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,es)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=a[m.materialIndex],y=Math.max(m.start,f.start),b=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let M=y,D=b;M<D;M+=3){const C=o.getX(M),A=o.getX(M+1),P=o.getX(M+2);s=xa(this,p,t,n,c,u,h,C,A,P),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const y=o.getX(m),b=o.getX(m+1),M=o.getX(m+2);s=xa(this,a,t,n,c,u,h,y,b,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=a[m.materialIndex],y=Math.max(m.start,f.start),b=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let M=y,D=b;M<D;M+=3){const C=M,A=M+1,P=M+2;s=xa(this,p,t,n,c,u,h,C,A,P),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const y=m,b=m+1,M=m+2;s=xa(this,a,t,n,c,u,h,y,b,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function tp(i,t,e,n,s,r,a,o){let l;if(t.side===cn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Ai,o),l===null)return null;_a.copy(o),_a.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(_a);return c<e.near||c>e.far?null:{distance:c,point:_a.clone(),object:i}}function xa(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,pa),i.getVertexPosition(l,ma),i.getVertexPosition(c,ga);const u=tp(i,t,e,n,pa,ma,ga,yu);if(u){const h=new T;Dn.getBarycoord(yu,pa,ma,ga,h),s&&(u.uv=Dn.getInterpolatedAttribute(s,o,l,c,h,new _t)),r&&(u.uv1=Dn.getInterpolatedAttribute(r,o,l,c,h,new _t)),a&&(u.normal=Dn.getInterpolatedAttribute(a,o,l,c,h,new T),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new T,materialIndex:0};Dn.getNormal(pa,ma,ga,d.normal),u.face=d,u.barycoord=h}return u}class Nt extends fn{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],u=[],h=[];let d=0,f=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ie(c,3)),this.setAttribute("normal",new Ie(u,3)),this.setAttribute("uv",new Ie(h,2));function g(v,m,p,y,b,M,D,C,A,P,w){const x=M/A,R=D/P,W=M/2,z=D/2,$=C/2,Y=A+1,q=P+1;let it=0,H=0;const ot=new T;for(let vt=0;vt<q;vt++){const Rt=vt*R-z;for(let jt=0;jt<Y;jt++){const xe=jt*x-W;ot[v]=xe*y,ot[m]=Rt*b,ot[p]=$,c.push(ot.x,ot.y,ot.z),ot[v]=0,ot[m]=0,ot[p]=C>0?1:-1,u.push(ot.x,ot.y,ot.z),h.push(jt/A),h.push(1-vt/P),it+=1}}for(let vt=0;vt<P;vt++)for(let Rt=0;Rt<A;Rt++){const jt=d+Rt+Y*vt,xe=d+Rt+Y*(vt+1),J=d+(Rt+1)+Y*(vt+1),ct=d+(Rt+1)+Y*vt;l.push(jt,xe,ct),l.push(xe,J,ct),H+=6}o.addGroup(f,H,w),f+=H,d+=it}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Nt(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ar(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function sn(i){const t={};for(let e=0;e<i.length;e++){const n=ar(i[e]);for(const s in n)t[s]=n[s]}return t}function ep(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Zd(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oe.workingColorSpace}const np={clone:ar,merge:sn};var ip=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,sp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Zi extends bs{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ip,this.fragmentShader=sp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ar(t.uniforms),this.uniformsGroups=ep(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Kd extends Re{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new be,this.projectionMatrix=new be,this.projectionMatrixInverse=new be,this.coordinateSystem=Mi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const zi=new T,Mu=new _t,Su=new _t;class rn extends Kd{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Wa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(po*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Wa*2*Math.atan(Math.tan(po*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(zi.x,zi.y).multiplyScalar(-t/zi.z),zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(zi.x,zi.y).multiplyScalar(-t/zi.z)}getViewSize(t,e){return this.getViewBounds(t,Mu,Su),e.subVectors(Su,Mu)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(po*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ks=-90,Os=1;class rp extends Re{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new rn(ks,Os,t,e);s.layers=this.layers,this.add(s);const r=new rn(ks,Os,t,e);r.layers=this.layers,this.add(r);const a=new rn(ks,Os,t,e);a.layers=this.layers,this.add(a);const o=new rn(ks,Os,t,e);o.layers=this.layers,this.add(o);const l=new rn(ks,Os,t,e);l.layers=this.layers,this.add(l);const c=new rn(ks,Os,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===Mi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ga)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,u]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(h,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Jd extends un{constructor(t,e,n,s,r,a,o,l,c,u){t=t!==void 0?t:[],e=e!==void 0?e:nr,super(t,e,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class ap extends _s{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Jd(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:jn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Nt(5,5,5),r=new Zi({name:"CubemapFromEquirect",uniforms:ar(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:cn,blending:qi});r.uniforms.tEquirect.value=e;const a=new Xt(s,r),o=e.minFilter;return e.minFilter===fs&&(e.minFilter=jn),new rp(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}const No=new T,op=new T,lp=new Wt;class as{constructor(t=new T(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=No.subVectors(n,e).cross(op.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(No),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||lp.getNormalMatrix(t),s=this.coplanarPoint(No).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ns=new no,ya=new T;class pc{constructor(t=new as,e=new as,n=new as,s=new as,r=new as,a=new as){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Mi){const n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],u=s[5],h=s[6],d=s[7],f=s[8],g=s[9],v=s[10],m=s[11],p=s[12],y=s[13],b=s[14],M=s[15];if(n[0].setComponents(l-r,d-c,m-f,M-p).normalize(),n[1].setComponents(l+r,d+c,m+f,M+p).normalize(),n[2].setComponents(l+a,d+u,m+g,M+y).normalize(),n[3].setComponents(l-a,d-u,m-g,M-y).normalize(),n[4].setComponents(l-o,d-h,m-v,M-b).normalize(),e===Mi)n[5].setComponents(l+o,d+h,m+v,M+b).normalize();else if(e===Ga)n[5].setComponents(o,h,v,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ns.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ns.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ns)}intersectsSprite(t){return ns.center.set(0,0,0),ns.radius=.7071067811865476,ns.applyMatrix4(t.matrixWorld),this.intersectsSphere(ns)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(ya.x=s.normal.x>0?t.max.x:t.min.x,ya.y=s.normal.y>0?t.max.y:t.min.y,ya.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ya)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function jd(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function cp(i){const t=new WeakMap;function e(o,l){const c=o.array,u=o.usage,h=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,c){const u=l.array,h=l.updateRanges;if(i.bindBuffer(c,o),h.length===0)i.bufferSubData(c,0,u);else{h.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<h.length;f++){const g=h[d],v=h[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,h[d]=v)}h.length=d+1;for(let f=0,g=h.length;f<g;f++){const v=h[f];i.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}class Sn extends fn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,h=t/o,d=e/l,f=[],g=[],v=[],m=[];for(let p=0;p<u;p++){const y=p*d-a;for(let b=0;b<c;b++){const M=b*h-r;g.push(M,-y,0),v.push(0,0,1),m.push(b/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<o;y++){const b=y+c*p,M=y+c*(p+1),D=y+1+c*(p+1),C=y+1+c*p;f.push(b,M,C),f.push(M,D,C)}this.setIndex(f),this.setAttribute("position",new Ie(g,3)),this.setAttribute("normal",new Ie(v,3)),this.setAttribute("uv",new Ie(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Sn(t.width,t.height,t.widthSegments,t.heightSegments)}}var up=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,dp=`#ifdef USE_ALPHAHASH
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
#endif`,hp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,fp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,pp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,mp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,gp=`#ifdef USE_AOMAP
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
#endif`,vp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_p=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,xp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,yp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Mp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Sp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,bp=`#ifdef USE_IRIDESCENCE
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
#endif`,wp=`#ifdef USE_BUMPMAP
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
#endif`,Ep=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Tp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ap=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Cp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Rp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Pp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Lp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Dp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Ip=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,Up=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Np=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Fp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,kp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Op=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Bp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Hp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Vp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Gp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Wp=`#ifdef USE_ENVMAP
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
#endif`,Xp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,qp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Yp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$p=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Zp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Kp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Jp=`#ifdef USE_GRADIENTMAP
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
}`,jp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Qp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,t0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,e0=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,n0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,i0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,s0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,r0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,a0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,o0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,l0=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,c0=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,u0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,d0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,h0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,f0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,p0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,m0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,g0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,v0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,x0=`#if defined( USE_POINTS_UV )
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
#endif`,y0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,M0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,S0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,b0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,w0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,E0=`#ifdef USE_MORPHTARGETS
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
#endif`,T0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,A0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,C0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,R0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,P0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,L0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,D0=`#ifdef USE_NORMALMAP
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
#endif`,I0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,U0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,N0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,F0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,k0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,O0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,z0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,B0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,H0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,V0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,G0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,W0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,X0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,q0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,Y0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,$0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Z0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,K0=`#ifdef USE_SKINNING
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
#endif`,J0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,j0=`#ifdef USE_SKINNING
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
#endif`,Q0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,tm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,em=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,nm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,im=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,sm=`#ifdef USE_TRANSMISSION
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
#endif`,rm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,am=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,om=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const cm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,um=`uniform sampler2D t2D;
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
}`,dm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hm=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mm=`#include <common>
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
}`,gm=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,vm=`#define DISTANCE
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
}`,_m=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,xm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ym=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mm=`uniform float scale;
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
}`,Sm=`uniform vec3 diffuse;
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
}`,bm=`#include <common>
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
}`,wm=`uniform vec3 diffuse;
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
}`,Em=`#define LAMBERT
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
}`,Tm=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Am=`#define MATCAP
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
}`,Cm=`#define MATCAP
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
}`,Rm=`#define NORMAL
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
}`,Pm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Lm=`#define PHONG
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
}`,Dm=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Im=`#define STANDARD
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
}`,Um=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,Nm=`#define TOON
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
}`,Fm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,km=`uniform float size;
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
}`,Om=`uniform vec3 diffuse;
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
}`,zm=`#include <common>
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
}`,Bm=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Hm=`uniform float rotation;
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
}`,Vm=`uniform vec3 diffuse;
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
}`,Zt={alphahash_fragment:up,alphahash_pars_fragment:dp,alphamap_fragment:hp,alphamap_pars_fragment:fp,alphatest_fragment:pp,alphatest_pars_fragment:mp,aomap_fragment:gp,aomap_pars_fragment:vp,batching_pars_vertex:_p,batching_vertex:xp,begin_vertex:yp,beginnormal_vertex:Mp,bsdfs:Sp,iridescence_fragment:bp,bumpmap_pars_fragment:wp,clipping_planes_fragment:Ep,clipping_planes_pars_fragment:Tp,clipping_planes_pars_vertex:Ap,clipping_planes_vertex:Cp,color_fragment:Rp,color_pars_fragment:Pp,color_pars_vertex:Lp,color_vertex:Dp,common:Ip,cube_uv_reflection_fragment:Up,defaultnormal_vertex:Np,displacementmap_pars_vertex:Fp,displacementmap_vertex:kp,emissivemap_fragment:Op,emissivemap_pars_fragment:zp,colorspace_fragment:Bp,colorspace_pars_fragment:Hp,envmap_fragment:Vp,envmap_common_pars_fragment:Gp,envmap_pars_fragment:Wp,envmap_pars_vertex:Xp,envmap_physical_pars_fragment:n0,envmap_vertex:qp,fog_vertex:Yp,fog_pars_vertex:$p,fog_fragment:Zp,fog_pars_fragment:Kp,gradientmap_pars_fragment:Jp,lightmap_pars_fragment:jp,lights_lambert_fragment:Qp,lights_lambert_pars_fragment:t0,lights_pars_begin:e0,lights_toon_fragment:i0,lights_toon_pars_fragment:s0,lights_phong_fragment:r0,lights_phong_pars_fragment:a0,lights_physical_fragment:o0,lights_physical_pars_fragment:l0,lights_fragment_begin:c0,lights_fragment_maps:u0,lights_fragment_end:d0,logdepthbuf_fragment:h0,logdepthbuf_pars_fragment:f0,logdepthbuf_pars_vertex:p0,logdepthbuf_vertex:m0,map_fragment:g0,map_pars_fragment:v0,map_particle_fragment:_0,map_particle_pars_fragment:x0,metalnessmap_fragment:y0,metalnessmap_pars_fragment:M0,morphinstance_vertex:S0,morphcolor_vertex:b0,morphnormal_vertex:w0,morphtarget_pars_vertex:E0,morphtarget_vertex:T0,normal_fragment_begin:A0,normal_fragment_maps:C0,normal_pars_fragment:R0,normal_pars_vertex:P0,normal_vertex:L0,normalmap_pars_fragment:D0,clearcoat_normal_fragment_begin:I0,clearcoat_normal_fragment_maps:U0,clearcoat_pars_fragment:N0,iridescence_pars_fragment:F0,opaque_fragment:k0,packing:O0,premultiplied_alpha_fragment:z0,project_vertex:B0,dithering_fragment:H0,dithering_pars_fragment:V0,roughnessmap_fragment:G0,roughnessmap_pars_fragment:W0,shadowmap_pars_fragment:X0,shadowmap_pars_vertex:q0,shadowmap_vertex:Y0,shadowmask_pars_fragment:$0,skinbase_vertex:Z0,skinning_pars_vertex:K0,skinning_vertex:J0,skinnormal_vertex:j0,specularmap_fragment:Q0,specularmap_pars_fragment:tm,tonemapping_fragment:em,tonemapping_pars_fragment:nm,transmission_fragment:im,transmission_pars_fragment:sm,uv_pars_fragment:rm,uv_pars_vertex:am,uv_vertex:om,worldpos_vertex:lm,background_vert:cm,background_frag:um,backgroundCube_vert:dm,backgroundCube_frag:hm,cube_vert:fm,cube_frag:pm,depth_vert:mm,depth_frag:gm,distanceRGBA_vert:vm,distanceRGBA_frag:_m,equirect_vert:xm,equirect_frag:ym,linedashed_vert:Mm,linedashed_frag:Sm,meshbasic_vert:bm,meshbasic_frag:wm,meshlambert_vert:Em,meshlambert_frag:Tm,meshmatcap_vert:Am,meshmatcap_frag:Cm,meshnormal_vert:Rm,meshnormal_frag:Pm,meshphong_vert:Lm,meshphong_frag:Dm,meshphysical_vert:Im,meshphysical_frag:Um,meshtoon_vert:Nm,meshtoon_frag:Fm,points_vert:km,points_frag:Om,shadow_vert:zm,shadow_frag:Bm,sprite_vert:Hm,sprite_frag:Vm},ut={common:{diffuse:{value:new Jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Wt}},envmap:{envMap:{value:null},envMapRotation:{value:new Wt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Wt},normalScale:{value:new _t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Jt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0},uvTransform:{value:new Wt}},sprite:{diffuse:{value:new Jt(16777215)},opacity:{value:1},center:{value:new _t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}}},Kn={basic:{uniforms:sn([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:sn([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new Jt(0)}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:sn([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new Jt(0)},specular:{value:new Jt(1118481)},shininess:{value:30}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:sn([ut.common,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.roughnessmap,ut.metalnessmap,ut.fog,ut.lights,{emissive:{value:new Jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:sn([ut.common,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.gradientmap,ut.fog,ut.lights,{emissive:{value:new Jt(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:sn([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:sn([ut.points,ut.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:sn([ut.common,ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:sn([ut.common,ut.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:sn([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:sn([ut.sprite,ut.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Wt}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distanceRGBA:{uniforms:sn([ut.common,ut.displacementmap,{referencePosition:{value:new T},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distanceRGBA_vert,fragmentShader:Zt.distanceRGBA_frag},shadow:{uniforms:sn([ut.lights,ut.fog,{color:{value:new Jt(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};Kn.physical={uniforms:sn([Kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Wt},clearcoatNormalScale:{value:new _t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Wt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Wt},sheen:{value:0},sheenColor:{value:new Jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Wt},transmissionSamplerSize:{value:new _t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Wt},attenuationDistance:{value:0},attenuationColor:{value:new Jt(0)},specularColor:{value:new Jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Wt},anisotropyVector:{value:new _t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Wt}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};const Ma={r:0,b:0,g:0},is=new ri,Gm=new be;function Wm(i,t,e,n,s,r,a){const o=new Jt(0);let l=r===!0?0:1,c,u,h=null,d=0,f=null;function g(y){let b=y.isScene===!0?y.background:null;return b&&b.isTexture&&(b=(y.backgroundBlurriness>0?e:t).get(b)),b}function v(y){let b=!1;const M=g(y);M===null?p(o,l):M&&M.isColor&&(p(M,1),b=!0);const D=i.xr.getEnvironmentBlendMode();D==="additive"?n.buffers.color.setClear(0,0,0,1,a):D==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,b){const M=g(b);M&&(M.isCubeTexture||M.mapping===to)?(u===void 0&&(u=new Xt(new Nt(1,1,1),new Zi({name:"BackgroundCubeMaterial",uniforms:ar(Kn.backgroundCube.uniforms),vertexShader:Kn.backgroundCube.vertexShader,fragmentShader:Kn.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(D,C,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),is.copy(b.backgroundRotation),is.x*=-1,is.y*=-1,is.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(is.y*=-1,is.z*=-1),u.material.uniforms.envMap.value=M,u.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Gm.makeRotationFromEuler(is)),u.material.toneMapped=oe.getTransfer(M.colorSpace)!==ge,(h!==M||d!==M.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,h=M,d=M.version,f=i.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new Xt(new Sn(2,2),new Zi({name:"BackgroundMaterial",uniforms:ar(Kn.background.uniforms),vertexShader:Kn.background.vertexShader,fragmentShader:Kn.background.fragmentShader,side:Ai,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=oe.getTransfer(M.colorSpace)!==ge,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||d!==M.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=M,d=M.version,f=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,b){y.getRGB(Ma,Zd(i)),n.buffers.color.setClear(Ma.r,Ma.g,Ma.b,b,a)}return{getClearColor:function(){return o},setClearColor:function(y,b=1){o.set(y),l=b,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(o,l)},render:v,addToRenderList:m}}function Xm(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,a=!1;function o(x,R,W,z,$){let Y=!1;const q=h(z,W,R);r!==q&&(r=q,c(r.object)),Y=f(x,z,W,$),Y&&g(x,z,W,$),$!==null&&t.update($,i.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,M(x,R,W,z),$!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get($).buffer))}function l(){return i.createVertexArray()}function c(x){return i.bindVertexArray(x)}function u(x){return i.deleteVertexArray(x)}function h(x,R,W){const z=W.wireframe===!0;let $=n[x.id];$===void 0&&($={},n[x.id]=$);let Y=$[R.id];Y===void 0&&(Y={},$[R.id]=Y);let q=Y[z];return q===void 0&&(q=d(l()),Y[z]=q),q}function d(x){const R=[],W=[],z=[];for(let $=0;$<e;$++)R[$]=0,W[$]=0,z[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:W,attributeDivisors:z,object:x,attributes:{},index:null}}function f(x,R,W,z){const $=r.attributes,Y=R.attributes;let q=0;const it=W.getAttributes();for(const H in it)if(it[H].location>=0){const vt=$[H];let Rt=Y[H];if(Rt===void 0&&(H==="instanceMatrix"&&x.instanceMatrix&&(Rt=x.instanceMatrix),H==="instanceColor"&&x.instanceColor&&(Rt=x.instanceColor)),vt===void 0||vt.attribute!==Rt||Rt&&vt.data!==Rt.data)return!0;q++}return r.attributesNum!==q||r.index!==z}function g(x,R,W,z){const $={},Y=R.attributes;let q=0;const it=W.getAttributes();for(const H in it)if(it[H].location>=0){let vt=Y[H];vt===void 0&&(H==="instanceMatrix"&&x.instanceMatrix&&(vt=x.instanceMatrix),H==="instanceColor"&&x.instanceColor&&(vt=x.instanceColor));const Rt={};Rt.attribute=vt,vt&&vt.data&&(Rt.data=vt.data),$[H]=Rt,q++}r.attributes=$,r.attributesNum=q,r.index=z}function v(){const x=r.newAttributes;for(let R=0,W=x.length;R<W;R++)x[R]=0}function m(x){p(x,0)}function p(x,R){const W=r.newAttributes,z=r.enabledAttributes,$=r.attributeDivisors;W[x]=1,z[x]===0&&(i.enableVertexAttribArray(x),z[x]=1),$[x]!==R&&(i.vertexAttribDivisor(x,R),$[x]=R)}function y(){const x=r.newAttributes,R=r.enabledAttributes;for(let W=0,z=R.length;W<z;W++)R[W]!==x[W]&&(i.disableVertexAttribArray(W),R[W]=0)}function b(x,R,W,z,$,Y,q){q===!0?i.vertexAttribIPointer(x,R,W,$,Y):i.vertexAttribPointer(x,R,W,z,$,Y)}function M(x,R,W,z){v();const $=z.attributes,Y=W.getAttributes(),q=R.defaultAttributeValues;for(const it in Y){const H=Y[it];if(H.location>=0){let ot=$[it];if(ot===void 0&&(it==="instanceMatrix"&&x.instanceMatrix&&(ot=x.instanceMatrix),it==="instanceColor"&&x.instanceColor&&(ot=x.instanceColor)),ot!==void 0){const vt=ot.normalized,Rt=ot.itemSize,jt=t.get(ot);if(jt===void 0)continue;const xe=jt.buffer,J=jt.type,ct=jt.bytesPerElement,Ct=J===i.INT||J===i.UNSIGNED_INT||ot.gpuType===lc;if(ot.isInterleavedBufferAttribute){const ht=ot.data,kt=ht.stride,Bt=ot.offset;if(ht.isInstancedInterleavedBuffer){for(let Qt=0;Qt<H.locationSize;Qt++)p(H.location+Qt,ht.meshPerAttribute);x.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let Qt=0;Qt<H.locationSize;Qt++)m(H.location+Qt);i.bindBuffer(i.ARRAY_BUFFER,xe);for(let Qt=0;Qt<H.locationSize;Qt++)b(H.location+Qt,Rt/H.locationSize,J,vt,kt*ct,(Bt+Rt/H.locationSize*Qt)*ct,Ct)}else{if(ot.isInstancedBufferAttribute){for(let ht=0;ht<H.locationSize;ht++)p(H.location+ht,ot.meshPerAttribute);x.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let ht=0;ht<H.locationSize;ht++)m(H.location+ht);i.bindBuffer(i.ARRAY_BUFFER,xe);for(let ht=0;ht<H.locationSize;ht++)b(H.location+ht,Rt/H.locationSize,J,vt,Rt*ct,Rt/H.locationSize*ht*ct,Ct)}}else if(q!==void 0){const vt=q[it];if(vt!==void 0)switch(vt.length){case 2:i.vertexAttrib2fv(H.location,vt);break;case 3:i.vertexAttrib3fv(H.location,vt);break;case 4:i.vertexAttrib4fv(H.location,vt);break;default:i.vertexAttrib1fv(H.location,vt)}}}}y()}function D(){P();for(const x in n){const R=n[x];for(const W in R){const z=R[W];for(const $ in z)u(z[$].object),delete z[$];delete R[W]}delete n[x]}}function C(x){if(n[x.id]===void 0)return;const R=n[x.id];for(const W in R){const z=R[W];for(const $ in z)u(z[$].object),delete z[$];delete R[W]}delete n[x.id]}function A(x){for(const R in n){const W=n[R];if(W[x.id]===void 0)continue;const z=W[x.id];for(const $ in z)u(z[$].object),delete z[$];delete W[x.id]}}function P(){w(),a=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:w,dispose:D,releaseStatesOfGeometry:C,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function qm(i,t,e){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),e.update(u,n,1)}function a(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),e.update(u,n,h))}function o(c,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let f=0;for(let g=0;g<h;g++)f+=u[g];e.update(f,n,1)}function l(c,u,h,d){if(h===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)a(c[g],u[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,u,0,d,0,h);let g=0;for(let v=0;v<h;v++)g+=u[v]*d[v];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Ym(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==Wn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const P=A===Kr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Ci&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==yi&&!P)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),D=g>0,C=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:M,vertexTextures:D,maxSamples:C}}function $m(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new as,o=new Wt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){e=u(h,d,0)},this.setState=function(h,d,f){const g=h.clippingPlanes,v=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):c();else{const y=r?0:n,b=y*4;let M=p.clippingState||null;l.value=M,M=u(g,d,b,f);for(let D=0;D!==b;++D)M[D]=e[D];p.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,d,f,g){const v=h!==null?h.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const p=f+v*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let b=0,M=f;b!==v;++b,M+=4)a.copy(h[b]).applyMatrix4(y,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function Zm(i){let t=new WeakMap;function e(a,o){return o===dl?a.mapping=nr:o===hl&&(a.mapping=ir),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===dl||o===hl)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new ap(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class Qd extends Kd{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const $s=4,bu=[.125,.215,.35,.446,.526,.582],cs=20,Fo=new Qd,wu=new Jt;let ko=null,Oo=0,zo=0,Bo=!1;const os=(1+Math.sqrt(5))/2,zs=1/os,Eu=[new T(-os,zs,0),new T(os,zs,0),new T(-zs,0,os),new T(zs,0,os),new T(0,os,-zs),new T(0,os,zs),new T(-1,1,-1),new T(1,1,-1),new T(-1,1,1),new T(1,1,1)];class Hl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){ko=this._renderer.getRenderTarget(),Oo=this._renderer.getActiveCubeFace(),zo=this._renderer.getActiveMipmapLevel(),Bo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Au(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ko,Oo,zo),this._renderer.xr.enabled=Bo,t.scissorTest=!1,Sa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===nr||t.mapping===ir?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ko=this._renderer.getRenderTarget(),Oo=this._renderer.getActiveCubeFace(),zo=this._renderer.getActiveMipmapLevel(),Bo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:jn,minFilter:jn,generateMipmaps:!1,type:Kr,format:Wn,colorSpace:pr,depthBuffer:!1},s=Tu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Tu(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Km(r)),this._blurMaterial=Jm(r,t,e)}return s}_compileMaterial(t){const e=new Xt(this._lodPlanes[0],t);this._renderer.compile(e,Fo)}_sceneToCubeUV(t,e,n,s){const o=new rn(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,d=u.toneMapping;u.getClearColor(wu),u.toneMapping=Yi,u.autoClear=!1;const f=new Ji({name:"PMREM.Background",side:cn,depthWrite:!1,depthTest:!1}),g=new Xt(new Nt,f);let v=!1;const m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,v=!0):(f.color.copy(wu),v=!0);for(let p=0;p<6;p++){const y=p%3;y===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):y===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));const b=this._cubeSize;Sa(s,y*b,p>2?b:0,b,b),u.setRenderTarget(s),v&&u.render(g,o),u.render(t,o)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=h,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===nr||t.mapping===ir;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Au());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new Xt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;Sa(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Fo)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Eu[(s-r-1)%Eu.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new Xt(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*cs-1),v=r/g,m=isFinite(r)?1+Math.floor(u*v):cs;m>cs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${cs}`);const p=[];let y=0;for(let A=0;A<cs;++A){const P=A/v,w=Math.exp(-P*P/2);p.push(w),A===0?y+=w:A<m&&(y+=2*w)}for(let A=0;A<p.length;A++)p[A]=p[A]/y;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:b}=this;d.dTheta.value=g,d.mipInt.value=b-n;const M=this._sizeLods[s],D=3*M*(s>b-$s?s-b+$s:0),C=4*(this._cubeSize-M);Sa(e,D,C,3*M,2*M),l.setRenderTarget(e),l.render(h,Fo)}}function Km(i){const t=[],e=[],n=[];let s=i;const r=i-$s+1+bu.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let l=1/o;a>i-$s?l=bu[a-i+$s-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,g=6,v=3,m=2,p=1,y=new Float32Array(v*g*f),b=new Float32Array(m*g*f),M=new Float32Array(p*g*f);for(let C=0;C<f;C++){const A=C%3*2/3-1,P=C>2?0:-1,w=[A,P,0,A+2/3,P,0,A+2/3,P+1,0,A,P,0,A+2/3,P+1,0,A,P+1,0];y.set(w,v*g*C),b.set(d,m*g*C);const x=[C,C,C,C,C,C];M.set(x,p*g*C)}const D=new fn;D.setAttribute("position",new Un(y,v)),D.setAttribute("uv",new Un(b,m)),D.setAttribute("faceIndex",new Un(M,p)),t.push(D),s>$s&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Tu(i,t,e){const n=new _s(i,t,e);return n.texture.mapping=to,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Sa(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Jm(i,t,e){const n=new Float32Array(cs),s=new T(0,1,0);return new Zi({name:"SphericalGaussianBlur",defines:{n:cs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:mc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:qi,depthTest:!1,depthWrite:!1})}function Au(){return new Zi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:mc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:qi,depthTest:!1,depthWrite:!1})}function Cu(){return new Zi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:mc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:qi,depthTest:!1,depthWrite:!1})}function mc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function jm(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===dl||l===hl,u=l===nr||l===ir;if(c||u){let h=t.get(o);const d=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new Hl(i)),h=c?e.fromEquirectangular(o,h):e.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),h.texture;if(h!==void 0)return h.texture;{const f=o.image;return c&&f&&f.height>0||u&&f&&s(f)?(e===null&&(e=new Hl(i)),h=c?e.fromEquirectangular(o):e.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),o.addEventListener("dispose",r),h.texture):null}}}return o}function s(o){let l=0;const c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Qm(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Ir("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function tg(i,t,e,n){const s={},r=new WeakMap;function a(h){const d=h.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);for(const g in d.morphAttributes){const v=d.morphAttributes[g];for(let m=0,p=v.length;m<p;m++)t.remove(v[m])}d.removeEventListener("dispose",a),delete s[d.id];const f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(h,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function l(h){const d=h.attributes;for(const g in d)t.update(d[g],i.ARRAY_BUFFER);const f=h.morphAttributes;for(const g in f){const v=f[g];for(let m=0,p=v.length;m<p;m++)t.update(v[m],i.ARRAY_BUFFER)}}function c(h){const d=[],f=h.index,g=h.attributes.position;let v=0;if(f!==null){const y=f.array;v=f.version;for(let b=0,M=y.length;b<M;b+=3){const D=y[b+0],C=y[b+1],A=y[b+2];d.push(D,C,C,A,A,D)}}else if(g!==void 0){const y=g.array;v=g.version;for(let b=0,M=y.length/3-1;b<M;b+=3){const D=b+0,C=b+1,A=b+2;d.push(D,C,C,A,A,D)}}else return;const m=new(Hd(d)?$d:Yd)(d,1);m.version=v;const p=r.get(h);p&&t.remove(p),r.set(h,m)}function u(h){const d=r.get(h);if(d){const f=h.index;f!==null&&d.version<f.version&&c(h)}else c(h);return r.get(h)}return{get:o,update:l,getWireframeAttribute:u}}function eg(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*a),e.update(f,n,1)}function c(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*a,g),e.update(f,n,g))}function u(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function h(d,f,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/a,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,v,0,g);let p=0;for(let y=0;y<g;y++)p+=f[y]*v[y];e.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function ng(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function ig(i,t,e){const n=new WeakMap,s=new _e;function r(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0;let d=n.get(o);if(d===void 0||d.count!==h){let x=function(){P.dispose(),n.delete(o),o.removeEventListener("dispose",x)};var f=x;d!==void 0&&d.texture.dispose();const g=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],b=o.morphAttributes.color||[];let M=0;g===!0&&(M=1),v===!0&&(M=2),m===!0&&(M=3);let D=o.attributes.position.count*M,C=1;D>t.maxTextureSize&&(C=Math.ceil(D/t.maxTextureSize),D=t.maxTextureSize);const A=new Float32Array(D*C*4*h),P=new Gd(A,D,C,h);P.type=yi,P.needsUpdate=!0;const w=M*4;for(let R=0;R<h;R++){const W=p[R],z=y[R],$=b[R],Y=D*C*4*R;for(let q=0;q<W.count;q++){const it=q*w;g===!0&&(s.fromBufferAttribute(W,q),A[Y+it+0]=s.x,A[Y+it+1]=s.y,A[Y+it+2]=s.z,A[Y+it+3]=0),v===!0&&(s.fromBufferAttribute(z,q),A[Y+it+4]=s.x,A[Y+it+5]=s.y,A[Y+it+6]=s.z,A[Y+it+7]=0),m===!0&&(s.fromBufferAttribute($,q),A[Y+it+8]=s.x,A[Y+it+9]=s.y,A[Y+it+10]=s.z,A[Y+it+11]=$.itemSize===4?s.w:1)}}d={count:h,texture:P,size:new _t(D,C)},n.set(o,d),o.addEventListener("dispose",x)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const v=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function sg(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,u=l.geometry,h=t.get(l,u);if(s.get(h)!==c&&(t.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return h}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}class th extends un{constructor(t,e,n,s,r,a,o,l,c,u=Ks){if(u!==Ks&&u!==rr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Ks&&(n=vs),n===void 0&&u===rr&&(n=sr),super(null,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:qn,this.minFilter=l!==void 0?l:qn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const eh=new un,Ru=new th(1,1),nh=new Gd,ih=new Wf,sh=new Jd,Pu=[],Lu=[],Du=new Float32Array(16),Iu=new Float32Array(9),Uu=new Float32Array(4);function gr(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Pu[s];if(r===void 0&&(r=new Float32Array(s),Pu[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function He(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ve(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function io(i,t){let e=Lu[t];e===void 0&&(e=new Int32Array(t),Lu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function rg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function ag(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;i.uniform2fv(this.addr,t),Ve(e,t)}}function og(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(He(e,t))return;i.uniform3fv(this.addr,t),Ve(e,t)}}function lg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;i.uniform4fv(this.addr,t),Ve(e,t)}}function cg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ve(e,t)}else{if(He(e,n))return;Uu.set(n),i.uniformMatrix2fv(this.addr,!1,Uu),Ve(e,n)}}function ug(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ve(e,t)}else{if(He(e,n))return;Iu.set(n),i.uniformMatrix3fv(this.addr,!1,Iu),Ve(e,n)}}function dg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ve(e,t)}else{if(He(e,n))return;Du.set(n),i.uniformMatrix4fv(this.addr,!1,Du),Ve(e,n)}}function hg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function fg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;i.uniform2iv(this.addr,t),Ve(e,t)}}function pg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;i.uniform3iv(this.addr,t),Ve(e,t)}}function mg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;i.uniform4iv(this.addr,t),Ve(e,t)}}function gg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function vg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;i.uniform2uiv(this.addr,t),Ve(e,t)}}function _g(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;i.uniform3uiv(this.addr,t),Ve(e,t)}}function xg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;i.uniform4uiv(this.addr,t),Ve(e,t)}}function yg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Ru.compareFunction=Bd,r=Ru):r=eh,e.setTexture2D(t||r,s)}function Mg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||ih,s)}function Sg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||sh,s)}function bg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||nh,s)}function wg(i){switch(i){case 5126:return rg;case 35664:return ag;case 35665:return og;case 35666:return lg;case 35674:return cg;case 35675:return ug;case 35676:return dg;case 5124:case 35670:return hg;case 35667:case 35671:return fg;case 35668:case 35672:return pg;case 35669:case 35673:return mg;case 5125:return gg;case 36294:return vg;case 36295:return _g;case 36296:return xg;case 35678:case 36198:case 36298:case 36306:case 35682:return yg;case 35679:case 36299:case 36307:return Mg;case 35680:case 36300:case 36308:case 36293:return Sg;case 36289:case 36303:case 36311:case 36292:return bg}}function Eg(i,t){i.uniform1fv(this.addr,t)}function Tg(i,t){const e=gr(t,this.size,2);i.uniform2fv(this.addr,e)}function Ag(i,t){const e=gr(t,this.size,3);i.uniform3fv(this.addr,e)}function Cg(i,t){const e=gr(t,this.size,4);i.uniform4fv(this.addr,e)}function Rg(i,t){const e=gr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Pg(i,t){const e=gr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Lg(i,t){const e=gr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Dg(i,t){i.uniform1iv(this.addr,t)}function Ig(i,t){i.uniform2iv(this.addr,t)}function Ug(i,t){i.uniform3iv(this.addr,t)}function Ng(i,t){i.uniform4iv(this.addr,t)}function Fg(i,t){i.uniform1uiv(this.addr,t)}function kg(i,t){i.uniform2uiv(this.addr,t)}function Og(i,t){i.uniform3uiv(this.addr,t)}function zg(i,t){i.uniform4uiv(this.addr,t)}function Bg(i,t,e){const n=this.cache,s=t.length,r=io(e,s);He(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||eh,r[a])}function Hg(i,t,e){const n=this.cache,s=t.length,r=io(e,s);He(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||ih,r[a])}function Vg(i,t,e){const n=this.cache,s=t.length,r=io(e,s);He(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||sh,r[a])}function Gg(i,t,e){const n=this.cache,s=t.length,r=io(e,s);He(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||nh,r[a])}function Wg(i){switch(i){case 5126:return Eg;case 35664:return Tg;case 35665:return Ag;case 35666:return Cg;case 35674:return Rg;case 35675:return Pg;case 35676:return Lg;case 5124:case 35670:return Dg;case 35667:case 35671:return Ig;case 35668:case 35672:return Ug;case 35669:case 35673:return Ng;case 5125:return Fg;case 36294:return kg;case 36295:return Og;case 36296:return zg;case 35678:case 36198:case 36298:case 36306:case 35682:return Bg;case 35679:case 36299:case 36307:return Hg;case 35680:case 36300:case 36308:case 36293:return Vg;case 36289:case 36303:case 36311:case 36292:return Gg}}class Xg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=wg(e.type)}}class qg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Wg(e.type)}}class Yg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const Ho=/(\w+)(\])?(\[|\.)?/g;function Nu(i,t){i.seq.push(t),i.map[t.id]=t}function $g(i,t,e){const n=i.name,s=n.length;for(Ho.lastIndex=0;;){const r=Ho.exec(n),a=Ho.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Nu(e,c===void 0?new Xg(o,i,t):new qg(o,i,t));break}else{let h=e.map[o];h===void 0&&(h=new Yg(o),Nu(e,h)),e=h}}}class Oa{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);$g(r,a,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function Fu(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Zg=37297;let Kg=0;function Jg(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const ku=new Wt;function jg(i){oe._getMatrix(ku,oe.workingColorSpace,i);const t=`mat3( ${ku.elements.map(e=>e.toFixed(4))} )`;switch(oe.getTransfer(i)){case eo:return[t,"LinearTransferOETF"];case ge:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ou(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Jg(i.getShaderSource(t),a)}else return s}function Qg(i,t){const e=jg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function tv(i,t){let e;switch(t){case _f:e="Linear";break;case xf:e="Reinhard";break;case yf:e="Cineon";break;case oc:e="ACESFilmic";break;case Sf:e="AgX";break;case bf:e="Neutral";break;case Mf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const ba=new T;function ev(){oe.getLuminanceCoefficients(ba);const i=ba.x.toFixed(4),t=ba.y.toFixed(4),e=ba.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function nv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ur).join(`
`)}function iv(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function sv(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Ur(i){return i!==""}function zu(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Bu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const rv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vl(i){return i.replace(rv,ov)}const av=new Map;function ov(i,t){let e=Zt[t];if(e===void 0){const n=av.get(t);if(n!==void 0)e=Zt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Vl(e)}const lv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hu(i){return i.replace(lv,cv)}function cv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Vu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function uv(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ed?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Td?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===vi&&(t="SHADOWMAP_TYPE_VSM"),t}function dv(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case nr:case ir:t="ENVMAP_TYPE_CUBE";break;case to:t="ENVMAP_TYPE_CUBE_UV";break}return t}function hv(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===ir&&(t="ENVMAP_MODE_REFRACTION"),t}function fv(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ad:t="ENVMAP_BLENDING_MULTIPLY";break;case gf:t="ENVMAP_BLENDING_MIX";break;case vf:t="ENVMAP_BLENDING_ADD";break}return t}function pv(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function mv(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=uv(e),c=dv(e),u=hv(e),h=fv(e),d=pv(e),f=nv(e),g=iv(r),v=s.createProgram();let m,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ur).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ur).join(`
`),p.length>0&&(p+=`
`)):(m=[Vu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ur).join(`
`),p=[Vu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Yi?"#define TONE_MAPPING":"",e.toneMapping!==Yi?Zt.tonemapping_pars_fragment:"",e.toneMapping!==Yi?tv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,Qg("linearToOutputTexel",e.outputColorSpace),ev(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ur).join(`
`)),a=Vl(a),a=zu(a,e),a=Bu(a,e),o=Vl(o),o=zu(o,e),o=Bu(o,e),a=Hu(a),o=Hu(o),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===nu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===nu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const b=y+m+a,M=y+p+o,D=Fu(s,s.VERTEX_SHADER,b),C=Fu(s,s.FRAGMENT_SHADER,M);s.attachShader(v,D),s.attachShader(v,C),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function A(R){if(i.debug.checkShaderErrors){const W=s.getProgramInfoLog(v).trim(),z=s.getShaderInfoLog(D).trim(),$=s.getShaderInfoLog(C).trim();let Y=!0,q=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(Y=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,D,C);else{const it=Ou(s,D,"vertex"),H=Ou(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+W+`
`+it+`
`+H)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(z===""||$==="")&&(q=!1);q&&(R.diagnostics={runnable:Y,programLog:W,vertexShader:{log:z,prefix:m},fragmentShader:{log:$,prefix:p}})}s.deleteShader(D),s.deleteShader(C),P=new Oa(s,v),w=sv(s,v)}let P;this.getUniforms=function(){return P===void 0&&A(this),P};let w;this.getAttributes=function(){return w===void 0&&A(this),w};let x=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(v,Zg)),x},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Kg++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=D,this.fragmentShader=C,this}let gv=0;class vv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new _v(t),e.set(t,n)),n}}class _v{constructor(t){this.id=gv++,this.code=t,this.usedTimes=0}}function xv(i,t,e,n,s,r,a){const o=new Xd,l=new vv,c=new Set,u=[],h=s.logarithmicDepthBuffer,d=s.vertexTextures;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(w){return c.add(w),w===0?"uv":`uv${w}`}function m(w,x,R,W,z){const $=W.fog,Y=z.geometry,q=w.isMeshStandardMaterial?W.environment:null,it=(w.isMeshStandardMaterial?e:t).get(w.envMap||q),H=it&&it.mapping===to?it.image.height:null,ot=g[w.type];w.precision!==null&&(f=s.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));const vt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Rt=vt!==void 0?vt.length:0;let jt=0;Y.morphAttributes.position!==void 0&&(jt=1),Y.morphAttributes.normal!==void 0&&(jt=2),Y.morphAttributes.color!==void 0&&(jt=3);let xe,J,ct,Ct;if(ot){const pe=Kn[ot];xe=pe.vertexShader,J=pe.fragmentShader}else xe=w.vertexShader,J=w.fragmentShader,l.update(w),ct=l.getVertexShaderID(w),Ct=l.getFragmentShaderID(w);const ht=i.getRenderTarget(),kt=i.state.buffers.depth.getReversed(),Bt=z.isInstancedMesh===!0,Qt=z.isBatchedMesh===!0,Ce=!!w.map,re=!!w.matcap,Ue=!!it,F=!!w.aoMap,Rn=!!w.lightMap,ne=!!w.bumpMap,ie=!!w.normalMap,Ut=!!w.displacementMap,we=!!w.emissiveMap,It=!!w.metalnessMap,E=!!w.roughnessMap,_=w.anisotropy>0,B=w.clearcoat>0,Q=w.dispersion>0,nt=w.iridescence>0,K=w.sheen>0,Pt=w.transmission>0,ft=_&&!!w.anisotropyMap,yt=B&&!!w.clearcoatMap,ae=B&&!!w.clearcoatNormalMap,at=B&&!!w.clearcoatRoughnessMap,Mt=nt&&!!w.iridescenceMap,Ft=nt&&!!w.iridescenceThicknessMap,Ot=K&&!!w.sheenColorMap,St=K&&!!w.sheenRoughnessMap,se=!!w.specularMap,$t=!!w.specularColorMap,Me=!!w.specularIntensityMap,I=Pt&&!!w.transmissionMap,dt=Pt&&!!w.thicknessMap,X=!!w.gradientMap,tt=!!w.alphaMap,gt=w.alphaTest>0,pt=!!w.alphaHash,Vt=!!w.extensions;let Le=Yi;w.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(Le=i.toneMapping);const Ze={shaderID:ot,shaderType:w.type,shaderName:w.name,vertexShader:xe,fragmentShader:J,defines:w.defines,customVertexShaderID:ct,customFragmentShaderID:Ct,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:Qt,batchingColor:Qt&&z._colorsTexture!==null,instancing:Bt,instancingColor:Bt&&z.instanceColor!==null,instancingMorph:Bt&&z.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ht===null?i.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:pr,alphaToCoverage:!!w.alphaToCoverage,map:Ce,matcap:re,envMap:Ue,envMapMode:Ue&&it.mapping,envMapCubeUVHeight:H,aoMap:F,lightMap:Rn,bumpMap:ne,normalMap:ie,displacementMap:d&&Ut,emissiveMap:we,normalMapObjectSpace:ie&&w.normalMapType===Af,normalMapTangentSpace:ie&&w.normalMapType===zd,metalnessMap:It,roughnessMap:E,anisotropy:_,anisotropyMap:ft,clearcoat:B,clearcoatMap:yt,clearcoatNormalMap:ae,clearcoatRoughnessMap:at,dispersion:Q,iridescence:nt,iridescenceMap:Mt,iridescenceThicknessMap:Ft,sheen:K,sheenColorMap:Ot,sheenRoughnessMap:St,specularMap:se,specularColorMap:$t,specularIntensityMap:Me,transmission:Pt,transmissionMap:I,thicknessMap:dt,gradientMap:X,opaque:w.transparent===!1&&w.blending===Zs&&w.alphaToCoverage===!1,alphaMap:tt,alphaTest:gt,alphaHash:pt,combine:w.combine,mapUv:Ce&&v(w.map.channel),aoMapUv:F&&v(w.aoMap.channel),lightMapUv:Rn&&v(w.lightMap.channel),bumpMapUv:ne&&v(w.bumpMap.channel),normalMapUv:ie&&v(w.normalMap.channel),displacementMapUv:Ut&&v(w.displacementMap.channel),emissiveMapUv:we&&v(w.emissiveMap.channel),metalnessMapUv:It&&v(w.metalnessMap.channel),roughnessMapUv:E&&v(w.roughnessMap.channel),anisotropyMapUv:ft&&v(w.anisotropyMap.channel),clearcoatMapUv:yt&&v(w.clearcoatMap.channel),clearcoatNormalMapUv:ae&&v(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:at&&v(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Mt&&v(w.iridescenceMap.channel),iridescenceThicknessMapUv:Ft&&v(w.iridescenceThicknessMap.channel),sheenColorMapUv:Ot&&v(w.sheenColorMap.channel),sheenRoughnessMapUv:St&&v(w.sheenRoughnessMap.channel),specularMapUv:se&&v(w.specularMap.channel),specularColorMapUv:$t&&v(w.specularColorMap.channel),specularIntensityMapUv:Me&&v(w.specularIntensityMap.channel),transmissionMapUv:I&&v(w.transmissionMap.channel),thicknessMapUv:dt&&v(w.thicknessMap.channel),alphaMapUv:tt&&v(w.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(ie||_),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!Y.attributes.uv&&(Ce||tt),fog:!!$,useFog:w.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:kt,skinning:z.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:Rt,morphTextureStride:jt,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:Le,decodeVideoTexture:Ce&&w.map.isVideoTexture===!0&&oe.getTransfer(w.map.colorSpace)===ge,decodeVideoTextureEmissive:we&&w.emissiveMap.isVideoTexture===!0&&oe.getTransfer(w.emissiveMap.colorSpace)===ge,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===vn,flipSided:w.side===cn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Vt&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&w.extensions.multiDraw===!0||Qt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Ze.vertexUv1s=c.has(1),Ze.vertexUv2s=c.has(2),Ze.vertexUv3s=c.has(3),c.clear(),Ze}function p(w){const x=[];if(w.shaderID?x.push(w.shaderID):(x.push(w.customVertexShaderID),x.push(w.customFragmentShaderID)),w.defines!==void 0)for(const R in w.defines)x.push(R),x.push(w.defines[R]);return w.isRawShaderMaterial===!1&&(y(x,w),b(x,w),x.push(i.outputColorSpace)),x.push(w.customProgramCacheKey),x.join()}function y(w,x){w.push(x.precision),w.push(x.outputColorSpace),w.push(x.envMapMode),w.push(x.envMapCubeUVHeight),w.push(x.mapUv),w.push(x.alphaMapUv),w.push(x.lightMapUv),w.push(x.aoMapUv),w.push(x.bumpMapUv),w.push(x.normalMapUv),w.push(x.displacementMapUv),w.push(x.emissiveMapUv),w.push(x.metalnessMapUv),w.push(x.roughnessMapUv),w.push(x.anisotropyMapUv),w.push(x.clearcoatMapUv),w.push(x.clearcoatNormalMapUv),w.push(x.clearcoatRoughnessMapUv),w.push(x.iridescenceMapUv),w.push(x.iridescenceThicknessMapUv),w.push(x.sheenColorMapUv),w.push(x.sheenRoughnessMapUv),w.push(x.specularMapUv),w.push(x.specularColorMapUv),w.push(x.specularIntensityMapUv),w.push(x.transmissionMapUv),w.push(x.thicknessMapUv),w.push(x.combine),w.push(x.fogExp2),w.push(x.sizeAttenuation),w.push(x.morphTargetsCount),w.push(x.morphAttributeCount),w.push(x.numDirLights),w.push(x.numPointLights),w.push(x.numSpotLights),w.push(x.numSpotLightMaps),w.push(x.numHemiLights),w.push(x.numRectAreaLights),w.push(x.numDirLightShadows),w.push(x.numPointLightShadows),w.push(x.numSpotLightShadows),w.push(x.numSpotLightShadowsWithMaps),w.push(x.numLightProbes),w.push(x.shadowMapType),w.push(x.toneMapping),w.push(x.numClippingPlanes),w.push(x.numClipIntersection),w.push(x.depthPacking)}function b(w,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),w.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reverseDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),w.push(o.mask)}function M(w){const x=g[w.type];let R;if(x){const W=Kn[x];R=np.clone(W.uniforms)}else R=w.uniforms;return R}function D(w,x){let R;for(let W=0,z=u.length;W<z;W++){const $=u[W];if($.cacheKey===x){R=$,++R.usedTimes;break}}return R===void 0&&(R=new mv(i,x,w,r),u.push(R)),R}function C(w){if(--w.usedTimes===0){const x=u.indexOf(w);u[x]=u[u.length-1],u.pop(),w.destroy()}}function A(w){l.remove(w)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:M,acquireProgram:D,releaseProgram:C,releaseShaderCache:A,programs:u,dispose:P}}function yv(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Mv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Gu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Wu(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(h,d,f,g,v,m){let p=i[t];return p===void 0?(p={id:h.id,object:h,geometry:d,material:f,groupOrder:g,renderOrder:h.renderOrder,z:v,group:m},i[t]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=v,p.group=m),t++,p}function o(h,d,f,g,v,m){const p=a(h,d,f,g,v,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(h,d,f,g,v,m){const p=a(h,d,f,g,v,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(h,d){e.length>1&&e.sort(h||Mv),n.length>1&&n.sort(d||Gu),s.length>1&&s.sort(d||Gu)}function u(){for(let h=t,d=i.length;h<d;h++){const f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:u,sort:c}}function Sv(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new Wu,i.set(n,[a])):s>=r.length?(a=new Wu,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function bv(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new T,color:new Jt};break;case"SpotLight":e={position:new T,direction:new T,color:new Jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new T,color:new Jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new T,skyColor:new Jt,groundColor:new Jt};break;case"RectAreaLight":e={color:new Jt,position:new T,halfWidth:new T,halfHeight:new T};break}return i[t.id]=e,e}}}function wv(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Ev=0;function Tv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Av(i){const t=new bv,e=wv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new T);const s=new T,r=new be,a=new be;function o(c){let u=0,h=0,d=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,y=0,b=0,M=0,D=0,C=0,A=0;c.sort(Tv);for(let w=0,x=c.length;w<x;w++){const R=c[w],W=R.color,z=R.intensity,$=R.distance,Y=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)u+=W.r*z,h+=W.g*z,d+=W.b*z;else if(R.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(R.sh.coefficients[q],z);A++}else if(R.isDirectionalLight){const q=t.get(R);if(q.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const it=R.shadow,H=e.get(R);H.shadowIntensity=it.intensity,H.shadowBias=it.bias,H.shadowNormalBias=it.normalBias,H.shadowRadius=it.radius,H.shadowMapSize=it.mapSize,n.directionalShadow[f]=H,n.directionalShadowMap[f]=Y,n.directionalShadowMatrix[f]=R.shadow.matrix,y++}n.directional[f]=q,f++}else if(R.isSpotLight){const q=t.get(R);q.position.setFromMatrixPosition(R.matrixWorld),q.color.copy(W).multiplyScalar(z),q.distance=$,q.coneCos=Math.cos(R.angle),q.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),q.decay=R.decay,n.spot[v]=q;const it=R.shadow;if(R.map&&(n.spotLightMap[D]=R.map,D++,it.updateMatrices(R),R.castShadow&&C++),n.spotLightMatrix[v]=it.matrix,R.castShadow){const H=e.get(R);H.shadowIntensity=it.intensity,H.shadowBias=it.bias,H.shadowNormalBias=it.normalBias,H.shadowRadius=it.radius,H.shadowMapSize=it.mapSize,n.spotShadow[v]=H,n.spotShadowMap[v]=Y,M++}v++}else if(R.isRectAreaLight){const q=t.get(R);q.color.copy(W).multiplyScalar(z),q.halfWidth.set(R.width*.5,0,0),q.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=q,m++}else if(R.isPointLight){const q=t.get(R);if(q.color.copy(R.color).multiplyScalar(R.intensity),q.distance=R.distance,q.decay=R.decay,R.castShadow){const it=R.shadow,H=e.get(R);H.shadowIntensity=it.intensity,H.shadowBias=it.bias,H.shadowNormalBias=it.normalBias,H.shadowRadius=it.radius,H.shadowMapSize=it.mapSize,H.shadowCameraNear=it.camera.near,H.shadowCameraFar=it.camera.far,n.pointShadow[g]=H,n.pointShadowMap[g]=Y,n.pointShadowMatrix[g]=R.shadow.matrix,b++}n.point[g]=q,g++}else if(R.isHemisphereLight){const q=t.get(R);q.skyColor.copy(R.color).multiplyScalar(z),q.groundColor.copy(R.groundColor).multiplyScalar(z),n.hemi[p]=q,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ut.LTC_FLOAT_1,n.rectAreaLTC2=ut.LTC_FLOAT_2):(n.rectAreaLTC1=ut.LTC_HALF_1,n.rectAreaLTC2=ut.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;const P=n.hash;(P.directionalLength!==f||P.pointLength!==g||P.spotLength!==v||P.rectAreaLength!==m||P.hemiLength!==p||P.numDirectionalShadows!==y||P.numPointShadows!==b||P.numSpotShadows!==M||P.numSpotMaps!==D||P.numLightProbes!==A)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=M+D-C,n.spotLightMap.length=D,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=A,P.directionalLength=f,P.pointLength=g,P.spotLength=v,P.rectAreaLength=m,P.hemiLength=p,P.numDirectionalShadows=y,P.numPointShadows=b,P.numSpotShadows=M,P.numSpotMaps=D,P.numLightProbes=A,n.version=Ev++)}function l(c,u){let h=0,d=0,f=0,g=0,v=0;const m=u.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){const b=c[p];if(b.isDirectionalLight){const M=n.directional[h];M.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),h++}else if(b.isSpotLight){const M=n.spot[f];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),f++}else if(b.isRectAreaLight){const M=n.rectArea[g];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(m),a.identity(),r.copy(b.matrixWorld),r.premultiply(m),a.extractRotation(r),M.halfWidth.set(b.width*.5,0,0),M.halfHeight.set(0,b.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),g++}else if(b.isPointLight){const M=n.point[d];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(m),d++}else if(b.isHemisphereLight){const M=n.hemi[v];M.direction.setFromMatrixPosition(b.matrixWorld),M.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:n}}function Xu(i){const t=new Av(i),e=[],n=[];function s(u){c.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function a(u){n.push(u)}function o(){t.setup(e)}function l(u){t.setupView(e,u)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Cv(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new Xu(i),t.set(s,[o])):r>=a.length?(o=new Xu(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}class Rv extends bs{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Ef,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Pv extends bs{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Lv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Dv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Iv(i,t,e){let n=new pc;const s=new _t,r=new _t,a=new _e,o=new Rv({depthPacking:Tf}),l=new Pv,c={},u=e.maxTextureSize,h={[Ai]:cn,[cn]:Ai,[vn]:vn},d=new Zi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _t},radius:{value:4}},vertexShader:Lv,fragmentShader:Dv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new fn;g.setAttribute("position",new Un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Xt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ed;let p=this.type;this.render=function(C,A,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;const w=i.getRenderTarget(),x=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),W=i.state;W.setBlending(qi),W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);const z=p!==vi&&this.type===vi,$=p===vi&&this.type!==vi;for(let Y=0,q=C.length;Y<q;Y++){const it=C[Y],H=it.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",it,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);const ot=H.getFrameExtents();if(s.multiply(ot),r.copy(H.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ot.x),s.x=r.x*ot.x,H.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ot.y),s.y=r.y*ot.y,H.mapSize.y=r.y)),H.map===null||z===!0||$===!0){const Rt=this.type!==vi?{minFilter:qn,magFilter:qn}:{};H.map!==null&&H.map.dispose(),H.map=new _s(s.x,s.y,Rt),H.map.texture.name=it.name+".shadowMap",H.camera.updateProjectionMatrix()}i.setRenderTarget(H.map),i.clear();const vt=H.getViewportCount();for(let Rt=0;Rt<vt;Rt++){const jt=H.getViewport(Rt);a.set(r.x*jt.x,r.y*jt.y,r.x*jt.z,r.y*jt.w),W.viewport(a),H.updateMatrices(it,Rt),n=H.getFrustum(),M(A,P,H.camera,it,this.type)}H.isPointLightShadow!==!0&&this.type===vi&&y(H,P),H.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(w,x,R)};function y(C,A){const P=t.update(v);d.defines.VSM_SAMPLES!==C.blurSamples&&(d.defines.VSM_SAMPLES=C.blurSamples,f.defines.VSM_SAMPLES=C.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new _s(s.x,s.y)),d.uniforms.shadow_pass.value=C.map.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(A,null,P,d,v,null),f.uniforms.shadow_pass.value=C.mapPass.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(A,null,P,f,v,null)}function b(C,A,P,w){let x=null;const R=P.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(R!==void 0)x=R;else if(x=P.isPointLight===!0?l:o,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const W=x.uuid,z=A.uuid;let $=c[W];$===void 0&&($={},c[W]=$);let Y=$[z];Y===void 0&&(Y=x.clone(),$[z]=Y,A.addEventListener("dispose",D)),x=Y}if(x.visible=A.visible,x.wireframe=A.wireframe,w===vi?x.side=A.shadowSide!==null?A.shadowSide:A.side:x.side=A.shadowSide!==null?A.shadowSide:h[A.side],x.alphaMap=A.alphaMap,x.alphaTest=A.alphaTest,x.map=A.map,x.clipShadows=A.clipShadows,x.clippingPlanes=A.clippingPlanes,x.clipIntersection=A.clipIntersection,x.displacementMap=A.displacementMap,x.displacementScale=A.displacementScale,x.displacementBias=A.displacementBias,x.wireframeLinewidth=A.wireframeLinewidth,x.linewidth=A.linewidth,P.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const W=i.properties.get(x);W.light=P}return x}function M(C,A,P,w,x){if(C.visible===!1)return;if(C.layers.test(A.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&x===vi)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,C.matrixWorld);const z=t.update(C),$=C.material;if(Array.isArray($)){const Y=z.groups;for(let q=0,it=Y.length;q<it;q++){const H=Y[q],ot=$[H.materialIndex];if(ot&&ot.visible){const vt=b(C,ot,w,x);C.onBeforeShadow(i,C,A,P,z,vt,H),i.renderBufferDirect(P,null,z,vt,C,H),C.onAfterShadow(i,C,A,P,z,vt,H)}}}else if($.visible){const Y=b(C,$,w,x);C.onBeforeShadow(i,C,A,P,z,Y,null),i.renderBufferDirect(P,null,z,Y,C,null),C.onAfterShadow(i,C,A,P,z,Y,null)}}const W=C.children;for(let z=0,$=W.length;z<$;z++)M(W[z],A,P,w,x)}function D(C){C.target.removeEventListener("dispose",D);for(const P in c){const w=c[P],x=C.target.uuid;x in w&&(w[x].dispose(),delete w[x])}}}const Uv={[sl]:rl,[al]:cl,[ol]:ul,[er]:ll,[rl]:sl,[cl]:al,[ul]:ol,[ll]:er};function Nv(i,t){function e(){let I=!1;const dt=new _e;let X=null;const tt=new _e(0,0,0,0);return{setMask:function(gt){X!==gt&&!I&&(i.colorMask(gt,gt,gt,gt),X=gt)},setLocked:function(gt){I=gt},setClear:function(gt,pt,Vt,Le,Ze){Ze===!0&&(gt*=Le,pt*=Le,Vt*=Le),dt.set(gt,pt,Vt,Le),tt.equals(dt)===!1&&(i.clearColor(gt,pt,Vt,Le),tt.copy(dt))},reset:function(){I=!1,X=null,tt.set(-1,0,0,0)}}}function n(){let I=!1,dt=!1,X=null,tt=null,gt=null;return{setReversed:function(pt){if(dt!==pt){const Vt=t.get("EXT_clip_control");dt?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT);const Le=gt;gt=null,this.setClear(Le)}dt=pt},getReversed:function(){return dt},setTest:function(pt){pt?ht(i.DEPTH_TEST):kt(i.DEPTH_TEST)},setMask:function(pt){X!==pt&&!I&&(i.depthMask(pt),X=pt)},setFunc:function(pt){if(dt&&(pt=Uv[pt]),tt!==pt){switch(pt){case sl:i.depthFunc(i.NEVER);break;case rl:i.depthFunc(i.ALWAYS);break;case al:i.depthFunc(i.LESS);break;case er:i.depthFunc(i.LEQUAL);break;case ol:i.depthFunc(i.EQUAL);break;case ll:i.depthFunc(i.GEQUAL);break;case cl:i.depthFunc(i.GREATER);break;case ul:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}tt=pt}},setLocked:function(pt){I=pt},setClear:function(pt){gt!==pt&&(dt&&(pt=1-pt),i.clearDepth(pt),gt=pt)},reset:function(){I=!1,X=null,tt=null,gt=null,dt=!1}}}function s(){let I=!1,dt=null,X=null,tt=null,gt=null,pt=null,Vt=null,Le=null,Ze=null;return{setTest:function(pe){I||(pe?ht(i.STENCIL_TEST):kt(i.STENCIL_TEST))},setMask:function(pe){dt!==pe&&!I&&(i.stencilMask(pe),dt=pe)},setFunc:function(pe,kn,ui){(X!==pe||tt!==kn||gt!==ui)&&(i.stencilFunc(pe,kn,ui),X=pe,tt=kn,gt=ui)},setOp:function(pe,kn,ui){(pt!==pe||Vt!==kn||Le!==ui)&&(i.stencilOp(pe,kn,ui),pt=pe,Vt=kn,Le=ui)},setLocked:function(pe){I=pe},setClear:function(pe){Ze!==pe&&(i.clearStencil(pe),Ze=pe)},reset:function(){I=!1,dt=null,X=null,tt=null,gt=null,pt=null,Vt=null,Le=null,Ze=null}}}const r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap;let u={},h={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,y=null,b=null,M=null,D=null,C=null,A=new Jt(0,0,0),P=0,w=!1,x=null,R=null,W=null,z=null,$=null;const Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,it=0;const H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(it=parseFloat(/^WebGL (\d)/.exec(H)[1]),q=it>=1):H.indexOf("OpenGL ES")!==-1&&(it=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),q=it>=2);let ot=null,vt={};const Rt=i.getParameter(i.SCISSOR_BOX),jt=i.getParameter(i.VIEWPORT),xe=new _e().fromArray(Rt),J=new _e().fromArray(jt);function ct(I,dt,X,tt){const gt=new Uint8Array(4),pt=i.createTexture();i.bindTexture(I,pt),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Vt=0;Vt<X;Vt++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(dt,0,i.RGBA,1,1,tt,0,i.RGBA,i.UNSIGNED_BYTE,gt):i.texImage2D(dt+Vt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,gt);return pt}const Ct={};Ct[i.TEXTURE_2D]=ct(i.TEXTURE_2D,i.TEXTURE_2D,1),Ct[i.TEXTURE_CUBE_MAP]=ct(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ct[i.TEXTURE_2D_ARRAY]=ct(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ct[i.TEXTURE_3D]=ct(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ht(i.DEPTH_TEST),a.setFunc(er),ne(!1),ie(jc),ht(i.CULL_FACE),F(qi);function ht(I){u[I]!==!0&&(i.enable(I),u[I]=!0)}function kt(I){u[I]!==!1&&(i.disable(I),u[I]=!1)}function Bt(I,dt){return h[I]!==dt?(i.bindFramebuffer(I,dt),h[I]=dt,I===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=dt),I===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=dt),!0):!1}function Qt(I,dt){let X=f,tt=!1;if(I){X=d.get(dt),X===void 0&&(X=[],d.set(dt,X));const gt=I.textures;if(X.length!==gt.length||X[0]!==i.COLOR_ATTACHMENT0){for(let pt=0,Vt=gt.length;pt<Vt;pt++)X[pt]=i.COLOR_ATTACHMENT0+pt;X.length=gt.length,tt=!0}}else X[0]!==i.BACK&&(X[0]=i.BACK,tt=!0);tt&&i.drawBuffers(X)}function Ce(I){return g!==I?(i.useProgram(I),g=I,!0):!1}const re={[ls]:i.FUNC_ADD,[jh]:i.FUNC_SUBTRACT,[Qh]:i.FUNC_REVERSE_SUBTRACT};re[tf]=i.MIN,re[ef]=i.MAX;const Ue={[nf]:i.ZERO,[sf]:i.ONE,[rf]:i.SRC_COLOR,[nl]:i.SRC_ALPHA,[df]:i.SRC_ALPHA_SATURATE,[cf]:i.DST_COLOR,[of]:i.DST_ALPHA,[af]:i.ONE_MINUS_SRC_COLOR,[il]:i.ONE_MINUS_SRC_ALPHA,[uf]:i.ONE_MINUS_DST_COLOR,[lf]:i.ONE_MINUS_DST_ALPHA,[hf]:i.CONSTANT_COLOR,[ff]:i.ONE_MINUS_CONSTANT_COLOR,[pf]:i.CONSTANT_ALPHA,[mf]:i.ONE_MINUS_CONSTANT_ALPHA};function F(I,dt,X,tt,gt,pt,Vt,Le,Ze,pe){if(I===qi){v===!0&&(kt(i.BLEND),v=!1);return}if(v===!1&&(ht(i.BLEND),v=!0),I!==Jh){if(I!==m||pe!==w){if((p!==ls||M!==ls)&&(i.blendEquation(i.FUNC_ADD),p=ls,M=ls),pe)switch(I){case Zs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case tr:i.blendFunc(i.ONE,i.ONE);break;case Qc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case tu:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case Zs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case tr:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Qc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case tu:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}y=null,b=null,D=null,C=null,A.set(0,0,0),P=0,m=I,w=pe}return}gt=gt||dt,pt=pt||X,Vt=Vt||tt,(dt!==p||gt!==M)&&(i.blendEquationSeparate(re[dt],re[gt]),p=dt,M=gt),(X!==y||tt!==b||pt!==D||Vt!==C)&&(i.blendFuncSeparate(Ue[X],Ue[tt],Ue[pt],Ue[Vt]),y=X,b=tt,D=pt,C=Vt),(Le.equals(A)===!1||Ze!==P)&&(i.blendColor(Le.r,Le.g,Le.b,Ze),A.copy(Le),P=Ze),m=I,w=!1}function Rn(I,dt){I.side===vn?kt(i.CULL_FACE):ht(i.CULL_FACE);let X=I.side===cn;dt&&(X=!X),ne(X),I.blending===Zs&&I.transparent===!1?F(qi):F(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);const tt=I.stencilWrite;o.setTest(tt),tt&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),we(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?ht(i.SAMPLE_ALPHA_TO_COVERAGE):kt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ne(I){x!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),x=I)}function ie(I){I!==Zh?(ht(i.CULL_FACE),I!==R&&(I===jc?i.cullFace(i.BACK):I===Kh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):kt(i.CULL_FACE),R=I}function Ut(I){I!==W&&(q&&i.lineWidth(I),W=I)}function we(I,dt,X){I?(ht(i.POLYGON_OFFSET_FILL),(z!==dt||$!==X)&&(i.polygonOffset(dt,X),z=dt,$=X)):kt(i.POLYGON_OFFSET_FILL)}function It(I){I?ht(i.SCISSOR_TEST):kt(i.SCISSOR_TEST)}function E(I){I===void 0&&(I=i.TEXTURE0+Y-1),ot!==I&&(i.activeTexture(I),ot=I)}function _(I,dt,X){X===void 0&&(ot===null?X=i.TEXTURE0+Y-1:X=ot);let tt=vt[X];tt===void 0&&(tt={type:void 0,texture:void 0},vt[X]=tt),(tt.type!==I||tt.texture!==dt)&&(ot!==X&&(i.activeTexture(X),ot=X),i.bindTexture(I,dt||Ct[I]),tt.type=I,tt.texture=dt)}function B(){const I=vt[ot];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function Q(){try{i.compressedTexImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function nt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function K(){try{i.texSubImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Pt(){try{i.texSubImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ft(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function yt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ae(){try{i.texStorage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function at(){try{i.texStorage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Mt(){try{i.texImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ft(){try{i.texImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ot(I){xe.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),xe.copy(I))}function St(I){J.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),J.copy(I))}function se(I,dt){let X=c.get(dt);X===void 0&&(X=new WeakMap,c.set(dt,X));let tt=X.get(I);tt===void 0&&(tt=i.getUniformBlockIndex(dt,I.name),X.set(I,tt))}function $t(I,dt){const tt=c.get(dt).get(I);l.get(dt)!==tt&&(i.uniformBlockBinding(dt,tt,I.__bindingPointIndex),l.set(dt,tt))}function Me(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},ot=null,vt={},h={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,y=null,b=null,M=null,D=null,C=null,A=new Jt(0,0,0),P=0,w=!1,x=null,R=null,W=null,z=null,$=null,xe.set(0,0,i.canvas.width,i.canvas.height),J.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ht,disable:kt,bindFramebuffer:Bt,drawBuffers:Qt,useProgram:Ce,setBlending:F,setMaterial:Rn,setFlipSided:ne,setCullFace:ie,setLineWidth:Ut,setPolygonOffset:we,setScissorTest:It,activeTexture:E,bindTexture:_,unbindTexture:B,compressedTexImage2D:Q,compressedTexImage3D:nt,texImage2D:Mt,texImage3D:Ft,updateUBOMapping:se,uniformBlockBinding:$t,texStorage2D:ae,texStorage3D:at,texSubImage2D:K,texSubImage3D:Pt,compressedTexSubImage2D:ft,compressedTexSubImage3D:yt,scissor:Ot,viewport:St,reset:Me}}function qu(i,t,e,n){const s=Fv(n);switch(e){case Dd:return i*t;case Ud:return i*t;case Nd:return i*t*2;case Fd:return i*t/s.components*s.byteLength;case dc:return i*t/s.components*s.byteLength;case kd:return i*t*2/s.components*s.byteLength;case hc:return i*t*2/s.components*s.byteLength;case Id:return i*t*3/s.components*s.byteLength;case Wn:return i*t*4/s.components*s.byteLength;case fc:return i*t*4/s.components*s.byteLength;case Ia:case Ua:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Na:case Fa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ml:case vl:return Math.max(i,16)*Math.max(t,8)/4;case pl:case gl:return Math.max(i,8)*Math.max(t,8)/2;case _l:case xl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case yl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ml:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Sl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case bl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case wl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case El:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Tl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Al:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Cl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Rl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Pl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ll:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Dl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Il:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ul:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ka:case Nl:case Fl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Od:case kl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ol:case zl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Fv(i){switch(i){case Ci:case Rd:return{byteLength:1,components:1};case zr:case Pd:case Kr:return{byteLength:2,components:1};case cc:case uc:return{byteLength:2,components:4};case vs:case lc:case yi:return{byteLength:4,components:1};case Ld:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function kv(i,t,e,n,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new _t,u=new WeakMap;let h;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,_){return f?new OffscreenCanvas(E,_):Xa("canvas")}function v(E,_,B){let Q=1;const nt=It(E);if((nt.width>B||nt.height>B)&&(Q=B/Math.max(nt.width,nt.height)),Q<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){const K=Math.floor(Q*nt.width),Pt=Math.floor(Q*nt.height);h===void 0&&(h=g(K,Pt));const ft=_?g(K,Pt):h;return ft.width=K,ft.height=Pt,ft.getContext("2d").drawImage(E,0,0,K,Pt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+K+"x"+Pt+")."),ft}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),E;return E}function m(E){return E.generateMipmaps}function p(E){i.generateMipmap(E)}function y(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(E,_,B,Q,nt=!1){if(E!==null){if(i[E]!==void 0)return i[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let K=_;if(_===i.RED&&(B===i.FLOAT&&(K=i.R32F),B===i.HALF_FLOAT&&(K=i.R16F),B===i.UNSIGNED_BYTE&&(K=i.R8)),_===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(K=i.R8UI),B===i.UNSIGNED_SHORT&&(K=i.R16UI),B===i.UNSIGNED_INT&&(K=i.R32UI),B===i.BYTE&&(K=i.R8I),B===i.SHORT&&(K=i.R16I),B===i.INT&&(K=i.R32I)),_===i.RG&&(B===i.FLOAT&&(K=i.RG32F),B===i.HALF_FLOAT&&(K=i.RG16F),B===i.UNSIGNED_BYTE&&(K=i.RG8)),_===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(K=i.RG8UI),B===i.UNSIGNED_SHORT&&(K=i.RG16UI),B===i.UNSIGNED_INT&&(K=i.RG32UI),B===i.BYTE&&(K=i.RG8I),B===i.SHORT&&(K=i.RG16I),B===i.INT&&(K=i.RG32I)),_===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(K=i.RGB8UI),B===i.UNSIGNED_SHORT&&(K=i.RGB16UI),B===i.UNSIGNED_INT&&(K=i.RGB32UI),B===i.BYTE&&(K=i.RGB8I),B===i.SHORT&&(K=i.RGB16I),B===i.INT&&(K=i.RGB32I)),_===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),B===i.UNSIGNED_INT&&(K=i.RGBA32UI),B===i.BYTE&&(K=i.RGBA8I),B===i.SHORT&&(K=i.RGBA16I),B===i.INT&&(K=i.RGBA32I)),_===i.RGB&&B===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),_===i.RGBA){const Pt=nt?eo:oe.getTransfer(Q);B===i.FLOAT&&(K=i.RGBA32F),B===i.HALF_FLOAT&&(K=i.RGBA16F),B===i.UNSIGNED_BYTE&&(K=Pt===ge?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function M(E,_){let B;return E?_===null||_===vs||_===sr?B=i.DEPTH24_STENCIL8:_===yi?B=i.DEPTH32F_STENCIL8:_===zr&&(B=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===vs||_===sr?B=i.DEPTH_COMPONENT24:_===yi?B=i.DEPTH_COMPONENT32F:_===zr&&(B=i.DEPTH_COMPONENT16),B}function D(E,_){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==qn&&E.minFilter!==jn?Math.log2(Math.max(_.width,_.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?_.mipmaps.length:1}function C(E){const _=E.target;_.removeEventListener("dispose",C),P(_),_.isVideoTexture&&u.delete(_)}function A(E){const _=E.target;_.removeEventListener("dispose",A),x(_)}function P(E){const _=n.get(E);if(_.__webglInit===void 0)return;const B=E.source,Q=d.get(B);if(Q){const nt=Q[_.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&w(E),Object.keys(Q).length===0&&d.delete(B)}n.remove(E)}function w(E){const _=n.get(E);i.deleteTexture(_.__webglTexture);const B=E.source,Q=d.get(B);delete Q[_.__cacheKey],a.memory.textures--}function x(E){const _=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(_.__webglFramebuffer[Q]))for(let nt=0;nt<_.__webglFramebuffer[Q].length;nt++)i.deleteFramebuffer(_.__webglFramebuffer[Q][nt]);else i.deleteFramebuffer(_.__webglFramebuffer[Q]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[Q])}else{if(Array.isArray(_.__webglFramebuffer))for(let Q=0;Q<_.__webglFramebuffer.length;Q++)i.deleteFramebuffer(_.__webglFramebuffer[Q]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let Q=0;Q<_.__webglColorRenderbuffer.length;Q++)_.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[Q]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}const B=E.textures;for(let Q=0,nt=B.length;Q<nt;Q++){const K=n.get(B[Q]);K.__webglTexture&&(i.deleteTexture(K.__webglTexture),a.memory.textures--),n.remove(B[Q])}n.remove(E)}let R=0;function W(){R=0}function z(){const E=R;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),R+=1,E}function $(E){const _=[];return _.push(E.wrapS),_.push(E.wrapT),_.push(E.wrapR||0),_.push(E.magFilter),_.push(E.minFilter),_.push(E.anisotropy),_.push(E.internalFormat),_.push(E.format),_.push(E.type),_.push(E.generateMipmaps),_.push(E.premultiplyAlpha),_.push(E.flipY),_.push(E.unpackAlignment),_.push(E.colorSpace),_.join()}function Y(E,_){const B=n.get(E);if(E.isVideoTexture&&Ut(E),E.isRenderTargetTexture===!1&&E.version>0&&B.__version!==E.version){const Q=E.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(B,E,_);return}}e.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+_)}function q(E,_){const B=n.get(E);if(E.version>0&&B.__version!==E.version){J(B,E,_);return}e.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+_)}function it(E,_){const B=n.get(E);if(E.version>0&&B.__version!==E.version){J(B,E,_);return}e.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+_)}function H(E,_){const B=n.get(E);if(E.version>0&&B.__version!==E.version){ct(B,E,_);return}e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+_)}const ot={[Or]:i.REPEAT,[hs]:i.CLAMP_TO_EDGE,[fl]:i.MIRRORED_REPEAT},vt={[qn]:i.NEAREST,[wf]:i.NEAREST_MIPMAP_NEAREST,[ia]:i.NEAREST_MIPMAP_LINEAR,[jn]:i.LINEAR,[fo]:i.LINEAR_MIPMAP_NEAREST,[fs]:i.LINEAR_MIPMAP_LINEAR},Rt={[Cf]:i.NEVER,[Uf]:i.ALWAYS,[Rf]:i.LESS,[Bd]:i.LEQUAL,[Pf]:i.EQUAL,[If]:i.GEQUAL,[Lf]:i.GREATER,[Df]:i.NOTEQUAL};function jt(E,_){if(_.type===yi&&t.has("OES_texture_float_linear")===!1&&(_.magFilter===jn||_.magFilter===fo||_.magFilter===ia||_.magFilter===fs||_.minFilter===jn||_.minFilter===fo||_.minFilter===ia||_.minFilter===fs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,ot[_.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,ot[_.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,ot[_.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,vt[_.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,vt[_.minFilter]),_.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,Rt[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===qn||_.minFilter!==ia&&_.minFilter!==fs||_.type===yi&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){const B=t.get("EXT_texture_filter_anisotropic");i.texParameterf(E,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function xe(E,_){let B=!1;E.__webglInit===void 0&&(E.__webglInit=!0,_.addEventListener("dispose",C));const Q=_.source;let nt=d.get(Q);nt===void 0&&(nt={},d.set(Q,nt));const K=$(_);if(K!==E.__cacheKey){nt[K]===void 0&&(nt[K]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,B=!0),nt[K].usedTimes++;const Pt=nt[E.__cacheKey];Pt!==void 0&&(nt[E.__cacheKey].usedTimes--,Pt.usedTimes===0&&w(_)),E.__cacheKey=K,E.__webglTexture=nt[K].texture}return B}function J(E,_,B){let Q=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(Q=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(Q=i.TEXTURE_3D);const nt=xe(E,_),K=_.source;e.bindTexture(Q,E.__webglTexture,i.TEXTURE0+B);const Pt=n.get(K);if(K.version!==Pt.__version||nt===!0){e.activeTexture(i.TEXTURE0+B);const ft=oe.getPrimaries(oe.workingColorSpace),yt=_.colorSpace===Vi?null:oe.getPrimaries(_.colorSpace),ae=_.colorSpace===Vi||ft===yt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);let at=v(_.image,!1,s.maxTextureSize);at=we(_,at);const Mt=r.convert(_.format,_.colorSpace),Ft=r.convert(_.type);let Ot=b(_.internalFormat,Mt,Ft,_.colorSpace,_.isVideoTexture);jt(Q,_);let St;const se=_.mipmaps,$t=_.isVideoTexture!==!0,Me=Pt.__version===void 0||nt===!0,I=K.dataReady,dt=D(_,at);if(_.isDepthTexture)Ot=M(_.format===rr,_.type),Me&&($t?e.texStorage2D(i.TEXTURE_2D,1,Ot,at.width,at.height):e.texImage2D(i.TEXTURE_2D,0,Ot,at.width,at.height,0,Mt,Ft,null));else if(_.isDataTexture)if(se.length>0){$t&&Me&&e.texStorage2D(i.TEXTURE_2D,dt,Ot,se[0].width,se[0].height);for(let X=0,tt=se.length;X<tt;X++)St=se[X],$t?I&&e.texSubImage2D(i.TEXTURE_2D,X,0,0,St.width,St.height,Mt,Ft,St.data):e.texImage2D(i.TEXTURE_2D,X,Ot,St.width,St.height,0,Mt,Ft,St.data);_.generateMipmaps=!1}else $t?(Me&&e.texStorage2D(i.TEXTURE_2D,dt,Ot,at.width,at.height),I&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,at.width,at.height,Mt,Ft,at.data)):e.texImage2D(i.TEXTURE_2D,0,Ot,at.width,at.height,0,Mt,Ft,at.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){$t&&Me&&e.texStorage3D(i.TEXTURE_2D_ARRAY,dt,Ot,se[0].width,se[0].height,at.depth);for(let X=0,tt=se.length;X<tt;X++)if(St=se[X],_.format!==Wn)if(Mt!==null)if($t){if(I)if(_.layerUpdates.size>0){const gt=qu(St.width,St.height,_.format,_.type);for(const pt of _.layerUpdates){const Vt=St.data.subarray(pt*gt/St.data.BYTES_PER_ELEMENT,(pt+1)*gt/St.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,pt,St.width,St.height,1,Mt,Vt)}_.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,St.width,St.height,at.depth,Mt,St.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,X,Ot,St.width,St.height,at.depth,0,St.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else $t?I&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,St.width,St.height,at.depth,Mt,Ft,St.data):e.texImage3D(i.TEXTURE_2D_ARRAY,X,Ot,St.width,St.height,at.depth,0,Mt,Ft,St.data)}else{$t&&Me&&e.texStorage2D(i.TEXTURE_2D,dt,Ot,se[0].width,se[0].height);for(let X=0,tt=se.length;X<tt;X++)St=se[X],_.format!==Wn?Mt!==null?$t?I&&e.compressedTexSubImage2D(i.TEXTURE_2D,X,0,0,St.width,St.height,Mt,St.data):e.compressedTexImage2D(i.TEXTURE_2D,X,Ot,St.width,St.height,0,St.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$t?I&&e.texSubImage2D(i.TEXTURE_2D,X,0,0,St.width,St.height,Mt,Ft,St.data):e.texImage2D(i.TEXTURE_2D,X,Ot,St.width,St.height,0,Mt,Ft,St.data)}else if(_.isDataArrayTexture)if($t){if(Me&&e.texStorage3D(i.TEXTURE_2D_ARRAY,dt,Ot,at.width,at.height,at.depth),I)if(_.layerUpdates.size>0){const X=qu(at.width,at.height,_.format,_.type);for(const tt of _.layerUpdates){const gt=at.data.subarray(tt*X/at.data.BYTES_PER_ELEMENT,(tt+1)*X/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,tt,at.width,at.height,1,Mt,Ft,gt)}_.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,Mt,Ft,at.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ot,at.width,at.height,at.depth,0,Mt,Ft,at.data);else if(_.isData3DTexture)$t?(Me&&e.texStorage3D(i.TEXTURE_3D,dt,Ot,at.width,at.height,at.depth),I&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,Mt,Ft,at.data)):e.texImage3D(i.TEXTURE_3D,0,Ot,at.width,at.height,at.depth,0,Mt,Ft,at.data);else if(_.isFramebufferTexture){if(Me)if($t)e.texStorage2D(i.TEXTURE_2D,dt,Ot,at.width,at.height);else{let X=at.width,tt=at.height;for(let gt=0;gt<dt;gt++)e.texImage2D(i.TEXTURE_2D,gt,Ot,X,tt,0,Mt,Ft,null),X>>=1,tt>>=1}}else if(se.length>0){if($t&&Me){const X=It(se[0]);e.texStorage2D(i.TEXTURE_2D,dt,Ot,X.width,X.height)}for(let X=0,tt=se.length;X<tt;X++)St=se[X],$t?I&&e.texSubImage2D(i.TEXTURE_2D,X,0,0,Mt,Ft,St):e.texImage2D(i.TEXTURE_2D,X,Ot,Mt,Ft,St);_.generateMipmaps=!1}else if($t){if(Me){const X=It(at);e.texStorage2D(i.TEXTURE_2D,dt,Ot,X.width,X.height)}I&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Mt,Ft,at)}else e.texImage2D(i.TEXTURE_2D,0,Ot,Mt,Ft,at);m(_)&&p(Q),Pt.__version=K.version,_.onUpdate&&_.onUpdate(_)}E.__version=_.version}function ct(E,_,B){if(_.image.length!==6)return;const Q=xe(E,_),nt=_.source;e.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+B);const K=n.get(nt);if(nt.version!==K.__version||Q===!0){e.activeTexture(i.TEXTURE0+B);const Pt=oe.getPrimaries(oe.workingColorSpace),ft=_.colorSpace===Vi?null:oe.getPrimaries(_.colorSpace),yt=_.colorSpace===Vi||Pt===ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);const ae=_.isCompressedTexture||_.image[0].isCompressedTexture,at=_.image[0]&&_.image[0].isDataTexture,Mt=[];for(let tt=0;tt<6;tt++)!ae&&!at?Mt[tt]=v(_.image[tt],!0,s.maxCubemapSize):Mt[tt]=at?_.image[tt].image:_.image[tt],Mt[tt]=we(_,Mt[tt]);const Ft=Mt[0],Ot=r.convert(_.format,_.colorSpace),St=r.convert(_.type),se=b(_.internalFormat,Ot,St,_.colorSpace),$t=_.isVideoTexture!==!0,Me=K.__version===void 0||Q===!0,I=nt.dataReady;let dt=D(_,Ft);jt(i.TEXTURE_CUBE_MAP,_);let X;if(ae){$t&&Me&&e.texStorage2D(i.TEXTURE_CUBE_MAP,dt,se,Ft.width,Ft.height);for(let tt=0;tt<6;tt++){X=Mt[tt].mipmaps;for(let gt=0;gt<X.length;gt++){const pt=X[gt];_.format!==Wn?Ot!==null?$t?I&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,gt,0,0,pt.width,pt.height,Ot,pt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,gt,se,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$t?I&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,gt,0,0,pt.width,pt.height,Ot,St,pt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,gt,se,pt.width,pt.height,0,Ot,St,pt.data)}}}else{if(X=_.mipmaps,$t&&Me){X.length>0&&dt++;const tt=It(Mt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,dt,se,tt.width,tt.height)}for(let tt=0;tt<6;tt++)if(at){$t?I&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,Mt[tt].width,Mt[tt].height,Ot,St,Mt[tt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,se,Mt[tt].width,Mt[tt].height,0,Ot,St,Mt[tt].data);for(let gt=0;gt<X.length;gt++){const Vt=X[gt].image[tt].image;$t?I&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,gt+1,0,0,Vt.width,Vt.height,Ot,St,Vt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,gt+1,se,Vt.width,Vt.height,0,Ot,St,Vt.data)}}else{$t?I&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,Ot,St,Mt[tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,se,Ot,St,Mt[tt]);for(let gt=0;gt<X.length;gt++){const pt=X[gt];$t?I&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,gt+1,0,0,Ot,St,pt.image[tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,gt+1,se,Ot,St,pt.image[tt])}}}m(_)&&p(i.TEXTURE_CUBE_MAP),K.__version=nt.version,_.onUpdate&&_.onUpdate(_)}E.__version=_.version}function Ct(E,_,B,Q,nt,K){const Pt=r.convert(B.format,B.colorSpace),ft=r.convert(B.type),yt=b(B.internalFormat,Pt,ft,B.colorSpace),ae=n.get(_),at=n.get(B);if(at.__renderTarget=_,!ae.__hasExternalTextures){const Mt=Math.max(1,_.width>>K),Ft=Math.max(1,_.height>>K);nt===i.TEXTURE_3D||nt===i.TEXTURE_2D_ARRAY?e.texImage3D(nt,K,yt,Mt,Ft,_.depth,0,Pt,ft,null):e.texImage2D(nt,K,yt,Mt,Ft,0,Pt,ft,null)}e.bindFramebuffer(i.FRAMEBUFFER,E),ie(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,nt,at.__webglTexture,0,ne(_)):(nt===i.TEXTURE_2D||nt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Q,nt,at.__webglTexture,K),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ht(E,_,B){if(i.bindRenderbuffer(i.RENDERBUFFER,E),_.depthBuffer){const Q=_.depthTexture,nt=Q&&Q.isDepthTexture?Q.type:null,K=M(_.stencilBuffer,nt),Pt=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=ne(_);ie(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ft,K,_.width,_.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,ft,K,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,K,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Pt,i.RENDERBUFFER,E)}else{const Q=_.textures;for(let nt=0;nt<Q.length;nt++){const K=Q[nt],Pt=r.convert(K.format,K.colorSpace),ft=r.convert(K.type),yt=b(K.internalFormat,Pt,ft,K.colorSpace),ae=ne(_);B&&ie(_)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ae,yt,_.width,_.height):ie(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ae,yt,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,yt,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function kt(E,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,E),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Q=n.get(_.depthTexture);Q.__renderTarget=_,(!Q.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),Y(_.depthTexture,0);const nt=Q.__webglTexture,K=ne(_);if(_.depthTexture.format===Ks)ie(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,nt,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,nt,0);else if(_.depthTexture.format===rr)ie(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,nt,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function Bt(E){const _=n.get(E),B=E.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==E.depthTexture){const Q=E.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),Q){const nt=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,Q.removeEventListener("dispose",nt)};Q.addEventListener("dispose",nt),_.__depthDisposeCallback=nt}_.__boundDepthTexture=Q}if(E.depthTexture&&!_.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");kt(_.__webglFramebuffer,E)}else if(B){_.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[Q]),_.__webglDepthbuffer[Q]===void 0)_.__webglDepthbuffer[Q]=i.createRenderbuffer(),ht(_.__webglDepthbuffer[Q],E,!1);else{const nt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=_.__webglDepthbuffer[Q];i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,K)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),ht(_.__webglDepthbuffer,E,!1);else{const Q=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,nt=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,nt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,nt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Qt(E,_,B){const Q=n.get(E);_!==void 0&&Ct(Q.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&Bt(E)}function Ce(E){const _=E.texture,B=n.get(E),Q=n.get(_);E.addEventListener("dispose",A);const nt=E.textures,K=E.isWebGLCubeRenderTarget===!0,Pt=nt.length>1;if(Pt||(Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture()),Q.__version=_.version,a.memory.textures++),K){B.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(_.mipmaps&&_.mipmaps.length>0){B.__webglFramebuffer[ft]=[];for(let yt=0;yt<_.mipmaps.length;yt++)B.__webglFramebuffer[ft][yt]=i.createFramebuffer()}else B.__webglFramebuffer[ft]=i.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){B.__webglFramebuffer=[];for(let ft=0;ft<_.mipmaps.length;ft++)B.__webglFramebuffer[ft]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(Pt)for(let ft=0,yt=nt.length;ft<yt;ft++){const ae=n.get(nt[ft]);ae.__webglTexture===void 0&&(ae.__webglTexture=i.createTexture(),a.memory.textures++)}if(E.samples>0&&ie(E)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let ft=0;ft<nt.length;ft++){const yt=nt[ft];B.__webglColorRenderbuffer[ft]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[ft]);const ae=r.convert(yt.format,yt.colorSpace),at=r.convert(yt.type),Mt=b(yt.internalFormat,ae,at,yt.colorSpace,E.isXRRenderTarget===!0),Ft=ne(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ft,Mt,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,B.__webglColorRenderbuffer[ft])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),ht(B.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){e.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),jt(i.TEXTURE_CUBE_MAP,_);for(let ft=0;ft<6;ft++)if(_.mipmaps&&_.mipmaps.length>0)for(let yt=0;yt<_.mipmaps.length;yt++)Ct(B.__webglFramebuffer[ft][yt],E,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,yt);else Ct(B.__webglFramebuffer[ft],E,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);m(_)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Pt){for(let ft=0,yt=nt.length;ft<yt;ft++){const ae=nt[ft],at=n.get(ae);e.bindTexture(i.TEXTURE_2D,at.__webglTexture),jt(i.TEXTURE_2D,ae),Ct(B.__webglFramebuffer,E,ae,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,0),m(ae)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let ft=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ft=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ft,Q.__webglTexture),jt(ft,_),_.mipmaps&&_.mipmaps.length>0)for(let yt=0;yt<_.mipmaps.length;yt++)Ct(B.__webglFramebuffer[yt],E,_,i.COLOR_ATTACHMENT0,ft,yt);else Ct(B.__webglFramebuffer,E,_,i.COLOR_ATTACHMENT0,ft,0);m(_)&&p(ft),e.unbindTexture()}E.depthBuffer&&Bt(E)}function re(E){const _=E.textures;for(let B=0,Q=_.length;B<Q;B++){const nt=_[B];if(m(nt)){const K=y(E),Pt=n.get(nt).__webglTexture;e.bindTexture(K,Pt),p(K),e.unbindTexture()}}}const Ue=[],F=[];function Rn(E){if(E.samples>0){if(ie(E)===!1){const _=E.textures,B=E.width,Q=E.height;let nt=i.COLOR_BUFFER_BIT;const K=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pt=n.get(E),ft=_.length>1;if(ft)for(let yt=0;yt<_.length;yt++)e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let yt=0;yt<_.length;yt++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(nt|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(nt|=i.STENCIL_BUFFER_BIT)),ft){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Pt.__webglColorRenderbuffer[yt]);const ae=n.get(_[yt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ae,0)}i.blitFramebuffer(0,0,B,Q,0,0,B,Q,nt,i.NEAREST),l===!0&&(Ue.length=0,F.length=0,Ue.push(i.COLOR_ATTACHMENT0+yt),E.depthBuffer&&E.resolveDepthBuffer===!1&&(Ue.push(K),F.push(K),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,F)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ue))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ft)for(let yt=0;yt<_.length;yt++){e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,Pt.__webglColorRenderbuffer[yt]);const ae=n.get(_[yt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,ae,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){const _=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function ne(E){return Math.min(s.maxSamples,E.samples)}function ie(E){const _=n.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Ut(E){const _=a.render.frame;u.get(E)!==_&&(u.set(E,_),E.update())}function we(E,_){const B=E.colorSpace,Q=E.format,nt=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||B!==pr&&B!==Vi&&(oe.getTransfer(B)===ge?(Q!==Wn||nt!==Ci)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),_}function It(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=W,this.setTexture2D=Y,this.setTexture2DArray=q,this.setTexture3D=it,this.setTextureCube=H,this.rebindTextures=Qt,this.setupRenderTarget=Ce,this.updateRenderTargetMipmap=re,this.updateMultisampleRenderTarget=Rn,this.setupDepthRenderbuffer=Bt,this.setupFrameBufferTexture=Ct,this.useMultisampledRTT=ie}function Ov(i,t){function e(n,s=Vi){let r;const a=oe.getTransfer(s);if(n===Ci)return i.UNSIGNED_BYTE;if(n===cc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===uc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ld)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Rd)return i.BYTE;if(n===Pd)return i.SHORT;if(n===zr)return i.UNSIGNED_SHORT;if(n===lc)return i.INT;if(n===vs)return i.UNSIGNED_INT;if(n===yi)return i.FLOAT;if(n===Kr)return i.HALF_FLOAT;if(n===Dd)return i.ALPHA;if(n===Id)return i.RGB;if(n===Wn)return i.RGBA;if(n===Ud)return i.LUMINANCE;if(n===Nd)return i.LUMINANCE_ALPHA;if(n===Ks)return i.DEPTH_COMPONENT;if(n===rr)return i.DEPTH_STENCIL;if(n===Fd)return i.RED;if(n===dc)return i.RED_INTEGER;if(n===kd)return i.RG;if(n===hc)return i.RG_INTEGER;if(n===fc)return i.RGBA_INTEGER;if(n===Ia||n===Ua||n===Na||n===Fa)if(a===ge)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ia)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ia)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ua)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Na)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Fa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===pl||n===ml||n===gl||n===vl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===pl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ml)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===gl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===vl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===_l||n===xl||n===yl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===_l||n===xl)return a===ge?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===yl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ml||n===Sl||n===bl||n===wl||n===El||n===Tl||n===Al||n===Cl||n===Rl||n===Pl||n===Ll||n===Dl||n===Il||n===Ul)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ml)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Sl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===bl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===wl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===El)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Tl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Al)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Cl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Rl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Pl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ll)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Dl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Il)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ul)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ka||n===Nl||n===Fl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ka)return a===ge?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Nl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Fl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Od||n===kl||n===Ol||n===zl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ka)return r.COMPRESSED_RED_RGTC1_EXT;if(n===kl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ol)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===zl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===sr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class zv extends rn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Dt extends Re{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Bv={type:"move"};class Vo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Dt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Dt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new T,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new T),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Dt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new T,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new T),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,n),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Bv)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Dt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Hv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Vv=`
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

}`;class Gv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new un,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Zi({vertexShader:Hv,fragmentShader:Vv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Xt(new Sn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Wv extends mr{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,g=null;const v=new Gv,m=e.getContextAttributes();let p=null,y=null;const b=[],M=[],D=new _t;let C=null;const A=new rn;A.viewport=new _e;const P=new rn;P.viewport=new _e;const w=[A,P],x=new zv;let R=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ct=b[J];return ct===void 0&&(ct=new Vo,b[J]=ct),ct.getTargetRaySpace()},this.getControllerGrip=function(J){let ct=b[J];return ct===void 0&&(ct=new Vo,b[J]=ct),ct.getGripSpace()},this.getHand=function(J){let ct=b[J];return ct===void 0&&(ct=new Vo,b[J]=ct),ct.getHandSpace()};function z(J){const ct=M.indexOf(J.inputSource);if(ct===-1)return;const Ct=b[ct];Ct!==void 0&&(Ct.update(J.inputSource,J.frame,c||a),Ct.dispatchEvent({type:J.type,data:J.inputSource}))}function $(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",Y);for(let J=0;J<b.length;J++){const ct=M[J];ct!==null&&(M[J]=null,b[J].disconnect(ct))}R=null,W=null,v.reset(),t.setRenderTarget(p),f=null,d=null,h=null,s=null,y=null,xe.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(D.width,D.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",$),s.addEventListener("inputsourceschange",Y),m.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(D),s.renderState.layers===void 0){const ct={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,ct),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new _s(f.framebufferWidth,f.framebufferHeight,{format:Wn,type:Ci,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let ct=null,Ct=null,ht=null;m.depth&&(ht=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ct=m.stencil?rr:Ks,Ct=m.stencil?sr:vs);const kt={colorFormat:e.RGBA8,depthFormat:ht,scaleFactor:r};h=new XRWebGLBinding(s,e),d=h.createProjectionLayer(kt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new _s(d.textureWidth,d.textureHeight,{format:Wn,type:Ci,depthTexture:new th(d.textureWidth,d.textureHeight,Ct,void 0,void 0,void 0,void 0,void 0,void 0,ct),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),xe.setContext(s),xe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function Y(J){for(let ct=0;ct<J.removed.length;ct++){const Ct=J.removed[ct],ht=M.indexOf(Ct);ht>=0&&(M[ht]=null,b[ht].disconnect(Ct))}for(let ct=0;ct<J.added.length;ct++){const Ct=J.added[ct];let ht=M.indexOf(Ct);if(ht===-1){for(let Bt=0;Bt<b.length;Bt++)if(Bt>=M.length){M.push(Ct),ht=Bt;break}else if(M[Bt]===null){M[Bt]=Ct,ht=Bt;break}if(ht===-1)break}const kt=b[ht];kt&&kt.connect(Ct)}}const q=new T,it=new T;function H(J,ct,Ct){q.setFromMatrixPosition(ct.matrixWorld),it.setFromMatrixPosition(Ct.matrixWorld);const ht=q.distanceTo(it),kt=ct.projectionMatrix.elements,Bt=Ct.projectionMatrix.elements,Qt=kt[14]/(kt[10]-1),Ce=kt[14]/(kt[10]+1),re=(kt[9]+1)/kt[5],Ue=(kt[9]-1)/kt[5],F=(kt[8]-1)/kt[0],Rn=(Bt[8]+1)/Bt[0],ne=Qt*F,ie=Qt*Rn,Ut=ht/(-F+Rn),we=Ut*-F;if(ct.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(we),J.translateZ(Ut),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),kt[10]===-1)J.projectionMatrix.copy(ct.projectionMatrix),J.projectionMatrixInverse.copy(ct.projectionMatrixInverse);else{const It=Qt+Ut,E=Ce+Ut,_=ne-we,B=ie+(ht-we),Q=re*Ce/E*It,nt=Ue*Ce/E*It;J.projectionMatrix.makePerspective(_,B,Q,nt,It,E),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function ot(J,ct){ct===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ct.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let ct=J.near,Ct=J.far;v.texture!==null&&(v.depthNear>0&&(ct=v.depthNear),v.depthFar>0&&(Ct=v.depthFar)),x.near=P.near=A.near=ct,x.far=P.far=A.far=Ct,(R!==x.near||W!==x.far)&&(s.updateRenderState({depthNear:x.near,depthFar:x.far}),R=x.near,W=x.far),A.layers.mask=J.layers.mask|2,P.layers.mask=J.layers.mask|4,x.layers.mask=A.layers.mask|P.layers.mask;const ht=J.parent,kt=x.cameras;ot(x,ht);for(let Bt=0;Bt<kt.length;Bt++)ot(kt[Bt],ht);kt.length===2?H(x,A,P):x.projectionMatrix.copy(A.projectionMatrix),vt(J,x,ht)};function vt(J,ct,Ct){Ct===null?J.matrix.copy(ct.matrixWorld):(J.matrix.copy(Ct.matrixWorld),J.matrix.invert(),J.matrix.multiply(ct.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ct.projectionMatrix),J.projectionMatrixInverse.copy(ct.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Wa*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(J){l=J,d!==null&&(d.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(x)};let Rt=null;function jt(J,ct){if(u=ct.getViewerPose(c||a),g=ct,u!==null){const Ct=u.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let ht=!1;Ct.length!==x.cameras.length&&(x.cameras.length=0,ht=!0);for(let Bt=0;Bt<Ct.length;Bt++){const Qt=Ct[Bt];let Ce=null;if(f!==null)Ce=f.getViewport(Qt);else{const Ue=h.getViewSubImage(d,Qt);Ce=Ue.viewport,Bt===0&&(t.setRenderTargetTextures(y,Ue.colorTexture,d.ignoreDepthValues?void 0:Ue.depthStencilTexture),t.setRenderTarget(y))}let re=w[Bt];re===void 0&&(re=new rn,re.layers.enable(Bt),re.viewport=new _e,w[Bt]=re),re.matrix.fromArray(Qt.transform.matrix),re.matrix.decompose(re.position,re.quaternion,re.scale),re.projectionMatrix.fromArray(Qt.projectionMatrix),re.projectionMatrixInverse.copy(re.projectionMatrix).invert(),re.viewport.set(Ce.x,Ce.y,Ce.width,Ce.height),Bt===0&&(x.matrix.copy(re.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),ht===!0&&x.cameras.push(re)}const kt=s.enabledFeatures;if(kt&&kt.includes("depth-sensing")){const Bt=h.getDepthInformation(Ct[0]);Bt&&Bt.isValid&&Bt.texture&&v.init(t,Bt,s.renderState)}}for(let Ct=0;Ct<b.length;Ct++){const ht=M[Ct],kt=b[Ct];ht!==null&&kt!==void 0&&kt.update(ht,ct,c||a)}Rt&&Rt(J,ct),ct.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ct}),g=null}const xe=new jd;xe.setAnimationLoop(jt),this.setAnimationLoop=function(J){Rt=J},this.dispose=function(){}}}const ss=new ri,Xv=new be;function qv(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Zd(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,y,b,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,M)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,y,b):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===cn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===cn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const y=t.get(p),b=y.envMap,M=y.envMapRotation;b&&(m.envMap.value=b,ss.copy(M),ss.x*=-1,ss.y*=-1,ss.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(ss.y*=-1,ss.z*=-1),m.envMapRotation.value.setFromMatrix4(Xv.makeRotationFromEuler(ss)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,b){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=b*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===cn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const y=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Yv(i,t,e,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,b){const M=b.program;n.uniformBlockBinding(y,M)}function c(y,b){let M=s[y.id];M===void 0&&(g(y),M=u(y),s[y.id]=M,y.addEventListener("dispose",m));const D=b.program;n.updateUBOMapping(y,D);const C=t.render.frame;r[y.id]!==C&&(d(y),r[y.id]=C)}function u(y){const b=h();y.__bindingPointIndex=b;const M=i.createBuffer(),D=y.__size,C=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,D,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,M),M}function h(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){const b=s[y.id],M=y.uniforms,D=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let C=0,A=M.length;C<A;C++){const P=Array.isArray(M[C])?M[C]:[M[C]];for(let w=0,x=P.length;w<x;w++){const R=P[w];if(f(R,C,w,D)===!0){const W=R.__offset,z=Array.isArray(R.value)?R.value:[R.value];let $=0;for(let Y=0;Y<z.length;Y++){const q=z[Y],it=v(q);typeof q=="number"||typeof q=="boolean"?(R.__data[0]=q,i.bufferSubData(i.UNIFORM_BUFFER,W+$,R.__data)):q.isMatrix3?(R.__data[0]=q.elements[0],R.__data[1]=q.elements[1],R.__data[2]=q.elements[2],R.__data[3]=0,R.__data[4]=q.elements[3],R.__data[5]=q.elements[4],R.__data[6]=q.elements[5],R.__data[7]=0,R.__data[8]=q.elements[6],R.__data[9]=q.elements[7],R.__data[10]=q.elements[8],R.__data[11]=0):(q.toArray(R.__data,$),$+=it.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,W,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(y,b,M,D){const C=y.value,A=b+"_"+M;if(D[A]===void 0)return typeof C=="number"||typeof C=="boolean"?D[A]=C:D[A]=C.clone(),!0;{const P=D[A];if(typeof C=="number"||typeof C=="boolean"){if(P!==C)return D[A]=C,!0}else if(P.equals(C)===!1)return P.copy(C),!0}return!1}function g(y){const b=y.uniforms;let M=0;const D=16;for(let A=0,P=b.length;A<P;A++){const w=Array.isArray(b[A])?b[A]:[b[A]];for(let x=0,R=w.length;x<R;x++){const W=w[x],z=Array.isArray(W.value)?W.value:[W.value];for(let $=0,Y=z.length;$<Y;$++){const q=z[$],it=v(q),H=M%D,ot=H%it.boundary,vt=H+ot;M+=ot,vt!==0&&D-vt<it.storage&&(M+=D-vt),W.__data=new Float32Array(it.storage/Float32Array.BYTES_PER_ELEMENT),W.__offset=M,M+=it.storage}}}const C=M%D;return C>0&&(M+=D-C),y.__size=M,y.__cache={},this}function v(y){const b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=48,b.storage=48):y.isMatrix4?(b.boundary=64,b.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),b}function m(y){const b=y.target;b.removeEventListener("dispose",m);const M=a.indexOf(b.__bindingPointIndex);a.splice(M,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(const y in s)i.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}class rh{constructor(t={}){const{canvas:e=Ff(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const y=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Qe,this.toneMapping=Yi,this.toneMappingExposure=1;const M=this;let D=!1,C=0,A=0,P=null,w=-1,x=null;const R=new _e,W=new _e;let z=null;const $=new Jt(0);let Y=0,q=e.width,it=e.height,H=1,ot=null,vt=null;const Rt=new _e(0,0,q,it),jt=new _e(0,0,q,it);let xe=!1;const J=new pc;let ct=!1,Ct=!1;const ht=new be,kt=new be,Bt=new T,Qt=new _e,Ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let re=!1;function Ue(){return P===null?H:1}let F=n;function Rn(S,U){return e.getContext(S,U)}try{const S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${ac}`),e.addEventListener("webglcontextlost",tt,!1),e.addEventListener("webglcontextrestored",gt,!1),e.addEventListener("webglcontextcreationerror",pt,!1),F===null){const U="webgl2";if(F=Rn(U,S),F===null)throw Rn(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let ne,ie,Ut,we,It,E,_,B,Q,nt,K,Pt,ft,yt,ae,at,Mt,Ft,Ot,St,se,$t,Me,I;function dt(){ne=new Qm(F),ne.init(),$t=new Ov(F,ne),ie=new Ym(F,ne,t,$t),Ut=new Nv(F,ne),ie.reverseDepthBuffer&&d&&Ut.buffers.depth.setReversed(!0),we=new ng(F),It=new yv,E=new kv(F,ne,Ut,It,ie,$t,we),_=new Zm(M),B=new jm(M),Q=new cp(F),Me=new Xm(F,Q),nt=new tg(F,Q,we,Me),K=new sg(F,nt,Q,we),Ot=new ig(F,ie,E),at=new $m(It),Pt=new xv(M,_,B,ne,ie,Me,at),ft=new qv(M,It),yt=new Sv,ae=new Cv(ne),Ft=new Wm(M,_,B,Ut,K,f,l),Mt=new Iv(M,K,ie),I=new Yv(F,we,ie,Ut),St=new qm(F,ne,we),se=new eg(F,ne,we),we.programs=Pt.programs,M.capabilities=ie,M.extensions=ne,M.properties=It,M.renderLists=yt,M.shadowMap=Mt,M.state=Ut,M.info=we}dt();const X=new Wv(M,F);this.xr=X,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const S=ne.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=ne.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(S){S!==void 0&&(H=S,this.setSize(q,it,!1))},this.getSize=function(S){return S.set(q,it)},this.setSize=function(S,U,V=!0){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=S,it=U,e.width=Math.floor(S*H),e.height=Math.floor(U*H),V===!0&&(e.style.width=S+"px",e.style.height=U+"px"),this.setViewport(0,0,S,U)},this.getDrawingBufferSize=function(S){return S.set(q*H,it*H).floor()},this.setDrawingBufferSize=function(S,U,V){q=S,it=U,H=V,e.width=Math.floor(S*V),e.height=Math.floor(U*V),this.setViewport(0,0,S,U)},this.getCurrentViewport=function(S){return S.copy(R)},this.getViewport=function(S){return S.copy(Rt)},this.setViewport=function(S,U,V,G){S.isVector4?Rt.set(S.x,S.y,S.z,S.w):Rt.set(S,U,V,G),Ut.viewport(R.copy(Rt).multiplyScalar(H).round())},this.getScissor=function(S){return S.copy(jt)},this.setScissor=function(S,U,V,G){S.isVector4?jt.set(S.x,S.y,S.z,S.w):jt.set(S,U,V,G),Ut.scissor(W.copy(jt).multiplyScalar(H).round())},this.getScissorTest=function(){return xe},this.setScissorTest=function(S){Ut.setScissorTest(xe=S)},this.setOpaqueSort=function(S){ot=S},this.setTransparentSort=function(S){vt=S},this.getClearColor=function(S){return S.copy(Ft.getClearColor())},this.setClearColor=function(){Ft.setClearColor.apply(Ft,arguments)},this.getClearAlpha=function(){return Ft.getClearAlpha()},this.setClearAlpha=function(){Ft.setClearAlpha.apply(Ft,arguments)},this.clear=function(S=!0,U=!0,V=!0){let G=0;if(S){let N=!1;if(P!==null){const lt=P.texture.format;N=lt===fc||lt===hc||lt===dc}if(N){const lt=P.texture.type,mt=lt===Ci||lt===vs||lt===zr||lt===sr||lt===cc||lt===uc,wt=Ft.getClearColor(),Et=Ft.getClearAlpha(),zt=wt.r,Gt=wt.g,Tt=wt.b;mt?(g[0]=zt,g[1]=Gt,g[2]=Tt,g[3]=Et,F.clearBufferuiv(F.COLOR,0,g)):(v[0]=zt,v[1]=Gt,v[2]=Tt,v[3]=Et,F.clearBufferiv(F.COLOR,0,v))}else G|=F.COLOR_BUFFER_BIT}U&&(G|=F.DEPTH_BUFFER_BIT),V&&(G|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",tt,!1),e.removeEventListener("webglcontextrestored",gt,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),yt.dispose(),ae.dispose(),It.dispose(),_.dispose(),B.dispose(),K.dispose(),Me.dispose(),I.dispose(),Pt.dispose(),X.dispose(),X.removeEventListener("sessionstart",Wc),X.removeEventListener("sessionend",Xc),ji.stop()};function tt(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function gt(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;const S=we.autoReset,U=Mt.enabled,V=Mt.autoUpdate,G=Mt.needsUpdate,N=Mt.type;dt(),we.autoReset=S,Mt.enabled=U,Mt.autoUpdate=V,Mt.needsUpdate=G,Mt.type=N}function pt(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Vt(S){const U=S.target;U.removeEventListener("dispose",Vt),Le(U)}function Le(S){Ze(S),It.remove(S)}function Ze(S){const U=It.get(S).programs;U!==void 0&&(U.forEach(function(V){Pt.releaseProgram(V)}),S.isShaderMaterial&&Pt.releaseShaderCache(S))}this.renderBufferDirect=function(S,U,V,G,N,lt){U===null&&(U=Ce);const mt=N.isMesh&&N.matrixWorld.determinant()<0,wt=qh(S,U,V,G,N);Ut.setMaterial(G,mt);let Et=V.index,zt=1;if(G.wireframe===!0){if(Et=nt.getWireframeAttribute(V),Et===void 0)return;zt=2}const Gt=V.drawRange,Tt=V.attributes.position;let le=Gt.start*zt,Se=(Gt.start+Gt.count)*zt;lt!==null&&(le=Math.max(le,lt.start*zt),Se=Math.min(Se,(lt.start+lt.count)*zt)),Et!==null?(le=Math.max(le,0),Se=Math.min(Se,Et.count)):Tt!=null&&(le=Math.max(le,0),Se=Math.min(Se,Tt.count));const Ee=Se-le;if(Ee<0||Ee===1/0)return;Me.setup(N,G,wt,V,Et);let pn,de=St;if(Et!==null&&(pn=Q.get(Et),de=se,de.setIndex(pn)),N.isMesh)G.wireframe===!0?(Ut.setLineWidth(G.wireframeLinewidth*Ue()),de.setMode(F.LINES)):de.setMode(F.TRIANGLES);else if(N.isLine){let Lt=G.linewidth;Lt===void 0&&(Lt=1),Ut.setLineWidth(Lt*Ue()),N.isLineSegments?de.setMode(F.LINES):N.isLineLoop?de.setMode(F.LINE_LOOP):de.setMode(F.LINE_STRIP)}else N.isPoints?de.setMode(F.POINTS):N.isSprite&&de.setMode(F.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)de.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(ne.get("WEBGL_multi_draw"))de.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{const Lt=N._multiDrawStarts,di=N._multiDrawCounts,he=N._multiDrawCount,On=Et?Q.get(Et).bytesPerElement:1,Es=It.get(G).currentProgram.getUniforms();for(let bn=0;bn<he;bn++)Es.setValue(F,"_gl_DrawID",bn),de.render(Lt[bn]/On,di[bn])}else if(N.isInstancedMesh)de.renderInstances(le,Ee,N.count);else if(V.isInstancedBufferGeometry){const Lt=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,di=Math.min(V.instanceCount,Lt);de.renderInstances(le,Ee,di)}else de.render(le,Ee)};function pe(S,U,V){S.transparent===!0&&S.side===vn&&S.forceSinglePass===!1?(S.side=cn,S.needsUpdate=!0,na(S,U,V),S.side=Ai,S.needsUpdate=!0,na(S,U,V),S.side=vn):na(S,U,V)}this.compile=function(S,U,V=null){V===null&&(V=S),p=ae.get(V),p.init(U),b.push(p),V.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),S!==V&&S.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),p.setupLights();const G=new Set;return S.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;const lt=N.material;if(lt)if(Array.isArray(lt))for(let mt=0;mt<lt.length;mt++){const wt=lt[mt];pe(wt,V,N),G.add(wt)}else pe(lt,V,N),G.add(lt)}),b.pop(),p=null,G},this.compileAsync=function(S,U,V=null){const G=this.compile(S,U,V);return new Promise(N=>{function lt(){if(G.forEach(function(mt){It.get(mt).currentProgram.isReady()&&G.delete(mt)}),G.size===0){N(S);return}setTimeout(lt,10)}ne.get("KHR_parallel_shader_compile")!==null?lt():setTimeout(lt,10)})};let kn=null;function ui(S){kn&&kn(S)}function Wc(){ji.stop()}function Xc(){ji.start()}const ji=new jd;ji.setAnimationLoop(ui),typeof self<"u"&&ji.setContext(self),this.setAnimationLoop=function(S){kn=S,X.setAnimationLoop(S),S===null?ji.stop():ji.start()},X.addEventListener("sessionstart",Wc),X.addEventListener("sessionend",Xc),this.render=function(S,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(U),U=X.getCamera()),S.isScene===!0&&S.onBeforeRender(M,S,U,P),p=ae.get(S,b.length),p.init(U),b.push(p),kt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),J.setFromProjectionMatrix(kt),Ct=this.localClippingEnabled,ct=at.init(this.clippingPlanes,Ct),m=yt.get(S,y.length),m.init(),y.push(m),X.enabled===!0&&X.isPresenting===!0){const lt=M.xr.getDepthSensingMesh();lt!==null&&ho(lt,U,-1/0,M.sortObjects)}ho(S,U,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(ot,vt),re=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,re&&Ft.addToRenderList(m,S),this.info.render.frame++,ct===!0&&at.beginShadows();const V=p.state.shadowsArray;Mt.render(V,S,U),ct===!0&&at.endShadows(),this.info.autoReset===!0&&this.info.reset();const G=m.opaque,N=m.transmissive;if(p.setupLights(),U.isArrayCamera){const lt=U.cameras;if(N.length>0)for(let mt=0,wt=lt.length;mt<wt;mt++){const Et=lt[mt];Yc(G,N,S,Et)}re&&Ft.render(S);for(let mt=0,wt=lt.length;mt<wt;mt++){const Et=lt[mt];qc(m,S,Et,Et.viewport)}}else N.length>0&&Yc(G,N,S,U),re&&Ft.render(S),qc(m,S,U);P!==null&&(E.updateMultisampleRenderTarget(P),E.updateRenderTargetMipmap(P)),S.isScene===!0&&S.onAfterRender(M,S,U),Me.resetDefaultState(),w=-1,x=null,b.pop(),b.length>0?(p=b[b.length-1],ct===!0&&at.setGlobalState(M.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function ho(S,U,V,G){if(S.visible===!1)return;if(S.layers.test(U.layers)){if(S.isGroup)V=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(U);else if(S.isLight)p.pushLight(S),S.castShadow&&p.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||J.intersectsSprite(S)){G&&Qt.setFromMatrixPosition(S.matrixWorld).applyMatrix4(kt);const mt=K.update(S),wt=S.material;wt.visible&&m.push(S,mt,wt,V,Qt.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||J.intersectsObject(S))){const mt=K.update(S),wt=S.material;if(G&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Qt.copy(S.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),Qt.copy(mt.boundingSphere.center)),Qt.applyMatrix4(S.matrixWorld).applyMatrix4(kt)),Array.isArray(wt)){const Et=mt.groups;for(let zt=0,Gt=Et.length;zt<Gt;zt++){const Tt=Et[zt],le=wt[Tt.materialIndex];le&&le.visible&&m.push(S,mt,le,V,Qt.z,Tt)}}else wt.visible&&m.push(S,mt,wt,V,Qt.z,null)}}const lt=S.children;for(let mt=0,wt=lt.length;mt<wt;mt++)ho(lt[mt],U,V,G)}function qc(S,U,V,G){const N=S.opaque,lt=S.transmissive,mt=S.transparent;p.setupLightsView(V),ct===!0&&at.setGlobalState(M.clippingPlanes,V),G&&Ut.viewport(R.copy(G)),N.length>0&&ea(N,U,V),lt.length>0&&ea(lt,U,V),mt.length>0&&ea(mt,U,V),Ut.buffers.depth.setTest(!0),Ut.buffers.depth.setMask(!0),Ut.buffers.color.setMask(!0),Ut.setPolygonOffset(!1)}function Yc(S,U,V,G){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[G.id]===void 0&&(p.state.transmissionRenderTarget[G.id]=new _s(1,1,{generateMipmaps:!0,type:ne.has("EXT_color_buffer_half_float")||ne.has("EXT_color_buffer_float")?Kr:Ci,minFilter:fs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:oe.workingColorSpace}));const lt=p.state.transmissionRenderTarget[G.id],mt=G.viewport||R;lt.setSize(mt.z,mt.w);const wt=M.getRenderTarget();M.setRenderTarget(lt),M.getClearColor($),Y=M.getClearAlpha(),Y<1&&M.setClearColor(16777215,.5),M.clear(),re&&Ft.render(V);const Et=M.toneMapping;M.toneMapping=Yi;const zt=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),p.setupLightsView(G),ct===!0&&at.setGlobalState(M.clippingPlanes,G),ea(S,V,G),E.updateMultisampleRenderTarget(lt),E.updateRenderTargetMipmap(lt),ne.has("WEBGL_multisampled_render_to_texture")===!1){let Gt=!1;for(let Tt=0,le=U.length;Tt<le;Tt++){const Se=U[Tt],Ee=Se.object,pn=Se.geometry,de=Se.material,Lt=Se.group;if(de.side===vn&&Ee.layers.test(G.layers)){const di=de.side;de.side=cn,de.needsUpdate=!0,$c(Ee,V,G,pn,de,Lt),de.side=di,de.needsUpdate=!0,Gt=!0}}Gt===!0&&(E.updateMultisampleRenderTarget(lt),E.updateRenderTargetMipmap(lt))}M.setRenderTarget(wt),M.setClearColor($,Y),zt!==void 0&&(G.viewport=zt),M.toneMapping=Et}function ea(S,U,V){const G=U.isScene===!0?U.overrideMaterial:null;for(let N=0,lt=S.length;N<lt;N++){const mt=S[N],wt=mt.object,Et=mt.geometry,zt=G===null?mt.material:G,Gt=mt.group;wt.layers.test(V.layers)&&$c(wt,U,V,Et,zt,Gt)}}function $c(S,U,V,G,N,lt){S.onBeforeRender(M,U,V,G,N,lt),S.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),N.onBeforeRender(M,U,V,G,S,lt),N.transparent===!0&&N.side===vn&&N.forceSinglePass===!1?(N.side=cn,N.needsUpdate=!0,M.renderBufferDirect(V,U,G,N,S,lt),N.side=Ai,N.needsUpdate=!0,M.renderBufferDirect(V,U,G,N,S,lt),N.side=vn):M.renderBufferDirect(V,U,G,N,S,lt),S.onAfterRender(M,U,V,G,N,lt)}function na(S,U,V){U.isScene!==!0&&(U=Ce);const G=It.get(S),N=p.state.lights,lt=p.state.shadowsArray,mt=N.state.version,wt=Pt.getParameters(S,N.state,lt,U,V),Et=Pt.getProgramCacheKey(wt);let zt=G.programs;G.environment=S.isMeshStandardMaterial?U.environment:null,G.fog=U.fog,G.envMap=(S.isMeshStandardMaterial?B:_).get(S.envMap||G.environment),G.envMapRotation=G.environment!==null&&S.envMap===null?U.environmentRotation:S.envMapRotation,zt===void 0&&(S.addEventListener("dispose",Vt),zt=new Map,G.programs=zt);let Gt=zt.get(Et);if(Gt!==void 0){if(G.currentProgram===Gt&&G.lightsStateVersion===mt)return Kc(S,wt),Gt}else wt.uniforms=Pt.getUniforms(S),S.onBeforeCompile(wt,M),Gt=Pt.acquireProgram(wt,Et),zt.set(Et,Gt),G.uniforms=wt.uniforms;const Tt=G.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Tt.clippingPlanes=at.uniform),Kc(S,wt),G.needsLights=$h(S),G.lightsStateVersion=mt,G.needsLights&&(Tt.ambientLightColor.value=N.state.ambient,Tt.lightProbe.value=N.state.probe,Tt.directionalLights.value=N.state.directional,Tt.directionalLightShadows.value=N.state.directionalShadow,Tt.spotLights.value=N.state.spot,Tt.spotLightShadows.value=N.state.spotShadow,Tt.rectAreaLights.value=N.state.rectArea,Tt.ltc_1.value=N.state.rectAreaLTC1,Tt.ltc_2.value=N.state.rectAreaLTC2,Tt.pointLights.value=N.state.point,Tt.pointLightShadows.value=N.state.pointShadow,Tt.hemisphereLights.value=N.state.hemi,Tt.directionalShadowMap.value=N.state.directionalShadowMap,Tt.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Tt.spotShadowMap.value=N.state.spotShadowMap,Tt.spotLightMatrix.value=N.state.spotLightMatrix,Tt.spotLightMap.value=N.state.spotLightMap,Tt.pointShadowMap.value=N.state.pointShadowMap,Tt.pointShadowMatrix.value=N.state.pointShadowMatrix),G.currentProgram=Gt,G.uniformsList=null,Gt}function Zc(S){if(S.uniformsList===null){const U=S.currentProgram.getUniforms();S.uniformsList=Oa.seqWithValue(U.seq,S.uniforms)}return S.uniformsList}function Kc(S,U){const V=It.get(S);V.outputColorSpace=U.outputColorSpace,V.batching=U.batching,V.batchingColor=U.batchingColor,V.instancing=U.instancing,V.instancingColor=U.instancingColor,V.instancingMorph=U.instancingMorph,V.skinning=U.skinning,V.morphTargets=U.morphTargets,V.morphNormals=U.morphNormals,V.morphColors=U.morphColors,V.morphTargetsCount=U.morphTargetsCount,V.numClippingPlanes=U.numClippingPlanes,V.numIntersection=U.numClipIntersection,V.vertexAlphas=U.vertexAlphas,V.vertexTangents=U.vertexTangents,V.toneMapping=U.toneMapping}function qh(S,U,V,G,N){U.isScene!==!0&&(U=Ce),E.resetTextureUnits();const lt=U.fog,mt=G.isMeshStandardMaterial?U.environment:null,wt=P===null?M.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:pr,Et=(G.isMeshStandardMaterial?B:_).get(G.envMap||mt),zt=G.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Gt=!!V.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Tt=!!V.morphAttributes.position,le=!!V.morphAttributes.normal,Se=!!V.morphAttributes.color;let Ee=Yi;G.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Ee=M.toneMapping);const pn=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,de=pn!==void 0?pn.length:0,Lt=It.get(G),di=p.state.lights;if(ct===!0&&(Ct===!0||S!==x)){const Pn=S===x&&G.id===w;at.setState(G,S,Pn)}let he=!1;G.version===Lt.__version?(Lt.needsLights&&Lt.lightsStateVersion!==di.state.version||Lt.outputColorSpace!==wt||N.isBatchedMesh&&Lt.batching===!1||!N.isBatchedMesh&&Lt.batching===!0||N.isBatchedMesh&&Lt.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Lt.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Lt.instancing===!1||!N.isInstancedMesh&&Lt.instancing===!0||N.isSkinnedMesh&&Lt.skinning===!1||!N.isSkinnedMesh&&Lt.skinning===!0||N.isInstancedMesh&&Lt.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Lt.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Lt.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Lt.instancingMorph===!1&&N.morphTexture!==null||Lt.envMap!==Et||G.fog===!0&&Lt.fog!==lt||Lt.numClippingPlanes!==void 0&&(Lt.numClippingPlanes!==at.numPlanes||Lt.numIntersection!==at.numIntersection)||Lt.vertexAlphas!==zt||Lt.vertexTangents!==Gt||Lt.morphTargets!==Tt||Lt.morphNormals!==le||Lt.morphColors!==Se||Lt.toneMapping!==Ee||Lt.morphTargetsCount!==de)&&(he=!0):(he=!0,Lt.__version=G.version);let On=Lt.currentProgram;he===!0&&(On=na(G,U,N));let Es=!1,bn=!1,yr=!1;const Te=On.getUniforms(),$n=Lt.uniforms;if(Ut.useProgram(On.program)&&(Es=!0,bn=!0,yr=!0),G.id!==w&&(w=G.id,bn=!0),Es||x!==S){Ut.buffers.depth.getReversed()?(ht.copy(S.projectionMatrix),Of(ht),zf(ht),Te.setValue(F,"projectionMatrix",ht)):Te.setValue(F,"projectionMatrix",S.projectionMatrix),Te.setValue(F,"viewMatrix",S.matrixWorldInverse);const Di=Te.map.cameraPosition;Di!==void 0&&Di.setValue(F,Bt.setFromMatrixPosition(S.matrixWorld)),ie.logarithmicDepthBuffer&&Te.setValue(F,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&Te.setValue(F,"isOrthographic",S.isOrthographicCamera===!0),x!==S&&(x=S,bn=!0,yr=!0)}if(N.isSkinnedMesh){Te.setOptional(F,N,"bindMatrix"),Te.setOptional(F,N,"bindMatrixInverse");const Pn=N.skeleton;Pn&&(Pn.boneTexture===null&&Pn.computeBoneTexture(),Te.setValue(F,"boneTexture",Pn.boneTexture,E))}N.isBatchedMesh&&(Te.setOptional(F,N,"batchingTexture"),Te.setValue(F,"batchingTexture",N._matricesTexture,E),Te.setOptional(F,N,"batchingIdTexture"),Te.setValue(F,"batchingIdTexture",N._indirectTexture,E),Te.setOptional(F,N,"batchingColorTexture"),N._colorsTexture!==null&&Te.setValue(F,"batchingColorTexture",N._colorsTexture,E));const Mr=V.morphAttributes;if((Mr.position!==void 0||Mr.normal!==void 0||Mr.color!==void 0)&&Ot.update(N,V,On),(bn||Lt.receiveShadow!==N.receiveShadow)&&(Lt.receiveShadow=N.receiveShadow,Te.setValue(F,"receiveShadow",N.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&($n.envMap.value=Et,$n.flipEnvMap.value=Et.isCubeTexture&&Et.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&U.environment!==null&&($n.envMapIntensity.value=U.environmentIntensity),bn&&(Te.setValue(F,"toneMappingExposure",M.toneMappingExposure),Lt.needsLights&&Yh($n,yr),lt&&G.fog===!0&&ft.refreshFogUniforms($n,lt),ft.refreshMaterialUniforms($n,G,H,it,p.state.transmissionRenderTarget[S.id]),Oa.upload(F,Zc(Lt),$n,E)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Oa.upload(F,Zc(Lt),$n,E),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&Te.setValue(F,"center",N.center),Te.setValue(F,"modelViewMatrix",N.modelViewMatrix),Te.setValue(F,"normalMatrix",N.normalMatrix),Te.setValue(F,"modelMatrix",N.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){const Pn=G.uniformsGroups;for(let Di=0,Ii=Pn.length;Di<Ii;Di++){const Jc=Pn[Di];I.update(Jc,On),I.bind(Jc,On)}}return On}function Yh(S,U){S.ambientLightColor.needsUpdate=U,S.lightProbe.needsUpdate=U,S.directionalLights.needsUpdate=U,S.directionalLightShadows.needsUpdate=U,S.pointLights.needsUpdate=U,S.pointLightShadows.needsUpdate=U,S.spotLights.needsUpdate=U,S.spotLightShadows.needsUpdate=U,S.rectAreaLights.needsUpdate=U,S.hemisphereLights.needsUpdate=U}function $h(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(S,U,V){It.get(S.texture).__webglTexture=U,It.get(S.depthTexture).__webglTexture=V;const G=It.get(S);G.__hasExternalTextures=!0,G.__autoAllocateDepthBuffer=V===void 0,G.__autoAllocateDepthBuffer||ne.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),G.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,U){const V=It.get(S);V.__webglFramebuffer=U,V.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(S,U=0,V=0){P=S,C=U,A=V;let G=!0,N=null,lt=!1,mt=!1;if(S){const Et=It.get(S);if(Et.__useDefaultFramebuffer!==void 0)Ut.bindFramebuffer(F.FRAMEBUFFER,null),G=!1;else if(Et.__webglFramebuffer===void 0)E.setupRenderTarget(S);else if(Et.__hasExternalTextures)E.rebindTextures(S,It.get(S.texture).__webglTexture,It.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const Tt=S.depthTexture;if(Et.__boundDepthTexture!==Tt){if(Tt!==null&&It.has(Tt)&&(S.width!==Tt.image.width||S.height!==Tt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(S)}}const zt=S.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(mt=!0);const Gt=It.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Gt[U])?N=Gt[U][V]:N=Gt[U],lt=!0):S.samples>0&&E.useMultisampledRTT(S)===!1?N=It.get(S).__webglMultisampledFramebuffer:Array.isArray(Gt)?N=Gt[V]:N=Gt,R.copy(S.viewport),W.copy(S.scissor),z=S.scissorTest}else R.copy(Rt).multiplyScalar(H).floor(),W.copy(jt).multiplyScalar(H).floor(),z=xe;if(Ut.bindFramebuffer(F.FRAMEBUFFER,N)&&G&&Ut.drawBuffers(S,N),Ut.viewport(R),Ut.scissor(W),Ut.setScissorTest(z),lt){const Et=It.get(S.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+U,Et.__webglTexture,V)}else if(mt){const Et=It.get(S.texture),zt=U||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,Et.__webglTexture,V||0,zt)}w=-1},this.readRenderTargetPixels=function(S,U,V,G,N,lt,mt){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=It.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&mt!==void 0&&(wt=wt[mt]),wt){Ut.bindFramebuffer(F.FRAMEBUFFER,wt);try{const Et=S.texture,zt=Et.format,Gt=Et.type;if(!ie.textureFormatReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ie.textureTypeReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=S.width-G&&V>=0&&V<=S.height-N&&F.readPixels(U,V,G,N,$t.convert(zt),$t.convert(Gt),lt)}finally{const Et=P!==null?It.get(P).__webglFramebuffer:null;Ut.bindFramebuffer(F.FRAMEBUFFER,Et)}}},this.readRenderTargetPixelsAsync=async function(S,U,V,G,N,lt,mt){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=It.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&mt!==void 0&&(wt=wt[mt]),wt){const Et=S.texture,zt=Et.format,Gt=Et.type;if(!ie.textureFormatReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ie.textureTypeReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=S.width-G&&V>=0&&V<=S.height-N){Ut.bindFramebuffer(F.FRAMEBUFFER,wt);const Tt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Tt),F.bufferData(F.PIXEL_PACK_BUFFER,lt.byteLength,F.STREAM_READ),F.readPixels(U,V,G,N,$t.convert(zt),$t.convert(Gt),0);const le=P!==null?It.get(P).__webglFramebuffer:null;Ut.bindFramebuffer(F.FRAMEBUFFER,le);const Se=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await kf(F,Se,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Tt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,lt),F.deleteBuffer(Tt),F.deleteSync(Se),lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,U=null,V=0){S.isTexture!==!0&&(Ir("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,S=arguments[1]);const G=Math.pow(2,-V),N=Math.floor(S.image.width*G),lt=Math.floor(S.image.height*G),mt=U!==null?U.x:0,wt=U!==null?U.y:0;E.setTexture2D(S,0),F.copyTexSubImage2D(F.TEXTURE_2D,V,0,0,mt,wt,N,lt),Ut.unbindTexture()},this.copyTextureToTexture=function(S,U,V=null,G=null,N=0){S.isTexture!==!0&&(Ir("WebGLRenderer: copyTextureToTexture function signature has changed."),G=arguments[0]||null,S=arguments[1],U=arguments[2],N=arguments[3]||0,V=null);let lt,mt,wt,Et,zt,Gt,Tt,le,Se;const Ee=S.isCompressedTexture?S.mipmaps[N]:S.image;V!==null?(lt=V.max.x-V.min.x,mt=V.max.y-V.min.y,wt=V.isBox3?V.max.z-V.min.z:1,Et=V.min.x,zt=V.min.y,Gt=V.isBox3?V.min.z:0):(lt=Ee.width,mt=Ee.height,wt=Ee.depth||1,Et=0,zt=0,Gt=0),G!==null?(Tt=G.x,le=G.y,Se=G.z):(Tt=0,le=0,Se=0);const pn=$t.convert(U.format),de=$t.convert(U.type);let Lt;U.isData3DTexture?(E.setTexture3D(U,0),Lt=F.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(E.setTexture2DArray(U,0),Lt=F.TEXTURE_2D_ARRAY):(E.setTexture2D(U,0),Lt=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,U.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,U.unpackAlignment);const di=F.getParameter(F.UNPACK_ROW_LENGTH),he=F.getParameter(F.UNPACK_IMAGE_HEIGHT),On=F.getParameter(F.UNPACK_SKIP_PIXELS),Es=F.getParameter(F.UNPACK_SKIP_ROWS),bn=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,Ee.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ee.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Et),F.pixelStorei(F.UNPACK_SKIP_ROWS,zt),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Gt);const yr=S.isDataArrayTexture||S.isData3DTexture,Te=U.isDataArrayTexture||U.isData3DTexture;if(S.isRenderTargetTexture||S.isDepthTexture){const $n=It.get(S),Mr=It.get(U),Pn=It.get($n.__renderTarget),Di=It.get(Mr.__renderTarget);Ut.bindFramebuffer(F.READ_FRAMEBUFFER,Pn.__webglFramebuffer),Ut.bindFramebuffer(F.DRAW_FRAMEBUFFER,Di.__webglFramebuffer);for(let Ii=0;Ii<wt;Ii++)yr&&F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,It.get(S).__webglTexture,N,Gt+Ii),S.isDepthTexture?(Te&&F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,It.get(U).__webglTexture,N,Se+Ii),F.blitFramebuffer(Et,zt,lt,mt,Tt,le,lt,mt,F.DEPTH_BUFFER_BIT,F.NEAREST)):Te?F.copyTexSubImage3D(Lt,N,Tt,le,Se+Ii,Et,zt,lt,mt):F.copyTexSubImage2D(Lt,N,Tt,le,Se+Ii,Et,zt,lt,mt);Ut.bindFramebuffer(F.READ_FRAMEBUFFER,null),Ut.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Te?S.isDataTexture||S.isData3DTexture?F.texSubImage3D(Lt,N,Tt,le,Se,lt,mt,wt,pn,de,Ee.data):U.isCompressedArrayTexture?F.compressedTexSubImage3D(Lt,N,Tt,le,Se,lt,mt,wt,pn,Ee.data):F.texSubImage3D(Lt,N,Tt,le,Se,lt,mt,wt,pn,de,Ee):S.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,N,Tt,le,lt,mt,pn,de,Ee.data):S.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,N,Tt,le,Ee.width,Ee.height,pn,Ee.data):F.texSubImage2D(F.TEXTURE_2D,N,Tt,le,lt,mt,pn,de,Ee);F.pixelStorei(F.UNPACK_ROW_LENGTH,di),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,he),F.pixelStorei(F.UNPACK_SKIP_PIXELS,On),F.pixelStorei(F.UNPACK_SKIP_ROWS,Es),F.pixelStorei(F.UNPACK_SKIP_IMAGES,bn),N===0&&U.generateMipmaps&&F.generateMipmap(Lt),Ut.unbindTexture()},this.copyTextureToTexture3D=function(S,U,V=null,G=null,N=0){return S.isTexture!==!0&&(Ir("WebGLRenderer: copyTextureToTexture3D function signature has changed."),V=arguments[0]||null,G=arguments[1]||null,S=arguments[2],U=arguments[3],N=arguments[4]||0),Ir('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,U,V,G,N)},this.initRenderTarget=function(S){It.get(S).__webglFramebuffer===void 0&&E.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?E.setTextureCube(S,0):S.isData3DTexture?E.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?E.setTexture2DArray(S,0):E.setTexture2D(S,0),Ut.unbindTexture()},this.resetState=function(){C=0,A=0,P=null,Ut.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=oe._getUnpackColorSpace()}}class gc{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Jt(t),this.density=e}clone(){return new gc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class vc extends Re{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ri,this.environmentIntensity=1,this.environmentRotation=new ri,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class $v{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Bl,this.updateRanges=[],this.version=0,this.uuid=$i()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=$i()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=$i()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const nn=new T;class qa{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix4(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyNormalMatrix(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.transformDirection(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Jn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ve(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ve(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ve(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ve(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ve(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Jn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Jn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Jn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Jn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ve(e,this.array),n=ve(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ve(e,this.array),n=ve(n,this.array),s=ve(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ve(e,this.array),n=ve(n,this.array),s=ve(s,this.array),r=ve(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Un(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new qa(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class ah extends bs{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Jt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Bs;const Tr=new T,Hs=new T,Vs=new T,Gs=new _t,Ar=new _t,oh=new be,wa=new T,Cr=new T,Ea=new T,Yu=new _t,Go=new _t,$u=new _t;class Zv extends Re{constructor(t=new ah){if(super(),this.isSprite=!0,this.type="Sprite",Bs===void 0){Bs=new fn;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new $v(e,5);Bs.setIndex([0,1,2,0,2,3]),Bs.setAttribute("position",new qa(n,3,0,!1)),Bs.setAttribute("uv",new qa(n,2,3,!1))}this.geometry=Bs,this.material=t,this.center=new _t(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Hs.setFromMatrixScale(this.matrixWorld),oh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Vs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Hs.multiplyScalar(-Vs.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;Ta(wa.set(-.5,-.5,0),Vs,a,Hs,s,r),Ta(Cr.set(.5,-.5,0),Vs,a,Hs,s,r),Ta(Ea.set(.5,.5,0),Vs,a,Hs,s,r),Yu.set(0,0),Go.set(1,0),$u.set(1,1);let o=t.ray.intersectTriangle(wa,Cr,Ea,!1,Tr);if(o===null&&(Ta(Cr.set(-.5,.5,0),Vs,a,Hs,s,r),Go.set(0,1),o=t.ray.intersectTriangle(wa,Ea,Cr,!1,Tr),o===null))return;const l=t.ray.origin.distanceTo(Tr);l<t.near||l>t.far||e.push({distance:l,point:Tr.clone(),uv:Dn.getInterpolation(Tr,wa,Cr,Ea,Yu,Go,$u,new _t),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Ta(i,t,e,n,s,r){Gs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Ar.x=r*Gs.x-s*Gs.y,Ar.y=s*Gs.x+r*Gs.y):Ar.copy(Gs),i.copy(t),i.x+=Ar.x,i.y+=Ar.y,i.applyMatrix4(oh)}class lh extends bs{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Jt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Zu=new be,Gl=new Wd,Aa=new no,Ca=new T;class Kv extends Re{constructor(t=new fn,e=new lh){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Aa.copy(n.boundingSphere),Aa.applyMatrix4(s),Aa.radius+=r,t.ray.intersectsSphere(Aa)===!1)return;Zu.copy(s).invert(),Gl.copy(t.ray).applyMatrix4(Zu);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null){const d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=d,v=f;g<v;g++){const m=c.getX(g);Ca.fromBufferAttribute(h,m),Ku(Ca,m,l,s,t,e,this)}}else{const d=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let g=d,v=f;g<v;g++)Ca.fromBufferAttribute(h,g),Ku(Ca,g,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Ku(i,t,e,n,s,r,a){const o=Gl.distanceSqToPoint(i);if(o<e){const l=new T;Gl.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class ch extends un{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class oi{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);const u=n[s],d=n[s+1]-u,f=(a-u)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new _t:new T);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new T,s=[],r=[],a=[],o=new T,l=new be;for(let f=0;f<=t;f++){const g=f/t;s[f]=this.getTangentAt(g,new T)}r[0]=new T,a[0]=new T;let c=Number.MAX_VALUE;const u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(Ye(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Ye(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class _c extends oi{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new _t){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*u-f*h+this.aX,c=d*h+f*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Jv extends _c{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function xc(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,h){let d=(a-r)/c-(o-r)/(c+u)+(o-a)/u,f=(o-a)/u-(l-a)/(u+h)+(l-o)/h;d*=u,f*=u,s(a,o,d,f)},calc:function(r){const a=r*r,o=a*r;return i+t*r+e*a+n*o}}}const Ra=new T,Wo=new xc,Xo=new xc,qo=new xc;class yc extends oi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new T){const n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(Ra.subVectors(s[0],s[1]).add(s[0]),c=Ra);const h=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Ra.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Ra),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(h),f),v=Math.pow(h.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(u),f);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),Wo.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,g,v,m),Xo.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,g,v,m),qo.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,g,v,m)}else this.curveType==="catmullrom"&&(Wo.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),Xo.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),qo.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return n.set(Wo.calc(l),Xo.calc(l),qo.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new T().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Ju(i,t,e,n,s){const r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function jv(i,t){const e=1-i;return e*e*t}function Qv(i,t){return 2*(1-i)*i*t}function t_(i,t){return i*i*t}function Nr(i,t,e,n){return jv(i,t)+Qv(i,e)+t_(i,n)}function e_(i,t){const e=1-i;return e*e*e*t}function n_(i,t){const e=1-i;return 3*e*e*i*t}function i_(i,t){return 3*(1-i)*i*i*t}function s_(i,t){return i*i*i*t}function Fr(i,t,e,n,s){return e_(i,t)+n_(i,e)+i_(i,n)+s_(i,s)}class uh extends oi{constructor(t=new _t,e=new _t,n=new _t,s=new _t){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new _t){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Fr(t,s.x,r.x,a.x,o.x),Fr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class r_ extends oi{constructor(t=new T,e=new T,n=new T,s=new T){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new T){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Fr(t,s.x,r.x,a.x,o.x),Fr(t,s.y,r.y,a.y,o.y),Fr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class dh extends oi{constructor(t=new _t,e=new _t){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new _t){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new _t){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class a_ extends oi{constructor(t=new T,e=new T){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new T){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new T){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class hh extends oi{constructor(t=new _t,e=new _t,n=new _t){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new _t){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Nr(t,s.x,r.x,a.x),Nr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class fh extends oi{constructor(t=new T,e=new T,n=new T){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new T){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Nr(t,s.x,r.x,a.x),Nr(t,s.y,r.y,a.y),Nr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ph extends oi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new _t){const n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return n.set(Ju(o,l.x,c.x,u.x,h.x),Ju(o,l.y,c.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new _t().fromArray(s))}return this}}var Wl=Object.freeze({__proto__:null,ArcCurve:Jv,CatmullRomCurve3:yc,CubicBezierCurve:uh,CubicBezierCurve3:r_,EllipseCurve:_c,LineCurve:dh,LineCurve3:a_,QuadraticBezierCurve:hh,QuadraticBezierCurve3:fh,SplineCurve:ph});class o_ extends oi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Wl[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){const u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Wl[s.type]().fromJSON(s))}return this}}class l_ extends o_{constructor(t){super(),this.type="Path",this.currentPoint=new _t,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new dh(this.currentPoint.clone(),new _t(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new hh(this.currentPoint.clone(),new _t(t,e),new _t(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){const o=new uh(this.currentPoint.clone(),new _t(t,e),new _t(n,s),new _t(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new ph(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){const c=new _c(t,e,n,s,r,a,o,l);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Mc extends fn{constructor(t=[new _t(0,-.5),new _t(.5,0),new _t(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Ye(s,0,Math.PI*2);const r=[],a=[],o=[],l=[],c=[],u=1/e,h=new T,d=new _t,f=new T,g=new T,v=new T;let m=0,p=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,f.x=p*1,f.y=-m,f.z=p*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:m=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(g)}for(let y=0;y<=e;y++){const b=n+y*u*s,M=Math.sin(b),D=Math.cos(b);for(let C=0;C<=t.length-1;C++){h.x=t[C].x*M,h.y=t[C].y,h.z=t[C].x*D,a.push(h.x,h.y,h.z),d.x=y/e,d.y=C/(t.length-1),o.push(d.x,d.y);const A=l[3*C+0]*M,P=l[3*C+1],w=l[3*C+0]*D;c.push(A,P,w)}}for(let y=0;y<e;y++)for(let b=0;b<t.length-1;b++){const M=b+y*t.length,D=M,C=M+t.length,A=M+t.length+1,P=M+1;r.push(D,C,P),r.push(A,P,C)}this.setIndex(r),this.setAttribute("position",new Ie(a,3)),this.setAttribute("uv",new Ie(o,2)),this.setAttribute("normal",new Ie(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Mc(t.points,t.segments,t.phiStart,t.phiLength)}}class Xn extends Mc{constructor(t=1,e=1,n=4,s=8){const r=new l_;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new Xn(t.radius,t.length,t.capSegments,t.radialSegments)}}class ee extends fn{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const u=[],h=[],d=[],f=[];let g=0;const v=[],m=n/2;let p=0;y(),a===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new Ie(h,3)),this.setAttribute("normal",new Ie(d,3)),this.setAttribute("uv",new Ie(f,2));function y(){const M=new T,D=new T;let C=0;const A=(e-t)/n;for(let P=0;P<=r;P++){const w=[],x=P/r,R=x*(e-t)+t;for(let W=0;W<=s;W++){const z=W/s,$=z*l+o,Y=Math.sin($),q=Math.cos($);D.x=R*Y,D.y=-x*n+m,D.z=R*q,h.push(D.x,D.y,D.z),M.set(Y,A,q).normalize(),d.push(M.x,M.y,M.z),f.push(z,1-x),w.push(g++)}v.push(w)}for(let P=0;P<s;P++)for(let w=0;w<r;w++){const x=v[w][P],R=v[w+1][P],W=v[w+1][P+1],z=v[w][P+1];(t>0||w!==0)&&(u.push(x,R,z),C+=3),(e>0||w!==r-1)&&(u.push(R,W,z),C+=3)}c.addGroup(p,C,0),p+=C}function b(M){const D=g,C=new _t,A=new T;let P=0;const w=M===!0?t:e,x=M===!0?1:-1;for(let W=1;W<=s;W++)h.push(0,m*x,0),d.push(0,x,0),f.push(.5,.5),g++;const R=g;for(let W=0;W<=s;W++){const $=W/s*l+o,Y=Math.cos($),q=Math.sin($);A.x=w*q,A.y=m*x,A.z=w*Y,h.push(A.x,A.y,A.z),d.push(0,x,0),C.x=Y*.5+.5,C.y=q*.5*x+.5,f.push(C.x,C.y),g++}for(let W=0;W<s;W++){const z=D+W,$=R+W;M===!0?u.push($,$+1,z):u.push($+1,$,z),P+=3}c.addGroup(p,P,M===!0?1:2),p+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ee(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Jr extends ee{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new Jr(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class je extends fn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const u=[],h=new T,d=new T,f=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){const y=[],b=p/n;let M=0;p===0&&a===0?M=.5/e:p===n&&l===Math.PI&&(M=-.5/e);for(let D=0;D<=e;D++){const C=D/e;h.x=-t*Math.cos(s+C*r)*Math.sin(a+b*o),h.y=t*Math.cos(a+b*o),h.z=t*Math.sin(s+C*r)*Math.sin(a+b*o),g.push(h.x,h.y,h.z),d.copy(h).normalize(),v.push(d.x,d.y,d.z),m.push(C+M,1-b),y.push(c++)}u.push(y)}for(let p=0;p<n;p++)for(let y=0;y<e;y++){const b=u[p][y+1],M=u[p][y],D=u[p+1][y],C=u[p+1][y+1];(p!==0||a>0)&&f.push(b,M,C),(p!==n-1||l<Math.PI)&&f.push(M,D,C)}this.setIndex(f),this.setAttribute("position",new Ie(g,3)),this.setAttribute("normal",new Ie(v,3)),this.setAttribute("uv",new Ie(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new je(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Nn extends fn{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const a=[],o=[],l=[],c=[],u=new T,h=new T,d=new T;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){const v=g/s*r,m=f/n*Math.PI*2;h.x=(t+e*Math.cos(m))*Math.cos(v),h.y=(t+e*Math.cos(m))*Math.sin(v),h.z=e*Math.sin(m),o.push(h.x,h.y,h.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),d.subVectors(h,u).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){const v=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,y=(s+1)*f+g;a.push(v,m,y),a.push(m,p,y)}this.setIndex(a),this.setAttribute("position",new Ie(o,3)),this.setAttribute("normal",new Ie(l,3)),this.setAttribute("uv",new Ie(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Nn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class so extends fn{constructor(t=new fh(new T(-1,-1,0),new T(-1,1,0),new T(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new T,l=new T,c=new _t;let u=new T;const h=[],d=[],f=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new Ie(h,3)),this.setAttribute("normal",new Ie(d,3)),this.setAttribute("uv",new Ie(f,2));function v(){for(let b=0;b<e;b++)m(b);m(r===!1?e:0),y(),p()}function m(b){u=t.getPointAt(b/e,u);const M=a.normals[b],D=a.binormals[b];for(let C=0;C<=s;C++){const A=C/s*Math.PI*2,P=Math.sin(A),w=-Math.cos(A);l.x=w*M.x+P*D.x,l.y=w*M.y+P*D.y,l.z=w*M.z+P*D.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=u.x+n*l.x,o.y=u.y+n*l.y,o.z=u.z+n*l.z,h.push(o.x,o.y,o.z)}}function p(){for(let b=1;b<=e;b++)for(let M=1;M<=s;M++){const D=(s+1)*(b-1)+(M-1),C=(s+1)*b+(M-1),A=(s+1)*b+M,P=(s+1)*(b-1)+M;g.push(D,C,P),g.push(C,A,P)}}function y(){for(let b=0;b<=e;b++)for(let M=0;M<=s;M++)c.x=b/e,c.y=M/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new so(new Wl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class At extends bs{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Jt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zd,this.normalScale=new _t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ro extends Re{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Jt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class mh extends ro{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Jt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Yo=new be,ju=new T,Qu=new T;class Sc{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _t(512,512),this.map=null,this.mapPass=null,this.matrix=new be,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new pc,this._frameExtents=new _t(1,1),this._viewportCount=1,this._viewports=[new _e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;ju.setFromMatrixPosition(t.matrixWorld),e.position.copy(ju),Qu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Qu),e.updateMatrixWorld(),Yo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Yo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Yo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class c_ extends Sc{constructor(){super(new rn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=Wa*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class bc extends ro{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.target=new Re,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new c_}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const td=new be,Rr=new T,$o=new T;class u_ extends Sc{constructor(){super(new rn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new _t(4,2),this._viewportCount=6,this._viewports=[new _e(2,1,1,1),new _e(0,1,1,1),new _e(3,1,1,1),new _e(1,1,1,1),new _e(3,0,1,1),new _e(1,0,1,1)],this._cubeDirections=[new T(1,0,0),new T(-1,0,0),new T(0,0,1),new T(0,0,-1),new T(0,1,0),new T(0,-1,0)],this._cubeUps=[new T(0,1,0),new T(0,1,0),new T(0,1,0),new T(0,1,0),new T(0,0,1),new T(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Rr.setFromMatrixPosition(t.matrixWorld),n.position.copy(Rr),$o.copy(n.position),$o.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt($o),n.updateMatrixWorld(),s.makeTranslation(-Rr.x,-Rr.y,-Rr.z),td.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(td)}}class ws extends ro{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new u_}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class d_ extends Sc{constructor(){super(new Qd(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ed extends ro{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.target=new Re,this.shadow=new d_}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ac}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ac);class h_ extends vc{constructor(){super();const t=new Nt;t.deleteAttribute("uv");const e=new At({side:cn}),n=new At,s=new ws(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new Xt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const a=new Xt(t,n);a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),this.add(a);const o=new Xt(t,n);o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),this.add(o);const l=new Xt(t,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);const c=new Xt(t,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);const u=new Xt(t,n);u.position.set(2.291,-.756,-2.621),u.rotation.set(0,-.286,0),u.scale.set(1.546,1.552,1.496),this.add(u);const h=new Xt(t,n);h.position.set(-2.193,-.369,-5.547),h.rotation.set(0,.516,0),h.scale.set(3.875,3.487,2.986),this.add(h);const d=new Xt(t,Ws(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);const f=new Xt(t,Ws(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);const g=new Xt(t,Ws(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);const v=new Xt(t,Ws(43));v.position.set(-.462,8.89,14.52),v.scale.set(4.38,5.441,.088),this.add(v);const m=new Xt(t,Ws(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);const p=new Xt(t,Ws(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function Ws(i){const t=new Ji;return t.color.setScalar(i),t}const $e={paperclip:{name:"Стальная скрепка",short:"Скрепка",category:"Мелочь",icon:"paperclip",desc:"Обычная канцелярская скрепка. Тонкая, но упругая — в умелых руках сойдёт за отмычку для хлипкой электроники.",note:"Пригодится там, где не хватает знаний, но есть оголённые провода.",handScale:.24,handRot:[.05,.5,.3]},screwdriver:{name:"Отвёртка",short:"Отвёртка",category:"Инструмент",icon:"screwdriver",desc:"Поношенная отвёртка с треснувшей рукояткой. Ею можно вскрыть панель замка или открутить что-нибудь в тишине.",note:"Инструмент не расходуется и всегда возвращается в рюкзак.",handScale:.32,handRot:[-.2,.35,.55]},battery:{name:"Батарейка",short:"Батарейка",category:"Питание",icon:"battery",desc:"Круглая батарейка на 3 вольта. Ещё держит заряд — на фонарь хватит.",note:"Подходит к старому фонарю без питания.",handScale:.25,handRot:[.2,.2,-.45]},flashlight_broken:{name:"Старый фонарь",short:"Фонарь без питания",category:"Свет",icon:"flashlight_broken",desc:"Тяжёлый металлический фонарь с разряженной батареей. Стекло целое, отражатель чистый — не хватает только питания.",note:"Соедините с батарейкой.",handScale:.34,handRot:[-.35,.15,.2]},flashlight:{name:"Рабочий фонарь",short:"Фонарь",category:"Свет",icon:"flashlight",desc:"Фонарь с новой батарейкой. Режет темноту архива и, увы, делает вас заметнее для охраны.",note:"Нажмите F, чтобы включить или выключить.",handScale:.34,handRot:[-.35,.15,.2]},pass_blank:{name:"Бланк пропуска",short:"Бланк пропуска",category:"Документ",icon:"pass_blank",desc:"Чистый бланк пропуска на выход с территории. Не хватает только печати.",note:"Соедините с печатью, смоченной чернилами.",handScale:.28,handRot:[.05,.35,.08]},stamp:{name:"Печать канцелярии",short:"Печать",category:"Инструмент",icon:"stamp",desc:"Сухая гербовая печать. Без чернил от неё никакого толку.",note:"Соедините со штемпельной подушкой.",handScale:.26,handRot:[-.25,.3,.2]},ink_pad:{name:"Штемпельная подушка",short:"Подушка с чернилами",category:"Инструмент",icon:"ink_pad",desc:"Насыщенно-синяя подушка для печатей. Пахнет канцелярией и чужими подписями.",note:"Соедините с печатью.",handScale:.25,handRot:[-.2,.35,.05]},stamp_inked:{name:"Печать с чернилами",short:"Печать (чернила)",category:"Инструмент",icon:"stamp_inked",desc:"Печать с ровным слоем синих чернил на клише. Теперь ею можно заверить пропуск.",note:"Соедините с бланком пропуска.",handScale:.26,handRot:[-.25,.3,.2]},pass:{name:"Готовый пропуск",short:"Пропуск",category:"Документ",icon:"pass",desc:"Пропуск на выход с территории с свежей синей печатью. Выглядит почти настоящим — если не присматриваться.",note:"Покажите на главном входе. Без папки это лишь пропуск.",handScale:.28,handRot:[.05,.35,.08]},dossier:{name:"Папка «Компромат»",short:"Папка «Компромат»",category:"Документ",icon:"dossier",desc:"Тяжёлая папка с копиями платёжек, рапортов и накладных. За такую носят не благодарности, а проблемы.",note:"С ней главный вход имеет смысл только при наличии пропуска.",handScale:.34,handRot:[.08,.3,-.05]},back_key:{name:"Ключ от запасного выхода",short:"Ключ от запасного выхода",category:"Ключ",icon:"back_key",desc:"Тяжёлый латунный ключ с биркой «Зап. выход». Такие двери открываются тихо, если не спешить.",note:"Подойдёт к железной двери на складе.",handScale:.28,handRot:[.05,.32,.35]},crowbar:{name:"Монтировка",short:"Монтировка",category:"Инструмент",icon:"crowbar",desc:"Увесистая монтировка с облупившейся краской. Тихой её не назовёшь, зато стекло она убеждает быстро.",note:"Может разбить заколоченное окно на складе. Это будет громко.",handScale:.38,handRot:[-.2,.3,.55]}},f_=[{a:"flashlight_broken",b:"battery",result:"flashlight",sound:"click"},{a:"stamp",b:"ink_pad",result:"stamp_inked",sound:"stamp"},{a:"pass_blank",b:"stamp_inked",result:"pass",sound:"paper"}];function p_(i,t){return f_.find(e=>e.a===i&&e.b===t||e.a===t&&e.b===i)||null}const js=[{id:"quiet",title:"ТИХИЙ ПОБЕГ",short:"Тихий побег",kicker:"ФИНАЛ 01 / 04 · ЗАПАСНЫЙ ВЫХОД",text:"Ключ поворачивается почти беззвучно. За спиной остаётся затхлый коридор, впереди — мокрый асфальт и ночной воздух. Вы не взяли ни папки, ни лишних свидетелей. Иногда тишина — лучший союзник."},{id:"window",title:"ЧЕРЕЗ ОКНО",short:"Через окно",kicker:"ФИНАЛ 02 / 04 · ШУМНЫЙ УХОД",text:"Звон стекла разрывает тишину. Вы выбираетесь через окно, падаете на клумбу и бежите, не оглядываясь. Сирена воет где-то за спиной, но догнать вас уже не успевают. Свобода пахнет дождём и разбитым стеклом."},{id:"undercover",title:"ПОД ПРИКРЫТИЕМ",short:"Под прикрытием",kicker:"ФИНАЛ 03 / 04 · ГЛАВНЫЙ ВХОД",text:"Вы кладёте пропуск на стойку. Охранник лениво сверяет печать и кивает на дверь. Никто не кричит, никто не бежит следом. Документ безупречен, но всё, что вы видели внутри, остаётся внутри."},{id:"truth",title:"ПРАВДА НАРУЖУ",short:"Правда наружу",kicker:"ФИНАЛ 04 / 04 · ЛУЧШИЙ ИСХОД",text:"Пропуск, папка и ни одного выстрела. Вы выходите через главный вход, как человек, который просто закончил дела. Утром копии документов ложатся на стол журналистам. Тихая ночь оборачивается громким делом."}],xt={steel:new At({color:11449526,metalness:.9,roughness:.32}),darkSteel:new At({color:3422781,metalness:.78,roughness:.42}),blackPlastic:new At({color:1316630,metalness:.08,roughness:.55}),redPlastic:new At({color:10170146,metalness:.05,roughness:.55}),yellow:new At({color:12884539,metalness:.2,roughness:.5}),brass:new At({color:11832127,metalness:.9,roughness:.3}),wood:new At({color:6832159,metalness:0,roughness:.68}),woodDark:new At({color:2891026,metalness:0,roughness:.72}),paper:new At({color:14274486,metalness:0,roughness:.9}),paperBright:new At({color:15261898,metalness:0,roughness:.85}),ink:new At({color:2310022,metalness:.1,roughness:.55}),inkDark:new At({color:1714772,metalness:.1,roughness:.6}),folder:new At({color:7023395,metalness:0,roughness:.82}),glassLens:new At({color:14279903,metalness:.2,roughness:.08,emissive:16770728,emissiveIntensity:.9}),glassDark:new At({color:7765116,metalness:.25,roughness:.14}),blue:new At({color:2771578,metalness:.05,roughness:.65}),photo:new At({color:7306629,metalness:0,roughness:.75})};function et(i,t,e=0,n=0,s=0,r=0,a=0,o=0){const l=new Xt(i,t);return l.position.set(e,n,s),l.rotation.set(r,a,o),l.castShadow=!0,l.receiveShadow=!0,l}function li(i,t=1){i.updateMatrixWorld(!0);const e=new Ki().setFromObject(i),n=new T,s=new T;e.getSize(n),e.getCenter(s);const r=Math.max(n.x,n.y,n.z)||1,a=t/r,o=new Dt;return i.position.sub(s),o.add(i),o.scale.setScalar(a),o.userData.size=n.clone().multiplyScalar(a),o}function m_(){const i=new Dt,t=[[.32,-.05,0],[.32,.38,0],[.12,.48,0],[-.16,.36,0],[-.16,-.34,0],[.06,-.44,0],[.22,-.3,0],[.22,.25,0],[.02,.31,0],[0,.02,0],[.12,-.02,0]].map(s=>new T(s[0]*.8,s[1]*.8,s[2])),e=new yc(t,!1,"catmullrom",.25),n=new so(e,96,.036,8,!1);return i.add(et(n,xt.steel,0,0,0,0,0,.2)),li(i)}function g_(){const i=new Dt;return i.add(et(new ee(.13,.17,.58,16),xt.redPlastic,0,0,.32,Math.PI/2)),i.add(et(new ee(.155,.155,.13,16),xt.blackPlastic,0,0,.1,Math.PI/2)),i.add(et(new ee(.172,.172,.06,16),xt.blackPlastic,0,0,.52,Math.PI/2)),i.add(et(new je(.14,16,10),xt.redPlastic,0,0,.61)),i.add(et(new ee(.052,.052,.11,14),xt.darkSteel,0,0,0,Math.PI/2)),i.add(et(new ee(.034,.034,.62,10),xt.steel,0,0,-.37,Math.PI/2)),i.add(et(new Nt(.115,.018,.15),xt.darkSteel,0,0,-.7)),li(i)}function v_(){const i=new Dt;return i.add(et(new ee(.22,.22,.62,24),xt.blackPlastic)),i.add(et(new ee(.225,.225,.2,24),xt.yellow,0,.06,0)),i.add(et(new ee(.224,.224,.045,24),xt.steel,0,.24,0)),i.add(et(new ee(.09,.09,.08,18),xt.brass,0,.36,0)),i.add(et(new ee(.225,.225,.04,24),xt.steel,0,-.27,0)),li(i)}function nd(i){const t=new Dt;t.add(et(new ee(.125,.14,.62,20),i?xt.darkSteel:xt.blackPlastic,0,0,.14,Math.PI/2));for(let s=0;s<3;s++)t.add(et(new ee(.15,.15,.035,20),xt.blackPlastic,0,0,-.02+s*.12,Math.PI/2));t.add(et(new ee(.205,.14,.24,24),i?xt.darkSteel:xt.blackPlastic,0,0,-.3,Math.PI/2)),t.add(et(new ee(.165,.165,.04,24),xt.redPlastic,0,0,.46,Math.PI/2));const e=et(new ee(.19,.19,.025,24),i?xt.glassLens:xt.glassDark,0,0,-.425,Math.PI/2);if(t.add(e),!i){const s=new Ji({color:1119508});t.add(et(new Nt(.02,.27,.01),s,.01,0,-.442,0,0,.5)),t.add(et(new Nt(.015,.18,.01),s,-.03,.03,-.442,0,0,-.7))}const n=et(new Nn(.205,.017,8,28),xt.steel,0,0,-.4);return t.add(n),li(t)}function id(i){const t=new Dt;t.add(et(new Nt(.96,.6,.036),xt.paperBright)),t.add(et(new Nt(.965,.11,.04),i?xt.blue:xt.folder,0,.225,0)),t.add(et(new Nt(.2,.26,.01),xt.photo,-.31,0,.024)),t.add(et(new ee(.048,.048,.012,16),xt.wood,-.31,.045,.03,Math.PI/2)),t.add(et(new Nt(.12,.075,.012),xt.blue,-.31,-.06,.03));for(let e=0;e<5;e++)t.add(et(new Nt(.34-e%2*.07,.022,.009),xt.darkSteel,.2,.12-e*.075,.023));if(t.add(et(new Nt(.012,.42,.008),xt.paper,.11,-.02,.025)),i){const e=et(new Nn(.13,.019,10,32),xt.ink,.27,-.09,.032,0,0,.25);t.add(e),t.add(et(new Nn(.085,.011,8,28),xt.ink,.27,-.09,.032,0,0,.25)),t.add(et(new Nt(.17,.025,.01),xt.ink,.27,-.085,.034,0,0,.25)),t.add(et(new Nt(.02,.14,.01),xt.ink,.27,-.09,.034,0,0,.25))}return li(t)}function sd(i){const t=new Dt,e=i?xt.ink:xt.darkSteel;return t.add(et(new Nt(.56,.12,.34),e,0,-.36,0)),t.add(et(new Nt(.6,.07,.38),xt.wood,0,-.285,0)),t.add(et(new ee(.12,.16,.18,18),xt.wood,0,-.16,0)),t.add(et(new ee(.075,.1,.32,16),xt.wood,0,.06,0)),t.add(et(new je(.16,20,14),xt.wood,0,.3,0)),i&&t.add(et(new Nt(.58,.025,.36),xt.ink,0,-.43,0)),li(t)}function __(){const i=new Dt;return i.add(et(new Nt(.86,.16,.6),xt.darkSteel)),i.add(et(new Nt(.88,.07,.62),xt.woodDark,0,-.08,0)),i.add(et(new Nt(.72,.035,.46),xt.ink,0,.095,0)),i.add(et(new Nt(.86,.045,.6),xt.darkSteel,0,.34,-.31,-1.15,0,0)),li(i)}function x_(){const i=new Dt;return i.add(et(new Nt(.96,.68,.085),xt.folder)),i.add(et(new Nt(.86,.6,.04),xt.paper,.02,-.015,.052)),i.add(et(new Nt(.8,.57,.035),xt.paperBright,-.01,-.03,.062)),i.add(et(new Nt(.055,.69,.1),xt.woodDark,-.46,0,0)),i.add(et(new Nn(.055,.014,8,18),xt.paper,.18,.14,.105,0,0,.6)),i.add(et(new Nn(.055,.014,8,18),xt.paper,.18,.14,.108,0,0,-.6)),i.add(et(new Nt(.42,.2,.018),xt.paperBright,.14,-.08,.088)),i.add(et(new Nt(.3,.027,.008),xt.folder,.14,-.045,.1)),i.add(et(new Nt(.24,.023,.008),xt.folder,.11,-.1,.1)),i.add(et(new Nt(.14,.02,.008),xt.ink,.06,-.145,.1)),li(i)}function y_(){const i=new Dt;return i.add(et(new Nn(.2,.055,10,28),xt.brass,-.34,0,0)),i.add(et(new Nn(.08,.035,8,18),xt.darkSteel,-.34,0,.005)),i.add(et(new Nt(.72,.095,.075),xt.brass,.14,0,0)),i.add(et(new Nt(.1,.2,.075),xt.brass,.38,-.12,0)),i.add(et(new Nt(.07,.14,.075),xt.brass,.24,-.09,0)),i.add(et(new Nt(.075,.18,.075),xt.brass,.46,-.11,0)),li(i)}function M_(){const i=new Dt,t=[new T(-.06,.62,0),new T(-.02,.45,0),new T(.075,.3,0),new T(.07,.05,0),new T(.02,-.25,0),new T(-.06,-.55,0),new T(-.18,-.64,0)],e=new yc(t),n=new so(e,64,.06,10,!1),s=new Xt(n,xt.darkSteel);return s.castShadow=!0,s.receiveShadow=!0,i.add(s),i.add(et(new ee(.067,.067,.24,12),xt.redPlastic,.065,.12,0,0,0,-.03)),i.add(et(new Nt(.16,.12,.055),xt.darkSteel,-.22,-.64,0,0,0,-.6)),li(i)}function wc(i){let t;switch(i){case"paperclip":t=m_();break;case"screwdriver":t=g_();break;case"battery":t=v_();break;case"flashlight_broken":t=nd(!1);break;case"flashlight":t=nd(!0);break;case"pass_blank":t=id(!1);break;case"pass":t=id(!0);break;case"stamp":t=sd(!1);break;case"stamp_inked":t=sd(!0);break;case"ink_pad":t=__();break;case"dossier":t=x_();break;case"back_key":t=y_();break;case"crowbar":t=M_();break;default:t=new Dt}return t.name=`item_${i}`,t}function rd(i,t,e,n,s=12){const r=new T().subVectors(t,i),a=r.length(),o=new Xn(e,Math.max(.01,a-e*2),4,s),l=new Xt(o,n);return l.position.copy(i).addScaledVector(r,.5),l.quaternion.setFromUnitVectors(new T(0,1,0),r.normalize()),l.castShadow=!0,l}function S_(){const i=new Dt;i.name="handRig";const t=new Dt;t.name="handHolder",t.position.set(.34,-.31,-.58),i.add(t);const e=new At({color:12554098,roughness:.62,metalness:0,emissive:2757643,emissiveIntensity:.32}),n=new At({color:11172704,roughness:.68,metalness:0,emissive:2363658,emissiveIntensity:.32}),s=new At({color:2765612,roughness:.9,metalness:0}),r=new At({color:1843998,roughness:.95,metalness:0});t.add(rd(new T(.015,-.02,.025),new T(.17,-.28,.52),.072,s,14)),t.add(rd(new T(0,-.005,.015),new T(.035,-.065,.125),.076,r,14));const a=et(new je(.07,20,14),e,-.01,-.005,-.025);a.scale.set(1.12,1.08,.66),t.add(a);const o=et(new je(.048,16,12),e,-.062,-.022,-.045);o.scale.set(1,1.1,.8),t.add(o);const l=[.038,.012,-.014,-.04],c=[.062,.07,.068,.056],u=[];l.forEach((m,p)=>{const y=new Dt,b=c[p],M=et(new Xn(.0185,b,4,8),e,-b*.5-.012,0,0);M.rotation.z=Math.PI/2,y.add(M);const D=et(new Xn(.0165,.042,4,8),n,-b-.028,.004,-.024);D.rotation.set(.75,.3,1.25),y.add(D),y.position.set(.015,m,-.03-p*.004),y.rotation.z=(p-1.5)*.05,y.userData.baseY=m,y.userData.index=p,t.add(y),u.push(y)});const h=new Dt,d=et(new Xn(.024,.06,4,10),e,0,0,0);d.rotation.z=1.15,h.add(d);const f=et(new Xn(.021,.045,4,10),n,.043,.035,-.006);f.rotation.z=.45,h.add(f),h.position.set(-.072,-.036,-.06),t.add(h);const g=new Dt;g.position.set(0,.105,-.105),g.rotation.set(.08,.28,.02),t.add(g);const v=new ws(16767156,.55,1.4,2);return v.position.set(.25,-.15,-.22),i.add(v),i.userData={holder:t,itemMount:g,fingers:u,thumb:h,handLight:v,pulse:0,swayX:0,swayY:0,lower:1},i.position.y=-.46,i.visible=!1,i}const Zo=new T(.34,-.31,-.58);function b_(i,t,{hasItem:e,bob:n=0,swayX:s=0,swayY:r=0}){const a=i.userData,o=e?0:1;a.lower+=(o-a.lower)*Math.min(1,t*(e?9:7));const l=a.lower*a.lower*(3-2*a.lower);if(i.position.y=-.46*l,i.visible=a.lower<.97,!i.visible)return;a.pulse=Math.max(0,a.pulse-t*3.6);const c=Math.sin((1-a.pulse)*Math.PI)*a.pulse;a.swayX+=(s-a.swayX)*Math.min(1,t*8),a.swayY+=(r-a.swayY)*Math.min(1,t*8);const u=a.holder;u.position.set(Zo.x+a.swayX*.03+n*.008,Zo.y+a.swayY*.022+Math.sin(n)*.009+c*.045,Zo.z-c*.07),u.rotation.set(-.05+a.swayY*.1-c*.22,.1+a.swayX*.12,-.08-n*.02),a.fingers.forEach((h,d)=>{h.position.y=h.userData.baseY+Math.sin(n*1.4+d)*.002-c*.006})}const ad=[12884090,12159595,13279620].map(i=>new At({color:i,roughness:.72}));function gh({coat:i=4015929,pants:t=2304295,skin:e=0,cap:n=!0,capColor:s=3095089,hasFlashlight:r=!0,visitor:a=!1,scarf:o=!1,sleeveStripe:l=!1}={}){const c=new Dt,u=new Dt;c.add(u);const h=new At({color:i,roughness:.88,metalness:0}),d=new At({color:new Jt(i).multiplyScalar(.74),roughness:.9}),f=new At({color:t,roughness:.9}),g=new At({color:1053201,roughness:.55,metalness:.1}),v=ad[e%ad.length],m=new At({color:s,roughness:.8}),p=new At({color:658443,roughness:.9}),y=new At({color:10129520,roughness:.4,metalness:.75}),b=new At({color:1775379,roughness:.6}),M=H=>{const ot=new Dt;ot.position.set(H*.11,.92,0);const vt=new Xn(.082,.63,5,10);return ot.add(et(vt,f,0,-.39,0)),ot.add(et(new Nt(.15,.095,.27),g,0,-.865,-.045)),ot.add(et(new Nt(.155,.03,.28),p,0,-.915,-.045)),u.add(ot),ot},D=M(-1),C=M(1),A=new Dt;u.add(A);const P=new Xn(.205,.27,6,14),w=et(P,h,0,1.2,0);if(w.scale.set(1.04,1,.68),A.add(w),A.add(et(new Xn(.085,.34,4,10),h,0,1.43,0,0,0,Math.PI/2)),A.add(et(new ee(.105,.13,.11,12),d,0,1.51,0)),A.add(et(new ee(.212,.212,.075,16),b,0,.955,0)).children.at(-1).scale.set(1.02,1,.69),A.add(et(new Nt(.075,.06,.025),y,0,.955,-.154)),a){const H=et(new ee(.215,.255,.46,14,1,!0),h,0,.73,0);H.material.side=vn,A.add(H),A.add(et(new Nt(.34,.05,.02),d,0,1.15,-.143)),o&&A.add(et(new Nn(.105,.036,8,20),new At({color:7878959,roughness:.9}),0,1.525,0,Math.PI/2))}else{A.add(et(new Nt(.13,.024,.1),m,-.215,1.475,0)),A.add(et(new Nt(.13,.024,.1),m,.215,1.475,0)),A.add(et(new Nt(.085,.03,.012),y,.125,1.31,-.142)),A.add(et(new Nt(.13,.035,.014),d,-.115,1.28,-.142));for(let H=0;H<3;H++)A.add(et(new je(.013,8,6),y,0,1.23-H*.095,-.146))}const x=new Dt;x.position.set(0,1.66,0),A.add(x);const R=et(new je(.142,20,16),v,0,0,0);if(R.scale.set(.95,1.08,.96),x.add(R),x.add(et(new ee(.07,.085,.12,12),v,0,-.14,0)),x.add(et(new je(.017,8,6),p,-.048,.022,-.128)),x.add(et(new je(.017,8,6),p,.048,.022,-.128)),x.add(et(new Nt(.115,.018,.02),p,0,.062,-.126)),x.add(et(new Jr(.022,.06,8),v,0,-.005,-.148,-Math.PI/2+.25,0,0)),x.add(et(new Nt(.055,.014,.016),new At({color:5913136,roughness:.85}),0,-.062,-.134)),x.add(et(new je(.03,8,8),v,-.132,0,0)).children.at(-1).scale.set(.5,1,.8),x.add(et(new je(.03,8,8),v,.132,0,0)).children.at(-1).scale.set(.5,1,.8),a){const H=et(new je(.156,18,12,0,Math.PI*2,0,Math.PI*.62),new At({color:4012597,roughness:.96}),0,.035,.008);H.scale.set(.98,1.05,1),x.add(H),x.add(et(new Nn(.142,.028,8,22),new At({color:4867647,roughness:.96}),0,.035,.008,Math.PI/2))}else if(n){x.add(et(new ee(.165,.145,.075,20),m,0,.125,.005)),x.add(et(new ee(.17,.17,.022,20),d,0,.17,.005));const H=et(new ee(.13,.14,.022,16,1,!1,-Math.PI*.5,Math.PI),d,0,.1,-.135,.2,0,0);H.scale.set(1.1,1,.72),x.add(H),x.add(et(new ee(.03,.03,.028,12),y,0,.13,-.152,Math.PI/2,0,0))}else{const H=et(new je(.149,18,12,0,Math.PI*2,0,Math.PI*.58),new At({color:2498072,roughness:.92}),0,.028,.008);H.scale.set(.98,1.05,1),x.add(H)}const W=H=>{const ot=new Dt;ot.position.set(H*.272,1.405,0);const vt=et(new Xn(.066,.47,5,10),h,0,-.295,0);ot.add(vt),l&&ot.add(et(new ee(.07,.07,.035,10),m,0,-.52,0));const Rt=et(new je(.062,12,10),v,0,-.605,0);return Rt.scale.set(.86,1.05,.95),ot.add(Rt),u.add(ot),ot},z=W(-1),$=W(1);let Y=null,q=null;return r&&(Y=new Dt,Y.position.set(0,-.62,-.05),Y.rotation.x=-Math.PI/2,Y.add(et(new ee(.038,.042,.28,12),xt.blackPlastic,0,0,0)),Y.add(et(new ee(.065,.045,.085,14),xt.darkSteel,0,0,-.17)),q=et(new ee(.058,.058,.016,14),new At({color:16773836,emissive:16767130,emissiveIntensity:2.2,roughness:.3}),0,0,-.214),Y.add(q),$.add(Y)),c.traverse(H=>{H.isMesh&&(H.castShadow=!0,H.receiveShadow=!0)}),{group:c,body:u,torso:A,head:x,leftLeg:D,rightLeg:C,leftArm:z,rightArm:$,torch:Y,torchLens:q,hasFlashlight:r,visitor:a,phase:Math.random()*6.28,bob:0}}function w_(i,t,e=0,{lookYaw:n=0,lookPitch:s=0,idle:r=!0}={}){i.phase+=e*t*4.9+(e<.05&&r?t*.4:0);const a=e>.08?Math.min(1,e/1.2):0,o=Math.sin(i.phase)*.52*a;i.leftLeg.rotation.x=o,i.rightLeg.rotation.x=-o,i.hasFlashlight?(i.leftArm.rotation.x=-o*.72,i.leftArm.rotation.z=.06,i.rightArm.rotation.x=-1.12+Math.sin(i.phase*2)*.025,i.rightArm.rotation.z=-.14):(i.leftArm.rotation.x=-o*.62,i.rightArm.rotation.x=o*.62,i.leftArm.rotation.z=.07,i.rightArm.rotation.z=-.07);const l=a*Math.abs(Math.sin(i.phase))*.028;i.body.position.y=l,i.torso.rotation.z=Math.sin(i.phase)*.028*a,i.torso.rotation.x=a*.035,i.head.rotation.y=n,i.head.rotation.x=s,i.head.position.y=1.66+(e<.05&&r?Math.sin(i.phase)*.003:0)}function Xl(i,t){i.body.position.y=Math.sin(t*.9)*.004,i.leftArm.rotation.x=.06+Math.sin(t*.5)*.025,i.rightArm.rotation.x=-.08+Math.sin(t*.45+1.2)*.025,i.leftArm.rotation.z=.1,i.rightArm.rotation.z=-.1,i.head.rotation.y=Math.sin(t*.22)*.25,i.head.rotation.x=Math.sin(t*.31)*.04}const od=(i,t,e)=>Math.max(t,Math.min(e,i)),ld=new Ss,E_=new T;function Ko(i,t){const e=i.x,n=i.y,s=i.z,r=i.w,a=2*(e*n+r*s),o=1-2*(e*e+s*s),l=2*(n*s-r*e);return Math.abs(a)*t.x+Math.abs(o)*t.y+Math.abs(l)*t.z}function cd(i,t,e){const n=t.length();n<1e-4||(ld.setFromAxisAngle(E_.copy(t).multiplyScalar(1/n),n*e),i.premultiply(ld).normalize())}class T_{constructor(){this.statics=[],this.bodies=[],this.onImpact=null,this.onNoise=null,this.time=0}addBody({id:t,mesh:e,radius:n=.2,halfExtents:s=null,kind:r="wood",mass:a=1,restitution:o=.28,friction:l=1,home:c=null,name:u="Предмет"}){e.updateMatrixWorld(!0);const h=s?new T(s.x,s.y,s.z):new T(n,n,n),d=c?.pos?c.pos.clone():e.position.clone(),f=c?.quat?c.quat.clone():e.quaternion.clone(),g={id:t,name:u,mesh:e,radius:n,halfExtents:h,kind:r,mass:a,restitution:o,friction:l,pos:d.clone(),quat:f.clone(),vel:new T,angVel:new T,homePos:d,homeQuat:f,held:!1,asleep:!0,onGround:!0,soundCooldown:0,noiseCooldown:0,wasHeld:!1,prevY:d.y};return this.bodies.push(g),g}reset(){for(const t of this.bodies)t.pos.copy(t.homePos),t.quat.copy(t.homeQuat),t.vel.set(0,0,0),t.angVel.set(0,0,0),t.held=!1,t.asleep=!0,t.onGround=!0,t.soundCooldown=0,t.noiseCooldown=0,t.wasHeld=!1,t.mesh.position.copy(t.pos),t.mesh.quaternion.copy(t.quat)}wake(t){t.asleep=!1}wakeRadius(t,e,n=1){for(const s of this.bodies){if(s.held)continue;const r=s.pos.x-t,a=s.pos.z-e;r*r+a*a<n*n&&(s.asleep=!1)}}integrateRotation(t,e){cd(t.quat,t.angVel,e)}step(t,{player:e=null,playerRadius:n=.3,playerHeight:s=1.7,playerVel:r=null,playerMoving:a=!1}={}){t=Math.min(t,.033);const o=t>.02?2:1,l=t/o;this.time+=t;for(let c=0;c<o;c++)this._substep(l,e,n,s,r,a);for(const c of this.bodies)c.held||(c.mesh.position.copy(c.pos),c.mesh.quaternion.copy(c.quat))}_emitImpact(t,e){if(e<.75)return;const n=this.time;t.soundCooldown>n||(t.soundCooldown=n+.11,this.onImpact?.(t,e,t.pos),e>1.4&&(t.noiseCooldown||0)<=n&&(t.noiseCooldown=n+.35,this.onNoise?.(t,e,t.pos)))}_pushPlayer(t,e,n,s,r){if(!e)return;const a=t.radius*.86+n,o=t.pos.x-e.x,l=t.pos.z-e.z,c=o*o+l*l;if(c>a*a)return;const u=Ko(t.quat,t.halfExtents),h=t.pos.y-u,d=t.pos.y+u;if(h>1.45||d<.04)return;const f=Math.sqrt(c)||1e-4,g=o/f,v=l/f,m=a-f;t.asleep=!1;const p=Math.min(.5,m*9+.12)*(t.mass>3?.6:1),y=(s?.x||0)+g*.9,b=(s?.z||0)+v*.9;(t.pos.x!==e.x||t.pos.z!==e.z)&&(t.pos.x+=g*m*.55,t.pos.z+=v*m*.55),(r||s&&s.x*s.x+s.z*s.z>.04)&&(t.vel.x+=(y-t.vel.x*.3)*Math.min(1,p*.4+.05),t.vel.z+=(b-t.vel.z*.3)*Math.min(1,p*.4+.05),t.angVel.x+=v*m*2.4,t.angVel.z-=g*m*2.4)}_substep(t,e,n,s,r,a){const o=this.statics,l=this.bodies;if(e)for(const c of l)c.held||this._pushPlayer(c,e,n,r,a);for(const c of l){if(c.held||c.asleep)continue;c.prevY=c.pos.y,c.vel.y-=9.81*t,c.vel.x*=1-.06*t,c.vel.z*=1-.06*t,c.pos.addScaledVector(c.vel,t),c.angVel.lengthSq()>1e-6&&cd(c.quat,c.angVel,t),c.onGround=!1;const u=Ko(c.quat,c.halfExtents);if(c.pos.y-u<0){const f=-c.vel.y;c.pos.y=u,f>1.15?c.vel.y=f*c.restitution:c.vel.y=0,c.onGround=!0,this._groundFriction(c,t,f)}for(let f=0;f<o.length;f++)this._collideAABB(c,o[f],t);c.onGround||c.angVel.multiplyScalar(1-.35*t);const h=c.vel.length(),d=c.angVel.length();c.onGround&&h<.065&&d<.14?(c.restTimer=(c.restTimer||0)+t,c.restTimer>.28&&(c.vel.set(0,0,0),c.angVel.set(0,0,0),c.asleep=!0,c.restTimer=0)):c.restTimer=0,(c.pos.y<-2||Math.abs(c.pos.x)>16||Math.abs(c.pos.z)>26)&&(c.pos.copy(c.homePos),c.quat.copy(c.homeQuat),c.vel.set(0,0,0),c.angVel.set(0,0,0),c.asleep=!0)}for(let c=0;c<l.length;c++){const u=l[c];if(!u.held)for(let h=c+1;h<l.length;h++){const d=l[h];if(d.held||u.asleep&&d.asleep)continue;const f=d.pos.x-u.pos.x,g=d.pos.y-u.pos.y,v=d.pos.z-u.pos.z,m=u.radius*.8+d.radius*.8,p=f*f+g*g+v*v;if(p>=m*m)continue;const y=Math.sqrt(p)||1e-4,b=f/y,M=g/y,D=v/y,C=m-y,A=u.mass+d.mass,P=d.mass/A,w=u.mass/A;u.pos.x-=b*C*P,u.pos.y-=M*C*P,u.pos.z-=D*C*P,d.pos.x+=b*C*w,d.pos.y+=M*C*w,d.pos.z+=D*C*w;const x=d.vel.x-u.vel.x,R=d.vel.y-u.vel.y,W=d.vel.z-u.vel.z,z=x*b+R*M+W*D;if(z<0){const Y=-(1+Math.min(u.restitution,d.restitution))*z/(1/u.mass+1/d.mass);u.vel.x-=Y/u.mass*b,u.vel.y-=Y/u.mass*M,u.vel.z-=Y/u.mass*D,d.vel.x+=Y/d.mass*b,d.vel.y+=Y/d.mass*M,d.vel.z+=Y/d.mass*D;const q=Math.abs(z);q>.9&&(this._emitImpact(u,q*.8),this._emitImpact(d,q*.8)),u.angVel.x+=D*z*.3,u.angVel.z-=b*z*.3,d.angVel.x-=D*z*.3,d.angVel.z+=b*z*.3}u.asleep=!1,d.asleep=!1}}}_groundFriction(t,e,n){if(n>1.15)this._emitImpact(t,n),t.vel.x*=1-.28*t.friction*e,t.vel.z*=1-.28*t.friction*e,t.angVel.multiplyScalar(1-1*e);else{const s=Math.exp(-6.2*t.friction*e);t.vel.x*=s,t.vel.z*=s;const r=Math.exp(-8.5*t.friction*e);t.angVel.multiplyScalar(r),Math.abs(t.vel.x)<.035&&(t.vel.x=0),Math.abs(t.vel.z)<.035&&(t.vel.z=0)}}_collideAABB(t,e,n){const s=Ko(t.quat,t.halfExtents);if(t.pos.y+s<e.minY-.001||t.pos.y-s>e.maxY+.001)return;const r=t.radius*.82;if(t.pos.x+r<e.minX||t.pos.x-r>e.maxX||t.pos.z+r<e.minZ||t.pos.z-r>e.maxZ)return;const a=t.pos.x>e.minX&&t.pos.x<e.maxX&&t.pos.z>e.minZ&&t.pos.z<e.maxZ,o=t.prevY-s;if(a&&o>=e.maxY-.09&&t.vel.y<=.3){const M=-t.vel.y;t.pos.y=e.maxY+s,M>1.15?t.vel.y=M*t.restitution:t.vel.y=0,t.onGround=!0,this._groundFriction(t,n,M);return}if(a&&t.pos.y>e.minY&&t.prevY+s<=e.minY+.1&&t.vel.y>0){t.pos.y=e.minY-s,t.vel.y=-t.vel.y*t.restitution,this._emitImpact(t,Math.abs(t.vel.y)/(t.restitution||.3));return}const l=od(t.pos.x,e.minX,e.maxX),c=od(t.pos.z,e.minZ,e.maxZ);let u=t.pos.x-l,h=t.pos.z-c,d=Math.hypot(u,h),f,g,v;if(d>1e-4){if(f=u/d,g=h/d,v=r-d,v<=0)return}else{const M=t.pos.x-e.minX,D=e.maxX-t.pos.x,C=t.pos.z-e.minZ,A=e.maxZ-t.pos.z,P=Math.min(M,D,C,A);P===M?(f=-1,g=0,v=M+r):P===D?(f=1,g=0,v=D+r):P===C?(f=0,g=-1,v=C+r):(f=0,g=1,v=A+r)}t.pos.x+=f*v,t.pos.z+=g*v;const m=t.vel.x*f+t.vel.z*g;if(m<0){const M=.25*t.restitution;t.vel.x-=(1+M)*m*f,t.vel.z-=(1+M)*m*g;const D=-m;D>1&&this._emitImpact(t,D*.85),t.angVel.x+=g*D*.25,t.angVel.z-=f*D*.25}const p=-g,y=f,b=t.vel.x*p+t.vel.z*y;t.vel.x-=b*p*Math.min(1,4*n),t.vel.z-=b*y*Math.min(1,4*n)}}const Pr=(i,t=0,e=1)=>Math.max(t,Math.min(e,i));class A_{constructor(){this.ctx=null,this.ready=!1,this.mode="off",this.listenerPos={x:0,y:0,z:0},this.masterVolume=.8,this.musicVolume=.65,this.ambientTimer=3.5,this.menuStep=0,this.padTimer=2,this.padIndex=0,this.lastHeartbeat=0,this.tension=0,this._hbToggle=!1,this.onAmbientEvent=null,this._musicTarget=0,this._drone=null}init(){if(this.ctx)return;const t=window.AudioContext||window.webkitAudioContext;if(!t)return;try{this.ctx=new t}catch{return}const e=this.ctx;this.master=e.createGain(),this.compressor=e.createDynamicsCompressor(),this.compressor.threshold.value=-16,this.compressor.knee.value=18,this.compressor.ratio.value=5,this.compressor.attack.value=.006,this.compressor.release.value=.25,this.master.connect(this.compressor),this.compressor.connect(e.destination),this.master.gain.value=this.masterVolume,this.sfxBus=e.createGain(),this.sfxBus.gain.value=.9,this.sfxBus.connect(this.master),this.musicGain=e.createGain(),this.musicGain.gain.value=1e-4,this.musicGain.connect(this.master),this.reverb=e.createConvolver(),this.reverb.buffer=this._makeImpulse(2.6,2.4),this.reverbGain=e.createGain(),this.reverbGain.gain.value=.55,this.reverb.connect(this.reverbGain),this.reverbGain.connect(this.master),this.noiseBuf=this._makeNoise(2),this._buildDrone(),this.ready=!0}async unlock(){if(this.init(),!this.ctx)return!1;if(this.ctx.state==="suspended")try{await this.ctx.resume()}catch{}return this.ctx.state==="running"}setVolumes(t,e){if(t!==void 0&&(this.masterVolume=Pr(t,0,1)),e!==void 0&&(this.musicVolume=Pr(e,0,1)),!this.ctx)return;const n=this.ctx.currentTime;this.master.gain.cancelScheduledValues(n),this.master.gain.linearRampToValueAtTime(this.masterVolume,n+.12),this._applyMusicTarget(!0)}_makeNoise(t){const e=this.ctx,n=e.createBuffer(1,Math.floor(e.sampleRate*t),e.sampleRate),s=n.getChannelData(0);for(let r=0;r<s.length;r++)s[r]=Math.random()*2-1;return n}_makeImpulse(t,e){const n=this.ctx,s=n.sampleRate,r=Math.floor(s*t),a=n.createBuffer(2,r,s);for(let o=0;o<2;o++){const l=a.getChannelData(o);let c=0;for(let u=0;u<r;u++){const h=u/r,d=Math.pow(1-h,e),f=Math.random()*2-1;c=c*.72+f*.28,l[u]=c*d*(u<s*.008?u/(s*.008):1)}}return a}_buildDrone(){const t=this.ctx,e=t.createGain();e.gain.value=.2;const n=t.createBiquadFilter();n.type="lowpass",n.frequency.value=240,n.Q.value=.8,e.connect(n),n.connect(this.musicGain),n.connect(this.reverb);const s=[{f:36.71,type:"sine",v:.5},{f:55,type:"sine",v:.32,detune:-6},{f:73.42,type:"triangle",v:.18,detune:5},{f:110,type:"sine",v:.11,detune:-9},{f:146.83,type:"sine",v:.055,detune:7}],r=[];for(const h of s){const d=t.createOscillator();d.type=h.type,d.frequency.value=h.f,d.detune.value=h.detune||0;const f=t.createGain();f.gain.value=h.v,d.connect(f),f.connect(e),d.start(),r.push(d)}const a=t.createOscillator();a.frequency.value=.055;const o=t.createGain();o.gain.value=85,a.connect(o),o.connect(n.frequency),a.start();const l=t.createBufferSource();l.buffer=this.noiseBuf,l.loop=!0;const c=t.createBiquadFilter();c.type="bandpass",c.frequency.value=420,c.Q.value=.35;const u=t.createGain();u.gain.value=.045,l.connect(c),c.connect(u),u.connect(e),l.start(),this._drone={g:e,lp:n,oscs:r}}_applyMusicTarget(t=!1){if(!this.ctx)return;const e=this.mode,n=e==="off"?0:e==="menu"?1:e==="game"?.62:e==="paused"?.3:e==="ending"?.8:e==="caught"?.25:.3;this._musicTarget=n*.75*this.musicVolume;const s=this.ctx.currentTime;this.musicGain.gain.cancelScheduledValues(s),t?this.musicGain.gain.setTargetAtTime(Math.max(1e-4,this._musicTarget),s,.25):this.musicGain.gain.linearRampToValueAtTime(Math.max(1e-4,this._musicTarget),s+1.4)}setMode(t){this.mode!==t&&(this.mode=t,this.ctx&&(this.ambientTimer=t==="menu"?2.6:8,this.padTimer=t==="menu"?1.2:3,this._applyMusicTarget()))}setTension(t){this.tension=Pr(t,0,1)}tick(t){if(!this.ctx||this.ctx.state!=="running")return;const e=this.ctx.currentTime;if(this.padTimer-=t,this.padTimer<=0){const n=this.mode==="game";this.padTimer=n?5.2+Math.random()*3.2:4.4+Math.random()*2.8,this._playPadChord()}if(this.mode==="menu"&&(this.ambientTimer-=t,this.ambientTimer<=0&&(this.ambientTimer=6.5+Math.random()*6.5,this._menuEvent())),this.mode==="game"&&this.tension>.28){const n=1.2-this.tension*.55;e-this.lastHeartbeat>n&&(this.lastHeartbeat=e,this._heartbeat(this.tension))}}_playPadChord(){const t=this.ctx;if(!t||this.mode==="off"||this.mode==="ending"||this.mode==="caught")return;const e=[146.83,174.61,220,261.63,293.66,329.63,349.23,440,523.25],n=[146.83,174.61,220,130.81,196],s=n[this.padIndex%n.length];this.padIndex++;const r=[s,s*1.5,s*2];Math.random()>.4&&r.push(e[(this.padIndex*3+1)%e.length]*2);const a=t.currentTime+.05,o=7.5,l=t.createGain();l.gain.value=.065,l.connect(this.musicGain),l.connect(this.reverb),r.forEach((c,u)=>{const h=t.createOscillator();h.type=u===0?"triangle":"sine",h.frequency.value=c*(1+(Math.random()-.5)*.004);const d=t.createGain(),f=(u===0?.24:.14)*(.8+Math.random()*.4);d.gain.setValueAtTime(1e-4,a+u*.35),d.gain.linearRampToValueAtTime(f,a+2.4+u*.35),d.gain.exponentialRampToValueAtTime(1e-4,a+o);const g=t.createBiquadFilter();g.type="lowpass",g.frequency.value=900+Math.random()*500,h.connect(g),g.connect(d),d.connect(l),h.start(a+u*.35),h.stop(a+o+.2)})}_menuEvent(){const t=Math.random();let e;t<.3?e="steps":t<.5?e="door":t<.66?e="phone":t<.8?e="knock":t<.92?e="visitor":e="buzz",this.onAmbientEvent?.(e),this.playAmbientEvent(e)}playAmbientEvent(t){if(!this.ctx)return;const e=(Math.random()-.5)*.9;if(t==="steps"){const n=.16+Math.random()*.12;this.footstepsSeries(4+Math.floor(Math.random()*3),.52+Math.random()*.12,n,e*.6,"tile"),Math.random()>.55&&this.footstepsSeries(3,.58,n*.5,-e,"tile",.75)}else t==="door"?(this.doorCreak({pan:e,volume:.32+Math.random()*.15}),this.latch(e,.16,.15)):t==="phone"?this.phoneRing(e*.7,.15,5.6):t==="knock"?this.knock(e,.28):t==="visitor"?(this.footstepsSeries(5,.55,.2,e*.5,"tile"),this.doorCreak({pan:-e,volume:.26,close:!0})):t==="buzz"&&(this.electricBuzz(e,.16,.5),this.footstepsSeries(2,.62,.08,e,"wood"))}_out(t=0,e=1,n=0){const s=this.ctx,r=s.createStereoPanner?s.createStereoPanner():null,a=s.createGain();if(a.gain.value=e,r){if(r.pan.value=Pr(t,-1,1),a.connect(r),r.connect(this.sfxBus),n>0){const o=s.createGain();o.gain.value=n,r.connect(o),o.connect(this.reverb)}}else if(a.connect(this.sfxBus),n>0){const o=s.createGain();o.gain.value=n,a.connect(o),o.connect(this.reverb)}return a}_tone({freq:t=440,endFreq:e=null,type:n="sine",dur:s=.2,gain:r=.2,pan:a=0,when:o=0,attack:l=.006,curve:c="exp",reverb:u=0,filter:h=null}){if(!this.ctx)return;const d=this.ctx,f=d.currentTime+o,g=this._out(a,1,u),v=d.createOscillator();v.type=n,v.frequency.setValueAtTime(Math.max(10,t),f),e&&(c==="exp"?v.frequency.exponentialRampToValueAtTime(Math.max(10,e),f+s):v.frequency.linearRampToValueAtTime(Math.max(10,e),f+s));const m=d.createGain();m.gain.setValueAtTime(1e-4,f),m.gain.linearRampToValueAtTime(r,f+l),c==="exp"?m.gain.exponentialRampToValueAtTime(1e-4,f+s):m.gain.linearRampToValueAtTime(1e-4,f+s);let p=v;if(h){const y=d.createBiquadFilter();y.type=h.type||"lowpass",y.frequency.value=h.freq||800,y.Q.value=h.q??.8,p.connect(y),p=y}p.connect(m),m.connect(g),v.start(f),v.stop(f+s+.05)}_noise({dur:t=.15,gain:e=.2,type:n="bandpass",freq:s=1e3,q:r=1,pan:a=0,when:o=0,attack:l=.004,curve:c="exp",reverb:u=0,rate:h=1,endFreq:d=null,offset:f=null}){if(!this.ctx)return;const g=this.ctx,v=g.currentTime+o,m=g.createBufferSource();m.buffer=this.noiseBuf,m.playbackRate.value=h,m.loop=!0;const p=g.createBiquadFilter();p.type=n,p.frequency.setValueAtTime(Math.max(20,s),v),d&&p.frequency.exponentialRampToValueAtTime(Math.max(20,d),v+t),p.Q.value=r;const y=g.createGain();y.gain.setValueAtTime(1e-4,v),y.gain.linearRampToValueAtTime(e,v+l),c==="exp"?y.gain.exponentialRampToValueAtTime(1e-4,v+t):y.gain.linearRampToValueAtTime(1e-4,v+t),m.connect(p),p.connect(y),y.connect(this._out(a,1,u)),m.start(v,f??Math.random()*1.6),m.stop(v+t+.05)}footstep(t="tile",{volume:e=1,pan:n=0,crouch:s=!1,sprint:r=!1,when:a=0}={}){if(!this.ctx)return;const o=e*(s?.28:r?1.18:.72),l=.92+Math.random()*.16;t==="wood"?(this._noise({dur:.13,gain:.28*o,type:"bandpass",freq:640*l,q:1.8,pan:n,when:a}),this._tone({freq:82*l,endFreq:46,dur:.12,gain:.28*o,pan:n,when:a}),Math.random()>.7&&this._tone({freq:240*l,endFreq:150,dur:.11,gain:.045*o,type:"sawtooth",pan:n,when:a,filter:{type:"bandpass",freq:420,q:3}})):t==="concrete"?(this._noise({dur:.12,gain:.24*o,type:"lowpass",freq:520*l,q:.7,pan:n,when:a}),this._tone({freq:64*l,endFreq:40,dur:.1,gain:.24*o,pan:n,when:a})):(this._noise({dur:.085,gain:.22*o,type:"bandpass",freq:1350*l,q:1.15,pan:n,when:a}),this._noise({dur:.06,gain:.12*o,type:"highpass",freq:2400*l,q:.8,pan:n,when:a+.012}),this._tone({freq:106*l,endFreq:58,dur:.075,gain:.25*o,pan:n,when:a}))}footstepsSeries(t=4,e=.55,n=.2,s=0,r="tile",a=0){for(let o=0;o<t;o++)this.footstep(r,{volume:n,pan:s+(Math.random()-.5)*.1,when:a+o*e*(.94+Math.random()*.12)})}doorCreak({pan:t=0,volume:e=.55,close:n=!1}={}){if(!this.ctx)return;const s=this.ctx,r=s.currentTime,a=.65+Math.random()*.35,o=this._out(t,1,.35),l=s.createOscillator();l.type="sawtooth";const c=n?210:160;l.frequency.setValueAtTime(c+Math.random()*30,r),l.frequency.linearRampToValueAtTime(c+70+Math.random()*30,r+a*.35),l.frequency.linearRampToValueAtTime(c+20,r+a*.7),l.frequency.linearRampToValueAtTime(c+95,r+a);const u=s.createOscillator();u.frequency.value=14+Math.random()*9;const h=s.createGain();h.gain.value=26,u.connect(h),h.connect(l.frequency);const d=s.createBiquadFilter();d.type="bandpass",d.frequency.value=620,d.Q.value=5.5;const f=s.createGain();f.gain.setValueAtTime(1e-4,r),f.gain.linearRampToValueAtTime(.12*e,r+.08),f.gain.setValueAtTime(.1*e,r+a*.55),f.gain.linearRampToValueAtTime(.14*e,r+a*.75),f.gain.exponentialRampToValueAtTime(1e-4,r+a+.12),l.connect(d),d.connect(f),f.connect(o),l.start(r),u.start(r),l.stop(r+a+.2),u.stop(r+a+.2),this._noise({dur:.16,gain:.06*e,type:"highpass",freq:2200,q:.6,pan:t,when:.02})}latch(t=0,e=.3,n=0){this._noise({dur:.035,gain:.32*e,type:"bandpass",freq:2300,q:2.2,pan:t,when:n,attack:.002}),this._tone({freq:180,endFreq:90,dur:.07,gain:.2*e,pan:t,when:n,type:"triangle"})}doorClose(t=0,e=.6){this.latch(t,e*.5),this._tone({freq:88,endFreq:44,dur:.22,gain:.5*e,pan:t,when:.02,type:"sine"}),this._noise({dur:.16,gain:.22*e,type:"lowpass",freq:420,q:.7,pan:t,when:.02})}knock(t=0,e=.5){for(let n=0;n<3;n++)this._tone({freq:120,endFreq:62,dur:.12,gain:.45*e,pan:t,when:n*.23,type:"sine"}),this._noise({dur:.08,gain:.24*e,type:"bandpass",freq:380,q:1.2,pan:t,when:n*.23})}phoneRing(t=0,e=.3,n=2.2){if(!this.ctx)return;const s=this.ctx,r=s.currentTime+.02,a=this._out(t,1,.28),o=.42;this._phoneTimer&&(clearTimeout(this._phoneTimer),this._phoneTimer=null);let l=r,c=0;for(;c<n;){for(const u of[440,480])for(let h=0;h<2;h++){const d=l+h*.2,f=s.createOscillator();f.type="sine",f.frequency.value=u;const g=s.createGain();g.gain.setValueAtTime(1e-4,d),g.gain.linearRampToValueAtTime(.1*e,d+.012),g.gain.setValueAtTime(.1*e,d+.16),g.gain.linearRampToValueAtTime(1e-4,d+.19),f.connect(g),g.connect(a),f.start(d),f.stop(d+.21)}l+=o,c+=o}}electricBuzz(t=0,e=.3,n=.3){this._noise({dur:n,gain:.22*e,type:"highpass",freq:1900,q:.8,pan:t,attack:.005,reverb:.14}),this._tone({freq:100,dur:n*.9,gain:.08*e,type:"sawtooth",pan:t,filter:{type:"bandpass",freq:900,q:2}})}spark(t=0,e=.7){this._noise({dur:.12,gain:.4*e,type:"highpass",freq:1800,q:.7,pan:t,attack:.001,reverb:.2}),this._tone({freq:120,endFreq:48,dur:.22,gain:.4*e,pan:t,type:"triangle"}),this.electricBuzz(t,e*.6,.25)}uiClick(){this._tone({freq:420,endFreq:240,dur:.06,gain:.11,type:"triangle"})}uiHover(){this._tone({freq:740,dur:.03,gain:.035,type:"sine"})}uiOpen(){this._noise({dur:.16,gain:.09,type:"bandpass",freq:900,q:1,endFreq:1500})}uiClose(){this._noise({dur:.14,gain:.08,type:"bandpass",freq:1200,q:1,endFreq:600})}pickup(){this._noise({dur:.14,gain:.16,type:"bandpass",freq:1500,endFreq:2600,q:.9,attack:.02}),this._tone({freq:320,endFreq:520,dur:.08,gain:.06,type:"sine"})}paper(){this._noise({dur:.22,gain:.16,type:"highpass",freq:1600,q:.6,attack:.03}),this._noise({dur:.12,gain:.1,type:"bandpass",freq:3200,q:.8,when:.13,attack:.02})}stamp(){this._tone({freq:96,endFreq:54,dur:.14,gain:.42,type:"triangle"}),this._noise({dur:.08,gain:.22,type:"lowpass",freq:700,q:.8})}click(){this._noise({dur:.025,gain:.28,type:"bandpass",freq:2800,q:2.5,attack:.001}),this._tone({freq:620,endFreq:380,dur:.04,gain:.12,type:"square"})}error(){this._tone({freq:160,dur:.11,gain:.16,type:"square",filter:{type:"lowpass",freq:700}}),this._tone({freq:130,dur:.16,gain:.16,type:"square",when:.12,filter:{type:"lowpass",freq:650}})}success(){[293.66,369.99,440,587.33].forEach((e,n)=>{this._tone({freq:e,dur:.6,gain:.075,type:"sine",when:n*.09,attack:.03,reverb:.5}),this._tone({freq:e*2,dur:.4,gain:.025,type:"triangle",when:n*.09,attack:.02,reverb:.5})})}keypadBeep(t=!0){this._tone({freq:t?720:310,dur:.07,gain:.12,type:"square",filter:{type:"lowpass",freq:2200}})}keypadCodeOk(){[523.25,659.25,783.99].forEach((t,e)=>this._tone({freq:t,dur:.18,gain:.1,type:"triangle",when:e*.08})),this.latch(0,.3,.28)}lockOpen(t=0){this._tone({freq:150,endFreq:70,dur:.16,gain:.35,type:"triangle",pan:t}),this._noise({dur:.08,gain:.25,type:"bandpass",freq:1200,q:1.4,pan:t})}impact(t="wood",e=1,n=0,s=1){if(!this.ctx)return;const r=Pr(e,.15,1.6)*s;if(t==="metal"){const a=360+Math.random()*120;[1,1.82,2.76,3.9,5.1].forEach((o,l)=>{this._tone({freq:a*o,dur:.34-l*.045,gain:.12/(1+l*.55)*r,type:"sine",pan:n,attack:.002,reverb:.25})}),this._noise({dur:.06,gain:.16*r,type:"highpass",freq:2400,q:.8,pan:n,attack:.001})}else t==="glass"?([1480,2160,3090].forEach((a,o)=>this._tone({freq:a*(.94+Math.random()*.12),dur:.34-o*.07,gain:.09*r,type:"sine",pan:n,attack:.001,reverb:.3})),this._noise({dur:.08,gain:.12*r,type:"highpass",freq:3200,q:.9,pan:n})):t==="ceramic"?(this._tone({freq:840+Math.random()*120,dur:.15,gain:.16*r,type:"sine",pan:n,attack:.001}),this._noise({dur:.07,gain:.16*r,type:"bandpass",freq:2100,q:1.5,pan:n})):t==="plastic"||t==="cardboard"?(this._noise({dur:.09,gain:.17*r,type:"bandpass",freq:t==="plastic"?1150:520,q:1.1,pan:n}),this._tone({freq:t==="plastic"?250:150,endFreq:120,dur:.08,gain:.16*r,type:"triangle",pan:n})):t==="paper"?this._noise({dur:.12,gain:.1*r,type:"highpass",freq:1800,q:.6,pan:n,attack:.01}):(this._tone({freq:104+Math.random()*25,endFreq:62,dur:.14,gain:.34*r,type:"sine",pan:n}),this._noise({dur:.09,gain:.19*r,type:"bandpass",freq:460,q:1,pan:n}))}detectStinger(){this.ctx&&(this.ctx.currentTime,this._tone({freq:58,endFreq:34,dur:1.4,gain:.5,type:"sine"}),this._tone({freq:466,endFreq:494,dur:1.3,gain:.12,type:"sawtooth",attack:.08,filter:{type:"lowpass",freq:1100}}),this._tone({freq:493.9,endFreq:523,dur:1.3,gain:.1,type:"sawtooth",attack:.08,filter:{type:"lowpass",freq:1100}}),this._noise({dur:.5,gain:.16,type:"lowpass",freq:300,q:.8,when:.02}))}voiceBlip(t=1,e=0,n=.25){if(!this.ctx)return;const s=95+t*22,r=this.ctx,a=r.currentTime,o=r.createOscillator();o.type="sawtooth",o.frequency.setValueAtTime(s,a),o.frequency.linearRampToValueAtTime(s*.82,a+.22);const l=r.createBiquadFilter();l.type="bandpass",l.frequency.value=480,l.Q.value=2.2;const c=r.createGain();c.gain.setValueAtTime(1e-4,a),c.gain.linearRampToValueAtTime(.08*n,a+.03),c.gain.exponentialRampToValueAtTime(1e-4,a+.24),o.connect(l),l.connect(c),c.connect(this._out(e,1,.15)),o.start(a),o.stop(a+.26),this._noise({dur:.18,gain:.035*n,type:"bandpass",freq:760,q:2.4,pan:e,attack:.03})}heartbeat(t=1){this._heartbeat(t)}_heartbeat(t){if(!this.ctx)return;const e=.25+t*.5;this.ctx.currentTime,this._tone({freq:62,endFreq:38,dur:.13,gain:.32*e,type:"sine",when:0}),this._tone({freq:54,endFreq:34,dur:.15,gain:.24*e,type:"sine",when:.16})}alarm(t=5){if(!this.ctx)return;const e=this.ctx,n=e.currentTime+.05,s=this._out(0,1,.35),r=e.createOscillator();r.type="sawtooth",r.frequency.setValueAtTime(620,n);const a=e.createGain();a.gain.setValueAtTime(1e-4,n),a.gain.linearRampToValueAtTime(.16,n+.05);const o=Math.floor(t/.42);for(let c=0;c<o;c++){const u=c%2===0;r.frequency.setValueAtTime(u?680:520,n+c*.42),r.frequency.linearRampToValueAtTime(u?520:680,n+(c+1)*.42)}const l=e.createBiquadFilter();l.type="bandpass",l.frequency.value=900,l.Q.value=1.2,r.connect(l),l.connect(a),a.connect(s),r.start(n),a.gain.setValueAtTime(.16,n+t-.3),a.gain.linearRampToValueAtTime(1e-4,n+t),r.stop(n+t+.1)}endingChord(t="good"){if(!this.ctx)return;this.ctx.currentTime+.2,(t==="caught"?[55,58.27,110,116.54]:t==="truth"?[146.83,220,293.66,369.99,440]:[130.81,196,261.63,329.63]).forEach((n,s)=>{this._tone({freq:n,dur:6.5,gain:.07,type:"sine",when:.2+s*.1,attack:1.6,reverb:.6}),this._tone({freq:n*2.004,dur:5.5,gain:.03,type:"triangle",when:.2+s*.12,attack:1.3,reverb:.6})})}tickSound(t=0){this._tone({freq:1300,dur:.025,gain:.06,type:"triangle",pan:t})}endingSfx(t){this.endingChord(t)}footstepSilentNoise(){}}function Ge(i=1){let t=i>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Oe(i,t,e){const n=document.createElement("canvas");n.width=i,n.height=t;const s=n.getContext("2d");return e(s,i,t),n}function fe(i,{srgb:t=!0,repeat:e=!0,anisotropy:n=8}={}){const s=new ch(i);return t&&(s.colorSpace=Qe),e&&(s.wrapS=Or,s.wrapT=Or),s.anisotropy=n,s.needsUpdate=!0,s}function Qn(i,t,e,n,s,r=80){for(const a of[-t,0,t])for(const o of[-t,0,t]){const l=e+a,c=n+o;l<-r||l>t+r||c<-r||c>t+r||(i.save(),i.translate(l,c),s(i),i.restore())}}function yn(i,t,e,n=12,s=1){const r=i.getImageData(0,0,t,t),a=r.data;for(let o=0;o<a.length;o+=4){const l=(e()-.5)*n*2;a[o]=Math.max(0,Math.min(255,a[o]+l)),a[o+1]=Math.max(0,Math.min(255,a[o+1]+l)),a[o+2]=Math.max(0,Math.min(255,a[o+2]+l)),s!==1&&(a[o+3]=Math.round(a[o+3]*s))}i.putImageData(r,0,0)}function vh(i,t,e,n,s,r=1.2,a="rgba(20,16,12,0.55)"){i.strokeStyle=a,i.lineWidth=r,i.beginPath(),i.moveTo(e,n);let o=e,l=n;const c=Math.max(4,Math.floor(s/12));for(let u=0;u<c;u++)o+=(t()-.5)*22,l+=s/c,i.lineTo(o,l),t()>.66&&(i.moveTo(o,l),i.lineTo(o+(t()-.5)*26,l+t()*16),i.moveTo(o,l));i.stroke()}function C_(){const t=Ge(101);return Oe(512,512,e=>{e.fillStyle="#817b6c",e.fillRect(0,0,512,512),yn(e,512,t,11);for(let s=0;s<14;s++){const r=t()*512,a=t()*512,o=30+t()*95,l=t()>.35;Qn(e,512,r,a,c=>{const u=c.createRadialGradient(0,0,0,0,0,o);u.addColorStop(0,l?"rgba(45,39,28,0.24)":"rgba(170,150,106,0.16)"),u.addColorStop(1,"rgba(0,0,0,0)"),c.fillStyle=u,c.beginPath(),c.arc(0,0,o,0,Math.PI*2),c.fill()},100)}for(let s=0;s<18;s++){const r=t()*512,a=40+t()*150;Qn(e,512,r,(t()-.5)*160,o=>{const l=o.createLinearGradient(0,0,0,a);l.addColorStop(0,"rgba(40,33,22,0.3)"),l.addColorStop(1,"rgba(40,33,22,0)"),o.fillStyle=l,o.fillRect(-1.5-t()*3,0,3+t()*5,a)},180)}for(let s=0;s<10;s++){const r=t()*512,a=t()*512;Qn(e,512,r,a,o=>vh(o,t,0,0,40+t()*80,.9+t()*.8),60)}for(let s=0;s<34;s++){const r=t()*512,a=t()*512;Qn(e,512,r,a,o=>{o.fillStyle=t()>.5?"rgba(35,30,23,0.4)":"rgba(172,162,140,0.25)",o.beginPath(),o.ellipse(0,0,2+t()*7,1+t()*3,t()*3,0,Math.PI*2),o.fill()},20)}const n=e.createLinearGradient(0,512*.72,0,512);n.addColorStop(0,"rgba(20,17,12,0)"),n.addColorStop(1,"rgba(20,17,12,0.32)"),e.fillStyle=n,e.fillRect(0,512*.72,512,512*.28)})}function R_(){const t=Ge(202);return Oe(512,512,e=>{e.fillStyle="#274035",e.fillRect(0,0,512,512),yn(e,512,t,7);const n=4,s=512/n;for(let a=0;a<n;a++){const o=a*s;e.fillStyle="rgba(255,255,255,0.035)",e.fillRect(o+2,0,5,512),e.fillStyle="rgba(8,10,9,0.55)",e.fillRect(o,0,3,512);const l=e.createLinearGradient(o,0,o+s,0);l.addColorStop(0,"rgba(0,0,0,0.16)"),l.addColorStop(.5,"rgba(255,255,255,0.04)"),l.addColorStop(1,"rgba(0,0,0,0.2)"),e.fillStyle=l,e.fillRect(o+3,0,s-3,512)}for(let a=0;a<16;a++){const o=t()*512,l=120+t()*370,c=6+t()*26,u=12+t()*58;Qn(e,512,o,l,h=>{h.fillStyle="rgba(107,95,75,0.55)",h.beginPath(),h.ellipse(0,0,c,u,(t()-.5)*.5,0,Math.PI*2),h.fill(),h.fillStyle="rgba(20,22,18,0.36)",h.beginPath(),h.ellipse(c*.2,u*.3,c*.72,u*.72,0,0,Math.PI*2),h.fill()},70)}for(let a=0;a<42;a++){const o=t()*512,l=180+t()*330,c=8+t()*46;Qn(e,512,o,l,u=>{u.strokeStyle=t()>.45?"rgba(190,175,140,0.23)":"rgba(10,14,11,0.38)",u.lineWidth=.8+t()*1.4,u.beginPath(),u.moveTo(0,0),u.lineTo((t()-.5)*14,c),u.stroke()},60)}const r=e.createLinearGradient(0,512*.72,0,512);r.addColorStop(0,"rgba(10,10,8,0)"),r.addColorStop(1,"rgba(10,10,8,0.5)"),e.fillStyle=r,e.fillRect(0,512*.72,512,512*.28)})}function P_(){const t=Ge(303);return Oe(512,512,e=>{const s=["#4e3d2c","#564431","#48382a","#51402f"];for(let r=0;r<2;r++)for(let a=0;a<2;a++)e.fillStyle=s[r*2+a],e.fillRect(r*256,a*256,256,256);for(let r=0;r<2600;r++){const a=t()*512,o=t()*512,l=t()>.52;e.fillStyle=l?`rgba(190,160,110,${.08+t()*.17})`:`rgba(20,15,10,${.1+t()*.2})`,e.beginPath(),e.ellipse(a,o,.8+t()*3.2,.5+t()*1.8,t()*3,0,Math.PI*2),e.fill()}e.strokeStyle="rgba(12,10,8,0.6)",e.lineWidth=3;for(const r of[0,256,512])e.beginPath(),e.moveTo(r,0),e.lineTo(r,512),e.stroke(),e.beginPath(),e.moveTo(0,r),e.lineTo(512,r),e.stroke();e.strokeStyle="rgba(190,170,130,0.09)",e.lineWidth=1;for(const r of[3,259])e.beginPath(),e.moveTo(r,0),e.lineTo(r,512),e.stroke(),e.beginPath(),e.moveTo(0,r),e.lineTo(512,r),e.stroke();for(let r=0;r<38;r++){const a=t()*512,o=t()*512,l=16+t()*80;e.strokeStyle=`rgba(210,186,140,${.05+t()*.1})`,e.lineWidth=.7+t(),e.beginPath(),e.moveTo(a,o),e.quadraticCurveTo(a+l*.5,o+(t()-.5)*16,a+l,o+(t()-.5)*20),e.stroke()}for(let r=0;r<12;r++){const a=t()*512,o=t()*512,l=20+t()*60,c=e.createRadialGradient(a,o,0,a,o,l);c.addColorStop(0,"rgba(10,8,6,0.26)"),c.addColorStop(1,"rgba(10,8,6,0)"),e.fillStyle=c,e.fillRect(a-l,o-l,l*2,l*2)}yn(e,512,t,6)})}function L_(){const t=Ge(404);return Oe(512,512,e=>{e.fillStyle="#4b3222",e.fillRect(0,0,512,512);const n=6,s=512/n;for(let r=0;r<n;r++){const a=r*s,o=.86+t()*.28;e.fillStyle=`rgb(${Math.round(79*o)},${Math.round(52*o)},${Math.round(34*o)})`,e.fillRect(0,a,512,s);const l=t()*512;for(const c of[l,l+512/2])e.fillStyle="rgba(15,10,7,0.58)",e.fillRect(c%512,a,2,s);for(let c=0;c<26;c++){const u=a+t()*s,h=t()*512,d=35+t()*180;e.strokeStyle=t()>.5?"rgba(25,15,8,0.26)":"rgba(160,112,72,0.15)",e.lineWidth=.6+t()*1.6,e.beginPath(),e.moveTo(h,u),e.bezierCurveTo(h+d*.3,u+(t()-.5)*5,h+d*.7,u+(t()-.5)*5,h+d,u+(t()-.5)*3),e.stroke()}e.fillStyle="rgba(8,6,5,0.68)",e.fillRect(0,a,512,2.5),e.fillStyle="rgba(200,160,110,0.07)",e.fillRect(0,a+2.5,512,1.5)}for(let r=0;r<9;r++){const a=t()*512,o=t()*512,l=30+t()*80,c=e.createRadialGradient(a,o,0,a,o,l);c.addColorStop(0,"rgba(15,10,6,0.22)"),c.addColorStop(1,"rgba(15,10,6,0)"),e.fillStyle=c,e.fillRect(a-l,o-l,l*2,l*2)}yn(e,512,t,7)})}function D_(){const t=Ge(505);return Oe(512,512,e=>{e.fillStyle="#5c5d58",e.fillRect(0,0,512,512),yn(e,512,t,14);for(let n=0;n<24;n++){const s=t()*512,r=t()*512,a=24+t()*85;Qn(e,512,s,r,o=>{const l=o.createRadialGradient(0,0,0,0,0,a);l.addColorStop(0,t()>.5?"rgba(20,20,18,0.3)":"rgba(145,140,125,0.16)"),l.addColorStop(1,"rgba(0,0,0,0)"),o.fillStyle=l,o.beginPath(),o.arc(0,0,a,0,Math.PI*2),o.fill()},90)}for(let n=0;n<8;n++){const s=t()*512,r=t()*512;Qn(e,512,s,r,a=>vh(a,t,0,0,50+t()*90,1+t(),"rgba(15,15,13,0.5)"),70)}for(let n=0;n<5;n++){const s=t()*512,r=t()*512,a=22+t()*42,o=e.createRadialGradient(s,r,0,s,r,a);o.addColorStop(0,"rgba(8,8,7,0.45)"),o.addColorStop(.7,"rgba(8,8,7,0.16)"),o.addColorStop(1,"rgba(8,8,7,0)"),e.fillStyle=o,e.fillRect(s-a,r-a,a*2,a*2)}})}function I_(){const t=Ge(606);return Oe(512,512,e=>{e.fillStyle="#8d897c",e.fillRect(0,0,512,512),yn(e,512,t,9),e.strokeStyle="rgba(25,22,18,0.5)",e.lineWidth=4;for(const n of[2,512/2,510])e.beginPath(),e.moveTo(n,0),e.lineTo(n,512),e.stroke(),e.beginPath(),e.moveTo(0,n),e.lineTo(512,n),e.stroke();for(let n=0;n<6;n++){const s=t()*512,r=t()*512,a=28+t()*70;Qn(e,512,s,r,o=>{const l=o.createRadialGradient(0,0,4,0,0,a);l.addColorStop(0,"rgba(84,62,34,0.38)"),l.addColorStop(.72,"rgba(84,62,34,0.22)"),l.addColorStop(1,"rgba(84,62,34,0)"),o.fillStyle=l,o.beginPath(),o.arc(0,0,a,0,Math.PI*2),o.fill(),o.strokeStyle="rgba(50,36,20,0.3)",o.lineWidth=1.5,o.beginPath(),o.arc(0,0,a*.72,0,Math.PI*2),o.stroke()},80)}for(let n=0;n<14;n++){const s=t()*512,r=t()*512;e.fillStyle="rgba(30,26,21,0.28)",e.beginPath(),e.arc(s,r,1.5+t()*4,0,Math.PI*2),e.fill()}})}function Jo(i=[75,47,30],t=707){const n=Ge(t);return Oe(256,256,s=>{s.fillStyle=`rgb(${i[0]},${i[1]},${i[2]})`,s.fillRect(0,0,256,256);for(let r=0;r<120;r++){const a=n()*256,o=.5+n()*2;s.strokeStyle=n()>.45?"rgba(20,10,5,0.3)":"rgba(170,120,75,0.13)",s.lineWidth=o,s.beginPath(),s.moveTo(a,0),s.bezierCurveTo(a+(n()-.5)*16,256*.33,a+(n()-.5)*16,256*.66,a+(n()-.5)*8,256),s.stroke()}for(let r=0;r<4;r++){const a=n()*256,o=n()*256;s.strokeStyle="rgba(20,12,7,0.35)",s.lineWidth=1.5;for(let l=1;l<4;l++)s.beginPath(),s.ellipse(a,o,4+l*3,2+l*2.2,.4,0,Math.PI*2),s.stroke()}yn(s,256,n,8)})}function Pa(i="#454d48",t=!1,e=808){const s=Ge(e);return Oe(256,256,r=>{r.fillStyle=i,r.fillRect(0,0,256,256),yn(r,256,s,8);for(let o=0;o<22;o++){const l=s()*256,c=s()*256,u=15+s()*100;r.strokeStyle=s()>.5?"rgba(210,210,200,0.1)":"rgba(10,12,10,0.28)",r.lineWidth=.5+s(),r.beginPath(),r.moveTo(l,c),r.lineTo(l+(s()-.5)*20,c+u),r.stroke()}if(t){for(let o=0;o<20;o++){const l=s()*256,c=s()*256,u=10+s()*36;Qn(r,256,l,c,h=>{const d=h.createRadialGradient(0,0,1,0,0,u);d.addColorStop(0,"rgba(122,62,28,0.72)"),d.addColorStop(.5,"rgba(96,49,25,0.4)"),d.addColorStop(1,"rgba(96,49,25,0)"),h.fillStyle=d,h.beginPath(),h.arc(0,0,u,0,Math.PI*2),h.fill()},40)}yn(r,256,s,11)}const a=r.createLinearGradient(0,0,0,256);a.addColorStop(0,"rgba(0,0,0,0.25)"),a.addColorStop(.12,"rgba(0,0,0,0)"),a.addColorStop(.88,"rgba(0,0,0,0)"),a.addColorStop(1,"rgba(0,0,0,0.3)"),r.fillStyle=a,r.fillRect(0,0,256,256)})}function La(i="#3c4b3c",t=909){const n=Ge(t);return Oe(128,128,s=>{s.fillStyle=i,s.fillRect(0,0,128,128);for(let r=0;r<128;r+=3)s.fillStyle="rgba(255,255,255,0.045)",s.fillRect(0,r,128,1),s.fillStyle="rgba(0,0,0,0.12)",s.fillRect(0,r+1,128,1);for(let r=0;r<128;r+=3)s.fillStyle="rgba(0,0,0,0.06)",s.fillRect(r,0,1,128);yn(s,128,n,10);for(let r=0;r<6;r++){const a=n()*128,o=n()*128,l=10+n()*22,c=s.createRadialGradient(a,o,0,a,o,l);c.addColorStop(0,"rgba(0,0,0,0.2)"),c.addColorStop(1,"rgba(0,0,0,0)"),s.fillStyle=c,s.fillRect(a-l,o-l,l*2,l*2)}})}function U_(){const t=Ge(1001);return Oe(256,256,e=>{e.fillStyle="#8a6a45",e.fillRect(0,0,256,256),yn(e,256,t,9);for(let n=0;n<256;n+=7)e.fillStyle="rgba(40,26,14,0.12)",e.fillRect(0,n,256,1);e.fillStyle="rgba(40,28,18,0.35)",e.fillRect(0,256*.42,256,3),e.fillStyle="rgba(200,180,140,0.3)",e.fillRect(256*.44,0,256*.12,256);for(let n=0;n<8;n++){const s=t()*256,r=t()*256,a=8+t()*30,o=e.createRadialGradient(s,r,0,s,r,a);o.addColorStop(0,"rgba(35,25,15,0.25)"),o.addColorStop(1,"rgba(35,25,15,0)"),e.fillStyle=o,e.fillRect(s-a,r-a,a*2,a*2)}})}function N_(){const t=Ge(1111);return Oe(512,512,e=>{for(let r=0;r<4;r++)for(let a=0;a<4;a++)e.fillStyle=(r+a)%2===0?"#8c8a78":"#3d4c40",e.fillRect(r*128,a*128,128,128),e.fillStyle=(r+a)%2===0?"rgba(255,255,255,0.07)":"rgba(0,0,0,0.08)",e.fillRect(r*128+4,a*128+4,120,120);e.strokeStyle="rgba(14,15,13,0.65)",e.lineWidth=4;for(let r=0;r<=4;r++)e.beginPath(),e.moveTo(r*128,0),e.lineTo(r*128,512),e.stroke(),e.beginPath(),e.moveTo(0,r*128),e.lineTo(512,r*128),e.stroke();for(let r=0;r<26;r++){const a=t()*512,o=t()*512,l=16+t()*60,c=e.createRadialGradient(a,o,0,a,o,l);c.addColorStop(0,"rgba(15,12,8,0.34)"),c.addColorStop(1,"rgba(15,12,8,0)"),e.fillStyle=c,e.fillRect(a-l,o-l,l*2,l*2)}yn(e,512,t,8)})}function F_(){const e=Ge(1212);return Oe(512,384,n=>{n.fillStyle="#5a2620",n.fillRect(0,0,512,384),yn(n,512,e,8),n.strokeStyle="#a07b45",n.lineWidth=10,n.strokeRect(16,16,480,352),n.strokeStyle="#2c1a14",n.lineWidth=5,n.strokeRect(30,30,452,324),n.strokeStyle="rgba(196,158,92,0.55)",n.lineWidth=3;for(let r=0;r<6;r++){const a=92+r*66,o=384/2;n.beginPath(),n.moveTo(a,o-52),n.lineTo(a+28,o),n.lineTo(a,o+52),n.lineTo(a-28,o),n.closePath(),n.stroke(),n.beginPath(),n.arc(a,o,10,0,Math.PI*2),n.stroke()}for(let r=0;r<1500;r++)n.fillStyle=`rgba(0,0,0,${e()*.12})`,n.fillRect(e()*512,e()*384,1,1);const s=n.createRadialGradient(512/2,384/2,40,512/2,384/2,512*.65);s.addColorStop(0,"rgba(255,235,200,0.05)"),s.addColorStop(1,"rgba(0,0,0,0.36)"),n.fillStyle=s,n.fillRect(0,0,512,384)})}function jo(i=1301){const n=Ge(i);return Oe(512,512,s=>{const r=s.createLinearGradient(0,0,0,512);r.addColorStop(0,"#0b1420"),r.addColorStop(.55,"#16283a"),r.addColorStop(.78,"#2d3e4e"),r.addColorStop(1,"#101820"),s.fillStyle=r,s.fillRect(0,0,512,512);const a=s.createRadialGradient(370,95,2,370,95,130);a.addColorStop(0,"rgba(196,216,235,0.75)"),a.addColorStop(.18,"rgba(150,180,210,0.3)"),a.addColorStop(1,"rgba(80,110,150,0)"),s.fillStyle=a,s.fillRect(200,0,312,280);for(let l=0;l<3;l++){const c=300+l*52,u=["#111b26","#0d151e","#090e14"][l];let h=-20;for(;h<532;){const d=46+n()*82,f=60+n()*(110-l*26);s.fillStyle=u,s.fillRect(h,c-f,d,f+80),n()>.6&&s.fillRect(h+d*.3,c-f-16,2,16);const g=Math.floor(d/17),v=Math.floor(f/20);for(let m=0;m<v;m++)for(let p=0;p<g;p++)n()>.64&&(s.fillStyle=n()>.7?"rgba(240,206,128,0.9)":"rgba(170,196,214,0.55)",s.fillRect(h+7+p*17,c-f+10+m*20,6,8));h+=d+4+n()*12}}s.strokeStyle="rgba(4,7,10,0.95)";for(let l=0;l<3;l++){const c=[70,440,250][l],u=[380,330,420][l],h=(d,f,g,v,m)=>{if(m<=0||v<4)return;const p=d+Math.cos(g)*v,y=f+Math.sin(g)*v;s.lineWidth=m*.9+1,s.beginPath(),s.moveTo(d,f),s.lineTo(p,y),s.stroke(),h(p,y,g+.35+n()*.3,v*.68,m-1),h(p,y,g-.3-n()*.4,v*.6,m-1)};h(c,u,-Math.PI/2+(n()-.5)*.5,70+n()*30,5)}for(let l=0;l<90;l++){const c=n()*512,u=n()*512,h=8+n()*44;s.strokeStyle=`rgba(190,215,235,${.05+n()*.14})`,s.lineWidth=.7+n()*1.2,s.beginPath(),s.moveTo(c,u),s.lineTo(c+(n()-.5)*4,u+h),s.stroke()}for(let l=0;l<140;l++){const c=n()*512,u=n()*512,h=.7+n()*2.4;s.fillStyle=`rgba(205,226,244,${.08+n()*.22})`,s.beginPath(),s.arc(c,u,h,0,Math.PI*2),s.fill()}const o=s.createLinearGradient(0,0,512,512);o.addColorStop(0,"rgba(255,255,255,0.06)"),o.addColorStop(.3,"rgba(255,255,255,0)"),o.addColorStop(.7,"rgba(255,255,255,0.03)"),o.addColorStop(1,"rgba(255,255,255,0)"),s.fillStyle=o,s.fillRect(0,0,512,512)})}function k_(){const e=Ge(1401);return Oe(1024,512,n=>{const s=n.createLinearGradient(0,0,0,512);s.addColorStop(0,"#08111b"),s.addColorStop(.55,"#1b2d3c"),s.addColorStop(.8,"#3e4b52"),s.addColorStop(1,"#0f1418"),n.fillStyle=s,n.fillRect(0,0,1024,512);let r=-30;for(;r<1054;){const u=80+e()*130,h=130+e()*190;n.fillStyle="#0b131b",n.fillRect(r,394-h,u,h+50);for(let d=0;d<Math.floor(h/28);d++)for(let f=0;f<Math.floor(u/24);f++)e()>.72&&(n.fillStyle=e()>.6?"rgba(236,200,126,0.85)":"rgba(150,186,214,0.5)",n.fillRect(r+10+f*24,394-h+12+d*28,9,12));r+=u+8+e()*26}const a=n.createLinearGradient(0,372,0,512);a.addColorStop(0,"#1b2024"),a.addColorStop(1,"#090c0f"),n.fillStyle=a,n.fillRect(0,372,1024,140),n.fillStyle="rgba(190,190,170,0.18)",n.fillRect(0,370,1024,4);for(let u=0;u<8;u++)n.fillStyle="rgba(220,210,180,0.24)",n.fillRect(40+u*140,450,72,7);n.fillStyle="#05090c",n.fillRect(760,84,9,322),n.fillRect(760,84,92,8),n.fillStyle="#ffe8b0",n.beginPath(),n.ellipse(852,96,16,8,0,0,Math.PI*2),n.fill();const o=n.createRadialGradient(852,100,2,852,100,190);o.addColorStop(0,"rgba(255,224,160,0.72)"),o.addColorStop(.2,"rgba(255,212,140,0.3)"),o.addColorStop(1,"rgba(255,200,120,0)"),n.fillStyle=o,n.fillRect(640,0,400,330);const l=n.createRadialGradient(852,444,10,852,444,240);l.addColorStop(0,"rgba(255,220,150,0.28)"),l.addColorStop(1,"rgba(255,220,150,0)"),n.fillStyle=l,n.fillRect(560,332,460,180);for(let u=0;u<250;u++){const h=e()*1024,d=e()*512,f=10+e()*26;n.strokeStyle=`rgba(200,220,235,${.04+e()*.09})`,n.lineWidth=.8,n.beginPath(),n.moveTo(h,d),n.lineTo(h-3,d+f),n.stroke()}const c=n.createRadialGradient(1024/2,512/2,100,1024/2,512/2,1024*.62);c.addColorStop(0,"rgba(0,0,0,0)"),c.addColorStop(1,"rgba(0,0,0,0.55)"),n.fillStyle=c,n.fillRect(0,0,1024,512)})}function O_(){return Oe(64,64,i=>{const t=i.createRadialGradient(32,32,0,32,32,30);t.addColorStop(0,"rgba(255,244,220,1)"),t.addColorStop(.25,"rgba(255,238,200,0.65)"),t.addColorStop(.6,"rgba(255,230,180,0.18)"),t.addColorStop(1,"rgba(255,230,180,0)"),i.fillStyle=t,i.fillRect(0,0,64,64)})}function z_(){const t=Ge(1515);return Oe(256,256,e=>{e.fillStyle="#cfc5ad",e.fillRect(0,0,256,256),yn(e,256,t,6),e.fillStyle="rgba(40,36,30,0.45)";for(let n=34;n<220;n+=18){let s=24;for(;s<220;){const r=12+t()*46;e.fillRect(s,n,r,3),s+=r+7}}e.strokeStyle="rgba(120,40,30,0.55)",e.lineWidth=3,e.strokeRect(168,24,48,26),e.beginPath(),e.moveTo(174,36),e.lineTo(200,30),e.lineTo(212,44),e.stroke()})}function B_(i=1616){const n=Ge(i);return Oe(256,160,s=>{s.fillStyle="#101a18",s.fillRect(0,0,256,160);for(let r=0;r<2200;r++){const a=50+Math.floor(n()*100);s.fillStyle=`rgba(${a},${a+18},${a+6},${.2+n()*.35})`,s.fillRect(n()*256,n()*160,1+n()*4,1+n()*2)}s.fillStyle="rgba(0,0,0,0.35)";for(let r=0;r<160;r+=3)s.fillRect(0,r,256,1);s.fillStyle="rgba(170,210,180,0.75)",s.font="11px monospace",s.fillText("CAM 03  КОРИДОР",10,18),s.fillText("02:17:43",186,150)})}function H_(){const i={};return i.plaster=fe(C_()),i.greenPanel=fe(R_()),i.lino=fe(P_()),i.woodFloor=fe(L_()),i.concrete=fe(D_()),i.ceiling=fe(I_()),i.wood=fe(Jo([76,47,29],707)),i.woodDark=fe(Jo([42,27,18],717)),i.woodLight=fe(Jo([124,88,53],727)),i.metal=fe(Pa("#454d48",!1,808)),i.metalLight=fe(Pa("#6c746f",!1,818)),i.metalDark=fe(Pa("#282d2b",!0,828)),i.rust=fe(Pa("#3c3832",!0,838)),i.fabricGreen=fe(La("#364636",909)),i.fabricBrown=fe(La("#4c3a2e",919)),i.fabricBlue=fe(La("#2c3947",929)),i.fabricRed=fe(La("#59302b",939)),i.cardboard=fe(U_()),i.checker=fe(N_()),i.rug=fe(F_(),{repeat:!1}),i.windowNight=fe(jo(),{repeat:!1}),i.windowNight2=fe(jo(1337),{repeat:!1}),i.streetNight=fe(k_(),{repeat:!1}),i.nightFar=fe(jo(1420),{repeat:!1}),i.dust=fe(O_(),{repeat:!1,anisotropy:1}),i.paperSheet=fe(z_(),{repeat:!1}),i.static=fe(B_(),{repeat:!1}),i}function vr(i,{width:t=512,height:e=128,bg:n="#1b2a24",fg:s="#e9e2d2",accent:r="#d9a55b",border:a="#c8bfa8",font:o="Oswald",titleSize:l=54,subSize:c=22,align:u="center",padding:h=14,grunge:d=!0}={}){return fe(Oe(t,e,f=>{f.fillStyle=n,f.fillRect(0,0,t,e),a&&(f.strokeStyle=a,f.lineWidth=Math.max(3,e*.03),f.strokeRect(7,7,t-14,e-14));const g=Array.isArray(i)?i:[{text:i,size:l,color:s}],v=g.reduce((y,b)=>y+(b.size||l)+(b.gap??4),0)-(g[g.length-1].gap??4);let m=(e-v)/2;f.textBaseline="middle",f.textAlign=u;const p=u==="center"?t/2:h;for(const y of g){const b=y.size||l;f.font=`${y.weight||600} ${b}px "${y.font||o}", "Arial Narrow", Arial, sans-serif`,f.fillStyle=y.color||s,f.shadowColor="rgba(0,0,0,0.45)",f.shadowBlur=3,f.shadowOffsetY=2,f.fillText(y.text,p,m+b/2),m+=b+(y.gap??4)}if(f.shadowColor="transparent",d){const y=Ge(t*13+e);for(let b=0;b<18;b++)f.fillStyle=`rgba(0,0,0,${.08+y()*.16})`,f.fillRect(y()*t,y()*e,6+y()*60,2+y()*8)}}),{repeat:!1})}function tn({title:i,subtitle:t="",lines:e=[],bg:n="#d3c8ae",fg:s="#28231b",accent:r="#8c3a2c",width:a=512,height:o=720,stamp:l="",header:c=""}){return fe(Oe(a,o,u=>{u.fillStyle=n,u.fillRect(0,0,a,o);const h=Ge(a+i.length*7);c&&(u.fillStyle=r,u.fillRect(0,0,a,70),u.fillStyle="#f2e8d4",u.font='600 26px "Oswald", "Arial Narrow", sans-serif',u.textAlign="center",u.fillText(c,a/2,45)),u.textAlign="center",u.fillStyle=s;const d=i.length>15?44:58;u.font=`700 ${d}px "Oswald", "Arial Narrow", sans-serif`;const f=i.split(`
`);let g=c?140:104;for(const m of f)u.fillText(m,a/2,g),g+=d+2;t&&(u.font='400 24px "PT Mono", monospace',u.fillStyle=r,u.fillText(t,a/2,g+8),g+=46),u.fillStyle="rgba(40,35,27,0.45)",u.fillRect(60,g,a-120,3),g+=38,u.font='400 25px "PT Mono", monospace',u.textAlign="left",u.fillStyle=s;for(const m of e){const p=[];let y="";for(const b of m.split(" "))(y+" "+b).trim().length>32?(p.push(y.trim()),y=b):y+=b+" ";y.trim()&&p.push(y.trim());for(const b of p)u.fillText(b,56,g),g+=34;g+=8}l&&(u.save(),u.translate(a-134,o-116),u.rotate(-.14),u.strokeStyle="rgba(140,50,38,0.65)",u.lineWidth=5,u.strokeRect(-80,-32,160,64),u.fillStyle="rgba(140,50,38,0.7)",u.font='700 26px "Oswald", sans-serif',u.textAlign="center",u.fillText(l,0,9),u.restore());for(let m=0;m<12;m++)u.fillStyle=`rgba(20,16,12,${.04+h()*.08})`,u.beginPath(),u.ellipse(h()*a,h()*o,20+h()*70,8+h()*30,h()*3,0,Math.PI*2),u.fill();const v=u.createLinearGradient(0,o*.75,0,o);v.addColorStop(0,"rgba(30,22,12,0)"),v.addColorStop(1,"rgba(30,22,12,0.28)"),u.fillStyle=v,u.fillRect(0,o*.75,a,o*.25)}),{repeat:!1})}function V_(i=1,t="ПОЧЁТНАЯ ГРАМОТА"){const s=Ge(i*41+3);return fe(Oe(384,480,r=>{const a=r.createLinearGradient(0,0,384,480);a.addColorStop(0,"#2e332c"),a.addColorStop(1,"#131713"),r.fillStyle=a,r.fillRect(0,0,384,480),r.fillStyle="#0b0d0b",r.beginPath(),r.ellipse(384/2,480*.95,384*.42,480*.34,0,0,Math.PI*2),r.fill(),r.fillStyle="#181a16",r.beginPath(),r.ellipse(384/2,480*.99,384*.26,480*.3,0,0,Math.PI*2),r.fill(),r.fillStyle="#b79b82",r.beginPath(),r.ellipse(384/2,480*.43,62,78,0,0,Math.PI*2),r.fill(),r.fillStyle="rgba(30,24,18,0.38)",r.beginPath(),r.ellipse(384/2+18,480*.43,46,74,.1,0,Math.PI*2),r.fill(),r.fillStyle="#2a241d",r.beginPath(),r.ellipse(384/2-6,480*.36,64,34,-.08,Math.PI,Math.PI*2),r.fill(),r.fillStyle="rgba(12,10,8,0.86)",r.beginPath(),r.ellipse(384/2-24,480*.43,13,6,.05,0,Math.PI*2),r.ellipse(384/2+24,480*.43,13,6,-.05,0,Math.PI*2),r.fill(),r.fillStyle="rgba(10,8,6,0.55)",r.fillRect(384/2-13,480*.55,26,3);for(let o=0;o<36;o++){r.strokeStyle=`rgba(255,255,255,${.025+s()*.05})`,r.lineWidth=1+s()*2,r.beginPath();const l=s()*384;r.moveTo(l,0),r.lineTo(l+(s()-.5)*30,480),r.stroke()}r.fillStyle="rgba(232,220,190,0.84)",r.fillRect(0,422,384,58),r.fillStyle="#2a241c",r.font='600 21px "Oswald", "Arial Narrow", sans-serif',r.textAlign="center",r.fillText(t,384/2,457)}),{repeat:!1})}const me={paperclip:'<path d="M9 14.5 15.8 7.7a3 3 0 0 1 4.2 4.2l-8.9 8.9a5 5 0 0 1-7.1-7.1l8.3-8.3a7 7 0 0 1 9.9 9.9l-7.7 7.7"/>',screwdriver:'<path d="M14.5 3.5l6 6"/><path d="M13 5l6 6-2.6 2.6-6-6z"/><path d="M11.2 9.8 3.8 17.2a2.2 2.2 0 0 0 3.1 3.1l7.4-7.4"/><path d="M4 20l1.2-.2"/>',battery:'<rect x="3" y="7.5" width="16" height="9" rx="1.5"/><path d="M21 10.5v3"/><path d="M6.2 10.5v3M9.2 10.5v3M12.2 10.5v3M15.2 10.5v3"/>',flashlight_broken:'<path d="M8 3h6l-1.2 5H9.2z"/><path d="M9.6 8h2.8l1.4 12.2a2.4 2.4 0 0 1-4.8 0z"/><path d="M11.4 12.5h1.4"/><path d="M4.5 6.5 2 5M19.5 6.5 22 5M5 11H2.5M19 11h2.5"/>',flashlight:'<path d="M8 3h6l-1.2 5H9.2z"/><path d="M9.6 8h2.8l1.4 12.2a2.4 2.4 0 0 1-4.8 0z"/><path d="M4.5 6.5 2 5M19.5 6.5 22 5M5 11H2.5M19 11h2.5"/><path d="M11 11.5h2"/><circle cx="11" cy="17" r="1.1"/>',pass_blank:'<rect x="3" y="5" width="18" height="14" rx="1.5"/><circle cx="8.5" cy="11" r="2"/><path d="M6 15.5c.5-1.2 1.4-1.7 2.5-1.7s2 .5 2.5 1.7"/><path d="M13.5 9.5H18M13.5 12.5H18M13.5 15.5H16.5"/>',stamp:'<path d="M9 4.5h6l-.8 5.2c1.2.8 2.3 2.2 2.3 3.8H7.5c0-1.6 1.1-3 2.3-3.8z"/><path d="M6 16.5h12v3H6z"/>',ink_pad:'<rect x="3" y="8" width="18" height="10" rx="1.4"/><rect x="6" y="11" width="12" height="4" rx="0.6" fill="currentColor" stroke="none" opacity="0.55"/><path d="M6 5.5h12M8 3.5h8"/>',stamp_inked:'<path d="M9 4.5h6l-.8 5.2c1.2.8 2.3 2.2 2.3 3.8H7.5c0-1.6 1.1-3 2.3-3.8z"/><path d="M6 16.5h12v3H6z" fill="currentColor" opacity="0.45"/><path d="M3.5 21c1.5-1.2 3-1.2 4.5 0s3 1.2 4.5 0 3-1.2 4.5 0 3 1.2 4.5 0"/>',pass:'<rect x="3" y="5" width="18" height="14" rx="1.5"/><circle cx="8.5" cy="11" r="2"/><path d="M6 15.5c.5-1.2 1.4-1.7 2.5-1.7s2 .5 2.5 1.7"/><path d="M13.5 9.5H18M13.5 12.5H18"/><circle cx="16.8" cy="15.2" r="2.2" stroke-dasharray="1.6 1.2"/><path d="M15.6 15.2h2.4"/>',dossier:'<path d="M3.5 6.5h6l1.6 2H20a1.5 1.5 0 0 1 1.5 1.5v8a1.5 1.5 0 0 1-1.5 1.5H4a1.5 1.5 0 0 1-1.5-1.5V8a1.5 1.5 0 0 1 1-1.5z"/><path d="M8 13h8M8 16h5"/><path d="M14.2 3.2 17 5.8l2.8-2.6" stroke="#b23a2b"/>',back_key:'<circle cx="7.5" cy="10.5" r="4"/><path d="M10.6 13.4 20 22"/><path d="M15.2 17.6 17 15.8M18 20.4l1.9-1.9"/>',crowbar:'<path d="M4.5 20.5 15.5 6.8c1.4-1.8 3.5-3.2 5-2.4 1 .5.4 2.2-.7 2.9l-1.6 1"/><path d="M4.5 20.5l-1.8-1.6 1.2-1.5 2 .4"/><path d="M18.5 4.2c.7 1 2.1 1 2.8.2"/>',eye:'<path d="M2.2 12s3.5-6.5 9.8-6.5S21.8 12 21.8 12s-3.5 6.5-9.8 6.5S2.2 12 2.2 12z"/><circle cx="12" cy="12" r="3"/>',eyeOff:'<path d="M3 3l18 18"/><path d="M10.6 6c.5-.1.9-.1 1.4-.1 6.3 0 9.8 6.1 9.8 6.1a17 17 0 0 1-3 3.7M6.3 7.8A17 17 0 0 0 2.2 12s3.5 6.1 9.8 6.1c1.4 0 2.7-.3 3.8-.7"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/>',map:'<path d="M3 6.5 9 4l6 2.5L21 4v13.5L15 20l-6-2.5L3 20z"/><path d="M9 4v13.5M15 6.5V20"/>',pause:'<path d="M8 5v14M16 5v14"/>',soundOn:'<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a7.7 7.7 0 0 1 0 11"/>',soundOff:'<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="m16 9.5 5 5M21 9.5l-5 5"/>',gear:'<circle cx="12" cy="12" r="3.1"/><path d="M12 2.8v2.4M12 18.8v2.4M2.8 12h2.4M18.8 12h2.4M5.5 5.5l1.7 1.7M16.8 16.8l1.7 1.7M18.5 5.5l-1.7 1.7M7.2 16.8l-1.7 1.7"/><circle cx="12" cy="12" r="7.2" stroke-dasharray="2.4 2.6"/>',book:'<path d="M4 5.5c2.8-.8 5.3-.5 8 1 2.7-1.5 5.2-1.8 8-1v13c-2.8-.8-5.3-.5-8 1-2.7-1.5-5.2-1.8-8-1z"/><path d="M12 6.5v13"/>',lock:'<rect x="5" y="10.5" width="14" height="10" rx="1.6"/><path d="M8.2 10.5V8a3.8 3.8 0 0 1 7.6 0v2.5"/><circle cx="12" cy="15.5" r="1.2"/>',unlock:'<rect x="5" y="10.5" width="14" height="10" rx="1.6"/><path d="M8.2 10.5V8a3.8 3.8 0 0 1 7.2-1.7"/><circle cx="12" cy="15.5" r="1.2"/>',door:'<path d="M6 21h12M8 21V4.5c0-.8.6-1.5 1.4-1.5h5.2c.8 0 1.4.7 1.4 1.5V21"/><circle cx="14.5" cy="12.5" r="0.8" fill="currentColor"/>',hand:'<path d="M8 12V5.5a1.5 1.5 0 0 1 3 0V11M11 10V3.8a1.5 1.5 0 0 1 3 0V11M14 11V5.3a1.5 1.5 0 0 1 3 0V12M17 12V8.3a1.5 1.5 0 0 1 3 0v6.2c0 4.2-2.8 6.5-6.5 6.5-2.6 0-4.2-1.2-5.6-3.4L4 12.2a1.6 1.6 0 0 1 2.6-1.8L8 12"/>',close:'<path d="M5 5l14 14M19 5 5 19"/>',combine:'<circle cx="8" cy="12" r="4.5"/><circle cx="16" cy="12" r="4.5"/><path d="M12 5.5v13" stroke-dasharray="1.5 2"/>',save:'<path d="M5 4h11l3 3v13H5z"/><path d="M8 4v5h7V4M8 20v-6h8v6"/>',clock:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5.3l3.5 2"/>',alert:'<path d="M12 3.5 22 20H2z"/><path d="M12 9.5v4.5M12 17.2v.2"/>',document:'<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 15.5h6M9 8.5h2"/>',phone:'<path d="M6.2 3.5h3l1.5 4.2-2 1.5a12 12 0 0 0 6.1 6.1l1.5-2 4.2 1.5v3c0 1-.8 1.8-1.8 1.7C10 19 5 14 4.5 5.3c-.1-1 .7-1.8 1.7-1.8z"/>',backpack:'<path d="M7 9V7a5 5 0 0 1 10 0v2"/><rect x="4.5" y="8.5" width="15" height="12" rx="3"/><path d="M8.5 14h7v3.5h-7z"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.2"/>',check:'<path d="m4.5 12.5 5 5 10-11"/>',arrowRight:'<path d="M4 12h16M14 6l6 6-6 6"/>',doorOpen:'<path d="M4 21h16M6 21V4.5c0-.8.6-1.5 1.4-1.5h7.2c.8 0 1.4.7 1.4 1.5V21"/><path d="M16 4.5 20 6v15"/><circle cx="12.8" cy="12.5" r="0.8" fill="currentColor"/>',flash:'<path d="M13 2 4.5 13.5H11L9.8 22 19.5 9.8h-6.8z"/>',footprint:'<path d="M8 13.5c-1.6 1.4-2.4 3-2.4 5.2 0 1.4 1 2.3 2.3 2.3 1.6 0 2.1-1.2 2.1-2.8v-3.4c0-1.5-.8-2.3-2-1.3z"/><path d="M7 11.2c0-2 .7-3.3 1.6-3.3.9 0 1.5 1.3 1.2 3.1-.2 1.2-2.8 1.5-2.8.2z"/><path d="M16.5 2.5c-1.6 1.4-2.4 3-2.4 5.2 0 1.4 1 2.3 2.3 2.3 1.6 0 2.1-1.2 2.1-2.8V3.8c0-1.5-.8-2.3-2-1.3z" transform="translate(0 4)"/><path d="M15.5 5.7c0-2 .7-3.3 1.6-3.3.9 0 1.5 1.3 1.2 3.1-.2 1.2-2.8 1.5-2.8.2z"/>'};function ms(i,t=""){const e=me[i]||me.info;return`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${t}>${e}</svg>`}me.eye,me.eyeOff,me.map,me.pause,me.soundOn,me.soundOff,me.gear,me.check,me.close,me.save,me.lock,me.unlock,me.clock,me.alert,me.document,me.phone,me.backpack,me.arrowRight,me.flashlight,me.flash,me.info,me.book,me.door,me.hand,me.combine,me.flash;const j=i=>document.getElementById(i),Xe=(i,t=0,e=1)=>Math.max(t,Math.min(e,i)),gn=(i,t,e,n)=>i+(t-i)*(1-Math.exp(-e*n)),Ya=i=>String(i).padStart(2,"0"),G_=i=>`${Ya(Math.floor(i/60))}:${Ya(Math.floor(i%60))}`,_h=i=>`${Ya(Math.floor(i/60)%24)}:${Ya(i%60)}`;function Ec(i){let t=i>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}const Bi=Ec(20241);function xh(i,t){return((t-i+Math.PI)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI}function ud(i,t,e){return i+xh(i,t)*Math.min(1,e)}function Tc(i){i.traverse?.(t=>{(t.isMesh||t.isPoints||t.isLine)&&t.geometry&&t.geometry.dispose()})}function W_(i,t,e,n,s){const r=e-i,a=n-t;let o=0,l=1;if(Math.abs(r)<1e-8){if(i<s.minX||i>s.maxX)return!1}else{let c=(s.minX-i)/r,u=(s.maxX-i)/r;if(c>u&&([c,u]=[u,c]),o=Math.max(o,c),l=Math.min(l,u),o>l)return!1}if(Math.abs(a)<1e-8){if(t<s.minZ||t>s.maxZ)return!1}else{let c=(s.minZ-t)/a,u=(s.maxZ-t)/a;if(c>u&&([c,u]=[u,c]),o=Math.max(o,c),l=Math.min(l,u),o>l)return!1}return!0}const mn=j("game-canvas"),Mn=j("modal-root"),$a=window.matchMedia&&matchMedia("(pointer: coarse)").matches||"ontouchstart"in window,yh="pobeg_ttk_settings_v1",Ac="pobeg_ttk_save_v3",Mh="pobeg_ttk_meta_v1",X_={sens:1,master:.8,music:.65,quality:"medium",grain:!0,muted:!1};let Kt={...X_};try{Object.assign(Kt,JSON.parse(localStorage.getItem(yh)||"{}"))}catch{}let ni={endings:{},caught:0};try{Object.assign(ni,JSON.parse(localStorage.getItem(Mh)||"{}"))}catch{}ni.endings||(ni.endings={});function Sh(){try{localStorage.setItem(yh,JSON.stringify(Kt))}catch{}}function q_(){try{localStorage.setItem(Mh,JSON.stringify(ni))}catch{}}const rt=new A_;let ql=!1,qt="boot",bt=null,ao=null;function xi(){ql||!rt||rt.unlock().then(i=>{i&&(ql=!0,rt.setVolumes(Kt.muted?0:Kt.master,Kt.music),en(!0))})}function en(i=!1){if(!rt.ctx)return;rt.setVolumes(Kt.muted?0:Kt.master,Kt.music);let t;Kt.muted?t="off":qt==="menu"||qt==="boot"?t="menu":qt==="ending"?t=ao==="caught"?"caught":"ending":bt?t="paused":t="game",i?(rt.mode=t,rt._applyMusicTarget(!0)):rt.setMode(t)}const ci=new rh({canvas:mn,antialias:!0,powerPreference:"high-performance"});ci.outputColorSpace=Qe;ci.toneMapping=oc;ci.toneMappingExposure=1.18;ci.shadowMap.enabled=!0;ci.shadowMap.type=Td;ci.setClearColor(263686,1);const st=new vc;st.background=new Jt(263686);st.fog=new gc(461321,.04);const ze=new rn(72,1,.045,90);ze.rotation.order="YXZ";st.add(ze);const Y_=new Hl(ci);try{const i=new h_,t=Y_.fromScene(i,.04);st.environment=t.texture,st.environmentIntensity=.16}catch{}st.add(new mh(4871520,789257,.34));const te=H_();function Ae(i,t={}){return new At({map:i,roughness:.88,metalness:.02,...t})}const O={plaster:Ae(te.plaster,{roughness:.96}),greenPanel:Ae(te.greenPanel,{roughness:.78}),lino:Ae(te.lino,{roughness:.52}),woodFloor:Ae(te.woodFloor,{roughness:.68}),concrete:Ae(te.concrete,{roughness:.96}),ceiling:Ae(te.ceiling,{roughness:.97}),trim:Ae(te.woodDark,{roughness:.7}),wood:Ae(te.wood,{roughness:.7}),woodDark:Ae(te.woodDark,{roughness:.72}),woodLight:Ae(te.woodLight,{roughness:.7}),metal:Ae(te.metal,{roughness:.5,metalness:.5}),metalLight:Ae(te.metalLight,{roughness:.45,metalness:.55}),metalDark:Ae(te.metalDark,{roughness:.6,metalness:.45}),rust:Ae(te.rust,{roughness:.86,metalness:.2}),fabricGreen:Ae(te.fabricGreen,{roughness:.95}),fabricBrown:Ae(te.fabricBrown,{roughness:.95}),fabricBlue:Ae(te.fabricBlue,{roughness:.95}),fabricRed:Ae(te.fabricRed,{roughness:.95}),cardboard:Ae(te.cardboard,{roughness:.95}),checker:Ae(te.checker,{roughness:.5}),rug:Ae(te.rug,{roughness:.98}),doorGreen:Ae(te.wood,{roughness:.68,color:8227444}),doorWood:Ae(te.wood,{roughness:.66,color:10188626}),doorMetal:Ae(te.metal,{roughness:.55,metalness:.45,color:7897724}),doorRust:Ae(te.rust,{roughness:.8,metalness:.3,color:9143926}),white:new At({color:13617592,roughness:.8}),dark:new At({color:1053458,roughness:.9}),brass:new At({color:11635523,roughness:.35,metalness:.85}),black:new At({color:790029,roughness:.6}),redGlow:new At({color:8002835,emissive:13777962,emissiveIntensity:1.6,roughness:.5}),greenGlow:new At({color:2317366,emissive:5234826,emissiveIntensity:1.8,roughness:.5}),paper:new At({color:14011573,roughness:.92}),glass:new At({color:9414829,roughness:.12,metalness:.25,transparent:!0,opacity:.32})};function $_(i,t,e,n=2){const s=new Nt(i,t,e),r=s.attributes.uv,a=[[e,t],[e,t],[i,e],[i,e],[i,t],[i,t]];for(let o=0;o<6;o++){const[l,c]=a[o];for(let u=o*4;u<o*4+4;u++)r.setXY(u,r.getX(u)*l/n,r.getY(u)*c/n)}return r.needsUpdate=!0,s}function Z(i,t,e,n,s,r,a,o,l=0,c={}){const u=l?$_(t,e,n,l):new Nt(t,e,n),h=new Xt(u,s);return h.position.set(r,a,o),c.rx&&(h.rotation.x=c.rx),c.ry&&(h.rotation.y=c.ry),c.rz&&(h.rotation.z=c.rz),h.castShadow=c.cast!==!1,h.receiveShadow=c.receive!==!1,i.add(h),h}function ke(i,t,e,n,s,r,a,o,l=14,c={}){const u=new Xt(new ee(t,e,n,l,1,!!c.open),s);return u.position.set(r,a,o),c.rx&&(u.rotation.x=c.rx),c.ry&&(u.rotation.y=c.ry),c.rz&&(u.rotation.z=c.rz),u.castShadow=c.cast!==!1,u.receiveShadow=c.receive!==!1,i.add(u),u}function xs(i,t,e,n,s,r,a,o=0,l={}){const c=n.isMaterial?n:new At({map:n,roughness:l.roughness??.86,metalness:0,emissive:l.emissive??0,emissiveIntensity:l.emissiveIntensity??0,emissiveMap:l.emissiveMap??null,side:l.doubleSide?vn:Ai,transparent:!!l.transparent,toneMapped:l.toneMapped??!0}),u=new Xt(new Sn(t,e),c);return u.position.set(s,r,a),u.rotation.y=o,l.rx&&(u.rotation.x=l.rx),u.receiveShadow=l.receive??!0,u.castShadow=!1,l.renderOrder!==void 0&&(u.renderOrder=l.renderOrder),i.add(u),u}const or=[],ys=new T_,lr=[],Yl=[],_r=[],bh=[],wh=[],In={ringing:!1,duration:0,lampMat:null,pos:new T(1.85,1.5,1.42)},wi=3,Hi=2.22,za=1.06,an={x:-7.2,z:3.6,yaw:0,pitch:-.02},Br=[{id:"waiting",name:"КОМНАТА ОЖИДАНИЯ",bounds:[-10,1.6,-4,7.8],surface:"tile"},{id:"archive",name:"АРХИВ",bounds:[-4,1.6,2,7.8],surface:"wood"},{id:"break",name:"БУФЕТ",bounds:[2,1.6,10,7.8],surface:"tile"},{id:"duty",name:"ДЕЖУРКА",bounds:[-10,-7.8,-4,-1.6],surface:"tile"},{id:"storage",name:"СКЛАД",bounds:[-4,-7.8,2,-1.6],surface:"concrete"},{id:"hall",name:"ВЕСТИБЮЛЬ",bounds:[2,-7.8,10,-1.6],surface:"tile"},{id:"corridor",name:"КОРИДОР",bounds:[-10,-1.6,10,1.6],surface:"tile"}];function Za(i,t){for(const e of Br){const n=e.bounds;if(i>=n[0]&&i<=n[2]&&t>=n[1]&&t<=n[3])return e}return Br[6]}function dn(i,t,e,n,s,r={}){const a={minX:i-e/2,maxX:i+e/2,minZ:t-n/2,maxZ:t+n/2,cover:!!r.cover,sight:!!r.sight,active:r.active||null};return or.push(a),s>0&&ys.statics.push({minX:a.minX,maxX:a.maxX,minZ:a.minZ,maxZ:a.maxZ,minY:r.yMin||0,maxY:s}),a}function Qo(i,t,e,n,s=!1){for(const r of or)if(!(!r.sight&&!(s&&r.cover))&&!(r.active&&!r.active())&&W_(i,t,e,n,r))return!0;return!1}function dd(i,t,e){const n=e-t,s=(t+e)/2;Z(st,n,wi,.18,O.plaster,s,wi/2,i,2.3),Z(st,n,1.34,.028,O.greenPanel,s,.67,i+.104,1.7,{cast:!1}),Z(st,n,1.34,.028,O.greenPanel,s,.67,i-.104,1.7,{cast:!1}),Z(st,n+.02,.07,.045,O.trim,s,1.375,i+.115,1,{cast:!1}),Z(st,n+.02,.07,.045,O.trim,s,1.375,i-.115,1,{cast:!1}),Z(st,n,.1,.035,O.trim,s,.05,i+.11,1,{cast:!1}),Z(st,n,.1,.035,O.trim,s,.05,i-.11,1,{cast:!1}),dn(s,i,n,.18,wi,{sight:!0})}function Z_(i,t,e,n){const s=e-t,r=(t+e)/2,a=wi-n;Z(st,s,a,.18,O.plaster,r,n+a/2,i,2.3),Z(st,s,.06,.24,O.trim,r,n-.01,i,1,{cast:!1})}function Da(i,t,e,n=[]){const s=[...n].sort((a,o)=>a.x-o.x);let r=t;for(const a of s){const o=a.x-a.w/2,l=a.x+a.w/2;o-r>.01&&dd(i,r,o),Z_(i,o,l,a.h??Hi),r=l}e-r>.01&&dd(i,r,e)}function hd(i,t,e){const n=e-t,s=(t+e)/2;Z(st,.18,wi,n,O.plaster,i,wi/2,s,2.3),Z(st,.028,1.34,n,O.greenPanel,i+.104,.67,s,1.7,{cast:!1}),Z(st,.028,1.34,n,O.greenPanel,i-.104,.67,s,1.7,{cast:!1}),Z(st,.045,.07,n+.02,O.trim,i+.115,1.375,s,1,{cast:!1}),Z(st,.045,.07,n+.02,O.trim,i-.115,1.375,s,1,{cast:!1}),Z(st,.035,.1,n,O.trim,i+.11,.05,s,1,{cast:!1}),Z(st,.035,.1,n,O.trim,i-.11,.05,s,1,{cast:!1}),dn(i,s,.18,n,wi,{sight:!0})}function K_(i,t,e,n){const s=e-t,r=(t+e)/2,a=wi-n;Z(st,.18,a,s,O.plaster,i,n+a/2,r,2.3),Z(st,.24,.06,s,O.trim,i,n-.01,r,1,{cast:!1})}function Xs(i,t,e,n=[]){const s=[...n].sort((a,o)=>a.z-o.z);let r=t;for(const a of s){const o=a.z-a.w/2,l=a.z+a.w/2;o-r>.01&&hd(i,r,o),K_(i,o,l,a.h??Hi),r=l}e-r>.01&&hd(i,r,e)}function rs(i,t,e,n,s,r=2){const a=t-i,o=n-e,l=Z(st,a,.1,o,s,(i+t)/2,-.05,(e+n)/2,r,{cast:!1});return l.receiveShadow=!0,l}function J_(){rs(-10,10,-1.6,1.6,O.lino,2.2),rs(-10,-4,1.6,7.8,O.lino,2),rs(-4,2,1.6,7.8,O.woodFloor,1.9),rs(2,10,1.6,7.8,O.lino,2),rs(-10,-4,-7.8,-1.6,O.lino,2),rs(-4,2,-7.8,-1.6,O.concrete,2.4),rs(2,10,-7.8,-1.6,O.checker,2),Z(st,20.4,.1,15.8,O.ceiling,0,wi+.05,0,2.6,{cast:!1}),Xs(-10,-7.8,7.8),Xs(10,-7.8,7.8),Da(7.8,-10,10),Da(-7.8,-10,10,[{x:-1,w:.98,h:2.15},{x:6,w:1.76,h:2.36}]);const i=[{x:-7,w:za},{x:-1,w:za},{x:6,w:za}];Da(1.6,-10,10,i),Da(-1.6,-10,10,i),Xs(-4,1.6,7.8),Xs(2,1.6,7.8),Xs(-4,-7.8,-1.6),Xs(2,-7.8,-1.6),Z(st,19.6,.09,.03,O.trim,0,.045,1.49,1,{cast:!1}),Z(st,19.6,.09,.03,O.trim,0,.045,-1.49,1,{cast:!1})}function j_(i){const t=i.w??za,e=(i.h??Hi)-.06,n={id:i.id,x:i.x,z:i.z,w:t,h:e,openDir:i.openDir??1,openAmt:0,target:0,unlocked:i.locked!==!0,unlockDefault:i.locked!==!0,lockType:i.lockType||null,label:i.label,autoClose:0,group:null,col:null},s=i.metal?O.metalDark:O.trim;Z(st,.085,Hi+.02,.3,s,i.x-t/2-.035,Hi/2,i.z,1.2),Z(st,.085,Hi+.02,.3,s,i.x+t/2+.035,Hi/2,i.z,1.2),Z(st,t+.17,.085,.3,s,i.x,Hi+.035,i.z,1.2);const r=new Dt;r.position.set(i.x-t/2+.045,0,i.z),st.add(r);const a=t-.09,o=i.metal?O.doorMetal:i.mat||O.doorGreen;Z(r,a,e,.055,o,a/2,.02+e/2,0,1.3);const l=i.metal?O.metalDark:O.woodDark;Z(r,a*.6,.72,.012,l,a/2,.02+e*.73,.033,.8,{cast:!1}),Z(r,a*.6,.72,.012,l,a/2,.02+e*.27,.033,.8,{cast:!1}),Z(r,a*.6,.72,.012,l,a/2,.02+e*.73,-.033,.8,{cast:!1}),Z(r,a*.6,.72,.012,l,a/2,.02+e*.27,-.033,.8,{cast:!1});const c=a-.12,u=1.02;for(const f of[1,-1])ke(r,.024,.024,.07,O.brass,c,u,f*.055,10,{rx:Math.PI/2}),Z(r,.12,.026,.03,O.brass,c-.035,u,f*.1);const h=vr([{text:i.label,size:22,gap:0}],{width:256,height:64,bg:"#1d251f",fg:"#e8dfc9",border:"#b6a884",titleSize:22,grunge:!0}),d=new At({map:h,roughness:.55});for(const f of[1,-1]){const g=new Xt(new Sn(.5,.125),d);g.position.set(a/2,1.74,f*.033),f<0&&(g.rotation.y=Math.PI),r.add(g)}return n.group=r,n.col={minX:i.x-t/2,maxX:i.x+t/2,minZ:i.z-.13,maxZ:i.z+.13,sight:!0,active:()=>n.openAmt<.5,door:n},or.push(n.col),_r.push(n),n}function cr({x:i,z:t,y:e=1.9,w:n=1.5,h:s=1.35,ry:r=0,tex:a=te.windowNight,bars:o=!0,light:l=!0,lightColor:c=8956124}){const u=new Dt;u.position.set(i,e,t),u.rotation.y=r,st.add(u);const h=O.white;Z(u,n+.16,.09,.1,h,0,s/2+.045,.02),Z(u,n+.22,.085,.2,h,0,-s/2-.045,.07),Z(u,.095,s,.1,h,-n/2-.045,0,.02),Z(u,.095,s,.1,h,n/2+.045,0,.02),Z(u,.06,s,.075,O.trim,0,0,.032),Z(u,n,.06,.075,O.trim,0,.12,.032);const d=new At({map:a,emissiveMap:a,emissive:12571391,emissiveIntensity:.55,roughness:.25,metalness:.1}),f=new Xt(new Sn(n,s),d);if(f.position.z=.04,u.add(f),o)for(let g=0;g<4;g++)ke(u,.017,.017,s+.1,O.metalDark,-n/2+(g+.5)*(n/4),0,.085,8);if(l){const g=new ws(c,4.2,6.2,2);g.position.set(0,-.15,.85),u.add(g)}return u}function qe({x:i,y:t,z:e,ry:n=0,tex:s,w:r=.72,h:a=1,frame:o=!0}){const l=new Dt;l.position.set(i,t,e),l.rotation.y=n,st.add(l),o&&Z(l,r+.07,a+.07,.028,O.woodDark,0,0,-.006);const c=new At({map:s,roughness:.86}),u=new Xt(new Sn(r,a),c);return u.position.z=.012,u.receiveShadow=!0,l.add(u),l}function Q_(i,t,e,n,s=1.05,r=.24,a=2.56){const o=vr([{text:i,size:30,gap:0}],{width:420,height:96,bg:"#1b241e",fg:"#e5dcc4",border:"#a89a7d",titleSize:30,grunge:!0}),l=n<0?Math.PI:0,c=e+n*.108;xs(st,s,r,o,t,a,c,l,{roughness:.6})}function t1(){const i=document.createElement("canvas");i.width=64,i.height=256;const t=i.getContext("2d"),e=t.createLinearGradient(0,0,0,256);e.addColorStop(0,"rgba(255,255,255,0.62)"),e.addColorStop(.35,"rgba(255,255,255,0.3)"),e.addColorStop(.75,"rgba(255,255,255,0.08)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,256);const n=t.createLinearGradient(0,0,64,0);n.addColorStop(0,"rgba(0,0,0,1)"),n.addColorStop(.25,"rgba(0,0,0,0)"),n.addColorStop(.75,"rgba(0,0,0,0)"),n.addColorStop(1,"rgba(0,0,0,1)"),t.globalCompositeOperation="destination-out",t.fillStyle=n,t.fillRect(0,0,64,256);const s=new ch(i);return s.colorSpace=Qe,s}const Eh=t1();function ii(i){const{x:t,z:e,y:n=2.86,color:s=16768942,intensity:r=22,distance:a=9.5,mode:o="steady",shadow:l=!1,cone:c=!1,coneColor:u=16769200,coneOpacity:h=.15,fixture:d=!0,seed:f=Yl.length*2.7+1.1,angle:g=1.12}=i;d&&(Z(st,1.15,.07,.2,O.metalDark,t,2.94,e,1.5,{cast:!1}),Z(st,.14,.1,.14,O.metalDark,t-.5,2.97,e,1,{cast:!1}),Z(st,.14,.1,.14,O.metalDark,t+.5,2.97,e,1,{cast:!1}));const v=new At({color:16774364,emissive:new Jt(s),emissiveIntensity:2.2,roughness:.4});Z(st,1.02,.045,.085,v,t,2.9,e,0,{cast:!1,receive:!1});let m;if(l){m=new bc(s,r,a,g,.85,1.6);const b=new Re;b.position.set(t,0,e),st.add(b),m.target=b,m.castShadow=!0,m.shadow.mapSize.set(1024,1024),m.shadow.bias=-6e-4,m.shadow.camera.near=.4,m.shadow.camera.far=a+2}else m=new ws(s,r,a,1.7);m.position.set(t,n,e),st.add(m);let p=null;if(c){p=new Ji({map:Eh,color:u,transparent:!0,opacity:h,blending:tr,depthWrite:!1,side:vn,fog:!1});const b=new Xt(new Jr(2.35,2.72,28,1,!0),p);b.position.set(t,2.86-1.36,e),b.renderOrder=4,st.add(b)}const y={light:m,tubeMat:v,coneMat:p,coneOpacity:h,base:r,mode:o,seed:f,shadow:l,x:t,z:e,color:s,current:1};return Yl.push(y),y}function e1(i,t){switch(t.mode){case"flicker":{const e=Math.sin(i*11.3+t.seed)*.45+Math.sin(i*27.7+t.seed*1.7)*.3+Math.sin(i*5.1+t.seed*.3)*.25;let n=e>-.08?1:e>-.32?.4:.04;return Math.sin(i*2.3+t.seed*2.1)>.955&&(n*=.18),n}case"weak":return .55+.45*Math.max(0,Math.sin(i*17+t.seed)*Math.sin(i*3.1+t.seed*.7));case"broken":return Math.sin(i*29+t.seed)>.72||Math.sin(i*7.3+t.seed*2)>.97?.55:.04;case"pulse":return .65+.35*Math.sin(i*1.6+t.seed);default:return .93+.07*Math.sin(i*6.7+t.seed)}}function Hr({x:i,z:t,w:e,d:n,topY:s=.78,topMat:r=O.wood,legMat:a=O.woodDark,cover:o=!0,legs:l=!0,thick:c=.055}){const u=new Dt;if(st.add(u),Z(u,e,c,n,r,i,s-c/2,t,1.4),l){const h=e/2-.07,d=n/2-.07;for(const[f,g]of[[-1,-1],[1,-1],[-1,1],[1,1]])Z(u,.065,s-c,.065,a,i+f*h,(s-c)/2,t+g*d,1)}return o!==null&&dn(i,t,e,n,s,{cover:o,sight:!1}),s}function Th({x:i,z:t,w:e,d:n,topY:s=.78,mat:r=O.woodDark,drawerMat:a=O.wood,faceZ:o=1,cover:l=!0}){const c=new Dt;st.add(c);const u=s-.05;Z(c,e,u,n-.04,r,i,u/2,t,1.4),Z(c,e+.06,.055,n+.06,O.wood,i,s-.028,t,1.4);const h=Math.max(1,Math.round(e/.55)),d=(e-.08)/h;for(let f=0;f<h;f++){const g=i-e/2+.04+d*(f+.5),v=t+o*(n/2-.005);Z(c,d-.035,u*.78,.025,a,g,u*.52,v,.85),Z(c,d*.32,.025,.03,O.metal,g,u*.62,v+o*.02)}return l!==null&&dn(i,t,e,n,s,{cover:l,sight:!1}),s}function n1({x:i,z:t,w:e,d:n,topY:s=.92,faceZ:r=1}){const a=new Dt;st.add(a);const o=s-.05;Z(a,e,o,n-.05,O.metalLight,i,o/2,t,1.4),Z(a,e+.05,.055,n+.04,O.metal,i,s-.028,t,1.3);const l=Math.round(e/.9),c=e/l;for(let u=0;u<l;u++){const h=i-e/2+c*(u+.5);Z(a,c-.03,o-.08,.02,O.metalDark,h,o*.5,t+r*(n/2-.015),.9),Z(a,.025,.14,.03,O.brass,h+c/2-.09,o*.62,t+r*(n/2+.005))}return dn(i,t,e,n,s,{cover:!0,sight:!1}),s}function Ah({x:i,z:t,len:e,across:n="z",topY:s=.48}){const r=new Dt;st.add(r);const a=n==="x"?e:.55,o=n==="x"?.55:e;Z(r,a-.08,.13,o-.08,O.fabricGreen,i,s-.065,t,1.2),Z(r,a-.12,.06,o-.12,O.woodDark,i,s-.16,t,1);for(const l of[-1,1]){const c=n==="x"?l*(e/2-.2):0,u=n==="x"?0:l*(e/2-.2);Z(r,.08,.36,n==="x"?.46:.08,O.woodDark,i+c,.19,t+u,1)}return n==="z"?(Z(r,.07,.62,e-.1,O.woodDark,i-.25,.72,t,1.3),Z(r,.11,.5,e-.16,O.fabricGreen,i-.2,.76,t,1.2)):(Z(r,e-.1,.62,.07,O.woodDark,i,.72,t+.25,1.3),Z(r,e-.16,.5,.11,O.fabricGreen,i,.76,t+.2,1.2)),dn(i,t,a,o,s,{cover:!0,sight:!1}),s}function Ch({x:i,z:t,across:e="z",len:n=1.1,depth:s=.62,h:r=1.95,seed:a=1,fill:o=!0}){const l=new Dt;st.add(l);const c=e==="x"?n:s,u=e==="x"?s:n;for(const d of[-1,1])for(const f of[-1,1])Z(l,.045,r,.045,O.metalDark,i+d*(c/2-.025),r/2,t+f*(u/2-.025),1);const h=[.22,.7,1.17,1.64];for(const d of h)Z(l,c-.02,.035,u-.02,O.metal,i,d,t,1.3);if(o){const d=Ec(a*97+13);for(const f of h){const g=1+Math.floor(d()*3);for(let v=0;v<g;v++){const m=.22+d()*.26,p=.16+d()*.2,y=.24+d()*.2,b=-n/2+.18+d()*(n-.5),M=(d()-.5)*Math.max(.02,s-.38),D=e==="x"?i+b:i+M,C=e==="x"?t+M:t+b,A=d(),P=A>.6?O.cardboard:A>.3?O.fabricBlue:O.paper;Z(l,e==="x"?m:y,p,e==="x"?y:m,P,D,f+.018+p/2,C,.8),d()>.55&&Z(l,e==="x"?m*.9:.02,p*.35,e==="x"?.02:m*.9,O.paper,D,f+.018+p*.62,C+(e==="z"?-y/2-.006:0),.5,{cast:!1})}}}return dn(i,t,c,u,r,{cover:!0,sight:!0}),l}function i1({x:i,zList:t,faceX:e=1,mat:n=O.metalDark,accent:s=0}){t.forEach((r,a)=>{const o=new Dt;st.add(o);const l=.56,c=.52;Z(o,c,1.9,l,n,i,.98,r,1.2);const u=i+e*(c/2+.012);Z(o,.022,1.74,l-.07,a===s?O.rust:O.metal,u,.98,r,1);for(let h=0;h<4;h++)Z(o,.012,.025,l*.5,O.black,u+e*.014,1.72-h*.055,r,0,{cast:!1});Z(o,.035,.16,.03,O.brass,u+e*.03,1.02,r+e*(l/2-.1)),a===s&&Z(o,.012,.09,.16,O.paper,u+e*.02,1.4,r-.02,0,{cast:!1}),dn(i,r,c+.04,l,1.9,{cover:!0,sight:!0})})}let s1=0;function on(i,t,e=0,n="wood"){const s=new Dt,r=n==="metal"?O.fabricBlue:O.wood,a=n==="metal"?O.metalDark:O.woodDark;Z(s,.44,.05,.42,r,0,-.01,0,.9),Z(s,.44,.42,.045,r,0,.24,-.2,.9);for(const[u,h]of[[-1,-1],[1,-1],[-1,1],[1,1]])Z(s,.038,.45,.038,a,u*.19,-.245,h*.18,.7);Z(s,.04,.46,.04,a,-.19,.24,-.2,.7),Z(s,.04,.46,.04,a,.19,.24,-.2,.7),st.add(s);const o=new Ss().setFromAxisAngle(new T(0,1,0),e),l=new T(i,.47,t);s.position.copy(l),s.quaternion.copy(o);const c=ys.addBody({id:`chair_${++s1}`,mesh:s,radius:.25,halfExtents:{x:.23,y:.47,z:.23},kind:n,mass:1,restitution:.2,friction:1.3,home:{pos:l,quat:o},name:"Стул"});return s.userData.body=c,c}function Lr({x:i,z:t,w:e=.86,h:n=.8,d:s=.86,yBase:r=0,ry:a=0,collide:o=!0,seed:l=1}){const c=new Dt;st.add(c);const u=r+n/2;Z(c,e,n,s,O.wood,i,u,t,1.1,{ry:a});for(const d of[-1,1])Z(c,e+.03,.07,.04,O.woodDark,i,u-n/2+.07,t+d*(s/2*Math.cos(a)),.7,{cast:!1}),Z(c,e+.03,.07,.04,O.woodDark,i,u+n/2-.07,t+d*(s/2*Math.cos(a)),.7,{cast:!1});Z(c,.05,n,s+.025,O.woodDark,i-e/2+.09,u,t,.7,{cast:!1}),Z(c,.05,n,s+.025,O.woodDark,i+e/2-.09,u,t,.7,{cast:!1});const h=vr([{text:l%2?"ТЦК":"АРХИВ",size:30,gap:0}],{width:160,height:80,bg:"#3b2d1f",fg:"#d8c8a3",border:"#8d7a5c",titleSize:30,grunge:!0});return xs(c,.34,.18,h,i,u+.04,t+s/2+.006,0),o&&dn(i,t,e,s,r+n,{cover:!0,sight:!1}),r+n}function r1(i,t,e=1){const n=new Dt;st.add(n),ke(n,.24*e,.18*e,.36*e,O.rust,i,.18*e,t,14),ke(n,.2*e,.2*e,.04,O.dark,i,.37*e,t,14);const s=new At({color:2374954,roughness:.85});for(let r=0;r<7;r++)ke(n,.015,.09*e,.86*e,s,i+(Bi()-.5)*.24,(.4+.4*Bi())*e,t+(Bi()-.5)*.24,6).rotation.set((Bi()-.5)*.7,Bi()*6,(Bi()-.5)*.7);dn(i,t,.45*e,.45*e,.95*e,{cover:!1,sight:!1})}function ur(i,t,e,n=.1,s=.24,r=.32){const a=te.paperSheet,o=new Dt;o.position.set(i,e+.006,t),o.rotation.y=n,st.add(o);const l=new At({map:a,roughness:.92,side:vn}),c=new Xt(new Sn(s,r),l);return c.rotation.x=-Math.PI/2,c.receiveShadow=!0,o.add(c),o}function Cc(i,t,e,n=0){const s=new Dt;s.position.set(i,t,e),s.rotation.y=n,st.add(s),Z(s,.44,.35,.34,O.dark,0,.24,0,0),Z(s,.3,.07,.2,O.dark,0,.035,.02,0);const r=new Xt(new Sn(.33,.24),new Ji({map:te.static,toneMapped:!1}));return r.position.set(0,.25,.172),s.add(r),s}function a1(i,t,e=-1,n=1.32){const s=new Dt;st.add(s),Z(s,.55,n,.75,O.metalDark,i,n/2,t,1.2),Z(s,.59,.035,.79,O.metal,i,n+.015,t,1);const r=i+e*.285;for(let a=0;a<3;a++){const o=.26+a*.38;Z(s,.022,.32,.66,O.metal,r,o,t,.9),Z(s,.03,.025,.2,O.brass,r+e*.02,o+.06,t)}return dn(i,t,.6,.8,n+.03,{cover:!0,sight:!1}),n+.035}function Rh(i,t,e){const n=new Dt;n.position.set(i,t,e),st.add(n),ke(n,.075,.09,.025,O.metalDark,0,.012,0,12),ke(n,.012,.012,.3,O.metalDark,0,.16,0,8,{rz:.25});const s=ke(n,.045,.11,.11,O.dark,-.06,.32,0,12);s.rotation.z=-.3}function o1(i,t,e){const n=new Dt;n.position.set(i,t,e),st.add(n),ke(n,.09,.115,.22,O.metalLight,0,.11,0,14),ke(n,.04,.06,.05,O.dark,0,.245,0,12);const s=new Xt(new Nn(.07,.016,6,14,Math.PI),O.dark);s.position.set(.11,.15,0),s.rotation.z=-Math.PI/2,n.add(s),ke(n,.022,.035,.1,O.metalLight,-.11,.16,0,8,{rz:.9})}function ps(i,t,e,n=13222058){ke(st,.042,.036,.095,new At({color:n,roughness:.5}),i,t+.047,e,12)}function l1(){const i=new Xt(new Sn(1.35,11.5),new At({map:te.rug,roughness:.97}));i.rotation.x=-Math.PI/2,i.rotation.z=Math.PI/2,i.position.set(1.6,.008,0),i.receiveShadow=!0,st.add(i),cr({x:-9.895,z:0,y:1.95,w:1.5,h:1.3,ry:Math.PI/2,bars:!0});const t=tn({title:"ПОВЕСТКА",subtitle:"ЯВКА ОБЯЗАТЕЛЬНА",header:"РАЙОННЫЙ ТЦК",lines:["Гражданин!","Вам необходимо прибыть в районный ТЦК для уточнения данных.","При себе иметь паспорт и повестку.","Неявка влечёт ответственность."],stamp:"ВРУЧЕНО"});qe({x:-8.95,y:1.74,z:1.49,ry:Math.PI,tex:t,w:.68,h:.95});const e=tn({title:"ПРОПУСКНОЙ РЕЖИМ",subtitle:"С 22:00 ДО 06:00",header:"ОБЪЕКТ №13",lines:["Выход с территории — только по пропуску с печатью канцелярии.","Архив закрыт на электронный замок.","Ключ от склада хранится у дежурного."],stamp:"УТВЕРЖДАЮ"});qe({x:4.25,y:1.74,z:1.49,ry:Math.PI,tex:e,w:.68,h:.95});const n=tn({title:"ИНФОРМАЦИЯ",subtitle:"РЕЖИМ РАБОТЫ",header:"УГОЛОК ПОСЕТИТЕЛЯ",lines:["Пн–Пт: 08:00 – 17:00","Сб: 08:00 – 13:00","Вс: выходной","Обед: 12:00 – 13:00","Телефон внутренней связи — на стене."],stamp:""});qe({x:8.35,y:1.74,z:1.49,ry:Math.PI,tex:n,w:.68,h:.95});const s=tn({title:"ОБЪЯВЛЕНИЕ",subtitle:"ВНИМАНИЕ",header:"АДМИНИСТРАЦИЯ",lines:["Просьба соблюдать тишину.","За оставленные вещи администрация ответственности не несёт.","Курить на территории запрещено."],stamp:"СОГЛАСОВАНО",bg:"#c9c0a6"});qe({x:-5,y:1.74,z:1.49,ry:Math.PI,tex:s,w:.62,h:.86});const r=[{x:-9.15,y:1.86,seed:3,label:"ПОЧЁТНАЯ ГРАМОТА"},{x:-8.6,y:1.86,seed:8,label:"ЛУЧШИЙ РАБОТНИК"},{x:-8.05,y:1.86,seed:5,label:"ВЕТЕРАН СЛУЖБЫ"}];for(const d of r){const f=V_(d.seed,d.label);qe({x:d.x,y:d.y,z:-1.49,ry:0,tex:f,w:.44,h:.56})}const a=tn({title:"ПРИ ПОЖАРЕ",subtitle:"ЗВОНИТЬ 101",header:"ПАМЯТКА",bg:"#b9483a",fg:"#f6ecd8",accent:"#2a1512",lines:["Сохраняйте спокойствие.","Не пользуйтесь лифтом.","Покиньте здание по указателям.","Точка сбора — у главного входа."]});qe({x:-4.5,y:1.74,z:-1.49,ry:0,tex:a,w:.62,h:.86});const o=tn({title:"ТЕЛЕФОН ДОВЕРИЯ",subtitle:"КРУГЛОСУТОЧНО",header:"ПРАВОВАЯ ПОМОЩЬ",lines:["Если ваши права нарушены — звоните.","Консультации бесплатно.","Анонимность гарантируется."],stamp:"13",bg:"#c9c0a6"});qe({x:2.45,y:1.74,z:-1.49,ry:0,tex:o,w:.62,h:.86});const l=tn({title:"ПЛАН ЭВАКУАЦИИ",subtitle:"КОРПУС №1",header:"ПРИ ПОЖАРЕ",lines:["Главный вход — вестибюль.","Запасной выход — склад.","Не создавайте панику."],bg:"#d6ccb2"});qe({x:8.65,y:1.74,z:-1.49,ry:0,tex:l,w:.68,h:.92});const c=new Dt;c.position.set(1.85,1.52,1.48),st.add(c),Z(c,.24,.32,.09,O.dark,0,0,0),Z(c,.3,.075,.1,O.black,0,.1,-.07),Z(c,.28,.06,.11,O.black,0,-.13,-.065),ke(c,.022,.022,.26,O.black,-.12,-.02,-.075,8);for(let d=0;d<5;d++)ke(c,.018,.018,.022,O.metalLight,.045+d*.032,-.02,-.06,8,{rz:Math.PI/2});In.lampMat=new At({color:5575952,emissive:16726818,emissiveIntensity:.2,roughness:.4});const u=new Xt(new je(.02,10,8),In.lampMat);u.position.set(.085,.105,-.06),c.add(u);const h=vr([{text:"ВНУТРЕННЯЯ СВЯЗЬ",size:20,gap:0},{text:"снять трубку",size:15,color:"#d9a55b",gap:0}],{width:256,height:80,bg:"#d5cbb3",fg:"#26221b",border:"#8c7a5c",titleSize:20});xs(st,.3,.11,h,2.58,1.62,1.497,Math.PI,{roughness:.7}),xs(st,.24,.32,te.paperSheet,2.58,1.32,1.498,Math.PI,{roughness:.9})}function Rc(i,t,e,n,s=0,r=O.rug){const a=new Xt(new Sn(e,n),r);return a.rotation.x=-Math.PI/2,a.rotation.z=s,a.position.set(i,.011,t),a.receiveShadow=!0,st.add(a),a}function c1(){Rc(-7.15,4.35,2.9,1.9,.02),Th({x:-8.25,z:7.14,w:2.5,d:.62,topY:.78,mat:O.woodDark,drawerMat:O.wood,faceZ:-1}),Cc(-7.15,.78,7.16,Math.PI),ur(-8.86,7.08,.786,.14),ps(-8.2,.78,7.04,10115900),Ah({x:-4.46,z:4.55,len:2.3,across:"z",topY:.48}),cr({x:-7.15,z:7.695,y:1.94,w:1.7,h:1.35,ry:Math.PI,bars:!0});const i=tn({title:"РЕЖИМ РАБОТЫ",subtitle:"РАЙОННЫЙ ТЦК",header:"ИНФОРМАЦИЯ",lines:["Пн–Пт: 08:00 – 17:00","Обед: 12:00 – 13:00","Сб: 08:00 – 13:00","Вс: выходной","Приём граждан ведётся строго по записи."],stamp:"УТВЕРЖДЕНО"});qe({x:-9.895,y:1.76,z:4.1,ry:Math.PI/2,tex:i,w:.74,h:1.02});const t=tn({title:"ПРАВИЛА ПОВЕДЕНИЯ",subtitle:"НА ТЕРРИТОРИИ ТЦК",header:"ПАМЯТКА",lines:["Соблюдайте тишину.","Не покидайте комнату ожидания без разрешения.","Курение и распитие запрещены.","Телефон внутренней связи — в коридоре."],stamp:"ОЗНАКОМЛЕН",bg:"#cfc4aa"});qe({x:-8.95,y:1.72,z:1.705,ry:0,tex:t,w:.64,h:.88}),on(-8.15,4.3,.45),on(-6.05,4.55,-.5),on(-8.45,5.85,2.25),on(-5.55,6.15,-1.15),ii({x:-7.2,z:4.6,color:16767398,intensity:17,distance:9.2,mode:"weak",seed:1.3})}function u1(){let i=11;for(const e of[2.75,4,5.25,6.5])Ch({x:-3.64,z:e,across:"z",len:1.15,depth:.62,h:1.95,seed:i++});for(const e of[2.9,3.8,4.7,5.6])a1(1.62,e,-1,1.32);Hr({x:.85,z:6.62,w:1.85,d:.76,topY:.78,topMat:O.woodDark,legMat:O.woodDark}),Rh(.2,.78,6.58),ps(1.6,.78,6.48,5204565),ur(-.15,6.66,.786,-.2,.26,.34),Hr({x:-2.1,z:6.35,w:1.1,d:.7,topY:.76,topMat:O.wood,legMat:O.woodDark}),ur(-2.1,6.35,.766,.35,.24,.32),cr({x:-2.45,z:7.695,y:1.96,w:1.2,h:1.28,ry:Math.PI,bars:!0}),cr({x:.45,z:7.695,y:1.96,w:1.2,h:1.28,ry:Math.PI,bars:!0}),on(0,5.72,.3),on(-2.15,5.45,.05),on(-1.5,2.4,2.2);const t=tn({title:"АРХИВ",subtitle:"ФОНД №13",header:"ХРАНЕНИЕ ДОКУМЕНТОВ",lines:["Выдача дел — только под подпись.","Копирование запрещено.","Ключ от замка — у дежурного.","Электронный замок: код в памятке."],bg:"#c7bda3"});qe({x:-2.9,y:1.74,z:1.705,ry:0,tex:t,w:.62,h:.86}),ii({x:-1,z:4.65,color:13162720,intensity:13,distance:8.6,mode:"flicker",seed:4.1})}function d1(){Rc(6.2,4.2,4.6,3.4,0,O.rug),n1({x:6.4,z:7.12,w:6.4,d:.5,topY:.92,faceZ:-1}),o1(7.05,.92,7.14),ps(5.25,.92,7.12,13222058),ps(7.6,.92,7.1,6060682),Z(st,.36,.5,.34,O.metalDark,8.9,1.17,7.12,1),Z(st,.28,.08,.05,O.metalLight,8.9,1.32,6.93,.8),Z(st,.25,.2,.02,O.black,8.9,1.1,6.94,0,{cast:!1}),Hr({x:5,z:4.15,w:1.5,d:.95,topY:.76,topMat:O.woodLight,legMat:O.metalDark}),Hr({x:8.2,z:4.9,w:1.5,d:.95,topY:.76,topMat:O.woodLight,legMat:O.metalDark}),ps(4.55,.76,3.95,13682349),ps(8.75,.76,5.05,9194042),ur(8.05,4.85,.766,.25,.24,.32),Z(st,.66,1.7,.66,O.white,2.45,.85,2.6,1.2),Z(st,.035,1.58,.58,O.metalLight,2.79,.86,2.6,1),Z(st,.04,.34,.035,O.metal,2.83,1.05,2.82),dn(2.45,2.6,.7,.7,1.7,{cover:!0,sight:!0}),cr({x:4.1,z:7.695,y:1.96,w:1.3,h:1.3,ry:Math.PI,bars:!1}),on(3.85,4.15,1.57),on(6.12,4.2,-1.57),on(5,3.2,.05),on(8.2,3.9,0),on(8.4,5.9,3.14),on(6.9,4.95,1.4);const i=tn({title:"МЕНЮ БУФЕТА",subtitle:"ГОРЯЧЕЕ · ВЫПЕЧКА · ЧАЙ",header:"СТОЛОВАЯ №1",lines:["Борщ — 45 р.","Котлета с пюре — 90 р.","Чай чёрный — 15 р.","Кофе из аппарата — 40 р.","Компот — 20 р."],stamp:"ЦЕНЫ",bg:"#d6c8a4"});qe({x:9.895,y:1.74,z:4.35,ry:-Math.PI/2,tex:i,w:.66,h:.92});const t=tn({title:"ГОСТЯМ",subtitle:"ПРИЯТНОГО АППЕТИТА",header:"БУФЕТ",lines:["Посуду возвращайте на стойку.","Не занимайте столы надолго.","Администрация вправе отказать в обслуживании."],bg:"#c9bfa5"});qe({x:9.2,y:1.74,z:1.705,ry:0,tex:t,w:.58,h:.8}),ii({x:6.2,z:4.7,color:16767398,intensity:21,distance:9.6,mode:"steady",seed:6.6}),ii({x:6.4,z:6.7,color:16769204,intensity:9,distance:6.5,mode:"weak",seed:3.3})}function h1(){Th({x:-6.6,z:-6.95,w:2,d:.68,topY:.78,mat:O.woodDark,drawerMat:O.wood,faceZ:1}),Cc(-7.2,.78,-7.02,0),Rh(-5.85,.78,-7),ur(-5.95,-6.9,.786,-.1,.24,.32),Z(st,.26,.16,.16,O.dark,-6.55,.86,-7),Z(st,.02,.16,.02,O.metalLight,-6.45,1.02,-7,0,{rz:-.3}),i1({x:-9.63,zList:[-3.2,-4,-4.8,-5.6],faceX:1,accent:2});const i=new Dt;st.add(i),ke(i,.035,.05,1.85,O.woodDark,-4.55,.93,-2.35,10),ke(i,.24,.26,.05,O.woodDark,-4.55,.03,-2.35,14),Z(i,.72,.55,.2,O.fabricGreen,-4.72,1.32,-2.35,1),Z(i,.34,.9,.16,O.fabricBrown,-4.32,1,-2.36,1),dn(-4.6,-2.35,.6,.6,1.85,{cover:!1,sight:!1}),cr({x:-9.895,z:-6.6,y:1.96,w:1.15,h:1.2,ry:Math.PI/2,bars:!0}),on(-6.5,-5.8,.2,"metal");const t=tn({title:"УГОЛОК ПРАВДЫ",subtitle:"СМЕНА · ОХРАНА",header:"ДЕЖУРНАЯ ЧАСТЬ",lines:["График дежурств на неделю.","Инструктаж проводится ежедневно в 02:00.","Ключи от служебных помещений — в шкафчике.","Забытые вещи сдавать в канцелярию."],stamp:"СЕКРЕТНО",bg:"#c3b99f"});qe({x:-4.9,y:1.74,z:-7.705,ry:0,tex:t,w:.66,h:.92});const e=tn({title:"ПОРЯДОК ОБХОДА",subtitle:"МАРШРУТ №2",header:"ИНСТРУКЦИЯ",lines:["Коридор — вестибюль — буфет.","Проверять двери архива и склада.","Подозрительных лиц задерживать.","Телефон внутренней связи не покидать без нужды."],bg:"#cfc4aa"});qe({x:-8.7,y:1.74,z:-1.705,ry:Math.PI,tex:e,w:.62,h:.86}),ii({x:-7,z:-4.6,color:12570836,intensity:12,distance:8.4,mode:"weak",seed:8.4})}function f1(){let i=31;for(const l of[-3,-4.3,-5.6])Ch({x:1.56,z:l,across:"z",len:1.18,depth:.62,h:1.95,seed:i++});Lr({x:-3.15,z:-3,w:.95,h:.82,d:.95,seed:1}),Lr({x:-3.25,z:-3.05,w:.64,h:.54,d:.64,yBase:.82,collide:!1,seed:2}),Lr({x:-3.32,z:-4.3,w:.82,h:.7,d:.82,seed:3}),Lr({x:.35,z:-6.75,w:1,h:.85,d:.82,seed:4}),Lr({x:.3,z:-6.7,w:.66,h:.5,d:.6,yBase:.85,collide:!1,seed:2});const t=O.rust;ke(st,.29,.3,.9,t,.85,.45,-2.35,16),ke(st,.28,.29,.88,O.metalDark,.2,.44,-2.3,16),dn(.52,-2.32,1.2,.65,.9,{cover:!0,sight:!1}),ke(st,.3,.31,.92,t,-3.45,.46,-6.55,16),ke(st,.29,.3,.9,O.metalDark,-2.8,.45,-6.75,16),dn(-3.12,-6.65,1.35,.7,.92,{cover:!0,sight:!1}),Z(st,.98,2.15,.08,O.doorMetal,-1,1.075,-7.76,1.2),Z(st,.78,.72,.02,O.metalDark,-1,1.5,-7.71,.9,{cast:!1}),Z(st,.78,.72,.02,O.metalDark,-1,.58,-7.71,.9,{cast:!1}),Z(st,.72,.06,.07,O.metalLight,-1,1.02,-7.66),Z(st,.07,.22,.07,O.metalLight,-1.32,1.02,-7.64),Z(st,.07,.22,.07,O.metalLight,-.68,1.02,-7.64);const e=vr([{text:"ЗАПАСНЫЙ ВЫХОД",size:34,gap:0}],{width:420,height:96,bg:"#10261a",fg:"#8df0b0",border:"#3f9b62",accent:"#8df0b0",titleSize:34,grunge:!1});xs(st,.86,.2,e,-1,2.56,-7.7,0,{roughness:.5,emissive:6750112,emissiveIntensity:.8,emissiveMap:e});const n=new ws(6480015,2.4,4.5,2);n.position.set(-1,2.3,-6.9),st.add(n);const s=new Dt;s.position.set(-2.9,1.66,-7.7),st.add(s),Z(s,1.36,1.18,.06,O.metalDark,0,0,-.01),xs(s,1.2,1.02,te.windowNight2,0,0,.026,0,{roughness:.25,emissive:10467032,emissiveIntensity:.42,emissiveMap:te.windowNight2});const r=O.woodLight;Z(s,1.55,.13,.045,r,0,.3,.075,1,{rz:.06}),Z(s,1.55,.13,.045,r,0,-.02,.075,1,{rz:-.05}),Z(s,1.55,.13,.045,O.wood,0,-.33,.075,1,{rz:.08});const a=new Xt(new Sn(.34,.3),new Ji({color:10405085,transparent:!0,opacity:.32}));a.position.set(.18,.05,.055),s.add(a);const o=tn({title:"СКЛАД №2",subtitle:"МАТЕРИАЛЬНЫЕ ЦЕННОСТИ",header:"ОПИСЬ",lines:["Стеллаж А — архивные коробки.","Стеллаж Б — канцелярия.","Ящик 13 — ветошь.","Окно не вскрывать: заколочено по распоряжению."],bg:"#c5bba1"});qe({x:-.35,y:1.74,z:-1.705,ry:Math.PI,tex:o,w:.62,h:.86}),ii({x:-1,z:-4.7,color:14078136,intensity:11,distance:8.2,mode:"flicker",seed:9.7})}function p1(){Rc(6,-4.4,4.4,3.2,0,O.rug);const i=new Dt;i.position.set(6,0,-7.75),st.add(i);for(const s of[-.44,.44]){Z(i,.82,2.3,.07,O.metalDark,s,1.15,0,1),Z(i,.84,.42,.09,O.metalDark,s,.23,.01,1),Z(i,.84,.12,.09,O.metalDark,s,2.24,.01,1);const r=new At({map:te.streetNight,emissiveMap:te.streetNight,emissive:12374271,emissiveIntensity:.72,roughness:.2,metalness:.15}),a=new Xt(new Sn(.66,1.5),r);a.position.set(s,1.42,.045),i.add(a),Z(i,.62,.055,.06,O.metalLight,s,1.05,.08),Z(i,.05,.32,.06,O.metalLight,s-(s<0?-.26:.26),1.05,.085),Z(i,.85,.36,.02,O.metal,s,.42,.045,.9)}Z(i,1.86,.12,.12,O.metalDark,0,2.34,0);const t=vr([{text:"ВЫХОД · ГЛАВНЫЙ ВХОД",size:36,gap:0}],{width:512,height:96,bg:"#10261a",fg:"#9df5b8",border:"#3f9b62",titleSize:36,grunge:!1});xs(st,1.2,.23,t,6,2.66,-7.7,0,{roughness:.5,emissive:6750112,emissiveIntensity:.85,emissiveMap:t});const e=new ws(9416959,6.5,8.5,2);e.position.set(6,1.7,-6.9),st.add(e),Hr({x:8.85,z:-2.95,w:1.7,d:.82,topY:.78,topMat:O.woodDark,legMat:O.metalDark}),Z(st,1.66,.68,.05,O.woodDark,8.85,.38,-2.62,1.2),Cc(8.6,.78,-2.9,0),ps(9.3,.78,-2.9,9194042),ur(9.15,-3.05,.786,.3,.22,.3),on(8.95,-3.75,.05,"metal"),Ah({x:9.5,z:-5.85,len:2.2,across:"z",topY:.48}),r1(2.65,-6.85,1.15);const n=tn({title:"ИНФОРМАЦИОННЫЙ СТЕНД",subtitle:"КОРПУС №1",header:"РАЙОННЫЙ ТЦК",lines:["Приём граждан: 08:00 – 17:00","Перерыв: 12:00 – 13:00","Телефон доверия: 0-800-13-13","Порядок обжалования — на сайте."],bg:"#c8bea4"});qe({x:9.895,y:1.76,z:-4.3,ry:-Math.PI/2,tex:n,w:.68,h:.94}),ii({x:6.1,z:-4.5,color:15782560,intensity:14,distance:9.2,mode:"weak",seed:12.1})}const m1=[{key:"paperclip",item:"paperclip",x:-7.55,z:7.08,surface:.786,scale:.2,rotY:.6},{key:"flashlight_broken",item:"flashlight_broken",x:-4.46,z:5.2,surface:.482,scale:.32,rotY:1.2,rotZ:.1},{key:"battery",item:"battery",x:.42,z:6.55,surface:.786,scale:.17,rotY:.4,rotX:.2},{key:"dossier",item:"dossier",x:1.3,z:6.6,surface:.786,scale:.36,rotY:-.3},{key:"pass_blank",item:"pass_blank",x:1.62,z:3.8,surface:1.362,scale:.26,rotY:.2},{key:"screwdriver",item:"screwdriver",x:4.25,z:7.12,surface:.926,scale:.3,rotY:1.35,rotZ:.06},{key:"ink_pad",item:"ink_pad",x:5.65,z:7.1,surface:.926,scale:.25,rotY:.15},{key:"stamp",item:"stamp",x:5.35,z:4.15,surface:.766,scale:.22,rotY:-.4},{key:"crowbar",item:"crowbar",x:-3.1,z:-2.98,surface:.826,scale:.56,rotY:.8,rotZ:.15}];function g1(){m1.forEach((i,t)=>{const e=new Dt;st.add(e);const n=wc(i.item);n.scale.setScalar(i.scale),n.rotation.set(i.rotX||0,0,i.rotZ||0),n.updateMatrixWorld(!0);const s=new Ki().setFromObject(n);n.position.set(-(s.min.x+s.max.x)/2,-s.min.y+.004,-(s.min.z+s.max.z)/2),n.traverse(l=>{l.isMesh&&(l.castShadow=!0,l.receiveShadow=!0)}),e.add(n);const r=s.max.y-s.min.y,a=new Zv(new ah({map:te.dust,color:16767392,transparent:!0,opacity:.3,depthWrite:!1,blending:tr}));a.scale.setScalar(Math.max(.32,i.scale*1.9)),a.position.set(0,r*.55+.08,0),e.add(a),e.position.set(i.x,i.surface,i.z),e.rotation.y=i.rotY||0;const o={...i,wrapper:e,model:n,halo:a,height:r,taken:!1,phase:t*1.37,baseRot:i.rotY||0,spin:.22};bh.push(o),_i({pos:new T(i.x,i.surface+.16,i.z),radius:2.05,enabled:()=>!o.taken,prompt:()=>({action:"Взять",target:$e[i.item].name}),act:()=>V1(o)})})}function Ph(i,t){t?(i.wrapper.parent||st.add(i.wrapper),i.taken=!1):(i.wrapper.parent&&st.remove(i.wrapper),i.taken=!0)}const Gi={points:null,vel:null,count:0,base:null};function v1(){const t=new Float32Array(1680),e=new Float32Array(560*3),n=Ec(7711);for(let o=0;o<560;o++)t[o*3]=-9.6+n()*19.2,t[o*3+1]=.15+n()*2.7,t[o*3+2]=-7.4+n()*14.8,e[o*3]=(n()-.5)*.045,e[o*3+1]=-.008+n()*.02,e[o*3+2]=(n()-.5)*.045;const s=new fn;s.setAttribute("position",new Un(t,3));const r=new lh({map:te.dust,color:14272934,size:.062,sizeAttenuation:!0,transparent:!0,opacity:.5,depthWrite:!1,blending:tr}),a=new Kv(s,r);a.frustumCulled=!1,a.renderOrder=5,st.add(a),Gi.points=a,Gi.vel=e,Gi.count=560,Gi.base=t}function $l(i,t){if(!Gi.points)return;const e=Gi.points.geometry.attributes.position,n=e.array,s=Gi.vel,r=Gi.count;for(let a=0;a<r;a++){const o=a*3;n[o]+=(s[o]+Math.sin(t*.37+a*.61)*.022)*i,n[o+1]+=(s[o+1]+Math.cos(t*.23+a)*.008)*i,n[o+2]+=(s[o+2]+Math.cos(t*.31+a*.37)*.022)*i,n[o]<-9.9?n[o]=9.9:n[o]>9.9&&(n[o]=-9.9),n[o+2]<-7.7?n[o+2]=7.7:n[o+2]>7.7&&(n[o+2]=-7.7),n[o+1]<.05?n[o+1]=2.85:n[o+1]>2.9&&(n[o+1]=.1)}e.needsUpdate=!0}const _1=[{id:"waiting",x:-7,z:1.6,openDir:1,label:"КОМНАТА ОЖИДАНИЯ",mat:O.doorWood},{id:"archive",x:-1,z:1.6,openDir:1,label:"АРХИВ",locked:!0,lockType:"keypad",mat:O.doorGreen},{id:"break",x:6,z:1.6,openDir:1,label:"БУФЕТ",mat:O.doorWood},{id:"duty",x:-7,z:-1.6,openDir:-1,label:"ДЕЖУРКА",mat:O.doorGreen},{id:"storage",x:-1,z:-1.6,openDir:-1,label:"СКЛАД",locked:!0,lockType:"key",metal:!0},{id:"hall",x:6,z:-1.6,openDir:-1,label:"ВЕСТИБЮЛЬ",mat:O.doorWood}];let ti=null;function x1(){J_();for(const i of _1)j_(i),Q_(i.label,i.x,i.z,i.z>0?-1:1,1.05,.22,2.55);l1(),c1(),u1(),d1(),h1(),f1(),p1(),ii({x:-6.5,z:0,color:16768942,intensity:27,distance:11.5,mode:"steady",shadow:!0,cone:!0,seed:.7,coneOpacity:.16}),ii({x:.2,z:0,color:16769976,intensity:24,distance:11,mode:"flicker",cone:!0,seed:2.9,coneOpacity:.15}),ii({x:6.8,z:0,color:16768942,intensity:25,distance:11.5,mode:"steady",shadow:!0,cone:!0,seed:5.3,coneOpacity:.16}),ti=gh({visitor:!0,scarf:!0,hasFlashlight:!1,coat:4932153,pants:2762274,skin:1}),ti.group.position.set(8.05,0,7.48),ti.group.rotation.y=0,st.add(ti.group),g1(),v1()}function Lh(){return{enteredCorridor:!1,archiveOpen:!1,storageOpen:!1,lockerOpened:!1,phoneAnswered:!1,phoneRang:!1,flashlightOn:!1,hadFlashlight:!1,hadDossier:!1,hadPass:!1,hadBlank:!1,usedBypass:!1,mainTried:!1}}function oo(){return{inv:[],selectedId:null,flags:Lh(),pickupsTaken:{},player:{...an},time:0,minutes:137,noiseCount:0,detections:0,phoneTimer:16,docRead:{},visited:{waiting:!0},itemsCollected:0}}let L=oo(),Si=0,dr=Br[0],jr=null,gs="",Vn=0,kr=0,tl=26;const k={pos:new T(an.x,0,an.z),yaw:an.yaw,pitch:an.pitch,vel:new T,crouched:!1,eye:1.68,bob:0,bobAmp:0,swayX:0,swayY:0,stamina:1,sprinting:!1,moving:!1,speed:0,stepDist:0,hidden:!1,surface:"tile",sprintLock:!1,noisePulse:0},si=S_();si.position.set(0,0,0);si.visible=!1;ze.add(si);const ue={beam:new bc(16773332,0,19,.48,.55,1.5),target:new Re,cone:null,coneMat:null,base:62,on:!1};ue.beam.position.set(.22,-.16,-.05);ue.target.position.set(.18,-.2,-6);ze.add(ue.beam);ze.add(ue.target);ue.beam.target=ue.target;ue.beam.castShadow=!0;ue.beam.shadow.mapSize.set(1024,1024);ue.beam.shadow.bias=-7e-4;ue.beam.shadow.camera.near=.25;ue.beam.shadow.camera.far=24;ue.beam.visible=!1;ue.coneMat=new Ji({map:Eh,color:16771268,transparent:!0,opacity:.055,blending:tr,depthWrite:!1,side:vn,fog:!1});ue.cone=new Xt(new Jr(1.25,6.5,24,1,!0),ue.coneMat);ue.cone.rotation.x=Math.PI/2;ue.cone.position.set(.2,-.17,-3.22);ue.cone.visible=!1;ue.cone.renderOrder=4;ze.add(ue.cone);function fd(i,t,e){for(let n=0;n<or.length;n++){const s=or[n];if(!(s.active&&!s.active())&&i+e>s.minX&&i-e<s.maxX&&t+e>s.minZ&&t-e<s.maxZ)return!0}return!1}function Zl(i,t,e,n){if(t){const s=i.x+t;fd(s,i.z,n)||(i.x=s)}if(e){const s=i.z+e;fd(i.x,s,n)||(i.z=s)}}function hn(i,t){const e=i-k.pos.x,n=t-k.pos.z,s=Math.hypot(e,n)||1,r=Math.cos(k.yaw),a=-Math.sin(k.yaw);return Xe((e*r+n*a)/s,-1,1)}function Dh(i){return hn(i.x,i.z)}function hr(i,t=14){const e=Math.hypot(i.x-k.pos.x,i.z-k.pos.z);return Xe(1-e/t,0,1)}const y1=[{name:"Охранник",seed:1.7,speed:1.12,chaseSpeed:2.95,loop:!1,torch:27,model:{coat:3555898,pants:2238502,skin:0,cap:!0,capColor:2897967,hasFlashlight:!0,sleeveStripe:!0},patrol:[[4.8,.3,2.2],[.4,-.32,.9],[-3.4,.28,1.2],[-7,.55,.7],[-7,2.75,.9],[-8.5,4.15,2.4]]},{name:"Второй охранник",seed:4.4,speed:1.08,chaseSpeed:2.85,loop:!0,torch:24,model:{coat:3882058,pants:2040102,skin:2,cap:!1,hasFlashlight:!0,sleeveStripe:!0},patrol:[[4.3,-3.1,2.2],[7,-4.4,1.4],[5.3,-6.3,2.6],[3.6,-5,1.4]]}];class M1{constructor(t){this.cfg=t,this.name=t.name,this.rig=gh(t.model),st.add(this.rig.group),this.torch=new bc(16773328,t.torch??24,11.5,.46,.62,1.7),this.torch.position.set(.27,1.36,-.3),this.torch.target.position.set(.27,1.08,-6.5),this.rig.group.add(this.torch),this.rig.group.add(this.torch.target),this.pos=new T,this.lastSeen=new T,this.reset()}reset(){const t=this.cfg.patrol[0];this.pos.set(t[0],0,t[1]),this.wp=1%this.cfg.patrol.length,this.dir=1,this.wait=.5,this.scanBase=0,this.scanTime=0;const e=this.cfg.patrol[this.wp];this.yaw=Math.atan2(-(e[0]-t[0]),-(e[1]-t[1])),this.scanBase=this.yaw,this.state="patrol",this.awareness=0,this.lostTimer=0,this.searchTimer=0,this.suspAlert=!1,this.lastSeen.set(this.pos.x,0,this.pos.z),this.animSpeed=0,this.catchTimer=0,this.stepDist=0,this.searchArrived=!1,this.searchBase=0,this.searchTime=0,this.rig.group.position.set(this.pos.x,0,this.pos.z),this.rig.group.rotation.y=this.yaw,this.rig.body.rotation.set(0,0,0),this.rig.head.rotation.set(0,0,0)}advanceWp(){const t=this.cfg.patrol.length;this.cfg.loop?this.wp=(this.wp+1)%t:((this.wp+this.dir>=t||this.wp+this.dir<0)&&(this.dir=-this.dir),this.wp=(this.wp+this.dir+t)%t)}voice(){rt.voiceBlip(.55+this.cfg.seed%1,Dh(this.pos),.26)}startChase(){this.state!=="chase"&&(this.state="chase",this.awareness=1,this.lostTimer=0,this.catchTimer=0,L.detections++,rt.detectStinger(),Pe("Вас заметили! Уходите от охраны и ломайте линию видимости.","bad","alert"),jl(this.name.toUpperCase(),"Стоять! Не двигаться!",2.2),this.voice())}openNearbyDoors(t,e){for(const n of _r){if(!n.unlocked||n.target===1)continue;const s=n.x-this.pos.x,r=n.z-this.pos.z,a=Math.hypot(s,r);if(a>1.34||(s*t+r*e)/(a||1)<.2&&a>.75)continue;n.target=1,n.autoClose=3.4;const l=hr({x:n.x,z:n.z},15);l>.05&&rt.doorCreak({pan:hn(n.x,n.z),volume:.5*l})}}moveToward(t,e,n,s){const r=t-this.pos.x,a=e-this.pos.z,o=Math.hypot(r,a);if(o<.16)return this.animSpeed=gn(this.animSpeed,0,9,s),!0;const l=r/o,c=a/o,u=Math.atan2(-l,-c),h=this.state==="chase"?9:4.4;this.yaw=ud(this.yaw,u,s*h),this.openNearbyDoors(l,c);const d=Math.abs(xh(this.yaw,u))>1.25?.35:1,f=Math.min(o,n*s*d),g=this.pos.x,v=this.pos.z;Zl(this.pos,l*f,c*f,.29);let m=Math.hypot(this.pos.x-g,this.pos.z-v);m<f*.3&&(Zl(this.pos,-c*f*.85,l*f*.85,.29),m=Math.hypot(this.pos.x-g,this.pos.z-v)),this.animSpeed=m>2e-4?m/s:0,this.stepDist+=m;const p=this.state==="chase"?.92:.7;if(this.stepDist>p){this.stepDist=0;const y=hr({x:this.pos.x,z:this.pos.z},16);y>.03&&rt.footstep("tile",{volume:.45*y+.04,pan:hn(this.pos.x,this.pos.z),sprint:this.state==="chase"})}return!1}faceToward(t,e,n,s){const r=t-this.pos.x,a=e-this.pos.z;Math.abs(r)+Math.abs(a)<.001||(this.yaw=ud(this.yaw,Math.atan2(-r,-a),n*s))}update(t,e){if(qt!=="playing"||bt||L.flags.ended)return;const n=k.pos.x,s=k.pos.z,r=n-this.pos.x,a=s-this.pos.z,o=Math.hypot(r,a)||1e-4,l=-Math.sin(this.yaw),c=-Math.cos(this.yaw),u=(r*l+a*c)/o,h=Math.cos(this.state==="chase"?1:.66);let d=8.4;k.crouched&&(d*=.64),k.sprinting&&(d*=1.06),k.flashlightOn&&(d=Math.max(d,13.5)),k.hidden&&(d*=.22);const f=u>h||o<1.75,g=Qo(this.pos.x,this.pos.z,n,s,k.crouched);let v=o<d&&f&&!g;if(o<1.25&&!Qo(this.pos.x,this.pos.z,n,s,!1)&&(v=!0),v){let y=.5+Xe(1-o/d)*1.5;k.flashlightOn&&(y+=.55),k.sprinting&&(y+=.3),k.crouched&&(y-=.22),this.state==="chase"?y=2.4:this.state==="search"&&(y+=.4),y=Math.max(.18,y),this.awareness=Xe(this.awareness+y*t),this.lastSeen.set(n,0,s),this.lostTimer=0}else{const p=this.state==="chase"?.1:this.state==="search"||this.state==="suspicious"?.2:.38;this.awareness=Xe(this.awareness-p*t),this.lostTimer+=t}switch(this.state!=="chase"&&this.awareness>=1?this.startChase():this.state==="patrol"||this.state==="return"?this.awareness>.4&&(this.state="suspicious",this.lostTimer=0,this.suspAlert=!0):this.state==="suspicious"?(this.lostTimer>4.2||this.awareness<=.06)&&(this.state="return"):this.state==="search"&&(this.searchTimer-=t,this.searchTimer<=0&&(this.state="return",this.awareness=.12)),this.state==="chase"&&this.lostTimer>2.2&&(this.state="search",this.searchTimer=5.5,this.searchArrived=!1,this.lostTimer=0),this.state){case"patrol":{if(this.wait>0)this.wait-=t,this.scanTime+=t,this.yaw=this.scanBase+Math.sin(this.scanTime*1.35+this.cfg.seed)*.5,this.animSpeed=gn(this.animSpeed,0,8,t);else{const p=this.cfg.patrol[this.wp];this.moveToward(p[0],p[1],this.cfg.speed,t)&&(this.wait=p[2]??1.8,this.scanBase=this.yaw,this.scanTime=0,this.advanceWp())}break}case"suspicious":{this.suspAlert&&(this.suspAlert=!1,this.voice()),Math.hypot(this.lastSeen.x-this.pos.x,this.lastSeen.z-this.pos.z)>2.1?this.moveToward(this.lastSeen.x,this.lastSeen.z,.78,t):(this.faceToward(this.lastSeen.x,this.lastSeen.z,t,4.2),this.animSpeed=gn(this.animSpeed,0,8,t));break}case"search":{this.searchArrived?(this.searchTime+=t,this.yaw=this.searchBase+Math.sin(this.searchTime*1.6+this.cfg.seed)*.95,this.animSpeed=gn(this.animSpeed,0,8,t)):this.moveToward(this.lastSeen.x,this.lastSeen.z,1.8,t)&&(this.searchArrived=!0,this.searchBase=this.yaw,this.searchTime=0);break}case"return":{const p=this.cfg.patrol[this.wp];this.moveToward(p[0],p[1],this.cfg.speed*1.08,t)&&(this.state="patrol",this.wait=.5,this.scanBase=this.yaw,this.scanTime=0,this.advanceWp());break}case"chase":{const p=v?n:this.lastSeen.x,y=v?s:this.lastSeen.z;this.moveToward(p,y,this.cfg.chaseSpeed,t)&&!v&&(this.yaw+=Math.sin(e*6+this.cfg.seed)*t*2.4,this.animSpeed=gn(this.animSpeed,0,8,t)),o<1.15&&!Qo(this.pos.x,this.pos.z,n,s,!1)?this.catchTimer+=t:this.catchTimer=Math.max(0,this.catchTimer-t*2),this.catchTimer>.3&&$r("caught");break}}this.rig.group.position.set(this.pos.x,0,this.pos.z),this.rig.group.rotation.y=this.yaw,w_(this.rig,t,this.animSpeed,{lookYaw:0,lookPitch:0});const m=this.cfg.torch??24;this.torch.intensity=m*(.92+.08*Math.sin(e*21+this.cfg.seed)+(this.state==="chase"?.12:0)),this.torch.color.setHex(this.state==="chase"?16765120:16773328)}onNoise(t,e,n){if(qt!=="playing"||L.flags.ended)return;const s=Math.hypot(t-this.pos.x,e-this.pos.z);if(s>n)return;if(this.state==="chase"){this.lastSeen.set(t,0,e),this.lostTimer=0;return}const r=.34*(1-s/n*.5);this.awareness=Xe(this.awareness+r),this.state!=="search"&&(this.lastSeen.set(t+(Bi()-.5)*.6,0,e+(Bi()-.5)*.6),this.state!=="suspicious"&&this.awareness>.4&&(this.state="suspicious",this.lostTimer=0,this.suspAlert=!0))}}function Fn(i,t,e,n="noise"){if(!(qt!=="playing"||bt||L.flags.ended)){for(const s of lr)s.onNoise(i,t,e);k.noisePulse=Math.min(1,k.noisePulse+.25),L.noiseCount++}}ys.onImpact=(i,t,e)=>{const n=Dh(e),s=Xe(1-Math.hypot(e.x-k.pos.x,e.z-k.pos.z)/13,.05,1);rt.impact(i.kind||"wood",Xe(t*.55,.2,1.3),n,s)};ys.onNoise=(i,t,e)=>{Fn(e.x,e.z,3.4+t*1.2,"impact")};function _i(i){const t={pos:i.pos.clone(),radius:i.radius??2,enabled:i.enabled||(()=>!0),prompt:i.prompt,act:i.act,priority:i.priority??0};return wh.push(t),t}const S1=j("app"),Pc=j("boot"),Vr=j("menu"),Lc=j("hud"),Dc=j("mobile-controls"),Ms=j("fade"),Ei=j("interact-prompt"),b1=j("prompt-action"),w1=j("prompt-target");j("prompt-key");const Ba=j("subtitle"),E1=j("subtitle-speaker"),T1=j("subtitle-text"),us=j("toasts"),Wi=j("autosave-indicator"),Gr=j("hidden-mask"),Wr=j("intro-caption"),Kl=j("quickbar"),A1=j("quickbar-label"),pd=j("objective-text"),el=j("location-name"),md=j("hud-time"),gd=j("menu-endings"),Ri=document.createElement("div");Ri.id="ending-root";Ri.className="hidden";S1.appendChild(Ri);function Be(i){return String(i??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t])}let vd=0;function Pe(i,t="info",e="info",n=4200){if(!us)return;for(;us.children.length>4;)us.removeChild(us.firstChild);const s=document.createElement("div");s.className=`toast ${t}`,s.innerHTML=`<span class="toast-icon">${ms(e)}</span><div>${Be(i)}</div>`,us.appendChild(s),setTimeout(()=>{s.classList.add("out"),setTimeout(()=>s.remove(),380)},n)}function Ic(){us&&(us.innerHTML="")}let Jl=0;function jl(i,t,e=3.2){Ba&&(E1.textContent=i||"",T1.textContent=t,Ba.classList.remove("hidden"),clearTimeout(Jl),Jl=setTimeout(()=>Ba.classList.add("hidden"),e*1e3))}function Uc(){clearTimeout(Jl),Ba.classList.add("hidden")}function Pi(){jr=null,gs="",Ei.classList.add("hidden")}function xn(i=1){si?.userData&&(si.userData.pulse=Math.max(si.userData.pulse||0,i))}let Dr=null,Ka=null;function Yt(i){return L.inv.includes(i)}function Qr(){Yt("flashlight")&&(L.flags.hadFlashlight=!0),Yt("dossier")&&(L.flags.hadDossier=!0),Yt("pass_blank")&&(L.flags.hadBlank=!0),Yt("pass")&&(L.flags.hadPass=!0)}function C1(i,{select:t=!1,silent:e=!1}={}){$e[i]&&(L.inv.push(i),(t||!L.selectedId)&&(L.selectedId=i),Qr(),e||rt.pickup())}function _d(i){const t=L.inv.indexOf(i);t>=0&&L.inv.splice(t,1),L.selectedId===i&&!Yt(i)&&(L.selectedId=L.inv[0]||null)}function lo(i){const t=si.userData.itemMount;if(i===Ka||(Dr&&(t.remove(Dr),Tc(Dr),Dr=null),Ka=i||null,!i||!$e[i]))return;const e=$e[i],n=wc(i);n.scale.setScalar(e.handScale||.28);const s=e.handRot||[0,0,0];n.rotation.set(s[0],s[1],s[2]),t.add(n),Dr=n}function Ja(i,t=!1){i&&!Yt(i)||(L.selectedId=i||null,lo(L.selectedId),Nc(),t||rt.uiClick(),xr())}function R1(i=1){if(!L.inv.length)return;let t=L.inv.indexOf(L.selectedId);t<0?t=0:t=(t+i+L.inv.length)%L.inv.length,Ja(L.inv[t])}function Nc(){if(!Kl)return;const i=[],t=L.inv.slice(0,10);for(let n=0;n<10;n++){const s=t[n];if(s){const r=$e[s],a=L.selectedId===s?" selected":"",o=(n+1)%10;i.push(`<button class="qslot${a}" type="button" data-item="${s}" title="${Be(r.name)}"><span class="qnum">${o}</span>${ms(r.icon)}</button>`)}else i.push('<div class="qslot empty"></div>')}Kl.innerHTML=i.join("");const e=L.selectedId&&$e[L.selectedId];A1.textContent=e?e.name.toUpperCase():L.inv.length?"ВЫБЕРИТЕ ПРЕДМЕТ":"РЮКЗАК ПУСТ"}function Fc(){Qr(),L.selectedId&&!Yt(L.selectedId)&&(L.selectedId=L.inv[0]||null),lo(L.selectedId),Nc(),Cn(),xr()}let _n=null,Xr=null,Ql="menu",ei=null,Xi=null,Ne=null,ln=null,qs=null,Ti={text:"",error:!1},Ht=null;function ai(){De.keys.clear(),De.sprintKey=!1,De.touchSprint=!1}function kc(){if(!($a||qt!=="playing"||bt||L.flags.ended)&&document.pointerLockElement!==mn)try{const i=mn.requestPointerLock?.();i&&typeof i.catch=="function"&&i.catch(()=>{})}catch{}}function Li(){if(document.pointerLockElement===mn)try{document.exitPointerLock()}catch{}}function ye(){bt&&(bt==="inventory"&&Yn(),bt=null,Mn.innerHTML="",_n=null,Xr=null,ei=null,Xi=null,ce=null,Pi(),en(),qt==="playing"&&!L.flags.ended&&kc())}function P1(){switch(bt){case"inventory":ye();break;case"map":case"howto":case"pause":case"keypad":case"settings":L1();break;case"confirm":ei?ei():ye();break;case"doc":ja();break;case"dialog":qr();break;default:ye()}}function L1(){bt==="settings"&&Ql==="pause"&&qt==="playing"&&!L.flags.ended?fr():ye()}const D1="1313",co={memo_duty:{kicker:"ДЕЖУРНАЯ ЧАСТЬ · ДЛЯ СЛУЖЕБНОГО ПОЛЬЗОВАНИЯ",title:"Памятка дежурному",stamp:"ДСП",body:`
      <p>Напоминаю порядок ночной смены и хранения ключей.</p>
      <h3>Кодовый замок архива</h3>
      <p>Код на текущую смену:</p>
      <div class="big-code">1313</div>
      <h3>Ключи и пропуска</h3>
      <ul>
        <li>Ключ от <span class="hl">запасного выхода</span> (он же ключ от склада) хранится в личном шкафчике №3 — крайний правый в ряду у западной стены.</li>
        <li>Замок шкафчика давно просит замены: открывается тонкой стальной скрепкой.</li>
        <li>Пропуск на выход действителен только с печатью канцелярии. Бланки и печать — в архиве.</li>
      </ul>
      <p class="hand-note">Свет в архиве мигает. Если лампа погасла — не стойте под ней.</p>`,sign:["Дежурный смены","ст. лейтенант Соколов"]},pass_blank:{kicker:"РАЙОННЫЙ ТЦК · ФОРМА №7",title:"Бланк пропуска",body:`
      <p>Пропуск на выход с территории объекта №13.</p>
      <table>
        <tr><th>Фамилия</th><td>______________________</td></tr>
        <tr><th>Цель выхода</th><td>служебная необходимость</td></tr>
        <tr><th>Отметка</th><td><span class="hl">печать канцелярии</span></td></tr>
      </table>
      <p>Без печати бланк недействителен. Печать канцелярии хранится в архиве вместе со штемпельной подушкой.</p>
      <p class="hand-note">Сначала намочите печать чернилами, затем заверьте бланк.</p>`},pass:{kicker:"РАЙОННЫЙ ТЦК · ПРОПУСК НА ВЫХОД",title:"Пропуск действителен",stamp:"ПРОПУСК",body:`
      <p>Предъявителю разрешён выход с территории объекта №13 через главный вход.</p>
      <table>
        <tr><th>Фамилия</th><td>служащий смены</td></tr>
        <tr><th>Печать</th><td>канцелярия · <span class="hl">синие чернила</span></td></tr>
        <tr><th>Действителен</th><td>до 06:00</td></tr>
      </table>
      <p>Охранник на входе лениво сверяет печать. Если не присматриваться — выглядит почти настоящим.</p>`,sign:["Канцелярия","подпись неразборчива"]},dossier:{kicker:"АРХИВ · ФОНД №13 · НЕ ВЫНОСИТЬ",title:"Папка «Компромат»",stamp:"КОПИЯ",body:`
      <p>В папке — копии платёжных поручений, рапортов и накладных за последние три года.</p>
      <ul>
        <li>Накладные на «хозяйственные нужды» с одинаковыми подписями.</li>
        <li>Рапорты о ночных выездах без номеров и без отметок в журнале.</li>
        <li>Платёжки на счета фирм-однодневок.</li>
      </ul>
      <p>За такую папку внутри здания благодарят, а вот снаружи — задают неудобные вопросы. Утром копии могут лечь на стол журналистам.</p>
      <p class="hand-note">С ней главный вход имеет смысл только при наличии пропуска. Без пропуска охрана заберёт и папку, и вас.</p>`}};function I1(i){const t=co[i];return`<div class="overlay doc-overlay" id="doc-overlay"><article class="paper">
    ${t.stamp?`<div class="paper-stamp">${Be(t.stamp)}</div>`:""}
    <div class="paper-kicker">${t.kicker}</div>
    <h2>${Be(t.title)}</h2>
    <div class="paper-rule"></div>
    <div class="paper-body">${t.body}</div>
    ${t.sign?`<div class="paper-sign"><span>${Be(t.sign[0])}</span><span>${Be(t.sign[1])}</span></div>`:""}
    <div class="paper-footer"><button class="paper-close" id="doc-close" type="button">ЗАКРЫТЬ</button></div>
  </article></div>`}function Oc(i,t=null){co[i]&&(bt&&bt!=="doc"?Xr=t||bt:bt!=="doc"&&(Xr=null),Yn(),Pi(),qt==="playing"&&Li(),L.docRead[i]=!0,bt="doc",Mn.innerHTML=I1(i),j("doc-close")?.addEventListener("click",ja),j("doc-overlay")?.addEventListener("click",e=>{e.target.id==="doc-overlay"&&ja()}),rt.paper(),en())}function ja(){const i=Xr;Xr=null,i==="inventory"?(bt=null,Qa()):ye()}function U1(){Oc("memo_duty")}function Yn(){if(Ht){try{Tc(Ht.group),Ht.renderer.dispose()}catch{}Ht=null}}function Qa(){qt!=="playing"||L.flags.ended||(Li(),ai(),Yn(),Pi(),bt="inventory",Ne=L.selectedId&&Yt(L.selectedId)?L.selectedId:L.inv[0]||null,ln=null,Ti={text:"",error:!1},Mn.innerHTML=`
    <div class="overlay" id="inv-overlay">
      <div class="overlay-panel inventory-panel">
        <div class="inv-left">
          <div class="overlay-head">
            <div><div class="overline" id="inv-count">РЮКЗАК</div><h2>ИНВЕНТАРЬ</h2></div>
            <button class="overlay-close" id="inv-close" type="button" aria-label="Закрыть">×</button>
          </div>
          <div class="inv-grid" id="inv-grid"></div>
        </div>
        <div class="inv-preview">
          <canvas id="inspect-canvas"></canvas>
          <div class="inv-preview-tag">ПРОСМОТР ПРЕДМЕТА</div>
          <div class="inv-preview-hint">Потяните, чтобы повернуть</div>
        </div>
        <div class="inv-detail">
          <h3 id="inv-name"></h3>
          <p id="inv-desc"></p>
          <p class="inv-use-note" id="inv-use-note"></p>
          <div class="inv-combine-hint" id="inv-combine-hint"></div>
          <div class="inv-actions" id="inv-actions"></div>
        </div>
      </div>
    </div>`,O1(),N1(),Gn(),rt.uiOpen(),en())}function N1(){Yn();const i=j("inspect-canvas");if(!i)return;let t;try{t=new rh({canvas:i,antialias:!0,alpha:!0})}catch{return}t.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),t.outputColorSpace=Qe,t.toneMapping=oc,t.toneMappingExposure=1.25;const e=new vc,n=new rn(32,1,.01,30);n.position.set(0,.12,3.2),n.lookAt(0,0,0),e.add(new mh(13621478,1709328,1.25));const s=new ed(16770756,2.6);s.position.set(2.2,3.2,4),e.add(s);const r=new ed(9416959,1.4);r.position.set(-3.2,1.5,-2),e.add(r);const a=new ws(16756848,6,10,2);a.position.set(-1.2,-1.2,2.2),e.add(a);const o=new Dt;e.add(o),Ht={renderer:t,scene:e,camera:n,group:o,model:null,itemId:null,baseDist:3.2,rotX:.22,rotY:.55,dragging:!1,lastX:0,lastY:0,listeners:[]};const l=d=>{if(Ht){Ht.dragging=!0,Ht.lastX=d.clientX,Ht.lastY=d.clientY;try{i.setPointerCapture(d.pointerId)}catch{}}},c=d=>{if(!Ht||!Ht.dragging)return;const f=d.clientX-Ht.lastX,g=d.clientY-Ht.lastY;Ht.lastX=d.clientX,Ht.lastY=d.clientY,Ht.rotY+=f*.012,Ht.rotX=Xe(Ht.rotX+g*.01,-1.3,1.3)},u=d=>{if(Ht){Ht.dragging=!1;try{i.releasePointerCapture(d.pointerId)}catch{}}},h=d=>{Ht&&(d.preventDefault(),Ht.baseDist=Xe(Ht.baseDist+d.deltaY*.002,2,5.2))};i.addEventListener("pointerdown",l),i.addEventListener("pointermove",c),i.addEventListener("pointerup",u),i.addEventListener("pointercancel",u),i.addEventListener("wheel",h,{passive:!1})}function F1(i){if(!Ht||Ht.itemId===i)return;Ht.itemId=i;for(const o of[...Ht.group.children])Ht.group.remove(o),Tc(o);if(Ht.group.rotation.set(Ht.rotX,Ht.rotY,0),!i||!$e[i])return;const t=wc(i),e=new Dt;e.add(t),e.updateMatrixWorld(!0);const n=new Ki().setFromObject(e),s=n.getSize(new T),r=n.getCenter(new T),a=Math.max(s.x,s.y,s.z,.001);t.position.sub(r),e.scale.setScalar(1.45/a),e.rotation.set(.1,-.3,0),Ht.group.add(e),Ht.distFit=Xe(1.45/a,.7,2.2)}function k1(i){if(!Ht)return;const{renderer:t,camera:e,group:n}=Ht,s=t.domElement,r=s.clientWidth||400,a=s.clientHeight||330;(s.width!==Math.floor(r*t.getPixelRatio())||s.height!==Math.floor(a*t.getPixelRatio()))&&t.setSize(r,a,!1),e.aspect=r/a;const o=Ht.baseDist/(Ht.distFit||1);e.position.set(0,.1*o*.4,o),e.lookAt(0,0,0),e.updateProjectionMatrix(),Ht.dragging||(Ht.rotY+=i*.45),n.rotation.x=Ht.rotX,n.rotation.y=Ht.rotY,t.render(Ht.scene,e)}function Gn(){if(bt!=="inventory")return;const i=j("inv-grid");if(!i)return;Ne&&!Yt(Ne)&&(Ne=L.inv[0]||null),Ne||(Ne=L.inv[0]||null);const t=j("inv-count");t&&(t.textContent=`РЮКЗАК · ${L.inv.length} ПРЕДМЕТОВ`),L.inv.length?i.innerHTML=L.inv.map(l=>{const c=$e[l],u=["inv-card"];return l===Ne&&u.push("selected"),ln&&l!==ln&&u.push("combine-target"),`<button class="${u.join(" ")}" type="button" draggable="true" data-item="${l}">
        <span class="inv-card-icon">${ms(c.icon)}</span>
        <span><span class="inv-card-name">${Be(c.name)}</span><span class="inv-card-sub">${Be(c.category)}</span></span>
      </button>`}).join(""):i.innerHTML='<div class="inv-empty">Рюкзак пуст.<br>Всё, что найдёте в здании, появится здесь.</div>';const e=Ne?$e[Ne]:null,n=j("inv-name"),s=j("inv-desc"),r=j("inv-use-note"),a=j("inv-combine-hint"),o=j("inv-actions");if(n&&(n.textContent=e?e.name:"Пусто"),s&&(s.textContent=e?e.desc:"Здесь появится описание выбранного предмета. Подбирайте всё, что плохо лежит: в этом здании каждая мелочь может стать ключом к выходу."),r&&(r.textContent=e?e.note:"Соединяйте предметы между собой: некоторые вещи работают только вместе."),a){let l=Ti.text,c=Ti.error;ln&&(l=`Соединение: выбрано «${$e[ln].short}». Нажмите на второй предмет или перетащите один на другой.`,c=!1),a.textContent=l||"",a.classList.toggle("error",!!c)}if(o)if(!e)o.innerHTML="";else{const l=[];ln?l.push('<button class="act-btn" type="button" data-act="cancel-combine">ОТМЕНИТЬ СОЕДИНЕНИЕ</button>'):(L.selectedId!==Ne&&l.push('<button class="act-btn green" type="button" data-act="hand">ВЗЯТЬ В РУКУ</button>'),co[Ne]&&l.push('<button class="act-btn" type="button" data-act="read">ЧИТАТЬ</button>'),l.push('<button class="act-btn accent" type="button" data-act="use">ИСПОЛЬЗОВАТЬ</button>'),L.inv.length>1&&l.push('<button class="act-btn" type="button" data-act="combine">СОЕДИНИТЬ</button>')),o.innerHTML=l.join("")}F1(Ne)}function O1(){const i=j("inv-overlay");i?.addEventListener("click",e=>{e.target===i&&ye()}),j("inv-close")?.addEventListener("click",ye);const t=j("inv-grid");t?.addEventListener("click",e=>{const n=e.target.closest(".inv-card");if(!n)return;const s=n.dataset.item;if(ln){if(s===ln){ln=null,Ti={text:"",error:!1},Gn();return}xd(ln,s)}else s&&(Ne=s,Ti={text:"",error:!1},rt.uiHover(),Gn())}),t?.addEventListener("dragstart",e=>{const n=e.target.closest(".inv-card");if(n){qs=n.dataset.item;try{e.dataTransfer.setData("text/plain",qs),e.dataTransfer.effectAllowed="move"}catch{}}}),t?.addEventListener("dragend",()=>{qs=null,t.querySelectorAll(".dragover").forEach(e=>e.classList.remove("dragover"))}),t?.addEventListener("dragover",e=>{const n=e.target.closest(".inv-card");if(!(!n||n.dataset.item===qs)){e.preventDefault();try{e.dataTransfer.dropEffect="move"}catch{}n.classList.add("dragover")}}),t?.addEventListener("dragleave",e=>{e.target.closest(".inv-card")?.classList.remove("dragover")}),t?.addEventListener("drop",e=>{const n=e.target.closest(".inv-card");if(!n)return;e.preventDefault();const s=qs||(()=>{try{return e.dataTransfer.getData("text/plain")}catch{return""}})();qs=null,n.classList.remove("dragover"),s&&s!==n.dataset.item&&(Ne=n.dataset.item,xd(s,n.dataset.item))}),j("inv-actions")?.addEventListener("click",e=>{const n=e.target.closest("[data-act]");if(!n||!Ne)return;const s=n.dataset.act;s==="hand"?(Ja(Ne),xn(),Gn()):s==="use"?z1(Ne):s==="read"?Oc(Ne,"inventory"):s==="combine"?(ln=Ne,Ti={text:"",error:!1},rt.uiClick(),Gn()):s==="cancel-combine"&&(ln=null,Gn())})}function xd(i,t){if(!i||!t||i===t)return;if(!Yt(i)||!Yt(t)){ln=null,Gn();return}const e=p_(i,t);if(!e){ln=null,Ti={text:`«${$e[i].short}» и «${$e[t].short}» не сочетаются.`,error:!0},rt.error(),Ne=t,Gn();return}_d(i),_d(t),L.inv.push(e.result),L.selectedId=e.result,Ne=e.result,ln=null,Ti={text:`Получено: ${$e[e.result].name}.`,error:!1},Qr();try{rt[e.sound]?.()}catch{}rt.success(),xn(),Pe(`Собрано: ${$e[e.result].name}`,"good","check"),Fc(),Gn(),An()}function z1(i){if(!Yt(i))return;if(i==="flashlight"){ye(),tc();return}if(co[i]){Oc(i,"inventory");return}Ti={text:$e[i]?.note||"Сейчас это не пригодится здесь.",error:!1},rt.uiClick(),Gn()}function Ih({speaker:i,title:t,lines:e,voice:n=.65,onClose:s=null}){!e||!e.length||(Li(),ai(),Yn(),Pi(),_n={speaker:i,title:t,lines:e,idx:0,voice:n,onClose:s},bt="dialog",Mn.innerHTML=`
    <div class="overlay" id="dlg-overlay">
      <div class="overlay-panel sheet-panel narrow">
        <div class="overlay-head">
          <div><div class="overline" id="dlg-title"></div><h2 id="dlg-speaker"></h2></div>
          <button class="overlay-close" id="dlg-x" type="button" aria-label="Закрыть">×</button>
        </div>
        <p class="sheet-lead" id="dlg-text"></p>
        <div class="overline" id="dlg-count"></div>
        <div class="sheet-footer"><button class="act-btn accent" id="dlg-next" type="button">ДАЛЕЕ</button></div>
      </div>
    </div>`,j("dlg-title").textContent=t||"",j("dlg-speaker").textContent=i||"",j("dlg-overlay")?.addEventListener("click",r=>{r.target.id==="dlg-overlay"&&qr()}),j("dlg-x")?.addEventListener("click",qr),j("dlg-next")?.addEventListener("click",Nh),Uh(),rt.voiceBlip(n,0,.22),rt.uiOpen(),en())}function Uh(){if(!_n)return;const i=_n;j("dlg-text").textContent=i.lines[i.idx],j("dlg-count").textContent=`${i.idx+1} / ${i.lines.length}`,j("dlg-next").textContent=i.idx===i.lines.length-1?"ЗАКОНЧИТЬ":"ДАЛЕЕ"}function Nh(){_n&&(_n.idx<_n.lines.length-1?(_n.idx++,Uh(),rt.voiceBlip(_n.voice,0,.2)):qr())}function qr(){const i=_n;_n=null,ye(),i?.onClose&&i.onClose()}let ce=null;function B1(i){if(i.unlocked)return;Li(),ai(),Yn(),Pi(),ce={door:i,code:"",busy:!1},bt="keypad";const t=["1","2","3","4","5","6","7","8","9","clear","0","ok"],e=Yt("screwdriver");Mn.innerHTML=`
    <div class="overlay" id="kp-overlay">
      <div class="keypad-panel">
        <div class="keypad-head">
          <div><div class="overline">АРХИВ · ЭЛЕКТРОННЫЙ ЗАМОК</div><h2>ВВЕДИТЕ КОД</h2></div>
          <button class="overlay-close" id="kp-x" type="button" aria-label="Закрыть">×</button>
        </div>
        <div class="lcd" id="kp-lcd"></div>
        <div class="keypad-hint" id="kp-hint"></div>
        <div class="keypad-grid">
          ${t.map(n=>n==="clear"?'<button class="keypad-key alt" type="button" data-k="clear">СБРОС</button>':n==="ok"?'<button class="keypad-key ok" type="button" data-k="ok">ОТКРЫТЬ</button>':`<button class="keypad-key" type="button" data-k="${n}">${n}</button>`).join("")}
        </div>
        ${e?'<button class="keypad-key alt" type="button" id="kp-bypass" style="width:100%;margin-top:8px">ВСКРЫТЬ ПАНЕЛЬ ОТВЁРТКОЙ</button>':""}
      </div>
    </div>`,j("kp-x")?.addEventListener("click",()=>ye()),j("kp-overlay")?.addEventListener("click",n=>{n.target.id==="kp-overlay"&&ye()}),Mn.querySelectorAll(".keypad-key[data-k]").forEach(n=>{n.addEventListener("click",()=>Ha(n.dataset.k))}),j("kp-bypass")?.addEventListener("click",H1),Zn(),Qs(e?"Четыре цифры. Код подскажет дежурный или телефон. Можно <b>вскрыть панель отвёрткой</b> — но это шумно.":"Четыре цифры. Код можно узнать у дежурного в комнате слева или из телефонного разговора."),en()}function Zn(i=""){const t=j("kp-lcd");if(!t||!ce)return;t.className="lcd"+(i?" "+i:"");let e="";for(let n=0;n<4;n++){const s=ce.code[n];e+=`<span class="lcd-digit${s?"":" empty"}">${s||"·"}</span>`}t.innerHTML=e}function Qs(i){const t=j("kp-hint");t&&(t.innerHTML=i)}function Ha(i){if(!(!ce||ce.busy)){if(i==="clear"){ce.code="",Zn(),rt.keypadBeep(!1);return}if(i==="ok"){if(ce.code.length<4){Qs("Введите <b>четыре цифры</b>."),rt.error(),Zn("error");const t=ce;setTimeout(()=>{ce===t&&Zn()},400);return}if(ce.code===D1){ce.busy=!0,Zn("success"),Qs("Код принят. <b>Замок открыт.</b>"),rt.keypadCodeOk();const t=ce.door;setTimeout(()=>{bt==="keypad"&&ye(),L.flags.archiveOpen?kh(t,!0):Fh(t,"code")},750)}else{ce.busy=!0,Zn("error"),Qs("<b>Неверный код.</b> Попробуйте ещё раз."),rt.error();const t=ce;setTimeout(()=>{ce===t&&(ce.code="",ce.busy=!1,Zn())},650)}return}ce.code.length>=4||(ce.code+=i,Zn(),rt.keypadBeep(!0))}}function H1(){if(!ce||ce.busy)return;if(!Yt("screwdriver")){Qs("Нужна <b>отвёртка</b>, чтобы вскрыть панель.");return}const i=ce.door;ce.busy=!0,Zn("success"),Qs("Панель вскрыта. <b>Замок щёлкнул.</b>"),rt.spark(0,.7),rt.electricBuzz(0,.35,.45),rt.lockOpen(0),setTimeout(()=>{bt==="keypad"&&ye(),Fh(i,"bypass")},520)}function Fh(i,t){i.unlocked=!0,L.flags.archiveOpen=!0,t==="bypass"&&(L.flags.usedBypass=!0),i.target<.5&&(i.target=1,i.autoClose=0,rt.doorCreak({pan:hn(i.x,i.z),volume:.5})),hn(i.x,i.z),t==="bypass"?(Fn(i.x,i.z,8.5,"bypass"),Pe("Панель вскрыта отвёрткой. Замок щёлкнул — но шум могли услышать.","info","unlock",4800)):(Fn(i.x,i.z,3,"door"),Pe("Замок открыт. Архив доступен.","good","unlock")),xn(),Cn(!0),An()}function yd(){if(qt!=="playing"||bt||L.flags.ended)return;k.crouched=!k.crouched,j("mbtn-crouch")?.classList.toggle("active",k.crouched);const i=hr({x:k.pos.x,z:k.pos.z},10);i>.05&&rt.footstep(k.surface||"tile",{volume:.25*i+.05,crouch:!0})}function xr(){const i=qt==="playing"&&!bt&&!L.flags.ended&&L.flags.flashlightOn&&Yt("flashlight");ue.on=i,ue.beam.visible=i,ue.beam.intensity=i?ue.base:0,ue.cone.visible=i,j("mbtn-flashlight")?.classList.toggle("active",!!L.flags.flashlightOn&&Yt("flashlight"))}function tc(){if(!(qt!=="playing"||bt||L.flags.ended)){if(!Yt("flashlight")){Yt("flashlight_broken")?Pe("Фонарь разряжен. Нужна батарейка — соедините их в рюкзаке.","info","flash",4200):Pe("У вас нет фонаря.","info","flash",2600),rt.error();return}L.flags.flashlightOn=!L.flags.flashlightOn,rt.click(),xn(.7),xr(),Cn(),L.flags.flashlightOn&&Fn(k.pos.x,k.pos.z,2.6,"light")}}function kh(i,t=!1){if(!i)return;if(!i.unlocked&&!t){if(i.lockType==="keypad"){B1(i);return}if(i.lockType==="key"&&Yt("back_key")){i.unlocked=!0,i.id==="storage"&&(L.flags.storageOpen=!0);const a=hn(i.x,i.z);rt.lockOpen(a),rt.success(),Pe("Склад открыт ключом от запасного выхода.","good","unlock"),xn(),Fn(i.x,i.z,3.2,"door"),Cn(!0),An(),i.target=1,i.autoClose=0,rt.doorCreak({pan:a,volume:.5});return}const r=i.lockType==="keypad"?"Дверь заперта на электронный замок.":"Заперто. Нужен ключ от запасного выхода.";Pe(r,"bad","lock"),rt.error();return}const e=i.target<.5;i.target=e?1:0,i.autoClose=0;const n=hn(i.x,i.z),s=.32+hr({x:i.x,z:i.z},12)*.3;rt.doorCreak({pan:n,volume:s,close:!e}),e||rt.latch(n,.25,.28),Fn(i.x,i.z,e?3.4:2.6,"door"),xn(.6)}function V1(i){if(!i||i.taken)return;i.taken=!0,L.pickupsTaken[i.key]=!0,L.itemsCollected=(L.itemsCollected||0)+1,Ph(i,!1),L.inv.push(i.item),L.selectedId=L.selectedId||i.item,Qr(),rt.pickup(),xn();const t=$e[i.item];Pe(`В рюкзаке: ${t.name}`,"good","backpack"),i.item==="dossier"?Pe("Тяжёлая папка. С ней главный вход имеет смысл только при наличии пропуска.","info","document",5200):i.item==="flashlight_broken"&&Pe("Фонарь без питания. Найдите батарейку и соедините предметы в рюкзаке (Tab).","info","flash",5200),Fc(),bt==="inventory"&&Gn(),An()}let ds=0;function G1(){if(!In.ringing||qt!=="playing"||L.flags.ended)return;In.ringing=!1,In.duration=0,ds=0,L.flags.phoneAnswered=!0,rt.latch(hn(In.pos.x,In.pos.z),.4),rt.click(),Ih({speaker:"ДЕЖУРНЫЙ ПО ОБЪЕКТУ",title:"ВНУТРЕННЯЯ СВЯЗЬ · 02:19",lines:["Алло... Это дежурный по объекту? Вы ещё там? Хорошо, слушайте внимательно, повторять не буду.","Архив закрыт на электронный замок. Код на сегодня — 1313. Запомнили? Один-три-один-три.","Ключ от склада лежит в шкафчике дежурного в комнате слева от телефона. Шкафчик крайний справа, замок там хлипкий — подойдёт скрепка или отвёртка.","На складе есть запасный выход и заколоченное окно. Пропуск на главный вход делают в архиве: бланк, печать и чернила. Без печати охранник вас и слушать не станет.","И последнее: не светите фонарём без нужды. Охранники ходят с фонарями и замечают луч издалека. Удачи."],voice:.55,onClose:()=>{Pe("Запомните: архив — код 1313. Ключ от склада — в шкафчике дежурного.","info","phone",5600),Cn(!0),An()}})}function ec(i,t){const e=In;if(e.lampMat)if(qt==="playing"&&!bt&&!L.flags.ended&&!L.flags.phoneAnswered&&L.flags.enteredCorridor&&(e.ringing?(e.duration+=i,e.duration>8.2&&(e.ringing=!1,e.duration=0,L.phoneTimer=24,ds=0,Cn(!0))):(L.phoneTimer-=i,L.phoneTimer<=0&&(e.ringing=!0,e.duration=0,ds=0,Pe("В коридоре звонит внутренний телефон.","info","phone",4200),xn(.01),Cn(!0)))),e.ringing){if(e.lampMat.emissiveIntensity=1.8+Math.sin(t*24)*1.2,qt==="playing"&&!bt&&!L.flags.ended&&(ds-=i,ds<=0)){ds=3.4;const n=hr({x:1.85,z:1.47},18);rt.phoneRing(hn(1.85,1.47),.12+n*.32,2.9)}}else e.lampMat.emissiveIntensity=L.flags.phoneAnswered?.1:.45+.15*Math.sin(t*1.7)}function W1(){const i=Yt("back_key")||L.pickupsTaken.locker_key;let t;Si===0?t=["Тише, ради всего святого. Они слышат каждый скрип и каждый удар.","Я тут с вечера застрял. Главный вход только с пропуском, а пропуск делают в архиве — бланк, печать, чернила.","Архив на кодовом замке. Код — 1313, я подсмотрел, когда дежурный отворачивался. Или снимите трубку: внутренний телефон в коридоре иногда говорит полезные вещи.","Ключ от склада лежит в шкафчике дежурного, в комнате слева. Замок там хлипкий: скрепка или отвёртка его откроют.","На складе есть запасный выход — тихий, если ключ под рукой. И заколоченное окно — громкий, зато монтировкой. Решайте сами, каким путём уходить."]:L.flags.archiveOpen?i?L.flags.storageOpen?t=["Вы уже были на складе? Тогда не тяните. Запасный выход — тихий. Окно — громкий, зато без ключа.","А если собрали пропуск в архиве — можно попробовать главный вход. С папкой «Компромат» и пропуском это лучший исход. Без папки — просто уйдёте, и всё останется как было."]:t=["Ключ у вас? Тогда склад — железная дверь в коридоре, ровно напротив буфета.","Внутри — запасный выход и заколоченное окно. Только тихо: в вестибюле второй охранник."]:t=["Ключ от склада — в шкафчике дежурного, комната слева по коридору. Крайний правый шкафчик.","Скрепка или отвёртка уговорят его замок. Только не гремите там: дежурка рядом с коридором."]:t=["Архив на кодовом замке. Код — 1313. Не заставляйте меня повторять в третий раз.","И не светите фонарём без нужды: охранник заметит луч раньше, чем шаги."],Ih({speaker:"ПОСЕТИТЕЛЬ",title:"БУФЕТ · НОЧНОЙ ГОСТЬ",lines:t,voice:.9,onClose:()=>{Si===0&&(Si=1,L.visitorTalked=Si,Pe("Посетитель рассказал про код архива (1313) и шкафчик дежурного.","info","info",5200),An()),Cn(!0)}})}function X1(){if(!Yt("back_key")){Pe("Дверь заперта. Нужен ключ от запасного выхода.","bad","lock"),rt.error();return}const i=hn(-1,-7.5);rt.lockOpen(i),rt.doorCreak({pan:i,volume:.45}),Fn(-1,-7.3,4,"door"),$r("quiet")}function q1(){if(!Yt("crowbar")){Pe("Окно заколочено досками. Голыми руками не справиться — нужна монтировка или лом.","info","info",4600),rt.error();return}const i=hn(-2.9,-7.5);rt.impact("glass",1.5,i,1),rt.impact("wood",1.4,i,.9),setTimeout(()=>{rt.impact("glass",1.1,i,.8),rt.impact("wood",1,i,.7)},140),Fn(-2.9,-7.3,22,"glass"),$r("window")}function Y1(){if(!Yt("pass")){$1(),hn(6,-7.2),Yt("dossier")?(jl("ОХРАННИК","Папку оставьте. Без пропуска с печатью я вас не выпущу.",3.6),Pe("Охранник: «Нужен пропуск с печатью». Папку он заметил.","bad","alert",4800),rt.error(),Fn(6,-7.1,5.5,"talk")):(jl("ОХРАННИК","Стой! Без пропуска на выход нельзя. Оформляйте в архиве.",3.4),Pe("Охранник не выпустит без пропуска. Пропуск делают в архиве.","bad","lock",4400),rt.error(),Fn(6,-7.1,4.2,"talk"));return}rt.latch(hn(6,-7.4),.3),Yt("dossier")?$r("truth"):$r("undercover")}function $1(){L.flags.mainTried=!0}function Z1(){if(!L.flags.lockerOpened){if(!Yt("paperclip")){Pe("Шкафчик заперт на хлипкий замок. Нужна тонкая стальная отмычка — хотя бы скрепка.","bad","lock",4600),rt.error();return}L.flags.lockerOpened=!0;const i=hn(-9.2,-4.8);rt.latch(i,.35),rt.lockOpen(i),rt.pickup(),Fn(-9.1,-4.8,2.8,"locker"),Pe("Скрепка справилась со складским замком. В шкафчике — ключ с биркой «Зап. выход».","good","unlock",4800),xn(),Cn(!0),An();return}L.pickupsTaken.locker_key||(L.pickupsTaken.locker_key=!0,L.itemsCollected=(L.itemsCollected||0)+1,C1("back_key",{select:!L.selectedId}),L.selectedId="back_key",Pe("Получен ключ от запасного выхода (он же ключ от склада).","good","backpack",4800),xn(),Fc(),Cn(!0),An())}let Yr=null,nc=0,ta=!1;function $r(i){if(!(L.flags.ended||qt==="ending")){L.flags.ended=!0,ao=i,Yr=i,nc=i==="caught"?.85:1,ta=!1,bt&&(bt==="inventory"&&Yn(),bt=null,Mn.innerHTML="",_n=null,ce=null,ei=null,Xi=null),Li(),ai(),Pi(),Uc(),Ic(),Ei.classList.add("hidden"),Gr.classList.add("hidden"),Wr.classList.add("hidden"),j("#autosave-indicator")?.classList.remove("show"),L.flags.flashlightOn=!1,xr(),qt="ending",si.visible=!1,Lc.classList.add("hidden"),Dc.classList.add("hidden"),Ms.classList.remove("hidden"),Ms.classList.add("show");try{localStorage.removeItem(Ac)}catch{}i!=="caught"?ni.endings[i]=!0:ni.caught=(ni.caught||0)+1,q_(),en(!0)}}function K1(i){ta=!0;const t=i==="caught",e=t?{title:"ВАС ЗАДЕРЖАЛИ",kicker:"ФИНАЛ · ОХРАНА · ПОПЫТКА ПРОВАЛИЛАСЬ",text:"Луч фонаря бьёт в лицо, и чужие руки уже сжимают плечи. Вас ведут обратно в комнату ожидания под скрип половиц. Дверь снова заперта, часы снова показывают 02:17. В следующий раз двигайтесь тише и не светите туда, куда не просят."}:js.find(r=>r.id===i)||js[0],n=(r,a)=>`<span class="ending-chip ${ni.endings[r]?"found":""}">${Be(a)}</span>`;Ri.className=t?"caught":"",Ri.innerHTML=`
    <div class="ending-inner">
      <div class="ending-kicker">${Be(e.kicker)}</div>
      <h2 class="ending-title">${Be(e.title)}</h2>
      <div class="ending-rule"></div>
      <p class="ending-text">${Be(e.text)}</p>
      <div class="ending-stats">
        <div class="ending-stat"><b>${G_(L.time)}</b><span>ВРЕМЯ В ЗДАНИИ</span></div>
        <div class="ending-stat"><b>${L.noiseCount||0}</b><span>ШУМОВЫХ СОБЫТИЙ</span></div>
        <div class="ending-stat"><b>${L.detections||0}</b><span>ОБНАРУЖЕНИЙ</span></div>
        <div class="ending-stat"><b>${L.itemsCollected||0}</b><span>ПРЕДМЕТОВ СОБРАНО</span></div>
      </div>
      <div class="ending-collection">
        ${js.map(r=>n(r.id,r.short)).join("")}
      </div>
      <div class="ending-actions">
        <button class="btn btn-primary" type="button" id="ending-again"><span class="btn-label">ПОПРОБОВАТЬ СНОВА</span></button>
        <button class="btn" type="button" id="ending-menu"><span class="btn-label">В ГЛАВНОЕ МЕНЮ</span></button>
      </div>
    </div>`;const s=t?"caught":i==="truth"?"truth":"good";try{rt.endingSfx(s)}catch{}j("ending-again")?.addEventListener("click",()=>{xi(),uo()}),j("ending-menu")?.addEventListener("click",()=>{xi(),Vc()}),Ms.classList.remove("show")}function J1(){const i=Yt("back_key")||!!L.pickupsTaken.locker_key;return[{text:"Выйти из комнаты ожидания в коридор",done:L.flags.enteredCorridor},{text:"Ответить на звонок внутреннего телефона",done:L.flags.phoneAnswered},{text:"Открыть архив (кодовый замок)",done:L.flags.archiveOpen},{text:"Найти ключ от запасного выхода в шкафчике дежурного",done:i},{text:"Открыть склад",done:L.flags.storageOpen},{text:"Выбрать путь к выходу: запасный выход, окно или главный вход",done:!1}]}function zc(){const i=L.flags;return i.ended?"Побег завершён":i.enteredCorridor?!i.archiveOpen&&!i.phoneAnswered?In.ringing?"Ответьте на звонок внутренней связи в коридоре":"Осмотритесь в коридоре: телефон, комната дежурного, архив":i.archiveOpen?i.storageOpen?Yt("pass")&&Yt("dossier")?"Выходите через главный вход с пропуском и папкой «Компромат»":Yt("pass")?"Выйдите через главный вход с пропуском — или найдите папку в архиве":"Выберите путь к выходу: запасный выход, окно или главный вход":!Yt("back_key")&&!L.pickupsTaken.locker_key?"Найдите ключ от склада в шкафчике дежурного (комната слева)":Yt("paperclip")&&!i.lockerOpened?"Вскройте шкафчик дежурного скрепкой":i.lockerOpened&&!Yt("back_key")?"Заберите ключ из открытого шкафчика дежурного":"Откройте склад ключом от запасного выхода (дверь в коридоре)":"Откройте архив: введите код или вскройте панель отвёрткой":"Осмотрите комнату ожидания и найдите выход в коридор"}let ic="";function Cn(i=!1){if(!pd)return;const t=zc();(i||t!==ic)&&(ic=t,pd.textContent=t)}function Oh(){el&&el.textContent!==dr.name&&(el.textContent=dr.name)}function j1(){const i=o=>(o+10)*10,t=o=>(o+7.8)*10,e={waiting:"ОЖИДАНИЯ",archive:"АРХИВ",break:"БУФЕТ",duty:"ДЕЖУРКА",storage:"СКЛАД",hall:"ВЕСТИБЮЛЬ",corridor:"КОРИДОР"};let n="";for(const o of Br){const l=o.bounds,c=i(l[0])+1.2,u=t(l[1])+1.2,h=(l[2]-l[0])*10-2.4,d=(l[3]-l[1])*10-2.4,f=o.id==="corridor",g=dr.id===o.id?" current":"";n+=`<rect class="${f?"map-corridor":"map-room"}${g}" x="${c}" y="${u}" width="${h}" height="${d}"/>`,n+=`<text class="map-label${e[o.id].length>8?" small":""}" x="${i((l[0]+l[2])/2)}" y="${t((l[1]+l[3])/2)+0}">${e[o.id]}</text>`}for(const o of _r)n+=`<line class="map-door${o.unlocked?"":" locked"}" x1="${i(o.x-o.w/2)}" y1="${t(o.z)}" x2="${i(o.x+o.w/2)}" y2="${t(o.z)}"/>`;const s=i(k.pos.x),r=t(k.pos.z),a=-k.yaw*180/Math.PI;return n+=`<g transform="translate(${s.toFixed(1)} ${r.toFixed(1)}) rotate(${a.toFixed(1)})">
    <path class="map-player-vision" d="M 0 0 L -17 -30 A 34 34 0 0 1 17 -30 Z"/>
    <polygon class="map-player" points="0,-6 4.2,4.4 0,2.4 -4.2,4.4"/>
  </g>`,`<svg viewBox="-3 -3 206 162" role="img" aria-label="Карта этажа">${n}</svg>`}function Bc(){if(qt!=="playing"||L.flags.ended)return;Li(),ai(),Yn(),Pi(),bt="map";const i=J1(),t=i.findIndex(n=>!n.done),e=i.map((n,s)=>`<div class="quest-item ${n.done?"done":s===t?"active":""}"><span class="quest-box">${n.done?"✓":""}</span><span>${Be(n.text)}</span></div>`).join("");Mn.innerHTML=`
    <div class="overlay" id="map-overlay">
      <div class="overlay-panel sheet-panel">
        <div class="overlay-head">
          <div><div class="overline">ОБЪЕКТ №13 · КОРПУС №1 · СХЕМА ЭТАЖА</div><h2>КАРТА</h2></div>
          <button class="overlay-close" id="map-x" type="button" aria-label="Закрыть">×</button>
        </div>
        <div class="map-layout">
          <div>
            <div class="map-sheet">${j1()}</div>
            <div class="map-legend">
              <span><i></i>обычная дверь</span>
              <span><i class="red"></i>запертая дверь</span>
              <span><i class="player"></i>вы здесь</span>
            </div>
          </div>
          <div>
            <div class="map-side-title">ТЕКУЩАЯ ЦЕЛЬ</div>
            <div class="map-note">${Be(zc())}</div>
            <div class="map-side-title">ЗАДАЧИ</div>
            <div class="quest-list">${e}</div>
            <div class="map-side-title">ЗАПИСИ</div>
            <div class="map-note">Осмотрено комнат: ${Object.keys(L.visited||{}).length} из ${Br.length}.<br>Шумных действий: ${L.noiseCount||0}. Обнаружений: ${L.detections||0}.</div>
          </div>
        </div>
      </div>
    </div>`,j("map-x")?.addEventListener("click",()=>ye()),j("map-overlay")?.addEventListener("click",n=>{n.target.id==="map-overlay"&&ye()}),rt.uiOpen(),en()}function Hc(){const i=j("menu-sound");i&&(i.textContent=`ЗВУК: ${Kt.muted?"ВЫКЛ":"ВКЛ"}`)}function zh(){const i=window.innerWidth||1280,t=window.innerHeight||720;ze.aspect=i/t,ze.updateProjectionMatrix(),ci.setSize(i,t,!1)}function Va(){const i=window.devicePixelRatio||1,t=Kt.quality==="high"?2:Kt.quality==="medium"?1.25:.8;ci.setPixelRatio(Math.min(i,t));const e=j("fx-grain");e&&(e.style.display=Kt.grain?"":"none"),zh();try{rt.setVolumes(Kt.muted?0:Kt.master,Kt.music)}catch{}Hc(),Sh()}function Bh(i="menu"){Ql=i,qt==="playing"&&(Li(),ai()),Pi(),bt="settings";const t=Kt.quality;Mn.innerHTML=`
    <div class="overlay" id="set-overlay">
      <div class="overlay-panel sheet-panel">
        <div class="overlay-head">
          <div><div class="overline">КОНФИГУРАЦИЯ</div><h2>НАСТРОЙКИ</h2></div>
          <button class="overlay-close" id="set-x" type="button" aria-label="Закрыть">×</button>
        </div>
        <p class="sheet-lead">Звук и управление можно менять в любой момент — параметры сохраняются автоматически.</p>
        <div class="settings-list">
          <div class="setting-row">
            <div class="setting-label">Чувствительность мыши<small>Поворот камеры и обзор на сенсоре</small></div>
            <div class="setting-control"><input type="range" id="set-sens" min="0.3" max="2" step="0.05" value="${Kt.sens}"><span class="setting-value" id="val-sens">${Number(Kt.sens).toFixed(2)}</span></div>
          </div>
          <div class="setting-row">
            <div class="setting-label">Громкость звука<small>Шаги, двери, окружение</small></div>
            <div class="setting-control"><input type="range" id="set-master" min="0" max="1" step="0.05" value="${Kt.master}"><span class="setting-value" id="val-master">${Math.round(Kt.master*100)}%</span></div>
          </div>
          <div class="setting-row">
            <div class="setting-label">Громкость музыки<small>Эмбиент и напряжённые пэды</small></div>
            <div class="setting-control"><input type="range" id="set-music" min="0" max="1" step="0.05" value="${Kt.music}"><span class="setting-value" id="val-music">${Math.round(Kt.music*100)}%</span></div>
          </div>
          <div class="setting-row">
            <div class="setting-label">Качество графики<small>Разрешение рендера и чёткость картинки</small></div>
            <div class="setting-control">
              <div class="seg" id="set-quality">
                <button type="button" data-q="low" class="${t==="low"?"active":""}">НИЗКОЕ</button>
                <button type="button" data-q="medium" class="${t==="medium"?"active":""}">СРЕДНЕЕ</button>
                <button type="button" data-q="high" class="${t==="high"?"active":""}">ВЫСОКОЕ</button>
              </div>
            </div>
          </div>
          <div class="setting-row">
            <div class="setting-label">Плёночное зерно<small>Эффект старой киноплёнки и шумов</small></div>
            <div class="setting-control">
              <label class="toggle"><input type="checkbox" id="set-grain" ${Kt.grain?"checked":""}><span class="toggle-track"></span><span>${Kt.grain?"ВКЛЮЧЕНО":"ВЫКЛЮЧЕНО"}</span></label>
            </div>
          </div>
        </div>
        <div class="sheet-footer"><button class="act-btn accent" id="set-close" type="button">ГОТОВО</button></div>
      </div>
    </div>`;const e=()=>{qt==="playing"&&!L.flags.ended&&Ql==="pause"?fr():ye()};j("set-x")?.addEventListener("click",e),j("set-close")?.addEventListener("click",e),j("set-overlay")?.addEventListener("click",s=>{s.target.id==="set-overlay"&&e()});const n=(s,r,a)=>{const o=j(s);o?.addEventListener("input",()=>{Kt[r]=parseFloat(o.value),j(`val-${r}`).textContent=a(Kt[r]),Va(),r!=="sens"&&en()})};n("set-sens","sens",s=>s.toFixed(2)),n("set-master","master",s=>`${Math.round(s*100)}%`),n("set-music","music",s=>`${Math.round(s*100)}%`),j("set-quality")?.addEventListener("click",s=>{const r=s.target.closest("button[data-q]");r&&(Kt.quality=r.dataset.q,j("set-quality").querySelectorAll("button").forEach(a=>a.classList.toggle("active",a===r)),Va(),rt.uiClick())}),j("set-grain")?.addEventListener("change",s=>{Kt.grain=s.target.checked;const r=s.target.parentElement?.querySelector("span:last-child");r&&(r.textContent=Kt.grain?"ВКЛЮЧЕНО":"ВЫКЛЮЧЕНО"),Va()}),rt.uiOpen(),en()}function Q1(){bt="howto",Mn.innerHTML=`
    <div class="overlay" id="how-overlay">
      <div class="overlay-panel sheet-panel">
        <div class="overlay-head">
          <div><div class="overline">ИНСТРУКТАЖ ПЕРЕД СМЕНОЙ</div><h2>КАК ИГРАТЬ</h2></div>
          <button class="overlay-close" id="how-x" type="button" aria-label="Закрыть">×</button>
        </div>
        <p class="sheet-lead">Вы очнулись ночью в комнате ожидания районного ТЦК. Дверь заперта, в коридоре — охрана. Найдите способ выбраться: тихо, громко или с документами на руках.</p>
        <div class="howto-grid">
          <div class="howto-block">
            <h3>Управление</h3>
            <div class="howto-keys">
              <span class="keys"><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd></span><span>движение</span>
              <span class="keys"><kbd>Shift</kbd></span><span>бег (тратит выносливость и шумит)</span>
              <span class="keys"><kbd>C</kbd></span><span>присесть — тише и незаметнее</span>
              <span class="keys"><kbd>E</kbd></span><span>взаимодействие / подобрать / открыть</span>
              <span class="keys"><kbd>Tab</kbd></span><span>рюкзак: осмотр и соединение предметов</span>
              <span class="keys"><kbd>F</kbd></span><span>фонарь (нужен рабочий и батарейка)</span>
              <span class="keys"><kbd>1</kbd>–<kbd>9</kbd></span><span>быстрый выбор предмета в руку</span>
              <span class="keys"><kbd>M</kbd></span><span>карта и список задач</span>
              <span class="keys"><kbd>Esc</kbd></span><span>пауза</span>
              <span class="keys"><kbd>Мышь</kbd></span><span>обзор (на телефоне — свайп и джойстик)</span>
            </div>
          </div>
          <div class="howto-block">
            <h3>Стелс</h3>
            <p>Охрана видит в пределах конуса зрения и слышит шаги, двери и удары. Приседание уменьшает шум и дальность обнаружения, а укрытие за мебелью скрывает от взгляда, пока вы сидите тихо.</p>
            <p>Индикатор вверху показывает, насколько вас подозревают. «Замечен» — бегите и ломайте линию видимости: через пару секунд охрана потеряет след.</p>
            <p>Включённый фонарь помогает в темноте, но делает вас заметнее издалека.</p>
            <h3>Предметы и замки</h3>
            <p>В рюкзаке предметы можно соединять: перетащите один на другой или нажмите «Соединить». Кодовые замки открываются кодом или вскрываются отвёрткой — но громко.</p>
            <p>Игра сохраняется автоматически. В главном меню можно продолжить с последнего сохранения.</p>
          </div>
        </div>
        <div class="sheet-footer"><button class="act-btn accent" id="how-close" type="button">ПОНЯТНО</button></div>
      </div>
    </div>`;const i=()=>ye();j("how-x")?.addEventListener("click",i),j("how-close")?.addEventListener("click",i),j("how-overlay")?.addEventListener("click",t=>{t.target.id==="how-overlay"&&i()}),rt.uiOpen(),en()}function Md({title:i,text:t,yes:e="ПОДТВЕРДИТЬ",danger:n=!1,cancel:s=null,confirm:r=null}){ei=s||(()=>ye()),Xi=r||(()=>ye()),bt="confirm",Mn.innerHTML=`
    <div class="overlay" id="cf-overlay">
      <div class="overlay-panel confirm-panel">
        <div class="overline">ПОДТВЕРЖДЕНИЕ</div>
        <h2>${Be(i)}</h2>
        <p>${Be(t)}</p>
        <div class="confirm-actions">
          <button class="act-btn" id="cf-no" type="button">ОТМЕНА</button>
          <button class="act-btn ${n?"accent":"green"}" id="cf-yes" type="button">${Be(e)}</button>
        </div>
      </div>
    </div>`;const a=()=>{const l=ei;ei=null,Xi=null,l?l():ye()},o=()=>{const l=Xi;ei=null,Xi=null,ye(),l&&l()};j("cf-no")?.addEventListener("click",a),j("cf-yes")?.addEventListener("click",o),j("cf-overlay")?.addEventListener("click",l=>{l.target.id==="cf-overlay"&&a()}),rt.uiOpen(),en()}function fr(){qt!=="playing"||L.flags.ended||(Li(),ai(),Yn(),Pi(),j("mbtn-sprint")?.classList.remove("active"),bt="pause",Mn.innerHTML=`
    <div class="overlay" id="pause-overlay">
      <div class="overlay-panel pause-panel">
        <div class="overlay-head">
          <div><div class="overline">ПАУЗА</div><h2>ПОБЕГ ПРИОСТАНОВЛЕН</h2></div>
          <button class="overlay-close" id="pause-x" type="button" aria-label="Продолжить">×</button>
        </div>
        <div class="pause-objective"><b>ТЕКУЩАЯ ЦЕЛЬ</b>${Be(zc())}</div>
        <div class="pause-stack">
          <button class="btn btn-primary" id="pause-resume" type="button"><span class="btn-index">01</span><span class="btn-label">ПРОДОЛЖИТЬ</span><span class="btn-arrow">→</span></button>
          <button class="btn" id="pause-inv" type="button"><span class="btn-index">02</span><span class="btn-label">ИНВЕНТАРЬ</span><span class="btn-arrow">→</span></button>
          <button class="btn" id="pause-map" type="button"><span class="btn-index">03</span><span class="btn-label">КАРТА И ЗАДАЧИ</span><span class="btn-arrow">→</span></button>
          <button class="btn" id="pause-settings" type="button"><span class="btn-index">04</span><span class="btn-label">НАСТРОЙКИ</span><span class="btn-arrow">→</span></button>
          <button class="btn" id="pause-restart" type="button"><span class="btn-index">05</span><span class="btn-label">НАЧАТЬ ЗАНОВО</span><span class="btn-arrow">→</span></button>
          <button class="btn" id="pause-menu" type="button"><span class="btn-index">06</span><span class="btn-label">В ГЛАВНОЕ МЕНЮ</span><span class="btn-arrow">→</span></button>
        </div>
        <div class="pause-note">Игра сохраняется автоматически. Если охрана вас поймает, вы очнётесь в комнате ожидания — но это будет уже другая попытка.</div>
      </div>
    </div>`,j("pause-x")?.addEventListener("click",ye),j("pause-overlay")?.addEventListener("click",i=>{i.target.id==="pause-overlay"&&ye()}),j("pause-resume")?.addEventListener("click",ye),j("pause-inv")?.addEventListener("click",Qa),j("pause-map")?.addEventListener("click",Bc),j("pause-settings")?.addEventListener("click",()=>Bh("pause")),j("pause-restart")?.addEventListener("click",()=>{Md({title:"НАЧАТЬ ЗАНОВО?",text:"Текущий прогресс будет потерян. Вы снова очнётесь в комнате ожидания в 02:17.",yes:"НАЧАТЬ ЗАНОВО",danger:!0,cancel:()=>fr(),confirm:()=>uo()})}),j("pause-menu")?.addEventListener("click",()=>{Md({title:"ВЫЙТИ В ГЛАВНОЕ МЕНЮ?",text:"Прогресс сохранится — вы сможете продолжить с этого места.",yes:"В МЕНЮ",cancel:()=>fr(),confirm:()=>{An(!1),Vc()}})}),rt.uiOpen(),en())}function Hh(){try{const i=JSON.parse(localStorage.getItem(Ac)||"null");return!i||!i.S||!Array.isArray(i.S.inv)?null:i}catch{return null}}function An(i=!0){if(!(qt!=="playing"||L.flags.ended)){L.player={x:+k.pos.x.toFixed(2),z:+k.pos.z.toFixed(2),yaw:+k.yaw.toFixed(5),pitch:+k.pitch.toFixed(5)},L.visitorTalked=Si;try{localStorage.setItem(Ac,JSON.stringify({v:3,ts:Date.now(),S:L}))}catch{}i&&Wi&&(Wi.classList.remove("hidden"),Wi.classList.add("show"),clearTimeout(vd),vd=setTimeout(()=>Wi.classList.remove("show"),1500))}}function Vh(){const i=Hh(),t=j("btn-continue");if(t){t.classList.toggle("hidden",!i);const e=j("continue-meta");if(e&&i){const n=i.S.player||an,s=Za(n.x??an.x,n.z??an.z);e.textContent=`${_h(Math.floor(i.S.minutes??137))} · ${s.name}`}}if(gd){const e=js.filter(n=>ni.endings[n.id]).length;gd.innerHTML=`<div class="endings-title">НАЙДЕНО ФИНАЛОВ: ${e} / ${js.length}</div>`+js.map(n=>`<span class="ending-chip ${ni.endings[n.id]?"found":""}">${Be(n.short)}</span>`).join("")}Hc()}function Vc(){qt="menu",ao=null,Yr=null,ta=!1,bt==="inventory"&&Yn(),bt=null,Mn.innerHTML="",_n=null,ce=null,ei=null,Xi=null,ai(),Li(),si.visible=!1,L.flags.flashlightOn=!1,ue.on=!1,ue.beam.visible=!1,ue.cone.visible=!1,Pc.classList.add("hidden"),Vr.classList.remove("hidden"),Vr.classList.add("menu-visible"),Lc.classList.add("hidden"),Dc.classList.add("hidden"),Ri.classList.add("hidden"),Ri.innerHTML="",Ms.classList.remove("show"),Ms.classList.add("hidden"),Wr.classList.add("hidden"),Gr.classList.add("hidden"),Ei.classList.add("hidden"),Uc(),Ic(),Wi&&Wi.classList.add("hidden"),lo(null),rt.setVolumes(Kt.muted?0:Kt.master,Kt.music),en(!0),Vh(),Zr=performance.now()}function Gc(){L.flags={...Lh(),...L.flags||{}},L.pickupsTaken=L.pickupsTaken||{},L.docRead=L.docRead||{},L.visited=L.visited||{waiting:!0},L.player=L.player||{...an};for(const t of bh)Ph(t,!L.pickupsTaken[t.key]);for(const t of _r){let e=t.unlockDefault;t.id==="archive"&&L.flags.archiveOpen&&(e=!0),t.id==="storage"&&L.flags.storageOpen&&(e=!0),t.unlocked=e,t.openAmt=0,t.target=0,t.autoClose=0,t.group.rotation.y=0}for(const t of lr)t.reset();ys.reset(),In.ringing=!1,In.duration=0,ds=0,L.phoneTimer>0||(L.phoneTimer=5);const i=L.player||an;k.pos.set(Number.isFinite(i.x)?i.x:an.x,0,Number.isFinite(i.z)?i.z:an.z),k.yaw=Number.isFinite(i.yaw)?i.yaw:an.yaw,k.pitch=Number.isFinite(i.pitch)?i.pitch:an.pitch,k.vel.set(0,0,0),k.crouched=!1,k.eye=1.68,k.bob=0,k.bobAmp=0,k.swayX=0,k.swayY=0,k.stamina=1,k.sprinting=!1,k.moving=!1,k.speed=0,k.stepDist=0,k.hidden=!1,k.noisePulse=0,k.sprintLock=!1,k.surface=Za(k.pos.x,k.pos.z).surface,L.flags.flashlightOn=!1,dr=Za(k.pos.x,k.pos.z),jr=null,sc="",ic="",gs="",Ka=void 0,Ic(),Uc(),Gr.classList.add("hidden"),Ei.classList.add("hidden"),j("mbtn-crouch")?.classList.remove("active"),j("mbtn-sprint")?.classList.remove("active"),j("mbtn-flashlight")?.classList.remove("active"),ys.step(1e-4,{})}function Gh(i){Yr=null,ta=!1,ao=null,qt="playing",tx(),Pc.classList.add("hidden"),Vr.classList.add("hidden"),Vr.classList.remove("menu-visible"),Lc.classList.remove("hidden"),Dc.classList.toggle("hidden",!$a),Ri.classList.add("hidden"),Ri.innerHTML="",Ms.classList.remove("show"),Ms.classList.add("hidden"),Wi&&Wi.classList.remove("hidden"),i?(kr=8.2,Wr.classList.remove("hidden")):(kr=0,Wr.classList.add("hidden")),Qr(),Ka=void 0,lo(L.selectedId&&Yt(L.selectedId)?L.selectedId:L.inv[0]||null),L.selectedId&&!Yt(L.selectedId)&&(L.selectedId=L.inv[0]||null),Nc(),Oh(),Cn(!0),xr(),en(!0),ex(),Zr=performance.now(),Ys=12,Wh(!0),An(!1),kc()}function tx(){bt==="inventory"&&Yn(),bt=null,Mn.innerHTML="",_n=null,ce=null,ei=null,Xi=null}function ex(){try{rt.setVolumes(Kt.muted?0:Kt.master,Kt.music)}catch{}}function uo(){L=oo(),L.visitorTalked=0,Si=0,Gc(),Gh(!0),rt.pickup()}function nx(){const i=Hh();if(!i){uo();return}const t=oo(),e=i.S||{};L={...t,...e,flags:{...t.flags,...e.flags||{}},pickupsTaken:{...e.pickupsTaken||{}},docRead:{...e.docRead||{}},visited:{...e.visited||{waiting:!0}},inv:Array.isArray(e.inv)?e.inv.filter(n=>$e[n]):[],player:{...an,...e.player||{}}},Si=Number(e.visitorTalked)||0,L.visitorTalked=Si,Gc(),Gh(!1),Pe("Сохранение загружено. Вы продолжаете с того же места.","info","save",3200),rt.uiOpen()}function ix(){for(const i of _r)_i({pos:new T(i.x,1.15,i.z),radius:1.9,enabled:()=>!0,priority:1,prompt:()=>i.unlocked?{action:i.target>.5?"Закрыть":"Открыть",target:i.label}:{action:i.lockType==="keypad"?"Ввести код":Yt("back_key")&&i.lockType==="key"?"Открыть ключом":"Открыть",target:i.label+" · ЗАПЕРТО"},act:()=>kh(i)});_i({pos:new T(1.85,1.5,1.32),radius:1.85,enabled:()=>In.ringing&&!L.flags.phoneAnswered,prompt:()=>({action:"Ответить",target:"НА ЗВОНОК · ВНУТРЕННЯЯ СВЯЗЬ"}),act:G1}),_i({pos:new T(-9,1.1,-4.8),radius:2.1,enabled:()=>!L.pickupsTaken.locker_key,prompt:()=>L.flags.lockerOpened?{action:"Забрать",target:"КЛЮЧ ОТ ЗАПАСНОГО ВЫХОДА"}:{action:Yt("paperclip")?"Вскрыть скрепкой":"Осмотреть",target:"ШКАФЧИК ДЕЖУРНОГО №3"},act:Z1}),_i({pos:new T(-6.05,.86,-6.86),radius:1.9,prompt:()=>({action:"Прочитать",target:"ПАМЯТКУ ДЕЖУРНОМУ"}),act:U1}),_i({pos:new T(8.05,1.3,7.25),radius:2.5,prompt:()=>({action:"Поговорить",target:"ПОСЕТИТЕЛЬ"}),act:W1}),_i({pos:new T(-1,1.2,-7.32),radius:2.1,enabled:()=>!L.flags.ended,prompt:()=>({action:Yt("back_key")?"Открыть":"Осмотреть",target:"ЗАПАСНЫЙ ВЫХОД"}),act:X1}),_i({pos:new T(-2.9,1.55,-7.3),radius:2.1,enabled:()=>!L.flags.ended,prompt:()=>({action:Yt("crowbar")?"Разбить монтировкой":"Осмотреть",target:"ЗАКОЛОЧЕННОЕ ОКНО"}),act:q1}),_i({pos:new T(6,1.25,-7.28),radius:2.35,enabled:()=>!L.flags.ended,prompt:()=>({action:Yt("pass")?"Выход с пропуском":"Подойти к охране",target:"ГЛАВНЫЙ ВХОД"}),act:Y1})}const De={keys:new Set,touchSprint:!1,joy:{x:0,y:0,active:!1,id:null}};let Tn=null,sc="",Sd="",Ys=12,Zr=performance.now();function bd(i,t){if(qt!=="playing"||bt||L.flags.ended)return;const e=.0022*(Number(Kt.sens)||1);k.yaw-=i*e,k.pitch=Xe(k.pitch-t*e,-1.3,1.3),k.swayX=Xe(k.swayX+i*.006,-.85,.85),k.swayY=Xe(k.swayY+t*.006,-.85,.85)}function sx(i){const t=i.code;if(bt==="keypad"){/^Digit[0-9]$/.test(t)?(i.preventDefault(),Ha(t.slice(5))):/^Numpad[0-9]$/.test(t)?(i.preventDefault(),Ha(t.slice(6))):t==="Backspace"?(i.preventDefault(),ce&&!ce.busy&&(ce.code=ce.code.slice(0,-1),Zn(),rt.keypadBeep(!1))):t==="Enter"||t==="NumpadEnter"?(i.preventDefault(),Ha("ok")):t==="Escape"&&(i.preventDefault(),ye());return}if(bt==="dialog"){["Enter","Space","KeyE"].includes(t)?(i.preventDefault(),Nh()):t==="Escape"&&(i.preventDefault(),qr());return}if(bt==="doc"){["Escape","KeyE","Space","Enter"].includes(t)&&(i.preventDefault(),ja());return}if(t==="Escape"){i.preventDefault(),P1();return}if(t==="Tab"&&bt==="inventory"){i.preventDefault(),ye();return}if(t==="KeyM"&&bt==="map"){i.preventDefault(),ye();return}if(t==="Enter"||t==="Space"){const e=i.target?.tagName;e!=="BUTTON"&&e!=="INPUT"&&i.preventDefault()}}function wd(){if(qt!=="playing"||bt||L.flags.ended)return;const i=jr;if(!(!i||!i.enabled())){try{i.act()}catch(t){console.error(t)}gs="",xn(.55)}}function rx(){window.addEventListener("keydown",o=>{const l=o.target?.tagName;if(l==="INPUT"||l==="TEXTAREA"||l==="SELECT"||(xi(),o.repeat&&!/^(KeyW|KeyA|KeyS|KeyD|Arrow)/.test(o.code)&&bt))return;if(bt){sx(o);return}if(qt!=="playing")return;const c=o.code;if(c==="Escape"){o.preventDefault(),fr();return}if(c==="Tab"){o.preventDefault(),Qa();return}if(c==="KeyE"){o.repeat||wd();return}if(c==="KeyF"){o.repeat||tc();return}if(c==="KeyC"||c==="ControlLeft"){o.repeat||yd();return}if(c==="KeyM"){o.repeat||Bc();return}if(c==="KeyQ"){o.repeat||(R1(o.shiftKey?-1:1),xn(.5));return}if(/^Digit[0-9]$/.test(c)){if(!o.repeat){const u=c==="Digit0"?9:Number(c.slice(5))-1;L.inv[u]&&(Ja(L.inv[u]),xn(.6))}return}["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","ShiftLeft","ShiftRight"].includes(c)&&(o.preventDefault(),De.keys.add(c))}),window.addEventListener("keyup",o=>{De.keys.delete(o.code)}),window.addEventListener("blur",()=>{ai(),Tn=null}),document.addEventListener("visibilitychange",()=>{document.hidden&&(ai(),Tn=null)}),document.addEventListener("mousemove",o=>{qt!=="playing"||bt||L.flags.ended||document.pointerLockElement===mn&&bd(o.movementX||0,o.movementY||0)}),mn.addEventListener("contextmenu",o=>o.preventDefault()),mn.addEventListener("pointerdown",o=>{if(!(qt!=="playing"||bt||L.flags.ended)&&(o.pointerType==="mouse"&&document.pointerLockElement!==mn&&kc(),Tn===null)){Tn={id:o.pointerId,x:o.clientX,y:o.clientY};try{mn.setPointerCapture(o.pointerId)}catch{}}}),mn.addEventListener("pointermove",o=>{if(!Tn||Tn.id!==o.pointerId||qt!=="playing"||bt||L.flags.ended||document.pointerLockElement===mn)return;const l=o.clientX-Tn.x,c=o.clientY-Tn.y;Tn.x=o.clientX,Tn.y=o.clientY;const u=o.pointerType==="mouse"?1.5:2;bd(l*u,c*u)});const i=o=>{if(Tn&&Tn.id===o.pointerId){Tn=null;try{mn.releasePointerCapture(o.pointerId)}catch{}}};mn.addEventListener("pointerup",i),mn.addEventListener("pointercancel",i),window.addEventListener("pointerdown",()=>xi());const t=j("joystick"),e=j("joystick-knob"),n=o=>{if(!De.joy.active||o.pointerId!==De.joy.id||!t)return;const l=t.getBoundingClientRect(),c=l.left+l.width/2,u=l.top+l.height/2;let h=o.clientX-c,d=o.clientY-u;const f=l.width*.33,g=Math.hypot(h,d);g>f&&(h*=f/g,d*=f/g),e&&(e.style.transform=`translate(${h}px, ${d}px)`),De.joy.x=h/f,De.joy.y=d/f},s=o=>{o.pointerId===De.joy.id&&(De.joy.active=!1,De.joy.id=null,De.joy.x=0,De.joy.y=0,e&&(e.style.transform="translate(0, 0)"))};t&&(t.addEventListener("pointerdown",o=>{if(!(qt!=="playing"||bt||L.flags.ended)){o.preventDefault(),De.joy.active=!0,De.joy.id=o.pointerId;try{t.setPointerCapture(o.pointerId)}catch{}n(o)}}),t.addEventListener("pointermove",n),t.addEventListener("pointerup",s),t.addEventListener("pointercancel",s));const r=(o,l)=>{const c=j(o);c&&c.addEventListener("pointerdown",u=>{u.preventDefault(),!(qt!=="playing"||bt||L.flags.ended)&&(c.classList.add("active"),setTimeout(()=>c.classList.remove("active"),160),l(u))})};r("mbtn-interact",wd),r("mbtn-flashlight",()=>tc()),r("mbtn-inventory",()=>Qa()),r("mbtn-crouch",()=>yd());const a=j("mbtn-sprint");if(a){const o=c=>{c.preventDefault(),!(qt!=="playing"||bt||L.flags.ended)&&(De.touchSprint=!0,a.classList.add("active"))},l=()=>{De.touchSprint=!1,a.classList.remove("active")};a.addEventListener("pointerdown",o),a.addEventListener("pointerup",l),a.addEventListener("pointercancel",l),a.addEventListener("pointerleave",l)}Kl?.addEventListener("click",o=>{const l=o.target.closest(".qslot[data-item]");!l||qt!=="playing"||bt||L.flags.ended||(Ja(l.dataset.item),xn(.6),l.blur())})}function ax(){j("hud-map").innerHTML=ms("map"),j("hud-pause").innerHTML=ms("pause"),j("stealth-icon").innerHTML=ms("eye"),j("prompt-key").textContent=$a?"▶":"E",j("btn-new").addEventListener("click",()=>{xi(),rt.uiClick(),uo()}),j("btn-continue").addEventListener("click",()=>{xi(),rt.uiClick(),nx()}),j("btn-howto").addEventListener("click",()=>{xi(),rt.uiClick(),Q1()}),j("btn-settings").addEventListener("click",()=>{xi(),rt.uiClick(),Bh("menu")}),j("menu-sound").addEventListener("click",()=>{Kt.muted=!Kt.muted,Sh(),Kt.muted||xi(),en(!0),Hc(),rt.uiClick()}),j("hud-pause").addEventListener("click",()=>{rt.uiClick(),fr()}),j("hud-map").addEventListener("click",()=>{rt.uiClick(),Bc()});for(const i of["btn-new","btn-continue","btn-howto","btn-settings","menu-sound"])j(i).addEventListener("mouseenter",()=>{ql&&rt.uiHover()});window.addEventListener("resize",()=>{zh()}),$a&&document.body.classList.add("is-touch")}function rc(i){for(const t of Yl){const e=e1(i,t);t.light.intensity=t.base*e,t.tubeMat.emissiveIntensity=.08+2.2*e,t.coneMat&&(t.coneMat.opacity=t.coneOpacity*(.35+.65*e))}}function ox(i){for(const t of _r){if(t.autoClose>0&&(t.autoClose-=i,t.autoClose<=0&&t.target>.5)){t.target=0;const e=hr({x:t.x,z:t.z},14);e>.04&&rt.doorCreak({pan:hn(t.x,t.z),volume:.3*e+.06,close:!0})}if(t.openAmt!==t.target){const e=t.target>t.openAmt?5.4:4.4;t.openAmt=gn(t.openAmt,t.target,e,i),Math.abs(t.openAmt-t.target)<.004&&(t.openAmt=t.target),t.group.rotation.y=-t.openAmt*t.openDir*1.62}}}function lx(i,t){const e=Math.sin(t*.06)*4.4+.4,n=Math.sin(t*.1+1)*.28;ze.position.set(e,1.62+Math.sin(t*.33)*.018,n),ze.lookAt(Math.sin(t*.06+.85)*4.6,1.42+Math.sin(t*.12)*.1,1.5),ze.fov=68,ze.updateProjectionMatrix()}function cx(i){const t=De.keys,e=(t.has("KeyW")||t.has("ArrowUp")?1:0)-(t.has("KeyS")||t.has("ArrowDown")?1:0),n=(t.has("KeyD")||t.has("ArrowRight")?1:0)-(t.has("KeyA")||t.has("ArrowLeft")?1:0);let s=e+Xe(-De.joy.y,-1,1),r=n+Xe(De.joy.x,-1,1);const a=Math.hypot(s,r);a>1&&(s/=a,r/=a);const o=Math.hypot(s,r)>.1,l=(t.has("ShiftLeft")||t.has("ShiftRight")||De.touchSprint)&&s>.25;k.sprintLock&&k.stamina>.3&&(k.sprintLock=!1);const c=l&&!k.crouched&&!k.sprintLock&&k.stamina>.02&&o;c?(k.stamina=Math.max(0,k.stamina-i*.24),k.stamina<=.001&&(k.sprintLock=!0)):k.stamina=Math.min(1,k.stamina+i*(o?.15:.22));const u=k.crouched?1.5:c?4.4:2.75,h=-Math.sin(k.yaw),d=-Math.cos(k.yaw),f=Math.cos(k.yaw),g=-Math.sin(k.yaw),v=(h*s+f*r)*u,m=(d*s+g*r)*u,p=o?13:16;k.vel.x=gn(k.vel.x,v,p,i),k.vel.z=gn(k.vel.z,m,p,i);const y=k.crouched?.23:.3,b=k.pos.x,M=k.pos.z;(Math.abs(k.vel.x)>1e-4||Math.abs(k.vel.z)>1e-4)&&Zl(k.pos,k.vel.x*i,k.vel.z*i,y);const C=Math.hypot(k.pos.x-b,k.pos.z-M)/Math.max(i,1e-4);k.speed=C,k.moving=C>.25,k.sprinting=c&&C>1.2,k.moving||(k.vel.x*=1-Math.min(1,i*8),k.vel.z*=1-Math.min(1,i*8)),k.bobAmp=gn(k.bobAmp,k.moving?k.sprinting?1.35:k.crouched?.55:.85:0,7,i),k.bob+=i*C*(k.sprinting?3.3:2.9),k.stepDist+=C*i;const A=k.sprinting?1.3:k.crouched?1:.88;if(k.stepDist>=A&&k.moving){k.stepDist=0;const R=k.surface||"tile";rt.footstep(R,{volume:k.crouched?.34:k.sprinting?.95:.62,crouch:k.crouched,sprint:k.sprinting});const W=k.crouched?1.9:k.sprinting?6.8:3.7;Fn(k.pos.x,k.pos.z,W,"step")}k.swayX=gn(k.swayX,-r*.4,5,i),k.swayY=gn(k.swayY,Math.sin(k.bob)*.16*k.bobAmp,5,i),k.eye=gn(k.eye,k.crouched?1.02:1.68,9,i);const P=Math.sin(k.bob)*.03*k.bobAmp,w=Math.sin(k.bob*.5)*.009*k.bobAmp+r*.006;ze.position.set(k.pos.x,k.eye+P,k.pos.z),ze.rotation.set(k.pitch,k.yaw,w);const x=k.sprinting?77:72;Math.abs(ze.fov-x)>.02&&(ze.fov=gn(ze.fov,x,6,i),ze.updateProjectionMatrix())}function ux(){const i=k.pos.x,t=k.pos.z;for(const e of or)if(e.cover&&!(e.active&&!e.active())&&i>e.minX-.78&&i<e.maxX+.78&&t>e.minZ-.78&&t<e.maxZ+.78)return!0;return!1}function dx(){k.hidden=k.crouched&&k.speed<.35&&ux()}function hx(){const i=-Math.sin(k.yaw),t=-Math.cos(k.yaw);let e=null,n=1e9;for(const a of wh){if(!a.enabled())continue;const o=a.pos.x-k.pos.x,l=a.pos.z-k.pos.z,c=Math.hypot(o,l);if(c>a.radius)continue;const u=c>.001?(o*i+l*t)/c:1;if(u<.05&&c>1)continue;const h=c-u*.9+a.priority*.45;h<n&&(n=h,e=a)}if(jr=e,!e){Ei.classList.contains("hidden")||Ei.classList.add("hidden"),gs="";return}const s=e.prompt(),r=s.action+"|"+s.target;r!==gs&&(gs=r,b1.textContent=s.action,w1.textContent=s.target?" "+s.target:""),Ei.classList.remove("hidden")}function Wh(i=!1){let t=0,e=!1;for(const g of lr)g.awareness>t&&(t=g.awareness),g.state==="chase"&&(e=!0);const n=k.hidden&&!e&&t<.4;let s="calm",r="ТИХО",a=t*100,o="eye";e?(s="alert",r="ЗАМЕЧЕН",a=100,o="alert"):t>=.4?(s="wary",r="ПОДОЗРЕНИЕ",o="alert"):n&&(s="hiding",r="В УКРЫТИИ",o="eyeOff",a=Math.min(100,a+6)),a=Xe(a,0,100);const l=`${s}|${r}|${Math.round(a/2)}`;if(!i&&l===sc){const g=n&&qt==="playing"&&!bt&&!L.flags.ended;Gr.classList.toggle("hidden",!g);return}sc=l;const c=j("stealth-hud");c&&(c.className=`stealth ${s}`);const u=j("stealth-label");u&&(u.textContent=r);const h=j("stealth-fill");h&&(h.style.width=`${a.toFixed(0)}%`);const d=j("stealth-icon");d&&(d.innerHTML=ms(o));const f=n&&qt==="playing"&&!bt&&!L.flags.ended;Gr.classList.toggle("hidden",!f)}function fx(i,t){L.flags.ended||(L.time+=i,L.minutes+=i*.08),kr>0&&(kr-=i,kr<=0&&Wr.classList.add("hidden")),Cn(),!bt&&!L.flags.ended&&cx(i),ox(i);for(const o of lr)o.update(i,t);ec(i,t),rc(t),$l(i,t),ti&&Xl(ti,t),dx(),!bt&&!L.flags.ended?hx():Ei.classList.contains("hidden")||(Ei.classList.add("hidden"),jr=null,gs=""),Wh();const e=Za(k.pos.x,k.pos.z);e!==dr&&(dr=e,k.surface=e.surface,Oh(),L.visited[e.id]||(L.visited[e.id]=!0,An(!1)),e.id==="corridor"&&!L.flags.enteredCorridor&&(L.flags.enteredCorridor=!0,Pe("Коридор. Где-то неподалёку звонит внутренняя связь.","info","phone",4600),Cn(!0),Ys=Math.min(Ys,3),An(!1)));const n=!bt&&!L.flags.ended&&!!L.selectedId&&Yt(L.selectedId);if(b_(si,i,{hasItem:n,bob:k.bob,swayX:k.swayX,swayY:k.swayY}),xr(),ue.on&&(ue.beam.intensity=ue.base*(.93+.05*Math.sin(t*37)+.02*Math.sin(t*13.7))),!bt&&!L.flags.ended&&ys.step(i,{player:{x:k.pos.x,z:k.pos.z},playerRadius:k.crouched?.24:.3,playerHeight:k.crouched?1.15:1.7,playerVel:{x:k.vel.x,z:k.vel.z},playerMoving:k.moving}),k.noisePulse=gn(k.noisePulse,0,2.5,i),!bt&&!L.flags.ended&&(tl-=i,tl<=0)){tl=24+Math.random()*26;const o=["steps","door","knock","buzz"];rt.playAmbientEvent(o[Math.floor(Math.random()*o.length)])}let s=0,r=!1;for(const o of lr)o.state==="chase"&&(r=!0),o.awareness>s&&(s=o.awareness);rt.setTension(Xe(s*.65+(r?.45:0)+(k.sprinting?.08:0))),rt.listenerPos={x:k.pos.x,y:1.6,z:k.pos.z};const a=_h((Math.floor(L.minutes)%1440+1440)%1440);a!==Sd&&(Sd=a,md&&(md.textContent=a)),Ys-=i,Ys<=0&&(Ys=15,!L.flags.ended&&qt==="playing"&&An(!1))}function Xh(i){requestAnimationFrame(Xh);let t=(i-Zr)/1e3;Zr=i,(!Number.isFinite(t)||t<=0)&&(t=.016),t=Math.min(t,.05),Vn+=t,qt==="playing"?fx(t,Vn):qt==="ending"?(Yr&&!ta&&(nc-=t,nc<=0&&K1(Yr)),rc(Vn),$l(t,Vn),ti&&Xl(ti,Vn),ec(t,Vn)):(lx(t,Vn),rc(Vn),$l(t,Vn),ti&&Xl(ti,Vn),ec(t,Vn)),rt.tick(t),bt==="inventory"&&k1(t),ci.render(st,ze)}function px(){const i=[["Пробуем открыть замок...",16],["Подключаем аварийное освещение...",38],["Настраиваем камеры наблюдения...",64],["Проверяем журнал дежурного...",86],["Смена принята. Удачи.",100]];let t=0;const e=j("boot-bar-fill"),n=j("boot-status"),s=()=>{if(t<i.length){const[r,a]=i[t++];n&&(n.textContent=r),e&&(e.style.width=a+"%"),setTimeout(s,t===i.length?420:260)}else Pc.classList.add("boot-out"),setTimeout(()=>{Vr.classList.remove("hidden"),Vc()},640)};setTimeout(s,260)}function mx(){ax(),rx(),Va(),x1();for(const i of y1)lr.push(new M1(i));ix(),L=oo(),Si=0,Gc(),Vh(),requestAnimationFrame(i=>{Zr=i,requestAnimationFrame(Xh)}),px()}mx();
