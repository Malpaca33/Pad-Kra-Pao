(()=>{var So="162";var wc=0,Fo=1,Ec=2;var pl=1,bc=2,on=3,je=0,Le=1,Ae=2,An=0,Mn=1,Oo=2,zo=3,ko=4,Tc=5,On=100,Cc=101,Rc=102,Ho=103,qo=104,Pc=200,Ic=201,Lc=202,Dc=203,Nr=204,Br=205,Vc=206,Uc=207,Nc=208,Bc=209,Fc=210,Oc=211,zc=212,kc=213,Hc=214,qc=0,Gc=1,Wc=2,ys=3,Yc=4,Xc=5,Qc=6,Jc=7,ml=0,Zc=1,Kc=2,_n=0,jc=1,$c=2,tu=3,eu=4,nu=5,iu=6,su=7;var gl=300,Ai=301,Mi=302,Fr=303,Or=304,qs=306,zr=1e3,Ie=1001,kr=1002,ye=1003,Go=1004;var Ri=1005;var ve=1006,ir=1007;var kn=1008;var Sn=1009,ru=1010,ou=1011,wo=1012,xl=1013,vn=1014,Ze=1015,Fi=1016,vl=1017,yl=1018,Hn=1020,au=1021,Xe=1023,lu=1024,cu=1025,qn=1026,_i=1027,Al=1028,Ml=1029,uu=1030,_l=1031,Sl=1033,sr=33776,rr=33777,or=33778,ar=33779,Wo=35840,Yo=35841,Xo=35842,Qo=35843,wl=36196,Jo=37492,Zo=37496,Ko=37808,jo=37809,$o=37810,ta=37811,ea=37812,na=37813,ia=37814,sa=37815,ra=37816,oa=37817,aa=37818,la=37819,ca=37820,ua=37821,lr=36492,ha=36494,fa=36495,hu=36283,da=36284,pa=36285,ma=36286;var As=2300,Ms=2301,cr=2302,ga=2400,xa=2401,va=2402;var fu=3200,du=3201,pu=0,mu=1,Ke="",ke="srgb",Tn="srgb-linear",Eo="display-p3",Gs="display-p3-linear",_s="linear",re="srgb",Ss="rec709",ws="p3";var jn=7680;var ya=519,gu=512,xu=513,vu=514,El=515,yu=516,Au=517,Mu=518,_u=519,Aa=35044;var Ma="300 es",Hr=1035,an=2e3,Es=2001,wn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Se=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ur=Math.PI/180,qr=180/Math.PI;function Gi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Se[i&255]+Se[i>>8&255]+Se[i>>16&255]+Se[i>>24&255]+"-"+Se[t&255]+Se[t>>8&255]+"-"+Se[t>>16&15|64]+Se[t>>24&255]+"-"+Se[e&63|128]+Se[e>>8&255]+"-"+Se[e>>16&255]+Se[e>>24&255]+Se[n&255]+Se[n>>8&255]+Se[n>>16&255]+Se[n>>24&255]).toLowerCase()}function Pe(i,t,e){return Math.max(t,Math.min(e,i))}function Su(i,t){return(i%t+t)%t}function hr(i,t,e){return(1-e)*i+e*t}function _a(i){return(i&i-1)===0&&i!==0}function Gr(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Pi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Re(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ot=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Jt=class i{constructor(t,e,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],f=n[7],h=n[2],g=n[5],x=n[8],v=s[0],p=s[3],d=s[6],_=s[1],y=s[4],E=s[7],P=s[2],S=s[5],T=s[8];return r[0]=a*v+o*_+l*P,r[3]=a*p+o*y+l*S,r[6]=a*d+o*E+l*T,r[1]=c*v+u*_+f*P,r[4]=c*p+u*y+f*S,r[7]=c*d+u*E+f*T,r[2]=h*v+g*_+x*P,r[5]=h*p+g*y+x*S,r[8]=h*d+g*E+x*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],f=u*a-o*c,h=o*l-u*r,g=c*r-a*l,x=e*f+n*h+s*g;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/x;return t[0]=f*v,t[1]=(s*c-u*n)*v,t[2]=(o*n-s*a)*v,t[3]=h*v,t[4]=(u*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=g*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(fr.makeScale(t,e)),this}rotate(t){return this.premultiply(fr.makeRotation(-t)),this}translate(t,e){return this.premultiply(fr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},fr=new Jt;function bl(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function bs(i){return document.createElement(i)}function wu(){let i=bs("canvas");return i.style.display="block",i}var Sa={};function Eu(i){i in Sa||(Sa[i]=!0,console.warn(i))}var wa=new Jt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Ea=new Jt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Qi={[Tn]:{transfer:_s,primaries:Ss,toReference:i=>i,fromReference:i=>i},[ke]:{transfer:re,primaries:Ss,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[Gs]:{transfer:_s,primaries:ws,toReference:i=>i.applyMatrix3(Ea),fromReference:i=>i.applyMatrix3(wa)},[Eo]:{transfer:re,primaries:ws,toReference:i=>i.convertSRGBToLinear().applyMatrix3(Ea),fromReference:i=>i.applyMatrix3(wa).convertLinearToSRGB()}},bu=new Set([Tn,Gs]),te={enabled:!0,_workingColorSpace:Tn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!bu.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;let n=Qi[t].toReference,s=Qi[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return Qi[i].primaries},getTransfer:function(i){return i===Ke?_s:Qi[i].transfer}};function vi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function dr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var $n,Ts=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{$n===void 0&&($n=bs("canvas")),$n.width=t.width,$n.height=t.height;let n=$n.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=$n}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=bs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=vi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(vi(e[n]/255)*255):e[n]=vi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Tu=0,Cs=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Tu++}),this.uuid=Gi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(pr(s[a].image)):r.push(pr(s[a]))}else r=pr(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function pr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ts.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Cu=0,Te=class i extends wn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ie,s=Ie,r=ve,a=kn,o=Xe,l=Sn,c=i.DEFAULT_ANISOTROPY,u=Ke){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cu++}),this.uuid=Gi(),this.name="",this.source=new Cs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ot(0,0),this.repeat=new Ot(1,1),this.center=new Ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==gl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case zr:t.x=t.x-Math.floor(t.x);break;case Ie:t.x=t.x<0?0:1;break;case kr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case zr:t.y=t.y-Math.floor(t.y);break;case Ie:t.y=t.y<0?0:1;break;case kr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}};Te.DEFAULT_IMAGE=null;Te.DEFAULT_MAPPING=gl;Te.DEFAULT_ANISOTROPY=1;var Me=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],f=l[8],h=l[1],g=l[5],x=l[9],v=l[2],p=l[6],d=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-v)<.01&&Math.abs(x-p)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+v)<.1&&Math.abs(x+p)<.1&&Math.abs(c+g+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,E=(g+1)/2,P=(d+1)/2,S=(u+h)/4,T=(f+v)/4,B=(x+p)/4;return y>E&&y>P?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=S/n,r=T/n):E>P?E<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),n=S/s,r=B/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=T/r,s=B/r),this.set(n,s,r,e),this}let _=Math.sqrt((p-x)*(p-x)+(f-v)*(f-v)+(h-u)*(h-u));return Math.abs(_)<.001&&(_=1),this.x=(p-x)/_,this.y=(f-v)/_,this.z=(h-u)/_,this.w=Math.acos((c+g+d-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Wr=class extends wn{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Me(0,0,t,e),this.scissorTest=!1,this.viewport=new Me(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ve,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0,count:1},n);let r=new Te(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Cs(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ln=class extends Wr{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Rs=class extends Te{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ye,this.minFilter=ye,this.wrapR=Ie,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Yr=class extends Te{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ye,this.minFilter=ye,this.wrapR=Ie,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var En=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],f=n[s+3],h=r[a+0],g=r[a+1],x=r[a+2],v=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f;return}if(o===1){t[e+0]=h,t[e+1]=g,t[e+2]=x,t[e+3]=v;return}if(f!==v||l!==h||c!==g||u!==x){let p=1-o,d=l*h+c*g+u*x+f*v,_=d>=0?1:-1,y=1-d*d;if(y>Number.EPSILON){let P=Math.sqrt(y),S=Math.atan2(P,d*_);p=Math.sin(p*S)/P,o=Math.sin(o*S)/P}let E=o*_;if(l=l*p+h*E,c=c*p+g*E,u=u*p+x*E,f=f*p+v*E,p===1-o){let P=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=P,c*=P,u*=P,f*=P}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],f=r[a],h=r[a+1],g=r[a+2],x=r[a+3];return t[e]=o*x+u*f+l*g-c*h,t[e+1]=l*x+u*h+c*f-o*g,t[e+2]=c*x+u*g+o*h-l*f,t[e+3]=u*x-o*f-l*h-c*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),f=o(r/2),h=l(n/2),g=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=h*u*f+c*g*x,this._y=c*g*f-h*u*x,this._z=c*u*x+h*g*f,this._w=c*u*f-h*g*x;break;case"YXZ":this._x=h*u*f+c*g*x,this._y=c*g*f-h*u*x,this._z=c*u*x-h*g*f,this._w=c*u*f+h*g*x;break;case"ZXY":this._x=h*u*f-c*g*x,this._y=c*g*f+h*u*x,this._z=c*u*x+h*g*f,this._w=c*u*f-h*g*x;break;case"ZYX":this._x=h*u*f-c*g*x,this._y=c*g*f+h*u*x,this._z=c*u*x-h*g*f,this._w=c*u*f+h*g*x;break;case"YZX":this._x=h*u*f+c*g*x,this._y=c*g*f+h*u*x,this._z=c*u*x-h*g*f,this._w=c*u*f-h*g*x;break;case"XZY":this._x=h*u*f-c*g*x,this._y=c*g*f-h*u*x,this._z=c*u*x+h*g*f,this._w=c*u*f+h*g*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],f=e[10],h=n+o+f;if(h>0){let g=.5/Math.sqrt(h+1);this._w=.25/g,this._x=(u-l)*g,this._y=(r-c)*g,this._z=(a-s)*g}else if(n>o&&n>f){let g=2*Math.sqrt(1+n-o-f);this._w=(u-l)/g,this._x=.25*g,this._y=(s+a)/g,this._z=(r+c)/g}else if(o>f){let g=2*Math.sqrt(1+o-n-f);this._w=(r-c)/g,this._x=(s+a)/g,this._y=.25*g,this._z=(l+u)/g}else{let g=2*Math.sqrt(1+f-n-o);this._w=(a-s)/g,this._x=(r+c)/g,this._y=(l+u)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Pe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let g=1-e;return this._w=g*a+e*this._w,this._x=g*n+e*this._x,this._y=g*s+e*this._y,this._z=g*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,o),f=Math.sin((1-e)*u)/c,h=Math.sin(e*u)/c;return this._w=a*f+this._w*h,this._x=n*f+this._x*h,this._y=s*f+this._y*h,this._z=r*f+this._z*h,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ba.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ba.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),u=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*u,this.y=n+l*u+o*c-r*f,this.z=s+l*f+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return mr.copy(this).projectOnVector(t),this.sub(mr)}reflect(t){return this.sub(mr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},mr=new F,ba=new En,cn=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(qe.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(qe.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=qe.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,qe):qe.fromBufferAttribute(r,a),qe.applyMatrix4(t.matrixWorld),this.expandByPoint(qe);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ji.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ji.copy(n.boundingBox)),Ji.applyMatrix4(t.matrixWorld),this.union(Ji)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,qe),qe.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ii),Zi.subVectors(this.max,Ii),ti.subVectors(t.a,Ii),ei.subVectors(t.b,Ii),ni.subVectors(t.c,Ii),fn.subVectors(ei,ti),dn.subVectors(ni,ei),Ln.subVectors(ti,ni);let e=[0,-fn.z,fn.y,0,-dn.z,dn.y,0,-Ln.z,Ln.y,fn.z,0,-fn.x,dn.z,0,-dn.x,Ln.z,0,-Ln.x,-fn.y,fn.x,0,-dn.y,dn.x,0,-Ln.y,Ln.x,0];return!gr(e,ti,ei,ni,Zi)||(e=[1,0,0,0,1,0,0,0,1],!gr(e,ti,ei,ni,Zi))?!1:(Ki.crossVectors(fn,dn),e=[Ki.x,Ki.y,Ki.z],gr(e,ti,ei,ni,Zi))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,qe).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(qe).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(tn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),tn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),tn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),tn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),tn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),tn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),tn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),tn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(tn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},tn=[new F,new F,new F,new F,new F,new F,new F,new F],qe=new F,Ji=new cn,ti=new F,ei=new F,ni=new F,fn=new F,dn=new F,Ln=new F,Ii=new F,Zi=new F,Ki=new F,Dn=new F;function gr(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Dn.fromArray(i,r);let o=s.x*Math.abs(Dn.x)+s.y*Math.abs(Dn.y)+s.z*Math.abs(Dn.z),l=t.dot(Dn),c=e.dot(Dn),u=n.dot(Dn);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Ru=new cn,Li=new F,xr=new F,bn=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Ru.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Li.subVectors(t,this.center);let e=Li.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Li,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(xr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Li.copy(t.center).add(xr)),this.expandByPoint(Li.copy(t.center).sub(xr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},en=new F,vr=new F,ji=new F,pn=new F,yr=new F,$i=new F,Ar=new F,Oi=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,en)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=en.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(en.copy(this.origin).addScaledVector(this.direction,e),en.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){vr.copy(t).add(e).multiplyScalar(.5),ji.copy(e).sub(t).normalize(),pn.copy(this.origin).sub(vr);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ji),o=pn.dot(this.direction),l=-pn.dot(ji),c=pn.lengthSq(),u=Math.abs(1-a*a),f,h,g,x;if(u>0)if(f=a*l-o,h=a*o-l,x=r*u,f>=0)if(h>=-x)if(h<=x){let v=1/u;f*=v,h*=v,g=f*(f+a*h+2*o)+h*(a*f+h+2*l)+c}else h=r,f=Math.max(0,-(a*h+o)),g=-f*f+h*(h+2*l)+c;else h=-r,f=Math.max(0,-(a*h+o)),g=-f*f+h*(h+2*l)+c;else h<=-x?(f=Math.max(0,-(-a*r+o)),h=f>0?-r:Math.min(Math.max(-r,-l),r),g=-f*f+h*(h+2*l)+c):h<=x?(f=0,h=Math.min(Math.max(-r,-l),r),g=h*(h+2*l)+c):(f=Math.max(0,-(a*r+o)),h=f>0?r:Math.min(Math.max(-r,-l),r),g=-f*f+h*(h+2*l)+c);else h=a>0?-r:r,f=Math.max(0,-(a*h+o)),g=-f*f+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(vr).addScaledVector(ji,h),g}intersectSphere(t,e){en.subVectors(t.center,this.origin);let n=en.dot(this.direction),s=en.dot(en)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),u>=0?(r=(t.min.y-h.y)*u,a=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,a=(t.min.y-h.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-h.z)*f,l=(t.max.z-h.z)*f):(o=(t.max.z-h.z)*f,l=(t.min.z-h.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,en)!==null}intersectTriangle(t,e,n,s,r){yr.subVectors(e,t),$i.subVectors(n,t),Ar.crossVectors(yr,$i);let a=this.direction.dot(Ar),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;pn.subVectors(this.origin,t);let l=o*this.direction.dot($i.crossVectors(pn,$i));if(l<0)return null;let c=o*this.direction.dot(yr.cross(pn));if(c<0||l+c>a)return null;let u=-o*pn.dot(Ar);return u<0?null:this.at(u/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},oe=class i{constructor(t,e,n,s,r,a,o,l,c,u,f,h,g,x,v,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,u,f,h,g,x,v,p)}set(t,e,n,s,r,a,o,l,c,u,f,h,g,x,v,p){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=u,d[10]=f,d[14]=h,d[3]=g,d[7]=x,d[11]=v,d[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/ii.setFromMatrixColumn(t,0).length(),r=1/ii.setFromMatrixColumn(t,1).length(),a=1/ii.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let h=a*u,g=a*f,x=o*u,v=o*f;e[0]=l*u,e[4]=-l*f,e[8]=c,e[1]=g+x*c,e[5]=h-v*c,e[9]=-o*l,e[2]=v-h*c,e[6]=x+g*c,e[10]=a*l}else if(t.order==="YXZ"){let h=l*u,g=l*f,x=c*u,v=c*f;e[0]=h+v*o,e[4]=x*o-g,e[8]=a*c,e[1]=a*f,e[5]=a*u,e[9]=-o,e[2]=g*o-x,e[6]=v+h*o,e[10]=a*l}else if(t.order==="ZXY"){let h=l*u,g=l*f,x=c*u,v=c*f;e[0]=h-v*o,e[4]=-a*f,e[8]=x+g*o,e[1]=g+x*o,e[5]=a*u,e[9]=v-h*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let h=a*u,g=a*f,x=o*u,v=o*f;e[0]=l*u,e[4]=x*c-g,e[8]=h*c+v,e[1]=l*f,e[5]=v*c+h,e[9]=g*c-x,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let h=a*l,g=a*c,x=o*l,v=o*c;e[0]=l*u,e[4]=v-h*f,e[8]=x*f+g,e[1]=f,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=g*f+x,e[10]=h-v*f}else if(t.order==="XZY"){let h=a*l,g=a*c,x=o*l,v=o*c;e[0]=l*u,e[4]=-f,e[8]=c*u,e[1]=h*f+v,e[5]=a*u,e[9]=g*f-x,e[2]=x*f-g,e[6]=o*u,e[10]=v*f+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Pu,t,Iu)}lookAt(t,e,n){let s=this.elements;return Ne.subVectors(t,e),Ne.lengthSq()===0&&(Ne.z=1),Ne.normalize(),mn.crossVectors(n,Ne),mn.lengthSq()===0&&(Math.abs(n.z)===1?Ne.x+=1e-4:Ne.z+=1e-4,Ne.normalize(),mn.crossVectors(n,Ne)),mn.normalize(),ts.crossVectors(Ne,mn),s[0]=mn.x,s[4]=ts.x,s[8]=Ne.x,s[1]=mn.y,s[5]=ts.y,s[9]=Ne.y,s[2]=mn.z,s[6]=ts.z,s[10]=Ne.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],f=n[5],h=n[9],g=n[13],x=n[2],v=n[6],p=n[10],d=n[14],_=n[3],y=n[7],E=n[11],P=n[15],S=s[0],T=s[4],B=s[8],k=s[12],m=s[1],M=s[5],D=s[9],q=s[13],L=s[2],X=s[6],C=s[10],I=s[14],N=s[3],V=s[7],W=s[11],$=s[15];return r[0]=a*S+o*m+l*L+c*N,r[4]=a*T+o*M+l*X+c*V,r[8]=a*B+o*D+l*C+c*W,r[12]=a*k+o*q+l*I+c*$,r[1]=u*S+f*m+h*L+g*N,r[5]=u*T+f*M+h*X+g*V,r[9]=u*B+f*D+h*C+g*W,r[13]=u*k+f*q+h*I+g*$,r[2]=x*S+v*m+p*L+d*N,r[6]=x*T+v*M+p*X+d*V,r[10]=x*B+v*D+p*C+d*W,r[14]=x*k+v*q+p*I+d*$,r[3]=_*S+y*m+E*L+P*N,r[7]=_*T+y*M+E*X+P*V,r[11]=_*B+y*D+E*C+P*W,r[15]=_*k+y*q+E*I+P*$,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],f=t[6],h=t[10],g=t[14],x=t[3],v=t[7],p=t[11],d=t[15];return x*(+r*l*f-s*c*f-r*o*h+n*c*h+s*o*g-n*l*g)+v*(+e*l*g-e*c*h+r*a*h-s*a*g+s*c*u-r*l*u)+p*(+e*c*f-e*o*g-r*a*f+n*a*g+r*o*u-n*c*u)+d*(-s*o*u-e*l*f+e*o*h+s*a*f-n*a*h+n*l*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],f=t[9],h=t[10],g=t[11],x=t[12],v=t[13],p=t[14],d=t[15],_=f*p*c-v*h*c+v*l*g-o*p*g-f*l*d+o*h*d,y=x*h*c-u*p*c-x*l*g+a*p*g+u*l*d-a*h*d,E=u*v*c-x*f*c+x*o*g-a*v*g-u*o*d+a*f*d,P=x*f*l-u*v*l-x*o*h+a*v*h+u*o*p-a*f*p,S=e*_+n*y+s*E+r*P;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/S;return t[0]=_*T,t[1]=(v*h*r-f*p*r-v*s*g+n*p*g+f*s*d-n*h*d)*T,t[2]=(o*p*r-v*l*r+v*s*c-n*p*c-o*s*d+n*l*d)*T,t[3]=(f*l*r-o*h*r-f*s*c+n*h*c+o*s*g-n*l*g)*T,t[4]=y*T,t[5]=(u*p*r-x*h*r+x*s*g-e*p*g-u*s*d+e*h*d)*T,t[6]=(x*l*r-a*p*r-x*s*c+e*p*c+a*s*d-e*l*d)*T,t[7]=(a*h*r-u*l*r+u*s*c-e*h*c-a*s*g+e*l*g)*T,t[8]=E*T,t[9]=(x*f*r-u*v*r-x*n*g+e*v*g+u*n*d-e*f*d)*T,t[10]=(a*v*r-x*o*r+x*n*c-e*v*c-a*n*d+e*o*d)*T,t[11]=(u*o*r-a*f*r-u*n*c+e*f*c+a*n*g-e*o*g)*T,t[12]=P*T,t[13]=(u*v*s-x*f*s+x*n*h-e*v*h-u*n*p+e*f*p)*T,t[14]=(x*o*s-a*v*s-x*n*l+e*v*l+a*n*p-e*o*p)*T,t[15]=(a*f*s-u*o*s+u*n*l-e*f*l-a*n*h+e*o*h)*T,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,f=o+o,h=r*c,g=r*u,x=r*f,v=a*u,p=a*f,d=o*f,_=l*c,y=l*u,E=l*f,P=n.x,S=n.y,T=n.z;return s[0]=(1-(v+d))*P,s[1]=(g+E)*P,s[2]=(x-y)*P,s[3]=0,s[4]=(g-E)*S,s[5]=(1-(h+d))*S,s[6]=(p+_)*S,s[7]=0,s[8]=(x+y)*T,s[9]=(p-_)*T,s[10]=(1-(h+v))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=ii.set(s[0],s[1],s[2]).length(),a=ii.set(s[4],s[5],s[6]).length(),o=ii.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Ge.copy(this);let c=1/r,u=1/a,f=1/o;return Ge.elements[0]*=c,Ge.elements[1]*=c,Ge.elements[2]*=c,Ge.elements[4]*=u,Ge.elements[5]*=u,Ge.elements[6]*=u,Ge.elements[8]*=f,Ge.elements[9]*=f,Ge.elements[10]*=f,e.setFromRotationMatrix(Ge),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=an){let l=this.elements,c=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),h=(n+s)/(n-s),g,x;if(o===an)g=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Es)g=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=an){let l=this.elements,c=1/(e-t),u=1/(n-s),f=1/(a-r),h=(e+t)*c,g=(n+s)*u,x,v;if(o===an)x=(a+r)*f,v=-2*f;else if(o===Es)x=r*f,v=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-h,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-g,l[2]=0,l[6]=0,l[10]=v,l[14]=-x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ii=new F,Ge=new oe,Pu=new F(0,0,0),Iu=new F(1,1,1),mn=new F,ts=new F,Ne=new F,Ta=new oe,Ca=new En,un=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],f=s[2],h=s[6],g=s[10];switch(e){case"XYZ":this._y=Math.asin(Pe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,g),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Pe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,g),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Pe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,g),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Pe(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,g),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Pe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,g));break;case"XZY":this._z=Math.asin(-Pe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,g),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ta.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ta,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ca.setFromEuler(this),this.setFromQuaternion(Ca,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};un.DEFAULT_ORDER="XYZ";var zi=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Lu=0,Ra=new F,si=new En,nn=new oe,es=new F,Di=new F,Du=new F,Vu=new En,Pa=new F(1,0,0),Ia=new F(0,1,0),La=new F(0,0,1),Uu={type:"added"},Nu={type:"removed"},Mr={type:"childadded",child:null},_r={type:"childremoved",child:null},De=class i extends wn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Lu++}),this.uuid=Gi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new F,e=new un,n=new En,s=new F(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new oe},normalMatrix:{value:new Jt}}),this.matrix=new oe,this.matrixWorld=new oe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new zi,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return si.setFromAxisAngle(t,e),this.quaternion.multiply(si),this}rotateOnWorldAxis(t,e){return si.setFromAxisAngle(t,e),this.quaternion.premultiply(si),this}rotateX(t){return this.rotateOnAxis(Pa,t)}rotateY(t){return this.rotateOnAxis(Ia,t)}rotateZ(t){return this.rotateOnAxis(La,t)}translateOnAxis(t,e){return Ra.copy(t).applyQuaternion(this.quaternion),this.position.add(Ra.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Pa,t)}translateY(t){return this.translateOnAxis(Ia,t)}translateZ(t){return this.translateOnAxis(La,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(nn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?es.copy(t):es.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Di.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?nn.lookAt(Di,es,this.up):nn.lookAt(es,Di,this.up),this.quaternion.setFromRotationMatrix(nn),s&&(nn.extractRotation(s.matrixWorld),si.setFromRotationMatrix(nn),this.quaternion.premultiply(si.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(Uu),Mr.child=t,this.dispatchEvent(Mr),Mr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Nu),_r.child=t,this.dispatchEvent(_r),_r.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),nn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),nn.multiply(t.parent.matrixWorld)),t.applyMatrix4(nn),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Di,t,Du),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Di,Vu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++){let r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++){let o=s[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),f=a(t.shapes),h=a(t.skeletons),g=a(t.animations),x=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),g.length>0&&(n.animations=g),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};De.DEFAULT_UP=new F(0,1,0);De.DEFAULT_MATRIX_AUTO_UPDATE=!0;De.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var We=new F,sn=new F,Sr=new F,rn=new F,ri=new F,oi=new F,Da=new F,wr=new F,Er=new F,br=new F,mi=class i{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),We.subVectors(t,e),s.cross(We);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){We.subVectors(s,e),sn.subVectors(n,e),Sr.subVectors(t,e);let a=We.dot(We),o=We.dot(sn),l=We.dot(Sr),c=sn.dot(sn),u=sn.dot(Sr),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let h=1/f,g=(c*l-o*u)*h,x=(a*u-o*l)*h;return r.set(1-g-x,x,g)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,rn)===null?!1:rn.x>=0&&rn.y>=0&&rn.x+rn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,rn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,rn.x),l.addScaledVector(a,rn.y),l.addScaledVector(o,rn.z),l)}static isFrontFacing(t,e,n,s){return We.subVectors(n,e),sn.subVectors(t,e),We.cross(sn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return We.subVectors(this.c,this.b),sn.subVectors(this.a,this.b),We.cross(sn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;ri.subVectors(s,n),oi.subVectors(r,n),wr.subVectors(t,n);let l=ri.dot(wr),c=oi.dot(wr);if(l<=0&&c<=0)return e.copy(n);Er.subVectors(t,s);let u=ri.dot(Er),f=oi.dot(Er);if(u>=0&&f<=u)return e.copy(s);let h=l*f-u*c;if(h<=0&&l>=0&&u<=0)return a=l/(l-u),e.copy(n).addScaledVector(ri,a);br.subVectors(t,r);let g=ri.dot(br),x=oi.dot(br);if(x>=0&&g<=x)return e.copy(r);let v=g*c-l*x;if(v<=0&&c>=0&&x<=0)return o=c/(c-x),e.copy(n).addScaledVector(oi,o);let p=u*x-g*f;if(p<=0&&f-u>=0&&g-x>=0)return Da.subVectors(r,s),o=(f-u)/(f-u+(g-x)),e.copy(s).addScaledVector(Da,o);let d=1/(p+v+h);return a=v*d,o=h*d,e.copy(n).addScaledVector(ri,a).addScaledVector(oi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Tl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gn={h:0,s:0,l:0},ns={h:0,s:0,l:0};function Tr(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ft=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ke){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,te.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=te.workingColorSpace){return this.r=t,this.g=e,this.b=n,te.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=te.workingColorSpace){if(t=Su(t,1),e=Pe(e,0,1),n=Pe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Tr(a,r,t+1/3),this.g=Tr(a,r,t),this.b=Tr(a,r,t-1/3)}return te.toWorkingColorSpace(this,s),this}setStyle(t,e=ke){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ke){let n=Tl[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=vi(t.r),this.g=vi(t.g),this.b=vi(t.b),this}copyLinearToSRGB(t){return this.r=dr(t.r),this.g=dr(t.g),this.b=dr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ke){return te.fromWorkingColorSpace(we.copy(this),t),Math.round(Pe(we.r*255,0,255))*65536+Math.round(Pe(we.g*255,0,255))*256+Math.round(Pe(we.b*255,0,255))}getHexString(t=ke){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=te.workingColorSpace){te.fromWorkingColorSpace(we.copy(this),e);let n=we.r,s=we.g,r=we.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=u<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=te.workingColorSpace){return te.fromWorkingColorSpace(we.copy(this),e),t.r=we.r,t.g=we.g,t.b=we.b,t}getStyle(t=ke){te.fromWorkingColorSpace(we.copy(this),t);let e=we.r,n=we.g,s=we.b;return t!==ke?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(gn),this.setHSL(gn.h+t,gn.s+e,gn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(gn),t.getHSL(ns);let n=hr(gn.h,ns.h,e),s=hr(gn.s,ns.s,e),r=hr(gn.l,ns.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},we=new Ft;Ft.NAMES=Tl;var Bu=0,Gn=class extends wn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Bu++}),this.uuid=Gi(),this.name="",this.type="Material",this.blending=Mn,this.side=je,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nr,this.blendDst=Br,this.blendEquation=On,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ft(0,0,0),this.blendAlpha=0,this.depthFunc=ys,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ya,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=jn,this.stencilZFail=jn,this.stencilZPass=jn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Mn&&(n.blending=this.blending),this.side!==je&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Nr&&(n.blendSrc=this.blendSrc),this.blendDst!==Br&&(n.blendDst=this.blendDst),this.blendEquation!==On&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ys&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ya&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==jn&&(n.stencilFail=this.stencilFail),this.stencilZFail!==jn&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==jn&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ps=class extends Gn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=ml,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var de=new F,is=new Ot,Kt=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Aa,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Ze,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return Eu("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)is.fromBufferAttribute(this,e),is.applyMatrix3(t),this.setXY(e,is.x,is.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)de.fromBufferAttribute(this,e),de.applyMatrix3(t),this.setXYZ(e,de.x,de.y,de.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)de.fromBufferAttribute(this,e),de.applyMatrix4(t),this.setXYZ(e,de.x,de.y,de.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)de.fromBufferAttribute(this,e),de.applyNormalMatrix(t),this.setXYZ(e,de.x,de.y,de.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)de.fromBufferAttribute(this,e),de.transformDirection(t),this.setXYZ(e,de.x,de.y,de.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Pi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Re(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Pi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Re(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Pi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Re(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Pi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Re(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Pi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Re(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Re(e,this.array),n=Re(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Re(e,this.array),n=Re(n,this.array),s=Re(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Re(e,this.array),n=Re(n,this.array),s=Re(s,this.array),r=Re(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Aa&&(t.usage=this.usage),t}};var Is=class extends Kt{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ls=class extends Kt{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var He=class extends Kt{constructor(t,e,n){super(new Float32Array(t),e,n)}},Fu=0,ze=new oe,Cr=new De,ai=new F,Be=new cn,Vi=new cn,xe=new F,se=class i extends wn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fu++}),this.uuid=Gi(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(bl(t)?Ls:Is)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ze.makeRotationFromQuaternion(t),this.applyMatrix4(ze),this}rotateX(t){return ze.makeRotationX(t),this.applyMatrix4(ze),this}rotateY(t){return ze.makeRotationY(t),this.applyMatrix4(ze),this}rotateZ(t){return ze.makeRotationZ(t),this.applyMatrix4(ze),this}translate(t,e,n){return ze.makeTranslation(t,e,n),this.applyMatrix4(ze),this}scale(t,e,n){return ze.makeScale(t,e,n),this.applyMatrix4(ze),this}lookAt(t){return Cr.lookAt(t),Cr.updateMatrix(),this.applyMatrix4(Cr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ai).negate(),this.translate(ai.x,ai.y,ai.z),this}setFromPoints(t){let e=[];for(let n=0,s=t.length;n<s;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new He(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new cn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Be.setFromBufferAttribute(r),this.morphTargetsRelative?(xe.addVectors(this.boundingBox.min,Be.min),this.boundingBox.expandByPoint(xe),xe.addVectors(this.boundingBox.max,Be.max),this.boundingBox.expandByPoint(xe)):(this.boundingBox.expandByPoint(Be.min),this.boundingBox.expandByPoint(Be.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let n=this.boundingSphere.center;if(Be.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Vi.setFromBufferAttribute(o),this.morphTargetsRelative?(xe.addVectors(Be.min,Vi.min),Be.expandByPoint(xe),xe.addVectors(Be.max,Vi.max),Be.expandByPoint(xe)):(Be.expandByPoint(Vi.min),Be.expandByPoint(Vi.max))}Be.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)xe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(xe));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)xe.fromBufferAttribute(o,c),l&&(ai.fromBufferAttribute(t,c),xe.add(ai)),s=Math.max(s,n.distanceToSquared(xe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Kt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let B=0;B<n.count;B++)o[B]=new F,l[B]=new F;let c=new F,u=new F,f=new F,h=new Ot,g=new Ot,x=new Ot,v=new F,p=new F;function d(B,k,m){c.fromBufferAttribute(n,B),u.fromBufferAttribute(n,k),f.fromBufferAttribute(n,m),h.fromBufferAttribute(r,B),g.fromBufferAttribute(r,k),x.fromBufferAttribute(r,m),u.sub(c),f.sub(c),g.sub(h),x.sub(h);let M=1/(g.x*x.y-x.x*g.y);isFinite(M)&&(v.copy(u).multiplyScalar(x.y).addScaledVector(f,-g.y).multiplyScalar(M),p.copy(f).multiplyScalar(g.x).addScaledVector(u,-x.x).multiplyScalar(M),o[B].add(v),o[k].add(v),o[m].add(v),l[B].add(p),l[k].add(p),l[m].add(p))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let B=0,k=_.length;B<k;++B){let m=_[B],M=m.start,D=m.count;for(let q=M,L=M+D;q<L;q+=3)d(t.getX(q+0),t.getX(q+1),t.getX(q+2))}let y=new F,E=new F,P=new F,S=new F;function T(B){P.fromBufferAttribute(s,B),S.copy(P);let k=o[B];y.copy(k),y.sub(P.multiplyScalar(P.dot(k))).normalize(),E.crossVectors(S,k);let M=E.dot(l[B])<0?-1:1;a.setXYZW(B,y.x,y.y,y.z,M)}for(let B=0,k=_.length;B<k;++B){let m=_[B],M=m.start,D=m.count;for(let q=M,L=M+D;q<L;q+=3)T(t.getX(q+0)),T(t.getX(q+1)),T(t.getX(q+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Kt(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,g=n.count;h<g;h++)n.setXYZ(h,0,0,0);let s=new F,r=new F,a=new F,o=new F,l=new F,c=new F,u=new F,f=new F;if(t)for(let h=0,g=t.count;h<g;h+=3){let x=t.getX(h+0),v=t.getX(h+1),p=t.getX(h+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,p),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,p),o.add(u),l.add(u),c.add(u),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let h=0,g=e.count;h<g;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)xe.fromBufferAttribute(t,e),xe.normalize(),t.setXYZ(e,xe.x,xe.y,xe.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,f=o.normalized,h=new c.constructor(l.length*u),g=0,x=0;for(let v=0,p=l.length;v<p;v++){o.isInterleavedBufferAttribute?g=l[v]*o.data.stride+o.offset:g=l[v]*u;for(let d=0;d<u;d++)h[x++]=c[g++]}return new Kt(h,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,f=c.length;u<f;u++){let h=c[u],g=t(h,n);l.push(g)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){let g=c[f];u.push(g.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],f=r[c];for(let h=0,g=f.length;h<g;h++)u.push(f[h].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Va=new oe,Vn=new Oi,ss=new bn,Ua=new F,li=new F,ci=new F,ui=new F,Rr=new F,rs=new F,os=new Ot,as=new Ot,ls=new Ot,Na=new F,Ba=new F,Fa=new F,cs=new F,us=new F,ie=class extends De{constructor(t=new se,e=new Ps){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){rs.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],f=r[l];u!==0&&(Rr.fromBufferAttribute(f,t),a?rs.addScaledVector(Rr,u):rs.addScaledVector(Rr.sub(e),u))}e.add(rs)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ss.copy(n.boundingSphere),ss.applyMatrix4(r),Vn.copy(t.ray).recast(t.near),!(ss.containsPoint(Vn.origin)===!1&&(Vn.intersectSphere(ss,Ua)===null||Vn.origin.distanceToSquared(Ua)>(t.far-t.near)**2))&&(Va.copy(r).invert(),Vn.copy(t.ray).applyMatrix4(Va),!(n.boundingBox!==null&&Vn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Vn)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,g=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,v=h.length;x<v;x++){let p=h[x],d=a[p.materialIndex],_=Math.max(p.start,g.start),y=Math.min(o.count,Math.min(p.start+p.count,g.start+g.count));for(let E=_,P=y;E<P;E+=3){let S=o.getX(E),T=o.getX(E+1),B=o.getX(E+2);s=hs(this,d,t,n,c,u,f,S,T,B),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let x=Math.max(0,g.start),v=Math.min(o.count,g.start+g.count);for(let p=x,d=v;p<d;p+=3){let _=o.getX(p),y=o.getX(p+1),E=o.getX(p+2);s=hs(this,a,t,n,c,u,f,_,y,E),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,v=h.length;x<v;x++){let p=h[x],d=a[p.materialIndex],_=Math.max(p.start,g.start),y=Math.min(l.count,Math.min(p.start+p.count,g.start+g.count));for(let E=_,P=y;E<P;E+=3){let S=E,T=E+1,B=E+2;s=hs(this,d,t,n,c,u,f,S,T,B),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let x=Math.max(0,g.start),v=Math.min(l.count,g.start+g.count);for(let p=x,d=v;p<d;p+=3){let _=p,y=p+1,E=p+2;s=hs(this,a,t,n,c,u,f,_,y,E),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Ou(i,t,e,n,s,r,a,o){let l;if(t.side===Le?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===je,o),l===null)return null;us.copy(o),us.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(us);return c<e.near||c>e.far?null:{distance:c,point:us.clone(),object:i}}function hs(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,li),i.getVertexPosition(l,ci),i.getVertexPosition(c,ui);let u=Ou(i,t,e,n,li,ci,ui,cs);if(u){s&&(os.fromBufferAttribute(s,o),as.fromBufferAttribute(s,l),ls.fromBufferAttribute(s,c),u.uv=mi.getInterpolation(cs,li,ci,ui,os,as,ls,new Ot)),r&&(os.fromBufferAttribute(r,o),as.fromBufferAttribute(r,l),ls.fromBufferAttribute(r,c),u.uv1=mi.getInterpolation(cs,li,ci,ui,os,as,ls,new Ot)),a&&(Na.fromBufferAttribute(a,o),Ba.fromBufferAttribute(a,l),Fa.fromBufferAttribute(a,c),u.normal=mi.getInterpolation(cs,li,ci,ui,Na,Ba,Fa,new F),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new F,materialIndex:0};mi.getNormal(li,ci,ui,f.normal),u.face=f}return u}var Wn=class i extends se{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],f=[],h=0,g=0;x("z","y","x",-1,-1,n,e,t,a,r,0),x("z","y","x",1,-1,n,e,-t,a,r,1),x("x","z","y",1,1,t,n,e,s,a,2),x("x","z","y",1,-1,t,n,-e,s,a,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new He(c,3)),this.setAttribute("normal",new He(u,3)),this.setAttribute("uv",new He(f,2));function x(v,p,d,_,y,E,P,S,T,B,k){let m=E/T,M=P/B,D=E/2,q=P/2,L=S/2,X=T+1,C=B+1,I=0,N=0,V=new F;for(let W=0;W<C;W++){let $=W*M-q;for(let st=0;st<X;st++){let _t=st*m-D;V[v]=_t*_,V[p]=$*y,V[d]=L,c.push(V.x,V.y,V.z),V[v]=0,V[p]=0,V[d]=S>0?1:-1,u.push(V.x,V.y,V.z),f.push(st/T),f.push(1-W/B),I+=1}}for(let W=0;W<B;W++)for(let $=0;$<T;$++){let st=h+$+X*W,_t=h+$+X*(W+1),O=h+($+1)+X*(W+1),z=h+($+1)+X*W;l.push(st,_t,z),l.push(_t,O,z),N+=6}o.addGroup(g,N,k),g+=N,h+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Si(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ee(i){let t={};for(let e=0;e<i.length;e++){let n=Si(i[e]);for(let s in n)t[s]=n[s]}return t}function zu(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Cl(i){return i.getRenderTarget()===null?i.outputColorSpace:te.workingColorSpace}var ku={clone:Si,merge:Ee},Hu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ue=class extends Gn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Hu,this.fragmentShader=qu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Si(t.uniforms),this.uniformsGroups=zu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Ds=class extends De{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new oe,this.projectionMatrix=new oe,this.projectionMatrixInverse=new oe,this.coordinateSystem=an}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},xn=new F,Oa=new Ot,za=new Ot,be=class extends Ds{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=qr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ur*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return qr*2*Math.atan(Math.tan(ur*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){xn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(xn.x,xn.y).multiplyScalar(-t/xn.z),xn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(xn.x,xn.y).multiplyScalar(-t/xn.z)}getViewSize(t,e){return this.getViewBounds(t,Oa,za),e.subVectors(za,Oa)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ur*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},hi=-90,fi=1,Xr=class extends De{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new be(hi,fi,t,e);s.layers=this.layers,this.add(s);let r=new be(hi,fi,t,e);r.layers=this.layers,this.add(r);let a=new be(hi,fi,t,e);a.layers=this.layers,this.add(a);let o=new be(hi,fi,t,e);o.layers=this.layers,this.add(o);let l=new be(hi,fi,t,e);l.layers=this.layers,this.add(l);let c=new be(hi,fi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===an)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Es)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,f=t.getRenderTarget(),h=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(f,h,g),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Vs=class extends Te{constructor(t,e,n,s,r,a,o,l,c,u){t=t!==void 0?t:[],e=e!==void 0?e:Ai,super(t,e,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Qr=class extends ln{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Vs(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ve}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Wn(5,5,5),r=new ue({name:"CubemapFromEquirect",uniforms:Si(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Le,blending:An});r.uniforms.tEquirect.value=e;let a=new ie(s,r),o=e.minFilter;return e.minFilter===kn&&(e.minFilter=ve),new Xr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Pr=new F,Gu=new F,Wu=new Jt,Ye=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Pr.subVectors(n,e).cross(Gu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Pr),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Wu.getNormalMatrix(t),s=this.coplanarPoint(Pr).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Un=new bn,fs=new F,Us=class{constructor(t=new Ye,e=new Ye,n=new Ye,s=new Ye,r=new Ye,a=new Ye){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=an){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],u=s[5],f=s[6],h=s[7],g=s[8],x=s[9],v=s[10],p=s[11],d=s[12],_=s[13],y=s[14],E=s[15];if(n[0].setComponents(l-r,h-c,p-g,E-d).normalize(),n[1].setComponents(l+r,h+c,p+g,E+d).normalize(),n[2].setComponents(l+a,h+u,p+x,E+_).normalize(),n[3].setComponents(l-a,h-u,p-x,E-_).normalize(),n[4].setComponents(l-o,h-f,p-v,E-y).normalize(),e===an)n[5].setComponents(l+o,h+f,p+v,E+y).normalize();else if(e===Es)n[5].setComponents(o,f,v,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Un.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Un.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Un)}intersectsSprite(t){return Un.center.set(0,0,0),Un.radius=.7071067811865476,Un.applyMatrix4(t.matrixWorld),this.intersectsSphere(Un)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(fs.x=s.normal.x>0?t.max.x:t.min.x,fs.y=s.normal.y>0?t.max.y:t.min.y,fs.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(fs)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Rl(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Yu(i,t){let e=t.isWebGL2,n=new WeakMap;function s(c,u){let f=c.array,h=c.usage,g=f.byteLength,x=i.createBuffer();i.bindBuffer(u,x),i.bufferData(u,f,h),c.onUploadCallback();let v;if(f instanceof Float32Array)v=i.FLOAT;else if(f instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(e)v=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else v=i.UNSIGNED_SHORT;else if(f instanceof Int16Array)v=i.SHORT;else if(f instanceof Uint32Array)v=i.UNSIGNED_INT;else if(f instanceof Int32Array)v=i.INT;else if(f instanceof Int8Array)v=i.BYTE;else if(f instanceof Uint8Array)v=i.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)v=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:x,type:v,bytesPerElement:f.BYTES_PER_ELEMENT,version:c.version,size:g}}function r(c,u,f){let h=u.array,g=u._updateRange,x=u.updateRanges;if(i.bindBuffer(f,c),g.count===-1&&x.length===0&&i.bufferSubData(f,0,h),x.length!==0){for(let v=0,p=x.length;v<p;v++){let d=x[v];e?i.bufferSubData(f,d.start*h.BYTES_PER_ELEMENT,h,d.start,d.count):i.bufferSubData(f,d.start*h.BYTES_PER_ELEMENT,h.subarray(d.start,d.start+d.count))}u.clearUpdateRanges()}g.count!==-1&&(e?i.bufferSubData(f,g.offset*h.BYTES_PER_ELEMENT,h,g.offset,g.count):i.bufferSubData(f,g.offset*h.BYTES_PER_ELEMENT,h.subarray(g.offset,g.offset+g.count)),g.count=-1),u.onUploadCallback()}function a(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let u=n.get(c);u&&(i.deleteBuffer(u.buffer),n.delete(c))}function l(c,u){if(c.isGLBufferAttribute){let h=n.get(c);(!h||h.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let f=n.get(c);if(f===void 0)n.set(c,s(c,u));else if(f.version<c.version){if(f.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(f.buffer,c,u),f.version=c.version}}return{get:a,remove:o,update:l}}var Yn=class i extends se{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,f=t/o,h=e/l,g=[],x=[],v=[],p=[];for(let d=0;d<u;d++){let _=d*h-a;for(let y=0;y<c;y++){let E=y*f-r;x.push(E,-_,0),v.push(0,0,1),p.push(y/o),p.push(1-d/l)}}for(let d=0;d<l;d++)for(let _=0;_<o;_++){let y=_+c*d,E=_+c*(d+1),P=_+1+c*(d+1),S=_+1+c*d;g.push(y,E,S),g.push(E,P,S)}this.setIndex(g),this.setAttribute("position",new He(x,3)),this.setAttribute("normal",new He(v,3)),this.setAttribute("uv",new He(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Xu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Qu=`#ifdef USE_ALPHAHASH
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
#endif`,Ju=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Zu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ku=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ju=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$u=`#ifdef USE_AOMAP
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
#endif`,th=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,eh=`#ifdef USE_BATCHING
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
#endif`,nh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,ih=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,sh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,rh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,oh=`#ifdef USE_IRIDESCENCE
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
#endif`,ah=`#ifdef USE_BUMPMAP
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
#endif`,lh=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ch=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,uh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,hh=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,fh=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,dh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ph=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,mh=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,gh=`#define PI 3.141592653589793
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
} // validated`,xh=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,vh=`vec3 transformedNormal = objectNormal;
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
#endif`,yh=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ah=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Mh=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_h=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Sh="gl_FragColor = linearToOutputTexel( gl_FragColor );",wh=`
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
}`,Eh=`#ifdef USE_ENVMAP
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
#endif`,bh=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Th=`#ifdef USE_ENVMAP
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
#endif`,Ch=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Rh=`#ifdef USE_ENVMAP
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
#endif`,Ph=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ih=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Lh=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Dh=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Vh=`#ifdef USE_GRADIENTMAP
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
}`,Uh=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Nh=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Bh=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Fh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Oh=`uniform bool receiveShadow;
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
#endif`,zh=`#ifdef USE_ENVMAP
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
#endif`,kh=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Hh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,qh=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Gh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Wh=`PhysicalMaterial material;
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
#endif`,Yh=`struct PhysicalMaterial {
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
}`,Xh=`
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
#endif`,Qh=`#if defined( RE_IndirectDiffuse )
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
#endif`,Jh=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Zh=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Kh=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jh=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,$h=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,tf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ef=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,nf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,sf=`#if defined( USE_POINTS_UV )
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
#endif`,rf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,of=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,af=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[MORPHTARGETS_COUNT];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,lf=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,cf=`#ifdef USE_MORPHNORMALS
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
#endif`,uf=`#ifdef USE_MORPHTARGETS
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
#endif`,hf=`#ifdef USE_MORPHTARGETS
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
#endif`,ff=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,df=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,pf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,xf=`#ifdef USE_NORMALMAP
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
#endif`,vf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,yf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Af=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Mf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_f=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Sf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,wf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ef=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Tf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Cf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Rf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Pf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,If=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Df=`float getShadowMask() {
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
}`,Vf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Uf=`#ifdef USE_SKINNING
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
#endif`,Nf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Bf=`#ifdef USE_SKINNING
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
#endif`,Ff=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Of=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,zf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,kf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Hf=`#ifdef USE_TRANSMISSION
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
#endif`,qf=`#ifdef USE_TRANSMISSION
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
#endif`,Gf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Qf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Jf=`uniform sampler2D t2D;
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
}`,Zf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kf=`#ifdef ENVMAP_TYPE_CUBE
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
}`,jf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$f=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,td=`#include <common>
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
}`,ed=`#if DEPTH_PACKING == 3200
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
}`,nd=`#define DISTANCE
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
}`,id=`#define DISTANCE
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
}`,sd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,rd=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,od=`uniform float scale;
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
}`,ad=`uniform vec3 diffuse;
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
}`,ld=`#include <common>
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
}`,cd=`uniform vec3 diffuse;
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
}`,ud=`#define LAMBERT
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
}`,hd=`#define LAMBERT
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
}`,fd=`#define MATCAP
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
}`,dd=`#define MATCAP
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
}`,pd=`#define NORMAL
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
}`,md=`#define NORMAL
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
}`,gd=`#define PHONG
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
}`,xd=`#define PHONG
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
}`,vd=`#define STANDARD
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
}`,yd=`#define STANDARD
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
}`,Ad=`#define TOON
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
}`,Md=`#define TOON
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
}`,_d=`uniform float size;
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
}`,Sd=`uniform vec3 diffuse;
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
}`,wd=`#include <common>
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
}`,Ed=`uniform vec3 color;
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
}`,bd=`uniform float rotation;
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
}`,Td=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:Xu,alphahash_pars_fragment:Qu,alphamap_fragment:Ju,alphamap_pars_fragment:Zu,alphatest_fragment:Ku,alphatest_pars_fragment:ju,aomap_fragment:$u,aomap_pars_fragment:th,batching_pars_vertex:eh,batching_vertex:nh,begin_vertex:ih,beginnormal_vertex:sh,bsdfs:rh,iridescence_fragment:oh,bumpmap_pars_fragment:ah,clipping_planes_fragment:lh,clipping_planes_pars_fragment:ch,clipping_planes_pars_vertex:uh,clipping_planes_vertex:hh,color_fragment:fh,color_pars_fragment:dh,color_pars_vertex:ph,color_vertex:mh,common:gh,cube_uv_reflection_fragment:xh,defaultnormal_vertex:vh,displacementmap_pars_vertex:yh,displacementmap_vertex:Ah,emissivemap_fragment:Mh,emissivemap_pars_fragment:_h,colorspace_fragment:Sh,colorspace_pars_fragment:wh,envmap_fragment:Eh,envmap_common_pars_fragment:bh,envmap_pars_fragment:Th,envmap_pars_vertex:Ch,envmap_physical_pars_fragment:zh,envmap_vertex:Rh,fog_vertex:Ph,fog_pars_vertex:Ih,fog_fragment:Lh,fog_pars_fragment:Dh,gradientmap_pars_fragment:Vh,lightmap_fragment:Uh,lightmap_pars_fragment:Nh,lights_lambert_fragment:Bh,lights_lambert_pars_fragment:Fh,lights_pars_begin:Oh,lights_toon_fragment:kh,lights_toon_pars_fragment:Hh,lights_phong_fragment:qh,lights_phong_pars_fragment:Gh,lights_physical_fragment:Wh,lights_physical_pars_fragment:Yh,lights_fragment_begin:Xh,lights_fragment_maps:Qh,lights_fragment_end:Jh,logdepthbuf_fragment:Zh,logdepthbuf_pars_fragment:Kh,logdepthbuf_pars_vertex:jh,logdepthbuf_vertex:$h,map_fragment:tf,map_pars_fragment:ef,map_particle_fragment:nf,map_particle_pars_fragment:sf,metalnessmap_fragment:rf,metalnessmap_pars_fragment:of,morphinstance_vertex:af,morphcolor_vertex:lf,morphnormal_vertex:cf,morphtarget_pars_vertex:uf,morphtarget_vertex:hf,normal_fragment_begin:ff,normal_fragment_maps:df,normal_pars_fragment:pf,normal_pars_vertex:mf,normal_vertex:gf,normalmap_pars_fragment:xf,clearcoat_normal_fragment_begin:vf,clearcoat_normal_fragment_maps:yf,clearcoat_pars_fragment:Af,iridescence_pars_fragment:Mf,opaque_fragment:_f,packing:Sf,premultiplied_alpha_fragment:wf,project_vertex:Ef,dithering_fragment:bf,dithering_pars_fragment:Tf,roughnessmap_fragment:Cf,roughnessmap_pars_fragment:Rf,shadowmap_pars_fragment:Pf,shadowmap_pars_vertex:If,shadowmap_vertex:Lf,shadowmask_pars_fragment:Df,skinbase_vertex:Vf,skinning_pars_vertex:Uf,skinning_vertex:Nf,skinnormal_vertex:Bf,specularmap_fragment:Ff,specularmap_pars_fragment:Of,tonemapping_fragment:zf,tonemapping_pars_fragment:kf,transmission_fragment:Hf,transmission_pars_fragment:qf,uv_pars_fragment:Gf,uv_pars_vertex:Wf,uv_vertex:Yf,worldpos_vertex:Xf,background_vert:Qf,background_frag:Jf,backgroundCube_vert:Zf,backgroundCube_frag:Kf,cube_vert:jf,cube_frag:$f,depth_vert:td,depth_frag:ed,distanceRGBA_vert:nd,distanceRGBA_frag:id,equirect_vert:sd,equirect_frag:rd,linedashed_vert:od,linedashed_frag:ad,meshbasic_vert:ld,meshbasic_frag:cd,meshlambert_vert:ud,meshlambert_frag:hd,meshmatcap_vert:fd,meshmatcap_frag:dd,meshnormal_vert:pd,meshnormal_frag:md,meshphong_vert:gd,meshphong_frag:xd,meshphysical_vert:vd,meshphysical_frag:yd,meshtoon_vert:Ad,meshtoon_frag:Md,points_vert:_d,points_frag:Sd,shadow_vert:wd,shadow_frag:Ed,sprite_vert:bd,sprite_frag:Td},Mt={common:{diffuse:{value:new Ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new Ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new Ft(16777215)},opacity:{value:1},center:{value:new Ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},Je={basic:{uniforms:Ee([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:Ee([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new Ft(0)}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:Ee([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new Ft(0)},specular:{value:new Ft(1118481)},shininess:{value:30}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:Ee([Mt.common,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.roughnessmap,Mt.metalnessmap,Mt.fog,Mt.lights,{emissive:{value:new Ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:Ee([Mt.common,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.gradientmap,Mt.fog,Mt.lights,{emissive:{value:new Ft(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:Ee([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:Ee([Mt.points,Mt.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:Ee([Mt.common,Mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:Ee([Mt.common,Mt.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:Ee([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:Ee([Mt.sprite,Mt.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distanceRGBA:{uniforms:Ee([Mt.common,Mt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distanceRGBA_vert,fragmentShader:Qt.distanceRGBA_frag},shadow:{uniforms:Ee([Mt.lights,Mt.fog,{color:{value:new Ft(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};Je.physical={uniforms:Ee([Je.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new Ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new Ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new Ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new Ft(0)},specularColor:{value:new Ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new Ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};var ds={r:0,b:0,g:0},Nn=new un,Cd=new oe;function Rd(i,t,e,n,s,r,a){let o=new Ft(0),l=r===!0?0:1,c,u,f=null,h=0,g=null;function x(p,d){let _=!1,y=d.isScene===!0?d.background:null;y&&y.isTexture&&(y=(d.backgroundBlurriness>0?e:t).get(y)),y===null?v(o,l):y&&y.isColor&&(v(y,1),_=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||_)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),y&&(y.isCubeTexture||y.mapping===qs)?(u===void 0&&(u=new ie(new Wn(1,1,1),new ue({name:"BackgroundCubeMaterial",uniforms:Si(Je.backgroundCube.uniforms),vertexShader:Je.backgroundCube.vertexShader,fragmentShader:Je.backgroundCube.fragmentShader,side:Le,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(P,S,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Nn.copy(d.backgroundRotation),Nn.x*=-1,Nn.y*=-1,Nn.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Nn.y*=-1,Nn.z*=-1),u.material.uniforms.envMap.value=y,u.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=d.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Cd.makeRotationFromEuler(Nn)),u.material.toneMapped=te.getTransfer(y.colorSpace)!==re,(f!==y||h!==y.version||g!==i.toneMapping)&&(u.material.needsUpdate=!0,f=y,h=y.version,g=i.toneMapping),u.layers.enableAll(),p.unshift(u,u.geometry,u.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new ie(new Yn(2,2),new ue({name:"BackgroundMaterial",uniforms:Si(Je.background.uniforms),vertexShader:Je.background.vertexShader,fragmentShader:Je.background.fragmentShader,side:je,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,c.material.toneMapped=te.getTransfer(y.colorSpace)!==re,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(f!==y||h!==y.version||g!==i.toneMapping)&&(c.material.needsUpdate=!0,f=y,h=y.version,g=i.toneMapping),c.layers.enableAll(),p.unshift(c,c.geometry,c.material,0,0,null))}function v(p,d){p.getRGB(ds,Cl(i)),n.buffers.color.setClear(ds.r,ds.g,ds.b,d,a)}return{getClearColor:function(){return o},setClearColor:function(p,d=1){o.set(p),l=d,v(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(p){l=p,v(o,l)},render:x}}function Pd(i,t,e,n){let s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),a=n.isWebGL2||r!==null,o={},l=p(null),c=l,u=!1;function f(L,X,C,I,N){let V=!1;if(a){let W=v(I,C,X);c!==W&&(c=W,g(c.object)),V=d(L,I,C,N),V&&_(L,I,C,N)}else{let W=X.wireframe===!0;(c.geometry!==I.id||c.program!==C.id||c.wireframe!==W)&&(c.geometry=I.id,c.program=C.id,c.wireframe=W,V=!0)}N!==null&&e.update(N,i.ELEMENT_ARRAY_BUFFER),(V||u)&&(u=!1,B(L,X,C,I),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function h(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function g(L){return n.isWebGL2?i.bindVertexArray(L):r.bindVertexArrayOES(L)}function x(L){return n.isWebGL2?i.deleteVertexArray(L):r.deleteVertexArrayOES(L)}function v(L,X,C){let I=C.wireframe===!0,N=o[L.id];N===void 0&&(N={},o[L.id]=N);let V=N[X.id];V===void 0&&(V={},N[X.id]=V);let W=V[I];return W===void 0&&(W=p(h()),V[I]=W),W}function p(L){let X=[],C=[],I=[];for(let N=0;N<s;N++)X[N]=0,C[N]=0,I[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:X,enabledAttributes:C,attributeDivisors:I,object:L,attributes:{},index:null}}function d(L,X,C,I){let N=c.attributes,V=X.attributes,W=0,$=C.getAttributes();for(let st in $)if($[st].location>=0){let O=N[st],z=V[st];if(z===void 0&&(st==="instanceMatrix"&&L.instanceMatrix&&(z=L.instanceMatrix),st==="instanceColor"&&L.instanceColor&&(z=L.instanceColor)),O===void 0||O.attribute!==z||z&&O.data!==z.data)return!0;W++}return c.attributesNum!==W||c.index!==I}function _(L,X,C,I){let N={},V=X.attributes,W=0,$=C.getAttributes();for(let st in $)if($[st].location>=0){let O=V[st];O===void 0&&(st==="instanceMatrix"&&L.instanceMatrix&&(O=L.instanceMatrix),st==="instanceColor"&&L.instanceColor&&(O=L.instanceColor));let z={};z.attribute=O,O&&O.data&&(z.data=O.data),N[st]=z,W++}c.attributes=N,c.attributesNum=W,c.index=I}function y(){let L=c.newAttributes;for(let X=0,C=L.length;X<C;X++)L[X]=0}function E(L){P(L,0)}function P(L,X){let C=c.newAttributes,I=c.enabledAttributes,N=c.attributeDivisors;C[L]=1,I[L]===0&&(i.enableVertexAttribArray(L),I[L]=1),N[L]!==X&&((n.isWebGL2?i:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](L,X),N[L]=X)}function S(){let L=c.newAttributes,X=c.enabledAttributes;for(let C=0,I=X.length;C<I;C++)X[C]!==L[C]&&(i.disableVertexAttribArray(C),X[C]=0)}function T(L,X,C,I,N,V,W){W===!0?i.vertexAttribIPointer(L,X,C,N,V):i.vertexAttribPointer(L,X,C,I,N,V)}function B(L,X,C,I){if(n.isWebGL2===!1&&(L.isInstancedMesh||I.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;y();let N=I.attributes,V=C.getAttributes(),W=X.defaultAttributeValues;for(let $ in V){let st=V[$];if(st.location>=0){let _t=N[$];if(_t===void 0&&($==="instanceMatrix"&&L.instanceMatrix&&(_t=L.instanceMatrix),$==="instanceColor"&&L.instanceColor&&(_t=L.instanceColor)),_t!==void 0){let O=_t.normalized,z=_t.itemSize,rt=e.get(_t);if(rt===void 0)continue;let gt=rt.buffer,ht=rt.type,dt=rt.bytesPerElement,Et=n.isWebGL2===!0&&(ht===i.INT||ht===i.UNSIGNED_INT||_t.gpuType===xl);if(_t.isInterleavedBufferAttribute){let At=_t.data,H=At.stride,ft=_t.offset;if(At.isInstancedInterleavedBuffer){for(let j=0;j<st.locationSize;j++)P(st.location+j,At.meshPerAttribute);L.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=At.meshPerAttribute*At.count)}else for(let j=0;j<st.locationSize;j++)E(st.location+j);i.bindBuffer(i.ARRAY_BUFFER,gt);for(let j=0;j<st.locationSize;j++)T(st.location+j,z/st.locationSize,ht,O,H*dt,(ft+z/st.locationSize*j)*dt,Et)}else{if(_t.isInstancedBufferAttribute){for(let At=0;At<st.locationSize;At++)P(st.location+At,_t.meshPerAttribute);L.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let At=0;At<st.locationSize;At++)E(st.location+At);i.bindBuffer(i.ARRAY_BUFFER,gt);for(let At=0;At<st.locationSize;At++)T(st.location+At,z/st.locationSize,ht,O,z*dt,z/st.locationSize*At*dt,Et)}}else if(W!==void 0){let O=W[$];if(O!==void 0)switch(O.length){case 2:i.vertexAttrib2fv(st.location,O);break;case 3:i.vertexAttrib3fv(st.location,O);break;case 4:i.vertexAttrib4fv(st.location,O);break;default:i.vertexAttrib1fv(st.location,O)}}}}S()}function k(){D();for(let L in o){let X=o[L];for(let C in X){let I=X[C];for(let N in I)x(I[N].object),delete I[N];delete X[C]}delete o[L]}}function m(L){if(o[L.id]===void 0)return;let X=o[L.id];for(let C in X){let I=X[C];for(let N in I)x(I[N].object),delete I[N];delete X[C]}delete o[L.id]}function M(L){for(let X in o){let C=o[X];if(C[L.id]===void 0)continue;let I=C[L.id];for(let N in I)x(I[N].object),delete I[N];delete C[L.id]}}function D(){q(),u=!0,c!==l&&(c=l,g(c.object))}function q(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:f,reset:D,resetDefaultState:q,dispose:k,releaseStatesOfGeometry:m,releaseStatesOfProgram:M,initAttributes:y,enableAttribute:E,disableUnusedAttributes:S}}function Id(i,t,e,n){let s=n.isWebGL2,r;function a(u){r=u}function o(u,f){i.drawArrays(r,u,f),e.update(f,r,1)}function l(u,f,h){if(h===0)return;let g,x;if(s)g=i,x="drawArraysInstanced";else if(g=t.get("ANGLE_instanced_arrays"),x="drawArraysInstancedANGLE",g===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}g[x](r,u,f,h),e.update(f,r,h)}function c(u,f,h){if(h===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let x=0;x<h;x++)this.render(u[x],f[x]);else{g.multiDrawArraysWEBGL(r,u,0,f,0,h);let x=0;for(let v=0;v<h;v++)x+=f[v];e.update(x,r,1)}}this.setMode=a,this.render=o,this.renderInstances=l,this.renderMultiDraw=c}function Ld(i,t,e){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");n=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext",o=e.precision!==void 0?e.precision:"highp",l=r(o);l!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",l,"instead."),o=l);let c=a||t.has("WEBGL_draw_buffers"),u=e.logarithmicDepthBuffer===!0,f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),h=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),v=i.getParameter(i.MAX_VERTEX_ATTRIBS),p=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),d=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),y=h>0,E=a||t.has("OES_texture_float"),P=y&&E,S=a?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:u,maxTextures:f,maxVertexTextures:h,maxTextureSize:g,maxCubemapSize:x,maxAttributes:v,maxVertexUniforms:p,maxVaryings:d,maxFragmentUniforms:_,vertexTextures:y,floatFragmentTextures:E,floatVertexTextures:P,maxSamples:S}}function Dd(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Ye,o=new Jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let g=f.length!==0||h||n!==0||s;return s=h,n=f.length,g},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){e=u(f,h,0)},this.setState=function(f,h,g){let x=f.clippingPlanes,v=f.clipIntersection,p=f.clipShadows,d=i.get(f);if(!s||x===null||x.length===0||r&&!p)r?u(null):c();else{let _=r?0:n,y=_*4,E=d.clippingState||null;l.value=E,E=u(x,h,y,g);for(let P=0;P!==y;++P)E[P]=e[P];d.clippingState=E,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(f,h,g,x){let v=f!==null?f.length:0,p=null;if(v!==0){if(p=l.value,x!==!0||p===null){let d=g+v*4,_=h.matrixWorldInverse;o.getNormalMatrix(_),(p===null||p.length<d)&&(p=new Float32Array(d));for(let y=0,E=g;y!==v;++y,E+=4)a.copy(f[y]).applyMatrix4(_,o),a.normal.toArray(p,E),p[E+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,p}}function Vd(i){let t=new WeakMap;function e(a,o){return o===Fr?a.mapping=Ai:o===Or&&(a.mapping=Mi),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Fr||o===Or)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Qr(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Jr=class extends Ds{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},gi=4,ka=[.125,.215,.35,.446,.526,.582],zn=20,Ir=new Jr,Ha=new Ft,Lr=null,Dr=0,Vr=0,Fn=(1+Math.sqrt(5))/2,di=1/Fn,qa=[new F(1,1,1),new F(-1,1,1),new F(1,1,-1),new F(-1,1,-1),new F(0,Fn,di),new F(0,Fn,-di),new F(di,0,Fn),new F(-di,0,Fn),new F(Fn,di,0),new F(-Fn,di,0)],Ns=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Lr=this._renderer.getRenderTarget(),Dr=this._renderer.getActiveCubeFace(),Vr=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ya(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wa(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Lr,Dr,Vr),t.scissorTest=!1,ps(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ai||t.mapping===Mi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Lr=this._renderer.getRenderTarget(),Dr=this._renderer.getActiveCubeFace(),Vr=this._renderer.getActiveMipmapLevel();let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ve,minFilter:ve,generateMipmaps:!1,type:Fi,format:Xe,colorSpace:Tn,depthBuffer:!1},s=Ga(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ga(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ud(r)),this._blurMaterial=Nd(r,t,e)}return s}_compileMaterial(t){let e=new ie(this._lodPlanes[0],t);this._renderer.compile(e,Ir)}_sceneToCubeUV(t,e,n,s){let o=new be(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,h=u.toneMapping;u.getClearColor(Ha),u.toneMapping=_n,u.autoClear=!1;let g=new Ps({name:"PMREM.Background",side:Le,depthWrite:!1,depthTest:!1}),x=new ie(new Wn,g),v=!1,p=t.background;p?p.isColor&&(g.color.copy(p),t.background=null,v=!0):(g.color.copy(Ha),v=!0);for(let d=0;d<6;d++){let _=d%3;_===0?(o.up.set(0,l[d],0),o.lookAt(c[d],0,0)):_===1?(o.up.set(0,0,l[d]),o.lookAt(0,c[d],0)):(o.up.set(0,l[d],0),o.lookAt(0,0,c[d]));let y=this._cubeSize;ps(s,_*y,d>2?y:0,y,y),u.setRenderTarget(s),v&&u.render(x,o),u.render(t,o)}x.geometry.dispose(),x.material.dispose(),u.toneMapping=h,u.autoClear=f,t.background=p}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Ai||t.mapping===Mi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ya()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Wa());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new ie(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;ps(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Ir)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=qa[(s-1)%qa.length];this._blur(t,s-1,s,r,a)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new ie(this._lodPlanes[s],c),h=c.uniforms,g=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*g):2*Math.PI/(2*zn-1),v=r/x,p=isFinite(r)?1+Math.floor(u*v):zn;p>zn&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${zn}`);let d=[],_=0;for(let T=0;T<zn;++T){let B=T/v,k=Math.exp(-B*B/2);d.push(k),T===0?_+=k:T<p&&(_+=2*k)}for(let T=0;T<d.length;T++)d[T]=d[T]/_;h.envMap.value=t.texture,h.samples.value=p,h.weights.value=d,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);let{_lodMax:y}=this;h.dTheta.value=x,h.mipInt.value=y-n;let E=this._sizeLods[s],P=3*E*(s>y-gi?s-y+gi:0),S=4*(this._cubeSize-E);ps(e,P,S,3*E,2*E),l.setRenderTarget(e),l.render(f,Ir)}};function Ud(i){let t=[],e=[],n=[],s=i,r=i-gi+1+ka.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-gi?l=ka[a-i+gi-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),u=-c,f=1+c,h=[u,u,f,u,f,f,u,u,f,f,u,f],g=6,x=6,v=3,p=2,d=1,_=new Float32Array(v*x*g),y=new Float32Array(p*x*g),E=new Float32Array(d*x*g);for(let S=0;S<g;S++){let T=S%3*2/3-1,B=S>2?0:-1,k=[T,B,0,T+2/3,B,0,T+2/3,B+1,0,T,B,0,T+2/3,B+1,0,T,B+1,0];_.set(k,v*x*S),y.set(h,p*x*S);let m=[S,S,S,S,S,S];E.set(m,d*x*S)}let P=new se;P.setAttribute("position",new Kt(_,v)),P.setAttribute("uv",new Kt(y,p)),P.setAttribute("faceIndex",new Kt(E,d)),t.push(P),s>gi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Ga(i,t,e){let n=new ln(i,t,e);return n.texture.mapping=qs,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ps(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Nd(i,t,e){let n=new Float32Array(zn),s=new F(0,1,0);return new ue({name:"SphericalGaussianBlur",defines:{n:zn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:bo(),fragmentShader:`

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
		`,blending:An,depthTest:!1,depthWrite:!1})}function Wa(){return new ue({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:bo(),fragmentShader:`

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
		`,blending:An,depthTest:!1,depthWrite:!1})}function Ya(){return new ue({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:bo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:An,depthTest:!1,depthWrite:!1})}function bo(){return`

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
	`}function Bd(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Fr||l===Or,u=l===Ai||l===Mi;if(c||u)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let f=t.get(o);return e===null&&(e=new Ns(i)),f=c?e.fromEquirectangular(o,f):e.fromCubemap(o,f),t.set(o,f),f.texture}else{if(t.has(o))return t.get(o).texture;{let f=o.image;if(c&&f&&f.height>0||u&&f&&s(f)){e===null&&(e=new Ns(i));let h=c?e.fromEquirectangular(o):e.fromCubemap(o);return t.set(o,h),o.addEventListener("dispose",r),h.texture}else return null}}}return o}function s(o){let l=0,c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Fd(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){let s=e(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Od(i,t,e,n){let s={},r=new WeakMap;function a(f){let h=f.target;h.index!==null&&t.remove(h.index);for(let x in h.attributes)t.remove(h.attributes[x]);for(let x in h.morphAttributes){let v=h.morphAttributes[x];for(let p=0,d=v.length;p<d;p++)t.remove(v[p])}h.removeEventListener("dispose",a),delete s[h.id];let g=r.get(h);g&&(t.remove(g),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function o(f,h){return s[h.id]===!0||(h.addEventListener("dispose",a),s[h.id]=!0,e.memory.geometries++),h}function l(f){let h=f.attributes;for(let x in h)t.update(h[x],i.ARRAY_BUFFER);let g=f.morphAttributes;for(let x in g){let v=g[x];for(let p=0,d=v.length;p<d;p++)t.update(v[p],i.ARRAY_BUFFER)}}function c(f){let h=[],g=f.index,x=f.attributes.position,v=0;if(g!==null){let _=g.array;v=g.version;for(let y=0,E=_.length;y<E;y+=3){let P=_[y+0],S=_[y+1],T=_[y+2];h.push(P,S,S,T,T,P)}}else if(x!==void 0){let _=x.array;v=x.version;for(let y=0,E=_.length/3-1;y<E;y+=3){let P=y+0,S=y+1,T=y+2;h.push(P,S,S,T,T,P)}}else return;let p=new(bl(h)?Ls:Is)(h,1);p.version=v;let d=r.get(f);d&&t.remove(d),r.set(f,p)}function u(f){let h=r.get(f);if(h){let g=f.index;g!==null&&h.version<g.version&&c(f)}else c(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:u}}function zd(i,t,e,n){let s=n.isWebGL2,r;function a(g){r=g}let o,l;function c(g){o=g.type,l=g.bytesPerElement}function u(g,x){i.drawElements(r,x,o,g*l),e.update(x,r,1)}function f(g,x,v){if(v===0)return;let p,d;if(s)p=i,d="drawElementsInstanced";else if(p=t.get("ANGLE_instanced_arrays"),d="drawElementsInstancedANGLE",p===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[d](r,x,o,g*l,v),e.update(x,r,v)}function h(g,x,v){if(v===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let d=0;d<v;d++)this.render(g[d]/l,x[d]);else{p.multiDrawElementsWEBGL(r,x,0,o,g,0,v);let d=0;for(let _=0;_<v;_++)d+=x[_];e.update(d,r,1)}}this.setMode=a,this.setIndex=c,this.render=u,this.renderInstances=f,this.renderMultiDraw=h}function kd(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Hd(i,t){return i[0]-t[0]}function qd(i,t){return Math.abs(t[1])-Math.abs(i[1])}function Gd(i,t,e){let n={},s=new Float32Array(8),r=new WeakMap,a=new Me,o=[];for(let c=0;c<8;c++)o[c]=[c,0];function l(c,u,f){let h=c.morphTargetInfluences;if(t.isWebGL2===!0){let g=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,x=g!==void 0?g.length:0,v=r.get(u);if(v===void 0||v.count!==x){let D=function(){m.dispose(),r.delete(u),u.removeEventListener("dispose",D)};v!==void 0&&v.texture.dispose();let p=u.morphAttributes.position!==void 0,d=u.morphAttributes.normal!==void 0,_=u.morphAttributes.color!==void 0,y=u.morphAttributes.position||[],E=u.morphAttributes.normal||[],P=u.morphAttributes.color||[],S=0;p===!0&&(S=1),d===!0&&(S=2),_===!0&&(S=3);let T=u.attributes.position.count*S,B=1;T>t.maxTextureSize&&(B=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);let k=new Float32Array(T*B*4*x),m=new Rs(k,T,B,x);m.type=Ze,m.needsUpdate=!0;let M=S*4;for(let q=0;q<x;q++){let L=y[q],X=E[q],C=P[q],I=T*B*4*q;for(let N=0;N<L.count;N++){let V=N*M;p===!0&&(a.fromBufferAttribute(L,N),k[I+V+0]=a.x,k[I+V+1]=a.y,k[I+V+2]=a.z,k[I+V+3]=0),d===!0&&(a.fromBufferAttribute(X,N),k[I+V+4]=a.x,k[I+V+5]=a.y,k[I+V+6]=a.z,k[I+V+7]=0),_===!0&&(a.fromBufferAttribute(C,N),k[I+V+8]=a.x,k[I+V+9]=a.y,k[I+V+10]=a.z,k[I+V+11]=C.itemSize===4?a.w:1)}}v={count:x,texture:m,size:new Ot(T,B)},r.set(u,v),u.addEventListener("dispose",D)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)f.getUniforms().setValue(i,"morphTexture",c.morphTexture,e);else{let p=0;for(let _=0;_<h.length;_++)p+=h[_];let d=u.morphTargetsRelative?1:1-p;f.getUniforms().setValue(i,"morphTargetBaseInfluence",d),f.getUniforms().setValue(i,"morphTargetInfluences",h)}f.getUniforms().setValue(i,"morphTargetsTexture",v.texture,e),f.getUniforms().setValue(i,"morphTargetsTextureSize",v.size)}else{let g=h===void 0?0:h.length,x=n[u.id];if(x===void 0||x.length!==g){x=[];for(let y=0;y<g;y++)x[y]=[y,0];n[u.id]=x}for(let y=0;y<g;y++){let E=x[y];E[0]=y,E[1]=h[y]}x.sort(qd);for(let y=0;y<8;y++)y<g&&x[y][1]?(o[y][0]=x[y][0],o[y][1]=x[y][1]):(o[y][0]=Number.MAX_SAFE_INTEGER,o[y][1]=0);o.sort(Hd);let v=u.morphAttributes.position,p=u.morphAttributes.normal,d=0;for(let y=0;y<8;y++){let E=o[y],P=E[0],S=E[1];P!==Number.MAX_SAFE_INTEGER&&S?(v&&u.getAttribute("morphTarget"+y)!==v[P]&&u.setAttribute("morphTarget"+y,v[P]),p&&u.getAttribute("morphNormal"+y)!==p[P]&&u.setAttribute("morphNormal"+y,p[P]),s[y]=S,d+=S):(v&&u.hasAttribute("morphTarget"+y)===!0&&u.deleteAttribute("morphTarget"+y),p&&u.hasAttribute("morphNormal"+y)===!0&&u.deleteAttribute("morphNormal"+y),s[y]=0)}let _=u.morphTargetsRelative?1:1-d;f.getUniforms().setValue(i,"morphTargetBaseInfluence",_),f.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:l}}function Wd(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,u=l.geometry,f=t.get(l,u);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let h=l.skeleton;s.get(h)!==c&&(h.update(),s.set(h,c))}return f}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var Bs=class extends Te{constructor(t,e,n,s,r,a,o,l,c,u){if(u=u!==void 0?u:qn,u!==qn&&u!==_i)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===qn&&(n=vn),n===void 0&&u===_i&&(n=Hn),super(null,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:ye,this.minFilter=l!==void 0?l:ye,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Pl=new Te,Il=new Bs(1,1);Il.compareFunction=El;var Ll=new Rs,Dl=new Yr,Vl=new Vs,Xa=[],Qa=[],Ja=new Float32Array(16),Za=new Float32Array(9),Ka=new Float32Array(4);function Ei(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Xa[s];if(r===void 0&&(r=new Float32Array(s),Xa[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function pe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function me(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ws(i,t){let e=Qa[t];e===void 0&&(e=new Int32Array(t),Qa[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Yd(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Xd(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pe(e,t))return;i.uniform2fv(this.addr,t),me(e,t)}}function Qd(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(pe(e,t))return;i.uniform3fv(this.addr,t),me(e,t)}}function Jd(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pe(e,t))return;i.uniform4fv(this.addr,t),me(e,t)}}function Zd(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(pe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),me(e,t)}else{if(pe(e,n))return;Ka.set(n),i.uniformMatrix2fv(this.addr,!1,Ka),me(e,n)}}function Kd(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(pe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),me(e,t)}else{if(pe(e,n))return;Za.set(n),i.uniformMatrix3fv(this.addr,!1,Za),me(e,n)}}function jd(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(pe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),me(e,t)}else{if(pe(e,n))return;Ja.set(n),i.uniformMatrix4fv(this.addr,!1,Ja),me(e,n)}}function $d(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function tp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pe(e,t))return;i.uniform2iv(this.addr,t),me(e,t)}}function ep(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pe(e,t))return;i.uniform3iv(this.addr,t),me(e,t)}}function np(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pe(e,t))return;i.uniform4iv(this.addr,t),me(e,t)}}function ip(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function sp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pe(e,t))return;i.uniform2uiv(this.addr,t),me(e,t)}}function rp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pe(e,t))return;i.uniform3uiv(this.addr,t),me(e,t)}}function op(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pe(e,t))return;i.uniform4uiv(this.addr,t),me(e,t)}}function ap(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r=this.type===i.SAMPLER_2D_SHADOW?Il:Pl;e.setTexture2D(t||r,s)}function lp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Dl,s)}function cp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Vl,s)}function up(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Ll,s)}function hp(i){switch(i){case 5126:return Yd;case 35664:return Xd;case 35665:return Qd;case 35666:return Jd;case 35674:return Zd;case 35675:return Kd;case 35676:return jd;case 5124:case 35670:return $d;case 35667:case 35671:return tp;case 35668:case 35672:return ep;case 35669:case 35673:return np;case 5125:return ip;case 36294:return sp;case 36295:return rp;case 36296:return op;case 35678:case 36198:case 36298:case 36306:case 35682:return ap;case 35679:case 36299:case 36307:return lp;case 35680:case 36300:case 36308:case 36293:return cp;case 36289:case 36303:case 36311:case 36292:return up}}function fp(i,t){i.uniform1fv(this.addr,t)}function dp(i,t){let e=Ei(t,this.size,2);i.uniform2fv(this.addr,e)}function pp(i,t){let e=Ei(t,this.size,3);i.uniform3fv(this.addr,e)}function mp(i,t){let e=Ei(t,this.size,4);i.uniform4fv(this.addr,e)}function gp(i,t){let e=Ei(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function xp(i,t){let e=Ei(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function vp(i,t){let e=Ei(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function yp(i,t){i.uniform1iv(this.addr,t)}function Ap(i,t){i.uniform2iv(this.addr,t)}function Mp(i,t){i.uniform3iv(this.addr,t)}function _p(i,t){i.uniform4iv(this.addr,t)}function Sp(i,t){i.uniform1uiv(this.addr,t)}function wp(i,t){i.uniform2uiv(this.addr,t)}function Ep(i,t){i.uniform3uiv(this.addr,t)}function bp(i,t){i.uniform4uiv(this.addr,t)}function Tp(i,t,e){let n=this.cache,s=t.length,r=Ws(e,s);pe(n,r)||(i.uniform1iv(this.addr,r),me(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Pl,r[a])}function Cp(i,t,e){let n=this.cache,s=t.length,r=Ws(e,s);pe(n,r)||(i.uniform1iv(this.addr,r),me(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Dl,r[a])}function Rp(i,t,e){let n=this.cache,s=t.length,r=Ws(e,s);pe(n,r)||(i.uniform1iv(this.addr,r),me(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Vl,r[a])}function Pp(i,t,e){let n=this.cache,s=t.length,r=Ws(e,s);pe(n,r)||(i.uniform1iv(this.addr,r),me(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Ll,r[a])}function Ip(i){switch(i){case 5126:return fp;case 35664:return dp;case 35665:return pp;case 35666:return mp;case 35674:return gp;case 35675:return xp;case 35676:return vp;case 5124:case 35670:return yp;case 35667:case 35671:return Ap;case 35668:case 35672:return Mp;case 35669:case 35673:return _p;case 5125:return Sp;case 36294:return wp;case 36295:return Ep;case 36296:return bp;case 35678:case 36198:case 36298:case 36306:case 35682:return Tp;case 35679:case 36299:case 36307:return Cp;case 35680:case 36300:case 36308:case 36293:return Rp;case 36289:case 36303:case 36311:case 36292:return Pp}}var Zr=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=hp(e.type)}},Kr=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ip(e.type)}},jr=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Ur=/(\w+)(\])?(\[|\.)?/g;function ja(i,t){i.seq.push(t),i.map[t.id]=t}function Lp(i,t,e){let n=i.name,s=n.length;for(Ur.lastIndex=0;;){let r=Ur.exec(n),a=Ur.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){ja(e,c===void 0?new Zr(o,i,t):new Kr(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new jr(o),ja(e,f)),e=f}}}var yi=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Lp(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function $a(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Dp=37297,Vp=0;function Up(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function Np(i){let t=te.getPrimaries(te.workingColorSpace),e=te.getPrimaries(i),n;switch(t===e?n="":t===ws&&e===Ss?n="LinearDisplayP3ToLinearSRGB":t===Ss&&e===ws&&(n="LinearSRGBToLinearDisplayP3"),i){case Tn:case Gs:return[n,"LinearTransferOETF"];case ke:case Eo:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function tl(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Up(i.getShaderSource(t),a)}else return s}function Bp(i,t){let e=Np(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function Fp(i,t){let e;switch(t){case jc:e="Linear";break;case $c:e="Reinhard";break;case tu:e="OptimizedCineon";break;case eu:e="ACESFilmic";break;case iu:e="AgX";break;case su:e="Neutral";break;case nu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function Op(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.alphaToCoverage||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(xi).join(`
`)}function zp(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xi).join(`
`)}function kp(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Hp(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function xi(i){return i!==""}function el(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function nl(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var qp=/^[ \t]*#include +<([\w\d./]+)>/gm;function $r(i){return i.replace(qp,Wp)}var Gp=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function Wp(i,t){let e=Qt[t];if(e===void 0){let n=Gp.get(t);if(n!==void 0)e=Qt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return $r(e)}var Yp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function il(i){return i.replace(Yp,Xp)}function Xp(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function sl(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	`;return i.isWebGL2&&(t+=`precision ${i.precision} sampler3D;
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
		`),i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Qp(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===pl?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===bc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===on&&(t="SHADOWMAP_TYPE_VSM"),t}function Jp(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ai:case Mi:t="ENVMAP_TYPE_CUBE";break;case qs:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Zp(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Mi:t="ENVMAP_MODE_REFRACTION";break}return t}function Kp(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ml:t="ENVMAP_BLENDING_MULTIPLY";break;case Zc:t="ENVMAP_BLENDING_MIX";break;case Kc:t="ENVMAP_BLENDING_ADD";break}return t}function jp(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function $p(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Qp(e),c=Jp(e),u=Zp(e),f=Kp(e),h=jp(e),g=e.isWebGL2?"":Op(e),x=zp(e),v=kp(r),p=s.createProgram(),d,_,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(xi).join(`
`),d.length>0&&(d+=`
`),_=[g,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(xi).join(`
`),_.length>0&&(_+=`
`)):(d=[sl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xi).join(`
`),_=[g,sl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==_n?"#define TONE_MAPPING":"",e.toneMapping!==_n?Qt.tonemapping_pars_fragment:"",e.toneMapping!==_n?Fp("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,Bp("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(xi).join(`
`)),a=$r(a),a=el(a,e),a=nl(a,e),o=$r(o),o=el(o,e),o=nl(o,e),a=il(a),o=il(o),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,d=[x,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,_=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===Ma?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ma?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let E=y+d+a,P=y+_+o,S=$a(s,s.VERTEX_SHADER,E),T=$a(s,s.FRAGMENT_SHADER,P);s.attachShader(p,S),s.attachShader(p,T),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function B(D){if(i.debug.checkShaderErrors){let q=s.getProgramInfoLog(p).trim(),L=s.getShaderInfoLog(S).trim(),X=s.getShaderInfoLog(T).trim(),C=!0,I=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(C=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,S,T);else{let N=tl(s,S,"vertex"),V=tl(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+q+`
`+N+`
`+V)}else q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",q):(L===""||X==="")&&(I=!1);I&&(D.diagnostics={runnable:C,programLog:q,vertexShader:{log:L,prefix:d},fragmentShader:{log:X,prefix:_}})}s.deleteShader(S),s.deleteShader(T),k=new yi(s,p),m=Hp(s,p)}let k;this.getUniforms=function(){return k===void 0&&B(this),k};let m;this.getAttributes=function(){return m===void 0&&B(this),m};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(p,Dp)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Vp++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=S,this.fragmentShader=T,this}var tm=0,to=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new eo(t),e.set(t,n)),n}},eo=class{constructor(t){this.id=tm++,this.code=t,this.usedTimes=0}};function em(i,t,e,n,s,r,a){let o=new zi,l=new to,c=new Set,u=[],f=s.isWebGL2,h=s.logarithmicDepthBuffer,g=s.vertexTextures,x=s.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(m){return c.add(m),m===0?"uv":`uv${m}`}function d(m,M,D,q,L){let X=q.fog,C=L.geometry,I=m.isMeshStandardMaterial?q.environment:null,N=(m.isMeshStandardMaterial?e:t).get(m.envMap||I),V=N&&N.mapping===qs?N.image.height:null,W=v[m.type];m.precision!==null&&(x=s.getMaxPrecision(m.precision),x!==m.precision&&console.warn("THREE.WebGLProgram.getParameters:",m.precision,"not supported, using",x,"instead."));let $=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,st=$!==void 0?$.length:0,_t=0;C.morphAttributes.position!==void 0&&(_t=1),C.morphAttributes.normal!==void 0&&(_t=2),C.morphAttributes.color!==void 0&&(_t=3);let O,z,rt,gt;if(W){let Lt=Je[W];O=Lt.vertexShader,z=Lt.fragmentShader}else O=m.vertexShader,z=m.fragmentShader,l.update(m),rt=l.getVertexShaderID(m),gt=l.getFragmentShaderID(m);let ht=i.getRenderTarget(),dt=L.isInstancedMesh===!0,Et=L.isBatchedMesh===!0,At=!!m.map,H=!!m.matcap,ft=!!N,j=!!m.aoMap,ot=!!m.lightMap,Z=!!m.bumpMap,ut=!!m.normalMap,xt=!!m.displacementMap,at=!!m.emissiveMap,bt=!!m.metalnessMap,R=!!m.roughnessMap,A=m.anisotropy>0,Q=m.clearcoat>0,it=m.iridescence>0,lt=m.sheen>0,ct=m.transmission>0,Rt=A&&!!m.anisotropyMap,St=Q&&!!m.clearcoatMap,pt=Q&&!!m.clearcoatNormalMap,yt=Q&&!!m.clearcoatRoughnessMap,Dt=it&&!!m.iridescenceMap,mt=it&&!!m.iridescenceThicknessMap,ee=lt&&!!m.sheenColorMap,Nt=lt&&!!m.sheenRoughnessMap,Pt=!!m.specularMap,wt=!!m.specularColorMap,Tt=!!m.specularIntensityMap,kt=ct&&!!m.transmissionMap,Vt=ct&&!!m.thicknessMap,$t=!!m.gradientMap,w=!!m.alphaMap,G=m.alphaTest>0,U=!!m.alphaHash,tt=!!m.extensions,J=_n;m.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(J=i.toneMapping);let vt={isWebGL2:f,shaderID:W,shaderType:m.type,shaderName:m.name,vertexShader:O,fragmentShader:z,defines:m.defines,customVertexShaderID:rt,customFragmentShaderID:gt,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:x,batching:Et,instancing:dt,instancingColor:dt&&L.instanceColor!==null,instancingMorph:dt&&L.morphTexture!==null,supportsVertexTextures:g,outputColorSpace:ht===null?i.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:Tn,alphaToCoverage:!!m.alphaToCoverage,map:At,matcap:H,envMap:ft,envMapMode:ft&&N.mapping,envMapCubeUVHeight:V,aoMap:j,lightMap:ot,bumpMap:Z,normalMap:ut,displacementMap:g&&xt,emissiveMap:at,normalMapObjectSpace:ut&&m.normalMapType===mu,normalMapTangentSpace:ut&&m.normalMapType===pu,metalnessMap:bt,roughnessMap:R,anisotropy:A,anisotropyMap:Rt,clearcoat:Q,clearcoatMap:St,clearcoatNormalMap:pt,clearcoatRoughnessMap:yt,iridescence:it,iridescenceMap:Dt,iridescenceThicknessMap:mt,sheen:lt,sheenColorMap:ee,sheenRoughnessMap:Nt,specularMap:Pt,specularColorMap:wt,specularIntensityMap:Tt,transmission:ct,transmissionMap:kt,thicknessMap:Vt,gradientMap:$t,opaque:m.transparent===!1&&m.blending===Mn&&m.alphaToCoverage===!1,alphaMap:w,alphaTest:G,alphaHash:U,combine:m.combine,mapUv:At&&p(m.map.channel),aoMapUv:j&&p(m.aoMap.channel),lightMapUv:ot&&p(m.lightMap.channel),bumpMapUv:Z&&p(m.bumpMap.channel),normalMapUv:ut&&p(m.normalMap.channel),displacementMapUv:xt&&p(m.displacementMap.channel),emissiveMapUv:at&&p(m.emissiveMap.channel),metalnessMapUv:bt&&p(m.metalnessMap.channel),roughnessMapUv:R&&p(m.roughnessMap.channel),anisotropyMapUv:Rt&&p(m.anisotropyMap.channel),clearcoatMapUv:St&&p(m.clearcoatMap.channel),clearcoatNormalMapUv:pt&&p(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:yt&&p(m.clearcoatRoughnessMap.channel),iridescenceMapUv:Dt&&p(m.iridescenceMap.channel),iridescenceThicknessMapUv:mt&&p(m.iridescenceThicknessMap.channel),sheenColorMapUv:ee&&p(m.sheenColorMap.channel),sheenRoughnessMapUv:Nt&&p(m.sheenRoughnessMap.channel),specularMapUv:Pt&&p(m.specularMap.channel),specularColorMapUv:wt&&p(m.specularColorMap.channel),specularIntensityMapUv:Tt&&p(m.specularIntensityMap.channel),transmissionMapUv:kt&&p(m.transmissionMap.channel),thicknessMapUv:Vt&&p(m.thicknessMap.channel),alphaMapUv:w&&p(m.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(ut||A),vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!C.attributes.uv&&(At||w),fog:!!X,useFog:m.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:m.flatShading===!0,sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:h,skinning:L.isSkinnedMesh===!0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:st,morphTextureStride:_t,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:J,useLegacyLights:i._useLegacyLights,decodeVideoTexture:At&&m.map.isVideoTexture===!0&&te.getTransfer(m.map.colorSpace)===re,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Ae,flipSided:m.side===Le,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionDerivatives:tt&&m.extensions.derivatives===!0,extensionFragDepth:tt&&m.extensions.fragDepth===!0,extensionDrawBuffers:tt&&m.extensions.drawBuffers===!0,extensionShaderTextureLOD:tt&&m.extensions.shaderTextureLOD===!0,extensionClipCullDistance:tt&&m.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:tt&&m.extensions.multiDraw===!0&&n.has("WEBGL_multi_draw"),rendererExtensionFragDepth:f||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:f||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:f||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return vt.vertexUv1s=c.has(1),vt.vertexUv2s=c.has(2),vt.vertexUv3s=c.has(3),c.clear(),vt}function _(m){let M=[];if(m.shaderID?M.push(m.shaderID):(M.push(m.customVertexShaderID),M.push(m.customFragmentShaderID)),m.defines!==void 0)for(let D in m.defines)M.push(D),M.push(m.defines[D]);return m.isRawShaderMaterial===!1&&(y(M,m),E(M,m),M.push(i.outputColorSpace)),M.push(m.customProgramCacheKey),M.join()}function y(m,M){m.push(M.precision),m.push(M.outputColorSpace),m.push(M.envMapMode),m.push(M.envMapCubeUVHeight),m.push(M.mapUv),m.push(M.alphaMapUv),m.push(M.lightMapUv),m.push(M.aoMapUv),m.push(M.bumpMapUv),m.push(M.normalMapUv),m.push(M.displacementMapUv),m.push(M.emissiveMapUv),m.push(M.metalnessMapUv),m.push(M.roughnessMapUv),m.push(M.anisotropyMapUv),m.push(M.clearcoatMapUv),m.push(M.clearcoatNormalMapUv),m.push(M.clearcoatRoughnessMapUv),m.push(M.iridescenceMapUv),m.push(M.iridescenceThicknessMapUv),m.push(M.sheenColorMapUv),m.push(M.sheenRoughnessMapUv),m.push(M.specularMapUv),m.push(M.specularColorMapUv),m.push(M.specularIntensityMapUv),m.push(M.transmissionMapUv),m.push(M.thicknessMapUv),m.push(M.combine),m.push(M.fogExp2),m.push(M.sizeAttenuation),m.push(M.morphTargetsCount),m.push(M.morphAttributeCount),m.push(M.numDirLights),m.push(M.numPointLights),m.push(M.numSpotLights),m.push(M.numSpotLightMaps),m.push(M.numHemiLights),m.push(M.numRectAreaLights),m.push(M.numDirLightShadows),m.push(M.numPointLightShadows),m.push(M.numSpotLightShadows),m.push(M.numSpotLightShadowsWithMaps),m.push(M.numLightProbes),m.push(M.shadowMapType),m.push(M.toneMapping),m.push(M.numClippingPlanes),m.push(M.numClipIntersection),m.push(M.depthPacking)}function E(m,M){o.disableAll(),M.isWebGL2&&o.enable(0),M.supportsVertexTextures&&o.enable(1),M.instancing&&o.enable(2),M.instancingColor&&o.enable(3),M.instancingMorph&&o.enable(4),M.matcap&&o.enable(5),M.envMap&&o.enable(6),M.normalMapObjectSpace&&o.enable(7),M.normalMapTangentSpace&&o.enable(8),M.clearcoat&&o.enable(9),M.iridescence&&o.enable(10),M.alphaTest&&o.enable(11),M.vertexColors&&o.enable(12),M.vertexAlphas&&o.enable(13),M.vertexUv1s&&o.enable(14),M.vertexUv2s&&o.enable(15),M.vertexUv3s&&o.enable(16),M.vertexTangents&&o.enable(17),M.anisotropy&&o.enable(18),M.alphaHash&&o.enable(19),M.batching&&o.enable(20),m.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.skinning&&o.enable(4),M.morphTargets&&o.enable(5),M.morphNormals&&o.enable(6),M.morphColors&&o.enable(7),M.premultipliedAlpha&&o.enable(8),M.shadowMapEnabled&&o.enable(9),M.useLegacyLights&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.alphaToCoverage&&o.enable(20),m.push(o.mask)}function P(m){let M=v[m.type],D;if(M){let q=Je[M];D=ku.clone(q.uniforms)}else D=m.uniforms;return D}function S(m,M){let D;for(let q=0,L=u.length;q<L;q++){let X=u[q];if(X.cacheKey===M){D=X,++D.usedTimes;break}}return D===void 0&&(D=new $p(i,M,m,r),u.push(D)),D}function T(m){if(--m.usedTimes===0){let M=u.indexOf(m);u[M]=u[u.length-1],u.pop(),m.destroy()}}function B(m){l.remove(m)}function k(){l.dispose()}return{getParameters:d,getProgramCacheKey:_,getUniforms:P,acquireProgram:S,releaseProgram:T,releaseShaderCache:B,programs:u,dispose:k}}function nm(){let i=new WeakMap;function t(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function e(r){i.delete(r)}function n(r,a,o){i.get(r)[a]=o}function s(){i=new WeakMap}return{get:t,remove:e,update:n,dispose:s}}function im(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function rl(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function ol(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f,h,g,x,v,p){let d=i[t];return d===void 0?(d={id:f.id,object:f,geometry:h,material:g,groupOrder:x,renderOrder:f.renderOrder,z:v,group:p},i[t]=d):(d.id=f.id,d.object=f,d.geometry=h,d.material=g,d.groupOrder=x,d.renderOrder=f.renderOrder,d.z=v,d.group=p),t++,d}function o(f,h,g,x,v,p){let d=a(f,h,g,x,v,p);g.transmission>0?n.push(d):g.transparent===!0?s.push(d):e.push(d)}function l(f,h,g,x,v,p){let d=a(f,h,g,x,v,p);g.transmission>0?n.unshift(d):g.transparent===!0?s.unshift(d):e.unshift(d)}function c(f,h){e.length>1&&e.sort(f||im),n.length>1&&n.sort(h||rl),s.length>1&&s.sort(h||rl)}function u(){for(let f=t,h=i.length;f<h;f++){let g=i[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:u,sort:c}}function sm(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new ol,i.set(n,[a])):s>=r.length?(a=new ol,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function rm(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new F,color:new Ft};break;case"SpotLight":e={position:new F,direction:new F,color:new Ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new Ft,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new Ft,groundColor:new Ft};break;case"RectAreaLight":e={color:new Ft,position:new F,halfWidth:new F,halfHeight:new F};break}return i[t.id]=e,e}}}function om(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var am=0;function lm(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function cm(i,t){let e=new rm,n=om(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)s.probe.push(new F);let r=new F,a=new oe,o=new oe;function l(u,f){let h=0,g=0,x=0;for(let D=0;D<9;D++)s.probe[D].set(0,0,0);let v=0,p=0,d=0,_=0,y=0,E=0,P=0,S=0,T=0,B=0,k=0;u.sort(lm);let m=f===!0?Math.PI:1;for(let D=0,q=u.length;D<q;D++){let L=u[D],X=L.color,C=L.intensity,I=L.distance,N=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=X.r*C*m,g+=X.g*C*m,x+=X.b*C*m;else if(L.isLightProbe){for(let V=0;V<9;V++)s.probe[V].addScaledVector(L.sh.coefficients[V],C);k++}else if(L.isDirectionalLight){let V=e.get(L);if(V.color.copy(L.color).multiplyScalar(L.intensity*m),L.castShadow){let W=L.shadow,$=n.get(L);$.shadowBias=W.bias,$.shadowNormalBias=W.normalBias,$.shadowRadius=W.radius,$.shadowMapSize=W.mapSize,s.directionalShadow[v]=$,s.directionalShadowMap[v]=N,s.directionalShadowMatrix[v]=L.shadow.matrix,E++}s.directional[v]=V,v++}else if(L.isSpotLight){let V=e.get(L);V.position.setFromMatrixPosition(L.matrixWorld),V.color.copy(X).multiplyScalar(C*m),V.distance=I,V.coneCos=Math.cos(L.angle),V.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),V.decay=L.decay,s.spot[d]=V;let W=L.shadow;if(L.map&&(s.spotLightMap[T]=L.map,T++,W.updateMatrices(L),L.castShadow&&B++),s.spotLightMatrix[d]=W.matrix,L.castShadow){let $=n.get(L);$.shadowBias=W.bias,$.shadowNormalBias=W.normalBias,$.shadowRadius=W.radius,$.shadowMapSize=W.mapSize,s.spotShadow[d]=$,s.spotShadowMap[d]=N,S++}d++}else if(L.isRectAreaLight){let V=e.get(L);V.color.copy(X).multiplyScalar(C),V.halfWidth.set(L.width*.5,0,0),V.halfHeight.set(0,L.height*.5,0),s.rectArea[_]=V,_++}else if(L.isPointLight){let V=e.get(L);if(V.color.copy(L.color).multiplyScalar(L.intensity*m),V.distance=L.distance,V.decay=L.decay,L.castShadow){let W=L.shadow,$=n.get(L);$.shadowBias=W.bias,$.shadowNormalBias=W.normalBias,$.shadowRadius=W.radius,$.shadowMapSize=W.mapSize,$.shadowCameraNear=W.camera.near,$.shadowCameraFar=W.camera.far,s.pointShadow[p]=$,s.pointShadowMap[p]=N,s.pointShadowMatrix[p]=L.shadow.matrix,P++}s.point[p]=V,p++}else if(L.isHemisphereLight){let V=e.get(L);V.skyColor.copy(L.color).multiplyScalar(C*m),V.groundColor.copy(L.groundColor).multiplyScalar(C*m),s.hemi[y]=V,y++}}_>0&&(t.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Mt.LTC_FLOAT_1,s.rectAreaLTC2=Mt.LTC_FLOAT_2):(s.rectAreaLTC1=Mt.LTC_HALF_1,s.rectAreaLTC2=Mt.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Mt.LTC_FLOAT_1,s.rectAreaLTC2=Mt.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=Mt.LTC_HALF_1,s.rectAreaLTC2=Mt.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=h,s.ambient[1]=g,s.ambient[2]=x;let M=s.hash;(M.directionalLength!==v||M.pointLength!==p||M.spotLength!==d||M.rectAreaLength!==_||M.hemiLength!==y||M.numDirectionalShadows!==E||M.numPointShadows!==P||M.numSpotShadows!==S||M.numSpotMaps!==T||M.numLightProbes!==k)&&(s.directional.length=v,s.spot.length=d,s.rectArea.length=_,s.point.length=p,s.hemi.length=y,s.directionalShadow.length=E,s.directionalShadowMap.length=E,s.pointShadow.length=P,s.pointShadowMap.length=P,s.spotShadow.length=S,s.spotShadowMap.length=S,s.directionalShadowMatrix.length=E,s.pointShadowMatrix.length=P,s.spotLightMatrix.length=S+T-B,s.spotLightMap.length=T,s.numSpotLightShadowsWithMaps=B,s.numLightProbes=k,M.directionalLength=v,M.pointLength=p,M.spotLength=d,M.rectAreaLength=_,M.hemiLength=y,M.numDirectionalShadows=E,M.numPointShadows=P,M.numSpotShadows=S,M.numSpotMaps=T,M.numLightProbes=k,s.version=am++)}function c(u,f){let h=0,g=0,x=0,v=0,p=0,d=f.matrixWorldInverse;for(let _=0,y=u.length;_<y;_++){let E=u[_];if(E.isDirectionalLight){let P=s.directional[h];P.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(d),h++}else if(E.isSpotLight){let P=s.spot[x];P.position.setFromMatrixPosition(E.matrixWorld),P.position.applyMatrix4(d),P.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(d),x++}else if(E.isRectAreaLight){let P=s.rectArea[v];P.position.setFromMatrixPosition(E.matrixWorld),P.position.applyMatrix4(d),o.identity(),a.copy(E.matrixWorld),a.premultiply(d),o.extractRotation(a),P.halfWidth.set(E.width*.5,0,0),P.halfHeight.set(0,E.height*.5,0),P.halfWidth.applyMatrix4(o),P.halfHeight.applyMatrix4(o),v++}else if(E.isPointLight){let P=s.point[g];P.position.setFromMatrixPosition(E.matrixWorld),P.position.applyMatrix4(d),g++}else if(E.isHemisphereLight){let P=s.hemi[p];P.direction.setFromMatrixPosition(E.matrixWorld),P.direction.transformDirection(d),p++}}}return{setup:l,setupView:c,state:s}}function al(i,t){let e=new cm(i,t),n=[],s=[];function r(){n.length=0,s.length=0}function a(f){n.push(f)}function o(f){s.push(f)}function l(f){e.setup(n,f)}function c(f){e.setupView(n,f)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:e},setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function um(i,t){let e=new WeakMap;function n(r,a=0){let o=e.get(r),l;return o===void 0?(l=new al(i,t),e.set(r,[l])):a>=o.length?(l=new al(i,t),o.push(l)):l=o[a],l}function s(){e=new WeakMap}return{get:n,dispose:s}}var no=class extends Gn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=fu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},io=class extends Gn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},hm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fm=`uniform sampler2D shadow_pass;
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
}`;function dm(i,t,e){let n=new Us,s=new Ot,r=new Ot,a=new Me,o=new no({depthPacking:du}),l=new io,c={},u=e.maxTextureSize,f={[je]:Le,[Le]:je,[Ae]:Ae},h=new ue({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ot},radius:{value:4}},vertexShader:hm,fragmentShader:fm}),g=h.clone();g.defines.HORIZONTAL_PASS=1;let x=new se;x.setAttribute("position",new Kt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ie(x,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=pl;let d=this.type;this.render=function(S,T,B){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;let k=i.getRenderTarget(),m=i.getActiveCubeFace(),M=i.getActiveMipmapLevel(),D=i.state;D.setBlending(An),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let q=d!==on&&this.type===on,L=d===on&&this.type!==on;for(let X=0,C=S.length;X<C;X++){let I=S[X],N=I.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",I,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let V=N.getFrameExtents();if(s.multiply(V),r.copy(N.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/V.x),s.x=r.x*V.x,N.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/V.y),s.y=r.y*V.y,N.mapSize.y=r.y)),N.map===null||q===!0||L===!0){let $=this.type!==on?{minFilter:ye,magFilter:ye}:{};N.map!==null&&N.map.dispose(),N.map=new ln(s.x,s.y,$),N.map.texture.name=I.name+".shadowMap",N.camera.updateProjectionMatrix()}i.setRenderTarget(N.map),i.clear();let W=N.getViewportCount();for(let $=0;$<W;$++){let st=N.getViewport($);a.set(r.x*st.x,r.y*st.y,r.x*st.z,r.y*st.w),D.viewport(a),N.updateMatrices(I,$),n=N.getFrustum(),E(T,B,N.camera,I,this.type)}N.isPointLightShadow!==!0&&this.type===on&&_(N,B),N.needsUpdate=!1}d=this.type,p.needsUpdate=!1,i.setRenderTarget(k,m,M)};function _(S,T){let B=t.update(v);h.defines.VSM_SAMPLES!==S.blurSamples&&(h.defines.VSM_SAMPLES=S.blurSamples,g.defines.VSM_SAMPLES=S.blurSamples,h.needsUpdate=!0,g.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new ln(s.x,s.y)),h.uniforms.shadow_pass.value=S.map.texture,h.uniforms.resolution.value=S.mapSize,h.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(T,null,B,h,v,null),g.uniforms.shadow_pass.value=S.mapPass.texture,g.uniforms.resolution.value=S.mapSize,g.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(T,null,B,g,v,null)}function y(S,T,B,k){let m=null,M=B.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(M!==void 0)m=M;else if(m=B.isPointLight===!0?l:o,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let D=m.uuid,q=T.uuid,L=c[D];L===void 0&&(L={},c[D]=L);let X=L[q];X===void 0&&(X=m.clone(),L[q]=X,T.addEventListener("dispose",P)),m=X}if(m.visible=T.visible,m.wireframe=T.wireframe,k===on?m.side=T.shadowSide!==null?T.shadowSide:T.side:m.side=T.shadowSide!==null?T.shadowSide:f[T.side],m.alphaMap=T.alphaMap,m.alphaTest=T.alphaTest,m.map=T.map,m.clipShadows=T.clipShadows,m.clippingPlanes=T.clippingPlanes,m.clipIntersection=T.clipIntersection,m.displacementMap=T.displacementMap,m.displacementScale=T.displacementScale,m.displacementBias=T.displacementBias,m.wireframeLinewidth=T.wireframeLinewidth,m.linewidth=T.linewidth,B.isPointLight===!0&&m.isMeshDistanceMaterial===!0){let D=i.properties.get(m);D.light=B}return m}function E(S,T,B,k,m){if(S.visible===!1)return;if(S.layers.test(T.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&m===on)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,S.matrixWorld);let q=t.update(S),L=S.material;if(Array.isArray(L)){let X=q.groups;for(let C=0,I=X.length;C<I;C++){let N=X[C],V=L[N.materialIndex];if(V&&V.visible){let W=y(S,V,k,m);S.onBeforeShadow(i,S,T,B,q,W,N),i.renderBufferDirect(B,null,q,W,S,N),S.onAfterShadow(i,S,T,B,q,W,N)}}}else if(L.visible){let X=y(S,L,k,m);S.onBeforeShadow(i,S,T,B,q,X,null),i.renderBufferDirect(B,null,q,X,S,null),S.onAfterShadow(i,S,T,B,q,X,null)}}let D=S.children;for(let q=0,L=D.length;q<L;q++)E(D[q],T,B,k,m)}function P(S){S.target.removeEventListener("dispose",P);for(let B in c){let k=c[B],m=S.target.uuid;m in k&&(k[m].dispose(),delete k[m])}}}function pm(i,t,e){let n=e.isWebGL2;function s(){let w=!1,G=new Me,U=null,tt=new Me(0,0,0,0);return{setMask:function(J){U!==J&&!w&&(i.colorMask(J,J,J,J),U=J)},setLocked:function(J){w=J},setClear:function(J,vt,Lt,jt,ne){ne===!0&&(J*=jt,vt*=jt,Lt*=jt),G.set(J,vt,Lt,jt),tt.equals(G)===!1&&(i.clearColor(J,vt,Lt,jt),tt.copy(G))},reset:function(){w=!1,U=null,tt.set(-1,0,0,0)}}}function r(){let w=!1,G=null,U=null,tt=null;return{setTest:function(J){J?dt(i.DEPTH_TEST):Et(i.DEPTH_TEST)},setMask:function(J){G!==J&&!w&&(i.depthMask(J),G=J)},setFunc:function(J){if(U!==J){switch(J){case qc:i.depthFunc(i.NEVER);break;case Gc:i.depthFunc(i.ALWAYS);break;case Wc:i.depthFunc(i.LESS);break;case ys:i.depthFunc(i.LEQUAL);break;case Yc:i.depthFunc(i.EQUAL);break;case Xc:i.depthFunc(i.GEQUAL);break;case Qc:i.depthFunc(i.GREATER);break;case Jc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}U=J}},setLocked:function(J){w=J},setClear:function(J){tt!==J&&(i.clearDepth(J),tt=J)},reset:function(){w=!1,G=null,U=null,tt=null}}}function a(){let w=!1,G=null,U=null,tt=null,J=null,vt=null,Lt=null,jt=null,ne=null;return{setTest:function(Ht){w||(Ht?dt(i.STENCIL_TEST):Et(i.STENCIL_TEST))},setMask:function(Ht){G!==Ht&&!w&&(i.stencilMask(Ht),G=Ht)},setFunc:function(Ht,Wt,qt){(U!==Ht||tt!==Wt||J!==qt)&&(i.stencilFunc(Ht,Wt,qt),U=Ht,tt=Wt,J=qt)},setOp:function(Ht,Wt,qt){(vt!==Ht||Lt!==Wt||jt!==qt)&&(i.stencilOp(Ht,Wt,qt),vt=Ht,Lt=Wt,jt=qt)},setLocked:function(Ht){w=Ht},setClear:function(Ht){ne!==Ht&&(i.clearStencil(Ht),ne=Ht)},reset:function(){w=!1,G=null,U=null,tt=null,J=null,vt=null,Lt=null,jt=null,ne=null}}}let o=new s,l=new r,c=new a,u=new WeakMap,f=new WeakMap,h={},g={},x=new WeakMap,v=[],p=null,d=!1,_=null,y=null,E=null,P=null,S=null,T=null,B=null,k=new Ft(0,0,0),m=0,M=!1,D=null,q=null,L=null,X=null,C=null,I=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,V=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(W)[1]),N=V>=1):W.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),N=V>=2);let $=null,st={},_t=i.getParameter(i.SCISSOR_BOX),O=i.getParameter(i.VIEWPORT),z=new Me().fromArray(_t),rt=new Me().fromArray(O);function gt(w,G,U,tt){let J=new Uint8Array(4),vt=i.createTexture();i.bindTexture(w,vt),i.texParameteri(w,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(w,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Lt=0;Lt<U;Lt++)n&&(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)?i.texImage3D(G,0,i.RGBA,1,1,tt,0,i.RGBA,i.UNSIGNED_BYTE,J):i.texImage2D(G+Lt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,J);return vt}let ht={};ht[i.TEXTURE_2D]=gt(i.TEXTURE_2D,i.TEXTURE_2D,1),ht[i.TEXTURE_CUBE_MAP]=gt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(ht[i.TEXTURE_2D_ARRAY]=gt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ht[i.TEXTURE_3D]=gt(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),l.setClear(1),c.setClear(0),dt(i.DEPTH_TEST),l.setFunc(ys),xt(!1),at(Fo),dt(i.CULL_FACE),Z(An);function dt(w){h[w]!==!0&&(i.enable(w),h[w]=!0)}function Et(w){h[w]!==!1&&(i.disable(w),h[w]=!1)}function At(w,G){return g[w]!==G?(i.bindFramebuffer(w,G),g[w]=G,n&&(w===i.DRAW_FRAMEBUFFER&&(g[i.FRAMEBUFFER]=G),w===i.FRAMEBUFFER&&(g[i.DRAW_FRAMEBUFFER]=G)),!0):!1}function H(w,G){let U=v,tt=!1;if(w){U=x.get(G),U===void 0&&(U=[],x.set(G,U));let J=w.textures;if(U.length!==J.length||U[0]!==i.COLOR_ATTACHMENT0){for(let vt=0,Lt=J.length;vt<Lt;vt++)U[vt]=i.COLOR_ATTACHMENT0+vt;U.length=J.length,tt=!0}}else U[0]!==i.BACK&&(U[0]=i.BACK,tt=!0);if(tt)if(e.isWebGL2)i.drawBuffers(U);else if(t.has("WEBGL_draw_buffers")===!0)t.get("WEBGL_draw_buffers").drawBuffersWEBGL(U);else throw new Error("THREE.WebGLState: Usage of gl.drawBuffers() require WebGL2 or WEBGL_draw_buffers extension")}function ft(w){return p!==w?(i.useProgram(w),p=w,!0):!1}let j={[On]:i.FUNC_ADD,[Cc]:i.FUNC_SUBTRACT,[Rc]:i.FUNC_REVERSE_SUBTRACT};if(n)j[Ho]=i.MIN,j[qo]=i.MAX;else{let w=t.get("EXT_blend_minmax");w!==null&&(j[Ho]=w.MIN_EXT,j[qo]=w.MAX_EXT)}let ot={[Pc]:i.ZERO,[Ic]:i.ONE,[Lc]:i.SRC_COLOR,[Nr]:i.SRC_ALPHA,[Fc]:i.SRC_ALPHA_SATURATE,[Nc]:i.DST_COLOR,[Vc]:i.DST_ALPHA,[Dc]:i.ONE_MINUS_SRC_COLOR,[Br]:i.ONE_MINUS_SRC_ALPHA,[Bc]:i.ONE_MINUS_DST_COLOR,[Uc]:i.ONE_MINUS_DST_ALPHA,[Oc]:i.CONSTANT_COLOR,[zc]:i.ONE_MINUS_CONSTANT_COLOR,[kc]:i.CONSTANT_ALPHA,[Hc]:i.ONE_MINUS_CONSTANT_ALPHA};function Z(w,G,U,tt,J,vt,Lt,jt,ne,Ht){if(w===An){d===!0&&(Et(i.BLEND),d=!1);return}if(d===!1&&(dt(i.BLEND),d=!0),w!==Tc){if(w!==_||Ht!==M){if((y!==On||S!==On)&&(i.blendEquation(i.FUNC_ADD),y=On,S=On),Ht)switch(w){case Mn:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Oo:i.blendFunc(i.ONE,i.ONE);break;case zo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ko:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",w);break}else switch(w){case Mn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Oo:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case zo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ko:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",w);break}E=null,P=null,T=null,B=null,k.set(0,0,0),m=0,_=w,M=Ht}return}J=J||G,vt=vt||U,Lt=Lt||tt,(G!==y||J!==S)&&(i.blendEquationSeparate(j[G],j[J]),y=G,S=J),(U!==E||tt!==P||vt!==T||Lt!==B)&&(i.blendFuncSeparate(ot[U],ot[tt],ot[vt],ot[Lt]),E=U,P=tt,T=vt,B=Lt),(jt.equals(k)===!1||ne!==m)&&(i.blendColor(jt.r,jt.g,jt.b,ne),k.copy(jt),m=ne),_=w,M=!1}function ut(w,G){w.side===Ae?Et(i.CULL_FACE):dt(i.CULL_FACE);let U=w.side===Le;G&&(U=!U),xt(U),w.blending===Mn&&w.transparent===!1?Z(An):Z(w.blending,w.blendEquation,w.blendSrc,w.blendDst,w.blendEquationAlpha,w.blendSrcAlpha,w.blendDstAlpha,w.blendColor,w.blendAlpha,w.premultipliedAlpha),l.setFunc(w.depthFunc),l.setTest(w.depthTest),l.setMask(w.depthWrite),o.setMask(w.colorWrite);let tt=w.stencilWrite;c.setTest(tt),tt&&(c.setMask(w.stencilWriteMask),c.setFunc(w.stencilFunc,w.stencilRef,w.stencilFuncMask),c.setOp(w.stencilFail,w.stencilZFail,w.stencilZPass)),R(w.polygonOffset,w.polygonOffsetFactor,w.polygonOffsetUnits),w.alphaToCoverage===!0?dt(i.SAMPLE_ALPHA_TO_COVERAGE):Et(i.SAMPLE_ALPHA_TO_COVERAGE)}function xt(w){D!==w&&(w?i.frontFace(i.CW):i.frontFace(i.CCW),D=w)}function at(w){w!==wc?(dt(i.CULL_FACE),w!==q&&(w===Fo?i.cullFace(i.BACK):w===Ec?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Et(i.CULL_FACE),q=w}function bt(w){w!==L&&(N&&i.lineWidth(w),L=w)}function R(w,G,U){w?(dt(i.POLYGON_OFFSET_FILL),(X!==G||C!==U)&&(i.polygonOffset(G,U),X=G,C=U)):Et(i.POLYGON_OFFSET_FILL)}function A(w){w?dt(i.SCISSOR_TEST):Et(i.SCISSOR_TEST)}function Q(w){w===void 0&&(w=i.TEXTURE0+I-1),$!==w&&(i.activeTexture(w),$=w)}function it(w,G,U){U===void 0&&($===null?U=i.TEXTURE0+I-1:U=$);let tt=st[U];tt===void 0&&(tt={type:void 0,texture:void 0},st[U]=tt),(tt.type!==w||tt.texture!==G)&&($!==U&&(i.activeTexture(U),$=U),i.bindTexture(w,G||ht[w]),tt.type=w,tt.texture=G)}function lt(){let w=st[$];w!==void 0&&w.type!==void 0&&(i.bindTexture(w.type,null),w.type=void 0,w.texture=void 0)}function ct(){try{i.compressedTexImage2D.apply(i,arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function Rt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function St(){try{i.texSubImage2D.apply(i,arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function pt(){try{i.texSubImage3D.apply(i,arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function yt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function Dt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function mt(){try{i.texStorage2D.apply(i,arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function ee(){try{i.texStorage3D.apply(i,arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function Nt(){try{i.texImage2D.apply(i,arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function Pt(){try{i.texImage3D.apply(i,arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function wt(w){z.equals(w)===!1&&(i.scissor(w.x,w.y,w.z,w.w),z.copy(w))}function Tt(w){rt.equals(w)===!1&&(i.viewport(w.x,w.y,w.z,w.w),rt.copy(w))}function kt(w,G){let U=f.get(G);U===void 0&&(U=new WeakMap,f.set(G,U));let tt=U.get(w);tt===void 0&&(tt=i.getUniformBlockIndex(G,w.name),U.set(w,tt))}function Vt(w,G){let tt=f.get(G).get(w);u.get(G)!==tt&&(i.uniformBlockBinding(G,tt,w.__bindingPointIndex),u.set(G,tt))}function $t(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},$=null,st={},g={},x=new WeakMap,v=[],p=null,d=!1,_=null,y=null,E=null,P=null,S=null,T=null,B=null,k=new Ft(0,0,0),m=0,M=!1,D=null,q=null,L=null,X=null,C=null,z.set(0,0,i.canvas.width,i.canvas.height),rt.set(0,0,i.canvas.width,i.canvas.height),o.reset(),l.reset(),c.reset()}return{buffers:{color:o,depth:l,stencil:c},enable:dt,disable:Et,bindFramebuffer:At,drawBuffers:H,useProgram:ft,setBlending:Z,setMaterial:ut,setFlipSided:xt,setCullFace:at,setLineWidth:bt,setPolygonOffset:R,setScissorTest:A,activeTexture:Q,bindTexture:it,unbindTexture:lt,compressedTexImage2D:ct,compressedTexImage3D:Rt,texImage2D:Nt,texImage3D:Pt,updateUBOMapping:kt,uniformBlockBinding:Vt,texStorage2D:mt,texStorage3D:ee,texSubImage2D:St,texSubImage3D:pt,compressedTexSubImage2D:yt,compressedTexSubImage3D:Dt,scissor:wt,viewport:Tt,reset:$t}}function mm(i,t,e,n,s,r,a){let o=s.isWebGL2,l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Ot,f=new WeakMap,h,g=new WeakMap,x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(R){}function v(R,A){return x?new OffscreenCanvas(R,A):bs("canvas")}function p(R,A,Q,it){let lt=1,ct=bt(R);if((ct.width>it||ct.height>it)&&(lt=it/Math.max(ct.width,ct.height)),lt<1||A===!0)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let Rt=A?Gr:Math.floor,St=Rt(lt*ct.width),pt=Rt(lt*ct.height);h===void 0&&(h=v(St,pt));let yt=Q?v(St,pt):h;return yt.width=St,yt.height=pt,yt.getContext("2d").drawImage(R,0,0,St,pt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ct.width+"x"+ct.height+") to ("+St+"x"+pt+")."),yt}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ct.width+"x"+ct.height+")."),R;return R}function d(R){let A=bt(R);return _a(A.width)&&_a(A.height)}function _(R){return o?!1:R.wrapS!==Ie||R.wrapT!==Ie||R.minFilter!==ye&&R.minFilter!==ve}function y(R,A){return R.generateMipmaps&&A&&R.minFilter!==ye&&R.minFilter!==ve}function E(R){i.generateMipmap(R)}function P(R,A,Q,it,lt=!1){if(o===!1)return A;if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ct=A;if(A===i.RED&&(Q===i.FLOAT&&(ct=i.R32F),Q===i.HALF_FLOAT&&(ct=i.R16F),Q===i.UNSIGNED_BYTE&&(ct=i.R8)),A===i.RED_INTEGER&&(Q===i.UNSIGNED_BYTE&&(ct=i.R8UI),Q===i.UNSIGNED_SHORT&&(ct=i.R16UI),Q===i.UNSIGNED_INT&&(ct=i.R32UI),Q===i.BYTE&&(ct=i.R8I),Q===i.SHORT&&(ct=i.R16I),Q===i.INT&&(ct=i.R32I)),A===i.RG&&(Q===i.FLOAT&&(ct=i.RG32F),Q===i.HALF_FLOAT&&(ct=i.RG16F),Q===i.UNSIGNED_BYTE&&(ct=i.RG8)),A===i.RG_INTEGER&&(Q===i.UNSIGNED_BYTE&&(ct=i.RG8UI),Q===i.UNSIGNED_SHORT&&(ct=i.RG16UI),Q===i.UNSIGNED_INT&&(ct=i.RG32UI),Q===i.BYTE&&(ct=i.RG8I),Q===i.SHORT&&(ct=i.RG16I),Q===i.INT&&(ct=i.RG32I)),A===i.RGBA){let Rt=lt?_s:te.getTransfer(it);Q===i.FLOAT&&(ct=i.RGBA32F),Q===i.HALF_FLOAT&&(ct=i.RGBA16F),Q===i.UNSIGNED_BYTE&&(ct=Rt===re?i.SRGB8_ALPHA8:i.RGBA8),Q===i.UNSIGNED_SHORT_4_4_4_4&&(ct=i.RGBA4),Q===i.UNSIGNED_SHORT_5_5_5_1&&(ct=i.RGB5_A1)}return(ct===i.R16F||ct===i.R32F||ct===i.RG16F||ct===i.RG32F||ct===i.RGBA16F||ct===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ct}function S(R,A,Q){return y(R,Q)===!0||R.isFramebufferTexture&&R.minFilter!==ye&&R.minFilter!==ve?Math.log2(Math.max(A.width,A.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?A.mipmaps.length:1}function T(R){return R===ye||R===Go||R===Ri?i.NEAREST:i.LINEAR}function B(R){let A=R.target;A.removeEventListener("dispose",B),m(A),A.isVideoTexture&&f.delete(A)}function k(R){let A=R.target;A.removeEventListener("dispose",k),D(A)}function m(R){let A=n.get(R);if(A.__webglInit===void 0)return;let Q=R.source,it=g.get(Q);if(it){let lt=it[A.__cacheKey];lt.usedTimes--,lt.usedTimes===0&&M(R),Object.keys(it).length===0&&g.delete(Q)}n.remove(R)}function M(R){let A=n.get(R);i.deleteTexture(A.__webglTexture);let Q=R.source,it=g.get(Q);delete it[A.__cacheKey],a.memory.textures--}function D(R){let A=n.get(R);if(R.depthTexture&&R.depthTexture.dispose(),R.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(A.__webglFramebuffer[it]))for(let lt=0;lt<A.__webglFramebuffer[it].length;lt++)i.deleteFramebuffer(A.__webglFramebuffer[it][lt]);else i.deleteFramebuffer(A.__webglFramebuffer[it]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[it])}else{if(Array.isArray(A.__webglFramebuffer))for(let it=0;it<A.__webglFramebuffer.length;it++)i.deleteFramebuffer(A.__webglFramebuffer[it]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let it=0;it<A.__webglColorRenderbuffer.length;it++)A.__webglColorRenderbuffer[it]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[it]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let Q=R.textures;for(let it=0,lt=Q.length;it<lt;it++){let ct=n.get(Q[it]);ct.__webglTexture&&(i.deleteTexture(ct.__webglTexture),a.memory.textures--),n.remove(Q[it])}n.remove(R)}let q=0;function L(){q=0}function X(){let R=q;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),q+=1,R}function C(R){let A=[];return A.push(R.wrapS),A.push(R.wrapT),A.push(R.wrapR||0),A.push(R.magFilter),A.push(R.minFilter),A.push(R.anisotropy),A.push(R.internalFormat),A.push(R.format),A.push(R.type),A.push(R.generateMipmaps),A.push(R.premultiplyAlpha),A.push(R.flipY),A.push(R.unpackAlignment),A.push(R.colorSpace),A.join()}function I(R,A){let Q=n.get(R);if(R.isVideoTexture&&xt(R),R.isRenderTargetTexture===!1&&R.version>0&&Q.__version!==R.version){let it=R.image;if(it===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{rt(Q,R,A);return}}e.bindTexture(i.TEXTURE_2D,Q.__webglTexture,i.TEXTURE0+A)}function N(R,A){let Q=n.get(R);if(R.version>0&&Q.__version!==R.version){rt(Q,R,A);return}e.bindTexture(i.TEXTURE_2D_ARRAY,Q.__webglTexture,i.TEXTURE0+A)}function V(R,A){let Q=n.get(R);if(R.version>0&&Q.__version!==R.version){rt(Q,R,A);return}e.bindTexture(i.TEXTURE_3D,Q.__webglTexture,i.TEXTURE0+A)}function W(R,A){let Q=n.get(R);if(R.version>0&&Q.__version!==R.version){gt(Q,R,A);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture,i.TEXTURE0+A)}let $={[zr]:i.REPEAT,[Ie]:i.CLAMP_TO_EDGE,[kr]:i.MIRRORED_REPEAT},st={[ye]:i.NEAREST,[Go]:i.NEAREST_MIPMAP_NEAREST,[Ri]:i.NEAREST_MIPMAP_LINEAR,[ve]:i.LINEAR,[ir]:i.LINEAR_MIPMAP_NEAREST,[kn]:i.LINEAR_MIPMAP_LINEAR},_t={[gu]:i.NEVER,[_u]:i.ALWAYS,[xu]:i.LESS,[El]:i.LEQUAL,[vu]:i.EQUAL,[Mu]:i.GEQUAL,[yu]:i.GREATER,[Au]:i.NOTEQUAL};function O(R,A,Q){if(A.type===Ze&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===ve||A.magFilter===ir||A.magFilter===Ri||A.magFilter===kn||A.minFilter===ve||A.minFilter===ir||A.minFilter===Ri||A.minFilter===kn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),Q?(i.texParameteri(R,i.TEXTURE_WRAP_S,$[A.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,$[A.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,$[A.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,st[A.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,st[A.minFilter])):(i.texParameteri(R,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(R,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(A.wrapS!==Ie||A.wrapT!==Ie)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(R,i.TEXTURE_MAG_FILTER,T(A.magFilter)),i.texParameteri(R,i.TEXTURE_MIN_FILTER,T(A.minFilter)),A.minFilter!==ye&&A.minFilter!==ve&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),A.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,_t[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===ye||A.minFilter!==Ri&&A.minFilter!==kn||A.type===Ze&&t.has("OES_texture_float_linear")===!1||o===!1&&A.type===Fi&&t.has("OES_texture_half_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let it=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,it.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function z(R,A){let Q=!1;R.__webglInit===void 0&&(R.__webglInit=!0,A.addEventListener("dispose",B));let it=A.source,lt=g.get(it);lt===void 0&&(lt={},g.set(it,lt));let ct=C(A);if(ct!==R.__cacheKey){lt[ct]===void 0&&(lt[ct]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Q=!0),lt[ct].usedTimes++;let Rt=lt[R.__cacheKey];Rt!==void 0&&(lt[R.__cacheKey].usedTimes--,Rt.usedTimes===0&&M(A)),R.__cacheKey=ct,R.__webglTexture=lt[ct].texture}return Q}function rt(R,A,Q){let it=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(it=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(it=i.TEXTURE_3D);let lt=z(R,A),ct=A.source;e.bindTexture(it,R.__webglTexture,i.TEXTURE0+Q);let Rt=n.get(ct);if(ct.version!==Rt.__version||lt===!0){e.activeTexture(i.TEXTURE0+Q);let St=te.getPrimaries(te.workingColorSpace),pt=A.colorSpace===Ke?null:te.getPrimaries(A.colorSpace),yt=A.colorSpace===Ke||St===pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);let Dt=_(A)&&d(A.image)===!1,mt=p(A.image,Dt,!1,s.maxTextureSize);mt=at(A,mt);let ee=d(mt)||o,Nt=r.convert(A.format,A.colorSpace),Pt=r.convert(A.type),wt=P(A.internalFormat,Nt,Pt,A.colorSpace,A.isVideoTexture);O(it,A,ee);let Tt,kt=A.mipmaps,Vt=o&&A.isVideoTexture!==!0&&wt!==wl,$t=Rt.__version===void 0||lt===!0,w=ct.dataReady,G=S(A,mt,ee);if(A.isDepthTexture)wt=i.DEPTH_COMPONENT,o?A.type===Ze?wt=i.DEPTH_COMPONENT32F:A.type===vn?wt=i.DEPTH_COMPONENT24:A.type===Hn?wt=i.DEPTH24_STENCIL8:wt=i.DEPTH_COMPONENT16:A.type===Ze&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),A.format===qn&&wt===i.DEPTH_COMPONENT&&A.type!==wo&&A.type!==vn&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),A.type=vn,Pt=r.convert(A.type)),A.format===_i&&wt===i.DEPTH_COMPONENT&&(wt=i.DEPTH_STENCIL,A.type!==Hn&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),A.type=Hn,Pt=r.convert(A.type))),$t&&(Vt?e.texStorage2D(i.TEXTURE_2D,1,wt,mt.width,mt.height):e.texImage2D(i.TEXTURE_2D,0,wt,mt.width,mt.height,0,Nt,Pt,null));else if(A.isDataTexture)if(kt.length>0&&ee){Vt&&$t&&e.texStorage2D(i.TEXTURE_2D,G,wt,kt[0].width,kt[0].height);for(let U=0,tt=kt.length;U<tt;U++)Tt=kt[U],Vt?w&&e.texSubImage2D(i.TEXTURE_2D,U,0,0,Tt.width,Tt.height,Nt,Pt,Tt.data):e.texImage2D(i.TEXTURE_2D,U,wt,Tt.width,Tt.height,0,Nt,Pt,Tt.data);A.generateMipmaps=!1}else Vt?($t&&e.texStorage2D(i.TEXTURE_2D,G,wt,mt.width,mt.height),w&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,mt.width,mt.height,Nt,Pt,mt.data)):e.texImage2D(i.TEXTURE_2D,0,wt,mt.width,mt.height,0,Nt,Pt,mt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Vt&&$t&&e.texStorage3D(i.TEXTURE_2D_ARRAY,G,wt,kt[0].width,kt[0].height,mt.depth);for(let U=0,tt=kt.length;U<tt;U++)Tt=kt[U],A.format!==Xe?Nt!==null?Vt?w&&e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,U,0,0,0,Tt.width,Tt.height,mt.depth,Nt,Tt.data,0,0):e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,U,wt,Tt.width,Tt.height,mt.depth,0,Tt.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Vt?w&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,U,0,0,0,Tt.width,Tt.height,mt.depth,Nt,Pt,Tt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,U,wt,Tt.width,Tt.height,mt.depth,0,Nt,Pt,Tt.data)}else{Vt&&$t&&e.texStorage2D(i.TEXTURE_2D,G,wt,kt[0].width,kt[0].height);for(let U=0,tt=kt.length;U<tt;U++)Tt=kt[U],A.format!==Xe?Nt!==null?Vt?w&&e.compressedTexSubImage2D(i.TEXTURE_2D,U,0,0,Tt.width,Tt.height,Nt,Tt.data):e.compressedTexImage2D(i.TEXTURE_2D,U,wt,Tt.width,Tt.height,0,Tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Vt?w&&e.texSubImage2D(i.TEXTURE_2D,U,0,0,Tt.width,Tt.height,Nt,Pt,Tt.data):e.texImage2D(i.TEXTURE_2D,U,wt,Tt.width,Tt.height,0,Nt,Pt,Tt.data)}else if(A.isDataArrayTexture)Vt?($t&&e.texStorage3D(i.TEXTURE_2D_ARRAY,G,wt,mt.width,mt.height,mt.depth),w&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,mt.width,mt.height,mt.depth,Nt,Pt,mt.data)):e.texImage3D(i.TEXTURE_2D_ARRAY,0,wt,mt.width,mt.height,mt.depth,0,Nt,Pt,mt.data);else if(A.isData3DTexture)Vt?($t&&e.texStorage3D(i.TEXTURE_3D,G,wt,mt.width,mt.height,mt.depth),w&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,mt.width,mt.height,mt.depth,Nt,Pt,mt.data)):e.texImage3D(i.TEXTURE_3D,0,wt,mt.width,mt.height,mt.depth,0,Nt,Pt,mt.data);else if(A.isFramebufferTexture){if($t)if(Vt)e.texStorage2D(i.TEXTURE_2D,G,wt,mt.width,mt.height);else{let U=mt.width,tt=mt.height;for(let J=0;J<G;J++)e.texImage2D(i.TEXTURE_2D,J,wt,U,tt,0,Nt,Pt,null),U>>=1,tt>>=1}}else if(kt.length>0&&ee){if(Vt&&$t){let U=bt(kt[0]);e.texStorage2D(i.TEXTURE_2D,G,wt,U.width,U.height)}for(let U=0,tt=kt.length;U<tt;U++)Tt=kt[U],Vt?w&&e.texSubImage2D(i.TEXTURE_2D,U,0,0,Nt,Pt,Tt):e.texImage2D(i.TEXTURE_2D,U,wt,Nt,Pt,Tt);A.generateMipmaps=!1}else if(Vt){if($t){let U=bt(mt);e.texStorage2D(i.TEXTURE_2D,G,wt,U.width,U.height)}w&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Nt,Pt,mt)}else e.texImage2D(i.TEXTURE_2D,0,wt,Nt,Pt,mt);y(A,ee)&&E(it),Rt.__version=ct.version,A.onUpdate&&A.onUpdate(A)}R.__version=A.version}function gt(R,A,Q){if(A.image.length!==6)return;let it=z(R,A),lt=A.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+Q);let ct=n.get(lt);if(lt.version!==ct.__version||it===!0){e.activeTexture(i.TEXTURE0+Q);let Rt=te.getPrimaries(te.workingColorSpace),St=A.colorSpace===Ke?null:te.getPrimaries(A.colorSpace),pt=A.colorSpace===Ke||Rt===St?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,pt);let yt=A.isCompressedTexture||A.image[0].isCompressedTexture,Dt=A.image[0]&&A.image[0].isDataTexture,mt=[];for(let U=0;U<6;U++)!yt&&!Dt?mt[U]=p(A.image[U],!1,!0,s.maxCubemapSize):mt[U]=Dt?A.image[U].image:A.image[U],mt[U]=at(A,mt[U]);let ee=mt[0],Nt=d(ee)||o,Pt=r.convert(A.format,A.colorSpace),wt=r.convert(A.type),Tt=P(A.internalFormat,Pt,wt,A.colorSpace),kt=o&&A.isVideoTexture!==!0,Vt=ct.__version===void 0||it===!0,$t=lt.dataReady,w=S(A,ee,Nt);O(i.TEXTURE_CUBE_MAP,A,Nt);let G;if(yt){kt&&Vt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,w,Tt,ee.width,ee.height);for(let U=0;U<6;U++){G=mt[U].mipmaps;for(let tt=0;tt<G.length;tt++){let J=G[tt];A.format!==Xe?Pt!==null?kt?$t&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+U,tt,0,0,J.width,J.height,Pt,J.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+U,tt,Tt,J.width,J.height,0,J.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):kt?$t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+U,tt,0,0,J.width,J.height,Pt,wt,J.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+U,tt,Tt,J.width,J.height,0,Pt,wt,J.data)}}}else{if(G=A.mipmaps,kt&&Vt){G.length>0&&w++;let U=bt(mt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,w,Tt,U.width,U.height)}for(let U=0;U<6;U++)if(Dt){kt?$t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+U,0,0,0,mt[U].width,mt[U].height,Pt,wt,mt[U].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+U,0,Tt,mt[U].width,mt[U].height,0,Pt,wt,mt[U].data);for(let tt=0;tt<G.length;tt++){let vt=G[tt].image[U].image;kt?$t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+U,tt+1,0,0,vt.width,vt.height,Pt,wt,vt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+U,tt+1,Tt,vt.width,vt.height,0,Pt,wt,vt.data)}}else{kt?$t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+U,0,0,0,Pt,wt,mt[U]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+U,0,Tt,Pt,wt,mt[U]);for(let tt=0;tt<G.length;tt++){let J=G[tt];kt?$t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+U,tt+1,0,0,Pt,wt,J.image[U]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+U,tt+1,Tt,Pt,wt,J.image[U])}}}y(A,Nt)&&E(i.TEXTURE_CUBE_MAP),ct.__version=lt.version,A.onUpdate&&A.onUpdate(A)}R.__version=A.version}function ht(R,A,Q,it,lt,ct){let Rt=r.convert(Q.format,Q.colorSpace),St=r.convert(Q.type),pt=P(Q.internalFormat,Rt,St,Q.colorSpace);if(!n.get(A).__hasExternalTextures){let Dt=Math.max(1,A.width>>ct),mt=Math.max(1,A.height>>ct);lt===i.TEXTURE_3D||lt===i.TEXTURE_2D_ARRAY?e.texImage3D(lt,ct,pt,Dt,mt,A.depth,0,Rt,St,null):e.texImage2D(lt,ct,pt,Dt,mt,0,Rt,St,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),ut(A)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,it,lt,n.get(Q).__webglTexture,0,Z(A)):(lt===i.TEXTURE_2D||lt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&lt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,it,lt,n.get(Q).__webglTexture,ct),e.bindFramebuffer(i.FRAMEBUFFER,null)}function dt(R,A,Q){if(i.bindRenderbuffer(i.RENDERBUFFER,R),A.depthBuffer&&!A.stencilBuffer){let it=o===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(Q||ut(A)){let lt=A.depthTexture;lt&&lt.isDepthTexture&&(lt.type===Ze?it=i.DEPTH_COMPONENT32F:lt.type===vn&&(it=i.DEPTH_COMPONENT24));let ct=Z(A);ut(A)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ct,it,A.width,A.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,ct,it,A.width,A.height)}else i.renderbufferStorage(i.RENDERBUFFER,it,A.width,A.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,R)}else if(A.depthBuffer&&A.stencilBuffer){let it=Z(A);Q&&ut(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,it,i.DEPTH24_STENCIL8,A.width,A.height):ut(A)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,it,i.DEPTH24_STENCIL8,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,R)}else{let it=A.textures;for(let lt=0;lt<it.length;lt++){let ct=it[lt],Rt=r.convert(ct.format,ct.colorSpace),St=r.convert(ct.type),pt=P(ct.internalFormat,Rt,St,ct.colorSpace),yt=Z(A);Q&&ut(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,yt,pt,A.width,A.height):ut(A)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,yt,pt,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,pt,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Et(R,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(A.depthTexture).__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),I(A.depthTexture,0);let it=n.get(A.depthTexture).__webglTexture,lt=Z(A);if(A.depthTexture.format===qn)ut(A)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,it,0,lt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,it,0);else if(A.depthTexture.format===_i)ut(A)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,it,0,lt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function At(R){let A=n.get(R),Q=R.isWebGLCubeRenderTarget===!0;if(R.depthTexture&&!A.__autoAllocateDepthBuffer){if(Q)throw new Error("target.depthTexture not supported in Cube render targets");Et(A.__webglFramebuffer,R)}else if(Q){A.__webglDepthbuffer=[];for(let it=0;it<6;it++)e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[it]),A.__webglDepthbuffer[it]=i.createRenderbuffer(),dt(A.__webglDepthbuffer[it],R,!1)}else e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer=i.createRenderbuffer(),dt(A.__webglDepthbuffer,R,!1);e.bindFramebuffer(i.FRAMEBUFFER,null)}function H(R,A,Q){let it=n.get(R);A!==void 0&&ht(it.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Q!==void 0&&At(R)}function ft(R){let A=R.texture,Q=n.get(R),it=n.get(A);R.addEventListener("dispose",k);let lt=R.textures,ct=R.isWebGLCubeRenderTarget===!0,Rt=lt.length>1,St=d(R)||o;if(Rt||(it.__webglTexture===void 0&&(it.__webglTexture=i.createTexture()),it.__version=A.version,a.memory.textures++),ct){Q.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(o&&A.mipmaps&&A.mipmaps.length>0){Q.__webglFramebuffer[pt]=[];for(let yt=0;yt<A.mipmaps.length;yt++)Q.__webglFramebuffer[pt][yt]=i.createFramebuffer()}else Q.__webglFramebuffer[pt]=i.createFramebuffer()}else{if(o&&A.mipmaps&&A.mipmaps.length>0){Q.__webglFramebuffer=[];for(let pt=0;pt<A.mipmaps.length;pt++)Q.__webglFramebuffer[pt]=i.createFramebuffer()}else Q.__webglFramebuffer=i.createFramebuffer();if(Rt)if(s.drawBuffers)for(let pt=0,yt=lt.length;pt<yt;pt++){let Dt=n.get(lt[pt]);Dt.__webglTexture===void 0&&(Dt.__webglTexture=i.createTexture(),a.memory.textures++)}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&R.samples>0&&ut(R)===!1){Q.__webglMultisampledFramebuffer=i.createFramebuffer(),Q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let pt=0;pt<lt.length;pt++){let yt=lt[pt];Q.__webglColorRenderbuffer[pt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Q.__webglColorRenderbuffer[pt]);let Dt=r.convert(yt.format,yt.colorSpace),mt=r.convert(yt.type),ee=P(yt.internalFormat,Dt,mt,yt.colorSpace,R.isXRRenderTarget===!0),Nt=Z(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Nt,ee,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,Q.__webglColorRenderbuffer[pt])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(Q.__webglDepthRenderbuffer=i.createRenderbuffer(),dt(Q.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ct){e.bindTexture(i.TEXTURE_CUBE_MAP,it.__webglTexture),O(i.TEXTURE_CUBE_MAP,A,St);for(let pt=0;pt<6;pt++)if(o&&A.mipmaps&&A.mipmaps.length>0)for(let yt=0;yt<A.mipmaps.length;yt++)ht(Q.__webglFramebuffer[pt][yt],R,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,yt);else ht(Q.__webglFramebuffer[pt],R,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);y(A,St)&&E(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Rt){for(let pt=0,yt=lt.length;pt<yt;pt++){let Dt=lt[pt],mt=n.get(Dt);e.bindTexture(i.TEXTURE_2D,mt.__webglTexture),O(i.TEXTURE_2D,Dt,St),ht(Q.__webglFramebuffer,R,Dt,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,0),y(Dt,St)&&E(i.TEXTURE_2D)}e.unbindTexture()}else{let pt=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(o?pt=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(pt,it.__webglTexture),O(pt,A,St),o&&A.mipmaps&&A.mipmaps.length>0)for(let yt=0;yt<A.mipmaps.length;yt++)ht(Q.__webglFramebuffer[yt],R,A,i.COLOR_ATTACHMENT0,pt,yt);else ht(Q.__webglFramebuffer,R,A,i.COLOR_ATTACHMENT0,pt,0);y(A,St)&&E(pt),e.unbindTexture()}R.depthBuffer&&At(R)}function j(R){let A=d(R)||o,Q=R.textures;for(let it=0,lt=Q.length;it<lt;it++){let ct=Q[it];if(y(ct,A)){let Rt=R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,St=n.get(ct).__webglTexture;e.bindTexture(Rt,St),E(Rt),e.unbindTexture()}}}function ot(R){if(o&&R.samples>0&&ut(R)===!1){let A=R.textures,Q=R.width,it=R.height,lt=i.COLOR_BUFFER_BIT,ct=[],Rt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=n.get(R),pt=A.length>1;if(pt)for(let yt=0;yt<A.length;yt++)e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let yt=0;yt<A.length;yt++){ct.push(i.COLOR_ATTACHMENT0+yt),R.depthBuffer&&ct.push(Rt);let Dt=St.__ignoreDepthValues!==void 0?St.__ignoreDepthValues:!1;if(Dt===!1&&(R.depthBuffer&&(lt|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&(lt|=i.STENCIL_BUFFER_BIT)),pt&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,St.__webglColorRenderbuffer[yt]),Dt===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[Rt]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[Rt])),pt){let mt=n.get(A[yt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,mt,0)}i.blitFramebuffer(0,0,Q,it,0,0,Q,it,lt,i.NEAREST),c&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ct)}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),pt)for(let yt=0;yt<A.length;yt++){e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,St.__webglColorRenderbuffer[yt]);let Dt=n.get(A[yt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,Dt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}}function Z(R){return Math.min(s.maxSamples,R.samples)}function ut(R){let A=n.get(R);return o&&R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function xt(R){let A=a.render.frame;f.get(R)!==A&&(f.set(R,A),R.update())}function at(R,A){let Q=R.colorSpace,it=R.format,lt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||R.format===Hr||Q!==Tn&&Q!==Ke&&(te.getTransfer(Q)===re?o===!1?t.has("EXT_sRGB")===!0&&it===Xe?(R.format=Hr,R.minFilter=ve,R.generateMipmaps=!1):A=Ts.sRGBToLinear(A):(it!==Xe||lt!==Sn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Q)),A}function bt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(u.width=R.naturalWidth||R.width,u.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(u.width=R.displayWidth,u.height=R.displayHeight):(u.width=R.width,u.height=R.height),u}this.allocateTextureUnit=X,this.resetTextureUnits=L,this.setTexture2D=I,this.setTexture2DArray=N,this.setTexture3D=V,this.setTextureCube=W,this.rebindTextures=H,this.setupRenderTarget=ft,this.updateRenderTargetMipmap=j,this.updateMultisampleRenderTarget=ot,this.setupDepthRenderbuffer=At,this.setupFrameBufferTexture=ht,this.useMultisampledRTT=ut}function gm(i,t,e){let n=e.isWebGL2;function s(r,a=Ke){let o,l=te.getTransfer(a);if(r===Sn)return i.UNSIGNED_BYTE;if(r===vl)return i.UNSIGNED_SHORT_4_4_4_4;if(r===yl)return i.UNSIGNED_SHORT_5_5_5_1;if(r===ru)return i.BYTE;if(r===ou)return i.SHORT;if(r===wo)return i.UNSIGNED_SHORT;if(r===xl)return i.INT;if(r===vn)return i.UNSIGNED_INT;if(r===Ze)return i.FLOAT;if(r===Fi)return n?i.HALF_FLOAT:(o=t.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===au)return i.ALPHA;if(r===Xe)return i.RGBA;if(r===lu)return i.LUMINANCE;if(r===cu)return i.LUMINANCE_ALPHA;if(r===qn)return i.DEPTH_COMPONENT;if(r===_i)return i.DEPTH_STENCIL;if(r===Hr)return o=t.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===Al)return i.RED;if(r===Ml)return i.RED_INTEGER;if(r===uu)return i.RG;if(r===_l)return i.RG_INTEGER;if(r===Sl)return i.RGBA_INTEGER;if(r===sr||r===rr||r===or||r===ar)if(l===re)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===sr)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===rr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===or)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===ar)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===sr)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===rr)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===or)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===ar)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Wo||r===Yo||r===Xo||r===Qo)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===Wo)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Yo)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Xo)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Qo)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===wl)return o=t.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Jo||r===Zo)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(r===Jo)return l===re?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===Zo)return l===re?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Ko||r===jo||r===$o||r===ta||r===ea||r===na||r===ia||r===sa||r===ra||r===oa||r===aa||r===la||r===ca||r===ua)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(r===Ko)return l===re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===jo)return l===re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===$o)return l===re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===ta)return l===re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===ea)return l===re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===na)return l===re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===ia)return l===re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===sa)return l===re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===ra)return l===re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===oa)return l===re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===aa)return l===re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===la)return l===re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===ca)return l===re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===ua)return l===re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===lr||r===ha||r===fa)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(r===lr)return l===re?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===ha)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===fa)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===hu||r===da||r===pa||r===ma)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(r===lr)return o.COMPRESSED_RED_RGTC1_EXT;if(r===da)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===pa)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===ma)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Hn?n?i.UNSIGNED_INT_24_8:(o=t.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}var so=class extends be{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},yn=class extends De{constructor(){super(),this.isGroup=!0,this.type="Group"}},xm={type:"move"},Bi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new yn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new yn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new yn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let p=e.getJointPose(v,n),d=this._getHandJoint(c,v);p!==null&&(d.matrix.fromArray(p.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=p.radius),d.visible=p!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),g=.02,x=.005;c.inputState.pinching&&h>g+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=g-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(xm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new yn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},vm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ym=`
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

}`,ro=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new Te,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}render(t,e){if(this.texture!==null){if(this.mesh===null){let n=e.cameras[0].viewport,s=new ue({extensions:{fragDepth:!0},vertexShader:vm,fragmentShader:ym,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new ie(new Yn(20,20),s)}t.render(this.mesh,e)}}reset(){this.texture=null,this.mesh=null}},oo=class extends wn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,f=null,h=null,g=null,x=null,v=new ro,p=e.getContextAttributes(),d=null,_=null,y=[],E=[],P=new Ot,S=null,T=new be;T.layers.enable(1),T.viewport=new Me;let B=new be;B.layers.enable(2),B.viewport=new Me;let k=[T,B],m=new so;m.layers.enable(1),m.layers.enable(2);let M=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let z=y[O];return z===void 0&&(z=new Bi,y[O]=z),z.getTargetRaySpace()},this.getControllerGrip=function(O){let z=y[O];return z===void 0&&(z=new Bi,y[O]=z),z.getGripSpace()},this.getHand=function(O){let z=y[O];return z===void 0&&(z=new Bi,y[O]=z),z.getHandSpace()};function q(O){let z=E.indexOf(O.inputSource);if(z===-1)return;let rt=y[z];rt!==void 0&&(rt.update(O.inputSource,O.frame,c||a),rt.dispatchEvent({type:O.type,data:O.inputSource}))}function L(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",X);for(let O=0;O<y.length;O++){let z=E[O];z!==null&&(E[O]=null,y[O].disconnect(z))}M=null,D=null,v.reset(),t.setRenderTarget(d),g=null,h=null,f=null,s=null,_=null,_t.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){r=O,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){o=O,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(O){c=O},this.getBaseLayer=function(){return h!==null?h:g},this.getBinding=function(){return f},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(O){if(s=O,s!==null){if(d=t.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",L),s.addEventListener("inputsourceschange",X),p.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(P),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let z={antialias:s.renderState.layers===void 0?p.antialias:!0,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,e,z),s.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),_=new ln(g.framebufferWidth,g.framebufferHeight,{format:Xe,type:Sn,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let z=null,rt=null,gt=null;p.depth&&(gt=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,z=p.stencil?_i:qn,rt=p.stencil?Hn:vn);let ht={colorFormat:e.RGBA8,depthFormat:gt,scaleFactor:r};f=new XRWebGLBinding(s,e),h=f.createProjectionLayer(ht),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),_=new ln(h.textureWidth,h.textureHeight,{format:Xe,type:Sn,depthTexture:new Bs(h.textureWidth,h.textureHeight,rt,void 0,void 0,void 0,void 0,void 0,void 0,z),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0});let dt=t.properties.get(_);dt.__ignoreDepthValues=h.ignoreDepthValues}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),_t.setContext(s),_t.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function X(O){for(let z=0;z<O.removed.length;z++){let rt=O.removed[z],gt=E.indexOf(rt);gt>=0&&(E[gt]=null,y[gt].disconnect(rt))}for(let z=0;z<O.added.length;z++){let rt=O.added[z],gt=E.indexOf(rt);if(gt===-1){for(let dt=0;dt<y.length;dt++)if(dt>=E.length){E.push(rt),gt=dt;break}else if(E[dt]===null){E[dt]=rt,gt=dt;break}if(gt===-1)break}let ht=y[gt];ht&&ht.connect(rt)}}let C=new F,I=new F;function N(O,z,rt){C.setFromMatrixPosition(z.matrixWorld),I.setFromMatrixPosition(rt.matrixWorld);let gt=C.distanceTo(I),ht=z.projectionMatrix.elements,dt=rt.projectionMatrix.elements,Et=ht[14]/(ht[10]-1),At=ht[14]/(ht[10]+1),H=(ht[9]+1)/ht[5],ft=(ht[9]-1)/ht[5],j=(ht[8]-1)/ht[0],ot=(dt[8]+1)/dt[0],Z=Et*j,ut=Et*ot,xt=gt/(-j+ot),at=xt*-j;z.matrixWorld.decompose(O.position,O.quaternion,O.scale),O.translateX(at),O.translateZ(xt),O.matrixWorld.compose(O.position,O.quaternion,O.scale),O.matrixWorldInverse.copy(O.matrixWorld).invert();let bt=Et+xt,R=At+xt,A=Z-at,Q=ut+(gt-at),it=H*At/R*bt,lt=ft*At/R*bt;O.projectionMatrix.makePerspective(A,Q,it,lt,bt,R),O.projectionMatrixInverse.copy(O.projectionMatrix).invert()}function V(O,z){z===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(z.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(s===null)return;v.texture!==null&&(O.near=v.depthNear,O.far=v.depthFar),m.near=B.near=T.near=O.near,m.far=B.far=T.far=O.far,(M!==m.near||D!==m.far)&&(s.updateRenderState({depthNear:m.near,depthFar:m.far}),M=m.near,D=m.far,T.near=M,T.far=D,B.near=M,B.far=D,T.updateProjectionMatrix(),B.updateProjectionMatrix(),O.updateProjectionMatrix());let z=O.parent,rt=m.cameras;V(m,z);for(let gt=0;gt<rt.length;gt++)V(rt[gt],z);rt.length===2?N(m,T,B):m.projectionMatrix.copy(T.projectionMatrix),W(O,m,z)};function W(O,z,rt){rt===null?O.matrix.copy(z.matrixWorld):(O.matrix.copy(rt.matrixWorld),O.matrix.invert(),O.matrix.multiply(z.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(z.projectionMatrix),O.projectionMatrixInverse.copy(z.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=qr*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return m},this.getFoveation=function(){if(!(h===null&&g===null))return l},this.setFoveation=function(O){l=O,h!==null&&(h.fixedFoveation=O),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=O)},this.hasDepthSensing=function(){return v.texture!==null};let $=null;function st(O,z){if(u=z.getViewerPose(c||a),x=z,u!==null){let rt=u.views;g!==null&&(t.setRenderTargetFramebuffer(_,g.framebuffer),t.setRenderTarget(_));let gt=!1;rt.length!==m.cameras.length&&(m.cameras.length=0,gt=!0);for(let dt=0;dt<rt.length;dt++){let Et=rt[dt],At=null;if(g!==null)At=g.getViewport(Et);else{let ft=f.getViewSubImage(h,Et);At=ft.viewport,dt===0&&(t.setRenderTargetTextures(_,ft.colorTexture,h.ignoreDepthValues?void 0:ft.depthStencilTexture),t.setRenderTarget(_))}let H=k[dt];H===void 0&&(H=new be,H.layers.enable(dt),H.viewport=new Me,k[dt]=H),H.matrix.fromArray(Et.transform.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale),H.projectionMatrix.fromArray(Et.projectionMatrix),H.projectionMatrixInverse.copy(H.projectionMatrix).invert(),H.viewport.set(At.x,At.y,At.width,At.height),dt===0&&(m.matrix.copy(H.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale)),gt===!0&&m.cameras.push(H)}let ht=s.enabledFeatures;if(ht&&ht.includes("depth-sensing")){let dt=f.getDepthInformation(rt[0]);dt&&dt.isValid&&dt.texture&&v.init(t,dt,s.renderState)}}for(let rt=0;rt<y.length;rt++){let gt=E[rt],ht=y[rt];gt!==null&&ht!==void 0&&ht.update(gt,z,c||a)}v.render(t,m),$&&$(O,z),z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:z}),x=null}let _t=new Rl;_t.setAnimationLoop(st),this.setAnimationLoop=function(O){$=O},this.dispose=function(){}}},Bn=new un,Am=new oe;function Mm(i,t){function e(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function n(p,d){d.color.getRGB(p.fogColor.value,Cl(i)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function s(p,d,_,y,E){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(p,d):d.isMeshToonMaterial?(r(p,d),f(p,d)):d.isMeshPhongMaterial?(r(p,d),u(p,d)):d.isMeshStandardMaterial?(r(p,d),h(p,d),d.isMeshPhysicalMaterial&&g(p,d,E)):d.isMeshMatcapMaterial?(r(p,d),x(p,d)):d.isMeshDepthMaterial?r(p,d):d.isMeshDistanceMaterial?(r(p,d),v(p,d)):d.isMeshNormalMaterial?r(p,d):d.isLineBasicMaterial?(a(p,d),d.isLineDashedMaterial&&o(p,d)):d.isPointsMaterial?l(p,d,_,y):d.isSpriteMaterial?c(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,e(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,e(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===Le&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,e(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===Le&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,e(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,e(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);let _=t.get(d),y=_.envMap,E=_.envMapRotation;if(y&&(p.envMap.value=y,Bn.copy(E),Bn.x*=-1,Bn.y*=-1,Bn.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Bn.y*=-1,Bn.z*=-1),p.envMapRotation.value.setFromMatrix4(Am.makeRotationFromEuler(Bn)),p.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap){p.lightMap.value=d.lightMap;let P=i._useLegacyLights===!0?Math.PI:1;p.lightMapIntensity.value=d.lightMapIntensity*P,e(d.lightMap,p.lightMapTransform)}d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,p.aoMapTransform))}function a(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,e(d.map,p.mapTransform))}function o(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function l(p,d,_,y){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*_,p.scale.value=y*.5,d.map&&(p.map.value=d.map,e(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function c(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,e(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function u(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function f(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function h(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,p.roughnessMapTransform)),t.get(d).envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function g(p,d,_){p.ior.value=d.ior,d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Le&&p.clearcoatNormalScale.value.negate())),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,p.specularIntensityMapTransform))}function x(p,d){d.matcap&&(p.matcap.value=d.matcap)}function v(p,d){let _=t.get(d).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function _m(i,t,e,n){let s={},r={},a=[],o=e.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(_,y){let E=y.program;n.uniformBlockBinding(_,E)}function c(_,y){let E=s[_.id];E===void 0&&(x(_),E=u(_),s[_.id]=E,_.addEventListener("dispose",p));let P=y.program;n.updateUBOMapping(_,P);let S=t.render.frame;r[_.id]!==S&&(h(_),r[_.id]=S)}function u(_){let y=f();_.__bindingPointIndex=y;let E=i.createBuffer(),P=_.__size,S=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,P,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,E),E}function f(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(_){let y=s[_.id],E=_.uniforms,P=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let S=0,T=E.length;S<T;S++){let B=Array.isArray(E[S])?E[S]:[E[S]];for(let k=0,m=B.length;k<m;k++){let M=B[k];if(g(M,S,k,P)===!0){let D=M.__offset,q=Array.isArray(M.value)?M.value:[M.value],L=0;for(let X=0;X<q.length;X++){let C=q[X],I=v(C);typeof C=="number"||typeof C=="boolean"?(M.__data[0]=C,i.bufferSubData(i.UNIFORM_BUFFER,D+L,M.__data)):C.isMatrix3?(M.__data[0]=C.elements[0],M.__data[1]=C.elements[1],M.__data[2]=C.elements[2],M.__data[3]=0,M.__data[4]=C.elements[3],M.__data[5]=C.elements[4],M.__data[6]=C.elements[5],M.__data[7]=0,M.__data[8]=C.elements[6],M.__data[9]=C.elements[7],M.__data[10]=C.elements[8],M.__data[11]=0):(C.toArray(M.__data,L),L+=I.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,M.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function g(_,y,E,P){let S=_.value,T=y+"_"+E;if(P[T]===void 0)return typeof S=="number"||typeof S=="boolean"?P[T]=S:P[T]=S.clone(),!0;{let B=P[T];if(typeof S=="number"||typeof S=="boolean"){if(B!==S)return P[T]=S,!0}else if(B.equals(S)===!1)return B.copy(S),!0}return!1}function x(_){let y=_.uniforms,E=0,P=16;for(let T=0,B=y.length;T<B;T++){let k=Array.isArray(y[T])?y[T]:[y[T]];for(let m=0,M=k.length;m<M;m++){let D=k[m],q=Array.isArray(D.value)?D.value:[D.value];for(let L=0,X=q.length;L<X;L++){let C=q[L],I=v(C),N=E%P;N!==0&&P-N<I.boundary&&(E+=P-N),D.__data=new Float32Array(I.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=E,E+=I.storage}}}let S=E%P;return S>0&&(E+=P-S),_.__size=E,_.__cache={},this}function v(_){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function p(_){let y=_.target;y.removeEventListener("dispose",p);let E=a.indexOf(y.__bindingPointIndex);a.splice(E,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function d(){for(let _ in s)i.deleteBuffer(s[_]);a=[],s={},r={}}return{bind:l,update:c,dispose:d}}var ki=class{constructor(t={}){let{canvas:e=wu(),context:n=null,depth:s=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1}=t;this.isWebGLRenderer=!0;let h;n!==null?h=n.getContextAttributes().alpha:h=a;let g=new Uint32Array(4),x=new Int32Array(4),v=null,p=null,d=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ke,this._useLegacyLights=!1,this.toneMapping=_n,this.toneMappingExposure=1;let y=this,E=!1,P=0,S=0,T=null,B=-1,k=null,m=new Me,M=new Me,D=null,q=new Ft(0),L=0,X=e.width,C=e.height,I=1,N=null,V=null,W=new Me(0,0,X,C),$=new Me(0,0,X,C),st=!1,_t=new Us,O=!1,z=!1,rt=null,gt=new oe,ht=new Ot,dt=new F,Et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function At(){return T===null?I:1}let H=n;function ft(b,Y){for(let et=0;et<b.length;et++){let nt=b[et],K=e.getContext(nt,Y);if(K!==null)return K}return null}try{let b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${So}`),e.addEventListener("webglcontextlost",$t,!1),e.addEventListener("webglcontextrestored",w,!1),e.addEventListener("webglcontextcreationerror",G,!1),H===null){let Y=["webgl2","webgl","experimental-webgl"];if(y.isWebGL1Renderer===!0&&Y.shift(),H=ft(Y,b),H===null)throw ft(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&H instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),H.getShaderPrecisionFormat===void 0&&(H.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let j,ot,Z,ut,xt,at,bt,R,A,Q,it,lt,ct,Rt,St,pt,yt,Dt,mt,ee,Nt,Pt,wt,Tt;function kt(){j=new Fd(H),ot=new Ld(H,j,t),j.init(ot),Pt=new gm(H,j,ot),Z=new pm(H,j,ot),ut=new kd(H),xt=new nm,at=new mm(H,j,Z,xt,ot,Pt,ut),bt=new Vd(y),R=new Bd(y),A=new Yu(H,ot),wt=new Pd(H,j,A,ot),Q=new Od(H,A,ut,wt),it=new Wd(H,Q,A,ut),mt=new Gd(H,ot,at),pt=new Dd(xt),lt=new em(y,bt,R,j,ot,wt,pt),ct=new Mm(y,xt),Rt=new sm,St=new um(j,ot),Dt=new Rd(y,bt,R,Z,it,h,l),yt=new dm(y,it,ot),Tt=new _m(H,ut,ot,Z),ee=new Id(H,j,ut,ot),Nt=new zd(H,j,ut,ot),ut.programs=lt.programs,y.capabilities=ot,y.extensions=j,y.properties=xt,y.renderLists=Rt,y.shadowMap=yt,y.state=Z,y.info=ut}kt();let Vt=new oo(y,H);this.xr=Vt,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let b=j.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=j.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return I},this.setPixelRatio=function(b){b!==void 0&&(I=b,this.setSize(X,C,!1))},this.getSize=function(b){return b.set(X,C)},this.setSize=function(b,Y,et=!0){if(Vt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=b,C=Y,e.width=Math.floor(b*I),e.height=Math.floor(Y*I),et===!0&&(e.style.width=b+"px",e.style.height=Y+"px"),this.setViewport(0,0,b,Y)},this.getDrawingBufferSize=function(b){return b.set(X*I,C*I).floor()},this.setDrawingBufferSize=function(b,Y,et){X=b,C=Y,I=et,e.width=Math.floor(b*et),e.height=Math.floor(Y*et),this.setViewport(0,0,b,Y)},this.getCurrentViewport=function(b){return b.copy(m)},this.getViewport=function(b){return b.copy(W)},this.setViewport=function(b,Y,et,nt){b.isVector4?W.set(b.x,b.y,b.z,b.w):W.set(b,Y,et,nt),Z.viewport(m.copy(W).multiplyScalar(I).round())},this.getScissor=function(b){return b.copy($)},this.setScissor=function(b,Y,et,nt){b.isVector4?$.set(b.x,b.y,b.z,b.w):$.set(b,Y,et,nt),Z.scissor(M.copy($).multiplyScalar(I).round())},this.getScissorTest=function(){return st},this.setScissorTest=function(b){Z.setScissorTest(st=b)},this.setOpaqueSort=function(b){N=b},this.setTransparentSort=function(b){V=b},this.getClearColor=function(b){return b.copy(Dt.getClearColor())},this.setClearColor=function(){Dt.setClearColor.apply(Dt,arguments)},this.getClearAlpha=function(){return Dt.getClearAlpha()},this.setClearAlpha=function(){Dt.setClearAlpha.apply(Dt,arguments)},this.clear=function(b=!0,Y=!0,et=!0){let nt=0;if(b){let K=!1;if(T!==null){let Ct=T.texture.format;K=Ct===Sl||Ct===_l||Ct===Ml}if(K){let Ct=T.texture.type,It=Ct===Sn||Ct===vn||Ct===wo||Ct===Hn||Ct===vl||Ct===yl,Ut=Dt.getClearColor(),Bt=Dt.getClearAlpha(),Zt=Ut.r,zt=Ut.g,Gt=Ut.b;It?(g[0]=Zt,g[1]=zt,g[2]=Gt,g[3]=Bt,H.clearBufferuiv(H.COLOR,0,g)):(x[0]=Zt,x[1]=zt,x[2]=Gt,x[3]=Bt,H.clearBufferiv(H.COLOR,0,x))}else nt|=H.COLOR_BUFFER_BIT}Y&&(nt|=H.DEPTH_BUFFER_BIT),et&&(nt|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H.clear(nt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",$t,!1),e.removeEventListener("webglcontextrestored",w,!1),e.removeEventListener("webglcontextcreationerror",G,!1),Rt.dispose(),St.dispose(),xt.dispose(),bt.dispose(),R.dispose(),it.dispose(),wt.dispose(),Tt.dispose(),lt.dispose(),Vt.dispose(),Vt.removeEventListener("sessionstart",ne),Vt.removeEventListener("sessionend",Ht),rt&&(rt.dispose(),rt=null),Wt.stop()};function $t(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function w(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let b=ut.autoReset,Y=yt.enabled,et=yt.autoUpdate,nt=yt.needsUpdate,K=yt.type;kt(),ut.autoReset=b,yt.enabled=Y,yt.autoUpdate=et,yt.needsUpdate=nt,yt.type=K}function G(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function U(b){let Y=b.target;Y.removeEventListener("dispose",U),tt(Y)}function tt(b){J(b),xt.remove(b)}function J(b){let Y=xt.get(b).programs;Y!==void 0&&(Y.forEach(function(et){lt.releaseProgram(et)}),b.isShaderMaterial&&lt.releaseShaderCache(b))}this.renderBufferDirect=function(b,Y,et,nt,K,Ct){Y===null&&(Y=Et);let It=K.isMesh&&K.matrixWorld.determinant()<0,Ut=Wi(b,Y,et,nt,K);Z.setMaterial(nt,It);let Bt=et.index,Zt=1;if(nt.wireframe===!0){if(Bt=Q.getWireframeAttribute(et),Bt===void 0)return;Zt=2}let zt=et.drawRange,Gt=et.attributes.position,he=zt.start*Zt,Ue=(zt.start+zt.count)*Zt;Ct!==null&&(he=Math.max(he,Ct.start*Zt),Ue=Math.min(Ue,(Ct.start+Ct.count)*Zt)),Bt!==null?(he=Math.max(he,0),Ue=Math.min(Ue,Bt.count)):Gt!=null&&(he=Math.max(he,0),Ue=Math.min(Ue,Gt.count));let ge=Ue-he;if(ge<0||ge===1/0)return;wt.setup(K,nt,Ut,et,Bt);let $e,ce=ee;if(Bt!==null&&($e=A.get(Bt),ce=Nt,ce.setIndex($e)),K.isMesh)nt.wireframe===!0?(Z.setLineWidth(nt.wireframeLinewidth*At()),ce.setMode(H.LINES)):ce.setMode(H.TRIANGLES);else if(K.isLine){let Xt=nt.linewidth;Xt===void 0&&(Xt=1),Z.setLineWidth(Xt*At()),K.isLineSegments?ce.setMode(H.LINES):K.isLineLoop?ce.setMode(H.LINE_LOOP):ce.setMode(H.LINE_STRIP)}else K.isPoints?ce.setMode(H.POINTS):K.isSprite&&ce.setMode(H.TRIANGLES);if(K.isBatchedMesh)ce.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else if(K.isInstancedMesh)ce.renderInstances(he,ge,K.count);else if(et.isInstancedBufferGeometry){let Xt=et._maxInstanceCount!==void 0?et._maxInstanceCount:1/0,$s=Math.min(et.instanceCount,Xt);ce.renderInstances(he,ge,$s)}else ce.render(he,ge)};function vt(b,Y,et){b.transparent===!0&&b.side===Ae&&b.forceSinglePass===!1?(b.side=Le,b.needsUpdate=!0,Rn(b,Y,et),b.side=je,b.needsUpdate=!0,Rn(b,Y,et),b.side=Ae):Rn(b,Y,et)}this.compile=function(b,Y,et=null){et===null&&(et=b),p=St.get(et),p.init(),_.push(p),et.traverseVisible(function(K){K.isLight&&K.layers.test(Y.layers)&&(p.pushLight(K),K.castShadow&&p.pushShadow(K))}),b!==et&&b.traverseVisible(function(K){K.isLight&&K.layers.test(Y.layers)&&(p.pushLight(K),K.castShadow&&p.pushShadow(K))}),p.setupLights(y._useLegacyLights);let nt=new Set;return b.traverse(function(K){let Ct=K.material;if(Ct)if(Array.isArray(Ct))for(let It=0;It<Ct.length;It++){let Ut=Ct[It];vt(Ut,et,K),nt.add(Ut)}else vt(Ct,et,K),nt.add(Ct)}),_.pop(),p=null,nt},this.compileAsync=function(b,Y,et=null){let nt=this.compile(b,Y,et);return new Promise(K=>{function Ct(){if(nt.forEach(function(It){xt.get(It).currentProgram.isReady()&&nt.delete(It)}),nt.size===0){K(b);return}setTimeout(Ct,10)}j.get("KHR_parallel_shader_compile")!==null?Ct():setTimeout(Ct,10)})};let Lt=null;function jt(b){Lt&&Lt(b)}function ne(){Wt.stop()}function Ht(){Wt.start()}let Wt=new Rl;Wt.setAnimationLoop(jt),typeof self<"u"&&Wt.setContext(self),this.setAnimationLoop=function(b){Lt=b,Vt.setAnimationLoop(b),b===null?Wt.stop():Wt.start()},Vt.addEventListener("sessionstart",ne),Vt.addEventListener("sessionend",Ht),this.render=function(b,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),Vt.enabled===!0&&Vt.isPresenting===!0&&(Vt.cameraAutoUpdate===!0&&Vt.updateCamera(Y),Y=Vt.getCamera()),b.isScene===!0&&b.onBeforeRender(y,b,Y,T),p=St.get(b,_.length),p.init(),_.push(p),gt.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),_t.setFromProjectionMatrix(gt),z=this.localClippingEnabled,O=pt.init(this.clippingPlanes,z),v=Rt.get(b,d.length),v.init(),d.push(v),qt(b,Y,0,y.sortObjects),v.finish(),y.sortObjects===!0&&v.sort(N,V),this.info.render.frame++,O===!0&&pt.beginShadows();let et=p.state.shadowsArray;if(yt.render(et,b,Y),O===!0&&pt.endShadows(),this.info.autoReset===!0&&this.info.reset(),(Vt.enabled===!1||Vt.isPresenting===!1||Vt.hasDepthSensing()===!1)&&Dt.render(v,b),p.setupLights(y._useLegacyLights),Y.isArrayCamera){let nt=Y.cameras;for(let K=0,Ct=nt.length;K<Ct;K++){let It=nt[K];Yt(v,b,It,It.viewport)}}else Yt(v,b,Y);T!==null&&(at.updateMultisampleRenderTarget(T),at.updateRenderTargetMipmap(T)),b.isScene===!0&&b.onAfterRender(y,b,Y),wt.resetDefaultState(),B=-1,k=null,_.pop(),_.length>0?p=_[_.length-1]:p=null,d.pop(),d.length>0?v=d[d.length-1]:v=null};function qt(b,Y,et,nt){if(b.visible===!1)return;if(b.layers.test(Y.layers)){if(b.isGroup)et=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(Y);else if(b.isLight)p.pushLight(b),b.castShadow&&p.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||_t.intersectsSprite(b)){nt&&dt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(gt);let It=it.update(b),Ut=b.material;Ut.visible&&v.push(b,It,Ut,et,dt.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||_t.intersectsObject(b))){let It=it.update(b),Ut=b.material;if(nt&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),dt.copy(b.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),dt.copy(It.boundingSphere.center)),dt.applyMatrix4(b.matrixWorld).applyMatrix4(gt)),Array.isArray(Ut)){let Bt=It.groups;for(let Zt=0,zt=Bt.length;Zt<zt;Zt++){let Gt=Bt[Zt],he=Ut[Gt.materialIndex];he&&he.visible&&v.push(b,It,he,et,dt.z,Gt)}}else Ut.visible&&v.push(b,It,Ut,et,dt.z,null)}}let Ct=b.children;for(let It=0,Ut=Ct.length;It<Ut;It++)qt(Ct[It],Y,et,nt)}function Yt(b,Y,et,nt){let K=b.opaque,Ct=b.transmissive,It=b.transparent;p.setupLightsView(et),O===!0&&pt.setGlobalState(y.clippingPlanes,et),Ct.length>0&&fe(K,Ct,Y,et),nt&&Z.viewport(m.copy(nt)),K.length>0&&Ce(K,Y,et),Ct.length>0&&Ce(Ct,Y,et),It.length>0&&Ce(It,Y,et),Z.buffers.depth.setTest(!0),Z.buffers.depth.setMask(!0),Z.buffers.color.setMask(!0),Z.setPolygonOffset(!1)}function fe(b,Y,et,nt){if((et.isScene===!0?et.overrideMaterial:null)!==null)return;let Ct=ot.isWebGL2;rt===null&&(rt=new ln(1,1,{generateMipmaps:!0,type:j.has("EXT_color_buffer_half_float")?Fi:Sn,minFilter:kn,samples:Ct?4:0})),y.getDrawingBufferSize(ht),Ct?rt.setSize(ht.x,ht.y):rt.setSize(Gr(ht.x),Gr(ht.y));let It=y.getRenderTarget();y.setRenderTarget(rt),y.getClearColor(q),L=y.getClearAlpha(),L<1&&y.setClearColor(16777215,.5),y.clear();let Ut=y.toneMapping;y.toneMapping=_n,Ce(b,et,nt),at.updateMultisampleRenderTarget(rt),at.updateRenderTargetMipmap(rt);let Bt=!1;for(let Zt=0,zt=Y.length;Zt<zt;Zt++){let Gt=Y[Zt],he=Gt.object,Ue=Gt.geometry,ge=Gt.material,$e=Gt.group;if(ge.side===Ae&&he.layers.test(nt.layers)){let ce=ge.side;ge.side=Le,ge.needsUpdate=!0,hn(he,et,nt,Ue,ge,$e),ge.side=ce,ge.needsUpdate=!0,Bt=!0}}Bt===!0&&(at.updateMultisampleRenderTarget(rt),at.updateRenderTargetMipmap(rt)),y.setRenderTarget(It),y.setClearColor(q,L),y.toneMapping=Ut}function Ce(b,Y,et){let nt=Y.isScene===!0?Y.overrideMaterial:null;for(let K=0,Ct=b.length;K<Ct;K++){let It=b[K],Ut=It.object,Bt=It.geometry,Zt=nt===null?It.material:nt,zt=It.group;Ut.layers.test(et.layers)&&hn(Ut,Y,et,Bt,Zt,zt)}}function hn(b,Y,et,nt,K,Ct){b.onBeforeRender(y,Y,et,nt,K,Ct),b.modelViewMatrix.multiplyMatrices(et.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),K.onBeforeRender(y,Y,et,nt,b,Ct),K.transparent===!0&&K.side===Ae&&K.forceSinglePass===!1?(K.side=Le,K.needsUpdate=!0,y.renderBufferDirect(et,Y,nt,K,b,Ct),K.side=je,K.needsUpdate=!0,y.renderBufferDirect(et,Y,nt,K,b,Ct),K.side=Ae):y.renderBufferDirect(et,Y,nt,K,b,Ct),b.onAfterRender(y,Y,et,nt,K,Ct)}function Rn(b,Y,et){Y.isScene!==!0&&(Y=Et);let nt=xt.get(b),K=p.state.lights,Ct=p.state.shadowsArray,It=K.state.version,Ut=lt.getParameters(b,K.state,Ct,Y,et),Bt=lt.getProgramCacheKey(Ut),Zt=nt.programs;nt.environment=b.isMeshStandardMaterial?Y.environment:null,nt.fog=Y.fog,nt.envMap=(b.isMeshStandardMaterial?R:bt).get(b.envMap||nt.environment),nt.envMapRotation=nt.environment!==null&&b.envMap===null?Y.environmentRotation:b.envMapRotation,Zt===void 0&&(b.addEventListener("dispose",U),Zt=new Map,nt.programs=Zt);let zt=Zt.get(Bt);if(zt!==void 0){if(nt.currentProgram===zt&&nt.lightsStateVersion===It)return Ti(b,Ut),zt}else Ut.uniforms=lt.getUniforms(b),b.onBuild(et,Ut,y),b.onBeforeCompile(Ut,y),zt=lt.acquireProgram(Ut,Bt),Zt.set(Bt,zt),nt.uniforms=Ut.uniforms;let Gt=nt.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Gt.clippingPlanes=pt.uniform),Ti(b,Ut),nt.needsLights=Xi(b),nt.lightsStateVersion=It,nt.needsLights&&(Gt.ambientLightColor.value=K.state.ambient,Gt.lightProbe.value=K.state.probe,Gt.directionalLights.value=K.state.directional,Gt.directionalLightShadows.value=K.state.directionalShadow,Gt.spotLights.value=K.state.spot,Gt.spotLightShadows.value=K.state.spotShadow,Gt.rectAreaLights.value=K.state.rectArea,Gt.ltc_1.value=K.state.rectAreaLTC1,Gt.ltc_2.value=K.state.rectAreaLTC2,Gt.pointLights.value=K.state.point,Gt.pointLightShadows.value=K.state.pointShadow,Gt.hemisphereLights.value=K.state.hemi,Gt.directionalShadowMap.value=K.state.directionalShadowMap,Gt.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Gt.spotShadowMap.value=K.state.spotShadowMap,Gt.spotLightMatrix.value=K.state.spotLightMatrix,Gt.spotLightMap.value=K.state.spotLightMap,Gt.pointShadowMap.value=K.state.pointShadowMap,Gt.pointShadowMatrix.value=K.state.pointShadowMatrix),nt.currentProgram=zt,nt.uniformsList=null,zt}function bi(b){if(b.uniformsList===null){let Y=b.currentProgram.getUniforms();b.uniformsList=yi.seqWithValue(Y.seq,b.uniforms)}return b.uniformsList}function Ti(b,Y){let et=xt.get(b);et.outputColorSpace=Y.outputColorSpace,et.batching=Y.batching,et.instancing=Y.instancing,et.instancingColor=Y.instancingColor,et.instancingMorph=Y.instancingMorph,et.skinning=Y.skinning,et.morphTargets=Y.morphTargets,et.morphNormals=Y.morphNormals,et.morphColors=Y.morphColors,et.morphTargetsCount=Y.morphTargetsCount,et.numClippingPlanes=Y.numClippingPlanes,et.numIntersection=Y.numClipIntersection,et.vertexAlphas=Y.vertexAlphas,et.vertexTangents=Y.vertexTangents,et.toneMapping=Y.toneMapping}function Wi(b,Y,et,nt,K){Y.isScene!==!0&&(Y=Et),at.resetTextureUnits();let Ct=Y.fog,It=nt.isMeshStandardMaterial?Y.environment:null,Ut=T===null?y.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:Tn,Bt=(nt.isMeshStandardMaterial?R:bt).get(nt.envMap||It),Zt=nt.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,zt=!!et.attributes.tangent&&(!!nt.normalMap||nt.anisotropy>0),Gt=!!et.morphAttributes.position,he=!!et.morphAttributes.normal,Ue=!!et.morphAttributes.color,ge=_n;nt.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(ge=y.toneMapping);let $e=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,ce=$e!==void 0?$e.length:0,Xt=xt.get(nt),$s=p.state.lights;if(O===!0&&(z===!0||b!==k)){let Oe=b===k&&nt.id===B;pt.setState(nt,b,Oe)}let ae=!1;nt.version===Xt.__version?(Xt.needsLights&&Xt.lightsStateVersion!==$s.state.version||Xt.outputColorSpace!==Ut||K.isBatchedMesh&&Xt.batching===!1||!K.isBatchedMesh&&Xt.batching===!0||K.isInstancedMesh&&Xt.instancing===!1||!K.isInstancedMesh&&Xt.instancing===!0||K.isSkinnedMesh&&Xt.skinning===!1||!K.isSkinnedMesh&&Xt.skinning===!0||K.isInstancedMesh&&Xt.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Xt.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Xt.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Xt.instancingMorph===!1&&K.morphTexture!==null||Xt.envMap!==Bt||nt.fog===!0&&Xt.fog!==Ct||Xt.numClippingPlanes!==void 0&&(Xt.numClippingPlanes!==pt.numPlanes||Xt.numIntersection!==pt.numIntersection)||Xt.vertexAlphas!==Zt||Xt.vertexTangents!==zt||Xt.morphTargets!==Gt||Xt.morphNormals!==he||Xt.morphColors!==Ue||Xt.toneMapping!==ge||ot.isWebGL2===!0&&Xt.morphTargetsCount!==ce)&&(ae=!0):(ae=!0,Xt.__version=nt.version);let Pn=Xt.currentProgram;ae===!0&&(Pn=Rn(nt,Y,K));let No=!1,Ci=!1,tr=!1,_e=Pn.getUniforms(),In=Xt.uniforms;if(Z.useProgram(Pn.program)&&(No=!0,Ci=!0,tr=!0),nt.id!==B&&(B=nt.id,Ci=!0),No||k!==b){_e.setValue(H,"projectionMatrix",b.projectionMatrix),_e.setValue(H,"viewMatrix",b.matrixWorldInverse);let Oe=_e.map.cameraPosition;Oe!==void 0&&Oe.setValue(H,dt.setFromMatrixPosition(b.matrixWorld)),ot.logarithmicDepthBuffer&&_e.setValue(H,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(nt.isMeshPhongMaterial||nt.isMeshToonMaterial||nt.isMeshLambertMaterial||nt.isMeshBasicMaterial||nt.isMeshStandardMaterial||nt.isShaderMaterial)&&_e.setValue(H,"isOrthographic",b.isOrthographicCamera===!0),k!==b&&(k=b,Ci=!0,tr=!0)}if(K.isSkinnedMesh){_e.setOptional(H,K,"bindMatrix"),_e.setOptional(H,K,"bindMatrixInverse");let Oe=K.skeleton;Oe&&(ot.floatVertexTextures?(Oe.boneTexture===null&&Oe.computeBoneTexture(),_e.setValue(H,"boneTexture",Oe.boneTexture,at)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}K.isBatchedMesh&&(_e.setOptional(H,K,"batchingTexture"),_e.setValue(H,"batchingTexture",K._matricesTexture,at));let er=et.morphAttributes;if((er.position!==void 0||er.normal!==void 0||er.color!==void 0&&ot.isWebGL2===!0)&&mt.update(K,et,Pn),(Ci||Xt.receiveShadow!==K.receiveShadow)&&(Xt.receiveShadow=K.receiveShadow,_e.setValue(H,"receiveShadow",K.receiveShadow)),nt.isMeshGouraudMaterial&&nt.envMap!==null&&(In.envMap.value=Bt,In.flipEnvMap.value=Bt.isCubeTexture&&Bt.isRenderTargetTexture===!1?-1:1),Ci&&(_e.setValue(H,"toneMappingExposure",y.toneMappingExposure),Xt.needsLights&&Yi(In,tr),Ct&&nt.fog===!0&&ct.refreshFogUniforms(In,Ct),ct.refreshMaterialUniforms(In,nt,I,C,rt),yi.upload(H,bi(Xt),In,at)),nt.isShaderMaterial&&nt.uniformsNeedUpdate===!0&&(yi.upload(H,bi(Xt),In,at),nt.uniformsNeedUpdate=!1),nt.isSpriteMaterial&&_e.setValue(H,"center",K.center),_e.setValue(H,"modelViewMatrix",K.modelViewMatrix),_e.setValue(H,"normalMatrix",K.normalMatrix),_e.setValue(H,"modelMatrix",K.matrixWorld),nt.isShaderMaterial||nt.isRawShaderMaterial){let Oe=nt.uniformsGroups;for(let nr=0,Sc=Oe.length;nr<Sc;nr++)if(ot.isWebGL2){let Bo=Oe[nr];Tt.update(Bo,Pn),Tt.bind(Bo,Pn)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Pn}function Yi(b,Y){b.ambientLightColor.needsUpdate=Y,b.lightProbe.needsUpdate=Y,b.directionalLights.needsUpdate=Y,b.directionalLightShadows.needsUpdate=Y,b.pointLights.needsUpdate=Y,b.pointLightShadows.needsUpdate=Y,b.spotLights.needsUpdate=Y,b.spotLightShadows.needsUpdate=Y,b.rectAreaLights.needsUpdate=Y,b.hemisphereLights.needsUpdate=Y}function Xi(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(b,Y,et){xt.get(b.texture).__webglTexture=Y,xt.get(b.depthTexture).__webglTexture=et;let nt=xt.get(b);nt.__hasExternalTextures=!0,nt.__autoAllocateDepthBuffer=et===void 0,nt.__autoAllocateDepthBuffer||j.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),nt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,Y){let et=xt.get(b);et.__webglFramebuffer=Y,et.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(b,Y=0,et=0){T=b,P=Y,S=et;let nt=!0,K=null,Ct=!1,It=!1;if(b){let Bt=xt.get(b);Bt.__useDefaultFramebuffer!==void 0?(Z.bindFramebuffer(H.FRAMEBUFFER,null),nt=!1):Bt.__webglFramebuffer===void 0?at.setupRenderTarget(b):Bt.__hasExternalTextures&&at.rebindTextures(b,xt.get(b.texture).__webglTexture,xt.get(b.depthTexture).__webglTexture);let Zt=b.texture;(Zt.isData3DTexture||Zt.isDataArrayTexture||Zt.isCompressedArrayTexture)&&(It=!0);let zt=xt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(zt[Y])?K=zt[Y][et]:K=zt[Y],Ct=!0):ot.isWebGL2&&b.samples>0&&at.useMultisampledRTT(b)===!1?K=xt.get(b).__webglMultisampledFramebuffer:Array.isArray(zt)?K=zt[et]:K=zt,m.copy(b.viewport),M.copy(b.scissor),D=b.scissorTest}else m.copy(W).multiplyScalar(I).floor(),M.copy($).multiplyScalar(I).floor(),D=st;if(Z.bindFramebuffer(H.FRAMEBUFFER,K)&&ot.drawBuffers&&nt&&Z.drawBuffers(b,K),Z.viewport(m),Z.scissor(M),Z.setScissorTest(D),Ct){let Bt=xt.get(b.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Bt.__webglTexture,et)}else if(It){let Bt=xt.get(b.texture),Zt=Y||0;H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,Bt.__webglTexture,et||0,Zt)}B=-1},this.readRenderTargetPixels=function(b,Y,et,nt,K,Ct,It){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=xt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&It!==void 0&&(Ut=Ut[It]),Ut){Z.bindFramebuffer(H.FRAMEBUFFER,Ut);try{let Bt=b.texture,Zt=Bt.format,zt=Bt.type;if(Zt!==Xe&&Pt.convert(Zt)!==H.getParameter(H.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Gt=zt===Fi&&(j.has("EXT_color_buffer_half_float")||ot.isWebGL2&&j.has("EXT_color_buffer_float"));if(zt!==Sn&&Pt.convert(zt)!==H.getParameter(H.IMPLEMENTATION_COLOR_READ_TYPE)&&!(zt===Ze&&(ot.isWebGL2||j.has("OES_texture_float")||j.has("WEBGL_color_buffer_float")))&&!Gt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=b.width-nt&&et>=0&&et<=b.height-K&&H.readPixels(Y,et,nt,K,Pt.convert(Zt),Pt.convert(zt),Ct)}finally{let Bt=T!==null?xt.get(T).__webglFramebuffer:null;Z.bindFramebuffer(H.FRAMEBUFFER,Bt)}}},this.copyFramebufferToTexture=function(b,Y,et=0){let nt=Math.pow(2,-et),K=Math.floor(Y.image.width*nt),Ct=Math.floor(Y.image.height*nt);at.setTexture2D(Y,0),H.copyTexSubImage2D(H.TEXTURE_2D,et,0,0,b.x,b.y,K,Ct),Z.unbindTexture()},this.copyTextureToTexture=function(b,Y,et,nt=0){let K=Y.image.width,Ct=Y.image.height,It=Pt.convert(et.format),Ut=Pt.convert(et.type);at.setTexture2D(et,0),H.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,et.flipY),H.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,et.premultiplyAlpha),H.pixelStorei(H.UNPACK_ALIGNMENT,et.unpackAlignment),Y.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,nt,b.x,b.y,K,Ct,It,Ut,Y.image.data):Y.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,nt,b.x,b.y,Y.mipmaps[0].width,Y.mipmaps[0].height,It,Y.mipmaps[0].data):H.texSubImage2D(H.TEXTURE_2D,nt,b.x,b.y,It,Ut,Y.image),nt===0&&et.generateMipmaps&&H.generateMipmap(H.TEXTURE_2D),Z.unbindTexture()},this.copyTextureToTexture3D=function(b,Y,et,nt,K=0){if(y.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Ct=Math.round(b.max.x-b.min.x),It=Math.round(b.max.y-b.min.y),Ut=b.max.z-b.min.z+1,Bt=Pt.convert(nt.format),Zt=Pt.convert(nt.type),zt;if(nt.isData3DTexture)at.setTexture3D(nt,0),zt=H.TEXTURE_3D;else if(nt.isDataArrayTexture||nt.isCompressedArrayTexture)at.setTexture2DArray(nt,0),zt=H.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}H.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,nt.flipY),H.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,nt.premultiplyAlpha),H.pixelStorei(H.UNPACK_ALIGNMENT,nt.unpackAlignment);let Gt=H.getParameter(H.UNPACK_ROW_LENGTH),he=H.getParameter(H.UNPACK_IMAGE_HEIGHT),Ue=H.getParameter(H.UNPACK_SKIP_PIXELS),ge=H.getParameter(H.UNPACK_SKIP_ROWS),$e=H.getParameter(H.UNPACK_SKIP_IMAGES),ce=et.isCompressedTexture?et.mipmaps[K]:et.image;H.pixelStorei(H.UNPACK_ROW_LENGTH,ce.width),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,ce.height),H.pixelStorei(H.UNPACK_SKIP_PIXELS,b.min.x),H.pixelStorei(H.UNPACK_SKIP_ROWS,b.min.y),H.pixelStorei(H.UNPACK_SKIP_IMAGES,b.min.z),et.isDataTexture||et.isData3DTexture?H.texSubImage3D(zt,K,Y.x,Y.y,Y.z,Ct,It,Ut,Bt,Zt,ce.data):nt.isCompressedArrayTexture?H.compressedTexSubImage3D(zt,K,Y.x,Y.y,Y.z,Ct,It,Ut,Bt,ce.data):H.texSubImage3D(zt,K,Y.x,Y.y,Y.z,Ct,It,Ut,Bt,Zt,ce),H.pixelStorei(H.UNPACK_ROW_LENGTH,Gt),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,he),H.pixelStorei(H.UNPACK_SKIP_PIXELS,Ue),H.pixelStorei(H.UNPACK_SKIP_ROWS,ge),H.pixelStorei(H.UNPACK_SKIP_IMAGES,$e),K===0&&nt.generateMipmaps&&H.generateMipmap(zt),Z.unbindTexture()},this.initTexture=function(b){b.isCubeTexture?at.setTextureCube(b,0):b.isData3DTexture?at.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?at.setTexture2DArray(b,0):at.setTexture2D(b,0),Z.unbindTexture()},this.resetState=function(){P=0,S=0,T=null,Z.reset(),wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return an}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===Eo?"display-p3":"srgb",e.unpackColorSpace=te.workingColorSpace===Gs?"display-p3":"srgb"}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: three-lighting-guide"),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: three-lighting-guide"),this._useLegacyLights=t}},ao=class extends ki{};ao.prototype.isWebGL1Renderer=!0;var Fs=class extends De{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new un,this.environmentRotation=new un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var lo=class extends Te{constructor(t=null,e=1,n=1,s,r,a,o,l,c=ye,u=ye,f,h){super(null,a,o,l,c,u,s,r,f,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Os=class extends Kt{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},pi=new oe,ll=new oe,ms=[],cl=new cn,Sm=new oe,Ui=new ie,Ni=new bn,zs=class extends ie{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Os(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Sm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new cn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,pi),cl.copy(t.boundingBox).applyMatrix4(pi),this.boundingBox.union(cl)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new bn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,pi),Ni.copy(t.boundingSphere).applyMatrix4(pi),this.boundingSphere.union(Ni)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ui.geometry=this.geometry,Ui.material=this.material,Ui.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ni.copy(this.boundingSphere),Ni.applyMatrix4(n),t.ray.intersectsSphere(Ni)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,pi),ll.multiplyMatrices(n,pi),Ui.matrixWorld=ll,Ui.raycast(t,ms);for(let a=0,o=ms.length;a<o;a++){let l=ms[a];l.instanceId=r,l.object=this,e.push(l)}ms.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Os(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new lo(new Float32Array(s*this.count),s,this.count,Al,Ze));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var co=class extends Gn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ft(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ul=new oe,uo=new Oi,gs=new bn,xs=new F,ks=class extends De{constructor(t=new se,e=new co){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),gs.copy(n.boundingSphere),gs.applyMatrix4(s),gs.radius+=r,t.ray.intersectsSphere(gs)===!1)return;ul.copy(s).invert(),uo.copy(t.ray).applyMatrix4(ul);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let h=Math.max(0,a.start),g=Math.min(c.count,a.start+a.count);for(let x=h,v=g;x<v;x++){let p=c.getX(x);xs.fromBufferAttribute(f,p),hl(xs,p,l,s,t,e,this)}}else{let h=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let x=h,v=g;x<v;x++)xs.fromBufferAttribute(f,x),hl(xs,x,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function hl(i,t,e,n,s,r,a){let o=uo.distanceSqToPoint(i);if(o<e){let l=new F;uo.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,object:a})}}var Hi=class i extends se{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new F,u=new Ot;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,h=3;f<=e;f++,h+=3){let g=n+f/e*s;c.x=t*Math.cos(g),c.y=t*Math.sin(g),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[h]/t+1)/2,u.y=(a[h+1]/t+1)/2,l.push(u.x,u.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new He(a,3)),this.setAttribute("normal",new He(o,3)),this.setAttribute("uv",new He(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}};function vs(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function wm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var wi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ho=class extends wi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ga,endingEnd:ga}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case xa:r=t,o=2*e-n;break;case va:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case xa:a=t,l=2*n-e;break;case va:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,g=this._weightNext,x=(n-e)/(s-e),v=x*x,p=v*x,d=-h*p+2*h*v-h*x,_=(1+h)*p+(-1.5-2*h)*v+(-.5+h)*x+1,y=(-1-g)*p+(1.5+g)*v+.5*x,E=g*p-g*v;for(let P=0;P!==o;++P)r[P]=d*a[u+P]+_*a[c+P]+y*a[l+P]+E*a[f+P];return r}},fo=class extends wi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(n-e)/(s-e),f=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*f+a[l+h]*u;return r}},po=class extends wi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Qe=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=vs(e,this.TimeBufferType),this.values=vs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:vs(t.times,Array),values:vs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new po(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new fo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ho(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case As:e=this.InterpolantFactoryMethodDiscrete;break;case Ms:e=this.InterpolantFactoryMethodLinear;break;case cr:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return As;case this.InterpolantFactoryMethodLinear:return Ms;case this.InterpolantFactoryMethodSmooth:return cr}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&wm(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===cr,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*n,h=f-n,g=f+n;for(let x=0;x!==n;++x){let v=e[f+x];if(v!==e[h+x]||v!==e[g+x]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,h=a*n;for(let g=0;g!==n;++g)e[h+g]=e[f+g]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Qe.prototype.TimeBufferType=Float32Array;Qe.prototype.ValueBufferType=Float32Array;Qe.prototype.DefaultInterpolation=Ms;var Xn=class extends Qe{};Xn.prototype.ValueTypeName="bool";Xn.prototype.ValueBufferType=Array;Xn.prototype.DefaultInterpolation=As;Xn.prototype.InterpolantFactoryMethodLinear=void 0;Xn.prototype.InterpolantFactoryMethodSmooth=void 0;var mo=class extends Qe{};mo.prototype.ValueTypeName="color";var go=class extends Qe{};go.prototype.ValueTypeName="number";var xo=class extends wi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let u=c+o;c!==u;c+=4)En.slerpFlat(r,0,a,c-o,a,c,l);return r}},qi=class extends Qe{InterpolantFactoryMethodLinear(t){return new xo(this.times,this.values,this.getValueSize(),t)}};qi.prototype.ValueTypeName="quaternion";qi.prototype.DefaultInterpolation=Ms;qi.prototype.InterpolantFactoryMethodSmooth=void 0;var Qn=class extends Qe{};Qn.prototype.ValueTypeName="string";Qn.prototype.ValueBufferType=Array;Qn.prototype.DefaultInterpolation=As;Qn.prototype.InterpolantFactoryMethodLinear=void 0;Qn.prototype.InterpolantFactoryMethodSmooth=void 0;var vo=class extends Qe{};vo.prototype.ValueTypeName="vector";var yo=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=c.length;f<h;f+=2){let g=c[f],x=c[f+1];if(g.global&&(g.lastIndex=0),g.test(u))return x}return null}}},Em=new yo,Ao=class{constructor(t){this.manager=t!==void 0?t:Em,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Ao.DEFAULT_MATERIAL_NAME="__DEFAULT";var To="\\[\\]\\.:\\/",bm=new RegExp("["+To+"]","g"),Co="[^"+To+"]",Tm="[^"+To.replace("\\.","")+"]",Cm=/((?:WC+[\/:])*)/.source.replace("WC",Co),Rm=/(WCOD+)?/.source.replace("WCOD",Tm),Pm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Co),Im=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Co),Lm=new RegExp("^"+Cm+Rm+Pm+Im+"$"),Dm=["material","materials","bones","map"],Mo=class{constructor(t,e,n){let s=n||le.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},le=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(bm,"")}static parseTrackName(t){let e=Lm.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Dm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};le.Composite=Mo;le.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};le.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};le.prototype.GetterByBindingType=[le.prototype._getValue_direct,le.prototype._getValue_array,le.prototype._getValue_arrayElement,le.prototype._getValue_toArray];le.prototype.SetterByBindingTypeAndVersioning=[[le.prototype._setValue_direct,le.prototype._setValue_direct_setNeedsUpdate,le.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[le.prototype._setValue_array,le.prototype._setValue_array_setNeedsUpdate,le.prototype._setValue_array_setMatrixWorldNeedsUpdate],[le.prototype._setValue_arrayElement,le.prototype._setValue_arrayElement_setNeedsUpdate,le.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[le.prototype._setValue_fromArray,le.prototype._setValue_fromArray_setNeedsUpdate,le.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var jm=new Float32Array(1);var fl=new oe,Hs=class{constructor(t,e,n=0,s=1/0){this.ray=new Oi(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new zi,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return fl.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(fl),this}intersectObject(t,e=!0,n=[]){return _o(t,this,n,e),n.sort(dl),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)_o(t[s],this,n,e);return n.sort(dl),n}};function dl(i,t){return i.distance-t.distance}function _o(i,t,e,n){if(i.layers.test(t.layers)&&i.raycast(t,e),n===!0){let s=i.children;for(let r=0,a=s.length;r<a;r++)_o(s[r],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:So}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=So);function Ul(){let i=Object.create(null);return{on(t,e){return i[t]||(i[t]=[]),i[t].push(e),function(){let s=i[t];if(!s)return;let r=s.indexOf(e);r>=0&&s.splice(r,1)}},emit(t,e){let n=i[t];if(!(!n||!n.length))for(let s=0;s<n.length;s++)n[s](e)}}}var Xs="naiwa_gapao_v1",Qs=["meat","egg","curry","cucumber","rice"];function Nl(){let i=Date.now();return{v:4,bites:0,byFood:{rice:0,meat:0,egg:0,cucumber:0,curry:0},clears:0,bestCombo:0,naiwaCoins:0,totalSpent:0,billsPaid:0,sessions:1,firstTs:i,lastTs:i,muted:!1,quality:"auto",onboarded:!1}}function Vm(i){let t=Nl();if(!i||typeof i!="object")return t;if(typeof i.bites=="number"&&i.bites>=0&&(t.bites=Math.floor(i.bites)),i.byFood&&typeof i.byFood=="object")for(let e=0;e<Qs.length;e++){let n=Qs[e];typeof i.byFood[n]=="number"&&i.byFood[n]>=0&&(t.byFood[n]=Math.floor(i.byFood[n]))}return typeof i.clears=="number"&&i.clears>=0&&(t.clears=Math.floor(i.clears)),typeof i.bestCombo=="number"&&i.bestCombo>=0&&(t.bestCombo=Math.floor(i.bestCombo)),i.v>=4&&typeof i.naiwaCoins=="number"&&i.naiwaCoins>=0?t.naiwaCoins=Math.floor(i.naiwaCoins):t.naiwaCoins=0,typeof i.totalSpent=="number"&&i.totalSpent>=0&&(t.totalSpent=Math.floor(i.totalSpent)),typeof i.billsPaid=="number"&&i.billsPaid>=0&&(t.billsPaid=Math.floor(i.billsPaid)),typeof i.sessions=="number"&&i.sessions>=0&&(t.sessions=Math.floor(i.sessions)+1),typeof i.firstTs=="number"&&i.firstTs>0&&(t.firstTs=i.firstTs),t.lastTs=Date.now(),typeof i.muted=="boolean"&&(t.muted=i.muted),(i.quality==="auto"||i.quality==="mid"||i.quality==="low")&&(t.quality=i.quality),typeof i.onboarded=="boolean"&&(t.onboarded=i.onboarded),t}function Ys(i){if(!i)return null;if(typeof i=="string")try{return JSON.parse(i)}catch(t){return null}if(typeof i=="object"){if(typeof i.data=="string")try{return JSON.parse(i.data)}catch(t){return null}return i.data&&typeof i.data=="object"?i.data:i}return null}function Um(){try{if(typeof window<"u"&&window.localStorage){let i=window.localStorage.getItem(Xs);if(i)return Ys(i)}}catch(i){}return null}function Nm(i){try{typeof window<"u"&&window.localStorage&&window.localStorage.setItem(Xs,i)}catch(t){}}function Bl(){let i=Nl(),t=0;function e(){return new Promise(o=>{let l=!1,c=f=>{l||(l=!0,clearTimeout(u),i=Vm(f||Um()),o(i))},u=setTimeout(()=>c(null),800);try{let f=typeof window<"u"&&window.xhs&&window.xhs.miniTool;if(f&&typeof f.getStorage=="function"){let h=!1,g=f.getStorage({key:Xs,success:x=>{h=!0,c(Ys(x))},fail:()=>{h=!0,c(null)}});g&&typeof g.then=="function"?g.then(x=>c(Ys(x)),()=>c(null)):!h&&g!==void 0&&c(Ys(g));return}}catch(f){}c(null)})}function n(){t&&(clearTimeout(t),t=0),i.lastTs=Date.now();let o="";try{o=JSON.stringify(i)}catch(l){return}Nm(o);try{let l=typeof window<"u"&&window.xhs&&window.xhs.miniTool;if(l&&typeof l.setStorage=="function"){let c=l.setStorage({key:Xs,data:o,success:()=>{},fail:()=>{}});c&&typeof c.catch=="function"&&c.catch(()=>{})}}catch(l){}}function s(){t&&clearTimeout(t),t=setTimeout(n,1500)}function r(){let o="rice",l=-1;for(let c=0;c<Qs.length;c++){let u=Qs[c],f=i.byFood[u]||0;f>l&&(l=f,o=u)}return o}function a(){return i.bites<20?"\u8BD5\u5403\u5C0F\u5BA2":i.bites<80?"\u5E38\u5BA2":i.bites<200?"\u6863\u53E3\u719F\u9762\u5B54":"\u8001\u677F\u5A18\u7684\u4EB2\u621A"}return{load:e,flush:n,scheduleSave:s,get(){return i},getFavoriteFood:r,getTitle:a}}function Bm(i){let t=window.atob(i),e=t.length,n=new Uint8Array(e);for(let s=0;s<e;s++)n[s]=t.charCodeAt(s);return n}function Fm(i,t,e,n){let s=i/127,r=t/127,a=1-Math.abs(s)-Math.abs(r);if(a<0){let l=s,c=r;s=(1-Math.abs(c))*(l>=0?1:-1),r=(1-Math.abs(l))*(c>=0?1:-1)}let o=1/(Math.sqrt(s*s+r*r+a*a)||1);e[n]=s*o,e[n+1]=r*o,e[n+2]=a*o}function Om(i){let t=new se;if(!i||!i.b64)return t;let e=Bm(i.b64),n=new DataView(e.buffer,e.byteOffset,e.byteLength),s=i.vCount|0,r=i.iCount|0,a=i.min||[0,0,0],o=i.span||[1,1,1],l=0,c=new Float32Array(s*3),u=o[0]/65535,f=o[1]/65535,h=o[2]/65535;for(let p=0;p<s;p++){let d=n.getInt16(l,!0);l+=2;let _=n.getInt16(l,!0);l+=2;let y=n.getInt16(l,!0);l+=2;let E=p*3;c[E]=a[0]+(d+32768)*u,c[E+1]=a[1]+(_+32768)*f,c[E+2]=a[2]+(y+32768)*h}t.setAttribute("position",new Kt(c,3));let g=new Float32Array(s*3);for(let p=0;p<s;p++){let d=n.getInt8(l);l+=1;let _=n.getInt8(l);l+=1,Fm(d,_,g,p*3)}l&1&&(l+=1),t.setAttribute("normal",new Kt(g,3));let x=new Float32Array(s*2),v=1/65535;for(let p=0;p<s;p++){let d=n.getUint16(l,!0);l+=2;let _=n.getUint16(l,!0);l+=2;let y=p*2;x[y]=d*v,x[y+1]=_*v}if(t.setAttribute("uv",new Kt(x,2)),i.hasColor){let p=new Float32Array(s*4),d=1/255;for(let _=0;_<s*4;_++)p[_]=e[l++]*d;t.setAttribute("color",new Kt(p,4))}else if(i.hasAttr){let p=typeof i.hasAttr=="string"?i.hasAttr:i.attrName||"aAttr",d=new Float32Array(s);for(let _=0;_<s;_++)d[_]=e[l++];l&1&&(l+=1),t.setAttribute(p,new Kt(d,1))}if(r>0&&l+r*2<=e.byteLength){let p=new Uint16Array(r);for(let d=0;d<r;d++)p[d]=n.getUint16(l,!0),l+=2;t.setIndex(new Kt(p,1))}return t.computeBoundingBox(),t.computeBoundingSphere(),t}function Js(i,t){let e=new Te;e.minFilter=ve,e.magFilter=ve,e.wrapS=Ie,e.wrapT=Ie,e.generateMipmaps=!1,e.flipY=!0,e.colorSpace=Ke;let n=new Image;return n.onload=function(){e.image=n,e.needsUpdate=!0},n.src=i,e}function Fl(){let i=typeof window<"u"&&window.__NW_ASSETS?window.__NW_ASSETS:null,t=Object.create(null),e=i&&i.meta?i.meta:{};if(i&&i.meshes){let n=Object.keys(i.meshes);for(let s=0;s<n.length;s++){let r=n[s];t[r]=Om(i.meshes[r])}}return{meta:e,meshes:t,hasPack:!!(i&&i.meshes)}}function Ol(i,t){let e=new ki({canvas:i,antialias:!0,alpha:!1,powerPreference:"default",preserveDrawingBuffer:!1,stencil:!1});e.outputColorSpace=ke,e.setClearColor(2762274,1);let n=t&&t.fov?t.fov:32,s=new be(n,390/844,.05,12),r=34*Math.PI/180,a=new F(.012,.078,.075),o=new F(0,Math.sin(r),Math.cos(r)).normalize(),l=15*Math.PI/180,c=new F(.048,.19,-.16),u=new F(.02,Math.sin(l),Math.cos(l)).normalize(),f=a.clone(),h=o.clone(),g=a.clone(),x=a.clone(),v=2.4,p=0,d=0,_=0,y=0,E=Math.min(window.devicePixelRatio||1,1.5),P=window.innerWidth||390,S=window.innerHeight||844,T=0;function B(C){let I=Math.max(C,.34),N=Math.tan(n*.5*Math.PI/180),V=N*I,W=Math.max(0,Math.min(1,(.95-I)/.45)),st=(.345-W*.08)/V,_t=.355/N,O=Math.max(st,_t),rt=(.205-W*.04)/V,gt=.225/N,ht=Math.max(rt,gt);return{feedD:O,chatD:ht}}function k(){let C=P/Math.max(S,1),{feedD:I,chatD:N}=B(C),V=p,W=V*V*(3-2*V);f.copy(x).lerp(c,W),h.copy(o).lerp(u,W).normalize();let $=I*(1-y*(1-W));v=($+(N-$)*W)*(1-T*.015),s.aspect=C,s.position.copy(f).addScaledVector(h,v),s.lookAt(f),s.updateProjectionMatrix()}function m(){let C=window.visualViewport;P=Math.round(C&&C.width?C.width:window.innerWidth||390),S=Math.round(C&&C.height?C.height:window.innerHeight||844),document.documentElement.style.setProperty("--vh",S*.01+"px");let I=E;P*S*I*I>2e6&&(I=Math.sqrt(2e6/Math.max(P*S,1))),e.setPixelRatio(I),e.setSize(P,S,!1),k()}window.visualViewport&&window.visualViewport.addEventListener("resize",m);function M(C){E=Math.min(window.devicePixelRatio||1,C),m()}function D(C){T=C,k()}function q(C){d=C?1:0}function L(C,I){if(C&&I>0){let N=P/Math.max(S,1),V=Math.max(0,Math.min(1,(.95-N)/.45)),W=.35+V*.23,$=.14+V*.1,st=.26+V*.1,_t=.11+V*.05,O=Math.max(-$,Math.min($,(C.x-a.x)*W)),z=Math.max(-.03,Math.min(.08,(C.y-a.y)*.25)),rt=Math.max(-_t,Math.min(_t,(C.z-a.z)*st));g.set(a.x+O,a.y+z,a.z+rt),_=Math.max(0,Math.min(.26,I))}else g.copy(a),_=0}function X(C){let I=!1;if(Math.abs(p-d)>5e-4){let N=d<p?11.5:7.5,V=1-Math.exp(-C*N);p+=(d-p)*V,Math.abs(p-d)<=5e-4&&(p=d),I=!0}if(x.distanceToSquared(g)>2e-7){let N=1-Math.exp(-C*4.8);x.lerp(g,N),x.distanceToSquared(g)<=2e-7&&x.copy(g),I=!0}if(Math.abs(y-_)>3e-4){let N=_>y?5.2:3.6,V=1-Math.exp(-C*N);y+=(_-y)*V,Math.abs(y-_)<=3e-4&&(y=_),I=!0}I&&k()}return m(),{renderer:e,camera:s,baseTarget:a,basePos:s.position,resize:m,setDprCap:M,setZoomPulse:D,setChatMode:q,setSpoonFocus:L,update:X,getSize(){let C=Math.min(P,S),I=Math.max(.85,Math.min(1.45,C/390));return{width:P,height:S,scale:I,rawScale:P/390}},getDprCap(){return E},getChatBlend(){return p}}}var Cn=new F(.35,.85,.42).normalize(),Jn=new Ft(16774110),Zn=new Ft(13226714);function zl(i){let t=!!(i&&i.radial),e=i&&i.center?i.center:new F(0,0,0);return new ue({uniforms:{uLightDir:{value:Cn},uWarmTop:{value:Jn},uCoolSide:{value:Zn},uRadial:{value:t?1:0},uLowQuality:{value:i&&i.lowQuality?1:0},uCenter:{value:e.clone()},uOffset:{value:new F(0,0,0)},uBaseColor:{value:new Ft(t?11844029:10396842)}},vertexShader:`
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
    `})}function Kn(i){let t=i&&i.map?i.map:null,e=i&&i.color?new Ft(i.color):new Ft(15985368),n=i&&i.shininess?i.shininess:54,s=i&&typeof i.specStrength=="number"?i.specStrength:.24;return new ue({side:Ae,uniforms:{uMap:{value:t},uHasMap:{value:t?1:0},uColor:{value:e},uLightDir:{value:Cn},uWarmTop:{value:Jn},uCoolSide:{value:Zn},uShininess:{value:n},uSpecStrength:{value:s},uOffset:{value:new F(0,0,0)}},vertexShader:`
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
    `})}function kl(i){let t=i&&i.map?i.map:null;return new ue({side:Ae,uniforms:{uMap:{value:t},uHasMap:{value:t?1:0},uLightDir:{value:Cn},uWarmTop:{value:Jn},uCoolSide:{value:Zn},uPlateOffset0:{value:new F(0,0,0)},uPlateOffset1:{value:new F(0,0,0)},uFloorY:{value:new Ot(.03,.019)},uRiceFill:{value:new Ot(1,1)},uMeatFill:{value:new Ot(1,1)},uEggFill:{value:new Ot(1,1)},uCucMask0:{value:new F(1,1,1)},uCucMask1:{value:new F(1,1,1)},uYolkSpread:{value:new Ot(0,0)},uYolkCenter0:{value:new F(-.14,.025,.04)},uYolkCenter1:{value:new F(.15,.025,.06)}},vertexShader:`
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
    `})}function Hl(i){let t=i&&i.map?i.map:null;return new ue({side:Ae,uniforms:{uMap:{value:t},uHasMap:{value:t?1:0},uLightDir:{value:Cn},uWarmTop:{value:Jn},uCoolSide:{value:Zn},uPlateOffset0:{value:new F(0,0,0)},uPlateOffset1:{value:new F(0,0,0)},uBoxOffset:{value:new F(0,0,0)},uYolkCenter0:{value:new F(-.2,.06,.09)},uYolkCenter1:{value:new F(.11,.07,.14)},uYolkBurst:{value:new Ot(0,0)},uEggFill:{value:new Ot(1,1)},uCurryFill:{value:1}},vertexShader:`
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
    `})}function ql(i){let t=i&&i.map?i.map:null;return new ue({side:Ae,uniforms:{uMap:{value:t},uHasMap:{value:t?1:0},uLightDir:{value:Cn},uWarmTop:{value:Jn},uCoolSide:{value:Zn},uBoxOffset:{value:new F(0,0,0)},uBallVis:{value:[1,1,1,1,1,1]}},vertexShader:`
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
    `})}function Gl(i){let t=i&&i.map?i.map:null;return new ue({side:Ae,uniforms:{uMap:{value:t},uHasMap:{value:t?1:0},uLightDir:{value:Cn},uWarmTop:{value:Jn},uCoolSide:{value:Zn},uMouthOpen:{value:0},uCheekPuff:{value:0},uEyeScaleY:{value:1},uBlush:{value:0},uBreath:{value:0},uSquash:{value:0},uSway:{value:0},uHeadYaw:{value:0},uHeadPitch:{value:0},uImplode:{value:0},uBelly:{value:0}},vertexShader:`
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
      uniform float uImplode;
      uniform float uBelly;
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

        float faceM = max(color.r, max(color.g, color.b));
        pos = mix(pos, vec3(0.0, 0.262, 0.045), uImplode * 0.34 * faceM);
        float bw = smoothstep(0.02, 0.08, position.y) * (1.0 - smoothstep(0.13, 0.21, position.y));
        pos.xz = (pos.xz - vec2(0.0, 0.01)) * (1.0 + 0.62 * uBelly * bw) + vec2(0.0, 0.01);
        pos.z += uBelly * bw * 0.028;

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
    `})}function Wl(i){return new ue({side:Ae,uniforms:{uLightDir:{value:Cn},uMouthOpen:i.uMouthOpen,uEyeScaleY:i.uEyeScaleY,uBreath:i.uBreath,uSquash:i.uSquash,uSway:i.uSway,uHeadYaw:i.uHeadYaw,uHeadPitch:i.uHeadPitch},vertexShader:`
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
    `})}function Yl(i){let t=i&&i.map?i.map:null;return new ue({uniforms:{uMap:{value:t},uHasMap:{value:t?1:0},uLightDir:{value:Cn},uWarmTop:{value:Jn},uCoolSide:{value:Zn},uPropBounce:{value:[0,0,0,0,0]},uPourIdx:{value:-1},uPourPivot:{value:new F},uPourOffset:{value:new F},uPourDir:{value:new Ot(0,1)},uPourTilt:{value:0}},side:Ae,vertexShader:`
      precision mediump float;
      attribute float aPropId;
      uniform float uPropBounce[5];
      uniform float uPourIdx;
      uniform vec3 uPourPivot;
      uniform vec3 uPourOffset;
      uniform vec2 uPourDir;
      uniform float uPourTilt;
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
        vec3 nrm = normal;
        if (abs(float(pid) - uPourIdx) < 0.5) {
          vec3 ax = vec3(uPourDir.y, 0.0, -uPourDir.x);
          float c = cos(uPourTilt);
          float sn = sin(uPourTilt);
          vec3 q = pos - uPourPivot;
          q = q * c + cross(ax, q) * sn + ax * dot(ax, q) * (1.0 - c);
          pos = uPourPivot + q + uPourOffset;
          nrm = nrm * c + cross(ax, nrm) * sn + ax * dot(ax, nrm) * (1.0 - c);
        }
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
    `})}function Xl(i){let t=i&&i.map?i.map:null;return new ue({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,blending:Mn,uniforms:{uMap:{value:t},uHasMap:{value:t?1:0}},vertexShader:`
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
    `})}function Ql(i){let t=i&&i.map?i.map:null;return new ue({depthWrite:!1,side:je,uniforms:{uMap:{value:t},uHasMap:{value:t?1:0}},vertexShader:`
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
    `})}function Jl(){return new ue({transparent:!0,depthWrite:!1,uniforms:{uScale:{value:1}},vertexShader:`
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
    `})}function Zl(i,t,e){if(!i||!i.getAttribute("position"))return i||new se;let n=i.getAttribute("position"),s=i.getAttribute("normal"),r=i.getAttribute("uv"),a=i.getIndex(),o=-1,l=1e9;for(let S=0;S<n.count;S++)if(Math.abs(n.getY(S)-e)<.008){let T=Math.hypot(n.getX(S),n.getZ(S));T<l&&(l=T,o=S)}if(o<0)for(let S=0;S<n.count;S++){let T=Math.hypot(n.getX(S),n.getZ(S))+Math.abs(n.getY(S)-e)*4;T<l&&(l=T,o=S)}let c=r.getX(o),u=r.getY(o),f=t.getAttribute("position"),h=t.getAttribute("normal"),g=t.getIndex(),x=n.count,v=f.count,p=new Float32Array((x+v)*3),d=new Float32Array((x+v)*3),_=new Float32Array((x+v)*2);p.set(n.array.subarray(0,x*3),0),d.set(s.array.subarray(0,x*3),0),_.set(r.array.subarray(0,x*2),0);for(let S=0;S<v;S++)p[(x+S)*3]=f.getX(S),p[(x+S)*3+1]=f.getY(S),p[(x+S)*3+2]=f.getZ(S),d[(x+S)*3]=h.getX(S),d[(x+S)*3+1]=h.getY(S),d[(x+S)*3+2]=h.getZ(S),_[(x+S)*2]=c,_[(x+S)*2+1]=u;let y=a?a.count:x,E=new Uint16Array(y+g.count);for(let S=0;S<y;S++)E[S]=a?a.getX(S):S;for(let S=0;S<g.count;S++)E[y+S]=g.getX(S)+x;let P=new se;return P.setAttribute("position",new Kt(p,3)),P.setAttribute("normal",new Kt(d,3)),P.setAttribute("uv",new Kt(_,2)),P.setIndex(new Kt(E,1)),P}function Zs(i,t,e){if(i&&!i.getAttribute(t)){let n=i.getAttribute("position"),s=n?n.count:0,r=new Float32Array(s);r.fill(e||0),i.setAttribute(t,new Kt(r,1))}}function Kl(i){if(i&&!i.getAttribute("color")){let t=i.getAttribute("position"),e=t?t.count:0,n=new Float32Array(e*4);i.setAttribute("color",new Kt(n,4))}}function zm(i){if(!i)return i;let t=i.getIndex(),e=i.getAttribute("position"),n=i.getAttribute("normal"),s=i.getAttribute("uv"),r=i.getAttribute("aPortion");if(!t||!e||!n||!s||!r)return i;let a=t.array,o=e.array,l=n.array,c=s.array,u=r.array,f=new Map,h=[],g=[],x=[],v=[],p=[];function d(E,P){let S=E*512+P,T=f.get(S);if(T===void 0){T=v.length,f.set(S,T);let B=E*3,k=E*2;h.push(o[B],o[B+1],o[B+2]),g.push(l[B],l[B+1],l[B+2]),x.push(c[k],c[k+1]),v.push(P)}return T}for(let E=0;E<a.length;E+=3){let P=a[E],S=a[E+1],T=a[E+2],B=Math.round(u[P]),k=Math.round(u[S]),m=Math.round(u[T]),M=B;(B!==k||k!==m)&&(k===m?M=k:B===m||B===k?M=B:M=Math.min(B,k,m)),p.push(d(P,M),d(S,M),d(T,M))}let _=new se;_.setAttribute("position",new Kt(new Float32Array(h),3)),_.setAttribute("normal",new Kt(new Float32Array(g),3)),_.setAttribute("uv",new Kt(new Float32Array(x),2)),_.setAttribute("aPortion",new Kt(new Float32Array(v),1));let y=v.length>65535?Uint32Array:Uint16Array;return _.setIndex(new Kt(new y(p),1)),_.computeBoundingBox(),_.computeBoundingSphere(),_}function km(){let i=new Yn(.118,.055,8,2),t=i.getAttribute("position"),e=i.getAttribute("uv");for(let n=0;n<t.count;n++){let s=t.getX(n),r=t.getY(n),a=s/.059,o=Math.cos(a*1.45)*.0045-.0012*Math.sin(a*3);t.setZ(n,o+Math.abs(r)*.04);let l=.003+e.getX(n)*(.247-.003),c=.386+e.getY(n)*(.497-.386);e.setXY(n,l,c)}return i.rotateX(-Math.PI/2),i.computeVertexNormals(),i}function Ve(i,t){return i&&i.length>=3?new F(i[0],i[1],i[2]):new F(t[0],t[1],t[2])}function jl(i,t){let e=new Fs,n=i.meshes,s=i.meta&&i.meta.anchors?i.meta.anchors:{},r=Ve(s.frog&&s.frog.pos,[.0536,0,-.2024]),a=s.frog&&typeof s.frog.yaw=="number"?s.frog.yaw:-.4668,o=Ve(s.mouthWorld,[.0389,.252,-.159]),l=s.platePorcelain&&s.platePorcelain.radius||.13,c=s.plateSteel&&s.plateSteel.semiAxes||[.149,.113],u=s.curryBox&&s.curryBox.size||[.2,.055,.158],f=Ve(s.platePorcelain&&s.platePorcelain.pos,[-.1803,0,.0906]),h=s.platePorcelain&&s.platePorcelain.yaw||0,g=s.platePorcelain&&s.platePorcelain.floorY||.03,x=Ve(s.plateSteel&&s.plateSteel.pos,[.1603,0,.1431]),v=s.plateSteel&&s.plateSteel.yaw||0,p=s.plateSteel&&s.plateSteel.floorY||.019,d=Ve(s.curryBox&&s.curryBox.pos,[-.03,0,.4536]),_=s.curryBox&&typeof s.curryBox.yaw=="number"?s.curryBox.yaw:-.05,y=Ve(s.spoonRest&&s.spoonRest.pos,[.1716,0,.6284]),E=s.spoonRest&&typeof s.spoonRest.yaw=="number"?s.spoonRest.yaw:-.6435,P=Ve(s.spoonRest&&s.spoonRest.bowlLocal,[-.0606,.0197,.003]),S=Math.cos(E),T=Math.sin(E),B=new F(y.x+P.x*S+P.z*T,y.y+P.y+.004,y.z-P.x*T+P.z*S),k=Ve(s.yolkCenters&&s.yolkCenters[0],[-.1997,.0637,.0879]),m=Ve(s.yolkCenters&&s.yolkCenters[1],[.1079,.0737,.1359]),M=s.props||{},D=Ve(M[1]&&M[1].pivot,[.268,0,-.245]),q=Ve(M[2]&&M[2].pivot,[.226,0,-.06]),L=Ve(M[3]&&M[3].pivot,[-.279,0,-.144]),X=Ve(M[4]&&M[4].pivot,[-.209,0,-.204]),C=Ve(M[5]&&M[5].pivot,[-.14,0,-.273]),I=s.curryBalls&&s.curryBalls.length===6?s.curryBalls.map(J=>new F(J[0],J[1],J[2])):[new F(-.088,.032,.423),new F(-.032,.032,.418),new F(.026,.032,.429),new F(-.088,.032,.481),new F(-.029,.032,.484),new F(.024,.032,.49)],N={frogPos:r,frogYaw:a,mouth:o,platePorcelain:f,platePorcFloorY:g,plateSteel:x,plateSteelFloorY:p,curryBox:d,yolk0:k,yolk1:m,spoonRest:B,spoonRestYaw:E,curryBalls:I,dishZones:s.dishZones||null,plateRadius:l,steelAxes:c,boxSize:u,propPivots:[D,q,L,X,C],propStand:D,propBill:q},V=Js("./assets/atlas_food.webp",!0),W=Js("./assets/atlas_props.webp",!0),$=Js("./assets/bg.webp",!0),_t=zl({radial:!1,lowQuality:t==="low"}),O=new Wn(.96,.04,1.18,1,1,1);O.translate(0,-.02,.14);let z=new ie(O,_t);z.frustumCulled=!1,e.add(z);let rt=Kn({map:V,color:16777215,shininess:52,specStrength:.24}),gt=new Hi(l*.78,32);gt.rotateX(-Math.PI/2),gt.translate(0,g-.0025,0);let ht=new ie(Zl(n.plate_porcelain,gt,g),rt);ht.position.copy(f),ht.rotation.y=h,ht.frustumCulled=!1,e.add(ht);let dt=Kn({map:V,color:16777215,shininess:58,specStrength:.28});dt.uniforms.uLowQuality={value:0};let Et=new Hi(1,32);Et.rotateX(-Math.PI/2),Et.scale(c[0]*.84,1,c[1]*.84),Et.translate(0,p-.0025,0);let At=new ie(Zl(n.plate_steel,Et,p),dt);At.position.copy(x),At.rotation.y=v,At.frustumCulled=!1,e.add(At);let H=Kn({map:V,color:16777215,shininess:18,specStrength:.14}),ft=new ie(n.curry_box||new se,H);ft.position.copy(d),ft.rotation.y=_,ft.frustumCulled=!1,e.add(ft);let j=n.food_batch||new se;n.food_batch&&(Zs(j,"aPortion",10),j=zm(j));let ot=kl({map:V});ot.uniforms.uYolkCenter0.value.copy(k),ot.uniforms.uYolkCenter1.value.copy(m),ot.uniforms.uFloorY.value.set(g,p);let Z=new ie(j,ot);Z.frustumCulled=!1,e.add(Z),n.yolk_curry_gloss&&Zs(n.yolk_curry_gloss,"aPortion",60);let ut=Hl({map:V});ut.uniforms.uYolkCenter0.value.copy(k),ut.uniforms.uYolkCenter1.value.copy(m);let xt=new ie(n.yolk_curry_gloss||new se,ut);if(xt.frustumCulled=!1,e.add(xt),n.curry_balls){Zs(n.curry_balls,"aBallId",0);let J=n.curry_balls.getAttribute("position"),vt=n.curry_balls.getAttribute("aBallId");if(J&&vt){let Lt=[[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0]];for(let Yt=0;Yt<J.count;Yt++){let fe=Math.max(0,Math.min(5,Math.round(vt.getX(Yt))));Lt[fe][0]+=J.getX(Yt),Lt[fe][1]+=J.getY(Yt),Lt[fe][2]+=J.getZ(Yt),Lt[fe][3]+=1}let jt=[],ne=[],Ht=Math.cos(_),Wt=Math.sin(_);for(let Yt=0;Yt<6;Yt++){let fe=Math.max(1,Lt[Yt][3]),Ce=Lt[Yt][0]/fe,hn=Lt[Yt][1]/fe,Rn=Lt[Yt][2]/fe;jt.push([Ce,hn,Rn]);let bi=Ce-d.x,Ti=Rn-d.z,Wi=(bi*Ht-Ti*Wt)*.84,Yi=(bi*Wt+Ti*Ht)*.88,Xi=d.x+Wi*Ht+Yi*Wt,b=.041,Y=d.z-Wi*Wt+Yi*Ht;ne.push([Xi,b,Y]),I[Yt]&&I[Yt].set(Xi,b,Y)}let qt=2;for(let Yt=0;Yt<J.count;Yt++){let fe=Math.max(0,Math.min(5,Math.round(vt.getX(Yt)))),Ce=jt[fe],hn=ne[fe];J.setXYZ(Yt,hn[0]+(J.getX(Yt)-Ce[0])*qt,hn[1]+(J.getY(Yt)-Ce[1])*qt,hn[2]+(J.getZ(Yt)-Ce[2])*qt)}J.needsUpdate=!0,n.curry_balls.computeBoundingBox(),n.curry_balls.computeBoundingSphere()}}let at=ql({map:V}),bt=new ie(n.curry_balls||new se,at);bt.frustumCulled=!1,e.add(bt),n.frog_body&&Kl(n.frog_body);let R=Gl({map:V}),A=new ie(n.frog_body||new se,R);A.position.copy(r),A.rotation.y=a,A.frustumCulled=!1,e.add(A),n.frog_eyes_mouth&&Kl(n.frog_eyes_mouth);let Q=Wl(R.uniforms),it=new ie(n.frog_eyes_mouth||new se,Q);it.position.copy(r),it.rotation.y=a,it.frustumCulled=!1,e.add(it);let lt=new yn;lt.position.copy(B),lt.rotation.y=E;let ct=Kn({map:W,color:16777215,shininess:48,specStrength:.22}),Rt=new ie(n.spoon||new se,ct);Rt.position.set(-P.x,-P.y,-P.z),Rt.frustumCulled=!1,lt.add(Rt);let St=Kn({color:16777215,shininess:22,specStrength:.16}),pt=new ie(n.spoon_food||new se,St);pt.visible=!1,pt.frustumCulled=!1,Rt.add(pt),e.add(lt),n.table_props&&Zs(n.table_props,"aPropId",1);let yt=Yl({map:W}),Dt=new ie(n.table_props||new se,yt);Dt.frustumCulled=!1,e.add(Dt);let mt=km(),ee=Kn({map:W,color:16777215,shininess:14,specStrength:.12}),Nt=[];ee.vertexShader=ee.vertexShader.replace("vec4 wp = modelMatrix * vec4(position + uOffset, 1.0);","vec4 wp = modelMatrix * instanceMatrix * vec4(position + uOffset, 1.0);").replace("normalize(mat3(modelMatrix) * normal)","normalize(mat3(modelMatrix) * mat3(instanceMatrix) * normal)");let Pt=16,wt=new zs(mt,ee,Pt);wt.frustumCulled=!1,wt.visible=!1,e.add(wt);let Tt=new oe().makeScale(0,0,0);for(let J=0;J<Pt;J++){let vt=new De;vt.visible=!1,Nt.push(vt),wt.setMatrixAt(J,Tt)}function kt(){let J=!1;for(let vt=0;vt<Pt;vt++){let Lt=Nt[vt];Lt.visible?(J=!0,Lt.updateMatrix(),wt.setMatrixAt(vt,Lt.matrix)):wt.setMatrixAt(vt,Tt)}wt.visible=J,J&&(wt.instanceMatrix.needsUpdate=!0)}let Vt=Xl({map:W}),$t=new ie(n.contact_shadows||new se,Vt);$t.position.y=.0015,$t.frustumCulled=!1,e.add($t);let w=Ql({map:$}),G=new ie(new Yn(3.6,1.35,1,1),w);G.position.set(0,.42,-.78),G.frustumCulled=!1,e.add(G);function U(J){let vt=J?1:0;_t.uniforms.uLowQuality.value=vt,dt.uniforms.uLowQuality.value=vt}function tt(J,vt){J==="porcelain"?(rt.uniforms.uOffset.value.copy(vt),ot.uniforms.uPlateOffset0.value.copy(vt),ut.uniforms.uPlateOffset0.value.copy(vt)):J==="steel"?(dt.uniforms.uOffset.value.copy(vt),ot.uniforms.uPlateOffset1.value.copy(vt),ut.uniforms.uPlateOffset1.value.copy(vt)):J==="curry"&&(H.uniforms.uOffset.value.copy(vt),ut.uniforms.uBoxOffset.value.copy(vt),at.uniforms.uBoxOffset.value.copy(vt))}return{scene:e,anchors:N,billPool:Nt,syncBills:kt,meshes:{table:z,platePorcelain:ht,plateSteel:At,curryBox:ft,foodBatch:Z,yolkGloss:xt,curryBalls:bt,frogBody:A,frogEyes:it,spoon:lt,spoonFood:pt,tableProps:Dt,shadows:$t,bg:G},materials:{table:_t,porcelain:rt,steelPlate:dt,box:H,food:ot,yolk:ut,balls:at,frogBody:R,frogEyes:Q,spoon:ct,spoonFood:St,props:yt},setLowQuality:U,setPlateOffset:tt}}var $l={rice:new Ft(16183779),meat:new Ft(7025950),egg:new Ft(16095256),cucumber:new Ft(7779666),curry:new Ft(14719522)},tc={2:.1,3:.2,4:.245},Hm={2:[.98,.96,.9],3:[.82,.08,.06],4:[.55,.85,.22]},qm=1.75;function Ro(i,t,e){let n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)}var ec=5e4,Gm={porcelain:{name:"\u74F7\u76D8\u560E\u629B\u996D",price:1e5},steel:{name:"\u94C1\u76D8\u560E\u629B\u996D",price:1e5},curry:{name:"\u5496\u55B1\u9C7C\u86CB\u4E38",price:1e5}};function nc(i,t){let{anchors:e,materials:n,meshes:s}=i;function r(){return{rice:8,meat:8,cucumber:[1,1,1],egg:3,yolkPoked:!1,yolkSpread:0,yolkBurst:0}}let a=[r(),r()],o=[1,1,1,1,1,1],l={porcelain:!1,steel:!1,curry:!1},c=[0,0,0,0,0],u=[0,0,0,0,0];function f(C){let I=a[C],N=I.cucumber[0]+I.cucumber[1]+I.cucumber[2];return(I.rice+I.meat+N+I.egg)/22}function h(){let C=0;for(let I=0;I<6;I++)C+=o[I];return C/6}function g(){return f(0)<=.001&&f(1)<=.001&&h()<=.001}function x(){return f(0)<.999||f(1)<.999||h()<.999}function v(){let C=f(0),I=f(1),N=h(),V=[],W=[{key:"porcelain",ratio:C},{key:"steel",ratio:I},{key:"curry",ratio:N}],$=x();for(let O=0;O<W.length;O++){let z=W[O],rt=Gm[z.key],gt=Math.round((1-z.ratio)*100),ht=z.ratio<=.001,dt=gt>0;V.push({key:z.key,name:rt.name,price:rt.price,eatenPct:gt,cleared:ht,touched:dt})}let st=$?ec*6:0;return{items:V,total:st,billUnit:ec,billCount:$?6:0,allCleared:g(),hasAnyEaten:$}}function p(){let C=n.food.uniforms,I=n.yolk.uniforms,N=n.balls.uniforms;C.uRiceFill.value.set(a[0].rice/8,a[1].rice/8),C.uMeatFill.value.set(a[0].meat/8,a[1].meat/8),C.uEggFill.value.set(a[0].egg/3,a[1].egg/3),C.uCucMask0.value.set(a[0].cucumber[0],a[0].cucumber[1],a[0].cucumber[2]),C.uCucMask1.value.set(a[1].cucumber[0],a[1].cucumber[1],a[1].cucumber[2]),C.uYolkSpread.value.set(a[0].yolkSpread,a[1].yolkSpread),I.uYolkBurst.value.set(a[0].yolkBurst,a[1].yolkBurst),I.uEggFill.value.set(a[0].egg/3,a[1].egg/3),I.uCurryFill.value=h();for(let V=0;V<6;V++)N.uBallVis.value[V]=o[V];t.emit("food:ratios",{porcelain:f(0),steel:f(1),curry:h(),allCleared:g()})}function d(C){let I=(e.boxSize&&e.boxSize[0]||.2)*.5+.03,N=(e.boxSize&&e.boxSize[2]||.158)*.5+.03;if(Math.abs(C.x-e.curryBox.x)<=I&&Math.abs(C.z-e.curryBox.z)<=N){let dt=y(C);return dt>=0?{zone:"curry",plateKey:"curry",foodType:"curry",ballIdx:dt,height:.044}:null}let V=e.plateRadius||.13,W=C.x-e.platePorcelain.x,$=C.z-e.platePorcelain.z,st=V*($>.03?.97:1.06);if(W*W+$*$<=st*st)return _(0,W,$,C);let _t=e.steelAxes&&e.steelAxes[0]||.149,O=e.steelAxes&&e.steelAxes[1]||.113,z=C.z-e.plateSteel.z,rt=z>.03?.97:1.06,gt=(C.x-e.plateSteel.x)/(_t*rt),ht=z/(O*rt);return gt*gt+ht*ht<=1?_(1,C.x-e.plateSteel.x,z,C):null}function _(C,I,N,V){let W=a[C],$=C===0?"porcelain":"steel",st=e.dishZones&&e.dishZones[C],_t=C===0?e.yolk0:e.yolk1,O=st?st.floorY:.025,z=(ht,dt)=>{let Et={zone:$,plateKey:$,plateIdx:C,foodType:ht,height:O+.024};if(dt)for(let At in dt)Et[At]=dt[At];return Et},rt=V.x-_t.x,gt=V.z-_t.z;if(W.egg>0&&rt*rt+gt*gt<=.038*.038)return z("egg",{yolkPoked:W.yolkPoked,height:O+.038});if(st){for(let Et=0;Et<3;Et++)if(W.cucumber[Et]>.5){let At=st.cucumbers[Et];if(Math.hypot(I-At[0],N-At[1])<.036)return z("cucumber",{cucIdx:Et})}if(W.egg>0&&Math.hypot(I-st.egg.c[0],N-st.egg.c[1])<st.egg.r)return z("egg",{yolkPoked:W.yolkPoked,height:O+.034});let ht=W.rice>0?1-Math.hypot(I-st.rice.c[0],N-st.rice.c[1])/st.rice.r:-1,dt=W.meat>0?1-Math.hypot(I-st.meat.c[0],N-st.meat.c[1])/st.meat.r:-1;if(ht>0||dt>0)return z(ht>=dt?"rice":"meat")}if(W.rice>0)return z("rice");if(W.meat>0)return z("meat");if(W.egg>0)return z("egg",{yolkPoked:W.yolkPoked});for(let ht=0;ht<3;ht++)if(W.cucumber[ht]>.5)return z("cucumber",{cucIdx:ht});return null}function y(C){let I=-1,N=.068,V=e.curryBalls;for(let W=0;W<6;W++){if(o[W]<.5)continue;let $=V[W],st=Math.hypot(C.x-$.x,C.z-$.z);st<N&&(N=st,I=W)}return I}function E(C){let I=a[C];return!I||I.egg<=0||I.yolkPoked?!1:(I.yolkPoked=!0,t.emit("yolk:poke",{plateIdx:C,pos:C===0?e.yolk0:e.yolk1}),!0)}function P(C){if(!C)return!1;if(C.plateKey==="curry"){let I=C.ballIdx>=0?C.ballIdx:o.indexOf(1);if(I<0)return!1;o[I]=0}else{let I=a[C.plateIdx];if(C.foodType==="rice"&&I.rice>0)I.rice--;else if(C.foodType==="meat"&&I.meat>0)I.meat--;else if(C.foodType==="egg"&&I.egg>0)I.yolkPoked||E(C.plateIdx),I.egg--;else if(C.foodType==="cucumber"){let N=C.cucIdx!==void 0?C.cucIdx:I.cucumber.indexOf(1);N>=0&&(I.cucumber[N]=0)}else return!1}return S(C.foodType),p(),!0}function S(C){if(!C){s.spoonFood.visible=!1,s.spoonFood.scale.set(1,1,1);return}s.spoonFood.visible=!0,C==="curry"?s.spoonFood.scale.set(1.5,1.75,1.5):s.spoonFood.scale.set(1,1,1);let I=$l[C]||$l.rice;n.spoonFood.uniforms.uColor.value.copy(I)}function T(){return!l.porcelain&&f(0)<=.001?(l.porcelain=!0,"porcelain"):!l.steel&&f(1)<=.001?(l.steel=!0,"steel"):!l.curry&&h()<=.001?(l.curry=!0,"curry"):null}function B(C){if(C==="porcelain")a[0]=r(),l.porcelain=!1;else if(C==="steel")a[1]=r(),l.steel=!1;else if(C==="curry"){for(let I=0;I<6;I++)o[I]=1;l.curry=!1}p()}function k(){a[0]=r(),a[1]=r();for(let C=0;C<6;C++)o[C]=1;l.porcelain=!1,l.steel=!1,l.curry=!1,p()}function m(C){let I=e.propPivots||[e.propStand];for(let N=0;N<I.length;N++){if(N===1)continue;let V=I[N],W=N===0?.095:.068;if(Math.hypot(C.x-V.x,C.z-V.z)<W)return N}return-1}function M(C){C<0||C>=5||(u[C]=7.2,t.emit("prop:tap",{propIdx:C}))}let D=null;function q(C,I){if(D||!tc[C])return!1;let N=e.propPivots&&e.propPivots[C];if(!N)return!1;let V=I.x-N.x,W=I.z-N.z,$=Math.hypot(V,W)||1;return D={idx:C,t:0,pivot:N,tx:V,tz:W,dx:V/$,dz:W/$,emit:0,H:tc[C]},!0}function L(C){let I=n.props.uniforms;if(!D){I.uPourIdx.value!==-1&&(I.uPourIdx.value=-1);return}D.t+=C;let N=D.t/qm;if(N>=1){D=null,I.uPourIdx.value=-1;return}let V=Ro(0,.28,N),W=Ro(.22,.5,N),$=1-Ro(.8,1,N),st=V*$,_t=W*$*.96;N>.5&&N<.8&&(_t+=Math.sin(D.t*42)*.035);let O=Math.sin(_t),z=Math.cos(_t),rt=(D.tx-D.dx*D.H*O)*st,gt=(D.tz-D.dz*D.H*O)*st,ht=Math.max(0,.17-D.H*z)*st;if(I.uPourIdx.value=D.idx,I.uPourPivot.value.copy(D.pivot),I.uPourOffset.value.set(rt,ht,gt),I.uPourDir.value.set(D.dx,D.dz),I.uPourTilt.value=_t,N>.5&&N<.8){D.emit+=C*46;let dt=Math.floor(D.emit);dt>0&&(D.emit-=dt,t.emit("pour:drip",{color:Hm[D.idx],n:dt,pos:{x:D.pivot.x+rt+D.dx*D.H*O*.97,y:D.pivot.y+ht+D.H*z*.97,z:D.pivot.z+gt+D.dz*D.H*O*.97}}))}}function X(C){L(C);let I=!1;for(let V=0;V<2;V++){let W=a[V];W.yolkPoked&&W.yolkSpread<1&&(W.yolkSpread=Math.min(1,W.yolkSpread+C/1.2),W.yolkBurst=Math.min(1,W.yolkBurst+C/.32),I=!0)}I&&(n.food.uniforms.uYolkSpread.value.set(a[0].yolkSpread,a[1].yolkSpread),n.yolk.uniforms.uYolkBurst.value.set(a[0].yolkBurst,a[1].yolkBurst));let N=n.props.uniforms.uPropBounce.value;for(let V=0;V<5;V++)if(Math.abs(c[V])>5e-4||Math.abs(u[V])>5e-4){let W=-65*c[V]-7.5*u[V];u[V]+=W*C,c[V]+=u[V]*C,N[V]=c[V]}else N[V]=0}return p(),{hitTestZone:d,hitTestProp:m,pokeYolk:E,consumeScoop:P,setSpoonFoodVisual:S,checkNewlyCleared:T,areAllCleared:g,hasAnyEaten:x,getMealSummary:v,refillPlate:B,refillAll:k,triggerPropBounce:M,startPour:q,isPouring(){return!!D},getPlateRatio:f,getCurryRatio:h,update:X,forceEmpty(C){if(C==="porcelain")a[0].rice=0,a[0].meat=0,a[0].egg=0,a[0].cucumber=[0,0,0];else if(C==="steel")a[1].rice=0,a[1].meat=0,a[1].egg=0,a[1].cucumber=[0,0,0];else for(let I=0;I<6;I++)o[I]=0;p()}}}var ic={rice:["\u597D\u9999","\u70ED\u4E4E\u7684\u771F\u8212\u670D","\u771F\u4E0B\u996D","\u518D\u6765\u4E00\u53E3"],meat:["\u6709\u70B9\u8FA3\u4F46\u5F88\u9999","\u591F\u5165\u5473","\u5636\u54C8\u597D\u8FA3","\u8D8A\u5403\u8D8A\u9999"],egg:["\u86CB\u9EC4\u6D41\u51FA\u6765\u4E86","\u6D41\u5FC3\u592A\u7EDD\u4E86","\u62CC\u996D\u6B63\u597D"],curry:["Q\u5F39","\u597D\u5F39\u7259","\u4E00\u53E3\u4E00\u9897"],cucumber:["\u560E\u5431\u8106","\u5F88\u6E05\u723D","\u89E3\u8FA3\u6B63\u597D"]};function Wm(i){let t=ic[i]||ic.rice;return t[Math.floor(Math.random()*t.length)]}function sc(i,t){let e=i.materials.frogBody.uniforms,n=0,s=0,r=0,a=0,o=0,l=0,c=0,u=0,f=.9,h="rice",g=-1,x=0,v=0,p=0,d="happy",_=!1,y=0,E=0,P=0,S=0,T=1,B=0,k=0,m=0,M=0,D=0,q=0,L=0,X=0,C=0,I=0,N=0,V=0,W="",$=!1;function st(ut,xt){if(_){s=.36,r=-.04;return}let at=i.anchors.frogPos,bt=ut.x-at.x,R=ut.z-at.z,A=ut.y-(at.y+.2),Q=xt?25*Math.PI/180:10*Math.PI/180,it=xt?15*Math.PI/180:6*Math.PI/180;s=Math.max(-Q,Math.min(Q,Math.atan2(bt,Math.max(R,.12))*.45)),r=Math.max(-it,Math.min(it,-A*1.4))}function _t(ut){_=!!ut}function O(ut){l=Math.max(0,Math.min(1,ut))}function z(ut,xt){d=ut||"happy",p=xt||1.25}function rt(ut,xt){h=ut||"rice";let at=xt||{};W="",$=h==="meat"||!!at.spicy,at.spicy&&h!=="meat"&&V++,h==="meat"&&V++,at.sour&&(W="sour"),at.milky&&V>0&&(W=W==="sour"?"sour":"cool"),at.milky&&at.sour&&at.spicy&&(W="deadpan"),h==="meat"||at.spicy&&h!=="meat"?(f=1.1,x++,v=0):h==="egg"?(f=1.2,x=0,v=0):h==="curry"?(f=1,x=0,v++):h==="cucumber"?(f=.7,x=0,v=0):(f=.9,x=0,v=0),u=f,g=-1,l=0;let bt=Wm(h),R=!1,A=!1;return W==="deadpan"?(X=1.8,V=0,bt=""):W==="sour"?(k=.45,bt="\u9178\u5230\u5185\u7206\uFF01",at.milky&&(V=0)):W==="cool"?(L=1.1,V=0,x=0,bt="\u5976\u9999\u706D\u706B\uFF5E"):h==="meat"&&x>=3?(bt="\u8FA3\u5230\u5192\u70DF",A=!0,x=0):h==="curry"&&v>=6&&(bt="\u516D\u9897\u5168\u5403\u5149",R=!0,v=0),t.emit("frog:expression",{foodType:h,label:bt,gold:R,spicySuper:A,flavorFace:W,spiceLevel:V}),W==="deadpan"?Math.max(f,1.8):f}function gt(){I=.38}function ht(){C=.9}function dt(){N=.34}function Et(ut){D=Math.max(0,Math.min(1,ut))}function At(){return D>=.999}function H(){return D}function ft(ut){ut&&(q=1),D=0,V=0}function j(){y=.36}function ot(){E=.32,t.emit("frog:poke")}function Z(ut){n+=ut;let xt=1-Math.exp(-ut*12);e.uBreath.value=Math.sin(n/4*Math.PI*2)*.5+.5;let at=0,bt=1,R=0,A=0,Q=0,it=0;if(u>0){u=Math.max(0,u-ut);let pt=f-u,Dt=pt*(h==="cucumber"?5:3.3),mt=Math.floor(Dt);mt!==g&&mt<4&&(g=mt,t.emit("frog:chewTick",{foodType:h})),at=-.06*Math.sin(Dt%1*Math.PI*2),$&&W!=="cool"&&W!=="deadpan"?(A=Math.min(1,.7+.12*V),bt=.6):h==="egg"?(bt=.25,Q=Math.sin(pt*Math.PI*3.3)*(4*Math.PI/180)):h==="curry"?(R=1,at*=1.35):h==="cucumber"&&(bt=pt<.16?1.15:1)}else p>0&&(p=Math.max(0,p-ut),it=(.5+.5*Math.sin(n*24))*.68,at=Math.sin(n*11)*.028,d==="spicy"?A=.72:(bt=.48,Q=Math.sin(n*5.8)*(3.8*Math.PI/180)));W==="cool"&&L>0&&(L=Math.max(0,L-ut),bt=.25,Q=Math.sin(n*7)*(5*Math.PI/180),A=0),X>0&&(X=Math.max(0,X-ut),bt=.7,at=0,Q=0,A=0,X===0&&t.emit("frog:deadpanDone")),I>0&&(I=Math.max(0,I-ut),bt=I>.19?.1:1),C>0&&(C=Math.max(0,C-ut),bt=.45),N>0&&(N=Math.max(0,N-ut),at+=Math.sin(N/.34*Math.PI)*.09,l=N>.12?1:0),k>0&&(k=Math.max(0,k-ut));let lt=k>0?Math.sin(k/.45*Math.PI):0;m+=(lt-m)*(1-Math.exp(-ut*30)),e.uImplode.value=m;let ct=0;q>0&&(q=Math.max(0,q-ut),ct=Math.sin((1-q)*Math.PI*3)*.12*q,at+=ct,l=q>.55?.9:0),M+=(D-M)*(1-Math.exp(-ut*(D<M?7:3.5))),e.uBelly.value=M,E>0&&(E=Math.max(0,E-ut),at+=Math.sin(E*28)*.05,bt=1.15);let Rt=0;y>0&&(y=Math.max(0,y-ut),Rt=Math.sin(y*35)*.24);let St=Math.max(l,it);a+=(s-a)*xt,o+=(r-o)*xt,c+=(St-c)*(1-Math.exp(-ut*16)),P+=(A-P)*xt,S+=(R-S)*xt,T+=(bt-T)*xt,B+=(Q-B)*xt,i.meshes&&i.meshes.frogEyes&&(i.meshes.frogEyes.visible=c>.05),e.uHeadYaw.value=a+Rt,e.uHeadPitch.value=o,e.uMouthOpen.value=c,e.uBlush.value=P,e.uCheekPuff.value=S,e.uEyeScaleY.value=T,e.uSquash.value=at,e.uSway.value=B}return{setLookTarget:st,setChatFacing:_t,setMouthOpen:O,startTalk:z,startChew:rt,triggerShakeHead:j,triggerPoke:ot,triggerBlink:gt,triggerGlare:ht,triggerLunge:dt,setBelly:Et,isFull:At,getBelly:H,burpDeflate:ft,getSpiceLevel(){return V},update:Z}}var Fe=96;function rc(i,t){let e=new Float32Array(Fe*3),n=new Float32Array(Fe*3),s=new Float32Array(Fe*3),r=new Float32Array(Fe),a=new Float32Array(Fe),o=new Float32Array(Fe),l=new Float32Array(Fe),c=new Float32Array(Fe),u=new se,f=new Kt(e,3),h=new Kt(s,3),g=new Kt(r,1),x=new Kt(a,1);u.setAttribute("position",f),u.setAttribute("aColor",h),u.setAttribute("aSize",g),u.setAttribute("aAlpha",x);let v=Jl(),p=new ks(u,v);p.frustumCulled=!1,i.add(p);let d=0,_=Fe;function y(k,m,M,D,q,L,X,C,I,N,V,W){let $=d%_;d=(d+1)%_;let st=$*3;e[st]=k,e[st+1]=m,e[st+2]=M,n[st]=D,n[st+1]=q,n[st+2]=L,s[st]=X,s[st+1]=C,s[st+2]=I,r[$]=N,a[$]=1,o[$]=V,l[$]=V,c[$]=W}function E(k,m,M){let D=m?m.x:0,q=m?m.y:.05,L=m?m.z:0,X=_<Fe?.5:1;if(k==="steam"){let _t=Math.max(2,Math.round((M||4)*X));for(let O=0;O<_t;O++)y(D+(Math.random()-.5)*.06,q+.04,L+(Math.random()-.5)*.04,(Math.random()-.5)*.05,.16+Math.random()*.12,(Math.random()-.5)*.04,.96,.94,.9,18+Math.random()*10,.65+Math.random()*.25,-.08);return}let C=.96,I=.92,N=.84,V=M||3,W=7.5,$=1.6;k==="meat"?(C=.72,I=.26,N=.14,W=7.5):k==="egg"||k==="sparkle"?(C=.98,I=.72,N=.14,V=M||6,W=9.5,$=.35):k==="curry"?(C=.85,I=.6,N=.15,V=M||3,W=8.5,$=1.9):k==="cucumber"&&(C=.42,I=.72,N=.34,V=M||4,W=8,$=1.8);let st=Math.max(1,Math.round(V*X));for(let _t=0;_t<st;_t++){let O=Math.random()*Math.PI*2,z=.08+Math.random()*.16;y(D+(Math.random()-.5)*.025,q+.015,L+(Math.random()-.5)*.025,Math.cos(O)*z,.15+Math.random()*.18,Math.sin(O)*z,C,I,N,W+Math.random()*3,.42+Math.random()*.22,$)}}function P(k,m,M){let D=_<Fe?.5:1,q=Math.max(1,Math.round((M||3)*D));for(let L=0;L<q;L++)y(m.x+(Math.random()-.5)*.008,m.y,m.z+(Math.random()-.5)*.008,(Math.random()-.5)*.03,-.06-Math.random()*.05,(Math.random()-.5)*.03,k[0],k[1],k[2],9+Math.random()*3,.45+Math.random()*.15,1.4)}function S(k){let m=!1;for(let M=0;M<Fe;M++){if(o[M]<=0){a[M]>0&&(a[M]=0,m=!0);continue}m=!0,o[M]-=k;let D=M*3;n[D+1]-=c[M]*k,e[D]+=n[D]*k,e[D+1]+=n[D+1]*k,e[D+2]+=n[D+2]*k,a[M]=Math.max(0,o[M]/l[M])}p.visible=m,m&&(f.needsUpdate=!0,h.needsUpdate=!0,g.needsUpdate=!0,x.needsUpdate=!0)}function T(k){_=k?48:Fe}function B(k){v.uniforms.uScale.value=Math.max(1,k)}return t.on("pour:drip",k=>P(k.color,k.pos,k.n)),t.on("yolk:poke",k=>E("egg",k.pos,8)),{burst:E,pour:P,update:S,setLowQuality:T,setDprScale:B}}var Po=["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"],Io=["SUQzBAAAAAAAIlRTU0UAAAAOAAADTGF2ZjYzLjEuMTAxAAAAAAAAAAAAAAD/83DAAAAAAAAAAAAASW5mbwAAAA8AAAArAAAN4AASEhgYHh4jIyMpKS4uNDQ0Ojo/P0VFRUtLUFBWVlZcXGFhZ2dnbW1ycnh4eH5+g4OJiYmPj5SUmpqaoKClpaurq7Cwtra8vLzBwcfHzc3N0tLY2N7e3uPj6env7+/09Pr6//8AAAAATGF2YzYzLjEuAAAAAAAAAAAAAAAAJAQQAAAAAAAADeDcwXnEAAAAAAAAAAAAAAAAAP/zMMQAAAADSAAAAABMQU1FVVVVTEFNRTQuMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zMsRBAAADSAAAAABVVVVVVVVVTEFNRTQuMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/8zDEgwAAA0gAAAAAVVVVVVVVTEFNRTQuMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/8zLEvQAAA0gAAAAAVVVVVVVVVUxBTUU0LjBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//MwxL4AAANIAAAAAFVVVVVVVUxBTUU0LjBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//MwxL4AAANIAAAAAFVVVVVVVUxBTUU0LjBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//MyxL0AAANIAAAAAFVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zMMS+AAADSAAAAABVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zMMS+AAADSAAAAABVVVVVVVVVQRIxW2oFBQ5ASIMXIxWT0KyekBIxc97GQ54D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"];function oc(i){let t=window.atob(i),e=t.length,n=new Uint8Array(e);for(let s=0;s<e;s++)n[s]=t.charCodeAt(s);return n.buffer}function ac(i){let t=null,e=null,n=null,s=!!i,r=[],a=14,o=[],l=[],c=!1,u=-1,f=-1,h=0;function g(E){if(!(c||!E)){c=!0;for(let P=0;P<Po.length;P++)try{E.decodeAudioData(oc(Po[P]),S=>{S&&o.push(S)},()=>{})}catch(S){}for(let P=0;P<Io.length;P++)try{E.decodeAudioData(oc(Io[P]),S=>{S&&l.push(S)},()=>{})}catch(S){}}}function x(){if(t){if(t.state==="suspended")try{t.resume()}catch(P){}return t}let E=window.AudioContext||window.webkitAudioContext;if(!E)return null;try{t=new E,e=t.createGain(),e.gain.value=s?0:.74,n=t.createBiquadFilter(),n.type="lowpass",n.frequency.value=1050,n.Q.value=.7;let P=t.createDynamicsCompressor();return n.connect(e),e.connect(P),P.connect(t.destination),g(t),t.state==="suspended"&&t.resume(),t}catch(P){return null}}function v(E,P){for(;r.length>=a;){let S=r.shift();try{S.stop()}catch(T){}}r.push(E),E.onended=()=>{let S=r.indexOf(E);S>=0&&r.splice(S,1)};try{E.stop(P)}catch(S){}}function p(E,P){if(E<=1)return 0;let S=Math.floor(Math.random()*E);return S===P&&(S=(S+1)%E),S}function d(E,P,S,T,B,k){let m=x();if(!m||!e||s||!E.length)return!1;let M=p(E.length,P?f:u);P?f=M:u=M;let D=E[M],q=m.createBufferSource();q.buffer=D,q.playbackRate.value=T+Math.random()*(B-T);let L=m.createGain();L.gain.value=S,q.connect(L),L.connect(e);let X=Math.min(D.duration,k||D.duration);return q.start(m.currentTime,0,X),v(q,m.currentTime+X+.04),!0}function _(E,P,S,T,B,k){let m=x();if(!m||!n||s)return;let M=m.currentTime+(k||0),D=m.createOscillator(),q=m.createGain();D.type=E,D.frequency.setValueAtTime(P,M),S&&S!==P&&D.frequency.exponentialRampToValueAtTime(Math.max(S,28),M+T),q.gain.setValueAtTime(1e-4,M),q.gain.linearRampToValueAtTime(B,M+Math.min(.01,T*.25)),q.gain.exponentialRampToValueAtTime(1e-4,M+T),D.connect(q),q.connect(n),D.start(M),v(D,M+T+.02)}function y(E,P,S,T,B,k){let m=x();if(!m||!n||s)return;let M=m.currentTime+(k||0),D=m.createOscillator(),q=m.createBiquadFilter(),L=m.createGain();D.type="triangle",D.frequency.setValueAtTime(E,M),D.frequency.exponentialRampToValueAtTime(Math.max(P,60),M+T*.45),D.frequency.exponentialRampToValueAtTime(Math.max(S,60),M+T),q.type="bandpass",q.frequency.setValueAtTime(Math.min(920,P*1.5),M),q.Q.value=2,L.gain.setValueAtTime(1e-4,M),L.gain.linearRampToValueAtTime(B,M+.01),L.gain.exponentialRampToValueAtTime(1e-4,M+T),D.connect(q),q.connect(L),L.connect(n),D.start(M),v(D,M+T+.02)}return{unlock(){x()},setMuted(E){s=!!E,e&&t&&e.gain.setValueAtTime(s?0:.74,t.currentTime)},isMuted(){return s},suspend(){if(t&&t.state==="running")try{t.suspend()}catch(E){}},resume(){if(t&&t.state==="suspended"&&!s)try{t.resume()}catch(E){}},pickup(){_("sine",240,310,.055,.08)},scrapeRice(){let E=performance.now();E-h<110||(h=E,_("triangle",210+Math.random()*30,175,.045,.055))},scrapeMeat(){let E=performance.now();E-h<110||(h=E,_("triangle",185+Math.random()*25,150,.048,.06))},rimTap(){_("triangle",260,185,.065,.08)},pokeYolk(){_("sine",310,520,.085,.15,0),_("sine",440,620,.07,.09,.035)},scoopBall(){_("sine",260,440,.09,.14)},mouthAh(){let E=360+Math.random()*45;y(E,E*1.32,E*1.16,.095,.12,0)},bite(){d(o,!1,.96,.94,1.08,.9)||_("triangle",300,190,.06,.14,0)},chew(){o.length&&Math.random()<.42&&d(o,!1,.62,.95,1.12,.42)},steam(){},refillSlide(){_("triangle",262,262,.12,.11,.04),_("triangle",392,392,.16,.12,.14)},saveOk(){_("triangle",349,349,.14,.14,0),_("triangle",440,440,.15,.14,.07),_("sine",523,523,.22,.15,.14)},payOk(){_("triangle",392,392,.13,.15,0),_("triangle",494,494,.13,.15,.07),_("triangle",587,587,.16,.16,.14),_("sine",784,784,.24,.13,.22)},billSlap(E){let P=1+(E||0)%3*.04;_("sine",148*P,66,.065,.22,0),_("triangle",340*P,175,.048,.14,.006)},coinCollect(){_("triangle",294,294,.11,.15,0),_("sine",440,440,.18,.16,.065)},gibberish(E){if(d(l,!0,.9,.94,1.08,1.15))return;let P=Math.max(4,Math.min(7,E||5)),S=[340,390,440,490,540],T=0;for(let B=0;B<P;B++){let k=S[Math.floor(Math.random()*S.length)],m=.06;y(k,k*1.22,k*.96,m,.14,T),T+=m+.02}},squeak(){d(l,!0,.78,1.02,1.14,.45)||y(420,580,460,.095,.14,0)},propTap(){_("triangle",320,230,.06,.12)},pour(){_("sine",520,300,.09,.1),_("sine",640,380,.08,.08,.07),_("sine",480,280,.08,.07,.15)},pucker(){_("sawtooth",1500,380,.22,.09),_("sine",900,260,.3,.1,.05)},boing(){_("sine",180,520,.14,.16),_("sine",520,220,.2,.12,.14)},burp(){_("sawtooth",130,62,.32,.16),_("square",98,54,.22,.07,.04),_("sine",700,180,.4,.08,.3)},slurp(){_("sine",260,760,.16,.14),_("triangle",760,200,.14,.12,.16)}}}function lc(i,t,e){let n=new Hs,s=new Ye(new F(0,1,0),0),r=new Ot,a=new F,o=null,l="mouse",c=0,u=0,f=0,h=0,g=0,x=0,v=0,p=!1;function d(M,D){let{width:q,height:L}=t.getSize();return r.x=M/Math.max(q,1)*2-1,r.y=-(D/Math.max(L,1))*2+1,n.setFromCamera(r,t.camera),n.ray}function _(M,D,q,L){let X=d(M,D);return s.constant=-(q||0),X.intersectPlane(s,L)||L.set(0,q||0,.1),L.x=Math.max(-.48,Math.min(.48,L.x)),L.z=Math.max(-.24,Math.min(.74,L.z)),L}function y(M,D,q,L){let X=d(M,D);return s.constant=-(q||0),!!X.intersectPlane(s,L)}function E(M,D,q){return _(M,D,0,q)}function P(M,D,q){if(q==="touch"){let{scale:L}=t.getSize(),X=44*L;return{x:M,y:D-X}}return{x:M,y:D}}function S(M,D){let q=d(M,D),L=new F,X=y(M,D,.02,L);return{rayOrigin:q.origin.clone(),rayDir:q.direction.clone(),rawGround:X?L:null}}function T(M){if(p||o!==null||M.target&&M.target!==i)return;let D=M.pointerType==="touch",{width:q}=t.getSize();if(D&&(M.clientX<12||M.clientX>q-12))return;M.preventDefault(),o=M.pointerId,l=M.pointerType||"mouse";try{i.setPointerCapture(o)}catch(I){}let L=performance.now();c=L,x=L,u=M.clientX,f=M.clientY,h=M.clientX,g=M.clientY,v=0;let X=P(M.clientX,M.clientY,l);_(X.x,X.y,.04,a);let C=S(M.clientX,M.clientY);e.emit("input:down",{x:M.clientX,y:M.clientY,aimX:X.x,aimY:X.y,pointerType:l,ground:a.clone(),rawGround:C.rawGround,rayOrigin:C.rayOrigin,rayDir:C.rayDir})}function B(M){if(o===null||M.pointerId!==o)return;M.preventDefault();let D=performance.now(),q=Math.max(D-x,1),L=M.clientX-h,X=M.clientY-g,C=Math.hypot(L,X),I=C/q,N=Math.hypot(M.clientX-u,M.clientY-f);N>v&&(v=N),h=M.clientX,g=M.clientY,x=D;let V=P(M.clientX,M.clientY,l);_(V.x,V.y,.04,a),e.emit("input:move",{x:M.clientX,y:M.clientY,aimX:V.x,aimY:V.y,pointerType:l,ground:a.clone(),stepPx:C,speedPxMs:I,movedMax:v})}function k(M,D){if(o===null||M.pointerId!==o)return;M.preventDefault();try{i.releasePointerCapture(o)}catch(I){}o=null;let{scale:q}=t.getSize(),L=performance.now()-c,X=!D&&L<260&&v<10*q,C=S(M.clientX,M.clientY);e.emit("input:up",{x:M.clientX,y:M.clientY,isTap:X,movedMax:v,pointerType:l,rawGround:C.rawGround,rayOrigin:C.rayOrigin,rayDir:C.rayDir})}function m(M){M.target===i&&M.preventDefault()}return i.addEventListener("pointerdown",T,{passive:!1}),i.addEventListener("pointermove",B,{passive:!1}),i.addEventListener("pointerup",M=>k(M,!1),{passive:!1}),i.addEventListener("pointercancel",M=>k(M,!0),{passive:!1}),i.addEventListener("touchmove",m,{passive:!1}),{setLocked(M){p=!!M},screenToGround:E,screenToPlaneY:_,screenToPlaneUnclamped:y}}function Lo(i,t,e){let n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)}function Do(i,t,e,n,s,r,a,o){if(!i||!t)return-1;let l=(i.x-e)/r,c=(i.y-n)/a,u=(i.z-s)/o,f=t.x/r,h=t.y/a,g=t.z/o,x=f*f+h*h+g*g,v=l*f+c*h+u*g,p=l*l+c*c+u*u-1,d=v*v-x*p;if(d<0||x<=1e-8)return-1;let _=(-v-Math.sqrt(d))/x;return _>0?_:-1}function cc(i,t,e,n){if(!i||!t||Math.abs(t.y)<1e-5)return!1;let s=(e-i.y)/t.y;return s<=0?!1:(n.set(i.x+t.x*s,e,i.z+t.z*s),!0)}var uc={rice:["\u7C73\u996D\u88F9\u7740\u8089\u6C41\u771F\u9999","\u70ED\u4E4E\u4E4E\u7684\u771F\u8212\u670D","\u6162\u70B9\u5582\uFF0C\u5403\u5F97\u5B8C","\u6CF0\u7C73\u5438\u6EE1\u6C64\u6C41\u592A\u7EDD\u4E86","\u518D\u5582\u4E00\u53E3\u7C73\u996D\u561B"],meat:["\u7A0D\u5FAE\u6709\u70B9\u8FA3\uFF0C\u7279\u4E0B\u996D","\u8FD9\u53E3\u8089\u672B\u591F\u9999","\u8FA3\u5F97\u521A\u597D\uFF0C\u518D\u6765\u4E00\u53E3","\u4E5D\u5C42\u5854\u7092\u8089\u672B\u592A\u5730\u9053\u4E86","\u8D8A\u8FA3\u8D8A\u60F3\u5403"],egg:["\u6D41\u5FC3\u86CB\u62CC\u996D\u6700\u7A33\u4E86","\u86CB\u9EC4\u88F9\u5728\u996D\u4E0A\u597D\u9999","\u8FD9\u53E3\u6D41\u5FC3\u592A\u6EE1\u8DB3\u4E86","\u7126\u8FB9\u714E\u86CB\u6B63\u5408\u80C3\u53E3"],curry:["\u5927\u9C7C\u86CB\u597D\u5F39\u7259","\u5496\u55B1\u5473\u591F\u6D53\u90C1","\u4E00\u53E3\u4E00\u5927\u9897\u592A\u723D\u4E86","\u6C41\u6C34\u5728\u5634\u91CC\u7206\u5F00\u4E86"],cucumber:["\u9752\u74DC\u8106\u8106\u7684\u6B63\u597D\u89E3\u8FA3","\u56BC\u7740\u597D\u6E05\u723D","\u5494\u5693\u4E00\u53E3\u771F\u89E3\u817B"],clear:["\u8FD9\u76D8\u5403\u5E72\u51C0\u5566\uFF0C\u771F\u75DB\u5FEB","\u809A\u76AE\u5706\u4E86\u4E00\u5708\uFF0C\u597D\u6EE1\u8DB3"],poke:["\u6233\u6211\u5E72\u561B\uFF0C\u8FD8\u6CA1\u5403\u9971\u5462","\u809A\u5B50\u8FD8\u6709\u7A7A\u4F4D\uFF0C\u7EE7\u7EED\u5582","\u4ECA\u5929\u8FD9\u684C\u5403\u5F97\u771F\u5F00\u5FC3","\u966A\u6211\u591A\u5403\u4E24\u53E3\u561B"]};function Ym(i){let t=uc[i]||uc.rice;return t[Math.floor(Math.random()*t.length)]}function hc({rig:i,rendererRig:t,input:e,food:n,frog:s,fx:r,audio:a,storage:o,checkout:l,bus:c}){let{anchors:u,meshes:f}=i,h="IDLE",g=!1,x=null,v=null,p=0,d=0,_=null,y=0,E=0,P=0,S=0,T=0,B=0,k=0,m=2,M=!1,D=0,q=!1,L=36,X=0,C={spicy:!1,sour:!1,milky:!1},I=[],N=0,V=!1,W=0,$=0,st=0,_t={spicy:[.88,.36,.16],sour:[.72,.85,.3],milky:[1,.97,.9]},O=u.spoonRest.clone(),z=u.spoonRest.clone(),rt=u.spoonRest.clone(),gt=0,ht=!1,dt=0,Et=0,At=0,H=0,ft=0,j=0,ot=!1,Z=new F,ut=new F,xt=new F,at=new F,bt=new F;function R(w,G){let{width:U,height:tt}=t.getSize();return G.copy(w).project(t.camera),G.x=(G.x*.5+.5)*U,G.y=(-G.y*.5+.5)*tt,G}function A(w){if(h===w)return;let G=h;h=w,c.emit("fsm:state",{state:w,prev:G})}function Q(){let{width:w,height:G}=t.getSize();return R(u.mouth,xt),{x:xt.x||w*.54,y:xt.y||G*.3}}function it(w,G){M=!0,D=2.3,t.setChatMode(!0),s.setChatFacing(!0);let U=Ym(w),tt=Math.max(4,Math.min(8,Math.round(U.length/2.2)));s.startTalk(G||"happy",1.35),a.gibberish(tt,G||"happy"),c.emit("closeup:caption",{text:U,show:!0}),c.emit("closeup:state",{active:!0})}function lt(){!M&&D<=0||(M=!1,D=0,t.setChatMode(!1),s.setChatFacing(!1),c.emit("closeup:caption",{text:"",show:!1}),c.emit("closeup:state",{active:!1}))}function ct(w,G,U){let tt=.038,J=Math.hypot(w-u.platePorcelain.x,G-u.platePorcelain.z),vt=u.plateRadius||.13;if(J<vt+.03){let qt=u.platePorcFloorY||.03,Yt=J>vt-.025;tt=Math.max(tt,U&&!Yt?qt+.024:qt+.044)}let Lt=u.steelAxes&&u.steelAxes[0]||.149,jt=u.steelAxes&&u.steelAxes[1]||.113,ne=Math.hypot((w-u.plateSteel.x)/(Lt+.025),(G-u.plateSteel.z)/(jt+.025));if(ne<1){let qt=u.plateSteelFloorY||.019,Yt=ne>.78;tt=Math.max(tt,U&&!Yt?qt+.024:qt+.044)}let Ht=(u.boxSize&&u.boxSize[0]||.2)*.5+.025,Wt=(u.boxSize&&u.boxSize[2]||.158)*.5+.025;if(Math.abs(w-u.curryBox.x)<Ht&&Math.abs(G-u.curryBox.z)<Wt){let qt=Math.abs(w-u.curryBox.x)>Ht-.035||Math.abs(G-u.curryBox.z)>Wt-.035;tt=Math.max(tt,U&&!qt?.056:.076)}return tt}function Rt(w,G,U,tt){let J=Q(),{scale:vt}=t.getSize(),Lt=Math.hypot(w-J.x,G-J.y);if(U){let ne=1-Lo(42*vt,175*vt,Lt),Ht=.095+(u.mouth.y-.095)*ne;e.screenToPlaneY(w,G,Ht,at);let Wt=u.mouth.z+.036;at.z<Wt&&Math.abs(at.x-u.frogPos.x)<.14&&(at.z=Wt);let qt=ct(at.x,at.z,!1)+.022;return at.y=Math.max(Ht,qt),at}e.screenToPlaneY(w,G,.042,at);let jt=u.frogPos.z+.11;return at.z<jt&&Math.abs(at.x-u.frogPos.x)<.13&&(at.z=jt),at.y=ct(at.x,at.z,tt),at}function St(w,G,U){let tt=R(G,ut);c.emit("hud:sticker",{label:w,gold:!!U,x:tt.x,y:tt.y-36})}function pt(w,G){let U={spicy:C.spicy,sour:C.sour,milky:C.milky};return C={spicy:!1,sour:!1,milky:!1},{foodType:w,plateKey:G,flavors:U}}function yt(w){let G=i.materials&&i.materials.spoonFood&&i.materials.spoonFood.uniforms.uColor;if(!G)return;let U=_t[w];G.value.r+=(U[0]-G.value.r)*.4,G.value.g+=(U[1]-G.value.g)*.4,G.value.b+=(U[2]-G.value.b)*.4}function Dt(w){let G=w===2?"milky":w===3?"spicy":"sour",U={milky:"\u4E09\u82B1\u6DE1\u5976",spicy:"\u751C\u8FA3\u9171",sour:"\u9178\u67D1\u6C34"},tt=u.propPivots&&u.propPivots[w]||u.propStand;if(n.isPouring())return;let J=O;if(!x){let vt=Math.hypot(u.platePorcelain.x-tt.x,u.platePorcelain.z-tt.z),Lt=Math.hypot(u.plateSteel.x-tt.x,u.plateSteel.z-tt.z);J=vt<=Lt?u.platePorcelain:u.plateSteel}n.startPour(w,J),a.pour(),x?(x.flavors[G]=!0,yt(G),St("\u8FD9\u53E3\u52A0\u4E86"+U[G],O,!1)):(C[G]=!0,St("\u4E0B\u4E00\u53E3\u52A0"+U[G],tt.clone().setY(tt.y+.18),!1))}function mt(){$=0,x=null,n.setSpoonFoodVisual(null),n.triggerPropBounce(0);let w=u.propStand.clone();w.y+=.12,r.burst("curry",w,5),a.bite(),a.coinCollect(),St("\u8EBA\u86D9\u5403\u4E38\u5B50\uFF01",w,!0),c.emit("checkout:spitOne"),(h==="CARRYING"||h==="ANTICIPATION")&&A("IDLE")}function ee(){let w=performance.now();I=I.filter(tt=>w-tt<5e3),I.push(w);let G=I.length,U=u.mouth;G===1?(s.triggerBlink(),St("\uFF1F",U,!1)):G===2?(s.triggerGlare(),St("\u76EF\u2026",U,!1)):(I=[],s.triggerLunge(),ft=.36,a.slurp(),St("\u522B\u6643\u4E86\uFF01",U,!0),N=.16)}function Nt(){st>0||(st=1.3,s.triggerShakeHead(),s.setMouthOpen(0),St("\u5403\u6491\u4E86\uFF01",u.mouth,!0),c.emit("frog:full"))}function Pt(){X=0,C={spicy:!1,sour:!1,milky:!1},I=[],$=0,s.burpDeflate(!1)}function wt(w){let G=w.rayOrigin,U=w.rayDir,tt=w.rawGround;if(l&&l.tryCollectBillByRay(G,U,tt))return;let J=[],vt=u.frogPos,Lt=Do(G,U,vt.x,vt.y+.158,vt.z+.015,.092,.162,.088);Lt>0&&J.push({kind:"frog",t:Lt});let jt=u.propStand,ne=Do(G,U,jt.x,jt.y+.088,jt.z,.078,.105,.085);ne>0&&J.push({kind:"lying",t:ne});let Ht=u.propPivots||[],Wt=[{idx:2,cy:.058,rx:.046,ry:.064,rz:.046},{idx:3,cy:.098,rx:.042,ry:.104,rz:.042},{idx:4,cy:.122,rx:.044,ry:.128,rz:.044}];for(let qt=0;qt<Wt.length;qt++){let Yt=Wt[qt],fe=Ht[Yt.idx];if(!fe)continue;let Ce=Do(G,U,fe.x,fe.y+Yt.cy,fe.z,Yt.rx,Yt.ry,Yt.rz);Ce>0&&J.push({kind:"prop",propIdx:Yt.idx,t:Ce})}if(J.length>0){J.sort((Yt,fe)=>Yt.t-fe.t);let qt=J[0];if(qt.kind==="frog"){if(s.isFull()){s.burpDeflate(!0),X=Math.floor(L*.7),s.setBelly(.7),a.burp(),St("\u55DD\u2014\u2014",u.mouth,!1);return}s.triggerPoke(),it("poke","happy");return}if(qt.kind==="lying"){lt(),n.triggerPropBounce(0),c.emit("checkout:spitOne");return}if(qt.kind==="prop"){Dt(qt.propIdx);return}}if(cc(G,U,u.yolk0.y,bt)&&Math.hypot(bt.x-u.yolk0.x,bt.z-u.yolk0.z)<=.048&&n.pokeYolk(0)){a.pokeYolk();return}if(cc(G,U,u.yolk1.y,bt)&&Math.hypot(bt.x-u.yolk1.x,bt.z-u.yolk1.z)<=.048&&n.pokeYolk(1)){a.pokeYolk();return}if(tt){let qt=n.hitTestZone(tt);qt&&(qt.zone==="porcelain"||qt.zone==="steel")&&a.rimTap(qt.zone==="steel")}}function Tt(){if(!x)return;if(x.foodType==="curry"){st<=0&&(st=1.1,s.triggerShakeHead(),s.setMouthOpen(0),St("\u4E0D\u5403\u4E38\u5B50\uFF0C\u7ED9\u8EBA\u86D9\uFF01",u.mouth,!1));return}if(s.isFull()){Nt();return}let w=x.foodType,G=x.flavors||{};x=null,X++,s.setBelly(X/L),n.setSpoonFoodVisual(null),y=.05,H=.08,ft=.36,P=0;let U=performance.now();T>0&&U-T<=2200?S++:S=1;let tt=o.get();tt.bites++,tt.byFood[w]!==void 0&&tt.byFood[w]++,S>tt.bestCombo&&(tt.bestCombo=S),tt.onboarded||(tt.onboarded=!0,c.emit("onboard:done")),o.scheduleSave(),a.bite(),E=s.startChew(w,G),A("CHEWING");let J=u.mouth.clone();if(w==="rice"?r.burst("rice",J,3):w==="meat"?(r.burst("steam",J,3),a.steam()):w==="egg"?r.burst("sparkle",J,6):w==="curry"?r.burst("curry",J,2):w==="cucumber"&&r.burst("cucumber",J,4),S>=2&&n.triggerPropBounce(0),s.isFull()&&setTimeout(()=>St("\u5403\u6491\u4E86\uFF01",u.mouth,!0),700),k++,k>=m){k=0,m=2+Math.floor(Math.random()*2);let vt=w==="meat"?"spicy":"happy";setTimeout(()=>{!g&&h!=="REFILL"&&it(w,vt)},360)}c.emit("bite:done",{foodType:w,bites:tt.bites,clears:tt.clears,combo:S})}function kt(w){let G=o.get();G.clears++,o.scheduleSave(),n.triggerPropBounce(0),k=0,m=2,setTimeout(()=>{!g&&h!=="REFILL"&&it("clear","happy")},320);let U=w==="porcelain"?u.platePorcelain:w==="steel"?u.plateSteel:u.curryBox,tt=R(U,ut),J=n.areAllCleared();c.emit("plate:cleared",{plateKey:w,x:tt.x,y:tt.y,clears:G.clears,bites:G.bites,allCleared:J}),J&&c.emit("meal:allCleared")}function Vt(){lt(),j=.95,ot=!1,g=!1,ht=!1,x=null,n.setSpoonFoodVisual(null),A("REFILL"),a.refillSlide()}c.on("meal:serveNew",Pt),c.on("meal:serveNew",Vt),c.on("coins:updated",w=>{w&&w.delta<0&&s.getBelly()>.01&&(s.burpDeflate(!0),X=0,a.burp(),St("\u55DD\u2014\u2014",u.mouth,!1))}),c.on("closeup:dismiss",lt),c.on("input:down",w=>{if(a.unlock(),h==="REFILL")return;let G=t.getChatBlend?t.getChatBlend():0;(M||G>.16)&&(lt(),q=!1),q=!1,g=!0;{let U=u.curryBox,tt=Math.abs(w.ground.x-U.x)<(u.boxSize&&u.boxSize[0]||.2)*.5+.08&&Math.abs(w.ground.z-U.z)<(u.boxSize&&u.boxSize[2]||.158)*.5+.08,J=Math.hypot(w.ground.x-u.spoonRest.x,w.ground.z-u.spoonRest.z)<.12;V=tt||J}if(ht=!!x,ht){gt=.08;let U=Rt(w.aimX,w.aimY,!0,!1);z.copy(U),rt.copy(U),h!=="CHEWING"&&(a.pickup(),A("CARRYING"))}}),c.on("input:move",w=>{if(!g||h==="REFILL")return;let{scale:G}=t.getSize();if(q){let Wt=t.getChatBlend?t.getChatBlend():0;if(w.movedMax<22*G||Wt>.42)return;q=!1}if(w.movedMax<6*G)return;let U=n.hitTestZone(w.ground);if(U&&V&&U.zone!=="curry"&&(U=null),!ht){ht=!0,gt=.08;let Wt=Rt(w.aimX,w.aimY,!!x,!!U);z.copy(Wt),rt.copy(Wt)}_=U?U.zone:null;let tt=Rt(w.aimX,w.aimY,!!x,!!U),J=(tt.x-rt.x)*32;if(Et+=Math.max(-8,Math.min(8,-J)),rt.copy(tt),z.copy(tt),!x){if(U){h==="IDLE"&&(a.pickup(),A("SCOOPING")),U.foodType==="egg"&&!U.yolkPoked&&n.pokeYolk(U.plateIdx)&&(a.pokeYolk(),U.yolkPoked=!0),v=U,w.speedPxMs>=.03&&w.speedPxMs<=4&&(p+=w.stepPx,Math.floor(p/(24*G))>Math.floor((p-w.stepPx)/(24*G))&&(r.burst(U.foodType,z,2),U.foodType==="meat"?a.scrapeMeat(w.speedPxMs):a.scrapeRice(w.speedPxMs)));let Wt=U.foodType==="cucumber"?14*G:24*G;U.foodType!=="curry"&&p>=Wt&&n.consumeScoop(U)&&(x=pt(U.foodType,U.plateKey),p=0,d=0,h!=="CHEWING"&&A("CARRYING"))}else p=0,d=0,v=null,h==="SCOOPING"&&A("IDLE");return}w.speedPxMs>3.8&&r.burst(x.foodType,O,2);let vt=R(z,ut),Lt=Q(),jt=Math.hypot(vt.x-Lt.x,vt.y-Lt.y),ne=120*G,Ht=78*G;if(h==="CHEWING"){jt<ne&&B<=0&&(s.triggerShakeHead(),B=.6);return}if(h==="CARRYING"&&jt<ne?x.foodType==="curry"?st<=0&&(st=1.1,s.triggerShakeHead(),St("\u4E0D\u5403\u4E38\u5B50\uFF0C\u7ED9\u8EBA\u86D9\uFF01",u.mouth,!1),a.squeak()):s.isFull()?Nt():(A("ANTICIPATION"),a.mouthAh()):h==="ANTICIPATION"&&jt>ne+24*G&&(A("CARRYING"),s.setMouthOpen(0),P=0,ee()),h==="ANTICIPATION"){let Wt=Math.max(0,Math.min(1,1-jt/ne));if(s.setMouthOpen(Wt*Wt*(3-2*Wt)),jt<Ht){let qt=u.mouth.clone();qt.z+=.036,z.lerp(qt,.28)}}}),c.on("input:up",w=>{if(V=!1,h!=="REFILL"){if(g=!1,ht=!1,p=0,d=0,q){q=!1;return}if(x&&x.foodType==="curry"&&!w.isTap&&Math.hypot(O.x-u.propStand.x,O.z-u.propStand.z)<.12){mt();return}if(w.isTap){wt(w);return}if(x&&h==="ANTICIPATION"){let{scale:G}=t.getSize(),U=R(O,ut),tt=Q();if(Math.hypot(U.x-tt.x,U.y-tt.y)<105*G){Tt();return}}(h==="SCOOPING"||h==="CARRYING"||h==="ANTICIPATION")&&(s.setMouthOpen(0),A("IDLE"))}}),c.on("frog:chewTick",w=>a.chew(w.foodType)),c.on("frog:deadpanDone",()=>{St("\u8FD9\u94B1\u7ED9\u4F60\uFF0C\u6C42\u522B\u5582\u4E86",u.mouth,!0),c.emit("checkout:spitOne")}),c.on("frog:expression",w=>{w.flavorFace==="sour"?a.pucker():w.flavorFace==="cool"&&a.slurp(),w.spicySuper&&(r.burst("steam",u.mouth,6),a.steam());let G=R(u.mouth,ut);c.emit("hud:sticker",{label:w.label,gold:w.gold,x:G.x,y:G.y-42})});function $t(w){if(y>0){y=Math.max(0,y-w);return}if(B>0&&(B-=w),st>0&&(st-=w),N>0&&(N-=w,N<=0&&x&&h!=="CHEWING")){let J=st;Tt(),!x&&J>0&&(st=J)}if(x&&x.foodType==="curry"&&g&&ht&&h!=="REFILL"?Math.hypot(O.x-u.propStand.x,O.z-u.propStand.z)<.085?($+=w,$>=.15&&mt()):$=Math.max(0,$-w*2):$=0,D>0&&(D-=w,D<=0&&lt()),ft>0){ft=Math.max(0,ft-w);let J=1-ft/.36;t.setZoomPulse(Math.sin(J*Math.PI))}else t.setZoomPulse(0);if(g&&ht&&!x&&v&&(v.foodType==="curry"||v.foodType==="cucumber")){d+=w;let J=v.foodType==="curry"?.11:.09;d>=J&&n.consumeScoop(v)&&(x=pt(v.foodType,v.plateKey),v.foodType==="curry"&&(a.scoopBall(),r.burst("curry",O,3)),d=0,h!=="CHEWING"&&A("CARRYING"))}if(h==="ANTICIPATION"&&x){let{scale:J}=t.getSize(),vt=R(O,ut),Lt=Q();Math.hypot(vt.x-Lt.x,vt.y-Lt.y)<50*J?(P+=w*1e3,P>=55&&Tt()):P=0}if(h==="CHEWING"&&(E-=w,E<=0)){T=performance.now();let J=n.checkNewlyCleared();J&&kt(J),A(g&&x?"CARRYING":"IDLE")}if(h==="REFILL"){j-=w;let J=.95-Math.max(0,j);if(J<.35){let vt=Lo(0,.35,J);Z.set(vt*.95,0,0),i.setPlateOffset("porcelain",Z),i.setPlateOffset("steel",Z),i.setPlateOffset("curry",Z)}else if(J<.8){ot||(ot=!0,n.refillAll());let vt=1-Lo(.35,.8,J);Z.set(vt*.95,0,0),i.setPlateOffset("porcelain",Z),i.setPlateOffset("steel",Z),i.setPlateOffset("curry",Z)}else Z.set(0,0,0),i.setPlateOffset("porcelain",Z),i.setPlateOffset("steel",Z),i.setPlateOffset("curry",Z);j<=0&&(Z.set(0,0,0),i.setPlateOffset("porcelain",Z),i.setPlateOffset("steel",Z),i.setPlateOffset("curry",Z),c.emit("refill:end"),A("IDLE"))}if(g&&ht&&h!=="REFILL"){let J=gt>0?34:28;gt>0&&(gt=Math.max(0,gt-w)),O.lerp(z,1-Math.exp(-w*J))}else O.lerp(u.spoonRest,1-Math.exp(-w*12));At+=((g&&ht?x?.24:.14:0)-At)*(1-Math.exp(-w*14));let U=5*Math.PI/180,tt=-45*dt-8.2*Et;if(Et+=tt*w,dt=Math.max(-U,Math.min(U,dt+Et*w)),f.spoon.position.copy(O),H>0&&(H=Math.max(0,H-w),f.spoon.position.x+=(Math.random()-.5)*.004),f.spoon.rotation.set(0,u.spoonRestYaw||-.6435,dt+At),s.setLookTarget(O,h==="ANTICIPATION"),g&&ht&&h!=="REFILL"){let J=h==="ANTICIPATION"?.21:x?.17:.14;t.setSpoonFocus(O,J)}else t.setSpoonFocus(null,0)}return{update:$t,getState(){return h},isCloseupActive(){return M},dismissCloseup:lt,getMouthScreenPos:Q,testTrigger(w,G){if(w==="pokeYolk")return n.pokeYolk(G||0),a.pokeYolk(),!0;if(w==="feed"){let U=G||"meat";return x=pt(U,"porcelain"),n.setSpoonFoodVisual(U),Tt(),!0}return w==="refill"?(Vt(),!0):w==="tapProp"?((G||0)===0?c.emit("checkout:spitOne"):(n.triggerPropBounce(G||0),a.propTap()),!0):w==="pokeFrog"?(M?lt():(s.triggerPoke(),it("poke","happy")),!0):!1}}}function fc({storage:i,audio:t,bus:e}){let n=document.getElementById("hud"),s=document.getElementById("stat-bites"),r=document.getElementById("stat-coins"),a=document.getElementById("dish-porcelain"),o=document.getElementById("dish-steel"),l=document.getElementById("dish-curry"),c=document.getElementById("arc-porcelain"),u=document.getElementById("arc-steel"),f=document.getElementById("arc-curry"),h=document.getElementById("fill-porcelain"),g=document.getElementById("fill-steel"),x=document.getElementById("fill-curry"),v=document.getElementById("btn-mute"),p=document.getElementById("icon-sound-on"),d=document.getElementById("icon-sound-off"),_=document.getElementById("btn-checkout"),y=document.getElementById("btn-card"),E=document.getElementById("sticker"),P=document.getElementById("combo-tag"),S=document.getElementById("stamp"),T=document.getElementById("onboard"),B=document.getElementById("toast-tip"),k=document.getElementById("closeup-caption"),m=0,M=0,D=0,q=0,L=0,X=!1,C=!1,I=94.25,N=97.6;function V(z,rt,gt,ht,dt){let Et=Math.max(0,Math.min(1,ht));if(rt&&(rt.style.strokeDasharray=dt.toFixed(2),rt.style.strokeDashoffset=((1-Et)*dt).toFixed(2)),gt){let At=Et<=.01?0:.28+.72*Math.sqrt(Et);gt.style.transform="scale("+At.toFixed(3)+")",gt.style.opacity=Et<=.01?"0":"1"}z&&z.classList.toggle("is-empty",Et<=.01)}function W(){n&&n.classList.toggle("is-dimmed",X||C)}function $(z,rt){!B||!z||(B.textContent=z,B.classList.add("is-show"),clearTimeout(q),q=setTimeout(()=>B.classList.remove("is-show"),rt||2e3))}function st(z){let rt=i.get();if(s&&(s.textContent=rt.bites+" \u53E3"),r&&(r.textContent=rt.naiwaCoins.toLocaleString()+" \u5976\u5E01",z&&(r.classList.add("is-bump"),clearTimeout(L),L=setTimeout(()=>r.classList.remove("is-bump"),220))),y){let gt=rt.bites<1&&rt.clears<1;y.disabled=gt,y.title=gt?"\u5582\u7B2C\u4E00\u53E3\u540E\u751F\u6210\u6218\u7EE9\u5361":"\u67E5\u770B\u6218\u7EE9\u5361"}}function _t(){if(!v)return;let z=t.isMuted();v.classList.toggle("is-muted",z),v.setAttribute("aria-pressed",z?"true":"false"),v.setAttribute("aria-label",z?"\u5F00\u542F\u58F0\u97F3":"\u9759\u97F3"),p&&(p.style.display=z?"none":"block"),d&&(d.style.display=z?"block":"none")}function O(){v&&(v.disabled=!1,v.addEventListener("click",()=>{t.unlock();let z=!t.isMuted();t.setMuted(z),i.get().muted=z,i.scheduleSave(),_t()})),_&&(_.disabled=!1,_.addEventListener("click",()=>{t.unlock(),e.emit("checkout:open")})),y&&y.addEventListener("click",()=>{y.disabled||e.emit("card:open")}),st(!1),_t(),V(a,c,h,1,I),V(o,u,g,1,N),V(l,f,x,1,I),T&&!i.get().onboarded&&T.classList.add("is-show")}return e.on("food:ratios",z=>{V(a,c,h,z.porcelain,I),V(o,u,g,z.steel,N),V(l,f,x,z.curry,I)}),e.on("checkout:status",({canPay:z,mealPaid:rt,dealingPay:gt,allCleared:ht})=>{_&&(_.disabled=!!gt,rt?(_.textContent="\u518D\u6765\u4E00\u684C",_.classList.toggle("is-ready",!!ht)):(_.textContent="\u7ED3\u8D26",_.classList.toggle("is-ready",!!(z||ht))))}),e.on("checkout:paid",()=>{y&&!y.disabled&&(y.classList.remove("is-pulse"),y.offsetWidth,y.classList.add("is-pulse"))}),e.on("fsm:state",({state:z})=>{X=z==="CARRYING"||z==="ANTICIPATION",W()}),e.on("closeup:state",({active:z})=>{C=!!z,W()}),e.on("closeup:caption",({text:z,show:rt})=>{k&&(rt&&z?(k.textContent=z,k.classList.add("is-show")):k.classList.remove("is-show"))}),e.on("hud:toast",({text:z,duration:rt})=>{$(z,rt)}),e.on("bite:done",({combo:z})=>{st(!1),z>=3&&P&&(P.textContent="\xD7"+z,P.style.left="54%",P.style.top="18%",P.classList.add("is-show"),clearTimeout(M),M=setTimeout(()=>P.classList.remove("is-show"),1e3))}),e.on("coins:updated",({delta:z})=>{st(!!(z&&z>0))}),e.on("hud:sticker",({label:z,gold:rt,x:gt,y:ht})=>{if(!E||!z)return;let dt=window.innerWidth||390;E.textContent=z,E.className=rt?"is-gold":"";let Et=Math.ceil((E.offsetWidth||120)/2)+14,At=Math.max(Et,Math.min(dt-Et,gt)),H=Math.max(88,ht);E.style.left=At+"px",E.style.top=H+"px",E.offsetWidth,E.classList.add("is-show"),clearTimeout(m),m=setTimeout(()=>E.classList.remove("is-show"),920)}),e.on("plate:cleared",({x:z,y:rt,allCleared:gt})=>{st(!1),S&&(S.style.left=z+"px",S.style.top=rt+"px",S.classList.add("is-show"),clearTimeout(D),D=setTimeout(()=>S.classList.remove("is-show"),860)),gt&&_&&(_.classList.add("is-ready"),_.classList.remove("is-pulse"),_.offsetWidth,_.classList.add("is-pulse"))}),e.on("onboard:done",()=>{T&&T.classList.remove("is-show")}),{initControls:O,updateStats:st,showToast:$}}var Ks=5e4,gc=6,dc=Ks*gc,Xm=7,Vo=["\u5410\u5E01\u5566","\u5657\uFF0C\u5410\u4E86","\u62FF\u53BB\u82B1"],pc=[{x:.1,z:-.05,yaw:-.12},{x:.05,z:-.062,yaw:.06},{x:0,z:-.048,yaw:-.05},{x:-.05,z:-.06,yaw:.12},{x:-.1,z:-.05,yaw:-.1},{x:-.14,z:-.066,yaw:.08},{x:.025,z:-.072,yaw:0}],mc=[{x:-.07,z:-.052,yaw:-.1},{x:-.035,z:-.062,yaw:.04},{x:0,z:-.05,yaw:-.03},{x:.035,z:-.062,yaw:.08},{x:.07,z:-.052,yaw:-.06},{x:0,z:-.072,yaw:.02}];function xc({rig:i,rendererRig:t,food:e,frog:n,fx:s,audio:r,storage:a,bus:o}){let l=document.getElementById("checkout-modal"),c=document.getElementById("checkout-items"),u=document.getElementById("checkout-total"),f=document.getElementById("checkout-balance"),h=document.getElementById("checkout-paid-stamp"),g=document.getElementById("checkout-note"),x=document.getElementById("btn-checkout-close"),v=document.getElementById("btn-pay-coins"),p=document.getElementById("btn-new-table"),d=document.getElementById("btn-checkout-card"),_=i&&i.billPool?i.billPool:[],y=i&&i.anchors&&i.anchors.propStand?i.anchors.propStand:new F(.268,0,-.245),E=i&&i.anchors&&i.anchors.mouth?i.anchors.mouth:new F(.039,.252,-.159),P=!1,S=!1,T=!1,B=0,k=null,m=0,M=-1,D=[],q=[],L=0,X=new F;function C(ft){if(!t)return{x:200,y:240};let{width:j,height:ot}=t.getSize();return X.copy(ft).project(t.camera),{x:(X.x*.5+.5)*j,y:(-X.y*.5+.5)*ot}}function I(){if(!e)return;let ft=a.get(),j=e.getMealSummary(),ot=!S&&!T&&j.hasAnyEaten&&j.total>0&&ft.naiwaCoins>=j.total;o.emit("checkout:status",{canPay:ot,mealPaid:S,dealingPay:T,allCleared:j.allCleared,hasAnyEaten:j.hasAnyEaten,total:j.total})}function N(){m=0,S=!1,T=!1,D.length=0,q.length=0;for(let ft=0;ft<_.length;ft++)_[ft].visible=!1,_[ft].scale.set(1,1,1);I()}function V(){let ft=0;for(let j=0;j<D.length;j++)(D[j].state==="ON_TABLE"||D[j].state==="FLYING")&&ft++;return ft}function W(){let ft=new Set;for(let j=0;j<D.length;j++)D[j].state!=="DONE"&&ft.add(D[j].poolIdx);for(let j=0;j<7&&j<_.length;j++)if(!ft.has(j))return j;return-1}function $(){let ft=Math.floor(Math.random()*Vo.length);return ft===M&&(ft=(ft+1)%Vo.length),M=ft,Vo[ft]}function st(){if(T)return;let ft=new F(y.x,y.y+.145,y.z),j=C(ft),ot=V(),Z=a.get().naiwaCoins+ot*Ks,ut=!S&&Z<dc,xt=W();if(m>=Xm&&!ut||xt<0){e&&e.triggerPropBounce(0),r.squeak(),o.emit("hud:sticker",{label:ot>=7?"\u5148\u6361\u684C\u4E0A\u5E01":"\u5410\u7A7A\u5566",gold:!1,x:j.x,y:j.y-12});return}m++;let at=_[xt];at.visible=!0,at.scale.set(1,1,1);let bt=pc[xt%pc.length],R=new F(y.x-.015,y.y+.095,y.z+.04),A=new F(bt.x+(Math.random()-.5)*.014,.008+xt*.0022,bt.z+(Math.random()-.5)*.014),Q=bt.yaw+(Math.random()-.5)*.1;at.position.copy(R),at.rotation.set(.45,Q-.9,.2),e&&e.triggerPropBounce(0),s&&s.burst("sparkle",R,4),D.push({mesh:at,poolIdx:xt,slotIdx:xt,state:"FLYING",start:R,end:A,startYaw:Q-.9,targetYaw:Q,t:0,dur:.28}),o.emit("hud:sticker",{label:$(),gold:!1,x:j.x,y:j.y-12})}function _t(ft){let j=D[ft],ot=j.mesh.position.clone();j.state="COLLECTING",j.t=0,j.dur=.22,j.start.copy(j.mesh.position);let Z=a.get();Z.naiwaCoins+=Ks,a.scheduleSave(),r.coinCollect(),s&&s.burst("sparkle",ot,7);let ut=C(ot);return o.emit("hud:sticker",{label:"+50,000",gold:!0,x:ut.x,y:ut.y-8}),o.emit("coins:updated",{naiwaCoins:Z.naiwaCoins,delta:Ks}),I(),!0}function O(ft,j,ot){if(T)return!1;let Z=-1,ut=1/0;if(ft&&j&&Math.abs(j.y)>1e-4)for(let xt=D.length-1;xt>=0;xt--){let at=D[xt];if(at.state!=="ON_TABLE"&&!(at.state==="FLYING"&&at.t>=.65))continue;let R=(at.mesh.position.y-ft.y)/j.y;if(R<=0)continue;let A=ft.x+j.x*R,Q=ft.z+j.z*R,it=A-at.mesh.position.x,lt=Q-at.mesh.position.z,ct=Math.cos(-at.mesh.rotation.y),Rt=Math.sin(-at.mesh.rotation.y),St=it*ct-lt*Rt,pt=it*Rt+lt*ct;if(Math.abs(St)<=.074&&Math.abs(pt)<=.042){let yt=St/.074*(St/.074)+pt/.042*(pt/.042);yt<ut&&(ut=yt,Z=xt)}}else if(ot)for(let xt=D.length-1;xt>=0;xt--){let at=D[xt];if(at.state!=="ON_TABLE")continue;let bt=Math.hypot(ot.x-at.end.x,ot.z-at.end.z);bt<.088&&bt<ut&&(ut=bt,Z=xt)}return Z<0?!1:_t(Z)}function z(){q.length=0,T=!0,I(),o.emit("closeup:dismiss");for(let ft=0;ft<gc;ft++){let j=8+ft;if(j>=_.length)break;let ot=_[j];ot.visible=!1,ot.scale.set(1.08,1.08,1.08);let Z=mc[ft%mc.length],ut=new F((ft-2.5)*.024,.29,.58),xt=new F(Z.x+(Math.random()-.5)*.008,.011+ft*.0034,Z.z+(Math.random()-.5)*.008),at=Z.yaw+(Math.random()-.5)*.06;q.push({mesh:ot,idx:ft,delay:ft*.145,state:"QUEUED",start:ut,end:xt,startYaw:at+(ft%2===0?-.58:.58),targetYaw:at,t:0,dur:.21})}}function rt(){T=!1,S=!0,r.payOk(),e&&e.triggerPropBounce(0),n.startTalk("happy",1.45),r.gibberish(5,"happy");let ft=C(E);o.emit("hud:sticker",{label:"\u8001\u677F\u5927\u6C14",gold:!0,x:ft.x,y:ft.y-44}),I(),o.emit("checkout:paid",{paid:B,naiwaCoins:a.get().naiwaCoins})}function gt(ft){for(let j=0;j<D.length;j++){let ot=D[j];if(ot.state==="FLYING"){ot.t=Math.min(1,ot.t+ft/ot.dur);let Z=1-Math.pow(1-ot.t,3);ot.mesh.position.lerpVectors(ot.start,ot.end,Z),ot.mesh.position.y+=Math.sin(ot.t*Math.PI)*.095,ot.mesh.rotation.x=(1-Z)*.45,ot.mesh.rotation.z=(1-Z)*.2,ot.mesh.rotation.y=ot.startYaw+(ot.targetYaw-ot.startYaw)*Z,ot.t>=1&&(ot.state="ON_TABLE",ot.mesh.position.copy(ot.end),ot.mesh.rotation.set(0,ot.targetYaw,0),r.billSlap(ot.slotIdx),s&&s.burst("sparkle",ot.end,4))}else if(ot.state==="COLLECTING"){ot.t=Math.min(1,ot.t+ft/ot.dur);let Z=ot.t*ot.t;ot.mesh.position.y=ot.start.y+Z*.14,ot.mesh.rotation.y+=ft*7;let ut=Math.max(.01,1-Z);ot.mesh.scale.set(ut,ut,ut),ot.t>=1&&(ot.state="DONE",ot.mesh.visible=!1)}}if(T){let j=0;for(let ot=0;ot<q.length;ot++){let Z=q[ot];if(Z.state==="QUEUED")Z.delay-=ft,Z.delay<=0&&(Z.state="SLAPPING",Z.mesh.visible=!0,Z.mesh.position.copy(Z.start),Z.mesh.rotation.set(-.64,Z.startYaw,.16));else if(Z.state==="SLAPPING"){Z.t=Math.min(1,Z.t+ft/Z.dur);let ut=1-Math.pow(1-Z.t,2.6);Z.mesh.position.lerpVectors(Z.start,Z.end,ut),Z.mesh.position.y+=Math.sin(Z.t*Math.PI)*.068,Z.mesh.rotation.x=(1-ut)*-.64,Z.mesh.rotation.z=(1-ut)*.16,Z.mesh.rotation.y=Z.startYaw+(Z.targetYaw-Z.startYaw)*ut,Z.t>=1&&(Z.state="LANDED",Z.mesh.position.copy(Z.end),Z.mesh.rotation.set(0,Z.targetYaw,0),r.billSlap(Z.idx),L=.16,s&&s.burst("sparkle",Z.end,6),n.triggerPoke(),Z.idx%2===1&&e&&e.triggerPropBounce(0))}Z.state==="LANDED"&&j++}j===q.length&&q.length>0&&rt()}if(L>0&&t){L=Math.max(0,L-ft);let j=Math.sin(L/.16*Math.PI);t.setZoomPulse(j*.9)}}function ht(ft){g&&(g.textContent=ft||"",g.classList.toggle("is-empty",!ft))}function dt(){let ft=a.get(),j=e.getMealSummary();if(B=j.total,f&&(f.textContent=ft.naiwaCoins.toLocaleString()+" \u5976\u5E01"),u&&(u.textContent=dc.toLocaleString()+" \u5976\u5E01"),h&&h.classList.toggle("is-show",S),c){c.innerHTML="";for(let Z=0;Z<j.items.length;Z++){let ut=j.items[Z],xt=document.createElement("div");xt.className="bill-row"+(j.hasAnyEaten?"":" is-muted");let at=document.createElement("span");at.className="bill-name",at.textContent=ut.cleared?ut.name+" \xB7 \u5149\u76D8":ut.name;let bt=document.createElement("span");bt.className="bill-price",bt.textContent=ut.price.toLocaleString(),xt.appendChild(at),xt.appendChild(bt),c.appendChild(xt)}}if(S){ht(""),v&&(v.style.display="none"),p&&(p.style.display="inline-flex"),d&&(d.style.display="inline-flex");return}p&&(p.style.display="none"),d&&(d.style.display="none"),v&&(v.style.display="inline-flex");let ot=V();if(!j.hasAnyEaten)ht("\u8FD8\u6CA1\u52A8\u52FA\u5462\u3002"),v&&(v.textContent="\u56DE\u53BB\u5582\u996D",v.dataset.mode="back",v.classList.remove("is-primary"));else if(ft.naiwaCoins<B){let Z=B-ft.naiwaCoins;ot>0?(ht("\u684C\u4E0A\u7684\u5976\u5E01\u8FD8\u6CA1\u6361\u3002"),v&&(v.textContent="\u56DE\u53BB\u6361\u5E01",v.dataset.mode="guide",v.classList.remove("is-primary"))):(ht("\u8FD8\u5DEE "+Z.toLocaleString()+" \u5976\u5E01\uFF0C\u6233\u8EBA\u86D9\u5410\u5E01\u3002"),v&&(v.textContent="\u53BB\u627E\u8EBA\u86D9",v.dataset.mode="guide",v.classList.remove("is-primary")))}else ht(""),v&&(v.textContent="\u62CD\u5E01\u7ED3\u8D26",v.dataset.mode="pay",v.classList.add("is-primary"))}function Et(){if(!(P||T)){if(S){N(),o.emit("meal:serveNew");return}P=!0,k=document.activeElement,dt(),l&&l.classList.add("is-open"),v&&v.style.display!=="none"&&v.focus()}}function At(){P&&(P=!1,l&&l.classList.remove("is-open"),k&&typeof k.focus=="function"&&k.focus(),k=null)}function H(){r.unlock();let ft=v?v.dataset.mode:"pay";if(ft==="back"){At();return}if(ft==="guide"){let ot=V();if(At(),ot===0){if(e&&e.triggerPropBounce(0),s){let Z=y.clone();Z.y+=.11,s.burst("sparkle",Z,8)}r.squeak()}return}let j=a.get();j.naiwaCoins<B||B<=0||(j.naiwaCoins-=B,j.totalSpent+=B,j.billsPaid+=1,a.flush(),o.emit("coins:updated",{naiwaCoins:j.naiwaCoins,delta:-B}),At(),z())}return x&&x.addEventListener("click",At),v&&v.addEventListener("click",H),p&&p.addEventListener("click",()=>{At(),N(),o.emit("meal:serveNew")}),d&&d.addEventListener("click",()=>{At(),o.emit("card:open")}),l&&l.addEventListener("click",ft=>{ft.target===l&&At()}),o.on("checkout:open",Et),o.on("checkout:spitOne",st),o.on("meal:serveNew",N),o.on("bite:done",I),{open:Et,close:At,update:gt,spitOneBill:st,tryCollectBillByRay:O,tryCollectBillAt(ft){return O(null,null,ft)},isMealPaid(){return S},isOpen(){return P}}}var Qm={rice:"\u9999\u55B7\u55B7\u6CF0\u7C73\u996D",meat:"\u560E\u629B\u8FA3\u8089\u672B",egg:"\u7126\u8106\u6D41\u5FC3\u86CB",cucumber:"\u8106\u723D\u9752\u74DC\u7247",curry:"\u5927\u9897\u5496\u55B1\u9C7C\u86CB"},Jm=["JAN","FEB","MAR","APR","MAY","JUN","JUL","AUG","SEP","OCT","NOV","DEC"];function js(i,t,e,n,s,r){i.beginPath(),i.moveTo(t+r,e),i.arcTo(t+n,e,t+n,e+s,r),i.arcTo(t+n,e+s,t,e+s,r),i.arcTo(t,e+s,t,e,r),i.arcTo(t,e,t+n,e,r),i.closePath()}function vc(i,t,e,n,s){let r=Array.from(t),a=0,o=[];for(let c=0;c<r.length;c++){let u=i.measureText(r[c]).width;o.push(u),a+=u+(c<r.length-1?s:0)}let l=e-a*.5;i.textAlign="left";for(let c=0;c<r.length;c++)i.fillText(r[c],l,n),l+=o[c]+s}function Zm(i,t,e,n,s){i.beginPath();for(let r=0;r<10;r++){let a=r%2===0?n:s,o=-Math.PI*.5+r*Math.PI/5,l=t+Math.cos(o)*a,c=e+Math.sin(o)*a;r===0?i.moveTo(l,c):i.lineTo(l,c)}i.closePath(),i.fill()}function yc(i,t,e,n,s,r,a){let o=n/r;i.beginPath(),i.moveTo(t,e),i.lineTo(t+n,e),i.lineTo(t+n,e+s);for(let l=r;l>=1;l--){let c=t+l*o,u=t+(l-.5)*o,f=t+(l-1)*o;i.lineTo(c,e+s),i.lineTo(u,e+s-a),i.lineTo(f,e+s)}i.closePath()}function Km(i,t,e,n,s,r){let a=[],o=r*2654435761>>>0;a.push(2,1,1,2,1,3);let l=10;for(;l<168;){o=o*1664525+1013904223>>>0;let f=1+o%4,h=1+(o>>>4)%3;a.push(f,h),l+=f+h}a.push(3,1,1,2,2),l+=9;let c=n/l,u=t;i.fillStyle="#181513";for(let f=0;f<a.length;f++){let h=a[f]*c;f%2===0&&i.fillRect(u,e,Math.max(1.5,h-.25),s),u+=h}}function Ac({rendererRig:i,rig:t,storage:e,audio:n,bus:s}){let r=document.getElementById("card-modal"),a=document.getElementById("card-sheet"),o=document.getElementById("card-img"),l=document.getElementById("btn-card-close"),c=document.getElementById("btn-save");function u(T){a&&a.setAttribute("data-hint",T||"")}let f="",h=!1,g=null;function x(){let k=document.createElement("canvas");k.width=1080,k.height=1520;let m=k.getContext("2d");if(!m)return"";let M='"Impact","Arial Black","DIN Condensed","Helvetica Neue","PingFang SC",sans-serif',D='"PingFang SC","Noto Sans SC","Helvetica Neue",Arial,sans-serif',q='"SF Mono","Menlo","Courier New",monospace,'+D,L=m.createLinearGradient(0,0,0,1520);L.addColorStop(0,"#D7261B"),L.addColorStop(1,"#C51E14"),m.fillStyle=L,m.fillRect(0,0,1080,1520),m.fillStyle="rgba(255, 246, 234, 0.025)";for(let G=0;G<240;G++){let U=G*211%1080,tt=G*337%1520;m.fillRect(U,tt,3,3)}m.save(),m.fillStyle="#FAF6EE",m.textBaseline="top",m.textAlign="center",m.translate(1080*.5,48),m.scale(.84,1.12),m.font="900 112px "+M,m.fillText("PAD KRA PAO",0,0),m.restore(),m.fillStyle="#FAF6EE",m.textAlign="center",m.textBaseline="top",m.font="800 64px "+D,m.fillText("\u560E\u629B\u996D\u5582\u5976\u86D9",1080*.5,190);let X=88,C=294,I=904,N=104;m.save(),m.shadowColor="rgba(20, 6, 4, 0.42)",m.shadowBlur=26,m.shadowOffsetY=12,js(m,X,C,I,N,18);let V=m.createLinearGradient(0,C,0,C+N);V.addColorStop(0,"#E7EAEE"),V.addColorStop(.16,"#C8CDD3"),V.addColorStop(.52,"#A7AEB6"),V.addColorStop(.86,"#7E858D"),V.addColorStop(1,"#5E646B"),m.fillStyle=V,m.fill(),m.restore(),m.save(),js(m,X+3,C+3,I-6,N-6,15),m.strokeStyle="rgba(255, 255, 255, 0.52)",m.lineWidth=3,m.stroke(),m.restore();let W=X+64,$=C+54,st=I-128;js(m,W,$,st,18,8),m.fillStyle="#181412",m.fill();let O=148,z=$+7,rt=784,gt=1018,ht=26,dt=18;m.save(),m.shadowColor="rgba(18, 6, 4, 0.36)",m.shadowBlur=30,m.shadowOffsetY=16,yc(m,O,z,rt,gt,ht,dt);let Et=m.createLinearGradient(O,z,O+rt,z+gt);Et.addColorStop(0,"#F5F0E6"),Et.addColorStop(.5,"#FAF6EE"),Et.addColorStop(1,"#EDE6D8"),m.fillStyle=Et,m.fill(),m.restore(),m.save(),yc(m,O,z,rt,gt,ht,dt),m.clip();let At=m.createLinearGradient(0,z,0,z+56);At.addColorStop(0,"rgba(22, 17, 15, 0.44)"),At.addColorStop(.45,"rgba(22, 17, 15, 0.14)"),At.addColorStop(1,"rgba(22, 17, 15, 0)"),m.fillStyle=At,m.fillRect(O,z,rt,56);let H=m.createLinearGradient(O,0,O+36,0);H.addColorStop(0,"rgba(30, 24, 20, 0.10)"),H.addColorStop(1,"rgba(30, 24, 20, 0)"),m.fillStyle=H,m.fillRect(O,z,36,gt);let ft=m.createLinearGradient(O+rt-36,0,O+rt,0);ft.addColorStop(0,"rgba(30, 24, 20, 0)"),ft.addColorStop(1,"rgba(30, 24, 20, 0.12)"),m.fillStyle=ft,m.fillRect(O+rt-36,z,36,gt),m.fillStyle="#1B1715",m.textBaseline="top",m.font="800 26px "+D,vc(m,"BANGKOK STREET DINER",1080*.5,z+30,6),m.font="700 22px "+D,vc(m,"NAIWA TABLE NO.05",1080*.5,z+64,5);let j=O+40,ot=z+104,Z=rt-80,ut=446;m.fillStyle="#D12419",m.fillRect(j,ot,Z,ut),m.save(),m.fillStyle="#FAF6EE",m.textAlign="center",m.textBaseline="top",m.translate(1080*.5,ot+12),m.scale(.82,1.05),m.font="900 52px "+M,m.fillText("NAIWA'S POV",0,0),m.restore();let{renderer:xt,camera:at}=i,bt=at.position.clone(),R=at.quaternion.clone(),A=at.aspect,Q=j+22,it=ot+76,lt=Z-44,ct=ut-134;at.position.set(.04,.56,.68),at.lookAt(.02,.14,-.05),at.aspect=lt/ct,at.updateProjectionMatrix(),xt.render(t.scene,at),m.save(),js(m,Q,it,lt,ct,10),m.fillStyle="#24201C",m.fill(),m.clip();try{m.drawImage(xt.domElement,Q,it,lt,ct)}catch(G){}m.restore(),at.position.copy(bt),at.quaternion.copy(R),at.aspect=A,at.updateProjectionMatrix(),xt.render(t.scene,at),m.fillStyle="#181412",m.font="800 30px "+D,m.textAlign="left",m.textBaseline="top",m.fillText("\u0E1C\u0E31\u0E14\u0E01\u0E30\u0E40\u0E1E\u0E23\u0E32 \xB7 \u66FC\u8C37\u8857\u8FB9\u5E72\u996D\u5B9E\u5F55",Q,it+ct+13);let Rt=e.get();m.textAlign="right",m.font="800 28px "+q,m.fillText("#"+String(Math.max(1,Rt.sessions)).padStart(3,"0"),Q+lt,it+ct+14);let St=ot+ut+24;m.fillStyle="#1B1715",m.fillRect(j+24,St,Z-48,3);let pt=e.getFavoriteFood(),yt=Qm[pt]||"\u560E\u629B\u8FA3\u8089\u672B",Dt=e.getTitle();m.textAlign="left",m.fillStyle="#1B1715",m.font="800 38px "+D,m.fillText("\u5DF2\u6295\u5582 "+Rt.bites+" \u53E3  \xB7  \u5149\u76D8 "+Rt.clears+" \u76D8",j+12,St+22),m.font="700 30px "+D,m.fillStyle="#4A413B",m.fillText("\u672C\u684C\u504F\u7231\uFF1A"+yt,j+12,St+74);let mt=Math.min(5,Math.max(3,2+Math.ceil(Rt.bites/8)+(Rt.clears>0?1:0))),ee=j+Z-178,Nt=St+88;for(let G=0;G<5;G++)m.fillStyle=G<mt?"#1B1715":"rgba(27, 23, 21, 0.22)",Zm(m,ee+G*36,Nt,14,6);let Pt=new Date,wt=Pt.getDate()+" "+Jm[Pt.getMonth()]+" "+String(Pt.getHours()).padStart(2,"0")+":"+String(Pt.getMinutes()).padStart(2,"0"),Tt=St+128;m.fillStyle="#1B1715",m.font="600 28px "+q,m.textAlign="left",m.fillText(wt+"  \xB7  "+Dt,j+12,Tt),m.textAlign="right",m.fillStyle="#D12419",m.font="700 28px "+q,m.fillText((Rt.totalSpent||0).toLocaleString()+" \u5976\u5E01",j+Z-12,Tt);let kt=Tt+42;m.fillStyle="rgba(27, 23, 21, 0.35)",m.fillRect(j+12,kt,Z-24,2);let Vt=kt+20;Km(m,j+8,Vt,Z-16,118,Rt.bites*31+Rt.clears*7+Pt.getDate()),m.save(),m.fillStyle="#1B1715",m.font="italic 800 26px "+D,m.textAlign="center",m.fillText("FEED NAIWA EVERYDAY",1080*.5,Vt+134),m.font="700 23px "+D,m.fillStyle="#4A413B",m.fillText("Pad Kra Pao \xB7 \u560E\u629B\u996D\u5582\u5976\u86D9",1080*.5,Vt+166),m.restore(),m.restore();let $t="PAD KRA PAO  \xB7  NAIWA STREET DINER";m.fillStyle="#FAF6EE",m.font="800 30px "+D,m.textAlign="center",m.textBaseline="top",m.fillText($t,1080*.5,z+gt+30);let w=m.measureText($t).width;m.fillRect((1080-w)*.5,z+gt+68,w,4);try{return k.toDataURL("image/jpeg",.9)}catch(G){return""}}function v(){h||(h=!0,g=document.activeElement,s.emit("loop:pause",!0),f=x(),o&&f&&(o.src=f),u("\u70B9\u51FB\u4E0B\u65B9\u4FDD\u5B58\uFF0C\u6216\u76F4\u63A5\u957F\u6309\u56FE\u7247\u5B58\u76F8\u518C"),c&&(c.classList.remove("is-saved"),c.textContent="\u4FDD\u5B58\u6218\u7EE9\u5361"),r&&r.classList.add("is-open"),c&&c.focus())}function p(){h&&(h=!1,r&&r.classList.remove("is-open"),s.emit("loop:pause",!1),g&&typeof g.focus=="function"&&g.focus(),g=null)}function d(T){let B=T.split(",");if(B.length<2)return null;let k=window.atob(B[1]),m=k.length,M=new Uint8Array(m);for(let D=0;D<m;D++)M[D]=k.charCodeAt(D);return new Blob([M],{type:"image/jpeg"})}function _(T,B){c&&(c.classList.add("is-saved"),c.textContent="\u4FDD\u5B58\u6210\u529F"),u(T||"\u6218\u7EE9\u5361\u4FDD\u5B58\u6210\u529F"),n.saveOk(),s.emit("hud:toast",{text:B||"\u6218\u7EE9\u5361\u4FDD\u5B58\u6210\u529F",duration:2600})}function y(){u("\u5F53\u524D\u5185\u7F6E\u6D4F\u89C8\u5668\u8BF7\u76F4\u63A5\u957F\u6309\u4E0A\u65B9\u56FE\u7247\u4FDD\u5B58"),s.emit("hud:toast",{text:"\u8BF7\u957F\u6309\u4E0A\u65B9\u6218\u7EE9\u5361\u56FE\u7247\u4FDD\u5B58\u5230\u76F8\u518C",duration:2800})}function E(T){if(!window.URL||typeof window.URL.createObjectURL!="function"){y();return}let B=window.URL.createObjectURL(T),k=document.createElement("a");k.href=B,k.download="PadKraPao-Naiwa-"+Date.now()+".jpg",k.style.display="none",document.body.appendChild(k),k.click(),document.body.removeChild(k),setTimeout(()=>{window.URL.revokeObjectURL(B)},8e3),_("\u5DF2\u4FDD\u5B58\u6218\u7EE9\u5361\uFF08\u5982\u5728\u5185\u7F6E\u6D4F\u89C8\u5668\u4E5F\u53EF\u957F\u6309\u56FE\u7247\uFF09","\u6218\u7EE9\u5361\u4FDD\u5B58\u6210\u529F")}function P(){try{let T=d(f);if(!T){y();return}let B=navigator.userAgent||"";if(/iPhone|iPad|iPod|MicroMessenger/i.test(B)&&navigator.canShare&&typeof File=="function"){let m=new File([T],"PadKraPao-Naiwa.jpg",{type:"image/jpeg"});if(navigator.canShare({files:[m]})){navigator.share({files:[m],title:"Pad Kra Pao \u6218\u7EE9\u5361"}).then(()=>{_("\u6218\u7EE9\u5361\u4FDD\u5B58\u6210\u529F","\u6218\u7EE9\u5361\u4FDD\u5B58\u6210\u529F")},M=>{M&&M.name==="AbortError"||E(T)});return}}E(T)}catch(T){y()}}function S(){if(n.unlock(),!!f){try{let T=window.xhs&&window.xhs.miniTool;if(T&&typeof T.saveImageToPhotosAlbum=="function"){let B=T.saveImageToPhotosAlbum({filePath:f,base64:f,success:()=>_("\u5DF2\u4FDD\u5B58\u5230\u7CFB\u7EDF\u76F8\u518C","\u6218\u7EE9\u5361\u5DF2\u4FDD\u5B58\u5230\u76F8\u518C"),fail:P});B&&typeof B.then=="function"&&B.then(()=>_("\u5DF2\u4FDD\u5B58\u5230\u7CFB\u7EDF\u76F8\u518C","\u6218\u7EE9\u5361\u5DF2\u4FDD\u5B58\u5230\u76F8\u518C"),P);return}}catch(T){}P()}}return l&&l.addEventListener("click",p),c&&c.addEventListener("click",S),r&&r.addEventListener("click",T=>{T.target===r&&p()}),s.on("card:open",v),{open:v,close:p,isOpen(){return h},getLastDataUrl(){return f}}}function Mc({rendererRig:i,rig:t,fx:e,audio:n,storage:s,fsm:r,card:a,bus:o}){let l=i.renderer.domElement,c=s.get().quality||"auto",u=0,f=0,h=60,g=!1,x=!1,v=!1;function p(_){c=_,_==="low"?(i.setDprCap(1),t.setLowQuality(!0),e.setLowQuality(!0)):_==="mid"?(i.setDprCap(1.25),t.setLowQuality(!1),e.setLowQuality(!1)):(i.setDprCap(1.5),t.setLowQuality(!1),e.setLowQuality(!1)),e.setDprScale(i.getDprCap()),s.get().quality=_,s.scheduleSave()}c==="low"||c==="mid"?p(c):e.setDprScale(i.getDprCap());function d(_){_<=0||(u++,f+=_,f>=2&&(h=u/f,u=0,f=0,h<30&&c!=="low"?p("low"):h<45&&c==="auto"&&p("mid")))}return document.addEventListener("visibilitychange",()=>{document.hidden?(x=!0,n.suspend(),s.flush()):(x=!1,n.resume(),o.emit("loop:resetClock"))}),l.addEventListener("webglcontextlost",_=>{_.preventDefault(),v=!0;let y=document.getElementById("poster"),E=document.getElementById("poster-status");E&&(E.textContent="\u8F7B\u70B9\u6062\u590D"),y&&(y.classList.remove("is-hidden"),y.style.display="flex")},!1),l.addEventListener("webglcontextrestored",()=>{v=!1,i.resize();let _=document.getElementById("poster");_&&_.classList.add("is-hidden"),o.emit("loop:resetClock")},!1),o.on("loop:pause",_=>{g=!!_,g||o.emit("loop:resetClock")}),window.__GAPAO_DEBUG__={getStats(){let _=i.renderer.info.render;return{calls:_.calls,triangles:_.triangles,fps:Math.round(h),quality:c,dpr:i.getDprCap(),state:r.getState(),domNodes:document.querySelectorAll("*").length,storage:s.get()}},testTrigger(_,y){return _==="openCard"?(a.open(),!0):_==="closeCard"?(a.close(),!0):r.testTrigger(_,y)}},{tickFps:d,isPaused(){return g||x||v}}}function Uo(){let i=document.getElementById("poster-status"),t=document.getElementById("poster");i&&(i.textContent="\u8F7B\u70B9\u91CD\u8BD5"),t&&t.addEventListener("click",()=>{window.location.reload()},{once:!0})}async function _c(){te.enabled=!1;let i=document.getElementById("stage");if(!i)return;let t=Ul(),e=Bl(),n=await e.load(),s,r;try{r=Fl(),s=Ol(i,r.meta?r.meta.camera:null)}catch(E){Uo();return}let a=jl(r,n.quality),o=nc(a,t),l=sc(a,t),c=rc(a.scene,t),u=ac(n.muted),f=lc(i,s,t),h=xc({rig:a,rendererRig:s,food:o,frog:l,fx:c,audio:u,storage:e,bus:t}),g=hc({rig:a,rendererRig:s,input:f,food:o,frog:l,fx:c,audio:u,storage:e,checkout:h,bus:t}),x=fc({storage:e,audio:u,bus:t}),v=Ac({rendererRig:s,rig:a,storage:e,audio:u,bus:t}),p=Mc({rendererRig:s,rig:a,fx:c,audio:u,storage:e,fsm:g,card:v,bus:t});x.initControls(),window.addEventListener("resize",s.resize),window.addEventListener("keydown",E=>{E.key==="Escape"&&(v.isOpen()?v.close():h.isOpen()?h.close():g.isCloseupActive()&&g.dismissCloseup())}),t.on("fsm:state",({state:E})=>{f.setLocked(E==="REFILL")});let d=performance.now(),_=!1;t.on("loop:resetClock",()=>{d=performance.now()});function y(E){if(window.requestAnimationFrame(y),p.isPaused())return;let P=(E-d)*.001;d=E;let S=Math.min(Math.max(P,.001),.033);if(s.update(S),g.update(S),o.update(S),l.update(S),c.update(S),h.update(S),p.tickFps(S),a.syncBills(),s.renderer.render(a.scene,s.camera),!_){_=!0;let T=document.getElementById("poster");T&&(T.classList.add("is-hidden"),setTimeout(()=>{T.parentNode&&T.classList.contains("is-hidden")&&(T.style.display="none")},260))}}window.requestAnimationFrame(y)}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",()=>{_c().catch(Uo)}):_c().catch(Uo);})();
