(()=>{var go="162";var uc=0,Io=1,fc=2;var rl=1,dc=2,rn=3,Ke=0,Re=1,ge=2,yn=0,An=1,Lo=2,Do=3,Vo=4,pc=5,Bn=100,mc=101,gc=102,Uo=103,No=104,xc=200,vc=201,yc=202,Ac=203,Pr=204,Ir=205,_c=206,Mc=207,Sc=208,Ec=209,wc=210,bc=211,Tc=212,Cc=213,Rc=214,Pc=0,Ic=1,Lc=2,ms=3,Dc=4,Vc=5,Uc=6,Nc=7,ol=0,Fc=1,Bc=2,_n=0,Oc=1,zc=2,kc=3,Hc=4,qc=5,Gc=6,Wc=7;var al=300,vi=301,yi=302,Lr=303,Dr=304,Fs=306,Vr=1e3,Ce=1001,Ur=1002,Se=1003,Fo=1004;var Ci=1005;var me=1006,Ks=1007;var zn=1008;var Mn=1009,Yc=1010,Xc=1011,xo=1012,ll=1013,xn=1014,on=1015,Ui=1016,cl=1017,hl=1018,kn=1020,Qc=1021,Xe=1023,Jc=1024,Zc=1025,Hn=1026,Ai=1027,Kc=1028,ul=1029,jc=1030,fl=1031,dl=1033,js=33776,$s=33777,tr=33778,er=33779,Bo=35840,Oo=35841,zo=35842,ko=35843,pl=36196,Ho=37492,qo=37496,Go=37808,Wo=37809,Yo=37810,Xo=37811,Qo=37812,Jo=37813,Zo=37814,Ko=37815,jo=37816,$o=37817,ta=37818,ea=37819,na=37820,ia=37821,nr=36492,sa=36494,ra=36495,$c=36283,oa=36284,aa=36285,la=36286;var gs=2300,xs=2301,ir=2302,ca=2400,ha=2401,ua=2402;var th=3200,eh=3201,nh=0,ih=1,Ze="",Be="srgb",wn="srgb-linear",vo="display-p3",Bs="display-p3-linear",vs="linear",ee="srgb",ys="rec709",As="p3";var Kn=7680;var fa=519,sh=512,rh=513,oh=514,ml=515,ah=516,lh=517,ch=518,hh=519,da=35044;var pa="300 es",Nr=1035,an=2e3,_s=2001,Sn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},ye=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var sr=Math.PI/180,Fr=180/Math.PI;function ki(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ye[n&255]+ye[n>>8&255]+ye[n>>16&255]+ye[n>>24&255]+"-"+ye[t&255]+ye[t>>8&255]+"-"+ye[t>>16&15|64]+ye[t>>24&255]+"-"+ye[e&63|128]+ye[e>>8&255]+"-"+ye[e>>16&255]+ye[e>>24&255]+ye[i&255]+ye[i>>8&255]+ye[i>>16&255]+ye[i>>24&255]).toLowerCase()}function Te(n,t,e){return Math.max(t,Math.min(e,n))}function uh(n,t){return(n%t+t)%t}function rr(n,t,e){return(1-e)*n+e*t}function ma(n){return(n&n-1)===0&&n!==0}function Br(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Ri(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function be(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var zt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Te(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Wt=class n{constructor(t,e,i,s,r,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],g=i[5],x=i[8],v=s[0],p=s[3],f=s[6],M=s[1],y=s[4],E=s[7],R=s[2],T=s[5],b=s[8];return r[0]=a*v+o*M+l*R,r[3]=a*p+o*y+l*T,r[6]=a*f+o*E+l*b,r[1]=c*v+h*M+u*R,r[4]=c*p+h*y+u*T,r[7]=c*f+h*E+u*b,r[2]=d*v+g*M+x*R,r[5]=d*p+g*y+x*T,r[8]=d*f+g*E+x*b,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,g=c*r-a*l,x=e*u+i*d+s*g;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/x;return t[0]=u*v,t[1]=(s*c-h*i)*v,t[2]=(o*i-s*a)*v,t[3]=d*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=g*v,t[7]=(i*l-c*e)*v,t[8]=(a*e-i*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(or.makeScale(t,e)),this}rotate(t){return this.premultiply(or.makeRotation(-t)),this}translate(t,e){return this.premultiply(or.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},or=new Wt;function gl(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Ms(n){return document.createElement(n)}function fh(){let n=Ms("canvas");return n.style.display="block",n}var ga={};function dh(n){n in ga||(ga[n]=!0,console.warn(n))}var xa=new Wt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),va=new Wt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Wi={[wn]:{transfer:vs,primaries:ys,toReference:n=>n,fromReference:n=>n},[Be]:{transfer:ee,primaries:ys,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[Bs]:{transfer:vs,primaries:As,toReference:n=>n.applyMatrix3(va),fromReference:n=>n.applyMatrix3(xa)},[vo]:{transfer:ee,primaries:As,toReference:n=>n.convertSRGBToLinear().applyMatrix3(va),fromReference:n=>n.applyMatrix3(xa).convertLinearToSRGB()}},ph=new Set([wn,Bs]),Kt={enabled:!0,_workingColorSpace:wn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!ph.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,t,e){if(this.enabled===!1||t===e||!t||!e)return n;let i=Wi[t].toReference,s=Wi[e].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,t){return this.convert(n,this._workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this._workingColorSpace)},getPrimaries:function(n){return Wi[n].primaries},getTransfer:function(n){return n===Ze?vs:Wi[n].transfer}};function gi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ar(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var jn,Ss=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{jn===void 0&&(jn=Ms("canvas")),jn.width=t.width,jn.height=t.height;let i=jn.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=jn}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ms("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=gi(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(gi(e[i]/255)*255):e[i]=gi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},mh=0,Es=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:mh++}),this.uuid=ki(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(lr(s[a].image)):r.push(lr(s[a]))}else r=lr(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function lr(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ss.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var gh=0,Pe=class n extends Sn{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Ce,s=Ce,r=me,a=zn,o=Xe,l=Mn,c=n.DEFAULT_ANISOTROPY,h=Ze){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gh++}),this.uuid=ki(),this.name="",this.source=new Es(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new zt(0,0),this.repeat=new zt(1,1),this.center=new zt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Wt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==al)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Vr:t.x=t.x-Math.floor(t.x);break;case Ce:t.x=t.x<0?0:1;break;case Ur:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Vr:t.y=t.y-Math.floor(t.y);break;case Ce:t.y=t.y<0?0:1;break;case Ur:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}};Pe.DEFAULT_IMAGE=null;Pe.DEFAULT_MAPPING=al;Pe.DEFAULT_ANISOTROPY=1;var xe=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],g=l[5],x=l[9],v=l[2],p=l[6],f=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(x-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(x+p)<.1&&Math.abs(c+g+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,E=(g+1)/2,R=(f+1)/2,T=(h+d)/4,b=(u+v)/4,V=(x+p)/4;return y>E&&y>R?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=T/i,r=b/i):E>R?E<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),i=T/s,r=V/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=b/r,s=V/r),this.set(i,s,r,e),this}let M=Math.sqrt((p-x)*(p-x)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(p-x)/M,this.y=(u-v)/M,this.z=(d-h)/M,this.w=Math.acos((c+g+f-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Or=class extends Sn{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new xe(0,0,t,e),this.scissorTest=!1,this.viewport=new xe(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:me,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0,count:1},i);let r=new Pe(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Es(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ln=class extends Or{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ws=class extends Pe{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Se,this.minFilter=Se,this.wrapR=Ce,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var zr=class extends Pe{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Se,this.minFilter=Se,this.wrapR=Ce,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var En=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[a+0],g=r[a+1],x=r[a+2],v=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=g,t[e+2]=x,t[e+3]=v;return}if(u!==v||l!==d||c!==g||h!==x){let p=1-o,f=l*d+c*g+h*x+u*v,M=f>=0?1:-1,y=1-f*f;if(y>Number.EPSILON){let R=Math.sqrt(y),T=Math.atan2(R,f*M);p=Math.sin(p*T)/R,o=Math.sin(o*T)/R}let E=o*M;if(l=l*p+d*E,c=c*p+g*E,h=h*p+x*E,u=u*p+v*E,p===1-o){let R=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=R,c*=R,h*=R,u*=R}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],d=r[a+1],g=r[a+2],x=r[a+3];return t[e]=o*x+h*u+l*g-c*d,t[e+1]=l*x+h*d+c*u-o*g,t[e+2]=c*x+h*g+o*d-l*u,t[e+3]=h*x-o*u-l*d-c*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),d=l(i/2),g=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*g*x,this._y=c*g*u-d*h*x,this._z=c*h*x+d*g*u,this._w=c*h*u-d*g*x;break;case"YXZ":this._x=d*h*u+c*g*x,this._y=c*g*u-d*h*x,this._z=c*h*x-d*g*u,this._w=c*h*u+d*g*x;break;case"ZXY":this._x=d*h*u-c*g*x,this._y=c*g*u+d*h*x,this._z=c*h*x+d*g*u,this._w=c*h*u-d*g*x;break;case"ZYX":this._x=d*h*u-c*g*x,this._y=c*g*u+d*h*x,this._z=c*h*x-d*g*u,this._w=c*h*u+d*g*x;break;case"YZX":this._x=d*h*u+c*g*x,this._y=c*g*u+d*h*x,this._z=c*h*x-d*g*u,this._w=c*h*u-d*g*x;break;case"XZY":this._x=d*h*u-c*g*x,this._y=c*g*u-d*h*x,this._z=c*h*x+d*g*u,this._w=c*h*u+d*g*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+o+u;if(d>0){let g=.5/Math.sqrt(d+1);this._w=.25/g,this._x=(h-l)*g,this._y=(r-c)*g,this._z=(a-s)*g}else if(i>o&&i>u){let g=2*Math.sqrt(1+i-o-u);this._w=(h-l)/g,this._x=.25*g,this._y=(s+a)/g,this._z=(r+c)/g}else if(o>u){let g=2*Math.sqrt(1+o-i-u);this._w=(r-c)/g,this._x=(s+a)/g,this._y=.25*g,this._z=(l+h)/g}else{let g=2*Math.sqrt(1+u-i-o);this._w=(a-s)/g,this._x=(r+c)/g,this._y=(l+h)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Te(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let g=1-e;return this._w=g*a+e*this._w,this._x=g*i+e*this._x,this._y=g*s+e*this._y,this._z=g*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ya.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ya.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return cr.copy(this).projectOnVector(t),this.sub(cr)}reflect(t){return this.sub(cr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Te(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},cr=new N,ya=new En,qn=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(qe.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(qe.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=qe.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,qe):qe.fromBufferAttribute(r,a),qe.applyMatrix4(t.matrixWorld),this.expandByPoint(qe);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Yi.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Yi.copy(i.boundingBox)),Yi.applyMatrix4(t.matrixWorld),this.union(Yi)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,qe),qe.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Pi),Xi.subVectors(this.max,Pi),$n.subVectors(t.a,Pi),ti.subVectors(t.b,Pi),ei.subVectors(t.c,Pi),un.subVectors(ti,$n),fn.subVectors(ei,ti),In.subVectors($n,ei);let e=[0,-un.z,un.y,0,-fn.z,fn.y,0,-In.z,In.y,un.z,0,-un.x,fn.z,0,-fn.x,In.z,0,-In.x,-un.y,un.x,0,-fn.y,fn.x,0,-In.y,In.x,0];return!hr(e,$n,ti,ei,Xi)||(e=[1,0,0,0,1,0,0,0,1],!hr(e,$n,ti,ei,Xi))?!1:(Qi.crossVectors(un,fn),e=[Qi.x,Qi.y,Qi.z],hr(e,$n,ti,ei,Xi))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,qe).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(qe).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:($e[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),$e[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),$e[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),$e[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),$e[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),$e[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),$e[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),$e[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints($e),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},$e=[new N,new N,new N,new N,new N,new N,new N,new N],qe=new N,Yi=new qn,$n=new N,ti=new N,ei=new N,un=new N,fn=new N,In=new N,Pi=new N,Xi=new N,Qi=new N,Ln=new N;function hr(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Ln.fromArray(n,r);let o=s.x*Math.abs(Ln.x)+s.y*Math.abs(Ln.y)+s.z*Math.abs(Ln.z),l=t.dot(Ln),c=e.dot(Ln),h=i.dot(Ln);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var xh=new qn,Ii=new N,ur=new N,_i=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):xh.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ii.subVectors(t,this.center);let e=Ii.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Ii,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ur.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ii.copy(t.center).add(ur)),this.expandByPoint(Ii.copy(t.center).sub(ur))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},tn=new N,fr=new N,Ji=new N,dn=new N,dr=new N,Zi=new N,pr=new N,Ni=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,tn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=tn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(tn.copy(this.origin).addScaledVector(this.direction,e),tn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){fr.copy(t).add(e).multiplyScalar(.5),Ji.copy(e).sub(t).normalize(),dn.copy(this.origin).sub(fr);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ji),o=dn.dot(this.direction),l=-dn.dot(Ji),c=dn.lengthSq(),h=Math.abs(1-a*a),u,d,g,x;if(h>0)if(u=a*l-o,d=a*o-l,x=r*h,u>=0)if(d>=-x)if(d<=x){let v=1/h;u*=v,d*=v,g=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),g=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),g=-u*u+d*(d+2*l)+c;else d<=-x?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),g=-u*u+d*(d+2*l)+c):d<=x?(u=0,d=Math.min(Math.max(-r,-l),r),g=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),g=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),g=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(fr).addScaledVector(Ji,d),g}intersectSphere(t,e){tn.subVectors(t.center,this.origin);let i=tn.dot(this.direction),s=tn.dot(tn)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,tn)!==null}intersectTriangle(t,e,i,s,r){dr.subVectors(e,t),Zi.subVectors(i,t),pr.crossVectors(dr,Zi);let a=this.direction.dot(pr),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;dn.subVectors(this.origin,t);let l=o*this.direction.dot(Zi.crossVectors(dn,Zi));if(l<0)return null;let c=o*this.direction.dot(dr.cross(dn));if(c<0||l+c>a)return null;let h=-o*dn.dot(pr);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},he=class n{constructor(t,e,i,s,r,a,o,l,c,h,u,d,g,x,v,p){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,u,d,g,x,v,p)}set(t,e,i,s,r,a,o,l,c,h,u,d,g,x,v,p){let f=this.elements;return f[0]=t,f[4]=e,f[8]=i,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=d,f[3]=g,f[7]=x,f[11]=v,f[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/ni.setFromMatrixColumn(t,0).length(),r=1/ni.setFromMatrixColumn(t,1).length(),a=1/ni.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,g=a*u,x=o*h,v=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=g+x*c,e[5]=d-v*c,e[9]=-o*l,e[2]=v-d*c,e[6]=x+g*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,g=l*u,x=c*h,v=c*u;e[0]=d+v*o,e[4]=x*o-g,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=g*o-x,e[6]=v+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,g=l*u,x=c*h,v=c*u;e[0]=d-v*o,e[4]=-a*u,e[8]=x+g*o,e[1]=g+x*o,e[5]=a*h,e[9]=v-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,g=a*u,x=o*h,v=o*u;e[0]=l*h,e[4]=x*c-g,e[8]=d*c+v,e[1]=l*u,e[5]=v*c+d,e[9]=g*c-x,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,g=a*c,x=o*l,v=o*c;e[0]=l*h,e[4]=v-d*u,e[8]=x*u+g,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=g*u+x,e[10]=d-v*u}else if(t.order==="XZY"){let d=a*l,g=a*c,x=o*l,v=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+v,e[5]=a*h,e[9]=g*u-x,e[2]=x*u-g,e[6]=o*h,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(vh,t,yh)}lookAt(t,e,i){let s=this.elements;return Ve.subVectors(t,e),Ve.lengthSq()===0&&(Ve.z=1),Ve.normalize(),pn.crossVectors(i,Ve),pn.lengthSq()===0&&(Math.abs(i.z)===1?Ve.x+=1e-4:Ve.z+=1e-4,Ve.normalize(),pn.crossVectors(i,Ve)),pn.normalize(),Ki.crossVectors(Ve,pn),s[0]=pn.x,s[4]=Ki.x,s[8]=Ve.x,s[1]=pn.y,s[5]=Ki.y,s[9]=Ve.y,s[2]=pn.z,s[6]=Ki.z,s[10]=Ve.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],g=i[13],x=i[2],v=i[6],p=i[10],f=i[14],M=i[3],y=i[7],E=i[11],R=i[15],T=s[0],b=s[4],V=s[8],W=s[12],m=s[1],A=s[5],H=s[9],P=s[13],S=s[2],F=s[6],I=s[10],D=s[14],B=s[3],U=s[7],K=s[11],it=s[15];return r[0]=a*T+o*m+l*S+c*B,r[4]=a*b+o*A+l*F+c*U,r[8]=a*V+o*H+l*I+c*K,r[12]=a*W+o*P+l*D+c*it,r[1]=h*T+u*m+d*S+g*B,r[5]=h*b+u*A+d*F+g*U,r[9]=h*V+u*H+d*I+g*K,r[13]=h*W+u*P+d*D+g*it,r[2]=x*T+v*m+p*S+f*B,r[6]=x*b+v*A+p*F+f*U,r[10]=x*V+v*H+p*I+f*K,r[14]=x*W+v*P+p*D+f*it,r[3]=M*T+y*m+E*S+R*B,r[7]=M*b+y*A+E*F+R*U,r[11]=M*V+y*H+E*I+R*K,r[15]=M*W+y*P+E*D+R*it,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],g=t[14],x=t[3],v=t[7],p=t[11],f=t[15];return x*(+r*l*u-s*c*u-r*o*d+i*c*d+s*o*g-i*l*g)+v*(+e*l*g-e*c*d+r*a*d-s*a*g+s*c*h-r*l*h)+p*(+e*c*u-e*o*g-r*a*u+i*a*g+r*o*h-i*c*h)+f*(-s*o*h-e*l*u+e*o*d+s*a*u-i*a*d+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],g=t[11],x=t[12],v=t[13],p=t[14],f=t[15],M=u*p*c-v*d*c+v*l*g-o*p*g-u*l*f+o*d*f,y=x*d*c-h*p*c-x*l*g+a*p*g+h*l*f-a*d*f,E=h*v*c-x*u*c+x*o*g-a*v*g-h*o*f+a*u*f,R=x*u*l-h*v*l-x*o*d+a*v*d+h*o*p-a*u*p,T=e*M+i*y+s*E+r*R;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let b=1/T;return t[0]=M*b,t[1]=(v*d*r-u*p*r-v*s*g+i*p*g+u*s*f-i*d*f)*b,t[2]=(o*p*r-v*l*r+v*s*c-i*p*c-o*s*f+i*l*f)*b,t[3]=(u*l*r-o*d*r-u*s*c+i*d*c+o*s*g-i*l*g)*b,t[4]=y*b,t[5]=(h*p*r-x*d*r+x*s*g-e*p*g-h*s*f+e*d*f)*b,t[6]=(x*l*r-a*p*r-x*s*c+e*p*c+a*s*f-e*l*f)*b,t[7]=(a*d*r-h*l*r+h*s*c-e*d*c-a*s*g+e*l*g)*b,t[8]=E*b,t[9]=(x*u*r-h*v*r-x*i*g+e*v*g+h*i*f-e*u*f)*b,t[10]=(a*v*r-x*o*r+x*i*c-e*v*c-a*i*f+e*o*f)*b,t[11]=(h*o*r-a*u*r-h*i*c+e*u*c+a*i*g-e*o*g)*b,t[12]=R*b,t[13]=(h*v*s-x*u*s+x*i*d-e*v*d-h*i*p+e*u*p)*b,t[14]=(x*o*s-a*v*s-x*i*l+e*v*l+a*i*p-e*o*p)*b,t[15]=(a*u*s-h*o*s+h*i*l-e*u*l-a*i*d+e*o*d)*b,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,g=r*h,x=r*u,v=a*h,p=a*u,f=o*u,M=l*c,y=l*h,E=l*u,R=i.x,T=i.y,b=i.z;return s[0]=(1-(v+f))*R,s[1]=(g+E)*R,s[2]=(x-y)*R,s[3]=0,s[4]=(g-E)*T,s[5]=(1-(d+f))*T,s[6]=(p+M)*T,s[7]=0,s[8]=(x+y)*b,s[9]=(p-M)*b,s[10]=(1-(d+v))*b,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=ni.set(s[0],s[1],s[2]).length(),a=ni.set(s[4],s[5],s[6]).length(),o=ni.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Ge.copy(this);let c=1/r,h=1/a,u=1/o;return Ge.elements[0]*=c,Ge.elements[1]*=c,Ge.elements[2]*=c,Ge.elements[4]*=h,Ge.elements[5]*=h,Ge.elements[6]*=h,Ge.elements[8]*=u,Ge.elements[9]*=u,Ge.elements[10]*=u,e.setFromRotationMatrix(Ge),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=an){let l=this.elements,c=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),d=(i+s)/(i-s),g,x;if(o===an)g=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===_s)g=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=an){let l=this.elements,c=1/(e-t),h=1/(i-s),u=1/(a-r),d=(e+t)*c,g=(i+s)*h,x,v;if(o===an)x=(a+r)*u,v=-2*u;else if(o===_s)x=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-g,l[2]=0,l[6]=0,l[10]=v,l[14]=-x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},ni=new N,Ge=new he,vh=new N(0,0,0),yh=new N(1,1,1),pn=new N,Ki=new N,Ve=new N,Aa=new he,_a=new En,cn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],g=s[10];switch(e){case"XYZ":this._y=Math.asin(Te(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,g),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Te(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,g),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Te(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,g),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Te(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,g),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Te(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,g));break;case"XZY":this._z=Math.asin(-Te(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,g),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Aa.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Aa,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return _a.setFromEuler(this),this.setFromQuaternion(_a,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};cn.DEFAULT_ORDER="XYZ";var Fi=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ah=0,Ma=new N,ii=new En,en=new he,ji=new N,Li=new N,_h=new N,Mh=new En,Sa=new N(1,0,0),Ea=new N(0,1,0),wa=new N(0,0,1),Sh={type:"added"},Eh={type:"removed"},mr={type:"childadded",child:null},gr={type:"childremoved",child:null},ze=class n extends Sn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ah++}),this.uuid=ki(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new N,e=new cn,i=new En,s=new N(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new he},normalMatrix:{value:new Wt}}),this.matrix=new he,this.matrixWorld=new he,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fi,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ii.setFromAxisAngle(t,e),this.quaternion.multiply(ii),this}rotateOnWorldAxis(t,e){return ii.setFromAxisAngle(t,e),this.quaternion.premultiply(ii),this}rotateX(t){return this.rotateOnAxis(Sa,t)}rotateY(t){return this.rotateOnAxis(Ea,t)}rotateZ(t){return this.rotateOnAxis(wa,t)}translateOnAxis(t,e){return Ma.copy(t).applyQuaternion(this.quaternion),this.position.add(Ma.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Sa,t)}translateY(t){return this.translateOnAxis(Ea,t)}translateZ(t){return this.translateOnAxis(wa,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(en.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ji.copy(t):ji.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Li.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?en.lookAt(Li,ji,this.up):en.lookAt(ji,Li,this.up),this.quaternion.setFromRotationMatrix(en),s&&(en.extractRotation(s.matrixWorld),ii.setFromRotationMatrix(en),this.quaternion.premultiply(ii.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(Sh),mr.child=t,this.dispatchEvent(mr),mr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Eh),gr.child=t,this.dispatchEvent(gr),gr.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),en.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),en.multiply(t.parent.matrixWorld)),t.applyMatrix4(en),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Li,t,_h),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Li,Mh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++){let r=e[i];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++){let o=s[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),g=a(t.animations),x=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),g.length>0&&(i.animations=g),x.length>0&&(i.nodes=x)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};ze.DEFAULT_UP=new N(0,1,0);ze.DEFAULT_MATRIX_AUTO_UPDATE=!0;ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var We=new N,nn=new N,xr=new N,sn=new N,si=new N,ri=new N,ba=new N,vr=new N,yr=new N,Ar=new N,di=class n{constructor(t=new N,e=new N,i=new N){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),We.subVectors(t,e),s.cross(We);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){We.subVectors(s,e),nn.subVectors(i,e),xr.subVectors(t,e);let a=We.dot(We),o=We.dot(nn),l=We.dot(xr),c=nn.dot(nn),h=nn.dot(xr),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,g=(c*l-o*h)*d,x=(a*h-o*l)*d;return r.set(1-g-x,x,g)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,sn)===null?!1:sn.x>=0&&sn.y>=0&&sn.x+sn.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,sn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,sn.x),l.addScaledVector(a,sn.y),l.addScaledVector(o,sn.z),l)}static isFrontFacing(t,e,i,s){return We.subVectors(i,e),nn.subVectors(t,e),We.cross(nn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return We.subVectors(this.c,this.b),nn.subVectors(this.a,this.b),We.cross(nn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;si.subVectors(s,i),ri.subVectors(r,i),vr.subVectors(t,i);let l=si.dot(vr),c=ri.dot(vr);if(l<=0&&c<=0)return e.copy(i);yr.subVectors(t,s);let h=si.dot(yr),u=ri.dot(yr);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(i).addScaledVector(si,a);Ar.subVectors(t,r);let g=si.dot(Ar),x=ri.dot(Ar);if(x>=0&&g<=x)return e.copy(r);let v=g*c-l*x;if(v<=0&&c>=0&&x<=0)return o=c/(c-x),e.copy(i).addScaledVector(ri,o);let p=h*x-g*u;if(p<=0&&u-h>=0&&g-x>=0)return ba.subVectors(r,s),o=(u-h)/(u-h+(g-x)),e.copy(s).addScaledVector(ba,o);let f=1/(p+v+d);return a=v*f,o=d*f,e.copy(i).addScaledVector(si,a).addScaledVector(ri,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},xl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mn={h:0,s:0,l:0},$i={h:0,s:0,l:0};function _r(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Ft=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Be){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Kt.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=Kt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Kt.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=Kt.workingColorSpace){if(t=uh(t,1),e=Te(e,0,1),i=Te(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=_r(a,r,t+1/3),this.g=_r(a,r,t),this.b=_r(a,r,t-1/3)}return Kt.toWorkingColorSpace(this,s),this}setStyle(t,e=Be){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Be){let i=xl[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=gi(t.r),this.g=gi(t.g),this.b=gi(t.b),this}copyLinearToSRGB(t){return this.r=ar(t.r),this.g=ar(t.g),this.b=ar(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Be){return Kt.fromWorkingColorSpace(Ae.copy(this),t),Math.round(Te(Ae.r*255,0,255))*65536+Math.round(Te(Ae.g*255,0,255))*256+Math.round(Te(Ae.b*255,0,255))}getHexString(t=Be){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Kt.workingColorSpace){Kt.fromWorkingColorSpace(Ae.copy(this),e);let i=Ae.r,s=Ae.g,r=Ae.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Kt.workingColorSpace){return Kt.fromWorkingColorSpace(Ae.copy(this),e),t.r=Ae.r,t.g=Ae.g,t.b=Ae.b,t}getStyle(t=Be){Kt.fromWorkingColorSpace(Ae.copy(this),t);let e=Ae.r,i=Ae.g,s=Ae.b;return t!==Be?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(mn),this.setHSL(mn.h+t,mn.s+e,mn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(mn),t.getHSL($i);let i=rr(mn.h,$i.h,e),s=rr(mn.s,$i.s,e),r=rr(mn.l,$i.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ae=new Ft;Ft.NAMES=xl;var wh=0,Gn=class extends Sn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wh++}),this.uuid=ki(),this.name="",this.type="Material",this.blending=An,this.side=Ke,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Pr,this.blendDst=Ir,this.blendEquation=Bn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ft(0,0,0),this.blendAlpha=0,this.depthFunc=ms,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=fa,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Kn,this.stencilZFail=Kn,this.stencilZPass=Kn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==An&&(i.blending=this.blending),this.side!==Ke&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Pr&&(i.blendSrc=this.blendSrc),this.blendDst!==Ir&&(i.blendDst=this.blendDst),this.blendEquation!==Bn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ms&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==fa&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Kn&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Kn&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Kn&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},bs=class extends Gn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.combine=ol,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var ce=new N,ts=new zt,Jt=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=da,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=on,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return dh("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ts.fromBufferAttribute(this,e),ts.applyMatrix3(t),this.setXY(e,ts.x,ts.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)ce.fromBufferAttribute(this,e),ce.applyMatrix3(t),this.setXYZ(e,ce.x,ce.y,ce.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)ce.fromBufferAttribute(this,e),ce.applyMatrix4(t),this.setXYZ(e,ce.x,ce.y,ce.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ce.fromBufferAttribute(this,e),ce.applyNormalMatrix(t),this.setXYZ(e,ce.x,ce.y,ce.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ce.fromBufferAttribute(this,e),ce.transformDirection(t),this.setXYZ(e,ce.x,ce.y,ce.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Ri(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=be(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ri(e,this.array)),e}setX(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ri(e,this.array)),e}setY(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ri(e,this.array)),e}setZ(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ri(e,this.array)),e}setW(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=be(e,this.array),i=be(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=be(e,this.array),i=be(i,this.array),s=be(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=be(e,this.array),i=be(i,this.array),s=be(s,this.array),r=be(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==da&&(t.usage=this.usage),t}};var Ts=class extends Jt{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Cs=class extends Jt{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Oe=class extends Jt{constructor(t,e,i){super(new Float32Array(t),e,i)}},bh=0,Fe=new he,Mr=new ze,oi=new N,Ue=new qn,Di=new qn,pe=new N,$t=class n extends Sn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bh++}),this.uuid=ki(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(gl(t)?Cs:Ts)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Wt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Fe.makeRotationFromQuaternion(t),this.applyMatrix4(Fe),this}rotateX(t){return Fe.makeRotationX(t),this.applyMatrix4(Fe),this}rotateY(t){return Fe.makeRotationY(t),this.applyMatrix4(Fe),this}rotateZ(t){return Fe.makeRotationZ(t),this.applyMatrix4(Fe),this}translate(t,e,i){return Fe.makeTranslation(t,e,i),this.applyMatrix4(Fe),this}scale(t,e,i){return Fe.makeScale(t,e,i),this.applyMatrix4(Fe),this}lookAt(t){return Mr.lookAt(t),Mr.updateMatrix(),this.applyMatrix4(Mr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(oi).negate(),this.translate(oi.x,oi.y,oi.z),this}setFromPoints(t){let e=[];for(let i=0,s=t.length;i<s;i++){let r=t[i];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Oe(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Ue.setFromBufferAttribute(r),this.morphTargetsRelative?(pe.addVectors(this.boundingBox.min,Ue.min),this.boundingBox.expandByPoint(pe),pe.addVectors(this.boundingBox.max,Ue.max),this.boundingBox.expandByPoint(pe)):(this.boundingBox.expandByPoint(Ue.min),this.boundingBox.expandByPoint(Ue.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _i);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let i=this.boundingSphere.center;if(Ue.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Di.setFromBufferAttribute(o),this.morphTargetsRelative?(pe.addVectors(Ue.min,Di.min),Ue.expandByPoint(pe),pe.addVectors(Ue.max,Di.max),Ue.expandByPoint(pe)):(Ue.expandByPoint(Di.min),Ue.expandByPoint(Di.max))}Ue.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)pe.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(pe));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)pe.fromBufferAttribute(o,c),l&&(oi.fromBufferAttribute(t,c),pe.add(oi)),s=Math.max(s,i.distanceToSquared(pe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Jt(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let V=0;V<i.count;V++)o[V]=new N,l[V]=new N;let c=new N,h=new N,u=new N,d=new zt,g=new zt,x=new zt,v=new N,p=new N;function f(V,W,m){c.fromBufferAttribute(i,V),h.fromBufferAttribute(i,W),u.fromBufferAttribute(i,m),d.fromBufferAttribute(r,V),g.fromBufferAttribute(r,W),x.fromBufferAttribute(r,m),h.sub(c),u.sub(c),g.sub(d),x.sub(d);let A=1/(g.x*x.y-x.x*g.y);isFinite(A)&&(v.copy(h).multiplyScalar(x.y).addScaledVector(u,-g.y).multiplyScalar(A),p.copy(u).multiplyScalar(g.x).addScaledVector(h,-x.x).multiplyScalar(A),o[V].add(v),o[W].add(v),o[m].add(v),l[V].add(p),l[W].add(p),l[m].add(p))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let V=0,W=M.length;V<W;++V){let m=M[V],A=m.start,H=m.count;for(let P=A,S=A+H;P<S;P+=3)f(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let y=new N,E=new N,R=new N,T=new N;function b(V){R.fromBufferAttribute(s,V),T.copy(R);let W=o[V];y.copy(W),y.sub(R.multiplyScalar(R.dot(W))).normalize(),E.crossVectors(T,W);let A=E.dot(l[V])<0?-1:1;a.setXYZW(V,y.x,y.y,y.z,A)}for(let V=0,W=M.length;V<W;++V){let m=M[V],A=m.start,H=m.count;for(let P=A,S=A+H;P<S;P+=3)b(t.getX(P+0)),b(t.getX(P+1)),b(t.getX(P+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Jt(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,g=i.count;d<g;d++)i.setXYZ(d,0,0,0);let s=new N,r=new N,a=new N,o=new N,l=new N,c=new N,h=new N,u=new N;if(t)for(let d=0,g=t.count;d<g;d+=3){let x=t.getX(d+0),v=t.getX(d+1),p=t.getX(d+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,p),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,x),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,p),o.add(h),l.add(h),c.add(h),i.setXYZ(x,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,g=e.count;d<g;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)pe.fromBufferAttribute(t,e),pe.normalize(),t.setXYZ(e,pe.x,pe.y,pe.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),g=0,x=0;for(let v=0,p=l.length;v<p;v++){o.isInterleavedBufferAttribute?g=l[v]*o.data.stride+o.offset:g=l[v]*h;for(let f=0;f<h;f++)d[x++]=c[g++]}return new Jt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],g=t(d,i);l.push(g)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let g=c[u];h.push(g.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,g=u.length;d<g;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ta=new he,Dn=new Ni,es=new _i,Ca=new N,ai=new N,li=new N,ci=new N,Sr=new N,ns=new N,is=new zt,ss=new zt,rs=new zt,Ra=new N,Pa=new N,Ia=new N,os=new N,as=new N,jt=class extends ze{constructor(t=new $t,e=new bs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){ns.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Sr.fromBufferAttribute(u,t),a?ns.addScaledVector(Sr,h):ns.addScaledVector(Sr.sub(e),h))}e.add(ns)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),es.copy(i.boundingSphere),es.applyMatrix4(r),Dn.copy(t.ray).recast(t.near),!(es.containsPoint(Dn.origin)===!1&&(Dn.intersectSphere(es,Ca)===null||Dn.origin.distanceToSquared(Ca)>(t.far-t.near)**2))&&(Ta.copy(r).invert(),Dn.copy(t.ray).applyMatrix4(Ta),!(i.boundingBox!==null&&Dn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Dn)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,g=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,v=d.length;x<v;x++){let p=d[x],f=a[p.materialIndex],M=Math.max(p.start,g.start),y=Math.min(o.count,Math.min(p.start+p.count,g.start+g.count));for(let E=M,R=y;E<R;E+=3){let T=o.getX(E),b=o.getX(E+1),V=o.getX(E+2);s=ls(this,f,t,i,c,h,u,T,b,V),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let x=Math.max(0,g.start),v=Math.min(o.count,g.start+g.count);for(let p=x,f=v;p<f;p+=3){let M=o.getX(p),y=o.getX(p+1),E=o.getX(p+2);s=ls(this,a,t,i,c,h,u,M,y,E),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,v=d.length;x<v;x++){let p=d[x],f=a[p.materialIndex],M=Math.max(p.start,g.start),y=Math.min(l.count,Math.min(p.start+p.count,g.start+g.count));for(let E=M,R=y;E<R;E+=3){let T=E,b=E+1,V=E+2;s=ls(this,f,t,i,c,h,u,T,b,V),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let x=Math.max(0,g.start),v=Math.min(l.count,g.start+g.count);for(let p=x,f=v;p<f;p+=3){let M=p,y=p+1,E=p+2;s=ls(this,a,t,i,c,h,u,M,y,E),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Th(n,t,e,i,s,r,a,o){let l;if(t.side===Re?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===Ke,o),l===null)return null;as.copy(o),as.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(as);return c<e.near||c>e.far?null:{distance:c,point:as.clone(),object:n}}function ls(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,ai),n.getVertexPosition(l,li),n.getVertexPosition(c,ci);let h=Th(n,t,e,i,ai,li,ci,os);if(h){s&&(is.fromBufferAttribute(s,o),ss.fromBufferAttribute(s,l),rs.fromBufferAttribute(s,c),h.uv=di.getInterpolation(os,ai,li,ci,is,ss,rs,new zt)),r&&(is.fromBufferAttribute(r,o),ss.fromBufferAttribute(r,l),rs.fromBufferAttribute(r,c),h.uv1=di.getInterpolation(os,ai,li,ci,is,ss,rs,new zt)),a&&(Ra.fromBufferAttribute(a,o),Pa.fromBufferAttribute(a,l),Ia.fromBufferAttribute(a,c),h.normal=di.getInterpolation(os,ai,li,ci,Ra,Pa,Ia,new N),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new N,materialIndex:0};di.getNormal(ai,li,ci,u.normal),h.face=u}return h}var Wn=class n extends $t{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,g=0;x("z","y","x",-1,-1,i,e,t,a,r,0),x("z","y","x",1,-1,i,e,-t,a,r,1),x("x","z","y",1,1,t,i,e,s,a,2),x("x","z","y",1,-1,t,i,-e,s,a,3),x("x","y","z",1,-1,t,e,i,s,r,4),x("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Oe(c,3)),this.setAttribute("normal",new Oe(h,3)),this.setAttribute("uv",new Oe(u,2));function x(v,p,f,M,y,E,R,T,b,V,W){let m=E/b,A=R/V,H=E/2,P=R/2,S=T/2,F=b+1,I=V+1,D=0,B=0,U=new N;for(let K=0;K<I;K++){let it=K*A-P;for(let rt=0;rt<F;rt++){let vt=rt*m-H;U[v]=vt*M,U[p]=it*y,U[f]=S,c.push(U.x,U.y,U.z),U[v]=0,U[p]=0,U[f]=T>0?1:-1,h.push(U.x,U.y,U.z),u.push(rt/b),u.push(1-K/V),D+=1}}for(let K=0;K<V;K++)for(let it=0;it<b;it++){let rt=d+it+F*K,vt=d+it+F*(K+1),G=d+(it+1)+F*(K+1),q=d+(it+1)+F*K;l.push(rt,vt,q),l.push(vt,G,q),B+=6}o.addGroup(g,B,W),g+=B,d+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Mi(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Me(n){let t={};for(let e=0;e<n.length;e++){let i=Mi(n[e]);for(let s in i)t[s]=i[s]}return t}function Ch(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function vl(n){return n.getRenderTarget()===null?n.outputColorSpace:Kt.workingColorSpace}var Rh={clone:Mi,merge:Me},Ph=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ih=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,re=class extends Gn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ph,this.fragmentShader=Ih,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Mi(t.uniforms),this.uniformsGroups=Ch(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Rs=class extends ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new he,this.projectionMatrix=new he,this.projectionMatrixInverse=new he,this.coordinateSystem=an}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},gn=new N,La=new zt,Da=new zt,Ee=class extends Rs{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Fr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(sr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Fr*2*Math.atan(Math.tan(sr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){gn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(gn.x,gn.y).multiplyScalar(-t/gn.z),gn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(gn.x,gn.y).multiplyScalar(-t/gn.z)}getViewSize(t,e){return this.getViewBounds(t,La,Da),e.subVectors(Da,La)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(sr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},hi=-90,ui=1,kr=class extends ze{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ee(hi,ui,t,e);s.layers=this.layers,this.add(s);let r=new Ee(hi,ui,t,e);r.layers=this.layers,this.add(r);let a=new Ee(hi,ui,t,e);a.layers=this.layers,this.add(a);let o=new Ee(hi,ui,t,e);o.layers=this.layers,this.add(o);let l=new Ee(hi,ui,t,e);l.layers=this.layers,this.add(l);let c=new Ee(hi,ui,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===an)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===_s)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,d,g),t.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},Ps=class extends Pe{constructor(t,e,i,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:vi,super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Hr=class extends ln{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Ps(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:me}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Wn(5,5,5),r=new re({name:"CubemapFromEquirect",uniforms:Mi(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Re,blending:yn});r.uniforms.tEquirect.value=e;let a=new jt(s,r),o=e.minFilter;return e.minFilter===zn&&(e.minFilter=me),new kr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Er=new N,Lh=new N,Dh=new Wt,Ye=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Er.subVectors(i,e).cross(Lh.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Er),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Dh.getNormalMatrix(t),s=this.coplanarPoint(Er).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Vn=new _i,cs=new N,Is=class{constructor(t=new Ye,e=new Ye,i=new Ye,s=new Ye,r=new Ye,a=new Ye){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=an){let i=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],g=s[8],x=s[9],v=s[10],p=s[11],f=s[12],M=s[13],y=s[14],E=s[15];if(i[0].setComponents(l-r,d-c,p-g,E-f).normalize(),i[1].setComponents(l+r,d+c,p+g,E+f).normalize(),i[2].setComponents(l+a,d+h,p+x,E+M).normalize(),i[3].setComponents(l-a,d-h,p-x,E-M).normalize(),i[4].setComponents(l-o,d-u,p-v,E-y).normalize(),e===an)i[5].setComponents(l+o,d+u,p+v,E+y).normalize();else if(e===_s)i[5].setComponents(o,u,v,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Vn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Vn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Vn)}intersectsSprite(t){return Vn.center.set(0,0,0),Vn.radius=.7071067811865476,Vn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Vn)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(cs.x=s.normal.x>0?t.max.x:t.min.x,cs.y=s.normal.y>0?t.max.y:t.min.y,cs.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(cs)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function yl(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Vh(n,t){let e=t.isWebGL2,i=new WeakMap;function s(c,h){let u=c.array,d=c.usage,g=u.byteLength,x=n.createBuffer();n.bindBuffer(h,x),n.bufferData(h,u,d),c.onUploadCallback();let v;if(u instanceof Float32Array)v=n.FLOAT;else if(u instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(e)v=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else v=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)v=n.SHORT;else if(u instanceof Uint32Array)v=n.UNSIGNED_INT;else if(u instanceof Int32Array)v=n.INT;else if(u instanceof Int8Array)v=n.BYTE;else if(u instanceof Uint8Array)v=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)v=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:x,type:v,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:g}}function r(c,h,u){let d=h.array,g=h._updateRange,x=h.updateRanges;if(n.bindBuffer(u,c),g.count===-1&&x.length===0&&n.bufferSubData(u,0,d),x.length!==0){for(let v=0,p=x.length;v<p;v++){let f=x[v];e?n.bufferSubData(u,f.start*d.BYTES_PER_ELEMENT,d,f.start,f.count):n.bufferSubData(u,f.start*d.BYTES_PER_ELEMENT,d.subarray(f.start,f.start+f.count))}h.clearUpdateRanges()}g.count!==-1&&(e?n.bufferSubData(u,g.offset*d.BYTES_PER_ELEMENT,d,g.offset,g.count):n.bufferSubData(u,g.offset*d.BYTES_PER_ELEMENT,d.subarray(g.offset,g.offset+g.count)),g.count=-1),h.onUploadCallback()}function a(c){return c.isInterleavedBufferAttribute&&(c=c.data),i.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=i.get(c);h&&(n.deleteBuffer(h.buffer),i.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let d=i.get(c);(!d||d.version<c.version)&&i.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let u=i.get(c);if(u===void 0)i.set(c,s(c,h));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,c,h),u.version=c.version}}return{get:a,remove:o,update:l}}var Yn=class n extends $t{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,g=[],x=[],v=[],p=[];for(let f=0;f<h;f++){let M=f*d-a;for(let y=0;y<c;y++){let E=y*u-r;x.push(E,-M,0),v.push(0,0,1),p.push(y/o),p.push(1-f/l)}}for(let f=0;f<l;f++)for(let M=0;M<o;M++){let y=M+c*f,E=M+c*(f+1),R=M+1+c*(f+1),T=M+1+c*f;g.push(y,E,T),g.push(E,R,T)}this.setIndex(g),this.setAttribute("position",new Oe(x,3)),this.setAttribute("normal",new Oe(v,3)),this.setAttribute("uv",new Oe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Uh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Nh=`#ifdef USE_ALPHAHASH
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
#endif`,Fh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Bh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Oh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,zh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,kh=`#ifdef USE_AOMAP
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
#endif`,Hh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,qh=`#ifdef USE_BATCHING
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
#endif`,Gh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Wh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Yh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Xh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Qh=`#ifdef USE_IRIDESCENCE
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
#endif`,Jh=`#ifdef USE_BUMPMAP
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
#endif`,Zh=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Kh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$h=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,tu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,eu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,nu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,iu=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,su=`#define PI 3.141592653589793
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
} // validated`,ru=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ou=`vec3 transformedNormal = objectNormal;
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
#endif`,au=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,lu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,cu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,hu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,uu="gl_FragColor = linearToOutputTexel( gl_FragColor );",fu=`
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
}`,du=`#ifdef USE_ENVMAP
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
#endif`,pu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,mu=`#ifdef USE_ENVMAP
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
#endif`,gu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,xu=`#ifdef USE_ENVMAP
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
#endif`,vu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,yu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Au=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_u=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Mu=`#ifdef USE_GRADIENTMAP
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
}`,Su=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Eu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,wu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,bu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Tu=`uniform bool receiveShadow;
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
#endif`,Cu=`#ifdef USE_ENVMAP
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
#endif`,Ru=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Pu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Iu=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Lu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Du=`PhysicalMaterial material;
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
#endif`,Vu=`struct PhysicalMaterial {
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
}`,Uu=`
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
#endif`,Nu=`#if defined( RE_IndirectDiffuse )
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
#endif`,Fu=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Bu=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ou=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zu=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,ku=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Hu=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,qu=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Gu=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Wu=`#if defined( USE_POINTS_UV )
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
#endif`,Yu=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Xu=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Qu=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[MORPHTARGETS_COUNT];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ju=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Zu=`#ifdef USE_MORPHNORMALS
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
#endif`,Ku=`#ifdef USE_MORPHTARGETS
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
#endif`,ju=`#ifdef USE_MORPHTARGETS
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
#endif`,$u=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,tf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ef=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,rf=`#ifdef USE_NORMALMAP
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
#endif`,of=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,af=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,lf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,cf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,hf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,uf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ff=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,df=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,pf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,mf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,gf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,xf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,vf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Af=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,_f=`float getShadowMask() {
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
}`,Mf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Sf=`#ifdef USE_SKINNING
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
#endif`,Ef=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,wf=`#ifdef USE_SKINNING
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
#endif`,bf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Tf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Cf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Rf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Pf=`#ifdef USE_TRANSMISSION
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
#endif`,If=`#ifdef USE_TRANSMISSION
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
#endif`,Lf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Df=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Uf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Nf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ff=`uniform sampler2D t2D;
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
}`,Bf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Of=`#ifdef ENVMAP_TYPE_CUBE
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
}`,zf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hf=`#include <common>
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
}`,qf=`#if DEPTH_PACKING == 3200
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
}`,Gf=`#define DISTANCE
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
}`,Wf=`#define DISTANCE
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
}`,Yf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Xf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qf=`uniform float scale;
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
}`,Jf=`uniform vec3 diffuse;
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
}`,Zf=`#include <common>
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
}`,Kf=`uniform vec3 diffuse;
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
}`,jf=`#define LAMBERT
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
}`,$f=`#define LAMBERT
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
}`,td=`#define MATCAP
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
}`,ed=`#define MATCAP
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
}`,nd=`#define NORMAL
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
}`,id=`#define NORMAL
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
}`,sd=`#define PHONG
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
}`,rd=`#define PHONG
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
}`,od=`#define STANDARD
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
}`,ad=`#define STANDARD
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
}`,ld=`#define TOON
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
}`,cd=`#define TOON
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
}`,hd=`uniform float size;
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
}`,ud=`uniform vec3 diffuse;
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
}`,fd=`#include <common>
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
}`,dd=`uniform vec3 color;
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
}`,pd=`uniform float rotation;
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
}`,md=`uniform vec3 diffuse;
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
}`,Gt={alphahash_fragment:Uh,alphahash_pars_fragment:Nh,alphamap_fragment:Fh,alphamap_pars_fragment:Bh,alphatest_fragment:Oh,alphatest_pars_fragment:zh,aomap_fragment:kh,aomap_pars_fragment:Hh,batching_pars_vertex:qh,batching_vertex:Gh,begin_vertex:Wh,beginnormal_vertex:Yh,bsdfs:Xh,iridescence_fragment:Qh,bumpmap_pars_fragment:Jh,clipping_planes_fragment:Zh,clipping_planes_pars_fragment:Kh,clipping_planes_pars_vertex:jh,clipping_planes_vertex:$h,color_fragment:tu,color_pars_fragment:eu,color_pars_vertex:nu,color_vertex:iu,common:su,cube_uv_reflection_fragment:ru,defaultnormal_vertex:ou,displacementmap_pars_vertex:au,displacementmap_vertex:lu,emissivemap_fragment:cu,emissivemap_pars_fragment:hu,colorspace_fragment:uu,colorspace_pars_fragment:fu,envmap_fragment:du,envmap_common_pars_fragment:pu,envmap_pars_fragment:mu,envmap_pars_vertex:gu,envmap_physical_pars_fragment:Cu,envmap_vertex:xu,fog_vertex:vu,fog_pars_vertex:yu,fog_fragment:Au,fog_pars_fragment:_u,gradientmap_pars_fragment:Mu,lightmap_fragment:Su,lightmap_pars_fragment:Eu,lights_lambert_fragment:wu,lights_lambert_pars_fragment:bu,lights_pars_begin:Tu,lights_toon_fragment:Ru,lights_toon_pars_fragment:Pu,lights_phong_fragment:Iu,lights_phong_pars_fragment:Lu,lights_physical_fragment:Du,lights_physical_pars_fragment:Vu,lights_fragment_begin:Uu,lights_fragment_maps:Nu,lights_fragment_end:Fu,logdepthbuf_fragment:Bu,logdepthbuf_pars_fragment:Ou,logdepthbuf_pars_vertex:zu,logdepthbuf_vertex:ku,map_fragment:Hu,map_pars_fragment:qu,map_particle_fragment:Gu,map_particle_pars_fragment:Wu,metalnessmap_fragment:Yu,metalnessmap_pars_fragment:Xu,morphinstance_vertex:Qu,morphcolor_vertex:Ju,morphnormal_vertex:Zu,morphtarget_pars_vertex:Ku,morphtarget_vertex:ju,normal_fragment_begin:$u,normal_fragment_maps:tf,normal_pars_fragment:ef,normal_pars_vertex:nf,normal_vertex:sf,normalmap_pars_fragment:rf,clearcoat_normal_fragment_begin:of,clearcoat_normal_fragment_maps:af,clearcoat_pars_fragment:lf,iridescence_pars_fragment:cf,opaque_fragment:hf,packing:uf,premultiplied_alpha_fragment:ff,project_vertex:df,dithering_fragment:pf,dithering_pars_fragment:mf,roughnessmap_fragment:gf,roughnessmap_pars_fragment:xf,shadowmap_pars_fragment:vf,shadowmap_pars_vertex:yf,shadowmap_vertex:Af,shadowmask_pars_fragment:_f,skinbase_vertex:Mf,skinning_pars_vertex:Sf,skinning_vertex:Ef,skinnormal_vertex:wf,specularmap_fragment:bf,specularmap_pars_fragment:Tf,tonemapping_fragment:Cf,tonemapping_pars_fragment:Rf,transmission_fragment:Pf,transmission_pars_fragment:If,uv_pars_fragment:Lf,uv_pars_vertex:Df,uv_vertex:Vf,worldpos_vertex:Uf,background_vert:Nf,background_frag:Ff,backgroundCube_vert:Bf,backgroundCube_frag:Of,cube_vert:zf,cube_frag:kf,depth_vert:Hf,depth_frag:qf,distanceRGBA_vert:Gf,distanceRGBA_frag:Wf,equirect_vert:Yf,equirect_frag:Xf,linedashed_vert:Qf,linedashed_frag:Jf,meshbasic_vert:Zf,meshbasic_frag:Kf,meshlambert_vert:jf,meshlambert_frag:$f,meshmatcap_vert:td,meshmatcap_frag:ed,meshnormal_vert:nd,meshnormal_frag:id,meshphong_vert:sd,meshphong_frag:rd,meshphysical_vert:od,meshphysical_frag:ad,meshtoon_vert:ld,meshtoon_frag:cd,points_vert:hd,points_frag:ud,shadow_vert:fd,shadow_frag:dd,sprite_vert:pd,sprite_frag:md},At={common:{diffuse:{value:new Ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Wt}},envmap:{envMap:{value:null},envMapRotation:{value:new Wt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Wt},normalScale:{value:new zt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0},uvTransform:{value:new Wt}},sprite:{diffuse:{value:new Ft(16777215)},opacity:{value:1},center:{value:new zt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}}},Je={basic:{uniforms:Me([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:Gt.meshbasic_vert,fragmentShader:Gt.meshbasic_frag},lambert:{uniforms:Me([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Ft(0)}}]),vertexShader:Gt.meshlambert_vert,fragmentShader:Gt.meshlambert_frag},phong:{uniforms:Me([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Ft(0)},specular:{value:new Ft(1118481)},shininess:{value:30}}]),vertexShader:Gt.meshphong_vert,fragmentShader:Gt.meshphong_frag},standard:{uniforms:Me([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new Ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag},toon:{uniforms:Me([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new Ft(0)}}]),vertexShader:Gt.meshtoon_vert,fragmentShader:Gt.meshtoon_frag},matcap:{uniforms:Me([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:Gt.meshmatcap_vert,fragmentShader:Gt.meshmatcap_frag},points:{uniforms:Me([At.points,At.fog]),vertexShader:Gt.points_vert,fragmentShader:Gt.points_frag},dashed:{uniforms:Me([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Gt.linedashed_vert,fragmentShader:Gt.linedashed_frag},depth:{uniforms:Me([At.common,At.displacementmap]),vertexShader:Gt.depth_vert,fragmentShader:Gt.depth_frag},normal:{uniforms:Me([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:Gt.meshnormal_vert,fragmentShader:Gt.meshnormal_frag},sprite:{uniforms:Me([At.sprite,At.fog]),vertexShader:Gt.sprite_vert,fragmentShader:Gt.sprite_frag},background:{uniforms:{uvTransform:{value:new Wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Gt.background_vert,fragmentShader:Gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Wt}},vertexShader:Gt.backgroundCube_vert,fragmentShader:Gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Gt.cube_vert,fragmentShader:Gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Gt.equirect_vert,fragmentShader:Gt.equirect_frag},distanceRGBA:{uniforms:Me([At.common,At.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Gt.distanceRGBA_vert,fragmentShader:Gt.distanceRGBA_frag},shadow:{uniforms:Me([At.lights,At.fog,{color:{value:new Ft(0)},opacity:{value:1}}]),vertexShader:Gt.shadow_vert,fragmentShader:Gt.shadow_frag}};Je.physical={uniforms:Me([Je.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Wt},clearcoatNormalScale:{value:new zt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Wt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Wt},sheen:{value:0},sheenColor:{value:new Ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Wt},transmissionSamplerSize:{value:new zt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Wt},attenuationDistance:{value:0},attenuationColor:{value:new Ft(0)},specularColor:{value:new Ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Wt},anisotropyVector:{value:new zt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Wt}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag};var hs={r:0,b:0,g:0},Un=new cn,gd=new he;function xd(n,t,e,i,s,r,a){let o=new Ft(0),l=r===!0?0:1,c,h,u=null,d=0,g=null;function x(p,f){let M=!1,y=f.isScene===!0?f.background:null;y&&y.isTexture&&(y=(f.backgroundBlurriness>0?e:t).get(y)),y===null?v(o,l):y&&y.isColor&&(v(y,1),M=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||M)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),y&&(y.isCubeTexture||y.mapping===Fs)?(h===void 0&&(h=new jt(new Wn(1,1,1),new re({name:"BackgroundCubeMaterial",uniforms:Mi(Je.backgroundCube.uniforms),vertexShader:Je.backgroundCube.vertexShader,fragmentShader:Je.backgroundCube.fragmentShader,side:Re,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,T,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Un.copy(f.backgroundRotation),Un.x*=-1,Un.y*=-1,Un.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Un.y*=-1,Un.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=f.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(gd.makeRotationFromEuler(Un)),h.material.toneMapped=Kt.getTransfer(y.colorSpace)!==ee,(u!==y||d!==y.version||g!==n.toneMapping)&&(h.material.needsUpdate=!0,u=y,d=y.version,g=n.toneMapping),h.layers.enableAll(),p.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new jt(new Yn(2,2),new re({name:"BackgroundMaterial",uniforms:Mi(Je.background.uniforms),vertexShader:Je.background.vertexShader,fragmentShader:Je.background.fragmentShader,side:Ke,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,c.material.toneMapped=Kt.getTransfer(y.colorSpace)!==ee,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||g!==n.toneMapping)&&(c.material.needsUpdate=!0,u=y,d=y.version,g=n.toneMapping),c.layers.enableAll(),p.unshift(c,c.geometry,c.material,0,0,null))}function v(p,f){p.getRGB(hs,vl(n)),i.buffers.color.setClear(hs.r,hs.g,hs.b,f,a)}return{getClearColor:function(){return o},setClearColor:function(p,f=1){o.set(p),l=f,v(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(p){l=p,v(o,l)},render:x}}function vd(n,t,e,i){let s=n.getParameter(n.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:t.get("OES_vertex_array_object"),a=i.isWebGL2||r!==null,o={},l=p(null),c=l,h=!1;function u(S,F,I,D,B){let U=!1;if(a){let K=v(D,I,F);c!==K&&(c=K,g(c.object)),U=f(S,D,I,B),U&&M(S,D,I,B)}else{let K=F.wireframe===!0;(c.geometry!==D.id||c.program!==I.id||c.wireframe!==K)&&(c.geometry=D.id,c.program=I.id,c.wireframe=K,U=!0)}B!==null&&e.update(B,n.ELEMENT_ARRAY_BUFFER),(U||h)&&(h=!1,V(S,F,I,D),B!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function d(){return i.isWebGL2?n.createVertexArray():r.createVertexArrayOES()}function g(S){return i.isWebGL2?n.bindVertexArray(S):r.bindVertexArrayOES(S)}function x(S){return i.isWebGL2?n.deleteVertexArray(S):r.deleteVertexArrayOES(S)}function v(S,F,I){let D=I.wireframe===!0,B=o[S.id];B===void 0&&(B={},o[S.id]=B);let U=B[F.id];U===void 0&&(U={},B[F.id]=U);let K=U[D];return K===void 0&&(K=p(d()),U[D]=K),K}function p(S){let F=[],I=[],D=[];for(let B=0;B<s;B++)F[B]=0,I[B]=0,D[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:I,attributeDivisors:D,object:S,attributes:{},index:null}}function f(S,F,I,D){let B=c.attributes,U=F.attributes,K=0,it=I.getAttributes();for(let rt in it)if(it[rt].location>=0){let G=B[rt],q=U[rt];if(q===void 0&&(rt==="instanceMatrix"&&S.instanceMatrix&&(q=S.instanceMatrix),rt==="instanceColor"&&S.instanceColor&&(q=S.instanceColor)),G===void 0||G.attribute!==q||q&&G.data!==q.data)return!0;K++}return c.attributesNum!==K||c.index!==D}function M(S,F,I,D){let B={},U=F.attributes,K=0,it=I.getAttributes();for(let rt in it)if(it[rt].location>=0){let G=U[rt];G===void 0&&(rt==="instanceMatrix"&&S.instanceMatrix&&(G=S.instanceMatrix),rt==="instanceColor"&&S.instanceColor&&(G=S.instanceColor));let q={};q.attribute=G,G&&G.data&&(q.data=G.data),B[rt]=q,K++}c.attributes=B,c.attributesNum=K,c.index=D}function y(){let S=c.newAttributes;for(let F=0,I=S.length;F<I;F++)S[F]=0}function E(S){R(S,0)}function R(S,F){let I=c.newAttributes,D=c.enabledAttributes,B=c.attributeDivisors;I[S]=1,D[S]===0&&(n.enableVertexAttribArray(S),D[S]=1),B[S]!==F&&((i.isWebGL2?n:t.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](S,F),B[S]=F)}function T(){let S=c.newAttributes,F=c.enabledAttributes;for(let I=0,D=F.length;I<D;I++)F[I]!==S[I]&&(n.disableVertexAttribArray(I),F[I]=0)}function b(S,F,I,D,B,U,K){K===!0?n.vertexAttribIPointer(S,F,I,B,U):n.vertexAttribPointer(S,F,I,D,B,U)}function V(S,F,I,D){if(i.isWebGL2===!1&&(S.isInstancedMesh||D.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;y();let B=D.attributes,U=I.getAttributes(),K=F.defaultAttributeValues;for(let it in U){let rt=U[it];if(rt.location>=0){let vt=B[it];if(vt===void 0&&(it==="instanceMatrix"&&S.instanceMatrix&&(vt=S.instanceMatrix),it==="instanceColor"&&S.instanceColor&&(vt=S.instanceColor)),vt!==void 0){let G=vt.normalized,q=vt.itemSize,et=e.get(vt);if(et===void 0)continue;let ut=et.buffer,xt=et.type,dt=et.bytesPerElement,Pt=i.isWebGL2===!0&&(xt===n.INT||xt===n.UNSIGNED_INT||vt.gpuType===ll);if(vt.isInterleavedBufferAttribute){let Mt=vt.data,z=Mt.stride,ht=vt.offset;if(Mt.isInstancedInterleavedBuffer){for(let $=0;$<rt.locationSize;$++)R(rt.location+$,Mt.meshPerAttribute);S.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let $=0;$<rt.locationSize;$++)E(rt.location+$);n.bindBuffer(n.ARRAY_BUFFER,ut);for(let $=0;$<rt.locationSize;$++)b(rt.location+$,q/rt.locationSize,xt,G,z*dt,(ht+q/rt.locationSize*$)*dt,Pt)}else{if(vt.isInstancedBufferAttribute){for(let Mt=0;Mt<rt.locationSize;Mt++)R(rt.location+Mt,vt.meshPerAttribute);S.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let Mt=0;Mt<rt.locationSize;Mt++)E(rt.location+Mt);n.bindBuffer(n.ARRAY_BUFFER,ut);for(let Mt=0;Mt<rt.locationSize;Mt++)b(rt.location+Mt,q/rt.locationSize,xt,G,q*dt,q/rt.locationSize*Mt*dt,Pt)}}else if(K!==void 0){let G=K[it];if(G!==void 0)switch(G.length){case 2:n.vertexAttrib2fv(rt.location,G);break;case 3:n.vertexAttrib3fv(rt.location,G);break;case 4:n.vertexAttrib4fv(rt.location,G);break;default:n.vertexAttrib1fv(rt.location,G)}}}}T()}function W(){H();for(let S in o){let F=o[S];for(let I in F){let D=F[I];for(let B in D)x(D[B].object),delete D[B];delete F[I]}delete o[S]}}function m(S){if(o[S.id]===void 0)return;let F=o[S.id];for(let I in F){let D=F[I];for(let B in D)x(D[B].object),delete D[B];delete F[I]}delete o[S.id]}function A(S){for(let F in o){let I=o[F];if(I[S.id]===void 0)continue;let D=I[S.id];for(let B in D)x(D[B].object),delete D[B];delete I[S.id]}}function H(){P(),h=!0,c!==l&&(c=l,g(c.object))}function P(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:u,reset:H,resetDefaultState:P,dispose:W,releaseStatesOfGeometry:m,releaseStatesOfProgram:A,initAttributes:y,enableAttribute:E,disableUnusedAttributes:T}}function yd(n,t,e,i){let s=i.isWebGL2,r;function a(h){r=h}function o(h,u){n.drawArrays(r,h,u),e.update(u,r,1)}function l(h,u,d){if(d===0)return;let g,x;if(s)g=n,x="drawArraysInstanced";else if(g=t.get("ANGLE_instanced_arrays"),x="drawArraysInstancedANGLE",g===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}g[x](r,h,u,d),e.update(u,r,d)}function c(h,u,d){if(d===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let x=0;x<d;x++)this.render(h[x],u[x]);else{g.multiDrawArraysWEBGL(r,h,0,u,0,d);let x=0;for(let v=0;v<d;v++)x+=u[v];e.update(x,r,1)}}this.setMode=a,this.render=o,this.renderInstances=l,this.renderMultiDraw=c}function Ad(n,t,e){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let b=t.get("EXT_texture_filter_anisotropic");i=n.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(b){if(b==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext<"u"&&n.constructor.name==="WebGL2RenderingContext",o=e.precision!==void 0?e.precision:"highp",l=r(o);l!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",l,"instead."),o=l);let c=a||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),x=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),v=n.getParameter(n.MAX_VERTEX_ATTRIBS),p=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),f=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),y=d>0,E=a||t.has("OES_texture_float"),R=y&&E,T=a?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:d,maxTextureSize:g,maxCubemapSize:x,maxAttributes:v,maxVertexUniforms:p,maxVaryings:f,maxFragmentUniforms:M,vertexTextures:y,floatFragmentTextures:E,floatVertexTextures:R,maxSamples:T}}function _d(n){let t=this,e=null,i=0,s=!1,r=!1,a=new Ye,o=new Wt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let g=u.length!==0||d||i!==0||s;return s=d,i=u.length,g},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,g){let x=u.clippingPlanes,v=u.clipIntersection,p=u.clipShadows,f=n.get(u);if(!s||x===null||x.length===0||r&&!p)r?h(null):c();else{let M=r?0:i,y=M*4,E=f.clippingState||null;l.value=E,E=h(x,d,y,g);for(let R=0;R!==y;++R)E[R]=e[R];f.clippingState=E,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,g,x){let v=u!==null?u.length:0,p=null;if(v!==0){if(p=l.value,x!==!0||p===null){let f=g+v*4,M=d.matrixWorldInverse;o.getNormalMatrix(M),(p===null||p.length<f)&&(p=new Float32Array(f));for(let y=0,E=g;y!==v;++y,E+=4)a.copy(u[y]).applyMatrix4(M,o),a.normal.toArray(p,E),p[E+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,p}}function Md(n){let t=new WeakMap;function e(a,o){return o===Lr?a.mapping=vi:o===Dr&&(a.mapping=yi),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===Lr||o===Dr)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Hr(l.height);return c.fromEquirectangularTexture(n,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var qr=class extends Rs{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},pi=4,Va=[.125,.215,.35,.446,.526,.582],On=20,wr=new qr,Ua=new Ft,br=null,Tr=0,Cr=0,Fn=(1+Math.sqrt(5))/2,fi=1/Fn,Na=[new N(1,1,1),new N(-1,1,1),new N(1,1,-1),new N(-1,1,-1),new N(0,Fn,fi),new N(0,Fn,-fi),new N(fi,0,Fn),new N(-fi,0,Fn),new N(Fn,fi,0),new N(-Fn,fi,0)],Ls=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){br=this._renderer.getRenderTarget(),Tr=this._renderer.getActiveCubeFace(),Cr=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Oa(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ba(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(br,Tr,Cr),t.scissorTest=!1,us(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===vi||t.mapping===yi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),br=this._renderer.getRenderTarget(),Tr=this._renderer.getActiveCubeFace(),Cr=this._renderer.getActiveMipmapLevel();let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:me,minFilter:me,generateMipmaps:!1,type:Ui,format:Xe,colorSpace:wn,depthBuffer:!1},s=Fa(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Fa(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Sd(r)),this._blurMaterial=Ed(r,t,e)}return s}_compileMaterial(t){let e=new jt(this._lodPlanes[0],t);this._renderer.compile(e,wr)}_sceneToCubeUV(t,e,i,s){let o=new Ee(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Ua),h.toneMapping=_n,h.autoClear=!1;let g=new bs({name:"PMREM.Background",side:Re,depthWrite:!1,depthTest:!1}),x=new jt(new Wn,g),v=!1,p=t.background;p?p.isColor&&(g.color.copy(p),t.background=null,v=!0):(g.color.copy(Ua),v=!0);for(let f=0;f<6;f++){let M=f%3;M===0?(o.up.set(0,l[f],0),o.lookAt(c[f],0,0)):M===1?(o.up.set(0,0,l[f]),o.lookAt(0,c[f],0)):(o.up.set(0,l[f],0),o.lookAt(0,0,c[f]));let y=this._cubeSize;us(s,M*y,f>2?y:0,y,y),h.setRenderTarget(s),v&&h.render(x,o),h.render(t,o)}x.geometry.dispose(),x.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=p}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===vi||t.mapping===yi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Oa()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ba());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new jt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;us(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,wr)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Na[(s-1)%Na.length];this._blur(t,s-1,s,r,a)}e.autoClear=i}_blur(t,e,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new jt(this._lodPlanes[s],c),d=c.uniforms,g=this._sizeLods[i]-1,x=isFinite(r)?Math.PI/(2*g):2*Math.PI/(2*On-1),v=r/x,p=isFinite(r)?1+Math.floor(h*v):On;p>On&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${On}`);let f=[],M=0;for(let b=0;b<On;++b){let V=b/v,W=Math.exp(-V*V/2);f.push(W),b===0?M+=W:b<p&&(M+=2*W)}for(let b=0;b<f.length;b++)f[b]=f[b]/M;d.envMap.value=t.texture,d.samples.value=p,d.weights.value=f,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:y}=this;d.dTheta.value=x,d.mipInt.value=y-i;let E=this._sizeLods[s],R=3*E*(s>y-pi?s-y+pi:0),T=4*(this._cubeSize-E);us(e,R,T,3*E,2*E),l.setRenderTarget(e),l.render(u,wr)}};function Sd(n){let t=[],e=[],i=[],s=n,r=n-pi+1+Va.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>n-pi?l=Va[a-n+pi-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],g=6,x=6,v=3,p=2,f=1,M=new Float32Array(v*x*g),y=new Float32Array(p*x*g),E=new Float32Array(f*x*g);for(let T=0;T<g;T++){let b=T%3*2/3-1,V=T>2?0:-1,W=[b,V,0,b+2/3,V,0,b+2/3,V+1,0,b,V,0,b+2/3,V+1,0,b,V+1,0];M.set(W,v*x*T),y.set(d,p*x*T);let m=[T,T,T,T,T,T];E.set(m,f*x*T)}let R=new $t;R.setAttribute("position",new Jt(M,v)),R.setAttribute("uv",new Jt(y,p)),R.setAttribute("faceIndex",new Jt(E,f)),t.push(R),s>pi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Fa(n,t,e){let i=new ln(n,t,e);return i.texture.mapping=Fs,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function us(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Ed(n,t,e){let i=new Float32Array(On),s=new N(0,1,0);return new re({name:"SphericalGaussianBlur",defines:{n:On,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:yo(),fragmentShader:`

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
		`,blending:yn,depthTest:!1,depthWrite:!1})}function Ba(){return new re({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:yo(),fragmentShader:`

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
		`,blending:yn,depthTest:!1,depthWrite:!1})}function Oa(){return new re({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:yo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:yn,depthTest:!1,depthWrite:!1})}function yo(){return`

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
	`}function wd(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===Lr||l===Dr,h=l===vi||l===yi;if(c||h)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let u=t.get(o);return e===null&&(e=new Ls(n)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),t.set(o,u),u.texture}else{if(t.has(o))return t.get(o).texture;{let u=o.image;if(c&&u&&u.height>0||h&&u&&s(u)){e===null&&(e=new Ls(n));let d=c?e.fromEquirectangular(o):e.fromCubemap(o);return t.set(o,d),o.addEventListener("dispose",r),d.texture}else return null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function bd(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(i){i.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(i){let s=e(i);return s===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Td(n,t,e,i){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let x in d.attributes)t.remove(d.attributes[x]);for(let x in d.morphAttributes){let v=d.morphAttributes[x];for(let p=0,f=v.length;p<f;p++)t.remove(v[p])}d.removeEventListener("dispose",a),delete s[d.id];let g=r.get(d);g&&(t.remove(g),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let x in d)t.update(d[x],n.ARRAY_BUFFER);let g=u.morphAttributes;for(let x in g){let v=g[x];for(let p=0,f=v.length;p<f;p++)t.update(v[p],n.ARRAY_BUFFER)}}function c(u){let d=[],g=u.index,x=u.attributes.position,v=0;if(g!==null){let M=g.array;v=g.version;for(let y=0,E=M.length;y<E;y+=3){let R=M[y+0],T=M[y+1],b=M[y+2];d.push(R,T,T,b,b,R)}}else if(x!==void 0){let M=x.array;v=x.version;for(let y=0,E=M.length/3-1;y<E;y+=3){let R=y+0,T=y+1,b=y+2;d.push(R,T,T,b,b,R)}}else return;let p=new(gl(d)?Cs:Ts)(d,1);p.version=v;let f=r.get(u);f&&t.remove(f),r.set(u,p)}function h(u){let d=r.get(u);if(d){let g=u.index;g!==null&&d.version<g.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Cd(n,t,e,i){let s=i.isWebGL2,r;function a(g){r=g}let o,l;function c(g){o=g.type,l=g.bytesPerElement}function h(g,x){n.drawElements(r,x,o,g*l),e.update(x,r,1)}function u(g,x,v){if(v===0)return;let p,f;if(s)p=n,f="drawElementsInstanced";else if(p=t.get("ANGLE_instanced_arrays"),f="drawElementsInstancedANGLE",p===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[f](r,x,o,g*l,v),e.update(x,r,v)}function d(g,x,v){if(v===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let f=0;f<v;f++)this.render(g[f]/l,x[f]);else{p.multiDrawElementsWEBGL(r,x,0,o,g,0,v);let f=0;for(let M=0;M<v;M++)f+=x[M];e.update(f,r,1)}}this.setMode=a,this.setIndex=c,this.render=h,this.renderInstances=u,this.renderMultiDraw=d}function Rd(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Pd(n,t){return n[0]-t[0]}function Id(n,t){return Math.abs(t[1])-Math.abs(n[1])}function Ld(n,t,e){let i={},s=new Float32Array(8),r=new WeakMap,a=new xe,o=[];for(let c=0;c<8;c++)o[c]=[c,0];function l(c,h,u){let d=c.morphTargetInfluences;if(t.isWebGL2===!0){let g=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,x=g!==void 0?g.length:0,v=r.get(h);if(v===void 0||v.count!==x){let H=function(){m.dispose(),r.delete(h),h.removeEventListener("dispose",H)};v!==void 0&&v.texture.dispose();let p=h.morphAttributes.position!==void 0,f=h.morphAttributes.normal!==void 0,M=h.morphAttributes.color!==void 0,y=h.morphAttributes.position||[],E=h.morphAttributes.normal||[],R=h.morphAttributes.color||[],T=0;p===!0&&(T=1),f===!0&&(T=2),M===!0&&(T=3);let b=h.attributes.position.count*T,V=1;b>t.maxTextureSize&&(V=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let W=new Float32Array(b*V*4*x),m=new ws(W,b,V,x);m.type=on,m.needsUpdate=!0;let A=T*4;for(let P=0;P<x;P++){let S=y[P],F=E[P],I=R[P],D=b*V*4*P;for(let B=0;B<S.count;B++){let U=B*A;p===!0&&(a.fromBufferAttribute(S,B),W[D+U+0]=a.x,W[D+U+1]=a.y,W[D+U+2]=a.z,W[D+U+3]=0),f===!0&&(a.fromBufferAttribute(F,B),W[D+U+4]=a.x,W[D+U+5]=a.y,W[D+U+6]=a.z,W[D+U+7]=0),M===!0&&(a.fromBufferAttribute(I,B),W[D+U+8]=a.x,W[D+U+9]=a.y,W[D+U+10]=a.z,W[D+U+11]=I.itemSize===4?a.w:1)}}v={count:x,texture:m,size:new zt(b,V)},r.set(h,v),h.addEventListener("dispose",H)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)u.getUniforms().setValue(n,"morphTexture",c.morphTexture,e);else{let p=0;for(let M=0;M<d.length;M++)p+=d[M];let f=h.morphTargetsRelative?1:1-p;u.getUniforms().setValue(n,"morphTargetBaseInfluence",f),u.getUniforms().setValue(n,"morphTargetInfluences",d)}u.getUniforms().setValue(n,"morphTargetsTexture",v.texture,e),u.getUniforms().setValue(n,"morphTargetsTextureSize",v.size)}else{let g=d===void 0?0:d.length,x=i[h.id];if(x===void 0||x.length!==g){x=[];for(let y=0;y<g;y++)x[y]=[y,0];i[h.id]=x}for(let y=0;y<g;y++){let E=x[y];E[0]=y,E[1]=d[y]}x.sort(Id);for(let y=0;y<8;y++)y<g&&x[y][1]?(o[y][0]=x[y][0],o[y][1]=x[y][1]):(o[y][0]=Number.MAX_SAFE_INTEGER,o[y][1]=0);o.sort(Pd);let v=h.morphAttributes.position,p=h.morphAttributes.normal,f=0;for(let y=0;y<8;y++){let E=o[y],R=E[0],T=E[1];R!==Number.MAX_SAFE_INTEGER&&T?(v&&h.getAttribute("morphTarget"+y)!==v[R]&&h.setAttribute("morphTarget"+y,v[R]),p&&h.getAttribute("morphNormal"+y)!==p[R]&&h.setAttribute("morphNormal"+y,p[R]),s[y]=T,f+=T):(v&&h.hasAttribute("morphTarget"+y)===!0&&h.deleteAttribute("morphTarget"+y),p&&h.hasAttribute("morphNormal"+y)===!0&&h.deleteAttribute("morphNormal"+y),s[y]=0)}let M=h.morphTargetsRelative?1:1-f;u.getUniforms().setValue(n,"morphTargetBaseInfluence",M),u.getUniforms().setValue(n,"morphTargetInfluences",s)}}return{update:l}}function Dd(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var Ds=class extends Pe{constructor(t,e,i,s,r,a,o,l,c,h){if(h=h!==void 0?h:Hn,h!==Hn&&h!==Ai)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Hn&&(i=xn),i===void 0&&h===Ai&&(i=kn),super(null,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Se,this.minFilter=l!==void 0?l:Se,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Al=new Pe,_l=new Ds(1,1);_l.compareFunction=ml;var Ml=new ws,Sl=new zr,El=new Ps,za=[],ka=[],Ha=new Float32Array(16),qa=new Float32Array(9),Ga=new Float32Array(4);function Ei(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=za[s];if(r===void 0&&(r=new Float32Array(s),za[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function ue(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function fe(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Os(n,t){let e=ka[t];e===void 0&&(e=new Int32Array(t),ka[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Vd(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Ud(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ue(e,t))return;n.uniform2fv(this.addr,t),fe(e,t)}}function Nd(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ue(e,t))return;n.uniform3fv(this.addr,t),fe(e,t)}}function Fd(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ue(e,t))return;n.uniform4fv(this.addr,t),fe(e,t)}}function Bd(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ue(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),fe(e,t)}else{if(ue(e,i))return;Ga.set(i),n.uniformMatrix2fv(this.addr,!1,Ga),fe(e,i)}}function Od(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ue(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),fe(e,t)}else{if(ue(e,i))return;qa.set(i),n.uniformMatrix3fv(this.addr,!1,qa),fe(e,i)}}function zd(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ue(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),fe(e,t)}else{if(ue(e,i))return;Ha.set(i),n.uniformMatrix4fv(this.addr,!1,Ha),fe(e,i)}}function kd(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Hd(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ue(e,t))return;n.uniform2iv(this.addr,t),fe(e,t)}}function qd(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ue(e,t))return;n.uniform3iv(this.addr,t),fe(e,t)}}function Gd(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ue(e,t))return;n.uniform4iv(this.addr,t),fe(e,t)}}function Wd(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Yd(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ue(e,t))return;n.uniform2uiv(this.addr,t),fe(e,t)}}function Xd(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ue(e,t))return;n.uniform3uiv(this.addr,t),fe(e,t)}}function Qd(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ue(e,t))return;n.uniform4uiv(this.addr,t),fe(e,t)}}function Jd(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r=this.type===n.SAMPLER_2D_SHADOW?_l:Al;e.setTexture2D(t||r,s)}function Zd(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Sl,s)}function Kd(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||El,s)}function jd(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Ml,s)}function $d(n){switch(n){case 5126:return Vd;case 35664:return Ud;case 35665:return Nd;case 35666:return Fd;case 35674:return Bd;case 35675:return Od;case 35676:return zd;case 5124:case 35670:return kd;case 35667:case 35671:return Hd;case 35668:case 35672:return qd;case 35669:case 35673:return Gd;case 5125:return Wd;case 36294:return Yd;case 36295:return Xd;case 36296:return Qd;case 35678:case 36198:case 36298:case 36306:case 35682:return Jd;case 35679:case 36299:case 36307:return Zd;case 35680:case 36300:case 36308:case 36293:return Kd;case 36289:case 36303:case 36311:case 36292:return jd}}function tp(n,t){n.uniform1fv(this.addr,t)}function ep(n,t){let e=Ei(t,this.size,2);n.uniform2fv(this.addr,e)}function np(n,t){let e=Ei(t,this.size,3);n.uniform3fv(this.addr,e)}function ip(n,t){let e=Ei(t,this.size,4);n.uniform4fv(this.addr,e)}function sp(n,t){let e=Ei(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function rp(n,t){let e=Ei(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function op(n,t){let e=Ei(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function ap(n,t){n.uniform1iv(this.addr,t)}function lp(n,t){n.uniform2iv(this.addr,t)}function cp(n,t){n.uniform3iv(this.addr,t)}function hp(n,t){n.uniform4iv(this.addr,t)}function up(n,t){n.uniform1uiv(this.addr,t)}function fp(n,t){n.uniform2uiv(this.addr,t)}function dp(n,t){n.uniform3uiv(this.addr,t)}function pp(n,t){n.uniform4uiv(this.addr,t)}function mp(n,t,e){let i=this.cache,s=t.length,r=Os(e,s);ue(i,r)||(n.uniform1iv(this.addr,r),fe(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Al,r[a])}function gp(n,t,e){let i=this.cache,s=t.length,r=Os(e,s);ue(i,r)||(n.uniform1iv(this.addr,r),fe(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Sl,r[a])}function xp(n,t,e){let i=this.cache,s=t.length,r=Os(e,s);ue(i,r)||(n.uniform1iv(this.addr,r),fe(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||El,r[a])}function vp(n,t,e){let i=this.cache,s=t.length,r=Os(e,s);ue(i,r)||(n.uniform1iv(this.addr,r),fe(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Ml,r[a])}function yp(n){switch(n){case 5126:return tp;case 35664:return ep;case 35665:return np;case 35666:return ip;case 35674:return sp;case 35675:return rp;case 35676:return op;case 5124:case 35670:return ap;case 35667:case 35671:return lp;case 35668:case 35672:return cp;case 35669:case 35673:return hp;case 5125:return up;case 36294:return fp;case 36295:return dp;case 36296:return pp;case 35678:case 36198:case 36298:case 36306:case 35682:return mp;case 35679:case 36299:case 36307:return gp;case 35680:case 36300:case 36308:case 36293:return xp;case 36289:case 36303:case 36311:case 36292:return vp}}var Gr=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=$d(e.type)}},Wr=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=yp(e.type)}},Yr=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},Rr=/(\w+)(\])?(\[|\.)?/g;function Wa(n,t){n.seq.push(t),n.map[t.id]=t}function Ap(n,t,e){let i=n.name,s=i.length;for(Rr.lastIndex=0;;){let r=Rr.exec(i),a=Rr.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Wa(e,c===void 0?new Gr(o,n,t):new Wr(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new Yr(o),Wa(e,u)),e=u}}}var xi=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Ap(r,a,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function Ya(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var _p=37297,Mp=0;function Sp(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}function Ep(n){let t=Kt.getPrimaries(Kt.workingColorSpace),e=Kt.getPrimaries(n),i;switch(t===e?i="":t===As&&e===ys?i="LinearDisplayP3ToLinearSRGB":t===ys&&e===As&&(i="LinearSRGBToLinearDisplayP3"),n){case wn:case Bs:return[i,"LinearTransferOETF"];case Be:case vo:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function Xa(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Sp(n.getShaderSource(t),a)}else return s}function wp(n,t){let e=Ep(t);return`vec4 ${n}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function bp(n,t){let e;switch(t){case Oc:e="Linear";break;case zc:e="Reinhard";break;case kc:e="OptimizedCineon";break;case Hc:e="ACESFilmic";break;case Gc:e="AgX";break;case Wc:e="Neutral";break;case qc:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function Tp(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.alphaToCoverage||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(mi).join(`
`)}function Cp(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(mi).join(`
`)}function Rp(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Pp(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function mi(n){return n!==""}function Qa(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ja(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ip=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xr(n){return n.replace(Ip,Dp)}var Lp=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function Dp(n,t){let e=Gt[t];if(e===void 0){let i=Lp.get(t);if(i!==void 0)e=Gt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Xr(e)}var Vp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Za(n){return n.replace(Vp,Up)}function Up(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ka(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	`;return n.isWebGL2&&(t+=`precision ${n.precision} sampler3D;
		precision ${n.precision} sampler2DArray;
		precision ${n.precision} sampler2DShadow;
		precision ${n.precision} samplerCubeShadow;
		precision ${n.precision} sampler2DArrayShadow;
		precision ${n.precision} isampler2D;
		precision ${n.precision} isampler3D;
		precision ${n.precision} isamplerCube;
		precision ${n.precision} isampler2DArray;
		precision ${n.precision} usampler2D;
		precision ${n.precision} usampler3D;
		precision ${n.precision} usamplerCube;
		precision ${n.precision} usampler2DArray;
		`),n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Np(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===rl?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===dc?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===rn&&(t="SHADOWMAP_TYPE_VSM"),t}function Fp(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case vi:case yi:t="ENVMAP_TYPE_CUBE";break;case Fs:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Bp(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case yi:t="ENVMAP_MODE_REFRACTION";break}return t}function Op(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case ol:t="ENVMAP_BLENDING_MULTIPLY";break;case Fc:t="ENVMAP_BLENDING_MIX";break;case Bc:t="ENVMAP_BLENDING_ADD";break}return t}function zp(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:i,maxMip:e}}function kp(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Np(e),c=Fp(e),h=Bp(e),u=Op(e),d=zp(e),g=e.isWebGL2?"":Tp(e),x=Cp(e),v=Rp(r),p=s.createProgram(),f,M,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(mi).join(`
`),f.length>0&&(f+=`
`),M=[g,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(mi).join(`
`),M.length>0&&(M+=`
`)):(f=[Ka(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(mi).join(`
`),M=[g,Ka(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==_n?"#define TONE_MAPPING":"",e.toneMapping!==_n?Gt.tonemapping_pars_fragment:"",e.toneMapping!==_n?bp("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Gt.colorspace_pars_fragment,wp("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(mi).join(`
`)),a=Xr(a),a=Qa(a,e),a=Ja(a,e),o=Xr(o),o=Qa(o,e),o=Ja(o,e),a=Za(a),o=Za(o),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,f=[x,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,M=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===pa?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===pa?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+M);let E=y+f+a,R=y+M+o,T=Ya(s,s.VERTEX_SHADER,E),b=Ya(s,s.FRAGMENT_SHADER,R);s.attachShader(p,T),s.attachShader(p,b),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function V(H){if(n.debug.checkShaderErrors){let P=s.getProgramInfoLog(p).trim(),S=s.getShaderInfoLog(T).trim(),F=s.getShaderInfoLog(b).trim(),I=!0,D=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(I=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,T,b);else{let B=Xa(s,T,"vertex"),U=Xa(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+H.name+`
Material Type: `+H.type+`

Program Info Log: `+P+`
`+B+`
`+U)}else P!==""?console.warn("THREE.WebGLProgram: Program Info Log:",P):(S===""||F==="")&&(D=!1);D&&(H.diagnostics={runnable:I,programLog:P,vertexShader:{log:S,prefix:f},fragmentShader:{log:F,prefix:M}})}s.deleteShader(T),s.deleteShader(b),W=new xi(s,p),m=Pp(s,p)}let W;this.getUniforms=function(){return W===void 0&&V(this),W};let m;this.getAttributes=function(){return m===void 0&&V(this),m};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(p,_p)),A},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Mp++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=T,this.fragmentShader=b,this}var Hp=0,Qr=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Jr(t),e.set(t,i)),i}},Jr=class{constructor(t){this.id=Hp++,this.code=t,this.usedTimes=0}};function qp(n,t,e,i,s,r,a){let o=new Fi,l=new Qr,c=new Set,h=[],u=s.isWebGL2,d=s.logarithmicDepthBuffer,g=s.vertexTextures,x=s.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(m){return c.add(m),m===0?"uv":`uv${m}`}function f(m,A,H,P,S){let F=P.fog,I=S.geometry,D=m.isMeshStandardMaterial?P.environment:null,B=(m.isMeshStandardMaterial?e:t).get(m.envMap||D),U=B&&B.mapping===Fs?B.image.height:null,K=v[m.type];m.precision!==null&&(x=s.getMaxPrecision(m.precision),x!==m.precision&&console.warn("THREE.WebGLProgram.getParameters:",m.precision,"not supported, using",x,"instead."));let it=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,rt=it!==void 0?it.length:0,vt=0;I.morphAttributes.position!==void 0&&(vt=1),I.morphAttributes.normal!==void 0&&(vt=2),I.morphAttributes.color!==void 0&&(vt=3);let G,q,et,ut;if(K){let Xt=Je[K];G=Xt.vertexShader,q=Xt.fragmentShader}else G=m.vertexShader,q=m.fragmentShader,l.update(m),et=l.getVertexShaderID(m),ut=l.getFragmentShaderID(m);let xt=n.getRenderTarget(),dt=S.isInstancedMesh===!0,Pt=S.isBatchedMesh===!0,Mt=!!m.map,z=!!m.matcap,ht=!!B,$=!!m.aoMap,st=!!m.lightMap,nt=!!m.bumpMap,St=!!m.normalMap,Et=!!m.displacementMap,mt=!!m.emissiveMap,Bt=!!m.metalnessMap,C=!!m.roughnessMap,_=m.anisotropy>0,L=m.clearcoat>0,k=m.iridescence>0,X=m.sheen>0,Q=m.transmission>0,ft=_&&!!m.anisotropyMap,yt=L&&!!m.clearcoatMap,ot=L&&!!m.clearcoatNormalMap,lt=L&&!!m.clearcoatRoughnessMap,It=k&&!!m.iridescenceMap,at=k&&!!m.iridescenceThicknessMap,Vt=X&&!!m.sheenColorMap,wt=X&&!!m.sheenRoughnessMap,_t=!!m.specularMap,bt=!!m.specularColorMap,Ct=!!m.specularIntensityMap,Ht=Q&&!!m.transmissionMap,Ut=Q&&!!m.thicknessMap,Qt=!!m.gradientMap,O=!!m.alphaMap,pt=m.alphaTest>0,Z=!!m.alphaHash,gt=!!m.extensions,ct=_n;m.toneMapped&&(xt===null||xt.isXRRenderTarget===!0)&&(ct=n.toneMapping);let Rt={isWebGL2:u,shaderID:K,shaderType:m.type,shaderName:m.name,vertexShader:G,fragmentShader:q,defines:m.defines,customVertexShaderID:et,customFragmentShaderID:ut,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:x,batching:Pt,instancing:dt,instancingColor:dt&&S.instanceColor!==null,instancingMorph:dt&&S.morphTexture!==null,supportsVertexTextures:g,outputColorSpace:xt===null?n.outputColorSpace:xt.isXRRenderTarget===!0?xt.texture.colorSpace:wn,alphaToCoverage:!!m.alphaToCoverage,map:Mt,matcap:z,envMap:ht,envMapMode:ht&&B.mapping,envMapCubeUVHeight:U,aoMap:$,lightMap:st,bumpMap:nt,normalMap:St,displacementMap:g&&Et,emissiveMap:mt,normalMapObjectSpace:St&&m.normalMapType===ih,normalMapTangentSpace:St&&m.normalMapType===nh,metalnessMap:Bt,roughnessMap:C,anisotropy:_,anisotropyMap:ft,clearcoat:L,clearcoatMap:yt,clearcoatNormalMap:ot,clearcoatRoughnessMap:lt,iridescence:k,iridescenceMap:It,iridescenceThicknessMap:at,sheen:X,sheenColorMap:Vt,sheenRoughnessMap:wt,specularMap:_t,specularColorMap:bt,specularIntensityMap:Ct,transmission:Q,transmissionMap:Ht,thicknessMap:Ut,gradientMap:Qt,opaque:m.transparent===!1&&m.blending===An&&m.alphaToCoverage===!1,alphaMap:O,alphaTest:pt,alphaHash:Z,combine:m.combine,mapUv:Mt&&p(m.map.channel),aoMapUv:$&&p(m.aoMap.channel),lightMapUv:st&&p(m.lightMap.channel),bumpMapUv:nt&&p(m.bumpMap.channel),normalMapUv:St&&p(m.normalMap.channel),displacementMapUv:Et&&p(m.displacementMap.channel),emissiveMapUv:mt&&p(m.emissiveMap.channel),metalnessMapUv:Bt&&p(m.metalnessMap.channel),roughnessMapUv:C&&p(m.roughnessMap.channel),anisotropyMapUv:ft&&p(m.anisotropyMap.channel),clearcoatMapUv:yt&&p(m.clearcoatMap.channel),clearcoatNormalMapUv:ot&&p(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:lt&&p(m.clearcoatRoughnessMap.channel),iridescenceMapUv:It&&p(m.iridescenceMap.channel),iridescenceThicknessMapUv:at&&p(m.iridescenceThicknessMap.channel),sheenColorMapUv:Vt&&p(m.sheenColorMap.channel),sheenRoughnessMapUv:wt&&p(m.sheenRoughnessMap.channel),specularMapUv:_t&&p(m.specularMap.channel),specularColorMapUv:bt&&p(m.specularColorMap.channel),specularIntensityMapUv:Ct&&p(m.specularIntensityMap.channel),transmissionMapUv:Ht&&p(m.transmissionMap.channel),thicknessMapUv:Ut&&p(m.thicknessMap.channel),alphaMapUv:O&&p(m.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(St||_),vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:S.isPoints===!0&&!!I.attributes.uv&&(Mt||O),fog:!!F,useFog:m.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:m.flatShading===!0,sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:d,skinning:S.isSkinnedMesh===!0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:rt,morphTextureStride:vt,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:m.dithering,shadowMapEnabled:n.shadowMap.enabled&&H.length>0,shadowMapType:n.shadowMap.type,toneMapping:ct,useLegacyLights:n._useLegacyLights,decodeVideoTexture:Mt&&m.map.isVideoTexture===!0&&Kt.getTransfer(m.map.colorSpace)===ee,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===ge,flipSided:m.side===Re,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionDerivatives:gt&&m.extensions.derivatives===!0,extensionFragDepth:gt&&m.extensions.fragDepth===!0,extensionDrawBuffers:gt&&m.extensions.drawBuffers===!0,extensionShaderTextureLOD:gt&&m.extensions.shaderTextureLOD===!0,extensionClipCullDistance:gt&&m.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:gt&&m.extensions.multiDraw===!0&&i.has("WEBGL_multi_draw"),rendererExtensionFragDepth:u||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:u||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:u||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Rt.vertexUv1s=c.has(1),Rt.vertexUv2s=c.has(2),Rt.vertexUv3s=c.has(3),c.clear(),Rt}function M(m){let A=[];if(m.shaderID?A.push(m.shaderID):(A.push(m.customVertexShaderID),A.push(m.customFragmentShaderID)),m.defines!==void 0)for(let H in m.defines)A.push(H),A.push(m.defines[H]);return m.isRawShaderMaterial===!1&&(y(A,m),E(A,m),A.push(n.outputColorSpace)),A.push(m.customProgramCacheKey),A.join()}function y(m,A){m.push(A.precision),m.push(A.outputColorSpace),m.push(A.envMapMode),m.push(A.envMapCubeUVHeight),m.push(A.mapUv),m.push(A.alphaMapUv),m.push(A.lightMapUv),m.push(A.aoMapUv),m.push(A.bumpMapUv),m.push(A.normalMapUv),m.push(A.displacementMapUv),m.push(A.emissiveMapUv),m.push(A.metalnessMapUv),m.push(A.roughnessMapUv),m.push(A.anisotropyMapUv),m.push(A.clearcoatMapUv),m.push(A.clearcoatNormalMapUv),m.push(A.clearcoatRoughnessMapUv),m.push(A.iridescenceMapUv),m.push(A.iridescenceThicknessMapUv),m.push(A.sheenColorMapUv),m.push(A.sheenRoughnessMapUv),m.push(A.specularMapUv),m.push(A.specularColorMapUv),m.push(A.specularIntensityMapUv),m.push(A.transmissionMapUv),m.push(A.thicknessMapUv),m.push(A.combine),m.push(A.fogExp2),m.push(A.sizeAttenuation),m.push(A.morphTargetsCount),m.push(A.morphAttributeCount),m.push(A.numDirLights),m.push(A.numPointLights),m.push(A.numSpotLights),m.push(A.numSpotLightMaps),m.push(A.numHemiLights),m.push(A.numRectAreaLights),m.push(A.numDirLightShadows),m.push(A.numPointLightShadows),m.push(A.numSpotLightShadows),m.push(A.numSpotLightShadowsWithMaps),m.push(A.numLightProbes),m.push(A.shadowMapType),m.push(A.toneMapping),m.push(A.numClippingPlanes),m.push(A.numClipIntersection),m.push(A.depthPacking)}function E(m,A){o.disableAll(),A.isWebGL2&&o.enable(0),A.supportsVertexTextures&&o.enable(1),A.instancing&&o.enable(2),A.instancingColor&&o.enable(3),A.instancingMorph&&o.enable(4),A.matcap&&o.enable(5),A.envMap&&o.enable(6),A.normalMapObjectSpace&&o.enable(7),A.normalMapTangentSpace&&o.enable(8),A.clearcoat&&o.enable(9),A.iridescence&&o.enable(10),A.alphaTest&&o.enable(11),A.vertexColors&&o.enable(12),A.vertexAlphas&&o.enable(13),A.vertexUv1s&&o.enable(14),A.vertexUv2s&&o.enable(15),A.vertexUv3s&&o.enable(16),A.vertexTangents&&o.enable(17),A.anisotropy&&o.enable(18),A.alphaHash&&o.enable(19),A.batching&&o.enable(20),m.push(o.mask),o.disableAll(),A.fog&&o.enable(0),A.useFog&&o.enable(1),A.flatShading&&o.enable(2),A.logarithmicDepthBuffer&&o.enable(3),A.skinning&&o.enable(4),A.morphTargets&&o.enable(5),A.morphNormals&&o.enable(6),A.morphColors&&o.enable(7),A.premultipliedAlpha&&o.enable(8),A.shadowMapEnabled&&o.enable(9),A.useLegacyLights&&o.enable(10),A.doubleSided&&o.enable(11),A.flipSided&&o.enable(12),A.useDepthPacking&&o.enable(13),A.dithering&&o.enable(14),A.transmission&&o.enable(15),A.sheen&&o.enable(16),A.opaque&&o.enable(17),A.pointsUvs&&o.enable(18),A.decodeVideoTexture&&o.enable(19),A.alphaToCoverage&&o.enable(20),m.push(o.mask)}function R(m){let A=v[m.type],H;if(A){let P=Je[A];H=Rh.clone(P.uniforms)}else H=m.uniforms;return H}function T(m,A){let H;for(let P=0,S=h.length;P<S;P++){let F=h[P];if(F.cacheKey===A){H=F,++H.usedTimes;break}}return H===void 0&&(H=new kp(n,A,m,r),h.push(H)),H}function b(m){if(--m.usedTimes===0){let A=h.indexOf(m);h[A]=h[h.length-1],h.pop(),m.destroy()}}function V(m){l.remove(m)}function W(){l.dispose()}return{getParameters:f,getProgramCacheKey:M,getUniforms:R,acquireProgram:T,releaseProgram:b,releaseShaderCache:V,programs:h,dispose:W}}function Gp(){let n=new WeakMap;function t(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function e(r){n.delete(r)}function i(r,a,o){n.get(r)[a]=o}function s(){n=new WeakMap}return{get:t,remove:e,update:i,dispose:s}}function Wp(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function ja(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function $a(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u,d,g,x,v,p){let f=n[t];return f===void 0?(f={id:u.id,object:u,geometry:d,material:g,groupOrder:x,renderOrder:u.renderOrder,z:v,group:p},n[t]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=g,f.groupOrder=x,f.renderOrder=u.renderOrder,f.z=v,f.group=p),t++,f}function o(u,d,g,x,v,p){let f=a(u,d,g,x,v,p);g.transmission>0?i.push(f):g.transparent===!0?s.push(f):e.push(f)}function l(u,d,g,x,v,p){let f=a(u,d,g,x,v,p);g.transmission>0?i.unshift(f):g.transparent===!0?s.unshift(f):e.unshift(f)}function c(u,d){e.length>1&&e.sort(u||Wp),i.length>1&&i.sort(d||ja),s.length>1&&s.sort(d||ja)}function h(){for(let u=t,d=n.length;u<d;u++){let g=n[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function Yp(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new $a,n.set(i,[a])):s>=r.length?(a=new $a,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function Xp(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new N,color:new Ft};break;case"SpotLight":e={position:new N,direction:new N,color:new Ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new Ft,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new Ft,groundColor:new Ft};break;case"RectAreaLight":e={color:new Ft,position:new N,halfWidth:new N,halfHeight:new N};break}return n[t.id]=e,e}}}function Qp(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Jp=0;function Zp(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Kp(n,t){let e=new Xp,i=Qp(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new N);let r=new N,a=new he,o=new he;function l(h,u){let d=0,g=0,x=0;for(let H=0;H<9;H++)s.probe[H].set(0,0,0);let v=0,p=0,f=0,M=0,y=0,E=0,R=0,T=0,b=0,V=0,W=0;h.sort(Zp);let m=u===!0?Math.PI:1;for(let H=0,P=h.length;H<P;H++){let S=h[H],F=S.color,I=S.intensity,D=S.distance,B=S.shadow&&S.shadow.map?S.shadow.map.texture:null;if(S.isAmbientLight)d+=F.r*I*m,g+=F.g*I*m,x+=F.b*I*m;else if(S.isLightProbe){for(let U=0;U<9;U++)s.probe[U].addScaledVector(S.sh.coefficients[U],I);W++}else if(S.isDirectionalLight){let U=e.get(S);if(U.color.copy(S.color).multiplyScalar(S.intensity*m),S.castShadow){let K=S.shadow,it=i.get(S);it.shadowBias=K.bias,it.shadowNormalBias=K.normalBias,it.shadowRadius=K.radius,it.shadowMapSize=K.mapSize,s.directionalShadow[v]=it,s.directionalShadowMap[v]=B,s.directionalShadowMatrix[v]=S.shadow.matrix,E++}s.directional[v]=U,v++}else if(S.isSpotLight){let U=e.get(S);U.position.setFromMatrixPosition(S.matrixWorld),U.color.copy(F).multiplyScalar(I*m),U.distance=D,U.coneCos=Math.cos(S.angle),U.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),U.decay=S.decay,s.spot[f]=U;let K=S.shadow;if(S.map&&(s.spotLightMap[b]=S.map,b++,K.updateMatrices(S),S.castShadow&&V++),s.spotLightMatrix[f]=K.matrix,S.castShadow){let it=i.get(S);it.shadowBias=K.bias,it.shadowNormalBias=K.normalBias,it.shadowRadius=K.radius,it.shadowMapSize=K.mapSize,s.spotShadow[f]=it,s.spotShadowMap[f]=B,T++}f++}else if(S.isRectAreaLight){let U=e.get(S);U.color.copy(F).multiplyScalar(I),U.halfWidth.set(S.width*.5,0,0),U.halfHeight.set(0,S.height*.5,0),s.rectArea[M]=U,M++}else if(S.isPointLight){let U=e.get(S);if(U.color.copy(S.color).multiplyScalar(S.intensity*m),U.distance=S.distance,U.decay=S.decay,S.castShadow){let K=S.shadow,it=i.get(S);it.shadowBias=K.bias,it.shadowNormalBias=K.normalBias,it.shadowRadius=K.radius,it.shadowMapSize=K.mapSize,it.shadowCameraNear=K.camera.near,it.shadowCameraFar=K.camera.far,s.pointShadow[p]=it,s.pointShadowMap[p]=B,s.pointShadowMatrix[p]=S.shadow.matrix,R++}s.point[p]=U,p++}else if(S.isHemisphereLight){let U=e.get(S);U.skyColor.copy(S.color).multiplyScalar(I*m),U.groundColor.copy(S.groundColor).multiplyScalar(I*m),s.hemi[y]=U,y++}}M>0&&(t.isWebGL2?n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=At.LTC_FLOAT_1,s.rectAreaLTC2=At.LTC_FLOAT_2):(s.rectAreaLTC1=At.LTC_HALF_1,s.rectAreaLTC2=At.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=At.LTC_FLOAT_1,s.rectAreaLTC2=At.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=At.LTC_HALF_1,s.rectAreaLTC2=At.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=d,s.ambient[1]=g,s.ambient[2]=x;let A=s.hash;(A.directionalLength!==v||A.pointLength!==p||A.spotLength!==f||A.rectAreaLength!==M||A.hemiLength!==y||A.numDirectionalShadows!==E||A.numPointShadows!==R||A.numSpotShadows!==T||A.numSpotMaps!==b||A.numLightProbes!==W)&&(s.directional.length=v,s.spot.length=f,s.rectArea.length=M,s.point.length=p,s.hemi.length=y,s.directionalShadow.length=E,s.directionalShadowMap.length=E,s.pointShadow.length=R,s.pointShadowMap.length=R,s.spotShadow.length=T,s.spotShadowMap.length=T,s.directionalShadowMatrix.length=E,s.pointShadowMatrix.length=R,s.spotLightMatrix.length=T+b-V,s.spotLightMap.length=b,s.numSpotLightShadowsWithMaps=V,s.numLightProbes=W,A.directionalLength=v,A.pointLength=p,A.spotLength=f,A.rectAreaLength=M,A.hemiLength=y,A.numDirectionalShadows=E,A.numPointShadows=R,A.numSpotShadows=T,A.numSpotMaps=b,A.numLightProbes=W,s.version=Jp++)}function c(h,u){let d=0,g=0,x=0,v=0,p=0,f=u.matrixWorldInverse;for(let M=0,y=h.length;M<y;M++){let E=h[M];if(E.isDirectionalLight){let R=s.directional[d];R.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(f),d++}else if(E.isSpotLight){let R=s.spot[x];R.position.setFromMatrixPosition(E.matrixWorld),R.position.applyMatrix4(f),R.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(f),x++}else if(E.isRectAreaLight){let R=s.rectArea[v];R.position.setFromMatrixPosition(E.matrixWorld),R.position.applyMatrix4(f),o.identity(),a.copy(E.matrixWorld),a.premultiply(f),o.extractRotation(a),R.halfWidth.set(E.width*.5,0,0),R.halfHeight.set(0,E.height*.5,0),R.halfWidth.applyMatrix4(o),R.halfHeight.applyMatrix4(o),v++}else if(E.isPointLight){let R=s.point[g];R.position.setFromMatrixPosition(E.matrixWorld),R.position.applyMatrix4(f),g++}else if(E.isHemisphereLight){let R=s.hemi[p];R.direction.setFromMatrixPosition(E.matrixWorld),R.direction.transformDirection(f),p++}}}return{setup:l,setupView:c,state:s}}function tl(n,t){let e=new Kp(n,t),i=[],s=[];function r(){i.length=0,s.length=0}function a(u){i.push(u)}function o(u){s.push(u)}function l(u){e.setup(i,u)}function c(u){e.setupView(i,u)}return{init:r,state:{lightsArray:i,shadowsArray:s,lights:e},setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function jp(n,t){let e=new WeakMap;function i(r,a=0){let o=e.get(r),l;return o===void 0?(l=new tl(n,t),e.set(r,[l])):a>=o.length?(l=new tl(n,t),o.push(l)):l=o[a],l}function s(){e=new WeakMap}return{get:i,dispose:s}}var Zr=class extends Gn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=th,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Kr=class extends Gn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},$p=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,tm=`uniform sampler2D shadow_pass;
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
}`;function em(n,t,e){let i=new Is,s=new zt,r=new zt,a=new xe,o=new Zr({depthPacking:eh}),l=new Kr,c={},h=e.maxTextureSize,u={[Ke]:Re,[Re]:Ke,[ge]:ge},d=new re({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new zt},radius:{value:4}},vertexShader:$p,fragmentShader:tm}),g=d.clone();g.defines.HORIZONTAL_PASS=1;let x=new $t;x.setAttribute("position",new Jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new jt(x,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rl;let f=this.type;this.render=function(T,b,V){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;let W=n.getRenderTarget(),m=n.getActiveCubeFace(),A=n.getActiveMipmapLevel(),H=n.state;H.setBlending(yn),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let P=f!==rn&&this.type===rn,S=f===rn&&this.type!==rn;for(let F=0,I=T.length;F<I;F++){let D=T[F],B=D.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",D,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let U=B.getFrameExtents();if(s.multiply(U),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/U.x),s.x=r.x*U.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/U.y),s.y=r.y*U.y,B.mapSize.y=r.y)),B.map===null||P===!0||S===!0){let it=this.type!==rn?{minFilter:Se,magFilter:Se}:{};B.map!==null&&B.map.dispose(),B.map=new ln(s.x,s.y,it),B.map.texture.name=D.name+".shadowMap",B.camera.updateProjectionMatrix()}n.setRenderTarget(B.map),n.clear();let K=B.getViewportCount();for(let it=0;it<K;it++){let rt=B.getViewport(it);a.set(r.x*rt.x,r.y*rt.y,r.x*rt.z,r.y*rt.w),H.viewport(a),B.updateMatrices(D,it),i=B.getFrustum(),E(b,V,B.camera,D,this.type)}B.isPointLightShadow!==!0&&this.type===rn&&M(B,V),B.needsUpdate=!1}f=this.type,p.needsUpdate=!1,n.setRenderTarget(W,m,A)};function M(T,b){let V=t.update(v);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,g.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,g.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new ln(s.x,s.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(b,null,V,d,v,null),g.uniforms.shadow_pass.value=T.mapPass.texture,g.uniforms.resolution.value=T.mapSize,g.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(b,null,V,g,v,null)}function y(T,b,V,W){let m=null,A=V.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(A!==void 0)m=A;else if(m=V.isPointLight===!0?l:o,n.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0){let H=m.uuid,P=b.uuid,S=c[H];S===void 0&&(S={},c[H]=S);let F=S[P];F===void 0&&(F=m.clone(),S[P]=F,b.addEventListener("dispose",R)),m=F}if(m.visible=b.visible,m.wireframe=b.wireframe,W===rn?m.side=b.shadowSide!==null?b.shadowSide:b.side:m.side=b.shadowSide!==null?b.shadowSide:u[b.side],m.alphaMap=b.alphaMap,m.alphaTest=b.alphaTest,m.map=b.map,m.clipShadows=b.clipShadows,m.clippingPlanes=b.clippingPlanes,m.clipIntersection=b.clipIntersection,m.displacementMap=b.displacementMap,m.displacementScale=b.displacementScale,m.displacementBias=b.displacementBias,m.wireframeLinewidth=b.wireframeLinewidth,m.linewidth=b.linewidth,V.isPointLight===!0&&m.isMeshDistanceMaterial===!0){let H=n.properties.get(m);H.light=V}return m}function E(T,b,V,W,m){if(T.visible===!1)return;if(T.layers.test(b.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&m===rn)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,T.matrixWorld);let P=t.update(T),S=T.material;if(Array.isArray(S)){let F=P.groups;for(let I=0,D=F.length;I<D;I++){let B=F[I],U=S[B.materialIndex];if(U&&U.visible){let K=y(T,U,W,m);T.onBeforeShadow(n,T,b,V,P,K,B),n.renderBufferDirect(V,null,P,K,T,B),T.onAfterShadow(n,T,b,V,P,K,B)}}}else if(S.visible){let F=y(T,S,W,m);T.onBeforeShadow(n,T,b,V,P,F,null),n.renderBufferDirect(V,null,P,F,T,null),T.onAfterShadow(n,T,b,V,P,F,null)}}let H=T.children;for(let P=0,S=H.length;P<S;P++)E(H[P],b,V,W,m)}function R(T){T.target.removeEventListener("dispose",R);for(let V in c){let W=c[V],m=T.target.uuid;m in W&&(W[m].dispose(),delete W[m])}}}function nm(n,t,e){let i=e.isWebGL2;function s(){let O=!1,pt=new xe,Z=null,gt=new xe(0,0,0,0);return{setMask:function(ct){Z!==ct&&!O&&(n.colorMask(ct,ct,ct,ct),Z=ct)},setLocked:function(ct){O=ct},setClear:function(ct,Rt,Xt,ae,_e){_e===!0&&(ct*=ae,Rt*=ae,Xt*=ae),pt.set(ct,Rt,Xt,ae),gt.equals(pt)===!1&&(n.clearColor(ct,Rt,Xt,ae),gt.copy(pt))},reset:function(){O=!1,Z=null,gt.set(-1,0,0,0)}}}function r(){let O=!1,pt=null,Z=null,gt=null;return{setTest:function(ct){ct?dt(n.DEPTH_TEST):Pt(n.DEPTH_TEST)},setMask:function(ct){pt!==ct&&!O&&(n.depthMask(ct),pt=ct)},setFunc:function(ct){if(Z!==ct){switch(ct){case Pc:n.depthFunc(n.NEVER);break;case Ic:n.depthFunc(n.ALWAYS);break;case Lc:n.depthFunc(n.LESS);break;case ms:n.depthFunc(n.LEQUAL);break;case Dc:n.depthFunc(n.EQUAL);break;case Vc:n.depthFunc(n.GEQUAL);break;case Uc:n.depthFunc(n.GREATER);break;case Nc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Z=ct}},setLocked:function(ct){O=ct},setClear:function(ct){gt!==ct&&(n.clearDepth(ct),gt=ct)},reset:function(){O=!1,pt=null,Z=null,gt=null}}}function a(){let O=!1,pt=null,Z=null,gt=null,ct=null,Rt=null,Xt=null,ae=null,_e=null;return{setTest:function(Zt){O||(Zt?dt(n.STENCIL_TEST):Pt(n.STENCIL_TEST))},setMask:function(Zt){pt!==Zt&&!O&&(n.stencilMask(Zt),pt=Zt)},setFunc:function(Zt,le,we){(Z!==Zt||gt!==le||ct!==we)&&(n.stencilFunc(Zt,le,we),Z=Zt,gt=le,ct=we)},setOp:function(Zt,le,we){(Rt!==Zt||Xt!==le||ae!==we)&&(n.stencilOp(Zt,le,we),Rt=Zt,Xt=le,ae=we)},setLocked:function(Zt){O=Zt},setClear:function(Zt){_e!==Zt&&(n.clearStencil(Zt),_e=Zt)},reset:function(){O=!1,pt=null,Z=null,gt=null,ct=null,Rt=null,Xt=null,ae=null,_e=null}}}let o=new s,l=new r,c=new a,h=new WeakMap,u=new WeakMap,d={},g={},x=new WeakMap,v=[],p=null,f=!1,M=null,y=null,E=null,R=null,T=null,b=null,V=null,W=new Ft(0,0,0),m=0,A=!1,H=null,P=null,S=null,F=null,I=null,D=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,U=0,K=n.getParameter(n.VERSION);K.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec(K)[1]),B=U>=1):K.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),B=U>=2);let it=null,rt={},vt=n.getParameter(n.SCISSOR_BOX),G=n.getParameter(n.VIEWPORT),q=new xe().fromArray(vt),et=new xe().fromArray(G);function ut(O,pt,Z,gt){let ct=new Uint8Array(4),Rt=n.createTexture();n.bindTexture(O,Rt),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Xt=0;Xt<Z;Xt++)i&&(O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY)?n.texImage3D(pt,0,n.RGBA,1,1,gt,0,n.RGBA,n.UNSIGNED_BYTE,ct):n.texImage2D(pt+Xt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ct);return Rt}let xt={};xt[n.TEXTURE_2D]=ut(n.TEXTURE_2D,n.TEXTURE_2D,1),xt[n.TEXTURE_CUBE_MAP]=ut(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(xt[n.TEXTURE_2D_ARRAY]=ut(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),xt[n.TEXTURE_3D]=ut(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),l.setClear(1),c.setClear(0),dt(n.DEPTH_TEST),l.setFunc(ms),Et(!1),mt(Io),dt(n.CULL_FACE),nt(yn);function dt(O){d[O]!==!0&&(n.enable(O),d[O]=!0)}function Pt(O){d[O]!==!1&&(n.disable(O),d[O]=!1)}function Mt(O,pt){return g[O]!==pt?(n.bindFramebuffer(O,pt),g[O]=pt,i&&(O===n.DRAW_FRAMEBUFFER&&(g[n.FRAMEBUFFER]=pt),O===n.FRAMEBUFFER&&(g[n.DRAW_FRAMEBUFFER]=pt)),!0):!1}function z(O,pt){let Z=v,gt=!1;if(O){Z=x.get(pt),Z===void 0&&(Z=[],x.set(pt,Z));let ct=O.textures;if(Z.length!==ct.length||Z[0]!==n.COLOR_ATTACHMENT0){for(let Rt=0,Xt=ct.length;Rt<Xt;Rt++)Z[Rt]=n.COLOR_ATTACHMENT0+Rt;Z.length=ct.length,gt=!0}}else Z[0]!==n.BACK&&(Z[0]=n.BACK,gt=!0);if(gt)if(e.isWebGL2)n.drawBuffers(Z);else if(t.has("WEBGL_draw_buffers")===!0)t.get("WEBGL_draw_buffers").drawBuffersWEBGL(Z);else throw new Error("THREE.WebGLState: Usage of gl.drawBuffers() require WebGL2 or WEBGL_draw_buffers extension")}function ht(O){return p!==O?(n.useProgram(O),p=O,!0):!1}let $={[Bn]:n.FUNC_ADD,[mc]:n.FUNC_SUBTRACT,[gc]:n.FUNC_REVERSE_SUBTRACT};if(i)$[Uo]=n.MIN,$[No]=n.MAX;else{let O=t.get("EXT_blend_minmax");O!==null&&($[Uo]=O.MIN_EXT,$[No]=O.MAX_EXT)}let st={[xc]:n.ZERO,[vc]:n.ONE,[yc]:n.SRC_COLOR,[Pr]:n.SRC_ALPHA,[wc]:n.SRC_ALPHA_SATURATE,[Sc]:n.DST_COLOR,[_c]:n.DST_ALPHA,[Ac]:n.ONE_MINUS_SRC_COLOR,[Ir]:n.ONE_MINUS_SRC_ALPHA,[Ec]:n.ONE_MINUS_DST_COLOR,[Mc]:n.ONE_MINUS_DST_ALPHA,[bc]:n.CONSTANT_COLOR,[Tc]:n.ONE_MINUS_CONSTANT_COLOR,[Cc]:n.CONSTANT_ALPHA,[Rc]:n.ONE_MINUS_CONSTANT_ALPHA};function nt(O,pt,Z,gt,ct,Rt,Xt,ae,_e,Zt){if(O===yn){f===!0&&(Pt(n.BLEND),f=!1);return}if(f===!1&&(dt(n.BLEND),f=!0),O!==pc){if(O!==M||Zt!==A){if((y!==Bn||T!==Bn)&&(n.blendEquation(n.FUNC_ADD),y=Bn,T=Bn),Zt)switch(O){case An:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Lo:n.blendFunc(n.ONE,n.ONE);break;case Do:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Vo:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case An:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Lo:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Do:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Vo:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}E=null,R=null,b=null,V=null,W.set(0,0,0),m=0,M=O,A=Zt}return}ct=ct||pt,Rt=Rt||Z,Xt=Xt||gt,(pt!==y||ct!==T)&&(n.blendEquationSeparate($[pt],$[ct]),y=pt,T=ct),(Z!==E||gt!==R||Rt!==b||Xt!==V)&&(n.blendFuncSeparate(st[Z],st[gt],st[Rt],st[Xt]),E=Z,R=gt,b=Rt,V=Xt),(ae.equals(W)===!1||_e!==m)&&(n.blendColor(ae.r,ae.g,ae.b,_e),W.copy(ae),m=_e),M=O,A=!1}function St(O,pt){O.side===ge?Pt(n.CULL_FACE):dt(n.CULL_FACE);let Z=O.side===Re;pt&&(Z=!Z),Et(Z),O.blending===An&&O.transparent===!1?nt(yn):nt(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),l.setFunc(O.depthFunc),l.setTest(O.depthTest),l.setMask(O.depthWrite),o.setMask(O.colorWrite);let gt=O.stencilWrite;c.setTest(gt),gt&&(c.setMask(O.stencilWriteMask),c.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),c.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),C(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?dt(n.SAMPLE_ALPHA_TO_COVERAGE):Pt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Et(O){H!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),H=O)}function mt(O){O!==uc?(dt(n.CULL_FACE),O!==P&&(O===Io?n.cullFace(n.BACK):O===fc?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Pt(n.CULL_FACE),P=O}function Bt(O){O!==S&&(B&&n.lineWidth(O),S=O)}function C(O,pt,Z){O?(dt(n.POLYGON_OFFSET_FILL),(F!==pt||I!==Z)&&(n.polygonOffset(pt,Z),F=pt,I=Z)):Pt(n.POLYGON_OFFSET_FILL)}function _(O){O?dt(n.SCISSOR_TEST):Pt(n.SCISSOR_TEST)}function L(O){O===void 0&&(O=n.TEXTURE0+D-1),it!==O&&(n.activeTexture(O),it=O)}function k(O,pt,Z){Z===void 0&&(it===null?Z=n.TEXTURE0+D-1:Z=it);let gt=rt[Z];gt===void 0&&(gt={type:void 0,texture:void 0},rt[Z]=gt),(gt.type!==O||gt.texture!==pt)&&(it!==Z&&(n.activeTexture(Z),it=Z),n.bindTexture(O,pt||xt[O]),gt.type=O,gt.texture=pt)}function X(){let O=rt[it];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function Q(){try{n.compressedTexImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ft(){try{n.compressedTexImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function yt(){try{n.texSubImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ot(){try{n.texSubImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function lt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function It(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function at(){try{n.texStorage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Vt(){try{n.texStorage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function wt(){try{n.texImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function _t(){try{n.texImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function bt(O){q.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),q.copy(O))}function Ct(O){et.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),et.copy(O))}function Ht(O,pt){let Z=u.get(pt);Z===void 0&&(Z=new WeakMap,u.set(pt,Z));let gt=Z.get(O);gt===void 0&&(gt=n.getUniformBlockIndex(pt,O.name),Z.set(O,gt))}function Ut(O,pt){let gt=u.get(pt).get(O);h.get(pt)!==gt&&(n.uniformBlockBinding(pt,gt,O.__bindingPointIndex),h.set(pt,gt))}function Qt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),d={},it=null,rt={},g={},x=new WeakMap,v=[],p=null,f=!1,M=null,y=null,E=null,R=null,T=null,b=null,V=null,W=new Ft(0,0,0),m=0,A=!1,H=null,P=null,S=null,F=null,I=null,q.set(0,0,n.canvas.width,n.canvas.height),et.set(0,0,n.canvas.width,n.canvas.height),o.reset(),l.reset(),c.reset()}return{buffers:{color:o,depth:l,stencil:c},enable:dt,disable:Pt,bindFramebuffer:Mt,drawBuffers:z,useProgram:ht,setBlending:nt,setMaterial:St,setFlipSided:Et,setCullFace:mt,setLineWidth:Bt,setPolygonOffset:C,setScissorTest:_,activeTexture:L,bindTexture:k,unbindTexture:X,compressedTexImage2D:Q,compressedTexImage3D:ft,texImage2D:wt,texImage3D:_t,updateUBOMapping:Ht,uniformBlockBinding:Ut,texStorage2D:at,texStorage3D:Vt,texSubImage2D:yt,texSubImage3D:ot,compressedTexSubImage2D:lt,compressedTexSubImage3D:It,scissor:bt,viewport:Ct,reset:Qt}}function im(n,t,e,i,s,r,a){let o=s.isWebGL2,l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new zt,u=new WeakMap,d,g=new WeakMap,x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(C){}function v(C,_){return x?new OffscreenCanvas(C,_):Ms("canvas")}function p(C,_,L,k){let X=1,Q=Bt(C);if((Q.width>k||Q.height>k)&&(X=k/Math.max(Q.width,Q.height)),X<1||_===!0)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let ft=_?Br:Math.floor,yt=ft(X*Q.width),ot=ft(X*Q.height);d===void 0&&(d=v(yt,ot));let lt=L?v(yt,ot):d;return lt.width=yt,lt.height=ot,lt.getContext("2d").drawImage(C,0,0,yt,ot),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+yt+"x"+ot+")."),lt}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),C;return C}function f(C){let _=Bt(C);return ma(_.width)&&ma(_.height)}function M(C){return o?!1:C.wrapS!==Ce||C.wrapT!==Ce||C.minFilter!==Se&&C.minFilter!==me}function y(C,_){return C.generateMipmaps&&_&&C.minFilter!==Se&&C.minFilter!==me}function E(C){n.generateMipmap(C)}function R(C,_,L,k,X=!1){if(o===!1)return _;if(C!==null){if(n[C]!==void 0)return n[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Q=_;if(_===n.RED&&(L===n.FLOAT&&(Q=n.R32F),L===n.HALF_FLOAT&&(Q=n.R16F),L===n.UNSIGNED_BYTE&&(Q=n.R8)),_===n.RED_INTEGER&&(L===n.UNSIGNED_BYTE&&(Q=n.R8UI),L===n.UNSIGNED_SHORT&&(Q=n.R16UI),L===n.UNSIGNED_INT&&(Q=n.R32UI),L===n.BYTE&&(Q=n.R8I),L===n.SHORT&&(Q=n.R16I),L===n.INT&&(Q=n.R32I)),_===n.RG&&(L===n.FLOAT&&(Q=n.RG32F),L===n.HALF_FLOAT&&(Q=n.RG16F),L===n.UNSIGNED_BYTE&&(Q=n.RG8)),_===n.RG_INTEGER&&(L===n.UNSIGNED_BYTE&&(Q=n.RG8UI),L===n.UNSIGNED_SHORT&&(Q=n.RG16UI),L===n.UNSIGNED_INT&&(Q=n.RG32UI),L===n.BYTE&&(Q=n.RG8I),L===n.SHORT&&(Q=n.RG16I),L===n.INT&&(Q=n.RG32I)),_===n.RGBA){let ft=X?vs:Kt.getTransfer(k);L===n.FLOAT&&(Q=n.RGBA32F),L===n.HALF_FLOAT&&(Q=n.RGBA16F),L===n.UNSIGNED_BYTE&&(Q=ft===ee?n.SRGB8_ALPHA8:n.RGBA8),L===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),L===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function T(C,_,L){return y(C,L)===!0||C.isFramebufferTexture&&C.minFilter!==Se&&C.minFilter!==me?Math.log2(Math.max(_.width,_.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?_.mipmaps.length:1}function b(C){return C===Se||C===Fo||C===Ci?n.NEAREST:n.LINEAR}function V(C){let _=C.target;_.removeEventListener("dispose",V),m(_),_.isVideoTexture&&u.delete(_)}function W(C){let _=C.target;_.removeEventListener("dispose",W),H(_)}function m(C){let _=i.get(C);if(_.__webglInit===void 0)return;let L=C.source,k=g.get(L);if(k){let X=k[_.__cacheKey];X.usedTimes--,X.usedTimes===0&&A(C),Object.keys(k).length===0&&g.delete(L)}i.remove(C)}function A(C){let _=i.get(C);n.deleteTexture(_.__webglTexture);let L=C.source,k=g.get(L);delete k[_.__cacheKey],a.memory.textures--}function H(C){let _=i.get(C);if(C.depthTexture&&C.depthTexture.dispose(),C.isWebGLCubeRenderTarget)for(let k=0;k<6;k++){if(Array.isArray(_.__webglFramebuffer[k]))for(let X=0;X<_.__webglFramebuffer[k].length;X++)n.deleteFramebuffer(_.__webglFramebuffer[k][X]);else n.deleteFramebuffer(_.__webglFramebuffer[k]);_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer[k])}else{if(Array.isArray(_.__webglFramebuffer))for(let k=0;k<_.__webglFramebuffer.length;k++)n.deleteFramebuffer(_.__webglFramebuffer[k]);else n.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&n.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let k=0;k<_.__webglColorRenderbuffer.length;k++)_.__webglColorRenderbuffer[k]&&n.deleteRenderbuffer(_.__webglColorRenderbuffer[k]);_.__webglDepthRenderbuffer&&n.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let L=C.textures;for(let k=0,X=L.length;k<X;k++){let Q=i.get(L[k]);Q.__webglTexture&&(n.deleteTexture(Q.__webglTexture),a.memory.textures--),i.remove(L[k])}i.remove(C)}let P=0;function S(){P=0}function F(){let C=P;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),P+=1,C}function I(C){let _=[];return _.push(C.wrapS),_.push(C.wrapT),_.push(C.wrapR||0),_.push(C.magFilter),_.push(C.minFilter),_.push(C.anisotropy),_.push(C.internalFormat),_.push(C.format),_.push(C.type),_.push(C.generateMipmaps),_.push(C.premultiplyAlpha),_.push(C.flipY),_.push(C.unpackAlignment),_.push(C.colorSpace),_.join()}function D(C,_){let L=i.get(C);if(C.isVideoTexture&&Et(C),C.isRenderTargetTexture===!1&&C.version>0&&L.__version!==C.version){let k=C.image;if(k===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(k.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{et(L,C,_);return}}e.bindTexture(n.TEXTURE_2D,L.__webglTexture,n.TEXTURE0+_)}function B(C,_){let L=i.get(C);if(C.version>0&&L.__version!==C.version){et(L,C,_);return}e.bindTexture(n.TEXTURE_2D_ARRAY,L.__webglTexture,n.TEXTURE0+_)}function U(C,_){let L=i.get(C);if(C.version>0&&L.__version!==C.version){et(L,C,_);return}e.bindTexture(n.TEXTURE_3D,L.__webglTexture,n.TEXTURE0+_)}function K(C,_){let L=i.get(C);if(C.version>0&&L.__version!==C.version){ut(L,C,_);return}e.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+_)}let it={[Vr]:n.REPEAT,[Ce]:n.CLAMP_TO_EDGE,[Ur]:n.MIRRORED_REPEAT},rt={[Se]:n.NEAREST,[Fo]:n.NEAREST_MIPMAP_NEAREST,[Ci]:n.NEAREST_MIPMAP_LINEAR,[me]:n.LINEAR,[Ks]:n.LINEAR_MIPMAP_NEAREST,[zn]:n.LINEAR_MIPMAP_LINEAR},vt={[sh]:n.NEVER,[hh]:n.ALWAYS,[rh]:n.LESS,[ml]:n.LEQUAL,[oh]:n.EQUAL,[ch]:n.GEQUAL,[ah]:n.GREATER,[lh]:n.NOTEQUAL};function G(C,_,L){if(_.type===on&&t.has("OES_texture_float_linear")===!1&&(_.magFilter===me||_.magFilter===Ks||_.magFilter===Ci||_.magFilter===zn||_.minFilter===me||_.minFilter===Ks||_.minFilter===Ci||_.minFilter===zn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),L?(n.texParameteri(C,n.TEXTURE_WRAP_S,it[_.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,it[_.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,it[_.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,rt[_.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,rt[_.minFilter])):(n.texParameteri(C,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(C,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(_.wrapS!==Ce||_.wrapT!==Ce)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(C,n.TEXTURE_MAG_FILTER,b(_.magFilter)),n.texParameteri(C,n.TEXTURE_MIN_FILTER,b(_.minFilter)),_.minFilter!==Se&&_.minFilter!==me&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),_.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,vt[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Se||_.minFilter!==Ci&&_.minFilter!==zn||_.type===on&&t.has("OES_texture_float_linear")===!1||o===!1&&_.type===Ui&&t.has("OES_texture_half_float_linear")===!1)return;if(_.anisotropy>1||i.get(_).__currentAnisotropy){let k=t.get("EXT_texture_filter_anisotropic");n.texParameterf(C,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy}}}function q(C,_){let L=!1;C.__webglInit===void 0&&(C.__webglInit=!0,_.addEventListener("dispose",V));let k=_.source,X=g.get(k);X===void 0&&(X={},g.set(k,X));let Q=I(_);if(Q!==C.__cacheKey){X[Q]===void 0&&(X[Q]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,L=!0),X[Q].usedTimes++;let ft=X[C.__cacheKey];ft!==void 0&&(X[C.__cacheKey].usedTimes--,ft.usedTimes===0&&A(_)),C.__cacheKey=Q,C.__webglTexture=X[Q].texture}return L}function et(C,_,L){let k=n.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(k=n.TEXTURE_2D_ARRAY),_.isData3DTexture&&(k=n.TEXTURE_3D);let X=q(C,_),Q=_.source;e.bindTexture(k,C.__webglTexture,n.TEXTURE0+L);let ft=i.get(Q);if(Q.version!==ft.__version||X===!0){e.activeTexture(n.TEXTURE0+L);let yt=Kt.getPrimaries(Kt.workingColorSpace),ot=_.colorSpace===Ze?null:Kt.getPrimaries(_.colorSpace),lt=_.colorSpace===Ze||yt===ot?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt);let It=M(_)&&f(_.image)===!1,at=p(_.image,It,!1,s.maxTextureSize);at=mt(_,at);let Vt=f(at)||o,wt=r.convert(_.format,_.colorSpace),_t=r.convert(_.type),bt=R(_.internalFormat,wt,_t,_.colorSpace,_.isVideoTexture);G(k,_,Vt);let Ct,Ht=_.mipmaps,Ut=o&&_.isVideoTexture!==!0&&bt!==pl,Qt=ft.__version===void 0||X===!0,O=Q.dataReady,pt=T(_,at,Vt);if(_.isDepthTexture)bt=n.DEPTH_COMPONENT,o?_.type===on?bt=n.DEPTH_COMPONENT32F:_.type===xn?bt=n.DEPTH_COMPONENT24:_.type===kn?bt=n.DEPTH24_STENCIL8:bt=n.DEPTH_COMPONENT16:_.type===on&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),_.format===Hn&&bt===n.DEPTH_COMPONENT&&_.type!==xo&&_.type!==xn&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),_.type=xn,_t=r.convert(_.type)),_.format===Ai&&bt===n.DEPTH_COMPONENT&&(bt=n.DEPTH_STENCIL,_.type!==kn&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),_.type=kn,_t=r.convert(_.type))),Qt&&(Ut?e.texStorage2D(n.TEXTURE_2D,1,bt,at.width,at.height):e.texImage2D(n.TEXTURE_2D,0,bt,at.width,at.height,0,wt,_t,null));else if(_.isDataTexture)if(Ht.length>0&&Vt){Ut&&Qt&&e.texStorage2D(n.TEXTURE_2D,pt,bt,Ht[0].width,Ht[0].height);for(let Z=0,gt=Ht.length;Z<gt;Z++)Ct=Ht[Z],Ut?O&&e.texSubImage2D(n.TEXTURE_2D,Z,0,0,Ct.width,Ct.height,wt,_t,Ct.data):e.texImage2D(n.TEXTURE_2D,Z,bt,Ct.width,Ct.height,0,wt,_t,Ct.data);_.generateMipmaps=!1}else Ut?(Qt&&e.texStorage2D(n.TEXTURE_2D,pt,bt,at.width,at.height),O&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,at.width,at.height,wt,_t,at.data)):e.texImage2D(n.TEXTURE_2D,0,bt,at.width,at.height,0,wt,_t,at.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){Ut&&Qt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,pt,bt,Ht[0].width,Ht[0].height,at.depth);for(let Z=0,gt=Ht.length;Z<gt;Z++)Ct=Ht[Z],_.format!==Xe?wt!==null?Ut?O&&e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Z,0,0,0,Ct.width,Ct.height,at.depth,wt,Ct.data,0,0):e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Z,bt,Ct.width,Ct.height,at.depth,0,Ct.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ut?O&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Z,0,0,0,Ct.width,Ct.height,at.depth,wt,_t,Ct.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Z,bt,Ct.width,Ct.height,at.depth,0,wt,_t,Ct.data)}else{Ut&&Qt&&e.texStorage2D(n.TEXTURE_2D,pt,bt,Ht[0].width,Ht[0].height);for(let Z=0,gt=Ht.length;Z<gt;Z++)Ct=Ht[Z],_.format!==Xe?wt!==null?Ut?O&&e.compressedTexSubImage2D(n.TEXTURE_2D,Z,0,0,Ct.width,Ct.height,wt,Ct.data):e.compressedTexImage2D(n.TEXTURE_2D,Z,bt,Ct.width,Ct.height,0,Ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ut?O&&e.texSubImage2D(n.TEXTURE_2D,Z,0,0,Ct.width,Ct.height,wt,_t,Ct.data):e.texImage2D(n.TEXTURE_2D,Z,bt,Ct.width,Ct.height,0,wt,_t,Ct.data)}else if(_.isDataArrayTexture)Ut?(Qt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,pt,bt,at.width,at.height,at.depth),O&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,wt,_t,at.data)):e.texImage3D(n.TEXTURE_2D_ARRAY,0,bt,at.width,at.height,at.depth,0,wt,_t,at.data);else if(_.isData3DTexture)Ut?(Qt&&e.texStorage3D(n.TEXTURE_3D,pt,bt,at.width,at.height,at.depth),O&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,wt,_t,at.data)):e.texImage3D(n.TEXTURE_3D,0,bt,at.width,at.height,at.depth,0,wt,_t,at.data);else if(_.isFramebufferTexture){if(Qt)if(Ut)e.texStorage2D(n.TEXTURE_2D,pt,bt,at.width,at.height);else{let Z=at.width,gt=at.height;for(let ct=0;ct<pt;ct++)e.texImage2D(n.TEXTURE_2D,ct,bt,Z,gt,0,wt,_t,null),Z>>=1,gt>>=1}}else if(Ht.length>0&&Vt){if(Ut&&Qt){let Z=Bt(Ht[0]);e.texStorage2D(n.TEXTURE_2D,pt,bt,Z.width,Z.height)}for(let Z=0,gt=Ht.length;Z<gt;Z++)Ct=Ht[Z],Ut?O&&e.texSubImage2D(n.TEXTURE_2D,Z,0,0,wt,_t,Ct):e.texImage2D(n.TEXTURE_2D,Z,bt,wt,_t,Ct);_.generateMipmaps=!1}else if(Ut){if(Qt){let Z=Bt(at);e.texStorage2D(n.TEXTURE_2D,pt,bt,Z.width,Z.height)}O&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,wt,_t,at)}else e.texImage2D(n.TEXTURE_2D,0,bt,wt,_t,at);y(_,Vt)&&E(k),ft.__version=Q.version,_.onUpdate&&_.onUpdate(_)}C.__version=_.version}function ut(C,_,L){if(_.image.length!==6)return;let k=q(C,_),X=_.source;e.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+L);let Q=i.get(X);if(X.version!==Q.__version||k===!0){e.activeTexture(n.TEXTURE0+L);let ft=Kt.getPrimaries(Kt.workingColorSpace),yt=_.colorSpace===Ze?null:Kt.getPrimaries(_.colorSpace),ot=_.colorSpace===Ze||ft===yt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ot);let lt=_.isCompressedTexture||_.image[0].isCompressedTexture,It=_.image[0]&&_.image[0].isDataTexture,at=[];for(let Z=0;Z<6;Z++)!lt&&!It?at[Z]=p(_.image[Z],!1,!0,s.maxCubemapSize):at[Z]=It?_.image[Z].image:_.image[Z],at[Z]=mt(_,at[Z]);let Vt=at[0],wt=f(Vt)||o,_t=r.convert(_.format,_.colorSpace),bt=r.convert(_.type),Ct=R(_.internalFormat,_t,bt,_.colorSpace),Ht=o&&_.isVideoTexture!==!0,Ut=Q.__version===void 0||k===!0,Qt=X.dataReady,O=T(_,Vt,wt);G(n.TEXTURE_CUBE_MAP,_,wt);let pt;if(lt){Ht&&Ut&&e.texStorage2D(n.TEXTURE_CUBE_MAP,O,Ct,Vt.width,Vt.height);for(let Z=0;Z<6;Z++){pt=at[Z].mipmaps;for(let gt=0;gt<pt.length;gt++){let ct=pt[gt];_.format!==Xe?_t!==null?Ht?Qt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,gt,0,0,ct.width,ct.height,_t,ct.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,gt,Ct,ct.width,ct.height,0,ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ht?Qt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,gt,0,0,ct.width,ct.height,_t,bt,ct.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,gt,Ct,ct.width,ct.height,0,_t,bt,ct.data)}}}else{if(pt=_.mipmaps,Ht&&Ut){pt.length>0&&O++;let Z=Bt(at[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,O,Ct,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(It){Ht?Qt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,at[Z].width,at[Z].height,_t,bt,at[Z].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Ct,at[Z].width,at[Z].height,0,_t,bt,at[Z].data);for(let gt=0;gt<pt.length;gt++){let Rt=pt[gt].image[Z].image;Ht?Qt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,gt+1,0,0,Rt.width,Rt.height,_t,bt,Rt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,gt+1,Ct,Rt.width,Rt.height,0,_t,bt,Rt.data)}}else{Ht?Qt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,_t,bt,at[Z]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Ct,_t,bt,at[Z]);for(let gt=0;gt<pt.length;gt++){let ct=pt[gt];Ht?Qt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,gt+1,0,0,_t,bt,ct.image[Z]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,gt+1,Ct,_t,bt,ct.image[Z])}}}y(_,wt)&&E(n.TEXTURE_CUBE_MAP),Q.__version=X.version,_.onUpdate&&_.onUpdate(_)}C.__version=_.version}function xt(C,_,L,k,X,Q){let ft=r.convert(L.format,L.colorSpace),yt=r.convert(L.type),ot=R(L.internalFormat,ft,yt,L.colorSpace);if(!i.get(_).__hasExternalTextures){let It=Math.max(1,_.width>>Q),at=Math.max(1,_.height>>Q);X===n.TEXTURE_3D||X===n.TEXTURE_2D_ARRAY?e.texImage3D(X,Q,ot,It,at,_.depth,0,ft,yt,null):e.texImage2D(X,Q,ot,It,at,0,ft,yt,null)}e.bindFramebuffer(n.FRAMEBUFFER,C),St(_)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,k,X,i.get(L).__webglTexture,0,nt(_)):(X===n.TEXTURE_2D||X>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&X<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,k,X,i.get(L).__webglTexture,Q),e.bindFramebuffer(n.FRAMEBUFFER,null)}function dt(C,_,L){if(n.bindRenderbuffer(n.RENDERBUFFER,C),_.depthBuffer&&!_.stencilBuffer){let k=o===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(L||St(_)){let X=_.depthTexture;X&&X.isDepthTexture&&(X.type===on?k=n.DEPTH_COMPONENT32F:X.type===xn&&(k=n.DEPTH_COMPONENT24));let Q=nt(_);St(_)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Q,k,_.width,_.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,Q,k,_.width,_.height)}else n.renderbufferStorage(n.RENDERBUFFER,k,_.width,_.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,C)}else if(_.depthBuffer&&_.stencilBuffer){let k=nt(_);L&&St(_)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,k,n.DEPTH24_STENCIL8,_.width,_.height):St(_)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,k,n.DEPTH24_STENCIL8,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,_.width,_.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,C)}else{let k=_.textures;for(let X=0;X<k.length;X++){let Q=k[X],ft=r.convert(Q.format,Q.colorSpace),yt=r.convert(Q.type),ot=R(Q.internalFormat,ft,yt,Q.colorSpace),lt=nt(_);L&&St(_)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,lt,ot,_.width,_.height):St(_)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,lt,ot,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,ot,_.width,_.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Pt(C,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,C),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(_.depthTexture).__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),D(_.depthTexture,0);let k=i.get(_.depthTexture).__webglTexture,X=nt(_);if(_.depthTexture.format===Hn)St(_)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,k,0,X):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,k,0);else if(_.depthTexture.format===Ai)St(_)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,k,0,X):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,k,0);else throw new Error("Unknown depthTexture format")}function Mt(C){let _=i.get(C),L=C.isWebGLCubeRenderTarget===!0;if(C.depthTexture&&!_.__autoAllocateDepthBuffer){if(L)throw new Error("target.depthTexture not supported in Cube render targets");Pt(_.__webglFramebuffer,C)}else if(L){_.__webglDepthbuffer=[];for(let k=0;k<6;k++)e.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[k]),_.__webglDepthbuffer[k]=n.createRenderbuffer(),dt(_.__webglDepthbuffer[k],C,!1)}else e.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer=n.createRenderbuffer(),dt(_.__webglDepthbuffer,C,!1);e.bindFramebuffer(n.FRAMEBUFFER,null)}function z(C,_,L){let k=i.get(C);_!==void 0&&xt(k.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),L!==void 0&&Mt(C)}function ht(C){let _=C.texture,L=i.get(C),k=i.get(_);C.addEventListener("dispose",W);let X=C.textures,Q=C.isWebGLCubeRenderTarget===!0,ft=X.length>1,yt=f(C)||o;if(ft||(k.__webglTexture===void 0&&(k.__webglTexture=n.createTexture()),k.__version=_.version,a.memory.textures++),Q){L.__webglFramebuffer=[];for(let ot=0;ot<6;ot++)if(o&&_.mipmaps&&_.mipmaps.length>0){L.__webglFramebuffer[ot]=[];for(let lt=0;lt<_.mipmaps.length;lt++)L.__webglFramebuffer[ot][lt]=n.createFramebuffer()}else L.__webglFramebuffer[ot]=n.createFramebuffer()}else{if(o&&_.mipmaps&&_.mipmaps.length>0){L.__webglFramebuffer=[];for(let ot=0;ot<_.mipmaps.length;ot++)L.__webglFramebuffer[ot]=n.createFramebuffer()}else L.__webglFramebuffer=n.createFramebuffer();if(ft)if(s.drawBuffers)for(let ot=0,lt=X.length;ot<lt;ot++){let It=i.get(X[ot]);It.__webglTexture===void 0&&(It.__webglTexture=n.createTexture(),a.memory.textures++)}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&C.samples>0&&St(C)===!1){L.__webglMultisampledFramebuffer=n.createFramebuffer(),L.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,L.__webglMultisampledFramebuffer);for(let ot=0;ot<X.length;ot++){let lt=X[ot];L.__webglColorRenderbuffer[ot]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,L.__webglColorRenderbuffer[ot]);let It=r.convert(lt.format,lt.colorSpace),at=r.convert(lt.type),Vt=R(lt.internalFormat,It,at,lt.colorSpace,C.isXRRenderTarget===!0),wt=nt(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,wt,Vt,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ot,n.RENDERBUFFER,L.__webglColorRenderbuffer[ot])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(L.__webglDepthRenderbuffer=n.createRenderbuffer(),dt(L.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Q){e.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture),G(n.TEXTURE_CUBE_MAP,_,yt);for(let ot=0;ot<6;ot++)if(o&&_.mipmaps&&_.mipmaps.length>0)for(let lt=0;lt<_.mipmaps.length;lt++)xt(L.__webglFramebuffer[ot][lt],C,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,lt);else xt(L.__webglFramebuffer[ot],C,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0);y(_,yt)&&E(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(ft){for(let ot=0,lt=X.length;ot<lt;ot++){let It=X[ot],at=i.get(It);e.bindTexture(n.TEXTURE_2D,at.__webglTexture),G(n.TEXTURE_2D,It,yt),xt(L.__webglFramebuffer,C,It,n.COLOR_ATTACHMENT0+ot,n.TEXTURE_2D,0),y(It,yt)&&E(n.TEXTURE_2D)}e.unbindTexture()}else{let ot=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(o?ot=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(ot,k.__webglTexture),G(ot,_,yt),o&&_.mipmaps&&_.mipmaps.length>0)for(let lt=0;lt<_.mipmaps.length;lt++)xt(L.__webglFramebuffer[lt],C,_,n.COLOR_ATTACHMENT0,ot,lt);else xt(L.__webglFramebuffer,C,_,n.COLOR_ATTACHMENT0,ot,0);y(_,yt)&&E(ot),e.unbindTexture()}C.depthBuffer&&Mt(C)}function $(C){let _=f(C)||o,L=C.textures;for(let k=0,X=L.length;k<X;k++){let Q=L[k];if(y(Q,_)){let ft=C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,yt=i.get(Q).__webglTexture;e.bindTexture(ft,yt),E(ft),e.unbindTexture()}}}function st(C){if(o&&C.samples>0&&St(C)===!1){let _=C.textures,L=C.width,k=C.height,X=n.COLOR_BUFFER_BIT,Q=[],ft=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,yt=i.get(C),ot=_.length>1;if(ot)for(let lt=0;lt<_.length;lt++)e.bindFramebuffer(n.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+lt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,yt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+lt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,yt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let lt=0;lt<_.length;lt++){Q.push(n.COLOR_ATTACHMENT0+lt),C.depthBuffer&&Q.push(ft);let It=yt.__ignoreDepthValues!==void 0?yt.__ignoreDepthValues:!1;if(It===!1&&(C.depthBuffer&&(X|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&(X|=n.STENCIL_BUFFER_BIT)),ot&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,yt.__webglColorRenderbuffer[lt]),It===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[ft]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[ft])),ot){let at=i.get(_[lt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,at,0)}n.blitFramebuffer(0,0,L,k,0,0,L,k,X,n.NEAREST),c&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Q)}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ot)for(let lt=0;lt<_.length;lt++){e.bindFramebuffer(n.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+lt,n.RENDERBUFFER,yt.__webglColorRenderbuffer[lt]);let It=i.get(_[lt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,yt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+lt,n.TEXTURE_2D,It,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,yt.__webglMultisampledFramebuffer)}}function nt(C){return Math.min(s.maxSamples,C.samples)}function St(C){let _=i.get(C);return o&&C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Et(C){let _=a.render.frame;u.get(C)!==_&&(u.set(C,_),C.update())}function mt(C,_){let L=C.colorSpace,k=C.format,X=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||C.format===Nr||L!==wn&&L!==Ze&&(Kt.getTransfer(L)===ee?o===!1?t.has("EXT_sRGB")===!0&&k===Xe?(C.format=Nr,C.minFilter=me,C.generateMipmaps=!1):_=Ss.sRGBToLinear(_):(k!==Xe||X!==Mn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",L)),_}function Bt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(h.width=C.naturalWidth||C.width,h.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(h.width=C.displayWidth,h.height=C.displayHeight):(h.width=C.width,h.height=C.height),h}this.allocateTextureUnit=F,this.resetTextureUnits=S,this.setTexture2D=D,this.setTexture2DArray=B,this.setTexture3D=U,this.setTextureCube=K,this.rebindTextures=z,this.setupRenderTarget=ht,this.updateRenderTargetMipmap=$,this.updateMultisampleRenderTarget=st,this.setupDepthRenderbuffer=Mt,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=St}function sm(n,t,e){let i=e.isWebGL2;function s(r,a=Ze){let o,l=Kt.getTransfer(a);if(r===Mn)return n.UNSIGNED_BYTE;if(r===cl)return n.UNSIGNED_SHORT_4_4_4_4;if(r===hl)return n.UNSIGNED_SHORT_5_5_5_1;if(r===Yc)return n.BYTE;if(r===Xc)return n.SHORT;if(r===xo)return n.UNSIGNED_SHORT;if(r===ll)return n.INT;if(r===xn)return n.UNSIGNED_INT;if(r===on)return n.FLOAT;if(r===Ui)return i?n.HALF_FLOAT:(o=t.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===Qc)return n.ALPHA;if(r===Xe)return n.RGBA;if(r===Jc)return n.LUMINANCE;if(r===Zc)return n.LUMINANCE_ALPHA;if(r===Hn)return n.DEPTH_COMPONENT;if(r===Ai)return n.DEPTH_STENCIL;if(r===Nr)return o=t.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===Kc)return n.RED;if(r===ul)return n.RED_INTEGER;if(r===jc)return n.RG;if(r===fl)return n.RG_INTEGER;if(r===dl)return n.RGBA_INTEGER;if(r===js||r===$s||r===tr||r===er)if(l===ee)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===js)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===$s)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===tr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===er)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===js)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===$s)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===tr)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===er)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Bo||r===Oo||r===zo||r===ko)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===Bo)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Oo)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===zo)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===ko)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===pl)return o=t.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Ho||r===qo)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(r===Ho)return l===ee?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===qo)return l===ee?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Go||r===Wo||r===Yo||r===Xo||r===Qo||r===Jo||r===Zo||r===Ko||r===jo||r===$o||r===ta||r===ea||r===na||r===ia)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(r===Go)return l===ee?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Wo)return l===ee?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Yo)return l===ee?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Xo)return l===ee?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Qo)return l===ee?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Jo)return l===ee?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Zo)return l===ee?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Ko)return l===ee?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===jo)return l===ee?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===$o)return l===ee?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===ta)return l===ee?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===ea)return l===ee?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===na)return l===ee?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===ia)return l===ee?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===nr||r===sa||r===ra)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(r===nr)return l===ee?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===sa)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===ra)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===$c||r===oa||r===aa||r===la)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(r===nr)return o.COMPRESSED_RED_RGTC1_EXT;if(r===oa)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===aa)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===la)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===kn?i?n.UNSIGNED_INT_24_8:(o=t.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):n[r]!==void 0?n[r]:null}return{convert:s}}var jr=class extends Ee{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},vn=class extends ze{constructor(){super(),this.isGroup=!0,this.type="Group"}},rm={type:"move"},Vi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let p=e.getJointPose(v,i),f=this._getHandJoint(c,v);p!==null&&(f.matrix.fromArray(p.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=p.radius),f.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),g=.02,x=.005;c.inputState.pinching&&d>g+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=g-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(rm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new vn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},om=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,am=`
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

}`,$r=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new Pe,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}render(t,e){if(this.texture!==null){if(this.mesh===null){let i=e.cameras[0].viewport,s=new re({extensions:{fragDepth:!0},vertexShader:om,fragmentShader:am,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new jt(new Yn(20,20),s)}t.render(this.mesh,e)}}reset(){this.texture=null,this.mesh=null}},to=class extends Sn{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,g=null,x=null,v=new $r,p=e.getContextAttributes(),f=null,M=null,y=[],E=[],R=new zt,T=null,b=new Ee;b.layers.enable(1),b.viewport=new xe;let V=new Ee;V.layers.enable(2),V.viewport=new xe;let W=[b,V],m=new jr;m.layers.enable(1),m.layers.enable(2);let A=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let q=y[G];return q===void 0&&(q=new Vi,y[G]=q),q.getTargetRaySpace()},this.getControllerGrip=function(G){let q=y[G];return q===void 0&&(q=new Vi,y[G]=q),q.getGripSpace()},this.getHand=function(G){let q=y[G];return q===void 0&&(q=new Vi,y[G]=q),q.getHandSpace()};function P(G){let q=E.indexOf(G.inputSource);if(q===-1)return;let et=y[q];et!==void 0&&(et.update(G.inputSource,G.frame,c||a),et.dispatchEvent({type:G.type,data:G.inputSource}))}function S(){s.removeEventListener("select",P),s.removeEventListener("selectstart",P),s.removeEventListener("selectend",P),s.removeEventListener("squeeze",P),s.removeEventListener("squeezestart",P),s.removeEventListener("squeezeend",P),s.removeEventListener("end",S),s.removeEventListener("inputsourceschange",F);for(let G=0;G<y.length;G++){let q=E[G];q!==null&&(E[G]=null,y[G].disconnect(q))}A=null,H=null,v.reset(),t.setRenderTarget(f),g=null,d=null,u=null,s=null,M=null,vt.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){o=G,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return d!==null?d:g},this.getBinding=function(){return u},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(f=t.getRenderTarget(),s.addEventListener("select",P),s.addEventListener("selectstart",P),s.addEventListener("selectend",P),s.addEventListener("squeeze",P),s.addEventListener("squeezestart",P),s.addEventListener("squeezeend",P),s.addEventListener("end",S),s.addEventListener("inputsourceschange",F),p.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(R),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let q={antialias:s.renderState.layers===void 0?p.antialias:!0,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,e,q),s.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),M=new ln(g.framebufferWidth,g.framebufferHeight,{format:Xe,type:Mn,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let q=null,et=null,ut=null;p.depth&&(ut=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,q=p.stencil?Ai:Hn,et=p.stencil?kn:xn);let xt={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(xt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new ln(d.textureWidth,d.textureHeight,{format:Xe,type:Mn,depthTexture:new Ds(d.textureWidth,d.textureHeight,et,void 0,void 0,void 0,void 0,void 0,void 0,q),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0});let dt=t.properties.get(M);dt.__ignoreDepthValues=d.ignoreDepthValues}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),vt.setContext(s),vt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function F(G){for(let q=0;q<G.removed.length;q++){let et=G.removed[q],ut=E.indexOf(et);ut>=0&&(E[ut]=null,y[ut].disconnect(et))}for(let q=0;q<G.added.length;q++){let et=G.added[q],ut=E.indexOf(et);if(ut===-1){for(let dt=0;dt<y.length;dt++)if(dt>=E.length){E.push(et),ut=dt;break}else if(E[dt]===null){E[dt]=et,ut=dt;break}if(ut===-1)break}let xt=y[ut];xt&&xt.connect(et)}}let I=new N,D=new N;function B(G,q,et){I.setFromMatrixPosition(q.matrixWorld),D.setFromMatrixPosition(et.matrixWorld);let ut=I.distanceTo(D),xt=q.projectionMatrix.elements,dt=et.projectionMatrix.elements,Pt=xt[14]/(xt[10]-1),Mt=xt[14]/(xt[10]+1),z=(xt[9]+1)/xt[5],ht=(xt[9]-1)/xt[5],$=(xt[8]-1)/xt[0],st=(dt[8]+1)/dt[0],nt=Pt*$,St=Pt*st,Et=ut/(-$+st),mt=Et*-$;q.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(mt),G.translateZ(Et),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert();let Bt=Pt+Et,C=Mt+Et,_=nt-mt,L=St+(ut-mt),k=z*Mt/C*Bt,X=ht*Mt/C*Bt;G.projectionMatrix.makePerspective(_,L,k,X,Bt,C),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}function U(G,q){q===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(q.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;v.texture!==null&&(G.near=v.depthNear,G.far=v.depthFar),m.near=V.near=b.near=G.near,m.far=V.far=b.far=G.far,(A!==m.near||H!==m.far)&&(s.updateRenderState({depthNear:m.near,depthFar:m.far}),A=m.near,H=m.far,b.near=A,b.far=H,V.near=A,V.far=H,b.updateProjectionMatrix(),V.updateProjectionMatrix(),G.updateProjectionMatrix());let q=G.parent,et=m.cameras;U(m,q);for(let ut=0;ut<et.length;ut++)U(et[ut],q);et.length===2?B(m,b,V):m.projectionMatrix.copy(b.projectionMatrix),K(G,m,q)};function K(G,q,et){et===null?G.matrix.copy(q.matrixWorld):(G.matrix.copy(et.matrixWorld),G.matrix.invert(),G.matrix.multiply(q.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(q.projectionMatrix),G.projectionMatrixInverse.copy(q.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=Fr*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return m},this.getFoveation=function(){if(!(d===null&&g===null))return l},this.setFoveation=function(G){l=G,d!==null&&(d.fixedFoveation=G),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=G)},this.hasDepthSensing=function(){return v.texture!==null};let it=null;function rt(G,q){if(h=q.getViewerPose(c||a),x=q,h!==null){let et=h.views;g!==null&&(t.setRenderTargetFramebuffer(M,g.framebuffer),t.setRenderTarget(M));let ut=!1;et.length!==m.cameras.length&&(m.cameras.length=0,ut=!0);for(let dt=0;dt<et.length;dt++){let Pt=et[dt],Mt=null;if(g!==null)Mt=g.getViewport(Pt);else{let ht=u.getViewSubImage(d,Pt);Mt=ht.viewport,dt===0&&(t.setRenderTargetTextures(M,ht.colorTexture,d.ignoreDepthValues?void 0:ht.depthStencilTexture),t.setRenderTarget(M))}let z=W[dt];z===void 0&&(z=new Ee,z.layers.enable(dt),z.viewport=new xe,W[dt]=z),z.matrix.fromArray(Pt.transform.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale),z.projectionMatrix.fromArray(Pt.projectionMatrix),z.projectionMatrixInverse.copy(z.projectionMatrix).invert(),z.viewport.set(Mt.x,Mt.y,Mt.width,Mt.height),dt===0&&(m.matrix.copy(z.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale)),ut===!0&&m.cameras.push(z)}let xt=s.enabledFeatures;if(xt&&xt.includes("depth-sensing")){let dt=u.getDepthInformation(et[0]);dt&&dt.isValid&&dt.texture&&v.init(t,dt,s.renderState)}}for(let et=0;et<y.length;et++){let ut=E[et],xt=y[et];ut!==null&&xt!==void 0&&xt.update(ut,q,c||a)}v.render(t,m),it&&it(G,q),q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:q}),x=null}let vt=new yl;vt.setAnimationLoop(rt),this.setAnimationLoop=function(G){it=G},this.dispose=function(){}}},Nn=new cn,lm=new he;function cm(n,t){function e(p,f){p.matrixAutoUpdate===!0&&p.updateMatrix(),f.value.copy(p.matrix)}function i(p,f){f.color.getRGB(p.fogColor.value,vl(n)),f.isFog?(p.fogNear.value=f.near,p.fogFar.value=f.far):f.isFogExp2&&(p.fogDensity.value=f.density)}function s(p,f,M,y,E){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(p,f):f.isMeshToonMaterial?(r(p,f),u(p,f)):f.isMeshPhongMaterial?(r(p,f),h(p,f)):f.isMeshStandardMaterial?(r(p,f),d(p,f),f.isMeshPhysicalMaterial&&g(p,f,E)):f.isMeshMatcapMaterial?(r(p,f),x(p,f)):f.isMeshDepthMaterial?r(p,f):f.isMeshDistanceMaterial?(r(p,f),v(p,f)):f.isMeshNormalMaterial?r(p,f):f.isLineBasicMaterial?(a(p,f),f.isLineDashedMaterial&&o(p,f)):f.isPointsMaterial?l(p,f,M,y):f.isSpriteMaterial?c(p,f):f.isShadowMaterial?(p.color.value.copy(f.color),p.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(p,f){p.opacity.value=f.opacity,f.color&&p.diffuse.value.copy(f.color),f.emissive&&p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(p.map.value=f.map,e(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.bumpMap&&(p.bumpMap.value=f.bumpMap,e(f.bumpMap,p.bumpMapTransform),p.bumpScale.value=f.bumpScale,f.side===Re&&(p.bumpScale.value*=-1)),f.normalMap&&(p.normalMap.value=f.normalMap,e(f.normalMap,p.normalMapTransform),p.normalScale.value.copy(f.normalScale),f.side===Re&&p.normalScale.value.negate()),f.displacementMap&&(p.displacementMap.value=f.displacementMap,e(f.displacementMap,p.displacementMapTransform),p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias),f.emissiveMap&&(p.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,p.emissiveMapTransform)),f.specularMap&&(p.specularMap.value=f.specularMap,e(f.specularMap,p.specularMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest);let M=t.get(f),y=M.envMap,E=M.envMapRotation;if(y&&(p.envMap.value=y,Nn.copy(E),Nn.x*=-1,Nn.y*=-1,Nn.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Nn.y*=-1,Nn.z*=-1),p.envMapRotation.value.setFromMatrix4(lm.makeRotationFromEuler(Nn)),p.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio),f.lightMap){p.lightMap.value=f.lightMap;let R=n._useLegacyLights===!0?Math.PI:1;p.lightMapIntensity.value=f.lightMapIntensity*R,e(f.lightMap,p.lightMapTransform)}f.aoMap&&(p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,p.aoMapTransform))}function a(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,f.map&&(p.map.value=f.map,e(f.map,p.mapTransform))}function o(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function l(p,f,M,y){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*M,p.scale.value=y*.5,f.map&&(p.map.value=f.map,e(f.map,p.uvTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function c(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map&&(p.map.value=f.map,e(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function h(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,1e-4)}function u(p,f){f.gradientMap&&(p.gradientMap.value=f.gradientMap)}function d(p,f){p.metalness.value=f.metalness,f.metalnessMap&&(p.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,p.metalnessMapTransform)),p.roughness.value=f.roughness,f.roughnessMap&&(p.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,p.roughnessMapTransform)),t.get(f).envMap&&(p.envMapIntensity.value=f.envMapIntensity)}function g(p,f,M){p.ior.value=f.ior,f.sheen>0&&(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(p.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,p.sheenColorMapTransform)),f.sheenRoughnessMap&&(p.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,p.sheenRoughnessMapTransform))),f.clearcoat>0&&(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(p.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,p.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(p.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Re&&p.clearcoatNormalScale.value.negate())),f.iridescence>0&&(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(p.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,p.iridescenceMapTransform)),f.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),f.transmission>0&&(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),f.transmissionMap&&(p.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,p.transmissionMapTransform)),p.thickness.value=f.thickness,f.thicknessMap&&(p.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(p.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(p.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularColorMap&&(p.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,p.specularColorMapTransform)),f.specularIntensityMap&&(p.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,p.specularIntensityMapTransform))}function x(p,f){f.matcap&&(p.matcap.value=f.matcap)}function v(p,f){let M=t.get(f).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function hm(n,t,e,i){let s={},r={},a=[],o=e.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(M,y){let E=y.program;i.uniformBlockBinding(M,E)}function c(M,y){let E=s[M.id];E===void 0&&(x(M),E=h(M),s[M.id]=E,M.addEventListener("dispose",p));let R=y.program;i.updateUBOMapping(M,R);let T=t.render.frame;r[M.id]!==T&&(d(M),r[M.id]=T)}function h(M){let y=u();M.__bindingPointIndex=y;let E=n.createBuffer(),R=M.__size,T=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,E),n.bufferData(n.UNIFORM_BUFFER,R,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,E),E}function u(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){let y=s[M.id],E=M.uniforms,R=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let T=0,b=E.length;T<b;T++){let V=Array.isArray(E[T])?E[T]:[E[T]];for(let W=0,m=V.length;W<m;W++){let A=V[W];if(g(A,T,W,R)===!0){let H=A.__offset,P=Array.isArray(A.value)?A.value:[A.value],S=0;for(let F=0;F<P.length;F++){let I=P[F],D=v(I);typeof I=="number"||typeof I=="boolean"?(A.__data[0]=I,n.bufferSubData(n.UNIFORM_BUFFER,H+S,A.__data)):I.isMatrix3?(A.__data[0]=I.elements[0],A.__data[1]=I.elements[1],A.__data[2]=I.elements[2],A.__data[3]=0,A.__data[4]=I.elements[3],A.__data[5]=I.elements[4],A.__data[6]=I.elements[5],A.__data[7]=0,A.__data[8]=I.elements[6],A.__data[9]=I.elements[7],A.__data[10]=I.elements[8],A.__data[11]=0):(I.toArray(A.__data,S),S+=D.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,H,A.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function g(M,y,E,R){let T=M.value,b=y+"_"+E;if(R[b]===void 0)return typeof T=="number"||typeof T=="boolean"?R[b]=T:R[b]=T.clone(),!0;{let V=R[b];if(typeof T=="number"||typeof T=="boolean"){if(V!==T)return R[b]=T,!0}else if(V.equals(T)===!1)return V.copy(T),!0}return!1}function x(M){let y=M.uniforms,E=0,R=16;for(let b=0,V=y.length;b<V;b++){let W=Array.isArray(y[b])?y[b]:[y[b]];for(let m=0,A=W.length;m<A;m++){let H=W[m],P=Array.isArray(H.value)?H.value:[H.value];for(let S=0,F=P.length;S<F;S++){let I=P[S],D=v(I),B=E%R;B!==0&&R-B<D.boundary&&(E+=R-B),H.__data=new Float32Array(D.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=E,E+=D.storage}}}let T=E%R;return T>0&&(E+=R-T),M.__size=E,M.__cache={},this}function v(M){let y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=48,y.storage=48):M.isMatrix4?(y.boundary=64,y.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),y}function p(M){let y=M.target;y.removeEventListener("dispose",p);let E=a.indexOf(y.__bindingPointIndex);a.splice(E,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function f(){for(let M in s)n.deleteBuffer(s[M]);a=[],s={},r={}}return{bind:l,update:c,dispose:f}}var Bi=class{constructor(t={}){let{canvas:e=fh(),context:i=null,depth:s=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let d;i!==null?d=i.getContextAttributes().alpha:d=a;let g=new Uint32Array(4),x=new Int32Array(4),v=null,p=null,f=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Be,this._useLegacyLights=!1,this.toneMapping=_n,this.toneMappingExposure=1;let y=this,E=!1,R=0,T=0,b=null,V=-1,W=null,m=new xe,A=new xe,H=null,P=new Ft(0),S=0,F=e.width,I=e.height,D=1,B=null,U=null,K=new xe(0,0,F,I),it=new xe(0,0,F,I),rt=!1,vt=new Is,G=!1,q=!1,et=null,ut=new he,xt=new zt,dt=new N,Pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Mt(){return b===null?D:1}let z=i;function ht(w,Y){for(let j=0;j<w.length;j++){let tt=w[j],J=e.getContext(tt,Y);if(J!==null)return J}return null}try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${go}`),e.addEventListener("webglcontextlost",Qt,!1),e.addEventListener("webglcontextrestored",O,!1),e.addEventListener("webglcontextcreationerror",pt,!1),z===null){let Y=["webgl2","webgl","experimental-webgl"];if(y.isWebGL1Renderer===!0&&Y.shift(),z=ht(Y,w),z===null)throw ht(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&z instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),z.getShaderPrecisionFormat===void 0&&(z.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let $,st,nt,St,Et,mt,Bt,C,_,L,k,X,Q,ft,yt,ot,lt,It,at,Vt,wt,_t,bt,Ct;function Ht(){$=new bd(z),st=new Ad(z,$,t),$.init(st),_t=new sm(z,$,st),nt=new nm(z,$,st),St=new Rd(z),Et=new Gp,mt=new im(z,$,nt,Et,st,_t,St),Bt=new Md(y),C=new wd(y),_=new Vh(z,st),bt=new vd(z,$,_,st),L=new Td(z,_,St,bt),k=new Dd(z,L,_,St),at=new Ld(z,st,mt),ot=new _d(Et),X=new qp(y,Bt,C,$,st,bt,ot),Q=new cm(y,Et),ft=new Yp,yt=new jp($,st),It=new xd(y,Bt,C,nt,k,d,l),lt=new em(y,k,st),Ct=new hm(z,St,st,nt),Vt=new yd(z,$,St,st),wt=new Cd(z,$,St,st),St.programs=X.programs,y.capabilities=st,y.extensions=$,y.properties=Et,y.renderLists=ft,y.shadowMap=lt,y.state=nt,y.info=St}Ht();let Ut=new to(y,z);this.xr=Ut,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let w=$.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=$.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return D},this.setPixelRatio=function(w){w!==void 0&&(D=w,this.setSize(F,I,!1))},this.getSize=function(w){return w.set(F,I)},this.setSize=function(w,Y,j=!0){if(Ut.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=w,I=Y,e.width=Math.floor(w*D),e.height=Math.floor(Y*D),j===!0&&(e.style.width=w+"px",e.style.height=Y+"px"),this.setViewport(0,0,w,Y)},this.getDrawingBufferSize=function(w){return w.set(F*D,I*D).floor()},this.setDrawingBufferSize=function(w,Y,j){F=w,I=Y,D=j,e.width=Math.floor(w*j),e.height=Math.floor(Y*j),this.setViewport(0,0,w,Y)},this.getCurrentViewport=function(w){return w.copy(m)},this.getViewport=function(w){return w.copy(K)},this.setViewport=function(w,Y,j,tt){w.isVector4?K.set(w.x,w.y,w.z,w.w):K.set(w,Y,j,tt),nt.viewport(m.copy(K).multiplyScalar(D).round())},this.getScissor=function(w){return w.copy(it)},this.setScissor=function(w,Y,j,tt){w.isVector4?it.set(w.x,w.y,w.z,w.w):it.set(w,Y,j,tt),nt.scissor(A.copy(it).multiplyScalar(D).round())},this.getScissorTest=function(){return rt},this.setScissorTest=function(w){nt.setScissorTest(rt=w)},this.setOpaqueSort=function(w){B=w},this.setTransparentSort=function(w){U=w},this.getClearColor=function(w){return w.copy(It.getClearColor())},this.setClearColor=function(){It.setClearColor.apply(It,arguments)},this.getClearAlpha=function(){return It.getClearAlpha()},this.setClearAlpha=function(){It.setClearAlpha.apply(It,arguments)},this.clear=function(w=!0,Y=!0,j=!0){let tt=0;if(w){let J=!1;if(b!==null){let Tt=b.texture.format;J=Tt===dl||Tt===fl||Tt===ul}if(J){let Tt=b.texture.type,Lt=Tt===Mn||Tt===xn||Tt===xo||Tt===kn||Tt===cl||Tt===hl,Dt=It.getClearColor(),Nt=It.getClearAlpha(),Yt=Dt.r,Ot=Dt.g,kt=Dt.b;Lt?(g[0]=Yt,g[1]=Ot,g[2]=kt,g[3]=Nt,z.clearBufferuiv(z.COLOR,0,g)):(x[0]=Yt,x[1]=Ot,x[2]=kt,x[3]=Nt,z.clearBufferiv(z.COLOR,0,x))}else tt|=z.COLOR_BUFFER_BIT}Y&&(tt|=z.DEPTH_BUFFER_BIT),j&&(tt|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Qt,!1),e.removeEventListener("webglcontextrestored",O,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),ft.dispose(),yt.dispose(),Et.dispose(),Bt.dispose(),C.dispose(),k.dispose(),bt.dispose(),Ct.dispose(),X.dispose(),Ut.dispose(),Ut.removeEventListener("sessionstart",_e),Ut.removeEventListener("sessionend",Zt),et&&(et.dispose(),et=null),le.stop()};function Qt(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function O(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let w=St.autoReset,Y=lt.enabled,j=lt.autoUpdate,tt=lt.needsUpdate,J=lt.type;Ht(),St.autoReset=w,lt.enabled=Y,lt.autoUpdate=j,lt.needsUpdate=tt,lt.type=J}function pt(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Z(w){let Y=w.target;Y.removeEventListener("dispose",Z),gt(Y)}function gt(w){ct(w),Et.remove(w)}function ct(w){let Y=Et.get(w).programs;Y!==void 0&&(Y.forEach(function(j){X.releaseProgram(j)}),w.isShaderMaterial&&X.releaseShaderCache(w))}this.renderBufferDirect=function(w,Y,j,tt,J,Tt){Y===null&&(Y=Pt);let Lt=J.isMesh&&J.matrixWorld.determinant()<0,Dt=Hi(w,Y,j,tt,J);nt.setMaterial(tt,Lt);let Nt=j.index,Yt=1;if(tt.wireframe===!0){if(Nt=L.getWireframeAttribute(j),Nt===void 0)return;Yt=2}let Ot=j.drawRange,kt=j.attributes.position,oe=Ot.start*Yt,De=(Ot.start+Ot.count)*Yt;Tt!==null&&(oe=Math.max(oe,Tt.start*Yt),De=Math.min(De,(Tt.start+Tt.count)*Yt)),Nt!==null?(oe=Math.max(oe,0),De=Math.min(De,Nt.count)):kt!=null&&(oe=Math.max(oe,0),De=Math.min(De,kt.count));let de=De-oe;if(de<0||de===1/0)return;bt.setup(J,tt,Dt,j,Nt);let je,se=Vt;if(Nt!==null&&(je=_.get(Nt),se=wt,se.setIndex(je)),J.isMesh)tt.wireframe===!0?(nt.setLineWidth(tt.wireframeLinewidth*Mt()),se.setMode(z.LINES)):se.setMode(z.TRIANGLES);else if(J.isLine){let qt=tt.linewidth;qt===void 0&&(qt=1),nt.setLineWidth(qt*Mt()),J.isLineSegments?se.setMode(z.LINES):J.isLineLoop?se.setMode(z.LINE_LOOP):se.setMode(z.LINE_STRIP)}else J.isPoints?se.setMode(z.POINTS):J.isSprite&&se.setMode(z.TRIANGLES);if(J.isBatchedMesh)se.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else if(J.isInstancedMesh)se.renderInstances(oe,de,J.count);else if(j.isInstancedBufferGeometry){let qt=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Xs=Math.min(j.instanceCount,qt);se.renderInstances(oe,de,Xs)}else se.render(oe,de)};function Rt(w,Y,j){w.transparent===!0&&w.side===ge&&w.forceSinglePass===!1?(w.side=Re,w.needsUpdate=!0,Cn(w,Y,j),w.side=Ke,w.needsUpdate=!0,Cn(w,Y,j),w.side=ge):Cn(w,Y,j)}this.compile=function(w,Y,j=null){j===null&&(j=w),p=yt.get(j),p.init(),M.push(p),j.traverseVisible(function(J){J.isLight&&J.layers.test(Y.layers)&&(p.pushLight(J),J.castShadow&&p.pushShadow(J))}),w!==j&&w.traverseVisible(function(J){J.isLight&&J.layers.test(Y.layers)&&(p.pushLight(J),J.castShadow&&p.pushShadow(J))}),p.setupLights(y._useLegacyLights);let tt=new Set;return w.traverse(function(J){let Tt=J.material;if(Tt)if(Array.isArray(Tt))for(let Lt=0;Lt<Tt.length;Lt++){let Dt=Tt[Lt];Rt(Dt,j,J),tt.add(Dt)}else Rt(Tt,j,J),tt.add(Tt)}),M.pop(),p=null,tt},this.compileAsync=function(w,Y,j=null){let tt=this.compile(w,Y,j);return new Promise(J=>{function Tt(){if(tt.forEach(function(Lt){Et.get(Lt).currentProgram.isReady()&&tt.delete(Lt)}),tt.size===0){J(w);return}setTimeout(Tt,10)}$.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let Xt=null;function ae(w){Xt&&Xt(w)}function _e(){le.stop()}function Zt(){le.start()}let le=new yl;le.setAnimationLoop(ae),typeof self<"u"&&le.setContext(self),this.setAnimationLoop=function(w){Xt=w,Ut.setAnimationLoop(w),w===null?le.stop():le.start()},Ut.addEventListener("sessionstart",_e),Ut.addEventListener("sessionend",Zt),this.render=function(w,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),Ut.enabled===!0&&Ut.isPresenting===!0&&(Ut.cameraAutoUpdate===!0&&Ut.updateCamera(Y),Y=Ut.getCamera()),w.isScene===!0&&w.onBeforeRender(y,w,Y,b),p=yt.get(w,M.length),p.init(),M.push(p),ut.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),vt.setFromProjectionMatrix(ut),q=this.localClippingEnabled,G=ot.init(this.clippingPlanes,q),v=ft.get(w,f.length),v.init(),f.push(v),we(w,Y,0,y.sortObjects),v.finish(),y.sortObjects===!0&&v.sort(B,U),this.info.render.frame++,G===!0&&ot.beginShadows();let j=p.state.shadowsArray;if(lt.render(j,w,Y),G===!0&&ot.endShadows(),this.info.autoReset===!0&&this.info.reset(),(Ut.enabled===!1||Ut.isPresenting===!1||Ut.hasDepthSensing()===!1)&&It.render(v,w),p.setupLights(y._useLegacyLights),Y.isArrayCamera){let tt=Y.cameras;for(let J=0,Tt=tt.length;J<Tt;J++){let Lt=tt[J];te(v,w,Lt,Lt.viewport)}}else te(v,w,Y);b!==null&&(mt.updateMultisampleRenderTarget(b),mt.updateRenderTargetMipmap(b)),w.isScene===!0&&w.onAfterRender(y,w,Y),bt.resetDefaultState(),V=-1,W=null,M.pop(),M.length>0?p=M[M.length-1]:p=null,f.pop(),f.length>0?v=f[f.length-1]:v=null};function we(w,Y,j,tt){if(w.visible===!1)return;if(w.layers.test(Y.layers)){if(w.isGroup)j=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(Y);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||vt.intersectsSprite(w)){tt&&dt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(ut);let Lt=k.update(w),Dt=w.material;Dt.visible&&v.push(w,Lt,Dt,j,dt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||vt.intersectsObject(w))){let Lt=k.update(w),Dt=w.material;if(tt&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),dt.copy(w.boundingSphere.center)):(Lt.boundingSphere===null&&Lt.computeBoundingSphere(),dt.copy(Lt.boundingSphere.center)),dt.applyMatrix4(w.matrixWorld).applyMatrix4(ut)),Array.isArray(Dt)){let Nt=Lt.groups;for(let Yt=0,Ot=Nt.length;Yt<Ot;Yt++){let kt=Nt[Yt],oe=Dt[kt.materialIndex];oe&&oe.visible&&v.push(w,Lt,oe,j,dt.z,kt)}}else Dt.visible&&v.push(w,Lt,Dt,j,dt.z,null)}}let Tt=w.children;for(let Lt=0,Dt=Tt.length;Lt<Dt;Lt++)we(Tt[Lt],Y,j,tt)}function te(w,Y,j,tt){let J=w.opaque,Tt=w.transmissive,Lt=w.transparent;p.setupLightsView(j),G===!0&&ot.setGlobalState(y.clippingPlanes,j),Tt.length>0&&Le(J,Tt,Y,j),tt&&nt.viewport(m.copy(tt)),J.length>0&&He(J,Y,j),Tt.length>0&&He(Tt,Y,j),Lt.length>0&&He(Lt,Y,j),nt.buffers.depth.setTest(!0),nt.buffers.depth.setMask(!0),nt.buffers.color.setMask(!0),nt.setPolygonOffset(!1)}function Le(w,Y,j,tt){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;let Tt=st.isWebGL2;et===null&&(et=new ln(1,1,{generateMipmaps:!0,type:$.has("EXT_color_buffer_half_float")?Ui:Mn,minFilter:zn,samples:Tt?4:0})),y.getDrawingBufferSize(xt),Tt?et.setSize(xt.x,xt.y):et.setSize(Br(xt.x),Br(xt.y));let Lt=y.getRenderTarget();y.setRenderTarget(et),y.getClearColor(P),S=y.getClearAlpha(),S<1&&y.setClearColor(16777215,.5),y.clear();let Dt=y.toneMapping;y.toneMapping=_n,He(w,j,tt),mt.updateMultisampleRenderTarget(et),mt.updateRenderTargetMipmap(et);let Nt=!1;for(let Yt=0,Ot=Y.length;Yt<Ot;Yt++){let kt=Y[Yt],oe=kt.object,De=kt.geometry,de=kt.material,je=kt.group;if(de.side===ge&&oe.layers.test(tt.layers)){let se=de.side;de.side=Re,de.needsUpdate=!0,hn(oe,j,tt,De,de,je),de.side=se,de.needsUpdate=!0,Nt=!0}}Nt===!0&&(mt.updateMultisampleRenderTarget(et),mt.updateRenderTargetMipmap(et)),y.setRenderTarget(Lt),y.setClearColor(P,S),y.toneMapping=Dt}function He(w,Y,j){let tt=Y.isScene===!0?Y.overrideMaterial:null;for(let J=0,Tt=w.length;J<Tt;J++){let Lt=w[J],Dt=Lt.object,Nt=Lt.geometry,Yt=tt===null?Lt.material:tt,Ot=Lt.group;Dt.layers.test(j.layers)&&hn(Dt,Y,j,Nt,Yt,Ot)}}function hn(w,Y,j,tt,J,Tt){w.onBeforeRender(y,Y,j,tt,J,Tt),w.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),J.onBeforeRender(y,Y,j,tt,w,Tt),J.transparent===!0&&J.side===ge&&J.forceSinglePass===!1?(J.side=Re,J.needsUpdate=!0,y.renderBufferDirect(j,Y,tt,J,w,Tt),J.side=Ke,J.needsUpdate=!0,y.renderBufferDirect(j,Y,tt,J,w,Tt),J.side=ge):y.renderBufferDirect(j,Y,tt,J,w,Tt),w.onAfterRender(y,Y,j,tt,J,Tt)}function Cn(w,Y,j){Y.isScene!==!0&&(Y=Pt);let tt=Et.get(w),J=p.state.lights,Tt=p.state.shadowsArray,Lt=J.state.version,Dt=X.getParameters(w,J.state,Tt,Y,j),Nt=X.getProgramCacheKey(Dt),Yt=tt.programs;tt.environment=w.isMeshStandardMaterial?Y.environment:null,tt.fog=Y.fog,tt.envMap=(w.isMeshStandardMaterial?C:Bt).get(w.envMap||tt.environment),tt.envMapRotation=tt.environment!==null&&w.envMap===null?Y.environmentRotation:w.envMapRotation,Yt===void 0&&(w.addEventListener("dispose",Z),Yt=new Map,tt.programs=Yt);let Ot=Yt.get(Nt);if(Ot!==void 0){if(tt.currentProgram===Ot&&tt.lightsStateVersion===Lt)return bi(w,Dt),Ot}else Dt.uniforms=X.getUniforms(w),w.onBuild(j,Dt,y),w.onBeforeCompile(Dt,y),Ot=X.acquireProgram(Dt,Nt),Yt.set(Nt,Ot),tt.uniforms=Dt.uniforms;let kt=tt.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(kt.clippingPlanes=ot.uniform),bi(w,Dt),tt.needsLights=Gi(w),tt.lightsStateVersion=Lt,tt.needsLights&&(kt.ambientLightColor.value=J.state.ambient,kt.lightProbe.value=J.state.probe,kt.directionalLights.value=J.state.directional,kt.directionalLightShadows.value=J.state.directionalShadow,kt.spotLights.value=J.state.spot,kt.spotLightShadows.value=J.state.spotShadow,kt.rectAreaLights.value=J.state.rectArea,kt.ltc_1.value=J.state.rectAreaLTC1,kt.ltc_2.value=J.state.rectAreaLTC2,kt.pointLights.value=J.state.point,kt.pointLightShadows.value=J.state.pointShadow,kt.hemisphereLights.value=J.state.hemi,kt.directionalShadowMap.value=J.state.directionalShadowMap,kt.directionalShadowMatrix.value=J.state.directionalShadowMatrix,kt.spotShadowMap.value=J.state.spotShadowMap,kt.spotLightMatrix.value=J.state.spotLightMatrix,kt.spotLightMap.value=J.state.spotLightMap,kt.pointShadowMap.value=J.state.pointShadowMap,kt.pointShadowMatrix.value=J.state.pointShadowMatrix),tt.currentProgram=Ot,tt.uniformsList=null,Ot}function wi(w){if(w.uniformsList===null){let Y=w.currentProgram.getUniforms();w.uniformsList=xi.seqWithValue(Y.seq,w.uniforms)}return w.uniformsList}function bi(w,Y){let j=Et.get(w);j.outputColorSpace=Y.outputColorSpace,j.batching=Y.batching,j.instancing=Y.instancing,j.instancingColor=Y.instancingColor,j.instancingMorph=Y.instancingMorph,j.skinning=Y.skinning,j.morphTargets=Y.morphTargets,j.morphNormals=Y.morphNormals,j.morphColors=Y.morphColors,j.morphTargetsCount=Y.morphTargetsCount,j.numClippingPlanes=Y.numClippingPlanes,j.numIntersection=Y.numClipIntersection,j.vertexAlphas=Y.vertexAlphas,j.vertexTangents=Y.vertexTangents,j.toneMapping=Y.toneMapping}function Hi(w,Y,j,tt,J){Y.isScene!==!0&&(Y=Pt),mt.resetTextureUnits();let Tt=Y.fog,Lt=tt.isMeshStandardMaterial?Y.environment:null,Dt=b===null?y.outputColorSpace:b.isXRRenderTarget===!0?b.texture.colorSpace:wn,Nt=(tt.isMeshStandardMaterial?C:Bt).get(tt.envMap||Lt),Yt=tt.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,Ot=!!j.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),kt=!!j.morphAttributes.position,oe=!!j.morphAttributes.normal,De=!!j.morphAttributes.color,de=_n;tt.toneMapped&&(b===null||b.isXRRenderTarget===!0)&&(de=y.toneMapping);let je=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,se=je!==void 0?je.length:0,qt=Et.get(tt),Xs=p.state.lights;if(G===!0&&(q===!0||w!==W)){let Ne=w===W&&tt.id===V;ot.setState(tt,w,Ne)}let ne=!1;tt.version===qt.__version?(qt.needsLights&&qt.lightsStateVersion!==Xs.state.version||qt.outputColorSpace!==Dt||J.isBatchedMesh&&qt.batching===!1||!J.isBatchedMesh&&qt.batching===!0||J.isInstancedMesh&&qt.instancing===!1||!J.isInstancedMesh&&qt.instancing===!0||J.isSkinnedMesh&&qt.skinning===!1||!J.isSkinnedMesh&&qt.skinning===!0||J.isInstancedMesh&&qt.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&qt.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&qt.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&qt.instancingMorph===!1&&J.morphTexture!==null||qt.envMap!==Nt||tt.fog===!0&&qt.fog!==Tt||qt.numClippingPlanes!==void 0&&(qt.numClippingPlanes!==ot.numPlanes||qt.numIntersection!==ot.numIntersection)||qt.vertexAlphas!==Yt||qt.vertexTangents!==Ot||qt.morphTargets!==kt||qt.morphNormals!==oe||qt.morphColors!==De||qt.toneMapping!==de||st.isWebGL2===!0&&qt.morphTargetsCount!==se)&&(ne=!0):(ne=!0,qt.__version=tt.version);let Rn=qt.currentProgram;ne===!0&&(Rn=Cn(tt,Y,J));let Ro=!1,Ti=!1,Qs=!1,ve=Rn.getUniforms(),Pn=qt.uniforms;if(nt.useProgram(Rn.program)&&(Ro=!0,Ti=!0,Qs=!0),tt.id!==V&&(V=tt.id,Ti=!0),Ro||W!==w){ve.setValue(z,"projectionMatrix",w.projectionMatrix),ve.setValue(z,"viewMatrix",w.matrixWorldInverse);let Ne=ve.map.cameraPosition;Ne!==void 0&&Ne.setValue(z,dt.setFromMatrixPosition(w.matrixWorld)),st.logarithmicDepthBuffer&&ve.setValue(z,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&ve.setValue(z,"isOrthographic",w.isOrthographicCamera===!0),W!==w&&(W=w,Ti=!0,Qs=!0)}if(J.isSkinnedMesh){ve.setOptional(z,J,"bindMatrix"),ve.setOptional(z,J,"bindMatrixInverse");let Ne=J.skeleton;Ne&&(st.floatVertexTextures?(Ne.boneTexture===null&&Ne.computeBoneTexture(),ve.setValue(z,"boneTexture",Ne.boneTexture,mt)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}J.isBatchedMesh&&(ve.setOptional(z,J,"batchingTexture"),ve.setValue(z,"batchingTexture",J._matricesTexture,mt));let Js=j.morphAttributes;if((Js.position!==void 0||Js.normal!==void 0||Js.color!==void 0&&st.isWebGL2===!0)&&at.update(J,j,Rn),(Ti||qt.receiveShadow!==J.receiveShadow)&&(qt.receiveShadow=J.receiveShadow,ve.setValue(z,"receiveShadow",J.receiveShadow)),tt.isMeshGouraudMaterial&&tt.envMap!==null&&(Pn.envMap.value=Nt,Pn.flipEnvMap.value=Nt.isCubeTexture&&Nt.isRenderTargetTexture===!1?-1:1),Ti&&(ve.setValue(z,"toneMappingExposure",y.toneMappingExposure),qt.needsLights&&qi(Pn,Qs),Tt&&tt.fog===!0&&Q.refreshFogUniforms(Pn,Tt),Q.refreshMaterialUniforms(Pn,tt,D,I,et),xi.upload(z,wi(qt),Pn,mt)),tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(xi.upload(z,wi(qt),Pn,mt),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&ve.setValue(z,"center",J.center),ve.setValue(z,"modelViewMatrix",J.modelViewMatrix),ve.setValue(z,"normalMatrix",J.normalMatrix),ve.setValue(z,"modelMatrix",J.matrixWorld),tt.isShaderMaterial||tt.isRawShaderMaterial){let Ne=tt.uniformsGroups;for(let Zs=0,hc=Ne.length;Zs<hc;Zs++)if(st.isWebGL2){let Po=Ne[Zs];Ct.update(Po,Rn),Ct.bind(Po,Rn)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Rn}function qi(w,Y){w.ambientLightColor.needsUpdate=Y,w.lightProbe.needsUpdate=Y,w.directionalLights.needsUpdate=Y,w.directionalLightShadows.needsUpdate=Y,w.pointLights.needsUpdate=Y,w.pointLightShadows.needsUpdate=Y,w.spotLights.needsUpdate=Y,w.spotLightShadows.needsUpdate=Y,w.rectAreaLights.needsUpdate=Y,w.hemisphereLights.needsUpdate=Y}function Gi(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return b},this.setRenderTargetTextures=function(w,Y,j){Et.get(w.texture).__webglTexture=Y,Et.get(w.depthTexture).__webglTexture=j;let tt=Et.get(w);tt.__hasExternalTextures=!0,tt.__autoAllocateDepthBuffer=j===void 0,tt.__autoAllocateDepthBuffer||$.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),tt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,Y){let j=Et.get(w);j.__webglFramebuffer=Y,j.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(w,Y=0,j=0){b=w,R=Y,T=j;let tt=!0,J=null,Tt=!1,Lt=!1;if(w){let Nt=Et.get(w);Nt.__useDefaultFramebuffer!==void 0?(nt.bindFramebuffer(z.FRAMEBUFFER,null),tt=!1):Nt.__webglFramebuffer===void 0?mt.setupRenderTarget(w):Nt.__hasExternalTextures&&mt.rebindTextures(w,Et.get(w.texture).__webglTexture,Et.get(w.depthTexture).__webglTexture);let Yt=w.texture;(Yt.isData3DTexture||Yt.isDataArrayTexture||Yt.isCompressedArrayTexture)&&(Lt=!0);let Ot=Et.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ot[Y])?J=Ot[Y][j]:J=Ot[Y],Tt=!0):st.isWebGL2&&w.samples>0&&mt.useMultisampledRTT(w)===!1?J=Et.get(w).__webglMultisampledFramebuffer:Array.isArray(Ot)?J=Ot[j]:J=Ot,m.copy(w.viewport),A.copy(w.scissor),H=w.scissorTest}else m.copy(K).multiplyScalar(D).floor(),A.copy(it).multiplyScalar(D).floor(),H=rt;if(nt.bindFramebuffer(z.FRAMEBUFFER,J)&&st.drawBuffers&&tt&&nt.drawBuffers(w,J),nt.viewport(m),nt.scissor(A),nt.setScissorTest(H),Tt){let Nt=Et.get(w.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Nt.__webglTexture,j)}else if(Lt){let Nt=Et.get(w.texture),Yt=Y||0;z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,Nt.__webglTexture,j||0,Yt)}V=-1},this.readRenderTargetPixels=function(w,Y,j,tt,J,Tt,Lt){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=Et.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Lt!==void 0&&(Dt=Dt[Lt]),Dt){nt.bindFramebuffer(z.FRAMEBUFFER,Dt);try{let Nt=w.texture,Yt=Nt.format,Ot=Nt.type;if(Yt!==Xe&&_t.convert(Yt)!==z.getParameter(z.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let kt=Ot===Ui&&($.has("EXT_color_buffer_half_float")||st.isWebGL2&&$.has("EXT_color_buffer_float"));if(Ot!==Mn&&_t.convert(Ot)!==z.getParameter(z.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Ot===on&&(st.isWebGL2||$.has("OES_texture_float")||$.has("WEBGL_color_buffer_float")))&&!kt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=w.width-tt&&j>=0&&j<=w.height-J&&z.readPixels(Y,j,tt,J,_t.convert(Yt),_t.convert(Ot),Tt)}finally{let Nt=b!==null?Et.get(b).__webglFramebuffer:null;nt.bindFramebuffer(z.FRAMEBUFFER,Nt)}}},this.copyFramebufferToTexture=function(w,Y,j=0){let tt=Math.pow(2,-j),J=Math.floor(Y.image.width*tt),Tt=Math.floor(Y.image.height*tt);mt.setTexture2D(Y,0),z.copyTexSubImage2D(z.TEXTURE_2D,j,0,0,w.x,w.y,J,Tt),nt.unbindTexture()},this.copyTextureToTexture=function(w,Y,j,tt=0){let J=Y.image.width,Tt=Y.image.height,Lt=_t.convert(j.format),Dt=_t.convert(j.type);mt.setTexture2D(j,0),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,j.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,j.unpackAlignment),Y.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,tt,w.x,w.y,J,Tt,Lt,Dt,Y.image.data):Y.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,tt,w.x,w.y,Y.mipmaps[0].width,Y.mipmaps[0].height,Lt,Y.mipmaps[0].data):z.texSubImage2D(z.TEXTURE_2D,tt,w.x,w.y,Lt,Dt,Y.image),tt===0&&j.generateMipmaps&&z.generateMipmap(z.TEXTURE_2D),nt.unbindTexture()},this.copyTextureToTexture3D=function(w,Y,j,tt,J=0){if(y.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Tt=Math.round(w.max.x-w.min.x),Lt=Math.round(w.max.y-w.min.y),Dt=w.max.z-w.min.z+1,Nt=_t.convert(tt.format),Yt=_t.convert(tt.type),Ot;if(tt.isData3DTexture)mt.setTexture3D(tt,0),Ot=z.TEXTURE_3D;else if(tt.isDataArrayTexture||tt.isCompressedArrayTexture)mt.setTexture2DArray(tt,0),Ot=z.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,tt.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,tt.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,tt.unpackAlignment);let kt=z.getParameter(z.UNPACK_ROW_LENGTH),oe=z.getParameter(z.UNPACK_IMAGE_HEIGHT),De=z.getParameter(z.UNPACK_SKIP_PIXELS),de=z.getParameter(z.UNPACK_SKIP_ROWS),je=z.getParameter(z.UNPACK_SKIP_IMAGES),se=j.isCompressedTexture?j.mipmaps[J]:j.image;z.pixelStorei(z.UNPACK_ROW_LENGTH,se.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,se.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,w.min.x),z.pixelStorei(z.UNPACK_SKIP_ROWS,w.min.y),z.pixelStorei(z.UNPACK_SKIP_IMAGES,w.min.z),j.isDataTexture||j.isData3DTexture?z.texSubImage3D(Ot,J,Y.x,Y.y,Y.z,Tt,Lt,Dt,Nt,Yt,se.data):tt.isCompressedArrayTexture?z.compressedTexSubImage3D(Ot,J,Y.x,Y.y,Y.z,Tt,Lt,Dt,Nt,se.data):z.texSubImage3D(Ot,J,Y.x,Y.y,Y.z,Tt,Lt,Dt,Nt,Yt,se),z.pixelStorei(z.UNPACK_ROW_LENGTH,kt),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,oe),z.pixelStorei(z.UNPACK_SKIP_PIXELS,De),z.pixelStorei(z.UNPACK_SKIP_ROWS,de),z.pixelStorei(z.UNPACK_SKIP_IMAGES,je),J===0&&tt.generateMipmaps&&z.generateMipmap(Ot),nt.unbindTexture()},this.initTexture=function(w){w.isCubeTexture?mt.setTextureCube(w,0):w.isData3DTexture?mt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?mt.setTexture2DArray(w,0):mt.setTexture2D(w,0),nt.unbindTexture()},this.resetState=function(){R=0,T=0,b=null,nt.reset(),bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return an}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===vo?"display-p3":"srgb",e.unpackColorSpace=Kt.workingColorSpace===Bs?"display-p3":"srgb"}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: three-lighting-guide"),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: three-lighting-guide"),this._useLegacyLights=t}},eo=class extends Bi{};eo.prototype.isWebGL1Renderer=!0;var Vs=class extends ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new cn,this.environmentRotation=new cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var no=class extends Gn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ft(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},el=new he,io=new Ni,fs=new _i,ds=new N,Us=class extends ze{constructor(t=new $t,e=new no){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),fs.copy(i.boundingSphere),fs.applyMatrix4(s),fs.radius+=r,t.ray.intersectsSphere(fs)===!1)return;el.copy(s).invert(),io.copy(t.ray).applyMatrix4(el);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){let d=Math.max(0,a.start),g=Math.min(c.count,a.start+a.count);for(let x=d,v=g;x<v;x++){let p=c.getX(x);ds.fromBufferAttribute(u,p),nl(ds,p,l,s,t,e,this)}}else{let d=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let x=d,v=g;x<v;x++)ds.fromBufferAttribute(u,x),nl(ds,x,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function nl(n,t,e,i,s,r,a){let o=io.distanceSqToPoint(n);if(o<e){let l=new N;io.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,object:a})}}var Oi=class n extends $t{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new N,h=new zt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let g=i+u/e*s;c.x=t*Math.cos(g),c.y=t*Math.sin(g),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Oe(a,3)),this.setAttribute("normal",new Oe(o,3)),this.setAttribute("uv",new Oe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}};function ps(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function um(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Si=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},so=class extends Si{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ca,endingEnd:ca}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ha:r=t,o=2*e-i;break;case ua:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case ha:a=t,l=2*i-e;break;case ua:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,g=this._weightNext,x=(i-e)/(s-e),v=x*x,p=v*x,f=-d*p+2*d*v-d*x,M=(1+d)*p+(-1.5-2*d)*v+(-.5+d)*x+1,y=(-1-g)*p+(1.5+g)*v+.5*x,E=g*p-g*v;for(let R=0;R!==o;++R)r[R]=f*a[h+R]+M*a[c+R]+y*a[l+R]+E*a[u+R];return r}},ro=class extends Si{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},oo=class extends Si{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Qe=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ps(e,this.TimeBufferType),this.values=ps(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:ps(t.times,Array),values:ps(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new oo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ro(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new so(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case gs:e=this.InterpolantFactoryMethodDiscrete;break;case xs:e=this.InterpolantFactoryMethodLinear;break;case ir:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return gs;case this.InterpolantFactoryMethodLinear:return xs;case this.InterpolantFactoryMethodSmooth:return ir}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&um(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ir,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*i,d=u-i,g=u+i;for(let x=0;x!==i;++x){let v=e[u+x];if(v!==e[d+x]||v!==e[g+x]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,d=a*i;for(let g=0;g!==i;++g)e[d+g]=e[u+g]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Qe.prototype.TimeBufferType=Float32Array;Qe.prototype.ValueBufferType=Float32Array;Qe.prototype.DefaultInterpolation=xs;var Xn=class extends Qe{};Xn.prototype.ValueTypeName="bool";Xn.prototype.ValueBufferType=Array;Xn.prototype.DefaultInterpolation=gs;Xn.prototype.InterpolantFactoryMethodLinear=void 0;Xn.prototype.InterpolantFactoryMethodSmooth=void 0;var ao=class extends Qe{};ao.prototype.ValueTypeName="color";var lo=class extends Qe{};lo.prototype.ValueTypeName="number";var co=class extends Si{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)En.slerpFlat(r,0,a,c-o,a,c,l);return r}},zi=class extends Qe{InterpolantFactoryMethodLinear(t){return new co(this.times,this.values,this.getValueSize(),t)}};zi.prototype.ValueTypeName="quaternion";zi.prototype.DefaultInterpolation=xs;zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Qn=class extends Qe{};Qn.prototype.ValueTypeName="string";Qn.prototype.ValueBufferType=Array;Qn.prototype.DefaultInterpolation=gs;Qn.prototype.InterpolantFactoryMethodLinear=void 0;Qn.prototype.InterpolantFactoryMethodSmooth=void 0;var ho=class extends Qe{};ho.prototype.ValueTypeName="vector";var uo=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let g=c[u],x=c[u+1];if(g.global&&(g.lastIndex=0),g.test(h))return x}return null}}},fm=new uo,fo=class{constructor(t){this.manager=t!==void 0?t:fm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};fo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ao="\\[\\]\\.:\\/",dm=new RegExp("["+Ao+"]","g"),_o="[^"+Ao+"]",pm="[^"+Ao.replace("\\.","")+"]",mm=/((?:WC+[\/:])*)/.source.replace("WC",_o),gm=/(WCOD+)?/.source.replace("WCOD",pm),xm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_o),vm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_o),ym=new RegExp("^"+mm+gm+xm+vm+"$"),Am=["material","materials","bones","map"],po=class{constructor(t,e,i){let s=i||ie.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},ie=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(dm,"")}static parseTrackName(t){let e=ym.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Am.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ie.Composite=po;ie.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ie.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ie.prototype.GetterByBindingType=[ie.prototype._getValue_direct,ie.prototype._getValue_array,ie.prototype._getValue_arrayElement,ie.prototype._getValue_toArray];ie.prototype.SetterByBindingTypeAndVersioning=[[ie.prototype._setValue_direct,ie.prototype._setValue_direct_setNeedsUpdate,ie.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ie.prototype._setValue_array,ie.prototype._setValue_array_setNeedsUpdate,ie.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ie.prototype._setValue_arrayElement,ie.prototype._setValue_arrayElement_setNeedsUpdate,ie.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ie.prototype._setValue_fromArray,ie.prototype._setValue_fromArray_setNeedsUpdate,ie.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Fm=new Float32Array(1);var il=new he,Ns=class{constructor(t,e,i=0,s=1/0){this.ray=new Ni(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Fi,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return il.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(il),this}intersectObject(t,e=!0,i=[]){return mo(t,this,i,e),i.sort(sl),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)mo(t[s],this,i,e);return i.sort(sl),i}};function sl(n,t){return n.distance-t.distance}function mo(n,t,e,i){if(n.layers.test(t.layers)&&n.raycast(t,e),i===!0){let s=n.children;for(let r=0,a=s.length;r<a;r++)mo(s[r],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:go}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=go);function wl(){let n=Object.create(null);return{on(t,e){return n[t]||(n[t]=[]),n[t].push(e),function(){let s=n[t];if(!s)return;let r=s.indexOf(e);r>=0&&s.splice(r,1)}},emit(t,e){let i=n[t];if(!(!i||!i.length))for(let s=0;s<i.length;s++)i[s](e)}}}var ks="naiwa_gapao_v1",Hs=["meat","egg","curry","cucumber","rice"];function bl(){let n=Date.now();return{v:4,bites:0,byFood:{rice:0,meat:0,egg:0,cucumber:0,curry:0},clears:0,bestCombo:0,naiwaCoins:0,totalSpent:0,billsPaid:0,sessions:1,firstTs:n,lastTs:n,muted:!1,quality:"auto",onboarded:!1}}function _m(n){let t=bl();if(!n||typeof n!="object")return t;if(typeof n.bites=="number"&&n.bites>=0&&(t.bites=Math.floor(n.bites)),n.byFood&&typeof n.byFood=="object")for(let e=0;e<Hs.length;e++){let i=Hs[e];typeof n.byFood[i]=="number"&&n.byFood[i]>=0&&(t.byFood[i]=Math.floor(n.byFood[i]))}return typeof n.clears=="number"&&n.clears>=0&&(t.clears=Math.floor(n.clears)),typeof n.bestCombo=="number"&&n.bestCombo>=0&&(t.bestCombo=Math.floor(n.bestCombo)),n.v>=4&&typeof n.naiwaCoins=="number"&&n.naiwaCoins>=0?t.naiwaCoins=Math.floor(n.naiwaCoins):t.naiwaCoins=0,typeof n.totalSpent=="number"&&n.totalSpent>=0&&(t.totalSpent=Math.floor(n.totalSpent)),typeof n.billsPaid=="number"&&n.billsPaid>=0&&(t.billsPaid=Math.floor(n.billsPaid)),typeof n.sessions=="number"&&n.sessions>=0&&(t.sessions=Math.floor(n.sessions)+1),typeof n.firstTs=="number"&&n.firstTs>0&&(t.firstTs=n.firstTs),t.lastTs=Date.now(),typeof n.muted=="boolean"&&(t.muted=n.muted),(n.quality==="auto"||n.quality==="mid"||n.quality==="low")&&(t.quality=n.quality),typeof n.onboarded=="boolean"&&(t.onboarded=n.onboarded),t}function zs(n){if(!n)return null;if(typeof n=="string")try{return JSON.parse(n)}catch(t){return null}if(typeof n=="object"){if(typeof n.data=="string")try{return JSON.parse(n.data)}catch(t){return null}return n.data&&typeof n.data=="object"?n.data:n}return null}function Mm(){try{if(typeof window<"u"&&window.localStorage){let n=window.localStorage.getItem(ks);if(n)return zs(n)}}catch(n){}return null}function Sm(n){try{typeof window<"u"&&window.localStorage&&window.localStorage.setItem(ks,n)}catch(t){}}function Tl(){let n=bl(),t=0;function e(){return new Promise(o=>{let l=!1,c=u=>{l||(l=!0,clearTimeout(h),n=_m(u||Mm()),o(n))},h=setTimeout(()=>c(null),800);try{let u=typeof window<"u"&&window.xhs&&window.xhs.miniTool;if(u&&typeof u.getStorage=="function"){let d=!1,g=u.getStorage({key:ks,success:x=>{d=!0,c(zs(x))},fail:()=>{d=!0,c(null)}});g&&typeof g.then=="function"?g.then(x=>c(zs(x)),()=>c(null)):!d&&g!==void 0&&c(zs(g));return}}catch(u){}c(null)})}function i(){t&&(clearTimeout(t),t=0),n.lastTs=Date.now();let o="";try{o=JSON.stringify(n)}catch(l){return}Sm(o);try{let l=typeof window<"u"&&window.xhs&&window.xhs.miniTool;if(l&&typeof l.setStorage=="function"){let c=l.setStorage({key:ks,data:o,success:()=>{},fail:()=>{}});c&&typeof c.catch=="function"&&c.catch(()=>{})}}catch(l){}}function s(){t&&clearTimeout(t),t=setTimeout(i,1500)}function r(){let o="rice",l=-1;for(let c=0;c<Hs.length;c++){let h=Hs[c],u=n.byFood[h]||0;u>l&&(l=u,o=h)}return o}function a(){return n.bites<20?"\u8BD5\u5403\u5C0F\u5BA2":n.bites<80?"\u5E38\u5BA2":n.bites<200?"\u6863\u53E3\u719F\u9762\u5B54":"\u8001\u677F\u5A18\u7684\u4EB2\u621A"}return{load:e,flush:i,scheduleSave:s,get(){return n},getFavoriteFood:r,getTitle:a}}function Em(n){let t=window.atob(n),e=t.length,i=new Uint8Array(e);for(let s=0;s<e;s++)i[s]=t.charCodeAt(s);return i}function wm(n,t,e,i){let s=n/127,r=t/127,a=1-Math.abs(s)-Math.abs(r);if(a<0){let l=s,c=r;s=(1-Math.abs(c))*(l>=0?1:-1),r=(1-Math.abs(l))*(c>=0?1:-1)}let o=1/(Math.sqrt(s*s+r*r+a*a)||1);e[i]=s*o,e[i+1]=r*o,e[i+2]=a*o}function bm(n){let t=new $t;if(!n||!n.b64)return t;let e=Em(n.b64),i=new DataView(e.buffer,e.byteOffset,e.byteLength),s=n.vCount|0,r=n.iCount|0,a=n.min||[0,0,0],o=n.span||[1,1,1],l=0,c=new Float32Array(s*3),h=o[0]/65535,u=o[1]/65535,d=o[2]/65535;for(let p=0;p<s;p++){let f=i.getInt16(l,!0);l+=2;let M=i.getInt16(l,!0);l+=2;let y=i.getInt16(l,!0);l+=2;let E=p*3;c[E]=a[0]+(f+32768)*h,c[E+1]=a[1]+(M+32768)*u,c[E+2]=a[2]+(y+32768)*d}t.setAttribute("position",new Jt(c,3));let g=new Float32Array(s*3);for(let p=0;p<s;p++){let f=i.getInt8(l);l+=1;let M=i.getInt8(l);l+=1,wm(f,M,g,p*3)}l&1&&(l+=1),t.setAttribute("normal",new Jt(g,3));let x=new Float32Array(s*2),v=1/65535;for(let p=0;p<s;p++){let f=i.getUint16(l,!0);l+=2;let M=i.getUint16(l,!0);l+=2;let y=p*2;x[y]=f*v,x[y+1]=M*v}if(t.setAttribute("uv",new Jt(x,2)),n.hasColor){let p=new Float32Array(s*4),f=1/255;for(let M=0;M<s*4;M++)p[M]=e[l++]*f;t.setAttribute("color",new Jt(p,4))}else if(n.hasAttr){let p=typeof n.hasAttr=="string"?n.hasAttr:n.attrName||"aAttr",f=new Float32Array(s);for(let M=0;M<s;M++)f[M]=e[l++];l&1&&(l+=1),t.setAttribute(p,new Jt(f,1))}if(r>0&&l+r*2<=e.byteLength){let p=new Uint16Array(r);for(let f=0;f<r;f++)p[f]=i.getUint16(l,!0),l+=2;t.setIndex(new Jt(p,1))}return t.computeBoundingBox(),t.computeBoundingSphere(),t}function qs(n,t){let e=new Pe;e.minFilter=me,e.magFilter=me,e.wrapS=Ce,e.wrapT=Ce,e.generateMipmaps=!1,e.flipY=!0,e.colorSpace=Ze;let i=new Image;return i.onload=function(){e.image=i,e.needsUpdate=!0},i.src=n,e}function Cl(){let n=typeof window<"u"&&window.__NW_ASSETS?window.__NW_ASSETS:null,t=Object.create(null),e=n&&n.meta?n.meta:{};if(n&&n.meshes){let i=Object.keys(n.meshes);for(let s=0;s<i.length;s++){let r=i[s];t[r]=bm(n.meshes[r])}}return{meta:e,meshes:t,hasPack:!!(n&&n.meshes)}}function Rl(n,t){let e=new Bi({canvas:n,antialias:!0,alpha:!1,powerPreference:"default",preserveDrawingBuffer:!1,stencil:!1});e.outputColorSpace=Be,e.setClearColor(2762274,1);let i=t&&t.fov?t.fov:32,s=new Ee(i,390/844,.05,12),r=34*Math.PI/180,a=new N(.012,.078,.075),o=new N(0,Math.sin(r),Math.cos(r)).normalize(),l=15*Math.PI/180,c=new N(.048,.19,-.16),h=new N(.02,Math.sin(l),Math.cos(l)).normalize(),u=a.clone(),d=o.clone(),g=a.clone(),x=a.clone(),v=2.4,p=0,f=0,M=0,y=0,E=Math.min(window.devicePixelRatio||1,1.5),R=window.innerWidth||390,T=window.innerHeight||844,b=0;function V(I){let D=Math.max(I,.34),B=Math.tan(i*.5*Math.PI/180),U=B*D,K=Math.max(0,Math.min(1,(.95-D)/.45)),rt=(.345-K*.08)/U,vt=.355/B,G=Math.max(rt,vt),et=(.205-K*.04)/U,ut=.225/B,xt=Math.max(et,ut);return{feedD:G,chatD:xt}}function W(){let I=R/Math.max(T,1),{feedD:D,chatD:B}=V(I),U=p,K=U*U*(3-2*U);u.copy(x).lerp(c,K),d.copy(o).lerp(h,K).normalize();let it=D*(1-y*(1-K));v=(it+(B-it)*K)*(1-b*.015),s.aspect=I,s.position.copy(u).addScaledVector(d,v),s.lookAt(u),s.updateProjectionMatrix()}function m(){let I=window.visualViewport;R=Math.round(I&&I.width?I.width:window.innerWidth||390),T=Math.round(I&&I.height?I.height:window.innerHeight||844),document.documentElement.style.setProperty("--vh",T*.01+"px");let D=E;R*T*D*D>2e6&&(D=Math.sqrt(2e6/Math.max(R*T,1))),e.setPixelRatio(D),e.setSize(R,T,!1),W()}window.visualViewport&&window.visualViewport.addEventListener("resize",m);function A(I){E=Math.min(window.devicePixelRatio||1,I),m()}function H(I){b=I,W()}function P(I){f=I?1:0}function S(I,D){if(I&&D>0){let B=R/Math.max(T,1),U=Math.max(0,Math.min(1,(.95-B)/.45)),K=.35+U*.23,it=.14+U*.1,rt=.26+U*.1,vt=.11+U*.05,G=Math.max(-it,Math.min(it,(I.x-a.x)*K)),q=Math.max(-.03,Math.min(.08,(I.y-a.y)*.25)),et=Math.max(-vt,Math.min(vt,(I.z-a.z)*rt));g.set(a.x+G,a.y+q,a.z+et),M=Math.max(0,Math.min(.26,D))}else g.copy(a),M=0}function F(I){let D=!1;if(Math.abs(p-f)>5e-4){let B=f<p?11.5:7.5,U=1-Math.exp(-I*B);p+=(f-p)*U,Math.abs(p-f)<=5e-4&&(p=f),D=!0}if(x.distanceToSquared(g)>2e-7){let B=1-Math.exp(-I*4.8);x.lerp(g,B),x.distanceToSquared(g)<=2e-7&&x.copy(g),D=!0}if(Math.abs(y-M)>3e-4){let B=M>y?5.2:3.6,U=1-Math.exp(-I*B);y+=(M-y)*U,Math.abs(y-M)<=3e-4&&(y=M),D=!0}D&&W()}return m(),{renderer:e,camera:s,baseTarget:a,basePos:s.position,resize:m,setDprCap:A,setZoomPulse:H,setChatMode:P,setSpoonFocus:S,update:F,getSize(){let I=Math.min(R,T),D=Math.max(.85,Math.min(1.45,I/390));return{width:R,height:T,scale:D,rawScale:R/390}},getDprCap(){return E},getChatBlend(){return p}}}var bn=new N(.35,.85,.42).normalize(),Jn=new Ft(16774110),Zn=new Ft(13226714);function Mo(n){let t=!!(n&&n.radial),e=n&&n.center?n.center:new N(0,0,0);return new re({uniforms:{uLightDir:{value:bn},uWarmTop:{value:Jn},uCoolSide:{value:Zn},uRadial:{value:t?1:0},uLowQuality:{value:n&&n.lowQuality?1:0},uCenter:{value:e.clone()},uOffset:{value:new N(0,0,0)},uBaseColor:{value:new Ft(t?11844029:10396842)}},vertexShader:`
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
    `})}function Tn(n){let t=n&&n.map?n.map:null,e=n&&n.color?new Ft(n.color):new Ft(15985368),i=n&&n.shininess?n.shininess:54,s=n&&typeof n.specStrength=="number"?n.specStrength:.24;return new re({side:ge,uniforms:{uMap:{value:t},uHasMap:{value:t?1:0},uColor:{value:e},uLightDir:{value:bn},uWarmTop:{value:Jn},uCoolSide:{value:Zn},uShininess:{value:i},uSpecStrength:{value:s},uOffset:{value:new N(0,0,0)}},vertexShader:`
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
    `})}function Pl(n){let t=n&&n.map?n.map:null;return new re({side:ge,uniforms:{uMap:{value:t},uHasMap:{value:t?1:0},uLightDir:{value:bn},uWarmTop:{value:Jn},uCoolSide:{value:Zn},uPlateOffset0:{value:new N(0,0,0)},uPlateOffset1:{value:new N(0,0,0)},uFloorY:{value:new zt(.03,.019)},uRiceFill:{value:new zt(1,1)},uMeatFill:{value:new zt(1,1)},uEggFill:{value:new zt(1,1)},uCucMask0:{value:new N(1,1,1)},uCucMask1:{value:new N(1,1,1)},uYolkSpread:{value:new zt(0,0)},uYolkCenter0:{value:new N(-.14,.025,.04)},uYolkCenter1:{value:new N(.15,.025,.06)}},vertexShader:`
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
    `})}function Il(n){let t=n&&n.map?n.map:null;return new re({side:ge,uniforms:{uMap:{value:t},uHasMap:{value:t?1:0},uLightDir:{value:bn},uWarmTop:{value:Jn},uCoolSide:{value:Zn},uPlateOffset0:{value:new N(0,0,0)},uPlateOffset1:{value:new N(0,0,0)},uBoxOffset:{value:new N(0,0,0)},uYolkCenter0:{value:new N(-.2,.06,.09)},uYolkCenter1:{value:new N(.11,.07,.14)},uYolkBurst:{value:new zt(0,0)},uEggFill:{value:new zt(1,1)},uCurryFill:{value:1}},vertexShader:`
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
    `})}function Ll(n){let t=n&&n.map?n.map:null;return new re({side:ge,uniforms:{uMap:{value:t},uHasMap:{value:t?1:0},uLightDir:{value:bn},uWarmTop:{value:Jn},uCoolSide:{value:Zn},uBoxOffset:{value:new N(0,0,0)},uBallVis:{value:[1,1,1,1,1,1]}},vertexShader:`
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
    `})}function Dl(n){let t=n&&n.map?n.map:null;return new re({side:ge,uniforms:{uMap:{value:t},uHasMap:{value:t?1:0},uLightDir:{value:bn},uWarmTop:{value:Jn},uCoolSide:{value:Zn},uMouthOpen:{value:0},uCheekPuff:{value:0},uEyeScaleY:{value:1},uBlush:{value:0},uBreath:{value:0},uSquash:{value:0},uSway:{value:0},uHeadYaw:{value:0},uHeadPitch:{value:0}},vertexShader:`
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
    `})}function Vl(n){return new re({side:ge,uniforms:{uLightDir:{value:bn},uMouthOpen:n.uMouthOpen,uEyeScaleY:n.uEyeScaleY,uBreath:n.uBreath,uSquash:n.uSquash,uSway:n.uSway,uHeadYaw:n.uHeadYaw,uHeadPitch:n.uHeadPitch},vertexShader:`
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
    `})}function Ul(n){let t=n&&n.map?n.map:null;return new re({uniforms:{uMap:{value:t},uHasMap:{value:t?1:0},uLightDir:{value:bn},uWarmTop:{value:Jn},uCoolSide:{value:Zn},uPropBounce:{value:[0,0,0,0,0]}},side:ge,vertexShader:`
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
    `})}function Nl(n){let t=n&&n.map?n.map:null;return new re({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,blending:An,uniforms:{uMap:{value:t},uHasMap:{value:t?1:0}},vertexShader:`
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
    `})}function Fl(n){let t=n&&n.map?n.map:null;return new re({depthWrite:!1,side:Ke,uniforms:{uMap:{value:t},uHasMap:{value:t?1:0}},vertexShader:`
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
    `})}function Bl(){return new re({transparent:!0,depthWrite:!1,uniforms:{uScale:{value:1}},vertexShader:`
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
    `})}function Gs(n,t,e){if(n&&!n.getAttribute(t)){let i=n.getAttribute("position"),s=i?i.count:0,r=new Float32Array(s);r.fill(e||0),n.setAttribute(t,new Jt(r,1))}}function Ol(n){if(n&&!n.getAttribute("color")){let t=n.getAttribute("position"),e=t?t.count:0,i=new Float32Array(e*4);n.setAttribute("color",new Jt(i,4))}}function Tm(n){if(!n)return n;let t=n.getIndex(),e=n.getAttribute("position"),i=n.getAttribute("normal"),s=n.getAttribute("uv"),r=n.getAttribute("aPortion");if(!t||!e||!i||!s||!r)return n;let a=t.array,o=e.array,l=i.array,c=s.array,h=r.array,u=new Map,d=[],g=[],x=[],v=[],p=[];function f(E,R){let T=E*512+R,b=u.get(T);if(b===void 0){b=v.length,u.set(T,b);let V=E*3,W=E*2;d.push(o[V],o[V+1],o[V+2]),g.push(l[V],l[V+1],l[V+2]),x.push(c[W],c[W+1]),v.push(R)}return b}for(let E=0;E<a.length;E+=3){let R=a[E],T=a[E+1],b=a[E+2],V=Math.round(h[R]),W=Math.round(h[T]),m=Math.round(h[b]),A=V;(V!==W||W!==m)&&(W===m?A=W:V===m||V===W?A=V:A=Math.min(V,W,m)),p.push(f(R,A),f(T,A),f(b,A))}let M=new $t;M.setAttribute("position",new Jt(new Float32Array(d),3)),M.setAttribute("normal",new Jt(new Float32Array(g),3)),M.setAttribute("uv",new Jt(new Float32Array(x),2)),M.setAttribute("aPortion",new Jt(new Float32Array(v),1));let y=v.length>65535?Uint32Array:Uint16Array;return M.setIndex(new Jt(new y(p),1)),M.computeBoundingBox(),M.computeBoundingSphere(),M}function Cm(){let n=new Yn(.118,.055,8,2),t=n.getAttribute("position"),e=n.getAttribute("uv");for(let i=0;i<t.count;i++){let s=t.getX(i),r=t.getY(i),a=s/.059,o=Math.cos(a*1.45)*.0045-.0012*Math.sin(a*3);t.setZ(i,o+Math.abs(r)*.04);let l=.003+e.getX(i)*(.247-.003),c=.386+e.getY(i)*(.497-.386);e.setXY(i,l,c)}return n.rotateX(-Math.PI/2),n.computeVertexNormals(),n}function Ie(n,t){return n&&n.length>=3?new N(n[0],n[1],n[2]):new N(t[0],t[1],t[2])}function zl(n,t){let e=new Vs,i=n.meshes,s=n.meta&&n.meta.anchors?n.meta.anchors:{},r=Ie(s.frog&&s.frog.pos,[.0536,0,-.2024]),a=s.frog&&typeof s.frog.yaw=="number"?s.frog.yaw:-.4668,o=Ie(s.mouthWorld,[.0389,.252,-.159]),l=s.platePorcelain&&s.platePorcelain.radius||.13,c=s.plateSteel&&s.plateSteel.semiAxes||[.149,.113],h=s.curryBox&&s.curryBox.size||[.2,.055,.158],u=Ie(s.platePorcelain&&s.platePorcelain.pos,[-.1803,0,.0906]),d=s.platePorcelain&&s.platePorcelain.yaw||0,g=s.platePorcelain&&s.platePorcelain.floorY||.03,x=Ie(s.plateSteel&&s.plateSteel.pos,[.1603,0,.1431]),v=s.plateSteel&&s.plateSteel.yaw||0,p=s.plateSteel&&s.plateSteel.floorY||.019,f=Ie(s.curryBox&&s.curryBox.pos,[-.03,0,.4536]),M=s.curryBox&&typeof s.curryBox.yaw=="number"?s.curryBox.yaw:-.05,y=Ie(s.spoonRest&&s.spoonRest.pos,[.1716,0,.6284]),E=s.spoonRest&&typeof s.spoonRest.yaw=="number"?s.spoonRest.yaw:-.6435,R=Ie(s.spoonRest&&s.spoonRest.bowlLocal,[-.0606,.0197,.003]),T=Math.cos(E),b=Math.sin(E),V=new N(y.x+R.x*T+R.z*b,y.y+R.y+.004,y.z-R.x*b+R.z*T),W=Ie(s.yolkCenters&&s.yolkCenters[0],[-.1997,.0637,.0879]),m=Ie(s.yolkCenters&&s.yolkCenters[1],[.1079,.0737,.1359]),A=s.props||{},H=Ie(A[1]&&A[1].pivot,[.268,0,-.245]),P=Ie(A[2]&&A[2].pivot,[.226,0,-.06]),S=Ie(A[3]&&A[3].pivot,[-.279,0,-.144]),F=Ie(A[4]&&A[4].pivot,[-.209,0,-.204]),I=Ie(A[5]&&A[5].pivot,[-.14,0,-.273]),D=s.curryBalls&&s.curryBalls.length===6?s.curryBalls.map(ct=>new N(ct[0],ct[1],ct[2])):[new N(-.088,.032,.423),new N(-.032,.032,.418),new N(.026,.032,.429),new N(-.088,.032,.481),new N(-.029,.032,.484),new N(.024,.032,.49)],B={frogPos:r,frogYaw:a,mouth:o,platePorcelain:u,platePorcFloorY:g,plateSteel:x,plateSteelFloorY:p,curryBox:f,yolk0:W,yolk1:m,spoonRest:V,spoonRestYaw:E,curryBalls:D,dishZones:s.dishZones||null,plateRadius:l,steelAxes:c,boxSize:h,propPivots:[H,P,S,F,I],propStand:H,propBill:P},U=qs("./assets/atlas_food.webp",!0),K=qs("./assets/atlas_props.webp",!0),it=qs("./assets/bg.webp",!0),rt=t==="low",vt=Mo({radial:!1,lowQuality:rt}),G=new Wn(.96,.04,1.18,1,1,1);G.translate(0,-.02,.14);let q=new jt(G,vt);q.frustumCulled=!1,e.add(q);let et=Tn({map:U,color:16777215,shininess:52,specStrength:.24}),ut=new jt(i.plate_porcelain||new $t,et);ut.position.copy(u),ut.rotation.y=d,ut.frustumCulled=!1,e.add(ut);let xt=Tn({color:15853524,shininess:46,specStrength:.2}),dt=new Oi(l*.78,32);dt.rotateX(-Math.PI/2);let Pt=new jt(dt,xt);Pt.position.set(0,g-.0025,0),Pt.frustumCulled=!1,ut.add(Pt);let Mt=Tn({map:U,color:16777215,shininess:58,specStrength:.28});Mt.uniforms.uLowQuality={value:0};let z=new jt(i.plate_steel||new $t,Mt);z.position.copy(x),z.rotation.y=v,z.frustumCulled=!1,e.add(z);let ht=Mo({radial:!0,lowQuality:rt}),$=new Oi(1,32);$.rotateX(-Math.PI/2);let st=new jt($,ht);st.scale.set(c[0]*.84,1,c[1]*.84),st.position.set(0,p-.0025,0),st.frustumCulled=!1,z.add(st);let nt=Tn({map:U,color:16777215,shininess:18,specStrength:.14}),St=new jt(i.curry_box||new $t,nt);St.position.copy(f),St.rotation.y=M,St.frustumCulled=!1,e.add(St);let Et=i.food_batch||new $t;i.food_batch&&(Gs(Et,"aPortion",10),Et=Tm(Et));let mt=Pl({map:U});mt.uniforms.uYolkCenter0.value.copy(W),mt.uniforms.uYolkCenter1.value.copy(m),mt.uniforms.uFloorY.value.set(g,p);let Bt=new jt(Et,mt);Bt.frustumCulled=!1,e.add(Bt),i.yolk_curry_gloss&&Gs(i.yolk_curry_gloss,"aPortion",60);let C=Il({map:U});C.uniforms.uYolkCenter0.value.copy(W),C.uniforms.uYolkCenter1.value.copy(m);let _=new jt(i.yolk_curry_gloss||new $t,C);if(_.frustumCulled=!1,e.add(_),i.curry_balls){Gs(i.curry_balls,"aBallId",0);let ct=i.curry_balls.getAttribute("position"),Rt=i.curry_balls.getAttribute("aBallId");if(ct&&Rt){let Xt=[[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0]];for(let te=0;te<ct.count;te++){let Le=Math.max(0,Math.min(5,Math.round(Rt.getX(te))));Xt[Le][0]+=ct.getX(te),Xt[Le][1]+=ct.getY(te),Xt[Le][2]+=ct.getZ(te),Xt[Le][3]+=1}let ae=[],_e=[],Zt=Math.cos(M),le=Math.sin(M);for(let te=0;te<6;te++){let Le=Math.max(1,Xt[te][3]),He=Xt[te][0]/Le,hn=Xt[te][1]/Le,Cn=Xt[te][2]/Le;ae.push([He,hn,Cn]);let wi=He-f.x,bi=Cn-f.z,Hi=(wi*Zt-bi*le)*.84,qi=(wi*le+bi*Zt)*.88,Gi=f.x+Hi*Zt+qi*le,w=.041,Y=f.z-Hi*le+qi*Zt;_e.push([Gi,w,Y]),D[te]&&D[te].set(Gi,w,Y)}let we=2;for(let te=0;te<ct.count;te++){let Le=Math.max(0,Math.min(5,Math.round(Rt.getX(te)))),He=ae[Le],hn=_e[Le];ct.setXYZ(te,hn[0]+(ct.getX(te)-He[0])*we,hn[1]+(ct.getY(te)-He[1])*we,hn[2]+(ct.getZ(te)-He[2])*we)}ct.needsUpdate=!0,i.curry_balls.computeBoundingBox(),i.curry_balls.computeBoundingSphere()}}let L=Ll({map:U}),k=new jt(i.curry_balls||new $t,L);k.frustumCulled=!1,e.add(k),i.frog_body&&Ol(i.frog_body);let X=Dl({map:U}),Q=new jt(i.frog_body||new $t,X);Q.position.copy(r),Q.rotation.y=a,Q.frustumCulled=!1,e.add(Q),i.frog_eyes_mouth&&Ol(i.frog_eyes_mouth);let ft=Vl(X.uniforms),yt=new jt(i.frog_eyes_mouth||new $t,ft);yt.position.copy(r),yt.rotation.y=a,yt.frustumCulled=!1,e.add(yt);let ot=new vn;ot.position.copy(V),ot.rotation.y=E;let lt=Tn({map:K,color:16777215,shininess:48,specStrength:.22}),It=new jt(i.spoon||new $t,lt);It.position.set(-R.x,-R.y,-R.z),It.frustumCulled=!1,ot.add(It);let at=Tn({map:K,color:16777215,shininess:22,specStrength:.16}),Vt=new jt(i.spoon_food||new $t,at);Vt.visible=!1,Vt.frustumCulled=!1,It.add(Vt),e.add(ot),i.table_props&&Gs(i.table_props,"aPropId",1);let wt=Ul({map:K}),_t=new jt(i.table_props||new $t,wt);_t.frustumCulled=!1,e.add(_t);let bt=Cm(),Ct=Tn({map:K,color:16777215,shininess:14,specStrength:.12}),Ht=[];for(let ct=0;ct<16;ct++){let Rt=new jt(bt,Ct);Rt.visible=!1,Rt.frustumCulled=!1,e.add(Rt),Ht.push(Rt)}let Ut=Nl({map:K}),Qt=new jt(i.contact_shadows||new $t,Ut);Qt.position.y=.0015,Qt.frustumCulled=!1,e.add(Qt);let O=Fl({map:it}),pt=new jt(new Yn(3.6,1.35,1,1),O);pt.position.set(0,.42,-.78),pt.frustumCulled=!1,e.add(pt);function Z(ct){let Rt=ct?1:0;vt.uniforms.uLowQuality.value=Rt,Mt.uniforms.uLowQuality.value=Rt,ht.uniforms.uLowQuality.value=Rt}function gt(ct,Rt){ct==="porcelain"?(et.uniforms.uOffset.value.copy(Rt),xt.uniforms.uOffset.value.copy(Rt),mt.uniforms.uPlateOffset0.value.copy(Rt),C.uniforms.uPlateOffset0.value.copy(Rt)):ct==="steel"?(Mt.uniforms.uOffset.value.copy(Rt),ht.uniforms.uOffset.value.copy(Rt),mt.uniforms.uPlateOffset1.value.copy(Rt),C.uniforms.uPlateOffset1.value.copy(Rt)):ct==="curry"&&(nt.uniforms.uOffset.value.copy(Rt),C.uniforms.uBoxOffset.value.copy(Rt),L.uniforms.uBoxOffset.value.copy(Rt))}return{scene:e,anchors:B,billPool:Ht,meshes:{table:q,platePorcelain:ut,plateSteel:z,curryBox:St,foodBatch:Bt,yolkGloss:_,curryBalls:k,frogBody:Q,frogEyes:yt,spoon:ot,spoonFood:Vt,tableProps:_t,shadows:Qt,bg:pt},materials:{table:vt,porcelain:et,steelPlate:Mt,box:nt,food:mt,yolk:C,balls:L,frogBody:X,frogEyes:ft,spoon:lt,spoonFood:at,props:wt},setLowQuality:Z,setPlateOffset:gt}}var kl={rice:new Ft(16315366),meat:new Ft(10177320),egg:new Ft(16230940),cucumber:new Ft(7055443),curry:new Ft(14260774)},Hl=5e4,Rm={porcelain:{name:"\u74F7\u76D8\u560E\u629B\u996D",price:1e5},steel:{name:"\u94C1\u76D8\u560E\u629B\u996D",price:1e5},curry:{name:"\u5496\u55B1\u9C7C\u86CB\u4E38",price:1e5}};function ql(n,t){let{anchors:e,materials:i,meshes:s}=n;function r(){return{rice:8,meat:8,cucumber:[1,1,1],egg:3,yolkPoked:!1,yolkSpread:0,yolkBurst:0}}let a=[r(),r()],o=[1,1,1,1,1,1],l={porcelain:!1,steel:!1,curry:!1},c=[0,0,0,0,0],h=[0,0,0,0,0];function u(P){let S=a[P],F=S.cucumber[0]+S.cucumber[1]+S.cucumber[2];return(S.rice+S.meat+F+S.egg)/22}function d(){let P=0;for(let S=0;S<6;S++)P+=o[S];return P/6}function g(){return u(0)<=.001&&u(1)<=.001&&d()<=.001}function x(){return u(0)<.999||u(1)<.999||d()<.999}function v(){let P=u(0),S=u(1),F=d(),I=[],D=[{key:"porcelain",ratio:P},{key:"steel",ratio:S},{key:"curry",ratio:F}],B=x();for(let it=0;it<D.length;it++){let rt=D[it],vt=Rm[rt.key],G=Math.round((1-rt.ratio)*100),q=rt.ratio<=.001,et=G>0;I.push({key:rt.key,name:vt.name,price:vt.price,eatenPct:G,cleared:q,touched:et})}let U=B?Hl*6:0;return{items:I,total:U,billUnit:Hl,billCount:B?6:0,allCleared:g(),hasAnyEaten:B}}function p(){let P=i.food.uniforms,S=i.yolk.uniforms,F=i.balls.uniforms;P.uRiceFill.value.set(a[0].rice/8,a[1].rice/8),P.uMeatFill.value.set(a[0].meat/8,a[1].meat/8),P.uEggFill.value.set(a[0].egg/3,a[1].egg/3),P.uCucMask0.value.set(a[0].cucumber[0],a[0].cucumber[1],a[0].cucumber[2]),P.uCucMask1.value.set(a[1].cucumber[0],a[1].cucumber[1],a[1].cucumber[2]),P.uYolkSpread.value.set(a[0].yolkSpread,a[1].yolkSpread),S.uYolkBurst.value.set(a[0].yolkBurst,a[1].yolkBurst),S.uEggFill.value.set(a[0].egg/3,a[1].egg/3),S.uCurryFill.value=d();for(let I=0;I<6;I++)F.uBallVis.value[I]=o[I];t.emit("food:ratios",{porcelain:u(0),steel:u(1),curry:d(),allCleared:g()})}function f(P){let S=(e.plateRadius||.13)*1.06,F=P.x-e.platePorcelain.x,I=P.z-e.platePorcelain.z;if(F*F+I*I<=S*S)return M(0,F,I,P);let D=(e.steelAxes&&e.steelAxes[0]||.149)*1.06,B=(e.steelAxes&&e.steelAxes[1]||.113)*1.06,U=(P.x-e.plateSteel.x)/D,K=(P.z-e.plateSteel.z)/B;if(U*U+K*K<=1)return M(1,P.x-e.plateSteel.x,P.z-e.plateSteel.z,P);let it=(e.boxSize&&e.boxSize[0]||.2)*.54,rt=(e.boxSize&&e.boxSize[2]||.158)*.54;if(Math.abs(P.x-e.curryBox.x)<=it&&Math.abs(P.z-e.curryBox.z)<=rt){let vt=y(P);if(vt>=0)return{zone:"curry",plateKey:"curry",foodType:"curry",ballIdx:vt,height:.044}}return null}function M(P,S,F,I){let D=a[P],B=P===0?"porcelain":"steel",U=e.dishZones&&e.dishZones[P],K=P===0?e.yolk0:e.yolk1,it=U?U.floorY:.025,rt=(q,et)=>{let ut={zone:B,plateKey:B,plateIdx:P,foodType:q,height:it+.024};if(et)for(let xt in et)ut[xt]=et[xt];return ut},vt=I.x-K.x,G=I.z-K.z;if(D.egg>0&&vt*vt+G*G<=.038*.038)return rt("egg",{yolkPoked:D.yolkPoked,height:it+.038});if(U){for(let ut=0;ut<3;ut++)if(D.cucumber[ut]>.5){let xt=U.cucumbers[ut];if(Math.hypot(S-xt[0],F-xt[1])<.036)return rt("cucumber",{cucIdx:ut})}if(D.egg>0&&Math.hypot(S-U.egg.c[0],F-U.egg.c[1])<U.egg.r)return rt("egg",{yolkPoked:D.yolkPoked,height:it+.034});let q=D.rice>0?1-Math.hypot(S-U.rice.c[0],F-U.rice.c[1])/U.rice.r:-1,et=D.meat>0?1-Math.hypot(S-U.meat.c[0],F-U.meat.c[1])/U.meat.r:-1;if(q>0||et>0)return rt(q>=et?"rice":"meat")}if(D.rice>0)return rt("rice");if(D.meat>0)return rt("meat");if(D.egg>0)return rt("egg",{yolkPoked:D.yolkPoked});for(let q=0;q<3;q++)if(D.cucumber[q]>.5)return rt("cucumber",{cucIdx:q});return null}function y(P){let S=-1,F=.068,I=e.curryBalls;for(let D=0;D<6;D++){if(o[D]<.5)continue;let B=I[D],U=Math.hypot(P.x-B.x,P.z-B.z);U<F&&(F=U,S=D)}return S}function E(P){let S=a[P];return!S||S.egg<=0||S.yolkPoked?!1:(S.yolkPoked=!0,t.emit("yolk:poke",{plateIdx:P,pos:P===0?e.yolk0:e.yolk1}),!0)}function R(P){if(!P)return!1;if(P.plateKey==="curry"){let S=P.ballIdx>=0?P.ballIdx:o.indexOf(1);if(S<0)return!1;o[S]=0}else{let S=a[P.plateIdx];if(P.foodType==="rice"&&S.rice>0)S.rice--;else if(P.foodType==="meat"&&S.meat>0)S.meat--;else if(P.foodType==="egg"&&S.egg>0)S.yolkPoked||E(P.plateIdx),S.egg--;else if(P.foodType==="cucumber"){let F=P.cucIdx!==void 0?P.cucIdx:S.cucumber.indexOf(1);F>=0&&(S.cucumber[F]=0)}else return!1}return T(P.foodType),p(),!0}function T(P){if(!P){s.spoonFood.visible=!1,s.spoonFood.scale.set(1,1,1);return}s.spoonFood.visible=!0,P==="curry"?s.spoonFood.scale.set(1.5,1.75,1.5):s.spoonFood.scale.set(1,1,1);let S=kl[P]||kl.rice;i.spoonFood.uniforms.uColor.value.copy(S)}function b(){return!l.porcelain&&u(0)<=.001?(l.porcelain=!0,"porcelain"):!l.steel&&u(1)<=.001?(l.steel=!0,"steel"):!l.curry&&d()<=.001?(l.curry=!0,"curry"):null}function V(P){if(P==="porcelain")a[0]=r(),l.porcelain=!1;else if(P==="steel")a[1]=r(),l.steel=!1;else if(P==="curry"){for(let S=0;S<6;S++)o[S]=1;l.curry=!1}p()}function W(){a[0]=r(),a[1]=r();for(let P=0;P<6;P++)o[P]=1;l.porcelain=!1,l.steel=!1,l.curry=!1,p()}function m(P){let S=e.propPivots||[e.propStand];for(let F=0;F<S.length;F++){if(F===1)continue;let I=S[F],D=F===0?.095:.068;if(Math.hypot(P.x-I.x,P.z-I.z)<D)return F}return-1}function A(P){P<0||P>=5||(h[P]=7.2,t.emit("prop:tap",{propIdx:P}))}function H(P){let S=!1;for(let I=0;I<2;I++){let D=a[I];D.yolkPoked&&D.yolkSpread<1&&(D.yolkSpread=Math.min(1,D.yolkSpread+P/1.2),D.yolkBurst=Math.min(1,D.yolkBurst+P/.32),S=!0)}S&&(i.food.uniforms.uYolkSpread.value.set(a[0].yolkSpread,a[1].yolkSpread),i.yolk.uniforms.uYolkBurst.value.set(a[0].yolkBurst,a[1].yolkBurst));let F=i.props.uniforms.uPropBounce.value;for(let I=0;I<5;I++)if(Math.abs(c[I])>5e-4||Math.abs(h[I])>5e-4){let D=-65*c[I]-7.5*h[I];h[I]+=D*P,c[I]+=h[I]*P,F[I]=c[I]}else F[I]=0}return p(),{hitTestZone:f,hitTestProp:m,pokeYolk:E,consumeScoop:R,setSpoonFoodVisual:T,checkNewlyCleared:b,areAllCleared:g,hasAnyEaten:x,getMealSummary:v,refillPlate:V,refillAll:W,triggerPropBounce:A,getPlateRatio:u,getCurryRatio:d,update:H,forceEmpty(P){if(P==="porcelain")a[0].rice=0,a[0].meat=0,a[0].egg=0,a[0].cucumber=[0,0,0];else if(P==="steel")a[1].rice=0,a[1].meat=0,a[1].egg=0,a[1].cucumber=[0,0,0];else for(let S=0;S<6;S++)o[S]=0;p()}}}var Gl={rice:["\u597D\u9999","\u70ED\u4E4E\u7684\u771F\u8212\u670D","\u771F\u4E0B\u996D","\u518D\u6765\u4E00\u53E3"],meat:["\u6709\u70B9\u8FA3\u4F46\u5F88\u9999","\u591F\u5165\u5473","\u5636\u54C8\u597D\u8FA3","\u8D8A\u5403\u8D8A\u9999"],egg:["\u86CB\u9EC4\u6D41\u51FA\u6765\u4E86","\u6D41\u5FC3\u592A\u7EDD\u4E86","\u62CC\u996D\u6B63\u597D"],curry:["Q\u5F39","\u597D\u5F39\u7259","\u4E00\u53E3\u4E00\u9897"],cucumber:["\u560E\u5431\u8106","\u5F88\u6E05\u723D","\u89E3\u8FA3\u6B63\u597D"]};function Pm(n){let t=Gl[n]||Gl.rice;return t[Math.floor(Math.random()*t.length)]}function Wl(n,t){let e=n.materials.frogBody.uniforms,i=0,s=0,r=0,a=0,o=0,l=0,c=0,h=0,u=.9,d="rice",g=-1,x=0,v=0,p=0,f="happy",M=!1,y=0,E=0,R=0,T=0,b=1,V=0;function W(D,B){if(M){s=.36,r=-.04;return}let U=n.anchors.frogPos,K=D.x-U.x,it=D.z-U.z,rt=D.y-(U.y+.2),vt=B?25*Math.PI/180:10*Math.PI/180,G=B?15*Math.PI/180:6*Math.PI/180;s=Math.max(-vt,Math.min(vt,Math.atan2(K,Math.max(it,.12))*.45)),r=Math.max(-G,Math.min(G,-rt*1.4))}function m(D){M=!!D}function A(D){l=Math.max(0,Math.min(1,D))}function H(D,B){f=D||"happy",p=B||1.25}function P(D){d=D||"rice",d==="meat"?(u=1.1,x++,v=0):d==="egg"?(u=1.2,x=0,v=0):d==="curry"?(u=1,x=0,v++):d==="cucumber"?(u=.7,x=0,v=0):(u=.9,x=0,v=0),h=u,g=-1,l=0;let B=Pm(d),U=!1,K=!1;return d==="meat"&&x>=3?(B="\u8FA3\u5230\u5192\u70DF",K=!0,x=0):d==="curry"&&v>=6&&(B="\u516D\u9897\u5168\u5403\u5149",U=!0,v=0),t.emit("frog:expression",{foodType:d,label:B,gold:U,spicySuper:K}),u}function S(){y=.36}function F(){E=.32,t.emit("frog:poke")}function I(D){i+=D;let B=1-Math.exp(-D*12);e.uBreath.value=Math.sin(i/4*Math.PI*2)*.5+.5;let U=0,K=1,it=0,rt=0,vt=0,G=0;if(h>0){h=Math.max(0,h-D);let ut=u-h,dt=ut*(d==="cucumber"?5:3.3),Pt=Math.floor(dt);Pt!==g&&Pt<4&&(g=Pt,t.emit("frog:chewTick",{foodType:d})),U=-.06*Math.sin(dt%1*Math.PI*2),d==="meat"?(rt=.8,K=.6):d==="egg"?(K=.25,vt=Math.sin(ut*Math.PI*3.3)*(4*Math.PI/180)):d==="curry"?(it=1,U*=1.35):d==="cucumber"&&(K=ut<.16?1.15:1)}else p>0&&(p=Math.max(0,p-D),G=(.5+.5*Math.sin(i*24))*.68,U=Math.sin(i*11)*.028,f==="spicy"?rt=.72:(K=.48,vt=Math.sin(i*5.8)*(3.8*Math.PI/180)));E>0&&(E=Math.max(0,E-D),U+=Math.sin(E*28)*.05,K=1.15);let q=0;y>0&&(y=Math.max(0,y-D),q=Math.sin(y*35)*.24);let et=Math.max(l,G);a+=(s-a)*B,o+=(r-o)*B,c+=(et-c)*(1-Math.exp(-D*16)),R+=(rt-R)*B,T+=(it-T)*B,b+=(K-b)*B,V+=(vt-V)*B,e.uHeadYaw.value=a+q,e.uHeadPitch.value=o,e.uMouthOpen.value=c,e.uBlush.value=R,e.uCheekPuff.value=T,e.uEyeScaleY.value=b,e.uSquash.value=U,e.uSway.value=V}return{setLookTarget:W,setChatFacing:m,setMouthOpen:A,startTalk:H,startChew:P,triggerShakeHead:S,triggerPoke:F,update:I}}var ke=96;function Yl(n,t){let e=new Float32Array(ke*3),i=new Float32Array(ke*3),s=new Float32Array(ke*3),r=new Float32Array(ke),a=new Float32Array(ke),o=new Float32Array(ke),l=new Float32Array(ke),c=new Float32Array(ke),h=new $t,u=new Jt(e,3),d=new Jt(s,3),g=new Jt(r,1),x=new Jt(a,1);h.setAttribute("position",u),h.setAttribute("aColor",d),h.setAttribute("aSize",g),h.setAttribute("aAlpha",x);let v=Bl(),p=new Us(h,v);p.frustumCulled=!1,n.add(p);let f=0,M=ke;function y(V,W,m,A,H,P,S,F,I,D,B,U){let K=f%M;f=(f+1)%M;let it=K*3;e[it]=V,e[it+1]=W,e[it+2]=m,i[it]=A,i[it+1]=H,i[it+2]=P,s[it]=S,s[it+1]=F,s[it+2]=I,r[K]=D,a[K]=1,o[K]=B,l[K]=B,c[K]=U}function E(V,W,m){let A=W?W.x:0,H=W?W.y:.05,P=W?W.z:0,S=M<ke?.5:1;if(V==="steam"){let rt=Math.max(2,Math.round((m||4)*S));for(let vt=0;vt<rt;vt++)y(A+(Math.random()-.5)*.06,H+.04,P+(Math.random()-.5)*.04,(Math.random()-.5)*.05,.16+Math.random()*.12,(Math.random()-.5)*.04,.96,.94,.9,18+Math.random()*10,.65+Math.random()*.25,-.08);return}let F=.96,I=.92,D=.84,B=m||3,U=7.5,K=1.6;V==="meat"?(F=.72,I=.26,D=.14,U=7.5):V==="egg"||V==="sparkle"?(F=.98,I=.72,D=.14,B=m||6,U=9.5,K=.35):V==="curry"?(F=.85,I=.6,D=.15,B=m||3,U=8.5,K=1.9):V==="cucumber"&&(F=.42,I=.72,D=.34,B=m||4,U=8,K=1.8);let it=Math.max(1,Math.round(B*S));for(let rt=0;rt<it;rt++){let vt=Math.random()*Math.PI*2,G=.08+Math.random()*.16;y(A+(Math.random()-.5)*.025,H+.015,P+(Math.random()-.5)*.025,Math.cos(vt)*G,.15+Math.random()*.18,Math.sin(vt)*G,F,I,D,U+Math.random()*3,.42+Math.random()*.22,K)}}function R(V){let W=!1;for(let m=0;m<ke;m++){if(o[m]<=0){a[m]>0&&(a[m]=0,W=!0);continue}W=!0,o[m]-=V;let A=m*3;i[A+1]-=c[m]*V,e[A]+=i[A]*V,e[A+1]+=i[A+1]*V,e[A+2]+=i[A+2]*V,a[m]=Math.max(0,o[m]/l[m])}W&&(u.needsUpdate=!0,d.needsUpdate=!0,g.needsUpdate=!0,x.needsUpdate=!0)}function T(V){M=V?48:ke}function b(V){v.uniforms.uScale.value=Math.max(1,V)}return t.on("yolk:poke",V=>E("egg",V.pos,8)),{burst:E,update:R,setLowQuality:T,setDprScale:b}}var So=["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"],Eo=["SUQzBAAAAAAAIlRTU0UAAAAOAAADTGF2ZjYzLjEuMTAxAAAAAAAAAAAAAAD/83DAAAAAAAAAAAAASW5mbwAAAA8AAAArAAAN4AASEhgYHh4jIyMpKS4uNDQ0Ojo/P0VFRUtLUFBWVlZcXGFhZ2dnbW1ycnh4eH5+g4OJiYmPj5SUmpqaoKClpaurq7Cwtra8vLzBwcfHzc3N0tLY2N7e3uPj6env7+/09Pr6//8AAAAATGF2YzYzLjEuAAAAAAAAAAAAAAAAJAQQAAAAAAAADeDcwXnEAAAAAAAAAAAAAAAAAP/zMMQAAAADSAAAAABMQU1FVVVVTEFNRTQuMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zMsRBAAADSAAAAABVVVVVVVVVTEFNRTQuMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/8zDEgwAAA0gAAAAAVVVVVVVVTEFNRTQuMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/8zLEvQAAA0gAAAAAVVVVVVVVVUxBTUU0LjBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//MwxL4AAANIAAAAAFVVVVVVVUxBTUU0LjBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//MwxL4AAANIAAAAAFVVVVVVVUxBTUU0LjBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//MyxL0AAANIAAAAAFVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zMMS+AAADSAAAAABVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zMMS+AAADSAAAAABVVVVVVVVVQRIxW2oFBQ5ASIMXIxWT0KyekBIxc97GQ54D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"];function Xl(n){let t=window.atob(n),e=t.length,i=new Uint8Array(e);for(let s=0;s<e;s++)i[s]=t.charCodeAt(s);return i.buffer}function Ql(n){let t=null,e=null,i=null,s=!!n,r=[],a=14,o=[],l=[],c=!1,h=-1,u=-1,d=0;function g(E){if(!(c||!E)){c=!0;for(let R=0;R<So.length;R++)try{E.decodeAudioData(Xl(So[R]),T=>{T&&o.push(T)},()=>{})}catch(T){}for(let R=0;R<Eo.length;R++)try{E.decodeAudioData(Xl(Eo[R]),T=>{T&&l.push(T)},()=>{})}catch(T){}}}function x(){if(t){if(t.state==="suspended")try{t.resume()}catch(R){}return t}let E=window.AudioContext||window.webkitAudioContext;if(!E)return null;try{t=new E,e=t.createGain(),e.gain.value=s?0:.74,i=t.createBiquadFilter(),i.type="lowpass",i.frequency.value=1050,i.Q.value=.7;let R=t.createDynamicsCompressor();return i.connect(e),e.connect(R),R.connect(t.destination),g(t),t.state==="suspended"&&t.resume(),t}catch(R){return null}}function v(E,R){for(;r.length>=a;){let T=r.shift();try{T.stop()}catch(b){}}r.push(E),E.onended=()=>{let T=r.indexOf(E);T>=0&&r.splice(T,1)};try{E.stop(R)}catch(T){}}function p(E,R){if(E<=1)return 0;let T=Math.floor(Math.random()*E);return T===R&&(T=(T+1)%E),T}function f(E,R,T,b,V,W){let m=x();if(!m||!e||s||!E.length)return!1;let A=p(E.length,R?u:h);R?u=A:h=A;let H=E[A],P=m.createBufferSource();P.buffer=H,P.playbackRate.value=b+Math.random()*(V-b);let S=m.createGain();S.gain.value=T,P.connect(S),S.connect(e);let F=Math.min(H.duration,W||H.duration);return P.start(m.currentTime,0,F),v(P,m.currentTime+F+.04),!0}function M(E,R,T,b,V,W){let m=x();if(!m||!i||s)return;let A=m.currentTime+(W||0),H=m.createOscillator(),P=m.createGain();H.type=E,H.frequency.setValueAtTime(R,A),T&&T!==R&&H.frequency.exponentialRampToValueAtTime(Math.max(T,28),A+b),P.gain.setValueAtTime(1e-4,A),P.gain.linearRampToValueAtTime(V,A+Math.min(.01,b*.25)),P.gain.exponentialRampToValueAtTime(1e-4,A+b),H.connect(P),P.connect(i),H.start(A),v(H,A+b+.02)}function y(E,R,T,b,V,W){let m=x();if(!m||!i||s)return;let A=m.currentTime+(W||0),H=m.createOscillator(),P=m.createBiquadFilter(),S=m.createGain();H.type="triangle",H.frequency.setValueAtTime(E,A),H.frequency.exponentialRampToValueAtTime(Math.max(R,60),A+b*.45),H.frequency.exponentialRampToValueAtTime(Math.max(T,60),A+b),P.type="bandpass",P.frequency.setValueAtTime(Math.min(920,R*1.5),A),P.Q.value=2,S.gain.setValueAtTime(1e-4,A),S.gain.linearRampToValueAtTime(V,A+.01),S.gain.exponentialRampToValueAtTime(1e-4,A+b),H.connect(P),P.connect(S),S.connect(i),H.start(A),v(H,A+b+.02)}return{unlock(){x()},setMuted(E){s=!!E,e&&t&&e.gain.setValueAtTime(s?0:.74,t.currentTime)},isMuted(){return s},suspend(){if(t&&t.state==="running")try{t.suspend()}catch(E){}},resume(){if(t&&t.state==="suspended"&&!s)try{t.resume()}catch(E){}},pickup(){M("sine",240,310,.055,.08)},scrapeRice(){let E=performance.now();E-d<110||(d=E,M("triangle",210+Math.random()*30,175,.045,.055))},scrapeMeat(){let E=performance.now();E-d<110||(d=E,M("triangle",185+Math.random()*25,150,.048,.06))},rimTap(){M("triangle",260,185,.065,.08)},pokeYolk(){M("sine",310,520,.085,.15,0),M("sine",440,620,.07,.09,.035)},scoopBall(){M("sine",260,440,.09,.14)},mouthAh(){let E=360+Math.random()*45;y(E,E*1.32,E*1.16,.095,.12,0)},bite(){f(o,!1,.96,.94,1.08,.9)||M("triangle",300,190,.06,.14,0)},chew(){o.length&&Math.random()<.42&&f(o,!1,.62,.95,1.12,.42)},steam(){},refillSlide(){M("triangle",262,262,.12,.11,.04),M("triangle",392,392,.16,.12,.14)},saveOk(){M("triangle",349,349,.14,.14,0),M("triangle",440,440,.15,.14,.07),M("sine",523,523,.22,.15,.14)},payOk(){M("triangle",392,392,.13,.15,0),M("triangle",494,494,.13,.15,.07),M("triangle",587,587,.16,.16,.14),M("sine",784,784,.24,.13,.22)},billSlap(E){let R=1+(E||0)%3*.04;M("sine",148*R,66,.065,.22,0),M("triangle",340*R,175,.048,.14,.006)},coinCollect(){M("triangle",294,294,.11,.15,0),M("sine",440,440,.18,.16,.065)},gibberish(E){if(f(l,!0,.9,.94,1.08,1.15))return;let R=Math.max(4,Math.min(7,E||5)),T=[340,390,440,490,540],b=0;for(let V=0;V<R;V++){let W=T[Math.floor(Math.random()*T.length)],m=.06;y(W,W*1.22,W*.96,m,.14,b),b+=m+.02}},squeak(){f(l,!0,.78,1.02,1.14,.45)||y(420,580,460,.095,.14,0)},propTap(){M("triangle",320,230,.06,.12)}}}function Jl(n,t,e){let i=new Ns,s=new Ye(new N(0,1,0),0),r=new zt,a=new N,o=null,l="mouse",c=0,h=0,u=0,d=0,g=0,x=0,v=0,p=!1;function f(A,H){let{width:P,height:S}=t.getSize();return r.x=A/Math.max(P,1)*2-1,r.y=-(H/Math.max(S,1))*2+1,i.setFromCamera(r,t.camera),i.ray}function M(A,H,P,S){let F=f(A,H);return s.constant=-(P||0),F.intersectPlane(s,S)||S.set(0,P||0,.1),S.x=Math.max(-.48,Math.min(.48,S.x)),S.z=Math.max(-.24,Math.min(.74,S.z)),S}function y(A,H,P,S){let F=f(A,H);return s.constant=-(P||0),!!F.intersectPlane(s,S)}function E(A,H,P){return M(A,H,0,P)}function R(A,H,P){if(P==="touch"){let{scale:S}=t.getSize(),F=Math.min(28,20*S);return{x:A,y:H-F}}return{x:A,y:H}}function T(A,H){let P=f(A,H),S=new N,F=y(A,H,.02,S);return{rayOrigin:P.origin.clone(),rayDir:P.direction.clone(),rawGround:F?S:null}}function b(A){if(p||o!==null||A.target&&A.target!==n)return;let H=A.pointerType==="touch",{width:P}=t.getSize();if(H&&(A.clientX<12||A.clientX>P-12))return;A.preventDefault(),o=A.pointerId,l=A.pointerType||"mouse";try{n.setPointerCapture(o)}catch(D){}let S=performance.now();c=S,x=S,h=A.clientX,u=A.clientY,d=A.clientX,g=A.clientY,v=0;let F=R(A.clientX,A.clientY,l);M(F.x,F.y,.04,a);let I=T(A.clientX,A.clientY);e.emit("input:down",{x:A.clientX,y:A.clientY,aimX:F.x,aimY:F.y,pointerType:l,ground:a.clone(),rawGround:I.rawGround,rayOrigin:I.rayOrigin,rayDir:I.rayDir})}function V(A){if(o===null||A.pointerId!==o)return;A.preventDefault();let H=performance.now(),P=Math.max(H-x,1),S=A.clientX-d,F=A.clientY-g,I=Math.hypot(S,F),D=I/P,B=Math.hypot(A.clientX-h,A.clientY-u);B>v&&(v=B),d=A.clientX,g=A.clientY,x=H;let U=R(A.clientX,A.clientY,l);M(U.x,U.y,.04,a),e.emit("input:move",{x:A.clientX,y:A.clientY,aimX:U.x,aimY:U.y,pointerType:l,ground:a.clone(),stepPx:I,speedPxMs:D,movedMax:v})}function W(A,H){if(o===null||A.pointerId!==o)return;A.preventDefault();try{n.releasePointerCapture(o)}catch(D){}o=null;let{scale:P}=t.getSize(),S=performance.now()-c,F=!H&&S<260&&v<10*P,I=T(A.clientX,A.clientY);e.emit("input:up",{x:A.clientX,y:A.clientY,isTap:F,movedMax:v,pointerType:l,rawGround:I.rawGround,rayOrigin:I.rayOrigin,rayDir:I.rayDir})}function m(A){A.target===n&&A.preventDefault()}return n.addEventListener("pointerdown",b,{passive:!1}),n.addEventListener("pointermove",V,{passive:!1}),n.addEventListener("pointerup",A=>W(A,!1),{passive:!1}),n.addEventListener("pointercancel",A=>W(A,!0),{passive:!1}),n.addEventListener("touchmove",m,{passive:!1}),{setLocked(A){p=!!A},screenToGround:E,screenToPlaneY:M,screenToPlaneUnclamped:y}}function wo(n,t,e){let i=Math.max(0,Math.min(1,(e-n)/(t-n)));return i*i*(3-2*i)}function bo(n,t,e,i,s,r,a,o){if(!n||!t)return-1;let l=(n.x-e)/r,c=(n.y-i)/a,h=(n.z-s)/o,u=t.x/r,d=t.y/a,g=t.z/o,x=u*u+d*d+g*g,v=l*u+c*d+h*g,p=l*l+c*c+h*h-1,f=v*v-x*p;if(f<0||x<=1e-8)return-1;let M=(-v-Math.sqrt(f))/x;return M>0?M:-1}function Zl(n,t,e,i){if(!n||!t||Math.abs(t.y)<1e-5)return!1;let s=(e-n.y)/t.y;return s<=0?!1:(i.set(n.x+t.x*s,e,n.z+t.z*s),!0)}var Kl={rice:["\u7C73\u996D\u88F9\u7740\u8089\u6C41\u771F\u9999","\u70ED\u4E4E\u4E4E\u7684\u771F\u8212\u670D","\u6162\u70B9\u5582\uFF0C\u5403\u5F97\u5B8C","\u6CF0\u7C73\u5438\u6EE1\u6C64\u6C41\u592A\u7EDD\u4E86","\u518D\u5582\u4E00\u53E3\u7C73\u996D\u561B"],meat:["\u7A0D\u5FAE\u6709\u70B9\u8FA3\uFF0C\u7279\u4E0B\u996D","\u8FD9\u53E3\u8089\u672B\u591F\u9999","\u8FA3\u5F97\u521A\u597D\uFF0C\u518D\u6765\u4E00\u53E3","\u4E5D\u5C42\u5854\u7092\u8089\u672B\u592A\u5730\u9053\u4E86","\u8D8A\u8FA3\u8D8A\u60F3\u5403"],egg:["\u6D41\u5FC3\u86CB\u62CC\u996D\u6700\u7A33\u4E86","\u86CB\u9EC4\u88F9\u5728\u996D\u4E0A\u597D\u9999","\u8FD9\u53E3\u6D41\u5FC3\u592A\u6EE1\u8DB3\u4E86","\u7126\u8FB9\u714E\u86CB\u6B63\u5408\u80C3\u53E3"],curry:["\u5927\u9C7C\u86CB\u597D\u5F39\u7259","\u5496\u55B1\u5473\u591F\u6D53\u90C1","\u4E00\u53E3\u4E00\u5927\u9897\u592A\u723D\u4E86","\u6C41\u6C34\u5728\u5634\u91CC\u7206\u5F00\u4E86"],cucumber:["\u9752\u74DC\u8106\u8106\u7684\u6B63\u597D\u89E3\u8FA3","\u56BC\u7740\u597D\u6E05\u723D","\u5494\u5693\u4E00\u53E3\u771F\u89E3\u817B"],clear:["\u8FD9\u76D8\u5403\u5E72\u51C0\u5566\uFF0C\u771F\u75DB\u5FEB","\u809A\u76AE\u5706\u4E86\u4E00\u5708\uFF0C\u597D\u6EE1\u8DB3"],poke:["\u6233\u6211\u5E72\u561B\uFF0C\u8FD8\u6CA1\u5403\u9971\u5462","\u809A\u5B50\u8FD8\u6709\u7A7A\u4F4D\uFF0C\u7EE7\u7EED\u5582","\u4ECA\u5929\u8FD9\u684C\u5403\u5F97\u771F\u5F00\u5FC3","\u966A\u6211\u591A\u5403\u4E24\u53E3\u561B"]};function Im(n){let t=Kl[n]||Kl.rice;return t[Math.floor(Math.random()*t.length)]}function jl({rig:n,rendererRig:t,input:e,food:i,frog:s,fx:r,audio:a,storage:o,checkout:l,bus:c}){let{anchors:h,meshes:u}=n,d="IDLE",g=!1,x=null,v=null,p=0,f=0,M=null,y=0,E=0,R=0,T=0,b=0,V=0,W=0,m=2,A=!1,H=0,P=!1,S=h.spoonRest.clone(),F=h.spoonRest.clone(),I=h.spoonRest.clone(),D=0,B=!1,U=0,K=0,it=0,rt=0,vt=0,G=0,q=!1,et=new N,ut=new N,xt=new N,dt=new N,Pt=new N;function Mt(L,k){let{width:X,height:Q}=t.getSize();return k.copy(L).project(t.camera),k.x=(k.x*.5+.5)*X,k.y=(-k.y*.5+.5)*Q,k}function z(L){if(d===L)return;let k=d;d=L,c.emit("fsm:state",{state:L,prev:k})}function ht(){let{width:L,height:k}=t.getSize();return Mt(h.mouth,xt),{x:xt.x||L*.54,y:xt.y||k*.3}}function $(L,k){A=!0,H=2.3,t.setChatMode(!0),s.setChatFacing(!0);let X=Im(L),Q=Math.max(4,Math.min(8,Math.round(X.length/2.2)));s.startTalk(k||"happy",1.35),a.gibberish(Q,k||"happy"),c.emit("closeup:caption",{text:X,show:!0}),c.emit("closeup:state",{active:!0})}function st(){!A&&H<=0||(A=!1,H=0,t.setChatMode(!1),s.setChatFacing(!1),c.emit("closeup:caption",{text:"",show:!1}),c.emit("closeup:state",{active:!1}))}function nt(L,k,X){let Q=.038,ft=Math.hypot(L-h.platePorcelain.x,k-h.platePorcelain.z),yt=h.plateRadius||.13;if(ft<yt+.03){let wt=h.platePorcFloorY||.03,_t=ft>yt-.025;Q=Math.max(Q,X&&!_t?wt+.024:wt+.044)}let ot=h.steelAxes&&h.steelAxes[0]||.149,lt=h.steelAxes&&h.steelAxes[1]||.113,It=Math.hypot((L-h.plateSteel.x)/(ot+.025),(k-h.plateSteel.z)/(lt+.025));if(It<1){let wt=h.plateSteelFloorY||.019,_t=It>.78;Q=Math.max(Q,X&&!_t?wt+.024:wt+.044)}let at=(h.boxSize&&h.boxSize[0]||.2)*.5+.025,Vt=(h.boxSize&&h.boxSize[2]||.158)*.5+.025;if(Math.abs(L-h.curryBox.x)<at&&Math.abs(k-h.curryBox.z)<Vt){let wt=Math.abs(L-h.curryBox.x)>at-.035||Math.abs(k-h.curryBox.z)>Vt-.035;Q=Math.max(Q,X&&!wt?.056:.076)}return Q}function St(L,k,X,Q){let ft=ht(),{scale:yt}=t.getSize(),ot=Math.hypot(L-ft.x,k-ft.y);if(X){let It=1-wo(42*yt,175*yt,ot),at=.095+(h.mouth.y-.095)*It;e.screenToPlaneY(L,k,at,dt);let Vt=h.mouth.z+.036;dt.z<Vt&&Math.abs(dt.x-h.frogPos.x)<.14&&(dt.z=Vt);let wt=nt(dt.x,dt.z,!1)+.022;return dt.y=Math.max(at,wt),dt}e.screenToPlaneY(L,k,.042,dt);let lt=h.frogPos.z+.11;return dt.z<lt&&Math.abs(dt.x-h.frogPos.x)<.13&&(dt.z=lt),dt.y=nt(dt.x,dt.z,Q),dt}function Et(L){let k=L.rayOrigin,X=L.rayDir,Q=L.rawGround;if(l&&l.tryCollectBillByRay(k,X,Q))return;let ft=[],yt=h.frogPos,ot=bo(k,X,yt.x,yt.y+.158,yt.z+.015,.092,.162,.088);ot>0&&ft.push({kind:"frog",t:ot});let lt=h.propStand,It=bo(k,X,lt.x,lt.y+.088,lt.z,.078,.105,.085);It>0&&ft.push({kind:"lying",t:It});let at=h.propPivots||[],Vt=[{idx:2,cy:.058,rx:.046,ry:.064,rz:.046},{idx:3,cy:.098,rx:.042,ry:.104,rz:.042},{idx:4,cy:.122,rx:.044,ry:.128,rz:.044}];for(let wt=0;wt<Vt.length;wt++){let _t=Vt[wt],bt=at[_t.idx];if(!bt)continue;let Ct=bo(k,X,bt.x,bt.y+_t.cy,bt.z,_t.rx,_t.ry,_t.rz);Ct>0&&ft.push({kind:"prop",propIdx:_t.idx,t:Ct})}if(ft.length>0){ft.sort((_t,bt)=>_t.t-bt.t);let wt=ft[0];if(wt.kind==="frog"){s.triggerPoke(),$("poke","happy");return}if(wt.kind==="lying"){st(),c.emit("checkout:spitOne");return}if(wt.kind==="prop"){i.triggerPropBounce(wt.propIdx),a.propTap();return}}if(Zl(k,X,h.yolk0.y,Pt)&&Math.hypot(Pt.x-h.yolk0.x,Pt.z-h.yolk0.z)<=.048&&i.pokeYolk(0)){a.pokeYolk();return}if(Zl(k,X,h.yolk1.y,Pt)&&Math.hypot(Pt.x-h.yolk1.x,Pt.z-h.yolk1.z)<=.048&&i.pokeYolk(1)){a.pokeYolk();return}if(Q){let wt=i.hitTestZone(Q);wt&&(wt.zone==="porcelain"||wt.zone==="steel")&&a.rimTap(wt.zone==="steel")}}function mt(){if(!x)return;let L=x.foodType;x=null,i.setSpoonFoodVisual(null),y=.05,rt=.08,vt=.36,R=0;let k=performance.now();b>0&&k-b<=2200?T++:T=1;let X=o.get();X.bites++,X.byFood[L]!==void 0&&X.byFood[L]++,T>X.bestCombo&&(X.bestCombo=T),X.onboarded||(X.onboarded=!0,c.emit("onboard:done")),o.scheduleSave(),a.bite(),E=s.startChew(L),z("CHEWING");let Q=h.mouth.clone();if(L==="rice"?r.burst("rice",Q,3):L==="meat"?(r.burst("steam",Q,3),a.steam()):L==="egg"?r.burst("sparkle",Q,6):L==="curry"?r.burst("curry",Q,2):L==="cucumber"&&r.burst("cucumber",Q,4),T>=2&&i.triggerPropBounce(0),W++,W>=m){W=0,m=2+Math.floor(Math.random()*2);let ft=L==="meat"?"spicy":"happy";setTimeout(()=>{!g&&d!=="REFILL"&&$(L,ft)},360)}c.emit("bite:done",{foodType:L,bites:X.bites,clears:X.clears,combo:T})}function Bt(L){let k=o.get();k.clears++,o.scheduleSave(),i.triggerPropBounce(0),W=0,m=2,setTimeout(()=>{!g&&d!=="REFILL"&&$("clear","happy")},320);let X=L==="porcelain"?h.platePorcelain:L==="steel"?h.plateSteel:h.curryBox,Q=Mt(X,ut),ft=i.areAllCleared();c.emit("plate:cleared",{plateKey:L,x:Q.x,y:Q.y,clears:k.clears,bites:k.bites,allCleared:ft}),ft&&c.emit("meal:allCleared")}function C(){st(),G=.95,q=!1,g=!1,B=!1,x=null,i.setSpoonFoodVisual(null),z("REFILL"),a.refillSlide()}c.on("meal:serveNew",C),c.on("closeup:dismiss",st),c.on("input:down",L=>{if(a.unlock(),d==="REFILL")return;let k=t.getChatBlend?t.getChatBlend():0;if(A||k>.16){st(),P=!0,g=!0,B=!1;return}if(P=!1,g=!0,B=!!x,B){D=.08;let X=St(L.aimX,L.aimY,!0,!1);F.copy(X),I.copy(X),d!=="CHEWING"&&(a.pickup(),z("CARRYING"))}}),c.on("input:move",L=>{if(!g||d==="REFILL")return;let{scale:k}=t.getSize();if(P){let Vt=t.getChatBlend?t.getChatBlend():0;if(L.movedMax<22*k||Vt>.42)return;P=!1}if(L.movedMax<6*k)return;let X=i.hitTestZone(L.ground);if(!B){B=!0,D=.08;let Vt=St(L.aimX,L.aimY,!!x,!!X);F.copy(Vt),I.copy(Vt)}M=X?X.zone:null;let Q=St(L.aimX,L.aimY,!!x,!!X),ft=(Q.x-I.x)*32;if(K+=Math.max(-8,Math.min(8,-ft)),I.copy(Q),F.copy(Q),!x){if(X){d==="IDLE"&&(a.pickup(),z("SCOOPING")),X.foodType==="egg"&&!X.yolkPoked&&i.pokeYolk(X.plateIdx)&&(a.pokeYolk(),X.yolkPoked=!0),v=X,L.speedPxMs>=.03&&L.speedPxMs<=4&&(p+=L.stepPx,Math.floor(p/(24*k))>Math.floor((p-L.stepPx)/(24*k))&&(r.burst(X.foodType,F,2),X.foodType==="meat"?a.scrapeMeat(L.speedPxMs):a.scrapeRice(L.speedPxMs)));let Vt=X.foodType==="cucumber"?14*k:24*k;X.foodType!=="curry"&&p>=Vt&&i.consumeScoop(X)&&(x={foodType:X.foodType,plateKey:X.plateKey},p=0,f=0,d!=="CHEWING"&&z("CARRYING"))}else p=0,f=0,v=null,d==="SCOOPING"&&z("IDLE");return}L.speedPxMs>3.8&&r.burst(x.foodType,S,2);let yt=Mt(F,ut),ot=ht(),lt=Math.hypot(yt.x-ot.x,yt.y-ot.y),It=120*k,at=78*k;if(d==="CHEWING"){lt<It&&V<=0&&(s.triggerShakeHead(),V=.6);return}if(d==="CARRYING"&&lt<It?(z("ANTICIPATION"),a.mouthAh()):d==="ANTICIPATION"&&lt>It+24*k&&(z("CARRYING"),s.setMouthOpen(0),R=0),d==="ANTICIPATION"){let Vt=Math.max(0,Math.min(1,1-lt/It));if(s.setMouthOpen(Vt*Vt*(3-2*Vt)),lt<at){let wt=h.mouth.clone();wt.z+=.036,F.lerp(wt,.28)}}}),c.on("input:up",L=>{if(d!=="REFILL"){if(g=!1,B=!1,p=0,f=0,P){P=!1;return}if(L.isTap){Et(L);return}if(x&&d==="ANTICIPATION"){let{scale:k}=t.getSize(),X=Mt(S,ut),Q=ht();if(Math.hypot(X.x-Q.x,X.y-Q.y)<105*k){mt();return}}(d==="SCOOPING"||d==="CARRYING"||d==="ANTICIPATION")&&(s.setMouthOpen(0),z("IDLE"))}}),c.on("frog:chewTick",L=>a.chew(L.foodType)),c.on("frog:expression",L=>{L.spicySuper&&(r.burst("steam",h.mouth,6),a.steam());let k=Mt(h.mouth,ut);c.emit("hud:sticker",{label:L.label,gold:L.gold,x:k.x,y:k.y-42})});function _(L){if(y>0){y=Math.max(0,y-L);return}if(V>0&&(V-=L),H>0&&(H-=L,H<=0&&st()),vt>0){vt=Math.max(0,vt-L);let ft=1-vt/.36;t.setZoomPulse(Math.sin(ft*Math.PI))}else t.setZoomPulse(0);if(g&&B&&!x&&v&&(v.foodType==="curry"||v.foodType==="cucumber")){f+=L;let ft=v.foodType==="curry"?.11:.09;f>=ft&&i.consumeScoop(v)&&(x={foodType:v.foodType,plateKey:v.plateKey},v.foodType==="curry"&&(a.scoopBall(),r.burst("curry",S,3)),f=0,d!=="CHEWING"&&z("CARRYING"))}if(d==="ANTICIPATION"&&x){let{scale:ft}=t.getSize(),yt=Mt(S,ut),ot=ht();Math.hypot(yt.x-ot.x,yt.y-ot.y)<50*ft?(R+=L*1e3,R>=55&&mt()):R=0}if(d==="CHEWING"&&(E-=L,E<=0)){b=performance.now();let ft=i.checkNewlyCleared();ft&&Bt(ft),z(g&&x?"CARRYING":"IDLE")}if(d==="REFILL"){G-=L;let ft=.95-Math.max(0,G);if(ft<.35){let yt=wo(0,.35,ft);et.set(0,0,yt*.48),n.setPlateOffset("porcelain",et),n.setPlateOffset("steel",et),n.setPlateOffset("curry",et)}else if(ft<.8){q||(q=!0,i.refillAll());let yt=1-wo(.35,.8,ft);et.set(yt*.32,0,-yt*.28),n.setPlateOffset("porcelain",et),n.setPlateOffset("steel",et),n.setPlateOffset("curry",et)}else et.set(0,0,0),n.setPlateOffset("porcelain",et),n.setPlateOffset("steel",et),n.setPlateOffset("curry",et);G<=0&&(et.set(0,0,0),n.setPlateOffset("porcelain",et),n.setPlateOffset("steel",et),n.setPlateOffset("curry",et),c.emit("refill:end"),z("IDLE"))}if(g&&B&&d!=="REFILL"){let ft=D>0?34:28;D>0&&(D=Math.max(0,D-L)),S.lerp(F,1-Math.exp(-L*ft))}else S.lerp(h.spoonRest,1-Math.exp(-L*12));it+=((g&&B?x?.24:.14:0)-it)*(1-Math.exp(-L*14));let X=5*Math.PI/180,Q=-45*U-8.2*K;if(K+=Q*L,U=Math.max(-X,Math.min(X,U+K*L)),u.spoon.position.copy(S),rt>0&&(rt=Math.max(0,rt-L),u.spoon.position.x+=(Math.random()-.5)*.004),u.spoon.rotation.set(0,h.spoonRestYaw||-.6435,U+it),s.setLookTarget(S,d==="ANTICIPATION"),g&&B&&d!=="REFILL"){let ft=d==="ANTICIPATION"?.21:x?.17:.14;t.setSpoonFocus(S,ft)}else t.setSpoonFocus(null,0)}return{update:_,getState(){return d},isCloseupActive(){return A},dismissCloseup:st,getMouthScreenPos:ht,testTrigger(L,k){if(L==="pokeYolk")return i.pokeYolk(k||0),a.pokeYolk(),!0;if(L==="feed"){let X=k||"meat";return x={foodType:X,plateKey:"porcelain"},i.setSpoonFoodVisual(X),mt(),!0}return L==="refill"?(C(),!0):L==="tapProp"?((k||0)===0?c.emit("checkout:spitOne"):(i.triggerPropBounce(k||0),a.propTap()),!0):L==="pokeFrog"?(A?st():(s.triggerPoke(),$("poke","happy")),!0):!1}}}function $l({storage:n,audio:t,bus:e}){let i=document.getElementById("hud"),s=document.getElementById("stat-bites"),r=document.getElementById("stat-coins"),a=document.getElementById("dish-porcelain"),o=document.getElementById("dish-steel"),l=document.getElementById("dish-curry"),c=document.getElementById("arc-porcelain"),h=document.getElementById("arc-steel"),u=document.getElementById("arc-curry"),d=document.getElementById("fill-porcelain"),g=document.getElementById("fill-steel"),x=document.getElementById("fill-curry"),v=document.getElementById("btn-mute"),p=document.getElementById("icon-sound-on"),f=document.getElementById("icon-sound-off"),M=document.getElementById("btn-checkout"),y=document.getElementById("btn-card"),E=document.getElementById("sticker"),R=document.getElementById("combo-tag"),T=document.getElementById("stamp"),b=document.getElementById("onboard"),V=document.getElementById("toast-tip"),W=document.getElementById("closeup-caption"),m=0,A=0,H=0,P=0,S=0,F=!1,I=!1,D=94.25,B=97.6;function U(q,et,ut,xt,dt){let Pt=Math.max(0,Math.min(1,xt));if(et&&(et.style.strokeDasharray=dt.toFixed(2),et.style.strokeDashoffset=((1-Pt)*dt).toFixed(2)),ut){let Mt=Pt<=.01?0:.28+.72*Math.sqrt(Pt);ut.style.transform="scale("+Mt.toFixed(3)+")",ut.style.opacity=Pt<=.01?"0":"1"}q&&q.classList.toggle("is-empty",Pt<=.01)}function K(){i&&i.classList.toggle("is-dimmed",F||I)}function it(q,et){!V||!q||(V.textContent=q,V.classList.add("is-show"),clearTimeout(P),P=setTimeout(()=>V.classList.remove("is-show"),et||2e3))}function rt(q){let et=n.get();if(s&&(s.textContent=et.bites+" \u53E3"),r&&(r.textContent=et.naiwaCoins.toLocaleString()+" \u5976\u5E01",q&&(r.classList.add("is-bump"),clearTimeout(S),S=setTimeout(()=>r.classList.remove("is-bump"),220))),y){let ut=et.bites<1&&et.clears<1;y.disabled=ut,y.title=ut?"\u5582\u7B2C\u4E00\u53E3\u540E\u751F\u6210\u6218\u7EE9\u5361":"\u67E5\u770B\u6218\u7EE9\u5361"}}function vt(){if(!v)return;let q=t.isMuted();v.classList.toggle("is-muted",q),v.setAttribute("aria-pressed",q?"true":"false"),v.setAttribute("aria-label",q?"\u5F00\u542F\u58F0\u97F3":"\u9759\u97F3"),p&&(p.style.display=q?"none":"block"),f&&(f.style.display=q?"block":"none")}function G(){v&&(v.disabled=!1,v.addEventListener("click",()=>{t.unlock();let q=!t.isMuted();t.setMuted(q),n.get().muted=q,n.scheduleSave(),vt()})),M&&(M.disabled=!1,M.addEventListener("click",()=>{t.unlock(),e.emit("checkout:open")})),y&&y.addEventListener("click",()=>{y.disabled||e.emit("card:open")}),rt(!1),vt(),U(a,c,d,1,D),U(o,h,g,1,B),U(l,u,x,1,D),b&&!n.get().onboarded&&b.classList.add("is-show")}return e.on("food:ratios",q=>{U(a,c,d,q.porcelain,D),U(o,h,g,q.steel,B),U(l,u,x,q.curry,D)}),e.on("checkout:status",({canPay:q,mealPaid:et,dealingPay:ut,allCleared:xt})=>{M&&(M.disabled=!!ut,et?(M.textContent="\u518D\u6765\u4E00\u684C",M.classList.toggle("is-ready",!!xt)):(M.textContent="\u7ED3\u8D26",M.classList.toggle("is-ready",!!(q||xt))))}),e.on("checkout:paid",()=>{y&&!y.disabled&&(y.classList.remove("is-pulse"),y.offsetWidth,y.classList.add("is-pulse"))}),e.on("fsm:state",({state:q})=>{F=q==="CARRYING"||q==="ANTICIPATION",K()}),e.on("closeup:state",({active:q})=>{I=!!q,K()}),e.on("closeup:caption",({text:q,show:et})=>{W&&(et&&q?(W.textContent=q,W.classList.add("is-show")):W.classList.remove("is-show"))}),e.on("hud:toast",({text:q,duration:et})=>{it(q,et)}),e.on("bite:done",({combo:q})=>{rt(!1),q>=3&&R&&(R.textContent="\xD7"+q,R.style.left="54%",R.style.top="18%",R.classList.add("is-show"),clearTimeout(A),A=setTimeout(()=>R.classList.remove("is-show"),1e3))}),e.on("coins:updated",({delta:q})=>{rt(!!(q&&q>0))}),e.on("hud:sticker",({label:q,gold:et,x:ut,y:xt})=>{if(!E||!q)return;let dt=window.innerWidth||390,Pt=Math.max(56,Math.min(dt-56,ut)),Mt=Math.max(88,xt);E.textContent=q,E.className=et?"is-gold":"",E.style.left=Pt+"px",E.style.top=Mt+"px",E.offsetWidth,E.classList.add("is-show"),clearTimeout(m),m=setTimeout(()=>E.classList.remove("is-show"),920)}),e.on("plate:cleared",({x:q,y:et,allCleared:ut})=>{rt(!1),T&&(T.style.left=q+"px",T.style.top=et+"px",T.classList.add("is-show"),clearTimeout(H),H=setTimeout(()=>T.classList.remove("is-show"),860)),ut&&M&&(M.classList.add("is-ready"),M.classList.remove("is-pulse"),M.offsetWidth,M.classList.add("is-pulse"))}),e.on("onboard:done",()=>{b&&b.classList.remove("is-show")}),{initControls:G,updateStats:rt,showToast:it}}var Ws=5e4,ic=6,tc=Ws*ic,Lm=7,To=["\u5410\u5E01\u5566","\u5657\uFF0C\u5410\u4E86","\u62FF\u53BB\u82B1"],ec=[{x:.18,z:-.06,yaw:-.25},{x:.08,z:-.05,yaw:-.08},{x:.25,z:.02,yaw:.18},{x:-.07,z:-.07,yaw:.14},{x:.15,z:.03,yaw:-.34},{x:.28,z:-.09,yaw:-.12},{x:-.03,z:.03,yaw:.24}],nc=[{x:-.046,z:.012,yaw:-.24},{x:-.018,z:-.008,yaw:-.1},{x:.012,z:.008,yaw:.04},{x:.04,z:-.01,yaw:.18},{x:-.008,z:.02,yaw:-.15},{x:.024,z:.002,yaw:.26}];function sc({rig:n,rendererRig:t,food:e,frog:i,fx:s,audio:r,storage:a,bus:o}){let l=document.getElementById("checkout-modal"),c=document.getElementById("checkout-items"),h=document.getElementById("checkout-total"),u=document.getElementById("checkout-balance"),d=document.getElementById("checkout-paid-stamp"),g=document.getElementById("checkout-note"),x=document.getElementById("btn-checkout-close"),v=document.getElementById("btn-pay-coins"),p=document.getElementById("btn-new-table"),f=document.getElementById("btn-checkout-card"),M=n&&n.billPool?n.billPool:[],y=n&&n.anchors&&n.anchors.propStand?n.anchors.propStand:new N(.268,0,-.245),E=n&&n.anchors&&n.anchors.mouth?n.anchors.mouth:new N(.039,.252,-.159),R=!1,T=!1,b=!1,V=0,W=null,m=0,A=-1,H=[],P=[],S=0,F=new N;function I(ht){if(!t)return{x:200,y:240};let{width:$,height:st}=t.getSize();return F.copy(ht).project(t.camera),{x:(F.x*.5+.5)*$,y:(-F.y*.5+.5)*st}}function D(){if(!e)return;let ht=a.get(),$=e.getMealSummary(),st=!T&&!b&&$.hasAnyEaten&&$.total>0&&ht.naiwaCoins>=$.total;o.emit("checkout:status",{canPay:st,mealPaid:T,dealingPay:b,allCleared:$.allCleared,hasAnyEaten:$.hasAnyEaten,total:$.total})}function B(){m=0,T=!1,b=!1,H.length=0,P.length=0;for(let ht=0;ht<M.length;ht++)M[ht].visible=!1,M[ht].scale.set(1,1,1);D()}function U(){let ht=0;for(let $=0;$<H.length;$++)(H[$].state==="ON_TABLE"||H[$].state==="FLYING")&&ht++;return ht}function K(){let ht=new Set;for(let $=0;$<H.length;$++)H[$].state!=="DONE"&&ht.add(H[$].poolIdx);for(let $=0;$<7&&$<M.length;$++)if(!ht.has($))return $;return-1}function it(){let ht=Math.floor(Math.random()*To.length);return ht===A&&(ht=(ht+1)%To.length),A=ht,To[ht]}function rt(){if(b)return;let ht=new N(y.x,y.y+.145,y.z),$=I(ht),st=U(),nt=a.get().naiwaCoins+st*Ws,St=!T&&nt<tc,Et=K();if(m>=Lm&&!St||Et<0){e&&e.triggerPropBounce(0),r.squeak(),o.emit("hud:sticker",{label:st>=7?"\u5148\u6361\u684C\u4E0A\u5E01":"\u5410\u7A7A\u5566",gold:!1,x:$.x,y:$.y-12});return}m++;let mt=M[Et];mt.visible=!0,mt.scale.set(1,1,1);let Bt=ec[Et%ec.length],C=new N(y.x-.015,y.y+.095,y.z+.04),_=new N(Bt.x+(Math.random()-.5)*.014,.008+Et*.0022,Bt.z+(Math.random()-.5)*.014),L=Bt.yaw+(Math.random()-.5)*.1;mt.position.copy(C),mt.rotation.set(.45,L-.9,.2),e&&e.triggerPropBounce(0),s&&s.burst("sparkle",C,4),H.push({mesh:mt,poolIdx:Et,slotIdx:Et,state:"FLYING",start:C,end:_,startYaw:L-.9,targetYaw:L,t:0,dur:.28}),o.emit("hud:sticker",{label:it(),gold:!1,x:$.x,y:$.y-12})}function vt(ht){let $=H[ht],st=$.mesh.position.clone();$.state="COLLECTING",$.t=0,$.dur=.22,$.start.copy($.mesh.position);let nt=a.get();nt.naiwaCoins+=Ws,a.scheduleSave(),r.coinCollect(),s&&s.burst("sparkle",st,7);let St=I(st);return o.emit("hud:sticker",{label:"+50,000",gold:!0,x:St.x,y:St.y-8}),o.emit("coins:updated",{naiwaCoins:nt.naiwaCoins,delta:Ws}),D(),!0}function G(ht,$,st){if(b)return!1;let nt=-1,St=1/0;if(ht&&$&&Math.abs($.y)>1e-4)for(let Et=H.length-1;Et>=0;Et--){let mt=H[Et];if(mt.state!=="ON_TABLE"&&!(mt.state==="FLYING"&&mt.t>=.65))continue;let C=(mt.mesh.position.y-ht.y)/$.y;if(C<=0)continue;let _=ht.x+$.x*C,L=ht.z+$.z*C,k=_-mt.mesh.position.x,X=L-mt.mesh.position.z,Q=Math.cos(-mt.mesh.rotation.y),ft=Math.sin(-mt.mesh.rotation.y),yt=k*Q-X*ft,ot=k*ft+X*Q;if(Math.abs(yt)<=.074&&Math.abs(ot)<=.042){let lt=yt/.074*(yt/.074)+ot/.042*(ot/.042);lt<St&&(St=lt,nt=Et)}}else if(st)for(let Et=H.length-1;Et>=0;Et--){let mt=H[Et];if(mt.state!=="ON_TABLE")continue;let Bt=Math.hypot(st.x-mt.end.x,st.z-mt.end.z);Bt<.088&&Bt<St&&(St=Bt,nt=Et)}return nt<0?!1:vt(nt)}function q(){P.length=0,b=!0,D(),o.emit("closeup:dismiss");for(let ht=0;ht<ic;ht++){let $=8+ht;if($>=M.length)break;let st=M[$];st.visible=!1,st.scale.set(1.08,1.08,1.08);let nt=nc[ht%nc.length],St=new N((ht-2.5)*.024,.29,.58),Et=new N(nt.x+(Math.random()-.5)*.008,.011+ht*.0034,nt.z+(Math.random()-.5)*.008),mt=nt.yaw+(Math.random()-.5)*.06;P.push({mesh:st,idx:ht,delay:ht*.145,state:"QUEUED",start:St,end:Et,startYaw:mt+(ht%2===0?-.58:.58),targetYaw:mt,t:0,dur:.21})}}function et(){b=!1,T=!0,r.payOk(),e&&e.triggerPropBounce(0),i.startTalk("happy",1.45),r.gibberish(5,"happy");let ht=I(E);o.emit("hud:sticker",{label:"\u8001\u677F\u5927\u6C14",gold:!0,x:ht.x,y:ht.y-44}),D(),o.emit("checkout:paid",{paid:V,naiwaCoins:a.get().naiwaCoins})}function ut(ht){for(let $=0;$<H.length;$++){let st=H[$];if(st.state==="FLYING"){st.t=Math.min(1,st.t+ht/st.dur);let nt=1-Math.pow(1-st.t,3);st.mesh.position.lerpVectors(st.start,st.end,nt),st.mesh.position.y+=Math.sin(st.t*Math.PI)*.095,st.mesh.rotation.x=(1-nt)*.45,st.mesh.rotation.z=(1-nt)*.2,st.mesh.rotation.y=st.startYaw+(st.targetYaw-st.startYaw)*nt,st.t>=1&&(st.state="ON_TABLE",st.mesh.position.copy(st.end),st.mesh.rotation.set(0,st.targetYaw,0),r.billSlap(st.slotIdx),s&&s.burst("sparkle",st.end,4))}else if(st.state==="COLLECTING"){st.t=Math.min(1,st.t+ht/st.dur);let nt=st.t*st.t;st.mesh.position.y=st.start.y+nt*.14,st.mesh.rotation.y+=ht*7;let St=Math.max(.01,1-nt);st.mesh.scale.set(St,St,St),st.t>=1&&(st.state="DONE",st.mesh.visible=!1)}}if(b){let $=0;for(let st=0;st<P.length;st++){let nt=P[st];if(nt.state==="QUEUED")nt.delay-=ht,nt.delay<=0&&(nt.state="SLAPPING",nt.mesh.visible=!0,nt.mesh.position.copy(nt.start),nt.mesh.rotation.set(-.64,nt.startYaw,.16));else if(nt.state==="SLAPPING"){nt.t=Math.min(1,nt.t+ht/nt.dur);let St=1-Math.pow(1-nt.t,2.6);nt.mesh.position.lerpVectors(nt.start,nt.end,St),nt.mesh.position.y+=Math.sin(nt.t*Math.PI)*.068,nt.mesh.rotation.x=(1-St)*-.64,nt.mesh.rotation.z=(1-St)*.16,nt.mesh.rotation.y=nt.startYaw+(nt.targetYaw-nt.startYaw)*St,nt.t>=1&&(nt.state="LANDED",nt.mesh.position.copy(nt.end),nt.mesh.rotation.set(0,nt.targetYaw,0),r.billSlap(nt.idx),S=.16,s&&s.burst("sparkle",nt.end,6),i.triggerPoke(),nt.idx%2===1&&e&&e.triggerPropBounce(0))}nt.state==="LANDED"&&$++}$===P.length&&P.length>0&&et()}if(S>0&&t){S=Math.max(0,S-ht);let $=Math.sin(S/.16*Math.PI);t.setZoomPulse($*.9)}}function xt(ht){g&&(g.textContent=ht||"",g.classList.toggle("is-empty",!ht))}function dt(){let ht=a.get(),$=e.getMealSummary();if(V=$.total,u&&(u.textContent=ht.naiwaCoins.toLocaleString()+" \u5976\u5E01"),h&&(h.textContent=tc.toLocaleString()+" \u5976\u5E01"),d&&d.classList.toggle("is-show",T),c){c.innerHTML="";for(let nt=0;nt<$.items.length;nt++){let St=$.items[nt],Et=document.createElement("div");Et.className="bill-row"+($.hasAnyEaten?"":" is-muted");let mt=document.createElement("span");mt.className="bill-name",mt.textContent=St.cleared?St.name+" \xB7 \u5149\u76D8":St.name;let Bt=document.createElement("span");Bt.className="bill-price",Bt.textContent=St.price.toLocaleString(),Et.appendChild(mt),Et.appendChild(Bt),c.appendChild(Et)}}if(T){xt(""),v&&(v.style.display="none"),p&&(p.style.display="inline-flex"),f&&(f.style.display="inline-flex");return}p&&(p.style.display="none"),f&&(f.style.display="none"),v&&(v.style.display="inline-flex");let st=U();if(!$.hasAnyEaten)xt("\u8FD8\u6CA1\u52A8\u52FA\u5462\u3002"),v&&(v.textContent="\u56DE\u53BB\u5582\u996D",v.dataset.mode="back",v.classList.remove("is-primary"));else if(ht.naiwaCoins<V){let nt=V-ht.naiwaCoins;st>0?(xt("\u684C\u4E0A\u7684\u5976\u5E01\u8FD8\u6CA1\u6361\u3002"),v&&(v.textContent="\u56DE\u53BB\u6361\u5E01",v.dataset.mode="guide",v.classList.remove("is-primary"))):(xt("\u8FD8\u5DEE "+nt.toLocaleString()+" \u5976\u5E01\uFF0C\u6233\u8EBA\u86D9\u5410\u5E01\u3002"),v&&(v.textContent="\u53BB\u627E\u8EBA\u86D9",v.dataset.mode="guide",v.classList.remove("is-primary")))}else xt(""),v&&(v.textContent="\u62CD\u5E01\u7ED3\u8D26",v.dataset.mode="pay",v.classList.add("is-primary"))}function Pt(){if(!(R||b)){if(T){B(),o.emit("meal:serveNew");return}R=!0,W=document.activeElement,dt(),l&&l.classList.add("is-open"),v&&v.style.display!=="none"&&v.focus()}}function Mt(){R&&(R=!1,l&&l.classList.remove("is-open"),W&&typeof W.focus=="function"&&W.focus(),W=null)}function z(){r.unlock();let ht=v?v.dataset.mode:"pay";if(ht==="back"){Mt();return}if(ht==="guide"){let st=U();if(Mt(),st===0){if(e&&e.triggerPropBounce(0),s){let nt=y.clone();nt.y+=.11,s.burst("sparkle",nt,8)}r.squeak()}return}let $=a.get();$.naiwaCoins<V||V<=0||($.naiwaCoins-=V,$.totalSpent+=V,$.billsPaid+=1,a.flush(),o.emit("coins:updated",{naiwaCoins:$.naiwaCoins,delta:-V}),Mt(),q())}return x&&x.addEventListener("click",Mt),v&&v.addEventListener("click",z),p&&p.addEventListener("click",()=>{Mt(),B(),o.emit("meal:serveNew")}),f&&f.addEventListener("click",()=>{Mt(),o.emit("card:open")}),l&&l.addEventListener("click",ht=>{ht.target===l&&Mt()}),o.on("checkout:open",Pt),o.on("checkout:spitOne",rt),o.on("meal:serveNew",B),o.on("bite:done",D),{open:Pt,close:Mt,update:ut,spitOneBill:rt,tryCollectBillByRay:G,tryCollectBillAt(ht){return G(null,null,ht)},isMealPaid(){return T},isOpen(){return R}}}var Dm={rice:"\u9999\u55B7\u55B7\u6CF0\u7C73\u996D",meat:"\u560E\u629B\u8FA3\u8089\u672B",egg:"\u7126\u8106\u6D41\u5FC3\u86CB",cucumber:"\u8106\u723D\u9752\u74DC\u7247",curry:"\u5927\u9897\u5496\u55B1\u9C7C\u86CB"},Vm=["JAN","FEB","MAR","APR","MAY","JUN","JUL","AUG","SEP","OCT","NOV","DEC"];function Ys(n,t,e,i,s,r){n.beginPath(),n.moveTo(t+r,e),n.arcTo(t+i,e,t+i,e+s,r),n.arcTo(t+i,e+s,t,e+s,r),n.arcTo(t,e+s,t,e,r),n.arcTo(t,e,t+i,e,r),n.closePath()}function rc(n,t,e,i,s){let r=Array.from(t),a=0,o=[];for(let c=0;c<r.length;c++){let h=n.measureText(r[c]).width;o.push(h),a+=h+(c<r.length-1?s:0)}let l=e-a*.5;n.textAlign="left";for(let c=0;c<r.length;c++)n.fillText(r[c],l,i),l+=o[c]+s}function Um(n,t,e,i,s){n.beginPath();for(let r=0;r<10;r++){let a=r%2===0?i:s,o=-Math.PI*.5+r*Math.PI/5,l=t+Math.cos(o)*a,c=e+Math.sin(o)*a;r===0?n.moveTo(l,c):n.lineTo(l,c)}n.closePath(),n.fill()}function oc(n,t,e,i,s,r,a){let o=i/r;n.beginPath(),n.moveTo(t,e),n.lineTo(t+i,e),n.lineTo(t+i,e+s);for(let l=r;l>=1;l--){let c=t+l*o,h=t+(l-.5)*o,u=t+(l-1)*o;n.lineTo(c,e+s),n.lineTo(h,e+s-a),n.lineTo(u,e+s)}n.closePath()}function Nm(n,t,e,i,s,r){let a=[],o=r*2654435761>>>0;a.push(2,1,1,2,1,3);let l=10;for(;l<168;){o=o*1664525+1013904223>>>0;let u=1+o%4,d=1+(o>>>4)%3;a.push(u,d),l+=u+d}a.push(3,1,1,2,2),l+=9;let c=i/l,h=t;n.fillStyle="#181513";for(let u=0;u<a.length;u++){let d=a[u]*c;u%2===0&&n.fillRect(h,e,Math.max(1.5,d-.25),s),h+=d}}function ac({rendererRig:n,rig:t,storage:e,audio:i,bus:s}){let r=document.getElementById("card-modal"),a=document.getElementById("card-sheet"),o=document.getElementById("card-img"),l=document.getElementById("btn-card-close"),c=document.getElementById("btn-save");function h(b){a&&a.setAttribute("data-hint",b||"")}let u="",d=!1,g=null;function x(){let W=document.createElement("canvas");W.width=1080,W.height=1520;let m=W.getContext("2d");if(!m)return"";let A='"Impact","Arial Black","DIN Condensed","Helvetica Neue","PingFang SC",sans-serif',H='"PingFang SC","Noto Sans SC","Helvetica Neue",Arial,sans-serif',P='"SF Mono","Menlo","Courier New",monospace,'+H,S=m.createLinearGradient(0,0,0,1520);S.addColorStop(0,"#D7261B"),S.addColorStop(1,"#C51E14"),m.fillStyle=S,m.fillRect(0,0,1080,1520),m.fillStyle="rgba(255, 246, 234, 0.025)";for(let pt=0;pt<240;pt++){let Z=pt*211%1080,gt=pt*337%1520;m.fillRect(Z,gt,3,3)}m.save(),m.fillStyle="#FAF6EE",m.textBaseline="top",m.textAlign="center",m.translate(1080*.5,48),m.scale(.84,1.12),m.font="900 112px "+A,m.fillText("PAD KRA PAO",0,0),m.restore(),m.fillStyle="#FAF6EE",m.textAlign="center",m.textBaseline="top",m.font="800 64px "+H,m.fillText("\u560E\u629B\u996D\u5582\u5976\u86D9",1080*.5,190);let F=88,I=294,D=904,B=104;m.save(),m.shadowColor="rgba(20, 6, 4, 0.42)",m.shadowBlur=26,m.shadowOffsetY=12,Ys(m,F,I,D,B,18);let U=m.createLinearGradient(0,I,0,I+B);U.addColorStop(0,"#E7EAEE"),U.addColorStop(.16,"#C8CDD3"),U.addColorStop(.52,"#A7AEB6"),U.addColorStop(.86,"#7E858D"),U.addColorStop(1,"#5E646B"),m.fillStyle=U,m.fill(),m.restore(),m.save(),Ys(m,F+3,I+3,D-6,B-6,15),m.strokeStyle="rgba(255, 255, 255, 0.52)",m.lineWidth=3,m.stroke(),m.restore();let K=F+64,it=I+54,rt=D-128;Ys(m,K,it,rt,18,8),m.fillStyle="#181412",m.fill();let G=148,q=it+7,et=784,ut=1018,xt=26,dt=18;m.save(),m.shadowColor="rgba(18, 6, 4, 0.36)",m.shadowBlur=30,m.shadowOffsetY=16,oc(m,G,q,et,ut,xt,dt);let Pt=m.createLinearGradient(G,q,G+et,q+ut);Pt.addColorStop(0,"#F5F0E6"),Pt.addColorStop(.5,"#FAF6EE"),Pt.addColorStop(1,"#EDE6D8"),m.fillStyle=Pt,m.fill(),m.restore(),m.save(),oc(m,G,q,et,ut,xt,dt),m.clip();let Mt=m.createLinearGradient(0,q,0,q+56);Mt.addColorStop(0,"rgba(22, 17, 15, 0.44)"),Mt.addColorStop(.45,"rgba(22, 17, 15, 0.14)"),Mt.addColorStop(1,"rgba(22, 17, 15, 0)"),m.fillStyle=Mt,m.fillRect(G,q,et,56);let z=m.createLinearGradient(G,0,G+36,0);z.addColorStop(0,"rgba(30, 24, 20, 0.10)"),z.addColorStop(1,"rgba(30, 24, 20, 0)"),m.fillStyle=z,m.fillRect(G,q,36,ut);let ht=m.createLinearGradient(G+et-36,0,G+et,0);ht.addColorStop(0,"rgba(30, 24, 20, 0)"),ht.addColorStop(1,"rgba(30, 24, 20, 0.12)"),m.fillStyle=ht,m.fillRect(G+et-36,q,36,ut),m.fillStyle="#1B1715",m.textBaseline="top",m.font="800 26px "+H,rc(m,"BANGKOK STREET DINER",1080*.5,q+30,6),m.font="700 22px "+H,rc(m,"NAIWA TABLE NO.05",1080*.5,q+64,5);let $=G+40,st=q+104,nt=et-80,St=446;m.fillStyle="#D12419",m.fillRect($,st,nt,St),m.save(),m.fillStyle="#FAF6EE",m.textAlign="center",m.textBaseline="top",m.translate(1080*.5,st+12),m.scale(.82,1.05),m.font="900 52px "+A,m.fillText("NAIWA'S POV",0,0),m.restore();let{renderer:Et,camera:mt}=n,Bt=mt.position.clone(),C=mt.quaternion.clone(),_=mt.aspect,L=$+22,k=st+76,X=nt-44,Q=St-134;mt.position.set(.04,.56,.68),mt.lookAt(.02,.14,-.05),mt.aspect=X/Q,mt.updateProjectionMatrix(),Et.render(t.scene,mt),m.save(),Ys(m,L,k,X,Q,10),m.fillStyle="#24201C",m.fill(),m.clip();try{m.drawImage(Et.domElement,L,k,X,Q)}catch(pt){}m.restore(),mt.position.copy(Bt),mt.quaternion.copy(C),mt.aspect=_,mt.updateProjectionMatrix(),Et.render(t.scene,mt),m.fillStyle="#181412",m.font="800 30px "+H,m.textAlign="left",m.textBaseline="top",m.fillText("\u0E1C\u0E31\u0E14\u0E01\u0E30\u0E40\u0E1E\u0E23\u0E32 \xB7 \u66FC\u8C37\u8857\u8FB9\u5E72\u996D\u5B9E\u5F55",L,k+Q+13);let ft=e.get();m.textAlign="right",m.font="800 28px "+P,m.fillText("#"+String(Math.max(1,ft.sessions)).padStart(3,"0"),L+X,k+Q+14);let yt=st+St+24;m.fillStyle="#1B1715",m.fillRect($+24,yt,nt-48,3);let ot=e.getFavoriteFood(),lt=Dm[ot]||"\u560E\u629B\u8FA3\u8089\u672B",It=e.getTitle();m.textAlign="left",m.fillStyle="#1B1715",m.font="800 38px "+H,m.fillText("\u5DF2\u6295\u5582 "+ft.bites+" \u53E3  \xB7  \u5149\u76D8 "+ft.clears+" \u76D8",$+12,yt+22),m.font="700 30px "+H,m.fillStyle="#4A413B",m.fillText("\u672C\u684C\u504F\u7231\uFF1A"+lt,$+12,yt+74);let at=Math.min(5,Math.max(3,2+Math.ceil(ft.bites/8)+(ft.clears>0?1:0))),Vt=$+nt-178,wt=yt+88;for(let pt=0;pt<5;pt++)m.fillStyle=pt<at?"#1B1715":"rgba(27, 23, 21, 0.22)",Um(m,Vt+pt*36,wt,14,6);let _t=new Date,bt=_t.getDate()+" "+Vm[_t.getMonth()]+" "+String(_t.getHours()).padStart(2,"0")+":"+String(_t.getMinutes()).padStart(2,"0"),Ct=yt+128;m.fillStyle="#1B1715",m.font="600 28px "+P,m.textAlign="left",m.fillText(bt+"  \xB7  "+It,$+12,Ct),m.textAlign="right",m.fillStyle="#D12419",m.font="700 28px "+P,m.fillText((ft.totalSpent||0).toLocaleString()+" \u5976\u5E01",$+nt-12,Ct);let Ht=Ct+42;m.fillStyle="rgba(27, 23, 21, 0.35)",m.fillRect($+12,Ht,nt-24,2);let Ut=Ht+20;Nm(m,$+8,Ut,nt-16,118,ft.bites*31+ft.clears*7+_t.getDate()),m.save(),m.fillStyle="#1B1715",m.font="italic 800 26px "+H,m.textAlign="center",m.fillText("FEED NAIWA EVERYDAY",1080*.5,Ut+134),m.font="700 23px "+H,m.fillStyle="#4A413B",m.fillText("Pad Kra Pao \xB7 \u560E\u629B\u996D\u5582\u5976\u86D9",1080*.5,Ut+166),m.restore(),m.restore();let Qt="PAD KRA PAO  \xB7  NAIWA STREET DINER";m.fillStyle="#FAF6EE",m.font="800 30px "+H,m.textAlign="center",m.textBaseline="top",m.fillText(Qt,1080*.5,q+ut+30);let O=m.measureText(Qt).width;m.fillRect((1080-O)*.5,q+ut+68,O,4);try{return W.toDataURL("image/jpeg",.9)}catch(pt){return""}}function v(){d||(d=!0,g=document.activeElement,s.emit("loop:pause",!0),u=x(),o&&u&&(o.src=u),h("\u70B9\u51FB\u4E0B\u65B9\u4FDD\u5B58\uFF0C\u6216\u76F4\u63A5\u957F\u6309\u56FE\u7247\u5B58\u76F8\u518C"),c&&(c.classList.remove("is-saved"),c.textContent="\u4FDD\u5B58\u6218\u7EE9\u5361"),r&&r.classList.add("is-open"),c&&c.focus())}function p(){d&&(d=!1,r&&r.classList.remove("is-open"),s.emit("loop:pause",!1),g&&typeof g.focus=="function"&&g.focus(),g=null)}function f(b){let V=b.split(",");if(V.length<2)return null;let W=window.atob(V[1]),m=W.length,A=new Uint8Array(m);for(let H=0;H<m;H++)A[H]=W.charCodeAt(H);return new Blob([A],{type:"image/jpeg"})}function M(b,V){c&&(c.classList.add("is-saved"),c.textContent="\u4FDD\u5B58\u6210\u529F"),h(b||"\u6218\u7EE9\u5361\u4FDD\u5B58\u6210\u529F"),i.saveOk(),s.emit("hud:toast",{text:V||"\u6218\u7EE9\u5361\u4FDD\u5B58\u6210\u529F",duration:2600})}function y(){h("\u5F53\u524D\u5185\u7F6E\u6D4F\u89C8\u5668\u8BF7\u76F4\u63A5\u957F\u6309\u4E0A\u65B9\u56FE\u7247\u4FDD\u5B58"),s.emit("hud:toast",{text:"\u8BF7\u957F\u6309\u4E0A\u65B9\u6218\u7EE9\u5361\u56FE\u7247\u4FDD\u5B58\u5230\u76F8\u518C",duration:2800})}function E(b){if(!window.URL||typeof window.URL.createObjectURL!="function"){y();return}let V=window.URL.createObjectURL(b),W=document.createElement("a");W.href=V,W.download="PadKraPao-Naiwa-"+Date.now()+".jpg",W.style.display="none",document.body.appendChild(W),W.click(),document.body.removeChild(W),setTimeout(()=>{window.URL.revokeObjectURL(V)},8e3),M("\u5DF2\u4FDD\u5B58\u6218\u7EE9\u5361\uFF08\u5982\u5728\u5185\u7F6E\u6D4F\u89C8\u5668\u4E5F\u53EF\u957F\u6309\u56FE\u7247\uFF09","\u6218\u7EE9\u5361\u4FDD\u5B58\u6210\u529F")}function R(){try{let b=f(u);if(!b){y();return}let V=navigator.userAgent||"";if(/iPhone|iPad|iPod|MicroMessenger/i.test(V)&&navigator.canShare&&typeof File=="function"){let m=new File([b],"PadKraPao-Naiwa.jpg",{type:"image/jpeg"});if(navigator.canShare({files:[m]})){navigator.share({files:[m],title:"Pad Kra Pao \u6218\u7EE9\u5361"}).then(()=>{M("\u6218\u7EE9\u5361\u4FDD\u5B58\u6210\u529F","\u6218\u7EE9\u5361\u4FDD\u5B58\u6210\u529F")},A=>{A&&A.name==="AbortError"||E(b)});return}}E(b)}catch(b){y()}}function T(){if(i.unlock(),!!u){try{let b=window.xhs&&window.xhs.miniTool;if(b&&typeof b.saveImageToPhotosAlbum=="function"){let V=b.saveImageToPhotosAlbum({filePath:u,base64:u,success:()=>M("\u5DF2\u4FDD\u5B58\u5230\u7CFB\u7EDF\u76F8\u518C","\u6218\u7EE9\u5361\u5DF2\u4FDD\u5B58\u5230\u76F8\u518C"),fail:R});V&&typeof V.then=="function"&&V.then(()=>M("\u5DF2\u4FDD\u5B58\u5230\u7CFB\u7EDF\u76F8\u518C","\u6218\u7EE9\u5361\u5DF2\u4FDD\u5B58\u5230\u76F8\u518C"),R);return}}catch(b){}R()}}return l&&l.addEventListener("click",p),c&&c.addEventListener("click",T),r&&r.addEventListener("click",b=>{b.target===r&&p()}),s.on("card:open",v),{open:v,close:p,isOpen(){return d},getLastDataUrl(){return u}}}function lc({rendererRig:n,rig:t,fx:e,audio:i,storage:s,fsm:r,card:a,bus:o}){let l=n.renderer.domElement,c=s.get().quality||"auto",h=0,u=0,d=60,g=!1,x=!1,v=!1;function p(M){c=M,M==="low"?(n.setDprCap(1),t.setLowQuality(!0),e.setLowQuality(!0)):M==="mid"?(n.setDprCap(1.25),t.setLowQuality(!1),e.setLowQuality(!1)):(n.setDprCap(1.5),t.setLowQuality(!1),e.setLowQuality(!1)),e.setDprScale(n.getDprCap()),s.get().quality=M,s.scheduleSave()}c==="low"||c==="mid"?p(c):e.setDprScale(n.getDprCap());function f(M){M<=0||(h++,u+=M,u>=2&&(d=h/u,h=0,u=0,d<30&&c!=="low"?p("low"):d<45&&c==="auto"&&p("mid")))}return document.addEventListener("visibilitychange",()=>{document.hidden?(x=!0,i.suspend(),s.flush()):(x=!1,i.resume(),o.emit("loop:resetClock"))}),l.addEventListener("webglcontextlost",M=>{M.preventDefault(),v=!0;let y=document.getElementById("poster"),E=document.getElementById("poster-status");E&&(E.textContent="\u8F7B\u70B9\u6062\u590D"),y&&(y.classList.remove("is-hidden"),y.style.display="flex")},!1),l.addEventListener("webglcontextrestored",()=>{v=!1,n.resize();let M=document.getElementById("poster");M&&M.classList.add("is-hidden"),o.emit("loop:resetClock")},!1),o.on("loop:pause",M=>{g=!!M,g||o.emit("loop:resetClock")}),window.__GAPAO_DEBUG__={getStats(){let M=n.renderer.info.render;return{calls:M.calls,triangles:M.triangles,fps:Math.round(d),quality:c,dpr:n.getDprCap(),state:r.getState(),domNodes:document.querySelectorAll("*").length,storage:s.get()}},testTrigger(M,y){return M==="openCard"?(a.open(),!0):M==="closeCard"?(a.close(),!0):r.testTrigger(M,y)}},{tickFps:f,isPaused(){return g||x||v}}}function Co(){let n=document.getElementById("poster-status"),t=document.getElementById("poster");n&&(n.textContent="\u8F7B\u70B9\u91CD\u8BD5"),t&&t.addEventListener("click",()=>{window.location.reload()},{once:!0})}async function cc(){Kt.enabled=!1;let n=document.getElementById("stage");if(!n)return;let t=wl(),e=Tl(),i=await e.load(),s,r;try{r=Cl(),s=Rl(n,r.meta?r.meta.camera:null)}catch(E){Co();return}let a=zl(r,i.quality),o=ql(a,t),l=Wl(a,t),c=Yl(a.scene,t),h=Ql(i.muted),u=Jl(n,s,t),d=sc({rig:a,rendererRig:s,food:o,frog:l,fx:c,audio:h,storage:e,bus:t}),g=jl({rig:a,rendererRig:s,input:u,food:o,frog:l,fx:c,audio:h,storage:e,checkout:d,bus:t}),x=$l({storage:e,audio:h,bus:t}),v=ac({rendererRig:s,rig:a,storage:e,audio:h,bus:t}),p=lc({rendererRig:s,rig:a,fx:c,audio:h,storage:e,fsm:g,card:v,bus:t});x.initControls(),window.addEventListener("resize",s.resize),window.addEventListener("keydown",E=>{E.key==="Escape"&&(v.isOpen()?v.close():d.isOpen()?d.close():g.isCloseupActive()&&g.dismissCloseup())}),t.on("fsm:state",({state:E})=>{u.setLocked(E==="REFILL")});let f=performance.now(),M=!1;t.on("loop:resetClock",()=>{f=performance.now()});function y(E){if(window.requestAnimationFrame(y),p.isPaused())return;let R=(E-f)*.001;f=E;let T=Math.min(Math.max(R,.001),.033);if(s.update(T),g.update(T),o.update(T),l.update(T),c.update(T),d.update(T),p.tickFps(T),s.renderer.render(a.scene,s.camera),!M){M=!0;let b=document.getElementById("poster");b&&(b.classList.add("is-hidden"),setTimeout(()=>{b.parentNode&&b.classList.contains("is-hidden")&&(b.style.display="none")},260))}}window.requestAnimationFrame(y)}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",()=>{cc().catch(Co)}):cc().catch(Co);})();
