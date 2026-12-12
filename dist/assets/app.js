(()=>{var po="162";var oc=0,Ro=1,ac=2;var il=1,lc=2,rn=3,Kt=0,Rt=1,gt=2,yn=0,An=1,Po=2,Io=3,Lo=4,cc=5,Bn=100,hc=101,uc=102,Do=103,Vo=104,fc=200,dc=201,pc=202,mc=203,Cr=204,Rr=205,gc=206,xc=207,vc=208,yc=209,Ac=210,_c=211,Mc=212,Sc=213,Ec=214,bc=0,wc=1,Tc=2,ms=3,Cc=4,Rc=5,Pc=6,Ic=7,sl=0,Lc=1,Dc=2,_n=0,Vc=1,Uc=2,Nc=3,Fc=4,Bc=5,Oc=6,zc=7;var rl=300,vi=301,yi=302,Pr=303,Ir=304,Fs=306,Lr=1e3,Ct=1001,Dr=1002,St=1003,Uo=1004;var Ci=1005;var mt=1006,Js=1007;var zn=1008;var Mn=1009,kc=1010,Hc=1011,mo=1012,ol=1013,xn=1014,on=1015,Ui=1016,al=1017,ll=1018,kn=1020,qc=1021,Xt=1023,Gc=1024,Wc=1025,Hn=1026,Ai=1027,Yc=1028,cl=1029,Xc=1030,hl=1031,ul=1033,Zs=33776,Ks=33777,js=33778,$s=33779,No=35840,Fo=35841,Bo=35842,Oo=35843,fl=36196,zo=37492,ko=37496,Ho=37808,qo=37809,Go=37810,Wo=37811,Yo=37812,Xo=37813,Qo=37814,Jo=37815,Zo=37816,Ko=37817,jo=37818,$o=37819,ea=37820,ta=37821,er=36492,na=36494,ia=36495,Qc=36283,sa=36284,ra=36285,oa=36286;var gs=2300,xs=2301,tr=2302,aa=2400,la=2401,ca=2402;var Jc=3200,Zc=3201,Kc=0,jc=1,Zt="",Bt="srgb",bn="srgb-linear",go="display-p3",Bs="display-p3-linear",vs="linear",tt="srgb",ys="rec709",As="p3";var Kn=7680;var ha=519,$c=512,eh=513,th=514,dl=515,nh=516,ih=517,sh=518,rh=519,ua=35044;var fa="300 es",Vr=1035,an=2e3,_s=2001,Sn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},yt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var nr=Math.PI/180,Ur=180/Math.PI;function ki(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(yt[i&255]+yt[i>>8&255]+yt[i>>16&255]+yt[i>>24&255]+"-"+yt[e&255]+yt[e>>8&255]+"-"+yt[e>>16&15|64]+yt[e>>24&255]+"-"+yt[t&63|128]+yt[t>>8&255]+"-"+yt[t>>16&255]+yt[t>>24&255]+yt[n&255]+yt[n>>8&255]+yt[n>>16&255]+yt[n>>24&255]).toLowerCase()}function Tt(i,e,t){return Math.max(e,Math.min(t,i))}function oh(i,e){return(i%e+e)%e}function ir(i,e,t){return(1-t)*i+t*e}function da(i){return(i&i-1)===0&&i!==0}function Nr(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ri(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function wt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Be=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},He=class i{constructor(e,t,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],p=n[7],d=n[2],m=n[5],x=n[8],A=s[0],u=s[3],f=s[6],M=s[1],y=s[4],b=s[7],L=s[2],C=s[5],w=s[8];return r[0]=a*A+o*M+l*L,r[3]=a*u+o*y+l*C,r[6]=a*f+o*b+l*w,r[1]=c*A+h*M+p*L,r[4]=c*u+h*y+p*C,r[7]=c*f+h*b+p*w,r[2]=d*A+m*M+x*L,r[5]=d*u+m*y+x*C,r[8]=d*f+m*b+x*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],p=h*a-o*c,d=o*l-h*r,m=c*r-a*l,x=t*p+n*d+s*m;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let A=1/x;return e[0]=p*A,e[1]=(s*c-h*n)*A,e[2]=(o*n-s*a)*A,e[3]=d*A,e[4]=(h*t-s*l)*A,e[5]=(s*r-o*t)*A,e[6]=m*A,e[7]=(n*l-c*t)*A,e[8]=(a*t-n*r)*A,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(sr.makeScale(e,t)),this}rotate(e){return this.premultiply(sr.makeRotation(-e)),this}translate(e,t){return this.premultiply(sr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},sr=new He;function pl(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ms(i){return document.createElement(i)}function ah(){let i=Ms("canvas");return i.style.display="block",i}var pa={};function lh(i){i in pa||(pa[i]=!0,console.warn(i))}var ma=new He().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),ga=new He().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Wi={[bn]:{transfer:vs,primaries:ys,toReference:i=>i,fromReference:i=>i},[Bt]:{transfer:tt,primaries:ys,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[Bs]:{transfer:vs,primaries:As,toReference:i=>i.applyMatrix3(ga),fromReference:i=>i.applyMatrix3(ma)},[go]:{transfer:tt,primaries:As,toReference:i=>i.convertSRGBToLinear().applyMatrix3(ga),fromReference:i=>i.applyMatrix3(ma).convertLinearToSRGB()}},ch=new Set([bn,Bs]),Ze={enabled:!0,_workingColorSpace:bn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!ch.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,e,t){if(this.enabled===!1||e===t||!e||!t)return i;let n=Wi[e].toReference,s=Wi[t].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,e){return this.convert(i,this._workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this._workingColorSpace)},getPrimaries:function(i){return Wi[i].primaries},getTransfer:function(i){return i===Zt?vs:Wi[i].transfer}};function gi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function rr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var jn,Ss=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{jn===void 0&&(jn=Ms("canvas")),jn.width=e.width,jn.height=e.height;let n=jn.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=jn}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ms("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=gi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(gi(t[n]/255)*255):t[n]=gi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},hh=0,Es=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:hh++}),this.uuid=ki(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(or(s[a].image)):r.push(or(s[a]))}else r=or(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function or(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ss.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var uh=0,Pt=class i extends Sn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ct,s=Ct,r=mt,a=zn,o=Xt,l=Mn,c=i.DEFAULT_ANISOTROPY,h=Zt){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:uh++}),this.uuid=ki(),this.name="",this.source=new Es(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Be(0,0),this.repeat=new Be(1,1),this.center=new Be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new He,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==rl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Lr:e.x=e.x-Math.floor(e.x);break;case Ct:e.x=e.x<0?0:1;break;case Dr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Lr:e.y=e.y-Math.floor(e.y);break;case Ct:e.y=e.y<0?0:1;break;case Dr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}};Pt.DEFAULT_IMAGE=null;Pt.DEFAULT_MAPPING=rl;Pt.DEFAULT_ANISOTROPY=1;var xt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],p=l[8],d=l[1],m=l[5],x=l[9],A=l[2],u=l[6],f=l[10];if(Math.abs(h-d)<.01&&Math.abs(p-A)<.01&&Math.abs(x-u)<.01){if(Math.abs(h+d)<.1&&Math.abs(p+A)<.1&&Math.abs(x+u)<.1&&Math.abs(c+m+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,b=(m+1)/2,L=(f+1)/2,C=(h+d)/4,w=(p+A)/4,D=(x+u)/4;return y>b&&y>L?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=C/n,r=w/n):b>L?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=C/s,r=D/s):L<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),n=w/r,s=D/r),this.set(n,s,r,t),this}let M=Math.sqrt((u-x)*(u-x)+(p-A)*(p-A)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(u-x)/M,this.y=(p-A)/M,this.z=(d-h)/M,this.w=Math.acos((c+m+f-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Fr=class extends Sn{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new xt(0,0,e,t),this.scissorTest=!1,this.viewport=new xt(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mt,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0,count:1},n);let r=new Pt(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Es(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ln=class extends Fr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},bs=class extends Pt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=St,this.minFilter=St,this.wrapR=Ct,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Br=class extends Pt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=St,this.minFilter=St,this.wrapR=Ct,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var En=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],p=n[s+3],d=r[a+0],m=r[a+1],x=r[a+2],A=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=p;return}if(o===1){e[t+0]=d,e[t+1]=m,e[t+2]=x,e[t+3]=A;return}if(p!==A||l!==d||c!==m||h!==x){let u=1-o,f=l*d+c*m+h*x+p*A,M=f>=0?1:-1,y=1-f*f;if(y>Number.EPSILON){let L=Math.sqrt(y),C=Math.atan2(L,f*M);u=Math.sin(u*C)/L,o=Math.sin(o*C)/L}let b=o*M;if(l=l*u+d*b,c=c*u+m*b,h=h*u+x*b,p=p*u+A*b,u===1-o){let L=1/Math.sqrt(l*l+c*c+h*h+p*p);l*=L,c*=L,h*=L,p*=L}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=p}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],p=r[a],d=r[a+1],m=r[a+2],x=r[a+3];return e[t]=o*x+h*p+l*m-c*d,e[t+1]=l*x+h*d+c*p-o*m,e[t+2]=c*x+h*m+o*d-l*p,e[t+3]=h*x-o*p-l*d-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),p=o(r/2),d=l(n/2),m=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=d*h*p+c*m*x,this._y=c*m*p-d*h*x,this._z=c*h*x+d*m*p,this._w=c*h*p-d*m*x;break;case"YXZ":this._x=d*h*p+c*m*x,this._y=c*m*p-d*h*x,this._z=c*h*x-d*m*p,this._w=c*h*p+d*m*x;break;case"ZXY":this._x=d*h*p-c*m*x,this._y=c*m*p+d*h*x,this._z=c*h*x+d*m*p,this._w=c*h*p-d*m*x;break;case"ZYX":this._x=d*h*p-c*m*x,this._y=c*m*p+d*h*x,this._z=c*h*x-d*m*p,this._w=c*h*p+d*m*x;break;case"YZX":this._x=d*h*p+c*m*x,this._y=c*m*p+d*h*x,this._z=c*h*x-d*m*p,this._w=c*h*p-d*m*x;break;case"XZY":this._x=d*h*p-c*m*x,this._y=c*m*p-d*h*x,this._z=c*h*x+d*m*p,this._w=c*h*p+d*m*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],p=t[10],d=n+o+p;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(n>o&&n>p){let m=2*Math.sqrt(1+n-o-p);this._w=(h-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>p){let m=2*Math.sqrt(1+o-n-p);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+p-n-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Tt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let m=1-t;return this._w=m*a+t*this._w,this._x=m*n+t*this._x,this._y=m*s+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),p=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=a*p+this._w*d,this._x=n*p+this._x*d,this._y=s*p+this._y*d,this._z=r*p+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(xa.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(xa.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),p=2*(r*n-a*t);return this.x=t+l*c+a*p-o*h,this.y=n+l*h+o*c-r*p,this.z=s+l*p+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ar.copy(this).projectOnVector(e),this.sub(ar)}reflect(e){return this.sub(ar.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ar=new N,xa=new En,qn=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(qt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(qt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=qt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,qt):qt.fromBufferAttribute(r,a),qt.applyMatrix4(e.matrixWorld),this.expandByPoint(qt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Yi.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Yi.copy(n.boundingBox)),Yi.applyMatrix4(e.matrixWorld),this.union(Yi)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,qt),qt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Pi),Xi.subVectors(this.max,Pi),$n.subVectors(e.a,Pi),ei.subVectors(e.b,Pi),ti.subVectors(e.c,Pi),un.subVectors(ei,$n),fn.subVectors(ti,ei),In.subVectors($n,ti);let t=[0,-un.z,un.y,0,-fn.z,fn.y,0,-In.z,In.y,un.z,0,-un.x,fn.z,0,-fn.x,In.z,0,-In.x,-un.y,un.x,0,-fn.y,fn.x,0,-In.y,In.x,0];return!lr(t,$n,ei,ti,Xi)||(t=[1,0,0,0,1,0,0,0,1],!lr(t,$n,ei,ti,Xi))?!1:(Qi.crossVectors(un,fn),t=[Qi.x,Qi.y,Qi.z],lr(t,$n,ei,ti,Xi))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,qt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(qt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:($t[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),$t[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),$t[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),$t[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),$t[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),$t[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),$t[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),$t[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints($t),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},$t=[new N,new N,new N,new N,new N,new N,new N,new N],qt=new N,Yi=new qn,$n=new N,ei=new N,ti=new N,un=new N,fn=new N,In=new N,Pi=new N,Xi=new N,Qi=new N,Ln=new N;function lr(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ln.fromArray(i,r);let o=s.x*Math.abs(Ln.x)+s.y*Math.abs(Ln.y)+s.z*Math.abs(Ln.z),l=e.dot(Ln),c=t.dot(Ln),h=n.dot(Ln);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var fh=new qn,Ii=new N,cr=new N,_i=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):fh.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ii.subVectors(e,this.center);let t=Ii.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ii,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(cr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ii.copy(e.center).add(cr)),this.expandByPoint(Ii.copy(e.center).sub(cr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},en=new N,hr=new N,Ji=new N,dn=new N,ur=new N,Zi=new N,fr=new N,Ni=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,en)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=en.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(en.copy(this.origin).addScaledVector(this.direction,t),en.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){hr.copy(e).add(t).multiplyScalar(.5),Ji.copy(t).sub(e).normalize(),dn.copy(this.origin).sub(hr);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Ji),o=dn.dot(this.direction),l=-dn.dot(Ji),c=dn.lengthSq(),h=Math.abs(1-a*a),p,d,m,x;if(h>0)if(p=a*l-o,d=a*o-l,x=r*h,p>=0)if(d>=-x)if(d<=x){let A=1/h;p*=A,d*=A,m=p*(p+a*d+2*o)+d*(a*p+d+2*l)+c}else d=r,p=Math.max(0,-(a*d+o)),m=-p*p+d*(d+2*l)+c;else d=-r,p=Math.max(0,-(a*d+o)),m=-p*p+d*(d+2*l)+c;else d<=-x?(p=Math.max(0,-(-a*r+o)),d=p>0?-r:Math.min(Math.max(-r,-l),r),m=-p*p+d*(d+2*l)+c):d<=x?(p=0,d=Math.min(Math.max(-r,-l),r),m=d*(d+2*l)+c):(p=Math.max(0,-(a*r+o)),d=p>0?r:Math.min(Math.max(-r,-l),r),m=-p*p+d*(d+2*l)+c);else d=a>0?-r:r,p=Math.max(0,-(a*d+o)),m=-p*p+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(hr).addScaledVector(Ji,d),m}intersectSphere(e,t){en.subVectors(e.center,this.origin);let n=en.dot(this.direction),s=en.dot(en)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),p>=0?(o=(e.min.z-d.z)*p,l=(e.max.z-d.z)*p):(o=(e.max.z-d.z)*p,l=(e.min.z-d.z)*p),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,en)!==null}intersectTriangle(e,t,n,s,r){ur.subVectors(t,e),Zi.subVectors(n,e),fr.crossVectors(ur,Zi);let a=this.direction.dot(fr),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;dn.subVectors(this.origin,e);let l=o*this.direction.dot(Zi.crossVectors(dn,Zi));if(l<0)return null;let c=o*this.direction.dot(ur.cross(dn));if(c<0||l+c>a)return null;let h=-o*dn.dot(fr);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ht=class i{constructor(e,t,n,s,r,a,o,l,c,h,p,d,m,x,A,u){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,p,d,m,x,A,u)}set(e,t,n,s,r,a,o,l,c,h,p,d,m,x,A,u){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=p,f[14]=d,f[3]=m,f[7]=x,f[11]=A,f[15]=u,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/ni.setFromMatrixColumn(e,0).length(),r=1/ni.setFromMatrixColumn(e,1).length(),a=1/ni.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),p=Math.sin(r);if(e.order==="XYZ"){let d=a*h,m=a*p,x=o*h,A=o*p;t[0]=l*h,t[4]=-l*p,t[8]=c,t[1]=m+x*c,t[5]=d-A*c,t[9]=-o*l,t[2]=A-d*c,t[6]=x+m*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,m=l*p,x=c*h,A=c*p;t[0]=d+A*o,t[4]=x*o-m,t[8]=a*c,t[1]=a*p,t[5]=a*h,t[9]=-o,t[2]=m*o-x,t[6]=A+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,m=l*p,x=c*h,A=c*p;t[0]=d-A*o,t[4]=-a*p,t[8]=x+m*o,t[1]=m+x*o,t[5]=a*h,t[9]=A-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,m=a*p,x=o*h,A=o*p;t[0]=l*h,t[4]=x*c-m,t[8]=d*c+A,t[1]=l*p,t[5]=A*c+d,t[9]=m*c-x,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,m=a*c,x=o*l,A=o*c;t[0]=l*h,t[4]=A-d*p,t[8]=x*p+m,t[1]=p,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=m*p+x,t[10]=d-A*p}else if(e.order==="XZY"){let d=a*l,m=a*c,x=o*l,A=o*c;t[0]=l*h,t[4]=-p,t[8]=c*h,t[1]=d*p+A,t[5]=a*h,t[9]=m*p-x,t[2]=x*p-m,t[6]=o*h,t[10]=A*p+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(dh,e,ph)}lookAt(e,t,n){let s=this.elements;return Vt.subVectors(e,t),Vt.lengthSq()===0&&(Vt.z=1),Vt.normalize(),pn.crossVectors(n,Vt),pn.lengthSq()===0&&(Math.abs(n.z)===1?Vt.x+=1e-4:Vt.z+=1e-4,Vt.normalize(),pn.crossVectors(n,Vt)),pn.normalize(),Ki.crossVectors(Vt,pn),s[0]=pn.x,s[4]=Ki.x,s[8]=Vt.x,s[1]=pn.y,s[5]=Ki.y,s[9]=Vt.y,s[2]=pn.z,s[6]=Ki.z,s[10]=Vt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],p=n[5],d=n[9],m=n[13],x=n[2],A=n[6],u=n[10],f=n[14],M=n[3],y=n[7],b=n[11],L=n[15],C=s[0],w=s[4],D=s[8],I=s[12],v=s[1],_=s[5],W=s[9],R=s[13],S=s[2],B=s[6],P=s[10],V=s[14],H=s[3],z=s[7],j=s[11],ne=s[15];return r[0]=a*C+o*v+l*S+c*H,r[4]=a*w+o*_+l*B+c*z,r[8]=a*D+o*W+l*P+c*j,r[12]=a*I+o*R+l*V+c*ne,r[1]=h*C+p*v+d*S+m*H,r[5]=h*w+p*_+d*B+m*z,r[9]=h*D+p*W+d*P+m*j,r[13]=h*I+p*R+d*V+m*ne,r[2]=x*C+A*v+u*S+f*H,r[6]=x*w+A*_+u*B+f*z,r[10]=x*D+A*W+u*P+f*j,r[14]=x*I+A*R+u*V+f*ne,r[3]=M*C+y*v+b*S+L*H,r[7]=M*w+y*_+b*B+L*z,r[11]=M*D+y*W+b*P+L*j,r[15]=M*I+y*R+b*V+L*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],p=e[6],d=e[10],m=e[14],x=e[3],A=e[7],u=e[11],f=e[15];return x*(+r*l*p-s*c*p-r*o*d+n*c*d+s*o*m-n*l*m)+A*(+t*l*m-t*c*d+r*a*d-s*a*m+s*c*h-r*l*h)+u*(+t*c*p-t*o*m-r*a*p+n*a*m+r*o*h-n*c*h)+f*(-s*o*h-t*l*p+t*o*d+s*a*p-n*a*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],p=e[9],d=e[10],m=e[11],x=e[12],A=e[13],u=e[14],f=e[15],M=p*u*c-A*d*c+A*l*m-o*u*m-p*l*f+o*d*f,y=x*d*c-h*u*c-x*l*m+a*u*m+h*l*f-a*d*f,b=h*A*c-x*p*c+x*o*m-a*A*m-h*o*f+a*p*f,L=x*p*l-h*A*l-x*o*d+a*A*d+h*o*u-a*p*u,C=t*M+n*y+s*b+r*L;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/C;return e[0]=M*w,e[1]=(A*d*r-p*u*r-A*s*m+n*u*m+p*s*f-n*d*f)*w,e[2]=(o*u*r-A*l*r+A*s*c-n*u*c-o*s*f+n*l*f)*w,e[3]=(p*l*r-o*d*r-p*s*c+n*d*c+o*s*m-n*l*m)*w,e[4]=y*w,e[5]=(h*u*r-x*d*r+x*s*m-t*u*m-h*s*f+t*d*f)*w,e[6]=(x*l*r-a*u*r-x*s*c+t*u*c+a*s*f-t*l*f)*w,e[7]=(a*d*r-h*l*r+h*s*c-t*d*c-a*s*m+t*l*m)*w,e[8]=b*w,e[9]=(x*p*r-h*A*r-x*n*m+t*A*m+h*n*f-t*p*f)*w,e[10]=(a*A*r-x*o*r+x*n*c-t*A*c-a*n*f+t*o*f)*w,e[11]=(h*o*r-a*p*r-h*n*c+t*p*c+a*n*m-t*o*m)*w,e[12]=L*w,e[13]=(h*A*s-x*p*s+x*n*d-t*A*d-h*n*u+t*p*u)*w,e[14]=(x*o*s-a*A*s-x*n*l+t*A*l+a*n*u-t*o*u)*w,e[15]=(a*p*s-h*o*s+h*n*l-t*p*l-a*n*d+t*o*d)*w,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,p=o+o,d=r*c,m=r*h,x=r*p,A=a*h,u=a*p,f=o*p,M=l*c,y=l*h,b=l*p,L=n.x,C=n.y,w=n.z;return s[0]=(1-(A+f))*L,s[1]=(m+b)*L,s[2]=(x-y)*L,s[3]=0,s[4]=(m-b)*C,s[5]=(1-(d+f))*C,s[6]=(u+M)*C,s[7]=0,s[8]=(x+y)*w,s[9]=(u-M)*w,s[10]=(1-(d+A))*w,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=ni.set(s[0],s[1],s[2]).length(),a=ni.set(s[4],s[5],s[6]).length(),o=ni.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Gt.copy(this);let c=1/r,h=1/a,p=1/o;return Gt.elements[0]*=c,Gt.elements[1]*=c,Gt.elements[2]*=c,Gt.elements[4]*=h,Gt.elements[5]*=h,Gt.elements[6]*=h,Gt.elements[8]*=p,Gt.elements[9]*=p,Gt.elements[10]*=p,t.setFromRotationMatrix(Gt),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=an){let l=this.elements,c=2*r/(t-e),h=2*r/(n-s),p=(t+e)/(t-e),d=(n+s)/(n-s),m,x;if(o===an)m=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===_s)m=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=an){let l=this.elements,c=1/(t-e),h=1/(n-s),p=1/(a-r),d=(t+e)*c,m=(n+s)*h,x,A;if(o===an)x=(a+r)*p,A=-2*p;else if(o===_s)x=r*p,A=-1*p;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=A,l[14]=-x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ni=new N,Gt=new ht,dh=new N(0,0,0),ph=new N(1,1,1),pn=new N,Ki=new N,Vt=new N,va=new ht,ya=new En,cn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],p=s[2],d=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(Tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Tt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(Tt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-p,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Tt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Tt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Tt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return va.makeRotationFromQuaternion(e),this.setFromRotationMatrix(va,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ya.setFromEuler(this),this.setFromQuaternion(ya,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};cn.DEFAULT_ORDER="XYZ";var Fi=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},mh=0,Aa=new N,ii=new En,tn=new ht,ji=new N,Li=new N,gh=new N,xh=new En,_a=new N(1,0,0),Ma=new N(0,1,0),Sa=new N(0,0,1),vh={type:"added"},yh={type:"removed"},dr={type:"childadded",child:null},pr={type:"childremoved",child:null},zt=class i extends Sn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mh++}),this.uuid=ki(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new N,t=new cn,n=new En,s=new N(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ht},normalMatrix:{value:new He}}),this.matrix=new ht,this.matrixWorld=new ht,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fi,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ii.setFromAxisAngle(e,t),this.quaternion.multiply(ii),this}rotateOnWorldAxis(e,t){return ii.setFromAxisAngle(e,t),this.quaternion.premultiply(ii),this}rotateX(e){return this.rotateOnAxis(_a,e)}rotateY(e){return this.rotateOnAxis(Ma,e)}rotateZ(e){return this.rotateOnAxis(Sa,e)}translateOnAxis(e,t){return Aa.copy(e).applyQuaternion(this.quaternion),this.position.add(Aa.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(_a,e)}translateY(e){return this.translateOnAxis(Ma,e)}translateZ(e){return this.translateOnAxis(Sa,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(tn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ji.copy(e):ji.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Li.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?tn.lookAt(Li,ji,this.up):tn.lookAt(ji,Li,this.up),this.quaternion.setFromRotationMatrix(tn),s&&(tn.extractRotation(s.matrixWorld),ii.setFromRotationMatrix(tn),this.quaternion.premultiply(ii.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(vh),dr.child=e,this.dispatchEvent(dr),dr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(yh),pr.child=e,this.dispatchEvent(pr),pr.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),tn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),tn.multiply(e.parent.matrixWorld)),e.applyMatrix4(tn),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Li,e,gh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Li,xh,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++){let r=t[n];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++){let o=s[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let p=l[c];r(e.shapes,p)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),p=a(e.shapes),d=a(e.skeletons),m=a(e.animations),x=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),p.length>0&&(n.shapes=p),d.length>0&&(n.skeletons=d),m.length>0&&(n.animations=m),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};zt.DEFAULT_UP=new N(0,1,0);zt.DEFAULT_MATRIX_AUTO_UPDATE=!0;zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Wt=new N,nn=new N,mr=new N,sn=new N,si=new N,ri=new N,Ea=new N,gr=new N,xr=new N,vr=new N,di=class i{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Wt.subVectors(e,t),s.cross(Wt);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Wt.subVectors(s,t),nn.subVectors(n,t),mr.subVectors(e,t);let a=Wt.dot(Wt),o=Wt.dot(nn),l=Wt.dot(mr),c=nn.dot(nn),h=nn.dot(mr),p=a*c-o*o;if(p===0)return r.set(0,0,0),null;let d=1/p,m=(c*l-o*h)*d,x=(a*h-o*l)*d;return r.set(1-m-x,x,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,sn)===null?!1:sn.x>=0&&sn.y>=0&&sn.x+sn.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,sn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,sn.x),l.addScaledVector(a,sn.y),l.addScaledVector(o,sn.z),l)}static isFrontFacing(e,t,n,s){return Wt.subVectors(n,t),nn.subVectors(e,t),Wt.cross(nn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Wt.subVectors(this.c,this.b),nn.subVectors(this.a,this.b),Wt.cross(nn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;si.subVectors(s,n),ri.subVectors(r,n),gr.subVectors(e,n);let l=si.dot(gr),c=ri.dot(gr);if(l<=0&&c<=0)return t.copy(n);xr.subVectors(e,s);let h=si.dot(xr),p=ri.dot(xr);if(h>=0&&p<=h)return t.copy(s);let d=l*p-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(si,a);vr.subVectors(e,r);let m=si.dot(vr),x=ri.dot(vr);if(x>=0&&m<=x)return t.copy(r);let A=m*c-l*x;if(A<=0&&c>=0&&x<=0)return o=c/(c-x),t.copy(n).addScaledVector(ri,o);let u=h*x-m*p;if(u<=0&&p-h>=0&&m-x>=0)return Ea.subVectors(r,s),o=(p-h)/(p-h+(m-x)),t.copy(s).addScaledVector(Ea,o);let f=1/(u+A+d);return a=A*f,o=d*f,t.copy(n).addScaledVector(si,a).addScaledVector(ri,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ml={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mn={h:0,s:0,l:0},$i={h:0,s:0,l:0};function yr(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ne=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Bt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ze.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=Ze.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ze.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=Ze.workingColorSpace){if(e=oh(e,1),t=Tt(t,0,1),n=Tt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=yr(a,r,e+1/3),this.g=yr(a,r,e),this.b=yr(a,r,e-1/3)}return Ze.toWorkingColorSpace(this,s),this}setStyle(e,t=Bt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Bt){let n=ml[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=gi(e.r),this.g=gi(e.g),this.b=gi(e.b),this}copyLinearToSRGB(e){return this.r=rr(e.r),this.g=rr(e.g),this.b=rr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Bt){return Ze.fromWorkingColorSpace(At.copy(this),e),Math.round(Tt(At.r*255,0,255))*65536+Math.round(Tt(At.g*255,0,255))*256+Math.round(Tt(At.b*255,0,255))}getHexString(e=Bt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ze.workingColorSpace){Ze.fromWorkingColorSpace(At.copy(this),t);let n=At.r,s=At.g,r=At.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let p=a-o;switch(c=h<=.5?p/(a+o):p/(2-a-o),a){case n:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-n)/p+2;break;case r:l=(n-s)/p+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ze.workingColorSpace){return Ze.fromWorkingColorSpace(At.copy(this),t),e.r=At.r,e.g=At.g,e.b=At.b,e}getStyle(e=Bt){Ze.fromWorkingColorSpace(At.copy(this),e);let t=At.r,n=At.g,s=At.b;return e!==Bt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(mn),this.setHSL(mn.h+e,mn.s+t,mn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(mn),e.getHSL($i);let n=ir(mn.h,$i.h,t),s=ir(mn.s,$i.s,t),r=ir(mn.l,$i.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},At=new Ne;Ne.NAMES=ml;var Ah=0,Gn=class extends Sn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ah++}),this.uuid=ki(),this.name="",this.type="Material",this.blending=An,this.side=Kt,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Cr,this.blendDst=Rr,this.blendEquation=Bn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ne(0,0,0),this.blendAlpha=0,this.depthFunc=ms,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ha,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Kn,this.stencilZFail=Kn,this.stencilZPass=Kn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==An&&(n.blending=this.blending),this.side!==Kt&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Cr&&(n.blendSrc=this.blendSrc),this.blendDst!==Rr&&(n.blendDst=this.blendDst),this.blendEquation!==Bn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ms&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ha&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Kn&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Kn&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Kn&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ws=class extends Gn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.combine=sl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var ct=new N,es=new Be,Xe=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ua,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=on,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return lh("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)es.fromBufferAttribute(this,t),es.applyMatrix3(e),this.setXY(t,es.x,es.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ct.fromBufferAttribute(this,t),ct.applyMatrix3(e),this.setXYZ(t,ct.x,ct.y,ct.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ct.fromBufferAttribute(this,t),ct.applyMatrix4(e),this.setXYZ(t,ct.x,ct.y,ct.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ct.fromBufferAttribute(this,t),ct.applyNormalMatrix(e),this.setXYZ(t,ct.x,ct.y,ct.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ct.fromBufferAttribute(this,t),ct.transformDirection(e),this.setXYZ(t,ct.x,ct.y,ct.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ri(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=wt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ri(t,this.array)),t}setX(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ri(t,this.array)),t}setY(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ri(t,this.array)),t}setZ(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ri(t,this.array)),t}setW(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array),s=wt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array),s=wt(s,this.array),r=wt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ua&&(e.usage=this.usage),e}};var Ts=class extends Xe{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Cs=class extends Xe{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ot=class extends Xe{constructor(e,t,n){super(new Float32Array(e),t,n)}},_h=0,Ft=new ht,Ar=new zt,oi=new N,Ut=new qn,Di=new qn,pt=new N,$e=class i extends Sn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_h++}),this.uuid=ki(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(pl(e)?Cs:Ts)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new He().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ft.makeRotationFromQuaternion(e),this.applyMatrix4(Ft),this}rotateX(e){return Ft.makeRotationX(e),this.applyMatrix4(Ft),this}rotateY(e){return Ft.makeRotationY(e),this.applyMatrix4(Ft),this}rotateZ(e){return Ft.makeRotationZ(e),this.applyMatrix4(Ft),this}translate(e,t,n){return Ft.makeTranslation(e,t,n),this.applyMatrix4(Ft),this}scale(e,t,n){return Ft.makeScale(e,t,n),this.applyMatrix4(Ft),this}lookAt(e){return Ar.lookAt(e),Ar.updateMatrix(),this.applyMatrix4(Ar.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(oi).negate(),this.translate(oi.x,oi.y,oi.z),this}setFromPoints(e){let t=[];for(let n=0,s=e.length;n<s;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Ot(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Ut.setFromBufferAttribute(r),this.morphTargetsRelative?(pt.addVectors(this.boundingBox.min,Ut.min),this.boundingBox.expandByPoint(pt),pt.addVectors(this.boundingBox.max,Ut.max),this.boundingBox.expandByPoint(pt)):(this.boundingBox.expandByPoint(Ut.min),this.boundingBox.expandByPoint(Ut.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _i);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let n=this.boundingSphere.center;if(Ut.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Di.setFromBufferAttribute(o),this.morphTargetsRelative?(pt.addVectors(Ut.min,Di.min),Ut.expandByPoint(pt),pt.addVectors(Ut.max,Di.max),Ut.expandByPoint(pt)):(Ut.expandByPoint(Di.min),Ut.expandByPoint(Di.max))}Ut.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)pt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(pt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)pt.fromBufferAttribute(o,c),l&&(oi.fromBufferAttribute(e,c),pt.add(oi)),s=Math.max(s,n.distanceToSquared(pt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Xe(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let D=0;D<n.count;D++)o[D]=new N,l[D]=new N;let c=new N,h=new N,p=new N,d=new Be,m=new Be,x=new Be,A=new N,u=new N;function f(D,I,v){c.fromBufferAttribute(n,D),h.fromBufferAttribute(n,I),p.fromBufferAttribute(n,v),d.fromBufferAttribute(r,D),m.fromBufferAttribute(r,I),x.fromBufferAttribute(r,v),h.sub(c),p.sub(c),m.sub(d),x.sub(d);let _=1/(m.x*x.y-x.x*m.y);isFinite(_)&&(A.copy(h).multiplyScalar(x.y).addScaledVector(p,-m.y).multiplyScalar(_),u.copy(p).multiplyScalar(m.x).addScaledVector(h,-x.x).multiplyScalar(_),o[D].add(A),o[I].add(A),o[v].add(A),l[D].add(u),l[I].add(u),l[v].add(u))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let D=0,I=M.length;D<I;++D){let v=M[D],_=v.start,W=v.count;for(let R=_,S=_+W;R<S;R+=3)f(e.getX(R+0),e.getX(R+1),e.getX(R+2))}let y=new N,b=new N,L=new N,C=new N;function w(D){L.fromBufferAttribute(s,D),C.copy(L);let I=o[D];y.copy(I),y.sub(L.multiplyScalar(L.dot(I))).normalize(),b.crossVectors(C,I);let _=b.dot(l[D])<0?-1:1;a.setXYZW(D,y.x,y.y,y.z,_)}for(let D=0,I=M.length;D<I;++D){let v=M[D],_=v.start,W=v.count;for(let R=_,S=_+W;R<S;R+=3)w(e.getX(R+0)),w(e.getX(R+1)),w(e.getX(R+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Xe(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,m=n.count;d<m;d++)n.setXYZ(d,0,0,0);let s=new N,r=new N,a=new N,o=new N,l=new N,c=new N,h=new N,p=new N;if(e)for(let d=0,m=e.count;d<m;d+=3){let x=e.getX(d+0),A=e.getX(d+1),u=e.getX(d+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,A),a.fromBufferAttribute(t,u),h.subVectors(a,r),p.subVectors(s,r),h.cross(p),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,A),c.fromBufferAttribute(n,u),o.add(h),l.add(h),c.add(h),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(A,l.x,l.y,l.z),n.setXYZ(u,c.x,c.y,c.z)}else for(let d=0,m=t.count;d<m;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),p.subVectors(s,r),h.cross(p),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)pt.fromBufferAttribute(e,t),pt.normalize(),e.setXYZ(t,pt.x,pt.y,pt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,p=o.normalized,d=new c.constructor(l.length*h),m=0,x=0;for(let A=0,u=l.length;A<u;A++){o.isInterleavedBufferAttribute?m=l[A]*o.data.stride+o.offset:m=l[A]*h;for(let f=0;f<h;f++)d[x++]=c[m++]}return new Xe(d,h,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,p=c.length;h<p;h++){let d=c[h],m=e(d,n);l.push(m)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let p=0,d=c.length;p<d;p++){let m=c[p];h.push(m.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],p=r[c];for(let d=0,m=p.length;d<m;d++)h.push(p[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let p=a[c];this.addGroup(p.start,p.count,p.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ba=new ht,Dn=new Ni,ts=new _i,wa=new N,ai=new N,li=new N,ci=new N,_r=new N,ns=new N,is=new Be,ss=new Be,rs=new Be,Ta=new N,Ca=new N,Ra=new N,os=new N,as=new N,je=class extends zt{constructor(e=new $e,t=new ws){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){ns.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],p=r[l];h!==0&&(_r.fromBufferAttribute(p,e),a?ns.addScaledVector(_r,h):ns.addScaledVector(_r.sub(t),h))}t.add(ns)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ts.copy(n.boundingSphere),ts.applyMatrix4(r),Dn.copy(e.ray).recast(e.near),!(ts.containsPoint(Dn.origin)===!1&&(Dn.intersectSphere(ts,wa)===null||Dn.origin.distanceToSquared(wa)>(e.far-e.near)**2))&&(ba.copy(r).invert(),Dn.copy(e.ray).applyMatrix4(ba),!(n.boundingBox!==null&&Dn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Dn)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,p=r.attributes.normal,d=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,A=d.length;x<A;x++){let u=d[x],f=a[u.materialIndex],M=Math.max(u.start,m.start),y=Math.min(o.count,Math.min(u.start+u.count,m.start+m.count));for(let b=M,L=y;b<L;b+=3){let C=o.getX(b),w=o.getX(b+1),D=o.getX(b+2);s=ls(this,f,e,n,c,h,p,C,w,D),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=u.materialIndex,t.push(s))}}else{let x=Math.max(0,m.start),A=Math.min(o.count,m.start+m.count);for(let u=x,f=A;u<f;u+=3){let M=o.getX(u),y=o.getX(u+1),b=o.getX(u+2);s=ls(this,a,e,n,c,h,p,M,y,b),s&&(s.faceIndex=Math.floor(u/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,A=d.length;x<A;x++){let u=d[x],f=a[u.materialIndex],M=Math.max(u.start,m.start),y=Math.min(l.count,Math.min(u.start+u.count,m.start+m.count));for(let b=M,L=y;b<L;b+=3){let C=b,w=b+1,D=b+2;s=ls(this,f,e,n,c,h,p,C,w,D),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=u.materialIndex,t.push(s))}}else{let x=Math.max(0,m.start),A=Math.min(l.count,m.start+m.count);for(let u=x,f=A;u<f;u+=3){let M=u,y=u+1,b=u+2;s=ls(this,a,e,n,c,h,p,M,y,b),s&&(s.faceIndex=Math.floor(u/3),t.push(s))}}}};function Mh(i,e,t,n,s,r,a,o){let l;if(e.side===Rt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Kt,o),l===null)return null;as.copy(o),as.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(as);return c<t.near||c>t.far?null:{distance:c,point:as.clone(),object:i}}function ls(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,ai),i.getVertexPosition(l,li),i.getVertexPosition(c,ci);let h=Mh(i,e,t,n,ai,li,ci,os);if(h){s&&(is.fromBufferAttribute(s,o),ss.fromBufferAttribute(s,l),rs.fromBufferAttribute(s,c),h.uv=di.getInterpolation(os,ai,li,ci,is,ss,rs,new Be)),r&&(is.fromBufferAttribute(r,o),ss.fromBufferAttribute(r,l),rs.fromBufferAttribute(r,c),h.uv1=di.getInterpolation(os,ai,li,ci,is,ss,rs,new Be)),a&&(Ta.fromBufferAttribute(a,o),Ca.fromBufferAttribute(a,l),Ra.fromBufferAttribute(a,c),h.normal=di.getInterpolation(os,ai,li,ci,Ta,Ca,Ra,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a:o,b:l,c,normal:new N,materialIndex:0};di.getNormal(ai,li,ci,p.normal),h.face=p}return h}var Wn=class i extends $e{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],p=[],d=0,m=0;x("z","y","x",-1,-1,n,t,e,a,r,0),x("z","y","x",1,-1,n,t,-e,a,r,1),x("x","z","y",1,1,e,n,t,s,a,2),x("x","z","y",1,-1,e,n,-t,s,a,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ot(c,3)),this.setAttribute("normal",new Ot(h,3)),this.setAttribute("uv",new Ot(p,2));function x(A,u,f,M,y,b,L,C,w,D,I){let v=b/w,_=L/D,W=b/2,R=L/2,S=C/2,B=w+1,P=D+1,V=0,H=0,z=new N;for(let j=0;j<P;j++){let ne=j*_-R;for(let re=0;re<B;re++){let de=re*v-W;z[A]=de*M,z[u]=ne*y,z[f]=S,c.push(z.x,z.y,z.z),z[A]=0,z[u]=0,z[f]=C>0?1:-1,h.push(z.x,z.y,z.z),p.push(re/w),p.push(1-j/D),V+=1}}for(let j=0;j<D;j++)for(let ne=0;ne<w;ne++){let re=d+ne+B*j,de=d+ne+B*(j+1),G=d+(ne+1)+B*(j+1),$=d+(ne+1)+B*j;l.push(re,de,$),l.push(de,G,$),H+=6}o.addGroup(m,H,I),m+=H,d+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Mi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Mt(i){let e={};for(let t=0;t<i.length;t++){let n=Mi(i[t]);for(let s in n)e[s]=n[s]}return e}function Sh(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function gl(i){return i.getRenderTarget()===null?i.outputColorSpace:Ze.workingColorSpace}var Eh={clone:Mi,merge:Mt},bh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,rt=class extends Gn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bh,this.fragmentShader=wh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Mi(e.uniforms),this.uniformsGroups=Sh(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Rs=class extends zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ht,this.projectionMatrix=new ht,this.projectionMatrixInverse=new ht,this.coordinateSystem=an}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},gn=new N,Pa=new Be,Ia=new Be,Et=class extends Rs{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ur*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(nr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ur*2*Math.atan(Math.tan(nr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){gn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(gn.x,gn.y).multiplyScalar(-e/gn.z),gn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(gn.x,gn.y).multiplyScalar(-e/gn.z)}getViewSize(e,t){return this.getViewBounds(e,Pa,Ia),t.subVectors(Ia,Pa)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(nr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},hi=-90,ui=1,Or=class extends zt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Et(hi,ui,e,t);s.layers=this.layers,this.add(s);let r=new Et(hi,ui,e,t);r.layers=this.layers,this.add(r);let a=new Et(hi,ui,e,t);a.layers=this.layers,this.add(a);let o=new Et(hi,ui,e,t);o.layers=this.layers,this.add(o);let l=new Et(hi,ui,e,t);l.layers=this.layers,this.add(l);let c=new Et(hi,ui,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===an)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===_s)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,p=e.getRenderTarget(),d=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let A=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=A,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(p,d,m),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Ps=class extends Pt{constructor(e,t,n,s,r,a,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:vi,super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},zr=class extends ln{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ps(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:mt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Wn(5,5,5),r=new rt({name:"CubemapFromEquirect",uniforms:Mi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Rt,blending:yn});r.uniforms.tEquirect.value=t;let a=new je(s,r),o=t.minFilter;return t.minFilter===zn&&(t.minFilter=mt),new Or(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Mr=new N,Th=new N,Ch=new He,Yt=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Mr.subVectors(n,t).cross(Th.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Mr),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ch.getNormalMatrix(e),s=this.coplanarPoint(Mr).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Vn=new _i,cs=new N,Is=class{constructor(e=new Yt,t=new Yt,n=new Yt,s=new Yt,r=new Yt,a=new Yt){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=an){let n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],p=s[6],d=s[7],m=s[8],x=s[9],A=s[10],u=s[11],f=s[12],M=s[13],y=s[14],b=s[15];if(n[0].setComponents(l-r,d-c,u-m,b-f).normalize(),n[1].setComponents(l+r,d+c,u+m,b+f).normalize(),n[2].setComponents(l+a,d+h,u+x,b+M).normalize(),n[3].setComponents(l-a,d-h,u-x,b-M).normalize(),n[4].setComponents(l-o,d-p,u-A,b-y).normalize(),t===an)n[5].setComponents(l+o,d+p,u+A,b+y).normalize();else if(t===_s)n[5].setComponents(o,p,A,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Vn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Vn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Vn)}intersectsSprite(e){return Vn.center.set(0,0,0),Vn.radius=.7071067811865476,Vn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Vn)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(cs.x=s.normal.x>0?e.max.x:e.min.x,cs.y=s.normal.y>0?e.max.y:e.min.y,cs.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(cs)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function xl(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Rh(i,e){let t=e.isWebGL2,n=new WeakMap;function s(c,h){let p=c.array,d=c.usage,m=p.byteLength,x=i.createBuffer();i.bindBuffer(h,x),i.bufferData(h,p,d),c.onUploadCallback();let A;if(p instanceof Float32Array)A=i.FLOAT;else if(p instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(t)A=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else A=i.UNSIGNED_SHORT;else if(p instanceof Int16Array)A=i.SHORT;else if(p instanceof Uint32Array)A=i.UNSIGNED_INT;else if(p instanceof Int32Array)A=i.INT;else if(p instanceof Int8Array)A=i.BYTE;else if(p instanceof Uint8Array)A=i.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)A=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:x,type:A,bytesPerElement:p.BYTES_PER_ELEMENT,version:c.version,size:m}}function r(c,h,p){let d=h.array,m=h._updateRange,x=h.updateRanges;if(i.bindBuffer(p,c),m.count===-1&&x.length===0&&i.bufferSubData(p,0,d),x.length!==0){for(let A=0,u=x.length;A<u;A++){let f=x[A];t?i.bufferSubData(p,f.start*d.BYTES_PER_ELEMENT,d,f.start,f.count):i.bufferSubData(p,f.start*d.BYTES_PER_ELEMENT,d.subarray(f.start,f.start+f.count))}h.clearUpdateRanges()}m.count!==-1&&(t?i.bufferSubData(p,m.offset*d.BYTES_PER_ELEMENT,d,m.offset,m.count):i.bufferSubData(p,m.offset*d.BYTES_PER_ELEMENT,d.subarray(m.offset,m.offset+m.count)),m.count=-1),h.onUploadCallback()}function a(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=n.get(c);h&&(i.deleteBuffer(h.buffer),n.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let d=n.get(c);(!d||d.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let p=n.get(c);if(p===void 0)n.set(c,s(c,h));else if(p.version<c.version){if(p.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(p.buffer,c,h),p.version=c.version}}return{get:a,remove:o,update:l}}var Yn=class i extends $e{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,p=e/o,d=t/l,m=[],x=[],A=[],u=[];for(let f=0;f<h;f++){let M=f*d-a;for(let y=0;y<c;y++){let b=y*p-r;x.push(b,-M,0),A.push(0,0,1),u.push(y/o),u.push(1-f/l)}}for(let f=0;f<l;f++)for(let M=0;M<o;M++){let y=M+c*f,b=M+c*(f+1),L=M+1+c*(f+1),C=M+1+c*f;m.push(y,b,C),m.push(b,L,C)}this.setIndex(m),this.setAttribute("position",new Ot(x,3)),this.setAttribute("normal",new Ot(A,3)),this.setAttribute("uv",new Ot(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Ph=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ih=`#ifdef USE_ALPHAHASH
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
#endif`,Lh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Dh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Uh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Nh=`#ifdef USE_AOMAP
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
#endif`,Fh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Bh=`#ifdef USE_BATCHING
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
#endif`,Oh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,zh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,kh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Hh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,qh=`#ifdef USE_IRIDESCENCE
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
#endif`,Gh=`#ifdef USE_BUMPMAP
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
#endif`,Wh=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Yh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Xh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Qh=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Jh=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Zh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Kh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,jh=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,$h=`#define PI 3.141592653589793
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
} // validated`,eu=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,tu=`vec3 transformedNormal = objectNormal;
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
#endif`,nu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,iu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,su=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ru=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ou="gl_FragColor = linearToOutputTexel( gl_FragColor );",au=`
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
}`,lu=`#ifdef USE_ENVMAP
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
#endif`,cu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,hu=`#ifdef USE_ENVMAP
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
#endif`,uu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,fu=`#ifdef USE_ENVMAP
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
#endif`,du=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,pu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,mu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,gu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xu=`#ifdef USE_GRADIENTMAP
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
}`,vu=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,yu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Au=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_u=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Mu=`uniform bool receiveShadow;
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
#endif`,Su=`#ifdef USE_ENVMAP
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
#endif`,Eu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,bu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wu=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Tu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Cu=`PhysicalMaterial material;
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
#endif`,Ru=`struct PhysicalMaterial {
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
}`,Pu=`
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
#endif`,Iu=`#if defined( RE_IndirectDiffuse )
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
#endif`,Lu=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Du=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Vu=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Uu=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Nu=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Fu=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Bu=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ou=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,zu=`#if defined( USE_POINTS_UV )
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
#endif`,ku=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hu=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,qu=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[MORPHTARGETS_COUNT];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Gu=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Wu=`#ifdef USE_MORPHNORMALS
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
#endif`,Yu=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
	#endif
	#ifdef MORPHTARGETS_TEXTURE
		#ifndef USE_INSTANCING_MORPH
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
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,Xu=`#ifdef USE_MORPHTARGETS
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
#endif`,Qu=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ju=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Zu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ku=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ju=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,$u=`#ifdef USE_NORMALMAP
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
#endif`,ef=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,tf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,nf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,rf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,of=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,af=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,lf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,cf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,uf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ff=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,df=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,gf=`float getShadowMask() {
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
}`,xf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,vf=`#ifdef USE_SKINNING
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
#endif`,yf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Af=`#ifdef USE_SKINNING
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
#endif`,_f=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Mf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Sf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ef=`#ifndef saturate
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
	float startCompression = 0.8 - 0.04;
	float desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min(color.r, min(color.g, color.b));
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max(color.r, max(color.g, color.b));
	if (peak < startCompression) return color;
	float d = 1. - startCompression;
	float newPeak = 1. - d * d / (peak + d - startCompression);
	color *= newPeak / peak;
	float g = 1. - 1. / (desaturation * (peak - newPeak) + 1.);
	return mix(color, vec3(1, 1, 1), g);
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,bf=`#ifdef USE_TRANSMISSION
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
#endif`,wf=`#ifdef USE_TRANSMISSION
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
#endif`,Tf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,If=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Lf=`uniform sampler2D t2D;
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
}`,Df=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vf=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Uf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ff=`#include <common>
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
}`,Bf=`#if DEPTH_PACKING == 3200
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
	#endif
}`,Of=`#define DISTANCE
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
}`,zf=`#define DISTANCE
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
}`,kf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Hf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qf=`uniform float scale;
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
}`,Gf=`uniform vec3 diffuse;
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
}`,Wf=`#include <common>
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
}`,Yf=`uniform vec3 diffuse;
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
}`,Xf=`#define LAMBERT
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
}`,Qf=`#define LAMBERT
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
}`,Jf=`#define MATCAP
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
}`,Zf=`#define MATCAP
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
}`,Kf=`#define NORMAL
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
}`,jf=`#define NORMAL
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
}`,$f=`#define PHONG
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
}`,ed=`#define PHONG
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
}`,td=`#define STANDARD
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
}`,nd=`#define STANDARD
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
}`,id=`#define TOON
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
}`,sd=`#define TOON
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
}`,rd=`uniform float size;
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
}`,od=`uniform vec3 diffuse;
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
}`,ad=`#include <common>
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
}`,ld=`uniform vec3 color;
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
}`,cd=`uniform float rotation;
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
}`,hd=`uniform vec3 diffuse;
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
}`,ke={alphahash_fragment:Ph,alphahash_pars_fragment:Ih,alphamap_fragment:Lh,alphamap_pars_fragment:Dh,alphatest_fragment:Vh,alphatest_pars_fragment:Uh,aomap_fragment:Nh,aomap_pars_fragment:Fh,batching_pars_vertex:Bh,batching_vertex:Oh,begin_vertex:zh,beginnormal_vertex:kh,bsdfs:Hh,iridescence_fragment:qh,bumpmap_pars_fragment:Gh,clipping_planes_fragment:Wh,clipping_planes_pars_fragment:Yh,clipping_planes_pars_vertex:Xh,clipping_planes_vertex:Qh,color_fragment:Jh,color_pars_fragment:Zh,color_pars_vertex:Kh,color_vertex:jh,common:$h,cube_uv_reflection_fragment:eu,defaultnormal_vertex:tu,displacementmap_pars_vertex:nu,displacementmap_vertex:iu,emissivemap_fragment:su,emissivemap_pars_fragment:ru,colorspace_fragment:ou,colorspace_pars_fragment:au,envmap_fragment:lu,envmap_common_pars_fragment:cu,envmap_pars_fragment:hu,envmap_pars_vertex:uu,envmap_physical_pars_fragment:Su,envmap_vertex:fu,fog_vertex:du,fog_pars_vertex:pu,fog_fragment:mu,fog_pars_fragment:gu,gradientmap_pars_fragment:xu,lightmap_fragment:vu,lightmap_pars_fragment:yu,lights_lambert_fragment:Au,lights_lambert_pars_fragment:_u,lights_pars_begin:Mu,lights_toon_fragment:Eu,lights_toon_pars_fragment:bu,lights_phong_fragment:wu,lights_phong_pars_fragment:Tu,lights_physical_fragment:Cu,lights_physical_pars_fragment:Ru,lights_fragment_begin:Pu,lights_fragment_maps:Iu,lights_fragment_end:Lu,logdepthbuf_fragment:Du,logdepthbuf_pars_fragment:Vu,logdepthbuf_pars_vertex:Uu,logdepthbuf_vertex:Nu,map_fragment:Fu,map_pars_fragment:Bu,map_particle_fragment:Ou,map_particle_pars_fragment:zu,metalnessmap_fragment:ku,metalnessmap_pars_fragment:Hu,morphinstance_vertex:qu,morphcolor_vertex:Gu,morphnormal_vertex:Wu,morphtarget_pars_vertex:Yu,morphtarget_vertex:Xu,normal_fragment_begin:Qu,normal_fragment_maps:Ju,normal_pars_fragment:Zu,normal_pars_vertex:Ku,normal_vertex:ju,normalmap_pars_fragment:$u,clearcoat_normal_fragment_begin:ef,clearcoat_normal_fragment_maps:tf,clearcoat_pars_fragment:nf,iridescence_pars_fragment:sf,opaque_fragment:rf,packing:of,premultiplied_alpha_fragment:af,project_vertex:lf,dithering_fragment:cf,dithering_pars_fragment:hf,roughnessmap_fragment:uf,roughnessmap_pars_fragment:ff,shadowmap_pars_fragment:df,shadowmap_pars_vertex:pf,shadowmap_vertex:mf,shadowmask_pars_fragment:gf,skinbase_vertex:xf,skinning_pars_vertex:vf,skinning_vertex:yf,skinnormal_vertex:Af,specularmap_fragment:_f,specularmap_pars_fragment:Mf,tonemapping_fragment:Sf,tonemapping_pars_fragment:Ef,transmission_fragment:bf,transmission_pars_fragment:wf,uv_pars_fragment:Tf,uv_pars_vertex:Cf,uv_vertex:Rf,worldpos_vertex:Pf,background_vert:If,background_frag:Lf,backgroundCube_vert:Df,backgroundCube_frag:Vf,cube_vert:Uf,cube_frag:Nf,depth_vert:Ff,depth_frag:Bf,distanceRGBA_vert:Of,distanceRGBA_frag:zf,equirect_vert:kf,equirect_frag:Hf,linedashed_vert:qf,linedashed_frag:Gf,meshbasic_vert:Wf,meshbasic_frag:Yf,meshlambert_vert:Xf,meshlambert_frag:Qf,meshmatcap_vert:Jf,meshmatcap_frag:Zf,meshnormal_vert:Kf,meshnormal_frag:jf,meshphong_vert:$f,meshphong_frag:ed,meshphysical_vert:td,meshphysical_frag:nd,meshtoon_vert:id,meshtoon_frag:sd,points_vert:rd,points_frag:od,shadow_vert:ad,shadow_frag:ld,sprite_vert:cd,sprite_frag:hd},fe={common:{diffuse:{value:new Ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new He}},envmap:{envMap:{value:null},envMapRotation:{value:new He},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new He}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new He}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new He},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new He},normalScale:{value:new Be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new He},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new He}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new He}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new He}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0},uvTransform:{value:new He}},sprite:{diffuse:{value:new Ne(16777215)},opacity:{value:1},center:{value:new Be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}}},Jt={basic:{uniforms:Mt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.fog]),vertexShader:ke.meshbasic_vert,fragmentShader:ke.meshbasic_frag},lambert:{uniforms:Mt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new Ne(0)}}]),vertexShader:ke.meshlambert_vert,fragmentShader:ke.meshlambert_frag},phong:{uniforms:Mt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new Ne(0)},specular:{value:new Ne(1118481)},shininess:{value:30}}]),vertexShader:ke.meshphong_vert,fragmentShader:ke.meshphong_frag},standard:{uniforms:Mt([fe.common,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.roughnessmap,fe.metalnessmap,fe.fog,fe.lights,{emissive:{value:new Ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag},toon:{uniforms:Mt([fe.common,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.gradientmap,fe.fog,fe.lights,{emissive:{value:new Ne(0)}}]),vertexShader:ke.meshtoon_vert,fragmentShader:ke.meshtoon_frag},matcap:{uniforms:Mt([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,{matcap:{value:null}}]),vertexShader:ke.meshmatcap_vert,fragmentShader:ke.meshmatcap_frag},points:{uniforms:Mt([fe.points,fe.fog]),vertexShader:ke.points_vert,fragmentShader:ke.points_frag},dashed:{uniforms:Mt([fe.common,fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ke.linedashed_vert,fragmentShader:ke.linedashed_frag},depth:{uniforms:Mt([fe.common,fe.displacementmap]),vertexShader:ke.depth_vert,fragmentShader:ke.depth_frag},normal:{uniforms:Mt([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,{opacity:{value:1}}]),vertexShader:ke.meshnormal_vert,fragmentShader:ke.meshnormal_frag},sprite:{uniforms:Mt([fe.sprite,fe.fog]),vertexShader:ke.sprite_vert,fragmentShader:ke.sprite_frag},background:{uniforms:{uvTransform:{value:new He},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ke.background_vert,fragmentShader:ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new He}},vertexShader:ke.backgroundCube_vert,fragmentShader:ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ke.cube_vert,fragmentShader:ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ke.equirect_vert,fragmentShader:ke.equirect_frag},distanceRGBA:{uniforms:Mt([fe.common,fe.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ke.distanceRGBA_vert,fragmentShader:ke.distanceRGBA_frag},shadow:{uniforms:Mt([fe.lights,fe.fog,{color:{value:new Ne(0)},opacity:{value:1}}]),vertexShader:ke.shadow_vert,fragmentShader:ke.shadow_frag}};Jt.physical={uniforms:Mt([Jt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new He},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new He},clearcoatNormalScale:{value:new Be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new He},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new He},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new He},sheen:{value:0},sheenColor:{value:new Ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new He},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new He},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new He},transmissionSamplerSize:{value:new Be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new He},attenuationDistance:{value:0},attenuationColor:{value:new Ne(0)},specularColor:{value:new Ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new He},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new He},anisotropyVector:{value:new Be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new He}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag};var hs={r:0,b:0,g:0},Un=new cn,ud=new ht;function fd(i,e,t,n,s,r,a){let o=new Ne(0),l=r===!0?0:1,c,h,p=null,d=0,m=null;function x(u,f){let M=!1,y=f.isScene===!0?f.background:null;y&&y.isTexture&&(y=(f.backgroundBlurriness>0?t:e).get(y)),y===null?A(o,l):y&&y.isColor&&(A(y,1),M=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,a):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||M)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),y&&(y.isCubeTexture||y.mapping===Fs)?(h===void 0&&(h=new je(new Wn(1,1,1),new rt({name:"BackgroundCubeMaterial",uniforms:Mi(Jt.backgroundCube.uniforms),vertexShader:Jt.backgroundCube.vertexShader,fragmentShader:Jt.backgroundCube.fragmentShader,side:Rt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(L,C,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Un.copy(f.backgroundRotation),Un.x*=-1,Un.y*=-1,Un.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Un.y*=-1,Un.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=f.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(ud.makeRotationFromEuler(Un)),h.material.toneMapped=Ze.getTransfer(y.colorSpace)!==tt,(p!==y||d!==y.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,p=y,d=y.version,m=i.toneMapping),h.layers.enableAll(),u.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new je(new Yn(2,2),new rt({name:"BackgroundMaterial",uniforms:Mi(Jt.background.uniforms),vertexShader:Jt.background.vertexShader,fragmentShader:Jt.background.fragmentShader,side:Kt,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,c.material.toneMapped=Ze.getTransfer(y.colorSpace)!==tt,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(p!==y||d!==y.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,p=y,d=y.version,m=i.toneMapping),c.layers.enableAll(),u.unshift(c,c.geometry,c.material,0,0,null))}function A(u,f){u.getRGB(hs,gl(i)),n.buffers.color.setClear(hs.r,hs.g,hs.b,f,a)}return{getClearColor:function(){return o},setClearColor:function(u,f=1){o.set(u),l=f,A(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(u){l=u,A(o,l)},render:x}}function dd(i,e,t,n){let s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:e.get("OES_vertex_array_object"),a=n.isWebGL2||r!==null,o={},l=u(null),c=l,h=!1;function p(S,B,P,V,H){let z=!1;if(a){let j=A(V,P,B);c!==j&&(c=j,m(c.object)),z=f(S,V,P,H),z&&M(S,V,P,H)}else{let j=B.wireframe===!0;(c.geometry!==V.id||c.program!==P.id||c.wireframe!==j)&&(c.geometry=V.id,c.program=P.id,c.wireframe=j,z=!0)}H!==null&&t.update(H,i.ELEMENT_ARRAY_BUFFER),(z||h)&&(h=!1,D(S,B,P,V),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function d(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function m(S){return n.isWebGL2?i.bindVertexArray(S):r.bindVertexArrayOES(S)}function x(S){return n.isWebGL2?i.deleteVertexArray(S):r.deleteVertexArrayOES(S)}function A(S,B,P){let V=P.wireframe===!0,H=o[S.id];H===void 0&&(H={},o[S.id]=H);let z=H[B.id];z===void 0&&(z={},H[B.id]=z);let j=z[V];return j===void 0&&(j=u(d()),z[V]=j),j}function u(S){let B=[],P=[],V=[];for(let H=0;H<s;H++)B[H]=0,P[H]=0,V[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:P,attributeDivisors:V,object:S,attributes:{},index:null}}function f(S,B,P,V){let H=c.attributes,z=B.attributes,j=0,ne=P.getAttributes();for(let re in ne)if(ne[re].location>=0){let G=H[re],$=z[re];if($===void 0&&(re==="instanceMatrix"&&S.instanceMatrix&&($=S.instanceMatrix),re==="instanceColor"&&S.instanceColor&&($=S.instanceColor)),G===void 0||G.attribute!==$||$&&G.data!==$.data)return!0;j++}return c.attributesNum!==j||c.index!==V}function M(S,B,P,V){let H={},z=B.attributes,j=0,ne=P.getAttributes();for(let re in ne)if(ne[re].location>=0){let G=z[re];G===void 0&&(re==="instanceMatrix"&&S.instanceMatrix&&(G=S.instanceMatrix),re==="instanceColor"&&S.instanceColor&&(G=S.instanceColor));let $={};$.attribute=G,G&&G.data&&($.data=G.data),H[re]=$,j++}c.attributes=H,c.attributesNum=j,c.index=V}function y(){let S=c.newAttributes;for(let B=0,P=S.length;B<P;B++)S[B]=0}function b(S){L(S,0)}function L(S,B){let P=c.newAttributes,V=c.enabledAttributes,H=c.attributeDivisors;P[S]=1,V[S]===0&&(i.enableVertexAttribArray(S),V[S]=1),H[S]!==B&&((n.isWebGL2?i:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](S,B),H[S]=B)}function C(){let S=c.newAttributes,B=c.enabledAttributes;for(let P=0,V=B.length;P<V;P++)B[P]!==S[P]&&(i.disableVertexAttribArray(P),B[P]=0)}function w(S,B,P,V,H,z,j){j===!0?i.vertexAttribIPointer(S,B,P,H,z):i.vertexAttribPointer(S,B,P,V,H,z)}function D(S,B,P,V){if(n.isWebGL2===!1&&(S.isInstancedMesh||V.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;y();let H=V.attributes,z=P.getAttributes(),j=B.defaultAttributeValues;for(let ne in z){let re=z[ne];if(re.location>=0){let de=H[ne];if(de===void 0&&(ne==="instanceMatrix"&&S.instanceMatrix&&(de=S.instanceMatrix),ne==="instanceColor"&&S.instanceColor&&(de=S.instanceColor)),de!==void 0){let G=de.normalized,$=de.itemSize,te=t.get(de);if(te===void 0)continue;let ie=te.buffer,X=te.type,se=te.bytesPerElement,me=n.isWebGL2===!0&&(X===i.INT||X===i.UNSIGNED_INT||de.gpuType===ol);if(de.isInterleavedBufferAttribute){let ue=de.data,F=ue.stride,Ge=de.offset;if(ue.isInstancedInterleavedBuffer){for(let xe=0;xe<re.locationSize;xe++)L(re.location+xe,ue.meshPerAttribute);S.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let xe=0;xe<re.locationSize;xe++)b(re.location+xe);i.bindBuffer(i.ARRAY_BUFFER,ie);for(let xe=0;xe<re.locationSize;xe++)w(re.location+xe,$/re.locationSize,X,G,F*se,(Ge+$/re.locationSize*xe)*se,me)}else{if(de.isInstancedBufferAttribute){for(let ue=0;ue<re.locationSize;ue++)L(re.location+ue,de.meshPerAttribute);S.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let ue=0;ue<re.locationSize;ue++)b(re.location+ue);i.bindBuffer(i.ARRAY_BUFFER,ie);for(let ue=0;ue<re.locationSize;ue++)w(re.location+ue,$/re.locationSize,X,G,$*se,$/re.locationSize*ue*se,me)}}else if(j!==void 0){let G=j[ne];if(G!==void 0)switch(G.length){case 2:i.vertexAttrib2fv(re.location,G);break;case 3:i.vertexAttrib3fv(re.location,G);break;case 4:i.vertexAttrib4fv(re.location,G);break;default:i.vertexAttrib1fv(re.location,G)}}}}C()}function I(){W();for(let S in o){let B=o[S];for(let P in B){let V=B[P];for(let H in V)x(V[H].object),delete V[H];delete B[P]}delete o[S]}}function v(S){if(o[S.id]===void 0)return;let B=o[S.id];for(let P in B){let V=B[P];for(let H in V)x(V[H].object),delete V[H];delete B[P]}delete o[S.id]}function _(S){for(let B in o){let P=o[B];if(P[S.id]===void 0)continue;let V=P[S.id];for(let H in V)x(V[H].object),delete V[H];delete P[S.id]}}function W(){R(),h=!0,c!==l&&(c=l,m(c.object))}function R(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:p,reset:W,resetDefaultState:R,dispose:I,releaseStatesOfGeometry:v,releaseStatesOfProgram:_,initAttributes:y,enableAttribute:b,disableUnusedAttributes:C}}function pd(i,e,t,n){let s=n.isWebGL2,r;function a(h){r=h}function o(h,p){i.drawArrays(r,h,p),t.update(p,r,1)}function l(h,p,d){if(d===0)return;let m,x;if(s)m=i,x="drawArraysInstanced";else if(m=e.get("ANGLE_instanced_arrays"),x="drawArraysInstancedANGLE",m===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[x](r,h,p,d),t.update(p,r,d)}function c(h,p,d){if(d===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let x=0;x<d;x++)this.render(h[x],p[x]);else{m.multiDrawArraysWEBGL(r,h,0,p,0,d);let x=0;for(let A=0;A<d;A++)x+=p[A];t.update(x,r,1)}}this.setMode=a,this.render=o,this.renderInstances=l,this.renderMultiDraw=c}function md(i,e,t){let n;function s(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let w=e.get("EXT_texture_filter_anisotropic");n=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext",o=t.precision!==void 0?t.precision:"highp",l=r(o);l!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",l,"instead."),o=l);let c=a||e.has("WEBGL_draw_buffers"),h=t.logarithmicDepthBuffer===!0,p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),A=i.getParameter(i.MAX_VERTEX_ATTRIBS),u=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),f=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),y=d>0,b=a||e.has("OES_texture_float"),L=y&&b,C=a?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:h,maxTextures:p,maxVertexTextures:d,maxTextureSize:m,maxCubemapSize:x,maxAttributes:A,maxVertexUniforms:u,maxVaryings:f,maxFragmentUniforms:M,vertexTextures:y,floatFragmentTextures:b,floatVertexTextures:L,maxSamples:C}}function gd(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Yt,o=new He,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,d){let m=p.length!==0||d||n!==0||s;return s=d,n=p.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,d){t=h(p,d,0)},this.setState=function(p,d,m){let x=p.clippingPlanes,A=p.clipIntersection,u=p.clipShadows,f=i.get(p);if(!s||x===null||x.length===0||r&&!u)r?h(null):c();else{let M=r?0:n,y=M*4,b=f.clippingState||null;l.value=b,b=h(x,d,y,m);for(let L=0;L!==y;++L)b[L]=t[L];f.clippingState=b,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(p,d,m,x){let A=p!==null?p.length:0,u=null;if(A!==0){if(u=l.value,x!==!0||u===null){let f=m+A*4,M=d.matrixWorldInverse;o.getNormalMatrix(M),(u===null||u.length<f)&&(u=new Float32Array(f));for(let y=0,b=m;y!==A;++y,b+=4)a.copy(p[y]).applyMatrix4(M,o),a.normal.toArray(u,b),u[b+3]=a.constant}l.value=u,l.needsUpdate=!0}return e.numPlanes=A,e.numIntersection=0,u}}function xd(i){let e=new WeakMap;function t(a,o){return o===Pr?a.mapping=vi:o===Ir&&(a.mapping=yi),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Pr||o===Ir)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new zr(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var kr=class extends Rs{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},pi=4,La=[.125,.215,.35,.446,.526,.582],On=20,Sr=new kr,Da=new Ne,Er=null,br=0,wr=0,Fn=(1+Math.sqrt(5))/2,fi=1/Fn,Va=[new N(1,1,1),new N(-1,1,1),new N(1,1,-1),new N(-1,1,-1),new N(0,Fn,fi),new N(0,Fn,-fi),new N(fi,0,Fn),new N(-fi,0,Fn),new N(Fn,fi,0),new N(-Fn,fi,0)],Ls=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Er=this._renderer.getRenderTarget(),br=this._renderer.getActiveCubeFace(),wr=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Fa(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Na(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Er,br,wr),e.scissorTest=!1,us(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===vi||e.mapping===yi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Er=this._renderer.getRenderTarget(),br=this._renderer.getActiveCubeFace(),wr=this._renderer.getActiveMipmapLevel();let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:mt,minFilter:mt,generateMipmaps:!1,type:Ui,format:Xt,colorSpace:bn,depthBuffer:!1},s=Ua(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ua(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=vd(r)),this._blurMaterial=yd(r,e,t)}return s}_compileMaterial(e){let t=new je(this._lodPlanes[0],e);this._renderer.compile(t,Sr)}_sceneToCubeUV(e,t,n,s){let o=new Et(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,p=h.autoClear,d=h.toneMapping;h.getClearColor(Da),h.toneMapping=_n,h.autoClear=!1;let m=new ws({name:"PMREM.Background",side:Rt,depthWrite:!1,depthTest:!1}),x=new je(new Wn,m),A=!1,u=e.background;u?u.isColor&&(m.color.copy(u),e.background=null,A=!0):(m.color.copy(Da),A=!0);for(let f=0;f<6;f++){let M=f%3;M===0?(o.up.set(0,l[f],0),o.lookAt(c[f],0,0)):M===1?(o.up.set(0,0,l[f]),o.lookAt(0,c[f],0)):(o.up.set(0,l[f],0),o.lookAt(0,0,c[f]));let y=this._cubeSize;us(s,M*y,f>2?y:0,y,y),h.setRenderTarget(s),A&&h.render(x,o),h.render(e,o)}x.geometry.dispose(),x.material.dispose(),h.toneMapping=d,h.autoClear=p,e.background=u}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===vi||e.mapping===yi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Fa()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Na());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new je(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;us(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Sr)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Va[(s-1)%Va.length];this._blur(e,s-1,s,r,a)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,p=new je(this._lodPlanes[s],c),d=c.uniforms,m=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*On-1),A=r/x,u=isFinite(r)?1+Math.floor(h*A):On;u>On&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${u} samples when the maximum is set to ${On}`);let f=[],M=0;for(let w=0;w<On;++w){let D=w/A,I=Math.exp(-D*D/2);f.push(I),w===0?M+=I:w<u&&(M+=2*I)}for(let w=0;w<f.length;w++)f[w]=f[w]/M;d.envMap.value=e.texture,d.samples.value=u,d.weights.value=f,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:y}=this;d.dTheta.value=x,d.mipInt.value=y-n;let b=this._sizeLods[s],L=3*b*(s>y-pi?s-y+pi:0),C=4*(this._cubeSize-b);us(t,L,C,3*b,2*b),l.setRenderTarget(t),l.render(p,Sr)}};function vd(i){let e=[],t=[],n=[],s=i,r=i-pi+1+La.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>i-pi?l=La[a-i+pi-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,p=1+c,d=[h,h,p,h,p,p,h,h,p,p,h,p],m=6,x=6,A=3,u=2,f=1,M=new Float32Array(A*x*m),y=new Float32Array(u*x*m),b=new Float32Array(f*x*m);for(let C=0;C<m;C++){let w=C%3*2/3-1,D=C>2?0:-1,I=[w,D,0,w+2/3,D,0,w+2/3,D+1,0,w,D,0,w+2/3,D+1,0,w,D+1,0];M.set(I,A*x*C),y.set(d,u*x*C);let v=[C,C,C,C,C,C];b.set(v,f*x*C)}let L=new $e;L.setAttribute("position",new Xe(M,A)),L.setAttribute("uv",new Xe(y,u)),L.setAttribute("faceIndex",new Xe(b,f)),e.push(L),s>pi&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Ua(i,e,t){let n=new ln(i,e,t);return n.texture.mapping=Fs,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function us(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function yd(i,e,t){let n=new Float32Array(On),s=new N(0,1,0);return new rt({name:"SphericalGaussianBlur",defines:{n:On,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:xo(),fragmentShader:`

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
		`,blending:yn,depthTest:!1,depthWrite:!1})}function Na(){return new rt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:xo(),fragmentShader:`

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
		`,blending:yn,depthTest:!1,depthWrite:!1})}function Fa(){return new rt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:xo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:yn,depthTest:!1,depthWrite:!1})}function xo(){return`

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
	`}function Ad(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Pr||l===Ir,h=l===vi||l===yi;if(c||h)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let p=e.get(o);return t===null&&(t=new Ls(i)),p=c?t.fromEquirectangular(o,p):t.fromCubemap(o,p),e.set(o,p),p.texture}else{if(e.has(o))return e.get(o).texture;{let p=o.image;if(c&&p&&p.height>0||h&&p&&s(p)){t===null&&(t=new Ls(i));let d=c?t.fromEquirectangular(o):t.fromCubemap(o);return e.set(o,d),o.addEventListener("dispose",r),d.texture}else return null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function _d(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){let s=t(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Md(i,e,t,n){let s={},r=new WeakMap;function a(p){let d=p.target;d.index!==null&&e.remove(d.index);for(let x in d.attributes)e.remove(d.attributes[x]);for(let x in d.morphAttributes){let A=d.morphAttributes[x];for(let u=0,f=A.length;u<f;u++)e.remove(A[u])}d.removeEventListener("dispose",a),delete s[d.id];let m=r.get(d);m&&(e.remove(m),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(p,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function l(p){let d=p.attributes;for(let x in d)e.update(d[x],i.ARRAY_BUFFER);let m=p.morphAttributes;for(let x in m){let A=m[x];for(let u=0,f=A.length;u<f;u++)e.update(A[u],i.ARRAY_BUFFER)}}function c(p){let d=[],m=p.index,x=p.attributes.position,A=0;if(m!==null){let M=m.array;A=m.version;for(let y=0,b=M.length;y<b;y+=3){let L=M[y+0],C=M[y+1],w=M[y+2];d.push(L,C,C,w,w,L)}}else if(x!==void 0){let M=x.array;A=x.version;for(let y=0,b=M.length/3-1;y<b;y+=3){let L=y+0,C=y+1,w=y+2;d.push(L,C,C,w,w,L)}}else return;let u=new(pl(d)?Cs:Ts)(d,1);u.version=A;let f=r.get(p);f&&e.remove(f),r.set(p,u)}function h(p){let d=r.get(p);if(d){let m=p.index;m!==null&&d.version<m.version&&c(p)}else c(p);return r.get(p)}return{get:o,update:l,getWireframeAttribute:h}}function Sd(i,e,t,n){let s=n.isWebGL2,r;function a(m){r=m}let o,l;function c(m){o=m.type,l=m.bytesPerElement}function h(m,x){i.drawElements(r,x,o,m*l),t.update(x,r,1)}function p(m,x,A){if(A===0)return;let u,f;if(s)u=i,f="drawElementsInstanced";else if(u=e.get("ANGLE_instanced_arrays"),f="drawElementsInstancedANGLE",u===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}u[f](r,x,o,m*l,A),t.update(x,r,A)}function d(m,x,A){if(A===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let f=0;f<A;f++)this.render(m[f]/l,x[f]);else{u.multiDrawElementsWEBGL(r,x,0,o,m,0,A);let f=0;for(let M=0;M<A;M++)f+=x[M];t.update(f,r,1)}}this.setMode=a,this.setIndex=c,this.render=h,this.renderInstances=p,this.renderMultiDraw=d}function Ed(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function bd(i,e){return i[0]-e[0]}function wd(i,e){return Math.abs(e[1])-Math.abs(i[1])}function Td(i,e,t){let n={},s=new Float32Array(8),r=new WeakMap,a=new xt,o=[];for(let c=0;c<8;c++)o[c]=[c,0];function l(c,h,p){let d=c.morphTargetInfluences;if(e.isWebGL2===!0){let m=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,x=m!==void 0?m.length:0,A=r.get(h);if(A===void 0||A.count!==x){let W=function(){v.dispose(),r.delete(h),h.removeEventListener("dispose",W)};A!==void 0&&A.texture.dispose();let u=h.morphAttributes.position!==void 0,f=h.morphAttributes.normal!==void 0,M=h.morphAttributes.color!==void 0,y=h.morphAttributes.position||[],b=h.morphAttributes.normal||[],L=h.morphAttributes.color||[],C=0;u===!0&&(C=1),f===!0&&(C=2),M===!0&&(C=3);let w=h.attributes.position.count*C,D=1;w>e.maxTextureSize&&(D=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let I=new Float32Array(w*D*4*x),v=new bs(I,w,D,x);v.type=on,v.needsUpdate=!0;let _=C*4;for(let R=0;R<x;R++){let S=y[R],B=b[R],P=L[R],V=w*D*4*R;for(let H=0;H<S.count;H++){let z=H*_;u===!0&&(a.fromBufferAttribute(S,H),I[V+z+0]=a.x,I[V+z+1]=a.y,I[V+z+2]=a.z,I[V+z+3]=0),f===!0&&(a.fromBufferAttribute(B,H),I[V+z+4]=a.x,I[V+z+5]=a.y,I[V+z+6]=a.z,I[V+z+7]=0),M===!0&&(a.fromBufferAttribute(P,H),I[V+z+8]=a.x,I[V+z+9]=a.y,I[V+z+10]=a.z,I[V+z+11]=P.itemSize===4?a.w:1)}}A={count:x,texture:v,size:new Be(w,D)},r.set(h,A),h.addEventListener("dispose",W)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)p.getUniforms().setValue(i,"morphTexture",c.morphTexture,t);else{let u=0;for(let M=0;M<d.length;M++)u+=d[M];let f=h.morphTargetsRelative?1:1-u;p.getUniforms().setValue(i,"morphTargetBaseInfluence",f),p.getUniforms().setValue(i,"morphTargetInfluences",d)}p.getUniforms().setValue(i,"morphTargetsTexture",A.texture,t),p.getUniforms().setValue(i,"morphTargetsTextureSize",A.size)}else{let m=d===void 0?0:d.length,x=n[h.id];if(x===void 0||x.length!==m){x=[];for(let y=0;y<m;y++)x[y]=[y,0];n[h.id]=x}for(let y=0;y<m;y++){let b=x[y];b[0]=y,b[1]=d[y]}x.sort(wd);for(let y=0;y<8;y++)y<m&&x[y][1]?(o[y][0]=x[y][0],o[y][1]=x[y][1]):(o[y][0]=Number.MAX_SAFE_INTEGER,o[y][1]=0);o.sort(bd);let A=h.morphAttributes.position,u=h.morphAttributes.normal,f=0;for(let y=0;y<8;y++){let b=o[y],L=b[0],C=b[1];L!==Number.MAX_SAFE_INTEGER&&C?(A&&h.getAttribute("morphTarget"+y)!==A[L]&&h.setAttribute("morphTarget"+y,A[L]),u&&h.getAttribute("morphNormal"+y)!==u[L]&&h.setAttribute("morphNormal"+y,u[L]),s[y]=C,f+=C):(A&&h.hasAttribute("morphTarget"+y)===!0&&h.deleteAttribute("morphTarget"+y),u&&h.hasAttribute("morphNormal"+y)===!0&&h.deleteAttribute("morphNormal"+y),s[y]=0)}let M=h.morphTargetsRelative?1:1-f;p.getUniforms().setValue(i,"morphTargetBaseInfluence",M),p.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:l}}function Cd(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,p=e.get(l,h);if(s.get(p)!==c&&(e.update(p),s.set(p,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return p}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var Ds=class extends Pt{constructor(e,t,n,s,r,a,o,l,c,h){if(h=h!==void 0?h:Hn,h!==Hn&&h!==Ai)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Hn&&(n=xn),n===void 0&&h===Ai&&(n=kn),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:St,this.minFilter=l!==void 0?l:St,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},vl=new Pt,yl=new Ds(1,1);yl.compareFunction=dl;var Al=new bs,_l=new Br,Ml=new Ps,Ba=[],Oa=[],za=new Float32Array(16),ka=new Float32Array(9),Ha=new Float32Array(4);function Ei(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Ba[s];if(r===void 0&&(r=new Float32Array(s),Ba[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function ut(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function ft(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Os(i,e){let t=Oa[e];t===void 0&&(t=new Int32Array(e),Oa[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Rd(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Pd(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ut(t,e))return;i.uniform2fv(this.addr,e),ft(t,e)}}function Id(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ut(t,e))return;i.uniform3fv(this.addr,e),ft(t,e)}}function Ld(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ut(t,e))return;i.uniform4fv(this.addr,e),ft(t,e)}}function Dd(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ut(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),ft(t,e)}else{if(ut(t,n))return;Ha.set(n),i.uniformMatrix2fv(this.addr,!1,Ha),ft(t,n)}}function Vd(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ut(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),ft(t,e)}else{if(ut(t,n))return;ka.set(n),i.uniformMatrix3fv(this.addr,!1,ka),ft(t,n)}}function Ud(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ut(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),ft(t,e)}else{if(ut(t,n))return;za.set(n),i.uniformMatrix4fv(this.addr,!1,za),ft(t,n)}}function Nd(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Fd(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ut(t,e))return;i.uniform2iv(this.addr,e),ft(t,e)}}function Bd(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ut(t,e))return;i.uniform3iv(this.addr,e),ft(t,e)}}function Od(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ut(t,e))return;i.uniform4iv(this.addr,e),ft(t,e)}}function zd(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function kd(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ut(t,e))return;i.uniform2uiv(this.addr,e),ft(t,e)}}function Hd(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ut(t,e))return;i.uniform3uiv(this.addr,e),ft(t,e)}}function qd(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ut(t,e))return;i.uniform4uiv(this.addr,e),ft(t,e)}}function Gd(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r=this.type===i.SAMPLER_2D_SHADOW?yl:vl;t.setTexture2D(e||r,s)}function Wd(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||_l,s)}function Yd(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Ml,s)}function Xd(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Al,s)}function Qd(i){switch(i){case 5126:return Rd;case 35664:return Pd;case 35665:return Id;case 35666:return Ld;case 35674:return Dd;case 35675:return Vd;case 35676:return Ud;case 5124:case 35670:return Nd;case 35667:case 35671:return Fd;case 35668:case 35672:return Bd;case 35669:case 35673:return Od;case 5125:return zd;case 36294:return kd;case 36295:return Hd;case 36296:return qd;case 35678:case 36198:case 36298:case 36306:case 35682:return Gd;case 35679:case 36299:case 36307:return Wd;case 35680:case 36300:case 36308:case 36293:return Yd;case 36289:case 36303:case 36311:case 36292:return Xd}}function Jd(i,e){i.uniform1fv(this.addr,e)}function Zd(i,e){let t=Ei(e,this.size,2);i.uniform2fv(this.addr,t)}function Kd(i,e){let t=Ei(e,this.size,3);i.uniform3fv(this.addr,t)}function jd(i,e){let t=Ei(e,this.size,4);i.uniform4fv(this.addr,t)}function $d(i,e){let t=Ei(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function ep(i,e){let t=Ei(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function tp(i,e){let t=Ei(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function np(i,e){i.uniform1iv(this.addr,e)}function ip(i,e){i.uniform2iv(this.addr,e)}function sp(i,e){i.uniform3iv(this.addr,e)}function rp(i,e){i.uniform4iv(this.addr,e)}function op(i,e){i.uniform1uiv(this.addr,e)}function ap(i,e){i.uniform2uiv(this.addr,e)}function lp(i,e){i.uniform3uiv(this.addr,e)}function cp(i,e){i.uniform4uiv(this.addr,e)}function hp(i,e,t){let n=this.cache,s=e.length,r=Os(t,s);ut(n,r)||(i.uniform1iv(this.addr,r),ft(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||vl,r[a])}function up(i,e,t){let n=this.cache,s=e.length,r=Os(t,s);ut(n,r)||(i.uniform1iv(this.addr,r),ft(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||_l,r[a])}function fp(i,e,t){let n=this.cache,s=e.length,r=Os(t,s);ut(n,r)||(i.uniform1iv(this.addr,r),ft(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Ml,r[a])}function dp(i,e,t){let n=this.cache,s=e.length,r=Os(t,s);ut(n,r)||(i.uniform1iv(this.addr,r),ft(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Al,r[a])}function pp(i){switch(i){case 5126:return Jd;case 35664:return Zd;case 35665:return Kd;case 35666:return jd;case 35674:return $d;case 35675:return ep;case 35676:return tp;case 5124:case 35670:return np;case 35667:case 35671:return ip;case 35668:case 35672:return sp;case 35669:case 35673:return rp;case 5125:return op;case 36294:return ap;case 36295:return lp;case 36296:return cp;case 35678:case 36198:case 36298:case 36306:case 35682:return hp;case 35679:case 36299:case 36307:return up;case 35680:case 36300:case 36308:case 36293:return fp;case 36289:case 36303:case 36311:case 36292:return dp}}var Hr=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Qd(t.type)}},qr=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=pp(t.type)}},Gr=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Tr=/(\w+)(\])?(\[|\.)?/g;function qa(i,e){i.seq.push(e),i.map[e.id]=e}function mp(i,e,t){let n=i.name,s=n.length;for(Tr.lastIndex=0;;){let r=Tr.exec(n),a=Tr.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){qa(t,c===void 0?new Hr(o,i,e):new qr(o,i,e));break}else{let p=t.map[o];p===void 0&&(p=new Gr(o),qa(t,p)),t=p}}}var xi=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);mp(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Ga(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var gp=37297,xp=0;function vp(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}function yp(i){let e=Ze.getPrimaries(Ze.workingColorSpace),t=Ze.getPrimaries(i),n;switch(e===t?n="":e===As&&t===ys?n="LinearDisplayP3ToLinearSRGB":e===ys&&t===As&&(n="LinearSRGBToLinearDisplayP3"),i){case bn:case Bs:return[n,"LinearTransferOETF"];case Bt:case go:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function Wa(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+vp(i.getShaderSource(e),a)}else return s}function Ap(i,e){let t=yp(e);return`vec4 ${i}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function _p(i,e){let t;switch(e){case Vc:t="Linear";break;case Uc:t="Reinhard";break;case Nc:t="OptimizedCineon";break;case Fc:t="ACESFilmic";break;case Oc:t="AgX";break;case zc:t="Neutral";break;case Bc:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function Mp(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.alphaToCoverage||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(mi).join(`
`)}function Sp(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(mi).join(`
`)}function Ep(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function bp(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function mi(i){return i!==""}function Ya(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Xa(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var wp=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wr(i){return i.replace(wp,Cp)}var Tp=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function Cp(i,e){let t=ke[e];if(t===void 0){let n=Tp.get(e);if(n!==void 0)t=ke[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Wr(t)}var Rp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qa(i){return i.replace(Rp,Pp)}function Pp(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ja(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	`;return i.isWebGL2&&(e+=`precision ${i.precision} sampler3D;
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
		`),i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Ip(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===il?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===lc?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===rn&&(e="SHADOWMAP_TYPE_VSM"),e}function Lp(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case vi:case yi:e="ENVMAP_TYPE_CUBE";break;case Fs:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Dp(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case yi:e="ENVMAP_MODE_REFRACTION";break}return e}function Vp(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case sl:e="ENVMAP_BLENDING_MULTIPLY";break;case Lc:e="ENVMAP_BLENDING_MIX";break;case Dc:e="ENVMAP_BLENDING_ADD";break}return e}function Up(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function Np(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Ip(t),c=Lp(t),h=Dp(t),p=Vp(t),d=Up(t),m=t.isWebGL2?"":Mp(t),x=Sp(t),A=Ep(r),u=s.createProgram(),f,M,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,A].filter(mi).join(`
`),f.length>0&&(f+=`
`),M=[m,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,A].filter(mi).join(`
`),M.length>0&&(M+=`
`)):(f=[Ja(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,A,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(mi).join(`
`),M=[m,Ja(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,A,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+p:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==_n?"#define TONE_MAPPING":"",t.toneMapping!==_n?ke.tonemapping_pars_fragment:"",t.toneMapping!==_n?_p("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ke.colorspace_pars_fragment,Ap("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(mi).join(`
`)),a=Wr(a),a=Ya(a,t),a=Xa(a,t),o=Wr(o),o=Ya(o,t),o=Xa(o,t),a=Qa(a),o=Qa(o),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,f=[x,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,M=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===fa?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===fa?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+M);let b=y+f+a,L=y+M+o,C=Ga(s,s.VERTEX_SHADER,b),w=Ga(s,s.FRAGMENT_SHADER,L);s.attachShader(u,C),s.attachShader(u,w),t.index0AttributeName!==void 0?s.bindAttribLocation(u,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(u,0,"position"),s.linkProgram(u);function D(W){if(i.debug.checkShaderErrors){let R=s.getProgramInfoLog(u).trim(),S=s.getShaderInfoLog(C).trim(),B=s.getShaderInfoLog(w).trim(),P=!0,V=!0;if(s.getProgramParameter(u,s.LINK_STATUS)===!1)if(P=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,u,C,w);else{let H=Wa(s,C,"vertex"),z=Wa(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(u,s.VALIDATE_STATUS)+`

Material Name: `+W.name+`
Material Type: `+W.type+`

Program Info Log: `+R+`
`+H+`
`+z)}else R!==""?console.warn("THREE.WebGLProgram: Program Info Log:",R):(S===""||B==="")&&(V=!1);V&&(W.diagnostics={runnable:P,programLog:R,vertexShader:{log:S,prefix:f},fragmentShader:{log:B,prefix:M}})}s.deleteShader(C),s.deleteShader(w),I=new xi(s,u),v=bp(s,u)}let I;this.getUniforms=function(){return I===void 0&&D(this),I};let v;this.getAttributes=function(){return v===void 0&&D(this),v};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(u,gp)),_},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(u),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=xp++,this.cacheKey=e,this.usedTimes=1,this.program=u,this.vertexShader=C,this.fragmentShader=w,this}var Fp=0,Yr=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Xr(e),t.set(e,n)),n}},Xr=class{constructor(e){this.id=Fp++,this.code=e,this.usedTimes=0}};function Bp(i,e,t,n,s,r,a){let o=new Fi,l=new Yr,c=new Set,h=[],p=s.isWebGL2,d=s.logarithmicDepthBuffer,m=s.vertexTextures,x=s.precision,A={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(v){return c.add(v),v===0?"uv":`uv${v}`}function f(v,_,W,R,S){let B=R.fog,P=S.geometry,V=v.isMeshStandardMaterial?R.environment:null,H=(v.isMeshStandardMaterial?t:e).get(v.envMap||V),z=H&&H.mapping===Fs?H.image.height:null,j=A[v.type];v.precision!==null&&(x=s.getMaxPrecision(v.precision),x!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",x,"instead."));let ne=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,re=ne!==void 0?ne.length:0,de=0;P.morphAttributes.position!==void 0&&(de=1),P.morphAttributes.normal!==void 0&&(de=2),P.morphAttributes.color!==void 0&&(de=3);let G,$,te,ie;if(j){let Ye=Jt[j];G=Ye.vertexShader,$=Ye.fragmentShader}else G=v.vertexShader,$=v.fragmentShader,l.update(v),te=l.getVertexShaderID(v),ie=l.getFragmentShaderID(v);let X=i.getRenderTarget(),se=S.isInstancedMesh===!0,me=S.isBatchedMesh===!0,ue=!!v.map,F=!!v.matcap,Ge=!!H,xe=!!v.aoMap,Ie=!!v.lightMap,be=!!v.bumpMap,De=!!v.normalMap,Re=!!v.displacementMap,Pe=!!v.emissiveMap,Qe=!!v.metalnessMap,T=!!v.roughnessMap,g=v.anisotropy>0,U=v.clearcoat>0,k=v.iridescence>0,ee=v.sheen>0,J=v.transmission>0,ye=g&&!!v.anisotropyMap,ve=U&&!!v.clearcoatMap,oe=U&&!!v.clearcoatNormalMap,ce=U&&!!v.clearcoatRoughnessMap,Ee=k&&!!v.iridescenceMap,ae=k&&!!v.iridescenceThicknessMap,Se=ee&&!!v.sheenColorMap,we=ee&&!!v.sheenRoughnessMap,Ae=!!v.specularMap,_e=!!v.specularColorMap,Te=!!v.specularIntensityMap,We=J&&!!v.transmissionMap,Ue=J&&!!v.thicknessMap,Ke=!!v.gradientMap,O=!!v.alphaMap,pe=v.alphaTest>0,Q=!!v.alphaHash,he=!!v.extensions,le=_n;v.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(le=i.toneMapping);let Me={isWebGL2:p,shaderID:j,shaderType:v.type,shaderName:v.name,vertexShader:G,fragmentShader:$,defines:v.defines,customVertexShaderID:te,customFragmentShaderID:ie,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:x,batching:me,instancing:se,instancingColor:se&&S.instanceColor!==null,instancingMorph:se&&S.morphTexture!==null,supportsVertexTextures:m,outputColorSpace:X===null?i.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:bn,alphaToCoverage:!!v.alphaToCoverage,map:ue,matcap:F,envMap:Ge,envMapMode:Ge&&H.mapping,envMapCubeUVHeight:z,aoMap:xe,lightMap:Ie,bumpMap:be,normalMap:De,displacementMap:m&&Re,emissiveMap:Pe,normalMapObjectSpace:De&&v.normalMapType===jc,normalMapTangentSpace:De&&v.normalMapType===Kc,metalnessMap:Qe,roughnessMap:T,anisotropy:g,anisotropyMap:ye,clearcoat:U,clearcoatMap:ve,clearcoatNormalMap:oe,clearcoatRoughnessMap:ce,iridescence:k,iridescenceMap:Ee,iridescenceThicknessMap:ae,sheen:ee,sheenColorMap:Se,sheenRoughnessMap:we,specularMap:Ae,specularColorMap:_e,specularIntensityMap:Te,transmission:J,transmissionMap:We,thicknessMap:Ue,gradientMap:Ke,opaque:v.transparent===!1&&v.blending===An&&v.alphaToCoverage===!1,alphaMap:O,alphaTest:pe,alphaHash:Q,combine:v.combine,mapUv:ue&&u(v.map.channel),aoMapUv:xe&&u(v.aoMap.channel),lightMapUv:Ie&&u(v.lightMap.channel),bumpMapUv:be&&u(v.bumpMap.channel),normalMapUv:De&&u(v.normalMap.channel),displacementMapUv:Re&&u(v.displacementMap.channel),emissiveMapUv:Pe&&u(v.emissiveMap.channel),metalnessMapUv:Qe&&u(v.metalnessMap.channel),roughnessMapUv:T&&u(v.roughnessMap.channel),anisotropyMapUv:ye&&u(v.anisotropyMap.channel),clearcoatMapUv:ve&&u(v.clearcoatMap.channel),clearcoatNormalMapUv:oe&&u(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ce&&u(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Ee&&u(v.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&u(v.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&u(v.sheenColorMap.channel),sheenRoughnessMapUv:we&&u(v.sheenRoughnessMap.channel),specularMapUv:Ae&&u(v.specularMap.channel),specularColorMapUv:_e&&u(v.specularColorMap.channel),specularIntensityMapUv:Te&&u(v.specularIntensityMap.channel),transmissionMapUv:We&&u(v.transmissionMap.channel),thicknessMapUv:Ue&&u(v.thicknessMap.channel),alphaMapUv:O&&u(v.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(De||g),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:S.isPoints===!0&&!!P.attributes.uv&&(ue||O),fog:!!B,useFog:v.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,skinning:S.isSkinnedMesh===!0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:re,morphTextureStride:de,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&W.length>0,shadowMapType:i.shadowMap.type,toneMapping:le,useLegacyLights:i._useLegacyLights,decodeVideoTexture:ue&&v.map.isVideoTexture===!0&&Ze.getTransfer(v.map.colorSpace)===tt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===gt,flipSided:v.side===Rt,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionDerivatives:he&&v.extensions.derivatives===!0,extensionFragDepth:he&&v.extensions.fragDepth===!0,extensionDrawBuffers:he&&v.extensions.drawBuffers===!0,extensionShaderTextureLOD:he&&v.extensions.shaderTextureLOD===!0,extensionClipCullDistance:he&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:he&&v.extensions.multiDraw===!0&&n.has("WEBGL_multi_draw"),rendererExtensionFragDepth:p||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:p||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:p||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Me.vertexUv1s=c.has(1),Me.vertexUv2s=c.has(2),Me.vertexUv3s=c.has(3),c.clear(),Me}function M(v){let _=[];if(v.shaderID?_.push(v.shaderID):(_.push(v.customVertexShaderID),_.push(v.customFragmentShaderID)),v.defines!==void 0)for(let W in v.defines)_.push(W),_.push(v.defines[W]);return v.isRawShaderMaterial===!1&&(y(_,v),b(_,v),_.push(i.outputColorSpace)),_.push(v.customProgramCacheKey),_.join()}function y(v,_){v.push(_.precision),v.push(_.outputColorSpace),v.push(_.envMapMode),v.push(_.envMapCubeUVHeight),v.push(_.mapUv),v.push(_.alphaMapUv),v.push(_.lightMapUv),v.push(_.aoMapUv),v.push(_.bumpMapUv),v.push(_.normalMapUv),v.push(_.displacementMapUv),v.push(_.emissiveMapUv),v.push(_.metalnessMapUv),v.push(_.roughnessMapUv),v.push(_.anisotropyMapUv),v.push(_.clearcoatMapUv),v.push(_.clearcoatNormalMapUv),v.push(_.clearcoatRoughnessMapUv),v.push(_.iridescenceMapUv),v.push(_.iridescenceThicknessMapUv),v.push(_.sheenColorMapUv),v.push(_.sheenRoughnessMapUv),v.push(_.specularMapUv),v.push(_.specularColorMapUv),v.push(_.specularIntensityMapUv),v.push(_.transmissionMapUv),v.push(_.thicknessMapUv),v.push(_.combine),v.push(_.fogExp2),v.push(_.sizeAttenuation),v.push(_.morphTargetsCount),v.push(_.morphAttributeCount),v.push(_.numDirLights),v.push(_.numPointLights),v.push(_.numSpotLights),v.push(_.numSpotLightMaps),v.push(_.numHemiLights),v.push(_.numRectAreaLights),v.push(_.numDirLightShadows),v.push(_.numPointLightShadows),v.push(_.numSpotLightShadows),v.push(_.numSpotLightShadowsWithMaps),v.push(_.numLightProbes),v.push(_.shadowMapType),v.push(_.toneMapping),v.push(_.numClippingPlanes),v.push(_.numClipIntersection),v.push(_.depthPacking)}function b(v,_){o.disableAll(),_.isWebGL2&&o.enable(0),_.supportsVertexTextures&&o.enable(1),_.instancing&&o.enable(2),_.instancingColor&&o.enable(3),_.instancingMorph&&o.enable(4),_.matcap&&o.enable(5),_.envMap&&o.enable(6),_.normalMapObjectSpace&&o.enable(7),_.normalMapTangentSpace&&o.enable(8),_.clearcoat&&o.enable(9),_.iridescence&&o.enable(10),_.alphaTest&&o.enable(11),_.vertexColors&&o.enable(12),_.vertexAlphas&&o.enable(13),_.vertexUv1s&&o.enable(14),_.vertexUv2s&&o.enable(15),_.vertexUv3s&&o.enable(16),_.vertexTangents&&o.enable(17),_.anisotropy&&o.enable(18),_.alphaHash&&o.enable(19),_.batching&&o.enable(20),v.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.skinning&&o.enable(4),_.morphTargets&&o.enable(5),_.morphNormals&&o.enable(6),_.morphColors&&o.enable(7),_.premultipliedAlpha&&o.enable(8),_.shadowMapEnabled&&o.enable(9),_.useLegacyLights&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.alphaToCoverage&&o.enable(20),v.push(o.mask)}function L(v){let _=A[v.type],W;if(_){let R=Jt[_];W=Eh.clone(R.uniforms)}else W=v.uniforms;return W}function C(v,_){let W;for(let R=0,S=h.length;R<S;R++){let B=h[R];if(B.cacheKey===_){W=B,++W.usedTimes;break}}return W===void 0&&(W=new Np(i,_,v,r),h.push(W)),W}function w(v){if(--v.usedTimes===0){let _=h.indexOf(v);h[_]=h[h.length-1],h.pop(),v.destroy()}}function D(v){l.remove(v)}function I(){l.dispose()}return{getParameters:f,getProgramCacheKey:M,getUniforms:L,acquireProgram:C,releaseProgram:w,releaseShaderCache:D,programs:h,dispose:I}}function Op(){let i=new WeakMap;function e(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function t(r){i.delete(r)}function n(r,a,o){i.get(r)[a]=o}function s(){i=new WeakMap}return{get:e,remove:t,update:n,dispose:s}}function zp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Za(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Ka(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(p,d,m,x,A,u){let f=i[e];return f===void 0?(f={id:p.id,object:p,geometry:d,material:m,groupOrder:x,renderOrder:p.renderOrder,z:A,group:u},i[e]=f):(f.id=p.id,f.object=p,f.geometry=d,f.material=m,f.groupOrder=x,f.renderOrder=p.renderOrder,f.z=A,f.group=u),e++,f}function o(p,d,m,x,A,u){let f=a(p,d,m,x,A,u);m.transmission>0?n.push(f):m.transparent===!0?s.push(f):t.push(f)}function l(p,d,m,x,A,u){let f=a(p,d,m,x,A,u);m.transmission>0?n.unshift(f):m.transparent===!0?s.unshift(f):t.unshift(f)}function c(p,d){t.length>1&&t.sort(p||zp),n.length>1&&n.sort(d||Za),s.length>1&&s.sort(d||Za)}function h(){for(let p=e,d=i.length;p<d;p++){let m=i[p];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function kp(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Ka,i.set(n,[a])):s>=r.length?(a=new Ka,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Hp(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new N,color:new Ne};break;case"SpotLight":t={position:new N,direction:new N,color:new Ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new Ne,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new Ne,groundColor:new Ne};break;case"RectAreaLight":t={color:new Ne,position:new N,halfWidth:new N,halfHeight:new N};break}return i[e.id]=t,t}}}function qp(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Gp=0;function Wp(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Yp(i,e){let t=new Hp,n=qp(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new N);let r=new N,a=new ht,o=new ht;function l(h,p){let d=0,m=0,x=0;for(let W=0;W<9;W++)s.probe[W].set(0,0,0);let A=0,u=0,f=0,M=0,y=0,b=0,L=0,C=0,w=0,D=0,I=0;h.sort(Wp);let v=p===!0?Math.PI:1;for(let W=0,R=h.length;W<R;W++){let S=h[W],B=S.color,P=S.intensity,V=S.distance,H=S.shadow&&S.shadow.map?S.shadow.map.texture:null;if(S.isAmbientLight)d+=B.r*P*v,m+=B.g*P*v,x+=B.b*P*v;else if(S.isLightProbe){for(let z=0;z<9;z++)s.probe[z].addScaledVector(S.sh.coefficients[z],P);I++}else if(S.isDirectionalLight){let z=t.get(S);if(z.color.copy(S.color).multiplyScalar(S.intensity*v),S.castShadow){let j=S.shadow,ne=n.get(S);ne.shadowBias=j.bias,ne.shadowNormalBias=j.normalBias,ne.shadowRadius=j.radius,ne.shadowMapSize=j.mapSize,s.directionalShadow[A]=ne,s.directionalShadowMap[A]=H,s.directionalShadowMatrix[A]=S.shadow.matrix,b++}s.directional[A]=z,A++}else if(S.isSpotLight){let z=t.get(S);z.position.setFromMatrixPosition(S.matrixWorld),z.color.copy(B).multiplyScalar(P*v),z.distance=V,z.coneCos=Math.cos(S.angle),z.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),z.decay=S.decay,s.spot[f]=z;let j=S.shadow;if(S.map&&(s.spotLightMap[w]=S.map,w++,j.updateMatrices(S),S.castShadow&&D++),s.spotLightMatrix[f]=j.matrix,S.castShadow){let ne=n.get(S);ne.shadowBias=j.bias,ne.shadowNormalBias=j.normalBias,ne.shadowRadius=j.radius,ne.shadowMapSize=j.mapSize,s.spotShadow[f]=ne,s.spotShadowMap[f]=H,C++}f++}else if(S.isRectAreaLight){let z=t.get(S);z.color.copy(B).multiplyScalar(P),z.halfWidth.set(S.width*.5,0,0),z.halfHeight.set(0,S.height*.5,0),s.rectArea[M]=z,M++}else if(S.isPointLight){let z=t.get(S);if(z.color.copy(S.color).multiplyScalar(S.intensity*v),z.distance=S.distance,z.decay=S.decay,S.castShadow){let j=S.shadow,ne=n.get(S);ne.shadowBias=j.bias,ne.shadowNormalBias=j.normalBias,ne.shadowRadius=j.radius,ne.shadowMapSize=j.mapSize,ne.shadowCameraNear=j.camera.near,ne.shadowCameraFar=j.camera.far,s.pointShadow[u]=ne,s.pointShadowMap[u]=H,s.pointShadowMatrix[u]=S.shadow.matrix,L++}s.point[u]=z,u++}else if(S.isHemisphereLight){let z=t.get(S);z.skyColor.copy(S.color).multiplyScalar(P*v),z.groundColor.copy(S.groundColor).multiplyScalar(P*v),s.hemi[y]=z,y++}}M>0&&(e.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=fe.LTC_FLOAT_1,s.rectAreaLTC2=fe.LTC_FLOAT_2):(s.rectAreaLTC1=fe.LTC_HALF_1,s.rectAreaLTC2=fe.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=fe.LTC_FLOAT_1,s.rectAreaLTC2=fe.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=fe.LTC_HALF_1,s.rectAreaLTC2=fe.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=d,s.ambient[1]=m,s.ambient[2]=x;let _=s.hash;(_.directionalLength!==A||_.pointLength!==u||_.spotLength!==f||_.rectAreaLength!==M||_.hemiLength!==y||_.numDirectionalShadows!==b||_.numPointShadows!==L||_.numSpotShadows!==C||_.numSpotMaps!==w||_.numLightProbes!==I)&&(s.directional.length=A,s.spot.length=f,s.rectArea.length=M,s.point.length=u,s.hemi.length=y,s.directionalShadow.length=b,s.directionalShadowMap.length=b,s.pointShadow.length=L,s.pointShadowMap.length=L,s.spotShadow.length=C,s.spotShadowMap.length=C,s.directionalShadowMatrix.length=b,s.pointShadowMatrix.length=L,s.spotLightMatrix.length=C+w-D,s.spotLightMap.length=w,s.numSpotLightShadowsWithMaps=D,s.numLightProbes=I,_.directionalLength=A,_.pointLength=u,_.spotLength=f,_.rectAreaLength=M,_.hemiLength=y,_.numDirectionalShadows=b,_.numPointShadows=L,_.numSpotShadows=C,_.numSpotMaps=w,_.numLightProbes=I,s.version=Gp++)}function c(h,p){let d=0,m=0,x=0,A=0,u=0,f=p.matrixWorldInverse;for(let M=0,y=h.length;M<y;M++){let b=h[M];if(b.isDirectionalLight){let L=s.directional[d];L.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),L.direction.sub(r),L.direction.transformDirection(f),d++}else if(b.isSpotLight){let L=s.spot[x];L.position.setFromMatrixPosition(b.matrixWorld),L.position.applyMatrix4(f),L.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),L.direction.sub(r),L.direction.transformDirection(f),x++}else if(b.isRectAreaLight){let L=s.rectArea[A];L.position.setFromMatrixPosition(b.matrixWorld),L.position.applyMatrix4(f),o.identity(),a.copy(b.matrixWorld),a.premultiply(f),o.extractRotation(a),L.halfWidth.set(b.width*.5,0,0),L.halfHeight.set(0,b.height*.5,0),L.halfWidth.applyMatrix4(o),L.halfHeight.applyMatrix4(o),A++}else if(b.isPointLight){let L=s.point[m];L.position.setFromMatrixPosition(b.matrixWorld),L.position.applyMatrix4(f),m++}else if(b.isHemisphereLight){let L=s.hemi[u];L.direction.setFromMatrixPosition(b.matrixWorld),L.direction.transformDirection(f),u++}}}return{setup:l,setupView:c,state:s}}function ja(i,e){let t=new Yp(i,e),n=[],s=[];function r(){n.length=0,s.length=0}function a(p){n.push(p)}function o(p){s.push(p)}function l(p){t.setup(n,p)}function c(p){t.setupView(n,p)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:t},setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Xp(i,e){let t=new WeakMap;function n(r,a=0){let o=t.get(r),l;return o===void 0?(l=new ja(i,e),t.set(r,[l])):a>=o.length?(l=new ja(i,e),o.push(l)):l=o[a],l}function s(){t=new WeakMap}return{get:n,dispose:s}}var Qr=class extends Gn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Jc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Jr=class extends Gn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Qp=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Jp=`uniform sampler2D shadow_pass;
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
}`;function Zp(i,e,t){let n=new Is,s=new Be,r=new Be,a=new xt,o=new Qr({depthPacking:Zc}),l=new Jr,c={},h=t.maxTextureSize,p={[Kt]:Rt,[Rt]:Kt,[gt]:gt},d=new rt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Be},radius:{value:4}},vertexShader:Qp,fragmentShader:Jp}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let x=new $e;x.setAttribute("position",new Xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let A=new je(x,d),u=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=il;let f=this.type;this.render=function(C,w,D){if(u.enabled===!1||u.autoUpdate===!1&&u.needsUpdate===!1||C.length===0)return;let I=i.getRenderTarget(),v=i.getActiveCubeFace(),_=i.getActiveMipmapLevel(),W=i.state;W.setBlending(yn),W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);let R=f!==rn&&this.type===rn,S=f===rn&&this.type!==rn;for(let B=0,P=C.length;B<P;B++){let V=C[B],H=V.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let z=H.getFrameExtents();if(s.multiply(z),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/z.x),s.x=r.x*z.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/z.y),s.y=r.y*z.y,H.mapSize.y=r.y)),H.map===null||R===!0||S===!0){let ne=this.type!==rn?{minFilter:St,magFilter:St}:{};H.map!==null&&H.map.dispose(),H.map=new ln(s.x,s.y,ne),H.map.texture.name=V.name+".shadowMap",H.camera.updateProjectionMatrix()}i.setRenderTarget(H.map),i.clear();let j=H.getViewportCount();for(let ne=0;ne<j;ne++){let re=H.getViewport(ne);a.set(r.x*re.x,r.y*re.y,r.x*re.z,r.y*re.w),W.viewport(a),H.updateMatrices(V,ne),n=H.getFrustum(),b(w,D,H.camera,V,this.type)}H.isPointLightShadow!==!0&&this.type===rn&&M(H,D),H.needsUpdate=!1}f=this.type,u.needsUpdate=!1,i.setRenderTarget(I,v,_)};function M(C,w){let D=e.update(A);d.defines.VSM_SAMPLES!==C.blurSamples&&(d.defines.VSM_SAMPLES=C.blurSamples,m.defines.VSM_SAMPLES=C.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new ln(s.x,s.y)),d.uniforms.shadow_pass.value=C.map.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(w,null,D,d,A,null),m.uniforms.shadow_pass.value=C.mapPass.texture,m.uniforms.resolution.value=C.mapSize,m.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(w,null,D,m,A,null)}function y(C,w,D,I){let v=null,_=D.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(_!==void 0)v=_;else if(v=D.isPointLight===!0?l:o,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){let W=v.uuid,R=w.uuid,S=c[W];S===void 0&&(S={},c[W]=S);let B=S[R];B===void 0&&(B=v.clone(),S[R]=B,w.addEventListener("dispose",L)),v=B}if(v.visible=w.visible,v.wireframe=w.wireframe,I===rn?v.side=w.shadowSide!==null?w.shadowSide:w.side:v.side=w.shadowSide!==null?w.shadowSide:p[w.side],v.alphaMap=w.alphaMap,v.alphaTest=w.alphaTest,v.map=w.map,v.clipShadows=w.clipShadows,v.clippingPlanes=w.clippingPlanes,v.clipIntersection=w.clipIntersection,v.displacementMap=w.displacementMap,v.displacementScale=w.displacementScale,v.displacementBias=w.displacementBias,v.wireframeLinewidth=w.wireframeLinewidth,v.linewidth=w.linewidth,D.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let W=i.properties.get(v);W.light=D}return v}function b(C,w,D,I,v){if(C.visible===!1)return;if(C.layers.test(w.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&v===rn)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,C.matrixWorld);let R=e.update(C),S=C.material;if(Array.isArray(S)){let B=R.groups;for(let P=0,V=B.length;P<V;P++){let H=B[P],z=S[H.materialIndex];if(z&&z.visible){let j=y(C,z,I,v);C.onBeforeShadow(i,C,w,D,R,j,H),i.renderBufferDirect(D,null,R,j,C,H),C.onAfterShadow(i,C,w,D,R,j,H)}}}else if(S.visible){let B=y(C,S,I,v);C.onBeforeShadow(i,C,w,D,R,B,null),i.renderBufferDirect(D,null,R,B,C,null),C.onAfterShadow(i,C,w,D,R,B,null)}}let W=C.children;for(let R=0,S=W.length;R<S;R++)b(W[R],w,D,I,v)}function L(C){C.target.removeEventListener("dispose",L);for(let D in c){let I=c[D],v=C.target.uuid;v in I&&(I[v].dispose(),delete I[v])}}}function Kp(i,e,t){let n=t.isWebGL2;function s(){let O=!1,pe=new xt,Q=null,he=new xt(0,0,0,0);return{setMask:function(le){Q!==le&&!O&&(i.colorMask(le,le,le,le),Q=le)},setLocked:function(le){O=le},setClear:function(le,Me,Ye,at,_t){_t===!0&&(le*=at,Me*=at,Ye*=at),pe.set(le,Me,Ye,at),he.equals(pe)===!1&&(i.clearColor(le,Me,Ye,at),he.copy(pe))},reset:function(){O=!1,Q=null,he.set(-1,0,0,0)}}}function r(){let O=!1,pe=null,Q=null,he=null;return{setTest:function(le){le?se(i.DEPTH_TEST):me(i.DEPTH_TEST)},setMask:function(le){pe!==le&&!O&&(i.depthMask(le),pe=le)},setFunc:function(le){if(Q!==le){switch(le){case bc:i.depthFunc(i.NEVER);break;case wc:i.depthFunc(i.ALWAYS);break;case Tc:i.depthFunc(i.LESS);break;case ms:i.depthFunc(i.LEQUAL);break;case Cc:i.depthFunc(i.EQUAL);break;case Rc:i.depthFunc(i.GEQUAL);break;case Pc:i.depthFunc(i.GREATER);break;case Ic:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Q=le}},setLocked:function(le){O=le},setClear:function(le){he!==le&&(i.clearDepth(le),he=le)},reset:function(){O=!1,pe=null,Q=null,he=null}}}function a(){let O=!1,pe=null,Q=null,he=null,le=null,Me=null,Ye=null,at=null,_t=null;return{setTest:function(Je){O||(Je?se(i.STENCIL_TEST):me(i.STENCIL_TEST))},setMask:function(Je){pe!==Je&&!O&&(i.stencilMask(Je),pe=Je)},setFunc:function(Je,lt,bt){(Q!==Je||he!==lt||le!==bt)&&(i.stencilFunc(Je,lt,bt),Q=Je,he=lt,le=bt)},setOp:function(Je,lt,bt){(Me!==Je||Ye!==lt||at!==bt)&&(i.stencilOp(Je,lt,bt),Me=Je,Ye=lt,at=bt)},setLocked:function(Je){O=Je},setClear:function(Je){_t!==Je&&(i.clearStencil(Je),_t=Je)},reset:function(){O=!1,pe=null,Q=null,he=null,le=null,Me=null,Ye=null,at=null,_t=null}}}let o=new s,l=new r,c=new a,h=new WeakMap,p=new WeakMap,d={},m={},x=new WeakMap,A=[],u=null,f=!1,M=null,y=null,b=null,L=null,C=null,w=null,D=null,I=new Ne(0,0,0),v=0,_=!1,W=null,R=null,S=null,B=null,P=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,z=0,j=i.getParameter(i.VERSION);j.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(j)[1]),H=z>=1):j.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),H=z>=2);let ne=null,re={},de=i.getParameter(i.SCISSOR_BOX),G=i.getParameter(i.VIEWPORT),$=new xt().fromArray(de),te=new xt().fromArray(G);function ie(O,pe,Q,he){let le=new Uint8Array(4),Me=i.createTexture();i.bindTexture(O,Me),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ye=0;Ye<Q;Ye++)n&&(O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY)?i.texImage3D(pe,0,i.RGBA,1,1,he,0,i.RGBA,i.UNSIGNED_BYTE,le):i.texImage2D(pe+Ye,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,le);return Me}let X={};X[i.TEXTURE_2D]=ie(i.TEXTURE_2D,i.TEXTURE_2D,1),X[i.TEXTURE_CUBE_MAP]=ie(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(X[i.TEXTURE_2D_ARRAY]=ie(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),X[i.TEXTURE_3D]=ie(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),l.setClear(1),c.setClear(0),se(i.DEPTH_TEST),l.setFunc(ms),Re(!1),Pe(Ro),se(i.CULL_FACE),be(yn);function se(O){d[O]!==!0&&(i.enable(O),d[O]=!0)}function me(O){d[O]!==!1&&(i.disable(O),d[O]=!1)}function ue(O,pe){return m[O]!==pe?(i.bindFramebuffer(O,pe),m[O]=pe,n&&(O===i.DRAW_FRAMEBUFFER&&(m[i.FRAMEBUFFER]=pe),O===i.FRAMEBUFFER&&(m[i.DRAW_FRAMEBUFFER]=pe)),!0):!1}function F(O,pe){let Q=A,he=!1;if(O){Q=x.get(pe),Q===void 0&&(Q=[],x.set(pe,Q));let le=O.textures;if(Q.length!==le.length||Q[0]!==i.COLOR_ATTACHMENT0){for(let Me=0,Ye=le.length;Me<Ye;Me++)Q[Me]=i.COLOR_ATTACHMENT0+Me;Q.length=le.length,he=!0}}else Q[0]!==i.BACK&&(Q[0]=i.BACK,he=!0);if(he)if(t.isWebGL2)i.drawBuffers(Q);else if(e.has("WEBGL_draw_buffers")===!0)e.get("WEBGL_draw_buffers").drawBuffersWEBGL(Q);else throw new Error("THREE.WebGLState: Usage of gl.drawBuffers() require WebGL2 or WEBGL_draw_buffers extension")}function Ge(O){return u!==O?(i.useProgram(O),u=O,!0):!1}let xe={[Bn]:i.FUNC_ADD,[hc]:i.FUNC_SUBTRACT,[uc]:i.FUNC_REVERSE_SUBTRACT};if(n)xe[Do]=i.MIN,xe[Vo]=i.MAX;else{let O=e.get("EXT_blend_minmax");O!==null&&(xe[Do]=O.MIN_EXT,xe[Vo]=O.MAX_EXT)}let Ie={[fc]:i.ZERO,[dc]:i.ONE,[pc]:i.SRC_COLOR,[Cr]:i.SRC_ALPHA,[Ac]:i.SRC_ALPHA_SATURATE,[vc]:i.DST_COLOR,[gc]:i.DST_ALPHA,[mc]:i.ONE_MINUS_SRC_COLOR,[Rr]:i.ONE_MINUS_SRC_ALPHA,[yc]:i.ONE_MINUS_DST_COLOR,[xc]:i.ONE_MINUS_DST_ALPHA,[_c]:i.CONSTANT_COLOR,[Mc]:i.ONE_MINUS_CONSTANT_COLOR,[Sc]:i.CONSTANT_ALPHA,[Ec]:i.ONE_MINUS_CONSTANT_ALPHA};function be(O,pe,Q,he,le,Me,Ye,at,_t,Je){if(O===yn){f===!0&&(me(i.BLEND),f=!1);return}if(f===!1&&(se(i.BLEND),f=!0),O!==cc){if(O!==M||Je!==_){if((y!==Bn||C!==Bn)&&(i.blendEquation(i.FUNC_ADD),y=Bn,C=Bn),Je)switch(O){case An:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Po:i.blendFunc(i.ONE,i.ONE);break;case Io:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Lo:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case An:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Po:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Io:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Lo:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}b=null,L=null,w=null,D=null,I.set(0,0,0),v=0,M=O,_=Je}return}le=le||pe,Me=Me||Q,Ye=Ye||he,(pe!==y||le!==C)&&(i.blendEquationSeparate(xe[pe],xe[le]),y=pe,C=le),(Q!==b||he!==L||Me!==w||Ye!==D)&&(i.blendFuncSeparate(Ie[Q],Ie[he],Ie[Me],Ie[Ye]),b=Q,L=he,w=Me,D=Ye),(at.equals(I)===!1||_t!==v)&&(i.blendColor(at.r,at.g,at.b,_t),I.copy(at),v=_t),M=O,_=!1}function De(O,pe){O.side===gt?me(i.CULL_FACE):se(i.CULL_FACE);let Q=O.side===Rt;pe&&(Q=!Q),Re(Q),O.blending===An&&O.transparent===!1?be(yn):be(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),l.setFunc(O.depthFunc),l.setTest(O.depthTest),l.setMask(O.depthWrite),o.setMask(O.colorWrite);let he=O.stencilWrite;c.setTest(he),he&&(c.setMask(O.stencilWriteMask),c.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),c.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),T(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?se(i.SAMPLE_ALPHA_TO_COVERAGE):me(i.SAMPLE_ALPHA_TO_COVERAGE)}function Re(O){W!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),W=O)}function Pe(O){O!==oc?(se(i.CULL_FACE),O!==R&&(O===Ro?i.cullFace(i.BACK):O===ac?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):me(i.CULL_FACE),R=O}function Qe(O){O!==S&&(H&&i.lineWidth(O),S=O)}function T(O,pe,Q){O?(se(i.POLYGON_OFFSET_FILL),(B!==pe||P!==Q)&&(i.polygonOffset(pe,Q),B=pe,P=Q)):me(i.POLYGON_OFFSET_FILL)}function g(O){O?se(i.SCISSOR_TEST):me(i.SCISSOR_TEST)}function U(O){O===void 0&&(O=i.TEXTURE0+V-1),ne!==O&&(i.activeTexture(O),ne=O)}function k(O,pe,Q){Q===void 0&&(ne===null?Q=i.TEXTURE0+V-1:Q=ne);let he=re[Q];he===void 0&&(he={type:void 0,texture:void 0},re[Q]=he),(he.type!==O||he.texture!==pe)&&(ne!==Q&&(i.activeTexture(Q),ne=Q),i.bindTexture(O,pe||X[O]),he.type=O,he.texture=pe)}function ee(){let O=re[ne];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function J(){try{i.compressedTexImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ye(){try{i.compressedTexImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ve(){try{i.texSubImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function oe(){try{i.texSubImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ce(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ee(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ae(){try{i.texStorage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Se(){try{i.texStorage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function we(){try{i.texImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ae(){try{i.texImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function _e(O){$.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),$.copy(O))}function Te(O){te.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),te.copy(O))}function We(O,pe){let Q=p.get(pe);Q===void 0&&(Q=new WeakMap,p.set(pe,Q));let he=Q.get(O);he===void 0&&(he=i.getUniformBlockIndex(pe,O.name),Q.set(O,he))}function Ue(O,pe){let he=p.get(pe).get(O);h.get(pe)!==he&&(i.uniformBlockBinding(pe,he,O.__bindingPointIndex),h.set(pe,he))}function Ke(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},ne=null,re={},m={},x=new WeakMap,A=[],u=null,f=!1,M=null,y=null,b=null,L=null,C=null,w=null,D=null,I=new Ne(0,0,0),v=0,_=!1,W=null,R=null,S=null,B=null,P=null,$.set(0,0,i.canvas.width,i.canvas.height),te.set(0,0,i.canvas.width,i.canvas.height),o.reset(),l.reset(),c.reset()}return{buffers:{color:o,depth:l,stencil:c},enable:se,disable:me,bindFramebuffer:ue,drawBuffers:F,useProgram:Ge,setBlending:be,setMaterial:De,setFlipSided:Re,setCullFace:Pe,setLineWidth:Qe,setPolygonOffset:T,setScissorTest:g,activeTexture:U,bindTexture:k,unbindTexture:ee,compressedTexImage2D:J,compressedTexImage3D:ye,texImage2D:we,texImage3D:Ae,updateUBOMapping:We,uniformBlockBinding:Ue,texStorage2D:ae,texStorage3D:Se,texSubImage2D:ve,texSubImage3D:oe,compressedTexSubImage2D:ce,compressedTexSubImage3D:Ee,scissor:_e,viewport:Te,reset:Ke}}function jp(i,e,t,n,s,r,a){let o=s.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Be,p=new WeakMap,d,m=new WeakMap,x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(T){}function A(T,g){return x?new OffscreenCanvas(T,g):Ms("canvas")}function u(T,g,U,k){let ee=1,J=Qe(T);if((J.width>k||J.height>k)&&(ee=k/Math.max(J.width,J.height)),ee<1||g===!0)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let ye=g?Nr:Math.floor,ve=ye(ee*J.width),oe=ye(ee*J.height);d===void 0&&(d=A(ve,oe));let ce=U?A(ve,oe):d;return ce.width=ve,ce.height=oe,ce.getContext("2d").drawImage(T,0,0,ve,oe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+ve+"x"+oe+")."),ce}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),T;return T}function f(T){let g=Qe(T);return da(g.width)&&da(g.height)}function M(T){return o?!1:T.wrapS!==Ct||T.wrapT!==Ct||T.minFilter!==St&&T.minFilter!==mt}function y(T,g){return T.generateMipmaps&&g&&T.minFilter!==St&&T.minFilter!==mt}function b(T){i.generateMipmap(T)}function L(T,g,U,k,ee=!1){if(o===!1)return g;if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let J=g;if(g===i.RED&&(U===i.FLOAT&&(J=i.R32F),U===i.HALF_FLOAT&&(J=i.R16F),U===i.UNSIGNED_BYTE&&(J=i.R8)),g===i.RED_INTEGER&&(U===i.UNSIGNED_BYTE&&(J=i.R8UI),U===i.UNSIGNED_SHORT&&(J=i.R16UI),U===i.UNSIGNED_INT&&(J=i.R32UI),U===i.BYTE&&(J=i.R8I),U===i.SHORT&&(J=i.R16I),U===i.INT&&(J=i.R32I)),g===i.RG&&(U===i.FLOAT&&(J=i.RG32F),U===i.HALF_FLOAT&&(J=i.RG16F),U===i.UNSIGNED_BYTE&&(J=i.RG8)),g===i.RG_INTEGER&&(U===i.UNSIGNED_BYTE&&(J=i.RG8UI),U===i.UNSIGNED_SHORT&&(J=i.RG16UI),U===i.UNSIGNED_INT&&(J=i.RG32UI),U===i.BYTE&&(J=i.RG8I),U===i.SHORT&&(J=i.RG16I),U===i.INT&&(J=i.RG32I)),g===i.RGBA){let ye=ee?vs:Ze.getTransfer(k);U===i.FLOAT&&(J=i.RGBA32F),U===i.HALF_FLOAT&&(J=i.RGBA16F),U===i.UNSIGNED_BYTE&&(J=ye===tt?i.SRGB8_ALPHA8:i.RGBA8),U===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),U===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function C(T,g,U){return y(T,U)===!0||T.isFramebufferTexture&&T.minFilter!==St&&T.minFilter!==mt?Math.log2(Math.max(g.width,g.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?g.mipmaps.length:1}function w(T){return T===St||T===Uo||T===Ci?i.NEAREST:i.LINEAR}function D(T){let g=T.target;g.removeEventListener("dispose",D),v(g),g.isVideoTexture&&p.delete(g)}function I(T){let g=T.target;g.removeEventListener("dispose",I),W(g)}function v(T){let g=n.get(T);if(g.__webglInit===void 0)return;let U=T.source,k=m.get(U);if(k){let ee=k[g.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&_(T),Object.keys(k).length===0&&m.delete(U)}n.remove(T)}function _(T){let g=n.get(T);i.deleteTexture(g.__webglTexture);let U=T.source,k=m.get(U);delete k[g.__cacheKey],a.memory.textures--}function W(T){let g=n.get(T);if(T.depthTexture&&T.depthTexture.dispose(),T.isWebGLCubeRenderTarget)for(let k=0;k<6;k++){if(Array.isArray(g.__webglFramebuffer[k]))for(let ee=0;ee<g.__webglFramebuffer[k].length;ee++)i.deleteFramebuffer(g.__webglFramebuffer[k][ee]);else i.deleteFramebuffer(g.__webglFramebuffer[k]);g.__webglDepthbuffer&&i.deleteRenderbuffer(g.__webglDepthbuffer[k])}else{if(Array.isArray(g.__webglFramebuffer))for(let k=0;k<g.__webglFramebuffer.length;k++)i.deleteFramebuffer(g.__webglFramebuffer[k]);else i.deleteFramebuffer(g.__webglFramebuffer);if(g.__webglDepthbuffer&&i.deleteRenderbuffer(g.__webglDepthbuffer),g.__webglMultisampledFramebuffer&&i.deleteFramebuffer(g.__webglMultisampledFramebuffer),g.__webglColorRenderbuffer)for(let k=0;k<g.__webglColorRenderbuffer.length;k++)g.__webglColorRenderbuffer[k]&&i.deleteRenderbuffer(g.__webglColorRenderbuffer[k]);g.__webglDepthRenderbuffer&&i.deleteRenderbuffer(g.__webglDepthRenderbuffer)}let U=T.textures;for(let k=0,ee=U.length;k<ee;k++){let J=n.get(U[k]);J.__webglTexture&&(i.deleteTexture(J.__webglTexture),a.memory.textures--),n.remove(U[k])}n.remove(T)}let R=0;function S(){R=0}function B(){let T=R;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),R+=1,T}function P(T){let g=[];return g.push(T.wrapS),g.push(T.wrapT),g.push(T.wrapR||0),g.push(T.magFilter),g.push(T.minFilter),g.push(T.anisotropy),g.push(T.internalFormat),g.push(T.format),g.push(T.type),g.push(T.generateMipmaps),g.push(T.premultiplyAlpha),g.push(T.flipY),g.push(T.unpackAlignment),g.push(T.colorSpace),g.join()}function V(T,g){let U=n.get(T);if(T.isVideoTexture&&Re(T),T.isRenderTargetTexture===!1&&T.version>0&&U.__version!==T.version){let k=T.image;if(k===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(k.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{te(U,T,g);return}}t.bindTexture(i.TEXTURE_2D,U.__webglTexture,i.TEXTURE0+g)}function H(T,g){let U=n.get(T);if(T.version>0&&U.__version!==T.version){te(U,T,g);return}t.bindTexture(i.TEXTURE_2D_ARRAY,U.__webglTexture,i.TEXTURE0+g)}function z(T,g){let U=n.get(T);if(T.version>0&&U.__version!==T.version){te(U,T,g);return}t.bindTexture(i.TEXTURE_3D,U.__webglTexture,i.TEXTURE0+g)}function j(T,g){let U=n.get(T);if(T.version>0&&U.__version!==T.version){ie(U,T,g);return}t.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+g)}let ne={[Lr]:i.REPEAT,[Ct]:i.CLAMP_TO_EDGE,[Dr]:i.MIRRORED_REPEAT},re={[St]:i.NEAREST,[Uo]:i.NEAREST_MIPMAP_NEAREST,[Ci]:i.NEAREST_MIPMAP_LINEAR,[mt]:i.LINEAR,[Js]:i.LINEAR_MIPMAP_NEAREST,[zn]:i.LINEAR_MIPMAP_LINEAR},de={[$c]:i.NEVER,[rh]:i.ALWAYS,[eh]:i.LESS,[dl]:i.LEQUAL,[th]:i.EQUAL,[sh]:i.GEQUAL,[nh]:i.GREATER,[ih]:i.NOTEQUAL};function G(T,g,U){if(g.type===on&&e.has("OES_texture_float_linear")===!1&&(g.magFilter===mt||g.magFilter===Js||g.magFilter===Ci||g.magFilter===zn||g.minFilter===mt||g.minFilter===Js||g.minFilter===Ci||g.minFilter===zn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),U?(i.texParameteri(T,i.TEXTURE_WRAP_S,ne[g.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,ne[g.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,ne[g.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,re[g.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,re[g.minFilter])):(i.texParameteri(T,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(T,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(g.wrapS!==Ct||g.wrapT!==Ct)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(T,i.TEXTURE_MAG_FILTER,w(g.magFilter)),i.texParameteri(T,i.TEXTURE_MIN_FILTER,w(g.minFilter)),g.minFilter!==St&&g.minFilter!==mt&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),g.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,de[g.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(g.magFilter===St||g.minFilter!==Ci&&g.minFilter!==zn||g.type===on&&e.has("OES_texture_float_linear")===!1||o===!1&&g.type===Ui&&e.has("OES_texture_half_float_linear")===!1)return;if(g.anisotropy>1||n.get(g).__currentAnisotropy){let k=e.get("EXT_texture_filter_anisotropic");i.texParameterf(T,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(g.anisotropy,s.getMaxAnisotropy())),n.get(g).__currentAnisotropy=g.anisotropy}}}function $(T,g){let U=!1;T.__webglInit===void 0&&(T.__webglInit=!0,g.addEventListener("dispose",D));let k=g.source,ee=m.get(k);ee===void 0&&(ee={},m.set(k,ee));let J=P(g);if(J!==T.__cacheKey){ee[J]===void 0&&(ee[J]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,U=!0),ee[J].usedTimes++;let ye=ee[T.__cacheKey];ye!==void 0&&(ee[T.__cacheKey].usedTimes--,ye.usedTimes===0&&_(g)),T.__cacheKey=J,T.__webglTexture=ee[J].texture}return U}function te(T,g,U){let k=i.TEXTURE_2D;(g.isDataArrayTexture||g.isCompressedArrayTexture)&&(k=i.TEXTURE_2D_ARRAY),g.isData3DTexture&&(k=i.TEXTURE_3D);let ee=$(T,g),J=g.source;t.bindTexture(k,T.__webglTexture,i.TEXTURE0+U);let ye=n.get(J);if(J.version!==ye.__version||ee===!0){t.activeTexture(i.TEXTURE0+U);let ve=Ze.getPrimaries(Ze.workingColorSpace),oe=g.colorSpace===Zt?null:Ze.getPrimaries(g.colorSpace),ce=g.colorSpace===Zt||ve===oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,g.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,g.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce);let Ee=M(g)&&f(g.image)===!1,ae=u(g.image,Ee,!1,s.maxTextureSize);ae=Pe(g,ae);let Se=f(ae)||o,we=r.convert(g.format,g.colorSpace),Ae=r.convert(g.type),_e=L(g.internalFormat,we,Ae,g.colorSpace,g.isVideoTexture);G(k,g,Se);let Te,We=g.mipmaps,Ue=o&&g.isVideoTexture!==!0&&_e!==fl,Ke=ye.__version===void 0||ee===!0,O=J.dataReady,pe=C(g,ae,Se);if(g.isDepthTexture)_e=i.DEPTH_COMPONENT,o?g.type===on?_e=i.DEPTH_COMPONENT32F:g.type===xn?_e=i.DEPTH_COMPONENT24:g.type===kn?_e=i.DEPTH24_STENCIL8:_e=i.DEPTH_COMPONENT16:g.type===on&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),g.format===Hn&&_e===i.DEPTH_COMPONENT&&g.type!==mo&&g.type!==xn&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),g.type=xn,Ae=r.convert(g.type)),g.format===Ai&&_e===i.DEPTH_COMPONENT&&(_e=i.DEPTH_STENCIL,g.type!==kn&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),g.type=kn,Ae=r.convert(g.type))),Ke&&(Ue?t.texStorage2D(i.TEXTURE_2D,1,_e,ae.width,ae.height):t.texImage2D(i.TEXTURE_2D,0,_e,ae.width,ae.height,0,we,Ae,null));else if(g.isDataTexture)if(We.length>0&&Se){Ue&&Ke&&t.texStorage2D(i.TEXTURE_2D,pe,_e,We[0].width,We[0].height);for(let Q=0,he=We.length;Q<he;Q++)Te=We[Q],Ue?O&&t.texSubImage2D(i.TEXTURE_2D,Q,0,0,Te.width,Te.height,we,Ae,Te.data):t.texImage2D(i.TEXTURE_2D,Q,_e,Te.width,Te.height,0,we,Ae,Te.data);g.generateMipmaps=!1}else Ue?(Ke&&t.texStorage2D(i.TEXTURE_2D,pe,_e,ae.width,ae.height),O&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ae.width,ae.height,we,Ae,ae.data)):t.texImage2D(i.TEXTURE_2D,0,_e,ae.width,ae.height,0,we,Ae,ae.data);else if(g.isCompressedTexture)if(g.isCompressedArrayTexture){Ue&&Ke&&t.texStorage3D(i.TEXTURE_2D_ARRAY,pe,_e,We[0].width,We[0].height,ae.depth);for(let Q=0,he=We.length;Q<he;Q++)Te=We[Q],g.format!==Xt?we!==null?Ue?O&&t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,Te.width,Te.height,ae.depth,we,Te.data,0,0):t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Q,_e,Te.width,Te.height,ae.depth,0,Te.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ue?O&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,Te.width,Te.height,ae.depth,we,Ae,Te.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Q,_e,Te.width,Te.height,ae.depth,0,we,Ae,Te.data)}else{Ue&&Ke&&t.texStorage2D(i.TEXTURE_2D,pe,_e,We[0].width,We[0].height);for(let Q=0,he=We.length;Q<he;Q++)Te=We[Q],g.format!==Xt?we!==null?Ue?O&&t.compressedTexSubImage2D(i.TEXTURE_2D,Q,0,0,Te.width,Te.height,we,Te.data):t.compressedTexImage2D(i.TEXTURE_2D,Q,_e,Te.width,Te.height,0,Te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ue?O&&t.texSubImage2D(i.TEXTURE_2D,Q,0,0,Te.width,Te.height,we,Ae,Te.data):t.texImage2D(i.TEXTURE_2D,Q,_e,Te.width,Te.height,0,we,Ae,Te.data)}else if(g.isDataArrayTexture)Ue?(Ke&&t.texStorage3D(i.TEXTURE_2D_ARRAY,pe,_e,ae.width,ae.height,ae.depth),O&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,we,Ae,ae.data)):t.texImage3D(i.TEXTURE_2D_ARRAY,0,_e,ae.width,ae.height,ae.depth,0,we,Ae,ae.data);else if(g.isData3DTexture)Ue?(Ke&&t.texStorage3D(i.TEXTURE_3D,pe,_e,ae.width,ae.height,ae.depth),O&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,we,Ae,ae.data)):t.texImage3D(i.TEXTURE_3D,0,_e,ae.width,ae.height,ae.depth,0,we,Ae,ae.data);else if(g.isFramebufferTexture){if(Ke)if(Ue)t.texStorage2D(i.TEXTURE_2D,pe,_e,ae.width,ae.height);else{let Q=ae.width,he=ae.height;for(let le=0;le<pe;le++)t.texImage2D(i.TEXTURE_2D,le,_e,Q,he,0,we,Ae,null),Q>>=1,he>>=1}}else if(We.length>0&&Se){if(Ue&&Ke){let Q=Qe(We[0]);t.texStorage2D(i.TEXTURE_2D,pe,_e,Q.width,Q.height)}for(let Q=0,he=We.length;Q<he;Q++)Te=We[Q],Ue?O&&t.texSubImage2D(i.TEXTURE_2D,Q,0,0,we,Ae,Te):t.texImage2D(i.TEXTURE_2D,Q,_e,we,Ae,Te);g.generateMipmaps=!1}else if(Ue){if(Ke){let Q=Qe(ae);t.texStorage2D(i.TEXTURE_2D,pe,_e,Q.width,Q.height)}O&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,we,Ae,ae)}else t.texImage2D(i.TEXTURE_2D,0,_e,we,Ae,ae);y(g,Se)&&b(k),ye.__version=J.version,g.onUpdate&&g.onUpdate(g)}T.__version=g.version}function ie(T,g,U){if(g.image.length!==6)return;let k=$(T,g),ee=g.source;t.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+U);let J=n.get(ee);if(ee.version!==J.__version||k===!0){t.activeTexture(i.TEXTURE0+U);let ye=Ze.getPrimaries(Ze.workingColorSpace),ve=g.colorSpace===Zt?null:Ze.getPrimaries(g.colorSpace),oe=g.colorSpace===Zt||ye===ve?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,g.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,g.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);let ce=g.isCompressedTexture||g.image[0].isCompressedTexture,Ee=g.image[0]&&g.image[0].isDataTexture,ae=[];for(let Q=0;Q<6;Q++)!ce&&!Ee?ae[Q]=u(g.image[Q],!1,!0,s.maxCubemapSize):ae[Q]=Ee?g.image[Q].image:g.image[Q],ae[Q]=Pe(g,ae[Q]);let Se=ae[0],we=f(Se)||o,Ae=r.convert(g.format,g.colorSpace),_e=r.convert(g.type),Te=L(g.internalFormat,Ae,_e,g.colorSpace),We=o&&g.isVideoTexture!==!0,Ue=J.__version===void 0||k===!0,Ke=ee.dataReady,O=C(g,Se,we);G(i.TEXTURE_CUBE_MAP,g,we);let pe;if(ce){We&&Ue&&t.texStorage2D(i.TEXTURE_CUBE_MAP,O,Te,Se.width,Se.height);for(let Q=0;Q<6;Q++){pe=ae[Q].mipmaps;for(let he=0;he<pe.length;he++){let le=pe[he];g.format!==Xt?Ae!==null?We?Ke&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,he,0,0,le.width,le.height,Ae,le.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,he,Te,le.width,le.height,0,le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):We?Ke&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,he,0,0,le.width,le.height,Ae,_e,le.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,he,Te,le.width,le.height,0,Ae,_e,le.data)}}}else{if(pe=g.mipmaps,We&&Ue){pe.length>0&&O++;let Q=Qe(ae[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,O,Te,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(Ee){We?Ke&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,ae[Q].width,ae[Q].height,Ae,_e,ae[Q].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Te,ae[Q].width,ae[Q].height,0,Ae,_e,ae[Q].data);for(let he=0;he<pe.length;he++){let Me=pe[he].image[Q].image;We?Ke&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,he+1,0,0,Me.width,Me.height,Ae,_e,Me.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,he+1,Te,Me.width,Me.height,0,Ae,_e,Me.data)}}else{We?Ke&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Ae,_e,ae[Q]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Te,Ae,_e,ae[Q]);for(let he=0;he<pe.length;he++){let le=pe[he];We?Ke&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,he+1,0,0,Ae,_e,le.image[Q]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,he+1,Te,Ae,_e,le.image[Q])}}}y(g,we)&&b(i.TEXTURE_CUBE_MAP),J.__version=ee.version,g.onUpdate&&g.onUpdate(g)}T.__version=g.version}function X(T,g,U,k,ee,J){let ye=r.convert(U.format,U.colorSpace),ve=r.convert(U.type),oe=L(U.internalFormat,ye,ve,U.colorSpace);if(!n.get(g).__hasExternalTextures){let Ee=Math.max(1,g.width>>J),ae=Math.max(1,g.height>>J);ee===i.TEXTURE_3D||ee===i.TEXTURE_2D_ARRAY?t.texImage3D(ee,J,oe,Ee,ae,g.depth,0,ye,ve,null):t.texImage2D(ee,J,oe,Ee,ae,0,ye,ve,null)}t.bindFramebuffer(i.FRAMEBUFFER,T),De(g)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,k,ee,n.get(U).__webglTexture,0,be(g)):(ee===i.TEXTURE_2D||ee>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,k,ee,n.get(U).__webglTexture,J),t.bindFramebuffer(i.FRAMEBUFFER,null)}function se(T,g,U){if(i.bindRenderbuffer(i.RENDERBUFFER,T),g.depthBuffer&&!g.stencilBuffer){let k=o===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(U||De(g)){let ee=g.depthTexture;ee&&ee.isDepthTexture&&(ee.type===on?k=i.DEPTH_COMPONENT32F:ee.type===xn&&(k=i.DEPTH_COMPONENT24));let J=be(g);De(g)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,J,k,g.width,g.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,J,k,g.width,g.height)}else i.renderbufferStorage(i.RENDERBUFFER,k,g.width,g.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,T)}else if(g.depthBuffer&&g.stencilBuffer){let k=be(g);U&&De(g)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,k,i.DEPTH24_STENCIL8,g.width,g.height):De(g)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,k,i.DEPTH24_STENCIL8,g.width,g.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,g.width,g.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,T)}else{let k=g.textures;for(let ee=0;ee<k.length;ee++){let J=k[ee],ye=r.convert(J.format,J.colorSpace),ve=r.convert(J.type),oe=L(J.internalFormat,ye,ve,J.colorSpace),ce=be(g);U&&De(g)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ce,oe,g.width,g.height):De(g)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ce,oe,g.width,g.height):i.renderbufferStorage(i.RENDERBUFFER,oe,g.width,g.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function me(T,g){if(g&&g.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,T),!(g.depthTexture&&g.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(g.depthTexture).__webglTexture||g.depthTexture.image.width!==g.width||g.depthTexture.image.height!==g.height)&&(g.depthTexture.image.width=g.width,g.depthTexture.image.height=g.height,g.depthTexture.needsUpdate=!0),V(g.depthTexture,0);let k=n.get(g.depthTexture).__webglTexture,ee=be(g);if(g.depthTexture.format===Hn)De(g)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,k,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,k,0);else if(g.depthTexture.format===Ai)De(g)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,k,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,k,0);else throw new Error("Unknown depthTexture format")}function ue(T){let g=n.get(T),U=T.isWebGLCubeRenderTarget===!0;if(T.depthTexture&&!g.__autoAllocateDepthBuffer){if(U)throw new Error("target.depthTexture not supported in Cube render targets");me(g.__webglFramebuffer,T)}else if(U){g.__webglDepthbuffer=[];for(let k=0;k<6;k++)t.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer[k]),g.__webglDepthbuffer[k]=i.createRenderbuffer(),se(g.__webglDepthbuffer[k],T,!1)}else t.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer),g.__webglDepthbuffer=i.createRenderbuffer(),se(g.__webglDepthbuffer,T,!1);t.bindFramebuffer(i.FRAMEBUFFER,null)}function F(T,g,U){let k=n.get(T);g!==void 0&&X(k.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),U!==void 0&&ue(T)}function Ge(T){let g=T.texture,U=n.get(T),k=n.get(g);T.addEventListener("dispose",I);let ee=T.textures,J=T.isWebGLCubeRenderTarget===!0,ye=ee.length>1,ve=f(T)||o;if(ye||(k.__webglTexture===void 0&&(k.__webglTexture=i.createTexture()),k.__version=g.version,a.memory.textures++),J){U.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(o&&g.mipmaps&&g.mipmaps.length>0){U.__webglFramebuffer[oe]=[];for(let ce=0;ce<g.mipmaps.length;ce++)U.__webglFramebuffer[oe][ce]=i.createFramebuffer()}else U.__webglFramebuffer[oe]=i.createFramebuffer()}else{if(o&&g.mipmaps&&g.mipmaps.length>0){U.__webglFramebuffer=[];for(let oe=0;oe<g.mipmaps.length;oe++)U.__webglFramebuffer[oe]=i.createFramebuffer()}else U.__webglFramebuffer=i.createFramebuffer();if(ye)if(s.drawBuffers)for(let oe=0,ce=ee.length;oe<ce;oe++){let Ee=n.get(ee[oe]);Ee.__webglTexture===void 0&&(Ee.__webglTexture=i.createTexture(),a.memory.textures++)}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&T.samples>0&&De(T)===!1){U.__webglMultisampledFramebuffer=i.createFramebuffer(),U.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let oe=0;oe<ee.length;oe++){let ce=ee[oe];U.__webglColorRenderbuffer[oe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,U.__webglColorRenderbuffer[oe]);let Ee=r.convert(ce.format,ce.colorSpace),ae=r.convert(ce.type),Se=L(ce.internalFormat,Ee,ae,ce.colorSpace,T.isXRRenderTarget===!0),we=be(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,we,Se,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,U.__webglColorRenderbuffer[oe])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(U.__webglDepthRenderbuffer=i.createRenderbuffer(),se(U.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(J){t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture),G(i.TEXTURE_CUBE_MAP,g,ve);for(let oe=0;oe<6;oe++)if(o&&g.mipmaps&&g.mipmaps.length>0)for(let ce=0;ce<g.mipmaps.length;ce++)X(U.__webglFramebuffer[oe][ce],T,g,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ce);else X(U.__webglFramebuffer[oe],T,g,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);y(g,ve)&&b(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ye){for(let oe=0,ce=ee.length;oe<ce;oe++){let Ee=ee[oe],ae=n.get(Ee);t.bindTexture(i.TEXTURE_2D,ae.__webglTexture),G(i.TEXTURE_2D,Ee,ve),X(U.__webglFramebuffer,T,Ee,i.COLOR_ATTACHMENT0+oe,i.TEXTURE_2D,0),y(Ee,ve)&&b(i.TEXTURE_2D)}t.unbindTexture()}else{let oe=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(o?oe=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(oe,k.__webglTexture),G(oe,g,ve),o&&g.mipmaps&&g.mipmaps.length>0)for(let ce=0;ce<g.mipmaps.length;ce++)X(U.__webglFramebuffer[ce],T,g,i.COLOR_ATTACHMENT0,oe,ce);else X(U.__webglFramebuffer,T,g,i.COLOR_ATTACHMENT0,oe,0);y(g,ve)&&b(oe),t.unbindTexture()}T.depthBuffer&&ue(T)}function xe(T){let g=f(T)||o,U=T.textures;for(let k=0,ee=U.length;k<ee;k++){let J=U[k];if(y(J,g)){let ye=T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,ve=n.get(J).__webglTexture;t.bindTexture(ye,ve),b(ye),t.unbindTexture()}}}function Ie(T){if(o&&T.samples>0&&De(T)===!1){let g=T.textures,U=T.width,k=T.height,ee=i.COLOR_BUFFER_BIT,J=[],ye=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=n.get(T),oe=g.length>1;if(oe)for(let ce=0;ce<g.length;ce++)t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let ce=0;ce<g.length;ce++){J.push(i.COLOR_ATTACHMENT0+ce),T.depthBuffer&&J.push(ye);let Ee=ve.__ignoreDepthValues!==void 0?ve.__ignoreDepthValues:!1;if(Ee===!1&&(T.depthBuffer&&(ee|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&(ee|=i.STENCIL_BUFFER_BIT)),oe&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ve.__webglColorRenderbuffer[ce]),Ee===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[ye]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[ye])),oe){let ae=n.get(g[ce]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ae,0)}i.blitFramebuffer(0,0,U,k,0,0,U,k,ee,i.NEAREST),c&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,J)}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),oe)for(let ce=0;ce<g.length;ce++){t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,ve.__webglColorRenderbuffer[ce]);let Ee=n.get(g[ce]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.TEXTURE_2D,Ee,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}}function be(T){return Math.min(s.maxSamples,T.samples)}function De(T){let g=n.get(T);return o&&T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&g.__useRenderToTexture!==!1}function Re(T){let g=a.render.frame;p.get(T)!==g&&(p.set(T,g),T.update())}function Pe(T,g){let U=T.colorSpace,k=T.format,ee=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||T.format===Vr||U!==bn&&U!==Zt&&(Ze.getTransfer(U)===tt?o===!1?e.has("EXT_sRGB")===!0&&k===Xt?(T.format=Vr,T.minFilter=mt,T.generateMipmaps=!1):g=Ss.sRGBToLinear(g):(k!==Xt||ee!==Mn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",U)),g}function Qe(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(h.width=T.naturalWidth||T.width,h.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(h.width=T.displayWidth,h.height=T.displayHeight):(h.width=T.width,h.height=T.height),h}this.allocateTextureUnit=B,this.resetTextureUnits=S,this.setTexture2D=V,this.setTexture2DArray=H,this.setTexture3D=z,this.setTextureCube=j,this.rebindTextures=F,this.setupRenderTarget=Ge,this.updateRenderTargetMipmap=xe,this.updateMultisampleRenderTarget=Ie,this.setupDepthRenderbuffer=ue,this.setupFrameBufferTexture=X,this.useMultisampledRTT=De}function $p(i,e,t){let n=t.isWebGL2;function s(r,a=Zt){let o,l=Ze.getTransfer(a);if(r===Mn)return i.UNSIGNED_BYTE;if(r===al)return i.UNSIGNED_SHORT_4_4_4_4;if(r===ll)return i.UNSIGNED_SHORT_5_5_5_1;if(r===kc)return i.BYTE;if(r===Hc)return i.SHORT;if(r===mo)return i.UNSIGNED_SHORT;if(r===ol)return i.INT;if(r===xn)return i.UNSIGNED_INT;if(r===on)return i.FLOAT;if(r===Ui)return n?i.HALF_FLOAT:(o=e.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===qc)return i.ALPHA;if(r===Xt)return i.RGBA;if(r===Gc)return i.LUMINANCE;if(r===Wc)return i.LUMINANCE_ALPHA;if(r===Hn)return i.DEPTH_COMPONENT;if(r===Ai)return i.DEPTH_STENCIL;if(r===Vr)return o=e.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===Yc)return i.RED;if(r===cl)return i.RED_INTEGER;if(r===Xc)return i.RG;if(r===hl)return i.RG_INTEGER;if(r===ul)return i.RGBA_INTEGER;if(r===Zs||r===Ks||r===js||r===$s)if(l===tt)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===Zs)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Ks)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===js)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===$s)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===Zs)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Ks)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===js)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===$s)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===No||r===Fo||r===Bo||r===Oo)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===No)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Fo)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Bo)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Oo)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===fl)return o=e.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===zo||r===ko)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(r===zo)return l===tt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===ko)return l===tt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Ho||r===qo||r===Go||r===Wo||r===Yo||r===Xo||r===Qo||r===Jo||r===Zo||r===Ko||r===jo||r===$o||r===ea||r===ta)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(r===Ho)return l===tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===qo)return l===tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Go)return l===tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Wo)return l===tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Yo)return l===tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Xo)return l===tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Qo)return l===tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Jo)return l===tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Zo)return l===tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Ko)return l===tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===jo)return l===tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===$o)return l===tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===ea)return l===tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===ta)return l===tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===er||r===na||r===ia)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(r===er)return l===tt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===na)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===ia)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Qc||r===sa||r===ra||r===oa)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(r===er)return o.COMPRESSED_RED_RGTC1_EXT;if(r===sa)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===ra)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===oa)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===kn?n?i.UNSIGNED_INT_24_8:(o=e.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}var Zr=class extends Et{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},vn=class extends zt{constructor(){super(),this.isGroup=!0,this.type="Group"}},em={type:"move"},Vi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let A of e.hand.values()){let u=t.getJointPose(A,n),f=this._getHandJoint(c,A);u!==null&&(f.matrix.fromArray(u.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=u.radius),f.visible=u!==null}let h=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],d=h.position.distanceTo(p.position),m=.02,x=.005;c.inputState.pinching&&d>m+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=m-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(em)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new vn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},tm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,nm=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepthEXT = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepthEXT = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Kr=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new Pt,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}render(e,t){if(this.texture!==null){if(this.mesh===null){let n=t.cameras[0].viewport,s=new rt({extensions:{fragDepth:!0},vertexShader:tm,fragmentShader:nm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new je(new Yn(20,20),s)}e.render(this.mesh,t)}}reset(){this.texture=null,this.mesh=null}},jr=class extends Sn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,p=null,d=null,m=null,x=null,A=new Kr,u=t.getContextAttributes(),f=null,M=null,y=[],b=[],L=new Be,C=null,w=new Et;w.layers.enable(1),w.viewport=new xt;let D=new Et;D.layers.enable(2),D.viewport=new xt;let I=[w,D],v=new Zr;v.layers.enable(1),v.layers.enable(2);let _=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let $=y[G];return $===void 0&&($=new Vi,y[G]=$),$.getTargetRaySpace()},this.getControllerGrip=function(G){let $=y[G];return $===void 0&&($=new Vi,y[G]=$),$.getGripSpace()},this.getHand=function(G){let $=y[G];return $===void 0&&($=new Vi,y[G]=$),$.getHandSpace()};function R(G){let $=b.indexOf(G.inputSource);if($===-1)return;let te=y[$];te!==void 0&&(te.update(G.inputSource,G.frame,c||a),te.dispatchEvent({type:G.type,data:G.inputSource}))}function S(){s.removeEventListener("select",R),s.removeEventListener("selectstart",R),s.removeEventListener("selectend",R),s.removeEventListener("squeeze",R),s.removeEventListener("squeezestart",R),s.removeEventListener("squeezeend",R),s.removeEventListener("end",S),s.removeEventListener("inputsourceschange",B);for(let G=0;G<y.length;G++){let $=b[G];$!==null&&(b[G]=null,y[G].disconnect($))}_=null,W=null,A.reset(),e.setRenderTarget(f),m=null,d=null,p=null,s=null,M=null,de.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){o=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return p},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(f=e.getRenderTarget(),s.addEventListener("select",R),s.addEventListener("selectstart",R),s.addEventListener("selectend",R),s.addEventListener("squeeze",R),s.addEventListener("squeezestart",R),s.addEventListener("squeezeend",R),s.addEventListener("end",S),s.addEventListener("inputsourceschange",B),u.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(L),s.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let $={antialias:s.renderState.layers===void 0?u.antialias:!0,alpha:!0,depth:u.depth,stencil:u.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,$),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),M=new ln(m.framebufferWidth,m.framebufferHeight,{format:Xt,type:Mn,colorSpace:e.outputColorSpace,stencilBuffer:u.stencil})}else{let $=null,te=null,ie=null;u.depth&&(ie=u.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,$=u.stencil?Ai:Hn,te=u.stencil?kn:xn);let X={colorFormat:t.RGBA8,depthFormat:ie,scaleFactor:r};p=new XRWebGLBinding(s,t),d=p.createProjectionLayer(X),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new ln(d.textureWidth,d.textureHeight,{format:Xt,type:Mn,depthTexture:new Ds(d.textureWidth,d.textureHeight,te,void 0,void 0,void 0,void 0,void 0,void 0,$),stencilBuffer:u.stencil,colorSpace:e.outputColorSpace,samples:u.antialias?4:0});let se=e.properties.get(M);se.__ignoreDepthValues=d.ignoreDepthValues}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),de.setContext(s),de.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function B(G){for(let $=0;$<G.removed.length;$++){let te=G.removed[$],ie=b.indexOf(te);ie>=0&&(b[ie]=null,y[ie].disconnect(te))}for(let $=0;$<G.added.length;$++){let te=G.added[$],ie=b.indexOf(te);if(ie===-1){for(let se=0;se<y.length;se++)if(se>=b.length){b.push(te),ie=se;break}else if(b[se]===null){b[se]=te,ie=se;break}if(ie===-1)break}let X=y[ie];X&&X.connect(te)}}let P=new N,V=new N;function H(G,$,te){P.setFromMatrixPosition($.matrixWorld),V.setFromMatrixPosition(te.matrixWorld);let ie=P.distanceTo(V),X=$.projectionMatrix.elements,se=te.projectionMatrix.elements,me=X[14]/(X[10]-1),ue=X[14]/(X[10]+1),F=(X[9]+1)/X[5],Ge=(X[9]-1)/X[5],xe=(X[8]-1)/X[0],Ie=(se[8]+1)/se[0],be=me*xe,De=me*Ie,Re=ie/(-xe+Ie),Pe=Re*-xe;$.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(Pe),G.translateZ(Re),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert();let Qe=me+Re,T=ue+Re,g=be-Pe,U=De+(ie-Pe),k=F*ue/T*Qe,ee=Ge*ue/T*Qe;G.projectionMatrix.makePerspective(g,U,k,ee,Qe,T),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}function z(G,$){$===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices($.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;A.texture!==null&&(G.near=A.depthNear,G.far=A.depthFar),v.near=D.near=w.near=G.near,v.far=D.far=w.far=G.far,(_!==v.near||W!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),_=v.near,W=v.far,w.near=_,w.far=W,D.near=_,D.far=W,w.updateProjectionMatrix(),D.updateProjectionMatrix(),G.updateProjectionMatrix());let $=G.parent,te=v.cameras;z(v,$);for(let ie=0;ie<te.length;ie++)z(te[ie],$);te.length===2?H(v,w,D):v.projectionMatrix.copy(w.projectionMatrix),j(G,v,$)};function j(G,$,te){te===null?G.matrix.copy($.matrixWorld):(G.matrix.copy(te.matrixWorld),G.matrix.invert(),G.matrix.multiply($.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy($.projectionMatrix),G.projectionMatrixInverse.copy($.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=Ur*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(d===null&&m===null))return l},this.setFoveation=function(G){l=G,d!==null&&(d.fixedFoveation=G),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=G)},this.hasDepthSensing=function(){return A.texture!==null};let ne=null;function re(G,$){if(h=$.getViewerPose(c||a),x=$,h!==null){let te=h.views;m!==null&&(e.setRenderTargetFramebuffer(M,m.framebuffer),e.setRenderTarget(M));let ie=!1;te.length!==v.cameras.length&&(v.cameras.length=0,ie=!0);for(let se=0;se<te.length;se++){let me=te[se],ue=null;if(m!==null)ue=m.getViewport(me);else{let Ge=p.getViewSubImage(d,me);ue=Ge.viewport,se===0&&(e.setRenderTargetTextures(M,Ge.colorTexture,d.ignoreDepthValues?void 0:Ge.depthStencilTexture),e.setRenderTarget(M))}let F=I[se];F===void 0&&(F=new Et,F.layers.enable(se),F.viewport=new xt,I[se]=F),F.matrix.fromArray(me.transform.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale),F.projectionMatrix.fromArray(me.projectionMatrix),F.projectionMatrixInverse.copy(F.projectionMatrix).invert(),F.viewport.set(ue.x,ue.y,ue.width,ue.height),se===0&&(v.matrix.copy(F.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),ie===!0&&v.cameras.push(F)}let X=s.enabledFeatures;if(X&&X.includes("depth-sensing")){let se=p.getDepthInformation(te[0]);se&&se.isValid&&se.texture&&A.init(e,se,s.renderState)}}for(let te=0;te<y.length;te++){let ie=b[te],X=y[te];ie!==null&&X!==void 0&&X.update(ie,$,c||a)}A.render(e,v),ne&&ne(G,$),$.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:$}),x=null}let de=new xl;de.setAnimationLoop(re),this.setAnimationLoop=function(G){ne=G},this.dispose=function(){}}},Nn=new cn,im=new ht;function sm(i,e){function t(u,f){u.matrixAutoUpdate===!0&&u.updateMatrix(),f.value.copy(u.matrix)}function n(u,f){f.color.getRGB(u.fogColor.value,gl(i)),f.isFog?(u.fogNear.value=f.near,u.fogFar.value=f.far):f.isFogExp2&&(u.fogDensity.value=f.density)}function s(u,f,M,y,b){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(u,f):f.isMeshToonMaterial?(r(u,f),p(u,f)):f.isMeshPhongMaterial?(r(u,f),h(u,f)):f.isMeshStandardMaterial?(r(u,f),d(u,f),f.isMeshPhysicalMaterial&&m(u,f,b)):f.isMeshMatcapMaterial?(r(u,f),x(u,f)):f.isMeshDepthMaterial?r(u,f):f.isMeshDistanceMaterial?(r(u,f),A(u,f)):f.isMeshNormalMaterial?r(u,f):f.isLineBasicMaterial?(a(u,f),f.isLineDashedMaterial&&o(u,f)):f.isPointsMaterial?l(u,f,M,y):f.isSpriteMaterial?c(u,f):f.isShadowMaterial?(u.color.value.copy(f.color),u.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(u,f){u.opacity.value=f.opacity,f.color&&u.diffuse.value.copy(f.color),f.emissive&&u.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(u.map.value=f.map,t(f.map,u.mapTransform)),f.alphaMap&&(u.alphaMap.value=f.alphaMap,t(f.alphaMap,u.alphaMapTransform)),f.bumpMap&&(u.bumpMap.value=f.bumpMap,t(f.bumpMap,u.bumpMapTransform),u.bumpScale.value=f.bumpScale,f.side===Rt&&(u.bumpScale.value*=-1)),f.normalMap&&(u.normalMap.value=f.normalMap,t(f.normalMap,u.normalMapTransform),u.normalScale.value.copy(f.normalScale),f.side===Rt&&u.normalScale.value.negate()),f.displacementMap&&(u.displacementMap.value=f.displacementMap,t(f.displacementMap,u.displacementMapTransform),u.displacementScale.value=f.displacementScale,u.displacementBias.value=f.displacementBias),f.emissiveMap&&(u.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,u.emissiveMapTransform)),f.specularMap&&(u.specularMap.value=f.specularMap,t(f.specularMap,u.specularMapTransform)),f.alphaTest>0&&(u.alphaTest.value=f.alphaTest);let M=e.get(f),y=M.envMap,b=M.envMapRotation;if(y&&(u.envMap.value=y,Nn.copy(b),Nn.x*=-1,Nn.y*=-1,Nn.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Nn.y*=-1,Nn.z*=-1),u.envMapRotation.value.setFromMatrix4(im.makeRotationFromEuler(Nn)),u.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,u.reflectivity.value=f.reflectivity,u.ior.value=f.ior,u.refractionRatio.value=f.refractionRatio),f.lightMap){u.lightMap.value=f.lightMap;let L=i._useLegacyLights===!0?Math.PI:1;u.lightMapIntensity.value=f.lightMapIntensity*L,t(f.lightMap,u.lightMapTransform)}f.aoMap&&(u.aoMap.value=f.aoMap,u.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,u.aoMapTransform))}function a(u,f){u.diffuse.value.copy(f.color),u.opacity.value=f.opacity,f.map&&(u.map.value=f.map,t(f.map,u.mapTransform))}function o(u,f){u.dashSize.value=f.dashSize,u.totalSize.value=f.dashSize+f.gapSize,u.scale.value=f.scale}function l(u,f,M,y){u.diffuse.value.copy(f.color),u.opacity.value=f.opacity,u.size.value=f.size*M,u.scale.value=y*.5,f.map&&(u.map.value=f.map,t(f.map,u.uvTransform)),f.alphaMap&&(u.alphaMap.value=f.alphaMap,t(f.alphaMap,u.alphaMapTransform)),f.alphaTest>0&&(u.alphaTest.value=f.alphaTest)}function c(u,f){u.diffuse.value.copy(f.color),u.opacity.value=f.opacity,u.rotation.value=f.rotation,f.map&&(u.map.value=f.map,t(f.map,u.mapTransform)),f.alphaMap&&(u.alphaMap.value=f.alphaMap,t(f.alphaMap,u.alphaMapTransform)),f.alphaTest>0&&(u.alphaTest.value=f.alphaTest)}function h(u,f){u.specular.value.copy(f.specular),u.shininess.value=Math.max(f.shininess,1e-4)}function p(u,f){f.gradientMap&&(u.gradientMap.value=f.gradientMap)}function d(u,f){u.metalness.value=f.metalness,f.metalnessMap&&(u.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,u.metalnessMapTransform)),u.roughness.value=f.roughness,f.roughnessMap&&(u.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,u.roughnessMapTransform)),e.get(f).envMap&&(u.envMapIntensity.value=f.envMapIntensity)}function m(u,f,M){u.ior.value=f.ior,f.sheen>0&&(u.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),u.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(u.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,u.sheenColorMapTransform)),f.sheenRoughnessMap&&(u.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,u.sheenRoughnessMapTransform))),f.clearcoat>0&&(u.clearcoat.value=f.clearcoat,u.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(u.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,u.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(u.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,u.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(u.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,u.clearcoatNormalMapTransform),u.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Rt&&u.clearcoatNormalScale.value.negate())),f.iridescence>0&&(u.iridescence.value=f.iridescence,u.iridescenceIOR.value=f.iridescenceIOR,u.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],u.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(u.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,u.iridescenceMapTransform)),f.iridescenceThicknessMap&&(u.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,u.iridescenceThicknessMapTransform))),f.transmission>0&&(u.transmission.value=f.transmission,u.transmissionSamplerMap.value=M.texture,u.transmissionSamplerSize.value.set(M.width,M.height),f.transmissionMap&&(u.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,u.transmissionMapTransform)),u.thickness.value=f.thickness,f.thicknessMap&&(u.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,u.thicknessMapTransform)),u.attenuationDistance.value=f.attenuationDistance,u.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(u.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(u.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,u.anisotropyMapTransform))),u.specularIntensity.value=f.specularIntensity,u.specularColor.value.copy(f.specularColor),f.specularColorMap&&(u.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,u.specularColorMapTransform)),f.specularIntensityMap&&(u.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,u.specularIntensityMapTransform))}function x(u,f){f.matcap&&(u.matcap.value=f.matcap)}function A(u,f){let M=e.get(f).light;u.referencePosition.value.setFromMatrixPosition(M.matrixWorld),u.nearDistance.value=M.shadow.camera.near,u.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function rm(i,e,t,n){let s={},r={},a=[],o=t.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(M,y){let b=y.program;n.uniformBlockBinding(M,b)}function c(M,y){let b=s[M.id];b===void 0&&(x(M),b=h(M),s[M.id]=b,M.addEventListener("dispose",u));let L=y.program;n.updateUBOMapping(M,L);let C=e.render.frame;r[M.id]!==C&&(d(M),r[M.id]=C)}function h(M){let y=p();M.__bindingPointIndex=y;let b=i.createBuffer(),L=M.__size,C=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,L,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,b),b}function p(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){let y=s[M.id],b=M.uniforms,L=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let C=0,w=b.length;C<w;C++){let D=Array.isArray(b[C])?b[C]:[b[C]];for(let I=0,v=D.length;I<v;I++){let _=D[I];if(m(_,C,I,L)===!0){let W=_.__offset,R=Array.isArray(_.value)?_.value:[_.value],S=0;for(let B=0;B<R.length;B++){let P=R[B],V=A(P);typeof P=="number"||typeof P=="boolean"?(_.__data[0]=P,i.bufferSubData(i.UNIFORM_BUFFER,W+S,_.__data)):P.isMatrix3?(_.__data[0]=P.elements[0],_.__data[1]=P.elements[1],_.__data[2]=P.elements[2],_.__data[3]=0,_.__data[4]=P.elements[3],_.__data[5]=P.elements[4],_.__data[6]=P.elements[5],_.__data[7]=0,_.__data[8]=P.elements[6],_.__data[9]=P.elements[7],_.__data[10]=P.elements[8],_.__data[11]=0):(P.toArray(_.__data,S),S+=V.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,W,_.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(M,y,b,L){let C=M.value,w=y+"_"+b;if(L[w]===void 0)return typeof C=="number"||typeof C=="boolean"?L[w]=C:L[w]=C.clone(),!0;{let D=L[w];if(typeof C=="number"||typeof C=="boolean"){if(D!==C)return L[w]=C,!0}else if(D.equals(C)===!1)return D.copy(C),!0}return!1}function x(M){let y=M.uniforms,b=0,L=16;for(let w=0,D=y.length;w<D;w++){let I=Array.isArray(y[w])?y[w]:[y[w]];for(let v=0,_=I.length;v<_;v++){let W=I[v],R=Array.isArray(W.value)?W.value:[W.value];for(let S=0,B=R.length;S<B;S++){let P=R[S],V=A(P),H=b%L;H!==0&&L-H<V.boundary&&(b+=L-H),W.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),W.__offset=b,b+=V.storage}}}let C=b%L;return C>0&&(b+=L-C),M.__size=b,M.__cache={},this}function A(M){let y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=48,y.storage=48):M.isMatrix4?(y.boundary=64,y.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),y}function u(M){let y=M.target;y.removeEventListener("dispose",u);let b=a.indexOf(y.__bindingPointIndex);a.splice(b,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function f(){for(let M in s)i.deleteBuffer(s[M]);a=[],s={},r={}}return{bind:l,update:c,dispose:f}}var Bi=class{constructor(e={}){let{canvas:t=ah(),context:n=null,depth:s=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1}=e;this.isWebGLRenderer=!0;let d;n!==null?d=n.getContextAttributes().alpha:d=a;let m=new Uint32Array(4),x=new Int32Array(4),A=null,u=null,f=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Bt,this._useLegacyLights=!1,this.toneMapping=_n,this.toneMappingExposure=1;let y=this,b=!1,L=0,C=0,w=null,D=-1,I=null,v=new xt,_=new xt,W=null,R=new Ne(0),S=0,B=t.width,P=t.height,V=1,H=null,z=null,j=new xt(0,0,B,P),ne=new xt(0,0,B,P),re=!1,de=new Is,G=!1,$=!1,te=null,ie=new ht,X=new Be,se=new N,me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function ue(){return w===null?V:1}let F=n;function Ge(E,q){for(let Z=0;Z<E.length;Z++){let K=E[Z],Y=t.getContext(K,q);if(Y!==null)return Y}return null}try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${po}`),t.addEventListener("webglcontextlost",Ke,!1),t.addEventListener("webglcontextrestored",O,!1),t.addEventListener("webglcontextcreationerror",pe,!1),F===null){let q=["webgl2","webgl","experimental-webgl"];if(y.isWebGL1Renderer===!0&&q.shift(),F=Ge(q,E),F===null)throw Ge(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&F instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),F.getShaderPrecisionFormat===void 0&&(F.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let xe,Ie,be,De,Re,Pe,Qe,T,g,U,k,ee,J,ye,ve,oe,ce,Ee,ae,Se,we,Ae,_e,Te;function We(){xe=new _d(F),Ie=new md(F,xe,e),xe.init(Ie),Ae=new $p(F,xe,Ie),be=new Kp(F,xe,Ie),De=new Ed(F),Re=new Op,Pe=new jp(F,xe,be,Re,Ie,Ae,De),Qe=new xd(y),T=new Ad(y),g=new Rh(F,Ie),_e=new dd(F,xe,g,Ie),U=new Md(F,g,De,_e),k=new Cd(F,U,g,De),ae=new Td(F,Ie,Pe),oe=new gd(Re),ee=new Bp(y,Qe,T,xe,Ie,_e,oe),J=new sm(y,Re),ye=new kp,ve=new Xp(xe,Ie),Ee=new fd(y,Qe,T,be,k,d,l),ce=new Zp(y,k,Ie),Te=new rm(F,De,Ie,be),Se=new pd(F,xe,De,Ie),we=new Sd(F,xe,De,Ie),De.programs=ee.programs,y.capabilities=Ie,y.extensions=xe,y.properties=Re,y.renderLists=ye,y.shadowMap=ce,y.state=be,y.info=De}We();let Ue=new jr(y,F);this.xr=Ue,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let E=xe.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=xe.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(E){E!==void 0&&(V=E,this.setSize(B,P,!1))},this.getSize=function(E){return E.set(B,P)},this.setSize=function(E,q,Z=!0){if(Ue.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=E,P=q,t.width=Math.floor(E*V),t.height=Math.floor(q*V),Z===!0&&(t.style.width=E+"px",t.style.height=q+"px"),this.setViewport(0,0,E,q)},this.getDrawingBufferSize=function(E){return E.set(B*V,P*V).floor()},this.setDrawingBufferSize=function(E,q,Z){B=E,P=q,V=Z,t.width=Math.floor(E*Z),t.height=Math.floor(q*Z),this.setViewport(0,0,E,q)},this.getCurrentViewport=function(E){return E.copy(v)},this.getViewport=function(E){return E.copy(j)},this.setViewport=function(E,q,Z,K){E.isVector4?j.set(E.x,E.y,E.z,E.w):j.set(E,q,Z,K),be.viewport(v.copy(j).multiplyScalar(V).round())},this.getScissor=function(E){return E.copy(ne)},this.setScissor=function(E,q,Z,K){E.isVector4?ne.set(E.x,E.y,E.z,E.w):ne.set(E,q,Z,K),be.scissor(_.copy(ne).multiplyScalar(V).round())},this.getScissorTest=function(){return re},this.setScissorTest=function(E){be.setScissorTest(re=E)},this.setOpaqueSort=function(E){H=E},this.setTransparentSort=function(E){z=E},this.getClearColor=function(E){return E.copy(Ee.getClearColor())},this.setClearColor=function(){Ee.setClearColor.apply(Ee,arguments)},this.getClearAlpha=function(){return Ee.getClearAlpha()},this.setClearAlpha=function(){Ee.setClearAlpha.apply(Ee,arguments)},this.clear=function(E=!0,q=!0,Z=!0){let K=0;if(E){let Y=!1;if(w!==null){let ge=w.texture.format;Y=ge===ul||ge===hl||ge===cl}if(Y){let ge=w.texture.type,Ce=ge===Mn||ge===xn||ge===mo||ge===kn||ge===al||ge===ll,Le=Ee.getClearColor(),Ve=Ee.getClearAlpha(),qe=Le.r,Fe=Le.g,Oe=Le.b;Ce?(m[0]=qe,m[1]=Fe,m[2]=Oe,m[3]=Ve,F.clearBufferuiv(F.COLOR,0,m)):(x[0]=qe,x[1]=Fe,x[2]=Oe,x[3]=Ve,F.clearBufferiv(F.COLOR,0,x))}else K|=F.COLOR_BUFFER_BIT}q&&(K|=F.DEPTH_BUFFER_BIT),Z&&(K|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ke,!1),t.removeEventListener("webglcontextrestored",O,!1),t.removeEventListener("webglcontextcreationerror",pe,!1),ye.dispose(),ve.dispose(),Re.dispose(),Qe.dispose(),T.dispose(),k.dispose(),_e.dispose(),Te.dispose(),ee.dispose(),Ue.dispose(),Ue.removeEventListener("sessionstart",_t),Ue.removeEventListener("sessionend",Je),te&&(te.dispose(),te=null),lt.stop()};function Ke(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function O(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let E=De.autoReset,q=ce.enabled,Z=ce.autoUpdate,K=ce.needsUpdate,Y=ce.type;We(),De.autoReset=E,ce.enabled=q,ce.autoUpdate=Z,ce.needsUpdate=K,ce.type=Y}function pe(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Q(E){let q=E.target;q.removeEventListener("dispose",Q),he(q)}function he(E){le(E),Re.remove(E)}function le(E){let q=Re.get(E).programs;q!==void 0&&(q.forEach(function(Z){ee.releaseProgram(Z)}),E.isShaderMaterial&&ee.releaseShaderCache(E))}this.renderBufferDirect=function(E,q,Z,K,Y,ge){q===null&&(q=me);let Ce=Y.isMesh&&Y.matrixWorld.determinant()<0,Le=Hi(E,q,Z,K,Y);be.setMaterial(K,Ce);let Ve=Z.index,qe=1;if(K.wireframe===!0){if(Ve=U.getWireframeAttribute(Z),Ve===void 0)return;qe=2}let Fe=Z.drawRange,Oe=Z.attributes.position,ot=Fe.start*qe,Dt=(Fe.start+Fe.count)*qe;ge!==null&&(ot=Math.max(ot,ge.start*qe),Dt=Math.min(Dt,(ge.start+ge.count)*qe)),Ve!==null?(ot=Math.max(ot,0),Dt=Math.min(Dt,Ve.count)):Oe!=null&&(ot=Math.max(ot,0),Dt=Math.min(Dt,Oe.count));let dt=Dt-ot;if(dt<0||dt===1/0)return;_e.setup(Y,K,Le,Z,Ve);let jt,st=Se;if(Ve!==null&&(jt=g.get(Ve),st=we,st.setIndex(jt)),Y.isMesh)K.wireframe===!0?(be.setLineWidth(K.wireframeLinewidth*ue()),st.setMode(F.LINES)):st.setMode(F.TRIANGLES);else if(Y.isLine){let ze=K.linewidth;ze===void 0&&(ze=1),be.setLineWidth(ze*ue()),Y.isLineSegments?st.setMode(F.LINES):Y.isLineLoop?st.setMode(F.LINE_LOOP):st.setMode(F.LINE_STRIP)}else Y.isPoints?st.setMode(F.POINTS):Y.isSprite&&st.setMode(F.TRIANGLES);if(Y.isBatchedMesh)st.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else if(Y.isInstancedMesh)st.renderInstances(ot,dt,Y.count);else if(Z.isInstancedBufferGeometry){let ze=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Ws=Math.min(Z.instanceCount,ze);st.renderInstances(ot,dt,Ws)}else st.render(ot,dt)};function Me(E,q,Z){E.transparent===!0&&E.side===gt&&E.forceSinglePass===!1?(E.side=Rt,E.needsUpdate=!0,Cn(E,q,Z),E.side=Kt,E.needsUpdate=!0,Cn(E,q,Z),E.side=gt):Cn(E,q,Z)}this.compile=function(E,q,Z=null){Z===null&&(Z=E),u=ve.get(Z),u.init(),M.push(u),Z.traverseVisible(function(Y){Y.isLight&&Y.layers.test(q.layers)&&(u.pushLight(Y),Y.castShadow&&u.pushShadow(Y))}),E!==Z&&E.traverseVisible(function(Y){Y.isLight&&Y.layers.test(q.layers)&&(u.pushLight(Y),Y.castShadow&&u.pushShadow(Y))}),u.setupLights(y._useLegacyLights);let K=new Set;return E.traverse(function(Y){let ge=Y.material;if(ge)if(Array.isArray(ge))for(let Ce=0;Ce<ge.length;Ce++){let Le=ge[Ce];Me(Le,Z,Y),K.add(Le)}else Me(ge,Z,Y),K.add(ge)}),M.pop(),u=null,K},this.compileAsync=function(E,q,Z=null){let K=this.compile(E,q,Z);return new Promise(Y=>{function ge(){if(K.forEach(function(Ce){Re.get(Ce).currentProgram.isReady()&&K.delete(Ce)}),K.size===0){Y(E);return}setTimeout(ge,10)}xe.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let Ye=null;function at(E){Ye&&Ye(E)}function _t(){lt.stop()}function Je(){lt.start()}let lt=new xl;lt.setAnimationLoop(at),typeof self<"u"&&lt.setContext(self),this.setAnimationLoop=function(E){Ye=E,Ue.setAnimationLoop(E),E===null?lt.stop():lt.start()},Ue.addEventListener("sessionstart",_t),Ue.addEventListener("sessionend",Je),this.render=function(E,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),Ue.enabled===!0&&Ue.isPresenting===!0&&(Ue.cameraAutoUpdate===!0&&Ue.updateCamera(q),q=Ue.getCamera()),E.isScene===!0&&E.onBeforeRender(y,E,q,w),u=ve.get(E,M.length),u.init(),M.push(u),ie.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),de.setFromProjectionMatrix(ie),$=this.localClippingEnabled,G=oe.init(this.clippingPlanes,$),A=ye.get(E,f.length),A.init(),f.push(A),bt(E,q,0,y.sortObjects),A.finish(),y.sortObjects===!0&&A.sort(H,z),this.info.render.frame++,G===!0&&oe.beginShadows();let Z=u.state.shadowsArray;if(ce.render(Z,E,q),G===!0&&oe.endShadows(),this.info.autoReset===!0&&this.info.reset(),(Ue.enabled===!1||Ue.isPresenting===!1||Ue.hasDepthSensing()===!1)&&Ee.render(A,E),u.setupLights(y._useLegacyLights),q.isArrayCamera){let K=q.cameras;for(let Y=0,ge=K.length;Y<ge;Y++){let Ce=K[Y];et(A,E,Ce,Ce.viewport)}}else et(A,E,q);w!==null&&(Pe.updateMultisampleRenderTarget(w),Pe.updateRenderTargetMipmap(w)),E.isScene===!0&&E.onAfterRender(y,E,q),_e.resetDefaultState(),D=-1,I=null,M.pop(),M.length>0?u=M[M.length-1]:u=null,f.pop(),f.length>0?A=f[f.length-1]:A=null};function bt(E,q,Z,K){if(E.visible===!1)return;if(E.layers.test(q.layers)){if(E.isGroup)Z=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(q);else if(E.isLight)u.pushLight(E),E.castShadow&&u.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||de.intersectsSprite(E)){K&&se.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ie);let Ce=k.update(E),Le=E.material;Le.visible&&A.push(E,Ce,Le,Z,se.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||de.intersectsObject(E))){let Ce=k.update(E),Le=E.material;if(K&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),se.copy(E.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),se.copy(Ce.boundingSphere.center)),se.applyMatrix4(E.matrixWorld).applyMatrix4(ie)),Array.isArray(Le)){let Ve=Ce.groups;for(let qe=0,Fe=Ve.length;qe<Fe;qe++){let Oe=Ve[qe],ot=Le[Oe.materialIndex];ot&&ot.visible&&A.push(E,Ce,ot,Z,se.z,Oe)}}else Le.visible&&A.push(E,Ce,Le,Z,se.z,null)}}let ge=E.children;for(let Ce=0,Le=ge.length;Ce<Le;Ce++)bt(ge[Ce],q,Z,K)}function et(E,q,Z,K){let Y=E.opaque,ge=E.transmissive,Ce=E.transparent;u.setupLightsView(Z),G===!0&&oe.setGlobalState(y.clippingPlanes,Z),ge.length>0&&Lt(Y,ge,q,Z),K&&be.viewport(v.copy(K)),Y.length>0&&Ht(Y,q,Z),ge.length>0&&Ht(ge,q,Z),Ce.length>0&&Ht(Ce,q,Z),be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function Lt(E,q,Z,K){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;let ge=Ie.isWebGL2;te===null&&(te=new ln(1,1,{generateMipmaps:!0,type:xe.has("EXT_color_buffer_half_float")?Ui:Mn,minFilter:zn,samples:ge?4:0})),y.getDrawingBufferSize(X),ge?te.setSize(X.x,X.y):te.setSize(Nr(X.x),Nr(X.y));let Ce=y.getRenderTarget();y.setRenderTarget(te),y.getClearColor(R),S=y.getClearAlpha(),S<1&&y.setClearColor(16777215,.5),y.clear();let Le=y.toneMapping;y.toneMapping=_n,Ht(E,Z,K),Pe.updateMultisampleRenderTarget(te),Pe.updateRenderTargetMipmap(te);let Ve=!1;for(let qe=0,Fe=q.length;qe<Fe;qe++){let Oe=q[qe],ot=Oe.object,Dt=Oe.geometry,dt=Oe.material,jt=Oe.group;if(dt.side===gt&&ot.layers.test(K.layers)){let st=dt.side;dt.side=Rt,dt.needsUpdate=!0,hn(ot,Z,K,Dt,dt,jt),dt.side=st,dt.needsUpdate=!0,Ve=!0}}Ve===!0&&(Pe.updateMultisampleRenderTarget(te),Pe.updateRenderTargetMipmap(te)),y.setRenderTarget(Ce),y.setClearColor(R,S),y.toneMapping=Le}function Ht(E,q,Z){let K=q.isScene===!0?q.overrideMaterial:null;for(let Y=0,ge=E.length;Y<ge;Y++){let Ce=E[Y],Le=Ce.object,Ve=Ce.geometry,qe=K===null?Ce.material:K,Fe=Ce.group;Le.layers.test(Z.layers)&&hn(Le,q,Z,Ve,qe,Fe)}}function hn(E,q,Z,K,Y,ge){E.onBeforeRender(y,q,Z,K,Y,ge),E.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),Y.onBeforeRender(y,q,Z,K,E,ge),Y.transparent===!0&&Y.side===gt&&Y.forceSinglePass===!1?(Y.side=Rt,Y.needsUpdate=!0,y.renderBufferDirect(Z,q,K,Y,E,ge),Y.side=Kt,Y.needsUpdate=!0,y.renderBufferDirect(Z,q,K,Y,E,ge),Y.side=gt):y.renderBufferDirect(Z,q,K,Y,E,ge),E.onAfterRender(y,q,Z,K,Y,ge)}function Cn(E,q,Z){q.isScene!==!0&&(q=me);let K=Re.get(E),Y=u.state.lights,ge=u.state.shadowsArray,Ce=Y.state.version,Le=ee.getParameters(E,Y.state,ge,q,Z),Ve=ee.getProgramCacheKey(Le),qe=K.programs;K.environment=E.isMeshStandardMaterial?q.environment:null,K.fog=q.fog,K.envMap=(E.isMeshStandardMaterial?T:Qe).get(E.envMap||K.environment),K.envMapRotation=K.environment!==null&&E.envMap===null?q.environmentRotation:E.envMapRotation,qe===void 0&&(E.addEventListener("dispose",Q),qe=new Map,K.programs=qe);let Fe=qe.get(Ve);if(Fe!==void 0){if(K.currentProgram===Fe&&K.lightsStateVersion===Ce)return wi(E,Le),Fe}else Le.uniforms=ee.getUniforms(E),E.onBuild(Z,Le,y),E.onBeforeCompile(Le,y),Fe=ee.acquireProgram(Le,Ve),qe.set(Ve,Fe),K.uniforms=Le.uniforms;let Oe=K.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Oe.clippingPlanes=oe.uniform),wi(E,Le),K.needsLights=Gi(E),K.lightsStateVersion=Ce,K.needsLights&&(Oe.ambientLightColor.value=Y.state.ambient,Oe.lightProbe.value=Y.state.probe,Oe.directionalLights.value=Y.state.directional,Oe.directionalLightShadows.value=Y.state.directionalShadow,Oe.spotLights.value=Y.state.spot,Oe.spotLightShadows.value=Y.state.spotShadow,Oe.rectAreaLights.value=Y.state.rectArea,Oe.ltc_1.value=Y.state.rectAreaLTC1,Oe.ltc_2.value=Y.state.rectAreaLTC2,Oe.pointLights.value=Y.state.point,Oe.pointLightShadows.value=Y.state.pointShadow,Oe.hemisphereLights.value=Y.state.hemi,Oe.directionalShadowMap.value=Y.state.directionalShadowMap,Oe.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Oe.spotShadowMap.value=Y.state.spotShadowMap,Oe.spotLightMatrix.value=Y.state.spotLightMatrix,Oe.spotLightMap.value=Y.state.spotLightMap,Oe.pointShadowMap.value=Y.state.pointShadowMap,Oe.pointShadowMatrix.value=Y.state.pointShadowMatrix),K.currentProgram=Fe,K.uniformsList=null,Fe}function bi(E){if(E.uniformsList===null){let q=E.currentProgram.getUniforms();E.uniformsList=xi.seqWithValue(q.seq,E.uniforms)}return E.uniformsList}function wi(E,q){let Z=Re.get(E);Z.outputColorSpace=q.outputColorSpace,Z.batching=q.batching,Z.instancing=q.instancing,Z.instancingColor=q.instancingColor,Z.instancingMorph=q.instancingMorph,Z.skinning=q.skinning,Z.morphTargets=q.morphTargets,Z.morphNormals=q.morphNormals,Z.morphColors=q.morphColors,Z.morphTargetsCount=q.morphTargetsCount,Z.numClippingPlanes=q.numClippingPlanes,Z.numIntersection=q.numClipIntersection,Z.vertexAlphas=q.vertexAlphas,Z.vertexTangents=q.vertexTangents,Z.toneMapping=q.toneMapping}function Hi(E,q,Z,K,Y){q.isScene!==!0&&(q=me),Pe.resetTextureUnits();let ge=q.fog,Ce=K.isMeshStandardMaterial?q.environment:null,Le=w===null?y.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:bn,Ve=(K.isMeshStandardMaterial?T:Qe).get(K.envMap||Ce),qe=K.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,Fe=!!Z.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Oe=!!Z.morphAttributes.position,ot=!!Z.morphAttributes.normal,Dt=!!Z.morphAttributes.color,dt=_n;K.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(dt=y.toneMapping);let jt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,st=jt!==void 0?jt.length:0,ze=Re.get(K),Ws=u.state.lights;if(G===!0&&($===!0||E!==I)){let Nt=E===I&&K.id===D;oe.setState(K,E,Nt)}let nt=!1;K.version===ze.__version?(ze.needsLights&&ze.lightsStateVersion!==Ws.state.version||ze.outputColorSpace!==Le||Y.isBatchedMesh&&ze.batching===!1||!Y.isBatchedMesh&&ze.batching===!0||Y.isInstancedMesh&&ze.instancing===!1||!Y.isInstancedMesh&&ze.instancing===!0||Y.isSkinnedMesh&&ze.skinning===!1||!Y.isSkinnedMesh&&ze.skinning===!0||Y.isInstancedMesh&&ze.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&ze.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&ze.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&ze.instancingMorph===!1&&Y.morphTexture!==null||ze.envMap!==Ve||K.fog===!0&&ze.fog!==ge||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==oe.numPlanes||ze.numIntersection!==oe.numIntersection)||ze.vertexAlphas!==qe||ze.vertexTangents!==Fe||ze.morphTargets!==Oe||ze.morphNormals!==ot||ze.morphColors!==Dt||ze.toneMapping!==dt||Ie.isWebGL2===!0&&ze.morphTargetsCount!==st)&&(nt=!0):(nt=!0,ze.__version=K.version);let Rn=ze.currentProgram;nt===!0&&(Rn=Cn(K,q,Y));let To=!1,Ti=!1,Ys=!1,vt=Rn.getUniforms(),Pn=ze.uniforms;if(be.useProgram(Rn.program)&&(To=!0,Ti=!0,Ys=!0),K.id!==D&&(D=K.id,Ti=!0),To||I!==E){vt.setValue(F,"projectionMatrix",E.projectionMatrix),vt.setValue(F,"viewMatrix",E.matrixWorldInverse);let Nt=vt.map.cameraPosition;Nt!==void 0&&Nt.setValue(F,se.setFromMatrixPosition(E.matrixWorld)),Ie.logarithmicDepthBuffer&&vt.setValue(F,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&vt.setValue(F,"isOrthographic",E.isOrthographicCamera===!0),I!==E&&(I=E,Ti=!0,Ys=!0)}if(Y.isSkinnedMesh){vt.setOptional(F,Y,"bindMatrix"),vt.setOptional(F,Y,"bindMatrixInverse");let Nt=Y.skeleton;Nt&&(Ie.floatVertexTextures?(Nt.boneTexture===null&&Nt.computeBoneTexture(),vt.setValue(F,"boneTexture",Nt.boneTexture,Pe)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}Y.isBatchedMesh&&(vt.setOptional(F,Y,"batchingTexture"),vt.setValue(F,"batchingTexture",Y._matricesTexture,Pe));let Xs=Z.morphAttributes;if((Xs.position!==void 0||Xs.normal!==void 0||Xs.color!==void 0&&Ie.isWebGL2===!0)&&ae.update(Y,Z,Rn),(Ti||ze.receiveShadow!==Y.receiveShadow)&&(ze.receiveShadow=Y.receiveShadow,vt.setValue(F,"receiveShadow",Y.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(Pn.envMap.value=Ve,Pn.flipEnvMap.value=Ve.isCubeTexture&&Ve.isRenderTargetTexture===!1?-1:1),Ti&&(vt.setValue(F,"toneMappingExposure",y.toneMappingExposure),ze.needsLights&&qi(Pn,Ys),ge&&K.fog===!0&&J.refreshFogUniforms(Pn,ge),J.refreshMaterialUniforms(Pn,K,V,P,te),xi.upload(F,bi(ze),Pn,Pe)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(xi.upload(F,bi(ze),Pn,Pe),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&vt.setValue(F,"center",Y.center),vt.setValue(F,"modelViewMatrix",Y.modelViewMatrix),vt.setValue(F,"normalMatrix",Y.normalMatrix),vt.setValue(F,"modelMatrix",Y.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){let Nt=K.uniformsGroups;for(let Qs=0,rc=Nt.length;Qs<rc;Qs++)if(Ie.isWebGL2){let Co=Nt[Qs];Te.update(Co,Rn),Te.bind(Co,Rn)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Rn}function qi(E,q){E.ambientLightColor.needsUpdate=q,E.lightProbe.needsUpdate=q,E.directionalLights.needsUpdate=q,E.directionalLightShadows.needsUpdate=q,E.pointLights.needsUpdate=q,E.pointLightShadows.needsUpdate=q,E.spotLights.needsUpdate=q,E.spotLightShadows.needsUpdate=q,E.rectAreaLights.needsUpdate=q,E.hemisphereLights.needsUpdate=q}function Gi(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(E,q,Z){Re.get(E.texture).__webglTexture=q,Re.get(E.depthTexture).__webglTexture=Z;let K=Re.get(E);K.__hasExternalTextures=!0,K.__autoAllocateDepthBuffer=Z===void 0,K.__autoAllocateDepthBuffer||xe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),K.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,q){let Z=Re.get(E);Z.__webglFramebuffer=q,Z.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(E,q=0,Z=0){w=E,L=q,C=Z;let K=!0,Y=null,ge=!1,Ce=!1;if(E){let Ve=Re.get(E);Ve.__useDefaultFramebuffer!==void 0?(be.bindFramebuffer(F.FRAMEBUFFER,null),K=!1):Ve.__webglFramebuffer===void 0?Pe.setupRenderTarget(E):Ve.__hasExternalTextures&&Pe.rebindTextures(E,Re.get(E.texture).__webglTexture,Re.get(E.depthTexture).__webglTexture);let qe=E.texture;(qe.isData3DTexture||qe.isDataArrayTexture||qe.isCompressedArrayTexture)&&(Ce=!0);let Fe=Re.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Fe[q])?Y=Fe[q][Z]:Y=Fe[q],ge=!0):Ie.isWebGL2&&E.samples>0&&Pe.useMultisampledRTT(E)===!1?Y=Re.get(E).__webglMultisampledFramebuffer:Array.isArray(Fe)?Y=Fe[Z]:Y=Fe,v.copy(E.viewport),_.copy(E.scissor),W=E.scissorTest}else v.copy(j).multiplyScalar(V).floor(),_.copy(ne).multiplyScalar(V).floor(),W=re;if(be.bindFramebuffer(F.FRAMEBUFFER,Y)&&Ie.drawBuffers&&K&&be.drawBuffers(E,Y),be.viewport(v),be.scissor(_),be.setScissorTest(W),ge){let Ve=Re.get(E.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+q,Ve.__webglTexture,Z)}else if(Ce){let Ve=Re.get(E.texture),qe=q||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ve.__webglTexture,Z||0,qe)}D=-1},this.readRenderTargetPixels=function(E,q,Z,K,Y,ge,Ce){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=Re.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ce!==void 0&&(Le=Le[Ce]),Le){be.bindFramebuffer(F.FRAMEBUFFER,Le);try{let Ve=E.texture,qe=Ve.format,Fe=Ve.type;if(qe!==Xt&&Ae.convert(qe)!==F.getParameter(F.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Oe=Fe===Ui&&(xe.has("EXT_color_buffer_half_float")||Ie.isWebGL2&&xe.has("EXT_color_buffer_float"));if(Fe!==Mn&&Ae.convert(Fe)!==F.getParameter(F.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Fe===on&&(Ie.isWebGL2||xe.has("OES_texture_float")||xe.has("WEBGL_color_buffer_float")))&&!Oe){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=E.width-K&&Z>=0&&Z<=E.height-Y&&F.readPixels(q,Z,K,Y,Ae.convert(qe),Ae.convert(Fe),ge)}finally{let Ve=w!==null?Re.get(w).__webglFramebuffer:null;be.bindFramebuffer(F.FRAMEBUFFER,Ve)}}},this.copyFramebufferToTexture=function(E,q,Z=0){let K=Math.pow(2,-Z),Y=Math.floor(q.image.width*K),ge=Math.floor(q.image.height*K);Pe.setTexture2D(q,0),F.copyTexSubImage2D(F.TEXTURE_2D,Z,0,0,E.x,E.y,Y,ge),be.unbindTexture()},this.copyTextureToTexture=function(E,q,Z,K=0){let Y=q.image.width,ge=q.image.height,Ce=Ae.convert(Z.format),Le=Ae.convert(Z.type);Pe.setTexture2D(Z,0),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,Z.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,Z.unpackAlignment),q.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,K,E.x,E.y,Y,ge,Ce,Le,q.image.data):q.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,K,E.x,E.y,q.mipmaps[0].width,q.mipmaps[0].height,Ce,q.mipmaps[0].data):F.texSubImage2D(F.TEXTURE_2D,K,E.x,E.y,Ce,Le,q.image),K===0&&Z.generateMipmaps&&F.generateMipmap(F.TEXTURE_2D),be.unbindTexture()},this.copyTextureToTexture3D=function(E,q,Z,K,Y=0){if(y.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let ge=Math.round(E.max.x-E.min.x),Ce=Math.round(E.max.y-E.min.y),Le=E.max.z-E.min.z+1,Ve=Ae.convert(K.format),qe=Ae.convert(K.type),Fe;if(K.isData3DTexture)Pe.setTexture3D(K,0),Fe=F.TEXTURE_3D;else if(K.isDataArrayTexture||K.isCompressedArrayTexture)Pe.setTexture2DArray(K,0),Fe=F.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,K.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,K.unpackAlignment);let Oe=F.getParameter(F.UNPACK_ROW_LENGTH),ot=F.getParameter(F.UNPACK_IMAGE_HEIGHT),Dt=F.getParameter(F.UNPACK_SKIP_PIXELS),dt=F.getParameter(F.UNPACK_SKIP_ROWS),jt=F.getParameter(F.UNPACK_SKIP_IMAGES),st=Z.isCompressedTexture?Z.mipmaps[Y]:Z.image;F.pixelStorei(F.UNPACK_ROW_LENGTH,st.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,st.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,E.min.x),F.pixelStorei(F.UNPACK_SKIP_ROWS,E.min.y),F.pixelStorei(F.UNPACK_SKIP_IMAGES,E.min.z),Z.isDataTexture||Z.isData3DTexture?F.texSubImage3D(Fe,Y,q.x,q.y,q.z,ge,Ce,Le,Ve,qe,st.data):K.isCompressedArrayTexture?F.compressedTexSubImage3D(Fe,Y,q.x,q.y,q.z,ge,Ce,Le,Ve,st.data):F.texSubImage3D(Fe,Y,q.x,q.y,q.z,ge,Ce,Le,Ve,qe,st),F.pixelStorei(F.UNPACK_ROW_LENGTH,Oe),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ot),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Dt),F.pixelStorei(F.UNPACK_SKIP_ROWS,dt),F.pixelStorei(F.UNPACK_SKIP_IMAGES,jt),Y===0&&K.generateMipmaps&&F.generateMipmap(Fe),be.unbindTexture()},this.initTexture=function(E){E.isCubeTexture?Pe.setTextureCube(E,0):E.isData3DTexture?Pe.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Pe.setTexture2DArray(E,0):Pe.setTexture2D(E,0),be.unbindTexture()},this.resetState=function(){L=0,C=0,w=null,be.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return an}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===go?"display-p3":"srgb",t.unpackColorSpace=Ze.workingColorSpace===Bs?"display-p3":"srgb"}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: three-lighting-guide"),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: three-lighting-guide"),this._useLegacyLights=e}},$r=class extends Bi{};$r.prototype.isWebGL1Renderer=!0;var Vs=class extends zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new cn,this.environmentRotation=new cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var eo=class extends Gn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ne(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},$a=new ht,to=new Ni,fs=new _i,ds=new N,Us=class extends zt{constructor(e=new $e,t=new eo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),fs.copy(n.boundingSphere),fs.applyMatrix4(s),fs.radius+=r,e.ray.intersectsSphere(fs)===!1)return;$a.copy(s).invert(),to.copy(e.ray).applyMatrix4($a);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,p=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),m=Math.min(c.count,a.start+a.count);for(let x=d,A=m;x<A;x++){let u=c.getX(x);ds.fromBufferAttribute(p,u),el(ds,u,l,s,e,t,this)}}else{let d=Math.max(0,a.start),m=Math.min(p.count,a.start+a.count);for(let x=d,A=m;x<A;x++)ds.fromBufferAttribute(p,x),el(ds,x,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function el(i,e,t,n,s,r,a){let o=to.distanceSqToPoint(i);if(o<t){let l=new N;to.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,object:a})}}var Oi=class i extends $e{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new N,h=new Be;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let p=0,d=3;p<=t;p++,d+=3){let m=n+p/t*s;c.x=e*Math.cos(m),c.y=e*Math.sin(m),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let p=1;p<=t;p++)r.push(p,p+1,0);this.setIndex(r),this.setAttribute("position",new Ot(a,3)),this.setAttribute("normal",new Ot(o,3)),this.setAttribute("uv",new Ot(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}};function ps(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function om(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Si=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},no=class extends Si{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:aa,endingEnd:aa}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case la:r=e,o=2*t-n;break;case ca:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case la:a=e,l=2*n-t;break;case ca:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,p=this._offsetNext,d=this._weightPrev,m=this._weightNext,x=(n-t)/(s-t),A=x*x,u=A*x,f=-d*u+2*d*A-d*x,M=(1+d)*u+(-1.5-2*d)*A+(-.5+d)*x+1,y=(-1-m)*u+(1.5+m)*A+.5*x,b=m*u-m*A;for(let L=0;L!==o;++L)r[L]=f*a[h+L]+M*a[c+L]+y*a[l+L]+b*a[p+L];return r}},io=class extends Si{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),p=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*p+a[l+d]*h;return r}},so=class extends Si{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Qt=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ps(t,this.TimeBufferType),this.values=ps(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ps(e.times,Array),values:ps(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new so(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new io(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new no(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case gs:t=this.InterpolantFactoryMethodDiscrete;break;case xs:t=this.InterpolantFactoryMethodLinear;break;case tr:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return gs;case this.InterpolantFactoryMethodLinear:return xs;case this.InterpolantFactoryMethodSmooth:return tr}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&om(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===tr,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let p=o*n,d=p-n,m=p+n;for(let x=0;x!==n;++x){let A=t[p+x];if(A!==t[d+x]||A!==t[m+x]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let p=o*n,d=a*n;for(let m=0;m!==n;++m)t[d+m]=t[p+m]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Qt.prototype.TimeBufferType=Float32Array;Qt.prototype.ValueBufferType=Float32Array;Qt.prototype.DefaultInterpolation=xs;var Xn=class extends Qt{};Xn.prototype.ValueTypeName="bool";Xn.prototype.ValueBufferType=Array;Xn.prototype.DefaultInterpolation=gs;Xn.prototype.InterpolantFactoryMethodLinear=void 0;Xn.prototype.InterpolantFactoryMethodSmooth=void 0;var ro=class extends Qt{};ro.prototype.ValueTypeName="color";var oo=class extends Qt{};oo.prototype.ValueTypeName="number";var ao=class extends Si{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)En.slerpFlat(r,0,a,c-o,a,c,l);return r}},zi=class extends Qt{InterpolantFactoryMethodLinear(e){return new ao(this.times,this.values,this.getValueSize(),e)}};zi.prototype.ValueTypeName="quaternion";zi.prototype.DefaultInterpolation=xs;zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Qn=class extends Qt{};Qn.prototype.ValueTypeName="string";Qn.prototype.ValueBufferType=Array;Qn.prototype.DefaultInterpolation=gs;Qn.prototype.InterpolantFactoryMethodLinear=void 0;Qn.prototype.InterpolantFactoryMethodSmooth=void 0;var lo=class extends Qt{};lo.prototype.ValueTypeName="vector";var co=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,p){return c.push(h,p),this},this.removeHandler=function(h){let p=c.indexOf(h);return p!==-1&&c.splice(p,2),this},this.getHandler=function(h){for(let p=0,d=c.length;p<d;p+=2){let m=c[p],x=c[p+1];if(m.global&&(m.lastIndex=0),m.test(h))return x}return null}}},am=new co,ho=class{constructor(e){this.manager=e!==void 0?e:am,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};ho.DEFAULT_MATERIAL_NAME="__DEFAULT";var vo="\\[\\]\\.:\\/",lm=new RegExp("["+vo+"]","g"),yo="[^"+vo+"]",cm="[^"+vo.replace("\\.","")+"]",hm=/((?:WC+[\/:])*)/.source.replace("WC",yo),um=/(WCOD+)?/.source.replace("WCOD",cm),fm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yo),dm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yo),pm=new RegExp("^"+hm+um+fm+dm+"$"),mm=["material","materials","bones","map"],uo=class{constructor(e,t,n){let s=n||it.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},it=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(lm,"")}static parseTrackName(e){let t=pm.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);mm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};it.Composite=uo;it.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};it.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};it.prototype.GetterByBindingType=[it.prototype._getValue_direct,it.prototype._getValue_array,it.prototype._getValue_arrayElement,it.prototype._getValue_toArray];it.prototype.SetterByBindingTypeAndVersioning=[[it.prototype._setValue_direct,it.prototype._setValue_direct_setNeedsUpdate,it.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[it.prototype._setValue_array,it.prototype._setValue_array_setNeedsUpdate,it.prototype._setValue_array_setMatrixWorldNeedsUpdate],[it.prototype._setValue_arrayElement,it.prototype._setValue_arrayElement_setNeedsUpdate,it.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[it.prototype._setValue_fromArray,it.prototype._setValue_fromArray_setNeedsUpdate,it.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Rm=new Float32Array(1);var tl=new ht,Ns=class{constructor(e,t,n=0,s=1/0){this.ray=new Ni(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Fi,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return tl.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(tl),this}intersectObject(e,t=!0,n=[]){return fo(e,this,n,t),n.sort(nl),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)fo(e[s],this,n,t);return n.sort(nl),n}};function nl(i,e){return i.distance-e.distance}function fo(i,e,t,n){if(i.layers.test(e.layers)&&i.raycast(e,t),n===!0){let s=i.children;for(let r=0,a=s.length;r<a;r++)fo(s[r],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:po}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=po);function Sl(){let i=Object.create(null);return{on(e,t){return i[e]||(i[e]=[]),i[e].push(t),function(){let s=i[e];if(!s)return;let r=s.indexOf(t);r>=0&&s.splice(r,1)}},emit(e,t){let n=i[e];if(!(!n||!n.length))for(let s=0;s<n.length;s++)n[s](t)}}}var ks="naiwa_gapao_v1",Hs=["meat","egg","curry","cucumber","rice"];function El(){let i=Date.now();return{v:4,bites:0,byFood:{rice:0,meat:0,egg:0,cucumber:0,curry:0},clears:0,bestCombo:0,naiwaCoins:0,totalSpent:0,billsPaid:0,sessions:1,firstTs:i,lastTs:i,muted:!1,quality:"auto",onboarded:!1}}function gm(i){let e=El();if(!i||typeof i!="object")return e;if(typeof i.bites=="number"&&i.bites>=0&&(e.bites=Math.floor(i.bites)),i.byFood&&typeof i.byFood=="object")for(let t=0;t<Hs.length;t++){let n=Hs[t];typeof i.byFood[n]=="number"&&i.byFood[n]>=0&&(e.byFood[n]=Math.floor(i.byFood[n]))}return typeof i.clears=="number"&&i.clears>=0&&(e.clears=Math.floor(i.clears)),typeof i.bestCombo=="number"&&i.bestCombo>=0&&(e.bestCombo=Math.floor(i.bestCombo)),i.v>=4&&typeof i.naiwaCoins=="number"&&i.naiwaCoins>=0?e.naiwaCoins=Math.floor(i.naiwaCoins):e.naiwaCoins=0,typeof i.totalSpent=="number"&&i.totalSpent>=0&&(e.totalSpent=Math.floor(i.totalSpent)),typeof i.billsPaid=="number"&&i.billsPaid>=0&&(e.billsPaid=Math.floor(i.billsPaid)),typeof i.sessions=="number"&&i.sessions>=0&&(e.sessions=Math.floor(i.sessions)+1),typeof i.firstTs=="number"&&i.firstTs>0&&(e.firstTs=i.firstTs),e.lastTs=Date.now(),typeof i.muted=="boolean"&&(e.muted=i.muted),(i.quality==="auto"||i.quality==="mid"||i.quality==="low")&&(e.quality=i.quality),typeof i.onboarded=="boolean"&&(e.onboarded=i.onboarded),e}function zs(i){if(!i)return null;if(typeof i=="string")try{return JSON.parse(i)}catch(e){return null}if(typeof i=="object"){if(typeof i.data=="string")try{return JSON.parse(i.data)}catch(e){return null}return i.data&&typeof i.data=="object"?i.data:i}return null}function xm(){try{if(typeof window<"u"&&window.localStorage){let i=window.localStorage.getItem(ks);if(i)return zs(i)}}catch(i){}return null}function vm(i){try{typeof window<"u"&&window.localStorage&&window.localStorage.setItem(ks,i)}catch(e){}}function bl(){let i=El(),e=0;function t(){return new Promise(o=>{let l=!1,c=p=>{l||(l=!0,clearTimeout(h),i=gm(p||xm()),o(i))},h=setTimeout(()=>c(null),800);try{let p=typeof window<"u"&&window.xhs&&window.xhs.miniTool;if(p&&typeof p.getStorage=="function"){let d=!1,m=p.getStorage({key:ks,success:x=>{d=!0,c(zs(x))},fail:()=>{d=!0,c(null)}});m&&typeof m.then=="function"?m.then(x=>c(zs(x)),()=>c(null)):!d&&m!==void 0&&c(zs(m));return}}catch(p){}c(null)})}function n(){e&&(clearTimeout(e),e=0),i.lastTs=Date.now();let o="";try{o=JSON.stringify(i)}catch(l){return}vm(o);try{let l=typeof window<"u"&&window.xhs&&window.xhs.miniTool;if(l&&typeof l.setStorage=="function"){let c=l.setStorage({key:ks,data:o,success:()=>{},fail:()=>{}});c&&typeof c.catch=="function"&&c.catch(()=>{})}}catch(l){}}function s(){e&&clearTimeout(e),e=setTimeout(n,1500)}function r(){let o="rice",l=-1;for(let c=0;c<Hs.length;c++){let h=Hs[c],p=i.byFood[h]||0;p>l&&(l=p,o=h)}return o}function a(){return i.bites<20?"\u8BD5\u5403\u5C0F\u5BA2":i.bites<80?"\u5E38\u5BA2":i.bites<200?"\u6863\u53E3\u719F\u9762\u5B54":"\u8001\u677F\u5A18\u7684\u4EB2\u621A"}return{load:t,flush:n,scheduleSave:s,get(){return i},getFavoriteFood:r,getTitle:a}}function ym(i){let e=window.atob(i),t=e.length,n=new Uint8Array(t);for(let s=0;s<t;s++)n[s]=e.charCodeAt(s);return n}function Am(i,e,t,n){let s=i/127,r=e/127,a=1-Math.abs(s)-Math.abs(r);if(a<0){let l=s,c=r;s=(1-Math.abs(c))*(l>=0?1:-1),r=(1-Math.abs(l))*(c>=0?1:-1)}let o=1/(Math.sqrt(s*s+r*r+a*a)||1);t[n]=s*o,t[n+1]=r*o,t[n+2]=a*o}function _m(i){let e=new $e;if(!i||!i.b64)return e;let t=ym(i.b64),n=new DataView(t.buffer,t.byteOffset,t.byteLength),s=i.vCount|0,r=i.iCount|0,a=i.min||[0,0,0],o=i.span||[1,1,1],l=0,c=new Float32Array(s*3),h=o[0]/65535,p=o[1]/65535,d=o[2]/65535;for(let u=0;u<s;u++){let f=n.getInt16(l,!0);l+=2;let M=n.getInt16(l,!0);l+=2;let y=n.getInt16(l,!0);l+=2;let b=u*3;c[b]=a[0]+(f+32768)*h,c[b+1]=a[1]+(M+32768)*p,c[b+2]=a[2]+(y+32768)*d}e.setAttribute("position",new Xe(c,3));let m=new Float32Array(s*3);for(let u=0;u<s;u++){let f=n.getInt8(l);l+=1;let M=n.getInt8(l);l+=1,Am(f,M,m,u*3)}l&1&&(l+=1),e.setAttribute("normal",new Xe(m,3));let x=new Float32Array(s*2),A=1/65535;for(let u=0;u<s;u++){let f=n.getUint16(l,!0);l+=2;let M=n.getUint16(l,!0);l+=2;let y=u*2;x[y]=f*A,x[y+1]=M*A}if(e.setAttribute("uv",new Xe(x,2)),i.hasColor){let u=new Float32Array(s*4),f=1/255;for(let M=0;M<s*4;M++)u[M]=t[l++]*f;e.setAttribute("color",new Xe(u,4))}else if(i.hasAttr){let u=typeof i.hasAttr=="string"?i.hasAttr:i.attrName||"aAttr",f=new Float32Array(s);for(let M=0;M<s;M++)f[M]=t[l++];l&1&&(l+=1),e.setAttribute(u,new Xe(f,1))}if(r>0&&l+r*2<=t.byteLength){let u=new Uint16Array(r);for(let f=0;f<r;f++)u[f]=n.getUint16(l,!0),l+=2;e.setIndex(new Xe(u,1))}return e.computeBoundingBox(),e.computeBoundingSphere(),e}function qs(i,e){let t=new Pt;t.minFilter=mt,t.magFilter=mt,t.wrapS=Ct,t.wrapT=Ct,t.generateMipmaps=!1,t.flipY=!0,t.colorSpace=Zt;let n=new Image;return n.onload=function(){t.image=n,t.needsUpdate=!0},n.src=i,t}function wl(){let i=typeof window<"u"&&window.__NW_ASSETS?window.__NW_ASSETS:null,e=Object.create(null),t=i&&i.meta?i.meta:{};if(i&&i.meshes){let n=Object.keys(i.meshes);for(let s=0;s<n.length;s++){let r=n[s];e[r]=_m(i.meshes[r])}}return{meta:t,meshes:e,hasPack:!!(i&&i.meshes)}}function Tl(i,e){let t=new Bi({canvas:i,antialias:!0,alpha:!1,powerPreference:"default",preserveDrawingBuffer:!1,stencil:!1});t.outputColorSpace=Bt,t.setClearColor(2762274,1);let n=e&&e.fov?e.fov:32,s=new Et(n,390/844,.05,10),r=33*Math.PI/180,a=new N(0,.085,.055),o=new N(0,Math.sin(r),Math.cos(r)).normalize(),l=1.66,c=15*Math.PI/180,h=new N(.045,.195,-.16),p=new N(.02,Math.sin(c),Math.cos(c)).normalize(),d=.88,m=a.clone(),x=o.clone(),A=l,u=0,f=0,M=Math.min(window.devicePixelRatio||1,1.5),y=window.innerWidth||390,b=window.innerHeight||844,L=0;function C(R){let S=.46208530805687204;return R<S?S/Math.max(R,.35):R>.72?.78+.1*Math.min(R-.72,1.2):1-(R-S)*.45}function w(){let R=y/Math.max(b,1),S=C(R),B=u,P=B*B*(3-2*B);m.copy(a).lerp(h,P),x.copy(o).lerp(p,P).normalize();let V=l*S,H=d*(R>.72?.92:Math.max(1,S*.96));A=(V+(H-V)*P)*(1-L*.015),s.aspect=R,s.position.copy(m).addScaledVector(x,A),s.lookAt(m),s.updateProjectionMatrix()}function D(){y=window.innerWidth||390,b=window.innerHeight||844,document.documentElement.style.setProperty("--vh",b*.01+"px");let R=M;y*b*R*R>2e6&&(R=Math.sqrt(2e6/Math.max(y*b,1))),t.setPixelRatio(R),t.setSize(y,b,!1),w()}function I(R){M=Math.min(window.devicePixelRatio||1,R),D()}function v(R){L=R,w()}function _(R){f=R?1:0}function W(R){if(Math.abs(u-f)>5e-4){let S=f<u?11.5:7.5,B=1-Math.exp(-R*S);u+=(f-u)*B,Math.abs(u-f)<=5e-4&&(u=f),w()}}return D(),{renderer:t,camera:s,baseTarget:a,basePos:s.position,resize:D,setDprCap:I,setZoomPulse:v,setChatMode:_,update:W,getSize(){let R=Math.min(y,b),S=Math.max(.85,Math.min(1.45,R/390));return{width:y,height:b,scale:S,rawScale:y/390}},getDprCap(){return M},getChatBlend(){return u}}}var wn=new N(.35,.85,.42).normalize(),Jn=new Ne(16774110),Zn=new Ne(13226714);function Ao(i){let e=!!(i&&i.radial),t=i&&i.center?i.center:new N(0,0,0);return new rt({uniforms:{uLightDir:{value:wn},uWarmTop:{value:Jn},uCoolSide:{value:Zn},uRadial:{value:e?1:0},uLowQuality:{value:i&&i.lowQuality?1:0},uCenter:{value:t.clone()},uOffset:{value:new N(0,0,0)},uBaseColor:{value:new Ne(e?11844029:10396842)}},vertexShader:`
      precision mediump float;
      uniform vec3 uOffset;
      varying vec3 vWorldPos;
      varying vec3 vWorldNorm;
      varying vec3 vLocalPos;
      void main() {
        vLocalPos = position;
        vec4 wp = modelMatrix * vec4(position + uOffset, 1.0);
        vWorldPos = wp.xyz;
        vWorldNorm = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      precision mediump float;
      uniform vec3 uLightDir;
      uniform vec3 uWarmTop;
      uniform vec3 uCoolSide;
      uniform float uRadial;
      uniform float uLowQuality;
      uniform vec3 uCenter;
      uniform vec3 uBaseColor;
      varying vec3 vWorldPos;
      varying vec3 vWorldNorm;
      varying vec3 vLocalPos;

      float ashikhminShirley(vec3 N, vec3 T, vec3 B, vec3 L, vec3 V, float ax, float ay) {
        vec3 H = normalize(L + V);
        float NdotH = max(dot(N, H), 0.001);
        float NdotL = max(dot(N, L), 0.0);
        float NdotV = max(dot(N, V), 0.001);
        float HdotT = dot(H, T);
        float HdotB = dot(H, B);
        float denom = max(1.0 - NdotH * NdotH, 0.0005);
        float nu = 2.0 / (ax * ax) - 2.0;
        float nv = 2.0 / (ay * ay) - 2.0;
        float expo = (nu * HdotT * HdotT + nv * HdotB * HdotB) / denom;
        float d = pow(NdotH, min(expo, 128.0));
        float normFactor = sqrt((nu + 1.0) * (nv + 1.0)) / 25.1327;
        return clamp(normFactor * d / max(NdotL, NdotV), 0.0, 1.8) * NdotL;
      }

      // Authentic Thai street-diner stainless steel engine-turned fish-scale swirl
      vec2 fishScaleSwirl(vec2 p, out float ringTone) {
        float pitch = 0.044;
        vec2 g = p / pitch;
        vec2 bestDir = vec2(1.0, 0.0);
        float bestDist = 10.0;
        float bestR = 0.0;

        for (int iy = -1; iy <= 1; iy++) {
          float row = floor(g.y) + float(iy);
          float rowOff = mod(row, 2.0) * 0.5;
          for (int ix = -1; ix <= 1; ix++) {
            float col = floor(g.x - rowOff) + float(ix);
            vec2 center = vec2(col + rowOff + 0.5, row + 0.5);
            vec2 d = g - center;
            float r = length(d);
            if (r < bestDist) {
              bestDist = r;
              bestR = r;
              vec2 n = r > 0.0005 ? (d / r) : vec2(1.0, 0.0);
              bestDir = vec2(-n.y, n.x);
            }
          }
        }
        float fineRings = 0.5 + 0.5 * sin(bestR * 52.0);
        float radialFade = smoothstep(0.05, 0.56, bestR);
        ringTone = mix(0.955, 1.045, fineRings) * mix(1.02, 0.97, radialFade);
        return bestDir;
      }

      void main() {
        vec3 N = normalize(vWorldNorm);
        vec3 V = normalize(cameraPosition - vWorldPos);
        vec3 L = normalize(uLightDir);

        vec3 T;
        float swirlTone = 1.0;
        if (uRadial > 0.5) {
          vec2 d = vLocalPos.xz - uCenter.xz;
          float r = length(d);
          vec2 t2 = r > 0.0005 ? normalize(vec2(-d.y, d.x)) : vec2(1.0, 0.0);
          T = normalize(vec3(t2.x, 0.0, t2.y));
          swirlTone = 0.97 + 0.03 * sin(r * 240.0);
        } else {
          vec2 t2 = fishScaleSwirl(vWorldPos.xz, swirlTone);
          T = normalize(vec3(t2.x, 0.0, t2.y));
        }
        T = normalize(T - N * dot(T, N));
        vec3 B = normalize(cross(N, T));

        float NdotL = max(dot(N, L), 0.0);
        float hemi = clamp(N.y * 0.5 + 0.5, 0.0, 1.0);
        vec3 ambient = mix(uCoolSide, uWarmTop, hemi) * 0.64;

        float ax = uRadial > 0.5 ? 0.22 : 0.16;
        float ay = uRadial > 0.5 ? 0.55 : 0.52;
        float spec1 = ashikhminShirley(N, T, B, L, V, ax, ay);
        float spec2 = 0.0;
        if (uLowQuality < 0.5) {
          vec3 L2 = normalize(vec3(-0.55, 0.65, -0.35));
          spec2 = ashikhminShirley(N, T, B, L2, V, ax + 0.06, ay + 0.08) * 0.28;
        }

        float grain = fract(sin(dot(floor(vWorldPos.xz * 720.0), vec2(12.9898, 78.233))) * 43758.5453);
        float fresnel = pow(1.0 - max(dot(N, V), 0.0), 3.2);
        vec3 base = uBaseColor * swirlTone * (0.986 + 0.028 * grain);
        vec3 col = base * (ambient + NdotL * 0.42)
                 + vec3(1.0, 0.96, 0.90) * (min(spec1, 1.0) * 0.30 + min(spec2, 1.0) * 0.18)
                 + uCoolSide * fresnel * 0.09;

        if (uRadial < 0.5) {
          float edgeX = smoothstep(0.41, 0.48, abs(vWorldPos.x));
          float edgeZ = smoothstep(0.51, 0.59, abs(vWorldPos.z - 0.14));
          float edge = max(edgeX, edgeZ);
          col *= (1.0 - edge * 0.24);
          if (vWorldPos.y < -0.002) {
            col *= 0.62;
          }
        }

        gl_FragColor = vec4(col, 1.0);
      }
    `})}function Tn(i){let e=i&&i.map?i.map:null,t=i&&i.color?new Ne(i.color):new Ne(15985368),n=i&&i.shininess?i.shininess:54,s=i&&typeof i.specStrength=="number"?i.specStrength:.24;return new rt({side:gt,uniforms:{uMap:{value:e},uHasMap:{value:e?1:0},uColor:{value:t},uLightDir:{value:wn},uWarmTop:{value:Jn},uCoolSide:{value:Zn},uShininess:{value:n},uSpecStrength:{value:s},uOffset:{value:new N(0,0,0)}},vertexShader:`
      precision mediump float;
      uniform vec3 uOffset;
      varying vec2 vUv;
      varying vec3 vWorldPos;
      varying vec3 vWorldNorm;
      void main() {
        vUv = uv;
        vec4 wp = modelMatrix * vec4(position + uOffset, 1.0);
        vWorldPos = wp.xyz;
        vWorldNorm = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      precision mediump float;
      uniform sampler2D uMap;
      uniform float uHasMap;
      uniform vec3 uColor;
      uniform vec3 uLightDir;
      uniform vec3 uWarmTop;
      uniform vec3 uCoolSide;
      uniform float uShininess;
      uniform float uSpecStrength;
      varying vec2 vUv;
      varying vec3 vWorldPos;
      varying vec3 vWorldNorm;
      void main() {
        vec3 N = normalize(vWorldNorm);
        if (!gl_FrontFacing) N = -N;
        vec3 V = normalize(cameraPosition - vWorldPos);
        vec3 L = normalize(uLightDir);
        vec3 H = normalize(L + V);

        vec3 albedo = uColor;
        if (uHasMap > 0.5) {
          albedo *= texture2D(uMap, vUv).rgb;
        }

        float NdotL = max(dot(N, L), 0.0);
        float hemi = clamp(N.y * 0.5 + 0.5, 0.0, 1.0);
        vec3 ambient = mix(uCoolSide, uWarmTop, hemi) * 0.64;
        float spec = pow(max(dot(N, H), 0.0), uShininess) * uSpecStrength;
        float fresnel = pow(1.0 - max(dot(N, V), 0.0), 3.4) * 0.10;

        vec3 col = albedo * (ambient * 0.80 + 0.24 + NdotL * 0.30) + vec3(1.0, 0.98, 0.94) * (spec + fresnel);
        gl_FragColor = vec4(col, 1.0);
      }
    `})}function Cl(i){let e=i&&i.map?i.map:null;return new rt({side:gt,uniforms:{uMap:{value:e},uHasMap:{value:e?1:0},uLightDir:{value:wn},uWarmTop:{value:Jn},uCoolSide:{value:Zn},uPlateOffset0:{value:new N(0,0,0)},uPlateOffset1:{value:new N(0,0,0)},uFloorY:{value:new Be(.03,.019)},uRiceFill:{value:new Be(1,1)},uMeatFill:{value:new Be(1,1)},uEggFill:{value:new Be(1,1)},uCucMask0:{value:new N(1,1,1)},uCucMask1:{value:new N(1,1,1)},uYolkSpread:{value:new Be(0,0)},uYolkCenter0:{value:new N(-.14,.025,.04)},uYolkCenter1:{value:new N(.15,.025,.06)}},vertexShader:`
      precision mediump float;
      attribute float aPortion;
      uniform vec3 uPlateOffset0;
      uniform vec3 uPlateOffset1;
      uniform vec2 uFloorY;
      uniform vec2 uRiceFill;
      uniform vec2 uMeatFill;
      uniform vec2 uEggFill;
      uniform vec3 uCucMask0;
      uniform vec3 uCucMask1;
      varying vec2 vUv;
      varying vec3 vWorldPos;
      varying vec3 vWorldNorm;
      varying float vFoodType;
      varying float vPlateIdx;
      varying float vHidden;

      void main() {
        vUv = uv;
        float plateIdx = step(99.5, aPortion);
        float localId = aPortion - plateIdx * 100.0;
        float foodType = floor(localId / 10.0 + 0.001);
        float pIdx = mod(localId, 10.0);
        vFoodType = foodType;
        vPlateIdx = plateIdx;

        float floorY = plateIdx < 0.5 ? uFloorY.x : uFloorY.y;
        vec3 pos = position;
        float hidden = 0.0;

        if (foodType > 0.5 && foodType < 1.5) {
          float fill = plateIdx < 0.5 ? uRiceFill.x : uRiceFill.y;
          float thresh = pIdx / 8.0;
          if (fill <= thresh + 0.001) {
            hidden = 1.0;
            pos = vec3(0.0, -5.0, 0.0);
          } else {
            pos.y = mix(floorY, pos.y, 0.50 + 0.50 * fill);
          }
        } else if (foodType > 1.5 && foodType < 2.5) {
          float fill = plateIdx < 0.5 ? uMeatFill.x : uMeatFill.y;
          float thresh = pIdx / 8.0;
          if (fill <= thresh + 0.001) {
            hidden = 1.0;
            pos = vec3(0.0, -5.0, 0.0);
          } else {
            pos.y = mix(floorY, pos.y, 0.52 + 0.48 * fill);
          }
        } else if (foodType > 2.5 && foodType < 3.5) {
          float fill = plateIdx < 0.5 ? uEggFill.x : uEggFill.y;
          float thresh = pIdx / 3.0;
          if (fill <= thresh + 0.001) {
            hidden = 1.0;
            pos = vec3(0.0, -5.0, 0.0);
          } else {
            pos.y = mix(floorY + 0.006, pos.y, 0.62 + 0.38 * fill);
          }
        } else if (foodType > 3.5) {
          vec3 cm = plateIdx < 0.5 ? uCucMask0 : uCucMask1;
          float vis = pIdx < 0.5 ? cm.x : (pIdx < 1.5 ? cm.y : cm.z);
          if (vis < 0.5) {
            hidden = 1.0;
            pos = vec3(0.0, -5.0, 0.0);
          }
        }

        vHidden = hidden;
        vec3 offset = plateIdx < 0.5 ? uPlateOffset0 : uPlateOffset1;
        vec4 wp = modelMatrix * vec4(pos + offset, 1.0);
        vWorldPos = wp.xyz;
        vWorldNorm = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      precision mediump float;
      uniform sampler2D uMap;
      uniform float uHasMap;
      uniform vec3 uLightDir;
      uniform vec3 uWarmTop;
      uniform vec3 uCoolSide;
      uniform vec2 uYolkSpread;
      uniform vec3 uYolkCenter0;
      uniform vec3 uYolkCenter1;
      varying vec2 vUv;
      varying vec3 vWorldPos;
      varying vec3 vWorldNorm;
      varying float vFoodType;
      varying float vPlateIdx;
      varying float vHidden;

      void main() {
        if (vHidden > 0.01) discard;
        vec3 N = normalize(vWorldNorm);
        if (!gl_FrontFacing) N = -N;
        vec3 V = normalize(cameraPosition - vWorldPos);
        vec3 L = normalize(uLightDir);
        vec3 H = normalize(L + V);

        vec3 albedo = vec3(0.92, 0.87, 0.78);
        if (uHasMap > 0.5) {
          albedo = texture2D(uMap, vUv).rgb;
        }

        float NdotL = max(dot(N, L), 0.0);
        float hemi = clamp(N.y * 0.5 + 0.5, 0.0, 1.0);
        vec3 ambient = mix(uCoolSide, uWarmTop, hemi) * 0.64;

        float oilSheen = 0.0;
        if (vFoodType > 1.5 && vFoodType < 2.5) {
          oilSheen = pow(max(dot(N, H), 0.0), 28.0) * 0.22;
        }

        float spread = vPlateIdx < 0.5 ? uYolkSpread.x : uYolkSpread.y;
        vec3 yolkCol = vec3(0.97, 0.65, 0.09);
        float yolkWetSpec = 0.0;
        if (spread > 0.005 && vFoodType < 3.5) {
          vec3 yc = vPlateIdx < 0.5 ? uYolkCenter0 : uYolkCenter1;
          vec2 d = vWorldPos.xz - yc.xz;
          float ang = atan(d.y, d.x);
          float organic = 1.0 + 0.18 * sin(ang * 5.0 + spread * 2.0) + 0.10 * cos(ang * 9.0);
          float dist = length(d) / organic;
          float radius = 0.018 + 0.072 * spread;
          float mask = (1.0 - smoothstep(radius * 0.68, radius, dist)) * smoothstep(0.0, 0.18, spread);
          float rim = smoothstep(radius * 0.62, radius * 0.86, dist) * (1.0 - smoothstep(radius * 0.86, radius, dist));
          albedo = mix(albedo, yolkCol * (0.94 + 0.14 * rim), mask * 0.84);
          yolkWetSpec = pow(max(dot(N, H), 0.0), 56.0) * mask * 0.50;
        }

        vec3 col = albedo * (ambient * 0.80 + 0.24 + NdotL * 0.30) + vec3(1.0, 0.95, 0.82) * (oilSheen + yolkWetSpec);
        gl_FragColor = vec4(col, 1.0);
      }
    `})}function Rl(i){let e=i&&i.map?i.map:null;return new rt({side:gt,uniforms:{uMap:{value:e},uHasMap:{value:e?1:0},uLightDir:{value:wn},uWarmTop:{value:Jn},uCoolSide:{value:Zn},uPlateOffset0:{value:new N(0,0,0)},uPlateOffset1:{value:new N(0,0,0)},uBoxOffset:{value:new N(0,0,0)},uYolkCenter0:{value:new N(-.2,.06,.09)},uYolkCenter1:{value:new N(.11,.07,.14)},uYolkBurst:{value:new Be(0,0)},uEggFill:{value:new Be(1,1)},uCurryFill:{value:1}},vertexShader:`
      precision mediump float;
      attribute float aPortion;
      uniform vec3 uPlateOffset0;
      uniform vec3 uPlateOffset1;
      uniform vec3 uBoxOffset;
      uniform vec3 uYolkCenter0;
      uniform vec3 uYolkCenter1;
      uniform vec2 uYolkBurst;
      uniform vec2 uEggFill;
      uniform float uCurryFill;
      varying vec2 vUv;
      varying vec3 vWorldPos;
      varying vec3 vWorldNorm;
      varying float vHidden;

      void main() {
        vUv = uv;
        vec3 pos = position;
        float hidden = 0.0;
        vec3 offset = vec3(0.0);

        if (aPortion > 55.0 && aPortion < 100.0) {
          offset = uPlateOffset0;
          if (uEggFill.x <= 0.34) {
            hidden = 1.0;
            pos = vec3(0.0, -5.0, 0.0);
          } else {
            float b = uYolkBurst.x;
            float s = clamp((uEggFill.x - 0.34) / 0.66, 0.35, 1.0);
            pos.xz = mix(uYolkCenter0.xz, pos.xz, s);
            pos.y = mix(pos.y, 0.044, b * 0.65);
          }
        } else if (aPortion >= 100.0) {
          offset = uPlateOffset1;
          if (uEggFill.y <= 0.34) {
            hidden = 1.0;
            pos = vec3(0.0, -5.0, 0.0);
          } else {
            float b = uYolkBurst.y;
            float s = clamp((uEggFill.y - 0.34) / 0.66, 0.35, 1.0);
            pos.xz = mix(uYolkCenter1.xz, pos.xz, s);
            pos.y = mix(pos.y, 0.038, b * 0.65);
          }
        } else {
          offset = uBoxOffset;
          if (uCurryFill <= 0.01) { hidden = 1.0; pos = vec3(0.0, -5.0, 0.0); }
          else { pos.y = mix(0.012, pos.y, 0.45 + 0.55 * uCurryFill); }
        }

        vHidden = hidden;
        vec4 wp = modelMatrix * vec4(pos + offset, 1.0);
        vWorldPos = wp.xyz;
        vWorldNorm = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      precision mediump float;
      uniform sampler2D uMap;
      uniform float uHasMap;
      uniform vec3 uLightDir;
      uniform vec3 uWarmTop;
      uniform vec3 uCoolSide;
      varying vec2 vUv;
      varying vec3 vWorldPos;
      varying vec3 vWorldNorm;
      varying float vHidden;
      void main() {
        if (vHidden > 0.01) discard;
        vec3 N = normalize(vWorldNorm);
        if (!gl_FrontFacing) N = -N;
        vec3 V = normalize(cameraPosition - vWorldPos);
        vec3 L = normalize(uLightDir);
        vec3 H = normalize(L + V);

        vec3 albedo = vec3(0.96, 0.62, 0.08);
        if (uHasMap > 0.5) {
          albedo = texture2D(uMap, vUv).rgb;
        }
        float NdotL = max(dot(N, L), 0.0);
        float hemi = clamp(N.y * 0.5 + 0.5, 0.0, 1.0);
        vec3 ambient = mix(uCoolSide, uWarmTop, hemi) * 0.64;
        float spec = pow(max(dot(N, H), 0.0), 64.0) * 0.58;
        float fresnel = pow(1.0 - max(dot(N, V), 0.0), 3.0) * 0.16;
        vec3 col = albedo * (ambient * 0.80 + 0.24 + NdotL * 0.30) + vec3(1.0, 0.97, 0.86) * (spec + fresnel);
        gl_FragColor = vec4(col, 1.0);
      }
    `})}function Pl(i){let e=i&&i.map?i.map:null;return new rt({side:gt,uniforms:{uMap:{value:e},uHasMap:{value:e?1:0},uLightDir:{value:wn},uWarmTop:{value:Jn},uCoolSide:{value:Zn},uBoxOffset:{value:new N(0,0,0)},uBallVis:{value:[1,1,1,1,1,1]}},vertexShader:`
      precision mediump float;
      attribute float aBallId;
      uniform vec3 uBoxOffset;
      uniform float uBallVis[6];
      varying vec2 vUv;
      varying vec3 vWorldPos;
      varying vec3 vWorldNorm;
      varying float vHidden;
      void main() {
        vUv = uv;
        int idx = int(clamp(floor(aBallId + 0.5), 0.0, 5.0));
        float vis = 1.0;
        for (int i = 0; i < 6; i++) {
          if (i == idx) vis = uBallVis[i];
        }
        vec3 pos = position;
        vHidden = vis < 0.5 ? 1.0 : 0.0;
        if (vHidden > 0.5) pos = vec3(0.0, -5.0, 0.0);
        vec4 wp = modelMatrix * vec4(pos + uBoxOffset, 1.0);
        vWorldPos = wp.xyz;
        vWorldNorm = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      precision mediump float;
      uniform sampler2D uMap;
      uniform float uHasMap;
      uniform vec3 uLightDir;
      uniform vec3 uWarmTop;
      uniform vec3 uCoolSide;
      varying vec2 vUv;
      varying vec3 vWorldPos;
      varying vec3 vWorldNorm;
      varying float vHidden;
      void main() {
        if (vHidden > 0.01) discard;
        vec3 N = normalize(vWorldNorm);
        if (!gl_FrontFacing) N = -N;
        vec3 V = normalize(cameraPosition - vWorldPos);
        vec3 L = normalize(uLightDir);
        vec3 H = normalize(L + V);
        vec3 albedo = vec3(0.88, 0.62, 0.16);
        if (uHasMap > 0.5) albedo = texture2D(uMap, vUv).rgb;
        float NdotL = max(dot(N, L), 0.0);
        float hemi = clamp(N.y * 0.5 + 0.5, 0.0, 1.0);
        vec3 ambient = mix(uCoolSide, uWarmTop, hemi) * 0.64;
        float spec = pow(max(dot(N, H), 0.0), 42.0) * 0.36;
        vec3 col = albedo * (ambient * 0.80 + 0.24 + NdotL * 0.30) + vec3(1.0, 0.94, 0.78) * spec;
        gl_FragColor = vec4(col, 1.0);
      }
    `})}function Il(i){let e=i&&i.map?i.map:null;return new rt({side:gt,uniforms:{uMap:{value:e},uHasMap:{value:e?1:0},uLightDir:{value:wn},uWarmTop:{value:Jn},uCoolSide:{value:Zn},uMouthOpen:{value:0},uCheekPuff:{value:0},uEyeScaleY:{value:1},uBlush:{value:0},uBreath:{value:0},uSquash:{value:0},uSway:{value:0},uHeadYaw:{value:0},uHeadPitch:{value:0}},vertexShader:`
      precision mediump float;
      attribute vec4 color;
      uniform float uMouthOpen;
      uniform float uCheekPuff;
      uniform float uEyeScaleY;
      uniform float uBreath;
      uniform float uSquash;
      uniform float uSway;
      uniform float uHeadYaw;
      uniform float uHeadPitch;
      varying vec2 vUv;
      varying vec3 vWorldPos;
      varying vec3 vWorldNorm;
      varying float vCheekMask;
      varying vec3 vLocalPos;

      mat2 rot2(float a) {
        float c = cos(a), s = sin(a);
        return mat2(c, -s, s, c);
      }

      void main() {
        vUv = uv;
        vCheekMask = color.g;
        vLocalPos = position;
        vec3 pos = position;
        vec3 nrm = normal;
        float headW = smoothstep(0.18, 0.24, position.y);

        pos.y -= color.r * uMouthOpen * 0.020;
        pos.z += color.r * uMouthOpen * 0.007;
        pos += nrm * (color.g * uCheekPuff * 0.015);
        if (color.b > 0.05) {
          float eyeMidY = 0.274;
          pos.y = mix(pos.y, eyeMidY + (pos.y - eyeMidY) * uEyeScaleY, color.b);
        }

        if (headW > 0.001) {
          vec3 pivot = vec3(0.0, 0.21, 0.031);
          vec3 rel = pos - pivot;
          rel.yz = rot2(uHeadPitch * headW) * rel.yz;
          rel.xz = rot2(uHeadYaw * headW) * rel.xz;
          pos = pivot + rel;
          nrm.yz = rot2(uHeadPitch * headW) * nrm.yz;
          nrm.xz = rot2(uHeadYaw * headW) * nrm.xz;
        }

        float sy = 1.0 + uBreath * 0.015 + uSquash;
        float sxz = 1.0 / sqrt(max(sy, 0.7));
        pos.y *= sy;
        pos.x *= sxz;
        pos.z *= sxz;
        pos.xy = rot2(uSway) * pos.xy;

        vec4 wp = modelMatrix * vec4(pos, 1.0);
        vWorldPos = wp.xyz;
        vWorldNorm = normalize(mat3(modelMatrix) * nrm);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      precision mediump float;
      uniform sampler2D uMap;
      uniform float uHasMap;
      uniform vec3 uLightDir;
      uniform vec3 uWarmTop;
      uniform vec3 uCoolSide;
      uniform float uBlush;
      varying vec2 vUv;
      varying vec3 vWorldPos;
      varying vec3 vWorldNorm;
      varying float vCheekMask;
      varying vec3 vLocalPos;

      // Edge-preserving 5-tap denoise inside the frog atlas quadrant [0.5..1.0] x [0.0..0.5]
      // Smooths isolated belly/skin speckles while keeping dark eyes & hands crisp.
      vec3 sampleDenoisedFrog(vec2 uv) {
        vec2 lo = vec2(0.503, 0.003);
        vec2 hi = vec2(0.997, 0.497);
        vec2 cUv = clamp(uv, lo, hi);
        vec3 c0 = texture2D(uMap, cUv).rgb;
        float e = 0.0024;
        vec3 c1 = texture2D(uMap, clamp(cUv + vec2( e,  e), lo, hi)).rgb;
        vec3 c2 = texture2D(uMap, clamp(cUv + vec2(-e,  e), lo, hi)).rgb;
        vec3 c3 = texture2D(uMap, clamp(cUv + vec2( e, -e), lo, hi)).rgb;
        vec3 c4 = texture2D(uMap, clamp(cUv + vec2(-e, -e), lo, hi)).rgb;
        vec3 avgN = (c1 + c2 + c3 + c4) * 0.25;

        // Suppress isolated dark/off-hue speckles on bright yellow/cream skin
        float lum0 = dot(c0, vec3(0.299, 0.587, 0.114));
        float lumN = dot(avgN, vec3(0.299, 0.587, 0.114));
        float isBellyRegion = smoothstep(0.05, 0.10, vLocalPos.y) * (1.0 - smoothstep(0.21, 0.25, vLocalPos.y));
        float isSpeckle = smoothstep(0.06, 0.20, lumN - lum0) * smoothstep(0.45, 0.65, lumN);

        // Bilateral smooth transition between belly cream and yellow body
        float w1 = exp(-dot(c1 - c0, c1 - c0) * 14.0);
        float w2 = exp(-dot(c2 - c0, c2 - c0) * 14.0);
        float w3 = exp(-dot(c3 - c0, c3 - c0) * 14.0);
        float w4 = exp(-dot(c4 - c0, c4 - c0) * 14.0);
        float wSum = 1.0 + (w1 + w2 + w3 + w4) * (0.55 + 0.45 * isBellyRegion);
        vec3 smoothCol = (c0 + (c1 * w1 + c2 * w2 + c3 * w3 + c4 * w4) * (0.55 + 0.45 * isBellyRegion)) / wSum;
        return mix(smoothCol, avgN, clamp(isSpeckle * 0.85, 0.0, 0.85));
      }

      void main() {
        vec3 N = normalize(vWorldNorm);
        if (!gl_FrontFacing) N = -N;
        vec3 V = normalize(cameraPosition - vWorldPos);
        vec3 L = normalize(uLightDir);
        vec3 H = normalize(L + V);

        vec3 albedo = vec3(0.957, 0.769, 0.192);
        if (uHasMap > 0.5) albedo = sampleDenoisedFrog(vUv);
        albedo = mix(albedo, vec3(0.86, 0.28, 0.18), vCheekMask * uBlush * 0.75);

        // Soft wrap diffuse for plush clay-toy skin smoothness
        float NdotL = clamp((dot(N, L) + 0.28) / 1.28, 0.0, 1.0);
        float hemi = clamp(N.y * 0.5 + 0.5, 0.0, 1.0);
        vec3 ambient = mix(uCoolSide, uWarmTop, hemi) * 0.66;
        float spec = pow(max(dot(N, H), 0.0), 32.0) * 0.18;
        float rim = pow(1.0 - max(dot(N, V), 0.0), 3.0) * 0.15;

        vec3 col = albedo * (ambient * 0.82 + 0.22 + NdotL * 0.30) + vec3(1.0, 0.97, 0.88) * (spec + rim);
        gl_FragColor = vec4(col, 1.0);
      }
    `})}function Ll(i){return new rt({side:gt,uniforms:{uLightDir:{value:wn},uMouthOpen:i.uMouthOpen,uEyeScaleY:i.uEyeScaleY,uBreath:i.uBreath,uSquash:i.uSquash,uSway:i.uSway,uHeadYaw:i.uHeadYaw,uHeadPitch:i.uHeadPitch},vertexShader:`
      precision mediump float;
      attribute vec4 color;
      uniform float uMouthOpen;
      uniform float uEyeScaleY;
      uniform float uBreath;
      uniform float uSquash;
      uniform float uSway;
      uniform float uHeadYaw;
      uniform float uHeadPitch;
      varying vec3 vWorldPos;
      varying vec3 vWorldNorm;
      varying float vIsMouth;

      mat2 rot2(float a) {
        float c = cos(a), s = sin(a);
        return mat2(c, -s, s, c);
      }

      void main() {
        vec3 pos = position;
        vec3 nrm = normal;
        float headW = smoothstep(0.18, 0.24, position.y);
        vIsMouth = 1.0 - step(0.5, color.b);

        if (vIsMouth > 0.5) {
          float s = 0.15 + 0.85 * uMouthOpen;
          pos.y = mix(0.252, pos.y, s);
          if (uMouthOpen < 0.04) pos = vec3(0.0, -5.0, 0.0);
        } else {
          // Retopo Naiwa model already has native eyes on frog_body; hide legacy protruding eye spheres
          pos = vec3(0.0, -5.0, 0.0);
        }

        if (headW > 0.001) {
          vec3 pivot = vec3(0.0, 0.21, 0.031);
          vec3 rel = pos - pivot;
          rel.yz = rot2(uHeadPitch * headW) * rel.yz;
          rel.xz = rot2(uHeadYaw * headW) * rel.xz;
          pos = pivot + rel;
          nrm.yz = rot2(uHeadPitch * headW) * nrm.yz;
          nrm.xz = rot2(uHeadYaw * headW) * nrm.xz;
        }

        float sy = 1.0 + uBreath * 0.015 + uSquash;
        float sxz = 1.0 / sqrt(max(sy, 0.7));
        pos.y *= sy;
        pos.x *= sxz;
        pos.z *= sxz;
        pos.xy = rot2(uSway) * pos.xy;

        vec4 wp = modelMatrix * vec4(pos, 1.0);
        vWorldPos = wp.xyz;
        vWorldNorm = normalize(mat3(modelMatrix) * nrm);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      precision mediump float;
      uniform vec3 uLightDir;
      varying vec3 vWorldPos;
      varying vec3 vWorldNorm;
      varying float vIsMouth;
      void main() {
        if (vIsMouth < 0.5 || vWorldPos.y < -0.2) discard;
        gl_FragColor = vec4(0.22, 0.07, 0.08, 1.0);
      }
    `})}function Dl(i){let e=i&&i.map?i.map:null;return new rt({uniforms:{uMap:{value:e},uHasMap:{value:e?1:0},uLightDir:{value:wn},uWarmTop:{value:Jn},uCoolSide:{value:Zn},uPropBounce:{value:[0,0,0,0,0]}},side:gt,vertexShader:`
      precision mediump float;
      attribute float aPropId;
      uniform float uPropBounce[5];
      varying vec2 vUv;
      varying vec3 vWorldPos;
      varying vec3 vWorldNorm;
      void main() {
        vUv = uv;
        int pid = int(clamp(floor(aPropId + 0.5) - 1.0, 0.0, 4.0));
        float b = 0.0;
        for (int i = 0; i < 5; i++) {
          if (i == pid) b = uPropBounce[i];
        }
        vec3 pos = position;
        if (pid == 1) {
          pos = vec3(0.0, -5.0, 0.0);
        } else if (abs(b) > 0.001) {
          float h = max(pos.y, 0.0);
          pos.y += abs(b) * 0.016;
          pos.x += b * h * 0.22;
          pos.z += b * 0.008 * sin(pos.x * 40.0);
        }
        vec4 wp = modelMatrix * vec4(pos, 1.0);
        vWorldPos = wp.xyz;
        vWorldNorm = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      precision mediump float;
      uniform sampler2D uMap;
      uniform float uHasMap;
      uniform vec3 uLightDir;
      uniform vec3 uWarmTop;
      uniform vec3 uCoolSide;
      varying vec2 vUv;
      varying vec3 vWorldPos;
      varying vec3 vWorldNorm;
      void main() {
        vec3 N = normalize(vWorldNorm);
        if (!gl_FrontFacing) N = -N;
        vec3 V = normalize(cameraPosition - vWorldPos);
        vec3 L = normalize(uLightDir);
        vec3 H = normalize(L + V);
        vec3 albedo = vec3(0.86, 0.82, 0.74);
        if (uHasMap > 0.5) albedo = texture2D(uMap, vUv).rgb;
        float NdotL = max(dot(N, L), 0.0);
        float hemi = clamp(N.y * 0.5 + 0.5, 0.0, 1.0);
        vec3 ambient = mix(uCoolSide, uWarmTop, hemi) * 0.64;
        float spec = pow(max(dot(N, H), 0.0), 42.0) * 0.22;
        vec3 col = albedo * (ambient * 0.80 + 0.24 + NdotL * 0.30) + vec3(1.0, 0.98, 0.92) * spec;
        gl_FragColor = vec4(col, 1.0);
      }
    `})}function Vl(i){let e=i&&i.map?i.map:null;return new rt({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,blending:An,uniforms:{uMap:{value:e},uHasMap:{value:e?1:0}},vertexShader:`
      precision mediump float;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      precision mediump float;
      uniform sampler2D uMap;
      uniform float uHasMap;
      varying vec2 vUv;
      void main() {
        float a = 0.0;
        if (uHasMap > 0.5) {
          a = texture2D(uMap, vUv).r * 0.52;
        } else {
          float d = length(vUv - vec2(0.5)) * 2.0;
          a = (1.0 - smoothstep(0.25, 1.0, d)) * 0.34;
        }
        gl_FragColor = vec4(0.11, 0.09, 0.08, a);
      }
    `})}function Ul(i){let e=i&&i.map?i.map:null;return new rt({depthWrite:!1,side:Kt,uniforms:{uMap:{value:e},uHasMap:{value:e?1:0}},vertexShader:`
      precision mediump float;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      precision mediump float;
      uniform sampler2D uMap;
      uniform float uHasMap;
      varying vec2 vUv;
      void main() {
        vec3 col = vec3(0.165, 0.149, 0.133);
        if (uHasMap > 0.5) {
          col = texture2D(uMap, vUv).rgb;
        }
        gl_FragColor = vec4(col, 1.0);
      }
    `})}function Nl(){return new rt({transparent:!0,depthWrite:!1,uniforms:{uScale:{value:1}},vertexShader:`
      precision mediump float;
      attribute float aSize;
      attribute vec3 aColor;
      attribute float aAlpha;
      uniform float uScale;
      varying vec3 vColor;
      varying float vAlpha;
      void main() {
        vColor = aColor;
        vAlpha = aAlpha;
        vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = clamp(aSize * uScale / max(-mvPos.z, 0.1), 1.0, 42.0);
        gl_Position = projectionMatrix * mvPos;
      }
    `,fragmentShader:`
      precision mediump float;
      varying vec3 vColor;
      varying float vAlpha;
      void main() {
        if (vAlpha <= 0.01) discard;
        vec2 c = gl_PointCoord - vec2(0.5);
        float d = length(c) * 2.0;
        float alpha = (1.0 - smoothstep(0.45, 1.0, d)) * vAlpha;
        if (alpha <= 0.01) discard;
        gl_FragColor = vec4(vColor, alpha);
      }
    `})}function Gs(i,e,t){if(i&&!i.getAttribute(e)){let n=i.getAttribute("position"),s=n?n.count:0,r=new Float32Array(s);r.fill(t||0),i.setAttribute(e,new Xe(r,1))}}function Fl(i){if(i&&!i.getAttribute("color")){let e=i.getAttribute("position"),t=e?e.count:0,n=new Float32Array(t*4);i.setAttribute("color",new Xe(n,4))}}function Mm(i){if(!i)return i;let e=i.getIndex(),t=i.getAttribute("position"),n=i.getAttribute("normal"),s=i.getAttribute("uv"),r=i.getAttribute("aPortion");if(!e||!t||!n||!s||!r)return i;let a=e.array,o=t.array,l=n.array,c=s.array,h=r.array,p=new Map,d=[],m=[],x=[],A=[],u=[];function f(b,L){let C=b*512+L,w=p.get(C);if(w===void 0){w=A.length,p.set(C,w);let D=b*3,I=b*2;d.push(o[D],o[D+1],o[D+2]),m.push(l[D],l[D+1],l[D+2]),x.push(c[I],c[I+1]),A.push(L)}return w}for(let b=0;b<a.length;b+=3){let L=a[b],C=a[b+1],w=a[b+2],D=Math.round(h[L]),I=Math.round(h[C]),v=Math.round(h[w]),_=D;(D!==I||I!==v)&&(I===v?_=I:D===v||D===I?_=D:_=Math.min(D,I,v)),u.push(f(L,_),f(C,_),f(w,_))}let M=new $e;M.setAttribute("position",new Xe(new Float32Array(d),3)),M.setAttribute("normal",new Xe(new Float32Array(m),3)),M.setAttribute("uv",new Xe(new Float32Array(x),2)),M.setAttribute("aPortion",new Xe(new Float32Array(A),1));let y=A.length>65535?Uint32Array:Uint16Array;return M.setIndex(new Xe(new y(u),1)),M.computeBoundingBox(),M.computeBoundingSphere(),M}function Sm(){let i=new Yn(.118,.055,8,2),e=i.getAttribute("position"),t=i.getAttribute("uv");for(let n=0;n<e.count;n++){let s=e.getX(n),r=e.getY(n),a=s/.059,o=Math.cos(a*1.45)*.0045-.0012*Math.sin(a*3);e.setZ(n,o+Math.abs(r)*.04);let l=.003+t.getX(n)*(.247-.003),c=.386+t.getY(n)*(.497-.386);t.setXY(n,l,c)}return i.rotateX(-Math.PI/2),i.computeVertexNormals(),i}function It(i,e){return i&&i.length>=3?new N(i[0],i[1],i[2]):new N(e[0],e[1],e[2])}function Bl(i,e){let t=new Vs,n=i.meshes,s=i.meta&&i.meta.anchors?i.meta.anchors:{},r=It(s.frog&&s.frog.pos,[.0536,0,-.2024]),a=s.frog&&typeof s.frog.yaw=="number"?s.frog.yaw:-.4668,o=It(s.mouthWorld,[.0389,.252,-.159]),l=s.platePorcelain&&s.platePorcelain.radius||.13,c=s.plateSteel&&s.plateSteel.semiAxes||[.149,.113],h=s.curryBox&&s.curryBox.size||[.2,.055,.158],p=It(s.platePorcelain&&s.platePorcelain.pos,[-.1803,0,.0906]),d=s.platePorcelain&&s.platePorcelain.yaw||0,m=s.platePorcelain&&s.platePorcelain.floorY||.03,x=It(s.plateSteel&&s.plateSteel.pos,[.1603,0,.1431]),A=s.plateSteel&&s.plateSteel.yaw||0,u=s.plateSteel&&s.plateSteel.floorY||.019,f=It(s.curryBox&&s.curryBox.pos,[-.03,0,.4536]),M=s.curryBox&&typeof s.curryBox.yaw=="number"?s.curryBox.yaw:-.05,y=It(s.spoonRest&&s.spoonRest.pos,[.1716,0,.6284]),b=s.spoonRest&&typeof s.spoonRest.yaw=="number"?s.spoonRest.yaw:-.6435,L=It(s.spoonRest&&s.spoonRest.bowlLocal,[-.0606,.0197,.003]),C=Math.cos(b),w=Math.sin(b),D=new N(y.x+L.x*C+L.z*w,y.y+L.y+.004,y.z-L.x*w+L.z*C),I=It(s.yolkCenters&&s.yolkCenters[0],[-.1997,.0637,.0879]),v=It(s.yolkCenters&&s.yolkCenters[1],[.1079,.0737,.1359]),_=s.props||{},W=It(_[1]&&_[1].pivot,[.268,0,-.245]),R=It(_[2]&&_[2].pivot,[.226,0,-.06]),S=It(_[3]&&_[3].pivot,[-.279,0,-.144]),B=It(_[4]&&_[4].pivot,[-.209,0,-.204]),P=It(_[5]&&_[5].pivot,[-.14,0,-.273]),V=s.curryBalls&&s.curryBalls.length===6?s.curryBalls.map(le=>new N(le[0],le[1],le[2])):[new N(-.088,.032,.423),new N(-.032,.032,.418),new N(.026,.032,.429),new N(-.088,.032,.481),new N(-.029,.032,.484),new N(.024,.032,.49)],H={frogPos:r,frogYaw:a,mouth:o,platePorcelain:p,platePorcFloorY:m,plateSteel:x,plateSteelFloorY:u,curryBox:f,yolk0:I,yolk1:v,spoonRest:D,spoonRestYaw:b,curryBalls:V,dishZones:s.dishZones||null,plateRadius:l,steelAxes:c,boxSize:h,propPivots:[W,R,S,B,P],propStand:W,propBill:R},z=qs("./assets/atlas_food.webp",!0),j=qs("./assets/atlas_props.webp",!0),ne=qs("./assets/bg.webp",!0),re=e==="low",de=Ao({radial:!1,lowQuality:re}),G=new Wn(.96,.04,1.18,1,1,1);G.translate(0,-.02,.14);let $=new je(G,de);$.frustumCulled=!1,t.add($);let te=Tn({map:z,color:16777215,shininess:52,specStrength:.24}),ie=new je(n.plate_porcelain||new $e,te);ie.position.copy(p),ie.rotation.y=d,ie.frustumCulled=!1,t.add(ie);let X=Tn({color:15853524,shininess:46,specStrength:.2}),se=new Oi(l*.78,32);se.rotateX(-Math.PI/2);let me=new je(se,X);me.position.set(0,m-.0025,0),me.frustumCulled=!1,ie.add(me);let ue=Tn({map:z,color:16777215,shininess:58,specStrength:.28});ue.uniforms.uLowQuality={value:0};let F=new je(n.plate_steel||new $e,ue);F.position.copy(x),F.rotation.y=A,F.frustumCulled=!1,t.add(F);let Ge=Ao({radial:!0,lowQuality:re}),xe=new Oi(1,32);xe.rotateX(-Math.PI/2);let Ie=new je(xe,Ge);Ie.scale.set(c[0]*.84,1,c[1]*.84),Ie.position.set(0,u-.0025,0),Ie.frustumCulled=!1,F.add(Ie);let be=Tn({map:z,color:16777215,shininess:18,specStrength:.14}),De=new je(n.curry_box||new $e,be);De.position.copy(f),De.rotation.y=M,De.frustumCulled=!1,t.add(De);let Re=n.food_batch||new $e;n.food_batch&&(Gs(Re,"aPortion",10),Re=Mm(Re));let Pe=Cl({map:z});Pe.uniforms.uYolkCenter0.value.copy(I),Pe.uniforms.uYolkCenter1.value.copy(v),Pe.uniforms.uFloorY.value.set(m,u);let Qe=new je(Re,Pe);Qe.frustumCulled=!1,t.add(Qe),n.yolk_curry_gloss&&Gs(n.yolk_curry_gloss,"aPortion",60);let T=Rl({map:z});T.uniforms.uYolkCenter0.value.copy(I),T.uniforms.uYolkCenter1.value.copy(v);let g=new je(n.yolk_curry_gloss||new $e,T);if(g.frustumCulled=!1,t.add(g),n.curry_balls){Gs(n.curry_balls,"aBallId",0);let le=n.curry_balls.getAttribute("position"),Me=n.curry_balls.getAttribute("aBallId");if(le&&Me){let Ye=[[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0]];for(let et=0;et<le.count;et++){let Lt=Math.max(0,Math.min(5,Math.round(Me.getX(et))));Ye[Lt][0]+=le.getX(et),Ye[Lt][1]+=le.getY(et),Ye[Lt][2]+=le.getZ(et),Ye[Lt][3]+=1}let at=[],_t=[],Je=Math.cos(M),lt=Math.sin(M);for(let et=0;et<6;et++){let Lt=Math.max(1,Ye[et][3]),Ht=Ye[et][0]/Lt,hn=Ye[et][1]/Lt,Cn=Ye[et][2]/Lt;at.push([Ht,hn,Cn]);let bi=Ht-f.x,wi=Cn-f.z,Hi=(bi*Je-wi*lt)*.84,qi=(bi*lt+wi*Je)*.88,Gi=f.x+Hi*Je+qi*lt,E=.041,q=f.z-Hi*lt+qi*Je;_t.push([Gi,E,q]),V[et]&&V[et].set(Gi,E,q)}let bt=2;for(let et=0;et<le.count;et++){let Lt=Math.max(0,Math.min(5,Math.round(Me.getX(et)))),Ht=at[Lt],hn=_t[Lt];le.setXYZ(et,hn[0]+(le.getX(et)-Ht[0])*bt,hn[1]+(le.getY(et)-Ht[1])*bt,hn[2]+(le.getZ(et)-Ht[2])*bt)}le.needsUpdate=!0,n.curry_balls.computeBoundingBox(),n.curry_balls.computeBoundingSphere()}}let U=Pl({map:z}),k=new je(n.curry_balls||new $e,U);k.frustumCulled=!1,t.add(k),n.frog_body&&Fl(n.frog_body);let ee=Il({map:z}),J=new je(n.frog_body||new $e,ee);J.position.copy(r),J.rotation.y=a,J.frustumCulled=!1,t.add(J),n.frog_eyes_mouth&&Fl(n.frog_eyes_mouth);let ye=Ll(ee.uniforms),ve=new je(n.frog_eyes_mouth||new $e,ye);ve.position.copy(r),ve.rotation.y=a,ve.frustumCulled=!1,t.add(ve);let oe=new vn;oe.position.copy(D),oe.rotation.y=b;let ce=Tn({map:j,color:16777215,shininess:48,specStrength:.22}),Ee=new je(n.spoon||new $e,ce);Ee.position.set(-L.x,-L.y,-L.z),Ee.frustumCulled=!1,oe.add(Ee);let ae=Tn({map:j,color:16777215,shininess:22,specStrength:.16}),Se=new je(n.spoon_food||new $e,ae);Se.visible=!1,Se.frustumCulled=!1,Ee.add(Se),t.add(oe),n.table_props&&Gs(n.table_props,"aPropId",1);let we=Dl({map:j}),Ae=new je(n.table_props||new $e,we);Ae.frustumCulled=!1,t.add(Ae);let _e=Sm(),Te=Tn({map:j,color:16777215,shininess:14,specStrength:.12}),We=[];for(let le=0;le<8;le++){let Me=new je(_e,Te);Me.visible=!1,Me.frustumCulled=!1,t.add(Me),We.push(Me)}let Ue=Vl({map:j}),Ke=new je(n.contact_shadows||new $e,Ue);Ke.position.y=.0015,Ke.frustumCulled=!1,t.add(Ke);let O=Ul({map:ne}),pe=new je(new Yn(3.6,1.35,1,1),O);pe.position.set(0,.42,-.78),pe.frustumCulled=!1,t.add(pe);function Q(le){let Me=le?1:0;de.uniforms.uLowQuality.value=Me,ue.uniforms.uLowQuality.value=Me,Ge.uniforms.uLowQuality.value=Me}function he(le,Me){le==="porcelain"?(te.uniforms.uOffset.value.copy(Me),X.uniforms.uOffset.value.copy(Me),Pe.uniforms.uPlateOffset0.value.copy(Me),T.uniforms.uPlateOffset0.value.copy(Me)):le==="steel"?(ue.uniforms.uOffset.value.copy(Me),Ge.uniforms.uOffset.value.copy(Me),Pe.uniforms.uPlateOffset1.value.copy(Me),T.uniforms.uPlateOffset1.value.copy(Me)):le==="curry"&&(be.uniforms.uOffset.value.copy(Me),T.uniforms.uBoxOffset.value.copy(Me),U.uniforms.uBoxOffset.value.copy(Me))}return{scene:t,anchors:H,billPool:We,meshes:{table:$,platePorcelain:ie,plateSteel:F,curryBox:De,foodBatch:Qe,yolkGloss:g,curryBalls:k,frogBody:J,frogEyes:ve,spoon:oe,spoonFood:Se,tableProps:Ae,shadows:Ke,bg:pe},materials:{table:de,porcelain:te,steelPlate:ue,box:be,food:Pe,yolk:T,balls:U,frogBody:ee,frogEyes:ye,spoon:ce,spoonFood:ae,props:we},setLowQuality:Q,setPlateOffset:he}}var Ol={rice:new Ne(16315366),meat:new Ne(10177320),egg:new Ne(16230940),cucumber:new Ne(7055443),curry:new Ne(14260774)},zl=5e4,Em={porcelain:{name:"\u74F7\u76D8\u560E\u629B\u996D",price:1e5},steel:{name:"\u94C1\u76D8\u560E\u629B\u996D",price:1e5},curry:{name:"\u5496\u55B1\u9C7C\u86CB\u4E38",price:1e5}};function kl(i,e){let{anchors:t,materials:n,meshes:s}=i;function r(){return{rice:8,meat:8,cucumber:[1,1,1],egg:3,yolkPoked:!1,yolkSpread:0,yolkBurst:0}}let a=[r(),r()],o=[1,1,1,1,1,1],l={porcelain:!1,steel:!1,curry:!1},c=[0,0,0,0,0],h=[0,0,0,0,0];function p(R){let S=a[R],B=S.cucumber[0]+S.cucumber[1]+S.cucumber[2];return(S.rice+S.meat+B+S.egg)/22}function d(){let R=0;for(let S=0;S<6;S++)R+=o[S];return R/6}function m(){return p(0)<=.001&&p(1)<=.001&&d()<=.001}function x(){return p(0)<.999||p(1)<.999||d()<.999}function A(){let R=p(0),S=p(1),B=d(),P=[],V=[{key:"porcelain",ratio:R},{key:"steel",ratio:S},{key:"curry",ratio:B}],H=0;for(let j=0;j<V.length;j++){let ne=V[j],re=Em[ne.key],de=Math.round((1-ne.ratio)*100),G=ne.ratio<=.001,$=de>0;$&&(H+=re.price),P.push({key:ne.key,name:re.name,price:re.price,eatenPct:de,cleared:G,touched:$})}let z=H>0?Math.min(7,Math.max(1,Math.ceil(H/zl))):0;return{items:P,total:H,billUnit:zl,billCount:z,allCleared:m(),hasAnyEaten:x()}}function u(){let R=n.food.uniforms,S=n.yolk.uniforms,B=n.balls.uniforms;R.uRiceFill.value.set(a[0].rice/8,a[1].rice/8),R.uMeatFill.value.set(a[0].meat/8,a[1].meat/8),R.uEggFill.value.set(a[0].egg/3,a[1].egg/3),R.uCucMask0.value.set(a[0].cucumber[0],a[0].cucumber[1],a[0].cucumber[2]),R.uCucMask1.value.set(a[1].cucumber[0],a[1].cucumber[1],a[1].cucumber[2]),R.uYolkSpread.value.set(a[0].yolkSpread,a[1].yolkSpread),S.uYolkBurst.value.set(a[0].yolkBurst,a[1].yolkBurst),S.uEggFill.value.set(a[0].egg/3,a[1].egg/3),S.uCurryFill.value=d();for(let P=0;P<6;P++)B.uBallVis.value[P]=o[P];e.emit("food:ratios",{porcelain:p(0),steel:p(1),curry:d(),allCleared:m()})}function f(R){let S=(t.plateRadius||.13)*1.06,B=R.x-t.platePorcelain.x,P=R.z-t.platePorcelain.z;if(B*B+P*P<=S*S)return M(0,B,P,R);let V=(t.steelAxes&&t.steelAxes[0]||.149)*1.06,H=(t.steelAxes&&t.steelAxes[1]||.113)*1.06,z=(R.x-t.plateSteel.x)/V,j=(R.z-t.plateSteel.z)/H;if(z*z+j*j<=1)return M(1,R.x-t.plateSteel.x,R.z-t.plateSteel.z,R);let ne=(t.boxSize&&t.boxSize[0]||.2)*.54,re=(t.boxSize&&t.boxSize[2]||.158)*.54;if(Math.abs(R.x-t.curryBox.x)<=ne&&Math.abs(R.z-t.curryBox.z)<=re){let de=y(R);if(de>=0)return{zone:"curry",plateKey:"curry",foodType:"curry",ballIdx:de,height:.044}}return null}function M(R,S,B,P){let V=a[R],H=R===0?"porcelain":"steel",z=t.dishZones&&t.dishZones[R],j=R===0?t.yolk0:t.yolk1,ne=z?z.floorY:.025,re=($,te)=>{let ie={zone:H,plateKey:H,plateIdx:R,foodType:$,height:ne+.024};if(te)for(let X in te)ie[X]=te[X];return ie},de=P.x-j.x,G=P.z-j.z;if(V.egg>0&&de*de+G*G<=.038*.038)return re("egg",{yolkPoked:V.yolkPoked,height:ne+.038});if(z){for(let ie=0;ie<3;ie++)if(V.cucumber[ie]>.5){let X=z.cucumbers[ie];if(Math.hypot(S-X[0],B-X[1])<.036)return re("cucumber",{cucIdx:ie})}if(V.egg>0&&Math.hypot(S-z.egg.c[0],B-z.egg.c[1])<z.egg.r)return re("egg",{yolkPoked:V.yolkPoked,height:ne+.034});let $=V.rice>0?1-Math.hypot(S-z.rice.c[0],B-z.rice.c[1])/z.rice.r:-1,te=V.meat>0?1-Math.hypot(S-z.meat.c[0],B-z.meat.c[1])/z.meat.r:-1;if($>0||te>0)return re($>=te?"rice":"meat")}if(V.rice>0)return re("rice");if(V.meat>0)return re("meat");if(V.egg>0)return re("egg",{yolkPoked:V.yolkPoked});for(let $=0;$<3;$++)if(V.cucumber[$]>.5)return re("cucumber",{cucIdx:$});return null}function y(R){let S=-1,B=.068,P=t.curryBalls;for(let V=0;V<6;V++){if(o[V]<.5)continue;let H=P[V],z=Math.hypot(R.x-H.x,R.z-H.z);z<B&&(B=z,S=V)}return S}function b(R){let S=a[R];return!S||S.egg<=0||S.yolkPoked?!1:(S.yolkPoked=!0,e.emit("yolk:poke",{plateIdx:R,pos:R===0?t.yolk0:t.yolk1}),!0)}function L(R){if(!R)return!1;if(R.plateKey==="curry"){let S=R.ballIdx>=0?R.ballIdx:o.indexOf(1);if(S<0)return!1;o[S]=0}else{let S=a[R.plateIdx];if(R.foodType==="rice"&&S.rice>0)S.rice--;else if(R.foodType==="meat"&&S.meat>0)S.meat--;else if(R.foodType==="egg"&&S.egg>0)S.yolkPoked||b(R.plateIdx),S.egg--;else if(R.foodType==="cucumber"){let B=R.cucIdx!==void 0?R.cucIdx:S.cucumber.indexOf(1);B>=0&&(S.cucumber[B]=0)}else return!1}return C(R.foodType),u(),!0}function C(R){if(!R){s.spoonFood.visible=!1,s.spoonFood.scale.set(1,1,1);return}s.spoonFood.visible=!0,R==="curry"?s.spoonFood.scale.set(1.5,1.75,1.5):s.spoonFood.scale.set(1,1,1);let S=Ol[R]||Ol.rice;n.spoonFood.uniforms.uColor.value.copy(S)}function w(){return!l.porcelain&&p(0)<=.001?(l.porcelain=!0,"porcelain"):!l.steel&&p(1)<=.001?(l.steel=!0,"steel"):!l.curry&&d()<=.001?(l.curry=!0,"curry"):null}function D(R){if(R==="porcelain")a[0]=r(),l.porcelain=!1;else if(R==="steel")a[1]=r(),l.steel=!1;else if(R==="curry"){for(let S=0;S<6;S++)o[S]=1;l.curry=!1}u()}function I(){a[0]=r(),a[1]=r();for(let R=0;R<6;R++)o[R]=1;l.porcelain=!1,l.steel=!1,l.curry=!1,u()}function v(R){let S=t.propPivots||[t.propStand];for(let B=0;B<S.length;B++){if(B===1)continue;let P=S[B],V=B===0?.095:.068;if(Math.hypot(R.x-P.x,R.z-P.z)<V)return B}return-1}function _(R){R<0||R>=5||(h[R]=7.2,e.emit("prop:tap",{propIdx:R}))}function W(R){let S=!1;for(let P=0;P<2;P++){let V=a[P];V.yolkPoked&&V.yolkSpread<1&&(V.yolkSpread=Math.min(1,V.yolkSpread+R/1.2),V.yolkBurst=Math.min(1,V.yolkBurst+R/.32),S=!0)}S&&(n.food.uniforms.uYolkSpread.value.set(a[0].yolkSpread,a[1].yolkSpread),n.yolk.uniforms.uYolkBurst.value.set(a[0].yolkBurst,a[1].yolkBurst));let B=n.props.uniforms.uPropBounce.value;for(let P=0;P<5;P++)if(Math.abs(c[P])>5e-4||Math.abs(h[P])>5e-4){let V=-65*c[P]-7.5*h[P];h[P]+=V*R,c[P]+=h[P]*R,B[P]=c[P]}else B[P]=0}return u(),{hitTestZone:f,hitTestProp:v,pokeYolk:b,consumeScoop:L,setSpoonFoodVisual:C,checkNewlyCleared:w,areAllCleared:m,hasAnyEaten:x,getMealSummary:A,refillPlate:D,refillAll:I,triggerPropBounce:_,getPlateRatio:p,getCurryRatio:d,update:W,forceEmpty(R){if(R==="porcelain")a[0].rice=0,a[0].meat=0,a[0].egg=0,a[0].cucumber=[0,0,0];else if(R==="steel")a[1].rice=0,a[1].meat=0,a[1].egg=0,a[1].cucumber=[0,0,0];else for(let S=0;S<6;S++)o[S]=0;u()}}}var Hl={rice:["\u597D\u9999","\u70ED\u4E4E\u7684\u771F\u8212\u670D","\u771F\u4E0B\u996D","\u518D\u6765\u4E00\u53E3"],meat:["\u6709\u70B9\u8FA3\u4F46\u5F88\u9999","\u591F\u5165\u5473","\u5636\u54C8\u597D\u8FA3","\u8D8A\u5403\u8D8A\u9999"],egg:["\u86CB\u9EC4\u6D41\u51FA\u6765\u4E86","\u6D41\u5FC3\u592A\u7EDD\u4E86","\u62CC\u996D\u6B63\u597D"],curry:["Q\u5F39","\u597D\u5F39\u7259","\u4E00\u53E3\u4E00\u9897"],cucumber:["\u560E\u5431\u8106","\u5F88\u6E05\u723D","\u89E3\u8FA3\u6B63\u597D"]};function bm(i){let e=Hl[i]||Hl.rice;return e[Math.floor(Math.random()*e.length)]}function ql(i,e){let t=i.materials.frogBody.uniforms,n=0,s=0,r=0,a=0,o=0,l=0,c=0,h=0,p=.9,d="rice",m=-1,x=0,A=0,u=0,f="happy",M=!1,y=0,b=0,L=0,C=0,w=1,D=0;function I(V,H){if(M){s=.36,r=-.04;return}let z=i.anchors.frogPos,j=V.x-z.x,ne=V.z-z.z,re=V.y-(z.y+.2),de=H?25*Math.PI/180:10*Math.PI/180,G=H?15*Math.PI/180:6*Math.PI/180;s=Math.max(-de,Math.min(de,Math.atan2(j,Math.max(ne,.12))*.45)),r=Math.max(-G,Math.min(G,-re*1.4))}function v(V){M=!!V}function _(V){l=Math.max(0,Math.min(1,V))}function W(V,H){f=V||"happy",u=H||1.25}function R(V){d=V||"rice",d==="meat"?(p=1.1,x++,A=0):d==="egg"?(p=1.2,x=0,A=0):d==="curry"?(p=1,x=0,A++):d==="cucumber"?(p=.7,x=0,A=0):(p=.9,x=0,A=0),h=p,m=-1,l=0;let H=bm(d),z=!1,j=!1;return d==="meat"&&x>=3?(H="\u8FA3\u5230\u5192\u70DF",j=!0,x=0):d==="curry"&&A>=6&&(H="\u516D\u9897\u5168\u5403\u5149",z=!0,A=0),e.emit("frog:expression",{foodType:d,label:H,gold:z,spicySuper:j}),p}function S(){y=.36}function B(){b=.32,e.emit("frog:poke")}function P(V){n+=V;let H=1-Math.exp(-V*12);t.uBreath.value=Math.sin(n/4*Math.PI*2)*.5+.5;let z=0,j=1,ne=0,re=0,de=0,G=0;if(h>0){h=Math.max(0,h-V);let ie=p-h,se=ie*(d==="cucumber"?5:3.3),me=Math.floor(se);me!==m&&me<4&&(m=me,e.emit("frog:chewTick",{foodType:d})),z=-.06*Math.sin(se%1*Math.PI*2),d==="meat"?(re=.8,j=.6):d==="egg"?(j=.25,de=Math.sin(ie*Math.PI*3.3)*(4*Math.PI/180)):d==="curry"?(ne=1,z*=1.35):d==="cucumber"&&(j=ie<.16?1.15:1)}else u>0&&(u=Math.max(0,u-V),G=(.5+.5*Math.sin(n*24))*.68,z=Math.sin(n*11)*.028,f==="shy"||f==="spicy"?re=.65:(f==="happy"||f==="rich")&&(j=.45,de=Math.sin(n*5.8)*(3.8*Math.PI/180)));b>0&&(b=Math.max(0,b-V),z+=Math.sin(b*28)*.05,j=1.15);let $=0;y>0&&(y=Math.max(0,y-V),$=Math.sin(y*35)*.24);let te=Math.max(l,G);a+=(s-a)*H,o+=(r-o)*H,c+=(te-c)*(1-Math.exp(-V*16)),L+=(re-L)*H,C+=(ne-C)*H,w+=(j-w)*H,D+=(de-D)*H,t.uHeadYaw.value=a+$,t.uHeadPitch.value=o,t.uMouthOpen.value=c,t.uBlush.value=L,t.uCheekPuff.value=C,t.uEyeScaleY.value=w,t.uSquash.value=z,t.uSway.value=D}return{setLookTarget:I,setChatFacing:v,setMouthOpen:_,startTalk:W,startChew:R,triggerShakeHead:S,triggerPoke:B,update:P}}var kt=96;function Gl(i,e){let t=new Float32Array(kt*3),n=new Float32Array(kt*3),s=new Float32Array(kt*3),r=new Float32Array(kt),a=new Float32Array(kt),o=new Float32Array(kt),l=new Float32Array(kt),c=new Float32Array(kt),h=new $e,p=new Xe(t,3),d=new Xe(s,3),m=new Xe(r,1),x=new Xe(a,1);h.setAttribute("position",p),h.setAttribute("aColor",d),h.setAttribute("aSize",m),h.setAttribute("aAlpha",x);let A=Nl(),u=new Us(h,A);u.frustumCulled=!1,i.add(u);let f=0,M=kt;function y(D,I,v,_,W,R,S,B,P,V,H,z){let j=f%M;f=(f+1)%M;let ne=j*3;t[ne]=D,t[ne+1]=I,t[ne+2]=v,n[ne]=_,n[ne+1]=W,n[ne+2]=R,s[ne]=S,s[ne+1]=B,s[ne+2]=P,r[j]=V,a[j]=1,o[j]=H,l[j]=H,c[j]=z}function b(D,I,v){let _=I?I.x:0,W=I?I.y:.05,R=I?I.z:0,S=M<kt?.5:1;if(D==="steam"){let re=Math.max(2,Math.round((v||4)*S));for(let de=0;de<re;de++)y(_+(Math.random()-.5)*.06,W+.04,R+(Math.random()-.5)*.04,(Math.random()-.5)*.05,.16+Math.random()*.12,(Math.random()-.5)*.04,.96,.94,.9,18+Math.random()*10,.65+Math.random()*.25,-.08);return}let B=.96,P=.92,V=.84,H=v||3,z=7.5,j=1.6;D==="meat"?(B=.72,P=.26,V=.14,z=7.5):D==="egg"||D==="sparkle"?(B=.98,P=.72,V=.14,H=v||6,z=9.5,j=.35):D==="curry"?(B=.85,P=.6,V=.15,H=v||3,z=8.5,j=1.9):D==="cucumber"&&(B=.42,P=.72,V=.34,H=v||4,z=8,j=1.8);let ne=Math.max(1,Math.round(H*S));for(let re=0;re<ne;re++){let de=Math.random()*Math.PI*2,G=.08+Math.random()*.16;y(_+(Math.random()-.5)*.025,W+.015,R+(Math.random()-.5)*.025,Math.cos(de)*G,.15+Math.random()*.18,Math.sin(de)*G,B,P,V,z+Math.random()*3,.42+Math.random()*.22,j)}}function L(D){let I=!1;for(let v=0;v<kt;v++){if(o[v]<=0){a[v]>0&&(a[v]=0,I=!0);continue}I=!0,o[v]-=D;let _=v*3;n[_+1]-=c[v]*D,t[_]+=n[_]*D,t[_+1]+=n[_+1]*D,t[_+2]+=n[_+2]*D,a[v]=Math.max(0,o[v]/l[v])}I&&(p.needsUpdate=!0,d.needsUpdate=!0,m.needsUpdate=!0,x.needsUpdate=!0)}function C(D){M=D?48:kt}function w(D){A.uniforms.uScale.value=Math.max(1,D)}return e.on("yolk:poke",D=>b("egg",D.pos,8)),{burst:b,update:L,setLowQuality:C,setDprScale:w}}var _o=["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"],Mo=["SUQzBAAAAAAAIlRTU0UAAAAOAAADTGF2ZjYzLjEuMTAxAAAAAAAAAAAAAAD/83DAAAAAAAAAAAAASW5mbwAAAA8AAAArAAAN4AASEhgYHh4jIyMpKS4uNDQ0Ojo/P0VFRUtLUFBWVlZcXGFhZ2dnbW1ycnh4eH5+g4OJiYmPj5SUmpqaoKClpaurq7Cwtra8vLzBwcfHzc3N0tLY2N7e3uPj6env7+/09Pr6//8AAAAATGF2YzYzLjEuAAAAAAAAAAAAAAAAJAQQAAAAAAAADeDcwXnEAAAAAAAAAAAAAAAAAP/zMMQAAAADSAAAAABMQU1FVVVVTEFNRTQuMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zMsRBAAADSAAAAABVVVVVVVVVTEFNRTQuMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/8zDEgwAAA0gAAAAAVVVVVVVVTEFNRTQuMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/8zLEvQAAA0gAAAAAVVVVVVVVVUxBTUU0LjBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//MwxL4AAANIAAAAAFVVVVVVVUxBTUU0LjBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//MwxL4AAANIAAAAAFVVVVVVVUxBTUU0LjBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//MyxL0AAANIAAAAAFVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zMMS+AAADSAAAAABVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zMMS+AAADSAAAAABVVVVVVVVVQRIxW2oFBQ5ASIMXIxWT0KyekBIxc97GQ54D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"];function Wl(i){let e=window.atob(i),t=e.length,n=new Uint8Array(t);for(let s=0;s<t;s++)n[s]=e.charCodeAt(s);return n.buffer}function Yl(i){let e=null,t=null,n=!!i,s=[],r=14,a=[],o=[],l=!1,c=-1,h=-1;function p(M){if(!(l||!M)){l=!0;for(let y=0;y<_o.length;y++)try{M.decodeAudioData(Wl(_o[y]),b=>{b&&a.push(b)},()=>{})}catch(b){}for(let y=0;y<Mo.length;y++)try{M.decodeAudioData(Wl(Mo[y]),b=>{b&&o.push(b)},()=>{})}catch(b){}}}function d(){if(e){if(e.state==="suspended")try{e.resume()}catch(y){}return e}let M=window.AudioContext||window.webkitAudioContext;if(!M)return null;try{e=new M,t=e.createGain(),t.gain.value=n?0:.72;let y=e.createDynamicsCompressor();return t.connect(y),y.connect(e.destination),p(e),e.state==="suspended"&&e.resume(),e}catch(y){return null}}function m(M,y){for(;s.length>=r;){let b=s.shift();try{b.stop()}catch(L){}}s.push(M),M.onended=()=>{let b=s.indexOf(M);b>=0&&s.splice(b,1)};try{M.stop(y)}catch(b){}}function x(M,y){if(M<=1)return 0;let b=Math.floor(Math.random()*M);return b===y&&(b=(b+1)%M),b}function A(M,y,b,L,C,w){let D=d();if(!D||!t||n||!M.length)return!1;let I=x(M.length,y?h:c);y?h=I:c=I;let v=M[I],_=D.createBufferSource();_.buffer=v,_.playbackRate.value=L+Math.random()*(C-L);let W=D.createGain();W.gain.value=b,_.connect(W),W.connect(t);let R=Math.min(v.duration,w||v.duration);return _.start(D.currentTime,0,R),m(_,D.currentTime+R+.04),!0}function u(M,y,b,L,C,w){let D=d();if(!D||!t||n)return;let I=D.currentTime+(w||0),v=D.createOscillator(),_=D.createGain();v.type=M,v.frequency.setValueAtTime(y,I),b&&b!==y&&v.frequency.exponentialRampToValueAtTime(Math.max(b,20),I+L),_.gain.setValueAtTime(1e-4,I),_.gain.linearRampToValueAtTime(C,I+Math.min(.008,L*.25)),_.gain.exponentialRampToValueAtTime(1e-4,I+L),v.connect(_),_.connect(t),v.start(I),m(v,I+L+.02)}function f(M,y,b,L,C,w){let D=d();if(!D||!t||n)return;let I=D.currentTime+(w||0),v=D.createOscillator(),_=D.createBiquadFilter(),W=D.createGain();v.type="triangle",v.frequency.setValueAtTime(M,I),v.frequency.exponentialRampToValueAtTime(Math.max(y,60),I+L*.45),v.frequency.exponentialRampToValueAtTime(Math.max(b,60),I+L),_.type="bandpass",_.frequency.setValueAtTime(y*1.9,I),_.Q.value=2.6,W.gain.setValueAtTime(1e-4,I),W.gain.linearRampToValueAtTime(C,I+.008),W.gain.exponentialRampToValueAtTime(1e-4,I+L),v.connect(_),_.connect(W),W.connect(t),v.start(I),m(v,I+L+.02)}return{unlock(){d()},setMuted(M){n=!!M,t&&e&&t.gain.setValueAtTime(n?0:.72,e.currentTime)},isMuted(){return n},suspend(){if(e&&e.state==="running")try{e.suspend()}catch(M){}},resume(){if(e&&e.state==="suspended"&&!n)try{e.resume()}catch(M){}},pickup(){u("sine",2100,2450,.05,.09)},scrapeRice(){u("sine",1680+Math.random()*240,1420,.035,.06)},scrapeMeat(){u("sine",1420+Math.random()*200,1180,.04,.07)},rimTap(M){M?(u("sine",2900,2860,.24,.1),u("sine",4130,4090,.2,.06)):u("sine",1800,1740,.09,.1)},pokeYolk(){u("sine",420,760,.075,.16,0),u("sine",680,980,.065,.1,.035)},scoopBall(){u("triangle",340,580,.08,.14)},mouthAh(){let M=480+Math.random()*70;f(M,M*1.4,M*1.24,.085,.14,0)},bite(){A(a,!1,.96,.94,1.08,.9)||u("triangle",360,220,.055,.15,0)},chew(){a.length&&Math.random()<.42&&A(a,!1,.62,.95,1.12,.42)},steam(){u("sine",1180,1480,.06,.07,0),u("sine",1480,1760,.07,.06,.05)},refillSlide(){u("sine",1400,1760,.08,.09,.05),u("sine",1760,2100,.1,.1,.16)},saveOk(){u("triangle",880,880,.1,.15,0),u("triangle",1320,1320,.13,.17,.09)},payOk(){u("triangle",1046,1046,.09,.16,0),u("triangle",1318,1318,.09,.16,.08),u("triangle",1568,1568,.12,.18,.16),u("sine",2093,2093,.18,.14,.24)},billSlap(M){let y=Math.min(M||0,7),L=[523,587,659,784,880,1046,1175,1318][y]||1046;u("triangle",280,420,.045,.15,0),u("triangle",L,L*1.03,.12,.16,.02)},coinCollect(){u("triangle",880,1175,.08,.16,0),u("sine",1318,1760,.14,.16,.06)},gibberish(M){if(A(o,!0,.9,.94,1.08,1.15))return;let y=Math.max(4,Math.min(8,M||5)),b=[540,620,710,800,910],L=0;for(let C=0;C<y;C++){let w=b[Math.floor(Math.random()*b.length)],D=.055;f(w,w*1.25,w*.95,D,.15,L),L+=D+.018}},squeak(){A(o,!0,.78,1.02,1.14,.45)||f(620,960,760,.09,.16,0)},propTap(){u("triangle",480,620,.055,.12)}}}function Xl(i,e,t){let n=new Ns,s=new Yt(new N(0,1,0),0),r=new Be,a=new N,o=null,l="mouse",c=0,h=0,p=0,d=0,m=0,x=0,A=0,u=!1;function f(_,W){let{width:R,height:S}=e.getSize();return r.x=_/Math.max(R,1)*2-1,r.y=-(W/Math.max(S,1))*2+1,n.setFromCamera(r,e.camera),n.ray}function M(_,W,R,S){let B=f(_,W);return s.constant=-(R||0),B.intersectPlane(s,S)||S.set(0,R||0,.1),S.x=Math.max(-.48,Math.min(.48,S.x)),S.z=Math.max(-.24,Math.min(.74,S.z)),S}function y(_,W,R,S){let B=f(_,W);return s.constant=-(R||0),!!B.intersectPlane(s,S)}function b(_,W,R){return M(_,W,0,R)}function L(_,W,R){if(R==="touch"){let{scale:S}=e.getSize(),B=Math.min(28,20*S);return{x:_,y:W-B}}return{x:_,y:W}}function C(_,W){let R=f(_,W),S=new N,B=y(_,W,.02,S);return{rayOrigin:R.origin.clone(),rayDir:R.direction.clone(),rawGround:B?S:null}}function w(_){if(u||o!==null||_.target&&_.target!==i)return;let W=_.pointerType==="touch",{width:R}=e.getSize();if(W&&(_.clientX<12||_.clientX>R-12))return;_.preventDefault(),o=_.pointerId,l=_.pointerType||"mouse";try{i.setPointerCapture(o)}catch(V){}let S=performance.now();c=S,x=S,h=_.clientX,p=_.clientY,d=_.clientX,m=_.clientY,A=0;let B=L(_.clientX,_.clientY,l);M(B.x,B.y,.04,a);let P=C(_.clientX,_.clientY);t.emit("input:down",{x:_.clientX,y:_.clientY,aimX:B.x,aimY:B.y,pointerType:l,ground:a.clone(),rawGround:P.rawGround,rayOrigin:P.rayOrigin,rayDir:P.rayDir})}function D(_){if(o===null||_.pointerId!==o)return;_.preventDefault();let W=performance.now(),R=Math.max(W-x,1),S=_.clientX-d,B=_.clientY-m,P=Math.hypot(S,B),V=P/R,H=Math.hypot(_.clientX-h,_.clientY-p);H>A&&(A=H),d=_.clientX,m=_.clientY,x=W;let z=L(_.clientX,_.clientY,l);M(z.x,z.y,.04,a),t.emit("input:move",{x:_.clientX,y:_.clientY,aimX:z.x,aimY:z.y,pointerType:l,ground:a.clone(),stepPx:P,speedPxMs:V,movedMax:A})}function I(_,W){if(o===null||_.pointerId!==o)return;_.preventDefault();try{i.releasePointerCapture(o)}catch(V){}o=null;let{scale:R}=e.getSize(),S=performance.now()-c,B=!W&&S<260&&A<10*R,P=C(_.clientX,_.clientY);t.emit("input:up",{x:_.clientX,y:_.clientY,isTap:B,movedMax:A,pointerType:l,rawGround:P.rawGround,rayOrigin:P.rayOrigin,rayDir:P.rayDir})}function v(_){_.target===i&&_.preventDefault()}return i.addEventListener("pointerdown",w,{passive:!1}),i.addEventListener("pointermove",D,{passive:!1}),i.addEventListener("pointerup",_=>I(_,!1),{passive:!1}),i.addEventListener("pointercancel",_=>I(_,!0),{passive:!1}),i.addEventListener("touchmove",v,{passive:!1}),{setLocked(_){u=!!_},screenToGround:b,screenToPlaneY:M,screenToPlaneUnclamped:y}}function So(i,e,t){let n=Math.max(0,Math.min(1,(t-i)/(e-i)));return n*n*(3-2*n)}function Eo(i,e,t,n,s,r,a,o){if(!i||!e)return-1;let l=(i.x-t)/r,c=(i.y-n)/a,h=(i.z-s)/o,p=e.x/r,d=e.y/a,m=e.z/o,x=p*p+d*d+m*m,A=l*p+c*d+h*m,u=l*l+c*c+h*h-1,f=A*A-x*u;if(f<0||x<=1e-8)return-1;let M=(-A-Math.sqrt(f))/x;return M>0?M:-1}function Ql(i,e,t,n){if(!i||!e||Math.abs(e.y)<1e-5)return!1;let s=(t-i.y)/e.y;return s<=0?!1:(n.set(i.x+e.x*s,t,i.z+e.z*s),!0)}var Jl={rice:["\u7C73\u996D\u88F9\u7740\u8089\u6C41\u771F\u9999","\u70ED\u4E4E\u4E4E\u7684\u771F\u8212\u670D","\u6162\u70B9\u5582\uFF0C\u5403\u5F97\u5B8C"],meat:["\u7A0D\u5FAE\u6709\u70B9\u8FA3\uFF0C\u7279\u4E0B\u996D","\u8FD9\u53E3\u8089\u672B\u591F\u9999","\u8FA3\u5F97\u521A\u597D\uFF0C\u518D\u6765\u4E00\u53E3"],egg:["\u6D41\u5FC3\u86CB\u62CC\u996D\u6700\u7A33\u4E86","\u86CB\u9EC4\u88F9\u5728\u996D\u4E0A\u597D\u9999","\u8FD9\u53E3\u6D41\u5FC3\u592A\u6EE1\u8DB3\u4E86"],curry:["\u9C7C\u86CB\u597D\u5F39\u7259","\u5496\u55B1\u5473\u591F\u8DB3","\u4E00\u53E3\u4E00\u9897\u521A\u597D"],cucumber:["\u9752\u74DC\u8106\u8106\u7684\u6B63\u597D\u89E3\u8FA3","\u56BC\u7740\u597D\u6E05\u723D"],poke:["\u6233\u6211\u5E72\u561B\uFF0C\u8FD8\u6CA1\u5403\u9971\u5462","\u809A\u5B50\u8FD8\u6709\u7A7A\u4F4D\uFF0C\u7EE7\u7EED\u5582","\u4ECA\u5929\u8FD9\u684C\u5403\u5F97\u771F\u5F00\u5FC3"]};function wm(i){let e=Jl[i]||Jl.rice;return e[Math.floor(Math.random()*e.length)]}function Zl({rig:i,rendererRig:e,input:t,food:n,frog:s,fx:r,audio:a,storage:o,checkout:l,bus:c}){let{anchors:h,meshes:p}=i,d="IDLE",m=!1,x=null,A=null,u=0,f=0,M=null,y=0,b=0,L=0,C=0,w=0,D=0,I=0,v=!1,_=0,W=!1,R=h.spoonRest.clone(),S=h.spoonRest.clone(),B=h.spoonRest.clone(),P=0,V=!1,H=0,z=0,j=0,ne=0,re=0,de=0,G=!1,$=new N,te=new N,ie=new N,X=new N,se=new N;function me(g,U){let{width:k,height:ee}=e.getSize();return U.copy(g).project(e.camera),U.x=(U.x*.5+.5)*k,U.y=(-U.y*.5+.5)*ee,U}function ue(g){if(d===g)return;let U=d;d=g,c.emit("fsm:state",{state:g,prev:U})}function F(){let{width:g,height:U}=e.getSize();return me(h.mouth,ie),{x:ie.x||g*.54,y:ie.y||U*.3}}function Ge(g,U){v=!0,_=2.3,e.setChatMode(!0),s.setChatFacing(!0);let k=wm(g),ee=Math.max(4,Math.min(8,Math.round(k.length/2.2)));s.startTalk(U||"happy",1.35),a.gibberish(ee,U||"happy"),c.emit("closeup:caption",{text:k,show:!0}),c.emit("closeup:state",{active:!0})}function xe(){!v&&_<=0||(v=!1,_=0,e.setChatMode(!1),s.setChatFacing(!1),c.emit("closeup:caption",{text:"",show:!1}),c.emit("closeup:state",{active:!1}))}function Ie(g,U,k){let ee=.038,J=Math.hypot(g-h.platePorcelain.x,U-h.platePorcelain.z),ye=h.plateRadius||.13;if(J<ye+.03){let Se=h.platePorcFloorY||.03,we=J>ye-.025;ee=Math.max(ee,k&&!we?Se+.024:Se+.044)}let ve=h.steelAxes&&h.steelAxes[0]||.149,oe=h.steelAxes&&h.steelAxes[1]||.113,ce=Math.hypot((g-h.plateSteel.x)/(ve+.025),(U-h.plateSteel.z)/(oe+.025));if(ce<1){let Se=h.plateSteelFloorY||.019,we=ce>.78;ee=Math.max(ee,k&&!we?Se+.024:Se+.044)}let Ee=(h.boxSize&&h.boxSize[0]||.2)*.5+.025,ae=(h.boxSize&&h.boxSize[2]||.158)*.5+.025;if(Math.abs(g-h.curryBox.x)<Ee&&Math.abs(U-h.curryBox.z)<ae){let Se=Math.abs(g-h.curryBox.x)>Ee-.035||Math.abs(U-h.curryBox.z)>ae-.035;ee=Math.max(ee,k&&!Se?.056:.076)}return ee}function be(g,U,k,ee){let J=F(),{scale:ye}=e.getSize(),ve=Math.hypot(g-J.x,U-J.y);if(k){let ce=1-So(42*ye,175*ye,ve),Ee=.095+(h.mouth.y-.095)*ce;t.screenToPlaneY(g,U,Ee,X);let ae=h.mouth.z+.036;X.z<ae&&Math.abs(X.x-h.frogPos.x)<.14&&(X.z=ae);let Se=Ie(X.x,X.z,!1)+.022;return X.y=Math.max(Ee,Se),X}t.screenToPlaneY(g,U,.042,X);let oe=h.frogPos.z+.11;return X.z<oe&&Math.abs(X.x-h.frogPos.x)<.13&&(X.z=oe),X.y=Ie(X.x,X.z,ee),X}function De(g){let U=g.rayOrigin,k=g.rayDir,ee=g.rawGround;if(l&&l.tryCollectBillByRay(U,k,ee))return;let J=[],ye=h.frogPos,ve=Eo(U,k,ye.x,ye.y+.158,ye.z+.015,.092,.162,.088);ve>0&&J.push({kind:"frog",t:ve});let oe=h.propStand,ce=Eo(U,k,oe.x,oe.y+.088,oe.z,.078,.105,.085);ce>0&&J.push({kind:"lying",t:ce});let Ee=h.propPivots||[],ae=[{idx:2,cy:.058,rx:.046,ry:.064,rz:.046},{idx:3,cy:.098,rx:.042,ry:.104,rz:.042},{idx:4,cy:.122,rx:.044,ry:.128,rz:.044}];for(let Se=0;Se<ae.length;Se++){let we=ae[Se],Ae=Ee[we.idx];if(!Ae)continue;let _e=Eo(U,k,Ae.x,Ae.y+we.cy,Ae.z,we.rx,we.ry,we.rz);_e>0&&J.push({kind:"prop",propIdx:we.idx,t:_e})}if(J.length>0){J.sort((we,Ae)=>we.t-Ae.t);let Se=J[0];if(Se.kind==="frog"){s.triggerPoke(),Ge("poke","shy");return}if(Se.kind==="lying"){xe(),c.emit("checkout:spitOne");return}if(Se.kind==="prop"){n.triggerPropBounce(Se.propIdx),a.propTap();return}}if(Ql(U,k,h.yolk0.y,se)&&Math.hypot(se.x-h.yolk0.x,se.z-h.yolk0.z)<=.048&&n.pokeYolk(0)){a.pokeYolk();return}if(Ql(U,k,h.yolk1.y,se)&&Math.hypot(se.x-h.yolk1.x,se.z-h.yolk1.z)<=.048&&n.pokeYolk(1)){a.pokeYolk();return}if(ee){let Se=n.hitTestZone(ee);Se&&(Se.zone==="porcelain"||Se.zone==="steel")&&a.rimTap(Se.zone==="steel")}}function Re(){if(!x)return;let g=x.foodType;x=null,n.setSpoonFoodVisual(null),y=.05,ne=.08,re=.36,L=0;let U=performance.now();w>0&&U-w<=2200?C++:C=1;let k=o.get();k.bites++,k.byFood[g]!==void 0&&k.byFood[g]++,C>k.bestCombo&&(k.bestCombo=C),k.onboarded||(k.onboarded=!0,c.emit("onboard:done")),o.scheduleSave(),a.bite(),b=s.startChew(g),ue("CHEWING");let ee=h.mouth.clone();if(g==="rice"?r.burst("rice",ee,3):g==="meat"?(r.burst("steam",ee,3),a.steam()):g==="egg"?r.burst("sparkle",ee,6):g==="curry"?r.burst("curry",ee,2):g==="cucumber"&&r.burst("cucumber",ee,4),C>=3&&n.triggerPropBounce(0),I++,I>=5){I=0;let J=g==="meat"?"spicy":"happy";setTimeout(()=>{!m&&d!=="REFILL"&&Ge(g,J)},420)}c.emit("bite:done",{foodType:g,bites:k.bites,clears:k.clears,combo:C})}function Pe(g){let U=o.get();U.clears++,o.scheduleSave(),n.triggerPropBounce(0);let k=g==="porcelain"?h.platePorcelain:g==="steel"?h.plateSteel:h.curryBox,ee=me(k,te),J=n.areAllCleared();c.emit("plate:cleared",{plateKey:g,x:ee.x,y:ee.y,clears:U.clears,bites:U.bites,allCleared:J}),J&&c.emit("meal:allCleared")}function Qe(){xe(),de=.95,G=!1,m=!1,V=!1,x=null,n.setSpoonFoodVisual(null),ue("REFILL"),a.refillSlide()}c.on("meal:serveNew",Qe),c.on("closeup:dismiss",xe),c.on("input:down",g=>{if(a.unlock(),d==="REFILL")return;let U=e.getChatBlend?e.getChatBlend():0;if(v||U>.16){xe(),W=!0,m=!0,V=!1;return}if(W=!1,m=!0,V=!!x,V){P=.08;let k=be(g.aimX,g.aimY,!0,!1);S.copy(k),B.copy(k),d!=="CHEWING"&&(a.pickup(),ue("CARRYING"))}}),c.on("input:move",g=>{if(!m||d==="REFILL")return;let{scale:U}=e.getSize();if(W){let Se=e.getChatBlend?e.getChatBlend():0;if(g.movedMax<22*U||Se>.42)return;W=!1}if(g.movedMax<6*U)return;let k=n.hitTestZone(g.ground);if(!V){V=!0,P=.08;let Se=be(g.aimX,g.aimY,!!x,!!k);S.copy(Se),B.copy(Se)}let ee=k?k.zone:null;ee!==M&&(ee==="porcelain"||ee==="steel")&&a.rimTap(ee==="steel"),M=ee;let J=be(g.aimX,g.aimY,!!x,!!k),ye=(J.x-B.x)*32;if(z+=Math.max(-8,Math.min(8,-ye)),B.copy(J),S.copy(J),!x){if(k){d==="IDLE"&&(a.pickup(),ue("SCOOPING")),k.foodType==="egg"&&!k.yolkPoked&&n.pokeYolk(k.plateIdx)&&(a.pokeYolk(),k.yolkPoked=!0),A=k,g.speedPxMs>=.03&&g.speedPxMs<=4&&(u+=g.stepPx,Math.floor(u/(24*U))>Math.floor((u-g.stepPx)/(24*U))&&(r.burst(k.foodType,S,2),k.foodType==="meat"?a.scrapeMeat(g.speedPxMs):a.scrapeRice(g.speedPxMs)));let Se=k.foodType==="cucumber"?14*U:24*U;k.foodType!=="curry"&&u>=Se&&n.consumeScoop(k)&&(x={foodType:k.foodType,plateKey:k.plateKey},u=0,f=0,d!=="CHEWING"&&ue("CARRYING"))}else u=0,f=0,A=null,d==="SCOOPING"&&ue("IDLE");return}g.speedPxMs>3.8&&r.burst(x.foodType,R,2);let ve=me(S,te),oe=F(),ce=Math.hypot(ve.x-oe.x,ve.y-oe.y),Ee=120*U,ae=78*U;if(d==="CHEWING"){ce<Ee&&D<=0&&(s.triggerShakeHead(),D=.6);return}if(d==="CARRYING"&&ce<Ee?(ue("ANTICIPATION"),a.mouthAh()):d==="ANTICIPATION"&&ce>Ee+24*U&&(ue("CARRYING"),s.setMouthOpen(0),L=0),d==="ANTICIPATION"){let Se=Math.max(0,Math.min(1,1-ce/Ee));if(s.setMouthOpen(Se*Se*(3-2*Se)),ce<ae){let we=h.mouth.clone();we.z+=.036,S.lerp(we,.28)}}}),c.on("input:up",g=>{if(d!=="REFILL"){if(m=!1,V=!1,u=0,f=0,W){W=!1;return}if(g.isTap){De(g);return}if(x&&d==="ANTICIPATION"){let{scale:U}=e.getSize(),k=me(R,te),ee=F();if(Math.hypot(k.x-ee.x,k.y-ee.y)<105*U){Re();return}}(d==="SCOOPING"||d==="CARRYING"||d==="ANTICIPATION")&&(s.setMouthOpen(0),ue("IDLE"))}}),c.on("frog:chewTick",g=>a.chew(g.foodType)),c.on("frog:expression",g=>{g.spicySuper&&(r.burst("steam",h.mouth,6),a.steam());let U=me(h.mouth,te);c.emit("hud:sticker",{label:g.label,gold:g.gold,x:U.x,y:U.y-42})});function T(g){if(y>0){y=Math.max(0,y-g);return}if(D>0&&(D-=g),_>0&&(_-=g,_<=0&&xe()),re>0){re=Math.max(0,re-g);let J=1-re/.36;e.setZoomPulse(Math.sin(J*Math.PI))}else e.setZoomPulse(0);if(m&&V&&!x&&A&&(A.foodType==="curry"||A.foodType==="cucumber")){f+=g;let J=A.foodType==="curry"?.11:.09;f>=J&&n.consumeScoop(A)&&(x={foodType:A.foodType,plateKey:A.plateKey},A.foodType==="curry"&&(a.scoopBall(),r.burst("curry",R,3)),f=0,d!=="CHEWING"&&ue("CARRYING"))}if(d==="ANTICIPATION"&&x){let{scale:J}=e.getSize(),ye=me(R,te),ve=F();Math.hypot(ye.x-ve.x,ye.y-ve.y)<50*J?(L+=g*1e3,L>=55&&Re()):L=0}if(d==="CHEWING"&&(b-=g,b<=0)){w=performance.now();let J=n.checkNewlyCleared();J&&Pe(J),ue(m&&x?"CARRYING":"IDLE")}if(d==="REFILL"){de-=g;let J=.95-Math.max(0,de);if(J<.35){let ye=So(0,.35,J);$.set(0,0,ye*.48),i.setPlateOffset("porcelain",$),i.setPlateOffset("steel",$),i.setPlateOffset("curry",$)}else if(J<.8){G||(G=!0,n.refillAll());let ye=1-So(.35,.8,J);$.set(ye*.32,0,-ye*.28),i.setPlateOffset("porcelain",$),i.setPlateOffset("steel",$),i.setPlateOffset("curry",$)}else $.set(0,0,0),i.setPlateOffset("porcelain",$),i.setPlateOffset("steel",$),i.setPlateOffset("curry",$);de<=0&&($.set(0,0,0),i.setPlateOffset("porcelain",$),i.setPlateOffset("steel",$),i.setPlateOffset("curry",$),c.emit("refill:end"),ue("IDLE"))}if(m&&V&&d!=="REFILL"){let J=P>0?34:28;P>0&&(P=Math.max(0,P-g)),R.lerp(S,1-Math.exp(-g*J))}else R.lerp(h.spoonRest,1-Math.exp(-g*12));j+=((m&&V?x?.24:.14:0)-j)*(1-Math.exp(-g*14));let k=5*Math.PI/180,ee=-45*H-8.2*z;z+=ee*g,H=Math.max(-k,Math.min(k,H+z*g)),p.spoon.position.copy(R),ne>0&&(ne=Math.max(0,ne-g),p.spoon.position.x+=(Math.random()-.5)*.004),p.spoon.rotation.set(0,h.spoonRestYaw||-.6435,H+j),s.setLookTarget(R,d==="ANTICIPATION")}return{update:T,getState(){return d},isCloseupActive(){return v},dismissCloseup:xe,getMouthScreenPos:F,testTrigger(g,U){if(g==="pokeYolk")return n.pokeYolk(U||0),a.pokeYolk(),!0;if(g==="feed"){let k=U||"meat";return x={foodType:k,plateKey:"porcelain"},n.setSpoonFoodVisual(k),Re(),!0}return g==="refill"?(Qe(),!0):g==="tapProp"?((U||0)===0?c.emit("checkout:spitOne"):(n.triggerPropBounce(U||0),a.propTap()),!0):g==="pokeFrog"?(v?xe():(s.triggerPoke(),Ge("poke","shy")),!0):!1}}}function Kl({storage:i,audio:e,bus:t}){let n=document.getElementById("hud"),s=document.getElementById("stat-bites"),r=document.getElementById("stat-coins"),a=document.getElementById("bar-porcelain"),o=document.getElementById("bar-steel"),l=document.getElementById("bar-curry"),c=document.getElementById("btn-mute"),h=document.getElementById("icon-sound-on"),p=document.getElementById("icon-sound-off"),d=document.getElementById("btn-checkout"),m=document.getElementById("btn-card"),x=document.getElementById("sticker"),A=document.getElementById("combo-tag"),u=document.getElementById("stamp"),f=document.getElementById("onboard"),M=document.getElementById("toast-tip"),y=document.getElementById("closeup-caption"),b=0,L=0,C=0,w=0,D=0,I=!1,v=!1;function _(){n&&n.classList.toggle("is-dimmed",I||v)}function W(P,V){!M||!P||(M.textContent=P,M.classList.add("is-show"),clearTimeout(w),w=setTimeout(()=>M.classList.remove("is-show"),V||2e3))}function R(P){let V=i.get();if(s&&(s.textContent=V.bites+" \u53E3"),r&&(r.textContent=V.naiwaCoins.toLocaleString()+" \u5976\u5E01",P&&(r.classList.add("is-bump"),clearTimeout(D),D=setTimeout(()=>r.classList.remove("is-bump"),220))),m){let H=V.bites<1&&V.clears<1;m.disabled=H,m.title=H?"\u5582\u7B2C\u4E00\u53E3\u540E\u751F\u6210\u6218\u7EE9\u5361":"\u67E5\u770B\u6218\u7EE9\u5361"}}function S(){if(!c)return;let P=e.isMuted();c.classList.toggle("is-muted",P),c.setAttribute("aria-pressed",P?"true":"false"),c.setAttribute("aria-label",P?"\u5F00\u542F\u58F0\u97F3":"\u9759\u97F3"),h&&(h.style.display=P?"none":"block"),p&&(p.style.display=P?"block":"none")}function B(){c&&(c.disabled=!1,c.addEventListener("click",()=>{e.unlock();let P=!e.isMuted();e.setMuted(P),i.get().muted=P,i.scheduleSave(),S()})),d&&(d.disabled=!1,d.addEventListener("click",()=>{e.unlock(),t.emit("checkout:open")})),m&&m.addEventListener("click",()=>{m.disabled||t.emit("card:open")}),R(!1),S(),f&&!i.get().onboarded&&f.classList.add("is-show")}return t.on("food:ratios",P=>{a&&a.style.setProperty("--v",Math.max(0,Math.min(1,P.porcelain)).toFixed(3)),o&&o.style.setProperty("--v",Math.max(0,Math.min(1,P.steel)).toFixed(3)),l&&l.style.setProperty("--v",Math.max(0,Math.min(1,P.curry)).toFixed(3))}),t.on("checkout:status",({canPay:P,allCleared:V})=>{d&&d.classList.toggle("is-ready",!!(P||V))}),t.on("fsm:state",({state:P})=>{I=P==="CARRYING"||P==="ANTICIPATION",_()}),t.on("closeup:state",({active:P})=>{v=!!P,_()}),t.on("closeup:caption",({text:P,show:V})=>{y&&(V&&P?(y.textContent=P,y.classList.add("is-show")):y.classList.remove("is-show"))}),t.on("hud:toast",({text:P,duration:V})=>{W(P,V)}),t.on("bite:done",({combo:P})=>{R(!1),P>=3&&A&&(A.textContent="\xD7"+P,A.style.left="54%",A.style.top="18%",A.classList.add("is-show"),clearTimeout(L),L=setTimeout(()=>A.classList.remove("is-show"),1e3))}),t.on("coins:updated",({delta:P})=>{R(!!(P&&P>0))}),t.on("hud:sticker",({label:P,gold:V,x:H,y:z})=>{if(!x||!P)return;let j=window.innerWidth||390,ne=Math.max(56,Math.min(j-56,H)),re=Math.max(88,z);x.textContent=P,x.className=V?"is-gold":"",x.style.left=ne+"px",x.style.top=re+"px",x.offsetWidth,x.classList.add("is-show"),clearTimeout(b),b=setTimeout(()=>x.classList.remove("is-show"),920)}),t.on("plate:cleared",({x:P,y:V,allCleared:H})=>{R(!1),u&&(u.style.left=P+"px",u.style.top=V+"px",u.classList.add("is-show"),clearTimeout(C),C=setTimeout(()=>u.classList.remove("is-show"),860)),H&&d&&(d.classList.add("is-ready"),d.classList.remove("is-pulse"),d.offsetWidth,d.classList.add("is-pulse"))}),t.on("onboard:done",()=>{f&&f.classList.remove("is-show")}),{initControls:B,updateStats:R,showToast:W}}var jl=5e4,Tm=7,bo=["\u5410\u5E01\u5566","\u5657\uFF0C\u5410\u4E86","\u62FF\u53BB\u82B1"],$l=[{x:.16,z:-.05,yaw:-.25},{x:.04,z:-.03,yaw:-.08},{x:.24,z:.03,yaw:.18},{x:-.05,z:-.06,yaw:.14},{x:.12,z:.04,yaw:-.34},{x:.28,z:-.08,yaw:-.12},{x:0,z:.05,yaw:.24}];function ec({rig:i,rendererRig:e,food:t,frog:n,fx:s,audio:r,storage:a,bus:o}){let l=document.getElementById("checkout-modal"),c=document.getElementById("checkout-items"),h=document.getElementById("checkout-total"),p=document.getElementById("checkout-balance"),d=document.getElementById("checkout-paid-stamp"),m=document.getElementById("checkout-note"),x=document.getElementById("btn-checkout-close"),A=document.getElementById("btn-pay-coins"),u=document.getElementById("btn-new-table"),f=document.getElementById("btn-checkout-card"),M=i&&i.billPool?i.billPool:[],y=i&&i.anchors&&i.anchors.propStand?i.anchors.propStand:new N(.268,0,-.245),b=!1,L=!1,C=0,w=null,D=0,I=-1,v=[],_=new N;function W(te){if(!e)return{x:200,y:240};let{width:ie,height:X}=e.getSize();return _.copy(te).project(e.camera),{x:(_.x*.5+.5)*ie,y:(-_.y*.5+.5)*X}}function R(){if(!t)return;let te=a.get(),ie=t.getMealSummary(),X=ie.hasAnyEaten&&ie.total>0&&te.naiwaCoins>=ie.total;o.emit("checkout:status",{canPay:X,allCleared:ie.allCleared,hasAnyEaten:ie.hasAnyEaten,total:ie.total})}function S(){D=0,v.length=0;for(let te=0;te<M.length;te++)M[te].visible=!1,M[te].scale.set(1,1,1);R()}function B(){let te=0;for(let ie=0;ie<v.length;ie++)(v[ie].state==="ON_TABLE"||v[ie].state==="FLYING")&&te++;return te}function P(){let te=Math.floor(Math.random()*bo.length);return te===I&&(te=(te+1)%bo.length),I=te,bo[te]}function V(){let te=new N(y.x,y.y+.145,y.z),ie=W(te);if(D>=Tm||D>=M.length){t&&t.triggerPropBounce(0),r.squeak(),o.emit("hud:sticker",{label:"\u5410\u7A7A\u5566",gold:!1,x:ie.x,y:ie.y-12});return}let X=D;D++;let se=M[X];se.visible=!0,se.scale.set(1,1,1);let me=$l[X%$l.length],ue=new N(y.x-.015,y.y+.095,y.z+.04),F=new N(me.x+(Math.random()-.5)*.016,.008+X*.0024,me.z+(Math.random()-.5)*.016),Ge=me.yaw+(Math.random()-.5)*.12;se.position.copy(ue),se.rotation.set(.45,Ge-.9,.2),t&&t.triggerPropBounce(0),s&&s.burst("sparkle",ue,4),v.push({mesh:se,slotIdx:X,state:"FLYING",start:ue,end:F,startYaw:Ge-.9,targetYaw:Ge,t:0,dur:.28}),o.emit("hud:sticker",{label:P(),gold:!1,x:ie.x,y:ie.y-12})}function H(te){let ie=v[te],X=ie.mesh.position.clone();ie.state="COLLECTING",ie.t=0,ie.dur=.22,ie.start.copy(ie.mesh.position);let se=a.get();se.naiwaCoins+=jl,a.scheduleSave(),r.coinCollect(),s&&s.burst("sparkle",X,7);let me=W(X);return o.emit("hud:sticker",{label:"+50,000",gold:!0,x:me.x,y:me.y-8}),o.emit("coins:updated",{naiwaCoins:se.naiwaCoins,delta:jl}),R(),!0}function z(te,ie,X){let se=-1,me=1/0;if(te&&ie&&Math.abs(ie.y)>1e-4)for(let ue=v.length-1;ue>=0;ue--){let F=v[ue];if(F.state!=="ON_TABLE"&&!(F.state==="FLYING"&&F.t>=.65))continue;let xe=(F.mesh.position.y-te.y)/ie.y;if(xe<=0)continue;let Ie=te.x+ie.x*xe,be=te.z+ie.z*xe,De=Ie-F.mesh.position.x,Re=be-F.mesh.position.z,Pe=Math.cos(-F.mesh.rotation.y),Qe=Math.sin(-F.mesh.rotation.y),T=De*Pe-Re*Qe,g=De*Qe+Re*Pe;if(Math.abs(T)<=.074&&Math.abs(g)<=.042){let U=T/.074*(T/.074)+g/.042*(g/.042);U<me&&(me=U,se=ue)}}else if(X)for(let ue=v.length-1;ue>=0;ue--){let F=v[ue];if(F.state!=="ON_TABLE")continue;let Ge=Math.hypot(X.x-F.end.x,X.z-F.end.z);Ge<.088&&Ge<me&&(me=Ge,se=ue)}return se<0?!1:H(se)}function j(te){for(let ie=0;ie<v.length;ie++){let X=v[ie];if(X.state==="FLYING"){X.t=Math.min(1,X.t+te/X.dur);let se=1-Math.pow(1-X.t,3);X.mesh.position.lerpVectors(X.start,X.end,se),X.mesh.position.y+=Math.sin(X.t*Math.PI)*.095,X.mesh.rotation.x=(1-se)*.45,X.mesh.rotation.z=(1-se)*.2,X.mesh.rotation.y=X.startYaw+(X.targetYaw-X.startYaw)*se,X.t>=1&&(X.state="ON_TABLE",X.mesh.position.copy(X.end),X.mesh.rotation.set(0,X.targetYaw,0),r.billSlap(X.slotIdx),s&&s.burst("sparkle",X.end,4))}else if(X.state==="COLLECTING"){X.t=Math.min(1,X.t+te/X.dur);let se=X.t*X.t;X.mesh.position.y=X.start.y+se*.14,X.mesh.rotation.y+=te*7;let me=Math.max(.01,1-se);X.mesh.scale.set(me,me,me),X.t>=1&&(X.state="DONE",X.mesh.visible=!1)}}}function ne(te){m&&(m.textContent=te||"",m.classList.toggle("is-empty",!te))}function re(){let te=a.get(),ie=t.getMealSummary();if(C=ie.total,p&&(p.textContent=te.naiwaCoins.toLocaleString()+" \u5976\u5E01"),h&&(h.textContent=C.toLocaleString()+" \u5976\u5E01"),d&&d.classList.toggle("is-show",L),c){c.innerHTML="";for(let se=0;se<ie.items.length;se++){let me=ie.items[se],ue=document.createElement("div");ue.className="bill-row"+(me.touched?"":" is-muted");let F=document.createElement("span");F.className="bill-name",F.textContent=me.cleared?me.name+" \xB7 \u5149\u76D8":me.name;let Ge=document.createElement("span");Ge.className="bill-price",Ge.textContent=me.touched?me.price.toLocaleString():"\u2014",ue.appendChild(F),ue.appendChild(Ge),c.appendChild(ue)}}if(L){ne(""),A&&(A.style.display="none"),u&&(u.style.display="inline-flex"),f&&(f.style.display="inline-flex");return}u&&(u.style.display="none"),f&&(f.style.display="none"),A&&(A.style.display="inline-flex");let X=B();if(!ie.hasAnyEaten)ne("\u8FD8\u6CA1\u52A8\u52FA\u5462\u3002"),A&&(A.textContent="\u56DE\u53BB\u5582\u996D",A.dataset.mode="back",A.classList.remove("is-primary"));else if(te.naiwaCoins<C){let se=C-te.naiwaCoins;X>0?(ne("\u684C\u4E0A\u7684\u5976\u5E01\u8FD8\u6CA1\u6361\u3002"),A&&(A.textContent="\u56DE\u53BB\u6361\u5E01",A.dataset.mode="guide",A.classList.remove("is-primary"))):(ne("\u8FD8\u5DEE "+se.toLocaleString()+" \u5976\u5E01\uFF0C\u6233\u8EBA\u86D9\u5410\u5E01\u3002"),A&&(A.textContent="\u53BB\u627E\u8EBA\u86D9",A.dataset.mode="guide",A.classList.remove("is-primary")))}else ne(""),A&&(A.textContent="\u7ED3\u8D26",A.dataset.mode="pay",A.classList.add("is-primary"))}function de(){b||(b=!0,L=!1,w=document.activeElement,re(),l&&l.classList.add("is-open"),A&&A.style.display!=="none"&&A.focus())}function G(){b&&(b=!1,l&&l.classList.remove("is-open"),w&&typeof w.focus=="function"&&w.focus(),w=null)}function $(){r.unlock();let te=A?A.dataset.mode:"pay";if(te==="back"){G();return}if(te==="guide"){let X=B();if(G(),X===0){if(t&&t.triggerPropBounce(0),s){let se=y.clone();se.y+=.11,s.burst("sparkle",se,8)}r.squeak()}return}let ie=a.get();ie.naiwaCoins<C||C<=0||(ie.naiwaCoins-=C,ie.totalSpent+=C,ie.billsPaid+=1,a.flush(),L=!0,r.payOk(),n.startTalk("happy",1.2),o.emit("coins:updated",{naiwaCoins:ie.naiwaCoins,delta:-C}),o.emit("checkout:paid",{paid:C,naiwaCoins:ie.naiwaCoins}),R(),re(),u&&u.focus())}return x&&x.addEventListener("click",G),A&&A.addEventListener("click",$),u&&u.addEventListener("click",()=>{G(),S(),o.emit("meal:serveNew")}),f&&f.addEventListener("click",()=>{G(),o.emit("card:open")}),l&&l.addEventListener("click",te=>{te.target===l&&G()}),o.on("checkout:open",de),o.on("checkout:spitOne",V),o.on("meal:serveNew",S),o.on("bite:done",R),{open:de,close:G,update:j,spitOneBill:V,tryCollectBillByRay:z,tryCollectBillAt(te){return z(null,null,te)},isOpen(){return b}}}var Cm={rice:"\u9999\u55B7\u55B7\u6CF0\u7C73\u996D",meat:"\u560E\u629B\u8FA3\u8089\u672B",egg:"\u7126\u8106\u6D41\u5FC3\u86CB",cucumber:"\u8106\u723D\u9752\u74DC\u7247",curry:"\u5496\u55B1\u9C7C\u86CB\u4E38"};function tc(i,e,t,n,s,r){i.beginPath(),i.moveTo(e+r,t),i.arcTo(e+n,t,e+n,t+s,r),i.arcTo(e+n,t+s,e,t+s,r),i.arcTo(e,t+s,e,t,r),i.arcTo(e,t,e+n,t,r),i.closePath()}function nc({rendererRig:i,rig:e,storage:t,audio:n,bus:s}){let r=document.getElementById("card-modal"),a=document.getElementById("card-sheet"),o=document.getElementById("card-img"),l=document.getElementById("btn-card-close"),c=document.getElementById("btn-save"),h=document.getElementById("btn-post");function p(C){a&&a.setAttribute("data-hint",C||"")}let d="",m=!1,x=null;function A(){m||(m=!0,x=document.activeElement,s.emit("loop:pause",!0),d=f(),o&&d&&(o.src=d),p(""),c&&(c.classList.remove("is-saved"),c.textContent="\u4FDD\u5B58\u56FE\u7247"),r&&r.classList.add("is-open"),h&&h.focus())}function u(){m&&(m=!1,r&&r.classList.remove("is-open"),s.emit("loop:pause",!1),x&&typeof x.focus=="function"&&x.focus(),x=null)}function f(){let D=document.createElement("canvas");D.width=1080,D.height=1440;let I=D.getContext("2d");if(!I)return"";I.fillStyle="#D6BF98",I.fillRect(0,0,1080,1440),I.fillStyle="rgba(31, 26, 23, 0.035)";for(let X=0;X<180;X++){let se=X*197%1080,me=X*313%1440;I.fillRect(se,me,3,3)}let v=48,_='"PingFang SC","Noto Sans SC","Helvetica Neue",Arial,sans-serif',W='"DIN Alternate","Roboto Condensed",'+_,R=new Date,S=R.getFullYear()+"."+String(R.getMonth()+1).padStart(2,"0")+"."+String(R.getDate()).padStart(2,"0");I.fillStyle="#1F1A17",I.font="700 40px "+_,I.textBaseline="top",I.textAlign="left",I.fillText("\u0E1C\u0E31\u0E14\u0E01\u0E30\u0E40\u0E1E\u0E23\u0E32 \xB7 \u5976\u86D9\u5E72\u996D\u6863",v,v),I.textAlign="right",I.font="700 34px "+W,I.fillStyle="rgba(31, 26, 23, 0.72)",I.fillText(S,1080-v,v+4),I.save(),I.strokeStyle="rgba(31, 26, 23, 0.4)",I.lineWidth=3,I.setLineDash([12,10]),I.beginPath(),I.moveTo(v,114),I.lineTo(1080-v,114),I.stroke(),I.restore();let{renderer:B,camera:P}=i,V=P.position.clone(),H=P.quaternion.clone(),z=P.aspect;P.position.set(.05,.65,.66),P.lookAt(.03,.16,-.04),P.aspect=984/720,P.updateProjectionMatrix(),B.render(e.scene,P);let j=v,ne=142,re=984,de=720;I.save(),tc(I,j,ne,re,de,24),I.fillStyle="#F3EAD8",I.fill(),I.clip();try{I.drawImage(B.domElement,j+10,ne+10,re-20,de-20)}catch(X){}I.restore(),P.position.copy(V),P.quaternion.copy(H),P.aspect=z,P.updateProjectionMatrix(),B.render(e.scene,P),I.save(),tc(I,j,ne,re,de,24),I.strokeStyle="#1F1A17",I.lineWidth=4,I.stroke(),I.restore();let G=t.get(),$=t.getFavoriteFood(),te=Cm[$]||"\u560E\u629B\u8FA3\u8089\u672B",ie=t.getTitle();I.textAlign="left",I.fillStyle="rgba(31, 26, 23, 0.65)",I.font="500 36px "+_,I.fillText("\u5DF2\u5582",v,924),I.fillStyle="#1F1A17",I.font="800 96px "+W,I.fillText(G.bites+" \u53E3",v+150,892),I.fillStyle="rgba(31, 26, 23, 0.65)",I.font="500 36px "+_,I.fillText("\u6700\u7231",v,1044),I.fillStyle="#D3432A",I.font="800 56px "+_,I.fillText(te,v+150,1028),I.fillStyle="#1F1A17",I.font="700 38px "+W,I.fillText("\u5149\u76D8  "+G.clears+" \u6B21",v,1134),I.fillText("\u5976\u5E01\u6D88\u8D39  "+(G.totalSpent||0).toLocaleString(),v+380,1134),I.save(),I.strokeStyle="rgba(31, 26, 23, 0.4)",I.lineWidth=3,I.setLineDash([12,10]),I.beginPath(),I.moveTo(v,1212),I.lineTo(1080-v,1212),I.stroke(),I.restore(),I.fillStyle="#1F1A17",I.font="700 42px "+_,I.fillText("\u79F0\u53F7\uFF1A"+ie,v,1252),I.fillStyle="rgba(31, 26, 23, 0.6)",I.font="500 28px "+_,I.fillText("\u5C0F\u7EA2\u4E66\u641C\u300C\u560E\u629B\u996D\u5582\u5976\u86D9\u300D",v,1344),I.save(),I.translate(1080-v-110,1300),I.rotate(-12*Math.PI/180),I.strokeStyle="#D3432A",I.lineWidth=7,I.beginPath(),I.arc(0,0,74,0,Math.PI*2),I.stroke(),I.lineWidth=3,I.beginPath(),I.arc(0,0,62,0,Math.PI*2),I.stroke(),I.fillStyle="#D3432A",I.font="800 44px "+_,I.textAlign="center",I.textBaseline="middle",I.fillText("\u5149\u76D8",0,2),I.restore();try{return D.toDataURL("image/jpeg",.88)}catch(X){return""}}function M(){c&&(c.classList.add("is-saved"),c.textContent="\u5DF2\u4FDD\u5B58 \u2713"),p("\u6218\u7EE9\u5361\u5DF2\u4FDD\u5B58\u5230\u76F8\u518C"),n.saveOk()}function y(){p("\u957F\u6309\u56FE\u7247\u4FDD\u5B58")}function b(){if(d){try{let C=window.xhs&&window.xhs.miniTool;if(C&&typeof C.saveImageToPhotosAlbum=="function"){let w=C.saveImageToPhotosAlbum({filePath:d,base64:d,success:M,fail:y});w&&typeof w.then=="function"&&w.then(M,y);return}}catch(C){}y()}}function L(){if(d){try{let C=window.xhs&&window.xhs.miniTool;if(C&&typeof C.postNote=="function"){let w=t.get(),D=C.postNote({title:"\u6211\u7ED9\u5976\u86D9\u5582\u4E86 "+w.bites+" \u53E3\u560E\u629B\u996D\uFF01",image:d,images:[d],success:M,fail:y});D&&typeof D.then=="function"&&D.then(M,y);return}}catch(C){}y()}}return l&&l.addEventListener("click",u),c&&c.addEventListener("click",b),h&&h.addEventListener("click",L),r&&r.addEventListener("click",C=>{C.target===r&&u()}),s.on("card:open",A),{open:A,close:u,isOpen(){return m},getLastDataUrl(){return d}}}function ic({rendererRig:i,rig:e,fx:t,audio:n,storage:s,fsm:r,card:a,bus:o}){let l=i.renderer.domElement,c=s.get().quality||"auto",h=0,p=0,d=60,m=!1,x=!1,A=!1;function u(M){c=M,M==="low"?(i.setDprCap(1),e.setLowQuality(!0),t.setLowQuality(!0)):M==="mid"?(i.setDprCap(1.25),e.setLowQuality(!1),t.setLowQuality(!1)):(i.setDprCap(1.5),e.setLowQuality(!1),t.setLowQuality(!1)),t.setDprScale(i.getDprCap()),s.get().quality=M,s.scheduleSave()}c==="low"||c==="mid"?u(c):t.setDprScale(i.getDprCap());function f(M){M<=0||(h++,p+=M,p>=2&&(d=h/p,h=0,p=0,d<30&&c!=="low"?u("low"):d<45&&c==="auto"&&u("mid")))}return document.addEventListener("visibilitychange",()=>{document.hidden?(x=!0,n.suspend(),s.flush()):(x=!1,n.resume(),o.emit("loop:resetClock"))}),l.addEventListener("webglcontextlost",M=>{M.preventDefault(),A=!0;let y=document.getElementById("poster"),b=document.getElementById("poster-status");b&&(b.textContent="\u8F7B\u70B9\u6062\u590D"),y&&(y.classList.remove("is-hidden"),y.style.display="flex")},!1),l.addEventListener("webglcontextrestored",()=>{A=!1,i.resize();let M=document.getElementById("poster");M&&M.classList.add("is-hidden"),o.emit("loop:resetClock")},!1),o.on("loop:pause",M=>{m=!!M,m||o.emit("loop:resetClock")}),window.__GAPAO_DEBUG__={getStats(){let M=i.renderer.info.render;return{calls:M.calls,triangles:M.triangles,fps:Math.round(d),quality:c,dpr:i.getDprCap(),state:r.getState(),domNodes:document.querySelectorAll("*").length,storage:s.get()}},testTrigger(M,y){return M==="openCard"?(a.open(),!0):M==="closeCard"?(a.close(),!0):r.testTrigger(M,y)}},{tickFps:f,isPaused(){return m||x||A}}}function wo(){let i=document.getElementById("poster-status"),e=document.getElementById("poster");i&&(i.textContent="\u8F7B\u70B9\u91CD\u8BD5"),e&&e.addEventListener("click",()=>{window.location.reload()},{once:!0})}async function sc(){Ze.enabled=!1;let i=document.getElementById("stage");if(!i)return;let e=Sl(),t=bl(),n=await t.load(),s,r;try{r=wl(),s=Tl(i,r.meta?r.meta.camera:null)}catch(b){wo();return}let a=Bl(r,n.quality),o=kl(a,e),l=ql(a,e),c=Gl(a.scene,e),h=Yl(n.muted),p=Xl(i,s,e),d=ec({rig:a,rendererRig:s,food:o,frog:l,fx:c,audio:h,storage:t,bus:e}),m=Zl({rig:a,rendererRig:s,input:p,food:o,frog:l,fx:c,audio:h,storage:t,checkout:d,bus:e}),x=Kl({storage:t,audio:h,bus:e}),A=nc({rendererRig:s,rig:a,storage:t,audio:h,bus:e}),u=ic({rendererRig:s,rig:a,fx:c,audio:h,storage:t,fsm:m,card:A,bus:e});x.initControls(),window.addEventListener("resize",s.resize),window.addEventListener("keydown",b=>{b.key==="Escape"&&(A.isOpen()?A.close():d.isOpen()?d.close():m.isCloseupActive()&&m.dismissCloseup())}),e.on("fsm:state",({state:b})=>{p.setLocked(b==="REFILL")});let f=performance.now(),M=!1;e.on("loop:resetClock",()=>{f=performance.now()});function y(b){if(window.requestAnimationFrame(y),u.isPaused())return;let L=(b-f)*.001;f=b;let C=Math.min(Math.max(L,.001),.033);if(s.update(C),m.update(C),o.update(C),l.update(C),c.update(C),d.update(C),u.tickFps(C),s.renderer.render(a.scene,s.camera),!M){M=!0;let w=document.getElementById("poster");w&&(w.classList.add("is-hidden"),setTimeout(()=>{w.parentNode&&w.classList.contains("is-hidden")&&(w.style.display="none")},260))}}window.requestAnimationFrame(y)}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",()=>{sc().catch(wo)}):sc().catch(wo);})();
