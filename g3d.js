(()=>{var Zd=0,Wh=1,Kd=2;var Df=1,Ol=2,fi=3,Zn=0,Jt=1,Wt=2;var Ni=0,Zs=1,cs=2,Xh=3,qh=4,Jd=5,ns=100,$d=101,jd=102,Yh=103,Zh=104,Qd=200,ep=201,tp=202,np=203,Yc=204,Zc=205,ip=206,sp=207,rp=208,op=209,ap=210,cp=211,lp=212,hp=213,up=214,fp=0,dp=1,pp=2,jo=3,mp=4,gp=5,xp=6,_p=7,Bl=0,yp=1,vp=2,Fi=0,Mp=1,bp=2,Sp=3,Ep=4,Hl=5,wp=6,Kh="attached",Tp="detached",Uf=300,$s=301,js=302,Kc=303,Jc=304,Ha=306,cn=1e3,an=1001,Vr=1002,Dt=1003,Qo=1004;var Ur=1005;var on=1006,kl=1007;var Bi=1008;var Oi=1009,Ap=1010,Rp=1011,zl=1012,Nf=1013,Di=1014,pi=1015,Gr=1016,Ff=1017,Of=1018,rs=1020,Cp=1021,Tn=1023,Pp=1024,Lp=1025,os=1026,Qs=1027,Ip=1028,Bf=1029,Dp=1030,Hf=1031,kf=1033,hc=33776,uc=33777,fc=33778,dc=33779,Jh=35840,$h=35841,jh=35842,Qh=35843,zf=36196,eu=37492,tu=37496,nu=37808,iu=37809,su=37810,ru=37811,ou=37812,au=37813,cu=37814,lu=37815,hu=37816,uu=37817,fu=37818,du=37819,pu=37820,mu=37821,pc=36492,gu=36494,xu=36495,Up=36283,_u=36284,yu=36285,vu=36286,Np=2200,Fp=2201,Op=2202,er=2300,ls=2301,mc=2302,Gs=2400,Ws=2401,ea=2402,Vl=2500,Bp=2501,Vf=0,ka=1,oo=2,Gf=3e3,as=3001,Hp=3200,kp=3201,Gl=0,zp=1,An="",Ke="srgb",Ut="srgb-linear",Wl="display-p3",za="display-p3-linear",ta="linear",gt="srgb",na="rec709",ia="p3";var bs=7680;var Mu=519,Vp=512,Gp=513,Wp=514,Wf=515,Xp=516,qp=517,Yp=518,Zp=519,$c=35044;var bu="300 es",jc=1035,mi=2e3,sa=2001,gi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Zt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Su=1234567,Nr=Math.PI/180,tr=180/Math.PI;function Rn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Zt[i&255]+Zt[i>>8&255]+Zt[i>>16&255]+Zt[i>>24&255]+"-"+Zt[e&255]+Zt[e>>8&255]+"-"+Zt[e>>16&15|64]+Zt[e>>24&255]+"-"+Zt[t&63|128]+Zt[t>>8&255]+"-"+Zt[t>>16&255]+Zt[t>>24&255]+Zt[n&255]+Zt[n>>8&255]+Zt[n>>16&255]+Zt[n>>24&255]).toLowerCase()}function Gt(i,e,t){return Math.max(e,Math.min(t,i))}function Xl(i,e){return(i%e+e)%e}function Kp(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Jp(i,e,t){return i!==e?(t-i)/(e-i):0}function Fr(i,e,t){return(1-t)*i+t*e}function $p(i,e,t,n){return Fr(i,e,1-Math.exp(-t*n))}function jp(i,e=1){return e-Math.abs(Xl(i,e*2)-e)}function Qp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function em(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function tm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function nm(i,e){return i+Math.random()*(e-i)}function im(i){return i*(.5-Math.random())}function sm(i){i!==void 0&&(Su=i);let e=Su+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function rm(i){return i*Nr}function om(i){return i*tr}function Qc(i){return(i&i-1)===0&&i!==0}function am(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function ra(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function cm(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),f=a((e-n)/2),m=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*h,c*u,c*f,o*l);break;case"YZY":i.set(c*f,o*h,c*u,o*l);break;case"ZXZ":i.set(c*u,c*f,o*h,o*l);break;case"XZX":i.set(o*h,c*g,c*m,o*l);break;case"YXY":i.set(c*m,o*h,c*g,o*l);break;case"ZYZ":i.set(c*g,c*m,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Yn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ht(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Xf={DEG2RAD:Nr,RAD2DEG:tr,generateUUID:Rn,clamp:Gt,euclideanModulo:Xl,mapLinear:Kp,inverseLerp:Jp,lerp:Fr,damp:$p,pingpong:jp,smoothstep:Qp,smootherstep:em,randInt:tm,randFloat:nm,randFloatSpread:im,seededRandom:sm,degToRad:rm,radToDeg:om,isPowerOfTwo:Qc,ceilPowerOfTwo:am,floorPowerOfTwo:ra,setQuaternionFromProperEuler:cm,normalize:ht,denormalize:Yn},ye=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Gt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},qe=class i{constructor(e,t,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],m=n[5],g=n[8],y=s[0],p=s[3],d=s[6],b=s[1],v=s[4],_=s[7],M=s[2],x=s[5],S=s[8];return r[0]=a*y+o*b+c*M,r[3]=a*p+o*v+c*x,r[6]=a*d+o*_+c*S,r[1]=l*y+h*b+u*M,r[4]=l*p+h*v+u*x,r[7]=l*d+h*_+u*S,r[2]=f*y+m*b+g*M,r[5]=f*p+m*v+g*x,r[8]=f*d+m*_+g*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,f=o*c-h*r,m=l*r-a*c,g=t*u+n*f+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=u*y,e[1]=(s*l-h*n)*y,e[2]=(o*n-s*a)*y,e[3]=f*y,e[4]=(h*t-s*c)*y,e[5]=(s*r-o*t)*y,e[6]=m*y,e[7]=(n*c-l*t)*y,e[8]=(a*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(gc.makeScale(e,t)),this}rotate(e){return this.premultiply(gc.makeRotation(-e)),this}translate(e,t){return this.premultiply(gc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},gc=new qe;function qf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Wr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function lm(){let i=Wr("canvas");return i.style.display="block",i}var Eu={};function Or(i){i in Eu||(Eu[i]=!0,console.warn(i))}var wu=new qe().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Tu=new qe().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),_o={[Ut]:{transfer:ta,primaries:na,toReference:i=>i,fromReference:i=>i},[Ke]:{transfer:gt,primaries:na,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[za]:{transfer:ta,primaries:ia,toReference:i=>i.applyMatrix3(Tu),fromReference:i=>i.applyMatrix3(wu)},[Wl]:{transfer:gt,primaries:ia,toReference:i=>i.convertSRGBToLinear().applyMatrix3(Tu),fromReference:i=>i.applyMatrix3(wu).convertLinearToSRGB()}},hm=new Set([Ut,za]),ot={enabled:!0,_workingColorSpace:Ut,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!hm.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,e,t){if(this.enabled===!1||e===t||!e||!t)return i;let n=_o[e].toReference,s=_o[t].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,e){return this.convert(i,this._workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this._workingColorSpace)},getPrimaries:function(i){return _o[i].primaries},getTransfer:function(i){return i===An?ta:_o[i].transfer}};function Ks(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function xc(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ss,oa=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ss===void 0&&(Ss=Wr("canvas")),Ss.width=e.width,Ss.height=e.height;let n=Ss.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Ss}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Wr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ks(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ks(t[n]/255)*255):t[n]=Ks(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},um=0,aa=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:um++}),this.uuid=Rn(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(_c(s[a].image)):r.push(_c(s[a]))}else r=_c(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function _c(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?oa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var fm=0,vt=class i extends gi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=an,s=an,r=on,a=Bi,o=Tn,c=Oi,l=i.DEFAULT_ANISOTROPY,h=An){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:fm++}),this.uuid=Rn(),this.name="",this.source=new aa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ye(0,0),this.repeat=new ye(1,1),this.center=new ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(Or("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===as?Ke:An),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Uf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case cn:e.x=e.x-Math.floor(e.x);break;case an:e.x=e.x<0?0:1;break;case Vr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case cn:e.y=e.y-Math.floor(e.y);break;case an:e.y=e.y<0?0:1;break;case Vr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Or("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Ke?as:Gf}set encoding(e){Or("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===as?Ke:An}};vt.DEFAULT_IMAGE=null;vt.DEFAULT_MAPPING=Uf;vt.DEFAULT_ANISOTROPY=1;var ct=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],m=c[5],g=c[9],y=c[2],p=c[6],d=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-y)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+y)<.1&&Math.abs(g+p)<.1&&Math.abs(l+m+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(l+1)/2,_=(m+1)/2,M=(d+1)/2,x=(h+f)/4,S=(u+y)/4,P=(g+p)/4;return v>_&&v>M?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=x/n,r=S/n):_>M?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=x/s,r=P/s):M<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),n=S/r,s=P/r),this.set(n,s,r,t),this}let b=Math.sqrt((p-g)*(p-g)+(u-y)*(u-y)+(f-h)*(f-h));return Math.abs(b)<.001&&(b=1),this.x=(p-g)/b,this.y=(u-y)/b,this.z=(f-h)/b,this.w=Math.acos((l+m+d-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},el=class extends gi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ct(0,0,e,t),this.scissorTest=!1,this.viewport=new ct(0,0,e,t);let s={width:e,height:t,depth:1};n.encoding!==void 0&&(Or("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===as?Ke:An),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:on,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new vt(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){(this.width!==e||this.height!==t||this.depth!==n)&&(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new aa(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},xi=class extends el{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ca=class extends vt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Dt,this.minFilter=Dt,this.wrapR=an,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var tl=class extends vt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Dt,this.minFilter=Dt,this.wrapR=an,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var it=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],m=r[a+1],g=r[a+2],y=r[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=f,e[t+1]=m,e[t+2]=g,e[t+3]=y;return}if(u!==y||c!==f||l!==m||h!==g){let p=1-o,d=c*f+l*m+h*g+u*y,b=d>=0?1:-1,v=1-d*d;if(v>Number.EPSILON){let M=Math.sqrt(v),x=Math.atan2(M,d*b);p=Math.sin(p*x)/M,o=Math.sin(o*x)/M}let _=o*b;if(c=c*p+f*_,l=l*p+m*_,h=h*p+g*_,u=u*p+y*_,p===1-o){let M=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=M,l*=M,h*=M,u*=M}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],f=r[a+1],m=r[a+2],g=r[a+3];return e[t]=o*g+h*u+c*m-l*f,e[t+1]=c*g+h*f+l*u-o*m,e[t+2]=l*g+h*m+o*f-c*u,e[t+3]=h*g-o*u-c*f-l*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),f=c(n/2),m=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=f*h*u+l*m*g,this._y=l*m*u-f*h*g,this._z=l*h*g+f*m*u,this._w=l*h*u-f*m*g;break;case"YXZ":this._x=f*h*u+l*m*g,this._y=l*m*u-f*h*g,this._z=l*h*g-f*m*u,this._w=l*h*u+f*m*g;break;case"ZXY":this._x=f*h*u-l*m*g,this._y=l*m*u+f*h*g,this._z=l*h*g+f*m*u,this._w=l*h*u-f*m*g;break;case"ZYX":this._x=f*h*u-l*m*g,this._y=l*m*u+f*h*g,this._z=l*h*g-f*m*u,this._w=l*h*u+f*m*g;break;case"YZX":this._x=f*h*u+l*m*g,this._y=l*m*u+f*h*g,this._z=l*h*g-f*m*u,this._w=l*h*u-f*m*g;break;case"XZY":this._x=f*h*u-l*m*g,this._y=l*m*u-f*h*g,this._z=l*h*g+f*m*u,this._w=l*h*u+f*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=n+o+u;if(f>0){let m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(h-c)*m,this._y=(r-l)*m,this._z=(a-s)*m}else if(n>o&&n>u){let m=2*Math.sqrt(1+n-o-u);this._w=(h-c)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+l)/m}else if(o>u){let m=2*Math.sqrt(1+o-n-u);this._w=(r-l)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(c+h)/m}else{let m=2*Math.sqrt(1+u-n-o);this._w=(a-s)/m,this._x=(r+l)/m,this._y=(c+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Gt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let m=1-t;return this._w=m*a+t*this._w,this._x=m*n+t*this._x,this._y=m*s+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(s),n*Math.sin(r),n*Math.cos(r),t*Math.sin(s))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},R=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Au.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Au.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return yc.copy(this).projectOnVector(e),this.sub(yc)}reflect(e){return this.sub(yc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Gt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},yc=new R,Au=new it,Cn=class{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(On.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(On.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=On.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,On):On.fromBufferAttribute(r,a),On.applyMatrix4(e.matrixWorld),this.expandByPoint(On);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),yo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),yo.copy(n.boundingBox)),yo.applyMatrix4(e.matrixWorld),this.union(yo)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,On),On.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Er),vo.subVectors(this.max,Er),Es.subVectors(e.a,Er),ws.subVectors(e.b,Er),Ts.subVectors(e.c,Er),Ri.subVectors(ws,Es),Ci.subVectors(Ts,ws),$i.subVectors(Es,Ts);let t=[0,-Ri.z,Ri.y,0,-Ci.z,Ci.y,0,-$i.z,$i.y,Ri.z,0,-Ri.x,Ci.z,0,-Ci.x,$i.z,0,-$i.x,-Ri.y,Ri.x,0,-Ci.y,Ci.x,0,-$i.y,$i.x,0];return!vc(t,Es,ws,Ts,vo)||(t=[1,0,0,0,1,0,0,0,1],!vc(t,Es,ws,Ts,vo))?!1:(Mo.crossVectors(Ri,Ci),t=[Mo.x,Mo.y,Mo.z],vc(t,Es,ws,Ts,vo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,On).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(On).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(oi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},oi=[new R,new R,new R,new R,new R,new R,new R,new R],On=new R,yo=new Cn,Es=new R,ws=new R,Ts=new R,Ri=new R,Ci=new R,$i=new R,Er=new R,vo=new R,Mo=new R,ji=new R;function vc(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ji.fromArray(i,r);let o=s.x*Math.abs(ji.x)+s.y*Math.abs(ji.y)+s.z*Math.abs(ji.z),c=e.dot(ji),l=t.dot(ji),h=n.dot(ji);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var dm=new Cn,wr=new R,Mc=new R,Mn=class{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):dm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;wr.subVectors(e,this.center);let t=wr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(wr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Mc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(wr.copy(e.center).add(Mc)),this.expandByPoint(wr.copy(e.center).sub(Mc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},ai=new R,bc=new R,bo=new R,Pi=new R,Sc=new R,So=new R,Ec=new R,nr=class{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ai)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ai.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ai.copy(this.origin).addScaledVector(this.direction,t),ai.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){bc.copy(e).add(t).multiplyScalar(.5),bo.copy(t).sub(e).normalize(),Pi.copy(this.origin).sub(bc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(bo),o=Pi.dot(this.direction),c=-Pi.dot(bo),l=Pi.lengthSq(),h=Math.abs(1-a*a),u,f,m,g;if(h>0)if(u=a*c-o,f=a*o-c,g=r*h,u>=0)if(f>=-g)if(f<=g){let y=1/h;u*=y,f*=y,m=u*(u+a*f+2*o)+f*(a*u+f+2*c)+l}else f=r,u=Math.max(0,-(a*f+o)),m=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(a*f+o)),m=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-c),r),m=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),m=f*(f+2*c)+l):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-c),r),m=-u*u+f*(f+2*c)+l);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),m=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(bc).addScaledVector(bo,f),m}intersectSphere(e,t){ai.subVectors(e.center,this.origin);let n=ai.dot(this.direction),s=ai.dot(ai)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ai)!==null}intersectTriangle(e,t,n,s,r){Sc.subVectors(t,e),So.subVectors(n,e),Ec.crossVectors(Sc,So);let a=this.direction.dot(Ec),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Pi.subVectors(this.origin,e);let c=o*this.direction.dot(So.crossVectors(Pi,So));if(c<0)return null;let l=o*this.direction.dot(Sc.cross(Pi));if(l<0||c+l>a)return null;let h=-o*Pi.dot(Ec);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Be=class i{constructor(e,t,n,s,r,a,o,c,l,h,u,f,m,g,y,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,h,u,f,m,g,y,p)}set(e,t,n,s,r,a,o,c,l,h,u,f,m,g,y,p){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=c,d[2]=l,d[6]=h,d[10]=u,d[14]=f,d[3]=m,d[7]=g,d[11]=y,d[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/As.setFromMatrixColumn(e,0).length(),r=1/As.setFromMatrixColumn(e,1).length(),a=1/As.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=a*h,m=a*u,g=o*h,y=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=m+g*l,t[5]=f-y*l,t[9]=-o*c,t[2]=y-f*l,t[6]=g+m*l,t[10]=a*c}else if(e.order==="YXZ"){let f=c*h,m=c*u,g=l*h,y=l*u;t[0]=f+y*o,t[4]=g*o-m,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=m*o-g,t[6]=y+f*o,t[10]=a*c}else if(e.order==="ZXY"){let f=c*h,m=c*u,g=l*h,y=l*u;t[0]=f-y*o,t[4]=-a*u,t[8]=g+m*o,t[1]=m+g*o,t[5]=a*h,t[9]=y-f*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let f=a*h,m=a*u,g=o*h,y=o*u;t[0]=c*h,t[4]=g*l-m,t[8]=f*l+y,t[1]=c*u,t[5]=y*l+f,t[9]=m*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let f=a*c,m=a*l,g=o*c,y=o*l;t[0]=c*h,t[4]=y-f*u,t[8]=g*u+m,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=m*u+g,t[10]=f-y*u}else if(e.order==="XZY"){let f=a*c,m=a*l,g=o*c,y=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+y,t[5]=a*h,t[9]=m*u-g,t[2]=g*u-m,t[6]=o*h,t[10]=y*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(pm,e,mm)}lookAt(e,t,n){let s=this.elements;return yn.subVectors(e,t),yn.lengthSq()===0&&(yn.z=1),yn.normalize(),Li.crossVectors(n,yn),Li.lengthSq()===0&&(Math.abs(n.z)===1?yn.x+=1e-4:yn.z+=1e-4,yn.normalize(),Li.crossVectors(n,yn)),Li.normalize(),Eo.crossVectors(yn,Li),s[0]=Li.x,s[4]=Eo.x,s[8]=yn.x,s[1]=Li.y,s[5]=Eo.y,s[9]=yn.y,s[2]=Li.z,s[6]=Eo.z,s[10]=yn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],m=n[13],g=n[2],y=n[6],p=n[10],d=n[14],b=n[3],v=n[7],_=n[11],M=n[15],x=s[0],S=s[4],P=s[8],E=s[12],w=s[1],D=s[5],B=s[9],J=s[13],L=s[2],N=s[6],V=s[10],Z=s[14],$=s[3],Q=s[7],ne=s[11],he=s[15];return r[0]=a*x+o*w+c*L+l*$,r[4]=a*S+o*D+c*N+l*Q,r[8]=a*P+o*B+c*V+l*ne,r[12]=a*E+o*J+c*Z+l*he,r[1]=h*x+u*w+f*L+m*$,r[5]=h*S+u*D+f*N+m*Q,r[9]=h*P+u*B+f*V+m*ne,r[13]=h*E+u*J+f*Z+m*he,r[2]=g*x+y*w+p*L+d*$,r[6]=g*S+y*D+p*N+d*Q,r[10]=g*P+y*B+p*V+d*ne,r[14]=g*E+y*J+p*Z+d*he,r[3]=b*x+v*w+_*L+M*$,r[7]=b*S+v*D+_*N+M*Q,r[11]=b*P+v*B+_*V+M*ne,r[15]=b*E+v*J+_*Z+M*he,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],m=e[14],g=e[3],y=e[7],p=e[11],d=e[15];return g*(+r*c*u-s*l*u-r*o*f+n*l*f+s*o*m-n*c*m)+y*(+t*c*m-t*l*f+r*a*f-s*a*m+s*l*h-r*c*h)+p*(+t*l*u-t*o*m-r*a*u+n*a*m+r*o*h-n*l*h)+d*(-s*o*h-t*c*u+t*o*f+s*a*u-n*a*f+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],m=e[11],g=e[12],y=e[13],p=e[14],d=e[15],b=u*p*l-y*f*l+y*c*m-o*p*m-u*c*d+o*f*d,v=g*f*l-h*p*l-g*c*m+a*p*m+h*c*d-a*f*d,_=h*y*l-g*u*l+g*o*m-a*y*m-h*o*d+a*u*d,M=g*u*c-h*y*c-g*o*f+a*y*f+h*o*p-a*u*p,x=t*b+n*v+s*_+r*M;if(x===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/x;return e[0]=b*S,e[1]=(y*f*r-u*p*r-y*s*m+n*p*m+u*s*d-n*f*d)*S,e[2]=(o*p*r-y*c*r+y*s*l-n*p*l-o*s*d+n*c*d)*S,e[3]=(u*c*r-o*f*r-u*s*l+n*f*l+o*s*m-n*c*m)*S,e[4]=v*S,e[5]=(h*p*r-g*f*r+g*s*m-t*p*m-h*s*d+t*f*d)*S,e[6]=(g*c*r-a*p*r-g*s*l+t*p*l+a*s*d-t*c*d)*S,e[7]=(a*f*r-h*c*r+h*s*l-t*f*l-a*s*m+t*c*m)*S,e[8]=_*S,e[9]=(g*u*r-h*y*r-g*n*m+t*y*m+h*n*d-t*u*d)*S,e[10]=(a*y*r-g*o*r+g*n*l-t*y*l-a*n*d+t*o*d)*S,e[11]=(h*o*r-a*u*r-h*n*l+t*u*l+a*n*m-t*o*m)*S,e[12]=M*S,e[13]=(h*y*s-g*u*s+g*n*f-t*y*f-h*n*p+t*u*p)*S,e[14]=(g*o*s-a*y*s-g*n*c+t*y*c+a*n*p-t*o*p)*S,e[15]=(a*u*s-h*o*s+h*n*c-t*u*c-a*n*f+t*o*f)*S,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,u=o+o,f=r*l,m=r*h,g=r*u,y=a*h,p=a*u,d=o*u,b=c*l,v=c*h,_=c*u,M=n.x,x=n.y,S=n.z;return s[0]=(1-(y+d))*M,s[1]=(m+_)*M,s[2]=(g-v)*M,s[3]=0,s[4]=(m-_)*x,s[5]=(1-(f+d))*x,s[6]=(p+b)*x,s[7]=0,s[8]=(g+v)*S,s[9]=(p-b)*S,s[10]=(1-(f+y))*S,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=As.set(s[0],s[1],s[2]).length(),a=As.set(s[4],s[5],s[6]).length(),o=As.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Bn.copy(this);let l=1/r,h=1/a,u=1/o;return Bn.elements[0]*=l,Bn.elements[1]*=l,Bn.elements[2]*=l,Bn.elements[4]*=h,Bn.elements[5]*=h,Bn.elements[6]*=h,Bn.elements[8]*=u,Bn.elements[9]*=u,Bn.elements[10]*=u,t.setFromRotationMatrix(Bn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=mi){let c=this.elements,l=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s),m,g;if(o===mi)m=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===sa)m=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=mi){let c=this.elements,l=1/(t-e),h=1/(n-s),u=1/(a-r),f=(t+e)*l,m=(n+s)*h,g,y;if(o===mi)g=(a+r)*u,y=-2*u;else if(o===sa)g=r*u,y=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=y,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},As=new R,Bn=new Be,pm=new R(0,0,0),mm=new R(1,1,1),Li=new R,Eo=new R,yn=new R,Ru=new Be,Cu=new it,ir=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(Gt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Gt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Gt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Gt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Gt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Gt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ru.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ru,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Cu.setFromEuler(this),this.setFromQuaternion(Cu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ir.DEFAULT_ORDER="XYZ";var la=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},gm=0,Pu=new R,Rs=new it,ci=new Be,wo=new R,Tr=new R,xm=new R,_m=new it,Lu=new R(1,0,0),Iu=new R(0,1,0),Du=new R(0,0,1),ym={type:"added"},vm={type:"removed"},xt=class i extends gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gm++}),this.uuid=Rn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new R,t=new ir,n=new it,s=new R(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Be},normalMatrix:{value:new qe}}),this.matrix=new Be,this.matrixWorld=new Be,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new la,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Rs.setFromAxisAngle(e,t),this.quaternion.multiply(Rs),this}rotateOnWorldAxis(e,t){return Rs.setFromAxisAngle(e,t),this.quaternion.premultiply(Rs),this}rotateX(e){return this.rotateOnAxis(Lu,e)}rotateY(e){return this.rotateOnAxis(Iu,e)}rotateZ(e){return this.rotateOnAxis(Du,e)}translateOnAxis(e,t){return Pu.copy(e).applyQuaternion(this.quaternion),this.position.add(Pu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Lu,e)}translateY(e){return this.translateOnAxis(Iu,e)}translateZ(e){return this.translateOnAxis(Du,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ci.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?wo.copy(e):wo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Tr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ci.lookAt(Tr,wo,this.up):ci.lookAt(wo,Tr,this.up),this.quaternion.setFromRotationMatrix(ci),s&&(ci.extractRotation(s.matrixWorld),Rs.setFromRotationMatrix(ci),this.quaternion.premultiply(Rs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(ym)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(vm)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ci.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ci.multiply(e.parent.matrixWorld)),e.applyMatrix4(ci),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,e,xm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,_m,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++){let r=t[n];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++){let o=s[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),m=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};xt.DEFAULT_UP=new R(0,1,0);xt.DEFAULT_MATRIX_AUTO_UPDATE=!0;xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Hn=new R,li=new R,wc=new R,hi=new R,Cs=new R,Ps=new R,Uu=new R,Tc=new R,Ac=new R,Rc=new R,To=!1,ss=class i{constructor(e=new R,t=new R,n=new R){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Hn.subVectors(e,t),s.cross(Hn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Hn.subVectors(s,t),li.subVectors(n,t),wc.subVectors(e,t);let a=Hn.dot(Hn),o=Hn.dot(li),c=Hn.dot(wc),l=li.dot(li),h=li.dot(wc),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,m=(l*c-o*h)*f,g=(a*h-o*c)*f;return r.set(1-m-g,g,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,hi)===null?!1:hi.x>=0&&hi.y>=0&&hi.x+hi.y<=1}static getUV(e,t,n,s,r,a,o,c){return To===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),To=!0),this.getInterpolation(e,t,n,s,r,a,o,c)}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,hi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,hi.x),c.addScaledVector(a,hi.y),c.addScaledVector(o,hi.z),c)}static isFrontFacing(e,t,n,s){return Hn.subVectors(n,t),li.subVectors(e,t),Hn.cross(li).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Hn.subVectors(this.c,this.b),li.subVectors(this.a,this.b),Hn.cross(li).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,s,r){return To===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),To=!0),i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Cs.subVectors(s,n),Ps.subVectors(r,n),Tc.subVectors(e,n);let c=Cs.dot(Tc),l=Ps.dot(Tc);if(c<=0&&l<=0)return t.copy(n);Ac.subVectors(e,s);let h=Cs.dot(Ac),u=Ps.dot(Ac);if(h>=0&&u<=h)return t.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(n).addScaledVector(Cs,a);Rc.subVectors(e,r);let m=Cs.dot(Rc),g=Ps.dot(Rc);if(g>=0&&m<=g)return t.copy(r);let y=m*l-c*g;if(y<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(Ps,o);let p=h*g-m*u;if(p<=0&&u-h>=0&&m-g>=0)return Uu.subVectors(r,s),o=(u-h)/(u-h+(m-g)),t.copy(s).addScaledVector(Uu,o);let d=1/(p+y+f);return a=y*d,o=f*d,t.copy(n).addScaledVector(Cs,a).addScaledVector(Ps,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Yf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ii={h:0,s:0,l:0},Ao={h:0,s:0,l:0};function Cc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ue=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ke){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=ot.workingColorSpace){return this.r=e,this.g=t,this.b=n,ot.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=ot.workingColorSpace){if(e=Xl(e,1),t=Gt(t,0,1),n=Gt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Cc(a,r,e+1/3),this.g=Cc(a,r,e),this.b=Cc(a,r,e-1/3)}return ot.toWorkingColorSpace(this,s),this}setStyle(e,t=Ke){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ke){let n=Yf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ks(e.r),this.g=Ks(e.g),this.b=Ks(e.b),this}copyLinearToSRGB(e){return this.r=xc(e.r),this.g=xc(e.g),this.b=xc(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ke){return ot.fromWorkingColorSpace(Kt.copy(this),e),Math.round(Gt(Kt.r*255,0,255))*65536+Math.round(Gt(Kt.g*255,0,255))*256+Math.round(Gt(Kt.b*255,0,255))}getHexString(e=Ke){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.fromWorkingColorSpace(Kt.copy(this),t);let n=Kt.r,s=Kt.g,r=Kt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=ot.workingColorSpace){return ot.fromWorkingColorSpace(Kt.copy(this),t),e.r=Kt.r,e.g=Kt.g,e.b=Kt.b,e}getStyle(e=Ke){ot.fromWorkingColorSpace(Kt.copy(this),e);let t=Kt.r,n=Kt.g,s=Kt.b;return e!==Ke?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ii),this.setHSL(Ii.h+e,Ii.s+t,Ii.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ii),e.getHSL(Ao);let n=Fr(Ii.h,Ao.h,t),s=Fr(Ii.s,Ao.s,t),r=Fr(Ii.l,Ao.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Kt=new Ue;Ue.NAMES=Yf;var Mm=0,ln=class extends gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Mm++}),this.uuid=Rn(),this.name="",this.type="Material",this.blending=Zs,this.side=Zn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yc,this.blendDst=Zc,this.blendEquation=ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=jo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Mu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bs,this.stencilZFail=bs,this.stencilZPass=bs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Zs&&(n.blending=this.blending),this.side!==Zn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Yc&&(n.blendSrc=this.blendSrc),this.blendDst!==Zc&&(n.blendDst=this.blendDst),this.blendEquation!==ns&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==jo&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Mu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==bs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==bs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==bs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Mt=class extends ln{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Bl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ct=new R,Ro=new ye,ut=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=$c,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=pi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ro.fromBufferAttribute(this,t),Ro.applyMatrix3(e),this.setXY(t,Ro.x,Ro.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix3(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix4(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyNormalMatrix(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.transformDirection(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Yn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ht(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Yn(t,this.array)),t}setX(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Yn(t,this.array)),t}setY(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Yn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Yn(t,this.array)),t}setW(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array),s=ht(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array),s=ht(s,this.array),r=ht(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==$c&&(e.usage=this.usage),e}};var ha=class extends ut{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ua=class extends ut{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var lt=class extends ut{constructor(e,t,n){super(new Float32Array(e),t,n)}};var bm=0,wn=new Be,Pc=new xt,Ls=new R,vn=new Cn,Ar=new Cn,Vt=new R,bt=class i extends gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bm++}),this.uuid=Rn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(qf(e)?ua:ha)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new qe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return wn.makeRotationFromQuaternion(e),this.applyMatrix4(wn),this}rotateX(e){return wn.makeRotationX(e),this.applyMatrix4(wn),this}rotateY(e){return wn.makeRotationY(e),this.applyMatrix4(wn),this}rotateZ(e){return wn.makeRotationZ(e),this.applyMatrix4(wn),this}translate(e,t,n){return wn.makeTranslation(e,t,n),this.applyMatrix4(wn),this}scale(e,t,n){return wn.makeScale(e,t,n),this.applyMatrix4(wn),this}lookAt(e){return Pc.lookAt(e),Pc.updateMatrix(),this.applyMatrix4(Pc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ls).negate(),this.translate(Ls.x,Ls.y,Ls.z),this}setFromPoints(e){let t=[];for(let n=0,s=e.length;n<s;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new lt(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Cn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];vn.setFromBufferAttribute(r),this.morphTargetsRelative?(Vt.addVectors(this.boundingBox.min,vn.min),this.boundingBox.expandByPoint(Vt),Vt.addVectors(this.boundingBox.max,vn.max),this.boundingBox.expandByPoint(Vt)):(this.boundingBox.expandByPoint(vn.min),this.boundingBox.expandByPoint(vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Mn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new R,1/0);return}if(e){let n=this.boundingSphere.center;if(vn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ar.setFromBufferAttribute(o),this.morphTargetsRelative?(Vt.addVectors(vn.min,Ar.min),vn.expandByPoint(Vt),Vt.addVectors(vn.max,Ar.max),vn.expandByPoint(Vt)):(vn.expandByPoint(Ar.min),vn.expandByPoint(Ar.max))}vn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Vt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Vt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Vt.fromBufferAttribute(o,l),c&&(Ls.fromBufferAttribute(e,l),Vt.add(Ls)),s=Math.max(s,n.distanceToSquared(Vt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.array,s=t.position.array,r=t.normal.array,a=t.uv.array,o=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ut(new Float32Array(4*o),4));let c=this.getAttribute("tangent").array,l=[],h=[];for(let w=0;w<o;w++)l[w]=new R,h[w]=new R;let u=new R,f=new R,m=new R,g=new ye,y=new ye,p=new ye,d=new R,b=new R;function v(w,D,B){u.fromArray(s,w*3),f.fromArray(s,D*3),m.fromArray(s,B*3),g.fromArray(a,w*2),y.fromArray(a,D*2),p.fromArray(a,B*2),f.sub(u),m.sub(u),y.sub(g),p.sub(g);let J=1/(y.x*p.y-p.x*y.y);isFinite(J)&&(d.copy(f).multiplyScalar(p.y).addScaledVector(m,-y.y).multiplyScalar(J),b.copy(m).multiplyScalar(y.x).addScaledVector(f,-p.x).multiplyScalar(J),l[w].add(d),l[D].add(d),l[B].add(d),h[w].add(b),h[D].add(b),h[B].add(b))}let _=this.groups;_.length===0&&(_=[{start:0,count:n.length}]);for(let w=0,D=_.length;w<D;++w){let B=_[w],J=B.start,L=B.count;for(let N=J,V=J+L;N<V;N+=3)v(n[N+0],n[N+1],n[N+2])}let M=new R,x=new R,S=new R,P=new R;function E(w){S.fromArray(r,w*3),P.copy(S);let D=l[w];M.copy(D),M.sub(S.multiplyScalar(S.dot(D))).normalize(),x.crossVectors(P,D);let J=x.dot(h[w])<0?-1:1;c[w*4]=M.x,c[w*4+1]=M.y,c[w*4+2]=M.z,c[w*4+3]=J}for(let w=0,D=_.length;w<D;++w){let B=_[w],J=B.start,L=B.count;for(let N=J,V=J+L;N<V;N+=3)E(n[N+0]),E(n[N+1]),E(n[N+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ut(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);let s=new R,r=new R,a=new R,o=new R,c=new R,l=new R,h=new R,u=new R;if(e)for(let f=0,m=e.count;f<m;f+=3){let g=e.getX(f+0),y=e.getX(f+1),p=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,p),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,p),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let f=0,m=t.count;f<m;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Vt.fromBufferAttribute(e,t),Vt.normalize(),e.setXYZ(t,Vt.x,Vt.y,Vt.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,f=new l.constructor(c.length*h),m=0,g=0;for(let y=0,p=c.length;y<p;y++){o.isInterleavedBufferAttribute?m=c[y]*o.data.stride+o.offset:m=c[y]*h;for(let d=0;d<h;d++)f[g++]=l[m++]}return new ut(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let f=l[h],m=e(f,n);c.push(m)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let m=l[u];h.push(m.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,m=u.length;f<m;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nu=new Be,Qi=new nr,Co=new Mn,Fu=new R,Is=new R,Ds=new R,Us=new R,Lc=new R,Po=new R,Lo=new ye,Io=new ye,Do=new ye,Ou=new R,Bu=new R,Hu=new R,Uo=new R,No=new R,nt=class extends xt{constructor(e=new bt,t=new Mt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Po.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(Lc.fromBufferAttribute(u,e),a?Po.addScaledVector(Lc,h):Po.addScaledVector(Lc.sub(t),h))}t.add(Po)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Co.copy(n.boundingSphere),Co.applyMatrix4(r),Qi.copy(e.ray).recast(e.near),!(Co.containsPoint(Qi.origin)===!1&&(Qi.intersectSphere(Co,Fu)===null||Qi.origin.distanceToSquared(Fu)>(e.far-e.near)**2))&&(Nu.copy(r).invert(),Qi.copy(e.ray).applyMatrix4(Nu),!(n.boundingBox!==null&&Qi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Qi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,y=f.length;g<y;g++){let p=f[g],d=a[p.materialIndex],b=Math.max(p.start,m.start),v=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let _=b,M=v;_<M;_+=3){let x=o.getX(_),S=o.getX(_+1),P=o.getX(_+2);s=Fo(this,d,e,n,l,h,u,x,S,P),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,m.start),y=Math.min(o.count,m.start+m.count);for(let p=g,d=y;p<d;p+=3){let b=o.getX(p),v=o.getX(p+1),_=o.getX(p+2);s=Fo(this,a,e,n,l,h,u,b,v,_),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,y=f.length;g<y;g++){let p=f[g],d=a[p.materialIndex],b=Math.max(p.start,m.start),v=Math.min(c.count,Math.min(p.start+p.count,m.start+m.count));for(let _=b,M=v;_<M;_+=3){let x=_,S=_+1,P=_+2;s=Fo(this,d,e,n,l,h,u,x,S,P),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,m.start),y=Math.min(c.count,m.start+m.count);for(let p=g,d=y;p<d;p+=3){let b=p,v=p+1,_=p+2;s=Fo(this,a,e,n,l,h,u,b,v,_),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function Sm(i,e,t,n,s,r,a,o){let c;if(e.side===Jt?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===Zn,o),c===null)return null;No.copy(o),No.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(No);return l<t.near||l>t.far?null:{distance:l,point:No.clone(),object:i}}function Fo(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,Is),i.getVertexPosition(c,Ds),i.getVertexPosition(l,Us);let h=Sm(i,e,t,n,Is,Ds,Us,Uo);if(h){s&&(Lo.fromBufferAttribute(s,o),Io.fromBufferAttribute(s,c),Do.fromBufferAttribute(s,l),h.uv=ss.getInterpolation(Uo,Is,Ds,Us,Lo,Io,Do,new ye)),r&&(Lo.fromBufferAttribute(r,o),Io.fromBufferAttribute(r,c),Do.fromBufferAttribute(r,l),h.uv1=ss.getInterpolation(Uo,Is,Ds,Us,Lo,Io,Do,new ye),h.uv2=h.uv1),a&&(Ou.fromBufferAttribute(a,o),Bu.fromBufferAttribute(a,c),Hu.fromBufferAttribute(a,l),h.normal=ss.getInterpolation(Uo,Is,Ds,Us,Ou,Bu,Hu,new R),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new R,materialIndex:0};ss.getNormal(Is,Ds,Us,u.normal),h.face=u}return h}var kn=class i extends bt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],f=0,m=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new lt(l,3)),this.setAttribute("normal",new lt(h,3)),this.setAttribute("uv",new lt(u,2));function g(y,p,d,b,v,_,M,x,S,P,E){let w=_/S,D=M/P,B=_/2,J=M/2,L=x/2,N=S+1,V=P+1,Z=0,$=0,Q=new R;for(let ne=0;ne<V;ne++){let he=ne*D-J;for(let pe=0;pe<N;pe++){let q=pe*w-B;Q[y]=q*b,Q[p]=he*v,Q[d]=L,l.push(Q.x,Q.y,Q.z),Q[y]=0,Q[p]=0,Q[d]=x>0?1:-1,h.push(Q.x,Q.y,Q.z),u.push(pe/S),u.push(1-ne/P),Z+=1}}for(let ne=0;ne<P;ne++)for(let he=0;he<S;he++){let pe=f+he+N*ne,q=f+he+N*(ne+1),ae=f+(he+1)+N*(ne+1),ue=f+(he+1)+N*ne;c.push(pe,q,ue),c.push(q,ae,ue),$+=6}o.addGroup(m,$,E),m+=$,f+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function sr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function rn(i){let e={};for(let t=0;t<i.length;t++){let n=sr(i[t]);for(let s in n)e[s]=n[s]}return e}function Em(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Zf(i){return i.getRenderTarget()===null?i.outputColorSpace:ot.workingColorSpace}var wm={clone:sr,merge:rn},Tm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Am=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,zn=class extends ln{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Tm,this.fragmentShader=Am,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=sr(e.uniforms),this.uniformsGroups=Em(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},fa=class extends xt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Be,this.projectionMatrix=new Be,this.projectionMatrixInverse=new Be,this.coordinateSystem=mi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Pt=class extends fa{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=tr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Nr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return tr*2*Math.atan(Math.tan(Nr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Nr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ns=-90,Fs=1,nl=class extends xt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Pt(Ns,Fs,e,t);s.layers=this.layers,this.add(s);let r=new Pt(Ns,Fs,e,t);r.layers=this.layers,this.add(r);let a=new Pt(Ns,Fs,e,t);a.layers=this.layers,this.add(a);let o=new Pt(Ns,Fs,e,t);o.layers=this.layers,this.add(o);let c=new Pt(Ns,Fs,e,t);c.layers=this.layers,this.add(c);let l=new Pt(Ns,Fs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===mi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===sa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,f,m),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},da=class extends vt{constructor(e,t,n,s,r,a,o,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:$s,super(e,t,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},il=class extends xi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];t.encoding!==void 0&&(Or("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===as?Ke:An),this.texture=new da(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:on}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new kn(5,5,5),r=new zn({name:"CubemapFromEquirect",uniforms:sr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Jt,blending:Ni});r.uniforms.tEquirect.value=t;let a=new nt(s,r),o=t.minFilter;return t.minFilter===Bi&&(t.minFilter=on),new nl(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Ic=new R,Rm=new R,Cm=new qe,di=class{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Ic.subVectors(n,t).cross(Rm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Ic),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Cm.getNormalMatrix(e),s=this.coplanarPoint(Ic).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},es=new Mn,Oo=new R,Xr=class{constructor(e=new di,t=new di,n=new di,s=new di,r=new di,a=new di){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=mi){let n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],h=s[5],u=s[6],f=s[7],m=s[8],g=s[9],y=s[10],p=s[11],d=s[12],b=s[13],v=s[14],_=s[15];if(n[0].setComponents(c-r,f-l,p-m,_-d).normalize(),n[1].setComponents(c+r,f+l,p+m,_+d).normalize(),n[2].setComponents(c+a,f+h,p+g,_+b).normalize(),n[3].setComponents(c-a,f-h,p-g,_-b).normalize(),n[4].setComponents(c-o,f-u,p-y,_-v).normalize(),t===mi)n[5].setComponents(c+o,f+u,p+y,_+v).normalize();else if(t===sa)n[5].setComponents(o,u,y,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),es.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),es.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(es)}intersectsSprite(e){return es.center.set(0,0,0),es.radius=.7071067811865476,es.applyMatrix4(e.matrixWorld),this.intersectsSphere(es)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Oo.x=s.normal.x>0?e.max.x:e.min.x,Oo.y=s.normal.y>0?e.max.y:e.min.y,Oo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Oo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Kf(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Pm(i,e){let t=e.isWebGL2,n=new WeakMap;function s(l,h){let u=l.array,f=l.usage,m=u.byteLength,g=i.createBuffer();i.bindBuffer(h,g),i.bufferData(h,u,f),l.onUploadCallback();let y;if(u instanceof Float32Array)y=i.FLOAT;else if(u instanceof Uint16Array)if(l.isFloat16BufferAttribute)if(t)y=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else y=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)y=i.SHORT;else if(u instanceof Uint32Array)y=i.UNSIGNED_INT;else if(u instanceof Int32Array)y=i.INT;else if(u instanceof Int8Array)y=i.BYTE;else if(u instanceof Uint8Array)y=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)y=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:y,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:m}}function r(l,h,u){let f=h.array,m=h._updateRange,g=h.updateRanges;if(i.bindBuffer(u,l),m.count===-1&&g.length===0&&i.bufferSubData(u,0,f),g.length!==0){for(let y=0,p=g.length;y<p;y++){let d=g[y];t?i.bufferSubData(u,d.start*f.BYTES_PER_ELEMENT,f,d.start,d.count):i.bufferSubData(u,d.start*f.BYTES_PER_ELEMENT,f.subarray(d.start,d.start+d.count))}h.clearUpdateRanges()}m.count!==-1&&(t?i.bufferSubData(u,m.offset*f.BYTES_PER_ELEMENT,f,m.offset,m.count):i.bufferSubData(u,m.offset*f.BYTES_PER_ELEMENT,f.subarray(m.offset,m.offset+m.count)),m.count=-1),h.onUploadCallback()}function a(l){return l.isInterleavedBufferAttribute&&(l=l.data),n.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=n.get(l);h&&(i.deleteBuffer(h.buffer),n.delete(l))}function c(l,h){if(l.isGLBufferAttribute){let f=n.get(l);(!f||f.version<l.version)&&n.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}l.isInterleavedBufferAttribute&&(l=l.data);let u=n.get(l);if(u===void 0)n.set(l,s(l,h));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,l,h),u.version=l.version}}return{get:a,remove:o,update:c}}var mn=class i extends bt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=e/o,f=t/c,m=[],g=[],y=[],p=[];for(let d=0;d<h;d++){let b=d*f-a;for(let v=0;v<l;v++){let _=v*u-r;g.push(_,-b,0),y.push(0,0,1),p.push(v/o),p.push(1-d/c)}}for(let d=0;d<c;d++)for(let b=0;b<o;b++){let v=b+l*d,_=b+l*(d+1),M=b+1+l*(d+1),x=b+1+l*d;m.push(v,_,x),m.push(_,M,x)}this.setIndex(m),this.setAttribute("position",new lt(g,3)),this.setAttribute("normal",new lt(y,3)),this.setAttribute("uv",new lt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Lm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Im=`#ifdef USE_ALPHAHASH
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
#endif`,Dm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Um=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Nm=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Fm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Om=`#ifdef USE_AOMAP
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
#endif`,Bm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Hm=`#ifdef USE_BATCHING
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
#endif`,km=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,zm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Wm=`#ifdef USE_IRIDESCENCE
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
#endif`,Xm=`#ifdef USE_BUMPMAP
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
#endif`,qm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ym=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Zm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Km=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Jm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,$m=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,jm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Qm=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,eg=`#define PI 3.141592653589793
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
} // validated`,tg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ng=`vec3 transformedNormal = objectNormal;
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
#endif`,ig=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,rg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,og=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ag="gl_FragColor = linearToOutputTexel( gl_FragColor );",cg=`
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
}`,lg=`#ifdef USE_ENVMAP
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
#endif`,hg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ug=`#ifdef USE_ENVMAP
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
#endif`,fg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,dg=`#ifdef USE_ENVMAP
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
#endif`,pg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,mg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_g=`#ifdef USE_GRADIENTMAP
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
}`,yg=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,vg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Mg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,bg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Sg=`uniform bool receiveShadow;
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
#endif`,Eg=`#ifdef USE_ENVMAP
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
#endif`,wg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Tg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ag=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Rg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Cg=`PhysicalMaterial material;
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
#endif`,Pg=`struct PhysicalMaterial {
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
}`,Lg=`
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
#endif`,Ig=`#if defined( RE_IndirectDiffuse )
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
#endif`,Dg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ug=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ng=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fg=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Og=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Bg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Hg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,kg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,zg=`#if defined( USE_POINTS_UV )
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
#endif`,Vg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Gg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Wg=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Xg=`#ifdef USE_MORPHNORMALS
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
#endif`,qg=`#ifdef USE_MORPHTARGETS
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
#endif`,Yg=`#ifdef USE_MORPHTARGETS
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
#endif`,Zg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Kg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Jg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$g=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Qg=`#ifdef USE_NORMALMAP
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
#endif`,e0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,t0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,n0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,i0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,s0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,r0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,o0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,a0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,c0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,l0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,h0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,u0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,f0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,d0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,p0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,m0=`float getShadowMask() {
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
}`,g0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,x0=`#ifdef USE_SKINNING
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
#endif`,_0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,y0=`#ifdef USE_SKINNING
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
#endif`,v0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,M0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,b0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,S0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,E0=`#ifdef USE_TRANSMISSION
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
#endif`,w0=`#ifdef USE_TRANSMISSION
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
#endif`,T0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,A0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,P0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,L0=`uniform sampler2D t2D;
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
}`,I0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,D0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,U0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,N0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,F0=`#include <common>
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
}`,O0=`#if DEPTH_PACKING == 3200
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
}`,B0=`#define DISTANCE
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
}`,H0=`#define DISTANCE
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
}`,k0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,z0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,V0=`uniform float scale;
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
}`,G0=`uniform vec3 diffuse;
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
}`,W0=`#include <common>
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
}`,X0=`uniform vec3 diffuse;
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
}`,q0=`#define LAMBERT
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
}`,Y0=`#define LAMBERT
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
}`,Z0=`#define MATCAP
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
}`,K0=`#define MATCAP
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
}`,J0=`#define NORMAL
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
}`,$0=`#define NORMAL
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
}`,j0=`#define PHONG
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
}`,Q0=`#define PHONG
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
}`,ex=`#define STANDARD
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
}`,tx=`#define STANDARD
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
}`,nx=`#define TOON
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
}`,ix=`#define TOON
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
}`,sx=`uniform float size;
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
}`,rx=`uniform vec3 diffuse;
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
}`,ox=`#include <common>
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
}`,ax=`uniform vec3 color;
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
}`,cx=`uniform float rotation;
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
}`,lx=`uniform vec3 diffuse;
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
}`,Xe={alphahash_fragment:Lm,alphahash_pars_fragment:Im,alphamap_fragment:Dm,alphamap_pars_fragment:Um,alphatest_fragment:Nm,alphatest_pars_fragment:Fm,aomap_fragment:Om,aomap_pars_fragment:Bm,batching_pars_vertex:Hm,batching_vertex:km,begin_vertex:zm,beginnormal_vertex:Vm,bsdfs:Gm,iridescence_fragment:Wm,bumpmap_pars_fragment:Xm,clipping_planes_fragment:qm,clipping_planes_pars_fragment:Ym,clipping_planes_pars_vertex:Zm,clipping_planes_vertex:Km,color_fragment:Jm,color_pars_fragment:$m,color_pars_vertex:jm,color_vertex:Qm,common:eg,cube_uv_reflection_fragment:tg,defaultnormal_vertex:ng,displacementmap_pars_vertex:ig,displacementmap_vertex:sg,emissivemap_fragment:rg,emissivemap_pars_fragment:og,colorspace_fragment:ag,colorspace_pars_fragment:cg,envmap_fragment:lg,envmap_common_pars_fragment:hg,envmap_pars_fragment:ug,envmap_pars_vertex:fg,envmap_physical_pars_fragment:Eg,envmap_vertex:dg,fog_vertex:pg,fog_pars_vertex:mg,fog_fragment:gg,fog_pars_fragment:xg,gradientmap_pars_fragment:_g,lightmap_fragment:yg,lightmap_pars_fragment:vg,lights_lambert_fragment:Mg,lights_lambert_pars_fragment:bg,lights_pars_begin:Sg,lights_toon_fragment:wg,lights_toon_pars_fragment:Tg,lights_phong_fragment:Ag,lights_phong_pars_fragment:Rg,lights_physical_fragment:Cg,lights_physical_pars_fragment:Pg,lights_fragment_begin:Lg,lights_fragment_maps:Ig,lights_fragment_end:Dg,logdepthbuf_fragment:Ug,logdepthbuf_pars_fragment:Ng,logdepthbuf_pars_vertex:Fg,logdepthbuf_vertex:Og,map_fragment:Bg,map_pars_fragment:Hg,map_particle_fragment:kg,map_particle_pars_fragment:zg,metalnessmap_fragment:Vg,metalnessmap_pars_fragment:Gg,morphcolor_vertex:Wg,morphnormal_vertex:Xg,morphtarget_pars_vertex:qg,morphtarget_vertex:Yg,normal_fragment_begin:Zg,normal_fragment_maps:Kg,normal_pars_fragment:Jg,normal_pars_vertex:$g,normal_vertex:jg,normalmap_pars_fragment:Qg,clearcoat_normal_fragment_begin:e0,clearcoat_normal_fragment_maps:t0,clearcoat_pars_fragment:n0,iridescence_pars_fragment:i0,opaque_fragment:s0,packing:r0,premultiplied_alpha_fragment:o0,project_vertex:a0,dithering_fragment:c0,dithering_pars_fragment:l0,roughnessmap_fragment:h0,roughnessmap_pars_fragment:u0,shadowmap_pars_fragment:f0,shadowmap_pars_vertex:d0,shadowmap_vertex:p0,shadowmask_pars_fragment:m0,skinbase_vertex:g0,skinning_pars_vertex:x0,skinning_vertex:_0,skinnormal_vertex:y0,specularmap_fragment:v0,specularmap_pars_fragment:M0,tonemapping_fragment:b0,tonemapping_pars_fragment:S0,transmission_fragment:E0,transmission_pars_fragment:w0,uv_pars_fragment:T0,uv_pars_vertex:A0,uv_vertex:R0,worldpos_vertex:C0,background_vert:P0,background_frag:L0,backgroundCube_vert:I0,backgroundCube_frag:D0,cube_vert:U0,cube_frag:N0,depth_vert:F0,depth_frag:O0,distanceRGBA_vert:B0,distanceRGBA_frag:H0,equirect_vert:k0,equirect_frag:z0,linedashed_vert:V0,linedashed_frag:G0,meshbasic_vert:W0,meshbasic_frag:X0,meshlambert_vert:q0,meshlambert_frag:Y0,meshmatcap_vert:Z0,meshmatcap_frag:K0,meshnormal_vert:J0,meshnormal_frag:$0,meshphong_vert:j0,meshphong_frag:Q0,meshphysical_vert:ex,meshphysical_frag:tx,meshtoon_vert:nx,meshtoon_frag:ix,points_vert:sx,points_frag:rx,shadow_vert:ox,shadow_frag:ax,sprite_vert:cx,sprite_frag:lx},Ee={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},qn={basic:{uniforms:rn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:Xe.meshbasic_vert,fragmentShader:Xe.meshbasic_frag},lambert:{uniforms:rn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Ue(0)}}]),vertexShader:Xe.meshlambert_vert,fragmentShader:Xe.meshlambert_frag},phong:{uniforms:rn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30}}]),vertexShader:Xe.meshphong_vert,fragmentShader:Xe.meshphong_frag},standard:{uniforms:rn([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag},toon:{uniforms:rn([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new Ue(0)}}]),vertexShader:Xe.meshtoon_vert,fragmentShader:Xe.meshtoon_frag},matcap:{uniforms:rn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:Xe.meshmatcap_vert,fragmentShader:Xe.meshmatcap_frag},points:{uniforms:rn([Ee.points,Ee.fog]),vertexShader:Xe.points_vert,fragmentShader:Xe.points_frag},dashed:{uniforms:rn([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xe.linedashed_vert,fragmentShader:Xe.linedashed_frag},depth:{uniforms:rn([Ee.common,Ee.displacementmap]),vertexShader:Xe.depth_vert,fragmentShader:Xe.depth_frag},normal:{uniforms:rn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:Xe.meshnormal_vert,fragmentShader:Xe.meshnormal_frag},sprite:{uniforms:rn([Ee.sprite,Ee.fog]),vertexShader:Xe.sprite_vert,fragmentShader:Xe.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xe.background_vert,fragmentShader:Xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Xe.backgroundCube_vert,fragmentShader:Xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xe.cube_vert,fragmentShader:Xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xe.equirect_vert,fragmentShader:Xe.equirect_frag},distanceRGBA:{uniforms:rn([Ee.common,Ee.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xe.distanceRGBA_vert,fragmentShader:Xe.distanceRGBA_frag},shadow:{uniforms:rn([Ee.lights,Ee.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:Xe.shadow_vert,fragmentShader:Xe.shadow_frag}};qn.physical={uniforms:rn([qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag};var Bo={r:0,b:0,g:0};function hx(i,e,t,n,s,r,a){let o=new Ue(0),c=r===!0?0:1,l,h,u=null,f=0,m=null;function g(p,d){let b=!1,v=d.isScene===!0?d.background:null;v&&v.isTexture&&(v=(d.backgroundBlurriness>0?t:e).get(v)),v===null?y(o,c):v&&v.isColor&&(y(v,1),b=!0);let _=i.xr.getEnvironmentBlendMode();_==="additive"?n.buffers.color.setClear(0,0,0,1,a):_==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||b)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),v&&(v.isCubeTexture||v.mapping===Ha)?(h===void 0&&(h=new nt(new kn(1,1,1),new zn({name:"BackgroundCubeMaterial",uniforms:sr(qn.backgroundCube.uniforms),vertexShader:qn.backgroundCube.vertexShader,fragmentShader:qn.backgroundCube.fragmentShader,side:Jt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(M,x,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=d.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,h.material.toneMapped=ot.getTransfer(v.colorSpace)!==gt,(u!==v||f!==v.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,u=v,f=v.version,m=i.toneMapping),h.layers.enableAll(),p.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new nt(new mn(2,2),new zn({name:"BackgroundMaterial",uniforms:sr(qn.background.uniforms),vertexShader:qn.background.vertexShader,fragmentShader:qn.background.fragmentShader,side:Zn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,l.material.toneMapped=ot.getTransfer(v.colorSpace)!==gt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||f!==v.version||m!==i.toneMapping)&&(l.material.needsUpdate=!0,u=v,f=v.version,m=i.toneMapping),l.layers.enableAll(),p.unshift(l,l.geometry,l.material,0,0,null))}function y(p,d){p.getRGB(Bo,Zf(i)),n.buffers.color.setClear(Bo.r,Bo.g,Bo.b,d,a)}return{getClearColor:function(){return o},setClearColor:function(p,d=1){o.set(p),c=d,y(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(p){c=p,y(o,c)},render:g}}function ux(i,e,t,n){let s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:e.get("OES_vertex_array_object"),a=n.isWebGL2||r!==null,o={},c=p(null),l=c,h=!1;function u(L,N,V,Z,$){let Q=!1;if(a){let ne=y(Z,V,N);l!==ne&&(l=ne,m(l.object)),Q=d(L,Z,V,$),Q&&b(L,Z,V,$)}else{let ne=N.wireframe===!0;(l.geometry!==Z.id||l.program!==V.id||l.wireframe!==ne)&&(l.geometry=Z.id,l.program=V.id,l.wireframe=ne,Q=!0)}$!==null&&t.update($,i.ELEMENT_ARRAY_BUFFER),(Q||h)&&(h=!1,P(L,N,V,Z),$!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get($).buffer))}function f(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function m(L){return n.isWebGL2?i.bindVertexArray(L):r.bindVertexArrayOES(L)}function g(L){return n.isWebGL2?i.deleteVertexArray(L):r.deleteVertexArrayOES(L)}function y(L,N,V){let Z=V.wireframe===!0,$=o[L.id];$===void 0&&($={},o[L.id]=$);let Q=$[N.id];Q===void 0&&(Q={},$[N.id]=Q);let ne=Q[Z];return ne===void 0&&(ne=p(f()),Q[Z]=ne),ne}function p(L){let N=[],V=[],Z=[];for(let $=0;$<s;$++)N[$]=0,V[$]=0,Z[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:V,attributeDivisors:Z,object:L,attributes:{},index:null}}function d(L,N,V,Z){let $=l.attributes,Q=N.attributes,ne=0,he=V.getAttributes();for(let pe in he)if(he[pe].location>=0){let ae=$[pe],ue=Q[pe];if(ue===void 0&&(pe==="instanceMatrix"&&L.instanceMatrix&&(ue=L.instanceMatrix),pe==="instanceColor"&&L.instanceColor&&(ue=L.instanceColor)),ae===void 0||ae.attribute!==ue||ue&&ae.data!==ue.data)return!0;ne++}return l.attributesNum!==ne||l.index!==Z}function b(L,N,V,Z){let $={},Q=N.attributes,ne=0,he=V.getAttributes();for(let pe in he)if(he[pe].location>=0){let ae=Q[pe];ae===void 0&&(pe==="instanceMatrix"&&L.instanceMatrix&&(ae=L.instanceMatrix),pe==="instanceColor"&&L.instanceColor&&(ae=L.instanceColor));let ue={};ue.attribute=ae,ae&&ae.data&&(ue.data=ae.data),$[pe]=ue,ne++}l.attributes=$,l.attributesNum=ne,l.index=Z}function v(){let L=l.newAttributes;for(let N=0,V=L.length;N<V;N++)L[N]=0}function _(L){M(L,0)}function M(L,N){let V=l.newAttributes,Z=l.enabledAttributes,$=l.attributeDivisors;V[L]=1,Z[L]===0&&(i.enableVertexAttribArray(L),Z[L]=1),$[L]!==N&&((n.isWebGL2?i:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](L,N),$[L]=N)}function x(){let L=l.newAttributes,N=l.enabledAttributes;for(let V=0,Z=N.length;V<Z;V++)N[V]!==L[V]&&(i.disableVertexAttribArray(V),N[V]=0)}function S(L,N,V,Z,$,Q,ne){ne===!0?i.vertexAttribIPointer(L,N,V,$,Q):i.vertexAttribPointer(L,N,V,Z,$,Q)}function P(L,N,V,Z){if(n.isWebGL2===!1&&(L.isInstancedMesh||Z.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;v();let $=Z.attributes,Q=V.getAttributes(),ne=N.defaultAttributeValues;for(let he in Q){let pe=Q[he];if(pe.location>=0){let q=$[he];if(q===void 0&&(he==="instanceMatrix"&&L.instanceMatrix&&(q=L.instanceMatrix),he==="instanceColor"&&L.instanceColor&&(q=L.instanceColor)),q!==void 0){let ae=q.normalized,ue=q.itemSize,we=t.get(q);if(we===void 0)continue;let Se=we.buffer,W=we.type,re=we.bytesPerElement,Y=n.isWebGL2===!0&&(W===i.INT||W===i.UNSIGNED_INT||q.gpuType===Nf);if(q.isInterleavedBufferAttribute){let fe=q.data,I=fe.stride,le=q.offset;if(fe.isInstancedInterleavedBuffer){for(let U=0;U<pe.locationSize;U++)M(pe.location+U,fe.meshPerAttribute);L.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let U=0;U<pe.locationSize;U++)_(pe.location+U);i.bindBuffer(i.ARRAY_BUFFER,Se);for(let U=0;U<pe.locationSize;U++)S(pe.location+U,ue/pe.locationSize,W,ae,I*re,(le+ue/pe.locationSize*U)*re,Y)}else{if(q.isInstancedBufferAttribute){for(let fe=0;fe<pe.locationSize;fe++)M(pe.location+fe,q.meshPerAttribute);L.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let fe=0;fe<pe.locationSize;fe++)_(pe.location+fe);i.bindBuffer(i.ARRAY_BUFFER,Se);for(let fe=0;fe<pe.locationSize;fe++)S(pe.location+fe,ue/pe.locationSize,W,ae,ue*re,ue/pe.locationSize*fe*re,Y)}}else if(ne!==void 0){let ae=ne[he];if(ae!==void 0)switch(ae.length){case 2:i.vertexAttrib2fv(pe.location,ae);break;case 3:i.vertexAttrib3fv(pe.location,ae);break;case 4:i.vertexAttrib4fv(pe.location,ae);break;default:i.vertexAttrib1fv(pe.location,ae)}}}}x()}function E(){B();for(let L in o){let N=o[L];for(let V in N){let Z=N[V];for(let $ in Z)g(Z[$].object),delete Z[$];delete N[V]}delete o[L]}}function w(L){if(o[L.id]===void 0)return;let N=o[L.id];for(let V in N){let Z=N[V];for(let $ in Z)g(Z[$].object),delete Z[$];delete N[V]}delete o[L.id]}function D(L){for(let N in o){let V=o[N];if(V[L.id]===void 0)continue;let Z=V[L.id];for(let $ in Z)g(Z[$].object),delete Z[$];delete V[L.id]}}function B(){J(),h=!0,l!==c&&(l=c,m(l.object))}function J(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:u,reset:B,resetDefaultState:J,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfProgram:D,initAttributes:v,enableAttribute:_,disableUnusedAttributes:x}}function fx(i,e,t,n){let s=n.isWebGL2,r;function a(h){r=h}function o(h,u){i.drawArrays(r,h,u),t.update(u,r,1)}function c(h,u,f){if(f===0)return;let m,g;if(s)m=i,g="drawArraysInstanced";else if(m=e.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",m===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[g](r,h,u,f),t.update(u,r,f)}function l(h,u,f){if(f===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<f;g++)this.render(h[g],u[g]);else{m.multiDrawArraysWEBGL(r,h,0,u,0,f);let g=0;for(let y=0;y<f;y++)g+=u[y];t.update(g,r,1)}}this.setMode=a,this.render=o,this.renderInstances=c,this.renderMultiDraw=l}function dx(i,e,t){let n;function s(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let S=e.get("EXT_texture_filter_anisotropic");n=i.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(S){if(S==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext",o=t.precision!==void 0?t.precision:"highp",c=r(o);c!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",c,"instead."),o=c);let l=a||e.has("WEBGL_draw_buffers"),h=t.logarithmicDepthBuffer===!0,u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),y=i.getParameter(i.MAX_VERTEX_ATTRIBS),p=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),d=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),v=f>0,_=a||e.has("OES_texture_float"),M=v&&_,x=a?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:l,getMaxAnisotropy:s,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:f,maxTextureSize:m,maxCubemapSize:g,maxAttributes:y,maxVertexUniforms:p,maxVaryings:d,maxFragmentUniforms:b,vertexTextures:v,floatFragmentTextures:_,floatVertexTextures:M,maxSamples:x}}function px(i){let e=this,t=null,n=0,s=!1,r=!1,a=new di,o=new qe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let m=u.length!==0||f||n!==0||s;return s=f,n=u.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,m){let g=u.clippingPlanes,y=u.clipIntersection,p=u.clipShadows,d=i.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):l();else{let b=r?0:n,v=b*4,_=d.clippingState||null;c.value=_,_=h(g,f,v,m);for(let M=0;M!==v;++M)_[M]=t[M];d.clippingState=_,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,m,g){let y=u!==null?u.length:0,p=null;if(y!==0){if(p=c.value,g!==!0||p===null){let d=m+y*4,b=f.matrixWorldInverse;o.getNormalMatrix(b),(p===null||p.length<d)&&(p=new Float32Array(d));for(let v=0,_=m;v!==y;++v,_+=4)a.copy(u[v]).applyMatrix4(b,o),a.normal.toArray(p,_),p[_+3]=a.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,p}}function mx(i){let e=new WeakMap;function t(a,o){return o===Kc?a.mapping=$s:o===Jc&&(a.mapping=js),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Kc||o===Jc)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new il(c.height/2);return l.fromEquirectangularTexture(i,a),e.set(a,l),a.addEventListener("dispose",s),t(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var rr=class extends fa{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Xs=4,ku=[.125,.215,.35,.446,.526,.582],is=20,Dc=new rr,zu=new Ue,Uc=null,Nc=0,Fc=0,ts=(1+Math.sqrt(5))/2,Os=1/ts,Vu=[new R(1,1,1),new R(-1,1,1),new R(1,1,-1),new R(-1,1,-1),new R(0,ts,Os),new R(0,ts,-Os),new R(Os,0,ts),new R(-Os,0,ts),new R(ts,Os,0),new R(-ts,Os,0)],or=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Uc=this._renderer.getRenderTarget(),Nc=this._renderer.getActiveCubeFace(),Fc=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Uc,Nc,Fc),e.scissorTest=!1,Ho(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===$s||e.mapping===js?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Uc=this._renderer.getRenderTarget(),Nc=this._renderer.getActiveCubeFace(),Fc=this._renderer.getActiveMipmapLevel();let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:on,minFilter:on,generateMipmaps:!1,type:Gr,format:Tn,colorSpace:Ut,depthBuffer:!1},s=Gu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Gu(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=gx(r)),this._blurMaterial=xx(r,e,t)}return s}_compileMaterial(e){let t=new nt(this._lodPlanes[0],e);this._renderer.compile(t,Dc)}_sceneToCubeUV(e,t,n,s){let o=new Pt(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(zu),h.toneMapping=Fi,h.autoClear=!1;let m=new Mt({name:"PMREM.Background",side:Jt,depthWrite:!1,depthTest:!1}),g=new nt(new kn,m),y=!1,p=e.background;p?p.isColor&&(m.color.copy(p),e.background=null,y=!0):(m.color.copy(zu),y=!0);for(let d=0;d<6;d++){let b=d%3;b===0?(o.up.set(0,c[d],0),o.lookAt(l[d],0,0)):b===1?(o.up.set(0,0,c[d]),o.lookAt(0,l[d],0)):(o.up.set(0,c[d],0),o.lookAt(0,0,l[d]));let v=this._cubeSize;Ho(s,b*v,d>2?v:0,v,v),h.setRenderTarget(s),y&&h.render(g,o),h.render(e,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,e.background=p}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===$s||e.mapping===js;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Wu());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new nt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;Ho(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,Dc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Vu[(s-1)%Vu.length];this._blur(e,s-1,s,r,a)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new nt(this._lodPlanes[s],l),f=l.uniforms,m=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*is-1),y=r/g,p=isFinite(r)?1+Math.floor(h*y):is;p>is&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${is}`);let d=[],b=0;for(let S=0;S<is;++S){let P=S/y,E=Math.exp(-P*P/2);d.push(E),S===0?b+=E:S<p&&(b+=2*E)}for(let S=0;S<d.length;S++)d[S]=d[S]/b;f.envMap.value=e.texture,f.samples.value=p,f.weights.value=d,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:v}=this;f.dTheta.value=g,f.mipInt.value=v-n;let _=this._sizeLods[s],M=3*_*(s>v-Xs?s-v+Xs:0),x=4*(this._cubeSize-_);Ho(t,M,x,3*_,2*_),c.setRenderTarget(t),c.render(u,Dc)}};function gx(i){let e=[],t=[],n=[],s=i,r=i-Xs+1+ku.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let c=1/o;a>i-Xs?c=ku[a-i+Xs-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],m=6,g=6,y=3,p=2,d=1,b=new Float32Array(y*g*m),v=new Float32Array(p*g*m),_=new Float32Array(d*g*m);for(let x=0;x<m;x++){let S=x%3*2/3-1,P=x>2?0:-1,E=[S,P,0,S+2/3,P,0,S+2/3,P+1,0,S,P,0,S+2/3,P+1,0,S,P+1,0];b.set(E,y*g*x),v.set(f,p*g*x);let w=[x,x,x,x,x,x];_.set(w,d*g*x)}let M=new bt;M.setAttribute("position",new ut(b,y)),M.setAttribute("uv",new ut(v,p)),M.setAttribute("faceIndex",new ut(_,d)),e.push(M),s>Xs&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Gu(i,e,t){let n=new xi(i,e,t);return n.texture.mapping=Ha,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ho(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function xx(i,e,t){let n=new Float32Array(is),s=new R(0,1,0);return new zn({name:"SphericalGaussianBlur",defines:{n:is,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ql(),fragmentShader:`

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
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function Wu(){return new zn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ql(),fragmentShader:`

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
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function Xu(){return new zn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ql(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function ql(){return`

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
	`}function _x(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===Kc||c===Jc,h=c===$s||c===js;if(l||h)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let u=e.get(o);return t===null&&(t=new or(i)),u=l?t.fromEquirectangular(o,u):t.fromCubemap(o,u),e.set(o,u),u.texture}else{if(e.has(o))return e.get(o).texture;{let u=o.image;if(l&&u&&u.height>0||h&&u&&s(u)){t===null&&(t=new or(i));let f=l?t.fromEquirectangular(o):t.fromCubemap(o);return e.set(o,f),o.addEventListener("dispose",r),f.texture}else return null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function yx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){let s=t(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function vx(i,e,t,n){let s={},r=new WeakMap;function a(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);for(let g in f.morphAttributes){let y=f.morphAttributes[g];for(let p=0,d=y.length;p<d;p++)e.remove(y[p])}f.removeEventListener("dispose",a),delete s[f.id];let m=r.get(f);m&&(e.remove(m),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function c(u){let f=u.attributes;for(let g in f)e.update(f[g],i.ARRAY_BUFFER);let m=u.morphAttributes;for(let g in m){let y=m[g];for(let p=0,d=y.length;p<d;p++)e.update(y[p],i.ARRAY_BUFFER)}}function l(u){let f=[],m=u.index,g=u.attributes.position,y=0;if(m!==null){let b=m.array;y=m.version;for(let v=0,_=b.length;v<_;v+=3){let M=b[v+0],x=b[v+1],S=b[v+2];f.push(M,x,x,S,S,M)}}else if(g!==void 0){let b=g.array;y=g.version;for(let v=0,_=b.length/3-1;v<_;v+=3){let M=v+0,x=v+1,S=v+2;f.push(M,x,x,S,S,M)}}else return;let p=new(qf(f)?ua:ha)(f,1);p.version=y;let d=r.get(u);d&&e.remove(d),r.set(u,p)}function h(u){let f=r.get(u);if(f){let m=u.index;m!==null&&f.version<m.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function Mx(i,e,t,n){let s=n.isWebGL2,r;function a(m){r=m}let o,c;function l(m){o=m.type,c=m.bytesPerElement}function h(m,g){i.drawElements(r,g,o,m*c),t.update(g,r,1)}function u(m,g,y){if(y===0)return;let p,d;if(s)p=i,d="drawElementsInstanced";else if(p=e.get("ANGLE_instanced_arrays"),d="drawElementsInstancedANGLE",p===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[d](r,g,o,m*c,y),t.update(g,r,y)}function f(m,g,y){if(y===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let d=0;d<y;d++)this.render(m[d]/c,g[d]);else{p.multiDrawElementsWEBGL(r,g,0,o,m,0,y);let d=0;for(let b=0;b<y;b++)d+=g[b];t.update(d,r,1)}}this.setMode=a,this.setIndex=l,this.render=h,this.renderInstances=u,this.renderMultiDraw=f}function bx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Sx(i,e){return i[0]-e[0]}function Ex(i,e){return Math.abs(e[1])-Math.abs(i[1])}function wx(i,e,t){let n={},s=new Float32Array(8),r=new WeakMap,a=new ct,o=[];for(let l=0;l<8;l++)o[l]=[l,0];function c(l,h,u){let f=l.morphTargetInfluences;if(e.isWebGL2===!0){let m=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=m!==void 0?m.length:0,y=r.get(h);if(y===void 0||y.count!==g){let L=function(){B.dispose(),r.delete(h),h.removeEventListener("dispose",L)};y!==void 0&&y.texture.dispose();let b=h.morphAttributes.position!==void 0,v=h.morphAttributes.normal!==void 0,_=h.morphAttributes.color!==void 0,M=h.morphAttributes.position||[],x=h.morphAttributes.normal||[],S=h.morphAttributes.color||[],P=0;b===!0&&(P=1),v===!0&&(P=2),_===!0&&(P=3);let E=h.attributes.position.count*P,w=1;E>e.maxTextureSize&&(w=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);let D=new Float32Array(E*w*4*g),B=new ca(D,E,w,g);B.type=pi,B.needsUpdate=!0;let J=P*4;for(let N=0;N<g;N++){let V=M[N],Z=x[N],$=S[N],Q=E*w*4*N;for(let ne=0;ne<V.count;ne++){let he=ne*J;b===!0&&(a.fromBufferAttribute(V,ne),D[Q+he+0]=a.x,D[Q+he+1]=a.y,D[Q+he+2]=a.z,D[Q+he+3]=0),v===!0&&(a.fromBufferAttribute(Z,ne),D[Q+he+4]=a.x,D[Q+he+5]=a.y,D[Q+he+6]=a.z,D[Q+he+7]=0),_===!0&&(a.fromBufferAttribute($,ne),D[Q+he+8]=a.x,D[Q+he+9]=a.y,D[Q+he+10]=a.z,D[Q+he+11]=$.itemSize===4?a.w:1)}}y={count:g,texture:B,size:new ye(E,w)},r.set(h,y),h.addEventListener("dispose",L)}let p=0;for(let b=0;b<f.length;b++)p+=f[b];let d=h.morphTargetsRelative?1:1-p;u.getUniforms().setValue(i,"morphTargetBaseInfluence",d),u.getUniforms().setValue(i,"morphTargetInfluences",f),u.getUniforms().setValue(i,"morphTargetsTexture",y.texture,t),u.getUniforms().setValue(i,"morphTargetsTextureSize",y.size)}else{let m=f===void 0?0:f.length,g=n[h.id];if(g===void 0||g.length!==m){g=[];for(let v=0;v<m;v++)g[v]=[v,0];n[h.id]=g}for(let v=0;v<m;v++){let _=g[v];_[0]=v,_[1]=f[v]}g.sort(Ex);for(let v=0;v<8;v++)v<m&&g[v][1]?(o[v][0]=g[v][0],o[v][1]=g[v][1]):(o[v][0]=Number.MAX_SAFE_INTEGER,o[v][1]=0);o.sort(Sx);let y=h.morphAttributes.position,p=h.morphAttributes.normal,d=0;for(let v=0;v<8;v++){let _=o[v],M=_[0],x=_[1];M!==Number.MAX_SAFE_INTEGER&&x?(y&&h.getAttribute("morphTarget"+v)!==y[M]&&h.setAttribute("morphTarget"+v,y[M]),p&&h.getAttribute("morphNormal"+v)!==p[M]&&h.setAttribute("morphNormal"+v,p[M]),s[v]=x,d+=x):(y&&h.hasAttribute("morphTarget"+v)===!0&&h.deleteAttribute("morphTarget"+v),p&&h.hasAttribute("morphNormal"+v)===!0&&h.deleteAttribute("morphNormal"+v),s[v]=0)}let b=h.morphTargetsRelative?1:1-d;u.getUniforms().setValue(i,"morphTargetBaseInfluence",b),u.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:c}}function Tx(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}var pa=class extends vt{constructor(e,t,n,s,r,a,o,c,l,h){if(h=h!==void 0?h:os,h!==os&&h!==Qs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===os&&(n=Di),n===void 0&&h===Qs&&(n=rs),super(null,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Dt,this.minFilter=c!==void 0?c:Dt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Jf=new vt,$f=new pa(1,1);$f.compareFunction=Wf;var jf=new ca,Qf=new tl,ed=new da,qu=[],Yu=[],Zu=new Float32Array(16),Ku=new Float32Array(9),Ju=new Float32Array(4);function dr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=qu[s];if(r===void 0&&(r=new Float32Array(s),qu[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Nt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ft(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Va(i,e){let t=Yu[e];t===void 0&&(t=new Int32Array(e),Yu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Ax(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Rx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;i.uniform2fv(this.addr,e),Ft(t,e)}}function Cx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Nt(t,e))return;i.uniform3fv(this.addr,e),Ft(t,e)}}function Px(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;i.uniform4fv(this.addr,e),Ft(t,e)}}function Lx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ft(t,e)}else{if(Nt(t,n))return;Ju.set(n),i.uniformMatrix2fv(this.addr,!1,Ju),Ft(t,n)}}function Ix(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ft(t,e)}else{if(Nt(t,n))return;Ku.set(n),i.uniformMatrix3fv(this.addr,!1,Ku),Ft(t,n)}}function Dx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ft(t,e)}else{if(Nt(t,n))return;Zu.set(n),i.uniformMatrix4fv(this.addr,!1,Zu),Ft(t,n)}}function Ux(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Nx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;i.uniform2iv(this.addr,e),Ft(t,e)}}function Fx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;i.uniform3iv(this.addr,e),Ft(t,e)}}function Ox(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;i.uniform4iv(this.addr,e),Ft(t,e)}}function Bx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Hx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;i.uniform2uiv(this.addr,e),Ft(t,e)}}function kx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;i.uniform3uiv(this.addr,e),Ft(t,e)}}function zx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;i.uniform4uiv(this.addr,e),Ft(t,e)}}function Vx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r=this.type===i.SAMPLER_2D_SHADOW?$f:Jf;t.setTexture2D(e||r,s)}function Gx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Qf,s)}function Wx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||ed,s)}function Xx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||jf,s)}function qx(i){switch(i){case 5126:return Ax;case 35664:return Rx;case 35665:return Cx;case 35666:return Px;case 35674:return Lx;case 35675:return Ix;case 35676:return Dx;case 5124:case 35670:return Ux;case 35667:case 35671:return Nx;case 35668:case 35672:return Fx;case 35669:case 35673:return Ox;case 5125:return Bx;case 36294:return Hx;case 36295:return kx;case 36296:return zx;case 35678:case 36198:case 36298:case 36306:case 35682:return Vx;case 35679:case 36299:case 36307:return Gx;case 35680:case 36300:case 36308:case 36293:return Wx;case 36289:case 36303:case 36311:case 36292:return Xx}}function Yx(i,e){i.uniform1fv(this.addr,e)}function Zx(i,e){let t=dr(e,this.size,2);i.uniform2fv(this.addr,t)}function Kx(i,e){let t=dr(e,this.size,3);i.uniform3fv(this.addr,t)}function Jx(i,e){let t=dr(e,this.size,4);i.uniform4fv(this.addr,t)}function $x(i,e){let t=dr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function jx(i,e){let t=dr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Qx(i,e){let t=dr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function e_(i,e){i.uniform1iv(this.addr,e)}function t_(i,e){i.uniform2iv(this.addr,e)}function n_(i,e){i.uniform3iv(this.addr,e)}function i_(i,e){i.uniform4iv(this.addr,e)}function s_(i,e){i.uniform1uiv(this.addr,e)}function r_(i,e){i.uniform2uiv(this.addr,e)}function o_(i,e){i.uniform3uiv(this.addr,e)}function a_(i,e){i.uniform4uiv(this.addr,e)}function c_(i,e,t){let n=this.cache,s=e.length,r=Va(t,s);Nt(n,r)||(i.uniform1iv(this.addr,r),Ft(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Jf,r[a])}function l_(i,e,t){let n=this.cache,s=e.length,r=Va(t,s);Nt(n,r)||(i.uniform1iv(this.addr,r),Ft(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Qf,r[a])}function h_(i,e,t){let n=this.cache,s=e.length,r=Va(t,s);Nt(n,r)||(i.uniform1iv(this.addr,r),Ft(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||ed,r[a])}function u_(i,e,t){let n=this.cache,s=e.length,r=Va(t,s);Nt(n,r)||(i.uniform1iv(this.addr,r),Ft(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||jf,r[a])}function f_(i){switch(i){case 5126:return Yx;case 35664:return Zx;case 35665:return Kx;case 35666:return Jx;case 35674:return $x;case 35675:return jx;case 35676:return Qx;case 5124:case 35670:return e_;case 35667:case 35671:return t_;case 35668:case 35672:return n_;case 35669:case 35673:return i_;case 5125:return s_;case 36294:return r_;case 36295:return o_;case 36296:return a_;case 35678:case 36198:case 36298:case 36306:case 35682:return c_;case 35679:case 36299:case 36307:return l_;case 35680:case 36300:case 36308:case 36293:return h_;case 36289:case 36303:case 36311:case 36292:return u_}}var sl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=qx(t.type)}},rl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=f_(t.type)}},ol=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Oc=/(\w+)(\])?(\[|\.)?/g;function $u(i,e){i.seq.push(e),i.map[e.id]=e}function d_(i,e,t){let n=i.name,s=n.length;for(Oc.lastIndex=0;;){let r=Oc.exec(n),a=Oc.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){$u(t,l===void 0?new sl(o,i,e):new rl(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new ol(o),$u(t,u)),t=u}}}var Js=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);d_(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function ju(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var p_=37297,m_=0;function g_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}function x_(i){let e=ot.getPrimaries(ot.workingColorSpace),t=ot.getPrimaries(i),n;switch(e===t?n="":e===ia&&t===na?n="LinearDisplayP3ToLinearSRGB":e===na&&t===ia&&(n="LinearSRGBToLinearDisplayP3"),i){case Ut:case za:return[n,"LinearTransferOETF"];case Ke:case Wl:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function Qu(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+g_(i.getShaderSource(e),a)}else return s}function __(i,e){let t=x_(e);return`vec4 ${i}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function y_(i,e){let t;switch(e){case Mp:t="Linear";break;case bp:t="Reinhard";break;case Sp:t="OptimizedCineon";break;case Ep:t="ACESFilmic";break;case wp:t="AgX";break;case Hl:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function v_(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(qs).join(`
`)}function M_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(qs).join(`
`)}function b_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function S_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function qs(i){return i!==""}function ef(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function tf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var E_=/^[ \t]*#include +<([\w\d./]+)>/gm;function al(i){return i.replace(E_,T_)}var w_=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function T_(i,e){let t=Xe[e];if(t===void 0){let n=w_.get(e);if(n!==void 0)t=Xe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return al(t)}var A_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function nf(i){return i.replace(A_,R_)}function R_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function sf(i){let e="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function C_(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Df?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ol?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===fi&&(e="SHADOWMAP_TYPE_VSM"),e}function P_(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case $s:case js:e="ENVMAP_TYPE_CUBE";break;case Ha:e="ENVMAP_TYPE_CUBE_UV";break}return e}function L_(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===js&&(e="ENVMAP_MODE_REFRACTION"),e}function I_(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Bl:e="ENVMAP_BLENDING_MULTIPLY";break;case yp:e="ENVMAP_BLENDING_MIX";break;case vp:e="ENVMAP_BLENDING_ADD";break}return e}function D_(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function U_(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=C_(t),l=P_(t),h=L_(t),u=I_(t),f=D_(t),m=t.isWebGL2?"":v_(t),g=M_(t),y=b_(r),p=s.createProgram(),d,b,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(qs).join(`
`),d.length>0&&(d+=`
`),b=[m,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(qs).join(`
`),b.length>0&&(b+=`
`)):(d=[sf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qs).join(`
`),b=[m,sf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Fi?"#define TONE_MAPPING":"",t.toneMapping!==Fi?Xe.tonemapping_pars_fragment:"",t.toneMapping!==Fi?y_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Xe.colorspace_pars_fragment,__("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(qs).join(`
`)),a=al(a),a=ef(a,t),a=tf(a,t),o=al(o),o=ef(o,t),o=tf(o,t),a=nf(a),o=nf(o),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,d=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,b=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===bu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===bu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+b);let _=v+d+a,M=v+b+o,x=ju(s,s.VERTEX_SHADER,_),S=ju(s,s.FRAGMENT_SHADER,M);s.attachShader(p,x),s.attachShader(p,S),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function P(B){if(i.debug.checkShaderErrors){let J=s.getProgramInfoLog(p).trim(),L=s.getShaderInfoLog(x).trim(),N=s.getShaderInfoLog(S).trim(),V=!0,Z=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,x,S);else{let $=Qu(s,x,"vertex"),Q=Qu(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Program Info Log: `+J+`
`+$+`
`+Q)}else J!==""?console.warn("THREE.WebGLProgram: Program Info Log:",J):(L===""||N==="")&&(Z=!1);Z&&(B.diagnostics={runnable:V,programLog:J,vertexShader:{log:L,prefix:d},fragmentShader:{log:N,prefix:b}})}s.deleteShader(x),s.deleteShader(S),E=new Js(s,p),w=S_(s,p)}let E;this.getUniforms=function(){return E===void 0&&P(this),E};let w;this.getAttributes=function(){return w===void 0&&P(this),w};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(p,p_)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=m_++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=x,this.fragmentShader=S,this}var N_=0,cl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ll(e),t.set(e,n)),n}},ll=class{constructor(e){this.id=N_++,this.code=e,this.usedTimes=0}};function F_(i,e,t,n,s,r,a){let o=new la,c=new cl,l=[],h=s.isWebGL2,u=s.logarithmicDepthBuffer,f=s.vertexTextures,m=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(E){return E===0?"uv":`uv${E}`}function p(E,w,D,B,J){let L=B.fog,N=J.geometry,V=E.isMeshStandardMaterial?B.environment:null,Z=(E.isMeshStandardMaterial?t:e).get(E.envMap||V),$=Z&&Z.mapping===Ha?Z.image.height:null,Q=g[E.type];E.precision!==null&&(m=s.getMaxPrecision(E.precision),m!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",m,"instead."));let ne=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,he=ne!==void 0?ne.length:0,pe=0;N.morphAttributes.position!==void 0&&(pe=1),N.morphAttributes.normal!==void 0&&(pe=2),N.morphAttributes.color!==void 0&&(pe=3);let q,ae,ue,we;if(Q){let tn=qn[Q];q=tn.vertexShader,ae=tn.fragmentShader}else q=E.vertexShader,ae=E.fragmentShader,c.update(E),ue=c.getVertexShaderID(E),we=c.getFragmentShaderID(E);let Se=i.getRenderTarget(),W=J.isInstancedMesh===!0,re=J.isBatchedMesh===!0,Y=!!E.map,fe=!!E.matcap,I=!!Z,le=!!E.aoMap,U=!!E.lightMap,k=!!E.bumpMap,H=!!E.normalMap,de=!!E.displacementMap,K=!!E.emissiveMap,A=!!E.metalnessMap,T=!!E.roughnessMap,O=E.anisotropy>0,se=E.clearcoat>0,oe=E.iridescence>0,ie=E.sheen>0,be=E.transmission>0,xe=O&&!!E.anisotropyMap,Me=se&&!!E.clearcoatMap,Ie=se&&!!E.clearcoatNormalMap,ce=se&&!!E.clearcoatRoughnessMap,G=oe&&!!E.iridescenceMap,ge=oe&&!!E.iridescenceThicknessMap,Re=ie&&!!E.sheenColorMap,Te=ie&&!!E.sheenRoughnessMap,ve=!!E.specularMap,me=!!E.specularColorMap,De=!!E.specularIntensityMap,He=be&&!!E.transmissionMap,Ge=be&&!!E.thicknessMap,Ne=!!E.gradientMap,_e=!!E.alphaMap,F=E.alphaTest>0,Ae=!!E.alphaHash,Ce=!!E.extensions,Ve=!!N.attributes.uv1,ke=!!N.attributes.uv2,dt=!!N.attributes.uv3,pt=Fi;return E.toneMapped&&(Se===null||Se.isXRRenderTarget===!0)&&(pt=i.toneMapping),{isWebGL2:h,shaderID:Q,shaderType:E.type,shaderName:E.name,vertexShader:q,fragmentShader:ae,defines:E.defines,customVertexShaderID:ue,customFragmentShaderID:we,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:m,batching:re,instancing:W,instancingColor:W&&J.instanceColor!==null,supportsVertexTextures:f,outputColorSpace:Se===null?i.outputColorSpace:Se.isXRRenderTarget===!0?Se.texture.colorSpace:Ut,map:Y,matcap:fe,envMap:I,envMapMode:I&&Z.mapping,envMapCubeUVHeight:$,aoMap:le,lightMap:U,bumpMap:k,normalMap:H,displacementMap:f&&de,emissiveMap:K,normalMapObjectSpace:H&&E.normalMapType===zp,normalMapTangentSpace:H&&E.normalMapType===Gl,metalnessMap:A,roughnessMap:T,anisotropy:O,anisotropyMap:xe,clearcoat:se,clearcoatMap:Me,clearcoatNormalMap:Ie,clearcoatRoughnessMap:ce,iridescence:oe,iridescenceMap:G,iridescenceThicknessMap:ge,sheen:ie,sheenColorMap:Re,sheenRoughnessMap:Te,specularMap:ve,specularColorMap:me,specularIntensityMap:De,transmission:be,transmissionMap:He,thicknessMap:Ge,gradientMap:Ne,opaque:E.transparent===!1&&E.blending===Zs,alphaMap:_e,alphaTest:F,alphaHash:Ae,combine:E.combine,mapUv:Y&&y(E.map.channel),aoMapUv:le&&y(E.aoMap.channel),lightMapUv:U&&y(E.lightMap.channel),bumpMapUv:k&&y(E.bumpMap.channel),normalMapUv:H&&y(E.normalMap.channel),displacementMapUv:de&&y(E.displacementMap.channel),emissiveMapUv:K&&y(E.emissiveMap.channel),metalnessMapUv:A&&y(E.metalnessMap.channel),roughnessMapUv:T&&y(E.roughnessMap.channel),anisotropyMapUv:xe&&y(E.anisotropyMap.channel),clearcoatMapUv:Me&&y(E.clearcoatMap.channel),clearcoatNormalMapUv:Ie&&y(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ce&&y(E.clearcoatRoughnessMap.channel),iridescenceMapUv:G&&y(E.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&y(E.iridescenceThicknessMap.channel),sheenColorMapUv:Re&&y(E.sheenColorMap.channel),sheenRoughnessMapUv:Te&&y(E.sheenRoughnessMap.channel),specularMapUv:ve&&y(E.specularMap.channel),specularColorMapUv:me&&y(E.specularColorMap.channel),specularIntensityMapUv:De&&y(E.specularIntensityMap.channel),transmissionMapUv:He&&y(E.transmissionMap.channel),thicknessMapUv:Ge&&y(E.thicknessMap.channel),alphaMapUv:_e&&y(E.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(H||O),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,vertexUv1s:Ve,vertexUv2s:ke,vertexUv3s:dt,pointsUvs:J.isPoints===!0&&!!N.attributes.uv&&(Y||_e),fog:!!L,useFog:E.fog===!0,fogExp2:L&&L.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:J.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:he,morphTextureStride:pe,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:pt,useLegacyLights:i._useLegacyLights,decodeVideoTexture:Y&&E.map.isVideoTexture===!0&&ot.getTransfer(E.map.colorSpace)===gt,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Wt,flipSided:E.side===Jt,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionDerivatives:Ce&&E.extensions.derivatives===!0,extensionFragDepth:Ce&&E.extensions.fragDepth===!0,extensionDrawBuffers:Ce&&E.extensions.drawBuffers===!0,extensionShaderTextureLOD:Ce&&E.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Ce&&E.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()}}function d(E){let w=[];if(E.shaderID?w.push(E.shaderID):(w.push(E.customVertexShaderID),w.push(E.customFragmentShaderID)),E.defines!==void 0)for(let D in E.defines)w.push(D),w.push(E.defines[D]);return E.isRawShaderMaterial===!1&&(b(w,E),v(w,E),w.push(i.outputColorSpace)),w.push(E.customProgramCacheKey),w.join()}function b(E,w){E.push(w.precision),E.push(w.outputColorSpace),E.push(w.envMapMode),E.push(w.envMapCubeUVHeight),E.push(w.mapUv),E.push(w.alphaMapUv),E.push(w.lightMapUv),E.push(w.aoMapUv),E.push(w.bumpMapUv),E.push(w.normalMapUv),E.push(w.displacementMapUv),E.push(w.emissiveMapUv),E.push(w.metalnessMapUv),E.push(w.roughnessMapUv),E.push(w.anisotropyMapUv),E.push(w.clearcoatMapUv),E.push(w.clearcoatNormalMapUv),E.push(w.clearcoatRoughnessMapUv),E.push(w.iridescenceMapUv),E.push(w.iridescenceThicknessMapUv),E.push(w.sheenColorMapUv),E.push(w.sheenRoughnessMapUv),E.push(w.specularMapUv),E.push(w.specularColorMapUv),E.push(w.specularIntensityMapUv),E.push(w.transmissionMapUv),E.push(w.thicknessMapUv),E.push(w.combine),E.push(w.fogExp2),E.push(w.sizeAttenuation),E.push(w.morphTargetsCount),E.push(w.morphAttributeCount),E.push(w.numDirLights),E.push(w.numPointLights),E.push(w.numSpotLights),E.push(w.numSpotLightMaps),E.push(w.numHemiLights),E.push(w.numRectAreaLights),E.push(w.numDirLightShadows),E.push(w.numPointLightShadows),E.push(w.numSpotLightShadows),E.push(w.numSpotLightShadowsWithMaps),E.push(w.numLightProbes),E.push(w.shadowMapType),E.push(w.toneMapping),E.push(w.numClippingPlanes),E.push(w.numClipIntersection),E.push(w.depthPacking)}function v(E,w){o.disableAll(),w.isWebGL2&&o.enable(0),w.supportsVertexTextures&&o.enable(1),w.instancing&&o.enable(2),w.instancingColor&&o.enable(3),w.matcap&&o.enable(4),w.envMap&&o.enable(5),w.normalMapObjectSpace&&o.enable(6),w.normalMapTangentSpace&&o.enable(7),w.clearcoat&&o.enable(8),w.iridescence&&o.enable(9),w.alphaTest&&o.enable(10),w.vertexColors&&o.enable(11),w.vertexAlphas&&o.enable(12),w.vertexUv1s&&o.enable(13),w.vertexUv2s&&o.enable(14),w.vertexUv3s&&o.enable(15),w.vertexTangents&&o.enable(16),w.anisotropy&&o.enable(17),w.alphaHash&&o.enable(18),w.batching&&o.enable(19),E.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.skinning&&o.enable(4),w.morphTargets&&o.enable(5),w.morphNormals&&o.enable(6),w.morphColors&&o.enable(7),w.premultipliedAlpha&&o.enable(8),w.shadowMapEnabled&&o.enable(9),w.useLegacyLights&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),E.push(o.mask)}function _(E){let w=g[E.type],D;if(w){let B=qn[w];D=wm.clone(B.uniforms)}else D=E.uniforms;return D}function M(E,w){let D;for(let B=0,J=l.length;B<J;B++){let L=l[B];if(L.cacheKey===w){D=L,++D.usedTimes;break}}return D===void 0&&(D=new U_(i,w,E,r),l.push(D)),D}function x(E){if(--E.usedTimes===0){let w=l.indexOf(E);l[w]=l[l.length-1],l.pop(),E.destroy()}}function S(E){c.remove(E)}function P(){c.dispose()}return{getParameters:p,getProgramCacheKey:d,getUniforms:_,acquireProgram:M,releaseProgram:x,releaseShaderCache:S,programs:l,dispose:P}}function O_(){let i=new WeakMap;function e(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function t(r){i.delete(r)}function n(r,a,o){i.get(r)[a]=o}function s(){i=new WeakMap}return{get:e,remove:t,update:n,dispose:s}}function B_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function rf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function of(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u,f,m,g,y,p){let d=i[e];return d===void 0?(d={id:u.id,object:u,geometry:f,material:m,groupOrder:g,renderOrder:u.renderOrder,z:y,group:p},i[e]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=m,d.groupOrder=g,d.renderOrder=u.renderOrder,d.z=y,d.group=p),e++,d}function o(u,f,m,g,y,p){let d=a(u,f,m,g,y,p);m.transmission>0?n.push(d):m.transparent===!0?s.push(d):t.push(d)}function c(u,f,m,g,y,p){let d=a(u,f,m,g,y,p);m.transmission>0?n.unshift(d):m.transparent===!0?s.unshift(d):t.unshift(d)}function l(u,f){t.length>1&&t.sort(u||B_),n.length>1&&n.sort(f||rf),s.length>1&&s.sort(f||rf)}function h(){for(let u=e,f=i.length;u<f;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function H_(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new of,i.set(n,[a])):s>=r.length?(a=new of,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function k_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new R,color:new Ue};break;case"SpotLight":t={position:new R,direction:new R,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new R,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":t={direction:new R,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":t={color:new Ue,position:new R,halfWidth:new R,halfHeight:new R};break}return i[e.id]=t,t}}}function z_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var V_=0;function G_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function W_(i,e){let t=new k_,n=z_(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new R);let r=new R,a=new Be,o=new Be;function c(h,u){let f=0,m=0,g=0;for(let B=0;B<9;B++)s.probe[B].set(0,0,0);let y=0,p=0,d=0,b=0,v=0,_=0,M=0,x=0,S=0,P=0,E=0;h.sort(G_);let w=u===!0?Math.PI:1;for(let B=0,J=h.length;B<J;B++){let L=h[B],N=L.color,V=L.intensity,Z=L.distance,$=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)f+=N.r*V*w,m+=N.g*V*w,g+=N.b*V*w;else if(L.isLightProbe){for(let Q=0;Q<9;Q++)s.probe[Q].addScaledVector(L.sh.coefficients[Q],V);E++}else if(L.isDirectionalLight){let Q=t.get(L);if(Q.color.copy(L.color).multiplyScalar(L.intensity*w),L.castShadow){let ne=L.shadow,he=n.get(L);he.shadowBias=ne.bias,he.shadowNormalBias=ne.normalBias,he.shadowRadius=ne.radius,he.shadowMapSize=ne.mapSize,s.directionalShadow[y]=he,s.directionalShadowMap[y]=$,s.directionalShadowMatrix[y]=L.shadow.matrix,_++}s.directional[y]=Q,y++}else if(L.isSpotLight){let Q=t.get(L);Q.position.setFromMatrixPosition(L.matrixWorld),Q.color.copy(N).multiplyScalar(V*w),Q.distance=Z,Q.coneCos=Math.cos(L.angle),Q.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),Q.decay=L.decay,s.spot[d]=Q;let ne=L.shadow;if(L.map&&(s.spotLightMap[S]=L.map,S++,ne.updateMatrices(L),L.castShadow&&P++),s.spotLightMatrix[d]=ne.matrix,L.castShadow){let he=n.get(L);he.shadowBias=ne.bias,he.shadowNormalBias=ne.normalBias,he.shadowRadius=ne.radius,he.shadowMapSize=ne.mapSize,s.spotShadow[d]=he,s.spotShadowMap[d]=$,x++}d++}else if(L.isRectAreaLight){let Q=t.get(L);Q.color.copy(N).multiplyScalar(V),Q.halfWidth.set(L.width*.5,0,0),Q.halfHeight.set(0,L.height*.5,0),s.rectArea[b]=Q,b++}else if(L.isPointLight){let Q=t.get(L);if(Q.color.copy(L.color).multiplyScalar(L.intensity*w),Q.distance=L.distance,Q.decay=L.decay,L.castShadow){let ne=L.shadow,he=n.get(L);he.shadowBias=ne.bias,he.shadowNormalBias=ne.normalBias,he.shadowRadius=ne.radius,he.shadowMapSize=ne.mapSize,he.shadowCameraNear=ne.camera.near,he.shadowCameraFar=ne.camera.far,s.pointShadow[p]=he,s.pointShadowMap[p]=$,s.pointShadowMatrix[p]=L.shadow.matrix,M++}s.point[p]=Q,p++}else if(L.isHemisphereLight){let Q=t.get(L);Q.skyColor.copy(L.color).multiplyScalar(V*w),Q.groundColor.copy(L.groundColor).multiplyScalar(V*w),s.hemi[v]=Q,v++}}b>0&&(e.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ee.LTC_FLOAT_1,s.rectAreaLTC2=Ee.LTC_FLOAT_2):(s.rectAreaLTC1=Ee.LTC_HALF_1,s.rectAreaLTC2=Ee.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ee.LTC_FLOAT_1,s.rectAreaLTC2=Ee.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=Ee.LTC_HALF_1,s.rectAreaLTC2=Ee.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=f,s.ambient[1]=m,s.ambient[2]=g;let D=s.hash;(D.directionalLength!==y||D.pointLength!==p||D.spotLength!==d||D.rectAreaLength!==b||D.hemiLength!==v||D.numDirectionalShadows!==_||D.numPointShadows!==M||D.numSpotShadows!==x||D.numSpotMaps!==S||D.numLightProbes!==E)&&(s.directional.length=y,s.spot.length=d,s.rectArea.length=b,s.point.length=p,s.hemi.length=v,s.directionalShadow.length=_,s.directionalShadowMap.length=_,s.pointShadow.length=M,s.pointShadowMap.length=M,s.spotShadow.length=x,s.spotShadowMap.length=x,s.directionalShadowMatrix.length=_,s.pointShadowMatrix.length=M,s.spotLightMatrix.length=x+S-P,s.spotLightMap.length=S,s.numSpotLightShadowsWithMaps=P,s.numLightProbes=E,D.directionalLength=y,D.pointLength=p,D.spotLength=d,D.rectAreaLength=b,D.hemiLength=v,D.numDirectionalShadows=_,D.numPointShadows=M,D.numSpotShadows=x,D.numSpotMaps=S,D.numLightProbes=E,s.version=V_++)}function l(h,u){let f=0,m=0,g=0,y=0,p=0,d=u.matrixWorldInverse;for(let b=0,v=h.length;b<v;b++){let _=h[b];if(_.isDirectionalLight){let M=s.directional[f];M.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(d),f++}else if(_.isSpotLight){let M=s.spot[g];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(d),M.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(d),g++}else if(_.isRectAreaLight){let M=s.rectArea[y];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(d),o.identity(),a.copy(_.matrixWorld),a.premultiply(d),o.extractRotation(a),M.halfWidth.set(_.width*.5,0,0),M.halfHeight.set(0,_.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),y++}else if(_.isPointLight){let M=s.point[m];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(d),m++}else if(_.isHemisphereLight){let M=s.hemi[p];M.direction.setFromMatrixPosition(_.matrixWorld),M.direction.transformDirection(d),p++}}}return{setup:c,setupView:l,state:s}}function af(i,e){let t=new W_(i,e),n=[],s=[];function r(){n.length=0,s.length=0}function a(u){n.push(u)}function o(u){s.push(u)}function c(u){t.setup(n,u)}function l(u){t.setupView(n,u)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:t},setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function X_(i,e){let t=new WeakMap;function n(r,a=0){let o=t.get(r),c;return o===void 0?(c=new af(i,e),t.set(r,[c])):a>=o.length?(c=new af(i,e),o.push(c)):c=o[a],c}function s(){t=new WeakMap}return{get:n,dispose:s}}var hl=class extends ln{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Hp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ul=class extends ln{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},q_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Y_=`uniform sampler2D shadow_pass;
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
}`;function Z_(i,e,t){let n=new Xr,s=new ye,r=new ye,a=new ct,o=new hl({depthPacking:kp}),c=new ul,l={},h=t.maxTextureSize,u={[Zn]:Jt,[Jt]:Zn,[Wt]:Wt},f=new zn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ye},radius:{value:4}},vertexShader:q_,fragmentShader:Y_}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let g=new bt;g.setAttribute("position",new ut(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new nt(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Df;let d=this.type;this.render=function(x,S,P){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||x.length===0)return;let E=i.getRenderTarget(),w=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),B=i.state;B.setBlending(Ni),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let J=d!==fi&&this.type===fi,L=d===fi&&this.type!==fi;for(let N=0,V=x.length;N<V;N++){let Z=x[N],$=Z.shadow;if($===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);let Q=$.getFrameExtents();if(s.multiply(Q),r.copy($.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,$.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,$.mapSize.y=r.y)),$.map===null||J===!0||L===!0){let he=this.type!==fi?{minFilter:Dt,magFilter:Dt}:{};$.map!==null&&$.map.dispose(),$.map=new xi(s.x,s.y,he),$.map.texture.name=Z.name+".shadowMap",$.camera.updateProjectionMatrix()}i.setRenderTarget($.map),i.clear();let ne=$.getViewportCount();for(let he=0;he<ne;he++){let pe=$.getViewport(he);a.set(r.x*pe.x,r.y*pe.y,r.x*pe.z,r.y*pe.w),B.viewport(a),$.updateMatrices(Z,he),n=$.getFrustum(),_(S,P,$.camera,Z,this.type)}$.isPointLightShadow!==!0&&this.type===fi&&b($,P),$.needsUpdate=!1}d=this.type,p.needsUpdate=!1,i.setRenderTarget(E,w,D)};function b(x,S){let P=e.update(y);f.defines.VSM_SAMPLES!==x.blurSamples&&(f.defines.VSM_SAMPLES=x.blurSamples,m.defines.VSM_SAMPLES=x.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),x.mapPass===null&&(x.mapPass=new xi(s.x,s.y)),f.uniforms.shadow_pass.value=x.map.texture,f.uniforms.resolution.value=x.mapSize,f.uniforms.radius.value=x.radius,i.setRenderTarget(x.mapPass),i.clear(),i.renderBufferDirect(S,null,P,f,y,null),m.uniforms.shadow_pass.value=x.mapPass.texture,m.uniforms.resolution.value=x.mapSize,m.uniforms.radius.value=x.radius,i.setRenderTarget(x.map),i.clear(),i.renderBufferDirect(S,null,P,m,y,null)}function v(x,S,P,E){let w=null,D=P.isPointLight===!0?x.customDistanceMaterial:x.customDepthMaterial;if(D!==void 0)w=D;else if(w=P.isPointLight===!0?c:o,i.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){let B=w.uuid,J=S.uuid,L=l[B];L===void 0&&(L={},l[B]=L);let N=L[J];N===void 0&&(N=w.clone(),L[J]=N,S.addEventListener("dispose",M)),w=N}if(w.visible=S.visible,w.wireframe=S.wireframe,E===fi?w.side=S.shadowSide!==null?S.shadowSide:S.side:w.side=S.shadowSide!==null?S.shadowSide:u[S.side],w.alphaMap=S.alphaMap,w.alphaTest=S.alphaTest,w.map=S.map,w.clipShadows=S.clipShadows,w.clippingPlanes=S.clippingPlanes,w.clipIntersection=S.clipIntersection,w.displacementMap=S.displacementMap,w.displacementScale=S.displacementScale,w.displacementBias=S.displacementBias,w.wireframeLinewidth=S.wireframeLinewidth,w.linewidth=S.linewidth,P.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let B=i.properties.get(w);B.light=P}return w}function _(x,S,P,E,w){if(x.visible===!1)return;if(x.layers.test(S.layers)&&(x.isMesh||x.isLine||x.isPoints)&&(x.castShadow||x.receiveShadow&&w===fi)&&(!x.frustumCulled||n.intersectsObject(x))){x.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,x.matrixWorld);let J=e.update(x),L=x.material;if(Array.isArray(L)){let N=J.groups;for(let V=0,Z=N.length;V<Z;V++){let $=N[V],Q=L[$.materialIndex];if(Q&&Q.visible){let ne=v(x,Q,E,w);x.onBeforeShadow(i,x,S,P,J,ne,$),i.renderBufferDirect(P,null,J,ne,x,$),x.onAfterShadow(i,x,S,P,J,ne,$)}}}else if(L.visible){let N=v(x,L,E,w);x.onBeforeShadow(i,x,S,P,J,N,null),i.renderBufferDirect(P,null,J,N,x,null),x.onAfterShadow(i,x,S,P,J,N,null)}}let B=x.children;for(let J=0,L=B.length;J<L;J++)_(B[J],S,P,E,w)}function M(x){x.target.removeEventListener("dispose",M);for(let P in l){let E=l[P],w=x.target.uuid;w in E&&(E[w].dispose(),delete E[w])}}}function K_(i,e,t){let n=t.isWebGL2;function s(){let F=!1,Ae=new ct,Ce=null,Ve=new ct(0,0,0,0);return{setMask:function(ke){Ce!==ke&&!F&&(i.colorMask(ke,ke,ke,ke),Ce=ke)},setLocked:function(ke){F=ke},setClear:function(ke,dt,pt,kt,tn){tn===!0&&(ke*=kt,dt*=kt,pt*=kt),Ae.set(ke,dt,pt,kt),Ve.equals(Ae)===!1&&(i.clearColor(ke,dt,pt,kt),Ve.copy(Ae))},reset:function(){F=!1,Ce=null,Ve.set(-1,0,0,0)}}}function r(){let F=!1,Ae=null,Ce=null,Ve=null;return{setTest:function(ke){ke?re(i.DEPTH_TEST):Y(i.DEPTH_TEST)},setMask:function(ke){Ae!==ke&&!F&&(i.depthMask(ke),Ae=ke)},setFunc:function(ke){if(Ce!==ke){switch(ke){case fp:i.depthFunc(i.NEVER);break;case dp:i.depthFunc(i.ALWAYS);break;case pp:i.depthFunc(i.LESS);break;case jo:i.depthFunc(i.LEQUAL);break;case mp:i.depthFunc(i.EQUAL);break;case gp:i.depthFunc(i.GEQUAL);break;case xp:i.depthFunc(i.GREATER);break;case _p:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ce=ke}},setLocked:function(ke){F=ke},setClear:function(ke){Ve!==ke&&(i.clearDepth(ke),Ve=ke)},reset:function(){F=!1,Ae=null,Ce=null,Ve=null}}}function a(){let F=!1,Ae=null,Ce=null,Ve=null,ke=null,dt=null,pt=null,kt=null,tn=null;return{setTest:function(mt){F||(mt?re(i.STENCIL_TEST):Y(i.STENCIL_TEST))},setMask:function(mt){Ae!==mt&&!F&&(i.stencilMask(mt),Ae=mt)},setFunc:function(mt,nn,Xn){(Ce!==mt||Ve!==nn||ke!==Xn)&&(i.stencilFunc(mt,nn,Xn),Ce=mt,Ve=nn,ke=Xn)},setOp:function(mt,nn,Xn){(dt!==mt||pt!==nn||kt!==Xn)&&(i.stencilOp(mt,nn,Xn),dt=mt,pt=nn,kt=Xn)},setLocked:function(mt){F=mt},setClear:function(mt){tn!==mt&&(i.clearStencil(mt),tn=mt)},reset:function(){F=!1,Ae=null,Ce=null,Ve=null,ke=null,dt=null,pt=null,kt=null,tn=null}}}let o=new s,c=new r,l=new a,h=new WeakMap,u=new WeakMap,f={},m={},g=new WeakMap,y=[],p=null,d=!1,b=null,v=null,_=null,M=null,x=null,S=null,P=null,E=new Ue(0,0,0),w=0,D=!1,B=null,J=null,L=null,N=null,V=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,Q=0,ne=i.getParameter(i.VERSION);ne.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(ne)[1]),$=Q>=1):ne.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),$=Q>=2);let he=null,pe={},q=i.getParameter(i.SCISSOR_BOX),ae=i.getParameter(i.VIEWPORT),ue=new ct().fromArray(q),we=new ct().fromArray(ae);function Se(F,Ae,Ce,Ve){let ke=new Uint8Array(4),dt=i.createTexture();i.bindTexture(F,dt),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let pt=0;pt<Ce;pt++)n&&(F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY)?i.texImage3D(Ae,0,i.RGBA,1,1,Ve,0,i.RGBA,i.UNSIGNED_BYTE,ke):i.texImage2D(Ae+pt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ke);return dt}let W={};W[i.TEXTURE_2D]=Se(i.TEXTURE_2D,i.TEXTURE_2D,1),W[i.TEXTURE_CUBE_MAP]=Se(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(W[i.TEXTURE_2D_ARRAY]=Se(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),W[i.TEXTURE_3D]=Se(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),c.setClear(1),l.setClear(0),re(i.DEPTH_TEST),c.setFunc(jo),K(!1),A(Wh),re(i.CULL_FACE),H(Ni);function re(F){f[F]!==!0&&(i.enable(F),f[F]=!0)}function Y(F){f[F]!==!1&&(i.disable(F),f[F]=!1)}function fe(F,Ae){return m[F]!==Ae?(i.bindFramebuffer(F,Ae),m[F]=Ae,n&&(F===i.DRAW_FRAMEBUFFER&&(m[i.FRAMEBUFFER]=Ae),F===i.FRAMEBUFFER&&(m[i.DRAW_FRAMEBUFFER]=Ae)),!0):!1}function I(F,Ae){let Ce=y,Ve=!1;if(F)if(Ce=g.get(Ae),Ce===void 0&&(Ce=[],g.set(Ae,Ce)),F.isWebGLMultipleRenderTargets){let ke=F.texture;if(Ce.length!==ke.length||Ce[0]!==i.COLOR_ATTACHMENT0){for(let dt=0,pt=ke.length;dt<pt;dt++)Ce[dt]=i.COLOR_ATTACHMENT0+dt;Ce.length=ke.length,Ve=!0}}else Ce[0]!==i.COLOR_ATTACHMENT0&&(Ce[0]=i.COLOR_ATTACHMENT0,Ve=!0);else Ce[0]!==i.BACK&&(Ce[0]=i.BACK,Ve=!0);Ve&&(t.isWebGL2?i.drawBuffers(Ce):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(Ce))}function le(F){return p!==F?(i.useProgram(F),p=F,!0):!1}let U={[ns]:i.FUNC_ADD,[$d]:i.FUNC_SUBTRACT,[jd]:i.FUNC_REVERSE_SUBTRACT};if(n)U[Yh]=i.MIN,U[Zh]=i.MAX;else{let F=e.get("EXT_blend_minmax");F!==null&&(U[Yh]=F.MIN_EXT,U[Zh]=F.MAX_EXT)}let k={[Qd]:i.ZERO,[ep]:i.ONE,[tp]:i.SRC_COLOR,[Yc]:i.SRC_ALPHA,[ap]:i.SRC_ALPHA_SATURATE,[rp]:i.DST_COLOR,[ip]:i.DST_ALPHA,[np]:i.ONE_MINUS_SRC_COLOR,[Zc]:i.ONE_MINUS_SRC_ALPHA,[op]:i.ONE_MINUS_DST_COLOR,[sp]:i.ONE_MINUS_DST_ALPHA,[cp]:i.CONSTANT_COLOR,[lp]:i.ONE_MINUS_CONSTANT_COLOR,[hp]:i.CONSTANT_ALPHA,[up]:i.ONE_MINUS_CONSTANT_ALPHA};function H(F,Ae,Ce,Ve,ke,dt,pt,kt,tn,mt){if(F===Ni){d===!0&&(Y(i.BLEND),d=!1);return}if(d===!1&&(re(i.BLEND),d=!0),F!==Jd){if(F!==b||mt!==D){if((v!==ns||x!==ns)&&(i.blendEquation(i.FUNC_ADD),v=ns,x=ns),mt)switch(F){case Zs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case cs:i.blendFunc(i.ONE,i.ONE);break;case Xh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case qh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case Zs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case cs:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Xh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case qh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}_=null,M=null,S=null,P=null,E.set(0,0,0),w=0,b=F,D=mt}return}ke=ke||Ae,dt=dt||Ce,pt=pt||Ve,(Ae!==v||ke!==x)&&(i.blendEquationSeparate(U[Ae],U[ke]),v=Ae,x=ke),(Ce!==_||Ve!==M||dt!==S||pt!==P)&&(i.blendFuncSeparate(k[Ce],k[Ve],k[dt],k[pt]),_=Ce,M=Ve,S=dt,P=pt),(kt.equals(E)===!1||tn!==w)&&(i.blendColor(kt.r,kt.g,kt.b,tn),E.copy(kt),w=tn),b=F,D=!1}function de(F,Ae){F.side===Wt?Y(i.CULL_FACE):re(i.CULL_FACE);let Ce=F.side===Jt;Ae&&(Ce=!Ce),K(Ce),F.blending===Zs&&F.transparent===!1?H(Ni):H(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),c.setFunc(F.depthFunc),c.setTest(F.depthTest),c.setMask(F.depthWrite),o.setMask(F.colorWrite);let Ve=F.stencilWrite;l.setTest(Ve),Ve&&(l.setMask(F.stencilWriteMask),l.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),l.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),O(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?re(i.SAMPLE_ALPHA_TO_COVERAGE):Y(i.SAMPLE_ALPHA_TO_COVERAGE)}function K(F){B!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),B=F)}function A(F){F!==Zd?(re(i.CULL_FACE),F!==J&&(F===Wh?i.cullFace(i.BACK):F===Kd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Y(i.CULL_FACE),J=F}function T(F){F!==L&&($&&i.lineWidth(F),L=F)}function O(F,Ae,Ce){F?(re(i.POLYGON_OFFSET_FILL),(N!==Ae||V!==Ce)&&(i.polygonOffset(Ae,Ce),N=Ae,V=Ce)):Y(i.POLYGON_OFFSET_FILL)}function se(F){F?re(i.SCISSOR_TEST):Y(i.SCISSOR_TEST)}function oe(F){F===void 0&&(F=i.TEXTURE0+Z-1),he!==F&&(i.activeTexture(F),he=F)}function ie(F,Ae,Ce){Ce===void 0&&(he===null?Ce=i.TEXTURE0+Z-1:Ce=he);let Ve=pe[Ce];Ve===void 0&&(Ve={type:void 0,texture:void 0},pe[Ce]=Ve),(Ve.type!==F||Ve.texture!==Ae)&&(he!==Ce&&(i.activeTexture(Ce),he=Ce),i.bindTexture(F,Ae||W[F]),Ve.type=F,Ve.texture=Ae)}function be(){let F=pe[he];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function xe(){try{i.compressedTexImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Me(){try{i.compressedTexImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ie(){try{i.texSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ce(){try{i.texSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function G(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ge(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Re(){try{i.texStorage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Te(){try{i.texStorage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ve(){try{i.texImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function me(){try{i.texImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function De(F){ue.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),ue.copy(F))}function He(F){we.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),we.copy(F))}function Ge(F,Ae){let Ce=u.get(Ae);Ce===void 0&&(Ce=new WeakMap,u.set(Ae,Ce));let Ve=Ce.get(F);Ve===void 0&&(Ve=i.getUniformBlockIndex(Ae,F.name),Ce.set(F,Ve))}function Ne(F,Ae){let Ve=u.get(Ae).get(F);h.get(Ae)!==Ve&&(i.uniformBlockBinding(Ae,Ve,F.__bindingPointIndex),h.set(Ae,Ve))}function _e(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},he=null,pe={},m={},g=new WeakMap,y=[],p=null,d=!1,b=null,v=null,_=null,M=null,x=null,S=null,P=null,E=new Ue(0,0,0),w=0,D=!1,B=null,J=null,L=null,N=null,V=null,ue.set(0,0,i.canvas.width,i.canvas.height),we.set(0,0,i.canvas.width,i.canvas.height),o.reset(),c.reset(),l.reset()}return{buffers:{color:o,depth:c,stencil:l},enable:re,disable:Y,bindFramebuffer:fe,drawBuffers:I,useProgram:le,setBlending:H,setMaterial:de,setFlipSided:K,setCullFace:A,setLineWidth:T,setPolygonOffset:O,setScissorTest:se,activeTexture:oe,bindTexture:ie,unbindTexture:be,compressedTexImage2D:xe,compressedTexImage3D:Me,texImage2D:ve,texImage3D:me,updateUBOMapping:Ge,uniformBlockBinding:Ne,texStorage2D:Re,texStorage3D:Te,texSubImage2D:Ie,texSubImage3D:ce,compressedTexSubImage2D:G,compressedTexSubImage3D:ge,scissor:De,viewport:He,reset:_e}}function J_(i,e,t,n,s,r,a){let o=s.isWebGL2,c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,f=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,T){return m?new OffscreenCanvas(A,T):Wr("canvas")}function y(A,T,O,se){let oe=1;if((A.width>se||A.height>se)&&(oe=se/Math.max(A.width,A.height)),oe<1||T===!0)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap){let ie=T?ra:Math.floor,be=ie(oe*A.width),xe=ie(oe*A.height);u===void 0&&(u=g(be,xe));let Me=O?g(be,xe):u;return Me.width=be,Me.height=xe,Me.getContext("2d").drawImage(A,0,0,be,xe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+A.width+"x"+A.height+") to ("+be+"x"+xe+")."),Me}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+A.width+"x"+A.height+")."),A;return A}function p(A){return Qc(A.width)&&Qc(A.height)}function d(A){return o?!1:A.wrapS!==an||A.wrapT!==an||A.minFilter!==Dt&&A.minFilter!==on}function b(A,T){return A.generateMipmaps&&T&&A.minFilter!==Dt&&A.minFilter!==on}function v(A){i.generateMipmap(A)}function _(A,T,O,se,oe=!1){if(o===!1)return T;if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ie=T;if(T===i.RED&&(O===i.FLOAT&&(ie=i.R32F),O===i.HALF_FLOAT&&(ie=i.R16F),O===i.UNSIGNED_BYTE&&(ie=i.R8)),T===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(ie=i.R8UI),O===i.UNSIGNED_SHORT&&(ie=i.R16UI),O===i.UNSIGNED_INT&&(ie=i.R32UI),O===i.BYTE&&(ie=i.R8I),O===i.SHORT&&(ie=i.R16I),O===i.INT&&(ie=i.R32I)),T===i.RG&&(O===i.FLOAT&&(ie=i.RG32F),O===i.HALF_FLOAT&&(ie=i.RG16F),O===i.UNSIGNED_BYTE&&(ie=i.RG8)),T===i.RGBA){let be=oe?ta:ot.getTransfer(se);O===i.FLOAT&&(ie=i.RGBA32F),O===i.HALF_FLOAT&&(ie=i.RGBA16F),O===i.UNSIGNED_BYTE&&(ie=be===gt?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT_4_4_4_4&&(ie=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(ie=i.RGB5_A1)}return(ie===i.R16F||ie===i.R32F||ie===i.RG16F||ie===i.RG32F||ie===i.RGBA16F||ie===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function M(A,T,O){return b(A,O)===!0||A.isFramebufferTexture&&A.minFilter!==Dt&&A.minFilter!==on?Math.log2(Math.max(T.width,T.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?T.mipmaps.length:1}function x(A){return A===Dt||A===Qo||A===Ur?i.NEAREST:i.LINEAR}function S(A){let T=A.target;T.removeEventListener("dispose",S),E(T),T.isVideoTexture&&h.delete(T)}function P(A){let T=A.target;T.removeEventListener("dispose",P),D(T)}function E(A){let T=n.get(A);if(T.__webglInit===void 0)return;let O=A.source,se=f.get(O);if(se){let oe=se[T.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&w(A),Object.keys(se).length===0&&f.delete(O)}n.remove(A)}function w(A){let T=n.get(A);i.deleteTexture(T.__webglTexture);let O=A.source,se=f.get(O);delete se[T.__cacheKey],a.memory.textures--}function D(A){let T=A.texture,O=n.get(A),se=n.get(T);if(se.__webglTexture!==void 0&&(i.deleteTexture(se.__webglTexture),a.memory.textures--),A.depthTexture&&A.depthTexture.dispose(),A.isWebGLCubeRenderTarget)for(let oe=0;oe<6;oe++){if(Array.isArray(O.__webglFramebuffer[oe]))for(let ie=0;ie<O.__webglFramebuffer[oe].length;ie++)i.deleteFramebuffer(O.__webglFramebuffer[oe][ie]);else i.deleteFramebuffer(O.__webglFramebuffer[oe]);O.__webglDepthbuffer&&i.deleteRenderbuffer(O.__webglDepthbuffer[oe])}else{if(Array.isArray(O.__webglFramebuffer))for(let oe=0;oe<O.__webglFramebuffer.length;oe++)i.deleteFramebuffer(O.__webglFramebuffer[oe]);else i.deleteFramebuffer(O.__webglFramebuffer);if(O.__webglDepthbuffer&&i.deleteRenderbuffer(O.__webglDepthbuffer),O.__webglMultisampledFramebuffer&&i.deleteFramebuffer(O.__webglMultisampledFramebuffer),O.__webglColorRenderbuffer)for(let oe=0;oe<O.__webglColorRenderbuffer.length;oe++)O.__webglColorRenderbuffer[oe]&&i.deleteRenderbuffer(O.__webglColorRenderbuffer[oe]);O.__webglDepthRenderbuffer&&i.deleteRenderbuffer(O.__webglDepthRenderbuffer)}if(A.isWebGLMultipleRenderTargets)for(let oe=0,ie=T.length;oe<ie;oe++){let be=n.get(T[oe]);be.__webglTexture&&(i.deleteTexture(be.__webglTexture),a.memory.textures--),n.remove(T[oe])}n.remove(T),n.remove(A)}let B=0;function J(){B=0}function L(){let A=B;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),B+=1,A}function N(A){let T=[];return T.push(A.wrapS),T.push(A.wrapT),T.push(A.wrapR||0),T.push(A.magFilter),T.push(A.minFilter),T.push(A.anisotropy),T.push(A.internalFormat),T.push(A.format),T.push(A.type),T.push(A.generateMipmaps),T.push(A.premultiplyAlpha),T.push(A.flipY),T.push(A.unpackAlignment),T.push(A.colorSpace),T.join()}function V(A,T){let O=n.get(A);if(A.isVideoTexture&&de(A),A.isRenderTargetTexture===!1&&A.version>0&&O.__version!==A.version){let se=A.image;if(se===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ue(O,A,T);return}}t.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+T)}function Z(A,T){let O=n.get(A);if(A.version>0&&O.__version!==A.version){ue(O,A,T);return}t.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+T)}function $(A,T){let O=n.get(A);if(A.version>0&&O.__version!==A.version){ue(O,A,T);return}t.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+T)}function Q(A,T){let O=n.get(A);if(A.version>0&&O.__version!==A.version){we(O,A,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+T)}let ne={[cn]:i.REPEAT,[an]:i.CLAMP_TO_EDGE,[Vr]:i.MIRRORED_REPEAT},he={[Dt]:i.NEAREST,[Qo]:i.NEAREST_MIPMAP_NEAREST,[Ur]:i.NEAREST_MIPMAP_LINEAR,[on]:i.LINEAR,[kl]:i.LINEAR_MIPMAP_NEAREST,[Bi]:i.LINEAR_MIPMAP_LINEAR},pe={[Vp]:i.NEVER,[Zp]:i.ALWAYS,[Gp]:i.LESS,[Wf]:i.LEQUAL,[Wp]:i.EQUAL,[Yp]:i.GEQUAL,[Xp]:i.GREATER,[qp]:i.NOTEQUAL};function q(A,T,O){if(O?(i.texParameteri(A,i.TEXTURE_WRAP_S,ne[T.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,ne[T.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,ne[T.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,he[T.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,he[T.minFilter])):(i.texParameteri(A,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(A,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(T.wrapS!==an||T.wrapT!==an)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(A,i.TEXTURE_MAG_FILTER,x(T.magFilter)),i.texParameteri(A,i.TEXTURE_MIN_FILTER,x(T.minFilter)),T.minFilter!==Dt&&T.minFilter!==on&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),T.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,pe[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let se=e.get("EXT_texture_filter_anisotropic");if(T.magFilter===Dt||T.minFilter!==Ur&&T.minFilter!==Bi||T.type===pi&&e.has("OES_texture_float_linear")===!1||o===!1&&T.type===Gr&&e.has("OES_texture_half_float_linear")===!1)return;(T.anisotropy>1||n.get(T).__currentAnisotropy)&&(i.texParameterf(A,se.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy)}}function ae(A,T){let O=!1;A.__webglInit===void 0&&(A.__webglInit=!0,T.addEventListener("dispose",S));let se=T.source,oe=f.get(se);oe===void 0&&(oe={},f.set(se,oe));let ie=N(T);if(ie!==A.__cacheKey){oe[ie]===void 0&&(oe[ie]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,O=!0),oe[ie].usedTimes++;let be=oe[A.__cacheKey];be!==void 0&&(oe[A.__cacheKey].usedTimes--,be.usedTimes===0&&w(T)),A.__cacheKey=ie,A.__webglTexture=oe[ie].texture}return O}function ue(A,T,O){let se=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(se=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(se=i.TEXTURE_3D);let oe=ae(A,T),ie=T.source;t.bindTexture(se,A.__webglTexture,i.TEXTURE0+O);let be=n.get(ie);if(ie.version!==be.__version||oe===!0){t.activeTexture(i.TEXTURE0+O);let xe=ot.getPrimaries(ot.workingColorSpace),Me=T.colorSpace===An?null:ot.getPrimaries(T.colorSpace),Ie=T.colorSpace===An||xe===Me?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);let ce=d(T)&&p(T.image)===!1,G=y(T.image,ce,!1,s.maxTextureSize);G=K(T,G);let ge=p(G)||o,Re=r.convert(T.format,T.colorSpace),Te=r.convert(T.type),ve=_(T.internalFormat,Re,Te,T.colorSpace,T.isVideoTexture);q(se,T,ge);let me,De=T.mipmaps,He=o&&T.isVideoTexture!==!0&&ve!==zf,Ge=be.__version===void 0||oe===!0,Ne=M(T,G,ge);if(T.isDepthTexture)ve=i.DEPTH_COMPONENT,o?T.type===pi?ve=i.DEPTH_COMPONENT32F:T.type===Di?ve=i.DEPTH_COMPONENT24:T.type===rs?ve=i.DEPTH24_STENCIL8:ve=i.DEPTH_COMPONENT16:T.type===pi&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),T.format===os&&ve===i.DEPTH_COMPONENT&&T.type!==zl&&T.type!==Di&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),T.type=Di,Te=r.convert(T.type)),T.format===Qs&&ve===i.DEPTH_COMPONENT&&(ve=i.DEPTH_STENCIL,T.type!==rs&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),T.type=rs,Te=r.convert(T.type))),Ge&&(He?t.texStorage2D(i.TEXTURE_2D,1,ve,G.width,G.height):t.texImage2D(i.TEXTURE_2D,0,ve,G.width,G.height,0,Re,Te,null));else if(T.isDataTexture)if(De.length>0&&ge){He&&Ge&&t.texStorage2D(i.TEXTURE_2D,Ne,ve,De[0].width,De[0].height);for(let _e=0,F=De.length;_e<F;_e++)me=De[_e],He?t.texSubImage2D(i.TEXTURE_2D,_e,0,0,me.width,me.height,Re,Te,me.data):t.texImage2D(i.TEXTURE_2D,_e,ve,me.width,me.height,0,Re,Te,me.data);T.generateMipmaps=!1}else He?(Ge&&t.texStorage2D(i.TEXTURE_2D,Ne,ve,G.width,G.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,G.width,G.height,Re,Te,G.data)):t.texImage2D(i.TEXTURE_2D,0,ve,G.width,G.height,0,Re,Te,G.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){He&&Ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ne,ve,De[0].width,De[0].height,G.depth);for(let _e=0,F=De.length;_e<F;_e++)me=De[_e],T.format!==Tn?Re!==null?He?t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,0,me.width,me.height,G.depth,Re,me.data,0,0):t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,_e,ve,me.width,me.height,G.depth,0,me.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):He?t.texSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,0,me.width,me.height,G.depth,Re,Te,me.data):t.texImage3D(i.TEXTURE_2D_ARRAY,_e,ve,me.width,me.height,G.depth,0,Re,Te,me.data)}else{He&&Ge&&t.texStorage2D(i.TEXTURE_2D,Ne,ve,De[0].width,De[0].height);for(let _e=0,F=De.length;_e<F;_e++)me=De[_e],T.format!==Tn?Re!==null?He?t.compressedTexSubImage2D(i.TEXTURE_2D,_e,0,0,me.width,me.height,Re,me.data):t.compressedTexImage2D(i.TEXTURE_2D,_e,ve,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):He?t.texSubImage2D(i.TEXTURE_2D,_e,0,0,me.width,me.height,Re,Te,me.data):t.texImage2D(i.TEXTURE_2D,_e,ve,me.width,me.height,0,Re,Te,me.data)}else if(T.isDataArrayTexture)He?(Ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ne,ve,G.width,G.height,G.depth),t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,G.width,G.height,G.depth,Re,Te,G.data)):t.texImage3D(i.TEXTURE_2D_ARRAY,0,ve,G.width,G.height,G.depth,0,Re,Te,G.data);else if(T.isData3DTexture)He?(Ge&&t.texStorage3D(i.TEXTURE_3D,Ne,ve,G.width,G.height,G.depth),t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,G.width,G.height,G.depth,Re,Te,G.data)):t.texImage3D(i.TEXTURE_3D,0,ve,G.width,G.height,G.depth,0,Re,Te,G.data);else if(T.isFramebufferTexture){if(Ge)if(He)t.texStorage2D(i.TEXTURE_2D,Ne,ve,G.width,G.height);else{let _e=G.width,F=G.height;for(let Ae=0;Ae<Ne;Ae++)t.texImage2D(i.TEXTURE_2D,Ae,ve,_e,F,0,Re,Te,null),_e>>=1,F>>=1}}else if(De.length>0&&ge){He&&Ge&&t.texStorage2D(i.TEXTURE_2D,Ne,ve,De[0].width,De[0].height);for(let _e=0,F=De.length;_e<F;_e++)me=De[_e],He?t.texSubImage2D(i.TEXTURE_2D,_e,0,0,Re,Te,me):t.texImage2D(i.TEXTURE_2D,_e,ve,Re,Te,me);T.generateMipmaps=!1}else He?(Ge&&t.texStorage2D(i.TEXTURE_2D,Ne,ve,G.width,G.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,Re,Te,G)):t.texImage2D(i.TEXTURE_2D,0,ve,Re,Te,G);b(T,ge)&&v(se),be.__version=ie.version,T.onUpdate&&T.onUpdate(T)}A.__version=T.version}function we(A,T,O){if(T.image.length!==6)return;let se=ae(A,T),oe=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+O);let ie=n.get(oe);if(oe.version!==ie.__version||se===!0){t.activeTexture(i.TEXTURE0+O);let be=ot.getPrimaries(ot.workingColorSpace),xe=T.colorSpace===An?null:ot.getPrimaries(T.colorSpace),Me=T.colorSpace===An||be===xe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me);let Ie=T.isCompressedTexture||T.image[0].isCompressedTexture,ce=T.image[0]&&T.image[0].isDataTexture,G=[];for(let _e=0;_e<6;_e++)!Ie&&!ce?G[_e]=y(T.image[_e],!1,!0,s.maxCubemapSize):G[_e]=ce?T.image[_e].image:T.image[_e],G[_e]=K(T,G[_e]);let ge=G[0],Re=p(ge)||o,Te=r.convert(T.format,T.colorSpace),ve=r.convert(T.type),me=_(T.internalFormat,Te,ve,T.colorSpace),De=o&&T.isVideoTexture!==!0,He=ie.__version===void 0||se===!0,Ge=M(T,ge,Re);q(i.TEXTURE_CUBE_MAP,T,Re);let Ne;if(Ie){De&&He&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ge,me,ge.width,ge.height);for(let _e=0;_e<6;_e++){Ne=G[_e].mipmaps;for(let F=0;F<Ne.length;F++){let Ae=Ne[F];T.format!==Tn?Te!==null?De?t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,F,0,0,Ae.width,Ae.height,Te,Ae.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,F,me,Ae.width,Ae.height,0,Ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):De?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,F,0,0,Ae.width,Ae.height,Te,ve,Ae.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,F,me,Ae.width,Ae.height,0,Te,ve,Ae.data)}}}else{Ne=T.mipmaps,De&&He&&(Ne.length>0&&Ge++,t.texStorage2D(i.TEXTURE_CUBE_MAP,Ge,me,G[0].width,G[0].height));for(let _e=0;_e<6;_e++)if(ce){De?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,G[_e].width,G[_e].height,Te,ve,G[_e].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,me,G[_e].width,G[_e].height,0,Te,ve,G[_e].data);for(let F=0;F<Ne.length;F++){let Ce=Ne[F].image[_e].image;De?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,F+1,0,0,Ce.width,Ce.height,Te,ve,Ce.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,F+1,me,Ce.width,Ce.height,0,Te,ve,Ce.data)}}else{De?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,Te,ve,G[_e]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,me,Te,ve,G[_e]);for(let F=0;F<Ne.length;F++){let Ae=Ne[F];De?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,F+1,0,0,Te,ve,Ae.image[_e]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,F+1,me,Te,ve,Ae.image[_e])}}}b(T,Re)&&v(i.TEXTURE_CUBE_MAP),ie.__version=oe.version,T.onUpdate&&T.onUpdate(T)}A.__version=T.version}function Se(A,T,O,se,oe,ie){let be=r.convert(O.format,O.colorSpace),xe=r.convert(O.type),Me=_(O.internalFormat,be,xe,O.colorSpace);if(!n.get(T).__hasExternalTextures){let ce=Math.max(1,T.width>>ie),G=Math.max(1,T.height>>ie);oe===i.TEXTURE_3D||oe===i.TEXTURE_2D_ARRAY?t.texImage3D(oe,ie,Me,ce,G,T.depth,0,be,xe,null):t.texImage2D(oe,ie,Me,ce,G,0,be,xe,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),H(T)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,se,oe,n.get(O).__webglTexture,0,k(T)):(oe===i.TEXTURE_2D||oe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,se,oe,n.get(O).__webglTexture,ie),t.bindFramebuffer(i.FRAMEBUFFER,null)}function W(A,T,O){if(i.bindRenderbuffer(i.RENDERBUFFER,A),T.depthBuffer&&!T.stencilBuffer){let se=o===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(O||H(T)){let oe=T.depthTexture;oe&&oe.isDepthTexture&&(oe.type===pi?se=i.DEPTH_COMPONENT32F:oe.type===Di&&(se=i.DEPTH_COMPONENT24));let ie=k(T);H(T)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ie,se,T.width,T.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,ie,se,T.width,T.height)}else i.renderbufferStorage(i.RENDERBUFFER,se,T.width,T.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,A)}else if(T.depthBuffer&&T.stencilBuffer){let se=k(T);O&&H(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,se,i.DEPTH24_STENCIL8,T.width,T.height):H(T)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,se,i.DEPTH24_STENCIL8,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,A)}else{let se=T.isWebGLMultipleRenderTargets===!0?T.texture:[T.texture];for(let oe=0;oe<se.length;oe++){let ie=se[oe],be=r.convert(ie.format,ie.colorSpace),xe=r.convert(ie.type),Me=_(ie.internalFormat,be,xe,ie.colorSpace),Ie=k(T);O&&H(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ie,Me,T.width,T.height):H(T)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ie,Me,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Me,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function re(A,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(T.depthTexture).__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),V(T.depthTexture,0);let se=n.get(T.depthTexture).__webglTexture,oe=k(T);if(T.depthTexture.format===os)H(T)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,se,0,oe):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,se,0);else if(T.depthTexture.format===Qs)H(T)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,se,0,oe):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,se,0);else throw new Error("Unknown depthTexture format")}function Y(A){let T=n.get(A),O=A.isWebGLCubeRenderTarget===!0;if(A.depthTexture&&!T.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");re(T.__webglFramebuffer,A)}else if(O){T.__webglDepthbuffer=[];for(let se=0;se<6;se++)t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[se]),T.__webglDepthbuffer[se]=i.createRenderbuffer(),W(T.__webglDepthbuffer[se],A,!1)}else t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer=i.createRenderbuffer(),W(T.__webglDepthbuffer,A,!1);t.bindFramebuffer(i.FRAMEBUFFER,null)}function fe(A,T,O){let se=n.get(A);T!==void 0&&Se(se.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&Y(A)}function I(A){let T=A.texture,O=n.get(A),se=n.get(T);A.addEventListener("dispose",P),A.isWebGLMultipleRenderTargets!==!0&&(se.__webglTexture===void 0&&(se.__webglTexture=i.createTexture()),se.__version=T.version,a.memory.textures++);let oe=A.isWebGLCubeRenderTarget===!0,ie=A.isWebGLMultipleRenderTargets===!0,be=p(A)||o;if(oe){O.__webglFramebuffer=[];for(let xe=0;xe<6;xe++)if(o&&T.mipmaps&&T.mipmaps.length>0){O.__webglFramebuffer[xe]=[];for(let Me=0;Me<T.mipmaps.length;Me++)O.__webglFramebuffer[xe][Me]=i.createFramebuffer()}else O.__webglFramebuffer[xe]=i.createFramebuffer()}else{if(o&&T.mipmaps&&T.mipmaps.length>0){O.__webglFramebuffer=[];for(let xe=0;xe<T.mipmaps.length;xe++)O.__webglFramebuffer[xe]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(ie)if(s.drawBuffers){let xe=A.texture;for(let Me=0,Ie=xe.length;Me<Ie;Me++){let ce=n.get(xe[Me]);ce.__webglTexture===void 0&&(ce.__webglTexture=i.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&A.samples>0&&H(A)===!1){let xe=ie?T:[T];O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let Me=0;Me<xe.length;Me++){let Ie=xe[Me];O.__webglColorRenderbuffer[Me]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[Me]);let ce=r.convert(Ie.format,Ie.colorSpace),G=r.convert(Ie.type),ge=_(Ie.internalFormat,ce,G,Ie.colorSpace,A.isXRRenderTarget===!0),Re=k(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Re,ge,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,O.__webglColorRenderbuffer[Me])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),W(O.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(oe){t.bindTexture(i.TEXTURE_CUBE_MAP,se.__webglTexture),q(i.TEXTURE_CUBE_MAP,T,be);for(let xe=0;xe<6;xe++)if(o&&T.mipmaps&&T.mipmaps.length>0)for(let Me=0;Me<T.mipmaps.length;Me++)Se(O.__webglFramebuffer[xe][Me],A,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Me);else Se(O.__webglFramebuffer[xe],A,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0);b(T,be)&&v(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ie){let xe=A.texture;for(let Me=0,Ie=xe.length;Me<Ie;Me++){let ce=xe[Me],G=n.get(ce);t.bindTexture(i.TEXTURE_2D,G.__webglTexture),q(i.TEXTURE_2D,ce,be),Se(O.__webglFramebuffer,A,ce,i.COLOR_ATTACHMENT0+Me,i.TEXTURE_2D,0),b(ce,be)&&v(i.TEXTURE_2D)}t.unbindTexture()}else{let xe=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(o?xe=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(xe,se.__webglTexture),q(xe,T,be),o&&T.mipmaps&&T.mipmaps.length>0)for(let Me=0;Me<T.mipmaps.length;Me++)Se(O.__webglFramebuffer[Me],A,T,i.COLOR_ATTACHMENT0,xe,Me);else Se(O.__webglFramebuffer,A,T,i.COLOR_ATTACHMENT0,xe,0);b(T,be)&&v(xe),t.unbindTexture()}A.depthBuffer&&Y(A)}function le(A){let T=p(A)||o,O=A.isWebGLMultipleRenderTargets===!0?A.texture:[A.texture];for(let se=0,oe=O.length;se<oe;se++){let ie=O[se];if(b(ie,T)){let be=A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,xe=n.get(ie).__webglTexture;t.bindTexture(be,xe),v(be),t.unbindTexture()}}}function U(A){if(o&&A.samples>0&&H(A)===!1){let T=A.isWebGLMultipleRenderTargets?A.texture:[A.texture],O=A.width,se=A.height,oe=i.COLOR_BUFFER_BIT,ie=[],be=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=n.get(A),Me=A.isWebGLMultipleRenderTargets===!0;if(Me)for(let Ie=0;Ie<T.length;Ie++)t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let Ie=0;Ie<T.length;Ie++){ie.push(i.COLOR_ATTACHMENT0+Ie),A.depthBuffer&&ie.push(be);let ce=xe.__ignoreDepthValues!==void 0?xe.__ignoreDepthValues:!1;if(ce===!1&&(A.depthBuffer&&(oe|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&(oe|=i.STENCIL_BUFFER_BIT)),Me&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,xe.__webglColorRenderbuffer[Ie]),ce===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[be]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[be])),Me){let G=n.get(T[Ie]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,G,0)}i.blitFramebuffer(0,0,O,se,0,0,O,se,oe,i.NEAREST),l&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ie)}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Me)for(let Ie=0;Ie<T.length;Ie++){t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.RENDERBUFFER,xe.__webglColorRenderbuffer[Ie]);let ce=n.get(T[Ie]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.TEXTURE_2D,ce,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}}function k(A){return Math.min(s.maxSamples,A.samples)}function H(A){let T=n.get(A);return o&&A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function de(A){let T=a.render.frame;h.get(A)!==T&&(h.set(A,T),A.update())}function K(A,T){let O=A.colorSpace,se=A.format,oe=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||A.format===jc||O!==Ut&&O!==An&&(ot.getTransfer(O)===gt?o===!1?e.has("EXT_sRGB")===!0&&se===Tn?(A.format=jc,A.minFilter=on,A.generateMipmaps=!1):T=oa.sRGBToLinear(T):(se!==Tn||oe!==Oi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),T}this.allocateTextureUnit=L,this.resetTextureUnits=J,this.setTexture2D=V,this.setTexture2DArray=Z,this.setTexture3D=$,this.setTextureCube=Q,this.rebindTextures=fe,this.setupRenderTarget=I,this.updateRenderTargetMipmap=le,this.updateMultisampleRenderTarget=U,this.setupDepthRenderbuffer=Y,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=H}function $_(i,e,t){let n=t.isWebGL2;function s(r,a=An){let o,c=ot.getTransfer(a);if(r===Oi)return i.UNSIGNED_BYTE;if(r===Ff)return i.UNSIGNED_SHORT_4_4_4_4;if(r===Of)return i.UNSIGNED_SHORT_5_5_5_1;if(r===Ap)return i.BYTE;if(r===Rp)return i.SHORT;if(r===zl)return i.UNSIGNED_SHORT;if(r===Nf)return i.INT;if(r===Di)return i.UNSIGNED_INT;if(r===pi)return i.FLOAT;if(r===Gr)return n?i.HALF_FLOAT:(o=e.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===Cp)return i.ALPHA;if(r===Tn)return i.RGBA;if(r===Pp)return i.LUMINANCE;if(r===Lp)return i.LUMINANCE_ALPHA;if(r===os)return i.DEPTH_COMPONENT;if(r===Qs)return i.DEPTH_STENCIL;if(r===jc)return o=e.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===Ip)return i.RED;if(r===Bf)return i.RED_INTEGER;if(r===Dp)return i.RG;if(r===Hf)return i.RG_INTEGER;if(r===kf)return i.RGBA_INTEGER;if(r===hc||r===uc||r===fc||r===dc)if(c===gt)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===hc)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===uc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===fc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===dc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===hc)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===uc)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===fc)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===dc)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Jh||r===$h||r===jh||r===Qh)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===Jh)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===$h)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===jh)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Qh)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===zf)return o=e.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===eu||r===tu)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(r===eu)return c===gt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===tu)return c===gt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===nu||r===iu||r===su||r===ru||r===ou||r===au||r===cu||r===lu||r===hu||r===uu||r===fu||r===du||r===pu||r===mu)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(r===nu)return c===gt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===iu)return c===gt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===su)return c===gt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===ru)return c===gt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===ou)return c===gt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===au)return c===gt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===cu)return c===gt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===lu)return c===gt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===hu)return c===gt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===uu)return c===gt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===fu)return c===gt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===du)return c===gt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===pu)return c===gt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===mu)return c===gt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===pc||r===gu||r===xu)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(r===pc)return c===gt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===gu)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===xu)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Up||r===_u||r===yu||r===vu)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(r===pc)return o.COMPRESSED_RED_RGTC1_EXT;if(r===_u)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===yu)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===vu)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===rs?n?i.UNSIGNED_INT_24_8:(o=e.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}var fl=class extends Pt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},pn=class extends xt{constructor(){super(),this.isGroup=!0,this.type="Group"}},j_={type:"move"},Br=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let y of e.hand.values()){let p=t.getJointPose(y,n),d=this._getHandJoint(l,y);p!==null&&(d.matrix.fromArray(p.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=p.radius),d.visible=p!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),m=.02,g=.005;l.inputState.pinching&&f>m+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=m-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(j_)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new pn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},dl=class extends gi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,f=null,m=null,g=null,y=t.getContextAttributes(),p=null,d=null,b=[],v=[],_=new ye,M=null,x=new Pt;x.layers.enable(1),x.viewport=new ct;let S=new Pt;S.layers.enable(2),S.viewport=new ct;let P=[x,S],E=new fl;E.layers.enable(1),E.layers.enable(2);let w=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let ae=b[q];return ae===void 0&&(ae=new Br,b[q]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function(q){let ae=b[q];return ae===void 0&&(ae=new Br,b[q]=ae),ae.getGripSpace()},this.getHand=function(q){let ae=b[q];return ae===void 0&&(ae=new Br,b[q]=ae),ae.getHandSpace()};function B(q){let ae=v.indexOf(q.inputSource);if(ae===-1)return;let ue=b[ae];ue!==void 0&&(ue.update(q.inputSource,q.frame,l||a),ue.dispatchEvent({type:q.type,data:q.inputSource}))}function J(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",J),s.removeEventListener("inputsourceschange",L);for(let q=0;q<b.length;q++){let ae=v[q];ae!==null&&(v[q]=null,b[q].disconnect(ae))}w=null,D=null,e.setRenderTarget(p),m=null,f=null,u=null,s=null,d=null,pe.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(_.width,_.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",J),s.addEventListener("inputsourceschange",L),y.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(_),s.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let ae={antialias:s.renderState.layers===void 0?y.antialias:!0,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,ae),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),d=new xi(m.framebufferWidth,m.framebufferHeight,{format:Tn,type:Oi,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil})}else{let ae=null,ue=null,we=null;y.depth&&(we=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=y.stencil?Qs:os,ue=y.stencil?rs:Di);let Se={colorFormat:t.RGBA8,depthFormat:we,scaleFactor:r};u=new XRWebGLBinding(s,t),f=u.createProjectionLayer(Se),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),d=new xi(f.textureWidth,f.textureHeight,{format:Tn,type:Oi,depthTexture:new pa(f.textureWidth,f.textureHeight,ue,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0});let W=e.properties.get(d);W.__ignoreDepthValues=f.ignoreDepthValues}d.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),pe.setContext(s),pe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function L(q){for(let ae=0;ae<q.removed.length;ae++){let ue=q.removed[ae],we=v.indexOf(ue);we>=0&&(v[we]=null,b[we].disconnect(ue))}for(let ae=0;ae<q.added.length;ae++){let ue=q.added[ae],we=v.indexOf(ue);if(we===-1){for(let W=0;W<b.length;W++)if(W>=v.length){v.push(ue),we=W;break}else if(v[W]===null){v[W]=ue,we=W;break}if(we===-1)break}let Se=b[we];Se&&Se.connect(ue)}}let N=new R,V=new R;function Z(q,ae,ue){N.setFromMatrixPosition(ae.matrixWorld),V.setFromMatrixPosition(ue.matrixWorld);let we=N.distanceTo(V),Se=ae.projectionMatrix.elements,W=ue.projectionMatrix.elements,re=Se[14]/(Se[10]-1),Y=Se[14]/(Se[10]+1),fe=(Se[9]+1)/Se[5],I=(Se[9]-1)/Se[5],le=(Se[8]-1)/Se[0],U=(W[8]+1)/W[0],k=re*le,H=re*U,de=we/(-le+U),K=de*-le;ae.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(K),q.translateZ(de),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert();let A=re+de,T=Y+de,O=k-K,se=H+(we-K),oe=fe*Y/T*A,ie=I*Y/T*A;q.projectionMatrix.makePerspective(O,se,oe,ie,A,T),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}function $(q,ae){ae===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(ae.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;E.near=S.near=x.near=q.near,E.far=S.far=x.far=q.far,(w!==E.near||D!==E.far)&&(s.updateRenderState({depthNear:E.near,depthFar:E.far}),w=E.near,D=E.far);let ae=q.parent,ue=E.cameras;$(E,ae);for(let we=0;we<ue.length;we++)$(ue[we],ae);ue.length===2?Z(E,x,S):E.projectionMatrix.copy(x.projectionMatrix),Q(q,E,ae)};function Q(q,ae,ue){ue===null?q.matrix.copy(ae.matrixWorld):(q.matrix.copy(ue.matrixWorld),q.matrix.invert(),q.matrix.multiply(ae.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(ae.projectionMatrix),q.projectionMatrixInverse.copy(ae.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=tr*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(f===null&&m===null))return c},this.setFoveation=function(q){c=q,f!==null&&(f.fixedFoveation=q),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=q)};let ne=null;function he(q,ae){if(h=ae.getViewerPose(l||a),g=ae,h!==null){let ue=h.views;m!==null&&(e.setRenderTargetFramebuffer(d,m.framebuffer),e.setRenderTarget(d));let we=!1;ue.length!==E.cameras.length&&(E.cameras.length=0,we=!0);for(let Se=0;Se<ue.length;Se++){let W=ue[Se],re=null;if(m!==null)re=m.getViewport(W);else{let fe=u.getViewSubImage(f,W);re=fe.viewport,Se===0&&(e.setRenderTargetTextures(d,fe.colorTexture,f.ignoreDepthValues?void 0:fe.depthStencilTexture),e.setRenderTarget(d))}let Y=P[Se];Y===void 0&&(Y=new Pt,Y.layers.enable(Se),Y.viewport=new ct,P[Se]=Y),Y.matrix.fromArray(W.transform.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.projectionMatrix.fromArray(W.projectionMatrix),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert(),Y.viewport.set(re.x,re.y,re.width,re.height),Se===0&&(E.matrix.copy(Y.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),we===!0&&E.cameras.push(Y)}}for(let ue=0;ue<b.length;ue++){let we=v[ue],Se=b[ue];we!==null&&Se!==void 0&&Se.update(we,ae,l||a)}ne&&ne(q,ae),ae.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ae}),g=null}let pe=new Kf;pe.setAnimationLoop(he),this.setAnimationLoop=function(q){ne=q},this.dispose=function(){}}};function Q_(i,e){function t(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function n(p,d){d.color.getRGB(p.fogColor.value,Zf(i)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function s(p,d,b,v,_){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(p,d):d.isMeshToonMaterial?(r(p,d),u(p,d)):d.isMeshPhongMaterial?(r(p,d),h(p,d)):d.isMeshStandardMaterial?(r(p,d),f(p,d),d.isMeshPhysicalMaterial&&m(p,d,_)):d.isMeshMatcapMaterial?(r(p,d),g(p,d)):d.isMeshDepthMaterial?r(p,d):d.isMeshDistanceMaterial?(r(p,d),y(p,d)):d.isMeshNormalMaterial?r(p,d):d.isLineBasicMaterial?(a(p,d),d.isLineDashedMaterial&&o(p,d)):d.isPointsMaterial?c(p,d,b,v):d.isSpriteMaterial?l(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,t(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===Jt&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,t(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===Jt&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,t(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,t(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);let b=e.get(d).envMap;if(b&&(p.envMap.value=b,p.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap){p.lightMap.value=d.lightMap;let v=i._useLegacyLights===!0?Math.PI:1;p.lightMapIntensity.value=d.lightMapIntensity*v,t(d.lightMap,p.lightMapTransform)}d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,p.aoMapTransform))}function a(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform))}function o(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function c(p,d,b,v){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*b,p.scale.value=v*.5,d.map&&(p.map.value=d.map,t(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function l(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function h(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function u(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function f(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,p.roughnessMapTransform)),e.get(d).envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function m(p,d,b){p.ior.value=d.ior,d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Jt&&p.clearcoatNormalScale.value.negate())),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=b.texture,p.transmissionSamplerSize.value.set(b.width,b.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,d){d.matcap&&(p.matcap.value=d.matcap)}function y(p,d){let b=e.get(d).light;p.referencePosition.value.setFromMatrixPosition(b.matrixWorld),p.nearDistance.value=b.shadow.camera.near,p.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ey(i,e,t,n){let s={},r={},a=[],o=t.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(b,v){let _=v.program;n.uniformBlockBinding(b,_)}function l(b,v){let _=s[b.id];_===void 0&&(g(b),_=h(b),s[b.id]=_,b.addEventListener("dispose",p));let M=v.program;n.updateUBOMapping(b,M);let x=e.render.frame;r[b.id]!==x&&(f(b),r[b.id]=x)}function h(b){let v=u();b.__bindingPointIndex=v;let _=i.createBuffer(),M=b.__size,x=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,M,x),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,_),_}function u(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){let v=s[b.id],_=b.uniforms,M=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let x=0,S=_.length;x<S;x++){let P=Array.isArray(_[x])?_[x]:[_[x]];for(let E=0,w=P.length;E<w;E++){let D=P[E];if(m(D,x,E,M)===!0){let B=D.__offset,J=Array.isArray(D.value)?D.value:[D.value],L=0;for(let N=0;N<J.length;N++){let V=J[N],Z=y(V);typeof V=="number"||typeof V=="boolean"?(D.__data[0]=V,i.bufferSubData(i.UNIFORM_BUFFER,B+L,D.__data)):V.isMatrix3?(D.__data[0]=V.elements[0],D.__data[1]=V.elements[1],D.__data[2]=V.elements[2],D.__data[3]=0,D.__data[4]=V.elements[3],D.__data[5]=V.elements[4],D.__data[6]=V.elements[5],D.__data[7]=0,D.__data[8]=V.elements[6],D.__data[9]=V.elements[7],D.__data[10]=V.elements[8],D.__data[11]=0):(V.toArray(D.__data,L),L+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,B,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(b,v,_,M){let x=b.value,S=v+"_"+_;if(M[S]===void 0)return typeof x=="number"||typeof x=="boolean"?M[S]=x:M[S]=x.clone(),!0;{let P=M[S];if(typeof x=="number"||typeof x=="boolean"){if(P!==x)return M[S]=x,!0}else if(P.equals(x)===!1)return P.copy(x),!0}return!1}function g(b){let v=b.uniforms,_=0,M=16;for(let S=0,P=v.length;S<P;S++){let E=Array.isArray(v[S])?v[S]:[v[S]];for(let w=0,D=E.length;w<D;w++){let B=E[w],J=Array.isArray(B.value)?B.value:[B.value];for(let L=0,N=J.length;L<N;L++){let V=J[L],Z=y(V),$=_%M;$!==0&&M-$<Z.boundary&&(_+=M-$),B.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=_,_+=Z.storage}}}let x=_%M;return x>0&&(_+=M-x),b.__size=_,b.__cache={},this}function y(b){let v={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(v.boundary=4,v.storage=4):b.isVector2?(v.boundary=8,v.storage=8):b.isVector3||b.isColor?(v.boundary=16,v.storage=12):b.isVector4?(v.boundary=16,v.storage=16):b.isMatrix3?(v.boundary=48,v.storage=48):b.isMatrix4?(v.boundary=64,v.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),v}function p(b){let v=b.target;v.removeEventListener("dispose",p);let _=a.indexOf(v.__bindingPointIndex);a.splice(_,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function d(){for(let b in s)i.deleteBuffer(s[b]);a=[],s={},r={}}return{bind:c,update:l,dispose:d}}var qr=class{constructor(e={}){let{canvas:t=lm(),context:n=null,depth:s=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=e;this.isWebGLRenderer=!0;let f;n!==null?f=n.getContextAttributes().alpha:f=a;let m=new Uint32Array(4),g=new Int32Array(4),y=null,p=null,d=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ke,this._useLegacyLights=!1,this.toneMapping=Fi,this.toneMappingExposure=1;let v=this,_=!1,M=0,x=0,S=null,P=-1,E=null,w=new ct,D=new ct,B=null,J=new Ue(0),L=0,N=t.width,V=t.height,Z=1,$=null,Q=null,ne=new ct(0,0,N,V),he=new ct(0,0,N,V),pe=!1,q=new Xr,ae=!1,ue=!1,we=null,Se=new Be,W=new ye,re=new R,Y={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function fe(){return S===null?Z:1}let I=n;function le(C,X){for(let ee=0;ee<C.length;ee++){let te=C[ee],j=t.getContext(te,X);if(j!==null)return j}return null}try{let C={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r160"),t.addEventListener("webglcontextlost",_e,!1),t.addEventListener("webglcontextrestored",F,!1),t.addEventListener("webglcontextcreationerror",Ae,!1),I===null){let X=["webgl2","webgl","experimental-webgl"];if(v.isWebGL1Renderer===!0&&X.shift(),I=le(X,C),I===null)throw le(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&I instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),I.getShaderPrecisionFormat===void 0&&(I.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let U,k,H,de,K,A,T,O,se,oe,ie,be,xe,Me,Ie,ce,G,ge,Re,Te,ve,me,De,He;function Ge(){U=new yx(I),k=new dx(I,U,e),U.init(k),me=new $_(I,U,k),H=new K_(I,U,k),de=new bx(I),K=new O_,A=new J_(I,U,H,K,k,me,de),T=new mx(v),O=new _x(v),se=new Pm(I,k),De=new ux(I,U,se,k),oe=new vx(I,se,de,De),ie=new Tx(I,oe,se,de),Re=new wx(I,k,A),ce=new px(K),be=new F_(v,T,O,U,k,De,ce),xe=new Q_(v,K),Me=new H_,Ie=new X_(U,k),ge=new hx(v,T,O,H,ie,f,c),G=new Z_(v,ie,k),He=new ey(I,de,k,H),Te=new fx(I,U,de,k),ve=new Mx(I,U,de,k),de.programs=be.programs,v.capabilities=k,v.extensions=U,v.properties=K,v.renderLists=Me,v.shadowMap=G,v.state=H,v.info=de}Ge();let Ne=new dl(v,I);this.xr=Ne,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let C=U.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=U.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(C){C!==void 0&&(Z=C,this.setSize(N,V,!1))},this.getSize=function(C){return C.set(N,V)},this.setSize=function(C,X,ee=!0){if(Ne.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=C,V=X,t.width=Math.floor(C*Z),t.height=Math.floor(X*Z),ee===!0&&(t.style.width=C+"px",t.style.height=X+"px"),this.setViewport(0,0,C,X)},this.getDrawingBufferSize=function(C){return C.set(N*Z,V*Z).floor()},this.setDrawingBufferSize=function(C,X,ee){N=C,V=X,Z=ee,t.width=Math.floor(C*ee),t.height=Math.floor(X*ee),this.setViewport(0,0,C,X)},this.getCurrentViewport=function(C){return C.copy(w)},this.getViewport=function(C){return C.copy(ne)},this.setViewport=function(C,X,ee,te){C.isVector4?ne.set(C.x,C.y,C.z,C.w):ne.set(C,X,ee,te),H.viewport(w.copy(ne).multiplyScalar(Z).floor())},this.getScissor=function(C){return C.copy(he)},this.setScissor=function(C,X,ee,te){C.isVector4?he.set(C.x,C.y,C.z,C.w):he.set(C,X,ee,te),H.scissor(D.copy(he).multiplyScalar(Z).floor())},this.getScissorTest=function(){return pe},this.setScissorTest=function(C){H.setScissorTest(pe=C)},this.setOpaqueSort=function(C){$=C},this.setTransparentSort=function(C){Q=C},this.getClearColor=function(C){return C.copy(ge.getClearColor())},this.setClearColor=function(){ge.setClearColor.apply(ge,arguments)},this.getClearAlpha=function(){return ge.getClearAlpha()},this.setClearAlpha=function(){ge.setClearAlpha.apply(ge,arguments)},this.clear=function(C=!0,X=!0,ee=!0){let te=0;if(C){let j=!1;if(S!==null){let Le=S.texture.format;j=Le===kf||Le===Hf||Le===Bf}if(j){let Le=S.texture.type,Fe=Le===Oi||Le===Di||Le===zl||Le===rs||Le===Ff||Le===Of,ze=ge.getClearColor(),We=ge.getClearAlpha(),Je=ze.r,Ye=ze.g,Ze=ze.b;Fe?(m[0]=Je,m[1]=Ye,m[2]=Ze,m[3]=We,I.clearBufferuiv(I.COLOR,0,m)):(g[0]=Je,g[1]=Ye,g[2]=Ze,g[3]=We,I.clearBufferiv(I.COLOR,0,g))}else te|=I.COLOR_BUFFER_BIT}X&&(te|=I.DEPTH_BUFFER_BIT),ee&&(te|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(te)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",_e,!1),t.removeEventListener("webglcontextrestored",F,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),Me.dispose(),Ie.dispose(),K.dispose(),T.dispose(),O.dispose(),ie.dispose(),De.dispose(),He.dispose(),be.dispose(),Ne.dispose(),Ne.removeEventListener("sessionstart",tn),Ne.removeEventListener("sessionend",mt),we&&(we.dispose(),we=null),nn.stop()};function _e(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),_=!0}function F(){console.log("THREE.WebGLRenderer: Context Restored."),_=!1;let C=de.autoReset,X=G.enabled,ee=G.autoUpdate,te=G.needsUpdate,j=G.type;Ge(),de.autoReset=C,G.enabled=X,G.autoUpdate=ee,G.needsUpdate=te,G.type=j}function Ae(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Ce(C){let X=C.target;X.removeEventListener("dispose",Ce),Ve(X)}function Ve(C){ke(C),K.remove(C)}function ke(C){let X=K.get(C).programs;X!==void 0&&(X.forEach(function(ee){be.releaseProgram(ee)}),C.isShaderMaterial&&be.releaseShaderCache(C))}this.renderBufferDirect=function(C,X,ee,te,j,Le){X===null&&(X=Y);let Fe=j.isMesh&&j.matrixWorld.determinant()<0,ze=Wd(C,X,ee,te,j);H.setMaterial(te,Fe);let We=ee.index,Je=1;if(te.wireframe===!0){if(We=oe.getWireframeAttribute(ee),We===void 0)return;Je=2}let Ye=ee.drawRange,Ze=ee.attributes.position,At=Ye.start*Je,_n=(Ye.start+Ye.count)*Je;Le!==null&&(At=Math.max(At,Le.start*Je),_n=Math.min(_n,(Le.start+Le.count)*Je)),We!==null?(At=Math.max(At,0),_n=Math.min(_n,We.count)):Ze!=null&&(At=Math.max(At,0),_n=Math.min(_n,Ze.count));let zt=_n-At;if(zt<0||zt===1/0)return;De.setup(j,te,ze,ee,We);let ri,_t=Te;if(We!==null&&(ri=se.get(We),_t=ve,_t.setIndex(ri)),j.isMesh)te.wireframe===!0?(H.setLineWidth(te.wireframeLinewidth*fe()),_t.setMode(I.LINES)):_t.setMode(I.TRIANGLES);else if(j.isLine){let je=te.linewidth;je===void 0&&(je=1),H.setLineWidth(je*fe()),j.isLineSegments?_t.setMode(I.LINES):j.isLineLoop?_t.setMode(I.LINE_LOOP):_t.setMode(I.LINE_STRIP)}else j.isPoints?_t.setMode(I.POINTS):j.isSprite&&_t.setMode(I.TRIANGLES);if(j.isBatchedMesh)_t.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else if(j.isInstancedMesh)_t.renderInstances(At,zt,j.count);else if(ee.isInstancedBufferGeometry){let je=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,oc=Math.min(ee.instanceCount,je);_t.renderInstances(At,zt,oc)}else _t.render(At,zt)};function dt(C,X,ee){C.transparent===!0&&C.side===Wt&&C.forceSinglePass===!1?(C.side=Jt,C.needsUpdate=!0,xo(C,X,ee),C.side=Zn,C.needsUpdate=!0,xo(C,X,ee),C.side=Wt):xo(C,X,ee)}this.compile=function(C,X,ee=null){ee===null&&(ee=C),p=Ie.get(ee),p.init(),b.push(p),ee.traverseVisible(function(j){j.isLight&&j.layers.test(X.layers)&&(p.pushLight(j),j.castShadow&&p.pushShadow(j))}),C!==ee&&C.traverseVisible(function(j){j.isLight&&j.layers.test(X.layers)&&(p.pushLight(j),j.castShadow&&p.pushShadow(j))}),p.setupLights(v._useLegacyLights);let te=new Set;return C.traverse(function(j){let Le=j.material;if(Le)if(Array.isArray(Le))for(let Fe=0;Fe<Le.length;Fe++){let ze=Le[Fe];dt(ze,ee,j),te.add(ze)}else dt(Le,ee,j),te.add(Le)}),b.pop(),p=null,te},this.compileAsync=function(C,X,ee=null){let te=this.compile(C,X,ee);return new Promise(j=>{function Le(){if(te.forEach(function(Fe){K.get(Fe).currentProgram.isReady()&&te.delete(Fe)}),te.size===0){j(C);return}setTimeout(Le,10)}U.get("KHR_parallel_shader_compile")!==null?Le():setTimeout(Le,10)})};let pt=null;function kt(C){pt&&pt(C)}function tn(){nn.stop()}function mt(){nn.start()}let nn=new Kf;nn.setAnimationLoop(kt),typeof self<"u"&&nn.setContext(self),this.setAnimationLoop=function(C){pt=C,Ne.setAnimationLoop(C),C===null?nn.stop():nn.start()},Ne.addEventListener("sessionstart",tn),Ne.addEventListener("sessionend",mt),this.render=function(C,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(_===!0)return;C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),Ne.enabled===!0&&Ne.isPresenting===!0&&(Ne.cameraAutoUpdate===!0&&Ne.updateCamera(X),X=Ne.getCamera()),C.isScene===!0&&C.onBeforeRender(v,C,X,S),p=Ie.get(C,b.length),p.init(),b.push(p),Se.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),q.setFromProjectionMatrix(Se),ue=this.localClippingEnabled,ae=ce.init(this.clippingPlanes,ue),y=Me.get(C,d.length),y.init(),d.push(y),Xn(C,X,0,v.sortObjects),y.finish(),v.sortObjects===!0&&y.sort($,Q),this.info.render.frame++,ae===!0&&ce.beginShadows();let ee=p.state.shadowsArray;if(G.render(ee,C,X),ae===!0&&ce.endShadows(),this.info.autoReset===!0&&this.info.reset(),ge.render(y,C),p.setupLights(v._useLegacyLights),X.isArrayCamera){let te=X.cameras;for(let j=0,Le=te.length;j<Le;j++){let Fe=te[j];Bh(y,C,Fe,Fe.viewport)}}else Bh(y,C,X);S!==null&&(A.updateMultisampleRenderTarget(S),A.updateRenderTargetMipmap(S)),C.isScene===!0&&C.onAfterRender(v,C,X),De.resetDefaultState(),P=-1,E=null,b.pop(),b.length>0?p=b[b.length-1]:p=null,d.pop(),d.length>0?y=d[d.length-1]:y=null};function Xn(C,X,ee,te){if(C.visible===!1)return;if(C.layers.test(X.layers)){if(C.isGroup)ee=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(X);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||q.intersectsSprite(C)){te&&re.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Se);let Fe=ie.update(C),ze=C.material;ze.visible&&y.push(C,Fe,ze,ee,re.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||q.intersectsObject(C))){let Fe=ie.update(C),ze=C.material;if(te&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),re.copy(C.boundingSphere.center)):(Fe.boundingSphere===null&&Fe.computeBoundingSphere(),re.copy(Fe.boundingSphere.center)),re.applyMatrix4(C.matrixWorld).applyMatrix4(Se)),Array.isArray(ze)){let We=Fe.groups;for(let Je=0,Ye=We.length;Je<Ye;Je++){let Ze=We[Je],At=ze[Ze.materialIndex];At&&At.visible&&y.push(C,Fe,At,ee,re.z,Ze)}}else ze.visible&&y.push(C,Fe,ze,ee,re.z,null)}}let Le=C.children;for(let Fe=0,ze=Le.length;Fe<ze;Fe++)Xn(Le[Fe],X,ee,te)}function Bh(C,X,ee,te){let j=C.opaque,Le=C.transmissive,Fe=C.transparent;p.setupLightsView(ee),ae===!0&&ce.setGlobalState(v.clippingPlanes,ee),Le.length>0&&Gd(j,Le,X,ee),te&&H.viewport(w.copy(te)),j.length>0&&go(j,X,ee),Le.length>0&&go(Le,X,ee),Fe.length>0&&go(Fe,X,ee),H.buffers.depth.setTest(!0),H.buffers.depth.setMask(!0),H.buffers.color.setMask(!0),H.setPolygonOffset(!1)}function Gd(C,X,ee,te){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;let Le=k.isWebGL2;we===null&&(we=new xi(1,1,{generateMipmaps:!0,type:U.has("EXT_color_buffer_half_float")?Gr:Oi,minFilter:Bi,samples:Le?4:0})),v.getDrawingBufferSize(W),Le?we.setSize(W.x,W.y):we.setSize(ra(W.x),ra(W.y));let Fe=v.getRenderTarget();v.setRenderTarget(we),v.getClearColor(J),L=v.getClearAlpha(),L<1&&v.setClearColor(16777215,.5),v.clear();let ze=v.toneMapping;v.toneMapping=Fi,go(C,ee,te),A.updateMultisampleRenderTarget(we),A.updateRenderTargetMipmap(we);let We=!1;for(let Je=0,Ye=X.length;Je<Ye;Je++){let Ze=X[Je],At=Ze.object,_n=Ze.geometry,zt=Ze.material,ri=Ze.group;if(zt.side===Wt&&At.layers.test(te.layers)){let _t=zt.side;zt.side=Jt,zt.needsUpdate=!0,Hh(At,ee,te,_n,zt,ri),zt.side=_t,zt.needsUpdate=!0,We=!0}}We===!0&&(A.updateMultisampleRenderTarget(we),A.updateRenderTargetMipmap(we)),v.setRenderTarget(Fe),v.setClearColor(J,L),v.toneMapping=ze}function go(C,X,ee){let te=X.isScene===!0?X.overrideMaterial:null;for(let j=0,Le=C.length;j<Le;j++){let Fe=C[j],ze=Fe.object,We=Fe.geometry,Je=te===null?Fe.material:te,Ye=Fe.group;ze.layers.test(ee.layers)&&Hh(ze,X,ee,We,Je,Ye)}}function Hh(C,X,ee,te,j,Le){C.onBeforeRender(v,X,ee,te,j,Le),C.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),j.onBeforeRender(v,X,ee,te,C,Le),j.transparent===!0&&j.side===Wt&&j.forceSinglePass===!1?(j.side=Jt,j.needsUpdate=!0,v.renderBufferDirect(ee,X,te,j,C,Le),j.side=Zn,j.needsUpdate=!0,v.renderBufferDirect(ee,X,te,j,C,Le),j.side=Wt):v.renderBufferDirect(ee,X,te,j,C,Le),C.onAfterRender(v,X,ee,te,j,Le)}function xo(C,X,ee){X.isScene!==!0&&(X=Y);let te=K.get(C),j=p.state.lights,Le=p.state.shadowsArray,Fe=j.state.version,ze=be.getParameters(C,j.state,Le,X,ee),We=be.getProgramCacheKey(ze),Je=te.programs;te.environment=C.isMeshStandardMaterial?X.environment:null,te.fog=X.fog,te.envMap=(C.isMeshStandardMaterial?O:T).get(C.envMap||te.environment),Je===void 0&&(C.addEventListener("dispose",Ce),Je=new Map,te.programs=Je);let Ye=Je.get(We);if(Ye!==void 0){if(te.currentProgram===Ye&&te.lightsStateVersion===Fe)return zh(C,ze),Ye}else ze.uniforms=be.getUniforms(C),C.onBuild(ee,ze,v),C.onBeforeCompile(ze,v),Ye=be.acquireProgram(ze,We),Je.set(We,Ye),te.uniforms=ze.uniforms;let Ze=te.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ze.clippingPlanes=ce.uniform),zh(C,ze),te.needsLights=qd(C),te.lightsStateVersion=Fe,te.needsLights&&(Ze.ambientLightColor.value=j.state.ambient,Ze.lightProbe.value=j.state.probe,Ze.directionalLights.value=j.state.directional,Ze.directionalLightShadows.value=j.state.directionalShadow,Ze.spotLights.value=j.state.spot,Ze.spotLightShadows.value=j.state.spotShadow,Ze.rectAreaLights.value=j.state.rectArea,Ze.ltc_1.value=j.state.rectAreaLTC1,Ze.ltc_2.value=j.state.rectAreaLTC2,Ze.pointLights.value=j.state.point,Ze.pointLightShadows.value=j.state.pointShadow,Ze.hemisphereLights.value=j.state.hemi,Ze.directionalShadowMap.value=j.state.directionalShadowMap,Ze.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Ze.spotShadowMap.value=j.state.spotShadowMap,Ze.spotLightMatrix.value=j.state.spotLightMatrix,Ze.spotLightMap.value=j.state.spotLightMap,Ze.pointShadowMap.value=j.state.pointShadowMap,Ze.pointShadowMatrix.value=j.state.pointShadowMatrix),te.currentProgram=Ye,te.uniformsList=null,Ye}function kh(C){if(C.uniformsList===null){let X=C.currentProgram.getUniforms();C.uniformsList=Js.seqWithValue(X.seq,C.uniforms)}return C.uniformsList}function zh(C,X){let ee=K.get(C);ee.outputColorSpace=X.outputColorSpace,ee.batching=X.batching,ee.instancing=X.instancing,ee.instancingColor=X.instancingColor,ee.skinning=X.skinning,ee.morphTargets=X.morphTargets,ee.morphNormals=X.morphNormals,ee.morphColors=X.morphColors,ee.morphTargetsCount=X.morphTargetsCount,ee.numClippingPlanes=X.numClippingPlanes,ee.numIntersection=X.numClipIntersection,ee.vertexAlphas=X.vertexAlphas,ee.vertexTangents=X.vertexTangents,ee.toneMapping=X.toneMapping}function Wd(C,X,ee,te,j){X.isScene!==!0&&(X=Y),A.resetTextureUnits();let Le=X.fog,Fe=te.isMeshStandardMaterial?X.environment:null,ze=S===null?v.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:Ut,We=(te.isMeshStandardMaterial?O:T).get(te.envMap||Fe),Je=te.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,Ye=!!ee.attributes.tangent&&(!!te.normalMap||te.anisotropy>0),Ze=!!ee.morphAttributes.position,At=!!ee.morphAttributes.normal,_n=!!ee.morphAttributes.color,zt=Fi;te.toneMapped&&(S===null||S.isXRRenderTarget===!0)&&(zt=v.toneMapping);let ri=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,_t=ri!==void 0?ri.length:0,je=K.get(te),oc=p.state.lights;if(ae===!0&&(ue===!0||C!==E)){let En=C===E&&te.id===P;ce.setState(te,C,En)}let St=!1;te.version===je.__version?(je.needsLights&&je.lightsStateVersion!==oc.state.version||je.outputColorSpace!==ze||j.isBatchedMesh&&je.batching===!1||!j.isBatchedMesh&&je.batching===!0||j.isInstancedMesh&&je.instancing===!1||!j.isInstancedMesh&&je.instancing===!0||j.isSkinnedMesh&&je.skinning===!1||!j.isSkinnedMesh&&je.skinning===!0||j.isInstancedMesh&&je.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&je.instancingColor===!1&&j.instanceColor!==null||je.envMap!==We||te.fog===!0&&je.fog!==Le||je.numClippingPlanes!==void 0&&(je.numClippingPlanes!==ce.numPlanes||je.numIntersection!==ce.numIntersection)||je.vertexAlphas!==Je||je.vertexTangents!==Ye||je.morphTargets!==Ze||je.morphNormals!==At||je.morphColors!==_n||je.toneMapping!==zt||k.isWebGL2===!0&&je.morphTargetsCount!==_t)&&(St=!0):(St=!0,je.__version=te.version);let Ki=je.currentProgram;St===!0&&(Ki=xo(te,X,j));let Vh=!1,Sr=!1,ac=!1,Yt=Ki.getUniforms(),Ji=je.uniforms;if(H.useProgram(Ki.program)&&(Vh=!0,Sr=!0,ac=!0),te.id!==P&&(P=te.id,Sr=!0),Vh||E!==C){Yt.setValue(I,"projectionMatrix",C.projectionMatrix),Yt.setValue(I,"viewMatrix",C.matrixWorldInverse);let En=Yt.map.cameraPosition;En!==void 0&&En.setValue(I,re.setFromMatrixPosition(C.matrixWorld)),k.logarithmicDepthBuffer&&Yt.setValue(I,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(te.isMeshPhongMaterial||te.isMeshToonMaterial||te.isMeshLambertMaterial||te.isMeshBasicMaterial||te.isMeshStandardMaterial||te.isShaderMaterial)&&Yt.setValue(I,"isOrthographic",C.isOrthographicCamera===!0),E!==C&&(E=C,Sr=!0,ac=!0)}if(j.isSkinnedMesh){Yt.setOptional(I,j,"bindMatrix"),Yt.setOptional(I,j,"bindMatrixInverse");let En=j.skeleton;En&&(k.floatVertexTextures?(En.boneTexture===null&&En.computeBoneTexture(),Yt.setValue(I,"boneTexture",En.boneTexture,A)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}j.isBatchedMesh&&(Yt.setOptional(I,j,"batchingTexture"),Yt.setValue(I,"batchingTexture",j._matricesTexture,A));let cc=ee.morphAttributes;if((cc.position!==void 0||cc.normal!==void 0||cc.color!==void 0&&k.isWebGL2===!0)&&Re.update(j,ee,Ki),(Sr||je.receiveShadow!==j.receiveShadow)&&(je.receiveShadow=j.receiveShadow,Yt.setValue(I,"receiveShadow",j.receiveShadow)),te.isMeshGouraudMaterial&&te.envMap!==null&&(Ji.envMap.value=We,Ji.flipEnvMap.value=We.isCubeTexture&&We.isRenderTargetTexture===!1?-1:1),Sr&&(Yt.setValue(I,"toneMappingExposure",v.toneMappingExposure),je.needsLights&&Xd(Ji,ac),Le&&te.fog===!0&&xe.refreshFogUniforms(Ji,Le),xe.refreshMaterialUniforms(Ji,te,Z,V,we),Js.upload(I,kh(je),Ji,A)),te.isShaderMaterial&&te.uniformsNeedUpdate===!0&&(Js.upload(I,kh(je),Ji,A),te.uniformsNeedUpdate=!1),te.isSpriteMaterial&&Yt.setValue(I,"center",j.center),Yt.setValue(I,"modelViewMatrix",j.modelViewMatrix),Yt.setValue(I,"normalMatrix",j.normalMatrix),Yt.setValue(I,"modelMatrix",j.matrixWorld),te.isShaderMaterial||te.isRawShaderMaterial){let En=te.uniformsGroups;for(let lc=0,Yd=En.length;lc<Yd;lc++)if(k.isWebGL2){let Gh=En[lc];He.update(Gh,Ki),He.bind(Gh,Ki)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Ki}function Xd(C,X){C.ambientLightColor.needsUpdate=X,C.lightProbe.needsUpdate=X,C.directionalLights.needsUpdate=X,C.directionalLightShadows.needsUpdate=X,C.pointLights.needsUpdate=X,C.pointLightShadows.needsUpdate=X,C.spotLights.needsUpdate=X,C.spotLightShadows.needsUpdate=X,C.rectAreaLights.needsUpdate=X,C.hemisphereLights.needsUpdate=X}function qd(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return x},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(C,X,ee){K.get(C.texture).__webglTexture=X,K.get(C.depthTexture).__webglTexture=ee;let te=K.get(C);te.__hasExternalTextures=!0,te.__hasExternalTextures&&(te.__autoAllocateDepthBuffer=ee===void 0,te.__autoAllocateDepthBuffer||U.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),te.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(C,X){let ee=K.get(C);ee.__webglFramebuffer=X,ee.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(C,X=0,ee=0){S=C,M=X,x=ee;let te=!0,j=null,Le=!1,Fe=!1;if(C){let We=K.get(C);We.__useDefaultFramebuffer!==void 0?(H.bindFramebuffer(I.FRAMEBUFFER,null),te=!1):We.__webglFramebuffer===void 0?A.setupRenderTarget(C):We.__hasExternalTextures&&A.rebindTextures(C,K.get(C.texture).__webglTexture,K.get(C.depthTexture).__webglTexture);let Je=C.texture;(Je.isData3DTexture||Je.isDataArrayTexture||Je.isCompressedArrayTexture)&&(Fe=!0);let Ye=K.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Ye[X])?j=Ye[X][ee]:j=Ye[X],Le=!0):k.isWebGL2&&C.samples>0&&A.useMultisampledRTT(C)===!1?j=K.get(C).__webglMultisampledFramebuffer:Array.isArray(Ye)?j=Ye[ee]:j=Ye,w.copy(C.viewport),D.copy(C.scissor),B=C.scissorTest}else w.copy(ne).multiplyScalar(Z).floor(),D.copy(he).multiplyScalar(Z).floor(),B=pe;if(H.bindFramebuffer(I.FRAMEBUFFER,j)&&k.drawBuffers&&te&&H.drawBuffers(C,j),H.viewport(w),H.scissor(D),H.setScissorTest(B),Le){let We=K.get(C.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+X,We.__webglTexture,ee)}else if(Fe){let We=K.get(C.texture),Je=X||0;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,We.__webglTexture,ee||0,Je)}P=-1},this.readRenderTargetPixels=function(C,X,ee,te,j,Le,Fe){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ze=K.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Fe!==void 0&&(ze=ze[Fe]),ze){H.bindFramebuffer(I.FRAMEBUFFER,ze);try{let We=C.texture,Je=We.format,Ye=We.type;if(Je!==Tn&&me.convert(Je)!==I.getParameter(I.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Ze=Ye===Gr&&(U.has("EXT_color_buffer_half_float")||k.isWebGL2&&U.has("EXT_color_buffer_float"));if(Ye!==Oi&&me.convert(Ye)!==I.getParameter(I.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Ye===pi&&(k.isWebGL2||U.has("OES_texture_float")||U.has("WEBGL_color_buffer_float")))&&!Ze){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=C.width-te&&ee>=0&&ee<=C.height-j&&I.readPixels(X,ee,te,j,me.convert(Je),me.convert(Ye),Le)}finally{let We=S!==null?K.get(S).__webglFramebuffer:null;H.bindFramebuffer(I.FRAMEBUFFER,We)}}},this.copyFramebufferToTexture=function(C,X,ee=0){let te=Math.pow(2,-ee),j=Math.floor(X.image.width*te),Le=Math.floor(X.image.height*te);A.setTexture2D(X,0),I.copyTexSubImage2D(I.TEXTURE_2D,ee,0,0,C.x,C.y,j,Le),H.unbindTexture()},this.copyTextureToTexture=function(C,X,ee,te=0){let j=X.image.width,Le=X.image.height,Fe=me.convert(ee.format),ze=me.convert(ee.type);A.setTexture2D(ee,0),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,ee.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ee.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,ee.unpackAlignment),X.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,te,C.x,C.y,j,Le,Fe,ze,X.image.data):X.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,te,C.x,C.y,X.mipmaps[0].width,X.mipmaps[0].height,Fe,X.mipmaps[0].data):I.texSubImage2D(I.TEXTURE_2D,te,C.x,C.y,Fe,ze,X.image),te===0&&ee.generateMipmaps&&I.generateMipmap(I.TEXTURE_2D),H.unbindTexture()},this.copyTextureToTexture3D=function(C,X,ee,te,j=0){if(v.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Le=C.max.x-C.min.x+1,Fe=C.max.y-C.min.y+1,ze=C.max.z-C.min.z+1,We=me.convert(te.format),Je=me.convert(te.type),Ye;if(te.isData3DTexture)A.setTexture3D(te,0),Ye=I.TEXTURE_3D;else if(te.isDataArrayTexture||te.isCompressedArrayTexture)A.setTexture2DArray(te,0),Ye=I.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,te.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,te.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,te.unpackAlignment);let Ze=I.getParameter(I.UNPACK_ROW_LENGTH),At=I.getParameter(I.UNPACK_IMAGE_HEIGHT),_n=I.getParameter(I.UNPACK_SKIP_PIXELS),zt=I.getParameter(I.UNPACK_SKIP_ROWS),ri=I.getParameter(I.UNPACK_SKIP_IMAGES),_t=ee.isCompressedTexture?ee.mipmaps[j]:ee.image;I.pixelStorei(I.UNPACK_ROW_LENGTH,_t.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,_t.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,C.min.x),I.pixelStorei(I.UNPACK_SKIP_ROWS,C.min.y),I.pixelStorei(I.UNPACK_SKIP_IMAGES,C.min.z),ee.isDataTexture||ee.isData3DTexture?I.texSubImage3D(Ye,j,X.x,X.y,X.z,Le,Fe,ze,We,Je,_t.data):ee.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),I.compressedTexSubImage3D(Ye,j,X.x,X.y,X.z,Le,Fe,ze,We,_t.data)):I.texSubImage3D(Ye,j,X.x,X.y,X.z,Le,Fe,ze,We,Je,_t),I.pixelStorei(I.UNPACK_ROW_LENGTH,Ze),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,At),I.pixelStorei(I.UNPACK_SKIP_PIXELS,_n),I.pixelStorei(I.UNPACK_SKIP_ROWS,zt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,ri),j===0&&te.generateMipmaps&&I.generateMipmap(Ye),H.unbindTexture()},this.initTexture=function(C){C.isCubeTexture?A.setTextureCube(C,0):C.isData3DTexture?A.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?A.setTexture2DArray(C,0):A.setTexture2D(C,0),H.unbindTexture()},this.resetState=function(){M=0,x=0,S=null,H.reset(),De.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===Wl?"display-p3":"srgb",t.unpackColorSpace=ot.workingColorSpace===za?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Ke?as:Gf}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===as?Ke:Ut}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},pl=class extends qr{};pl.prototype.isWebGL1Renderer=!0;var ma=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ue(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Yr=class extends xt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},ar=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=$c,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=Rn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Rn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Rn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},sn=new R,hs=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix4(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyNormalMatrix(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.transformDirection(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}setX(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Yn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Yn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Yn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Yn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array),s=ht(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array),s=ht(s,this.array),r=ht(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new ut(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Zr=class extends ln{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ue(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Bs,Rr=new R,Hs=new R,ks=new R,zs=new ye,Cr=new ye,td=new Be,ko=new R,Pr=new R,zo=new R,cf=new ye,Bc=new ye,lf=new ye,ga=class extends xt{constructor(e=new Zr){if(super(),this.isSprite=!0,this.type="Sprite",Bs===void 0){Bs=new bt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ar(t,5);Bs.setIndex([0,1,2,0,2,3]),Bs.setAttribute("position",new hs(n,3,0,!1)),Bs.setAttribute("uv",new hs(n,2,3,!1))}this.geometry=Bs,this.material=e,this.center=new ye(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Hs.setFromMatrixScale(this.matrixWorld),td.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ks.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Hs.multiplyScalar(-ks.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Vo(ko.set(-.5,-.5,0),ks,a,Hs,s,r),Vo(Pr.set(.5,-.5,0),ks,a,Hs,s,r),Vo(zo.set(.5,.5,0),ks,a,Hs,s,r),cf.set(0,0),Bc.set(1,0),lf.set(1,1);let o=e.ray.intersectTriangle(ko,Pr,zo,!1,Rr);if(o===null&&(Vo(Pr.set(-.5,.5,0),ks,a,Hs,s,r),Bc.set(0,1),o=e.ray.intersectTriangle(ko,zo,Pr,!1,Rr),o===null))return;let c=e.ray.origin.distanceTo(Rr);c<e.near||c>e.far||t.push({distance:c,point:Rr.clone(),uv:ss.getInterpolation(Rr,ko,Pr,zo,cf,Bc,lf,new ye),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Vo(i,e,t,n,s,r){zs.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Cr.x=r*zs.x-s*zs.y,Cr.y=s*zs.x+r*zs.y):Cr.copy(zs),i.copy(e),i.x+=Cr.x,i.y+=Cr.y,i.applyMatrix4(td)}var hf=new R,uf=new ct,ff=new ct,ty=new R,df=new Be,Go=new R,Hc=new Mn,pf=new Be,kc=new nr,xa=class extends nt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Kh,this.bindMatrix=new Be,this.bindMatrixInverse=new Be,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Cn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Go),this.boundingBox.expandByPoint(Go)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Mn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Go),this.boundingSphere.expandByPoint(Go)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Hc.copy(this.boundingSphere),Hc.applyMatrix4(s),e.ray.intersectsSphere(Hc)!==!1&&(pf.copy(s).invert(),kc.copy(e.ray).applyMatrix4(pf),!(this.boundingBox!==null&&kc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,kc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ct,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Kh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Tp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;uf.fromBufferAttribute(s.attributes.skinIndex,e),ff.fromBufferAttribute(s.attributes.skinWeight,e),hf.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let a=ff.getComponent(r);if(a!==0){let o=uf.getComponent(r);df.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(ty.copy(hf).applyMatrix4(df),a)}}return t.applyMatrix4(this.bindMatrixInverse)}boneTransform(e,t){return console.warn("THREE.SkinnedMesh: .boneTransform() was renamed to .applyBoneTransform() in r151."),this.applyBoneTransform(e,t)}},Kr=class extends xt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Jr=class extends vt{constructor(e=null,t=1,n=1,s,r,a,o,c,l=Dt,h=Dt,u,f){super(null,a,o,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},mf=new Be,ny=new Be,_a=class i{constructor(e=[],t=[]){this.uuid=Rn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Be)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Be;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:ny;mf.multiplyMatrices(o,t[r]),mf.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Jr(t,e,e,Tn,pi);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new Kr),this.bones.push(a),this.boneInverses.push(new Be().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},Kn=class extends ut{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Vs=new Be,gf=new Be,Wo=[],xf=new Cn,iy=new Be,Lr=new nt,Ir=new Mn,ya=class extends nt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Kn(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,iy)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Cn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Vs),xf.copy(e.boundingBox).applyMatrix4(Vs),this.boundingBox.union(xf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Mn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Vs),Ir.copy(e.boundingSphere).applyMatrix4(Vs),this.boundingSphere.union(Ir)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Lr.geometry=this.geometry,Lr.material=this.material,Lr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ir.copy(this.boundingSphere),Ir.applyMatrix4(n),e.ray.intersectsSphere(Ir)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Vs),gf.multiplyMatrices(n,Vs),Lr.matrixWorld=gf,Lr.raycast(e,Wo);for(let a=0,o=Wo.length;a<o;a++){let c=Wo[a];c.instanceId=r,c.object=this,t.push(c)}Wo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Kn(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var $r=class extends ln{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ue(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},_f=new R,yf=new R,vf=new Be,zc=new nr,Xo=new Mn,cr=class extends xt{constructor(e=new bt,t=new $r){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)_f.fromBufferAttribute(t,s-1),yf.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=_f.distanceTo(yf);e.setAttribute("lineDistance",new lt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Xo.copy(n.boundingSphere),Xo.applyMatrix4(s),Xo.radius+=r,e.ray.intersectsSphere(Xo)===!1)return;vf.copy(s).invert(),zc.copy(e.ray).applyMatrix4(vf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=new R,h=new R,u=new R,f=new R,m=this.isLineSegments?2:1,g=n.index,p=n.attributes.position;if(g!==null){let d=Math.max(0,a.start),b=Math.min(g.count,a.start+a.count);for(let v=d,_=b-1;v<_;v+=m){let M=g.getX(v),x=g.getX(v+1);if(l.fromBufferAttribute(p,M),h.fromBufferAttribute(p,x),zc.distanceSqToSegment(l,h,f,u)>c)continue;f.applyMatrix4(this.matrixWorld);let P=e.ray.origin.distanceTo(f);P<e.near||P>e.far||t.push({distance:P,point:u.clone().applyMatrix4(this.matrixWorld),index:v,face:null,faceIndex:null,object:this})}}else{let d=Math.max(0,a.start),b=Math.min(p.count,a.start+a.count);for(let v=d,_=b-1;v<_;v+=m){if(l.fromBufferAttribute(p,v),h.fromBufferAttribute(p,v+1),zc.distanceSqToSegment(l,h,f,u)>c)continue;f.applyMatrix4(this.matrixWorld);let x=e.ray.origin.distanceTo(f);x<e.near||x>e.far||t.push({distance:x,point:u.clone().applyMatrix4(this.matrixWorld),index:v,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}},Mf=new R,bf=new R,va=class extends cr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Mf.fromBufferAttribute(t,s),bf.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Mf.distanceTo(bf);e.setAttribute("lineDistance",new lt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ma=class extends cr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},us=class extends ln{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ue(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Sf=new Be,ml=new nr,qo=new Mn,Yo=new R,lr=class extends xt{constructor(e=new bt,t=new us){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),qo.copy(n.boundingSphere),qo.applyMatrix4(s),qo.radius+=r,e.ray.intersectsSphere(qo)===!1)return;Sf.copy(s).invert(),ml.copy(e.ray).applyMatrix4(Sf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,a.start),m=Math.min(l.count,a.start+a.count);for(let g=f,y=m;g<y;g++){let p=l.getX(g);Yo.fromBufferAttribute(u,p),Ef(Yo,p,c,s,e,t,this)}}else{let f=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let g=f,y=m;g<y;g++)Yo.fromBufferAttribute(u,g),Ef(Yo,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ef(i,e,t,n,s,r,a){let o=ml.distanceSqToPoint(i);if(o<t){let c=new R;ml.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,object:a})}}var Xt=class extends vt{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Pn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,m=(a-h)/f;return(s+m)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new ye:new R);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new R,s=[],r=[],a=[],o=new R,c=new Be;for(let m=0;m<=e;m++){let g=m/e;s[m]=this.getTangentAt(g,new R)}r[0]=new R,a[0]=new R;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let m=1;m<=e;m++){if(r[m]=r[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(s[m-1],s[m]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Gt(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(c.makeRotationAxis(o,g))}a[m].crossVectors(s[m],r[m])}if(t===!0){let m=Math.acos(Gt(r[0].dot(r[e]),-1,1));m/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(m=-m);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],m*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},jr=class extends Pn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t){let n=t||new ye,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,m=l-this.aY;c=f*h-m*u+this.aX,l=f*u+m*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},gl=class extends jr{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Yl(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let f=(a-r)/l-(o-r)/(l+h)+(o-a)/h,m=(o-a)/h-(c-a)/(h+u)+(c-o)/u;f*=h,m*=h,s(a,o,f,m)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Zo=new R,Vc=new Yl,Gc=new Yl,Wc=new Yl,xl=class extends Pn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new R){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(Zo.subVectors(s[0],s[1]).add(s[0]),l=Zo);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Zo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Zo),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),m),y=Math.pow(u.distanceToSquared(f),m),p=Math.pow(f.distanceToSquared(h),m);y<1e-4&&(y=1),g<1e-4&&(g=y),p<1e-4&&(p=y),Vc.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,y,p),Gc.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,y,p),Wc.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,y,p)}else this.curveType==="catmullrom"&&(Vc.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Gc.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Wc.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(Vc.calc(c),Gc.calc(c),Wc.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new R().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function wf(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,c=i*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*i+t}function sy(i,e){let t=1-i;return t*t*e}function ry(i,e){return 2*(1-i)*i*e}function oy(i,e){return i*i*e}function Hr(i,e,t,n){return sy(i,e)+ry(i,t)+oy(i,n)}function ay(i,e){let t=1-i;return t*t*t*e}function cy(i,e){let t=1-i;return 3*t*t*i*e}function ly(i,e){return 3*(1-i)*i*i*e}function hy(i,e){return i*i*i*e}function kr(i,e,t,n,s){return ay(i,e)+cy(i,t)+ly(i,n)+hy(i,s)}var ba=class extends Pn{constructor(e=new ye,t=new ye,n=new ye,s=new ye){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ye){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(kr(e,s.x,r.x,a.x,o.x),kr(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},_l=class extends Pn{constructor(e=new R,t=new R,n=new R,s=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new R){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(kr(e,s.x,r.x,a.x,o.x),kr(e,s.y,r.y,a.y,o.y),kr(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Sa=class extends Pn{constructor(e=new ye,t=new ye){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ye){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ye){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yl=class extends Pn{constructor(e=new R,t=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new R){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new R){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ea=class extends Pn{constructor(e=new ye,t=new ye,n=new ye){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ye){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Hr(e,s.x,r.x,a.x),Hr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vl=class extends Pn{constructor(e=new R,t=new R,n=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new R){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Hr(e,s.x,r.x,a.x),Hr(e,s.y,r.y,a.y),Hr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wa=class extends Pn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ye){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(wf(o,c.x,l.x,h.x,u.x),wf(o,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ye().fromArray(s))}return this}},Ml=Object.freeze({__proto__:null,ArcCurve:gl,CatmullRomCurve3:xl,CubicBezierCurve:ba,CubicBezierCurve3:_l,EllipseCurve:jr,LineCurve:Sa,LineCurve3:yl,QuadraticBezierCurve:Ea,QuadraticBezierCurve3:vl,SplineCurve:wa}),bl=class extends Pn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ml[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Ml[s.type]().fromJSON(s))}return this}},Ta=class extends bl{constructor(e){super(),this.type="Path",this.currentPoint=new ye,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Sa(this.currentPoint.clone(),new ye(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Ea(this.currentPoint.clone(),new ye(e,t),new ye(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new ba(this.currentPoint.clone(),new ye(e,t),new ye(n,s),new ye(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new wa(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,a,o,c),this}absellipse(e,t,n,s,r,a,o,c){let l=new jr(e,t,n,s,r,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var Aa=class i extends bt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new R,h=new ye;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let m=n+u/t*s;l.x=e*Math.cos(m),l.y=e*Math.sin(m),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[f]/e+1)/2,h.y=(a[f+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new lt(a,3)),this.setAttribute("normal",new lt(o,3)),this.setAttribute("uv",new lt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Vn=class i extends bt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],m=[],g=0,y=[],p=n/2,d=0;b(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new lt(u,3)),this.setAttribute("normal",new lt(f,3)),this.setAttribute("uv",new lt(m,2));function b(){let _=new R,M=new R,x=0,S=(t-e)/n;for(let P=0;P<=r;P++){let E=[],w=P/r,D=w*(t-e)+e;for(let B=0;B<=s;B++){let J=B/s,L=J*c+o,N=Math.sin(L),V=Math.cos(L);M.x=D*N,M.y=-w*n+p,M.z=D*V,u.push(M.x,M.y,M.z),_.set(N,S,V).normalize(),f.push(_.x,_.y,_.z),m.push(J,1-w),E.push(g++)}y.push(E)}for(let P=0;P<s;P++)for(let E=0;E<r;E++){let w=y[E][P],D=y[E+1][P],B=y[E+1][P+1],J=y[E][P+1];h.push(w,D,J),h.push(D,B,J),x+=6}l.addGroup(d,x,0),d+=x}function v(_){let M=g,x=new ye,S=new R,P=0,E=_===!0?e:t,w=_===!0?1:-1;for(let B=1;B<=s;B++)u.push(0,p*w,0),f.push(0,w,0),m.push(.5,.5),g++;let D=g;for(let B=0;B<=s;B++){let L=B/s*c+o,N=Math.cos(L),V=Math.sin(L);S.x=E*V,S.y=p*w,S.z=E*N,u.push(S.x,S.y,S.z),f.push(0,w,0),x.x=N*.5+.5,x.y=V*.5*w+.5,m.push(x.x,x.y),g++}for(let B=0;B<s;B++){let J=M+B,L=D+B;_===!0?h.push(L,L+1,J):h.push(L+1,L,J),P+=3}l.addGroup(d,P,_===!0?1:2),d+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Qr=class i extends Vn{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var hr=class extends Ta{constructor(e){super(e),this.uuid=Rn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Ta().fromJSON(s))}return this}},uy={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=nd(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l,h,u,f,m;if(n&&(r=gy(i,e,r,t)),i.length>80*t){o=l=i[0],c=h=i[1];for(let g=t;g<s;g+=t)u=i[g],f=i[g+1],u<o&&(o=u),f<c&&(c=f),u>l&&(l=u),f>h&&(h=f);m=Math.max(l-o,h-c),m=m!==0?32767/m:0}return eo(r,a,t,o,c,m,0),a}};function nd(i,e,t,n,s){let r,a;if(s===Ay(i,e,t,n)>0)for(r=e;r<t;r+=n)a=Tf(r,i[r],i[r+1],a);else for(r=t-n;r>=e;r-=n)a=Tf(r,i[r],i[r+1],a);return a&&Ga(a,a.next)&&(no(a),a=a.next),a}function fs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ga(t,t.next)||yt(t.prev,t,t.next)===0)){if(no(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function eo(i,e,t,n,s,r,a){if(!i)return;!a&&r&&My(i,n,s,r);let o=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?dy(i,n,s,r):fy(i)){e.push(c.i/t|0),e.push(i.i/t|0),e.push(l.i/t|0),no(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=py(fs(i),e,t),eo(i,e,t,n,s,r,2)):a===2&&my(i,e,t,n,s,r):eo(fs(i),e,t,n,s,r,1);break}}}function fy(i){let e=i.prev,t=i,n=i.next;if(yt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,c=t.y,l=n.y,h=s<r?s<a?s:a:r<a?r:a,u=o<c?o<l?o:l:c<l?c:l,f=s>r?s>a?s:a:r>a?r:a,m=o>c?o>l?o:l:c>l?c:l,g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=m&&Ys(s,o,r,c,a,l,g.x,g.y)&&yt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function dy(i,e,t,n){let s=i.prev,r=i,a=i.next;if(yt(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,u=r.y,f=a.y,m=o<c?o<l?o:l:c<l?c:l,g=h<u?h<f?h:f:u<f?u:f,y=o>c?o>l?o:l:c>l?c:l,p=h>u?h>f?h:f:u>f?u:f,d=Sl(m,g,e,t,n),b=Sl(y,p,e,t,n),v=i.prevZ,_=i.nextZ;for(;v&&v.z>=d&&_&&_.z<=b;){if(v.x>=m&&v.x<=y&&v.y>=g&&v.y<=p&&v!==s&&v!==a&&Ys(o,h,c,u,l,f,v.x,v.y)&&yt(v.prev,v,v.next)>=0||(v=v.prevZ,_.x>=m&&_.x<=y&&_.y>=g&&_.y<=p&&_!==s&&_!==a&&Ys(o,h,c,u,l,f,_.x,_.y)&&yt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;v&&v.z>=d;){if(v.x>=m&&v.x<=y&&v.y>=g&&v.y<=p&&v!==s&&v!==a&&Ys(o,h,c,u,l,f,v.x,v.y)&&yt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;_&&_.z<=b;){if(_.x>=m&&_.x<=y&&_.y>=g&&_.y<=p&&_!==s&&_!==a&&Ys(o,h,c,u,l,f,_.x,_.y)&&yt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function py(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!Ga(s,r)&&id(s,n,n.next,r)&&to(s,r)&&to(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),no(n),no(n.next),n=i=r),n=n.next}while(n!==i);return fs(n)}function my(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Ey(a,o)){let c=sd(a,o);a=fs(a,a.next),c=fs(c,c.next),eo(a,e,t,n,s,r,0),eo(c,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function gy(i,e,t,n){let s=[],r,a,o,c,l;for(r=0,a=e.length;r<a;r++)o=e[r]*n,c=r<a-1?e[r+1]*n:i.length,l=nd(i,o,c,n,!1),l===l.next&&(l.steiner=!0),s.push(Sy(l));for(s.sort(xy),r=0;r<s.length;r++)t=_y(s[r],t);return t}function xy(i,e){return i.x-e.x}function _y(i,e){let t=yy(i,e);if(!t)return e;let n=sd(t,i);return fs(n,n.next),fs(t,t.next)}function yy(i,e){let t=e,n=-1/0,s,r=i.x,a=i.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let f=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=r&&f>n&&(n=f,s=t.x<t.next.x?t:t.next,f===r))return s}t=t.next}while(t!==e);if(!s)return null;let o=s,c=s.x,l=s.y,h=1/0,u;t=s;do r>=t.x&&t.x>=c&&r!==t.x&&Ys(a<l?r:n,a,c,l,a<l?n:r,a,t.x,t.y)&&(u=Math.abs(a-t.y)/(r-t.x),to(t,i)&&(u<h||u===h&&(t.x>s.x||t.x===s.x&&vy(s,t)))&&(s=t,h=u)),t=t.next;while(t!==o);return s}function vy(i,e){return yt(i.prev,i,e.prev)<0&&yt(e.next,i,i.next)<0}function My(i,e,t,n){let s=i;do s.z===0&&(s.z=Sl(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,by(s)}function by(i){let e,t,n,s,r,a,o,c,l=1;do{for(t=i,i=null,r=null,a=0;t;){for(a++,n=t,o=0,e=0;e<l&&(o++,n=n.nextZ,!!n);e++);for(c=l;o>0||c>0&&n;)o!==0&&(c===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,o--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,l*=2}while(a>1);return i}function Sl(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Sy(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Ys(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Ey(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!wy(i,e)&&(to(i,e)&&to(e,i)&&Ty(i,e)&&(yt(i.prev,i,e.prev)||yt(i,e.prev,e))||Ga(i,e)&&yt(i.prev,i,i.next)>0&&yt(e.prev,e,e.next)>0)}function yt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ga(i,e){return i.x===e.x&&i.y===e.y}function id(i,e,t,n){let s=Jo(yt(i,e,t)),r=Jo(yt(i,e,n)),a=Jo(yt(t,n,i)),o=Jo(yt(t,n,e));return!!(s!==r&&a!==o||s===0&&Ko(i,t,e)||r===0&&Ko(i,n,e)||a===0&&Ko(t,i,n)||o===0&&Ko(t,e,n))}function Ko(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Jo(i){return i>0?1:i<0?-1:0}function wy(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&id(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function to(i,e){return yt(i.prev,i,i.next)<0?yt(i,e,i.next)>=0&&yt(i,i.prev,e)>=0:yt(i,e,i.prev)<0||yt(i,i.next,e)<0}function Ty(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function sd(i,e){let t=new El(i.i,i.x,i.y),n=new El(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Tf(i,e,t,n){let s=new El(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function no(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function El(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Ay(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var zr=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Af(e),Rf(n,e);let a=e.length;t.forEach(Af);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,Rf(n,t[c]);let o=uy.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function Af(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Rf(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var io=class i extends bt{constructor(e=new hr([new ye(.5,.5),new ye(-.5,.5),new ye(-.5,-.5),new ye(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){let l=e[o];a(l)}this.setAttribute("position",new lt(s,3)),this.setAttribute("uv",new lt(r,2)),this.computeVertexNormals();function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,m=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:m-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,d=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:Ry,v,_=!1,M,x,S,P;d&&(v=d.getSpacedPoints(h),_=!0,f=!1,M=d.computeFrenetFrames(h,!1),x=new R,S=new R,P=new R),f||(p=0,m=0,g=0,y=0);let E=o.extractPoints(l),w=E.shape,D=E.holes;if(!zr.isClockWise(w)){w=w.reverse();for(let I=0,le=D.length;I<le;I++){let U=D[I];zr.isClockWise(U)&&(D[I]=U.reverse())}}let J=zr.triangulateShape(w,D),L=w;for(let I=0,le=D.length;I<le;I++){let U=D[I];w=w.concat(U)}function N(I,le,U){return le||console.error("THREE.ExtrudeGeometry: vec does not exist"),I.clone().addScaledVector(le,U)}let V=w.length,Z=J.length;function $(I,le,U){let k,H,de,K=I.x-le.x,A=I.y-le.y,T=U.x-I.x,O=U.y-I.y,se=K*K+A*A,oe=K*O-A*T;if(Math.abs(oe)>Number.EPSILON){let ie=Math.sqrt(se),be=Math.sqrt(T*T+O*O),xe=le.x-A/ie,Me=le.y+K/ie,Ie=U.x-O/be,ce=U.y+T/be,G=((Ie-xe)*O-(ce-Me)*T)/(K*O-A*T);k=xe+K*G-I.x,H=Me+A*G-I.y;let ge=k*k+H*H;if(ge<=2)return new ye(k,H);de=Math.sqrt(ge/2)}else{let ie=!1;K>Number.EPSILON?T>Number.EPSILON&&(ie=!0):K<-Number.EPSILON?T<-Number.EPSILON&&(ie=!0):Math.sign(A)===Math.sign(O)&&(ie=!0),ie?(k=-A,H=K,de=Math.sqrt(se)):(k=K,H=A,de=Math.sqrt(se/2))}return new ye(k/de,H/de)}let Q=[];for(let I=0,le=L.length,U=le-1,k=I+1;I<le;I++,U++,k++)U===le&&(U=0),k===le&&(k=0),Q[I]=$(L[I],L[U],L[k]);let ne=[],he,pe=Q.concat();for(let I=0,le=D.length;I<le;I++){let U=D[I];he=[];for(let k=0,H=U.length,de=H-1,K=k+1;k<H;k++,de++,K++)de===H&&(de=0),K===H&&(K=0),he[k]=$(U[k],U[de],U[K]);ne.push(he),pe=pe.concat(he)}for(let I=0;I<p;I++){let le=I/p,U=m*Math.cos(le*Math.PI/2),k=g*Math.sin(le*Math.PI/2)+y;for(let H=0,de=L.length;H<de;H++){let K=N(L[H],Q[H],k);Se(K.x,K.y,-U)}for(let H=0,de=D.length;H<de;H++){let K=D[H];he=ne[H];for(let A=0,T=K.length;A<T;A++){let O=N(K[A],he[A],k);Se(O.x,O.y,-U)}}}let q=g+y;for(let I=0;I<V;I++){let le=f?N(w[I],pe[I],q):w[I];_?(S.copy(M.normals[0]).multiplyScalar(le.x),x.copy(M.binormals[0]).multiplyScalar(le.y),P.copy(v[0]).add(S).add(x),Se(P.x,P.y,P.z)):Se(le.x,le.y,0)}for(let I=1;I<=h;I++)for(let le=0;le<V;le++){let U=f?N(w[le],pe[le],q):w[le];_?(S.copy(M.normals[I]).multiplyScalar(U.x),x.copy(M.binormals[I]).multiplyScalar(U.y),P.copy(v[I]).add(S).add(x),Se(P.x,P.y,P.z)):Se(U.x,U.y,u/h*I)}for(let I=p-1;I>=0;I--){let le=I/p,U=m*Math.cos(le*Math.PI/2),k=g*Math.sin(le*Math.PI/2)+y;for(let H=0,de=L.length;H<de;H++){let K=N(L[H],Q[H],k);Se(K.x,K.y,u+U)}for(let H=0,de=D.length;H<de;H++){let K=D[H];he=ne[H];for(let A=0,T=K.length;A<T;A++){let O=N(K[A],he[A],k);_?Se(O.x,O.y+v[h-1].y,v[h-1].x+U):Se(O.x,O.y,u+U)}}}ae(),ue();function ae(){let I=s.length/3;if(f){let le=0,U=V*le;for(let k=0;k<Z;k++){let H=J[k];W(H[2]+U,H[1]+U,H[0]+U)}le=h+p*2,U=V*le;for(let k=0;k<Z;k++){let H=J[k];W(H[0]+U,H[1]+U,H[2]+U)}}else{for(let le=0;le<Z;le++){let U=J[le];W(U[2],U[1],U[0])}for(let le=0;le<Z;le++){let U=J[le];W(U[0]+V*h,U[1]+V*h,U[2]+V*h)}}n.addGroup(I,s.length/3-I,0)}function ue(){let I=s.length/3,le=0;we(L,le),le+=L.length;for(let U=0,k=D.length;U<k;U++){let H=D[U];we(H,le),le+=H.length}n.addGroup(I,s.length/3-I,1)}function we(I,le){let U=I.length;for(;--U>=0;){let k=U,H=U-1;H<0&&(H=I.length-1);for(let de=0,K=h+p*2;de<K;de++){let A=V*de,T=V*(de+1),O=le+k+A,se=le+H+A,oe=le+H+T,ie=le+k+T;re(O,se,oe,ie)}}}function Se(I,le,U){c.push(I),c.push(le),c.push(U)}function W(I,le,U){Y(I),Y(le),Y(U);let k=s.length/3,H=b.generateTopUV(n,s,k-3,k-2,k-1);fe(H[0]),fe(H[1]),fe(H[2])}function re(I,le,U,k){Y(I),Y(le),Y(k),Y(le),Y(U),Y(k);let H=s.length/3,de=b.generateSideWallUV(n,s,H-6,H-3,H-2,H-1);fe(de[0]),fe(de[1]),fe(de[3]),fe(de[1]),fe(de[2]),fe(de[3])}function Y(I){s.push(c[I*3+0]),s.push(c[I*3+1]),s.push(c[I*3+2])}function fe(I){r.push(I.x),r.push(I.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Cy(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Ml[s.type]().fromJSON(s)),new i(n,e.options)}},Ry={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],l=e[s*3],h=e[s*3+1];return[new ye(r,a),new ye(o,c),new ye(l,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[s*3],m=e[s*3+1],g=e[s*3+2],y=e[r*3],p=e[r*3+1],d=e[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new ye(a,1-c),new ye(l,1-u),new ye(f,1-g),new ye(y,1-d)]:[new ye(o,1-c),new ye(h,1-u),new ye(m,1-g),new ye(p,1-d)]}};function Cy(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ra=class i extends bt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new R,f=new R,m=[],g=[],y=[],p=[];for(let d=0;d<=n;d++){let b=[],v=d/n,_=0;d===0&&a===0?_=.5/t:d===n&&c===Math.PI&&(_=-.5/t);for(let M=0;M<=t;M++){let x=M/t;u.x=-e*Math.cos(s+x*r)*Math.sin(a+v*o),u.y=e*Math.cos(a+v*o),u.z=e*Math.sin(s+x*r)*Math.sin(a+v*o),g.push(u.x,u.y,u.z),f.copy(u).normalize(),y.push(f.x,f.y,f.z),p.push(x+_,1-v),b.push(l++)}h.push(b)}for(let d=0;d<n;d++)for(let b=0;b<t;b++){let v=h[d][b+1],_=h[d][b],M=h[d+1][b],x=h[d+1][b+1];(d!==0||a>0)&&m.push(v,_,x),(d!==n-1||c<Math.PI)&&m.push(_,M,x)}this.setIndex(m),this.setAttribute("position",new lt(g,3)),this.setAttribute("normal",new lt(y,3)),this.setAttribute("uv",new lt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ln=class extends ln{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gl,this.normalScale=new ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},In=class extends Ln{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ye(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Gt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ue(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ue(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ue(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Ca=class extends ln{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gl,this.normalScale=new ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Bl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function $o(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Py(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ly(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Cf(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let c=0;c!==e;++c)s[a++]=i[o+c]}return s}function rd(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push.apply(t,a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var Hi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let a;n:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break t}a=t.length;break n}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break t}a=n,n=0;break n}break e}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},wl=class extends Hi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Gs,endingEnd:Gs}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ws:r=e,o=2*t-n;break;case ea:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ws:a=e,c=2*n-t;break;case ea:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,m=this._weightNext,g=(n-t)/(s-t),y=g*g,p=y*g,d=-f*p+2*f*y-f*g,b=(1+f)*p+(-1.5-2*f)*y+(-.5+f)*g+1,v=(-1-m)*p+(1.5+m)*y+.5*g,_=m*p-m*y;for(let M=0;M!==o;++M)r[M]=d*a[h+M]+b*a[l+M]+v*a[c+M]+_*a[u+M];return r}},Pa=class extends Hi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==o;++f)r[f]=a[l+f]*u+a[c+f]*h;return r}},Tl=class extends Hi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Dn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=$o(t,this.TimeBufferType),this.values=$o(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:$o(e.times,Array),values:$o(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Tl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Pa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new wl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case er:t=this.InterpolantFactoryMethodDiscrete;break;case ls:t=this.InterpolantFactoryMethodLinear;break;case mc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return er;case this.InterpolantFactoryMethodLinear:return ls;case this.InterpolantFactoryMethodSmooth:return mc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&Py(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===mc,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let u=o*n,f=u-n,m=u+n;for(let g=0;g!==n;++g){let y=t[u+g];if(y!==t[f+g]||y!==t[m+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*n,f=a*n;for(let m=0;m!==n;++m)t[f+m]=t[u+m]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Dn.prototype.TimeBufferType=Float32Array;Dn.prototype.ValueBufferType=Float32Array;Dn.prototype.DefaultInterpolation=ls;var ki=class extends Dn{};ki.prototype.ValueTypeName="bool";ki.prototype.ValueBufferType=Array;ki.prototype.DefaultInterpolation=er;ki.prototype.InterpolantFactoryMethodLinear=void 0;ki.prototype.InterpolantFactoryMethodSmooth=void 0;var La=class extends Dn{};La.prototype.ValueTypeName="color";var _i=class extends Dn{};_i.prototype.ValueTypeName="number";var Al=class extends Hi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)it.slerpFlat(r,0,a,l-o,a,l,c);return r}},Jn=class extends Dn{InterpolantFactoryMethodLinear(e){return new Al(this.times,this.values,this.getValueSize(),e)}};Jn.prototype.ValueTypeName="quaternion";Jn.prototype.DefaultInterpolation=ls;Jn.prototype.InterpolantFactoryMethodSmooth=void 0;var zi=class extends Dn{};zi.prototype.ValueTypeName="string";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=er;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;var yi=class extends Dn{};yi.prototype.ValueTypeName="vector";var ur=class{constructor(e,t=-1,n,s=Vl){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Rn(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Dy(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,a=n.length;r!==a;++r)t.push(Dn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let h=Ly(c);c=Cf(c,1,h),l=Cf(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new _i(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],h=l.name.match(r);if(h&&h.length>1){let u=h[1],f=s[u];f||(s[u]=f=[]),f.push(l)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,m,g,y){if(m.length!==0){let p=[],d=[];rd(m,p,d,g),p.length!==0&&y.push(new u(f,p,d))}},s=[],r=e.name||"default",a=e.fps||30,o=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let f=l[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let m={},g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let y=0;y<f[g].morphTargets.length;y++)m[f[g].morphTargets[y]]=-1;for(let y in m){let p=[],d=[];for(let b=0;b!==f[g].morphTargets.length;++b){let v=f[g];p.push(v.time),d.push(v.morphTarget===y?1:0)}s.push(new _i(".morphTargetInfluence["+y+"]",p,d))}c=m.length*a}else{let m=".bones["+t[u].name+"]";n(yi,m+".position",f,"pos",s),n(Jn,m+".quaternion",f,"rot",s),n(yi,m+".scale",f,"scl",s)}}return s.length===0?null:new this(r,c,s,o)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function Iy(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return _i;case"vector":case"vector2":case"vector3":case"vector4":return yi;case"color":return La;case"quaternion":return Jn;case"bool":case"boolean":return ki;case"string":return zi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Dy(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Iy(i.type);if(i.times===void 0){let t=[],n=[];rd(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var Ui={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Rl=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let m=l[u],g=l[u+1];if(m.global&&(m.lastIndex=0),m.test(h))return g}return null}}},Uy=new Rl,vi=class{constructor(e){this.manager=e!==void 0?e:Uy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};vi.DEFAULT_MATERIAL_NAME="__DEFAULT";var ui={},Cl=class extends Error{constructor(e,t){super(e),this.response=t}},so=class extends vi{constructor(e){super(e)}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Ui.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(ui[e]!==void 0){ui[e].push({onLoad:t,onProgress:n,onError:s});return}ui[e]=[],ui[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=ui[e],u=l.body.getReader(),f=l.headers.get("Content-Length")||l.headers.get("X-File-Size"),m=f?parseInt(f):0,g=m!==0,y=0,p=new ReadableStream({start(d){b();function b(){u.read().then(({done:v,value:_})=>{if(v)d.close();else{y+=_.byteLength;let M=new ProgressEvent("progress",{lengthComputable:g,loaded:y,total:m});for(let x=0,S=h.length;x<S;x++){let P=h[x];P.onProgress&&P.onProgress(M)}d.enqueue(_),b()}})}}});return new Response(p)}else throw new Cl(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o===void 0)return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),f=u&&u[1]?u[1].toLowerCase():void 0,m=new TextDecoder(f);return l.arrayBuffer().then(g=>m.decode(g))}}}).then(l=>{Ui.add(e,l);let h=ui[e];delete ui[e];for(let u=0,f=h.length;u<f;u++){let m=h[u];m.onLoad&&m.onLoad(l)}}).catch(l=>{let h=ui[e];if(h===void 0)throw this.manager.itemError(e),l;delete ui[e];for(let u=0,f=h.length;u<f;u++){let m=h[u];m.onError&&m.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var Pl=class extends vi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Ui.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;let o=Wr("img");function c(){h(),Ui.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(u){h(),s&&s(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}};var Ia=class extends vi{constructor(e){super(e)}load(e,t,n,s){let r=new vt,a=new Pl(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},fr=class extends xt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ue(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},Da=class extends fr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ue(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Xc=new Be,Pf=new R,Lf=new R,ro=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ye(512,512),this.map=null,this.mapPass=null,this.matrix=new Be,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xr,this._frameExtents=new ye(1,1),this._viewportCount=1,this._viewports=[new ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Pf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Pf),Lf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Lf),t.updateMatrixWorld(),Xc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Xc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Xc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ll=class extends ro{constructor(){super(new Pt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=tr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Ua=class extends fr{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.target=new xt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Ll}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},If=new Be,Dr=new R,qc=new R,Il=class extends ro{constructor(){super(new Pt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ye(4,2),this._viewportCount=6,this._viewports=[new ct(2,1,1,1),new ct(0,1,1,1),new ct(3,1,1,1),new ct(1,1,1,1),new ct(3,0,1,1),new ct(1,0,1,1)],this._cubeDirections=[new R(1,0,0),new R(-1,0,0),new R(0,0,1),new R(0,0,-1),new R(0,1,0),new R(0,-1,0)],this._cubeUps=[new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,0,1),new R(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Dr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Dr),qc.copy(n.position),qc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(qc),n.updateMatrixWorld(),s.makeTranslation(-Dr.x,-Dr.y,-Dr.z),If.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(If)}},Na=class extends fr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Il}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Dl=class extends ro{constructor(){super(new rr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ds=class extends fr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.target=new xt,this.shadow=new Dl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Vi=class{static decodeText(e){if(typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,s=e.length;n<s;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Fa=class extends bt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Oa=class extends vi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Ui.get(e);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{s&&s(l)});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Ui.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),Ui.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});Ui.add(e,c),r.manager.itemStart(e)}};var Ul=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,a;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,s=this.valueSize,r=e*s+s,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==s;++o)n[r+o]=n[o];a=t}else{a+=t;let o=t/a;this._mixBufferRegion(n,r,0,o,s)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let c=t*this._origIndex;this._mixBufferRegion(n,s,c,1-r,t)}a>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(n[c]!==n[c+t]){o.setValue(n,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,a=s;r!==a;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let a=0;a!==r;++a)e[t+a]=e[n+a]}_slerp(e,t,n,s){it.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){let a=this._workIndex*r;it.multiplyQuaternionsFlat(e,a,e,t,e,n),it.slerpFlat(e,t,e,t,e,a,s)}_lerp(e,t,n,s,r){let a=1-s;for(let o=0;o!==r;++o){let c=t+o;e[c]=e[c]*a+e[n+o]*s}}_lerpAdditive(e,t,n,s,r){for(let a=0;a!==r;++a){let o=t+a;e[o]=e[o]+e[n+a]*s}}},Zl="\\[\\]\\.:\\/",Ny=new RegExp("["+Zl+"]","g"),Kl="[^"+Zl+"]",Fy="[^"+Zl.replace("\\.","")+"]",Oy=/((?:WC+[\/:])*)/.source.replace("WC",Kl),By=/(WCOD+)?/.source.replace("WCOD",Fy),Hy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Kl),ky=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Kl),zy=new RegExp("^"+Oy+By+Hy+ky+"$"),Vy=["material","materials","bones","map"],Nl=class{constructor(e,t,n){let s=n||ft.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ft=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ny,"")}static parseTrackName(e){let t=zy.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Vy.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ft.Composite=Nl;ft.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ft.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ft.prototype.GetterByBindingType=[ft.prototype._getValue_direct,ft.prototype._getValue_array,ft.prototype._getValue_arrayElement,ft.prototype._getValue_toArray];ft.prototype.SetterByBindingTypeAndVersioning=[[ft.prototype._setValue_direct,ft.prototype._setValue_direct_setNeedsUpdate,ft.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_array,ft.prototype._setValue_array_setNeedsUpdate,ft.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_arrayElement,ft.prototype._setValue_arrayElement_setNeedsUpdate,ft.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_fromArray,ft.prototype._setValue_fromArray_setNeedsUpdate,ft.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Fl=class{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;let r=t.tracks,a=r.length,o=new Array(a),c={endingStart:Gs,endingEnd:Gs};for(let l=0;l!==a;++l){let h=r[l].createInterpolant(null);o[l]=h,h.settings=c}this._interpolantSettings=c,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=Fp,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n){if(e.fadeOut(t),this.fadeIn(t),n){let s=this._clip.duration,r=e._clip.duration,a=r/s,o=s/r;e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let s=this._mixer,r=s.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=s._lendControlInterpolant(),this._timeScaleInterpolant=o);let c=o.parameterPositions,l=o.sampleValues;return c[0]=r,c[1]=r+n,l[0]=e/a,l[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let c=(e-r)*n;c<0||n===0?t=0:(this._startTime=null,t=n*c)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case Bp:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(a),l[h].accumulateAdditive(o);break;case Vl:default:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(a),l[h].accumulate(s,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,s=this.time+e,r=this._loopCount,a=n===Op;if(e===0)return r===-1?s:a&&(r&1)===1?t-s:s;if(n===Np){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),s>=t||s<0){let o=Math.floor(s/t);s-=t*o,r+=Math.abs(o);let c=this.repetitions-r;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){let l=e<0;this._setEndings(l,!l,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this.time=s;if(a&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){let s=this._interpolantSettings;n?(s.endingStart=Ws,s.endingEnd=Ws):(e?s.endingStart=this.zeroSlopeAtStart?Ws:Gs:s.endingStart=ea,t?s.endingEnd=this.zeroSlopeAtEnd?Ws:Gs:s.endingEnd=ea)}_scheduleFading(e,t,n){let s=this._mixer,r=s.time,a=this._weightInterpolant;a===null&&(a=s._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,c=a.sampleValues;return o[0]=r,c[0]=t,o[1]=r+e,c[1]=n,this}},Gy=new Float32Array(1),Ba=class extends gi{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,a=e._propertyBindings,o=e._interpolants,c=n.uuid,l=this._bindingsByRootAndName,h=l[c];h===void 0&&(h={},l[c]=h);for(let u=0;u!==r;++u){let f=s[u],m=f.name,g=h[m];if(g!==void 0)++g.referenceCount,a[u]=g;else{if(g=a[u],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,c,m));continue}let y=t&&t._propertyBindings[u].binding.parsedPath;g=new Ul(ft.create(n,m,y),f.ValueTypeName,f.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,c,m),a[u]=g}o[u].resultBuffer=g.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip[s];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let s=this._actions,r=this._actionsByClip,a=r[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=a;else{let o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=s.length,s.push(e),a.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,a=this._actionsByClip,o=a[r],c=o.knownActions,l=c[c.length-1],h=e._byClipCacheIndex;l._byClipCacheIndex=h,c[h]=l,c.pop(),e._byClipCacheIndex=null;let u=o.actionByRoot,f=(e._localRoot||this._root).uuid;delete u[f],c.length===0&&delete a[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let s=this._bindingsByRootAndName,r=this._bindings,a=s[t];a===void 0&&(a={},s[t]=a),a[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a[s],c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),delete o[r],Object.keys(o).length===0&&delete a[s]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new Pa(new Float32Array(2),new Float32Array(2),1,Gy),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let s=t||this._root,r=s.uuid,a=typeof e=="string"?ur.findByName(s,e):e,o=a!==null?a.uuid:e,c=this._actionsByClip[o],l=null;if(n===void 0&&(a!==null?n=a.blendMode:n=Vl),c!==void 0){let u=c.actionByRoot[r];if(u!==void 0&&u.blendMode===n)return u;l=c.knownActions[0],a===null&&(a=l._clip)}if(a===null)return null;let h=new Fl(this,a,t,n);return this._bindAction(h,l),this._addInactiveAction(h,o,r),h}existingAction(e,t){let n=t||this._root,s=n.uuid,r=typeof e=="string"?ur.findByName(n,e):e,a=r?r.uuid:e,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[s]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),a=this._accuIndex^=1;for(let l=0;l!==n;++l)t[l]._update(s,e,r,a);let o=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)o[l].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,s=this._actionsByClip,r=s[n];if(r!==void 0){let a=r.knownActions;for(let o=0,c=a.length;o!==c;++o){let l=a[o];this._deactivateAction(l);let h=l._cacheIndex,u=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(l)}delete s[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let a in n){let o=n[a].actionByRoot,c=o[t];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}let s=this._bindingsByRootAndName,r=s[t];if(r!==void 0)for(let a in r){let o=r[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");function Jl(i,e){if(e===Vf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===oo||e===ka){let t=i.getIndex();if(t===null){let a=[],o=i.getAttribute("position");if(o!==void 0){for(let c=0;c<o.count;c++)a.push(c);i.setIndex(a),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===oo)for(let a=1;a<=n;a++)s.push(t.getX(0)),s.push(t.getX(a)),s.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(s.push(t.getX(a)),s.push(t.getX(a+1)),s.push(t.getX(a+2))):(s.push(t.getX(a+2)),s.push(t.getX(a+1)),s.push(t.getX(a)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var Wa=class extends vi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new ih(t)}),this.register(function(t){return new fh(t)}),this.register(function(t){return new dh(t)}),this.register(function(t){return new ph(t)}),this.register(function(t){return new rh(t)}),this.register(function(t){return new oh(t)}),this.register(function(t){return new ah(t)}),this.register(function(t){return new ch(t)}),this.register(function(t){return new nh(t)}),this.register(function(t){return new lh(t)}),this.register(function(t){return new sh(t)}),this.register(function(t){return new uh(t)}),this.register(function(t){return new hh(t)}),this.register(function(t){return new eh(t)}),this.register(function(t){return new mh(t)}),this.register(function(t){return new gh(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=Vi.extractUrlBase(e);a=Vi.resolveURL(l,this.path)}else a=Vi.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new so(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setDDSLoader(){throw new Error('THREE.GLTFLoader: "MSFT_texture_dds" no longer supported. Please update to "KHR_texture_basisu".')}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===ud){try{a[tt.KHR_BINARY_GLTF]=new xh(e)}catch(u){s&&s(u);return}r=JSON.parse(a[tt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Eh(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case tt.KHR_MATERIALS_UNLIT:a[u]=new th;break;case tt.KHR_DRACO_MESH_COMPRESSION:a[u]=new _h(r,this.dracoLoader);break;case tt.KHR_TEXTURE_TRANSFORM:a[u]=new yh;break;case tt.KHR_MESH_QUANTIZATION:a[u]=new vh;break;default:f.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function Wy(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var tt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},eh=class{constructor(e){this.parser=e,this.name=tt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new Ue(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],Ut);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new ds(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Na(h),l.distance=u;break;case"spot":l=new Ua(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,Wi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}},th=class{constructor(){this.name=tt.KHR_MATERIALS_UNLIT}getMaterialType(){return Mt}extendParams(e,t,n){let s=[];e.color=new Ue(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Ut),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Ke))}return Promise.all(s)}},nh=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},ih=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ye(o,o)}return Promise.all(r)}},sh=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}},rh=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Ue(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=s.extensions[this.name];if(a.sheenColorFactor!==void 0){let o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],Ut)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,Ke)),a.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}},oh=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}},ah=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new Ue().setRGB(o[0],o[1],o[2],Ut),Promise.all(r)}},ch=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},lh=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new Ue().setRGB(o[0],o[1],o[2],Ut),a.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,Ke)),Promise.all(r)}},hh=class{constructor(e){this.parser=e,this.name=tt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}},uh=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}},fh=class{constructor(e){this.parser=e,this.name=tt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},dh=class{constructor(e){this.parser=e,this.name=tt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,a.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},ph=class{constructor(e){this.parser=e,this.name=tt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,a.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},mh=class{constructor(e){this.name=tt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let c=s.byteOffset||0,l=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(m){return m.buffer}):a.ready.then(function(){let m=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(m),h,u,f,s.mode,s.filter),m})})}else return null}},gh=class{constructor(e){this.name=tt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==Un.TRIANGLES&&l.mode!==Un.TRIANGLE_STRIP&&l.mode!==Un.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(h=>(c[l]=h,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],f=l[0].count,m=[];for(let g of u){let y=new Be,p=new R,d=new it,b=new R(1,1,1),v=new ya(g.geometry,g.material,f);for(let _=0;_<f;_++)c.TRANSLATION&&p.fromBufferAttribute(c.TRANSLATION,_),c.ROTATION&&d.fromBufferAttribute(c.ROTATION,_),c.SCALE&&b.fromBufferAttribute(c.SCALE,_),v.setMatrixAt(_,y.compose(p,d,b));for(let _ in c)if(_==="_COLOR_0"){let M=c[_];v.instanceColor=new Kn(M.array,M.itemSize,M.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&g.geometry.setAttribute(_,c[_]);xt.prototype.copy.call(v,g),this.parser.assignFinalMaterial(v),m.push(v)}return h.isGroup?(h.clear(),h.add(...m),h):m[0]}))}},ud="glTF",ao=12,ad={JSON:1313821514,BIN:5130562},xh=class{constructor(e){this.name=tt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,ao),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==ud)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-ao,r=new DataView(e,ao),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let c=r.getUint32(a,!0);if(a+=4,c===ad.JSON){let l=new Uint8Array(e,ao+a,o);this.content=n.decode(l)}else if(c===ad.BIN){let l=ao+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},_h=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=tt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let h in a){let u=bh[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=bh[h]||h.toLowerCase();if(a[h]!==void 0){let f=n.accessors[e.attributes[h]],m=pr[f.componentType];l[u]=m.name,c[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(m){for(let g in m.attributes){let y=m.attributes[g],p=c[g];p!==void 0&&(y.normalized=p)}u(m)},o,l,Ut,f)})})}},yh=class{constructor(){this.name=tt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},vh=class{constructor(){this.name=tt.KHR_MESH_QUANTIZATION}},Xa=class extends Hi{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,h=s-t,u=(n-t)/h,f=u*u,m=f*u,g=e*l,y=g-l,p=-2*m+3*f,d=m-f,b=1-p,v=d-f+u;for(let _=0;_!==o;_++){let M=a[y+_+o],x=a[y+_+c]*h,S=a[g+_+o],P=a[g+_]*h;r[_]=b*M+v*x+p*S+d*P}return r}},Xy=new it,Mh=class extends Xa{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return Xy.fromArray(r).normalize().toArray(r),r}},Un={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},pr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},cd={9728:Dt,9729:on,9984:Qo,9985:kl,9986:Ur,9987:Bi},ld={33071:an,33648:Vr,10497:cn},$l={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},bh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Gi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},qy={CUBICSPLINE:void 0,LINEAR:ls,STEP:er},jl={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Yy(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Ln({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Zn})),i.DefaultMaterial}function ps(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Wi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Zy(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;a.push(f)}if(s){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;o.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;c.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],f=l[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function Ky(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Jy(i){let e,t=i.extensions&&i.extensions[tt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Ql(t.attributes):e=i.indices+":"+Ql(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Ql(i.targets[n]);return e}function Ql(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Sh(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function $y(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":"image/png"}var jy=new Be,Eh=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Wy,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=!1,r=-1;typeof navigator<"u"&&(n=/^((?!chrome|android).)*safari/i.test(navigator.userAgent)===!0,s=navigator.userAgent.indexOf("Firefox")>-1,r=s?navigator.userAgent.match(/Firefox\/([0-9]+)\./)[1]:-1),typeof createImageBitmap>"u"||n||s&&r<98?this.textureLoader=new Ia(this.options.manager):this.textureLoader=new Oa(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new so(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return ps(r,o,s),Wi(o,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,h]of a.children.entries())r(h,o.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[tt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(Vi.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=$l[s.type],o=pr[s.componentType],c=s.normalized===!0,l=new o(s.count*a);return Promise.resolve(new ut(l,a,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],c=$l[s.type],l=pr[s.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,f=s.byteOffset||0,m=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,y,p;if(m&&m!==u){let d=Math.floor(f/m),b="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+d+":"+s.count,v=t.cache.get(b);v||(y=new l(o,d*m,s.count*m/h),v=new ar(y,m/h),t.cache.add(b,v)),p=new hs(v,c,f%m/h,g)}else o===null?y=new l(s.count*c):y=new l(o,f,s.count*c),p=new ut(y,c,g);if(s.sparse!==void 0){let d=$l.SCALAR,b=pr[s.sparse.indices.componentType],v=s.sparse.indices.byteOffset||0,_=s.sparse.values.byteOffset||0,M=new b(a[1],v,s.sparse.count*d),x=new l(a[2],_,s.sparse.count*c);o!==null&&(p=new ut(p.array.slice(),p.itemSize,p.normalized));for(let S=0,P=M.length;S<P;S++){let E=M[S];if(p.setX(E,x[S*c]),c>=2&&p.setY(E,x[S*c+1]),c>=3&&p.setZ(E,x[S*c+2]),c>=4&&p.setW(E,x[S*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let f=(r.samplers||{})[a.sampler]||{};return h.magFilter=cd[f.magFilter]||on,h.minFilter=cd[f.minFilter]||Bi,h.wrapS=ld[f.wrapS]||cn,h.wrapT=ld[f.wrapT]||cn,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let a=s.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1;if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(u){l=!0;let f=new Blob([u],{type:a.mimeType});return c=o.createObjectURL(f),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(f,m){let g=f;t.isImageBitmapLoader===!0&&(g=function(y){let p=new vt(y);p.needsUpdate=!0,f(p)}),t.load(Vi.resolveURL(u,r.path),g,void 0,m)})}).then(function(u){return l===!0&&o.revokeObjectURL(c),u.userData.mimeType=a.mimeType||$y(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[tt.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[tt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=r.associations.get(a);a=r.extensions[tt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new us,ln.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new $r,ln.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Ln}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},c=r.extensions||{},l=[];if(c[tt.KHR_MATERIALS_UNLIT]){let u=s[tt.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),l.push(u.extendParams(o,r,t))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new Ue(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],Ut),o.opacity=f[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",u.baseColorTexture,Ke)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=Wt);let h=r.alphaMode||jl.OPAQUE;if(h===jl.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===jl.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Mt&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new ye(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==Mt&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Mt){let u=r.emissiveFactor;o.emissive=new Ue().setRGB(u[0],u[1],u[2],Ut)}return r.emissiveTexture!==void 0&&a!==Mt&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Ke)),Promise.all(l).then(function(){let u=new a(o);return r.name&&(u.name=r.name),Wi(u,r),t.associations.set(u,{materials:e}),r.extensions&&ps(s,u,r),u})}createUniqueName(e){let t=ft.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[tt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return hd(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],h=Jy(l),u=s[h];if(u)a.push(u.promise);else{let f;l.extensions&&l.extensions[tt.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=hd(new bt,l,t),s[h]={primitive:l,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let h=a[c].material===void 0?Yy(this.cache):this.getDependency("material",a[c].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let m=0,g=h.length;m<g;m++){let y=h[m],p=a[m],d,b=l[m];if(p.mode===Un.TRIANGLES||p.mode===Un.TRIANGLE_STRIP||p.mode===Un.TRIANGLE_FAN||p.mode===void 0)d=r.isSkinnedMesh===!0?new xa(y,b):new nt(y,b),d.isSkinnedMesh===!0&&d.normalizeSkinWeights(),p.mode===Un.TRIANGLE_STRIP?d.geometry=Jl(d.geometry,ka):p.mode===Un.TRIANGLE_FAN&&(d.geometry=Jl(d.geometry,oo));else if(p.mode===Un.LINES)d=new va(y,b);else if(p.mode===Un.LINE_STRIP)d=new cr(y,b);else if(p.mode===Un.LINE_LOOP)d=new Ma(y,b);else if(p.mode===Un.POINTS)d=new lr(y,b);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(d.geometry.morphAttributes).length>0&&Ky(d,r),d.name=t.createUniqueName(r.name||"mesh_"+e),Wi(d,r),p.extensions&&ps(s,d,p),t.assignFinalMaterial(d),u.push(d)}for(let m=0,g=u.length;m<g;m++)t.associations.set(u[m],{meshes:e,primitives:m});if(u.length===1)return r.extensions&&ps(s,u[0],r),u[0];let f=new pn;r.extensions&&ps(s,f,r),t.associations.set(f,{meshes:e});for(let m=0,g=u.length;m<g;m++)f.add(u[m]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Pt(Xf.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new rr(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Wi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],c=[];for(let l=0,h=a.length;l<h;l++){let u=a[l];if(u){o.push(u);let f=new Be;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new _a(o,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],c=[],l=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){let m=s.channels[u],g=s.samplers[m.sampler],y=m.target,p=y.node,d=s.parameters!==void 0?s.parameters[g.input]:g.input,b=s.parameters!==void 0?s.parameters[g.output]:g.output;y.node!==void 0&&(a.push(this.getDependency("node",p)),o.push(this.getDependency("accessor",d)),c.push(this.getDependency("accessor",b)),l.push(g),h.push(y))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let f=u[0],m=u[1],g=u[2],y=u[3],p=u[4],d=[];for(let b=0,v=f.length;b<v;b++){let _=f[b],M=m[b],x=g[b],S=y[b],P=p[b];if(_===void 0)continue;_.updateMatrix&&_.updateMatrix();let E=n._createAnimationTracks(_,M,x,S,P);if(E)for(let w=0;w<E.length;w++)d.push(E[w])}return new ur(r,void 0,d)})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=s.weights.length;c<l;c++)o.morphTargetInfluences[c]=s.weights[c]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let l=0,h=o.length;l<h;l++)a.push(n.getDependency("node",o[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){let h=l[0],u=l[1],f=l[2];f!==null&&h.traverse(function(m){m.isSkinnedMesh&&m.bind(f,jy)});for(let m=0,g=u.length;m<g;m++)h.add(u[m]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let h;if(r.isBone===!0?h=new Kr:l.length>1?h=new pn:l.length===1?h=l[0]:h=new xt,h!==l[0])for(let u=0,f=l.length;u<f;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=a),Wi(h,r),r.extensions&&ps(n,h,r),r.matrix!==void 0){let u=new Be;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return s.associations.has(h)||s.associations.set(h,{}),s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new pn;n.name&&(r.name=s.createUniqueName(n.name)),Wi(r,n),n.extensions&&ps(t,r,n);let a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(s.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);let l=h=>{let u=new Map;for(let[f,m]of s.associations)(f instanceof ln||f instanceof vt)&&u.set(f,m);return h.traverse(f=>{let m=s.associations.get(f);m!=null&&u.set(f,m)}),u};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,c=[];Gi[r.path]===Gi.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(o);let l;switch(Gi[r.path]){case Gi.weights:l=_i;break;case Gi.rotation:l=Jn;break;case Gi.position:case Gi.scale:l=yi;break;default:n.itemSize===1?l=_i:l=yi;break}let h=s.interpolation!==void 0?qy[s.interpolation]:ls,u=this._getArrayFromAccessor(n);for(let f=0,m=c.length;f<m;f++){let g=new l(c[f]+"."+Gi[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),a.push(g)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Sh(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Jn?Mh:Xa;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Qy(i,e,t){let n=e.attributes,s=new Cn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(s.set(new R(c[0],c[1],c[2]),new R(l[0],l[1],l[2])),o.normalized){let h=Sh(pr[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new R,c=new R;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],m=f.min,g=f.max;if(m!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(m[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(m[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(m[2]),Math.abs(g[2]))),f.normalized){let y=Sh(pr[f.componentType]);c.multiplyScalar(y)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new Mn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function hd(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){i.setAttribute(o,c)})}for(let a in n){let o=bh[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return ot.workingColorSpace!==Ut&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ot.workingColorSpace}" not supported.`),Wi(i,e),Qy(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?Zy(i,e.targets,t):i})}function fd(i){let e=new Map,t=new Map,n=i.clone();return dd(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function dd(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)dd(i.children[n],e.children[n],t)}var rt=i=>new Ue(i),$t=class{constructor(){this.p=[],this.n=[],this.u=[],this.c=[],this.i=[]}quad(e,t,n,s){let r=this.p.length/3;for(let a=0;a<4;a++)this.p.push(...e[a]),this.n.push(...t),this.u.push(...n[a]),this.c.push(...s[a]);return this.i.push(r,r+1,r+2,r,r+2,r+3),this}face(e,t,n,s,r,a,o,c,l=0,h=0,u=.5){let f=Math.hypot(n-e,s-t),m=[-(s-t)/f,0,(n-e)/f],g=[c.r*u,c.g*u,c.b*u],y=[c.r,c.g,c.b],p=u<1&&a-r>90?r+80:a,d=(b,v,_,M)=>this.quad([[e,b,t],[n,b,s],[n,v,s],[e,v,t]],m,[[l,h+(b-r)/o],[l+f/o,h+(b-r)/o],[l+f/o,h+(v-r)/o],[l,h+(v-r)/o]],[_,_,M,M]);d(r,p,g,y),p<a&&d(p,a,y,y)}box(e,t,n,s,r,a,o,c,l=0,h=0,u=1,f=1){if(this.face(e,a,s,a,t,r,o,c,l,h,u),this.face(s,n,e,n,t,r,o,c,l,h,u),this.face(s,a,s,n,t,r,o,c,l,h,u),this.face(e,n,e,a,t,r,o,c,l,h,u),f){let m=[c.r*.7,c.g*.7,c.b*.7];this.quad([[e,r,a],[s,r,a],[s,r,n],[e,r,n]],[0,1,0],[[0,0],[0,0],[0,0],[0,0]],[m,m,m,m])}}geo(e,t,n){e=e.index?e.toNonIndexed():e;let s=e.attributes.position,r=e.attributes.normal,a=new R,o=new qe().getNormalMatrix(t),c=this.p.length/3;for(let l=0;l<s.count;l++)a.fromBufferAttribute(s,l).applyMatrix4(t),this.p.push(a.x,a.y,a.z),a.fromBufferAttribute(r,l).applyMatrix3(o).normalize(),this.n.push(a.x,a.y,a.z),this.u.push(0,0),this.c.push(n.r,n.g,n.b),this.i.push(c+l)}mesh(e,t,n={}){if(!this.i.length)return null;let s=new bt;s.setAttribute("position",new lt(this.p,3)),s.setAttribute("normal",new lt(this.n,3)),s.setAttribute("uv",new lt(this.u,2)),s.setAttribute("color",new lt(this.c,3)),s.setIndex(this.i);let r=new nt(s,e);return Object.assign(r,n),t.add(r),r}},ms=(i,e,t)=>{let n=document.createElement("canvas");return n.width=i,n.height=e,t(n.getContext("2d"),i,e),n};function co(i,e,t){let n=new vt(ms(4,4,r=>{r.fillStyle=e,r.fillRect(0,0,4,4)}));n.colorSpace=Ke,n.wrapS=n.wrapT=cn,n.anisotropy=8,n.needsUpdate=!0;let s=new Image;return s.onload=()=>{n.dispose(),n.image=s,n.needsUpdate=!0,t&&t(s)},s.src="assets/street_"+i+".webp",n}function pd({G:i,S:e,FL:t,FW:n,lowPower:s,streetSection:r}){let a=11,o=()=>(a=(a*16807+11)%2147483647,a/2147483647),c=U=>U[Math.floor(o()*U.length)],l=U=>new Ln({roughness:.92,metalness:0,envMapIntensity:.35,...U}),h=co("lot","#8b7a55");h.repeat.set(1/210,1/210);let u=(U,k,H,de,K,A)=>{let T=new mn(k-U,de-H).rotateX(-Math.PI/2),O=T.attributes.uv,se=T.attributes.position;for(let ie=0;ie<O.count;ie++)O.setXY(ie,se.getZ(ie)+(H+de)/2,se.getX(ie)+(U+k)/2);let oe=new nt(T,A);return oe.position.set((U+k)/2,K,(H+de)/2),oe.receiveShadow=!0,e.add(oe),oe};i.lotTex=h;let f=l({map:h,roughness:1});i.apron.push(f),u(-196,2,-12,n+12,-.12,f),u(t-2,t+196,-12,n+12,-.12,f);let m=new Xt(ms(512,512,(U,k)=>{U.fillStyle="#6b6862",U.fillRect(0,0,k,k);for(let H=0;H<9e3;H++){let de=70+o()*70|0;U.fillStyle="rgba("+de+","+(de-3)+","+(de-9)+",.5)",U.fillRect(o()*k,o()*k,2,2)}for(let H=0;H<9;H++)U.fillStyle="rgba(40,38,36,"+(.1+o()*.2)+")",U.beginPath(),U.ellipse(o()*k,o()*k,20+o()*70,10+o()*40,o()*3,0,7),U.fill();U.strokeStyle="rgba(30,28,26,.75)";for(let H=0;H<12;H++){let de=o()*k,K=o()*k;U.lineWidth=1+o()*2,U.beginPath(),U.moveTo(de,K);for(let A=0;A<7;A++)de+=(o()-.5)*70,K+=(o()-.5)*70,U.lineTo(de,K);U.stroke()}}));m.colorSpace=Ke,m.wrapS=m.wrapT=cn,m.repeat.set(1/160,1/160),m.anisotropy=4;let g=l({map:m,roughness:.95});i.tone.push(g),u(-2400,t+2400,-2400,n+2400,-.6,g);let y=co("wall","#8d7f68");y.wrapT=an;let p=l({map:y,vertexColors:!0}),d=l({vertexColors:!0}),b=l({vertexColors:!0,roughness:.55,metalness:.45,envMapIntensity:.8});i.tone.push(p);let v=new $t,_=new $t,M=new $t,x=new $t,S=-196,P=t+196,E=P-S,w=rt(16777215),D=rt(10195844),B=rt(4868164),J=(U,k,H)=>{let de=k>0?S:P,K=k>0?P:S,A=.55;v.quad([[de,0,U],[K,0,U],[K,8,U],[de,8,U]],[0,0,k],[[H,0],[H+E/480,0],[H+E/480,.267],[H,.267]],[[A,A,A],[A,A,A],[1,1,1],[1,1,1]]).quad([[de,8,U],[K,8,U],[K,30,U],[de,30,U]],[0,0,k],[[H,.267],[H+E/480,.267],[H+E/480,1],[H,1]],[[1,1,1],[1,1,1],[1,1,1],[1,1,1]])};J(-9,1,.62),J(n+9,-1,.18),_.box(S,29,-15,P,31.5,-8,60,D),_.box(S,29,n+8,P,31.5,n+15,60,D);let L=31,N=70,V=(U,k,H,de,K,A,T)=>{let O=Math.hypot(H-U,de-k),se=Math.round(O/T);x.quad([[U,K,k],[H,K,de],[H,A,de],[U,A,k]],[0,0,1],[[0,0],[O/9,0],[O/9,(A-K)/9],[0,(A-K)/9]],[[1,1,1],[1,1,1],[1,1,1],[1,1,1]]);for(let oe=0;oe<=se;oe++){let ie=U+(H-U)*oe/se,be=k+(de-k)*oe/se;M.box(ie-.9,K-1,be-.9,ie+.9,A+2.5,be+.9,30,B)}for(let oe of[A,(K+A)/2]){let ie=Math.min(U,H),be=Math.max(U,H),xe=Math.min(k,de),Me=Math.max(k,de);M.box(ie-.4,oe-.6,xe-.4,be+.4,oe+.6,Me+.4,30,B)}};V(S,-11.5,P,-11.5,L,N,72),V(S,n+11.5,P,n+11.5,L,N,72),V(-196,-11.5,-196,n+11.5,0,72,68),V(t+196,-11.5,t+196,n+11.5,0,72,68);let Z=new Xt(ms(64,64,(U,k)=>{U.clearRect(0,0,k,k),U.strokeStyle="#b9b4a6",U.lineWidth=5.5,U.beginPath(),U.moveTo(-4,-4),U.lineTo(k+4,k+4),U.moveTo(-4,k+4),U.lineTo(k+4,-4),U.stroke()}));Z.colorSpace=Ke,Z.wrapS=Z.wrapT=cn,Z.anisotropy=8;let $=new Ca({map:Z,transparent:!0,opacity:.8,side:Wt,depthWrite:!1,color:10131084});v.mesh(p,e,{receiveShadow:!0}),_.mesh(d,e,{castShadow:!s}),M.mesh(b,e,{castShadow:!s}),x.mesh($,e,{renderOrder:2});let Q=[co("brick","#a5835c"),co("brick2","#7d4534")],ne=[0,1].map(()=>{let U=new vt(ms(4,4,k=>{k.fillStyle="#000",k.fillRect(0,0,4,4)}));return U.colorSpace=Ke,U.wrapS=U.wrapT=cn,U.needsUpdate=!0,U});{let U=new Image;U.onload=()=>ne.forEach((k,H)=>{k.dispose(),k.image=ms(512,512,de=>de.drawImage(U,H*512,0,512,512,0,0,512,512)),k.needsUpdate=!0}),U.src="assets/street_glow.webp"}i.blockM=Q.map((U,k)=>l({map:U,vertexColors:!0,emissive:16777215,emissiveMap:ne[k],emissiveIntensity:0}));let he=co("mural","#8d7f68"),pe=l({map:he,vertexColors:!0}),q=l({map:tv(o),vertexColors:!0,alphaTest:.45,roughness:1}),ae=new Mt({vertexColors:!0}),ue=new kn(1,1,1),we=new Vn(1,1,1,12),Se=new Vn(.72,1,1,14),W=(U,k,H,de,K,A,T=0,O=0)=>new Be().compose(new R(U,k,H),new it().setFromEuler(new ir(O,T,0)),new R(de,K,A)),re=(()=>{let U=new hr;return U.moveTo(-29,5),U.lineTo(-29,12),U.lineTo(-17,14),U.lineTo(-11,14),U.lineTo(17,14),U.lineTo(28,13),U.lineTo(30,5),U.lineTo(-29,5),new io(U,{depth:20,bevelEnabled:!0,bevelSize:1.2,bevelThickness:1.6,bevelSegments:1}).translate(0,0,-10)})(),Y=(()=>{let U=new hr;return U.moveTo(-17,14),U.lineTo(-9,21.5),U.lineTo(10,21.5),U.lineTo(18,14),U.lineTo(-17,14),new io(U,{depth:15,bevelEnabled:!0,bevelSize:.8,bevelThickness:1.6,bevelSegments:1}).translate(0,0,-7.5)})(),fe=new kn(18,1.2,17);i.dGroups=[],i.dPulse=[];let I=[{t:["#fff2dc","#f3dcbb","#ffe9c8","#e6cfae"],k:[0,0,0,1],h:[130,250],e:[170,560],gap:[24,130]},{t:["#d9d6bd","#c9c4a4","#e6d9b8"],k:[1,1,0],h:[70,130],e:[110,200],gap:[70,190]},{t:["#ffdcc0","#e8bfa0","#ffcfae"],k:[1,1,1,0],h:[90,170],e:[180,300],gap:[20,90]},{t:["#d5c9e2","#bfb4d4","#e2d6ea"],k:[1,1,0],h:[260,420],e:[330,600],gap:[6,40]},{t:["#ffe6cf","#f0d3bd","#ffeadb"],k:[0,0,1],h:[150,300],e:[170,600],gap:[24,120]}];for(let U=0;U<5;U++){let k=new pn;k.visible=!1,e.add(k),i.dGroups.push(k);let H=I[U],de=[new $t,new $t],K=new $t,A=new $t,T=new $t,O=new $t,se=new $t,oe=(ce,G,ge,Re,Te)=>{if(o()<.55){let ve=ce+(ge-ce)*(.25+o()*.5),me=G+(Re-G)*(.3+o()*.4),De=rt(c(["#5c4130","#6a5140","#4b3a30"]));for(let[He,Ge]of[[-9,-9],[9,-9],[-9,9],[9,9]])A.geo(ue,W(ve+He,Te+11,me+Ge,1.8,24,1.8),B);K.geo(we,W(ve,Te+36,me,14,28,14),De),K.geo(new Qr(16,12,12),W(ve,Te+56,me,1,1,1),rt("#3f3a36"))}if(o()<.7){let ve=ce+(ge-ce)*o()*.7+10,me=(G+Re)/2;K.box(ve,Te,me-14,ve+34,Te+22,me+14,60,rt("#8c7c6a"))}},ie=(ce,G,ge,Re,Te,ve,me)=>{let De=ve?226:220,He=Math.floor(o()*5)/(ve?4:5);de[ve].box(ce,0,G,ge,Te,Re,De,me,He,Math.floor(o()*5)/(ve?5:6),.5,0);let Ge=rt("#b7a58c").multiply(me);K.box(ce-3,Te-7,G-3,ge+3,Te+7,Re+3,60,Ge),K.box(ce-1.5,0,G-1.5,ge+1.5,14,Re+1.5,60,rt("#5f584e")),oe(ce,G,ge,Re,Te)},be=[];for(let ce of[0,1]){let G=-330+o()*40;for(;G<t+260;){let ge=c([150,176,220,264]),Re=c(H.k),Te=H.h[0]+o()*(H.h[1]-H.h[0]),ve=150,me=58+o()*(U===3?14:44),De=ce?n+me:-me,He=rt(c(H.t));ce?ie(G,De,G+ge,De+ve,Te,Re,He):ie(G,De-ve,G+ge,De,Te,Re,He),ge>170&&G>-60&&G<t-100&&be.push([G+ge/2,De,ge,ce]),G+=ge+H.gap[0]+o()*(H.gap[1]-H.gap[0])}}let xe=(ce,G,ge,Re,Te,ve,me,De,He=1)=>{let Ge=[He,He,He],Ne=De?0:.5,_e=Ne+.5;T.quad([[ce,Te,G],[ge,Te,Re],[ge,ve,Re],[ce,ve,G]],me,[[.002,Ne+.004],[.998,Ne+.004],[.998,_e-.004],[.002,_e-.004]],[Ge,Ge,Ge,Ge])};be.forEach(([ce,G,ge,Re],Te)=>{if(Te%2)return;let ve=Math.min(200,ge-14)/2,me=ve*2/3;Re?xe(ce+ve,G-1.6,ce-ve,G-1.6,46,46+me,[0,0,-1],Te>>1&1):xe(ce-ve,G+1.6,ce+ve,G+1.6,46,46+me,[0,0,1],Te>>1&1^1)});for(let ce of[0,1]){let G=-420+o()*30;for(;G<n+400;){let me=c([176,220,264,308]),De=c(H.k),He=H.e[0]+o()*(H.e[1]-H.e[0]),Ge=ce?t+330+o()*26:-330-o()*26,Ne=rt(c(H.t));ie(ce?Ge:Ge-200,G,ce?Ge+200:Ge,G+me,He,De,Ne),G+=me+(o()<.5?H.gap[1]*.55:4)}let ge=ce?t+327:-327,Re=[ce?-1:1,0,0],Te=ce?[-60,150]:[n+60,n-150],ve=ce?[n-130,n+70]:[130,-70];xe(ge,Te[0],ge,Te[1],8,78,Re,0),xe(ge,ve[0],ge,ve[1],8,75,Re,1);for(let me of[-30,n+10]);for(let me=0;me<5;me++){if(o()<.2)continue;let De=-60+me*150+o()*40,He=ce?t+232:-232,Ge=rt(c(["#7d3327","#3d4c5a","#8b8577","#2c2d30","#8a6a2f","#4c5f4a","#c3bdb0"])),Ne=W(He,0,De,1.1,1.1,1.1,Math.PI/2);A.geo(re,Ne,Ge),K.geo(Y,Ne,rt("#1d2226")),A.geo(fe,new Be().multiplyMatrices(Ne,W(.5,22,0,1,1,1)),Ge);for(let[_e,F]of[[-18,-10],[-18,10],[19,-10],[19,10]])K.geo(we,new Be().multiplyMatrices(Ne,W(_e,5.4,F,5.4,4,5.4,0,Math.PI/2)),rt("#1a1917"))}}let Me=(ce,G,ge,Re)=>{K.geo(Se,W(ce,34*ge,G,5*ge,68*ge,5*ge),rt("#4a3a2b"));for(let Te=0;Te<3;Te++){let ve=Te*Math.PI/3+o(),me=Math.cos(ve)*52*ge,De=Math.sin(ve)*52*ge,He=Ae=>[Re.r*Ae,Re.g*Ae,Re.b*Ae],Ge=[[ce-me,38*ge,G-De],[ce+me,38*ge,G+De],[ce+me,142*ge,G+De],[ce-me,142*ge,G-De]],Ne=[[0,0],[1,0],[1,1],[0,1]],_e=[He(.6),He(.6),He(1.1),He(1.1)],F=[0,.8,.6*(G<0?1:-1)];O.quad(Ge,F,Ne,_e),O.quad([Ge[1],Ge[0],Ge[3],Ge[2]],F,[Ne[1],Ne[0],Ne[3],Ne[2]],[_e[1],_e[0],_e[3],_e[2]])}},Ie=(ce,G,ge,Re=0)=>A.box(ce-42,Re,G-17,ce+42,Re+34,G+17,40,rt(ge));if(U===0){for(let ce of[250,330,660,740,1010,1130])Me(ce+o()*30,n+38,.95+o()*.25,rt("#59602c"));for(let ce of[90,880])Me(ce,-36,.9,rt("#666327"));Ie(480,-36,"#8a4a2c"),Ie(505,-36,"#46606a",34),Ie(960,-38,"#5c6b45"),Ie(150,n+36,"#8a4a2c")}if(U===1){for(let ce=0;ce<13;ce++)Me(-20+ce*98+o()*40,n+34+o()*20,1+o()*.5,rt("#5b6b2f")),Me(20+ce*98+o()*40,-34-o()*20,1+o()*.5,rt("#546429"));for(let ce of[-232,t+232])for(let G=0;G<5;G++)Me(ce,-40+G*150,1.4+o()*.4,rt("#56662c"))}if(U===2)for(let[ce,G,ge]of[[180,-150,330],[430,n+160,300],[640,-170,380],[900,n+150,340],[1080,-150,300],[-390,120,430],[-400,400,380],[t+390,140,400],[t+400,420,440]]){K.geo(Se,W(ce,ge/2,G,20,ge,20),rt("#7c4a38"));for(let Re of[.8,.9])K.geo(we,W(ce,ge*Re,G,17,9,17),rt("#cbb8a2"));se.geo(we,W(ce,ge+2,G,13,5,13),rt("#ff7a30"))}if(U===3){for(let[ce,G,ge,Re,Te]of[[200,-57,90,60,"#ff4f8f"],[560,-57,110,74,"#34d6e6"],[930,-57,96,60,"#b86cff"],[340,n+57,100,66,"#ffb13a"],[760,n+57,112,74,"#ff4f8f"],[1060,n+57,92,60,"#34d6e6"]]){let ve=rt(Te);se.box(ce-9,ge,G-2,ce+9,ge+Re,G+2,40,ve),A.box(ce-11,ge-2,G-3+(G<0?-2:2),ce+11,ge+Re+2,G+3+(G<0?-2:2),40,rt("#17151c"))}for(let ce=0;ce<5;ce++){let G=120+ce*240;for(let ge=0;ge<=22;ge++){let Re=ge/22,Te=-12+Re*(n+24),ve=118-Math.sin(Re*Math.PI)*26;se.geo(ue,W(G+Math.sin(ge)*3,ve,Te,2.2,2.8,2.2),rt(ge%3?"#ffd58a":"#ffb35c"))}}}if(U===4){for(let[ce,G,ge,Re]of[[-620,60,130,900],[-700,330,170,1080],[-600,560,120,820],[t+620,0,140,960],[t+700,300,170,1120],[t+610,540,120,860]])de[0].box(ce-ge/2,0,G-ge/2,ce+ge/2,Re,G+ge/2,150,rt("#9fb3cf"),0,0,1);for(let ce of[380,820])Me(ce,n+38,.95,rt("#5f6a35"))}de.forEach((ce,G)=>ce.mesh(i.blockM[G],k)),K.mesh(d,k),A.mesh(b,k),T.mesh(pe,k),O.mesh(q,k),se.mesh(ae,k)}i.dGroups[0].visible=!0;{let U=ms(64,64,K=>{let A=K.createRadialGradient(32,32,2,32,32,32);A.addColorStop(0,"rgba(255,246,215,1)"),A.addColorStop(.3,"rgba(255,226,160,.4)"),A.addColorStop(1,"rgba(255,220,150,0)"),K.fillStyle=A,K.fillRect(0,0,64,64)}),k=new Xt(U);k.colorSpace=Ke,i.beamMat=new Mt({color:16773840,transparent:!0,opacity:.05,blending:cs,depthWrite:!1,side:Wt}),i.glowMat=new Zr({map:k,color:16774358,transparent:!0,opacity:.8,blending:cs,depthWrite:!1});let H=new $t,de=new $t;for(let K of[-120,220,560,900,1240])for(let A of[0,1]){let T=A?n+17:-17,O=A?-1:1,se=T+O*30;H.geo(Se,W(K,64,T,2,128,2),B),H.geo(ue,W(K,127,T+O*15,1.6,1.6,32),B),H.geo(ue,W(K,126,se,6,3,14),B),de.geo(ue,W(K,124,se,4.5,1,11),rt("#fff0cc"));let oe=new ga(i.glowMat);oe.position.set(K,122,se),oe.scale.set(54,54,1),e.add(oe);let ie=new nt(new Qr(74,122,14,1,!0),i.beamMat);ie.position.set(K,61,se+O*8),e.add(ie)}H.mesh(b,e),de.mesh(ae,e)}i.fans=[];let le=(U,k,H,de,K,A)=>{for(let T=0;T<de;T++){let O=(T-(de-1)/2)*(8.5+o()*3);i.fans.push({x:U+(A?o()*7:O),y:H+o()*1.5,z:k+(A?O:(K?1:-1)*o()*6),crew:.35+o()*.65,design:Math.floor(o()*7),phase:o()*6.28,size:21+o()*4})}};for(let U of[0,1])for(let k=20+o()*40;k<t-10;k+=s?120:88+o()*50)le(k,U?n+19:-19,15,2+Math.floor(o()*5),U,0);for(let U of[0,1])for(let k=30+o()*40;k<n-10;k+=110+o()*60)le(U?t+203:-203,k,0,2+Math.floor(o()*4),U,1);i.updateStands=r(i.fans);{let U=new $t;for(let k of[100,t-100])for(let H of[2,n-2])U.geo(ue,W(k,.6,H,6,1.2,6),rt("#26221f")),U.geo(new Vn(.6,2.5,10,12),W(k,6,H,1,1,1),rt("#e0561c")),U.geo(new Vn(1.35,1.75,2.2,12),W(k,6.6,H,1.04,1,1.04),rt("#e9e2d2"));U.mesh(d,e,{castShadow:!s})}}function tv(i){let e=ms(256,256,n=>{for(let s=0;s<1500;s++){let r=i()*6.283,a=Math.sqrt(i()),o=.78+.2*Math.sin(r*5+1),c=128+Math.cos(r)*a*118*o,l=128+Math.sin(r)*a*112*o,h=(1-l/256)*.55+i()*.5,u=60+h*165|0;n.fillStyle="rgb("+u+","+u+","+(u*.8|0)+")",n.beginPath(),n.ellipse(c,l,4+i()*6,2+i()*3.5,i()*3,0,7),n.fill()}}),t=new Xt(e);return t.colorSpace=Ke,t}var z={ready:!1,failed:!1,on:!1},Qn=960,un=540,Fd=470,Ti=150,nv=72,Rt,st,$n,qt,_s;var Yi={};var bn,lo,ys,md="",Ph,Lh,Oe,Ei,si=!1,fn=new Map,Mi=new Map,ic=i=>{let e=atob(i),t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return t.buffer};var It=[];function iv(i,e){let t=a=>{let o={};return a.scene.updateMatrixWorld(!0),a.scene.traverse(c=>{c.isBone&&(o[c.name]=c.getWorldQuaternion(new it))}),o},n=t(i),s=t(e),r=a=>new R(0,1,0).applyQuaternion(a);for(let a of["Left","Right"]){if(!n[a+"Arm"]||!s[a+"Arm"]||r(n[a+"Arm"]).angleTo(r(s[a+"Arm"]))<.45)continue;let o=s[a+"Shoulder"];for(let c of[a+"Arm",a+"ForeArm",a+"Hand"]){let l=new it().setFromUnitVectors(r(s[c]),r(n[c])).multiply(s[c]);e.rest[c]=o.clone().invert().multiply(l),o=l}}}function gd(i,e,t){let n=i.clone(),s=new it,r=new it;for(let a of n.tracks){let o=a.name.match(/^(.*)\.(quaternion|position)$/);if(!o)continue;let c=o[1];if(o[2]==="quaternion"&&e.rest[c]&&t.rest[c]){r.copy(e.rest[c]).invert();let l=a.values;for(let h=0;h<l.length;h+=4)s.set(l[h],l[h+1],l[h+2],l[h+3]).multiply(r).multiply(t.rest[c]),l[h]=s.x,l[h+1]=s.y,l[h+2]=s.z,l[h+3]=s.w}else if(o[2]==="position"&&c==="Hips"&&e.hipY&&t.hipY){let l=t.hipY/e.hipY,h=a.values;for(let u=0;u<h.length;u++)h[u]*=l}}return n}function sv(i){for(let e of i.tracks)if(/Hips\.position$/.test(e.name)){let t=e.values;for(let n=0;n<t.length;n+=3)t[n]=t[0],t[n+2]=t[2]}return i}var Xi=[[0,2.13],[.25,2.16],[.5,2.07],[.77,1.98],[.88,2.18],[.96,2.48],[1.04,2.92],[1.13,3.02],[1.3,2.98],[1.55,2.8]];function rv(i){let e=new it,t=new it,n=new it,s=new R(0,1,0),r=a=>{if(a<=Xi[0][0])return Xi[0][1];for(let o=1;o<Xi.length;o++)if(a<=Xi[o][0]){let c=Xi[o-1],l=Xi[o];return c[1]+(l[1]-c[1])*((a-c[0])/(l[0]-c[0]))}return Xi[Xi.length-1][1]};for(let a of i.tracks){if(!/Hips\.quaternion$/.test(a.name))continue;let o=a.times,c=a.values;for(let l=0;l<o.length;l++){let h=l*4;e.set(c[h],c[h+1],c[h+2],c[h+3]),t.setFromAxisAngle(s,-r(o[l])),e.premultiply(t),l>0&&e.dot(n)<0&&e.set(-e.x,-e.y,-e.z,-e.w),n.copy(e),c[h]=e.x,c[h+1]=e.y,c[h+2]=e.z,c[h+3]=e.w}}return i}z.init=function(i,e){try{_s=i,si=matchMedia("(pointer:coarse)").matches||/Android/i.test(navigator.userAgent),ii.start(si),qt=document.createElement("canvas"),qt.style.cssText="position:fixed;z-index:1;display:none;pointer-events:none;background-repeat:repeat-x;background-color:#11141f",_s.parentNode.insertBefore(qt,_s),_s.style.position="relative",_s.style.zIndex="2",Rt=new qr({canvas:qt,antialias:!si,alpha:!0,powerPreference:"high-performance"}),Rt.setClearColor(0,0),Rt.outputColorSpace=Ke,Rt.toneMapping=Hl,Rt.toneMappingExposure=1.12,Rt.shadowMap.enabled=!0,Rt.shadowMap.type=Ol,st=new Yr,st.fog=new ma(1119263,780,2200);{let n=new or(Rt),s=new Yr;s.background=new Ue(791332);let r=(a,o,c,l,h,u,f,m)=>{let g=new nt(new mn(o,c),new Mt({color:a,side:Wt}));g.position.set(l,h,u),g.rotation.set(f||0,m||0,0),s.add(g)};r(16774620,18,8,0,16,-14,Math.PI*.35,0),r(14414591,18,8,0,16,14,-Math.PI*.35,0),r(5428991,12,6,-18,8,0,0,Math.PI*.5),r(10747719,12,6,18,8,0,0,-Math.PI*.5),r(1718301,36,36,0,-14,0,-Math.PI*.5,0),st.environment=n.fromScene(s,.04).texture,n.dispose()}$n=new Pt(2*Math.atan((un-Ti)/Fd)*180/Math.PI,Qn/(2*(un-Ti)),6,4e3),$n.setViewOffset(Qn,2*(un-Ti),0,un-Ti-Ti,Qn,un),z.hemi=new Da(13952255,4210785,1.35),st.add(z.hemi),bn=new ds(16775403,2.25),bn.castShadow=!0;let t=si?1024:2048;bn.shadow.mapSize.set(t,t),Object.assign(bn.shadow.camera,{left:-330,right:330,top:330,bottom:-330,near:10,far:1200}),bn.shadow.bias=-4e-4,bn.shadow.normalBias=.25,st.add(bn),st.add(bn.target),z.rim=new ds(9426687,1.82),z.rim.position.set(0,145,-320),st.add(z.rim),cv(e)}catch(t){z.failed=!0,z.err=String(t)}};function ov(i,e){let t=document.createElement("canvas");t.width=1024,t.height=512;let n=t.getContext("2d"),s="#10172c",r="#fff5db",a=["#28dada","#abef43","#ff8a32","#bb86ff","#ffcf43"][i]||"#28dada",o=["#9f5037","#ecad79","#643b36","#f2c499","#be7951","#683634","#d99566","#edb485"],c=(f,m,g,y,p)=>{n.fillStyle=p,n.fillRect(f,m,g,y)},l=(f,m,g,y,p)=>{n.fillStyle=p,n.beginPath(),n.ellipse(f,m,g,y,0,0,7),n.fill()},h=(f,m,g)=>{n.strokeStyle=g,n.lineWidth=m,n.beginPath();for(let[y,p]of f)n.lineTo(y,p);n.stroke()};n.lineJoin=n.lineCap="round";for(let f=0;f<8;f++)for(let m=0;m<4;m++){n.save(),n.translate(128*f,128*m);let g=["#8a3a2c","#e6e0d2","#2b3038","#5b6b3a","#c08a2e","#3c5a80","#6d6a66","#a33b32"][f],y=o[f],p=["#271829","#6a3428","#1b1726","#482541","#e4ab44","#10172c","#332539","#fc814a"][f],d=14+f%3*3,b=(f+i)%5;for(let _ of[-1,1]){let M=64+_*10,x=M+_*(f%3+2);h([[M,88],[x,106],[x+_*2,119]],14,f%2?s:"#334566"),c(x-7,117,16,7,r);let S=m===2||m===1&&_===1,P=S?[64+_*36,10]:m===3?[64+_*6,57]:[64+_*22,82],E=[[64+_*d,61],[64+_*(S?32:28),S?38:73],P];h(E,14,s),h(E,10,g),l(...P,6,7,y)}if(c(62-d,52,2*d+4,44,s),c(64-d,53,2*d,38,g),f%3===0?(c(61,54,6,37,s),c(65-d,72,2*d-2,4,r)):f%3===1?h([[64-d,61],[63+d,82]],6,s):(c(56,65,16,12,r),c(60,68,8,6,s)),l(64,38,18,19,p),f%3===2)for(let _=-1;_<=1;_++)l(64+14*_,26+6*Math.abs(_),11,12,p);if(l(64,40,14,16,y),b===0&&(l(64,27,17,10,a),c(45,26,38,7,s)),b===1&&(l(64,26,17,8,g),c(48,28,42,5,r)),b===2&&(c(46,26,36,6,a),c(46,31,5,15,s)),b===3&&(l(64,17,8,8,p),c(49,29,30,4,a)),b===4)for(let _ of[46,76])c(_,31,7,15,a);f%2&&c(49,35,30,7,s);for(let _ of[56,69])c(_,36,4,5,f%2?a:s);if(l(64,48,5,m===2?5:2,s),c(60,46,8,2,r),f===7){h([[38,86],[16,11]],4,s);let _=m%2?5:-3;n.fillStyle=a,n.beginPath(),n.moveTo(17,6),n.lineTo(102,9+_),n.lineTo(90,22),n.lineTo(104,32+_),n.lineTo(22,34),n.fill(),n.font="900 21px Impact,sans-serif",n.fillStyle=s,n.fillText(["PIER 7","YARDS","FORGE","NIGHT","SKY"][i]||"7",29,26)}n.globalCompositeOperation="source-atop";let v=n.createLinearGradient(36,22,77,118);v.addColorStop(0,"rgba(255,233,189,.17)"),v.addColorStop(.45,"rgba(22,23,58,.06)"),v.addColorStop(1,"rgba(5,12,45,.52)"),c(0,0,128,128,v),n.restore()}let u=new Xt(t);return u.colorSpace=Ke,u}function av(i){let e=new Fa().copy(new mn(1,1)),t=[],n=[];for(let o of i)t.push(o.x,o.y,o.z),n.push(o.design,o.size,o.phase,o.crew);e.setAttribute("seat",new Kn(new Float32Array(t),3)),e.setAttribute("fan",new Kn(new Float32Array(n),4)),e.instanceCount=i.length;let s={clock:{value:0},energy:{value:new ye(.2,.2)},ballX:{value:600},near:{value:0},atlas:{value:null}},r=new zn({uniforms:s,side:Wt,vertexShader:`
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
   shade=.55+fan.w*.12+wave*.1;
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
 }`}),a=new nt(e,r);return a.frustumCulled=!1,st.add(a),(o,c)=>{if(a.visible=!o.solo,!a.visible)return;let l=o.mood?.k||0,h=l+"_"+o.teams.map(g=>g.c1).join("_");h!==z._cKey&&(s.atlas.value?.dispose(),s.atlas.value=ov(l,o.teams),z._cKey=h),s.clock.value=o.quietMotion?0:o.now*.001;let u=1-Math.exp(-c*5),f=s.energy.value,m=o.fan||[o.crowd??.2,o.crowd??.2];f.x+=(m[0]-f.x)*u,f.y+=(m[1]-f.y)*u,s.ballX.value+=((o.fanX??o.ball?.x??600)-s.ballX.value)*u,s.near.value+=((o.fanX!=null||o.replay?1:0)-s.near.value)*u}}function cv(i){z.tone=[],z.apron=[];let e=z.FL=i.FL,t=z.FW=i.FW;ys=new vt,ys.colorSpace=Ke,ys.anisotropy=8,ys.flipY=!1;let{fNorm:n,fRough:s}=(()=>{let p=document.createElement("canvas"),d=document.createElement("canvas");p.width=p.height=d.width=d.height=128;let b=p.getContext("2d"),v=d.getContext("2d"),_=b.createImageData(128,128),M=v.createImageData(128,128);for(let P=0;P<128;P++)for(let E=0;E<128;E++){let w=(P*128+E)*4,D=Math.sin(E*12.7+P*31.1)*43758.5453,B=D-Math.floor(D),J=Math.sin(E*27.3+P*11.9)*19371.13,L=J-Math.floor(J),N=(B-.5)*72,V=(L-.5)*72;_.data[w]=128+N,_.data[w+1]=128+V,_.data[w+2]=245,_.data[w+3]=255;let Z=Math.round(182+(B-.5)*46+(E%16<8?-12:12));M.data[w]=M.data[w+1]=M.data[w+2]=Z,M.data[w+3]=255}b.putImageData(_,0,0),v.putImageData(M,0,0);let x=new Xt(p),S=new Xt(d);return x.wrapS=x.wrapT=S.wrapS=S.wrapT=cn,x.repeat.set(34,18),S.repeat.set(34,18),{fNorm:x,fRough:S}})(),r=new mn(e,t+24);r.rotateX(-Math.PI/2);let a=r.attributes.uv,o=r.attributes.position;for(let y=0;y<a.count;y++){let p=o.getX(y)+e/2,d=o.getZ(y)+(t+24)/2;a.setXY(y,d/(t+24),p/e)}lo=new nt(r,new Ln({map:ys,normalMap:n,normalScale:new ye(.35,.35),roughness:1,metalness:0,envMapIntensity:.45})),lo.material.onBeforeCompile=y=>{y.uniforms.grain={value:z.lotTex},y.fragmentShader=`uniform sampler2D grain;
`+y.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
{vec2 q=vMapUv*vec2(`+(t+24).toFixed(1)+","+e.toFixed(1)+")/58.;vec3 a=texture2D(grain,q).rgb,b=texture2D(grain,q*.31+.37).rgb;float k=dot(a,vec3(.33))/.19*.6+dot(b,vec3(.33))/.19*.4;diffuseColor.rgb*=mix(1.,clamp(k,.45,1.7),.8);}")},lo.position.set(e/2,0,t/2),lo.receiveShadow=!0,st.add(lo);{let y=document.createElement("canvas");y.width=64,y.height=32;let p=y.getContext("2d"),d=p.createRadialGradient(32,16,3,32,16,30);d.addColorStop(0,"rgba(22,16,10,.62)"),d.addColorStop(.55,"rgba(28,22,14,.36)"),d.addColorStop(1,"rgba(22,16,10,0)"),p.fillStyle=d,p.fillRect(0,0,64,32);let b=new Xt(y);b.colorSpace=Ke;let v=new Mt({map:b,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),_=new mn(14,5.5);_.rotateX(-Math.PI/2),z._scuffs=[],z._scI=0;for(let M=0;M<(si?28:56);M++){let x=new nt(_,v);x.visible=!1,x.position.y=.16,st.add(x),z._scuffs.push(x)}z.addScuff=(M,x,S,P)=>{if(!z._scuffs||!z._scuffs.length)return;let E=z._scuffs[z._scI++%z._scuffs.length];E.visible=!0,E.position.set(M,.16,x),E.rotation.y=-S;let w=P?1.55:.88;E.scale.set(w,1,P?1.2:.85)},z.clearScuffs=()=>{z._scuffs&&z._scuffs.forEach(M=>M.visible=!1),z._scI=0}}pd({G:z,S:st,FL:e,FW:t,lowPower:si,streetSection:av}),z.endCaps=[0,e].map(y=>{let p=new nt(new mn(4,t).rotateX(-Math.PI/2),new Mt({color:16777215,transparent:!0,opacity:.62,depthWrite:!1}));return p.position.set(y,.2,t/2),st.add(p),p});let c=y=>{let p=new nt(new mn(3,t).rotateX(-Math.PI/2),new Mt({color:y,transparent:!0,opacity:.78,depthWrite:!1}));return p.position.y=.25,st.add(p),p};if(Ph=c(3099096),Lh=c(14858540),!si){let p=new Float32Array(420),d=new Float32Array(420);for(let S=0;S<140;S++)p[S*3]=Math.random()*e,p[S*3+1]=8+Math.random()*115,p[S*3+2]=-40+Math.random()*(t+80),d[S*3]=Math.random()*6.28,d[S*3+1]=.6+Math.random()*.9,d[S*3+2]=Math.random();let b=new bt;b.setAttribute("position",new ut(p,3));let v=document.createElement("canvas");v.width=v.height=32;{let S=v.getContext("2d"),P=S.createRadialGradient(16,16,1,16,16,15);P.addColorStop(0,"rgba(255,255,255,1)"),P.addColorStop(.45,"rgba(255,255,255,.45)"),P.addColorStop(1,"rgba(255,255,255,0)"),S.fillStyle=P,S.fillRect(0,0,32,32)}let _=new Xt(v);_.colorSpace=Ke;let M=new us({map:_,size:5.5,color:10217727,transparent:!0,opacity:.48,blending:cs,depthWrite:!1}),x=new lr(b,M);x.frustumCulled=!1,st.add(x),z.atmo={pts:x,mat:M,pos:p,seed:d,N:140,cfg:[{col:16768166,sz:3.2,op:.3,vx:9,vy:2,sw:10},{col:15265960,sz:3.6,op:.4,vx:4,vy:2,sw:14},{col:16747068,sz:4.2,op:.6,vx:6,vy:24,sw:12},{col:13219583,sz:3.2,op:.26,vx:-5,vy:5,sw:10},{col:16767398,sz:3.2,op:.28,vx:3,vy:4,sw:8}]}}{let y=document.createElement("canvas");y.width=y.height=64;let p=y.getContext("2d"),d=p.createRadialGradient(32,32,4,32,32,30);d.addColorStop(0,"rgba(0,0,0,.55)"),d.addColorStop(.6,"rgba(0,0,0,.22)"),d.addColorStop(1,"rgba(0,0,0,0)"),p.fillStyle=d,p.fillRect(0,0,64,64),z._shTex=new Xt(y),z._shMat=new Mt({map:z._shTex,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1})}{let y=new Ra(1,22,14),p=y.attributes.position;for(let v=0;v<p.count;v++){let _=p.getX(v),M=p.getY(v),x=p.getZ(v),S=Math.min(1,Math.abs(_)),P=1-S*S*.18;p.setXYZ(v,_,M*P,x*P)}y.computeVertexNormals(),Oe=new nt(y,new Ln({color:9325084,roughness:.44,metalness:.06,envMapIntensity:1.05})),Oe.scale.set(1.76,1.04,1.04),Oe.castShadow=!0,st.add(Oe);let d=new Mt({color:16316144}),b=new nt(new kn(.64,.05,.07),d);b.position.y=.99,Oe.add(b);for(let v=-2;v<=2;v++){let _=new nt(new kn(.055,.055,.26),d);_.position.set(v*.13,.985-Math.abs(v)*.008,0),Oe.add(_)}for(let v of[-.56,.56]){let _=new nt(new Vn(.76,.76,.11,16,1,!0),d);_.rotation.z=Math.PI/2,_.position.x=v,Oe.add(_)}}Ei=new nt(new mn(14,14).rotateX(-Math.PI/2),new Mt({map:z._shTex,transparent:!0,opacity:.65,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2})),Ei.position.y=.24,st.add(Ei);let l=new Wa,h=(y,p)=>{let d={scene:y.scene,run:y.animations[0],rest:{},clips:{}};y.scene.traverse(_=>{if(_.isBone&&(d.rest[_.name]=_.quaternion.clone()),_.isMesh&&(_.castShadow=!0,_.frustumCulled=!1,_.material&&(_.material.metalness=.14,_.material.roughness=.62,_.material.envMapIntensity=1.08,d.tex=_.material.map),_.isSkinnedMesh))try{xv(d,_,p)}catch{}}),y.scene.updateMatrixWorld(!0);let b=0,v=1e9;return y.scene.traverse(_=>{if(_.isBone){let M=_.getWorldPosition(new R).y;_.name==="head_end"&&(b=M,d.heY=_.position.y),/ToeBase/.test(_.name)&&(v=Math.min(v,M)),_.name==="Hips"&&(d.hipY=_.position.y,d.hipP=_.position.clone())}}),d.h=Math.max(.5,b-v),d};Fh=i.gear||null,i.detail&&i.detail.forEach((y,p)=>{let d=new Image,b=kd[p]=new vt(d);b.flipY=!1,b.anisotropy=4,d.onload=()=>{b.needsUpdate=!0},d.src="data:image/webp;base64,"+y});let u=i.bodies||[i.base],f=i.bodies?1:0,m=u.length+Object.keys(i.clips).length,g=()=>{if(--m>0)return;let y=It[f];if(!y){z.failed=!0;return}Yi.run=y.run;for(let p in Yi)y.clips[p]=Yi[p];It.forEach((p,d)=>{if(!(!p||p===y)){d>9&&(iv(y,p),p.run=gd(y.run,y,p)),p.clips.run=p.run;for(let b in Yi)b!=="run"&&(p.clips[b]=gd(Yi[b],y,p))}}),z.loadedClips=Object.keys(Yi),z.ready=!0};u.forEach((y,p)=>l.parse(ic(y),"",d=>{It[p]=h(d,p),g()},d=>{It[p]=null,g()}));for(let y in i.clips)l.parse(ic(i.clips[y]),"",p=>{let d=sv(p.animations[0]);Yi[y]=y==="throw"?rv(d):d,g()},p=>g())}var xd=[[.71,.74,.37,.35],[.77,.81,.36,.36],[.8,.81,.39,.37],[.73,.76,.43,.37],[.65,.71,.38,.37],[.76,.78,.39,.38],[.73,.82,.4,.39],[.67,.71,.36,.33],[.66,.69,.37,.39],[.74,.68,.39,.32],[.76,.8,.37,.35],[.72,.76,.38,.36],[.76,.8,.38,.36],[.78,.81,.38,.36]],jt=(i,e,t)=>{let n=Math.max(0,Math.min(1,(t-i)/(e-i)));return n*n*(3-2*n)};function lv(i,e,t){let n=e.geometry,s=n.attributes.position,r=n.attributes.skinIndex,a=n.attributes.skinWeight,o=e.skeleton,c=s.count,l=_=>o.bones.findIndex(M=>M.name===_),h=l("Head"),u=l("Hips"),f=l("Spine"),m=new Float32Array(c*2),g=new R,y=new R().setFromMatrixPosition(o.boneInverses[u].clone().invert()),p=1e9,d=-1e9;for(let _=0;_<c;_++)g.fromBufferAttribute(s,_).applyMatrix4(e.bindMatrix),p=Math.min(p,g.y),d=Math.max(d,g.y);let b=1.7/(d-p),v=(_,M,x)=>{if(x<=0)return;let S=[];for(let w=0;w<4;w++)S.push([r.getComponent(_,w),a.getComponent(_,w)*(1-x)]);S.sort((w,D)=>D[1]-w[1]),S[3]=[M,0];let P=0;for(let w=0;w<3;w++)P+=S[w][1];let E=P>0?(1-x)/P:0;for(let w=0;w<3;w++)S[w][1]*=E;S[3][1]=1-(S[0][1]+S[1][1]+S[2][1]),S.sort((w,D)=>D[1]-w[1]);for(let w=0;w<4;w++)r.setComponent(_,w,S[w][0]),a.setComponent(_,w,S[w][1])};for(let _=0;_<c;_++){g.fromBufferAttribute(s,_).applyMatrix4(e.bindMatrix);let M=Math.abs(g.x-y.x)*b,x=(g.y-p)*b,S=(y.z-g.z)*b,P=0,E=0;for(let w=0;w<4;w++)r.getComponent(_,w)===h&&(E+=a.getComponent(_,w));if(E>.5&&(t===0?P=jt(.07,.17,M):t===1?P=jt(.09,.19,M):t===5?P=M>.07?jt(1.58,1.7,x)*1.2:0:t===7?P=Math.max(jt(.08,.21,M),jt(1.55,1.7,x)):t===12?P=jt(1.6,1.7,x)*jt(.03,.07,M)*.7:t===8&&(P=Math.max(jt(.12,.3,M)*jt(1.36,1.46,x),M<.12?jt(1.56,1.66,x):0))),t===6&&M<.12&&x<1.02){let w=jt(.13,.21,S);v(_,u,w),m[2*_+1]=Math.pow(jt(.16,.85,S),1.3)*2.2}if(t===8&&x>1.08&&x<1.5&&E<.5){let w=Math.max(jt(.088,.108,S),jt(.235,.25,M)*jt(.055,.075,S)*(x>1.12?1:0));v(_,f,w),m[2*_+1]=w*jt(.1,.5,M)*1.5}m[2*_]=P}r.needsUpdate=a.needsUpdate=!0,n.setAttribute("flop",new ut(m,2))}var hv={6:"Hips",8:"Spine"},uv=[1,1,0,0,0,1,1,1,1,0,0,0,1,0],mr=new R,_d=new Be,fv=new qe;function dv(i,e,t,n){if(!(i.mats.length&&i.mats[0].userData.kitU))return;i.blT=(i.blT==null?Math.random()*4:i.blT)-n,i.blT<-.17&&(i.blT=1.4+Math.random()*3.6);let r=/^(knock|bighit)/.test(e.clip),a=/^(rocked|stumble|fall|sitfall|getup|trip)/.test(e.clip),o=Math.max(i.blT<0?Math.sin(Math.min(1,-i.blT/.17)*Math.PI)*1.15:0,r?1.1:a?.42:0);i.lidv=(i.lidv||0)+(o-(i.lidv||0))*Math.min(1,n*38),z._lid!=null&&(i.lidv=z._lid);for(let l of i.mats)l.userData.kitU&&(l.userData.kitU.blink.value=i.lidv<.03?0:i.lidv);if(!uv[i.bi])return;let c=Math.min(.033,Math.max(.001,n));i.swT=(i.swT||0)+c,i.sk3||(i.sk3=[],i.o.traverse(l=>{l.isSkinnedMesh&&i.sk3.push(l)})),i.root.updateMatrixWorld(!0);for(let l of["Head",hv[i.bi]]){let h=l&&i.bn[l];if(!h)continue;let u=l==="Head",f=(i.soft=i.soft||{})[l]||(i.soft[l]={p:new R,u:new R,x:new R,v:new R,cold:1});mr.setFromMatrixPosition(h.matrixWorld),u&&mr.addScaledVector(Si.setFromMatrixColumn(h.matrixWorld,1).normalize(),4),(f.cold||t.repReset||mr.distanceToSquared(f.p)>900)&&(f.p.copy(mr),f.u.set(0,0,0),f.x.set(0,0,0),f.v.set(0,0,0),f.cold=0),ei.copy(mr).sub(f.p).divideScalar(c),f.p.copy(mr),sc.copy(ei).sub(f.u),f.u.copy(ei);let m=u?260:i.bi===6?46:120,g=u?11:i.bi===6?5.5:9,y=u?2.6:i.bi===6?4.2:3;f.v.addScaledVector(sc,u?-.55:-.5).addScaledVector(f.x,-m*c).multiplyScalar(Math.exp(-g*c)),f.v.y-=0,f.x.addScaledVector(f.v,c);let p=f.x.length();p>y&&(f.x.multiplyScalar(y/p),f.v.multiplyScalar(.6)),wi.copy(f.x);let d=Math.min(1,(e.speed||0)/140);i.bi===6&&!u&&(jn.setFromMatrixColumn(h.matrixWorld,0).normalize(),wi.addScaledVector(jn,Math.sin(i.swT*(2.1+d*5)+i.ph)*(1.5+d*.6)),wi.y+=.3+Math.sin(i.swT*1.3)*.25),i.bi===8&&!u&&(wi.y+=Math.sin(i.swT*(3+d*15)+i.ph)*(.75+d*1.1));let b=i.sk3[0],v=b.skeleton.bones.indexOf(h);_d.copy(h.matrixWorld).multiply(b.skeleton.boneInverses[v]).multiply(b.bindMatrix),wi.applyMatrix3(fv.setFromMatrix4(_d).invert());for(let _ of i.mats)_.userData.kitU&&_.userData.kitU[u?"swH":"swB"].value.copy(wi)}}var yd=[[.42,.16,.12],[.14,.05,0],[.04,0,0],[0,0,0],[.5,.2,.14],[.1,.04,0],[.12,.04,0],[.42,.16,.12],[.42,.2,.12],[.12,.05,0],[.06,.03,0],[.3,.12,.06],[.1,.04,0],[.06,.02,0]],pv=[1,1,1,1,.92,.94,1,.88,.76,1,.92,1,1,1.04];function Od(i){let e=i.skeleton,t={};return e.bones.forEach((n,s)=>{t[n.name]=new R().setFromMatrixPosition(e.boneInverses[s].clone().invert())}),t}function mv(i,e){let t=i.geometry,n=t.attributes.position,s=t.attributes.skinIndex,r=t.attributes.skinWeight,a=i.skeleton;if(!n||!s||!r||!a||t.userData.street)return;t.userData.street=1;let o=Od(i),[c,l,h]=yd[e]||yd[1],u=pv[e]||1,f=[];a.bones.forEach((b,v)=>{let _=b.name,M=/^(Left|Right)(Shoulder|Arm|ForeArm|Hand|UpLeg|Leg)$/.exec(_),x=null;if(M){let S={Shoulder:"Arm",Arm:"ForeArm",ForeArm:"Hand",UpLeg:"Leg",Leg:"Foot"}[M[2]];M[2]==="Hand"?x=h&&{a:o[_],k:h}:x={a:o[_],b:o[M[1]+S],k:M[2]==="Shoulder"||/Leg/.test(M[2])?c*.45:M[2]==="Arm"?c:c*.82}}else/^Spine/.test(_)?x={a:o.Hips,b:o.neck||o.Neck||o.Head,k:l}:/^(Head|head_end|headfront)$/.test(_)&&u!==1&&(x={a:o.Head,k:u-1});f[v]=x&&x.k?x:null});let m=new R,g=new R,y=new R,p=new R,d=i.bindMatrix.clone().invert();for(let b=0;b<n.count;b++){m.fromBufferAttribute(n,b).applyMatrix4(i.bindMatrix),y.set(0,0,0);for(let v=0;v<4;v++){let _=r.getComponent(b,v),M=_>0&&f[s.getComponent(b,v)];M&&(g.copy(m).sub(M.a),M.b&&(p.subVectors(M.b,M.a),g.addScaledVector(p,-Math.max(0,Math.min(1,g.dot(p)/p.lengthSq()))),(M.b===o.neck||M.b===o.Neck)&&(g.y=0)),y.addScaledVector(g,_*M.k))}y.lengthSq()&&(m.add(y).applyMatrix4(d),n.setXYZ(b,m.x,m.y,m.z))}n.needsUpdate=!0,t.computeBoundingBox(),t.computeBoundingSphere()}function gv(i,e){let t=i.geometry,n=t.attributes.position,s=t.attributes.skinIndex,r=t.attributes.skinWeight,a=i.skeleton,o=Od(i),c=new Float32Array(n.count*4),l=new R,h=new R,u=new R,f=[],m=new qe().setFromMatrix4(i.bindMatrix.clone().invert()),g=o.Head.y-Math.min(o.LeftFoot.y,o.RightFoot.y),y=[],p=t.attributes.flop;for(let S=0;S<n.count;S++){let P=0,E="",w=0;for(let pe=0;pe<4;pe++){let q=r.getComponent(S,pe),ae=a.bones[s.getComponent(S,pe)]?.name||"",ue=(e>9?/^(Left|Right)(UpLeg|Leg|Foot|ToeBase)$/:/^(Left|Right)(UpLeg|Leg|Foot)$/).exec(ae);ue&&(P+=q,q>w&&(w=q,E=ue[1]))}if(P<.3||p&&p.getY(S)>.02)continue;l.fromBufferAttribute(n,S).applyMatrix4(i.bindMatrix);let D=o[E+"UpLeg"],B=o[E+"Leg"],J=o[E+"Foot"],L=l.y>B.y,N=L?D:B,V=L?B:J;u.subVectors(V,N);let Z=l.clone().sub(N).dot(u)/u.lengthSq(),$=D.distanceTo(B),Q=B.distanceTo(J),ne=(L?Math.max(0,Z)*$:$+Z*Q)/($+Q);h.copy(N).addScaledVector(u,Math.max(0,Math.min(1.1,Z)));let he=l.clone().sub(h);he.y*=.25,f.push([S,ne,he,0,P,E])}let d=S=>(S.sort((P,E)=>P-E),S.length?S[S.length>>1]:null),b={Left:[],Right:[]};for(let S of["Left","Right"]){let P=[];for(let E=0;E<21;E++){let w=[],D=[];for(let B of f)B[5]===S&&Math.abs(B[1]*20-E)<1.2&&(w.push(B[2].x),D.push(B[2].z));P[E]=w.length>5?[d(w),d(D)]:null}for(let E=0;E<21;E++){let w=0,D=0,B=0;for(let J=-1;J<2;J++){let L=P[Math.max(0,Math.min(20,E+J))];L&&(w+=L[0],D+=L[1],B++)}b[S][E]=B?[w/B,D/B]:[0,0]}}for(let S of f){let P=Math.max(0,Math.min(19.999,S[1]*20)),E=Math.floor(P),w=P-E,D=b[S[5]][E],B=b[S[5]][E+1];S[2].x-=D[0]+(B[0]-D[0])*w,S[2].z-=D[1]+(B[1]-D[1])*w,S[3]=S[2].length()||1e-6,S[2].divideScalar(S[3]),(y[E]=y[E]||[]).push(S[3])}let v=y.map(S=>(S.sort((P,E)=>P-E),S[Math.floor(S.length*.7)])),_=0;for(let S=4;S<9;S++)_=Math.max(_,v[S]||0);_=Math.min(g*.088,Math.max(_,g*.062));let M={},x=(S,P,E)=>S+Math.round(P*16)+"_"+Math.round(Math.atan2(E.x,E.z)*8/Math.PI);if(e>9)for(let[,S,P,E,,w]of f){let D=x(w,S,P);M[D]=Math.max(M[D]||0,E)}for(let[S,P,E,w,D,B]of f){if(e>9&&P>.86&&w>_*1.05){l.copy(E).multiplyScalar(1e-4*g).applyMatrix3(m),c[4*S]=l.x,c[4*S+1]=l.y,c[4*S+2]=l.z,c[4*S+3]=1.3;continue}if(w>_*(e>9?9:e===7?6:e===6||e===0?1.9:2.4))continue;let J=Math.min(1,P/.16)*Math.min(1,(D-.3)/.5),L=_*(1.13-.2*Math.max(0,Math.min(1,(P-.15)/.6))+.12*Math.max(0,Math.min(1,(P-.78)/.14))+.05*Math.sin(P*38+S%3)*Math.max(0,P-.3)),N=e>9&&P<.75&&w<M[x(B,P,E)]*.9?.86:1,V=(L*N-w)*J+(N<1?0:(w-_)*.1*J);V<0&&w<L*1.02&&(V=0);let Z=V<0?2:0;l.copy(E).multiplyScalar(Math.abs(V)<1e-4?1e-4*g:V).applyMatrix3(m),c[4*S]=l.x,c[4*S+1]=l.y,c[4*S+2]=l.z,c[4*S+3]=Math.max(.001,Math.min(1.3,P))+Z}t.setAttribute("wear",new ut(c,4))}function xv(i,e,t){mv(e,t),lv(i,e,t),gv(e,t);let n=e.geometry,s=n.attributes.position,r=n.attributes.skinIndex,a=n.attributes.skinWeight,o=e.skeleton;if(!s||!r||!a||!o)return;let c=i.R={},l=i.F={},h=new R,u=new Int16Array(s.count),f=new Float32Array(s.count);for(let L=0;L<s.count;L++){let N=0,V=-1;for(let Q=0;Q<4;Q++){let ne=a.getComponent(L,Q);ne>V&&(V=ne,N=r.getComponent(L,Q))}let Z=o.bones[N];if(!Z){u[L]=-1;continue}let $=Z.name;h.fromBufferAttribute(s,L).applyMatrix4(e.bindMatrix),h.applyMatrix4(o.boneInverses[N]),u[L]=N,f[L]=h.y,!(V<.5)&&(c[$]=c[$]||[]).push(h.x,h.y,h.z)}let m={};o.bones.forEach(L=>{let N=L.children.find(V=>V.isBone);m[L.name]=N?Math.max(1,N.position.y):10}),i.geo={uv:n.attributes.uv,idx:n.index,vb:u,vy:f,names:o.bones.map(L=>L.name),len:m},o.bones.forEach((L,N)=>{let V=new Be().multiplyMatrices(o.boneInverses[N],e.bindMatrix);l[L.name]=new R(0,0,1).transformDirection(V)});let g=new Float32Array(s.count*2),y=new Float32Array(s.count*3),p=L=>new R().setFromMatrixPosition(o.boneInverses[o.bones.findIndex(N=>N.name===L)].clone().invert()),d=["Left","Right"].map(L=>p(L+"Arm")),b=["Left","Right"].map(L=>p(L+"ForeArm")),v=["Left","Right"].map(L=>p(L+"Hand")),_=d[0].clone().lerp(d[1],.5),M=_.y-p("Hips").y,x=Math.min(M*.94,d[0].distanceTo(d[1])*.75),S=xd[t]||xd[1],P=new R;for(let L=0;L<s.count;L++){let N=i.geo.names[u[L]]||"";h.fromBufferAttribute(s,L).applyMatrix4(e.bindMatrix);let V=(h.z-_.z)/M-(t===9?.065:0),Z=V<0?1:0,$=(h.x-_.x)/x,Q=(h.y-_.y)/M+S[2+Z];if(y[3*L]=$*(1+(t===3?.23:.18)*Math.min(.25,$*$))/S[Z],y[3*L+1]=(Q-(Z?.055:.12)*$*$)*(Z?1.44:1.32)/S[Z],y[3*L+2]=V,!/^(Left|Right)(ForeArm|Arm|Hand)/.test(N))continue;let ne=N.startsWith("Right")?1:0,he=(ae,ue)=>(P.subVectors(ue,ae),(h.dot(P)-ae.dot(P))/P.lengthSq()),pe=he(d[ne],b[ne]),q=he(b[ne],v[ne]);g[2*L+ne]=pe+q<1?Math.min(1,pe):Math.max(1,1+q)}n.setAttribute("armCoord",new ut(g,2)),n.setAttribute("bib",new ut(y,3));let E=m.RightForeArm||10,w=tc(i,"RightForeArm",E*.18,E*.78,.9,E*.24);i.faRatio=Math.max(.16,Math.min(.44,w.r/E));let D=o.bones.findIndex(L=>L.name==="RightHand"),B=o.bones.findIndex(L=>L.name==="LeftHand"),J=o.bones.find(L=>L.name==="Hips");if(D>=0&&B>=0&&J){let L=new R;J.getWorldPosition(L);let N=(V,Z)=>{let $=o.boneInverses[V],Q=new Be().multiplyMatrices($,e.bindMatrix),ne=Q.clone().invert(),he=new R;o.bones[V].getWorldPosition(he);let pe=new R(L.x-he.x,0,0);pe.lengthSq()<1e-5&&pe.set(Z?1:-1,0,0),pe.normalize();let q=pe.clone().transformDirection(Q);q.y=0,q.lengthSq()<1e-5&&q.set(Z?-1:1,0,0),q.normalize();let ae=new R(0,1,0).cross(q).normalize();Z?i.palmR=q.clone():i.palmL=q.clone();let ue=1,we=0,Se=0,W=0,re=new R;for(let K=0;K<s.count;K++){let A=0;for(let T=0;T<4;T++)r.getComponent(K,T)===V&&(A+=a.getComponent(K,T));A<.35||(re.fromBufferAttribute(s,K).applyMatrix4(Q),re.y>ue&&(ue=re.y),re.y>0&&re.y<ue*.5&&(we+=re.x,Se+=re.z,W++))}let Y=W?we/W:0,fe=W?Se/W:0,I=ue*.38,le=ue*.64,U=new Float32Array(s.count*3),k=new R,H=new R,de=(K,A,T)=>{let O=K.x-Y,se=K.y-A,oe=K.z-fe,ie=O*q.x+oe*q.z,be=O*ae.x+oe*ae.z,xe=Math.cos(T),Me=Math.sin(T),Ie=se*xe-ie*Me,ce=se*Me+ie*xe;K.set(Y+q.x*ce+ae.x*be,A+Ie,fe+q.z*ce+ae.z*be)};for(let K=0;K<s.count;K++){let A=0;for(let be=0;be<4;be++)r.getComponent(K,be)===V&&(A+=a.getComponent(K,be));if(A<.05||(k.fromBufferAttribute(s,K),H.copy(k).applyMatrix4(Q),H.y<=I))continue;let T=Math.min(1,(H.y-I)/(ue-I)),O=H.x-Y,se=H.z-fe,oe=O*ae.x+se*ae.z,ie=oe*.34*T;if(H.x-=ae.x*ie,H.z-=ae.z*ie,H.y>le){let be=Math.min(1,(H.y-le)/(ue-le));de(H,le,.96*(.35+.65*be))}de(H,I,.78*(.25+.75*T)),H.applyMatrix4(ne),U[K*3]=(H.x-k.x)*A,U[K*3+1]=(H.y-k.y)*A,U[K*3+2]=(H.z-k.z)*A}return new lt(U,3)};n.morphTargetsRelative=!0,n.morphAttributes.position=[N(D,!0),N(B,!1)],e.updateMorphTargets()}}function tc(i,e,t,n,s,r){let a=i.R&&i.R[e],o={cx:0,cz:0,r,n:0,y0:t,y1:n};if(!a)return o;let c=[],l=[];for(let f=0;f<a.length;f+=3)a[f+1]>=t&&a[f+1]<=n&&(c.push(a[f]),l.push(a[f+2]));if(c.length<8)return o;let h=f=>{let m=f.slice().sort((g,y)=>g-y);return(m[Math.floor(m.length*.08)]+m[Math.floor(m.length*.92)])/2};o.cx=h(c),o.cz=h(l);let u=c.map((f,m)=>Math.hypot(f-o.cx,l[m]-o.cz)).sort((f,m)=>f-m);return o.r=u[Math.floor((u.length-1)*s)],o.n=c.length,o}function _v(i,e){if(i.rm&&i.rm.N===e)return i.rm;let t=i.geo;if(!t||!t.uv)return null;let n=new Uint8Array(e*e),s=new Uint8Array(e*e),r=t.uv,a=t.idx,o=(a?a.count:r.count)/3,c=i.tex&&i.tex.flipY,l=d=>{let b=t.names[t.vb[d]]||"",v=t.vy[d]/(t.len[b]||10),_=0;return b==="Hips"||b==="LeftUpLeg"||b==="RightUpLeg"?_=1:/Foot|ToeBase/.test(b)?_=b[0]==="L"?2:3:b==="LeftForeArm"?_=4:b==="RightForeArm"?_=5:b==="LeftArm"?_=6:b==="RightArm"?_=7:b==="LeftLeg"?_=8:b==="RightLeg"&&(_=9),[_,Math.max(0,Math.min(255,Math.round(v*200)))]};for(let d=0;d<o;d++){let b=a?a.getX(d*3):d*3,v=a?a.getX(d*3+1):d*3+1,_=a?a.getX(d*3+2):d*3+2,M=l(b),x=l(v),S=l(_),P=M[0]===x[0]||M[0]===S[0]?M[0]:x[0]===S[0]?x[0]:0;if(!P)continue;let E=he=>(c?1-he:he)*e,w=r.getX(b)*e,D=E(r.getY(b)),B=r.getX(v)*e,J=E(r.getY(v)),L=r.getX(_)*e,N=E(r.getY(_)),V=(J-N)*(w-L)+(L-B)*(D-N);if(Math.abs(V)<1e-6)continue;let Z=Math.max(0,Math.floor(Math.min(w,B,L))-1),$=Math.min(e-1,Math.ceil(Math.max(w,B,L))+1),Q=Math.max(0,Math.floor(Math.min(D,J,N))-1),ne=Math.min(e-1,Math.ceil(Math.max(D,J,N))+1);for(let he=Q;he<=ne;he++)for(let pe=Z;pe<=$;pe++){let q=pe+.5,ae=he+.5,ue=((J-N)*(q-L)+(L-B)*(ae-N))/V,we=((N-D)*(q-L)+(w-L)*(ae-N))/V,Se=1-ue-we,W=-.6/Math.sqrt(Math.abs(V));if(ue<W*8||we<W*8||Se<W*8)continue;let re=he*e+pe;n[re]=P,s[re]=Math.max(0,Math.min(255,ue*M[1]+we*x[1]+Se*S[1]))}}let h=i.tex.image,u=document.createElement("canvas");u.width=u.height=e;let f=u.getContext("2d",{willReadFrequently:!0});f.drawImage(h,0,0,e,e);let m=f.getImageData(0,0,e,e).data,g=new Float64Array(10),y=new Float64Array(10);for(let d=0;d<e*e;d++){let b=n[d];if(!b)continue;let v=m[d*4],_=m[d*4+1],M=m[d*4+2],x=Math.max(v,_,M),S=Math.min(v,_,M);b<=3&&!((x-S)/(x||1)<.32||x<72)||(g[b]+=x,y[b]++)}let p=[];for(let d=0;d<10;d++)p[d]=y[d]?Math.max(24,g[d]/y[d]):60;return i.rm={N:e,reg:n,vv:s,avg:p}}function yv(i){if(i.hf!==void 0)return i.hf;let e=i.R&&i.R.Head;if(!e||e.length<90)return i.hf=null;let t=e.length/3,n=[];for(let d=0;d<t;d++)n.push(e[d*3+1]);n.sort((d,b)=>d-b);let s=d=>n[Math.floor((t-1)*d)],r=(d,b,v,_,M)=>{let x=[];for(let S=0;S<t;S++){let P=e[S*3+1];P>=b&&P<=v&&(!M||M(e[S*3]))&&x.push(e[S*3+d])}return x.sort((S,P)=>S-P),x.length<6?null:[x[Math.floor((x.length-1)*_)],x[Math.floor((x.length-1)*(1-_))]]},a=i.heY||0;(!(a>0)||s(.5)>a*1.25||s(.2)>a)&&(a=s(.93));let o=s(.06),c=Math.max(6,a-o),l=r(0,o+c*.2,o+c*.5,.1)||[-8,8],h=(l[0]+l[1])/2,u=(l[1]-l[0])/2*1.1,f=d=>Math.abs(d-h)<u*1.15,m=r(2,a-c*.4,a-c*.08,.06,f)||r(2,o,a,.1,f)||[-8,8],g=r(0,a-c*.4,a-c*.08,.06,f)||l,y=(m[0]+m[1])/2,p=Math.max(4,((m[1]-m[0])/2+(g[1]-g[0])/2)/2);return i.hf={cx:h,cz:y,R:p,rx:(g[1]-g[0])/2,rz:(m[1]-m[0])/2,top:a,lo:o,H:c}}var Bd=i=>i?(i.shorts?"S"+i.shorts.c:"")+(i.shoes?"F"+i.shoes.c:"")+(i.sleeve?"A"+i.sleeve.c+(i.sleeve.side==null?2:i.sleeve.side)+(i.sleeve.full?1:0):"")+(i.legs?"L"+i.legs.c+(i.legs.side==null?2:i.legs.side):""):"",gr;function vv(){if(gr)return gr;let i=document.createElement("canvas");i.width=2560,i.height=384;let e=i.getContext("2d");e.scale(2,2);let t=["M48 32H80L94 46V146L80 160H48L34 146V46Z","M38 51L61 32H67V160M36 160H92","M34 55V46L48 32H80L94 46V78L34 118V160H94","M34 32H80L94 46V80L78 96H49M78 96L94 112V146L80 160H34","M45 32L32 94V109H97M83 32V160","M94 32H34V92H80L94 106V146L80 160H34","M89 32H48L34 46V146L48 160H80L94 146V109L80 95H34","M33 47V32H95V52L53 160","M48 32H80L94 46V82L80 96H48L34 82V46ZM48 96L34 110V146L48 160H80L94 146V110L80 96","M39 160H80L94 146V46L80 32H48L34 46V83L48 97H94"];e.lineJoin="bevel",e.lineCap="square";let n=e.createLinearGradient(0,16,0,176);return n.addColorStop(0,"#ffffff"),n.addColorStop(.58,"#f9fcff"),n.addColorStop(1,"#c3d6e8"),t.forEach(s=>{let r=new Path2D(s);for(let[a,o,c]of[[51,"#050b20",5],[48,"#101931",0],[35,"#7592ae",0],[29,n,0]])e.save(),e.translate(0,c),e.strokeStyle=o,e.lineWidth=a,e.stroke(r),e.restore();e.translate(128,0)}),gr=new Xt(i),gr.colorSpace=Ke,gr.anisotropy=4,gr}var Fh=null,vd={},Md=new Map,wh=null;function Mv(i,e,t){let n=i+e+t,s=Md.get(n);if(s)return s;let r=vd[i];if(!r){let l=Fh[i],h=l.map(y=>new Int16Array(ic(y[0]))),u=l.map(y=>new Int8Array(ic(y[1]))),f=h[0].length+h[1].length,m=new Float32Array(f),g=new Float32Array(f);for(let y=0,p=0;y<2;p+=h[y].length,y++)for(let d=0;d<h[y].length;d++)m[p+d]=h[y][d]/1e4,g[p+d]=u[y][d]/127;r=vd[i]={p:new ut(m,3),r:new ut(g,3),n:f,cut:h[0].length}}let a=new Float32Array(r.n),o=new Ue(e),c=new Ue(t);for(let l=0;l<r.n;l+=3){let h=l<r.cut?o:c;a[l]=h.r,a[l+1]=h.g,a[l+2]=h.b}return s=new bt,s.setAttribute("position",r.p),s.setAttribute("normal",r.r),s.setAttribute("color",new ut(a,3)),Md.set(n,s),s}var bd=i=>{let e=Zi(i.length===4?"#"+i[1]+i[1]+i[2]+i[2]+i[3]+i[3]:i);return e[0]*.3+e[1]*.6+e[2]*.1};function bv(i,e){if(i.gear&&i.gear.forEach(f=>{f.parent&&f.parent.remove(f)}),i.gear=[],!e||!Fh)return;let t=It[i.bi],n=i.bn,s=e.kit||{};wh||(wh=new Ln({vertexColors:!0,roughness:.74,metalness:0,side:Wt}));let r=f=>{let m=bd(f),g=[s.c3||"#ffffff",s.c2||"#14161c"];return Math.abs(bd(g[0])-m)>70?g[0]:g[1]},a=new R,o=new R,c=new R,l=new Be,h=(f,m,g,y,p,d,b,v,_,M,x)=>{let S=new nt(Mv(m,g,r(g)),wh);return S.position.set(y,p,d),S.scale.set(b,v,_),c.copy(x||c.set(0,1,0)).normalize(),o.copy(M||o.set(0,0,1)),o.addScaledVector(c,-o.dot(c)).normalize(),a.crossVectors(c,o),l.makeBasis(a,c,o),S.quaternion.setFromRotationMatrix(l),S.castShadow=!0,f.add(S),i.gear.push(S),S},u=(f,m,g)=>{let y=n[f+m],p=n[f+g];return y&&p?{bone:y,L:p.position.y,n:f+m,f:t.F&&t.F[f+m]||new R(0,0,1)}:null};if(["Left","Right"].forEach((f,m)=>{let g=d=>d&&(d.side==null||d.side===2||d.side===m),y=u(f,"ForeArm","Hand"),p=u(f,"Arm","ForeArm");if(y&&g(e.band)){let d=tc(t,y.n,y.L*.66,y.L*.94,.84,4);h(y.bone,"wrist",e.band.c,d.cx,y.L*.8,d.cz,d.r*1.04,y.L*.21,d.r*1.04,y.f)}if(y&&g(e.elbow)){let d=tc(t,y.n,-y.L*.08,y.L*.2,.8,5);h(y.bone,"elbow",e.elbow.c,d.cx,y.L*.05,d.cz,d.r*1.06,y.L*.42,d.r*1.06,y.f)}if(p&&e.pads){let d=tc(t,p.n,-4,p.L*.3,.8,7),b=Math.min(d.r,p.L*(i.bi===2?.54:.46)),v=new R(0,1,0).cross(p.f).multiplyScalar(m?1:-1).normalize();h(p.bone,"pad",e.pads.c,d.cx+v.x*b*.22,p.L*.02,d.cz+v.z*b*.22,b*1.12,b*.92,b*1.2,p.f,v.multiplyScalar(.9).add(new R(0,-1,0)))}}),e.head&&n.Head){let f=yv(t);if(f){let m=e.head.k,g=f.H,y=t.F&&t.F.Head||new R(0,0,1),p=(f.rx+f.R)/2,d=(f.rz+f.R)/2,[b,v,_,M=1]=[[.25,1.2,0],[.2,1.3,0],[.12,1.25,.02],0,[.2,1.3,0],[.22,1.3,0],[.75,1.25,.05],[.12,1.15,0],[.22,1.3,0],[.12,1.2,0],[.2,1.2,.04],[.12,1.17,-.03,1.1],[.25,1.2,0],[.12,1.2,.13]][i.bi]||[.1,1.15,0],x=f.cx-y.x*d*b,S=f.cz-y.z*d*b,P=f.top+g*_;if(m==="band")h(n.Head,"band",e.head.c,x,P-g*.3,S,p*1.04*M,f.R*1.03,d*v*1,y);else{let E=y.clone().multiplyScalar(m==="back"?-1:1);h(n.Head,"cap",e.head.c,x,P-g*.24,S,p*1.1,g*.24*1.25+1.5,d*v*1.04,E,new R(0,1,0).addScaledVector(y,-.12))}}}}var bi=(i,e)=>{let t=Math.sin(i*127.1+e*311.7)*43758.5453;return t-Math.floor(t)};function Sv(i,e,t){if(i===1){let s=Math.floor(e/46),r=Math.floor(t/46),a=0;for(let o=-1;o<=1;o++)for(let c=-1;c<=1;c++){let l=(s+o+.5+(bi(s+o,r+c)-.5)*.7)*46,h=(r+c+.5+(bi(r+c+9,s+o)-.5)*.7)*46,u=46*(.2+.2*bi(s+o+3,r+c+5)),f=Math.hypot(e-l,t-h);f<u&&(a=Math.max(a,Math.min(1,(u-f)/3)))}return a}if(i===2){let n=Math.sin((t+22*Math.sin(e/43)+9*Math.sin(e/13))/10);return n>.35?Math.min(1,(n-.35)*5):0}if(i===3){let s=Math.floor(t/18),r=s%2*18/2,a=(Math.floor((e+r)/18)+.5)*18-r,o=(s+.5)*18,c=Math.hypot((e-a)/(18*.6),(t-o)/(18*.64));return c>.78?Math.min(1,(c-.78)*5)*.8:c<.35?-.25:0}if(i===4)return(.6*bi(Math.floor(e/2),Math.floor(t/9))+.4*bi(Math.floor(e/7),Math.floor(t/30)))*.75-.2;if(i===5){let n=(r,a,o)=>Math.sin(e/r+o+2.2*Math.sin(t/(a*1.7)+o))*Math.sin(t/a+o*1.3+2.2*Math.sin(e/(r*1.4))),s=n(31,27,0)+.6*n(17,19,2.1);return s>.42?Math.min(1,(s-.42)*7):s<-.62?-.35:0}if(i===6){let s=Math.floor(e/5),r=Math.floor(t/5),a=bi(s,r);return a>.8?.95:a<.12?-.6:0}if(i===7){let s=Math.floor(e/24),r=Math.floor(t/24),a=r%2*24/2,o=(Math.floor((e+a)/24)+.5)*24-a,c=(r+.5)*24,l=Math.hypot(e-o,t-c);return l<24*.26?Math.min(1,(24*.26-l)/2):0}if(i===8){let s=Math.floor(e/70),r=Math.floor(t/70),a=0;for(let o=-1;o<=1;o++)for(let c=-1;c<=1;c++){let l=bi(s+o+11,r+c+4);if(l<.45)continue;let h=(s+o+.5+(bi(s+o,r+c)-.5)*.8)*70,u=(r+c+.5+(bi(r+c+9,s+o)-.5)*.8)*70,f=Math.atan2(t-u,e-h),m=70*(.22+.14*l)*(1+.35*Math.sin(f*5+l*9)+.2*Math.sin(f*9+l*5)),g=Math.hypot(e-h,t-u);g<m&&(a=Math.max(a,Math.min(1,(m-g)/3)))}return a}return 0}var Sd=new Map;function Ed(i,e){let t=i+"_"+e,n=Sd.get(t);if(n)return n;n=new Float32Array(e*e);let s=1024/e;for(let r=0;r<e;r++)for(let a=0;a<e;a++)n[r*e+a]=Sv(i,a*s,r*s);return Sd.set(t,n),n}var Ev=[[42,41,44],[86,81,75],[68,58,54],[128,110,98]];function Zi(i){let e=parseInt(i.replace("#",""),16);return[e>>16&255,e>>8&255,e&255]}function wv(i,e,t,n,s,r,a,o){n=n||0,r=r||0;let c=Bd(o),l=i+e+t+n+(s||"")+r+(a||"")+c;if(Mi.has(l)){let D=Mi.get(l);return Mi.delete(l),Mi.set(l,D),D}let h=It[i].tex;if(Mi.size>44){let D=Mi.keys().next().value;Mi.get(D).dispose(),Mi.delete(D)}let u=h.image,f=si?512:1024,m=document.createElement("canvas");m.width=m.height=f;let g=m.getContext("2d",{willReadFrequently:!0});g.drawImage(u,0,0,f,f);let y=g.getImageData(0,0,f,f),p=y.data,d=Zi(e),b=Zi(t),v=Zi(s||"#0a0c14"),_=Zi(a||"#ffffff"),M=n?Ed(n,f):null,x=r?Ed(r,f):null,S=null,P=null;if(c){try{S=_v(It[i],f)}catch{S=null}if(S){P=[];let D=(B,J)=>B&&(B.side==null||B.side===2||B.side===J)?Zi(B.c):null;P[1]=o.shorts?Zi(o.shorts.c):null,P[2]=P[3]=o.shoes?Zi(o.shoes.c):null}}let E=i>9?b.map((D,B)=>Math.max(.45,Math.min(2.4,D/Ev[i-10][B]))):null;for(let D=0;D<p.length;D+=4){let B=p[D],J=p[D+1],L=p[D+2],N=Math.max(B,J,L),V=Math.min(B,J,L),Z=N-V;if(S){let W=D>>2,re=S.reg[W],Y=re&&P[re];if(Y){let fe=S.vv[W]/200,I;if(re<=3?I=Z/(N||1)<.32||N<72:I=fe>.1&&fe<.92,I){let le=Math.max(.5,Math.min(1.35,N/S.avg[re]));p[D]=Math.min(255,Y[0]*le+10*(le-.5)),p[D+1]=Math.min(255,Y[1]*le+10*(le-.5)),p[D+2]=Math.min(255,Y[2]*le+10*(le-.5));continue}}}if(i>9){let W=Z/(N||1),re=Z?(N===B?(J-L)/Z%6:N===J?(L-B)/Z+2:(B-J)/Z+4)*60:0;if(re<0&&(re+=360),re>66&&re<140&&W>.5&&N>50){let Y=Math.min(1.5,N/225),fe=Math.min(1,(W-.5)*6),I=d[0],le=d[1],U=d[2];if(x){let k=x[D>>2];k>0?(I+=(_[0]-I)*k,le+=(_[1]-le)*k,U+=(_[2]-U)*k):k<0&&(I=Math.min(255,I*(1-k)),le=Math.min(255,le*(1-k)),U=Math.min(255,U*(1-k)))}p[D]=B+(Math.min(255,I*Y)-B)*fe,p[D+1]=J+(Math.min(255,le*Y)-J)*fe,p[D+2]=L+(Math.min(255,U*Y)-L)*fe;continue}if(re>205&&re<250&&W>.6){p[D]=p[D+1]=p[D+2]=N*.16;continue}if(W>.62&&N>150)continue;p[D]=Math.min(255,B*E[0]),p[D+1]=Math.min(255,J*E[1]),p[D+2]=Math.min(255,L*E[2]);continue}if(Z<28||N<40)continue;let $;N===B?$=(J-L)/Z%6:N===J?$=(L-B)/Z+2:$=(B-J)/Z+4,$*=60,$<0&&($+=360);let Q=Z/N;if(Q<.25)continue;let ne=null,he=1;if($>62&&$<140?(ne=d,he=225):$>240&&$<320&&(ne=b,he=150),!ne)continue;let pe=Math.min(1.5,N/he),q=Math.min(1,(Q-.25)*4),ae=ne[0],ue=ne[1],we=ne[2],Se=ne===b?M:x;if(Se){let W=Se[D>>2],re=ne===b?v:_;W>0?(ae+=(re[0]-ae)*W,ue+=(re[1]-ue)*W,we+=(re[2]-we)*W):W<0&&(ae=Math.min(255,ae*(1-W)),ue=Math.min(255,ue*(1-W)),we=Math.min(255,we*(1-W)))}p[D]=B+(Math.min(255,ae*pe)-B)*q,p[D+1]=J+(Math.min(255,ue*pe)-J)*q,p[D+2]=L+(Math.min(255,we*pe)-L)*q}g.putImageData(y,0,0);let w=new Xt(m);return w.colorSpace=Ke,w.flipY=h.flipY,w.anisotropy=4,Mi.set(l,w),w}var Hd={value:new Ue(.5,.5,.5)},kd=[],qa=null;function Tv(i,e,t){let n=i.userData.kitU,s=e.gear||{},r=s.kit||{},a=r.c2||"#14161c",o=r.c3||"#ffffff";n.trimA.value.set(a),n.trimB.value.set(o),n.teamC.value.set(e.jersey),n.lid.value.set(t===5?"#c9590a":e.skin).multiplyScalar(.62);let c=s.legs,l=r.sock==null?.55:r.sock,h=f=>c&&(c.side==null||c.side===2||c.side===f);n.sockA.value.set(r.sc||o),n.sockB.value.set(r.ss||e.jersey),n.legC.value.set(c?c.c:"#fff"),n.sock.value.set(h(0)?2:l,h(1)?2:l,r.stripe==null?1:r.stripe,r.panel===0?0:1);let u=r.pant;u?(n.fitU.value.set(u.bag,u.cut,u.k,0),n.pantA.value.set(u.a),n.pantB.value.set(u.b||u.a),n.pantC.value.set(u.c||u.b||u.a)):n.fitU.value.set(0,0,0,0)}function Av(i,e,t,n){if(!i.userData.cuff){let r=i.userData.cuff={value:new R(3,3,0)};i.userData.digits={value:-1},i.userData.grime={value:0},i.userData.sweat={value:0},i.userData.bodyH={value:1},i.userData.ridge={value:n===6?1:0};let a=i.userData.cloth={value:new Ue};qa||(qa=new Jr(new Uint8Array([0,0,255,255]),1,1),qa.needsUpdate=!0);let o=()=>({value:new Ue}),c=i.userData.kitU={det:{value:kd[n]||qa},trimA:o(),trimB:o(),teamC:o(),lid:o(),sockA:o(),sockB:o(),legC:o(),sock:{value:new ct(.55,.55,1,1)},blink:{value:0},fitU:{value:new ct},pantA:o(),pantB:o(),pantC:o(),swH:{value:new R},swB:{value:new R}};i.onBeforeCompile=l=>{Object.assign(l.uniforms,c,{grime:i.userData.grime,sweat:i.userData.sweat,bodyH:i.userData.bodyH,cuff:r,cloth:a,digits:i.userData.digits,ridge:i.userData.ridge,numbers:{value:vv()},rimC:Hd}),l.vertexShader=`attribute vec4 wear; uniform vec4 fitU; varying vec2 legV; attribute vec2 flop; uniform vec3 swH,swB; attribute vec3 bib; varying vec3 kit; attribute vec2 armCoord; varying vec2 armV; varying vec3 rest; uniform float bodyH;
`+l.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
float wT=wear.w,wS=step(1.5,wT);wT-=2.*wS;vec3 wN=normalize(wear.xyz+1e-7)*(1.-2.*wS);legV=vec2(wT,wN.x*sign(position.x));float wOn=fitU.x*step(.0005,wT)*(1.-step(fitU.y,wT));if(wOn>0.)objectNormal=normalize(mix(objectNormal,wN,.82*wOn*smoothstep(0.,.2,wT)));`).replace("#include <begin_vertex>",`#include <begin_vertex>
transformed+=wear.xyz*wOn;rest=position/bodyH;transformed+=swH*flop.x+swB*flop.y;kit=bib;armV=armCoord;`),l.fragmentShader=`varying vec2 legV; uniform vec4 fitU; uniform vec3 pantA,pantB,pantC; varying vec3 rest; uniform vec3 rimC; uniform float grime,sweat; float h3(vec3 p){return fract(sin(dot(p,vec3(12.98,78.23,37.72)))*43758.55);} float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
varying vec3 kit; uniform sampler2D numbers,det; uniform vec3 trimA,trimB,teamC,lid,sockA,sockB,legC; uniform vec4 sock; uniform float blink; float band(float d,float a,float b){float w=max(fwidth(d),.0015);return smoothstep(a-w,a+w,d)*(1.-smoothstep(b-w,b+w,d));} uniform float digits,ridge; varying vec2 armV; uniform vec3 cuff,cloth;
`+l.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
    vec4 dA=texture2D(det,vec2(vMapUv.x*.5,vMapUv.y)),dB=texture2D(det,vec2(vMapUv.x*.5+.5,vMapUv.y));
    float isJ=smoothstep(.4,.6,dB.g)*(1.-smoothstep(.2,.26,legV.x)),isP=smoothstep(.4,.6,dB.b),isE=smoothstep(.3,.4,dB.r),isS=0.;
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
      // street pants over all of it: denim, camo, track, cargo, sweats
      if(fitU.x>.01){
        float lw=max(fwidth(legV.x),.004),inLeg=step(.002,legV.x)*(1.-smoothstep(fitU.y-lw,fitU.y,legV.x));
        float pm=max(isP,inLeg)*(1.-isJ);
        if(pm>.01){
          float kd=fitU.z,a=n3(rest*vec3(26.,60.,26.)),b2=n3(rest*vec3(120.,150.,120.));vec3 pc=pantA;
          if(kd<1.5){float fade=smoothstep(.02,.34,legV.x)*(1.-smoothstep(.34,.62,legV.x));pc=mix(pantA,pantB,fade*.75+.35*(a-.5))*(.86+.28*b2);}
          else if(kd<2.5){float q=n3(rest*vec3(20.,30.,20.)+3.),r=n3(rest*vec3(26.,38.,26.)+11.);pc=mix(pantA,pantB,smoothstep(.5,.53,q));pc=mix(pc,pantC,smoothstep(.6,.63,r));}
          else if(kd<3.5){float w=max(fwidth(legV.y),.05);pc=mix(pantA,pantB,smoothstep(.9-w,.9+w,legV.y)*inLeg);}
          else pc=pantA*(.92+.16*b2);
          // cloth gathers behind the knee and piles up on the shoe
          float gather=smoothstep(.36,.5,legV.x)*(1.-smoothstep(.5,.64,legV.x))+smoothstep(.66,.95,legV.x);
          float fold=n3(vec3(rest.x*18.,rest.y*70.+a*5.,rest.z*18.));
          pc*=1.-.5*gather*smoothstep(.45,.8,fold);pc*=1.+.16*gather*smoothstep(.55,.2,fold);
          float hm=smoothstep(fitU.y-.045,fitU.y-.04,legV.x);pc*=1.-.28*hm;
          diffuseColor.rgb=mix(diffuseColor.rgb,pc,pm);isP=max(isP,inLeg);isS=0.;if(!gl_FrontFacing)dA.b=.9;
        }
      }
      // cotton, not neon
      {float jl=dot(diffuseColor.rgb,vec3(.3,.6,.1));diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(jl),diffuseColor.rgb,.86)*.9,isJ);}
      // yellow-green flecks in the eyes were being dyed with the jersey
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.86,.62,.03)*clamp(ln*1.6,.35,1.1),smoothstep(.3,.4,dB.r)*smoothstep(.93,.975,dot(normalize(diffuseColor.rgb+1e-4),normalize(teamC+1e-4))));
      // eyelids
      float hi=(dB.r-.4)/.6;
      float shut=isE*smoothstep(1.-blink-.06,1.-blink+.02,hi)*step(.02,blink);
      diffuseColor.rgb=mix(diffuseColor.rgb,lid,shut);isE*=1.-shut;
      // mesh weave, only close enough to see it
      vec2 wv=rest.xy*vec2(260.,220.);float far=max(fwidth(wv.x),fwidth(wv.y));
      if(far<1.2${si?"&&false":""}){vec2 q=abs(fract(wv+vec2(floor(wv.y)*.5,0.))-.5);diffuseColor.rgb*=1.-.16*isJ*(1.-side)*(1.-smoothstep(.4,1.2,far))*(1.-smoothstep(.14,.26,length(q)));}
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
      vec3 mud=mix(vec3(.20,.15,.06),vec3(.19,.105,.045),smoothstep(.4,.6,n3(rest*6.+7.)));
      diffuseColor.rgb=mix(diffuseColor.rgb,mud,soil*.8);
    }`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
#ifdef DOUBLE_SIDED
if(fitU.x>.01&&legV.x>.05&&legV.x<fitU.y)normal*=faceDirection;
#endif`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(mix(mix(roughnessFactor,.82,isJ),.86,isP),.12,isE);roughnessFactor=mix(roughnessFactor,.85,isS);roughnessFactor=mix(roughnessFactor,mix(max(.3,roughnessFactor*.55),.95,soil),max(sweat*.7,soil));`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=vec3(.46)*printLight;
{float nv=1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.);float up=.45+.55*clamp(normal.y,0.,1.);totalEmissiveRadiance+=rimC*pow(nv,2.6)*up+diffuseColor.rgb*.07;}`)}}i.userData.digits.value=t==null?-1:Number(t)%100;let s=e?.full?.5:1.06;i.userData.cuff.value.set(!e||e.side===1?3:s,!e||e.side===0?3:s,0),e&&i.userData.cloth.value.set(e.c)}function Rv(i,e){let t=i.t+"_"+i.i,n=fn.get(t),s=e.jersey+e.skin+(e.pat||0)+(e.pcol||"")+(e.jp||0)+(e.jc||"")+Bd(e.gear),r=It[e.body]?e.body:It[e.fb]?e.fb:It[1]?1:0;if(It[r]||(r=It.findIndex(Boolean)),n&&n.bi!==r&&(st.remove(n.root),n.sh&&st.remove(n.sh),fn.delete(t),n=null),!n){let c=It[r],l=c.clips,h=fd(c.scene),u=new pn;u.add(h),u.userData.actor=!0,st.add(u);let f=new Ba(h),m={};for(let v in l){let _=f.clipAction(l[v]);_.play(),_.setEffectiveWeight(v==="idle"?1:0),v==="idle"&&(_.time=Math.random()*l[v].duration),m[v]=_}let g=null,y=[],p=[],d={};h.traverse(v=>{v.isBone&&(d[v.name]=v),v.isBone&&v.name==="RightHand"&&(g=v),v.isMesh&&(v.material=v.material.clone(),y.push(v.material),v.isSkinnedMesh&&v.geometry&&v.geometry.morphAttributes&&v.geometry.morphAttributes.position&&(v.updateMorphTargets(),p.push(v)))});let b=z._shMat?new nt(new mn(18,18).rotateX(-Math.PI/2),z._shMat.clone()):null;b&&(b.position.y=.2,st.add(b)),n={bi:r,bh:c.h,root:u,o:h,mixer:f,acts:m,hand:g,mats:y,meshes:p,bn:d,sh:b,hold:0,mode:"tuck",sig:"",w:{idle:1},ang:null,ph:Math.random()*5,lyaw:0,lpit:0,gR:.4,gL:.4},fn.set(t,n)}if(n.sig!==s){n.sig=s;let c=wv(n.bi,e.jersey,e.skin,e.pat,e.pcol,e.jp,e.jc,e.gear);n.mats.forEach(l=>{l.map=c,l.needsUpdate=!0})}let a=e.gear?e.gear.sig:"";n.gs!==a&&(n.gs=a,bv(n,e.gear));let o=e.num!=null?e.num+"_"+(e.jc2||""):"";n.ns!==o+s+a&&(n.ns=o+s+a,n.mats.forEach(c=>{Av(c,e.gear?.sleeve,e.num,r),Tv(c,e,r)}));{let c=Math.round((e.grime||0)*50)/50;if(n.gm!==c||n.sw!==e.sweat){n.gm=c,n.sw=e.sweat;for(let l of n.mats)l.userData.grime&&(l.userData.grime.value=c,l.userData.sweat.value=e.sweat||0,l.userData.bodyH.value=l.userData.size||(l.userData.size=Cv(n,l)))}}return n}function Cv(i,e){let t=0;return i.o.traverse(n=>{if(!n.isMesh||!(Array.isArray(n.material)?n.material.includes(e):n.material===e))return;n.geometry.boundingBox||n.geometry.computeBoundingBox();let s=n.geometry.boundingBox;t=Math.max(t,s.max.x-s.min.x,s.max.y-s.min.y,s.max.z-s.min.z)}),t||1}var nc=(i,e)=>{let t=i-e;for(;t>Math.PI;)t-=2*Math.PI;for(;t<-Math.PI;)t+=2*Math.PI;return t},wt=new R,et=new R,at=new R,Bt=new R,dn=new it,Ht=new it,Fn=new it,Sn=new R,Qe=new R,Et=new R,Ot=new R,Ya=new Be;function Pe(i,e,t,n){i.updateWorldMatrix(!0,!1),e.updateWorldMatrix(!0,!1),i.getWorldPosition(et),e.getWorldPosition(at),at.sub(et).normalize(),Bt.copy(t).normalize(),dn.setFromUnitVectors(at,Bt),i.getWorldQuaternion(Ht),dn.multiply(Ht),i.parent.getWorldQuaternion(Fn),Fn.invert().multiply(dn),i.quaternion.slerp(Fn,n),i.updateWorldMatrix(!1,!0)}var wd={tuck:{ua:[-.2,.3,-.92],fa:[.78,-.38,.48]},ready:{ua:[.34,.22,-.86],fa:[.72,-.48,.34],lua:[.36,-.22,-.86],lfa:[.74,.5,.28]},cradle:{ua:[.36,.24,-.82],fa:[.76,-.46,.42],lua:[.36,-.24,-.82],lfa:[.76,.46,.42]},show:{ua:[.25,.55,.8],fa:[.2,.35,.92]}},Pv=[.1,.15,.5,.8,.22,.5,.55,.1,.15,.6,.6,.15,.3,.55];function zd(i,e,t,n){let s=i.bn,r=Math.cos(e),a=Math.sin(e);if(!t&&s.RightArm&&s.LeftArm){s.RightArm.getWorldPosition(et),s.LeftArm.getWorldPosition(at);let o=et.x-at.x,c=et.z-at.z,l=Math.hypot(o,c);if(l>.5){let h=c/l,u=-o/l;(n||h*r+u*a>-.2)&&(r=h,a=u)}}i.fx=r,i.fz=a}function Lv(i,e,t,n,s,r,a,o){let c=i.bn;if(!c.RightArm||!c.RightForeArm||!c.RightHand)return;zd(i,e,t==="ready"||t==="windup"||t==="release"||t==="follow",a);let h=i.fx,u=i.fz,f=Pv[i.bi]||.2;if(t==="give"&&i.gv){let p=Math.hypot(i.gv[0],i.gv[1])||1,d=i.gv[0]/p,b=i.gv[1]/p;for(let v of["Right","Left"]){let _=c[v+"Arm"],M=c[v+"ForeArm"],x=c[v+"Hand"];!_||!M||!x||(Pe(_,M,new R(d*.8+h*.35,-.12,b*.8+u*.35),n),Pe(M,x,new R(d*.9+h*.3,-.02,b*.9+u*.3),n))}return}if(t==="reach"){let p=!1;if(c.Spine&&c.neck){c.Spine.getWorldPosition(et);let d=Oe.position.x-et.x,b=Oe.position.z-et.z,v=Math.hypot(d,b)||1,_=Math.atan2(b,d),M=Math.max(-.62,Math.min(.62,nc(_,e)));p=(d*h+b*u)/v>.25&&Oe.position.y>et.y+3;let x=new it().setFromAxisAngle(wt.set(0,1,0),-M*n*(p?.58:.45));c.Spine.quaternion.multiply(x),c.Spine.updateWorldMatrix(!1,!0)}for(let d of["Right","Left"]){let b=c[d+"Arm"],v=c[d+"ForeArm"],_=c[d+"Hand"];if(!b||!v||!_||(b.getWorldPosition(et),Bt.copy(Oe.position).sub(et),Bt.lengthSq()<.01))continue;let M=d==="Right"?1:-1;if(p){let x=Bt.clone().normalize();Pe(b,v,new R(h*.65-u*M*.24,.58,u*.65+h*M*.24),n),Pe(v,_,x.add(new R(0,.35,0)).normalize(),n)}else{let x=Bt.clone().normalize().add(new R(-u*M*.18,-.22,h*M*.18));Pe(b,v,x,n),Pe(v,_,Bt.clone(),n)}}return}let m=p=>Sn.set(h*p[0]-u*p[1],p[2],u*p[0]+h*p[1]);if(t==="windup"){let p=Math.max(.2,Math.min(1,s||.65));Pe(c.RightArm,c.RightForeArm,m([-.28*p,.66+f*.22,.38+.52*p]).clone(),n),Pe(c.RightForeArm,c.RightHand,m([-.38*p,.08,.92]).clone(),n),c.LeftArm&&c.LeftForeArm&&c.LeftHand&&(Pe(c.LeftArm,c.LeftForeArm,m([.68*p,-.28-f*.18,.22]).clone(),n),Pe(c.LeftForeArm,c.LeftHand,m([.88*p,-.08,.32]).clone(),n));return}if(t==="release"){let p=Math.max(0,Math.min(1,r||0));Pe(c.RightArm,c.RightForeArm,m([-.28+1.14*p,.66-.44*p,.86-.36*p]).clone(),n),Pe(c.RightForeArm,c.RightHand,m([-.38+1.34*p,.08-.22*p,.92-.68*p]).clone(),n),c.LeftArm&&c.LeftForeArm&&c.LeftHand&&(Pe(c.LeftArm,c.LeftForeArm,m([.68-.58*p,-.28-.14*p,.22-.52*p]).clone(),n),Pe(c.LeftForeArm,c.LeftHand,m([.88-.62*p,-.08-.2*p,.32-.62*p]).clone(),n));return}if(t==="follow"){let p=Math.max(0,Math.min(1,r||0));Pe(c.RightArm,c.RightForeArm,m([.86-.24*p,.22-.58*p,.5-.95*p]).clone(),n),Pe(c.RightForeArm,c.RightHand,m([.96-.36*p,-.14-.46*p,.24-.88*p]).clone(),n),c.LeftArm&&c.LeftForeArm&&c.LeftHand&&(Pe(c.LeftArm,c.LeftForeArm,m([.1,-.42,-.45]).clone(),n),Pe(c.LeftForeArm,c.LeftHand,m([.26,-.28,-.45]).clone(),n));return}let g=wd[t]||wd.tuck,y=It[i.bi];if(!(o&&t==="tuck")){t==="tuck"&&c.RightShoulder&&y&&y.rest.RightShoulder&&(c.RightShoulder.quaternion.slerp(y.rest.RightShoulder,n*.88),c.RightShoulder.updateWorldMatrix(!1,!0));let p=0,d=0;if(t==="tuck"){let _=(i.w.sprint||0)>(i.w.run||0)?i.acts.sprint:i.acts.run,M=Math.min(1,(i.w.run||0)+(i.w.sprint||0));if(_&&M>.2){let x=_.time/(_.getClip().duration||1)*Math.PI*2;p=Math.sin(x)*.055*M,d=Math.cos(x*2)*.035*M}}let b=[g.ua[0]+p*.7,g.ua[1]+f*(t==="show"?.14:.22),g.ua[2]+d*.5],v=[g.fa[0]+p,g.fa[1]+f*(t==="tuck"?.1:0),g.fa[2]+d];if(t==="tuck"&&c.Hips&&c.neck){c.Hips.getWorldPosition(et),c.neck.getWorldPosition(at),at.sub(et).normalize();let _=Math.max(0,Math.min(.8,at.x*h+at.z*u));v[0]+=_*.35,v[1]+=_*.3,v[2]-=_*1.05}Pe(c.RightArm,c.RightForeArm,m(b).clone(),n),Pe(c.RightForeArm,c.RightHand,m(v).clone(),n)}if(t==="tuck"&&c.RightHand&&y&&y.rest.RightHand){if(c.RightHand.quaternion.slerp(y.rest.RightHand,n*.92),c.RightHand.updateWorldMatrix(!0,!1),y.palmR){c.RightForeArm.getWorldPosition(et),c.RightHand.getWorldPosition(at),Qe.copy(at).sub(et).normalize(),c.RightHand.getWorldQuaternion(Ht);let p=y.palmR.clone().applyQuaternion(Ht);p.addScaledVector(Qe,-p.dot(Qe));let d=-u,b=h,v=wt.set(-d*.55,.84,-b*.55);if(v.addScaledVector(Qe,-v.dot(Qe)),p.lengthSq()>1e-4&&v.lengthSq()>1e-4){p.normalize(),v.normalize();let _=Ot.crossVectors(p,v).dot(Qe),M=Math.max(-1,Math.min(1,p.dot(v))),x=Math.max(-1.6,Math.min(1.6,Math.atan2(_,M)));dn.setFromAxisAngle(Qe,x*n),dn.multiply(Ht),c.RightHand.parent.getWorldQuaternion(Fn),Fn.invert().multiply(dn),c.RightHand.quaternion.copy(Fn)}}c.RightHand.updateWorldMatrix(!1,!0)}if(t==="tuck"&&!(i.pk==="stiff"&&i.pw>.15)&&c.LeftArm&&c.LeftForeArm&&c.LeftHand&&c.RightArm){c.RightArm.getWorldPosition(et),c.LeftArm.getWorldPosition(at);let p=(et.x+at.x)/2,d=(et.z+at.z)/2,b=-u,v=h;c.LeftHand.getWorldPosition(Bt),(Bt.x-p)*b+(Bt.z-d)*v>-1.1&&(Pe(c.LeftArm,c.LeftForeArm,m([.12,-.42-f*.22,-.86]).clone(),n*.78),Pe(c.LeftForeArm,c.LeftHand,m([.76,-.18,.34]).clone(),n*.78))}if(g.lua&&c.LeftArm&&c.LeftForeArm&&c.LeftHand){let p=[g.lua[0],g.lua[1]-f*.22,g.lua[2]];Pe(c.LeftArm,c.LeftForeArm,m(p).clone(),n),Pe(c.LeftForeArm,c.LeftHand,m(g.lfa).clone(),n)}if((t==="ready"||t==="cradle")&&y&&y.palmR&&y.palmL&&c.RightHand&&c.LeftHand){let p=-u,d=h;for(let[b,v,_,M]of[[c.RightHand,c.RightForeArm,y.palmR,-1],[c.LeftHand,c.LeftForeArm,y.palmL,1]]){if(!b||!v||!y.rest[b.name])continue;b.quaternion.slerp(y.rest[b.name],n*.88),b.updateWorldMatrix(!0,!1),v.getWorldPosition(et),b.getWorldPosition(at),Qe.copy(at).sub(et).normalize(),b.getWorldQuaternion(Ht);let x=_.clone().applyQuaternion(Ht);x.addScaledVector(Qe,-x.dot(Qe));let S=wt.set(p*M*.92,.38,d*M*.92);if(S.addScaledVector(Qe,-S.dot(Qe)),x.lengthSq()>1e-4&&S.lengthSq()>1e-4){x.normalize(),S.normalize();let P=Ot.crossVectors(x,S).dot(Qe),E=Math.max(-1,Math.min(1,x.dot(S))),w=Math.max(-1.6,Math.min(1.6,Math.atan2(P,E)));dn.setFromAxisAngle(Qe,w*n),dn.multiply(Ht),b.parent.getWorldQuaternion(Fn),Fn.invert().multiply(dn),b.quaternion.copy(Fn)}b.updateWorldMatrix(!1,!0)}}}var Vd={three:{torso:[.99,0,.1],neck:[.62,0,.78],head:[.2,0,.98],F:{th:[.9,-.26,-.35],sh:[-.5,.02,-.87]},B:{th:[.75,.26,-.6],sh:[-.72,-.02,-.69]},D:{ua:[.28,.06,-.96],fa:[.1,-.04,-.99]},O:{ua:[.5,-.3,-.81],fa:[.75,.5,-.43]}},two:{torso:[.42,0,.91],neck:[.3,0,.95],head:[.05,0,1],F:{th:[.5,-.1,-.86],sh:[-.3,0,-.95]},B:{th:[-.05,.1,-.99],sh:[-.5,0,-.87]},D:{ua:[.05,.22,-.97],fa:[.65,-.1,-.75]},O:{ua:[.12,-.22,-.97],fa:[.65,.1,-.75]}},db:{torso:[.5,0,.87],neck:[.35,0,.94],head:[.05,0,1],F:{th:[.64,-.28,-.71],sh:[-.52,0,-.85]},B:{th:[.64,.28,-.71],sh:[-.52,0,-.85]},D:{ua:[.3,.3,-.9],fa:[.65,-.2,-.73]},O:{ua:[.3,-.3,-.9],fa:[.65,.2,-.73]}},lb:{torso:[.66,0,.75],neck:[.45,0,.89],head:[.1,0,.99],F:{th:[.74,-.34,-.58],sh:[-.55,0,-.84]},B:{th:[.74,.34,-.58],sh:[-.55,0,-.84]},D:{ua:[.62,.12,-.77],fa:[.3,-.1,-.95]},O:{ua:[.62,-.12,-.77],fa:[.3,.1,-.95]}},knees:{torso:[.74,0,.67],neck:[.52,0,.85],head:[.12,0,.99],F:{th:[.74,-.34,-.56],sh:[-.52,0,-.85]},B:{th:[.74,.34,-.56],sh:[-.52,0,-.85]},D:{ua:[.58,.14,-.8],fa:[.32,-.1,-.94]},O:{ua:[.58,-.14,-.8],fa:[.32,.1,-.94]}},block:{torso:[.3,0,.95],neck:[.2,0,.98],head:[.05,0,1],F:{th:[.5,-.28,-.82],sh:[-.28,-.02,-.96]},B:{th:[-.1,.3,-.95],sh:[-.35,.02,-.93]},D:{ua:[.55,.35,-.55],fa:[.85,-.25,.4]},O:{ua:[.55,-.35,-.55],fa:[.85,.25,.4]}},qb:{torso:[.18,0,.98],neck:[.1,0,.99],head:[0,0,1],F:{th:[.3,-.22,-.93],sh:[-.3,0,-.95]},B:{th:[.3,.22,-.93],sh:[-.3,0,-.95]},D:{ua:[.34,.22,-.86],fa:[.86,-.42,.26]},O:{ua:[.34,-.22,-.86],fa:[.86,.42,.26]}}};z.STANCE=Vd;function Iv(i,e,t,n,s,r){let a=Vd[t],o=i.bn,c=It[i.bi];if(!a||!o.Hips)return;let l=Math.cos(e),h=Math.sin(e),u=n?-1:1,f=S=>new R(l*S[0]-h*S[1]*u,S[2],h*S[0]+l*S[1]*u),m=()=>{let S=1e9;for(let P of["LeftFoot","RightFoot"])o[P]&&(o[P].getWorldPosition(wt),S=Math.min(S,wt.y));return S};if(c&&c.rest){for(let S in o)c.rest[S]&&o[S].quaternion.slerp(c.rest[S],s);c.hipP&&o.Hips.position.lerp(c.hipP,s)}i.root.updateMatrixWorld(!0);let g=m(),y=n?"Right":"Left",p=n?"Left":"Right",d=(S,P)=>{let E=o[S+"UpLeg"],w=o[S+"Leg"],D=o[S+"Foot"],B=o[S+"ToeBase"];!E||!w||!D||(Pe(E,w,f(P.th),s),Pe(w,D,f(P.sh),s),B&&Pe(D,B,f([.93,0,-.36]),s))};d(y,a.F),d(p,a.B);let b=Math.sin(r/850+i.ph)*.014,v=[a.torso[0],0,a.torso[2]+b];o.Spine02&&o.Spine01&&o.Spine&&o.neck&&(Pe(o.Spine02,o.Spine01,f(v),s),Pe(o.Spine01,o.Spine,f(v),s),Pe(o.Spine,o.neck,f(v),s),o.Head&&(Pe(o.neck,o.Head,f(a.neck),s),o.head_end&&Pe(o.Head,o.head_end,f(a.head),s)));let _=[.1,.15,.6,.95,.25,.6,.65,.1,.15,.7,.7,.15,.3,.6][i.bi]||.2,M=(S,P)=>{let E=o[S+"Arm"],w=o[S+"ForeArm"],D=o[S+"Hand"];if(!E||!w||!D||!P)return;let B=P.ua[1]<0?-1:1,J=[P.ua[0]+_*.45,P.ua[1]+B*_*.8,P.ua[2]+_*.25],L=[P.fa[0]+_*.35,P.fa[1]+B*_*.3,P.fa[2]];Pe(E,w,f(J),s),Pe(w,D,f(L),s)};M(p,a.D),M(y,a.O),i.root.updateMatrixWorld(!0);let x=m();i.root.position.y-=x-g}function Dv(i,e,t,n,s){let r=i.bn;if(!r.Spine||!r.RightArm||!r.LeftArm)return;let a=Math.cos(e),o=Math.sin(e),c=p=>new R(a*p[0]-o*p[1],p[2],o*p[0]+a*p[1]),l=[.1,.15,.6,.95,.25,.6,.65,.1,.15,.7,.7,.15,.3,.6][i.bi]||.2,h=t.kind||"clash",u=t.dir<0?-1:1,f=Math.max(0,Math.min(1,t.prog||0)),m=(p,d,b)=>{let v=r[p+"Arm"],_=r[p+"ForeArm"],M=r[p+"Hand"];if(!v||!_||!M)return;let x=p==="Right"?1:-1;Pe(v,_,c([d[0]+l*.28,d[1]+x*l*.62,d[2]+l*.15]),n),Pe(_,M,c([b[0]+l*.2,b[1]+x*l*.22,b[2]]),n)};i.root.updateMatrixWorld(!0);let g=[.38,0,.92],y=[.24,0,.97];if(h==="bull"){let p=Math.sin(s/95+i.ph);g=[.62+.06*p,0,.78-.05*p],y=[.38,0,.92],m("Right",[.68+.16*p,.34,-.22],[.96,-.12,.16+.12*p]),m("Left",[.68-.12*p,-.34,-.22],[.96,.12,.16-.1*p])}else if(h==="swim"){let p=u>0?"Right":"Left",d=u>0?"Left":"Right";g=[.56,-u*.26,.78],y=[.34,-u*.12,.93];let b=Math.sin(f*Math.PI),v=.54+.42*f,_=.46*b-.26*(f>.55?(f-.55)/.45:0);m(p,[v,u*(.44-.28*f),_],[.74+.24*f,u*(.18-.34*f),_+.06]),m(d,[.58,-u*.42,-.38],[.88,u*.12,-.12])}else if(h==="rip"){let p=u>0?"Left":"Right",d=u>0?"Right":"Left",b=p==="Right"?1:-1;g=[.74,u*.24,.62],y=[.42,u*.1,.9],m(p,[.72+.24*f,b*.22,-.44+.88*f],[.92,-b*.16,-.32+.92*f]),m(d,[.32,-b*.52,-.36],[.62,-b*.28,-.08])}else{let p=s/110+i.ph,d=Math.sin(p),b=Math.sin(p+2.75);g=[t.role==="dl"?.46:.34,d*.1,t.role==="dl"?.88:.94],y=[.26,0,.96],m("Right",[.56+.24*d,.36,-.3+.18*d],[.88+.1*d,-.18,.22+.18*d]),m("Left",[.56+.24*b,-.36,-.3+.18*b],[.88+.1*b,.18,.22+.18*b])}r.Spine02&&r.Spine01&&r.Spine&&r.neck&&(Pe(r.Spine02,r.Spine01,c(g),n*.82),Pe(r.Spine01,r.Spine,c(g),n*.86),Pe(r.Spine,r.neck,c(g),n*.9),r.Head&&Pe(r.neck,r.Head,c(y),n*.7))}var br=new R,ti=new R,yr=new R,gs=new R,ho=new R,$e=new R;function mo(i,e,t,n,s){let r=i.bn;Oh(r[e+"Arm"],r[e+"ForeArm"],r[e+"Hand"],t,n,s)}function Oh(i,e,t,n,s,r){if(!i||!e||!t||r<=0)return;i.getWorldPosition(br),e.getWorldPosition(ti),t.getWorldPosition(yr);let a=br.distanceTo(ti),o=ti.distanceTo(yr);gs.subVectors(n,br);let c=Math.min(a+o-.01,Math.max(Math.abs(a-o)+.01,gs.length()));if(c<.01||gs.lengthSq()<.001||(gs.normalize(),ho.copy(s).addScaledVector(gs,-s.dot(gs)),ho.lengthSq()<.001))return;let l=(a*a-o*o+c*c)/(2*c);ho.normalize().multiplyScalar(Math.sqrt(Math.max(0,a*a-l*l))).addScaledVector(gs,l),Pe(i,e,ho,r),e.getWorldPosition(ti),Pe(e,t,ho.subVectors(n,ti),r)}var Lt=new R,xn=new R,Wn=new R,Gn=new R,uo=new R,Za=new it,xr=new R,en=new R,qi=new R,Tt=new R;function Td(i,e){let t=i.bn;if(!t.Head||!t.head_end)return 0;t.Head.getWorldPosition(e),t.head_end.getWorldPosition(Sn);let n=e.distanceTo(Sn)*.52;return e.lerp(Sn,.5),n}function Ad(i,e,t,n,s){let r=i.bn,a=e.bn,o=r.Spine02||r.Spine;if(!o||!r.Head)return;i.root.updateMatrixWorld(!0);let c=Td(i,xr);if(!c)return;qi.set(0,0,0);let l=Math.cos(i.ang),h=Math.sin(i.ang);(!i.hs||n)&&(a.Hips.getWorldPosition(en),i.hs=(xr.x-en.x)*-h+(xr.z-en.z)*l>=0?1:-1);let u=(m,g)=>{Tt.copy(xr).add(qi).sub(m);let y=c+g;if(Tt.length()>=y)return;let d=Math.min(3.4,Math.sqrt(Math.max(0,y*y-Tt.y*Tt.y))-Math.hypot(Tt.x,Tt.z));d<=0||(Tt.y=0,Tt.lengthSq()>.01&&Tt.normalize(),Tt.x+=-h*i.hs*.9-l*.2,Tt.z+=l*i.hs*.9-h*.2,Tt.normalize(),qi.addScaledVector(Tt,d))},f=Td(e,en);f&&u(en,f),u(Oe.position,1.5);for(let m of["Left","Right"]){let g=a[m+"Hand"],y=a[m+"ForeArm"];!g||!y||(g.getWorldPosition(en),u(en,1.35),y.getWorldPosition(wt),en.lerp(wt,.5),u(en,1))}qi.multiplyScalar(t),qi.length()>4.6&&qi.setLength(4.6),i.hv=i.hv||new R,n?i.hv.copy(qi):i.hv.lerp(qi,1-Math.exp(-s*22)),!(i.hv.lengthSq()<4e-4)&&(r.Head.getWorldPosition(xr),o.getWorldPosition(en),Pe(o,r.Head,Tt.copy(xr).add(i.hv).sub(en).normalize().clone(),1),i.root.updateMatrixWorld(!0))}function Uv(i,e,t,n){let s=e.bn;if(!s.LeftArm||!s.RightArm||!s.Hips||!i.bn.LeftArm)return;i.root.updateMatrixWorld(!0),s.LeftArm.getWorldPosition(Lt),s.RightArm.getWorldPosition(xn);let r=Lt.distanceTo(xn);s.Hips.getWorldPosition($e),Lt.lerp(xn,.5).lerp($e,.26);let a=i.px-e.px,o=i.pz-e.pz,c=Math.hypot(a,o)||1;if(c>26)return;a/=c,o/=c;let l=r*[.34,.4,.46,.6,.36,.46,.44,.36,.36,.48][e.bi];for(let h of[-1,1]){let u=Math.sin(n/120+i.ph+h)*.35;$e.set(Lt.x+a*l+o*h*r*.34,Lt.y+u+(i.tr&&i.tr.role==="ol"?-.5:.35),Lt.z+o*l-a*h*r*.34),Wn.set(a*.2+o*h*.9,-.75,o*.2-a*h*.9),mo(i,h===1?"Right":"Left",$e,Wn,t)}}function Nv(i,e,t){let n=e.bn;if(!n.LeftArm||!n.RightArm||!n.Hips||t<=0)return;n.LeftArm.getWorldPosition(Lt),n.RightArm.getWorldPosition(xn);let s=Math.max(2.65,Lt.distanceTo(xn)*[.44,.49,.54,.62,.44,.53,.51,.44,.45,.52][e.bi]);n.Hips.getWorldPosition($e),Lt.lerp(xn,.5).lerp($e,.58);let r=Math.cos(i.ang),a=Math.sin(i.ang);for(let o of[-1,1]){let c=o===1?"Right":"Left",l=i.bn[c+"Hand"],h=i.bn[c+"Arm"],u=i.bn[c+"ForeArm"],f=-.29;h&&u&&l&&(h.getWorldPosition(br),u.getWorldPosition(ti),l.getWorldPosition(yr),$e.set(Lt.x-a*o*s,Lt.y,Lt.z+r*o*s),f=Math.max(-.2,Math.min(.55,(br.distanceTo(ti)+ti.distanceTo(yr)-br.distanceTo($e))*.24-.1))),Gn.set(-a*o+f*r,0,r*o+f*a).normalize(),$e.copy(Lt).addScaledVector(Gn,s+.32),$e.y+=o*.36;let m=Math.max(0,Math.min(1,(5-$e.distanceTo(Oe.position))*.5));$e.y-=m*2.25,uo.subVectors($e,Oe.position);let g=uo.length();g<3.25&&$e.addScaledVector(uo.normalize(),3.25-g),Wn.set(-a*o-.18*r,-.68,r*o-.18*a),mo(i,c,$e,Wn,t);let y=It[i.bi][o===1?"palmR":"palmL"];if(!(!y||!l)){if(l.getWorldQuaternion(Ht),uo.copy(y).applyQuaternion(Ht),Za.setFromUnitVectors(uo,Gn.negate()).multiply(Ht),i.bn[c+"ForeArm"].getWorldPosition(ti),l.getWorldPosition(yr),Tt.set(-Gn.z*o,-.12,Gn.x*o),Tt.addScaledVector(yr.sub(ti).normalize(),.35),Tt.addScaledVector(Gn,-Tt.dot(Gn)),Tt.lengthSq()>.01){Tt.normalize(),en.set(0,1,0).applyQuaternion(Za),en.addScaledVector(Gn,-en.dot(Gn)).normalize();let p=Math.atan2(Sn.crossVectors(en,Tt).dot(Gn),en.dot(Tt));Za.premultiply(Fn.setFromAxisAngle(Gn,Math.max(-1.5,Math.min(1.5,p))))}l.parent.getWorldQuaternion(Fn),l.quaternion.slerp(Fn.invert().multiply(Za),t*.92)}}}var _r=new R,Rd=new R,vr=new it;function Fv(i){let e=It[i];if(e.gp)return e.gp;e.scene.updateMatrixWorld(!0);let t=[];e.scene.traverse(o=>{o.isSkinnedMesh&&t.push(o)});let n={},s=new R;t.forEach((o,c)=>{o.skeleton.update();let l=o.geometry.attributes,h=l.position.count;for(let u=0;u<h;u++){if(l.flop&&l.flop.getY(u)>.02)continue;let f=0,m=-1;for(let g=0;g<4;g++){let y=l.skinWeight.getComponent(u,g);y>m&&(m=y,f=l.skinIndex.getComponent(u,g))}s.fromBufferAttribute(l.position,u),o.applyBoneTransform(u,s),s.applyMatrix4(o.matrixWorld),(n[o.skeleton.bones[f].name]=n[o.skeleton.bones[f].name]||[]).push({m:c,i:u,x:s.x,y:s.y,z:s.z})}});let r=(o,c)=>{if(o.length<=c)return o;let l=o.reduce((f,m)=>(f.x+=m.x/o.length,f.y+=m.y/o.length,f.z+=m.z/o.length,f),{x:0,y:0,z:0}),h=[],u=o.map(f=>Math.hypot(f.x-l.x,f.y-l.y,f.z-l.z));for(let f=0;f<c;f++){let m=0;for(let g=1;g<o.length;g++)u[g]>u[m]&&(m=g);h.push(o[m]);for(let g=0;g<o.length;g++)u[g]=Math.min(f?u[g]:1e9,Math.hypot(o[g].x-o[m].x,o[g].y-o[m].y,o[g].z-o[m].z))}return h},a={L:null,R:null,hl:null,hr:null,body:[]};for(let[o,c]of[["L","Left"],["R","Right"]]){let l=(n[c+"Foot"]||[]).concat(n[c+"ToeBase"]||[]);if(!l.length)continue;let h=1e9,u=-1e9;for(let v of l)h=Math.min(h,v.y),u=Math.max(u,v.y);let f=l.filter(v=>v.y<h+(u-h)*.16),m=e.scene.getObjectByName(c+"Foot").getWorldPosition(new R),g=e.scene.getObjectByName(c+"ToeBase").getWorldPosition(new R),y=g.x-m.x,p=g.z-m.z;f.sort((v,_)=>v.x*y+v.z*p-(_.x*y+_.z*p));let d=f.length,b=Math.max(3,Math.floor(d*.2));a[o]={heel:r(f.slice(0,b),4),toe:r(f.slice(d-b),4),mid:r(f,4)}}for(let o in n){if(/Foot|Toe/.test(o))continue;let c=/Hand/.test(o)?o.startsWith("Left")?"hl":"hr":null;c?a[c]=(a[c]||[]).concat(r(n[o],5)):a.body.push(...r(n[o],/Head|neck/i.test(o)?8:5))}return e.gp=a}var ei=new R,Cd=new it,jn=new R,wi=new R,Si=new R,sc=new R;function Ih(i,e,t){let n=i.sk3[e.m];return t.fromBufferAttribute(n.geometry.attributes.position,e.i),n.applyBoneTransform(e.i,t),t.applyMatrix4(n.matrixWorld)}var Ms=(i,e)=>{let t=1e9;if(e)for(let n of e)t=Math.min(t,Ih(i,n,ei).y);return t},xs=(i,e)=>Math.min(Ms(i,e.heel),Ms(i,e.toe),Ms(i,e.mid)),Ov=/^(knock|fall|bighit|sitfall|rollfall|trip|getup|postrise|divetackle|divecatch|dive|drag|drive|risehelp)/;function Bv(i,e,t,n){let s=Fv(i.bi),r=i.bn;if(!s.L||!s.R)return;i.sk3||(i.sk3=[],i.o.traverse(m=>{m.isSkinnedMesh&&i.sk3.push(m)}));let a=.12,o=(e.lift||0)>.05,c=Ov.test(e.clip)||!!e.rag;i.root.updateMatrixWorld(!0);let l=xs(i,s.L)-a,h=xs(i,s.R)-a,u=0,f=Math.min(l,h);if(n||o||c||e.trench||e.contact||/leap|jump|flip|hurdle|spin/.test(e.clip))u=c?0:f<0?-f:n&&!o&&f>1.6?-(f-1.6)*.55:0;else{let m=l<f+2.2,g=h<f+2.2;u=-(m&&g?(l+h)/2:f),u=Math.max(-1.6,u)}Math.abs(u)>.01&&(i.root.position.y+=u,i.root.updateMatrixWorld(!0),l+=u,h+=u);for(let[m,g,y]of[[s.L,"Left",l],[s.R,"Right",h]]){let p=r[g+"Foot"],d=r[g+"Leg"],b=r[g+"UpLeg"];if(!p||!d||!b)continue;let v=y;if(v>1.6)continue;let _=Math.min(1,(1.6-v)/1.2);if(p.getWorldQuaternion(vr),!o&&!c){wi.set(0,0,0);for(let w of m.heel)wi.addScaledVector(Ih(i,w,ei),1/m.heel.length);Si.set(0,0,0);for(let w of m.toe)Si.addScaledVector(Ih(i,w,ei),1/m.toe.length);Si.sub(wi);let S=Math.hypot(Si.x,Si.z),P=Math.atan2(Si.y,S||.001),E=_*(n?P>0?.25:.35:e.trench||e.stance||e.contact?.4:.92);S>.4&&Math.abs(P)>.03&&Math.abs(P)<1.15&&(sc.set(-Si.z,0,Si.x).divideScalar(S),Cd.setFromAxisAngle(sc,-P*E),vr.premultiply(Cd),d.getWorldQuaternion(Ht),p.quaternion.copy(Ht.invert().multiply(vr)),p.updateWorldMatrix(!1,!0),v=xs(i,m)-a)}let M=!n&&!o&&!c&&!e.trench&&!e.contact,x=v<0?-v:M&&v<1.2?-v*_:0;Math.abs(x)>.02&&(p.getWorldPosition($e),$e.y+=x,d.getWorldPosition(jn),b.getWorldPosition(ei),jn.sub(ei).normalize(),Oh(b,d,p,$e,jn,1),d.getWorldQuaternion(Ht),p.quaternion.copy(Ht.invert().multiply(vr)),p.updateWorldMatrix(!1,!0))}if(!c){let m=Math.min(xs(i,s.L),xs(i,s.R))-a;m<-.05&&(i.root.position.y-=m,i.root.updateMatrixWorld(!0))}if(!n||c||e.trench||e.stumb){for(let[g,y]of[[s.hl,"Left"],[s.hr,"Right"]]){if(!g||!r[y+"Hand"])continue;let p=Ms(i,g)-a;p<0&&p>-9&&(r[y+"Hand"].getWorldPosition($e),$e.y-=p,r[y+"ForeArm"].getWorldPosition(jn),r[y+"Arm"].getWorldPosition(ei),jn.sub(ei),jn.y+=1.5,jn.normalize(),mo(i,y,$e,jn,1))}let m=Math.min(Ms(i,s.body),c?Math.min(xs(i,s.L),xs(i,s.R)):1e9,Ms(i,s.hl),Ms(i,s.hr))-a;m<0&&(i.root.position.y-=m,i.root.updateMatrixWorld(!0))}}function Hv(i,e,t){let n=i.bn;if(!(!n.LeftToeBase||!n.RightToeBase)){e.contact&&(n.LeftToeBase.getWorldPosition(et),n.RightToeBase.getWorldPosition(at),i.root.position.y+=Math.max(-2.8,Math.min(2.8,.72-Math.min(et.y,at.y))));for(let s of["Left","Right"]){let r=n[s+"Foot"],a=n[s+"Leg"],o=n[s+"UpLeg"];r.getWorldPosition(_r),n[s+"ToeBase"].getWorldPosition(Rd);let c=Math.min(_r.y,Rd.y),l=i[s];if((t||!e.contact||c>1.32||l&&l.distanceTo(_r)>3.6)&&(l=null),e.contact&&!l&&c<.92&&(l=_r.clone()),i[s]=l,!(!l&&c>=.65)){if($e.copy(_r),l){let h=Math.min(1,(1.32-c)*2.5,(3.6-l.distanceTo(_r))*.58);$e.x+=(l.x-$e.x)*h,$e.z+=(l.z-$e.z)*h}$e.y+=.69-c,r.getWorldQuaternion(vr),a.getWorldPosition(Wn),o.getWorldPosition(et),Wn.sub(et).normalize(),Oh(o,a,r,$e,Wn,1),a.getWorldQuaternion(Ht),r.quaternion.copy(Ht.invert().multiply(vr))}}}}var kv=["LeftUpLeg","RightUpLeg","LeftArm","RightArm","Head","LeftForeArm","LeftHand","RightForeArm","RightHand","LeftLeg","LeftFoot","RightLeg","RightFoot"],Ka=[2.1,2.1,1.9,1.9,1.9,1,.75,1,.75,1.2,.8,1.2,.8],Ja=[.55,.55,.6,.6,.9,1.3,1.5,1.3,1.5,1,1.3,1,1.3],Dh=[[0,1],[2,3],[0,2],[1,3],[0,3],[1,2],[2,4],[3,4],[2,5],[5,6],[3,7],[7,8],[0,9],[9,10],[1,11],[11,12]],Uh=[[9,11,.62],[10,12,.5],[10,0,.46],[12,1,.46],[6,2,.5],[8,3,.5],[9,2,.5],[11,3,.5],[4,0,.82],[4,1,.82],[6,0,.3],[8,1,.3]],po=new Map,Ai=new Float32Array(39),Pd=new Float32Array(39);function zv(i,e){let t=i.bn,n=i.root.position.x,s=i.root.position.z;for(let r=0;r<13;r++){let a=t[kv[r]];if(!a)return!1;let o=a.matrixWorld.elements;e[r*3]=o[12]-n,e[r*3+1]=o[13],e[r*3+2]=o[14]-s}return!0}var hn=(i,e,t)=>Math.hypot(i[e*3]-i[t*3],i[e*3+1]-i[t*3+1],i[e*3+2]-i[t*3+2]);function Vv(i,e){let t=new Float32Array(Ai),n=new Float32Array(39),s=1;for(let l=0;l<13;l++)s=Math.max(s,t[l*3+1]);let r=Uh.map(([l,h,u])=>(h===0&&l===4||h===1&&l===4?hn(t,l,h):l===9&&h===11||l===10&&h===12?hn(t,0,1):l===9||l===11?hn(t,h,h===2?0:1):l===10?hn(t,0,9)+hn(t,9,10):l===12?hn(t,1,11)+hn(t,11,12):l===6?hn(t,2,5)+hn(t,5,6):hn(t,3,7)+hn(t,7,8))*u),a=Math.sin(i.ang),o=Math.cos(i.ang);for(let l=0;l<13;l++){let h=t[l*3+1]/s,u=Math.exp(-Math.pow((h-e.lvl)/.27,2)),f=(-t[l*3]*a+t[l*3+2]*o)/6,m=1+Math.max(-.6,Math.min(.6,f*(e.side||0)));n[l*3]=(e.vx||0)*(1-u)+(e.dx||0)*e.v*u*m,n[l*3+2]=(e.vy||0)*(1-u)+(e.dy||0)*e.v*u*m,n[l*3+1]=(e.up||0)*(e.lvl<.45?1.15-h*.75:.35+(1-h)*.8)}let c={id:e.id,p:t,q:new Float32Array(t),v:n,L:r,e:0,w:1,links:Dh.map(([l,h])=>hn(t,l,h)),track:[]};return po.set(e.id,c.track),po.size>10&&po.delete(po.keys().next().value),c}var ni=new R,vs=new R,Mr=new R,oM=new Be,$a=new it,Th=new it,Ld=new it;function Gv(i,e,t,n){let s=e.p,r=e.v,a=i.o.scale.y/(i.rs0||(i.rs0=i.o.scale.y)),o=Math.max(1,Math.ceil(n*90)),c=n/o;for(let l=0;l<o;l++){let h=e.e+=c,u=e.q;u.set(s);let f=t.hold||0,m=h<f?1500-1150*h/f:h<f+.7?26:70,g=h<f?26:h<f+.7?.9:3,y=Math.exp(-g*c);for(let v=0;v<13;v++){let _=v*3;h>=f&&(r[_+1]-=(v<4&&h>f+.3?430:225)*c),r[_]+=(Ai[_]-s[_])*m*c,r[_+2]+=(Ai[_+2]-s[_+2])*m*c;let M=Ai[_+1]-s[_+1];r[_+1]+=M*m*c*(h<f||M<0?1:.25),r[_]*=y,r[_+1]*=y,r[_+2]*=y;let x=v===4||v<4?150:210,S=Math.hypot(r[_],r[_+1],r[_+2]);if(S>x){let P=x/S;r[_]*=P,r[_+1]*=P,r[_+2]*=P}s[_]+=r[_]*c,s[_+1]+=r[_+1]*c,s[_+2]+=r[_+2]*c}let p=(s[0]+s[3]+s[6]+s[9])/4,d=(s[2]+s[5]+s[8]+s[11])/4,b=Math.hypot(p,d);if(b>11){let v=(b-11)/b*.5;for(let _=0;_<13;_++)s[_*3]-=p*v,s[_*3+2]-=d*v}for(let v=0;v<5;v++){for(let _=0;_<Dh.length;_++){let[M,x]=Dh[_],P=_<8?hn(Ai,M,x):e.links[_];Id(s,M,x,P,_>=2&&_<8?.7:1)}for(let _=0;_<Uh.length;_++){let[M,x]=Uh[_];hn(s,M,x)<e.L[_]&&Id(s,M,x,e.L[_],.6)}Wv(s);for(let _=0;_<13;_++){let M=Ka[_]*a;s[_*3+1]<M&&(s[_*3+1]=M)}}if(h>f+.08)for(let v of fn.values()){let _=v.rg;if(v===i||!_||_.w<.4||!v.root.visible)continue;let M=v.root.position.x-i.root.position.x,x=v.root.position.z-i.root.position.z;if(!(Math.hypot(M,x)>34))for(let S=0;S<13;S++)for(let P=0;P<5;P++){let E=s[S*3]-_.p[P*3]-M,w=s[S*3+1]-_.p[P*3+1],D=s[S*3+2]-_.p[P*3+2],B=Math.hypot(E,w,D)||1,J=Ka[S]+Ka[P]+.7+(S<4&&P<4?1.7*((i.ms||1)+(v.ms||1)-1):.5);if(B<J){let L=Math.min(.35,(J-B)*.3)/B,N=E*L,V=w>0?w*L+.05:0,Z=D*L;s[S*3]+=N,s[S*3+1]+=V,s[S*3+2]+=Z,u[S*3]+=N,u[S*3+1]+=V,u[S*3+2]+=Z}}}for(let v=0;v<13;v++){let _=v*3,M=r[_+1];for(let x=0;x<3;x++)r[_+x]=(s[_+x]-u[_+x])/c;if(h>f&&(r[_+1]=Math.min(r[_+1],Math.max(M,h<f+.22?95:v<5?6:34))),s[_+1]<=Ka[v]*a+.08){let x=Math.exp(-(v<4?9:4.5)*c);r[_]*=x,r[_+2]*=x,r[_+1]<0&&(r[_+1]*=-.12)}}}}function Id(i,e,t,n,s){let r=e*3,a=t*3,o=i[a]-i[r],c=i[a+1]-i[r+1],l=i[a+2]-i[r+2],h=Math.hypot(o,c,l)||.01,u=Ja[e]+Ja[t],f=(h-n)/h*s/u,m=f*Ja[e],g=f*Ja[t];i[r]+=o*m,i[r+1]+=c*m,i[r+2]+=l*m,i[a]-=o*g,i[a+1]-=c*g,i[a+2]-=l*g}function Wv(i){for(let[e,t,n,s,r,a,o,c]of Xv){let l=i[t*3]-i[e*3],h=i[t*3+1]-i[e*3+1],u=i[t*3+2]-i[e*3+2],f=(i[6]+i[9]-i[0]-i[3])/2,m=(i[7]+i[10]-i[1]-i[4])/2,g=(i[8]+i[11]-i[2]-i[5])/2,y=m*u-g*h,p=g*l-f*u,d=f*h-m*l,b=Math.hypot(y,p,d)||1;y/=b,p/=b,d/=b;let v=((i[a*3]-(i[r*3]+i[o*3])/2)*y+(i[a*3+1]-(i[r*3+1]+i[o*3+1])/2)*p+(i[a*3+2]-(i[r*3+2]+i[o*3+2])/2)*d)*c-.15;if(v<0){let _=-v*c;for(let M=0;M<3;M++){let x=[y,p,d][M]*_;i[a*3+M]+=x*.6,i[o*3+M]-=x*.4}}}}var Xv=[[0,1,0,0,0,9,10,1],[0,1,0,0,1,11,12,1],[2,3,0,0,2,5,6,-1],[2,3,0,0,3,7,8,-1]];function ja(i,e,t,n,s){return ni.subVectors(t,e).normalize(),vs.subVectors(s,n),vs.addScaledVector(ni,-vs.dot(ni)).normalize(),Mr.crossVectors(vs,ni),i.makeBasis(Mr,vs,ni),i}var Qt=[...Array(13)].map(()=>new R),gn=[...Array(13)].map(()=>new R),Ah=new R,Rh=new R,Nn=new R,fo=new R,Qa=new Be,ec=new Be;function Dd(i,e,t){i.getWorldQuaternion(Th),Th.premultiply(e),i.parent.getWorldQuaternion(Ld),i.quaternion.slerp(Ld.invert().multiply(Th),t),i.updateWorldMatrix(!1,!0)}function Ud(i,e,t){let n=i.bn,s=i.root.position.x,r=i.root.position.z;for(let c=0;c<13;c++)gn[c].set(Ai[c*3]+s,Ai[c*3+1],Ai[c*3+2]+r),Qt[c].set(e[c*3]+s,e[c*3+1],e[c*3+2]+r),t<1&&Qt[c].lerpVectors(gn[c],Qt[c],t);Ah.lerpVectors(Qt[0],Qt[1],.5),Rh.lerpVectors(Qt[2],Qt[3],.5),Nn.lerpVectors(gn[0],gn[1],.5),fo.lerpVectors(gn[2],gn[3],.5),ja(Qa,Qt[0],Qt[1],Ah,Rh),ja(ec,gn[0],gn[1],Nn,fo),$a.setFromRotationMatrix(Qa.multiply(ec.transpose())),Dd(n.Hips,$a,1),n.LeftUpLeg.getWorldPosition(ni),n.RightUpLeg.getWorldPosition(vs),ni.lerp(vs,.5),n.Hips.getWorldPosition(Mr),Mr.add(Ah).sub(ni),n.Hips.parent.worldToLocal(Mr),n.Hips.position.copy(Mr),n.Hips.updateWorldMatrix(!1,!0);let a=[n.Spine02,n.Spine01,n.Spine].filter(Boolean);for(let c=0;c<a.length;c++)n.LeftArm.getWorldPosition(gn[2]),n.RightArm.getWorldPosition(gn[3]),fo.lerpVectors(gn[2],gn[3],.5),a[c].getWorldPosition(Nn),ja(Qa,Qt[2],Qt[3],Nn,Rh),ja(ec,gn[2],gn[3],Nn,fo),$a.setFromRotationMatrix(Qa.multiply(ec.transpose())),Dd(a[c],$a,c===a.length-1?.9:.45);n.neck&&n.Head&&Pe(n.neck,n.Head,Nn.subVectors(Qt[4],n.neck.getWorldPosition(fo)).normalize().clone(),.85);for(let[c,l,h,u,f,m]of[["LeftArm","LeftForeArm","LeftHand",2,5,6],["RightArm","RightForeArm","RightHand",3,7,8],["LeftUpLeg","LeftLeg","LeftFoot",0,9,10],["RightUpLeg","RightLeg","RightFoot",1,11,12]])!n[c]||!n[l]||!n[h]||(Nn.subVectors(Qt[f],Qt[u]),Nn.lengthSq()>.01&&Pe(n[c],n[l],Nn.clone(),1),Nn.subVectors(Qt[m],Qt[f]),Nn.lengthSq()>.01&&Pe(n[l],n[h],Nn.clone(),1));let o=9;for(let c of["LeftToeBase","RightToeBase","LeftHand","RightHand","head_end","Head","LeftFoot","RightFoot","Hips"])n[c]&&(n[c].getWorldPosition(ni),o=Math.min(o,ni.y-(c==="Hips"?1.7:.55)));o<0&&(i.root.position.y-=o),i.root.updateMatrixWorld(!0)}function qv(i,e,t,n){let s=e.rag;if(i.ms=e.mass||1,!s){i.rg&&(i.rg=null);return}if(i.root.updateMatrixWorld(!0),!zv(i,Ai))return;if(t.replay){let c=po.get(s.id);if(!c||!c.length)return;let l=0;for(;l<c.length-1&&c[l+1].e<=s.e;)l++;let h=c[l],u=c[Math.min(c.length-1,l+1)],f=u.e>h.e?Math.max(0,Math.min(1,(s.e-h.e)/(u.e-h.e))):0;for(let m=0;m<39;m++)Pd[m]=h.p[m]+(u.p[m]-h.p[m])*f;Ud(i,Pd,h.w+(u.w-h.w)*f);return}(!i.rg||i.rg.id!==s.id)&&(i.rg=Vv(i,s));let r=i.rg,a=Math.max(0,Math.min(.12,s.e-r.e)),o=e.clip==="getup"||e.clip==="postrise"||!["sitfall","rollfall","bighit","fall","knock","drive","drag","protect","stumble","divetackle"].includes(e.clip);if(a>0&&(Gv(i,r,s,a),r.w=o?Math.max(0,r.w-a*2.6):Math.min(1,r.w+a*4),(!r.track.length||r.e-r.track[r.track.length-1].e>.024)&&(r.track.push({e:r.e,w:r.w,p:new Float32Array(r.p)}),r.track.length>150&&r.track.shift())),r.w>.01){let c=r.w*r.w*(3-2*r.w);Ud(i,r.p,c)}}z.ragdoll=!0;var rc=[[2,1],[1.6,1],[1.3,1],[1.1,2],[.9,2],[.75,0]],ii={tier:0,top:0,auto:!0,avg:16.7,n:0,calm:0,wait:0,from:null,fails:0,last:0,saved:null,start(i){this.top=i?1:0,this.tier=i?2:0;try{let e=JSON.parse(localStorage.getItem("bl7q")||"null");e&&e.top===this.top&&e.tier>=this.top&&e.tier<rc.length&&(this.tier=e.tier)}catch{}},save(){try{localStorage.setItem("bl7q",JSON.stringify({top:this.top,tier:this.tier}))}catch{}},set(i){this.tier=i,this.n=0,this.calm=0,this.wait=1200},tick(i,e){if(!(!this.auto||!(i>0)||i>250)){if(this.wait>0){this.wait-=i,this.wait<=0&&(this.avg=null);return}if(this.avg=this.avg==null?i:this.avg+(i-this.avg)*.04,this.n++,!(this.n<50)){if(this.from){let t=this.from;if(this.from=null,t.up){if(this.avg>19.5){this.fails++,this.set(t.tier);return}this.save()}else if(this.avg>t.avg*.93){if(++this.dull>=2){this.auto=!1,this.set(t.home),this.save();return}}else this.dull=0,this.save();!t.up&&this.dull?this.home=t.home:this.home=null}if(this.avg>19.5&&(!e||this.avg>25)&&this.tier<rc.length-1){this.from={avg:this.avg,tier:this.tier,home:this.home??this.tier},this.set(this.tier+1);return}this.avg<17.6?(this.calm+=i,this.calm>1e4&&!e&&this.tier>this.top&&this.fails<2&&(this.from={avg:this.avg,tier:this.tier,up:!0},this.set(this.tier-1))):this.calm=0}}},dull:0,home:null};z.quality=ii;Xe.tonemapping_pars_fragment=Xe.tonemapping_pars_fragment.replace("vec3 CustomToneMapping( vec3 color ) { return color; }",`vec3 CustomToneMapping( vec3 color ) {
 // a minus exposure means the street: less candy, more contrast, amber light and cool shadows
 float street=step(toneMappingExposure,0.);color*=abs(toneMappingExposure);
 float l=dot(color,vec3(.2126,.7152,.0722));
 if(street>.5){color=max(vec3(0.),mix(vec3(l),color,.94))*mix(vec3(.92,.97,1.05),vec3(1.05,1.,.9),smoothstep(.02,.42,l));color=pow(color*5.,vec3(1.16))*.2;}
 else color=max(vec3(0.),mix(vec3(l),color,1.14));
 float x=min(color.r,min(color.g,color.b)),o=x<.08?x-6.25*x*x:.04;color-=o;
 float peak=max(color.r,max(color.g,color.b)),k=.74;if(peak<k)return color;
 float d=1.-k,np=1.-d*d/(peak+d-k);color*=np/peak;
 float gm=1.-1./(.16*(peak-np)+1.);return mix(color,vec3(np),gm);
}`);var Nh=[{grit:["#e9c48f",.62],st:[[0,"#4d5663"],[.45,"#7f8083"],[.8,"#bfa27c"],[1,"#e2b985"]],far:"#8f8071",near:"#6b5f54",kind:"docks"},{grit:["#eef0d2",.55],st:[[0,"#6f8480"],[.5,"#9fac99"],[.85,"#c9cdac"],[1,"#dcdcb8"]],far:"#8f9c80",near:"#64745a",kind:"swamp"},{grit:["#ff9d55",.7],st:[[0,"#35283a"],[.4,"#74414a"],[.75,"#c9683c"],[1,"#f0a55c"]],far:"#8c4a3c",near:"#542f31",kind:"works"},{grit:["#4b4470",.5],st:[[0,"#0b0d1c"],[.5,"#1b1b34"],[.85,"#3a3154"],[1,"#5a4668"]],far:"#2c2744",near:"#171528",kind:"city",lit:1,stars:1},{grit:["#f0a98c",.6],st:[[0,"#2c3557"],[.45,"#5b5f86"],[.8,"#b98480"],[1,"#e3ae86"]],far:"#5c5a7c",near:"#393a58",kind:"city",lit:1},{st:[[0,"#1467d8"],[.45,"#39a9f5"],[.8,"#9fe2ff"],[1,"#e6faff"]],cl:"#ffffff",cs:"#b9dcf2",n:15,far:"#9cc9e6",near:"#6ea6cf",kind:"docks",sun:["#fff7cf",.62,.42,70]}];function Yv(i,e,t,[n,s],r){let c=document.createElement("canvas");c.width=256,c.height=128;let l=c.getContext("2d"),h=l.createImageData(256,128),u=new Ue(n),f=(y,p)=>{let d=Math.sin(y*127.1+p*311.7+r*53)*43758.5453;return d-Math.floor(d)},m=(y,p,d)=>{let b=Math.floor(y),v=Math.floor(p),_=y-b,M=p-v,x=_*_*(3-2*_),S=M*M*(3-2*M),P=(b%d+d)%d,E=(P+1)%d;return(f(P,v)*(1-x)+f(E,v)*x)*(1-S)+(f(P,v+1)*(1-x)+f(E,v+1)*x)*S},g=y=>255*Math.pow(y,1/2.2);for(let y=0;y<128;y++)for(let p=0;p<256;p++){let d=y/128,b=1/(1.12-d),v=0,_=.5,M=6;for(let w=0;w<5;w++)v+=_*m(p/256*M,b*M*.55,M),_*=.5,M*=2;let x=Math.max(0,Math.min(1,(v-.4)*3.4)),S=Math.max(0,Math.min(1,(v-.56)*4)),P=(y*256+p)*4,E=.42+.75*S*(.35+.65*d);h.data[P]=g(u.r)*E,h.data[P+1]=g(u.g)*E,h.data[P+2]=g(u.b)*E*1.04,h.data[P+3]=255*x*s*(1-Math.pow(d,6)*.6)}l.putImageData(h,0,0),i.imageSmoothingQuality="high",i.drawImage(c,0,0,e,t)}function Zv(i){let e=Nh[i]||Nh[0],t=document.createElement("canvas"),n=t.width=2048,s=t.height=768,r=t.getContext("2d"),a=31+i*97,o=()=>(a=(a*16807+11)%2147483647,a/2147483647),c=s*.86,l=r.createLinearGradient(0,0,0,c);for(let[u,f]of e.st)l.addColorStop(u,f);if(r.fillStyle=l,r.fillRect(0,0,n,s),e.stars)for(let u=0;u<260;u++){r.fillStyle="rgba(255,255,255,"+(.3+o()*.7)+")";let f=o()<.1?3:1.6;r.fillRect(o()*n,o()*c*.7,f,f)}if(e.sun)for(let u of[0,.5]){let f=(e.sun[1]+u)%1*n,m=e.sun[2]*c,g=e.sun[3],y=r.createRadialGradient(f,m,g*.3,f,m,g*3.4);y.addColorStop(0,e.sun[0]),y.addColorStop(.22,e.sun[0]+"aa"),y.addColorStop(1,e.sun[0]+"00"),!u&&(r.fillStyle=y,r.fillRect(f-g*4,m-g*4,g*8,g*8),r.fillStyle="#fff",r.beginPath(),r.arc(f,m,g*.42,0,7),r.fill())}let h=(u,f,m)=>{for(let[g,y,p]of[[e.cs,m*.16,1],[e.cl,0,.94]]){r.fillStyle=g,r.beginPath();let d=a;for(let b=0;b<7;b++){let v=b/6-.5,_=m*(.62-Math.abs(v)*.78)*p*(.8+(d>>b&3)*.1);r.moveTo(u+v*m*3.2+_,f+y),r.arc(u+v*m*3.2,f+y-_*.35,Math.max(4,_),0,7)}r.fill(),r.fillRect(u-m*1.5,f+y-m*.02,m*3,m*.2*p)}};e.grit&&Yv(r,n,c,e.grit,i);for(let u=0;u<(e.n||0);u++){let f=26+o()*58,m=c*(.3+o()*.5);h(f*2+o()*(n-f*4),m,f*(.55+m/c*.6))}return[[e.far,1],[e.near,.62]].forEach(([u,f],m)=>{r.fillStyle=u;for(let g=0;g<n;){let y=26+o()*64,p=(40+o()*o()*170)*f;if(e.kind==="swamp")r.beginPath(),r.arc(g+y/2,c-p*.6,y*.8,0,7),r.fill(),r.fillRect(g+y*.4,c-p*.6,y*.18,p);else if(e.kind==="works"&&o()<.35)r.beginPath(),r.moveTo(g,c),r.lineTo(g+9,c-p*1.35),r.lineTo(g+23,c-p*1.35),r.lineTo(g+32,c),r.fill();else if(e.kind==="docks"&&o()<.3){let d=c-p*1.15;r.fillRect(g+6,d,7,c-d),r.fillRect(g+34,d,7,c-d),r.fillRect(g-30,d,112,7),r.fillRect(g+20,d-26,6,28),r.lineWidth=3,r.strokeStyle=u,r.beginPath(),r.moveTo(g-28,d),r.lineTo(g+23,d-26),r.lineTo(g+80,d),r.stroke()}else if(r.fillRect(g,c-p,y,p+2),(e.lit||e.stars)&&m){let d=r.fillStyle;for(let b=6;b<y-8;b+=11)for(let v=8;v<p-6;v+=13)o()<.42&&(r.fillStyle=o()<.7?"#ffdf86":"#8ff0ff",r.fillRect(g+b,c-p+v,5,6));r.fillStyle=d}g+=y*(.75+o()*.5)}r.fillRect(0,c-10*f,n,s)}),t}function Kv(i){if(z.dome||(z.dome=new nt(new Vn(2600,2600,2400,40,1,!0),new Mt({side:Jt,fog:!1,toneMapped:!1,depthWrite:!1})),z.dome.renderOrder=-20,z.dome.frustumCulled=!1,st.add(z.dome),z.skyT=[],z.domeTop=new nt(new Aa(2620,24).rotateX(Math.PI/2),new Mt({fog:!1,toneMapped:!1,depthWrite:!1})),z.domeTop.renderOrder=-21,z.domeTop.frustumCulled=!1,st.add(z.domeTop)),!z.skyT[i]){let e=new Xt(Zv(i));e.colorSpace=Ke,e.wrapS=cn,e.repeat.set(2,1),z.skyT[i]=e}z.dome.material.map=z.skyT[i],z.dome.material.needsUpdate=!0,z.domeTop.material.color.set(Nh[i].st[0][1])}function Nd(i){if(!i){for(let e of z._hid)e.visible=!0;z._hid.length=0;return}z._hid=[];for(let e of st.children)e.visible&&!e.isLight&&!e.userData.actor&&(e.visible=!1,z._hid.push(e))}var Ch=/^(run|sprint|carry)/,Jv=i=>i==="sprint"?6/13:i[3]==="_"?0:2/12;function $v(i){let e=document.createElement("canvas");e.width=e.height=4;let t=e.getContext("2d",{willReadFrequently:!0}),n=s=>{t.drawImage(s,0,0,4,4);let r=t.getImageData(0,0,4,4).data,a=[0,0,0];for(let o=0;o<64;o++)o%4<3&&(a[o%4]+=r[o]/16);return new Ue().setRGB(a[0]/255,a[1]/255,a[2]/255,Ke)};try{let s=n(i),r=n(z.lotTex.image);for(let a of z.apron)a.color.setRGB(s.r/r.r,s.g/r.g,s.b/r.b)}catch{}}z.frame=function(i){if(!z.ready)return!1;let e=_s.getBoundingClientRect(),t=performance.now();ii.last&&!i.replay&&ii.tick(t-ii.last,!!i.busy),ii.last=t;let[n,s]=rc[ii.tier],r=Math.min(n,Math.max(1,window.devicePixelRatio||1)),a=Math.round(e.width*r),o=Math.round(e.height*r);if(z._fn=(z._fn||0)+1,Rt.shadowMap.enabled!==s>0&&(Rt.shadowMap.enabled=s>0,bn.castShadow=s>0),Rt.shadowMap.autoUpdate=s===1,s>1&&(z._fn%s===0||i.repReset)&&(Rt.shadowMap.needsUpdate=!0),(qt.width!==a||qt.height!==o||z._l!==e.left||z._t!==e.top)&&(Rt.setSize(a,o,!1),qt.style.left=e.left+"px",qt.style.top=e.top+"px",qt.style.width=e.width+"px",qt.style.height=e.height+"px",z._l=e.left,z._t=e.top,i.sky&&(qt.style.backgroundImage="url("+i.sky+"),linear-gradient(#05081a,#1a1740 20%,#2a2a5a 28%,#11141f 28.2%)",qt.style.backgroundSize=340/Qn*e.width+"px "+190/un*e.height+"px,100% 100%",qt.style.backgroundPosition="0 "+-34/un*e.height+"px,0 0",qt.style.backgroundRepeat="repeat-x,no-repeat")),i.mood&&z._mood!==i.mood.k){z._mood=i.mood.k,Kv(i.mood.k),z.hemi.color.set(i.mood.hs||13952255),z.hemi.groundColor.set(i.mood.hg||4210785);{let _=i.mood.nite||0,M=i.mood.lum||1;z.beamMat.opacity=.075*_,z.beamMat.visible=_>.05,z.glowMat.opacity=.82*_,z.glowMat.visible=_>.05;for(let x of z.tone)x.color.setScalar(M);for(let x of z.blockM)x.emissiveIntensity=_*1.25;Hd.value.set(i.mood.rim||16777215).multiplyScalar(i.mood.rk||.5)}if(bn.intensity=i.mood.sun,bn.color.set(i.mood.sc),z.hemi.intensity=i.mood.hemi,z.rim&&z.rim.color.set(i.mood.rim||i.mood.sc),z.beamMat&&z.beamMat.color.set(i.mood.sc),z.glowMat&&z.glowMat.color.set(i.mood.sc),st.fog&&st.fog.color.set(i.mood.fog||1119263),st.fog&&(st.fog.near=i.mood.fn||780,st.fog.far=i.mood.ff||2200),Rt.toneMappingExposure=i.mood.ex||1,z.dGroups&&z.dGroups.forEach((_,M)=>_.visible=M===i.mood.k),z.atmo){let _=z.atmo.cfg[i.mood.k]||z.atmo.cfg[0];z.atmo.mat.color.setHex(_.col),z.atmo.mat.size=_.sz,z.atmo.mat.opacity=_.op}}if(z.atmo&&(z.atmo.pts.visible=!i.solo,!i.solo)){let _=z.atmo,M=_.cfg[z._mood||0]||_.cfg[0],x=_.pos,S=_.seed,P=i.now/1e3,E=Math.min(.05,i.dt||.016);for(let w=0;w<_.N;w++){let D=w*3,B=S[D+1];x[D]+=M.vx*E*B+Math.sin(P*1.3+S[D])*M.sw*E*.35,x[D+1]+=M.vy*E*B+Math.cos(P*1.7+S[D])*M.sw*E*.25,x[D+2]+=Math.cos(P*1.1+S[D])*M.sw*E*.3,x[D+1]<4?x[D+1]=120:x[D+1]>125&&(x[D+1]=6),x[D]<0?x[D]+=z.FL:x[D]>z.FL&&(x[D]-=z.FL),x[D+2]<-45?x[D+2]=z.FW+40:x[D+2]>z.FW+45&&(x[D+2]=-40)}_.pts.geometry.attributes.position.needsUpdate=!0}if(z.dPulse&&z._mood!=null){let _=i.now/420;for(let M=0;M<z.dPulse.length;M++){let x=z.dPulse[M];if(x.d===z._mood){let S=.88+.18*Math.sin(_+M*1.3);x.m.scale.set(S,S,S)}}}i.tex&&i.texKey!==md&&(md=i.texKey,ys.image=i.tex,ys.needsUpdate=!0,$v(i.tex),z.endCaps[0].material.color.set(i.teams[1].c1),z.endCaps[1].material.color.set(i.teams[0].c1));let c=i.camDir,l=i.cam.x,h=i.cam.l,u=i.foc||Fd,f=i.ch||nv;z._foc!==u&&(z._foc=u,$n.fov=2*Math.atan((un-Ti)/u)*180/Math.PI,$n.setViewOffset(Qn,2*(un-Ti),0,un-Ti-Ti,Qn,un),$n.updateProjectionMatrix()),$n.position.set(l,f,h),$n.lookAt(l+c,f,h);let m=l+c*260;bn.position.set(m-c*250,300,h-300),bn.target.position.set(m,0,i.FW/2),Ph.visible=Lh.visible=i.lines,Ph.position.set(i.los,.25,i.FW/2),Lh.position.set(i.fdx,.3,i.FW/2);let g=Math.min(.05,i.dt),y=i.rNow!=null?i.rNow:i.now;for(let _ of i.players){let M=_.a3,x=Rv(_,M);if(x.ang==null||i.solo||i.replay||i.repReset||x.px==null||Math.hypot(_.x-x.px,_.y-x.pz)>95)x.ang=_.ang,x.px=_.x,x.pz=_.y;else{let W=1-Math.exp(-g*42);x.px+=(_.x-x.px)*W,x.pz+=(_.y-x.pz)*W}let S=nc(M.face??_.ang,x.ang);i.replay&&M.face!=null&&(x.ang=M.face),i.replay||(x.ang+=S*(1-Math.exp(-g*(M.clip==="throw"||M.thrLock?52:21))));let P=22.5/x.bh*M.h*([1.04,1,1.05,.9,1,1,1,1,1,1,1.03,1.02,1.04,1.07][x.bi]||1),E=x.bi===M.body&&M.w||1;x.o.scale.set(P*E,P,P*E);let w=M.qbPkt&&M.clip!=="throw"&&!i.solo?Math.abs(Math.sin(y/175+x.ph))*(M.qbPkt===2?.42:.22):0;if(x.root.position.set(x.px+(M.pullX||0),(M.lift||0)+w,x.pz+(M.pullY||0)),x.root.rotation.y=Math.PI/2-(x.ang+(M.spin||0)),x.sh){x.sh.visible=!i.solo||i.solo===_.t+"_"+_.i;let W=Math.max(0,M.lift||0),re=Math.max(.55,1-W*.022)*(E*.6+.5);x.sh.position.set(x.root.position.x,.2,x.root.position.z),x.sh.rotation.y=-x.ang;let Y=["knock","fall","bighit","sitfall","rollfall","trip"].includes(M.clip);x.sh.scale.set(re*(Y?1.65:1.07),1,re*(Y?.87:.73)),x.sh.material.opacity=Math.max(.14,.62-W*.018)}let D=Ch.test(M.clip)&&!M.stance&&!i.solo,B=(M.spinP||0)*.28*(M.spin>=0?1:-1),J=(M.spinP||0)*.26,L=D?Math.max(-.27,Math.min(.17,M.fwdA!=null?M.fwdA*(M.fwdA<0?62e-5:34e-5):(M.accF||0)*.24/(M.mass||1))):0,N=(M.bank||0)+(D?Math.max(-.36,Math.min(.36,-(M.latA||0)*58e-5-S*.2*(M.mass||1))):0)+B,V=(M.trench?.07:0)+(M.stumb?.28:D?Math.min(.24,(M.clip[3]==="_"?.02:M.clip==="sprint"?.14:(M.rate||1)*.1)+L):0)+J;i.repReset?(x.bank=N,x.lean=V,x.ix=0,x.iz=0):(x.bank=(x.bank||0)+(N-(x.bank||0))*Math.min(1,g*12),x.lean=(x.lean||0)+(V-(x.lean||0))*Math.min(1,g*11));let Z=0,$=0;if(M.impT>0){let W=Math.cos(x.ang),re=Math.sin(x.ang),Y=Math.min(1,M.impT*4.5);Z=((M.impX||0)*W+(M.impY||0)*re)*Y*.34,$=(-(M.impX||0)*re+(M.impY||0)*W)*Y*.34}x.ix=(x.ix||0)+(Z-(x.ix||0))*Math.min(1,g*22),x.iz=(x.iz||0)+($-(x.iz||0))*Math.min(1,g*22);let Q=M.contact?.16:1;{let W=0,re=0;if(M.tilt){let fe=Math.cos(x.ang),I=Math.sin(x.ang);W=(M.tilt[0]*fe+M.tilt[1]*I)*.5,re=(-M.tilt[0]*I+M.tilt[1]*fe)*.52}let Y=i.repReset?1:Math.min(1,g*13);x.tf=(x.tf||0)+(W-(x.tf||0))*Y,x.tl=(x.tl||0)+(re-(x.tl||0))*Y}x.o.rotation.z=x.bank-x.iz*Q-x.tl,x.o.rotation.x=x.lean+x.ix*Q+x.tf;let ne=Yi[M.clip]?M.clip:"idle",he=0;if(D&&!i.replay){let W=Math.hypot(x.px-(x.lastX??x.px),x.pz-(x.lastZ??x.pz)),re=M.trench?.64:M.speed>5&&g>0?Math.max(.12,Math.min(1.2,W/(g*M.speed))):1,Y=x.acts[ne].getClip().duration||.5;x.stride=((x.stride??x.ph%1)+g*re*(M.rate||1)*Math.max(.88,Math.min(1.12,1/M.h))/Y)%1}x.lastX=x.px,x.lastZ=x.pz;let pe=1-Math.exp(-g*(M.contact?28:i.replay?32:M.t!=null?ne==="getup"?9:ne==="throw"?45:25:D?18:14));for(let W in x.acts){let re=x.w[W]||0,Y=W===ne?1:0,fe=i.repReset?Y:re+(Y-re)*pe;x.w[W]=fe,he+=fe}for(let W in x.acts){let re=x.acts[W];re.setEffectiveWeight(x.w[W]/(he||1));let Y=re.getClip().duration||1;if(W===ne&&M.t!=null)re.paused=!0,re.time=Math.max(0,Math.min(Y-.02,M.t));else if(W===ne&&i.replay&&M.rt!=null)re.paused=!0,re.time=(M.rt%Y+Y)%Y;else if(D&&!i.replay&&Ch.test(W))re.paused=!0,re.time=(x.stride+Jv(W))%1*Y;else{if(re.paused&&W!==ne)continue;re.paused=!1,re.timeScale=Ch.test(W)?M.rate||1:M.irate||1}}if(x.mixer.update(g),x.st=i.repReset?M.stance?1:0:(x.st||0)+((M.stance?1:0)-(x.st||0))*Math.min(1,g*(M.stance?16:12)),M.stance&&(x.sk=M.stance,x.sm=M.mir),x.st>.02&&x.sk&&Iv(x,x.ang,x.sk,x.sm,x.st,y),x.tw=i.repReset?M.trench?1:0:(x.tw||0)+((M.trench?1:0)-(x.tw||0))*Math.min(1,g*(M.trench?18:14)),M.trench&&(x.tr=M.trench),x.tw>.02&&x.tr&&x.st<.5&&Dv(x,x.ang,x.tr,x.tw,y),x.pw=i.repReset?M.pose?1:0:(x.pw||0)+((M.pose?1:0)-(x.pw||0))*Math.min(1,g*9),M.pose&&(x.pk=M.pose,x.pd=M.poseDir),x.pw>.02&&x.pk&&x.bn.RightArm&&x.bn.LeftArm){x.root.updateMatrixWorld(!0),zd(x,x.ang);let W=x.fx,re=x.fz,Y=x.bn,fe=I=>Sn.set(W*I[0]-re*I[1],I[2],re*I[0]+W*I[1]).clone();if(x.pk==="point"){let I=Math.sin(y/260)*.12;Pe(Y.RightArm,Y.RightForeArm,fe([.8,.55+I,.3]),x.pw),Pe(Y.RightForeArm,Y.RightHand,fe([.9,.35+I,.25]),x.pw)}else if(x.pk==="wrap")Pe(Y.RightArm,Y.RightForeArm,fe([.88,.48,-.12]),x.pw),Pe(Y.RightForeArm,Y.RightHand,fe([.62,-.55,.08]),x.pw),Pe(Y.LeftArm,Y.LeftForeArm,fe([.88,-.48,-.12]),x.pw),Pe(Y.LeftForeArm,Y.LeftHand,fe([.62,.55,.08]),x.pw);else if(x.pk==="brace")Pe(Y.LeftArm,Y.LeftForeArm,fe([.62,-.52,-.36]),x.pw),Pe(Y.LeftForeArm,Y.LeftHand,fe([.88,-.24,-.12]),x.pw);else if(x.pk==="swat"){let I=M.swatP!=null?M.swatP:.5,le=Math.sin(I*Math.PI),U=.85*le-.25*(I>.5?(I-.5)*2:0);Pe(Y.RightArm,Y.RightForeArm,fe([.48+.42*I,.26,U]),x.pw),Pe(Y.RightForeArm,Y.RightHand,fe([.65+.3*I,.08,U+.16]),x.pw),Pe(Y.LeftArm,Y.LeftForeArm,fe([.25,-.52,-.25]),x.pw)}else if(x.pk==="stiff"){let I=M.swatP==null?1:Math.min(1,(1-M.swatP)*2.6),le=M.swatDir==null?-.16:Math.max(-1.1,Math.min(.14,nc(M.swatDir,x.ang)));Pe(Y.LeftArm,Y.LeftForeArm,fe([Math.cos(le),Math.sin(le)-.12,.14]),x.pw*I),Pe(Y.LeftForeArm,Y.LeftHand,fe([Math.cos(le),Math.sin(le),.12]),x.pw*I)}else if(x.pk==="teeter"){let I=y/85+x.ph,le=.45+.55*(M.poseK||.5);Pe(Y.LeftArm,Y.LeftForeArm,fe([.2+.35*Math.cos(I),-.95,.25+.45*Math.sin(I)]),x.pw*le),Pe(Y.LeftForeArm,Y.LeftHand,fe([.3+.5*Math.cos(I+.6),-.75,.35+.5*Math.sin(I+.6)]),x.pw*le)}else if(x.pk==="take"&&x.pd){let I=Math.hypot(x.pd[0],x.pd[1])||1,le=x.pd[0]/I,U=x.pd[1]/I;for(let k of["Right","Left"]){let H=Y[k+"Arm"],de=Y[k+"ForeArm"],K=Y[k+"Hand"];if(!H||!de||!K)continue;let A=k==="Right"?1:-1;Pe(H,de,fe([.55,A*.5,-.45]),x.pw),Pe(de,K,fe([.85,-A*.15,.1]),x.pw)}}else{let I=Math.abs(Math.sin(y/170))*.5;Pe(Y.RightArm,Y.RightForeArm,fe([.1,.45,.9+I]),x.pw),Pe(Y.RightForeArm,Y.RightHand,fe([.05,.2,1]),x.pw),Pe(Y.LeftArm,Y.LeftForeArm,fe([.1,-.45,.9+I]),x.pw),Pe(Y.LeftForeArm,Y.LeftHand,fe([.05,-.2,1]),x.pw)}}if(x.pl=(x.pl||0)+((M.plant&&D?M.plant[0]:0)-(x.pl||0))*Math.min(1,g*(M.plant?30:11)),M.plant&&(x.plS=M.plant[1]),x.pl>.03&&D){let W=x.bn,re=x.plS>0?"Right":"Left",Y=x.plS>0?"Left":"Right",fe=I=>{let le=Math.cos(x.ang),U=Math.sin(x.ang);return new R(le*I[0]-U*I[1],I[2],U*I[0]+le*I[1]).normalize()};x.root.position.y-=1.7*x.pl*P/(22.5/x.bh),x.root.updateMatrixWorld(!0),Pe(W[re+"UpLeg"],W[re+"Leg"],fe([.34,x.plS*.62,-.86]),x.pl),Pe(W[re+"Leg"],W[re+"Foot"],fe([.02,x.plS*.5,-.95]),x.pl),Pe(W[Y+"UpLeg"],W[Y+"Leg"],fe([.5,x.plS*.12,-.75]),x.pl*.7),Pe(W[Y+"Leg"],W[Y+"Foot"],fe([-.6,x.plS*.1,-.7]),x.pl*.6)}M.contact||M.secure||["rollfall","sitfall","postrise","getup","bighit"].includes(ne)?Hv(x,M,i.repReset||i.dt>.08):x.Left=x.Right=null,qv(x,M,i,g),Bv(x,M,i,D);let q=i.ball.fly,ae=!i.ball.holder&&q&&q.tgt===_&&q.dur-q.t<.4&&M.clip!=="knock"&&M.clip!=="fall"&&M.clip!=="bighit"&&M.clip!=="jumpcatch",ue=M.clip==="throw",we=ae||M.secure&&i.ball.holder===_||i.ball.holder===_&&!ue&&M.clip!=="knock"&&M.clip!=="fall"&&M.clip!=="bighit"&&M.clip!=="jumpcatch";M.give&&(x.gv=M.give);let Se=ae?"reach":M.secure||M.contact||M.clip==="sitfall"||M.clip==="rollfall"?"cradle":M.give?"give":M.cradle?"cradle":M.show?"show":M.qb?"ready":"tuck";if(we&&(x.mode=Se),ue?x.hold=0:i.repReset?x.hold=we?1:0:x.hold+=((we?1:0)-x.hold)*Math.min(1,g*(Se==="cradle"||Se==="ready"||i.replay?28:16)),x.hold>.02&&(x.root.updateMatrixWorld(!0),Lv(x,x.ang+(M.spin||0),x.mode,x.hold,M.wind,0,M.clip==="spin",M.clip==="carry")),x.meshes&&x.meshes.length){let W=.48,re=.48;ae||M.clip==="jumpcatch"||M.clip==="divecatch"?(W=.06,re=.06):i.ball.holder===_&&!ue?x.mode==="ready"||x.mode==="cradle"||x.mode==="give"?(W=.86,re=.86):x.mode==="show"?(W=1,re=.42):(W=1,re=x.pk==="stiff"&&x.pw>.3?.05:.66):M.grip?W=re=.15+.65*M.grip[2]:ue?(W=.82,re=.35):M.clip.startsWith("run")||M.clip==="sprint"?(W=.62,re=.62):M.clip==="cel_pound"||M.clip==="cel_stomp"?W=re=.95:(M.clip.startsWith("idle")||M.clip==="celebrate"||M.clip==="dance"||M.clip==="victory")&&(W=.22,re=.22);let Y=i.repReset?1:Math.min(1,g*18);x.gR=(x.gR||0)+(W-(x.gR||0))*Y,x.gL=(x.gL||0)+(re-(x.gL||0))*Y;for(let fe of x.meshes)fe.morphTargetInfluences&&fe.morphTargetInfluences.length>=2&&(fe.morphTargetInfluences[0]=x.gR,fe.morphTargetInfluences[1]=x.gL)}{let W=0,re=0;if(M.look&&!i.solo&&!M.contact&&M.clip!=="sitfall"&&M.clip!=="rollfall"&&M.clip!=="bighit"&&M.clip!=="flip"&&M.clip!=="throw"&&M.clip!=="spin"){let fe=M.look[0]-x.px,I=M.look[1]-x.pz,le=Math.hypot(fe,I);le>10&&(W=Math.max(-.92,Math.min(.92,nc(Math.atan2(I,fe),x.ang))),re=Math.max(-.38,Math.min(.38,Math.atan2((M.look[2]||14)-16,le))))}let Y=Math.min(1,g*10);if(x.lyaw=(x.lyaw||0)+(W-(x.lyaw||0))*Y,x.lpit=(x.lpit||0)+(re-(x.lpit||0))*Y,(Math.abs(x.lyaw)>.02||Math.abs(x.lpit)>.02)&&x.bn.Head){let fe=x.bn;fe.neck&&(dn.setFromAxisAngle(wt.set(0,1,0),-x.lyaw*.42),fe.neck.quaternion.multiply(dn)),dn.setFromAxisAngle(wt.set(0,1,0),-x.lyaw*.58),Ht.setFromAxisAngle(wt.set(1,0,0),-x.lpit*.7),fe.Head.quaternion.multiply(dn).multiply(Ht)}}if(dv(x,M,i,g),i.ball.holder===_&&x.hand){x.root.updateMatrixWorld(!0);let W=x.bn,re=ue?Math.cos(x.ang):x.fx!=null?x.fx:Math.cos(x.ang),Y=ue?Math.sin(x.ang):x.fx!=null?x.fz:Math.sin(x.ang),fe=-Y,I=re;if(W.RightForeArm){W.RightForeArm.getWorldPosition(et),x.hand.getWorldPosition(at),Bt.copy(at).sub(et);let le=Math.max(2,Bt.length()),U=ue?"throw":M.clip==="jumpcatch"?"cradle":x.mode,k=9,H=x.px,de=x.pz;if(W.RightArm&&W.LeftArm){let O=wt.clone();W.RightArm.getWorldPosition(O);let se=Sn.clone();W.LeftArm.getWorldPosition(se),k=Math.max(4,O.distanceTo(se)),H=(O.x+se.x)/2,de=(O.z+se.z)/2}let K=.82;if(Oe.scale.set(1.4,K,K),U==="throw")Oe.position.copy(at).addScaledVector(Bt,.18),Oe.position.y+=.28,Qe.set(re,.18,Y).normalize(),Et.set(0,1,0),Ot.crossVectors(Qe,Et).normalize(),Et.crossVectors(Ot,Qe).normalize(),Oe.quaternion.setFromRotationMatrix(Ya.makeBasis(Qe,Et,Ot));else if((U==="ready"||U==="cradle"||U==="give")&&W.LeftHand){W.LeftHand.getWorldPosition(Sn);let O=U==="ready"?.52:.5,se=Ot.set(0,0,0);W.LeftForeArm&&(W.LeftForeArm.getWorldPosition(Qe),se.copy(Sn).sub(Qe));let oe=et.copy(at).addScaledVector(Bt,.28),ie=Sn.clone().addScaledVector(se,.28);Oe.position.set(oe.x*O+ie.x*(1-O)+re*.45,oe.y*O+ie.y*(1-O)+.26,oe.z*O+ie.z*(1-O)+Y*.45),Qe.set(re*.48-fe*.18,.72,Y*.48-I*.18).normalize(),Et.set(re*.68,.42,Y*.68).normalize(),Ot.crossVectors(Qe,Et).normalize(),Et.crossVectors(Ot,Qe).normalize(),Oe.quaternion.setFromRotationMatrix(Ya.makeBasis(Qe,Et,Ot));let be=Oe.position.x-H,xe=Oe.position.z-de,Me=Math.hypot(be,xe)||1,Ie=k*.28+K;if(Me<Ie&&(Oe.position.x=H+be/Me*Ie,Oe.position.z=de+xe/Me*Ie),M.secure&&W.Hips){W.Hips.getWorldPosition(Lt),W.LeftArm.getWorldPosition(et),W.RightArm.getWorldPosition(at),xn.subVectors(at,et).normalize(),wt.copy(et).lerp(at,.5),Sn.subVectors(wt,Lt).normalize(),Bt.crossVectors(Sn,xn).normalize(),$e.copy(wt).lerp(Lt,.37).addScaledVector(Bt,k*(x.bi===3?.62:.41)+.88),$e.y=Math.max(1.05,$e.y);let ce=M.fold||0;Oe.position.lerp($e,ce),dn.setFromUnitVectors(Qe.set(1,0,0),xn),Oe.quaternion.slerp(dn,ce);for(let G of[-1,1])$e.copy(Oe.position).addScaledVector(xn,1.34*G),Wn.copy(xn).multiplyScalar(G).addScaledVector(Sn,-1.5),mo(x,G===1?"Right":"Left",$e,Wn,ce)}}else if(U==="show")Oe.position.copy(at).addScaledVector(Bt,.22),Oe.position.y+=.68,Qe.copy(Bt).normalize(),Et.set(re,.2,Y).normalize(),Ot.crossVectors(Qe,Et).normalize(),Et.crossVectors(Ot,Qe).normalize(),Oe.quaternion.setFromRotationMatrix(Ya.makeBasis(Qe,Et,Ot));else{Qe.copy(Bt).normalize(),Et.set(fe*.08+re*.08,.99,I*.08+Y*.08),Et.addScaledVector(Qe,-Et.dot(Qe)),Et.lengthSq()<1e-4&&Et.set(0,1,0),Et.normalize(),Ot.crossVectors(Qe,Et).normalize(),Ot.x*fe+Ot.z*I<0&&Ot.negate();let O=Math.max(.56,Math.min(1.36,le*(It[x.bi]&&It[x.bi].faRatio||.22)));Oe.position.copy(et).addScaledVector(Qe,le*(M.clip==="stiff"||M.clip==="stumble"?.64:.46)).addScaledVector(Et,O+K*.72).addScaledVector(Ot,-.22);let se=W.Spine||W.Hips,oe=W.Spine02||W.Spine01||W.RightArm;if(se&&oe){let Me=new R,Ie=new R;se.getWorldPosition(Me),oe.getWorldPosition(Ie);let ce=Ie.clone().sub(Me),G=ce.lengthSq()||1,ge=Math.max(0,Math.min(1,Oe.position.clone().sub(Me).dot(ce)/G)),Re=Me.addScaledVector(ce,ge),Te=Oe.position.clone().sub(Re);Te.y=0;let ve=Te.length()||.01,me=k*.25+K*.72;if(ve<me){let De=me-ve;Oe.position.x+=(fe*.82+re*.57)*De,Oe.position.z+=(I*.82+Y*.57)*De}}{let Me=Math.max(0,Math.min(1,Oe.position.clone().sub(et).dot(Qe)/le)),Ie=et.clone().addScaledVector(Qe,Me*le),ce=Oe.position.distanceTo(Ie),G=O+K*.72;ce<G&&Oe.position.addScaledVector(Et,G-ce)}let ie=Qe.clone().addScaledVector(Ot,-.08).normalize(),be=Et.clone().multiplyScalar(.45).addScaledVector(Ot,.89).normalize(),xe=new R().crossVectors(ie,be).normalize();be.crossVectors(xe,ie).normalize(),Oe.quaternion.setFromRotationMatrix(Ya.makeBasis(ie,be,xe))}let T=_.t+"_"+_.i;(z._bh!==T||i.repReset)&&(z._bh=T,z._bt=i.replay||i.repReset?1:0),i.replay&&(z._bt=1),z._bt=Math.min(1,(z._bt||0)+g*(U==="throw"||U==="cradle"?24:14)),z._bt<1&&z._bp?(wt.copy(Oe.position),Oe.position.copy(z._bp).lerp(wt,z._bt*z._bt)):z._bp=z._bp||new R,z._bt>=1&&z._bp.copy(Oe.position)}else x.hand.getWorldPosition(wt),Oe.position.copy(wt)}}if(!i.solo)for(let _ of i.players){let M=fn.get(_.t+"_"+_.i);if(!M)continue;let x=_.a3.hands,S=x&&fn.get(x[0]),P=!!S&&S.root.visible!==!1;if(M.hg=i.repReset?P?x[1]:0:(M.hg||0)+((P?x[1]:0)-(M.hg||0))*Math.min(1,g*13),P&&(M.hk=x[0]),M.hg>.04){let E=fn.get(M.hk);E&&Uv(M,E,M.hg,i.now)}}if(i.ball.holder){let _=i.ball.holder,M=fn.get(_.t+"_"+_.i);if(M&&_.a3?.fendKey&&_.a3.clip==="stiff"){let x=fn.get(_.a3.fendKey),S=M.bn.LeftArm;if(x?.bn.LeftArm&&x.bn.RightArm&&S){S.getWorldPosition(Lt),x.bn.LeftArm.getWorldPosition($e),x.bn.RightArm.getWorldPosition(xn),xn.distanceToSquared(Lt)<$e.distanceToSquared(Lt)&&$e.copy(xn);let P=_.a3.swatP||0,E=Math.min(1,P*6,(1-P)*2.8);Wn.set(Math.sin(M.ang),-.65,-Math.cos(M.ang)),$e.lerp(Lt,.17),mo(M,"Left",$e,Wn,E)}}if(M)for(let x of i.players){let S=fn.get(x.t+"_"+x.i);x.a3.grip?(Ad(S,M,Math.min(1,x.a3.grip[2]*1.6),i.repReset,g),Nv(S,M,x.a3.grip[2])):S!==M&&x.t!==_.t&&x.a3.stumb&&Math.hypot(x.x-_.x,x.y-_.y)<34?Ad(S,M,1,i.repReset||!S.hs,g):S.hv&&(S.hv.set(0,0,0),S.hs=0)}}let p=new Set(i.players.map(_=>_.t+"_"+_.i));for(let[_,M]of fn){let x=p.has(_)&&(!i.solo||_===i.solo);M.root.visible=x,M.sh&&(M.sh.visible=x)}Oe.visible=!i.solo,Ei&&(Ei.visible=!i.solo);let d=i.ball,b=i.rNow!=null?i.rNow:i.now;if(!d.holder){z._bh=null,Oe.scale.set(1.76,1.04,1.04);let _=d.x,M=Math.max(2.6,d.z||2.6),x=d.y;if(d.fly){let S=Math.max(0,Math.min(1,d.fly.t/d.fly.dur));M=(d.z||12)+3.5;let P=d.fly.x0+"_"+d.fly.y0+"_"+d.fly.x1+"_"+d.fly.y1;if(z._flyKey!==P&&(z._flyKey=P,z._off=null,!i.replay)){let E=null;for(let D of i.players)D.t===d.fly.from&&D.thrAt&&(!E||D.thrAt>E.thrAt)&&(E=D);let w=E&&fn.get(E.t+"_"+E.i);w&&w.hand&&i.now-E.thrAt<400&&(w.root.updateMatrixWorld(!0),w.hand.getWorldPosition(wt),z._off=new R(wt.x-d.fly.x0,wt.y-M,wt.z-d.fly.y0))}if(z._off&&!i.replay){let E=1-Math.min(1,S*3.2);_+=z._off.x*E,M+=z._off.y*E,x+=z._off.z*E}if(S>.7&&d.fly.tgt){let E=fn.get(d.fly.tgt.t+"_"+d.fly.tgt.i);if(E&&E.bn&&E.bn.RightHand&&E.bn.LeftHand){let w=Math.hypot(d.fly.tgt.x-d.fly.x1,d.fly.tgt.y-d.fly.y1);if(w<24){E.bn.RightHand.getWorldPosition(et),E.bn.LeftHand.getWorldPosition(at);let D=(et.y+at.y)/2,B=Math.max(0,(S-.7)/.3),J=B*B*(3-2*B)*Math.max(0,Math.min(1,(24-w)/12));M+=(Math.max(6,Math.min(32,D))-M)*J,_+=((et.x+at.x)*.5-_)*J,x+=((et.z+at.z)*.5-x)*J}}}}else d.free||(M=2.6);if(Oe.position.set(_,M,x),z._bp||(z._bp=new R),z._bp.copy(Oe.position),d.fly){let S=d.fly,P=Math.atan2(S.y1-S.y0,S.x1-S.x0),E=Math.min(1,S.t/S.dur),w=S.wobble||0,D=Math.atan2(4*(1-2*E)*S.arc-3,Math.hypot(S.x1-S.x0,S.y1-S.y0)||1),B=-P;if(S.type==="tip"||S.type==="pitch")Oe.rotation.set(0,B,b/55,"YZX");else{let J=S.type==="bullet"?42:S.type==="touch"?58:84;w>0&&(D+=Math.sin(b/48)*.32*w,B+=Math.cos(b/48)*.26*w),Oe.rotation.set(b/(J*(1+w*.65)),B,D,"YZX")}}else d.free?Oe.rotation.set(0,-Math.atan2(d.free.vy,d.free.vx),d.free.rot,"YZX"):Oe.rotation.set(0,d.restAng||0,0,"YZX")}if(Ei&&!i.solo){let _=Math.max(0,Oe.position.y-2),M=Math.max(.42,1.05-_*.011);Ei.position.set(Oe.position.x,.24,Oe.position.z),Ei.scale.set(M,1,M),Ei.material.opacity=Math.max(.12,.68-_*.008)}z.updateStands(i,g);let v=i.view||z.dbg;if(z.dome){let _=v?v.p:[$n.position.x,0,$n.position.z];z.dome.position.set(_[0],2400*(.5-.14)-60,_[2]),z.domeTop.position.set(_[0],2400*.86-62,_[2]),z.dome.visible=z.domeTop.visible=!i.noSky}if(v){z.dc||(z.dc=new Pt(30,Qn/un,1,4e3)),z.dc.fov!==(v.fov||30)&&(z.dc.fov=v.fov||30,z.dc.updateProjectionMatrix()),v.sx!=null?z.dc.setViewOffset(Qn,un,Qn/2-v.sx,v.sy!=null?un/2-v.sy:0,Qn,un):z.dc.view&&z.dc.view.enabled&&z.dc.clearViewOffset(),z.dc.position.set(...v.p),z.dc.lookAt(...v.l);let _=st.fog;i.view&&(st.fog=null),z._bare&&Nd(!0),Rt.render(st,z.dc),z._bare&&Nd(!1),st.fog=_}else Rt.render(st,$n);return!0};z.show=function(i){qt&&z.on!==i&&(z.on=i,qt.style.display=i?"block":"none",_s.style.background=i?"transparent":"#000")};z.perf=()=>({lowPower:si,tier:ii.tier,scale:rc[ii.tier][0],frameMs:ii.avg,fans:z.fans?z.fans.length:0,crowdDraws:1,draws:Rt?.info.render.calls,triangles:Rt?.info.render.triangles,shadows:!!(Rt&&Rt.shadowMap&&Rt.shadowMap.enabled)});z.clipState=(i,e)=>{let t=fn.get(i);if(!t||!t.acts)return null;let n=t.acts[e]||t.acts.idle;return n?{t:n.time,d:n.getClip().duration||1}:null};z._dbg=()=>({ballM:Oe,actors:fn,bodies:It});z.canvas=()=>qt;window.G3D=z;})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
