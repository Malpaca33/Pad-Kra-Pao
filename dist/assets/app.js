(()=>{var go="162";var uc=0,Io=1,fc=2;var rl=1,dc=2,rn=3,Ke=0,Re=1,ge=2,yn=0,An=1,Lo=2,Do=3,Vo=4,pc=5,Fn=100,mc=101,gc=102,Uo=103,No=104,xc=200,vc=201,yc=202,Ac=203,Pr=204,Ir=205,_c=206,Mc=207,Sc=208,Ec=209,wc=210,bc=211,Tc=212,Cc=213,Rc=214,Pc=0,Ic=1,Lc=2,ms=3,Dc=4,Vc=5,Uc=6,Nc=7,ol=0,Bc=1,Fc=2,_n=0,Oc=1,zc=2,kc=3,Hc=4,qc=5,Gc=6,Wc=7;var al=300,vi=301,yi=302,Lr=303,Dr=304,Bs=306,Vr=1e3,Ce=1001,Ur=1002,Se=1003,Bo=1004;var Ci=1005;var me=1006,Ks=1007;var zn=1008;var Mn=1009,Yc=1010,Xc=1011,xo=1012,ll=1013,xn=1014,on=1015,Ui=1016,cl=1017,hl=1018,kn=1020,Qc=1021,Xe=1023,Jc=1024,Zc=1025,Hn=1026,Ai=1027,Kc=1028,ul=1029,jc=1030,fl=1031,dl=1033,js=33776,$s=33777,tr=33778,er=33779,Fo=35840,Oo=35841,zo=35842,ko=35843,pl=36196,Ho=37492,qo=37496,Go=37808,Wo=37809,Yo=37810,Xo=37811,Qo=37812,Jo=37813,Zo=37814,Ko=37815,jo=37816,$o=37817,ta=37818,ea=37819,na=37820,ia=37821,nr=36492,sa=36494,ra=36495,$c=36283,oa=36284,aa=36285,la=36286;var gs=2300,xs=2301,ir=2302,ca=2400,ha=2401,ua=2402;var th=3200,eh=3201,nh=0,ih=1,Ze="",Fe="srgb",wn="srgb-linear",vo="display-p3",Fs="display-p3-linear",vs="linear",ee="srgb",ys="rec709",As="p3";var Kn=7680;var fa=519,sh=512,rh=513,oh=514,ml=515,ah=516,lh=517,ch=518,hh=519,da=35044;var pa="300 es",Nr=1035,an=2e3,_s=2001,Sn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},ye=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var sr=Math.PI/180,Br=180/Math.PI;function ki(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ye[n&255]+ye[n>>8&255]+ye[n>>16&255]+ye[n>>24&255]+"-"+ye[t&255]+ye[t>>8&255]+"-"+ye[t>>16&15|64]+ye[t>>24&255]+"-"+ye[e&63|128]+ye[e>>8&255]+"-"+ye[e>>16&255]+ye[e>>24&255]+ye[i&255]+ye[i>>8&255]+ye[i>>16&255]+ye[i>>24&255]).toLowerCase()}function Te(n,t,e){return Math.max(t,Math.min(e,n))}function uh(n,t){return(n%t+t)%t}function rr(n,t,e){return(1-e)*n+e*t}function ma(n){return(n&n-1)===0&&n!==0}function Fr(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Ri(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function be(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Ot=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Te(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Gt=class n{constructor(t,e,i,s,r,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],p=i[7],d=i[2],m=i[5],x=i[8],v=s[0],u=s[3],f=s[6],M=s[1],g=s[4],b=s[7],I=s[2],R=s[5],C=s[8];return r[0]=a*v+o*M+l*I,r[3]=a*u+o*g+l*R,r[6]=a*f+o*b+l*C,r[1]=c*v+h*M+p*I,r[4]=c*u+h*g+p*R,r[7]=c*f+h*b+p*C,r[2]=d*v+m*M+x*I,r[5]=d*u+m*g+x*R,r[8]=d*f+m*b+x*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],p=h*a-o*c,d=o*l-h*r,m=c*r-a*l,x=e*p+i*d+s*m;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/x;return t[0]=p*v,t[1]=(s*c-h*i)*v,t[2]=(o*i-s*a)*v,t[3]=d*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=m*v,t[7]=(i*l-c*e)*v,t[8]=(a*e-i*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(or.makeScale(t,e)),this}rotate(t){return this.premultiply(or.makeRotation(-t)),this}translate(t,e){return this.premultiply(or.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},or=new Gt;function gl(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Ms(n){return document.createElement(n)}function fh(){let n=Ms("canvas");return n.style.display="block",n}var ga={};function dh(n){n in ga||(ga[n]=!0,console.warn(n))}var xa=new Gt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),va=new Gt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Wi={[wn]:{transfer:vs,primaries:ys,toReference:n=>n,fromReference:n=>n},[Fe]:{transfer:ee,primaries:ys,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[Fs]:{transfer:vs,primaries:As,toReference:n=>n.applyMatrix3(va),fromReference:n=>n.applyMatrix3(xa)},[vo]:{transfer:ee,primaries:As,toReference:n=>n.convertSRGBToLinear().applyMatrix3(va),fromReference:n=>n.applyMatrix3(xa).convertLinearToSRGB()}},ph=new Set([wn,Fs]),Kt={enabled:!0,_workingColorSpace:wn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!ph.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,t,e){if(this.enabled===!1||t===e||!t||!e)return n;let i=Wi[t].toReference,s=Wi[e].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,t){return this.convert(n,this._workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this._workingColorSpace)},getPrimaries:function(n){return Wi[n].primaries},getTransfer:function(n){return n===Ze?vs:Wi[n].transfer}};function gi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ar(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var jn,Ss=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{jn===void 0&&(jn=Ms("canvas")),jn.width=t.width,jn.height=t.height;let i=jn.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=jn}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ms("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=gi(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(gi(e[i]/255)*255):e[i]=gi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},mh=0,Es=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:mh++}),this.uuid=ki(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(lr(s[a].image)):r.push(lr(s[a]))}else r=lr(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function lr(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ss.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var gh=0,Pe=class n extends Sn{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Ce,s=Ce,r=me,a=zn,o=Xe,l=Mn,c=n.DEFAULT_ANISOTROPY,h=Ze){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gh++}),this.uuid=ki(),this.name="",this.source=new Es(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ot(0,0),this.repeat=new Ot(1,1),this.center=new Ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Gt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==al)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Vr:t.x=t.x-Math.floor(t.x);break;case Ce:t.x=t.x<0?0:1;break;case Ur:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Vr:t.y=t.y-Math.floor(t.y);break;case Ce:t.y=t.y<0?0:1;break;case Ur:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}};Pe.DEFAULT_IMAGE=null;Pe.DEFAULT_MAPPING=al;Pe.DEFAULT_ANISOTROPY=1;var xe=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],p=l[8],d=l[1],m=l[5],x=l[9],v=l[2],u=l[6],f=l[10];if(Math.abs(h-d)<.01&&Math.abs(p-v)<.01&&Math.abs(x-u)<.01){if(Math.abs(h+d)<.1&&Math.abs(p+v)<.1&&Math.abs(x+u)<.1&&Math.abs(c+m+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let g=(c+1)/2,b=(m+1)/2,I=(f+1)/2,R=(h+d)/4,C=(p+v)/4,D=(x+u)/4;return g>b&&g>I?g<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(g),s=R/i,r=C/i):b>I?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=R/s,r=D/s):I<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),i=C/r,s=D/r),this.set(i,s,r,e),this}let M=Math.sqrt((u-x)*(u-x)+(p-v)*(p-v)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(u-x)/M,this.y=(p-v)/M,this.z=(d-h)/M,this.w=Math.acos((c+m+f-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Or=class extends Sn{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new xe(0,0,t,e),this.scissorTest=!1,this.viewport=new xe(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:me,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0,count:1},i);let r=new Pe(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Es(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ln=class extends Or{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ws=class extends Pe{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Se,this.minFilter=Se,this.wrapR=Ce,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var zr=class extends Pe{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Se,this.minFilter=Se,this.wrapR=Ce,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var En=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],p=i[s+3],d=r[a+0],m=r[a+1],x=r[a+2],v=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=p;return}if(o===1){t[e+0]=d,t[e+1]=m,t[e+2]=x,t[e+3]=v;return}if(p!==v||l!==d||c!==m||h!==x){let u=1-o,f=l*d+c*m+h*x+p*v,M=f>=0?1:-1,g=1-f*f;if(g>Number.EPSILON){let I=Math.sqrt(g),R=Math.atan2(I,f*M);u=Math.sin(u*R)/I,o=Math.sin(o*R)/I}let b=o*M;if(l=l*u+d*b,c=c*u+m*b,h=h*u+x*b,p=p*u+v*b,u===1-o){let I=1/Math.sqrt(l*l+c*c+h*h+p*p);l*=I,c*=I,h*=I,p*=I}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=p}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],p=r[a],d=r[a+1],m=r[a+2],x=r[a+3];return t[e]=o*x+h*p+l*m-c*d,t[e+1]=l*x+h*d+c*p-o*m,t[e+2]=c*x+h*m+o*d-l*p,t[e+3]=h*x-o*p-l*d-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),p=o(r/2),d=l(i/2),m=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=d*h*p+c*m*x,this._y=c*m*p-d*h*x,this._z=c*h*x+d*m*p,this._w=c*h*p-d*m*x;break;case"YXZ":this._x=d*h*p+c*m*x,this._y=c*m*p-d*h*x,this._z=c*h*x-d*m*p,this._w=c*h*p+d*m*x;break;case"ZXY":this._x=d*h*p-c*m*x,this._y=c*m*p+d*h*x,this._z=c*h*x+d*m*p,this._w=c*h*p-d*m*x;break;case"ZYX":this._x=d*h*p-c*m*x,this._y=c*m*p+d*h*x,this._z=c*h*x-d*m*p,this._w=c*h*p+d*m*x;break;case"YZX":this._x=d*h*p+c*m*x,this._y=c*m*p+d*h*x,this._z=c*h*x-d*m*p,this._w=c*h*p-d*m*x;break;case"XZY":this._x=d*h*p-c*m*x,this._y=c*m*p-d*h*x,this._z=c*h*x+d*m*p,this._w=c*h*p+d*m*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],p=e[10],d=i+o+p;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(i>o&&i>p){let m=2*Math.sqrt(1+i-o-p);this._w=(h-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>p){let m=2*Math.sqrt(1+o-i-p);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+p-i-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Te(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let m=1-e;return this._w=m*a+e*this._w,this._x=m*i+e*this._x,this._y=m*s+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),p=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*p+this._w*d,this._x=i*p+this._x*d,this._y=s*p+this._y*d,this._z=r*p+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ya.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ya.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),p=2*(r*i-a*e);return this.x=e+l*c+a*p-o*h,this.y=i+l*h+o*c-r*p,this.z=s+l*p+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return cr.copy(this).projectOnVector(t),this.sub(cr)}reflect(t){return this.sub(cr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Te(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},cr=new F,ya=new En,qn=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(qe.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(qe.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=qe.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,qe):qe.fromBufferAttribute(r,a),qe.applyMatrix4(t.matrixWorld),this.expandByPoint(qe);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Yi.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Yi.copy(i.boundingBox)),Yi.applyMatrix4(t.matrixWorld),this.union(Yi)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,qe),qe.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Pi),Xi.subVectors(this.max,Pi),$n.subVectors(t.a,Pi),ti.subVectors(t.b,Pi),ei.subVectors(t.c,Pi),un.subVectors(ti,$n),fn.subVectors(ei,ti),In.subVectors($n,ei);let e=[0,-un.z,un.y,0,-fn.z,fn.y,0,-In.z,In.y,un.z,0,-un.x,fn.z,0,-fn.x,In.z,0,-In.x,-un.y,un.x,0,-fn.y,fn.x,0,-In.y,In.x,0];return!hr(e,$n,ti,ei,Xi)||(e=[1,0,0,0,1,0,0,0,1],!hr(e,$n,ti,ei,Xi))?!1:(Qi.crossVectors(un,fn),e=[Qi.x,Qi.y,Qi.z],hr(e,$n,ti,ei,Xi))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,qe).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(qe).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:($e[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),$e[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),$e[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),$e[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),$e[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),$e[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),$e[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),$e[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints($e),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},$e=[new F,new F,new F,new F,new F,new F,new F,new F],qe=new F,Yi=new qn,$n=new F,ti=new F,ei=new F,un=new F,fn=new F,In=new F,Pi=new F,Xi=new F,Qi=new F,Ln=new F;function hr(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Ln.fromArray(n,r);let o=s.x*Math.abs(Ln.x)+s.y*Math.abs(Ln.y)+s.z*Math.abs(Ln.z),l=t.dot(Ln),c=e.dot(Ln),h=i.dot(Ln);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var xh=new qn,Ii=new F,ur=new F,_i=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):xh.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ii.subVectors(t,this.center);let e=Ii.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Ii,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ur.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ii.copy(t.center).add(ur)),this.expandByPoint(Ii.copy(t.center).sub(ur))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},tn=new F,fr=new F,Ji=new F,dn=new F,dr=new F,Zi=new F,pr=new F,Ni=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,tn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=tn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(tn.copy(this.origin).addScaledVector(this.direction,e),tn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){fr.copy(t).add(e).multiplyScalar(.5),Ji.copy(e).sub(t).normalize(),dn.copy(this.origin).sub(fr);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ji),o=dn.dot(this.direction),l=-dn.dot(Ji),c=dn.lengthSq(),h=Math.abs(1-a*a),p,d,m,x;if(h>0)if(p=a*l-o,d=a*o-l,x=r*h,p>=0)if(d>=-x)if(d<=x){let v=1/h;p*=v,d*=v,m=p*(p+a*d+2*o)+d*(a*p+d+2*l)+c}else d=r,p=Math.max(0,-(a*d+o)),m=-p*p+d*(d+2*l)+c;else d=-r,p=Math.max(0,-(a*d+o)),m=-p*p+d*(d+2*l)+c;else d<=-x?(p=Math.max(0,-(-a*r+o)),d=p>0?-r:Math.min(Math.max(-r,-l),r),m=-p*p+d*(d+2*l)+c):d<=x?(p=0,d=Math.min(Math.max(-r,-l),r),m=d*(d+2*l)+c):(p=Math.max(0,-(a*r+o)),d=p>0?r:Math.min(Math.max(-r,-l),r),m=-p*p+d*(d+2*l)+c);else d=a>0?-r:r,p=Math.max(0,-(a*d+o)),m=-p*p+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(fr).addScaledVector(Ji,d),m}intersectSphere(t,e){tn.subVectors(t.center,this.origin);let i=tn.dot(this.direction),s=tn.dot(tn)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),p>=0?(o=(t.min.z-d.z)*p,l=(t.max.z-d.z)*p):(o=(t.max.z-d.z)*p,l=(t.min.z-d.z)*p),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,tn)!==null}intersectTriangle(t,e,i,s,r){dr.subVectors(e,t),Zi.subVectors(i,t),pr.crossVectors(dr,Zi);let a=this.direction.dot(pr),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;dn.subVectors(this.origin,t);let l=o*this.direction.dot(Zi.crossVectors(dn,Zi));if(l<0)return null;let c=o*this.direction.dot(dr.cross(dn));if(c<0||l+c>a)return null;let h=-o*dn.dot(pr);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},he=class n{constructor(t,e,i,s,r,a,o,l,c,h,p,d,m,x,v,u){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,p,d,m,x,v,u)}set(t,e,i,s,r,a,o,l,c,h,p,d,m,x,v,u){let f=this.elements;return f[0]=t,f[4]=e,f[8]=i,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=p,f[14]=d,f[3]=m,f[7]=x,f[11]=v,f[15]=u,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/ni.setFromMatrixColumn(t,0).length(),r=1/ni.setFromMatrixColumn(t,1).length(),a=1/ni.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){let d=a*h,m=a*p,x=o*h,v=o*p;e[0]=l*h,e[4]=-l*p,e[8]=c,e[1]=m+x*c,e[5]=d-v*c,e[9]=-o*l,e[2]=v-d*c,e[6]=x+m*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,m=l*p,x=c*h,v=c*p;e[0]=d+v*o,e[4]=x*o-m,e[8]=a*c,e[1]=a*p,e[5]=a*h,e[9]=-o,e[2]=m*o-x,e[6]=v+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,m=l*p,x=c*h,v=c*p;e[0]=d-v*o,e[4]=-a*p,e[8]=x+m*o,e[1]=m+x*o,e[5]=a*h,e[9]=v-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,m=a*p,x=o*h,v=o*p;e[0]=l*h,e[4]=x*c-m,e[8]=d*c+v,e[1]=l*p,e[5]=v*c+d,e[9]=m*c-x,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,m=a*c,x=o*l,v=o*c;e[0]=l*h,e[4]=v-d*p,e[8]=x*p+m,e[1]=p,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=m*p+x,e[10]=d-v*p}else if(t.order==="XZY"){let d=a*l,m=a*c,x=o*l,v=o*c;e[0]=l*h,e[4]=-p,e[8]=c*h,e[1]=d*p+v,e[5]=a*h,e[9]=m*p-x,e[2]=x*p-m,e[6]=o*h,e[10]=v*p+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(vh,t,yh)}lookAt(t,e,i){let s=this.elements;return Ve.subVectors(t,e),Ve.lengthSq()===0&&(Ve.z=1),Ve.normalize(),pn.crossVectors(i,Ve),pn.lengthSq()===0&&(Math.abs(i.z)===1?Ve.x+=1e-4:Ve.z+=1e-4,Ve.normalize(),pn.crossVectors(i,Ve)),pn.normalize(),Ki.crossVectors(Ve,pn),s[0]=pn.x,s[4]=Ki.x,s[8]=Ve.x,s[1]=pn.y,s[5]=Ki.y,s[9]=Ve.y,s[2]=pn.z,s[6]=Ki.z,s[10]=Ve.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],p=i[5],d=i[9],m=i[13],x=i[2],v=i[6],u=i[10],f=i[14],M=i[3],g=i[7],b=i[11],I=i[15],R=s[0],C=s[4],D=s[8],E=s[12],y=s[1],A=s[5],X=s[9],P=s[13],S=s[2],B=s[6],U=s[10],V=s[14],k=s[3],O=s[7],$=s[11],st=s[15];return r[0]=a*R+o*y+l*S+c*k,r[4]=a*C+o*A+l*B+c*O,r[8]=a*D+o*X+l*U+c*$,r[12]=a*E+o*P+l*V+c*st,r[1]=h*R+p*y+d*S+m*k,r[5]=h*C+p*A+d*B+m*O,r[9]=h*D+p*X+d*U+m*$,r[13]=h*E+p*P+d*V+m*st,r[2]=x*R+v*y+u*S+f*k,r[6]=x*C+v*A+u*B+f*O,r[10]=x*D+v*X+u*U+f*$,r[14]=x*E+v*P+u*V+f*st,r[3]=M*R+g*y+b*S+I*k,r[7]=M*C+g*A+b*B+I*O,r[11]=M*D+g*X+b*U+I*$,r[15]=M*E+g*P+b*V+I*st,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],p=t[6],d=t[10],m=t[14],x=t[3],v=t[7],u=t[11],f=t[15];return x*(+r*l*p-s*c*p-r*o*d+i*c*d+s*o*m-i*l*m)+v*(+e*l*m-e*c*d+r*a*d-s*a*m+s*c*h-r*l*h)+u*(+e*c*p-e*o*m-r*a*p+i*a*m+r*o*h-i*c*h)+f*(-s*o*h-e*l*p+e*o*d+s*a*p-i*a*d+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],p=t[9],d=t[10],m=t[11],x=t[12],v=t[13],u=t[14],f=t[15],M=p*u*c-v*d*c+v*l*m-o*u*m-p*l*f+o*d*f,g=x*d*c-h*u*c-x*l*m+a*u*m+h*l*f-a*d*f,b=h*v*c-x*p*c+x*o*m-a*v*m-h*o*f+a*p*f,I=x*p*l-h*v*l-x*o*d+a*v*d+h*o*u-a*p*u,R=e*M+i*g+s*b+r*I;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/R;return t[0]=M*C,t[1]=(v*d*r-p*u*r-v*s*m+i*u*m+p*s*f-i*d*f)*C,t[2]=(o*u*r-v*l*r+v*s*c-i*u*c-o*s*f+i*l*f)*C,t[3]=(p*l*r-o*d*r-p*s*c+i*d*c+o*s*m-i*l*m)*C,t[4]=g*C,t[5]=(h*u*r-x*d*r+x*s*m-e*u*m-h*s*f+e*d*f)*C,t[6]=(x*l*r-a*u*r-x*s*c+e*u*c+a*s*f-e*l*f)*C,t[7]=(a*d*r-h*l*r+h*s*c-e*d*c-a*s*m+e*l*m)*C,t[8]=b*C,t[9]=(x*p*r-h*v*r-x*i*m+e*v*m+h*i*f-e*p*f)*C,t[10]=(a*v*r-x*o*r+x*i*c-e*v*c-a*i*f+e*o*f)*C,t[11]=(h*o*r-a*p*r-h*i*c+e*p*c+a*i*m-e*o*m)*C,t[12]=I*C,t[13]=(h*v*s-x*p*s+x*i*d-e*v*d-h*i*u+e*p*u)*C,t[14]=(x*o*s-a*v*s-x*i*l+e*v*l+a*i*u-e*o*u)*C,t[15]=(a*p*s-h*o*s+h*i*l-e*p*l-a*i*d+e*o*d)*C,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,p=o+o,d=r*c,m=r*h,x=r*p,v=a*h,u=a*p,f=o*p,M=l*c,g=l*h,b=l*p,I=i.x,R=i.y,C=i.z;return s[0]=(1-(v+f))*I,s[1]=(m+b)*I,s[2]=(x-g)*I,s[3]=0,s[4]=(m-b)*R,s[5]=(1-(d+f))*R,s[6]=(u+M)*R,s[7]=0,s[8]=(x+g)*C,s[9]=(u-M)*C,s[10]=(1-(d+v))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=ni.set(s[0],s[1],s[2]).length(),a=ni.set(s[4],s[5],s[6]).length(),o=ni.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Ge.copy(this);let c=1/r,h=1/a,p=1/o;return Ge.elements[0]*=c,Ge.elements[1]*=c,Ge.elements[2]*=c,Ge.elements[4]*=h,Ge.elements[5]*=h,Ge.elements[6]*=h,Ge.elements[8]*=p,Ge.elements[9]*=p,Ge.elements[10]*=p,e.setFromRotationMatrix(Ge),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=an){let l=this.elements,c=2*r/(e-t),h=2*r/(i-s),p=(e+t)/(e-t),d=(i+s)/(i-s),m,x;if(o===an)m=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===_s)m=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=an){let l=this.elements,c=1/(e-t),h=1/(i-s),p=1/(a-r),d=(e+t)*c,m=(i+s)*h,x,v;if(o===an)x=(a+r)*p,v=-2*p;else if(o===_s)x=r*p,v=-1*p;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=v,l[14]=-x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},ni=new F,Ge=new he,vh=new F(0,0,0),yh=new F(1,1,1),pn=new F,Ki=new F,Ve=new F,Aa=new he,_a=new En,cn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],p=s[2],d=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(Te(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Te(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(Te(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-p,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Te(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Te(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Te(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Aa.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Aa,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return _a.setFromEuler(this),this.setFromQuaternion(_a,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};cn.DEFAULT_ORDER="XYZ";var Bi=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ah=0,Ma=new F,ii=new En,en=new he,ji=new F,Li=new F,_h=new F,Mh=new En,Sa=new F(1,0,0),Ea=new F(0,1,0),wa=new F(0,0,1),Sh={type:"added"},Eh={type:"removed"},mr={type:"childadded",child:null},gr={type:"childremoved",child:null},ze=class n extends Sn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ah++}),this.uuid=ki(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new F,e=new cn,i=new En,s=new F(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new he},normalMatrix:{value:new Gt}}),this.matrix=new he,this.matrixWorld=new he,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Bi,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ii.setFromAxisAngle(t,e),this.quaternion.multiply(ii),this}rotateOnWorldAxis(t,e){return ii.setFromAxisAngle(t,e),this.quaternion.premultiply(ii),this}rotateX(t){return this.rotateOnAxis(Sa,t)}rotateY(t){return this.rotateOnAxis(Ea,t)}rotateZ(t){return this.rotateOnAxis(wa,t)}translateOnAxis(t,e){return Ma.copy(t).applyQuaternion(this.quaternion),this.position.add(Ma.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Sa,t)}translateY(t){return this.translateOnAxis(Ea,t)}translateZ(t){return this.translateOnAxis(wa,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(en.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ji.copy(t):ji.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Li.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?en.lookAt(Li,ji,this.up):en.lookAt(ji,Li,this.up),this.quaternion.setFromRotationMatrix(en),s&&(en.extractRotation(s.matrixWorld),ii.setFromRotationMatrix(en),this.quaternion.premultiply(ii.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(Sh),mr.child=t,this.dispatchEvent(mr),mr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Eh),gr.child=t,this.dispatchEvent(gr),gr.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),en.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),en.multiply(t.parent.matrixWorld)),t.applyMatrix4(en),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Li,t,_h),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Li,Mh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++){let r=e[i];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++){let o=s[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let p=l[c];r(t.shapes,p)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),p=a(t.shapes),d=a(t.skeletons),m=a(t.animations),x=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),p.length>0&&(i.shapes=p),d.length>0&&(i.skeletons=d),m.length>0&&(i.animations=m),x.length>0&&(i.nodes=x)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};ze.DEFAULT_UP=new F(0,1,0);ze.DEFAULT_MATRIX_AUTO_UPDATE=!0;ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var We=new F,nn=new F,xr=new F,sn=new F,si=new F,ri=new F,ba=new F,vr=new F,yr=new F,Ar=new F,di=class n{constructor(t=new F,e=new F,i=new F){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),We.subVectors(t,e),s.cross(We);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){We.subVectors(s,e),nn.subVectors(i,e),xr.subVectors(t,e);let a=We.dot(We),o=We.dot(nn),l=We.dot(xr),c=nn.dot(nn),h=nn.dot(xr),p=a*c-o*o;if(p===0)return r.set(0,0,0),null;let d=1/p,m=(c*l-o*h)*d,x=(a*h-o*l)*d;return r.set(1-m-x,x,m)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,sn)===null?!1:sn.x>=0&&sn.y>=0&&sn.x+sn.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,sn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,sn.x),l.addScaledVector(a,sn.y),l.addScaledVector(o,sn.z),l)}static isFrontFacing(t,e,i,s){return We.subVectors(i,e),nn.subVectors(t,e),We.cross(nn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return We.subVectors(this.c,this.b),nn.subVectors(this.a,this.b),We.cross(nn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;si.subVectors(s,i),ri.subVectors(r,i),vr.subVectors(t,i);let l=si.dot(vr),c=ri.dot(vr);if(l<=0&&c<=0)return e.copy(i);yr.subVectors(t,s);let h=si.dot(yr),p=ri.dot(yr);if(h>=0&&p<=h)return e.copy(s);let d=l*p-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(i).addScaledVector(si,a);Ar.subVectors(t,r);let m=si.dot(Ar),x=ri.dot(Ar);if(x>=0&&m<=x)return e.copy(r);let v=m*c-l*x;if(v<=0&&c>=0&&x<=0)return o=c/(c-x),e.copy(i).addScaledVector(ri,o);let u=h*x-m*p;if(u<=0&&p-h>=0&&m-x>=0)return ba.subVectors(r,s),o=(p-h)/(p-h+(m-x)),e.copy(s).addScaledVector(ba,o);let f=1/(u+v+d);return a=v*f,o=d*f,e.copy(i).addScaledVector(si,a).addScaledVector(ri,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},xl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mn={h:0,s:0,l:0},$i={h:0,s:0,l:0};function _r(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Nt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Fe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Kt.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=Kt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Kt.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=Kt.workingColorSpace){if(t=uh(t,1),e=Te(e,0,1),i=Te(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=_r(a,r,t+1/3),this.g=_r(a,r,t),this.b=_r(a,r,t-1/3)}return Kt.toWorkingColorSpace(this,s),this}setStyle(t,e=Fe){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Fe){let i=xl[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=gi(t.r),this.g=gi(t.g),this.b=gi(t.b),this}copyLinearToSRGB(t){return this.r=ar(t.r),this.g=ar(t.g),this.b=ar(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Fe){return Kt.fromWorkingColorSpace(Ae.copy(this),t),Math.round(Te(Ae.r*255,0,255))*65536+Math.round(Te(Ae.g*255,0,255))*256+Math.round(Te(Ae.b*255,0,255))}getHexString(t=Fe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Kt.workingColorSpace){Kt.fromWorkingColorSpace(Ae.copy(this),e);let i=Ae.r,s=Ae.g,r=Ae.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let p=a-o;switch(c=h<=.5?p/(a+o):p/(2-a-o),a){case i:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-i)/p+2;break;case r:l=(i-s)/p+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Kt.workingColorSpace){return Kt.fromWorkingColorSpace(Ae.copy(this),e),t.r=Ae.r,t.g=Ae.g,t.b=Ae.b,t}getStyle(t=Fe){Kt.fromWorkingColorSpace(Ae.copy(this),t);let e=Ae.r,i=Ae.g,s=Ae.b;return t!==Fe?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(mn),this.setHSL(mn.h+t,mn.s+e,mn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(mn),t.getHSL($i);let i=rr(mn.h,$i.h,e),s=rr(mn.s,$i.s,e),r=rr(mn.l,$i.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ae=new Nt;Nt.NAMES=xl;var wh=0,Gn=class extends Sn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wh++}),this.uuid=ki(),this.name="",this.type="Material",this.blending=An,this.side=Ke,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Pr,this.blendDst=Ir,this.blendEquation=Fn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Nt(0,0,0),this.blendAlpha=0,this.depthFunc=ms,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=fa,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Kn,this.stencilZFail=Kn,this.stencilZPass=Kn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==An&&(i.blending=this.blending),this.side!==Ke&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Pr&&(i.blendSrc=this.blendSrc),this.blendDst!==Ir&&(i.blendDst=this.blendDst),this.blendEquation!==Fn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ms&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==fa&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Kn&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Kn&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Kn&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},bs=class extends Gn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.combine=ol,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var ce=new F,ts=new Ot,Jt=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=da,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=on,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return dh("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ts.fromBufferAttribute(this,e),ts.applyMatrix3(t),this.setXY(e,ts.x,ts.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)ce.fromBufferAttribute(this,e),ce.applyMatrix3(t),this.setXYZ(e,ce.x,ce.y,ce.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)ce.fromBufferAttribute(this,e),ce.applyMatrix4(t),this.setXYZ(e,ce.x,ce.y,ce.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ce.fromBufferAttribute(this,e),ce.applyNormalMatrix(t),this.setXYZ(e,ce.x,ce.y,ce.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ce.fromBufferAttribute(this,e),ce.transformDirection(t),this.setXYZ(e,ce.x,ce.y,ce.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Ri(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=be(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ri(e,this.array)),e}setX(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ri(e,this.array)),e}setY(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ri(e,this.array)),e}setZ(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ri(e,this.array)),e}setW(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=be(e,this.array),i=be(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=be(e,this.array),i=be(i,this.array),s=be(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=be(e,this.array),i=be(i,this.array),s=be(s,this.array),r=be(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==da&&(t.usage=this.usage),t}};var Ts=class extends Jt{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Cs=class extends Jt{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Oe=class extends Jt{constructor(t,e,i){super(new Float32Array(t),e,i)}},bh=0,Be=new he,Mr=new ze,oi=new F,Ue=new qn,Di=new qn,pe=new F,$t=class n extends Sn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bh++}),this.uuid=ki(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(gl(t)?Cs:Ts)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Gt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Be.makeRotationFromQuaternion(t),this.applyMatrix4(Be),this}rotateX(t){return Be.makeRotationX(t),this.applyMatrix4(Be),this}rotateY(t){return Be.makeRotationY(t),this.applyMatrix4(Be),this}rotateZ(t){return Be.makeRotationZ(t),this.applyMatrix4(Be),this}translate(t,e,i){return Be.makeTranslation(t,e,i),this.applyMatrix4(Be),this}scale(t,e,i){return Be.makeScale(t,e,i),this.applyMatrix4(Be),this}lookAt(t){return Mr.lookAt(t),Mr.updateMatrix(),this.applyMatrix4(Mr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(oi).negate(),this.translate(oi.x,oi.y,oi.z),this}setFromPoints(t){let e=[];for(let i=0,s=t.length;i<s;i++){let r=t[i];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Oe(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Ue.setFromBufferAttribute(r),this.morphTargetsRelative?(pe.addVectors(this.boundingBox.min,Ue.min),this.boundingBox.expandByPoint(pe),pe.addVectors(this.boundingBox.max,Ue.max),this.boundingBox.expandByPoint(pe)):(this.boundingBox.expandByPoint(Ue.min),this.boundingBox.expandByPoint(Ue.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _i);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let i=this.boundingSphere.center;if(Ue.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Di.setFromBufferAttribute(o),this.morphTargetsRelative?(pe.addVectors(Ue.min,Di.min),Ue.expandByPoint(pe),pe.addVectors(Ue.max,Di.max),Ue.expandByPoint(pe)):(Ue.expandByPoint(Di.min),Ue.expandByPoint(Di.max))}Ue.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)pe.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(pe));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)pe.fromBufferAttribute(o,c),l&&(oi.fromBufferAttribute(t,c),pe.add(oi)),s=Math.max(s,i.distanceToSquared(pe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Jt(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let D=0;D<i.count;D++)o[D]=new F,l[D]=new F;let c=new F,h=new F,p=new F,d=new Ot,m=new Ot,x=new Ot,v=new F,u=new F;function f(D,E,y){c.fromBufferAttribute(i,D),h.fromBufferAttribute(i,E),p.fromBufferAttribute(i,y),d.fromBufferAttribute(r,D),m.fromBufferAttribute(r,E),x.fromBufferAttribute(r,y),h.sub(c),p.sub(c),m.sub(d),x.sub(d);let A=1/(m.x*x.y-x.x*m.y);isFinite(A)&&(v.copy(h).multiplyScalar(x.y).addScaledVector(p,-m.y).multiplyScalar(A),u.copy(p).multiplyScalar(m.x).addScaledVector(h,-x.x).multiplyScalar(A),o[D].add(v),o[E].add(v),o[y].add(v),l[D].add(u),l[E].add(u),l[y].add(u))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let D=0,E=M.length;D<E;++D){let y=M[D],A=y.start,X=y.count;for(let P=A,S=A+X;P<S;P+=3)f(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let g=new F,b=new F,I=new F,R=new F;function C(D){I.fromBufferAttribute(s,D),R.copy(I);let E=o[D];g.copy(E),g.sub(I.multiplyScalar(I.dot(E))).normalize(),b.crossVectors(R,E);let A=b.dot(l[D])<0?-1:1;a.setXYZW(D,g.x,g.y,g.z,A)}for(let D=0,E=M.length;D<E;++D){let y=M[D],A=y.start,X=y.count;for(let P=A,S=A+X;P<S;P+=3)C(t.getX(P+0)),C(t.getX(P+1)),C(t.getX(P+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Jt(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,m=i.count;d<m;d++)i.setXYZ(d,0,0,0);let s=new F,r=new F,a=new F,o=new F,l=new F,c=new F,h=new F,p=new F;if(t)for(let d=0,m=t.count;d<m;d+=3){let x=t.getX(d+0),v=t.getX(d+1),u=t.getX(d+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,u),h.subVectors(a,r),p.subVectors(s,r),h.cross(p),o.fromBufferAttribute(i,x),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,u),o.add(h),l.add(h),c.add(h),i.setXYZ(x,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(u,c.x,c.y,c.z)}else for(let d=0,m=e.count;d<m;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),p.subVectors(s,r),h.cross(p),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)pe.fromBufferAttribute(t,e),pe.normalize(),t.setXYZ(e,pe.x,pe.y,pe.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,p=o.normalized,d=new c.constructor(l.length*h),m=0,x=0;for(let v=0,u=l.length;v<u;v++){o.isInterleavedBufferAttribute?m=l[v]*o.data.stride+o.offset:m=l[v]*h;for(let f=0;f<h;f++)d[x++]=c[m++]}return new Jt(d,h,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,p=c.length;h<p;h++){let d=c[h],m=t(d,i);l.push(m)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let p=0,d=c.length;p<d;p++){let m=c[p];h.push(m.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],p=r[c];for(let d=0,m=p.length;d<m;d++)h.push(p[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let p=a[c];this.addGroup(p.start,p.count,p.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ta=new he,Dn=new Ni,es=new _i,Ca=new F,ai=new F,li=new F,ci=new F,Sr=new F,ns=new F,is=new Ot,ss=new Ot,rs=new Ot,Ra=new F,Pa=new F,Ia=new F,os=new F,as=new F,jt=class extends ze{constructor(t=new $t,e=new bs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){ns.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],p=r[l];h!==0&&(Sr.fromBufferAttribute(p,t),a?ns.addScaledVector(Sr,h):ns.addScaledVector(Sr.sub(e),h))}e.add(ns)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),es.copy(i.boundingSphere),es.applyMatrix4(r),Dn.copy(t.ray).recast(t.near),!(es.containsPoint(Dn.origin)===!1&&(Dn.intersectSphere(es,Ca)===null||Dn.origin.distanceToSquared(Ca)>(t.far-t.near)**2))&&(Ta.copy(r).invert(),Dn.copy(t.ray).applyMatrix4(Ta),!(i.boundingBox!==null&&Dn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Dn)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,p=r.attributes.normal,d=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,v=d.length;x<v;x++){let u=d[x],f=a[u.materialIndex],M=Math.max(u.start,m.start),g=Math.min(o.count,Math.min(u.start+u.count,m.start+m.count));for(let b=M,I=g;b<I;b+=3){let R=o.getX(b),C=o.getX(b+1),D=o.getX(b+2);s=ls(this,f,t,i,c,h,p,R,C,D),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=u.materialIndex,e.push(s))}}else{let x=Math.max(0,m.start),v=Math.min(o.count,m.start+m.count);for(let u=x,f=v;u<f;u+=3){let M=o.getX(u),g=o.getX(u+1),b=o.getX(u+2);s=ls(this,a,t,i,c,h,p,M,g,b),s&&(s.faceIndex=Math.floor(u/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,v=d.length;x<v;x++){let u=d[x],f=a[u.materialIndex],M=Math.max(u.start,m.start),g=Math.min(l.count,Math.min(u.start+u.count,m.start+m.count));for(let b=M,I=g;b<I;b+=3){let R=b,C=b+1,D=b+2;s=ls(this,f,t,i,c,h,p,R,C,D),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=u.materialIndex,e.push(s))}}else{let x=Math.max(0,m.start),v=Math.min(l.count,m.start+m.count);for(let u=x,f=v;u<f;u+=3){let M=u,g=u+1,b=u+2;s=ls(this,a,t,i,c,h,p,M,g,b),s&&(s.faceIndex=Math.floor(u/3),e.push(s))}}}};function Th(n,t,e,i,s,r,a,o){let l;if(t.side===Re?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===Ke,o),l===null)return null;as.copy(o),as.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(as);return c<e.near||c>e.far?null:{distance:c,point:as.clone(),object:n}}function ls(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,ai),n.getVertexPosition(l,li),n.getVertexPosition(c,ci);let h=Th(n,t,e,i,ai,li,ci,os);if(h){s&&(is.fromBufferAttribute(s,o),ss.fromBufferAttribute(s,l),rs.fromBufferAttribute(s,c),h.uv=di.getInterpolation(os,ai,li,ci,is,ss,rs,new Ot)),r&&(is.fromBufferAttribute(r,o),ss.fromBufferAttribute(r,l),rs.fromBufferAttribute(r,c),h.uv1=di.getInterpolation(os,ai,li,ci,is,ss,rs,new Ot)),a&&(Ra.fromBufferAttribute(a,o),Pa.fromBufferAttribute(a,l),Ia.fromBufferAttribute(a,c),h.normal=di.getInterpolation(os,ai,li,ci,Ra,Pa,Ia,new F),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let p={a:o,b:l,c,normal:new F,materialIndex:0};di.getNormal(ai,li,ci,p.normal),h.face=p}return h}var Wn=class n extends $t{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],p=[],d=0,m=0;x("z","y","x",-1,-1,i,e,t,a,r,0),x("z","y","x",1,-1,i,e,-t,a,r,1),x("x","z","y",1,1,t,i,e,s,a,2),x("x","z","y",1,-1,t,i,-e,s,a,3),x("x","y","z",1,-1,t,e,i,s,r,4),x("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Oe(c,3)),this.setAttribute("normal",new Oe(h,3)),this.setAttribute("uv",new Oe(p,2));function x(v,u,f,M,g,b,I,R,C,D,E){let y=b/C,A=I/D,X=b/2,P=I/2,S=R/2,B=C+1,U=D+1,V=0,k=0,O=new F;for(let $=0;$<U;$++){let st=$*A-P;for(let rt=0;rt<B;rt++){let dt=rt*y-X;O[v]=dt*M,O[u]=st*g,O[f]=S,c.push(O.x,O.y,O.z),O[v]=0,O[u]=0,O[f]=R>0?1:-1,h.push(O.x,O.y,O.z),p.push(rt/C),p.push(1-$/D),V+=1}}for(let $=0;$<D;$++)for(let st=0;st<C;st++){let rt=d+st+B*$,dt=d+st+B*($+1),q=d+(st+1)+B*($+1),G=d+(st+1)+B*$;l.push(rt,dt,G),l.push(dt,q,G),k+=6}o.addGroup(m,k,E),m+=k,d+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Mi(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Me(n){let t={};for(let e=0;e<n.length;e++){let i=Mi(n[e]);for(let s in i)t[s]=i[s]}return t}function Ch(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function vl(n){return n.getRenderTarget()===null?n.outputColorSpace:Kt.workingColorSpace}var Rh={clone:Mi,merge:Me},Ph=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ih=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,re=class extends Gn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ph,this.fragmentShader=Ih,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Mi(t.uniforms),this.uniformsGroups=Ch(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Rs=class extends ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new he,this.projectionMatrix=new he,this.projectionMatrixInverse=new he,this.coordinateSystem=an}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},gn=new F,La=new Ot,Da=new Ot,Ee=class extends Rs{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Br*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(sr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Br*2*Math.atan(Math.tan(sr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){gn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(gn.x,gn.y).multiplyScalar(-t/gn.z),gn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(gn.x,gn.y).multiplyScalar(-t/gn.z)}getViewSize(t,e){return this.getViewBounds(t,La,Da),e.subVectors(Da,La)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(sr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},hi=-90,ui=1,kr=class extends ze{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ee(hi,ui,t,e);s.layers=this.layers,this.add(s);let r=new Ee(hi,ui,t,e);r.layers=this.layers,this.add(r);let a=new Ee(hi,ui,t,e);a.layers=this.layers,this.add(a);let o=new Ee(hi,ui,t,e);o.layers=this.layers,this.add(o);let l=new Ee(hi,ui,t,e);l.layers=this.layers,this.add(l);let c=new Ee(hi,ui,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===an)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===_s)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,p=t.getRenderTarget(),d=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(p,d,m),t.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},Ps=class extends Pe{constructor(t,e,i,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:vi,super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Hr=class extends ln{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Ps(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:me}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Wn(5,5,5),r=new re({name:"CubemapFromEquirect",uniforms:Mi(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Re,blending:yn});r.uniforms.tEquirect.value=e;let a=new jt(s,r),o=e.minFilter;return e.minFilter===zn&&(e.minFilter=me),new kr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Er=new F,Lh=new F,Dh=new Gt,Ye=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Er.subVectors(i,e).cross(Lh.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Er),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Dh.getNormalMatrix(t),s=this.coplanarPoint(Er).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Vn=new _i,cs=new F,Is=class{constructor(t=new Ye,e=new Ye,i=new Ye,s=new Ye,r=new Ye,a=new Ye){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=an){let i=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],p=s[6],d=s[7],m=s[8],x=s[9],v=s[10],u=s[11],f=s[12],M=s[13],g=s[14],b=s[15];if(i[0].setComponents(l-r,d-c,u-m,b-f).normalize(),i[1].setComponents(l+r,d+c,u+m,b+f).normalize(),i[2].setComponents(l+a,d+h,u+x,b+M).normalize(),i[3].setComponents(l-a,d-h,u-x,b-M).normalize(),i[4].setComponents(l-o,d-p,u-v,b-g).normalize(),e===an)i[5].setComponents(l+o,d+p,u+v,b+g).normalize();else if(e===_s)i[5].setComponents(o,p,v,g).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Vn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Vn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Vn)}intersectsSprite(t){return Vn.center.set(0,0,0),Vn.radius=.7071067811865476,Vn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Vn)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(cs.x=s.normal.x>0?t.max.x:t.min.x,cs.y=s.normal.y>0?t.max.y:t.min.y,cs.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(cs)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function yl(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Vh(n,t){let e=t.isWebGL2,i=new WeakMap;function s(c,h){let p=c.array,d=c.usage,m=p.byteLength,x=n.createBuffer();n.bindBuffer(h,x),n.bufferData(h,p,d),c.onUploadCallback();let v;if(p instanceof Float32Array)v=n.FLOAT;else if(p instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(e)v=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else v=n.UNSIGNED_SHORT;else if(p instanceof Int16Array)v=n.SHORT;else if(p instanceof Uint32Array)v=n.UNSIGNED_INT;else if(p instanceof Int32Array)v=n.INT;else if(p instanceof Int8Array)v=n.BYTE;else if(p instanceof Uint8Array)v=n.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)v=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:x,type:v,bytesPerElement:p.BYTES_PER_ELEMENT,version:c.version,size:m}}function r(c,h,p){let d=h.array,m=h._updateRange,x=h.updateRanges;if(n.bindBuffer(p,c),m.count===-1&&x.length===0&&n.bufferSubData(p,0,d),x.length!==0){for(let v=0,u=x.length;v<u;v++){let f=x[v];e?n.bufferSubData(p,f.start*d.BYTES_PER_ELEMENT,d,f.start,f.count):n.bufferSubData(p,f.start*d.BYTES_PER_ELEMENT,d.subarray(f.start,f.start+f.count))}h.clearUpdateRanges()}m.count!==-1&&(e?n.bufferSubData(p,m.offset*d.BYTES_PER_ELEMENT,d,m.offset,m.count):n.bufferSubData(p,m.offset*d.BYTES_PER_ELEMENT,d.subarray(m.offset,m.offset+m.count)),m.count=-1),h.onUploadCallback()}function a(c){return c.isInterleavedBufferAttribute&&(c=c.data),i.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=i.get(c);h&&(n.deleteBuffer(h.buffer),i.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let d=i.get(c);(!d||d.version<c.version)&&i.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let p=i.get(c);if(p===void 0)i.set(c,s(c,h));else if(p.version<c.version){if(p.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(p.buffer,c,h),p.version=c.version}}return{get:a,remove:o,update:l}}var Yn=class n extends $t{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,p=t/o,d=e/l,m=[],x=[],v=[],u=[];for(let f=0;f<h;f++){let M=f*d-a;for(let g=0;g<c;g++){let b=g*p-r;x.push(b,-M,0),v.push(0,0,1),u.push(g/o),u.push(1-f/l)}}for(let f=0;f<l;f++)for(let M=0;M<o;M++){let g=M+c*f,b=M+c*(f+1),I=M+1+c*(f+1),R=M+1+c*f;m.push(g,b,R),m.push(b,I,R)}this.setIndex(m),this.setAttribute("position",new Oe(x,3)),this.setAttribute("normal",new Oe(v,3)),this.setAttribute("uv",new Oe(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Uh=`#ifdef USE_ALPHAHASH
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
#endif`,Bh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Fh=`#ifdef USE_ALPHAMAP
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
#endif`,Bu=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Fu=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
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
}`,Bf=`uniform sampler2D t2D;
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
}`,Ff=`varying vec3 vWorldDirection;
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
}`,qt={alphahash_fragment:Uh,alphahash_pars_fragment:Nh,alphamap_fragment:Bh,alphamap_pars_fragment:Fh,alphatest_fragment:Oh,alphatest_pars_fragment:zh,aomap_fragment:kh,aomap_pars_fragment:Hh,batching_pars_vertex:qh,batching_vertex:Gh,begin_vertex:Wh,beginnormal_vertex:Yh,bsdfs:Xh,iridescence_fragment:Qh,bumpmap_pars_fragment:Jh,clipping_planes_fragment:Zh,clipping_planes_pars_fragment:Kh,clipping_planes_pars_vertex:jh,clipping_planes_vertex:$h,color_fragment:tu,color_pars_fragment:eu,color_pars_vertex:nu,color_vertex:iu,common:su,cube_uv_reflection_fragment:ru,defaultnormal_vertex:ou,displacementmap_pars_vertex:au,displacementmap_vertex:lu,emissivemap_fragment:cu,emissivemap_pars_fragment:hu,colorspace_fragment:uu,colorspace_pars_fragment:fu,envmap_fragment:du,envmap_common_pars_fragment:pu,envmap_pars_fragment:mu,envmap_pars_vertex:gu,envmap_physical_pars_fragment:Cu,envmap_vertex:xu,fog_vertex:vu,fog_pars_vertex:yu,fog_fragment:Au,fog_pars_fragment:_u,gradientmap_pars_fragment:Mu,lightmap_fragment:Su,lightmap_pars_fragment:Eu,lights_lambert_fragment:wu,lights_lambert_pars_fragment:bu,lights_pars_begin:Tu,lights_toon_fragment:Ru,lights_toon_pars_fragment:Pu,lights_phong_fragment:Iu,lights_phong_pars_fragment:Lu,lights_physical_fragment:Du,lights_physical_pars_fragment:Vu,lights_fragment_begin:Uu,lights_fragment_maps:Nu,lights_fragment_end:Bu,logdepthbuf_fragment:Fu,logdepthbuf_pars_fragment:Ou,logdepthbuf_pars_vertex:zu,logdepthbuf_vertex:ku,map_fragment:Hu,map_pars_fragment:qu,map_particle_fragment:Gu,map_particle_pars_fragment:Wu,metalnessmap_fragment:Yu,metalnessmap_pars_fragment:Xu,morphinstance_vertex:Qu,morphcolor_vertex:Ju,morphnormal_vertex:Zu,morphtarget_pars_vertex:Ku,morphtarget_vertex:ju,normal_fragment_begin:$u,normal_fragment_maps:tf,normal_pars_fragment:ef,normal_pars_vertex:nf,normal_vertex:sf,normalmap_pars_fragment:rf,clearcoat_normal_fragment_begin:of,clearcoat_normal_fragment_maps:af,clearcoat_pars_fragment:lf,iridescence_pars_fragment:cf,opaque_fragment:hf,packing:uf,premultiplied_alpha_fragment:ff,project_vertex:df,dithering_fragment:pf,dithering_pars_fragment:mf,roughnessmap_fragment:gf,roughnessmap_pars_fragment:xf,shadowmap_pars_fragment:vf,shadowmap_pars_vertex:yf,shadowmap_vertex:Af,shadowmask_pars_fragment:_f,skinbase_vertex:Mf,skinning_pars_vertex:Sf,skinning_vertex:Ef,skinnormal_vertex:wf,specularmap_fragment:bf,specularmap_pars_fragment:Tf,tonemapping_fragment:Cf,tonemapping_pars_fragment:Rf,transmission_fragment:Pf,transmission_pars_fragment:If,uv_pars_fragment:Lf,uv_pars_vertex:Df,uv_vertex:Vf,worldpos_vertex:Uf,background_vert:Nf,background_frag:Bf,backgroundCube_vert:Ff,backgroundCube_frag:Of,cube_vert:zf,cube_frag:kf,depth_vert:Hf,depth_frag:qf,distanceRGBA_vert:Gf,distanceRGBA_frag:Wf,equirect_vert:Yf,equirect_frag:Xf,linedashed_vert:Qf,linedashed_frag:Jf,meshbasic_vert:Zf,meshbasic_frag:Kf,meshlambert_vert:jf,meshlambert_frag:$f,meshmatcap_vert:td,meshmatcap_frag:ed,meshnormal_vert:nd,meshnormal_frag:id,meshphong_vert:sd,meshphong_frag:rd,meshphysical_vert:od,meshphysical_frag:ad,meshtoon_vert:ld,meshtoon_frag:cd,points_vert:hd,points_frag:ud,shadow_vert:fd,shadow_frag:dd,sprite_vert:pd,sprite_frag:md},At={common:{diffuse:{value:new Nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Gt}},envmap:{envMap:{value:null},envMapRotation:{value:new Gt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Gt},normalScale:{value:new Ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0},uvTransform:{value:new Gt}},sprite:{diffuse:{value:new Nt(16777215)},opacity:{value:1},center:{value:new Ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}}},Je={basic:{uniforms:Me([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:qt.meshbasic_vert,fragmentShader:qt.meshbasic_frag},lambert:{uniforms:Me([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Nt(0)}}]),vertexShader:qt.meshlambert_vert,fragmentShader:qt.meshlambert_frag},phong:{uniforms:Me([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Nt(0)},specular:{value:new Nt(1118481)},shininess:{value:30}}]),vertexShader:qt.meshphong_vert,fragmentShader:qt.meshphong_frag},standard:{uniforms:Me([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new Nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag},toon:{uniforms:Me([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new Nt(0)}}]),vertexShader:qt.meshtoon_vert,fragmentShader:qt.meshtoon_frag},matcap:{uniforms:Me([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:qt.meshmatcap_vert,fragmentShader:qt.meshmatcap_frag},points:{uniforms:Me([At.points,At.fog]),vertexShader:qt.points_vert,fragmentShader:qt.points_frag},dashed:{uniforms:Me([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qt.linedashed_vert,fragmentShader:qt.linedashed_frag},depth:{uniforms:Me([At.common,At.displacementmap]),vertexShader:qt.depth_vert,fragmentShader:qt.depth_frag},normal:{uniforms:Me([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:qt.meshnormal_vert,fragmentShader:qt.meshnormal_frag},sprite:{uniforms:Me([At.sprite,At.fog]),vertexShader:qt.sprite_vert,fragmentShader:qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qt.background_vert,fragmentShader:qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Gt}},vertexShader:qt.backgroundCube_vert,fragmentShader:qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qt.cube_vert,fragmentShader:qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qt.equirect_vert,fragmentShader:qt.equirect_frag},distanceRGBA:{uniforms:Me([At.common,At.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qt.distanceRGBA_vert,fragmentShader:qt.distanceRGBA_frag},shadow:{uniforms:Me([At.lights,At.fog,{color:{value:new Nt(0)},opacity:{value:1}}]),vertexShader:qt.shadow_vert,fragmentShader:qt.shadow_frag}};Je.physical={uniforms:Me([Je.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Gt},clearcoatNormalScale:{value:new Ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Gt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Gt},sheen:{value:0},sheenColor:{value:new Nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Gt},transmissionSamplerSize:{value:new Ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Gt},attenuationDistance:{value:0},attenuationColor:{value:new Nt(0)},specularColor:{value:new Nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Gt},anisotropyVector:{value:new Ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Gt}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag};var hs={r:0,b:0,g:0},Un=new cn,gd=new he;function xd(n,t,e,i,s,r,a){let o=new Nt(0),l=r===!0?0:1,c,h,p=null,d=0,m=null;function x(u,f){let M=!1,g=f.isScene===!0?f.background:null;g&&g.isTexture&&(g=(f.backgroundBlurriness>0?e:t).get(g)),g===null?v(o,l):g&&g.isColor&&(v(g,1),M=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?i.buffers.color.setClear(0,0,0,1,a):b==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||M)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),g&&(g.isCubeTexture||g.mapping===Bs)?(h===void 0&&(h=new jt(new Wn(1,1,1),new re({name:"BackgroundCubeMaterial",uniforms:Mi(Je.backgroundCube.uniforms),vertexShader:Je.backgroundCube.vertexShader,fragmentShader:Je.backgroundCube.fragmentShader,side:Re,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(I,R,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Un.copy(f.backgroundRotation),Un.x*=-1,Un.y*=-1,Un.z*=-1,g.isCubeTexture&&g.isRenderTargetTexture===!1&&(Un.y*=-1,Un.z*=-1),h.material.uniforms.envMap.value=g,h.material.uniforms.flipEnvMap.value=g.isCubeTexture&&g.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=f.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(gd.makeRotationFromEuler(Un)),h.material.toneMapped=Kt.getTransfer(g.colorSpace)!==ee,(p!==g||d!==g.version||m!==n.toneMapping)&&(h.material.needsUpdate=!0,p=g,d=g.version,m=n.toneMapping),h.layers.enableAll(),u.unshift(h,h.geometry,h.material,0,0,null)):g&&g.isTexture&&(c===void 0&&(c=new jt(new Yn(2,2),new re({name:"BackgroundMaterial",uniforms:Mi(Je.background.uniforms),vertexShader:Je.background.vertexShader,fragmentShader:Je.background.fragmentShader,side:Ke,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=g,c.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,c.material.toneMapped=Kt.getTransfer(g.colorSpace)!==ee,g.matrixAutoUpdate===!0&&g.updateMatrix(),c.material.uniforms.uvTransform.value.copy(g.matrix),(p!==g||d!==g.version||m!==n.toneMapping)&&(c.material.needsUpdate=!0,p=g,d=g.version,m=n.toneMapping),c.layers.enableAll(),u.unshift(c,c.geometry,c.material,0,0,null))}function v(u,f){u.getRGB(hs,vl(n)),i.buffers.color.setClear(hs.r,hs.g,hs.b,f,a)}return{getClearColor:function(){return o},setClearColor:function(u,f=1){o.set(u),l=f,v(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(u){l=u,v(o,l)},render:x}}function vd(n,t,e,i){let s=n.getParameter(n.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:t.get("OES_vertex_array_object"),a=i.isWebGL2||r!==null,o={},l=u(null),c=l,h=!1;function p(S,B,U,V,k){let O=!1;if(a){let $=v(V,U,B);c!==$&&(c=$,m(c.object)),O=f(S,V,U,k),O&&M(S,V,U,k)}else{let $=B.wireframe===!0;(c.geometry!==V.id||c.program!==U.id||c.wireframe!==$)&&(c.geometry=V.id,c.program=U.id,c.wireframe=$,O=!0)}k!==null&&e.update(k,n.ELEMENT_ARRAY_BUFFER),(O||h)&&(h=!1,D(S,B,U,V),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function d(){return i.isWebGL2?n.createVertexArray():r.createVertexArrayOES()}function m(S){return i.isWebGL2?n.bindVertexArray(S):r.bindVertexArrayOES(S)}function x(S){return i.isWebGL2?n.deleteVertexArray(S):r.deleteVertexArrayOES(S)}function v(S,B,U){let V=U.wireframe===!0,k=o[S.id];k===void 0&&(k={},o[S.id]=k);let O=k[B.id];O===void 0&&(O={},k[B.id]=O);let $=O[V];return $===void 0&&($=u(d()),O[V]=$),$}function u(S){let B=[],U=[],V=[];for(let k=0;k<s;k++)B[k]=0,U[k]=0,V[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:U,attributeDivisors:V,object:S,attributes:{},index:null}}function f(S,B,U,V){let k=c.attributes,O=B.attributes,$=0,st=U.getAttributes();for(let rt in st)if(st[rt].location>=0){let q=k[rt],G=O[rt];if(G===void 0&&(rt==="instanceMatrix"&&S.instanceMatrix&&(G=S.instanceMatrix),rt==="instanceColor"&&S.instanceColor&&(G=S.instanceColor)),q===void 0||q.attribute!==G||G&&q.data!==G.data)return!0;$++}return c.attributesNum!==$||c.index!==V}function M(S,B,U,V){let k={},O=B.attributes,$=0,st=U.getAttributes();for(let rt in st)if(st[rt].location>=0){let q=O[rt];q===void 0&&(rt==="instanceMatrix"&&S.instanceMatrix&&(q=S.instanceMatrix),rt==="instanceColor"&&S.instanceColor&&(q=S.instanceColor));let G={};G.attribute=q,q&&q.data&&(G.data=q.data),k[rt]=G,$++}c.attributes=k,c.attributesNum=$,c.index=V}function g(){let S=c.newAttributes;for(let B=0,U=S.length;B<U;B++)S[B]=0}function b(S){I(S,0)}function I(S,B){let U=c.newAttributes,V=c.enabledAttributes,k=c.attributeDivisors;U[S]=1,V[S]===0&&(n.enableVertexAttribArray(S),V[S]=1),k[S]!==B&&((i.isWebGL2?n:t.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](S,B),k[S]=B)}function R(){let S=c.newAttributes,B=c.enabledAttributes;for(let U=0,V=B.length;U<V;U++)B[U]!==S[U]&&(n.disableVertexAttribArray(U),B[U]=0)}function C(S,B,U,V,k,O,$){$===!0?n.vertexAttribIPointer(S,B,U,k,O):n.vertexAttribPointer(S,B,U,V,k,O)}function D(S,B,U,V){if(i.isWebGL2===!1&&(S.isInstancedMesh||V.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;g();let k=V.attributes,O=U.getAttributes(),$=B.defaultAttributeValues;for(let st in O){let rt=O[st];if(rt.location>=0){let dt=k[st];if(dt===void 0&&(st==="instanceMatrix"&&S.instanceMatrix&&(dt=S.instanceMatrix),st==="instanceColor"&&S.instanceColor&&(dt=S.instanceColor)),dt!==void 0){let q=dt.normalized,G=dt.itemSize,et=e.get(dt);if(et===void 0)continue;let pt=et.buffer,xt=et.type,ht=et.bytesPerElement,It=i.isWebGL2===!0&&(xt===n.INT||xt===n.UNSIGNED_INT||dt.gpuType===ll);if(dt.isInterleavedBufferAttribute){let wt=dt.data,z=wt.stride,at=dt.offset;if(wt.isInstancedInterleavedBuffer){for(let tt=0;tt<rt.locationSize;tt++)I(rt.location+tt,wt.meshPerAttribute);S.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=wt.meshPerAttribute*wt.count)}else for(let tt=0;tt<rt.locationSize;tt++)b(rt.location+tt);n.bindBuffer(n.ARRAY_BUFFER,pt);for(let tt=0;tt<rt.locationSize;tt++)C(rt.location+tt,G/rt.locationSize,xt,q,z*ht,(at+G/rt.locationSize*tt)*ht,It)}else{if(dt.isInstancedBufferAttribute){for(let wt=0;wt<rt.locationSize;wt++)I(rt.location+wt,dt.meshPerAttribute);S.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let wt=0;wt<rt.locationSize;wt++)b(rt.location+wt);n.bindBuffer(n.ARRAY_BUFFER,pt);for(let wt=0;wt<rt.locationSize;wt++)C(rt.location+wt,G/rt.locationSize,xt,q,G*ht,G/rt.locationSize*wt*ht,It)}}else if($!==void 0){let q=$[st];if(q!==void 0)switch(q.length){case 2:n.vertexAttrib2fv(rt.location,q);break;case 3:n.vertexAttrib3fv(rt.location,q);break;case 4:n.vertexAttrib4fv(rt.location,q);break;default:n.vertexAttrib1fv(rt.location,q)}}}}R()}function E(){X();for(let S in o){let B=o[S];for(let U in B){let V=B[U];for(let k in V)x(V[k].object),delete V[k];delete B[U]}delete o[S]}}function y(S){if(o[S.id]===void 0)return;let B=o[S.id];for(let U in B){let V=B[U];for(let k in V)x(V[k].object),delete V[k];delete B[U]}delete o[S.id]}function A(S){for(let B in o){let U=o[B];if(U[S.id]===void 0)continue;let V=U[S.id];for(let k in V)x(V[k].object),delete V[k];delete U[S.id]}}function X(){P(),h=!0,c!==l&&(c=l,m(c.object))}function P(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:p,reset:X,resetDefaultState:P,dispose:E,releaseStatesOfGeometry:y,releaseStatesOfProgram:A,initAttributes:g,enableAttribute:b,disableUnusedAttributes:R}}function yd(n,t,e,i){let s=i.isWebGL2,r;function a(h){r=h}function o(h,p){n.drawArrays(r,h,p),e.update(p,r,1)}function l(h,p,d){if(d===0)return;let m,x;if(s)m=n,x="drawArraysInstanced";else if(m=t.get("ANGLE_instanced_arrays"),x="drawArraysInstancedANGLE",m===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[x](r,h,p,d),e.update(p,r,d)}function c(h,p,d){if(d===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let x=0;x<d;x++)this.render(h[x],p[x]);else{m.multiDrawArraysWEBGL(r,h,0,p,0,d);let x=0;for(let v=0;v<d;v++)x+=p[v];e.update(x,r,1)}}this.setMode=a,this.render=o,this.renderInstances=l,this.renderMultiDraw=c}function Ad(n,t,e){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");i=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext<"u"&&n.constructor.name==="WebGL2RenderingContext",o=e.precision!==void 0?e.precision:"highp",l=r(o);l!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",l,"instead."),o=l);let c=a||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_TEXTURE_SIZE),x=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),v=n.getParameter(n.MAX_VERTEX_ATTRIBS),u=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),f=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),g=d>0,b=a||t.has("OES_texture_float"),I=g&&b,R=a?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:h,maxTextures:p,maxVertexTextures:d,maxTextureSize:m,maxCubemapSize:x,maxAttributes:v,maxVertexUniforms:u,maxVaryings:f,maxFragmentUniforms:M,vertexTextures:g,floatFragmentTextures:b,floatVertexTextures:I,maxSamples:R}}function _d(n){let t=this,e=null,i=0,s=!1,r=!1,a=new Ye,o=new Gt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,d){let m=p.length!==0||d||i!==0||s;return s=d,i=p.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,d){e=h(p,d,0)},this.setState=function(p,d,m){let x=p.clippingPlanes,v=p.clipIntersection,u=p.clipShadows,f=n.get(p);if(!s||x===null||x.length===0||r&&!u)r?h(null):c();else{let M=r?0:i,g=M*4,b=f.clippingState||null;l.value=b,b=h(x,d,g,m);for(let I=0;I!==g;++I)b[I]=e[I];f.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(p,d,m,x){let v=p!==null?p.length:0,u=null;if(v!==0){if(u=l.value,x!==!0||u===null){let f=m+v*4,M=d.matrixWorldInverse;o.getNormalMatrix(M),(u===null||u.length<f)&&(u=new Float32Array(f));for(let g=0,b=m;g!==v;++g,b+=4)a.copy(p[g]).applyMatrix4(M,o),a.normal.toArray(u,b),u[b+3]=a.constant}l.value=u,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,u}}function Md(n){let t=new WeakMap;function e(a,o){return o===Lr?a.mapping=vi:o===Dr&&(a.mapping=yi),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===Lr||o===Dr)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Hr(l.height);return c.fromEquirectangularTexture(n,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var qr=class extends Rs{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},pi=4,Va=[.125,.215,.35,.446,.526,.582],On=20,wr=new qr,Ua=new Nt,br=null,Tr=0,Cr=0,Bn=(1+Math.sqrt(5))/2,fi=1/Bn,Na=[new F(1,1,1),new F(-1,1,1),new F(1,1,-1),new F(-1,1,-1),new F(0,Bn,fi),new F(0,Bn,-fi),new F(fi,0,Bn),new F(-fi,0,Bn),new F(Bn,fi,0),new F(-Bn,fi,0)],Ls=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){br=this._renderer.getRenderTarget(),Tr=this._renderer.getActiveCubeFace(),Cr=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Oa(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fa(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(br,Tr,Cr),t.scissorTest=!1,us(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===vi||t.mapping===yi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),br=this._renderer.getRenderTarget(),Tr=this._renderer.getActiveCubeFace(),Cr=this._renderer.getActiveMipmapLevel();let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:me,minFilter:me,generateMipmaps:!1,type:Ui,format:Xe,colorSpace:wn,depthBuffer:!1},s=Ba(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ba(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Sd(r)),this._blurMaterial=Ed(r,t,e)}return s}_compileMaterial(t){let e=new jt(this._lodPlanes[0],t);this._renderer.compile(e,wr)}_sceneToCubeUV(t,e,i,s){let o=new Ee(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,p=h.autoClear,d=h.toneMapping;h.getClearColor(Ua),h.toneMapping=_n,h.autoClear=!1;let m=new bs({name:"PMREM.Background",side:Re,depthWrite:!1,depthTest:!1}),x=new jt(new Wn,m),v=!1,u=t.background;u?u.isColor&&(m.color.copy(u),t.background=null,v=!0):(m.color.copy(Ua),v=!0);for(let f=0;f<6;f++){let M=f%3;M===0?(o.up.set(0,l[f],0),o.lookAt(c[f],0,0)):M===1?(o.up.set(0,0,l[f]),o.lookAt(0,c[f],0)):(o.up.set(0,l[f],0),o.lookAt(0,0,c[f]));let g=this._cubeSize;us(s,M*g,f>2?g:0,g,g),h.setRenderTarget(s),v&&h.render(x,o),h.render(t,o)}x.geometry.dispose(),x.material.dispose(),h.toneMapping=d,h.autoClear=p,t.background=u}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===vi||t.mapping===yi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Oa()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Fa());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new jt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;us(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,wr)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Na[(s-1)%Na.length];this._blur(t,s-1,s,r,a)}e.autoClear=i}_blur(t,e,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,p=new jt(this._lodPlanes[s],c),d=c.uniforms,m=this._sizeLods[i]-1,x=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*On-1),v=r/x,u=isFinite(r)?1+Math.floor(h*v):On;u>On&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${u} samples when the maximum is set to ${On}`);let f=[],M=0;for(let C=0;C<On;++C){let D=C/v,E=Math.exp(-D*D/2);f.push(E),C===0?M+=E:C<u&&(M+=2*E)}for(let C=0;C<f.length;C++)f[C]=f[C]/M;d.envMap.value=t.texture,d.samples.value=u,d.weights.value=f,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:g}=this;d.dTheta.value=x,d.mipInt.value=g-i;let b=this._sizeLods[s],I=3*b*(s>g-pi?s-g+pi:0),R=4*(this._cubeSize-b);us(e,I,R,3*b,2*b),l.setRenderTarget(e),l.render(p,wr)}};function Sd(n){let t=[],e=[],i=[],s=n,r=n-pi+1+Va.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>n-pi?l=Va[a-n+pi-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),h=-c,p=1+c,d=[h,h,p,h,p,p,h,h,p,p,h,p],m=6,x=6,v=3,u=2,f=1,M=new Float32Array(v*x*m),g=new Float32Array(u*x*m),b=new Float32Array(f*x*m);for(let R=0;R<m;R++){let C=R%3*2/3-1,D=R>2?0:-1,E=[C,D,0,C+2/3,D,0,C+2/3,D+1,0,C,D,0,C+2/3,D+1,0,C,D+1,0];M.set(E,v*x*R),g.set(d,u*x*R);let y=[R,R,R,R,R,R];b.set(y,f*x*R)}let I=new $t;I.setAttribute("position",new Jt(M,v)),I.setAttribute("uv",new Jt(g,u)),I.setAttribute("faceIndex",new Jt(b,f)),t.push(I),s>pi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Ba(n,t,e){let i=new ln(n,t,e);return i.texture.mapping=Bs,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function us(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Ed(n,t,e){let i=new Float32Array(On),s=new F(0,1,0);return new re({name:"SphericalGaussianBlur",defines:{n:On,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:yo(),fragmentShader:`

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
		`,blending:yn,depthTest:!1,depthWrite:!1})}function Fa(){return new re({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:yo(),fragmentShader:`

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
	`}function wd(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===Lr||l===Dr,h=l===vi||l===yi;if(c||h)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let p=t.get(o);return e===null&&(e=new Ls(n)),p=c?e.fromEquirectangular(o,p):e.fromCubemap(o,p),t.set(o,p),p.texture}else{if(t.has(o))return t.get(o).texture;{let p=o.image;if(c&&p&&p.height>0||h&&p&&s(p)){e===null&&(e=new Ls(n));let d=c?e.fromEquirectangular(o):e.fromCubemap(o);return t.set(o,d),o.addEventListener("dispose",r),d.texture}else return null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function bd(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(i){i.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(i){let s=e(i);return s===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Td(n,t,e,i){let s={},r=new WeakMap;function a(p){let d=p.target;d.index!==null&&t.remove(d.index);for(let x in d.attributes)t.remove(d.attributes[x]);for(let x in d.morphAttributes){let v=d.morphAttributes[x];for(let u=0,f=v.length;u<f;u++)t.remove(v[u])}d.removeEventListener("dispose",a),delete s[d.id];let m=r.get(d);m&&(t.remove(m),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(p,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function l(p){let d=p.attributes;for(let x in d)t.update(d[x],n.ARRAY_BUFFER);let m=p.morphAttributes;for(let x in m){let v=m[x];for(let u=0,f=v.length;u<f;u++)t.update(v[u],n.ARRAY_BUFFER)}}function c(p){let d=[],m=p.index,x=p.attributes.position,v=0;if(m!==null){let M=m.array;v=m.version;for(let g=0,b=M.length;g<b;g+=3){let I=M[g+0],R=M[g+1],C=M[g+2];d.push(I,R,R,C,C,I)}}else if(x!==void 0){let M=x.array;v=x.version;for(let g=0,b=M.length/3-1;g<b;g+=3){let I=g+0,R=g+1,C=g+2;d.push(I,R,R,C,C,I)}}else return;let u=new(gl(d)?Cs:Ts)(d,1);u.version=v;let f=r.get(p);f&&t.remove(f),r.set(p,u)}function h(p){let d=r.get(p);if(d){let m=p.index;m!==null&&d.version<m.version&&c(p)}else c(p);return r.get(p)}return{get:o,update:l,getWireframeAttribute:h}}function Cd(n,t,e,i){let s=i.isWebGL2,r;function a(m){r=m}let o,l;function c(m){o=m.type,l=m.bytesPerElement}function h(m,x){n.drawElements(r,x,o,m*l),e.update(x,r,1)}function p(m,x,v){if(v===0)return;let u,f;if(s)u=n,f="drawElementsInstanced";else if(u=t.get("ANGLE_instanced_arrays"),f="drawElementsInstancedANGLE",u===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}u[f](r,x,o,m*l,v),e.update(x,r,v)}function d(m,x,v){if(v===0)return;let u=t.get("WEBGL_multi_draw");if(u===null)for(let f=0;f<v;f++)this.render(m[f]/l,x[f]);else{u.multiDrawElementsWEBGL(r,x,0,o,m,0,v);let f=0;for(let M=0;M<v;M++)f+=x[M];e.update(f,r,1)}}this.setMode=a,this.setIndex=c,this.render=h,this.renderInstances=p,this.renderMultiDraw=d}function Rd(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Pd(n,t){return n[0]-t[0]}function Id(n,t){return Math.abs(t[1])-Math.abs(n[1])}function Ld(n,t,e){let i={},s=new Float32Array(8),r=new WeakMap,a=new xe,o=[];for(let c=0;c<8;c++)o[c]=[c,0];function l(c,h,p){let d=c.morphTargetInfluences;if(t.isWebGL2===!0){let m=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,x=m!==void 0?m.length:0,v=r.get(h);if(v===void 0||v.count!==x){let X=function(){y.dispose(),r.delete(h),h.removeEventListener("dispose",X)};v!==void 0&&v.texture.dispose();let u=h.morphAttributes.position!==void 0,f=h.morphAttributes.normal!==void 0,M=h.morphAttributes.color!==void 0,g=h.morphAttributes.position||[],b=h.morphAttributes.normal||[],I=h.morphAttributes.color||[],R=0;u===!0&&(R=1),f===!0&&(R=2),M===!0&&(R=3);let C=h.attributes.position.count*R,D=1;C>t.maxTextureSize&&(D=Math.ceil(C/t.maxTextureSize),C=t.maxTextureSize);let E=new Float32Array(C*D*4*x),y=new ws(E,C,D,x);y.type=on,y.needsUpdate=!0;let A=R*4;for(let P=0;P<x;P++){let S=g[P],B=b[P],U=I[P],V=C*D*4*P;for(let k=0;k<S.count;k++){let O=k*A;u===!0&&(a.fromBufferAttribute(S,k),E[V+O+0]=a.x,E[V+O+1]=a.y,E[V+O+2]=a.z,E[V+O+3]=0),f===!0&&(a.fromBufferAttribute(B,k),E[V+O+4]=a.x,E[V+O+5]=a.y,E[V+O+6]=a.z,E[V+O+7]=0),M===!0&&(a.fromBufferAttribute(U,k),E[V+O+8]=a.x,E[V+O+9]=a.y,E[V+O+10]=a.z,E[V+O+11]=U.itemSize===4?a.w:1)}}v={count:x,texture:y,size:new Ot(C,D)},r.set(h,v),h.addEventListener("dispose",X)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)p.getUniforms().setValue(n,"morphTexture",c.morphTexture,e);else{let u=0;for(let M=0;M<d.length;M++)u+=d[M];let f=h.morphTargetsRelative?1:1-u;p.getUniforms().setValue(n,"morphTargetBaseInfluence",f),p.getUniforms().setValue(n,"morphTargetInfluences",d)}p.getUniforms().setValue(n,"morphTargetsTexture",v.texture,e),p.getUniforms().setValue(n,"morphTargetsTextureSize",v.size)}else{let m=d===void 0?0:d.length,x=i[h.id];if(x===void 0||x.length!==m){x=[];for(let g=0;g<m;g++)x[g]=[g,0];i[h.id]=x}for(let g=0;g<m;g++){let b=x[g];b[0]=g,b[1]=d[g]}x.sort(Id);for(let g=0;g<8;g++)g<m&&x[g][1]?(o[g][0]=x[g][0],o[g][1]=x[g][1]):(o[g][0]=Number.MAX_SAFE_INTEGER,o[g][1]=0);o.sort(Pd);let v=h.morphAttributes.position,u=h.morphAttributes.normal,f=0;for(let g=0;g<8;g++){let b=o[g],I=b[0],R=b[1];I!==Number.MAX_SAFE_INTEGER&&R?(v&&h.getAttribute("morphTarget"+g)!==v[I]&&h.setAttribute("morphTarget"+g,v[I]),u&&h.getAttribute("morphNormal"+g)!==u[I]&&h.setAttribute("morphNormal"+g,u[I]),s[g]=R,f+=R):(v&&h.hasAttribute("morphTarget"+g)===!0&&h.deleteAttribute("morphTarget"+g),u&&h.hasAttribute("morphNormal"+g)===!0&&h.deleteAttribute("morphNormal"+g),s[g]=0)}let M=h.morphTargetsRelative?1:1-f;p.getUniforms().setValue(n,"morphTargetBaseInfluence",M),p.getUniforms().setValue(n,"morphTargetInfluences",s)}}return{update:l}}function Dd(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,p=t.get(l,h);if(s.get(p)!==c&&(t.update(p),s.set(p,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return p}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var Ds=class extends Pe{constructor(t,e,i,s,r,a,o,l,c,h){if(h=h!==void 0?h:Hn,h!==Hn&&h!==Ai)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Hn&&(i=xn),i===void 0&&h===Ai&&(i=kn),super(null,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Se,this.minFilter=l!==void 0?l:Se,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Al=new Pe,_l=new Ds(1,1);_l.compareFunction=ml;var Ml=new ws,Sl=new zr,El=new Ps,za=[],ka=[],Ha=new Float32Array(16),qa=new Float32Array(9),Ga=new Float32Array(4);function Ei(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=za[s];if(r===void 0&&(r=new Float32Array(s),za[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function ue(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function fe(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Os(n,t){let e=ka[t];e===void 0&&(e=new Int32Array(t),ka[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Vd(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Ud(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ue(e,t))return;n.uniform2fv(this.addr,t),fe(e,t)}}function Nd(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ue(e,t))return;n.uniform3fv(this.addr,t),fe(e,t)}}function Bd(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ue(e,t))return;n.uniform4fv(this.addr,t),fe(e,t)}}function Fd(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ue(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),fe(e,t)}else{if(ue(e,i))return;Ga.set(i),n.uniformMatrix2fv(this.addr,!1,Ga),fe(e,i)}}function Od(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ue(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),fe(e,t)}else{if(ue(e,i))return;qa.set(i),n.uniformMatrix3fv(this.addr,!1,qa),fe(e,i)}}function zd(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ue(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),fe(e,t)}else{if(ue(e,i))return;Ha.set(i),n.uniformMatrix4fv(this.addr,!1,Ha),fe(e,i)}}function kd(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Hd(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ue(e,t))return;n.uniform2iv(this.addr,t),fe(e,t)}}function qd(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ue(e,t))return;n.uniform3iv(this.addr,t),fe(e,t)}}function Gd(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ue(e,t))return;n.uniform4iv(this.addr,t),fe(e,t)}}function Wd(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Yd(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ue(e,t))return;n.uniform2uiv(this.addr,t),fe(e,t)}}function Xd(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ue(e,t))return;n.uniform3uiv(this.addr,t),fe(e,t)}}function Qd(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ue(e,t))return;n.uniform4uiv(this.addr,t),fe(e,t)}}function Jd(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r=this.type===n.SAMPLER_2D_SHADOW?_l:Al;e.setTexture2D(t||r,s)}function Zd(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Sl,s)}function Kd(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||El,s)}function jd(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Ml,s)}function $d(n){switch(n){case 5126:return Vd;case 35664:return Ud;case 35665:return Nd;case 35666:return Bd;case 35674:return Fd;case 35675:return Od;case 35676:return zd;case 5124:case 35670:return kd;case 35667:case 35671:return Hd;case 35668:case 35672:return qd;case 35669:case 35673:return Gd;case 5125:return Wd;case 36294:return Yd;case 36295:return Xd;case 36296:return Qd;case 35678:case 36198:case 36298:case 36306:case 35682:return Jd;case 35679:case 36299:case 36307:return Zd;case 35680:case 36300:case 36308:case 36293:return Kd;case 36289:case 36303:case 36311:case 36292:return jd}}function tp(n,t){n.uniform1fv(this.addr,t)}function ep(n,t){let e=Ei(t,this.size,2);n.uniform2fv(this.addr,e)}function np(n,t){let e=Ei(t,this.size,3);n.uniform3fv(this.addr,e)}function ip(n,t){let e=Ei(t,this.size,4);n.uniform4fv(this.addr,e)}function sp(n,t){let e=Ei(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function rp(n,t){let e=Ei(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function op(n,t){let e=Ei(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function ap(n,t){n.uniform1iv(this.addr,t)}function lp(n,t){n.uniform2iv(this.addr,t)}function cp(n,t){n.uniform3iv(this.addr,t)}function hp(n,t){n.uniform4iv(this.addr,t)}function up(n,t){n.uniform1uiv(this.addr,t)}function fp(n,t){n.uniform2uiv(this.addr,t)}function dp(n,t){n.uniform3uiv(this.addr,t)}function pp(n,t){n.uniform4uiv(this.addr,t)}function mp(n,t,e){let i=this.cache,s=t.length,r=Os(e,s);ue(i,r)||(n.uniform1iv(this.addr,r),fe(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Al,r[a])}function gp(n,t,e){let i=this.cache,s=t.length,r=Os(e,s);ue(i,r)||(n.uniform1iv(this.addr,r),fe(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Sl,r[a])}function xp(n,t,e){let i=this.cache,s=t.length,r=Os(e,s);ue(i,r)||(n.uniform1iv(this.addr,r),fe(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||El,r[a])}function vp(n,t,e){let i=this.cache,s=t.length,r=Os(e,s);ue(i,r)||(n.uniform1iv(this.addr,r),fe(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Ml,r[a])}function yp(n){switch(n){case 5126:return tp;case 35664:return ep;case 35665:return np;case 35666:return ip;case 35674:return sp;case 35675:return rp;case 35676:return op;case 5124:case 35670:return ap;case 35667:case 35671:return lp;case 35668:case 35672:return cp;case 35669:case 35673:return hp;case 5125:return up;case 36294:return fp;case 36295:return dp;case 36296:return pp;case 35678:case 36198:case 36298:case 36306:case 35682:return mp;case 35679:case 36299:case 36307:return gp;case 35680:case 36300:case 36308:case 36293:return xp;case 36289:case 36303:case 36311:case 36292:return vp}}var Gr=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=$d(e.type)}},Wr=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=yp(e.type)}},Yr=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},Rr=/(\w+)(\])?(\[|\.)?/g;function Wa(n,t){n.seq.push(t),n.map[t.id]=t}function Ap(n,t,e){let i=n.name,s=i.length;for(Rr.lastIndex=0;;){let r=Rr.exec(i),a=Rr.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Wa(e,c===void 0?new Gr(o,n,t):new Wr(o,n,t));break}else{let p=e.map[o];p===void 0&&(p=new Yr(o),Wa(e,p)),e=p}}}var xi=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Ap(r,a,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function Ya(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var _p=37297,Mp=0;function Sp(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}function Ep(n){let t=Kt.getPrimaries(Kt.workingColorSpace),e=Kt.getPrimaries(n),i;switch(t===e?i="":t===As&&e===ys?i="LinearDisplayP3ToLinearSRGB":t===ys&&e===As&&(i="LinearSRGBToLinearDisplayP3"),n){case wn:case Fs:return[i,"LinearTransferOETF"];case Fe:case vo:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function Xa(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Sp(n.getShaderSource(t),a)}else return s}function wp(n,t){let e=Ep(t);return`vec4 ${n}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function bp(n,t){let e;switch(t){case Oc:e="Linear";break;case zc:e="Reinhard";break;case kc:e="OptimizedCineon";break;case Hc:e="ACESFilmic";break;case Gc:e="AgX";break;case Wc:e="Neutral";break;case qc:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function Tp(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.alphaToCoverage||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(mi).join(`
`)}function Cp(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(mi).join(`
`)}function Rp(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Pp(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function mi(n){return n!==""}function Qa(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ja(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ip=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xr(n){return n.replace(Ip,Dp)}var Lp=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function Dp(n,t){let e=qt[t];if(e===void 0){let i=Lp.get(t);if(i!==void 0)e=qt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Xr(e)}var Vp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Za(n){return n.replace(Vp,Up)}function Up(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ka(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function Np(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===rl?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===dc?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===rn&&(t="SHADOWMAP_TYPE_VSM"),t}function Bp(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case vi:case yi:t="ENVMAP_TYPE_CUBE";break;case Bs:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Fp(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case yi:t="ENVMAP_MODE_REFRACTION";break}return t}function Op(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case ol:t="ENVMAP_BLENDING_MULTIPLY";break;case Bc:t="ENVMAP_BLENDING_MIX";break;case Fc:t="ENVMAP_BLENDING_ADD";break}return t}function zp(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:i,maxMip:e}}function kp(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Np(e),c=Bp(e),h=Fp(e),p=Op(e),d=zp(e),m=e.isWebGL2?"":Tp(e),x=Cp(e),v=Rp(r),u=s.createProgram(),f,M,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(mi).join(`
`),f.length>0&&(f+=`
`),M=[m,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(mi).join(`
`),M.length>0&&(M+=`
`)):(f=[Ka(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(mi).join(`
`),M=[m,Ka(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+p:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==_n?"#define TONE_MAPPING":"",e.toneMapping!==_n?qt.tonemapping_pars_fragment:"",e.toneMapping!==_n?bp("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",qt.colorspace_pars_fragment,wp("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(mi).join(`
`)),a=Xr(a),a=Qa(a,e),a=Ja(a,e),o=Xr(o),o=Qa(o,e),o=Ja(o,e),a=Za(a),o=Za(o),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,f=[x,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,M=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===pa?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===pa?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+M);let b=g+f+a,I=g+M+o,R=Ya(s,s.VERTEX_SHADER,b),C=Ya(s,s.FRAGMENT_SHADER,I);s.attachShader(u,R),s.attachShader(u,C),e.index0AttributeName!==void 0?s.bindAttribLocation(u,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(u,0,"position"),s.linkProgram(u);function D(X){if(n.debug.checkShaderErrors){let P=s.getProgramInfoLog(u).trim(),S=s.getShaderInfoLog(R).trim(),B=s.getShaderInfoLog(C).trim(),U=!0,V=!0;if(s.getProgramParameter(u,s.LINK_STATUS)===!1)if(U=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,u,R,C);else{let k=Xa(s,R,"vertex"),O=Xa(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(u,s.VALIDATE_STATUS)+`

Material Name: `+X.name+`
Material Type: `+X.type+`

Program Info Log: `+P+`
`+k+`
`+O)}else P!==""?console.warn("THREE.WebGLProgram: Program Info Log:",P):(S===""||B==="")&&(V=!1);V&&(X.diagnostics={runnable:U,programLog:P,vertexShader:{log:S,prefix:f},fragmentShader:{log:B,prefix:M}})}s.deleteShader(R),s.deleteShader(C),E=new xi(s,u),y=Pp(s,u)}let E;this.getUniforms=function(){return E===void 0&&D(this),E};let y;this.getAttributes=function(){return y===void 0&&D(this),y};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(u,_p)),A},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(u),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Mp++,this.cacheKey=t,this.usedTimes=1,this.program=u,this.vertexShader=R,this.fragmentShader=C,this}var Hp=0,Qr=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Jr(t),e.set(t,i)),i}},Jr=class{constructor(t){this.id=Hp++,this.code=t,this.usedTimes=0}};function qp(n,t,e,i,s,r,a){let o=new Bi,l=new Qr,c=new Set,h=[],p=s.isWebGL2,d=s.logarithmicDepthBuffer,m=s.vertexTextures,x=s.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(y){return c.add(y),y===0?"uv":`uv${y}`}function f(y,A,X,P,S){let B=P.fog,U=S.geometry,V=y.isMeshStandardMaterial?P.environment:null,k=(y.isMeshStandardMaterial?e:t).get(y.envMap||V),O=k&&k.mapping===Bs?k.image.height:null,$=v[y.type];y.precision!==null&&(x=s.getMaxPrecision(y.precision),x!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",x,"instead."));let st=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,rt=st!==void 0?st.length:0,dt=0;U.morphAttributes.position!==void 0&&(dt=1),U.morphAttributes.normal!==void 0&&(dt=2),U.morphAttributes.color!==void 0&&(dt=3);let q,G,et,pt;if($){let Xt=Je[$];q=Xt.vertexShader,G=Xt.fragmentShader}else q=y.vertexShader,G=y.fragmentShader,l.update(y),et=l.getVertexShaderID(y),pt=l.getFragmentShaderID(y);let xt=n.getRenderTarget(),ht=S.isInstancedMesh===!0,It=S.isBatchedMesh===!0,wt=!!y.map,z=!!y.matcap,at=!!k,tt=!!y.aoMap,it=!!y.lightMap,nt=!!y.bumpMap,St=!!y.normalMap,mt=!!y.displacementMap,Mt=!!y.emissiveMap,Bt=!!y.metalnessMap,T=!!y.roughnessMap,_=y.anisotropy>0,L=y.clearcoat>0,H=y.iridescence>0,Y=y.sheen>0,Q=y.transmission>0,ft=_&&!!y.anisotropyMap,_t=L&&!!y.clearcoatMap,ot=L&&!!y.clearcoatNormalMap,ut=L&&!!y.clearcoatRoughnessMap,Rt=H&&!!y.iridescenceMap,lt=H&&!!y.iridescenceThicknessMap,Yt=Y&&!!y.sheenColorMap,vt=Y&&!!y.sheenRoughnessMap,Et=!!y.specularMap,bt=!!y.specularColorMap,Ct=!!y.specularIntensityMap,zt=Q&&!!y.transmissionMap,Vt=Q&&!!y.thicknessMap,Qt=!!y.gradientMap,N=!!y.alphaMap,yt=y.alphaTest>0,Z=!!y.alphaHash,gt=!!y.extensions,ct=_n;y.toneMapped&&(xt===null||xt.isXRRenderTarget===!0)&&(ct=n.toneMapping);let Pt={isWebGL2:p,shaderID:$,shaderType:y.type,shaderName:y.name,vertexShader:q,fragmentShader:G,defines:y.defines,customVertexShaderID:et,customFragmentShaderID:pt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:x,batching:It,instancing:ht,instancingColor:ht&&S.instanceColor!==null,instancingMorph:ht&&S.morphTexture!==null,supportsVertexTextures:m,outputColorSpace:xt===null?n.outputColorSpace:xt.isXRRenderTarget===!0?xt.texture.colorSpace:wn,alphaToCoverage:!!y.alphaToCoverage,map:wt,matcap:z,envMap:at,envMapMode:at&&k.mapping,envMapCubeUVHeight:O,aoMap:tt,lightMap:it,bumpMap:nt,normalMap:St,displacementMap:m&&mt,emissiveMap:Mt,normalMapObjectSpace:St&&y.normalMapType===ih,normalMapTangentSpace:St&&y.normalMapType===nh,metalnessMap:Bt,roughnessMap:T,anisotropy:_,anisotropyMap:ft,clearcoat:L,clearcoatMap:_t,clearcoatNormalMap:ot,clearcoatRoughnessMap:ut,iridescence:H,iridescenceMap:Rt,iridescenceThicknessMap:lt,sheen:Y,sheenColorMap:Yt,sheenRoughnessMap:vt,specularMap:Et,specularColorMap:bt,specularIntensityMap:Ct,transmission:Q,transmissionMap:zt,thicknessMap:Vt,gradientMap:Qt,opaque:y.transparent===!1&&y.blending===An&&y.alphaToCoverage===!1,alphaMap:N,alphaTest:yt,alphaHash:Z,combine:y.combine,mapUv:wt&&u(y.map.channel),aoMapUv:tt&&u(y.aoMap.channel),lightMapUv:it&&u(y.lightMap.channel),bumpMapUv:nt&&u(y.bumpMap.channel),normalMapUv:St&&u(y.normalMap.channel),displacementMapUv:mt&&u(y.displacementMap.channel),emissiveMapUv:Mt&&u(y.emissiveMap.channel),metalnessMapUv:Bt&&u(y.metalnessMap.channel),roughnessMapUv:T&&u(y.roughnessMap.channel),anisotropyMapUv:ft&&u(y.anisotropyMap.channel),clearcoatMapUv:_t&&u(y.clearcoatMap.channel),clearcoatNormalMapUv:ot&&u(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ut&&u(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Rt&&u(y.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&u(y.iridescenceThicknessMap.channel),sheenColorMapUv:Yt&&u(y.sheenColorMap.channel),sheenRoughnessMapUv:vt&&u(y.sheenRoughnessMap.channel),specularMapUv:Et&&u(y.specularMap.channel),specularColorMapUv:bt&&u(y.specularColorMap.channel),specularIntensityMapUv:Ct&&u(y.specularIntensityMap.channel),transmissionMapUv:zt&&u(y.transmissionMap.channel),thicknessMapUv:Vt&&u(y.thicknessMap.channel),alphaMapUv:N&&u(y.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(St||_),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:S.isPoints===!0&&!!U.attributes.uv&&(wt||N),fog:!!B,useFog:y.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,skinning:S.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:rt,morphTextureStride:dt,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&X.length>0,shadowMapType:n.shadowMap.type,toneMapping:ct,useLegacyLights:n._useLegacyLights,decodeVideoTexture:wt&&y.map.isVideoTexture===!0&&Kt.getTransfer(y.map.colorSpace)===ee,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===ge,flipSided:y.side===Re,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionDerivatives:gt&&y.extensions.derivatives===!0,extensionFragDepth:gt&&y.extensions.fragDepth===!0,extensionDrawBuffers:gt&&y.extensions.drawBuffers===!0,extensionShaderTextureLOD:gt&&y.extensions.shaderTextureLOD===!0,extensionClipCullDistance:gt&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:gt&&y.extensions.multiDraw===!0&&i.has("WEBGL_multi_draw"),rendererExtensionFragDepth:p||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:p||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:p||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Pt.vertexUv1s=c.has(1),Pt.vertexUv2s=c.has(2),Pt.vertexUv3s=c.has(3),c.clear(),Pt}function M(y){let A=[];if(y.shaderID?A.push(y.shaderID):(A.push(y.customVertexShaderID),A.push(y.customFragmentShaderID)),y.defines!==void 0)for(let X in y.defines)A.push(X),A.push(y.defines[X]);return y.isRawShaderMaterial===!1&&(g(A,y),b(A,y),A.push(n.outputColorSpace)),A.push(y.customProgramCacheKey),A.join()}function g(y,A){y.push(A.precision),y.push(A.outputColorSpace),y.push(A.envMapMode),y.push(A.envMapCubeUVHeight),y.push(A.mapUv),y.push(A.alphaMapUv),y.push(A.lightMapUv),y.push(A.aoMapUv),y.push(A.bumpMapUv),y.push(A.normalMapUv),y.push(A.displacementMapUv),y.push(A.emissiveMapUv),y.push(A.metalnessMapUv),y.push(A.roughnessMapUv),y.push(A.anisotropyMapUv),y.push(A.clearcoatMapUv),y.push(A.clearcoatNormalMapUv),y.push(A.clearcoatRoughnessMapUv),y.push(A.iridescenceMapUv),y.push(A.iridescenceThicknessMapUv),y.push(A.sheenColorMapUv),y.push(A.sheenRoughnessMapUv),y.push(A.specularMapUv),y.push(A.specularColorMapUv),y.push(A.specularIntensityMapUv),y.push(A.transmissionMapUv),y.push(A.thicknessMapUv),y.push(A.combine),y.push(A.fogExp2),y.push(A.sizeAttenuation),y.push(A.morphTargetsCount),y.push(A.morphAttributeCount),y.push(A.numDirLights),y.push(A.numPointLights),y.push(A.numSpotLights),y.push(A.numSpotLightMaps),y.push(A.numHemiLights),y.push(A.numRectAreaLights),y.push(A.numDirLightShadows),y.push(A.numPointLightShadows),y.push(A.numSpotLightShadows),y.push(A.numSpotLightShadowsWithMaps),y.push(A.numLightProbes),y.push(A.shadowMapType),y.push(A.toneMapping),y.push(A.numClippingPlanes),y.push(A.numClipIntersection),y.push(A.depthPacking)}function b(y,A){o.disableAll(),A.isWebGL2&&o.enable(0),A.supportsVertexTextures&&o.enable(1),A.instancing&&o.enable(2),A.instancingColor&&o.enable(3),A.instancingMorph&&o.enable(4),A.matcap&&o.enable(5),A.envMap&&o.enable(6),A.normalMapObjectSpace&&o.enable(7),A.normalMapTangentSpace&&o.enable(8),A.clearcoat&&o.enable(9),A.iridescence&&o.enable(10),A.alphaTest&&o.enable(11),A.vertexColors&&o.enable(12),A.vertexAlphas&&o.enable(13),A.vertexUv1s&&o.enable(14),A.vertexUv2s&&o.enable(15),A.vertexUv3s&&o.enable(16),A.vertexTangents&&o.enable(17),A.anisotropy&&o.enable(18),A.alphaHash&&o.enable(19),A.batching&&o.enable(20),y.push(o.mask),o.disableAll(),A.fog&&o.enable(0),A.useFog&&o.enable(1),A.flatShading&&o.enable(2),A.logarithmicDepthBuffer&&o.enable(3),A.skinning&&o.enable(4),A.morphTargets&&o.enable(5),A.morphNormals&&o.enable(6),A.morphColors&&o.enable(7),A.premultipliedAlpha&&o.enable(8),A.shadowMapEnabled&&o.enable(9),A.useLegacyLights&&o.enable(10),A.doubleSided&&o.enable(11),A.flipSided&&o.enable(12),A.useDepthPacking&&o.enable(13),A.dithering&&o.enable(14),A.transmission&&o.enable(15),A.sheen&&o.enable(16),A.opaque&&o.enable(17),A.pointsUvs&&o.enable(18),A.decodeVideoTexture&&o.enable(19),A.alphaToCoverage&&o.enable(20),y.push(o.mask)}function I(y){let A=v[y.type],X;if(A){let P=Je[A];X=Rh.clone(P.uniforms)}else X=y.uniforms;return X}function R(y,A){let X;for(let P=0,S=h.length;P<S;P++){let B=h[P];if(B.cacheKey===A){X=B,++X.usedTimes;break}}return X===void 0&&(X=new kp(n,A,y,r),h.push(X)),X}function C(y){if(--y.usedTimes===0){let A=h.indexOf(y);h[A]=h[h.length-1],h.pop(),y.destroy()}}function D(y){l.remove(y)}function E(){l.dispose()}return{getParameters:f,getProgramCacheKey:M,getUniforms:I,acquireProgram:R,releaseProgram:C,releaseShaderCache:D,programs:h,dispose:E}}function Gp(){let n=new WeakMap;function t(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function e(r){n.delete(r)}function i(r,a,o){n.get(r)[a]=o}function s(){n=new WeakMap}return{get:t,remove:e,update:i,dispose:s}}function Wp(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function ja(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function $a(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(p,d,m,x,v,u){let f=n[t];return f===void 0?(f={id:p.id,object:p,geometry:d,material:m,groupOrder:x,renderOrder:p.renderOrder,z:v,group:u},n[t]=f):(f.id=p.id,f.object=p,f.geometry=d,f.material=m,f.groupOrder=x,f.renderOrder=p.renderOrder,f.z=v,f.group=u),t++,f}function o(p,d,m,x,v,u){let f=a(p,d,m,x,v,u);m.transmission>0?i.push(f):m.transparent===!0?s.push(f):e.push(f)}function l(p,d,m,x,v,u){let f=a(p,d,m,x,v,u);m.transmission>0?i.unshift(f):m.transparent===!0?s.unshift(f):e.unshift(f)}function c(p,d){e.length>1&&e.sort(p||Wp),i.length>1&&i.sort(d||ja),s.length>1&&s.sort(d||ja)}function h(){for(let p=t,d=n.length;p<d;p++){let m=n[p];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function Yp(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new $a,n.set(i,[a])):s>=r.length?(a=new $a,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function Xp(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new F,color:new Nt};break;case"SpotLight":e={position:new F,direction:new F,color:new Nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new Nt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new Nt,groundColor:new Nt};break;case"RectAreaLight":e={color:new Nt,position:new F,halfWidth:new F,halfHeight:new F};break}return n[t.id]=e,e}}}function Qp(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Jp=0;function Zp(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Kp(n,t){let e=new Xp,i=Qp(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new F);let r=new F,a=new he,o=new he;function l(h,p){let d=0,m=0,x=0;for(let X=0;X<9;X++)s.probe[X].set(0,0,0);let v=0,u=0,f=0,M=0,g=0,b=0,I=0,R=0,C=0,D=0,E=0;h.sort(Zp);let y=p===!0?Math.PI:1;for(let X=0,P=h.length;X<P;X++){let S=h[X],B=S.color,U=S.intensity,V=S.distance,k=S.shadow&&S.shadow.map?S.shadow.map.texture:null;if(S.isAmbientLight)d+=B.r*U*y,m+=B.g*U*y,x+=B.b*U*y;else if(S.isLightProbe){for(let O=0;O<9;O++)s.probe[O].addScaledVector(S.sh.coefficients[O],U);E++}else if(S.isDirectionalLight){let O=e.get(S);if(O.color.copy(S.color).multiplyScalar(S.intensity*y),S.castShadow){let $=S.shadow,st=i.get(S);st.shadowBias=$.bias,st.shadowNormalBias=$.normalBias,st.shadowRadius=$.radius,st.shadowMapSize=$.mapSize,s.directionalShadow[v]=st,s.directionalShadowMap[v]=k,s.directionalShadowMatrix[v]=S.shadow.matrix,b++}s.directional[v]=O,v++}else if(S.isSpotLight){let O=e.get(S);O.position.setFromMatrixPosition(S.matrixWorld),O.color.copy(B).multiplyScalar(U*y),O.distance=V,O.coneCos=Math.cos(S.angle),O.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),O.decay=S.decay,s.spot[f]=O;let $=S.shadow;if(S.map&&(s.spotLightMap[C]=S.map,C++,$.updateMatrices(S),S.castShadow&&D++),s.spotLightMatrix[f]=$.matrix,S.castShadow){let st=i.get(S);st.shadowBias=$.bias,st.shadowNormalBias=$.normalBias,st.shadowRadius=$.radius,st.shadowMapSize=$.mapSize,s.spotShadow[f]=st,s.spotShadowMap[f]=k,R++}f++}else if(S.isRectAreaLight){let O=e.get(S);O.color.copy(B).multiplyScalar(U),O.halfWidth.set(S.width*.5,0,0),O.halfHeight.set(0,S.height*.5,0),s.rectArea[M]=O,M++}else if(S.isPointLight){let O=e.get(S);if(O.color.copy(S.color).multiplyScalar(S.intensity*y),O.distance=S.distance,O.decay=S.decay,S.castShadow){let $=S.shadow,st=i.get(S);st.shadowBias=$.bias,st.shadowNormalBias=$.normalBias,st.shadowRadius=$.radius,st.shadowMapSize=$.mapSize,st.shadowCameraNear=$.camera.near,st.shadowCameraFar=$.camera.far,s.pointShadow[u]=st,s.pointShadowMap[u]=k,s.pointShadowMatrix[u]=S.shadow.matrix,I++}s.point[u]=O,u++}else if(S.isHemisphereLight){let O=e.get(S);O.skyColor.copy(S.color).multiplyScalar(U*y),O.groundColor.copy(S.groundColor).multiplyScalar(U*y),s.hemi[g]=O,g++}}M>0&&(t.isWebGL2?n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=At.LTC_FLOAT_1,s.rectAreaLTC2=At.LTC_FLOAT_2):(s.rectAreaLTC1=At.LTC_HALF_1,s.rectAreaLTC2=At.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=At.LTC_FLOAT_1,s.rectAreaLTC2=At.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=At.LTC_HALF_1,s.rectAreaLTC2=At.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=d,s.ambient[1]=m,s.ambient[2]=x;let A=s.hash;(A.directionalLength!==v||A.pointLength!==u||A.spotLength!==f||A.rectAreaLength!==M||A.hemiLength!==g||A.numDirectionalShadows!==b||A.numPointShadows!==I||A.numSpotShadows!==R||A.numSpotMaps!==C||A.numLightProbes!==E)&&(s.directional.length=v,s.spot.length=f,s.rectArea.length=M,s.point.length=u,s.hemi.length=g,s.directionalShadow.length=b,s.directionalShadowMap.length=b,s.pointShadow.length=I,s.pointShadowMap.length=I,s.spotShadow.length=R,s.spotShadowMap.length=R,s.directionalShadowMatrix.length=b,s.pointShadowMatrix.length=I,s.spotLightMatrix.length=R+C-D,s.spotLightMap.length=C,s.numSpotLightShadowsWithMaps=D,s.numLightProbes=E,A.directionalLength=v,A.pointLength=u,A.spotLength=f,A.rectAreaLength=M,A.hemiLength=g,A.numDirectionalShadows=b,A.numPointShadows=I,A.numSpotShadows=R,A.numSpotMaps=C,A.numLightProbes=E,s.version=Jp++)}function c(h,p){let d=0,m=0,x=0,v=0,u=0,f=p.matrixWorldInverse;for(let M=0,g=h.length;M<g;M++){let b=h[M];if(b.isDirectionalLight){let I=s.directional[d];I.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),I.direction.sub(r),I.direction.transformDirection(f),d++}else if(b.isSpotLight){let I=s.spot[x];I.position.setFromMatrixPosition(b.matrixWorld),I.position.applyMatrix4(f),I.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),I.direction.sub(r),I.direction.transformDirection(f),x++}else if(b.isRectAreaLight){let I=s.rectArea[v];I.position.setFromMatrixPosition(b.matrixWorld),I.position.applyMatrix4(f),o.identity(),a.copy(b.matrixWorld),a.premultiply(f),o.extractRotation(a),I.halfWidth.set(b.width*.5,0,0),I.halfHeight.set(0,b.height*.5,0),I.halfWidth.applyMatrix4(o),I.halfHeight.applyMatrix4(o),v++}else if(b.isPointLight){let I=s.point[m];I.position.setFromMatrixPosition(b.matrixWorld),I.position.applyMatrix4(f),m++}else if(b.isHemisphereLight){let I=s.hemi[u];I.direction.setFromMatrixPosition(b.matrixWorld),I.direction.transformDirection(f),u++}}}return{setup:l,setupView:c,state:s}}function tl(n,t){let e=new Kp(n,t),i=[],s=[];function r(){i.length=0,s.length=0}function a(p){i.push(p)}function o(p){s.push(p)}function l(p){e.setup(i,p)}function c(p){e.setupView(i,p)}return{init:r,state:{lightsArray:i,shadowsArray:s,lights:e},setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function jp(n,t){let e=new WeakMap;function i(r,a=0){let o=e.get(r),l;return o===void 0?(l=new tl(n,t),e.set(r,[l])):a>=o.length?(l=new tl(n,t),o.push(l)):l=o[a],l}function s(){e=new WeakMap}return{get:i,dispose:s}}var Zr=class extends Gn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=th,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Kr=class extends Gn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},$p=`void main() {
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
}`;function em(n,t,e){let i=new Is,s=new Ot,r=new Ot,a=new xe,o=new Zr({depthPacking:eh}),l=new Kr,c={},h=e.maxTextureSize,p={[Ke]:Re,[Re]:Ke,[ge]:ge},d=new re({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ot},radius:{value:4}},vertexShader:$p,fragmentShader:tm}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let x=new $t;x.setAttribute("position",new Jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new jt(x,d),u=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rl;let f=this.type;this.render=function(R,C,D){if(u.enabled===!1||u.autoUpdate===!1&&u.needsUpdate===!1||R.length===0)return;let E=n.getRenderTarget(),y=n.getActiveCubeFace(),A=n.getActiveMipmapLevel(),X=n.state;X.setBlending(yn),X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);let P=f!==rn&&this.type===rn,S=f===rn&&this.type!==rn;for(let B=0,U=R.length;B<U;B++){let V=R[B],k=V.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let O=k.getFrameExtents();if(s.multiply(O),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/O.x),s.x=r.x*O.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/O.y),s.y=r.y*O.y,k.mapSize.y=r.y)),k.map===null||P===!0||S===!0){let st=this.type!==rn?{minFilter:Se,magFilter:Se}:{};k.map!==null&&k.map.dispose(),k.map=new ln(s.x,s.y,st),k.map.texture.name=V.name+".shadowMap",k.camera.updateProjectionMatrix()}n.setRenderTarget(k.map),n.clear();let $=k.getViewportCount();for(let st=0;st<$;st++){let rt=k.getViewport(st);a.set(r.x*rt.x,r.y*rt.y,r.x*rt.z,r.y*rt.w),X.viewport(a),k.updateMatrices(V,st),i=k.getFrustum(),b(C,D,k.camera,V,this.type)}k.isPointLightShadow!==!0&&this.type===rn&&M(k,D),k.needsUpdate=!1}f=this.type,u.needsUpdate=!1,n.setRenderTarget(E,y,A)};function M(R,C){let D=t.update(v);d.defines.VSM_SAMPLES!==R.blurSamples&&(d.defines.VSM_SAMPLES=R.blurSamples,m.defines.VSM_SAMPLES=R.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new ln(s.x,s.y)),d.uniforms.shadow_pass.value=R.map.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,n.setRenderTarget(R.mapPass),n.clear(),n.renderBufferDirect(C,null,D,d,v,null),m.uniforms.shadow_pass.value=R.mapPass.texture,m.uniforms.resolution.value=R.mapSize,m.uniforms.radius.value=R.radius,n.setRenderTarget(R.map),n.clear(),n.renderBufferDirect(C,null,D,m,v,null)}function g(R,C,D,E){let y=null,A=D.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(A!==void 0)y=A;else if(y=D.isPointLight===!0?l:o,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let X=y.uuid,P=C.uuid,S=c[X];S===void 0&&(S={},c[X]=S);let B=S[P];B===void 0&&(B=y.clone(),S[P]=B,C.addEventListener("dispose",I)),y=B}if(y.visible=C.visible,y.wireframe=C.wireframe,E===rn?y.side=C.shadowSide!==null?C.shadowSide:C.side:y.side=C.shadowSide!==null?C.shadowSide:p[C.side],y.alphaMap=C.alphaMap,y.alphaTest=C.alphaTest,y.map=C.map,y.clipShadows=C.clipShadows,y.clippingPlanes=C.clippingPlanes,y.clipIntersection=C.clipIntersection,y.displacementMap=C.displacementMap,y.displacementScale=C.displacementScale,y.displacementBias=C.displacementBias,y.wireframeLinewidth=C.wireframeLinewidth,y.linewidth=C.linewidth,D.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let X=n.properties.get(y);X.light=D}return y}function b(R,C,D,E,y){if(R.visible===!1)return;if(R.layers.test(C.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&y===rn)&&(!R.frustumCulled||i.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,R.matrixWorld);let P=t.update(R),S=R.material;if(Array.isArray(S)){let B=P.groups;for(let U=0,V=B.length;U<V;U++){let k=B[U],O=S[k.materialIndex];if(O&&O.visible){let $=g(R,O,E,y);R.onBeforeShadow(n,R,C,D,P,$,k),n.renderBufferDirect(D,null,P,$,R,k),R.onAfterShadow(n,R,C,D,P,$,k)}}}else if(S.visible){let B=g(R,S,E,y);R.onBeforeShadow(n,R,C,D,P,B,null),n.renderBufferDirect(D,null,P,B,R,null),R.onAfterShadow(n,R,C,D,P,B,null)}}let X=R.children;for(let P=0,S=X.length;P<S;P++)b(X[P],C,D,E,y)}function I(R){R.target.removeEventListener("dispose",I);for(let D in c){let E=c[D],y=R.target.uuid;y in E&&(E[y].dispose(),delete E[y])}}}function nm(n,t,e){let i=e.isWebGL2;function s(){let N=!1,yt=new xe,Z=null,gt=new xe(0,0,0,0);return{setMask:function(ct){Z!==ct&&!N&&(n.colorMask(ct,ct,ct,ct),Z=ct)},setLocked:function(ct){N=ct},setClear:function(ct,Pt,Xt,ae,_e){_e===!0&&(ct*=ae,Pt*=ae,Xt*=ae),yt.set(ct,Pt,Xt,ae),gt.equals(yt)===!1&&(n.clearColor(ct,Pt,Xt,ae),gt.copy(yt))},reset:function(){N=!1,Z=null,gt.set(-1,0,0,0)}}}function r(){let N=!1,yt=null,Z=null,gt=null;return{setTest:function(ct){ct?ht(n.DEPTH_TEST):It(n.DEPTH_TEST)},setMask:function(ct){yt!==ct&&!N&&(n.depthMask(ct),yt=ct)},setFunc:function(ct){if(Z!==ct){switch(ct){case Pc:n.depthFunc(n.NEVER);break;case Ic:n.depthFunc(n.ALWAYS);break;case Lc:n.depthFunc(n.LESS);break;case ms:n.depthFunc(n.LEQUAL);break;case Dc:n.depthFunc(n.EQUAL);break;case Vc:n.depthFunc(n.GEQUAL);break;case Uc:n.depthFunc(n.GREATER);break;case Nc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Z=ct}},setLocked:function(ct){N=ct},setClear:function(ct){gt!==ct&&(n.clearDepth(ct),gt=ct)},reset:function(){N=!1,yt=null,Z=null,gt=null}}}function a(){let N=!1,yt=null,Z=null,gt=null,ct=null,Pt=null,Xt=null,ae=null,_e=null;return{setTest:function(Zt){N||(Zt?ht(n.STENCIL_TEST):It(n.STENCIL_TEST))},setMask:function(Zt){yt!==Zt&&!N&&(n.stencilMask(Zt),yt=Zt)},setFunc:function(Zt,le,we){(Z!==Zt||gt!==le||ct!==we)&&(n.stencilFunc(Zt,le,we),Z=Zt,gt=le,ct=we)},setOp:function(Zt,le,we){(Pt!==Zt||Xt!==le||ae!==we)&&(n.stencilOp(Zt,le,we),Pt=Zt,Xt=le,ae=we)},setLocked:function(Zt){N=Zt},setClear:function(Zt){_e!==Zt&&(n.clearStencil(Zt),_e=Zt)},reset:function(){N=!1,yt=null,Z=null,gt=null,ct=null,Pt=null,Xt=null,ae=null,_e=null}}}let o=new s,l=new r,c=new a,h=new WeakMap,p=new WeakMap,d={},m={},x=new WeakMap,v=[],u=null,f=!1,M=null,g=null,b=null,I=null,R=null,C=null,D=null,E=new Nt(0,0,0),y=0,A=!1,X=null,P=null,S=null,B=null,U=null,V=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,O=0,$=n.getParameter(n.VERSION);$.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec($)[1]),k=O>=1):$.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),k=O>=2);let st=null,rt={},dt=n.getParameter(n.SCISSOR_BOX),q=n.getParameter(n.VIEWPORT),G=new xe().fromArray(dt),et=new xe().fromArray(q);function pt(N,yt,Z,gt){let ct=new Uint8Array(4),Pt=n.createTexture();n.bindTexture(N,Pt),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Xt=0;Xt<Z;Xt++)i&&(N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY)?n.texImage3D(yt,0,n.RGBA,1,1,gt,0,n.RGBA,n.UNSIGNED_BYTE,ct):n.texImage2D(yt+Xt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ct);return Pt}let xt={};xt[n.TEXTURE_2D]=pt(n.TEXTURE_2D,n.TEXTURE_2D,1),xt[n.TEXTURE_CUBE_MAP]=pt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(xt[n.TEXTURE_2D_ARRAY]=pt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),xt[n.TEXTURE_3D]=pt(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),l.setClear(1),c.setClear(0),ht(n.DEPTH_TEST),l.setFunc(ms),mt(!1),Mt(Io),ht(n.CULL_FACE),nt(yn);function ht(N){d[N]!==!0&&(n.enable(N),d[N]=!0)}function It(N){d[N]!==!1&&(n.disable(N),d[N]=!1)}function wt(N,yt){return m[N]!==yt?(n.bindFramebuffer(N,yt),m[N]=yt,i&&(N===n.DRAW_FRAMEBUFFER&&(m[n.FRAMEBUFFER]=yt),N===n.FRAMEBUFFER&&(m[n.DRAW_FRAMEBUFFER]=yt)),!0):!1}function z(N,yt){let Z=v,gt=!1;if(N){Z=x.get(yt),Z===void 0&&(Z=[],x.set(yt,Z));let ct=N.textures;if(Z.length!==ct.length||Z[0]!==n.COLOR_ATTACHMENT0){for(let Pt=0,Xt=ct.length;Pt<Xt;Pt++)Z[Pt]=n.COLOR_ATTACHMENT0+Pt;Z.length=ct.length,gt=!0}}else Z[0]!==n.BACK&&(Z[0]=n.BACK,gt=!0);if(gt)if(e.isWebGL2)n.drawBuffers(Z);else if(t.has("WEBGL_draw_buffers")===!0)t.get("WEBGL_draw_buffers").drawBuffersWEBGL(Z);else throw new Error("THREE.WebGLState: Usage of gl.drawBuffers() require WebGL2 or WEBGL_draw_buffers extension")}function at(N){return u!==N?(n.useProgram(N),u=N,!0):!1}let tt={[Fn]:n.FUNC_ADD,[mc]:n.FUNC_SUBTRACT,[gc]:n.FUNC_REVERSE_SUBTRACT};if(i)tt[Uo]=n.MIN,tt[No]=n.MAX;else{let N=t.get("EXT_blend_minmax");N!==null&&(tt[Uo]=N.MIN_EXT,tt[No]=N.MAX_EXT)}let it={[xc]:n.ZERO,[vc]:n.ONE,[yc]:n.SRC_COLOR,[Pr]:n.SRC_ALPHA,[wc]:n.SRC_ALPHA_SATURATE,[Sc]:n.DST_COLOR,[_c]:n.DST_ALPHA,[Ac]:n.ONE_MINUS_SRC_COLOR,[Ir]:n.ONE_MINUS_SRC_ALPHA,[Ec]:n.ONE_MINUS_DST_COLOR,[Mc]:n.ONE_MINUS_DST_ALPHA,[bc]:n.CONSTANT_COLOR,[Tc]:n.ONE_MINUS_CONSTANT_COLOR,[Cc]:n.CONSTANT_ALPHA,[Rc]:n.ONE_MINUS_CONSTANT_ALPHA};function nt(N,yt,Z,gt,ct,Pt,Xt,ae,_e,Zt){if(N===yn){f===!0&&(It(n.BLEND),f=!1);return}if(f===!1&&(ht(n.BLEND),f=!0),N!==pc){if(N!==M||Zt!==A){if((g!==Fn||R!==Fn)&&(n.blendEquation(n.FUNC_ADD),g=Fn,R=Fn),Zt)switch(N){case An:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Lo:n.blendFunc(n.ONE,n.ONE);break;case Do:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Vo:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case An:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Lo:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Do:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Vo:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}b=null,I=null,C=null,D=null,E.set(0,0,0),y=0,M=N,A=Zt}return}ct=ct||yt,Pt=Pt||Z,Xt=Xt||gt,(yt!==g||ct!==R)&&(n.blendEquationSeparate(tt[yt],tt[ct]),g=yt,R=ct),(Z!==b||gt!==I||Pt!==C||Xt!==D)&&(n.blendFuncSeparate(it[Z],it[gt],it[Pt],it[Xt]),b=Z,I=gt,C=Pt,D=Xt),(ae.equals(E)===!1||_e!==y)&&(n.blendColor(ae.r,ae.g,ae.b,_e),E.copy(ae),y=_e),M=N,A=!1}function St(N,yt){N.side===ge?It(n.CULL_FACE):ht(n.CULL_FACE);let Z=N.side===Re;yt&&(Z=!Z),mt(Z),N.blending===An&&N.transparent===!1?nt(yn):nt(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),l.setFunc(N.depthFunc),l.setTest(N.depthTest),l.setMask(N.depthWrite),o.setMask(N.colorWrite);let gt=N.stencilWrite;c.setTest(gt),gt&&(c.setMask(N.stencilWriteMask),c.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),c.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),T(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ht(n.SAMPLE_ALPHA_TO_COVERAGE):It(n.SAMPLE_ALPHA_TO_COVERAGE)}function mt(N){X!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),X=N)}function Mt(N){N!==uc?(ht(n.CULL_FACE),N!==P&&(N===Io?n.cullFace(n.BACK):N===fc?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):It(n.CULL_FACE),P=N}function Bt(N){N!==S&&(k&&n.lineWidth(N),S=N)}function T(N,yt,Z){N?(ht(n.POLYGON_OFFSET_FILL),(B!==yt||U!==Z)&&(n.polygonOffset(yt,Z),B=yt,U=Z)):It(n.POLYGON_OFFSET_FILL)}function _(N){N?ht(n.SCISSOR_TEST):It(n.SCISSOR_TEST)}function L(N){N===void 0&&(N=n.TEXTURE0+V-1),st!==N&&(n.activeTexture(N),st=N)}function H(N,yt,Z){Z===void 0&&(st===null?Z=n.TEXTURE0+V-1:Z=st);let gt=rt[Z];gt===void 0&&(gt={type:void 0,texture:void 0},rt[Z]=gt),(gt.type!==N||gt.texture!==yt)&&(st!==Z&&(n.activeTexture(Z),st=Z),n.bindTexture(N,yt||xt[N]),gt.type=N,gt.texture=yt)}function Y(){let N=rt[st];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Q(){try{n.compressedTexImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ft(){try{n.compressedTexImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function _t(){try{n.texSubImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ot(){try{n.texSubImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ut(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Rt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function lt(){try{n.texStorage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Yt(){try{n.texStorage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function vt(){try{n.texImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Et(){try{n.texImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function bt(N){G.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),G.copy(N))}function Ct(N){et.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),et.copy(N))}function zt(N,yt){let Z=p.get(yt);Z===void 0&&(Z=new WeakMap,p.set(yt,Z));let gt=Z.get(N);gt===void 0&&(gt=n.getUniformBlockIndex(yt,N.name),Z.set(N,gt))}function Vt(N,yt){let gt=p.get(yt).get(N);h.get(yt)!==gt&&(n.uniformBlockBinding(yt,gt,N.__bindingPointIndex),h.set(yt,gt))}function Qt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),d={},st=null,rt={},m={},x=new WeakMap,v=[],u=null,f=!1,M=null,g=null,b=null,I=null,R=null,C=null,D=null,E=new Nt(0,0,0),y=0,A=!1,X=null,P=null,S=null,B=null,U=null,G.set(0,0,n.canvas.width,n.canvas.height),et.set(0,0,n.canvas.width,n.canvas.height),o.reset(),l.reset(),c.reset()}return{buffers:{color:o,depth:l,stencil:c},enable:ht,disable:It,bindFramebuffer:wt,drawBuffers:z,useProgram:at,setBlending:nt,setMaterial:St,setFlipSided:mt,setCullFace:Mt,setLineWidth:Bt,setPolygonOffset:T,setScissorTest:_,activeTexture:L,bindTexture:H,unbindTexture:Y,compressedTexImage2D:Q,compressedTexImage3D:ft,texImage2D:vt,texImage3D:Et,updateUBOMapping:zt,uniformBlockBinding:Vt,texStorage2D:lt,texStorage3D:Yt,texSubImage2D:_t,texSubImage3D:ot,compressedTexSubImage2D:ut,compressedTexSubImage3D:Rt,scissor:bt,viewport:Ct,reset:Qt}}function im(n,t,e,i,s,r,a){let o=s.isWebGL2,l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Ot,p=new WeakMap,d,m=new WeakMap,x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(T){}function v(T,_){return x?new OffscreenCanvas(T,_):Ms("canvas")}function u(T,_,L,H){let Y=1,Q=Bt(T);if((Q.width>H||Q.height>H)&&(Y=H/Math.max(Q.width,Q.height)),Y<1||_===!0)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let ft=_?Fr:Math.floor,_t=ft(Y*Q.width),ot=ft(Y*Q.height);d===void 0&&(d=v(_t,ot));let ut=L?v(_t,ot):d;return ut.width=_t,ut.height=ot,ut.getContext("2d").drawImage(T,0,0,_t,ot),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+_t+"x"+ot+")."),ut}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),T;return T}function f(T){let _=Bt(T);return ma(_.width)&&ma(_.height)}function M(T){return o?!1:T.wrapS!==Ce||T.wrapT!==Ce||T.minFilter!==Se&&T.minFilter!==me}function g(T,_){return T.generateMipmaps&&_&&T.minFilter!==Se&&T.minFilter!==me}function b(T){n.generateMipmap(T)}function I(T,_,L,H,Y=!1){if(o===!1)return _;if(T!==null){if(n[T]!==void 0)return n[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let Q=_;if(_===n.RED&&(L===n.FLOAT&&(Q=n.R32F),L===n.HALF_FLOAT&&(Q=n.R16F),L===n.UNSIGNED_BYTE&&(Q=n.R8)),_===n.RED_INTEGER&&(L===n.UNSIGNED_BYTE&&(Q=n.R8UI),L===n.UNSIGNED_SHORT&&(Q=n.R16UI),L===n.UNSIGNED_INT&&(Q=n.R32UI),L===n.BYTE&&(Q=n.R8I),L===n.SHORT&&(Q=n.R16I),L===n.INT&&(Q=n.R32I)),_===n.RG&&(L===n.FLOAT&&(Q=n.RG32F),L===n.HALF_FLOAT&&(Q=n.RG16F),L===n.UNSIGNED_BYTE&&(Q=n.RG8)),_===n.RG_INTEGER&&(L===n.UNSIGNED_BYTE&&(Q=n.RG8UI),L===n.UNSIGNED_SHORT&&(Q=n.RG16UI),L===n.UNSIGNED_INT&&(Q=n.RG32UI),L===n.BYTE&&(Q=n.RG8I),L===n.SHORT&&(Q=n.RG16I),L===n.INT&&(Q=n.RG32I)),_===n.RGBA){let ft=Y?vs:Kt.getTransfer(H);L===n.FLOAT&&(Q=n.RGBA32F),L===n.HALF_FLOAT&&(Q=n.RGBA16F),L===n.UNSIGNED_BYTE&&(Q=ft===ee?n.SRGB8_ALPHA8:n.RGBA8),L===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),L===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function R(T,_,L){return g(T,L)===!0||T.isFramebufferTexture&&T.minFilter!==Se&&T.minFilter!==me?Math.log2(Math.max(_.width,_.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?_.mipmaps.length:1}function C(T){return T===Se||T===Bo||T===Ci?n.NEAREST:n.LINEAR}function D(T){let _=T.target;_.removeEventListener("dispose",D),y(_),_.isVideoTexture&&p.delete(_)}function E(T){let _=T.target;_.removeEventListener("dispose",E),X(_)}function y(T){let _=i.get(T);if(_.__webglInit===void 0)return;let L=T.source,H=m.get(L);if(H){let Y=H[_.__cacheKey];Y.usedTimes--,Y.usedTimes===0&&A(T),Object.keys(H).length===0&&m.delete(L)}i.remove(T)}function A(T){let _=i.get(T);n.deleteTexture(_.__webglTexture);let L=T.source,H=m.get(L);delete H[_.__cacheKey],a.memory.textures--}function X(T){let _=i.get(T);if(T.depthTexture&&T.depthTexture.dispose(),T.isWebGLCubeRenderTarget)for(let H=0;H<6;H++){if(Array.isArray(_.__webglFramebuffer[H]))for(let Y=0;Y<_.__webglFramebuffer[H].length;Y++)n.deleteFramebuffer(_.__webglFramebuffer[H][Y]);else n.deleteFramebuffer(_.__webglFramebuffer[H]);_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer[H])}else{if(Array.isArray(_.__webglFramebuffer))for(let H=0;H<_.__webglFramebuffer.length;H++)n.deleteFramebuffer(_.__webglFramebuffer[H]);else n.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&n.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let H=0;H<_.__webglColorRenderbuffer.length;H++)_.__webglColorRenderbuffer[H]&&n.deleteRenderbuffer(_.__webglColorRenderbuffer[H]);_.__webglDepthRenderbuffer&&n.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let L=T.textures;for(let H=0,Y=L.length;H<Y;H++){let Q=i.get(L[H]);Q.__webglTexture&&(n.deleteTexture(Q.__webglTexture),a.memory.textures--),i.remove(L[H])}i.remove(T)}let P=0;function S(){P=0}function B(){let T=P;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),P+=1,T}function U(T){let _=[];return _.push(T.wrapS),_.push(T.wrapT),_.push(T.wrapR||0),_.push(T.magFilter),_.push(T.minFilter),_.push(T.anisotropy),_.push(T.internalFormat),_.push(T.format),_.push(T.type),_.push(T.generateMipmaps),_.push(T.premultiplyAlpha),_.push(T.flipY),_.push(T.unpackAlignment),_.push(T.colorSpace),_.join()}function V(T,_){let L=i.get(T);if(T.isVideoTexture&&mt(T),T.isRenderTargetTexture===!1&&T.version>0&&L.__version!==T.version){let H=T.image;if(H===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(H.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{et(L,T,_);return}}e.bindTexture(n.TEXTURE_2D,L.__webglTexture,n.TEXTURE0+_)}function k(T,_){let L=i.get(T);if(T.version>0&&L.__version!==T.version){et(L,T,_);return}e.bindTexture(n.TEXTURE_2D_ARRAY,L.__webglTexture,n.TEXTURE0+_)}function O(T,_){let L=i.get(T);if(T.version>0&&L.__version!==T.version){et(L,T,_);return}e.bindTexture(n.TEXTURE_3D,L.__webglTexture,n.TEXTURE0+_)}function $(T,_){let L=i.get(T);if(T.version>0&&L.__version!==T.version){pt(L,T,_);return}e.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+_)}let st={[Vr]:n.REPEAT,[Ce]:n.CLAMP_TO_EDGE,[Ur]:n.MIRRORED_REPEAT},rt={[Se]:n.NEAREST,[Bo]:n.NEAREST_MIPMAP_NEAREST,[Ci]:n.NEAREST_MIPMAP_LINEAR,[me]:n.LINEAR,[Ks]:n.LINEAR_MIPMAP_NEAREST,[zn]:n.LINEAR_MIPMAP_LINEAR},dt={[sh]:n.NEVER,[hh]:n.ALWAYS,[rh]:n.LESS,[ml]:n.LEQUAL,[oh]:n.EQUAL,[ch]:n.GEQUAL,[ah]:n.GREATER,[lh]:n.NOTEQUAL};function q(T,_,L){if(_.type===on&&t.has("OES_texture_float_linear")===!1&&(_.magFilter===me||_.magFilter===Ks||_.magFilter===Ci||_.magFilter===zn||_.minFilter===me||_.minFilter===Ks||_.minFilter===Ci||_.minFilter===zn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),L?(n.texParameteri(T,n.TEXTURE_WRAP_S,st[_.wrapS]),n.texParameteri(T,n.TEXTURE_WRAP_T,st[_.wrapT]),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,st[_.wrapR]),n.texParameteri(T,n.TEXTURE_MAG_FILTER,rt[_.magFilter]),n.texParameteri(T,n.TEXTURE_MIN_FILTER,rt[_.minFilter])):(n.texParameteri(T,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(T,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(_.wrapS!==Ce||_.wrapT!==Ce)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(T,n.TEXTURE_MAG_FILTER,C(_.magFilter)),n.texParameteri(T,n.TEXTURE_MIN_FILTER,C(_.minFilter)),_.minFilter!==Se&&_.minFilter!==me&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),_.compareFunction&&(n.texParameteri(T,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(T,n.TEXTURE_COMPARE_FUNC,dt[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Se||_.minFilter!==Ci&&_.minFilter!==zn||_.type===on&&t.has("OES_texture_float_linear")===!1||o===!1&&_.type===Ui&&t.has("OES_texture_half_float_linear")===!1)return;if(_.anisotropy>1||i.get(_).__currentAnisotropy){let H=t.get("EXT_texture_filter_anisotropic");n.texParameterf(T,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy}}}function G(T,_){let L=!1;T.__webglInit===void 0&&(T.__webglInit=!0,_.addEventListener("dispose",D));let H=_.source,Y=m.get(H);Y===void 0&&(Y={},m.set(H,Y));let Q=U(_);if(Q!==T.__cacheKey){Y[Q]===void 0&&(Y[Q]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,L=!0),Y[Q].usedTimes++;let ft=Y[T.__cacheKey];ft!==void 0&&(Y[T.__cacheKey].usedTimes--,ft.usedTimes===0&&A(_)),T.__cacheKey=Q,T.__webglTexture=Y[Q].texture}return L}function et(T,_,L){let H=n.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(H=n.TEXTURE_2D_ARRAY),_.isData3DTexture&&(H=n.TEXTURE_3D);let Y=G(T,_),Q=_.source;e.bindTexture(H,T.__webglTexture,n.TEXTURE0+L);let ft=i.get(Q);if(Q.version!==ft.__version||Y===!0){e.activeTexture(n.TEXTURE0+L);let _t=Kt.getPrimaries(Kt.workingColorSpace),ot=_.colorSpace===Ze?null:Kt.getPrimaries(_.colorSpace),ut=_.colorSpace===Ze||_t===ot?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut);let Rt=M(_)&&f(_.image)===!1,lt=u(_.image,Rt,!1,s.maxTextureSize);lt=Mt(_,lt);let Yt=f(lt)||o,vt=r.convert(_.format,_.colorSpace),Et=r.convert(_.type),bt=I(_.internalFormat,vt,Et,_.colorSpace,_.isVideoTexture);q(H,_,Yt);let Ct,zt=_.mipmaps,Vt=o&&_.isVideoTexture!==!0&&bt!==pl,Qt=ft.__version===void 0||Y===!0,N=Q.dataReady,yt=R(_,lt,Yt);if(_.isDepthTexture)bt=n.DEPTH_COMPONENT,o?_.type===on?bt=n.DEPTH_COMPONENT32F:_.type===xn?bt=n.DEPTH_COMPONENT24:_.type===kn?bt=n.DEPTH24_STENCIL8:bt=n.DEPTH_COMPONENT16:_.type===on&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),_.format===Hn&&bt===n.DEPTH_COMPONENT&&_.type!==xo&&_.type!==xn&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),_.type=xn,Et=r.convert(_.type)),_.format===Ai&&bt===n.DEPTH_COMPONENT&&(bt=n.DEPTH_STENCIL,_.type!==kn&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),_.type=kn,Et=r.convert(_.type))),Qt&&(Vt?e.texStorage2D(n.TEXTURE_2D,1,bt,lt.width,lt.height):e.texImage2D(n.TEXTURE_2D,0,bt,lt.width,lt.height,0,vt,Et,null));else if(_.isDataTexture)if(zt.length>0&&Yt){Vt&&Qt&&e.texStorage2D(n.TEXTURE_2D,yt,bt,zt[0].width,zt[0].height);for(let Z=0,gt=zt.length;Z<gt;Z++)Ct=zt[Z],Vt?N&&e.texSubImage2D(n.TEXTURE_2D,Z,0,0,Ct.width,Ct.height,vt,Et,Ct.data):e.texImage2D(n.TEXTURE_2D,Z,bt,Ct.width,Ct.height,0,vt,Et,Ct.data);_.generateMipmaps=!1}else Vt?(Qt&&e.texStorage2D(n.TEXTURE_2D,yt,bt,lt.width,lt.height),N&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,lt.width,lt.height,vt,Et,lt.data)):e.texImage2D(n.TEXTURE_2D,0,bt,lt.width,lt.height,0,vt,Et,lt.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){Vt&&Qt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,yt,bt,zt[0].width,zt[0].height,lt.depth);for(let Z=0,gt=zt.length;Z<gt;Z++)Ct=zt[Z],_.format!==Xe?vt!==null?Vt?N&&e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Z,0,0,0,Ct.width,Ct.height,lt.depth,vt,Ct.data,0,0):e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Z,bt,Ct.width,Ct.height,lt.depth,0,Ct.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Vt?N&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Z,0,0,0,Ct.width,Ct.height,lt.depth,vt,Et,Ct.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Z,bt,Ct.width,Ct.height,lt.depth,0,vt,Et,Ct.data)}else{Vt&&Qt&&e.texStorage2D(n.TEXTURE_2D,yt,bt,zt[0].width,zt[0].height);for(let Z=0,gt=zt.length;Z<gt;Z++)Ct=zt[Z],_.format!==Xe?vt!==null?Vt?N&&e.compressedTexSubImage2D(n.TEXTURE_2D,Z,0,0,Ct.width,Ct.height,vt,Ct.data):e.compressedTexImage2D(n.TEXTURE_2D,Z,bt,Ct.width,Ct.height,0,Ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Vt?N&&e.texSubImage2D(n.TEXTURE_2D,Z,0,0,Ct.width,Ct.height,vt,Et,Ct.data):e.texImage2D(n.TEXTURE_2D,Z,bt,Ct.width,Ct.height,0,vt,Et,Ct.data)}else if(_.isDataArrayTexture)Vt?(Qt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,yt,bt,lt.width,lt.height,lt.depth),N&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,vt,Et,lt.data)):e.texImage3D(n.TEXTURE_2D_ARRAY,0,bt,lt.width,lt.height,lt.depth,0,vt,Et,lt.data);else if(_.isData3DTexture)Vt?(Qt&&e.texStorage3D(n.TEXTURE_3D,yt,bt,lt.width,lt.height,lt.depth),N&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,vt,Et,lt.data)):e.texImage3D(n.TEXTURE_3D,0,bt,lt.width,lt.height,lt.depth,0,vt,Et,lt.data);else if(_.isFramebufferTexture){if(Qt)if(Vt)e.texStorage2D(n.TEXTURE_2D,yt,bt,lt.width,lt.height);else{let Z=lt.width,gt=lt.height;for(let ct=0;ct<yt;ct++)e.texImage2D(n.TEXTURE_2D,ct,bt,Z,gt,0,vt,Et,null),Z>>=1,gt>>=1}}else if(zt.length>0&&Yt){if(Vt&&Qt){let Z=Bt(zt[0]);e.texStorage2D(n.TEXTURE_2D,yt,bt,Z.width,Z.height)}for(let Z=0,gt=zt.length;Z<gt;Z++)Ct=zt[Z],Vt?N&&e.texSubImage2D(n.TEXTURE_2D,Z,0,0,vt,Et,Ct):e.texImage2D(n.TEXTURE_2D,Z,bt,vt,Et,Ct);_.generateMipmaps=!1}else if(Vt){if(Qt){let Z=Bt(lt);e.texStorage2D(n.TEXTURE_2D,yt,bt,Z.width,Z.height)}N&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,vt,Et,lt)}else e.texImage2D(n.TEXTURE_2D,0,bt,vt,Et,lt);g(_,Yt)&&b(H),ft.__version=Q.version,_.onUpdate&&_.onUpdate(_)}T.__version=_.version}function pt(T,_,L){if(_.image.length!==6)return;let H=G(T,_),Y=_.source;e.bindTexture(n.TEXTURE_CUBE_MAP,T.__webglTexture,n.TEXTURE0+L);let Q=i.get(Y);if(Y.version!==Q.__version||H===!0){e.activeTexture(n.TEXTURE0+L);let ft=Kt.getPrimaries(Kt.workingColorSpace),_t=_.colorSpace===Ze?null:Kt.getPrimaries(_.colorSpace),ot=_.colorSpace===Ze||ft===_t?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ot);let ut=_.isCompressedTexture||_.image[0].isCompressedTexture,Rt=_.image[0]&&_.image[0].isDataTexture,lt=[];for(let Z=0;Z<6;Z++)!ut&&!Rt?lt[Z]=u(_.image[Z],!1,!0,s.maxCubemapSize):lt[Z]=Rt?_.image[Z].image:_.image[Z],lt[Z]=Mt(_,lt[Z]);let Yt=lt[0],vt=f(Yt)||o,Et=r.convert(_.format,_.colorSpace),bt=r.convert(_.type),Ct=I(_.internalFormat,Et,bt,_.colorSpace),zt=o&&_.isVideoTexture!==!0,Vt=Q.__version===void 0||H===!0,Qt=Y.dataReady,N=R(_,Yt,vt);q(n.TEXTURE_CUBE_MAP,_,vt);let yt;if(ut){zt&&Vt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,N,Ct,Yt.width,Yt.height);for(let Z=0;Z<6;Z++){yt=lt[Z].mipmaps;for(let gt=0;gt<yt.length;gt++){let ct=yt[gt];_.format!==Xe?Et!==null?zt?Qt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,gt,0,0,ct.width,ct.height,Et,ct.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,gt,Ct,ct.width,ct.height,0,ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):zt?Qt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,gt,0,0,ct.width,ct.height,Et,bt,ct.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,gt,Ct,ct.width,ct.height,0,Et,bt,ct.data)}}}else{if(yt=_.mipmaps,zt&&Vt){yt.length>0&&N++;let Z=Bt(lt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,N,Ct,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(Rt){zt?Qt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,lt[Z].width,lt[Z].height,Et,bt,lt[Z].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Ct,lt[Z].width,lt[Z].height,0,Et,bt,lt[Z].data);for(let gt=0;gt<yt.length;gt++){let Pt=yt[gt].image[Z].image;zt?Qt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,gt+1,0,0,Pt.width,Pt.height,Et,bt,Pt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,gt+1,Ct,Pt.width,Pt.height,0,Et,bt,Pt.data)}}else{zt?Qt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,Et,bt,lt[Z]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Ct,Et,bt,lt[Z]);for(let gt=0;gt<yt.length;gt++){let ct=yt[gt];zt?Qt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,gt+1,0,0,Et,bt,ct.image[Z]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,gt+1,Ct,Et,bt,ct.image[Z])}}}g(_,vt)&&b(n.TEXTURE_CUBE_MAP),Q.__version=Y.version,_.onUpdate&&_.onUpdate(_)}T.__version=_.version}function xt(T,_,L,H,Y,Q){let ft=r.convert(L.format,L.colorSpace),_t=r.convert(L.type),ot=I(L.internalFormat,ft,_t,L.colorSpace);if(!i.get(_).__hasExternalTextures){let Rt=Math.max(1,_.width>>Q),lt=Math.max(1,_.height>>Q);Y===n.TEXTURE_3D||Y===n.TEXTURE_2D_ARRAY?e.texImage3D(Y,Q,ot,Rt,lt,_.depth,0,ft,_t,null):e.texImage2D(Y,Q,ot,Rt,lt,0,ft,_t,null)}e.bindFramebuffer(n.FRAMEBUFFER,T),St(_)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,H,Y,i.get(L).__webglTexture,0,nt(_)):(Y===n.TEXTURE_2D||Y>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Y<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,H,Y,i.get(L).__webglTexture,Q),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ht(T,_,L){if(n.bindRenderbuffer(n.RENDERBUFFER,T),_.depthBuffer&&!_.stencilBuffer){let H=o===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(L||St(_)){let Y=_.depthTexture;Y&&Y.isDepthTexture&&(Y.type===on?H=n.DEPTH_COMPONENT32F:Y.type===xn&&(H=n.DEPTH_COMPONENT24));let Q=nt(_);St(_)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Q,H,_.width,_.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,Q,H,_.width,_.height)}else n.renderbufferStorage(n.RENDERBUFFER,H,_.width,_.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,T)}else if(_.depthBuffer&&_.stencilBuffer){let H=nt(_);L&&St(_)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,H,n.DEPTH24_STENCIL8,_.width,_.height):St(_)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,H,n.DEPTH24_STENCIL8,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,_.width,_.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,T)}else{let H=_.textures;for(let Y=0;Y<H.length;Y++){let Q=H[Y],ft=r.convert(Q.format,Q.colorSpace),_t=r.convert(Q.type),ot=I(Q.internalFormat,ft,_t,Q.colorSpace),ut=nt(_);L&&St(_)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ut,ot,_.width,_.height):St(_)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ut,ot,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,ot,_.width,_.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function It(T,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,T),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(_.depthTexture).__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),V(_.depthTexture,0);let H=i.get(_.depthTexture).__webglTexture,Y=nt(_);if(_.depthTexture.format===Hn)St(_)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,H,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,H,0);else if(_.depthTexture.format===Ai)St(_)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,H,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,H,0);else throw new Error("Unknown depthTexture format")}function wt(T){let _=i.get(T),L=T.isWebGLCubeRenderTarget===!0;if(T.depthTexture&&!_.__autoAllocateDepthBuffer){if(L)throw new Error("target.depthTexture not supported in Cube render targets");It(_.__webglFramebuffer,T)}else if(L){_.__webglDepthbuffer=[];for(let H=0;H<6;H++)e.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[H]),_.__webglDepthbuffer[H]=n.createRenderbuffer(),ht(_.__webglDepthbuffer[H],T,!1)}else e.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer=n.createRenderbuffer(),ht(_.__webglDepthbuffer,T,!1);e.bindFramebuffer(n.FRAMEBUFFER,null)}function z(T,_,L){let H=i.get(T);_!==void 0&&xt(H.__webglFramebuffer,T,T.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),L!==void 0&&wt(T)}function at(T){let _=T.texture,L=i.get(T),H=i.get(_);T.addEventListener("dispose",E);let Y=T.textures,Q=T.isWebGLCubeRenderTarget===!0,ft=Y.length>1,_t=f(T)||o;if(ft||(H.__webglTexture===void 0&&(H.__webglTexture=n.createTexture()),H.__version=_.version,a.memory.textures++),Q){L.__webglFramebuffer=[];for(let ot=0;ot<6;ot++)if(o&&_.mipmaps&&_.mipmaps.length>0){L.__webglFramebuffer[ot]=[];for(let ut=0;ut<_.mipmaps.length;ut++)L.__webglFramebuffer[ot][ut]=n.createFramebuffer()}else L.__webglFramebuffer[ot]=n.createFramebuffer()}else{if(o&&_.mipmaps&&_.mipmaps.length>0){L.__webglFramebuffer=[];for(let ot=0;ot<_.mipmaps.length;ot++)L.__webglFramebuffer[ot]=n.createFramebuffer()}else L.__webglFramebuffer=n.createFramebuffer();if(ft)if(s.drawBuffers)for(let ot=0,ut=Y.length;ot<ut;ot++){let Rt=i.get(Y[ot]);Rt.__webglTexture===void 0&&(Rt.__webglTexture=n.createTexture(),a.memory.textures++)}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&T.samples>0&&St(T)===!1){L.__webglMultisampledFramebuffer=n.createFramebuffer(),L.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,L.__webglMultisampledFramebuffer);for(let ot=0;ot<Y.length;ot++){let ut=Y[ot];L.__webglColorRenderbuffer[ot]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,L.__webglColorRenderbuffer[ot]);let Rt=r.convert(ut.format,ut.colorSpace),lt=r.convert(ut.type),Yt=I(ut.internalFormat,Rt,lt,ut.colorSpace,T.isXRRenderTarget===!0),vt=nt(T);n.renderbufferStorageMultisample(n.RENDERBUFFER,vt,Yt,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ot,n.RENDERBUFFER,L.__webglColorRenderbuffer[ot])}n.bindRenderbuffer(n.RENDERBUFFER,null),T.depthBuffer&&(L.__webglDepthRenderbuffer=n.createRenderbuffer(),ht(L.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Q){e.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture),q(n.TEXTURE_CUBE_MAP,_,_t);for(let ot=0;ot<6;ot++)if(o&&_.mipmaps&&_.mipmaps.length>0)for(let ut=0;ut<_.mipmaps.length;ut++)xt(L.__webglFramebuffer[ot][ut],T,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,ut);else xt(L.__webglFramebuffer[ot],T,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0);g(_,_t)&&b(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(ft){for(let ot=0,ut=Y.length;ot<ut;ot++){let Rt=Y[ot],lt=i.get(Rt);e.bindTexture(n.TEXTURE_2D,lt.__webglTexture),q(n.TEXTURE_2D,Rt,_t),xt(L.__webglFramebuffer,T,Rt,n.COLOR_ATTACHMENT0+ot,n.TEXTURE_2D,0),g(Rt,_t)&&b(n.TEXTURE_2D)}e.unbindTexture()}else{let ot=n.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(o?ot=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(ot,H.__webglTexture),q(ot,_,_t),o&&_.mipmaps&&_.mipmaps.length>0)for(let ut=0;ut<_.mipmaps.length;ut++)xt(L.__webglFramebuffer[ut],T,_,n.COLOR_ATTACHMENT0,ot,ut);else xt(L.__webglFramebuffer,T,_,n.COLOR_ATTACHMENT0,ot,0);g(_,_t)&&b(ot),e.unbindTexture()}T.depthBuffer&&wt(T)}function tt(T){let _=f(T)||o,L=T.textures;for(let H=0,Y=L.length;H<Y;H++){let Q=L[H];if(g(Q,_)){let ft=T.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,_t=i.get(Q).__webglTexture;e.bindTexture(ft,_t),b(ft),e.unbindTexture()}}}function it(T){if(o&&T.samples>0&&St(T)===!1){let _=T.textures,L=T.width,H=T.height,Y=n.COLOR_BUFFER_BIT,Q=[],ft=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_t=i.get(T),ot=_.length>1;if(ot)for(let ut=0;ut<_.length;ut++)e.bindFramebuffer(n.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ut,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,_t.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ut,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,_t.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let ut=0;ut<_.length;ut++){Q.push(n.COLOR_ATTACHMENT0+ut),T.depthBuffer&&Q.push(ft);let Rt=_t.__ignoreDepthValues!==void 0?_t.__ignoreDepthValues:!1;if(Rt===!1&&(T.depthBuffer&&(Y|=n.DEPTH_BUFFER_BIT),T.stencilBuffer&&(Y|=n.STENCIL_BUFFER_BIT)),ot&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,_t.__webglColorRenderbuffer[ut]),Rt===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[ft]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[ft])),ot){let lt=i.get(_[ut]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,lt,0)}n.blitFramebuffer(0,0,L,H,0,0,L,H,Y,n.NEAREST),c&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Q)}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ot)for(let ut=0;ut<_.length;ut++){e.bindFramebuffer(n.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ut,n.RENDERBUFFER,_t.__webglColorRenderbuffer[ut]);let Rt=i.get(_[ut]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,_t.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ut,n.TEXTURE_2D,Rt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,_t.__webglMultisampledFramebuffer)}}function nt(T){return Math.min(s.maxSamples,T.samples)}function St(T){let _=i.get(T);return o&&T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function mt(T){let _=a.render.frame;p.get(T)!==_&&(p.set(T,_),T.update())}function Mt(T,_){let L=T.colorSpace,H=T.format,Y=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||T.format===Nr||L!==wn&&L!==Ze&&(Kt.getTransfer(L)===ee?o===!1?t.has("EXT_sRGB")===!0&&H===Xe?(T.format=Nr,T.minFilter=me,T.generateMipmaps=!1):_=Ss.sRGBToLinear(_):(H!==Xe||Y!==Mn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",L)),_}function Bt(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(h.width=T.naturalWidth||T.width,h.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(h.width=T.displayWidth,h.height=T.displayHeight):(h.width=T.width,h.height=T.height),h}this.allocateTextureUnit=B,this.resetTextureUnits=S,this.setTexture2D=V,this.setTexture2DArray=k,this.setTexture3D=O,this.setTextureCube=$,this.rebindTextures=z,this.setupRenderTarget=at,this.updateRenderTargetMipmap=tt,this.updateMultisampleRenderTarget=it,this.setupDepthRenderbuffer=wt,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=St}function sm(n,t,e){let i=e.isWebGL2;function s(r,a=Ze){let o,l=Kt.getTransfer(a);if(r===Mn)return n.UNSIGNED_BYTE;if(r===cl)return n.UNSIGNED_SHORT_4_4_4_4;if(r===hl)return n.UNSIGNED_SHORT_5_5_5_1;if(r===Yc)return n.BYTE;if(r===Xc)return n.SHORT;if(r===xo)return n.UNSIGNED_SHORT;if(r===ll)return n.INT;if(r===xn)return n.UNSIGNED_INT;if(r===on)return n.FLOAT;if(r===Ui)return i?n.HALF_FLOAT:(o=t.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===Qc)return n.ALPHA;if(r===Xe)return n.RGBA;if(r===Jc)return n.LUMINANCE;if(r===Zc)return n.LUMINANCE_ALPHA;if(r===Hn)return n.DEPTH_COMPONENT;if(r===Ai)return n.DEPTH_STENCIL;if(r===Nr)return o=t.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===Kc)return n.RED;if(r===ul)return n.RED_INTEGER;if(r===jc)return n.RG;if(r===fl)return n.RG_INTEGER;if(r===dl)return n.RGBA_INTEGER;if(r===js||r===$s||r===tr||r===er)if(l===ee)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===js)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===$s)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===tr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===er)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===js)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===$s)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===tr)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===er)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Fo||r===Oo||r===zo||r===ko)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===Fo)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Oo)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===zo)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===ko)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===pl)return o=t.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Ho||r===qo)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(r===Ho)return l===ee?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===qo)return l===ee?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Go||r===Wo||r===Yo||r===Xo||r===Qo||r===Jo||r===Zo||r===Ko||r===jo||r===$o||r===ta||r===ea||r===na||r===ia)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(r===Go)return l===ee?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Wo)return l===ee?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Yo)return l===ee?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Xo)return l===ee?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Qo)return l===ee?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Jo)return l===ee?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Zo)return l===ee?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Ko)return l===ee?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===jo)return l===ee?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===$o)return l===ee?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===ta)return l===ee?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===ea)return l===ee?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===na)return l===ee?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===ia)return l===ee?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===nr||r===sa||r===ra)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(r===nr)return l===ee?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===sa)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===ra)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===$c||r===oa||r===aa||r===la)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(r===nr)return o.COMPRESSED_RED_RGTC1_EXT;if(r===oa)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===aa)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===la)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===kn?i?n.UNSIGNED_INT_24_8:(o=t.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):n[r]!==void 0?n[r]:null}return{convert:s}}var jr=class extends Ee{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},vn=class extends ze{constructor(){super(),this.isGroup=!0,this.type="Group"}},rm={type:"move"},Vi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let u=e.getJointPose(v,i),f=this._getHandJoint(c,v);u!==null&&(f.matrix.fromArray(u.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=u.radius),f.visible=u!==null}let h=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],d=h.position.distanceTo(p.position),m=.02,x=.005;c.inputState.pinching&&d>m+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=m-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(rm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new vn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},om=`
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

}`,$r=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new Pe,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}render(t,e){if(this.texture!==null){if(this.mesh===null){let i=e.cameras[0].viewport,s=new re({extensions:{fragDepth:!0},vertexShader:om,fragmentShader:am,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new jt(new Yn(20,20),s)}t.render(this.mesh,e)}}reset(){this.texture=null,this.mesh=null}},to=class extends Sn{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,p=null,d=null,m=null,x=null,v=new $r,u=e.getContextAttributes(),f=null,M=null,g=[],b=[],I=new Ot,R=null,C=new Ee;C.layers.enable(1),C.viewport=new xe;let D=new Ee;D.layers.enable(2),D.viewport=new xe;let E=[C,D],y=new jr;y.layers.enable(1),y.layers.enable(2);let A=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let G=g[q];return G===void 0&&(G=new Vi,g[q]=G),G.getTargetRaySpace()},this.getControllerGrip=function(q){let G=g[q];return G===void 0&&(G=new Vi,g[q]=G),G.getGripSpace()},this.getHand=function(q){let G=g[q];return G===void 0&&(G=new Vi,g[q]=G),G.getHandSpace()};function P(q){let G=b.indexOf(q.inputSource);if(G===-1)return;let et=g[G];et!==void 0&&(et.update(q.inputSource,q.frame,c||a),et.dispatchEvent({type:q.type,data:q.inputSource}))}function S(){s.removeEventListener("select",P),s.removeEventListener("selectstart",P),s.removeEventListener("selectend",P),s.removeEventListener("squeeze",P),s.removeEventListener("squeezestart",P),s.removeEventListener("squeezeend",P),s.removeEventListener("end",S),s.removeEventListener("inputsourceschange",B);for(let q=0;q<g.length;q++){let G=b[q];G!==null&&(b[q]=null,g[q].disconnect(G))}A=null,X=null,v.reset(),t.setRenderTarget(f),m=null,d=null,p=null,s=null,M=null,dt.stop(),i.isPresenting=!1,t.setPixelRatio(R),t.setSize(I.width,I.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return p},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(f=t.getRenderTarget(),s.addEventListener("select",P),s.addEventListener("selectstart",P),s.addEventListener("selectend",P),s.addEventListener("squeeze",P),s.addEventListener("squeezestart",P),s.addEventListener("squeezeend",P),s.addEventListener("end",S),s.addEventListener("inputsourceschange",B),u.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(I),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let G={antialias:s.renderState.layers===void 0?u.antialias:!0,alpha:!0,depth:u.depth,stencil:u.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,G),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),M=new ln(m.framebufferWidth,m.framebufferHeight,{format:Xe,type:Mn,colorSpace:t.outputColorSpace,stencilBuffer:u.stencil})}else{let G=null,et=null,pt=null;u.depth&&(pt=u.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,G=u.stencil?Ai:Hn,et=u.stencil?kn:xn);let xt={colorFormat:e.RGBA8,depthFormat:pt,scaleFactor:r};p=new XRWebGLBinding(s,e),d=p.createProjectionLayer(xt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new ln(d.textureWidth,d.textureHeight,{format:Xe,type:Mn,depthTexture:new Ds(d.textureWidth,d.textureHeight,et,void 0,void 0,void 0,void 0,void 0,void 0,G),stencilBuffer:u.stencil,colorSpace:t.outputColorSpace,samples:u.antialias?4:0});let ht=t.properties.get(M);ht.__ignoreDepthValues=d.ignoreDepthValues}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),dt.setContext(s),dt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function B(q){for(let G=0;G<q.removed.length;G++){let et=q.removed[G],pt=b.indexOf(et);pt>=0&&(b[pt]=null,g[pt].disconnect(et))}for(let G=0;G<q.added.length;G++){let et=q.added[G],pt=b.indexOf(et);if(pt===-1){for(let ht=0;ht<g.length;ht++)if(ht>=b.length){b.push(et),pt=ht;break}else if(b[ht]===null){b[ht]=et,pt=ht;break}if(pt===-1)break}let xt=g[pt];xt&&xt.connect(et)}}let U=new F,V=new F;function k(q,G,et){U.setFromMatrixPosition(G.matrixWorld),V.setFromMatrixPosition(et.matrixWorld);let pt=U.distanceTo(V),xt=G.projectionMatrix.elements,ht=et.projectionMatrix.elements,It=xt[14]/(xt[10]-1),wt=xt[14]/(xt[10]+1),z=(xt[9]+1)/xt[5],at=(xt[9]-1)/xt[5],tt=(xt[8]-1)/xt[0],it=(ht[8]+1)/ht[0],nt=It*tt,St=It*it,mt=pt/(-tt+it),Mt=mt*-tt;G.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(Mt),q.translateZ(mt),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert();let Bt=It+mt,T=wt+mt,_=nt-Mt,L=St+(pt-Mt),H=z*wt/T*Bt,Y=at*wt/T*Bt;q.projectionMatrix.makePerspective(_,L,H,Y,Bt,T),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}function O(q,G){G===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(G.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;v.texture!==null&&(q.near=v.depthNear,q.far=v.depthFar),y.near=D.near=C.near=q.near,y.far=D.far=C.far=q.far,(A!==y.near||X!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),A=y.near,X=y.far,C.near=A,C.far=X,D.near=A,D.far=X,C.updateProjectionMatrix(),D.updateProjectionMatrix(),q.updateProjectionMatrix());let G=q.parent,et=y.cameras;O(y,G);for(let pt=0;pt<et.length;pt++)O(et[pt],G);et.length===2?k(y,C,D):y.projectionMatrix.copy(C.projectionMatrix),$(q,y,G)};function $(q,G,et){et===null?q.matrix.copy(G.matrixWorld):(q.matrix.copy(et.matrixWorld),q.matrix.invert(),q.matrix.multiply(G.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(G.projectionMatrix),q.projectionMatrixInverse.copy(G.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Br*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&m===null))return l},this.setFoveation=function(q){l=q,d!==null&&(d.fixedFoveation=q),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=q)},this.hasDepthSensing=function(){return v.texture!==null};let st=null;function rt(q,G){if(h=G.getViewerPose(c||a),x=G,h!==null){let et=h.views;m!==null&&(t.setRenderTargetFramebuffer(M,m.framebuffer),t.setRenderTarget(M));let pt=!1;et.length!==y.cameras.length&&(y.cameras.length=0,pt=!0);for(let ht=0;ht<et.length;ht++){let It=et[ht],wt=null;if(m!==null)wt=m.getViewport(It);else{let at=p.getViewSubImage(d,It);wt=at.viewport,ht===0&&(t.setRenderTargetTextures(M,at.colorTexture,d.ignoreDepthValues?void 0:at.depthStencilTexture),t.setRenderTarget(M))}let z=E[ht];z===void 0&&(z=new Ee,z.layers.enable(ht),z.viewport=new xe,E[ht]=z),z.matrix.fromArray(It.transform.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale),z.projectionMatrix.fromArray(It.projectionMatrix),z.projectionMatrixInverse.copy(z.projectionMatrix).invert(),z.viewport.set(wt.x,wt.y,wt.width,wt.height),ht===0&&(y.matrix.copy(z.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),pt===!0&&y.cameras.push(z)}let xt=s.enabledFeatures;if(xt&&xt.includes("depth-sensing")){let ht=p.getDepthInformation(et[0]);ht&&ht.isValid&&ht.texture&&v.init(t,ht,s.renderState)}}for(let et=0;et<g.length;et++){let pt=b[et],xt=g[et];pt!==null&&xt!==void 0&&xt.update(pt,G,c||a)}v.render(t,y),st&&st(q,G),G.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:G}),x=null}let dt=new yl;dt.setAnimationLoop(rt),this.setAnimationLoop=function(q){st=q},this.dispose=function(){}}},Nn=new cn,lm=new he;function cm(n,t){function e(u,f){u.matrixAutoUpdate===!0&&u.updateMatrix(),f.value.copy(u.matrix)}function i(u,f){f.color.getRGB(u.fogColor.value,vl(n)),f.isFog?(u.fogNear.value=f.near,u.fogFar.value=f.far):f.isFogExp2&&(u.fogDensity.value=f.density)}function s(u,f,M,g,b){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(u,f):f.isMeshToonMaterial?(r(u,f),p(u,f)):f.isMeshPhongMaterial?(r(u,f),h(u,f)):f.isMeshStandardMaterial?(r(u,f),d(u,f),f.isMeshPhysicalMaterial&&m(u,f,b)):f.isMeshMatcapMaterial?(r(u,f),x(u,f)):f.isMeshDepthMaterial?r(u,f):f.isMeshDistanceMaterial?(r(u,f),v(u,f)):f.isMeshNormalMaterial?r(u,f):f.isLineBasicMaterial?(a(u,f),f.isLineDashedMaterial&&o(u,f)):f.isPointsMaterial?l(u,f,M,g):f.isSpriteMaterial?c(u,f):f.isShadowMaterial?(u.color.value.copy(f.color),u.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(u,f){u.opacity.value=f.opacity,f.color&&u.diffuse.value.copy(f.color),f.emissive&&u.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(u.map.value=f.map,e(f.map,u.mapTransform)),f.alphaMap&&(u.alphaMap.value=f.alphaMap,e(f.alphaMap,u.alphaMapTransform)),f.bumpMap&&(u.bumpMap.value=f.bumpMap,e(f.bumpMap,u.bumpMapTransform),u.bumpScale.value=f.bumpScale,f.side===Re&&(u.bumpScale.value*=-1)),f.normalMap&&(u.normalMap.value=f.normalMap,e(f.normalMap,u.normalMapTransform),u.normalScale.value.copy(f.normalScale),f.side===Re&&u.normalScale.value.negate()),f.displacementMap&&(u.displacementMap.value=f.displacementMap,e(f.displacementMap,u.displacementMapTransform),u.displacementScale.value=f.displacementScale,u.displacementBias.value=f.displacementBias),f.emissiveMap&&(u.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,u.emissiveMapTransform)),f.specularMap&&(u.specularMap.value=f.specularMap,e(f.specularMap,u.specularMapTransform)),f.alphaTest>0&&(u.alphaTest.value=f.alphaTest);let M=t.get(f),g=M.envMap,b=M.envMapRotation;if(g&&(u.envMap.value=g,Nn.copy(b),Nn.x*=-1,Nn.y*=-1,Nn.z*=-1,g.isCubeTexture&&g.isRenderTargetTexture===!1&&(Nn.y*=-1,Nn.z*=-1),u.envMapRotation.value.setFromMatrix4(lm.makeRotationFromEuler(Nn)),u.flipEnvMap.value=g.isCubeTexture&&g.isRenderTargetTexture===!1?-1:1,u.reflectivity.value=f.reflectivity,u.ior.value=f.ior,u.refractionRatio.value=f.refractionRatio),f.lightMap){u.lightMap.value=f.lightMap;let I=n._useLegacyLights===!0?Math.PI:1;u.lightMapIntensity.value=f.lightMapIntensity*I,e(f.lightMap,u.lightMapTransform)}f.aoMap&&(u.aoMap.value=f.aoMap,u.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,u.aoMapTransform))}function a(u,f){u.diffuse.value.copy(f.color),u.opacity.value=f.opacity,f.map&&(u.map.value=f.map,e(f.map,u.mapTransform))}function o(u,f){u.dashSize.value=f.dashSize,u.totalSize.value=f.dashSize+f.gapSize,u.scale.value=f.scale}function l(u,f,M,g){u.diffuse.value.copy(f.color),u.opacity.value=f.opacity,u.size.value=f.size*M,u.scale.value=g*.5,f.map&&(u.map.value=f.map,e(f.map,u.uvTransform)),f.alphaMap&&(u.alphaMap.value=f.alphaMap,e(f.alphaMap,u.alphaMapTransform)),f.alphaTest>0&&(u.alphaTest.value=f.alphaTest)}function c(u,f){u.diffuse.value.copy(f.color),u.opacity.value=f.opacity,u.rotation.value=f.rotation,f.map&&(u.map.value=f.map,e(f.map,u.mapTransform)),f.alphaMap&&(u.alphaMap.value=f.alphaMap,e(f.alphaMap,u.alphaMapTransform)),f.alphaTest>0&&(u.alphaTest.value=f.alphaTest)}function h(u,f){u.specular.value.copy(f.specular),u.shininess.value=Math.max(f.shininess,1e-4)}function p(u,f){f.gradientMap&&(u.gradientMap.value=f.gradientMap)}function d(u,f){u.metalness.value=f.metalness,f.metalnessMap&&(u.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,u.metalnessMapTransform)),u.roughness.value=f.roughness,f.roughnessMap&&(u.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,u.roughnessMapTransform)),t.get(f).envMap&&(u.envMapIntensity.value=f.envMapIntensity)}function m(u,f,M){u.ior.value=f.ior,f.sheen>0&&(u.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),u.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(u.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,u.sheenColorMapTransform)),f.sheenRoughnessMap&&(u.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,u.sheenRoughnessMapTransform))),f.clearcoat>0&&(u.clearcoat.value=f.clearcoat,u.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(u.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,u.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(u.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,u.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(u.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,u.clearcoatNormalMapTransform),u.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Re&&u.clearcoatNormalScale.value.negate())),f.iridescence>0&&(u.iridescence.value=f.iridescence,u.iridescenceIOR.value=f.iridescenceIOR,u.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],u.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(u.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,u.iridescenceMapTransform)),f.iridescenceThicknessMap&&(u.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,u.iridescenceThicknessMapTransform))),f.transmission>0&&(u.transmission.value=f.transmission,u.transmissionSamplerMap.value=M.texture,u.transmissionSamplerSize.value.set(M.width,M.height),f.transmissionMap&&(u.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,u.transmissionMapTransform)),u.thickness.value=f.thickness,f.thicknessMap&&(u.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,u.thicknessMapTransform)),u.attenuationDistance.value=f.attenuationDistance,u.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(u.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(u.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,u.anisotropyMapTransform))),u.specularIntensity.value=f.specularIntensity,u.specularColor.value.copy(f.specularColor),f.specularColorMap&&(u.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,u.specularColorMapTransform)),f.specularIntensityMap&&(u.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,u.specularIntensityMapTransform))}function x(u,f){f.matcap&&(u.matcap.value=f.matcap)}function v(u,f){let M=t.get(f).light;u.referencePosition.value.setFromMatrixPosition(M.matrixWorld),u.nearDistance.value=M.shadow.camera.near,u.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function hm(n,t,e,i){let s={},r={},a=[],o=e.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(M,g){let b=g.program;i.uniformBlockBinding(M,b)}function c(M,g){let b=s[M.id];b===void 0&&(x(M),b=h(M),s[M.id]=b,M.addEventListener("dispose",u));let I=g.program;i.updateUBOMapping(M,I);let R=t.render.frame;r[M.id]!==R&&(d(M),r[M.id]=R)}function h(M){let g=p();M.__bindingPointIndex=g;let b=n.createBuffer(),I=M.__size,R=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,I,R),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,g,b),b}function p(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){let g=s[M.id],b=M.uniforms,I=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,g);for(let R=0,C=b.length;R<C;R++){let D=Array.isArray(b[R])?b[R]:[b[R]];for(let E=0,y=D.length;E<y;E++){let A=D[E];if(m(A,R,E,I)===!0){let X=A.__offset,P=Array.isArray(A.value)?A.value:[A.value],S=0;for(let B=0;B<P.length;B++){let U=P[B],V=v(U);typeof U=="number"||typeof U=="boolean"?(A.__data[0]=U,n.bufferSubData(n.UNIFORM_BUFFER,X+S,A.__data)):U.isMatrix3?(A.__data[0]=U.elements[0],A.__data[1]=U.elements[1],A.__data[2]=U.elements[2],A.__data[3]=0,A.__data[4]=U.elements[3],A.__data[5]=U.elements[4],A.__data[6]=U.elements[5],A.__data[7]=0,A.__data[8]=U.elements[6],A.__data[9]=U.elements[7],A.__data[10]=U.elements[8],A.__data[11]=0):(U.toArray(A.__data,S),S+=V.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,X,A.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(M,g,b,I){let R=M.value,C=g+"_"+b;if(I[C]===void 0)return typeof R=="number"||typeof R=="boolean"?I[C]=R:I[C]=R.clone(),!0;{let D=I[C];if(typeof R=="number"||typeof R=="boolean"){if(D!==R)return I[C]=R,!0}else if(D.equals(R)===!1)return D.copy(R),!0}return!1}function x(M){let g=M.uniforms,b=0,I=16;for(let C=0,D=g.length;C<D;C++){let E=Array.isArray(g[C])?g[C]:[g[C]];for(let y=0,A=E.length;y<A;y++){let X=E[y],P=Array.isArray(X.value)?X.value:[X.value];for(let S=0,B=P.length;S<B;S++){let U=P[S],V=v(U),k=b%I;k!==0&&I-k<V.boundary&&(b+=I-k),X.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),X.__offset=b,b+=V.storage}}}let R=b%I;return R>0&&(b+=I-R),M.__size=b,M.__cache={},this}function v(M){let g={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(g.boundary=4,g.storage=4):M.isVector2?(g.boundary=8,g.storage=8):M.isVector3||M.isColor?(g.boundary=16,g.storage=12):M.isVector4?(g.boundary=16,g.storage=16):M.isMatrix3?(g.boundary=48,g.storage=48):M.isMatrix4?(g.boundary=64,g.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),g}function u(M){let g=M.target;g.removeEventListener("dispose",u);let b=a.indexOf(g.__bindingPointIndex);a.splice(b,1),n.deleteBuffer(s[g.id]),delete s[g.id],delete r[g.id]}function f(){for(let M in s)n.deleteBuffer(s[M]);a=[],s={},r={}}return{bind:l,update:c,dispose:f}}var Fi=class{constructor(t={}){let{canvas:e=fh(),context:i=null,depth:s=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1}=t;this.isWebGLRenderer=!0;let d;i!==null?d=i.getContextAttributes().alpha:d=a;let m=new Uint32Array(4),x=new Int32Array(4),v=null,u=null,f=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Fe,this._useLegacyLights=!1,this.toneMapping=_n,this.toneMappingExposure=1;let g=this,b=!1,I=0,R=0,C=null,D=-1,E=null,y=new xe,A=new xe,X=null,P=new Nt(0),S=0,B=e.width,U=e.height,V=1,k=null,O=null,$=new xe(0,0,B,U),st=new xe(0,0,B,U),rt=!1,dt=new Is,q=!1,G=!1,et=null,pt=new he,xt=new Ot,ht=new F,It={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function wt(){return C===null?V:1}let z=i;function at(w,W){for(let K=0;K<w.length;K++){let j=w[K],J=e.getContext(j,W);if(J!==null)return J}return null}try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${go}`),e.addEventListener("webglcontextlost",Qt,!1),e.addEventListener("webglcontextrestored",N,!1),e.addEventListener("webglcontextcreationerror",yt,!1),z===null){let W=["webgl2","webgl","experimental-webgl"];if(g.isWebGL1Renderer===!0&&W.shift(),z=at(W,w),z===null)throw at(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&z instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),z.getShaderPrecisionFormat===void 0&&(z.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let tt,it,nt,St,mt,Mt,Bt,T,_,L,H,Y,Q,ft,_t,ot,ut,Rt,lt,Yt,vt,Et,bt,Ct;function zt(){tt=new bd(z),it=new Ad(z,tt,t),tt.init(it),Et=new sm(z,tt,it),nt=new nm(z,tt,it),St=new Rd(z),mt=new Gp,Mt=new im(z,tt,nt,mt,it,Et,St),Bt=new Md(g),T=new wd(g),_=new Vh(z,it),bt=new vd(z,tt,_,it),L=new Td(z,_,St,bt),H=new Dd(z,L,_,St),lt=new Ld(z,it,Mt),ot=new _d(mt),Y=new qp(g,Bt,T,tt,it,bt,ot),Q=new cm(g,mt),ft=new Yp,_t=new jp(tt,it),Rt=new xd(g,Bt,T,nt,H,d,l),ut=new em(g,H,it),Ct=new hm(z,St,it,nt),Yt=new yd(z,tt,St,it),vt=new Cd(z,tt,St,it),St.programs=Y.programs,g.capabilities=it,g.extensions=tt,g.properties=mt,g.renderLists=ft,g.shadowMap=ut,g.state=nt,g.info=St}zt();let Vt=new to(g,z);this.xr=Vt,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let w=tt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=tt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(w){w!==void 0&&(V=w,this.setSize(B,U,!1))},this.getSize=function(w){return w.set(B,U)},this.setSize=function(w,W,K=!0){if(Vt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=w,U=W,e.width=Math.floor(w*V),e.height=Math.floor(W*V),K===!0&&(e.style.width=w+"px",e.style.height=W+"px"),this.setViewport(0,0,w,W)},this.getDrawingBufferSize=function(w){return w.set(B*V,U*V).floor()},this.setDrawingBufferSize=function(w,W,K){B=w,U=W,V=K,e.width=Math.floor(w*K),e.height=Math.floor(W*K),this.setViewport(0,0,w,W)},this.getCurrentViewport=function(w){return w.copy(y)},this.getViewport=function(w){return w.copy($)},this.setViewport=function(w,W,K,j){w.isVector4?$.set(w.x,w.y,w.z,w.w):$.set(w,W,K,j),nt.viewport(y.copy($).multiplyScalar(V).round())},this.getScissor=function(w){return w.copy(st)},this.setScissor=function(w,W,K,j){w.isVector4?st.set(w.x,w.y,w.z,w.w):st.set(w,W,K,j),nt.scissor(A.copy(st).multiplyScalar(V).round())},this.getScissorTest=function(){return rt},this.setScissorTest=function(w){nt.setScissorTest(rt=w)},this.setOpaqueSort=function(w){k=w},this.setTransparentSort=function(w){O=w},this.getClearColor=function(w){return w.copy(Rt.getClearColor())},this.setClearColor=function(){Rt.setClearColor.apply(Rt,arguments)},this.getClearAlpha=function(){return Rt.getClearAlpha()},this.setClearAlpha=function(){Rt.setClearAlpha.apply(Rt,arguments)},this.clear=function(w=!0,W=!0,K=!0){let j=0;if(w){let J=!1;if(C!==null){let Tt=C.texture.format;J=Tt===dl||Tt===fl||Tt===ul}if(J){let Tt=C.texture.type,Lt=Tt===Mn||Tt===xn||Tt===xo||Tt===kn||Tt===cl||Tt===hl,Dt=Rt.getClearColor(),Ut=Rt.getClearAlpha(),Wt=Dt.r,Ft=Dt.g,kt=Dt.b;Lt?(m[0]=Wt,m[1]=Ft,m[2]=kt,m[3]=Ut,z.clearBufferuiv(z.COLOR,0,m)):(x[0]=Wt,x[1]=Ft,x[2]=kt,x[3]=Ut,z.clearBufferiv(z.COLOR,0,x))}else j|=z.COLOR_BUFFER_BIT}W&&(j|=z.DEPTH_BUFFER_BIT),K&&(j|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Qt,!1),e.removeEventListener("webglcontextrestored",N,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),ft.dispose(),_t.dispose(),mt.dispose(),Bt.dispose(),T.dispose(),H.dispose(),bt.dispose(),Ct.dispose(),Y.dispose(),Vt.dispose(),Vt.removeEventListener("sessionstart",_e),Vt.removeEventListener("sessionend",Zt),et&&(et.dispose(),et=null),le.stop()};function Qt(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function N(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let w=St.autoReset,W=ut.enabled,K=ut.autoUpdate,j=ut.needsUpdate,J=ut.type;zt(),St.autoReset=w,ut.enabled=W,ut.autoUpdate=K,ut.needsUpdate=j,ut.type=J}function yt(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Z(w){let W=w.target;W.removeEventListener("dispose",Z),gt(W)}function gt(w){ct(w),mt.remove(w)}function ct(w){let W=mt.get(w).programs;W!==void 0&&(W.forEach(function(K){Y.releaseProgram(K)}),w.isShaderMaterial&&Y.releaseShaderCache(w))}this.renderBufferDirect=function(w,W,K,j,J,Tt){W===null&&(W=It);let Lt=J.isMesh&&J.matrixWorld.determinant()<0,Dt=Hi(w,W,K,j,J);nt.setMaterial(j,Lt);let Ut=K.index,Wt=1;if(j.wireframe===!0){if(Ut=L.getWireframeAttribute(K),Ut===void 0)return;Wt=2}let Ft=K.drawRange,kt=K.attributes.position,oe=Ft.start*Wt,De=(Ft.start+Ft.count)*Wt;Tt!==null&&(oe=Math.max(oe,Tt.start*Wt),De=Math.min(De,(Tt.start+Tt.count)*Wt)),Ut!==null?(oe=Math.max(oe,0),De=Math.min(De,Ut.count)):kt!=null&&(oe=Math.max(oe,0),De=Math.min(De,kt.count));let de=De-oe;if(de<0||de===1/0)return;bt.setup(J,j,Dt,K,Ut);let je,se=Yt;if(Ut!==null&&(je=_.get(Ut),se=vt,se.setIndex(je)),J.isMesh)j.wireframe===!0?(nt.setLineWidth(j.wireframeLinewidth*wt()),se.setMode(z.LINES)):se.setMode(z.TRIANGLES);else if(J.isLine){let Ht=j.linewidth;Ht===void 0&&(Ht=1),nt.setLineWidth(Ht*wt()),J.isLineSegments?se.setMode(z.LINES):J.isLineLoop?se.setMode(z.LINE_LOOP):se.setMode(z.LINE_STRIP)}else J.isPoints?se.setMode(z.POINTS):J.isSprite&&se.setMode(z.TRIANGLES);if(J.isBatchedMesh)se.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else if(J.isInstancedMesh)se.renderInstances(oe,de,J.count);else if(K.isInstancedBufferGeometry){let Ht=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Xs=Math.min(K.instanceCount,Ht);se.renderInstances(oe,de,Xs)}else se.render(oe,de)};function Pt(w,W,K){w.transparent===!0&&w.side===ge&&w.forceSinglePass===!1?(w.side=Re,w.needsUpdate=!0,Cn(w,W,K),w.side=Ke,w.needsUpdate=!0,Cn(w,W,K),w.side=ge):Cn(w,W,K)}this.compile=function(w,W,K=null){K===null&&(K=w),u=_t.get(K),u.init(),M.push(u),K.traverseVisible(function(J){J.isLight&&J.layers.test(W.layers)&&(u.pushLight(J),J.castShadow&&u.pushShadow(J))}),w!==K&&w.traverseVisible(function(J){J.isLight&&J.layers.test(W.layers)&&(u.pushLight(J),J.castShadow&&u.pushShadow(J))}),u.setupLights(g._useLegacyLights);let j=new Set;return w.traverse(function(J){let Tt=J.material;if(Tt)if(Array.isArray(Tt))for(let Lt=0;Lt<Tt.length;Lt++){let Dt=Tt[Lt];Pt(Dt,K,J),j.add(Dt)}else Pt(Tt,K,J),j.add(Tt)}),M.pop(),u=null,j},this.compileAsync=function(w,W,K=null){let j=this.compile(w,W,K);return new Promise(J=>{function Tt(){if(j.forEach(function(Lt){mt.get(Lt).currentProgram.isReady()&&j.delete(Lt)}),j.size===0){J(w);return}setTimeout(Tt,10)}tt.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let Xt=null;function ae(w){Xt&&Xt(w)}function _e(){le.stop()}function Zt(){le.start()}let le=new yl;le.setAnimationLoop(ae),typeof self<"u"&&le.setContext(self),this.setAnimationLoop=function(w){Xt=w,Vt.setAnimationLoop(w),w===null?le.stop():le.start()},Vt.addEventListener("sessionstart",_e),Vt.addEventListener("sessionend",Zt),this.render=function(w,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),Vt.enabled===!0&&Vt.isPresenting===!0&&(Vt.cameraAutoUpdate===!0&&Vt.updateCamera(W),W=Vt.getCamera()),w.isScene===!0&&w.onBeforeRender(g,w,W,C),u=_t.get(w,M.length),u.init(),M.push(u),pt.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),dt.setFromProjectionMatrix(pt),G=this.localClippingEnabled,q=ot.init(this.clippingPlanes,G),v=ft.get(w,f.length),v.init(),f.push(v),we(w,W,0,g.sortObjects),v.finish(),g.sortObjects===!0&&v.sort(k,O),this.info.render.frame++,q===!0&&ot.beginShadows();let K=u.state.shadowsArray;if(ut.render(K,w,W),q===!0&&ot.endShadows(),this.info.autoReset===!0&&this.info.reset(),(Vt.enabled===!1||Vt.isPresenting===!1||Vt.hasDepthSensing()===!1)&&Rt.render(v,w),u.setupLights(g._useLegacyLights),W.isArrayCamera){let j=W.cameras;for(let J=0,Tt=j.length;J<Tt;J++){let Lt=j[J];te(v,w,Lt,Lt.viewport)}}else te(v,w,W);C!==null&&(Mt.updateMultisampleRenderTarget(C),Mt.updateRenderTargetMipmap(C)),w.isScene===!0&&w.onAfterRender(g,w,W),bt.resetDefaultState(),D=-1,E=null,M.pop(),M.length>0?u=M[M.length-1]:u=null,f.pop(),f.length>0?v=f[f.length-1]:v=null};function we(w,W,K,j){if(w.visible===!1)return;if(w.layers.test(W.layers)){if(w.isGroup)K=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(W);else if(w.isLight)u.pushLight(w),w.castShadow&&u.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||dt.intersectsSprite(w)){j&&ht.setFromMatrixPosition(w.matrixWorld).applyMatrix4(pt);let Lt=H.update(w),Dt=w.material;Dt.visible&&v.push(w,Lt,Dt,K,ht.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||dt.intersectsObject(w))){let Lt=H.update(w),Dt=w.material;if(j&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),ht.copy(w.boundingSphere.center)):(Lt.boundingSphere===null&&Lt.computeBoundingSphere(),ht.copy(Lt.boundingSphere.center)),ht.applyMatrix4(w.matrixWorld).applyMatrix4(pt)),Array.isArray(Dt)){let Ut=Lt.groups;for(let Wt=0,Ft=Ut.length;Wt<Ft;Wt++){let kt=Ut[Wt],oe=Dt[kt.materialIndex];oe&&oe.visible&&v.push(w,Lt,oe,K,ht.z,kt)}}else Dt.visible&&v.push(w,Lt,Dt,K,ht.z,null)}}let Tt=w.children;for(let Lt=0,Dt=Tt.length;Lt<Dt;Lt++)we(Tt[Lt],W,K,j)}function te(w,W,K,j){let J=w.opaque,Tt=w.transmissive,Lt=w.transparent;u.setupLightsView(K),q===!0&&ot.setGlobalState(g.clippingPlanes,K),Tt.length>0&&Le(J,Tt,W,K),j&&nt.viewport(y.copy(j)),J.length>0&&He(J,W,K),Tt.length>0&&He(Tt,W,K),Lt.length>0&&He(Lt,W,K),nt.buffers.depth.setTest(!0),nt.buffers.depth.setMask(!0),nt.buffers.color.setMask(!0),nt.setPolygonOffset(!1)}function Le(w,W,K,j){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;let Tt=it.isWebGL2;et===null&&(et=new ln(1,1,{generateMipmaps:!0,type:tt.has("EXT_color_buffer_half_float")?Ui:Mn,minFilter:zn,samples:Tt?4:0})),g.getDrawingBufferSize(xt),Tt?et.setSize(xt.x,xt.y):et.setSize(Fr(xt.x),Fr(xt.y));let Lt=g.getRenderTarget();g.setRenderTarget(et),g.getClearColor(P),S=g.getClearAlpha(),S<1&&g.setClearColor(16777215,.5),g.clear();let Dt=g.toneMapping;g.toneMapping=_n,He(w,K,j),Mt.updateMultisampleRenderTarget(et),Mt.updateRenderTargetMipmap(et);let Ut=!1;for(let Wt=0,Ft=W.length;Wt<Ft;Wt++){let kt=W[Wt],oe=kt.object,De=kt.geometry,de=kt.material,je=kt.group;if(de.side===ge&&oe.layers.test(j.layers)){let se=de.side;de.side=Re,de.needsUpdate=!0,hn(oe,K,j,De,de,je),de.side=se,de.needsUpdate=!0,Ut=!0}}Ut===!0&&(Mt.updateMultisampleRenderTarget(et),Mt.updateRenderTargetMipmap(et)),g.setRenderTarget(Lt),g.setClearColor(P,S),g.toneMapping=Dt}function He(w,W,K){let j=W.isScene===!0?W.overrideMaterial:null;for(let J=0,Tt=w.length;J<Tt;J++){let Lt=w[J],Dt=Lt.object,Ut=Lt.geometry,Wt=j===null?Lt.material:j,Ft=Lt.group;Dt.layers.test(K.layers)&&hn(Dt,W,K,Ut,Wt,Ft)}}function hn(w,W,K,j,J,Tt){w.onBeforeRender(g,W,K,j,J,Tt),w.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),J.onBeforeRender(g,W,K,j,w,Tt),J.transparent===!0&&J.side===ge&&J.forceSinglePass===!1?(J.side=Re,J.needsUpdate=!0,g.renderBufferDirect(K,W,j,J,w,Tt),J.side=Ke,J.needsUpdate=!0,g.renderBufferDirect(K,W,j,J,w,Tt),J.side=ge):g.renderBufferDirect(K,W,j,J,w,Tt),w.onAfterRender(g,W,K,j,J,Tt)}function Cn(w,W,K){W.isScene!==!0&&(W=It);let j=mt.get(w),J=u.state.lights,Tt=u.state.shadowsArray,Lt=J.state.version,Dt=Y.getParameters(w,J.state,Tt,W,K),Ut=Y.getProgramCacheKey(Dt),Wt=j.programs;j.environment=w.isMeshStandardMaterial?W.environment:null,j.fog=W.fog,j.envMap=(w.isMeshStandardMaterial?T:Bt).get(w.envMap||j.environment),j.envMapRotation=j.environment!==null&&w.envMap===null?W.environmentRotation:w.envMapRotation,Wt===void 0&&(w.addEventListener("dispose",Z),Wt=new Map,j.programs=Wt);let Ft=Wt.get(Ut);if(Ft!==void 0){if(j.currentProgram===Ft&&j.lightsStateVersion===Lt)return bi(w,Dt),Ft}else Dt.uniforms=Y.getUniforms(w),w.onBuild(K,Dt,g),w.onBeforeCompile(Dt,g),Ft=Y.acquireProgram(Dt,Ut),Wt.set(Ut,Ft),j.uniforms=Dt.uniforms;let kt=j.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(kt.clippingPlanes=ot.uniform),bi(w,Dt),j.needsLights=Gi(w),j.lightsStateVersion=Lt,j.needsLights&&(kt.ambientLightColor.value=J.state.ambient,kt.lightProbe.value=J.state.probe,kt.directionalLights.value=J.state.directional,kt.directionalLightShadows.value=J.state.directionalShadow,kt.spotLights.value=J.state.spot,kt.spotLightShadows.value=J.state.spotShadow,kt.rectAreaLights.value=J.state.rectArea,kt.ltc_1.value=J.state.rectAreaLTC1,kt.ltc_2.value=J.state.rectAreaLTC2,kt.pointLights.value=J.state.point,kt.pointLightShadows.value=J.state.pointShadow,kt.hemisphereLights.value=J.state.hemi,kt.directionalShadowMap.value=J.state.directionalShadowMap,kt.directionalShadowMatrix.value=J.state.directionalShadowMatrix,kt.spotShadowMap.value=J.state.spotShadowMap,kt.spotLightMatrix.value=J.state.spotLightMatrix,kt.spotLightMap.value=J.state.spotLightMap,kt.pointShadowMap.value=J.state.pointShadowMap,kt.pointShadowMatrix.value=J.state.pointShadowMatrix),j.currentProgram=Ft,j.uniformsList=null,Ft}function wi(w){if(w.uniformsList===null){let W=w.currentProgram.getUniforms();w.uniformsList=xi.seqWithValue(W.seq,w.uniforms)}return w.uniformsList}function bi(w,W){let K=mt.get(w);K.outputColorSpace=W.outputColorSpace,K.batching=W.batching,K.instancing=W.instancing,K.instancingColor=W.instancingColor,K.instancingMorph=W.instancingMorph,K.skinning=W.skinning,K.morphTargets=W.morphTargets,K.morphNormals=W.morphNormals,K.morphColors=W.morphColors,K.morphTargetsCount=W.morphTargetsCount,K.numClippingPlanes=W.numClippingPlanes,K.numIntersection=W.numClipIntersection,K.vertexAlphas=W.vertexAlphas,K.vertexTangents=W.vertexTangents,K.toneMapping=W.toneMapping}function Hi(w,W,K,j,J){W.isScene!==!0&&(W=It),Mt.resetTextureUnits();let Tt=W.fog,Lt=j.isMeshStandardMaterial?W.environment:null,Dt=C===null?g.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:wn,Ut=(j.isMeshStandardMaterial?T:Bt).get(j.envMap||Lt),Wt=j.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,Ft=!!K.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),kt=!!K.morphAttributes.position,oe=!!K.morphAttributes.normal,De=!!K.morphAttributes.color,de=_n;j.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(de=g.toneMapping);let je=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,se=je!==void 0?je.length:0,Ht=mt.get(j),Xs=u.state.lights;if(q===!0&&(G===!0||w!==E)){let Ne=w===E&&j.id===D;ot.setState(j,w,Ne)}let ne=!1;j.version===Ht.__version?(Ht.needsLights&&Ht.lightsStateVersion!==Xs.state.version||Ht.outputColorSpace!==Dt||J.isBatchedMesh&&Ht.batching===!1||!J.isBatchedMesh&&Ht.batching===!0||J.isInstancedMesh&&Ht.instancing===!1||!J.isInstancedMesh&&Ht.instancing===!0||J.isSkinnedMesh&&Ht.skinning===!1||!J.isSkinnedMesh&&Ht.skinning===!0||J.isInstancedMesh&&Ht.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Ht.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Ht.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Ht.instancingMorph===!1&&J.morphTexture!==null||Ht.envMap!==Ut||j.fog===!0&&Ht.fog!==Tt||Ht.numClippingPlanes!==void 0&&(Ht.numClippingPlanes!==ot.numPlanes||Ht.numIntersection!==ot.numIntersection)||Ht.vertexAlphas!==Wt||Ht.vertexTangents!==Ft||Ht.morphTargets!==kt||Ht.morphNormals!==oe||Ht.morphColors!==De||Ht.toneMapping!==de||it.isWebGL2===!0&&Ht.morphTargetsCount!==se)&&(ne=!0):(ne=!0,Ht.__version=j.version);let Rn=Ht.currentProgram;ne===!0&&(Rn=Cn(j,W,J));let Ro=!1,Ti=!1,Qs=!1,ve=Rn.getUniforms(),Pn=Ht.uniforms;if(nt.useProgram(Rn.program)&&(Ro=!0,Ti=!0,Qs=!0),j.id!==D&&(D=j.id,Ti=!0),Ro||E!==w){ve.setValue(z,"projectionMatrix",w.projectionMatrix),ve.setValue(z,"viewMatrix",w.matrixWorldInverse);let Ne=ve.map.cameraPosition;Ne!==void 0&&Ne.setValue(z,ht.setFromMatrixPosition(w.matrixWorld)),it.logarithmicDepthBuffer&&ve.setValue(z,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&ve.setValue(z,"isOrthographic",w.isOrthographicCamera===!0),E!==w&&(E=w,Ti=!0,Qs=!0)}if(J.isSkinnedMesh){ve.setOptional(z,J,"bindMatrix"),ve.setOptional(z,J,"bindMatrixInverse");let Ne=J.skeleton;Ne&&(it.floatVertexTextures?(Ne.boneTexture===null&&Ne.computeBoneTexture(),ve.setValue(z,"boneTexture",Ne.boneTexture,Mt)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}J.isBatchedMesh&&(ve.setOptional(z,J,"batchingTexture"),ve.setValue(z,"batchingTexture",J._matricesTexture,Mt));let Js=K.morphAttributes;if((Js.position!==void 0||Js.normal!==void 0||Js.color!==void 0&&it.isWebGL2===!0)&&lt.update(J,K,Rn),(Ti||Ht.receiveShadow!==J.receiveShadow)&&(Ht.receiveShadow=J.receiveShadow,ve.setValue(z,"receiveShadow",J.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(Pn.envMap.value=Ut,Pn.flipEnvMap.value=Ut.isCubeTexture&&Ut.isRenderTargetTexture===!1?-1:1),Ti&&(ve.setValue(z,"toneMappingExposure",g.toneMappingExposure),Ht.needsLights&&qi(Pn,Qs),Tt&&j.fog===!0&&Q.refreshFogUniforms(Pn,Tt),Q.refreshMaterialUniforms(Pn,j,V,U,et),xi.upload(z,wi(Ht),Pn,Mt)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(xi.upload(z,wi(Ht),Pn,Mt),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&ve.setValue(z,"center",J.center),ve.setValue(z,"modelViewMatrix",J.modelViewMatrix),ve.setValue(z,"normalMatrix",J.normalMatrix),ve.setValue(z,"modelMatrix",J.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){let Ne=j.uniformsGroups;for(let Zs=0,hc=Ne.length;Zs<hc;Zs++)if(it.isWebGL2){let Po=Ne[Zs];Ct.update(Po,Rn),Ct.bind(Po,Rn)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Rn}function qi(w,W){w.ambientLightColor.needsUpdate=W,w.lightProbe.needsUpdate=W,w.directionalLights.needsUpdate=W,w.directionalLightShadows.needsUpdate=W,w.pointLights.needsUpdate=W,w.pointLightShadows.needsUpdate=W,w.spotLights.needsUpdate=W,w.spotLightShadows.needsUpdate=W,w.rectAreaLights.needsUpdate=W,w.hemisphereLights.needsUpdate=W}function Gi(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(w,W,K){mt.get(w.texture).__webglTexture=W,mt.get(w.depthTexture).__webglTexture=K;let j=mt.get(w);j.__hasExternalTextures=!0,j.__autoAllocateDepthBuffer=K===void 0,j.__autoAllocateDepthBuffer||tt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),j.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,W){let K=mt.get(w);K.__webglFramebuffer=W,K.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(w,W=0,K=0){C=w,I=W,R=K;let j=!0,J=null,Tt=!1,Lt=!1;if(w){let Ut=mt.get(w);Ut.__useDefaultFramebuffer!==void 0?(nt.bindFramebuffer(z.FRAMEBUFFER,null),j=!1):Ut.__webglFramebuffer===void 0?Mt.setupRenderTarget(w):Ut.__hasExternalTextures&&Mt.rebindTextures(w,mt.get(w.texture).__webglTexture,mt.get(w.depthTexture).__webglTexture);let Wt=w.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(Lt=!0);let Ft=mt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ft[W])?J=Ft[W][K]:J=Ft[W],Tt=!0):it.isWebGL2&&w.samples>0&&Mt.useMultisampledRTT(w)===!1?J=mt.get(w).__webglMultisampledFramebuffer:Array.isArray(Ft)?J=Ft[K]:J=Ft,y.copy(w.viewport),A.copy(w.scissor),X=w.scissorTest}else y.copy($).multiplyScalar(V).floor(),A.copy(st).multiplyScalar(V).floor(),X=rt;if(nt.bindFramebuffer(z.FRAMEBUFFER,J)&&it.drawBuffers&&j&&nt.drawBuffers(w,J),nt.viewport(y),nt.scissor(A),nt.setScissorTest(X),Tt){let Ut=mt.get(w.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+W,Ut.__webglTexture,K)}else if(Lt){let Ut=mt.get(w.texture),Wt=W||0;z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ut.__webglTexture,K||0,Wt)}D=-1},this.readRenderTargetPixels=function(w,W,K,j,J,Tt,Lt){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=mt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Lt!==void 0&&(Dt=Dt[Lt]),Dt){nt.bindFramebuffer(z.FRAMEBUFFER,Dt);try{let Ut=w.texture,Wt=Ut.format,Ft=Ut.type;if(Wt!==Xe&&Et.convert(Wt)!==z.getParameter(z.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let kt=Ft===Ui&&(tt.has("EXT_color_buffer_half_float")||it.isWebGL2&&tt.has("EXT_color_buffer_float"));if(Ft!==Mn&&Et.convert(Ft)!==z.getParameter(z.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Ft===on&&(it.isWebGL2||tt.has("OES_texture_float")||tt.has("WEBGL_color_buffer_float")))&&!kt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=w.width-j&&K>=0&&K<=w.height-J&&z.readPixels(W,K,j,J,Et.convert(Wt),Et.convert(Ft),Tt)}finally{let Ut=C!==null?mt.get(C).__webglFramebuffer:null;nt.bindFramebuffer(z.FRAMEBUFFER,Ut)}}},this.copyFramebufferToTexture=function(w,W,K=0){let j=Math.pow(2,-K),J=Math.floor(W.image.width*j),Tt=Math.floor(W.image.height*j);Mt.setTexture2D(W,0),z.copyTexSubImage2D(z.TEXTURE_2D,K,0,0,w.x,w.y,J,Tt),nt.unbindTexture()},this.copyTextureToTexture=function(w,W,K,j=0){let J=W.image.width,Tt=W.image.height,Lt=Et.convert(K.format),Dt=Et.convert(K.type);Mt.setTexture2D(K,0),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,K.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,K.unpackAlignment),W.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,j,w.x,w.y,J,Tt,Lt,Dt,W.image.data):W.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,j,w.x,w.y,W.mipmaps[0].width,W.mipmaps[0].height,Lt,W.mipmaps[0].data):z.texSubImage2D(z.TEXTURE_2D,j,w.x,w.y,Lt,Dt,W.image),j===0&&K.generateMipmaps&&z.generateMipmap(z.TEXTURE_2D),nt.unbindTexture()},this.copyTextureToTexture3D=function(w,W,K,j,J=0){if(g.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Tt=Math.round(w.max.x-w.min.x),Lt=Math.round(w.max.y-w.min.y),Dt=w.max.z-w.min.z+1,Ut=Et.convert(j.format),Wt=Et.convert(j.type),Ft;if(j.isData3DTexture)Mt.setTexture3D(j,0),Ft=z.TEXTURE_3D;else if(j.isDataArrayTexture||j.isCompressedArrayTexture)Mt.setTexture2DArray(j,0),Ft=z.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,j.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,j.unpackAlignment);let kt=z.getParameter(z.UNPACK_ROW_LENGTH),oe=z.getParameter(z.UNPACK_IMAGE_HEIGHT),De=z.getParameter(z.UNPACK_SKIP_PIXELS),de=z.getParameter(z.UNPACK_SKIP_ROWS),je=z.getParameter(z.UNPACK_SKIP_IMAGES),se=K.isCompressedTexture?K.mipmaps[J]:K.image;z.pixelStorei(z.UNPACK_ROW_LENGTH,se.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,se.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,w.min.x),z.pixelStorei(z.UNPACK_SKIP_ROWS,w.min.y),z.pixelStorei(z.UNPACK_SKIP_IMAGES,w.min.z),K.isDataTexture||K.isData3DTexture?z.texSubImage3D(Ft,J,W.x,W.y,W.z,Tt,Lt,Dt,Ut,Wt,se.data):j.isCompressedArrayTexture?z.compressedTexSubImage3D(Ft,J,W.x,W.y,W.z,Tt,Lt,Dt,Ut,se.data):z.texSubImage3D(Ft,J,W.x,W.y,W.z,Tt,Lt,Dt,Ut,Wt,se),z.pixelStorei(z.UNPACK_ROW_LENGTH,kt),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,oe),z.pixelStorei(z.UNPACK_SKIP_PIXELS,De),z.pixelStorei(z.UNPACK_SKIP_ROWS,de),z.pixelStorei(z.UNPACK_SKIP_IMAGES,je),J===0&&j.generateMipmaps&&z.generateMipmap(Ft),nt.unbindTexture()},this.initTexture=function(w){w.isCubeTexture?Mt.setTextureCube(w,0):w.isData3DTexture?Mt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Mt.setTexture2DArray(w,0):Mt.setTexture2D(w,0),nt.unbindTexture()},this.resetState=function(){I=0,R=0,C=null,nt.reset(),bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return an}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===vo?"display-p3":"srgb",e.unpackColorSpace=Kt.workingColorSpace===Fs?"display-p3":"srgb"}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: three-lighting-guide"),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: three-lighting-guide"),this._useLegacyLights=t}},eo=class extends Fi{};eo.prototype.isWebGL1Renderer=!0;var Vs=class extends ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new cn,this.environmentRotation=new cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var no=class extends Gn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Nt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},el=new he,io=new Ni,fs=new _i,ds=new F,Us=class extends ze{constructor(t=new $t,e=new no){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),fs.copy(i.boundingSphere),fs.applyMatrix4(s),fs.radius+=r,t.ray.intersectsSphere(fs)===!1)return;el.copy(s).invert(),io.copy(t.ray).applyMatrix4(el);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,p=i.attributes.position;if(c!==null){let d=Math.max(0,a.start),m=Math.min(c.count,a.start+a.count);for(let x=d,v=m;x<v;x++){let u=c.getX(x);ds.fromBufferAttribute(p,u),nl(ds,u,l,s,t,e,this)}}else{let d=Math.max(0,a.start),m=Math.min(p.count,a.start+a.count);for(let x=d,v=m;x<v;x++)ds.fromBufferAttribute(p,x),nl(ds,x,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function nl(n,t,e,i,s,r,a){let o=io.distanceSqToPoint(n);if(o<e){let l=new F;io.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,object:a})}}var Oi=class n extends $t{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new F,h=new Ot;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let p=0,d=3;p<=e;p++,d+=3){let m=i+p/e*s;c.x=t*Math.cos(m),c.y=t*Math.sin(m),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let p=1;p<=e;p++)r.push(p,p+1,0);this.setIndex(r),this.setAttribute("position",new Oe(a,3)),this.setAttribute("normal",new Oe(o,3)),this.setAttribute("uv",new Oe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}};function ps(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function um(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Si=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},so=class extends Si{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ca,endingEnd:ca}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ha:r=t,o=2*e-i;break;case ua:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case ha:a=t,l=2*i-e;break;case ua:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,p=this._offsetNext,d=this._weightPrev,m=this._weightNext,x=(i-e)/(s-e),v=x*x,u=v*x,f=-d*u+2*d*v-d*x,M=(1+d)*u+(-1.5-2*d)*v+(-.5+d)*x+1,g=(-1-m)*u+(1.5+m)*v+.5*x,b=m*u-m*v;for(let I=0;I!==o;++I)r[I]=f*a[h+I]+M*a[c+I]+g*a[l+I]+b*a[p+I];return r}},ro=class extends Si{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),p=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*p+a[l+d]*h;return r}},oo=class extends Si{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Qe=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ps(e,this.TimeBufferType),this.values=ps(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:ps(t.times,Array),values:ps(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new oo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ro(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new so(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case gs:e=this.InterpolantFactoryMethodDiscrete;break;case xs:e=this.InterpolantFactoryMethodLinear;break;case ir:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return gs;case this.InterpolantFactoryMethodLinear:return xs;case this.InterpolantFactoryMethodSmooth:return ir}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&um(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ir,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let p=o*i,d=p-i,m=p+i;for(let x=0;x!==i;++x){let v=e[p+x];if(v!==e[d+x]||v!==e[m+x]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let p=o*i,d=a*i;for(let m=0;m!==i;++m)e[d+m]=e[p+m]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Qe.prototype.TimeBufferType=Float32Array;Qe.prototype.ValueBufferType=Float32Array;Qe.prototype.DefaultInterpolation=xs;var Xn=class extends Qe{};Xn.prototype.ValueTypeName="bool";Xn.prototype.ValueBufferType=Array;Xn.prototype.DefaultInterpolation=gs;Xn.prototype.InterpolantFactoryMethodLinear=void 0;Xn.prototype.InterpolantFactoryMethodSmooth=void 0;var ao=class extends Qe{};ao.prototype.ValueTypeName="color";var lo=class extends Qe{};lo.prototype.ValueTypeName="number";var co=class extends Si{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)En.slerpFlat(r,0,a,c-o,a,c,l);return r}},zi=class extends Qe{InterpolantFactoryMethodLinear(t){return new co(this.times,this.values,this.getValueSize(),t)}};zi.prototype.ValueTypeName="quaternion";zi.prototype.DefaultInterpolation=xs;zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Qn=class extends Qe{};Qn.prototype.ValueTypeName="string";Qn.prototype.ValueBufferType=Array;Qn.prototype.DefaultInterpolation=gs;Qn.prototype.InterpolantFactoryMethodLinear=void 0;Qn.prototype.InterpolantFactoryMethodSmooth=void 0;var ho=class extends Qe{};ho.prototype.ValueTypeName="vector";var uo=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,p){return c.push(h,p),this},this.removeHandler=function(h){let p=c.indexOf(h);return p!==-1&&c.splice(p,2),this},this.getHandler=function(h){for(let p=0,d=c.length;p<d;p+=2){let m=c[p],x=c[p+1];if(m.global&&(m.lastIndex=0),m.test(h))return x}return null}}},fm=new uo,fo=class{constructor(t){this.manager=t!==void 0?t:fm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};fo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ao="\\[\\]\\.:\\/",dm=new RegExp("["+Ao+"]","g"),_o="[^"+Ao+"]",pm="[^"+Ao.replace("\\.","")+"]",mm=/((?:WC+[\/:])*)/.source.replace("WC",_o),gm=/(WCOD+)?/.source.replace("WCOD",pm),xm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_o),vm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_o),ym=new RegExp("^"+mm+gm+xm+vm+"$"),Am=["material","materials","bones","map"],po=class{constructor(t,e,i){let s=i||ie.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},ie=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(dm,"")}static parseTrackName(t){let e=ym.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Am.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ie.Composite=po;ie.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ie.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ie.prototype.GetterByBindingType=[ie.prototype._getValue_direct,ie.prototype._getValue_array,ie.prototype._getValue_arrayElement,ie.prototype._getValue_toArray];ie.prototype.SetterByBindingTypeAndVersioning=[[ie.prototype._setValue_direct,ie.prototype._setValue_direct_setNeedsUpdate,ie.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ie.prototype._setValue_array,ie.prototype._setValue_array_setNeedsUpdate,ie.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ie.prototype._setValue_arrayElement,ie.prototype._setValue_arrayElement_setNeedsUpdate,ie.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ie.prototype._setValue_fromArray,ie.prototype._setValue_fromArray_setNeedsUpdate,ie.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Bm=new Float32Array(1);var il=new he,Ns=class{constructor(t,e,i=0,s=1/0){this.ray=new Ni(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Bi,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return il.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(il),this}intersectObject(t,e=!0,i=[]){return mo(t,this,i,e),i.sort(sl),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)mo(t[s],this,i,e);return i.sort(sl),i}};function sl(n,t){return n.distance-t.distance}function mo(n,t,e,i){if(n.layers.test(t.layers)&&n.raycast(t,e),i===!0){let s=n.children;for(let r=0,a=s.length;r<a;r++)mo(s[r],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:go}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=go);function wl(){let n=Object.create(null);return{on(t,e){return n[t]||(n[t]=[]),n[t].push(e),function(){let s=n[t];if(!s)return;let r=s.indexOf(e);r>=0&&s.splice(r,1)}},emit(t,e){let i=n[t];if(!(!i||!i.length))for(let s=0;s<i.length;s++)i[s](e)}}}var ks="naiwa_gapao_v1",Hs=["meat","egg","curry","cucumber","rice"];function bl(){let n=Date.now();return{v:4,bites:0,byFood:{rice:0,meat:0,egg:0,cucumber:0,curry:0},clears:0,bestCombo:0,naiwaCoins:0,totalSpent:0,billsPaid:0,sessions:1,firstTs:n,lastTs:n,muted:!1,quality:"auto",onboarded:!1}}function _m(n){let t=bl();if(!n||typeof n!="object")return t;if(typeof n.bites=="number"&&n.bites>=0&&(t.bites=Math.floor(n.bites)),n.byFood&&typeof n.byFood=="object")for(let e=0;e<Hs.length;e++){let i=Hs[e];typeof n.byFood[i]=="number"&&n.byFood[i]>=0&&(t.byFood[i]=Math.floor(n.byFood[i]))}return typeof n.clears=="number"&&n.clears>=0&&(t.clears=Math.floor(n.clears)),typeof n.bestCombo=="number"&&n.bestCombo>=0&&(t.bestCombo=Math.floor(n.bestCombo)),n.v>=4&&typeof n.naiwaCoins=="number"&&n.naiwaCoins>=0?t.naiwaCoins=Math.floor(n.naiwaCoins):t.naiwaCoins=0,typeof n.totalSpent=="number"&&n.totalSpent>=0&&(t.totalSpent=Math.floor(n.totalSpent)),typeof n.billsPaid=="number"&&n.billsPaid>=0&&(t.billsPaid=Math.floor(n.billsPaid)),typeof n.sessions=="number"&&n.sessions>=0&&(t.sessions=Math.floor(n.sessions)+1),typeof n.firstTs=="number"&&n.firstTs>0&&(t.firstTs=n.firstTs),t.lastTs=Date.now(),typeof n.muted=="boolean"&&(t.muted=n.muted),(n.quality==="auto"||n.quality==="mid"||n.quality==="low")&&(t.quality=n.quality),typeof n.onboarded=="boolean"&&(t.onboarded=n.onboarded),t}function zs(n){if(!n)return null;if(typeof n=="string")try{return JSON.parse(n)}catch(t){return null}if(typeof n=="object"){if(typeof n.data=="string")try{return JSON.parse(n.data)}catch(t){return null}return n.data&&typeof n.data=="object"?n.data:n}return null}function Mm(){try{if(typeof window<"u"&&window.localStorage){let n=window.localStorage.getItem(ks);if(n)return zs(n)}}catch(n){}return null}function Sm(n){try{typeof window<"u"&&window.localStorage&&window.localStorage.setItem(ks,n)}catch(t){}}function Tl(){let n=bl(),t=0;function e(){return new Promise(o=>{let l=!1,c=p=>{l||(l=!0,clearTimeout(h),n=_m(p||Mm()),o(n))},h=setTimeout(()=>c(null),800);try{let p=typeof window<"u"&&window.xhs&&window.xhs.miniTool;if(p&&typeof p.getStorage=="function"){let d=!1,m=p.getStorage({key:ks,success:x=>{d=!0,c(zs(x))},fail:()=>{d=!0,c(null)}});m&&typeof m.then=="function"?m.then(x=>c(zs(x)),()=>c(null)):!d&&m!==void 0&&c(zs(m));return}}catch(p){}c(null)})}function i(){t&&(clearTimeout(t),t=0),n.lastTs=Date.now();let o="";try{o=JSON.stringify(n)}catch(l){return}Sm(o);try{let l=typeof window<"u"&&window.xhs&&window.xhs.miniTool;if(l&&typeof l.setStorage=="function"){let c=l.setStorage({key:ks,data:o,success:()=>{},fail:()=>{}});c&&typeof c.catch=="function"&&c.catch(()=>{})}}catch(l){}}function s(){t&&clearTimeout(t),t=setTimeout(i,1500)}function r(){let o="rice",l=-1;for(let c=0;c<Hs.length;c++){let h=Hs[c],p=n.byFood[h]||0;p>l&&(l=p,o=h)}return o}function a(){return n.bites<20?"\u8BD5\u5403\u5C0F\u5BA2":n.bites<80?"\u5E38\u5BA2":n.bites<200?"\u6863\u53E3\u719F\u9762\u5B54":"\u8001\u677F\u5A18\u7684\u4EB2\u621A"}return{load:e,flush:i,scheduleSave:s,get(){return n},getFavoriteFood:r,getTitle:a}}function Em(n){let t=window.atob(n),e=t.length,i=new Uint8Array(e);for(let s=0;s<e;s++)i[s]=t.charCodeAt(s);return i}function wm(n,t,e,i){let s=n/127,r=t/127,a=1-Math.abs(s)-Math.abs(r);if(a<0){let l=s,c=r;s=(1-Math.abs(c))*(l>=0?1:-1),r=(1-Math.abs(l))*(c>=0?1:-1)}let o=1/(Math.sqrt(s*s+r*r+a*a)||1);e[i]=s*o,e[i+1]=r*o,e[i+2]=a*o}function bm(n){let t=new $t;if(!n||!n.b64)return t;let e=Em(n.b64),i=new DataView(e.buffer,e.byteOffset,e.byteLength),s=n.vCount|0,r=n.iCount|0,a=n.min||[0,0,0],o=n.span||[1,1,1],l=0,c=new Float32Array(s*3),h=o[0]/65535,p=o[1]/65535,d=o[2]/65535;for(let u=0;u<s;u++){let f=i.getInt16(l,!0);l+=2;let M=i.getInt16(l,!0);l+=2;let g=i.getInt16(l,!0);l+=2;let b=u*3;c[b]=a[0]+(f+32768)*h,c[b+1]=a[1]+(M+32768)*p,c[b+2]=a[2]+(g+32768)*d}t.setAttribute("position",new Jt(c,3));let m=new Float32Array(s*3);for(let u=0;u<s;u++){let f=i.getInt8(l);l+=1;let M=i.getInt8(l);l+=1,wm(f,M,m,u*3)}l&1&&(l+=1),t.setAttribute("normal",new Jt(m,3));let x=new Float32Array(s*2),v=1/65535;for(let u=0;u<s;u++){let f=i.getUint16(l,!0);l+=2;let M=i.getUint16(l,!0);l+=2;let g=u*2;x[g]=f*v,x[g+1]=M*v}if(t.setAttribute("uv",new Jt(x,2)),n.hasColor){let u=new Float32Array(s*4),f=1/255;for(let M=0;M<s*4;M++)u[M]=e[l++]*f;t.setAttribute("color",new Jt(u,4))}else if(n.hasAttr){let u=typeof n.hasAttr=="string"?n.hasAttr:n.attrName||"aAttr",f=new Float32Array(s);for(let M=0;M<s;M++)f[M]=e[l++];l&1&&(l+=1),t.setAttribute(u,new Jt(f,1))}if(r>0&&l+r*2<=e.byteLength){let u=new Uint16Array(r);for(let f=0;f<r;f++)u[f]=i.getUint16(l,!0),l+=2;t.setIndex(new Jt(u,1))}return t.computeBoundingBox(),t.computeBoundingSphere(),t}function qs(n,t){let e=new Pe;e.minFilter=me,e.magFilter=me,e.wrapS=Ce,e.wrapT=Ce,e.generateMipmaps=!1,e.flipY=!0,e.colorSpace=Ze;let i=new Image;return i.onload=function(){e.image=i,e.needsUpdate=!0},i.src=n,e}function Cl(){let n=typeof window<"u"&&window.__NW_ASSETS?window.__NW_ASSETS:null,t=Object.create(null),e=n&&n.meta?n.meta:{};if(n&&n.meshes){let i=Object.keys(n.meshes);for(let s=0;s<i.length;s++){let r=i[s];t[r]=bm(n.meshes[r])}}return{meta:e,meshes:t,hasPack:!!(n&&n.meshes)}}function Rl(n,t){let e=new Fi({canvas:n,antialias:!0,alpha:!1,powerPreference:"default",preserveDrawingBuffer:!1,stencil:!1});e.outputColorSpace=Fe,e.setClearColor(2762274,1);let i=t&&t.fov?t.fov:32,s=new Ee(i,390/844,.05,10),r=33*Math.PI/180,a=new F(0,.085,.055),o=new F(0,Math.sin(r),Math.cos(r)).normalize(),l=1.66,c=15*Math.PI/180,h=new F(.045,.195,-.16),p=new F(.02,Math.sin(c),Math.cos(c)).normalize(),d=.88,m=a.clone(),x=o.clone(),v=l,u=0,f=0,M=Math.min(window.devicePixelRatio||1,1.5),g=window.innerWidth||390,b=window.innerHeight||844,I=0;function R(P){let S=.46208530805687204;return P<S?S/Math.max(P,.35):P>.72?.78+.1*Math.min(P-.72,1.2):1-(P-S)*.45}function C(){let P=g/Math.max(b,1),S=R(P),B=u,U=B*B*(3-2*B);m.copy(a).lerp(h,U),x.copy(o).lerp(p,U).normalize();let V=l*S,k=d*(P>.72?.92:Math.max(1,S*.96));v=(V+(k-V)*U)*(1-I*.015),s.aspect=P,s.position.copy(m).addScaledVector(x,v),s.lookAt(m),s.updateProjectionMatrix()}function D(){g=window.innerWidth||390,b=window.innerHeight||844,document.documentElement.style.setProperty("--vh",b*.01+"px");let P=M;g*b*P*P>2e6&&(P=Math.sqrt(2e6/Math.max(g*b,1))),e.setPixelRatio(P),e.setSize(g,b,!1),C()}function E(P){M=Math.min(window.devicePixelRatio||1,P),D()}function y(P){I=P,C()}function A(P){f=P?1:0}function X(P){if(Math.abs(u-f)>5e-4){let S=f<u?11.5:7.5,B=1-Math.exp(-P*S);u+=(f-u)*B,Math.abs(u-f)<=5e-4&&(u=f),C()}}return D(),{renderer:e,camera:s,baseTarget:a,basePos:s.position,resize:D,setDprCap:E,setZoomPulse:y,setChatMode:A,update:X,getSize(){let P=Math.min(g,b),S=Math.max(.85,Math.min(1.45,P/390));return{width:g,height:b,scale:S,rawScale:g/390}},getDprCap(){return M},getChatBlend(){return u}}}var bn=new F(.35,.85,.42).normalize(),Jn=new Nt(16774110),Zn=new Nt(13226714);function Mo(n){let t=!!(n&&n.radial),e=n&&n.center?n.center:new F(0,0,0);return new re({uniforms:{uLightDir:{value:bn},uWarmTop:{value:Jn},uCoolSide:{value:Zn},uRadial:{value:t?1:0},uLowQuality:{value:n&&n.lowQuality?1:0},uCenter:{value:e.clone()},uOffset:{value:new F(0,0,0)},uBaseColor:{value:new Nt(t?11844029:10396842)}},vertexShader:`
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
    `})}function Tn(n){let t=n&&n.map?n.map:null,e=n&&n.color?new Nt(n.color):new Nt(15985368),i=n&&n.shininess?n.shininess:54,s=n&&typeof n.specStrength=="number"?n.specStrength:.24;return new re({side:ge,uniforms:{uMap:{value:t},uHasMap:{value:t?1:0},uColor:{value:e},uLightDir:{value:bn},uWarmTop:{value:Jn},uCoolSide:{value:Zn},uShininess:{value:i},uSpecStrength:{value:s},uOffset:{value:new F(0,0,0)}},vertexShader:`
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
    `})}function Pl(n){let t=n&&n.map?n.map:null;return new re({side:ge,uniforms:{uMap:{value:t},uHasMap:{value:t?1:0},uLightDir:{value:bn},uWarmTop:{value:Jn},uCoolSide:{value:Zn},uPlateOffset0:{value:new F(0,0,0)},uPlateOffset1:{value:new F(0,0,0)},uFloorY:{value:new Ot(.03,.019)},uRiceFill:{value:new Ot(1,1)},uMeatFill:{value:new Ot(1,1)},uEggFill:{value:new Ot(1,1)},uCucMask0:{value:new F(1,1,1)},uCucMask1:{value:new F(1,1,1)},uYolkSpread:{value:new Ot(0,0)},uYolkCenter0:{value:new F(-.14,.025,.04)},uYolkCenter1:{value:new F(.15,.025,.06)}},vertexShader:`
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
    `})}function Il(n){let t=n&&n.map?n.map:null;return new re({side:ge,uniforms:{uMap:{value:t},uHasMap:{value:t?1:0},uLightDir:{value:bn},uWarmTop:{value:Jn},uCoolSide:{value:Zn},uPlateOffset0:{value:new F(0,0,0)},uPlateOffset1:{value:new F(0,0,0)},uBoxOffset:{value:new F(0,0,0)},uYolkCenter0:{value:new F(-.2,.06,.09)},uYolkCenter1:{value:new F(.11,.07,.14)},uYolkBurst:{value:new Ot(0,0)},uEggFill:{value:new Ot(1,1)},uCurryFill:{value:1}},vertexShader:`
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
    `})}function Ll(n){let t=n&&n.map?n.map:null;return new re({side:ge,uniforms:{uMap:{value:t},uHasMap:{value:t?1:0},uLightDir:{value:bn},uWarmTop:{value:Jn},uCoolSide:{value:Zn},uBoxOffset:{value:new F(0,0,0)},uBallVis:{value:[1,1,1,1,1,1]}},vertexShader:`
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
    `})}function Bl(n){let t=n&&n.map?n.map:null;return new re({depthWrite:!1,side:Ke,uniforms:{uMap:{value:t},uHasMap:{value:t?1:0}},vertexShader:`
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
    `})}function Fl(){return new re({transparent:!0,depthWrite:!1,uniforms:{uScale:{value:1}},vertexShader:`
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
    `})}function Gs(n,t,e){if(n&&!n.getAttribute(t)){let i=n.getAttribute("position"),s=i?i.count:0,r=new Float32Array(s);r.fill(e||0),n.setAttribute(t,new Jt(r,1))}}function Ol(n){if(n&&!n.getAttribute("color")){let t=n.getAttribute("position"),e=t?t.count:0,i=new Float32Array(e*4);n.setAttribute("color",new Jt(i,4))}}function Tm(n){if(!n)return n;let t=n.getIndex(),e=n.getAttribute("position"),i=n.getAttribute("normal"),s=n.getAttribute("uv"),r=n.getAttribute("aPortion");if(!t||!e||!i||!s||!r)return n;let a=t.array,o=e.array,l=i.array,c=s.array,h=r.array,p=new Map,d=[],m=[],x=[],v=[],u=[];function f(b,I){let R=b*512+I,C=p.get(R);if(C===void 0){C=v.length,p.set(R,C);let D=b*3,E=b*2;d.push(o[D],o[D+1],o[D+2]),m.push(l[D],l[D+1],l[D+2]),x.push(c[E],c[E+1]),v.push(I)}return C}for(let b=0;b<a.length;b+=3){let I=a[b],R=a[b+1],C=a[b+2],D=Math.round(h[I]),E=Math.round(h[R]),y=Math.round(h[C]),A=D;(D!==E||E!==y)&&(E===y?A=E:D===y||D===E?A=D:A=Math.min(D,E,y)),u.push(f(I,A),f(R,A),f(C,A))}let M=new $t;M.setAttribute("position",new Jt(new Float32Array(d),3)),M.setAttribute("normal",new Jt(new Float32Array(m),3)),M.setAttribute("uv",new Jt(new Float32Array(x),2)),M.setAttribute("aPortion",new Jt(new Float32Array(v),1));let g=v.length>65535?Uint32Array:Uint16Array;return M.setIndex(new Jt(new g(u),1)),M.computeBoundingBox(),M.computeBoundingSphere(),M}function Cm(){let n=new Yn(.118,.055,8,2),t=n.getAttribute("position"),e=n.getAttribute("uv");for(let i=0;i<t.count;i++){let s=t.getX(i),r=t.getY(i),a=s/.059,o=Math.cos(a*1.45)*.0045-.0012*Math.sin(a*3);t.setZ(i,o+Math.abs(r)*.04);let l=.003+e.getX(i)*(.247-.003),c=.386+e.getY(i)*(.497-.386);e.setXY(i,l,c)}return n.rotateX(-Math.PI/2),n.computeVertexNormals(),n}function Ie(n,t){return n&&n.length>=3?new F(n[0],n[1],n[2]):new F(t[0],t[1],t[2])}function zl(n,t){let e=new Vs,i=n.meshes,s=n.meta&&n.meta.anchors?n.meta.anchors:{},r=Ie(s.frog&&s.frog.pos,[.0536,0,-.2024]),a=s.frog&&typeof s.frog.yaw=="number"?s.frog.yaw:-.4668,o=Ie(s.mouthWorld,[.0389,.252,-.159]),l=s.platePorcelain&&s.platePorcelain.radius||.13,c=s.plateSteel&&s.plateSteel.semiAxes||[.149,.113],h=s.curryBox&&s.curryBox.size||[.2,.055,.158],p=Ie(s.platePorcelain&&s.platePorcelain.pos,[-.1803,0,.0906]),d=s.platePorcelain&&s.platePorcelain.yaw||0,m=s.platePorcelain&&s.platePorcelain.floorY||.03,x=Ie(s.plateSteel&&s.plateSteel.pos,[.1603,0,.1431]),v=s.plateSteel&&s.plateSteel.yaw||0,u=s.plateSteel&&s.plateSteel.floorY||.019,f=Ie(s.curryBox&&s.curryBox.pos,[-.03,0,.4536]),M=s.curryBox&&typeof s.curryBox.yaw=="number"?s.curryBox.yaw:-.05,g=Ie(s.spoonRest&&s.spoonRest.pos,[.1716,0,.6284]),b=s.spoonRest&&typeof s.spoonRest.yaw=="number"?s.spoonRest.yaw:-.6435,I=Ie(s.spoonRest&&s.spoonRest.bowlLocal,[-.0606,.0197,.003]),R=Math.cos(b),C=Math.sin(b),D=new F(g.x+I.x*R+I.z*C,g.y+I.y+.004,g.z-I.x*C+I.z*R),E=Ie(s.yolkCenters&&s.yolkCenters[0],[-.1997,.0637,.0879]),y=Ie(s.yolkCenters&&s.yolkCenters[1],[.1079,.0737,.1359]),A=s.props||{},X=Ie(A[1]&&A[1].pivot,[.268,0,-.245]),P=Ie(A[2]&&A[2].pivot,[.226,0,-.06]),S=Ie(A[3]&&A[3].pivot,[-.279,0,-.144]),B=Ie(A[4]&&A[4].pivot,[-.209,0,-.204]),U=Ie(A[5]&&A[5].pivot,[-.14,0,-.273]),V=s.curryBalls&&s.curryBalls.length===6?s.curryBalls.map(ct=>new F(ct[0],ct[1],ct[2])):[new F(-.088,.032,.423),new F(-.032,.032,.418),new F(.026,.032,.429),new F(-.088,.032,.481),new F(-.029,.032,.484),new F(.024,.032,.49)],k={frogPos:r,frogYaw:a,mouth:o,platePorcelain:p,platePorcFloorY:m,plateSteel:x,plateSteelFloorY:u,curryBox:f,yolk0:E,yolk1:y,spoonRest:D,spoonRestYaw:b,curryBalls:V,dishZones:s.dishZones||null,plateRadius:l,steelAxes:c,boxSize:h,propPivots:[X,P,S,B,U],propStand:X,propBill:P},O=qs("./assets/atlas_food.webp",!0),$=qs("./assets/atlas_props.webp",!0),st=qs("./assets/bg.webp",!0),rt=t==="low",dt=Mo({radial:!1,lowQuality:rt}),q=new Wn(.96,.04,1.18,1,1,1);q.translate(0,-.02,.14);let G=new jt(q,dt);G.frustumCulled=!1,e.add(G);let et=Tn({map:O,color:16777215,shininess:52,specStrength:.24}),pt=new jt(i.plate_porcelain||new $t,et);pt.position.copy(p),pt.rotation.y=d,pt.frustumCulled=!1,e.add(pt);let xt=Tn({color:15853524,shininess:46,specStrength:.2}),ht=new Oi(l*.78,32);ht.rotateX(-Math.PI/2);let It=new jt(ht,xt);It.position.set(0,m-.0025,0),It.frustumCulled=!1,pt.add(It);let wt=Tn({map:O,color:16777215,shininess:58,specStrength:.28});wt.uniforms.uLowQuality={value:0};let z=new jt(i.plate_steel||new $t,wt);z.position.copy(x),z.rotation.y=v,z.frustumCulled=!1,e.add(z);let at=Mo({radial:!0,lowQuality:rt}),tt=new Oi(1,32);tt.rotateX(-Math.PI/2);let it=new jt(tt,at);it.scale.set(c[0]*.84,1,c[1]*.84),it.position.set(0,u-.0025,0),it.frustumCulled=!1,z.add(it);let nt=Tn({map:O,color:16777215,shininess:18,specStrength:.14}),St=new jt(i.curry_box||new $t,nt);St.position.copy(f),St.rotation.y=M,St.frustumCulled=!1,e.add(St);let mt=i.food_batch||new $t;i.food_batch&&(Gs(mt,"aPortion",10),mt=Tm(mt));let Mt=Pl({map:O});Mt.uniforms.uYolkCenter0.value.copy(E),Mt.uniforms.uYolkCenter1.value.copy(y),Mt.uniforms.uFloorY.value.set(m,u);let Bt=new jt(mt,Mt);Bt.frustumCulled=!1,e.add(Bt),i.yolk_curry_gloss&&Gs(i.yolk_curry_gloss,"aPortion",60);let T=Il({map:O});T.uniforms.uYolkCenter0.value.copy(E),T.uniforms.uYolkCenter1.value.copy(y);let _=new jt(i.yolk_curry_gloss||new $t,T);if(_.frustumCulled=!1,e.add(_),i.curry_balls){Gs(i.curry_balls,"aBallId",0);let ct=i.curry_balls.getAttribute("position"),Pt=i.curry_balls.getAttribute("aBallId");if(ct&&Pt){let Xt=[[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0]];for(let te=0;te<ct.count;te++){let Le=Math.max(0,Math.min(5,Math.round(Pt.getX(te))));Xt[Le][0]+=ct.getX(te),Xt[Le][1]+=ct.getY(te),Xt[Le][2]+=ct.getZ(te),Xt[Le][3]+=1}let ae=[],_e=[],Zt=Math.cos(M),le=Math.sin(M);for(let te=0;te<6;te++){let Le=Math.max(1,Xt[te][3]),He=Xt[te][0]/Le,hn=Xt[te][1]/Le,Cn=Xt[te][2]/Le;ae.push([He,hn,Cn]);let wi=He-f.x,bi=Cn-f.z,Hi=(wi*Zt-bi*le)*.84,qi=(wi*le+bi*Zt)*.88,Gi=f.x+Hi*Zt+qi*le,w=.041,W=f.z-Hi*le+qi*Zt;_e.push([Gi,w,W]),V[te]&&V[te].set(Gi,w,W)}let we=2;for(let te=0;te<ct.count;te++){let Le=Math.max(0,Math.min(5,Math.round(Pt.getX(te)))),He=ae[Le],hn=_e[Le];ct.setXYZ(te,hn[0]+(ct.getX(te)-He[0])*we,hn[1]+(ct.getY(te)-He[1])*we,hn[2]+(ct.getZ(te)-He[2])*we)}ct.needsUpdate=!0,i.curry_balls.computeBoundingBox(),i.curry_balls.computeBoundingSphere()}}let L=Ll({map:O}),H=new jt(i.curry_balls||new $t,L);H.frustumCulled=!1,e.add(H),i.frog_body&&Ol(i.frog_body);let Y=Dl({map:O}),Q=new jt(i.frog_body||new $t,Y);Q.position.copy(r),Q.rotation.y=a,Q.frustumCulled=!1,e.add(Q),i.frog_eyes_mouth&&Ol(i.frog_eyes_mouth);let ft=Vl(Y.uniforms),_t=new jt(i.frog_eyes_mouth||new $t,ft);_t.position.copy(r),_t.rotation.y=a,_t.frustumCulled=!1,e.add(_t);let ot=new vn;ot.position.copy(D),ot.rotation.y=b;let ut=Tn({map:$,color:16777215,shininess:48,specStrength:.22}),Rt=new jt(i.spoon||new $t,ut);Rt.position.set(-I.x,-I.y,-I.z),Rt.frustumCulled=!1,ot.add(Rt);let lt=Tn({map:$,color:16777215,shininess:22,specStrength:.16}),Yt=new jt(i.spoon_food||new $t,lt);Yt.visible=!1,Yt.frustumCulled=!1,Rt.add(Yt),e.add(ot),i.table_props&&Gs(i.table_props,"aPropId",1);let vt=Ul({map:$}),Et=new jt(i.table_props||new $t,vt);Et.frustumCulled=!1,e.add(Et);let bt=Cm(),Ct=Tn({map:$,color:16777215,shininess:14,specStrength:.12}),zt=[];for(let ct=0;ct<16;ct++){let Pt=new jt(bt,Ct);Pt.visible=!1,Pt.frustumCulled=!1,e.add(Pt),zt.push(Pt)}let Vt=Nl({map:$}),Qt=new jt(i.contact_shadows||new $t,Vt);Qt.position.y=.0015,Qt.frustumCulled=!1,e.add(Qt);let N=Bl({map:st}),yt=new jt(new Yn(3.6,1.35,1,1),N);yt.position.set(0,.42,-.78),yt.frustumCulled=!1,e.add(yt);function Z(ct){let Pt=ct?1:0;dt.uniforms.uLowQuality.value=Pt,wt.uniforms.uLowQuality.value=Pt,at.uniforms.uLowQuality.value=Pt}function gt(ct,Pt){ct==="porcelain"?(et.uniforms.uOffset.value.copy(Pt),xt.uniforms.uOffset.value.copy(Pt),Mt.uniforms.uPlateOffset0.value.copy(Pt),T.uniforms.uPlateOffset0.value.copy(Pt)):ct==="steel"?(wt.uniforms.uOffset.value.copy(Pt),at.uniforms.uOffset.value.copy(Pt),Mt.uniforms.uPlateOffset1.value.copy(Pt),T.uniforms.uPlateOffset1.value.copy(Pt)):ct==="curry"&&(nt.uniforms.uOffset.value.copy(Pt),T.uniforms.uBoxOffset.value.copy(Pt),L.uniforms.uBoxOffset.value.copy(Pt))}return{scene:e,anchors:k,billPool:zt,meshes:{table:G,platePorcelain:pt,plateSteel:z,curryBox:St,foodBatch:Bt,yolkGloss:_,curryBalls:H,frogBody:Q,frogEyes:_t,spoon:ot,spoonFood:Yt,tableProps:Et,shadows:Qt,bg:yt},materials:{table:dt,porcelain:et,steelPlate:wt,box:nt,food:Mt,yolk:T,balls:L,frogBody:Y,frogEyes:ft,spoon:ut,spoonFood:lt,props:vt},setLowQuality:Z,setPlateOffset:gt}}var kl={rice:new Nt(16315366),meat:new Nt(10177320),egg:new Nt(16230940),cucumber:new Nt(7055443),curry:new Nt(14260774)},Hl=5e4,Rm={porcelain:{name:"\u74F7\u76D8\u560E\u629B\u996D",price:1e5},steel:{name:"\u94C1\u76D8\u560E\u629B\u996D",price:1e5},curry:{name:"\u5496\u55B1\u9C7C\u86CB\u4E38",price:1e5}};function ql(n,t){let{anchors:e,materials:i,meshes:s}=n;function r(){return{rice:8,meat:8,cucumber:[1,1,1],egg:3,yolkPoked:!1,yolkSpread:0,yolkBurst:0}}let a=[r(),r()],o=[1,1,1,1,1,1],l={porcelain:!1,steel:!1,curry:!1},c=[0,0,0,0,0],h=[0,0,0,0,0];function p(P){let S=a[P],B=S.cucumber[0]+S.cucumber[1]+S.cucumber[2];return(S.rice+S.meat+B+S.egg)/22}function d(){let P=0;for(let S=0;S<6;S++)P+=o[S];return P/6}function m(){return p(0)<=.001&&p(1)<=.001&&d()<=.001}function x(){return p(0)<.999||p(1)<.999||d()<.999}function v(){let P=p(0),S=p(1),B=d(),U=[],V=[{key:"porcelain",ratio:P},{key:"steel",ratio:S},{key:"curry",ratio:B}],k=x();for(let st=0;st<V.length;st++){let rt=V[st],dt=Rm[rt.key],q=Math.round((1-rt.ratio)*100),G=rt.ratio<=.001,et=q>0;U.push({key:rt.key,name:dt.name,price:dt.price,eatenPct:q,cleared:G,touched:et})}let O=k?Hl*6:0;return{items:U,total:O,billUnit:Hl,billCount:k?6:0,allCleared:m(),hasAnyEaten:k}}function u(){let P=i.food.uniforms,S=i.yolk.uniforms,B=i.balls.uniforms;P.uRiceFill.value.set(a[0].rice/8,a[1].rice/8),P.uMeatFill.value.set(a[0].meat/8,a[1].meat/8),P.uEggFill.value.set(a[0].egg/3,a[1].egg/3),P.uCucMask0.value.set(a[0].cucumber[0],a[0].cucumber[1],a[0].cucumber[2]),P.uCucMask1.value.set(a[1].cucumber[0],a[1].cucumber[1],a[1].cucumber[2]),P.uYolkSpread.value.set(a[0].yolkSpread,a[1].yolkSpread),S.uYolkBurst.value.set(a[0].yolkBurst,a[1].yolkBurst),S.uEggFill.value.set(a[0].egg/3,a[1].egg/3),S.uCurryFill.value=d();for(let U=0;U<6;U++)B.uBallVis.value[U]=o[U];t.emit("food:ratios",{porcelain:p(0),steel:p(1),curry:d(),allCleared:m()})}function f(P){let S=(e.plateRadius||.13)*1.06,B=P.x-e.platePorcelain.x,U=P.z-e.platePorcelain.z;if(B*B+U*U<=S*S)return M(0,B,U,P);let V=(e.steelAxes&&e.steelAxes[0]||.149)*1.06,k=(e.steelAxes&&e.steelAxes[1]||.113)*1.06,O=(P.x-e.plateSteel.x)/V,$=(P.z-e.plateSteel.z)/k;if(O*O+$*$<=1)return M(1,P.x-e.plateSteel.x,P.z-e.plateSteel.z,P);let st=(e.boxSize&&e.boxSize[0]||.2)*.54,rt=(e.boxSize&&e.boxSize[2]||.158)*.54;if(Math.abs(P.x-e.curryBox.x)<=st&&Math.abs(P.z-e.curryBox.z)<=rt){let dt=g(P);if(dt>=0)return{zone:"curry",plateKey:"curry",foodType:"curry",ballIdx:dt,height:.044}}return null}function M(P,S,B,U){let V=a[P],k=P===0?"porcelain":"steel",O=e.dishZones&&e.dishZones[P],$=P===0?e.yolk0:e.yolk1,st=O?O.floorY:.025,rt=(G,et)=>{let pt={zone:k,plateKey:k,plateIdx:P,foodType:G,height:st+.024};if(et)for(let xt in et)pt[xt]=et[xt];return pt},dt=U.x-$.x,q=U.z-$.z;if(V.egg>0&&dt*dt+q*q<=.038*.038)return rt("egg",{yolkPoked:V.yolkPoked,height:st+.038});if(O){for(let pt=0;pt<3;pt++)if(V.cucumber[pt]>.5){let xt=O.cucumbers[pt];if(Math.hypot(S-xt[0],B-xt[1])<.036)return rt("cucumber",{cucIdx:pt})}if(V.egg>0&&Math.hypot(S-O.egg.c[0],B-O.egg.c[1])<O.egg.r)return rt("egg",{yolkPoked:V.yolkPoked,height:st+.034});let G=V.rice>0?1-Math.hypot(S-O.rice.c[0],B-O.rice.c[1])/O.rice.r:-1,et=V.meat>0?1-Math.hypot(S-O.meat.c[0],B-O.meat.c[1])/O.meat.r:-1;if(G>0||et>0)return rt(G>=et?"rice":"meat")}if(V.rice>0)return rt("rice");if(V.meat>0)return rt("meat");if(V.egg>0)return rt("egg",{yolkPoked:V.yolkPoked});for(let G=0;G<3;G++)if(V.cucumber[G]>.5)return rt("cucumber",{cucIdx:G});return null}function g(P){let S=-1,B=.068,U=e.curryBalls;for(let V=0;V<6;V++){if(o[V]<.5)continue;let k=U[V],O=Math.hypot(P.x-k.x,P.z-k.z);O<B&&(B=O,S=V)}return S}function b(P){let S=a[P];return!S||S.egg<=0||S.yolkPoked?!1:(S.yolkPoked=!0,t.emit("yolk:poke",{plateIdx:P,pos:P===0?e.yolk0:e.yolk1}),!0)}function I(P){if(!P)return!1;if(P.plateKey==="curry"){let S=P.ballIdx>=0?P.ballIdx:o.indexOf(1);if(S<0)return!1;o[S]=0}else{let S=a[P.plateIdx];if(P.foodType==="rice"&&S.rice>0)S.rice--;else if(P.foodType==="meat"&&S.meat>0)S.meat--;else if(P.foodType==="egg"&&S.egg>0)S.yolkPoked||b(P.plateIdx),S.egg--;else if(P.foodType==="cucumber"){let B=P.cucIdx!==void 0?P.cucIdx:S.cucumber.indexOf(1);B>=0&&(S.cucumber[B]=0)}else return!1}return R(P.foodType),u(),!0}function R(P){if(!P){s.spoonFood.visible=!1,s.spoonFood.scale.set(1,1,1);return}s.spoonFood.visible=!0,P==="curry"?s.spoonFood.scale.set(1.5,1.75,1.5):s.spoonFood.scale.set(1,1,1);let S=kl[P]||kl.rice;i.spoonFood.uniforms.uColor.value.copy(S)}function C(){return!l.porcelain&&p(0)<=.001?(l.porcelain=!0,"porcelain"):!l.steel&&p(1)<=.001?(l.steel=!0,"steel"):!l.curry&&d()<=.001?(l.curry=!0,"curry"):null}function D(P){if(P==="porcelain")a[0]=r(),l.porcelain=!1;else if(P==="steel")a[1]=r(),l.steel=!1;else if(P==="curry"){for(let S=0;S<6;S++)o[S]=1;l.curry=!1}u()}function E(){a[0]=r(),a[1]=r();for(let P=0;P<6;P++)o[P]=1;l.porcelain=!1,l.steel=!1,l.curry=!1,u()}function y(P){let S=e.propPivots||[e.propStand];for(let B=0;B<S.length;B++){if(B===1)continue;let U=S[B],V=B===0?.095:.068;if(Math.hypot(P.x-U.x,P.z-U.z)<V)return B}return-1}function A(P){P<0||P>=5||(h[P]=7.2,t.emit("prop:tap",{propIdx:P}))}function X(P){let S=!1;for(let U=0;U<2;U++){let V=a[U];V.yolkPoked&&V.yolkSpread<1&&(V.yolkSpread=Math.min(1,V.yolkSpread+P/1.2),V.yolkBurst=Math.min(1,V.yolkBurst+P/.32),S=!0)}S&&(i.food.uniforms.uYolkSpread.value.set(a[0].yolkSpread,a[1].yolkSpread),i.yolk.uniforms.uYolkBurst.value.set(a[0].yolkBurst,a[1].yolkBurst));let B=i.props.uniforms.uPropBounce.value;for(let U=0;U<5;U++)if(Math.abs(c[U])>5e-4||Math.abs(h[U])>5e-4){let V=-65*c[U]-7.5*h[U];h[U]+=V*P,c[U]+=h[U]*P,B[U]=c[U]}else B[U]=0}return u(),{hitTestZone:f,hitTestProp:y,pokeYolk:b,consumeScoop:I,setSpoonFoodVisual:R,checkNewlyCleared:C,areAllCleared:m,hasAnyEaten:x,getMealSummary:v,refillPlate:D,refillAll:E,triggerPropBounce:A,getPlateRatio:p,getCurryRatio:d,update:X,forceEmpty(P){if(P==="porcelain")a[0].rice=0,a[0].meat=0,a[0].egg=0,a[0].cucumber=[0,0,0];else if(P==="steel")a[1].rice=0,a[1].meat=0,a[1].egg=0,a[1].cucumber=[0,0,0];else for(let S=0;S<6;S++)o[S]=0;u()}}}var Gl={rice:["\u597D\u9999","\u70ED\u4E4E\u7684\u771F\u8212\u670D","\u771F\u4E0B\u996D","\u518D\u6765\u4E00\u53E3"],meat:["\u6709\u70B9\u8FA3\u4F46\u5F88\u9999","\u591F\u5165\u5473","\u5636\u54C8\u597D\u8FA3","\u8D8A\u5403\u8D8A\u9999"],egg:["\u86CB\u9EC4\u6D41\u51FA\u6765\u4E86","\u6D41\u5FC3\u592A\u7EDD\u4E86","\u62CC\u996D\u6B63\u597D"],curry:["Q\u5F39","\u597D\u5F39\u7259","\u4E00\u53E3\u4E00\u9897"],cucumber:["\u560E\u5431\u8106","\u5F88\u6E05\u723D","\u89E3\u8FA3\u6B63\u597D"]};function Pm(n){let t=Gl[n]||Gl.rice;return t[Math.floor(Math.random()*t.length)]}function Wl(n,t){let e=n.materials.frogBody.uniforms,i=0,s=0,r=0,a=0,o=0,l=0,c=0,h=0,p=.9,d="rice",m=-1,x=0,v=0,u=0,f="happy",M=!1,g=0,b=0,I=0,R=0,C=1,D=0;function E(V,k){if(M){s=.36,r=-.04;return}let O=n.anchors.frogPos,$=V.x-O.x,st=V.z-O.z,rt=V.y-(O.y+.2),dt=k?25*Math.PI/180:10*Math.PI/180,q=k?15*Math.PI/180:6*Math.PI/180;s=Math.max(-dt,Math.min(dt,Math.atan2($,Math.max(st,.12))*.45)),r=Math.max(-q,Math.min(q,-rt*1.4))}function y(V){M=!!V}function A(V){l=Math.max(0,Math.min(1,V))}function X(V,k){f=V||"happy",u=k||1.25}function P(V){d=V||"rice",d==="meat"?(p=1.1,x++,v=0):d==="egg"?(p=1.2,x=0,v=0):d==="curry"?(p=1,x=0,v++):d==="cucumber"?(p=.7,x=0,v=0):(p=.9,x=0,v=0),h=p,m=-1,l=0;let k=Pm(d),O=!1,$=!1;return d==="meat"&&x>=3?(k="\u8FA3\u5230\u5192\u70DF",$=!0,x=0):d==="curry"&&v>=6&&(k="\u516D\u9897\u5168\u5403\u5149",O=!0,v=0),t.emit("frog:expression",{foodType:d,label:k,gold:O,spicySuper:$}),p}function S(){g=.36}function B(){b=.32,t.emit("frog:poke")}function U(V){i+=V;let k=1-Math.exp(-V*12);e.uBreath.value=Math.sin(i/4*Math.PI*2)*.5+.5;let O=0,$=1,st=0,rt=0,dt=0,q=0;if(h>0){h=Math.max(0,h-V);let pt=p-h,ht=pt*(d==="cucumber"?5:3.3),It=Math.floor(ht);It!==m&&It<4&&(m=It,t.emit("frog:chewTick",{foodType:d})),O=-.06*Math.sin(ht%1*Math.PI*2),d==="meat"?(rt=.8,$=.6):d==="egg"?($=.25,dt=Math.sin(pt*Math.PI*3.3)*(4*Math.PI/180)):d==="curry"?(st=1,O*=1.35):d==="cucumber"&&($=pt<.16?1.15:1)}else u>0&&(u=Math.max(0,u-V),q=(.5+.5*Math.sin(i*24))*.68,O=Math.sin(i*11)*.028,f==="shy"||f==="spicy"?rt=.65:(f==="happy"||f==="rich")&&($=.45,dt=Math.sin(i*5.8)*(3.8*Math.PI/180)));b>0&&(b=Math.max(0,b-V),O+=Math.sin(b*28)*.05,$=1.15);let G=0;g>0&&(g=Math.max(0,g-V),G=Math.sin(g*35)*.24);let et=Math.max(l,q);a+=(s-a)*k,o+=(r-o)*k,c+=(et-c)*(1-Math.exp(-V*16)),I+=(rt-I)*k,R+=(st-R)*k,C+=($-C)*k,D+=(dt-D)*k,e.uHeadYaw.value=a+G,e.uHeadPitch.value=o,e.uMouthOpen.value=c,e.uBlush.value=I,e.uCheekPuff.value=R,e.uEyeScaleY.value=C,e.uSquash.value=O,e.uSway.value=D}return{setLookTarget:E,setChatFacing:y,setMouthOpen:A,startTalk:X,startChew:P,triggerShakeHead:S,triggerPoke:B,update:U}}var ke=96;function Yl(n,t){let e=new Float32Array(ke*3),i=new Float32Array(ke*3),s=new Float32Array(ke*3),r=new Float32Array(ke),a=new Float32Array(ke),o=new Float32Array(ke),l=new Float32Array(ke),c=new Float32Array(ke),h=new $t,p=new Jt(e,3),d=new Jt(s,3),m=new Jt(r,1),x=new Jt(a,1);h.setAttribute("position",p),h.setAttribute("aColor",d),h.setAttribute("aSize",m),h.setAttribute("aAlpha",x);let v=Fl(),u=new Us(h,v);u.frustumCulled=!1,n.add(u);let f=0,M=ke;function g(D,E,y,A,X,P,S,B,U,V,k,O){let $=f%M;f=(f+1)%M;let st=$*3;e[st]=D,e[st+1]=E,e[st+2]=y,i[st]=A,i[st+1]=X,i[st+2]=P,s[st]=S,s[st+1]=B,s[st+2]=U,r[$]=V,a[$]=1,o[$]=k,l[$]=k,c[$]=O}function b(D,E,y){let A=E?E.x:0,X=E?E.y:.05,P=E?E.z:0,S=M<ke?.5:1;if(D==="steam"){let rt=Math.max(2,Math.round((y||4)*S));for(let dt=0;dt<rt;dt++)g(A+(Math.random()-.5)*.06,X+.04,P+(Math.random()-.5)*.04,(Math.random()-.5)*.05,.16+Math.random()*.12,(Math.random()-.5)*.04,.96,.94,.9,18+Math.random()*10,.65+Math.random()*.25,-.08);return}let B=.96,U=.92,V=.84,k=y||3,O=7.5,$=1.6;D==="meat"?(B=.72,U=.26,V=.14,O=7.5):D==="egg"||D==="sparkle"?(B=.98,U=.72,V=.14,k=y||6,O=9.5,$=.35):D==="curry"?(B=.85,U=.6,V=.15,k=y||3,O=8.5,$=1.9):D==="cucumber"&&(B=.42,U=.72,V=.34,k=y||4,O=8,$=1.8);let st=Math.max(1,Math.round(k*S));for(let rt=0;rt<st;rt++){let dt=Math.random()*Math.PI*2,q=.08+Math.random()*.16;g(A+(Math.random()-.5)*.025,X+.015,P+(Math.random()-.5)*.025,Math.cos(dt)*q,.15+Math.random()*.18,Math.sin(dt)*q,B,U,V,O+Math.random()*3,.42+Math.random()*.22,$)}}function I(D){let E=!1;for(let y=0;y<ke;y++){if(o[y]<=0){a[y]>0&&(a[y]=0,E=!0);continue}E=!0,o[y]-=D;let A=y*3;i[A+1]-=c[y]*D,e[A]+=i[A]*D,e[A+1]+=i[A+1]*D,e[A+2]+=i[A+2]*D,a[y]=Math.max(0,o[y]/l[y])}E&&(p.needsUpdate=!0,d.needsUpdate=!0,m.needsUpdate=!0,x.needsUpdate=!0)}function R(D){M=D?48:ke}function C(D){v.uniforms.uScale.value=Math.max(1,D)}return t.on("yolk:poke",D=>b("egg",D.pos,8)),{burst:b,update:I,setLowQuality:R,setDprScale:C}}var So=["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"],Eo=["SUQzBAAAAAAAIlRTU0UAAAAOAAADTGF2ZjYzLjEuMTAxAAAAAAAAAAAAAAD/83DAAAAAAAAAAAAASW5mbwAAAA8AAAArAAAN4AASEhgYHh4jIyMpKS4uNDQ0Ojo/P0VFRUtLUFBWVlZcXGFhZ2dnbW1ycnh4eH5+g4OJiYmPj5SUmpqaoKClpaurq7Cwtra8vLzBwcfHzc3N0tLY2N7e3uPj6env7+/09Pr6//8AAAAATGF2YzYzLjEuAAAAAAAAAAAAAAAAJAQQAAAAAAAADeDcwXnEAAAAAAAAAAAAAAAAAP/zMMQAAAADSAAAAABMQU1FVVVVTEFNRTQuMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zMsRBAAADSAAAAABVVVVVVVVVTEFNRTQuMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/8zDEgwAAA0gAAAAAVVVVVVVVTEFNRTQuMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/8zLEvQAAA0gAAAAAVVVVVVVVVUxBTUU0LjBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//MwxL4AAANIAAAAAFVVVVVVVUxBTUU0LjBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//MwxL4AAANIAAAAAFVVVVVVVUxBTUU0LjBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//MyxL0AAANIAAAAAFVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zMMS+AAADSAAAAABVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zMMS+AAADSAAAAABVVVVVVVVVQRIxW2oFBQ5ASIMXIxWT0KyekBIxc97GQ54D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"];function Xl(n){let t=window.atob(n),e=t.length,i=new Uint8Array(e);for(let s=0;s<e;s++)i[s]=t.charCodeAt(s);return i.buffer}function Ql(n){let t=null,e=null,i=!!n,s=[],r=14,a=[],o=[],l=!1,c=-1,h=-1;function p(M){if(!(l||!M)){l=!0;for(let g=0;g<So.length;g++)try{M.decodeAudioData(Xl(So[g]),b=>{b&&a.push(b)},()=>{})}catch(b){}for(let g=0;g<Eo.length;g++)try{M.decodeAudioData(Xl(Eo[g]),b=>{b&&o.push(b)},()=>{})}catch(b){}}}function d(){if(t){if(t.state==="suspended")try{t.resume()}catch(g){}return t}let M=window.AudioContext||window.webkitAudioContext;if(!M)return null;try{t=new M,e=t.createGain(),e.gain.value=i?0:.72;let g=t.createDynamicsCompressor();return e.connect(g),g.connect(t.destination),p(t),t.state==="suspended"&&t.resume(),t}catch(g){return null}}function m(M,g){for(;s.length>=r;){let b=s.shift();try{b.stop()}catch(I){}}s.push(M),M.onended=()=>{let b=s.indexOf(M);b>=0&&s.splice(b,1)};try{M.stop(g)}catch(b){}}function x(M,g){if(M<=1)return 0;let b=Math.floor(Math.random()*M);return b===g&&(b=(b+1)%M),b}function v(M,g,b,I,R,C){let D=d();if(!D||!e||i||!M.length)return!1;let E=x(M.length,g?h:c);g?h=E:c=E;let y=M[E],A=D.createBufferSource();A.buffer=y,A.playbackRate.value=I+Math.random()*(R-I);let X=D.createGain();X.gain.value=b,A.connect(X),X.connect(e);let P=Math.min(y.duration,C||y.duration);return A.start(D.currentTime,0,P),m(A,D.currentTime+P+.04),!0}function u(M,g,b,I,R,C){let D=d();if(!D||!e||i)return;let E=D.currentTime+(C||0),y=D.createOscillator(),A=D.createGain();y.type=M,y.frequency.setValueAtTime(g,E),b&&b!==g&&y.frequency.exponentialRampToValueAtTime(Math.max(b,20),E+I),A.gain.setValueAtTime(1e-4,E),A.gain.linearRampToValueAtTime(R,E+Math.min(.008,I*.25)),A.gain.exponentialRampToValueAtTime(1e-4,E+I),y.connect(A),A.connect(e),y.start(E),m(y,E+I+.02)}function f(M,g,b,I,R,C){let D=d();if(!D||!e||i)return;let E=D.currentTime+(C||0),y=D.createOscillator(),A=D.createBiquadFilter(),X=D.createGain();y.type="triangle",y.frequency.setValueAtTime(M,E),y.frequency.exponentialRampToValueAtTime(Math.max(g,60),E+I*.45),y.frequency.exponentialRampToValueAtTime(Math.max(b,60),E+I),A.type="bandpass",A.frequency.setValueAtTime(g*1.9,E),A.Q.value=2.6,X.gain.setValueAtTime(1e-4,E),X.gain.linearRampToValueAtTime(R,E+.008),X.gain.exponentialRampToValueAtTime(1e-4,E+I),y.connect(A),A.connect(X),X.connect(e),y.start(E),m(y,E+I+.02)}return{unlock(){d()},setMuted(M){i=!!M,e&&t&&e.gain.setValueAtTime(i?0:.72,t.currentTime)},isMuted(){return i},suspend(){if(t&&t.state==="running")try{t.suspend()}catch(M){}},resume(){if(t&&t.state==="suspended"&&!i)try{t.resume()}catch(M){}},pickup(){u("sine",2100,2450,.05,.09)},scrapeRice(){u("sine",1680+Math.random()*240,1420,.035,.06)},scrapeMeat(){u("sine",1420+Math.random()*200,1180,.04,.07)},rimTap(M){M?(u("sine",2900,2860,.24,.1),u("sine",4130,4090,.2,.06)):u("sine",1800,1740,.09,.1)},pokeYolk(){u("sine",420,760,.075,.16,0),u("sine",680,980,.065,.1,.035)},scoopBall(){u("triangle",340,580,.08,.14)},mouthAh(){let M=480+Math.random()*70;f(M,M*1.4,M*1.24,.085,.14,0)},bite(){v(a,!1,.96,.94,1.08,.9)||u("triangle",360,220,.055,.15,0)},chew(){a.length&&Math.random()<.42&&v(a,!1,.62,.95,1.12,.42)},steam(){u("sine",1180,1480,.06,.07,0),u("sine",1480,1760,.07,.06,.05)},refillSlide(){u("sine",1400,1760,.08,.09,.05),u("sine",1760,2100,.1,.1,.16)},saveOk(){u("triangle",880,880,.1,.15,0),u("triangle",1320,1320,.13,.17,.09)},payOk(){u("triangle",1046,1046,.09,.16,0),u("triangle",1318,1318,.09,.16,.08),u("triangle",1568,1568,.12,.18,.16),u("sine",2093,2093,.18,.14,.24)},billSlap(M){let g=Math.min(M||0,7),I=[523,587,659,784,880,1046,1175,1318][g]||1046;u("triangle",280,420,.045,.15,0),u("triangle",I,I*1.03,.12,.16,.02)},coinCollect(){u("triangle",880,1175,.08,.16,0),u("sine",1318,1760,.14,.16,.06)},gibberish(M){if(v(o,!0,.9,.94,1.08,1.15))return;let g=Math.max(4,Math.min(8,M||5)),b=[540,620,710,800,910],I=0;for(let R=0;R<g;R++){let C=b[Math.floor(Math.random()*b.length)],D=.055;f(C,C*1.25,C*.95,D,.15,I),I+=D+.018}},squeak(){v(o,!0,.78,1.02,1.14,.45)||f(620,960,760,.09,.16,0)},propTap(){u("triangle",480,620,.055,.12)}}}function Jl(n,t,e){let i=new Ns,s=new Ye(new F(0,1,0),0),r=new Ot,a=new F,o=null,l="mouse",c=0,h=0,p=0,d=0,m=0,x=0,v=0,u=!1;function f(A,X){let{width:P,height:S}=t.getSize();return r.x=A/Math.max(P,1)*2-1,r.y=-(X/Math.max(S,1))*2+1,i.setFromCamera(r,t.camera),i.ray}function M(A,X,P,S){let B=f(A,X);return s.constant=-(P||0),B.intersectPlane(s,S)||S.set(0,P||0,.1),S.x=Math.max(-.48,Math.min(.48,S.x)),S.z=Math.max(-.24,Math.min(.74,S.z)),S}function g(A,X,P,S){let B=f(A,X);return s.constant=-(P||0),!!B.intersectPlane(s,S)}function b(A,X,P){return M(A,X,0,P)}function I(A,X,P){if(P==="touch"){let{scale:S}=t.getSize(),B=Math.min(28,20*S);return{x:A,y:X-B}}return{x:A,y:X}}function R(A,X){let P=f(A,X),S=new F,B=g(A,X,.02,S);return{rayOrigin:P.origin.clone(),rayDir:P.direction.clone(),rawGround:B?S:null}}function C(A){if(u||o!==null||A.target&&A.target!==n)return;let X=A.pointerType==="touch",{width:P}=t.getSize();if(X&&(A.clientX<12||A.clientX>P-12))return;A.preventDefault(),o=A.pointerId,l=A.pointerType||"mouse";try{n.setPointerCapture(o)}catch(V){}let S=performance.now();c=S,x=S,h=A.clientX,p=A.clientY,d=A.clientX,m=A.clientY,v=0;let B=I(A.clientX,A.clientY,l);M(B.x,B.y,.04,a);let U=R(A.clientX,A.clientY);e.emit("input:down",{x:A.clientX,y:A.clientY,aimX:B.x,aimY:B.y,pointerType:l,ground:a.clone(),rawGround:U.rawGround,rayOrigin:U.rayOrigin,rayDir:U.rayDir})}function D(A){if(o===null||A.pointerId!==o)return;A.preventDefault();let X=performance.now(),P=Math.max(X-x,1),S=A.clientX-d,B=A.clientY-m,U=Math.hypot(S,B),V=U/P,k=Math.hypot(A.clientX-h,A.clientY-p);k>v&&(v=k),d=A.clientX,m=A.clientY,x=X;let O=I(A.clientX,A.clientY,l);M(O.x,O.y,.04,a),e.emit("input:move",{x:A.clientX,y:A.clientY,aimX:O.x,aimY:O.y,pointerType:l,ground:a.clone(),stepPx:U,speedPxMs:V,movedMax:v})}function E(A,X){if(o===null||A.pointerId!==o)return;A.preventDefault();try{n.releasePointerCapture(o)}catch(V){}o=null;let{scale:P}=t.getSize(),S=performance.now()-c,B=!X&&S<260&&v<10*P,U=R(A.clientX,A.clientY);e.emit("input:up",{x:A.clientX,y:A.clientY,isTap:B,movedMax:v,pointerType:l,rawGround:U.rawGround,rayOrigin:U.rayOrigin,rayDir:U.rayDir})}function y(A){A.target===n&&A.preventDefault()}return n.addEventListener("pointerdown",C,{passive:!1}),n.addEventListener("pointermove",D,{passive:!1}),n.addEventListener("pointerup",A=>E(A,!1),{passive:!1}),n.addEventListener("pointercancel",A=>E(A,!0),{passive:!1}),n.addEventListener("touchmove",y,{passive:!1}),{setLocked(A){u=!!A},screenToGround:b,screenToPlaneY:M,screenToPlaneUnclamped:g}}function wo(n,t,e){let i=Math.max(0,Math.min(1,(e-n)/(t-n)));return i*i*(3-2*i)}function bo(n,t,e,i,s,r,a,o){if(!n||!t)return-1;let l=(n.x-e)/r,c=(n.y-i)/a,h=(n.z-s)/o,p=t.x/r,d=t.y/a,m=t.z/o,x=p*p+d*d+m*m,v=l*p+c*d+h*m,u=l*l+c*c+h*h-1,f=v*v-x*u;if(f<0||x<=1e-8)return-1;let M=(-v-Math.sqrt(f))/x;return M>0?M:-1}function Zl(n,t,e,i){if(!n||!t||Math.abs(t.y)<1e-5)return!1;let s=(e-n.y)/t.y;return s<=0?!1:(i.set(n.x+t.x*s,e,n.z+t.z*s),!0)}var Kl={rice:["\u7C73\u996D\u88F9\u7740\u8089\u6C41\u771F\u9999","\u70ED\u4E4E\u4E4E\u7684\u771F\u8212\u670D","\u6162\u70B9\u5582\uFF0C\u5403\u5F97\u5B8C","\u6CF0\u7C73\u5438\u6EE1\u6C64\u6C41\u592A\u7EDD\u4E86","\u518D\u5582\u4E00\u53E3\u7C73\u996D\u561B"],meat:["\u7A0D\u5FAE\u6709\u70B9\u8FA3\uFF0C\u7279\u4E0B\u996D","\u8FD9\u53E3\u8089\u672B\u591F\u9999","\u8FA3\u5F97\u521A\u597D\uFF0C\u518D\u6765\u4E00\u53E3","\u4E5D\u5C42\u5854\u7092\u8089\u672B\u592A\u5730\u9053\u4E86","\u8D8A\u8FA3\u8D8A\u60F3\u5403"],egg:["\u6D41\u5FC3\u86CB\u62CC\u996D\u6700\u7A33\u4E86","\u86CB\u9EC4\u88F9\u5728\u996D\u4E0A\u597D\u9999","\u8FD9\u53E3\u6D41\u5FC3\u592A\u6EE1\u8DB3\u4E86","\u7126\u8FB9\u714E\u86CB\u6B63\u5408\u80C3\u53E3"],curry:["\u5927\u9C7C\u86CB\u597D\u5F39\u7259","\u5496\u55B1\u5473\u591F\u6D53\u90C1","\u4E00\u53E3\u4E00\u5927\u9897\u592A\u723D\u4E86","\u6C41\u6C34\u5728\u5634\u91CC\u7206\u5F00\u4E86"],cucumber:["\u9752\u74DC\u8106\u8106\u7684\u6B63\u597D\u89E3\u8FA3","\u56BC\u7740\u597D\u6E05\u723D","\u5494\u5693\u4E00\u53E3\u771F\u89E3\u817B"],clear:["\u8FD9\u76D8\u5403\u5E72\u51C0\u5566\uFF0C\u771F\u75DB\u5FEB","\u809A\u76AE\u5706\u4E86\u4E00\u5708\uFF0C\u597D\u6EE1\u8DB3"],poke:["\u6233\u6211\u5E72\u561B\uFF0C\u8FD8\u6CA1\u5403\u9971\u5462","\u809A\u5B50\u8FD8\u6709\u7A7A\u4F4D\uFF0C\u7EE7\u7EED\u5582","\u4ECA\u5929\u8FD9\u684C\u5403\u5F97\u771F\u5F00\u5FC3","\u966A\u6211\u591A\u5403\u4E24\u53E3\u561B"]};function Im(n){let t=Kl[n]||Kl.rice;return t[Math.floor(Math.random()*t.length)]}function jl({rig:n,rendererRig:t,input:e,food:i,frog:s,fx:r,audio:a,storage:o,checkout:l,bus:c}){let{anchors:h,meshes:p}=n,d="IDLE",m=!1,x=null,v=null,u=0,f=0,M=null,g=0,b=0,I=0,R=0,C=0,D=0,E=0,y=2,A=!1,X=0,P=!1,S=h.spoonRest.clone(),B=h.spoonRest.clone(),U=h.spoonRest.clone(),V=0,k=!1,O=0,$=0,st=0,rt=0,dt=0,q=0,G=!1,et=new F,pt=new F,xt=new F,ht=new F,It=new F;function wt(L,H){let{width:Y,height:Q}=t.getSize();return H.copy(L).project(t.camera),H.x=(H.x*.5+.5)*Y,H.y=(-H.y*.5+.5)*Q,H}function z(L){if(d===L)return;let H=d;d=L,c.emit("fsm:state",{state:L,prev:H})}function at(){let{width:L,height:H}=t.getSize();return wt(h.mouth,xt),{x:xt.x||L*.54,y:xt.y||H*.3}}function tt(L,H){A=!0,X=2.3,t.setChatMode(!0),s.setChatFacing(!0);let Y=Im(L),Q=Math.max(4,Math.min(8,Math.round(Y.length/2.2)));s.startTalk(H||"happy",1.35),a.gibberish(Q,H||"happy"),c.emit("closeup:caption",{text:Y,show:!0}),c.emit("closeup:state",{active:!0})}function it(){!A&&X<=0||(A=!1,X=0,t.setChatMode(!1),s.setChatFacing(!1),c.emit("closeup:caption",{text:"",show:!1}),c.emit("closeup:state",{active:!1}))}function nt(L,H,Y){let Q=.038,ft=Math.hypot(L-h.platePorcelain.x,H-h.platePorcelain.z),_t=h.plateRadius||.13;if(ft<_t+.03){let vt=h.platePorcFloorY||.03,Et=ft>_t-.025;Q=Math.max(Q,Y&&!Et?vt+.024:vt+.044)}let ot=h.steelAxes&&h.steelAxes[0]||.149,ut=h.steelAxes&&h.steelAxes[1]||.113,Rt=Math.hypot((L-h.plateSteel.x)/(ot+.025),(H-h.plateSteel.z)/(ut+.025));if(Rt<1){let vt=h.plateSteelFloorY||.019,Et=Rt>.78;Q=Math.max(Q,Y&&!Et?vt+.024:vt+.044)}let lt=(h.boxSize&&h.boxSize[0]||.2)*.5+.025,Yt=(h.boxSize&&h.boxSize[2]||.158)*.5+.025;if(Math.abs(L-h.curryBox.x)<lt&&Math.abs(H-h.curryBox.z)<Yt){let vt=Math.abs(L-h.curryBox.x)>lt-.035||Math.abs(H-h.curryBox.z)>Yt-.035;Q=Math.max(Q,Y&&!vt?.056:.076)}return Q}function St(L,H,Y,Q){let ft=at(),{scale:_t}=t.getSize(),ot=Math.hypot(L-ft.x,H-ft.y);if(Y){let Rt=1-wo(42*_t,175*_t,ot),lt=.095+(h.mouth.y-.095)*Rt;e.screenToPlaneY(L,H,lt,ht);let Yt=h.mouth.z+.036;ht.z<Yt&&Math.abs(ht.x-h.frogPos.x)<.14&&(ht.z=Yt);let vt=nt(ht.x,ht.z,!1)+.022;return ht.y=Math.max(lt,vt),ht}e.screenToPlaneY(L,H,.042,ht);let ut=h.frogPos.z+.11;return ht.z<ut&&Math.abs(ht.x-h.frogPos.x)<.13&&(ht.z=ut),ht.y=nt(ht.x,ht.z,Q),ht}function mt(L){let H=L.rayOrigin,Y=L.rayDir,Q=L.rawGround;if(l&&l.tryCollectBillByRay(H,Y,Q))return;let ft=[],_t=h.frogPos,ot=bo(H,Y,_t.x,_t.y+.158,_t.z+.015,.092,.162,.088);ot>0&&ft.push({kind:"frog",t:ot});let ut=h.propStand,Rt=bo(H,Y,ut.x,ut.y+.088,ut.z,.078,.105,.085);Rt>0&&ft.push({kind:"lying",t:Rt});let lt=h.propPivots||[],Yt=[{idx:2,cy:.058,rx:.046,ry:.064,rz:.046},{idx:3,cy:.098,rx:.042,ry:.104,rz:.042},{idx:4,cy:.122,rx:.044,ry:.128,rz:.044}];for(let vt=0;vt<Yt.length;vt++){let Et=Yt[vt],bt=lt[Et.idx];if(!bt)continue;let Ct=bo(H,Y,bt.x,bt.y+Et.cy,bt.z,Et.rx,Et.ry,Et.rz);Ct>0&&ft.push({kind:"prop",propIdx:Et.idx,t:Ct})}if(ft.length>0){ft.sort((Et,bt)=>Et.t-bt.t);let vt=ft[0];if(vt.kind==="frog"){s.triggerPoke(),tt("poke","shy");return}if(vt.kind==="lying"){it(),c.emit("checkout:spitOne");return}if(vt.kind==="prop"){i.triggerPropBounce(vt.propIdx),a.propTap();return}}if(Zl(H,Y,h.yolk0.y,It)&&Math.hypot(It.x-h.yolk0.x,It.z-h.yolk0.z)<=.048&&i.pokeYolk(0)){a.pokeYolk();return}if(Zl(H,Y,h.yolk1.y,It)&&Math.hypot(It.x-h.yolk1.x,It.z-h.yolk1.z)<=.048&&i.pokeYolk(1)){a.pokeYolk();return}if(Q){let vt=i.hitTestZone(Q);vt&&(vt.zone==="porcelain"||vt.zone==="steel")&&a.rimTap(vt.zone==="steel")}}function Mt(){if(!x)return;let L=x.foodType;x=null,i.setSpoonFoodVisual(null),g=.05,rt=.08,dt=.36,I=0;let H=performance.now();C>0&&H-C<=2200?R++:R=1;let Y=o.get();Y.bites++,Y.byFood[L]!==void 0&&Y.byFood[L]++,R>Y.bestCombo&&(Y.bestCombo=R),Y.onboarded||(Y.onboarded=!0,c.emit("onboard:done")),o.scheduleSave(),a.bite(),b=s.startChew(L),z("CHEWING");let Q=h.mouth.clone();if(L==="rice"?r.burst("rice",Q,3):L==="meat"?(r.burst("steam",Q,3),a.steam()):L==="egg"?r.burst("sparkle",Q,6):L==="curry"?r.burst("curry",Q,2):L==="cucumber"&&r.burst("cucumber",Q,4),R>=2&&i.triggerPropBounce(0),E++,E>=y){E=0,y=2+Math.floor(Math.random()*2);let ft=L==="meat"?"spicy":"happy";setTimeout(()=>{!m&&d!=="REFILL"&&tt(L,ft)},360)}c.emit("bite:done",{foodType:L,bites:Y.bites,clears:Y.clears,combo:R})}function Bt(L){let H=o.get();H.clears++,o.scheduleSave(),i.triggerPropBounce(0),E=0,y=2,setTimeout(()=>{!m&&d!=="REFILL"&&tt("clear","happy")},320);let Y=L==="porcelain"?h.platePorcelain:L==="steel"?h.plateSteel:h.curryBox,Q=wt(Y,pt),ft=i.areAllCleared();c.emit("plate:cleared",{plateKey:L,x:Q.x,y:Q.y,clears:H.clears,bites:H.bites,allCleared:ft}),ft&&c.emit("meal:allCleared")}function T(){it(),q=.95,G=!1,m=!1,k=!1,x=null,i.setSpoonFoodVisual(null),z("REFILL"),a.refillSlide()}c.on("meal:serveNew",T),c.on("closeup:dismiss",it),c.on("input:down",L=>{if(a.unlock(),d==="REFILL")return;let H=t.getChatBlend?t.getChatBlend():0;if(A||H>.16){it(),P=!0,m=!0,k=!1;return}if(P=!1,m=!0,k=!!x,k){V=.08;let Y=St(L.aimX,L.aimY,!0,!1);B.copy(Y),U.copy(Y),d!=="CHEWING"&&(a.pickup(),z("CARRYING"))}}),c.on("input:move",L=>{if(!m||d==="REFILL")return;let{scale:H}=t.getSize();if(P){let vt=t.getChatBlend?t.getChatBlend():0;if(L.movedMax<22*H||vt>.42)return;P=!1}if(L.movedMax<6*H)return;let Y=i.hitTestZone(L.ground);if(!k){k=!0,V=.08;let vt=St(L.aimX,L.aimY,!!x,!!Y);B.copy(vt),U.copy(vt)}let Q=Y?Y.zone:null;Q!==M&&(Q==="porcelain"||Q==="steel")&&a.rimTap(Q==="steel"),M=Q;let ft=St(L.aimX,L.aimY,!!x,!!Y),_t=(ft.x-U.x)*32;if($+=Math.max(-8,Math.min(8,-_t)),U.copy(ft),B.copy(ft),!x){if(Y){d==="IDLE"&&(a.pickup(),z("SCOOPING")),Y.foodType==="egg"&&!Y.yolkPoked&&i.pokeYolk(Y.plateIdx)&&(a.pokeYolk(),Y.yolkPoked=!0),v=Y,L.speedPxMs>=.03&&L.speedPxMs<=4&&(u+=L.stepPx,Math.floor(u/(24*H))>Math.floor((u-L.stepPx)/(24*H))&&(r.burst(Y.foodType,B,2),Y.foodType==="meat"?a.scrapeMeat(L.speedPxMs):a.scrapeRice(L.speedPxMs)));let vt=Y.foodType==="cucumber"?14*H:24*H;Y.foodType!=="curry"&&u>=vt&&i.consumeScoop(Y)&&(x={foodType:Y.foodType,plateKey:Y.plateKey},u=0,f=0,d!=="CHEWING"&&z("CARRYING"))}else u=0,f=0,v=null,d==="SCOOPING"&&z("IDLE");return}L.speedPxMs>3.8&&r.burst(x.foodType,S,2);let ot=wt(B,pt),ut=at(),Rt=Math.hypot(ot.x-ut.x,ot.y-ut.y),lt=120*H,Yt=78*H;if(d==="CHEWING"){Rt<lt&&D<=0&&(s.triggerShakeHead(),D=.6);return}if(d==="CARRYING"&&Rt<lt?(z("ANTICIPATION"),a.mouthAh()):d==="ANTICIPATION"&&Rt>lt+24*H&&(z("CARRYING"),s.setMouthOpen(0),I=0),d==="ANTICIPATION"){let vt=Math.max(0,Math.min(1,1-Rt/lt));if(s.setMouthOpen(vt*vt*(3-2*vt)),Rt<Yt){let Et=h.mouth.clone();Et.z+=.036,B.lerp(Et,.28)}}}),c.on("input:up",L=>{if(d!=="REFILL"){if(m=!1,k=!1,u=0,f=0,P){P=!1;return}if(L.isTap){mt(L);return}if(x&&d==="ANTICIPATION"){let{scale:H}=t.getSize(),Y=wt(S,pt),Q=at();if(Math.hypot(Y.x-Q.x,Y.y-Q.y)<105*H){Mt();return}}(d==="SCOOPING"||d==="CARRYING"||d==="ANTICIPATION")&&(s.setMouthOpen(0),z("IDLE"))}}),c.on("frog:chewTick",L=>a.chew(L.foodType)),c.on("frog:expression",L=>{L.spicySuper&&(r.burst("steam",h.mouth,6),a.steam());let H=wt(h.mouth,pt);c.emit("hud:sticker",{label:L.label,gold:L.gold,x:H.x,y:H.y-42})});function _(L){if(g>0){g=Math.max(0,g-L);return}if(D>0&&(D-=L),X>0&&(X-=L,X<=0&&it()),dt>0){dt=Math.max(0,dt-L);let ft=1-dt/.36;t.setZoomPulse(Math.sin(ft*Math.PI))}else t.setZoomPulse(0);if(m&&k&&!x&&v&&(v.foodType==="curry"||v.foodType==="cucumber")){f+=L;let ft=v.foodType==="curry"?.11:.09;f>=ft&&i.consumeScoop(v)&&(x={foodType:v.foodType,plateKey:v.plateKey},v.foodType==="curry"&&(a.scoopBall(),r.burst("curry",S,3)),f=0,d!=="CHEWING"&&z("CARRYING"))}if(d==="ANTICIPATION"&&x){let{scale:ft}=t.getSize(),_t=wt(S,pt),ot=at();Math.hypot(_t.x-ot.x,_t.y-ot.y)<50*ft?(I+=L*1e3,I>=55&&Mt()):I=0}if(d==="CHEWING"&&(b-=L,b<=0)){C=performance.now();let ft=i.checkNewlyCleared();ft&&Bt(ft),z(m&&x?"CARRYING":"IDLE")}if(d==="REFILL"){q-=L;let ft=.95-Math.max(0,q);if(ft<.35){let _t=wo(0,.35,ft);et.set(0,0,_t*.48),n.setPlateOffset("porcelain",et),n.setPlateOffset("steel",et),n.setPlateOffset("curry",et)}else if(ft<.8){G||(G=!0,i.refillAll());let _t=1-wo(.35,.8,ft);et.set(_t*.32,0,-_t*.28),n.setPlateOffset("porcelain",et),n.setPlateOffset("steel",et),n.setPlateOffset("curry",et)}else et.set(0,0,0),n.setPlateOffset("porcelain",et),n.setPlateOffset("steel",et),n.setPlateOffset("curry",et);q<=0&&(et.set(0,0,0),n.setPlateOffset("porcelain",et),n.setPlateOffset("steel",et),n.setPlateOffset("curry",et),c.emit("refill:end"),z("IDLE"))}if(m&&k&&d!=="REFILL"){let ft=V>0?34:28;V>0&&(V=Math.max(0,V-L)),S.lerp(B,1-Math.exp(-L*ft))}else S.lerp(h.spoonRest,1-Math.exp(-L*12));st+=((m&&k?x?.24:.14:0)-st)*(1-Math.exp(-L*14));let Y=5*Math.PI/180,Q=-45*O-8.2*$;$+=Q*L,O=Math.max(-Y,Math.min(Y,O+$*L)),p.spoon.position.copy(S),rt>0&&(rt=Math.max(0,rt-L),p.spoon.position.x+=(Math.random()-.5)*.004),p.spoon.rotation.set(0,h.spoonRestYaw||-.6435,O+st),s.setLookTarget(S,d==="ANTICIPATION")}return{update:_,getState(){return d},isCloseupActive(){return A},dismissCloseup:it,getMouthScreenPos:at,testTrigger(L,H){if(L==="pokeYolk")return i.pokeYolk(H||0),a.pokeYolk(),!0;if(L==="feed"){let Y=H||"meat";return x={foodType:Y,plateKey:"porcelain"},i.setSpoonFoodVisual(Y),Mt(),!0}return L==="refill"?(T(),!0):L==="tapProp"?((H||0)===0?c.emit("checkout:spitOne"):(i.triggerPropBounce(H||0),a.propTap()),!0):L==="pokeFrog"?(A?it():(s.triggerPoke(),tt("poke","shy")),!0):!1}}}function $l({storage:n,audio:t,bus:e}){let i=document.getElementById("hud"),s=document.getElementById("stat-bites"),r=document.getElementById("stat-coins"),a=document.getElementById("dish-porcelain"),o=document.getElementById("dish-steel"),l=document.getElementById("dish-curry"),c=document.getElementById("arc-porcelain"),h=document.getElementById("arc-steel"),p=document.getElementById("arc-curry"),d=document.getElementById("fill-porcelain"),m=document.getElementById("fill-steel"),x=document.getElementById("fill-curry"),v=document.getElementById("btn-mute"),u=document.getElementById("icon-sound-on"),f=document.getElementById("icon-sound-off"),M=document.getElementById("btn-checkout"),g=document.getElementById("btn-card"),b=document.getElementById("sticker"),I=document.getElementById("combo-tag"),R=document.getElementById("stamp"),C=document.getElementById("onboard"),D=document.getElementById("toast-tip"),E=document.getElementById("closeup-caption"),y=0,A=0,X=0,P=0,S=0,B=!1,U=!1,V=94.25,k=97.6;function O(G,et,pt,xt,ht){let It=Math.max(0,Math.min(1,xt));if(et&&(et.style.strokeDasharray=ht.toFixed(2),et.style.strokeDashoffset=((1-It)*ht).toFixed(2)),pt){let wt=It<=.01?0:.28+.72*Math.sqrt(It);pt.style.transform="scale("+wt.toFixed(3)+")",pt.style.opacity=It<=.01?"0":"1"}G&&G.classList.toggle("is-empty",It<=.01)}function $(){i&&i.classList.toggle("is-dimmed",B||U)}function st(G,et){!D||!G||(D.textContent=G,D.classList.add("is-show"),clearTimeout(P),P=setTimeout(()=>D.classList.remove("is-show"),et||2e3))}function rt(G){let et=n.get();if(s&&(s.textContent=et.bites+" \u53E3"),r&&(r.textContent=et.naiwaCoins.toLocaleString()+" \u5976\u5E01",G&&(r.classList.add("is-bump"),clearTimeout(S),S=setTimeout(()=>r.classList.remove("is-bump"),220))),g){let pt=et.bites<1&&et.clears<1;g.disabled=pt,g.title=pt?"\u5582\u7B2C\u4E00\u53E3\u540E\u751F\u6210\u6218\u7EE9\u5361":"\u67E5\u770B\u6218\u7EE9\u5361"}}function dt(){if(!v)return;let G=t.isMuted();v.classList.toggle("is-muted",G),v.setAttribute("aria-pressed",G?"true":"false"),v.setAttribute("aria-label",G?"\u5F00\u542F\u58F0\u97F3":"\u9759\u97F3"),u&&(u.style.display=G?"none":"block"),f&&(f.style.display=G?"block":"none")}function q(){v&&(v.disabled=!1,v.addEventListener("click",()=>{t.unlock();let G=!t.isMuted();t.setMuted(G),n.get().muted=G,n.scheduleSave(),dt()})),M&&(M.disabled=!1,M.addEventListener("click",()=>{t.unlock(),e.emit("checkout:open")})),g&&g.addEventListener("click",()=>{g.disabled||e.emit("card:open")}),rt(!1),dt(),O(a,c,d,1,V),O(o,h,m,1,k),O(l,p,x,1,V),C&&!n.get().onboarded&&C.classList.add("is-show")}return e.on("food:ratios",G=>{O(a,c,d,G.porcelain,V),O(o,h,m,G.steel,k),O(l,p,x,G.curry,V)}),e.on("checkout:status",({canPay:G,mealPaid:et,dealingPay:pt,allCleared:xt})=>{M&&(M.disabled=!!pt,et?(M.textContent="\u518D\u6765\u4E00\u684C",M.classList.toggle("is-ready",!!xt)):(M.textContent="\u7ED3\u8D26",M.classList.toggle("is-ready",!!(G||xt))))}),e.on("checkout:paid",()=>{g&&!g.disabled&&(g.classList.remove("is-pulse"),g.offsetWidth,g.classList.add("is-pulse"))}),e.on("fsm:state",({state:G})=>{B=G==="CARRYING"||G==="ANTICIPATION",$()}),e.on("closeup:state",({active:G})=>{U=!!G,$()}),e.on("closeup:caption",({text:G,show:et})=>{E&&(et&&G?(E.textContent=G,E.classList.add("is-show")):E.classList.remove("is-show"))}),e.on("hud:toast",({text:G,duration:et})=>{st(G,et)}),e.on("bite:done",({combo:G})=>{rt(!1),G>=3&&I&&(I.textContent="\xD7"+G,I.style.left="54%",I.style.top="18%",I.classList.add("is-show"),clearTimeout(A),A=setTimeout(()=>I.classList.remove("is-show"),1e3))}),e.on("coins:updated",({delta:G})=>{rt(!!(G&&G>0))}),e.on("hud:sticker",({label:G,gold:et,x:pt,y:xt})=>{if(!b||!G)return;let ht=window.innerWidth||390,It=Math.max(56,Math.min(ht-56,pt)),wt=Math.max(88,xt);b.textContent=G,b.className=et?"is-gold":"",b.style.left=It+"px",b.style.top=wt+"px",b.offsetWidth,b.classList.add("is-show"),clearTimeout(y),y=setTimeout(()=>b.classList.remove("is-show"),920)}),e.on("plate:cleared",({x:G,y:et,allCleared:pt})=>{rt(!1),R&&(R.style.left=G+"px",R.style.top=et+"px",R.classList.add("is-show"),clearTimeout(X),X=setTimeout(()=>R.classList.remove("is-show"),860)),pt&&M&&(M.classList.add("is-ready"),M.classList.remove("is-pulse"),M.offsetWidth,M.classList.add("is-pulse"))}),e.on("onboard:done",()=>{C&&C.classList.remove("is-show")}),{initControls:q,updateStats:rt,showToast:st}}var Ws=5e4,ic=6,tc=Ws*ic,Lm=7,To=["\u5410\u5E01\u5566","\u5657\uFF0C\u5410\u4E86","\u62FF\u53BB\u82B1"],ec=[{x:.18,z:-.06,yaw:-.25},{x:.08,z:-.05,yaw:-.08},{x:.25,z:.02,yaw:.18},{x:-.07,z:-.07,yaw:.14},{x:.15,z:.03,yaw:-.34},{x:.28,z:-.09,yaw:-.12},{x:-.03,z:.03,yaw:.24}],nc=[{x:-.046,z:.012,yaw:-.24},{x:-.018,z:-.008,yaw:-.1},{x:.012,z:.008,yaw:.04},{x:.04,z:-.01,yaw:.18},{x:-.008,z:.02,yaw:-.15},{x:.024,z:.002,yaw:.26}];function sc({rig:n,rendererRig:t,food:e,frog:i,fx:s,audio:r,storage:a,bus:o}){let l=document.getElementById("checkout-modal"),c=document.getElementById("checkout-items"),h=document.getElementById("checkout-total"),p=document.getElementById("checkout-balance"),d=document.getElementById("checkout-paid-stamp"),m=document.getElementById("checkout-note"),x=document.getElementById("btn-checkout-close"),v=document.getElementById("btn-pay-coins"),u=document.getElementById("btn-new-table"),f=document.getElementById("btn-checkout-card"),M=n&&n.billPool?n.billPool:[],g=n&&n.anchors&&n.anchors.propStand?n.anchors.propStand:new F(.268,0,-.245),b=n&&n.anchors&&n.anchors.mouth?n.anchors.mouth:new F(.039,.252,-.159),I=!1,R=!1,C=!1,D=0,E=null,y=0,A=-1,X=[],P=[],S=0,B=new F;function U(at){if(!t)return{x:200,y:240};let{width:tt,height:it}=t.getSize();return B.copy(at).project(t.camera),{x:(B.x*.5+.5)*tt,y:(-B.y*.5+.5)*it}}function V(){if(!e)return;let at=a.get(),tt=e.getMealSummary(),it=!R&&!C&&tt.hasAnyEaten&&tt.total>0&&at.naiwaCoins>=tt.total;o.emit("checkout:status",{canPay:it,mealPaid:R,dealingPay:C,allCleared:tt.allCleared,hasAnyEaten:tt.hasAnyEaten,total:tt.total})}function k(){y=0,R=!1,C=!1,X.length=0,P.length=0;for(let at=0;at<M.length;at++)M[at].visible=!1,M[at].scale.set(1,1,1);V()}function O(){let at=0;for(let tt=0;tt<X.length;tt++)(X[tt].state==="ON_TABLE"||X[tt].state==="FLYING")&&at++;return at}function $(){let at=new Set;for(let tt=0;tt<X.length;tt++)X[tt].state!=="DONE"&&at.add(X[tt].poolIdx);for(let tt=0;tt<7&&tt<M.length;tt++)if(!at.has(tt))return tt;return-1}function st(){let at=Math.floor(Math.random()*To.length);return at===A&&(at=(at+1)%To.length),A=at,To[at]}function rt(){if(C)return;let at=new F(g.x,g.y+.145,g.z),tt=U(at),it=O(),nt=a.get().naiwaCoins+it*Ws,St=!R&&nt<tc,mt=$();if(y>=Lm&&!St||mt<0){e&&e.triggerPropBounce(0),r.squeak(),o.emit("hud:sticker",{label:it>=7?"\u5148\u6361\u684C\u4E0A\u5E01":"\u5410\u7A7A\u5566",gold:!1,x:tt.x,y:tt.y-12});return}y++;let Mt=M[mt];Mt.visible=!0,Mt.scale.set(1,1,1);let Bt=ec[mt%ec.length],T=new F(g.x-.015,g.y+.095,g.z+.04),_=new F(Bt.x+(Math.random()-.5)*.014,.008+mt*.0022,Bt.z+(Math.random()-.5)*.014),L=Bt.yaw+(Math.random()-.5)*.1;Mt.position.copy(T),Mt.rotation.set(.45,L-.9,.2),e&&e.triggerPropBounce(0),s&&s.burst("sparkle",T,4),X.push({mesh:Mt,poolIdx:mt,slotIdx:mt,state:"FLYING",start:T,end:_,startYaw:L-.9,targetYaw:L,t:0,dur:.28}),o.emit("hud:sticker",{label:st(),gold:!1,x:tt.x,y:tt.y-12})}function dt(at){let tt=X[at],it=tt.mesh.position.clone();tt.state="COLLECTING",tt.t=0,tt.dur=.22,tt.start.copy(tt.mesh.position);let nt=a.get();nt.naiwaCoins+=Ws,a.scheduleSave(),r.coinCollect(),s&&s.burst("sparkle",it,7);let St=U(it);return o.emit("hud:sticker",{label:"+50,000",gold:!0,x:St.x,y:St.y-8}),o.emit("coins:updated",{naiwaCoins:nt.naiwaCoins,delta:Ws}),V(),!0}function q(at,tt,it){if(C)return!1;let nt=-1,St=1/0;if(at&&tt&&Math.abs(tt.y)>1e-4)for(let mt=X.length-1;mt>=0;mt--){let Mt=X[mt];if(Mt.state!=="ON_TABLE"&&!(Mt.state==="FLYING"&&Mt.t>=.65))continue;let T=(Mt.mesh.position.y-at.y)/tt.y;if(T<=0)continue;let _=at.x+tt.x*T,L=at.z+tt.z*T,H=_-Mt.mesh.position.x,Y=L-Mt.mesh.position.z,Q=Math.cos(-Mt.mesh.rotation.y),ft=Math.sin(-Mt.mesh.rotation.y),_t=H*Q-Y*ft,ot=H*ft+Y*Q;if(Math.abs(_t)<=.074&&Math.abs(ot)<=.042){let ut=_t/.074*(_t/.074)+ot/.042*(ot/.042);ut<St&&(St=ut,nt=mt)}}else if(it)for(let mt=X.length-1;mt>=0;mt--){let Mt=X[mt];if(Mt.state!=="ON_TABLE")continue;let Bt=Math.hypot(it.x-Mt.end.x,it.z-Mt.end.z);Bt<.088&&Bt<St&&(St=Bt,nt=mt)}return nt<0?!1:dt(nt)}function G(){P.length=0,C=!0,V(),o.emit("closeup:dismiss");for(let at=0;at<ic;at++){let tt=8+at;if(tt>=M.length)break;let it=M[tt];it.visible=!1,it.scale.set(1.08,1.08,1.08);let nt=nc[at%nc.length],St=new F((at-2.5)*.024,.29,.58),mt=new F(nt.x+(Math.random()-.5)*.008,.011+at*.0034,nt.z+(Math.random()-.5)*.008),Mt=nt.yaw+(Math.random()-.5)*.06;P.push({mesh:it,idx:at,delay:at*.145,state:"QUEUED",start:St,end:mt,startYaw:Mt+(at%2===0?-.58:.58),targetYaw:Mt,t:0,dur:.21})}}function et(){C=!1,R=!0,r.payOk(),e&&e.triggerPropBounce(0),i.startTalk("happy",1.45),r.gibberish(5,"happy");let at=U(b);o.emit("hud:sticker",{label:"\u8001\u677F\u5927\u6C14",gold:!0,x:at.x,y:at.y-44}),V(),o.emit("checkout:paid",{paid:D,naiwaCoins:a.get().naiwaCoins})}function pt(at){for(let tt=0;tt<X.length;tt++){let it=X[tt];if(it.state==="FLYING"){it.t=Math.min(1,it.t+at/it.dur);let nt=1-Math.pow(1-it.t,3);it.mesh.position.lerpVectors(it.start,it.end,nt),it.mesh.position.y+=Math.sin(it.t*Math.PI)*.095,it.mesh.rotation.x=(1-nt)*.45,it.mesh.rotation.z=(1-nt)*.2,it.mesh.rotation.y=it.startYaw+(it.targetYaw-it.startYaw)*nt,it.t>=1&&(it.state="ON_TABLE",it.mesh.position.copy(it.end),it.mesh.rotation.set(0,it.targetYaw,0),r.billSlap(it.slotIdx),s&&s.burst("sparkle",it.end,4))}else if(it.state==="COLLECTING"){it.t=Math.min(1,it.t+at/it.dur);let nt=it.t*it.t;it.mesh.position.y=it.start.y+nt*.14,it.mesh.rotation.y+=at*7;let St=Math.max(.01,1-nt);it.mesh.scale.set(St,St,St),it.t>=1&&(it.state="DONE",it.mesh.visible=!1)}}if(C){let tt=0;for(let it=0;it<P.length;it++){let nt=P[it];if(nt.state==="QUEUED")nt.delay-=at,nt.delay<=0&&(nt.state="SLAPPING",nt.mesh.visible=!0,nt.mesh.position.copy(nt.start),nt.mesh.rotation.set(-.64,nt.startYaw,.16));else if(nt.state==="SLAPPING"){nt.t=Math.min(1,nt.t+at/nt.dur);let St=1-Math.pow(1-nt.t,2.6);nt.mesh.position.lerpVectors(nt.start,nt.end,St),nt.mesh.position.y+=Math.sin(nt.t*Math.PI)*.068,nt.mesh.rotation.x=(1-St)*-.64,nt.mesh.rotation.z=(1-St)*.16,nt.mesh.rotation.y=nt.startYaw+(nt.targetYaw-nt.startYaw)*St,nt.t>=1&&(nt.state="LANDED",nt.mesh.position.copy(nt.end),nt.mesh.rotation.set(0,nt.targetYaw,0),r.billSlap(nt.idx),S=.16,s&&s.burst("sparkle",nt.end,6),i.triggerPoke(),nt.idx%2===1&&e&&e.triggerPropBounce(0))}nt.state==="LANDED"&&tt++}tt===P.length&&P.length>0&&et()}if(S>0&&t){S=Math.max(0,S-at);let tt=Math.sin(S/.16*Math.PI);t.setZoomPulse(tt*.9)}}function xt(at){m&&(m.textContent=at||"",m.classList.toggle("is-empty",!at))}function ht(){let at=a.get(),tt=e.getMealSummary();if(D=tt.total,p&&(p.textContent=at.naiwaCoins.toLocaleString()+" \u5976\u5E01"),h&&(h.textContent=tc.toLocaleString()+" \u5976\u5E01"),d&&d.classList.toggle("is-show",R),c){c.innerHTML="";for(let nt=0;nt<tt.items.length;nt++){let St=tt.items[nt],mt=document.createElement("div");mt.className="bill-row"+(tt.hasAnyEaten?"":" is-muted");let Mt=document.createElement("span");Mt.className="bill-name",Mt.textContent=St.cleared?St.name+" \xB7 \u5149\u76D8":St.name;let Bt=document.createElement("span");Bt.className="bill-price",Bt.textContent=St.price.toLocaleString(),mt.appendChild(Mt),mt.appendChild(Bt),c.appendChild(mt)}}if(R){xt(""),v&&(v.style.display="none"),u&&(u.style.display="inline-flex"),f&&(f.style.display="inline-flex");return}u&&(u.style.display="none"),f&&(f.style.display="none"),v&&(v.style.display="inline-flex");let it=O();if(!tt.hasAnyEaten)xt("\u8FD8\u6CA1\u52A8\u52FA\u5462\u3002"),v&&(v.textContent="\u56DE\u53BB\u5582\u996D",v.dataset.mode="back",v.classList.remove("is-primary"));else if(at.naiwaCoins<D){let nt=D-at.naiwaCoins;it>0?(xt("\u684C\u4E0A\u7684\u5976\u5E01\u8FD8\u6CA1\u6361\u3002"),v&&(v.textContent="\u56DE\u53BB\u6361\u5E01",v.dataset.mode="guide",v.classList.remove("is-primary"))):(xt("\u8FD8\u5DEE "+nt.toLocaleString()+" \u5976\u5E01\uFF0C\u6233\u8EBA\u86D9\u5410\u5E01\u3002"),v&&(v.textContent="\u53BB\u627E\u8EBA\u86D9",v.dataset.mode="guide",v.classList.remove("is-primary")))}else xt(""),v&&(v.textContent="\u62CD\u5E01\u7ED3\u8D26",v.dataset.mode="pay",v.classList.add("is-primary"))}function It(){if(!(I||C)){if(R){k(),o.emit("meal:serveNew");return}I=!0,E=document.activeElement,ht(),l&&l.classList.add("is-open"),v&&v.style.display!=="none"&&v.focus()}}function wt(){I&&(I=!1,l&&l.classList.remove("is-open"),E&&typeof E.focus=="function"&&E.focus(),E=null)}function z(){r.unlock();let at=v?v.dataset.mode:"pay";if(at==="back"){wt();return}if(at==="guide"){let it=O();if(wt(),it===0){if(e&&e.triggerPropBounce(0),s){let nt=g.clone();nt.y+=.11,s.burst("sparkle",nt,8)}r.squeak()}return}let tt=a.get();tt.naiwaCoins<D||D<=0||(tt.naiwaCoins-=D,tt.totalSpent+=D,tt.billsPaid+=1,a.flush(),o.emit("coins:updated",{naiwaCoins:tt.naiwaCoins,delta:-D}),wt(),G())}return x&&x.addEventListener("click",wt),v&&v.addEventListener("click",z),u&&u.addEventListener("click",()=>{wt(),k(),o.emit("meal:serveNew")}),f&&f.addEventListener("click",()=>{wt(),o.emit("card:open")}),l&&l.addEventListener("click",at=>{at.target===l&&wt()}),o.on("checkout:open",It),o.on("checkout:spitOne",rt),o.on("meal:serveNew",k),o.on("bite:done",V),{open:It,close:wt,update:pt,spitOneBill:rt,tryCollectBillByRay:q,tryCollectBillAt(at){return q(null,null,at)},isMealPaid(){return R},isOpen(){return I}}}var Dm={rice:"\u9999\u55B7\u55B7\u6CF0\u7C73\u996D",meat:"\u560E\u629B\u8FA3\u8089\u672B",egg:"\u7126\u8106\u6D41\u5FC3\u86CB",cucumber:"\u8106\u723D\u9752\u74DC\u7247",curry:"\u5927\u9897\u5496\u55B1\u9C7C\u86CB"},Vm=["JAN","FEB","MAR","APR","MAY","JUN","JUL","AUG","SEP","OCT","NOV","DEC"];function Ys(n,t,e,i,s,r){n.beginPath(),n.moveTo(t+r,e),n.arcTo(t+i,e,t+i,e+s,r),n.arcTo(t+i,e+s,t,e+s,r),n.arcTo(t,e+s,t,e,r),n.arcTo(t,e,t+i,e,r),n.closePath()}function rc(n,t,e,i,s){let r=Array.from(t),a=0,o=[];for(let c=0;c<r.length;c++){let h=n.measureText(r[c]).width;o.push(h),a+=h+(c<r.length-1?s:0)}let l=e-a*.5;n.textAlign="left";for(let c=0;c<r.length;c++)n.fillText(r[c],l,i),l+=o[c]+s}function Um(n,t,e,i,s){n.beginPath();for(let r=0;r<10;r++){let a=r%2===0?i:s,o=-Math.PI*.5+r*Math.PI/5,l=t+Math.cos(o)*a,c=e+Math.sin(o)*a;r===0?n.moveTo(l,c):n.lineTo(l,c)}n.closePath(),n.fill()}function oc(n,t,e,i,s,r,a){let o=i/r;n.beginPath(),n.moveTo(t,e),n.lineTo(t+i,e),n.lineTo(t+i,e+s);for(let l=r;l>=1;l--){let c=t+l*o,h=t+(l-.5)*o,p=t+(l-1)*o;n.lineTo(c,e+s),n.lineTo(h,e+s-a),n.lineTo(p,e+s)}n.closePath()}function Nm(n,t,e,i,s,r){let a=[],o=r*2654435761>>>0;a.push(2,1,1,2,1,3);let l=10;for(;l<168;){o=o*1664525+1013904223>>>0;let p=1+o%4,d=1+(o>>>4)%3;a.push(p,d),l+=p+d}a.push(3,1,1,2,2),l+=9;let c=i/l,h=t;n.fillStyle="#181513";for(let p=0;p<a.length;p++){let d=a[p]*c;p%2===0&&n.fillRect(h,e,Math.max(1.5,d-.25),s),h+=d}}function ac({rendererRig:n,rig:t,storage:e,audio:i,bus:s}){let r=document.getElementById("card-modal"),a=document.getElementById("card-sheet"),o=document.getElementById("card-img"),l=document.getElementById("btn-card-close"),c=document.getElementById("btn-save"),h=document.getElementById("btn-post");function p(R){a&&a.setAttribute("data-hint",R||"")}let d="",m=!1,x=null;function v(){let D=document.createElement("canvas");D.width=1080,D.height=1520;let E=D.getContext("2d");if(!E)return"";let y='"Impact","Arial Black","DIN Condensed","Helvetica Neue","PingFang SC",sans-serif',A='"PingFang SC","Noto Sans SC","Helvetica Neue",Arial,sans-serif',X='"SF Mono","Menlo","Courier New",monospace,'+A,P=E.createLinearGradient(0,0,0,1520);P.addColorStop(0,"#D7261B"),P.addColorStop(1,"#C51E14"),E.fillStyle=P,E.fillRect(0,0,1080,1520),E.fillStyle="rgba(255, 246, 234, 0.025)";for(let N=0;N<240;N++){let yt=N*211%1080,Z=N*337%1520;E.fillRect(yt,Z,3,3)}E.save(),E.fillStyle="#FAF6EE",E.textBaseline="top",E.textAlign="center",E.translate(1080*.5,48),E.scale(.84,1.12),E.font="900 112px "+y,E.fillText("PAD KRA PAO",0,0),E.restore(),E.fillStyle="#FAF6EE",E.textAlign="center",E.textBaseline="top",E.font="800 64px "+A,E.fillText("\u560E\u629B\u996D\u5582\u5976\u86D9",1080*.5,190);let S=88,B=294,U=904,V=104;E.save(),E.shadowColor="rgba(20, 6, 4, 0.42)",E.shadowBlur=26,E.shadowOffsetY=12,Ys(E,S,B,U,V,18);let k=E.createLinearGradient(0,B,0,B+V);k.addColorStop(0,"#E7EAEE"),k.addColorStop(.16,"#C8CDD3"),k.addColorStop(.52,"#A7AEB6"),k.addColorStop(.86,"#7E858D"),k.addColorStop(1,"#5E646B"),E.fillStyle=k,E.fill(),E.restore(),E.save(),Ys(E,S+3,B+3,U-6,V-6,15),E.strokeStyle="rgba(255, 255, 255, 0.52)",E.lineWidth=3,E.stroke(),E.restore();let O=S+64,$=B+54,st=U-128;Ys(E,O,$,st,18,8),E.fillStyle="#181412",E.fill();let dt=148,q=$+7,G=784,et=1018,pt=26,xt=18;E.save(),E.shadowColor="rgba(18, 6, 4, 0.36)",E.shadowBlur=30,E.shadowOffsetY=16,oc(E,dt,q,G,et,pt,xt);let ht=E.createLinearGradient(dt,q,dt+G,q+et);ht.addColorStop(0,"#F5F0E6"),ht.addColorStop(.5,"#FAF6EE"),ht.addColorStop(1,"#EDE6D8"),E.fillStyle=ht,E.fill(),E.restore(),E.save(),oc(E,dt,q,G,et,pt,xt),E.clip();let It=E.createLinearGradient(0,q,0,q+56);It.addColorStop(0,"rgba(22, 17, 15, 0.44)"),It.addColorStop(.45,"rgba(22, 17, 15, 0.14)"),It.addColorStop(1,"rgba(22, 17, 15, 0)"),E.fillStyle=It,E.fillRect(dt,q,G,56);let wt=E.createLinearGradient(dt,0,dt+36,0);wt.addColorStop(0,"rgba(30, 24, 20, 0.10)"),wt.addColorStop(1,"rgba(30, 24, 20, 0)"),E.fillStyle=wt,E.fillRect(dt,q,36,et);let z=E.createLinearGradient(dt+G-36,0,dt+G,0);z.addColorStop(0,"rgba(30, 24, 20, 0)"),z.addColorStop(1,"rgba(30, 24, 20, 0.12)"),E.fillStyle=z,E.fillRect(dt+G-36,q,36,et),E.fillStyle="#1B1715",E.textBaseline="top",E.font="800 26px "+A,rc(E,"BANGKOK STREET DINER",1080*.5,q+30,6),E.font="700 22px "+A,rc(E,"NAIWA TABLE NO.05",1080*.5,q+64,5);let at=dt+40,tt=q+104,it=G-80,nt=446;E.fillStyle="#D12419",E.fillRect(at,tt,it,nt),E.save(),E.fillStyle="#FAF6EE",E.textAlign="center",E.textBaseline="top",E.translate(1080*.5,tt+12),E.scale(.82,1.05),E.font="900 52px "+y,E.fillText("NAIWA'S POV",0,0),E.restore();let{renderer:St,camera:mt}=n,Mt=mt.position.clone(),Bt=mt.quaternion.clone(),T=mt.aspect,_=at+22,L=tt+76,H=it-44,Y=nt-134;mt.position.set(.04,.56,.68),mt.lookAt(.02,.14,-.05),mt.aspect=H/Y,mt.updateProjectionMatrix(),St.render(t.scene,mt),E.save(),Ys(E,_,L,H,Y,10),E.fillStyle="#24201C",E.fill(),E.clip();try{E.drawImage(St.domElement,_,L,H,Y)}catch(N){}E.restore(),mt.position.copy(Mt),mt.quaternion.copy(Bt),mt.aspect=T,mt.updateProjectionMatrix(),St.render(t.scene,mt),E.fillStyle="#181412",E.font="800 30px "+A,E.textAlign="left",E.textBaseline="top",E.fillText("\u0E1C\u0E31\u0E14\u0E01\u0E30\u0E40\u0E1E\u0E23\u0E32 \xB7 \u66FC\u8C37\u8857\u8FB9\u5E72\u996D\u5B9E\u5F55",_,L+Y+13);let Q=e.get();E.textAlign="right",E.font="800 28px "+X,E.fillText("#"+String(Math.max(1,Q.sessions)).padStart(3,"0"),_+H,L+Y+14);let ft=tt+nt+24;E.fillStyle="#1B1715",E.fillRect(at+24,ft,it-48,3);let _t=e.getFavoriteFood(),ot=Dm[_t]||"\u560E\u629B\u8FA3\u8089\u672B",ut=e.getTitle();E.textAlign="left",E.fillStyle="#1B1715",E.font="800 38px "+A,E.fillText("\u5DF2\u6295\u5582 "+Q.bites+" \u53E3  \xB7  \u5149\u76D8 "+Q.clears+" \u76D8",at+12,ft+22),E.font="700 30px "+A,E.fillStyle="#4A413B",E.fillText("\u672C\u684C\u504F\u7231\uFF1A"+ot,at+12,ft+74);let Rt=Math.min(5,Math.max(3,2+Math.ceil(Q.bites/8)+(Q.clears>0?1:0))),lt=at+it-178,Yt=ft+88;for(let N=0;N<5;N++)E.fillStyle=N<Rt?"#1B1715":"rgba(27, 23, 21, 0.22)",Um(E,lt+N*36,Yt,14,6);let vt=new Date,Et=vt.getDate()+" "+Vm[vt.getMonth()]+" "+String(vt.getHours()).padStart(2,"0")+":"+String(vt.getMinutes()).padStart(2,"0"),bt=ft+128;E.fillStyle="#1B1715",E.font="600 28px "+X,E.textAlign="left",E.fillText(Et+"  \xB7  "+ut,at+12,bt),E.textAlign="right",E.fillStyle="#D12419",E.font="700 28px "+X,E.fillText((Q.totalSpent||0).toLocaleString()+" \u5976\u5E01",at+it-12,bt);let Ct=bt+42;E.fillStyle="rgba(27, 23, 21, 0.35)",E.fillRect(at+12,Ct,it-24,2);let zt=Ct+20;Nm(E,at+8,zt,it-16,118,Q.bites*31+Q.clears*7+vt.getDate()),E.save(),E.fillStyle="#1B1715",E.font="italic 800 26px "+A,E.textAlign="center",E.fillText("FEED NAIWA EVERYDAY",1080*.5,zt+134),E.font="700 23px "+A,E.fillStyle="#4A413B",E.fillText("\u5C0F\u7EA2\u4E66\u641C\u300C\u560E\u629B\u996D\u5582\u5976\u86D9\u300D\u4E00\u8D77\u6295\u5582",1080*.5,zt+166),E.restore(),E.restore();let Vt="PAD KRA PAO  \xB7  NAIWA STREET DINER";E.fillStyle="#FAF6EE",E.font="800 30px "+A,E.textAlign="center",E.textBaseline="top",E.fillText(Vt,1080*.5,q+et+30);let Qt=E.measureText(Vt).width;E.fillRect((1080-Qt)*.5,q+et+68,Qt,4);try{return D.toDataURL("image/jpeg",.9)}catch(N){return""}}function u(){m||(m=!0,x=document.activeElement,s.emit("loop:pause",!0),d=v(),o&&d&&(o.src=d),p(""),c&&(c.classList.remove("is-saved"),c.textContent="\u4FDD\u5B58\u56FE\u7247"),r&&r.classList.add("is-open"),h&&h.focus())}function f(){m&&(m=!1,r&&r.classList.remove("is-open"),s.emit("loop:pause",!1),x&&typeof x.focus=="function"&&x.focus(),x=null)}function M(){c&&(c.classList.add("is-saved"),c.textContent="\u5DF2\u4FDD\u5B58"),p("\u6218\u7EE9\u5361\u5DF2\u4FDD\u5B58\u5230\u76F8\u518C"),i.saveOk()}function g(){p("\u957F\u6309\u56FE\u7247\u4FDD\u5B58")}function b(){if(d){try{let R=window.xhs&&window.xhs.miniTool;if(R&&typeof R.saveImageToPhotosAlbum=="function"){let C=R.saveImageToPhotosAlbum({filePath:d,base64:d,success:M,fail:g});C&&typeof C.then=="function"&&C.then(M,g);return}}catch(R){}g()}}function I(){if(d){try{let R=window.xhs&&window.xhs.miniTool;if(R&&typeof R.postNote=="function"){let C=e.get(),D=R.postNote({title:"\u6211\u7ED9\u5976\u86D9\u5582\u4E86 "+C.bites+" \u53E3\u560E\u629B\u996D\uFF01",image:d,images:[d],success:M,fail:g});D&&typeof D.then=="function"&&D.then(M,g);return}}catch(R){}g()}}return l&&l.addEventListener("click",f),c&&c.addEventListener("click",b),h&&h.addEventListener("click",I),r&&r.addEventListener("click",R=>{R.target===r&&f()}),s.on("card:open",u),{open:u,close:f,isOpen(){return m},getLastDataUrl(){return d}}}function lc({rendererRig:n,rig:t,fx:e,audio:i,storage:s,fsm:r,card:a,bus:o}){let l=n.renderer.domElement,c=s.get().quality||"auto",h=0,p=0,d=60,m=!1,x=!1,v=!1;function u(M){c=M,M==="low"?(n.setDprCap(1),t.setLowQuality(!0),e.setLowQuality(!0)):M==="mid"?(n.setDprCap(1.25),t.setLowQuality(!1),e.setLowQuality(!1)):(n.setDprCap(1.5),t.setLowQuality(!1),e.setLowQuality(!1)),e.setDprScale(n.getDprCap()),s.get().quality=M,s.scheduleSave()}c==="low"||c==="mid"?u(c):e.setDprScale(n.getDprCap());function f(M){M<=0||(h++,p+=M,p>=2&&(d=h/p,h=0,p=0,d<30&&c!=="low"?u("low"):d<45&&c==="auto"&&u("mid")))}return document.addEventListener("visibilitychange",()=>{document.hidden?(x=!0,i.suspend(),s.flush()):(x=!1,i.resume(),o.emit("loop:resetClock"))}),l.addEventListener("webglcontextlost",M=>{M.preventDefault(),v=!0;let g=document.getElementById("poster"),b=document.getElementById("poster-status");b&&(b.textContent="\u8F7B\u70B9\u6062\u590D"),g&&(g.classList.remove("is-hidden"),g.style.display="flex")},!1),l.addEventListener("webglcontextrestored",()=>{v=!1,n.resize();let M=document.getElementById("poster");M&&M.classList.add("is-hidden"),o.emit("loop:resetClock")},!1),o.on("loop:pause",M=>{m=!!M,m||o.emit("loop:resetClock")}),window.__GAPAO_DEBUG__={getStats(){let M=n.renderer.info.render;return{calls:M.calls,triangles:M.triangles,fps:Math.round(d),quality:c,dpr:n.getDprCap(),state:r.getState(),domNodes:document.querySelectorAll("*").length,storage:s.get()}},testTrigger(M,g){return M==="openCard"?(a.open(),!0):M==="closeCard"?(a.close(),!0):r.testTrigger(M,g)}},{tickFps:f,isPaused(){return m||x||v}}}function Co(){let n=document.getElementById("poster-status"),t=document.getElementById("poster");n&&(n.textContent="\u8F7B\u70B9\u91CD\u8BD5"),t&&t.addEventListener("click",()=>{window.location.reload()},{once:!0})}async function cc(){Kt.enabled=!1;let n=document.getElementById("stage");if(!n)return;let t=wl(),e=Tl(),i=await e.load(),s,r;try{r=Cl(),s=Rl(n,r.meta?r.meta.camera:null)}catch(b){Co();return}let a=zl(r,i.quality),o=ql(a,t),l=Wl(a,t),c=Yl(a.scene,t),h=Ql(i.muted),p=Jl(n,s,t),d=sc({rig:a,rendererRig:s,food:o,frog:l,fx:c,audio:h,storage:e,bus:t}),m=jl({rig:a,rendererRig:s,input:p,food:o,frog:l,fx:c,audio:h,storage:e,checkout:d,bus:t}),x=$l({storage:e,audio:h,bus:t}),v=ac({rendererRig:s,rig:a,storage:e,audio:h,bus:t}),u=lc({rendererRig:s,rig:a,fx:c,audio:h,storage:e,fsm:m,card:v,bus:t});x.initControls(),window.addEventListener("resize",s.resize),window.addEventListener("keydown",b=>{b.key==="Escape"&&(v.isOpen()?v.close():d.isOpen()?d.close():m.isCloseupActive()&&m.dismissCloseup())}),t.on("fsm:state",({state:b})=>{p.setLocked(b==="REFILL")});let f=performance.now(),M=!1;t.on("loop:resetClock",()=>{f=performance.now()});function g(b){if(window.requestAnimationFrame(g),u.isPaused())return;let I=(b-f)*.001;f=b;let R=Math.min(Math.max(I,.001),.033);if(s.update(R),m.update(R),o.update(R),l.update(R),c.update(R),d.update(R),u.tickFps(R),s.renderer.render(a.scene,s.camera),!M){M=!0;let C=document.getElementById("poster");C&&(C.classList.add("is-hidden"),setTimeout(()=>{C.parentNode&&C.classList.contains("is-hidden")&&(C.style.display="none")},260))}}window.requestAnimationFrame(g)}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",()=>{cc().catch(Co)}):cc().catch(Co);})();
