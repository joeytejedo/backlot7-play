(()=>{var ed=0,ah=1,td=2;var Xu=1,nl=2,ci=3,Xn=0,jt=1,qt=2;var Pi=0,Vs=1,Xs=2,ch=3,lh=4,nd=5,ji=100,id=101,sd=102,hh=103,uh=104,rd=200,od=201,ad=202,cd=203,Mc=204,bc=205,ld=206,hd=207,ud=208,fd=209,dd=210,pd=211,md=212,gd=213,xd=214,_d=0,yd=1,vd=2,Lo=3,Md=4,bd=5,Sd=6,Ed=7,qu=0,Td=1,wd=2,Li=0,Ad=1,Rd=2,Cd=3,Pd=4,il=5,Ld=6,fh="attached",Id="detached",Yu=300,qs=301,Ys=302,Sc=303,Ec=304,pa=306,mn=1e3,bn=1001,Ir=1002,Nt=1003,Io=1004;var Ar=1005;var cn=1006,sl=1007;var Di=1008;var Ii=1009,Dd=1010,Ud=1011,rl=1012,Zu=1013,Ri=1014,hi=1015,Dr=1016,Ku=1017,Ju=1018,ts=1020,Nd=1021,An=1023,Fd=1024,Od=1025,ns=1026,Zs=1027,Bd=1028,$u=1029,Hd=1030,ju=1031,Qu=1033,ka=33776,Va=33777,Ga=33778,Wa=33779,dh=35840,ph=35841,mh=35842,gh=35843,ef=36196,xh=37492,_h=37496,yh=37808,vh=37809,Mh=37810,bh=37811,Sh=37812,Eh=37813,Th=37814,wh=37815,Ah=37816,Rh=37817,Ch=37818,Ph=37819,Lh=37820,Ih=37821,Xa=36492,Dh=36494,Uh=36495,zd=36283,Nh=36284,Fh=36285,Oh=36286,kd=2200,Vd=2201,Gd=2202,Ks=2300,ss=2301,qa=2302,Bs=2400,Hs=2401,Do=2402,ol=2500,Wd=2501,tf=0,ma=1,Wr=2,nf=3e3,is=3001,Xd=3200,qd=3201,sf=0,Yd=1,Rn="",Ye="srgb",Ft="srgb-linear",al="display-p3",ga="display-p3-linear",Uo="linear",pt="srgb",No="rec709",Fo="p3";var xs=7680;var Bh=519,Zd=512,Kd=513,Jd=514,rf=515,$d=516,jd=517,Qd=518,ep=519,Tc=35044;var Hh="300 es",wc=1035,ui=2e3,Oo=2001,fi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],zh=1234567,Rr=Math.PI/180,Js=180/Math.PI;function Bn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Kt[i&255]+Kt[i>>8&255]+Kt[i>>16&255]+Kt[i>>24&255]+"-"+Kt[e&255]+Kt[e>>8&255]+"-"+Kt[e>>16&15|64]+Kt[e>>24&255]+"-"+Kt[t&63|128]+Kt[t>>8&255]+"-"+Kt[t>>16&255]+Kt[t>>24&255]+Kt[n&255]+Kt[n>>8&255]+Kt[n>>16&255]+Kt[n>>24&255]).toLowerCase()}function $t(i,e,t){return Math.max(e,Math.min(t,i))}function cl(i,e){return(i%e+e)%e}function tp(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function np(i,e,t){return i!==e?(t-i)/(e-i):0}function Cr(i,e,t){return(1-t)*i+t*e}function ip(i,e,t,n){return Cr(i,e,1-Math.exp(-t*n))}function sp(i,e=1){return e-Math.abs(cl(i,e*2)-e)}function rp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function op(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function ap(i,e){return i+Math.floor(Math.random()*(e-i+1))}function cp(i,e){return i+Math.random()*(e-i)}function lp(i){return i*(.5-Math.random())}function hp(i){i!==void 0&&(zh=i);let e=zh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function up(i){return i*Rr}function fp(i){return i*Js}function Ac(i){return(i&i-1)===0&&i!==0}function dp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Bo(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function pp(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),m=r((n-e)/2),x=o((n-e)/2);switch(s){case"XYX":i.set(a*h,c*u,c*f,a*l);break;case"YZY":i.set(c*f,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*f,a*h,a*l);break;case"XZX":i.set(a*h,c*x,c*m,a*l);break;case"YXY":i.set(c*m,a*h,c*x,a*l);break;case"ZYZ":i.set(c*x,c*m,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Wn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ct(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var of={DEG2RAD:Rr,RAD2DEG:Js,generateUUID:Bn,clamp:$t,euclideanModulo:cl,mapLinear:tp,inverseLerp:np,lerp:Cr,damp:ip,pingpong:sp,smoothstep:rp,smootherstep:op,randInt:ap,randFloat:cp,randFloatSpread:lp,seededRandom:hp,degToRad:up,radToDeg:fp,isPowerOfTwo:Ac,ceilPowerOfTwo:dp,floorPowerOfTwo:Bo,setQuaternionFromProperEuler:pp,normalize:ct,denormalize:Wn},Ne=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos($t(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},We=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],m=n[5],x=n[8],v=s[0],g=s[3],d=s[6],E=s[1],M=s[4],_=s[7],y=s[2],p=s[5],b=s[8];return r[0]=o*v+a*E+c*y,r[3]=o*g+a*M+c*p,r[6]=o*d+a*_+c*b,r[1]=l*v+h*E+u*y,r[4]=l*g+h*M+u*p,r[7]=l*d+h*_+u*b,r[2]=f*v+m*E+x*y,r[5]=f*g+m*M+x*p,r[8]=f*d+m*_+x*b,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,f=a*c-h*r,m=l*r-o*c,x=t*u+n*f+s*m;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/x;return e[0]=u*v,e[1]=(s*l-h*n)*v,e[2]=(a*n-s*o)*v,e[3]=f*v,e[4]=(h*t-s*c)*v,e[5]=(s*r-a*t)*v,e[6]=m*v,e[7]=(n*c-l*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Ya.makeScale(e,t)),this}rotate(e){return this.premultiply(Ya.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ya.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ya=new We;function af(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ur(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function mp(){let i=Ur("canvas");return i.style.display="block",i}var kh={};function Pr(i){i in kh||(kh[i]=!0,console.warn(i))}var Vh=new We().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Gh=new We().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Qr={[Ft]:{transfer:Uo,primaries:No,toReference:i=>i,fromReference:i=>i},[Ye]:{transfer:pt,primaries:No,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[ga]:{transfer:Uo,primaries:Fo,toReference:i=>i.applyMatrix3(Gh),fromReference:i=>i.applyMatrix3(Vh)},[al]:{transfer:pt,primaries:Fo,toReference:i=>i.convertSRGBToLinear().applyMatrix3(Gh),fromReference:i=>i.applyMatrix3(Vh).convertLinearToSRGB()}},gp=new Set([Ft,ga]),it={enabled:!0,_workingColorSpace:Ft,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!gp.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,e,t){if(this.enabled===!1||e===t||!e||!t)return i;let n=Qr[e].toReference,s=Qr[t].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,e){return this.convert(i,this._workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this._workingColorSpace)},getPrimaries:function(i){return Qr[i].primaries},getTransfer:function(i){return i===Rn?Uo:Qr[i].transfer}};function Gs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Za(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var _s,Ho=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{_s===void 0&&(_s=Ur("canvas")),_s.width=e.width,_s.height=e.height;let n=_s.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=_s}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ur("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Gs(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Gs(t[n]/255)*255):t[n]=Gs(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},xp=0,zo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:xp++}),this.uuid=Bn(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ka(s[o].image)):r.push(Ka(s[o]))}else r=Ka(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ka(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ho.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var _p=0,It=class i extends fi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=bn,s=bn,r=cn,o=Di,a=An,c=Ii,l=i.DEFAULT_ANISOTROPY,h=Rn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_p++}),this.uuid=Bn(),this.name="",this.source=new zo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ne(0,0),this.repeat=new Ne(1,1),this.center=new Ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(Pr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===is?Ye:Rn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Yu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case mn:e.x=e.x-Math.floor(e.x);break;case bn:e.x=e.x<0?0:1;break;case Ir:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case mn:e.y=e.y-Math.floor(e.y);break;case bn:e.y=e.y<0?0:1;break;case Ir:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Pr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Ye?is:nf}set encoding(e){Pr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===is?Ye:Rn}};It.DEFAULT_IMAGE=null;It.DEFAULT_MAPPING=Yu;It.DEFAULT_ANISOTROPY=1;var at=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],m=c[5],x=c[9],v=c[2],g=c[6],d=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(x-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(x+g)<.1&&Math.abs(l+m+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(l+1)/2,_=(m+1)/2,y=(d+1)/2,p=(h+f)/4,b=(u+v)/4,D=(x+g)/4;return M>_&&M>y?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=p/n,r=b/n):_>y?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=p/s,r=D/s):y<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(y),n=b/r,s=D/r),this.set(n,s,r,t),this}let E=Math.sqrt((g-x)*(g-x)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(E)<.001&&(E=1),this.x=(g-x)/E,this.y=(u-v)/E,this.z=(f-h)/E,this.w=Math.acos((l+m+d-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Rc=class extends fi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new at(0,0,e,t),this.scissorTest=!1,this.viewport=new at(0,0,e,t);let s={width:e,height:t,depth:1};n.encoding!==void 0&&(Pr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===is?Ye:Rn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:cn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new It(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){(this.width!==e||this.height!==t||this.depth!==n)&&(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new zo(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},di=class extends Rc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ko=class extends It{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Cc=class extends It{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var rt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],m=r[o+1],x=r[o+2],v=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=m,e[t+2]=x,e[t+3]=v;return}if(u!==v||c!==f||l!==m||h!==x){let g=1-a,d=c*f+l*m+h*x+u*v,E=d>=0?1:-1,M=1-d*d;if(M>Number.EPSILON){let y=Math.sqrt(M),p=Math.atan2(y,d*E);g=Math.sin(g*p)/y,a=Math.sin(a*p)/y}let _=a*E;if(c=c*g+f*_,l=l*g+m*_,h=h*g+x*_,u=u*g+v*_,g===1-a){let y=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=y,l*=y,h*=y,u*=y}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],f=r[o+1],m=r[o+2],x=r[o+3];return e[t]=a*x+h*u+c*m-l*f,e[t+1]=c*x+h*f+l*u-a*m,e[t+2]=l*x+h*m+a*f-c*u,e[t+3]=h*x-a*u-c*f-l*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),f=c(n/2),m=c(s/2),x=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*m*x,this._y=l*m*u-f*h*x,this._z=l*h*x+f*m*u,this._w=l*h*u-f*m*x;break;case"YXZ":this._x=f*h*u+l*m*x,this._y=l*m*u-f*h*x,this._z=l*h*x-f*m*u,this._w=l*h*u+f*m*x;break;case"ZXY":this._x=f*h*u-l*m*x,this._y=l*m*u+f*h*x,this._z=l*h*x+f*m*u,this._w=l*h*u-f*m*x;break;case"ZYX":this._x=f*h*u-l*m*x,this._y=l*m*u+f*h*x,this._z=l*h*x-f*m*u,this._w=l*h*u+f*m*x;break;case"YZX":this._x=f*h*u+l*m*x,this._y=l*m*u+f*h*x,this._z=l*h*x-f*m*u,this._w=l*h*u-f*m*x;break;case"XZY":this._x=f*h*u-l*m*x,this._y=l*m*u-f*h*x,this._z=l*h*x+f*m*u,this._w=l*h*u+f*m*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(h-c)*m,this._y=(r-l)*m,this._z=(o-s)*m}else if(n>a&&n>u){let m=2*Math.sqrt(1+n-a-u);this._w=(h-c)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+l)/m}else if(a>u){let m=2*Math.sqrt(1+a-n-u);this._w=(r-l)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(c+h)/m}else{let m=2*Math.sqrt(1+u-n-a);this._w=(o-s)/m,this._x=(r+l)/m,this._y=(c+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs($t(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let m=1-t;return this._w=m*o+t*this._w,this._x=m*n+t*this._x,this._y=m*s+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(s),n*Math.sin(r),n*Math.cos(r),t*Math.sin(s))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Wh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Wh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ja.copy(this).projectOnVector(e),this.sub(Ja)}reflect(e){return this.sub(Ja.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos($t(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ja=new L,Wh=new rt,Cn=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Nn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Nn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Nn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Nn):Nn.fromBufferAttribute(r,o),Nn.applyMatrix4(e.matrixWorld),this.expandByPoint(Nn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),eo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),eo.copy(n.boundingBox)),eo.applyMatrix4(e.matrixWorld),this.union(eo)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Nn),Nn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(xr),to.subVectors(this.max,xr),ys.subVectors(e.a,xr),vs.subVectors(e.b,xr),Ms.subVectors(e.c,xr),Si.subVectors(vs,ys),Ei.subVectors(Ms,vs),Yi.subVectors(ys,Ms);let t=[0,-Si.z,Si.y,0,-Ei.z,Ei.y,0,-Yi.z,Yi.y,Si.z,0,-Si.x,Ei.z,0,-Ei.x,Yi.z,0,-Yi.x,-Si.y,Si.x,0,-Ei.y,Ei.x,0,-Yi.y,Yi.x,0];return!$a(t,ys,vs,Ms,to)||(t=[1,0,0,0,1,0,0,0,1],!$a(t,ys,vs,Ms,to))?!1:(no.crossVectors(Si,Ei),t=[no.x,no.y,no.z],$a(t,ys,vs,Ms,to))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Nn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Nn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ni),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},ni=[new L,new L,new L,new L,new L,new L,new L,new L],Nn=new L,eo=new Cn,ys=new L,vs=new L,Ms=new L,Si=new L,Ei=new L,Yi=new L,xr=new L,to=new L,no=new L,Zi=new L;function $a(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Zi.fromArray(i,r);let a=s.x*Math.abs(Zi.x)+s.y*Math.abs(Zi.y)+s.z*Math.abs(Zi.z),c=e.dot(Zi),l=t.dot(Zi),h=n.dot(Zi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var yp=new Cn,_r=new L,ja=new L,Sn=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):yp.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;_r.subVectors(e,this.center);let t=_r.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(_r,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ja.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(_r.copy(e.center).add(ja)),this.expandByPoint(_r.copy(e.center).sub(ja))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},ii=new L,Qa=new L,io=new L,Ti=new L,ec=new L,so=new L,tc=new L,$s=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ii)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ii.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ii.copy(this.origin).addScaledVector(this.direction,t),ii.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Qa.copy(e).add(t).multiplyScalar(.5),io.copy(t).sub(e).normalize(),Ti.copy(this.origin).sub(Qa);let r=e.distanceTo(t)*.5,o=-this.direction.dot(io),a=Ti.dot(this.direction),c=-Ti.dot(io),l=Ti.lengthSq(),h=Math.abs(1-o*o),u,f,m,x;if(h>0)if(u=o*c-a,f=o*a-c,x=r*h,u>=0)if(f>=-x)if(f<=x){let v=1/h;u*=v,f*=v,m=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),m=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),m=-u*u+f*(f+2*c)+l;else f<=-x?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),m=-u*u+f*(f+2*c)+l):f<=x?(u=0,f=Math.min(Math.max(-r,-c),r),m=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),m=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),m=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Qa).addScaledVector(io,f),m}intersectSphere(e,t){ii.subVectors(e.center,this.origin);let n=ii.dot(this.direction),s=ii.dot(ii)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ii)!==null}intersectTriangle(e,t,n,s,r){ec.subVectors(t,e),so.subVectors(n,e),tc.crossVectors(ec,so);let o=this.direction.dot(tc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ti.subVectors(this.origin,e);let c=a*this.direction.dot(so.crossVectors(Ti,so));if(c<0)return null;let l=a*this.direction.dot(ec.cross(Ti));if(l<0||c+l>o)return null;let h=-a*Ti.dot(tc);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Fe=class i{constructor(e,t,n,s,r,o,a,c,l,h,u,f,m,x,v,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,h,u,f,m,x,v,g)}set(e,t,n,s,r,o,a,c,l,h,u,f,m,x,v,g){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=h,d[10]=u,d[14]=f,d[3]=m,d[7]=x,d[11]=v,d[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/bs.setFromMatrixColumn(e,0).length(),r=1/bs.setFromMatrixColumn(e,1).length(),o=1/bs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,m=o*u,x=a*h,v=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=m+x*l,t[5]=f-v*l,t[9]=-a*c,t[2]=v-f*l,t[6]=x+m*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*h,m=c*u,x=l*h,v=l*u;t[0]=f+v*a,t[4]=x*a-m,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=m*a-x,t[6]=v+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*h,m=c*u,x=l*h,v=l*u;t[0]=f-v*a,t[4]=-o*u,t[8]=x+m*a,t[1]=m+x*a,t[5]=o*h,t[9]=v-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*h,m=o*u,x=a*h,v=a*u;t[0]=c*h,t[4]=x*l-m,t[8]=f*l+v,t[1]=c*u,t[5]=v*l+f,t[9]=m*l-x,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,m=o*l,x=a*c,v=a*l;t[0]=c*h,t[4]=v-f*u,t[8]=x*u+m,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=m*u+x,t[10]=f-v*u}else if(e.order==="XZY"){let f=o*c,m=o*l,x=a*c,v=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+v,t[5]=o*h,t[9]=m*u-x,t[2]=x*u-m,t[6]=a*h,t[10]=v*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(vp,e,Mp)}lookAt(e,t,n){let s=this.elements;return vn.subVectors(e,t),vn.lengthSq()===0&&(vn.z=1),vn.normalize(),wi.crossVectors(n,vn),wi.lengthSq()===0&&(Math.abs(n.z)===1?vn.x+=1e-4:vn.z+=1e-4,vn.normalize(),wi.crossVectors(n,vn)),wi.normalize(),ro.crossVectors(vn,wi),s[0]=wi.x,s[4]=ro.x,s[8]=vn.x,s[1]=wi.y,s[5]=ro.y,s[9]=vn.y,s[2]=wi.z,s[6]=ro.z,s[10]=vn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],m=n[13],x=n[2],v=n[6],g=n[10],d=n[14],E=n[3],M=n[7],_=n[11],y=n[15],p=s[0],b=s[4],D=s[8],S=s[12],T=s[1],A=s[5],N=s[9],G=s[13],P=s[2],I=s[6],U=s[10],O=s[14],W=s[3],V=s[7],K=s[11],k=s[15];return r[0]=o*p+a*T+c*P+l*W,r[4]=o*b+a*A+c*I+l*V,r[8]=o*D+a*N+c*U+l*K,r[12]=o*S+a*G+c*O+l*k,r[1]=h*p+u*T+f*P+m*W,r[5]=h*b+u*A+f*I+m*V,r[9]=h*D+u*N+f*U+m*K,r[13]=h*S+u*G+f*O+m*k,r[2]=x*p+v*T+g*P+d*W,r[6]=x*b+v*A+g*I+d*V,r[10]=x*D+v*N+g*U+d*K,r[14]=x*S+v*G+g*O+d*k,r[3]=E*p+M*T+_*P+y*W,r[7]=E*b+M*A+_*I+y*V,r[11]=E*D+M*N+_*U+y*K,r[15]=E*S+M*G+_*O+y*k,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],m=e[14],x=e[3],v=e[7],g=e[11],d=e[15];return x*(+r*c*u-s*l*u-r*a*f+n*l*f+s*a*m-n*c*m)+v*(+t*c*m-t*l*f+r*o*f-s*o*m+s*l*h-r*c*h)+g*(+t*l*u-t*a*m-r*o*u+n*o*m+r*a*h-n*l*h)+d*(-s*a*h-t*c*u+t*a*f+s*o*u-n*o*f+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],m=e[11],x=e[12],v=e[13],g=e[14],d=e[15],E=u*g*l-v*f*l+v*c*m-a*g*m-u*c*d+a*f*d,M=x*f*l-h*g*l-x*c*m+o*g*m+h*c*d-o*f*d,_=h*v*l-x*u*l+x*a*m-o*v*m-h*a*d+o*u*d,y=x*u*c-h*v*c-x*a*f+o*v*f+h*a*g-o*u*g,p=t*E+n*M+s*_+r*y;if(p===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let b=1/p;return e[0]=E*b,e[1]=(v*f*r-u*g*r-v*s*m+n*g*m+u*s*d-n*f*d)*b,e[2]=(a*g*r-v*c*r+v*s*l-n*g*l-a*s*d+n*c*d)*b,e[3]=(u*c*r-a*f*r-u*s*l+n*f*l+a*s*m-n*c*m)*b,e[4]=M*b,e[5]=(h*g*r-x*f*r+x*s*m-t*g*m-h*s*d+t*f*d)*b,e[6]=(x*c*r-o*g*r-x*s*l+t*g*l+o*s*d-t*c*d)*b,e[7]=(o*f*r-h*c*r+h*s*l-t*f*l-o*s*m+t*c*m)*b,e[8]=_*b,e[9]=(x*u*r-h*v*r-x*n*m+t*v*m+h*n*d-t*u*d)*b,e[10]=(o*v*r-x*a*r+x*n*l-t*v*l-o*n*d+t*a*d)*b,e[11]=(h*a*r-o*u*r-h*n*l+t*u*l+o*n*m-t*a*m)*b,e[12]=y*b,e[13]=(h*v*s-x*u*s+x*n*f-t*v*f-h*n*g+t*u*g)*b,e[14]=(x*a*s-o*v*s-x*n*c+t*v*c+o*n*g-t*a*g)*b,e[15]=(o*u*s-h*a*s+h*n*c-t*u*c-o*n*f+t*a*f)*b,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,f=r*l,m=r*h,x=r*u,v=o*h,g=o*u,d=a*u,E=c*l,M=c*h,_=c*u,y=n.x,p=n.y,b=n.z;return s[0]=(1-(v+d))*y,s[1]=(m+_)*y,s[2]=(x-M)*y,s[3]=0,s[4]=(m-_)*p,s[5]=(1-(f+d))*p,s[6]=(g+E)*p,s[7]=0,s[8]=(x+M)*b,s[9]=(g-E)*b,s[10]=(1-(f+v))*b,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=bs.set(s[0],s[1],s[2]).length(),o=bs.set(s[4],s[5],s[6]).length(),a=bs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Fn.copy(this);let l=1/r,h=1/o,u=1/a;return Fn.elements[0]*=l,Fn.elements[1]*=l,Fn.elements[2]*=l,Fn.elements[4]*=h,Fn.elements[5]*=h,Fn.elements[6]*=h,Fn.elements[8]*=u,Fn.elements[9]*=u,Fn.elements[10]*=u,t.setFromRotationMatrix(Fn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=ui){let c=this.elements,l=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s),m,x;if(a===ui)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Oo)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=ui){let c=this.elements,l=1/(t-e),h=1/(n-s),u=1/(o-r),f=(t+e)*l,m=(n+s)*h,x,v;if(a===ui)x=(o+r)*u,v=-2*u;else if(a===Oo)x=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=v,c[14]=-x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},bs=new L,Fn=new Fe,vp=new L(0,0,0),Mp=new L(1,1,1),wi=new L,ro=new L,vn=new L,Xh=new Fe,qh=new rt,Vo=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin($t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-$t(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin($t(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-$t(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin($t(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-$t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Xh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Xh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return qh.setFromEuler(this),this.setFromQuaternion(qh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Vo.DEFAULT_ORDER="XYZ";var Go=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},bp=0,Yh=new L,Ss=new rt,si=new Fe,oo=new L,yr=new L,Sp=new L,Ep=new rt,Zh=new L(1,0,0),Kh=new L(0,1,0),Jh=new L(0,0,1),Tp={type:"added"},wp={type:"removed"},mt=class i extends fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bp++}),this.uuid=Bn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new L,t=new Vo,n=new rt,s=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Fe},normalMatrix:{value:new We}}),this.matrix=new Fe,this.matrixWorld=new Fe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Go,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ss.setFromAxisAngle(e,t),this.quaternion.multiply(Ss),this}rotateOnWorldAxis(e,t){return Ss.setFromAxisAngle(e,t),this.quaternion.premultiply(Ss),this}rotateX(e){return this.rotateOnAxis(Zh,e)}rotateY(e){return this.rotateOnAxis(Kh,e)}rotateZ(e){return this.rotateOnAxis(Jh,e)}translateOnAxis(e,t){return Yh.copy(e).applyQuaternion(this.quaternion),this.position.add(Yh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Zh,e)}translateY(e){return this.translateOnAxis(Kh,e)}translateZ(e){return this.translateOnAxis(Jh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(si.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?oo.copy(e):oo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),yr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?si.lookAt(yr,oo,this.up):si.lookAt(oo,yr,this.up),this.quaternion.setFromRotationMatrix(si),s&&(si.extractRotation(s.matrixWorld),Ss.setFromRotationMatrix(si),this.quaternion.premultiply(Ss.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(Tp)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(wp)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),si.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),si.multiply(e.parent.matrixWorld)),e.applyMatrix4(si),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yr,e,Sp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yr,Ep,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++){let r=t[n];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++){let a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),m=o(e.animations),x=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};mt.DEFAULT_UP=new L(0,1,0);mt.DEFAULT_MATRIX_AUTO_UPDATE=!0;mt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var On=new L,ri=new L,nc=new L,oi=new L,Es=new L,Ts=new L,$h=new L,ic=new L,sc=new L,rc=new L,ao=!1,es=class i{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),On.subVectors(e,t),s.cross(On);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){On.subVectors(s,t),ri.subVectors(n,t),nc.subVectors(e,t);let o=On.dot(On),a=On.dot(ri),c=On.dot(nc),l=ri.dot(ri),h=ri.dot(nc),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,m=(l*c-a*h)*f,x=(o*h-a*c)*f;return r.set(1-m-x,x,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,oi)===null?!1:oi.x>=0&&oi.y>=0&&oi.x+oi.y<=1}static getUV(e,t,n,s,r,o,a,c){return ao===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),ao=!0),this.getInterpolation(e,t,n,s,r,o,a,c)}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,oi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,oi.x),c.addScaledVector(o,oi.y),c.addScaledVector(a,oi.z),c)}static isFrontFacing(e,t,n,s){return On.subVectors(n,t),ri.subVectors(e,t),On.cross(ri).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return On.subVectors(this.c,this.b),ri.subVectors(this.a,this.b),On.cross(ri).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,s,r){return ao===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),ao=!0),i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Es.subVectors(s,n),Ts.subVectors(r,n),ic.subVectors(e,n);let c=Es.dot(ic),l=Ts.dot(ic);if(c<=0&&l<=0)return t.copy(n);sc.subVectors(e,s);let h=Es.dot(sc),u=Ts.dot(sc);if(h>=0&&u<=h)return t.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(Es,o);rc.subVectors(e,r);let m=Es.dot(rc),x=Ts.dot(rc);if(x>=0&&m<=x)return t.copy(r);let v=m*l-c*x;if(v<=0&&l>=0&&x<=0)return a=l/(l-x),t.copy(n).addScaledVector(Ts,a);let g=h*x-m*u;if(g<=0&&u-h>=0&&m-x>=0)return $h.subVectors(r,s),a=(u-h)/(u-h+(m-x)),t.copy(s).addScaledVector($h,a);let d=1/(g+v+f);return o=v*d,a=f*d,t.copy(n).addScaledVector(Es,o).addScaledVector(Ts,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},cf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ai={h:0,s:0,l:0},co={h:0,s:0,l:0};function oc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var we=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ye){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=it.workingColorSpace){return this.r=e,this.g=t,this.b=n,it.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=it.workingColorSpace){if(e=cl(e,1),t=$t(t,0,1),n=$t(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=oc(o,r,e+1/3),this.g=oc(o,r,e),this.b=oc(o,r,e-1/3)}return it.toWorkingColorSpace(this,s),this}setStyle(e,t=Ye){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ye){let n=cf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Gs(e.r),this.g=Gs(e.g),this.b=Gs(e.b),this}copyLinearToSRGB(e){return this.r=Za(e.r),this.g=Za(e.g),this.b=Za(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ye){return it.fromWorkingColorSpace(Jt.copy(this),e),Math.round($t(Jt.r*255,0,255))*65536+Math.round($t(Jt.g*255,0,255))*256+Math.round($t(Jt.b*255,0,255))}getHexString(e=Ye){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.fromWorkingColorSpace(Jt.copy(this),t);let n=Jt.r,s=Jt.g,r=Jt.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=it.workingColorSpace){return it.fromWorkingColorSpace(Jt.copy(this),t),e.r=Jt.r,e.g=Jt.g,e.b=Jt.b,e}getStyle(e=Ye){it.fromWorkingColorSpace(Jt.copy(this),e);let t=Jt.r,n=Jt.g,s=Jt.b;return e!==Ye?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ai),this.setHSL(Ai.h+e,Ai.s+t,Ai.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ai),e.getHSL(co);let n=Cr(Ai.h,co.h,t),s=Cr(Ai.s,co.s,t),r=Cr(Ai.l,co.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Jt=new we;we.NAMES=cf;var Ap=0,gn=class extends fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ap++}),this.uuid=Bn(),this.name="",this.type="Material",this.blending=Vs,this.side=Xn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Mc,this.blendDst=bc,this.blendEquation=ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new we(0,0,0),this.blendAlpha=0,this.depthFunc=Lo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xs,this.stencilZFail=xs,this.stencilZPass=xs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Vs&&(n.blending=this.blending),this.side!==Xn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Mc&&(n.blendSrc=this.blendSrc),this.blendDst!==bc&&(n.blendDst=this.blendDst),this.blendEquation!==ji&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Lo&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Bh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==xs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==xs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==xs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},lt=class extends gn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new we(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=qu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Pt=new L,lo=new Ne,ot=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Tc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=hi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)lo.fromBufferAttribute(this,t),lo.applyMatrix3(e),this.setXY(t,lo.x,lo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix3(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix4(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyNormalMatrix(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.transformDirection(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Wn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ct(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Wn(t,this.array)),t}setX(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Wn(t,this.array)),t}setY(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Wn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Wn(t,this.array)),t}setW(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array),s=ct(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array),s=ct(s,this.array),r=ct(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Tc&&(e.usage=this.usage),e}};var Wo=class extends ot{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Xo=class extends ot{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var yt=class extends ot{constructor(e,t,n){super(new Float32Array(e),t,n)}};var Rp=0,wn=new Fe,ac=new mt,ws=new L,Mn=new Cn,vr=new Cn,Xt=new L,Rt=class i extends fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Rp++}),this.uuid=Bn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(af(e)?Xo:Wo)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new We().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return wn.makeRotationFromQuaternion(e),this.applyMatrix4(wn),this}rotateX(e){return wn.makeRotationX(e),this.applyMatrix4(wn),this}rotateY(e){return wn.makeRotationY(e),this.applyMatrix4(wn),this}rotateZ(e){return wn.makeRotationZ(e),this.applyMatrix4(wn),this}translate(e,t,n){return wn.makeTranslation(e,t,n),this.applyMatrix4(wn),this}scale(e,t,n){return wn.makeScale(e,t,n),this.applyMatrix4(wn),this}lookAt(e){return ac.lookAt(e),ac.updateMatrix(),this.applyMatrix4(ac.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ws).negate(),this.translate(ws.x,ws.y,ws.z),this}setFromPoints(e){let t=[];for(let n=0,s=e.length;n<s;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new yt(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Cn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Mn.setFromBufferAttribute(r),this.morphTargetsRelative?(Xt.addVectors(this.boundingBox.min,Mn.min),this.boundingBox.expandByPoint(Xt),Xt.addVectors(this.boundingBox.max,Mn.max),this.boundingBox.expandByPoint(Xt)):(this.boundingBox.expandByPoint(Mn.min),this.boundingBox.expandByPoint(Mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Sn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new L,1/0);return}if(e){let n=this.boundingSphere.center;if(Mn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];vr.setFromBufferAttribute(a),this.morphTargetsRelative?(Xt.addVectors(Mn.min,vr.min),Mn.expandByPoint(Xt),Xt.addVectors(Mn.max,vr.max),Mn.expandByPoint(Xt)):(Mn.expandByPoint(vr.min),Mn.expandByPoint(vr.max))}Mn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Xt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Xt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Xt.fromBufferAttribute(a,l),c&&(ws.fromBufferAttribute(e,l),Xt.add(ws)),s=Math.max(s,n.distanceToSquared(Xt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.array,s=t.position.array,r=t.normal.array,o=t.uv.array,a=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ot(new Float32Array(4*a),4));let c=this.getAttribute("tangent").array,l=[],h=[];for(let T=0;T<a;T++)l[T]=new L,h[T]=new L;let u=new L,f=new L,m=new L,x=new Ne,v=new Ne,g=new Ne,d=new L,E=new L;function M(T,A,N){u.fromArray(s,T*3),f.fromArray(s,A*3),m.fromArray(s,N*3),x.fromArray(o,T*2),v.fromArray(o,A*2),g.fromArray(o,N*2),f.sub(u),m.sub(u),v.sub(x),g.sub(x);let G=1/(v.x*g.y-g.x*v.y);isFinite(G)&&(d.copy(f).multiplyScalar(g.y).addScaledVector(m,-v.y).multiplyScalar(G),E.copy(m).multiplyScalar(v.x).addScaledVector(f,-g.x).multiplyScalar(G),l[T].add(d),l[A].add(d),l[N].add(d),h[T].add(E),h[A].add(E),h[N].add(E))}let _=this.groups;_.length===0&&(_=[{start:0,count:n.length}]);for(let T=0,A=_.length;T<A;++T){let N=_[T],G=N.start,P=N.count;for(let I=G,U=G+P;I<U;I+=3)M(n[I+0],n[I+1],n[I+2])}let y=new L,p=new L,b=new L,D=new L;function S(T){b.fromArray(r,T*3),D.copy(b);let A=l[T];y.copy(A),y.sub(b.multiplyScalar(b.dot(A))).normalize(),p.crossVectors(D,A);let G=p.dot(h[T])<0?-1:1;c[T*4]=y.x,c[T*4+1]=y.y,c[T*4+2]=y.z,c[T*4+3]=G}for(let T=0,A=_.length;T<A;++T){let N=_[T],G=N.start,P=N.count;for(let I=G,U=G+P;I<U;I+=3)S(n[I+0]),S(n[I+1]),S(n[I+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ot(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);let s=new L,r=new L,o=new L,a=new L,c=new L,l=new L,h=new L,u=new L;if(e)for(let f=0,m=e.count;f<m;f+=3){let x=e.getX(f+0),v=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,x),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,m=t.count;f<m;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Xt.fromBufferAttribute(e,t),Xt.normalize(),e.setXYZ(t,Xt.x,Xt.y,Xt.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),m=0,x=0;for(let v=0,g=c.length;v<g;v++){a.isInterleavedBufferAttribute?m=c[v]*a.data.stride+a.offset:m=c[v]*h;for(let d=0;d<h;d++)f[x++]=l[m++]}return new ot(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],m=e(f,n);c.push(m)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let m=l[u];h.push(m.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,m=u.length;f<m;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},jh=new Fe,Ki=new $s,ho=new Sn,Qh=new L,As=new L,Rs=new L,Cs=new L,cc=new L,uo=new L,fo=new Ne,po=new Ne,mo=new Ne,eu=new L,tu=new L,nu=new L,go=new L,xo=new L,Pe=class extends mt{constructor(e=new Rt,t=new lt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){uo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(cc.fromBufferAttribute(u,e),o?uo.addScaledVector(cc,h):uo.addScaledVector(cc.sub(t),h))}t.add(uo)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ho.copy(n.boundingSphere),ho.applyMatrix4(r),Ki.copy(e.ray).recast(e.near),!(ho.containsPoint(Ki.origin)===!1&&(Ki.intersectSphere(ho,Qh)===null||Ki.origin.distanceToSquared(Qh)>(e.far-e.near)**2))&&(jh.copy(r).invert(),Ki.copy(e.ray).applyMatrix4(jh),!(n.boundingBox!==null&&Ki.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ki)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,v=f.length;x<v;x++){let g=f[x],d=o[g.materialIndex],E=Math.max(g.start,m.start),M=Math.min(a.count,Math.min(g.start+g.count,m.start+m.count));for(let _=E,y=M;_<y;_+=3){let p=a.getX(_),b=a.getX(_+1),D=a.getX(_+2);s=_o(this,d,e,n,l,h,u,p,b,D),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let x=Math.max(0,m.start),v=Math.min(a.count,m.start+m.count);for(let g=x,d=v;g<d;g+=3){let E=a.getX(g),M=a.getX(g+1),_=a.getX(g+2);s=_o(this,o,e,n,l,h,u,E,M,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,v=f.length;x<v;x++){let g=f[x],d=o[g.materialIndex],E=Math.max(g.start,m.start),M=Math.min(c.count,Math.min(g.start+g.count,m.start+m.count));for(let _=E,y=M;_<y;_+=3){let p=_,b=_+1,D=_+2;s=_o(this,d,e,n,l,h,u,p,b,D),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let x=Math.max(0,m.start),v=Math.min(c.count,m.start+m.count);for(let g=x,d=v;g<d;g+=3){let E=g,M=g+1,_=g+2;s=_o(this,o,e,n,l,h,u,E,M,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Cp(i,e,t,n,s,r,o,a){let c;if(e.side===jt?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===Xn,a),c===null)return null;xo.copy(a),xo.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(xo);return l<t.near||l>t.far?null:{distance:l,point:xo.clone(),object:i}}function _o(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,As),i.getVertexPosition(c,Rs),i.getVertexPosition(l,Cs);let h=Cp(i,e,t,n,As,Rs,Cs,go);if(h){s&&(fo.fromBufferAttribute(s,a),po.fromBufferAttribute(s,c),mo.fromBufferAttribute(s,l),h.uv=es.getInterpolation(go,As,Rs,Cs,fo,po,mo,new Ne)),r&&(fo.fromBufferAttribute(r,a),po.fromBufferAttribute(r,c),mo.fromBufferAttribute(r,l),h.uv1=es.getInterpolation(go,As,Rs,Cs,fo,po,mo,new Ne),h.uv2=h.uv1),o&&(eu.fromBufferAttribute(o,a),tu.fromBufferAttribute(o,c),nu.fromBufferAttribute(o,l),h.normal=es.getInterpolation(go,As,Rs,Cs,eu,tu,nu,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new L,materialIndex:0};es.getNormal(As,Rs,Cs,u.normal),h.face=u}return h}var gt=class i extends Rt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,m=0;x("z","y","x",-1,-1,n,t,e,o,r,0),x("z","y","x",1,-1,n,t,-e,o,r,1),x("x","z","y",1,1,e,n,t,s,o,2),x("x","z","y",1,-1,e,n,-t,s,o,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new yt(l,3)),this.setAttribute("normal",new yt(h,3)),this.setAttribute("uv",new yt(u,2));function x(v,g,d,E,M,_,y,p,b,D,S){let T=_/b,A=y/D,N=_/2,G=y/2,P=p/2,I=b+1,U=D+1,O=0,W=0,V=new L;for(let K=0;K<U;K++){let k=K*A-G;for(let q=0;q<I;q++){let z=q*T-N;V[v]=z*E,V[g]=k*M,V[d]=P,l.push(V.x,V.y,V.z),V[v]=0,V[g]=0,V[d]=p>0?1:-1,h.push(V.x,V.y,V.z),u.push(q/b),u.push(1-K/D),O+=1}}for(let K=0;K<D;K++)for(let k=0;k<b;k++){let q=f+k+I*K,z=f+k+I*(K+1),X=f+(k+1)+I*(K+1),se=f+(k+1)+I*K;c.push(q,z,se),c.push(z,X,se),W+=6}a.addGroup(m,W,S),m+=W,f+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function js(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function an(i){let e={};for(let t=0;t<i.length;t++){let n=js(i[t]);for(let s in n)e[s]=n[s]}return e}function Pp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function lf(i){return i.getRenderTarget()===null?i.outputColorSpace:it.workingColorSpace}var Lp={clone:js,merge:an},Ip=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Dp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Hn=class extends gn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ip,this.fragmentShader=Dp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=js(e.uniforms),this.uniformsGroups=Pp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},qo=class extends mt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Fe,this.projectionMatrix=new Fe,this.projectionMatrixInverse=new Fe,this.coordinateSystem=ui}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Lt=class extends qo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Js*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Rr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Js*2*Math.atan(Math.tan(Rr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Rr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ps=-90,Ls=1,Pc=class extends mt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Lt(Ps,Ls,e,t);s.layers=this.layers,this.add(s);let r=new Lt(Ps,Ls,e,t);r.layers=this.layers,this.add(r);let o=new Lt(Ps,Ls,e,t);o.layers=this.layers,this.add(o);let a=new Lt(Ps,Ls,e,t);a.layers=this.layers,this.add(a);let c=new Lt(Ps,Ls,e,t);c.layers=this.layers,this.add(c);let l=new Lt(Ps,Ls,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===ui)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Oo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,f,m),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Yo=class extends It{constructor(e,t,n,s,r,o,a,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:qs,super(e,t,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Lc=class extends di{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];t.encoding!==void 0&&(Pr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===is?Ye:Rn),this.texture=new Yo(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:cn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new gt(5,5,5),r=new Hn({name:"CubemapFromEquirect",uniforms:js(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:jt,blending:Pi});r.uniforms.tEquirect.value=t;let o=new Pe(s,r),a=t.minFilter;return t.minFilter===Di&&(t.minFilter=cn),new Pc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},lc=new L,Up=new L,Np=new We,li=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=lc.subVectors(n,t).cross(Up.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(lc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Np.getNormalMatrix(e),s=this.coplanarPoint(lc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ji=new Sn,yo=new L,Nr=class{constructor(e=new li,t=new li,n=new li,s=new li,r=new li,o=new li){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ui){let n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],f=s[7],m=s[8],x=s[9],v=s[10],g=s[11],d=s[12],E=s[13],M=s[14],_=s[15];if(n[0].setComponents(c-r,f-l,g-m,_-d).normalize(),n[1].setComponents(c+r,f+l,g+m,_+d).normalize(),n[2].setComponents(c+o,f+h,g+x,_+E).normalize(),n[3].setComponents(c-o,f-h,g-x,_-E).normalize(),n[4].setComponents(c-a,f-u,g-v,_-M).normalize(),t===ui)n[5].setComponents(c+a,f+u,g+v,_+M).normalize();else if(t===Oo)n[5].setComponents(a,u,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ji.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ji.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ji)}intersectsSprite(e){return Ji.center.set(0,0,0),Ji.radius=.7071067811865476,Ji.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ji)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(yo.x=s.normal.x>0?e.max.x:e.min.x,yo.y=s.normal.y>0?e.max.y:e.min.y,yo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(yo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function hf(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Fp(i,e){let t=e.isWebGL2,n=new WeakMap;function s(l,h){let u=l.array,f=l.usage,m=u.byteLength,x=i.createBuffer();i.bindBuffer(h,x),i.bufferData(h,u,f),l.onUploadCallback();let v;if(u instanceof Float32Array)v=i.FLOAT;else if(u instanceof Uint16Array)if(l.isFloat16BufferAttribute)if(t)v=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else v=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)v=i.SHORT;else if(u instanceof Uint32Array)v=i.UNSIGNED_INT;else if(u instanceof Int32Array)v=i.INT;else if(u instanceof Int8Array)v=i.BYTE;else if(u instanceof Uint8Array)v=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)v=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:x,type:v,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:m}}function r(l,h,u){let f=h.array,m=h._updateRange,x=h.updateRanges;if(i.bindBuffer(u,l),m.count===-1&&x.length===0&&i.bufferSubData(u,0,f),x.length!==0){for(let v=0,g=x.length;v<g;v++){let d=x[v];t?i.bufferSubData(u,d.start*f.BYTES_PER_ELEMENT,f,d.start,d.count):i.bufferSubData(u,d.start*f.BYTES_PER_ELEMENT,f.subarray(d.start,d.start+d.count))}h.clearUpdateRanges()}m.count!==-1&&(t?i.bufferSubData(u,m.offset*f.BYTES_PER_ELEMENT,f,m.offset,m.count):i.bufferSubData(u,m.offset*f.BYTES_PER_ELEMENT,f.subarray(m.offset,m.offset+m.count)),m.count=-1),h.onUploadCallback()}function o(l){return l.isInterleavedBufferAttribute&&(l=l.data),n.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=n.get(l);h&&(i.deleteBuffer(h.buffer),n.delete(l))}function c(l,h){if(l.isGLBufferAttribute){let f=n.get(l);(!f||f.version<l.version)&&n.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}l.isInterleavedBufferAttribute&&(l=l.data);let u=n.get(l);if(u===void 0)n.set(l,s(l,h));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,l,h),u.version=l.version}}return{get:o,remove:a,update:c}}var Qt=class i extends Rt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=e/a,f=t/c,m=[],x=[],v=[],g=[];for(let d=0;d<h;d++){let E=d*f-o;for(let M=0;M<l;M++){let _=M*u-r;x.push(_,-E,0),v.push(0,0,1),g.push(M/a),g.push(1-d/c)}}for(let d=0;d<c;d++)for(let E=0;E<a;E++){let M=E+l*d,_=E+l*(d+1),y=E+1+l*(d+1),p=E+1+l*d;m.push(M,_,p),m.push(_,y,p)}this.setIndex(m),this.setAttribute("position",new yt(x,3)),this.setAttribute("normal",new yt(v,3)),this.setAttribute("uv",new yt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Op=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Bp=`#ifdef USE_ALPHAHASH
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
#endif`,Hp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,kp=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Vp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Gp=`#ifdef USE_AOMAP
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
#endif`,Wp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Xp=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,qp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Yp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Zp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Kp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Jp=`#ifdef USE_IRIDESCENCE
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
#endif`,$p=`#ifdef USE_BUMPMAP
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
#endif`,jp=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
#endif`,Qp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,em=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,tm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,nm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,im=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,sm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,rm=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,om=`#define PI 3.141592653589793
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,am=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,cm=`vec3 transformedNormal = objectNormal;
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
#endif`,lm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,hm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,um=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,fm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,dm="gl_FragColor = linearToOutputTexel( gl_FragColor );",pm=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,mm=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,gm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,xm=`#ifdef USE_ENVMAP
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
#endif`,_m=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ym=`#ifdef USE_ENVMAP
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
#endif`,vm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Mm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,bm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Sm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Em=`#ifdef USE_GRADIENTMAP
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
}`,Tm=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,wm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Am=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Rm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Cm=`uniform bool receiveShadow;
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
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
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
#endif`,Pm=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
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
#endif`,Lm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Im=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Dm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Um=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Nm=`PhysicalMaterial material;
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
#endif`,Fm=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
}`,Om=`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,Bm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Hm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,zm=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,km=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vm=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Gm=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Wm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Xm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,qm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ym=`#if defined( USE_POINTS_UV )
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
#endif`,Zm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Km=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Jm=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,$m=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,jm=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,Qm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,eg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,tg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ng=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ig=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,rg=`#ifdef USE_NORMALMAP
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
#endif`,og=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ag=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,lg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,hg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ug=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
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
}`,fg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,dg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,pg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,mg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,gg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,xg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_g=`#if NUM_SPOT_LIGHT_COORDS > 0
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,yg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,vg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Mg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,bg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Sg=`#ifdef USE_SKINNING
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
#endif`,Eg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Tg=`#ifdef USE_SKINNING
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
#endif`,wg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ag=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Rg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Cg=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Pg=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Lg=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Ig=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ug=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ng=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Fg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Og=`uniform sampler2D t2D;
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
}`,Bg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hg=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vg=`#include <common>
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
}`,Gg=`#if DEPTH_PACKING == 3200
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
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
	#endif
}`,Wg=`#define DISTANCE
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
}`,Xg=`#define DISTANCE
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,qg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Yg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zg=`uniform float scale;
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
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Kg=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Jg=`#include <common>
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
}`,$g=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,jg=`#define LAMBERT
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
}`,Qg=`#define LAMBERT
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,e0=`#define MATCAP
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
}`,t0=`#define MATCAP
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,n0=`#define NORMAL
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
}`,i0=`#define NORMAL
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
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,s0=`#define PHONG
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
}`,r0=`#define PHONG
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,o0=`#define STANDARD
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
}`,a0=`#define STANDARD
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,c0=`#define TOON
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
}`,l0=`#define TOON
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,h0=`uniform float size;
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
}`,u0=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,f0=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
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
}`,d0=`uniform vec3 color;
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
}`,p0=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,m0=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,ke={alphahash_fragment:Op,alphahash_pars_fragment:Bp,alphamap_fragment:Hp,alphamap_pars_fragment:zp,alphatest_fragment:kp,alphatest_pars_fragment:Vp,aomap_fragment:Gp,aomap_pars_fragment:Wp,batching_pars_vertex:Xp,batching_vertex:qp,begin_vertex:Yp,beginnormal_vertex:Zp,bsdfs:Kp,iridescence_fragment:Jp,bumpmap_pars_fragment:$p,clipping_planes_fragment:jp,clipping_planes_pars_fragment:Qp,clipping_planes_pars_vertex:em,clipping_planes_vertex:tm,color_fragment:nm,color_pars_fragment:im,color_pars_vertex:sm,color_vertex:rm,common:om,cube_uv_reflection_fragment:am,defaultnormal_vertex:cm,displacementmap_pars_vertex:lm,displacementmap_vertex:hm,emissivemap_fragment:um,emissivemap_pars_fragment:fm,colorspace_fragment:dm,colorspace_pars_fragment:pm,envmap_fragment:mm,envmap_common_pars_fragment:gm,envmap_pars_fragment:xm,envmap_pars_vertex:_m,envmap_physical_pars_fragment:Pm,envmap_vertex:ym,fog_vertex:vm,fog_pars_vertex:Mm,fog_fragment:bm,fog_pars_fragment:Sm,gradientmap_pars_fragment:Em,lightmap_fragment:Tm,lightmap_pars_fragment:wm,lights_lambert_fragment:Am,lights_lambert_pars_fragment:Rm,lights_pars_begin:Cm,lights_toon_fragment:Lm,lights_toon_pars_fragment:Im,lights_phong_fragment:Dm,lights_phong_pars_fragment:Um,lights_physical_fragment:Nm,lights_physical_pars_fragment:Fm,lights_fragment_begin:Om,lights_fragment_maps:Bm,lights_fragment_end:Hm,logdepthbuf_fragment:zm,logdepthbuf_pars_fragment:km,logdepthbuf_pars_vertex:Vm,logdepthbuf_vertex:Gm,map_fragment:Wm,map_pars_fragment:Xm,map_particle_fragment:qm,map_particle_pars_fragment:Ym,metalnessmap_fragment:Zm,metalnessmap_pars_fragment:Km,morphcolor_vertex:Jm,morphnormal_vertex:$m,morphtarget_pars_vertex:jm,morphtarget_vertex:Qm,normal_fragment_begin:eg,normal_fragment_maps:tg,normal_pars_fragment:ng,normal_pars_vertex:ig,normal_vertex:sg,normalmap_pars_fragment:rg,clearcoat_normal_fragment_begin:og,clearcoat_normal_fragment_maps:ag,clearcoat_pars_fragment:cg,iridescence_pars_fragment:lg,opaque_fragment:hg,packing:ug,premultiplied_alpha_fragment:fg,project_vertex:dg,dithering_fragment:pg,dithering_pars_fragment:mg,roughnessmap_fragment:gg,roughnessmap_pars_fragment:xg,shadowmap_pars_fragment:_g,shadowmap_pars_vertex:yg,shadowmap_vertex:vg,shadowmask_pars_fragment:Mg,skinbase_vertex:bg,skinning_pars_vertex:Sg,skinning_vertex:Eg,skinnormal_vertex:Tg,specularmap_fragment:wg,specularmap_pars_fragment:Ag,tonemapping_fragment:Rg,tonemapping_pars_fragment:Cg,transmission_fragment:Pg,transmission_pars_fragment:Lg,uv_pars_fragment:Ig,uv_pars_vertex:Dg,uv_vertex:Ug,worldpos_vertex:Ng,background_vert:Fg,background_frag:Og,backgroundCube_vert:Bg,backgroundCube_frag:Hg,cube_vert:zg,cube_frag:kg,depth_vert:Vg,depth_frag:Gg,distanceRGBA_vert:Wg,distanceRGBA_frag:Xg,equirect_vert:qg,equirect_frag:Yg,linedashed_vert:Zg,linedashed_frag:Kg,meshbasic_vert:Jg,meshbasic_frag:$g,meshlambert_vert:jg,meshlambert_frag:Qg,meshmatcap_vert:e0,meshmatcap_frag:t0,meshnormal_vert:n0,meshnormal_frag:i0,meshphong_vert:s0,meshphong_frag:r0,meshphysical_vert:o0,meshphysical_frag:a0,meshtoon_vert:c0,meshtoon_frag:l0,points_vert:h0,points_frag:u0,shadow_vert:f0,shadow_frag:d0,sprite_vert:p0,sprite_frag:m0},he={common:{diffuse:{value:new we(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new Ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new we(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new we(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new we(16777215)},opacity:{value:1},center:{value:new Ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},Gn={basic:{uniforms:an([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.fog]),vertexShader:ke.meshbasic_vert,fragmentShader:ke.meshbasic_frag},lambert:{uniforms:an([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new we(0)}}]),vertexShader:ke.meshlambert_vert,fragmentShader:ke.meshlambert_frag},phong:{uniforms:an([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new we(0)},specular:{value:new we(1118481)},shininess:{value:30}}]),vertexShader:ke.meshphong_vert,fragmentShader:ke.meshphong_frag},standard:{uniforms:an([he.common,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.roughnessmap,he.metalnessmap,he.fog,he.lights,{emissive:{value:new we(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag},toon:{uniforms:an([he.common,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.gradientmap,he.fog,he.lights,{emissive:{value:new we(0)}}]),vertexShader:ke.meshtoon_vert,fragmentShader:ke.meshtoon_frag},matcap:{uniforms:an([he.common,he.bumpmap,he.normalmap,he.displacementmap,he.fog,{matcap:{value:null}}]),vertexShader:ke.meshmatcap_vert,fragmentShader:ke.meshmatcap_frag},points:{uniforms:an([he.points,he.fog]),vertexShader:ke.points_vert,fragmentShader:ke.points_frag},dashed:{uniforms:an([he.common,he.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ke.linedashed_vert,fragmentShader:ke.linedashed_frag},depth:{uniforms:an([he.common,he.displacementmap]),vertexShader:ke.depth_vert,fragmentShader:ke.depth_frag},normal:{uniforms:an([he.common,he.bumpmap,he.normalmap,he.displacementmap,{opacity:{value:1}}]),vertexShader:ke.meshnormal_vert,fragmentShader:ke.meshnormal_frag},sprite:{uniforms:an([he.sprite,he.fog]),vertexShader:ke.sprite_vert,fragmentShader:ke.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ke.background_vert,fragmentShader:ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:ke.backgroundCube_vert,fragmentShader:ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ke.cube_vert,fragmentShader:ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ke.equirect_vert,fragmentShader:ke.equirect_frag},distanceRGBA:{uniforms:an([he.common,he.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ke.distanceRGBA_vert,fragmentShader:ke.distanceRGBA_frag},shadow:{uniforms:an([he.lights,he.fog,{color:{value:new we(0)},opacity:{value:1}}]),vertexShader:ke.shadow_vert,fragmentShader:ke.shadow_frag}};Gn.physical={uniforms:an([Gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new Ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new we(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new Ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new we(0)},specularColor:{value:new we(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new Ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag};var vo={r:0,b:0,g:0};function g0(i,e,t,n,s,r,o){let a=new we(0),c=r===!0?0:1,l,h,u=null,f=0,m=null;function x(g,d){let E=!1,M=d.isScene===!0?d.background:null;M&&M.isTexture&&(M=(d.backgroundBlurriness>0?t:e).get(M)),M===null?v(a,c):M&&M.isColor&&(v(M,1),E=!0);let _=i.xr.getEnvironmentBlendMode();_==="additive"?n.buffers.color.setClear(0,0,0,1,o):_==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||E)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),M&&(M.isCubeTexture||M.mapping===pa)?(h===void 0&&(h=new Pe(new gt(1,1,1),new Hn({name:"BackgroundCubeMaterial",uniforms:js(Gn.backgroundCube.uniforms),vertexShader:Gn.backgroundCube.vertexShader,fragmentShader:Gn.backgroundCube.fragmentShader,side:jt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(y,p,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=d.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,h.material.toneMapped=it.getTransfer(M.colorSpace)!==pt,(u!==M||f!==M.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,u=M,f=M.version,m=i.toneMapping),h.layers.enableAll(),g.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Pe(new Qt(2,2),new Hn({name:"BackgroundMaterial",uniforms:js(Gn.background.uniforms),vertexShader:Gn.background.vertexShader,fragmentShader:Gn.background.fragmentShader,side:Xn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,l.material.toneMapped=it.getTransfer(M.colorSpace)!==pt,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||f!==M.version||m!==i.toneMapping)&&(l.material.needsUpdate=!0,u=M,f=M.version,m=i.toneMapping),l.layers.enableAll(),g.unshift(l,l.geometry,l.material,0,0,null))}function v(g,d){g.getRGB(vo,lf(i)),n.buffers.color.setClear(vo.r,vo.g,vo.b,d,o)}return{getClearColor:function(){return a},setClearColor:function(g,d=1){a.set(g),c=d,v(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(g){c=g,v(a,c)},render:x}}function x0(i,e,t,n){let s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:e.get("OES_vertex_array_object"),o=n.isWebGL2||r!==null,a={},c=g(null),l=c,h=!1;function u(P,I,U,O,W){let V=!1;if(o){let K=v(O,U,I);l!==K&&(l=K,m(l.object)),V=d(P,O,U,W),V&&E(P,O,U,W)}else{let K=I.wireframe===!0;(l.geometry!==O.id||l.program!==U.id||l.wireframe!==K)&&(l.geometry=O.id,l.program=U.id,l.wireframe=K,V=!0)}W!==null&&t.update(W,i.ELEMENT_ARRAY_BUFFER),(V||h)&&(h=!1,D(P,I,U,O),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function f(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function m(P){return n.isWebGL2?i.bindVertexArray(P):r.bindVertexArrayOES(P)}function x(P){return n.isWebGL2?i.deleteVertexArray(P):r.deleteVertexArrayOES(P)}function v(P,I,U){let O=U.wireframe===!0,W=a[P.id];W===void 0&&(W={},a[P.id]=W);let V=W[I.id];V===void 0&&(V={},W[I.id]=V);let K=V[O];return K===void 0&&(K=g(f()),V[O]=K),K}function g(P){let I=[],U=[],O=[];for(let W=0;W<s;W++)I[W]=0,U[W]=0,O[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:U,attributeDivisors:O,object:P,attributes:{},index:null}}function d(P,I,U,O){let W=l.attributes,V=I.attributes,K=0,k=U.getAttributes();for(let q in k)if(k[q].location>=0){let X=W[q],se=V[q];if(se===void 0&&(q==="instanceMatrix"&&P.instanceMatrix&&(se=P.instanceMatrix),q==="instanceColor"&&P.instanceColor&&(se=P.instanceColor)),X===void 0||X.attribute!==se||se&&X.data!==se.data)return!0;K++}return l.attributesNum!==K||l.index!==O}function E(P,I,U,O){let W={},V=I.attributes,K=0,k=U.getAttributes();for(let q in k)if(k[q].location>=0){let X=V[q];X===void 0&&(q==="instanceMatrix"&&P.instanceMatrix&&(X=P.instanceMatrix),q==="instanceColor"&&P.instanceColor&&(X=P.instanceColor));let se={};se.attribute=X,X&&X.data&&(se.data=X.data),W[q]=se,K++}l.attributes=W,l.attributesNum=K,l.index=O}function M(){let P=l.newAttributes;for(let I=0,U=P.length;I<U;I++)P[I]=0}function _(P){y(P,0)}function y(P,I){let U=l.newAttributes,O=l.enabledAttributes,W=l.attributeDivisors;U[P]=1,O[P]===0&&(i.enableVertexAttribArray(P),O[P]=1),W[P]!==I&&((n.isWebGL2?i:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](P,I),W[P]=I)}function p(){let P=l.newAttributes,I=l.enabledAttributes;for(let U=0,O=I.length;U<O;U++)I[U]!==P[U]&&(i.disableVertexAttribArray(U),I[U]=0)}function b(P,I,U,O,W,V,K){K===!0?i.vertexAttribIPointer(P,I,U,W,V):i.vertexAttribPointer(P,I,U,O,W,V)}function D(P,I,U,O){if(n.isWebGL2===!1&&(P.isInstancedMesh||O.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;M();let W=O.attributes,V=U.getAttributes(),K=I.defaultAttributeValues;for(let k in V){let q=V[k];if(q.location>=0){let z=W[k];if(z===void 0&&(k==="instanceMatrix"&&P.instanceMatrix&&(z=P.instanceMatrix),k==="instanceColor"&&P.instanceColor&&(z=P.instanceColor)),z!==void 0){let X=z.normalized,se=z.itemSize,ue=t.get(z);if(ue===void 0)continue;let fe=ue.buffer,be=ue.type,j=ue.bytesPerElement,te=n.isWebGL2===!0&&(be===i.INT||be===i.UNSIGNED_INT||z.gpuType===Zu);if(z.isInterleavedBufferAttribute){let ee=z.data,B=ee.stride,Me=z.offset;if(ee.isInstancedInterleavedBuffer){for(let de=0;de<q.locationSize;de++)y(q.location+de,ee.meshPerAttribute);P.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let de=0;de<q.locationSize;de++)_(q.location+de);i.bindBuffer(i.ARRAY_BUFFER,fe);for(let de=0;de<q.locationSize;de++)b(q.location+de,se/q.locationSize,be,X,B*j,(Me+se/q.locationSize*de)*j,te)}else{if(z.isInstancedBufferAttribute){for(let ee=0;ee<q.locationSize;ee++)y(q.location+ee,z.meshPerAttribute);P.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let ee=0;ee<q.locationSize;ee++)_(q.location+ee);i.bindBuffer(i.ARRAY_BUFFER,fe);for(let ee=0;ee<q.locationSize;ee++)b(q.location+ee,se/q.locationSize,be,X,se*j,se/q.locationSize*ee*j,te)}}else if(K!==void 0){let X=K[k];if(X!==void 0)switch(X.length){case 2:i.vertexAttrib2fv(q.location,X);break;case 3:i.vertexAttrib3fv(q.location,X);break;case 4:i.vertexAttrib4fv(q.location,X);break;default:i.vertexAttrib1fv(q.location,X)}}}}p()}function S(){N();for(let P in a){let I=a[P];for(let U in I){let O=I[U];for(let W in O)x(O[W].object),delete O[W];delete I[U]}delete a[P]}}function T(P){if(a[P.id]===void 0)return;let I=a[P.id];for(let U in I){let O=I[U];for(let W in O)x(O[W].object),delete O[W];delete I[U]}delete a[P.id]}function A(P){for(let I in a){let U=a[I];if(U[P.id]===void 0)continue;let O=U[P.id];for(let W in O)x(O[W].object),delete O[W];delete U[P.id]}}function N(){G(),h=!0,l!==c&&(l=c,m(l.object))}function G(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:u,reset:N,resetDefaultState:G,dispose:S,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:M,enableAttribute:_,disableUnusedAttributes:p}}function _0(i,e,t,n){let s=n.isWebGL2,r;function o(h){r=h}function a(h,u){i.drawArrays(r,h,u),t.update(u,r,1)}function c(h,u,f){if(f===0)return;let m,x;if(s)m=i,x="drawArraysInstanced";else if(m=e.get("ANGLE_instanced_arrays"),x="drawArraysInstancedANGLE",m===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[x](r,h,u,f),t.update(u,r,f)}function l(h,u,f){if(f===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let x=0;x<f;x++)this.render(h[x],u[x]);else{m.multiDrawArraysWEBGL(r,h,0,u,0,f);let x=0;for(let v=0;v<f;v++)x+=u[v];t.update(x,r,1)}}this.setMode=o,this.render=a,this.renderInstances=c,this.renderMultiDraw=l}function y0(i,e,t){let n;function s(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let b=e.get("EXT_texture_filter_anisotropic");n=i.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(b){if(b==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext",a=t.precision!==void 0?t.precision:"highp",c=r(a);c!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",c,"instead."),a=c);let l=o||e.has("WEBGL_draw_buffers"),h=t.logarithmicDepthBuffer===!0,u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),v=i.getParameter(i.MAX_VERTEX_ATTRIBS),g=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),d=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=f>0,_=o||e.has("OES_texture_float"),y=M&&_,p=o?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:l,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:f,maxTextureSize:m,maxCubemapSize:x,maxAttributes:v,maxVertexUniforms:g,maxVaryings:d,maxFragmentUniforms:E,vertexTextures:M,floatFragmentTextures:_,floatVertexTextures:y,maxSamples:p}}function v0(i){let e=this,t=null,n=0,s=!1,r=!1,o=new li,a=new We,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let m=u.length!==0||f||n!==0||s;return s=f,n=u.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,m){let x=u.clippingPlanes,v=u.clipIntersection,g=u.clipShadows,d=i.get(u);if(!s||x===null||x.length===0||r&&!g)r?h(null):l();else{let E=r?0:n,M=E*4,_=d.clippingState||null;c.value=_,_=h(x,f,M,m);for(let y=0;y!==M;++y)_[y]=t[y];d.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=E}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,m,x){let v=u!==null?u.length:0,g=null;if(v!==0){if(g=c.value,x!==!0||g===null){let d=m+v*4,E=f.matrixWorldInverse;a.getNormalMatrix(E),(g===null||g.length<d)&&(g=new Float32Array(d));for(let M=0,_=m;M!==v;++M,_+=4)o.copy(u[M]).applyMatrix4(E,a),o.normal.toArray(g,_),g[_+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}function M0(i){let e=new WeakMap;function t(o,a){return a===Sc?o.mapping=qs:a===Ec&&(o.mapping=Ys),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Sc||a===Ec)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Lc(c.height/2);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Qs=class extends qo{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},zs=4,iu=[.125,.215,.35,.446,.526,.582],Qi=20,hc=new Qs,su=new we,uc=null,fc=0,dc=0,$i=(1+Math.sqrt(5))/2,Is=1/$i,ru=[new L(1,1,1),new L(-1,1,1),new L(1,1,-1),new L(-1,1,-1),new L(0,$i,Is),new L(0,$i,-Is),new L(Is,0,$i),new L(-Is,0,$i),new L($i,Is,0),new L(-$i,Is,0)],er=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){uc=this._renderer.getRenderTarget(),fc=this._renderer.getActiveCubeFace(),dc=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=au(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(uc,fc,dc),e.scissorTest=!1,Mo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===qs||e.mapping===Ys?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),uc=this._renderer.getRenderTarget(),fc=this._renderer.getActiveCubeFace(),dc=this._renderer.getActiveMipmapLevel();let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:cn,minFilter:cn,generateMipmaps:!1,type:Dr,format:An,colorSpace:Ft,depthBuffer:!1},s=ou(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ou(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=b0(r)),this._blurMaterial=S0(r,e,t)}return s}_compileMaterial(e){let t=new Pe(this._lodPlanes[0],e);this._renderer.compile(t,hc)}_sceneToCubeUV(e,t,n,s){let a=new Lt(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(su),h.toneMapping=Li,h.autoClear=!1;let m=new lt({name:"PMREM.Background",side:jt,depthWrite:!1,depthTest:!1}),x=new Pe(new gt,m),v=!1,g=e.background;g?g.isColor&&(m.color.copy(g),e.background=null,v=!0):(m.color.copy(su),v=!0);for(let d=0;d<6;d++){let E=d%3;E===0?(a.up.set(0,c[d],0),a.lookAt(l[d],0,0)):E===1?(a.up.set(0,0,c[d]),a.lookAt(0,l[d],0)):(a.up.set(0,c[d],0),a.lookAt(0,0,l[d]));let M=this._cubeSize;Mo(s,E*M,d>2?M:0,M,M),h.setRenderTarget(s),v&&h.render(x,a),h.render(e,a)}x.geometry.dispose(),x.material.dispose(),h.toneMapping=f,h.autoClear=u,e.background=g}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===qs||e.mapping===Ys;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=cu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=au());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Pe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;Mo(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,hc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=ru[(s-1)%ru.length];this._blur(e,s-1,s,r,o)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Pe(this._lodPlanes[s],l),f=l.uniforms,m=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Qi-1),v=r/x,g=isFinite(r)?1+Math.floor(h*v):Qi;g>Qi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Qi}`);let d=[],E=0;for(let b=0;b<Qi;++b){let D=b/v,S=Math.exp(-D*D/2);d.push(S),b===0?E+=S:b<g&&(E+=2*S)}for(let b=0;b<d.length;b++)d[b]=d[b]/E;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=d,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:M}=this;f.dTheta.value=x,f.mipInt.value=M-n;let _=this._sizeLods[s],y=3*_*(s>M-zs?s-M+zs:0),p=4*(this._cubeSize-_);Mo(t,y,p,3*_,2*_),c.setRenderTarget(t),c.render(u,hc)}};function b0(i){let e=[],t=[],n=[],s=i,r=i-zs+1+iu.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-zs?c=iu[o-i+zs-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],m=6,x=6,v=3,g=2,d=1,E=new Float32Array(v*x*m),M=new Float32Array(g*x*m),_=new Float32Array(d*x*m);for(let p=0;p<m;p++){let b=p%3*2/3-1,D=p>2?0:-1,S=[b,D,0,b+2/3,D,0,b+2/3,D+1,0,b,D,0,b+2/3,D+1,0,b,D+1,0];E.set(S,v*x*p),M.set(f,g*x*p);let T=[p,p,p,p,p,p];_.set(T,d*x*p)}let y=new Rt;y.setAttribute("position",new ot(E,v)),y.setAttribute("uv",new ot(M,g)),y.setAttribute("faceIndex",new ot(_,d)),e.push(y),s>zs&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function ou(i,e,t){let n=new di(i,e,t);return n.texture.mapping=pa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Mo(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function S0(i,e,t){let n=new Float32Array(Qi),s=new L(0,1,0);return new Hn({name:"SphericalGaussianBlur",defines:{n:Qi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ll(),fragmentShader:`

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
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function au(){return new Hn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ll(),fragmentShader:`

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
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function cu(){return new Hn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ll(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function ll(){return`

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
	`}function E0(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Sc||c===Ec,h=c===qs||c===Ys;if(l||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let u=e.get(a);return t===null&&(t=new er(i)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),e.set(a,u),u.texture}else{if(e.has(a))return e.get(a).texture;{let u=a.image;if(l&&u&&u.height>0||h&&u&&s(u)){t===null&&(t=new er(i));let f=l?t.fromEquirectangular(a):t.fromCubemap(a);return e.set(a,f),a.addEventListener("dispose",r),f.texture}else return null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function T0(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){let s=t(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function w0(i,e,t,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let x in f.attributes)e.remove(f.attributes[x]);for(let x in f.morphAttributes){let v=f.morphAttributes[x];for(let g=0,d=v.length;g<d;g++)e.remove(v[g])}f.removeEventListener("dispose",o),delete s[f.id];let m=r.get(f);m&&(e.remove(m),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function c(u){let f=u.attributes;for(let x in f)e.update(f[x],i.ARRAY_BUFFER);let m=u.morphAttributes;for(let x in m){let v=m[x];for(let g=0,d=v.length;g<d;g++)e.update(v[g],i.ARRAY_BUFFER)}}function l(u){let f=[],m=u.index,x=u.attributes.position,v=0;if(m!==null){let E=m.array;v=m.version;for(let M=0,_=E.length;M<_;M+=3){let y=E[M+0],p=E[M+1],b=E[M+2];f.push(y,p,p,b,b,y)}}else if(x!==void 0){let E=x.array;v=x.version;for(let M=0,_=E.length/3-1;M<_;M+=3){let y=M+0,p=M+1,b=M+2;f.push(y,p,p,b,b,y)}}else return;let g=new(af(f)?Xo:Wo)(f,1);g.version=v;let d=r.get(u);d&&e.remove(d),r.set(u,g)}function h(u){let f=r.get(u);if(f){let m=u.index;m!==null&&f.version<m.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function A0(i,e,t,n){let s=n.isWebGL2,r;function o(m){r=m}let a,c;function l(m){a=m.type,c=m.bytesPerElement}function h(m,x){i.drawElements(r,x,a,m*c),t.update(x,r,1)}function u(m,x,v){if(v===0)return;let g,d;if(s)g=i,d="drawElementsInstanced";else if(g=e.get("ANGLE_instanced_arrays"),d="drawElementsInstancedANGLE",g===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}g[d](r,x,a,m*c,v),t.update(x,r,v)}function f(m,x,v){if(v===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let d=0;d<v;d++)this.render(m[d]/c,x[d]);else{g.multiDrawElementsWEBGL(r,x,0,a,m,0,v);let d=0;for(let E=0;E<v;E++)d+=x[E];t.update(d,r,1)}}this.setMode=o,this.setIndex=l,this.render=h,this.renderInstances=u,this.renderMultiDraw=f}function R0(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function C0(i,e){return i[0]-e[0]}function P0(i,e){return Math.abs(e[1])-Math.abs(i[1])}function L0(i,e,t){let n={},s=new Float32Array(8),r=new WeakMap,o=new at,a=[];for(let l=0;l<8;l++)a[l]=[l,0];function c(l,h,u){let f=l.morphTargetInfluences;if(e.isWebGL2===!0){let m=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,x=m!==void 0?m.length:0,v=r.get(h);if(v===void 0||v.count!==x){let P=function(){N.dispose(),r.delete(h),h.removeEventListener("dispose",P)};v!==void 0&&v.texture.dispose();let E=h.morphAttributes.position!==void 0,M=h.morphAttributes.normal!==void 0,_=h.morphAttributes.color!==void 0,y=h.morphAttributes.position||[],p=h.morphAttributes.normal||[],b=h.morphAttributes.color||[],D=0;E===!0&&(D=1),M===!0&&(D=2),_===!0&&(D=3);let S=h.attributes.position.count*D,T=1;S>e.maxTextureSize&&(T=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let A=new Float32Array(S*T*4*x),N=new ko(A,S,T,x);N.type=hi,N.needsUpdate=!0;let G=D*4;for(let I=0;I<x;I++){let U=y[I],O=p[I],W=b[I],V=S*T*4*I;for(let K=0;K<U.count;K++){let k=K*G;E===!0&&(o.fromBufferAttribute(U,K),A[V+k+0]=o.x,A[V+k+1]=o.y,A[V+k+2]=o.z,A[V+k+3]=0),M===!0&&(o.fromBufferAttribute(O,K),A[V+k+4]=o.x,A[V+k+5]=o.y,A[V+k+6]=o.z,A[V+k+7]=0),_===!0&&(o.fromBufferAttribute(W,K),A[V+k+8]=o.x,A[V+k+9]=o.y,A[V+k+10]=o.z,A[V+k+11]=W.itemSize===4?o.w:1)}}v={count:x,texture:N,size:new Ne(S,T)},r.set(h,v),h.addEventListener("dispose",P)}let g=0;for(let E=0;E<f.length;E++)g+=f[E];let d=h.morphTargetsRelative?1:1-g;u.getUniforms().setValue(i,"morphTargetBaseInfluence",d),u.getUniforms().setValue(i,"morphTargetInfluences",f),u.getUniforms().setValue(i,"morphTargetsTexture",v.texture,t),u.getUniforms().setValue(i,"morphTargetsTextureSize",v.size)}else{let m=f===void 0?0:f.length,x=n[h.id];if(x===void 0||x.length!==m){x=[];for(let M=0;M<m;M++)x[M]=[M,0];n[h.id]=x}for(let M=0;M<m;M++){let _=x[M];_[0]=M,_[1]=f[M]}x.sort(P0);for(let M=0;M<8;M++)M<m&&x[M][1]?(a[M][0]=x[M][0],a[M][1]=x[M][1]):(a[M][0]=Number.MAX_SAFE_INTEGER,a[M][1]=0);a.sort(C0);let v=h.morphAttributes.position,g=h.morphAttributes.normal,d=0;for(let M=0;M<8;M++){let _=a[M],y=_[0],p=_[1];y!==Number.MAX_SAFE_INTEGER&&p?(v&&h.getAttribute("morphTarget"+M)!==v[y]&&h.setAttribute("morphTarget"+M,v[y]),g&&h.getAttribute("morphNormal"+M)!==g[y]&&h.setAttribute("morphNormal"+M,g[y]),s[M]=p,d+=p):(v&&h.hasAttribute("morphTarget"+M)===!0&&h.deleteAttribute("morphTarget"+M),g&&h.hasAttribute("morphNormal"+M)===!0&&h.deleteAttribute("morphNormal"+M),s[M]=0)}let E=h.morphTargetsRelative?1:1-d;u.getUniforms().setValue(i,"morphTargetBaseInfluence",E),u.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:c}}function I0(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var Zo=class extends It{constructor(e,t,n,s,r,o,a,c,l,h){if(h=h!==void 0?h:ns,h!==ns&&h!==Zs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ns&&(n=Ri),n===void 0&&h===Zs&&(n=ts),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Nt,this.minFilter=c!==void 0?c:Nt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},uf=new It,ff=new Zo(1,1);ff.compareFunction=rf;var df=new ko,pf=new Cc,mf=new Yo,lu=[],hu=[],uu=new Float32Array(16),fu=new Float32Array(9),du=new Float32Array(4);function or(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=lu[s];if(r===void 0&&(r=new Float32Array(s),lu[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Ot(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Bt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function xa(i,e){let t=hu[e];t===void 0&&(t=new Int32Array(e),hu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function D0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function U0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;i.uniform2fv(this.addr,e),Bt(t,e)}}function N0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ot(t,e))return;i.uniform3fv(this.addr,e),Bt(t,e)}}function F0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;i.uniform4fv(this.addr,e),Bt(t,e)}}function O0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Bt(t,e)}else{if(Ot(t,n))return;du.set(n),i.uniformMatrix2fv(this.addr,!1,du),Bt(t,n)}}function B0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Bt(t,e)}else{if(Ot(t,n))return;fu.set(n),i.uniformMatrix3fv(this.addr,!1,fu),Bt(t,n)}}function H0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Bt(t,e)}else{if(Ot(t,n))return;uu.set(n),i.uniformMatrix4fv(this.addr,!1,uu),Bt(t,n)}}function z0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function k0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;i.uniform2iv(this.addr,e),Bt(t,e)}}function V0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;i.uniform3iv(this.addr,e),Bt(t,e)}}function G0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;i.uniform4iv(this.addr,e),Bt(t,e)}}function W0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function X0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;i.uniform2uiv(this.addr,e),Bt(t,e)}}function q0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;i.uniform3uiv(this.addr,e),Bt(t,e)}}function Y0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;i.uniform4uiv(this.addr,e),Bt(t,e)}}function Z0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r=this.type===i.SAMPLER_2D_SHADOW?ff:uf;t.setTexture2D(e||r,s)}function K0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||pf,s)}function J0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||mf,s)}function $0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||df,s)}function j0(i){switch(i){case 5126:return D0;case 35664:return U0;case 35665:return N0;case 35666:return F0;case 35674:return O0;case 35675:return B0;case 35676:return H0;case 5124:case 35670:return z0;case 35667:case 35671:return k0;case 35668:case 35672:return V0;case 35669:case 35673:return G0;case 5125:return W0;case 36294:return X0;case 36295:return q0;case 36296:return Y0;case 35678:case 36198:case 36298:case 36306:case 35682:return Z0;case 35679:case 36299:case 36307:return K0;case 35680:case 36300:case 36308:case 36293:return J0;case 36289:case 36303:case 36311:case 36292:return $0}}function Q0(i,e){i.uniform1fv(this.addr,e)}function ex(i,e){let t=or(e,this.size,2);i.uniform2fv(this.addr,t)}function tx(i,e){let t=or(e,this.size,3);i.uniform3fv(this.addr,t)}function nx(i,e){let t=or(e,this.size,4);i.uniform4fv(this.addr,t)}function ix(i,e){let t=or(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function sx(i,e){let t=or(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function rx(i,e){let t=or(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function ox(i,e){i.uniform1iv(this.addr,e)}function ax(i,e){i.uniform2iv(this.addr,e)}function cx(i,e){i.uniform3iv(this.addr,e)}function lx(i,e){i.uniform4iv(this.addr,e)}function hx(i,e){i.uniform1uiv(this.addr,e)}function ux(i,e){i.uniform2uiv(this.addr,e)}function fx(i,e){i.uniform3uiv(this.addr,e)}function dx(i,e){i.uniform4uiv(this.addr,e)}function px(i,e,t){let n=this.cache,s=e.length,r=xa(t,s);Ot(n,r)||(i.uniform1iv(this.addr,r),Bt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||uf,r[o])}function mx(i,e,t){let n=this.cache,s=e.length,r=xa(t,s);Ot(n,r)||(i.uniform1iv(this.addr,r),Bt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||pf,r[o])}function gx(i,e,t){let n=this.cache,s=e.length,r=xa(t,s);Ot(n,r)||(i.uniform1iv(this.addr,r),Bt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||mf,r[o])}function xx(i,e,t){let n=this.cache,s=e.length,r=xa(t,s);Ot(n,r)||(i.uniform1iv(this.addr,r),Bt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||df,r[o])}function _x(i){switch(i){case 5126:return Q0;case 35664:return ex;case 35665:return tx;case 35666:return nx;case 35674:return ix;case 35675:return sx;case 35676:return rx;case 5124:case 35670:return ox;case 35667:case 35671:return ax;case 35668:case 35672:return cx;case 35669:case 35673:return lx;case 5125:return hx;case 36294:return ux;case 36295:return fx;case 36296:return dx;case 35678:case 36198:case 36298:case 36306:case 35682:return px;case 35679:case 36299:case 36307:return mx;case 35680:case 36300:case 36308:case 36293:return gx;case 36289:case 36303:case 36311:case 36292:return xx}}var Ic=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=j0(t.type)}},Dc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=_x(t.type)}},Uc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},pc=/(\w+)(\])?(\[|\.)?/g;function pu(i,e){i.seq.push(e),i.map[e.id]=e}function yx(i,e,t){let n=i.name,s=n.length;for(pc.lastIndex=0;;){let r=pc.exec(n),o=pc.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){pu(t,l===void 0?new Ic(a,i,e):new Dc(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new Uc(a),pu(t,u)),t=u}}}var Ws=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);yx(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function mu(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var vx=37297,Mx=0;function bx(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function Sx(i){let e=it.getPrimaries(it.workingColorSpace),t=it.getPrimaries(i),n;switch(e===t?n="":e===Fo&&t===No?n="LinearDisplayP3ToLinearSRGB":e===No&&t===Fo&&(n="LinearSRGBToLinearDisplayP3"),i){case Ft:case ga:return[n,"LinearTransferOETF"];case Ye:case al:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function gu(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+bx(i.getShaderSource(e),o)}else return s}function Ex(i,e){let t=Sx(e);return`vec4 ${i}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function Tx(i,e){let t;switch(e){case Ad:t="Linear";break;case Rd:t="Reinhard";break;case Cd:t="OptimizedCineon";break;case Pd:t="ACESFilmic";break;case Ld:t="AgX";break;case il:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function wx(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(ks).join(`
`)}function Ax(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(ks).join(`
`)}function Rx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Cx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function ks(i){return i!==""}function xu(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function _u(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Px=/^[ \t]*#include +<([\w\d./]+)>/gm;function Nc(i){return i.replace(Px,Ix)}var Lx=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function Ix(i,e){let t=ke[e];if(t===void 0){let n=Lx.get(e);if(n!==void 0)t=ke[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Nc(t)}var Dx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yu(i){return i.replace(Dx,Ux)}function Ux(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function vu(i){let e="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Nx(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Xu?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===nl?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ci&&(e="SHADOWMAP_TYPE_VSM"),e}function Fx(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case qs:case Ys:e="ENVMAP_TYPE_CUBE";break;case pa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Ox(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Ys&&(e="ENVMAP_MODE_REFRACTION"),e}function Bx(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case qu:e="ENVMAP_BLENDING_MULTIPLY";break;case Td:e="ENVMAP_BLENDING_MIX";break;case wd:e="ENVMAP_BLENDING_ADD";break}return e}function Hx(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function zx(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=Nx(t),l=Fx(t),h=Ox(t),u=Bx(t),f=Hx(t),m=t.isWebGL2?"":wx(t),x=Ax(t),v=Rx(r),g=s.createProgram(),d,E,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(ks).join(`
`),d.length>0&&(d+=`
`),E=[m,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(ks).join(`
`),E.length>0&&(E+=`
`)):(d=[vu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ks).join(`
`),E=[m,vu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Li?"#define TONE_MAPPING":"",t.toneMapping!==Li?ke.tonemapping_pars_fragment:"",t.toneMapping!==Li?Tx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ke.colorspace_pars_fragment,Ex("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ks).join(`
`)),o=Nc(o),o=xu(o,t),o=_u(o,t),a=Nc(a),a=xu(a,t),a=_u(a,t),o=yu(o),a=yu(a),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,d=[x,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,E=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===Hh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Hh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+E);let _=M+d+o,y=M+E+a,p=mu(s,s.VERTEX_SHADER,_),b=mu(s,s.FRAGMENT_SHADER,y);s.attachShader(g,p),s.attachShader(g,b),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function D(N){if(i.debug.checkShaderErrors){let G=s.getProgramInfoLog(g).trim(),P=s.getShaderInfoLog(p).trim(),I=s.getShaderInfoLog(b).trim(),U=!0,O=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,p,b);else{let W=gu(s,p,"vertex"),V=gu(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Program Info Log: `+G+`
`+W+`
`+V)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(P===""||I==="")&&(O=!1);O&&(N.diagnostics={runnable:U,programLog:G,vertexShader:{log:P,prefix:d},fragmentShader:{log:I,prefix:E}})}s.deleteShader(p),s.deleteShader(b),S=new Ws(s,g),T=Cx(s,g)}let S;this.getUniforms=function(){return S===void 0&&D(this),S};let T;this.getAttributes=function(){return T===void 0&&D(this),T};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(g,vx)),A},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Mx++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=p,this.fragmentShader=b,this}var kx=0,Fc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Oc(e),t.set(e,n)),n}},Oc=class{constructor(e){this.id=kx++,this.code=e,this.usedTimes=0}};function Vx(i,e,t,n,s,r,o){let a=new Go,c=new Fc,l=[],h=s.isWebGL2,u=s.logarithmicDepthBuffer,f=s.vertexTextures,m=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return S===0?"uv":`uv${S}`}function g(S,T,A,N,G){let P=N.fog,I=G.geometry,U=S.isMeshStandardMaterial?N.environment:null,O=(S.isMeshStandardMaterial?t:e).get(S.envMap||U),W=O&&O.mapping===pa?O.image.height:null,V=x[S.type];S.precision!==null&&(m=s.getMaxPrecision(S.precision),m!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",m,"instead."));let K=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,k=K!==void 0?K.length:0,q=0;I.morphAttributes.position!==void 0&&(q=1),I.morphAttributes.normal!==void 0&&(q=2),I.morphAttributes.color!==void 0&&(q=3);let z,X,se,ue;if(V){let sn=Gn[V];z=sn.vertexShader,X=sn.fragmentShader}else z=S.vertexShader,X=S.fragmentShader,c.update(S),se=c.getVertexShaderID(S),ue=c.getFragmentShaderID(S);let fe=i.getRenderTarget(),be=G.isInstancedMesh===!0,j=G.isBatchedMesh===!0,te=!!S.map,ee=!!S.matcap,B=!!O,Me=!!S.aoMap,de=!!S.lightMap,Se=!!S.bumpMap,ae=!!S.normalMap,tt=!!S.displacementMap,ye=!!S.emissiveMap,R=!!S.metalnessMap,w=!!S.roughnessMap,Z=S.anisotropy>0,ne=S.clearcoat>0,ie=S.iridescence>0,oe=S.sheen>0,pe=S.transmission>0,ce=Z&&!!S.anisotropyMap,_e=ne&&!!S.clearcoatMap,Te=ne&&!!S.clearcoatNormalMap,Ie=ne&&!!S.clearcoatRoughnessMap,re=ie&&!!S.iridescenceMap,$e=ie&&!!S.iridescenceThicknessMap,Xe=oe&&!!S.sheenColorMap,Be=oe&&!!S.sheenRoughnessMap,Ce=!!S.specularMap,Ee=!!S.specularColorMap,ze=!!S.specularIntensityMap,nt=pe&&!!S.transmissionMap,Mt=pe&&!!S.thicknessMap,Ke=!!S.gradientMap,le=!!S.alphaMap,H=S.alphaTest>0,me=!!S.alphaHash,ge=!!S.extensions,Oe=!!I.attributes.uv1,De=!!I.attributes.uv2,ut=!!I.attributes.uv3,ft=Li;return S.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(ft=i.toneMapping),{isWebGL2:h,shaderID:V,shaderType:S.type,shaderName:S.name,vertexShader:z,fragmentShader:X,defines:S.defines,customVertexShaderID:se,customFragmentShaderID:ue,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:m,batching:j,instancing:be,instancingColor:be&&G.instanceColor!==null,supportsVertexTextures:f,outputColorSpace:fe===null?i.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:Ft,map:te,matcap:ee,envMap:B,envMapMode:B&&O.mapping,envMapCubeUVHeight:W,aoMap:Me,lightMap:de,bumpMap:Se,normalMap:ae,displacementMap:f&&tt,emissiveMap:ye,normalMapObjectSpace:ae&&S.normalMapType===Yd,normalMapTangentSpace:ae&&S.normalMapType===sf,metalnessMap:R,roughnessMap:w,anisotropy:Z,anisotropyMap:ce,clearcoat:ne,clearcoatMap:_e,clearcoatNormalMap:Te,clearcoatRoughnessMap:Ie,iridescence:ie,iridescenceMap:re,iridescenceThicknessMap:$e,sheen:oe,sheenColorMap:Xe,sheenRoughnessMap:Be,specularMap:Ce,specularColorMap:Ee,specularIntensityMap:ze,transmission:pe,transmissionMap:nt,thicknessMap:Mt,gradientMap:Ke,opaque:S.transparent===!1&&S.blending===Vs,alphaMap:le,alphaTest:H,alphaHash:me,combine:S.combine,mapUv:te&&v(S.map.channel),aoMapUv:Me&&v(S.aoMap.channel),lightMapUv:de&&v(S.lightMap.channel),bumpMapUv:Se&&v(S.bumpMap.channel),normalMapUv:ae&&v(S.normalMap.channel),displacementMapUv:tt&&v(S.displacementMap.channel),emissiveMapUv:ye&&v(S.emissiveMap.channel),metalnessMapUv:R&&v(S.metalnessMap.channel),roughnessMapUv:w&&v(S.roughnessMap.channel),anisotropyMapUv:ce&&v(S.anisotropyMap.channel),clearcoatMapUv:_e&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:Te&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ie&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:re&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:$e&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:Xe&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:Be&&v(S.sheenRoughnessMap.channel),specularMapUv:Ce&&v(S.specularMap.channel),specularColorMapUv:Ee&&v(S.specularColorMap.channel),specularIntensityMapUv:ze&&v(S.specularIntensityMap.channel),transmissionMapUv:nt&&v(S.transmissionMap.channel),thicknessMapUv:Mt&&v(S.thicknessMap.channel),alphaMapUv:le&&v(S.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(ae||Z),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,vertexUv1s:Oe,vertexUv2s:De,vertexUv3s:ut,pointsUvs:G.isPoints===!0&&!!I.attributes.uv&&(te||le),fog:!!P,useFog:S.fog===!0,fogExp2:P&&P.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:G.isSkinnedMesh===!0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:k,morphTextureStride:q,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:ft,useLegacyLights:i._useLegacyLights,decodeVideoTexture:te&&S.map.isVideoTexture===!0&&it.getTransfer(S.map.colorSpace)===pt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===qt,flipSided:S.side===jt,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionDerivatives:ge&&S.extensions.derivatives===!0,extensionFragDepth:ge&&S.extensions.fragDepth===!0,extensionDrawBuffers:ge&&S.extensions.drawBuffers===!0,extensionShaderTextureLOD:ge&&S.extensions.shaderTextureLOD===!0,extensionClipCullDistance:ge&&S.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()}}function d(S){let T=[];if(S.shaderID?T.push(S.shaderID):(T.push(S.customVertexShaderID),T.push(S.customFragmentShaderID)),S.defines!==void 0)for(let A in S.defines)T.push(A),T.push(S.defines[A]);return S.isRawShaderMaterial===!1&&(E(T,S),M(T,S),T.push(i.outputColorSpace)),T.push(S.customProgramCacheKey),T.join()}function E(S,T){S.push(T.precision),S.push(T.outputColorSpace),S.push(T.envMapMode),S.push(T.envMapCubeUVHeight),S.push(T.mapUv),S.push(T.alphaMapUv),S.push(T.lightMapUv),S.push(T.aoMapUv),S.push(T.bumpMapUv),S.push(T.normalMapUv),S.push(T.displacementMapUv),S.push(T.emissiveMapUv),S.push(T.metalnessMapUv),S.push(T.roughnessMapUv),S.push(T.anisotropyMapUv),S.push(T.clearcoatMapUv),S.push(T.clearcoatNormalMapUv),S.push(T.clearcoatRoughnessMapUv),S.push(T.iridescenceMapUv),S.push(T.iridescenceThicknessMapUv),S.push(T.sheenColorMapUv),S.push(T.sheenRoughnessMapUv),S.push(T.specularMapUv),S.push(T.specularColorMapUv),S.push(T.specularIntensityMapUv),S.push(T.transmissionMapUv),S.push(T.thicknessMapUv),S.push(T.combine),S.push(T.fogExp2),S.push(T.sizeAttenuation),S.push(T.morphTargetsCount),S.push(T.morphAttributeCount),S.push(T.numDirLights),S.push(T.numPointLights),S.push(T.numSpotLights),S.push(T.numSpotLightMaps),S.push(T.numHemiLights),S.push(T.numRectAreaLights),S.push(T.numDirLightShadows),S.push(T.numPointLightShadows),S.push(T.numSpotLightShadows),S.push(T.numSpotLightShadowsWithMaps),S.push(T.numLightProbes),S.push(T.shadowMapType),S.push(T.toneMapping),S.push(T.numClippingPlanes),S.push(T.numClipIntersection),S.push(T.depthPacking)}function M(S,T){a.disableAll(),T.isWebGL2&&a.enable(0),T.supportsVertexTextures&&a.enable(1),T.instancing&&a.enable(2),T.instancingColor&&a.enable(3),T.matcap&&a.enable(4),T.envMap&&a.enable(5),T.normalMapObjectSpace&&a.enable(6),T.normalMapTangentSpace&&a.enable(7),T.clearcoat&&a.enable(8),T.iridescence&&a.enable(9),T.alphaTest&&a.enable(10),T.vertexColors&&a.enable(11),T.vertexAlphas&&a.enable(12),T.vertexUv1s&&a.enable(13),T.vertexUv2s&&a.enable(14),T.vertexUv3s&&a.enable(15),T.vertexTangents&&a.enable(16),T.anisotropy&&a.enable(17),T.alphaHash&&a.enable(18),T.batching&&a.enable(19),S.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.skinning&&a.enable(4),T.morphTargets&&a.enable(5),T.morphNormals&&a.enable(6),T.morphColors&&a.enable(7),T.premultipliedAlpha&&a.enable(8),T.shadowMapEnabled&&a.enable(9),T.useLegacyLights&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),S.push(a.mask)}function _(S){let T=x[S.type],A;if(T){let N=Gn[T];A=Lp.clone(N.uniforms)}else A=S.uniforms;return A}function y(S,T){let A;for(let N=0,G=l.length;N<G;N++){let P=l[N];if(P.cacheKey===T){A=P,++A.usedTimes;break}}return A===void 0&&(A=new zx(i,T,S,r),l.push(A)),A}function p(S){if(--S.usedTimes===0){let T=l.indexOf(S);l[T]=l[l.length-1],l.pop(),S.destroy()}}function b(S){c.remove(S)}function D(){c.dispose()}return{getParameters:g,getProgramCacheKey:d,getUniforms:_,acquireProgram:y,releaseProgram:p,releaseShaderCache:b,programs:l,dispose:D}}function Gx(){let i=new WeakMap;function e(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function t(r){i.delete(r)}function n(r,o,a){i.get(r)[o]=a}function s(){i=new WeakMap}return{get:e,remove:t,update:n,dispose:s}}function Wx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Mu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function bu(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,f,m,x,v,g){let d=i[e];return d===void 0?(d={id:u.id,object:u,geometry:f,material:m,groupOrder:x,renderOrder:u.renderOrder,z:v,group:g},i[e]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=m,d.groupOrder=x,d.renderOrder=u.renderOrder,d.z=v,d.group=g),e++,d}function a(u,f,m,x,v,g){let d=o(u,f,m,x,v,g);m.transmission>0?n.push(d):m.transparent===!0?s.push(d):t.push(d)}function c(u,f,m,x,v,g){let d=o(u,f,m,x,v,g);m.transmission>0?n.unshift(d):m.transparent===!0?s.unshift(d):t.unshift(d)}function l(u,f){t.length>1&&t.sort(u||Wx),n.length>1&&n.sort(f||Mu),s.length>1&&s.sort(f||Mu)}function h(){for(let u=e,f=i.length;u<f;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function Xx(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new bu,i.set(n,[o])):s>=r.length?(o=new bu,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function qx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new we};break;case"SpotLight":t={position:new L,direction:new L,color:new we,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new we,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new we,groundColor:new we};break;case"RectAreaLight":t={color:new we,position:new L,halfWidth:new L,halfHeight:new L};break}return i[e.id]=t,t}}}function Yx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Zx=0;function Kx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Jx(i,e){let t=new qx,n=Yx(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new L);let r=new L,o=new Fe,a=new Fe;function c(h,u){let f=0,m=0,x=0;for(let N=0;N<9;N++)s.probe[N].set(0,0,0);let v=0,g=0,d=0,E=0,M=0,_=0,y=0,p=0,b=0,D=0,S=0;h.sort(Kx);let T=u===!0?Math.PI:1;for(let N=0,G=h.length;N<G;N++){let P=h[N],I=P.color,U=P.intensity,O=P.distance,W=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)f+=I.r*U*T,m+=I.g*U*T,x+=I.b*U*T;else if(P.isLightProbe){for(let V=0;V<9;V++)s.probe[V].addScaledVector(P.sh.coefficients[V],U);S++}else if(P.isDirectionalLight){let V=t.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity*T),P.castShadow){let K=P.shadow,k=n.get(P);k.shadowBias=K.bias,k.shadowNormalBias=K.normalBias,k.shadowRadius=K.radius,k.shadowMapSize=K.mapSize,s.directionalShadow[v]=k,s.directionalShadowMap[v]=W,s.directionalShadowMatrix[v]=P.shadow.matrix,_++}s.directional[v]=V,v++}else if(P.isSpotLight){let V=t.get(P);V.position.setFromMatrixPosition(P.matrixWorld),V.color.copy(I).multiplyScalar(U*T),V.distance=O,V.coneCos=Math.cos(P.angle),V.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),V.decay=P.decay,s.spot[d]=V;let K=P.shadow;if(P.map&&(s.spotLightMap[b]=P.map,b++,K.updateMatrices(P),P.castShadow&&D++),s.spotLightMatrix[d]=K.matrix,P.castShadow){let k=n.get(P);k.shadowBias=K.bias,k.shadowNormalBias=K.normalBias,k.shadowRadius=K.radius,k.shadowMapSize=K.mapSize,s.spotShadow[d]=k,s.spotShadowMap[d]=W,p++}d++}else if(P.isRectAreaLight){let V=t.get(P);V.color.copy(I).multiplyScalar(U),V.halfWidth.set(P.width*.5,0,0),V.halfHeight.set(0,P.height*.5,0),s.rectArea[E]=V,E++}else if(P.isPointLight){let V=t.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity*T),V.distance=P.distance,V.decay=P.decay,P.castShadow){let K=P.shadow,k=n.get(P);k.shadowBias=K.bias,k.shadowNormalBias=K.normalBias,k.shadowRadius=K.radius,k.shadowMapSize=K.mapSize,k.shadowCameraNear=K.camera.near,k.shadowCameraFar=K.camera.far,s.pointShadow[g]=k,s.pointShadowMap[g]=W,s.pointShadowMatrix[g]=P.shadow.matrix,y++}s.point[g]=V,g++}else if(P.isHemisphereLight){let V=t.get(P);V.skyColor.copy(P.color).multiplyScalar(U*T),V.groundColor.copy(P.groundColor).multiplyScalar(U*T),s.hemi[M]=V,M++}}E>0&&(e.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=he.LTC_FLOAT_1,s.rectAreaLTC2=he.LTC_FLOAT_2):(s.rectAreaLTC1=he.LTC_HALF_1,s.rectAreaLTC2=he.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=he.LTC_FLOAT_1,s.rectAreaLTC2=he.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=he.LTC_HALF_1,s.rectAreaLTC2=he.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=f,s.ambient[1]=m,s.ambient[2]=x;let A=s.hash;(A.directionalLength!==v||A.pointLength!==g||A.spotLength!==d||A.rectAreaLength!==E||A.hemiLength!==M||A.numDirectionalShadows!==_||A.numPointShadows!==y||A.numSpotShadows!==p||A.numSpotMaps!==b||A.numLightProbes!==S)&&(s.directional.length=v,s.spot.length=d,s.rectArea.length=E,s.point.length=g,s.hemi.length=M,s.directionalShadow.length=_,s.directionalShadowMap.length=_,s.pointShadow.length=y,s.pointShadowMap.length=y,s.spotShadow.length=p,s.spotShadowMap.length=p,s.directionalShadowMatrix.length=_,s.pointShadowMatrix.length=y,s.spotLightMatrix.length=p+b-D,s.spotLightMap.length=b,s.numSpotLightShadowsWithMaps=D,s.numLightProbes=S,A.directionalLength=v,A.pointLength=g,A.spotLength=d,A.rectAreaLength=E,A.hemiLength=M,A.numDirectionalShadows=_,A.numPointShadows=y,A.numSpotShadows=p,A.numSpotMaps=b,A.numLightProbes=S,s.version=Zx++)}function l(h,u){let f=0,m=0,x=0,v=0,g=0,d=u.matrixWorldInverse;for(let E=0,M=h.length;E<M;E++){let _=h[E];if(_.isDirectionalLight){let y=s.directional[f];y.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(d),f++}else if(_.isSpotLight){let y=s.spot[x];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(d),y.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(d),x++}else if(_.isRectAreaLight){let y=s.rectArea[v];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(d),a.identity(),o.copy(_.matrixWorld),o.premultiply(d),a.extractRotation(o),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),v++}else if(_.isPointLight){let y=s.point[m];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(d),m++}else if(_.isHemisphereLight){let y=s.hemi[g];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(d),g++}}}return{setup:c,setupView:l,state:s}}function Su(i,e){let t=new Jx(i,e),n=[],s=[];function r(){n.length=0,s.length=0}function o(u){n.push(u)}function a(u){s.push(u)}function c(u){t.setup(n,u)}function l(u){t.setupView(n,u)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:t},setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function $x(i,e){let t=new WeakMap;function n(r,o=0){let a=t.get(r),c;return a===void 0?(c=new Su(i,e),t.set(r,[c])):o>=a.length?(c=new Su(i,e),a.push(c)):c=a[o],c}function s(){t=new WeakMap}return{get:n,dispose:s}}var Bc=class extends gn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Xd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Hc=class extends gn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},jx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Qx=`uniform sampler2D shadow_pass;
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
}`;function e_(i,e,t){let n=new Nr,s=new Ne,r=new Ne,o=new at,a=new Bc({depthPacking:qd}),c=new Hc,l={},h=t.maxTextureSize,u={[Xn]:jt,[jt]:Xn,[qt]:qt},f=new Hn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ne},radius:{value:4}},vertexShader:jx,fragmentShader:Qx}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let x=new Rt;x.setAttribute("position",new ot(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Pe(x,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xu;let d=this.type;this.render=function(p,b,D){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||p.length===0)return;let S=i.getRenderTarget(),T=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),N=i.state;N.setBlending(Pi),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let G=d!==ci&&this.type===ci,P=d===ci&&this.type!==ci;for(let I=0,U=p.length;I<U;I++){let O=p[I],W=O.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",O,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let V=W.getFrameExtents();if(s.multiply(V),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/V.x),s.x=r.x*V.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/V.y),s.y=r.y*V.y,W.mapSize.y=r.y)),W.map===null||G===!0||P===!0){let k=this.type!==ci?{minFilter:Nt,magFilter:Nt}:{};W.map!==null&&W.map.dispose(),W.map=new di(s.x,s.y,k),W.map.texture.name=O.name+".shadowMap",W.camera.updateProjectionMatrix()}i.setRenderTarget(W.map),i.clear();let K=W.getViewportCount();for(let k=0;k<K;k++){let q=W.getViewport(k);o.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),N.viewport(o),W.updateMatrices(O,k),n=W.getFrustum(),_(b,D,W.camera,O,this.type)}W.isPointLightShadow!==!0&&this.type===ci&&E(W,D),W.needsUpdate=!1}d=this.type,g.needsUpdate=!1,i.setRenderTarget(S,T,A)};function E(p,b){let D=e.update(v);f.defines.VSM_SAMPLES!==p.blurSamples&&(f.defines.VSM_SAMPLES=p.blurSamples,m.defines.VSM_SAMPLES=p.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),p.mapPass===null&&(p.mapPass=new di(s.x,s.y)),f.uniforms.shadow_pass.value=p.map.texture,f.uniforms.resolution.value=p.mapSize,f.uniforms.radius.value=p.radius,i.setRenderTarget(p.mapPass),i.clear(),i.renderBufferDirect(b,null,D,f,v,null),m.uniforms.shadow_pass.value=p.mapPass.texture,m.uniforms.resolution.value=p.mapSize,m.uniforms.radius.value=p.radius,i.setRenderTarget(p.map),i.clear(),i.renderBufferDirect(b,null,D,m,v,null)}function M(p,b,D,S){let T=null,A=D.isPointLight===!0?p.customDistanceMaterial:p.customDepthMaterial;if(A!==void 0)T=A;else if(T=D.isPointLight===!0?c:a,i.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0){let N=T.uuid,G=b.uuid,P=l[N];P===void 0&&(P={},l[N]=P);let I=P[G];I===void 0&&(I=T.clone(),P[G]=I,b.addEventListener("dispose",y)),T=I}if(T.visible=b.visible,T.wireframe=b.wireframe,S===ci?T.side=b.shadowSide!==null?b.shadowSide:b.side:T.side=b.shadowSide!==null?b.shadowSide:u[b.side],T.alphaMap=b.alphaMap,T.alphaTest=b.alphaTest,T.map=b.map,T.clipShadows=b.clipShadows,T.clippingPlanes=b.clippingPlanes,T.clipIntersection=b.clipIntersection,T.displacementMap=b.displacementMap,T.displacementScale=b.displacementScale,T.displacementBias=b.displacementBias,T.wireframeLinewidth=b.wireframeLinewidth,T.linewidth=b.linewidth,D.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let N=i.properties.get(T);N.light=D}return T}function _(p,b,D,S,T){if(p.visible===!1)return;if(p.layers.test(b.layers)&&(p.isMesh||p.isLine||p.isPoints)&&(p.castShadow||p.receiveShadow&&T===ci)&&(!p.frustumCulled||n.intersectsObject(p))){p.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,p.matrixWorld);let G=e.update(p),P=p.material;if(Array.isArray(P)){let I=G.groups;for(let U=0,O=I.length;U<O;U++){let W=I[U],V=P[W.materialIndex];if(V&&V.visible){let K=M(p,V,S,T);p.onBeforeShadow(i,p,b,D,G,K,W),i.renderBufferDirect(D,null,G,K,p,W),p.onAfterShadow(i,p,b,D,G,K,W)}}}else if(P.visible){let I=M(p,P,S,T);p.onBeforeShadow(i,p,b,D,G,I,null),i.renderBufferDirect(D,null,G,I,p,null),p.onAfterShadow(i,p,b,D,G,I,null)}}let N=p.children;for(let G=0,P=N.length;G<P;G++)_(N[G],b,D,S,T)}function y(p){p.target.removeEventListener("dispose",y);for(let D in l){let S=l[D],T=p.target.uuid;T in S&&(S[T].dispose(),delete S[T])}}}function t_(i,e,t){let n=t.isWebGL2;function s(){let H=!1,me=new at,ge=null,Oe=new at(0,0,0,0);return{setMask:function(De){ge!==De&&!H&&(i.colorMask(De,De,De,De),ge=De)},setLocked:function(De){H=De},setClear:function(De,ut,ft,Gt,sn){sn===!0&&(De*=Gt,ut*=Gt,ft*=Gt),me.set(De,ut,ft,Gt),Oe.equals(me)===!1&&(i.clearColor(De,ut,ft,Gt),Oe.copy(me))},reset:function(){H=!1,ge=null,Oe.set(-1,0,0,0)}}}function r(){let H=!1,me=null,ge=null,Oe=null;return{setTest:function(De){De?j(i.DEPTH_TEST):te(i.DEPTH_TEST)},setMask:function(De){me!==De&&!H&&(i.depthMask(De),me=De)},setFunc:function(De){if(ge!==De){switch(De){case _d:i.depthFunc(i.NEVER);break;case yd:i.depthFunc(i.ALWAYS);break;case vd:i.depthFunc(i.LESS);break;case Lo:i.depthFunc(i.LEQUAL);break;case Md:i.depthFunc(i.EQUAL);break;case bd:i.depthFunc(i.GEQUAL);break;case Sd:i.depthFunc(i.GREATER);break;case Ed:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ge=De}},setLocked:function(De){H=De},setClear:function(De){Oe!==De&&(i.clearDepth(De),Oe=De)},reset:function(){H=!1,me=null,ge=null,Oe=null}}}function o(){let H=!1,me=null,ge=null,Oe=null,De=null,ut=null,ft=null,Gt=null,sn=null;return{setTest:function(dt){H||(dt?j(i.STENCIL_TEST):te(i.STENCIL_TEST))},setMask:function(dt){me!==dt&&!H&&(i.stencilMask(dt),me=dt)},setFunc:function(dt,rn,Vn){(ge!==dt||Oe!==rn||De!==Vn)&&(i.stencilFunc(dt,rn,Vn),ge=dt,Oe=rn,De=Vn)},setOp:function(dt,rn,Vn){(ut!==dt||ft!==rn||Gt!==Vn)&&(i.stencilOp(dt,rn,Vn),ut=dt,ft=rn,Gt=Vn)},setLocked:function(dt){H=dt},setClear:function(dt){sn!==dt&&(i.clearStencil(dt),sn=dt)},reset:function(){H=!1,me=null,ge=null,Oe=null,De=null,ut=null,ft=null,Gt=null,sn=null}}}let a=new s,c=new r,l=new o,h=new WeakMap,u=new WeakMap,f={},m={},x=new WeakMap,v=[],g=null,d=!1,E=null,M=null,_=null,y=null,p=null,b=null,D=null,S=new we(0,0,0),T=0,A=!1,N=null,G=null,P=null,I=null,U=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,V=0,K=i.getParameter(i.VERSION);K.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(K)[1]),W=V>=1):K.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),W=V>=2);let k=null,q={},z=i.getParameter(i.SCISSOR_BOX),X=i.getParameter(i.VIEWPORT),se=new at().fromArray(z),ue=new at().fromArray(X);function fe(H,me,ge,Oe){let De=new Uint8Array(4),ut=i.createTexture();i.bindTexture(H,ut),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ft=0;ft<ge;ft++)n&&(H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY)?i.texImage3D(me,0,i.RGBA,1,1,Oe,0,i.RGBA,i.UNSIGNED_BYTE,De):i.texImage2D(me+ft,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,De);return ut}let be={};be[i.TEXTURE_2D]=fe(i.TEXTURE_2D,i.TEXTURE_2D,1),be[i.TEXTURE_CUBE_MAP]=fe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(be[i.TEXTURE_2D_ARRAY]=fe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),be[i.TEXTURE_3D]=fe(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),c.setClear(1),l.setClear(0),j(i.DEPTH_TEST),c.setFunc(Lo),ye(!1),R(ah),j(i.CULL_FACE),ae(Pi);function j(H){f[H]!==!0&&(i.enable(H),f[H]=!0)}function te(H){f[H]!==!1&&(i.disable(H),f[H]=!1)}function ee(H,me){return m[H]!==me?(i.bindFramebuffer(H,me),m[H]=me,n&&(H===i.DRAW_FRAMEBUFFER&&(m[i.FRAMEBUFFER]=me),H===i.FRAMEBUFFER&&(m[i.DRAW_FRAMEBUFFER]=me)),!0):!1}function B(H,me){let ge=v,Oe=!1;if(H)if(ge=x.get(me),ge===void 0&&(ge=[],x.set(me,ge)),H.isWebGLMultipleRenderTargets){let De=H.texture;if(ge.length!==De.length||ge[0]!==i.COLOR_ATTACHMENT0){for(let ut=0,ft=De.length;ut<ft;ut++)ge[ut]=i.COLOR_ATTACHMENT0+ut;ge.length=De.length,Oe=!0}}else ge[0]!==i.COLOR_ATTACHMENT0&&(ge[0]=i.COLOR_ATTACHMENT0,Oe=!0);else ge[0]!==i.BACK&&(ge[0]=i.BACK,Oe=!0);Oe&&(t.isWebGL2?i.drawBuffers(ge):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(ge))}function Me(H){return g!==H?(i.useProgram(H),g=H,!0):!1}let de={[ji]:i.FUNC_ADD,[id]:i.FUNC_SUBTRACT,[sd]:i.FUNC_REVERSE_SUBTRACT};if(n)de[hh]=i.MIN,de[uh]=i.MAX;else{let H=e.get("EXT_blend_minmax");H!==null&&(de[hh]=H.MIN_EXT,de[uh]=H.MAX_EXT)}let Se={[rd]:i.ZERO,[od]:i.ONE,[ad]:i.SRC_COLOR,[Mc]:i.SRC_ALPHA,[dd]:i.SRC_ALPHA_SATURATE,[ud]:i.DST_COLOR,[ld]:i.DST_ALPHA,[cd]:i.ONE_MINUS_SRC_COLOR,[bc]:i.ONE_MINUS_SRC_ALPHA,[fd]:i.ONE_MINUS_DST_COLOR,[hd]:i.ONE_MINUS_DST_ALPHA,[pd]:i.CONSTANT_COLOR,[md]:i.ONE_MINUS_CONSTANT_COLOR,[gd]:i.CONSTANT_ALPHA,[xd]:i.ONE_MINUS_CONSTANT_ALPHA};function ae(H,me,ge,Oe,De,ut,ft,Gt,sn,dt){if(H===Pi){d===!0&&(te(i.BLEND),d=!1);return}if(d===!1&&(j(i.BLEND),d=!0),H!==nd){if(H!==E||dt!==A){if((M!==ji||p!==ji)&&(i.blendEquation(i.FUNC_ADD),M=ji,p=ji),dt)switch(H){case Vs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Xs:i.blendFunc(i.ONE,i.ONE);break;case ch:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case lh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case Vs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Xs:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case ch:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case lh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}_=null,y=null,b=null,D=null,S.set(0,0,0),T=0,E=H,A=dt}return}De=De||me,ut=ut||ge,ft=ft||Oe,(me!==M||De!==p)&&(i.blendEquationSeparate(de[me],de[De]),M=me,p=De),(ge!==_||Oe!==y||ut!==b||ft!==D)&&(i.blendFuncSeparate(Se[ge],Se[Oe],Se[ut],Se[ft]),_=ge,y=Oe,b=ut,D=ft),(Gt.equals(S)===!1||sn!==T)&&(i.blendColor(Gt.r,Gt.g,Gt.b,sn),S.copy(Gt),T=sn),E=H,A=!1}function tt(H,me){H.side===qt?te(i.CULL_FACE):j(i.CULL_FACE);let ge=H.side===jt;me&&(ge=!ge),ye(ge),H.blending===Vs&&H.transparent===!1?ae(Pi):ae(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),c.setFunc(H.depthFunc),c.setTest(H.depthTest),c.setMask(H.depthWrite),a.setMask(H.colorWrite);let Oe=H.stencilWrite;l.setTest(Oe),Oe&&(l.setMask(H.stencilWriteMask),l.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),l.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),Z(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?j(i.SAMPLE_ALPHA_TO_COVERAGE):te(i.SAMPLE_ALPHA_TO_COVERAGE)}function ye(H){N!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),N=H)}function R(H){H!==ed?(j(i.CULL_FACE),H!==G&&(H===ah?i.cullFace(i.BACK):H===td?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):te(i.CULL_FACE),G=H}function w(H){H!==P&&(W&&i.lineWidth(H),P=H)}function Z(H,me,ge){H?(j(i.POLYGON_OFFSET_FILL),(I!==me||U!==ge)&&(i.polygonOffset(me,ge),I=me,U=ge)):te(i.POLYGON_OFFSET_FILL)}function ne(H){H?j(i.SCISSOR_TEST):te(i.SCISSOR_TEST)}function ie(H){H===void 0&&(H=i.TEXTURE0+O-1),k!==H&&(i.activeTexture(H),k=H)}function oe(H,me,ge){ge===void 0&&(k===null?ge=i.TEXTURE0+O-1:ge=k);let Oe=q[ge];Oe===void 0&&(Oe={type:void 0,texture:void 0},q[ge]=Oe),(Oe.type!==H||Oe.texture!==me)&&(k!==ge&&(i.activeTexture(ge),k=ge),i.bindTexture(H,me||be[H]),Oe.type=H,Oe.texture=me)}function pe(){let H=q[k];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function ce(){try{i.compressedTexImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function _e(){try{i.compressedTexImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Te(){try{i.texSubImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ie(){try{i.texSubImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function re(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function $e(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Xe(){try{i.texStorage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Be(){try{i.texStorage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ce(){try{i.texImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ee(){try{i.texImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ze(H){se.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),se.copy(H))}function nt(H){ue.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),ue.copy(H))}function Mt(H,me){let ge=u.get(me);ge===void 0&&(ge=new WeakMap,u.set(me,ge));let Oe=ge.get(H);Oe===void 0&&(Oe=i.getUniformBlockIndex(me,H.name),ge.set(H,Oe))}function Ke(H,me){let Oe=u.get(me).get(H);h.get(me)!==Oe&&(i.uniformBlockBinding(me,Oe,H.__bindingPointIndex),h.set(me,Oe))}function le(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},k=null,q={},m={},x=new WeakMap,v=[],g=null,d=!1,E=null,M=null,_=null,y=null,p=null,b=null,D=null,S=new we(0,0,0),T=0,A=!1,N=null,G=null,P=null,I=null,U=null,se.set(0,0,i.canvas.width,i.canvas.height),ue.set(0,0,i.canvas.width,i.canvas.height),a.reset(),c.reset(),l.reset()}return{buffers:{color:a,depth:c,stencil:l},enable:j,disable:te,bindFramebuffer:ee,drawBuffers:B,useProgram:Me,setBlending:ae,setMaterial:tt,setFlipSided:ye,setCullFace:R,setLineWidth:w,setPolygonOffset:Z,setScissorTest:ne,activeTexture:ie,bindTexture:oe,unbindTexture:pe,compressedTexImage2D:ce,compressedTexImage3D:_e,texImage2D:Ce,texImage3D:Ee,updateUBOMapping:Mt,uniformBlockBinding:Ke,texStorage2D:Xe,texStorage3D:Be,texSubImage2D:Te,texSubImage3D:Ie,compressedTexSubImage2D:re,compressedTexSubImage3D:$e,scissor:ze,viewport:nt,reset:le}}function n_(i,e,t,n,s,r,o){let a=s.isWebGL2,c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,f=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(R,w){return m?new OffscreenCanvas(R,w):Ur("canvas")}function v(R,w,Z,ne){let ie=1;if((R.width>ne||R.height>ne)&&(ie=ne/Math.max(R.width,R.height)),ie<1||w===!0)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap){let oe=w?Bo:Math.floor,pe=oe(ie*R.width),ce=oe(ie*R.height);u===void 0&&(u=x(pe,ce));let _e=Z?x(pe,ce):u;return _e.width=pe,_e.height=ce,_e.getContext("2d").drawImage(R,0,0,pe,ce),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+R.width+"x"+R.height+") to ("+pe+"x"+ce+")."),_e}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+R.width+"x"+R.height+")."),R;return R}function g(R){return Ac(R.width)&&Ac(R.height)}function d(R){return a?!1:R.wrapS!==bn||R.wrapT!==bn||R.minFilter!==Nt&&R.minFilter!==cn}function E(R,w){return R.generateMipmaps&&w&&R.minFilter!==Nt&&R.minFilter!==cn}function M(R){i.generateMipmap(R)}function _(R,w,Z,ne,ie=!1){if(a===!1)return w;if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let oe=w;if(w===i.RED&&(Z===i.FLOAT&&(oe=i.R32F),Z===i.HALF_FLOAT&&(oe=i.R16F),Z===i.UNSIGNED_BYTE&&(oe=i.R8)),w===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(oe=i.R8UI),Z===i.UNSIGNED_SHORT&&(oe=i.R16UI),Z===i.UNSIGNED_INT&&(oe=i.R32UI),Z===i.BYTE&&(oe=i.R8I),Z===i.SHORT&&(oe=i.R16I),Z===i.INT&&(oe=i.R32I)),w===i.RG&&(Z===i.FLOAT&&(oe=i.RG32F),Z===i.HALF_FLOAT&&(oe=i.RG16F),Z===i.UNSIGNED_BYTE&&(oe=i.RG8)),w===i.RGBA){let pe=ie?Uo:it.getTransfer(ne);Z===i.FLOAT&&(oe=i.RGBA32F),Z===i.HALF_FLOAT&&(oe=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(oe=pe===pt?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT_4_4_4_4&&(oe=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(oe=i.RGB5_A1)}return(oe===i.R16F||oe===i.R32F||oe===i.RG16F||oe===i.RG32F||oe===i.RGBA16F||oe===i.RGBA32F)&&e.get("EXT_color_buffer_float"),oe}function y(R,w,Z){return E(R,Z)===!0||R.isFramebufferTexture&&R.minFilter!==Nt&&R.minFilter!==cn?Math.log2(Math.max(w.width,w.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?w.mipmaps.length:1}function p(R){return R===Nt||R===Io||R===Ar?i.NEAREST:i.LINEAR}function b(R){let w=R.target;w.removeEventListener("dispose",b),S(w),w.isVideoTexture&&h.delete(w)}function D(R){let w=R.target;w.removeEventListener("dispose",D),A(w)}function S(R){let w=n.get(R);if(w.__webglInit===void 0)return;let Z=R.source,ne=f.get(Z);if(ne){let ie=ne[w.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&T(R),Object.keys(ne).length===0&&f.delete(Z)}n.remove(R)}function T(R){let w=n.get(R);i.deleteTexture(w.__webglTexture);let Z=R.source,ne=f.get(Z);delete ne[w.__cacheKey],o.memory.textures--}function A(R){let w=R.texture,Z=n.get(R),ne=n.get(w);if(ne.__webglTexture!==void 0&&(i.deleteTexture(ne.__webglTexture),o.memory.textures--),R.depthTexture&&R.depthTexture.dispose(),R.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(Z.__webglFramebuffer[ie]))for(let oe=0;oe<Z.__webglFramebuffer[ie].length;oe++)i.deleteFramebuffer(Z.__webglFramebuffer[ie][oe]);else i.deleteFramebuffer(Z.__webglFramebuffer[ie]);Z.__webglDepthbuffer&&i.deleteRenderbuffer(Z.__webglDepthbuffer[ie])}else{if(Array.isArray(Z.__webglFramebuffer))for(let ie=0;ie<Z.__webglFramebuffer.length;ie++)i.deleteFramebuffer(Z.__webglFramebuffer[ie]);else i.deleteFramebuffer(Z.__webglFramebuffer);if(Z.__webglDepthbuffer&&i.deleteRenderbuffer(Z.__webglDepthbuffer),Z.__webglMultisampledFramebuffer&&i.deleteFramebuffer(Z.__webglMultisampledFramebuffer),Z.__webglColorRenderbuffer)for(let ie=0;ie<Z.__webglColorRenderbuffer.length;ie++)Z.__webglColorRenderbuffer[ie]&&i.deleteRenderbuffer(Z.__webglColorRenderbuffer[ie]);Z.__webglDepthRenderbuffer&&i.deleteRenderbuffer(Z.__webglDepthRenderbuffer)}if(R.isWebGLMultipleRenderTargets)for(let ie=0,oe=w.length;ie<oe;ie++){let pe=n.get(w[ie]);pe.__webglTexture&&(i.deleteTexture(pe.__webglTexture),o.memory.textures--),n.remove(w[ie])}n.remove(w),n.remove(R)}let N=0;function G(){N=0}function P(){let R=N;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),N+=1,R}function I(R){let w=[];return w.push(R.wrapS),w.push(R.wrapT),w.push(R.wrapR||0),w.push(R.magFilter),w.push(R.minFilter),w.push(R.anisotropy),w.push(R.internalFormat),w.push(R.format),w.push(R.type),w.push(R.generateMipmaps),w.push(R.premultiplyAlpha),w.push(R.flipY),w.push(R.unpackAlignment),w.push(R.colorSpace),w.join()}function U(R,w){let Z=n.get(R);if(R.isVideoTexture&&tt(R),R.isRenderTargetTexture===!1&&R.version>0&&Z.__version!==R.version){let ne=R.image;if(ne===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{se(Z,R,w);return}}t.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+w)}function O(R,w){let Z=n.get(R);if(R.version>0&&Z.__version!==R.version){se(Z,R,w);return}t.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+w)}function W(R,w){let Z=n.get(R);if(R.version>0&&Z.__version!==R.version){se(Z,R,w);return}t.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+w)}function V(R,w){let Z=n.get(R);if(R.version>0&&Z.__version!==R.version){ue(Z,R,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+w)}let K={[mn]:i.REPEAT,[bn]:i.CLAMP_TO_EDGE,[Ir]:i.MIRRORED_REPEAT},k={[Nt]:i.NEAREST,[Io]:i.NEAREST_MIPMAP_NEAREST,[Ar]:i.NEAREST_MIPMAP_LINEAR,[cn]:i.LINEAR,[sl]:i.LINEAR_MIPMAP_NEAREST,[Di]:i.LINEAR_MIPMAP_LINEAR},q={[Zd]:i.NEVER,[ep]:i.ALWAYS,[Kd]:i.LESS,[rf]:i.LEQUAL,[Jd]:i.EQUAL,[Qd]:i.GEQUAL,[$d]:i.GREATER,[jd]:i.NOTEQUAL};function z(R,w,Z){if(Z?(i.texParameteri(R,i.TEXTURE_WRAP_S,K[w.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,K[w.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,K[w.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,k[w.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,k[w.minFilter])):(i.texParameteri(R,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(R,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(w.wrapS!==bn||w.wrapT!==bn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(R,i.TEXTURE_MAG_FILTER,p(w.magFilter)),i.texParameteri(R,i.TEXTURE_MIN_FILTER,p(w.minFilter)),w.minFilter!==Nt&&w.minFilter!==cn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),w.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,q[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let ne=e.get("EXT_texture_filter_anisotropic");if(w.magFilter===Nt||w.minFilter!==Ar&&w.minFilter!==Di||w.type===hi&&e.has("OES_texture_float_linear")===!1||a===!1&&w.type===Dr&&e.has("OES_texture_half_float_linear")===!1)return;(w.anisotropy>1||n.get(w).__currentAnisotropy)&&(i.texParameterf(R,ne.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy)}}function X(R,w){let Z=!1;R.__webglInit===void 0&&(R.__webglInit=!0,w.addEventListener("dispose",b));let ne=w.source,ie=f.get(ne);ie===void 0&&(ie={},f.set(ne,ie));let oe=I(w);if(oe!==R.__cacheKey){ie[oe]===void 0&&(ie[oe]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),ie[oe].usedTimes++;let pe=ie[R.__cacheKey];pe!==void 0&&(ie[R.__cacheKey].usedTimes--,pe.usedTimes===0&&T(w)),R.__cacheKey=oe,R.__webglTexture=ie[oe].texture}return Z}function se(R,w,Z){let ne=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ne=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ne=i.TEXTURE_3D);let ie=X(R,w),oe=w.source;t.bindTexture(ne,R.__webglTexture,i.TEXTURE0+Z);let pe=n.get(oe);if(oe.version!==pe.__version||ie===!0){t.activeTexture(i.TEXTURE0+Z);let ce=it.getPrimaries(it.workingColorSpace),_e=w.colorSpace===Rn?null:it.getPrimaries(w.colorSpace),Te=w.colorSpace===Rn||ce===_e?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te);let Ie=d(w)&&g(w.image)===!1,re=v(w.image,Ie,!1,s.maxTextureSize);re=ye(w,re);let $e=g(re)||a,Xe=r.convert(w.format,w.colorSpace),Be=r.convert(w.type),Ce=_(w.internalFormat,Xe,Be,w.colorSpace,w.isVideoTexture);z(ne,w,$e);let Ee,ze=w.mipmaps,nt=a&&w.isVideoTexture!==!0&&Ce!==ef,Mt=pe.__version===void 0||ie===!0,Ke=y(w,re,$e);if(w.isDepthTexture)Ce=i.DEPTH_COMPONENT,a?w.type===hi?Ce=i.DEPTH_COMPONENT32F:w.type===Ri?Ce=i.DEPTH_COMPONENT24:w.type===ts?Ce=i.DEPTH24_STENCIL8:Ce=i.DEPTH_COMPONENT16:w.type===hi&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),w.format===ns&&Ce===i.DEPTH_COMPONENT&&w.type!==rl&&w.type!==Ri&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),w.type=Ri,Be=r.convert(w.type)),w.format===Zs&&Ce===i.DEPTH_COMPONENT&&(Ce=i.DEPTH_STENCIL,w.type!==ts&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),w.type=ts,Be=r.convert(w.type))),Mt&&(nt?t.texStorage2D(i.TEXTURE_2D,1,Ce,re.width,re.height):t.texImage2D(i.TEXTURE_2D,0,Ce,re.width,re.height,0,Xe,Be,null));else if(w.isDataTexture)if(ze.length>0&&$e){nt&&Mt&&t.texStorage2D(i.TEXTURE_2D,Ke,Ce,ze[0].width,ze[0].height);for(let le=0,H=ze.length;le<H;le++)Ee=ze[le],nt?t.texSubImage2D(i.TEXTURE_2D,le,0,0,Ee.width,Ee.height,Xe,Be,Ee.data):t.texImage2D(i.TEXTURE_2D,le,Ce,Ee.width,Ee.height,0,Xe,Be,Ee.data);w.generateMipmaps=!1}else nt?(Mt&&t.texStorage2D(i.TEXTURE_2D,Ke,Ce,re.width,re.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,re.width,re.height,Xe,Be,re.data)):t.texImage2D(i.TEXTURE_2D,0,Ce,re.width,re.height,0,Xe,Be,re.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){nt&&Mt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ke,Ce,ze[0].width,ze[0].height,re.depth);for(let le=0,H=ze.length;le<H;le++)Ee=ze[le],w.format!==An?Xe!==null?nt?t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,Ee.width,Ee.height,re.depth,Xe,Ee.data,0,0):t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,le,Ce,Ee.width,Ee.height,re.depth,0,Ee.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):nt?t.texSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,Ee.width,Ee.height,re.depth,Xe,Be,Ee.data):t.texImage3D(i.TEXTURE_2D_ARRAY,le,Ce,Ee.width,Ee.height,re.depth,0,Xe,Be,Ee.data)}else{nt&&Mt&&t.texStorage2D(i.TEXTURE_2D,Ke,Ce,ze[0].width,ze[0].height);for(let le=0,H=ze.length;le<H;le++)Ee=ze[le],w.format!==An?Xe!==null?nt?t.compressedTexSubImage2D(i.TEXTURE_2D,le,0,0,Ee.width,Ee.height,Xe,Ee.data):t.compressedTexImage2D(i.TEXTURE_2D,le,Ce,Ee.width,Ee.height,0,Ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):nt?t.texSubImage2D(i.TEXTURE_2D,le,0,0,Ee.width,Ee.height,Xe,Be,Ee.data):t.texImage2D(i.TEXTURE_2D,le,Ce,Ee.width,Ee.height,0,Xe,Be,Ee.data)}else if(w.isDataArrayTexture)nt?(Mt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ke,Ce,re.width,re.height,re.depth),t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,Xe,Be,re.data)):t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ce,re.width,re.height,re.depth,0,Xe,Be,re.data);else if(w.isData3DTexture)nt?(Mt&&t.texStorage3D(i.TEXTURE_3D,Ke,Ce,re.width,re.height,re.depth),t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,Xe,Be,re.data)):t.texImage3D(i.TEXTURE_3D,0,Ce,re.width,re.height,re.depth,0,Xe,Be,re.data);else if(w.isFramebufferTexture){if(Mt)if(nt)t.texStorage2D(i.TEXTURE_2D,Ke,Ce,re.width,re.height);else{let le=re.width,H=re.height;for(let me=0;me<Ke;me++)t.texImage2D(i.TEXTURE_2D,me,Ce,le,H,0,Xe,Be,null),le>>=1,H>>=1}}else if(ze.length>0&&$e){nt&&Mt&&t.texStorage2D(i.TEXTURE_2D,Ke,Ce,ze[0].width,ze[0].height);for(let le=0,H=ze.length;le<H;le++)Ee=ze[le],nt?t.texSubImage2D(i.TEXTURE_2D,le,0,0,Xe,Be,Ee):t.texImage2D(i.TEXTURE_2D,le,Ce,Xe,Be,Ee);w.generateMipmaps=!1}else nt?(Mt&&t.texStorage2D(i.TEXTURE_2D,Ke,Ce,re.width,re.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,Xe,Be,re)):t.texImage2D(i.TEXTURE_2D,0,Ce,Xe,Be,re);E(w,$e)&&M(ne),pe.__version=oe.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function ue(R,w,Z){if(w.image.length!==6)return;let ne=X(R,w),ie=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+Z);let oe=n.get(ie);if(ie.version!==oe.__version||ne===!0){t.activeTexture(i.TEXTURE0+Z);let pe=it.getPrimaries(it.workingColorSpace),ce=w.colorSpace===Rn?null:it.getPrimaries(w.colorSpace),_e=w.colorSpace===Rn||pe===ce?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e);let Te=w.isCompressedTexture||w.image[0].isCompressedTexture,Ie=w.image[0]&&w.image[0].isDataTexture,re=[];for(let le=0;le<6;le++)!Te&&!Ie?re[le]=v(w.image[le],!1,!0,s.maxCubemapSize):re[le]=Ie?w.image[le].image:w.image[le],re[le]=ye(w,re[le]);let $e=re[0],Xe=g($e)||a,Be=r.convert(w.format,w.colorSpace),Ce=r.convert(w.type),Ee=_(w.internalFormat,Be,Ce,w.colorSpace),ze=a&&w.isVideoTexture!==!0,nt=oe.__version===void 0||ne===!0,Mt=y(w,$e,Xe);z(i.TEXTURE_CUBE_MAP,w,Xe);let Ke;if(Te){ze&&nt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Mt,Ee,$e.width,$e.height);for(let le=0;le<6;le++){Ke=re[le].mipmaps;for(let H=0;H<Ke.length;H++){let me=Ke[H];w.format!==An?Be!==null?ze?t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,H,0,0,me.width,me.height,Be,me.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,H,Ee,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ze?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,H,0,0,me.width,me.height,Be,Ce,me.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,H,Ee,me.width,me.height,0,Be,Ce,me.data)}}}else{Ke=w.mipmaps,ze&&nt&&(Ke.length>0&&Mt++,t.texStorage2D(i.TEXTURE_CUBE_MAP,Mt,Ee,re[0].width,re[0].height));for(let le=0;le<6;le++)if(Ie){ze?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,re[le].width,re[le].height,Be,Ce,re[le].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,Ee,re[le].width,re[le].height,0,Be,Ce,re[le].data);for(let H=0;H<Ke.length;H++){let ge=Ke[H].image[le].image;ze?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,H+1,0,0,ge.width,ge.height,Be,Ce,ge.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,H+1,Ee,ge.width,ge.height,0,Be,Ce,ge.data)}}else{ze?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,Be,Ce,re[le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,Ee,Be,Ce,re[le]);for(let H=0;H<Ke.length;H++){let me=Ke[H];ze?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,H+1,0,0,Be,Ce,me.image[le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,H+1,Ee,Be,Ce,me.image[le])}}}E(w,Xe)&&M(i.TEXTURE_CUBE_MAP),oe.__version=ie.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function fe(R,w,Z,ne,ie,oe){let pe=r.convert(Z.format,Z.colorSpace),ce=r.convert(Z.type),_e=_(Z.internalFormat,pe,ce,Z.colorSpace);if(!n.get(w).__hasExternalTextures){let Ie=Math.max(1,w.width>>oe),re=Math.max(1,w.height>>oe);ie===i.TEXTURE_3D||ie===i.TEXTURE_2D_ARRAY?t.texImage3D(ie,oe,_e,Ie,re,w.depth,0,pe,ce,null):t.texImage2D(ie,oe,_e,Ie,re,0,pe,ce,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),ae(w)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ne,ie,n.get(Z).__webglTexture,0,Se(w)):(ie===i.TEXTURE_2D||ie>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ne,ie,n.get(Z).__webglTexture,oe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function be(R,w,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,R),w.depthBuffer&&!w.stencilBuffer){let ne=a===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(Z||ae(w)){let ie=w.depthTexture;ie&&ie.isDepthTexture&&(ie.type===hi?ne=i.DEPTH_COMPONENT32F:ie.type===Ri&&(ne=i.DEPTH_COMPONENT24));let oe=Se(w);ae(w)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,oe,ne,w.width,w.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,oe,ne,w.width,w.height)}else i.renderbufferStorage(i.RENDERBUFFER,ne,w.width,w.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,R)}else if(w.depthBuffer&&w.stencilBuffer){let ne=Se(w);Z&&ae(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ne,i.DEPTH24_STENCIL8,w.width,w.height):ae(w)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ne,i.DEPTH24_STENCIL8,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,R)}else{let ne=w.isWebGLMultipleRenderTargets===!0?w.texture:[w.texture];for(let ie=0;ie<ne.length;ie++){let oe=ne[ie],pe=r.convert(oe.format,oe.colorSpace),ce=r.convert(oe.type),_e=_(oe.internalFormat,pe,ce,oe.colorSpace),Te=Se(w);Z&&ae(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Te,_e,w.width,w.height):ae(w)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Te,_e,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,_e,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function j(R,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(w.depthTexture).__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),U(w.depthTexture,0);let ne=n.get(w.depthTexture).__webglTexture,ie=Se(w);if(w.depthTexture.format===ns)ae(w)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ne,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ne,0);else if(w.depthTexture.format===Zs)ae(w)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ne,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ne,0);else throw new Error("Unknown depthTexture format")}function te(R){let w=n.get(R),Z=R.isWebGLCubeRenderTarget===!0;if(R.depthTexture&&!w.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");j(w.__webglFramebuffer,R)}else if(Z){w.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[ne]),w.__webglDepthbuffer[ne]=i.createRenderbuffer(),be(w.__webglDepthbuffer[ne],R,!1)}else t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer=i.createRenderbuffer(),be(w.__webglDepthbuffer,R,!1);t.bindFramebuffer(i.FRAMEBUFFER,null)}function ee(R,w,Z){let ne=n.get(R);w!==void 0&&fe(ne.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&te(R)}function B(R){let w=R.texture,Z=n.get(R),ne=n.get(w);R.addEventListener("dispose",D),R.isWebGLMultipleRenderTargets!==!0&&(ne.__webglTexture===void 0&&(ne.__webglTexture=i.createTexture()),ne.__version=w.version,o.memory.textures++);let ie=R.isWebGLCubeRenderTarget===!0,oe=R.isWebGLMultipleRenderTargets===!0,pe=g(R)||a;if(ie){Z.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(a&&w.mipmaps&&w.mipmaps.length>0){Z.__webglFramebuffer[ce]=[];for(let _e=0;_e<w.mipmaps.length;_e++)Z.__webglFramebuffer[ce][_e]=i.createFramebuffer()}else Z.__webglFramebuffer[ce]=i.createFramebuffer()}else{if(a&&w.mipmaps&&w.mipmaps.length>0){Z.__webglFramebuffer=[];for(let ce=0;ce<w.mipmaps.length;ce++)Z.__webglFramebuffer[ce]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(oe)if(s.drawBuffers){let ce=R.texture;for(let _e=0,Te=ce.length;_e<Te;_e++){let Ie=n.get(ce[_e]);Ie.__webglTexture===void 0&&(Ie.__webglTexture=i.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&R.samples>0&&ae(R)===!1){let ce=oe?w:[w];Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let _e=0;_e<ce.length;_e++){let Te=ce[_e];Z.__webglColorRenderbuffer[_e]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[_e]);let Ie=r.convert(Te.format,Te.colorSpace),re=r.convert(Te.type),$e=_(Te.internalFormat,Ie,re,Te.colorSpace,R.isXRRenderTarget===!0),Xe=Se(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Xe,$e,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.RENDERBUFFER,Z.__webglColorRenderbuffer[_e])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),be(Z.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ie){t.bindTexture(i.TEXTURE_CUBE_MAP,ne.__webglTexture),z(i.TEXTURE_CUBE_MAP,w,pe);for(let ce=0;ce<6;ce++)if(a&&w.mipmaps&&w.mipmaps.length>0)for(let _e=0;_e<w.mipmaps.length;_e++)fe(Z.__webglFramebuffer[ce][_e],R,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,_e);else fe(Z.__webglFramebuffer[ce],R,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);E(w,pe)&&M(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(oe){let ce=R.texture;for(let _e=0,Te=ce.length;_e<Te;_e++){let Ie=ce[_e],re=n.get(Ie);t.bindTexture(i.TEXTURE_2D,re.__webglTexture),z(i.TEXTURE_2D,Ie,pe),fe(Z.__webglFramebuffer,R,Ie,i.COLOR_ATTACHMENT0+_e,i.TEXTURE_2D,0),E(Ie,pe)&&M(i.TEXTURE_2D)}t.unbindTexture()}else{let ce=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(a?ce=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(ce,ne.__webglTexture),z(ce,w,pe),a&&w.mipmaps&&w.mipmaps.length>0)for(let _e=0;_e<w.mipmaps.length;_e++)fe(Z.__webglFramebuffer[_e],R,w,i.COLOR_ATTACHMENT0,ce,_e);else fe(Z.__webglFramebuffer,R,w,i.COLOR_ATTACHMENT0,ce,0);E(w,pe)&&M(ce),t.unbindTexture()}R.depthBuffer&&te(R)}function Me(R){let w=g(R)||a,Z=R.isWebGLMultipleRenderTargets===!0?R.texture:[R.texture];for(let ne=0,ie=Z.length;ne<ie;ne++){let oe=Z[ne];if(E(oe,w)){let pe=R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,ce=n.get(oe).__webglTexture;t.bindTexture(pe,ce),M(pe),t.unbindTexture()}}}function de(R){if(a&&R.samples>0&&ae(R)===!1){let w=R.isWebGLMultipleRenderTargets?R.texture:[R.texture],Z=R.width,ne=R.height,ie=i.COLOR_BUFFER_BIT,oe=[],pe=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=n.get(R),_e=R.isWebGLMultipleRenderTargets===!0;if(_e)for(let Te=0;Te<w.length;Te++)t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ce.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ce.__webglFramebuffer);for(let Te=0;Te<w.length;Te++){oe.push(i.COLOR_ATTACHMENT0+Te),R.depthBuffer&&oe.push(pe);let Ie=ce.__ignoreDepthValues!==void 0?ce.__ignoreDepthValues:!1;if(Ie===!1&&(R.depthBuffer&&(ie|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&(ie|=i.STENCIL_BUFFER_BIT)),_e&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ce.__webglColorRenderbuffer[Te]),Ie===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[pe]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[pe])),_e){let re=n.get(w[Te]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,re,0)}i.blitFramebuffer(0,0,Z,ne,0,0,Z,ne,ie,i.NEAREST),l&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,oe)}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),_e)for(let Te=0;Te<w.length;Te++){t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,ce.__webglColorRenderbuffer[Te]);let Ie=n.get(w[Te]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.TEXTURE_2D,Ie,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ce.__webglMultisampledFramebuffer)}}function Se(R){return Math.min(s.maxSamples,R.samples)}function ae(R){let w=n.get(R);return a&&R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function tt(R){let w=o.render.frame;h.get(R)!==w&&(h.set(R,w),R.update())}function ye(R,w){let Z=R.colorSpace,ne=R.format,ie=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||R.format===wc||Z!==Ft&&Z!==Rn&&(it.getTransfer(Z)===pt?a===!1?e.has("EXT_sRGB")===!0&&ne===An?(R.format=wc,R.minFilter=cn,R.generateMipmaps=!1):w=Ho.sRGBToLinear(w):(ne!==An||ie!==Ii)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),w}this.allocateTextureUnit=P,this.resetTextureUnits=G,this.setTexture2D=U,this.setTexture2DArray=O,this.setTexture3D=W,this.setTextureCube=V,this.rebindTextures=ee,this.setupRenderTarget=B,this.updateRenderTargetMipmap=Me,this.updateMultisampleRenderTarget=de,this.setupDepthRenderbuffer=te,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=ae}function i_(i,e,t){let n=t.isWebGL2;function s(r,o=Rn){let a,c=it.getTransfer(o);if(r===Ii)return i.UNSIGNED_BYTE;if(r===Ku)return i.UNSIGNED_SHORT_4_4_4_4;if(r===Ju)return i.UNSIGNED_SHORT_5_5_5_1;if(r===Dd)return i.BYTE;if(r===Ud)return i.SHORT;if(r===rl)return i.UNSIGNED_SHORT;if(r===Zu)return i.INT;if(r===Ri)return i.UNSIGNED_INT;if(r===hi)return i.FLOAT;if(r===Dr)return n?i.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===Nd)return i.ALPHA;if(r===An)return i.RGBA;if(r===Fd)return i.LUMINANCE;if(r===Od)return i.LUMINANCE_ALPHA;if(r===ns)return i.DEPTH_COMPONENT;if(r===Zs)return i.DEPTH_STENCIL;if(r===wc)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===Bd)return i.RED;if(r===$u)return i.RED_INTEGER;if(r===Hd)return i.RG;if(r===ju)return i.RG_INTEGER;if(r===Qu)return i.RGBA_INTEGER;if(r===ka||r===Va||r===Ga||r===Wa)if(c===pt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===ka)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Va)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Ga)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Wa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===ka)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Va)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Ga)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Wa)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===dh||r===ph||r===mh||r===gh)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===dh)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===ph)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===mh)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===gh)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===ef)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===xh||r===_h)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(r===xh)return c===pt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===_h)return c===pt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===yh||r===vh||r===Mh||r===bh||r===Sh||r===Eh||r===Th||r===wh||r===Ah||r===Rh||r===Ch||r===Ph||r===Lh||r===Ih)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(r===yh)return c===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===vh)return c===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Mh)return c===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===bh)return c===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Sh)return c===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Eh)return c===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Th)return c===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===wh)return c===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Ah)return c===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Rh)return c===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Ch)return c===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Ph)return c===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Lh)return c===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Ih)return c===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Xa||r===Dh||r===Uh)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(r===Xa)return c===pt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Dh)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Uh)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===zd||r===Nh||r===Fh||r===Oh)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(r===Xa)return a.COMPRESSED_RED_RGTC1_EXT;if(r===Nh)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Fh)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Oh)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===ts?n?i.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}var zc=class extends Lt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},ln=class extends mt{constructor(){super(),this.isGroup=!0,this.type="Group"}},s_={type:"move"},Lr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ln,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ln,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ln,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let v of e.hand.values()){let g=t.getJointPose(v,n),d=this._getHandJoint(l,v);g!==null&&(d.matrix.fromArray(g.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=g.radius),d.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),m=.02,x=.005;l.inputState.pinching&&f>m+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=m-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(s_)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ln;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},kc=class extends fi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,m=null,x=null,v=t.getContextAttributes(),g=null,d=null,E=[],M=[],_=new Ne,y=null,p=new Lt;p.layers.enable(1),p.viewport=new at;let b=new Lt;b.layers.enable(2),b.viewport=new at;let D=[p,b],S=new zc;S.layers.enable(1),S.layers.enable(2);let T=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let X=E[z];return X===void 0&&(X=new Lr,E[z]=X),X.getTargetRaySpace()},this.getControllerGrip=function(z){let X=E[z];return X===void 0&&(X=new Lr,E[z]=X),X.getGripSpace()},this.getHand=function(z){let X=E[z];return X===void 0&&(X=new Lr,E[z]=X),X.getHandSpace()};function N(z){let X=M.indexOf(z.inputSource);if(X===-1)return;let se=E[X];se!==void 0&&(se.update(z.inputSource,z.frame,l||o),se.dispatchEvent({type:z.type,data:z.inputSource}))}function G(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",P);for(let z=0;z<E.length;z++){let X=M[z];X!==null&&(M[z]=null,E[z].disconnect(X))}T=null,A=null,e.setRenderTarget(g),m=null,f=null,u=null,s=null,d=null,q.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(_.width,_.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){a=z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(z){l=z},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return u},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(g=e.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",G),s.addEventListener("inputsourceschange",P),v.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(_),s.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let X={antialias:s.renderState.layers===void 0?v.antialias:!0,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,X),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),d=new di(m.framebufferWidth,m.framebufferHeight,{format:An,type:Ii,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil})}else{let X=null,se=null,ue=null;v.depth&&(ue=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,X=v.stencil?Zs:ns,se=v.stencil?ts:Ri);let fe={colorFormat:t.RGBA8,depthFormat:ue,scaleFactor:r};u=new XRWebGLBinding(s,t),f=u.createProjectionLayer(fe),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),d=new di(f.textureWidth,f.textureHeight,{format:An,type:Ii,depthTexture:new Zo(f.textureWidth,f.textureHeight,se,void 0,void 0,void 0,void 0,void 0,void 0,X),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0});let be=e.properties.get(d);be.__ignoreDepthValues=f.ignoreDepthValues}d.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),q.setContext(s),q.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function P(z){for(let X=0;X<z.removed.length;X++){let se=z.removed[X],ue=M.indexOf(se);ue>=0&&(M[ue]=null,E[ue].disconnect(se))}for(let X=0;X<z.added.length;X++){let se=z.added[X],ue=M.indexOf(se);if(ue===-1){for(let be=0;be<E.length;be++)if(be>=M.length){M.push(se),ue=be;break}else if(M[be]===null){M[be]=se,ue=be;break}if(ue===-1)break}let fe=E[ue];fe&&fe.connect(se)}}let I=new L,U=new L;function O(z,X,se){I.setFromMatrixPosition(X.matrixWorld),U.setFromMatrixPosition(se.matrixWorld);let ue=I.distanceTo(U),fe=X.projectionMatrix.elements,be=se.projectionMatrix.elements,j=fe[14]/(fe[10]-1),te=fe[14]/(fe[10]+1),ee=(fe[9]+1)/fe[5],B=(fe[9]-1)/fe[5],Me=(fe[8]-1)/fe[0],de=(be[8]+1)/be[0],Se=j*Me,ae=j*de,tt=ue/(-Me+de),ye=tt*-Me;X.matrixWorld.decompose(z.position,z.quaternion,z.scale),z.translateX(ye),z.translateZ(tt),z.matrixWorld.compose(z.position,z.quaternion,z.scale),z.matrixWorldInverse.copy(z.matrixWorld).invert();let R=j+tt,w=te+tt,Z=Se-ye,ne=ae+(ue-ye),ie=ee*te/w*R,oe=B*te/w*R;z.projectionMatrix.makePerspective(Z,ne,ie,oe,R,w),z.projectionMatrixInverse.copy(z.projectionMatrix).invert()}function W(z,X){X===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(X.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;S.near=b.near=p.near=z.near,S.far=b.far=p.far=z.far,(T!==S.near||A!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),T=S.near,A=S.far);let X=z.parent,se=S.cameras;W(S,X);for(let ue=0;ue<se.length;ue++)W(se[ue],X);se.length===2?O(S,p,b):S.projectionMatrix.copy(p.projectionMatrix),V(z,S,X)};function V(z,X,se){se===null?z.matrix.copy(X.matrixWorld):(z.matrix.copy(se.matrixWorld),z.matrix.invert(),z.matrix.multiply(X.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(X.projectionMatrix),z.projectionMatrixInverse.copy(X.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=Js*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(f===null&&m===null))return c},this.setFoveation=function(z){c=z,f!==null&&(f.fixedFoveation=z),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=z)};let K=null;function k(z,X){if(h=X.getViewerPose(l||o),x=X,h!==null){let se=h.views;m!==null&&(e.setRenderTargetFramebuffer(d,m.framebuffer),e.setRenderTarget(d));let ue=!1;se.length!==S.cameras.length&&(S.cameras.length=0,ue=!0);for(let fe=0;fe<se.length;fe++){let be=se[fe],j=null;if(m!==null)j=m.getViewport(be);else{let ee=u.getViewSubImage(f,be);j=ee.viewport,fe===0&&(e.setRenderTargetTextures(d,ee.colorTexture,f.ignoreDepthValues?void 0:ee.depthStencilTexture),e.setRenderTarget(d))}let te=D[fe];te===void 0&&(te=new Lt,te.layers.enable(fe),te.viewport=new at,D[fe]=te),te.matrix.fromArray(be.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray(be.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set(j.x,j.y,j.width,j.height),fe===0&&(S.matrix.copy(te.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),ue===!0&&S.cameras.push(te)}}for(let se=0;se<E.length;se++){let ue=M[se],fe=E[se];ue!==null&&fe!==void 0&&fe.update(ue,X,l||o)}K&&K(z,X),X.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:X}),x=null}let q=new hf;q.setAnimationLoop(k),this.setAnimationLoop=function(z){K=z},this.dispose=function(){}}};function r_(i,e){function t(g,d){g.matrixAutoUpdate===!0&&g.updateMatrix(),d.value.copy(g.matrix)}function n(g,d){d.color.getRGB(g.fogColor.value,lf(i)),d.isFog?(g.fogNear.value=d.near,g.fogFar.value=d.far):d.isFogExp2&&(g.fogDensity.value=d.density)}function s(g,d,E,M,_){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(g,d):d.isMeshToonMaterial?(r(g,d),u(g,d)):d.isMeshPhongMaterial?(r(g,d),h(g,d)):d.isMeshStandardMaterial?(r(g,d),f(g,d),d.isMeshPhysicalMaterial&&m(g,d,_)):d.isMeshMatcapMaterial?(r(g,d),x(g,d)):d.isMeshDepthMaterial?r(g,d):d.isMeshDistanceMaterial?(r(g,d),v(g,d)):d.isMeshNormalMaterial?r(g,d):d.isLineBasicMaterial?(o(g,d),d.isLineDashedMaterial&&a(g,d)):d.isPointsMaterial?c(g,d,E,M):d.isSpriteMaterial?l(g,d):d.isShadowMaterial?(g.color.value.copy(d.color),g.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(g,d){g.opacity.value=d.opacity,d.color&&g.diffuse.value.copy(d.color),d.emissive&&g.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(g.map.value=d.map,t(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,t(d.alphaMap,g.alphaMapTransform)),d.bumpMap&&(g.bumpMap.value=d.bumpMap,t(d.bumpMap,g.bumpMapTransform),g.bumpScale.value=d.bumpScale,d.side===jt&&(g.bumpScale.value*=-1)),d.normalMap&&(g.normalMap.value=d.normalMap,t(d.normalMap,g.normalMapTransform),g.normalScale.value.copy(d.normalScale),d.side===jt&&g.normalScale.value.negate()),d.displacementMap&&(g.displacementMap.value=d.displacementMap,t(d.displacementMap,g.displacementMapTransform),g.displacementScale.value=d.displacementScale,g.displacementBias.value=d.displacementBias),d.emissiveMap&&(g.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,g.emissiveMapTransform)),d.specularMap&&(g.specularMap.value=d.specularMap,t(d.specularMap,g.specularMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest);let E=e.get(d).envMap;if(E&&(g.envMap.value=E,g.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=d.reflectivity,g.ior.value=d.ior,g.refractionRatio.value=d.refractionRatio),d.lightMap){g.lightMap.value=d.lightMap;let M=i._useLegacyLights===!0?Math.PI:1;g.lightMapIntensity.value=d.lightMapIntensity*M,t(d.lightMap,g.lightMapTransform)}d.aoMap&&(g.aoMap.value=d.aoMap,g.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,g.aoMapTransform))}function o(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,d.map&&(g.map.value=d.map,t(d.map,g.mapTransform))}function a(g,d){g.dashSize.value=d.dashSize,g.totalSize.value=d.dashSize+d.gapSize,g.scale.value=d.scale}function c(g,d,E,M){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.size.value=d.size*E,g.scale.value=M*.5,d.map&&(g.map.value=d.map,t(d.map,g.uvTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,t(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function l(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.rotation.value=d.rotation,d.map&&(g.map.value=d.map,t(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,t(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function h(g,d){g.specular.value.copy(d.specular),g.shininess.value=Math.max(d.shininess,1e-4)}function u(g,d){d.gradientMap&&(g.gradientMap.value=d.gradientMap)}function f(g,d){g.metalness.value=d.metalness,d.metalnessMap&&(g.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,g.metalnessMapTransform)),g.roughness.value=d.roughness,d.roughnessMap&&(g.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,g.roughnessMapTransform)),e.get(d).envMap&&(g.envMapIntensity.value=d.envMapIntensity)}function m(g,d,E){g.ior.value=d.ior,d.sheen>0&&(g.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),g.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(g.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,g.sheenColorMapTransform)),d.sheenRoughnessMap&&(g.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,g.sheenRoughnessMapTransform))),d.clearcoat>0&&(g.clearcoat.value=d.clearcoat,g.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(g.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,g.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(g.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===jt&&g.clearcoatNormalScale.value.negate())),d.iridescence>0&&(g.iridescence.value=d.iridescence,g.iridescenceIOR.value=d.iridescenceIOR,g.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(g.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,g.iridescenceMapTransform)),d.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),d.transmission>0&&(g.transmission.value=d.transmission,g.transmissionSamplerMap.value=E.texture,g.transmissionSamplerSize.value.set(E.width,E.height),d.transmissionMap&&(g.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,g.transmissionMapTransform)),g.thickness.value=d.thickness,d.thicknessMap&&(g.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=d.attenuationDistance,g.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(g.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(g.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=d.specularIntensity,g.specularColor.value.copy(d.specularColor),d.specularColorMap&&(g.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,g.specularColorMapTransform)),d.specularIntensityMap&&(g.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,d){d.matcap&&(g.matcap.value=d.matcap)}function v(g,d){let E=e.get(d).light;g.referencePosition.value.setFromMatrixPosition(E.matrixWorld),g.nearDistance.value=E.shadow.camera.near,g.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function o_(i,e,t,n){let s={},r={},o=[],a=t.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(E,M){let _=M.program;n.uniformBlockBinding(E,_)}function l(E,M){let _=s[E.id];_===void 0&&(x(E),_=h(E),s[E.id]=_,E.addEventListener("dispose",g));let y=M.program;n.updateUBOMapping(E,y);let p=e.render.frame;r[E.id]!==p&&(f(E),r[E.id]=p)}function h(E){let M=u();E.__bindingPointIndex=M;let _=i.createBuffer(),y=E.__size,p=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,y,p),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,_),_}function u(){for(let E=0;E<a;E++)if(o.indexOf(E)===-1)return o.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(E){let M=s[E.id],_=E.uniforms,y=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let p=0,b=_.length;p<b;p++){let D=Array.isArray(_[p])?_[p]:[_[p]];for(let S=0,T=D.length;S<T;S++){let A=D[S];if(m(A,p,S,y)===!0){let N=A.__offset,G=Array.isArray(A.value)?A.value:[A.value],P=0;for(let I=0;I<G.length;I++){let U=G[I],O=v(U);typeof U=="number"||typeof U=="boolean"?(A.__data[0]=U,i.bufferSubData(i.UNIFORM_BUFFER,N+P,A.__data)):U.isMatrix3?(A.__data[0]=U.elements[0],A.__data[1]=U.elements[1],A.__data[2]=U.elements[2],A.__data[3]=0,A.__data[4]=U.elements[3],A.__data[5]=U.elements[4],A.__data[6]=U.elements[5],A.__data[7]=0,A.__data[8]=U.elements[6],A.__data[9]=U.elements[7],A.__data[10]=U.elements[8],A.__data[11]=0):(U.toArray(A.__data,P),P+=O.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,A.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(E,M,_,y){let p=E.value,b=M+"_"+_;if(y[b]===void 0)return typeof p=="number"||typeof p=="boolean"?y[b]=p:y[b]=p.clone(),!0;{let D=y[b];if(typeof p=="number"||typeof p=="boolean"){if(D!==p)return y[b]=p,!0}else if(D.equals(p)===!1)return D.copy(p),!0}return!1}function x(E){let M=E.uniforms,_=0,y=16;for(let b=0,D=M.length;b<D;b++){let S=Array.isArray(M[b])?M[b]:[M[b]];for(let T=0,A=S.length;T<A;T++){let N=S[T],G=Array.isArray(N.value)?N.value:[N.value];for(let P=0,I=G.length;P<I;P++){let U=G[P],O=v(U),W=_%y;W!==0&&y-W<O.boundary&&(_+=y-W),N.__data=new Float32Array(O.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=_,_+=O.storage}}}let p=_%y;return p>0&&(_+=y-p),E.__size=_,E.__cache={},this}function v(E){let M={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(M.boundary=4,M.storage=4):E.isVector2?(M.boundary=8,M.storage=8):E.isVector3||E.isColor?(M.boundary=16,M.storage=12):E.isVector4?(M.boundary=16,M.storage=16):E.isMatrix3?(M.boundary=48,M.storage=48):E.isMatrix4?(M.boundary=64,M.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),M}function g(E){let M=E.target;M.removeEventListener("dispose",g);let _=o.indexOf(M.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function d(){for(let E in s)i.deleteBuffer(s[E]);o=[],s={},r={}}return{bind:c,update:l,dispose:d}}var Fr=class{constructor(e={}){let{canvas:t=mp(),context:n=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=e;this.isWebGLRenderer=!0;let f;n!==null?f=n.getContextAttributes().alpha:f=o;let m=new Uint32Array(4),x=new Int32Array(4),v=null,g=null,d=[],E=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ye,this._useLegacyLights=!1,this.toneMapping=Li,this.toneMappingExposure=1;let M=this,_=!1,y=0,p=0,b=null,D=-1,S=null,T=new at,A=new at,N=null,G=new we(0),P=0,I=t.width,U=t.height,O=1,W=null,V=null,K=new at(0,0,I,U),k=new at(0,0,I,U),q=!1,z=new Nr,X=!1,se=!1,ue=null,fe=new Fe,be=new Ne,j=new L,te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function ee(){return b===null?O:1}let B=n;function Me(C,Y){for(let $=0;$<C.length;$++){let Q=C[$],J=t.getContext(Q,Y);if(J!==null)return J}return null}try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r160"),t.addEventListener("webglcontextlost",le,!1),t.addEventListener("webglcontextrestored",H,!1),t.addEventListener("webglcontextcreationerror",me,!1),B===null){let Y=["webgl2","webgl","experimental-webgl"];if(M.isWebGL1Renderer===!0&&Y.shift(),B=Me(Y,C),B===null)throw Me(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&B instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),B.getShaderPrecisionFormat===void 0&&(B.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let de,Se,ae,tt,ye,R,w,Z,ne,ie,oe,pe,ce,_e,Te,Ie,re,$e,Xe,Be,Ce,Ee,ze,nt;function Mt(){de=new T0(B),Se=new y0(B,de,e),de.init(Se),Ee=new i_(B,de,Se),ae=new t_(B,de,Se),tt=new R0(B),ye=new Gx,R=new n_(B,de,ae,ye,Se,Ee,tt),w=new M0(M),Z=new E0(M),ne=new Fp(B,Se),ze=new x0(B,de,ne,Se),ie=new w0(B,ne,tt,ze),oe=new I0(B,ie,ne,tt),Xe=new L0(B,Se,R),Ie=new v0(ye),pe=new Vx(M,w,Z,de,Se,ze,Ie),ce=new r_(M,ye),_e=new Xx,Te=new $x(de,Se),$e=new g0(M,w,Z,ae,oe,f,c),re=new e_(M,oe,Se),nt=new o_(B,tt,Se,ae),Be=new _0(B,de,tt,Se),Ce=new A0(B,de,tt,Se),tt.programs=pe.programs,M.capabilities=Se,M.extensions=de,M.properties=ye,M.renderLists=_e,M.shadowMap=re,M.state=ae,M.info=tt}Mt();let Ke=new kc(M,B);this.xr=Ke,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let C=de.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=de.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(C){C!==void 0&&(O=C,this.setSize(I,U,!1))},this.getSize=function(C){return C.set(I,U)},this.setSize=function(C,Y,$=!0){if(Ke.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}I=C,U=Y,t.width=Math.floor(C*O),t.height=Math.floor(Y*O),$===!0&&(t.style.width=C+"px",t.style.height=Y+"px"),this.setViewport(0,0,C,Y)},this.getDrawingBufferSize=function(C){return C.set(I*O,U*O).floor()},this.setDrawingBufferSize=function(C,Y,$){I=C,U=Y,O=$,t.width=Math.floor(C*$),t.height=Math.floor(Y*$),this.setViewport(0,0,C,Y)},this.getCurrentViewport=function(C){return C.copy(T)},this.getViewport=function(C){return C.copy(K)},this.setViewport=function(C,Y,$,Q){C.isVector4?K.set(C.x,C.y,C.z,C.w):K.set(C,Y,$,Q),ae.viewport(T.copy(K).multiplyScalar(O).floor())},this.getScissor=function(C){return C.copy(k)},this.setScissor=function(C,Y,$,Q){C.isVector4?k.set(C.x,C.y,C.z,C.w):k.set(C,Y,$,Q),ae.scissor(A.copy(k).multiplyScalar(O).floor())},this.getScissorTest=function(){return q},this.setScissorTest=function(C){ae.setScissorTest(q=C)},this.setOpaqueSort=function(C){W=C},this.setTransparentSort=function(C){V=C},this.getClearColor=function(C){return C.copy($e.getClearColor())},this.setClearColor=function(){$e.setClearColor.apply($e,arguments)},this.getClearAlpha=function(){return $e.getClearAlpha()},this.setClearAlpha=function(){$e.setClearAlpha.apply($e,arguments)},this.clear=function(C=!0,Y=!0,$=!0){let Q=0;if(C){let J=!1;if(b!==null){let ve=b.texture.format;J=ve===Qu||ve===ju||ve===$u}if(J){let ve=b.texture.type,Ae=ve===Ii||ve===Ri||ve===rl||ve===ts||ve===Ku||ve===Ju,Ue=$e.getClearColor(),He=$e.getClearAlpha(),qe=Ue.r,Ve=Ue.g,Ge=Ue.b;Ae?(m[0]=qe,m[1]=Ve,m[2]=Ge,m[3]=He,B.clearBufferuiv(B.COLOR,0,m)):(x[0]=qe,x[1]=Ve,x[2]=Ge,x[3]=He,B.clearBufferiv(B.COLOR,0,x))}else Q|=B.COLOR_BUFFER_BIT}Y&&(Q|=B.DEPTH_BUFFER_BIT),$&&(Q|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",le,!1),t.removeEventListener("webglcontextrestored",H,!1),t.removeEventListener("webglcontextcreationerror",me,!1),_e.dispose(),Te.dispose(),ye.dispose(),w.dispose(),Z.dispose(),oe.dispose(),ze.dispose(),nt.dispose(),pe.dispose(),Ke.dispose(),Ke.removeEventListener("sessionstart",sn),Ke.removeEventListener("sessionend",dt),ue&&(ue.dispose(),ue=null),rn.stop()};function le(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),_=!0}function H(){console.log("THREE.WebGLRenderer: Context Restored."),_=!1;let C=tt.autoReset,Y=re.enabled,$=re.autoUpdate,Q=re.needsUpdate,J=re.type;Mt(),tt.autoReset=C,re.enabled=Y,re.autoUpdate=$,re.needsUpdate=Q,re.type=J}function me(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function ge(C){let Y=C.target;Y.removeEventListener("dispose",ge),Oe(Y)}function Oe(C){De(C),ye.remove(C)}function De(C){let Y=ye.get(C).programs;Y!==void 0&&(Y.forEach(function($){pe.releaseProgram($)}),C.isShaderMaterial&&pe.releaseShaderCache(C))}this.renderBufferDirect=function(C,Y,$,Q,J,ve){Y===null&&(Y=te);let Ae=J.isMesh&&J.matrixWorld.determinant()<0,Ue=Jf(C,Y,$,Q,J);ae.setMaterial(Q,Ae);let He=$.index,qe=1;if(Q.wireframe===!0){if(He=ie.getWireframeAttribute($),He===void 0)return;qe=2}let Ve=$.drawRange,Ge=$.attributes.position,At=Ve.start*qe,yn=(Ve.start+Ve.count)*qe;ve!==null&&(At=Math.max(At,ve.start*qe),yn=Math.min(yn,(ve.start+ve.count)*qe)),He!==null?(At=Math.max(At,0),yn=Math.min(yn,He.count)):Ge!=null&&(At=Math.max(At,0),yn=Math.min(yn,Ge.count));let Wt=yn-At;if(Wt<0||Wt===1/0)return;ze.setup(J,Q,Ue,$,He);let ti,_t=Be;if(He!==null&&(ti=ne.get(He),_t=Ce,_t.setIndex(ti)),J.isMesh)Q.wireframe===!0?(ae.setLineWidth(Q.wireframeLinewidth*ee()),_t.setMode(B.LINES)):_t.setMode(B.TRIANGLES);else if(J.isLine){let Je=Q.linewidth;Je===void 0&&(Je=1),ae.setLineWidth(Je*ee()),J.isLineSegments?_t.setMode(B.LINES):J.isLineLoop?_t.setMode(B.LINE_LOOP):_t.setMode(B.LINE_STRIP)}else J.isPoints?_t.setMode(B.POINTS):J.isSprite&&_t.setMode(B.TRIANGLES);if(J.isBatchedMesh)_t.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else if(J.isInstancedMesh)_t.renderInstances(At,Wt,J.count);else if($.isInstancedBufferGeometry){let Je=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Oa=Math.min($.instanceCount,Je);_t.renderInstances(At,Wt,Oa)}else _t.render(At,Wt)};function ut(C,Y,$){C.transparent===!0&&C.side===qt&&C.forceSinglePass===!1?(C.side=jt,C.needsUpdate=!0,jr(C,Y,$),C.side=Xn,C.needsUpdate=!0,jr(C,Y,$),C.side=qt):jr(C,Y,$)}this.compile=function(C,Y,$=null){$===null&&($=C),g=Te.get($),g.init(),E.push(g),$.traverseVisible(function(J){J.isLight&&J.layers.test(Y.layers)&&(g.pushLight(J),J.castShadow&&g.pushShadow(J))}),C!==$&&C.traverseVisible(function(J){J.isLight&&J.layers.test(Y.layers)&&(g.pushLight(J),J.castShadow&&g.pushShadow(J))}),g.setupLights(M._useLegacyLights);let Q=new Set;return C.traverse(function(J){let ve=J.material;if(ve)if(Array.isArray(ve))for(let Ae=0;Ae<ve.length;Ae++){let Ue=ve[Ae];ut(Ue,$,J),Q.add(Ue)}else ut(ve,$,J),Q.add(ve)}),E.pop(),g=null,Q},this.compileAsync=function(C,Y,$=null){let Q=this.compile(C,Y,$);return new Promise(J=>{function ve(){if(Q.forEach(function(Ae){ye.get(Ae).currentProgram.isReady()&&Q.delete(Ae)}),Q.size===0){J(C);return}setTimeout(ve,10)}de.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let ft=null;function Gt(C){ft&&ft(C)}function sn(){rn.stop()}function dt(){rn.start()}let rn=new hf;rn.setAnimationLoop(Gt),typeof self<"u"&&rn.setContext(self),this.setAnimationLoop=function(C){ft=C,Ke.setAnimationLoop(C),C===null?rn.stop():rn.start()},Ke.addEventListener("sessionstart",sn),Ke.addEventListener("sessionend",dt),this.render=function(C,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(_===!0)return;C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),Ke.enabled===!0&&Ke.isPresenting===!0&&(Ke.cameraAutoUpdate===!0&&Ke.updateCamera(Y),Y=Ke.getCamera()),C.isScene===!0&&C.onBeforeRender(M,C,Y,b),g=Te.get(C,E.length),g.init(),E.push(g),fe.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),z.setFromProjectionMatrix(fe),se=this.localClippingEnabled,X=Ie.init(this.clippingPlanes,se),v=_e.get(C,d.length),v.init(),d.push(v),Vn(C,Y,0,M.sortObjects),v.finish(),M.sortObjects===!0&&v.sort(W,V),this.info.render.frame++,X===!0&&Ie.beginShadows();let $=g.state.shadowsArray;if(re.render($,C,Y),X===!0&&Ie.endShadows(),this.info.autoReset===!0&&this.info.reset(),$e.render(v,C),g.setupLights(M._useLegacyLights),Y.isArrayCamera){let Q=Y.cameras;for(let J=0,ve=Q.length;J<ve;J++){let Ae=Q[J];th(v,C,Ae,Ae.viewport)}}else th(v,C,Y);b!==null&&(R.updateMultisampleRenderTarget(b),R.updateRenderTargetMipmap(b)),C.isScene===!0&&C.onAfterRender(M,C,Y),ze.resetDefaultState(),D=-1,S=null,E.pop(),E.length>0?g=E[E.length-1]:g=null,d.pop(),d.length>0?v=d[d.length-1]:v=null};function Vn(C,Y,$,Q){if(C.visible===!1)return;if(C.layers.test(Y.layers)){if(C.isGroup)$=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(Y);else if(C.isLight)g.pushLight(C),C.castShadow&&g.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||z.intersectsSprite(C)){Q&&j.setFromMatrixPosition(C.matrixWorld).applyMatrix4(fe);let Ae=oe.update(C),Ue=C.material;Ue.visible&&v.push(C,Ae,Ue,$,j.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||z.intersectsObject(C))){let Ae=oe.update(C),Ue=C.material;if(Q&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),j.copy(C.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),j.copy(Ae.boundingSphere.center)),j.applyMatrix4(C.matrixWorld).applyMatrix4(fe)),Array.isArray(Ue)){let He=Ae.groups;for(let qe=0,Ve=He.length;qe<Ve;qe++){let Ge=He[qe],At=Ue[Ge.materialIndex];At&&At.visible&&v.push(C,Ae,At,$,j.z,Ge)}}else Ue.visible&&v.push(C,Ae,Ue,$,j.z,null)}}let ve=C.children;for(let Ae=0,Ue=ve.length;Ae<Ue;Ae++)Vn(ve[Ae],Y,$,Q)}function th(C,Y,$,Q){let J=C.opaque,ve=C.transmissive,Ae=C.transparent;g.setupLightsView($),X===!0&&Ie.setGlobalState(M.clippingPlanes,$),ve.length>0&&Kf(J,ve,Y,$),Q&&ae.viewport(T.copy(Q)),J.length>0&&$r(J,Y,$),ve.length>0&&$r(ve,Y,$),Ae.length>0&&$r(Ae,Y,$),ae.buffers.depth.setTest(!0),ae.buffers.depth.setMask(!0),ae.buffers.color.setMask(!0),ae.setPolygonOffset(!1)}function Kf(C,Y,$,Q){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;let ve=Se.isWebGL2;ue===null&&(ue=new di(1,1,{generateMipmaps:!0,type:de.has("EXT_color_buffer_half_float")?Dr:Ii,minFilter:Di,samples:ve?4:0})),M.getDrawingBufferSize(be),ve?ue.setSize(be.x,be.y):ue.setSize(Bo(be.x),Bo(be.y));let Ae=M.getRenderTarget();M.setRenderTarget(ue),M.getClearColor(G),P=M.getClearAlpha(),P<1&&M.setClearColor(16777215,.5),M.clear();let Ue=M.toneMapping;M.toneMapping=Li,$r(C,$,Q),R.updateMultisampleRenderTarget(ue),R.updateRenderTargetMipmap(ue);let He=!1;for(let qe=0,Ve=Y.length;qe<Ve;qe++){let Ge=Y[qe],At=Ge.object,yn=Ge.geometry,Wt=Ge.material,ti=Ge.group;if(Wt.side===qt&&At.layers.test(Q.layers)){let _t=Wt.side;Wt.side=jt,Wt.needsUpdate=!0,nh(At,$,Q,yn,Wt,ti),Wt.side=_t,Wt.needsUpdate=!0,He=!0}}He===!0&&(R.updateMultisampleRenderTarget(ue),R.updateRenderTargetMipmap(ue)),M.setRenderTarget(Ae),M.setClearColor(G,P),M.toneMapping=Ue}function $r(C,Y,$){let Q=Y.isScene===!0?Y.overrideMaterial:null;for(let J=0,ve=C.length;J<ve;J++){let Ae=C[J],Ue=Ae.object,He=Ae.geometry,qe=Q===null?Ae.material:Q,Ve=Ae.group;Ue.layers.test($.layers)&&nh(Ue,Y,$,He,qe,Ve)}}function nh(C,Y,$,Q,J,ve){C.onBeforeRender(M,Y,$,Q,J,ve),C.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),J.onBeforeRender(M,Y,$,Q,C,ve),J.transparent===!0&&J.side===qt&&J.forceSinglePass===!1?(J.side=jt,J.needsUpdate=!0,M.renderBufferDirect($,Y,Q,J,C,ve),J.side=Xn,J.needsUpdate=!0,M.renderBufferDirect($,Y,Q,J,C,ve),J.side=qt):M.renderBufferDirect($,Y,Q,J,C,ve),C.onAfterRender(M,Y,$,Q,J,ve)}function jr(C,Y,$){Y.isScene!==!0&&(Y=te);let Q=ye.get(C),J=g.state.lights,ve=g.state.shadowsArray,Ae=J.state.version,Ue=pe.getParameters(C,J.state,ve,Y,$),He=pe.getProgramCacheKey(Ue),qe=Q.programs;Q.environment=C.isMeshStandardMaterial?Y.environment:null,Q.fog=Y.fog,Q.envMap=(C.isMeshStandardMaterial?Z:w).get(C.envMap||Q.environment),qe===void 0&&(C.addEventListener("dispose",ge),qe=new Map,Q.programs=qe);let Ve=qe.get(He);if(Ve!==void 0){if(Q.currentProgram===Ve&&Q.lightsStateVersion===Ae)return sh(C,Ue),Ve}else Ue.uniforms=pe.getUniforms(C),C.onBuild($,Ue,M),C.onBeforeCompile(Ue,M),Ve=pe.acquireProgram(Ue,He),qe.set(He,Ve),Q.uniforms=Ue.uniforms;let Ge=Q.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ge.clippingPlanes=Ie.uniform),sh(C,Ue),Q.needsLights=jf(C),Q.lightsStateVersion=Ae,Q.needsLights&&(Ge.ambientLightColor.value=J.state.ambient,Ge.lightProbe.value=J.state.probe,Ge.directionalLights.value=J.state.directional,Ge.directionalLightShadows.value=J.state.directionalShadow,Ge.spotLights.value=J.state.spot,Ge.spotLightShadows.value=J.state.spotShadow,Ge.rectAreaLights.value=J.state.rectArea,Ge.ltc_1.value=J.state.rectAreaLTC1,Ge.ltc_2.value=J.state.rectAreaLTC2,Ge.pointLights.value=J.state.point,Ge.pointLightShadows.value=J.state.pointShadow,Ge.hemisphereLights.value=J.state.hemi,Ge.directionalShadowMap.value=J.state.directionalShadowMap,Ge.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Ge.spotShadowMap.value=J.state.spotShadowMap,Ge.spotLightMatrix.value=J.state.spotLightMatrix,Ge.spotLightMap.value=J.state.spotLightMap,Ge.pointShadowMap.value=J.state.pointShadowMap,Ge.pointShadowMatrix.value=J.state.pointShadowMatrix),Q.currentProgram=Ve,Q.uniformsList=null,Ve}function ih(C){if(C.uniformsList===null){let Y=C.currentProgram.getUniforms();C.uniformsList=Ws.seqWithValue(Y.seq,C.uniforms)}return C.uniformsList}function sh(C,Y){let $=ye.get(C);$.outputColorSpace=Y.outputColorSpace,$.batching=Y.batching,$.instancing=Y.instancing,$.instancingColor=Y.instancingColor,$.skinning=Y.skinning,$.morphTargets=Y.morphTargets,$.morphNormals=Y.morphNormals,$.morphColors=Y.morphColors,$.morphTargetsCount=Y.morphTargetsCount,$.numClippingPlanes=Y.numClippingPlanes,$.numIntersection=Y.numClipIntersection,$.vertexAlphas=Y.vertexAlphas,$.vertexTangents=Y.vertexTangents,$.toneMapping=Y.toneMapping}function Jf(C,Y,$,Q,J){Y.isScene!==!0&&(Y=te),R.resetTextureUnits();let ve=Y.fog,Ae=Q.isMeshStandardMaterial?Y.environment:null,Ue=b===null?M.outputColorSpace:b.isXRRenderTarget===!0?b.texture.colorSpace:Ft,He=(Q.isMeshStandardMaterial?Z:w).get(Q.envMap||Ae),qe=Q.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Ve=!!$.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Ge=!!$.morphAttributes.position,At=!!$.morphAttributes.normal,yn=!!$.morphAttributes.color,Wt=Li;Q.toneMapped&&(b===null||b.isXRRenderTarget===!0)&&(Wt=M.toneMapping);let ti=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,_t=ti!==void 0?ti.length:0,Je=ye.get(Q),Oa=g.state.lights;if(X===!0&&(se===!0||C!==S)){let Tn=C===S&&Q.id===D;Ie.setState(Q,C,Tn)}let bt=!1;Q.version===Je.__version?(Je.needsLights&&Je.lightsStateVersion!==Oa.state.version||Je.outputColorSpace!==Ue||J.isBatchedMesh&&Je.batching===!1||!J.isBatchedMesh&&Je.batching===!0||J.isInstancedMesh&&Je.instancing===!1||!J.isInstancedMesh&&Je.instancing===!0||J.isSkinnedMesh&&Je.skinning===!1||!J.isSkinnedMesh&&Je.skinning===!0||J.isInstancedMesh&&Je.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Je.instancingColor===!1&&J.instanceColor!==null||Je.envMap!==He||Q.fog===!0&&Je.fog!==ve||Je.numClippingPlanes!==void 0&&(Je.numClippingPlanes!==Ie.numPlanes||Je.numIntersection!==Ie.numIntersection)||Je.vertexAlphas!==qe||Je.vertexTangents!==Ve||Je.morphTargets!==Ge||Je.morphNormals!==At||Je.morphColors!==yn||Je.toneMapping!==Wt||Se.isWebGL2===!0&&Je.morphTargetsCount!==_t)&&(bt=!0):(bt=!0,Je.__version=Q.version);let Xi=Je.currentProgram;bt===!0&&(Xi=jr(Q,Y,J));let rh=!1,gr=!1,Ba=!1,Zt=Xi.getUniforms(),qi=Je.uniforms;if(ae.useProgram(Xi.program)&&(rh=!0,gr=!0,Ba=!0),Q.id!==D&&(D=Q.id,gr=!0),rh||S!==C){Zt.setValue(B,"projectionMatrix",C.projectionMatrix),Zt.setValue(B,"viewMatrix",C.matrixWorldInverse);let Tn=Zt.map.cameraPosition;Tn!==void 0&&Tn.setValue(B,j.setFromMatrixPosition(C.matrixWorld)),Se.logarithmicDepthBuffer&&Zt.setValue(B,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&Zt.setValue(B,"isOrthographic",C.isOrthographicCamera===!0),S!==C&&(S=C,gr=!0,Ba=!0)}if(J.isSkinnedMesh){Zt.setOptional(B,J,"bindMatrix"),Zt.setOptional(B,J,"bindMatrixInverse");let Tn=J.skeleton;Tn&&(Se.floatVertexTextures?(Tn.boneTexture===null&&Tn.computeBoneTexture(),Zt.setValue(B,"boneTexture",Tn.boneTexture,R)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}J.isBatchedMesh&&(Zt.setOptional(B,J,"batchingTexture"),Zt.setValue(B,"batchingTexture",J._matricesTexture,R));let Ha=$.morphAttributes;if((Ha.position!==void 0||Ha.normal!==void 0||Ha.color!==void 0&&Se.isWebGL2===!0)&&Xe.update(J,$,Xi),(gr||Je.receiveShadow!==J.receiveShadow)&&(Je.receiveShadow=J.receiveShadow,Zt.setValue(B,"receiveShadow",J.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(qi.envMap.value=He,qi.flipEnvMap.value=He.isCubeTexture&&He.isRenderTargetTexture===!1?-1:1),gr&&(Zt.setValue(B,"toneMappingExposure",M.toneMappingExposure),Je.needsLights&&$f(qi,Ba),ve&&Q.fog===!0&&ce.refreshFogUniforms(qi,ve),ce.refreshMaterialUniforms(qi,Q,O,U,ue),Ws.upload(B,ih(Je),qi,R)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Ws.upload(B,ih(Je),qi,R),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&Zt.setValue(B,"center",J.center),Zt.setValue(B,"modelViewMatrix",J.modelViewMatrix),Zt.setValue(B,"normalMatrix",J.normalMatrix),Zt.setValue(B,"modelMatrix",J.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){let Tn=Q.uniformsGroups;for(let za=0,Qf=Tn.length;za<Qf;za++)if(Se.isWebGL2){let oh=Tn[za];nt.update(oh,Xi),nt.bind(oh,Xi)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Xi}function $f(C,Y){C.ambientLightColor.needsUpdate=Y,C.lightProbe.needsUpdate=Y,C.directionalLights.needsUpdate=Y,C.directionalLightShadows.needsUpdate=Y,C.pointLights.needsUpdate=Y,C.pointLightShadows.needsUpdate=Y,C.spotLights.needsUpdate=Y,C.spotLightShadows.needsUpdate=Y,C.rectAreaLights.needsUpdate=Y,C.hemisphereLights.needsUpdate=Y}function jf(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return y},this.getActiveMipmapLevel=function(){return p},this.getRenderTarget=function(){return b},this.setRenderTargetTextures=function(C,Y,$){ye.get(C.texture).__webglTexture=Y,ye.get(C.depthTexture).__webglTexture=$;let Q=ye.get(C);Q.__hasExternalTextures=!0,Q.__hasExternalTextures&&(Q.__autoAllocateDepthBuffer=$===void 0,Q.__autoAllocateDepthBuffer||de.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Q.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(C,Y){let $=ye.get(C);$.__webglFramebuffer=Y,$.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(C,Y=0,$=0){b=C,y=Y,p=$;let Q=!0,J=null,ve=!1,Ae=!1;if(C){let He=ye.get(C);He.__useDefaultFramebuffer!==void 0?(ae.bindFramebuffer(B.FRAMEBUFFER,null),Q=!1):He.__webglFramebuffer===void 0?R.setupRenderTarget(C):He.__hasExternalTextures&&R.rebindTextures(C,ye.get(C.texture).__webglTexture,ye.get(C.depthTexture).__webglTexture);let qe=C.texture;(qe.isData3DTexture||qe.isDataArrayTexture||qe.isCompressedArrayTexture)&&(Ae=!0);let Ve=ye.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Ve[Y])?J=Ve[Y][$]:J=Ve[Y],ve=!0):Se.isWebGL2&&C.samples>0&&R.useMultisampledRTT(C)===!1?J=ye.get(C).__webglMultisampledFramebuffer:Array.isArray(Ve)?J=Ve[$]:J=Ve,T.copy(C.viewport),A.copy(C.scissor),N=C.scissorTest}else T.copy(K).multiplyScalar(O).floor(),A.copy(k).multiplyScalar(O).floor(),N=q;if(ae.bindFramebuffer(B.FRAMEBUFFER,J)&&Se.drawBuffers&&Q&&ae.drawBuffers(C,J),ae.viewport(T),ae.scissor(A),ae.setScissorTest(N),ve){let He=ye.get(C.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+Y,He.__webglTexture,$)}else if(Ae){let He=ye.get(C.texture),qe=Y||0;B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,He.__webglTexture,$||0,qe)}D=-1},this.readRenderTargetPixels=function(C,Y,$,Q,J,ve,Ae){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=ye.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ae!==void 0&&(Ue=Ue[Ae]),Ue){ae.bindFramebuffer(B.FRAMEBUFFER,Ue);try{let He=C.texture,qe=He.format,Ve=He.type;if(qe!==An&&Ee.convert(qe)!==B.getParameter(B.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Ge=Ve===Dr&&(de.has("EXT_color_buffer_half_float")||Se.isWebGL2&&de.has("EXT_color_buffer_float"));if(Ve!==Ii&&Ee.convert(Ve)!==B.getParameter(B.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Ve===hi&&(Se.isWebGL2||de.has("OES_texture_float")||de.has("WEBGL_color_buffer_float")))&&!Ge){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=C.width-Q&&$>=0&&$<=C.height-J&&B.readPixels(Y,$,Q,J,Ee.convert(qe),Ee.convert(Ve),ve)}finally{let He=b!==null?ye.get(b).__webglFramebuffer:null;ae.bindFramebuffer(B.FRAMEBUFFER,He)}}},this.copyFramebufferToTexture=function(C,Y,$=0){let Q=Math.pow(2,-$),J=Math.floor(Y.image.width*Q),ve=Math.floor(Y.image.height*Q);R.setTexture2D(Y,0),B.copyTexSubImage2D(B.TEXTURE_2D,$,0,0,C.x,C.y,J,ve),ae.unbindTexture()},this.copyTextureToTexture=function(C,Y,$,Q=0){let J=Y.image.width,ve=Y.image.height,Ae=Ee.convert($.format),Ue=Ee.convert($.type);R.setTexture2D($,0),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,$.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,$.unpackAlignment),Y.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Q,C.x,C.y,J,ve,Ae,Ue,Y.image.data):Y.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Q,C.x,C.y,Y.mipmaps[0].width,Y.mipmaps[0].height,Ae,Y.mipmaps[0].data):B.texSubImage2D(B.TEXTURE_2D,Q,C.x,C.y,Ae,Ue,Y.image),Q===0&&$.generateMipmaps&&B.generateMipmap(B.TEXTURE_2D),ae.unbindTexture()},this.copyTextureToTexture3D=function(C,Y,$,Q,J=0){if(M.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let ve=C.max.x-C.min.x+1,Ae=C.max.y-C.min.y+1,Ue=C.max.z-C.min.z+1,He=Ee.convert(Q.format),qe=Ee.convert(Q.type),Ve;if(Q.isData3DTexture)R.setTexture3D(Q,0),Ve=B.TEXTURE_3D;else if(Q.isDataArrayTexture||Q.isCompressedArrayTexture)R.setTexture2DArray(Q,0),Ve=B.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,Q.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,Q.unpackAlignment);let Ge=B.getParameter(B.UNPACK_ROW_LENGTH),At=B.getParameter(B.UNPACK_IMAGE_HEIGHT),yn=B.getParameter(B.UNPACK_SKIP_PIXELS),Wt=B.getParameter(B.UNPACK_SKIP_ROWS),ti=B.getParameter(B.UNPACK_SKIP_IMAGES),_t=$.isCompressedTexture?$.mipmaps[J]:$.image;B.pixelStorei(B.UNPACK_ROW_LENGTH,_t.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,_t.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,C.min.x),B.pixelStorei(B.UNPACK_SKIP_ROWS,C.min.y),B.pixelStorei(B.UNPACK_SKIP_IMAGES,C.min.z),$.isDataTexture||$.isData3DTexture?B.texSubImage3D(Ve,J,Y.x,Y.y,Y.z,ve,Ae,Ue,He,qe,_t.data):$.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),B.compressedTexSubImage3D(Ve,J,Y.x,Y.y,Y.z,ve,Ae,Ue,He,_t.data)):B.texSubImage3D(Ve,J,Y.x,Y.y,Y.z,ve,Ae,Ue,He,qe,_t),B.pixelStorei(B.UNPACK_ROW_LENGTH,Ge),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,At),B.pixelStorei(B.UNPACK_SKIP_PIXELS,yn),B.pixelStorei(B.UNPACK_SKIP_ROWS,Wt),B.pixelStorei(B.UNPACK_SKIP_IMAGES,ti),J===0&&Q.generateMipmaps&&B.generateMipmap(Ve),ae.unbindTexture()},this.initTexture=function(C){C.isCubeTexture?R.setTextureCube(C,0):C.isData3DTexture?R.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?R.setTexture2DArray(C,0):R.setTexture2D(C,0),ae.unbindTexture()},this.resetState=function(){y=0,p=0,b=null,ae.reset(),ze.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===al?"display-p3":"srgb",t.unpackColorSpace=it.workingColorSpace===ga?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Ye?is:nf}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===is?Ye:Ft}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},Vc=class extends Fr{};Vc.prototype.isWebGL1Renderer=!0;var Ko=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new we(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Or=class extends mt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},tr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Tc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=Bn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Bn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Bn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},on=new L,rs=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyMatrix4(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyNormalMatrix(e),this.setXYZ(t,on.x,on.y,on.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.transformDirection(e),this.setXYZ(t,on.x,on.y,on.z);return this}setX(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Wn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Wn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Wn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Wn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array),s=ct(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array),s=ct(s,this.array),r=ct(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new ot(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Br=class extends gn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new we(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ds,Mr=new L,Us=new L,Ns=new L,Fs=new Ne,br=new Ne,gf=new Fe,bo=new L,Sr=new L,So=new L,Eu=new Ne,mc=new Ne,Tu=new Ne,Jo=class extends mt{constructor(e=new Br){if(super(),this.isSprite=!0,this.type="Sprite",Ds===void 0){Ds=new Rt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new tr(t,5);Ds.setIndex([0,1,2,0,2,3]),Ds.setAttribute("position",new rs(n,3,0,!1)),Ds.setAttribute("uv",new rs(n,2,3,!1))}this.geometry=Ds,this.material=e,this.center=new Ne(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Us.setFromMatrixScale(this.matrixWorld),gf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ns.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Us.multiplyScalar(-Ns.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Eo(bo.set(-.5,-.5,0),Ns,o,Us,s,r),Eo(Sr.set(.5,-.5,0),Ns,o,Us,s,r),Eo(So.set(.5,.5,0),Ns,o,Us,s,r),Eu.set(0,0),mc.set(1,0),Tu.set(1,1);let a=e.ray.intersectTriangle(bo,Sr,So,!1,Mr);if(a===null&&(Eo(Sr.set(-.5,.5,0),Ns,o,Us,s,r),mc.set(0,1),a=e.ray.intersectTriangle(bo,So,Sr,!1,Mr),a===null))return;let c=e.ray.origin.distanceTo(Mr);c<e.near||c>e.far||t.push({distance:c,point:Mr.clone(),uv:es.getInterpolation(Mr,bo,Sr,So,Eu,mc,Tu,new Ne),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Eo(i,e,t,n,s,r){Fs.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(br.x=r*Fs.x-s*Fs.y,br.y=s*Fs.x+r*Fs.y):br.copy(Fs),i.copy(e),i.x+=br.x,i.y+=br.y,i.applyMatrix4(gf)}var wu=new L,Au=new at,Ru=new at,a_=new L,Cu=new Fe,To=new L,gc=new Sn,Pu=new Fe,xc=new $s,$o=class extends Pe{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=fh,this.bindMatrix=new Fe,this.bindMatrixInverse=new Fe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Cn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,To),this.boundingBox.expandByPoint(To)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Sn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,To),this.boundingSphere.expandByPoint(To)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),gc.copy(this.boundingSphere),gc.applyMatrix4(s),e.ray.intersectsSphere(gc)!==!1&&(Pu.copy(s).invert(),xc.copy(e.ray).applyMatrix4(Pu),!(this.boundingBox!==null&&xc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,xc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new at,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===fh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Id?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Au.fromBufferAttribute(s.attributes.skinIndex,e),Ru.fromBufferAttribute(s.attributes.skinWeight,e),wu.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Ru.getComponent(r);if(o!==0){let a=Au.getComponent(r);Cu.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(a_.copy(wu).applyMatrix4(Cu),o)}}return t.applyMatrix4(this.bindMatrixInverse)}boneTransform(e,t){return console.warn("THREE.SkinnedMesh: .boneTransform() was renamed to .applyBoneTransform() in r151."),this.applyBoneTransform(e,t)}},Hr=class extends mt{constructor(){super(),this.isBone=!0,this.type="Bone"}},zr=class extends It{constructor(e=null,t=1,n=1,s,r,o,a,c,l=Nt,h=Nt,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Lu=new Fe,c_=new Fe,jo=class i{constructor(e=[],t=[]){this.uuid=Bn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Fe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Fe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:c_;Lu.multiplyMatrices(a,t[r]),Lu.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new zr(t,e,e,An,hi);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Hr),this.bones.push(o),this.boneInverses.push(new Fe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},qn=class extends ot{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Os=new Fe,Iu=new Fe,wo=[],Du=new Cn,l_=new Fe,Er=new Pe,Tr=new Sn,Qo=class extends Pe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new qn(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,l_)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Cn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Os),Du.copy(e.boundingBox).applyMatrix4(Os),this.boundingBox.union(Du)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Sn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Os),Tr.copy(e.boundingSphere).applyMatrix4(Os),this.boundingSphere.union(Tr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Er.geometry=this.geometry,Er.material=this.material,Er.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Tr.copy(this.boundingSphere),Tr.applyMatrix4(n),e.ray.intersectsSphere(Tr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Os),Iu.multiplyMatrices(n,Os),Er.matrixWorld=Iu,Er.raycast(e,wo);for(let o=0,a=wo.length;o<a;o++){let c=wo[o];c.instanceId=r,c.object=this,t.push(c)}wo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new qn(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var kr=class extends gn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new we(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Uu=new L,Nu=new L,Fu=new Fe,_c=new $s,Ao=new Sn,nr=class extends mt{constructor(e=new Rt,t=new kr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Uu.fromBufferAttribute(t,s-1),Nu.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Uu.distanceTo(Nu);e.setAttribute("lineDistance",new yt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ao.copy(n.boundingSphere),Ao.applyMatrix4(s),Ao.radius+=r,e.ray.intersectsSphere(Ao)===!1)return;Fu.copy(s).invert(),_c.copy(e.ray).applyMatrix4(Fu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=new L,h=new L,u=new L,f=new L,m=this.isLineSegments?2:1,x=n.index,g=n.attributes.position;if(x!==null){let d=Math.max(0,o.start),E=Math.min(x.count,o.start+o.count);for(let M=d,_=E-1;M<_;M+=m){let y=x.getX(M),p=x.getX(M+1);if(l.fromBufferAttribute(g,y),h.fromBufferAttribute(g,p),_c.distanceSqToSegment(l,h,f,u)>c)continue;f.applyMatrix4(this.matrixWorld);let D=e.ray.origin.distanceTo(f);D<e.near||D>e.far||t.push({distance:D,point:u.clone().applyMatrix4(this.matrixWorld),index:M,face:null,faceIndex:null,object:this})}}else{let d=Math.max(0,o.start),E=Math.min(g.count,o.start+o.count);for(let M=d,_=E-1;M<_;M+=m){if(l.fromBufferAttribute(g,M),h.fromBufferAttribute(g,M+1),_c.distanceSqToSegment(l,h,f,u)>c)continue;f.applyMatrix4(this.matrixWorld);let p=e.ray.origin.distanceTo(f);p<e.near||p>e.far||t.push({distance:p,point:u.clone().applyMatrix4(this.matrixWorld),index:M,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}},Ou=new L,Bu=new L,ea=class extends nr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Ou.fromBufferAttribute(t,s),Bu.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Ou.distanceTo(Bu);e.setAttribute("lineDistance",new yt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ta=class extends nr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},os=class extends gn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new we(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Hu=new Fe,Gc=new $s,Ro=new Sn,Co=new L,ir=class extends mt{constructor(e=new Rt,t=new os){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ro.copy(n.boundingSphere),Ro.applyMatrix4(s),Ro.radius+=r,e.ray.intersectsSphere(Ro)===!1)return;Hu.copy(s).invert(),Gc.copy(e.ray).applyMatrix4(Hu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),m=Math.min(l.count,o.start+o.count);for(let x=f,v=m;x<v;x++){let g=l.getX(x);Co.fromBufferAttribute(u,g),zu(Co,g,c,s,e,t,this)}}else{let f=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let x=f,v=m;x<v;x++)Co.fromBufferAttribute(u,x),zu(Co,x,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function zu(i,e,t,n,s,r,o){let a=Gc.distanceSqToPoint(i);if(a<t){let c=new L;Gc.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,object:o})}}var Ht=class extends It{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var na=class i extends Rt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new L,h=new Ne;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let m=n+u/t*s;l.x=e*Math.cos(m),l.y=e*Math.sin(m),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new yt(o,3)),this.setAttribute("normal",new yt(a,3)),this.setAttribute("uv",new yt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},as=class i extends Rt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],m=[],x=0,v=[],g=n/2,d=0;E(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new yt(u,3)),this.setAttribute("normal",new yt(f,3)),this.setAttribute("uv",new yt(m,2));function E(){let _=new L,y=new L,p=0,b=(t-e)/n;for(let D=0;D<=r;D++){let S=[],T=D/r,A=T*(t-e)+e;for(let N=0;N<=s;N++){let G=N/s,P=G*c+a,I=Math.sin(P),U=Math.cos(P);y.x=A*I,y.y=-T*n+g,y.z=A*U,u.push(y.x,y.y,y.z),_.set(I,b,U).normalize(),f.push(_.x,_.y,_.z),m.push(G,1-T),S.push(x++)}v.push(S)}for(let D=0;D<s;D++)for(let S=0;S<r;S++){let T=v[S][D],A=v[S+1][D],N=v[S+1][D+1],G=v[S][D+1];h.push(T,A,G),h.push(A,N,G),p+=6}l.addGroup(d,p,0),d+=p}function M(_){let y=x,p=new Ne,b=new L,D=0,S=_===!0?e:t,T=_===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,g*T,0),f.push(0,T,0),m.push(.5,.5),x++;let A=x;for(let N=0;N<=s;N++){let P=N/s*c+a,I=Math.cos(P),U=Math.sin(P);b.x=S*U,b.y=g*T,b.z=S*I,u.push(b.x,b.y,b.z),f.push(0,T,0),p.x=I*.5+.5,p.y=U*.5*T+.5,m.push(p.x,p.y),x++}for(let N=0;N<s;N++){let G=y+N,P=A+N;_===!0?h.push(P,P+1,G):h.push(P+1,P,G),D+=3}l.addGroup(d,D,_===!0?1:2),d+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ia=class i extends as{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var sa=class i extends Rt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new L,f=new L,m=[],x=[],v=[],g=[];for(let d=0;d<=n;d++){let E=[],M=d/n,_=0;d===0&&o===0?_=.5/t:d===n&&c===Math.PI&&(_=-.5/t);for(let y=0;y<=t;y++){let p=y/t;u.x=-e*Math.cos(s+p*r)*Math.sin(o+M*a),u.y=e*Math.cos(o+M*a),u.z=e*Math.sin(s+p*r)*Math.sin(o+M*a),x.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),g.push(p+_,1-M),E.push(l++)}h.push(E)}for(let d=0;d<n;d++)for(let E=0;E<t;E++){let M=h[d][E+1],_=h[d][E],y=h[d+1][E],p=h[d+1][E+1];(d!==0||o>0)&&m.push(M,_,p),(d!==n-1||c<Math.PI)&&m.push(_,y,p)}this.setIndex(m),this.setAttribute("position",new yt(x,3)),this.setAttribute("normal",new yt(v,3)),this.setAttribute("uv",new yt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var vt=class extends gn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new we(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new we(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sf,this.normalScale=new Ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Pn=class extends vt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ne(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return $t(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new we(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new we(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new we(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function Po(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function h_(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function u_(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function ku(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=i[a+c]}return s}function xf(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var Ui=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Wc=class extends Ui{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Bs,endingEnd:Bs}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Hs:r=e,a=2*t-n;break;case Do:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Hs:o=e,c=2*n-t;break;case Do:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,m=this._weightNext,x=(n-t)/(s-t),v=x*x,g=v*x,d=-f*g+2*f*v-f*x,E=(1+f)*g+(-1.5-2*f)*v+(-.5+f)*x+1,M=(-1-m)*g+(1.5+m)*v+.5*x,_=m*g-m*v;for(let y=0;y!==a;++y)r[y]=d*o[h+y]+E*o[l+y]+M*o[c+y]+_*o[u+y];return r}},ra=class extends Ui{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},Xc=class extends Ui{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ln=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Po(t,this.TimeBufferType),this.values=Po(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Po(e.times,Array),values:Po(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Xc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ra(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Wc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ks:t=this.InterpolantFactoryMethodDiscrete;break;case ss:t=this.InterpolantFactoryMethodLinear;break;case qa:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ks;case this.InterpolantFactoryMethodLinear:return ss;case this.InterpolantFactoryMethodSmooth:return qa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&h_(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===qa,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let u=a*n,f=u-n,m=u+n;for(let x=0;x!==n;++x){let v=t[u+x];if(v!==t[f+x]||v!==t[m+x]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let m=0;m!==n;++m)t[f+m]=t[u+m]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Ln.prototype.TimeBufferType=Float32Array;Ln.prototype.ValueBufferType=Float32Array;Ln.prototype.DefaultInterpolation=ss;var Ni=class extends Ln{};Ni.prototype.ValueTypeName="bool";Ni.prototype.ValueBufferType=Array;Ni.prototype.DefaultInterpolation=Ks;Ni.prototype.InterpolantFactoryMethodLinear=void 0;Ni.prototype.InterpolantFactoryMethodSmooth=void 0;var oa=class extends Ln{};oa.prototype.ValueTypeName="color";var pi=class extends Ln{};pi.prototype.ValueTypeName="number";var qc=class extends Ui{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)rt.slerpFlat(r,0,o,l-a,o,l,c);return r}},Yn=class extends Ln{InterpolantFactoryMethodLinear(e){return new qc(this.times,this.values,this.getValueSize(),e)}};Yn.prototype.ValueTypeName="quaternion";Yn.prototype.DefaultInterpolation=ss;Yn.prototype.InterpolantFactoryMethodSmooth=void 0;var Fi=class extends Ln{};Fi.prototype.ValueTypeName="string";Fi.prototype.ValueBufferType=Array;Fi.prototype.DefaultInterpolation=Ks;Fi.prototype.InterpolantFactoryMethodLinear=void 0;Fi.prototype.InterpolantFactoryMethodSmooth=void 0;var mi=class extends Ln{};mi.prototype.ValueTypeName="vector";var sr=class{constructor(e,t=-1,n,s=ol){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Bn(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(d_(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(Ln.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let h=u_(c);c=ku(c,1,h),l=ku(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new pi(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],h=l.name.match(r);if(h&&h.length>1){let u=h[1],f=s[u];f||(s[u]=f=[]),f.push(l)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,m,x,v){if(m.length!==0){let g=[],d=[];xf(m,g,d,x),g.length!==0&&v.push(new u(f,g,d))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let f=l[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let m={},x;for(x=0;x<f.length;x++)if(f[x].morphTargets)for(let v=0;v<f[x].morphTargets.length;v++)m[f[x].morphTargets[v]]=-1;for(let v in m){let g=[],d=[];for(let E=0;E!==f[x].morphTargets.length;++E){let M=f[x];g.push(M.time),d.push(M.morphTarget===v?1:0)}s.push(new pi(".morphTargetInfluence["+v+"]",g,d))}c=m.length*o}else{let m=".bones["+t[u].name+"]";n(mi,m+".position",f,"pos",s),n(Yn,m+".quaternion",f,"rot",s),n(mi,m+".scale",f,"scl",s)}}return s.length===0?null:new this(r,c,s,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function f_(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return pi;case"vector":case"vector2":case"vector3":case"vector4":return mi;case"color":return oa;case"quaternion":return Yn;case"bool":case"boolean":return Ni;case"string":return Fi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function d_(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=f_(i.type);if(i.times===void 0){let t=[],n=[];xf(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var Ci={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Yc=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let m=l[u],x=l[u+1];if(m.global&&(m.lastIndex=0),m.test(h))return x}return null}}},p_=new Yc,gi=class{constructor(e){this.manager=e!==void 0?e:p_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};gi.DEFAULT_MATERIAL_NAME="__DEFAULT";var ai={},Zc=class extends Error{constructor(e,t){super(e),this.response=t}},Vr=class extends gi{constructor(e){super(e)}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Ci.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(ai[e]!==void 0){ai[e].push({onLoad:t,onProgress:n,onError:s});return}ai[e]=[],ai[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=ai[e],u=l.body.getReader(),f=l.headers.get("Content-Length")||l.headers.get("X-File-Size"),m=f?parseInt(f):0,x=m!==0,v=0,g=new ReadableStream({start(d){E();function E(){u.read().then(({done:M,value:_})=>{if(M)d.close();else{v+=_.byteLength;let y=new ProgressEvent("progress",{lengthComputable:x,loaded:v,total:m});for(let p=0,b=h.length;p<b;p++){let D=h[p];D.onProgress&&D.onProgress(y)}d.enqueue(_),E()}})}}});return new Response(g)}else throw new Zc(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a===void 0)return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,m=new TextDecoder(f);return l.arrayBuffer().then(x=>m.decode(x))}}}).then(l=>{Ci.add(e,l);let h=ai[e];delete ai[e];for(let u=0,f=h.length;u<f;u++){let m=h[u];m.onLoad&&m.onLoad(l)}}).catch(l=>{let h=ai[e];if(h===void 0)throw this.manager.itemError(e),l;delete ai[e];for(let u=0,f=h.length;u<f;u++){let m=h[u];m.onError&&m.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var Kc=class extends gi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ci.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=Ur("img");function c(){h(),Ci.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(u){h(),s&&s(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}};var aa=class extends gi{constructor(e){super(e)}load(e,t,n,s){let r=new It,o=new Kc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},rr=class extends mt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new we(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},ca=class extends rr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(mt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new we(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},yc=new Fe,Vu=new L,Gu=new L,Gr=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ne(512,512),this.map=null,this.mapPass=null,this.matrix=new Fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Nr,this._frameExtents=new Ne(1,1),this._viewportCount=1,this._viewports=[new at(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Vu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Vu),Gu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Gu),t.updateMatrixWorld(),yc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(yc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(yc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Jc=class extends Gr{constructor(){super(new Lt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=Js*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},la=class extends rr{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(mt.DEFAULT_UP),this.updateMatrix(),this.target=new mt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Jc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Wu=new Fe,wr=new L,vc=new L,$c=class extends Gr{constructor(){super(new Lt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ne(4,2),this._viewportCount=6,this._viewports=[new at(2,1,1,1),new at(0,1,1,1),new at(3,1,1,1),new at(1,1,1,1),new at(3,0,1,1),new at(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),wr.setFromMatrixPosition(e.matrixWorld),n.position.copy(wr),vc.copy(n.position),vc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(vc),n.updateMatrixWorld(),s.makeTranslation(-wr.x,-wr.y,-wr.z),Wu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Wu)}},ha=class extends rr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new $c}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},jc=class extends Gr{constructor(){super(new Qs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},cs=class extends rr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(mt.DEFAULT_UP),this.updateMatrix(),this.target=new mt,this.shadow=new jc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Oi=class{static decodeText(e){if(typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,s=e.length;n<s;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},ua=class extends Rt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var fa=class extends gi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ci.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{s&&s(l)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Ci.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),Ci.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});Ci.add(e,c),r.manager.itemStart(e)}};var Qc=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,o;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,s=this.valueSize,r=e*s+s,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==s;++a)n[r+a]=n[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(n,r,0,a,s)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let c=t*this._origIndex;this._mixBufferRegion(n,s,c,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(n[c]!==n[c+t]){a.setValue(n,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,o=s;r!==o;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,s){rt.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){let o=this._workIndex*r;rt.multiplyQuaternionsFlat(e,o,e,t,e,n),rt.slerpFlat(e,t,e,t,e,o,s)}_lerp(e,t,n,s,r){let o=1-s;for(let a=0;a!==r;++a){let c=t+a;e[c]=e[c]*o+e[n+a]*s}}_lerpAdditive(e,t,n,s,r){for(let o=0;o!==r;++o){let a=t+o;e[a]=e[a]+e[n+o]*s}}},hl="\\[\\]\\.:\\/",m_=new RegExp("["+hl+"]","g"),ul="[^"+hl+"]",g_="[^"+hl.replace("\\.","")+"]",x_=/((?:WC+[\/:])*)/.source.replace("WC",ul),__=/(WCOD+)?/.source.replace("WCOD",g_),y_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ul),v_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ul),M_=new RegExp("^"+x_+__+y_+v_+"$"),b_=["material","materials","bones","map"],el=class{constructor(e,t,n){let s=n||ht.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ht=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(m_,"")}static parseTrackName(e){let t=M_.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);b_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ht.Composite=el;ht.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ht.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ht.prototype.GetterByBindingType=[ht.prototype._getValue_direct,ht.prototype._getValue_array,ht.prototype._getValue_arrayElement,ht.prototype._getValue_toArray];ht.prototype.SetterByBindingTypeAndVersioning=[[ht.prototype._setValue_direct,ht.prototype._setValue_direct_setNeedsUpdate,ht.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ht.prototype._setValue_array,ht.prototype._setValue_array_setNeedsUpdate,ht.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ht.prototype._setValue_arrayElement,ht.prototype._setValue_arrayElement_setNeedsUpdate,ht.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ht.prototype._setValue_fromArray,ht.prototype._setValue_fromArray_setNeedsUpdate,ht.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var tl=class{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;let r=t.tracks,o=r.length,a=new Array(o),c={endingStart:Bs,endingEnd:Bs};for(let l=0;l!==o;++l){let h=r[l].createInterpolant(null);a[l]=h,h.settings=c}this._interpolantSettings=c,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=Vd,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n){if(e.fadeOut(t),this.fadeIn(t),n){let s=this._clip.duration,r=e._clip.duration,o=r/s,a=s/r;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let s=this._mixer,r=s.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=s._lendControlInterpolant(),this._timeScaleInterpolant=a);let c=a.parameterPositions,l=a.sampleValues;return c[0]=r,c[1]=r+n,l[0]=e/o,l[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let c=(e-r)*n;c<0||n===0?t=0:(this._startTime=null,t=n*c)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case Wd:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(o),l[h].accumulateAdditive(a);break;case ol:default:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(o),l[h].accumulate(s,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,s=this.time+e,r=this._loopCount,o=n===Gd;if(e===0)return r===-1?s:o&&(r&1)===1?t-s:s;if(n===kd){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),s>=t||s<0){let a=Math.floor(s/t);s-=t*a,r+=Math.abs(a);let c=this.repetitions-r;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){let l=e<0;this._setEndings(l,!l,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=s;if(o&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){let s=this._interpolantSettings;n?(s.endingStart=Hs,s.endingEnd=Hs):(e?s.endingStart=this.zeroSlopeAtStart?Hs:Bs:s.endingStart=Do,t?s.endingEnd=this.zeroSlopeAtEnd?Hs:Bs:s.endingEnd=Do)}_scheduleFading(e,t,n){let s=this._mixer,r=s.time,o=this._weightInterpolant;o===null&&(o=s._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,c=o.sampleValues;return a[0]=r,c[0]=t,a[1]=r+e,c[1]=n,this}},S_=new Float32Array(1),da=class extends fi{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,o=e._propertyBindings,a=e._interpolants,c=n.uuid,l=this._bindingsByRootAndName,h=l[c];h===void 0&&(h={},l[c]=h);for(let u=0;u!==r;++u){let f=s[u],m=f.name,x=h[m];if(x!==void 0)++x.referenceCount,o[u]=x;else{if(x=o[u],x!==void 0){x._cacheIndex===null&&(++x.referenceCount,this._addInactiveBinding(x,c,m));continue}let v=t&&t._propertyBindings[u].binding.parsedPath;x=new Qc(ht.create(n,m,v),f.ValueTypeName,f.getValueSize()),++x.referenceCount,this._addInactiveBinding(x,c,m),o[u]=x}a[u].resultBuffer=x.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip[s];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let s=this._actions,r=this._actionsByClip,o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=s.length,s.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,o=this._actionsByClip,a=o[r],c=a.knownActions,l=c[c.length-1],h=e._byClipCacheIndex;l._byClipCacheIndex=h,c[h]=l,c.pop(),e._byClipCacheIndex=null;let u=a.actionByRoot,f=(e._localRoot||this._root).uuid;delete u[f],c.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let s=this._bindingsByRootAndName,r=this._bindings,o=s[t];o===void 0&&(o={},s[t]=o),o[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[s],c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[s]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new ra(new Float32Array(2),new Float32Array(2),1,S_),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let s=t||this._root,r=s.uuid,o=typeof e=="string"?sr.findByName(s,e):e,a=o!==null?o.uuid:e,c=this._actionsByClip[a],l=null;if(n===void 0&&(o!==null?n=o.blendMode:n=ol),c!==void 0){let u=c.actionByRoot[r];if(u!==void 0&&u.blendMode===n)return u;l=c.knownActions[0],o===null&&(o=l._clip)}if(o===null)return null;let h=new tl(this,o,t,n);return this._bindAction(h,l),this._addInactiveAction(h,a,r),h}existingAction(e,t){let n=t||this._root,s=n.uuid,r=typeof e=="string"?sr.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[s]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let l=0;l!==n;++l)t[l]._update(s,e,r,o);let a=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)a[l].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,s=this._actionsByClip,r=s[n];if(r!==void 0){let o=r.knownActions;for(let a=0,c=o.length;a!==c;++a){let l=o[a];this._deactivateAction(l);let h=l._cacheIndex,u=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(l)}delete s[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let o in n){let a=n[o].actionByRoot,c=a[t];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}let s=this._bindingsByRootAndName,r=s[t];if(r!==void 0)for(let o in r){let a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");function fl(i,e){if(e===tf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Wr||e===ma){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Wr)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var _a=class extends gi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new yl(t)}),this.register(function(t){return new Rl(t)}),this.register(function(t){return new Cl(t)}),this.register(function(t){return new Pl(t)}),this.register(function(t){return new Ml(t)}),this.register(function(t){return new bl(t)}),this.register(function(t){return new Sl(t)}),this.register(function(t){return new El(t)}),this.register(function(t){return new _l(t)}),this.register(function(t){return new Tl(t)}),this.register(function(t){return new vl(t)}),this.register(function(t){return new Al(t)}),this.register(function(t){return new wl(t)}),this.register(function(t){return new gl(t)}),this.register(function(t){return new Ll(t)}),this.register(function(t){return new Il(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=Oi.extractUrlBase(e);o=Oi.resolveURL(l,this.path)}else o=Oi.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Vr(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setDDSLoader(){throw new Error('THREE.GLTFLoader: "MSFT_texture_dds" no longer supported. Please update to "KHR_texture_basisu".')}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===bf){try{o[et.KHR_BINARY_GLTF]=new Dl(e)}catch(u){s&&s(u);return}r=JSON.parse(o[et.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new zl(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case et.KHR_MATERIALS_UNLIT:o[u]=new xl;break;case et.KHR_DRACO_MESH_COMPRESSION:o[u]=new Ul(r,this.dracoLoader);break;case et.KHR_TEXTURE_TRANSFORM:o[u]=new Nl;break;case et.KHR_MESH_QUANTIZATION:o[u]=new Fl;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function T_(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var et={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},gl=class{constructor(e){this.parser=e,this.name=et.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new we(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],Ft);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new cs(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new ha(h),l.distance=u;break;case"spot":l=new la(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,Hi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},xl=class{constructor(){this.name=et.KHR_MATERIALS_UNLIT}getMaterialType(){return lt}extendParams(e,t,n){let s=[];e.color=new we(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Ft),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Ye))}return Promise.all(s)}},_l=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},yl=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ne(a,a)}return Promise.all(r)}},vl=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Ml=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new we(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Ft)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Ye)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},bl=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Sl=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new we().setRGB(a[0],a[1],a[2],Ft),Promise.all(r)}},El=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Tl=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new we().setRGB(a[0],a[1],a[2],Ft),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Ye)),Promise.all(r)}},wl=class{constructor(e){this.parser=e,this.name=et.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},Al=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Rl=class{constructor(e){this.parser=e,this.name=et.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Cl=class{constructor(e){this.parser=e,this.name=et.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Pl=class{constructor(e){this.parser=e,this.name=et.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Ll=class{constructor(e){this.name=et.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=s.byteOffset||0,l=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(m){return m.buffer}):o.ready.then(function(){let m=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(m),h,u,f,s.mode,s.filter),m})})}else return null}},Il=class{constructor(e){this.name=et.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==In.TRIANGLES&&l.mode!==In.TRIANGLE_STRIP&&l.mode!==In.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],f=l[0].count,m=[];for(let x of u){let v=new Fe,g=new L,d=new rt,E=new L(1,1,1),M=new Qo(x.geometry,x.material,f);for(let _=0;_<f;_++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,_),c.ROTATION&&d.fromBufferAttribute(c.ROTATION,_),c.SCALE&&E.fromBufferAttribute(c.SCALE,_),M.setMatrixAt(_,v.compose(g,d,E));for(let _ in c)if(_==="_COLOR_0"){let y=c[_];M.instanceColor=new qn(y.array,y.itemSize,y.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&x.geometry.setAttribute(_,c[_]);mt.prototype.copy.call(M,x),this.parser.assignFinalMaterial(M),m.push(M)}return h.isGroup?(h.clear(),h.add(...m),h):m[0]}))}},bf="glTF",Xr=12,_f={JSON:1313821514,BIN:5130562},Dl=class{constructor(e){this.name=et.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Xr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==bf)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Xr,r=new DataView(e,Xr),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===_f.JSON){let l=new Uint8Array(e,Xr+o,a);this.content=n.decode(l)}else if(c===_f.BIN){let l=Xr+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Ul=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=et.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let h in o){let u=Bl[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=Bl[h]||h.toLowerCase();if(o[h]!==void 0){let f=n.accessors[e.attributes[h]],m=ar[f.componentType];l[u]=m.name,c[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(m){for(let x in m.attributes){let v=m.attributes[x],g=c[x];g!==void 0&&(v.normalized=g)}u(m)},a,l,Ft,f)})})}},Nl=class{constructor(){this.name=et.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Fl=class{constructor(){this.name=et.KHR_MESH_QUANTIZATION}},ya=class extends Ui{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=s-t,u=(n-t)/h,f=u*u,m=f*u,x=e*l,v=x-l,g=-2*m+3*f,d=m-f,E=1-g,M=d-f+u;for(let _=0;_!==a;_++){let y=o[v+_+a],p=o[v+_+c]*h,b=o[x+_+a],D=o[x+_]*h;r[_]=E*y+M*p+g*b+d*D}return r}},w_=new rt,Ol=class extends ya{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return w_.fromArray(r).normalize().toArray(r),r}},In={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},ar={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},yf={9728:Nt,9729:cn,9984:Io,9985:sl,9986:Ar,9987:Di},vf={33071:bn,33648:Ir,10497:mn},dl={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Bl={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Bi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},A_={CUBICSPLINE:void 0,LINEAR:ss,STEP:Ks},pl={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function R_(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new vt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Xn})),i.DefaultMaterial}function ls(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Hi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function C_(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;o.push(f)}if(s){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],f=l[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function P_(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function L_(i){let e,t=i.extensions&&i.extensions[et.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+ml(t.attributes):e=i.indices+":"+ml(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+ml(i.targets[n]);return e}function ml(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Hl(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function I_(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":"image/png"}var D_=new Fe,zl=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new T_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=!1,r=-1;typeof navigator<"u"&&(n=/^((?!chrome|android).)*safari/i.test(navigator.userAgent)===!0,s=navigator.userAgent.indexOf("Firefox")>-1,r=s?navigator.userAgent.match(/Firefox\/([0-9]+)\./)[1]:-1),typeof createImageBitmap>"u"||n||s&&r<98?this.textureLoader=new aa(this.options.manager):this.textureLoader=new fa(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Vr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return ls(r,a,s),Hi(a,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,h]of o.children.entries())r(h,a.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[et.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(Oi.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=dl[s.type],a=ar[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new ot(l,o,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=dl[s.type],l=ar[s.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,f=s.byteOffset||0,m=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,x=s.normalized===!0,v,g;if(m&&m!==u){let d=Math.floor(f/m),E="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+d+":"+s.count,M=t.cache.get(E);M||(v=new l(a,d*m,s.count*m/h),M=new tr(v,m/h),t.cache.add(E,M)),g=new rs(M,c,f%m/h,x)}else a===null?v=new l(s.count*c):v=new l(a,f,s.count*c),g=new ot(v,c,x);if(s.sparse!==void 0){let d=dl.SCALAR,E=ar[s.sparse.indices.componentType],M=s.sparse.indices.byteOffset||0,_=s.sparse.values.byteOffset||0,y=new E(o[1],M,s.sparse.count*d),p=new l(o[2],_,s.sparse.count*c);a!==null&&(g=new ot(g.array.slice(),g.itemSize,g.normalized));for(let b=0,D=y.length;b<D;b++){let S=y[b];if(g.setX(S,p[b*c]),c>=2&&g.setY(S,p[b*c+1]),c>=3&&g.setZ(S,p[b*c+2]),c>=4&&g.setW(S,p[b*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return h.magFilter=yf[f.magFilter]||cn,h.minFilter=yf[f.minFilter]||Di,h.wrapS=vf[f.wrapS]||mn,h.wrapT=vf[f.wrapT]||mn,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=s.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(u){l=!0;let f=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(f,m){let x=f;t.isImageBitmapLoader===!0&&(x=function(v){let g=new It(v);g.needsUpdate=!0,f(g)}),t.load(Oi.resolveURL(u,r.path),x,void 0,m)})}).then(function(u){return l===!0&&a.revokeObjectURL(c),u.userData.mimeType=o.mimeType||I_(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[et.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[et.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[et.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new os,gn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new kr,gn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return vt}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[et.KHR_MATERIALS_UNLIT]){let u=s[et.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new we(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],Ft),a.opacity=f[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",u.baseColorTexture,Ye)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=qt);let h=r.alphaMode||pl.OPAQUE;if(h===pl.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===pl.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==lt&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Ne(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==lt&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==lt){let u=r.emissiveFactor;a.emissive=new we().setRGB(u[0],u[1],u[2],Ft)}return r.emissiveTexture!==void 0&&o!==lt&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Ye)),Promise.all(l).then(function(){let u=new o(a);return r.name&&(u.name=r.name),Hi(u,r),t.associations.set(u,{materials:e}),r.extensions&&ls(s,u,r),u})}createUniqueName(e){let t=ht.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[et.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Mf(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],h=L_(l),u=s[h];if(u)o.push(u.promise);else{let f;l.extensions&&l.extensions[et.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=Mf(new Rt,l,t),s[h]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let h=o[c].material===void 0?R_(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let m=0,x=h.length;m<x;m++){let v=h[m],g=o[m],d,E=l[m];if(g.mode===In.TRIANGLES||g.mode===In.TRIANGLE_STRIP||g.mode===In.TRIANGLE_FAN||g.mode===void 0)d=r.isSkinnedMesh===!0?new $o(v,E):new Pe(v,E),d.isSkinnedMesh===!0&&d.normalizeSkinWeights(),g.mode===In.TRIANGLE_STRIP?d.geometry=fl(d.geometry,ma):g.mode===In.TRIANGLE_FAN&&(d.geometry=fl(d.geometry,Wr));else if(g.mode===In.LINES)d=new ea(v,E);else if(g.mode===In.LINE_STRIP)d=new nr(v,E);else if(g.mode===In.LINE_LOOP)d=new ta(v,E);else if(g.mode===In.POINTS)d=new ir(v,E);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(d.geometry.morphAttributes).length>0&&P_(d,r),d.name=t.createUniqueName(r.name||"mesh_"+e),Hi(d,r),g.extensions&&ls(s,d,g),t.assignFinalMaterial(d),u.push(d)}for(let m=0,x=u.length;m<x;m++)t.associations.set(u[m],{meshes:e,primitives:m});if(u.length===1)return r.extensions&&ls(s,u[0],r),u[0];let f=new ln;r.extensions&&ls(s,f,r),t.associations.set(f,{meshes:e});for(let m=0,x=u.length;m<x;m++)f.add(u[m]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Lt(of.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Qs(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Hi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],c=[];for(let l=0,h=o.length;l<h;l++){let u=o[l];if(u){a.push(u);let f=new Fe;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new jo(a,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],c=[],l=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){let m=s.channels[u],x=s.samplers[m.sampler],v=m.target,g=v.node,d=s.parameters!==void 0?s.parameters[x.input]:x.input,E=s.parameters!==void 0?s.parameters[x.output]:x.output;v.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",d)),c.push(this.getDependency("accessor",E)),l.push(x),h.push(v))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let f=u[0],m=u[1],x=u[2],v=u[3],g=u[4],d=[];for(let E=0,M=f.length;E<M;E++){let _=f[E],y=m[E],p=x[E],b=v[E],D=g[E];if(_===void 0)continue;_.updateMatrix&&_.updateMatrix();let S=n._createAnimationTracks(_,y,p,b,D);if(S)for(let T=0;T<S.length;T++)d.push(S[T])}return new sr(r,void 0,d)})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let h=l[0],u=l[1],f=l[2];f!==null&&h.traverse(function(m){m.isSkinnedMesh&&m.bind(f,D_)});for(let m=0,x=u.length;m<x;m++)h.add(u[m]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let h;if(r.isBone===!0?h=new Hr:l.length>1?h=new ln:l.length===1?h=l[0]:h=new mt,h!==l[0])for(let u=0,f=l.length;u<f;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=o),Hi(h,r),r.extensions&&ls(n,h,r),r.matrix!==void 0){let u=new Fe;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return s.associations.has(h)||s.associations.set(h,{}),s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new ln;n.name&&(r.name=s.createUniqueName(n.name)),Hi(r,n),n.extensions&&ls(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);let l=h=>{let u=new Map;for(let[f,m]of s.associations)(f instanceof gn||f instanceof It)&&u.set(f,m);return h.traverse(f=>{let m=s.associations.get(f);m!=null&&u.set(f,m)}),u};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,c=[];Bi[r.path]===Bi.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(a);let l;switch(Bi[r.path]){case Bi.weights:l=pi;break;case Bi.rotation:l=Yn;break;case Bi.position:case Bi.scale:l=mi;break;default:n.itemSize===1?l=pi:l=mi;break}let h=s.interpolation!==void 0?A_[s.interpolation]:ss,u=this._getArrayFromAccessor(n);for(let f=0,m=c.length;f<m;f++){let x=new l(c[f]+"."+Bi[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),o.push(x)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Hl(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Yn?Ol:ya;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function U_(i,e,t){let n=e.attributes,s=new Cn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new L(c[0],c[1],c[2]),new L(l[0],l[1],l[2])),a.normalized){let h=Hl(ar[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new L,c=new L;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],m=f.min,x=f.max;if(m!==void 0&&x!==void 0){if(c.setX(Math.max(Math.abs(m[0]),Math.abs(x[0]))),c.setY(Math.max(Math.abs(m[1]),Math.abs(x[1]))),c.setZ(Math.max(Math.abs(m[2]),Math.abs(x[2]))),f.normalized){let v=Hl(ar[f.componentType]);c.multiplyScalar(v)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new Sn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function Mf(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){i.setAttribute(a,c)})}for(let o in n){let a=Bl[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return it.workingColorSpace!==Ft&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${it.workingColorSpace}" not supported.`),Hi(i,e),U_(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?C_(i,e.targets,t):i})}function Sf(i){let e=new Map,t=new Map,n=i.clone();return Ef(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Ef(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Ef(i.children[n],e.children[n],t)}var F={ready:!1,failed:!1,on:!1},Jn=960,un=540,Gf=470,Mi=150,F_=72,Ct,Le,Zn,Yt,fs;var Gi={};var dn,va,ds,Tf="",ql,Yl,Re,vi,Et=!1,fn=new Map,xi=new Map,gs=i=>{let e=atob(i),t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return t.buffer};var Ut=[];function O_(i,e,t){let n=i.clone(),s=new rt,r=new rt;for(let o of n.tracks){let a=o.name.match(/^(.*)\.(quaternion|position)$/);if(!a)continue;let c=a[1];if(a[2]==="quaternion"&&e.rest[c]&&t.rest[c]){r.copy(e.rest[c]).invert();let l=o.values;for(let h=0;h<l.length;h+=4)s.set(l[h],l[h+1],l[h+2],l[h+3]).multiply(r).multiply(t.rest[c]),l[h]=s.x,l[h+1]=s.y,l[h+2]=s.z,l[h+3]=s.w}else if(a[2]==="position"&&c==="Hips"&&e.hipY&&t.hipY){let l=t.hipY/e.hipY,h=o.values;for(let u=0;u<h.length;u++)h[u]*=l}}return n}function B_(i){for(let e of i.tracks)if(/Hips\.position$/.test(e.name)){let t=e.values;for(let n=0;n<t.length;n+=3)t[n]=t[0],t[n+2]=t[2]}return i}var zi=[[0,2.13],[.25,2.16],[.5,2.07],[.77,1.98],[.88,2.18],[.96,2.48],[1.04,2.92],[1.13,3.02],[1.3,2.98],[1.55,2.8]];function H_(i){let e=new rt,t=new rt,n=new rt,s=new L(0,1,0),r=o=>{if(o<=zi[0][0])return zi[0][1];for(let a=1;a<zi.length;a++)if(o<=zi[a][0]){let c=zi[a-1],l=zi[a];return c[1]+(l[1]-c[1])*((o-c[0])/(l[0]-c[0]))}return zi[zi.length-1][1]};for(let o of i.tracks){if(!/Hips\.quaternion$/.test(o.name))continue;let a=o.times,c=o.values;for(let l=0;l<a.length;l++){let h=l*4;e.set(c[h],c[h+1],c[h+2],c[h+3]),t.setFromAxisAngle(s,-r(a[l])),e.premultiply(t),l>0&&e.dot(n)<0&&e.set(-e.x,-e.y,-e.z,-e.w),n.copy(e),c[h]=e.x,c[h+1]=e.y,c[h+2]=e.z,c[h+3]=e.w}}return i}F.init=function(i,e){try{fs=i,Et=matchMedia("(pointer:coarse)").matches||/Android/i.test(navigator.userAgent),ei.start(Et),Yt=document.createElement("canvas"),Yt.style.cssText="position:fixed;z-index:1;display:none;pointer-events:none;background-repeat:repeat-x;background-color:#11141f",fs.parentNode.insertBefore(Yt,fs),fs.style.position="relative",fs.style.zIndex="2",Ct=new Fr({canvas:Yt,antialias:!Et,alpha:!0,powerPreference:"high-performance"}),Ct.setClearColor(0,0),Ct.outputColorSpace=Ye,Ct.toneMapping=il,Ct.toneMappingExposure=1.12,Ct.shadowMap.enabled=!0,Ct.shadowMap.type=nl,Le=new Or,Le.fog=new Ko(1119263,780,2200);{let n=new er(Ct),s=new Or;s.background=new we(791332);let r=(o,a,c,l,h,u,f,m)=>{let x=new Pe(new Qt(a,c),new lt({color:o,side:qt}));x.position.set(l,h,u),x.rotation.set(f||0,m||0,0),s.add(x)};r(16774620,18,8,0,16,-14,Math.PI*.35,0),r(14414591,18,8,0,16,14,-Math.PI*.35,0),r(5428991,12,6,-18,8,0,0,Math.PI*.5),r(10747719,12,6,18,8,0,0,-Math.PI*.5),r(1718301,36,36,0,-14,0,-Math.PI*.5,0),Le.environment=n.fromScene(s,.04).texture,n.dispose()}Zn=new Lt(2*Math.atan((un-Mi)/Gf)*180/Math.PI,Jn/(2*(un-Mi)),6,4e3),Zn.setViewOffset(Jn,2*(un-Mi),0,un-Mi-Mi,Jn,un),F.hemi=new ca(13952255,4210785,1.35),Le.add(F.hemi),dn=new cs(16775403,2.25),dn.castShadow=!0;let t=Et?1024:2048;dn.shadow.mapSize.set(t,t),Object.assign(dn.shadow.camera,{left:-330,right:330,top:330,bottom:-330,near:10,far:1200}),dn.shadow.bias=-4e-4,dn.shadow.normalBias=.25,Le.add(dn),Le.add(dn.target),F.rim=new cs(9426687,1.82),F.rim.position.set(0,145,-320),Le.add(F.rim),V_(e)}catch(t){F.failed=!0,F.err=String(t)}};function z_(i,e){let t=document.createElement("canvas");t.width=1024,t.height=512;let n=t.getContext("2d"),s="#10172c",r="#fff5db",o=["#28dada","#abef43","#ff8a32","#bb86ff","#ffcf43"][i]||"#28dada",a=["#9f5037","#ecad79","#643b36","#f2c499","#be7951","#683634","#d99566","#edb485"],c=(f,m,x,v,g)=>{n.fillStyle=g,n.fillRect(f,m,x,v)},l=(f,m,x,v,g)=>{n.fillStyle=g,n.beginPath(),n.ellipse(f,m,x,v,0,0,7),n.fill()},h=(f,m,x)=>{n.strokeStyle=x,n.lineWidth=m,n.beginPath();for(let[v,g]of f)n.lineTo(v,g);n.stroke()};n.lineJoin=n.lineCap="round";for(let f=0;f<8;f++)for(let m=0;m<4;m++){n.save(),n.translate(128*f,128*m);let x=[e[0].c1,e[1].c1,o,"#ed6a42","#5c55b4",e[0].c1,e[1].c1,r][f],v=a[f],g=["#271829","#6a3428","#1b1726","#482541","#e4ab44","#10172c","#332539","#fc814a"][f],d=14+f%3*3,E=(f+i)%5;for(let _ of[-1,1]){let y=64+_*10,p=y+_*(f%3+2);h([[y,88],[p,106],[p+_*2,119]],14,f%2?s:"#334566"),c(p-7,117,16,7,r);let b=m===2||m===1&&_===1,D=b?[64+_*36,10]:m===3?[64+_*6,57]:[64+_*22,82],S=[[64+_*d,61],[64+_*(b?32:28),b?38:73],D];h(S,14,s),h(S,10,x),l(...D,6,7,v)}if(c(62-d,52,2*d+4,44,s),c(64-d,53,2*d,38,x),f%3===0?(c(61,54,6,37,s),c(65-d,72,2*d-2,4,r)):f%3===1?h([[64-d,61],[63+d,82]],6,s):(c(56,65,16,12,r),c(60,68,8,6,s)),l(64,38,18,19,g),f%3===2)for(let _=-1;_<=1;_++)l(64+14*_,26+6*Math.abs(_),11,12,g);if(l(64,40,14,16,v),E===0&&(l(64,27,17,10,o),c(45,26,38,7,s)),E===1&&(l(64,26,17,8,x),c(48,28,42,5,r)),E===2&&(c(46,26,36,6,o),c(46,31,5,15,s)),E===3&&(l(64,17,8,8,g),c(49,29,30,4,o)),E===4)for(let _ of[46,76])c(_,31,7,15,o);f%2&&c(49,35,30,7,s);for(let _ of[56,69])c(_,36,4,5,f%2?o:s);if(l(64,48,5,m===2?5:2,s),c(60,46,8,2,r),f===7){h([[38,86],[16,11]],4,s);let _=m%2?5:-3;n.fillStyle=o,n.beginPath(),n.moveTo(17,6),n.lineTo(102,9+_),n.lineTo(90,22),n.lineTo(104,32+_),n.lineTo(22,34),n.fill(),n.font="900 21px Impact,sans-serif",n.fillStyle=s,n.fillText(["PIER 7","YARDS","FORGE","NIGHT","SKY"][i]||"7",29,26)}n.globalCompositeOperation="source-atop";let M=n.createLinearGradient(36,22,77,118);M.addColorStop(0,"rgba(255,233,189,.17)"),M.addColorStop(.45,"rgba(22,23,58,.06)"),M.addColorStop(1,"rgba(5,12,45,.52)"),c(0,0,128,128,M),n.restore()}let u=new Ht(t);return u.colorSpace=Ye,u}function k_(i){let e=new ua().copy(new Qt(1,1)),t=[],n=[];for(let a of i)t.push(a.x,a.y,a.z),n.push(a.design,a.size,a.phase,a.crew);e.setAttribute("seat",new qn(new Float32Array(t),3)),e.setAttribute("fan",new qn(new Float32Array(n),4)),e.instanceCount=i.length;let s={clock:{value:0},energy:{value:new Ne(.2,.2)},ballX:{value:600},near:{value:0},atlas:{value:null}},r=new Hn({uniforms:s,side:qt,vertexShader:`
 attribute vec3 seat;
 attribute vec4 fan;
 uniform float clock,ballX,near;
 uniform vec2 energy;
 varying vec2 cell;
 varying float shade;
 void main(){
   float wave=smoothstep(.64,.98,sin(clock*2.6-seat.x*.032+sign(seat.z)*1.4));
   float pulse=sin(clock*(5.+fan.z*.2)+fan.z);
   float side=seat.z<0.?energy.x:energy.y;
   float d=(seat.x-ballX)/90.;
   float close=exp(-d*d)*near*(abs(seat.z)<60.||seat.z>0.&&seat.z<620.?1.:.45);
   wave*=smoothstep(.12,.3,side);
   float cheer=side*(.63+fan.w*.38)+wave*.4+close*.42;
   float pose=cheer>.73?2.:(cheer>.48?1.:(pulse>.25?3.:0.));
   if(fan.x==7.)pose=step(0.,pulse);
   cell=vec2(fan.x+uv.x,3.-pose+uv.y)/vec2(8.,4.);
   shade=.73+fan.w*.19+wave*.13;
   vec4 center=modelViewMatrix*vec4(seat,1.);
   center.xy+=vec2(position.x+(.025*pulse)*uv.y,uv.y)*fan.y;
   center.y+=max(0.,pulse)*cheer*cheer*2.6+wave*.6-(1.-smoothstep(.0,.14,side))*1.1;
   // phones going off when it gets loud
   float pop=fract(sin(dot(seat.xz,vec2(12.98,78.23))+floor(clock*9.))*43758.5);
   shade+=step(.9965,pop)*step(.6,side)*5.;
   gl_Position=projectionMatrix*center;
 }`,fragmentShader:`
 varying vec2 cell;
 varying float shade;
 uniform sampler2D atlas;
 void main(){
  vec4 color=texture2D(atlas,cell);
  if(color.a<.4)discard;
  gl_FragColor=vec4(color.rgb*shade,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
 }`}),o=new Pe(e,r);return o.frustumCulled=!1,Le.add(o),(a,c)=>{if(o.visible=!a.solo,!o.visible)return;let l=a.mood?.k||0,h=l+"_"+a.teams.map(x=>x.c1).join("_");h!==F._cKey&&(s.atlas.value?.dispose(),s.atlas.value=z_(l,a.teams),F._cKey=h),s.clock.value=a.quietMotion?0:a.now*.001;let u=1-Math.exp(-c*5),f=s.energy.value,m=a.fan||[a.crowd??.2,a.crowd??.2];f.x+=(m[0]-f.x)*u,f.y+=(m[1]-f.y)*u,s.ballX.value+=((a.fanX??a.ball?.x??600)-s.ballX.value)*u,s.near.value+=((a.fanX!=null||a.replay?1:0)-s.near.value)*u}}function V_(i){F.tone=[],F.apron=[];let e=_=>(F.tone.push(_),_),t=F.FL=i.FL,n=F.FW=i.FW;ds=new It,ds.colorSpace=Ye,ds.anisotropy=8,ds.flipY=!1;let{fNorm:s,fRough:r}=(()=>{let y=document.createElement("canvas"),p=document.createElement("canvas");y.width=y.height=p.width=p.height=128;let b=y.getContext("2d"),D=p.getContext("2d"),S=b.createImageData(128,128),T=D.createImageData(128,128);for(let G=0;G<128;G++)for(let P=0;P<128;P++){let I=(G*128+P)*4,U=Math.sin(P*12.7+G*31.1)*43758.5453,O=U-Math.floor(U),W=Math.sin(P*27.3+G*11.9)*19371.13,V=W-Math.floor(W),K=(O-.5)*72,k=(V-.5)*72;S.data[I]=128+K,S.data[I+1]=128+k,S.data[I+2]=245,S.data[I+3]=255;let q=Math.round(182+(O-.5)*46+(P%16<8?-12:12));T.data[I]=T.data[I+1]=T.data[I+2]=q,T.data[I+3]=255}b.putImageData(S,0,0),D.putImageData(T,0,0);let A=new Ht(y),N=new Ht(p);return A.wrapS=A.wrapT=N.wrapS=N.wrapT=mn,A.repeat.set(34,18),N.repeat.set(34,18),{fNorm:A,fRough:N}})(),o=new Qt(t,n+24);o.rotateX(-Math.PI/2);let a=o.attributes.uv,c=o.attributes.position;for(let _=0;_<a.count;_++){let y=c.getX(_)+t/2,p=c.getZ(_)+(n+24)/2;a.setXY(_,p/(n+24),y/t)}va=new Pe(o,new vt({map:ds,normalMap:s,normalScale:new Ne(.35,.35),roughnessMap:r,roughness:.88,metalness:.02,envMapIntensity:.45})),va.position.set(t/2,0,n/2),va.receiveShadow=!0,Le.add(va);{let _=new vt({color:1782564,roughness:.92,metalness:0});F.apron.push(_);for(let y of[-22,n+22]){let p=new Pe(new Qt(t+60,24).rotateX(-Math.PI/2),_);p.position.set(t/2,-.08,y),p.receiveShadow=!0,Le.add(p)}}{let _=document.createElement("canvas");_.width=64,_.height=32;let y=_.getContext("2d"),p=y.createRadialGradient(32,16,3,32,16,30);p.addColorStop(0,"rgba(22,16,10,.62)"),p.addColorStop(.55,"rgba(28,22,14,.36)"),p.addColorStop(1,"rgba(22,16,10,0)"),y.fillStyle=p,y.fillRect(0,0,64,32);let b=new Ht(_);b.colorSpace=Ye;let D=new lt({map:b,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),S=new Qt(14,5.5);S.rotateX(-Math.PI/2),F._scuffs=[],F._scI=0;for(let T=0;T<(Et?28:56);T++){let A=new Pe(S,D);A.visible=!1,A.position.y=.16,Le.add(A),F._scuffs.push(A)}F.addScuff=(T,A,N,G)=>{if(!F._scuffs||!F._scuffs.length)return;let P=F._scuffs[F._scI++%F._scuffs.length];P.visible=!0,P.position.set(T,.16,A),P.rotation.y=-N;let I=G?1.55:.88;P.scale.set(I,1,G?1.2:.85)},F.clearScuffs=()=>{F._scuffs&&F._scuffs.forEach(T=>T.visible=!1),F._scI=0}}let l=document.createElement("canvas");l.width=l.height=256;{let _=l.getContext("2d");_.fillStyle="#262b3a",_.fillRect(0,0,256,256);for(let y=0;y<2600;y++){let p=30+Math.random()*26|0;_.fillStyle="rgb("+p+","+(p+4)+","+(p+14)+")",_.fillRect(Math.random()*256,Math.random()*256,2,2)}_.strokeStyle="rgba(255,210,58,.25)",_.lineWidth=3,_.setLineDash([22,18]),_.beginPath(),_.moveTo(0,128),_.lineTo(256,128),_.stroke()}let h=new Ht(l);h.colorSpace=Ye,h.wrapS=h.wrapT=mn,h.repeat.set(70,70),h.anisotropy=4;let u=new Pe(new Qt(6e3,6e3).rotateX(-Math.PI/2),e(new vt({map:h,roughness:1})));u.position.set(t/2,-.6,n/2),u.receiveShadow=!0,Le.add(u);{let _=new vt({color:5660794,roughness:.6,metalness:.4}),y=new lt({color:8227496,transparent:!0,opacity:.07,side:qt,depthWrite:!1}),p=document.createElement("canvas");p.width=p.height=64;{let A=p.getContext("2d"),N=A.createRadialGradient(32,32,2,32,32,32);N.addColorStop(0,"rgba(255,250,225,1)"),N.addColorStop(.35,"rgba(255,240,190,.42)"),N.addColorStop(1,"rgba(255,240,190,0)"),A.fillStyle=N,A.fillRect(0,0,64,64)}let b=new Ht(p);b.colorSpace=Ye;let D=new lt({color:16773840,transparent:!0,opacity:Et?.04:.065,blending:Xs,depthWrite:!1,side:qt}),S=new Br({map:b,color:16774358,transparent:!0,opacity:.82,blending:Xs,depthWrite:!1});F.beamMat=D,F.glowMat=S;let T=(A,N,G,P)=>{let I=new Pe(new gt(4,126,4),_);I.position.set(A,63,N),Le.add(I);let U=new Pe(new gt(24,6,10),new lt({color:16774876}));U.position.set(A,127,N),Le.add(U);let O=new Jo(S);O.position.set(A,127,N),O.scale.set(68,68,1),Le.add(O);let W=new Pe(new ia(84,210,12,1,!0),D),V=G-A,K=-127,k=P-N,q=Math.hypot(V,K,k)||1;W.position.set(A+V*.42,127+K*.42,N+k*.42),W.quaternion.setFromUnitVectors(new L(0,-1,0),new L(V/q,K/q,k/q)),Le.add(W)};for(let A of[-190,t+190]){let N=new Pe(new Qt(n+160,26).rotateY(Math.PI/2),y);N.position.set(A,13,n/2),Le.add(N);for(let G=0;G<=8;G++){let P=new Pe(new gt(2,28,2),_);P.position.set(A,14,n/2-(n+160)/2+G*(n+160)/8),Le.add(P)}for(let G of[-34,n+34])T(A+(A<0?-26:26),G,A<0?180:t-180,n/2)}for(let A of[t*.32,t*.68])for(let N of[-92,n+92])T(A,N,A,n/2)}{let _=(I,U=1,O=1)=>{let W=document.createElement("canvas");W.width=128,W.height=128,I(W.getContext("2d"),128);let V=new Ht(W);return V.colorSpace=Ye,V.wrapS=V.wrapT=mn,V.repeat.set(U,O),V},y=_((I,U)=>{I.fillStyle="#ccc",I.fillRect(0,0,U,U);for(let O=0;O<U;O+=8)I.fillStyle="#eee",I.fillRect(O,0,3,U),I.fillStyle="#888",I.fillRect(O+4,0,3,U);I.fillStyle="rgba(0,0,0,.22)",I.fillRect(0,0,U,10),I.fillRect(0,U-10,U,10)},2,1),p=_((I,U)=>{I.fillStyle="#998c7e",I.fillRect(0,0,U,U);for(let O=0;O<24;O++)I.fillStyle=O%2?"#6e6052":"#b5a695",I.fillRect(O*5.5,0,3,U)},1,2),b=_((I,U)=>{I.fillStyle="#a8a2a6",I.fillRect(0,0,U,U),I.strokeStyle="#5a5258",I.lineWidth=3,I.strokeRect(2,2,U-4,U-4),I.beginPath(),I.moveTo(0,U/2),I.lineTo(U,U/2),I.stroke(),I.fillStyle="#d8d2d6";for(let O=12;O<U;O+=24)for(let W of[10,U/2-10,U/2+10,U-10])I.fillRect(O,W,4,4)},2,3),D=(I,U,O)=>_((W,V)=>{W.fillStyle=I,W.fillRect(0,0,V,V);for(let K=6;K<V-6;K+=16)for(let k=6;k<V-6;k+=16){let q=Math.sin(K*17.3+k*31.7)*9999,z=q-Math.floor(q);W.fillStyle=z>.64?U:z>.48?O:"rgba(8,14,26,.85)",W.fillRect(k,K,10,10)}},2,4),S=D("#241e38","#c882ff","#3fe8f5"),T=D("#1a335c","#ffe08a","#7eeeff"),A=(I,U=.75,O=.2,W=0,V=0,K=null)=>new vt({color:I,roughness:U,metalness:O,emissive:W,emissiveIntensity:V,map:K,envMapIntensity:.85}),N=(I,U=1)=>new lt({color:I,transparent:U<1,opacity:U}),G=(I,U,O,W,V,K,k,q,z=0,X=0)=>{let se=new Pe(new gt(U,O,W),V);return se.position.set(K,k,q),z&&(se.rotation.y=z),X&&(se.rotation.z=X),I.add(se),se},P=(I,U,O,W,V,K,k,q,z)=>{let X=new Pe(new as(U,O,W,V),K);return X.position.set(k,q,z),I.add(X),X};F.dGroups=[0,1,2,3,4].map(()=>{let I=new ln;return I.visible=!1,Le.add(I),I}),F.dPulse=[];{let I=F.dGroups[0],U=A(15906089,.45,.4,0,0,b),O=A(2635338,.6,.45,0,0,b),W=N(16739130),V=[A(1684681,.62,.2,0,0,y),A(14703912,.65,.2,0,0,y),A(2575482,.65,.2,0,0,y),A(7782198,.62,.2,0,0,y)],K=(k,q,z)=>{G(I,12,175,12,U,k-20,88,q),G(I,12,175,12,U,k+20,88,q),G(I,56,12,12,O,k,122,q),G(I,56,12,12,O,k,172,q),G(I,14,12,155,U,k,180,q-z*48),G(I,16,18,16,O,k,168,q-z*102),F.dPulse.push({d:0,m:G(I,10,10,10,W,k,192,q-z*120)})};for(let k of[320,760,1080])K(k,-132,-1),K(k+90,n+132,1);for(let k of[-255,t+255])for(let q of[n*.25,n*.75])G(I,14,205,14,U,k,102,q-28),G(I,14,205,14,U,k,102,q+28),G(I,220,14,16,U,k+(k<0?60:-60),206,q);for(let k=0;k<5;k++){let q=160+k*220;G(I,104,38,40,V[k%4],q,78,-120),G(I,96,38,38,V[(k+1)%4],q+12,116,-122,.05),G(I,104,38,40,V[(k+2)%4],q+40,78,n+120),G(I,96,38,38,V[(k+3)%4],q+28,116,n+122,-.05)}}{let I=F.dGroups[1],U=A(5390384,.92,.02,0,0,p),O=A(2646319,.86,0),W=A(5015362,.86,0),V=A(5389612,.9,0,0,0,p),K=N(16770170),k=(q,z,X)=>{P(I,6*X,13*X,125*X,7,U,q,62*X,z),P(I,36*X,52*X,30*X,7,O,q,132*X,z),P(I,24*X,38*X,26*X,7,O,q+8*X,154*X,z-5*X);for(let se=0;se<4;se++)G(I,5*X,38*X,5*X,W,q+(se-1.5)*20*X,108*X,z+(se%2?18:-18)*X)};for(let q=0;q<6;q++){let z=100+q*210;k(z,-126-q%2*18,1.12+q%3*.12),k(z+70,n+126+q%2*18,1.1+q%3*.14)}for(let q of[-235,t+235])for(let z of[40,n*.33,n*.67,n-40])k(q,z,1.25);for(let q=0;q<6;q++){let z=130+q*190;for(let X of[-92,n+92])P(I,2.8,3.4,78,6,V,z,39,X),F.dPulse.push({d:1,m:G(I,10,14,10,K,z,84,X)})}}{let I=F.dGroups[2],U=A(3877938,.55,.55,0,0,b),O=A(6696994,.7,.35,0,0,b),W=N(16734751),V=N(16761402),K=(k,q,z)=>{P(I,18,26,z,10,U,k,z/2,q),P(I,21,21,14,10,W,k,z*.68,q),F.dPulse.push({d:2,m:P(I,19,19,18,10,V,k,z+6,q)})};for(let k of[220,520,820,1080])for(let q of[-132,n+132])K(k,q,172),G(I,160,12,18,O,k,112,q),G(I,48,14,22,W,k,86,q+(q<0?16:-16));for(let k of[-250,t+250])K(k,n*.2,210),K(k,n*.5,245),K(k,n*.8,210),G(I,36,18,n+160,O,k,138,n/2),G(I,46,28,220,W,k+(k<0?38:-38),14,n/2)}{let I=F.dGroups[3],U=A(16777215,.8,.12,2365757,.35,S),O=A(2630461,.5,.55,0,0,b),W=N(12610559),V=N(1696752),K=N(16731558);for(let q of[160,440,720,1e3])G(I,10,162,10,O,q,81,-118),G(I,10,162,10,O,q,81,n+118),G(I,12,10,n+244,O,q,160,n/2),F.dPulse.push({d:3,m:G(I,5,5,n+180,q%280?V:W,q,153,n/2)});[[-255,n*.22,200,W],[-255,n*.78,225,V],[t+255,n*.22,225,V],[t+255,n*.78,200,K],[280,-148,185,K],[620,-148,205,V],[920,-148,195,W],[320,n+148,195,V],[660,n+148,210,K],[960,n+148,185,W]].forEach(([q,z,X,se])=>{G(I,100,X,90,U,q,X/2,z),G(I,12,X*.55,14,se,q+(q<0?52:q>t?-52:0),X*.6,z+(z<0?48:z>n?-48:0))})}{let I=F.dGroups[4],U=A(16777215,.22,.68,1652843,.42,T),O=A(2770808,.35,.55,0,0,b),W=N(16765498),V=N(5957887);[[-285,n*.12,265,90],[-295,n*.5,330,104],[-285,n*.88,255,90],[t+285,n*.12,255,90],[t+295,n*.5,330,104],[t+285,n*.88,265,90],[200,-165,220,88],[480,-172,265,96],[780,-168,245,92],[1050,-165,230,88],[240,n+165,235,88],[540,n+172,270,96],[840,n+168,245,92],[1080,n+165,225,88]].forEach(([k,q,z,X],se)=>{G(I,X,z,X,U,k,z/2-10,q),G(I,X+6,8,X+6,se%2?V:W,k,z-12,q);for(let ue=1;ue<=3;ue++)G(I,X+3,4,X+3,ue%2?W:V,k,z*(ue*.22),q);G(I,X*.45,18,X*.45,O,k,z,q)});for(let k of[180,600,1020])for(let q of[-92,n+92])P(I,3.5,4.5,82,8,O,k,41,q),F.dPulse.push({d:4,m:G(I,13,13,13,W,k,88,q)})}F.dGroups[0].visible=!0}let f=_=>{let y=document.createElement("canvas");y.width=1024,y.height=64;let p=y.getContext("2d");for(let D=0;D<8;D++)p.fillStyle=D%2?"#1c3f86":"#2450a6",p.fillRect(D*128,0,128,64),p.fillStyle="rgba(255,255,255,.1)",p.fillRect(D*128,0,128,7),p.fillStyle="rgba(6,12,40,.4)",p.fillRect(D*128,54,128,10),p.fillRect(D*128,0,3,64);p.font="italic 900 30px Impact,Arial Black,sans-serif",p.textAlign="center",p.textBaseline="middle",p.lineWidth=7,p.lineJoin="round",p.strokeStyle="#0c1b48";for(let D=0;D<4;D++){let S=D%2?"NO WAY OUT":"BACKLOT 7";p.fillStyle=D%2?"#ffffff":_,p.strokeText(S,128+D*256,31),p.fillText(S,128+D*256,31)}let b=new Ht(y);return b.colorSpace=Ye,b.wrapS=mn,b.repeat.set(2,1),b};[[-9,1688529,"#19c3d1"],[n+9,10747719,"#a3ff47"]].forEach(([_,y,p])=>{let b=new Pe(new gt(t,30,5),e(new vt({map:f(p),roughness:.9})));b.position.set(t/2,15,_+(_<0?-2.5:2.5)),b.receiveShadow=!0,b.castShadow=!Et,Le.add(b);let D=new Pe(new gt(t,2.4,5.4),new lt({color:y}));D.position.set(t/2,30,_+(_<0?-2.5:2.5)),Le.add(D)}),F.endCaps=[0,t].map(_=>{let y=new Pe(new Qt(90,n+68).rotateX(-Math.PI/2),new vt({color:2304056,roughness:1}));y.position.set(_+(_?45:-45),-.1,n/2),y.receiveShadow=!0,Le.add(y);let p=new Pe(new gt(4,.5,n+24),new lt({color:16777215}));return p.position.set(_+(_?2:-2),.3,n/2),Le.add(p),p});{let _=U=>{let O=document.createElement("canvas");O.width=O.height=4;let W=O.getContext("2d");W.fillStyle=U,W.fillRect(0,0,4,4);let V=new Ht(O);return V.colorSpace=Ye,V},y=["#33456f","#3f5486"].map(U=>e(new vt({map:_(U),roughness:1}))),p=Et?4:7,b=Math.floor(t/(Et?13:9)),D=new vt({color:6714516,roughness:.45,metalness:.55});F.fans=[];for(let U of[0,1])for(let O=0;O<p;O++){let W=U?n+48+O*(Et?12:8):-48-O*(Et?12:8),V=26+O*(Et?10:7),K=new Pe(new gt(t+120,V,Et?12:8),y[O%2]);if(K.position.set(t/2,V/2-1,W),Le.add(K),O===0){let k=new Pe(new gt(t+100,1.2,1.2),D);k.position.set(t/2,V+3.2,W+(U?-4:4)),Le.add(k)}for(let k=0;k<b;k++){if(k%22===0||Math.random()<.065)continue;let q=-50+(k+O%2*.5)*(t+100)/b,z=(Math.floor(k/11)+U)%3===0,X=O===1&&k%14===4?7:z&&k%2===0?U:Math.floor(Math.random()*7);F.fans.push({x:q,y:V-1,z:W,crew:z?1:Math.random()*.6,design:X,phase:Math.random()*6.28,size:(O>3?12:14)+Math.random()*4})}}for(let U of[0,1])for(let O=-10;O<t+10;O+=Et?27:17)Math.random()<.16||F.fans.push({x:O+Math.random()*7,y:18.5+Math.random()*2,z:U?n+18+Math.random()*3:-18-Math.random()*3,crew:1,design:Math.random()<.62?U:Math.floor(Math.random()*7),phase:Math.random()*6.28,size:19+Math.random()*4});F.updateStands=k_(F.fans);let S=document.createElement("canvas");S.width=512,S.height=32;{let U=S.getContext("2d");U.fillStyle="#0a1020",U.fillRect(0,0,512,32),U.fillStyle="#a3ff47",U.fillRect(0,0,512,3),U.fillStyle="#19c3d1",U.fillRect(0,29,512,3),U.font='italic 900 18px Impact,"Arial Black",sans-serif',U.textAlign="center",U.textBaseline="middle",U.fillStyle="#ffffff",U.fillText("BACKLOT 7   \u2022   NIGHT LEAGUE   \u2022   NO FLAGS",256,17)}let T=new Ht(S);T.colorSpace=Ye,T.wrapS=mn,T.repeat.set(5,1);let A=new lt({map:T}),N=26+(p-1)*(Et?10:7)+12,G=48+(p-1)*(Et?12:8)+8;for(let U of[0,1]){let O=new Pe(new gt(t+110,7,2),A);O.position.set(t/2,N,U?n+G:-G),Le.add(O)}let P=new vt({color:16738842,emissive:16726784,emissiveIntensity:.28,roughness:.42,metalness:.05}),I=new vt({color:1119778,roughness:.85});for(let U of[100,t-100])for(let O of[2.5,n-2.5]){let W=new Pe(new gt(4.4,1.2,4.4),I);W.position.set(U,.6,O),Le.add(W);let V=new Pe(new gt(3.4,11.5,3.4),P);V.position.set(U,6.4,O),V.castShadow=!Et,Le.add(V)}}{let _=new vt({color:1778228,roughness:.5,metalness:.55}),y=new lt({color:10747719}),p=document.createElement("canvas");p.width=512,p.height=192;let b=p.getContext("2d"),D=new Ht(p);D.colorSpace=Ye,F._jCtx=b,F._jTex=D,F._jKey="",F.drawJumbo=T=>{let A=F._jCtx;if(!A)return;let N=A.createLinearGradient(0,0,0,192);N.addColorStop(0,"#080d1c"),N.addColorStop(1,"#141f3a"),A.fillStyle=N,A.fillRect(0,0,512,192),A.fillStyle="#a3ff47",A.fillRect(0,0,512,10),A.fillStyle="#19c3d1",A.fillRect(0,182,512,10),A.textAlign="center",A.textBaseline="middle",T?(A.fillStyle=T.c0||"#a3ff47",A.fillRect(14,22,196,68),A.fillStyle=T.c1||"#19c3d1",A.fillRect(302,22,196,68),A.fillStyle="#090d18",A.fillRect(156,22,54,68),A.fillRect(302,22,54,68),A.font='italic 900 22px Impact,"Arial Black",sans-serif',A.fillStyle="#080c16",A.fillText((T.n0||"HOME").slice(0,10),84,56),A.fillText((T.n1||"AWAY").slice(0,10),428,56),A.font='italic 900 44px Impact,"Arial Black",sans-serif',A.fillStyle="#ffffff",A.fillText(""+T.s0,183,57),A.fillText(""+T.s1,329,57),A.font='italic 900 26px Impact,"Arial Black",sans-serif',A.fillStyle="#ffd23a",A.fillText("VS",256,56),A.font='900 26px "Arial Black",sans-serif',A.fillStyle="#ffffff",A.fillText((T.q||"Q1")+"   "+(T.cl||""),256,122),A.font='900 22px "Arial Black",sans-serif',A.fillStyle="#a3ff47",A.fillText(T.dn||"BACKLOT 7  \u2022  LIVE",256,158)):(A.font='italic 900 66px Impact,"Arial Black",sans-serif',A.fillStyle="#ffffff",A.fillText("BACKLOT 7",256,74),A.font='900 30px "Arial Black",sans-serif',A.fillStyle="#a3ff47",A.fillText("NIGHT LEAGUE  \u2022  LIVE",256,140)),F._jTex.needsUpdate=!0},F.drawJumbo(null);let S=(T,A)=>{let N=new ln;N.position.set(T,0,n/2);for(let U of[-64,64]){let O=new Pe(new gt(8,108,8),_);O.position.set(0,54,U),N.add(O)}let G=new Pe(new gt(10,74,176),_);G.position.set(0,136,0),N.add(G);let P=new Pe(new gt(12,3.5,180),y);P.position.set(0,174,0),N.add(P);let I=new Pe(new Qt(164,62),new lt({map:D}));I.position.set(A*5.6,136,0),I.rotation.y=A>0?Math.PI/2:-Math.PI/2,N.add(I),Le.add(N)};S(-138,1),S(t+138,-1)}{let _=new vt({color:16765498,roughness:.35,metalness:.2});for(let y of[-34,t+34]){let p=y<0?1:-1,b=(D,S,T,A,N,G)=>{let P=new Pe(new gt(D,S,T),_);P.position.set(G??y,A,N),P.castShadow=!Et,Le.add(P)};b(4,6,10,3,n/2),b(3,36,3,18,n/2),b(8,3,3,36,n/2,y-p*-0),b(3,3,63,38,n/2),b(2.4,76,2.4,76,n/2-30),b(2.4,76,2.4,76,n/2+30)}}let m=_=>{let y=new Pe(new Qt(2.6,n).rotateX(-Math.PI/2),new lt({color:_,transparent:!0,opacity:.9,depthWrite:!1}));return y.position.y=.25,Le.add(y),y};if(ql=m(1688529),Yl=m(15138618),!Et){let y=new Float32Array(420),p=new Float32Array(420);for(let N=0;N<140;N++)y[N*3]=Math.random()*t,y[N*3+1]=8+Math.random()*115,y[N*3+2]=-40+Math.random()*(n+80),p[N*3]=Math.random()*6.28,p[N*3+1]=.6+Math.random()*.9,p[N*3+2]=Math.random();let b=new Rt;b.setAttribute("position",new ot(y,3));let D=document.createElement("canvas");D.width=D.height=32;{let N=D.getContext("2d"),G=N.createRadialGradient(16,16,1,16,16,15);G.addColorStop(0,"rgba(255,255,255,1)"),G.addColorStop(.45,"rgba(255,255,255,.45)"),G.addColorStop(1,"rgba(255,255,255,0)"),N.fillStyle=G,N.fillRect(0,0,32,32)}let S=new Ht(D);S.colorSpace=Ye;let T=new os({map:S,size:5.5,color:10217727,transparent:!0,opacity:.48,blending:Xs,depthWrite:!1}),A=new ir(b,T);A.frustumCulled=!1,Le.add(A),F.atmo={pts:A,mat:T,pos:y,seed:p,N:140,cfg:[{col:10217727,sz:4.8,op:.38,vx:10,vy:-18,sw:6},{col:14090076,sz:6.2,op:.62,vx:4,vy:2,sw:14},{col:16743209,sz:6,op:.72,vx:6,vy:24,sw:12},{col:13138687,sz:5.2,op:.52,vx:-5,vy:5,sw:10},{col:16770186,sz:5.4,op:.46,vx:3,vy:4,sw:8}]}}{let _=document.createElement("canvas");_.width=_.height=64;let y=_.getContext("2d"),p=y.createRadialGradient(32,32,4,32,32,30);p.addColorStop(0,"rgba(0,0,0,.55)"),p.addColorStop(.6,"rgba(0,0,0,.22)"),p.addColorStop(1,"rgba(0,0,0,0)"),y.fillStyle=p,y.fillRect(0,0,64,64),F._shTex=new Ht(_),F._shMat=new lt({map:F._shTex,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1})}{let _=new sa(1,22,14),y=_.attributes.position;for(let D=0;D<y.count;D++){let S=y.getX(D),T=y.getY(D),A=y.getZ(D),N=Math.min(1,Math.abs(S)),G=1-N*N*.18;y.setXYZ(D,S,T*G,A*G)}_.computeVertexNormals(),Re=new Pe(_,new vt({color:9325084,roughness:.44,metalness:.06,envMapIntensity:1.05})),Re.scale.set(1.76,1.04,1.04),Re.castShadow=!0,Le.add(Re);let p=new lt({color:16316144}),b=new Pe(new gt(.64,.05,.07),p);b.position.y=.99,Re.add(b);for(let D=-2;D<=2;D++){let S=new Pe(new gt(.055,.055,.26),p);S.position.set(D*.13,.985-Math.abs(D)*.008,0),Re.add(S)}for(let D of[-.56,.56]){let S=new Pe(new as(.76,.76,.11,16,1,!0),p);S.rotation.z=Math.PI/2,S.position.x=D,Re.add(S)}}vi=new Pe(new Qt(14,14).rotateX(-Math.PI/2),new lt({map:F._shTex,transparent:!0,opacity:.65,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2})),vi.position.y=.24,Le.add(vi),F._stageData=i.stage;let x=new _a,v=(_,y)=>{let p={scene:_.scene,run:_.animations[0],rest:{},clips:{}};_.scene.traverse(S=>{if(S.isBone&&(p.rest[S.name]=S.quaternion.clone()),S.isMesh&&(S.castShadow=!0,S.frustumCulled=!1,S.material&&(S.material.metalness=.14,S.material.roughness=.62,S.material.envMapIntensity=1.08,p.tex=S.material.map),S.isSkinnedMesh))try{$_(p,S,y)}catch{}}),_.scene.updateMatrixWorld(!0);let b=0,D=1e9;return _.scene.traverse(S=>{if(S.isBone){let T=S.getWorldPosition(new L).y;S.name==="head_end"&&(b=T,p.heY=S.position.y),/ToeBase/.test(S.name)&&(D=Math.min(D,T)),S.name==="Hips"&&(p.hipY=S.position.y,p.hipP=S.position.clone())}}),p.h=Math.max(.5,b-D),p};Ql=i.gear||null,i.detail&&i.detail.forEach((_,y)=>{let p=new Image,b=qf[y]=new It(p);b.flipY=!1,b.anisotropy=4,p.onload=()=>{b.needsUpdate=!0},p.src="data:image/webp;base64,"+_});let g=i.bodies||[i.base],d=i.bodies?1:0,E=g.length+Object.keys(i.clips).length,M=()=>{if(--E>0)return;let _=Ut[d];if(!_){F.failed=!0;return}Gi.run=_.run;for(let y in Gi)_.clips[y]=Gi[y];Ut.forEach((y,p)=>{if(!(!y||y===_)){y.clips.run=y.run;for(let b in Gi)b!=="run"&&(y.clips[b]=O_(Gi[b],_,y))}}),F.loadedClips=Object.keys(Gi),F.ready=!0};g.forEach((_,y)=>x.parse(gs(_),"",p=>{Ut[y]=v(p,y),M()},p=>{Ut[y]=null,M()}));for(let _ in i.clips)x.parse(gs(i.clips[_]),"",y=>{let p=B_(y.animations[0]);Gi[_]=_==="throw"?H_(p):p,M()},y=>M())}var wf=[[.71,.74,.37,.35],[.77,.81,.36,.36],[.8,.81,.39,.37],[.73,.76,.43,.37],[.65,.71,.38,.37],[.76,.78,.39,.38],[.73,.82,.4,.39],[.67,.71,.36,.33],[.66,.69,.37,.39],[.74,.68,.39,.32],[.66,.7,.37,.36],[.8,.82,.38,.36],[.68,.72,.38,.36]],xt=(i,e,t)=>{let n=Math.max(0,Math.min(1,(t-i)/(e-i)));return n*n*(3-2*n)};function G_(i,e,t){let n=e.geometry,s=n.attributes.position,r=n.attributes.skinIndex,o=n.attributes.skinWeight,a=e.skeleton,c=s.count,l=_=>a.bones.findIndex(y=>y.name===_),h=l("Head"),u=l("Hips"),f=l("Spine"),m=new Float32Array(c*2),x=new L,v=new L().setFromMatrixPosition(a.boneInverses[u].clone().invert()),g=1e9,d=-1e9;for(let _=0;_<c;_++)x.fromBufferAttribute(s,_).applyMatrix4(e.bindMatrix),g=Math.min(g,x.y),d=Math.max(d,x.y);let E=1.7/(d-g),M=(_,y,p)=>{if(p<=0)return;let b=[];for(let T=0;T<4;T++)b.push([r.getComponent(_,T),o.getComponent(_,T)*(1-p)]);b.sort((T,A)=>A[1]-T[1]),b[3]=[y,0];let D=0;for(let T=0;T<3;T++)D+=b[T][1];let S=D>0?(1-p)/D:0;for(let T=0;T<3;T++)b[T][1]*=S;b[3][1]=1-(b[0][1]+b[1][1]+b[2][1]),b.sort((T,A)=>A[1]-T[1]);for(let T=0;T<4;T++)r.setComponent(_,T,b[T][0]),o.setComponent(_,T,b[T][1])};for(let _=0;_<c;_++){x.fromBufferAttribute(s,_).applyMatrix4(e.bindMatrix);let y=Math.abs(x.x-v.x)*E,p=(x.y-g)*E,b=(v.z-x.z)*E,D=0,S=0;for(let T=0;T<4;T++)r.getComponent(_,T)===h&&(S+=o.getComponent(_,T));if(S>.5&&(t===0?D=xt(.07,.17,y):t===1?D=xt(.09,.19,y):t===5?D=y>.07?xt(1.58,1.7,p)*1.2:0:t===7?D=Math.max(xt(.08,.21,y),xt(1.55,1.7,p)):t===10?D=xt(1.58,1.7,p)*xt(.05,.09,y)*.7:t===11?D=xt(1.56,1.7,p)*xt(.05,.09,y)*.7:t===12?D=xt(1.44,1.7,p)*xt(.05,.12,y)*1.2:t===8&&(D=Math.max(xt(.12,.3,y)*xt(1.36,1.46,p),y<.12?xt(1.56,1.66,p):0))),t===6&&y<.12&&p<1.02){let T=xt(.13,.21,b);M(_,u,T),m[2*_+1]=Math.pow(xt(.16,.85,b),1.3)*2.2}if(t===10&&S<.5&&p<.98&&p>.2){let T=p<.78?b>.13||y>.26&&b>.08?1:0:xt(.09,.13,b);T>0&&(M(_,u,T),m[2*_+1]=Math.pow(xt(.1,.24,b+Math.max(0,.75-p)*.25),1.3)*1.9)}if(t===12&&S<.5&&p<.62){let T=xt(.115,.15,b);T>0&&(M(_,u,T),m[2*_+1]=Math.pow(xt(.14,.55,b),1.2)*2.1)}if(t===8&&p>1.08&&p<1.5&&S<.5){let T=Math.max(xt(.088,.108,b),xt(.235,.25,y)*xt(.055,.075,b)*(p>1.12?1:0));M(_,f,T),m[2*_+1]=T*xt(.1,.5,y)*1.5}m[2*_]=D}(t===10||t===12)&&(n.userData.tip=Y_(s,m)),r.needsUpdate=o.needsUpdate=!0,n.setAttribute("flop",new ot(m,2))}var W_={6:"Hips",8:"Spine",10:"Hips",12:"Hips"},X_=[1,1,0,0,0,1,1,1,1,0,1,1,1],Ma={6:1,10:1,12:1},cr=new L,Ua=new Fe,q_=new We;function Y_(i,e){let t=0;for(let l=0;l<i.count;l++)t=Math.max(t,e[2*l+1]);let n=new L,s=[],r=new L,o=[],a=0;for(let l=0;l<i.count;l++){let h=e[2*l+1];h<t*.25||(r.fromBufferAttribute(i,l),h>t*.9&&(n.add(r),a++),o.push(Object.assign(r.clone(),{f:h})))}n.divideScalar(a||1);let c=Math.max(1,Math.floor(o.length/70));for(let l=0;l<o.length;l+=c)s.push(o[l]);return o.length?{c:n,pts:s,f:t}:null}var ba=new L,ki=new L,Z_=new L;function K_(i,e,t,n,s){if(!t||(/^(idle|run)/.test(e.clip)&&!e.rag&&(i.hy=i.hy?i.hy+(n-i.hy)*.15:n),!i.hy))return;let r=Math.min(1,Math.max(0,(i.hy*.82-n)/(i.hy*.3)));i.tdn=(i.tdn||0)+(r-(i.tdn||0))*Math.min(1,s*14),ba.copy(t.c).applyMatrix4(Ua);let o=1e9;for(let v of t.pts)v.wy=ki.copy(v).applyMatrix4(Ua).y,v.f>t.f*.9&&(o=Math.min(o,v.wy));let a=ba.y-o;ki.copy(ba).sub(Z_.set(i.bn.Hips.matrixWorld.elements[12],n,i.bn.Hips.matrixWorld.elements[14]));let c=ki.length(),l=Math.max(a+.5,Math.min(ba.y,n+1.2))-n,h=ki.x,u=ki.z,f=Math.hypot(h,u);if(f<c*.35){let v=i.bn.Hips.matrixWorld.elements,g=Math.hypot(v[4],v[6])||1;h-=v[4]/g*c*.5,u-=v[6]/g*c*.5,f=Math.hypot(h,u)||1}let m=Math.sqrt(Math.max(0,c*c-l*l));nn.x+=(h/f*m-ki.x)/t.f*i.tdn,nn.z+=(u/f*m-ki.z)/t.f*i.tdn,nn.y=nn.y*(1-i.tdn)+(l-ki.y)/t.f*i.tdn;let x=0;for(let v of t.pts)x=Math.max(x,(.3-v.wy)/v.f-nn.y);nn.y+=x}function J_(i,e,t,n){if(!(i.mats.length&&i.mats[0].userData.kitU))return;i.blT=(i.blT==null?Math.random()*4:i.blT)-n,i.blT<-.17&&(i.blT=1.4+Math.random()*3.6);let r=/^(knock|bighit)/.test(e.clip),o=/^(rocked|stumble|fall|sitfall|getup|trip)/.test(e.clip),a=Math.max(i.blT<0?Math.sin(Math.min(1,-i.blT/.17)*Math.PI)*1.15:0,r?1.1:o?.42:0);i.lidv=(i.lidv||0)+(a-(i.lidv||0))*Math.min(1,n*38),F._lid!=null&&(i.lidv=F._lid);for(let l of i.mats)l.userData.kitU&&(l.userData.kitU.blink.value=i.lidv<.03?0:i.lidv);if(!X_[i.bi])return;let c=Math.min(.033,Math.max(.001,n));i.swT=(i.swT||0)+c,i.sk3||(i.sk3=[],i.o.traverse(l=>{l.isSkinnedMesh&&i.sk3.push(l)})),i.root.updateMatrixWorld(!0);for(let l of["Head",W_[i.bi]]){let h=l&&i.bn[l];if(!h)continue;let u=l==="Head",f=(i.soft=i.soft||{})[l]||(i.soft[l]={p:new L,u:new L,x:new L,v:new L,cold:1});cr.setFromMatrixPosition(h.matrixWorld),u&&cr.addScaledVector(yi.setFromMatrixColumn(h.matrixWorld,1).normalize(),4),(f.cold||t.repReset||cr.distanceToSquared(f.p)>900)&&(f.p.copy(cr),f.u.set(0,0,0),f.x.set(0,0,0),f.v.set(0,0,0),f.cold=0),$n.copy(cr).sub(f.p).divideScalar(c),f.p.copy(cr),Na.copy($n).sub(f.u),f.u.copy($n);let m=u?260:Ma[i.bi]?46:120,x=u?11:Ma[i.bi]?5.5:9,v=u?2.6:Ma[i.bi]?4.2:3;f.v.addScaledVector(Na,u?-.55:-.5).addScaledVector(f.x,-m*c).multiplyScalar(Math.exp(-x*c)),f.v.y-=0,f.x.addScaledVector(f.v,c);let g=f.x.length();g>v&&(f.x.multiplyScalar(v/g),f.v.multiplyScalar(.6)),nn.copy(f.x);let d=Math.min(1,(e.speed||0)/140),E=i.sk3[0],M=E.skeleton.bones.indexOf(h);Ua.copy(h.matrixWorld).multiply(E.skeleton.boneInverses[M]).multiply(E.bindMatrix),Ma[i.bi]&&!u&&(Kn.setFromMatrixColumn(h.matrixWorld,0).normalize(),nn.addScaledVector(Kn,Math.sin(i.swT*(2.1+d*5)+i.ph)*(1.5+d*.6)),nn.y+=(.3+Math.sin(i.swT*1.3)*.25)*(1-(i.tdn||0))),!u&&(i.bi===10||i.bi===12)&&K_(i,e,E.geometry.userData.tip,h.matrixWorld.elements[13],c),i.bi===8&&!u&&(nn.y+=Math.sin(i.swT*(3+d*15)+i.ph)*(.75+d*1.1)),u||(i.swW=i.swW||new L).copy(nn),nn.applyMatrix3(q_.setFromMatrix4(Ua).invert());for(let _ of i.mats)_.userData.kitU&&_.userData.kitU[u?"swH":"swB"].value.copy(nn)}}function $_(i,e,t){G_(i,e,t);let n=e.geometry,s=n.attributes.position,r=n.attributes.skinIndex,o=n.attributes.skinWeight,a=e.skeleton;if(!s||!r||!o||!a)return;let c=i.R={},l=i.F={},h=new L,u=new Int16Array(s.count),f=new Float32Array(s.count);for(let P=0;P<s.count;P++){let I=0,U=-1;for(let V=0;V<4;V++){let K=o.getComponent(P,V);K>U&&(U=K,I=r.getComponent(P,V))}let O=a.bones[I];if(!O){u[P]=-1;continue}let W=O.name;h.fromBufferAttribute(s,P).applyMatrix4(e.bindMatrix),h.applyMatrix4(a.boneInverses[I]),u[P]=I,f[P]=h.y,!(U<.5)&&(c[W]=c[W]||[]).push(h.x,h.y,h.z)}let m={};a.bones.forEach(P=>{let I=P.children.find(U=>U.isBone);m[P.name]=I?Math.max(1,I.position.y):10}),i.geo={uv:n.attributes.uv,idx:n.index,vb:u,vy:f,names:a.bones.map(P=>P.name),len:m},a.bones.forEach((P,I)=>{let U=new Fe().multiplyMatrices(a.boneInverses[I],e.bindMatrix);l[P.name]=new L(0,0,1).transformDirection(U)});let x=new Float32Array(s.count*2),v=new Float32Array(s.count*3),g=P=>new L().setFromMatrixPosition(a.boneInverses[a.bones.findIndex(I=>I.name===P)].clone().invert()),d=["Left","Right"].map(P=>g(P+"Arm")),E=["Left","Right"].map(P=>g(P+"ForeArm")),M=["Left","Right"].map(P=>g(P+"Hand")),_=d[0].clone().lerp(d[1],.5),y=_.y-g("Hips").y,p=Math.min(y*.94,d[0].distanceTo(d[1])*.75),b=wf[t]||wf[1],D=new L;for(let P=0;P<s.count;P++){let I=i.geo.names[u[P]]||"";h.fromBufferAttribute(s,P).applyMatrix4(e.bindMatrix);let U=(h.z-_.z)/y-(t===9?.065:0),O=U<0?1:0,W=(h.x-_.x)/p,V=(h.y-_.y)/y+b[2+O];if(v[3*P]=W*(1+(t===3?.23:.18)*Math.min(.25,W*W))/b[O],v[3*P+1]=(V-(O?.055:.12)*W*W)*(O?1.44:1.32)/b[O],v[3*P+2]=U,!/^(Left|Right)(ForeArm|Arm|Hand)/.test(I))continue;let K=I.startsWith("Right")?1:0,k=(X,se)=>(D.subVectors(se,X),(h.dot(D)-X.dot(D))/D.lengthSq()),q=k(d[K],E[K]),z=k(E[K],M[K]);x[2*P+K]=q+z<1?Math.min(1,q):Math.max(1,1+z)}n.setAttribute("armCoord",new ot(x,2)),n.setAttribute("bib",new ot(v,3));let S=m.RightForeArm||10,T=Ia(i,"RightForeArm",S*.18,S*.78,.9,S*.24);i.faRatio=Math.max(.16,Math.min(.44,T.r/S));let A=a.bones.findIndex(P=>P.name==="RightHand"),N=a.bones.findIndex(P=>P.name==="LeftHand"),G=a.bones.find(P=>P.name==="Hips");if(A>=0&&N>=0&&G){let P=new L;G.getWorldPosition(P);let I=(U,O)=>{let W=a.boneInverses[U],V=new Fe().multiplyMatrices(W,e.bindMatrix),K=V.clone().invert(),k=new L;a.bones[U].getWorldPosition(k);let q=new L(P.x-k.x,0,0);q.lengthSq()<1e-5&&q.set(O?1:-1,0,0),q.normalize();let z=q.clone().transformDirection(V);z.y=0,z.lengthSq()<1e-5&&z.set(O?-1:1,0,0),z.normalize();let X=new L(0,1,0).cross(z).normalize();O?i.palmR=z.clone():i.palmL=z.clone();let se=1,ue=0,fe=0,be=0,j=new L;for(let ye=0;ye<s.count;ye++){let R=0;for(let w=0;w<4;w++)r.getComponent(ye,w)===U&&(R+=o.getComponent(ye,w));R<.35||(j.fromBufferAttribute(s,ye).applyMatrix4(V),j.y>se&&(se=j.y),j.y>0&&j.y<se*.5&&(ue+=j.x,fe+=j.z,be++))}let te=be?ue/be:0,ee=be?fe/be:0,B=se*.38,Me=se*.64,de=new Float32Array(s.count*3),Se=new L,ae=new L,tt=(ye,R,w)=>{let Z=ye.x-te,ne=ye.y-R,ie=ye.z-ee,oe=Z*z.x+ie*z.z,pe=Z*X.x+ie*X.z,ce=Math.cos(w),_e=Math.sin(w),Te=ne*ce-oe*_e,Ie=ne*_e+oe*ce;ye.set(te+z.x*Ie+X.x*pe,R+Te,ee+z.z*Ie+X.z*pe)};for(let ye=0;ye<s.count;ye++){let R=0;for(let pe=0;pe<4;pe++)r.getComponent(ye,pe)===U&&(R+=o.getComponent(ye,pe));if(R<.05||(Se.fromBufferAttribute(s,ye),ae.copy(Se).applyMatrix4(V),ae.y<=B))continue;let w=Math.min(1,(ae.y-B)/(se-B)),Z=ae.x-te,ne=ae.z-ee,ie=Z*X.x+ne*X.z,oe=ie*.34*w;if(ae.x-=X.x*oe,ae.z-=X.z*oe,ae.y>Me){let pe=Math.min(1,(ae.y-Me)/(se-Me));tt(ae,Me,.96*(.35+.65*pe))}tt(ae,B,.78*(.25+.75*w)),ae.applyMatrix4(K),de[ye*3]=(ae.x-Se.x)*R,de[ye*3+1]=(ae.y-Se.y)*R,de[ye*3+2]=(ae.z-Se.z)*R}return new yt(de,3)};n.morphTargetsRelative=!0,n.morphAttributes.position=[I(A,!0),I(N,!1)],e.updateMorphTargets()}}function Ia(i,e,t,n,s,r){let o=i.R&&i.R[e],a={cx:0,cz:0,r,n:0,y0:t,y1:n};if(!o)return a;let c=[],l=[];for(let f=0;f<o.length;f+=3)o[f+1]>=t&&o[f+1]<=n&&(c.push(o[f]),l.push(o[f+2]));if(c.length<8)return a;let h=f=>{let m=f.slice().sort((x,v)=>x-v);return(m[Math.floor(m.length*.08)]+m[Math.floor(m.length*.92)])/2};a.cx=h(c),a.cz=h(l);let u=c.map((f,m)=>Math.hypot(f-a.cx,l[m]-a.cz)).sort((f,m)=>f-m);return a.r=u[Math.floor((u.length-1)*s)],a.n=c.length,a}function j_(i,e){if(i.rm&&i.rm.N===e)return i.rm;let t=i.geo;if(!t||!t.uv)return null;let n=new Uint8Array(e*e),s=new Uint8Array(e*e),r=t.uv,o=t.idx,a=(o?o.count:r.count)/3,c=i.tex&&i.tex.flipY,l=d=>{let E=t.names[t.vb[d]]||"",M=t.vy[d]/(t.len[E]||10),_=0;return E==="Hips"||E==="LeftUpLeg"||E==="RightUpLeg"?_=1:/Foot|ToeBase/.test(E)?_=E[0]==="L"?2:3:E==="LeftForeArm"?_=4:E==="RightForeArm"?_=5:E==="LeftArm"?_=6:E==="RightArm"?_=7:E==="LeftLeg"?_=8:E==="RightLeg"&&(_=9),[_,Math.max(0,Math.min(255,Math.round(M*200)))]};for(let d=0;d<a;d++){let E=o?o.getX(d*3):d*3,M=o?o.getX(d*3+1):d*3+1,_=o?o.getX(d*3+2):d*3+2,y=l(E),p=l(M),b=l(_),D=y[0]===p[0]||y[0]===b[0]?y[0]:p[0]===b[0]?p[0]:0;if(!D)continue;let S=k=>(c?1-k:k)*e,T=r.getX(E)*e,A=S(r.getY(E)),N=r.getX(M)*e,G=S(r.getY(M)),P=r.getX(_)*e,I=S(r.getY(_)),U=(G-I)*(T-P)+(P-N)*(A-I);if(Math.abs(U)<1e-6)continue;let O=Math.max(0,Math.floor(Math.min(T,N,P))-1),W=Math.min(e-1,Math.ceil(Math.max(T,N,P))+1),V=Math.max(0,Math.floor(Math.min(A,G,I))-1),K=Math.min(e-1,Math.ceil(Math.max(A,G,I))+1);for(let k=V;k<=K;k++)for(let q=O;q<=W;q++){let z=q+.5,X=k+.5,se=((G-I)*(z-P)+(P-N)*(X-I))/U,ue=((I-A)*(z-P)+(T-P)*(X-I))/U,fe=1-se-ue,be=-.6/Math.sqrt(Math.abs(U));if(se<be*8||ue<be*8||fe<be*8)continue;let j=k*e+q;n[j]=D,s[j]=Math.max(0,Math.min(255,se*y[1]+ue*p[1]+fe*b[1]))}}let h=i.tex.image,u=document.createElement("canvas");u.width=u.height=e;let f=u.getContext("2d",{willReadFrequently:!0});f.drawImage(h,0,0,e,e);let m=f.getImageData(0,0,e,e).data,x=new Float64Array(10),v=new Float64Array(10);for(let d=0;d<e*e;d++){let E=n[d];if(!E)continue;let M=m[d*4],_=m[d*4+1],y=m[d*4+2],p=Math.max(M,_,y),b=Math.min(M,_,y);E<=3&&!((p-b)/(p||1)<.32||p<72)||(x[E]+=p,v[E]++)}let g=[];for(let d=0;d<10;d++)g[d]=v[d]?Math.max(24,x[d]/v[d]):60;return i.rm={N:e,reg:n,vv:s,avg:g}}function Q_(i){if(i.hf!==void 0)return i.hf;let e=i.R&&i.R.Head;if(!e||e.length<90)return i.hf=null;let t=e.length/3,n=[];for(let d=0;d<t;d++)n.push(e[d*3+1]);n.sort((d,E)=>d-E);let s=d=>n[Math.floor((t-1)*d)],r=(d,E,M,_,y)=>{let p=[];for(let b=0;b<t;b++){let D=e[b*3+1];D>=E&&D<=M&&(!y||y(e[b*3]))&&p.push(e[b*3+d])}return p.sort((b,D)=>b-D),p.length<6?null:[p[Math.floor((p.length-1)*_)],p[Math.floor((p.length-1)*(1-_))]]},o=i.heY||0;(!(o>0)||s(.5)>o*1.25||s(.2)>o)&&(o=s(.93));let a=s(.06),c=Math.max(6,o-a),l=r(0,a+c*.2,a+c*.5,.1)||[-8,8],h=(l[0]+l[1])/2,u=(l[1]-l[0])/2*1.1,f=d=>Math.abs(d-h)<u*1.15,m=r(2,o-c*.4,o-c*.08,.06,f)||r(2,a,o,.1,f)||[-8,8],x=r(0,o-c*.4,o-c*.08,.06,f)||l,v=(m[0]+m[1])/2,g=Math.max(4,((m[1]-m[0])/2+(x[1]-x[0])/2)/2);return i.hf={cx:h,cz:v,R:g,rx:(x[1]-x[0])/2,rz:(m[1]-m[0])/2,top:o,lo:a,H:c}}var Wf=i=>i?(i.shorts?"S"+i.shorts.c:"")+(i.shoes?"F"+i.shoes.c:"")+(i.sleeve?"A"+i.sleeve.c+(i.sleeve.side==null?2:i.sleeve.side)+(i.sleeve.full?1:0):"")+(i.legs?"L"+i.legs.c+(i.legs.side==null?2:i.legs.side):""):"",lr;function ey(){if(lr)return lr;let i=document.createElement("canvas");i.width=2560,i.height=384;let e=i.getContext("2d");e.scale(2,2);let t=["M48 32H80L94 46V146L80 160H48L34 146V46Z","M38 51L61 32H67V160M36 160H92","M34 55V46L48 32H80L94 46V78L34 118V160H94","M34 32H80L94 46V80L78 96H49M78 96L94 112V146L80 160H34","M45 32L32 94V109H97M83 32V160","M94 32H34V92H80L94 106V146L80 160H34","M89 32H48L34 46V146L48 160H80L94 146V109L80 95H34","M33 47V32H95V52L53 160","M48 32H80L94 46V82L80 96H48L34 82V46ZM48 96L34 110V146L48 160H80L94 146V110L80 96","M39 160H80L94 146V46L80 32H48L34 46V83L48 97H94"];e.lineJoin="bevel",e.lineCap="square";let n=e.createLinearGradient(0,16,0,176);return n.addColorStop(0,"#ffffff"),n.addColorStop(.58,"#f9fcff"),n.addColorStop(1,"#c3d6e8"),t.forEach(s=>{let r=new Path2D(s);for(let[o,a,c]of[[51,"#050b20",5],[48,"#101931",0],[35,"#7592ae",0],[29,n,0]])e.save(),e.translate(0,c),e.strokeStyle=a,e.lineWidth=o,e.stroke(r),e.restore();e.translate(128,0)}),lr=new Ht(i),lr.colorSpace=Ye,lr.anisotropy=4,lr}var Ql=null,Af={},Rf=new Map,kl=null;function ty(i,e,t){let n=i+e+t,s=Rf.get(n);if(s)return s;let r=Af[i];if(!r){let l=Ql[i],h=l.map(v=>new Int16Array(gs(v[0]))),u=l.map(v=>new Int8Array(gs(v[1]))),f=h[0].length+h[1].length,m=new Float32Array(f),x=new Float32Array(f);for(let v=0,g=0;v<2;g+=h[v].length,v++)for(let d=0;d<h[v].length;d++)m[g+d]=h[v][d]/1e4,x[g+d]=u[v][d]/127;r=Af[i]={p:new ot(m,3),r:new ot(x,3),n:f,cut:h[0].length}}let o=new Float32Array(r.n),a=new we(e),c=new we(t);for(let l=0;l<r.n;l+=3){let h=l<r.cut?a:c;o[l]=h.r,o[l+1]=h.g,o[l+2]=h.b}return s=new Rt,s.setAttribute("position",r.p),s.setAttribute("normal",r.r),s.setAttribute("color",new ot(o,3)),Rf.set(n,s),s}var Cf=i=>{let e=Wi(i.length===4?"#"+i[1]+i[1]+i[2]+i[2]+i[3]+i[3]:i);return e[0]*.3+e[1]*.6+e[2]*.1};function ny(i,e){if(i.gear&&i.gear.forEach(f=>{f.parent&&f.parent.remove(f)}),i.gear=[],!e||!Ql)return;let t=Ut[i.bi],n=i.bn,s=e.kit||{};kl||(kl=new vt({vertexColors:!0,roughness:.74,metalness:0,side:qt}));let r=f=>{let m=Cf(f),x=[s.c3||"#ffffff",s.c2||"#14161c"];return Math.abs(Cf(x[0])-m)>70?x[0]:x[1]},o=new L,a=new L,c=new L,l=new Fe,h=(f,m,x,v,g,d,E,M,_,y,p)=>{let b=new Pe(ty(m,x,r(x)),kl);return b.position.set(v,g,d),b.scale.set(E,M,_),c.copy(p||c.set(0,1,0)).normalize(),a.copy(y||a.set(0,0,1)),a.addScaledVector(c,-a.dot(c)).normalize(),o.crossVectors(c,a),l.makeBasis(o,c,a),b.quaternion.setFromRotationMatrix(l),b.castShadow=!0,f.add(b),i.gear.push(b),b},u=(f,m,x)=>{let v=n[f+m],g=n[f+x];return v&&g?{bone:v,L:g.position.y,n:f+m,f:t.F&&t.F[f+m]||new L(0,0,1)}:null};if(["Left","Right"].forEach((f,m)=>{let x=d=>d&&(d.side==null||d.side===2||d.side===m),v=u(f,"ForeArm","Hand"),g=u(f,"Arm","ForeArm");if(v&&x(e.band)){let d=Ia(t,v.n,v.L*.66,v.L*.94,.84,4);h(v.bone,"wrist",e.band.c,d.cx,v.L*.8,d.cz,d.r*1.04,v.L*.21,d.r*1.04,v.f)}if(v&&x(e.elbow)){let d=Ia(t,v.n,-v.L*.08,v.L*.2,.8,5);h(v.bone,"elbow",e.elbow.c,d.cx,v.L*.05,d.cz,d.r*1.06,v.L*.42,d.r*1.06,v.f)}if(g&&e.pads){let d=Ia(t,g.n,-4,g.L*.3,.8,7),E=Math.min(d.r,g.L*(i.bi===2?.54:.46)),M=new L(0,1,0).cross(g.f).multiplyScalar(m?1:-1).normalize();h(g.bone,"pad",e.pads.c,d.cx+M.x*E*.22,g.L*.02,d.cz+M.z*E*.22,E*1.12,E*.92,E*1.2,g.f,M.multiplyScalar(.9).add(new L(0,-1,0)))}}),e.head&&n.Head){let f=Q_(t);if(f){let m=e.head.k,x=f.H,v=t.F&&t.F.Head||new L(0,0,1),g=(f.rx+f.R)/2,d=(f.rz+f.R)/2,[E,M,_]=[[.25,1.2,0],[.2,1.3,0],[.12,1.25,.02],0,[.2,1.3,0],[.22,1.3,0],[.75,1.25,.05],[.12,1.15,0],[.22,1.3,0],[.12,1.2,0],[.12,1.2,0],[.42,1.02,.3],[.12,1.2,0]][i.bi]||[.1,1.15,0],y=f.cx-v.x*d*E,p=f.cz-v.z*d*E,b=f.top+x*_;if(m==="band")h(n.Head,"band",e.head.c,y,b-x*.3,p,g*1.04,f.R*1.03,d*M*1,v);else{let D=v.clone().multiplyScalar(m==="back"?-1:1);h(n.Head,"cap",e.head.c,y,b-x*.24,p,g*1.1,x*.24*1.25+1.5,d*M*1.04,D,new L(0,1,0).addScaledVector(v,-.12))}}}}var _i=(i,e)=>{let t=Math.sin(i*127.1+e*311.7)*43758.5453;return t-Math.floor(t)};function iy(i,e,t){if(i===1){let s=Math.floor(e/46),r=Math.floor(t/46),o=0;for(let a=-1;a<=1;a++)for(let c=-1;c<=1;c++){let l=(s+a+.5+(_i(s+a,r+c)-.5)*.7)*46,h=(r+c+.5+(_i(r+c+9,s+a)-.5)*.7)*46,u=46*(.2+.2*_i(s+a+3,r+c+5)),f=Math.hypot(e-l,t-h);f<u&&(o=Math.max(o,Math.min(1,(u-f)/3)))}return o}if(i===2){let n=Math.sin((t+22*Math.sin(e/43)+9*Math.sin(e/13))/10);return n>.35?Math.min(1,(n-.35)*5):0}if(i===3){let s=Math.floor(t/18),r=s%2*18/2,o=(Math.floor((e+r)/18)+.5)*18-r,a=(s+.5)*18,c=Math.hypot((e-o)/(18*.6),(t-a)/(18*.64));return c>.78?Math.min(1,(c-.78)*5)*.8:c<.35?-.25:0}if(i===4)return(.6*_i(Math.floor(e/2),Math.floor(t/9))+.4*_i(Math.floor(e/7),Math.floor(t/30)))*.75-.2;if(i===5){let n=(r,o,a)=>Math.sin(e/r+a+2.2*Math.sin(t/(o*1.7)+a))*Math.sin(t/o+a*1.3+2.2*Math.sin(e/(r*1.4))),s=n(31,27,0)+.6*n(17,19,2.1);return s>.42?Math.min(1,(s-.42)*7):s<-.62?-.35:0}if(i===6){let s=Math.floor(e/5),r=Math.floor(t/5),o=_i(s,r);return o>.8?.95:o<.12?-.6:0}if(i===7){let s=Math.floor(e/24),r=Math.floor(t/24),o=r%2*24/2,a=(Math.floor((e+o)/24)+.5)*24-o,c=(r+.5)*24,l=Math.hypot(e-a,t-c);return l<24*.26?Math.min(1,(24*.26-l)/2):0}if(i===8){let s=Math.floor(e/70),r=Math.floor(t/70),o=0;for(let a=-1;a<=1;a++)for(let c=-1;c<=1;c++){let l=_i(s+a+11,r+c+4);if(l<.45)continue;let h=(s+a+.5+(_i(s+a,r+c)-.5)*.8)*70,u=(r+c+.5+(_i(r+c+9,s+a)-.5)*.8)*70,f=Math.atan2(t-u,e-h),m=70*(.22+.14*l)*(1+.35*Math.sin(f*5+l*9)+.2*Math.sin(f*9+l*5)),x=Math.hypot(e-h,t-u);x<m&&(o=Math.max(o,Math.min(1,(m-x)/3)))}return o}return 0}var Pf=new Map;function Lf(i,e){let t=i+"_"+e,n=Pf.get(t);if(n)return n;n=new Float32Array(e*e);let s=1024/e;for(let r=0;r<e;r++)for(let o=0;o<e;o++)n[r*e+o]=iy(i,o*s,r*s);return Pf.set(t,n),n}function Wi(i){let e=parseInt(i.replace("#",""),16);return[e>>16&255,e>>8&255,e&255]}function sy(i,e,t,n,s,r,o,a){n=n||0,r=r||0;let c=Wf(a),l=i+e+t+n+(s||"")+r+(o||"")+c;if(xi.has(l)){let T=xi.get(l);return xi.delete(l),xi.set(l,T),T}let h=Ut[i].tex;if(xi.size>44){let T=xi.keys().next().value;xi.get(T).dispose(),xi.delete(T)}let u=h.image,f=Et?512:1024,m=document.createElement("canvas");m.width=m.height=f;let x=m.getContext("2d",{willReadFrequently:!0});x.drawImage(u,0,0,f,f);let v=x.getImageData(0,0,f,f),g=v.data,d=Wi(e),E=Wi(t),M=Wi(s||"#0a0c14"),_=Wi(o||"#ffffff"),y=n?Lf(n,f):null,p=r?Lf(r,f):null,b=null,D=null;if(c){try{b=j_(Ut[i],f)}catch{b=null}if(b){D=[];let T=(A,N)=>A&&(A.side==null||A.side===2||A.side===N)?Wi(A.c):null;D[1]=a.shorts?Wi(a.shorts.c):null,D[2]=D[3]=a.shoes?Wi(a.shoes.c):null}}for(let T=0;T<g.length;T+=4){let A=g[T],N=g[T+1],G=g[T+2],P=Math.max(A,N,G),I=Math.min(A,N,G),U=P-I;if(b){let fe=T>>2,be=b.reg[fe],j=be&&D[be];if(j){let te=b.vv[fe]/200,ee;if(be<=3?ee=U/(P||1)<.32||P<72:ee=te>.1&&te<.92,ee){let B=Math.max(.5,Math.min(1.35,P/b.avg[be]));g[T]=Math.min(255,j[0]*B+10*(B-.5)),g[T+1]=Math.min(255,j[1]*B+10*(B-.5)),g[T+2]=Math.min(255,j[2]*B+10*(B-.5));continue}}}if(U<28||P<40)continue;let O;P===A?O=(N-G)/U%6:P===N?O=(G-A)/U+2:O=(A-N)/U+4,O*=60,O<0&&(O+=360);let W=U/P;if(W<.25)continue;let V=null,K=1;if(O>62&&O<140?(V=d,K=225):O>240&&O<320&&(V=E,K=150),!V)continue;let k=Math.min(1.5,P/K),q=Math.min(1,(W-.25)*4),z=V[0],X=V[1],se=V[2],ue=V===E?y:p;if(ue){let fe=ue[T>>2],be=V===E?M:_;fe>0?(z+=(be[0]-z)*fe,X+=(be[1]-X)*fe,se+=(be[2]-se)*fe):fe<0&&(z=Math.min(255,z*(1-fe)),X=Math.min(255,X*(1-fe)),se=Math.min(255,se*(1-fe)))}g[T]=A+(Math.min(255,z*k)-A)*q,g[T+1]=N+(Math.min(255,X*k)-N)*q,g[T+2]=G+(Math.min(255,se*k)-G)*q}x.putImageData(v,0,0);let S=new Ht(m);return S.colorSpace=Ye,S.flipY=h.flipY,S.anisotropy=4,xi.set(l,S),S}var Xf={value:new we(.5,.5,.5)},qf=[],Sa=null;function ry(i,e,t){let n=i.userData.kitU,s=e.gear||{},r=s.kit||{},o=r.c2||"#14161c",a=r.c3||"#ffffff";n.trimA.value.set(o),n.trimB.value.set(a),n.teamC.value.set(e.jersey),n.lid.value.set(t===5?"#c9590a":e.skin).multiplyScalar(.62);let c=s.legs,l=r.sock==null?.55:r.sock,h=u=>c&&(c.side==null||c.side===2||c.side===u);n.sockA.value.set(r.sc||a),n.sockB.value.set(r.ss||e.jersey),n.legC.value.set(c?c.c:"#fff"),n.sock.value.set(h(0)?2:l,h(1)?2:l,r.stripe==null?1:r.stripe,r.panel===0?0:1)}function oy(i,e,t,n){if(!i.userData.cuff){let r=i.userData.cuff={value:new L(3,3,0)};i.userData.digits={value:-1},i.userData.grime={value:0},i.userData.sweat={value:0},i.userData.bodyH={value:1},i.userData.ridge={value:n===6?1:0};let o=i.userData.cloth={value:new we};Sa||(Sa=new zr(new Uint8Array([0,0,255,255]),1,1),Sa.needsUpdate=!0);let a=()=>({value:new we}),c=i.userData.kitU={det:{value:qf[n]||Sa},trimA:a(),trimB:a(),teamC:a(),lid:a(),sockA:a(),sockB:a(),legC:a(),sock:{value:new at(.55,.55,1,1)},blink:{value:0},swH:{value:new L},swB:{value:new L}};i.onBeforeCompile=l=>{Object.assign(l.uniforms,c,{grime:i.userData.grime,sweat:i.userData.sweat,bodyH:i.userData.bodyH,cuff:r,cloth:o,digits:i.userData.digits,ridge:i.userData.ridge,numbers:{value:ey()},rimC:Xf}),l.vertexShader=`attribute vec2 flop; uniform vec3 swH,swB; attribute vec3 bib; varying vec3 kit; attribute vec2 armCoord; varying vec2 armV; varying vec3 rest; uniform float bodyH;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
rest=position/bodyH;transformed+=swH*flop.x+swB*flop.y;kit=bib;armV=armCoord;`),l.fragmentShader=`varying vec3 rest; uniform vec3 rimC; uniform float grime,sweat; float h3(vec3 p){return fract(sin(dot(p,vec3(12.98,78.23,37.72)))*43758.55);} float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
varying vec3 kit; uniform sampler2D numbers,det; uniform vec3 trimA,trimB,teamC,lid,sockA,sockB,legC; uniform vec4 sock; uniform float blink; float band(float d,float a,float b){float w=max(fwidth(d),.0015);return smoothstep(a-w,a+w,d)*(1.-smoothstep(b-w,b+w,d));} uniform float digits,ridge; varying vec2 armV; uniform vec3 cuff,cloth;
`+l.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
    vec4 dA=texture2D(det,vec2(vMapUv.x*.5,vMapUv.y)),dB=texture2D(det,vec2(vMapUv.x*.5+.5,vMapUv.y));
    float isJ=smoothstep(.4,.6,dB.g),isP=smoothstep(.4,.6,dB.b),isE=smoothstep(.3,.4,dB.r),isS=0.;
    { // cut and sewn: panels, trim, piping, stitching
      float into=(1.-dA.r)*.11,cl=max(isJ,isP),ln=dot(diffuseColor.rgb,vec3(.3,.6,.1));
      float shade=mix(1.,clamp(ln/max(dot(teamC,vec3(.3,.6,.1)),.02),.55,1.25),isJ);
      float pw=max(fwidth(dA.g),.02);
      float side=smoothstep(.5-pw,.5+pw,dA.g)*sock.w*cl,pipe=band(dA.g,.42,.5)*sock.w*cl;
      vec3 inA=mix(teamC,trimA,isJ);
      diffuseColor.rgb=mix(diffuseColor.rgb,inA*shade,side);
      diffuseColor.rgb=mix(diffuseColor.rgb,trimB*shade,pipe);
      float hem=cl*(1.-smoothstep(.0225,.0245,into)),line=cl*band(into,.0245,.031),stitch=cl*band(into,.036,.0385)*step(.45,fract(rest.x*90.+rest.y*90.+rest.z*90.));
      diffuseColor.rgb=mix(diffuseColor.rgb,inA*shade,hem*step(.02,cl));
      diffuseColor.rgb=mix(diffuseColor.rgb,trimB*shade,line);
      diffuseColor.rgb*=1.-.35*stitch;
      // socks and leg sleeves
      float sk=smoothstep(.85,.97,dA.r)*(1.-smoothstep(.1,.4,cl));
      float topH=rest.x>0.?sock.x:sock.y,full=step(1.5,topH);
      float sm=sk*(1.-smoothstep(topH-.012,topH+.012,dA.g));
      float sb=sock.z<.5?0.:sock.z<1.5?band(dA.g,topH-.17,topH-.11)+band(dA.g,topH-.29,topH-.23):band(dA.g,topH-.26,topH-.10);
      float rib=.93+.07*step(.5,fract(dA.g*46.));
      vec3 sc=mix(mix(sockA,sockB,clamp(sb,0.,1.))*rib,legC,full);
      diffuseColor.rgb=mix(diffuseColor.rgb,sc,sm);isS=sm;
      // yellow-green flecks in the eyes were being dyed with the jersey
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.86,.62,.03)*clamp(ln*1.6,.35,1.1),smoothstep(.3,.4,dB.r)*smoothstep(.93,.975,dot(normalize(diffuseColor.rgb+1e-4),normalize(teamC+1e-4))));
      // eyelids
      float hi=(dB.r-.4)/.6;
      float shut=isE*smoothstep(1.-blink-.06,1.-blink+.02,hi)*step(.02,blink);
      diffuseColor.rgb=mix(diffuseColor.rgb,lid,shut);isE*=1.-shut;
      // mesh weave, only close enough to see it
      vec2 wv=rest.xy*vec2(260.,220.);float far=max(fwidth(wv.x),fwidth(wv.y));
      if(far<1.2${Et?"&&false":""}){vec2 q=abs(fract(wv+vec2(floor(wv.y)*.5,0.))-.5);diffuseColor.rgb*=1.-.16*isJ*(1.-side)*(1.-smoothstep(.4,1.2,far))*(1.-smoothstep(.14,.26,length(q)));}
    }
    float front=step(0.,kit.z);
    float printLight=0.;
    vec2 uv=vec2(kit.x*mix(-1.,1.,front),kit.y)+.5;
    if(digits>=0. && abs(kit.z)>.025 && min(uv.x,uv.y)>0. && max(uv.x,uv.y)<1.){
      // Split Gator's back print around the dorsal ridge. A single
      // numeral occupies one panel so the full counter remains legible.
      float gap=(1.-front)*ridge;
      float digit=mod(digits,10.);
      if(digits>=10.){
        if(uv.x<.5)digit=floor(digits*.1);
        float left=floor(digits*.1);
        float right=mod(digits,10.);
        float kern=left==1.||right==1.?.036:0.;
        float dir=uv.x<.5?-1.:1.;
        uv.x=(fract(uv.x*2.)-.5+dir*(kern-gap*.136))*(1.+gap*.32)+.5;
      }else uv.x=(uv.x-.5+gap*.295)*(1.94+gap*.57)+.5;
      if(uv.x>0. && uv.x<1.){
        // Use continuous derivatives so switching atlas cells never blurs the inner edge.
        vec2 scale=vec2(.2,1.);
        vec4 ink=textureGrad(numbers,vec2((digit+uv.x)*.1,uv.y),dFdx(kit.xy)*scale,dFdy(kit.xy)*scale);
        diffuseColor.rgb=mix(diffuseColor.rgb,ink.rgb,ink.a);
        printLight=ink.a*smoothstep(.55,.97,ink.r);
      }
    }
    float edge=min(max(armV.x-cuff.x,armV.y-cuff.y),1.87-max(armV.x,armV.y));
    float seam=smoothstep(.006,.014,edge)*(1.-smoothstep(.032,.045,edge));
    diffuseColor.rgb=mix(diffuseColor.rgb,cloth*(1.+.55*seam),smoothstep(-.008,.008,edge));
    diffuseColor.rgb*=mix(1.,mix(.42,1.06,smoothstep(.12,.92,dA.b)),1.-isE);
    // turf and dirt build up with every trip to the ground
    float soil=0.;
    if(grime>.01){
      float smear=n3(rest*vec3(17.,10.,17.))*.6+n3(rest*vec3(52.,30.,52.))*.4;
      float line=mix(.80,.53,grime)-.09*smoothstep(.7,.15,rest.y);
      soil=smoothstep(line,line+.07,smear);
      vec3 mud=mix(vec3(.07,.19,.02),vec3(.21,.105,.035),smoothstep(.4,.6,n3(rest*6.+7.)));
      diffuseColor.rgb=mix(diffuseColor.rgb,mud,soil*.8);
    }`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(mix(mix(roughnessFactor,.78,isJ),.5,isP),.12,isE);roughnessFactor=mix(roughnessFactor,.85,isS);roughnessFactor=mix(roughnessFactor,mix(max(.3,roughnessFactor*.55),.95,soil),max(sweat*.7,soil));`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=vec3(.46)*printLight;
{float nv=1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.);float up=.45+.55*clamp(normal.y,0.,1.);totalEmissiveRadiance+=rimC*pow(nv,2.6)*up+diffuseColor.rgb*.07;}`)}}i.userData.digits.value=t==null?-1:Number(t)%100;let s=e?.full?.5:1.06;i.userData.cuff.value.set(!e||e.side===1?3:s,!e||e.side===0?3:s,0),e&&i.userData.cloth.value.set(e.c)}function ay(i,e){let t=i.t+"_"+i.i,n=fn.get(t),s=e.jersey+e.skin+(e.pat||0)+(e.pcol||"")+(e.jp||0)+(e.jc||"")+Wf(e.gear),r=Ut[e.body]?e.body:Ut[e.fb]?e.fb:Ut[1]?1:0;if(Ut[r]||(r=Ut.findIndex(Boolean)),n&&n.bi!==r&&(Le.remove(n.root),n.sh&&Le.remove(n.sh),fn.delete(t),n=null),!n){let c=Ut[r],l=c.clips,h=Sf(c.scene),u=new ln;u.add(h),u.userData.actor=!0,Le.add(u);let f=new da(h),m={};for(let M in l){let _=f.clipAction(l[M]);_.play(),_.setEffectiveWeight(M==="idle"?1:0),M==="idle"&&(_.time=Math.random()*l[M].duration),m[M]=_}let x=null,v=[],g=[],d={};h.traverse(M=>{M.isBone&&(d[M.name]=M),M.isBone&&M.name==="RightHand"&&(x=M),M.isMesh&&(M.material=M.material.clone(),v.push(M.material),M.isSkinnedMesh&&M.geometry&&M.geometry.morphAttributes&&M.geometry.morphAttributes.position&&(M.updateMorphTargets(),g.push(M)))});let E=F._shMat?new Pe(new Qt(18,18).rotateX(-Math.PI/2),F._shMat.clone()):null;E&&(E.position.y=.2,Le.add(E)),n={bi:r,bh:c.h,root:u,o:h,mixer:f,acts:m,hand:x,mats:v,meshes:g,bn:d,sh:E,hold:0,mode:"tuck",sig:"",w:{idle:1},ang:null,ph:Math.random()*5,lyaw:0,lpit:0,gR:.4,gL:.4},fn.set(t,n)}if(n.sig!==s){n.sig=s;let c=sy(n.bi,e.jersey,e.skin,e.pat,e.pcol,e.jp,e.jc,e.gear);n.mats.forEach(l=>{l.map=c,l.needsUpdate=!0})}let o=e.gear?e.gear.sig:"";n.gs!==o&&(n.gs=o,ny(n,e.gear));let a=e.num!=null?e.num+"_"+(e.jc2||""):"";n.ns!==a+s+o&&(n.ns=a+s+o,n.mats.forEach(c=>{oy(c,e.gear?.sleeve,e.num,r),ry(c,e,r)}));{let c=Math.round((e.grime||0)*50)/50;if(n.gm!==c||n.sw!==e.sweat){n.gm=c,n.sw=e.sweat;for(let l of n.mats)l.userData.grime&&(l.userData.grime.value=c,l.userData.sweat.value=e.sweat||0,l.userData.bodyH.value=l.userData.size||(l.userData.size=cy(n,l)))}}return n}function cy(i,e){let t=0;return i.o.traverse(n=>{if(!n.isMesh||!(Array.isArray(n.material)?n.material.includes(e):n.material===e))return;n.geometry.boundingBox||n.geometry.computeBoundingBox();let s=n.geometry.boundingBox;t=Math.max(t,s.max.x-s.min.x,s.max.y-s.min.y,s.max.z-s.min.z)}),t||1}var Da=(i,e)=>{let t=i-e;for(;t>Math.PI;)t-=2*Math.PI;for(;t<-Math.PI;)t+=2*Math.PI;return t},Tt=new L,Qe=new L,st=new L,kt=new L,pn=new rt,Vt=new rt,Un=new rt,En=new L,je=new L,St=new L,zt=new L,Ea=new Fe;function xe(i,e,t,n){i.updateWorldMatrix(!0,!1),e.updateWorldMatrix(!0,!1),i.getWorldPosition(Qe),e.getWorldPosition(st),st.sub(Qe).normalize(),kt.copy(t).normalize(),pn.setFromUnitVectors(st,kt),i.getWorldQuaternion(Vt),pn.multiply(Vt),i.parent.getWorldQuaternion(Un),Un.invert().multiply(pn),i.quaternion.slerp(Un,n),i.updateWorldMatrix(!1,!0)}var If={tuck:{ua:[-.2,.3,-.92],fa:[.78,-.38,.48]},ready:{ua:[.34,.22,-.86],fa:[.72,-.48,.34],lua:[.36,-.22,-.86],lfa:[.74,.5,.28]},cradle:{ua:[.36,.24,-.82],fa:[.76,-.46,.42],lua:[.36,-.24,-.82],lfa:[.76,.46,.42]},show:{ua:[.25,.55,.8],fa:[.2,.35,.92]}},ly=[.1,.15,.5,.8,.22,.5,.55,.1,.15,.6];function Yf(i,e,t,n){let s=i.bn,r=Math.cos(e),o=Math.sin(e);if(!t&&s.RightArm&&s.LeftArm){s.RightArm.getWorldPosition(Qe),s.LeftArm.getWorldPosition(st);let a=Qe.x-st.x,c=Qe.z-st.z,l=Math.hypot(a,c);if(l>.5){let h=c/l,u=-a/l;(n||h*r+u*o>-.2)&&(r=h,o=u)}}i.fx=r,i.fz=o}function hy(i,e,t,n,s,r,o,a){let c=i.bn;if(!c.RightArm||!c.RightForeArm||!c.RightHand)return;Yf(i,e,t==="ready"||t==="windup"||t==="release"||t==="follow",o);let h=i.fx,u=i.fz,f=ly[i.bi]||.2;if(t==="give"&&i.gv){let g=Math.hypot(i.gv[0],i.gv[1])||1,d=i.gv[0]/g,E=i.gv[1]/g;for(let M of["Right","Left"]){let _=c[M+"Arm"],y=c[M+"ForeArm"],p=c[M+"Hand"];!_||!y||!p||(xe(_,y,new L(d*.8+h*.35,-.12,E*.8+u*.35),n),xe(y,p,new L(d*.9+h*.3,-.02,E*.9+u*.3),n))}return}if(t==="reach"){let g=!1;if(c.Spine&&c.neck){c.Spine.getWorldPosition(Qe);let d=Re.position.x-Qe.x,E=Re.position.z-Qe.z,M=Math.hypot(d,E)||1,_=Math.atan2(E,d),y=Math.max(-.62,Math.min(.62,Da(_,e)));g=(d*h+E*u)/M>.25&&Re.position.y>Qe.y+3;let p=new rt().setFromAxisAngle(Tt.set(0,1,0),-y*n*(g?.58:.45));c.Spine.quaternion.multiply(p),c.Spine.updateWorldMatrix(!1,!0)}for(let d of["Right","Left"]){let E=c[d+"Arm"],M=c[d+"ForeArm"],_=c[d+"Hand"];if(!E||!M||!_||(E.getWorldPosition(Qe),kt.copy(Re.position).sub(Qe),kt.lengthSq()<.01))continue;let y=d==="Right"?1:-1;if(g){let p=kt.clone().normalize();xe(E,M,new L(h*.65-u*y*.24,.58,u*.65+h*y*.24),n),xe(M,_,p.add(new L(0,.35,0)).normalize(),n)}else{let p=kt.clone().normalize().add(new L(-u*y*.18,-.22,h*y*.18));xe(E,M,p,n),xe(M,_,kt.clone(),n)}}return}let m=g=>En.set(h*g[0]-u*g[1],g[2],u*g[0]+h*g[1]);if(t==="windup"){let g=Math.max(.2,Math.min(1,s||.65));xe(c.RightArm,c.RightForeArm,m([-.28*g,.66+f*.22,.38+.52*g]).clone(),n),xe(c.RightForeArm,c.RightHand,m([-.38*g,.08,.92]).clone(),n),c.LeftArm&&c.LeftForeArm&&c.LeftHand&&(xe(c.LeftArm,c.LeftForeArm,m([.68*g,-.28-f*.18,.22]).clone(),n),xe(c.LeftForeArm,c.LeftHand,m([.88*g,-.08,.32]).clone(),n));return}if(t==="release"){let g=Math.max(0,Math.min(1,r||0));xe(c.RightArm,c.RightForeArm,m([-.28+1.14*g,.66-.44*g,.86-.36*g]).clone(),n),xe(c.RightForeArm,c.RightHand,m([-.38+1.34*g,.08-.22*g,.92-.68*g]).clone(),n),c.LeftArm&&c.LeftForeArm&&c.LeftHand&&(xe(c.LeftArm,c.LeftForeArm,m([.68-.58*g,-.28-.14*g,.22-.52*g]).clone(),n),xe(c.LeftForeArm,c.LeftHand,m([.88-.62*g,-.08-.2*g,.32-.62*g]).clone(),n));return}if(t==="follow"){let g=Math.max(0,Math.min(1,r||0));xe(c.RightArm,c.RightForeArm,m([.86-.24*g,.22-.58*g,.5-.95*g]).clone(),n),xe(c.RightForeArm,c.RightHand,m([.96-.36*g,-.14-.46*g,.24-.88*g]).clone(),n),c.LeftArm&&c.LeftForeArm&&c.LeftHand&&(xe(c.LeftArm,c.LeftForeArm,m([.1,-.42,-.45]).clone(),n),xe(c.LeftForeArm,c.LeftHand,m([.26,-.28,-.45]).clone(),n));return}let x=If[t]||If.tuck,v=Ut[i.bi];if(!(a&&t==="tuck")){t==="tuck"&&c.RightShoulder&&v&&v.rest.RightShoulder&&(c.RightShoulder.quaternion.slerp(v.rest.RightShoulder,n*.88),c.RightShoulder.updateWorldMatrix(!1,!0));let g=0,d=0;if(t==="tuck"){let _=(i.w.sprint||0)>(i.w.run||0)?i.acts.sprint:i.acts.run,y=Math.min(1,(i.w.run||0)+(i.w.sprint||0));if(_&&y>.2){let p=_.time/(_.getClip().duration||1)*Math.PI*2;g=Math.sin(p)*.055*y,d=Math.cos(p*2)*.035*y}}let E=[x.ua[0]+g*.7,x.ua[1]+f*(t==="show"?.14:.22),x.ua[2]+d*.5],M=[x.fa[0]+g,x.fa[1]+f*(t==="tuck"?.1:0),x.fa[2]+d];if(t==="tuck"&&c.Hips&&c.neck){c.Hips.getWorldPosition(Qe),c.neck.getWorldPosition(st),st.sub(Qe).normalize();let _=Math.max(0,Math.min(.8,st.x*h+st.z*u));M[0]+=_*.35,M[1]+=_*.3,M[2]-=_*1.05}xe(c.RightArm,c.RightForeArm,m(E).clone(),n),xe(c.RightForeArm,c.RightHand,m(M).clone(),n)}if(t==="tuck"&&c.RightHand&&v&&v.rest.RightHand){if(c.RightHand.quaternion.slerp(v.rest.RightHand,n*.92),c.RightHand.updateWorldMatrix(!0,!1),v.palmR){c.RightForeArm.getWorldPosition(Qe),c.RightHand.getWorldPosition(st),je.copy(st).sub(Qe).normalize(),c.RightHand.getWorldQuaternion(Vt);let g=v.palmR.clone().applyQuaternion(Vt);g.addScaledVector(je,-g.dot(je));let d=-u,E=h,M=Tt.set(-d*.55,.84,-E*.55);if(M.addScaledVector(je,-M.dot(je)),g.lengthSq()>1e-4&&M.lengthSq()>1e-4){g.normalize(),M.normalize();let _=zt.crossVectors(g,M).dot(je),y=Math.max(-1,Math.min(1,g.dot(M))),p=Math.max(-1.6,Math.min(1.6,Math.atan2(_,y)));pn.setFromAxisAngle(je,p*n),pn.multiply(Vt),c.RightHand.parent.getWorldQuaternion(Un),Un.invert().multiply(pn),c.RightHand.quaternion.copy(Un)}}c.RightHand.updateWorldMatrix(!1,!0)}if(t==="tuck"&&!(i.pk==="stiff"&&i.pw>.15)&&c.LeftArm&&c.LeftForeArm&&c.LeftHand&&c.RightArm){c.RightArm.getWorldPosition(Qe),c.LeftArm.getWorldPosition(st);let g=(Qe.x+st.x)/2,d=(Qe.z+st.z)/2,E=-u,M=h;c.LeftHand.getWorldPosition(kt),(kt.x-g)*E+(kt.z-d)*M>-1.1&&(xe(c.LeftArm,c.LeftForeArm,m([.12,-.42-f*.22,-.86]).clone(),n*.78),xe(c.LeftForeArm,c.LeftHand,m([.76,-.18,.34]).clone(),n*.78))}if(x.lua&&c.LeftArm&&c.LeftForeArm&&c.LeftHand){let g=[x.lua[0],x.lua[1]-f*.22,x.lua[2]];xe(c.LeftArm,c.LeftForeArm,m(g).clone(),n),xe(c.LeftForeArm,c.LeftHand,m(x.lfa).clone(),n)}if((t==="ready"||t==="cradle")&&v&&v.palmR&&v.palmL&&c.RightHand&&c.LeftHand){let g=-u,d=h;for(let[E,M,_,y]of[[c.RightHand,c.RightForeArm,v.palmR,-1],[c.LeftHand,c.LeftForeArm,v.palmL,1]]){if(!E||!M||!v.rest[E.name])continue;E.quaternion.slerp(v.rest[E.name],n*.88),E.updateWorldMatrix(!0,!1),M.getWorldPosition(Qe),E.getWorldPosition(st),je.copy(st).sub(Qe).normalize(),E.getWorldQuaternion(Vt);let p=_.clone().applyQuaternion(Vt);p.addScaledVector(je,-p.dot(je));let b=Tt.set(g*y*.92,.38,d*y*.92);if(b.addScaledVector(je,-b.dot(je)),p.lengthSq()>1e-4&&b.lengthSq()>1e-4){p.normalize(),b.normalize();let D=zt.crossVectors(p,b).dot(je),S=Math.max(-1,Math.min(1,p.dot(b))),T=Math.max(-1.6,Math.min(1.6,Math.atan2(D,S)));pn.setFromAxisAngle(je,T*n),pn.multiply(Vt),E.parent.getWorldQuaternion(Un),Un.invert().multiply(pn),E.quaternion.copy(Un)}E.updateWorldMatrix(!1,!0)}}}var Zf={three:{torso:[.99,0,.1],neck:[.62,0,.78],head:[.2,0,.98],F:{th:[.9,-.26,-.35],sh:[-.5,.02,-.87]},B:{th:[.75,.26,-.6],sh:[-.72,-.02,-.69]},D:{ua:[.28,.06,-.96],fa:[.1,-.04,-.99]},O:{ua:[.5,-.3,-.81],fa:[.75,.5,-.43]}},two:{torso:[.42,0,.91],neck:[.3,0,.95],head:[.05,0,1],F:{th:[.5,-.1,-.86],sh:[-.3,0,-.95]},B:{th:[-.05,.1,-.99],sh:[-.5,0,-.87]},D:{ua:[.05,.22,-.97],fa:[.65,-.1,-.75]},O:{ua:[.12,-.22,-.97],fa:[.65,.1,-.75]}},db:{torso:[.5,0,.87],neck:[.35,0,.94],head:[.05,0,1],F:{th:[.64,-.28,-.71],sh:[-.52,0,-.85]},B:{th:[.64,.28,-.71],sh:[-.52,0,-.85]},D:{ua:[.3,.3,-.9],fa:[.65,-.2,-.73]},O:{ua:[.3,-.3,-.9],fa:[.65,.2,-.73]}},lb:{torso:[.66,0,.75],neck:[.45,0,.89],head:[.1,0,.99],F:{th:[.74,-.34,-.58],sh:[-.55,0,-.84]},B:{th:[.74,.34,-.58],sh:[-.55,0,-.84]},D:{ua:[.62,.12,-.77],fa:[.3,-.1,-.95]},O:{ua:[.62,-.12,-.77],fa:[.3,.1,-.95]}},knees:{torso:[.74,0,.67],neck:[.52,0,.85],head:[.12,0,.99],F:{th:[.74,-.34,-.56],sh:[-.52,0,-.85]},B:{th:[.74,.34,-.56],sh:[-.52,0,-.85]},D:{ua:[.58,.14,-.8],fa:[.32,-.1,-.94]},O:{ua:[.58,-.14,-.8],fa:[.32,.1,-.94]}},block:{torso:[.3,0,.95],neck:[.2,0,.98],head:[.05,0,1],F:{th:[.5,-.28,-.82],sh:[-.28,-.02,-.96]},B:{th:[-.1,.3,-.95],sh:[-.35,.02,-.93]},D:{ua:[.55,.35,-.55],fa:[.85,-.25,.4]},O:{ua:[.55,-.35,-.55],fa:[.85,.25,.4]}},qb:{torso:[.18,0,.98],neck:[.1,0,.99],head:[0,0,1],F:{th:[.3,-.22,-.93],sh:[-.3,0,-.95]},B:{th:[.3,.22,-.93],sh:[-.3,0,-.95]},D:{ua:[.34,.22,-.86],fa:[.86,-.42,.26]},O:{ua:[.34,-.22,-.86],fa:[.86,.42,.26]}}};F.STANCE=Zf;function uy(i,e,t,n,s,r){let o=Zf[t],a=i.bn,c=Ut[i.bi];if(!o||!a.Hips)return;let l=Math.cos(e),h=Math.sin(e),u=n?-1:1,f=b=>new L(l*b[0]-h*b[1]*u,b[2],h*b[0]+l*b[1]*u),m=()=>{let b=1e9;for(let D of["LeftFoot","RightFoot"])a[D]&&(a[D].getWorldPosition(Tt),b=Math.min(b,Tt.y));return b};if(c&&c.rest){for(let b in a)c.rest[b]&&a[b].quaternion.slerp(c.rest[b],s);c.hipP&&a.Hips.position.lerp(c.hipP,s)}i.root.updateMatrixWorld(!0);let x=m(),v=n?"Right":"Left",g=n?"Left":"Right",d=(b,D)=>{let S=a[b+"UpLeg"],T=a[b+"Leg"],A=a[b+"Foot"],N=a[b+"ToeBase"];!S||!T||!A||(xe(S,T,f(D.th),s),xe(T,A,f(D.sh),s),N&&xe(A,N,f([.93,0,-.36]),s))};d(v,o.F),d(g,o.B);let E=Math.sin(r/850+i.ph)*.014,M=[o.torso[0],0,o.torso[2]+E];a.Spine02&&a.Spine01&&a.Spine&&a.neck&&(xe(a.Spine02,a.Spine01,f(M),s),xe(a.Spine01,a.Spine,f(M),s),xe(a.Spine,a.neck,f(M),s),a.Head&&(xe(a.neck,a.Head,f(o.neck),s),a.head_end&&xe(a.Head,a.head_end,f(o.head),s)));let _=[.1,.15,.6,.95,.25,.6,.65,.1,.15,.7,.05,.8,.05][i.bi]||.2,y=(b,D)=>{let S=a[b+"Arm"],T=a[b+"ForeArm"],A=a[b+"Hand"];if(!S||!T||!A||!D)return;let N=D.ua[1]<0?-1:1,G=[D.ua[0]+_*.45,D.ua[1]+N*_*.8,D.ua[2]+_*.25],P=[D.fa[0]+_*.35,D.fa[1]+N*_*.3,D.fa[2]];xe(S,T,f(G),s),xe(T,A,f(P),s)};y(g,o.D),y(v,o.O),i.root.updateMatrixWorld(!0);let p=m();i.root.position.y-=p-x}function fy(i,e,t,n,s){let r=i.bn;if(!r.Spine||!r.RightArm||!r.LeftArm)return;let o=Math.cos(e),a=Math.sin(e),c=g=>new L(o*g[0]-a*g[1],g[2],a*g[0]+o*g[1]),l=[.1,.15,.6,.95,.25,.6,.65,.1,.15,.7,.05,.8,.05][i.bi]||.2,h=t.kind||"clash",u=t.dir<0?-1:1,f=Math.max(0,Math.min(1,t.prog||0)),m=(g,d,E)=>{let M=r[g+"Arm"],_=r[g+"ForeArm"],y=r[g+"Hand"];if(!M||!_||!y)return;let p=g==="Right"?1:-1;xe(M,_,c([d[0]+l*.28,d[1]+p*l*.62,d[2]+l*.15]),n),xe(_,y,c([E[0]+l*.2,E[1]+p*l*.22,E[2]]),n)};i.root.updateMatrixWorld(!0);let x=[.38,0,.92],v=[.24,0,.97];if(h==="bull"){let g=Math.sin(s/95+i.ph);x=[.62+.06*g,0,.78-.05*g],v=[.38,0,.92],m("Right",[.68+.16*g,.34,-.22],[.96,-.12,.16+.12*g]),m("Left",[.68-.12*g,-.34,-.22],[.96,.12,.16-.1*g])}else if(h==="swim"){let g=u>0?"Right":"Left",d=u>0?"Left":"Right";x=[.56,-u*.26,.78],v=[.34,-u*.12,.93];let E=Math.sin(f*Math.PI),M=.54+.42*f,_=.46*E-.26*(f>.55?(f-.55)/.45:0);m(g,[M,u*(.44-.28*f),_],[.74+.24*f,u*(.18-.34*f),_+.06]),m(d,[.58,-u*.42,-.38],[.88,u*.12,-.12])}else if(h==="rip"){let g=u>0?"Left":"Right",d=u>0?"Right":"Left",E=g==="Right"?1:-1;x=[.74,u*.24,.62],v=[.42,u*.1,.9],m(g,[.72+.24*f,E*.22,-.44+.88*f],[.92,-E*.16,-.32+.92*f]),m(d,[.32,-E*.52,-.36],[.62,-E*.28,-.08])}else{let g=s/110+i.ph,d=Math.sin(g),E=Math.sin(g+2.75);x=[t.role==="dl"?.46:.34,d*.1,t.role==="dl"?.88:.94],v=[.26,0,.96],m("Right",[.56+.24*d,.36,-.3+.18*d],[.88+.1*d,-.18,.22+.18*d]),m("Left",[.56+.24*E,-.36,-.3+.18*E],[.88+.1*E,.18,.22+.18*E])}r.Spine02&&r.Spine01&&r.Spine&&r.neck&&(xe(r.Spine02,r.Spine01,c(x),n*.82),xe(r.Spine01,r.Spine,c(x),n*.86),xe(r.Spine,r.neck,c(x),n*.9),r.Head&&xe(r.neck,r.Head,c(v),n*.7))}var mr=new L,jn=new L,fr=new L,hs=new L,qr=new L,Ze=new L;function Jr(i,e,t,n,s){let r=i.bn;eh(r[e+"Arm"],r[e+"ForeArm"],r[e+"Hand"],t,n,s)}function eh(i,e,t,n,s,r){if(!i||!e||!t||r<=0)return;i.getWorldPosition(mr),e.getWorldPosition(jn),t.getWorldPosition(fr);let o=mr.distanceTo(jn),a=jn.distanceTo(fr);hs.subVectors(n,mr);let c=Math.min(o+a-.01,Math.max(Math.abs(o-a)+.01,hs.length()));if(c<.01||hs.lengthSq()<.001||(hs.normalize(),qr.copy(s).addScaledVector(hs,-s.dot(hs)),qr.lengthSq()<.001))return;let l=(o*o-a*a+c*c)/(2*c);qr.normalize().multiplyScalar(Math.sqrt(Math.max(0,o*o-l*l))).addScaledVector(hs,l),xe(i,e,qr,r),e.getWorldPosition(jn),xe(e,t,qr.subVectors(n,jn),r)}var Dt=new L,_n=new L,kn=new L,zn=new L,Yr=new L,Ta=new rt,hr=new L,tn=new L,Vi=new L,wt=new L;function Df(i,e){let t=i.bn;if(!t.Head||!t.head_end)return 0;t.Head.getWorldPosition(e),t.head_end.getWorldPosition(En);let n=e.distanceTo(En)*.52;return e.lerp(En,.5),n}function Uf(i,e,t,n,s){let r=i.bn,o=e.bn,a=r.Spine02||r.Spine;if(!a||!r.Head)return;i.root.updateMatrixWorld(!0);let c=Df(i,hr);if(!c)return;Vi.set(0,0,0);let l=Math.cos(i.ang),h=Math.sin(i.ang);(!i.hs||n)&&(o.Hips.getWorldPosition(tn),i.hs=(hr.x-tn.x)*-h+(hr.z-tn.z)*l>=0?1:-1);let u=(m,x)=>{wt.copy(hr).add(Vi).sub(m);let v=c+x;if(wt.length()>=v)return;let d=Math.min(3.4,Math.sqrt(Math.max(0,v*v-wt.y*wt.y))-Math.hypot(wt.x,wt.z));d<=0||(wt.y=0,wt.lengthSq()>.01&&wt.normalize(),wt.x+=-h*i.hs*.9-l*.2,wt.z+=l*i.hs*.9-h*.2,wt.normalize(),Vi.addScaledVector(wt,d))},f=Df(e,tn);f&&u(tn,f),u(Re.position,1.5);for(let m of["Left","Right"]){let x=o[m+"Hand"],v=o[m+"ForeArm"];!x||!v||(x.getWorldPosition(tn),u(tn,1.35),v.getWorldPosition(Tt),tn.lerp(Tt,.5),u(tn,1))}Vi.multiplyScalar(t),Vi.length()>4.6&&Vi.setLength(4.6),i.hv=i.hv||new L,n?i.hv.copy(Vi):i.hv.lerp(Vi,1-Math.exp(-s*22)),!(i.hv.lengthSq()<4e-4)&&(r.Head.getWorldPosition(hr),a.getWorldPosition(tn),xe(a,r.Head,wt.copy(hr).add(i.hv).sub(tn).normalize().clone(),1),i.root.updateMatrixWorld(!0))}function dy(i,e,t,n){let s=e.bn;if(!s.LeftArm||!s.RightArm||!s.Hips||!i.bn.LeftArm)return;i.root.updateMatrixWorld(!0),s.LeftArm.getWorldPosition(Dt),s.RightArm.getWorldPosition(_n);let r=Dt.distanceTo(_n);s.Hips.getWorldPosition(Ze),Dt.lerp(_n,.5).lerp(Ze,.26);let o=i.px-e.px,a=i.pz-e.pz,c=Math.hypot(o,a)||1;if(c>26)return;o/=c,a/=c;let l=r*[.34,.4,.46,.6,.36,.46,.44,.36,.36,.48,.34,.48,.34][e.bi];for(let h of[-1,1]){let u=Math.sin(n/120+i.ph+h)*.35;Ze.set(Dt.x+o*l+a*h*r*.34,Dt.y+u+(i.tr&&i.tr.role==="ol"?-.5:.35),Dt.z+a*l-o*h*r*.34),kn.set(o*.2+a*h*.9,-.75,a*.2-o*h*.9),Jr(i,h===1?"Right":"Left",Ze,kn,t)}}function py(i,e,t){let n=e.bn;if(!n.LeftArm||!n.RightArm||!n.Hips||t<=0)return;n.LeftArm.getWorldPosition(Dt),n.RightArm.getWorldPosition(_n);let s=Math.max(2.65,Dt.distanceTo(_n)*[.44,.49,.54,.62,.44,.53,.51,.44,.45,.52,.44,.54,.44][e.bi]);n.Hips.getWorldPosition(Ze),Dt.lerp(_n,.5).lerp(Ze,.58);let r=Math.cos(i.ang),o=Math.sin(i.ang);for(let a of[-1,1]){let c=a===1?"Right":"Left",l=i.bn[c+"Hand"],h=i.bn[c+"Arm"],u=i.bn[c+"ForeArm"],f=-.29;h&&u&&l&&(h.getWorldPosition(mr),u.getWorldPosition(jn),l.getWorldPosition(fr),Ze.set(Dt.x-o*a*s,Dt.y,Dt.z+r*a*s),f=Math.max(-.2,Math.min(.55,(mr.distanceTo(jn)+jn.distanceTo(fr)-mr.distanceTo(Ze))*.24-.1))),zn.set(-o*a+f*r,0,r*a+f*o).normalize(),Ze.copy(Dt).addScaledVector(zn,s+.32),Ze.y+=a*.36;let m=Math.max(0,Math.min(1,(5-Ze.distanceTo(Re.position))*.5));Ze.y-=m*2.25,Yr.subVectors(Ze,Re.position);let x=Yr.length();x<3.25&&Ze.addScaledVector(Yr.normalize(),3.25-x),kn.set(-o*a-.18*r,-.68,r*a-.18*o),Jr(i,c,Ze,kn,t);let v=Ut[i.bi][a===1?"palmR":"palmL"];if(!(!v||!l)){if(l.getWorldQuaternion(Vt),Yr.copy(v).applyQuaternion(Vt),Ta.setFromUnitVectors(Yr,zn.negate()).multiply(Vt),i.bn[c+"ForeArm"].getWorldPosition(jn),l.getWorldPosition(fr),wt.set(-zn.z*a,-.12,zn.x*a),wt.addScaledVector(fr.sub(jn).normalize(),.35),wt.addScaledVector(zn,-wt.dot(zn)),wt.lengthSq()>.01){wt.normalize(),tn.set(0,1,0).applyQuaternion(Ta),tn.addScaledVector(zn,-tn.dot(zn)).normalize();let g=Math.atan2(En.crossVectors(tn,wt).dot(zn),tn.dot(wt));Ta.premultiply(Un.setFromAxisAngle(zn,Math.max(-1.5,Math.min(1.5,g))))}l.parent.getWorldQuaternion(Un),l.quaternion.slerp(Un.invert().multiply(Ta),t*.92)}}}var ur=new L,Nf=new L,dr=new rt;function my(i){let e=Ut[i];if(e.gp)return e.gp;e.scene.updateMatrixWorld(!0);let t=[];e.scene.traverse(a=>{a.isSkinnedMesh&&t.push(a)});let n={},s=new L;t.forEach((a,c)=>{a.skeleton.update();let l=a.geometry.attributes,h=l.position.count;for(let u=0;u<h;u++){if(l.flop&&l.flop.getY(u)>.02)continue;let f=0,m=-1;for(let x=0;x<4;x++){let v=l.skinWeight.getComponent(u,x);v>m&&(m=v,f=l.skinIndex.getComponent(u,x))}s.fromBufferAttribute(l.position,u),a.applyBoneTransform(u,s),s.applyMatrix4(a.matrixWorld),(n[a.skeleton.bones[f].name]=n[a.skeleton.bones[f].name]||[]).push({m:c,i:u,x:s.x,y:s.y,z:s.z})}});let r=(a,c)=>{if(a.length<=c)return a;let l=a.reduce((f,m)=>(f.x+=m.x/a.length,f.y+=m.y/a.length,f.z+=m.z/a.length,f),{x:0,y:0,z:0}),h=[],u=a.map(f=>Math.hypot(f.x-l.x,f.y-l.y,f.z-l.z));for(let f=0;f<c;f++){let m=0;for(let x=1;x<a.length;x++)u[x]>u[m]&&(m=x);h.push(a[m]);for(let x=0;x<a.length;x++)u[x]=Math.min(f?u[x]:1e9,Math.hypot(a[x].x-a[m].x,a[x].y-a[m].y,a[x].z-a[m].z))}return h},o={L:null,R:null,hl:null,hr:null,body:[]};for(let[a,c]of[["L","Left"],["R","Right"]]){let l=(n[c+"Foot"]||[]).concat(n[c+"ToeBase"]||[]);if(!l.length)continue;let h=1e9,u=-1e9;for(let M of l)h=Math.min(h,M.y),u=Math.max(u,M.y);let f=l.filter(M=>M.y<h+(u-h)*.16),m=e.scene.getObjectByName(c+"Foot").getWorldPosition(new L),x=e.scene.getObjectByName(c+"ToeBase").getWorldPosition(new L),v=x.x-m.x,g=x.z-m.z;f.sort((M,_)=>M.x*v+M.z*g-(_.x*v+_.z*g));let d=f.length,E=Math.max(3,Math.floor(d*.2));o[a]={heel:r(f.slice(0,E),4),toe:r(f.slice(d-E),4),mid:r(f,4)}}for(let a in n){if(/Foot|Toe/.test(a))continue;let c=/Hand/.test(a)?a.startsWith("Left")?"hl":"hr":null;c?o[c]=(o[c]||[]).concat(r(n[a],5)):o.body.push(...r(n[a],/Head|neck/i.test(a)?8:5))}return e.gp=o}var $n=new L,Ff=new rt,Kn=new L,nn=new L,yi=new L,Na=new L;function Zl(i,e,t){let n=i.sk3[e.m];return t.fromBufferAttribute(n.geometry.attributes.position,e.i),n.applyBoneTransform(e.i,t),t.applyMatrix4(n.matrixWorld)}var ms=(i,e)=>{let t=1e9;if(e)for(let n of e)t=Math.min(t,Zl(i,n,$n).y);return t},us=(i,e)=>Math.min(ms(i,e.heel),ms(i,e.toe),ms(i,e.mid)),gy=/^(knock|fall|bighit|sitfall|rollfall|trip|getup|postrise|divetackle|divecatch|dive|drag|drive|risehelp)/;function xy(i,e,t,n){let s=my(i.bi),r=i.bn;if(!s.L||!s.R)return;i.sk3||(i.sk3=[],i.o.traverse(m=>{m.isSkinnedMesh&&i.sk3.push(m)}));let o=(t.stage?jl:0)+.12,a=(e.lift||0)>(t.stage?jl+.05:.05),c=gy.test(e.clip)||!!e.rag;i.root.updateMatrixWorld(!0);let l=us(i,s.L)-o,h=us(i,s.R)-o,u=0,f=Math.min(l,h);if(n||a||c||e.trench||e.contact||/leap|jump|flip|hurdle|spin/.test(e.clip))u=c?0:f<0?-f:n&&!a&&f>1.6?-(f-1.6)*.55:0;else{let m=l<f+2.2,x=h<f+2.2;u=-(m&&x?(l+h)/2:f),u=Math.max(-1.6,u)}Math.abs(u)>.01&&(i.root.position.y+=u,i.root.updateMatrixWorld(!0),l+=u,h+=u);for(let[m,x,v]of[[s.L,"Left",l],[s.R,"Right",h]]){let g=r[x+"Foot"],d=r[x+"Leg"],E=r[x+"UpLeg"];if(!g||!d||!E)continue;let M=v;if(M>1.6)continue;let _=Math.min(1,(1.6-M)/1.2);if(g.getWorldQuaternion(dr),!a&&!c){nn.set(0,0,0);for(let T of m.heel)nn.addScaledVector(Zl(i,T,$n),1/m.heel.length);yi.set(0,0,0);for(let T of m.toe)yi.addScaledVector(Zl(i,T,$n),1/m.toe.length);yi.sub(nn);let b=Math.hypot(yi.x,yi.z),D=Math.atan2(yi.y,b||.001),S=_*(n?D>0?.25:.35:e.trench||e.stance||e.contact?.4:.92);b>.4&&Math.abs(D)>.03&&Math.abs(D)<1.15&&(Na.set(-yi.z,0,yi.x).divideScalar(b),Ff.setFromAxisAngle(Na,-D*S),dr.premultiply(Ff),d.getWorldQuaternion(Vt),g.quaternion.copy(Vt.invert().multiply(dr)),g.updateWorldMatrix(!1,!0),M=us(i,m)-o)}let y=!n&&!a&&!c&&!e.trench&&!e.contact,p=M<0?-M:y&&M<1.2?-M*_:0;Math.abs(p)>.02&&(g.getWorldPosition(Ze),Ze.y+=p,d.getWorldPosition(Kn),E.getWorldPosition($n),Kn.sub($n).normalize(),eh(E,d,g,Ze,Kn,1),d.getWorldQuaternion(Vt),g.quaternion.copy(Vt.invert().multiply(dr)),g.updateWorldMatrix(!1,!0))}if(!c){let m=Math.min(us(i,s.L),us(i,s.R))-o;m<-.05&&(i.root.position.y-=m,i.root.updateMatrixWorld(!0))}if(!n||c||e.trench||e.stumb){for(let[x,v]of[[s.hl,"Left"],[s.hr,"Right"]]){if(!x||!r[v+"Hand"])continue;let g=ms(i,x)-o;g<0&&g>-9&&(r[v+"Hand"].getWorldPosition(Ze),Ze.y-=g,r[v+"ForeArm"].getWorldPosition(Kn),r[v+"Arm"].getWorldPosition($n),Kn.sub($n),Kn.y+=1.5,Kn.normalize(),Jr(i,v,Ze,Kn,1))}let m=Math.min(ms(i,s.body),c?Math.min(us(i,s.L),us(i,s.R)):1e9,ms(i,s.hl),ms(i,s.hr))-o;m<0&&(i.root.position.y-=m,i.root.updateMatrixWorld(!0))}}function _y(i,e,t){let n=i.bn;if(!(!n.LeftToeBase||!n.RightToeBase)){e.contact&&(n.LeftToeBase.getWorldPosition(Qe),n.RightToeBase.getWorldPosition(st),i.root.position.y+=Math.max(-2.8,Math.min(2.8,.72-Math.min(Qe.y,st.y))));for(let s of["Left","Right"]){let r=n[s+"Foot"],o=n[s+"Leg"],a=n[s+"UpLeg"];r.getWorldPosition(ur),n[s+"ToeBase"].getWorldPosition(Nf);let c=Math.min(ur.y,Nf.y),l=i[s];if((t||!e.contact||c>1.32||l&&l.distanceTo(ur)>3.6)&&(l=null),e.contact&&!l&&c<.92&&(l=ur.clone()),i[s]=l,!(!l&&c>=.65)){if(Ze.copy(ur),l){let h=Math.min(1,(1.32-c)*2.5,(3.6-l.distanceTo(ur))*.58);Ze.x+=(l.x-Ze.x)*h,Ze.z+=(l.z-Ze.z)*h}Ze.y+=.69-c,r.getWorldQuaternion(dr),o.getWorldPosition(kn),a.getWorldPosition(Qe),kn.sub(Qe).normalize(),eh(a,o,r,Ze,kn,1),o.getWorldQuaternion(Vt),r.quaternion.copy(Vt.invert().multiply(dr))}}}}var yy=["LeftUpLeg","RightUpLeg","LeftArm","RightArm","Head","LeftForeArm","LeftHand","RightForeArm","RightHand","LeftLeg","LeftFoot","RightLeg","RightFoot"],wa=[2.1,2.1,1.9,1.9,1.9,1,.75,1,.75,1.2,.8,1.2,.8],Aa=[.55,.55,.6,.6,.9,1.3,1.5,1.3,1.5,1,1.3,1,1.3],Kl=[[0,1],[2,3],[0,2],[1,3],[0,3],[1,2],[2,4],[3,4],[2,5],[5,6],[3,7],[7,8],[0,9],[9,10],[1,11],[11,12]],Jl=[[9,11,.62],[10,12,.5],[10,0,.46],[12,1,.46],[6,2,.5],[8,3,.5],[9,2,.5],[11,3,.5],[4,0,.82],[4,1,.82],[6,0,.3],[8,1,.3]],Kr=new Map,bi=new Float32Array(39),Of=new Float32Array(39);function vy(i,e){let t=i.bn,n=i.root.position.x,s=i.root.position.z;for(let r=0;r<13;r++){let o=t[yy[r]];if(!o)return!1;let a=o.matrixWorld.elements;e[r*3]=a[12]-n,e[r*3+1]=a[13],e[r*3+2]=a[14]-s}return!0}var hn=(i,e,t)=>Math.hypot(i[e*3]-i[t*3],i[e*3+1]-i[t*3+1],i[e*3+2]-i[t*3+2]);function My(i,e){let t=new Float32Array(bi),n=new Float32Array(39),s=1;for(let l=0;l<13;l++)s=Math.max(s,t[l*3+1]);let r=Jl.map(([l,h,u])=>(h===0&&l===4||h===1&&l===4?hn(t,l,h):l===9&&h===11||l===10&&h===12?hn(t,0,1):l===9||l===11?hn(t,h,h===2?0:1):l===10?hn(t,0,9)+hn(t,9,10):l===12?hn(t,1,11)+hn(t,11,12):l===6?hn(t,2,5)+hn(t,5,6):hn(t,3,7)+hn(t,7,8))*u),o=Math.sin(i.ang),a=Math.cos(i.ang);for(let l=0;l<13;l++){let h=t[l*3+1]/s,u=Math.exp(-Math.pow((h-e.lvl)/.27,2)),f=(-t[l*3]*o+t[l*3+2]*a)/6,m=1+Math.max(-.6,Math.min(.6,f*(e.side||0)));n[l*3]=(e.vx||0)*(1-u)+(e.dx||0)*e.v*u*m,n[l*3+2]=(e.vy||0)*(1-u)+(e.dy||0)*e.v*u*m,n[l*3+1]=(e.up||0)*(e.lvl<.45?1.15-h*.75:.35+(1-h)*.8)}let c={id:e.id,p:t,q:new Float32Array(t),v:n,L:r,e:0,w:1,links:Kl.map(([l,h])=>hn(t,l,h)),track:[]};return Kr.set(e.id,c.track),Kr.size>10&&Kr.delete(Kr.keys().next().value),c}var Qn=new L,ps=new L,pr=new L,Fy=new Fe,Ra=new rt,Vl=new rt,Bf=new rt;function by(i,e,t,n){let s=e.p,r=e.v,o=i.o.scale.y/(i.rs0||(i.rs0=i.o.scale.y)),a=Math.max(1,Math.ceil(n*90)),c=n/a;for(let l=0;l<a;l++){let h=e.e+=c,u=e.q;u.set(s);let f=t.hold||0,m=h<f?1500-1150*h/f:h<f+.7?26:70,x=h<f?26:h<f+.7?.9:3,v=Math.exp(-x*c);for(let M=0;M<13;M++){let _=M*3;h>=f&&(r[_+1]-=(M<4&&h>f+.3?430:225)*c),r[_]+=(bi[_]-s[_])*m*c,r[_+2]+=(bi[_+2]-s[_+2])*m*c;let y=bi[_+1]-s[_+1];r[_+1]+=y*m*c*(h<f||y<0?1:.25),r[_]*=v,r[_+1]*=v,r[_+2]*=v;let p=M===4||M<4?150:210,b=Math.hypot(r[_],r[_+1],r[_+2]);if(b>p){let D=p/b;r[_]*=D,r[_+1]*=D,r[_+2]*=D}s[_]+=r[_]*c,s[_+1]+=r[_+1]*c,s[_+2]+=r[_+2]*c}let g=(s[0]+s[3]+s[6]+s[9])/4,d=(s[2]+s[5]+s[8]+s[11])/4,E=Math.hypot(g,d);if(E>11){let M=(E-11)/E*.5;for(let _=0;_<13;_++)s[_*3]-=g*M,s[_*3+2]-=d*M}for(let M=0;M<5;M++){for(let _=0;_<Kl.length;_++){let[y,p]=Kl[_],D=_<8?hn(bi,y,p):e.links[_];Hf(s,y,p,D,_>=2&&_<8?.7:1)}for(let _=0;_<Jl.length;_++){let[y,p]=Jl[_];hn(s,y,p)<e.L[_]&&Hf(s,y,p,e.L[_],.6)}Sy(s);for(let _=0;_<13;_++){let y=wa[_]*o;s[_*3+1]<y&&(s[_*3+1]=y)}}if(h>f+.08)for(let M of fn.values()){let _=M.rg;if(M===i||!_||_.w<.4||!M.root.visible)continue;let y=M.root.position.x-i.root.position.x,p=M.root.position.z-i.root.position.z;if(!(Math.hypot(y,p)>34))for(let b=0;b<13;b++)for(let D=0;D<5;D++){let S=s[b*3]-_.p[D*3]-y,T=s[b*3+1]-_.p[D*3+1],A=s[b*3+2]-_.p[D*3+2],N=Math.hypot(S,T,A)||1,G=wa[b]+wa[D]+.7+(b<4&&D<4?1.7*((i.ms||1)+(M.ms||1)-1):.5);if(N<G){let P=Math.min(.35,(G-N)*.3)/N,I=S*P,U=T>0?T*P+.05:0,O=A*P;s[b*3]+=I,s[b*3+1]+=U,s[b*3+2]+=O,u[b*3]+=I,u[b*3+1]+=U,u[b*3+2]+=O}}}for(let M=0;M<13;M++){let _=M*3,y=r[_+1];for(let p=0;p<3;p++)r[_+p]=(s[_+p]-u[_+p])/c;if(h>f&&(r[_+1]=Math.min(r[_+1],Math.max(y,h<f+.22?95:M<5?6:34))),s[_+1]<=wa[M]*o+.08){let p=Math.exp(-(M<4?9:4.5)*c);r[_]*=p,r[_+2]*=p,r[_+1]<0&&(r[_+1]*=-.12)}}}}function Hf(i,e,t,n,s){let r=e*3,o=t*3,a=i[o]-i[r],c=i[o+1]-i[r+1],l=i[o+2]-i[r+2],h=Math.hypot(a,c,l)||.01,u=Aa[e]+Aa[t],f=(h-n)/h*s/u,m=f*Aa[e],x=f*Aa[t];i[r]+=a*m,i[r+1]+=c*m,i[r+2]+=l*m,i[o]-=a*x,i[o+1]-=c*x,i[o+2]-=l*x}function Sy(i){for(let[e,t,n,s,r,o,a,c]of Ey){let l=i[t*3]-i[e*3],h=i[t*3+1]-i[e*3+1],u=i[t*3+2]-i[e*3+2],f=(i[6]+i[9]-i[0]-i[3])/2,m=(i[7]+i[10]-i[1]-i[4])/2,x=(i[8]+i[11]-i[2]-i[5])/2,v=m*u-x*h,g=x*l-f*u,d=f*h-m*l,E=Math.hypot(v,g,d)||1;v/=E,g/=E,d/=E;let M=((i[o*3]-(i[r*3]+i[a*3])/2)*v+(i[o*3+1]-(i[r*3+1]+i[a*3+1])/2)*g+(i[o*3+2]-(i[r*3+2]+i[a*3+2])/2)*d)*c-.15;if(M<0){let _=-M*c;for(let y=0;y<3;y++){let p=[v,g,d][y]*_;i[o*3+y]+=p*.6,i[a*3+y]-=p*.4}}}}var Ey=[[0,1,0,0,0,9,10,1],[0,1,0,0,1,11,12,1],[2,3,0,0,2,5,6,-1],[2,3,0,0,3,7,8,-1]];function Ca(i,e,t,n,s){return Qn.subVectors(t,e).normalize(),ps.subVectors(s,n),ps.addScaledVector(Qn,-ps.dot(Qn)).normalize(),pr.crossVectors(ps,Qn),i.makeBasis(pr,ps,Qn),i}var en=[...Array(13)].map(()=>new L),xn=[...Array(13)].map(()=>new L),Gl=new L,Wl=new L,Dn=new L,Zr=new L,Pa=new Fe,La=new Fe;function zf(i,e,t){i.getWorldQuaternion(Vl),Vl.premultiply(e),i.parent.getWorldQuaternion(Bf),i.quaternion.slerp(Bf.invert().multiply(Vl),t),i.updateWorldMatrix(!1,!0)}function kf(i,e,t){let n=i.bn,s=i.root.position.x,r=i.root.position.z;for(let c=0;c<13;c++)xn[c].set(bi[c*3]+s,bi[c*3+1],bi[c*3+2]+r),en[c].set(e[c*3]+s,e[c*3+1],e[c*3+2]+r),t<1&&en[c].lerpVectors(xn[c],en[c],t);Gl.lerpVectors(en[0],en[1],.5),Wl.lerpVectors(en[2],en[3],.5),Dn.lerpVectors(xn[0],xn[1],.5),Zr.lerpVectors(xn[2],xn[3],.5),Ca(Pa,en[0],en[1],Gl,Wl),Ca(La,xn[0],xn[1],Dn,Zr),Ra.setFromRotationMatrix(Pa.multiply(La.transpose())),zf(n.Hips,Ra,1),n.LeftUpLeg.getWorldPosition(Qn),n.RightUpLeg.getWorldPosition(ps),Qn.lerp(ps,.5),n.Hips.getWorldPosition(pr),pr.add(Gl).sub(Qn),n.Hips.parent.worldToLocal(pr),n.Hips.position.copy(pr),n.Hips.updateWorldMatrix(!1,!0);let o=[n.Spine02,n.Spine01,n.Spine].filter(Boolean);for(let c=0;c<o.length;c++)n.LeftArm.getWorldPosition(xn[2]),n.RightArm.getWorldPosition(xn[3]),Zr.lerpVectors(xn[2],xn[3],.5),o[c].getWorldPosition(Dn),Ca(Pa,en[2],en[3],Dn,Wl),Ca(La,xn[2],xn[3],Dn,Zr),Ra.setFromRotationMatrix(Pa.multiply(La.transpose())),zf(o[c],Ra,c===o.length-1?.9:.45);n.neck&&n.Head&&xe(n.neck,n.Head,Dn.subVectors(en[4],n.neck.getWorldPosition(Zr)).normalize().clone(),.85);for(let[c,l,h,u,f,m]of[["LeftArm","LeftForeArm","LeftHand",2,5,6],["RightArm","RightForeArm","RightHand",3,7,8],["LeftUpLeg","LeftLeg","LeftFoot",0,9,10],["RightUpLeg","RightLeg","RightFoot",1,11,12]])!n[c]||!n[l]||!n[h]||(Dn.subVectors(en[f],en[u]),Dn.lengthSq()>.01&&xe(n[c],n[l],Dn.clone(),1),Dn.subVectors(en[m],en[f]),Dn.lengthSq()>.01&&xe(n[l],n[h],Dn.clone(),1));let a=9;for(let c of["LeftToeBase","RightToeBase","LeftHand","RightHand","head_end","Head","LeftFoot","RightFoot","Hips"])n[c]&&(n[c].getWorldPosition(Qn),a=Math.min(a,Qn.y-(c==="Hips"?1.7:.55)));a<0&&(i.root.position.y-=a),i.root.updateMatrixWorld(!0)}function Ty(i,e,t,n){let s=e.rag;if(i.ms=e.mass||1,!s){i.rg&&(i.rg=null);return}if(i.root.updateMatrixWorld(!0),!vy(i,bi))return;if(t.replay){let c=Kr.get(s.id);if(!c||!c.length)return;let l=0;for(;l<c.length-1&&c[l+1].e<=s.e;)l++;let h=c[l],u=c[Math.min(c.length-1,l+1)],f=u.e>h.e?Math.max(0,Math.min(1,(s.e-h.e)/(u.e-h.e))):0;for(let m=0;m<39;m++)Of[m]=h.p[m]+(u.p[m]-h.p[m])*f;kf(i,Of,h.w+(u.w-h.w)*f);return}(!i.rg||i.rg.id!==s.id)&&(i.rg=My(i,s));let r=i.rg,o=Math.max(0,Math.min(.12,s.e-r.e)),a=e.clip==="getup"||e.clip==="postrise"||!["sitfall","rollfall","bighit","fall","knock","drive","drag","protect","stumble","divetackle"].includes(e.clip);if(o>0&&(by(i,r,s,o),r.w=a?Math.max(0,r.w-o*2.6):Math.min(1,r.w+o*4),(!r.track.length||r.e-r.track[r.track.length-1].e>.024)&&(r.track.push({e:r.e,w:r.w,p:new Float32Array(r.p)}),r.track.length>150&&r.track.shift())),r.w>.01){let c=r.w*r.w*(3-2*r.w);kf(i,r.p,c)}}F.ragdoll=!0;var Fa=[[2,1],[1.6,1],[1.3,1],[1.1,2],[.9,2],[.75,0]],ei={tier:0,top:0,auto:!0,avg:16.7,n:0,calm:0,wait:0,from:null,fails:0,last:0,saved:null,start(i){this.top=i?1:0,this.tier=i?2:0;try{let e=JSON.parse(localStorage.getItem("bl7q")||"null");e&&e.top===this.top&&e.tier>=this.top&&e.tier<Fa.length&&(this.tier=e.tier)}catch{}},save(){try{localStorage.setItem("bl7q",JSON.stringify({top:this.top,tier:this.tier}))}catch{}},set(i){this.tier=i,this.n=0,this.calm=0,this.wait=1200},tick(i,e){if(!(!this.auto||!(i>0)||i>250)){if(this.wait>0){this.wait-=i,this.wait<=0&&(this.avg=null);return}if(this.avg=this.avg==null?i:this.avg+(i-this.avg)*.04,this.n++,!(this.n<50)){if(this.from){let t=this.from;if(this.from=null,t.up){if(this.avg>19.5){this.fails++,this.set(t.tier);return}this.save()}else if(this.avg>t.avg*.93){if(++this.dull>=2){this.auto=!1,this.set(t.home),this.save();return}}else this.dull=0,this.save();!t.up&&this.dull?this.home=t.home:this.home=null}if(this.avg>19.5&&(!e||this.avg>25)&&this.tier<Fa.length-1){this.from={avg:this.avg,tier:this.tier,home:this.home??this.tier},this.set(this.tier+1);return}this.avg<17.6?(this.calm+=i,this.calm>1e4&&!e&&this.tier>this.top&&this.fails<2&&(this.from={avg:this.avg,tier:this.tier,up:!0},this.set(this.tier-1))):this.calm=0}}},dull:0,home:null};F.quality=ei;ke.tonemapping_pars_fragment=ke.tonemapping_pars_fragment.replace("vec3 CustomToneMapping( vec3 color ) { return color; }",`vec3 CustomToneMapping( vec3 color ) {
 color*=toneMappingExposure;
 float l=dot(color,vec3(.2126,.7152,.0722));color=max(vec3(0.),mix(vec3(l),color,1.14));
 float x=min(color.r,min(color.g,color.b)),o=x<.08?x-6.25*x*x:.04;color-=o;
 float peak=max(color.r,max(color.g,color.b)),k=.74;if(peak<k)return color;
 float d=1.-k,np=1.-d*d/(peak+d-k);color*=np/peak;
 float gm=1.-1./(.16*(peak-np)+1.);return mix(color,vec3(np),gm);
}`);var $l=[{st:[[0,"#1467d8"],[.45,"#39a9f5"],[.8,"#9fe2ff"],[1,"#e6faff"]],cl:"#ffffff",cs:"#b9dcf2",n:15,far:"#9cc9e6",near:"#6ea6cf",kind:"docks",sun:["#fff7cf",.62,.42,70]},{st:[[0,"#2f8f8a"],[.5,"#7fcfae"],[.85,"#d8f3bf"],[1,"#fbffe0"]],cl:"#f6ffe6",cs:"#b5dcb8",n:12,far:"#9ecb9f",near:"#5f9a72",kind:"swamp",sun:["#fffbd0",.3,.6,90]},{st:[[0,"#3c1f63"],[.4,"#b23a5c"],[.75,"#ff8743"],[1,"#ffd27a"]],cl:"#ffb27a",cs:"#8d3a5e",n:14,far:"#b9504a",near:"#6d2b45",kind:"works",sun:["#fff0b0",.5,.86,120]},{st:[[0,"#080a26"],[.5,"#231a5c"],[.85,"#5b34a2"],[1,"#a65ad6"]],cl:"#4c3a96",cs:"#251b58",n:8,far:"#3a2a7c",near:"#1c1444",kind:"city",stars:1,sun:["#f4ecff",.7,.3,40]},{st:[[0,"#1a2f86"],[.45,"#4a6fe0"],[.8,"#ff9fa8"],[1,"#ffe0a6"]],cl:"#ffd0c4",cs:"#8b7fd0",n:13,far:"#6f7fd2",near:"#35479c",kind:"city",lit:1,sun:["#fff3c4",.42,.84,95]}];function wy(i){let e=$l[i]||$l[0],t=document.createElement("canvas"),n=t.width=2048,s=t.height=768,r=t.getContext("2d"),o=31+i*97,a=()=>(o=(o*16807+11)%2147483647,o/2147483647),c=s*.86,l=r.createLinearGradient(0,0,0,c);for(let[u,f]of e.st)l.addColorStop(u,f);if(r.fillStyle=l,r.fillRect(0,0,n,s),e.stars)for(let u=0;u<260;u++){r.fillStyle="rgba(255,255,255,"+(.3+a()*.7)+")";let f=a()<.1?3:1.6;r.fillRect(a()*n,a()*c*.7,f,f)}for(let u of[0,.5]){let f=(e.sun[1]+u)%1*n,m=e.sun[2]*c,x=e.sun[3],v=r.createRadialGradient(f,m,x*.3,f,m,x*3.4);v.addColorStop(0,e.sun[0]),v.addColorStop(.22,e.sun[0]+"aa"),v.addColorStop(1,e.sun[0]+"00"),!u&&(r.fillStyle=v,r.fillRect(f-x*4,m-x*4,x*8,x*8),r.fillStyle="#fff",r.beginPath(),r.arc(f,m,x*.42,0,7),r.fill())}let h=(u,f,m)=>{for(let[x,v,g]of[[e.cs,m*.16,1],[e.cl,0,.94]]){r.fillStyle=x,r.beginPath();let d=o;for(let E=0;E<7;E++){let M=E/6-.5,_=m*(.62-Math.abs(M)*.78)*g*(.8+(d>>E&3)*.1);r.moveTo(u+M*m*3.2+_,f+v),r.arc(u+M*m*3.2,f+v-_*.35,Math.max(4,_),0,7)}r.fill(),r.fillRect(u-m*1.5,f+v-m*.02,m*3,m*.2*g)}};for(let u=0;u<e.n;u++){let f=26+a()*58,m=c*(.3+a()*.5);h(f*2+a()*(n-f*4),m,f*(.55+m/c*.6))}return[[e.far,1],[e.near,.62]].forEach(([u,f],m)=>{r.fillStyle=u;for(let x=0;x<n;){let v=26+a()*64,g=(40+a()*a()*170)*f;if(e.kind==="swamp")r.beginPath(),r.arc(x+v/2,c-g*.6,v*.8,0,7),r.fill(),r.fillRect(x+v*.4,c-g*.6,v*.18,g);else if(e.kind==="works"&&a()<.35)r.beginPath(),r.moveTo(x,c),r.lineTo(x+9,c-g*1.35),r.lineTo(x+23,c-g*1.35),r.lineTo(x+32,c),r.fill();else if(e.kind==="docks"&&a()<.3){let d=c-g*1.15;r.fillRect(x+6,d,7,c-d),r.fillRect(x+34,d,7,c-d),r.fillRect(x-30,d,112,7),r.fillRect(x+20,d-26,6,28),r.lineWidth=3,r.strokeStyle=u,r.beginPath(),r.moveTo(x-28,d),r.lineTo(x+23,d-26),r.lineTo(x+80,d),r.stroke()}else if(r.fillRect(x,c-g,v,g+2),(e.lit||e.stars)&&m){let d=r.fillStyle;for(let E=6;E<v-8;E+=11)for(let M=8;M<g-6;M+=13)a()<.42&&(r.fillStyle=a()<.7?"#ffdf86":"#8ff0ff",r.fillRect(x+E,c-g+M,5,6));r.fillStyle=d}x+=v*(.75+a()*.5)}r.fillRect(0,c-10*f,n,s)}),t}function Ay(i){if(F.dome||(F.dome=new Pe(new as(2600,2600,2400,40,1,!0),new lt({side:jt,fog:!1,toneMapped:!1,depthWrite:!1})),F.dome.renderOrder=-20,F.dome.frustumCulled=!1,Le.add(F.dome),F.skyT=[],F.domeTop=new Pe(new na(2620,24).rotateX(Math.PI/2),new lt({fog:!1,toneMapped:!1,depthWrite:!1})),F.domeTop.renderOrder=-21,F.domeTop.frustumCulled=!1,Le.add(F.domeTop)),!F.skyT[i]){let e=new Ht(wy(i));e.colorSpace=Ye,e.wrapS=mn,e.repeat.set(2,1),F.skyT[i]=e}F.dome.material.map=F.skyT[i],F.dome.material.needsUpdate=!0,F.domeTop.material.color.set($l[i].st[0][1])}var jl=5.3;function Ry(i){let e=new ln;for(let t of i){let n=new Int16Array(gs(t.p)),s=new Float32Array(n.length);for(let c=0;c<n.length;c++)s[c]=n[c]/32;let r=new Rt;r.setAttribute("position",new ot(s,3)),r.setAttribute("normal",new ot(new Int8Array(gs(t.q)),3,!0)),r.setIndex(new ot(new(t.w?Uint32Array:Uint16Array)(gs(t.i)),1));let o=t.n==="ground"||t.n==="path",a=new Pe(r,new vt({color:new we(t.c[0],t.c[1],t.c[2]),roughness:t.n==="gold"||t.n==="yellow"?.38:.78,metalness:0,envMapIntensity:.7,emissive:new we(t.c[0],t.c[1],t.c[2]),emissiveIntensity:o||/turf|line|white/.test(t.n)?0:.3}));a.receiveShadow=!0,a.castShadow=!o,e.add(a)}return e.position.set(600,0,F.FW/2),Le.add(e),e}function Vf(i){if(!i){for(let e of F._hid)e.visible=!0;F._hid.length=0,F.stage.visible=!1;return}F._hid=[],F.stage.visible=!0;for(let e of Le.children)e.visible&&!e.isLight&&e!==F.stage&&e!==F.dome&&e!==F.domeTop&&!e.userData.actor&&(e.visible=!1,F._hid.push(e));if(F._bare)for(let e of[F.dome,F.domeTop,F.stage])e&&e.visible&&(e.visible=!1,e!==F.stage&&F._hid.push(e))}var Xl=/^(run|sprint|carry)/,Cy=i=>i==="sprint"?6/13:i[3]==="_"?0:2/12;F.frame=function(i){if(!F.ready)return!1;let e=fs.getBoundingClientRect(),t=performance.now();ei.last&&!i.replay&&ei.tick(t-ei.last,!!i.busy),ei.last=t;let[n,s]=Fa[ei.tier],r=Math.min(n,Math.max(1,window.devicePixelRatio||1)),o=Math.round(e.width*r),a=Math.round(e.height*r);if(F._fn=(F._fn||0)+1,Ct.shadowMap.enabled!==s>0&&(Ct.shadowMap.enabled=s>0,dn.castShadow=s>0),Ct.shadowMap.autoUpdate=s===1,s>1&&(F._fn%s===0||i.repReset)&&(Ct.shadowMap.needsUpdate=!0),(Yt.width!==o||Yt.height!==a||F._l!==e.left||F._t!==e.top)&&(Ct.setSize(o,a,!1),Yt.style.left=e.left+"px",Yt.style.top=e.top+"px",Yt.style.width=e.width+"px",Yt.style.height=e.height+"px",F._l=e.left,F._t=e.top,i.sky&&(Yt.style.backgroundImage="url("+i.sky+"),linear-gradient(#05081a,#1a1740 20%,#2a2a5a 28%,#11141f 28.2%)",Yt.style.backgroundSize=340/Jn*e.width+"px "+190/un*e.height+"px,100% 100%",Yt.style.backgroundPosition="0 "+-34/un*e.height+"px,0 0",Yt.style.backgroundRepeat="repeat-x,no-repeat")),i.mood&&F._mood!==i.mood.k){F._mood=i.mood.k,Ay(i.mood.k),F.hemi.color.set(i.mood.hs||13952255),F.hemi.groundColor.set(i.mood.hg||4210785);{let _=i.mood.nite||0,y=i.mood.lum||1;F.beamMat.opacity=.075*_,F.beamMat.visible=_>.05,F.glowMat.opacity=.82*_,F.glowMat.visible=_>.05;for(let p of F.tone)p.color.setScalar(y);for(let p of F.apron)p.color.set(i.mood.ap||1782564);Xf.value.set(i.mood.rim||16777215).multiplyScalar(i.mood.rk||.5)}if(dn.intensity=i.mood.sun,dn.color.set(i.mood.sc),F.hemi.intensity=i.mood.hemi,F.rim&&F.rim.color.set(i.mood.rim||i.mood.sc),F.beamMat&&F.beamMat.color.set(i.mood.sc),F.glowMat&&F.glowMat.color.set(i.mood.sc),Le.fog&&Le.fog.color.set(i.mood.fog||1119263),Le.fog&&(Le.fog.near=i.mood.fn||780,Le.fog.far=i.mood.ff||2200),Ct.toneMappingExposure=i.mood.ex||1,F.dGroups&&F.dGroups.forEach((_,y)=>_.visible=y===i.mood.k),F.atmo){let _=F.atmo.cfg[i.mood.k]||F.atmo.cfg[0];F.atmo.mat.color.setHex(_.col),F.atmo.mat.size=_.sz,F.atmo.mat.opacity=_.op}}if(F.atmo&&(F.atmo.pts.visible=!i.solo,!i.solo)){let _=F.atmo,y=_.cfg[F._mood||0]||_.cfg[0],p=_.pos,b=_.seed,D=i.now/1e3,S=Math.min(.05,i.dt||.016);for(let T=0;T<_.N;T++){let A=T*3,N=b[A+1];p[A]+=y.vx*S*N+Math.sin(D*1.3+b[A])*y.sw*S*.35,p[A+1]+=y.vy*S*N+Math.cos(D*1.7+b[A])*y.sw*S*.25,p[A+2]+=Math.cos(D*1.1+b[A])*y.sw*S*.3,p[A+1]<4?p[A+1]=120:p[A+1]>125&&(p[A+1]=6),p[A]<0?p[A]+=F.FL:p[A]>F.FL&&(p[A]-=F.FL),p[A+2]<-45?p[A+2]=F.FW+40:p[A+2]>F.FW+45&&(p[A+2]=-40)}_.pts.geometry.attributes.position.needsUpdate=!0}if(F.dPulse&&F._mood!=null){let _=i.now/420;for(let y=0;y<F.dPulse.length;y++){let p=F.dPulse[y];if(p.d===F._mood){let b=.88+.18*Math.sin(_+y*1.3);p.m.scale.set(b,b,b)}}}if(i.tex&&i.texKey!==Tf&&(Tf=i.texKey,ds.image=i.tex,ds.needsUpdate=!0,F.endCaps[0].material.color.set(i.teams[1].c1),F.endCaps[1].material.color.set(i.teams[0].c1)),i.hud&&F.drawJumbo){let _=i.hud.s0+"_"+i.hud.s1+"_"+i.hud.q+"_"+i.hud.cl+"_"+i.hud.dn+"_"+i.hud.n0;F._jKey!==_&&(F._jKey=_,F.drawJumbo(i.hud))}let c=i.camDir,l=i.cam.x,h=i.cam.l,u=i.foc||Gf,f=i.ch||F_;F._foc!==u&&(F._foc=u,Zn.fov=2*Math.atan((un-Mi)/u)*180/Math.PI,Zn.setViewOffset(Jn,2*(un-Mi),0,un-Mi-Mi,Jn,un),Zn.updateProjectionMatrix()),Zn.position.set(l,f,h),Zn.lookAt(l+c,f,h);let m=l+c*260;dn.position.set(m-c*160,420,h-240),dn.target.position.set(m,0,i.FW/2),i.stage&&(dn.position.set(m+150,330,i.FW/2+190),dn.target.position.set(600,0,i.FW/2)),ql.visible=Yl.visible=i.lines,ql.position.set(i.los,.25,i.FW/2),Yl.position.set(i.fdx,.3,i.FW/2);let x=Math.min(.05,i.dt),v=i.rNow!=null?i.rNow:i.now;for(let _ of i.players){let y=_.a3,p=ay(_,y),b=y.ghost||0;if((p.gh||0)!==b){if(!p.gh!=!b)for(let j of p.mats)j.transparent=!!b,j.needsUpdate=!0;p.gh=b;for(let j of p.mats)j.opacity=b||1}if(p.ang==null||i.solo||i.replay||i.repReset||p.px==null||Math.hypot(_.x-p.px,_.y-p.pz)>95)p.ang=_.ang,p.px=_.x,p.pz=_.y;else{let j=1-Math.exp(-x*42);p.px+=(_.x-p.px)*j,p.pz+=(_.y-p.pz)*j}let D=Da(y.face??_.ang,p.ang);i.replay&&y.face!=null&&(p.ang=y.face),i.replay||(p.ang+=D*(1-Math.exp(-x*(y.clip==="throw"||y.thrLock?52:21))));let S=22.5/p.bh*y.h*([1.04,1,1.05,.9][p.bi]||1),T=p.bi===y.body&&y.w||1;p.o.scale.set(S*T,S,S*T);let A=y.qbPkt&&y.clip!=="throw"&&!i.solo?Math.abs(Math.sin(v/175+p.ph))*(y.qbPkt===2?.42:.22):0;if(p.root.position.set(p.px+(y.pullX||0),(y.lift||0)+A,p.pz+(y.pullY||0)),p.root.rotation.y=Math.PI/2-(p.ang+(y.spin||0)),p.sh){p.sh.visible=!i.solo||i.solo===_.t+"_"+_.i;let j=Math.max(0,y.lift||0),te=Math.max(.55,1-j*.022)*(T*.6+.5);p.sh.position.set(p.root.position.x,i.stage?jl+.12:.2,p.root.position.z),p.sh.rotation.y=-p.ang;let ee=["knock","fall","bighit","sitfall","rollfall","trip"].includes(y.clip);p.sh.scale.set(te*(ee?1.65:1.07),1,te*(ee?.87:.73)),p.sh.material.opacity=Math.max(.14,.62-j*.018)}let N=Xl.test(y.clip)&&!y.stance&&!i.solo,G=(y.spinP||0)*.28*(y.spin>=0?1:-1),P=(y.spinP||0)*.26,I=N?Math.max(-.27,Math.min(.17,y.fwdA!=null?y.fwdA*(y.fwdA<0?62e-5:34e-5):(y.accF||0)*.24/(y.mass||1))):0,U=(y.bank||0)+(N?Math.max(-.36,Math.min(.36,-(y.latA||0)*58e-5-D*.2*(y.mass||1))):0)+G,O=(y.trench?.07:0)+(y.stumb?.28:N?Math.min(.24,(y.clip[3]==="_"?.02:y.clip==="sprint"?.14:(y.rate||1)*.1)+I):0)+P;i.repReset?(p.bank=U,p.lean=O,p.ix=0,p.iz=0):(p.bank=(p.bank||0)+(U-(p.bank||0))*Math.min(1,x*12),p.lean=(p.lean||0)+(O-(p.lean||0))*Math.min(1,x*11));let W=0,V=0;if(y.impT>0){let j=Math.cos(p.ang),te=Math.sin(p.ang),ee=Math.min(1,y.impT*4.5);W=((y.impX||0)*j+(y.impY||0)*te)*ee*.34,V=(-(y.impX||0)*te+(y.impY||0)*j)*ee*.34}p.ix=(p.ix||0)+(W-(p.ix||0))*Math.min(1,x*22),p.iz=(p.iz||0)+(V-(p.iz||0))*Math.min(1,x*22);let K=y.contact?.16:1;{let j=0,te=0;if(y.tilt){let B=Math.cos(p.ang),Me=Math.sin(p.ang);j=(y.tilt[0]*B+y.tilt[1]*Me)*.5,te=(-y.tilt[0]*Me+y.tilt[1]*B)*.52}let ee=i.repReset?1:Math.min(1,x*13);p.tf=(p.tf||0)+(j-(p.tf||0))*ee,p.tl=(p.tl||0)+(te-(p.tl||0))*ee}p.o.rotation.z=p.bank-p.iz*K-p.tl,p.o.rotation.x=p.lean+p.ix*K+p.tf;let k=Gi[y.clip]?y.clip:"idle",q=0;if(N&&!i.replay){let j=Math.hypot(p.px-(p.lastX??p.px),p.pz-(p.lastZ??p.pz)),te=y.trench?.64:y.speed>5&&x>0?Math.max(.12,Math.min(1.2,j/(x*y.speed))):1,ee=p.acts[k].getClip().duration||.5;p.stride=((p.stride??p.ph%1)+x*te*(y.rate||1)*Math.max(.88,Math.min(1.12,1/y.h))/ee)%1}p.lastX=p.px,p.lastZ=p.pz;let z=1-Math.exp(-x*(y.contact?28:i.replay?32:y.t!=null?k==="getup"?9:k==="throw"?45:25:N?18:14));for(let j in p.acts){let te=p.w[j]||0,ee=j===k?1:0,B=i.repReset?ee:te+(ee-te)*z;p.w[j]=B,q+=B}for(let j in p.acts){let te=p.acts[j];te.setEffectiveWeight(p.w[j]/(q||1));let ee=te.getClip().duration||1;if(j===k&&y.t!=null)te.paused=!0,te.time=Math.max(0,Math.min(ee-.02,y.t));else if(j===k&&i.replay&&y.rt!=null)te.paused=!0,te.time=(y.rt%ee+ee)%ee;else if(N&&!i.replay&&Xl.test(j))te.paused=!0,te.time=(p.stride+Cy(j))%1*ee;else{if(te.paused&&j!==k)continue;te.paused=!1,te.timeScale=Xl.test(j)?y.rate||1:y.irate||1}}if(p.mixer.update(x),p.st=i.repReset?y.stance?1:0:(p.st||0)+((y.stance?1:0)-(p.st||0))*Math.min(1,x*(y.stance?16:12)),y.stance&&(p.sk=y.stance,p.sm=y.mir),p.st>.02&&p.sk&&uy(p,p.ang,p.sk,p.sm,p.st,v),p.tw=i.repReset?y.trench?1:0:(p.tw||0)+((y.trench?1:0)-(p.tw||0))*Math.min(1,x*(y.trench?18:14)),y.trench&&(p.tr=y.trench),p.tw>.02&&p.tr&&p.st<.5&&fy(p,p.ang,p.tr,p.tw,v),p.pw=i.repReset?y.pose?1:0:(p.pw||0)+((y.pose?1:0)-(p.pw||0))*Math.min(1,x*9),y.pose&&(p.pk=y.pose,p.pd=y.poseDir),p.pw>.02&&p.pk&&p.bn.RightArm&&p.bn.LeftArm){p.root.updateMatrixWorld(!0),Yf(p,p.ang);let j=p.fx,te=p.fz,ee=p.bn,B=Me=>En.set(j*Me[0]-te*Me[1],Me[2],te*Me[0]+j*Me[1]).clone();if(p.pk==="point"){let Me=Math.sin(v/260)*.12;xe(ee.RightArm,ee.RightForeArm,B([.8,.55+Me,.3]),p.pw),xe(ee.RightForeArm,ee.RightHand,B([.9,.35+Me,.25]),p.pw)}else if(p.pk==="wrap")xe(ee.RightArm,ee.RightForeArm,B([.88,.48,-.12]),p.pw),xe(ee.RightForeArm,ee.RightHand,B([.62,-.55,.08]),p.pw),xe(ee.LeftArm,ee.LeftForeArm,B([.88,-.48,-.12]),p.pw),xe(ee.LeftForeArm,ee.LeftHand,B([.62,.55,.08]),p.pw);else if(p.pk==="brace")xe(ee.LeftArm,ee.LeftForeArm,B([.62,-.52,-.36]),p.pw),xe(ee.LeftForeArm,ee.LeftHand,B([.88,-.24,-.12]),p.pw);else if(p.pk==="swat"){let Me=y.swatP!=null?y.swatP:.5,de=Math.sin(Me*Math.PI),Se=.85*de-.25*(Me>.5?(Me-.5)*2:0);xe(ee.RightArm,ee.RightForeArm,B([.48+.42*Me,.26,Se]),p.pw),xe(ee.RightForeArm,ee.RightHand,B([.65+.3*Me,.08,Se+.16]),p.pw),xe(ee.LeftArm,ee.LeftForeArm,B([.25,-.52,-.25]),p.pw)}else if(p.pk==="stiff"){let Me=y.swatP==null?1:Math.min(1,(1-y.swatP)*2.6),de=y.swatDir==null?-.16:Math.max(-1.1,Math.min(.14,Da(y.swatDir,p.ang)));xe(ee.LeftArm,ee.LeftForeArm,B([Math.cos(de),Math.sin(de)-.12,.14]),p.pw*Me),xe(ee.LeftForeArm,ee.LeftHand,B([Math.cos(de),Math.sin(de),.12]),p.pw*Me)}else if(p.pk==="teeter"){let Me=v/85+p.ph,de=.45+.55*(y.poseK||.5);xe(ee.LeftArm,ee.LeftForeArm,B([.2+.35*Math.cos(Me),-.95,.25+.45*Math.sin(Me)]),p.pw*de),xe(ee.LeftForeArm,ee.LeftHand,B([.3+.5*Math.cos(Me+.6),-.75,.35+.5*Math.sin(Me+.6)]),p.pw*de)}else if(p.pk==="take"&&p.pd){let Me=Math.hypot(p.pd[0],p.pd[1])||1,de=p.pd[0]/Me,Se=p.pd[1]/Me;for(let ae of["Right","Left"]){let tt=ee[ae+"Arm"],ye=ee[ae+"ForeArm"],R=ee[ae+"Hand"];if(!tt||!ye||!R)continue;let w=ae==="Right"?1:-1;xe(tt,ye,B([.55,w*.5,-.45]),p.pw),xe(ye,R,B([.85,-w*.15,.1]),p.pw)}}else{let Me=Math.abs(Math.sin(v/170))*.5;xe(ee.RightArm,ee.RightForeArm,B([.1,.45,.9+Me]),p.pw),xe(ee.RightForeArm,ee.RightHand,B([.05,.2,1]),p.pw),xe(ee.LeftArm,ee.LeftForeArm,B([.1,-.45,.9+Me]),p.pw),xe(ee.LeftForeArm,ee.LeftHand,B([.05,-.2,1]),p.pw)}}if(p.pl=(p.pl||0)+((y.plant&&N?y.plant[0]:0)-(p.pl||0))*Math.min(1,x*(y.plant?30:11)),y.plant&&(p.plS=y.plant[1]),p.pl>.03&&N){let j=p.bn,te=p.plS>0?"Right":"Left",ee=p.plS>0?"Left":"Right",B=Me=>{let de=Math.cos(p.ang),Se=Math.sin(p.ang);return new L(de*Me[0]-Se*Me[1],Me[2],Se*Me[0]+de*Me[1]).normalize()};p.root.position.y-=1.7*p.pl*S/(22.5/p.bh),p.root.updateMatrixWorld(!0),xe(j[te+"UpLeg"],j[te+"Leg"],B([.34,p.plS*.62,-.86]),p.pl),xe(j[te+"Leg"],j[te+"Foot"],B([.02,p.plS*.5,-.95]),p.pl),xe(j[ee+"UpLeg"],j[ee+"Leg"],B([.5,p.plS*.12,-.75]),p.pl*.7),xe(j[ee+"Leg"],j[ee+"Foot"],B([-.6,p.plS*.1,-.7]),p.pl*.6)}y.contact||y.secure||["rollfall","sitfall","postrise","getup","bighit"].includes(k)?_y(p,y,i.repReset||i.dt>.08):p.Left=p.Right=null,Ty(p,y,i,x),xy(p,y,i,N);let X=i.ball.fly,se=!i.ball.holder&&X&&X.tgt===_&&X.dur-X.t<.4&&y.clip!=="knock"&&y.clip!=="fall"&&y.clip!=="bighit"&&y.clip!=="jumpcatch",ue=y.clip==="throw",fe=se||y.secure&&i.ball.holder===_||i.ball.holder===_&&!ue&&y.clip!=="knock"&&y.clip!=="fall"&&y.clip!=="bighit"&&y.clip!=="jumpcatch";y.give&&(p.gv=y.give);let be=se?"reach":y.secure||y.contact||y.clip==="sitfall"||y.clip==="rollfall"?"cradle":y.give?"give":y.cradle?"cradle":y.show?"show":y.qb?"ready":"tuck";if(fe&&(p.mode=be),ue?p.hold=0:i.repReset?p.hold=fe?1:0:p.hold+=((fe?1:0)-p.hold)*Math.min(1,x*(be==="cradle"||be==="ready"||i.replay?28:16)),p.hold>.02&&(p.root.updateMatrixWorld(!0),hy(p,p.ang+(y.spin||0),p.mode,p.hold,y.wind,0,y.clip==="spin",y.clip==="carry")),p.meshes&&p.meshes.length){let j=.48,te=.48;se||y.clip==="jumpcatch"||y.clip==="divecatch"?(j=.06,te=.06):i.ball.holder===_&&!ue?p.mode==="ready"||p.mode==="cradle"||p.mode==="give"?(j=.86,te=.86):p.mode==="show"?(j=1,te=.42):(j=1,te=p.pk==="stiff"&&p.pw>.3?.05:.66):y.grip?j=te=.15+.65*y.grip[2]:ue?(j=.82,te=.35):y.clip.startsWith("run")||y.clip==="sprint"?(j=.62,te=.62):y.clip==="cel_pound"||y.clip==="cel_stomp"?j=te=.95:(y.clip.startsWith("idle")||y.clip==="celebrate"||y.clip==="dance"||y.clip==="victory")&&(j=.22,te=.22);let ee=i.repReset?1:Math.min(1,x*18);p.gR=(p.gR||0)+(j-(p.gR||0))*ee,p.gL=(p.gL||0)+(te-(p.gL||0))*ee;for(let B of p.meshes)B.morphTargetInfluences&&B.morphTargetInfluences.length>=2&&(B.morphTargetInfluences[0]=p.gR,B.morphTargetInfluences[1]=p.gL)}{let j=0,te=0;if(y.look&&!i.solo&&!y.contact&&y.clip!=="sitfall"&&y.clip!=="rollfall"&&y.clip!=="bighit"&&y.clip!=="flip"&&y.clip!=="throw"&&y.clip!=="spin"){let B=y.look[0]-p.px,Me=y.look[1]-p.pz,de=Math.hypot(B,Me);de>10&&(j=Math.max(-.92,Math.min(.92,Da(Math.atan2(Me,B),p.ang))),te=Math.max(-.38,Math.min(.38,Math.atan2((y.look[2]||14)-16,de))))}let ee=Math.min(1,x*10);if(p.lyaw=(p.lyaw||0)+(j-(p.lyaw||0))*ee,p.lpit=(p.lpit||0)+(te-(p.lpit||0))*ee,(Math.abs(p.lyaw)>.02||Math.abs(p.lpit)>.02)&&p.bn.Head){let B=p.bn;B.neck&&(pn.setFromAxisAngle(Tt.set(0,1,0),-p.lyaw*.42),B.neck.quaternion.multiply(pn)),pn.setFromAxisAngle(Tt.set(0,1,0),-p.lyaw*.58),Vt.setFromAxisAngle(Tt.set(1,0,0),-p.lpit*.7),B.Head.quaternion.multiply(pn).multiply(Vt)}}if(J_(p,y,i,x),i.ball.holder===_&&p.hand){p.root.updateMatrixWorld(!0);let j=p.bn,te=ue?Math.cos(p.ang):p.fx!=null?p.fx:Math.cos(p.ang),ee=ue?Math.sin(p.ang):p.fx!=null?p.fz:Math.sin(p.ang),B=-ee,Me=te;if(j.RightForeArm){j.RightForeArm.getWorldPosition(Qe),p.hand.getWorldPosition(st),kt.copy(st).sub(Qe);let de=Math.max(2,kt.length()),Se=ue?"throw":y.clip==="jumpcatch"?"cradle":p.mode,ae=9,tt=p.px,ye=p.pz;if(j.RightArm&&j.LeftArm){let ne=Tt.clone();j.RightArm.getWorldPosition(ne);let ie=En.clone();j.LeftArm.getWorldPosition(ie),ae=Math.max(4,ne.distanceTo(ie)),tt=(ne.x+ie.x)/2,ye=(ne.z+ie.z)/2}let R=.82;if(Re.scale.set(1.4,R,R),Se==="throw")Re.position.copy(st).addScaledVector(kt,.18),Re.position.y+=.28,je.set(te,.18,ee).normalize(),St.set(0,1,0),zt.crossVectors(je,St).normalize(),St.crossVectors(zt,je).normalize(),Re.quaternion.setFromRotationMatrix(Ea.makeBasis(je,St,zt));else if((Se==="ready"||Se==="cradle"||Se==="give")&&j.LeftHand){j.LeftHand.getWorldPosition(En);let ne=Se==="ready"?.52:.5,ie=zt.set(0,0,0);j.LeftForeArm&&(j.LeftForeArm.getWorldPosition(je),ie.copy(En).sub(je));let oe=Qe.copy(st).addScaledVector(kt,.28),pe=En.clone().addScaledVector(ie,.28);Re.position.set(oe.x*ne+pe.x*(1-ne)+te*.45,oe.y*ne+pe.y*(1-ne)+.26,oe.z*ne+pe.z*(1-ne)+ee*.45),je.set(te*.48-B*.18,.72,ee*.48-Me*.18).normalize(),St.set(te*.68,.42,ee*.68).normalize(),zt.crossVectors(je,St).normalize(),St.crossVectors(zt,je).normalize(),Re.quaternion.setFromRotationMatrix(Ea.makeBasis(je,St,zt));let ce=Re.position.x-tt,_e=Re.position.z-ye,Te=Math.hypot(ce,_e)||1,Ie=ae*.28+R;if(Te<Ie&&(Re.position.x=tt+ce/Te*Ie,Re.position.z=ye+_e/Te*Ie),y.secure&&j.Hips){j.Hips.getWorldPosition(Dt),j.LeftArm.getWorldPosition(Qe),j.RightArm.getWorldPosition(st),_n.subVectors(st,Qe).normalize(),Tt.copy(Qe).lerp(st,.5),En.subVectors(Tt,Dt).normalize(),kt.crossVectors(En,_n).normalize(),Ze.copy(Tt).lerp(Dt,.37).addScaledVector(kt,ae*(p.bi===3?.62:.41)+.88),Ze.y=Math.max(1.05,Ze.y);let re=y.fold||0;Re.position.lerp(Ze,re),pn.setFromUnitVectors(je.set(1,0,0),_n),Re.quaternion.slerp(pn,re);for(let $e of[-1,1])Ze.copy(Re.position).addScaledVector(_n,1.34*$e),kn.copy(_n).multiplyScalar($e).addScaledVector(En,-1.5),Jr(p,$e===1?"Right":"Left",Ze,kn,re)}}else if(Se==="show")Re.position.copy(st).addScaledVector(kt,.22),Re.position.y+=.68,je.copy(kt).normalize(),St.set(te,.2,ee).normalize(),zt.crossVectors(je,St).normalize(),St.crossVectors(zt,je).normalize(),Re.quaternion.setFromRotationMatrix(Ea.makeBasis(je,St,zt));else{je.copy(kt).normalize(),St.set(B*.08+te*.08,.99,Me*.08+ee*.08),St.addScaledVector(je,-St.dot(je)),St.lengthSq()<1e-4&&St.set(0,1,0),St.normalize(),zt.crossVectors(je,St).normalize(),zt.x*B+zt.z*Me<0&&zt.negate();let ne=Math.max(.56,Math.min(1.36,de*(Ut[p.bi]&&Ut[p.bi].faRatio||.22)));Re.position.copy(Qe).addScaledVector(je,de*(y.clip==="stiff"||y.clip==="stumble"?.64:.46)).addScaledVector(St,ne+R*.72).addScaledVector(zt,-.22);let ie=j.Spine||j.Hips,oe=j.Spine02||j.Spine01||j.RightArm;if(ie&&oe){let Te=new L,Ie=new L;ie.getWorldPosition(Te),oe.getWorldPosition(Ie);let re=Ie.clone().sub(Te),$e=re.lengthSq()||1,Xe=Math.max(0,Math.min(1,Re.position.clone().sub(Te).dot(re)/$e)),Be=Te.addScaledVector(re,Xe),Ce=Re.position.clone().sub(Be);Ce.y=0;let Ee=Ce.length()||.01,ze=ae*.25+R*.72;if(Ee<ze){let nt=ze-Ee;Re.position.x+=(B*.82+te*.57)*nt,Re.position.z+=(Me*.82+ee*.57)*nt}}{let Te=Math.max(0,Math.min(1,Re.position.clone().sub(Qe).dot(je)/de)),Ie=Qe.clone().addScaledVector(je,Te*de),re=Re.position.distanceTo(Ie),$e=ne+R*.72;re<$e&&Re.position.addScaledVector(St,$e-re)}let pe=je.clone().addScaledVector(zt,-.08).normalize(),ce=St.clone().multiplyScalar(.45).addScaledVector(zt,.89).normalize(),_e=new L().crossVectors(pe,ce).normalize();ce.crossVectors(_e,pe).normalize(),Re.quaternion.setFromRotationMatrix(Ea.makeBasis(pe,ce,_e))}let Z=_.t+"_"+_.i;(F._bh!==Z||i.repReset)&&(F._bh=Z,F._bt=i.replay||i.repReset?1:0),i.replay&&(F._bt=1),F._bt=Math.min(1,(F._bt||0)+x*(Se==="throw"||Se==="cradle"?24:14)),F._bt<1&&F._bp?(Tt.copy(Re.position),Re.position.copy(F._bp).lerp(Tt,F._bt*F._bt)):F._bp=F._bp||new L,F._bt>=1&&F._bp.copy(Re.position)}else p.hand.getWorldPosition(Tt),Re.position.copy(Tt)}}if(!i.solo)for(let _ of i.players){let y=fn.get(_.t+"_"+_.i);if(!y)continue;let p=_.a3.hands,b=p&&fn.get(p[0]),D=!!b&&b.root.visible!==!1;if(y.hg=i.repReset?D?p[1]:0:(y.hg||0)+((D?p[1]:0)-(y.hg||0))*Math.min(1,x*13),D&&(y.hk=p[0]),y.hg>.04){let S=fn.get(y.hk);S&&dy(y,S,y.hg,i.now)}}if(i.ball.holder){let _=i.ball.holder,y=fn.get(_.t+"_"+_.i);if(y&&_.a3?.fendKey&&_.a3.clip==="stiff"){let p=fn.get(_.a3.fendKey),b=y.bn.LeftArm;if(p?.bn.LeftArm&&p.bn.RightArm&&b){b.getWorldPosition(Dt),p.bn.LeftArm.getWorldPosition(Ze),p.bn.RightArm.getWorldPosition(_n),_n.distanceToSquared(Dt)<Ze.distanceToSquared(Dt)&&Ze.copy(_n);let D=_.a3.swatP||0,S=Math.min(1,D*6,(1-D)*2.8);kn.set(Math.sin(y.ang),-.65,-Math.cos(y.ang)),Ze.lerp(Dt,.17),Jr(y,"Left",Ze,kn,S)}}if(y)for(let p of i.players){let b=fn.get(p.t+"_"+p.i);p.a3.grip?(Uf(b,y,Math.min(1,p.a3.grip[2]*1.6),i.repReset,x),py(b,y,p.a3.grip[2])):b!==y&&p.t!==_.t&&p.a3.stumb&&Math.hypot(p.x-_.x,p.y-_.y)<34?Uf(b,y,1,i.repReset||!b.hs,x):b.hv&&(b.hv.set(0,0,0),b.hs=0)}}let g=new Set(i.players.map(_=>_.t+"_"+_.i));for(let[_,y]of fn){let p=g.has(_)&&(!i.solo||_===i.solo);y.root.visible=p,y.sh&&(y.sh.visible=p)}Re.visible=!i.solo,vi&&(vi.visible=!i.solo);let d=i.ball,E=i.rNow!=null?i.rNow:i.now;if(!d.holder){F._bh=null,Re.scale.set(1.76,1.04,1.04);let _=d.x,y=Math.max(2.6,d.z||2.6),p=d.y;if(d.fly){let b=Math.max(0,Math.min(1,d.fly.t/d.fly.dur));y=(d.z||12)+3.5;let D=d.fly.x0+"_"+d.fly.y0+"_"+d.fly.x1+"_"+d.fly.y1;if(F._flyKey!==D&&(F._flyKey=D,F._off=null,!i.replay)){let S=null;for(let A of i.players)A.t===d.fly.from&&A.thrAt&&(!S||A.thrAt>S.thrAt)&&(S=A);let T=S&&fn.get(S.t+"_"+S.i);T&&T.hand&&i.now-S.thrAt<400&&(T.root.updateMatrixWorld(!0),T.hand.getWorldPosition(Tt),F._off=new L(Tt.x-d.fly.x0,Tt.y-y,Tt.z-d.fly.y0))}if(F._off&&!i.replay){let S=1-Math.min(1,b*3.2);_+=F._off.x*S,y+=F._off.y*S,p+=F._off.z*S}if(b>.7&&d.fly.tgt){let S=fn.get(d.fly.tgt.t+"_"+d.fly.tgt.i);if(S&&S.bn&&S.bn.RightHand&&S.bn.LeftHand){let T=Math.hypot(d.fly.tgt.x-d.fly.x1,d.fly.tgt.y-d.fly.y1);if(T<24){S.bn.RightHand.getWorldPosition(Qe),S.bn.LeftHand.getWorldPosition(st);let A=(Qe.y+st.y)/2,N=Math.max(0,(b-.7)/.3),G=N*N*(3-2*N)*Math.max(0,Math.min(1,(24-T)/12));y+=(Math.max(6,Math.min(32,A))-y)*G,_+=((Qe.x+st.x)*.5-_)*G,p+=((Qe.z+st.z)*.5-p)*G}}}}else d.free||(y=2.6);if(Re.position.set(_,y,p),F._bp||(F._bp=new L),F._bp.copy(Re.position),d.fly){let b=d.fly,D=Math.atan2(b.y1-b.y0,b.x1-b.x0),S=Math.min(1,b.t/b.dur),T=b.wobble||0,A=Math.atan2(4*(1-2*S)*b.arc-3,Math.hypot(b.x1-b.x0,b.y1-b.y0)||1),N=-D;if(b.type==="tip"||b.type==="pitch")Re.rotation.set(0,N,E/55,"YZX");else{let G=b.type==="bullet"?42:b.type==="touch"?58:84;T>0&&(A+=Math.sin(E/48)*.32*T,N+=Math.cos(E/48)*.26*T),Re.rotation.set(E/(G*(1+T*.65)),N,A,"YZX")}}else d.free?Re.rotation.set(0,-Math.atan2(d.free.vy,d.free.vx),d.free.rot,"YZX"):Re.rotation.set(0,d.restAng||0,0,"YZX")}if(vi&&!i.solo){let _=Math.max(0,Re.position.y-2),y=Math.max(.42,1.05-_*.011);vi.position.set(Re.position.x,.24,Re.position.z),vi.scale.set(y,1,y),vi.material.opacity=Math.max(.12,.68-_*.008)}F.updateStands(i,x);let M=i.view||F.dbg;if(F.dome){let _=M?M.p:[Zn.position.x,0,Zn.position.z];F.dome.position.set(_[0],2400*(.5-.14)-60,_[2]),F.domeTop.position.set(_[0],2400*.86-62,_[2]),F.dome.visible=F.domeTop.visible=!i.noSky}if(M){F.dc||(F.dc=new Lt(30,Jn/un,1,4e3)),F.dc.fov!==(M.fov||30)&&(F.dc.fov=M.fov||30,F.dc.updateProjectionMatrix()),M.sx!=null?F.dc.setViewOffset(Jn,un,Jn/2-M.sx,M.sy!=null?un/2-M.sy:0,Jn,un):F.dc.view&&F.dc.view.enabled&&F.dc.clearViewOffset(),F.dc.position.set(...M.p),F.dc.lookAt(...M.l);let _=Le.fog;i.view&&(Le.fog=null);let y=i.stage&&F._stageData;y&&(F.stage||(F.stage=Ry(y)),Vf(!0)),Ct.render(Le,F.dc),y&&Vf(!1),Le.fog=_}else Ct.render(Le,Zn);return!0};F.show=function(i){Yt&&F.on!==i&&(F.on=i,Yt.style.display=i?"block":"none",fs.style.background=i?"transparent":"#000")};F.perf=()=>({lowPower:Et,tier:ei.tier,scale:Fa[ei.tier][0],frameMs:ei.avg,fans:F.fans?F.fans.length:0,crowdDraws:1,draws:Ct?.info.render.calls,triangles:Ct?.info.render.triangles,shadows:!!(Ct&&Ct.shadowMap&&Ct.shadowMap.enabled)});F.clipState=(i,e)=>{let t=fn.get(i);if(!t||!t.acts)return null;let n=t.acts[e]||t.acts.idle;return n?{t:n.time,d:n.getClip().duration||1}:null};F._dbg=()=>({ballM:Re,actors:fn,bodies:Ut});F.canvas=()=>Yt;window.G3D=F;})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
