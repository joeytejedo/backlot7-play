(()=>{var $f=0,ih=1,jf=2;var ku=1,jc=2,ai=3,Wn=0,$t=1,Xt=2;var Pi=0,ks=1,Ws=2,sh=3,rh=4,Qf=5,$i=100,ed=101,td=102,oh=103,ah=104,nd=200,id=201,sd=202,rd=203,xc=204,_c=205,od=206,ad=207,cd=208,ld=209,hd=210,ud=211,fd=212,dd=213,pd=214,md=0,gd=1,xd=2,Po=3,_d=4,yd=5,vd=6,Md=7,Vu=0,bd=1,Sd=2,Li=0,Ed=1,Td=2,wd=3,Ad=4,Qc=5,Rd=6,ch="attached",Cd="detached",Gu=300,Xs=301,qs=302,yc=303,vc=304,da=306,dn=1e3,Mn=1001,Lr=1002,Ut=1003,Lo=1004;var wr=1005;var on=1006,el=1007;var Di=1008;var Ii=1009,Pd=1010,Ld=1011,tl=1012,Wu=1013,Ri=1014,li=1015,Ir=1016,Xu=1017,qu=1018,es=1020,Id=1021,wn=1023,Dd=1024,Ud=1025,ts=1026,Ys=1027,Nd=1028,Yu=1029,Fd=1030,Zu=1031,Ku=1033,Oa=33776,Ba=33777,Ha=33778,za=33779,lh=35840,hh=35841,uh=35842,fh=35843,Ju=36196,dh=37492,ph=37496,mh=37808,gh=37809,xh=37810,_h=37811,yh=37812,vh=37813,Mh=37814,bh=37815,Sh=37816,Eh=37817,Th=37818,wh=37819,Ah=37820,Rh=37821,ka=36492,Ch=36494,Ph=36495,Od=36283,Lh=36284,Ih=36285,Dh=36286,Bd=2200,Hd=2201,zd=2202,Zs=2300,is=2301,Va=2302,Os=2400,Bs=2401,Io=2402,nl=2500,kd=2501,$u=0,pa=1,Gr=2,ju=3e3,ns=3001,Vd=3200,Gd=3201,Qu=0,Wd=1,An="",Ye="srgb",Nt="srgb-linear",il="display-p3",ma="display-p3-linear",Do="linear",pt="srgb",Uo="rec709",No="p3";var gs=7680;var Uh=519,Xd=512,qd=513,Yd=514,ef=515,Zd=516,Kd=517,Jd=518,$d=519,Mc=35044;var Nh="300 es",bc=1035,hi=2e3,Fo=2001,ui=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Zt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Fh=1234567,Ar=Math.PI/180,Ks=180/Math.PI;function On(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Zt[i&255]+Zt[i>>8&255]+Zt[i>>16&255]+Zt[i>>24&255]+"-"+Zt[e&255]+Zt[e>>8&255]+"-"+Zt[e>>16&15|64]+Zt[e>>24&255]+"-"+Zt[t&63|128]+Zt[t>>8&255]+"-"+Zt[t>>16&255]+Zt[t>>24&255]+Zt[n&255]+Zt[n>>8&255]+Zt[n>>16&255]+Zt[n>>24&255]).toLowerCase()}function Jt(i,e,t){return Math.max(e,Math.min(t,i))}function sl(i,e){return(i%e+e)%e}function jd(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Qd(i,e,t){return i!==e?(t-i)/(e-i):0}function Rr(i,e,t){return(1-t)*i+t*e}function ep(i,e,t,n){return Rr(i,e,1-Math.exp(-t*n))}function tp(i,e=1){return e-Math.abs(sl(i,e*2)-e)}function np(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function ip(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function sp(i,e){return i+Math.floor(Math.random()*(e-i+1))}function rp(i,e){return i+Math.random()*(e-i)}function op(i){return i*(.5-Math.random())}function ap(i){i!==void 0&&(Fh=i);let e=Fh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function cp(i){return i*Ar}function lp(i){return i*Ks}function Sc(i){return(i&i-1)===0&&i!==0}function hp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Oo(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function up(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),f=a((e-n)/2),m=r((n-e)/2),x=a((n-e)/2);switch(s){case"XYX":i.set(o*h,c*u,c*f,o*l);break;case"YZY":i.set(c*f,o*h,c*u,o*l);break;case"ZXZ":i.set(c*u,c*f,o*h,o*l);break;case"XZX":i.set(o*h,c*x,c*m,o*l);break;case"YXY":i.set(c*m,o*h,c*x,o*l);break;case"ZYZ":i.set(c*x,c*m,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Gn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ct(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var tf={DEG2RAD:Ar,RAD2DEG:Ks,generateUUID:On,clamp:Jt,euclideanModulo:sl,mapLinear:jd,inverseLerp:Qd,lerp:Rr,damp:ep,pingpong:tp,smoothstep:np,smootherstep:ip,randInt:sp,randFloat:rp,randFloatSpread:op,seededRandom:ap,degToRad:cp,radToDeg:lp,isPowerOfTwo:Sc,ceilPowerOfTwo:hp,floorPowerOfTwo:Oo,setQuaternionFromProperEuler:up,normalize:ct,denormalize:Gn},Ue=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Jt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},We=class i{constructor(e,t,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],m=n[5],x=n[8],v=s[0],g=s[3],d=s[6],E=s[1],M=s[4],_=s[7],y=s[2],p=s[5],S=s[8];return r[0]=a*v+o*E+c*y,r[3]=a*g+o*M+c*p,r[6]=a*d+o*_+c*S,r[1]=l*v+h*E+u*y,r[4]=l*g+h*M+u*p,r[7]=l*d+h*_+u*S,r[2]=f*v+m*E+x*y,r[5]=f*g+m*M+x*p,r[8]=f*d+m*_+x*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,f=o*c-h*r,m=l*r-a*c,x=t*u+n*f+s*m;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/x;return e[0]=u*v,e[1]=(s*l-h*n)*v,e[2]=(o*n-s*a)*v,e[3]=f*v,e[4]=(h*t-s*c)*v,e[5]=(s*r-o*t)*v,e[6]=m*v,e[7]=(n*c-l*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Ga.makeScale(e,t)),this}rotate(e){return this.premultiply(Ga.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ga.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ga=new We;function nf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Dr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function fp(){let i=Dr("canvas");return i.style.display="block",i}var Oh={};function Cr(i){i in Oh||(Oh[i]=!0,console.warn(i))}var Bh=new We().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Hh=new We().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),jr={[Nt]:{transfer:Do,primaries:Uo,toReference:i=>i,fromReference:i=>i},[Ye]:{transfer:pt,primaries:Uo,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[ma]:{transfer:Do,primaries:No,toReference:i=>i.applyMatrix3(Hh),fromReference:i=>i.applyMatrix3(Bh)},[il]:{transfer:pt,primaries:No,toReference:i=>i.convertSRGBToLinear().applyMatrix3(Hh),fromReference:i=>i.applyMatrix3(Bh).convertLinearToSRGB()}},dp=new Set([Nt,ma]),tt={enabled:!0,_workingColorSpace:Nt,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!dp.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,e,t){if(this.enabled===!1||e===t||!e||!t)return i;let n=jr[e].toReference,s=jr[t].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,e){return this.convert(i,this._workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this._workingColorSpace)},getPrimaries:function(i){return jr[i].primaries},getTransfer:function(i){return i===An?Do:jr[i].transfer}};function Vs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Wa(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var xs,Bo=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{xs===void 0&&(xs=Dr("canvas")),xs.width=e.width,xs.height=e.height;let n=xs.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=xs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Dr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Vs(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Vs(t[n]/255)*255):t[n]=Vs(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},pp=0,Ho=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:pp++}),this.uuid=On(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Xa(s[a].image)):r.push(Xa(s[a]))}else r=Xa(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Xa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Bo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var mp=0,Lt=class i extends ui{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Mn,s=Mn,r=on,a=Di,o=wn,c=Ii,l=i.DEFAULT_ANISOTROPY,h=An){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:mp++}),this.uuid=On(),this.name="",this.source=new Ho(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Ue(0,0),this.repeat=new Ue(1,1),this.center=new Ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(Cr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===ns?Ye:An),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Gu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case dn:e.x=e.x-Math.floor(e.x);break;case Mn:e.x=e.x<0?0:1;break;case Lr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case dn:e.y=e.y-Math.floor(e.y);break;case Mn:e.y=e.y<0?0:1;break;case Lr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Cr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Ye?ns:ju}set encoding(e){Cr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===ns?Ye:An}};Lt.DEFAULT_IMAGE=null;Lt.DEFAULT_MAPPING=Gu;Lt.DEFAULT_ANISOTROPY=1;var at=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],m=c[5],x=c[9],v=c[2],g=c[6],d=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(x-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(x+g)<.1&&Math.abs(l+m+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(l+1)/2,_=(m+1)/2,y=(d+1)/2,p=(h+f)/4,S=(u+v)/4,D=(x+g)/4;return M>_&&M>y?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=p/n,r=S/n):_>y?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=p/s,r=D/s):y<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(y),n=S/r,s=D/r),this.set(n,s,r,t),this}let E=Math.sqrt((g-x)*(g-x)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(E)<.001&&(E=1),this.x=(g-x)/E,this.y=(u-v)/E,this.z=(f-h)/E,this.w=Math.acos((l+m+d-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ec=class extends ui{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new at(0,0,e,t),this.scissorTest=!1,this.viewport=new at(0,0,e,t);let s={width:e,height:t,depth:1};n.encoding!==void 0&&(Cr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===ns?Ye:An),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:on,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new Lt(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){(this.width!==e||this.height!==t||this.depth!==n)&&(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Ho(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},fi=class extends Ec{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},zo=class extends Lt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ut,this.minFilter=Ut,this.wrapR=Mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Tc=class extends Lt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ut,this.minFilter=Ut,this.wrapR=Mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var st=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],m=r[a+1],x=r[a+2],v=r[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=f,e[t+1]=m,e[t+2]=x,e[t+3]=v;return}if(u!==v||c!==f||l!==m||h!==x){let g=1-o,d=c*f+l*m+h*x+u*v,E=d>=0?1:-1,M=1-d*d;if(M>Number.EPSILON){let y=Math.sqrt(M),p=Math.atan2(y,d*E);g=Math.sin(g*p)/y,o=Math.sin(o*p)/y}let _=o*E;if(c=c*g+f*_,l=l*g+m*_,h=h*g+x*_,u=u*g+v*_,g===1-o){let y=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=y,l*=y,h*=y,u*=y}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],f=r[a+1],m=r[a+2],x=r[a+3];return e[t]=o*x+h*u+c*m-l*f,e[t+1]=c*x+h*f+l*u-o*m,e[t+2]=l*x+h*m+o*f-c*u,e[t+3]=h*x-o*u-c*f-l*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),f=c(n/2),m=c(s/2),x=c(r/2);switch(a){case"XYZ":this._x=f*h*u+l*m*x,this._y=l*m*u-f*h*x,this._z=l*h*x+f*m*u,this._w=l*h*u-f*m*x;break;case"YXZ":this._x=f*h*u+l*m*x,this._y=l*m*u-f*h*x,this._z=l*h*x-f*m*u,this._w=l*h*u+f*m*x;break;case"ZXY":this._x=f*h*u-l*m*x,this._y=l*m*u+f*h*x,this._z=l*h*x+f*m*u,this._w=l*h*u-f*m*x;break;case"ZYX":this._x=f*h*u-l*m*x,this._y=l*m*u+f*h*x,this._z=l*h*x-f*m*u,this._w=l*h*u+f*m*x;break;case"YZX":this._x=f*h*u+l*m*x,this._y=l*m*u+f*h*x,this._z=l*h*x-f*m*u,this._w=l*h*u-f*m*x;break;case"XZY":this._x=f*h*u-l*m*x,this._y=l*m*u-f*h*x,this._z=l*h*x+f*m*u,this._w=l*h*u+f*m*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=n+o+u;if(f>0){let m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(h-c)*m,this._y=(r-l)*m,this._z=(a-s)*m}else if(n>o&&n>u){let m=2*Math.sqrt(1+n-o-u);this._w=(h-c)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+l)/m}else if(o>u){let m=2*Math.sqrt(1+o-n-u);this._w=(r-l)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(c+h)/m}else{let m=2*Math.sqrt(1+u-n-o);this._w=(a-s)/m,this._x=(r+l)/m,this._y=(c+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Jt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let m=1-t;return this._w=m*a+t*this._w,this._x=m*n+t*this._x,this._y=m*s+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(s),n*Math.sin(r),n*Math.cos(r),t*Math.sin(s))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(zh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(zh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return qa.copy(this).projectOnVector(e),this.sub(qa)}reflect(e){return this.sub(qa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Jt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},qa=new I,zh=new st,Rn=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Un.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Un.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Un.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Un):Un.fromBufferAttribute(r,a),Un.applyMatrix4(e.matrixWorld),this.expandByPoint(Un);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Qr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Qr.copy(n.boundingBox)),Qr.applyMatrix4(e.matrixWorld),this.union(Qr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Un),Un.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(gr),eo.subVectors(this.max,gr),_s.subVectors(e.a,gr),ys.subVectors(e.b,gr),vs.subVectors(e.c,gr),Si.subVectors(ys,_s),Ei.subVectors(vs,ys),qi.subVectors(_s,vs);let t=[0,-Si.z,Si.y,0,-Ei.z,Ei.y,0,-qi.z,qi.y,Si.z,0,-Si.x,Ei.z,0,-Ei.x,qi.z,0,-qi.x,-Si.y,Si.x,0,-Ei.y,Ei.x,0,-qi.y,qi.x,0];return!Ya(t,_s,ys,vs,eo)||(t=[1,0,0,0,1,0,0,0,1],!Ya(t,_s,ys,vs,eo))?!1:(to.crossVectors(Si,Ei),t=[to.x,to.y,to.z],Ya(t,_s,ys,vs,eo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Un).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Un).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ti),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},ti=[new I,new I,new I,new I,new I,new I,new I,new I],Un=new I,Qr=new Rn,_s=new I,ys=new I,vs=new I,Si=new I,Ei=new I,qi=new I,gr=new I,eo=new I,to=new I,Yi=new I;function Ya(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Yi.fromArray(i,r);let o=s.x*Math.abs(Yi.x)+s.y*Math.abs(Yi.y)+s.z*Math.abs(Yi.z),c=e.dot(Yi),l=t.dot(Yi),h=n.dot(Yi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var gp=new Rn,xr=new I,Za=new I,bn=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):gp.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;xr.subVectors(e,this.center);let t=xr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(xr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Za.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(xr.copy(e.center).add(Za)),this.expandByPoint(xr.copy(e.center).sub(Za))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},ni=new I,Ka=new I,no=new I,Ti=new I,Ja=new I,io=new I,$a=new I,Js=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ni)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ni.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ni.copy(this.origin).addScaledVector(this.direction,t),ni.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ka.copy(e).add(t).multiplyScalar(.5),no.copy(t).sub(e).normalize(),Ti.copy(this.origin).sub(Ka);let r=e.distanceTo(t)*.5,a=-this.direction.dot(no),o=Ti.dot(this.direction),c=-Ti.dot(no),l=Ti.lengthSq(),h=Math.abs(1-a*a),u,f,m,x;if(h>0)if(u=a*c-o,f=a*o-c,x=r*h,u>=0)if(f>=-x)if(f<=x){let v=1/h;u*=v,f*=v,m=u*(u+a*f+2*o)+f*(a*u+f+2*c)+l}else f=r,u=Math.max(0,-(a*f+o)),m=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(a*f+o)),m=-u*u+f*(f+2*c)+l;else f<=-x?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-c),r),m=-u*u+f*(f+2*c)+l):f<=x?(u=0,f=Math.min(Math.max(-r,-c),r),m=f*(f+2*c)+l):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-c),r),m=-u*u+f*(f+2*c)+l);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),m=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ka).addScaledVector(no,f),m}intersectSphere(e,t){ni.subVectors(e.center,this.origin);let n=ni.dot(this.direction),s=ni.dot(ni)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ni)!==null}intersectTriangle(e,t,n,s,r){Ja.subVectors(t,e),io.subVectors(n,e),$a.crossVectors(Ja,io);let a=this.direction.dot($a),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ti.subVectors(this.origin,e);let c=o*this.direction.dot(io.crossVectors(Ti,io));if(c<0)return null;let l=o*this.direction.dot(Ja.cross(Ti));if(l<0||c+l>a)return null;let h=-o*Ti.dot($a);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ne=class i{constructor(e,t,n,s,r,a,o,c,l,h,u,f,m,x,v,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,h,u,f,m,x,v,g)}set(e,t,n,s,r,a,o,c,l,h,u,f,m,x,v,g){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=c,d[2]=l,d[6]=h,d[10]=u,d[14]=f,d[3]=m,d[7]=x,d[11]=v,d[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Ms.setFromMatrixColumn(e,0).length(),r=1/Ms.setFromMatrixColumn(e,1).length(),a=1/Ms.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=a*h,m=a*u,x=o*h,v=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=m+x*l,t[5]=f-v*l,t[9]=-o*c,t[2]=v-f*l,t[6]=x+m*l,t[10]=a*c}else if(e.order==="YXZ"){let f=c*h,m=c*u,x=l*h,v=l*u;t[0]=f+v*o,t[4]=x*o-m,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=m*o-x,t[6]=v+f*o,t[10]=a*c}else if(e.order==="ZXY"){let f=c*h,m=c*u,x=l*h,v=l*u;t[0]=f-v*o,t[4]=-a*u,t[8]=x+m*o,t[1]=m+x*o,t[5]=a*h,t[9]=v-f*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let f=a*h,m=a*u,x=o*h,v=o*u;t[0]=c*h,t[4]=x*l-m,t[8]=f*l+v,t[1]=c*u,t[5]=v*l+f,t[9]=m*l-x,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let f=a*c,m=a*l,x=o*c,v=o*l;t[0]=c*h,t[4]=v-f*u,t[8]=x*u+m,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=m*u+x,t[10]=f-v*u}else if(e.order==="XZY"){let f=a*c,m=a*l,x=o*c,v=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+v,t[5]=a*h,t[9]=m*u-x,t[2]=x*u-m,t[6]=o*h,t[10]=v*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(xp,e,_p)}lookAt(e,t,n){let s=this.elements;return yn.subVectors(e,t),yn.lengthSq()===0&&(yn.z=1),yn.normalize(),wi.crossVectors(n,yn),wi.lengthSq()===0&&(Math.abs(n.z)===1?yn.x+=1e-4:yn.z+=1e-4,yn.normalize(),wi.crossVectors(n,yn)),wi.normalize(),so.crossVectors(yn,wi),s[0]=wi.x,s[4]=so.x,s[8]=yn.x,s[1]=wi.y,s[5]=so.y,s[9]=yn.y,s[2]=wi.z,s[6]=so.z,s[10]=yn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],m=n[13],x=n[2],v=n[6],g=n[10],d=n[14],E=n[3],M=n[7],_=n[11],y=n[15],p=s[0],S=s[4],D=s[8],b=s[12],T=s[1],A=s[5],N=s[9],G=s[13],P=s[2],L=s[6],U=s[10],O=s[14],W=s[3],k=s[7],K=s[11],V=s[15];return r[0]=a*p+o*T+c*P+l*W,r[4]=a*S+o*A+c*L+l*k,r[8]=a*D+o*N+c*U+l*K,r[12]=a*b+o*G+c*O+l*V,r[1]=h*p+u*T+f*P+m*W,r[5]=h*S+u*A+f*L+m*k,r[9]=h*D+u*N+f*U+m*K,r[13]=h*b+u*G+f*O+m*V,r[2]=x*p+v*T+g*P+d*W,r[6]=x*S+v*A+g*L+d*k,r[10]=x*D+v*N+g*U+d*K,r[14]=x*b+v*G+g*O+d*V,r[3]=E*p+M*T+_*P+y*W,r[7]=E*S+M*A+_*L+y*k,r[11]=E*D+M*N+_*U+y*K,r[15]=E*b+M*G+_*O+y*V,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],m=e[14],x=e[3],v=e[7],g=e[11],d=e[15];return x*(+r*c*u-s*l*u-r*o*f+n*l*f+s*o*m-n*c*m)+v*(+t*c*m-t*l*f+r*a*f-s*a*m+s*l*h-r*c*h)+g*(+t*l*u-t*o*m-r*a*u+n*a*m+r*o*h-n*l*h)+d*(-s*o*h-t*c*u+t*o*f+s*a*u-n*a*f+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],m=e[11],x=e[12],v=e[13],g=e[14],d=e[15],E=u*g*l-v*f*l+v*c*m-o*g*m-u*c*d+o*f*d,M=x*f*l-h*g*l-x*c*m+a*g*m+h*c*d-a*f*d,_=h*v*l-x*u*l+x*o*m-a*v*m-h*o*d+a*u*d,y=x*u*c-h*v*c-x*o*f+a*v*f+h*o*g-a*u*g,p=t*E+n*M+s*_+r*y;if(p===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/p;return e[0]=E*S,e[1]=(v*f*r-u*g*r-v*s*m+n*g*m+u*s*d-n*f*d)*S,e[2]=(o*g*r-v*c*r+v*s*l-n*g*l-o*s*d+n*c*d)*S,e[3]=(u*c*r-o*f*r-u*s*l+n*f*l+o*s*m-n*c*m)*S,e[4]=M*S,e[5]=(h*g*r-x*f*r+x*s*m-t*g*m-h*s*d+t*f*d)*S,e[6]=(x*c*r-a*g*r-x*s*l+t*g*l+a*s*d-t*c*d)*S,e[7]=(a*f*r-h*c*r+h*s*l-t*f*l-a*s*m+t*c*m)*S,e[8]=_*S,e[9]=(x*u*r-h*v*r-x*n*m+t*v*m+h*n*d-t*u*d)*S,e[10]=(a*v*r-x*o*r+x*n*l-t*v*l-a*n*d+t*o*d)*S,e[11]=(h*o*r-a*u*r-h*n*l+t*u*l+a*n*m-t*o*m)*S,e[12]=y*S,e[13]=(h*v*s-x*u*s+x*n*f-t*v*f-h*n*g+t*u*g)*S,e[14]=(x*o*s-a*v*s-x*n*c+t*v*c+a*n*g-t*o*g)*S,e[15]=(a*u*s-h*o*s+h*n*c-t*u*c-a*n*f+t*o*f)*S,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,u=o+o,f=r*l,m=r*h,x=r*u,v=a*h,g=a*u,d=o*u,E=c*l,M=c*h,_=c*u,y=n.x,p=n.y,S=n.z;return s[0]=(1-(v+d))*y,s[1]=(m+_)*y,s[2]=(x-M)*y,s[3]=0,s[4]=(m-_)*p,s[5]=(1-(f+d))*p,s[6]=(g+E)*p,s[7]=0,s[8]=(x+M)*S,s[9]=(g-E)*S,s[10]=(1-(f+v))*S,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Ms.set(s[0],s[1],s[2]).length(),a=Ms.set(s[4],s[5],s[6]).length(),o=Ms.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Nn.copy(this);let l=1/r,h=1/a,u=1/o;return Nn.elements[0]*=l,Nn.elements[1]*=l,Nn.elements[2]*=l,Nn.elements[4]*=h,Nn.elements[5]*=h,Nn.elements[6]*=h,Nn.elements[8]*=u,Nn.elements[9]*=u,Nn.elements[10]*=u,t.setFromRotationMatrix(Nn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=hi){let c=this.elements,l=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s),m,x;if(o===hi)m=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Fo)m=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=hi){let c=this.elements,l=1/(t-e),h=1/(n-s),u=1/(a-r),f=(t+e)*l,m=(n+s)*h,x,v;if(o===hi)x=(a+r)*u,v=-2*u;else if(o===Fo)x=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=v,c[14]=-x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ms=new I,Nn=new Ne,xp=new I(0,0,0),_p=new I(1,1,1),wi=new I,so=new I,yn=new I,kh=new Ne,Vh=new st,ko=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(Jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Jt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Jt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Jt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return kh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(kh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Vh.setFromEuler(this),this.setFromQuaternion(Vh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ko.DEFAULT_ORDER="XYZ";var Vo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},yp=0,Gh=new I,bs=new st,ii=new Ne,ro=new I,_r=new I,vp=new I,Mp=new st,Wh=new I(1,0,0),Xh=new I(0,1,0),qh=new I(0,0,1),bp={type:"added"},Sp={type:"removed"},mt=class i extends ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yp++}),this.uuid=On(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new I,t=new ko,n=new st,s=new I(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ne},normalMatrix:{value:new We}}),this.matrix=new Ne,this.matrixWorld=new Ne,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Vo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return bs.setFromAxisAngle(e,t),this.quaternion.multiply(bs),this}rotateOnWorldAxis(e,t){return bs.setFromAxisAngle(e,t),this.quaternion.premultiply(bs),this}rotateX(e){return this.rotateOnAxis(Wh,e)}rotateY(e){return this.rotateOnAxis(Xh,e)}rotateZ(e){return this.rotateOnAxis(qh,e)}translateOnAxis(e,t){return Gh.copy(e).applyQuaternion(this.quaternion),this.position.add(Gh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Wh,e)}translateY(e){return this.translateOnAxis(Xh,e)}translateZ(e){return this.translateOnAxis(qh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ii.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ro.copy(e):ro.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),_r.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ii.lookAt(_r,ro,this.up):ii.lookAt(ro,_r,this.up),this.quaternion.setFromRotationMatrix(ii),s&&(ii.extractRotation(s.matrixWorld),bs.setFromRotationMatrix(ii),this.quaternion.premultiply(bs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(bp)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Sp)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ii.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ii.multiply(e.parent.matrixWorld)),e.applyMatrix4(ii),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,e,vp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,Mp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++){let r=t[n];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++){let o=s[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),m=a(e.animations),x=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};mt.DEFAULT_UP=new I(0,1,0);mt.DEFAULT_MATRIX_AUTO_UPDATE=!0;mt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Fn=new I,si=new I,ja=new I,ri=new I,Ss=new I,Es=new I,Yh=new I,Qa=new I,ec=new I,tc=new I,oo=!1,Qi=class i{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Fn.subVectors(e,t),s.cross(Fn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Fn.subVectors(s,t),si.subVectors(n,t),ja.subVectors(e,t);let a=Fn.dot(Fn),o=Fn.dot(si),c=Fn.dot(ja),l=si.dot(si),h=si.dot(ja),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,m=(l*c-o*h)*f,x=(a*h-o*c)*f;return r.set(1-m-x,x,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ri)===null?!1:ri.x>=0&&ri.y>=0&&ri.x+ri.y<=1}static getUV(e,t,n,s,r,a,o,c){return oo===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),oo=!0),this.getInterpolation(e,t,n,s,r,a,o,c)}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,ri)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ri.x),c.addScaledVector(a,ri.y),c.addScaledVector(o,ri.z),c)}static isFrontFacing(e,t,n,s){return Fn.subVectors(n,t),si.subVectors(e,t),Fn.cross(si).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Fn.subVectors(this.c,this.b),si.subVectors(this.a,this.b),Fn.cross(si).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,s,r){return oo===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),oo=!0),i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Ss.subVectors(s,n),Es.subVectors(r,n),Qa.subVectors(e,n);let c=Ss.dot(Qa),l=Es.dot(Qa);if(c<=0&&l<=0)return t.copy(n);ec.subVectors(e,s);let h=Ss.dot(ec),u=Es.dot(ec);if(h>=0&&u<=h)return t.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(n).addScaledVector(Ss,a);tc.subVectors(e,r);let m=Ss.dot(tc),x=Es.dot(tc);if(x>=0&&m<=x)return t.copy(r);let v=m*l-c*x;if(v<=0&&l>=0&&x<=0)return o=l/(l-x),t.copy(n).addScaledVector(Es,o);let g=h*x-m*u;if(g<=0&&u-h>=0&&m-x>=0)return Yh.subVectors(r,s),o=(u-h)/(u-h+(m-x)),t.copy(s).addScaledVector(Yh,o);let d=1/(g+v+f);return a=v*d,o=f*d,t.copy(n).addScaledVector(Ss,a).addScaledVector(Es,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},sf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ai={h:0,s:0,l:0},ao={h:0,s:0,l:0};function nc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Te=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ye){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=tt.workingColorSpace){return this.r=e,this.g=t,this.b=n,tt.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=tt.workingColorSpace){if(e=sl(e,1),t=Jt(t,0,1),n=Jt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=nc(a,r,e+1/3),this.g=nc(a,r,e),this.b=nc(a,r,e-1/3)}return tt.toWorkingColorSpace(this,s),this}setStyle(e,t=Ye){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ye){let n=sf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Vs(e.r),this.g=Vs(e.g),this.b=Vs(e.b),this}copyLinearToSRGB(e){return this.r=Wa(e.r),this.g=Wa(e.g),this.b=Wa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ye){return tt.fromWorkingColorSpace(Kt.copy(this),e),Math.round(Jt(Kt.r*255,0,255))*65536+Math.round(Jt(Kt.g*255,0,255))*256+Math.round(Jt(Kt.b*255,0,255))}getHexString(e=Ye){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tt.workingColorSpace){tt.fromWorkingColorSpace(Kt.copy(this),t);let n=Kt.r,s=Kt.g,r=Kt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=tt.workingColorSpace){return tt.fromWorkingColorSpace(Kt.copy(this),t),e.r=Kt.r,e.g=Kt.g,e.b=Kt.b,e}getStyle(e=Ye){tt.fromWorkingColorSpace(Kt.copy(this),e);let t=Kt.r,n=Kt.g,s=Kt.b;return e!==Ye?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ai),this.setHSL(Ai.h+e,Ai.s+t,Ai.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ai),e.getHSL(ao);let n=Rr(Ai.h,ao.h,t),s=Rr(Ai.s,ao.s,t),r=Rr(Ai.l,ao.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Kt=new Te;Te.NAMES=sf;var Ep=0,pn=class extends ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ep++}),this.uuid=On(),this.name="",this.type="Material",this.blending=ks,this.side=Wn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xc,this.blendDst=_c,this.blendEquation=$i,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Te(0,0,0),this.blendAlpha=0,this.depthFunc=Po,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Uh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gs,this.stencilZFail=gs,this.stencilZPass=gs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ks&&(n.blending=this.blending),this.side!==Wn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==xc&&(n.blendSrc=this.blendSrc),this.blendDst!==_c&&(n.blendDst=this.blendDst),this.blendEquation!==$i&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Po&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Uh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==gs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==gs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==gs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},lt=class extends pn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Vu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ct=new I,co=new Ue,rt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Mc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=li,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)co.fromBufferAttribute(this,t),co.applyMatrix3(e),this.setXY(t,co.x,co.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix3(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix4(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyNormalMatrix(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.transformDirection(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Gn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ct(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Gn(t,this.array)),t}setX(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Gn(t,this.array)),t}setY(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Gn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Gn(t,this.array)),t}setW(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array),s=ct(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array),s=ct(s,this.array),r=ct(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Mc&&(e.usage=this.usage),e}};var Go=class extends rt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Wo=class extends rt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var _t=class extends rt{constructor(e,t,n){super(new Float32Array(e),t,n)}};var Tp=0,Tn=new Ne,ic=new mt,Ts=new I,vn=new Rn,yr=new Rn,Wt=new I,At=class i extends ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Tp++}),this.uuid=On(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(nf(e)?Wo:Go)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new We().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Tn.makeRotationFromQuaternion(e),this.applyMatrix4(Tn),this}rotateX(e){return Tn.makeRotationX(e),this.applyMatrix4(Tn),this}rotateY(e){return Tn.makeRotationY(e),this.applyMatrix4(Tn),this}rotateZ(e){return Tn.makeRotationZ(e),this.applyMatrix4(Tn),this}translate(e,t,n){return Tn.makeTranslation(e,t,n),this.applyMatrix4(Tn),this}scale(e,t,n){return Tn.makeScale(e,t,n),this.applyMatrix4(Tn),this}lookAt(e){return ic.lookAt(e),ic.updateMatrix(),this.applyMatrix4(ic.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ts).negate(),this.translate(Ts.x,Ts.y,Ts.z),this}setFromPoints(e){let t=[];for(let n=0,s=e.length;n<s;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new _t(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Rn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];vn.setFromBufferAttribute(r),this.morphTargetsRelative?(Wt.addVectors(this.boundingBox.min,vn.min),this.boundingBox.expandByPoint(Wt),Wt.addVectors(this.boundingBox.max,vn.max),this.boundingBox.expandByPoint(Wt)):(this.boundingBox.expandByPoint(vn.min),this.boundingBox.expandByPoint(vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new I,1/0);return}if(e){let n=this.boundingSphere.center;if(vn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];yr.setFromBufferAttribute(o),this.morphTargetsRelative?(Wt.addVectors(vn.min,yr.min),vn.expandByPoint(Wt),Wt.addVectors(vn.max,yr.max),vn.expandByPoint(Wt)):(vn.expandByPoint(yr.min),vn.expandByPoint(yr.max))}vn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Wt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Wt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Wt.fromBufferAttribute(o,l),c&&(Ts.fromBufferAttribute(e,l),Wt.add(Ts)),s=Math.max(s,n.distanceToSquared(Wt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.array,s=t.position.array,r=t.normal.array,a=t.uv.array,o=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new rt(new Float32Array(4*o),4));let c=this.getAttribute("tangent").array,l=[],h=[];for(let T=0;T<o;T++)l[T]=new I,h[T]=new I;let u=new I,f=new I,m=new I,x=new Ue,v=new Ue,g=new Ue,d=new I,E=new I;function M(T,A,N){u.fromArray(s,T*3),f.fromArray(s,A*3),m.fromArray(s,N*3),x.fromArray(a,T*2),v.fromArray(a,A*2),g.fromArray(a,N*2),f.sub(u),m.sub(u),v.sub(x),g.sub(x);let G=1/(v.x*g.y-g.x*v.y);isFinite(G)&&(d.copy(f).multiplyScalar(g.y).addScaledVector(m,-v.y).multiplyScalar(G),E.copy(m).multiplyScalar(v.x).addScaledVector(f,-g.x).multiplyScalar(G),l[T].add(d),l[A].add(d),l[N].add(d),h[T].add(E),h[A].add(E),h[N].add(E))}let _=this.groups;_.length===0&&(_=[{start:0,count:n.length}]);for(let T=0,A=_.length;T<A;++T){let N=_[T],G=N.start,P=N.count;for(let L=G,U=G+P;L<U;L+=3)M(n[L+0],n[L+1],n[L+2])}let y=new I,p=new I,S=new I,D=new I;function b(T){S.fromArray(r,T*3),D.copy(S);let A=l[T];y.copy(A),y.sub(S.multiplyScalar(S.dot(A))).normalize(),p.crossVectors(D,A);let G=p.dot(h[T])<0?-1:1;c[T*4]=y.x,c[T*4+1]=y.y,c[T*4+2]=y.z,c[T*4+3]=G}for(let T=0,A=_.length;T<A;++T){let N=_[T],G=N.start,P=N.count;for(let L=G,U=G+P;L<U;L+=3)b(n[L+0]),b(n[L+1]),b(n[L+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new rt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);let s=new I,r=new I,a=new I,o=new I,c=new I,l=new I,h=new I,u=new I;if(e)for(let f=0,m=e.count;f<m;f+=3){let x=e.getX(f+0),v=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,x),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,g),o.add(h),c.add(h),l.add(h),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,m=t.count;f<m;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Wt.fromBufferAttribute(e,t),Wt.normalize(),e.setXYZ(t,Wt.x,Wt.y,Wt.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,f=new l.constructor(c.length*h),m=0,x=0;for(let v=0,g=c.length;v<g;v++){o.isInterleavedBufferAttribute?m=c[v]*o.data.stride+o.offset:m=c[v]*h;for(let d=0;d<h;d++)f[x++]=l[m++]}return new rt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let f=l[h],m=e(f,n);c.push(m)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let m=l[u];h.push(m.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,m=u.length;f<m;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zh=new Ne,Zi=new Js,lo=new bn,Kh=new I,ws=new I,As=new I,Rs=new I,sc=new I,ho=new I,uo=new Ue,fo=new Ue,po=new Ue,Jh=new I,$h=new I,jh=new I,mo=new I,go=new I,Ce=class extends mt{constructor(e=new At,t=new lt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){ho.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(sc.fromBufferAttribute(u,e),a?ho.addScaledVector(sc,h):ho.addScaledVector(sc.sub(t),h))}t.add(ho)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),lo.copy(n.boundingSphere),lo.applyMatrix4(r),Zi.copy(e.ray).recast(e.near),!(lo.containsPoint(Zi.origin)===!1&&(Zi.intersectSphere(lo,Kh)===null||Zi.origin.distanceToSquared(Kh)>(e.far-e.near)**2))&&(Zh.copy(r).invert(),Zi.copy(e.ray).applyMatrix4(Zh),!(n.boundingBox!==null&&Zi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Zi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,v=f.length;x<v;x++){let g=f[x],d=a[g.materialIndex],E=Math.max(g.start,m.start),M=Math.min(o.count,Math.min(g.start+g.count,m.start+m.count));for(let _=E,y=M;_<y;_+=3){let p=o.getX(_),S=o.getX(_+1),D=o.getX(_+2);s=xo(this,d,e,n,l,h,u,p,S,D),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let x=Math.max(0,m.start),v=Math.min(o.count,m.start+m.count);for(let g=x,d=v;g<d;g+=3){let E=o.getX(g),M=o.getX(g+1),_=o.getX(g+2);s=xo(this,a,e,n,l,h,u,E,M,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let x=0,v=f.length;x<v;x++){let g=f[x],d=a[g.materialIndex],E=Math.max(g.start,m.start),M=Math.min(c.count,Math.min(g.start+g.count,m.start+m.count));for(let _=E,y=M;_<y;_+=3){let p=_,S=_+1,D=_+2;s=xo(this,d,e,n,l,h,u,p,S,D),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let x=Math.max(0,m.start),v=Math.min(c.count,m.start+m.count);for(let g=x,d=v;g<d;g+=3){let E=g,M=g+1,_=g+2;s=xo(this,a,e,n,l,h,u,E,M,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function wp(i,e,t,n,s,r,a,o){let c;if(e.side===$t?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===Wn,o),c===null)return null;go.copy(o),go.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(go);return l<t.near||l>t.far?null:{distance:l,point:go.clone(),object:i}}function xo(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,ws),i.getVertexPosition(c,As),i.getVertexPosition(l,Rs);let h=wp(i,e,t,n,ws,As,Rs,mo);if(h){s&&(uo.fromBufferAttribute(s,o),fo.fromBufferAttribute(s,c),po.fromBufferAttribute(s,l),h.uv=Qi.getInterpolation(mo,ws,As,Rs,uo,fo,po,new Ue)),r&&(uo.fromBufferAttribute(r,o),fo.fromBufferAttribute(r,c),po.fromBufferAttribute(r,l),h.uv1=Qi.getInterpolation(mo,ws,As,Rs,uo,fo,po,new Ue),h.uv2=h.uv1),a&&(Jh.fromBufferAttribute(a,o),$h.fromBufferAttribute(a,c),jh.fromBufferAttribute(a,l),h.normal=Qi.getInterpolation(mo,ws,As,Rs,Jh,$h,jh,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new I,materialIndex:0};Qi.getNormal(ws,As,Rs,u.normal),h.face=u}return h}var gt=class i extends At{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],f=0,m=0;x("z","y","x",-1,-1,n,t,e,a,r,0),x("z","y","x",1,-1,n,t,-e,a,r,1),x("x","z","y",1,1,e,n,t,s,a,2),x("x","z","y",1,-1,e,n,-t,s,a,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new _t(l,3)),this.setAttribute("normal",new _t(h,3)),this.setAttribute("uv",new _t(u,2));function x(v,g,d,E,M,_,y,p,S,D,b){let T=_/S,A=y/D,N=_/2,G=y/2,P=p/2,L=S+1,U=D+1,O=0,W=0,k=new I;for(let K=0;K<U;K++){let V=K*A-G;for(let q=0;q<L;q++){let z=q*T-N;k[v]=z*E,k[g]=V*M,k[d]=P,l.push(k.x,k.y,k.z),k[v]=0,k[g]=0,k[d]=p>0?1:-1,h.push(k.x,k.y,k.z),u.push(q/S),u.push(1-K/D),O+=1}}for(let K=0;K<D;K++)for(let V=0;V<S;V++){let q=f+V+L*K,z=f+V+L*(K+1),X=f+(V+1)+L*(K+1),ne=f+(V+1)+L*K;c.push(q,z,ne),c.push(z,X,ne),W+=6}o.addGroup(m,W,b),m+=W,f+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function $s(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function rn(i){let e={};for(let t=0;t<i.length;t++){let n=$s(i[t]);for(let s in n)e[s]=n[s]}return e}function Ap(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function rf(i){return i.getRenderTarget()===null?i.outputColorSpace:tt.workingColorSpace}var Rp={clone:$s,merge:rn},Cp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Pp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Bn=class extends pn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Cp,this.fragmentShader=Pp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=$s(e.uniforms),this.uniformsGroups=Ap(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Xo=class extends mt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ne,this.projectionMatrix=new Ne,this.projectionMatrixInverse=new Ne,this.coordinateSystem=hi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Pt=class extends Xo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ks*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ar*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ks*2*Math.atan(Math.tan(Ar*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ar*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Cs=-90,Ps=1,wc=class extends mt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Pt(Cs,Ps,e,t);s.layers=this.layers,this.add(s);let r=new Pt(Cs,Ps,e,t);r.layers=this.layers,this.add(r);let a=new Pt(Cs,Ps,e,t);a.layers=this.layers,this.add(a);let o=new Pt(Cs,Ps,e,t);o.layers=this.layers,this.add(o);let c=new Pt(Cs,Ps,e,t);c.layers=this.layers,this.add(c);let l=new Pt(Cs,Ps,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===hi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Fo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,f,m),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},qo=class extends Lt{constructor(e,t,n,s,r,a,o,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:Xs,super(e,t,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ac=class extends fi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];t.encoding!==void 0&&(Cr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===ns?Ye:An),this.texture=new qo(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:on}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new gt(5,5,5),r=new Bn({name:"CubemapFromEquirect",uniforms:$s(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$t,blending:Pi});r.uniforms.tEquirect.value=t;let a=new Ce(s,r),o=t.minFilter;return t.minFilter===Di&&(t.minFilter=on),new wc(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},rc=new I,Lp=new I,Ip=new We,ci=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=rc.subVectors(n,t).cross(Lp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(rc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ip.getNormalMatrix(e),s=this.coplanarPoint(rc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ki=new bn,_o=new I,Ur=class{constructor(e=new ci,t=new ci,n=new ci,s=new ci,r=new ci,a=new ci){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=hi){let n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],h=s[5],u=s[6],f=s[7],m=s[8],x=s[9],v=s[10],g=s[11],d=s[12],E=s[13],M=s[14],_=s[15];if(n[0].setComponents(c-r,f-l,g-m,_-d).normalize(),n[1].setComponents(c+r,f+l,g+m,_+d).normalize(),n[2].setComponents(c+a,f+h,g+x,_+E).normalize(),n[3].setComponents(c-a,f-h,g-x,_-E).normalize(),n[4].setComponents(c-o,f-u,g-v,_-M).normalize(),t===hi)n[5].setComponents(c+o,f+u,g+v,_+M).normalize();else if(t===Fo)n[5].setComponents(o,u,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ki.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ki.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ki)}intersectsSprite(e){return Ki.center.set(0,0,0),Ki.radius=.7071067811865476,Ki.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ki)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(_o.x=s.normal.x>0?e.max.x:e.min.x,_o.y=s.normal.y>0?e.max.y:e.min.y,_o.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(_o)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function of(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Dp(i,e){let t=e.isWebGL2,n=new WeakMap;function s(l,h){let u=l.array,f=l.usage,m=u.byteLength,x=i.createBuffer();i.bindBuffer(h,x),i.bufferData(h,u,f),l.onUploadCallback();let v;if(u instanceof Float32Array)v=i.FLOAT;else if(u instanceof Uint16Array)if(l.isFloat16BufferAttribute)if(t)v=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else v=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)v=i.SHORT;else if(u instanceof Uint32Array)v=i.UNSIGNED_INT;else if(u instanceof Int32Array)v=i.INT;else if(u instanceof Int8Array)v=i.BYTE;else if(u instanceof Uint8Array)v=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)v=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:x,type:v,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:m}}function r(l,h,u){let f=h.array,m=h._updateRange,x=h.updateRanges;if(i.bindBuffer(u,l),m.count===-1&&x.length===0&&i.bufferSubData(u,0,f),x.length!==0){for(let v=0,g=x.length;v<g;v++){let d=x[v];t?i.bufferSubData(u,d.start*f.BYTES_PER_ELEMENT,f,d.start,d.count):i.bufferSubData(u,d.start*f.BYTES_PER_ELEMENT,f.subarray(d.start,d.start+d.count))}h.clearUpdateRanges()}m.count!==-1&&(t?i.bufferSubData(u,m.offset*f.BYTES_PER_ELEMENT,f,m.offset,m.count):i.bufferSubData(u,m.offset*f.BYTES_PER_ELEMENT,f.subarray(m.offset,m.offset+m.count)),m.count=-1),h.onUploadCallback()}function a(l){return l.isInterleavedBufferAttribute&&(l=l.data),n.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=n.get(l);h&&(i.deleteBuffer(h.buffer),n.delete(l))}function c(l,h){if(l.isGLBufferAttribute){let f=n.get(l);(!f||f.version<l.version)&&n.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}l.isInterleavedBufferAttribute&&(l=l.data);let u=n.get(l);if(u===void 0)n.set(l,s(l,h));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,l,h),u.version=l.version}}return{get:a,remove:o,update:c}}var jt=class i extends At{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=e/o,f=t/c,m=[],x=[],v=[],g=[];for(let d=0;d<h;d++){let E=d*f-a;for(let M=0;M<l;M++){let _=M*u-r;x.push(_,-E,0),v.push(0,0,1),g.push(M/o),g.push(1-d/c)}}for(let d=0;d<c;d++)for(let E=0;E<o;E++){let M=E+l*d,_=E+l*(d+1),y=E+1+l*(d+1),p=E+1+l*d;m.push(M,_,p),m.push(_,y,p)}this.setIndex(m),this.setAttribute("position",new _t(x,3)),this.setAttribute("normal",new _t(v,3)),this.setAttribute("uv",new _t(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Up=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Np=`#ifdef USE_ALPHAHASH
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
#endif`,Fp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Op=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Bp=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Hp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zp=`#ifdef USE_AOMAP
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
#endif`,kp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Vp=`#ifdef USE_BATCHING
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
#endif`,Gp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Wp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Xp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Yp=`#ifdef USE_IRIDESCENCE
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
#endif`,Zp=`#ifdef USE_BUMPMAP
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
#endif`,Kp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Jp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$p=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Qp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,em=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,tm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,nm=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,im=`#define PI 3.141592653589793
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
} // validated`,sm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,rm=`vec3 transformedNormal = objectNormal;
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
#endif`,om=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,am=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,cm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,lm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hm="gl_FragColor = linearToOutputTexel( gl_FragColor );",um=`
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
}`,fm=`#ifdef USE_ENVMAP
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
#endif`,dm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,pm=`#ifdef USE_ENVMAP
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
#endif`,mm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,gm=`#ifdef USE_ENVMAP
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
#endif`,xm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_m=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ym=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,vm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Mm=`#ifdef USE_GRADIENTMAP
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
}`,bm=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Sm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Em=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Tm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,wm=`uniform bool receiveShadow;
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
#endif`,Am=`#ifdef USE_ENVMAP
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
#endif`,Rm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Cm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Pm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Lm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Im=`PhysicalMaterial material;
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
#endif`,Dm=`struct PhysicalMaterial {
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
}`,Um=`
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
#endif`,Nm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Fm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Om=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Bm=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hm=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,zm=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,km=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Vm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Gm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Wm=`#if defined( USE_POINTS_UV )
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
#endif`,Xm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ym=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Zm=`#ifdef USE_MORPHNORMALS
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
#endif`,Km=`#ifdef USE_MORPHTARGETS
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
#endif`,Jm=`#ifdef USE_MORPHTARGETS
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
#endif`,$m=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,jm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Qm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,eg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ng=`#ifdef USE_NORMALMAP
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
#endif`,ig=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,sg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,rg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,og=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ag=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,cg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,lg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,hg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ug=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,fg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,dg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,pg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,mg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,_g=`float getShadowMask() {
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
}`,yg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,vg=`#ifdef USE_SKINNING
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
#endif`,Mg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,bg=`#ifdef USE_SKINNING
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
#endif`,Sg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Eg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Tg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,wg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ag=`#ifdef USE_TRANSMISSION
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
#endif`,Rg=`#ifdef USE_TRANSMISSION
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
#endif`,Cg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ig=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Dg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ug=`uniform sampler2D t2D;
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
}`,Ng=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Og=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hg=`#include <common>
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
}`,zg=`#if DEPTH_PACKING == 3200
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
}`,kg=`#define DISTANCE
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
}`,Vg=`#define DISTANCE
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
}`,Gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Wg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xg=`uniform float scale;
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
}`,qg=`uniform vec3 diffuse;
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
}`,Yg=`#include <common>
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
}`,Zg=`uniform vec3 diffuse;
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
}`,Kg=`#define LAMBERT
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
}`,Jg=`#define LAMBERT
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
}`,$g=`#define MATCAP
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
}`,jg=`#define MATCAP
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
}`,Qg=`#define NORMAL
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
}`,e0=`#define NORMAL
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
}`,t0=`#define PHONG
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
}`,n0=`#define PHONG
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
}`,i0=`#define STANDARD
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
}`,s0=`#define STANDARD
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
}`,r0=`#define TOON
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
}`,o0=`#define TOON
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
}`,a0=`uniform float size;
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
}`,c0=`uniform vec3 diffuse;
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
}`,l0=`#include <common>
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
}`,h0=`uniform vec3 color;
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
}`,u0=`uniform float rotation;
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
}`,f0=`uniform vec3 diffuse;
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
}`,ze={alphahash_fragment:Up,alphahash_pars_fragment:Np,alphamap_fragment:Fp,alphamap_pars_fragment:Op,alphatest_fragment:Bp,alphatest_pars_fragment:Hp,aomap_fragment:zp,aomap_pars_fragment:kp,batching_pars_vertex:Vp,batching_vertex:Gp,begin_vertex:Wp,beginnormal_vertex:Xp,bsdfs:qp,iridescence_fragment:Yp,bumpmap_pars_fragment:Zp,clipping_planes_fragment:Kp,clipping_planes_pars_fragment:Jp,clipping_planes_pars_vertex:$p,clipping_planes_vertex:jp,color_fragment:Qp,color_pars_fragment:em,color_pars_vertex:tm,color_vertex:nm,common:im,cube_uv_reflection_fragment:sm,defaultnormal_vertex:rm,displacementmap_pars_vertex:om,displacementmap_vertex:am,emissivemap_fragment:cm,emissivemap_pars_fragment:lm,colorspace_fragment:hm,colorspace_pars_fragment:um,envmap_fragment:fm,envmap_common_pars_fragment:dm,envmap_pars_fragment:pm,envmap_pars_vertex:mm,envmap_physical_pars_fragment:Am,envmap_vertex:gm,fog_vertex:xm,fog_pars_vertex:_m,fog_fragment:ym,fog_pars_fragment:vm,gradientmap_pars_fragment:Mm,lightmap_fragment:bm,lightmap_pars_fragment:Sm,lights_lambert_fragment:Em,lights_lambert_pars_fragment:Tm,lights_pars_begin:wm,lights_toon_fragment:Rm,lights_toon_pars_fragment:Cm,lights_phong_fragment:Pm,lights_phong_pars_fragment:Lm,lights_physical_fragment:Im,lights_physical_pars_fragment:Dm,lights_fragment_begin:Um,lights_fragment_maps:Nm,lights_fragment_end:Fm,logdepthbuf_fragment:Om,logdepthbuf_pars_fragment:Bm,logdepthbuf_pars_vertex:Hm,logdepthbuf_vertex:zm,map_fragment:km,map_pars_fragment:Vm,map_particle_fragment:Gm,map_particle_pars_fragment:Wm,metalnessmap_fragment:Xm,metalnessmap_pars_fragment:qm,morphcolor_vertex:Ym,morphnormal_vertex:Zm,morphtarget_pars_vertex:Km,morphtarget_vertex:Jm,normal_fragment_begin:$m,normal_fragment_maps:jm,normal_pars_fragment:Qm,normal_pars_vertex:eg,normal_vertex:tg,normalmap_pars_fragment:ng,clearcoat_normal_fragment_begin:ig,clearcoat_normal_fragment_maps:sg,clearcoat_pars_fragment:rg,iridescence_pars_fragment:og,opaque_fragment:ag,packing:cg,premultiplied_alpha_fragment:lg,project_vertex:hg,dithering_fragment:ug,dithering_pars_fragment:fg,roughnessmap_fragment:dg,roughnessmap_pars_fragment:pg,shadowmap_pars_fragment:mg,shadowmap_pars_vertex:gg,shadowmap_vertex:xg,shadowmask_pars_fragment:_g,skinbase_vertex:yg,skinning_pars_vertex:vg,skinning_vertex:Mg,skinnormal_vertex:bg,specularmap_fragment:Sg,specularmap_pars_fragment:Eg,tonemapping_fragment:Tg,tonemapping_pars_fragment:wg,transmission_fragment:Ag,transmission_pars_fragment:Rg,uv_pars_fragment:Cg,uv_pars_vertex:Pg,uv_vertex:Lg,worldpos_vertex:Ig,background_vert:Dg,background_frag:Ug,backgroundCube_vert:Ng,backgroundCube_frag:Fg,cube_vert:Og,cube_frag:Bg,depth_vert:Hg,depth_frag:zg,distanceRGBA_vert:kg,distanceRGBA_frag:Vg,equirect_vert:Gg,equirect_frag:Wg,linedashed_vert:Xg,linedashed_frag:qg,meshbasic_vert:Yg,meshbasic_frag:Zg,meshlambert_vert:Kg,meshlambert_frag:Jg,meshmatcap_vert:$g,meshmatcap_frag:jg,meshnormal_vert:Qg,meshnormal_frag:e0,meshphong_vert:t0,meshphong_frag:n0,meshphysical_vert:i0,meshphysical_frag:s0,meshtoon_vert:r0,meshtoon_frag:o0,points_vert:a0,points_frag:c0,shadow_vert:l0,shadow_frag:h0,sprite_vert:u0,sprite_frag:f0},ue={common:{diffuse:{value:new Te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new Ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new Te(16777215)},opacity:{value:1},center:{value:new Ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},Vn={basic:{uniforms:rn([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.fog]),vertexShader:ze.meshbasic_vert,fragmentShader:ze.meshbasic_frag},lambert:{uniforms:rn([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new Te(0)}}]),vertexShader:ze.meshlambert_vert,fragmentShader:ze.meshlambert_frag},phong:{uniforms:rn([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new Te(0)},specular:{value:new Te(1118481)},shininess:{value:30}}]),vertexShader:ze.meshphong_vert,fragmentShader:ze.meshphong_frag},standard:{uniforms:rn([ue.common,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.roughnessmap,ue.metalnessmap,ue.fog,ue.lights,{emissive:{value:new Te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag},toon:{uniforms:rn([ue.common,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.gradientmap,ue.fog,ue.lights,{emissive:{value:new Te(0)}}]),vertexShader:ze.meshtoon_vert,fragmentShader:ze.meshtoon_frag},matcap:{uniforms:rn([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,{matcap:{value:null}}]),vertexShader:ze.meshmatcap_vert,fragmentShader:ze.meshmatcap_frag},points:{uniforms:rn([ue.points,ue.fog]),vertexShader:ze.points_vert,fragmentShader:ze.points_frag},dashed:{uniforms:rn([ue.common,ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ze.linedashed_vert,fragmentShader:ze.linedashed_frag},depth:{uniforms:rn([ue.common,ue.displacementmap]),vertexShader:ze.depth_vert,fragmentShader:ze.depth_frag},normal:{uniforms:rn([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,{opacity:{value:1}}]),vertexShader:ze.meshnormal_vert,fragmentShader:ze.meshnormal_frag},sprite:{uniforms:rn([ue.sprite,ue.fog]),vertexShader:ze.sprite_vert,fragmentShader:ze.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ze.background_vert,fragmentShader:ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:ze.backgroundCube_vert,fragmentShader:ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ze.cube_vert,fragmentShader:ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ze.equirect_vert,fragmentShader:ze.equirect_frag},distanceRGBA:{uniforms:rn([ue.common,ue.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ze.distanceRGBA_vert,fragmentShader:ze.distanceRGBA_frag},shadow:{uniforms:rn([ue.lights,ue.fog,{color:{value:new Te(0)},opacity:{value:1}}]),vertexShader:ze.shadow_vert,fragmentShader:ze.shadow_frag}};Vn.physical={uniforms:rn([Vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new Ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new Te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new Ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new Te(0)},specularColor:{value:new Te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new Ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag};var yo={r:0,b:0,g:0};function d0(i,e,t,n,s,r,a){let o=new Te(0),c=r===!0?0:1,l,h,u=null,f=0,m=null;function x(g,d){let E=!1,M=d.isScene===!0?d.background:null;M&&M.isTexture&&(M=(d.backgroundBlurriness>0?t:e).get(M)),M===null?v(o,c):M&&M.isColor&&(v(M,1),E=!0);let _=i.xr.getEnvironmentBlendMode();_==="additive"?n.buffers.color.setClear(0,0,0,1,a):_==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||E)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),M&&(M.isCubeTexture||M.mapping===da)?(h===void 0&&(h=new Ce(new gt(1,1,1),new Bn({name:"BackgroundCubeMaterial",uniforms:$s(Vn.backgroundCube.uniforms),vertexShader:Vn.backgroundCube.vertexShader,fragmentShader:Vn.backgroundCube.fragmentShader,side:$t,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(y,p,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=d.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,h.material.toneMapped=tt.getTransfer(M.colorSpace)!==pt,(u!==M||f!==M.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,u=M,f=M.version,m=i.toneMapping),h.layers.enableAll(),g.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Ce(new jt(2,2),new Bn({name:"BackgroundMaterial",uniforms:$s(Vn.background.uniforms),vertexShader:Vn.background.vertexShader,fragmentShader:Vn.background.fragmentShader,side:Wn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,l.material.toneMapped=tt.getTransfer(M.colorSpace)!==pt,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||f!==M.version||m!==i.toneMapping)&&(l.material.needsUpdate=!0,u=M,f=M.version,m=i.toneMapping),l.layers.enableAll(),g.unshift(l,l.geometry,l.material,0,0,null))}function v(g,d){g.getRGB(yo,rf(i)),n.buffers.color.setClear(yo.r,yo.g,yo.b,d,a)}return{getClearColor:function(){return o},setClearColor:function(g,d=1){o.set(g),c=d,v(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(g){c=g,v(o,c)},render:x}}function p0(i,e,t,n){let s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:e.get("OES_vertex_array_object"),a=n.isWebGL2||r!==null,o={},c=g(null),l=c,h=!1;function u(P,L,U,O,W){let k=!1;if(a){let K=v(O,U,L);l!==K&&(l=K,m(l.object)),k=d(P,O,U,W),k&&E(P,O,U,W)}else{let K=L.wireframe===!0;(l.geometry!==O.id||l.program!==U.id||l.wireframe!==K)&&(l.geometry=O.id,l.program=U.id,l.wireframe=K,k=!0)}W!==null&&t.update(W,i.ELEMENT_ARRAY_BUFFER),(k||h)&&(h=!1,D(P,L,U,O),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function f(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function m(P){return n.isWebGL2?i.bindVertexArray(P):r.bindVertexArrayOES(P)}function x(P){return n.isWebGL2?i.deleteVertexArray(P):r.deleteVertexArrayOES(P)}function v(P,L,U){let O=U.wireframe===!0,W=o[P.id];W===void 0&&(W={},o[P.id]=W);let k=W[L.id];k===void 0&&(k={},W[L.id]=k);let K=k[O];return K===void 0&&(K=g(f()),k[O]=K),K}function g(P){let L=[],U=[],O=[];for(let W=0;W<s;W++)L[W]=0,U[W]=0,O[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:U,attributeDivisors:O,object:P,attributes:{},index:null}}function d(P,L,U,O){let W=l.attributes,k=L.attributes,K=0,V=U.getAttributes();for(let q in V)if(V[q].location>=0){let X=W[q],ne=k[q];if(ne===void 0&&(q==="instanceMatrix"&&P.instanceMatrix&&(ne=P.instanceMatrix),q==="instanceColor"&&P.instanceColor&&(ne=P.instanceColor)),X===void 0||X.attribute!==ne||ne&&X.data!==ne.data)return!0;K++}return l.attributesNum!==K||l.index!==O}function E(P,L,U,O){let W={},k=L.attributes,K=0,V=U.getAttributes();for(let q in V)if(V[q].location>=0){let X=k[q];X===void 0&&(q==="instanceMatrix"&&P.instanceMatrix&&(X=P.instanceMatrix),q==="instanceColor"&&P.instanceColor&&(X=P.instanceColor));let ne={};ne.attribute=X,X&&X.data&&(ne.data=X.data),W[q]=ne,K++}l.attributes=W,l.attributesNum=K,l.index=O}function M(){let P=l.newAttributes;for(let L=0,U=P.length;L<U;L++)P[L]=0}function _(P){y(P,0)}function y(P,L){let U=l.newAttributes,O=l.enabledAttributes,W=l.attributeDivisors;U[P]=1,O[P]===0&&(i.enableVertexAttribArray(P),O[P]=1),W[P]!==L&&((n.isWebGL2?i:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](P,L),W[P]=L)}function p(){let P=l.newAttributes,L=l.enabledAttributes;for(let U=0,O=L.length;U<O;U++)L[U]!==P[U]&&(i.disableVertexAttribArray(U),L[U]=0)}function S(P,L,U,O,W,k,K){K===!0?i.vertexAttribIPointer(P,L,U,W,k):i.vertexAttribPointer(P,L,U,O,W,k)}function D(P,L,U,O){if(n.isWebGL2===!1&&(P.isInstancedMesh||O.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;M();let W=O.attributes,k=U.getAttributes(),K=L.defaultAttributeValues;for(let V in k){let q=k[V];if(q.location>=0){let z=W[V];if(z===void 0&&(V==="instanceMatrix"&&P.instanceMatrix&&(z=P.instanceMatrix),V==="instanceColor"&&P.instanceColor&&(z=P.instanceColor)),z!==void 0){let X=z.normalized,ne=z.itemSize,ge=t.get(z);if(ge===void 0)continue;let fe=ge.buffer,ee=ge.type,te=ge.bytesPerElement,j=n.isWebGL2===!0&&(ee===i.INT||ee===i.UNSIGNED_INT||z.gpuType===Wu);if(z.isInterleavedBufferAttribute){let ae=z.data,B=ae.stride,ke=z.offset;if(ae.isInstancedInterleavedBuffer){for(let ye=0;ye<q.locationSize;ye++)y(q.location+ye,ae.meshPerAttribute);P.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let ye=0;ye<q.locationSize;ye++)_(q.location+ye);i.bindBuffer(i.ARRAY_BUFFER,fe);for(let ye=0;ye<q.locationSize;ye++)S(q.location+ye,ne/q.locationSize,ee,X,B*te,(ke+ne/q.locationSize*ye)*te,j)}else{if(z.isInstancedBufferAttribute){for(let ae=0;ae<q.locationSize;ae++)y(q.location+ae,z.meshPerAttribute);P.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let ae=0;ae<q.locationSize;ae++)_(q.location+ae);i.bindBuffer(i.ARRAY_BUFFER,fe);for(let ae=0;ae<q.locationSize;ae++)S(q.location+ae,ne/q.locationSize,ee,X,ne*te,ne/q.locationSize*ae*te,j)}}else if(K!==void 0){let X=K[V];if(X!==void 0)switch(X.length){case 2:i.vertexAttrib2fv(q.location,X);break;case 3:i.vertexAttrib3fv(q.location,X);break;case 4:i.vertexAttrib4fv(q.location,X);break;default:i.vertexAttrib1fv(q.location,X)}}}}p()}function b(){N();for(let P in o){let L=o[P];for(let U in L){let O=L[U];for(let W in O)x(O[W].object),delete O[W];delete L[U]}delete o[P]}}function T(P){if(o[P.id]===void 0)return;let L=o[P.id];for(let U in L){let O=L[U];for(let W in O)x(O[W].object),delete O[W];delete L[U]}delete o[P.id]}function A(P){for(let L in o){let U=o[L];if(U[P.id]===void 0)continue;let O=U[P.id];for(let W in O)x(O[W].object),delete O[W];delete U[P.id]}}function N(){G(),h=!0,l!==c&&(l=c,m(l.object))}function G(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:u,reset:N,resetDefaultState:G,dispose:b,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:M,enableAttribute:_,disableUnusedAttributes:p}}function m0(i,e,t,n){let s=n.isWebGL2,r;function a(h){r=h}function o(h,u){i.drawArrays(r,h,u),t.update(u,r,1)}function c(h,u,f){if(f===0)return;let m,x;if(s)m=i,x="drawArraysInstanced";else if(m=e.get("ANGLE_instanced_arrays"),x="drawArraysInstancedANGLE",m===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[x](r,h,u,f),t.update(u,r,f)}function l(h,u,f){if(f===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let x=0;x<f;x++)this.render(h[x],u[x]);else{m.multiDrawArraysWEBGL(r,h,0,u,0,f);let x=0;for(let v=0;v<f;v++)x+=u[v];t.update(x,r,1)}}this.setMode=a,this.render=o,this.renderInstances=c,this.renderMultiDraw=l}function g0(i,e,t){let n;function s(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let S=e.get("EXT_texture_filter_anisotropic");n=i.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(S){if(S==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext",o=t.precision!==void 0?t.precision:"highp",c=r(o);c!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",c,"instead."),o=c);let l=a||e.has("WEBGL_draw_buffers"),h=t.logarithmicDepthBuffer===!0,u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),v=i.getParameter(i.MAX_VERTEX_ATTRIBS),g=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),d=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=f>0,_=a||e.has("OES_texture_float"),y=M&&_,p=a?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:l,getMaxAnisotropy:s,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:f,maxTextureSize:m,maxCubemapSize:x,maxAttributes:v,maxVertexUniforms:g,maxVaryings:d,maxFragmentUniforms:E,vertexTextures:M,floatFragmentTextures:_,floatVertexTextures:y,maxSamples:p}}function x0(i){let e=this,t=null,n=0,s=!1,r=!1,a=new ci,o=new We,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let m=u.length!==0||f||n!==0||s;return s=f,n=u.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,m){let x=u.clippingPlanes,v=u.clipIntersection,g=u.clipShadows,d=i.get(u);if(!s||x===null||x.length===0||r&&!g)r?h(null):l();else{let E=r?0:n,M=E*4,_=d.clippingState||null;c.value=_,_=h(x,f,M,m);for(let y=0;y!==M;++y)_[y]=t[y];d.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=E}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,m,x){let v=u!==null?u.length:0,g=null;if(v!==0){if(g=c.value,x!==!0||g===null){let d=m+v*4,E=f.matrixWorldInverse;o.getNormalMatrix(E),(g===null||g.length<d)&&(g=new Float32Array(d));for(let M=0,_=m;M!==v;++M,_+=4)a.copy(u[M]).applyMatrix4(E,o),a.normal.toArray(g,_),g[_+3]=a.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}function _0(i){let e=new WeakMap;function t(a,o){return o===yc?a.mapping=Xs:o===vc&&(a.mapping=qs),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===yc||o===vc)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new Ac(c.height/2);return l.fromEquirectangularTexture(i,a),e.set(a,l),a.addEventListener("dispose",s),t(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var js=class extends Xo{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Hs=4,Qh=[.125,.215,.35,.446,.526,.582],ji=20,oc=new js,eu=new Te,ac=null,cc=0,lc=0,Ji=(1+Math.sqrt(5))/2,Ls=1/Ji,tu=[new I(1,1,1),new I(-1,1,1),new I(1,1,-1),new I(-1,1,-1),new I(0,Ji,Ls),new I(0,Ji,-Ls),new I(Ls,0,Ji),new I(-Ls,0,Ji),new I(Ji,Ls,0),new I(-Ji,Ls,0)],Qs=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){ac=this._renderer.getRenderTarget(),cc=this._renderer.getActiveCubeFace(),lc=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=su(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=iu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ac,cc,lc),e.scissorTest=!1,vo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Xs||e.mapping===qs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ac=this._renderer.getRenderTarget(),cc=this._renderer.getActiveCubeFace(),lc=this._renderer.getActiveMipmapLevel();let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:on,minFilter:on,generateMipmaps:!1,type:Ir,format:wn,colorSpace:Nt,depthBuffer:!1},s=nu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=nu(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=y0(r)),this._blurMaterial=v0(r,e,t)}return s}_compileMaterial(e){let t=new Ce(this._lodPlanes[0],e);this._renderer.compile(t,oc)}_sceneToCubeUV(e,t,n,s){let o=new Pt(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(eu),h.toneMapping=Li,h.autoClear=!1;let m=new lt({name:"PMREM.Background",side:$t,depthWrite:!1,depthTest:!1}),x=new Ce(new gt,m),v=!1,g=e.background;g?g.isColor&&(m.color.copy(g),e.background=null,v=!0):(m.color.copy(eu),v=!0);for(let d=0;d<6;d++){let E=d%3;E===0?(o.up.set(0,c[d],0),o.lookAt(l[d],0,0)):E===1?(o.up.set(0,0,c[d]),o.lookAt(0,l[d],0)):(o.up.set(0,c[d],0),o.lookAt(0,0,l[d]));let M=this._cubeSize;vo(s,E*M,d>2?M:0,M,M),h.setRenderTarget(s),v&&h.render(x,o),h.render(e,o)}x.geometry.dispose(),x.material.dispose(),h.toneMapping=f,h.autoClear=u,e.background=g}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Xs||e.mapping===qs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=su()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=iu());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Ce(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;vo(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,oc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=tu[(s-1)%tu.length];this._blur(e,s-1,s,r,a)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ce(this._lodPlanes[s],l),f=l.uniforms,m=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*ji-1),v=r/x,g=isFinite(r)?1+Math.floor(h*v):ji;g>ji&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ji}`);let d=[],E=0;for(let S=0;S<ji;++S){let D=S/v,b=Math.exp(-D*D/2);d.push(b),S===0?E+=b:S<g&&(E+=2*b)}for(let S=0;S<d.length;S++)d[S]=d[S]/E;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=d,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:M}=this;f.dTheta.value=x,f.mipInt.value=M-n;let _=this._sizeLods[s],y=3*_*(s>M-Hs?s-M+Hs:0),p=4*(this._cubeSize-_);vo(t,y,p,3*_,2*_),c.setRenderTarget(t),c.render(u,oc)}};function y0(i){let e=[],t=[],n=[],s=i,r=i-Hs+1+Qh.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let c=1/o;a>i-Hs?c=Qh[a-i+Hs-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],m=6,x=6,v=3,g=2,d=1,E=new Float32Array(v*x*m),M=new Float32Array(g*x*m),_=new Float32Array(d*x*m);for(let p=0;p<m;p++){let S=p%3*2/3-1,D=p>2?0:-1,b=[S,D,0,S+2/3,D,0,S+2/3,D+1,0,S,D,0,S+2/3,D+1,0,S,D+1,0];E.set(b,v*x*p),M.set(f,g*x*p);let T=[p,p,p,p,p,p];_.set(T,d*x*p)}let y=new At;y.setAttribute("position",new rt(E,v)),y.setAttribute("uv",new rt(M,g)),y.setAttribute("faceIndex",new rt(_,d)),e.push(y),s>Hs&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function nu(i,e,t){let n=new fi(i,e,t);return n.texture.mapping=da,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function vo(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function v0(i,e,t){let n=new Float32Array(ji),s=new I(0,1,0);return new Bn({name:"SphericalGaussianBlur",defines:{n:ji,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:rl(),fragmentShader:`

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
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function iu(){return new Bn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:rl(),fragmentShader:`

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
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function su(){return new Bn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:rl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function rl(){return`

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
	`}function M0(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===yc||c===vc,h=c===Xs||c===qs;if(l||h)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let u=e.get(o);return t===null&&(t=new Qs(i)),u=l?t.fromEquirectangular(o,u):t.fromCubemap(o,u),e.set(o,u),u.texture}else{if(e.has(o))return e.get(o).texture;{let u=o.image;if(l&&u&&u.height>0||h&&u&&s(u)){t===null&&(t=new Qs(i));let f=l?t.fromEquirectangular(o):t.fromCubemap(o);return e.set(o,f),o.addEventListener("dispose",r),f.texture}else return null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function b0(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){let s=t(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function S0(i,e,t,n){let s={},r=new WeakMap;function a(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let x in f.attributes)e.remove(f.attributes[x]);for(let x in f.morphAttributes){let v=f.morphAttributes[x];for(let g=0,d=v.length;g<d;g++)e.remove(v[g])}f.removeEventListener("dispose",a),delete s[f.id];let m=r.get(f);m&&(e.remove(m),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function c(u){let f=u.attributes;for(let x in f)e.update(f[x],i.ARRAY_BUFFER);let m=u.morphAttributes;for(let x in m){let v=m[x];for(let g=0,d=v.length;g<d;g++)e.update(v[g],i.ARRAY_BUFFER)}}function l(u){let f=[],m=u.index,x=u.attributes.position,v=0;if(m!==null){let E=m.array;v=m.version;for(let M=0,_=E.length;M<_;M+=3){let y=E[M+0],p=E[M+1],S=E[M+2];f.push(y,p,p,S,S,y)}}else if(x!==void 0){let E=x.array;v=x.version;for(let M=0,_=E.length/3-1;M<_;M+=3){let y=M+0,p=M+1,S=M+2;f.push(y,p,p,S,S,y)}}else return;let g=new(nf(f)?Wo:Go)(f,1);g.version=v;let d=r.get(u);d&&e.remove(d),r.set(u,g)}function h(u){let f=r.get(u);if(f){let m=u.index;m!==null&&f.version<m.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function E0(i,e,t,n){let s=n.isWebGL2,r;function a(m){r=m}let o,c;function l(m){o=m.type,c=m.bytesPerElement}function h(m,x){i.drawElements(r,x,o,m*c),t.update(x,r,1)}function u(m,x,v){if(v===0)return;let g,d;if(s)g=i,d="drawElementsInstanced";else if(g=e.get("ANGLE_instanced_arrays"),d="drawElementsInstancedANGLE",g===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}g[d](r,x,o,m*c,v),t.update(x,r,v)}function f(m,x,v){if(v===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let d=0;d<v;d++)this.render(m[d]/c,x[d]);else{g.multiDrawElementsWEBGL(r,x,0,o,m,0,v);let d=0;for(let E=0;E<v;E++)d+=x[E];t.update(d,r,1)}}this.setMode=a,this.setIndex=l,this.render=h,this.renderInstances=u,this.renderMultiDraw=f}function T0(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function w0(i,e){return i[0]-e[0]}function A0(i,e){return Math.abs(e[1])-Math.abs(i[1])}function R0(i,e,t){let n={},s=new Float32Array(8),r=new WeakMap,a=new at,o=[];for(let l=0;l<8;l++)o[l]=[l,0];function c(l,h,u){let f=l.morphTargetInfluences;if(e.isWebGL2===!0){let m=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,x=m!==void 0?m.length:0,v=r.get(h);if(v===void 0||v.count!==x){let P=function(){N.dispose(),r.delete(h),h.removeEventListener("dispose",P)};v!==void 0&&v.texture.dispose();let E=h.morphAttributes.position!==void 0,M=h.morphAttributes.normal!==void 0,_=h.morphAttributes.color!==void 0,y=h.morphAttributes.position||[],p=h.morphAttributes.normal||[],S=h.morphAttributes.color||[],D=0;E===!0&&(D=1),M===!0&&(D=2),_===!0&&(D=3);let b=h.attributes.position.count*D,T=1;b>e.maxTextureSize&&(T=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let A=new Float32Array(b*T*4*x),N=new zo(A,b,T,x);N.type=li,N.needsUpdate=!0;let G=D*4;for(let L=0;L<x;L++){let U=y[L],O=p[L],W=S[L],k=b*T*4*L;for(let K=0;K<U.count;K++){let V=K*G;E===!0&&(a.fromBufferAttribute(U,K),A[k+V+0]=a.x,A[k+V+1]=a.y,A[k+V+2]=a.z,A[k+V+3]=0),M===!0&&(a.fromBufferAttribute(O,K),A[k+V+4]=a.x,A[k+V+5]=a.y,A[k+V+6]=a.z,A[k+V+7]=0),_===!0&&(a.fromBufferAttribute(W,K),A[k+V+8]=a.x,A[k+V+9]=a.y,A[k+V+10]=a.z,A[k+V+11]=W.itemSize===4?a.w:1)}}v={count:x,texture:N,size:new Ue(b,T)},r.set(h,v),h.addEventListener("dispose",P)}let g=0;for(let E=0;E<f.length;E++)g+=f[E];let d=h.morphTargetsRelative?1:1-g;u.getUniforms().setValue(i,"morphTargetBaseInfluence",d),u.getUniforms().setValue(i,"morphTargetInfluences",f),u.getUniforms().setValue(i,"morphTargetsTexture",v.texture,t),u.getUniforms().setValue(i,"morphTargetsTextureSize",v.size)}else{let m=f===void 0?0:f.length,x=n[h.id];if(x===void 0||x.length!==m){x=[];for(let M=0;M<m;M++)x[M]=[M,0];n[h.id]=x}for(let M=0;M<m;M++){let _=x[M];_[0]=M,_[1]=f[M]}x.sort(A0);for(let M=0;M<8;M++)M<m&&x[M][1]?(o[M][0]=x[M][0],o[M][1]=x[M][1]):(o[M][0]=Number.MAX_SAFE_INTEGER,o[M][1]=0);o.sort(w0);let v=h.morphAttributes.position,g=h.morphAttributes.normal,d=0;for(let M=0;M<8;M++){let _=o[M],y=_[0],p=_[1];y!==Number.MAX_SAFE_INTEGER&&p?(v&&h.getAttribute("morphTarget"+M)!==v[y]&&h.setAttribute("morphTarget"+M,v[y]),g&&h.getAttribute("morphNormal"+M)!==g[y]&&h.setAttribute("morphNormal"+M,g[y]),s[M]=p,d+=p):(v&&h.hasAttribute("morphTarget"+M)===!0&&h.deleteAttribute("morphTarget"+M),g&&h.hasAttribute("morphNormal"+M)===!0&&h.deleteAttribute("morphNormal"+M),s[M]=0)}let E=h.morphTargetsRelative?1:1-d;u.getUniforms().setValue(i,"morphTargetBaseInfluence",E),u.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:c}}function C0(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}var Yo=class extends Lt{constructor(e,t,n,s,r,a,o,c,l,h){if(h=h!==void 0?h:ts,h!==ts&&h!==Ys)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ts&&(n=Ri),n===void 0&&h===Ys&&(n=es),super(null,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Ut,this.minFilter=c!==void 0?c:Ut,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},af=new Lt,cf=new Yo(1,1);cf.compareFunction=ef;var lf=new zo,hf=new Tc,uf=new qo,ru=[],ou=[],au=new Float32Array(16),cu=new Float32Array(9),lu=new Float32Array(4);function rr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=ru[s];if(r===void 0&&(r=new Float32Array(s),ru[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Ft(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ot(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ga(i,e){let t=ou[e];t===void 0&&(t=new Int32Array(e),ou[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function P0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function L0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;i.uniform2fv(this.addr,e),Ot(t,e)}}function I0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ft(t,e))return;i.uniform3fv(this.addr,e),Ot(t,e)}}function D0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;i.uniform4fv(this.addr,e),Ot(t,e)}}function U0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ft(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ot(t,e)}else{if(Ft(t,n))return;lu.set(n),i.uniformMatrix2fv(this.addr,!1,lu),Ot(t,n)}}function N0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ft(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ot(t,e)}else{if(Ft(t,n))return;cu.set(n),i.uniformMatrix3fv(this.addr,!1,cu),Ot(t,n)}}function F0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ft(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ot(t,e)}else{if(Ft(t,n))return;au.set(n),i.uniformMatrix4fv(this.addr,!1,au),Ot(t,n)}}function O0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function B0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;i.uniform2iv(this.addr,e),Ot(t,e)}}function H0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ft(t,e))return;i.uniform3iv(this.addr,e),Ot(t,e)}}function z0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;i.uniform4iv(this.addr,e),Ot(t,e)}}function k0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function V0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;i.uniform2uiv(this.addr,e),Ot(t,e)}}function G0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ft(t,e))return;i.uniform3uiv(this.addr,e),Ot(t,e)}}function W0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;i.uniform4uiv(this.addr,e),Ot(t,e)}}function X0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r=this.type===i.SAMPLER_2D_SHADOW?cf:af;t.setTexture2D(e||r,s)}function q0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||hf,s)}function Y0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||uf,s)}function Z0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||lf,s)}function K0(i){switch(i){case 5126:return P0;case 35664:return L0;case 35665:return I0;case 35666:return D0;case 35674:return U0;case 35675:return N0;case 35676:return F0;case 5124:case 35670:return O0;case 35667:case 35671:return B0;case 35668:case 35672:return H0;case 35669:case 35673:return z0;case 5125:return k0;case 36294:return V0;case 36295:return G0;case 36296:return W0;case 35678:case 36198:case 36298:case 36306:case 35682:return X0;case 35679:case 36299:case 36307:return q0;case 35680:case 36300:case 36308:case 36293:return Y0;case 36289:case 36303:case 36311:case 36292:return Z0}}function J0(i,e){i.uniform1fv(this.addr,e)}function $0(i,e){let t=rr(e,this.size,2);i.uniform2fv(this.addr,t)}function j0(i,e){let t=rr(e,this.size,3);i.uniform3fv(this.addr,t)}function Q0(i,e){let t=rr(e,this.size,4);i.uniform4fv(this.addr,t)}function ex(i,e){let t=rr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function tx(i,e){let t=rr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function nx(i,e){let t=rr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function ix(i,e){i.uniform1iv(this.addr,e)}function sx(i,e){i.uniform2iv(this.addr,e)}function rx(i,e){i.uniform3iv(this.addr,e)}function ox(i,e){i.uniform4iv(this.addr,e)}function ax(i,e){i.uniform1uiv(this.addr,e)}function cx(i,e){i.uniform2uiv(this.addr,e)}function lx(i,e){i.uniform3uiv(this.addr,e)}function hx(i,e){i.uniform4uiv(this.addr,e)}function ux(i,e,t){let n=this.cache,s=e.length,r=ga(t,s);Ft(n,r)||(i.uniform1iv(this.addr,r),Ot(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||af,r[a])}function fx(i,e,t){let n=this.cache,s=e.length,r=ga(t,s);Ft(n,r)||(i.uniform1iv(this.addr,r),Ot(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||hf,r[a])}function dx(i,e,t){let n=this.cache,s=e.length,r=ga(t,s);Ft(n,r)||(i.uniform1iv(this.addr,r),Ot(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||uf,r[a])}function px(i,e,t){let n=this.cache,s=e.length,r=ga(t,s);Ft(n,r)||(i.uniform1iv(this.addr,r),Ot(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||lf,r[a])}function mx(i){switch(i){case 5126:return J0;case 35664:return $0;case 35665:return j0;case 35666:return Q0;case 35674:return ex;case 35675:return tx;case 35676:return nx;case 5124:case 35670:return ix;case 35667:case 35671:return sx;case 35668:case 35672:return rx;case 35669:case 35673:return ox;case 5125:return ax;case 36294:return cx;case 36295:return lx;case 36296:return hx;case 35678:case 36198:case 36298:case 36306:case 35682:return ux;case 35679:case 36299:case 36307:return fx;case 35680:case 36300:case 36308:case 36293:return dx;case 36289:case 36303:case 36311:case 36292:return px}}var Rc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=K0(t.type)}},Cc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=mx(t.type)}},Pc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},hc=/(\w+)(\])?(\[|\.)?/g;function hu(i,e){i.seq.push(e),i.map[e.id]=e}function gx(i,e,t){let n=i.name,s=n.length;for(hc.lastIndex=0;;){let r=hc.exec(n),a=hc.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){hu(t,l===void 0?new Rc(o,i,e):new Cc(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new Pc(o),hu(t,u)),t=u}}}var Gs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);gx(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function uu(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var xx=37297,_x=0;function yx(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}function vx(i){let e=tt.getPrimaries(tt.workingColorSpace),t=tt.getPrimaries(i),n;switch(e===t?n="":e===No&&t===Uo?n="LinearDisplayP3ToLinearSRGB":e===Uo&&t===No&&(n="LinearSRGBToLinearDisplayP3"),i){case Nt:case ma:return[n,"LinearTransferOETF"];case Ye:case il:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function fu(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+yx(i.getShaderSource(e),a)}else return s}function Mx(i,e){let t=vx(e);return`vec4 ${i}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function bx(i,e){let t;switch(e){case Ed:t="Linear";break;case Td:t="Reinhard";break;case wd:t="OptimizedCineon";break;case Ad:t="ACESFilmic";break;case Rd:t="AgX";break;case Qc:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function Sx(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(zs).join(`
`)}function Ex(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(zs).join(`
`)}function Tx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function wx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function zs(i){return i!==""}function du(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function pu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Ax=/^[ \t]*#include +<([\w\d./]+)>/gm;function Lc(i){return i.replace(Ax,Cx)}var Rx=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function Cx(i,e){let t=ze[e];if(t===void 0){let n=Rx.get(e);if(n!==void 0)t=ze[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Lc(t)}var Px=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mu(i){return i.replace(Px,Lx)}function Lx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function gu(i){let e="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Ix(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ku?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===jc?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ai&&(e="SHADOWMAP_TYPE_VSM"),e}function Dx(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Xs:case qs:e="ENVMAP_TYPE_CUBE";break;case da:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Ux(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===qs&&(e="ENVMAP_MODE_REFRACTION"),e}function Nx(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Vu:e="ENVMAP_BLENDING_MULTIPLY";break;case bd:e="ENVMAP_BLENDING_MIX";break;case Sd:e="ENVMAP_BLENDING_ADD";break}return e}function Fx(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Ox(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=Ix(t),l=Dx(t),h=Ux(t),u=Nx(t),f=Fx(t),m=t.isWebGL2?"":Sx(t),x=Ex(t),v=Tx(r),g=s.createProgram(),d,E,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(zs).join(`
`),d.length>0&&(d+=`
`),E=[m,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(zs).join(`
`),E.length>0&&(E+=`
`)):(d=[gu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(zs).join(`
`),E=[m,gu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Li?"#define TONE_MAPPING":"",t.toneMapping!==Li?ze.tonemapping_pars_fragment:"",t.toneMapping!==Li?bx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ze.colorspace_pars_fragment,Mx("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(zs).join(`
`)),a=Lc(a),a=du(a,t),a=pu(a,t),o=Lc(o),o=du(o,t),o=pu(o,t),a=mu(a),o=mu(o),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,d=[x,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,E=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===Nh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Nh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+E);let _=M+d+a,y=M+E+o,p=uu(s,s.VERTEX_SHADER,_),S=uu(s,s.FRAGMENT_SHADER,y);s.attachShader(g,p),s.attachShader(g,S),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function D(N){if(i.debug.checkShaderErrors){let G=s.getProgramInfoLog(g).trim(),P=s.getShaderInfoLog(p).trim(),L=s.getShaderInfoLog(S).trim(),U=!0,O=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,p,S);else{let W=fu(s,p,"vertex"),k=fu(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Program Info Log: `+G+`
`+W+`
`+k)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(P===""||L==="")&&(O=!1);O&&(N.diagnostics={runnable:U,programLog:G,vertexShader:{log:P,prefix:d},fragmentShader:{log:L,prefix:E}})}s.deleteShader(p),s.deleteShader(S),b=new Gs(s,g),T=wx(s,g)}let b;this.getUniforms=function(){return b===void 0&&D(this),b};let T;this.getAttributes=function(){return T===void 0&&D(this),T};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(g,xx)),A},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=_x++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=p,this.fragmentShader=S,this}var Bx=0,Ic=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Dc(e),t.set(e,n)),n}},Dc=class{constructor(e){this.id=Bx++,this.code=e,this.usedTimes=0}};function Hx(i,e,t,n,s,r,a){let o=new Vo,c=new Ic,l=[],h=s.isWebGL2,u=s.logarithmicDepthBuffer,f=s.vertexTextures,m=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return b===0?"uv":`uv${b}`}function g(b,T,A,N,G){let P=N.fog,L=G.geometry,U=b.isMeshStandardMaterial?N.environment:null,O=(b.isMeshStandardMaterial?t:e).get(b.envMap||U),W=O&&O.mapping===da?O.image.height:null,k=x[b.type];b.precision!==null&&(m=s.getMaxPrecision(b.precision),m!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",m,"instead."));let K=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,V=K!==void 0?K.length:0,q=0;L.morphAttributes.position!==void 0&&(q=1),L.morphAttributes.normal!==void 0&&(q=2),L.morphAttributes.color!==void 0&&(q=3);let z,X,ne,ge;if(k){let tn=Vn[k];z=tn.vertexShader,X=tn.fragmentShader}else z=b.vertexShader,X=b.fragmentShader,c.update(b),ne=c.getVertexShaderID(b),ge=c.getFragmentShaderID(b);let fe=i.getRenderTarget(),ee=G.isInstancedMesh===!0,te=G.isBatchedMesh===!0,j=!!b.map,ae=!!b.matcap,B=!!O,ke=!!b.aoMap,ye=!!b.lightMap,Se=!!b.bumpMap,le=!!b.normalMap,et=!!b.displacementMap,ve=!!b.emissiveMap,C=!!b.metalnessMap,w=!!b.roughnessMap,Z=b.anisotropy>0,ie=b.clearcoat>0,se=b.iridescence>0,re=b.sheen>0,xe=b.transmission>0,ce=Z&&!!b.anisotropyMap,de=ie&&!!b.clearcoatMap,Ee=ie&&!!b.clearcoatNormalMap,Pe=ie&&!!b.clearcoatRoughnessMap,oe=se&&!!b.iridescenceMap,it=se&&!!b.iridescenceThicknessMap,Xe=re&&!!b.sheenColorMap,Fe=re&&!!b.sheenRoughnessMap,Re=!!b.specularMap,be=!!b.specularColorMap,He=!!b.specularIntensityMap,ot=xe&&!!b.transmissionMap,vt=xe&&!!b.thicknessMap,Ke=!!b.gradientMap,he=!!b.alphaMap,H=b.alphaTest>0,pe=!!b.alphaHash,me=!!b.extensions,Oe=!!L.attributes.uv1,Ie=!!L.attributes.uv2,ut=!!L.attributes.uv3,ft=Li;return b.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(ft=i.toneMapping),{isWebGL2:h,shaderID:k,shaderType:b.type,shaderName:b.name,vertexShader:z,fragmentShader:X,defines:b.defines,customVertexShaderID:ne,customFragmentShaderID:ge,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:m,batching:te,instancing:ee,instancingColor:ee&&G.instanceColor!==null,supportsVertexTextures:f,outputColorSpace:fe===null?i.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:Nt,map:j,matcap:ae,envMap:B,envMapMode:B&&O.mapping,envMapCubeUVHeight:W,aoMap:ke,lightMap:ye,bumpMap:Se,normalMap:le,displacementMap:f&&et,emissiveMap:ve,normalMapObjectSpace:le&&b.normalMapType===Wd,normalMapTangentSpace:le&&b.normalMapType===Qu,metalnessMap:C,roughnessMap:w,anisotropy:Z,anisotropyMap:ce,clearcoat:ie,clearcoatMap:de,clearcoatNormalMap:Ee,clearcoatRoughnessMap:Pe,iridescence:se,iridescenceMap:oe,iridescenceThicknessMap:it,sheen:re,sheenColorMap:Xe,sheenRoughnessMap:Fe,specularMap:Re,specularColorMap:be,specularIntensityMap:He,transmission:xe,transmissionMap:ot,thicknessMap:vt,gradientMap:Ke,opaque:b.transparent===!1&&b.blending===ks,alphaMap:he,alphaTest:H,alphaHash:pe,combine:b.combine,mapUv:j&&v(b.map.channel),aoMapUv:ke&&v(b.aoMap.channel),lightMapUv:ye&&v(b.lightMap.channel),bumpMapUv:Se&&v(b.bumpMap.channel),normalMapUv:le&&v(b.normalMap.channel),displacementMapUv:et&&v(b.displacementMap.channel),emissiveMapUv:ve&&v(b.emissiveMap.channel),metalnessMapUv:C&&v(b.metalnessMap.channel),roughnessMapUv:w&&v(b.roughnessMap.channel),anisotropyMapUv:ce&&v(b.anisotropyMap.channel),clearcoatMapUv:de&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:Ee&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Pe&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:oe&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:it&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:Xe&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:Fe&&v(b.sheenRoughnessMap.channel),specularMapUv:Re&&v(b.specularMap.channel),specularColorMapUv:be&&v(b.specularColorMap.channel),specularIntensityMapUv:He&&v(b.specularIntensityMap.channel),transmissionMapUv:ot&&v(b.transmissionMap.channel),thicknessMapUv:vt&&v(b.thicknessMap.channel),alphaMapUv:he&&v(b.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(le||Z),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,vertexUv1s:Oe,vertexUv2s:Ie,vertexUv3s:ut,pointsUvs:G.isPoints===!0&&!!L.attributes.uv&&(j||he),fog:!!P,useFog:b.fog===!0,fogExp2:P&&P.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:G.isSkinnedMesh===!0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:V,morphTextureStride:q,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:ft,useLegacyLights:i._useLegacyLights,decodeVideoTexture:j&&b.map.isVideoTexture===!0&&tt.getTransfer(b.map.colorSpace)===pt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Xt,flipSided:b.side===$t,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionDerivatives:me&&b.extensions.derivatives===!0,extensionFragDepth:me&&b.extensions.fragDepth===!0,extensionDrawBuffers:me&&b.extensions.drawBuffers===!0,extensionShaderTextureLOD:me&&b.extensions.shaderTextureLOD===!0,extensionClipCullDistance:me&&b.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()}}function d(b){let T=[];if(b.shaderID?T.push(b.shaderID):(T.push(b.customVertexShaderID),T.push(b.customFragmentShaderID)),b.defines!==void 0)for(let A in b.defines)T.push(A),T.push(b.defines[A]);return b.isRawShaderMaterial===!1&&(E(T,b),M(T,b),T.push(i.outputColorSpace)),T.push(b.customProgramCacheKey),T.join()}function E(b,T){b.push(T.precision),b.push(T.outputColorSpace),b.push(T.envMapMode),b.push(T.envMapCubeUVHeight),b.push(T.mapUv),b.push(T.alphaMapUv),b.push(T.lightMapUv),b.push(T.aoMapUv),b.push(T.bumpMapUv),b.push(T.normalMapUv),b.push(T.displacementMapUv),b.push(T.emissiveMapUv),b.push(T.metalnessMapUv),b.push(T.roughnessMapUv),b.push(T.anisotropyMapUv),b.push(T.clearcoatMapUv),b.push(T.clearcoatNormalMapUv),b.push(T.clearcoatRoughnessMapUv),b.push(T.iridescenceMapUv),b.push(T.iridescenceThicknessMapUv),b.push(T.sheenColorMapUv),b.push(T.sheenRoughnessMapUv),b.push(T.specularMapUv),b.push(T.specularColorMapUv),b.push(T.specularIntensityMapUv),b.push(T.transmissionMapUv),b.push(T.thicknessMapUv),b.push(T.combine),b.push(T.fogExp2),b.push(T.sizeAttenuation),b.push(T.morphTargetsCount),b.push(T.morphAttributeCount),b.push(T.numDirLights),b.push(T.numPointLights),b.push(T.numSpotLights),b.push(T.numSpotLightMaps),b.push(T.numHemiLights),b.push(T.numRectAreaLights),b.push(T.numDirLightShadows),b.push(T.numPointLightShadows),b.push(T.numSpotLightShadows),b.push(T.numSpotLightShadowsWithMaps),b.push(T.numLightProbes),b.push(T.shadowMapType),b.push(T.toneMapping),b.push(T.numClippingPlanes),b.push(T.numClipIntersection),b.push(T.depthPacking)}function M(b,T){o.disableAll(),T.isWebGL2&&o.enable(0),T.supportsVertexTextures&&o.enable(1),T.instancing&&o.enable(2),T.instancingColor&&o.enable(3),T.matcap&&o.enable(4),T.envMap&&o.enable(5),T.normalMapObjectSpace&&o.enable(6),T.normalMapTangentSpace&&o.enable(7),T.clearcoat&&o.enable(8),T.iridescence&&o.enable(9),T.alphaTest&&o.enable(10),T.vertexColors&&o.enable(11),T.vertexAlphas&&o.enable(12),T.vertexUv1s&&o.enable(13),T.vertexUv2s&&o.enable(14),T.vertexUv3s&&o.enable(15),T.vertexTangents&&o.enable(16),T.anisotropy&&o.enable(17),T.alphaHash&&o.enable(18),T.batching&&o.enable(19),b.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.skinning&&o.enable(4),T.morphTargets&&o.enable(5),T.morphNormals&&o.enable(6),T.morphColors&&o.enable(7),T.premultipliedAlpha&&o.enable(8),T.shadowMapEnabled&&o.enable(9),T.useLegacyLights&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),b.push(o.mask)}function _(b){let T=x[b.type],A;if(T){let N=Vn[T];A=Rp.clone(N.uniforms)}else A=b.uniforms;return A}function y(b,T){let A;for(let N=0,G=l.length;N<G;N++){let P=l[N];if(P.cacheKey===T){A=P,++A.usedTimes;break}}return A===void 0&&(A=new Ox(i,T,b,r),l.push(A)),A}function p(b){if(--b.usedTimes===0){let T=l.indexOf(b);l[T]=l[l.length-1],l.pop(),b.destroy()}}function S(b){c.remove(b)}function D(){c.dispose()}return{getParameters:g,getProgramCacheKey:d,getUniforms:_,acquireProgram:y,releaseProgram:p,releaseShaderCache:S,programs:l,dispose:D}}function zx(){let i=new WeakMap;function e(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function t(r){i.delete(r)}function n(r,a,o){i.get(r)[a]=o}function s(){i=new WeakMap}return{get:e,remove:t,update:n,dispose:s}}function kx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function xu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function _u(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u,f,m,x,v,g){let d=i[e];return d===void 0?(d={id:u.id,object:u,geometry:f,material:m,groupOrder:x,renderOrder:u.renderOrder,z:v,group:g},i[e]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=m,d.groupOrder=x,d.renderOrder=u.renderOrder,d.z=v,d.group=g),e++,d}function o(u,f,m,x,v,g){let d=a(u,f,m,x,v,g);m.transmission>0?n.push(d):m.transparent===!0?s.push(d):t.push(d)}function c(u,f,m,x,v,g){let d=a(u,f,m,x,v,g);m.transmission>0?n.unshift(d):m.transparent===!0?s.unshift(d):t.unshift(d)}function l(u,f){t.length>1&&t.sort(u||kx),n.length>1&&n.sort(f||xu),s.length>1&&s.sort(f||xu)}function h(){for(let u=e,f=i.length;u<f;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function Vx(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new _u,i.set(n,[a])):s>=r.length?(a=new _u,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Gx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new Te};break;case"SpotLight":t={position:new I,direction:new I,color:new Te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new Te,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new Te,groundColor:new Te};break;case"RectAreaLight":t={color:new Te,position:new I,halfWidth:new I,halfHeight:new I};break}return i[e.id]=t,t}}}function Wx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Xx=0;function qx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Yx(i,e){let t=new Gx,n=Wx(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new I);let r=new I,a=new Ne,o=new Ne;function c(h,u){let f=0,m=0,x=0;for(let N=0;N<9;N++)s.probe[N].set(0,0,0);let v=0,g=0,d=0,E=0,M=0,_=0,y=0,p=0,S=0,D=0,b=0;h.sort(qx);let T=u===!0?Math.PI:1;for(let N=0,G=h.length;N<G;N++){let P=h[N],L=P.color,U=P.intensity,O=P.distance,W=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)f+=L.r*U*T,m+=L.g*U*T,x+=L.b*U*T;else if(P.isLightProbe){for(let k=0;k<9;k++)s.probe[k].addScaledVector(P.sh.coefficients[k],U);b++}else if(P.isDirectionalLight){let k=t.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity*T),P.castShadow){let K=P.shadow,V=n.get(P);V.shadowBias=K.bias,V.shadowNormalBias=K.normalBias,V.shadowRadius=K.radius,V.shadowMapSize=K.mapSize,s.directionalShadow[v]=V,s.directionalShadowMap[v]=W,s.directionalShadowMatrix[v]=P.shadow.matrix,_++}s.directional[v]=k,v++}else if(P.isSpotLight){let k=t.get(P);k.position.setFromMatrixPosition(P.matrixWorld),k.color.copy(L).multiplyScalar(U*T),k.distance=O,k.coneCos=Math.cos(P.angle),k.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),k.decay=P.decay,s.spot[d]=k;let K=P.shadow;if(P.map&&(s.spotLightMap[S]=P.map,S++,K.updateMatrices(P),P.castShadow&&D++),s.spotLightMatrix[d]=K.matrix,P.castShadow){let V=n.get(P);V.shadowBias=K.bias,V.shadowNormalBias=K.normalBias,V.shadowRadius=K.radius,V.shadowMapSize=K.mapSize,s.spotShadow[d]=V,s.spotShadowMap[d]=W,p++}d++}else if(P.isRectAreaLight){let k=t.get(P);k.color.copy(L).multiplyScalar(U),k.halfWidth.set(P.width*.5,0,0),k.halfHeight.set(0,P.height*.5,0),s.rectArea[E]=k,E++}else if(P.isPointLight){let k=t.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity*T),k.distance=P.distance,k.decay=P.decay,P.castShadow){let K=P.shadow,V=n.get(P);V.shadowBias=K.bias,V.shadowNormalBias=K.normalBias,V.shadowRadius=K.radius,V.shadowMapSize=K.mapSize,V.shadowCameraNear=K.camera.near,V.shadowCameraFar=K.camera.far,s.pointShadow[g]=V,s.pointShadowMap[g]=W,s.pointShadowMatrix[g]=P.shadow.matrix,y++}s.point[g]=k,g++}else if(P.isHemisphereLight){let k=t.get(P);k.skyColor.copy(P.color).multiplyScalar(U*T),k.groundColor.copy(P.groundColor).multiplyScalar(U*T),s.hemi[M]=k,M++}}E>0&&(e.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=ue.LTC_FLOAT_1,s.rectAreaLTC2=ue.LTC_FLOAT_2):(s.rectAreaLTC1=ue.LTC_HALF_1,s.rectAreaLTC2=ue.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=ue.LTC_FLOAT_1,s.rectAreaLTC2=ue.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=ue.LTC_HALF_1,s.rectAreaLTC2=ue.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=f,s.ambient[1]=m,s.ambient[2]=x;let A=s.hash;(A.directionalLength!==v||A.pointLength!==g||A.spotLength!==d||A.rectAreaLength!==E||A.hemiLength!==M||A.numDirectionalShadows!==_||A.numPointShadows!==y||A.numSpotShadows!==p||A.numSpotMaps!==S||A.numLightProbes!==b)&&(s.directional.length=v,s.spot.length=d,s.rectArea.length=E,s.point.length=g,s.hemi.length=M,s.directionalShadow.length=_,s.directionalShadowMap.length=_,s.pointShadow.length=y,s.pointShadowMap.length=y,s.spotShadow.length=p,s.spotShadowMap.length=p,s.directionalShadowMatrix.length=_,s.pointShadowMatrix.length=y,s.spotLightMatrix.length=p+S-D,s.spotLightMap.length=S,s.numSpotLightShadowsWithMaps=D,s.numLightProbes=b,A.directionalLength=v,A.pointLength=g,A.spotLength=d,A.rectAreaLength=E,A.hemiLength=M,A.numDirectionalShadows=_,A.numPointShadows=y,A.numSpotShadows=p,A.numSpotMaps=S,A.numLightProbes=b,s.version=Xx++)}function l(h,u){let f=0,m=0,x=0,v=0,g=0,d=u.matrixWorldInverse;for(let E=0,M=h.length;E<M;E++){let _=h[E];if(_.isDirectionalLight){let y=s.directional[f];y.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(d),f++}else if(_.isSpotLight){let y=s.spot[x];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(d),y.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(d),x++}else if(_.isRectAreaLight){let y=s.rectArea[v];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(d),o.identity(),a.copy(_.matrixWorld),a.premultiply(d),o.extractRotation(a),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),v++}else if(_.isPointLight){let y=s.point[m];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(d),m++}else if(_.isHemisphereLight){let y=s.hemi[g];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(d),g++}}}return{setup:c,setupView:l,state:s}}function yu(i,e){let t=new Yx(i,e),n=[],s=[];function r(){n.length=0,s.length=0}function a(u){n.push(u)}function o(u){s.push(u)}function c(u){t.setup(n,u)}function l(u){t.setupView(n,u)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:t},setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function Zx(i,e){let t=new WeakMap;function n(r,a=0){let o=t.get(r),c;return o===void 0?(c=new yu(i,e),t.set(r,[c])):a>=o.length?(c=new yu(i,e),o.push(c)):c=o[a],c}function s(){t=new WeakMap}return{get:n,dispose:s}}var Uc=class extends pn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Vd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Nc=class extends pn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Kx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Jx=`uniform sampler2D shadow_pass;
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
}`;function $x(i,e,t){let n=new Ur,s=new Ue,r=new Ue,a=new at,o=new Uc({depthPacking:Gd}),c=new Nc,l={},h=t.maxTextureSize,u={[Wn]:$t,[$t]:Wn,[Xt]:Xt},f=new Bn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ue},radius:{value:4}},vertexShader:Kx,fragmentShader:Jx}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let x=new At;x.setAttribute("position",new rt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ce(x,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ku;let d=this.type;this.render=function(p,S,D){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||p.length===0)return;let b=i.getRenderTarget(),T=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),N=i.state;N.setBlending(Pi),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let G=d!==ai&&this.type===ai,P=d===ai&&this.type!==ai;for(let L=0,U=p.length;L<U;L++){let O=p[L],W=O.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",O,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let k=W.getFrameExtents();if(s.multiply(k),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/k.x),s.x=r.x*k.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/k.y),s.y=r.y*k.y,W.mapSize.y=r.y)),W.map===null||G===!0||P===!0){let V=this.type!==ai?{minFilter:Ut,magFilter:Ut}:{};W.map!==null&&W.map.dispose(),W.map=new fi(s.x,s.y,V),W.map.texture.name=O.name+".shadowMap",W.camera.updateProjectionMatrix()}i.setRenderTarget(W.map),i.clear();let K=W.getViewportCount();for(let V=0;V<K;V++){let q=W.getViewport(V);a.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),N.viewport(a),W.updateMatrices(O,V),n=W.getFrustum(),_(S,D,W.camera,O,this.type)}W.isPointLightShadow!==!0&&this.type===ai&&E(W,D),W.needsUpdate=!1}d=this.type,g.needsUpdate=!1,i.setRenderTarget(b,T,A)};function E(p,S){let D=e.update(v);f.defines.VSM_SAMPLES!==p.blurSamples&&(f.defines.VSM_SAMPLES=p.blurSamples,m.defines.VSM_SAMPLES=p.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),p.mapPass===null&&(p.mapPass=new fi(s.x,s.y)),f.uniforms.shadow_pass.value=p.map.texture,f.uniforms.resolution.value=p.mapSize,f.uniforms.radius.value=p.radius,i.setRenderTarget(p.mapPass),i.clear(),i.renderBufferDirect(S,null,D,f,v,null),m.uniforms.shadow_pass.value=p.mapPass.texture,m.uniforms.resolution.value=p.mapSize,m.uniforms.radius.value=p.radius,i.setRenderTarget(p.map),i.clear(),i.renderBufferDirect(S,null,D,m,v,null)}function M(p,S,D,b){let T=null,A=D.isPointLight===!0?p.customDistanceMaterial:p.customDepthMaterial;if(A!==void 0)T=A;else if(T=D.isPointLight===!0?c:o,i.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){let N=T.uuid,G=S.uuid,P=l[N];P===void 0&&(P={},l[N]=P);let L=P[G];L===void 0&&(L=T.clone(),P[G]=L,S.addEventListener("dispose",y)),T=L}if(T.visible=S.visible,T.wireframe=S.wireframe,b===ai?T.side=S.shadowSide!==null?S.shadowSide:S.side:T.side=S.shadowSide!==null?S.shadowSide:u[S.side],T.alphaMap=S.alphaMap,T.alphaTest=S.alphaTest,T.map=S.map,T.clipShadows=S.clipShadows,T.clippingPlanes=S.clippingPlanes,T.clipIntersection=S.clipIntersection,T.displacementMap=S.displacementMap,T.displacementScale=S.displacementScale,T.displacementBias=S.displacementBias,T.wireframeLinewidth=S.wireframeLinewidth,T.linewidth=S.linewidth,D.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let N=i.properties.get(T);N.light=D}return T}function _(p,S,D,b,T){if(p.visible===!1)return;if(p.layers.test(S.layers)&&(p.isMesh||p.isLine||p.isPoints)&&(p.castShadow||p.receiveShadow&&T===ai)&&(!p.frustumCulled||n.intersectsObject(p))){p.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,p.matrixWorld);let G=e.update(p),P=p.material;if(Array.isArray(P)){let L=G.groups;for(let U=0,O=L.length;U<O;U++){let W=L[U],k=P[W.materialIndex];if(k&&k.visible){let K=M(p,k,b,T);p.onBeforeShadow(i,p,S,D,G,K,W),i.renderBufferDirect(D,null,G,K,p,W),p.onAfterShadow(i,p,S,D,G,K,W)}}}else if(P.visible){let L=M(p,P,b,T);p.onBeforeShadow(i,p,S,D,G,L,null),i.renderBufferDirect(D,null,G,L,p,null),p.onAfterShadow(i,p,S,D,G,L,null)}}let N=p.children;for(let G=0,P=N.length;G<P;G++)_(N[G],S,D,b,T)}function y(p){p.target.removeEventListener("dispose",y);for(let D in l){let b=l[D],T=p.target.uuid;T in b&&(b[T].dispose(),delete b[T])}}}function jx(i,e,t){let n=t.isWebGL2;function s(){let H=!1,pe=new at,me=null,Oe=new at(0,0,0,0);return{setMask:function(Ie){me!==Ie&&!H&&(i.colorMask(Ie,Ie,Ie,Ie),me=Ie)},setLocked:function(Ie){H=Ie},setClear:function(Ie,ut,ft,Vt,tn){tn===!0&&(Ie*=Vt,ut*=Vt,ft*=Vt),pe.set(Ie,ut,ft,Vt),Oe.equals(pe)===!1&&(i.clearColor(Ie,ut,ft,Vt),Oe.copy(pe))},reset:function(){H=!1,me=null,Oe.set(-1,0,0,0)}}}function r(){let H=!1,pe=null,me=null,Oe=null;return{setTest:function(Ie){Ie?te(i.DEPTH_TEST):j(i.DEPTH_TEST)},setMask:function(Ie){pe!==Ie&&!H&&(i.depthMask(Ie),pe=Ie)},setFunc:function(Ie){if(me!==Ie){switch(Ie){case md:i.depthFunc(i.NEVER);break;case gd:i.depthFunc(i.ALWAYS);break;case xd:i.depthFunc(i.LESS);break;case Po:i.depthFunc(i.LEQUAL);break;case _d:i.depthFunc(i.EQUAL);break;case yd:i.depthFunc(i.GEQUAL);break;case vd:i.depthFunc(i.GREATER);break;case Md:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}me=Ie}},setLocked:function(Ie){H=Ie},setClear:function(Ie){Oe!==Ie&&(i.clearDepth(Ie),Oe=Ie)},reset:function(){H=!1,pe=null,me=null,Oe=null}}}function a(){let H=!1,pe=null,me=null,Oe=null,Ie=null,ut=null,ft=null,Vt=null,tn=null;return{setTest:function(dt){H||(dt?te(i.STENCIL_TEST):j(i.STENCIL_TEST))},setMask:function(dt){pe!==dt&&!H&&(i.stencilMask(dt),pe=dt)},setFunc:function(dt,nn,kn){(me!==dt||Oe!==nn||Ie!==kn)&&(i.stencilFunc(dt,nn,kn),me=dt,Oe=nn,Ie=kn)},setOp:function(dt,nn,kn){(ut!==dt||ft!==nn||Vt!==kn)&&(i.stencilOp(dt,nn,kn),ut=dt,ft=nn,Vt=kn)},setLocked:function(dt){H=dt},setClear:function(dt){tn!==dt&&(i.clearStencil(dt),tn=dt)},reset:function(){H=!1,pe=null,me=null,Oe=null,Ie=null,ut=null,ft=null,Vt=null,tn=null}}}let o=new s,c=new r,l=new a,h=new WeakMap,u=new WeakMap,f={},m={},x=new WeakMap,v=[],g=null,d=!1,E=null,M=null,_=null,y=null,p=null,S=null,D=null,b=new Te(0,0,0),T=0,A=!1,N=null,G=null,P=null,L=null,U=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,k=0,K=i.getParameter(i.VERSION);K.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(K)[1]),W=k>=1):K.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),W=k>=2);let V=null,q={},z=i.getParameter(i.SCISSOR_BOX),X=i.getParameter(i.VIEWPORT),ne=new at().fromArray(z),ge=new at().fromArray(X);function fe(H,pe,me,Oe){let Ie=new Uint8Array(4),ut=i.createTexture();i.bindTexture(H,ut),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ft=0;ft<me;ft++)n&&(H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY)?i.texImage3D(pe,0,i.RGBA,1,1,Oe,0,i.RGBA,i.UNSIGNED_BYTE,Ie):i.texImage2D(pe+ft,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ie);return ut}let ee={};ee[i.TEXTURE_2D]=fe(i.TEXTURE_2D,i.TEXTURE_2D,1),ee[i.TEXTURE_CUBE_MAP]=fe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(ee[i.TEXTURE_2D_ARRAY]=fe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ee[i.TEXTURE_3D]=fe(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),c.setClear(1),l.setClear(0),te(i.DEPTH_TEST),c.setFunc(Po),ve(!1),C(ih),te(i.CULL_FACE),le(Pi);function te(H){f[H]!==!0&&(i.enable(H),f[H]=!0)}function j(H){f[H]!==!1&&(i.disable(H),f[H]=!1)}function ae(H,pe){return m[H]!==pe?(i.bindFramebuffer(H,pe),m[H]=pe,n&&(H===i.DRAW_FRAMEBUFFER&&(m[i.FRAMEBUFFER]=pe),H===i.FRAMEBUFFER&&(m[i.DRAW_FRAMEBUFFER]=pe)),!0):!1}function B(H,pe){let me=v,Oe=!1;if(H)if(me=x.get(pe),me===void 0&&(me=[],x.set(pe,me)),H.isWebGLMultipleRenderTargets){let Ie=H.texture;if(me.length!==Ie.length||me[0]!==i.COLOR_ATTACHMENT0){for(let ut=0,ft=Ie.length;ut<ft;ut++)me[ut]=i.COLOR_ATTACHMENT0+ut;me.length=Ie.length,Oe=!0}}else me[0]!==i.COLOR_ATTACHMENT0&&(me[0]=i.COLOR_ATTACHMENT0,Oe=!0);else me[0]!==i.BACK&&(me[0]=i.BACK,Oe=!0);Oe&&(t.isWebGL2?i.drawBuffers(me):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(me))}function ke(H){return g!==H?(i.useProgram(H),g=H,!0):!1}let ye={[$i]:i.FUNC_ADD,[ed]:i.FUNC_SUBTRACT,[td]:i.FUNC_REVERSE_SUBTRACT};if(n)ye[oh]=i.MIN,ye[ah]=i.MAX;else{let H=e.get("EXT_blend_minmax");H!==null&&(ye[oh]=H.MIN_EXT,ye[ah]=H.MAX_EXT)}let Se={[nd]:i.ZERO,[id]:i.ONE,[sd]:i.SRC_COLOR,[xc]:i.SRC_ALPHA,[hd]:i.SRC_ALPHA_SATURATE,[cd]:i.DST_COLOR,[od]:i.DST_ALPHA,[rd]:i.ONE_MINUS_SRC_COLOR,[_c]:i.ONE_MINUS_SRC_ALPHA,[ld]:i.ONE_MINUS_DST_COLOR,[ad]:i.ONE_MINUS_DST_ALPHA,[ud]:i.CONSTANT_COLOR,[fd]:i.ONE_MINUS_CONSTANT_COLOR,[dd]:i.CONSTANT_ALPHA,[pd]:i.ONE_MINUS_CONSTANT_ALPHA};function le(H,pe,me,Oe,Ie,ut,ft,Vt,tn,dt){if(H===Pi){d===!0&&(j(i.BLEND),d=!1);return}if(d===!1&&(te(i.BLEND),d=!0),H!==Qf){if(H!==E||dt!==A){if((M!==$i||p!==$i)&&(i.blendEquation(i.FUNC_ADD),M=$i,p=$i),dt)switch(H){case ks:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ws:i.blendFunc(i.ONE,i.ONE);break;case sh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case rh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case ks:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ws:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case sh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case rh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}_=null,y=null,S=null,D=null,b.set(0,0,0),T=0,E=H,A=dt}return}Ie=Ie||pe,ut=ut||me,ft=ft||Oe,(pe!==M||Ie!==p)&&(i.blendEquationSeparate(ye[pe],ye[Ie]),M=pe,p=Ie),(me!==_||Oe!==y||ut!==S||ft!==D)&&(i.blendFuncSeparate(Se[me],Se[Oe],Se[ut],Se[ft]),_=me,y=Oe,S=ut,D=ft),(Vt.equals(b)===!1||tn!==T)&&(i.blendColor(Vt.r,Vt.g,Vt.b,tn),b.copy(Vt),T=tn),E=H,A=!1}function et(H,pe){H.side===Xt?j(i.CULL_FACE):te(i.CULL_FACE);let me=H.side===$t;pe&&(me=!me),ve(me),H.blending===ks&&H.transparent===!1?le(Pi):le(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),c.setFunc(H.depthFunc),c.setTest(H.depthTest),c.setMask(H.depthWrite),o.setMask(H.colorWrite);let Oe=H.stencilWrite;l.setTest(Oe),Oe&&(l.setMask(H.stencilWriteMask),l.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),l.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),Z(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?te(i.SAMPLE_ALPHA_TO_COVERAGE):j(i.SAMPLE_ALPHA_TO_COVERAGE)}function ve(H){N!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),N=H)}function C(H){H!==$f?(te(i.CULL_FACE),H!==G&&(H===ih?i.cullFace(i.BACK):H===jf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):j(i.CULL_FACE),G=H}function w(H){H!==P&&(W&&i.lineWidth(H),P=H)}function Z(H,pe,me){H?(te(i.POLYGON_OFFSET_FILL),(L!==pe||U!==me)&&(i.polygonOffset(pe,me),L=pe,U=me)):j(i.POLYGON_OFFSET_FILL)}function ie(H){H?te(i.SCISSOR_TEST):j(i.SCISSOR_TEST)}function se(H){H===void 0&&(H=i.TEXTURE0+O-1),V!==H&&(i.activeTexture(H),V=H)}function re(H,pe,me){me===void 0&&(V===null?me=i.TEXTURE0+O-1:me=V);let Oe=q[me];Oe===void 0&&(Oe={type:void 0,texture:void 0},q[me]=Oe),(Oe.type!==H||Oe.texture!==pe)&&(V!==me&&(i.activeTexture(me),V=me),i.bindTexture(H,pe||ee[H]),Oe.type=H,Oe.texture=pe)}function xe(){let H=q[V];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function ce(){try{i.compressedTexImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function de(){try{i.compressedTexImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ee(){try{i.texSubImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Pe(){try{i.texSubImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function oe(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function it(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Xe(){try{i.texStorage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Fe(){try{i.texStorage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Re(){try{i.texImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function be(){try{i.texImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function He(H){ne.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),ne.copy(H))}function ot(H){ge.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),ge.copy(H))}function vt(H,pe){let me=u.get(pe);me===void 0&&(me=new WeakMap,u.set(pe,me));let Oe=me.get(H);Oe===void 0&&(Oe=i.getUniformBlockIndex(pe,H.name),me.set(H,Oe))}function Ke(H,pe){let Oe=u.get(pe).get(H);h.get(pe)!==Oe&&(i.uniformBlockBinding(pe,Oe,H.__bindingPointIndex),h.set(pe,Oe))}function he(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},V=null,q={},m={},x=new WeakMap,v=[],g=null,d=!1,E=null,M=null,_=null,y=null,p=null,S=null,D=null,b=new Te(0,0,0),T=0,A=!1,N=null,G=null,P=null,L=null,U=null,ne.set(0,0,i.canvas.width,i.canvas.height),ge.set(0,0,i.canvas.width,i.canvas.height),o.reset(),c.reset(),l.reset()}return{buffers:{color:o,depth:c,stencil:l},enable:te,disable:j,bindFramebuffer:ae,drawBuffers:B,useProgram:ke,setBlending:le,setMaterial:et,setFlipSided:ve,setCullFace:C,setLineWidth:w,setPolygonOffset:Z,setScissorTest:ie,activeTexture:se,bindTexture:re,unbindTexture:xe,compressedTexImage2D:ce,compressedTexImage3D:de,texImage2D:Re,texImage3D:be,updateUBOMapping:vt,uniformBlockBinding:Ke,texStorage2D:Xe,texStorage3D:Fe,texSubImage2D:Ee,texSubImage3D:Pe,compressedTexSubImage2D:oe,compressedTexSubImage3D:it,scissor:He,viewport:ot,reset:he}}function Qx(i,e,t,n,s,r,a){let o=s.isWebGL2,c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,f=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(C,w){return m?new OffscreenCanvas(C,w):Dr("canvas")}function v(C,w,Z,ie){let se=1;if((C.width>ie||C.height>ie)&&(se=ie/Math.max(C.width,C.height)),se<1||w===!0)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap){let re=w?Oo:Math.floor,xe=re(se*C.width),ce=re(se*C.height);u===void 0&&(u=x(xe,ce));let de=Z?x(xe,ce):u;return de.width=xe,de.height=ce,de.getContext("2d").drawImage(C,0,0,xe,ce),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+C.width+"x"+C.height+") to ("+xe+"x"+ce+")."),de}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+C.width+"x"+C.height+")."),C;return C}function g(C){return Sc(C.width)&&Sc(C.height)}function d(C){return o?!1:C.wrapS!==Mn||C.wrapT!==Mn||C.minFilter!==Ut&&C.minFilter!==on}function E(C,w){return C.generateMipmaps&&w&&C.minFilter!==Ut&&C.minFilter!==on}function M(C){i.generateMipmap(C)}function _(C,w,Z,ie,se=!1){if(o===!1)return w;if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let re=w;if(w===i.RED&&(Z===i.FLOAT&&(re=i.R32F),Z===i.HALF_FLOAT&&(re=i.R16F),Z===i.UNSIGNED_BYTE&&(re=i.R8)),w===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(re=i.R8UI),Z===i.UNSIGNED_SHORT&&(re=i.R16UI),Z===i.UNSIGNED_INT&&(re=i.R32UI),Z===i.BYTE&&(re=i.R8I),Z===i.SHORT&&(re=i.R16I),Z===i.INT&&(re=i.R32I)),w===i.RG&&(Z===i.FLOAT&&(re=i.RG32F),Z===i.HALF_FLOAT&&(re=i.RG16F),Z===i.UNSIGNED_BYTE&&(re=i.RG8)),w===i.RGBA){let xe=se?Do:tt.getTransfer(ie);Z===i.FLOAT&&(re=i.RGBA32F),Z===i.HALF_FLOAT&&(re=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(re=xe===pt?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT_4_4_4_4&&(re=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(re=i.RGB5_A1)}return(re===i.R16F||re===i.R32F||re===i.RG16F||re===i.RG32F||re===i.RGBA16F||re===i.RGBA32F)&&e.get("EXT_color_buffer_float"),re}function y(C,w,Z){return E(C,Z)===!0||C.isFramebufferTexture&&C.minFilter!==Ut&&C.minFilter!==on?Math.log2(Math.max(w.width,w.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?w.mipmaps.length:1}function p(C){return C===Ut||C===Lo||C===wr?i.NEAREST:i.LINEAR}function S(C){let w=C.target;w.removeEventListener("dispose",S),b(w),w.isVideoTexture&&h.delete(w)}function D(C){let w=C.target;w.removeEventListener("dispose",D),A(w)}function b(C){let w=n.get(C);if(w.__webglInit===void 0)return;let Z=C.source,ie=f.get(Z);if(ie){let se=ie[w.__cacheKey];se.usedTimes--,se.usedTimes===0&&T(C),Object.keys(ie).length===0&&f.delete(Z)}n.remove(C)}function T(C){let w=n.get(C);i.deleteTexture(w.__webglTexture);let Z=C.source,ie=f.get(Z);delete ie[w.__cacheKey],a.memory.textures--}function A(C){let w=C.texture,Z=n.get(C),ie=n.get(w);if(ie.__webglTexture!==void 0&&(i.deleteTexture(ie.__webglTexture),a.memory.textures--),C.depthTexture&&C.depthTexture.dispose(),C.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(Z.__webglFramebuffer[se]))for(let re=0;re<Z.__webglFramebuffer[se].length;re++)i.deleteFramebuffer(Z.__webglFramebuffer[se][re]);else i.deleteFramebuffer(Z.__webglFramebuffer[se]);Z.__webglDepthbuffer&&i.deleteRenderbuffer(Z.__webglDepthbuffer[se])}else{if(Array.isArray(Z.__webglFramebuffer))for(let se=0;se<Z.__webglFramebuffer.length;se++)i.deleteFramebuffer(Z.__webglFramebuffer[se]);else i.deleteFramebuffer(Z.__webglFramebuffer);if(Z.__webglDepthbuffer&&i.deleteRenderbuffer(Z.__webglDepthbuffer),Z.__webglMultisampledFramebuffer&&i.deleteFramebuffer(Z.__webglMultisampledFramebuffer),Z.__webglColorRenderbuffer)for(let se=0;se<Z.__webglColorRenderbuffer.length;se++)Z.__webglColorRenderbuffer[se]&&i.deleteRenderbuffer(Z.__webglColorRenderbuffer[se]);Z.__webglDepthRenderbuffer&&i.deleteRenderbuffer(Z.__webglDepthRenderbuffer)}if(C.isWebGLMultipleRenderTargets)for(let se=0,re=w.length;se<re;se++){let xe=n.get(w[se]);xe.__webglTexture&&(i.deleteTexture(xe.__webglTexture),a.memory.textures--),n.remove(w[se])}n.remove(w),n.remove(C)}let N=0;function G(){N=0}function P(){let C=N;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),N+=1,C}function L(C){let w=[];return w.push(C.wrapS),w.push(C.wrapT),w.push(C.wrapR||0),w.push(C.magFilter),w.push(C.minFilter),w.push(C.anisotropy),w.push(C.internalFormat),w.push(C.format),w.push(C.type),w.push(C.generateMipmaps),w.push(C.premultiplyAlpha),w.push(C.flipY),w.push(C.unpackAlignment),w.push(C.colorSpace),w.join()}function U(C,w){let Z=n.get(C);if(C.isVideoTexture&&et(C),C.isRenderTargetTexture===!1&&C.version>0&&Z.__version!==C.version){let ie=C.image;if(ie===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ne(Z,C,w);return}}t.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+w)}function O(C,w){let Z=n.get(C);if(C.version>0&&Z.__version!==C.version){ne(Z,C,w);return}t.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+w)}function W(C,w){let Z=n.get(C);if(C.version>0&&Z.__version!==C.version){ne(Z,C,w);return}t.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+w)}function k(C,w){let Z=n.get(C);if(C.version>0&&Z.__version!==C.version){ge(Z,C,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+w)}let K={[dn]:i.REPEAT,[Mn]:i.CLAMP_TO_EDGE,[Lr]:i.MIRRORED_REPEAT},V={[Ut]:i.NEAREST,[Lo]:i.NEAREST_MIPMAP_NEAREST,[wr]:i.NEAREST_MIPMAP_LINEAR,[on]:i.LINEAR,[el]:i.LINEAR_MIPMAP_NEAREST,[Di]:i.LINEAR_MIPMAP_LINEAR},q={[Xd]:i.NEVER,[$d]:i.ALWAYS,[qd]:i.LESS,[ef]:i.LEQUAL,[Yd]:i.EQUAL,[Jd]:i.GEQUAL,[Zd]:i.GREATER,[Kd]:i.NOTEQUAL};function z(C,w,Z){if(Z?(i.texParameteri(C,i.TEXTURE_WRAP_S,K[w.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,K[w.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,K[w.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,V[w.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,V[w.minFilter])):(i.texParameteri(C,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(C,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(w.wrapS!==Mn||w.wrapT!==Mn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(C,i.TEXTURE_MAG_FILTER,p(w.magFilter)),i.texParameteri(C,i.TEXTURE_MIN_FILTER,p(w.minFilter)),w.minFilter!==Ut&&w.minFilter!==on&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),w.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,q[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let ie=e.get("EXT_texture_filter_anisotropic");if(w.magFilter===Ut||w.minFilter!==wr&&w.minFilter!==Di||w.type===li&&e.has("OES_texture_float_linear")===!1||o===!1&&w.type===Ir&&e.has("OES_texture_half_float_linear")===!1)return;(w.anisotropy>1||n.get(w).__currentAnisotropy)&&(i.texParameterf(C,ie.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy)}}function X(C,w){let Z=!1;C.__webglInit===void 0&&(C.__webglInit=!0,w.addEventListener("dispose",S));let ie=w.source,se=f.get(ie);se===void 0&&(se={},f.set(ie,se));let re=L(w);if(re!==C.__cacheKey){se[re]===void 0&&(se[re]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Z=!0),se[re].usedTimes++;let xe=se[C.__cacheKey];xe!==void 0&&(se[C.__cacheKey].usedTimes--,xe.usedTimes===0&&T(w)),C.__cacheKey=re,C.__webglTexture=se[re].texture}return Z}function ne(C,w,Z){let ie=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ie=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ie=i.TEXTURE_3D);let se=X(C,w),re=w.source;t.bindTexture(ie,C.__webglTexture,i.TEXTURE0+Z);let xe=n.get(re);if(re.version!==xe.__version||se===!0){t.activeTexture(i.TEXTURE0+Z);let ce=tt.getPrimaries(tt.workingColorSpace),de=w.colorSpace===An?null:tt.getPrimaries(w.colorSpace),Ee=w.colorSpace===An||ce===de?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);let Pe=d(w)&&g(w.image)===!1,oe=v(w.image,Pe,!1,s.maxTextureSize);oe=ve(w,oe);let it=g(oe)||o,Xe=r.convert(w.format,w.colorSpace),Fe=r.convert(w.type),Re=_(w.internalFormat,Xe,Fe,w.colorSpace,w.isVideoTexture);z(ie,w,it);let be,He=w.mipmaps,ot=o&&w.isVideoTexture!==!0&&Re!==Ju,vt=xe.__version===void 0||se===!0,Ke=y(w,oe,it);if(w.isDepthTexture)Re=i.DEPTH_COMPONENT,o?w.type===li?Re=i.DEPTH_COMPONENT32F:w.type===Ri?Re=i.DEPTH_COMPONENT24:w.type===es?Re=i.DEPTH24_STENCIL8:Re=i.DEPTH_COMPONENT16:w.type===li&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),w.format===ts&&Re===i.DEPTH_COMPONENT&&w.type!==tl&&w.type!==Ri&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),w.type=Ri,Fe=r.convert(w.type)),w.format===Ys&&Re===i.DEPTH_COMPONENT&&(Re=i.DEPTH_STENCIL,w.type!==es&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),w.type=es,Fe=r.convert(w.type))),vt&&(ot?t.texStorage2D(i.TEXTURE_2D,1,Re,oe.width,oe.height):t.texImage2D(i.TEXTURE_2D,0,Re,oe.width,oe.height,0,Xe,Fe,null));else if(w.isDataTexture)if(He.length>0&&it){ot&&vt&&t.texStorage2D(i.TEXTURE_2D,Ke,Re,He[0].width,He[0].height);for(let he=0,H=He.length;he<H;he++)be=He[he],ot?t.texSubImage2D(i.TEXTURE_2D,he,0,0,be.width,be.height,Xe,Fe,be.data):t.texImage2D(i.TEXTURE_2D,he,Re,be.width,be.height,0,Xe,Fe,be.data);w.generateMipmaps=!1}else ot?(vt&&t.texStorage2D(i.TEXTURE_2D,Ke,Re,oe.width,oe.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,oe.width,oe.height,Xe,Fe,oe.data)):t.texImage2D(i.TEXTURE_2D,0,Re,oe.width,oe.height,0,Xe,Fe,oe.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){ot&&vt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ke,Re,He[0].width,He[0].height,oe.depth);for(let he=0,H=He.length;he<H;he++)be=He[he],w.format!==wn?Xe!==null?ot?t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,0,be.width,be.height,oe.depth,Xe,be.data,0,0):t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,he,Re,be.width,be.height,oe.depth,0,be.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ot?t.texSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,0,be.width,be.height,oe.depth,Xe,Fe,be.data):t.texImage3D(i.TEXTURE_2D_ARRAY,he,Re,be.width,be.height,oe.depth,0,Xe,Fe,be.data)}else{ot&&vt&&t.texStorage2D(i.TEXTURE_2D,Ke,Re,He[0].width,He[0].height);for(let he=0,H=He.length;he<H;he++)be=He[he],w.format!==wn?Xe!==null?ot?t.compressedTexSubImage2D(i.TEXTURE_2D,he,0,0,be.width,be.height,Xe,be.data):t.compressedTexImage2D(i.TEXTURE_2D,he,Re,be.width,be.height,0,be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ot?t.texSubImage2D(i.TEXTURE_2D,he,0,0,be.width,be.height,Xe,Fe,be.data):t.texImage2D(i.TEXTURE_2D,he,Re,be.width,be.height,0,Xe,Fe,be.data)}else if(w.isDataArrayTexture)ot?(vt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ke,Re,oe.width,oe.height,oe.depth),t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,Xe,Fe,oe.data)):t.texImage3D(i.TEXTURE_2D_ARRAY,0,Re,oe.width,oe.height,oe.depth,0,Xe,Fe,oe.data);else if(w.isData3DTexture)ot?(vt&&t.texStorage3D(i.TEXTURE_3D,Ke,Re,oe.width,oe.height,oe.depth),t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,Xe,Fe,oe.data)):t.texImage3D(i.TEXTURE_3D,0,Re,oe.width,oe.height,oe.depth,0,Xe,Fe,oe.data);else if(w.isFramebufferTexture){if(vt)if(ot)t.texStorage2D(i.TEXTURE_2D,Ke,Re,oe.width,oe.height);else{let he=oe.width,H=oe.height;for(let pe=0;pe<Ke;pe++)t.texImage2D(i.TEXTURE_2D,pe,Re,he,H,0,Xe,Fe,null),he>>=1,H>>=1}}else if(He.length>0&&it){ot&&vt&&t.texStorage2D(i.TEXTURE_2D,Ke,Re,He[0].width,He[0].height);for(let he=0,H=He.length;he<H;he++)be=He[he],ot?t.texSubImage2D(i.TEXTURE_2D,he,0,0,Xe,Fe,be):t.texImage2D(i.TEXTURE_2D,he,Re,Xe,Fe,be);w.generateMipmaps=!1}else ot?(vt&&t.texStorage2D(i.TEXTURE_2D,Ke,Re,oe.width,oe.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,Xe,Fe,oe)):t.texImage2D(i.TEXTURE_2D,0,Re,Xe,Fe,oe);E(w,it)&&M(ie),xe.__version=re.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function ge(C,w,Z){if(w.image.length!==6)return;let ie=X(C,w),se=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+Z);let re=n.get(se);if(se.version!==re.__version||ie===!0){t.activeTexture(i.TEXTURE0+Z);let xe=tt.getPrimaries(tt.workingColorSpace),ce=w.colorSpace===An?null:tt.getPrimaries(w.colorSpace),de=w.colorSpace===An||xe===ce?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,de);let Ee=w.isCompressedTexture||w.image[0].isCompressedTexture,Pe=w.image[0]&&w.image[0].isDataTexture,oe=[];for(let he=0;he<6;he++)!Ee&&!Pe?oe[he]=v(w.image[he],!1,!0,s.maxCubemapSize):oe[he]=Pe?w.image[he].image:w.image[he],oe[he]=ve(w,oe[he]);let it=oe[0],Xe=g(it)||o,Fe=r.convert(w.format,w.colorSpace),Re=r.convert(w.type),be=_(w.internalFormat,Fe,Re,w.colorSpace),He=o&&w.isVideoTexture!==!0,ot=re.__version===void 0||ie===!0,vt=y(w,it,Xe);z(i.TEXTURE_CUBE_MAP,w,Xe);let Ke;if(Ee){He&&ot&&t.texStorage2D(i.TEXTURE_CUBE_MAP,vt,be,it.width,it.height);for(let he=0;he<6;he++){Ke=oe[he].mipmaps;for(let H=0;H<Ke.length;H++){let pe=Ke[H];w.format!==wn?Fe!==null?He?t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,H,0,0,pe.width,pe.height,Fe,pe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,H,be,pe.width,pe.height,0,pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):He?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,H,0,0,pe.width,pe.height,Fe,Re,pe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,H,be,pe.width,pe.height,0,Fe,Re,pe.data)}}}else{Ke=w.mipmaps,He&&ot&&(Ke.length>0&&vt++,t.texStorage2D(i.TEXTURE_CUBE_MAP,vt,be,oe[0].width,oe[0].height));for(let he=0;he<6;he++)if(Pe){He?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,oe[he].width,oe[he].height,Fe,Re,oe[he].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,be,oe[he].width,oe[he].height,0,Fe,Re,oe[he].data);for(let H=0;H<Ke.length;H++){let me=Ke[H].image[he].image;He?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,H+1,0,0,me.width,me.height,Fe,Re,me.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,H+1,be,me.width,me.height,0,Fe,Re,me.data)}}else{He?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,Fe,Re,oe[he]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,be,Fe,Re,oe[he]);for(let H=0;H<Ke.length;H++){let pe=Ke[H];He?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,H+1,0,0,Fe,Re,pe.image[he]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,H+1,be,Fe,Re,pe.image[he])}}}E(w,Xe)&&M(i.TEXTURE_CUBE_MAP),re.__version=se.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function fe(C,w,Z,ie,se,re){let xe=r.convert(Z.format,Z.colorSpace),ce=r.convert(Z.type),de=_(Z.internalFormat,xe,ce,Z.colorSpace);if(!n.get(w).__hasExternalTextures){let Pe=Math.max(1,w.width>>re),oe=Math.max(1,w.height>>re);se===i.TEXTURE_3D||se===i.TEXTURE_2D_ARRAY?t.texImage3D(se,re,de,Pe,oe,w.depth,0,xe,ce,null):t.texImage2D(se,re,de,Pe,oe,0,xe,ce,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),le(w)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ie,se,n.get(Z).__webglTexture,0,Se(w)):(se===i.TEXTURE_2D||se>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ie,se,n.get(Z).__webglTexture,re),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ee(C,w,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,C),w.depthBuffer&&!w.stencilBuffer){let ie=o===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(Z||le(w)){let se=w.depthTexture;se&&se.isDepthTexture&&(se.type===li?ie=i.DEPTH_COMPONENT32F:se.type===Ri&&(ie=i.DEPTH_COMPONENT24));let re=Se(w);le(w)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,re,ie,w.width,w.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,re,ie,w.width,w.height)}else i.renderbufferStorage(i.RENDERBUFFER,ie,w.width,w.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,C)}else if(w.depthBuffer&&w.stencilBuffer){let ie=Se(w);Z&&le(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ie,i.DEPTH24_STENCIL8,w.width,w.height):le(w)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ie,i.DEPTH24_STENCIL8,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,C)}else{let ie=w.isWebGLMultipleRenderTargets===!0?w.texture:[w.texture];for(let se=0;se<ie.length;se++){let re=ie[se],xe=r.convert(re.format,re.colorSpace),ce=r.convert(re.type),de=_(re.internalFormat,xe,ce,re.colorSpace),Ee=Se(w);Z&&le(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ee,de,w.width,w.height):le(w)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ee,de,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,de,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function te(C,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(w.depthTexture).__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),U(w.depthTexture,0);let ie=n.get(w.depthTexture).__webglTexture,se=Se(w);if(w.depthTexture.format===ts)le(w)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ie,0,se):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ie,0);else if(w.depthTexture.format===Ys)le(w)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ie,0,se):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ie,0);else throw new Error("Unknown depthTexture format")}function j(C){let w=n.get(C),Z=C.isWebGLCubeRenderTarget===!0;if(C.depthTexture&&!w.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");te(w.__webglFramebuffer,C)}else if(Z){w.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[ie]),w.__webglDepthbuffer[ie]=i.createRenderbuffer(),ee(w.__webglDepthbuffer[ie],C,!1)}else t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer=i.createRenderbuffer(),ee(w.__webglDepthbuffer,C,!1);t.bindFramebuffer(i.FRAMEBUFFER,null)}function ae(C,w,Z){let ie=n.get(C);w!==void 0&&fe(ie.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&j(C)}function B(C){let w=C.texture,Z=n.get(C),ie=n.get(w);C.addEventListener("dispose",D),C.isWebGLMultipleRenderTargets!==!0&&(ie.__webglTexture===void 0&&(ie.__webglTexture=i.createTexture()),ie.__version=w.version,a.memory.textures++);let se=C.isWebGLCubeRenderTarget===!0,re=C.isWebGLMultipleRenderTargets===!0,xe=g(C)||o;if(se){Z.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(o&&w.mipmaps&&w.mipmaps.length>0){Z.__webglFramebuffer[ce]=[];for(let de=0;de<w.mipmaps.length;de++)Z.__webglFramebuffer[ce][de]=i.createFramebuffer()}else Z.__webglFramebuffer[ce]=i.createFramebuffer()}else{if(o&&w.mipmaps&&w.mipmaps.length>0){Z.__webglFramebuffer=[];for(let ce=0;ce<w.mipmaps.length;ce++)Z.__webglFramebuffer[ce]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(re)if(s.drawBuffers){let ce=C.texture;for(let de=0,Ee=ce.length;de<Ee;de++){let Pe=n.get(ce[de]);Pe.__webglTexture===void 0&&(Pe.__webglTexture=i.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&C.samples>0&&le(C)===!1){let ce=re?w:[w];Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let de=0;de<ce.length;de++){let Ee=ce[de];Z.__webglColorRenderbuffer[de]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[de]);let Pe=r.convert(Ee.format,Ee.colorSpace),oe=r.convert(Ee.type),it=_(Ee.internalFormat,Pe,oe,Ee.colorSpace,C.isXRRenderTarget===!0),Xe=Se(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Xe,it,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,Z.__webglColorRenderbuffer[de])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),ee(Z.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(se){t.bindTexture(i.TEXTURE_CUBE_MAP,ie.__webglTexture),z(i.TEXTURE_CUBE_MAP,w,xe);for(let ce=0;ce<6;ce++)if(o&&w.mipmaps&&w.mipmaps.length>0)for(let de=0;de<w.mipmaps.length;de++)fe(Z.__webglFramebuffer[ce][de],C,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,de);else fe(Z.__webglFramebuffer[ce],C,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);E(w,xe)&&M(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(re){let ce=C.texture;for(let de=0,Ee=ce.length;de<Ee;de++){let Pe=ce[de],oe=n.get(Pe);t.bindTexture(i.TEXTURE_2D,oe.__webglTexture),z(i.TEXTURE_2D,Pe,xe),fe(Z.__webglFramebuffer,C,Pe,i.COLOR_ATTACHMENT0+de,i.TEXTURE_2D,0),E(Pe,xe)&&M(i.TEXTURE_2D)}t.unbindTexture()}else{let ce=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(o?ce=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(ce,ie.__webglTexture),z(ce,w,xe),o&&w.mipmaps&&w.mipmaps.length>0)for(let de=0;de<w.mipmaps.length;de++)fe(Z.__webglFramebuffer[de],C,w,i.COLOR_ATTACHMENT0,ce,de);else fe(Z.__webglFramebuffer,C,w,i.COLOR_ATTACHMENT0,ce,0);E(w,xe)&&M(ce),t.unbindTexture()}C.depthBuffer&&j(C)}function ke(C){let w=g(C)||o,Z=C.isWebGLMultipleRenderTargets===!0?C.texture:[C.texture];for(let ie=0,se=Z.length;ie<se;ie++){let re=Z[ie];if(E(re,w)){let xe=C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,ce=n.get(re).__webglTexture;t.bindTexture(xe,ce),M(xe),t.unbindTexture()}}}function ye(C){if(o&&C.samples>0&&le(C)===!1){let w=C.isWebGLMultipleRenderTargets?C.texture:[C.texture],Z=C.width,ie=C.height,se=i.COLOR_BUFFER_BIT,re=[],xe=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=n.get(C),de=C.isWebGLMultipleRenderTargets===!0;if(de)for(let Ee=0;Ee<w.length;Ee++)t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ce.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ce.__webglFramebuffer);for(let Ee=0;Ee<w.length;Ee++){re.push(i.COLOR_ATTACHMENT0+Ee),C.depthBuffer&&re.push(xe);let Pe=ce.__ignoreDepthValues!==void 0?ce.__ignoreDepthValues:!1;if(Pe===!1&&(C.depthBuffer&&(se|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&(se|=i.STENCIL_BUFFER_BIT)),de&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ce.__webglColorRenderbuffer[Ee]),Pe===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[xe]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[xe])),de){let oe=n.get(w[Ee]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,oe,0)}i.blitFramebuffer(0,0,Z,ie,0,0,Z,ie,se,i.NEAREST),l&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,re)}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),de)for(let Ee=0;Ee<w.length;Ee++){t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.RENDERBUFFER,ce.__webglColorRenderbuffer[Ee]);let Pe=n.get(w[Ee]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.TEXTURE_2D,Pe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ce.__webglMultisampledFramebuffer)}}function Se(C){return Math.min(s.maxSamples,C.samples)}function le(C){let w=n.get(C);return o&&C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function et(C){let w=a.render.frame;h.get(C)!==w&&(h.set(C,w),C.update())}function ve(C,w){let Z=C.colorSpace,ie=C.format,se=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||C.format===bc||Z!==Nt&&Z!==An&&(tt.getTransfer(Z)===pt?o===!1?e.has("EXT_sRGB")===!0&&ie===wn?(C.format=bc,C.minFilter=on,C.generateMipmaps=!1):w=Bo.sRGBToLinear(w):(ie!==wn||se!==Ii)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),w}this.allocateTextureUnit=P,this.resetTextureUnits=G,this.setTexture2D=U,this.setTexture2DArray=O,this.setTexture3D=W,this.setTextureCube=k,this.rebindTextures=ae,this.setupRenderTarget=B,this.updateRenderTargetMipmap=ke,this.updateMultisampleRenderTarget=ye,this.setupDepthRenderbuffer=j,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=le}function e_(i,e,t){let n=t.isWebGL2;function s(r,a=An){let o,c=tt.getTransfer(a);if(r===Ii)return i.UNSIGNED_BYTE;if(r===Xu)return i.UNSIGNED_SHORT_4_4_4_4;if(r===qu)return i.UNSIGNED_SHORT_5_5_5_1;if(r===Pd)return i.BYTE;if(r===Ld)return i.SHORT;if(r===tl)return i.UNSIGNED_SHORT;if(r===Wu)return i.INT;if(r===Ri)return i.UNSIGNED_INT;if(r===li)return i.FLOAT;if(r===Ir)return n?i.HALF_FLOAT:(o=e.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===Id)return i.ALPHA;if(r===wn)return i.RGBA;if(r===Dd)return i.LUMINANCE;if(r===Ud)return i.LUMINANCE_ALPHA;if(r===ts)return i.DEPTH_COMPONENT;if(r===Ys)return i.DEPTH_STENCIL;if(r===bc)return o=e.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===Nd)return i.RED;if(r===Yu)return i.RED_INTEGER;if(r===Fd)return i.RG;if(r===Zu)return i.RG_INTEGER;if(r===Ku)return i.RGBA_INTEGER;if(r===Oa||r===Ba||r===Ha||r===za)if(c===pt)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===Oa)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Ba)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Ha)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===za)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===Oa)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Ba)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Ha)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===za)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===lh||r===hh||r===uh||r===fh)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===lh)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===hh)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===uh)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===fh)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Ju)return o=e.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===dh||r===ph)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(r===dh)return c===pt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===ph)return c===pt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===mh||r===gh||r===xh||r===_h||r===yh||r===vh||r===Mh||r===bh||r===Sh||r===Eh||r===Th||r===wh||r===Ah||r===Rh)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(r===mh)return c===pt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===gh)return c===pt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===xh)return c===pt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===_h)return c===pt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===yh)return c===pt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===vh)return c===pt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Mh)return c===pt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===bh)return c===pt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Sh)return c===pt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Eh)return c===pt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Th)return c===pt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===wh)return c===pt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Ah)return c===pt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Rh)return c===pt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===ka||r===Ch||r===Ph)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(r===ka)return c===pt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Ch)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Ph)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Od||r===Lh||r===Ih||r===Dh)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(r===ka)return o.COMPRESSED_RED_RGTC1_EXT;if(r===Lh)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Ih)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Dh)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===es?n?i.UNSIGNED_INT_24_8:(o=e.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}var Fc=class extends Pt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},an=class extends mt{constructor(){super(),this.isGroup=!0,this.type="Group"}},t_={type:"move"},Pr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new an,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new an,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new an,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let v of e.hand.values()){let g=t.getJointPose(v,n),d=this._getHandJoint(l,v);g!==null&&(d.matrix.fromArray(g.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=g.radius),d.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),m=.02,x=.005;l.inputState.pinching&&f>m+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=m-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(t_)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new an;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Oc=class extends ui{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,f=null,m=null,x=null,v=t.getContextAttributes(),g=null,d=null,E=[],M=[],_=new Ue,y=null,p=new Pt;p.layers.enable(1),p.viewport=new at;let S=new Pt;S.layers.enable(2),S.viewport=new at;let D=[p,S],b=new Fc;b.layers.enable(1),b.layers.enable(2);let T=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let X=E[z];return X===void 0&&(X=new Pr,E[z]=X),X.getTargetRaySpace()},this.getControllerGrip=function(z){let X=E[z];return X===void 0&&(X=new Pr,E[z]=X),X.getGripSpace()},this.getHand=function(z){let X=E[z];return X===void 0&&(X=new Pr,E[z]=X),X.getHandSpace()};function N(z){let X=M.indexOf(z.inputSource);if(X===-1)return;let ne=E[X];ne!==void 0&&(ne.update(z.inputSource,z.frame,l||a),ne.dispatchEvent({type:z.type,data:z.inputSource}))}function G(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",P);for(let z=0;z<E.length;z++){let X=M[z];X!==null&&(M[z]=null,E[z].disconnect(X))}T=null,A=null,e.setRenderTarget(g),m=null,f=null,u=null,s=null,d=null,q.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(_.width,_.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){o=z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(z){l=z},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return u},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(g=e.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",G),s.addEventListener("inputsourceschange",P),v.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(_),s.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let X={antialias:s.renderState.layers===void 0?v.antialias:!0,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,X),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),d=new fi(m.framebufferWidth,m.framebufferHeight,{format:wn,type:Ii,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil})}else{let X=null,ne=null,ge=null;v.depth&&(ge=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,X=v.stencil?Ys:ts,ne=v.stencil?es:Ri);let fe={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:r};u=new XRWebGLBinding(s,t),f=u.createProjectionLayer(fe),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),d=new fi(f.textureWidth,f.textureHeight,{format:wn,type:Ii,depthTexture:new Yo(f.textureWidth,f.textureHeight,ne,void 0,void 0,void 0,void 0,void 0,void 0,X),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0});let ee=e.properties.get(d);ee.__ignoreDepthValues=f.ignoreDepthValues}d.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),q.setContext(s),q.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function P(z){for(let X=0;X<z.removed.length;X++){let ne=z.removed[X],ge=M.indexOf(ne);ge>=0&&(M[ge]=null,E[ge].disconnect(ne))}for(let X=0;X<z.added.length;X++){let ne=z.added[X],ge=M.indexOf(ne);if(ge===-1){for(let ee=0;ee<E.length;ee++)if(ee>=M.length){M.push(ne),ge=ee;break}else if(M[ee]===null){M[ee]=ne,ge=ee;break}if(ge===-1)break}let fe=E[ge];fe&&fe.connect(ne)}}let L=new I,U=new I;function O(z,X,ne){L.setFromMatrixPosition(X.matrixWorld),U.setFromMatrixPosition(ne.matrixWorld);let ge=L.distanceTo(U),fe=X.projectionMatrix.elements,ee=ne.projectionMatrix.elements,te=fe[14]/(fe[10]-1),j=fe[14]/(fe[10]+1),ae=(fe[9]+1)/fe[5],B=(fe[9]-1)/fe[5],ke=(fe[8]-1)/fe[0],ye=(ee[8]+1)/ee[0],Se=te*ke,le=te*ye,et=ge/(-ke+ye),ve=et*-ke;X.matrixWorld.decompose(z.position,z.quaternion,z.scale),z.translateX(ve),z.translateZ(et),z.matrixWorld.compose(z.position,z.quaternion,z.scale),z.matrixWorldInverse.copy(z.matrixWorld).invert();let C=te+et,w=j+et,Z=Se-ve,ie=le+(ge-ve),se=ae*j/w*C,re=B*j/w*C;z.projectionMatrix.makePerspective(Z,ie,se,re,C,w),z.projectionMatrixInverse.copy(z.projectionMatrix).invert()}function W(z,X){X===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(X.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;b.near=S.near=p.near=z.near,b.far=S.far=p.far=z.far,(T!==b.near||A!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),T=b.near,A=b.far);let X=z.parent,ne=b.cameras;W(b,X);for(let ge=0;ge<ne.length;ge++)W(ne[ge],X);ne.length===2?O(b,p,S):b.projectionMatrix.copy(p.projectionMatrix),k(z,b,X)};function k(z,X,ne){ne===null?z.matrix.copy(X.matrixWorld):(z.matrix.copy(ne.matrixWorld),z.matrix.invert(),z.matrix.multiply(X.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(X.projectionMatrix),z.projectionMatrixInverse.copy(X.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=Ks*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(f===null&&m===null))return c},this.setFoveation=function(z){c=z,f!==null&&(f.fixedFoveation=z),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=z)};let K=null;function V(z,X){if(h=X.getViewerPose(l||a),x=X,h!==null){let ne=h.views;m!==null&&(e.setRenderTargetFramebuffer(d,m.framebuffer),e.setRenderTarget(d));let ge=!1;ne.length!==b.cameras.length&&(b.cameras.length=0,ge=!0);for(let fe=0;fe<ne.length;fe++){let ee=ne[fe],te=null;if(m!==null)te=m.getViewport(ee);else{let ae=u.getViewSubImage(f,ee);te=ae.viewport,fe===0&&(e.setRenderTargetTextures(d,ae.colorTexture,f.ignoreDepthValues?void 0:ae.depthStencilTexture),e.setRenderTarget(d))}let j=D[fe];j===void 0&&(j=new Pt,j.layers.enable(fe),j.viewport=new at,D[fe]=j),j.matrix.fromArray(ee.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(ee.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(te.x,te.y,te.width,te.height),fe===0&&(b.matrix.copy(j.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),ge===!0&&b.cameras.push(j)}}for(let ne=0;ne<E.length;ne++){let ge=M[ne],fe=E[ne];ge!==null&&fe!==void 0&&fe.update(ge,X,l||a)}K&&K(z,X),X.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:X}),x=null}let q=new of;q.setAnimationLoop(V),this.setAnimationLoop=function(z){K=z},this.dispose=function(){}}};function n_(i,e){function t(g,d){g.matrixAutoUpdate===!0&&g.updateMatrix(),d.value.copy(g.matrix)}function n(g,d){d.color.getRGB(g.fogColor.value,rf(i)),d.isFog?(g.fogNear.value=d.near,g.fogFar.value=d.far):d.isFogExp2&&(g.fogDensity.value=d.density)}function s(g,d,E,M,_){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(g,d):d.isMeshToonMaterial?(r(g,d),u(g,d)):d.isMeshPhongMaterial?(r(g,d),h(g,d)):d.isMeshStandardMaterial?(r(g,d),f(g,d),d.isMeshPhysicalMaterial&&m(g,d,_)):d.isMeshMatcapMaterial?(r(g,d),x(g,d)):d.isMeshDepthMaterial?r(g,d):d.isMeshDistanceMaterial?(r(g,d),v(g,d)):d.isMeshNormalMaterial?r(g,d):d.isLineBasicMaterial?(a(g,d),d.isLineDashedMaterial&&o(g,d)):d.isPointsMaterial?c(g,d,E,M):d.isSpriteMaterial?l(g,d):d.isShadowMaterial?(g.color.value.copy(d.color),g.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(g,d){g.opacity.value=d.opacity,d.color&&g.diffuse.value.copy(d.color),d.emissive&&g.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(g.map.value=d.map,t(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,t(d.alphaMap,g.alphaMapTransform)),d.bumpMap&&(g.bumpMap.value=d.bumpMap,t(d.bumpMap,g.bumpMapTransform),g.bumpScale.value=d.bumpScale,d.side===$t&&(g.bumpScale.value*=-1)),d.normalMap&&(g.normalMap.value=d.normalMap,t(d.normalMap,g.normalMapTransform),g.normalScale.value.copy(d.normalScale),d.side===$t&&g.normalScale.value.negate()),d.displacementMap&&(g.displacementMap.value=d.displacementMap,t(d.displacementMap,g.displacementMapTransform),g.displacementScale.value=d.displacementScale,g.displacementBias.value=d.displacementBias),d.emissiveMap&&(g.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,g.emissiveMapTransform)),d.specularMap&&(g.specularMap.value=d.specularMap,t(d.specularMap,g.specularMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest);let E=e.get(d).envMap;if(E&&(g.envMap.value=E,g.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=d.reflectivity,g.ior.value=d.ior,g.refractionRatio.value=d.refractionRatio),d.lightMap){g.lightMap.value=d.lightMap;let M=i._useLegacyLights===!0?Math.PI:1;g.lightMapIntensity.value=d.lightMapIntensity*M,t(d.lightMap,g.lightMapTransform)}d.aoMap&&(g.aoMap.value=d.aoMap,g.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,g.aoMapTransform))}function a(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,d.map&&(g.map.value=d.map,t(d.map,g.mapTransform))}function o(g,d){g.dashSize.value=d.dashSize,g.totalSize.value=d.dashSize+d.gapSize,g.scale.value=d.scale}function c(g,d,E,M){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.size.value=d.size*E,g.scale.value=M*.5,d.map&&(g.map.value=d.map,t(d.map,g.uvTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,t(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function l(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.rotation.value=d.rotation,d.map&&(g.map.value=d.map,t(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,t(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function h(g,d){g.specular.value.copy(d.specular),g.shininess.value=Math.max(d.shininess,1e-4)}function u(g,d){d.gradientMap&&(g.gradientMap.value=d.gradientMap)}function f(g,d){g.metalness.value=d.metalness,d.metalnessMap&&(g.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,g.metalnessMapTransform)),g.roughness.value=d.roughness,d.roughnessMap&&(g.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,g.roughnessMapTransform)),e.get(d).envMap&&(g.envMapIntensity.value=d.envMapIntensity)}function m(g,d,E){g.ior.value=d.ior,d.sheen>0&&(g.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),g.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(g.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,g.sheenColorMapTransform)),d.sheenRoughnessMap&&(g.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,g.sheenRoughnessMapTransform))),d.clearcoat>0&&(g.clearcoat.value=d.clearcoat,g.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(g.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,g.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(g.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===$t&&g.clearcoatNormalScale.value.negate())),d.iridescence>0&&(g.iridescence.value=d.iridescence,g.iridescenceIOR.value=d.iridescenceIOR,g.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(g.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,g.iridescenceMapTransform)),d.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),d.transmission>0&&(g.transmission.value=d.transmission,g.transmissionSamplerMap.value=E.texture,g.transmissionSamplerSize.value.set(E.width,E.height),d.transmissionMap&&(g.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,g.transmissionMapTransform)),g.thickness.value=d.thickness,d.thicknessMap&&(g.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=d.attenuationDistance,g.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(g.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(g.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=d.specularIntensity,g.specularColor.value.copy(d.specularColor),d.specularColorMap&&(g.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,g.specularColorMapTransform)),d.specularIntensityMap&&(g.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,d){d.matcap&&(g.matcap.value=d.matcap)}function v(g,d){let E=e.get(d).light;g.referencePosition.value.setFromMatrixPosition(E.matrixWorld),g.nearDistance.value=E.shadow.camera.near,g.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function i_(i,e,t,n){let s={},r={},a=[],o=t.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(E,M){let _=M.program;n.uniformBlockBinding(E,_)}function l(E,M){let _=s[E.id];_===void 0&&(x(E),_=h(E),s[E.id]=_,E.addEventListener("dispose",g));let y=M.program;n.updateUBOMapping(E,y);let p=e.render.frame;r[E.id]!==p&&(f(E),r[E.id]=p)}function h(E){let M=u();E.__bindingPointIndex=M;let _=i.createBuffer(),y=E.__size,p=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,y,p),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,_),_}function u(){for(let E=0;E<o;E++)if(a.indexOf(E)===-1)return a.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(E){let M=s[E.id],_=E.uniforms,y=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let p=0,S=_.length;p<S;p++){let D=Array.isArray(_[p])?_[p]:[_[p]];for(let b=0,T=D.length;b<T;b++){let A=D[b];if(m(A,p,b,y)===!0){let N=A.__offset,G=Array.isArray(A.value)?A.value:[A.value],P=0;for(let L=0;L<G.length;L++){let U=G[L],O=v(U);typeof U=="number"||typeof U=="boolean"?(A.__data[0]=U,i.bufferSubData(i.UNIFORM_BUFFER,N+P,A.__data)):U.isMatrix3?(A.__data[0]=U.elements[0],A.__data[1]=U.elements[1],A.__data[2]=U.elements[2],A.__data[3]=0,A.__data[4]=U.elements[3],A.__data[5]=U.elements[4],A.__data[6]=U.elements[5],A.__data[7]=0,A.__data[8]=U.elements[6],A.__data[9]=U.elements[7],A.__data[10]=U.elements[8],A.__data[11]=0):(U.toArray(A.__data,P),P+=O.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,A.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(E,M,_,y){let p=E.value,S=M+"_"+_;if(y[S]===void 0)return typeof p=="number"||typeof p=="boolean"?y[S]=p:y[S]=p.clone(),!0;{let D=y[S];if(typeof p=="number"||typeof p=="boolean"){if(D!==p)return y[S]=p,!0}else if(D.equals(p)===!1)return D.copy(p),!0}return!1}function x(E){let M=E.uniforms,_=0,y=16;for(let S=0,D=M.length;S<D;S++){let b=Array.isArray(M[S])?M[S]:[M[S]];for(let T=0,A=b.length;T<A;T++){let N=b[T],G=Array.isArray(N.value)?N.value:[N.value];for(let P=0,L=G.length;P<L;P++){let U=G[P],O=v(U),W=_%y;W!==0&&y-W<O.boundary&&(_+=y-W),N.__data=new Float32Array(O.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=_,_+=O.storage}}}let p=_%y;return p>0&&(_+=y-p),E.__size=_,E.__cache={},this}function v(E){let M={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(M.boundary=4,M.storage=4):E.isVector2?(M.boundary=8,M.storage=8):E.isVector3||E.isColor?(M.boundary=16,M.storage=12):E.isVector4?(M.boundary=16,M.storage=16):E.isMatrix3?(M.boundary=48,M.storage=48):E.isMatrix4?(M.boundary=64,M.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),M}function g(E){let M=E.target;M.removeEventListener("dispose",g);let _=a.indexOf(M.__bindingPointIndex);a.splice(_,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function d(){for(let E in s)i.deleteBuffer(s[E]);a=[],s={},r={}}return{bind:c,update:l,dispose:d}}var Nr=class{constructor(e={}){let{canvas:t=fp(),context:n=null,depth:s=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=e;this.isWebGLRenderer=!0;let f;n!==null?f=n.getContextAttributes().alpha:f=a;let m=new Uint32Array(4),x=new Int32Array(4),v=null,g=null,d=[],E=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ye,this._useLegacyLights=!1,this.toneMapping=Li,this.toneMappingExposure=1;let M=this,_=!1,y=0,p=0,S=null,D=-1,b=null,T=new at,A=new at,N=null,G=new Te(0),P=0,L=t.width,U=t.height,O=1,W=null,k=null,K=new at(0,0,L,U),V=new at(0,0,L,U),q=!1,z=new Ur,X=!1,ne=!1,ge=null,fe=new Ne,ee=new Ue,te=new I,j={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function ae(){return S===null?O:1}let B=n;function ke(R,Y){for(let $=0;$<R.length;$++){let Q=R[$],J=t.getContext(Q,Y);if(J!==null)return J}return null}try{let R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r160"),t.addEventListener("webglcontextlost",he,!1),t.addEventListener("webglcontextrestored",H,!1),t.addEventListener("webglcontextcreationerror",pe,!1),B===null){let Y=["webgl2","webgl","experimental-webgl"];if(M.isWebGL1Renderer===!0&&Y.shift(),B=ke(Y,R),B===null)throw ke(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&B instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),B.getShaderPrecisionFormat===void 0&&(B.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let ye,Se,le,et,ve,C,w,Z,ie,se,re,xe,ce,de,Ee,Pe,oe,it,Xe,Fe,Re,be,He,ot;function vt(){ye=new b0(B),Se=new g0(B,ye,e),ye.init(Se),be=new e_(B,ye,Se),le=new jx(B,ye,Se),et=new T0(B),ve=new zx,C=new Qx(B,ye,le,ve,Se,be,et),w=new _0(M),Z=new M0(M),ie=new Dp(B,Se),He=new p0(B,ye,ie,Se),se=new S0(B,ie,et,He),re=new C0(B,se,ie,et),Xe=new R0(B,Se,C),Pe=new x0(ve),xe=new Hx(M,w,Z,ye,Se,He,Pe),ce=new n_(M,ve),de=new Vx,Ee=new Zx(ye,Se),it=new d0(M,w,Z,le,re,f,c),oe=new $x(M,re,Se),ot=new i_(B,et,Se,le),Fe=new m0(B,ye,et,Se),Re=new E0(B,ye,et,Se),et.programs=xe.programs,M.capabilities=Se,M.extensions=ye,M.properties=ve,M.renderLists=de,M.shadowMap=oe,M.state=le,M.info=et}vt();let Ke=new Oc(M,B);this.xr=Ke,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let R=ye.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=ye.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(R){R!==void 0&&(O=R,this.setSize(L,U,!1))},this.getSize=function(R){return R.set(L,U)},this.setSize=function(R,Y,$=!0){if(Ke.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}L=R,U=Y,t.width=Math.floor(R*O),t.height=Math.floor(Y*O),$===!0&&(t.style.width=R+"px",t.style.height=Y+"px"),this.setViewport(0,0,R,Y)},this.getDrawingBufferSize=function(R){return R.set(L*O,U*O).floor()},this.setDrawingBufferSize=function(R,Y,$){L=R,U=Y,O=$,t.width=Math.floor(R*$),t.height=Math.floor(Y*$),this.setViewport(0,0,R,Y)},this.getCurrentViewport=function(R){return R.copy(T)},this.getViewport=function(R){return R.copy(K)},this.setViewport=function(R,Y,$,Q){R.isVector4?K.set(R.x,R.y,R.z,R.w):K.set(R,Y,$,Q),le.viewport(T.copy(K).multiplyScalar(O).floor())},this.getScissor=function(R){return R.copy(V)},this.setScissor=function(R,Y,$,Q){R.isVector4?V.set(R.x,R.y,R.z,R.w):V.set(R,Y,$,Q),le.scissor(A.copy(V).multiplyScalar(O).floor())},this.getScissorTest=function(){return q},this.setScissorTest=function(R){le.setScissorTest(q=R)},this.setOpaqueSort=function(R){W=R},this.setTransparentSort=function(R){k=R},this.getClearColor=function(R){return R.copy(it.getClearColor())},this.setClearColor=function(){it.setClearColor.apply(it,arguments)},this.getClearAlpha=function(){return it.getClearAlpha()},this.setClearAlpha=function(){it.setClearAlpha.apply(it,arguments)},this.clear=function(R=!0,Y=!0,$=!0){let Q=0;if(R){let J=!1;if(S!==null){let Me=S.texture.format;J=Me===Ku||Me===Zu||Me===Yu}if(J){let Me=S.texture.type,we=Me===Ii||Me===Ri||Me===tl||Me===es||Me===Xu||Me===qu,De=it.getClearColor(),Be=it.getClearAlpha(),qe=De.r,Ve=De.g,Ge=De.b;we?(m[0]=qe,m[1]=Ve,m[2]=Ge,m[3]=Be,B.clearBufferuiv(B.COLOR,0,m)):(x[0]=qe,x[1]=Ve,x[2]=Ge,x[3]=Be,B.clearBufferiv(B.COLOR,0,x))}else Q|=B.COLOR_BUFFER_BIT}Y&&(Q|=B.DEPTH_BUFFER_BIT),$&&(Q|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",he,!1),t.removeEventListener("webglcontextrestored",H,!1),t.removeEventListener("webglcontextcreationerror",pe,!1),de.dispose(),Ee.dispose(),ve.dispose(),w.dispose(),Z.dispose(),re.dispose(),He.dispose(),ot.dispose(),xe.dispose(),Ke.dispose(),Ke.removeEventListener("sessionstart",tn),Ke.removeEventListener("sessionend",dt),ge&&(ge.dispose(),ge=null),nn.stop()};function he(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),_=!0}function H(){console.log("THREE.WebGLRenderer: Context Restored."),_=!1;let R=et.autoReset,Y=oe.enabled,$=oe.autoUpdate,Q=oe.needsUpdate,J=oe.type;vt(),et.autoReset=R,oe.enabled=Y,oe.autoUpdate=$,oe.needsUpdate=Q,oe.type=J}function pe(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function me(R){let Y=R.target;Y.removeEventListener("dispose",me),Oe(Y)}function Oe(R){Ie(R),ve.remove(R)}function Ie(R){let Y=ve.get(R).programs;Y!==void 0&&(Y.forEach(function($){xe.releaseProgram($)}),R.isShaderMaterial&&xe.releaseShaderCache(R))}this.renderBufferDirect=function(R,Y,$,Q,J,Me){Y===null&&(Y=j);let we=J.isMesh&&J.matrixWorld.determinant()<0,De=Yf(R,Y,$,Q,J);le.setMaterial(Q,we);let Be=$.index,qe=1;if(Q.wireframe===!0){if(Be=se.getWireframeAttribute($),Be===void 0)return;qe=2}let Ve=$.drawRange,Ge=$.attributes.position,wt=Ve.start*qe,_n=(Ve.start+Ve.count)*qe;Me!==null&&(wt=Math.max(wt,Me.start*qe),_n=Math.min(_n,(Me.start+Me.count)*qe)),Be!==null?(wt=Math.max(wt,0),_n=Math.min(_n,Be.count)):Ge!=null&&(wt=Math.max(wt,0),_n=Math.min(_n,Ge.count));let Gt=_n-wt;if(Gt<0||Gt===1/0)return;He.setup(J,Q,De,$,Be);let ei,xt=Fe;if(Be!==null&&(ei=ie.get(Be),xt=Re,xt.setIndex(ei)),J.isMesh)Q.wireframe===!0?(le.setLineWidth(Q.wireframeLinewidth*ae()),xt.setMode(B.LINES)):xt.setMode(B.TRIANGLES);else if(J.isLine){let Je=Q.linewidth;Je===void 0&&(Je=1),le.setLineWidth(Je*ae()),J.isLineSegments?xt.setMode(B.LINES):J.isLineLoop?xt.setMode(B.LINE_LOOP):xt.setMode(B.LINE_STRIP)}else J.isPoints?xt.setMode(B.POINTS):J.isSprite&&xt.setMode(B.TRIANGLES);if(J.isBatchedMesh)xt.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else if(J.isInstancedMesh)xt.renderInstances(wt,Gt,J.count);else if($.isInstancedBufferGeometry){let Je=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Da=Math.min($.instanceCount,Je);xt.renderInstances(wt,Gt,Da)}else xt.render(wt,Gt)};function ut(R,Y,$){R.transparent===!0&&R.side===Xt&&R.forceSinglePass===!1?(R.side=$t,R.needsUpdate=!0,$r(R,Y,$),R.side=Wn,R.needsUpdate=!0,$r(R,Y,$),R.side=Xt):$r(R,Y,$)}this.compile=function(R,Y,$=null){$===null&&($=R),g=Ee.get($),g.init(),E.push(g),$.traverseVisible(function(J){J.isLight&&J.layers.test(Y.layers)&&(g.pushLight(J),J.castShadow&&g.pushShadow(J))}),R!==$&&R.traverseVisible(function(J){J.isLight&&J.layers.test(Y.layers)&&(g.pushLight(J),J.castShadow&&g.pushShadow(J))}),g.setupLights(M._useLegacyLights);let Q=new Set;return R.traverse(function(J){let Me=J.material;if(Me)if(Array.isArray(Me))for(let we=0;we<Me.length;we++){let De=Me[we];ut(De,$,J),Q.add(De)}else ut(Me,$,J),Q.add(Me)}),E.pop(),g=null,Q},this.compileAsync=function(R,Y,$=null){let Q=this.compile(R,Y,$);return new Promise(J=>{function Me(){if(Q.forEach(function(we){ve.get(we).currentProgram.isReady()&&Q.delete(we)}),Q.size===0){J(R);return}setTimeout(Me,10)}ye.get("KHR_parallel_shader_compile")!==null?Me():setTimeout(Me,10)})};let ft=null;function Vt(R){ft&&ft(R)}function tn(){nn.stop()}function dt(){nn.start()}let nn=new of;nn.setAnimationLoop(Vt),typeof self<"u"&&nn.setContext(self),this.setAnimationLoop=function(R){ft=R,Ke.setAnimationLoop(R),R===null?nn.stop():nn.start()},Ke.addEventListener("sessionstart",tn),Ke.addEventListener("sessionend",dt),this.render=function(R,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(_===!0)return;R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),Ke.enabled===!0&&Ke.isPresenting===!0&&(Ke.cameraAutoUpdate===!0&&Ke.updateCamera(Y),Y=Ke.getCamera()),R.isScene===!0&&R.onBeforeRender(M,R,Y,S),g=Ee.get(R,E.length),g.init(),E.push(g),fe.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),z.setFromProjectionMatrix(fe),ne=this.localClippingEnabled,X=Pe.init(this.clippingPlanes,ne),v=de.get(R,d.length),v.init(),d.push(v),kn(R,Y,0,M.sortObjects),v.finish(),M.sortObjects===!0&&v.sort(W,k),this.info.render.frame++,X===!0&&Pe.beginShadows();let $=g.state.shadowsArray;if(oe.render($,R,Y),X===!0&&Pe.endShadows(),this.info.autoReset===!0&&this.info.reset(),it.render(v,R),g.setupLights(M._useLegacyLights),Y.isArrayCamera){let Q=Y.cameras;for(let J=0,Me=Q.length;J<Me;J++){let we=Q[J];$l(v,R,we,we.viewport)}}else $l(v,R,Y);S!==null&&(C.updateMultisampleRenderTarget(S),C.updateRenderTargetMipmap(S)),R.isScene===!0&&R.onAfterRender(M,R,Y),He.resetDefaultState(),D=-1,b=null,E.pop(),E.length>0?g=E[E.length-1]:g=null,d.pop(),d.length>0?v=d[d.length-1]:v=null};function kn(R,Y,$,Q){if(R.visible===!1)return;if(R.layers.test(Y.layers)){if(R.isGroup)$=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(Y);else if(R.isLight)g.pushLight(R),R.castShadow&&g.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||z.intersectsSprite(R)){Q&&te.setFromMatrixPosition(R.matrixWorld).applyMatrix4(fe);let we=re.update(R),De=R.material;De.visible&&v.push(R,we,De,$,te.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||z.intersectsObject(R))){let we=re.update(R),De=R.material;if(Q&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),te.copy(R.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),te.copy(we.boundingSphere.center)),te.applyMatrix4(R.matrixWorld).applyMatrix4(fe)),Array.isArray(De)){let Be=we.groups;for(let qe=0,Ve=Be.length;qe<Ve;qe++){let Ge=Be[qe],wt=De[Ge.materialIndex];wt&&wt.visible&&v.push(R,we,wt,$,te.z,Ge)}}else De.visible&&v.push(R,we,De,$,te.z,null)}}let Me=R.children;for(let we=0,De=Me.length;we<De;we++)kn(Me[we],Y,$,Q)}function $l(R,Y,$,Q){let J=R.opaque,Me=R.transmissive,we=R.transparent;g.setupLightsView($),X===!0&&Pe.setGlobalState(M.clippingPlanes,$),Me.length>0&&qf(J,Me,Y,$),Q&&le.viewport(T.copy(Q)),J.length>0&&Jr(J,Y,$),Me.length>0&&Jr(Me,Y,$),we.length>0&&Jr(we,Y,$),le.buffers.depth.setTest(!0),le.buffers.depth.setMask(!0),le.buffers.color.setMask(!0),le.setPolygonOffset(!1)}function qf(R,Y,$,Q){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;let Me=Se.isWebGL2;ge===null&&(ge=new fi(1,1,{generateMipmaps:!0,type:ye.has("EXT_color_buffer_half_float")?Ir:Ii,minFilter:Di,samples:Me?4:0})),M.getDrawingBufferSize(ee),Me?ge.setSize(ee.x,ee.y):ge.setSize(Oo(ee.x),Oo(ee.y));let we=M.getRenderTarget();M.setRenderTarget(ge),M.getClearColor(G),P=M.getClearAlpha(),P<1&&M.setClearColor(16777215,.5),M.clear();let De=M.toneMapping;M.toneMapping=Li,Jr(R,$,Q),C.updateMultisampleRenderTarget(ge),C.updateRenderTargetMipmap(ge);let Be=!1;for(let qe=0,Ve=Y.length;qe<Ve;qe++){let Ge=Y[qe],wt=Ge.object,_n=Ge.geometry,Gt=Ge.material,ei=Ge.group;if(Gt.side===Xt&&wt.layers.test(Q.layers)){let xt=Gt.side;Gt.side=$t,Gt.needsUpdate=!0,jl(wt,$,Q,_n,Gt,ei),Gt.side=xt,Gt.needsUpdate=!0,Be=!0}}Be===!0&&(C.updateMultisampleRenderTarget(ge),C.updateRenderTargetMipmap(ge)),M.setRenderTarget(we),M.setClearColor(G,P),M.toneMapping=De}function Jr(R,Y,$){let Q=Y.isScene===!0?Y.overrideMaterial:null;for(let J=0,Me=R.length;J<Me;J++){let we=R[J],De=we.object,Be=we.geometry,qe=Q===null?we.material:Q,Ve=we.group;De.layers.test($.layers)&&jl(De,Y,$,Be,qe,Ve)}}function jl(R,Y,$,Q,J,Me){R.onBeforeRender(M,Y,$,Q,J,Me),R.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),J.onBeforeRender(M,Y,$,Q,R,Me),J.transparent===!0&&J.side===Xt&&J.forceSinglePass===!1?(J.side=$t,J.needsUpdate=!0,M.renderBufferDirect($,Y,Q,J,R,Me),J.side=Wn,J.needsUpdate=!0,M.renderBufferDirect($,Y,Q,J,R,Me),J.side=Xt):M.renderBufferDirect($,Y,Q,J,R,Me),R.onAfterRender(M,Y,$,Q,J,Me)}function $r(R,Y,$){Y.isScene!==!0&&(Y=j);let Q=ve.get(R),J=g.state.lights,Me=g.state.shadowsArray,we=J.state.version,De=xe.getParameters(R,J.state,Me,Y,$),Be=xe.getProgramCacheKey(De),qe=Q.programs;Q.environment=R.isMeshStandardMaterial?Y.environment:null,Q.fog=Y.fog,Q.envMap=(R.isMeshStandardMaterial?Z:w).get(R.envMap||Q.environment),qe===void 0&&(R.addEventListener("dispose",me),qe=new Map,Q.programs=qe);let Ve=qe.get(Be);if(Ve!==void 0){if(Q.currentProgram===Ve&&Q.lightsStateVersion===we)return eh(R,De),Ve}else De.uniforms=xe.getUniforms(R),R.onBuild($,De,M),R.onBeforeCompile(De,M),Ve=xe.acquireProgram(De,Be),qe.set(Be,Ve),Q.uniforms=De.uniforms;let Ge=Q.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ge.clippingPlanes=Pe.uniform),eh(R,De),Q.needsLights=Kf(R),Q.lightsStateVersion=we,Q.needsLights&&(Ge.ambientLightColor.value=J.state.ambient,Ge.lightProbe.value=J.state.probe,Ge.directionalLights.value=J.state.directional,Ge.directionalLightShadows.value=J.state.directionalShadow,Ge.spotLights.value=J.state.spot,Ge.spotLightShadows.value=J.state.spotShadow,Ge.rectAreaLights.value=J.state.rectArea,Ge.ltc_1.value=J.state.rectAreaLTC1,Ge.ltc_2.value=J.state.rectAreaLTC2,Ge.pointLights.value=J.state.point,Ge.pointLightShadows.value=J.state.pointShadow,Ge.hemisphereLights.value=J.state.hemi,Ge.directionalShadowMap.value=J.state.directionalShadowMap,Ge.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Ge.spotShadowMap.value=J.state.spotShadowMap,Ge.spotLightMatrix.value=J.state.spotLightMatrix,Ge.spotLightMap.value=J.state.spotLightMap,Ge.pointShadowMap.value=J.state.pointShadowMap,Ge.pointShadowMatrix.value=J.state.pointShadowMatrix),Q.currentProgram=Ve,Q.uniformsList=null,Ve}function Ql(R){if(R.uniformsList===null){let Y=R.currentProgram.getUniforms();R.uniformsList=Gs.seqWithValue(Y.seq,R.uniforms)}return R.uniformsList}function eh(R,Y){let $=ve.get(R);$.outputColorSpace=Y.outputColorSpace,$.batching=Y.batching,$.instancing=Y.instancing,$.instancingColor=Y.instancingColor,$.skinning=Y.skinning,$.morphTargets=Y.morphTargets,$.morphNormals=Y.morphNormals,$.morphColors=Y.morphColors,$.morphTargetsCount=Y.morphTargetsCount,$.numClippingPlanes=Y.numClippingPlanes,$.numIntersection=Y.numClipIntersection,$.vertexAlphas=Y.vertexAlphas,$.vertexTangents=Y.vertexTangents,$.toneMapping=Y.toneMapping}function Yf(R,Y,$,Q,J){Y.isScene!==!0&&(Y=j),C.resetTextureUnits();let Me=Y.fog,we=Q.isMeshStandardMaterial?Y.environment:null,De=S===null?M.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:Nt,Be=(Q.isMeshStandardMaterial?Z:w).get(Q.envMap||we),qe=Q.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Ve=!!$.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Ge=!!$.morphAttributes.position,wt=!!$.morphAttributes.normal,_n=!!$.morphAttributes.color,Gt=Li;Q.toneMapped&&(S===null||S.isXRRenderTarget===!0)&&(Gt=M.toneMapping);let ei=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,xt=ei!==void 0?ei.length:0,Je=ve.get(Q),Da=g.state.lights;if(X===!0&&(ne===!0||R!==b)){let En=R===b&&Q.id===D;Pe.setState(Q,R,En)}let Mt=!1;Q.version===Je.__version?(Je.needsLights&&Je.lightsStateVersion!==Da.state.version||Je.outputColorSpace!==De||J.isBatchedMesh&&Je.batching===!1||!J.isBatchedMesh&&Je.batching===!0||J.isInstancedMesh&&Je.instancing===!1||!J.isInstancedMesh&&Je.instancing===!0||J.isSkinnedMesh&&Je.skinning===!1||!J.isSkinnedMesh&&Je.skinning===!0||J.isInstancedMesh&&Je.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Je.instancingColor===!1&&J.instanceColor!==null||Je.envMap!==Be||Q.fog===!0&&Je.fog!==Me||Je.numClippingPlanes!==void 0&&(Je.numClippingPlanes!==Pe.numPlanes||Je.numIntersection!==Pe.numIntersection)||Je.vertexAlphas!==qe||Je.vertexTangents!==Ve||Je.morphTargets!==Ge||Je.morphNormals!==wt||Je.morphColors!==_n||Je.toneMapping!==Gt||Se.isWebGL2===!0&&Je.morphTargetsCount!==xt)&&(Mt=!0):(Mt=!0,Je.__version=Q.version);let Wi=Je.currentProgram;Mt===!0&&(Wi=$r(Q,Y,J));let th=!1,mr=!1,Ua=!1,Yt=Wi.getUniforms(),Xi=Je.uniforms;if(le.useProgram(Wi.program)&&(th=!0,mr=!0,Ua=!0),Q.id!==D&&(D=Q.id,mr=!0),th||b!==R){Yt.setValue(B,"projectionMatrix",R.projectionMatrix),Yt.setValue(B,"viewMatrix",R.matrixWorldInverse);let En=Yt.map.cameraPosition;En!==void 0&&En.setValue(B,te.setFromMatrixPosition(R.matrixWorld)),Se.logarithmicDepthBuffer&&Yt.setValue(B,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&Yt.setValue(B,"isOrthographic",R.isOrthographicCamera===!0),b!==R&&(b=R,mr=!0,Ua=!0)}if(J.isSkinnedMesh){Yt.setOptional(B,J,"bindMatrix"),Yt.setOptional(B,J,"bindMatrixInverse");let En=J.skeleton;En&&(Se.floatVertexTextures?(En.boneTexture===null&&En.computeBoneTexture(),Yt.setValue(B,"boneTexture",En.boneTexture,C)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}J.isBatchedMesh&&(Yt.setOptional(B,J,"batchingTexture"),Yt.setValue(B,"batchingTexture",J._matricesTexture,C));let Na=$.morphAttributes;if((Na.position!==void 0||Na.normal!==void 0||Na.color!==void 0&&Se.isWebGL2===!0)&&Xe.update(J,$,Wi),(mr||Je.receiveShadow!==J.receiveShadow)&&(Je.receiveShadow=J.receiveShadow,Yt.setValue(B,"receiveShadow",J.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(Xi.envMap.value=Be,Xi.flipEnvMap.value=Be.isCubeTexture&&Be.isRenderTargetTexture===!1?-1:1),mr&&(Yt.setValue(B,"toneMappingExposure",M.toneMappingExposure),Je.needsLights&&Zf(Xi,Ua),Me&&Q.fog===!0&&ce.refreshFogUniforms(Xi,Me),ce.refreshMaterialUniforms(Xi,Q,O,U,ge),Gs.upload(B,Ql(Je),Xi,C)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Gs.upload(B,Ql(Je),Xi,C),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&Yt.setValue(B,"center",J.center),Yt.setValue(B,"modelViewMatrix",J.modelViewMatrix),Yt.setValue(B,"normalMatrix",J.normalMatrix),Yt.setValue(B,"modelMatrix",J.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){let En=Q.uniformsGroups;for(let Fa=0,Jf=En.length;Fa<Jf;Fa++)if(Se.isWebGL2){let nh=En[Fa];ot.update(nh,Wi),ot.bind(nh,Wi)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Wi}function Zf(R,Y){R.ambientLightColor.needsUpdate=Y,R.lightProbe.needsUpdate=Y,R.directionalLights.needsUpdate=Y,R.directionalLightShadows.needsUpdate=Y,R.pointLights.needsUpdate=Y,R.pointLightShadows.needsUpdate=Y,R.spotLights.needsUpdate=Y,R.spotLightShadows.needsUpdate=Y,R.rectAreaLights.needsUpdate=Y,R.hemisphereLights.needsUpdate=Y}function Kf(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return y},this.getActiveMipmapLevel=function(){return p},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(R,Y,$){ve.get(R.texture).__webglTexture=Y,ve.get(R.depthTexture).__webglTexture=$;let Q=ve.get(R);Q.__hasExternalTextures=!0,Q.__hasExternalTextures&&(Q.__autoAllocateDepthBuffer=$===void 0,Q.__autoAllocateDepthBuffer||ye.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Q.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(R,Y){let $=ve.get(R);$.__webglFramebuffer=Y,$.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(R,Y=0,$=0){S=R,y=Y,p=$;let Q=!0,J=null,Me=!1,we=!1;if(R){let Be=ve.get(R);Be.__useDefaultFramebuffer!==void 0?(le.bindFramebuffer(B.FRAMEBUFFER,null),Q=!1):Be.__webglFramebuffer===void 0?C.setupRenderTarget(R):Be.__hasExternalTextures&&C.rebindTextures(R,ve.get(R.texture).__webglTexture,ve.get(R.depthTexture).__webglTexture);let qe=R.texture;(qe.isData3DTexture||qe.isDataArrayTexture||qe.isCompressedArrayTexture)&&(we=!0);let Ve=ve.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Ve[Y])?J=Ve[Y][$]:J=Ve[Y],Me=!0):Se.isWebGL2&&R.samples>0&&C.useMultisampledRTT(R)===!1?J=ve.get(R).__webglMultisampledFramebuffer:Array.isArray(Ve)?J=Ve[$]:J=Ve,T.copy(R.viewport),A.copy(R.scissor),N=R.scissorTest}else T.copy(K).multiplyScalar(O).floor(),A.copy(V).multiplyScalar(O).floor(),N=q;if(le.bindFramebuffer(B.FRAMEBUFFER,J)&&Se.drawBuffers&&Q&&le.drawBuffers(R,J),le.viewport(T),le.scissor(A),le.setScissorTest(N),Me){let Be=ve.get(R.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Be.__webglTexture,$)}else if(we){let Be=ve.get(R.texture),qe=Y||0;B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,Be.__webglTexture,$||0,qe)}D=-1},this.readRenderTargetPixels=function(R,Y,$,Q,J,Me,we){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=ve.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&we!==void 0&&(De=De[we]),De){le.bindFramebuffer(B.FRAMEBUFFER,De);try{let Be=R.texture,qe=Be.format,Ve=Be.type;if(qe!==wn&&be.convert(qe)!==B.getParameter(B.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Ge=Ve===Ir&&(ye.has("EXT_color_buffer_half_float")||Se.isWebGL2&&ye.has("EXT_color_buffer_float"));if(Ve!==Ii&&be.convert(Ve)!==B.getParameter(B.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Ve===li&&(Se.isWebGL2||ye.has("OES_texture_float")||ye.has("WEBGL_color_buffer_float")))&&!Ge){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=R.width-Q&&$>=0&&$<=R.height-J&&B.readPixels(Y,$,Q,J,be.convert(qe),be.convert(Ve),Me)}finally{let Be=S!==null?ve.get(S).__webglFramebuffer:null;le.bindFramebuffer(B.FRAMEBUFFER,Be)}}},this.copyFramebufferToTexture=function(R,Y,$=0){let Q=Math.pow(2,-$),J=Math.floor(Y.image.width*Q),Me=Math.floor(Y.image.height*Q);C.setTexture2D(Y,0),B.copyTexSubImage2D(B.TEXTURE_2D,$,0,0,R.x,R.y,J,Me),le.unbindTexture()},this.copyTextureToTexture=function(R,Y,$,Q=0){let J=Y.image.width,Me=Y.image.height,we=be.convert($.format),De=be.convert($.type);C.setTexture2D($,0),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,$.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,$.unpackAlignment),Y.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Q,R.x,R.y,J,Me,we,De,Y.image.data):Y.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Q,R.x,R.y,Y.mipmaps[0].width,Y.mipmaps[0].height,we,Y.mipmaps[0].data):B.texSubImage2D(B.TEXTURE_2D,Q,R.x,R.y,we,De,Y.image),Q===0&&$.generateMipmaps&&B.generateMipmap(B.TEXTURE_2D),le.unbindTexture()},this.copyTextureToTexture3D=function(R,Y,$,Q,J=0){if(M.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Me=R.max.x-R.min.x+1,we=R.max.y-R.min.y+1,De=R.max.z-R.min.z+1,Be=be.convert(Q.format),qe=be.convert(Q.type),Ve;if(Q.isData3DTexture)C.setTexture3D(Q,0),Ve=B.TEXTURE_3D;else if(Q.isDataArrayTexture||Q.isCompressedArrayTexture)C.setTexture2DArray(Q,0),Ve=B.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,Q.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,Q.unpackAlignment);let Ge=B.getParameter(B.UNPACK_ROW_LENGTH),wt=B.getParameter(B.UNPACK_IMAGE_HEIGHT),_n=B.getParameter(B.UNPACK_SKIP_PIXELS),Gt=B.getParameter(B.UNPACK_SKIP_ROWS),ei=B.getParameter(B.UNPACK_SKIP_IMAGES),xt=$.isCompressedTexture?$.mipmaps[J]:$.image;B.pixelStorei(B.UNPACK_ROW_LENGTH,xt.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,xt.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,R.min.x),B.pixelStorei(B.UNPACK_SKIP_ROWS,R.min.y),B.pixelStorei(B.UNPACK_SKIP_IMAGES,R.min.z),$.isDataTexture||$.isData3DTexture?B.texSubImage3D(Ve,J,Y.x,Y.y,Y.z,Me,we,De,Be,qe,xt.data):$.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),B.compressedTexSubImage3D(Ve,J,Y.x,Y.y,Y.z,Me,we,De,Be,xt.data)):B.texSubImage3D(Ve,J,Y.x,Y.y,Y.z,Me,we,De,Be,qe,xt),B.pixelStorei(B.UNPACK_ROW_LENGTH,Ge),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,wt),B.pixelStorei(B.UNPACK_SKIP_PIXELS,_n),B.pixelStorei(B.UNPACK_SKIP_ROWS,Gt),B.pixelStorei(B.UNPACK_SKIP_IMAGES,ei),J===0&&Q.generateMipmaps&&B.generateMipmap(Ve),le.unbindTexture()},this.initTexture=function(R){R.isCubeTexture?C.setTextureCube(R,0):R.isData3DTexture?C.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?C.setTexture2DArray(R,0):C.setTexture2D(R,0),le.unbindTexture()},this.resetState=function(){y=0,p=0,S=null,le.reset(),He.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===il?"display-p3":"srgb",t.unpackColorSpace=tt.workingColorSpace===ma?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Ye?ns:ju}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===ns?Ye:Nt}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},Bc=class extends Nr{};Bc.prototype.isWebGL1Renderer=!0;var Zo=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Te(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Fr=class extends mt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},er=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Mc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=On()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=On()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=On()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},sn=new I,ss=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix4(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyNormalMatrix(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.transformDirection(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}setX(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Gn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Gn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Gn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Gn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array),s=ct(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array),s=ct(s,this.array),r=ct(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new rt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Or=class extends pn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Te(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Is,vr=new I,Ds=new I,Us=new I,Ns=new Ue,Mr=new Ue,ff=new Ne,Mo=new I,br=new I,bo=new I,vu=new Ue,uc=new Ue,Mu=new Ue,Ko=class extends mt{constructor(e=new Or){if(super(),this.isSprite=!0,this.type="Sprite",Is===void 0){Is=new At;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new er(t,5);Is.setIndex([0,1,2,0,2,3]),Is.setAttribute("position",new ss(n,3,0,!1)),Is.setAttribute("uv",new ss(n,2,3,!1))}this.geometry=Is,this.material=e,this.center=new Ue(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ds.setFromMatrixScale(this.matrixWorld),ff.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Us.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ds.multiplyScalar(-Us.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;So(Mo.set(-.5,-.5,0),Us,a,Ds,s,r),So(br.set(.5,-.5,0),Us,a,Ds,s,r),So(bo.set(.5,.5,0),Us,a,Ds,s,r),vu.set(0,0),uc.set(1,0),Mu.set(1,1);let o=e.ray.intersectTriangle(Mo,br,bo,!1,vr);if(o===null&&(So(br.set(-.5,.5,0),Us,a,Ds,s,r),uc.set(0,1),o=e.ray.intersectTriangle(Mo,bo,br,!1,vr),o===null))return;let c=e.ray.origin.distanceTo(vr);c<e.near||c>e.far||t.push({distance:c,point:vr.clone(),uv:Qi.getInterpolation(vr,Mo,br,bo,vu,uc,Mu,new Ue),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function So(i,e,t,n,s,r){Ns.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Mr.x=r*Ns.x-s*Ns.y,Mr.y=s*Ns.x+r*Ns.y):Mr.copy(Ns),i.copy(e),i.x+=Mr.x,i.y+=Mr.y,i.applyMatrix4(ff)}var bu=new I,Su=new at,Eu=new at,s_=new I,Tu=new Ne,Eo=new I,fc=new bn,wu=new Ne,dc=new Js,Jo=class extends Ce{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ch,this.bindMatrix=new Ne,this.bindMatrixInverse=new Ne,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Rn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Eo),this.boundingBox.expandByPoint(Eo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new bn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Eo),this.boundingSphere.expandByPoint(Eo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fc.copy(this.boundingSphere),fc.applyMatrix4(s),e.ray.intersectsSphere(fc)!==!1&&(wu.copy(s).invert(),dc.copy(e.ray).applyMatrix4(wu),!(this.boundingBox!==null&&dc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,dc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new at,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===ch?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Cd?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Su.fromBufferAttribute(s.attributes.skinIndex,e),Eu.fromBufferAttribute(s.attributes.skinWeight,e),bu.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let a=Eu.getComponent(r);if(a!==0){let o=Su.getComponent(r);Tu.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(s_.copy(bu).applyMatrix4(Tu),a)}}return t.applyMatrix4(this.bindMatrixInverse)}boneTransform(e,t){return console.warn("THREE.SkinnedMesh: .boneTransform() was renamed to .applyBoneTransform() in r151."),this.applyBoneTransform(e,t)}},Br=class extends mt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Hr=class extends Lt{constructor(e=null,t=1,n=1,s,r,a,o,c,l=Ut,h=Ut,u,f){super(null,a,o,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Au=new Ne,r_=new Ne,$o=class i{constructor(e=[],t=[]){this.uuid=On(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ne)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ne;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:r_;Au.multiplyMatrices(o,t[r]),Au.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Hr(t,e,e,wn,li);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new Br),this.bones.push(a),this.boneInverses.push(new Ne().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},Xn=class extends rt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Fs=new Ne,Ru=new Ne,To=[],Cu=new Rn,o_=new Ne,Sr=new Ce,Er=new bn,jo=class extends Ce{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Xn(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,o_)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Rn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Fs),Cu.copy(e.boundingBox).applyMatrix4(Fs),this.boundingBox.union(Cu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new bn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Fs),Er.copy(e.boundingSphere).applyMatrix4(Fs),this.boundingSphere.union(Er)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Sr.geometry=this.geometry,Sr.material=this.material,Sr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Er.copy(this.boundingSphere),Er.applyMatrix4(n),e.ray.intersectsSphere(Er)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Fs),Ru.multiplyMatrices(n,Fs),Sr.matrixWorld=Ru,Sr.raycast(e,To);for(let a=0,o=To.length;a<o;a++){let c=To[a];c.instanceId=r,c.object=this,t.push(c)}To.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Xn(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var zr=class extends pn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Te(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Pu=new I,Lu=new I,Iu=new Ne,pc=new Js,wo=new bn,tr=class extends mt{constructor(e=new At,t=new zr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Pu.fromBufferAttribute(t,s-1),Lu.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Pu.distanceTo(Lu);e.setAttribute("lineDistance",new _t(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wo.copy(n.boundingSphere),wo.applyMatrix4(s),wo.radius+=r,e.ray.intersectsSphere(wo)===!1)return;Iu.copy(s).invert(),pc.copy(e.ray).applyMatrix4(Iu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=new I,h=new I,u=new I,f=new I,m=this.isLineSegments?2:1,x=n.index,g=n.attributes.position;if(x!==null){let d=Math.max(0,a.start),E=Math.min(x.count,a.start+a.count);for(let M=d,_=E-1;M<_;M+=m){let y=x.getX(M),p=x.getX(M+1);if(l.fromBufferAttribute(g,y),h.fromBufferAttribute(g,p),pc.distanceSqToSegment(l,h,f,u)>c)continue;f.applyMatrix4(this.matrixWorld);let D=e.ray.origin.distanceTo(f);D<e.near||D>e.far||t.push({distance:D,point:u.clone().applyMatrix4(this.matrixWorld),index:M,face:null,faceIndex:null,object:this})}}else{let d=Math.max(0,a.start),E=Math.min(g.count,a.start+a.count);for(let M=d,_=E-1;M<_;M+=m){if(l.fromBufferAttribute(g,M),h.fromBufferAttribute(g,M+1),pc.distanceSqToSegment(l,h,f,u)>c)continue;f.applyMatrix4(this.matrixWorld);let p=e.ray.origin.distanceTo(f);p<e.near||p>e.far||t.push({distance:p,point:u.clone().applyMatrix4(this.matrixWorld),index:M,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}},Du=new I,Uu=new I,Qo=class extends tr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Du.fromBufferAttribute(t,s),Uu.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Du.distanceTo(Uu);e.setAttribute("lineDistance",new _t(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ea=class extends tr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},rs=class extends pn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Te(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Nu=new Ne,Hc=new Js,Ao=new bn,Ro=new I,nr=class extends mt{constructor(e=new At,t=new rs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ao.copy(n.boundingSphere),Ao.applyMatrix4(s),Ao.radius+=r,e.ray.intersectsSphere(Ao)===!1)return;Nu.copy(s).invert(),Hc.copy(e.ray).applyMatrix4(Nu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,a.start),m=Math.min(l.count,a.start+a.count);for(let x=f,v=m;x<v;x++){let g=l.getX(x);Ro.fromBufferAttribute(u,g),Fu(Ro,g,c,s,e,t,this)}}else{let f=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let x=f,v=m;x<v;x++)Ro.fromBufferAttribute(u,x),Fu(Ro,x,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Fu(i,e,t,n,s,r,a){let o=Hc.distanceSqToPoint(i);if(o<t){let c=new I;Hc.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,object:a})}}var Bt=class extends Lt{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ta=class i extends At{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new I,h=new Ue;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let m=n+u/t*s;l.x=e*Math.cos(m),l.y=e*Math.sin(m),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[f]/e+1)/2,h.y=(a[f+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new _t(a,3)),this.setAttribute("normal",new _t(o,3)),this.setAttribute("uv",new _t(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},os=class i extends At{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],m=[],x=0,v=[],g=n/2,d=0;E(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new _t(u,3)),this.setAttribute("normal",new _t(f,3)),this.setAttribute("uv",new _t(m,2));function E(){let _=new I,y=new I,p=0,S=(t-e)/n;for(let D=0;D<=r;D++){let b=[],T=D/r,A=T*(t-e)+e;for(let N=0;N<=s;N++){let G=N/s,P=G*c+o,L=Math.sin(P),U=Math.cos(P);y.x=A*L,y.y=-T*n+g,y.z=A*U,u.push(y.x,y.y,y.z),_.set(L,S,U).normalize(),f.push(_.x,_.y,_.z),m.push(G,1-T),b.push(x++)}v.push(b)}for(let D=0;D<s;D++)for(let b=0;b<r;b++){let T=v[b][D],A=v[b+1][D],N=v[b+1][D+1],G=v[b][D+1];h.push(T,A,G),h.push(A,N,G),p+=6}l.addGroup(d,p,0),d+=p}function M(_){let y=x,p=new Ue,S=new I,D=0,b=_===!0?e:t,T=_===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,g*T,0),f.push(0,T,0),m.push(.5,.5),x++;let A=x;for(let N=0;N<=s;N++){let P=N/s*c+o,L=Math.cos(P),U=Math.sin(P);S.x=b*U,S.y=g*T,S.z=b*L,u.push(S.x,S.y,S.z),f.push(0,T,0),p.x=L*.5+.5,p.y=U*.5*T+.5,m.push(p.x,p.y),x++}for(let N=0;N<s;N++){let G=y+N,P=A+N;_===!0?h.push(P,P+1,G):h.push(P+1,P,G),D+=3}l.addGroup(d,D,_===!0?1:2),d+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},na=class i extends os{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ia=class i extends At{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new I,f=new I,m=[],x=[],v=[],g=[];for(let d=0;d<=n;d++){let E=[],M=d/n,_=0;d===0&&a===0?_=.5/t:d===n&&c===Math.PI&&(_=-.5/t);for(let y=0;y<=t;y++){let p=y/t;u.x=-e*Math.cos(s+p*r)*Math.sin(a+M*o),u.y=e*Math.cos(a+M*o),u.z=e*Math.sin(s+p*r)*Math.sin(a+M*o),x.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),g.push(p+_,1-M),E.push(l++)}h.push(E)}for(let d=0;d<n;d++)for(let E=0;E<t;E++){let M=h[d][E+1],_=h[d][E],y=h[d+1][E],p=h[d+1][E+1];(d!==0||a>0)&&m.push(M,_,p),(d!==n-1||c<Math.PI)&&m.push(_,y,p)}this.setIndex(m),this.setAttribute("position",new _t(x,3)),this.setAttribute("normal",new _t(v,3)),this.setAttribute("uv",new _t(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var yt=class extends pn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qu,this.normalScale=new Ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Cn=class extends yt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ue(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Jt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Te(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Te(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Te(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function Co(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function a_(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function c_(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Ou(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let c=0;c!==e;++c)s[a++]=i[o+c]}return s}function df(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push.apply(t,a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var Ui=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let a;n:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break t}a=t.length;break n}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break t}a=n,n=0;break n}break e}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},zc=class extends Ui{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Os,endingEnd:Os}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Bs:r=e,o=2*t-n;break;case Io:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Bs:a=e,c=2*n-t;break;case Io:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,m=this._weightNext,x=(n-t)/(s-t),v=x*x,g=v*x,d=-f*g+2*f*v-f*x,E=(1+f)*g+(-1.5-2*f)*v+(-.5+f)*x+1,M=(-1-m)*g+(1.5+m)*v+.5*x,_=m*g-m*v;for(let y=0;y!==o;++y)r[y]=d*a[h+y]+E*a[l+y]+M*a[c+y]+_*a[u+y];return r}},sa=class extends Ui{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==o;++f)r[f]=a[l+f]*u+a[c+f]*h;return r}},kc=class extends Ui{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Pn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Co(t,this.TimeBufferType),this.values=Co(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Co(e.times,Array),values:Co(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new kc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new sa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new zc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Zs:t=this.InterpolantFactoryMethodDiscrete;break;case is:t=this.InterpolantFactoryMethodLinear;break;case Va:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Zs;case this.InterpolantFactoryMethodLinear:return is;case this.InterpolantFactoryMethodSmooth:return Va}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&a_(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Va,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let u=o*n,f=u-n,m=u+n;for(let x=0;x!==n;++x){let v=t[u+x];if(v!==t[f+x]||v!==t[m+x]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*n,f=a*n;for(let m=0;m!==n;++m)t[f+m]=t[u+m]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Pn.prototype.TimeBufferType=Float32Array;Pn.prototype.ValueBufferType=Float32Array;Pn.prototype.DefaultInterpolation=is;var Ni=class extends Pn{};Ni.prototype.ValueTypeName="bool";Ni.prototype.ValueBufferType=Array;Ni.prototype.DefaultInterpolation=Zs;Ni.prototype.InterpolantFactoryMethodLinear=void 0;Ni.prototype.InterpolantFactoryMethodSmooth=void 0;var ra=class extends Pn{};ra.prototype.ValueTypeName="color";var di=class extends Pn{};di.prototype.ValueTypeName="number";var Vc=class extends Ui{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)st.slerpFlat(r,0,a,l-o,a,l,c);return r}},qn=class extends Pn{InterpolantFactoryMethodLinear(e){return new Vc(this.times,this.values,this.getValueSize(),e)}};qn.prototype.ValueTypeName="quaternion";qn.prototype.DefaultInterpolation=is;qn.prototype.InterpolantFactoryMethodSmooth=void 0;var Fi=class extends Pn{};Fi.prototype.ValueTypeName="string";Fi.prototype.ValueBufferType=Array;Fi.prototype.DefaultInterpolation=Zs;Fi.prototype.InterpolantFactoryMethodLinear=void 0;Fi.prototype.InterpolantFactoryMethodSmooth=void 0;var pi=class extends Pn{};pi.prototype.ValueTypeName="vector";var ir=class{constructor(e,t=-1,n,s=nl){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=On(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(h_(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,a=n.length;r!==a;++r)t.push(Pn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let h=c_(c);c=Ou(c,1,h),l=Ou(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new di(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],h=l.name.match(r);if(h&&h.length>1){let u=h[1],f=s[u];f||(s[u]=f=[]),f.push(l)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,m,x,v){if(m.length!==0){let g=[],d=[];df(m,g,d,x),g.length!==0&&v.push(new u(f,g,d))}},s=[],r=e.name||"default",a=e.fps||30,o=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let f=l[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let m={},x;for(x=0;x<f.length;x++)if(f[x].morphTargets)for(let v=0;v<f[x].morphTargets.length;v++)m[f[x].morphTargets[v]]=-1;for(let v in m){let g=[],d=[];for(let E=0;E!==f[x].morphTargets.length;++E){let M=f[x];g.push(M.time),d.push(M.morphTarget===v?1:0)}s.push(new di(".morphTargetInfluence["+v+"]",g,d))}c=m.length*a}else{let m=".bones["+t[u].name+"]";n(pi,m+".position",f,"pos",s),n(qn,m+".quaternion",f,"rot",s),n(pi,m+".scale",f,"scl",s)}}return s.length===0?null:new this(r,c,s,o)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function l_(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return di;case"vector":case"vector2":case"vector3":case"vector4":return pi;case"color":return ra;case"quaternion":return qn;case"bool":case"boolean":return Ni;case"string":return Fi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function h_(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=l_(i.type);if(i.times===void 0){let t=[],n=[];df(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var Ci={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Gc=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let m=l[u],x=l[u+1];if(m.global&&(m.lastIndex=0),m.test(h))return x}return null}}},u_=new Gc,mi=class{constructor(e){this.manager=e!==void 0?e:u_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};mi.DEFAULT_MATERIAL_NAME="__DEFAULT";var oi={},Wc=class extends Error{constructor(e,t){super(e),this.response=t}},kr=class extends mi{constructor(e){super(e)}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Ci.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(oi[e]!==void 0){oi[e].push({onLoad:t,onProgress:n,onError:s});return}oi[e]=[],oi[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=oi[e],u=l.body.getReader(),f=l.headers.get("Content-Length")||l.headers.get("X-File-Size"),m=f?parseInt(f):0,x=m!==0,v=0,g=new ReadableStream({start(d){E();function E(){u.read().then(({done:M,value:_})=>{if(M)d.close();else{v+=_.byteLength;let y=new ProgressEvent("progress",{lengthComputable:x,loaded:v,total:m});for(let p=0,S=h.length;p<S;p++){let D=h[p];D.onProgress&&D.onProgress(y)}d.enqueue(_),E()}})}}});return new Response(g)}else throw new Wc(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o===void 0)return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),f=u&&u[1]?u[1].toLowerCase():void 0,m=new TextDecoder(f);return l.arrayBuffer().then(x=>m.decode(x))}}}).then(l=>{Ci.add(e,l);let h=oi[e];delete oi[e];for(let u=0,f=h.length;u<f;u++){let m=h[u];m.onLoad&&m.onLoad(l)}}).catch(l=>{let h=oi[e];if(h===void 0)throw this.manager.itemError(e),l;delete oi[e];for(let u=0,f=h.length;u<f;u++){let m=h[u];m.onError&&m.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var Xc=class extends mi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Ci.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;let o=Dr("img");function c(){h(),Ci.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(u){h(),s&&s(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}};var oa=class extends mi{constructor(e){super(e)}load(e,t,n,s){let r=new Lt,a=new Xc(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},sr=class extends mt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Te(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},aa=class extends sr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(mt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Te(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},mc=new Ne,Bu=new I,Hu=new I,Vr=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ue(512,512),this.map=null,this.mapPass=null,this.matrix=new Ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ur,this._frameExtents=new Ue(1,1),this._viewportCount=1,this._viewports=[new at(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Bu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Bu),Hu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Hu),t.updateMatrixWorld(),mc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(mc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(mc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},qc=class extends Vr{constructor(){super(new Pt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=Ks*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},ca=class extends sr{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(mt.DEFAULT_UP),this.updateMatrix(),this.target=new mt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new qc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},zu=new Ne,Tr=new I,gc=new I,Yc=class extends Vr{constructor(){super(new Pt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ue(4,2),this._viewportCount=6,this._viewports=[new at(2,1,1,1),new at(0,1,1,1),new at(3,1,1,1),new at(1,1,1,1),new at(3,0,1,1),new at(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Tr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Tr),gc.copy(n.position),gc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(gc),n.updateMatrixWorld(),s.makeTranslation(-Tr.x,-Tr.y,-Tr.z),zu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zu)}},la=class extends sr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Yc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Zc=class extends Vr{constructor(){super(new js(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},as=class extends sr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(mt.DEFAULT_UP),this.updateMatrix(),this.target=new mt,this.shadow=new Zc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Oi=class{static decodeText(e){if(typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,s=e.length;n<s;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},ha=class extends At{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var ua=class extends mi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Ci.get(e);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{s&&s(l)});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Ci.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),Ci.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});Ci.add(e,c),r.manager.itemStart(e)}};var Kc=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,a;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,s=this.valueSize,r=e*s+s,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==s;++o)n[r+o]=n[o];a=t}else{a+=t;let o=t/a;this._mixBufferRegion(n,r,0,o,s)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let c=t*this._origIndex;this._mixBufferRegion(n,s,c,1-r,t)}a>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(n[c]!==n[c+t]){o.setValue(n,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,a=s;r!==a;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let a=0;a!==r;++a)e[t+a]=e[n+a]}_slerp(e,t,n,s){st.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){let a=this._workIndex*r;st.multiplyQuaternionsFlat(e,a,e,t,e,n),st.slerpFlat(e,t,e,t,e,a,s)}_lerp(e,t,n,s,r){let a=1-s;for(let o=0;o!==r;++o){let c=t+o;e[c]=e[c]*a+e[n+o]*s}}_lerpAdditive(e,t,n,s,r){for(let a=0;a!==r;++a){let o=t+a;e[o]=e[o]+e[n+a]*s}}},ol="\\[\\]\\.:\\/",f_=new RegExp("["+ol+"]","g"),al="[^"+ol+"]",d_="[^"+ol.replace("\\.","")+"]",p_=/((?:WC+[\/:])*)/.source.replace("WC",al),m_=/(WCOD+)?/.source.replace("WCOD",d_),g_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",al),x_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",al),__=new RegExp("^"+p_+m_+g_+x_+"$"),y_=["material","materials","bones","map"],Jc=class{constructor(e,t,n){let s=n||ht.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ht=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(f_,"")}static parseTrackName(e){let t=__.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);y_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ht.Composite=Jc;ht.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ht.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ht.prototype.GetterByBindingType=[ht.prototype._getValue_direct,ht.prototype._getValue_array,ht.prototype._getValue_arrayElement,ht.prototype._getValue_toArray];ht.prototype.SetterByBindingTypeAndVersioning=[[ht.prototype._setValue_direct,ht.prototype._setValue_direct_setNeedsUpdate,ht.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ht.prototype._setValue_array,ht.prototype._setValue_array_setNeedsUpdate,ht.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ht.prototype._setValue_arrayElement,ht.prototype._setValue_arrayElement_setNeedsUpdate,ht.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ht.prototype._setValue_fromArray,ht.prototype._setValue_fromArray_setNeedsUpdate,ht.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var $c=class{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;let r=t.tracks,a=r.length,o=new Array(a),c={endingStart:Os,endingEnd:Os};for(let l=0;l!==a;++l){let h=r[l].createInterpolant(null);o[l]=h,h.settings=c}this._interpolantSettings=c,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=Hd,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n){if(e.fadeOut(t),this.fadeIn(t),n){let s=this._clip.duration,r=e._clip.duration,a=r/s,o=s/r;e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let s=this._mixer,r=s.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=s._lendControlInterpolant(),this._timeScaleInterpolant=o);let c=o.parameterPositions,l=o.sampleValues;return c[0]=r,c[1]=r+n,l[0]=e/a,l[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let c=(e-r)*n;c<0||n===0?t=0:(this._startTime=null,t=n*c)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case kd:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(a),l[h].accumulateAdditive(o);break;case nl:default:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(a),l[h].accumulate(s,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,s=this.time+e,r=this._loopCount,a=n===zd;if(e===0)return r===-1?s:a&&(r&1)===1?t-s:s;if(n===Bd){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),s>=t||s<0){let o=Math.floor(s/t);s-=t*o,r+=Math.abs(o);let c=this.repetitions-r;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){let l=e<0;this._setEndings(l,!l,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this.time=s;if(a&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){let s=this._interpolantSettings;n?(s.endingStart=Bs,s.endingEnd=Bs):(e?s.endingStart=this.zeroSlopeAtStart?Bs:Os:s.endingStart=Io,t?s.endingEnd=this.zeroSlopeAtEnd?Bs:Os:s.endingEnd=Io)}_scheduleFading(e,t,n){let s=this._mixer,r=s.time,a=this._weightInterpolant;a===null&&(a=s._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,c=a.sampleValues;return o[0]=r,c[0]=t,o[1]=r+e,c[1]=n,this}},v_=new Float32Array(1),fa=class extends ui{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,a=e._propertyBindings,o=e._interpolants,c=n.uuid,l=this._bindingsByRootAndName,h=l[c];h===void 0&&(h={},l[c]=h);for(let u=0;u!==r;++u){let f=s[u],m=f.name,x=h[m];if(x!==void 0)++x.referenceCount,a[u]=x;else{if(x=a[u],x!==void 0){x._cacheIndex===null&&(++x.referenceCount,this._addInactiveBinding(x,c,m));continue}let v=t&&t._propertyBindings[u].binding.parsedPath;x=new Kc(ht.create(n,m,v),f.ValueTypeName,f.getValueSize()),++x.referenceCount,this._addInactiveBinding(x,c,m),a[u]=x}o[u].resultBuffer=x.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip[s];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let s=this._actions,r=this._actionsByClip,a=r[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=a;else{let o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=s.length,s.push(e),a.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,a=this._actionsByClip,o=a[r],c=o.knownActions,l=c[c.length-1],h=e._byClipCacheIndex;l._byClipCacheIndex=h,c[h]=l,c.pop(),e._byClipCacheIndex=null;let u=o.actionByRoot,f=(e._localRoot||this._root).uuid;delete u[f],c.length===0&&delete a[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let s=this._bindingsByRootAndName,r=this._bindings,a=s[t];a===void 0&&(a={},s[t]=a),a[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a[s],c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),delete o[r],Object.keys(o).length===0&&delete a[s]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new sa(new Float32Array(2),new Float32Array(2),1,v_),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let s=t||this._root,r=s.uuid,a=typeof e=="string"?ir.findByName(s,e):e,o=a!==null?a.uuid:e,c=this._actionsByClip[o],l=null;if(n===void 0&&(a!==null?n=a.blendMode:n=nl),c!==void 0){let u=c.actionByRoot[r];if(u!==void 0&&u.blendMode===n)return u;l=c.knownActions[0],a===null&&(a=l._clip)}if(a===null)return null;let h=new $c(this,a,t,n);return this._bindAction(h,l),this._addInactiveAction(h,o,r),h}existingAction(e,t){let n=t||this._root,s=n.uuid,r=typeof e=="string"?ir.findByName(n,e):e,a=r?r.uuid:e,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[s]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),a=this._accuIndex^=1;for(let l=0;l!==n;++l)t[l]._update(s,e,r,a);let o=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)o[l].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,s=this._actionsByClip,r=s[n];if(r!==void 0){let a=r.knownActions;for(let o=0,c=a.length;o!==c;++o){let l=a[o];this._deactivateAction(l);let h=l._cacheIndex,u=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(l)}delete s[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let a in n){let o=n[a].actionByRoot,c=o[t];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}let s=this._bindingsByRootAndName,r=s[t];if(r!==void 0)for(let a in r){let o=r[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");function cl(i,e){if(e===$u)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Gr||e===pa){let t=i.getIndex();if(t===null){let a=[],o=i.getAttribute("position");if(o!==void 0){for(let c=0;c<o.count;c++)a.push(c);i.setIndex(a),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Gr)for(let a=1;a<=n;a++)s.push(t.getX(0)),s.push(t.getX(a)),s.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(s.push(t.getX(a)),s.push(t.getX(a+1)),s.push(t.getX(a+2))):(s.push(t.getX(a+2)),s.push(t.getX(a+1)),s.push(t.getX(a)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var xa=class extends mi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new ml(t)}),this.register(function(t){return new El(t)}),this.register(function(t){return new Tl(t)}),this.register(function(t){return new wl(t)}),this.register(function(t){return new xl(t)}),this.register(function(t){return new _l(t)}),this.register(function(t){return new yl(t)}),this.register(function(t){return new vl(t)}),this.register(function(t){return new pl(t)}),this.register(function(t){return new Ml(t)}),this.register(function(t){return new gl(t)}),this.register(function(t){return new Sl(t)}),this.register(function(t){return new bl(t)}),this.register(function(t){return new fl(t)}),this.register(function(t){return new Al(t)}),this.register(function(t){return new Rl(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=Oi.extractUrlBase(e);a=Oi.resolveURL(l,this.path)}else a=Oi.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new kr(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setDDSLoader(){throw new Error('THREE.GLTFLoader: "MSFT_texture_dds" no longer supported. Please update to "KHR_texture_basisu".')}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===_f){try{a[Qe.KHR_BINARY_GLTF]=new Cl(e)}catch(u){s&&s(u);return}r=JSON.parse(a[Qe.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Fl(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case Qe.KHR_MATERIALS_UNLIT:a[u]=new dl;break;case Qe.KHR_DRACO_MESH_COMPRESSION:a[u]=new Pl(r,this.dracoLoader);break;case Qe.KHR_TEXTURE_TRANSFORM:a[u]=new Ll;break;case Qe.KHR_MESH_QUANTIZATION:a[u]=new Il;break;default:f.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function b_(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var Qe={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},fl=class{constructor(e){this.parser=e,this.name=Qe.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new Te(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],Nt);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new as(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new la(h),l.distance=u;break;case"spot":l=new ca(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,Hi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}},dl=class{constructor(){this.name=Qe.KHR_MATERIALS_UNLIT}getMaterialType(){return lt}extendParams(e,t,n){let s=[];e.color=new Te(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Nt),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Ye))}return Promise.all(s)}},pl=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},ml=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Cn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ue(o,o)}return Promise.all(r)}},gl=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Cn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}},xl=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Cn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Te(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=s.extensions[this.name];if(a.sheenColorFactor!==void 0){let o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],Nt)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,Ye)),a.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}},_l=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Cn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}},yl=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Cn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new Te().setRGB(o[0],o[1],o[2],Nt),Promise.all(r)}},vl=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Cn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Ml=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Cn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new Te().setRGB(o[0],o[1],o[2],Nt),a.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,Ye)),Promise.all(r)}},bl=class{constructor(e){this.parser=e,this.name=Qe.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Cn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}},Sl=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Cn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}},El=class{constructor(e){this.parser=e,this.name=Qe.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},Tl=class{constructor(e){this.parser=e,this.name=Qe.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,a.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},wl=class{constructor(e){this.parser=e,this.name=Qe.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,a.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Al=class{constructor(e){this.name=Qe.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let c=s.byteOffset||0,l=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(m){return m.buffer}):a.ready.then(function(){let m=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(m),h,u,f,s.mode,s.filter),m})})}else return null}},Rl=class{constructor(e){this.name=Qe.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==Ln.TRIANGLES&&l.mode!==Ln.TRIANGLE_STRIP&&l.mode!==Ln.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(h=>(c[l]=h,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],f=l[0].count,m=[];for(let x of u){let v=new Ne,g=new I,d=new st,E=new I(1,1,1),M=new jo(x.geometry,x.material,f);for(let _=0;_<f;_++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,_),c.ROTATION&&d.fromBufferAttribute(c.ROTATION,_),c.SCALE&&E.fromBufferAttribute(c.SCALE,_),M.setMatrixAt(_,v.compose(g,d,E));for(let _ in c)if(_==="_COLOR_0"){let y=c[_];M.instanceColor=new Xn(y.array,y.itemSize,y.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&x.geometry.setAttribute(_,c[_]);mt.prototype.copy.call(M,x),this.parser.assignFinalMaterial(M),m.push(M)}return h.isGroup?(h.clear(),h.add(...m),h):m[0]}))}},_f="glTF",Wr=12,pf={JSON:1313821514,BIN:5130562},Cl=class{constructor(e){this.name=Qe.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Wr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==_f)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Wr,r=new DataView(e,Wr),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let c=r.getUint32(a,!0);if(a+=4,c===pf.JSON){let l=new Uint8Array(e,Wr+a,o);this.content=n.decode(l)}else if(c===pf.BIN){let l=Wr+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Pl=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Qe.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let h in a){let u=Ul[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=Ul[h]||h.toLowerCase();if(a[h]!==void 0){let f=n.accessors[e.attributes[h]],m=or[f.componentType];l[u]=m.name,c[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(m){for(let x in m.attributes){let v=m.attributes[x],g=c[x];g!==void 0&&(v.normalized=g)}u(m)},o,l,Nt,f)})})}},Ll=class{constructor(){this.name=Qe.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Il=class{constructor(){this.name=Qe.KHR_MESH_QUANTIZATION}},_a=class extends Ui{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,h=s-t,u=(n-t)/h,f=u*u,m=f*u,x=e*l,v=x-l,g=-2*m+3*f,d=m-f,E=1-g,M=d-f+u;for(let _=0;_!==o;_++){let y=a[v+_+o],p=a[v+_+c]*h,S=a[x+_+o],D=a[x+_]*h;r[_]=E*y+M*p+g*S+d*D}return r}},S_=new st,Dl=class extends _a{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return S_.fromArray(r).normalize().toArray(r),r}},Ln={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},or={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},mf={9728:Ut,9729:on,9984:Lo,9985:el,9986:wr,9987:Di},gf={33071:Mn,33648:Lr,10497:dn},ll={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Ul={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Bi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},E_={CUBICSPLINE:void 0,LINEAR:is,STEP:Zs},hl={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function T_(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new yt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Wn})),i.DefaultMaterial}function cs(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Hi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function w_(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;a.push(f)}if(s){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;o.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;c.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],f=l[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function A_(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function R_(i){let e,t=i.extensions&&i.extensions[Qe.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+ul(t.attributes):e=i.indices+":"+ul(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+ul(i.targets[n]);return e}function ul(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Nl(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function C_(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":"image/png"}var P_=new Ne,Fl=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new b_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=!1,r=-1;typeof navigator<"u"&&(n=/^((?!chrome|android).)*safari/i.test(navigator.userAgent)===!0,s=navigator.userAgent.indexOf("Firefox")>-1,r=s?navigator.userAgent.match(/Firefox\/([0-9]+)\./)[1]:-1),typeof createImageBitmap>"u"||n||s&&r<98?this.textureLoader=new oa(this.options.manager):this.textureLoader=new ua(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new kr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return cs(r,o,s),Hi(o,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,h]of a.children.entries())r(h,o.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Qe.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(Oi.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=ll[s.type],o=or[s.componentType],c=s.normalized===!0,l=new o(s.count*a);return Promise.resolve(new rt(l,a,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],c=ll[s.type],l=or[s.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,f=s.byteOffset||0,m=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,x=s.normalized===!0,v,g;if(m&&m!==u){let d=Math.floor(f/m),E="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+d+":"+s.count,M=t.cache.get(E);M||(v=new l(o,d*m,s.count*m/h),M=new er(v,m/h),t.cache.add(E,M)),g=new ss(M,c,f%m/h,x)}else o===null?v=new l(s.count*c):v=new l(o,f,s.count*c),g=new rt(v,c,x);if(s.sparse!==void 0){let d=ll.SCALAR,E=or[s.sparse.indices.componentType],M=s.sparse.indices.byteOffset||0,_=s.sparse.values.byteOffset||0,y=new E(a[1],M,s.sparse.count*d),p=new l(a[2],_,s.sparse.count*c);o!==null&&(g=new rt(g.array.slice(),g.itemSize,g.normalized));for(let S=0,D=y.length;S<D;S++){let b=y[S];if(g.setX(b,p[S*c]),c>=2&&g.setY(b,p[S*c+1]),c>=3&&g.setZ(b,p[S*c+2]),c>=4&&g.setW(b,p[S*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let f=(r.samplers||{})[a.sampler]||{};return h.magFilter=mf[f.magFilter]||on,h.minFilter=mf[f.minFilter]||Di,h.wrapS=gf[f.wrapS]||dn,h.wrapT=gf[f.wrapT]||dn,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let a=s.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1;if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(u){l=!0;let f=new Blob([u],{type:a.mimeType});return c=o.createObjectURL(f),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(f,m){let x=f;t.isImageBitmapLoader===!0&&(x=function(v){let g=new Lt(v);g.needsUpdate=!0,f(g)}),t.load(Oi.resolveURL(u,r.path),x,void 0,m)})}).then(function(u){return l===!0&&o.revokeObjectURL(c),u.userData.mimeType=a.mimeType||C_(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[Qe.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[Qe.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=r.associations.get(a);a=r.extensions[Qe.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new rs,pn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new zr,pn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return yt}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},c=r.extensions||{},l=[];if(c[Qe.KHR_MATERIALS_UNLIT]){let u=s[Qe.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),l.push(u.extendParams(o,r,t))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new Te(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],Nt),o.opacity=f[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",u.baseColorTexture,Ye)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=Xt);let h=r.alphaMode||hl.OPAQUE;if(h===hl.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===hl.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==lt&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new Ue(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==lt&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==lt){let u=r.emissiveFactor;o.emissive=new Te().setRGB(u[0],u[1],u[2],Nt)}return r.emissiveTexture!==void 0&&a!==lt&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Ye)),Promise.all(l).then(function(){let u=new a(o);return r.name&&(u.name=r.name),Hi(u,r),t.associations.set(u,{materials:e}),r.extensions&&cs(s,u,r),u})}createUniqueName(e){let t=ht.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[Qe.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return xf(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],h=R_(l),u=s[h];if(u)a.push(u.promise);else{let f;l.extensions&&l.extensions[Qe.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=xf(new At,l,t),s[h]={primitive:l,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let h=a[c].material===void 0?T_(this.cache):this.getDependency("material",a[c].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let m=0,x=h.length;m<x;m++){let v=h[m],g=a[m],d,E=l[m];if(g.mode===Ln.TRIANGLES||g.mode===Ln.TRIANGLE_STRIP||g.mode===Ln.TRIANGLE_FAN||g.mode===void 0)d=r.isSkinnedMesh===!0?new Jo(v,E):new Ce(v,E),d.isSkinnedMesh===!0&&d.normalizeSkinWeights(),g.mode===Ln.TRIANGLE_STRIP?d.geometry=cl(d.geometry,pa):g.mode===Ln.TRIANGLE_FAN&&(d.geometry=cl(d.geometry,Gr));else if(g.mode===Ln.LINES)d=new Qo(v,E);else if(g.mode===Ln.LINE_STRIP)d=new tr(v,E);else if(g.mode===Ln.LINE_LOOP)d=new ea(v,E);else if(g.mode===Ln.POINTS)d=new nr(v,E);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(d.geometry.morphAttributes).length>0&&A_(d,r),d.name=t.createUniqueName(r.name||"mesh_"+e),Hi(d,r),g.extensions&&cs(s,d,g),t.assignFinalMaterial(d),u.push(d)}for(let m=0,x=u.length;m<x;m++)t.associations.set(u[m],{meshes:e,primitives:m});if(u.length===1)return r.extensions&&cs(s,u[0],r),u[0];let f=new an;r.extensions&&cs(s,f,r),t.associations.set(f,{meshes:e});for(let m=0,x=u.length;m<x;m++)f.add(u[m]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Pt(tf.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new js(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Hi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],c=[];for(let l=0,h=a.length;l<h;l++){let u=a[l];if(u){o.push(u);let f=new Ne;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new $o(o,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],c=[],l=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){let m=s.channels[u],x=s.samplers[m.sampler],v=m.target,g=v.node,d=s.parameters!==void 0?s.parameters[x.input]:x.input,E=s.parameters!==void 0?s.parameters[x.output]:x.output;v.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",d)),c.push(this.getDependency("accessor",E)),l.push(x),h.push(v))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let f=u[0],m=u[1],x=u[2],v=u[3],g=u[4],d=[];for(let E=0,M=f.length;E<M;E++){let _=f[E],y=m[E],p=x[E],S=v[E],D=g[E];if(_===void 0)continue;_.updateMatrix&&_.updateMatrix();let b=n._createAnimationTracks(_,y,p,S,D);if(b)for(let T=0;T<b.length;T++)d.push(b[T])}return new ir(r,void 0,d)})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=s.weights.length;c<l;c++)o.morphTargetInfluences[c]=s.weights[c]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let l=0,h=o.length;l<h;l++)a.push(n.getDependency("node",o[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){let h=l[0],u=l[1],f=l[2];f!==null&&h.traverse(function(m){m.isSkinnedMesh&&m.bind(f,P_)});for(let m=0,x=u.length;m<x;m++)h.add(u[m]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let h;if(r.isBone===!0?h=new Br:l.length>1?h=new an:l.length===1?h=l[0]:h=new mt,h!==l[0])for(let u=0,f=l.length;u<f;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=a),Hi(h,r),r.extensions&&cs(n,h,r),r.matrix!==void 0){let u=new Ne;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return s.associations.has(h)||s.associations.set(h,{}),s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new an;n.name&&(r.name=s.createUniqueName(n.name)),Hi(r,n),n.extensions&&cs(t,r,n);let a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(s.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);let l=h=>{let u=new Map;for(let[f,m]of s.associations)(f instanceof pn||f instanceof Lt)&&u.set(f,m);return h.traverse(f=>{let m=s.associations.get(f);m!=null&&u.set(f,m)}),u};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,c=[];Bi[r.path]===Bi.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(o);let l;switch(Bi[r.path]){case Bi.weights:l=di;break;case Bi.rotation:l=qn;break;case Bi.position:case Bi.scale:l=pi;break;default:n.itemSize===1?l=di:l=pi;break}let h=s.interpolation!==void 0?E_[s.interpolation]:is,u=this._getArrayFromAccessor(n);for(let f=0,m=c.length;f<m;f++){let x=new l(c[f]+"."+Bi[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),a.push(x)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Nl(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof qn?Dl:_a;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function L_(i,e,t){let n=e.attributes,s=new Rn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(s.set(new I(c[0],c[1],c[2]),new I(l[0],l[1],l[2])),o.normalized){let h=Nl(or[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new I,c=new I;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],m=f.min,x=f.max;if(m!==void 0&&x!==void 0){if(c.setX(Math.max(Math.abs(m[0]),Math.abs(x[0]))),c.setY(Math.max(Math.abs(m[1]),Math.abs(x[1]))),c.setZ(Math.max(Math.abs(m[2]),Math.abs(x[2]))),f.normalized){let v=Nl(or[f.componentType]);c.multiplyScalar(v)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new bn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function xf(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){i.setAttribute(o,c)})}for(let a in n){let o=Ul[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return tt.workingColorSpace!==Nt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${tt.workingColorSpace}" not supported.`),Hi(i,e),L_(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?w_(i,e.targets,t):i})}function yf(i){let e=new Map,t=new Map,n=i.clone();return vf(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function vf(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)vf(i.children[n],e.children[n],t)}var F={ready:!1,failed:!1,on:!1},Kn=960,ln=540,zf=470,Mi=150,D_=72,Rt,Le,Yn,qt,us;var Vi={};var un,ya,fs,Mf="",Vl,Gl,Ae,yi,St=!1,hn=new Map,gi=new Map,ms=i=>{let e=atob(i),t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return t.buffer};var Dt=[];function U_(i,e,t){let n=i.clone(),s=new st,r=new st;for(let a of n.tracks){let o=a.name.match(/^(.*)\.(quaternion|position)$/);if(!o)continue;let c=o[1];if(o[2]==="quaternion"&&e.rest[c]&&t.rest[c]){r.copy(e.rest[c]).invert();let l=a.values;for(let h=0;h<l.length;h+=4)s.set(l[h],l[h+1],l[h+2],l[h+3]).multiply(r).multiply(t.rest[c]),l[h]=s.x,l[h+1]=s.y,l[h+2]=s.z,l[h+3]=s.w}else if(o[2]==="position"&&c==="Hips"&&e.hipY&&t.hipY){let l=t.hipY/e.hipY,h=a.values;for(let u=0;u<h.length;u++)h[u]*=l}}return n}function N_(i){for(let e of i.tracks)if(/Hips\.position$/.test(e.name)){let t=e.values;for(let n=0;n<t.length;n+=3)t[n]=t[0],t[n+2]=t[2]}return i}var zi=[[0,2.13],[.25,2.16],[.5,2.07],[.77,1.98],[.88,2.18],[.96,2.48],[1.04,2.92],[1.13,3.02],[1.3,2.98],[1.55,2.8]];function F_(i){let e=new st,t=new st,n=new st,s=new I(0,1,0),r=a=>{if(a<=zi[0][0])return zi[0][1];for(let o=1;o<zi.length;o++)if(a<=zi[o][0]){let c=zi[o-1],l=zi[o];return c[1]+(l[1]-c[1])*((a-c[0])/(l[0]-c[0]))}return zi[zi.length-1][1]};for(let a of i.tracks){if(!/Hips\.quaternion$/.test(a.name))continue;let o=a.times,c=a.values;for(let l=0;l<o.length;l++){let h=l*4;e.set(c[h],c[h+1],c[h+2],c[h+3]),t.setFromAxisAngle(s,-r(o[l])),e.premultiply(t),l>0&&e.dot(n)<0&&e.set(-e.x,-e.y,-e.z,-e.w),n.copy(e),c[h]=e.x,c[h+1]=e.y,c[h+2]=e.z,c[h+3]=e.w}}return i}F.init=function(i,e){try{us=i,St=matchMedia("(pointer:coarse)").matches||/Android/i.test(navigator.userAgent),Qn.start(St),qt=document.createElement("canvas"),qt.style.cssText="position:fixed;z-index:1;display:none;pointer-events:none;background-repeat:repeat-x;background-color:#11141f",us.parentNode.insertBefore(qt,us),us.style.position="relative",us.style.zIndex="2",Rt=new Nr({canvas:qt,antialias:!St,alpha:!0,powerPreference:"high-performance"}),Rt.setClearColor(0,0),Rt.outputColorSpace=Ye,Rt.toneMapping=Qc,Rt.toneMappingExposure=1.12,Rt.shadowMap.enabled=!0,Rt.shadowMap.type=jc,Le=new Fr,Le.fog=new Zo(1119263,780,2200);{let n=new Qs(Rt),s=new Fr;s.background=new Te(791332);let r=(a,o,c,l,h,u,f,m)=>{let x=new Ce(new jt(o,c),new lt({color:a,side:Xt}));x.position.set(l,h,u),x.rotation.set(f||0,m||0,0),s.add(x)};r(16774620,18,8,0,16,-14,Math.PI*.35,0),r(14414591,18,8,0,16,14,-Math.PI*.35,0),r(5428991,12,6,-18,8,0,0,Math.PI*.5),r(10747719,12,6,18,8,0,0,-Math.PI*.5),r(1718301,36,36,0,-14,0,-Math.PI*.5,0),Le.environment=n.fromScene(s,.04).texture,n.dispose()}Yn=new Pt(2*Math.atan((ln-Mi)/zf)*180/Math.PI,Kn/(2*(ln-Mi)),6,4e3),Yn.setViewOffset(Kn,2*(ln-Mi),0,ln-Mi-Mi,Kn,ln),F.hemi=new aa(13952255,4210785,1.35),Le.add(F.hemi),un=new as(16775403,2.25),un.castShadow=!0;let t=St?1024:2048;un.shadow.mapSize.set(t,t),Object.assign(un.shadow.camera,{left:-330,right:330,top:330,bottom:-330,near:10,far:1200}),un.shadow.bias=-4e-4,un.shadow.normalBias=.25,Le.add(un),Le.add(un.target),F.rim=new as(9426687,1.82),F.rim.position.set(0,145,-320),Le.add(F.rim),H_(e)}catch(t){F.failed=!0,F.err=String(t)}};function O_(i,e){let t=document.createElement("canvas");t.width=1024,t.height=512;let n=t.getContext("2d"),s="#10172c",r="#fff5db",a=["#28dada","#abef43","#ff8a32","#bb86ff","#ffcf43"][i]||"#28dada",o=["#9f5037","#ecad79","#643b36","#f2c499","#be7951","#683634","#d99566","#edb485"],c=(f,m,x,v,g)=>{n.fillStyle=g,n.fillRect(f,m,x,v)},l=(f,m,x,v,g)=>{n.fillStyle=g,n.beginPath(),n.ellipse(f,m,x,v,0,0,7),n.fill()},h=(f,m,x)=>{n.strokeStyle=x,n.lineWidth=m,n.beginPath();for(let[v,g]of f)n.lineTo(v,g);n.stroke()};n.lineJoin=n.lineCap="round";for(let f=0;f<8;f++)for(let m=0;m<4;m++){n.save(),n.translate(128*f,128*m);let x=[e[0].c1,e[1].c1,a,"#ed6a42","#5c55b4",e[0].c1,e[1].c1,r][f],v=o[f],g=["#271829","#6a3428","#1b1726","#482541","#e4ab44","#10172c","#332539","#fc814a"][f],d=14+f%3*3,E=(f+i)%5;for(let _ of[-1,1]){let y=64+_*10,p=y+_*(f%3+2);h([[y,88],[p,106],[p+_*2,119]],14,f%2?s:"#334566"),c(p-7,117,16,7,r);let S=m===2||m===1&&_===1,D=S?[64+_*36,10]:m===3?[64+_*6,57]:[64+_*22,82],b=[[64+_*d,61],[64+_*(S?32:28),S?38:73],D];h(b,14,s),h(b,10,x),l(...D,6,7,v)}if(c(62-d,52,2*d+4,44,s),c(64-d,53,2*d,38,x),f%3===0?(c(61,54,6,37,s),c(65-d,72,2*d-2,4,r)):f%3===1?h([[64-d,61],[63+d,82]],6,s):(c(56,65,16,12,r),c(60,68,8,6,s)),l(64,38,18,19,g),f%3===2)for(let _=-1;_<=1;_++)l(64+14*_,26+6*Math.abs(_),11,12,g);if(l(64,40,14,16,v),E===0&&(l(64,27,17,10,a),c(45,26,38,7,s)),E===1&&(l(64,26,17,8,x),c(48,28,42,5,r)),E===2&&(c(46,26,36,6,a),c(46,31,5,15,s)),E===3&&(l(64,17,8,8,g),c(49,29,30,4,a)),E===4)for(let _ of[46,76])c(_,31,7,15,a);f%2&&c(49,35,30,7,s);for(let _ of[56,69])c(_,36,4,5,f%2?a:s);if(l(64,48,5,m===2?5:2,s),c(60,46,8,2,r),f===7){h([[38,86],[16,11]],4,s);let _=m%2?5:-3;n.fillStyle=a,n.beginPath(),n.moveTo(17,6),n.lineTo(102,9+_),n.lineTo(90,22),n.lineTo(104,32+_),n.lineTo(22,34),n.fill(),n.font="900 21px Impact,sans-serif",n.fillStyle=s,n.fillText(["PIER 7","YARDS","FORGE","NIGHT","SKY"][i]||"7",29,26)}n.globalCompositeOperation="source-atop";let M=n.createLinearGradient(36,22,77,118);M.addColorStop(0,"rgba(255,233,189,.17)"),M.addColorStop(.45,"rgba(22,23,58,.06)"),M.addColorStop(1,"rgba(5,12,45,.52)"),c(0,0,128,128,M),n.restore()}let u=new Bt(t);return u.colorSpace=Ye,u}function B_(i){let e=new ha().copy(new jt(1,1)),t=[],n=[];for(let o of i)t.push(o.x,o.y,o.z),n.push(o.design,o.size,o.phase,o.crew);e.setAttribute("seat",new Xn(new Float32Array(t),3)),e.setAttribute("fan",new Xn(new Float32Array(n),4)),e.instanceCount=i.length;let s={clock:{value:0},energy:{value:new Ue(.2,.2)},ballX:{value:600},near:{value:0},atlas:{value:null}},r=new Bn({uniforms:s,side:Xt,vertexShader:`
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
 }`}),a=new Ce(e,r);return a.frustumCulled=!1,Le.add(a),(o,c)=>{if(a.visible=!o.solo,!a.visible)return;let l=o.mood?.k||0,h=l+"_"+o.teams.map(x=>x.c1).join("_");h!==F._cKey&&(s.atlas.value?.dispose(),s.atlas.value=O_(l,o.teams),F._cKey=h),s.clock.value=o.quietMotion?0:o.now*.001;let u=1-Math.exp(-c*5),f=s.energy.value,m=o.fan||[o.crowd??.2,o.crowd??.2];f.x+=(m[0]-f.x)*u,f.y+=(m[1]-f.y)*u,s.ballX.value+=((o.fanX??o.ball?.x??600)-s.ballX.value)*u,s.near.value+=((o.fanX!=null||o.replay?1:0)-s.near.value)*u}}function H_(i){F.tone=[],F.apron=[];let e=_=>(F.tone.push(_),_),t=F.FL=i.FL,n=F.FW=i.FW;fs=new Lt,fs.colorSpace=Ye,fs.anisotropy=8,fs.flipY=!1;let{fNorm:s,fRough:r}=(()=>{let y=document.createElement("canvas"),p=document.createElement("canvas");y.width=y.height=p.width=p.height=128;let S=y.getContext("2d"),D=p.getContext("2d"),b=S.createImageData(128,128),T=D.createImageData(128,128);for(let G=0;G<128;G++)for(let P=0;P<128;P++){let L=(G*128+P)*4,U=Math.sin(P*12.7+G*31.1)*43758.5453,O=U-Math.floor(U),W=Math.sin(P*27.3+G*11.9)*19371.13,k=W-Math.floor(W),K=(O-.5)*72,V=(k-.5)*72;b.data[L]=128+K,b.data[L+1]=128+V,b.data[L+2]=245,b.data[L+3]=255;let q=Math.round(182+(O-.5)*46+(P%16<8?-12:12));T.data[L]=T.data[L+1]=T.data[L+2]=q,T.data[L+3]=255}S.putImageData(b,0,0),D.putImageData(T,0,0);let A=new Bt(y),N=new Bt(p);return A.wrapS=A.wrapT=N.wrapS=N.wrapT=dn,A.repeat.set(34,18),N.repeat.set(34,18),{fNorm:A,fRough:N}})(),a=new jt(t,n+24);a.rotateX(-Math.PI/2);let o=a.attributes.uv,c=a.attributes.position;for(let _=0;_<o.count;_++){let y=c.getX(_)+t/2,p=c.getZ(_)+(n+24)/2;o.setXY(_,p/(n+24),y/t)}ya=new Ce(a,new yt({map:fs,normalMap:s,normalScale:new Ue(.35,.35),roughnessMap:r,roughness:.88,metalness:.02,envMapIntensity:.45})),ya.position.set(t/2,0,n/2),ya.receiveShadow=!0,Le.add(ya);{let _=new yt({color:1782564,roughness:.92,metalness:0});F.apron.push(_);for(let y of[-22,n+22]){let p=new Ce(new jt(t+60,24).rotateX(-Math.PI/2),_);p.position.set(t/2,-.08,y),p.receiveShadow=!0,Le.add(p)}}{let _=document.createElement("canvas");_.width=64,_.height=32;let y=_.getContext("2d"),p=y.createRadialGradient(32,16,3,32,16,30);p.addColorStop(0,"rgba(22,16,10,.62)"),p.addColorStop(.55,"rgba(28,22,14,.36)"),p.addColorStop(1,"rgba(22,16,10,0)"),y.fillStyle=p,y.fillRect(0,0,64,32);let S=new Bt(_);S.colorSpace=Ye;let D=new lt({map:S,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),b=new jt(14,5.5);b.rotateX(-Math.PI/2),F._scuffs=[],F._scI=0;for(let T=0;T<(St?28:56);T++){let A=new Ce(b,D);A.visible=!1,A.position.y=.16,Le.add(A),F._scuffs.push(A)}F.addScuff=(T,A,N,G)=>{if(!F._scuffs||!F._scuffs.length)return;let P=F._scuffs[F._scI++%F._scuffs.length];P.visible=!0,P.position.set(T,.16,A),P.rotation.y=-N;let L=G?1.55:.88;P.scale.set(L,1,G?1.2:.85)},F.clearScuffs=()=>{F._scuffs&&F._scuffs.forEach(T=>T.visible=!1),F._scI=0}}let l=document.createElement("canvas");l.width=l.height=256;{let _=l.getContext("2d");_.fillStyle="#262b3a",_.fillRect(0,0,256,256);for(let y=0;y<2600;y++){let p=30+Math.random()*26|0;_.fillStyle="rgb("+p+","+(p+4)+","+(p+14)+")",_.fillRect(Math.random()*256,Math.random()*256,2,2)}_.strokeStyle="rgba(255,210,58,.25)",_.lineWidth=3,_.setLineDash([22,18]),_.beginPath(),_.moveTo(0,128),_.lineTo(256,128),_.stroke()}let h=new Bt(l);h.colorSpace=Ye,h.wrapS=h.wrapT=dn,h.repeat.set(70,70),h.anisotropy=4;let u=new Ce(new jt(6e3,6e3).rotateX(-Math.PI/2),e(new yt({map:h,roughness:1})));u.position.set(t/2,-.6,n/2),u.receiveShadow=!0,Le.add(u);{let _=new yt({color:5660794,roughness:.6,metalness:.4}),y=new lt({color:8227496,transparent:!0,opacity:.07,side:Xt,depthWrite:!1}),p=document.createElement("canvas");p.width=p.height=64;{let A=p.getContext("2d"),N=A.createRadialGradient(32,32,2,32,32,32);N.addColorStop(0,"rgba(255,250,225,1)"),N.addColorStop(.35,"rgba(255,240,190,.42)"),N.addColorStop(1,"rgba(255,240,190,0)"),A.fillStyle=N,A.fillRect(0,0,64,64)}let S=new Bt(p);S.colorSpace=Ye;let D=new lt({color:16773840,transparent:!0,opacity:St?.04:.065,blending:Ws,depthWrite:!1,side:Xt}),b=new Or({map:S,color:16774358,transparent:!0,opacity:.82,blending:Ws,depthWrite:!1});F.beamMat=D,F.glowMat=b;let T=(A,N,G,P)=>{let L=new Ce(new gt(4,126,4),_);L.position.set(A,63,N),Le.add(L);let U=new Ce(new gt(24,6,10),new lt({color:16774876}));U.position.set(A,127,N),Le.add(U);let O=new Ko(b);O.position.set(A,127,N),O.scale.set(68,68,1),Le.add(O);let W=new Ce(new na(84,210,12,1,!0),D),k=G-A,K=-127,V=P-N,q=Math.hypot(k,K,V)||1;W.position.set(A+k*.42,127+K*.42,N+V*.42),W.quaternion.setFromUnitVectors(new I(0,-1,0),new I(k/q,K/q,V/q)),Le.add(W)};for(let A of[-190,t+190]){let N=new Ce(new jt(n+160,26).rotateY(Math.PI/2),y);N.position.set(A,13,n/2),Le.add(N);for(let G=0;G<=8;G++){let P=new Ce(new gt(2,28,2),_);P.position.set(A,14,n/2-(n+160)/2+G*(n+160)/8),Le.add(P)}for(let G of[-34,n+34])T(A+(A<0?-26:26),G,A<0?180:t-180,n/2)}for(let A of[t*.32,t*.68])for(let N of[-92,n+92])T(A,N,A,n/2)}{let _=(L,U=1,O=1)=>{let W=document.createElement("canvas");W.width=128,W.height=128,L(W.getContext("2d"),128);let k=new Bt(W);return k.colorSpace=Ye,k.wrapS=k.wrapT=dn,k.repeat.set(U,O),k},y=_((L,U)=>{L.fillStyle="#ccc",L.fillRect(0,0,U,U);for(let O=0;O<U;O+=8)L.fillStyle="#eee",L.fillRect(O,0,3,U),L.fillStyle="#888",L.fillRect(O+4,0,3,U);L.fillStyle="rgba(0,0,0,.22)",L.fillRect(0,0,U,10),L.fillRect(0,U-10,U,10)},2,1),p=_((L,U)=>{L.fillStyle="#998c7e",L.fillRect(0,0,U,U);for(let O=0;O<24;O++)L.fillStyle=O%2?"#6e6052":"#b5a695",L.fillRect(O*5.5,0,3,U)},1,2),S=_((L,U)=>{L.fillStyle="#a8a2a6",L.fillRect(0,0,U,U),L.strokeStyle="#5a5258",L.lineWidth=3,L.strokeRect(2,2,U-4,U-4),L.beginPath(),L.moveTo(0,U/2),L.lineTo(U,U/2),L.stroke(),L.fillStyle="#d8d2d6";for(let O=12;O<U;O+=24)for(let W of[10,U/2-10,U/2+10,U-10])L.fillRect(O,W,4,4)},2,3),D=(L,U,O)=>_((W,k)=>{W.fillStyle=L,W.fillRect(0,0,k,k);for(let K=6;K<k-6;K+=16)for(let V=6;V<k-6;V+=16){let q=Math.sin(K*17.3+V*31.7)*9999,z=q-Math.floor(q);W.fillStyle=z>.64?U:z>.48?O:"rgba(8,14,26,.85)",W.fillRect(V,K,10,10)}},2,4),b=D("#241e38","#c882ff","#3fe8f5"),T=D("#1a335c","#ffe08a","#7eeeff"),A=(L,U=.75,O=.2,W=0,k=0,K=null)=>new yt({color:L,roughness:U,metalness:O,emissive:W,emissiveIntensity:k,map:K,envMapIntensity:.85}),N=(L,U=1)=>new lt({color:L,transparent:U<1,opacity:U}),G=(L,U,O,W,k,K,V,q,z=0,X=0)=>{let ne=new Ce(new gt(U,O,W),k);return ne.position.set(K,V,q),z&&(ne.rotation.y=z),X&&(ne.rotation.z=X),L.add(ne),ne},P=(L,U,O,W,k,K,V,q,z)=>{let X=new Ce(new os(U,O,W,k),K);return X.position.set(V,q,z),L.add(X),X};F.dGroups=[0,1,2,3,4].map(()=>{let L=new an;return L.visible=!1,Le.add(L),L}),F.dPulse=[];{let L=F.dGroups[0],U=A(15906089,.45,.4,0,0,S),O=A(2635338,.6,.45,0,0,S),W=N(16739130),k=[A(1684681,.62,.2,0,0,y),A(14703912,.65,.2,0,0,y),A(2575482,.65,.2,0,0,y),A(7782198,.62,.2,0,0,y)],K=(V,q,z)=>{G(L,12,175,12,U,V-20,88,q),G(L,12,175,12,U,V+20,88,q),G(L,56,12,12,O,V,122,q),G(L,56,12,12,O,V,172,q),G(L,14,12,155,U,V,180,q-z*48),G(L,16,18,16,O,V,168,q-z*102),F.dPulse.push({d:0,m:G(L,10,10,10,W,V,192,q-z*120)})};for(let V of[320,760,1080])K(V,-132,-1),K(V+90,n+132,1);for(let V of[-255,t+255])for(let q of[n*.25,n*.75])G(L,14,205,14,U,V,102,q-28),G(L,14,205,14,U,V,102,q+28),G(L,220,14,16,U,V+(V<0?60:-60),206,q);for(let V=0;V<5;V++){let q=160+V*220;G(L,104,38,40,k[V%4],q,78,-120),G(L,96,38,38,k[(V+1)%4],q+12,116,-122,.05),G(L,104,38,40,k[(V+2)%4],q+40,78,n+120),G(L,96,38,38,k[(V+3)%4],q+28,116,n+122,-.05)}}{let L=F.dGroups[1],U=A(5390384,.92,.02,0,0,p),O=A(2646319,.86,0),W=A(5015362,.86,0),k=A(5389612,.9,0,0,0,p),K=N(16770170),V=(q,z,X)=>{P(L,6*X,13*X,125*X,7,U,q,62*X,z),P(L,36*X,52*X,30*X,7,O,q,132*X,z),P(L,24*X,38*X,26*X,7,O,q+8*X,154*X,z-5*X);for(let ne=0;ne<4;ne++)G(L,5*X,38*X,5*X,W,q+(ne-1.5)*20*X,108*X,z+(ne%2?18:-18)*X)};for(let q=0;q<6;q++){let z=100+q*210;V(z,-126-q%2*18,1.12+q%3*.12),V(z+70,n+126+q%2*18,1.1+q%3*.14)}for(let q of[-235,t+235])for(let z of[40,n*.33,n*.67,n-40])V(q,z,1.25);for(let q=0;q<6;q++){let z=130+q*190;for(let X of[-92,n+92])P(L,2.8,3.4,78,6,k,z,39,X),F.dPulse.push({d:1,m:G(L,10,14,10,K,z,84,X)})}}{let L=F.dGroups[2],U=A(3877938,.55,.55,0,0,S),O=A(6696994,.7,.35,0,0,S),W=N(16734751),k=N(16761402),K=(V,q,z)=>{P(L,18,26,z,10,U,V,z/2,q),P(L,21,21,14,10,W,V,z*.68,q),F.dPulse.push({d:2,m:P(L,19,19,18,10,k,V,z+6,q)})};for(let V of[220,520,820,1080])for(let q of[-132,n+132])K(V,q,172),G(L,160,12,18,O,V,112,q),G(L,48,14,22,W,V,86,q+(q<0?16:-16));for(let V of[-250,t+250])K(V,n*.2,210),K(V,n*.5,245),K(V,n*.8,210),G(L,36,18,n+160,O,V,138,n/2),G(L,46,28,220,W,V+(V<0?38:-38),14,n/2)}{let L=F.dGroups[3],U=A(16777215,.8,.12,2365757,.35,b),O=A(2630461,.5,.55,0,0,S),W=N(12610559),k=N(1696752),K=N(16731558);for(let q of[160,440,720,1e3])G(L,10,162,10,O,q,81,-118),G(L,10,162,10,O,q,81,n+118),G(L,12,10,n+244,O,q,160,n/2),F.dPulse.push({d:3,m:G(L,5,5,n+180,q%280?k:W,q,153,n/2)});[[-255,n*.22,200,W],[-255,n*.78,225,k],[t+255,n*.22,225,k],[t+255,n*.78,200,K],[280,-148,185,K],[620,-148,205,k],[920,-148,195,W],[320,n+148,195,k],[660,n+148,210,K],[960,n+148,185,W]].forEach(([q,z,X,ne])=>{G(L,100,X,90,U,q,X/2,z),G(L,12,X*.55,14,ne,q+(q<0?52:q>t?-52:0),X*.6,z+(z<0?48:z>n?-48:0))})}{let L=F.dGroups[4],U=A(16777215,.22,.68,1652843,.42,T),O=A(2770808,.35,.55,0,0,S),W=N(16765498),k=N(5957887);[[-285,n*.12,265,90],[-295,n*.5,330,104],[-285,n*.88,255,90],[t+285,n*.12,255,90],[t+295,n*.5,330,104],[t+285,n*.88,265,90],[200,-165,220,88],[480,-172,265,96],[780,-168,245,92],[1050,-165,230,88],[240,n+165,235,88],[540,n+172,270,96],[840,n+168,245,92],[1080,n+165,225,88]].forEach(([V,q,z,X],ne)=>{G(L,X,z,X,U,V,z/2-10,q),G(L,X+6,8,X+6,ne%2?k:W,V,z-12,q);for(let ge=1;ge<=3;ge++)G(L,X+3,4,X+3,ge%2?W:k,V,z*(ge*.22),q);G(L,X*.45,18,X*.45,O,V,z,q)});for(let V of[180,600,1020])for(let q of[-92,n+92])P(L,3.5,4.5,82,8,O,V,41,q),F.dPulse.push({d:4,m:G(L,13,13,13,W,V,88,q)})}F.dGroups[0].visible=!0}let f=_=>{let y=document.createElement("canvas");y.width=1024,y.height=64;let p=y.getContext("2d");for(let D=0;D<8;D++)p.fillStyle=D%2?"#1c3f86":"#2450a6",p.fillRect(D*128,0,128,64),p.fillStyle="rgba(255,255,255,.1)",p.fillRect(D*128,0,128,7),p.fillStyle="rgba(6,12,40,.4)",p.fillRect(D*128,54,128,10),p.fillRect(D*128,0,3,64);p.font="italic 900 30px Impact,Arial Black,sans-serif",p.textAlign="center",p.textBaseline="middle",p.lineWidth=7,p.lineJoin="round",p.strokeStyle="#0c1b48";for(let D=0;D<4;D++){let b=D%2?"NO WAY OUT":"BACKLOT 7";p.fillStyle=D%2?"#ffffff":_,p.strokeText(b,128+D*256,31),p.fillText(b,128+D*256,31)}let S=new Bt(y);return S.colorSpace=Ye,S.wrapS=dn,S.repeat.set(2,1),S};[[-9,1688529,"#19c3d1"],[n+9,10747719,"#a3ff47"]].forEach(([_,y,p])=>{let S=new Ce(new gt(t,30,5),e(new yt({map:f(p),roughness:.9})));S.position.set(t/2,15,_+(_<0?-2.5:2.5)),S.receiveShadow=!0,S.castShadow=!St,Le.add(S);let D=new Ce(new gt(t,2.4,5.4),new lt({color:y}));D.position.set(t/2,30,_+(_<0?-2.5:2.5)),Le.add(D)}),F.endCaps=[0,t].map(_=>{let y=new Ce(new jt(90,n+68).rotateX(-Math.PI/2),new yt({color:2304056,roughness:1}));y.position.set(_+(_?45:-45),-.1,n/2),y.receiveShadow=!0,Le.add(y);let p=new Ce(new gt(4,.5,n+24),new lt({color:16777215}));return p.position.set(_+(_?2:-2),.3,n/2),Le.add(p),p});{let _=U=>{let O=document.createElement("canvas");O.width=O.height=4;let W=O.getContext("2d");W.fillStyle=U,W.fillRect(0,0,4,4);let k=new Bt(O);return k.colorSpace=Ye,k},y=["#33456f","#3f5486"].map(U=>e(new yt({map:_(U),roughness:1}))),p=St?4:7,S=Math.floor(t/(St?13:9)),D=new yt({color:6714516,roughness:.45,metalness:.55});F.fans=[];for(let U of[0,1])for(let O=0;O<p;O++){let W=U?n+48+O*(St?12:8):-48-O*(St?12:8),k=26+O*(St?10:7),K=new Ce(new gt(t+120,k,St?12:8),y[O%2]);if(K.position.set(t/2,k/2-1,W),Le.add(K),O===0){let V=new Ce(new gt(t+100,1.2,1.2),D);V.position.set(t/2,k+3.2,W+(U?-4:4)),Le.add(V)}for(let V=0;V<S;V++){if(V%22===0||Math.random()<.065)continue;let q=-50+(V+O%2*.5)*(t+100)/S,z=(Math.floor(V/11)+U)%3===0,X=O===1&&V%14===4?7:z&&V%2===0?U:Math.floor(Math.random()*7);F.fans.push({x:q,y:k-1,z:W,crew:z?1:Math.random()*.6,design:X,phase:Math.random()*6.28,size:(O>3?12:14)+Math.random()*4})}}for(let U of[0,1])for(let O=-10;O<t+10;O+=St?27:17)Math.random()<.16||F.fans.push({x:O+Math.random()*7,y:18.5+Math.random()*2,z:U?n+18+Math.random()*3:-18-Math.random()*3,crew:1,design:Math.random()<.62?U:Math.floor(Math.random()*7),phase:Math.random()*6.28,size:19+Math.random()*4});F.updateStands=B_(F.fans);let b=document.createElement("canvas");b.width=512,b.height=32;{let U=b.getContext("2d");U.fillStyle="#0a1020",U.fillRect(0,0,512,32),U.fillStyle="#a3ff47",U.fillRect(0,0,512,3),U.fillStyle="#19c3d1",U.fillRect(0,29,512,3),U.font='italic 900 18px Impact,"Arial Black",sans-serif',U.textAlign="center",U.textBaseline="middle",U.fillStyle="#ffffff",U.fillText("BACKLOT 7   \u2022   NIGHT LEAGUE   \u2022   NO FLAGS",256,17)}let T=new Bt(b);T.colorSpace=Ye,T.wrapS=dn,T.repeat.set(5,1);let A=new lt({map:T}),N=26+(p-1)*(St?10:7)+12,G=48+(p-1)*(St?12:8)+8;for(let U of[0,1]){let O=new Ce(new gt(t+110,7,2),A);O.position.set(t/2,N,U?n+G:-G),Le.add(O)}let P=new yt({color:16738842,emissive:16726784,emissiveIntensity:.28,roughness:.42,metalness:.05}),L=new yt({color:1119778,roughness:.85});for(let U of[100,t-100])for(let O of[2.5,n-2.5]){let W=new Ce(new gt(4.4,1.2,4.4),L);W.position.set(U,.6,O),Le.add(W);let k=new Ce(new gt(3.4,11.5,3.4),P);k.position.set(U,6.4,O),k.castShadow=!St,Le.add(k)}}{let _=new yt({color:1778228,roughness:.5,metalness:.55}),y=new lt({color:10747719}),p=document.createElement("canvas");p.width=512,p.height=192;let S=p.getContext("2d"),D=new Bt(p);D.colorSpace=Ye,F._jCtx=S,F._jTex=D,F._jKey="",F.drawJumbo=T=>{let A=F._jCtx;if(!A)return;let N=A.createLinearGradient(0,0,0,192);N.addColorStop(0,"#080d1c"),N.addColorStop(1,"#141f3a"),A.fillStyle=N,A.fillRect(0,0,512,192),A.fillStyle="#a3ff47",A.fillRect(0,0,512,10),A.fillStyle="#19c3d1",A.fillRect(0,182,512,10),A.textAlign="center",A.textBaseline="middle",T?(A.fillStyle=T.c0||"#a3ff47",A.fillRect(14,22,196,68),A.fillStyle=T.c1||"#19c3d1",A.fillRect(302,22,196,68),A.fillStyle="#090d18",A.fillRect(156,22,54,68),A.fillRect(302,22,54,68),A.font='italic 900 22px Impact,"Arial Black",sans-serif',A.fillStyle="#080c16",A.fillText((T.n0||"HOME").slice(0,10),84,56),A.fillText((T.n1||"AWAY").slice(0,10),428,56),A.font='italic 900 44px Impact,"Arial Black",sans-serif',A.fillStyle="#ffffff",A.fillText(""+T.s0,183,57),A.fillText(""+T.s1,329,57),A.font='italic 900 26px Impact,"Arial Black",sans-serif',A.fillStyle="#ffd23a",A.fillText("VS",256,56),A.font='900 26px "Arial Black",sans-serif',A.fillStyle="#ffffff",A.fillText((T.q||"Q1")+"   "+(T.cl||""),256,122),A.font='900 22px "Arial Black",sans-serif',A.fillStyle="#a3ff47",A.fillText(T.dn||"BACKLOT 7  \u2022  LIVE",256,158)):(A.font='italic 900 66px Impact,"Arial Black",sans-serif',A.fillStyle="#ffffff",A.fillText("BACKLOT 7",256,74),A.font='900 30px "Arial Black",sans-serif',A.fillStyle="#a3ff47",A.fillText("NIGHT LEAGUE  \u2022  LIVE",256,140)),F._jTex.needsUpdate=!0},F.drawJumbo(null);let b=(T,A)=>{let N=new an;N.position.set(T,0,n/2);for(let U of[-64,64]){let O=new Ce(new gt(8,108,8),_);O.position.set(0,54,U),N.add(O)}let G=new Ce(new gt(10,74,176),_);G.position.set(0,136,0),N.add(G);let P=new Ce(new gt(12,3.5,180),y);P.position.set(0,174,0),N.add(P);let L=new Ce(new jt(164,62),new lt({map:D}));L.position.set(A*5.6,136,0),L.rotation.y=A>0?Math.PI/2:-Math.PI/2,N.add(L),Le.add(N)};b(-138,1),b(t+138,-1)}{let _=new yt({color:16765498,roughness:.35,metalness:.2});for(let y of[-34,t+34]){let p=y<0?1:-1,S=(D,b,T,A,N,G)=>{let P=new Ce(new gt(D,b,T),_);P.position.set(G??y,A,N),P.castShadow=!St,Le.add(P)};S(4,6,10,3,n/2),S(3,36,3,18,n/2),S(8,3,3,36,n/2,y-p*-0),S(3,3,63,38,n/2),S(2.4,76,2.4,76,n/2-30),S(2.4,76,2.4,76,n/2+30)}}let m=_=>{let y=new Ce(new jt(2.6,n).rotateX(-Math.PI/2),new lt({color:_,transparent:!0,opacity:.9,depthWrite:!1}));return y.position.y=.25,Le.add(y),y};if(Vl=m(1688529),Gl=m(15138618),!St){let y=new Float32Array(420),p=new Float32Array(420);for(let N=0;N<140;N++)y[N*3]=Math.random()*t,y[N*3+1]=8+Math.random()*115,y[N*3+2]=-40+Math.random()*(n+80),p[N*3]=Math.random()*6.28,p[N*3+1]=.6+Math.random()*.9,p[N*3+2]=Math.random();let S=new At;S.setAttribute("position",new rt(y,3));let D=document.createElement("canvas");D.width=D.height=32;{let N=D.getContext("2d"),G=N.createRadialGradient(16,16,1,16,16,15);G.addColorStop(0,"rgba(255,255,255,1)"),G.addColorStop(.45,"rgba(255,255,255,.45)"),G.addColorStop(1,"rgba(255,255,255,0)"),N.fillStyle=G,N.fillRect(0,0,32,32)}let b=new Bt(D);b.colorSpace=Ye;let T=new rs({map:b,size:5.5,color:10217727,transparent:!0,opacity:.48,blending:Ws,depthWrite:!1}),A=new nr(S,T);A.frustumCulled=!1,Le.add(A),F.atmo={pts:A,mat:T,pos:y,seed:p,N:140,cfg:[{col:10217727,sz:4.8,op:.38,vx:10,vy:-18,sw:6},{col:14090076,sz:6.2,op:.62,vx:4,vy:2,sw:14},{col:16743209,sz:6,op:.72,vx:6,vy:24,sw:12},{col:13138687,sz:5.2,op:.52,vx:-5,vy:5,sw:10},{col:16770186,sz:5.4,op:.46,vx:3,vy:4,sw:8}]}}{let _=document.createElement("canvas");_.width=_.height=64;let y=_.getContext("2d"),p=y.createRadialGradient(32,32,4,32,32,30);p.addColorStop(0,"rgba(0,0,0,.55)"),p.addColorStop(.6,"rgba(0,0,0,.22)"),p.addColorStop(1,"rgba(0,0,0,0)"),y.fillStyle=p,y.fillRect(0,0,64,64),F._shTex=new Bt(_),F._shMat=new lt({map:F._shTex,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1})}{let _=new ia(1,22,14),y=_.attributes.position;for(let D=0;D<y.count;D++){let b=y.getX(D),T=y.getY(D),A=y.getZ(D),N=Math.min(1,Math.abs(b)),G=1-N*N*.18;y.setXYZ(D,b,T*G,A*G)}_.computeVertexNormals(),Ae=new Ce(_,new yt({color:9325084,roughness:.44,metalness:.06,envMapIntensity:1.05})),Ae.scale.set(1.76,1.04,1.04),Ae.castShadow=!0,Le.add(Ae);let p=new lt({color:16316144}),S=new Ce(new gt(.64,.05,.07),p);S.position.y=.99,Ae.add(S);for(let D=-2;D<=2;D++){let b=new Ce(new gt(.055,.055,.26),p);b.position.set(D*.13,.985-Math.abs(D)*.008,0),Ae.add(b)}for(let D of[-.56,.56]){let b=new Ce(new os(.76,.76,.11,16,1,!0),p);b.rotation.z=Math.PI/2,b.position.x=D,Ae.add(b)}}yi=new Ce(new jt(14,14).rotateX(-Math.PI/2),new lt({map:F._shTex,transparent:!0,opacity:.65,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2})),yi.position.y=.24,Le.add(yi),F._stageData=i.stage;let x=new xa,v=(_,y)=>{let p={scene:_.scene,run:_.animations[0],rest:{},clips:{}};_.scene.traverse(b=>{if(b.isBone&&(p.rest[b.name]=b.quaternion.clone()),b.isMesh&&(b.castShadow=!0,b.frustumCulled=!1,b.material&&(b.material.metalness=.14,b.material.roughness=.62,b.material.envMapIntensity=1.08,p.tex=b.material.map),b.isSkinnedMesh))try{X_(p,b,y)}catch{}}),_.scene.updateMatrixWorld(!0);let S=0,D=1e9;return _.scene.traverse(b=>{if(b.isBone){let T=b.getWorldPosition(new I).y;b.name==="head_end"&&(S=T,p.heY=b.position.y),/ToeBase/.test(b.name)&&(D=Math.min(D,T)),b.name==="Hips"&&(p.hipY=b.position.y,p.hipP=b.position.clone())}}),p.h=Math.max(.5,S-D),p};Kl=i.gear||null,i.detail&&i.detail.forEach((_,y)=>{let p=new Image,S=Gf[y]=new Lt(p);S.flipY=!1,S.anisotropy=4,p.onload=()=>{S.needsUpdate=!0},p.src="data:image/webp;base64,"+_});let g=i.bodies||[i.base],d=i.bodies?1:0,E=g.length+Object.keys(i.clips).length,M=()=>{if(--E>0)return;let _=Dt[d];if(!_){F.failed=!0;return}Vi.run=_.run;for(let y in Vi)_.clips[y]=Vi[y];Dt.forEach((y,p)=>{if(!(!y||y===_)){y.clips.run=y.run;for(let S in Vi)S!=="run"&&(y.clips[S]=U_(Vi[S],_,y))}}),F.loadedClips=Object.keys(Vi),F.ready=!0};g.forEach((_,y)=>x.parse(ms(_),"",p=>{Dt[y]=v(p,y),M()},p=>{Dt[y]=null,M()}));for(let _ in i.clips)x.parse(ms(i.clips[_]),"",y=>{let p=N_(y.animations[0]);Vi[_]=_==="throw"?F_(p):p,M()},y=>M())}var bf=[[.71,.74,.37,.35],[.77,.81,.36,.36],[.8,.81,.39,.37],[.73,.76,.43,.37],[.65,.71,.38,.37],[.76,.78,.39,.38],[.73,.82,.4,.39],[.67,.71,.36,.33],[.66,.69,.37,.39],[.74,.68,.39,.32]],mn=(i,e,t)=>{let n=Math.max(0,Math.min(1,(t-i)/(e-i)));return n*n*(3-2*n)};function z_(i,e,t){let n=e.geometry,s=n.attributes.position,r=n.attributes.skinIndex,a=n.attributes.skinWeight,o=e.skeleton,c=s.count,l=_=>o.bones.findIndex(y=>y.name===_),h=l("Head"),u=l("Hips"),f=l("Spine"),m=new Float32Array(c*2),x=new I,v=new I().setFromMatrixPosition(o.boneInverses[u].clone().invert()),g=1e9,d=-1e9;for(let _=0;_<c;_++)x.fromBufferAttribute(s,_).applyMatrix4(e.bindMatrix),g=Math.min(g,x.y),d=Math.max(d,x.y);let E=1.7/(d-g),M=(_,y,p)=>{if(p<=0)return;let S=[];for(let T=0;T<4;T++)S.push([r.getComponent(_,T),a.getComponent(_,T)*(1-p)]);S.sort((T,A)=>A[1]-T[1]),S[3]=[y,0];let D=0;for(let T=0;T<3;T++)D+=S[T][1];let b=D>0?(1-p)/D:0;for(let T=0;T<3;T++)S[T][1]*=b;S[3][1]=1-(S[0][1]+S[1][1]+S[2][1]),S.sort((T,A)=>A[1]-T[1]);for(let T=0;T<4;T++)r.setComponent(_,T,S[T][0]),a.setComponent(_,T,S[T][1])};for(let _=0;_<c;_++){x.fromBufferAttribute(s,_).applyMatrix4(e.bindMatrix);let y=Math.abs(x.x-v.x)*E,p=(x.y-g)*E,S=(v.z-x.z)*E,D=0,b=0;for(let T=0;T<4;T++)r.getComponent(_,T)===h&&(b+=a.getComponent(_,T));if(b>.5&&(t===0?D=mn(.07,.17,y):t===1?D=mn(.09,.19,y):t===5?D=y>.07?mn(1.58,1.7,p)*1.2:0:t===7?D=Math.max(mn(.08,.21,y),mn(1.55,1.7,p)):t===8&&(D=Math.max(mn(.12,.3,y)*mn(1.36,1.46,p),y<.12?mn(1.56,1.66,p):0))),t===6&&y<.12&&p<1.02){let T=mn(.13,.21,S);M(_,u,T),m[2*_+1]=Math.pow(mn(.16,.85,S),1.3)*2.2}if(t===8&&p>1.08&&p<1.5&&b<.5){let T=Math.max(mn(.088,.108,S),mn(.235,.25,y)*mn(.055,.075,S)*(p>1.12?1:0));M(_,f,T),m[2*_+1]=T*mn(.1,.5,y)*1.5}m[2*_]=D}r.needsUpdate=a.needsUpdate=!0,n.setAttribute("flop",new rt(m,2))}var k_={6:"Hips",8:"Spine"},V_=[1,1,0,0,0,1,1,1,1,0],ar=new I,Sf=new Ne,G_=new We;function W_(i,e,t,n){if(!(i.mats.length&&i.mats[0].userData.kitU))return;i.blT=(i.blT==null?Math.random()*4:i.blT)-n,i.blT<-.17&&(i.blT=1.4+Math.random()*3.6);let r=/^(knock|bighit)/.test(e.clip),a=/^(rocked|stumble|fall|sitfall|getup|trip)/.test(e.clip),o=Math.max(i.blT<0?Math.sin(Math.min(1,-i.blT/.17)*Math.PI)*1.15:0,r?1.1:a?.42:0);i.lidv=(i.lidv||0)+(o-(i.lidv||0))*Math.min(1,n*38),F._lid!=null&&(i.lidv=F._lid);for(let l of i.mats)l.userData.kitU&&(l.userData.kitU.blink.value=i.lidv<.03?0:i.lidv);if(!V_[i.bi])return;let c=Math.min(.033,Math.max(.001,n));i.swT=(i.swT||0)+c,i.sk3||(i.sk3=[],i.o.traverse(l=>{l.isSkinnedMesh&&i.sk3.push(l)})),i.root.updateMatrixWorld(!0);for(let l of["Head",k_[i.bi]]){let h=l&&i.bn[l];if(!h)continue;let u=l==="Head",f=(i.soft=i.soft||{})[l]||(i.soft[l]={p:new I,u:new I,x:new I,v:new I,cold:1});ar.setFromMatrixPosition(h.matrixWorld),u&&ar.addScaledVector(_i.setFromMatrixColumn(h.matrixWorld,1).normalize(),4),(f.cold||t.repReset||ar.distanceToSquared(f.p)>900)&&(f.p.copy(ar),f.u.set(0,0,0),f.x.set(0,0,0),f.v.set(0,0,0),f.cold=0),Jn.copy(ar).sub(f.p).divideScalar(c),f.p.copy(ar),La.copy(Jn).sub(f.u),f.u.copy(Jn);let m=u?260:i.bi===6?46:120,x=u?11:i.bi===6?5.5:9,v=u?2.6:i.bi===6?4.2:3;f.v.addScaledVector(La,u?-.55:-.5).addScaledVector(f.x,-m*c).multiplyScalar(Math.exp(-x*c)),f.v.y-=0,f.x.addScaledVector(f.v,c);let g=f.x.length();g>v&&(f.x.multiplyScalar(v/g),f.v.multiplyScalar(.6)),vi.copy(f.x);let d=Math.min(1,(e.speed||0)/140);i.bi===6&&!u&&(Zn.setFromMatrixColumn(h.matrixWorld,0).normalize(),vi.addScaledVector(Zn,Math.sin(i.swT*(2.1+d*5)+i.ph)*(1.5+d*.6)),vi.y+=.3+Math.sin(i.swT*1.3)*.25),i.bi===8&&!u&&(vi.y+=Math.sin(i.swT*(3+d*15)+i.ph)*(.75+d*1.1));let E=i.sk3[0],M=E.skeleton.bones.indexOf(h);Sf.copy(h.matrixWorld).multiply(E.skeleton.boneInverses[M]).multiply(E.bindMatrix),vi.applyMatrix3(G_.setFromMatrix4(Sf).invert());for(let _ of i.mats)_.userData.kitU&&_.userData.kitU[u?"swH":"swB"].value.copy(vi)}}function X_(i,e,t){z_(i,e,t);let n=e.geometry,s=n.attributes.position,r=n.attributes.skinIndex,a=n.attributes.skinWeight,o=e.skeleton;if(!s||!r||!a||!o)return;let c=i.R={},l=i.F={},h=new I,u=new Int16Array(s.count),f=new Float32Array(s.count);for(let P=0;P<s.count;P++){let L=0,U=-1;for(let k=0;k<4;k++){let K=a.getComponent(P,k);K>U&&(U=K,L=r.getComponent(P,k))}let O=o.bones[L];if(!O){u[P]=-1;continue}let W=O.name;h.fromBufferAttribute(s,P).applyMatrix4(e.bindMatrix),h.applyMatrix4(o.boneInverses[L]),u[P]=L,f[P]=h.y,!(U<.5)&&(c[W]=c[W]||[]).push(h.x,h.y,h.z)}let m={};o.bones.forEach(P=>{let L=P.children.find(U=>U.isBone);m[P.name]=L?Math.max(1,L.position.y):10}),i.geo={uv:n.attributes.uv,idx:n.index,vb:u,vy:f,names:o.bones.map(P=>P.name),len:m},o.bones.forEach((P,L)=>{let U=new Ne().multiplyMatrices(o.boneInverses[L],e.bindMatrix);l[P.name]=new I(0,0,1).transformDirection(U)});let x=new Float32Array(s.count*2),v=new Float32Array(s.count*3),g=P=>new I().setFromMatrixPosition(o.boneInverses[o.bones.findIndex(L=>L.name===P)].clone().invert()),d=["Left","Right"].map(P=>g(P+"Arm")),E=["Left","Right"].map(P=>g(P+"ForeArm")),M=["Left","Right"].map(P=>g(P+"Hand")),_=d[0].clone().lerp(d[1],.5),y=_.y-g("Hips").y,p=Math.min(y*.94,d[0].distanceTo(d[1])*.75),S=bf[t]||bf[1],D=new I;for(let P=0;P<s.count;P++){let L=i.geo.names[u[P]]||"";h.fromBufferAttribute(s,P).applyMatrix4(e.bindMatrix);let U=(h.z-_.z)/y-(t===9?.065:0),O=U<0?1:0,W=(h.x-_.x)/p,k=(h.y-_.y)/y+S[2+O];if(v[3*P]=W*(1+(t===3?.23:.18)*Math.min(.25,W*W))/S[O],v[3*P+1]=(k-(O?.055:.12)*W*W)*(O?1.44:1.32)/S[O],v[3*P+2]=U,!/^(Left|Right)(ForeArm|Arm|Hand)/.test(L))continue;let K=L.startsWith("Right")?1:0,V=(X,ne)=>(D.subVectors(ne,X),(h.dot(D)-X.dot(D))/D.lengthSq()),q=V(d[K],E[K]),z=V(E[K],M[K]);x[2*P+K]=q+z<1?Math.min(1,q):Math.max(1,1+z)}n.setAttribute("armCoord",new rt(x,2)),n.setAttribute("bib",new rt(v,3));let b=m.RightForeArm||10,T=Ca(i,"RightForeArm",b*.18,b*.78,.9,b*.24);i.faRatio=Math.max(.16,Math.min(.44,T.r/b));let A=o.bones.findIndex(P=>P.name==="RightHand"),N=o.bones.findIndex(P=>P.name==="LeftHand"),G=o.bones.find(P=>P.name==="Hips");if(A>=0&&N>=0&&G){let P=new I;G.getWorldPosition(P);let L=(U,O)=>{let W=o.boneInverses[U],k=new Ne().multiplyMatrices(W,e.bindMatrix),K=k.clone().invert(),V=new I;o.bones[U].getWorldPosition(V);let q=new I(P.x-V.x,0,0);q.lengthSq()<1e-5&&q.set(O?1:-1,0,0),q.normalize();let z=q.clone().transformDirection(k);z.y=0,z.lengthSq()<1e-5&&z.set(O?-1:1,0,0),z.normalize();let X=new I(0,1,0).cross(z).normalize();O?i.palmR=z.clone():i.palmL=z.clone();let ne=1,ge=0,fe=0,ee=0,te=new I;for(let ve=0;ve<s.count;ve++){let C=0;for(let w=0;w<4;w++)r.getComponent(ve,w)===U&&(C+=a.getComponent(ve,w));C<.35||(te.fromBufferAttribute(s,ve).applyMatrix4(k),te.y>ne&&(ne=te.y),te.y>0&&te.y<ne*.5&&(ge+=te.x,fe+=te.z,ee++))}let j=ee?ge/ee:0,ae=ee?fe/ee:0,B=ne*.38,ke=ne*.64,ye=new Float32Array(s.count*3),Se=new I,le=new I,et=(ve,C,w)=>{let Z=ve.x-j,ie=ve.y-C,se=ve.z-ae,re=Z*z.x+se*z.z,xe=Z*X.x+se*X.z,ce=Math.cos(w),de=Math.sin(w),Ee=ie*ce-re*de,Pe=ie*de+re*ce;ve.set(j+z.x*Pe+X.x*xe,C+Ee,ae+z.z*Pe+X.z*xe)};for(let ve=0;ve<s.count;ve++){let C=0;for(let xe=0;xe<4;xe++)r.getComponent(ve,xe)===U&&(C+=a.getComponent(ve,xe));if(C<.05||(Se.fromBufferAttribute(s,ve),le.copy(Se).applyMatrix4(k),le.y<=B))continue;let w=Math.min(1,(le.y-B)/(ne-B)),Z=le.x-j,ie=le.z-ae,se=Z*X.x+ie*X.z,re=se*.34*w;if(le.x-=X.x*re,le.z-=X.z*re,le.y>ke){let xe=Math.min(1,(le.y-ke)/(ne-ke));et(le,ke,.96*(.35+.65*xe))}et(le,B,.78*(.25+.75*w)),le.applyMatrix4(K),ye[ve*3]=(le.x-Se.x)*C,ye[ve*3+1]=(le.y-Se.y)*C,ye[ve*3+2]=(le.z-Se.z)*C}return new _t(ye,3)};n.morphTargetsRelative=!0,n.morphAttributes.position=[L(A,!0),L(N,!1)],e.updateMorphTargets()}}function Ca(i,e,t,n,s,r){let a=i.R&&i.R[e],o={cx:0,cz:0,r,n:0,y0:t,y1:n};if(!a)return o;let c=[],l=[];for(let f=0;f<a.length;f+=3)a[f+1]>=t&&a[f+1]<=n&&(c.push(a[f]),l.push(a[f+2]));if(c.length<8)return o;let h=f=>{let m=f.slice().sort((x,v)=>x-v);return(m[Math.floor(m.length*.08)]+m[Math.floor(m.length*.92)])/2};o.cx=h(c),o.cz=h(l);let u=c.map((f,m)=>Math.hypot(f-o.cx,l[m]-o.cz)).sort((f,m)=>f-m);return o.r=u[Math.floor((u.length-1)*s)],o.n=c.length,o}function q_(i,e){if(i.rm&&i.rm.N===e)return i.rm;let t=i.geo;if(!t||!t.uv)return null;let n=new Uint8Array(e*e),s=new Uint8Array(e*e),r=t.uv,a=t.idx,o=(a?a.count:r.count)/3,c=i.tex&&i.tex.flipY,l=d=>{let E=t.names[t.vb[d]]||"",M=t.vy[d]/(t.len[E]||10),_=0;return E==="Hips"||E==="LeftUpLeg"||E==="RightUpLeg"?_=1:/Foot|ToeBase/.test(E)?_=E[0]==="L"?2:3:E==="LeftForeArm"?_=4:E==="RightForeArm"?_=5:E==="LeftArm"?_=6:E==="RightArm"?_=7:E==="LeftLeg"?_=8:E==="RightLeg"&&(_=9),[_,Math.max(0,Math.min(255,Math.round(M*200)))]};for(let d=0;d<o;d++){let E=a?a.getX(d*3):d*3,M=a?a.getX(d*3+1):d*3+1,_=a?a.getX(d*3+2):d*3+2,y=l(E),p=l(M),S=l(_),D=y[0]===p[0]||y[0]===S[0]?y[0]:p[0]===S[0]?p[0]:0;if(!D)continue;let b=V=>(c?1-V:V)*e,T=r.getX(E)*e,A=b(r.getY(E)),N=r.getX(M)*e,G=b(r.getY(M)),P=r.getX(_)*e,L=b(r.getY(_)),U=(G-L)*(T-P)+(P-N)*(A-L);if(Math.abs(U)<1e-6)continue;let O=Math.max(0,Math.floor(Math.min(T,N,P))-1),W=Math.min(e-1,Math.ceil(Math.max(T,N,P))+1),k=Math.max(0,Math.floor(Math.min(A,G,L))-1),K=Math.min(e-1,Math.ceil(Math.max(A,G,L))+1);for(let V=k;V<=K;V++)for(let q=O;q<=W;q++){let z=q+.5,X=V+.5,ne=((G-L)*(z-P)+(P-N)*(X-L))/U,ge=((L-A)*(z-P)+(T-P)*(X-L))/U,fe=1-ne-ge,ee=-.6/Math.sqrt(Math.abs(U));if(ne<ee*8||ge<ee*8||fe<ee*8)continue;let te=V*e+q;n[te]=D,s[te]=Math.max(0,Math.min(255,ne*y[1]+ge*p[1]+fe*S[1]))}}let h=i.tex.image,u=document.createElement("canvas");u.width=u.height=e;let f=u.getContext("2d",{willReadFrequently:!0});f.drawImage(h,0,0,e,e);let m=f.getImageData(0,0,e,e).data,x=new Float64Array(10),v=new Float64Array(10);for(let d=0;d<e*e;d++){let E=n[d];if(!E)continue;let M=m[d*4],_=m[d*4+1],y=m[d*4+2],p=Math.max(M,_,y),S=Math.min(M,_,y);E<=3&&!((p-S)/(p||1)<.32||p<72)||(x[E]+=p,v[E]++)}let g=[];for(let d=0;d<10;d++)g[d]=v[d]?Math.max(24,x[d]/v[d]):60;return i.rm={N:e,reg:n,vv:s,avg:g}}function Y_(i){if(i.hf!==void 0)return i.hf;let e=i.R&&i.R.Head;if(!e||e.length<90)return i.hf=null;let t=e.length/3,n=[];for(let d=0;d<t;d++)n.push(e[d*3+1]);n.sort((d,E)=>d-E);let s=d=>n[Math.floor((t-1)*d)],r=(d,E,M,_,y)=>{let p=[];for(let S=0;S<t;S++){let D=e[S*3+1];D>=E&&D<=M&&(!y||y(e[S*3]))&&p.push(e[S*3+d])}return p.sort((S,D)=>S-D),p.length<6?null:[p[Math.floor((p.length-1)*_)],p[Math.floor((p.length-1)*(1-_))]]},a=i.heY||0;(!(a>0)||s(.5)>a*1.25||s(.2)>a)&&(a=s(.93));let o=s(.06),c=Math.max(6,a-o),l=r(0,o+c*.2,o+c*.5,.1)||[-8,8],h=(l[0]+l[1])/2,u=(l[1]-l[0])/2*1.1,f=d=>Math.abs(d-h)<u*1.15,m=r(2,a-c*.4,a-c*.08,.06,f)||r(2,o,a,.1,f)||[-8,8],x=r(0,a-c*.4,a-c*.08,.06,f)||l,v=(m[0]+m[1])/2,g=Math.max(4,((m[1]-m[0])/2+(x[1]-x[0])/2)/2);return i.hf={cx:h,cz:v,R:g,rx:(x[1]-x[0])/2,rz:(m[1]-m[0])/2,top:a,lo:o,H:c}}var kf=i=>i?(i.shorts?"S"+i.shorts.c:"")+(i.shoes?"F"+i.shoes.c:"")+(i.sleeve?"A"+i.sleeve.c+(i.sleeve.side==null?2:i.sleeve.side)+(i.sleeve.full?1:0):"")+(i.legs?"L"+i.legs.c+(i.legs.side==null?2:i.legs.side):""):"",cr;function Z_(){if(cr)return cr;let i=document.createElement("canvas");i.width=2560,i.height=384;let e=i.getContext("2d");e.scale(2,2);let t=["M48 32H80L94 46V146L80 160H48L34 146V46Z","M38 51L61 32H67V160M36 160H92","M34 55V46L48 32H80L94 46V78L34 118V160H94","M34 32H80L94 46V80L78 96H49M78 96L94 112V146L80 160H34","M45 32L32 94V109H97M83 32V160","M94 32H34V92H80L94 106V146L80 160H34","M89 32H48L34 46V146L48 160H80L94 146V109L80 95H34","M33 47V32H95V52L53 160","M48 32H80L94 46V82L80 96H48L34 82V46ZM48 96L34 110V146L48 160H80L94 146V110L80 96","M39 160H80L94 146V46L80 32H48L34 46V83L48 97H94"];e.lineJoin="bevel",e.lineCap="square";let n=e.createLinearGradient(0,16,0,176);return n.addColorStop(0,"#ffffff"),n.addColorStop(.58,"#f9fcff"),n.addColorStop(1,"#c3d6e8"),t.forEach(s=>{let r=new Path2D(s);for(let[a,o,c]of[[51,"#050b20",5],[48,"#101931",0],[35,"#7592ae",0],[29,n,0]])e.save(),e.translate(0,c),e.strokeStyle=o,e.lineWidth=a,e.stroke(r),e.restore();e.translate(128,0)}),cr=new Bt(i),cr.colorSpace=Ye,cr.anisotropy=4,cr}var Kl=null,Ef={},Tf=new Map,Ol=null;function K_(i,e,t){let n=i+e+t,s=Tf.get(n);if(s)return s;let r=Ef[i];if(!r){let l=Kl[i],h=l.map(v=>new Int16Array(ms(v[0]))),u=l.map(v=>new Int8Array(ms(v[1]))),f=h[0].length+h[1].length,m=new Float32Array(f),x=new Float32Array(f);for(let v=0,g=0;v<2;g+=h[v].length,v++)for(let d=0;d<h[v].length;d++)m[g+d]=h[v][d]/1e4,x[g+d]=u[v][d]/127;r=Ef[i]={p:new rt(m,3),r:new rt(x,3),n:f,cut:h[0].length}}let a=new Float32Array(r.n),o=new Te(e),c=new Te(t);for(let l=0;l<r.n;l+=3){let h=l<r.cut?o:c;a[l]=h.r,a[l+1]=h.g,a[l+2]=h.b}return s=new At,s.setAttribute("position",r.p),s.setAttribute("normal",r.r),s.setAttribute("color",new rt(a,3)),Tf.set(n,s),s}var wf=i=>{let e=Gi(i.length===4?"#"+i[1]+i[1]+i[2]+i[2]+i[3]+i[3]:i);return e[0]*.3+e[1]*.6+e[2]*.1};function J_(i,e){if(i.gear&&i.gear.forEach(f=>{f.parent&&f.parent.remove(f)}),i.gear=[],!e||!Kl)return;let t=Dt[i.bi],n=i.bn,s=e.kit||{};Ol||(Ol=new yt({vertexColors:!0,roughness:.74,metalness:0,side:Xt}));let r=f=>{let m=wf(f),x=[s.c3||"#ffffff",s.c2||"#14161c"];return Math.abs(wf(x[0])-m)>70?x[0]:x[1]},a=new I,o=new I,c=new I,l=new Ne,h=(f,m,x,v,g,d,E,M,_,y,p)=>{let S=new Ce(K_(m,x,r(x)),Ol);return S.position.set(v,g,d),S.scale.set(E,M,_),c.copy(p||c.set(0,1,0)).normalize(),o.copy(y||o.set(0,0,1)),o.addScaledVector(c,-o.dot(c)).normalize(),a.crossVectors(c,o),l.makeBasis(a,c,o),S.quaternion.setFromRotationMatrix(l),S.castShadow=!0,f.add(S),i.gear.push(S),S},u=(f,m,x)=>{let v=n[f+m],g=n[f+x];return v&&g?{bone:v,L:g.position.y,n:f+m,f:t.F&&t.F[f+m]||new I(0,0,1)}:null};if(["Left","Right"].forEach((f,m)=>{let x=d=>d&&(d.side==null||d.side===2||d.side===m),v=u(f,"ForeArm","Hand"),g=u(f,"Arm","ForeArm");if(v&&x(e.band)){let d=Ca(t,v.n,v.L*.66,v.L*.94,.84,4);h(v.bone,"wrist",e.band.c,d.cx,v.L*.8,d.cz,d.r*1.04,v.L*.21,d.r*1.04,v.f)}if(v&&x(e.elbow)){let d=Ca(t,v.n,-v.L*.08,v.L*.2,.8,5);h(v.bone,"elbow",e.elbow.c,d.cx,v.L*.05,d.cz,d.r*1.06,v.L*.42,d.r*1.06,v.f)}if(g&&e.pads){let d=Ca(t,g.n,-4,g.L*.3,.8,7),E=Math.min(d.r,g.L*(i.bi===2?.54:.46)),M=new I(0,1,0).cross(g.f).multiplyScalar(m?1:-1).normalize();h(g.bone,"pad",e.pads.c,d.cx+M.x*E*.22,g.L*.02,d.cz+M.z*E*.22,E*1.12,E*.92,E*1.2,g.f,M.multiplyScalar(.9).add(new I(0,-1,0)))}}),e.head&&n.Head){let f=Y_(t);if(f){let m=e.head.k,x=f.H,v=t.F&&t.F.Head||new I(0,0,1),g=(f.rx+f.R)/2,d=(f.rz+f.R)/2,[E,M,_]=[[.25,1.2,0],[.2,1.3,0],[.12,1.25,.02],0,[.2,1.3,0],[.22,1.3,0],[.75,1.25,.05],[.12,1.15,0],[.22,1.3,0],[.12,1.2,0]][i.bi]||[.1,1.15,0],y=f.cx-v.x*d*E,p=f.cz-v.z*d*E,S=f.top+x*_;if(m==="band")h(n.Head,"band",e.head.c,y,S-x*.3,p,g*1.04,f.R*1.03,d*M*1,v);else{let D=v.clone().multiplyScalar(m==="back"?-1:1);h(n.Head,"cap",e.head.c,y,S-x*.24,p,g*1.1,x*.24*1.25+1.5,d*M*1.04,D,new I(0,1,0).addScaledVector(v,-.12))}}}}var xi=(i,e)=>{let t=Math.sin(i*127.1+e*311.7)*43758.5453;return t-Math.floor(t)};function $_(i,e,t){if(i===1){let s=Math.floor(e/46),r=Math.floor(t/46),a=0;for(let o=-1;o<=1;o++)for(let c=-1;c<=1;c++){let l=(s+o+.5+(xi(s+o,r+c)-.5)*.7)*46,h=(r+c+.5+(xi(r+c+9,s+o)-.5)*.7)*46,u=46*(.2+.2*xi(s+o+3,r+c+5)),f=Math.hypot(e-l,t-h);f<u&&(a=Math.max(a,Math.min(1,(u-f)/3)))}return a}if(i===2){let n=Math.sin((t+22*Math.sin(e/43)+9*Math.sin(e/13))/10);return n>.35?Math.min(1,(n-.35)*5):0}if(i===3){let s=Math.floor(t/18),r=s%2*18/2,a=(Math.floor((e+r)/18)+.5)*18-r,o=(s+.5)*18,c=Math.hypot((e-a)/(18*.6),(t-o)/(18*.64));return c>.78?Math.min(1,(c-.78)*5)*.8:c<.35?-.25:0}if(i===4)return(.6*xi(Math.floor(e/2),Math.floor(t/9))+.4*xi(Math.floor(e/7),Math.floor(t/30)))*.75-.2;if(i===5){let n=(r,a,o)=>Math.sin(e/r+o+2.2*Math.sin(t/(a*1.7)+o))*Math.sin(t/a+o*1.3+2.2*Math.sin(e/(r*1.4))),s=n(31,27,0)+.6*n(17,19,2.1);return s>.42?Math.min(1,(s-.42)*7):s<-.62?-.35:0}if(i===6){let s=Math.floor(e/5),r=Math.floor(t/5),a=xi(s,r);return a>.8?.95:a<.12?-.6:0}if(i===7){let s=Math.floor(e/24),r=Math.floor(t/24),a=r%2*24/2,o=(Math.floor((e+a)/24)+.5)*24-a,c=(r+.5)*24,l=Math.hypot(e-o,t-c);return l<24*.26?Math.min(1,(24*.26-l)/2):0}if(i===8){let s=Math.floor(e/70),r=Math.floor(t/70),a=0;for(let o=-1;o<=1;o++)for(let c=-1;c<=1;c++){let l=xi(s+o+11,r+c+4);if(l<.45)continue;let h=(s+o+.5+(xi(s+o,r+c)-.5)*.8)*70,u=(r+c+.5+(xi(r+c+9,s+o)-.5)*.8)*70,f=Math.atan2(t-u,e-h),m=70*(.22+.14*l)*(1+.35*Math.sin(f*5+l*9)+.2*Math.sin(f*9+l*5)),x=Math.hypot(e-h,t-u);x<m&&(a=Math.max(a,Math.min(1,(m-x)/3)))}return a}return 0}var Af=new Map;function Rf(i,e){let t=i+"_"+e,n=Af.get(t);if(n)return n;n=new Float32Array(e*e);let s=1024/e;for(let r=0;r<e;r++)for(let a=0;a<e;a++)n[r*e+a]=$_(i,a*s,r*s);return Af.set(t,n),n}function Gi(i){let e=parseInt(i.replace("#",""),16);return[e>>16&255,e>>8&255,e&255]}function j_(i,e,t,n,s,r,a,o){n=n||0,r=r||0;let c=kf(o),l=i+e+t+n+(s||"")+r+(a||"")+c;if(gi.has(l)){let T=gi.get(l);return gi.delete(l),gi.set(l,T),T}let h=Dt[i].tex;if(gi.size>44){let T=gi.keys().next().value;gi.get(T).dispose(),gi.delete(T)}let u=h.image,f=St?512:1024,m=document.createElement("canvas");m.width=m.height=f;let x=m.getContext("2d",{willReadFrequently:!0});x.drawImage(u,0,0,f,f);let v=x.getImageData(0,0,f,f),g=v.data,d=Gi(e),E=Gi(t),M=Gi(s||"#0a0c14"),_=Gi(a||"#ffffff"),y=n?Rf(n,f):null,p=r?Rf(r,f):null,S=null,D=null;if(c){try{S=q_(Dt[i],f)}catch{S=null}if(S){D=[];let T=(A,N)=>A&&(A.side==null||A.side===2||A.side===N)?Gi(A.c):null;D[1]=o.shorts?Gi(o.shorts.c):null,D[2]=D[3]=o.shoes?Gi(o.shoes.c):null}}for(let T=0;T<g.length;T+=4){let A=g[T],N=g[T+1],G=g[T+2],P=Math.max(A,N,G),L=Math.min(A,N,G),U=P-L;if(S){let fe=T>>2,ee=S.reg[fe],te=ee&&D[ee];if(te){let j=S.vv[fe]/200,ae;if(ee<=3?ae=U/(P||1)<.32||P<72:ae=j>.1&&j<.92,ae){let B=Math.max(.5,Math.min(1.35,P/S.avg[ee]));g[T]=Math.min(255,te[0]*B+10*(B-.5)),g[T+1]=Math.min(255,te[1]*B+10*(B-.5)),g[T+2]=Math.min(255,te[2]*B+10*(B-.5));continue}}}if(U<28||P<40)continue;let O;P===A?O=(N-G)/U%6:P===N?O=(G-A)/U+2:O=(A-N)/U+4,O*=60,O<0&&(O+=360);let W=U/P;if(W<.25)continue;let k=null,K=1;if(O>62&&O<140?(k=d,K=225):O>240&&O<320&&(k=E,K=150),!k)continue;let V=Math.min(1.5,P/K),q=Math.min(1,(W-.25)*4),z=k[0],X=k[1],ne=k[2],ge=k===E?y:p;if(ge){let fe=ge[T>>2],ee=k===E?M:_;fe>0?(z+=(ee[0]-z)*fe,X+=(ee[1]-X)*fe,ne+=(ee[2]-ne)*fe):fe<0&&(z=Math.min(255,z*(1-fe)),X=Math.min(255,X*(1-fe)),ne=Math.min(255,ne*(1-fe)))}g[T]=A+(Math.min(255,z*V)-A)*q,g[T+1]=N+(Math.min(255,X*V)-N)*q,g[T+2]=G+(Math.min(255,ne*V)-G)*q}x.putImageData(v,0,0);let b=new Bt(m);return b.colorSpace=Ye,b.flipY=h.flipY,b.anisotropy=4,gi.set(l,b),b}var Vf={value:new Te(.5,.5,.5)},Gf=[],va=null;function Q_(i,e,t){let n=i.userData.kitU,s=e.gear||{},r=s.kit||{},a=r.c2||"#14161c",o=r.c3||"#ffffff";n.trimA.value.set(a),n.trimB.value.set(o),n.teamC.value.set(e.jersey),n.lid.value.set(t===5?"#c9590a":e.skin).multiplyScalar(.62);let c=s.legs,l=r.sock==null?.55:r.sock,h=u=>c&&(c.side==null||c.side===2||c.side===u);n.sockA.value.set(r.sc||o),n.sockB.value.set(r.ss||e.jersey),n.legC.value.set(c?c.c:"#fff"),n.sock.value.set(h(0)?2:l,h(1)?2:l,r.stripe==null?1:r.stripe,r.panel===0?0:1)}function ey(i,e,t,n){if(!i.userData.cuff){let r=i.userData.cuff={value:new I(3,3,0)};i.userData.digits={value:-1},i.userData.grime={value:0},i.userData.sweat={value:0},i.userData.bodyH={value:1},i.userData.ridge={value:n===6?1:0};let a=i.userData.cloth={value:new Te};va||(va=new Hr(new Uint8Array([0,0,255,255]),1,1),va.needsUpdate=!0);let o=()=>({value:new Te}),c=i.userData.kitU={det:{value:Gf[n]||va},trimA:o(),trimB:o(),teamC:o(),lid:o(),sockA:o(),sockB:o(),legC:o(),sock:{value:new at(.55,.55,1,1)},blink:{value:0},swH:{value:new I},swB:{value:new I}};i.onBeforeCompile=l=>{Object.assign(l.uniforms,c,{grime:i.userData.grime,sweat:i.userData.sweat,bodyH:i.userData.bodyH,cuff:r,cloth:a,digits:i.userData.digits,ridge:i.userData.ridge,numbers:{value:Z_()},rimC:Vf}),l.vertexShader=`attribute vec2 flop; uniform vec3 swH,swB; attribute vec3 bib; varying vec3 kit; attribute vec2 armCoord; varying vec2 armV; varying vec3 rest; uniform float bodyH;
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
      if(far<1.2${St?"&&false":""}){vec2 q=abs(fract(wv+vec2(floor(wv.y)*.5,0.))-.5);diffuseColor.rgb*=1.-.16*isJ*(1.-side)*(1.-smoothstep(.4,1.2,far))*(1.-smoothstep(.14,.26,length(q)));}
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
{float nv=1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.);float up=.45+.55*clamp(normal.y,0.,1.);totalEmissiveRadiance+=rimC*pow(nv,2.6)*up+diffuseColor.rgb*.07;}`)}}i.userData.digits.value=t==null?-1:Number(t)%100;let s=e?.full?.5:1.06;i.userData.cuff.value.set(!e||e.side===1?3:s,!e||e.side===0?3:s,0),e&&i.userData.cloth.value.set(e.c)}function ty(i,e){let t=i.t+"_"+i.i,n=hn.get(t),s=e.jersey+e.skin+(e.pat||0)+(e.pcol||"")+(e.jp||0)+(e.jc||"")+kf(e.gear),r=Dt[e.body]?e.body:Dt[e.fb]?e.fb:Dt[1]?1:0;if(Dt[r]||(r=Dt.findIndex(Boolean)),n&&n.bi!==r&&(Le.remove(n.root),n.sh&&Le.remove(n.sh),hn.delete(t),n=null),!n){let c=Dt[r],l=c.clips,h=yf(c.scene),u=new an;u.add(h),u.userData.actor=!0,Le.add(u);let f=new fa(h),m={};for(let M in l){let _=f.clipAction(l[M]);_.play(),_.setEffectiveWeight(M==="idle"?1:0),M==="idle"&&(_.time=Math.random()*l[M].duration),m[M]=_}let x=null,v=[],g=[],d={};h.traverse(M=>{M.isBone&&(d[M.name]=M),M.isBone&&M.name==="RightHand"&&(x=M),M.isMesh&&(M.material=M.material.clone(),v.push(M.material),M.isSkinnedMesh&&M.geometry&&M.geometry.morphAttributes&&M.geometry.morphAttributes.position&&(M.updateMorphTargets(),g.push(M)))});let E=F._shMat?new Ce(new jt(18,18).rotateX(-Math.PI/2),F._shMat.clone()):null;E&&(E.position.y=.2,Le.add(E)),n={bi:r,bh:c.h,root:u,o:h,mixer:f,acts:m,hand:x,mats:v,meshes:g,bn:d,sh:E,hold:0,mode:"tuck",sig:"",w:{idle:1},ang:null,ph:Math.random()*5,lyaw:0,lpit:0,gR:.4,gL:.4},hn.set(t,n)}if(n.sig!==s){n.sig=s;let c=j_(n.bi,e.jersey,e.skin,e.pat,e.pcol,e.jp,e.jc,e.gear);n.mats.forEach(l=>{l.map=c,l.needsUpdate=!0})}let a=e.gear?e.gear.sig:"";n.gs!==a&&(n.gs=a,J_(n,e.gear));let o=e.num!=null?e.num+"_"+(e.jc2||""):"";n.ns!==o+s+a&&(n.ns=o+s+a,n.mats.forEach(c=>{ey(c,e.gear?.sleeve,e.num,r),Q_(c,e,r)}));{let c=Math.round((e.grime||0)*50)/50;if(n.gm!==c||n.sw!==e.sweat){n.gm=c,n.sw=e.sweat;for(let l of n.mats)l.userData.grime&&(l.userData.grime.value=c,l.userData.sweat.value=e.sweat||0,l.userData.bodyH.value=l.userData.size||(l.userData.size=ny(n,l)))}}return n}function ny(i,e){let t=0;return i.o.traverse(n=>{if(!n.isMesh||!(Array.isArray(n.material)?n.material.includes(e):n.material===e))return;n.geometry.boundingBox||n.geometry.computeBoundingBox();let s=n.geometry.boundingBox;t=Math.max(t,s.max.x-s.min.x,s.max.y-s.min.y,s.max.z-s.min.z)}),t||1}var Pa=(i,e)=>{let t=i-e;for(;t>Math.PI;)t-=2*Math.PI;for(;t<-Math.PI;)t+=2*Math.PI;return t},Et=new I,je=new I,nt=new I,zt=new I,fn=new st,kt=new st,Dn=new st,Sn=new I,$e=new I,bt=new I,Ht=new I,Ma=new Ne;function _e(i,e,t,n){i.updateWorldMatrix(!0,!1),e.updateWorldMatrix(!0,!1),i.getWorldPosition(je),e.getWorldPosition(nt),nt.sub(je).normalize(),zt.copy(t).normalize(),fn.setFromUnitVectors(nt,zt),i.getWorldQuaternion(kt),fn.multiply(kt),i.parent.getWorldQuaternion(Dn),Dn.invert().multiply(fn),i.quaternion.slerp(Dn,n),i.updateWorldMatrix(!1,!0)}var Cf={tuck:{ua:[-.2,.3,-.92],fa:[.78,-.38,.48]},ready:{ua:[.34,.22,-.86],fa:[.72,-.48,.34],lua:[.36,-.22,-.86],lfa:[.74,.5,.28]},cradle:{ua:[.36,.24,-.82],fa:[.76,-.46,.42],lua:[.36,-.24,-.82],lfa:[.76,.46,.42]},show:{ua:[.25,.55,.8],fa:[.2,.35,.92]}},iy=[.1,.15,.5,.8,.22,.5,.55,.1,.15,.6];function Wf(i,e,t,n){let s=i.bn,r=Math.cos(e),a=Math.sin(e);if(!t&&s.RightArm&&s.LeftArm){s.RightArm.getWorldPosition(je),s.LeftArm.getWorldPosition(nt);let o=je.x-nt.x,c=je.z-nt.z,l=Math.hypot(o,c);if(l>.5){let h=c/l,u=-o/l;(n||h*r+u*a>-.2)&&(r=h,a=u)}}i.fx=r,i.fz=a}function sy(i,e,t,n,s,r,a,o){let c=i.bn;if(!c.RightArm||!c.RightForeArm||!c.RightHand)return;Wf(i,e,t==="ready"||t==="windup"||t==="release"||t==="follow",a);let h=i.fx,u=i.fz,f=iy[i.bi]||.2;if(t==="give"&&i.gv){let g=Math.hypot(i.gv[0],i.gv[1])||1,d=i.gv[0]/g,E=i.gv[1]/g;for(let M of["Right","Left"]){let _=c[M+"Arm"],y=c[M+"ForeArm"],p=c[M+"Hand"];!_||!y||!p||(_e(_,y,new I(d*.8+h*.35,-.12,E*.8+u*.35),n),_e(y,p,new I(d*.9+h*.3,-.02,E*.9+u*.3),n))}return}if(t==="reach"){let g=!1;if(c.Spine&&c.neck){c.Spine.getWorldPosition(je);let d=Ae.position.x-je.x,E=Ae.position.z-je.z,M=Math.hypot(d,E)||1,_=Math.atan2(E,d),y=Math.max(-.62,Math.min(.62,Pa(_,e)));g=(d*h+E*u)/M>.25&&Ae.position.y>je.y+3;let p=new st().setFromAxisAngle(Et.set(0,1,0),-y*n*(g?.58:.45));c.Spine.quaternion.multiply(p),c.Spine.updateWorldMatrix(!1,!0)}for(let d of["Right","Left"]){let E=c[d+"Arm"],M=c[d+"ForeArm"],_=c[d+"Hand"];if(!E||!M||!_||(E.getWorldPosition(je),zt.copy(Ae.position).sub(je),zt.lengthSq()<.01))continue;let y=d==="Right"?1:-1;if(g){let p=zt.clone().normalize();_e(E,M,new I(h*.65-u*y*.24,.58,u*.65+h*y*.24),n),_e(M,_,p.add(new I(0,.35,0)).normalize(),n)}else{let p=zt.clone().normalize().add(new I(-u*y*.18,-.22,h*y*.18));_e(E,M,p,n),_e(M,_,zt.clone(),n)}}return}let m=g=>Sn.set(h*g[0]-u*g[1],g[2],u*g[0]+h*g[1]);if(t==="windup"){let g=Math.max(.2,Math.min(1,s||.65));_e(c.RightArm,c.RightForeArm,m([-.28*g,.66+f*.22,.38+.52*g]).clone(),n),_e(c.RightForeArm,c.RightHand,m([-.38*g,.08,.92]).clone(),n),c.LeftArm&&c.LeftForeArm&&c.LeftHand&&(_e(c.LeftArm,c.LeftForeArm,m([.68*g,-.28-f*.18,.22]).clone(),n),_e(c.LeftForeArm,c.LeftHand,m([.88*g,-.08,.32]).clone(),n));return}if(t==="release"){let g=Math.max(0,Math.min(1,r||0));_e(c.RightArm,c.RightForeArm,m([-.28+1.14*g,.66-.44*g,.86-.36*g]).clone(),n),_e(c.RightForeArm,c.RightHand,m([-.38+1.34*g,.08-.22*g,.92-.68*g]).clone(),n),c.LeftArm&&c.LeftForeArm&&c.LeftHand&&(_e(c.LeftArm,c.LeftForeArm,m([.68-.58*g,-.28-.14*g,.22-.52*g]).clone(),n),_e(c.LeftForeArm,c.LeftHand,m([.88-.62*g,-.08-.2*g,.32-.62*g]).clone(),n));return}if(t==="follow"){let g=Math.max(0,Math.min(1,r||0));_e(c.RightArm,c.RightForeArm,m([.86-.24*g,.22-.58*g,.5-.95*g]).clone(),n),_e(c.RightForeArm,c.RightHand,m([.96-.36*g,-.14-.46*g,.24-.88*g]).clone(),n),c.LeftArm&&c.LeftForeArm&&c.LeftHand&&(_e(c.LeftArm,c.LeftForeArm,m([.1,-.42,-.45]).clone(),n),_e(c.LeftForeArm,c.LeftHand,m([.26,-.28,-.45]).clone(),n));return}let x=Cf[t]||Cf.tuck,v=Dt[i.bi];if(!(o&&t==="tuck")){t==="tuck"&&c.RightShoulder&&v&&v.rest.RightShoulder&&(c.RightShoulder.quaternion.slerp(v.rest.RightShoulder,n*.88),c.RightShoulder.updateWorldMatrix(!1,!0));let g=0,d=0;if(t==="tuck"){let _=(i.w.sprint||0)>(i.w.run||0)?i.acts.sprint:i.acts.run,y=Math.min(1,(i.w.run||0)+(i.w.sprint||0));if(_&&y>.2){let p=_.time/(_.getClip().duration||1)*Math.PI*2;g=Math.sin(p)*.055*y,d=Math.cos(p*2)*.035*y}}let E=[x.ua[0]+g*.7,x.ua[1]+f*(t==="show"?.14:.22),x.ua[2]+d*.5],M=[x.fa[0]+g,x.fa[1]+f*(t==="tuck"?.1:0),x.fa[2]+d];if(t==="tuck"&&c.Hips&&c.neck){c.Hips.getWorldPosition(je),c.neck.getWorldPosition(nt),nt.sub(je).normalize();let _=Math.max(0,Math.min(.8,nt.x*h+nt.z*u));M[0]+=_*.35,M[1]+=_*.3,M[2]-=_*1.05}_e(c.RightArm,c.RightForeArm,m(E).clone(),n),_e(c.RightForeArm,c.RightHand,m(M).clone(),n)}if(t==="tuck"&&c.RightHand&&v&&v.rest.RightHand){if(c.RightHand.quaternion.slerp(v.rest.RightHand,n*.92),c.RightHand.updateWorldMatrix(!0,!1),v.palmR){c.RightForeArm.getWorldPosition(je),c.RightHand.getWorldPosition(nt),$e.copy(nt).sub(je).normalize(),c.RightHand.getWorldQuaternion(kt);let g=v.palmR.clone().applyQuaternion(kt);g.addScaledVector($e,-g.dot($e));let d=-u,E=h,M=Et.set(-d*.55,.84,-E*.55);if(M.addScaledVector($e,-M.dot($e)),g.lengthSq()>1e-4&&M.lengthSq()>1e-4){g.normalize(),M.normalize();let _=Ht.crossVectors(g,M).dot($e),y=Math.max(-1,Math.min(1,g.dot(M))),p=Math.max(-1.6,Math.min(1.6,Math.atan2(_,y)));fn.setFromAxisAngle($e,p*n),fn.multiply(kt),c.RightHand.parent.getWorldQuaternion(Dn),Dn.invert().multiply(fn),c.RightHand.quaternion.copy(Dn)}}c.RightHand.updateWorldMatrix(!1,!0)}if(t==="tuck"&&!(i.pk==="stiff"&&i.pw>.15)&&c.LeftArm&&c.LeftForeArm&&c.LeftHand&&c.RightArm){c.RightArm.getWorldPosition(je),c.LeftArm.getWorldPosition(nt);let g=(je.x+nt.x)/2,d=(je.z+nt.z)/2,E=-u,M=h;c.LeftHand.getWorldPosition(zt),(zt.x-g)*E+(zt.z-d)*M>-1.1&&(_e(c.LeftArm,c.LeftForeArm,m([.12,-.42-f*.22,-.86]).clone(),n*.78),_e(c.LeftForeArm,c.LeftHand,m([.76,-.18,.34]).clone(),n*.78))}if(x.lua&&c.LeftArm&&c.LeftForeArm&&c.LeftHand){let g=[x.lua[0],x.lua[1]-f*.22,x.lua[2]];_e(c.LeftArm,c.LeftForeArm,m(g).clone(),n),_e(c.LeftForeArm,c.LeftHand,m(x.lfa).clone(),n)}if((t==="ready"||t==="cradle")&&v&&v.palmR&&v.palmL&&c.RightHand&&c.LeftHand){let g=-u,d=h;for(let[E,M,_,y]of[[c.RightHand,c.RightForeArm,v.palmR,-1],[c.LeftHand,c.LeftForeArm,v.palmL,1]]){if(!E||!M||!v.rest[E.name])continue;E.quaternion.slerp(v.rest[E.name],n*.88),E.updateWorldMatrix(!0,!1),M.getWorldPosition(je),E.getWorldPosition(nt),$e.copy(nt).sub(je).normalize(),E.getWorldQuaternion(kt);let p=_.clone().applyQuaternion(kt);p.addScaledVector($e,-p.dot($e));let S=Et.set(g*y*.92,.38,d*y*.92);if(S.addScaledVector($e,-S.dot($e)),p.lengthSq()>1e-4&&S.lengthSq()>1e-4){p.normalize(),S.normalize();let D=Ht.crossVectors(p,S).dot($e),b=Math.max(-1,Math.min(1,p.dot(S))),T=Math.max(-1.6,Math.min(1.6,Math.atan2(D,b)));fn.setFromAxisAngle($e,T*n),fn.multiply(kt),E.parent.getWorldQuaternion(Dn),Dn.invert().multiply(fn),E.quaternion.copy(Dn)}E.updateWorldMatrix(!1,!0)}}}var Xf={three:{torso:[.99,0,.1],neck:[.62,0,.78],head:[.2,0,.98],F:{th:[.9,-.26,-.35],sh:[-.5,.02,-.87]},B:{th:[.75,.26,-.6],sh:[-.72,-.02,-.69]},D:{ua:[.28,.06,-.96],fa:[.1,-.04,-.99]},O:{ua:[.5,-.3,-.81],fa:[.75,.5,-.43]}},two:{torso:[.42,0,.91],neck:[.3,0,.95],head:[.05,0,1],F:{th:[.5,-.1,-.86],sh:[-.3,0,-.95]},B:{th:[-.05,.1,-.99],sh:[-.5,0,-.87]},D:{ua:[.05,.22,-.97],fa:[.65,-.1,-.75]},O:{ua:[.12,-.22,-.97],fa:[.65,.1,-.75]}},db:{torso:[.5,0,.87],neck:[.35,0,.94],head:[.05,0,1],F:{th:[.64,-.28,-.71],sh:[-.52,0,-.85]},B:{th:[.64,.28,-.71],sh:[-.52,0,-.85]},D:{ua:[.3,.3,-.9],fa:[.65,-.2,-.73]},O:{ua:[.3,-.3,-.9],fa:[.65,.2,-.73]}},lb:{torso:[.66,0,.75],neck:[.45,0,.89],head:[.1,0,.99],F:{th:[.74,-.34,-.58],sh:[-.55,0,-.84]},B:{th:[.74,.34,-.58],sh:[-.55,0,-.84]},D:{ua:[.62,.12,-.77],fa:[.3,-.1,-.95]},O:{ua:[.62,-.12,-.77],fa:[.3,.1,-.95]}},knees:{torso:[.74,0,.67],neck:[.52,0,.85],head:[.12,0,.99],F:{th:[.74,-.34,-.56],sh:[-.52,0,-.85]},B:{th:[.74,.34,-.56],sh:[-.52,0,-.85]},D:{ua:[.58,.14,-.8],fa:[.32,-.1,-.94]},O:{ua:[.58,-.14,-.8],fa:[.32,.1,-.94]}},block:{torso:[.3,0,.95],neck:[.2,0,.98],head:[.05,0,1],F:{th:[.5,-.28,-.82],sh:[-.28,-.02,-.96]},B:{th:[-.1,.3,-.95],sh:[-.35,.02,-.93]},D:{ua:[.55,.35,-.55],fa:[.85,-.25,.4]},O:{ua:[.55,-.35,-.55],fa:[.85,.25,.4]}},qb:{torso:[.18,0,.98],neck:[.1,0,.99],head:[0,0,1],F:{th:[.3,-.22,-.93],sh:[-.3,0,-.95]},B:{th:[.3,.22,-.93],sh:[-.3,0,-.95]},D:{ua:[.34,.22,-.86],fa:[.86,-.42,.26]},O:{ua:[.34,-.22,-.86],fa:[.86,.42,.26]}}};F.STANCE=Xf;function ry(i,e,t,n,s,r){let a=Xf[t],o=i.bn,c=Dt[i.bi];if(!a||!o.Hips)return;let l=Math.cos(e),h=Math.sin(e),u=n?-1:1,f=S=>new I(l*S[0]-h*S[1]*u,S[2],h*S[0]+l*S[1]*u),m=()=>{let S=1e9;for(let D of["LeftFoot","RightFoot"])o[D]&&(o[D].getWorldPosition(Et),S=Math.min(S,Et.y));return S};if(c&&c.rest){for(let S in o)c.rest[S]&&o[S].quaternion.slerp(c.rest[S],s);c.hipP&&o.Hips.position.lerp(c.hipP,s)}i.root.updateMatrixWorld(!0);let x=m(),v=n?"Right":"Left",g=n?"Left":"Right",d=(S,D)=>{let b=o[S+"UpLeg"],T=o[S+"Leg"],A=o[S+"Foot"],N=o[S+"ToeBase"];!b||!T||!A||(_e(b,T,f(D.th),s),_e(T,A,f(D.sh),s),N&&_e(A,N,f([.93,0,-.36]),s))};d(v,a.F),d(g,a.B);let E=Math.sin(r/850+i.ph)*.014,M=[a.torso[0],0,a.torso[2]+E];o.Spine02&&o.Spine01&&o.Spine&&o.neck&&(_e(o.Spine02,o.Spine01,f(M),s),_e(o.Spine01,o.Spine,f(M),s),_e(o.Spine,o.neck,f(M),s),o.Head&&(_e(o.neck,o.Head,f(a.neck),s),o.head_end&&_e(o.Head,o.head_end,f(a.head),s)));let _=[.1,.15,.6,.95,.25,.6,.65,.1,.15,.7][i.bi]||.2,y=(S,D)=>{let b=o[S+"Arm"],T=o[S+"ForeArm"],A=o[S+"Hand"];if(!b||!T||!A||!D)return;let N=D.ua[1]<0?-1:1,G=[D.ua[0]+_*.45,D.ua[1]+N*_*.8,D.ua[2]+_*.25],P=[D.fa[0]+_*.35,D.fa[1]+N*_*.3,D.fa[2]];_e(b,T,f(G),s),_e(T,A,f(P),s)};y(g,a.D),y(v,a.O),i.root.updateMatrixWorld(!0);let p=m();i.root.position.y-=p-x}function oy(i,e,t,n,s){let r=i.bn;if(!r.Spine||!r.RightArm||!r.LeftArm)return;let a=Math.cos(e),o=Math.sin(e),c=g=>new I(a*g[0]-o*g[1],g[2],o*g[0]+a*g[1]),l=[.1,.15,.6,.95,.25,.6,.65,.1,.15,.7][i.bi]||.2,h=t.kind||"clash",u=t.dir<0?-1:1,f=Math.max(0,Math.min(1,t.prog||0)),m=(g,d,E)=>{let M=r[g+"Arm"],_=r[g+"ForeArm"],y=r[g+"Hand"];if(!M||!_||!y)return;let p=g==="Right"?1:-1;_e(M,_,c([d[0]+l*.28,d[1]+p*l*.62,d[2]+l*.15]),n),_e(_,y,c([E[0]+l*.2,E[1]+p*l*.22,E[2]]),n)};i.root.updateMatrixWorld(!0);let x=[.38,0,.92],v=[.24,0,.97];if(h==="bull"){let g=Math.sin(s/95+i.ph);x=[.62+.06*g,0,.78-.05*g],v=[.38,0,.92],m("Right",[.68+.16*g,.34,-.22],[.96,-.12,.16+.12*g]),m("Left",[.68-.12*g,-.34,-.22],[.96,.12,.16-.1*g])}else if(h==="swim"){let g=u>0?"Right":"Left",d=u>0?"Left":"Right";x=[.56,-u*.26,.78],v=[.34,-u*.12,.93];let E=Math.sin(f*Math.PI),M=.54+.42*f,_=.46*E-.26*(f>.55?(f-.55)/.45:0);m(g,[M,u*(.44-.28*f),_],[.74+.24*f,u*(.18-.34*f),_+.06]),m(d,[.58,-u*.42,-.38],[.88,u*.12,-.12])}else if(h==="rip"){let g=u>0?"Left":"Right",d=u>0?"Right":"Left",E=g==="Right"?1:-1;x=[.74,u*.24,.62],v=[.42,u*.1,.9],m(g,[.72+.24*f,E*.22,-.44+.88*f],[.92,-E*.16,-.32+.92*f]),m(d,[.32,-E*.52,-.36],[.62,-E*.28,-.08])}else{let g=s/110+i.ph,d=Math.sin(g),E=Math.sin(g+2.75);x=[t.role==="dl"?.46:.34,d*.1,t.role==="dl"?.88:.94],v=[.26,0,.96],m("Right",[.56+.24*d,.36,-.3+.18*d],[.88+.1*d,-.18,.22+.18*d]),m("Left",[.56+.24*E,-.36,-.3+.18*E],[.88+.1*E,.18,.22+.18*E])}r.Spine02&&r.Spine01&&r.Spine&&r.neck&&(_e(r.Spine02,r.Spine01,c(x),n*.82),_e(r.Spine01,r.Spine,c(x),n*.86),_e(r.Spine,r.neck,c(x),n*.9),r.Head&&_e(r.neck,r.Head,c(v),n*.7))}var pr=new I,$n=new I,ur=new I,ls=new I,Xr=new I,Ze=new I;function Kr(i,e,t,n,s){let r=i.bn;Jl(r[e+"Arm"],r[e+"ForeArm"],r[e+"Hand"],t,n,s)}function Jl(i,e,t,n,s,r){if(!i||!e||!t||r<=0)return;i.getWorldPosition(pr),e.getWorldPosition($n),t.getWorldPosition(ur);let a=pr.distanceTo($n),o=$n.distanceTo(ur);ls.subVectors(n,pr);let c=Math.min(a+o-.01,Math.max(Math.abs(a-o)+.01,ls.length()));if(c<.01||ls.lengthSq()<.001||(ls.normalize(),Xr.copy(s).addScaledVector(ls,-s.dot(ls)),Xr.lengthSq()<.001))return;let l=(a*a-o*o+c*c)/(2*c);Xr.normalize().multiplyScalar(Math.sqrt(Math.max(0,a*a-l*l))).addScaledVector(ls,l),_e(i,e,Xr,r),e.getWorldPosition($n),_e(e,t,Xr.subVectors(n,$n),r)}var It=new I,xn=new I,zn=new I,Hn=new I,qr=new I,ba=new st,lr=new I,en=new I,ki=new I,Tt=new I;function Pf(i,e){let t=i.bn;if(!t.Head||!t.head_end)return 0;t.Head.getWorldPosition(e),t.head_end.getWorldPosition(Sn);let n=e.distanceTo(Sn)*.52;return e.lerp(Sn,.5),n}function Lf(i,e,t,n,s){let r=i.bn,a=e.bn,o=r.Spine02||r.Spine;if(!o||!r.Head)return;i.root.updateMatrixWorld(!0);let c=Pf(i,lr);if(!c)return;ki.set(0,0,0);let l=Math.cos(i.ang),h=Math.sin(i.ang);(!i.hs||n)&&(a.Hips.getWorldPosition(en),i.hs=(lr.x-en.x)*-h+(lr.z-en.z)*l>=0?1:-1);let u=(m,x)=>{Tt.copy(lr).add(ki).sub(m);let v=c+x;if(Tt.length()>=v)return;let d=Math.min(3.4,Math.sqrt(Math.max(0,v*v-Tt.y*Tt.y))-Math.hypot(Tt.x,Tt.z));d<=0||(Tt.y=0,Tt.lengthSq()>.01&&Tt.normalize(),Tt.x+=-h*i.hs*.9-l*.2,Tt.z+=l*i.hs*.9-h*.2,Tt.normalize(),ki.addScaledVector(Tt,d))},f=Pf(e,en);f&&u(en,f),u(Ae.position,1.5);for(let m of["Left","Right"]){let x=a[m+"Hand"],v=a[m+"ForeArm"];!x||!v||(x.getWorldPosition(en),u(en,1.35),v.getWorldPosition(Et),en.lerp(Et,.5),u(en,1))}ki.multiplyScalar(t),ki.length()>4.6&&ki.setLength(4.6),i.hv=i.hv||new I,n?i.hv.copy(ki):i.hv.lerp(ki,1-Math.exp(-s*22)),!(i.hv.lengthSq()<4e-4)&&(r.Head.getWorldPosition(lr),o.getWorldPosition(en),_e(o,r.Head,Tt.copy(lr).add(i.hv).sub(en).normalize().clone(),1),i.root.updateMatrixWorld(!0))}function ay(i,e,t,n){let s=e.bn;if(!s.LeftArm||!s.RightArm||!s.Hips||!i.bn.LeftArm)return;i.root.updateMatrixWorld(!0),s.LeftArm.getWorldPosition(It),s.RightArm.getWorldPosition(xn);let r=It.distanceTo(xn);s.Hips.getWorldPosition(Ze),It.lerp(xn,.5).lerp(Ze,.26);let a=i.px-e.px,o=i.pz-e.pz,c=Math.hypot(a,o)||1;if(c>26)return;a/=c,o/=c;let l=r*[.34,.4,.46,.6,.36,.46,.44,.36,.36,.48][e.bi];for(let h of[-1,1]){let u=Math.sin(n/120+i.ph+h)*.35;Ze.set(It.x+a*l+o*h*r*.34,It.y+u+(i.tr&&i.tr.role==="ol"?-.5:.35),It.z+o*l-a*h*r*.34),zn.set(a*.2+o*h*.9,-.75,o*.2-a*h*.9),Kr(i,h===1?"Right":"Left",Ze,zn,t)}}function cy(i,e,t){let n=e.bn;if(!n.LeftArm||!n.RightArm||!n.Hips||t<=0)return;n.LeftArm.getWorldPosition(It),n.RightArm.getWorldPosition(xn);let s=Math.max(2.65,It.distanceTo(xn)*[.44,.49,.54,.62,.44,.53,.51,.44,.45,.52][e.bi]);n.Hips.getWorldPosition(Ze),It.lerp(xn,.5).lerp(Ze,.58);let r=Math.cos(i.ang),a=Math.sin(i.ang);for(let o of[-1,1]){let c=o===1?"Right":"Left",l=i.bn[c+"Hand"],h=i.bn[c+"Arm"],u=i.bn[c+"ForeArm"],f=-.29;h&&u&&l&&(h.getWorldPosition(pr),u.getWorldPosition($n),l.getWorldPosition(ur),Ze.set(It.x-a*o*s,It.y,It.z+r*o*s),f=Math.max(-.2,Math.min(.55,(pr.distanceTo($n)+$n.distanceTo(ur)-pr.distanceTo(Ze))*.24-.1))),Hn.set(-a*o+f*r,0,r*o+f*a).normalize(),Ze.copy(It).addScaledVector(Hn,s+.32),Ze.y+=o*.36;let m=Math.max(0,Math.min(1,(5-Ze.distanceTo(Ae.position))*.5));Ze.y-=m*2.25,qr.subVectors(Ze,Ae.position);let x=qr.length();x<3.25&&Ze.addScaledVector(qr.normalize(),3.25-x),zn.set(-a*o-.18*r,-.68,r*o-.18*a),Kr(i,c,Ze,zn,t);let v=Dt[i.bi][o===1?"palmR":"palmL"];if(!(!v||!l)){if(l.getWorldQuaternion(kt),qr.copy(v).applyQuaternion(kt),ba.setFromUnitVectors(qr,Hn.negate()).multiply(kt),i.bn[c+"ForeArm"].getWorldPosition($n),l.getWorldPosition(ur),Tt.set(-Hn.z*o,-.12,Hn.x*o),Tt.addScaledVector(ur.sub($n).normalize(),.35),Tt.addScaledVector(Hn,-Tt.dot(Hn)),Tt.lengthSq()>.01){Tt.normalize(),en.set(0,1,0).applyQuaternion(ba),en.addScaledVector(Hn,-en.dot(Hn)).normalize();let g=Math.atan2(Sn.crossVectors(en,Tt).dot(Hn),en.dot(Tt));ba.premultiply(Dn.setFromAxisAngle(Hn,Math.max(-1.5,Math.min(1.5,g))))}l.parent.getWorldQuaternion(Dn),l.quaternion.slerp(Dn.invert().multiply(ba),t*.92)}}}var hr=new I,If=new I,fr=new st;function ly(i){let e=Dt[i];if(e.gp)return e.gp;e.scene.updateMatrixWorld(!0);let t=[];e.scene.traverse(o=>{o.isSkinnedMesh&&t.push(o)});let n={},s=new I;t.forEach((o,c)=>{o.skeleton.update();let l=o.geometry.attributes,h=l.position.count;for(let u=0;u<h;u++){if(l.flop&&l.flop.getY(u)>.02)continue;let f=0,m=-1;for(let x=0;x<4;x++){let v=l.skinWeight.getComponent(u,x);v>m&&(m=v,f=l.skinIndex.getComponent(u,x))}s.fromBufferAttribute(l.position,u),o.applyBoneTransform(u,s),s.applyMatrix4(o.matrixWorld),(n[o.skeleton.bones[f].name]=n[o.skeleton.bones[f].name]||[]).push({m:c,i:u,x:s.x,y:s.y,z:s.z})}});let r=(o,c)=>{if(o.length<=c)return o;let l=o.reduce((f,m)=>(f.x+=m.x/o.length,f.y+=m.y/o.length,f.z+=m.z/o.length,f),{x:0,y:0,z:0}),h=[],u=o.map(f=>Math.hypot(f.x-l.x,f.y-l.y,f.z-l.z));for(let f=0;f<c;f++){let m=0;for(let x=1;x<o.length;x++)u[x]>u[m]&&(m=x);h.push(o[m]);for(let x=0;x<o.length;x++)u[x]=Math.min(f?u[x]:1e9,Math.hypot(o[x].x-o[m].x,o[x].y-o[m].y,o[x].z-o[m].z))}return h},a={L:null,R:null,hl:null,hr:null,body:[]};for(let[o,c]of[["L","Left"],["R","Right"]]){let l=(n[c+"Foot"]||[]).concat(n[c+"ToeBase"]||[]);if(!l.length)continue;let h=1e9,u=-1e9;for(let M of l)h=Math.min(h,M.y),u=Math.max(u,M.y);let f=l.filter(M=>M.y<h+(u-h)*.16),m=e.scene.getObjectByName(c+"Foot").getWorldPosition(new I),x=e.scene.getObjectByName(c+"ToeBase").getWorldPosition(new I),v=x.x-m.x,g=x.z-m.z;f.sort((M,_)=>M.x*v+M.z*g-(_.x*v+_.z*g));let d=f.length,E=Math.max(3,Math.floor(d*.2));a[o]={heel:r(f.slice(0,E),4),toe:r(f.slice(d-E),4),mid:r(f,4)}}for(let o in n){if(/Foot|Toe/.test(o))continue;let c=/Hand/.test(o)?o.startsWith("Left")?"hl":"hr":null;c?a[c]=(a[c]||[]).concat(r(n[o],5)):a.body.push(...r(n[o],/Head|neck/i.test(o)?8:5))}return e.gp=a}var Jn=new I,Df=new st,Zn=new I,vi=new I,_i=new I,La=new I;function Wl(i,e,t){let n=i.sk3[e.m];return t.fromBufferAttribute(n.geometry.attributes.position,e.i),n.applyBoneTransform(e.i,t),t.applyMatrix4(n.matrixWorld)}var ps=(i,e)=>{let t=1e9;if(e)for(let n of e)t=Math.min(t,Wl(i,n,Jn).y);return t},hs=(i,e)=>Math.min(ps(i,e.heel),ps(i,e.toe),ps(i,e.mid)),hy=/^(knock|fall|bighit|sitfall|rollfall|trip|getup|postrise|divetackle|divecatch|dive|drag|drive|risehelp)/;function uy(i,e,t,n){let s=ly(i.bi),r=i.bn;if(!s.L||!s.R)return;i.sk3||(i.sk3=[],i.o.traverse(m=>{m.isSkinnedMesh&&i.sk3.push(m)}));let a=(t.stage?Zl:0)+.12,o=(e.lift||0)>(t.stage?Zl+.05:.05),c=hy.test(e.clip)||!!e.rag;i.root.updateMatrixWorld(!0);let l=hs(i,s.L)-a,h=hs(i,s.R)-a,u=0,f=Math.min(l,h);if(n||o||c||e.trench||e.contact||/leap|jump|flip|hurdle|spin/.test(e.clip))u=c?0:f<0?-f:n&&!o&&f>1.6?-(f-1.6)*.55:0;else{let m=l<f+2.2,x=h<f+2.2;u=-(m&&x?(l+h)/2:f),u=Math.max(-1.6,u)}Math.abs(u)>.01&&(i.root.position.y+=u,i.root.updateMatrixWorld(!0),l+=u,h+=u);for(let[m,x,v]of[[s.L,"Left",l],[s.R,"Right",h]]){let g=r[x+"Foot"],d=r[x+"Leg"],E=r[x+"UpLeg"];if(!g||!d||!E)continue;let M=v;if(M>1.6)continue;let _=Math.min(1,(1.6-M)/1.2);if(g.getWorldQuaternion(fr),!o&&!c){vi.set(0,0,0);for(let T of m.heel)vi.addScaledVector(Wl(i,T,Jn),1/m.heel.length);_i.set(0,0,0);for(let T of m.toe)_i.addScaledVector(Wl(i,T,Jn),1/m.toe.length);_i.sub(vi);let S=Math.hypot(_i.x,_i.z),D=Math.atan2(_i.y,S||.001),b=_*(n?D>0?.25:.35:e.trench||e.stance||e.contact?.4:.92);S>.4&&Math.abs(D)>.03&&Math.abs(D)<1.15&&(La.set(-_i.z,0,_i.x).divideScalar(S),Df.setFromAxisAngle(La,-D*b),fr.premultiply(Df),d.getWorldQuaternion(kt),g.quaternion.copy(kt.invert().multiply(fr)),g.updateWorldMatrix(!1,!0),M=hs(i,m)-a)}let y=!n&&!o&&!c&&!e.trench&&!e.contact,p=M<0?-M:y&&M<1.2?-M*_:0;Math.abs(p)>.02&&(g.getWorldPosition(Ze),Ze.y+=p,d.getWorldPosition(Zn),E.getWorldPosition(Jn),Zn.sub(Jn).normalize(),Jl(E,d,g,Ze,Zn,1),d.getWorldQuaternion(kt),g.quaternion.copy(kt.invert().multiply(fr)),g.updateWorldMatrix(!1,!0))}if(!c){let m=Math.min(hs(i,s.L),hs(i,s.R))-a;m<-.05&&(i.root.position.y-=m,i.root.updateMatrixWorld(!0))}if(!n||c||e.trench||e.stumb){for(let[x,v]of[[s.hl,"Left"],[s.hr,"Right"]]){if(!x||!r[v+"Hand"])continue;let g=ps(i,x)-a;g<0&&g>-9&&(r[v+"Hand"].getWorldPosition(Ze),Ze.y-=g,r[v+"ForeArm"].getWorldPosition(Zn),r[v+"Arm"].getWorldPosition(Jn),Zn.sub(Jn),Zn.y+=1.5,Zn.normalize(),Kr(i,v,Ze,Zn,1))}let m=Math.min(ps(i,s.body),c?Math.min(hs(i,s.L),hs(i,s.R)):1e9,ps(i,s.hl),ps(i,s.hr))-a;m<0&&(i.root.position.y-=m,i.root.updateMatrixWorld(!0))}}function fy(i,e,t){let n=i.bn;if(!(!n.LeftToeBase||!n.RightToeBase)){e.contact&&(n.LeftToeBase.getWorldPosition(je),n.RightToeBase.getWorldPosition(nt),i.root.position.y+=Math.max(-2.8,Math.min(2.8,.72-Math.min(je.y,nt.y))));for(let s of["Left","Right"]){let r=n[s+"Foot"],a=n[s+"Leg"],o=n[s+"UpLeg"];r.getWorldPosition(hr),n[s+"ToeBase"].getWorldPosition(If);let c=Math.min(hr.y,If.y),l=i[s];if((t||!e.contact||c>1.32||l&&l.distanceTo(hr)>3.6)&&(l=null),e.contact&&!l&&c<.92&&(l=hr.clone()),i[s]=l,!(!l&&c>=.65)){if(Ze.copy(hr),l){let h=Math.min(1,(1.32-c)*2.5,(3.6-l.distanceTo(hr))*.58);Ze.x+=(l.x-Ze.x)*h,Ze.z+=(l.z-Ze.z)*h}Ze.y+=.69-c,r.getWorldQuaternion(fr),a.getWorldPosition(zn),o.getWorldPosition(je),zn.sub(je).normalize(),Jl(o,a,r,Ze,zn,1),a.getWorldQuaternion(kt),r.quaternion.copy(kt.invert().multiply(fr))}}}}var dy=["LeftUpLeg","RightUpLeg","LeftArm","RightArm","Head","LeftForeArm","LeftHand","RightForeArm","RightHand","LeftLeg","LeftFoot","RightLeg","RightFoot"],Sa=[2.1,2.1,1.9,1.9,1.9,1,.75,1,.75,1.2,.8,1.2,.8],Ea=[.55,.55,.6,.6,.9,1.3,1.5,1.3,1.5,1,1.3,1,1.3],Xl=[[0,1],[2,3],[0,2],[1,3],[0,3],[1,2],[2,4],[3,4],[2,5],[5,6],[3,7],[7,8],[0,9],[9,10],[1,11],[11,12]],ql=[[9,11,.62],[10,12,.5],[10,0,.46],[12,1,.46],[6,2,.5],[8,3,.5],[9,2,.5],[11,3,.5],[4,0,.82],[4,1,.82],[6,0,.3],[8,1,.3]],Zr=new Map,bi=new Float32Array(39),Uf=new Float32Array(39);function py(i,e){let t=i.bn,n=i.root.position.x,s=i.root.position.z;for(let r=0;r<13;r++){let a=t[dy[r]];if(!a)return!1;let o=a.matrixWorld.elements;e[r*3]=o[12]-n,e[r*3+1]=o[13],e[r*3+2]=o[14]-s}return!0}var cn=(i,e,t)=>Math.hypot(i[e*3]-i[t*3],i[e*3+1]-i[t*3+1],i[e*3+2]-i[t*3+2]);function my(i,e){let t=new Float32Array(bi),n=new Float32Array(39),s=1;for(let l=0;l<13;l++)s=Math.max(s,t[l*3+1]);let r=ql.map(([l,h,u])=>(h===0&&l===4||h===1&&l===4?cn(t,l,h):l===9&&h===11||l===10&&h===12?cn(t,0,1):l===9||l===11?cn(t,h,h===2?0:1):l===10?cn(t,0,9)+cn(t,9,10):l===12?cn(t,1,11)+cn(t,11,12):l===6?cn(t,2,5)+cn(t,5,6):cn(t,3,7)+cn(t,7,8))*u),a=Math.sin(i.ang),o=Math.cos(i.ang);for(let l=0;l<13;l++){let h=t[l*3+1]/s,u=Math.exp(-Math.pow((h-e.lvl)/.27,2)),f=(-t[l*3]*a+t[l*3+2]*o)/6,m=1+Math.max(-.6,Math.min(.6,f*(e.side||0)));n[l*3]=(e.vx||0)*(1-u)+(e.dx||0)*e.v*u*m,n[l*3+2]=(e.vy||0)*(1-u)+(e.dy||0)*e.v*u*m,n[l*3+1]=(e.up||0)*(e.lvl<.45?1.15-h*.75:.35+(1-h)*.8)}let c={id:e.id,p:t,q:new Float32Array(t),v:n,L:r,e:0,w:1,links:Xl.map(([l,h])=>cn(t,l,h)),track:[]};return Zr.set(e.id,c.track),Zr.size>10&&Zr.delete(Zr.keys().next().value),c}var jn=new I,ds=new I,dr=new I,Py=new Ne,Ta=new st,Bl=new st,Nf=new st;function gy(i,e,t,n){let s=e.p,r=e.v,a=i.o.scale.y/(i.rs0||(i.rs0=i.o.scale.y)),o=Math.max(1,Math.ceil(n*90)),c=n/o;for(let l=0;l<o;l++){let h=e.e+=c,u=e.q;u.set(s);let f=t.hold||0,m=h<f?1500-1150*h/f:h<f+.7?26:70,x=h<f?26:h<f+.7?.9:3,v=Math.exp(-x*c);for(let M=0;M<13;M++){let _=M*3;h>=f&&(r[_+1]-=(M<4&&h>f+.3?430:225)*c),r[_]+=(bi[_]-s[_])*m*c,r[_+2]+=(bi[_+2]-s[_+2])*m*c;let y=bi[_+1]-s[_+1];r[_+1]+=y*m*c*(h<f||y<0?1:.25),r[_]*=v,r[_+1]*=v,r[_+2]*=v;let p=M===4||M<4?150:210,S=Math.hypot(r[_],r[_+1],r[_+2]);if(S>p){let D=p/S;r[_]*=D,r[_+1]*=D,r[_+2]*=D}s[_]+=r[_]*c,s[_+1]+=r[_+1]*c,s[_+2]+=r[_+2]*c}let g=(s[0]+s[3]+s[6]+s[9])/4,d=(s[2]+s[5]+s[8]+s[11])/4,E=Math.hypot(g,d);if(E>11){let M=(E-11)/E*.5;for(let _=0;_<13;_++)s[_*3]-=g*M,s[_*3+2]-=d*M}for(let M=0;M<5;M++){for(let _=0;_<Xl.length;_++){let[y,p]=Xl[_],D=_<8?cn(bi,y,p):e.links[_];Ff(s,y,p,D,_>=2&&_<8?.7:1)}for(let _=0;_<ql.length;_++){let[y,p]=ql[_];cn(s,y,p)<e.L[_]&&Ff(s,y,p,e.L[_],.6)}xy(s);for(let _=0;_<13;_++){let y=Sa[_]*a;s[_*3+1]<y&&(s[_*3+1]=y)}}if(h>f+.08)for(let M of hn.values()){let _=M.rg;if(M===i||!_||_.w<.4||!M.root.visible)continue;let y=M.root.position.x-i.root.position.x,p=M.root.position.z-i.root.position.z;if(!(Math.hypot(y,p)>34))for(let S=0;S<13;S++)for(let D=0;D<5;D++){let b=s[S*3]-_.p[D*3]-y,T=s[S*3+1]-_.p[D*3+1],A=s[S*3+2]-_.p[D*3+2],N=Math.hypot(b,T,A)||1,G=Sa[S]+Sa[D]+.7+(S<4&&D<4?1.7*((i.ms||1)+(M.ms||1)-1):.5);if(N<G){let P=Math.min(.35,(G-N)*.3)/N,L=b*P,U=T>0?T*P+.05:0,O=A*P;s[S*3]+=L,s[S*3+1]+=U,s[S*3+2]+=O,u[S*3]+=L,u[S*3+1]+=U,u[S*3+2]+=O}}}for(let M=0;M<13;M++){let _=M*3,y=r[_+1];for(let p=0;p<3;p++)r[_+p]=(s[_+p]-u[_+p])/c;if(h>f&&(r[_+1]=Math.min(r[_+1],Math.max(y,h<f+.22?95:M<5?6:34))),s[_+1]<=Sa[M]*a+.08){let p=Math.exp(-(M<4?9:4.5)*c);r[_]*=p,r[_+2]*=p,r[_+1]<0&&(r[_+1]*=-.12)}}}}function Ff(i,e,t,n,s){let r=e*3,a=t*3,o=i[a]-i[r],c=i[a+1]-i[r+1],l=i[a+2]-i[r+2],h=Math.hypot(o,c,l)||.01,u=Ea[e]+Ea[t],f=(h-n)/h*s/u,m=f*Ea[e],x=f*Ea[t];i[r]+=o*m,i[r+1]+=c*m,i[r+2]+=l*m,i[a]-=o*x,i[a+1]-=c*x,i[a+2]-=l*x}function xy(i){for(let[e,t,n,s,r,a,o,c]of _y){let l=i[t*3]-i[e*3],h=i[t*3+1]-i[e*3+1],u=i[t*3+2]-i[e*3+2],f=(i[6]+i[9]-i[0]-i[3])/2,m=(i[7]+i[10]-i[1]-i[4])/2,x=(i[8]+i[11]-i[2]-i[5])/2,v=m*u-x*h,g=x*l-f*u,d=f*h-m*l,E=Math.hypot(v,g,d)||1;v/=E,g/=E,d/=E;let M=((i[a*3]-(i[r*3]+i[o*3])/2)*v+(i[a*3+1]-(i[r*3+1]+i[o*3+1])/2)*g+(i[a*3+2]-(i[r*3+2]+i[o*3+2])/2)*d)*c-.15;if(M<0){let _=-M*c;for(let y=0;y<3;y++){let p=[v,g,d][y]*_;i[a*3+y]+=p*.6,i[o*3+y]-=p*.4}}}}var _y=[[0,1,0,0,0,9,10,1],[0,1,0,0,1,11,12,1],[2,3,0,0,2,5,6,-1],[2,3,0,0,3,7,8,-1]];function wa(i,e,t,n,s){return jn.subVectors(t,e).normalize(),ds.subVectors(s,n),ds.addScaledVector(jn,-ds.dot(jn)).normalize(),dr.crossVectors(ds,jn),i.makeBasis(dr,ds,jn),i}var Qt=[...Array(13)].map(()=>new I),gn=[...Array(13)].map(()=>new I),Hl=new I,zl=new I,In=new I,Yr=new I,Aa=new Ne,Ra=new Ne;function Of(i,e,t){i.getWorldQuaternion(Bl),Bl.premultiply(e),i.parent.getWorldQuaternion(Nf),i.quaternion.slerp(Nf.invert().multiply(Bl),t),i.updateWorldMatrix(!1,!0)}function Bf(i,e,t){let n=i.bn,s=i.root.position.x,r=i.root.position.z;for(let c=0;c<13;c++)gn[c].set(bi[c*3]+s,bi[c*3+1],bi[c*3+2]+r),Qt[c].set(e[c*3]+s,e[c*3+1],e[c*3+2]+r),t<1&&Qt[c].lerpVectors(gn[c],Qt[c],t);Hl.lerpVectors(Qt[0],Qt[1],.5),zl.lerpVectors(Qt[2],Qt[3],.5),In.lerpVectors(gn[0],gn[1],.5),Yr.lerpVectors(gn[2],gn[3],.5),wa(Aa,Qt[0],Qt[1],Hl,zl),wa(Ra,gn[0],gn[1],In,Yr),Ta.setFromRotationMatrix(Aa.multiply(Ra.transpose())),Of(n.Hips,Ta,1),n.LeftUpLeg.getWorldPosition(jn),n.RightUpLeg.getWorldPosition(ds),jn.lerp(ds,.5),n.Hips.getWorldPosition(dr),dr.add(Hl).sub(jn),n.Hips.parent.worldToLocal(dr),n.Hips.position.copy(dr),n.Hips.updateWorldMatrix(!1,!0);let a=[n.Spine02,n.Spine01,n.Spine].filter(Boolean);for(let c=0;c<a.length;c++)n.LeftArm.getWorldPosition(gn[2]),n.RightArm.getWorldPosition(gn[3]),Yr.lerpVectors(gn[2],gn[3],.5),a[c].getWorldPosition(In),wa(Aa,Qt[2],Qt[3],In,zl),wa(Ra,gn[2],gn[3],In,Yr),Ta.setFromRotationMatrix(Aa.multiply(Ra.transpose())),Of(a[c],Ta,c===a.length-1?.9:.45);n.neck&&n.Head&&_e(n.neck,n.Head,In.subVectors(Qt[4],n.neck.getWorldPosition(Yr)).normalize().clone(),.85);for(let[c,l,h,u,f,m]of[["LeftArm","LeftForeArm","LeftHand",2,5,6],["RightArm","RightForeArm","RightHand",3,7,8],["LeftUpLeg","LeftLeg","LeftFoot",0,9,10],["RightUpLeg","RightLeg","RightFoot",1,11,12]])!n[c]||!n[l]||!n[h]||(In.subVectors(Qt[f],Qt[u]),In.lengthSq()>.01&&_e(n[c],n[l],In.clone(),1),In.subVectors(Qt[m],Qt[f]),In.lengthSq()>.01&&_e(n[l],n[h],In.clone(),1));let o=9;for(let c of["LeftToeBase","RightToeBase","LeftHand","RightHand","head_end","Head","LeftFoot","RightFoot","Hips"])n[c]&&(n[c].getWorldPosition(jn),o=Math.min(o,jn.y-(c==="Hips"?1.7:.55)));o<0&&(i.root.position.y-=o),i.root.updateMatrixWorld(!0)}function yy(i,e,t,n){let s=e.rag;if(i.ms=e.mass||1,!s){i.rg&&(i.rg=null);return}if(i.root.updateMatrixWorld(!0),!py(i,bi))return;if(t.replay){let c=Zr.get(s.id);if(!c||!c.length)return;let l=0;for(;l<c.length-1&&c[l+1].e<=s.e;)l++;let h=c[l],u=c[Math.min(c.length-1,l+1)],f=u.e>h.e?Math.max(0,Math.min(1,(s.e-h.e)/(u.e-h.e))):0;for(let m=0;m<39;m++)Uf[m]=h.p[m]+(u.p[m]-h.p[m])*f;Bf(i,Uf,h.w+(u.w-h.w)*f);return}(!i.rg||i.rg.id!==s.id)&&(i.rg=my(i,s));let r=i.rg,a=Math.max(0,Math.min(.12,s.e-r.e)),o=e.clip==="getup"||e.clip==="postrise"||!["sitfall","rollfall","bighit","fall","knock","drive","drag","protect","stumble","divetackle"].includes(e.clip);if(a>0&&(gy(i,r,s,a),r.w=o?Math.max(0,r.w-a*2.6):Math.min(1,r.w+a*4),(!r.track.length||r.e-r.track[r.track.length-1].e>.024)&&(r.track.push({e:r.e,w:r.w,p:new Float32Array(r.p)}),r.track.length>150&&r.track.shift())),r.w>.01){let c=r.w*r.w*(3-2*r.w);Bf(i,r.p,c)}}F.ragdoll=!0;var Ia=[[2,1],[1.6,1],[1.3,1],[1.1,2],[.9,2],[.75,0]],Qn={tier:0,top:0,auto:!0,avg:16.7,n:0,calm:0,wait:0,from:null,fails:0,last:0,saved:null,start(i){this.top=i?1:0,this.tier=i?2:0;try{let e=JSON.parse(localStorage.getItem("bl7q")||"null");e&&e.top===this.top&&e.tier>=this.top&&e.tier<Ia.length&&(this.tier=e.tier)}catch{}},save(){try{localStorage.setItem("bl7q",JSON.stringify({top:this.top,tier:this.tier}))}catch{}},set(i){this.tier=i,this.n=0,this.calm=0,this.wait=1200},tick(i,e){if(!(!this.auto||!(i>0)||i>250)){if(this.wait>0){this.wait-=i,this.wait<=0&&(this.avg=null);return}if(this.avg=this.avg==null?i:this.avg+(i-this.avg)*.04,this.n++,!(this.n<50)){if(this.from){let t=this.from;if(this.from=null,t.up){if(this.avg>19.5){this.fails++,this.set(t.tier);return}this.save()}else if(this.avg>t.avg*.93){if(++this.dull>=2){this.auto=!1,this.set(t.home),this.save();return}}else this.dull=0,this.save();!t.up&&this.dull?this.home=t.home:this.home=null}if(this.avg>19.5&&(!e||this.avg>25)&&this.tier<Ia.length-1){this.from={avg:this.avg,tier:this.tier,home:this.home??this.tier},this.set(this.tier+1);return}this.avg<17.6?(this.calm+=i,this.calm>1e4&&!e&&this.tier>this.top&&this.fails<2&&(this.from={avg:this.avg,tier:this.tier,up:!0},this.set(this.tier-1))):this.calm=0}}},dull:0,home:null};F.quality=Qn;ze.tonemapping_pars_fragment=ze.tonemapping_pars_fragment.replace("vec3 CustomToneMapping( vec3 color ) { return color; }",`vec3 CustomToneMapping( vec3 color ) {
 color*=toneMappingExposure;
 float l=dot(color,vec3(.2126,.7152,.0722));color=max(vec3(0.),mix(vec3(l),color,1.14));
 float x=min(color.r,min(color.g,color.b)),o=x<.08?x-6.25*x*x:.04;color-=o;
 float peak=max(color.r,max(color.g,color.b)),k=.74;if(peak<k)return color;
 float d=1.-k,np=1.-d*d/(peak+d-k);color*=np/peak;
 float gm=1.-1./(.16*(peak-np)+1.);return mix(color,vec3(np),gm);
}`);var Yl=[{st:[[0,"#1467d8"],[.45,"#39a9f5"],[.8,"#9fe2ff"],[1,"#e6faff"]],cl:"#ffffff",cs:"#b9dcf2",n:15,far:"#9cc9e6",near:"#6ea6cf",kind:"docks",sun:["#fff7cf",.62,.42,70]},{st:[[0,"#2f8f8a"],[.5,"#7fcfae"],[.85,"#d8f3bf"],[1,"#fbffe0"]],cl:"#f6ffe6",cs:"#b5dcb8",n:12,far:"#9ecb9f",near:"#5f9a72",kind:"swamp",sun:["#fffbd0",.3,.6,90]},{st:[[0,"#3c1f63"],[.4,"#b23a5c"],[.75,"#ff8743"],[1,"#ffd27a"]],cl:"#ffb27a",cs:"#8d3a5e",n:14,far:"#b9504a",near:"#6d2b45",kind:"works",sun:["#fff0b0",.5,.86,120]},{st:[[0,"#080a26"],[.5,"#231a5c"],[.85,"#5b34a2"],[1,"#a65ad6"]],cl:"#4c3a96",cs:"#251b58",n:8,far:"#3a2a7c",near:"#1c1444",kind:"city",stars:1,sun:["#f4ecff",.7,.3,40]},{st:[[0,"#1a2f86"],[.45,"#4a6fe0"],[.8,"#ff9fa8"],[1,"#ffe0a6"]],cl:"#ffd0c4",cs:"#8b7fd0",n:13,far:"#6f7fd2",near:"#35479c",kind:"city",lit:1,sun:["#fff3c4",.42,.84,95]}];function vy(i){let e=Yl[i]||Yl[0],t=document.createElement("canvas"),n=t.width=2048,s=t.height=768,r=t.getContext("2d"),a=31+i*97,o=()=>(a=(a*16807+11)%2147483647,a/2147483647),c=s*.86,l=r.createLinearGradient(0,0,0,c);for(let[u,f]of e.st)l.addColorStop(u,f);if(r.fillStyle=l,r.fillRect(0,0,n,s),e.stars)for(let u=0;u<260;u++){r.fillStyle="rgba(255,255,255,"+(.3+o()*.7)+")";let f=o()<.1?3:1.6;r.fillRect(o()*n,o()*c*.7,f,f)}for(let u of[0,.5]){let f=(e.sun[1]+u)%1*n,m=e.sun[2]*c,x=e.sun[3],v=r.createRadialGradient(f,m,x*.3,f,m,x*3.4);v.addColorStop(0,e.sun[0]),v.addColorStop(.22,e.sun[0]+"aa"),v.addColorStop(1,e.sun[0]+"00"),!u&&(r.fillStyle=v,r.fillRect(f-x*4,m-x*4,x*8,x*8),r.fillStyle="#fff",r.beginPath(),r.arc(f,m,x*.42,0,7),r.fill())}let h=(u,f,m)=>{for(let[x,v,g]of[[e.cs,m*.16,1],[e.cl,0,.94]]){r.fillStyle=x,r.beginPath();let d=a;for(let E=0;E<7;E++){let M=E/6-.5,_=m*(.62-Math.abs(M)*.78)*g*(.8+(d>>E&3)*.1);r.moveTo(u+M*m*3.2+_,f+v),r.arc(u+M*m*3.2,f+v-_*.35,Math.max(4,_),0,7)}r.fill(),r.fillRect(u-m*1.5,f+v-m*.02,m*3,m*.2*g)}};for(let u=0;u<e.n;u++){let f=26+o()*58,m=c*(.3+o()*.5);h(f*2+o()*(n-f*4),m,f*(.55+m/c*.6))}return[[e.far,1],[e.near,.62]].forEach(([u,f],m)=>{r.fillStyle=u;for(let x=0;x<n;){let v=26+o()*64,g=(40+o()*o()*170)*f;if(e.kind==="swamp")r.beginPath(),r.arc(x+v/2,c-g*.6,v*.8,0,7),r.fill(),r.fillRect(x+v*.4,c-g*.6,v*.18,g);else if(e.kind==="works"&&o()<.35)r.beginPath(),r.moveTo(x,c),r.lineTo(x+9,c-g*1.35),r.lineTo(x+23,c-g*1.35),r.lineTo(x+32,c),r.fill();else if(e.kind==="docks"&&o()<.3){let d=c-g*1.15;r.fillRect(x+6,d,7,c-d),r.fillRect(x+34,d,7,c-d),r.fillRect(x-30,d,112,7),r.fillRect(x+20,d-26,6,28),r.lineWidth=3,r.strokeStyle=u,r.beginPath(),r.moveTo(x-28,d),r.lineTo(x+23,d-26),r.lineTo(x+80,d),r.stroke()}else if(r.fillRect(x,c-g,v,g+2),(e.lit||e.stars)&&m){let d=r.fillStyle;for(let E=6;E<v-8;E+=11)for(let M=8;M<g-6;M+=13)o()<.42&&(r.fillStyle=o()<.7?"#ffdf86":"#8ff0ff",r.fillRect(x+E,c-g+M,5,6));r.fillStyle=d}x+=v*(.75+o()*.5)}r.fillRect(0,c-10*f,n,s)}),t}function My(i){if(F.dome||(F.dome=new Ce(new os(2600,2600,2400,40,1,!0),new lt({side:$t,fog:!1,toneMapped:!1,depthWrite:!1})),F.dome.renderOrder=-20,F.dome.frustumCulled=!1,Le.add(F.dome),F.skyT=[],F.domeTop=new Ce(new ta(2620,24).rotateX(Math.PI/2),new lt({fog:!1,toneMapped:!1,depthWrite:!1})),F.domeTop.renderOrder=-21,F.domeTop.frustumCulled=!1,Le.add(F.domeTop)),!F.skyT[i]){let e=new Bt(vy(i));e.colorSpace=Ye,e.wrapS=dn,e.repeat.set(2,1),F.skyT[i]=e}F.dome.material.map=F.skyT[i],F.dome.material.needsUpdate=!0,F.domeTop.material.color.set(Yl[i].st[0][1])}var Zl=5.3;function by(i){let e=new an;for(let t of i){let n=new Int16Array(ms(t.p)),s=new Float32Array(n.length);for(let c=0;c<n.length;c++)s[c]=n[c]/32;let r=new At;r.setAttribute("position",new rt(s,3)),r.setAttribute("normal",new rt(new Int8Array(ms(t.q)),3,!0)),r.setIndex(new rt(new(t.w?Uint32Array:Uint16Array)(ms(t.i)),1));let a=t.n==="ground"||t.n==="path",o=new Ce(r,new yt({color:new Te(t.c[0],t.c[1],t.c[2]),roughness:t.n==="gold"||t.n==="yellow"?.38:.78,metalness:0,envMapIntensity:.7,emissive:new Te(t.c[0],t.c[1],t.c[2]),emissiveIntensity:a||/turf|line|white/.test(t.n)?0:.3}));o.receiveShadow=!0,o.castShadow=!a,e.add(o)}return e.position.set(600,0,F.FW/2),Le.add(e),e}function Hf(i){if(!i){for(let e of F._hid)e.visible=!0;F._hid.length=0,F.stage.visible=!1;return}F._hid=[],F.stage.visible=!0;for(let e of Le.children)e.visible&&!e.isLight&&e!==F.stage&&e!==F.dome&&e!==F.domeTop&&!e.userData.actor&&(e.visible=!1,F._hid.push(e))}var kl=/^(run|sprint|carry)/,Sy=i=>i==="sprint"?6/13:i[3]==="_"?0:2/12;F.frame=function(i){if(!F.ready)return!1;let e=us.getBoundingClientRect(),t=performance.now();Qn.last&&!i.replay&&Qn.tick(t-Qn.last,!!i.busy),Qn.last=t;let[n,s]=Ia[Qn.tier],r=Math.min(n,Math.max(1,window.devicePixelRatio||1)),a=Math.round(e.width*r),o=Math.round(e.height*r);if(F._fn=(F._fn||0)+1,Rt.shadowMap.enabled!==s>0&&(Rt.shadowMap.enabled=s>0,un.castShadow=s>0),Rt.shadowMap.autoUpdate=s===1,s>1&&(F._fn%s===0||i.repReset)&&(Rt.shadowMap.needsUpdate=!0),(qt.width!==a||qt.height!==o||F._l!==e.left||F._t!==e.top)&&(Rt.setSize(a,o,!1),qt.style.left=e.left+"px",qt.style.top=e.top+"px",qt.style.width=e.width+"px",qt.style.height=e.height+"px",F._l=e.left,F._t=e.top,i.sky&&(qt.style.backgroundImage="url("+i.sky+"),linear-gradient(#05081a,#1a1740 20%,#2a2a5a 28%,#11141f 28.2%)",qt.style.backgroundSize=340/Kn*e.width+"px "+190/ln*e.height+"px,100% 100%",qt.style.backgroundPosition="0 "+-34/ln*e.height+"px,0 0",qt.style.backgroundRepeat="repeat-x,no-repeat")),i.mood&&F._mood!==i.mood.k){F._mood=i.mood.k,My(i.mood.k),F.hemi.color.set(i.mood.hs||13952255),F.hemi.groundColor.set(i.mood.hg||4210785);{let _=i.mood.nite||0,y=i.mood.lum||1;F.beamMat.opacity=.075*_,F.beamMat.visible=_>.05,F.glowMat.opacity=.82*_,F.glowMat.visible=_>.05;for(let p of F.tone)p.color.setScalar(y);for(let p of F.apron)p.color.set(i.mood.ap||1782564);Vf.value.set(i.mood.rim||16777215).multiplyScalar(i.mood.rk||.5)}if(un.intensity=i.mood.sun,un.color.set(i.mood.sc),F.hemi.intensity=i.mood.hemi,F.rim&&F.rim.color.set(i.mood.rim||i.mood.sc),F.beamMat&&F.beamMat.color.set(i.mood.sc),F.glowMat&&F.glowMat.color.set(i.mood.sc),Le.fog&&Le.fog.color.set(i.mood.fog||1119263),Le.fog&&(Le.fog.near=i.mood.fn||780,Le.fog.far=i.mood.ff||2200),Rt.toneMappingExposure=i.mood.ex||1,F.dGroups&&F.dGroups.forEach((_,y)=>_.visible=y===i.mood.k),F.atmo){let _=F.atmo.cfg[i.mood.k]||F.atmo.cfg[0];F.atmo.mat.color.setHex(_.col),F.atmo.mat.size=_.sz,F.atmo.mat.opacity=_.op}}if(F.atmo&&(F.atmo.pts.visible=!i.solo,!i.solo)){let _=F.atmo,y=_.cfg[F._mood||0]||_.cfg[0],p=_.pos,S=_.seed,D=i.now/1e3,b=Math.min(.05,i.dt||.016);for(let T=0;T<_.N;T++){let A=T*3,N=S[A+1];p[A]+=y.vx*b*N+Math.sin(D*1.3+S[A])*y.sw*b*.35,p[A+1]+=y.vy*b*N+Math.cos(D*1.7+S[A])*y.sw*b*.25,p[A+2]+=Math.cos(D*1.1+S[A])*y.sw*b*.3,p[A+1]<4?p[A+1]=120:p[A+1]>125&&(p[A+1]=6),p[A]<0?p[A]+=F.FL:p[A]>F.FL&&(p[A]-=F.FL),p[A+2]<-45?p[A+2]=F.FW+40:p[A+2]>F.FW+45&&(p[A+2]=-40)}_.pts.geometry.attributes.position.needsUpdate=!0}if(F.dPulse&&F._mood!=null){let _=i.now/420;for(let y=0;y<F.dPulse.length;y++){let p=F.dPulse[y];if(p.d===F._mood){let S=.88+.18*Math.sin(_+y*1.3);p.m.scale.set(S,S,S)}}}if(i.tex&&i.texKey!==Mf&&(Mf=i.texKey,fs.image=i.tex,fs.needsUpdate=!0,F.endCaps[0].material.color.set(i.teams[1].c1),F.endCaps[1].material.color.set(i.teams[0].c1)),i.hud&&F.drawJumbo){let _=i.hud.s0+"_"+i.hud.s1+"_"+i.hud.q+"_"+i.hud.cl+"_"+i.hud.dn+"_"+i.hud.n0;F._jKey!==_&&(F._jKey=_,F.drawJumbo(i.hud))}let c=i.camDir,l=i.cam.x,h=i.cam.l,u=i.foc||zf,f=i.ch||D_;F._foc!==u&&(F._foc=u,Yn.fov=2*Math.atan((ln-Mi)/u)*180/Math.PI,Yn.setViewOffset(Kn,2*(ln-Mi),0,ln-Mi-Mi,Kn,ln),Yn.updateProjectionMatrix()),Yn.position.set(l,f,h),Yn.lookAt(l+c,f,h);let m=l+c*260;un.position.set(m-c*160,420,h-240),un.target.position.set(m,0,i.FW/2),i.stage&&(un.position.set(m+150,330,i.FW/2+190),un.target.position.set(600,0,i.FW/2)),Vl.visible=Gl.visible=i.lines,Vl.position.set(i.los,.25,i.FW/2),Gl.position.set(i.fdx,.3,i.FW/2);let x=Math.min(.05,i.dt),v=i.rNow!=null?i.rNow:i.now;for(let _ of i.players){let y=_.a3,p=ty(_,y);if(p.ang==null||i.solo||i.replay||i.repReset||p.px==null||Math.hypot(_.x-p.px,_.y-p.pz)>95)p.ang=_.ang,p.px=_.x,p.pz=_.y;else{let ee=1-Math.exp(-x*42);p.px+=(_.x-p.px)*ee,p.pz+=(_.y-p.pz)*ee}let S=Pa(y.face??_.ang,p.ang);i.replay&&y.face!=null&&(p.ang=y.face),i.replay||(p.ang+=S*(1-Math.exp(-x*(y.clip==="throw"||y.thrLock?52:21))));let D=22.5/p.bh*y.h*([1.04,1,1.05,.9][p.bi]||1),b=p.bi===y.body&&y.w||1;p.o.scale.set(D*b,D,D*b);let T=y.qbPkt&&y.clip!=="throw"&&!i.solo?Math.abs(Math.sin(v/175+p.ph))*(y.qbPkt===2?.42:.22):0;if(p.root.position.set(p.px+(y.pullX||0),(y.lift||0)+T,p.pz+(y.pullY||0)),p.root.rotation.y=Math.PI/2-(p.ang+(y.spin||0)),p.sh){p.sh.visible=!i.solo||i.solo===_.t+"_"+_.i;let ee=Math.max(0,y.lift||0),te=Math.max(.55,1-ee*.022)*(b*.6+.5);p.sh.position.set(p.root.position.x,i.stage?Zl+.12:.2,p.root.position.z),p.sh.rotation.y=-p.ang;let j=["knock","fall","bighit","sitfall","rollfall","trip"].includes(y.clip);p.sh.scale.set(te*(j?1.65:1.07),1,te*(j?.87:.73)),p.sh.material.opacity=Math.max(.14,.62-ee*.018)}let A=kl.test(y.clip)&&!y.stance&&!i.solo,N=(y.spinP||0)*.28*(y.spin>=0?1:-1),G=(y.spinP||0)*.26,P=A?Math.max(-.27,Math.min(.17,y.fwdA!=null?y.fwdA*(y.fwdA<0?62e-5:34e-5):(y.accF||0)*.24/(y.mass||1))):0,L=(y.bank||0)+(A?Math.max(-.36,Math.min(.36,-(y.latA||0)*58e-5-S*.2*(y.mass||1))):0)+N,U=(y.trench?.07:0)+(y.stumb?.28:A?Math.min(.24,(y.clip[3]==="_"?.02:y.clip==="sprint"?.14:(y.rate||1)*.1)+P):0)+G;i.repReset?(p.bank=L,p.lean=U,p.ix=0,p.iz=0):(p.bank=(p.bank||0)+(L-(p.bank||0))*Math.min(1,x*12),p.lean=(p.lean||0)+(U-(p.lean||0))*Math.min(1,x*11));let O=0,W=0;if(y.impT>0){let ee=Math.cos(p.ang),te=Math.sin(p.ang),j=Math.min(1,y.impT*4.5);O=((y.impX||0)*ee+(y.impY||0)*te)*j*.34,W=(-(y.impX||0)*te+(y.impY||0)*ee)*j*.34}p.ix=(p.ix||0)+(O-(p.ix||0))*Math.min(1,x*22),p.iz=(p.iz||0)+(W-(p.iz||0))*Math.min(1,x*22);let k=y.contact?.16:1;{let ee=0,te=0;if(y.tilt){let ae=Math.cos(p.ang),B=Math.sin(p.ang);ee=(y.tilt[0]*ae+y.tilt[1]*B)*.5,te=(-y.tilt[0]*B+y.tilt[1]*ae)*.52}let j=i.repReset?1:Math.min(1,x*13);p.tf=(p.tf||0)+(ee-(p.tf||0))*j,p.tl=(p.tl||0)+(te-(p.tl||0))*j}p.o.rotation.z=p.bank-p.iz*k-p.tl,p.o.rotation.x=p.lean+p.ix*k+p.tf;let K=Vi[y.clip]?y.clip:"idle",V=0;if(A&&!i.replay){let ee=Math.hypot(p.px-(p.lastX??p.px),p.pz-(p.lastZ??p.pz)),te=y.trench?.64:y.speed>5&&x>0?Math.max(.12,Math.min(1.2,ee/(x*y.speed))):1,j=p.acts[K].getClip().duration||.5;p.stride=((p.stride??p.ph%1)+x*te*(y.rate||1)*Math.max(.88,Math.min(1.12,1/y.h))/j)%1}p.lastX=p.px,p.lastZ=p.pz;let q=1-Math.exp(-x*(y.contact?28:i.replay?32:y.t!=null?K==="getup"?9:K==="throw"?45:25:A?18:14));for(let ee in p.acts){let te=p.w[ee]||0,j=ee===K?1:0,ae=i.repReset?j:te+(j-te)*q;p.w[ee]=ae,V+=ae}for(let ee in p.acts){let te=p.acts[ee];te.setEffectiveWeight(p.w[ee]/(V||1));let j=te.getClip().duration||1;if(ee===K&&y.t!=null)te.paused=!0,te.time=Math.max(0,Math.min(j-.02,y.t));else if(ee===K&&i.replay&&y.rt!=null)te.paused=!0,te.time=(y.rt%j+j)%j;else if(A&&!i.replay&&kl.test(ee))te.paused=!0,te.time=(p.stride+Sy(ee))%1*j;else{if(te.paused&&ee!==K)continue;te.paused=!1,te.timeScale=kl.test(ee)?y.rate||1:y.irate||1}}if(p.mixer.update(x),p.st=i.repReset?y.stance?1:0:(p.st||0)+((y.stance?1:0)-(p.st||0))*Math.min(1,x*(y.stance?16:12)),y.stance&&(p.sk=y.stance,p.sm=y.mir),p.st>.02&&p.sk&&ry(p,p.ang,p.sk,p.sm,p.st,v),p.tw=i.repReset?y.trench?1:0:(p.tw||0)+((y.trench?1:0)-(p.tw||0))*Math.min(1,x*(y.trench?18:14)),y.trench&&(p.tr=y.trench),p.tw>.02&&p.tr&&p.st<.5&&oy(p,p.ang,p.tr,p.tw,v),p.pw=i.repReset?y.pose?1:0:(p.pw||0)+((y.pose?1:0)-(p.pw||0))*Math.min(1,x*9),y.pose&&(p.pk=y.pose,p.pd=y.poseDir),p.pw>.02&&p.pk&&p.bn.RightArm&&p.bn.LeftArm){p.root.updateMatrixWorld(!0),Wf(p,p.ang);let ee=p.fx,te=p.fz,j=p.bn,ae=B=>Sn.set(ee*B[0]-te*B[1],B[2],te*B[0]+ee*B[1]).clone();if(p.pk==="point"){let B=Math.sin(v/260)*.12;_e(j.RightArm,j.RightForeArm,ae([.8,.55+B,.3]),p.pw),_e(j.RightForeArm,j.RightHand,ae([.9,.35+B,.25]),p.pw)}else if(p.pk==="wrap")_e(j.RightArm,j.RightForeArm,ae([.88,.48,-.12]),p.pw),_e(j.RightForeArm,j.RightHand,ae([.62,-.55,.08]),p.pw),_e(j.LeftArm,j.LeftForeArm,ae([.88,-.48,-.12]),p.pw),_e(j.LeftForeArm,j.LeftHand,ae([.62,.55,.08]),p.pw);else if(p.pk==="brace")_e(j.LeftArm,j.LeftForeArm,ae([.62,-.52,-.36]),p.pw),_e(j.LeftForeArm,j.LeftHand,ae([.88,-.24,-.12]),p.pw);else if(p.pk==="swat"){let B=y.swatP!=null?y.swatP:.5,ke=Math.sin(B*Math.PI),ye=.85*ke-.25*(B>.5?(B-.5)*2:0);_e(j.RightArm,j.RightForeArm,ae([.48+.42*B,.26,ye]),p.pw),_e(j.RightForeArm,j.RightHand,ae([.65+.3*B,.08,ye+.16]),p.pw),_e(j.LeftArm,j.LeftForeArm,ae([.25,-.52,-.25]),p.pw)}else if(p.pk==="stiff"){let B=y.swatP==null?1:Math.min(1,(1-y.swatP)*2.6),ke=y.swatDir==null?-.16:Math.max(-1.1,Math.min(.14,Pa(y.swatDir,p.ang)));_e(j.LeftArm,j.LeftForeArm,ae([Math.cos(ke),Math.sin(ke)-.12,.14]),p.pw*B),_e(j.LeftForeArm,j.LeftHand,ae([Math.cos(ke),Math.sin(ke),.12]),p.pw*B)}else if(p.pk==="teeter"){let B=v/85+p.ph,ke=.45+.55*(y.poseK||.5);_e(j.LeftArm,j.LeftForeArm,ae([.2+.35*Math.cos(B),-.95,.25+.45*Math.sin(B)]),p.pw*ke),_e(j.LeftForeArm,j.LeftHand,ae([.3+.5*Math.cos(B+.6),-.75,.35+.5*Math.sin(B+.6)]),p.pw*ke)}else if(p.pk==="take"&&p.pd){let B=Math.hypot(p.pd[0],p.pd[1])||1,ke=p.pd[0]/B,ye=p.pd[1]/B;for(let Se of["Right","Left"]){let le=j[Se+"Arm"],et=j[Se+"ForeArm"],ve=j[Se+"Hand"];if(!le||!et||!ve)continue;let C=Se==="Right"?1:-1;_e(le,et,ae([.55,C*.5,-.45]),p.pw),_e(et,ve,ae([.85,-C*.15,.1]),p.pw)}}else{let B=Math.abs(Math.sin(v/170))*.5;_e(j.RightArm,j.RightForeArm,ae([.1,.45,.9+B]),p.pw),_e(j.RightForeArm,j.RightHand,ae([.05,.2,1]),p.pw),_e(j.LeftArm,j.LeftForeArm,ae([.1,-.45,.9+B]),p.pw),_e(j.LeftForeArm,j.LeftHand,ae([.05,-.2,1]),p.pw)}}if(p.pl=(p.pl||0)+((y.plant&&A?y.plant[0]:0)-(p.pl||0))*Math.min(1,x*(y.plant?30:11)),y.plant&&(p.plS=y.plant[1]),p.pl>.03&&A){let ee=p.bn,te=p.plS>0?"Right":"Left",j=p.plS>0?"Left":"Right",ae=B=>{let ke=Math.cos(p.ang),ye=Math.sin(p.ang);return new I(ke*B[0]-ye*B[1],B[2],ye*B[0]+ke*B[1]).normalize()};p.root.position.y-=1.7*p.pl*D/(22.5/p.bh),p.root.updateMatrixWorld(!0),_e(ee[te+"UpLeg"],ee[te+"Leg"],ae([.34,p.plS*.62,-.86]),p.pl),_e(ee[te+"Leg"],ee[te+"Foot"],ae([.02,p.plS*.5,-.95]),p.pl),_e(ee[j+"UpLeg"],ee[j+"Leg"],ae([.5,p.plS*.12,-.75]),p.pl*.7),_e(ee[j+"Leg"],ee[j+"Foot"],ae([-.6,p.plS*.1,-.7]),p.pl*.6)}y.contact||y.secure||["rollfall","sitfall","postrise","getup","bighit"].includes(K)?fy(p,y,i.repReset||i.dt>.08):p.Left=p.Right=null,yy(p,y,i,x),uy(p,y,i,A);let z=i.ball.fly,X=!i.ball.holder&&z&&z.tgt===_&&z.dur-z.t<.4&&y.clip!=="knock"&&y.clip!=="fall"&&y.clip!=="bighit"&&y.clip!=="jumpcatch",ne=y.clip==="throw",ge=X||y.secure&&i.ball.holder===_||i.ball.holder===_&&!ne&&y.clip!=="knock"&&y.clip!=="fall"&&y.clip!=="bighit"&&y.clip!=="jumpcatch";y.give&&(p.gv=y.give);let fe=X?"reach":y.secure||y.contact||y.clip==="sitfall"||y.clip==="rollfall"?"cradle":y.give?"give":y.cradle?"cradle":y.show?"show":y.qb?"ready":"tuck";if(ge&&(p.mode=fe),ne?p.hold=0:i.repReset?p.hold=ge?1:0:p.hold+=((ge?1:0)-p.hold)*Math.min(1,x*(fe==="cradle"||fe==="ready"||i.replay?28:16)),p.hold>.02&&(p.root.updateMatrixWorld(!0),sy(p,p.ang+(y.spin||0),p.mode,p.hold,y.wind,0,y.clip==="spin",y.clip==="carry")),p.meshes&&p.meshes.length){let ee=.48,te=.48;X||y.clip==="jumpcatch"||y.clip==="divecatch"?(ee=.06,te=.06):i.ball.holder===_&&!ne?p.mode==="ready"||p.mode==="cradle"||p.mode==="give"?(ee=.86,te=.86):p.mode==="show"?(ee=1,te=.42):(ee=1,te=p.pk==="stiff"&&p.pw>.3?.05:.66):y.grip?ee=te=.15+.65*y.grip[2]:ne?(ee=.82,te=.35):y.clip.startsWith("run")||y.clip==="sprint"?(ee=.62,te=.62):y.clip==="cel_pound"||y.clip==="cel_stomp"?ee=te=.95:(y.clip.startsWith("idle")||y.clip==="celebrate"||y.clip==="dance"||y.clip==="victory")&&(ee=.22,te=.22);let j=i.repReset?1:Math.min(1,x*18);p.gR=(p.gR||0)+(ee-(p.gR||0))*j,p.gL=(p.gL||0)+(te-(p.gL||0))*j;for(let ae of p.meshes)ae.morphTargetInfluences&&ae.morphTargetInfluences.length>=2&&(ae.morphTargetInfluences[0]=p.gR,ae.morphTargetInfluences[1]=p.gL)}{let ee=0,te=0;if(y.look&&!i.solo&&!y.contact&&y.clip!=="sitfall"&&y.clip!=="rollfall"&&y.clip!=="bighit"&&y.clip!=="flip"&&y.clip!=="throw"&&y.clip!=="spin"){let ae=y.look[0]-p.px,B=y.look[1]-p.pz,ke=Math.hypot(ae,B);ke>10&&(ee=Math.max(-.92,Math.min(.92,Pa(Math.atan2(B,ae),p.ang))),te=Math.max(-.38,Math.min(.38,Math.atan2((y.look[2]||14)-16,ke))))}let j=Math.min(1,x*10);if(p.lyaw=(p.lyaw||0)+(ee-(p.lyaw||0))*j,p.lpit=(p.lpit||0)+(te-(p.lpit||0))*j,(Math.abs(p.lyaw)>.02||Math.abs(p.lpit)>.02)&&p.bn.Head){let ae=p.bn;ae.neck&&(fn.setFromAxisAngle(Et.set(0,1,0),-p.lyaw*.42),ae.neck.quaternion.multiply(fn)),fn.setFromAxisAngle(Et.set(0,1,0),-p.lyaw*.58),kt.setFromAxisAngle(Et.set(1,0,0),-p.lpit*.7),ae.Head.quaternion.multiply(fn).multiply(kt)}}if(W_(p,y,i,x),i.ball.holder===_&&p.hand){p.root.updateMatrixWorld(!0);let ee=p.bn,te=ne?Math.cos(p.ang):p.fx!=null?p.fx:Math.cos(p.ang),j=ne?Math.sin(p.ang):p.fx!=null?p.fz:Math.sin(p.ang),ae=-j,B=te;if(ee.RightForeArm){ee.RightForeArm.getWorldPosition(je),p.hand.getWorldPosition(nt),zt.copy(nt).sub(je);let ke=Math.max(2,zt.length()),ye=ne?"throw":y.clip==="jumpcatch"?"cradle":p.mode,Se=9,le=p.px,et=p.pz;if(ee.RightArm&&ee.LeftArm){let Z=Et.clone();ee.RightArm.getWorldPosition(Z);let ie=Sn.clone();ee.LeftArm.getWorldPosition(ie),Se=Math.max(4,Z.distanceTo(ie)),le=(Z.x+ie.x)/2,et=(Z.z+ie.z)/2}let ve=.82;if(Ae.scale.set(1.4,ve,ve),ye==="throw")Ae.position.copy(nt).addScaledVector(zt,.18),Ae.position.y+=.28,$e.set(te,.18,j).normalize(),bt.set(0,1,0),Ht.crossVectors($e,bt).normalize(),bt.crossVectors(Ht,$e).normalize(),Ae.quaternion.setFromRotationMatrix(Ma.makeBasis($e,bt,Ht));else if((ye==="ready"||ye==="cradle"||ye==="give")&&ee.LeftHand){ee.LeftHand.getWorldPosition(Sn);let Z=ye==="ready"?.52:.5,ie=Ht.set(0,0,0);ee.LeftForeArm&&(ee.LeftForeArm.getWorldPosition($e),ie.copy(Sn).sub($e));let se=je.copy(nt).addScaledVector(zt,.28),re=Sn.clone().addScaledVector(ie,.28);Ae.position.set(se.x*Z+re.x*(1-Z)+te*.45,se.y*Z+re.y*(1-Z)+.26,se.z*Z+re.z*(1-Z)+j*.45),$e.set(te*.48-ae*.18,.72,j*.48-B*.18).normalize(),bt.set(te*.68,.42,j*.68).normalize(),Ht.crossVectors($e,bt).normalize(),bt.crossVectors(Ht,$e).normalize(),Ae.quaternion.setFromRotationMatrix(Ma.makeBasis($e,bt,Ht));let xe=Ae.position.x-le,ce=Ae.position.z-et,de=Math.hypot(xe,ce)||1,Ee=Se*.28+ve;if(de<Ee&&(Ae.position.x=le+xe/de*Ee,Ae.position.z=et+ce/de*Ee),y.secure&&ee.Hips){ee.Hips.getWorldPosition(It),ee.LeftArm.getWorldPosition(je),ee.RightArm.getWorldPosition(nt),xn.subVectors(nt,je).normalize(),Et.copy(je).lerp(nt,.5),Sn.subVectors(Et,It).normalize(),zt.crossVectors(Sn,xn).normalize(),Ze.copy(Et).lerp(It,.37).addScaledVector(zt,Se*(p.bi===3?.62:.41)+.88),Ze.y=Math.max(1.05,Ze.y);let Pe=y.fold||0;Ae.position.lerp(Ze,Pe),fn.setFromUnitVectors($e.set(1,0,0),xn),Ae.quaternion.slerp(fn,Pe);for(let oe of[-1,1])Ze.copy(Ae.position).addScaledVector(xn,1.34*oe),zn.copy(xn).multiplyScalar(oe).addScaledVector(Sn,-1.5),Kr(p,oe===1?"Right":"Left",Ze,zn,Pe)}}else if(ye==="show")Ae.position.copy(nt).addScaledVector(zt,.22),Ae.position.y+=.68,$e.copy(zt).normalize(),bt.set(te,.2,j).normalize(),Ht.crossVectors($e,bt).normalize(),bt.crossVectors(Ht,$e).normalize(),Ae.quaternion.setFromRotationMatrix(Ma.makeBasis($e,bt,Ht));else{$e.copy(zt).normalize(),bt.set(ae*.08+te*.08,.99,B*.08+j*.08),bt.addScaledVector($e,-bt.dot($e)),bt.lengthSq()<1e-4&&bt.set(0,1,0),bt.normalize(),Ht.crossVectors($e,bt).normalize(),Ht.x*ae+Ht.z*B<0&&Ht.negate();let Z=Math.max(.56,Math.min(1.36,ke*(Dt[p.bi]&&Dt[p.bi].faRatio||.22)));Ae.position.copy(je).addScaledVector($e,ke*(y.clip==="stiff"||y.clip==="stumble"?.64:.46)).addScaledVector(bt,Z+ve*.72).addScaledVector(Ht,-.22);let ie=ee.Spine||ee.Hips,se=ee.Spine02||ee.Spine01||ee.RightArm;if(ie&&se){let de=new I,Ee=new I;ie.getWorldPosition(de),se.getWorldPosition(Ee);let Pe=Ee.clone().sub(de),oe=Pe.lengthSq()||1,it=Math.max(0,Math.min(1,Ae.position.clone().sub(de).dot(Pe)/oe)),Xe=de.addScaledVector(Pe,it),Fe=Ae.position.clone().sub(Xe);Fe.y=0;let Re=Fe.length()||.01,be=Se*.25+ve*.72;if(Re<be){let He=be-Re;Ae.position.x+=(ae*.82+te*.57)*He,Ae.position.z+=(B*.82+j*.57)*He}}{let de=Math.max(0,Math.min(1,Ae.position.clone().sub(je).dot($e)/ke)),Ee=je.clone().addScaledVector($e,de*ke),Pe=Ae.position.distanceTo(Ee),oe=Z+ve*.72;Pe<oe&&Ae.position.addScaledVector(bt,oe-Pe)}let re=$e.clone().addScaledVector(Ht,-.08).normalize(),xe=bt.clone().multiplyScalar(.45).addScaledVector(Ht,.89).normalize(),ce=new I().crossVectors(re,xe).normalize();xe.crossVectors(ce,re).normalize(),Ae.quaternion.setFromRotationMatrix(Ma.makeBasis(re,xe,ce))}let w=_.t+"_"+_.i;(F._bh!==w||i.repReset)&&(F._bh=w,F._bt=i.replay||i.repReset?1:0),i.replay&&(F._bt=1),F._bt=Math.min(1,(F._bt||0)+x*(ye==="throw"||ye==="cradle"?24:14)),F._bt<1&&F._bp?(Et.copy(Ae.position),Ae.position.copy(F._bp).lerp(Et,F._bt*F._bt)):F._bp=F._bp||new I,F._bt>=1&&F._bp.copy(Ae.position)}else p.hand.getWorldPosition(Et),Ae.position.copy(Et)}}if(!i.solo)for(let _ of i.players){let y=hn.get(_.t+"_"+_.i);if(!y)continue;let p=_.a3.hands,S=p&&hn.get(p[0]),D=!!S&&S.root.visible!==!1;if(y.hg=i.repReset?D?p[1]:0:(y.hg||0)+((D?p[1]:0)-(y.hg||0))*Math.min(1,x*13),D&&(y.hk=p[0]),y.hg>.04){let b=hn.get(y.hk);b&&ay(y,b,y.hg,i.now)}}if(i.ball.holder){let _=i.ball.holder,y=hn.get(_.t+"_"+_.i);if(y&&_.a3?.fendKey&&_.a3.clip==="stiff"){let p=hn.get(_.a3.fendKey),S=y.bn.LeftArm;if(p?.bn.LeftArm&&p.bn.RightArm&&S){S.getWorldPosition(It),p.bn.LeftArm.getWorldPosition(Ze),p.bn.RightArm.getWorldPosition(xn),xn.distanceToSquared(It)<Ze.distanceToSquared(It)&&Ze.copy(xn);let D=_.a3.swatP||0,b=Math.min(1,D*6,(1-D)*2.8);zn.set(Math.sin(y.ang),-.65,-Math.cos(y.ang)),Ze.lerp(It,.17),Kr(y,"Left",Ze,zn,b)}}if(y)for(let p of i.players){let S=hn.get(p.t+"_"+p.i);p.a3.grip?(Lf(S,y,Math.min(1,p.a3.grip[2]*1.6),i.repReset,x),cy(S,y,p.a3.grip[2])):S!==y&&p.t!==_.t&&p.a3.stumb&&Math.hypot(p.x-_.x,p.y-_.y)<34?Lf(S,y,1,i.repReset||!S.hs,x):S.hv&&(S.hv.set(0,0,0),S.hs=0)}}let g=new Set(i.players.map(_=>_.t+"_"+_.i));for(let[_,y]of hn){let p=g.has(_)&&(!i.solo||_===i.solo);y.root.visible=p,y.sh&&(y.sh.visible=p)}Ae.visible=!i.solo,yi&&(yi.visible=!i.solo);let d=i.ball,E=i.rNow!=null?i.rNow:i.now;if(!d.holder){F._bh=null,Ae.scale.set(1.76,1.04,1.04);let _=d.x,y=Math.max(2.6,d.z||2.6),p=d.y;if(d.fly){let S=Math.max(0,Math.min(1,d.fly.t/d.fly.dur));y=(d.z||12)+3.5;let D=d.fly.x0+"_"+d.fly.y0+"_"+d.fly.x1+"_"+d.fly.y1;if(F._flyKey!==D&&(F._flyKey=D,F._off=null,!i.replay)){let b=null;for(let A of i.players)A.t===d.fly.from&&A.thrAt&&(!b||A.thrAt>b.thrAt)&&(b=A);let T=b&&hn.get(b.t+"_"+b.i);T&&T.hand&&i.now-b.thrAt<400&&(T.root.updateMatrixWorld(!0),T.hand.getWorldPosition(Et),F._off=new I(Et.x-d.fly.x0,Et.y-y,Et.z-d.fly.y0))}if(F._off&&!i.replay){let b=1-Math.min(1,S*3.2);_+=F._off.x*b,y+=F._off.y*b,p+=F._off.z*b}if(S>.7&&d.fly.tgt){let b=hn.get(d.fly.tgt.t+"_"+d.fly.tgt.i);if(b&&b.bn&&b.bn.RightHand&&b.bn.LeftHand){let T=Math.hypot(d.fly.tgt.x-d.fly.x1,d.fly.tgt.y-d.fly.y1);if(T<24){b.bn.RightHand.getWorldPosition(je),b.bn.LeftHand.getWorldPosition(nt);let A=(je.y+nt.y)/2,N=Math.max(0,(S-.7)/.3),G=N*N*(3-2*N)*Math.max(0,Math.min(1,(24-T)/12));y+=(Math.max(6,Math.min(32,A))-y)*G,_+=((je.x+nt.x)*.5-_)*G,p+=((je.z+nt.z)*.5-p)*G}}}}else d.free||(y=2.6);if(Ae.position.set(_,y,p),F._bp||(F._bp=new I),F._bp.copy(Ae.position),d.fly){let S=d.fly,D=Math.atan2(S.y1-S.y0,S.x1-S.x0),b=Math.min(1,S.t/S.dur),T=S.wobble||0,A=Math.atan2(4*(1-2*b)*S.arc-3,Math.hypot(S.x1-S.x0,S.y1-S.y0)||1),N=-D;if(S.type==="tip"||S.type==="pitch")Ae.rotation.set(0,N,E/55,"YZX");else{let G=S.type==="bullet"?42:S.type==="touch"?58:84;T>0&&(A+=Math.sin(E/48)*.32*T,N+=Math.cos(E/48)*.26*T),Ae.rotation.set(E/(G*(1+T*.65)),N,A,"YZX")}}else d.free?Ae.rotation.set(0,-Math.atan2(d.free.vy,d.free.vx),d.free.rot,"YZX"):Ae.rotation.set(0,d.restAng||0,0,"YZX")}if(yi&&!i.solo){let _=Math.max(0,Ae.position.y-2),y=Math.max(.42,1.05-_*.011);yi.position.set(Ae.position.x,.24,Ae.position.z),yi.scale.set(y,1,y),yi.material.opacity=Math.max(.12,.68-_*.008)}F.updateStands(i,x);let M=i.view||F.dbg;if(F.dome){let _=M?M.p:[Yn.position.x,0,Yn.position.z];F.dome.position.set(_[0],2400*(.5-.14)-60,_[2]),F.domeTop.position.set(_[0],2400*.86-62,_[2]),F.dome.visible=F.domeTop.visible=!i.noSky}if(M){F.dc||(F.dc=new Pt(30,Kn/ln,1,4e3)),F.dc.fov!==(M.fov||30)&&(F.dc.fov=M.fov||30,F.dc.updateProjectionMatrix()),M.sx!=null?F.dc.setViewOffset(Kn,ln,Kn/2-M.sx,M.sy!=null?ln/2-M.sy:0,Kn,ln):F.dc.view&&F.dc.view.enabled&&F.dc.clearViewOffset(),F.dc.position.set(...M.p),F.dc.lookAt(...M.l);let _=Le.fog;i.view&&(Le.fog=null);let y=i.stage&&F._stageData;y&&(F.stage||(F.stage=by(y)),Hf(!0)),Rt.render(Le,F.dc),y&&Hf(!1),Le.fog=_}else Rt.render(Le,Yn);return!0};F.show=function(i){qt&&F.on!==i&&(F.on=i,qt.style.display=i?"block":"none",us.style.background=i?"transparent":"#000")};F.perf=()=>({lowPower:St,tier:Qn.tier,scale:Ia[Qn.tier][0],frameMs:Qn.avg,fans:F.fans?F.fans.length:0,crowdDraws:1,draws:Rt?.info.render.calls,triangles:Rt?.info.render.triangles,shadows:!!(Rt&&Rt.shadowMap&&Rt.shadowMap.enabled)});F.clipState=(i,e)=>{let t=hn.get(i);if(!t||!t.acts)return null;let n=t.acts[e]||t.acts.idle;return n?{t:n.time,d:n.getClip().duration||1}:null};F._dbg=()=>({ballM:Ae,actors:hn,bodies:Dt});F.canvas=()=>qt;window.G3D=F;})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
