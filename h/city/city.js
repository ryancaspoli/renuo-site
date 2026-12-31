var RenuoCity=(()=>{var i1=Object.defineProperty;var Rc=Object.getOwnPropertyDescriptor;var Ic=Object.getOwnPropertyNames;var Pc=Object.prototype.hasOwnProperty;var Lc=(i,t)=>{for(var e in t)i1(i,e,{get:t[e],enumerable:!0})},Dc=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of Ic(t))!Pc.call(i,s)&&s!==e&&i1(i,s,{get:()=>t[s],enumerable:!(n=Rc(t,s))||n.enumerable});return i};var Uc=i=>Dc(i1({},"__esModule",{value:!0}),i);var Sf={};Lc(Sf,{make:()=>Mf});var Nc=0,Ua=1,Fc=2;var Y2=1,Oc=2,mn=3,zn=0,we=1,Ve=2,Nn=0,Fn=1,lr=2,Na=3,Fa=4,Bc=5,Kn=100,zc=101,Vc=102,kc=103,Hc=104,Gc=200,Wc=201,Xc=202,qc=203,B1=204,z1=205,Yc=206,Zc=207,Jc=208,$c=209,Kc=210,Qc=211,jc=212,tl=213,el=214,V1=0,k1=1,H1=2,Ni=3,G1=4,W1=5,X1=6,q1=7,ha=0,nl=1,il=2,On=0,sl=1,rl=2,ol=3,al=4,cl=5,ll=6,hl=7;var Z2=300,Fi=301,Oi=302,Y1=303,Z1=304,Xr=306,J1=1e3,jn=1001,$1=1002,$e=1003,ul=1004;var Ts=1005;var je=1006,s1=1007;var ti=1008;var yn=1009,J2=1010,$2=1011,ds=1012,ua=1013,ei=1014,_n=1015,bs=1016,da=1017,fa=1018,Bi=1020,K2=35902,Q2=1021,j2=1022,Je=1023,tc=1024,ec=1025,Li=1026,zi=1027,nc=1028,pa=1029,ic=1030,ma=1031;var ga=1033,sr=33776,rr=33777,or=33778,ar=33779,K1=35840,Q1=35841,j1=35842,to=35843,eo=36196,no=37492,io=37496,so=37808,ro=37809,oo=37810,ao=37811,co=37812,lo=37813,ho=37814,uo=37815,fo=37816,po=37817,mo=37818,go=37819,_o=37820,xo=37821,cr=36492,vo=36494,yo=36495,sc=36283,Mo=36284,So=36285,bo=36286;var hr=2300,wo=2301,r1=2302,Oa=2400,Ba=2401,za=2402;var dl=3200,fl=3201;var rc=0,pl=1,Dn="",Pe="srgb",Xi="srgb-linear",qr="linear",jt="srgb";var ui=7680;var Va=519,ml=512,gl=513,_l=514,oc=515,xl=516,vl=517,yl=518,Ml=519,Eo=35044;var ka="300 es",xn=2e3,ur=2001,Vn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Se=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ha=1234567,as=Math.PI/180,fs=180/Math.PI;function tn(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Se[i&255]+Se[i>>8&255]+Se[i>>16&255]+Se[i>>24&255]+"-"+Se[t&255]+Se[t>>8&255]+"-"+Se[t>>16&15|64]+Se[t>>24&255]+"-"+Se[e&63|128]+Se[e>>8&255]+"-"+Se[e>>16&255]+Se[e>>24&255]+Se[n&255]+Se[n>>8&255]+Se[n>>16&255]+Se[n>>24&255]).toLowerCase()}function me(i,t,e){return Math.max(t,Math.min(e,i))}function _a(i,t){return(i%t+t)%t}function Sl(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function bl(i,t,e){return i!==t?(e-i)/(t-i):0}function cs(i,t,e){return(1-e)*i+e*t}function wl(i,t,e,n){return cs(i,t,1-Math.exp(-e*n))}function El(i,t=1){return t-Math.abs(_a(i,t*2)-t)}function Al(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Tl(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Cl(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Rl(i,t){return i+Math.random()*(t-i)}function Il(i){return i*(.5-Math.random())}function Pl(i){i!==void 0&&(Ha=i);let t=Ha+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ll(i){return i*as}function Dl(i){return i*fs}function Ul(i){return(i&i-1)===0&&i!==0}function Nl(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Fl(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ol(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),d=o((t-n)/2),p=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*h,c*u,c*d,a*l);break;case"YZY":i.set(c*d,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*d,a*h,a*l);break;case"XZX":i.set(a*h,c*g,c*p,a*l);break;case"YXY":i.set(c*p,a*h,c*g,a*l);break;case"ZYZ":i.set(c*g,c*p,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ze(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Qt(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ac={DEG2RAD:as,RAD2DEG:fs,generateUUID:tn,clamp:me,euclideanModulo:_a,mapLinear:Sl,inverseLerp:bl,lerp:cs,damp:wl,pingpong:El,smoothstep:Al,smootherstep:Tl,randInt:Cl,randFloat:Rl,randFloatSpread:Il,seededRandom:Pl,degToRad:Ll,radToDeg:Dl,isPowerOfTwo:Ul,ceilPowerOfTwo:Nl,floorPowerOfTwo:Fl,setQuaternionFromProperEuler:Ol,normalize:Qt,denormalize:Ze},gt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(me(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ht=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],p=n[5],g=n[8],x=s[0],m=s[3],f=s[6],A=s[1],w=s[4],y=s[7],B=s[2],R=s[5],I=s[8];return r[0]=o*x+a*A+c*B,r[3]=o*m+a*w+c*R,r[6]=o*f+a*y+c*I,r[1]=l*x+h*A+u*B,r[4]=l*m+h*w+u*R,r[7]=l*f+h*y+u*I,r[2]=d*x+p*A+g*B,r[5]=d*m+p*w+g*R,r[8]=d*f+p*y+g*I,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,d=a*c-h*r,p=l*r-o*c,g=e*u+n*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(s*l-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=d*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=p*x,t[7]=(n*c-l*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(o1.makeScale(t,e)),this}rotate(t){return this.premultiply(o1.makeRotation(-t)),this}translate(t,e){return this.premultiply(o1.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},o1=new Ht;function cc(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function dr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Bl(){let i=dr("canvas");return i.style.display="block",i}var Ga={};function rs(i){i in Ga||(Ga[i]=!0,console.warn(i))}function zl(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Vl(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function kl(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var qt={enabled:!0,workingColorSpace:Xi,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===jt&&(i.r=vn(i.r),i.g=vn(i.g),i.b=vn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===jt&&(i.r=Di(i.r),i.g=Di(i.g),i.b=Di(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Dn?qr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function vn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Di(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Wa=[.64,.33,.3,.6,.15,.06],Xa=[.2126,.7152,.0722],qa=[.3127,.329],Ya=new Ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Za=new Ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);qt.define({[Xi]:{primaries:Wa,whitePoint:qa,transfer:qr,toXYZ:Ya,fromXYZ:Za,luminanceCoefficients:Xa,workingColorSpaceConfig:{unpackColorSpace:Pe},outputColorSpaceConfig:{drawingBufferColorSpace:Pe}},[Pe]:{primaries:Wa,whitePoint:qa,transfer:jt,toXYZ:Ya,fromXYZ:Za,luminanceCoefficients:Xa,outputColorSpaceConfig:{drawingBufferColorSpace:Pe}}});var di,Ao=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{di===void 0&&(di=dr("canvas")),di.width=t.width,di.height=t.height;let n=di.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=di}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=dr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=vn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(vn(e[n]/255)*255):e[n]=vn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Hl=0,fr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Hl++}),this.uuid=tn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(a1(s[o].image)):r.push(a1(s[o]))}else r=a1(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function a1(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ao.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Gl=0,Fe=class i extends Vn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=jn,s=jn,r=je,o=ti,a=Je,c=yn,l=i.DEFAULT_ANISOTROPY,h=Dn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Gl++}),this.uuid=tn(),this.name="",this.source=new fr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new gt(0,0),this.repeat=new gt(1,1),this.center=new gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ht,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Z2)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case J1:t.x=t.x-Math.floor(t.x);break;case jn:t.x=t.x<0?0:1;break;case $1:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case J1:t.y=t.y-Math.floor(t.y);break;case jn:t.y=t.y<0?0:1;break;case $1:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Fe.DEFAULT_IMAGE=null;Fe.DEFAULT_MAPPING=Z2;Fe.DEFAULT_ANISOTROPY=1;var te=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],p=c[5],g=c[9],x=c[2],m=c[6],f=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(l+1)/2,y=(p+1)/2,B=(f+1)/2,R=(h+d)/4,I=(u+x)/4,F=(g+m)/4;return w>y&&w>B?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=R/n,r=I/n):y>B?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=R/s,r=F/s):B<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(B),n=I/r,s=F/r),this.set(n,s,r,e),this}let A=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(A)<.001&&(A=1),this.x=(m-g)/A,this.y=(u-x)/A,this.z=(d-h)/A,this.w=Math.acos((l+p+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},To=class extends Vn{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new te(0,0,t,e),this.scissorTest=!1,this.viewport=new te(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:je,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Fe(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new fr(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mn=class extends To{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},pr=class extends Fe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=$e,this.minFilter=$e,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Co=class extends Fe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=$e,this.minFilter=$e,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var en=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],p=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=p,t[e+2]=g,t[e+3]=x;return}if(u!==x||c!==d||l!==p||h!==g){let m=1-a,f=c*d+l*p+h*g+u*x,A=f>=0?1:-1,w=1-f*f;if(w>Number.EPSILON){let B=Math.sqrt(w),R=Math.atan2(B,f*A);m=Math.sin(m*R)/B,a=Math.sin(a*R)/B}let y=a*A;if(c=c*m+d*y,l=l*m+p*y,h=h*m+g*y,u=u*m+x*y,m===1-a){let B=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=B,l*=B,h*=B,u*=B}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],d=r[o+1],p=r[o+2],g=r[o+3];return t[e]=a*g+h*u+c*p-l*d,t[e+1]=c*g+h*d+l*u-a*p,t[e+2]=l*g+h*p+a*d-c*u,t[e+3]=h*g-a*u-c*d-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),d=c(n/2),p=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u+d*p*g;break;case"YZX":this._x=d*h*u+l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u-d*p*g;break;case"XZY":this._x=d*h*u-l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(o-s)*p}else if(n>a&&n>u){let p=2*Math.sqrt(1+n-a-u);this._w=(h-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+l)/p}else if(a>u){let p=2*Math.sqrt(1+a-n-u);this._w=(r-l)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+u-n-a);this._w=(o-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(me(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},T=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ja.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ja.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return c1.copy(this).projectOnVector(t),this.sub(c1)}reflect(t){return this.sub(c1.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(me(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},c1=new T,Ja=new en,ke=class{constructor(t=new T(1/0,1/0,1/0),e=new T(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Xe.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Xe.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Xe.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Xe):Xe.fromBufferAttribute(r,o),Xe.applyMatrix4(t.matrixWorld),this.expandByPoint(Xe);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Cs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Cs.copy(n.boundingBox)),Cs.applyMatrix4(t.matrixWorld),this.union(Cs)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Xe),Xe.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ki),Rs.subVectors(this.max,Ki),fi.subVectors(t.a,Ki),pi.subVectors(t.b,Ki),mi.subVectors(t.c,Ki),Tn.subVectors(pi,fi),Cn.subVectors(mi,pi),Wn.subVectors(fi,mi);let e=[0,-Tn.z,Tn.y,0,-Cn.z,Cn.y,0,-Wn.z,Wn.y,Tn.z,0,-Tn.x,Cn.z,0,-Cn.x,Wn.z,0,-Wn.x,-Tn.y,Tn.x,0,-Cn.y,Cn.x,0,-Wn.y,Wn.x,0];return!l1(e,fi,pi,mi,Rs)||(e=[1,0,0,0,1,0,0,0,1],!l1(e,fi,pi,mi,Rs))?!1:(Is.crossVectors(Tn,Cn),e=[Is.x,Is.y,Is.z],l1(e,fi,pi,mi,Rs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Xe).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Xe).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(hn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),hn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),hn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),hn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),hn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),hn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),hn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),hn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(hn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},hn=[new T,new T,new T,new T,new T,new T,new T,new T],Xe=new T,Cs=new ke,fi=new T,pi=new T,mi=new T,Tn=new T,Cn=new T,Wn=new T,Ki=new T,Rs=new T,Is=new T,Xn=new T;function l1(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Xn.fromArray(i,r);let a=s.x*Math.abs(Xn.x)+s.y*Math.abs(Xn.y)+s.z*Math.abs(Xn.z),c=t.dot(Xn),l=e.dot(Xn),h=n.dot(Xn);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Wl=new ke,Qi=new T,h1=new T,nn=class{constructor(t=new T,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Wl.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Qi.subVectors(t,this.center);let e=Qi.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Qi,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(h1.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Qi.copy(t.center).add(h1)),this.expandByPoint(Qi.copy(t.center).sub(h1))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},un=new T,u1=new T,Ps=new T,Rn=new T,d1=new T,Ls=new T,f1=new T,mr=class{constructor(t=new T,e=new T(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,un)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=un.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(un.copy(this.origin).addScaledVector(this.direction,e),un.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){u1.copy(t).add(e).multiplyScalar(.5),Ps.copy(e).sub(t).normalize(),Rn.copy(this.origin).sub(u1);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ps),a=Rn.dot(this.direction),c=-Rn.dot(Ps),l=Rn.lengthSq(),h=Math.abs(1-o*o),u,d,p,g;if(h>0)if(u=o*c-a,d=o*a-c,g=r*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,p=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),p=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(u1).addScaledVector(Ps,d),p}intersectSphere(t,e){un.subVectors(t.center,this.origin);let n=un.dot(this.direction),s=un.dot(un)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,un)!==null}intersectTriangle(t,e,n,s,r){d1.subVectors(e,t),Ls.subVectors(n,t),f1.crossVectors(d1,Ls);let o=this.direction.dot(f1),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Rn.subVectors(this.origin,t);let c=a*this.direction.dot(Ls.crossVectors(Rn,Ls));if(c<0)return null;let l=a*this.direction.dot(d1.cross(Rn));if(l<0||c+l>o)return null;let h=-a*Rn.dot(f1);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ie=class i{constructor(t,e,n,s,r,o,a,c,l,h,u,d,p,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,d,p,g,x,m)}set(t,e,n,s,r,o,a,c,l,h,u,d,p,g,x,m){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=c,f[2]=l,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=g,f[11]=x,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/gi.setFromMatrixColumn(t,0).length(),r=1/gi.setFromMatrixColumn(t,1).length(),o=1/gi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,p=o*u,g=a*h,x=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=p+g*l,e[5]=d-x*l,e[9]=-a*c,e[2]=x-d*l,e[6]=g+p*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*h,p=c*u,g=l*h,x=l*u;e[0]=d+x*a,e[4]=g*a-p,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=p*a-g,e[6]=x+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*h,p=c*u,g=l*h,x=l*u;e[0]=d-x*a,e[4]=-o*u,e[8]=g+p*a,e[1]=p+g*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*h,p=o*u,g=a*h,x=a*u;e[0]=c*h,e[4]=g*l-p,e[8]=d*l+x,e[1]=c*u,e[5]=x*l+d,e[9]=p*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,p=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=x-d*u,e[8]=g*u+p,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=p*u+g,e[10]=d-x*u}else if(t.order==="XZY"){let d=o*c,p=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+x,e[5]=o*h,e[9]=p*u-g,e[2]=g*u-p,e[6]=a*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Xl,t,ql)}lookAt(t,e,n){let s=this.elements;return Ue.subVectors(t,e),Ue.lengthSq()===0&&(Ue.z=1),Ue.normalize(),In.crossVectors(n,Ue),In.lengthSq()===0&&(Math.abs(n.z)===1?Ue.x+=1e-4:Ue.z+=1e-4,Ue.normalize(),In.crossVectors(n,Ue)),In.normalize(),Ds.crossVectors(Ue,In),s[0]=In.x,s[4]=Ds.x,s[8]=Ue.x,s[1]=In.y,s[5]=Ds.y,s[9]=Ue.y,s[2]=In.z,s[6]=Ds.z,s[10]=Ue.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],p=n[13],g=n[2],x=n[6],m=n[10],f=n[14],A=n[3],w=n[7],y=n[11],B=n[15],R=s[0],I=s[4],F=s[8],E=s[12],M=s[1],C=s[5],et=s[9],W=s[13],Q=s[2],st=s[6],Y=s[10],ut=s[14],Z=s[3],vt=s[7],yt=s[11],At=s[15];return r[0]=o*R+a*M+c*Q+l*Z,r[4]=o*I+a*C+c*st+l*vt,r[8]=o*F+a*et+c*Y+l*yt,r[12]=o*E+a*W+c*ut+l*At,r[1]=h*R+u*M+d*Q+p*Z,r[5]=h*I+u*C+d*st+p*vt,r[9]=h*F+u*et+d*Y+p*yt,r[13]=h*E+u*W+d*ut+p*At,r[2]=g*R+x*M+m*Q+f*Z,r[6]=g*I+x*C+m*st+f*vt,r[10]=g*F+x*et+m*Y+f*yt,r[14]=g*E+x*W+m*ut+f*At,r[3]=A*R+w*M+y*Q+B*Z,r[7]=A*I+w*C+y*st+B*vt,r[11]=A*F+w*et+y*Y+B*yt,r[15]=A*E+w*W+y*ut+B*At,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],p=t[14],g=t[3],x=t[7],m=t[11],f=t[15];return g*(+r*c*u-s*l*u-r*a*d+n*l*d+s*a*p-n*c*p)+x*(+e*c*p-e*l*d+r*o*d-s*o*p+s*l*h-r*c*h)+m*(+e*l*u-e*a*p-r*o*u+n*o*p+r*a*h-n*l*h)+f*(-s*a*h-e*c*u+e*a*d+s*o*u-n*o*d+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],p=t[11],g=t[12],x=t[13],m=t[14],f=t[15],A=u*m*l-x*d*l+x*c*p-a*m*p-u*c*f+a*d*f,w=g*d*l-h*m*l-g*c*p+o*m*p+h*c*f-o*d*f,y=h*x*l-g*u*l+g*a*p-o*x*p-h*a*f+o*u*f,B=g*u*c-h*x*c-g*a*d+o*x*d+h*a*m-o*u*m,R=e*A+n*w+s*y+r*B;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/R;return t[0]=A*I,t[1]=(x*d*r-u*m*r-x*s*p+n*m*p+u*s*f-n*d*f)*I,t[2]=(a*m*r-x*c*r+x*s*l-n*m*l-a*s*f+n*c*f)*I,t[3]=(u*c*r-a*d*r-u*s*l+n*d*l+a*s*p-n*c*p)*I,t[4]=w*I,t[5]=(h*m*r-g*d*r+g*s*p-e*m*p-h*s*f+e*d*f)*I,t[6]=(g*c*r-o*m*r-g*s*l+e*m*l+o*s*f-e*c*f)*I,t[7]=(o*d*r-h*c*r+h*s*l-e*d*l-o*s*p+e*c*p)*I,t[8]=y*I,t[9]=(g*u*r-h*x*r-g*n*p+e*x*p+h*n*f-e*u*f)*I,t[10]=(o*x*r-g*a*r+g*n*l-e*x*l-o*n*f+e*a*f)*I,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*p-e*a*p)*I,t[12]=B*I,t[13]=(h*x*s-g*u*s+g*n*d-e*x*d-h*n*m+e*u*m)*I,t[14]=(g*a*s-o*x*s-g*n*c+e*x*c+o*n*m-e*a*m)*I,t[15]=(o*u*s-h*a*s+h*n*c-e*u*c-o*n*d+e*a*d)*I,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,d=r*l,p=r*h,g=r*u,x=o*h,m=o*u,f=a*u,A=c*l,w=c*h,y=c*u,B=n.x,R=n.y,I=n.z;return s[0]=(1-(x+f))*B,s[1]=(p+y)*B,s[2]=(g-w)*B,s[3]=0,s[4]=(p-y)*R,s[5]=(1-(d+f))*R,s[6]=(m+A)*R,s[7]=0,s[8]=(g+w)*I,s[9]=(m-A)*I,s[10]=(1-(d+x))*I,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=gi.set(s[0],s[1],s[2]).length(),o=gi.set(s[4],s[5],s[6]).length(),a=gi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],qe.copy(this);let l=1/r,h=1/o,u=1/a;return qe.elements[0]*=l,qe.elements[1]*=l,qe.elements[2]*=l,qe.elements[4]*=h,qe.elements[5]*=h,qe.elements[6]*=h,qe.elements[8]*=u,qe.elements[9]*=u,qe.elements[10]*=u,e.setFromRotationMatrix(qe),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=xn){let c=this.elements,l=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),p,g;if(a===xn)p=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===ur)p=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=xn){let c=this.elements,l=1/(e-t),h=1/(n-s),u=1/(o-r),d=(e+t)*l,p=(n+s)*h,g,x;if(a===xn)g=(o+r)*u,x=-2*u;else if(a===ur)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=x,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},gi=new T,qe=new ie,Xl=new T(0,0,0),ql=new T(1,1,1),In=new T,Ds=new T,Ue=new T,$a=new ie,Ka=new en,sn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(me(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-me(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(me(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-me(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(me(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-me(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return $a.makeRotationFromQuaternion(t),this.setFromRotationMatrix($a,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ka.setFromEuler(this),this.setFromQuaternion(Ka,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};sn.DEFAULT_ORDER="XYZ";var gr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Yl=0,Qa=new T,_i=new en,dn=new ie,Us=new T,ji=new T,Zl=new T,Jl=new en,ja=new T(1,0,0),t2=new T(0,1,0),e2=new T(0,0,1),n2={type:"added"},$l={type:"removed"},xi={type:"childadded",child:null},p1={type:"childremoved",child:null},Ee=class i extends Vn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Yl++}),this.uuid=tn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new T,e=new sn,n=new en,s=new T(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ie},normalMatrix:{value:new Ht}}),this.matrix=new ie,this.matrixWorld=new ie,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new gr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return _i.setFromAxisAngle(t,e),this.quaternion.multiply(_i),this}rotateOnWorldAxis(t,e){return _i.setFromAxisAngle(t,e),this.quaternion.premultiply(_i),this}rotateX(t){return this.rotateOnAxis(ja,t)}rotateY(t){return this.rotateOnAxis(t2,t)}rotateZ(t){return this.rotateOnAxis(e2,t)}translateOnAxis(t,e){return Qa.copy(t).applyQuaternion(this.quaternion),this.position.add(Qa.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ja,t)}translateY(t){return this.translateOnAxis(t2,t)}translateZ(t){return this.translateOnAxis(e2,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(dn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Us.copy(t):Us.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ji.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?dn.lookAt(ji,Us,this.up):dn.lookAt(Us,ji,this.up),this.quaternion.setFromRotationMatrix(dn),s&&(dn.extractRotation(s.matrixWorld),_i.setFromRotationMatrix(dn),this.quaternion.premultiply(_i.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(n2),xi.child=t,this.dispatchEvent(xi),xi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent($l),p1.child=t,this.dispatchEvent(p1),p1.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),dn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),dn.multiply(t.parent.matrixWorld)),t.applyMatrix4(dn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(n2),xi.child=t,this.dispatchEvent(xi),xi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ji,t,Zl),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ji,Jl,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),p=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Ee.DEFAULT_UP=new T(0,1,0);Ee.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ee.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ye=new T,fn=new T,m1=new T,pn=new T,vi=new T,yi=new T,i2=new T,g1=new T,_1=new T,x1=new T,v1=new te,y1=new te,M1=new te,Un=class i{constructor(t=new T,e=new T,n=new T){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ye.subVectors(t,e),s.cross(Ye);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Ye.subVectors(s,e),fn.subVectors(n,e),m1.subVectors(t,e);let o=Ye.dot(Ye),a=Ye.dot(fn),c=Ye.dot(m1),l=fn.dot(fn),h=fn.dot(m1),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(l*c-a*h)*d,g=(o*h-a*c)*d;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,pn)===null?!1:pn.x>=0&&pn.y>=0&&pn.x+pn.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,pn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,pn.x),c.addScaledVector(o,pn.y),c.addScaledVector(a,pn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return v1.setScalar(0),y1.setScalar(0),M1.setScalar(0),v1.fromBufferAttribute(t,e),y1.fromBufferAttribute(t,n),M1.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(v1,r.x),o.addScaledVector(y1,r.y),o.addScaledVector(M1,r.z),o}static isFrontFacing(t,e,n,s){return Ye.subVectors(n,e),fn.subVectors(t,e),Ye.cross(fn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ye.subVectors(this.c,this.b),fn.subVectors(this.a,this.b),Ye.cross(fn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;vi.subVectors(s,n),yi.subVectors(r,n),g1.subVectors(t,n);let c=vi.dot(g1),l=yi.dot(g1);if(c<=0&&l<=0)return e.copy(n);_1.subVectors(t,s);let h=vi.dot(_1),u=yi.dot(_1);if(h>=0&&u<=h)return e.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(vi,o);x1.subVectors(t,r);let p=vi.dot(x1),g=yi.dot(x1);if(g>=0&&p<=g)return e.copy(r);let x=p*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(yi,a);let m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return i2.subVectors(r,s),a=(u-h)/(u-h+(p-g)),e.copy(s).addScaledVector(i2,a);let f=1/(m+x+d);return o=x*f,a=d*f,e.copy(n).addScaledVector(vi,o).addScaledVector(yi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},lc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pn={h:0,s:0,l:0},Ns={h:0,s:0,l:0};function S1(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Wt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Pe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,qt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=qt.workingColorSpace){return this.r=t,this.g=e,this.b=n,qt.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=qt.workingColorSpace){if(t=_a(t,1),e=me(e,0,1),n=me(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=S1(o,r,t+1/3),this.g=S1(o,r,t),this.b=S1(o,r,t-1/3)}return qt.toWorkingColorSpace(this,s),this}setStyle(t,e=Pe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Pe){let n=lc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=vn(t.r),this.g=vn(t.g),this.b=vn(t.b),this}copyLinearToSRGB(t){return this.r=Di(t.r),this.g=Di(t.g),this.b=Di(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Pe){return qt.fromWorkingColorSpace(be.copy(this),t),Math.round(me(be.r*255,0,255))*65536+Math.round(me(be.g*255,0,255))*256+Math.round(me(be.b*255,0,255))}getHexString(t=Pe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=qt.workingColorSpace){qt.fromWorkingColorSpace(be.copy(this),e);let n=be.r,s=be.g,r=be.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=qt.workingColorSpace){return qt.fromWorkingColorSpace(be.copy(this),e),t.r=be.r,t.g=be.g,t.b=be.b,t}getStyle(t=Pe){qt.fromWorkingColorSpace(be.copy(this),t);let e=be.r,n=be.g,s=be.b;return t!==Pe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Pn),this.setHSL(Pn.h+t,Pn.s+e,Pn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Pn),t.getHSL(Ns);let n=cs(Pn.h,Ns.h,e),s=cs(Pn.s,Ns.s,e),r=cs(Pn.l,Ns.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},be=new Wt;Wt.NAMES=lc;var Kl=0,Sn=class extends Vn{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Kl++}),this.uuid=tn(),this.name="",this.blending=Fn,this.side=zn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=B1,this.blendDst=z1,this.blendEquation=Kn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Wt(0,0,0),this.blendAlpha=0,this.depthFunc=Ni,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Va,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ui,this.stencilZFail=ui,this.stencilZPass=ui,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Fn&&(n.blending=this.blending),this.side!==zn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==B1&&(n.blendSrc=this.blendSrc),this.blendDst!==z1&&(n.blendDst=this.blendDst),this.blendEquation!==Kn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ni&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Va&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ui&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ui&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ui&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ni=class extends Sn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.combine=ha,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var le=new T,Fs=new gt,_e=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Eo,this.updateRanges=[],this.gpuType=_n,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Fs.fromBufferAttribute(this,e),Fs.applyMatrix3(t),this.setXY(e,Fs.x,Fs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)le.fromBufferAttribute(this,e),le.applyMatrix3(t),this.setXYZ(e,le.x,le.y,le.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)le.fromBufferAttribute(this,e),le.applyMatrix4(t),this.setXYZ(e,le.x,le.y,le.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)le.fromBufferAttribute(this,e),le.applyNormalMatrix(t),this.setXYZ(e,le.x,le.y,le.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)le.fromBufferAttribute(this,e),le.transformDirection(t),this.setXYZ(e,le.x,le.y,le.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ze(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Qt(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ze(e,this.array)),e}setX(t,e){return this.normalized&&(e=Qt(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ze(e,this.array)),e}setY(t,e){return this.normalized&&(e=Qt(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ze(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Qt(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ze(e,this.array)),e}setW(t,e){return this.normalized&&(e=Qt(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Qt(e,this.array),n=Qt(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Qt(e,this.array),n=Qt(n,this.array),s=Qt(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Qt(e,this.array),n=Qt(n,this.array),s=Qt(s,this.array),r=Qt(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Eo&&(t.usage=this.usage),t}};var _r=class extends _e{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var xr=class extends _e{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ee=class extends _e{constructor(t,e,n){super(new Float32Array(t),e,n)}},Ql=0,ze=new ie,b1=new Ee,Mi=new T,Ne=new ke,ts=new ke,pe=new T,he=class i extends Vn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ql++}),this.uuid=tn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(cc(t)?xr:_r)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ht().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ze.makeRotationFromQuaternion(t),this.applyMatrix4(ze),this}rotateX(t){return ze.makeRotationX(t),this.applyMatrix4(ze),this}rotateY(t){return ze.makeRotationY(t),this.applyMatrix4(ze),this}rotateZ(t){return ze.makeRotationZ(t),this.applyMatrix4(ze),this}translate(t,e,n){return ze.makeTranslation(t,e,n),this.applyMatrix4(ze),this}scale(t,e,n){return ze.makeScale(t,e,n),this.applyMatrix4(ze),this}lookAt(t){return b1.lookAt(t),b1.updateMatrix(),this.applyMatrix4(b1.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Mi).negate(),this.translate(Mi.x,Mi.y,Mi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ee(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ke);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new T(-1/0,-1/0,-1/0),new T(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ne.setFromBufferAttribute(r),this.morphTargetsRelative?(pe.addVectors(this.boundingBox.min,Ne.min),this.boundingBox.expandByPoint(pe),pe.addVectors(this.boundingBox.max,Ne.max),this.boundingBox.expandByPoint(pe)):(this.boundingBox.expandByPoint(Ne.min),this.boundingBox.expandByPoint(Ne.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new nn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new T,1/0);return}if(t){let n=this.boundingSphere.center;if(Ne.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];ts.setFromBufferAttribute(a),this.morphTargetsRelative?(pe.addVectors(Ne.min,ts.min),Ne.expandByPoint(pe),pe.addVectors(Ne.max,ts.max),Ne.expandByPoint(pe)):(Ne.expandByPoint(ts.min),Ne.expandByPoint(ts.max))}Ne.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)pe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(pe));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)pe.fromBufferAttribute(a,l),c&&(Mi.fromBufferAttribute(t,l),pe.add(Mi)),s=Math.max(s,n.distanceToSquared(pe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new _e(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let F=0;F<n.count;F++)a[F]=new T,c[F]=new T;let l=new T,h=new T,u=new T,d=new gt,p=new gt,g=new gt,x=new T,m=new T;function f(F,E,M){l.fromBufferAttribute(n,F),h.fromBufferAttribute(n,E),u.fromBufferAttribute(n,M),d.fromBufferAttribute(r,F),p.fromBufferAttribute(r,E),g.fromBufferAttribute(r,M),h.sub(l),u.sub(l),p.sub(d),g.sub(d);let C=1/(p.x*g.y-g.x*p.y);isFinite(C)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(C),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(C),a[F].add(x),a[E].add(x),a[M].add(x),c[F].add(m),c[E].add(m),c[M].add(m))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let F=0,E=A.length;F<E;++F){let M=A[F],C=M.start,et=M.count;for(let W=C,Q=C+et;W<Q;W+=3)f(t.getX(W+0),t.getX(W+1),t.getX(W+2))}let w=new T,y=new T,B=new T,R=new T;function I(F){B.fromBufferAttribute(s,F),R.copy(B);let E=a[F];w.copy(E),w.sub(B.multiplyScalar(B.dot(E))).normalize(),y.crossVectors(R,E);let C=y.dot(c[F])<0?-1:1;o.setXYZW(F,w.x,w.y,w.z,C)}for(let F=0,E=A.length;F<E;++F){let M=A[F],C=M.start,et=M.count;for(let W=C,Q=C+et;W<Q;W+=3)I(t.getX(W+0)),I(t.getX(W+1)),I(t.getX(W+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new _e(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new T,r=new T,o=new T,a=new T,c=new T,l=new T,h=new T,u=new T;if(t)for(let d=0,p=t.count;d<p;d+=3){let g=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)pe.fromBufferAttribute(t,e),pe.normalize(),t.setXYZ(e,pe.x,pe.y,pe.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),p=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?p=c[x]*a.data.stride+a.offset:p=c[x]*h;for(let f=0;f<h;f++)d[g++]=l[p++]}return new _e(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],p=t(d,n);c.push(p)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let p=l[u];h.push(p.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},s2=new ie,qn=new mr,Os=new nn,r2=new T,Bs=new T,zs=new T,Vs=new T,w1=new T,ks=new T,o2=new T,Hs=new T,ue=class extends Ee{constructor(t=new he,e=new ni){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){ks.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(w1.fromBufferAttribute(u,t),o?ks.addScaledVector(w1,h):ks.addScaledVector(w1.sub(e),h))}e.add(ks)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Os.copy(n.boundingSphere),Os.applyMatrix4(r),qn.copy(t.ray).recast(t.near),!(Os.containsPoint(qn.origin)===!1&&(qn.intersectSphere(Os,r2)===null||qn.origin.distanceToSquared(r2)>(t.far-t.near)**2))&&(s2.copy(r).invert(),qn.copy(t.ray).applyMatrix4(s2),!(n.boundingBox!==null&&qn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,qn)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],f=o[m.materialIndex],A=Math.max(m.start,p.start),w=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let y=A,B=w;y<B;y+=3){let R=a.getX(y),I=a.getX(y+1),F=a.getX(y+2);s=Gs(this,f,t,n,l,h,u,R,I,F),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){let A=a.getX(m),w=a.getX(m+1),y=a.getX(m+2);s=Gs(this,o,t,n,l,h,u,A,w,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],f=o[m.materialIndex],A=Math.max(m.start,p.start),w=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let y=A,B=w;y<B;y+=3){let R=y,I=y+1,F=y+2;s=Gs(this,f,t,n,l,h,u,R,I,F),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(c.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){let A=m,w=m+1,y=m+2;s=Gs(this,o,t,n,l,h,u,A,w,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function jl(i,t,e,n,s,r,o,a){let c;if(t.side===we?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===zn,a),c===null)return null;Hs.copy(a),Hs.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Hs);return l<e.near||l>e.far?null:{distance:l,point:Hs.clone(),object:i}}function Gs(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Bs),i.getVertexPosition(c,zs),i.getVertexPosition(l,Vs);let h=jl(i,t,e,n,Bs,zs,Vs,o2);if(h){let u=new T;Un.getBarycoord(o2,Bs,zs,Vs,u),s&&(h.uv=Un.getInterpolatedAttribute(s,a,c,l,u,new gt)),r&&(h.uv1=Un.getInterpolatedAttribute(r,a,c,l,u,new gt)),o&&(h.normal=Un.getInterpolatedAttribute(o,a,c,l,u,new T),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new T,materialIndex:0};Un.getNormal(Bs,zs,Vs,d.normal),h.face=d,h.barycoord=u}return h}var kn=class i extends he{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,p=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ee(l,3)),this.setAttribute("normal",new ee(h,3)),this.setAttribute("uv",new ee(u,2));function g(x,m,f,A,w,y,B,R,I,F,E){let M=y/I,C=B/F,et=y/2,W=B/2,Q=R/2,st=I+1,Y=F+1,ut=0,Z=0,vt=new T;for(let yt=0;yt<Y;yt++){let At=yt*C-W;for(let Ot=0;Ot<st;Ot++){let Yt=Ot*M-et;vt[x]=Yt*A,vt[m]=At*w,vt[f]=Q,l.push(vt.x,vt.y,vt.z),vt[x]=0,vt[m]=0,vt[f]=R>0?1:-1,h.push(vt.x,vt.y,vt.z),u.push(Ot/I),u.push(1-yt/F),ut+=1}}for(let yt=0;yt<F;yt++)for(let At=0;At<I;At++){let Ot=d+At+st*yt,Yt=d+At+st*(yt+1),tt=d+(At+1)+st*(yt+1),pt=d+(At+1)+st*yt;c.push(Ot,Yt,pt),c.push(Yt,tt,pt),Z+=6}a.addGroup(p,Z,E),p+=Z,d+=ut}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Vi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Te(i){let t={};for(let e=0;e<i.length;e++){let n=Vi(i[e]);for(let s in n)t[s]=n[s]}return t}function t0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function hc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:qt.workingColorSpace}var Yr={clone:Vi,merge:Te},e0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,n0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Le=class extends Sn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=e0,this.fragmentShader=n0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Vi(t.uniforms),this.uniformsGroups=t0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},vr=class extends Ee{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ie,this.projectionMatrix=new ie,this.projectionMatrixInverse=new ie,this.coordinateSystem=xn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ln=new T,a2=new gt,c2=new gt,Ce=class extends vr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=fs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(as*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return fs*2*Math.atan(Math.tan(as*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ln.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ln.x,Ln.y).multiplyScalar(-t/Ln.z),Ln.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ln.x,Ln.y).multiplyScalar(-t/Ln.z)}getViewSize(t,e){return this.getViewBounds(t,a2,c2),e.subVectors(c2,a2)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(as*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Si=-90,bi=1,Ro=class extends Ee{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ce(Si,bi,t,e);s.layers=this.layers,this.add(s);let r=new Ce(Si,bi,t,e);r.layers=this.layers,this.add(r);let o=new Ce(Si,bi,t,e);o.layers=this.layers,this.add(o);let a=new Ce(Si,bi,t,e);a.layers=this.layers,this.add(a);let c=new Ce(Si,bi,t,e);c.layers=this.layers,this.add(c);let l=new Ce(Si,bi,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===xn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ur)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},yr=class extends Fe{constructor(t,e,n,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Fi,super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Io=class extends Mn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new yr(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:je}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new kn(5,5,5),r=new Le({name:"CubemapFromEquirect",uniforms:Vi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:we,blending:Nn});r.uniforms.tEquirect.value=e;let o=new ue(s,r),a=e.minFilter;return e.minFilter===ti&&(e.minFilter=je),new Ro(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},E1=new T,i0=new T,s0=new Ht,gn=class{constructor(t=new T(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=E1.subVectors(n,e).cross(i0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(E1),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||s0.getNormalMatrix(t),s=this.coplanarPoint(E1).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Yn=new nn,Ws=new T,ps=class{constructor(t=new gn,e=new gn,n=new gn,s=new gn,r=new gn,o=new gn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=xn){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],d=s[7],p=s[8],g=s[9],x=s[10],m=s[11],f=s[12],A=s[13],w=s[14],y=s[15];if(n[0].setComponents(c-r,d-l,m-p,y-f).normalize(),n[1].setComponents(c+r,d+l,m+p,y+f).normalize(),n[2].setComponents(c+o,d+h,m+g,y+A).normalize(),n[3].setComponents(c-o,d-h,m-g,y-A).normalize(),n[4].setComponents(c-a,d-u,m-x,y-w).normalize(),e===xn)n[5].setComponents(c+a,d+u,m+x,y+w).normalize();else if(e===ur)n[5].setComponents(a,u,x,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Yn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Yn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Yn)}intersectsSprite(t){return Yn.center.set(0,0,0),Yn.radius=.7071067811865476,Yn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Yn)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ws.x=s.normal.x>0?t.max.x:t.min.x,Ws.y=s.normal.y>0?t.max.y:t.min.y,Ws.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ws)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function uc(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function r0(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),a.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){let g=u[d],x=u[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){let x=u[p];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var ki=class i extends he{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,d=e/c,p=[],g=[],x=[],m=[];for(let f=0;f<h;f++){let A=f*d-o;for(let w=0;w<l;w++){let y=w*u-r;g.push(y,-A,0),x.push(0,0,1),m.push(w/a),m.push(1-f/c)}}for(let f=0;f<c;f++)for(let A=0;A<a;A++){let w=A+l*f,y=A+l*(f+1),B=A+1+l*(f+1),R=A+1+l*f;p.push(w,y,R),p.push(y,B,R)}this.setIndex(p),this.setAttribute("position",new ee(g,3)),this.setAttribute("normal",new ee(x,3)),this.setAttribute("uv",new ee(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},o0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,a0=`#ifdef USE_ALPHAHASH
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
#endif`,c0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,l0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,h0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,u0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,d0=`#ifdef USE_AOMAP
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
#endif`,f0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,p0=`#ifdef USE_BATCHING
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
#endif`,m0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,g0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,x0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,v0=`#ifdef USE_IRIDESCENCE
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
#endif`,y0=`#ifdef USE_BUMPMAP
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
#endif`,M0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,S0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,b0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,w0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,E0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,A0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,T0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,C0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,R0=`#define PI 3.141592653589793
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
} // validated`,I0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,P0=`vec3 transformedNormal = objectNormal;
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
#endif`,L0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,D0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,U0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,N0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,F0="gl_FragColor = linearToOutputTexel( gl_FragColor );",O0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,B0=`#ifdef USE_ENVMAP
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
#endif`,z0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,V0=`#ifdef USE_ENVMAP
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
#endif`,k0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,H0=`#ifdef USE_ENVMAP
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
#endif`,G0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,W0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,X0=`#ifdef USE_FOG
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
#endif`,Y0=`#ifdef USE_GRADIENTMAP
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
}`,Z0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,J0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,K0=`uniform bool receiveShadow;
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
#endif`,Q0=`#ifdef USE_ENVMAP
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
#endif`,j0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,t3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,e3=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,n3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,i3=`PhysicalMaterial material;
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
#endif`,s3=`struct PhysicalMaterial {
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
}`,r3=`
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
#endif`,o3=`#if defined( RE_IndirectDiffuse )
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
#endif`,a3=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,c3=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,l3=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,h3=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,u3=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,d3=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,f3=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,p3=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,m3=`#if defined( USE_POINTS_UV )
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
#endif`,g3=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_3=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,x3=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,v3=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,y3=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,M3=`#ifdef USE_MORPHTARGETS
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
#endif`,S3=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,b3=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,w3=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,E3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,A3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,T3=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,C3=`#ifdef USE_NORMALMAP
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
#endif`,R3=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,I3=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,P3=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,L3=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,D3=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,U3=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,N3=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,F3=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,O3=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,B3=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,z3=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,V3=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,k3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,H3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,G3=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,W3=`float getShadowMask() {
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
}`,X3=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,q3=`#ifdef USE_SKINNING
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
#endif`,Y3=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Z3=`#ifdef USE_SKINNING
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
#endif`,J3=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$3=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,K3=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Q3=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,j3=`#ifdef USE_TRANSMISSION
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
#endif`,th=`#ifdef USE_TRANSMISSION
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
#endif`,eh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ih=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sh=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,rh=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,oh=`uniform sampler2D t2D;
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
}`,ah=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ch=`#ifdef ENVMAP_TYPE_CUBE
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
}`,lh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hh=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,uh=`#include <common>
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
}`,dh=`#if DEPTH_PACKING == 3200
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
}`,fh=`#define DISTANCE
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
}`,ph=`#define DISTANCE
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
}`,mh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,gh=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_h=`uniform float scale;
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
}`,xh=`uniform vec3 diffuse;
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
}`,vh=`#include <common>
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
}`,yh=`uniform vec3 diffuse;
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
}`,Mh=`#define LAMBERT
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
}`,Sh=`#define LAMBERT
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
}`,bh=`#define MATCAP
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
}`,wh=`#define MATCAP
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
}`,Eh=`#define NORMAL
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
}`,Ah=`#define NORMAL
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
}`,Th=`#define PHONG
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
}`,Ch=`#define PHONG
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
}`,Rh=`#define STANDARD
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
}`,Ih=`#define STANDARD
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
}`,Ph=`#define TOON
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
}`,Lh=`#define TOON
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
}`,Dh=`uniform float size;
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
}`,Uh=`uniform vec3 diffuse;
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
}`,Nh=`#include <common>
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
}`,Fh=`uniform vec3 color;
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
}`,Oh=`uniform float rotation;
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
}`,Bh=`uniform vec3 diffuse;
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
}`,Gt={alphahash_fragment:o0,alphahash_pars_fragment:a0,alphamap_fragment:c0,alphamap_pars_fragment:l0,alphatest_fragment:h0,alphatest_pars_fragment:u0,aomap_fragment:d0,aomap_pars_fragment:f0,batching_pars_vertex:p0,batching_vertex:m0,begin_vertex:g0,beginnormal_vertex:_0,bsdfs:x0,iridescence_fragment:v0,bumpmap_pars_fragment:y0,clipping_planes_fragment:M0,clipping_planes_pars_fragment:S0,clipping_planes_pars_vertex:b0,clipping_planes_vertex:w0,color_fragment:E0,color_pars_fragment:A0,color_pars_vertex:T0,color_vertex:C0,common:R0,cube_uv_reflection_fragment:I0,defaultnormal_vertex:P0,displacementmap_pars_vertex:L0,displacementmap_vertex:D0,emissivemap_fragment:U0,emissivemap_pars_fragment:N0,colorspace_fragment:F0,colorspace_pars_fragment:O0,envmap_fragment:B0,envmap_common_pars_fragment:z0,envmap_pars_fragment:V0,envmap_pars_vertex:k0,envmap_physical_pars_fragment:Q0,envmap_vertex:H0,fog_vertex:G0,fog_pars_vertex:W0,fog_fragment:X0,fog_pars_fragment:q0,gradientmap_pars_fragment:Y0,lightmap_pars_fragment:Z0,lights_lambert_fragment:J0,lights_lambert_pars_fragment:$0,lights_pars_begin:K0,lights_toon_fragment:j0,lights_toon_pars_fragment:t3,lights_phong_fragment:e3,lights_phong_pars_fragment:n3,lights_physical_fragment:i3,lights_physical_pars_fragment:s3,lights_fragment_begin:r3,lights_fragment_maps:o3,lights_fragment_end:a3,logdepthbuf_fragment:c3,logdepthbuf_pars_fragment:l3,logdepthbuf_pars_vertex:h3,logdepthbuf_vertex:u3,map_fragment:d3,map_pars_fragment:f3,map_particle_fragment:p3,map_particle_pars_fragment:m3,metalnessmap_fragment:g3,metalnessmap_pars_fragment:_3,morphinstance_vertex:x3,morphcolor_vertex:v3,morphnormal_vertex:y3,morphtarget_pars_vertex:M3,morphtarget_vertex:S3,normal_fragment_begin:b3,normal_fragment_maps:w3,normal_pars_fragment:E3,normal_pars_vertex:A3,normal_vertex:T3,normalmap_pars_fragment:C3,clearcoat_normal_fragment_begin:R3,clearcoat_normal_fragment_maps:I3,clearcoat_pars_fragment:P3,iridescence_pars_fragment:L3,opaque_fragment:D3,packing:U3,premultiplied_alpha_fragment:N3,project_vertex:F3,dithering_fragment:O3,dithering_pars_fragment:B3,roughnessmap_fragment:z3,roughnessmap_pars_fragment:V3,shadowmap_pars_fragment:k3,shadowmap_pars_vertex:H3,shadowmap_vertex:G3,shadowmask_pars_fragment:W3,skinbase_vertex:X3,skinning_pars_vertex:q3,skinning_vertex:Y3,skinnormal_vertex:Z3,specularmap_fragment:J3,specularmap_pars_fragment:$3,tonemapping_fragment:K3,tonemapping_pars_fragment:Q3,transmission_fragment:j3,transmission_pars_fragment:th,uv_pars_fragment:eh,uv_pars_vertex:nh,uv_vertex:ih,worldpos_vertex:sh,background_vert:rh,background_frag:oh,backgroundCube_vert:ah,backgroundCube_frag:ch,cube_vert:lh,cube_frag:hh,depth_vert:uh,depth_frag:dh,distanceRGBA_vert:fh,distanceRGBA_frag:ph,equirect_vert:mh,equirect_frag:gh,linedashed_vert:_h,linedashed_frag:xh,meshbasic_vert:vh,meshbasic_frag:yh,meshlambert_vert:Mh,meshlambert_frag:Sh,meshmatcap_vert:bh,meshmatcap_frag:wh,meshnormal_vert:Eh,meshnormal_frag:Ah,meshphong_vert:Th,meshphong_frag:Ch,meshphysical_vert:Rh,meshphysical_frag:Ih,meshtoon_vert:Ph,meshtoon_frag:Lh,points_vert:Dh,points_frag:Uh,shadow_vert:Nh,shadow_frag:Fh,sprite_vert:Oh,sprite_frag:Bh},xt={common:{diffuse:{value:new Wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ht}},envmap:{envMap:{value:null},envMapRotation:{value:new Ht},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ht},normalScale:{value:new gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Wt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0},uvTransform:{value:new Ht}},sprite:{diffuse:{value:new Wt(16777215)},opacity:{value:1},center:{value:new gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}}},Re={basic:{uniforms:Te([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.fog]),vertexShader:Gt.meshbasic_vert,fragmentShader:Gt.meshbasic_frag},lambert:{uniforms:Te([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Wt(0)}}]),vertexShader:Gt.meshlambert_vert,fragmentShader:Gt.meshlambert_frag},phong:{uniforms:Te([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Wt(0)},specular:{value:new Wt(1118481)},shininess:{value:30}}]),vertexShader:Gt.meshphong_vert,fragmentShader:Gt.meshphong_frag},standard:{uniforms:Te([xt.common,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.roughnessmap,xt.metalnessmap,xt.fog,xt.lights,{emissive:{value:new Wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag},toon:{uniforms:Te([xt.common,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.gradientmap,xt.fog,xt.lights,{emissive:{value:new Wt(0)}}]),vertexShader:Gt.meshtoon_vert,fragmentShader:Gt.meshtoon_frag},matcap:{uniforms:Te([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,{matcap:{value:null}}]),vertexShader:Gt.meshmatcap_vert,fragmentShader:Gt.meshmatcap_frag},points:{uniforms:Te([xt.points,xt.fog]),vertexShader:Gt.points_vert,fragmentShader:Gt.points_frag},dashed:{uniforms:Te([xt.common,xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Gt.linedashed_vert,fragmentShader:Gt.linedashed_frag},depth:{uniforms:Te([xt.common,xt.displacementmap]),vertexShader:Gt.depth_vert,fragmentShader:Gt.depth_frag},normal:{uniforms:Te([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,{opacity:{value:1}}]),vertexShader:Gt.meshnormal_vert,fragmentShader:Gt.meshnormal_frag},sprite:{uniforms:Te([xt.sprite,xt.fog]),vertexShader:Gt.sprite_vert,fragmentShader:Gt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Gt.background_vert,fragmentShader:Gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ht}},vertexShader:Gt.backgroundCube_vert,fragmentShader:Gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Gt.cube_vert,fragmentShader:Gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Gt.equirect_vert,fragmentShader:Gt.equirect_frag},distanceRGBA:{uniforms:Te([xt.common,xt.displacementmap,{referencePosition:{value:new T},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Gt.distanceRGBA_vert,fragmentShader:Gt.distanceRGBA_frag},shadow:{uniforms:Te([xt.lights,xt.fog,{color:{value:new Wt(0)},opacity:{value:1}}]),vertexShader:Gt.shadow_vert,fragmentShader:Gt.shadow_frag}};Re.physical={uniforms:Te([Re.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ht},clearcoatNormalScale:{value:new gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ht},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ht},sheen:{value:0},sheenColor:{value:new Wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ht},transmissionSamplerSize:{value:new gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ht},attenuationDistance:{value:0},attenuationColor:{value:new Wt(0)},specularColor:{value:new Wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ht},anisotropyVector:{value:new gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ht}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag};var Xs={r:0,b:0,g:0},Zn=new sn,zh=new ie;function Vh(i,t,e,n,s,r,o){let a=new Wt(0),c=r===!0?0:1,l,h,u=null,d=0,p=null;function g(A){let w=A.isScene===!0?A.background:null;return w&&w.isTexture&&(w=(A.backgroundBlurriness>0?e:t).get(w)),w}function x(A){let w=!1,y=g(A);y===null?f(a,c):y&&y.isColor&&(f(y,1),w=!0);let B=i.xr.getEnvironmentBlendMode();B==="additive"?n.buffers.color.setClear(0,0,0,1,o):B==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||w)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(A,w){let y=g(w);y&&(y.isCubeTexture||y.mapping===Xr)?(h===void 0&&(h=new ue(new kn(1,1,1),new Le({name:"BackgroundCubeMaterial",uniforms:Vi(Re.backgroundCube.uniforms),vertexShader:Re.backgroundCube.vertexShader,fragmentShader:Re.backgroundCube.fragmentShader,side:we,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(B,R,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Zn.copy(w.backgroundRotation),Zn.x*=-1,Zn.y*=-1,Zn.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Zn.y*=-1,Zn.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(zh.makeRotationFromEuler(Zn)),h.material.toneMapped=qt.getTransfer(y.colorSpace)!==jt,(u!==y||d!==y.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=y,d=y.version,p=i.toneMapping),h.layers.enableAll(),A.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new ue(new ki(2,2),new Le({name:"BackgroundMaterial",uniforms:Vi(Re.background.uniforms),vertexShader:Re.background.vertexShader,fragmentShader:Re.background.fragmentShader,side:zn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=qt.getTransfer(y.colorSpace)!==jt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,u=y,d=y.version,p=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function f(A,w){A.getRGB(Xs,hc(i)),n.buffers.color.setClear(Xs.r,Xs.g,Xs.b,w,o)}return{getClearColor:function(){return a},setClearColor:function(A,w=1){a.set(A),c=w,f(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(A){c=A,f(a,c)},render:x,addToRenderList:m}}function kh(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(M,C,et,W,Q){let st=!1,Y=u(W,et,C);r!==Y&&(r=Y,l(r.object)),st=p(M,W,et,Q),st&&g(M,W,et,Q),Q!==null&&t.update(Q,i.ELEMENT_ARRAY_BUFFER),(st||o)&&(o=!1,y(M,C,et,W),Q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(Q).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function u(M,C,et){let W=et.wireframe===!0,Q=n[M.id];Q===void 0&&(Q={},n[M.id]=Q);let st=Q[C.id];st===void 0&&(st={},Q[C.id]=st);let Y=st[W];return Y===void 0&&(Y=d(c()),st[W]=Y),Y}function d(M){let C=[],et=[],W=[];for(let Q=0;Q<e;Q++)C[Q]=0,et[Q]=0,W[Q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:et,attributeDivisors:W,object:M,attributes:{},index:null}}function p(M,C,et,W){let Q=r.attributes,st=C.attributes,Y=0,ut=et.getAttributes();for(let Z in ut)if(ut[Z].location>=0){let yt=Q[Z],At=st[Z];if(At===void 0&&(Z==="instanceMatrix"&&M.instanceMatrix&&(At=M.instanceMatrix),Z==="instanceColor"&&M.instanceColor&&(At=M.instanceColor)),yt===void 0||yt.attribute!==At||At&&yt.data!==At.data)return!0;Y++}return r.attributesNum!==Y||r.index!==W}function g(M,C,et,W){let Q={},st=C.attributes,Y=0,ut=et.getAttributes();for(let Z in ut)if(ut[Z].location>=0){let yt=st[Z];yt===void 0&&(Z==="instanceMatrix"&&M.instanceMatrix&&(yt=M.instanceMatrix),Z==="instanceColor"&&M.instanceColor&&(yt=M.instanceColor));let At={};At.attribute=yt,yt&&yt.data&&(At.data=yt.data),Q[Z]=At,Y++}r.attributes=Q,r.attributesNum=Y,r.index=W}function x(){let M=r.newAttributes;for(let C=0,et=M.length;C<et;C++)M[C]=0}function m(M){f(M,0)}function f(M,C){let et=r.newAttributes,W=r.enabledAttributes,Q=r.attributeDivisors;et[M]=1,W[M]===0&&(i.enableVertexAttribArray(M),W[M]=1),Q[M]!==C&&(i.vertexAttribDivisor(M,C),Q[M]=C)}function A(){let M=r.newAttributes,C=r.enabledAttributes;for(let et=0,W=C.length;et<W;et++)C[et]!==M[et]&&(i.disableVertexAttribArray(et),C[et]=0)}function w(M,C,et,W,Q,st,Y){Y===!0?i.vertexAttribIPointer(M,C,et,Q,st):i.vertexAttribPointer(M,C,et,W,Q,st)}function y(M,C,et,W){x();let Q=W.attributes,st=et.getAttributes(),Y=C.defaultAttributeValues;for(let ut in st){let Z=st[ut];if(Z.location>=0){let vt=Q[ut];if(vt===void 0&&(ut==="instanceMatrix"&&M.instanceMatrix&&(vt=M.instanceMatrix),ut==="instanceColor"&&M.instanceColor&&(vt=M.instanceColor)),vt!==void 0){let yt=vt.normalized,At=vt.itemSize,Ot=t.get(vt);if(Ot===void 0)continue;let Yt=Ot.buffer,tt=Ot.type,pt=Ot.bytesPerElement,bt=tt===i.INT||tt===i.UNSIGNED_INT||vt.gpuType===ua;if(vt.isInterleavedBufferAttribute){let lt=vt.data,Ut=lt.stride,z=vt.offset;if(lt.isInstancedInterleavedBuffer){for(let q=0;q<Z.locationSize;q++)f(Z.location+q,lt.meshPerAttribute);M.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let q=0;q<Z.locationSize;q++)m(Z.location+q);i.bindBuffer(i.ARRAY_BUFFER,Yt);for(let q=0;q<Z.locationSize;q++)w(Z.location+q,At/Z.locationSize,tt,yt,Ut*pt,(z+At/Z.locationSize*q)*pt,bt)}else{if(vt.isInstancedBufferAttribute){for(let lt=0;lt<Z.locationSize;lt++)f(Z.location+lt,vt.meshPerAttribute);M.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let lt=0;lt<Z.locationSize;lt++)m(Z.location+lt);i.bindBuffer(i.ARRAY_BUFFER,Yt);for(let lt=0;lt<Z.locationSize;lt++)w(Z.location+lt,At/Z.locationSize,tt,yt,At*pt,At/Z.locationSize*lt*pt,bt)}}else if(Y!==void 0){let yt=Y[ut];if(yt!==void 0)switch(yt.length){case 2:i.vertexAttrib2fv(Z.location,yt);break;case 3:i.vertexAttrib3fv(Z.location,yt);break;case 4:i.vertexAttrib4fv(Z.location,yt);break;default:i.vertexAttrib1fv(Z.location,yt)}}}}A()}function B(){F();for(let M in n){let C=n[M];for(let et in C){let W=C[et];for(let Q in W)h(W[Q].object),delete W[Q];delete C[et]}delete n[M]}}function R(M){if(n[M.id]===void 0)return;let C=n[M.id];for(let et in C){let W=C[et];for(let Q in W)h(W[Q].object),delete W[Q];delete C[et]}delete n[M.id]}function I(M){for(let C in n){let et=n[C];if(et[M.id]===void 0)continue;let W=et[M.id];for(let Q in W)h(W[Q].object),delete W[Q];delete et[M.id]}}function F(){E(),o=!0,r!==s&&(r=s,l(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:F,resetDefaultState:E,dispose:B,releaseStatesOfGeometry:R,releaseStatesOfProgram:I,initAttributes:x,enableAttribute:m,disableUnusedAttributes:A}}function Hh(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];e.update(p,n,1)}function c(l,h,u,d){if(u===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)o(l[g],h[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*d[x];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Gh(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let I=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(I){return!(I!==Je&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(I){let F=I===bs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==yn&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==_n&&!F)}function c(I){if(I==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),A=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),B=g>0,R=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:A,maxVaryings:w,maxFragmentUniforms:y,vertexTextures:B,maxSamples:R}}function Wh(i){let t=this,e=null,n=0,s=!1,r=!1,o=new gn,a=new Ht,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||n!==0||s;return s=d,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,p){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,f=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let A=r?0:n,w=A*4,y=f.clippingState||null;c.value=y,y=h(g,d,w,p);for(let B=0;B!==w;++B)y[B]=e[B];f.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=A}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,p,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let f=p+x*4,A=d.matrixWorldInverse;a.getNormalMatrix(A),(m===null||m.length<f)&&(m=new Float32Array(f));for(let w=0,y=p;w!==x;++w,y+=4)o.copy(u[w]).applyMatrix4(A,a),o.normal.toArray(m,y),m[y+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function Xh(i){let t=new WeakMap;function e(o,a){return a===Y1?o.mapping=Fi:a===Z1&&(o.mapping=Oi),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Y1||a===Z1)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Io(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Mr=class extends vr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ri=4,l2=[.125,.215,.35,.446,.526,.582],Qn=20,A1=new Mr,h2=new Wt,T1=null,C1=0,R1=0,I1=!1,$n=(1+Math.sqrt(5))/2,wi=1/$n,u2=[new T(-$n,wi,0),new T($n,wi,0),new T(-wi,0,$n),new T(wi,0,$n),new T(0,$n,-wi),new T(0,$n,wi),new T(-1,1,-1),new T(1,1,-1),new T(-1,1,1),new T(1,1,1)],Sr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){T1=this._renderer.getRenderTarget(),C1=this._renderer.getActiveCubeFace(),R1=this._renderer.getActiveMipmapLevel(),I1=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=p2(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=f2(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(T1,C1,R1),this._renderer.xr.enabled=I1,t.scissorTest=!1,qs(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Fi||t.mapping===Oi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),T1=this._renderer.getRenderTarget(),C1=this._renderer.getActiveCubeFace(),R1=this._renderer.getActiveMipmapLevel(),I1=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:je,minFilter:je,generateMipmaps:!1,type:bs,format:Je,colorSpace:Xi,depthBuffer:!1},s=d2(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=d2(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=qh(r)),this._blurMaterial=Yh(r,t,e)}return s}_compileMaterial(t){let e=new ue(this._lodPlanes[0],t);this._renderer.compile(e,A1)}_sceneToCubeUV(t,e,n,s){let a=new Ce(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(h2),h.toneMapping=On,h.autoClear=!1;let p=new ni({name:"PMREM.Background",side:we,depthWrite:!1,depthTest:!1}),g=new ue(new kn,p),x=!1,m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,x=!0):(p.color.copy(h2),x=!0);for(let f=0;f<6;f++){let A=f%3;A===0?(a.up.set(0,c[f],0),a.lookAt(l[f],0,0)):A===1?(a.up.set(0,0,c[f]),a.lookAt(0,l[f],0)):(a.up.set(0,c[f],0),a.lookAt(0,0,l[f]));let w=this._cubeSize;qs(s,A*w,f>2?w:0,w,w),h.setRenderTarget(s),x&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Fi||t.mapping===Oi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=p2()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=f2());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ue(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;qs(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,A1)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=u2[(s-r-1)%u2.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ue(this._lodPlanes[s],l),d=l.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Qn-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Qn;m>Qn&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Qn}`);let f=[],A=0;for(let I=0;I<Qn;++I){let F=I/x,E=Math.exp(-F*F/2);f.push(E),I===0?A+=E:I<m&&(A+=2*E)}for(let I=0;I<f.length;I++)f[I]=f[I]/A;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:w}=this;d.dTheta.value=g,d.mipInt.value=w-n;let y=this._sizeLods[s],B=3*y*(s>w-Ri?s-w+Ri:0),R=4*(this._cubeSize-y);qs(e,B,R,3*y,2*y),c.setRenderTarget(e),c.render(u,A1)}};function qh(i){let t=[],e=[],n=[],s=i,r=i-Ri+1+l2.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-Ri?c=l2[o-i+Ri-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,x=3,m=2,f=1,A=new Float32Array(x*g*p),w=new Float32Array(m*g*p),y=new Float32Array(f*g*p);for(let R=0;R<p;R++){let I=R%3*2/3-1,F=R>2?0:-1,E=[I,F,0,I+2/3,F,0,I+2/3,F+1,0,I,F,0,I+2/3,F+1,0,I,F+1,0];A.set(E,x*g*R),w.set(d,m*g*R);let M=[R,R,R,R,R,R];y.set(M,f*g*R)}let B=new he;B.setAttribute("position",new _e(A,x)),B.setAttribute("uv",new _e(w,m)),B.setAttribute("faceIndex",new _e(y,f)),t.push(B),s>Ri&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function d2(i,t,e){let n=new Mn(i,t,e);return n.texture.mapping=Xr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function qs(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Yh(i,t,e){let n=new Float32Array(Qn),s=new T(0,1,0);return new Le({name:"SphericalGaussianBlur",defines:{n:Qn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:xa(),fragmentShader:`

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
		`,blending:Nn,depthTest:!1,depthWrite:!1})}function f2(){return new Le({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:xa(),fragmentShader:`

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
		`,blending:Nn,depthTest:!1,depthWrite:!1})}function p2(){return new Le({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:xa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Nn,depthTest:!1,depthWrite:!1})}function xa(){return`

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
	`}function Zh(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Y1||c===Z1,h=c===Fi||c===Oi;if(l||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Sr(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let p=a.image;return l&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new Sr(i)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Jh(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&rs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function $h(i,t,e,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let x=d.morphAttributes[g];for(let m=0,f=x.length;m<f;m++)t.remove(x[m])}d.removeEventListener("dispose",o),delete s[d.id];let p=r.get(d);p&&(t.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function c(u){let d=u.attributes;for(let g in d)t.update(d[g],i.ARRAY_BUFFER);let p=u.morphAttributes;for(let g in p){let x=p[g];for(let m=0,f=x.length;m<f;m++)t.update(x[m],i.ARRAY_BUFFER)}}function l(u){let d=[],p=u.index,g=u.attributes.position,x=0;if(p!==null){let A=p.array;x=p.version;for(let w=0,y=A.length;w<y;w+=3){let B=A[w+0],R=A[w+1],I=A[w+2];d.push(B,R,R,I,I,B)}}else if(g!==void 0){let A=g.array;x=g.version;for(let w=0,y=A.length/3-1;w<y;w+=3){let B=w+0,R=w+1,I=w+2;d.push(B,R,R,I,I,B)}}else return;let m=new(cc(d)?xr:_r)(d,1);m.version=x;let f=r.get(u);f&&t.remove(f),r.set(u,m)}function h(u){let d=r.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Kh(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,p){i.drawElements(n,p,r,d*o),e.update(p,n,1)}function l(d,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,d*o,g),e.update(p,n,g))}function h(d,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];e.update(m,n,1)}function u(d,p,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)l(d[f]/o,p[f],x[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,x,0,g);let f=0;for(let A=0;A<g;A++)f+=p[A]*x[A];e.update(f,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Qh(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function jh(i,t,e){let n=new WeakMap,s=new te;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let E=function(){I.dispose(),n.delete(a),a.removeEventListener("dispose",E)};d!==void 0&&d.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],A=a.morphAttributes.color||[],w=0;p===!0&&(w=1),g===!0&&(w=2),x===!0&&(w=3);let y=a.attributes.position.count*w,B=1;y>t.maxTextureSize&&(B=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let R=new Float32Array(y*B*4*u),I=new pr(R,y,B,u);I.type=_n,I.needsUpdate=!0;let F=w*4;for(let M=0;M<u;M++){let C=m[M],et=f[M],W=A[M],Q=y*B*4*M;for(let st=0;st<C.count;st++){let Y=st*F;p===!0&&(s.fromBufferAttribute(C,st),R[Q+Y+0]=s.x,R[Q+Y+1]=s.y,R[Q+Y+2]=s.z,R[Q+Y+3]=0),g===!0&&(s.fromBufferAttribute(et,st),R[Q+Y+4]=s.x,R[Q+Y+5]=s.y,R[Q+Y+6]=s.z,R[Q+Y+7]=0),x===!0&&(s.fromBufferAttribute(W,st),R[Q+Y+8]=s.x,R[Q+Y+9]=s.y,R[Q+Y+10]=s.z,R[Q+Y+11]=W.itemSize===4?s.w:1)}}d={count:u,texture:I,size:new gt(y,B)},n.set(a,d),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let x=0;x<l.length;x++)p+=l[x];let g=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function tu(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var br=class extends Fe{constructor(t,e,n,s,r,o,a,c,l,h=Li){if(h!==Li&&h!==zi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Li&&(n=ei),n===void 0&&h===zi&&(n=Bi),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:$e,this.minFilter=c!==void 0?c:$e,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},dc=new Fe,m2=new br(1,1),fc=new pr,pc=new Co,mc=new yr,g2=[],_2=[],x2=new Float32Array(16),v2=new Float32Array(9),y2=new Float32Array(4);function qi(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=g2[s];if(r===void 0&&(r=new Float32Array(s),g2[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function de(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function fe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Zr(i,t){let e=_2[t];e===void 0&&(e=new Int32Array(t),_2[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function eu(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function nu(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(de(e,t))return;i.uniform2fv(this.addr,t),fe(e,t)}}function iu(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(de(e,t))return;i.uniform3fv(this.addr,t),fe(e,t)}}function su(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(de(e,t))return;i.uniform4fv(this.addr,t),fe(e,t)}}function ru(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(de(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),fe(e,t)}else{if(de(e,n))return;y2.set(n),i.uniformMatrix2fv(this.addr,!1,y2),fe(e,n)}}function ou(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(de(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),fe(e,t)}else{if(de(e,n))return;v2.set(n),i.uniformMatrix3fv(this.addr,!1,v2),fe(e,n)}}function au(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(de(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),fe(e,t)}else{if(de(e,n))return;x2.set(n),i.uniformMatrix4fv(this.addr,!1,x2),fe(e,n)}}function cu(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function lu(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(de(e,t))return;i.uniform2iv(this.addr,t),fe(e,t)}}function hu(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(de(e,t))return;i.uniform3iv(this.addr,t),fe(e,t)}}function uu(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(de(e,t))return;i.uniform4iv(this.addr,t),fe(e,t)}}function du(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function fu(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(de(e,t))return;i.uniform2uiv(this.addr,t),fe(e,t)}}function pu(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(de(e,t))return;i.uniform3uiv(this.addr,t),fe(e,t)}}function mu(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(de(e,t))return;i.uniform4uiv(this.addr,t),fe(e,t)}}function gu(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(m2.compareFunction=oc,r=m2):r=dc,e.setTexture2D(t||r,s)}function _u(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||pc,s)}function xu(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||mc,s)}function vu(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||fc,s)}function yu(i){switch(i){case 5126:return eu;case 35664:return nu;case 35665:return iu;case 35666:return su;case 35674:return ru;case 35675:return ou;case 35676:return au;case 5124:case 35670:return cu;case 35667:case 35671:return lu;case 35668:case 35672:return hu;case 35669:case 35673:return uu;case 5125:return du;case 36294:return fu;case 36295:return pu;case 36296:return mu;case 35678:case 36198:case 36298:case 36306:case 35682:return gu;case 35679:case 36299:case 36307:return _u;case 35680:case 36300:case 36308:case 36293:return xu;case 36289:case 36303:case 36311:case 36292:return vu}}function Mu(i,t){i.uniform1fv(this.addr,t)}function Su(i,t){let e=qi(t,this.size,2);i.uniform2fv(this.addr,e)}function bu(i,t){let e=qi(t,this.size,3);i.uniform3fv(this.addr,e)}function wu(i,t){let e=qi(t,this.size,4);i.uniform4fv(this.addr,e)}function Eu(i,t){let e=qi(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Au(i,t){let e=qi(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Tu(i,t){let e=qi(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Cu(i,t){i.uniform1iv(this.addr,t)}function Ru(i,t){i.uniform2iv(this.addr,t)}function Iu(i,t){i.uniform3iv(this.addr,t)}function Pu(i,t){i.uniform4iv(this.addr,t)}function Lu(i,t){i.uniform1uiv(this.addr,t)}function Du(i,t){i.uniform2uiv(this.addr,t)}function Uu(i,t){i.uniform3uiv(this.addr,t)}function Nu(i,t){i.uniform4uiv(this.addr,t)}function Fu(i,t,e){let n=this.cache,s=t.length,r=Zr(e,s);de(n,r)||(i.uniform1iv(this.addr,r),fe(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||dc,r[o])}function Ou(i,t,e){let n=this.cache,s=t.length,r=Zr(e,s);de(n,r)||(i.uniform1iv(this.addr,r),fe(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||pc,r[o])}function Bu(i,t,e){let n=this.cache,s=t.length,r=Zr(e,s);de(n,r)||(i.uniform1iv(this.addr,r),fe(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||mc,r[o])}function zu(i,t,e){let n=this.cache,s=t.length,r=Zr(e,s);de(n,r)||(i.uniform1iv(this.addr,r),fe(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||fc,r[o])}function Vu(i){switch(i){case 5126:return Mu;case 35664:return Su;case 35665:return bu;case 35666:return wu;case 35674:return Eu;case 35675:return Au;case 35676:return Tu;case 5124:case 35670:return Cu;case 35667:case 35671:return Ru;case 35668:case 35672:return Iu;case 35669:case 35673:return Pu;case 5125:return Lu;case 36294:return Du;case 36295:return Uu;case 36296:return Nu;case 35678:case 36198:case 36298:case 36306:case 35682:return Fu;case 35679:case 36299:case 36307:return Ou;case 35680:case 36300:case 36308:case 36293:return Bu;case 36289:case 36303:case 36311:case 36292:return zu}}var Po=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=yu(e.type)}},Lo=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Vu(e.type)}},Do=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},P1=/(\w+)(\])?(\[|\.)?/g;function M2(i,t){i.seq.push(t),i.map[t.id]=t}function ku(i,t,e){let n=i.name,s=n.length;for(P1.lastIndex=0;;){let r=P1.exec(n),o=P1.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){M2(e,l===void 0?new Po(a,i,t):new Lo(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Do(a),M2(e,u)),e=u}}}var Ui=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);ku(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function S2(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Hu=37297,Gu=0;function Wu(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var b2=new Ht;function Xu(i){qt._getMatrix(b2,qt.workingColorSpace,i);let t=`mat3( ${b2.elements.map(e=>e.toFixed(4))} )`;switch(qt.getTransfer(i)){case qr:return[t,"LinearTransferOETF"];case jt:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function w2(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Wu(i.getShaderSource(t),o)}else return s}function qu(i,t){let e=Xu(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Yu(i,t){let e;switch(t){case sl:e="Linear";break;case rl:e="Reinhard";break;case ol:e="Cineon";break;case al:e="ACESFilmic";break;case ll:e="AgX";break;case hl:e="Neutral";break;case cl:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ys=new T;function Zu(){qt.getLuminanceCoefficients(Ys);let i=Ys.x.toFixed(4),t=Ys.y.toFixed(4),e=Ys.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ju(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(os).join(`
`)}function $u(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Ku(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function os(i){return i!==""}function E2(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function A2(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Qu=/^[ \t]*#include +<([\w\d./]+)>/gm;function Uo(i){return i.replace(Qu,td)}var ju=new Map;function td(i,t){let e=Gt[t];if(e===void 0){let n=ju.get(t);if(n!==void 0)e=Gt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Uo(e)}var ed=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function T2(i){return i.replace(ed,nd)}function nd(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function C2(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function id(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Y2?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Oc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===mn&&(t="SHADOWMAP_TYPE_VSM"),t}function sd(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Fi:case Oi:t="ENVMAP_TYPE_CUBE";break;case Xr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function rd(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Oi&&(t="ENVMAP_MODE_REFRACTION"),t}function od(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ha:t="ENVMAP_BLENDING_MULTIPLY";break;case nl:t="ENVMAP_BLENDING_MIX";break;case il:t="ENVMAP_BLENDING_ADD";break}return t}function ad(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function cd(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=id(e),l=sd(e),h=rd(e),u=od(e),d=ad(e),p=Ju(e),g=$u(r),x=s.createProgram(),m,f,A=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(os).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(os).join(`
`),f.length>0&&(f+=`
`)):(m=[C2(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(os).join(`
`),f=[C2(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==On?"#define TONE_MAPPING":"",e.toneMapping!==On?Gt.tonemapping_pars_fragment:"",e.toneMapping!==On?Yu("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Gt.colorspace_pars_fragment,qu("linearToOutputTexel",e.outputColorSpace),Zu(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(os).join(`
`)),o=Uo(o),o=E2(o,e),o=A2(o,e),a=Uo(a),a=E2(a,e),a=A2(a,e),o=T2(o),a=T2(a),e.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",e.glslVersion===ka?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ka?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let w=A+m+o,y=A+f+a,B=S2(s,s.VERTEX_SHADER,w),R=S2(s,s.FRAGMENT_SHADER,y);s.attachShader(x,B),s.attachShader(x,R),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function I(C){if(i.debug.checkShaderErrors){let et=s.getProgramInfoLog(x).trim(),W=s.getShaderInfoLog(B).trim(),Q=s.getShaderInfoLog(R).trim(),st=!0,Y=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(st=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,B,R);else{let ut=w2(s,B,"vertex"),Z=w2(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+et+`
`+ut+`
`+Z)}else et!==""?console.warn("THREE.WebGLProgram: Program Info Log:",et):(W===""||Q==="")&&(Y=!1);Y&&(C.diagnostics={runnable:st,programLog:et,vertexShader:{log:W,prefix:m},fragmentShader:{log:Q,prefix:f}})}s.deleteShader(B),s.deleteShader(R),F=new Ui(s,x),E=Ku(s,x)}let F;this.getUniforms=function(){return F===void 0&&I(this),F};let E;this.getAttributes=function(){return E===void 0&&I(this),E};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,Hu)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Gu++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=B,this.fragmentShader=R,this}var ld=0,No=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Fo(t),e.set(t,n)),n}},Fo=class{constructor(t){this.id=ld++,this.code=t,this.usedTimes=0}};function hd(i,t,e,n,s,r,o){let a=new gr,c=new No,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(E){return l.add(E),E===0?"uv":`uv${E}`}function m(E,M,C,et,W){let Q=et.fog,st=W.geometry,Y=E.isMeshStandardMaterial?et.environment:null,ut=(E.isMeshStandardMaterial?e:t).get(E.envMap||Y),Z=ut&&ut.mapping===Xr?ut.image.height:null,vt=g[E.type];E.precision!==null&&(p=s.getMaxPrecision(E.precision),p!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",p,"instead."));let yt=st.morphAttributes.position||st.morphAttributes.normal||st.morphAttributes.color,At=yt!==void 0?yt.length:0,Ot=0;st.morphAttributes.position!==void 0&&(Ot=1),st.morphAttributes.normal!==void 0&&(Ot=2),st.morphAttributes.color!==void 0&&(Ot=3);let Yt,tt,pt,bt;if(vt){let Kt=Re[vt];Yt=Kt.vertexShader,tt=Kt.fragmentShader}else Yt=E.vertexShader,tt=E.fragmentShader,c.update(E),pt=c.getVertexShaderID(E),bt=c.getFragmentShaderID(E);let lt=i.getRenderTarget(),Ut=i.state.buffers.depth.getReversed(),z=W.isInstancedMesh===!0,q=W.isBatchedMesh===!0,X=!!E.map,L=!!E.matcap,k=!!ut,b=!!E.aoMap,at=!!E.lightMap,K=!!E.bumpMap,J=!!E.normalMap,ct=!!E.displacementMap,Tt=!!E.emissiveMap,dt=!!E.metalnessMap,S=!!E.roughnessMap,_=E.anisotropy>0,D=E.clearcoat>0,j=E.dispersion>0,O=E.iridescence>0,V=E.sheen>0,ft=E.transmission>0,rt=_&&!!E.anisotropyMap,ot=D&&!!E.clearcoatMap,Ct=D&&!!E.clearcoatNormalMap,nt=D&&!!E.clearcoatRoughnessMap,ht=O&&!!E.iridescenceMap,Lt=O&&!!E.iridescenceThicknessMap,Nt=V&&!!E.sheenColorMap,Mt=V&&!!E.sheenRoughnessMap,zt=!!E.specularMap,Ft=!!E.specularColorMap,Xt=!!E.specularIntensityMap,P=ft&&!!E.transmissionMap,_t=ft&&!!E.thicknessMap,$=!!E.gradientMap,it=!!E.alphaMap,St=E.alphaTest>0,wt=!!E.alphaHash,Vt=!!E.extensions,ce=On;E.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(ce=i.toneMapping);let Me={shaderID:vt,shaderType:E.type,shaderName:E.name,vertexShader:Yt,fragmentShader:tt,defines:E.defines,customVertexShaderID:pt,customFragmentShaderID:bt,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:p,batching:q,batchingColor:q&&W._colorsTexture!==null,instancing:z,instancingColor:z&&W.instanceColor!==null,instancingMorph:z&&W.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:lt===null?i.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:Xi,alphaToCoverage:!!E.alphaToCoverage,map:X,matcap:L,envMap:k,envMapMode:k&&ut.mapping,envMapCubeUVHeight:Z,aoMap:b,lightMap:at,bumpMap:K,normalMap:J,displacementMap:d&&ct,emissiveMap:Tt,normalMapObjectSpace:J&&E.normalMapType===pl,normalMapTangentSpace:J&&E.normalMapType===rc,metalnessMap:dt,roughnessMap:S,anisotropy:_,anisotropyMap:rt,clearcoat:D,clearcoatMap:ot,clearcoatNormalMap:Ct,clearcoatRoughnessMap:nt,dispersion:j,iridescence:O,iridescenceMap:ht,iridescenceThicknessMap:Lt,sheen:V,sheenColorMap:Nt,sheenRoughnessMap:Mt,specularMap:zt,specularColorMap:Ft,specularIntensityMap:Xt,transmission:ft,transmissionMap:P,thicknessMap:_t,gradientMap:$,opaque:E.transparent===!1&&E.blending===Fn&&E.alphaToCoverage===!1,alphaMap:it,alphaTest:St,alphaHash:wt,combine:E.combine,mapUv:X&&x(E.map.channel),aoMapUv:b&&x(E.aoMap.channel),lightMapUv:at&&x(E.lightMap.channel),bumpMapUv:K&&x(E.bumpMap.channel),normalMapUv:J&&x(E.normalMap.channel),displacementMapUv:ct&&x(E.displacementMap.channel),emissiveMapUv:Tt&&x(E.emissiveMap.channel),metalnessMapUv:dt&&x(E.metalnessMap.channel),roughnessMapUv:S&&x(E.roughnessMap.channel),anisotropyMapUv:rt&&x(E.anisotropyMap.channel),clearcoatMapUv:ot&&x(E.clearcoatMap.channel),clearcoatNormalMapUv:Ct&&x(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&x(E.clearcoatRoughnessMap.channel),iridescenceMapUv:ht&&x(E.iridescenceMap.channel),iridescenceThicknessMapUv:Lt&&x(E.iridescenceThicknessMap.channel),sheenColorMapUv:Nt&&x(E.sheenColorMap.channel),sheenRoughnessMapUv:Mt&&x(E.sheenRoughnessMap.channel),specularMapUv:zt&&x(E.specularMap.channel),specularColorMapUv:Ft&&x(E.specularColorMap.channel),specularIntensityMapUv:Xt&&x(E.specularIntensityMap.channel),transmissionMapUv:P&&x(E.transmissionMap.channel),thicknessMapUv:_t&&x(E.thicknessMap.channel),alphaMapUv:it&&x(E.alphaMap.channel),vertexTangents:!!st.attributes.tangent&&(J||_),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!st.attributes.color&&st.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!st.attributes.uv&&(X||it),fog:!!Q,useFog:E.fog===!0,fogExp2:!!Q&&Q.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Ut,skinning:W.isSkinnedMesh===!0,morphTargets:st.morphAttributes.position!==void 0,morphNormals:st.morphAttributes.normal!==void 0,morphColors:st.morphAttributes.color!==void 0,morphTargetsCount:At,morphTextureStride:Ot,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:ce,decodeVideoTexture:X&&E.map.isVideoTexture===!0&&qt.getTransfer(E.map.colorSpace)===jt,decodeVideoTextureEmissive:Tt&&E.emissiveMap.isVideoTexture===!0&&qt.getTransfer(E.emissiveMap.colorSpace)===jt,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Ve,flipSided:E.side===we,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Vt&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&E.extensions.multiDraw===!0||q)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Me.vertexUv1s=l.has(1),Me.vertexUv2s=l.has(2),Me.vertexUv3s=l.has(3),l.clear(),Me}function f(E){let M=[];if(E.shaderID?M.push(E.shaderID):(M.push(E.customVertexShaderID),M.push(E.customFragmentShaderID)),E.defines!==void 0)for(let C in E.defines)M.push(C),M.push(E.defines[C]);return E.isRawShaderMaterial===!1&&(A(M,E),w(M,E),M.push(i.outputColorSpace)),M.push(E.customProgramCacheKey),M.join()}function A(E,M){E.push(M.precision),E.push(M.outputColorSpace),E.push(M.envMapMode),E.push(M.envMapCubeUVHeight),E.push(M.mapUv),E.push(M.alphaMapUv),E.push(M.lightMapUv),E.push(M.aoMapUv),E.push(M.bumpMapUv),E.push(M.normalMapUv),E.push(M.displacementMapUv),E.push(M.emissiveMapUv),E.push(M.metalnessMapUv),E.push(M.roughnessMapUv),E.push(M.anisotropyMapUv),E.push(M.clearcoatMapUv),E.push(M.clearcoatNormalMapUv),E.push(M.clearcoatRoughnessMapUv),E.push(M.iridescenceMapUv),E.push(M.iridescenceThicknessMapUv),E.push(M.sheenColorMapUv),E.push(M.sheenRoughnessMapUv),E.push(M.specularMapUv),E.push(M.specularColorMapUv),E.push(M.specularIntensityMapUv),E.push(M.transmissionMapUv),E.push(M.thicknessMapUv),E.push(M.combine),E.push(M.fogExp2),E.push(M.sizeAttenuation),E.push(M.morphTargetsCount),E.push(M.morphAttributeCount),E.push(M.numDirLights),E.push(M.numPointLights),E.push(M.numSpotLights),E.push(M.numSpotLightMaps),E.push(M.numHemiLights),E.push(M.numRectAreaLights),E.push(M.numDirLightShadows),E.push(M.numPointLightShadows),E.push(M.numSpotLightShadows),E.push(M.numSpotLightShadowsWithMaps),E.push(M.numLightProbes),E.push(M.shadowMapType),E.push(M.toneMapping),E.push(M.numClippingPlanes),E.push(M.numClipIntersection),E.push(M.depthPacking)}function w(E,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),E.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),E.push(a.mask)}function y(E){let M=g[E.type],C;if(M){let et=Re[M];C=Yr.clone(et.uniforms)}else C=E.uniforms;return C}function B(E,M){let C;for(let et=0,W=h.length;et<W;et++){let Q=h[et];if(Q.cacheKey===M){C=Q,++C.usedTimes;break}}return C===void 0&&(C=new cd(i,M,E,r),h.push(C)),C}function R(E){if(--E.usedTimes===0){let M=h.indexOf(E);h[M]=h[h.length-1],h.pop(),E.destroy()}}function I(E){c.remove(E)}function F(){c.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:y,acquireProgram:B,releaseProgram:R,releaseShaderCache:I,programs:h,dispose:F}}function ud(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function dd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function R2(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function I2(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,d,p,g,x,m){let f=i[t];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[t]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=x,f.group=m),t++,f}function a(u,d,p,g,x,m){let f=o(u,d,p,g,x,m);p.transmission>0?n.push(f):p.transparent===!0?s.push(f):e.push(f)}function c(u,d,p,g,x,m){let f=o(u,d,p,g,x,m);p.transmission>0?n.unshift(f):p.transparent===!0?s.unshift(f):e.unshift(f)}function l(u,d){e.length>1&&e.sort(u||dd),n.length>1&&n.sort(d||R2),s.length>1&&s.sort(d||R2)}function h(){for(let u=t,d=i.length;u<d;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function fd(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new I2,i.set(n,[o])):s>=r.length?(o=new I2,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function pd(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new T,color:new Wt};break;case"SpotLight":e={position:new T,direction:new T,color:new Wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new T,color:new Wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new T,skyColor:new Wt,groundColor:new Wt};break;case"RectAreaLight":e={color:new Wt,position:new T,halfWidth:new T,halfHeight:new T};break}return i[t.id]=e,e}}}function md(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var gd=0;function _d(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function xd(i){let t=new pd,e=md(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new T);let s=new T,r=new ie,o=new ie;function a(l){let h=0,u=0,d=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let p=0,g=0,x=0,m=0,f=0,A=0,w=0,y=0,B=0,R=0,I=0;l.sort(_d);for(let E=0,M=l.length;E<M;E++){let C=l[E],et=C.color,W=C.intensity,Q=C.distance,st=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=et.r*W,u+=et.g*W,d+=et.b*W;else if(C.isLightProbe){for(let Y=0;Y<9;Y++)n.probe[Y].addScaledVector(C.sh.coefficients[Y],W);I++}else if(C.isDirectionalLight){let Y=t.get(C);if(Y.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let ut=C.shadow,Z=e.get(C);Z.shadowIntensity=ut.intensity,Z.shadowBias=ut.bias,Z.shadowNormalBias=ut.normalBias,Z.shadowRadius=ut.radius,Z.shadowMapSize=ut.mapSize,n.directionalShadow[p]=Z,n.directionalShadowMap[p]=st,n.directionalShadowMatrix[p]=C.shadow.matrix,A++}n.directional[p]=Y,p++}else if(C.isSpotLight){let Y=t.get(C);Y.position.setFromMatrixPosition(C.matrixWorld),Y.color.copy(et).multiplyScalar(W),Y.distance=Q,Y.coneCos=Math.cos(C.angle),Y.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),Y.decay=C.decay,n.spot[x]=Y;let ut=C.shadow;if(C.map&&(n.spotLightMap[B]=C.map,B++,ut.updateMatrices(C),C.castShadow&&R++),n.spotLightMatrix[x]=ut.matrix,C.castShadow){let Z=e.get(C);Z.shadowIntensity=ut.intensity,Z.shadowBias=ut.bias,Z.shadowNormalBias=ut.normalBias,Z.shadowRadius=ut.radius,Z.shadowMapSize=ut.mapSize,n.spotShadow[x]=Z,n.spotShadowMap[x]=st,y++}x++}else if(C.isRectAreaLight){let Y=t.get(C);Y.color.copy(et).multiplyScalar(W),Y.halfWidth.set(C.width*.5,0,0),Y.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=Y,m++}else if(C.isPointLight){let Y=t.get(C);if(Y.color.copy(C.color).multiplyScalar(C.intensity),Y.distance=C.distance,Y.decay=C.decay,C.castShadow){let ut=C.shadow,Z=e.get(C);Z.shadowIntensity=ut.intensity,Z.shadowBias=ut.bias,Z.shadowNormalBias=ut.normalBias,Z.shadowRadius=ut.radius,Z.shadowMapSize=ut.mapSize,Z.shadowCameraNear=ut.camera.near,Z.shadowCameraFar=ut.camera.far,n.pointShadow[g]=Z,n.pointShadowMap[g]=st,n.pointShadowMatrix[g]=C.shadow.matrix,w++}n.point[g]=Y,g++}else if(C.isHemisphereLight){let Y=t.get(C);Y.skyColor.copy(C.color).multiplyScalar(W),Y.groundColor.copy(C.groundColor).multiplyScalar(W),n.hemi[f]=Y,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=xt.LTC_FLOAT_1,n.rectAreaLTC2=xt.LTC_FLOAT_2):(n.rectAreaLTC1=xt.LTC_HALF_1,n.rectAreaLTC2=xt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let F=n.hash;(F.directionalLength!==p||F.pointLength!==g||F.spotLength!==x||F.rectAreaLength!==m||F.hemiLength!==f||F.numDirectionalShadows!==A||F.numPointShadows!==w||F.numSpotShadows!==y||F.numSpotMaps!==B||F.numLightProbes!==I)&&(n.directional.length=p,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=A,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=y+B-R,n.spotLightMap.length=B,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=I,F.directionalLength=p,F.pointLength=g,F.spotLength=x,F.rectAreaLength=m,F.hemiLength=f,F.numDirectionalShadows=A,F.numPointShadows=w,F.numSpotShadows=y,F.numSpotMaps=B,F.numLightProbes=I,n.version=gd++)}function c(l,h){let u=0,d=0,p=0,g=0,x=0,m=h.matrixWorldInverse;for(let f=0,A=l.length;f<A;f++){let w=l[f];if(w.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),u++}else if(w.isSpotLight){let y=n.spot[p];y.position.setFromMatrixPosition(w.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),p++}else if(w.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(w.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(w.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(w.width*.5,0,0),y.halfHeight.set(0,w.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(w.isPointLight){let y=n.point[d];y.position.setFromMatrixPosition(w.matrixWorld),y.position.applyMatrix4(m),d++}else if(w.isHemisphereLight){let y=n.hemi[x];y.direction.setFromMatrixPosition(w.matrixWorld),y.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:n}}function P2(i){let t=new xd(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function vd(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new P2(i),t.set(s,[a])):r>=o.length?(a=new P2(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Oo=class extends Sn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=dl,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Bo=class extends Sn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},yd=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Md=`uniform sampler2D shadow_pass;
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
}`;function Sd(i,t,e){let n=new ps,s=new gt,r=new gt,o=new te,a=new Oo({depthPacking:fl}),c=new Bo,l={},h=e.maxTextureSize,u={[zn]:we,[we]:zn,[Ve]:Ve},d=new Le({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new gt},radius:{value:4}},vertexShader:yd,fragmentShader:Md}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new he;g.setAttribute("position",new _e(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ue(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Y2;let f=this.type;this.render=function(R,I,F){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;let E=i.getRenderTarget(),M=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),et=i.state;et.setBlending(Nn),et.buffers.color.setClear(1,1,1,1),et.buffers.depth.setTest(!0),et.setScissorTest(!1);let W=f!==mn&&this.type===mn,Q=f===mn&&this.type!==mn;for(let st=0,Y=R.length;st<Y;st++){let ut=R[st],Z=ut.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",ut,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;s.copy(Z.mapSize);let vt=Z.getFrameExtents();if(s.multiply(vt),r.copy(Z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/vt.x),s.x=r.x*vt.x,Z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/vt.y),s.y=r.y*vt.y,Z.mapSize.y=r.y)),Z.map===null||W===!0||Q===!0){let At=this.type!==mn?{minFilter:$e,magFilter:$e}:{};Z.map!==null&&Z.map.dispose(),Z.map=new Mn(s.x,s.y,At),Z.map.texture.name=ut.name+".shadowMap",Z.camera.updateProjectionMatrix()}i.setRenderTarget(Z.map),i.clear();let yt=Z.getViewportCount();for(let At=0;At<yt;At++){let Ot=Z.getViewport(At);o.set(r.x*Ot.x,r.y*Ot.y,r.x*Ot.z,r.y*Ot.w),et.viewport(o),Z.updateMatrices(ut,At),n=Z.getFrustum(),y(I,F,Z.camera,ut,this.type)}Z.isPointLightShadow!==!0&&this.type===mn&&A(Z,F),Z.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(E,M,C)};function A(R,I){let F=t.update(x);d.defines.VSM_SAMPLES!==R.blurSamples&&(d.defines.VSM_SAMPLES=R.blurSamples,p.defines.VSM_SAMPLES=R.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new Mn(s.x,s.y)),d.uniforms.shadow_pass.value=R.map.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(I,null,F,d,x,null),p.uniforms.shadow_pass.value=R.mapPass.texture,p.uniforms.resolution.value=R.mapSize,p.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(I,null,F,p,x,null)}function w(R,I,F,E){let M=null,C=F.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(C!==void 0)M=C;else if(M=F.isPointLight===!0?c:a,i.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0){let et=M.uuid,W=I.uuid,Q=l[et];Q===void 0&&(Q={},l[et]=Q);let st=Q[W];st===void 0&&(st=M.clone(),Q[W]=st,I.addEventListener("dispose",B)),M=st}if(M.visible=I.visible,M.wireframe=I.wireframe,E===mn?M.side=I.shadowSide!==null?I.shadowSide:I.side:M.side=I.shadowSide!==null?I.shadowSide:u[I.side],M.alphaMap=I.alphaMap,M.alphaTest=I.alphaTest,M.map=I.map,M.clipShadows=I.clipShadows,M.clippingPlanes=I.clippingPlanes,M.clipIntersection=I.clipIntersection,M.displacementMap=I.displacementMap,M.displacementScale=I.displacementScale,M.displacementBias=I.displacementBias,M.wireframeLinewidth=I.wireframeLinewidth,M.linewidth=I.linewidth,F.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let et=i.properties.get(M);et.light=F}return M}function y(R,I,F,E,M){if(R.visible===!1)return;if(R.layers.test(I.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&M===mn)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,R.matrixWorld);let W=t.update(R),Q=R.material;if(Array.isArray(Q)){let st=W.groups;for(let Y=0,ut=st.length;Y<ut;Y++){let Z=st[Y],vt=Q[Z.materialIndex];if(vt&&vt.visible){let yt=w(R,vt,E,M);R.onBeforeShadow(i,R,I,F,W,yt,Z),i.renderBufferDirect(F,null,W,yt,R,Z),R.onAfterShadow(i,R,I,F,W,yt,Z)}}}else if(Q.visible){let st=w(R,Q,E,M);R.onBeforeShadow(i,R,I,F,W,st,null),i.renderBufferDirect(F,null,W,st,R,null),R.onAfterShadow(i,R,I,F,W,st,null)}}let et=R.children;for(let W=0,Q=et.length;W<Q;W++)y(et[W],I,F,E,M)}function B(R){R.target.removeEventListener("dispose",B);for(let F in l){let E=l[F],M=R.target.uuid;M in E&&(E[M].dispose(),delete E[M])}}}var bd={[V1]:k1,[H1]:X1,[G1]:q1,[Ni]:W1,[k1]:V1,[X1]:H1,[q1]:G1,[W1]:Ni};function wd(i,t){function e(){let P=!1,_t=new te,$=null,it=new te(0,0,0,0);return{setMask:function(St){$!==St&&!P&&(i.colorMask(St,St,St,St),$=St)},setLocked:function(St){P=St},setClear:function(St,wt,Vt,ce,Me){Me===!0&&(St*=ce,wt*=ce,Vt*=ce),_t.set(St,wt,Vt,ce),it.equals(_t)===!1&&(i.clearColor(St,wt,Vt,ce),it.copy(_t))},reset:function(){P=!1,$=null,it.set(-1,0,0,0)}}}function n(){let P=!1,_t=!1,$=null,it=null,St=null;return{setReversed:function(wt){if(_t!==wt){let Vt=t.get("EXT_clip_control");_t?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT);let ce=St;St=null,this.setClear(ce)}_t=wt},getReversed:function(){return _t},setTest:function(wt){wt?lt(i.DEPTH_TEST):Ut(i.DEPTH_TEST)},setMask:function(wt){$!==wt&&!P&&(i.depthMask(wt),$=wt)},setFunc:function(wt){if(_t&&(wt=bd[wt]),it!==wt){switch(wt){case V1:i.depthFunc(i.NEVER);break;case k1:i.depthFunc(i.ALWAYS);break;case H1:i.depthFunc(i.LESS);break;case Ni:i.depthFunc(i.LEQUAL);break;case G1:i.depthFunc(i.EQUAL);break;case W1:i.depthFunc(i.GEQUAL);break;case X1:i.depthFunc(i.GREATER);break;case q1:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}it=wt}},setLocked:function(wt){P=wt},setClear:function(wt){St!==wt&&(_t&&(wt=1-wt),i.clearDepth(wt),St=wt)},reset:function(){P=!1,$=null,it=null,St=null,_t=!1}}}function s(){let P=!1,_t=null,$=null,it=null,St=null,wt=null,Vt=null,ce=null,Me=null;return{setTest:function(Kt){P||(Kt?lt(i.STENCIL_TEST):Ut(i.STENCIL_TEST))},setMask:function(Kt){_t!==Kt&&!P&&(i.stencilMask(Kt),_t=Kt)},setFunc:function(Kt,Ge,cn){($!==Kt||it!==Ge||St!==cn)&&(i.stencilFunc(Kt,Ge,cn),$=Kt,it=Ge,St=cn)},setOp:function(Kt,Ge,cn){(wt!==Kt||Vt!==Ge||ce!==cn)&&(i.stencilOp(Kt,Ge,cn),wt=Kt,Vt=Ge,ce=cn)},setLocked:function(Kt){P=Kt},setClear:function(Kt){Me!==Kt&&(i.clearStencil(Kt),Me=Kt)},reset:function(){P=!1,_t=null,$=null,it=null,St=null,wt=null,Vt=null,ce=null,Me=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,p=[],g=null,x=!1,m=null,f=null,A=null,w=null,y=null,B=null,R=null,I=new Wt(0,0,0),F=0,E=!1,M=null,C=null,et=null,W=null,Q=null,st=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,ut=0,Z=i.getParameter(i.VERSION);Z.indexOf("WebGL")!==-1?(ut=parseFloat(/^WebGL (\d)/.exec(Z)[1]),Y=ut>=1):Z.indexOf("OpenGL ES")!==-1&&(ut=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),Y=ut>=2);let vt=null,yt={},At=i.getParameter(i.SCISSOR_BOX),Ot=i.getParameter(i.VIEWPORT),Yt=new te().fromArray(At),tt=new te().fromArray(Ot);function pt(P,_t,$,it){let St=new Uint8Array(4),wt=i.createTexture();i.bindTexture(P,wt),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Vt=0;Vt<$;Vt++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(_t,0,i.RGBA,1,1,it,0,i.RGBA,i.UNSIGNED_BYTE,St):i.texImage2D(_t+Vt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,St);return wt}let bt={};bt[i.TEXTURE_2D]=pt(i.TEXTURE_2D,i.TEXTURE_2D,1),bt[i.TEXTURE_CUBE_MAP]=pt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),bt[i.TEXTURE_2D_ARRAY]=pt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),bt[i.TEXTURE_3D]=pt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),lt(i.DEPTH_TEST),o.setFunc(Ni),K(!1),J(Ua),lt(i.CULL_FACE),b(Nn);function lt(P){h[P]!==!0&&(i.enable(P),h[P]=!0)}function Ut(P){h[P]!==!1&&(i.disable(P),h[P]=!1)}function z(P,_t){return u[P]!==_t?(i.bindFramebuffer(P,_t),u[P]=_t,P===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=_t),P===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=_t),!0):!1}function q(P,_t){let $=p,it=!1;if(P){$=d.get(_t),$===void 0&&($=[],d.set(_t,$));let St=P.textures;if($.length!==St.length||$[0]!==i.COLOR_ATTACHMENT0){for(let wt=0,Vt=St.length;wt<Vt;wt++)$[wt]=i.COLOR_ATTACHMENT0+wt;$.length=St.length,it=!0}}else $[0]!==i.BACK&&($[0]=i.BACK,it=!0);it&&i.drawBuffers($)}function X(P){return g!==P?(i.useProgram(P),g=P,!0):!1}let L={[Kn]:i.FUNC_ADD,[zc]:i.FUNC_SUBTRACT,[Vc]:i.FUNC_REVERSE_SUBTRACT};L[kc]=i.MIN,L[Hc]=i.MAX;let k={[Gc]:i.ZERO,[Wc]:i.ONE,[Xc]:i.SRC_COLOR,[B1]:i.SRC_ALPHA,[Kc]:i.SRC_ALPHA_SATURATE,[Jc]:i.DST_COLOR,[Yc]:i.DST_ALPHA,[qc]:i.ONE_MINUS_SRC_COLOR,[z1]:i.ONE_MINUS_SRC_ALPHA,[$c]:i.ONE_MINUS_DST_COLOR,[Zc]:i.ONE_MINUS_DST_ALPHA,[Qc]:i.CONSTANT_COLOR,[jc]:i.ONE_MINUS_CONSTANT_COLOR,[tl]:i.CONSTANT_ALPHA,[el]:i.ONE_MINUS_CONSTANT_ALPHA};function b(P,_t,$,it,St,wt,Vt,ce,Me,Kt){if(P===Nn){x===!0&&(Ut(i.BLEND),x=!1);return}if(x===!1&&(lt(i.BLEND),x=!0),P!==Bc){if(P!==m||Kt!==E){if((f!==Kn||y!==Kn)&&(i.blendEquation(i.FUNC_ADD),f=Kn,y=Kn),Kt)switch(P){case Fn:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case lr:i.blendFunc(i.ONE,i.ONE);break;case Na:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Fa:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}else switch(P){case Fn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case lr:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Na:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Fa:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}A=null,w=null,B=null,R=null,I.set(0,0,0),F=0,m=P,E=Kt}return}St=St||_t,wt=wt||$,Vt=Vt||it,(_t!==f||St!==y)&&(i.blendEquationSeparate(L[_t],L[St]),f=_t,y=St),($!==A||it!==w||wt!==B||Vt!==R)&&(i.blendFuncSeparate(k[$],k[it],k[wt],k[Vt]),A=$,w=it,B=wt,R=Vt),(ce.equals(I)===!1||Me!==F)&&(i.blendColor(ce.r,ce.g,ce.b,Me),I.copy(ce),F=Me),m=P,E=!1}function at(P,_t){P.side===Ve?Ut(i.CULL_FACE):lt(i.CULL_FACE);let $=P.side===we;_t&&($=!$),K($),P.blending===Fn&&P.transparent===!1?b(Nn):b(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),o.setFunc(P.depthFunc),o.setTest(P.depthTest),o.setMask(P.depthWrite),r.setMask(P.colorWrite);let it=P.stencilWrite;a.setTest(it),it&&(a.setMask(P.stencilWriteMask),a.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),a.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Tt(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?lt(i.SAMPLE_ALPHA_TO_COVERAGE):Ut(i.SAMPLE_ALPHA_TO_COVERAGE)}function K(P){M!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),M=P)}function J(P){P!==Nc?(lt(i.CULL_FACE),P!==C&&(P===Ua?i.cullFace(i.BACK):P===Fc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ut(i.CULL_FACE),C=P}function ct(P){P!==et&&(Y&&i.lineWidth(P),et=P)}function Tt(P,_t,$){P?(lt(i.POLYGON_OFFSET_FILL),(W!==_t||Q!==$)&&(i.polygonOffset(_t,$),W=_t,Q=$)):Ut(i.POLYGON_OFFSET_FILL)}function dt(P){P?lt(i.SCISSOR_TEST):Ut(i.SCISSOR_TEST)}function S(P){P===void 0&&(P=i.TEXTURE0+st-1),vt!==P&&(i.activeTexture(P),vt=P)}function _(P,_t,$){$===void 0&&(vt===null?$=i.TEXTURE0+st-1:$=vt);let it=yt[$];it===void 0&&(it={type:void 0,texture:void 0},yt[$]=it),(it.type!==P||it.texture!==_t)&&(vt!==$&&(i.activeTexture($),vt=$),i.bindTexture(P,_t||bt[P]),it.type=P,it.texture=_t)}function D(){let P=yt[vt];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function j(){try{i.compressedTexImage2D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function O(){try{i.compressedTexImage3D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function V(){try{i.texSubImage2D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ft(){try{i.texSubImage3D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function rt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ot(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Ct(){try{i.texStorage2D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function nt(){try{i.texStorage3D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ht(){try{i.texImage2D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Lt(){try{i.texImage3D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Nt(P){Yt.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),Yt.copy(P))}function Mt(P){tt.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),tt.copy(P))}function zt(P,_t){let $=l.get(_t);$===void 0&&($=new WeakMap,l.set(_t,$));let it=$.get(P);it===void 0&&(it=i.getUniformBlockIndex(_t,P.name),$.set(P,it))}function Ft(P,_t){let it=l.get(_t).get(P);c.get(_t)!==it&&(i.uniformBlockBinding(_t,it,P.__bindingPointIndex),c.set(_t,it))}function Xt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},vt=null,yt={},u={},d=new WeakMap,p=[],g=null,x=!1,m=null,f=null,A=null,w=null,y=null,B=null,R=null,I=new Wt(0,0,0),F=0,E=!1,M=null,C=null,et=null,W=null,Q=null,Yt.set(0,0,i.canvas.width,i.canvas.height),tt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:lt,disable:Ut,bindFramebuffer:z,drawBuffers:q,useProgram:X,setBlending:b,setMaterial:at,setFlipSided:K,setCullFace:J,setLineWidth:ct,setPolygonOffset:Tt,setScissorTest:dt,activeTexture:S,bindTexture:_,unbindTexture:D,compressedTexImage2D:j,compressedTexImage3D:O,texImage2D:ht,texImage3D:Lt,updateUBOMapping:zt,uniformBlockBinding:Ft,texStorage2D:Ct,texStorage3D:nt,texSubImage2D:V,texSubImage3D:ft,compressedTexSubImage2D:rt,compressedTexSubImage3D:ot,scissor:Nt,viewport:Mt,reset:Xt}}function L2(i,t,e,n){let s=Ed(n);switch(e){case Q2:return i*t;case tc:return i*t;case ec:return i*t*2;case nc:return i*t/s.components*s.byteLength;case pa:return i*t/s.components*s.byteLength;case ic:return i*t*2/s.components*s.byteLength;case ma:return i*t*2/s.components*s.byteLength;case j2:return i*t*3/s.components*s.byteLength;case Je:return i*t*4/s.components*s.byteLength;case ga:return i*t*4/s.components*s.byteLength;case sr:case rr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case or:case ar:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Q1:case to:return Math.max(i,16)*Math.max(t,8)/4;case K1:case j1:return Math.max(i,8)*Math.max(t,8)/2;case eo:case no:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case io:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case so:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ro:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case oo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ao:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case co:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case lo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ho:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case uo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case fo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case po:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case mo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case go:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case _o:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case xo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case cr:case vo:case yo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case sc:case Mo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case So:case bo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ed(i){switch(i){case yn:case J2:return{byteLength:1,components:1};case ds:case $2:case bs:return{byteLength:2,components:1};case da:case fa:return{byteLength:2,components:4};case ei:case ua:case _n:return{byteLength:4,components:1};case K2:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Ad(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new gt,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(S,_){return p?new OffscreenCanvas(S,_):dr("canvas")}function x(S,_,D){let j=1,O=dt(S);if((O.width>D||O.height>D)&&(j=D/Math.max(O.width,O.height)),j<1)if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap||typeof VideoFrame<"u"&&S instanceof VideoFrame){let V=Math.floor(j*O.width),ft=Math.floor(j*O.height);u===void 0&&(u=g(V,ft));let rt=_?g(V,ft):u;return rt.width=V,rt.height=ft,rt.getContext("2d").drawImage(S,0,0,V,ft),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+O.width+"x"+O.height+") to ("+V+"x"+ft+")."),rt}else return"data"in S&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+O.width+"x"+O.height+")."),S;return S}function m(S){return S.generateMipmaps}function f(S){i.generateMipmap(S)}function A(S){return S.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:S.isWebGL3DRenderTarget?i.TEXTURE_3D:S.isWebGLArrayRenderTarget||S.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(S,_,D,j,O=!1){if(S!==null){if(i[S]!==void 0)return i[S];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let V=_;if(_===i.RED&&(D===i.FLOAT&&(V=i.R32F),D===i.HALF_FLOAT&&(V=i.R16F),D===i.UNSIGNED_BYTE&&(V=i.R8)),_===i.RED_INTEGER&&(D===i.UNSIGNED_BYTE&&(V=i.R8UI),D===i.UNSIGNED_SHORT&&(V=i.R16UI),D===i.UNSIGNED_INT&&(V=i.R32UI),D===i.BYTE&&(V=i.R8I),D===i.SHORT&&(V=i.R16I),D===i.INT&&(V=i.R32I)),_===i.RG&&(D===i.FLOAT&&(V=i.RG32F),D===i.HALF_FLOAT&&(V=i.RG16F),D===i.UNSIGNED_BYTE&&(V=i.RG8)),_===i.RG_INTEGER&&(D===i.UNSIGNED_BYTE&&(V=i.RG8UI),D===i.UNSIGNED_SHORT&&(V=i.RG16UI),D===i.UNSIGNED_INT&&(V=i.RG32UI),D===i.BYTE&&(V=i.RG8I),D===i.SHORT&&(V=i.RG16I),D===i.INT&&(V=i.RG32I)),_===i.RGB_INTEGER&&(D===i.UNSIGNED_BYTE&&(V=i.RGB8UI),D===i.UNSIGNED_SHORT&&(V=i.RGB16UI),D===i.UNSIGNED_INT&&(V=i.RGB32UI),D===i.BYTE&&(V=i.RGB8I),D===i.SHORT&&(V=i.RGB16I),D===i.INT&&(V=i.RGB32I)),_===i.RGBA_INTEGER&&(D===i.UNSIGNED_BYTE&&(V=i.RGBA8UI),D===i.UNSIGNED_SHORT&&(V=i.RGBA16UI),D===i.UNSIGNED_INT&&(V=i.RGBA32UI),D===i.BYTE&&(V=i.RGBA8I),D===i.SHORT&&(V=i.RGBA16I),D===i.INT&&(V=i.RGBA32I)),_===i.RGB&&D===i.UNSIGNED_INT_5_9_9_9_REV&&(V=i.RGB9_E5),_===i.RGBA){let ft=O?qr:qt.getTransfer(j);D===i.FLOAT&&(V=i.RGBA32F),D===i.HALF_FLOAT&&(V=i.RGBA16F),D===i.UNSIGNED_BYTE&&(V=ft===jt?i.SRGB8_ALPHA8:i.RGBA8),D===i.UNSIGNED_SHORT_4_4_4_4&&(V=i.RGBA4),D===i.UNSIGNED_SHORT_5_5_5_1&&(V=i.RGB5_A1)}return(V===i.R16F||V===i.R32F||V===i.RG16F||V===i.RG32F||V===i.RGBA16F||V===i.RGBA32F)&&t.get("EXT_color_buffer_float"),V}function y(S,_){let D;return S?_===null||_===ei||_===Bi?D=i.DEPTH24_STENCIL8:_===_n?D=i.DEPTH32F_STENCIL8:_===ds&&(D=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===ei||_===Bi?D=i.DEPTH_COMPONENT24:_===_n?D=i.DEPTH_COMPONENT32F:_===ds&&(D=i.DEPTH_COMPONENT16),D}function B(S,_){return m(S)===!0||S.isFramebufferTexture&&S.minFilter!==$e&&S.minFilter!==je?Math.log2(Math.max(_.width,_.height))+1:S.mipmaps!==void 0&&S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?_.mipmaps.length:1}function R(S){let _=S.target;_.removeEventListener("dispose",R),F(_),_.isVideoTexture&&h.delete(_)}function I(S){let _=S.target;_.removeEventListener("dispose",I),M(_)}function F(S){let _=n.get(S);if(_.__webglInit===void 0)return;let D=S.source,j=d.get(D);if(j){let O=j[_.__cacheKey];O.usedTimes--,O.usedTimes===0&&E(S),Object.keys(j).length===0&&d.delete(D)}n.remove(S)}function E(S){let _=n.get(S);i.deleteTexture(_.__webglTexture);let D=S.source,j=d.get(D);delete j[_.__cacheKey],o.memory.textures--}function M(S){let _=n.get(S);if(S.depthTexture&&(S.depthTexture.dispose(),n.remove(S.depthTexture)),S.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(_.__webglFramebuffer[j]))for(let O=0;O<_.__webglFramebuffer[j].length;O++)i.deleteFramebuffer(_.__webglFramebuffer[j][O]);else i.deleteFramebuffer(_.__webglFramebuffer[j]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[j])}else{if(Array.isArray(_.__webglFramebuffer))for(let j=0;j<_.__webglFramebuffer.length;j++)i.deleteFramebuffer(_.__webglFramebuffer[j]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let j=0;j<_.__webglColorRenderbuffer.length;j++)_.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[j]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let D=S.textures;for(let j=0,O=D.length;j<O;j++){let V=n.get(D[j]);V.__webglTexture&&(i.deleteTexture(V.__webglTexture),o.memory.textures--),n.remove(D[j])}n.remove(S)}let C=0;function et(){C=0}function W(){let S=C;return S>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+S+" texture units while this GPU supports only "+s.maxTextures),C+=1,S}function Q(S){let _=[];return _.push(S.wrapS),_.push(S.wrapT),_.push(S.wrapR||0),_.push(S.magFilter),_.push(S.minFilter),_.push(S.anisotropy),_.push(S.internalFormat),_.push(S.format),_.push(S.type),_.push(S.generateMipmaps),_.push(S.premultiplyAlpha),_.push(S.flipY),_.push(S.unpackAlignment),_.push(S.colorSpace),_.join()}function st(S,_){let D=n.get(S);if(S.isVideoTexture&&ct(S),S.isRenderTargetTexture===!1&&S.version>0&&D.__version!==S.version){let j=S.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{tt(D,S,_);return}}e.bindTexture(i.TEXTURE_2D,D.__webglTexture,i.TEXTURE0+_)}function Y(S,_){let D=n.get(S);if(S.version>0&&D.__version!==S.version){tt(D,S,_);return}e.bindTexture(i.TEXTURE_2D_ARRAY,D.__webglTexture,i.TEXTURE0+_)}function ut(S,_){let D=n.get(S);if(S.version>0&&D.__version!==S.version){tt(D,S,_);return}e.bindTexture(i.TEXTURE_3D,D.__webglTexture,i.TEXTURE0+_)}function Z(S,_){let D=n.get(S);if(S.version>0&&D.__version!==S.version){pt(D,S,_);return}e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+_)}let vt={[J1]:i.REPEAT,[jn]:i.CLAMP_TO_EDGE,[$1]:i.MIRRORED_REPEAT},yt={[$e]:i.NEAREST,[ul]:i.NEAREST_MIPMAP_NEAREST,[Ts]:i.NEAREST_MIPMAP_LINEAR,[je]:i.LINEAR,[s1]:i.LINEAR_MIPMAP_NEAREST,[ti]:i.LINEAR_MIPMAP_LINEAR},At={[ml]:i.NEVER,[Ml]:i.ALWAYS,[gl]:i.LESS,[oc]:i.LEQUAL,[_l]:i.EQUAL,[yl]:i.GEQUAL,[xl]:i.GREATER,[vl]:i.NOTEQUAL};function Ot(S,_){if(_.type===_n&&t.has("OES_texture_float_linear")===!1&&(_.magFilter===je||_.magFilter===s1||_.magFilter===Ts||_.magFilter===ti||_.minFilter===je||_.minFilter===s1||_.minFilter===Ts||_.minFilter===ti)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(S,i.TEXTURE_WRAP_S,vt[_.wrapS]),i.texParameteri(S,i.TEXTURE_WRAP_T,vt[_.wrapT]),(S===i.TEXTURE_3D||S===i.TEXTURE_2D_ARRAY)&&i.texParameteri(S,i.TEXTURE_WRAP_R,vt[_.wrapR]),i.texParameteri(S,i.TEXTURE_MAG_FILTER,yt[_.magFilter]),i.texParameteri(S,i.TEXTURE_MIN_FILTER,yt[_.minFilter]),_.compareFunction&&(i.texParameteri(S,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(S,i.TEXTURE_COMPARE_FUNC,At[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===$e||_.minFilter!==Ts&&_.minFilter!==ti||_.type===_n&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let D=t.get("EXT_texture_filter_anisotropic");i.texParameterf(S,D.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function Yt(S,_){let D=!1;S.__webglInit===void 0&&(S.__webglInit=!0,_.addEventListener("dispose",R));let j=_.source,O=d.get(j);O===void 0&&(O={},d.set(j,O));let V=Q(_);if(V!==S.__cacheKey){O[V]===void 0&&(O[V]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,D=!0),O[V].usedTimes++;let ft=O[S.__cacheKey];ft!==void 0&&(O[S.__cacheKey].usedTimes--,ft.usedTimes===0&&E(_)),S.__cacheKey=V,S.__webglTexture=O[V].texture}return D}function tt(S,_,D){let j=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(j=i.TEXTURE_3D);let O=Yt(S,_),V=_.source;e.bindTexture(j,S.__webglTexture,i.TEXTURE0+D);let ft=n.get(V);if(V.version!==ft.__version||O===!0){e.activeTexture(i.TEXTURE0+D);let rt=qt.getPrimaries(qt.workingColorSpace),ot=_.colorSpace===Dn?null:qt.getPrimaries(_.colorSpace),Ct=_.colorSpace===Dn||rt===ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);let nt=x(_.image,!1,s.maxTextureSize);nt=Tt(_,nt);let ht=r.convert(_.format,_.colorSpace),Lt=r.convert(_.type),Nt=w(_.internalFormat,ht,Lt,_.colorSpace,_.isVideoTexture);Ot(j,_);let Mt,zt=_.mipmaps,Ft=_.isVideoTexture!==!0,Xt=ft.__version===void 0||O===!0,P=V.dataReady,_t=B(_,nt);if(_.isDepthTexture)Nt=y(_.format===zi,_.type),Xt&&(Ft?e.texStorage2D(i.TEXTURE_2D,1,Nt,nt.width,nt.height):e.texImage2D(i.TEXTURE_2D,0,Nt,nt.width,nt.height,0,ht,Lt,null));else if(_.isDataTexture)if(zt.length>0){Ft&&Xt&&e.texStorage2D(i.TEXTURE_2D,_t,Nt,zt[0].width,zt[0].height);for(let $=0,it=zt.length;$<it;$++)Mt=zt[$],Ft?P&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,Mt.width,Mt.height,ht,Lt,Mt.data):e.texImage2D(i.TEXTURE_2D,$,Nt,Mt.width,Mt.height,0,ht,Lt,Mt.data);_.generateMipmaps=!1}else Ft?(Xt&&e.texStorage2D(i.TEXTURE_2D,_t,Nt,nt.width,nt.height),P&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,nt.width,nt.height,ht,Lt,nt.data)):e.texImage2D(i.TEXTURE_2D,0,Nt,nt.width,nt.height,0,ht,Lt,nt.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){Ft&&Xt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,_t,Nt,zt[0].width,zt[0].height,nt.depth);for(let $=0,it=zt.length;$<it;$++)if(Mt=zt[$],_.format!==Je)if(ht!==null)if(Ft){if(P)if(_.layerUpdates.size>0){let St=L2(Mt.width,Mt.height,_.format,_.type);for(let wt of _.layerUpdates){let Vt=Mt.data.subarray(wt*St/Mt.data.BYTES_PER_ELEMENT,(wt+1)*St/Mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,wt,Mt.width,Mt.height,1,ht,Vt)}_.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,Mt.width,Mt.height,nt.depth,ht,Mt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,$,Nt,Mt.width,Mt.height,nt.depth,0,Mt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ft?P&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,Mt.width,Mt.height,nt.depth,ht,Lt,Mt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,$,Nt,Mt.width,Mt.height,nt.depth,0,ht,Lt,Mt.data)}else{Ft&&Xt&&e.texStorage2D(i.TEXTURE_2D,_t,Nt,zt[0].width,zt[0].height);for(let $=0,it=zt.length;$<it;$++)Mt=zt[$],_.format!==Je?ht!==null?Ft?P&&e.compressedTexSubImage2D(i.TEXTURE_2D,$,0,0,Mt.width,Mt.height,ht,Mt.data):e.compressedTexImage2D(i.TEXTURE_2D,$,Nt,Mt.width,Mt.height,0,Mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ft?P&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,Mt.width,Mt.height,ht,Lt,Mt.data):e.texImage2D(i.TEXTURE_2D,$,Nt,Mt.width,Mt.height,0,ht,Lt,Mt.data)}else if(_.isDataArrayTexture)if(Ft){if(Xt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,_t,Nt,nt.width,nt.height,nt.depth),P)if(_.layerUpdates.size>0){let $=L2(nt.width,nt.height,_.format,_.type);for(let it of _.layerUpdates){let St=nt.data.subarray(it*$/nt.data.BYTES_PER_ELEMENT,(it+1)*$/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,it,nt.width,nt.height,1,ht,Lt,St)}_.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,ht,Lt,nt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Nt,nt.width,nt.height,nt.depth,0,ht,Lt,nt.data);else if(_.isData3DTexture)Ft?(Xt&&e.texStorage3D(i.TEXTURE_3D,_t,Nt,nt.width,nt.height,nt.depth),P&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,ht,Lt,nt.data)):e.texImage3D(i.TEXTURE_3D,0,Nt,nt.width,nt.height,nt.depth,0,ht,Lt,nt.data);else if(_.isFramebufferTexture){if(Xt)if(Ft)e.texStorage2D(i.TEXTURE_2D,_t,Nt,nt.width,nt.height);else{let $=nt.width,it=nt.height;for(let St=0;St<_t;St++)e.texImage2D(i.TEXTURE_2D,St,Nt,$,it,0,ht,Lt,null),$>>=1,it>>=1}}else if(zt.length>0){if(Ft&&Xt){let $=dt(zt[0]);e.texStorage2D(i.TEXTURE_2D,_t,Nt,$.width,$.height)}for(let $=0,it=zt.length;$<it;$++)Mt=zt[$],Ft?P&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,ht,Lt,Mt):e.texImage2D(i.TEXTURE_2D,$,Nt,ht,Lt,Mt);_.generateMipmaps=!1}else if(Ft){if(Xt){let $=dt(nt);e.texStorage2D(i.TEXTURE_2D,_t,Nt,$.width,$.height)}P&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ht,Lt,nt)}else e.texImage2D(i.TEXTURE_2D,0,Nt,ht,Lt,nt);m(_)&&f(j),ft.__version=V.version,_.onUpdate&&_.onUpdate(_)}S.__version=_.version}function pt(S,_,D){if(_.image.length!==6)return;let j=Yt(S,_),O=_.source;e.bindTexture(i.TEXTURE_CUBE_MAP,S.__webglTexture,i.TEXTURE0+D);let V=n.get(O);if(O.version!==V.__version||j===!0){e.activeTexture(i.TEXTURE0+D);let ft=qt.getPrimaries(qt.workingColorSpace),rt=_.colorSpace===Dn?null:qt.getPrimaries(_.colorSpace),ot=_.colorSpace===Dn||ft===rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ot);let Ct=_.isCompressedTexture||_.image[0].isCompressedTexture,nt=_.image[0]&&_.image[0].isDataTexture,ht=[];for(let it=0;it<6;it++)!Ct&&!nt?ht[it]=x(_.image[it],!0,s.maxCubemapSize):ht[it]=nt?_.image[it].image:_.image[it],ht[it]=Tt(_,ht[it]);let Lt=ht[0],Nt=r.convert(_.format,_.colorSpace),Mt=r.convert(_.type),zt=w(_.internalFormat,Nt,Mt,_.colorSpace),Ft=_.isVideoTexture!==!0,Xt=V.__version===void 0||j===!0,P=O.dataReady,_t=B(_,Lt);Ot(i.TEXTURE_CUBE_MAP,_);let $;if(Ct){Ft&&Xt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,_t,zt,Lt.width,Lt.height);for(let it=0;it<6;it++){$=ht[it].mipmaps;for(let St=0;St<$.length;St++){let wt=$[St];_.format!==Je?Nt!==null?Ft?P&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,St,0,0,wt.width,wt.height,Nt,wt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,St,zt,wt.width,wt.height,0,wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ft?P&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,St,0,0,wt.width,wt.height,Nt,Mt,wt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,St,zt,wt.width,wt.height,0,Nt,Mt,wt.data)}}}else{if($=_.mipmaps,Ft&&Xt){$.length>0&&_t++;let it=dt(ht[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,_t,zt,it.width,it.height)}for(let it=0;it<6;it++)if(nt){Ft?P&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,ht[it].width,ht[it].height,Nt,Mt,ht[it].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,zt,ht[it].width,ht[it].height,0,Nt,Mt,ht[it].data);for(let St=0;St<$.length;St++){let Vt=$[St].image[it].image;Ft?P&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,St+1,0,0,Vt.width,Vt.height,Nt,Mt,Vt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,St+1,zt,Vt.width,Vt.height,0,Nt,Mt,Vt.data)}}else{Ft?P&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,Nt,Mt,ht[it]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,zt,Nt,Mt,ht[it]);for(let St=0;St<$.length;St++){let wt=$[St];Ft?P&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,St+1,0,0,Nt,Mt,wt.image[it]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,St+1,zt,Nt,Mt,wt.image[it])}}}m(_)&&f(i.TEXTURE_CUBE_MAP),V.__version=O.version,_.onUpdate&&_.onUpdate(_)}S.__version=_.version}function bt(S,_,D,j,O,V){let ft=r.convert(D.format,D.colorSpace),rt=r.convert(D.type),ot=w(D.internalFormat,ft,rt,D.colorSpace),Ct=n.get(_),nt=n.get(D);if(nt.__renderTarget=_,!Ct.__hasExternalTextures){let ht=Math.max(1,_.width>>V),Lt=Math.max(1,_.height>>V);O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?e.texImage3D(O,V,ot,ht,Lt,_.depth,0,ft,rt,null):e.texImage2D(O,V,ot,ht,Lt,0,ft,rt,null)}e.bindFramebuffer(i.FRAMEBUFFER,S),J(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,O,nt.__webglTexture,0,K(_)):(O===i.TEXTURE_2D||O>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&O<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,O,nt.__webglTexture,V),e.bindFramebuffer(i.FRAMEBUFFER,null)}function lt(S,_,D){if(i.bindRenderbuffer(i.RENDERBUFFER,S),_.depthBuffer){let j=_.depthTexture,O=j&&j.isDepthTexture?j.type:null,V=y(_.stencilBuffer,O),ft=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=K(_);J(_)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,rt,V,_.width,_.height):D?i.renderbufferStorageMultisample(i.RENDERBUFFER,rt,V,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,V,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,S)}else{let j=_.textures;for(let O=0;O<j.length;O++){let V=j[O],ft=r.convert(V.format,V.colorSpace),rt=r.convert(V.type),ot=w(V.internalFormat,ft,rt,V.colorSpace),Ct=K(_);D&&J(_)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ct,ot,_.width,_.height):J(_)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ct,ot,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,ot,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ut(S,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,S),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let j=n.get(_.depthTexture);j.__renderTarget=_,(!j.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),st(_.depthTexture,0);let O=j.__webglTexture,V=K(_);if(_.depthTexture.format===Li)J(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,O,0,V):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,O,0);else if(_.depthTexture.format===zi)J(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,O,0,V):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,O,0);else throw new Error("Unknown depthTexture format")}function z(S){let _=n.get(S),D=S.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==S.depthTexture){let j=S.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),j){let O=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,j.removeEventListener("dispose",O)};j.addEventListener("dispose",O),_.__depthDisposeCallback=O}_.__boundDepthTexture=j}if(S.depthTexture&&!_.__autoAllocateDepthBuffer){if(D)throw new Error("target.depthTexture not supported in Cube render targets");Ut(_.__webglFramebuffer,S)}else if(D){_.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[j]),_.__webglDepthbuffer[j]===void 0)_.__webglDepthbuffer[j]=i.createRenderbuffer(),lt(_.__webglDepthbuffer[j],S,!1);else{let O=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,V=_.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,V),i.framebufferRenderbuffer(i.FRAMEBUFFER,O,i.RENDERBUFFER,V)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),lt(_.__webglDepthbuffer,S,!1);else{let j=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,O=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,O),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,O)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function q(S,_,D){let j=n.get(S);_!==void 0&&bt(j.__webglFramebuffer,S,S.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),D!==void 0&&z(S)}function X(S){let _=S.texture,D=n.get(S),j=n.get(_);S.addEventListener("dispose",I);let O=S.textures,V=S.isWebGLCubeRenderTarget===!0,ft=O.length>1;if(ft||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=_.version,o.memory.textures++),V){D.__webglFramebuffer=[];for(let rt=0;rt<6;rt++)if(_.mipmaps&&_.mipmaps.length>0){D.__webglFramebuffer[rt]=[];for(let ot=0;ot<_.mipmaps.length;ot++)D.__webglFramebuffer[rt][ot]=i.createFramebuffer()}else D.__webglFramebuffer[rt]=i.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){D.__webglFramebuffer=[];for(let rt=0;rt<_.mipmaps.length;rt++)D.__webglFramebuffer[rt]=i.createFramebuffer()}else D.__webglFramebuffer=i.createFramebuffer();if(ft)for(let rt=0,ot=O.length;rt<ot;rt++){let Ct=n.get(O[rt]);Ct.__webglTexture===void 0&&(Ct.__webglTexture=i.createTexture(),o.memory.textures++)}if(S.samples>0&&J(S)===!1){D.__webglMultisampledFramebuffer=i.createFramebuffer(),D.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,D.__webglMultisampledFramebuffer);for(let rt=0;rt<O.length;rt++){let ot=O[rt];D.__webglColorRenderbuffer[rt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,D.__webglColorRenderbuffer[rt]);let Ct=r.convert(ot.format,ot.colorSpace),nt=r.convert(ot.type),ht=w(ot.internalFormat,Ct,nt,ot.colorSpace,S.isXRRenderTarget===!0),Lt=K(S);i.renderbufferStorageMultisample(i.RENDERBUFFER,Lt,ht,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.RENDERBUFFER,D.__webglColorRenderbuffer[rt])}i.bindRenderbuffer(i.RENDERBUFFER,null),S.depthBuffer&&(D.__webglDepthRenderbuffer=i.createRenderbuffer(),lt(D.__webglDepthRenderbuffer,S,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(V){e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),Ot(i.TEXTURE_CUBE_MAP,_);for(let rt=0;rt<6;rt++)if(_.mipmaps&&_.mipmaps.length>0)for(let ot=0;ot<_.mipmaps.length;ot++)bt(D.__webglFramebuffer[rt][ot],S,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,ot);else bt(D.__webglFramebuffer[rt],S,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0);m(_)&&f(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(ft){for(let rt=0,ot=O.length;rt<ot;rt++){let Ct=O[rt],nt=n.get(Ct);e.bindTexture(i.TEXTURE_2D,nt.__webglTexture),Ot(i.TEXTURE_2D,Ct),bt(D.__webglFramebuffer,S,Ct,i.COLOR_ATTACHMENT0+rt,i.TEXTURE_2D,0),m(Ct)&&f(i.TEXTURE_2D)}e.unbindTexture()}else{let rt=i.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(rt=S.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(rt,j.__webglTexture),Ot(rt,_),_.mipmaps&&_.mipmaps.length>0)for(let ot=0;ot<_.mipmaps.length;ot++)bt(D.__webglFramebuffer[ot],S,_,i.COLOR_ATTACHMENT0,rt,ot);else bt(D.__webglFramebuffer,S,_,i.COLOR_ATTACHMENT0,rt,0);m(_)&&f(rt),e.unbindTexture()}S.depthBuffer&&z(S)}function L(S){let _=S.textures;for(let D=0,j=_.length;D<j;D++){let O=_[D];if(m(O)){let V=A(S),ft=n.get(O).__webglTexture;e.bindTexture(V,ft),f(V),e.unbindTexture()}}}let k=[],b=[];function at(S){if(S.samples>0){if(J(S)===!1){let _=S.textures,D=S.width,j=S.height,O=i.COLOR_BUFFER_BIT,V=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=n.get(S),rt=_.length>1;if(rt)for(let ot=0;ot<_.length;ot++)e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ft.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglFramebuffer);for(let ot=0;ot<_.length;ot++){if(S.resolveDepthBuffer&&(S.depthBuffer&&(O|=i.DEPTH_BUFFER_BIT),S.stencilBuffer&&S.resolveStencilBuffer&&(O|=i.STENCIL_BUFFER_BIT)),rt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ft.__webglColorRenderbuffer[ot]);let Ct=n.get(_[ot]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ct,0)}i.blitFramebuffer(0,0,D,j,0,0,D,j,O,i.NEAREST),c===!0&&(k.length=0,b.length=0,k.push(i.COLOR_ATTACHMENT0+ot),S.depthBuffer&&S.resolveDepthBuffer===!1&&(k.push(V),b.push(V),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,b)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,k))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),rt)for(let ot=0;ot<_.length;ot++){e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,ft.__webglColorRenderbuffer[ot]);let Ct=n.get(_[ot]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.TEXTURE_2D,Ct,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglMultisampledFramebuffer)}else if(S.depthBuffer&&S.resolveDepthBuffer===!1&&c){let _=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function K(S){return Math.min(s.maxSamples,S.samples)}function J(S){let _=n.get(S);return S.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function ct(S){let _=o.render.frame;h.get(S)!==_&&(h.set(S,_),S.update())}function Tt(S,_){let D=S.colorSpace,j=S.format,O=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||D!==Xi&&D!==Dn&&(qt.getTransfer(D)===jt?(j!==Je||O!==yn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",D)),_}function dt(S){return typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement?(l.width=S.naturalWidth||S.width,l.height=S.naturalHeight||S.height):typeof VideoFrame<"u"&&S instanceof VideoFrame?(l.width=S.displayWidth,l.height=S.displayHeight):(l.width=S.width,l.height=S.height),l}this.allocateTextureUnit=W,this.resetTextureUnits=et,this.setTexture2D=st,this.setTexture2DArray=Y,this.setTexture3D=ut,this.setTextureCube=Z,this.rebindTextures=q,this.setupRenderTarget=X,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=at,this.setupDepthRenderbuffer=z,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=J}function Td(i,t){function e(n,s=Dn){let r,o=qt.getTransfer(s);if(n===yn)return i.UNSIGNED_BYTE;if(n===da)return i.UNSIGNED_SHORT_4_4_4_4;if(n===fa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===K2)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===J2)return i.BYTE;if(n===$2)return i.SHORT;if(n===ds)return i.UNSIGNED_SHORT;if(n===ua)return i.INT;if(n===ei)return i.UNSIGNED_INT;if(n===_n)return i.FLOAT;if(n===bs)return i.HALF_FLOAT;if(n===Q2)return i.ALPHA;if(n===j2)return i.RGB;if(n===Je)return i.RGBA;if(n===tc)return i.LUMINANCE;if(n===ec)return i.LUMINANCE_ALPHA;if(n===Li)return i.DEPTH_COMPONENT;if(n===zi)return i.DEPTH_STENCIL;if(n===nc)return i.RED;if(n===pa)return i.RED_INTEGER;if(n===ic)return i.RG;if(n===ma)return i.RG_INTEGER;if(n===ga)return i.RGBA_INTEGER;if(n===sr||n===rr||n===or||n===ar)if(o===jt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===sr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===rr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===sr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===rr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===or)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ar)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===K1||n===Q1||n===j1||n===to)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===K1)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Q1)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===j1)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===to)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===eo||n===no||n===io)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===eo||n===no)return o===jt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===io)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===so||n===ro||n===oo||n===ao||n===co||n===lo||n===ho||n===uo||n===fo||n===po||n===mo||n===go||n===_o||n===xo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===so)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ro)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===oo)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ao)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===co)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===lo)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ho)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===uo)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===fo)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===po)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===mo)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===go)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===_o)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===xo)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===cr||n===vo||n===yo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===cr)return o===jt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===vo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===yo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===sc||n===Mo||n===So||n===bo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===cr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Mo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===So)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===bo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Bi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var zo=class extends Ce{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Ii=class extends Ee{constructor(){super(),this.isGroup=!0,this.type="Group"}},Cd={type:"move"},ls=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ii,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ii,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new T,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new T),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ii,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new T,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new T),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),f=this._getHandJoint(l,x);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;l.inputState.pinching&&d>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Cd)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ii;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Rd=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Id=`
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

}`,Vo=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new Fe,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Le({vertexShader:Rd,fragmentShader:Id,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ue(new ki(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ko=class extends Vn{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,p=null,g=null,x=new Vo,m=e.getContextAttributes(),f=null,A=null,w=[],y=[],B=new gt,R=null,I=new Ce;I.viewport=new te;let F=new Ce;F.viewport=new te;let E=[I,F],M=new zo,C=null,et=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let pt=w[tt];return pt===void 0&&(pt=new ls,w[tt]=pt),pt.getTargetRaySpace()},this.getControllerGrip=function(tt){let pt=w[tt];return pt===void 0&&(pt=new ls,w[tt]=pt),pt.getGripSpace()},this.getHand=function(tt){let pt=w[tt];return pt===void 0&&(pt=new ls,w[tt]=pt),pt.getHandSpace()};function W(tt){let pt=y.indexOf(tt.inputSource);if(pt===-1)return;let bt=w[pt];bt!==void 0&&(bt.update(tt.inputSource,tt.frame,l||o),bt.dispatchEvent({type:tt.type,data:tt.inputSource}))}function Q(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",Q),s.removeEventListener("inputsourceschange",st);for(let tt=0;tt<w.length;tt++){let pt=y[tt];pt!==null&&(y[tt]=null,w[tt].disconnect(pt))}C=null,et=null,x.reset(),t.setRenderTarget(f),p=null,d=null,u=null,s=null,A=null,Yt.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(B.width,B.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){r=tt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){a=tt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(tt){l=tt},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(tt){if(s=tt,s!==null){if(f=t.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",Q),s.addEventListener("inputsourceschange",st),m.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(B),s.renderState.layers===void 0){let pt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,pt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),A=new Mn(p.framebufferWidth,p.framebufferHeight,{format:Je,type:yn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let pt=null,bt=null,lt=null;m.depth&&(lt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,pt=m.stencil?zi:Li,bt=m.stencil?Bi:ei);let Ut={colorFormat:e.RGBA8,depthFormat:lt,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(Ut),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),A=new Mn(d.textureWidth,d.textureHeight,{format:Je,type:yn,depthTexture:new br(d.textureWidth,d.textureHeight,bt,void 0,void 0,void 0,void 0,void 0,void 0,pt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Yt.setContext(s),Yt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function st(tt){for(let pt=0;pt<tt.removed.length;pt++){let bt=tt.removed[pt],lt=y.indexOf(bt);lt>=0&&(y[lt]=null,w[lt].disconnect(bt))}for(let pt=0;pt<tt.added.length;pt++){let bt=tt.added[pt],lt=y.indexOf(bt);if(lt===-1){for(let z=0;z<w.length;z++)if(z>=y.length){y.push(bt),lt=z;break}else if(y[z]===null){y[z]=bt,lt=z;break}if(lt===-1)break}let Ut=w[lt];Ut&&Ut.connect(bt)}}let Y=new T,ut=new T;function Z(tt,pt,bt){Y.setFromMatrixPosition(pt.matrixWorld),ut.setFromMatrixPosition(bt.matrixWorld);let lt=Y.distanceTo(ut),Ut=pt.projectionMatrix.elements,z=bt.projectionMatrix.elements,q=Ut[14]/(Ut[10]-1),X=Ut[14]/(Ut[10]+1),L=(Ut[9]+1)/Ut[5],k=(Ut[9]-1)/Ut[5],b=(Ut[8]-1)/Ut[0],at=(z[8]+1)/z[0],K=q*b,J=q*at,ct=lt/(-b+at),Tt=ct*-b;if(pt.matrixWorld.decompose(tt.position,tt.quaternion,tt.scale),tt.translateX(Tt),tt.translateZ(ct),tt.matrixWorld.compose(tt.position,tt.quaternion,tt.scale),tt.matrixWorldInverse.copy(tt.matrixWorld).invert(),Ut[10]===-1)tt.projectionMatrix.copy(pt.projectionMatrix),tt.projectionMatrixInverse.copy(pt.projectionMatrixInverse);else{let dt=q+ct,S=X+ct,_=K-Tt,D=J+(lt-Tt),j=L*X/S*dt,O=k*X/S*dt;tt.projectionMatrix.makePerspective(_,D,j,O,dt,S),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert()}}function vt(tt,pt){pt===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(pt.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(s===null)return;let pt=tt.near,bt=tt.far;x.texture!==null&&(x.depthNear>0&&(pt=x.depthNear),x.depthFar>0&&(bt=x.depthFar)),M.near=F.near=I.near=pt,M.far=F.far=I.far=bt,(C!==M.near||et!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),C=M.near,et=M.far),I.layers.mask=tt.layers.mask|2,F.layers.mask=tt.layers.mask|4,M.layers.mask=I.layers.mask|F.layers.mask;let lt=tt.parent,Ut=M.cameras;vt(M,lt);for(let z=0;z<Ut.length;z++)vt(Ut[z],lt);Ut.length===2?Z(M,I,F):M.projectionMatrix.copy(I.projectionMatrix),yt(tt,M,lt)};function yt(tt,pt,bt){bt===null?tt.matrix.copy(pt.matrixWorld):(tt.matrix.copy(bt.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(pt.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(pt.projectionMatrix),tt.projectionMatrixInverse.copy(pt.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=fs*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(tt){c=tt,d!==null&&(d.fixedFoveation=tt),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=tt)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let At=null;function Ot(tt,pt){if(h=pt.getViewerPose(l||o),g=pt,h!==null){let bt=h.views;p!==null&&(t.setRenderTargetFramebuffer(A,p.framebuffer),t.setRenderTarget(A));let lt=!1;bt.length!==M.cameras.length&&(M.cameras.length=0,lt=!0);for(let z=0;z<bt.length;z++){let q=bt[z],X=null;if(p!==null)X=p.getViewport(q);else{let k=u.getViewSubImage(d,q);X=k.viewport,z===0&&(t.setRenderTargetTextures(A,k.colorTexture,d.ignoreDepthValues?void 0:k.depthStencilTexture),t.setRenderTarget(A))}let L=E[z];L===void 0&&(L=new Ce,L.layers.enable(z),L.viewport=new te,E[z]=L),L.matrix.fromArray(q.transform.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale),L.projectionMatrix.fromArray(q.projectionMatrix),L.projectionMatrixInverse.copy(L.projectionMatrix).invert(),L.viewport.set(X.x,X.y,X.width,X.height),z===0&&(M.matrix.copy(L.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),lt===!0&&M.cameras.push(L)}let Ut=s.enabledFeatures;if(Ut&&Ut.includes("depth-sensing")){let z=u.getDepthInformation(bt[0]);z&&z.isValid&&z.texture&&x.init(t,z,s.renderState)}}for(let bt=0;bt<w.length;bt++){let lt=y[bt],Ut=w[bt];lt!==null&&Ut!==void 0&&Ut.update(lt,pt,l||o)}At&&At(tt,pt),pt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:pt}),g=null}let Yt=new uc;Yt.setAnimationLoop(Ot),this.setAnimationLoop=function(tt){At=tt},this.dispose=function(){}}},Jn=new sn,Pd=new ie;function Ld(i,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,hc(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,A,w,y){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,y)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),x(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?c(m,f,A,w):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===we&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===we&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let A=t.get(f),w=A.envMap,y=A.envMapRotation;w&&(m.envMap.value=w,Jn.copy(y),Jn.x*=-1,Jn.y*=-1,Jn.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Jn.y*=-1,Jn.z*=-1),m.envMapRotation.value.setFromMatrix4(Pd.makeRotationFromEuler(Jn)),m.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,A,w){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*A,m.scale.value=w*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,A){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===we&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=A.texture,m.transmissionSamplerSize.value.set(A.width,A.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function x(m,f){let A=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(A.matrixWorld),m.nearDistance.value=A.shadow.camera.near,m.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Dd(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(A,w){let y=w.program;n.uniformBlockBinding(A,y)}function l(A,w){let y=s[A.id];y===void 0&&(g(A),y=h(A),s[A.id]=y,A.addEventListener("dispose",m));let B=w.program;n.updateUBOMapping(A,B);let R=t.render.frame;r[A.id]!==R&&(d(A),r[A.id]=R)}function h(A){let w=u();A.__bindingPointIndex=w;let y=i.createBuffer(),B=A.__size,R=A.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,B,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,w,y),y}function u(){for(let A=0;A<a;A++)if(o.indexOf(A)===-1)return o.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(A){let w=s[A.id],y=A.uniforms,B=A.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let R=0,I=y.length;R<I;R++){let F=Array.isArray(y[R])?y[R]:[y[R]];for(let E=0,M=F.length;E<M;E++){let C=F[E];if(p(C,R,E,B)===!0){let et=C.__offset,W=Array.isArray(C.value)?C.value:[C.value],Q=0;for(let st=0;st<W.length;st++){let Y=W[st],ut=x(Y);typeof Y=="number"||typeof Y=="boolean"?(C.__data[0]=Y,i.bufferSubData(i.UNIFORM_BUFFER,et+Q,C.__data)):Y.isMatrix3?(C.__data[0]=Y.elements[0],C.__data[1]=Y.elements[1],C.__data[2]=Y.elements[2],C.__data[3]=0,C.__data[4]=Y.elements[3],C.__data[5]=Y.elements[4],C.__data[6]=Y.elements[5],C.__data[7]=0,C.__data[8]=Y.elements[6],C.__data[9]=Y.elements[7],C.__data[10]=Y.elements[8],C.__data[11]=0):(Y.toArray(C.__data,Q),Q+=ut.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,et,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(A,w,y,B){let R=A.value,I=w+"_"+y;if(B[I]===void 0)return typeof R=="number"||typeof R=="boolean"?B[I]=R:B[I]=R.clone(),!0;{let F=B[I];if(typeof R=="number"||typeof R=="boolean"){if(F!==R)return B[I]=R,!0}else if(F.equals(R)===!1)return F.copy(R),!0}return!1}function g(A){let w=A.uniforms,y=0,B=16;for(let I=0,F=w.length;I<F;I++){let E=Array.isArray(w[I])?w[I]:[w[I]];for(let M=0,C=E.length;M<C;M++){let et=E[M],W=Array.isArray(et.value)?et.value:[et.value];for(let Q=0,st=W.length;Q<st;Q++){let Y=W[Q],ut=x(Y),Z=y%B,vt=Z%ut.boundary,yt=Z+vt;y+=vt,yt!==0&&B-yt<ut.storage&&(y+=B-yt),et.__data=new Float32Array(ut.storage/Float32Array.BYTES_PER_ELEMENT),et.__offset=y,y+=ut.storage}}}let R=y%B;return R>0&&(y+=B-R),A.__size=y,A.__cache={},this}function x(A){let w={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(w.boundary=4,w.storage=4):A.isVector2?(w.boundary=8,w.storage=8):A.isVector3||A.isColor?(w.boundary=16,w.storage=12):A.isVector4?(w.boundary=16,w.storage=16):A.isMatrix3?(w.boundary=48,w.storage=48):A.isMatrix4?(w.boundary=64,w.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),w}function m(A){let w=A.target;w.removeEventListener("dispose",m);let y=o.indexOf(w.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function f(){for(let A in s)i.deleteBuffer(s[A]);o=[],s={},r={}}return{bind:c,update:l,dispose:f}}var wr=class{constructor(t={}){let{canvas:e=Bl(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,f=null,A=[],w=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Pe,this.toneMapping=On,this.toneMappingExposure=1;let y=this,B=!1,R=0,I=0,F=null,E=-1,M=null,C=new te,et=new te,W=null,Q=new Wt(0),st=0,Y=e.width,ut=e.height,Z=1,vt=null,yt=null,At=new te(0,0,Y,ut),Ot=new te(0,0,Y,ut),Yt=!1,tt=new ps,pt=!1,bt=!1,lt=new ie,Ut=new ie,z=new T,q=new te,X={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},L=!1;function k(){return F===null?Z:1}let b=n;function at(v,U){return e.getContext(v,U)}try{let v={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",it,!1),e.addEventListener("webglcontextrestored",St,!1),e.addEventListener("webglcontextcreationerror",wt,!1),b===null){let U="webgl2";if(b=at(U,v),b===null)throw at(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(v){throw console.error("THREE.WebGLRenderer: "+v.message),v}let K,J,ct,Tt,dt,S,_,D,j,O,V,ft,rt,ot,Ct,nt,ht,Lt,Nt,Mt,zt,Ft,Xt,P;function _t(){K=new Jh(b),K.init(),Ft=new Td(b,K),J=new Gh(b,K,t,Ft),ct=new wd(b,K),J.reverseDepthBuffer&&d&&ct.buffers.depth.setReversed(!0),Tt=new Qh(b),dt=new ud,S=new Ad(b,K,ct,dt,J,Ft,Tt),_=new Xh(y),D=new Zh(y),j=new r0(b),Xt=new kh(b,j),O=new $h(b,j,Tt,Xt),V=new tu(b,O,j,Tt),Nt=new jh(b,J,S),nt=new Wh(dt),ft=new hd(y,_,D,K,J,Xt,nt),rt=new Ld(y,dt),ot=new fd,Ct=new vd(K),Lt=new Vh(y,_,D,ct,V,p,c),ht=new Sd(y,V,J),P=new Dd(b,Tt,J,ct),Mt=new Hh(b,K,Tt),zt=new Kh(b,K,Tt),Tt.programs=ft.programs,y.capabilities=J,y.extensions=K,y.properties=dt,y.renderLists=ot,y.shadowMap=ht,y.state=ct,y.info=Tt}_t();let $=new ko(y,b);this.xr=$,this.getContext=function(){return b},this.getContextAttributes=function(){return b.getContextAttributes()},this.forceContextLoss=function(){let v=K.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=K.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(v){v!==void 0&&(Z=v,this.setSize(Y,ut,!1))},this.getSize=function(v){return v.set(Y,ut)},this.setSize=function(v,U,H=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=v,ut=U,e.width=Math.floor(v*Z),e.height=Math.floor(U*Z),H===!0&&(e.style.width=v+"px",e.style.height=U+"px"),this.setViewport(0,0,v,U)},this.getDrawingBufferSize=function(v){return v.set(Y*Z,ut*Z).floor()},this.setDrawingBufferSize=function(v,U,H){Y=v,ut=U,Z=H,e.width=Math.floor(v*H),e.height=Math.floor(U*H),this.setViewport(0,0,v,U)},this.getCurrentViewport=function(v){return v.copy(C)},this.getViewport=function(v){return v.copy(At)},this.setViewport=function(v,U,H,G){v.isVector4?At.set(v.x,v.y,v.z,v.w):At.set(v,U,H,G),ct.viewport(C.copy(At).multiplyScalar(Z).round())},this.getScissor=function(v){return v.copy(Ot)},this.setScissor=function(v,U,H,G){v.isVector4?Ot.set(v.x,v.y,v.z,v.w):Ot.set(v,U,H,G),ct.scissor(et.copy(Ot).multiplyScalar(Z).round())},this.getScissorTest=function(){return Yt},this.setScissorTest=function(v){ct.setScissorTest(Yt=v)},this.setOpaqueSort=function(v){vt=v},this.setTransparentSort=function(v){yt=v},this.getClearColor=function(v){return v.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor.apply(Lt,arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha.apply(Lt,arguments)},this.clear=function(v=!0,U=!0,H=!0){let G=0;if(v){let N=!1;if(F!==null){let mt=F.texture.format;N=mt===ga||mt===ma||mt===pa}if(N){let mt=F.texture.type,Et=mt===yn||mt===ei||mt===ds||mt===Bi||mt===da||mt===fa,Rt=Lt.getClearColor(),It=Lt.getClearAlpha(),Bt=Rt.r,kt=Rt.g,Pt=Rt.b;Et?(g[0]=Bt,g[1]=kt,g[2]=Pt,g[3]=It,b.clearBufferuiv(b.COLOR,0,g)):(x[0]=Bt,x[1]=kt,x[2]=Pt,x[3]=It,b.clearBufferiv(b.COLOR,0,x))}else G|=b.COLOR_BUFFER_BIT}U&&(G|=b.DEPTH_BUFFER_BIT),H&&(G|=b.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),b.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",it,!1),e.removeEventListener("webglcontextrestored",St,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),ot.dispose(),Ct.dispose(),dt.dispose(),_.dispose(),D.dispose(),V.dispose(),Xt.dispose(),P.dispose(),ft.dispose(),$.dispose(),$.removeEventListener("sessionstart",Aa),$.removeEventListener("sessionend",Ta),Gn.stop()};function it(v){v.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),B=!0}function St(){console.log("THREE.WebGLRenderer: Context Restored."),B=!1;let v=Tt.autoReset,U=ht.enabled,H=ht.autoUpdate,G=ht.needsUpdate,N=ht.type;_t(),Tt.autoReset=v,ht.enabled=U,ht.autoUpdate=H,ht.needsUpdate=G,ht.type=N}function wt(v){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function Vt(v){let U=v.target;U.removeEventListener("dispose",Vt),ce(U)}function ce(v){Me(v),dt.remove(v)}function Me(v){let U=dt.get(v).programs;U!==void 0&&(U.forEach(function(H){ft.releaseProgram(H)}),v.isShaderMaterial&&ft.releaseShaderCache(v))}this.renderBufferDirect=function(v,U,H,G,N,mt){U===null&&(U=X);let Et=N.isMesh&&N.matrixWorld.determinant()<0,Rt=Ac(v,U,H,G,N);ct.setMaterial(G,Et);let It=H.index,Bt=1;if(G.wireframe===!0){if(It=O.getWireframeAttribute(H),It===void 0)return;Bt=2}let kt=H.drawRange,Pt=H.attributes.position,Zt=kt.start*Bt,ne=(kt.start+kt.count)*Bt;mt!==null&&(Zt=Math.max(Zt,mt.start*Bt),ne=Math.min(ne,(mt.start+mt.count)*Bt)),It!==null?(Zt=Math.max(Zt,0),ne=Math.min(ne,It.count)):Pt!=null&&(Zt=Math.max(Zt,0),ne=Math.min(ne,Pt.count));let se=ne-Zt;if(se<0||se===1/0)return;Xt.setup(N,G,Rt,H,It);let Ie,Jt=Mt;if(It!==null&&(Ie=j.get(It),Jt=zt,Jt.setIndex(Ie)),N.isMesh)G.wireframe===!0?(ct.setLineWidth(G.wireframeLinewidth*k()),Jt.setMode(b.LINES)):Jt.setMode(b.TRIANGLES);else if(N.isLine){let Dt=G.linewidth;Dt===void 0&&(Dt=1),ct.setLineWidth(Dt*k()),N.isLineSegments?Jt.setMode(b.LINES):N.isLineLoop?Jt.setMode(b.LINE_LOOP):Jt.setMode(b.LINE_STRIP)}else N.isPoints?Jt.setMode(b.POINTS):N.isSprite&&Jt.setMode(b.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)Jt.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(K.get("WEBGL_multi_draw"))Jt.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{let Dt=N._multiDrawStarts,ln=N._multiDrawCounts,$t=N._multiDrawCount,We=It?j.get(It).bytesPerElement:1,hi=dt.get(G).currentProgram.getUniforms();for(let De=0;De<$t;De++)hi.setValue(b,"_gl_DrawID",De),Jt.render(Dt[De]/We,ln[De])}else if(N.isInstancedMesh)Jt.renderInstances(Zt,se,N.count);else if(H.isInstancedBufferGeometry){let Dt=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,ln=Math.min(H.instanceCount,Dt);Jt.renderInstances(Zt,se,ln)}else Jt.render(Zt,se)};function Kt(v,U,H){v.transparent===!0&&v.side===Ve&&v.forceSinglePass===!1?(v.side=we,v.needsUpdate=!0,As(v,U,H),v.side=zn,v.needsUpdate=!0,As(v,U,H),v.side=Ve):As(v,U,H)}this.compile=function(v,U,H=null){H===null&&(H=v),f=Ct.get(H),f.init(U),w.push(f),H.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(f.pushLight(N),N.castShadow&&f.pushShadow(N))}),v!==H&&v.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(f.pushLight(N),N.castShadow&&f.pushShadow(N))}),f.setupLights();let G=new Set;return v.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let mt=N.material;if(mt)if(Array.isArray(mt))for(let Et=0;Et<mt.length;Et++){let Rt=mt[Et];Kt(Rt,H,N),G.add(Rt)}else Kt(mt,H,N),G.add(mt)}),w.pop(),f=null,G},this.compileAsync=function(v,U,H=null){let G=this.compile(v,U,H);return new Promise(N=>{function mt(){if(G.forEach(function(Et){dt.get(Et).currentProgram.isReady()&&G.delete(Et)}),G.size===0){N(v);return}setTimeout(mt,10)}K.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let Ge=null;function cn(v){Ge&&Ge(v)}function Aa(){Gn.stop()}function Ta(){Gn.start()}let Gn=new uc;Gn.setAnimationLoop(cn),typeof self<"u"&&Gn.setContext(self),this.setAnimationLoop=function(v){Ge=v,$.setAnimationLoop(v),v===null?Gn.stop():Gn.start()},$.addEventListener("sessionstart",Aa),$.addEventListener("sessionend",Ta),this.render=function(v,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(U),U=$.getCamera()),v.isScene===!0&&v.onBeforeRender(y,v,U,F),f=Ct.get(v,w.length),f.init(U),w.push(f),Ut.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),tt.setFromProjectionMatrix(Ut),bt=this.localClippingEnabled,pt=nt.init(this.clippingPlanes,bt),m=ot.get(v,A.length),m.init(),A.push(m),$.enabled===!0&&$.isPresenting===!0){let mt=y.xr.getDepthSensingMesh();mt!==null&&n1(mt,U,-1/0,y.sortObjects)}n1(v,U,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(vt,yt),L=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,L&&Lt.addToRenderList(m,v),this.info.render.frame++,pt===!0&&nt.beginShadows();let H=f.state.shadowsArray;ht.render(H,v,U),pt===!0&&nt.endShadows(),this.info.autoReset===!0&&this.info.reset();let G=m.opaque,N=m.transmissive;if(f.setupLights(),U.isArrayCamera){let mt=U.cameras;if(N.length>0)for(let Et=0,Rt=mt.length;Et<Rt;Et++){let It=mt[Et];Ra(G,N,v,It)}L&&Lt.render(v);for(let Et=0,Rt=mt.length;Et<Rt;Et++){let It=mt[Et];Ca(m,v,It,It.viewport)}}else N.length>0&&Ra(G,N,v,U),L&&Lt.render(v),Ca(m,v,U);F!==null&&(S.updateMultisampleRenderTarget(F),S.updateRenderTargetMipmap(F)),v.isScene===!0&&v.onAfterRender(y,v,U),Xt.resetDefaultState(),E=-1,M=null,w.pop(),w.length>0?(f=w[w.length-1],pt===!0&&nt.setGlobalState(y.clippingPlanes,f.state.camera)):f=null,A.pop(),A.length>0?m=A[A.length-1]:m=null};function n1(v,U,H,G){if(v.visible===!1)return;if(v.layers.test(U.layers)){if(v.isGroup)H=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(U);else if(v.isLight)f.pushLight(v),v.castShadow&&f.pushShadow(v);else if(v.isSprite){if(!v.frustumCulled||tt.intersectsSprite(v)){G&&q.setFromMatrixPosition(v.matrixWorld).applyMatrix4(Ut);let Et=V.update(v),Rt=v.material;Rt.visible&&m.push(v,Et,Rt,H,q.z,null)}}else if((v.isMesh||v.isLine||v.isPoints)&&(!v.frustumCulled||tt.intersectsObject(v))){let Et=V.update(v),Rt=v.material;if(G&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),q.copy(v.boundingSphere.center)):(Et.boundingSphere===null&&Et.computeBoundingSphere(),q.copy(Et.boundingSphere.center)),q.applyMatrix4(v.matrixWorld).applyMatrix4(Ut)),Array.isArray(Rt)){let It=Et.groups;for(let Bt=0,kt=It.length;Bt<kt;Bt++){let Pt=It[Bt],Zt=Rt[Pt.materialIndex];Zt&&Zt.visible&&m.push(v,Et,Zt,H,q.z,Pt)}}else Rt.visible&&m.push(v,Et,Rt,H,q.z,null)}}let mt=v.children;for(let Et=0,Rt=mt.length;Et<Rt;Et++)n1(mt[Et],U,H,G)}function Ca(v,U,H,G){let N=v.opaque,mt=v.transmissive,Et=v.transparent;f.setupLightsView(H),pt===!0&&nt.setGlobalState(y.clippingPlanes,H),G&&ct.viewport(C.copy(G)),N.length>0&&Es(N,U,H),mt.length>0&&Es(mt,U,H),Et.length>0&&Es(Et,U,H),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function Ra(v,U,H,G){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[G.id]===void 0&&(f.state.transmissionRenderTarget[G.id]=new Mn(1,1,{generateMipmaps:!0,type:K.has("EXT_color_buffer_half_float")||K.has("EXT_color_buffer_float")?bs:yn,minFilter:ti,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:qt.workingColorSpace}));let mt=f.state.transmissionRenderTarget[G.id],Et=G.viewport||C;mt.setSize(Et.z,Et.w);let Rt=y.getRenderTarget();y.setRenderTarget(mt),y.getClearColor(Q),st=y.getClearAlpha(),st<1&&y.setClearColor(16777215,.5),y.clear(),L&&Lt.render(H);let It=y.toneMapping;y.toneMapping=On;let Bt=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),f.setupLightsView(G),pt===!0&&nt.setGlobalState(y.clippingPlanes,G),Es(v,H,G),S.updateMultisampleRenderTarget(mt),S.updateRenderTargetMipmap(mt),K.has("WEBGL_multisampled_render_to_texture")===!1){let kt=!1;for(let Pt=0,Zt=U.length;Pt<Zt;Pt++){let ne=U[Pt],se=ne.object,Ie=ne.geometry,Jt=ne.material,Dt=ne.group;if(Jt.side===Ve&&se.layers.test(G.layers)){let ln=Jt.side;Jt.side=we,Jt.needsUpdate=!0,Ia(se,H,G,Ie,Jt,Dt),Jt.side=ln,Jt.needsUpdate=!0,kt=!0}}kt===!0&&(S.updateMultisampleRenderTarget(mt),S.updateRenderTargetMipmap(mt))}y.setRenderTarget(Rt),y.setClearColor(Q,st),Bt!==void 0&&(G.viewport=Bt),y.toneMapping=It}function Es(v,U,H){let G=U.isScene===!0?U.overrideMaterial:null;for(let N=0,mt=v.length;N<mt;N++){let Et=v[N],Rt=Et.object,It=Et.geometry,Bt=G===null?Et.material:G,kt=Et.group;Rt.layers.test(H.layers)&&Ia(Rt,U,H,It,Bt,kt)}}function Ia(v,U,H,G,N,mt){v.onBeforeRender(y,U,H,G,N,mt),v.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),N.onBeforeRender(y,U,H,G,v,mt),N.transparent===!0&&N.side===Ve&&N.forceSinglePass===!1?(N.side=we,N.needsUpdate=!0,y.renderBufferDirect(H,U,G,N,v,mt),N.side=zn,N.needsUpdate=!0,y.renderBufferDirect(H,U,G,N,v,mt),N.side=Ve):y.renderBufferDirect(H,U,G,N,v,mt),v.onAfterRender(y,U,H,G,N,mt)}function As(v,U,H){U.isScene!==!0&&(U=X);let G=dt.get(v),N=f.state.lights,mt=f.state.shadowsArray,Et=N.state.version,Rt=ft.getParameters(v,N.state,mt,U,H),It=ft.getProgramCacheKey(Rt),Bt=G.programs;G.environment=v.isMeshStandardMaterial?U.environment:null,G.fog=U.fog,G.envMap=(v.isMeshStandardMaterial?D:_).get(v.envMap||G.environment),G.envMapRotation=G.environment!==null&&v.envMap===null?U.environmentRotation:v.envMapRotation,Bt===void 0&&(v.addEventListener("dispose",Vt),Bt=new Map,G.programs=Bt);let kt=Bt.get(It);if(kt!==void 0){if(G.currentProgram===kt&&G.lightsStateVersion===Et)return La(v,Rt),kt}else Rt.uniforms=ft.getUniforms(v),v.onBeforeCompile(Rt,y),kt=ft.acquireProgram(Rt,It),Bt.set(It,kt),G.uniforms=Rt.uniforms;let Pt=G.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(Pt.clippingPlanes=nt.uniform),La(v,Rt),G.needsLights=Cc(v),G.lightsStateVersion=Et,G.needsLights&&(Pt.ambientLightColor.value=N.state.ambient,Pt.lightProbe.value=N.state.probe,Pt.directionalLights.value=N.state.directional,Pt.directionalLightShadows.value=N.state.directionalShadow,Pt.spotLights.value=N.state.spot,Pt.spotLightShadows.value=N.state.spotShadow,Pt.rectAreaLights.value=N.state.rectArea,Pt.ltc_1.value=N.state.rectAreaLTC1,Pt.ltc_2.value=N.state.rectAreaLTC2,Pt.pointLights.value=N.state.point,Pt.pointLightShadows.value=N.state.pointShadow,Pt.hemisphereLights.value=N.state.hemi,Pt.directionalShadowMap.value=N.state.directionalShadowMap,Pt.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Pt.spotShadowMap.value=N.state.spotShadowMap,Pt.spotLightMatrix.value=N.state.spotLightMatrix,Pt.spotLightMap.value=N.state.spotLightMap,Pt.pointShadowMap.value=N.state.pointShadowMap,Pt.pointShadowMatrix.value=N.state.pointShadowMatrix),G.currentProgram=kt,G.uniformsList=null,kt}function Pa(v){if(v.uniformsList===null){let U=v.currentProgram.getUniforms();v.uniformsList=Ui.seqWithValue(U.seq,v.uniforms)}return v.uniformsList}function La(v,U){let H=dt.get(v);H.outputColorSpace=U.outputColorSpace,H.batching=U.batching,H.batchingColor=U.batchingColor,H.instancing=U.instancing,H.instancingColor=U.instancingColor,H.instancingMorph=U.instancingMorph,H.skinning=U.skinning,H.morphTargets=U.morphTargets,H.morphNormals=U.morphNormals,H.morphColors=U.morphColors,H.morphTargetsCount=U.morphTargetsCount,H.numClippingPlanes=U.numClippingPlanes,H.numIntersection=U.numClipIntersection,H.vertexAlphas=U.vertexAlphas,H.vertexTangents=U.vertexTangents,H.toneMapping=U.toneMapping}function Ac(v,U,H,G,N){U.isScene!==!0&&(U=X),S.resetTextureUnits();let mt=U.fog,Et=G.isMeshStandardMaterial?U.environment:null,Rt=F===null?y.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:Xi,It=(G.isMeshStandardMaterial?D:_).get(G.envMap||Et),Bt=G.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,kt=!!H.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Pt=!!H.morphAttributes.position,Zt=!!H.morphAttributes.normal,ne=!!H.morphAttributes.color,se=On;G.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(se=y.toneMapping);let Ie=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Jt=Ie!==void 0?Ie.length:0,Dt=dt.get(G),ln=f.state.lights;if(pt===!0&&(bt===!0||v!==M)){let Be=v===M&&G.id===E;nt.setState(G,v,Be)}let $t=!1;G.version===Dt.__version?(Dt.needsLights&&Dt.lightsStateVersion!==ln.state.version||Dt.outputColorSpace!==Rt||N.isBatchedMesh&&Dt.batching===!1||!N.isBatchedMesh&&Dt.batching===!0||N.isBatchedMesh&&Dt.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Dt.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Dt.instancing===!1||!N.isInstancedMesh&&Dt.instancing===!0||N.isSkinnedMesh&&Dt.skinning===!1||!N.isSkinnedMesh&&Dt.skinning===!0||N.isInstancedMesh&&Dt.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Dt.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Dt.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Dt.instancingMorph===!1&&N.morphTexture!==null||Dt.envMap!==It||G.fog===!0&&Dt.fog!==mt||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==nt.numPlanes||Dt.numIntersection!==nt.numIntersection)||Dt.vertexAlphas!==Bt||Dt.vertexTangents!==kt||Dt.morphTargets!==Pt||Dt.morphNormals!==Zt||Dt.morphColors!==ne||Dt.toneMapping!==se||Dt.morphTargetsCount!==Jt)&&($t=!0):($t=!0,Dt.__version=G.version);let We=Dt.currentProgram;$t===!0&&(We=As(G,U,N));let hi=!1,De=!1,Ji=!1,re=We.getUniforms(),Qe=Dt.uniforms;if(ct.useProgram(We.program)&&(hi=!0,De=!0,Ji=!0),G.id!==E&&(E=G.id,De=!0),hi||M!==v){ct.buffers.depth.getReversed()?(lt.copy(v.projectionMatrix),Vl(lt),kl(lt),re.setValue(b,"projectionMatrix",lt)):re.setValue(b,"projectionMatrix",v.projectionMatrix),re.setValue(b,"viewMatrix",v.matrixWorldInverse);let En=re.map.cameraPosition;En!==void 0&&En.setValue(b,z.setFromMatrixPosition(v.matrixWorld)),J.logarithmicDepthBuffer&&re.setValue(b,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&re.setValue(b,"isOrthographic",v.isOrthographicCamera===!0),M!==v&&(M=v,De=!0,Ji=!0)}if(N.isSkinnedMesh){re.setOptional(b,N,"bindMatrix"),re.setOptional(b,N,"bindMatrixInverse");let Be=N.skeleton;Be&&(Be.boneTexture===null&&Be.computeBoneTexture(),re.setValue(b,"boneTexture",Be.boneTexture,S))}N.isBatchedMesh&&(re.setOptional(b,N,"batchingTexture"),re.setValue(b,"batchingTexture",N._matricesTexture,S),re.setOptional(b,N,"batchingIdTexture"),re.setValue(b,"batchingIdTexture",N._indirectTexture,S),re.setOptional(b,N,"batchingColorTexture"),N._colorsTexture!==null&&re.setValue(b,"batchingColorTexture",N._colorsTexture,S));let $i=H.morphAttributes;if(($i.position!==void 0||$i.normal!==void 0||$i.color!==void 0)&&Nt.update(N,H,We),(De||Dt.receiveShadow!==N.receiveShadow)&&(Dt.receiveShadow=N.receiveShadow,re.setValue(b,"receiveShadow",N.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(Qe.envMap.value=It,Qe.flipEnvMap.value=It.isCubeTexture&&It.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&U.environment!==null&&(Qe.envMapIntensity.value=U.environmentIntensity),De&&(re.setValue(b,"toneMappingExposure",y.toneMappingExposure),Dt.needsLights&&Tc(Qe,Ji),mt&&G.fog===!0&&rt.refreshFogUniforms(Qe,mt),rt.refreshMaterialUniforms(Qe,G,Z,ut,f.state.transmissionRenderTarget[v.id]),Ui.upload(b,Pa(Dt),Qe,S)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Ui.upload(b,Pa(Dt),Qe,S),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&re.setValue(b,"center",N.center),re.setValue(b,"modelViewMatrix",N.modelViewMatrix),re.setValue(b,"normalMatrix",N.normalMatrix),re.setValue(b,"modelMatrix",N.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){let Be=G.uniformsGroups;for(let En=0,An=Be.length;En<An;En++){let Da=Be[En];P.update(Da,We),P.bind(Da,We)}}return We}function Tc(v,U){v.ambientLightColor.needsUpdate=U,v.lightProbe.needsUpdate=U,v.directionalLights.needsUpdate=U,v.directionalLightShadows.needsUpdate=U,v.pointLights.needsUpdate=U,v.pointLightShadows.needsUpdate=U,v.spotLights.needsUpdate=U,v.spotLightShadows.needsUpdate=U,v.rectAreaLights.needsUpdate=U,v.hemisphereLights.needsUpdate=U}function Cc(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(v,U,H){dt.get(v.texture).__webglTexture=U,dt.get(v.depthTexture).__webglTexture=H;let G=dt.get(v);G.__hasExternalTextures=!0,G.__autoAllocateDepthBuffer=H===void 0,G.__autoAllocateDepthBuffer||K.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),G.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(v,U){let H=dt.get(v);H.__webglFramebuffer=U,H.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(v,U=0,H=0){F=v,R=U,I=H;let G=!0,N=null,mt=!1,Et=!1;if(v){let It=dt.get(v);if(It.__useDefaultFramebuffer!==void 0)ct.bindFramebuffer(b.FRAMEBUFFER,null),G=!1;else if(It.__webglFramebuffer===void 0)S.setupRenderTarget(v);else if(It.__hasExternalTextures)S.rebindTextures(v,dt.get(v.texture).__webglTexture,dt.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let Pt=v.depthTexture;if(It.__boundDepthTexture!==Pt){if(Pt!==null&&dt.has(Pt)&&(v.width!==Pt.image.width||v.height!==Pt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");S.setupDepthRenderbuffer(v)}}let Bt=v.texture;(Bt.isData3DTexture||Bt.isDataArrayTexture||Bt.isCompressedArrayTexture)&&(Et=!0);let kt=dt.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(kt[U])?N=kt[U][H]:N=kt[U],mt=!0):v.samples>0&&S.useMultisampledRTT(v)===!1?N=dt.get(v).__webglMultisampledFramebuffer:Array.isArray(kt)?N=kt[H]:N=kt,C.copy(v.viewport),et.copy(v.scissor),W=v.scissorTest}else C.copy(At).multiplyScalar(Z).floor(),et.copy(Ot).multiplyScalar(Z).floor(),W=Yt;if(ct.bindFramebuffer(b.FRAMEBUFFER,N)&&G&&ct.drawBuffers(v,N),ct.viewport(C),ct.scissor(et),ct.setScissorTest(W),mt){let It=dt.get(v.texture);b.framebufferTexture2D(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_CUBE_MAP_POSITIVE_X+U,It.__webglTexture,H)}else if(Et){let It=dt.get(v.texture),Bt=U||0;b.framebufferTextureLayer(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0,It.__webglTexture,H||0,Bt)}E=-1},this.readRenderTargetPixels=function(v,U,H,G,N,mt,Et){if(!(v&&v.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=dt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Et!==void 0&&(Rt=Rt[Et]),Rt){ct.bindFramebuffer(b.FRAMEBUFFER,Rt);try{let It=v.texture,Bt=It.format,kt=It.type;if(!J.textureFormatReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!J.textureTypeReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=v.width-G&&H>=0&&H<=v.height-N&&b.readPixels(U,H,G,N,Ft.convert(Bt),Ft.convert(kt),mt)}finally{let It=F!==null?dt.get(F).__webglFramebuffer:null;ct.bindFramebuffer(b.FRAMEBUFFER,It)}}},this.readRenderTargetPixelsAsync=async function(v,U,H,G,N,mt,Et){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=dt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Et!==void 0&&(Rt=Rt[Et]),Rt){let It=v.texture,Bt=It.format,kt=It.type;if(!J.textureFormatReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!J.textureTypeReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=v.width-G&&H>=0&&H<=v.height-N){ct.bindFramebuffer(b.FRAMEBUFFER,Rt);let Pt=b.createBuffer();b.bindBuffer(b.PIXEL_PACK_BUFFER,Pt),b.bufferData(b.PIXEL_PACK_BUFFER,mt.byteLength,b.STREAM_READ),b.readPixels(U,H,G,N,Ft.convert(Bt),Ft.convert(kt),0);let Zt=F!==null?dt.get(F).__webglFramebuffer:null;ct.bindFramebuffer(b.FRAMEBUFFER,Zt);let ne=b.fenceSync(b.SYNC_GPU_COMMANDS_COMPLETE,0);return b.flush(),await zl(b,ne,4),b.bindBuffer(b.PIXEL_PACK_BUFFER,Pt),b.getBufferSubData(b.PIXEL_PACK_BUFFER,0,mt),b.deleteBuffer(Pt),b.deleteSync(ne),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(v,U=null,H=0){v.isTexture!==!0&&(rs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,v=arguments[1]);let G=Math.pow(2,-H),N=Math.floor(v.image.width*G),mt=Math.floor(v.image.height*G),Et=U!==null?U.x:0,Rt=U!==null?U.y:0;S.setTexture2D(v,0),b.copyTexSubImage2D(b.TEXTURE_2D,H,0,0,Et,Rt,N,mt),ct.unbindTexture()},this.copyTextureToTexture=function(v,U,H=null,G=null,N=0){v.isTexture!==!0&&(rs("WebGLRenderer: copyTextureToTexture function signature has changed."),G=arguments[0]||null,v=arguments[1],U=arguments[2],N=arguments[3]||0,H=null);let mt,Et,Rt,It,Bt,kt,Pt,Zt,ne,se=v.isCompressedTexture?v.mipmaps[N]:v.image;H!==null?(mt=H.max.x-H.min.x,Et=H.max.y-H.min.y,Rt=H.isBox3?H.max.z-H.min.z:1,It=H.min.x,Bt=H.min.y,kt=H.isBox3?H.min.z:0):(mt=se.width,Et=se.height,Rt=se.depth||1,It=0,Bt=0,kt=0),G!==null?(Pt=G.x,Zt=G.y,ne=G.z):(Pt=0,Zt=0,ne=0);let Ie=Ft.convert(U.format),Jt=Ft.convert(U.type),Dt;U.isData3DTexture?(S.setTexture3D(U,0),Dt=b.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(S.setTexture2DArray(U,0),Dt=b.TEXTURE_2D_ARRAY):(S.setTexture2D(U,0),Dt=b.TEXTURE_2D),b.pixelStorei(b.UNPACK_FLIP_Y_WEBGL,U.flipY),b.pixelStorei(b.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),b.pixelStorei(b.UNPACK_ALIGNMENT,U.unpackAlignment);let ln=b.getParameter(b.UNPACK_ROW_LENGTH),$t=b.getParameter(b.UNPACK_IMAGE_HEIGHT),We=b.getParameter(b.UNPACK_SKIP_PIXELS),hi=b.getParameter(b.UNPACK_SKIP_ROWS),De=b.getParameter(b.UNPACK_SKIP_IMAGES);b.pixelStorei(b.UNPACK_ROW_LENGTH,se.width),b.pixelStorei(b.UNPACK_IMAGE_HEIGHT,se.height),b.pixelStorei(b.UNPACK_SKIP_PIXELS,It),b.pixelStorei(b.UNPACK_SKIP_ROWS,Bt),b.pixelStorei(b.UNPACK_SKIP_IMAGES,kt);let Ji=v.isDataArrayTexture||v.isData3DTexture,re=U.isDataArrayTexture||U.isData3DTexture;if(v.isRenderTargetTexture||v.isDepthTexture){let Qe=dt.get(v),$i=dt.get(U),Be=dt.get(Qe.__renderTarget),En=dt.get($i.__renderTarget);ct.bindFramebuffer(b.READ_FRAMEBUFFER,Be.__webglFramebuffer),ct.bindFramebuffer(b.DRAW_FRAMEBUFFER,En.__webglFramebuffer);for(let An=0;An<Rt;An++)Ji&&b.framebufferTextureLayer(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,dt.get(v).__webglTexture,N,kt+An),v.isDepthTexture?(re&&b.framebufferTextureLayer(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,dt.get(U).__webglTexture,N,ne+An),b.blitFramebuffer(It,Bt,mt,Et,Pt,Zt,mt,Et,b.DEPTH_BUFFER_BIT,b.NEAREST)):re?b.copyTexSubImage3D(Dt,N,Pt,Zt,ne+An,It,Bt,mt,Et):b.copyTexSubImage2D(Dt,N,Pt,Zt,ne+An,It,Bt,mt,Et);ct.bindFramebuffer(b.READ_FRAMEBUFFER,null),ct.bindFramebuffer(b.DRAW_FRAMEBUFFER,null)}else re?v.isDataTexture||v.isData3DTexture?b.texSubImage3D(Dt,N,Pt,Zt,ne,mt,Et,Rt,Ie,Jt,se.data):U.isCompressedArrayTexture?b.compressedTexSubImage3D(Dt,N,Pt,Zt,ne,mt,Et,Rt,Ie,se.data):b.texSubImage3D(Dt,N,Pt,Zt,ne,mt,Et,Rt,Ie,Jt,se):v.isDataTexture?b.texSubImage2D(b.TEXTURE_2D,N,Pt,Zt,mt,Et,Ie,Jt,se.data):v.isCompressedTexture?b.compressedTexSubImage2D(b.TEXTURE_2D,N,Pt,Zt,se.width,se.height,Ie,se.data):b.texSubImage2D(b.TEXTURE_2D,N,Pt,Zt,mt,Et,Ie,Jt,se);b.pixelStorei(b.UNPACK_ROW_LENGTH,ln),b.pixelStorei(b.UNPACK_IMAGE_HEIGHT,$t),b.pixelStorei(b.UNPACK_SKIP_PIXELS,We),b.pixelStorei(b.UNPACK_SKIP_ROWS,hi),b.pixelStorei(b.UNPACK_SKIP_IMAGES,De),N===0&&U.generateMipmaps&&b.generateMipmap(Dt),ct.unbindTexture()},this.copyTextureToTexture3D=function(v,U,H=null,G=null,N=0){return v.isTexture!==!0&&(rs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),H=arguments[0]||null,G=arguments[1]||null,v=arguments[2],U=arguments[3],N=arguments[4]||0),rs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(v,U,H,G,N)},this.initRenderTarget=function(v){dt.get(v).__webglFramebuffer===void 0&&S.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?S.setTextureCube(v,0):v.isData3DTexture?S.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?S.setTexture2DArray(v,0):S.setTexture2D(v,0),ct.unbindTexture()},this.resetState=function(){R=0,I=0,F=null,ct.reset(),Xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=qt._getDrawingBufferColorSpace(t),e.unpackColorSpace=qt._getUnpackColorSpace()}};var Er=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Wt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ar=class extends Ee{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new sn,this.environmentIntensity=1,this.environmentRotation=new sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},ms=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Eo,this.updateRanges=[],this.version=0,this.uuid=tn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=tn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=tn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Ae=new T,Oe=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix4(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyNormalMatrix(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.transformDirection(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Ze(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Qt(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Qt(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Qt(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Qt(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Qt(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Ze(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Ze(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Ze(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Ze(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Qt(e,this.array),n=Qt(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Qt(e,this.array),n=Qt(n,this.array),s=Qt(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Qt(e,this.array),n=Qt(n,this.array),s=Qt(s,this.array),r=Qt(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new _e(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},gs=class extends Sn{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Wt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ei,es=new T,Ai=new T,Ti=new T,Ci=new gt,ns=new gt,gc=new ie,Zs=new T,is=new T,Js=new T,D2=new gt,L1=new gt,U2=new gt,Tr=class extends Ee{constructor(t=new gs){if(super(),this.isSprite=!0,this.type="Sprite",Ei===void 0){Ei=new he;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ms(e,5);Ei.setIndex([0,1,2,0,2,3]),Ei.setAttribute("position",new Oe(n,3,0,!1)),Ei.setAttribute("uv",new Oe(n,2,3,!1))}this.geometry=Ei,this.material=t,this.center=new gt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ai.setFromMatrixScale(this.matrixWorld),gc.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ti.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ai.multiplyScalar(-Ti.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;$s(Zs.set(-.5,-.5,0),Ti,o,Ai,s,r),$s(is.set(.5,-.5,0),Ti,o,Ai,s,r),$s(Js.set(.5,.5,0),Ti,o,Ai,s,r),D2.set(0,0),L1.set(1,0),U2.set(1,1);let a=t.ray.intersectTriangle(Zs,is,Js,!1,es);if(a===null&&($s(is.set(-.5,.5,0),Ti,o,Ai,s,r),L1.set(0,1),a=t.ray.intersectTriangle(Zs,Js,is,!1,es),a===null))return;let c=t.ray.origin.distanceTo(es);c<t.near||c>t.far||e.push({distance:c,point:es.clone(),uv:Un.getInterpolation(es,Zs,is,Js,D2,L1,U2,new gt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function $s(i,t,e,n,s,r){Ci.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(ns.x=r*Ci.x-s*Ci.y,ns.y=s*Ci.x+r*Ci.y):ns.copy(Ci),i.copy(t),i.x+=ns.x,i.y+=ns.y,i.applyMatrix4(gc)}var _s=class extends Sn{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Wt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Cr=new T,Rr=new T,N2=new ie,ss=new mr,Ks=new nn,D1=new T,F2=new T,Ho=class extends Ee{constructor(t=new he,e=new _s){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Cr.fromBufferAttribute(e,s-1),Rr.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Cr.distanceTo(Rr);t.setAttribute("lineDistance",new ee(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ks.copy(n.boundingSphere),Ks.applyMatrix4(s),Ks.radius+=r,t.ray.intersectsSphere(Ks)===!1)return;N2.copy(s).invert(),ss.copy(t.ray).applyMatrix4(N2);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let p=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=p,m=g-1;x<m;x+=l){let f=h.getX(x),A=h.getX(x+1),w=Qs(this,t,ss,c,f,A);w&&e.push(w)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(p),f=Qs(this,t,ss,c,x,m);f&&e.push(f)}}else{let p=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let x=p,m=g-1;x<m;x+=l){let f=Qs(this,t,ss,c,x,x+1);f&&e.push(f)}if(this.isLineLoop){let x=Qs(this,t,ss,c,g-1,p);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Qs(i,t,e,n,s,r){let o=i.geometry.attributes.position;if(Cr.fromBufferAttribute(o,s),Rr.fromBufferAttribute(o,r),e.distanceSqToSegment(Cr,Rr,D1,F2)>n)return;D1.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(D1);if(!(c<t.near||c>t.far))return{distance:c,point:F2.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var O2=new T,B2=new T,Ir=class extends Ho{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)O2.fromBufferAttribute(e,s),B2.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+O2.distanceTo(B2);t.setAttribute("lineDistance",new ee(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Pr=class extends Fe{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},He=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,p=(o-h)/d;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new gt:new T);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new T,s=[],r=[],o=[],a=new T,c=new ie;for(let p=0;p<=t;p++){let g=p/t;s[p]=this.getTangentAt(g,new T)}r[0]=new T,o[0]=new T;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(me(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(a,g))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(me(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],p*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},xs=class extends He{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new gt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,p=l-this.aY;c=d*h-p*u+this.aX,l=d*u+p*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Go=class extends xs{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function va(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,p=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,p*=h,s(o,a,d,p)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var js=new T,U1=new va,N1=new va,F1=new va,Wo=class extends He{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new T){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(js.subVectors(s[0],s[1]).add(s[0]),l=js);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(js.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=js),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),p),x=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(h),p);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),U1.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,x,m),N1.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,x,m),F1.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(U1.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),N1.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),F1.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(U1.calc(c),N1.calc(c),F1.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new T().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function z2(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function Ud(i,t){let e=1-i;return e*e*t}function Nd(i,t){return 2*(1-i)*i*t}function Fd(i,t){return i*i*t}function hs(i,t,e,n){return Ud(i,t)+Nd(i,e)+Fd(i,n)}function Od(i,t){let e=1-i;return e*e*e*t}function Bd(i,t){let e=1-i;return 3*e*e*i*t}function zd(i,t){return 3*(1-i)*i*i*t}function Vd(i,t){return i*i*i*t}function us(i,t,e,n,s){return Od(i,t)+Bd(i,e)+zd(i,n)+Vd(i,s)}var Lr=class extends He{constructor(t=new gt,e=new gt,n=new gt,s=new gt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new gt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(us(t,s.x,r.x,o.x,a.x),us(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Xo=class extends He{constructor(t=new T,e=new T,n=new T,s=new T){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new T){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(us(t,s.x,r.x,o.x,a.x),us(t,s.y,r.y,o.y,a.y),us(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Dr=class extends He{constructor(t=new gt,e=new gt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new gt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new gt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qo=class extends He{constructor(t=new T,e=new T){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new T){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new T){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ur=class extends He{constructor(t=new gt,e=new gt,n=new gt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new gt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(hs(t,s.x,r.x,o.x),hs(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Yo=class extends He{constructor(t=new T,e=new T,n=new T){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new T){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(hs(t,s.x,r.x,o.x),hs(t,s.y,r.y,o.y),hs(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Nr=class extends He{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new gt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(z2(a,c.x,l.x,h.x,u.x),z2(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new gt().fromArray(s))}return this}},Zo=Object.freeze({__proto__:null,ArcCurve:Go,CatmullRomCurve3:Wo,CubicBezierCurve:Lr,CubicBezierCurve3:Xo,EllipseCurve:xs,LineCurve:Dr,LineCurve3:qo,QuadraticBezierCurve:Ur,QuadraticBezierCurve3:Yo,SplineCurve:Nr}),Jo=class extends He{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Zo[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Zo[s.type]().fromJSON(s))}return this}},Hi=class extends Jo{constructor(t){super(),this.type="Path",this.currentPoint=new gt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Dr(this.currentPoint.clone(),new gt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Ur(this.currentPoint.clone(),new gt(t,e),new gt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Lr(this.currentPoint.clone(),new gt(t,e),new gt(n,s),new gt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Nr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let l=new xs(t,e,n,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var ii=class extends Hi{constructor(t){super(t),this.uuid=tn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Hi().fromJSON(s))}return this}},kd={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=_c(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,u,d,p;if(n&&(r=qd(i,t,r,e)),i.length>80*e){a=l=i[0],c=h=i[1];for(let g=e;g<s;g+=e)u=i[g],d=i[g+1],u<a&&(a=u),d<c&&(c=d),u>l&&(l=u),d>h&&(h=d);p=Math.max(l-a,h-c),p=p!==0?32767/p:0}return vs(r,o,e,a,c,p,0),o}};function _c(i,t,e,n,s){let r,o;if(s===sf(i,t,e,n)>0)for(r=t;r<e;r+=n)o=V2(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=V2(r,i[r],i[r+1],o);return o&&Jr(o,o.next)&&(Ms(o),o=o.next),o}function si(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Jr(e,e.next)||ae(e.prev,e,e.next)===0)){if(Ms(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function vs(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Kd(i,n,s,r);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?Gd(i,n,s,r):Hd(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),Ms(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Wd(si(i),t,e),vs(i,t,e,n,s,r,2)):o===2&&Xd(i,t,e,n,s,r):vs(si(i),t,e,n,s,r,1);break}}}function Hd(i){let t=i.prev,e=i,n=i.next;if(ae(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=s<r?s<o?s:o:r<o?r:o,u=a<c?a<l?a:l:c<l?c:l,d=s>r?s>o?s:o:r>o?r:o,p=a>c?a>l?a:l:c>l?c:l,g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=p&&Pi(s,a,r,c,o,l,g.x,g.y)&&ae(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Gd(i,t,e,n){let s=i.prev,r=i,o=i.next;if(ae(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,d=o.y,p=a<c?a<l?a:l:c<l?c:l,g=h<u?h<d?h:d:u<d?u:d,x=a>c?a>l?a:l:c>l?c:l,m=h>u?h>d?h:d:u>d?u:d,f=$o(p,g,t,e,n),A=$o(x,m,t,e,n),w=i.prevZ,y=i.nextZ;for(;w&&w.z>=f&&y&&y.z<=A;){if(w.x>=p&&w.x<=x&&w.y>=g&&w.y<=m&&w!==s&&w!==o&&Pi(a,h,c,u,l,d,w.x,w.y)&&ae(w.prev,w,w.next)>=0||(w=w.prevZ,y.x>=p&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&Pi(a,h,c,u,l,d,y.x,y.y)&&ae(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;w&&w.z>=f;){if(w.x>=p&&w.x<=x&&w.y>=g&&w.y<=m&&w!==s&&w!==o&&Pi(a,h,c,u,l,d,w.x,w.y)&&ae(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;y&&y.z<=A;){if(y.x>=p&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&Pi(a,h,c,u,l,d,y.x,y.y)&&ae(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Wd(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!Jr(s,r)&&xc(s,n,n.next,r)&&ys(s,r)&&ys(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Ms(n),Ms(n.next),n=i=r),n=n.next}while(n!==i);return si(n)}function Xd(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&tf(o,a)){let c=vc(o,a);o=si(o,o.next),c=si(c,c.next),vs(o,t,e,n,s,r,0),vs(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function qd(i,t,e,n){let s=[],r,o,a,c,l;for(r=0,o=t.length;r<o;r++)a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=_c(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(jd(l));for(s.sort(Yd),r=0;r<s.length;r++)e=Zd(s[r],e);return e}function Yd(i,t){return i.x-t.x}function Zd(i,t){let e=Jd(i,t);if(!e)return t;let n=vc(e,i);return si(n,n.next),si(e,e.next)}function Jd(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,c=s.x,l=s.y,h=1/0,u;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&Pi(o<l?r:n,o,c,l,o<l?n:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),ys(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&$d(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function $d(i,t){return ae(i.prev,i,t.prev)<0&&ae(t.next,i,i.next)<0}function Kd(i,t,e,n){let s=i;do s.z===0&&(s.z=$o(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Qd(s)}function Qd(i){let t,e,n,s,r,o,a,c,l=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,l*=2}while(o>1);return i}function $o(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function jd(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Pi(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function tf(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!ef(i,t)&&(ys(i,t)&&ys(t,i)&&nf(i,t)&&(ae(i.prev,i,t.prev)||ae(i,t.prev,t))||Jr(i,t)&&ae(i.prev,i,i.next)>0&&ae(t.prev,t,t.next)>0)}function ae(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Jr(i,t){return i.x===t.x&&i.y===t.y}function xc(i,t,e,n){let s=er(ae(i,t,e)),r=er(ae(i,t,n)),o=er(ae(e,n,i)),a=er(ae(e,n,t));return!!(s!==r&&o!==a||s===0&&tr(i,e,t)||r===0&&tr(i,n,t)||o===0&&tr(e,i,n)||a===0&&tr(e,t,n))}function tr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function er(i){return i>0?1:i<0?-1:0}function ef(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&xc(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ys(i,t){return ae(i.prev,i,i.next)<0?ae(i,t,i.next)>=0&&ae(i,i.prev,t)>=0:ae(i,t,i.prev)<0||ae(i,i.next,t)<0}function nf(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function vc(i,t){let e=new Ko(i.i,i.x,i.y),n=new Ko(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function V2(i,t,e,n){let s=new Ko(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ms(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ko(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function sf(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Bn=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];k2(t),H2(n,t);let o=t.length;e.forEach(k2);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,H2(n,e[c]);let a=kd.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function k2(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function H2(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Fr=class i extends he{constructor(t=new ii([new gt(.5,.5),new gt(-.5,.5),new gt(-.5,-.5),new gt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new ee(s,3)),this.setAttribute("uv",new ee(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:p-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,f=e.extrudePath,A=e.UVGenerator!==void 0?e.UVGenerator:rf,w,y=!1,B,R,I,F;f&&(w=f.getSpacedPoints(h),y=!0,d=!1,B=f.computeFrenetFrames(h,!1),R=new T,I=new T,F=new T),d||(m=0,p=0,g=0,x=0);let E=a.extractPoints(l),M=E.shape,C=E.holes;if(!Bn.isClockWise(M)){M=M.reverse();for(let L=0,k=C.length;L<k;L++){let b=C[L];Bn.isClockWise(b)&&(C[L]=b.reverse())}}let W=Bn.triangulateShape(M,C),Q=M;for(let L=0,k=C.length;L<k;L++){let b=C[L];M=M.concat(b)}function st(L,k,b){return k||console.error("THREE.ExtrudeGeometry: vec does not exist"),L.clone().addScaledVector(k,b)}let Y=M.length,ut=W.length;function Z(L,k,b){let at,K,J,ct=L.x-k.x,Tt=L.y-k.y,dt=b.x-L.x,S=b.y-L.y,_=ct*ct+Tt*Tt,D=ct*S-Tt*dt;if(Math.abs(D)>Number.EPSILON){let j=Math.sqrt(_),O=Math.sqrt(dt*dt+S*S),V=k.x-Tt/j,ft=k.y+ct/j,rt=b.x-S/O,ot=b.y+dt/O,Ct=((rt-V)*S-(ot-ft)*dt)/(ct*S-Tt*dt);at=V+ct*Ct-L.x,K=ft+Tt*Ct-L.y;let nt=at*at+K*K;if(nt<=2)return new gt(at,K);J=Math.sqrt(nt/2)}else{let j=!1;ct>Number.EPSILON?dt>Number.EPSILON&&(j=!0):ct<-Number.EPSILON?dt<-Number.EPSILON&&(j=!0):Math.sign(Tt)===Math.sign(S)&&(j=!0),j?(at=-Tt,K=ct,J=Math.sqrt(_)):(at=ct,K=Tt,J=Math.sqrt(_/2))}return new gt(at/J,K/J)}let vt=[];for(let L=0,k=Q.length,b=k-1,at=L+1;L<k;L++,b++,at++)b===k&&(b=0),at===k&&(at=0),vt[L]=Z(Q[L],Q[b],Q[at]);let yt=[],At,Ot=vt.concat();for(let L=0,k=C.length;L<k;L++){let b=C[L];At=[];for(let at=0,K=b.length,J=K-1,ct=at+1;at<K;at++,J++,ct++)J===K&&(J=0),ct===K&&(ct=0),At[at]=Z(b[at],b[J],b[ct]);yt.push(At),Ot=Ot.concat(At)}for(let L=0;L<m;L++){let k=L/m,b=p*Math.cos(k*Math.PI/2),at=g*Math.sin(k*Math.PI/2)+x;for(let K=0,J=Q.length;K<J;K++){let ct=st(Q[K],vt[K],at);lt(ct.x,ct.y,-b)}for(let K=0,J=C.length;K<J;K++){let ct=C[K];At=yt[K];for(let Tt=0,dt=ct.length;Tt<dt;Tt++){let S=st(ct[Tt],At[Tt],at);lt(S.x,S.y,-b)}}}let Yt=g+x;for(let L=0;L<Y;L++){let k=d?st(M[L],Ot[L],Yt):M[L];y?(I.copy(B.normals[0]).multiplyScalar(k.x),R.copy(B.binormals[0]).multiplyScalar(k.y),F.copy(w[0]).add(I).add(R),lt(F.x,F.y,F.z)):lt(k.x,k.y,0)}for(let L=1;L<=h;L++)for(let k=0;k<Y;k++){let b=d?st(M[k],Ot[k],Yt):M[k];y?(I.copy(B.normals[L]).multiplyScalar(b.x),R.copy(B.binormals[L]).multiplyScalar(b.y),F.copy(w[L]).add(I).add(R),lt(F.x,F.y,F.z)):lt(b.x,b.y,u/h*L)}for(let L=m-1;L>=0;L--){let k=L/m,b=p*Math.cos(k*Math.PI/2),at=g*Math.sin(k*Math.PI/2)+x;for(let K=0,J=Q.length;K<J;K++){let ct=st(Q[K],vt[K],at);lt(ct.x,ct.y,u+b)}for(let K=0,J=C.length;K<J;K++){let ct=C[K];At=yt[K];for(let Tt=0,dt=ct.length;Tt<dt;Tt++){let S=st(ct[Tt],At[Tt],at);y?lt(S.x,S.y+w[h-1].y,w[h-1].x+b):lt(S.x,S.y,u+b)}}}tt(),pt();function tt(){let L=s.length/3;if(d){let k=0,b=Y*k;for(let at=0;at<ut;at++){let K=W[at];Ut(K[2]+b,K[1]+b,K[0]+b)}k=h+m*2,b=Y*k;for(let at=0;at<ut;at++){let K=W[at];Ut(K[0]+b,K[1]+b,K[2]+b)}}else{for(let k=0;k<ut;k++){let b=W[k];Ut(b[2],b[1],b[0])}for(let k=0;k<ut;k++){let b=W[k];Ut(b[0]+Y*h,b[1]+Y*h,b[2]+Y*h)}}n.addGroup(L,s.length/3-L,0)}function pt(){let L=s.length/3,k=0;bt(Q,k),k+=Q.length;for(let b=0,at=C.length;b<at;b++){let K=C[b];bt(K,k),k+=K.length}n.addGroup(L,s.length/3-L,1)}function bt(L,k){let b=L.length;for(;--b>=0;){let at=b,K=b-1;K<0&&(K=L.length-1);for(let J=0,ct=h+m*2;J<ct;J++){let Tt=Y*J,dt=Y*(J+1),S=k+at+Tt,_=k+K+Tt,D=k+K+dt,j=k+at+dt;z(S,_,D,j)}}}function lt(L,k,b){c.push(L),c.push(k),c.push(b)}function Ut(L,k,b){q(L),q(k),q(b);let at=s.length/3,K=A.generateTopUV(n,s,at-3,at-2,at-1);X(K[0]),X(K[1]),X(K[2])}function z(L,k,b,at){q(L),q(k),q(at),q(k),q(b),q(at);let K=s.length/3,J=A.generateSideWallUV(n,s,K-6,K-3,K-2,K-1);X(J[0]),X(J[1]),X(J[3]),X(J[1]),X(J[2]),X(J[3])}function q(L){s.push(c[L*3+0]),s.push(c[L*3+1]),s.push(c[L*3+2])}function X(L){r.push(L.x),r.push(L.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return of(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Zo[s.type]().fromJSON(s)),new i(n,t.options)}},rf={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new gt(r,o),new gt(a,c),new gt(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],p=t[s*3+1],g=t[s*3+2],x=t[r*3],m=t[r*3+1],f=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new gt(o,1-c),new gt(l,1-u),new gt(d,1-g),new gt(x,1-f)]:[new gt(a,1-c),new gt(h,1-u),new gt(p,1-g),new gt(m,1-f)]}};function of(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Or=class i extends he{constructor(t=new ii([new gt(0,.5),new gt(-.5,-.5),new gt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new ee(s,3)),this.setAttribute("normal",new ee(r,3)),this.setAttribute("uv",new ee(o,2));function l(h){let u=s.length/3,d=h.extractPoints(e),p=d.shape,g=d.holes;Bn.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,f=g.length;m<f;m++){let A=g[m];Bn.isClockWise(A)===!0&&(g[m]=A.reverse())}let x=Bn.triangulateShape(p,g);for(let m=0,f=g.length;m<f;m++){let A=g[m];p=p.concat(A)}for(let m=0,f=p.length;m<f;m++){let A=p[m];s.push(A.x,A.y,0),r.push(0,0,1),o.push(A.x,A.y)}for(let m=0,f=x.length;m<f;m++){let A=x[m],w=A[0]+u,y=A[1]+u,B=A[2]+u;n.push(w,y,B),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return af(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function af(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Br=class i extends he{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new T,d=new T,p=[],g=[],x=[],m=[];for(let f=0;f<=n;f++){let A=[],w=f/n,y=0;f===0&&o===0?y=.5/e:f===n&&c===Math.PI&&(y=-.5/e);for(let B=0;B<=e;B++){let R=B/e;u.x=-t*Math.cos(s+R*r)*Math.sin(o+w*a),u.y=t*Math.cos(o+w*a),u.z=t*Math.sin(s+R*r)*Math.sin(o+w*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(R+y,1-w),A.push(l++)}h.push(A)}for(let f=0;f<n;f++)for(let A=0;A<e;A++){let w=h[f][A+1],y=h[f][A],B=h[f+1][A],R=h[f+1][A+1];(f!==0||o>0)&&p.push(w,y,R),(f!==n-1||c<Math.PI)&&p.push(y,B,R)}this.setIndex(p),this.setAttribute("position",new ee(g,3)),this.setAttribute("normal",new ee(x,3)),this.setAttribute("uv",new ee(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var zr=class extends he{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],n=new Set,s=new T,r=new T;if(t.index!==null){let o=t.attributes.position,a=t.index,c=t.groups;c.length===0&&(c=[{start:0,count:a.count,materialIndex:0}]);for(let l=0,h=c.length;l<h;++l){let u=c[l],d=u.start,p=u.count;for(let g=d,x=d+p;g<x;g+=3)for(let m=0;m<3;m++){let f=a.getX(g+m),A=a.getX(g+(m+1)%3);s.fromBufferAttribute(o,f),r.fromBufferAttribute(o,A),G2(s,r,n)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}}else{let o=t.attributes.position;for(let a=0,c=o.count/3;a<c;a++)for(let l=0;l<3;l++){let h=3*a+l,u=3*a+(l+1)%3;s.fromBufferAttribute(o,h),r.fromBufferAttribute(o,u),G2(s,r,n)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}this.setAttribute("position",new ee(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};function G2(i,t,e){let n=`${i.x},${i.y},${i.z}-${t.x},${t.y},${t.z}`,s=`${t.x},${t.y},${t.z}-${i.x},${i.y},${i.z}`;return e.has(n)===!0||e.has(s)===!0?!1:(e.add(n),e.add(s),!0)}var Gi=class extends Sn{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=rc,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.combine=ha,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function nr(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function cf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Wi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Qo=class extends Wi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Oa,endingEnd:Oa}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ba:r=t,a=2*e-n;break;case za:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ba:o=t,c=2*n-e;break;case za:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(n-e)/(s-e),x=g*g,m=x*g,f=-d*m+2*d*x-d*g,A=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,w=(-1-p)*m+(1.5+p)*x+.5*g,y=p*m-p*x;for(let B=0;B!==a;++B)r[B]=f*o[h+B]+A*o[l+B]+w*o[c+B]+y*o[u+B];return r}},jo=class extends Wi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},ta=class extends Wi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ke=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=nr(e,this.TimeBufferType),this.values=nr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:nr(t.times,Array),values:nr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ta(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new jo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Qo(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case hr:e=this.InterpolantFactoryMethodDiscrete;break;case wo:e=this.InterpolantFactoryMethodLinear;break;case r1:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return hr;case this.InterpolantFactoryMethodLinear:return wo;case this.InterpolantFactoryMethodSmooth:return r1}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&cf(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===r1,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*n,d=u-n,p=u+n;for(let g=0;g!==n;++g){let x=e[u+g];if(x!==e[d+g]||x!==e[p+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let p=0;p!==n;++p)e[d+p]=e[u+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Ke.prototype.TimeBufferType=Float32Array;Ke.prototype.ValueBufferType=Float32Array;Ke.prototype.DefaultInterpolation=wo;var ri=class extends Ke{constructor(t,e,n){super(t,e,n)}};ri.prototype.ValueTypeName="bool";ri.prototype.ValueBufferType=Array;ri.prototype.DefaultInterpolation=hr;ri.prototype.InterpolantFactoryMethodLinear=void 0;ri.prototype.InterpolantFactoryMethodSmooth=void 0;var ea=class extends Ke{};ea.prototype.ValueTypeName="color";var na=class extends Ke{};na.prototype.ValueTypeName="number";var ia=class extends Wi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)en.slerpFlat(r,0,o,l-a,o,l,c);return r}},Vr=class extends Ke{InterpolantFactoryMethodLinear(t){return new ia(this.times,this.values,this.getValueSize(),t)}};Vr.prototype.ValueTypeName="quaternion";Vr.prototype.InterpolantFactoryMethodSmooth=void 0;var oi=class extends Ke{constructor(t,e,n){super(t,e,n)}};oi.prototype.ValueTypeName="string";oi.prototype.ValueBufferType=Array;oi.prototype.DefaultInterpolation=hr;oi.prototype.InterpolantFactoryMethodLinear=void 0;oi.prototype.InterpolantFactoryMethodSmooth=void 0;var sa=class extends Ke{};sa.prototype.ValueTypeName="vector";var ra=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let p=l[u],g=l[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},lf=new ra,oa=class{constructor(t){this.manager=t!==void 0?t:lf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};oa.DEFAULT_MATERIAL_NAME="__DEFAULT";var kr=class extends Ee{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Wt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}};var O1=new ie,W2=new T,X2=new T,aa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new gt(512,512),this.map=null,this.mapPass=null,this.matrix=new ie,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ps,this._frameExtents=new gt(1,1),this._viewportCount=1,this._viewports=[new te(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;W2.setFromMatrixPosition(t.matrixWorld),e.position.copy(W2),X2.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(X2),e.updateMatrixWorld(),O1.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(O1),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(O1)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var ca=class extends aa{constructor(){super(new Mr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ss=class extends kr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ee.DEFAULT_UP),this.updateMatrix(),this.target=new Ee,this.shadow=new ca}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},Hr=class extends kr{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var Gr=class extends he{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var ya="\\[\\]\\.:\\/",hf=new RegExp("["+ya+"]","g"),Ma="[^"+ya+"]",uf="[^"+ya.replace("\\.","")+"]",df=/((?:WC+[\/:])*)/.source.replace("WC",Ma),ff=/(WCOD+)?/.source.replace("WCOD",uf),pf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ma),mf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ma),gf=new RegExp("^"+df+ff+pf+mf+"$"),_f=["material","materials","bones","map"],la=class{constructor(t,e,n){let s=n||oe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},oe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(hf,"")}static parseTrackName(t){let e=gf.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);_f.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};oe.Composite=la;oe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};oe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};oe.prototype.GetterByBindingType=[oe.prototype._getValue_direct,oe.prototype._getValue_array,oe.prototype._getValue_arrayElement,oe.prototype._getValue_toArray];oe.prototype.SetterByBindingTypeAndVersioning=[[oe.prototype._setValue_direct,oe.prototype._setValue_direct_setNeedsUpdate,oe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[oe.prototype._setValue_array,oe.prototype._setValue_array_setNeedsUpdate,oe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[oe.prototype._setValue_arrayElement,oe.prototype._setValue_arrayElement_setNeedsUpdate,oe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[oe.prototype._setValue_fromArray,oe.prototype._setValue_fromArray_setNeedsUpdate,oe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var wf=new Float32Array(1);var ai=class extends ms{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}};var q2=new T,ir=new T,Wr=class{constructor(t=new T,e=new T){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){q2.subVectors(t,this.start),ir.subVectors(this.end,this.start);let n=ir.dot(ir),r=ir.dot(q2)/n;return e&&(r=me(r,0,1)),r}closestPointToPoint(t,e,n){let s=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(s).add(this.start)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var yc=new ke,$r=new T,Yi=class extends Gr{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";let t=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],e=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],n=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(n),this.setAttribute("position",new ee(t,3)),this.setAttribute("uv",new ee(e,2))}applyMatrix4(t){let e=this.attributes.instanceStart,n=this.attributes.instanceEnd;return e!==void 0&&(e.applyMatrix4(t),n.applyMatrix4(t),e.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));let n=new ai(e,6,1);return this.setAttribute("instanceStart",new Oe(n,3,0)),this.setAttribute("instanceEnd",new Oe(n,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));let n=new ai(e,6,1);return this.setAttribute("instanceColorStart",new Oe(n,3,0)),this.setAttribute("instanceColorEnd",new Oe(n,3,3)),this}fromWireframeGeometry(t){return this.setPositions(t.attributes.position.array),this}fromEdgesGeometry(t){return this.setPositions(t.attributes.position.array),this}fromMesh(t){return this.fromWireframeGeometry(new zr(t.geometry)),this}fromLineSegments(t){let e=t.geometry;return this.setPositions(e.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ke);let t=this.attributes.instanceStart,e=this.attributes.instanceEnd;t!==void 0&&e!==void 0&&(this.boundingBox.setFromBufferAttribute(t),yc.setFromBufferAttribute(e),this.boundingBox.union(yc))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new nn),this.boundingBox===null&&this.computeBoundingBox();let t=this.attributes.instanceStart,e=this.attributes.instanceEnd;if(t!==void 0&&e!==void 0){let n=this.boundingSphere.center;this.boundingBox.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)$r.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared($r)),$r.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared($r));this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}applyMatrix(t){return console.warn("THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4()."),this.applyMatrix4(t)}};xt.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new gt(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};Re.line={uniforms:Yr.merge([xt.common,xt.fog,xt.line]),vertexShader:`
		#include <common>
		#include <color_pars_vertex>
		#include <fog_pars_vertex>
		#include <logdepthbuf_pars_vertex>
		#include <clipping_planes_pars_vertex>

		uniform float linewidth;
		uniform vec2 resolution;

		attribute vec3 instanceStart;
		attribute vec3 instanceEnd;

		attribute vec3 instanceColorStart;
		attribute vec3 instanceColorEnd;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#ifdef USE_DASH

			uniform float dashScale;
			attribute float instanceDistanceStart;
			attribute float instanceDistanceEnd;
			varying float vLineDistance;

		#endif

		void trimSegment( const in vec4 start, inout vec4 end ) {

			// trim end segment so it terminates between the camera plane and the near plane

			// conservative estimate of the near plane
			float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
			float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column
			float nearEstimate = - 0.5 * b / a;

			float alpha = ( nearEstimate - start.z ) / ( end.z - start.z );

			end.xyz = mix( start.xyz, end.xyz, alpha );

		}

		void main() {

			#ifdef USE_COLOR

				vColor.xyz = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

			#endif

			#ifdef USE_DASH

				vLineDistance = ( position.y < 0.5 ) ? dashScale * instanceDistanceStart : dashScale * instanceDistanceEnd;
				vUv = uv;

			#endif

			float aspect = resolution.x / resolution.y;

			// camera space
			vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
			vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

			#ifdef WORLD_UNITS

				worldStart = start.xyz;
				worldEnd = end.xyz;

			#else

				vUv = uv;

			#endif

			// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
			// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
			// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
			// perhaps there is a more elegant solution -- WestLangley

			bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

			if ( perspective ) {

				if ( start.z < 0.0 && end.z >= 0.0 ) {

					trimSegment( start, end );

				} else if ( end.z < 0.0 && start.z >= 0.0 ) {

					trimSegment( end, start );

				}

			}

			// clip space
			vec4 clipStart = projectionMatrix * start;
			vec4 clipEnd = projectionMatrix * end;

			// ndc space
			vec3 ndcStart = clipStart.xyz / clipStart.w;
			vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

			// direction
			vec2 dir = ndcEnd.xy - ndcStart.xy;

			// account for clip-space aspect ratio
			dir.x *= aspect;
			dir = normalize( dir );

			#ifdef WORLD_UNITS

				vec3 worldDir = normalize( end.xyz - start.xyz );
				vec3 tmpFwd = normalize( mix( start.xyz, end.xyz, 0.5 ) );
				vec3 worldUp = normalize( cross( worldDir, tmpFwd ) );
				vec3 worldFwd = cross( worldDir, worldUp );
				worldPos = position.y < 0.5 ? start: end;

				// height offset
				float hw = linewidth * 0.5;
				worldPos.xyz += position.x < 0.0 ? hw * worldUp : - hw * worldUp;

				// don't extend the line if we're rendering dashes because we
				// won't be rendering the endcaps
				#ifndef USE_DASH

					// cap extension
					worldPos.xyz += position.y < 0.5 ? - hw * worldDir : hw * worldDir;

					// add width to the box
					worldPos.xyz += worldFwd * hw;

					// endcaps
					if ( position.y > 1.0 || position.y < 0.0 ) {

						worldPos.xyz -= worldFwd * 2.0 * hw;

					}

				#endif

				// project the worldpos
				vec4 clip = projectionMatrix * worldPos;

				// shift the depth of the projected points so the line
				// segments overlap neatly
				vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;
				clip.z = clipPose.z * clip.w;

			#else

				vec2 offset = vec2( dir.y, - dir.x );
				// undo aspect ratio adjustment
				dir.x /= aspect;
				offset.x /= aspect;

				// sign flip
				if ( position.x < 0.0 ) offset *= - 1.0;

				// endcaps
				if ( position.y < 0.0 ) {

					offset += - dir;

				} else if ( position.y > 1.0 ) {

					offset += dir;

				}

				// adjust for linewidth
				offset *= linewidth;

				// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
				offset /= resolution.y;

				// select end
				vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

				// back to clip space
				offset *= clip.w;

				clip.xy += offset;

			#endif

			gl_Position = clip;

			vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

			#include <logdepthbuf_vertex>
			#include <clipping_planes_vertex>
			#include <fog_vertex>

		}
		`,fragmentShader:`
		uniform vec3 diffuse;
		uniform float opacity;
		uniform float linewidth;

		#ifdef USE_DASH

			uniform float dashOffset;
			uniform float dashSize;
			uniform float gapSize;

		#endif

		varying float vLineDistance;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#include <common>
		#include <color_pars_fragment>
		#include <fog_pars_fragment>
		#include <logdepthbuf_pars_fragment>
		#include <clipping_planes_pars_fragment>

		vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

			float mua;
			float mub;

			vec3 p13 = p1 - p3;
			vec3 p43 = p4 - p3;

			vec3 p21 = p2 - p1;

			float d1343 = dot( p13, p43 );
			float d4321 = dot( p43, p21 );
			float d1321 = dot( p13, p21 );
			float d4343 = dot( p43, p43 );
			float d2121 = dot( p21, p21 );

			float denom = d2121 * d4343 - d4321 * d4321;

			float numer = d1343 * d4321 - d1321 * d4343;

			mua = numer / denom;
			mua = clamp( mua, 0.0, 1.0 );
			mub = ( d1343 + d4321 * ( mua ) ) / d4343;
			mub = clamp( mub, 0.0, 1.0 );

			return vec2( mua, mub );

		}

		void main() {

			#include <clipping_planes_fragment>

			#ifdef USE_DASH

				if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

				if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

			#endif

			float alpha = opacity;

			#ifdef WORLD_UNITS

				// Find the closest points on the view ray and the line segment
				vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
				vec3 lineDir = worldEnd - worldStart;
				vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

				vec3 p1 = worldStart + lineDir * params.x;
				vec3 p2 = rayEnd * params.y;
				vec3 delta = p1 - p2;
				float len = length( delta );
				float norm = len / linewidth;

				#ifndef USE_DASH

					#ifdef USE_ALPHA_TO_COVERAGE

						float dnorm = fwidth( norm );
						alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

					#else

						if ( norm > 0.5 ) {

							discard;

						}

					#endif

				#endif

			#else

				#ifdef USE_ALPHA_TO_COVERAGE

					// artifacts appear on some hardware if a derivative is taken within a conditional
					float a = vUv.x;
					float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
					float len2 = a * a + b * b;
					float dlen = fwidth( len2 );

					if ( abs( vUv.y ) > 1.0 ) {

						alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

					}

				#else

					if ( abs( vUv.y ) > 1.0 ) {

						float a = vUv.x;
						float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
						float len2 = a * a + b * b;

						if ( len2 > 1.0 ) discard;

					}

				#endif

			#endif

			vec4 diffuseColor = vec4( diffuse, alpha );

			#include <logdepthbuf_fragment>
			#include <color_fragment>

			gl_FragColor = vec4( diffuseColor.rgb, alpha );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>
			#include <fog_fragment>
			#include <premultiplied_alpha_fragment>

		}
		`};var Hn=class extends Le{static get type(){return"LineMaterial"}constructor(t){super({uniforms:Yr.clone(Re.line.uniforms),vertexShader:Re.line.vertexShader,fragmentShader:Re.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(t)}get color(){return this.uniforms.diffuse.value}set color(t){this.uniforms.diffuse.value=t}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(t){t===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(t){this.uniforms.linewidth&&(this.uniforms.linewidth.value=t)}get dashed(){return"USE_DASH"in this.defines}set dashed(t){t===!0!==this.dashed&&(this.needsUpdate=!0),t===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(t){this.uniforms.dashScale.value=t}get dashSize(){return this.uniforms.dashSize.value}set dashSize(t){this.uniforms.dashSize.value=t}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(t){this.uniforms.dashOffset.value=t}get gapSize(){return this.uniforms.gapSize.value}set gapSize(t){this.uniforms.gapSize.value=t}get opacity(){return this.uniforms.opacity.value}set opacity(t){this.uniforms&&(this.uniforms.opacity.value=t)}get resolution(){return this.uniforms.resolution.value}set resolution(t){this.uniforms.resolution.value.copy(t)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(t){this.defines&&(t===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),t===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}};var Sa=new te,Mc=new T,Sc=new T,xe=new te,ve=new te,rn=new te,ba=new T,wa=new ie,ye=new Wr,bc=new T,Kr=new ke,Qr=new nn,on=new te,an,ci;function wc(i,t,e){return on.set(0,0,-t,1).applyMatrix4(i.projectionMatrix),on.multiplyScalar(1/on.w),on.x=ci/e.width,on.y=ci/e.height,on.applyMatrix4(i.projectionMatrixInverse),on.multiplyScalar(1/on.w),Math.abs(Math.max(on.x,on.y))}function vf(i,t){let e=i.matrixWorld,n=i.geometry,s=n.attributes.instanceStart,r=n.attributes.instanceEnd,o=Math.min(n.instanceCount,s.count);for(let a=0,c=o;a<c;a++){ye.start.fromBufferAttribute(s,a),ye.end.fromBufferAttribute(r,a),ye.applyMatrix4(e);let l=new T,h=new T;an.distanceSqToSegment(ye.start,ye.end,h,l),h.distanceTo(l)<ci*.5&&t.push({point:h,pointOnLine:l,distance:an.origin.distanceTo(h),object:i,face:null,faceIndex:a,uv:null,uv1:null})}}function yf(i,t,e){let n=t.projectionMatrix,r=i.material.resolution,o=i.matrixWorld,a=i.geometry,c=a.attributes.instanceStart,l=a.attributes.instanceEnd,h=Math.min(a.instanceCount,c.count),u=-t.near;an.at(1,rn),rn.w=1,rn.applyMatrix4(t.matrixWorldInverse),rn.applyMatrix4(n),rn.multiplyScalar(1/rn.w),rn.x*=r.x/2,rn.y*=r.y/2,rn.z=0,ba.copy(rn),wa.multiplyMatrices(t.matrixWorldInverse,o);for(let d=0,p=h;d<p;d++){if(xe.fromBufferAttribute(c,d),ve.fromBufferAttribute(l,d),xe.w=1,ve.w=1,xe.applyMatrix4(wa),ve.applyMatrix4(wa),xe.z>u&&ve.z>u)continue;if(xe.z>u){let w=xe.z-ve.z,y=(xe.z-u)/w;xe.lerp(ve,y)}else if(ve.z>u){let w=ve.z-xe.z,y=(ve.z-u)/w;ve.lerp(xe,y)}xe.applyMatrix4(n),ve.applyMatrix4(n),xe.multiplyScalar(1/xe.w),ve.multiplyScalar(1/ve.w),xe.x*=r.x/2,xe.y*=r.y/2,ve.x*=r.x/2,ve.y*=r.y/2,ye.start.copy(xe),ye.start.z=0,ye.end.copy(ve),ye.end.z=0;let x=ye.closestPointToPointParameter(ba,!0);ye.at(x,bc);let m=ac.lerp(xe.z,ve.z,x),f=m>=-1&&m<=1,A=ba.distanceTo(bc)<ci*.5;if(f&&A){ye.start.fromBufferAttribute(c,d),ye.end.fromBufferAttribute(l,d),ye.start.applyMatrix4(o),ye.end.applyMatrix4(o);let w=new T,y=new T;an.distanceSqToSegment(ye.start,ye.end,y,w),e.push({point:y,pointOnLine:w,distance:an.origin.distanceTo(y),object:i,face:null,faceIndex:d,uv:null,uv1:null})}}}var jr=class extends ue{constructor(t=new Yi,e=new Hn({color:Math.random()*16777215})){super(t,e),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let t=this.geometry,e=t.attributes.instanceStart,n=t.attributes.instanceEnd,s=new Float32Array(2*e.count);for(let o=0,a=0,c=e.count;o<c;o++,a+=2)Mc.fromBufferAttribute(e,o),Sc.fromBufferAttribute(n,o),s[a]=a===0?0:s[a-1],s[a+1]=s[a]+Mc.distanceTo(Sc);let r=new ai(s,2,1);return t.setAttribute("instanceDistanceStart",new Oe(r,1,0)),t.setAttribute("instanceDistanceEnd",new Oe(r,1,1)),this}raycast(t,e){let n=this.material.worldUnits,s=t.camera;s===null&&!n&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');let r=t.params.Line2!==void 0&&t.params.Line2.threshold||0;an=t.ray;let o=this.matrixWorld,a=this.geometry,c=this.material;ci=c.linewidth+r,a.boundingSphere===null&&a.computeBoundingSphere(),Qr.copy(a.boundingSphere).applyMatrix4(o);let l;if(n)l=ci*.5;else{let u=Math.max(s.near,Qr.distanceToPoint(an.origin));l=wc(s,u,c.resolution)}if(Qr.radius+=l,an.intersectsSphere(Qr)===!1)return;a.boundingBox===null&&a.computeBoundingBox(),Kr.copy(a.boundingBox).applyMatrix4(o);let h;if(n)h=ci*.5;else{let u=Math.max(s.near,Kr.distanceToPoint(an.origin));h=wc(s,u,c.resolution)}Kr.expandByScalar(h),an.intersectsBox(Kr)!==!1&&(n?vf(this,e):yf(this,s,e))}onBeforeRender(t){let e=this.material.uniforms;e&&e.resolution&&(t.getViewport(Sa),this.material.uniforms.resolution.value.set(Sa.z,Sa.w))}};var Zi=class extends Yi{constructor(){super(),this.isLineGeometry=!0,this.type="LineGeometry"}setPositions(t){let e=t.length-3,n=new Float32Array(2*e);for(let s=0;s<e;s+=3)n[2*s]=t[s],n[2*s+1]=t[s+1],n[2*s+2]=t[s+2],n[2*s+3]=t[s+3],n[2*s+4]=t[s+4],n[2*s+5]=t[s+5];return super.setPositions(n),this}setColors(t){let e=t.length-3,n=new Float32Array(2*e);for(let s=0;s<e;s+=3)n[2*s]=t[s],n[2*s+1]=t[s+1],n[2*s+2]=t[s+2],n[2*s+3]=t[s+3],n[2*s+4]=t[s+4],n[2*s+5]=t[s+5];return super.setColors(n),this}fromLine(t){let e=t.geometry;return this.setPositions(e.attributes.position.array),this}};var t1=class extends jr{constructor(t=new Zi,e=new Hn({color:Math.random()*16777215})){super(t,e),this.isLine2=!0,this.type="Line2"}};function ws(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new he,l=0;for(let h=0;h<i.length;++h){let u=i[h],d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p])}if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,h),l+=p}}if(e){let h=0,u=[];for(let d=0;d<i.length;++d){let p=i[d].index;for(let g=0;g<p.count;++g)u.push(p.getX(g)+h);h+=i[d].attributes.position.count}c.setIndex(u)}for(let h in r){let u=Ec(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let p=[];for(let x=0;x<o[h].length;++x)p.push(o[h][x][d]);let g=Ec(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function Ec(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new _e(o,e,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/e;for(let d=0,p=h.count;d<p;d++)for(let g=0;g<e;g++){let x=h.getComponent(d,g);a.setComponent(d+u,g,x)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var bn={build:[[26,[-5091,-3231,62,17,-14,52,-23,-5,-3,-2,0,-3,-16,-4,2,-5,-62,-14,1,-2,-22,-6,-1,5,-16,-4,0,3,-4,-1,-1,2,-19,-5,1,-2,-4,-1,8,-40,3,-2,3,-11,61,17,2,-4,10,2,0,-2,24,6,-1,3,10,2]],[7,[-5277,-3320,-5,2,-5,-1,-3,-4,2,-5,4,-3,5,1,3,5]],[7,[-5352,-3339,-4,2,-6,-1,-2,-5,1,-4,5,-3,5,1,2,5]],[7,[-5218,936,-14,6,-3,-9,14,-6]],[7,[-5353,910,-6,3,-6,-14,7,-2]],[7,[-5226,540,15,36,3,-1,7,17,-8,17,-4,2,2,5,-16,7,-2,-5,-71,30,-28,-65]],[7,[-5202,554,-16,6,-5,-11,17,-6]],[7,[-5137,643,21,62,-34,13,-6,-16,10,-4,-17,-46,7,-2,-2,-4,12,-4,1,3]],[7,[-4775,588,-24,8,-7,-21,24,-8]],[7,[-4924,843,-31,12,-5,-15,31,-11]],[7,[-4959,882,-13,6,-7,-19,13,-5]],[7,[-4866,889,23,-9,-1,-4,34,-12,2,4,46,-18,20,57,6,-2,6,18,-106,38,-6,-16,-2,1]],[7,[-4767,845,-101,39,-45,-115,28,-11,-10,-27,11,-11,26,27,3,0,23,56,23,-8]],[7,[-4700,652,-4,-9,26,-12,5,12,-19,9,-2,-3]],[7,[-4645,686,-32,15,-5,-10,32,-15]],[7,[-4764,515,-11,-30,15,-5,11,29]],[6,[-4507,655,-54,22,-8,-20,-6,3,-52,-126,178,-74,16,37,4,-2,8,18,-11,4,-1,-4,-119,49,34,80,5,-2]],[6,[-4744,1029,-31,1,-1,-17,-9,0,0,-8,-5,0,-1,-12,15,-1,0,-3,15,0,16,1,0,2,57,-21,14,35,-59,22,-3,-8,-8,2]],[7,[-4828,1373,-20,6,-4,-14,20,-6]],[10,[-4813,1800,-135,39,-41,-139,125,-36,16,55,-15,5,18,60,25,-8]],[7,[-4832,1754,-13,4,-9,-32,13,-4]],[7,[-4607,1597,-2,-9,15,-4,3,9]],[7,[-4599,1544,-62,19,-32,-108,62,-19]],[7,[-4539,1529,-57,16,-34,-119,58,-16]],[6,[-4309,1460,-187,53,-34,-117,59,-16,27,-5,37,0,11,39,11,-3,5,17,58,-16]],[8,[-4209,1522,35,121,-194,56,-3,-10,-308,89,-22,-75,-22,7,-12,-42,6,-1,-12,-41,123,-36,11,40,201,-58,2,6]],[7,[-4955,1857,-112,32,-33,-118,10,-3,-12,-42,17,-5,4,13,35,-10,-3,-14,48,-13]],[7,[-5004,1621,-61,17,-23,-83,73,-20,3,10,15,-4,13,43,-28,8]],[7,[-5014,1465,-36,10,-28,-94,65,-19,21,71,-28,9]],[7,[-5045,1505,-58,17,-8,-29,29,-8,-9,-30,29,-8]],[7,[-5123,1425,-8,-28,52,-15,17,59,-46,13,-9,-31]],[6,[-5163,1669,-23,6,11,38,-38,11,-35,-123,123,-35,19,66,-20,6,10,36,9,-2,6,21,-51,14]],[7,[-5374,2402,-7,31,-9,-2,3,-13,-2,-1,0,-3,3,1,3,-15]],[7,[-5251,2818,-37,-29,4,-6,-9,-7,22,-28,9,7,91,-116,70,12,15,11,-19,24,-36,24,-14,22,-6,-4,-26,33,-6,-5,-37,47,-6,-5]],[8,[-5279,2741,-40,50,-74,78,-79,-62,64,-83,33,26,33,-42,5,3,3,-4,-31,-23,45,-59,36,0,9,7,76,16,-76,97]],[9,[-5289,3231,-16,-16,12,-11,15,16]],[7,[-5321,3209,-19,-21,14,-13,19,21]],[8,[-5311,3754,-20,26,-14,-10,12,-15,-6,-4,5,-7,6,5,4,-6]],[7,[-5350,3758,-16,-11,16,-19,13,10,-8,9,3,2]],[7,[-5238,3866,32,-4,0,17,-8,1,0,3,-23,1]],[7,[-5320,3832,-15,20,-7,-6,16,-19]],[7,[-5360,3852,-8,-7,18,-26,10,8]],[7,[-5362,3903,13,-11,21,17,-7,7,-3,-2,-6,6]],[7,[-5136,3958,-18,2,-2,-37,16,-1]],[7,[-4993,3994,-21,1,-1,-6,-4,0,0,-10,4,0,0,-2,24,-1]],[7,[-5006,3938,-5,0,-1,-23,16,-1,-1,25,-9,1]],[7,[-5067,3874,-8,1,-3,-20,9,-1]],[7,[-5115,3736,0,-9,-5,1,-1,-10,25,0,1,12,-12,1,1,4]],[7,[-5043,3715,25,-3,2,17,-25,3]],[7,[-5196,3642,-2,-2,12,-15,9,7,-12,18,-8,-6]],[7,[-5203,3643,-8,-7,14,-19,9,6]],[6,[-5259,3595,-18,-14,11,-15,4,3,1,-2,9,7,-2,2,6,4]],[8,[-5182,3543,-13,13,-15,-16,13,-12]],[8,[-5215,3531,-13,-14,13,-12,13,14]],[8,[-5308,3294,-16,26,-13,-8,16,-26]],[8,[-5241,3349,11,-13,18,16,-11,13]],[8,[-4693,3295,0,22,-18,0,-1,-21]],[6,[-4617,3273,-14,-3,7,-32,14,3]],[7,[-4603,3312,-1,24,-18,0,1,-25]],[7,[-4686,3424,-10,-2,6,-23,9,2]],[7,[-4668,3426,-11,-2,5,-23,11,2]],[7,[-4708,3443,0,-10,25,0,0,10]],[7,[-4762,3571,17,-2,0,-5,18,-3,1,18,-35,4]],[7,[-4596,3560,1,16,-23,1,0,-16]],[7,[-4751,3614,-3,-19,29,-3,3,18]],[7,[-4980,3626,-1,-15,31,-3,1,16]],[7,[-4902,3661,-17,1,-1,-28,17,0]],[7,[-4967,3804,-2,-17,24,-2,2,17]],[8,[-4848,3915,-14,0,0,-9,13,-1]],[8,[-4892,3918,11,0,0,13,-11,0]],[6,[-4620,3845,-15,1,-2,-29,15,-1]],[9,[-4658,3896,14,-2,3,18,-14,2]],[7,[-4724,3921,0,-22,21,1,-1,21]],[8,[-4509,3765,-15,0,0,-14,15,0]],[6,[-4403,3823,-17,-2,4,-25,17,2]],[7,[-4469,3889,2,-20,27,3,-3,21]],[7,[-4499,3911,3,-27,18,2,-3,27]],[7,[-4510,3973,1,-10,22,2,-1,9]],[7,[-4281,3938,3,-18,24,4,-3,18]],[7,[-4323,3861,18,0,-1,33,-18,-1]],[6,[-4377,3821,-16,-2,3,-22,15,2]],[7,[-4241,3805,-25,-3,2,-15,25,3]],[7,[-4257,3753,3,-16,31,8,-3,14]],[7,[-4265,3691,6,-31,13,3,-6,30]],[7,[-4324,3613,-2,-17,30,-3,2,17]],[7,[-4227,3552,-13,-3,2,-9,13,3]],[7,[-4262,3523,3,-29,14,1,-3,33,-10,-1,1,-4]],[7,[-4348,3660,0,4,7,0,1,20,-23,2,-1,-25]],[7,[-4460,3606,28,-1,2,24,-14,0,0,-6,-15,1]],[7,[-4435,3585,-30,2,0,-11,30,-2]],[7,[-4436,3537,-33,3,-2,-17,34,-3]],[6,[-4460,3511,18,1,0,9,-18,-1]],[7,[-4412,3426,-13,-3,5,-24,13,3]],[7,[-4426,3398,6,1,-4,19,-5,-1]],[7,[-4444,3422,6,-27,12,2,-6,27]],[7,[-4461,3373,-9,-2,2,-13,9,2]],[11,[-4574,3343,4,-21,15,3,-4,21]],[7,[-4588,3247,-7,31,-11,-3,6,-30]],[7,[-4454,3309,-16,-4,7,-35,16,3]],[7,[-4483,3295,-8,-1,7,-34,19,4,-7,36,-11,-2]],[7,[-4482,3366,5,-30,15,2,-3,19,-8,-1,-2,11]],[8,[-4380,3237,16,3,-6,31,-16,-3]],[7,[-4338,3274,8,-39,16,3,-7,39]],[7,[-4332,3367,16,3,-5,22,-15,-3]],[7,[-4255,3458,-19,-3,4,-31,11,2,0,3,8,1]],[7,[-4227,3396,22,4,-8,39,-16,-4,4,-19,-7,-1]],[7,[-4265,3422,2,-10,3,1,5,-30,15,3,-8,29,-6,-1,-2,9]],[7,[-4326,3169,-5,25,-14,-2,5,-26]],[7,[-4376,3052,-13,-2,5,-29,13,2]],[6,[-4302,3066,-20,-4,6,-29,20,4]],[6,[-4216,3017,-19,-3,7,-38,18,4]],[7,[-4258,2854,-11,-2,7,-34,11,2]],[7,[-4270,2852,-11,-2,7,-34,11,2]],[7,[-4282,2850,-10,-2,7,-35,10,2]],[7,[-4305,2845,-11,-3,7,-33,11,3]],[7,[-4293,2847,-11,-2,7,-34,10,2]],[7,[-4317,2842,-11,-2,7,-34,11,3]],[7,[-4341,2834,-3,0,2,-10,-4,0,6,-20,16,3,-4,30,-9,-2,0,3,-5,-1]],[7,[-4370,2970,-9,-1,3,-16,9,2]],[7,[-4470,2920,-7,36,-16,-3,2,-7,5,1,5,-28]],[7,[-4448,2951,-6,-1,5,-25,13,3,-1,9,2,1,-6,24,-9,-2]],[7,[-4600,2854,-8,-19,19,-8,8,20]],[7,[-4482,3013,14,3,-4,26,-15,-3]],[7,[-4419,3014,-6,29,-11,-2,5,-29]],[7,[-4449,3172,-14,-3,6,-27,13,3]],[6,[-4453,3250,5,-31,15,2,-5,32]],[7,[-4494,3229,-12,-2,1,-8,3,1,3,-20,11,2]],[7,[-4532,3152,-4,-1,6,-30,18,4,-6,33,-15,-2]],[7,[-4648,3117,-3,17,-11,-2,0,3,-13,-2,1,-3,-16,-3,-1,5,-11,-2,4,-23]],[6,[-4791,3092,-8,-6,10,-14,30,22,-11,15,-22,-16]],[7,[-4429,2670,-7,-6,15,-16,7,6]],[7,[-4427,2650,-8,-8,8,-9,8,8,-2,2,3,2,-5,5,-3,-2]],[9,[-4139,2496,82,-111,125,90,-56,77,-26,-19,-4,6,-22,-16,-10,13,-15,-10,-34,47,-44,-32,23,-32]],[7,[-4191,2483,-13,-9,15,-20,13,9]],[7,[-4155,2667,-44,-1,1,-16,43,1]],[7,[-3777,2338,-1,40,-17,-1,2,-40]],[6,[-3695,2584,-82,-3,7,-182,89,4,-8,177,-5,0]],[5,[-3618,2409,4,-46,77,6,1,-21,85,6,-3,34,-9,-1,-2,33,-60,-5,-4,54,-44,-3,1,-17,9,1,1,-21,-15,-1,2,-16]],[7,[-3670,3098,22,5,-7,30,-21,-5]],[7,[-3640,3046,-17,-4,8,-33,17,4]],[7,[-3804,3095,-16,-3,6,-31,17,3]],[7,[-3733,3252,-18,-3,3,-19,19,3]],[7,[-3898,3150,-6,-1,4,-20,16,3,-6,27,-9,-1]],[7,[-3936,3215,-12,-2,4,-16,10,2,1,-6,15,3,-5,29,-15,-3]],[7,[-3944,3197,-4,20,-9,-2,-1,3,-14,-3,6,-29,7,2,-1,6]],[7,[-3954,3067,-12,-3,8,-39,12,3,-5,25,2,1,-2,8,-2,0]],[7,[-4061,2953,3,-16,7,1,-3,16]],[7,[-4050,2908,-42,-7,2,-9,-23,-6,2,-13,11,2,2,-11,44,8,5,5,3,10]],[7,[-4155,3067,-5,26,-8,-2,1,-8,-7,-2,3,-17]],[7,[-4128,3062,-9,40,-16,-3,8,-40]],[7,[-4019,3062,-20,-4,1,-5,-3,0,4,-17,2,1,2,-10,12,2,-2,8,8,1,-4,11,2,1]],[7,[-4034,3115,-14,-3,7,-34,14,3]],[6,[-4123,3068,20,4,-6,35,-20,-4]],[7,[-4021,3201,-22,-4,6,-34,7,1,-1,4,16,3]],[6,[-4039,3259,-18,-3,4,-23,18,4]],[7,[-4153,3177,-16,-3,6,-28,15,3]],[7,[-4191,3152,3,-16,21,4,-3,16]],[6,[-4164,3234,-18,-4,7,-29,18,4]],[7,[-4131,3306,-3,16,-40,-8,5,-22,11,2,4,-24,11,2,-6,31]],[7,[-4138,3376,-24,-5,9,-41,20,4]],[8,[-4183,3364,5,-27,15,3,-7,26]],[7,[-4224,3344,6,-28,15,4,-7,27]],[7,[-4170,3421,-9,0,3,-15,8,2]],[7,[-4114,3476,1,-6,-12,-2,6,-30,42,9,-1,2,5,1,-3,18,-5,-1,-4,9,-3,22,-5,-1,-2,7,-24,-4,2,-7,-6,-1,4,-17]],[7,[-4041,3335,2,-7,-7,-2,6,-29,7,1,1,-4,9,1,-9,42]],[7,[-3925,3281,-14,-2,5,-26,14,3]],[7,[-3867,3293,6,-37,10,2,-3,22,6,1,-2,11,-6,-1,-1,4]],[6,[-3901,3418,-12,-2,4,-23,12,2]],[7,[-3837,3390,-19,-4,3,-17,19,3]],[7,[-3842,3423,-10,-2,2,-12,28,8,-4,18,-18,-3]],[7,[-3969,3474,-8,-1,7,-37,20,4,-7,34,-11,-3]],[7,[-3995,3466,6,-30,12,2,-6,30]],[7,[-3970,3554,-22,-3,8,-44,22,4]],[7,[-3964,3554,4,-24,14,3,-5,24]],[7,[-3844,3513,-13,-3,6,-33,13,2]],[7,[-3911,3679,11,2,-6,30,-14,-2,3,-18,3,0]],[7,[-3986,3617,-17,-3,6,-30,16,3]],[7,[-4e3,3581,-8,38,-16,-3,8,-38]],[7,[-4005,3695,-12,-2,4,-23,12,2]],[7,[-4034,3665,16,3,-6,29,-16,-3]],[7,[-4103,3599,-19,-4,6,-35,19,4]],[7,[-4126,3747,5,-25,15,3,-5,25]],[7,[-4038,3735,-5,25,-11,-2,5,-25]],[6,[-4076,3834,-19,-4,7,-31,19,4]],[7,[-4057,3845,-12,-4,7,-24,12,3]],[7,[-4043,3904,-16,-2,3,-22,15,2]],[7,[-4023,3908,-14,-1,3,-21,14,2]],[7,[-4185,3910,-27,-6,3,-16,27,4]],[7,[-4185,3931,-27,-5,3,-16,26,5]],[7,[-4188,3954,-28,-5,3,-15,28,5]],[12,[-3835,3960,-23,-1,0,-13,24,0]],[7,[-3958,3923,3,-18,31,5,-2,18]],[6,[-3992,3928,5,-28,16,3,-5,28]],[7,[-4009,3894,16,4,-6,25,-16,-4]],[7,[-3950,3864,7,-32,17,4,-8,31]],[7,[-3927,3831,-21,-4,4,-18,20,4]],[7,[-3997,3746,0,-3,10,2,1,3,-4,22,-16,-3,4,-22]],[7,[-3853,3826,1,-24,27,1,-1,24]],[7,[-3815,3779,-2,16,-35,-5,3,-16]],[7,[-3803,3782,15,2,-4,28,-15,-1]],[7,[-3784,3814,4,-32,19,2,-4,32]],[6,[-3772,3742,6,-29,13,2,-5,29]],[7,[-3698,3987,-14,6,-6,-13,14,-7]],[6,[-3457,3894,-32,16,-6,-12,32,-16]],[7,[-3504,3876,-8,-16,23,-12,8,16]],[8,[-3565,3897,14,-5,6,16,-14,5]],[7,[-3587,3925,-11,-21,12,-6,11,21]],[7,[-3565,3725,0,4,5,0,1,11,-27,2,0,-16]],[7,[-3479,3763,-13,0,-1,-39,13,-1]],[7,[-3580,3562,5,0,0,-5,19,0,0,20,-24,-1]],[7,[-3602,3569,2,-14,5,-2,1,3,-2,14]],[7,[-3577,3616,-3,0,-2,12,-13,0,0,-26,-6,0,-2,21,-15,-2,-2,-37,17,0,1,-5,23,1,-1,9,23,0,-1,23,-6,0,0,4,-5,0,0,-4,-8,0]],[7,[-3707,3692,8,-38,17,3,-8,39]],[7,[-3717,3566,-7,30,-13,-3,7,-30]],[7,[-3713,3605,-7,-2,8,-36,23,5,-7,31,-15,-4]],[7,[-3664,3573,17,3,-7,35,-17,-3]],[7,[-3617,3421,-1,-31,17,-1,1,31]],[7,[-3514,3332,102,2,-5,220,-26,0,0,-19,-54,-1,1,-29,-22,-1]],[7,[-3079,3331,-60,-54,21,-24,31,28,18,47]],[7,[-3073,3678,0,-22,12,0,0,22]],[7,[-3139,3691,0,-33,19,1,-1,24,-3,0,-1,9]],[7,[-3140,3697,-12,0,0,-42,12,0]],[8,[-3398,3702,-1,-26,16,0,1,25]],[7,[-3407,3677,-17,0,0,-13,17,0]],[7,[-3456,3657,17,0,0,29,-16,1]],[7,[-3305,3826,-36,0,0,-18,36,0]],[7,[-3313,3893,-12,-24,13,-6,11,24]],[7,[-3398,3940,-13,-28,11,-5,13,28]],[7,[-3380,3890,14,31,-6,3,-1,-3,-9,4,-13,-27]],[7,[-3354,3920,-15,-28,15,-7,14,28]],[7,[-3426,3948,-11,-25,11,-5,11,25]],[7,[-3431,3946,-11,5,-10,-22,12,-5]],[7,[-3323,3988,-15,-26,17,-10,15,26]],[7,[-3127,3987,-29,12,-12,-27,29,-13]],[6,[-3147,3864,0,-2,26,-12,19,40,-26,12,7,16,-17,7,-23,-55]],[7,[-3229,3864,-8,4,-13,-31,8,-3]],[7,[-3210,3850,-10,-23,9,-3,9,23]],[7,[-3161,3747,0,9,3,0,-1,12,-2,0,0,17,2,1,-3,42,-15,0,1,-82]],[7,[-3052,3771,-4,-10,12,-4,3,10]],[7,[-2762,3996,13,0,0,29,-13,0]],[7,[-2868,3677,-3,-5,6,-3,9,20,-6,3,1,2,-6,3,-1,-3,-13,6,-2,-4,-6,3,-4,-8,7,-3,-3,-9,13,-5,2,5]],[7,[-2966,3485,1,-4,11,3,0,9,-21,4,1,3,-22,2,-2,-14]],[7,[-2939,3513,-25,-3,1,-6,24,4]],[7,[-2977,3485,-20,2,-1,-19,19,-2]],[7,[-3006,3468,-1,-13,12,-2,1,14]],[7,[-2958,3303,-3,1,4,9,3,-1,7,15,-3,1,0,2,-78,34,-7,-78,9,-3,-10,-23,48,-20,7,17,3,-1,5,13,-3,1,10,21,2,-1]],[6,[-2701,3034,-12,3,4,15,-52,14,-4,-15,-12,3,-13,-49,23,-8,-1,-3,-21,5,-4,-15,21,-5,-1,-5,-23,6,-14,-50,13,-3,-4,-15,53,-15,4,16,10,-3]],[6,[-2702,2895,-14,-31,13,-6,1,2,37,-16,13,29]],[7,[-2752,2891,-8,-29,12,-3,8,29]],[7,[-2968,2714,53,3,-5,120,-40,-2,0,10,-12,0,-2,69,-31,13,8,-160,-3,0,2,-48,30,1]],[7,[-3066,2887,39,2,-1,14,-39,-2]],[7,[-3068,2902,39,1,0,21,-39,-1]],[7,[-3387,2913,-6,-31,134,-26,21,111,-29,5,-15,-79,-33,6,2,14,-21,4,-3,-14,-7,2,2,10,-13,2,-2,-9]],[7,[-3278,2836,15,-2,4,20,-157,30,-6,-34,6,-1,-6,-30,20,-3,6,29,25,-5,-2,-11,12,-3,2,12,38,-8,-1,-5,40,-8]],[7,[-3243,2829,-34,6,-12,-63,35,-6,3,18,14,-3,5,27,-14,2]],[7,[-3082,2604,-84,-5,3,-49,83,5]],[7,[-3131,2614,11,-1,0,-6,24,-1,1,14,2,0,-1,28,6,1,-1,13,-34,7,3,11,35,2,-1,17,-33,-2,1,8,-34,6,-8,-54,25,-4,1,7,10,-1,2,-31,-8,0]],[7,[-3296,2609,9,-160,20,1,23,-12,-4,78,4,0,-5,63,-13,0,-2,31]],[2,[-3396,2461,-1,33,-15,0,0,-9,-4,0,1,-5,3,1,0,-9,-4,0,0,-12]],[7,[-3437,2381,3,0,-1,-28,34,1,-2,20,5,0,-1,16,-4,-1,-1,16,-34,-2]],[7,[-3191,2402,-32,-2,1,-35,33,1]],[5,[-3156,2470,-35,0,1,-80,35,1]],[1,[-3189,2559,-1,-20,-3,0,-1,-9,17,-1,2,29]],[5,[-3090,2483,-60,-2,1,-36,61,2]],[5,[-3089,2524,-58,-3,1,-29,59,2]],[5,[-2959,2405,-4,69,-56,-3,3,-58,-3,0,0,-11]],[5,[-2824,2519,-98,18,-30,-162,98,-18]],[7,[-3058,2761,2,-52,49,3,-1,14,-38,-2,-3,38]],[7,[-2938,2641,-4,75,-115,-7,5,-75]],[6,[-2820,2531,36,178,-110,22,-32,-156,-12,2,-5,-24,17,-3,1,2]],[7,[-2742,2589,24,79,42,-12,8,28,-9,2,-2,-9,-66,19,-6,-19,4,-1,-23,-79]],[5,[-2791,2426,-22,2,-1,-2,-14,-71,73,-13,11,61,-5,1,7,40,-43,7]],[5,[-2733,2228,-17,3,-3,-25,17,-2]],[7,[-2684,2222,-7,1,-3,-24,2,0,-1,-6,14,-1,5,29,-4,0,1,8,-6,1]],[5,[-2693,2223,-18,2,-3,-27,17,-2]],[5,[-2713,2225,-18,2,-3,-24,18,-2]],[2,[-2806,2162,-12,1,-2,-38,12,0]],[6,[-2751,2306,-154,27,-2,-35,10,-2,-9,-83,61,-6,5,50,91,-10]],[3,[-2793,2234,-17,2,-2,-29,14,-2]],[5,[-2773,2231,-17,2,-3,-26,1,-2,16,0]],[5,[-2930,2035,41,-11,6,25,-41,10]],[5,[-2927,1897,-61,15,-13,-48,61,-15]],[4,[-2966,2018,-16,-55,45,-13,16,55]],[6,[-3004,1855,-62,16,-13,-52,123,-31,12,47,-61,16]],[5,[-3239,1804,3,-8,78,27,-14,42,-64,-22]],[6,[-3187,1754,2,-5,-13,-4,8,-28,22,9,1,-6,9,-4,7,3,13,27,-1,5,-11,5,-25,-8,-3,9]],[7,[-3047,1704,-30,9,-17,-61,30,-8]],[7,[-3263,1617,-31,7,-4,-12,32,-8]],[5,[-3400,1857,-24,-8,17,-60,7,-3,-4,-8,5,-2,3,7,7,-3,5,-13,18,6,-9,30,12,4,-9,28,-8,-2,-7,17]],[6,[-3263,2131,-30,-10,24,-70,30,11]],[4,[-3220,2005,-39,-13,19,-57,45,15,-3,9,-6,-2]],[8,[-3111,1953,-50,14,-16,-57,77,-20,5,19,-26,7]],[7,[-3116,2050,-1,-28,30,2,0,8,-14,0,1,18]],[4,[-3136,2097,-37,2,-1,-27,92,-4,1,27,-20,1,0,2,14,0,0,27,-61,2,-1,-27,13,0]],[7,[-3090,2167,-59,2,-1,-23,37,-1,0,-6,22,-1]],[7,[-3097,2137,-47,1,0,-10,47,-1]],[7,[-3077,2219,-156,1,0,-48,31,0,0,24,126,-3]],[7,[-3130,2259,-1,-36,59,0,1,37]],[7,[-3082,2295,-37,0,-2,-34,38,-1,2,3]],[7,[-3082,2327,-51,-1,1,-29,50,1]],[3,[-3519,2302,-34,-1,1,-16,33,1]],[6,[-3737,1896,110,111,75,0,-1,30,5,0,0,6,-4,0,-1,19,6,0,0,7,-6,0,0,43,-74,0,0,-10,-16,1,-150,-152]],[5,[-3829,2040,27,-27,55,55,-26,27]],[5,[-3704,2131,-59,-30,3,-7,5,2,13,-25,54,28]],[7,[-3884,2129,-19,-3,5,-36,19,3]],[7,[-3929,2130,-23,5,-2,-8,23,-5]],[7,[-3941,2217,14,0,0,31,-14,0]],[7,[-4241,2267,-49,-65,232,-173,48,65,-3,2,9,11,-32,24,4,5,-1,3,-25,18,-5,-7,-53,41,-9,-12,-11,8,10,13,-114,85,-9,-12]],[6,[-4058,1475,44,14,4,-17,1,-21,9,2,2,-13,20,3,-2,17,-4,-1,-3,16,37,6,-1,5,8,2,-4,27,-74,-11,-11,36,-42,-13]],[7,[-3973,1539,-20,-2,4,-22,19,2]],[7,[-3887,1563,-14,3,-3,-12,15,-3]],[5,[-3857,1431,-44,12,-13,-46,42,-12,4,16,62,-17,8,31,-48,13,4,12,-12,3]],[4,[-3784,1481,-12,-50,30,-7,12,50]],[7,[-3656,1777,-31,27,-14,-16,30,-27]],[7,[-3556,1720,10,-4,-4,-9,27,-12,4,9,4,-2,79,73,-11,30,-11,6]],[4,[-3510,1645,21,-13,14,22,-22,14]],[6,[-3514,1410,-36,-127,12,-4,8,29,90,-25,15,52,5,-2,11,36,-36,13,-43,21]],[7,[-3652,1463,-36,-127,70,-19,16,58,37,-11,3,12,36,-9,16,57]],[3,[-3653,1146,-5,-20,34,-9,5,20]],[6,[-3702,1085,-57,-63,28,-26,57,63]],[3,[-3809,1057,12,60,-24,5,-13,-60]],[5,[-3883,1289,-17,-59,129,-37,21,71,-86,27,-4,-11,-31,9,-1,-3]],[2,[-3811,1384,-7,-26,14,-4,7,26]],[7,[-3994,1325,-20,6,-18,-64,18,-5]],[7,[-3974,1364,-7,-22,24,-7,3,13,-4,2,3,8]],[7,[-4028,1265,-3,-12,10,-3,3,12]],[4,[-3867,1115,-19,-84,25,-6,19,84]],[3,[-3796,932,-14,6,-10,-25,14,-6]],[7,[-3515,540,-5,-18,54,-14,5,3,4,13]],[7,[-3360,911,-10,-32,22,-6,10,32]],[3,[-3417,936,-44,13,-9,-39,23,-7,5,18,19,-6]],[7,[-3316,1058,-8,-27,22,-7,8,28]],[8,[-3429,1297,-8,-31,12,-3,8,30]],[7,[-3401,1346,-9,-36,19,-5,9,36]],[4,[-3251,1089,-20,-74,137,-38,-1,-2,17,-5,41,150,-124,34,-13,-46,12,-4,-8,-26]],[7,[-2881,695,-15,19,-9,-8,14,-18]],[7,[-2903,676,12,8,-15,21,-12,-8]],[7,[-2915,668,12,8,-16,23,-12,-8]],[7,[-2886,626,-13,-9,16,-21,13,9]],[7,[-2971,664,-12,-9,16,-21,12,9]],[7,[-2939,651,12,8,-15,21,-12,-8]],[7,[-2928,661,12,8,-14,19,-12,-8]],[7,[-3018,629,-12,-9,16,-21,12,9]],[7,[-3006,638,-12,-9,16,-21,12,9]],[7,[-2983,655,-12,-8,16,-22,12,9]],[7,[-2995,647,-11,-9,16,-21,11,8]],[7,[-3014,599,-16,21,-11,-8,13,-19]],[7,[-3040,585,12,8,-13,19,-13,-8]],[7,[-2984,556,-11,-8,14,-19,11,8]],[7,[-2972,565,-12,-9,16,-21,12,9]],[7,[-2960,573,-12,-8,14,-20,12,9]],[7,[-2948,582,-12,-9,15,-21,12,9]],[7,[-2937,590,-11,-8,14,-20,12,9]],[7,[-2899,617,-12,-9,16,-21,12,9]],[4,[-2780,537,-15,22,-16,-11,-2,3,-11,-7,3,-5,-9,-6,20,-28,9,6,6,-9,3,3,9,-13,24,17,-10,13,3,2,-11,15]],[7,[-2874,635,-12,-9,16,-21,12,9]],[7,[-2862,644,-12,-9,16,-21,12,9]],[4,[-2850,653,-12,-9,16,-21,12,9]],[5,[-2673,419,-13,18,-52,-38,33,-45,27,19,-21,28]],[5,[-2760,450,-20,-14,28,-41,21,15]],[4,[-2851,432,-20,27,-15,-11,4,-5,-2,-2,16,-21]],[5,[-2890,278,15,-21,53,38,11,-16,56,40,-33,45,-55,-39,-19,27,-46,-33,26,-35]],[7,[-2688,103,-20,-15,12,-15,20,15]],[4,[-2741,112,-51,-36,37,-51,51,36,-4,7,-3,-2,-1,1,2,2]],[7,[-2874,151,-17,25,-57,-41,18,-25]],[5,[-2919,99,-12,-8,43,-59,66,48,-52,71,-53,-39]],[5,[-2996,100,-50,-34,30,-44,51,34]],[7,[-2924,255,28,-37,32,23,-29,40,3,3,-21,28,-18,-13,23,-31]],[4,[-2897,440,-15,-10,21,-27,14,10,-3,5,2,1,-13,18,-2,-2]],[7,[-3068,418,-25,-17,38,-54,20,14,-6,9,5,3]],[5,[-3132,463,10,-16,21,13,-9,13,-3,-2,-1,2]],[4,[-3111,278,14,-24,11,6,-14,24]],[7,[-3190,368,-12,19,-13,-9,13,-18]],[4,[-3199,475,-12,16,-15,-11,30,-41,15,11,-12,16,-2,-2,-7,9]],[7,[-3266,420,-19,24,-10,-7,20,-24]],[6,[-3358,494,-9,-6,15,-21,29,20,1,-3,8,6,-17,25,-9,-8,-4,6,-18,-13]],[6,[-3388,481,-19,-13,16,-24,18,12,3,-4,10,6,-15,23,-9,-6]],[4,[-3436,74,33,-46,10,7,-33,46]],[5,[-3355,127,11,-15,13,9,-10,16]],[5,[-3193,67,-20,-15,19,-24,19,14]],[7,[-3110,241,-31,42,-20,-14,30,-42,5,4,2,-4,11,9,-2,2]],[4,[-3097,251,-11,19,-13,-9,11,-18]],[5,[-3118,65,3,-3,110,78,-3,4,31,22,-66,92,-12,-8,5,-8,-68,-48,-5,7,-67,-47,65,-90]],[4,[-3156,-41,-13,19,-44,-30,0,-7,29,-41,18,13,23,-34,29,21,-14,20,54,38,-43,57,-37,-26,13,-19]],[5,[-3330,-23,31,-42,49,36,2,-3,28,20,-19,26,-16,-12,-5,6,-6,-5,4,-6,-4,-3,-12,18,-13,-9,-23,31,-35,-25,22,-30]],[4,[-3404,3,-11,-27,11,-4,-1,-3,5,-2,1,3,10,-4,11,27]],[4,[-3392,-179,-32,12,-37,-91,32,-13]],[7,[-3323,-288,-16,-39,72,-30,11,26,-25,11,5,12]],[8,[-3118,-341,29,81,-213,87,-40,-106,196,-79]],[7,[-3064,-405,51,-18,7,19,16,10,-68,60,-13,-10,34,-31,-19,-15,-3,1]],[7,[-3028,-361,38,-33,37,26,-70,60,-15,-10,33,-29]],[7,[-3023,-308,70,-60,26,16,-71,61]],[11,[-2942,-117,-36,53,-35,-24,55,-79,118,80,-19,28]],[2,[-2700,29,-5,-3,16,-22,2,2,2,-4,12,8,-3,4,2,1,-15,22,-5,-3,-2,3,-6,-5]],[7,[-2656,-547,-114,44,-27,-69,114,-44]],[7,[-2898,-487,57,-22,13,32,-57,22]],[7,[-2854,-541,13,32,-57,22,-12,-32]],[7,[-2965,-455,-24,10,-14,-35,24,-9]],[24,[-2927,-549,-84,33,-36,-88,7,-3,-28,-71,-17,7,-11,-7,-18,-42,5,-11,9,-3,-16,-41,73,-29,16,39,50,-20,22,56,-38,15]],[25,[-2689,-613,-103,40,-48,-122,-6,3,-4,-11,109,-42]],[23,[-2628,-807,-127,50,-38,-95,127,-51]],[24,[-2698,-1094,-122,49,-20,-48,15,-7,-10,-24,122,-49,21,50,-16,6]],[16,[-2917,-1320,90,-35,19,48,-90,36]],[7,[-2797,-1184,-29,11,-4,-11,-5,2,-9,-25,8,-2,-22,-60,18,-6,16,44,51,-18,6,2,10,32,-4,5,-41,14]],[14,[-2953,-1304,19,49,-93,37,-21,-51,9,-4,-9,-23,77,-31,10,26]],[4,[-3240,-887,-30,12,-9,-23,56,-22,10,25,-26,11]],[11,[-3146,-906,-2,-6,-12,5,-111,-267,12,-5,-1,-4,126,-51,99,242,-8,3,5,12,-7,20,-16,6,3,8]],[5,[-3379,-1098,-65,26,-13,-31,65,-26]],[6,[-3368,-1061,14,34,-53,21,-3,-7,-6,2,-8,-21,4,-1,-2,-7]],[7,[-3312,-1109,-36,15,-10,-25,36,-15]],[6,[-3263,-994,-32,13,-8,-18,33,-13]],[4,[-3293,-950,-4,-9,41,-18,4,9]],[5,[-3349,-989,11,29,-48,18,-11,-29]],[5,[-3447,-781,-23,-55,27,-11,5,13,28,-11,17,42]],[4,[-3408,-721,-8,-20,41,-16,8,19]],[7,[-3314,-770,-5,-10,123,-51,4,11,21,4,119,298,-9,13,4,9,-123,53,-5,-13,-17,-2,-119,-301]],[3,[-3244,-432,-33,13,-9,-23,33,-13]],[5,[-3378,-474,-6,-17,81,-33,8,19,-38,15,16,37,-18,7,-4,-11,-27,11,-7,-16,-11,4,-5,-12]],[5,[-3309,-591,24,59,-21,8,-23,-59]],[6,[-3389,-555,14,-5,4,13,-14,5]],[5,[-3333,-643,12,28,-137,55,-12,-28,52,-21,-21,-53,-53,22,-24,-61,23,-10,2,5,29,-12,-1,-4,18,-7,46,113]],[4,[-3441,-520,-5,-12,40,-16,3,8,-5,2,2,4]],[6,[-3395,-497,-11,-28,34,-13,11,27]],[3,[-3572,-481,80,-32,7,20,-44,18,-3,-8,-35,14]],[8,[-3539,-536,-44,18,-7,-18,-26,-1,-3,-7,23,-9,-27,-73,39,-16,21,53,3,-1,7,17,2,-1,1,3,16,-6,6,14,-16,6,1,3,-2,2]],[10,[-3827,-416,-19,-45,65,-27,6,15,66,-26,12,30]],[5,[-3767,-534,-101,41,-22,-55,101,-41,8,19,3,-1,6,15,-3,1]],[4,[-3652,-873,7,18,-46,18,-7,-18]],[4,[-3540,-883,-41,17,-9,-21,42,-16]],[7,[-3582,-728,-37,15,-36,-90,38,-15]],[6,[-3470,-774,-58,23,-15,-38,58,-23]],[4,[-3589,-888,-10,-23,29,-12,9,23]],[12,[-3506,-1080,28,69,-132,53,-28,-69]],[16,[-3521,-1268,-20,-50,62,-24,20,50]],[6,[-3737,-984,12,-5,11,29,14,-6,8,20,-62,25,-14,-36,14,-5,6,15,23,-9,-3,-6,-21,8,-8,-18,22,-9]],[4,[-3688,-913,-12,-28,30,-12,11,28]],[7,[-3745,-905,-4,-10,9,-4,4,10]],[6,[-3796,-878,-8,-20,41,-15,7,19]],[7,[-3763,-938,-50,21,-8,-17,-3,1,-7,-15,54,-23]],[7,[-4122,-1218,-26,10,-16,-40,8,-3,-20,-48,18,-7]],[7,[-4123,-1002,-64,25,-6,-16,64,-26]],[11,[-3854,-838,2,7,-27,11,-8,-19,-5,2,-6,-18,-9,3,17,44,-33,12,-17,-45,-11,4,7,20,-4,2,8,20,-28,11,-2,-5,-5,1,-19,-47,7,-2,-8,-19,45,-18,-3,-9,25,-10,4,8,42,-16,8,20,6,-2,17,44]],[5,[-3811,-764,14,34,-58,23,-14,-34]],[5,[-3852,-655,-29,12,-5,-13,29,-12,-4,-11,68,-27,13,31,-69,28]],[7,[-3987,-632,-35,14,-7,-16,36,-15]],[5,[-3994,-573,-11,-28,37,-15,4,8,-5,2,9,22]],[4,[-3987,-471,-14,-33,69,-29,29,70,-61,29,-32,-16,-6,-14]],[7,[-4064,-632,-22,8,-2,-4,23,-8]],[5,[-3722,-345,-25,-61,30,-12,26,69,-21,8]],[6,[-3551,-391,15,37,92,-38,18,45,-93,38,1,3,-47,20,-35,-85]],[5,[-3473,-170,-30,13,-2,-6,-5,2,-22,-55,35,-14,4,11,8,6,6,10,4,14,-2,9]],[5,[-3498,-127,31,-12,9,22,-25,9,-2,-3,-6,2]],[7,[-3574,304,-12,-49,-11,3,-7,-30,12,-2,-12,-48,55,-14,31,126]],[5,[-3518,435,4,22,-17,3,-4,-22]],[3,[-3563,460,-13,4,-6,-20,13,-4]],[7,[-4259,342,6,-2,9,35,-7,2]],[7,[-4603,251,23,-2,8,47,-19,0,-8,-40,-3,1]],[7,[-4529,-71,-36,7,-4,-23,3,0,-4,-20,16,-3,-4,-21,-19,4,-7,-40,23,-4,-4,-18,25,-5,1,6,13,-3,1,3,8,-2,7,35,29,-6,1,6,15,-3,10,55,3,-1,6,31,-44,6,-1,-6,-37,7]],[7,[-4784,39,-3,-16,26,-4,3,16]],[6,[-4913,225,-61,3,-4,-107,61,-2]],[7,[-4820,221,-21,1,-1,-14,22,-1]],[7,[-4848,160,-3,-17,26,-4,3,16]],[7,[-4812,159,-3,-16,26,-4,3,16]],[7,[-4815,143,-3,-16,27,-5,2,17]],[7,[-4820,110,-3,-16,27,-4,2,16]],[7,[-4851,143,-3,-16,27,-5,2,17]],[7,[-4854,127,-3,-16,27,-5,3,16]],[7,[-4857,111,-2,-17,26,-4,3,16]],[7,[-4859,94,-3,-16,26,-5,3,17]],[7,[-4862,78,-3,-16,26,-5,3,16]],[7,[-4865,62,-3,-17,26,-4,3,16]],[7,[-4828,62,-3,-17,27,-4,2,16]],[7,[-4779,71,-3,-16,26,-4,3,16]],[7,[-4782,55,-2,-16,26,-4,2,16]],[7,[-4776,87,-3,-16,26,-4,3,16]],[7,[-4769,136,-3,-15,27,-4,2,15]],[7,[-4650,190,36,-2,3,42,-12,1,0,-4,-25,1]],[7,[-4758,202,-3,-16,26,-4,3,16]],[7,[-4756,218,-2,-16,26,-4,2,16]],[7,[-4730,424,-12,2,-6,-35,12,-2,0,3,2,0,1,15,6,-1,2,9,-7,1]],[7,[-4891,430,-1,-31,15,0,0,31]],[7,[-4939,444,-2,-34,15,-1,0,36]],[7,[-4914,438,-10,0,0,-36,9,0]],[7,[-5043,430,-18,-1,0,-24,13,2,2,-2,0,17,3,0]],[7,[-5101,320,0,-12,21,0,0,5,2,0,0,6]],[7,[-5047,299,-27,0,-1,-20,28,0]],[6,[-4947,112,-115,3,-2,-91,71,-2,0,12,32,0]],[7,[-5203,119,-1,-16,22,-1,1,16]],[6,[-5375,231,-20,4,-33,-190,115,-21,30,167,-96,17]],[7,[-5125,-139,-48,10,-12,-60,48,-9]],[7,[-5128,-174,-4,-38,53,-5,3,38]],[7,[-5086,-257,-53,6,-2,-22,53,-6]],[7,[-4987,-701,-12,-3,3,-10,11,3]],[7,[-5015,-708,2,-11,9,2,-3,11]],[6,[-5018,-777,-9,33,-18,-4,9,-34]],[7,[-4992,-870,-28,-7,4,-17,29,8]],[6,[-5144,-732,26,7,0,-4,12,3,-3,12,-9,-2,-2,7,-28,-7]],[6,[-5199,-775,-22,-5,10,-36,21,5]],[7,[-5315,-782,4,-13,10,2,-4,13]],[8,[-5296,-838,10,3,1,-5,13,3,-3,12,-4,-1,-6,23,-3,3,-4,-1,-1,2,-10,-3,1,-6,-2,-1]],[10,[-5304,-846,-6,22,-19,-5,6,-22]],[6,[-5307,-703,-28,-7,15,-59,28,7]],[7,[-5371,-797,3,-10,10,2,-3,10]],[7,[-5377,-985,-9,-2,3,-14,9,3]],[7,[-5261,-1360,-7,35,-18,-4,7,-35]],[7,[-5236,-1347,-6,29,-14,-3,6,-29]],[7,[-5208,-1353,-8,40,-22,-5,8,-40]],[6,[-5172,-1343,-9,40,-22,-4,9,-41]],[7,[-5238,-1208,-22,-6,8,-29,10,3,1,-4,14,3]],[7,[-5166,-1175,-13,-3,3,-12,12,3]],[6,[-5285,-1154,-8,32,-12,-4,8,-31]],[7,[-5316,-1166,-11,37,-17,-5,10,-36]],[7,[-5290,-1014,-19,-5,7,-28,6,2,1,-6,14,4]],[7,[-5353,-1004,-12,-3,3,-13,12,3]],[7,[-5344,-978,-13,-4,3,-11,13,3]],[7,[-5239,-949,4,-13,7,2,-4,13]],[7,[-5194,-1020,-5,22,-17,-3,5,-23]],[6,[-5244,-1010,-8,-1,5,-20,22,5,-5,20,-10,-3,-1,3,-4,-1]],[8,[-5143,-990,-3,14,-19,-4,8,-29,7,1,1,-5,11,3,-2,10,2,1,-3,9]],[7,[-5147,-951,-14,-1,1,-13,14,0]],[7,[-5177,-933,3,-13,12,3,-3,13]],[7,[-5071,-920,12,3,-4,14,-12,-3]],[7,[-5002,-903,-3,12,-9,-3,3,-11]],[7,[-5009,-916,3,-11,8,2,-3,12]],[7,[-5110,-1149,-12,-3,2,-10,12,3]],[7,[-5155,-1327,-6,32,-17,-3,7,-32]],[6,[-5061,-1273,-27,-5,7,-37,14,2,-1,3,13,3]],[7,[-4983,-1301,-13,-3,4,-13,13,4]],[7,[-4967,-1332,-3,11,-21,-6,3,-11]],[7,[-4928,-1270,-7,27,-19,-5,7,-27]],[7,[-4957,-1275,-6,24,-15,-4,6,-24]],[7,[-4879,-1299,-15,-3,6,-22,15,4]],[7,[-4780,-1331,-8,29,-17,-5,8,-29]],[7,[-4769,-1244,-23,-6,4,-16,23,6]],[7,[-4631,-1066,6,-24,20,5,-7,24,-4,-1,-1,6,-11,-3,2,-5]],[7,[-4650,-1006,4,-14,10,3,-4,14]],[7,[-4669,-1011,4,-14,16,5,-5,18,-10,-3,1,-4]],[7,[-4662,-1051,-3,13,-9,-2,3,-13]],[7,[-4895,-1067,-9,-3,4,-15,10,3]],[7,[-4887,-1091,-11,-3,3,-13,11,3]],[7,[-4901,-1094,-16,-5,4,-12,15,5]],[7,[-4900,-888,3,-14,9,2,-4,14]],[7,[-4950,-902,-10,-2,3,-11,9,3]],[7,[-4947,-912,17,5,-3,10,-16,-4]],[7,[-4966,-880,3,-14,9,2,-3,14]],[7,[-4879,-894,27,7,-3,12,-27,-7]],[7,[-4806,-877,-3,13,-14,-4,3,-12]],[7,[-4875,-705,-7,-2,4,-14,7,2]],[7,[-4720,-817,-11,-3,4,-13,11,3]],[7,[-4727,-842,3,-12,9,2,-3,12]],[7,[-4576,-806,1,-5,26,6,-1,6]],[7,[-4540,-795,-9,-2,3,-11,9,2]],[6,[-4589,-736,10,-38,14,3,0,3,5,2,-9,35]],[7,[-4380,-790,-16,-37,12,-4,-2,-5,27,-11,19,45,-27,11,-2,-4]],[7,[-4349,-827,-10,-26,30,-12,9,24,25,-9,3,6,4,-1,2,5,-4,2,2,7,-42,16,-6,-17]],[7,[-4347,-963,-7,-20,19,-7,8,19]],[7,[-4335,-990,-19,7,8,-35]],[7,[-4343,-931,-10,-26,26,-11,11,26]],[7,[-4491,-918,-24,-6,10,-35,10,3,-2,4,6,2,-1,4,7,2]],[7,[-4521,-974,-9,-2,3,-14,9,3]],[7,[-4538,-1017,-3,13,-14,-3,3,-13]],[7,[-4568,-1023,2,-8,12,2,-3,14,-9,-2,1,-5]],[6,[-4562,-1047,-11,-2,5,-22,18,1,-7,32,-7,-1]],[7,[-4515,-1027,8,-33,23,6,-12,46,-16,-3,4,-14]],[7,[-4484,-1027,4,-19,25,6,-5,19]],[7,[-4434,-1026,-5,17,-14,-3,7,-29,10,2,0,3,7,2,-2,8]],[6,[-4410,-1105,-23,-6,8,-29,23,7]],[7,[-4429,-1155,-11,42,-22,-6,11,-41]],[7,[-4482,-1175,-14,-3,3,-10,13,3]],[10,[-4469,-1167,4,-14,14,3,-3,14]],[8,[-4467,-1134,-4,17,-16,-4,2,-6,-6,-1,9,-35,10,2,-1,4,6,1,-5,21]],[6,[-4499,-1125,-24,-7,7,-27,4,1,4,-11,15,4,-6,23,4,1]],[7,[-4574,-1221,3,-14,11,2,-3,14]],[7,[-4516,-1245,-8,-2,6,-19,4,1,1,-5,16,5,-1,4,4,1,-5,19,-8,-2,-2,6,-9,-3]],[7,[-4478,-1225,-1,8,-8,-2,2,-8,-9,-2,7,-26,20,5,-1,5,5,1,-3,14,-6,-2,-2,8]],[7,[-4419,-1191,63,16,-3,10,-62,-16]],[6,[-4223,-1235,24,57,-46,19,-23,-57]],[7,[-4378,-1516,-20,-6,9,-31,19,6]],[6,[-4363,-1378,-56,-14,15,-57,15,4,-1,5,5,1,-1,5,5,2,-2,5,6,1,12,20,-2,5,5,1,-1,6,4,1]],[7,[-4502,-1442,-2,-1,8,-30,14,4,-7,30,-2,0,-2,8,-11,-3]],[7,[-4501,-1377,-1,3,2,1,-9,35,-19,-4,8,-36,9,2,0,-4]],[7,[-4562,-1398,-15,-3,3,-14,15,3]],[7,[-4517,-1413,4,-17,17,4,-4,17]],[7,[-4482,-1549,-21,-5,6,-25,22,6]],[7,[-4452,-1537,-25,-7,4,-13,5,1,5,-18,20,6]],[7,[-4407,-1519,-16,-4,10,-37,7,2,-1,4,10,2]],[7,[-4408,-1600,-6,22,-14,-3,6,-23]],[7,[-4406,-1619,-19,-5,9,-34,18,5]],[7,[-4487,-1637,-22,-6,10,-34,19,5]],[7,[-4494,-1607,-3,12,-12,-3,4,-12]],[6,[-4566,-1561,9,-37,21,6,-5,18,4,2,-4,17]],[7,[-4483,-1776,-7,30,-22,-6,8,-29]],[10,[-4423,-1728,8,-32,20,5,-8,32]],[7,[-4418,-1774,-21,-6,4,-14,7,2,1,-6,12,3]],[7,[-4388,-1773,-23,-6,3,-13,23,5]],[7,[-4373,-1716,-19,-5,8,-31,19,5,-4,21,-2,0]],[7,[-4364,-1578,-3,11,-17,-5,3,-11]],[7,[-4275,-1747,-11,-3,5,-18,11,2]],[8,[-4264,-1902,-19,-5,7,-27,19,5]],[6,[-4339,-1811,9,-34,14,3,-2,5,6,2,-8,29]],[6,[-4372,-1854,-8,32,-20,-5,9,-33,7,2,-1,5,5,1,1,-4]],[7,[-4337,-1964,-12,-4,4,-13,12,3]],[7,[-4358,-1920,-11,-3,2,-5,-4,-1,7,-29,5,1,1,-4,13,3,-4,26,-3,8,-5,-1]],[7,[-4373,-1970,-19,-6,3,-10,19,5]],[7,[-4411,-1982,4,-17,16,4,-5,17]],[7,[-4289,-1912,-26,-7,9,-31,25,6]],[7,[-4302,-2198,-4,14,-24,-7,3,-14]],[7,[-4383,-2141,-23,-6,7,-29,3,0,2,-8,21,5,-5,28,-3,0]],[6,[-4342,-2011,-35,-9,10,-37,35,9]],[6,[-4573,-2219,-7,25,-18,-4,6,-26]],[7,[-4409,-1940,-21,-5,8,-29,21,5]],[8,[-4398,-1862,-10,37,-20,-5,7,-25,-5,-1,4,-12]],[7,[-4435,-1849,-34,-9,-2,5,5,1,-7,28,3,1,-2,9,-22,-6,13,-49,3,1,3,-13,10,2,-1,3,27,7,0,-2,10,2]],[6,[-4676,-1799,9,-28,16,4,-6,29]],[6,[-4752,-1832,-3,11,-18,-5,8,-32,16,4,-5,22]],[7,[-4725,-1871,-5,15,-10,-2,4,-16]],[8,[-4764,-1922,1,-3,-13,-3,6,-24,29,8,-5,23]],[7,[-4659,-2086,-4,14,-24,-6,3,-14]],[9,[-4638,-2100,-19,-5,3,-13,-2,-1,4,-15,22,6]],[7,[-4599,-2064,-35,-9,13,-50,26,7,-11,38,11,3]],[7,[-4611,-2203,-22,-4,6,-27,16,4,-2,10,6,2]],[6,[-4737,-2150,-13,53,-30,-9,4,-16,8,2,5,-19,-7,-1,3,-15]],[7,[-4712,-2067,-22,-6,3,-12,22,6]],[8,[-4745,-2059,-36,-8,5,-21,21,5,-1,3,8,2,-2,7,7,1]],[8,[-4743,-2051,-9,32,-8,-2,-1,4,-10,-3,1,-4,-10,-3,-1,4,-12,-3,1,-4,-8,-2,7,-31]],[6,[-4866,-2048,-33,-9,3,-14,8,1,4,-15,26,7]],[6,[-4878,-2101,-10,-2,4,-18,32,8,-5,18,-9,-2,0,1,-13,-3]],[6,[-4848,-2120,-32,-8,5,-20,32,9]],[7,[-4891,-1962,-3,13,-23,-6,3,-14,-7,-1,4,-17,7,2,2,-6,29,7,-6,24]],[6,[-4834,-1941,9,-28,16,4,-8,32,-11,-3,1,-4]],[7,[-4816,-1835,11,-38,19,5,-9,38]],[7,[-4822,-1879,-12,45,-18,-5,11,-44]],[6,[-4928,-1868,-16,-4,8,-32,17,4]],[7,[-4906,-1862,-16,-4,7,-28,17,5]],[7,[-4951,-1876,-15,-4,6,-27,3,0,2,-4,14,3]],[7,[-4952,-1794,21,6,-5,14,3,1,-6,20,-22,-5]],[7,[-4966,-1726,-3,14,-13,-3,3,-14]],[6,[-4795,-1650,-8,28,-24,-6,8,-28]],[6,[-4785,-1675,-4,14,-20,-5,4,-14]],[7,[-4708,-1733,-8,33,-17,-4,8,-33]],[7,[-4634,-1672,-18,-5,11,-40,16,4]],[7,[-4673,-1689,8,-34,17,4,-6,32,-8,-2,0,3]],[7,[-4693,-1699,8,-28,16,4,-1,4,2,0,-6,25]],[7,[-4598,-1679,-6,-2,-3,16,-20,-5,7,-26,-7,-2,3,-9,31,6]],[7,[-4679,-1589,-13,-3,1,-5,-3,-1,8,-35,20,6,-9,34,-3,0]],[7,[-4703,-1637,-9,33,-22,-6,9,-32]],[7,[-4726,-1469,-15,-4,4,-14,14,3]],[6,[-4710,-1495,-6,-2,6,-20,23,6,-5,18,-17,-4]],[6,[-4681,-1483,6,-23,6,2,2,-7,17,4,-1,8,6,1,-2,5,8,2,-3,13,-8,-2,-1,5]],[8,[-4697,-1419,-7,26,-15,-4,7,-26]],[6,[-4734,-1400,-18,-6,8,-27,18,5]],[8,[-4841,-1455,-8,28,-18,-5,7,-28]],[6,[-4785,-1503,-20,-5,12,-38,18,5]],[6,[-4871,-1566,26,7,-9,27,-8,-3,-2,9,-16,-4]],[7,[-4883,-1437,-18,-5,8,-29,17,4]],[9,[-4925,-1368,-7,29,-15,-3,7,-30]],[8,[-5129,-1387,-22,-6,8,-30,22,6]],[8,[-5177,-1401,8,-32,20,5,-8,32]],[6,[-5027,-1513,-15,-3,3,-15,15,2]],[7,[-5009,-1479,-19,-2,3,-28,20,3]],[7,[-5040,-1745,-3,14,-11,-2,3,-14]],[7,[-5146,-1782,-16,-5,3,-12,16,4]],[6,[-5137,-1734,2,1,2,-6,16,6,-5,25,-20,-4]],[7,[-5091,-1620,-5,18,-22,-6,4,-18]],[6,[-5121,-1627,-4,16,-23,-4,5,-18]],[7,[-5203,-1605,-14,-4,1,-3,-48,-13,-1,4,-14,-4,11,-43,27,7,-6,16,26,7,2,-17,27,7]],[6,[-5205,-1780,-6,22,-16,-4,-1,4,-14,-3,9,-32,28,8,-2,5]],[7,[-5331,-1645,-34,-9,10,-38,14,4,-4,14,7,2,4,-15,13,4]],[7,[-5367,-1596,25,6,-9,35,-25,-7]],[7,[-5272,-1561,-7,25,-23,-6,7,-25,2,1,1,-5,19,5,-1,5]],[7,[-5246,-1532,-24,-6,7,-26,24,7]],[9,[-5225,-1557,12,3,-5,23,-1,-1,-4,12,-12,-3]],[6,[-5220,-1413,-21,-6,9,-32,28,8,-3,10,-7,-2]],[8,[-5207,-1414,7,-27,19,4,-7,28,-8,-2,-1,6,-8,-2,1,-6]],[8,[-5247,-1394,-10,0,1,-15,10,1]],[7,[-5290,-1429,-8,-2,8,-28,6,2,1,-6,7,2,-1,5,9,3,-9,31,-14,-4]],[8,[-5319,-1470,22,6,-6,25,-4,-1,-3,8,-18,-4]],[7,[-5377,-1596,2,0,-8,32,-19,-6,11,-34,15,4]],[7,[-5375,-1851,-3,10,-12,-3,3,-11]],[7,[-5385,-2248,-4,16,-8,-3,4,-15]],[6,[-5205,-2246,-8,-3,-1,6,-13,-3,9,-34,20,5]],[7,[-5184,-2226,-5,17,-17,-5,4,-17]],[6,[-5219,-2132,-14,-4,2,-5,-8,-2,6,-21,33,8,-5,21,-12,-2]],[6,[-5216,-2077,-7,29,-5,-1,-1,2,-29,-10,6,-24,6,1,1,-4]],[7,[-5353,-2080,-4,15,-11,-2,11,-41,3,1,1,-3,11,3,-7,28]],[7,[-5351,-2060,9,2,-4,14,-8,-2]],[7,[-5337,-2020,-3,14,-10,-3,3,-14]],[6,[-5311,-1883,-7,29,-11,-3,2,-5,-5,-1,-1,5,-10,-2,8,-30]],[6,[-5247,-1981,-11,42,-19,-5,10,-42]],[6,[-5258,-2052,32,9,-2,10,-2,-1,-4,3,-8,-2,-1,5,12,4,-2,9,-5,2,-28,-7]],[7,[-5147,-1992,-13,-4,4,-16,13,4]],[7,[-5105,-2036,-6,20,-19,-5,8,-26,17,5,-2,5]],[6,[-5080,-2038,-11,38,-17,-5,10,-38]],[7,[-5104,-1993,-3,13,-11,-3,4,-13]],[6,[-5072,-1933,-6,26,-16,-5,7,-25]],[7,[-5119,-1931,-2,9,-7,-2,0,3,-26,-7,7,-28,3,-2,16,4,-1,8,7,2,-3,11]],[6,[-5021,-1886,-10,-3,11,-43,11,3,-2,8,4,1,-1,5,2,1,-3,13,-2,-1,-3,10,-5,-1]],[6,[-4991,-1893,-1,0,-2,7,-16,-4,8,-30,15,5]],[6,[-4975,-2008,-8,30,-20,-4,8,-27,8,2,1,-4]],[6,[-5025,-2122,-8,30,-27,-7,9,-35,13,3,-1,6]],[7,[-5159,-2022,-13,-3,1,-5,-5,-1,6,-22,2,1,2,-6,14,4,-2,6,3,0]],[7,[-5092,-2240,-7,31,-21,-4,2,-8,-3,0,6,-25,3,0,0,-4,20,4,-2,5]],[6,[-4973,-2207,-7,27,-23,-6,7,-27,2,0,1,-5,20,5,-2,6]],[6,[-5054,-2356,-4,17,-14,-2,1,-2,-17,-4,5,-17]],[7,[-5176,-2373,2,-7,-5,-1,3,-10,5,1,0,-2,28,8,-6,18]],[6,[-5147,-2404,-2,-3,-25,-7,4,-15,-6,-1,3,-10,36,9,-3,12,7,6,-1,7,-6,4]],[6,[-5147,-2477,29,8,-8,27,-3,-1,-1,3,-34,-9,7,-24,8,2]],[6,[-4996,-2394,-18,-5,8,-31,23,6,-4,17,-6,-1]],[6,[-5015,-2506,-2,9,-10,-3,-1,3,-18,-8,8,-24,25,7,-4,16]],[7,[-4998,-2545,-2,5,-3,2,-31,-8,8,-26,30,9,-4,14]],[6,[-5076,-2604,-31,-9,11,-45,33,10]],[7,[-5111,-2612,-20,-6,4,-13,19,6]],[7,[-5117,-2641,-7,-2,6,-26,12,3,-2,10,3,0,-5,20,-7,-2]],[7,[-5135,-2637,-21,-5,10,-29,20,5,-5,24,-3,-1]],[6,[-5144,-2584,-11,-3,5,-18,11,3]],[6,[-5088,-2587,-20,-5,4,-15,20,6]],[6,[-5102,-2516,-38,-10,6,-24,39,8]],[6,[-5246,-2563,-20,-5,8,-32,20,6]],[7,[-5188,-2548,-24,-6,8,-28,22,7]],[6,[-5335,-2673,-31,-9,5,-18,5,2,3,-11,-5,-2,4,-17,32,9,-5,17,-5,-1,-3,10,5,2]],[7,[-5338,-2446,-3,12,-15,-4,3,-12]],[6,[-5342,-2412,2,1,2,-8,12,4,-2,7,12,3,-7,25,-6,-2,-1,6,-19,-5]],[6,[-5282,-2365,-6,-2,10,-39,20,5,-10,39,-7,-1,2,-5,-7,-2]],[6,[-5234,-2490,-7,26,-22,-6,7,-26]],[6,[-5180,-2476,-2,12,7,2,-3,11,-7,-2,-5,14,-19,-5,10,-37]],[7,[-5185,-2425,-4,14,-14,-4,4,-14]],[7,[-5206,-2413,17,5,-5,19,-17,-4]],[7,[-5343,-2311,-8,31,-26,-6,8,-32]],[6,[-5383,-2875,-37,-10,6,-22,19,5,1,-6,12,3,-2,7,7,1]],[6,[-5362,-2913,-35,-9,6,-20,34,9]],[7,[-5219,-3176,5,-17,31,9,-4,17]],[7,[-5191,-2970,-42,-11,8,-24,5,1,1,-5,5,2,2,-8,20,5,-2,8,5,1,-1,5,5,2]],[7,[-5238,-2982,-42,-11,7,-24,5,1,2,-5,4,1,2,-7,21,5,-2,8,5,1,-1,5,5,1]],[7,[-5298,-2886,-7,-2,4,-14,-4,-1,4,-16,24,6,-9,34,-13,-3]],[7,[-5306,-2787,-23,-2,2,-25,23,2]],[6,[-5192,-2892,-1,4,7,2,-3,10,-7,-2,-5,20,-19,-5,9,-34]],[6,[-5044,-2740,-7,27,-33,-6,1,-2,-6,-1,4,-15,5,1,7,-24,25,7,-3,11]],[6,[-5012,-2979,5,1,1,-5,15,4,-1,5,4,1,-5,18,-24,-6]],[7,[-5004,-3028,12,4,-2,6,20,5,-7,29,-36,-9,8,-29,3,1]],[6,[-5051,-3023,16,5,-4,16,-6,-1,-2,9,-12,-3,1,-4,-16,-4,5,-22,11,2,0,-3,8,2]],[6,[-5144,-2957,-42,-11,7,-25,5,2,1,-5,5,1,2,-8,20,6,-2,7,6,2,-2,5,5,1]],[7,[-4989,-3154,2,1,11,-36,18,5,-9,36,2,1,-4,16,-24,-6]],[7,[-4902,-2963,-16,-4,7,-29,3,1,2,-6,24,6,-2,6,3,0,-10,47,-16,-4]],[7,[-4844,-2956,2,-8,-8,-1,3,-12,8,2,0,-3,30,9,-3,9,-7,-2,-3,11,-5,-1,-1,4,-7,-1,1,-4]],[7,[-4804,-3126,-6,24,-4,-1,-1,6,-18,-5,2,-6,-22,-6,2,-6,-17,-6,4,-13,8,3,3,-10,30,8,11,4,-2,5]],[7,[-4824,-3084,-13,-3,3,-12,12,3]],[7,[-4858,-3073,5,-15,11,3,-4,15]],[7,[-4855,-3087,-4,14,-13,-3,4,-15]],[7,[-4622,-3031,-14,-2,2,-9,14,5]],[6,[-4751,-2959,-5,23,-21,-5,7,-23]],[7,[-4781,-2926,-4,12,-9,-3,3,-12]],[7,[-4734,-2872,-7,24,-21,-6,7,-26]],[7,[-4704,-2851,-4,16,-34,-9,4,-16,6,1,1,-5,18,3,0,2,5,1,-2,5]],[7,[-4713,-2908,-3,12,-21,-6,3,-11]],[7,[-4652,-2826,-21,-5,9,-37,21,6]],[7,[-4658,-2900,-4,15,-12,-3,4,-15]],[7,[-4674,-2827,-34,-8,4,-17,6,2,1,-5,5,0,18,5,-2,6,6,1]],[7,[-4720,-2726,6,-28,2,0,4,-19,20,5,-2,7,14,4,-9,34,-15,-4,-1,6]],[7,[-4764,-2783,-5,28,-18,-4,8,-27]],[7,[-4805,-2728,-12,-3,3,-12,12,3]],[6,[-4852,-2758,11,-46,24,6,-11,46]],[7,[-4864,-2758,8,2,-3,14,-9,-2]],[7,[-4783,-2913,-3,11,-20,-5,3,-11]],[6,[-4826,-2906,-8,31,-4,-1,-1,4,-12,-3,1,-4,-4,-1,9,-31]],[6,[-4908,-2894,-26,-7,0,-3,-5,-1,4,-16,5,2,1,-3,13,3,1,-4,11,3,-1,4,2,0]],[7,[-4927,-2783,13,3,-6,24,-14,-4]],[7,[-4939,-2717,-8,28,-38,-9,0,-2,-4,-2,7,-30,19,3,-2,5]],[7,[-4778,-2707,-16,61,-21,-5,15,-62]],[7,[-4805,-2692,-10,41,-27,-7,10,-41]],[7,[-4820,-2491,3,-12,12,3,-3,12]],[7,[-4920,-2543,-3,12,-16,-5,3,-12]],[7,[-4918,-2612,20,5,-7,28,-21,-6]],[7,[-4966,-2558,12,3,-4,16,-13,-4]],[6,[-4939,-2526,18,5,-12,42,-18,-5]],[7,[-4960,-2512,-5,19,-20,-5,5,-19]],[6,[-4902,-2365,-21,-6,10,-36,21,5]],[6,[-4920,-2407,-9,31,-20,-5,8,-32]],[6,[-4834,-2391,-11,37,-19,-5,4,-14,-2,0,9,-24]],[6,[-4862,-2261,-28,-7,8,-29,28,6]],[11,[-4802,-2254,-5,18,-43,-10,4,-18,7,2,3,-13,-6,-1,6,-21,13,3,-1,4,29,7,-4,17,-5,-1,-3,12]],[7,[-4814,-2382,32,10,-7,24,-32,-9]],[6,[-4880,-2397,19,5,-6,21,-19,-5]],[6,[-4897,-2476,9,-33,22,6,-7,33,-3,-1,-2,6,-13,-3,2,-6]],[6,[-4815,-2449,-20,-5,8,-30,13,2,0,2,7,2]],[7,[-4617,-2429,-5,19,-21,-6,5,-19]],[7,[-4660,-2437,-5,20,-36,-10,6,-20]],[6,[-4646,-2501,10,-35,6,2,1,-4,14,4,-10,38]],[6,[-4737,-2551,-4,15,-7,-2,-2,8,-29,-8,1,-6,-15,-4,5,-19,14,4,2,-5,11,2,1,-3,23,6,-3,11]],[6,[-4703,-2641,-4,0,-1,5,-20,-5,6,-30,6,-11,18,8,-2,9,3,0]],[7,[-4711,-2714,-3,10,-29,-7,3,-11,4,0,0,-2,16,4,-1,3]],[7,[-4611,-2645,-2,7,9,2,-5,17,-12,-3,-2,5,-10,-4,-1,6,-10,-3,2,-5,-5,-1,4,-14,4,1,2,-7,8,2,1,-7]],[6,[-4573,-2691,-53,-14,11,-41,18,5,-4,24,11,3,8,-24,18,5]],[7,[-4588,-2662,-14,-4,3,-8,13,3]],[7,[-4433,-2632,-8,-2,3,-12,9,2]],[7,[-4422,-2683,27,7,-3,15,-3,4,-2,-1,-1,4,-5,-1,-3,11,-17,-4]],[7,[-4468,-2627,-2,-1,-2,8,2,1,-5,21,-22,-5,6,-22,2,1,2,-6,-28,-9,4,-17,-10,-3,2,-9,-3,-1,8,-17,10,3,4,-16,10,2,1,-5,28,7,-1,5,10,2]],[7,[-4438,-2596,23,5,-6,24,-32,-8,4,-18,10,2]],[6,[-4573,-2488,-15,-4,-1,4,-17,-5,1,-3,-2,-1,10,-33,9,2,1,-3,16,7,-6,20,8,2]],[7,[-4558,-2449,-14,-4,4,-13,14,4]],[6,[-4554,-2417,-8,30,-25,-7,11,-35,21,6,-1,6]],[7,[-4461,-2288,-9,34,-16,-4,1,-4,-10,-3,6,-23,10,2,2,-6]],[6,[-4495,-2480,47,12,-9,32,-14,-4,-1,2,-31,-11]],[7,[-4328,-2401,4,-13,12,3,-4,13]],[8,[-4357,-2331,17,-66,32,8,-9,35,12,3,3,-10,9,2,14,3,-2,10,14,4,-8,32]],[7,[-4244,-2363,-57,-14,3,-9,56,14]],[7,[-4232,-2302,-7,-1,8,-34,9,2,1,-6,11,2,-6,19,-2,0,-5,17,-9,-2]],[7,[-4245,-2314,-12,-3,11,-44,12,2]],[7,[-4214,-2345,-9,-2,2,-11,10,2]],[7,[-4351,-2605,-13,52,-33,-9,4,-12,-5,-1,9,-34,6,2,2,-6]],[6,[-4334,-2647,-38,-10,6,-22,3,0,1,-3,12,3,0,-1,20,6,-1,3,3,1]],[7,[-4292,-2926,-4,-1,6,-23,17,4,-6,21,3,0,-1,4,9,2,-1,3,8,2,-4,16,-8,-2,0,3,-25,-6]],[7,[-4347,-2944,1,-5,16,4,-10,36,-16,-4,7,-31]],[7,[-4367,-2949,1,-5,16,4,-10,35,-8,-2,1,-5,-7,-1,3,-11,-2,0,4,-15]],[6,[-4451,-2777,7,-29,22,9,-5,26]],[6,[-4453,-2804,-2,5,5,1,-5,20,-25,-6,8,-34,20,5,0,4,2,1,-1,4]],[7,[-4485,-2786,-25,-6,9,-35,21,5,-5,18,4,1]],[6,[-4587,-2824,-6,-2,3,-22,2,0,5,-16,20,5,-9,36,25,6,-5,21,-40,-10]],[7,[-4497,-2877,-4,13,-17,-5,4,-12,-3,-1,4,-17,23,6,-4,17]],[6,[-4550,-2904,-7,31,-19,-3,3,-11,-4,-1,5,-21]],[7,[-4420,-2845,-14,-4,7,-29,21,6,-7,25,-6,-1]],[7,[-4421,-2962,-3,23,-4,1,-4,10,-17,-4,8,-35]],[7,[-4403,-2979,-5,19,-16,-4,5,-19]],[7,[-4400,-2998,2,1,-4,17,-12,-3,7,-21,9,1]],[7,[-4428,-3020,4,-16,9,2,1,-7,16,4,-2,7,8,2,-4,16,-7,-2,-2,10,-9,-2,-2,9,-15,-4,5,-19]],[6,[-4463,-3025,7,-26,25,7,-6,25,-3,-1,-4,13,-19,-5,3,-12]],[7,[-4487,-2975,-10,-3,4,-15,11,3]],[7,[-4476,-2999,3,-10,13,3,-2,11]],[7,[-4532,-3059,1,-4,4,1,1,-5,27,7,-2,5,2,1,-8,31,-31,-8,0,-2,-4,-1,7,-26]],[7,[-4379,-3029,24,6,-3,13,3,0,-2,9,-3,-1,-8,29,-33,-7,3,-13,9,3]],[7,[-4348,-3008,4,-15,14,4,-3,12,2,1,3,-13,15,3,-10,41,-31,-8,3,-13,-5,-1,3,-12]],[7,[-4288,-3004,6,2,-6,25,-26,-7,6,-25,6,2,1,-4,14,4]],[7,[-4286,-2954,12,-48,21,5,-2,10,2,0,-1,7,3,0,-9,26,2,1,-1,4]],[7,[-4179,-2903,3,-12,11,3,-3,12]],[7,[-4201,-2936,6,-23,30,8,-6,23]],[11,[-4197,-2717,2,0,1,-5,-24,-6,-3,18,-2,0,-1,3,-38,-9,2,-4,-3,-1,7,-17,-3,-1,6,-26,14,-46,10,-48,2,0,7,-25,42,9,-1,2,12,3,9,-45,3,0,2,-4,-3,-1,3,-11,2,1,2,-6,-4,-1,7,-28,6,1,0,-2,40,12,-8,29,-4,-1,-9,45,-2,-1,-2,6,2,1,-6,15,35,9,26,-98,-4,-1,8,-28,40,8,-1,2,7,2,-5,18,5,2,-3,11,-5,-1,-4,15,14,4,-1,4,5,1,6,-20,5,0,31,10,-10,44,-12,-4,-2,5,-10,-3,1,-5,-54,-14,-47,177,78,22,-5,20,-3,0,-1,5,2,1,-3,13,-3,-1,0,4,-38,-10,1,-3,-2,-1,4,-13,2,1,1,-5,-24,-7,-1,5,2,1,-4,13,-2,-1,-1,4,-37,-10,3,-17,1,0,2,-4,-25,-7,-1,5,2,0,-3,13,-3,0,-1,3,-37,-9]],[7,[-3983,-2869,-42,155,-70,-19,41,-155]],[10,[-3901,-2892,-58,-14,13,-52,58,14]],[7,[-3477,-2721,-44,-11,17,-67,43,11]],[7,[-3810,-2868,-3,13,-26,-7,4,-12]],[7,[-3726,-2496,-14,-3,-4,15,-7,-2,-2,5,-13,-3,1,-5,-7,-2,4,-17,-14,-3,-2,8,-15,-4,2,-7,-16,-4,6,-26,45,10,-3,15,28,7,3,-13,44,10,-5,21,-4,-1,-2,5,-10,-2,-2,6,-15,-4]],[7,[-3461,-2521,12,31,-19,8,-6,-13,2,-1,-3,-9,4,-2,-4,-8]],[6,[-3506,-2517,-39,16,-18,-44,39,-15]],[7,[-3506,-2460,-9,4,-1,-5,-21,8,-5,-1,-8,-22,2,-1,-1,-3,23,-9,-2,-4,10,-4,5,12,6,-2,5,14,-12,5,1,2,4,-2]],[11,[-3488,-2362,-18,7,-5,-11,-5,2,-13,-32,30,-11,8,20,-6,3]],[7,[-3460,-2311,-32,13,-17,-42,32,-13]],[6,[-3595,-2256,-18,-48,8,-3,-1,-2,30,-10,4,11,3,-1,10,25,-3,1,5,13]],[6,[-3687,-2220,-29,-71,29,-12,-12,-30,36,-15,20,52,-32,13,20,50]],[6,[-3703,-2346,-33,13,-14,-36,33,-13]],[8,[-3610,-2383,-58,23,-7,-18,40,-16,-3,-7,-40,16,-6,-17,58,-23,4,12,-8,3,7,18,8,-3]],[6,[-3684,-2460,2,-1,-6,-17,29,-12,7,17,3,-1,11,26,-4,1,5,12,-30,11]],[7,[-3739,-2399,-19,8,-10,-26,19,-8]],[7,[-3830,-2324,-69,28,-48,-105,75,-27]],[16,[-4002,-2320,27,67,5,1,-2,7,5,12,-8,5,-48,-13]],[7,[-3923,-2462,-15,57,-12,4,-3,10,40,98,-15,6,-32,-79,-3,1,-2,-3,-3,1,-6,-13,8,-29,-3,-1,1,-4,-4,-1,2,-8,-4,-1,4,-15,4,1,8,-29,-5,-1,16,-60,5,1,7,-27,30,8,-22,83]],[7,[-3887,-2564,50,125,-6,2,41,102,-19,7,-41,-101,-5,2,-25,-64,5,-2,-13,-31,-9,-7,4,-15,-30,-8,5,-17,8,1,4,-3,16,4,5,6]],[8,[-3967,-2646,-55,-15,6,-23,16,5,2,-8,16,4,6,-21,22,6]],[8,[-4045,-2506,14,-58,22,-14,11,15,-27,108,-32,-7,10,-39,-3,0,1,-6]],[6,[-4092,-2597,6,-24,64,16,7,17,-22,12,-63,-16,2,-7]],[6,[-4081,-2268,-30,-7,5,-21,3,0,7,-25,24,6,-7,25,4,1,-1,3,5,1,-4,17,-5,-2]],[7,[-4144,-2283,-8,-2,8,-32,20,5,-8,32,-7,-1,1,-4,-5,-1]],[7,[-4171,-2343,3,-12,16,4,-3,12]],[18,[-4181,-2173,-72,-17,10,-39,23,6,3,-11,24,6,-2,11,24,6]],[7,[-4061,-2060,-6,-15,29,-12,6,16]],[7,[-4032,-2071,-7,-19,5,-2,7,19]],[7,[-4027,-2073,-7,-19,3,-1,-5,-13,8,-3,13,31]],[7,[-4067,-2075,13,-46,10,-4,13,32,-8,3,1,3]],[7,[-4037,-2156,-2,-3,8,-3,9,20,-24,10,-4,-9,4,-11]],[10,[-4128,-2183,-17,-4,7,-28,49,12,-7,28,-17,-4,-2,6,-15,-3]],[7,[-4011,-2208,-17,-4,5,-23,43,11,2,4]],[7,[-4034,-2170,-5,-10,12,-5,-3,-7,4,-1,-2,-6,17,-7,10,22]],[5,[-3993,-2183,-8,-19,27,-11,8,19]],[4,[-3887,-2166,33,-14,12,31,-33,14]],[7,[-3920,-2025,-13,-32,31,-13,14,35,-3,2,1,2,3,-1,4,8,-32,13,-5,-12,21,-8,-1,-2]],[7,[-3934,-2028,-10,-25,11,-4,10,25]],[5,[-3919,-2116,-71,28,-32,-80,71,-28]],[7,[-3990,-2088,-13,5,-13,-31,-12,5,-7,-21,24,-9]],[7,[-4015,-2078,-13,-31,12,-5,13,31]],[7,[-3972,-2002,-57,22,-13,-34,56,-22]],[7,[-3949,-1985,-71,28,-9,-23,57,-22,3,9,15,-5]],[7,[-4007,-1927,-4,-9,54,-20,3,8]],[7,[-3971,-1952,-40,16,-9,-21,69,-26,7,18,-28,11]],[7,[-3926,-1929,-71,28,-4,-11,70,-29]],[7,[-3970,-1997,-16,-39,42,-17,16,39]],[5,[-3877,-1990,-16,6,-6,-15,16,-6]],[7,[-3898,-1875,-12,-28,28,-11,11,28]],[4,[-3858,-1908,18,-6,5,15,-18,6]],[7,[-3921,-1800,-31,12,-18,-45,61,-23,9,21,-13,5,6,13,-18,7]],[7,[-3939,-1846,-31,13,-12,-29,32,-13,3,9,39,-15,4,10,-39,16]],[7,[-3916,-1905,-71,29,-10,-25,71,-28]],[14,[-4034,-1767,-27,-69,31,-12,28,68]],[7,[-4097,-1830,-11,-27,65,-26,13,35,-44,18,-3,-9]],[7,[-4100,-1831,-33,14,6,-33,19,-7,7,17]],[7,[-4062,-1930,19,47,-65,26,-2,-8,7,-2,-11,-29,3,-10,3,-1,-1,-5]],[7,[-4082,-1983,20,53,-34,13,-3,-8,5,-1,-7,-18,8,-35]],[7,[-4199,-1905,-5,21,-20,-7,7,-24,-3,-1,2,-10,7,2,1,-3,14,4,-5,18]],[7,[-4175,-1885,-20,-6,7,-28,20,6,-4,13,6,2,-2,8,-5,-2]],[7,[-4041,-1773,3,7,-39,16,-28,-68,44,-18,6,15,-5,2,15,35,4,-2,4,11]],[7,[-4132,-1658,-13,1,0,-18,13,-1]],[11,[-3843,-1711,18,46,-28,11,-3,-7,-36,14,-13,-34,35,-12,-3,-7]],[7,[-4041,-1764,39,-16,13,34,-39,15]],[7,[-3858,-1759,-34,13,-15,-37,20,-8,-8,-20,14,-5]],[7,[-3926,-1732,-4,-1,-22,-55,57,-23,8,20,-20,8,15,37]],[4,[-3682,-1740,-27,11,-13,-29,27,-11]],[11,[-3848,-1589,-23,-58,52,-21,3,7,51,-20,3,7,6,-3,3,7,15,-6,28,73,4,-2,5,14,-17,7,5,13,-58,23,-22,-55,-12,5,10,26,-20,7,-12,-32]],[7,[-3699,-1560,38,98,-53,20,-7,-18,-19,7,7,19,-61,23,-12,-32,33,-13,-4,-10,-4,2,2,5,-24,9,-7,-18,5,-2,-11,-29,-15,6,-8,-22,26,-9,2,4,7,-3,2,4,26,-10,3,10,-14,5,13,34,14,-6,3,9,-5,2,6,15,9,-3,2,4,32,-12,2,6,27,-10,-31,-79]],[19,[-3644,-1300,-37,-93,33,-13,37,93]],[3,[-3663,-1554,4,-1,-1,-8,13,-3,4,16,-18,4]],[5,[-3606,-1578,7,19,-33,13,-7,-19]],[10,[-3425,-1420,-63,25,-25,-65,63,-25]],[6,[-3474,-1536,-63,25,-19,-47,63,-25]],[5,[-3534,-1636,-2,-5,9,-5,-6,-12,7,-3,8,17]],[5,[-3477,-1725,36,-14,3,9,-4,1,2,6,5,-2,7,19,-7,3,5,14,-38,15,-6,-17,29,-11,-6,-14,-19,8]],[4,[-3453,-1742,-30,12,-8,-21,30,-12]],[5,[-3464,-1770,-30,11,-8,-21,29,-11]],[6,[-3475,-1799,-30,12,-8,-21,29,-12]],[6,[-3487,-1826,-29,12,-9,-21,30,-11]],[14,[-3461,-1924,-34,-83,42,-17,13,32,-5,2,21,51]],[8,[-3715,-1883,-37,15,-13,-31,-11,5,-8,-23,64,-26,9,22,-25,10,2,5,8,-3]],[7,[-3697,-2009,-85,34,-13,-32,85,-34]],[6,[-3645,-2128,-5,-13,-4,2,-7,-17,25,-10,6,18,-4,1,5,12]],[5,[-3766,-2182,-20,9,-31,-74,-8,3,-8,-18,4,-15,50,-20,42,103,-20,8,1,3,-9,4]],[6,[-3657,-2262,-3,-8,13,-5,13,29,-18,8,-9,-22]],[5,[-3579,-2170,-8,-21,50,-20,18,44,-50,20,-6,-14,-2,1,-4,-9]],[8,[-3498,-2106,-27,11,-6,-15,3,-1,-12,-30,11,-4,2,6,9,-4,9,24,5,-2]],[8,[-3485,-2059,-24,10,-2,-5,-6,3,-5,-12,12,-6,-4,-10,23,-8,10,24,-5,2]],[6,[-3397,-2210,-40,16,-23,-56,41,-16]],[10,[-3381,-2190,-7,-18,32,-12,24,60,-32,12,-3,-6,-32,13,-6,-12,-5,2,-10,-26,10,-1,-3,-7,19,-8,2,7]],[6,[-3345,-2083,-53,21,-14,-33,54,-21]],[7,[-3245,-2123,-27,10,-15,-37,27,-10]],[11,[-3169,-2201,13,-1,3,39,-63,25,-4,-11,-10,4,-8,-18,8,-4,2,5,9,-3,-5,-12,55,-22]],[7,[-3272,-2010,-34,14,-7,-17,35,-14]],[8,[-3314,-1992,-44,18,-29,-72,44,-18,1,3,20,-8,3,8,18,-7,-6,-13,22,-9,8,22,-58,24]],[8,[-3311,-1523,-7,-17,46,-18,22,55,-14,6,2,4,-18,8,-3,-5,-12,5,-7,-17,-27,11,-8,-21]],[6,[-3099,-1517,-66,26,-8,-21,-4,1,-4,-9,4,-1,-11,-29,65,-26,-3,-8,49,-20,31,75,-50,20]],[9,[-3263,-1792,-10,-27,-4,1,-5,-15,107,-43,10,26,5,-2,2,7,-6,3,-4,10,6,24,10,13,5,2,10,-2,3,6,-5,2,6,16,-6,2,3,9,4,-2,9,25,-4,2,0,3,9,-4,7,18,-22,9,23,56,-85,32,-4,-11,-7,2,-13,-32,6,-3,-5,-12,16,-6,-16,-42,-19,7,-6,-16,3,-1,-10,-25,-7,3,-12,-33]],[7,[-2960,-1507,5,12,-4,12,-10,7,-5,1,-11,-4,-7,-10,0,-6,3,-10,11,-7,6,0]],[7,[-2913,-1524,-18,-6,6,-18,18,7]],[13,[-3340,-2271,-7,-18,142,-57,12,28,-3,1,26,60,3,23,-102,39,-1,-3,-8,3,-21,-55,-27,12,-12,-34]],[6,[-3391,-2344,-24,10,-12,-30,24,-9]],[5,[-3384,-2349,-4,-10,-4,2,-3,-10,4,-1,-3,-9,9,-6,4,2,3,8,3,-1,5,14,3,1,-2,6,-3,-2,0,2]],[8,[-3435,-2378,-14,6,-7,-18,14,-6]],[7,[-3440,-2427,3,-1,-3,-6,15,-6,2,5,2,0,17,40,-19,8]],[7,[-3281,-2437,-5,-4,-2,-6,3,-1,-7,-16,4,-1,-6,-13,18,-7,6,1,3,9,9,-4,3,4,17,-9,7,3,8,22,-5,2,5,13,-3,9,-9,4,-2,-2,-12,7,3,9,-3,6,-19,8,-14,-27,-2,-6]],[8,[-3278,-2597,6,15,-5,2,9,21,-20,8,-1,-2,-6,2,-3,-5,-5,2,-4,-10,-7,2,-6,-13,29,-12,-2,-4]],[8,[-3362,-2546,2,0,-4,-9,18,-7,4,9,1,-1,7,22,-18,7]],[6,[-3398,-2537,-4,-9,16,-7,4,10,3,-1,5,11,5,-2,5,14,-25,10,-12,-24]],[6,[-3468,-2543,6,-3,-1,-3,12,-5,2,4,5,-3,23,60,-10,3,-2,-5,-13,6]],[7,[-3429,-2523,3,-2,-4,-10,15,-6,4,10,3,-1,8,19,-21,9]],[7,[-3404,-2591,9,21,-14,6,-10,-21]],[10,[-3371,-2617,-13,6,-8,-20,13,-5]],[7,[-3362,-2683,-36,-26,32,-43,36,26]],[14,[-3367,-2666,45,-17,5,13,2,-1,7,24,-27,9,-6,-17,-20,7]],[7,[-3291,-2604,-22,9,-12,-30,22,-9]],[7,[-3393,-2764,24,15,-31,42,-70,-17,15,-58]],[7,[-762,-2564,0,26,-19,0,0,-26]],[11,[-721,-2625,-43,0,0,-36,7,0,0,-57,5,0,0,-27,30,0]],[7,[-587,-2663,-9,0,0,-12,9,0]],[7,[-599,-2663,-11,0,0,-12,12,0]],[6,[-732,-2573,-33,1,0,-23,32,0]],[24,[-709,-2527,0,96,-28,0,0,-6,-6,0,1,-46,5,0,0,-13,-43,0,0,-26,7,0,0,-6]],[9,[-585,-2475,1,16,-18,1,0,-16]],[8,[-499,-2477,-79,-1,1,-86,123,1,0,85,-33,0,0,19,-12,0]],[6,[-588,-2725,-38,-1,2,-28,17,0,0,13,19,0]],[7,[-708,-2805,-18,-11,34,-57,7,4,10,-16,65,38,17,-29,22,13,2,-5,76,44,30,-52,-75,-44,2,-4,-21,-13,17,-30,-65,-38,9,-16,-8,-4,32,-55,83,48,30,-52,-24,-14,8,-14,30,17,-8,14,8,5,-31,54,-10,-6,-8,15,-70,-41,-22,37,59,35,-4,7,14,8,-16,27,88,52,-8,14,10,5,-34,59,-10,-6,-8,14,-86,-50,-14,25,-17,-10,-5,9,-58,-34]],[6,[-462,-3190,-4,0,0,18,3,0,0,10,-24,1,0,-39,25,0]],[6,[-452,-3161,0,-24,10,0,0,3,12,1,8,0,0,-4,9,0,0,24]],[7,[-336,-3115,0,24,-15,0,0,-24]],[6,[-328,-3117,15,0,0,5,4,0,1,33,-20,0]],[6,[-337,-3168,0,-17,24,0,0,24,-18,0,0,-7]],[7,[-249,-3062,-20,0,0,-14,20,0]],[7,[-249,-3093,-20,0,0,-20,20,0]],[7,[-258,-2993,-11,0,1,-36,10,0,0,7,7,0,0,24,-7,0]],[7,[-232,-3059,-11,0,0,-13,20,0,0,9,-9,0]],[7,[-206,-2999,0,-24,19,0,-1,31,-16,0,0,-7]],[7,[-308,-2993,-24,0,0,-32,19,0,0,21,5,0]],[7,[-388,-2927,43,1,0,13,-21,0,0,7,-15,0,0,-4,-6,0]],[7,[-303,-2867,0,-13,14,0,0,13]],[7,[-336,-2823,0,13,-12,0,0,-13]],[6,[-388,-2817,25,0,0,20,-29,0,0,-10,4,0]],[7,[-259,-2803,-10,0,0,-28,4,0,0,-3,12,0,0,2,5,0,0,26,-11,0]],[7,[-249,-2713,-22,-1,0,-32,23,0]],[7,[-215,-2881,0,13,-13,0,1,-13]],[7,[-245,-2855,0,12,-28,0,0,-12]],[7,[-122,-2927,0,61,-61,-1,1,-61]],[7,[-40,-2792,-46,-2,0,-30,47,0]],[9,[-39,-2716,-40,0,-2,-40,43,0]],[7,[-85,-2854,0,-29,38,0,0,24,-6,5]],[7,[-18,-2884,-67,1,0,-25,44,0,0,12,23,0]],[7,[-22,-3051,0,-16,14,0,0,16]],[7,[-85,-3012,0,-8,25,0,0,8]],[7,[-85,-3e3,0,-12,36,0,0,12]],[7,[-150,-3091,-29,1,0,-32,29,0]],[7,[11,-3116,0,23,-24,0,0,-23]],[7,[59,-3166,-11,0,0,-21,11,1]],[7,[37,-3052,-20,0,0,-14,20,0]],[7,[25,-2993,0,-15,14,0,0,15]],[7,[69,-2968,16,0,0,22,-16,0]],[7,[76,-2977,0,-22,28,1,0,21]],[7,[159,-3164,-1,-28,16,3,1,21,-10,0,0,4]],[7,[280,-3095,0,-5,-9,0,0,-12,20,0,1,17]],[6,[298,-3092,0,-20,18,0,0,18,-6,0,0,6,-8,0,0,-4]],[6,[276,-3025,0,-14,28,-1,0,20,-24,0,0,-5]],[14,[314,-2968,0,20,-32,1,0,-21]],[7,[206,-3017,0,-13,25,-2,0,17]],[7,[221,-3053,0,-14,11,0,1,14]],[7,[212,-2934,0,-49,15,0,0,49]],[7,[219,-2855,0,-20,15,0,0,20]],[7,[283,-2919,-4,0,0,-7,19,0,0,-5,10,0,0,26,-25,0]],[8,[388,-2944,-19,1,-1,-16,20,-1]],[7,[392,-2836,-31,-1,1,-17,30,1]],[6,[267,-2729,1,-17,36,1,0,17]],[7,[182,-2833,18,0,0,29,-18,-1]],[7,[177,-2862,-20,0,0,-10,20,-2]],[7,[97,-2922,-6,0,1,9,-17,0,0,-19,21,-1]],[6,[31,-2893,27,0,0,17,-31,-2,0,-9,4,0]],[7,[26,-2838,-12,0,0,-26,31,0,0,26,-3,0,1,8,-17,1]],[7,[15,-2826,12,0,2,2,-2,16,-12,1]],[7,[74,-2646,-13,0,0,-18,37,2,0,15,-6,0,0,3,-18,0]],[7,[37,-2609,-12,0,0,-17,12,0]],[7,[26,-2580,0,-14,10,0,0,14]],[7,[23,-2545,13,0,-1,21,-12,0]],[8,[56,-2521,0,-17,41,0,0,17]],[5,[95,-2570,0,20,-32,-2,0,-10,6,0,0,-8]],[7,[71,-2600,26,0,0,19,-27,0,0,3,-17,0,0,-22,14,0,0,-2,4,0]],[3,[189,-2495,-30,0,0,-16,30,0]],[8,[160,-2664,-1,-18,15,0,0,17]],[9,[274,-2717,19,1,-1,19,-19,-1]],[6,[271,-2684,32,-1,1,19,-32,1]],[7,[372,-2693,-16,0,0,-26,4,0,0,-32,17,0,0,27,-4,0]],[7,[368,-2647,0,63,-15,0,0,-95,18,0,0,32]],[8,[304,-2638,-12,0,0,5,-17,-1,1,-22,28,0]],[2,[377,-2506,-23,0,0,-32,23,0]],[4,[344,-2533,0,28,-22,0,0,-28]],[4,[269,-2505,0,18,-29,0,0,-18]],[7,[238,-2518,0,-18,30,0,0,18]],[3,[238,-2465,0,22,-24,0,0,-22]],[4,[203,-2465,0,26,-19,0,0,-26]],[4,[249,-2469,19,0,0,26,-19,0]],[5,[331,-2488,17,1,-1,12,-17,-1]],[7,[356,-2441,0,-29,18,0,0,29]],[4,[325,-2468,20,0,0,22,-20,0]],[4,[176,-2484,13,0,0,13,-13,-1]],[4,[174,-2471,0,31,-23,0,0,-31]],[7,[30,-2308,-20,0,0,-24,22,0,0,22]],[7,[-78,-2259,0,-124,11,-3,75,2,3,6,-1,116,-1,4,-6,2,-78,0]],[7,[-179,-2462,57,0,0,27,-8,0,0,9,-40,0,0,-9,-9,0]],[7,[-122,-2496,0,34,-57,0,0,-34]],[5,[-4,-2521,-31,0,-1,-20,32,0,0,7,6,0,0,7,-6,0]],[7,[-85,-2547,0,-30,67,0,0,29]],[7,[-85,-2577,0,-30,77,0,0,30]],[7,[-49,-2706,-22,0,1,-10,21,0]],[7,[-16,-2607,-69,0,0,-30,69,0]],[7,[-122,-2679,1,35,-61,0,0,-24,10,0,0,-11]],[7,[-182,-2644,61,0,0,35,-44,0,0,-8,-17,0]],[7,[-122,-2542,-36,0,0,-32,36,0]],[7,[-158,-2542,36,0,0,38,-36,0]],[6,[-226,-2546,-14,0,0,-16,34,0,0,16,-15,0,0,2,-5,0]],[7,[-186,-2690,-24,0,0,-59,24,0]],[7,[-323,-2623,-9,0,1,-15,4,1,0,-9,8,0,0,3,6,0,-1,15,-8,0]],[7,[-320,-2664,-13,0,0,-15,13,1]],[5,[-342,-2532,-22,0,1,-41,21,0]],[5,[-312,-2532,-18,0,0,-30,23,1,-1,17,-4,0]],[5,[-275,-2505,-29,0,0,-30,23,0,0,7,5,0]],[4,[-338,-2513,-25,0,1,-16,25,1]],[4,[-368,-2504,-23,0,0,-66,23,0]],[4,[-369,-2439,-22,0,0,-55,22,0]],[4,[-350,-2483,-15,0,0,-15,16,0]],[5,[-339,-2445,-19,0,0,-29,19,0]],[3,[-279,-2436,-21,0,0,-50,21,0]],[4,[-309,-2436,-22,0,0,-51,21,0]],[7,[-220,-2456,14,0,0,16,-33,0,0,-16,19,-2]],[3,[-274,-2341,0,-42,9,0,0,41]],[24,[-174,-2351,16,12,20,4,-1,143,-193,-2,0,-7,-15,0,1,-39,25,1,1,-6,-4,0,0,-31,4,0,0,-39,13,0,0,3,5,0,1,-19,73,0,0,-4,32,0,0,5,6,0,1,4,3,0,0,-28,7,-5]],[7,[-371,-2182,0,-12,193,1,0,12,15,0,0,84,-10,0,0,16,-198,-2,0,-19,-10,0,1,-80]],[1,[-343,-1832,0,-12,24,-1,0,13]],[4,[-20,-1913,-63,0,0,-31,76,-1,0,15,-13,0]],[7,[-80,-2197,0,-43,20,0,0,-6,65,0,0,19,99,0,-1,78,-5,3,-62,-1,-5,-2,-5,-6,-2,-10,-79,2,0,-6,-11,0,0,3,-6,0,0,-18]],[9,[149,-2145,-1,-227,264,3,-1,112,2,0,1,15,-10,0,0,24,-101,73]],[5,[19,-1515,-26,0,0,-45,23,0,0,31,3,0]],[7,[-369,-1520,-1,-263,224,0,0,8,-3,0,0,57,-11,11,-31,0,0,64,-11,11,-38,0,0,76,-11,0,0,25,-12,0,0,11]],[12,[-626,-1296,12,-10,-77,-96,6,-5,8,10,70,-56,112,2,36,44,9,-7,4,6,-11,9,8,9,-142,114,-8,-10,-11,10]],[8,[-639,-1894,0,-31,195,0,0,47,-160,0,0,-11,-13,-1,0,-4]],[7,[-576,-2083,0,-80,129,1,0,50,-30,30]],[7,[-684,-2134,0,-17,30,-30,-6,-6,44,-44,6,6,17,0,16,-16,4,0,1,-8,9,0,13,14,0,6,-16,17,1,49,-11,0,0,46,-49,-1,0,35,-18,0,0,-35,-26,0]],[7,[-1079,-1851,-3,-12,5,-1,104,-21,142,-21,13,112,-101,12,-141,29,-25,-96]],[7,[-1060,-1753,-38,9,-27,-108,43,-11,3,12,-6,2]],[7,[-563,-1719,124,0,2,173,-41,0,0,27,-85,0,0,7,-48,0,0,-113,-6,0,0,-25,-97,-1,0,9,-5,9,-8,3,-4,36,-162,59,-13,13,-6,16,4,20,12,14,20,6,21,74,57,0,-103,57,-10,-3,-6,-8,2,-18,-33,-124,-19,-34,-25,-24,-4,2,-3,-9,4,-1,-25,-18,-24,-23,-17,-11,-12,-19,-9,2,-24,-91,16,-4,-1,-3,-10,2,-4,-12,9,-2,1,6,74,-19,-4,-15,30,-6,3,13,60,-15,3,11,16,-4,67,1,0,-21,38,1,0,-7,7,0,1,-45,55,1,0,-12,91,1,0,-7,21,0,0,15,-7,0,-1,49,39,0,0,54,30,2]],[13,[-855,-1392,-21,-74,13,-4,156,0,0,14,6,0,0,65]],[16,[-598,-953,-20,2,-38,-48,11,-9,-23,-30,-12,9,-40,-52,56,-44,22,13,10,12,100,56,-39,71]],[94,[-526,-1148,-59,47,-57,-71,-42,33,-8,-10,-3,3,-18,-21,-12,-7,0,-3,30,-37,-29,-35,-14,3,-9,-29,4,-2,-54,-69,47,-37,26,34,12,-9,20,25,13,-6,16,20,6,-19,14,3,-3,19,48,61,-5,10]],[80,[91,-1115,43,44,-44,42,-14,-14,-29,28,-26,-27,-14,14,-14,-14,-14,14,-42,-42,-47,0,-41,41,-15,-15,-28,28,-27,-28,-13,14,-42,-42,42,-41,12,12,28,-28,15,14,215,0,13,-14,28,28]],[13,[-122,-1155,-79,0,0,-9,-15,0,0,-14,15,0,0,-10,3,0,0,-20,25,0,0,-12,55,0,0,12,5,0,0,21,-9,0,0,9,15,0,0,15,-15,0]],[7,[-67,-1344,-1,-100,15,0,0,-12,167,-1,1,15,12,0,1,110,-14,1,0,12,13,-1,0,4,-13,0,0,12,13,0,1,11,12,0,1,99,-14,0,0,16,-161,0,0,-9,-7,0,-2,5,-9,-2,0,-5,4,-2,0,-6,-6,0,-2,-4,0,-105,10,0,0,-15,5,0,0,-10,-13,0,0,-13]],[22,[318,-1174,-67,2,-3,-120,66,-2]],[7,[258,-1132,41,-1,33,29,0,-6,7,0,10,8,0,8,-7,0,34,33,0,42,-41,0,-11,-10,-28,0,-26,-24,0,-28,-11,-10]],[15,[123,-956,-1,89,-62,-1,0,-20,-4,-4,-28,0,-6,-6,-12,11,5,6,0,14,-24,0,0,-14,3,-3,-19,-19,-4,5,-20,0,1,-30,18,1,3,4,19,-20,0,-15,25,0,0,15,36,0,6,7,1,-21]],[2,[-145,-646,-14,15,-10,-10,8,-9,-4,-4,6,-6]],[5,[-39,-763,-9,-21,14,-4,13,-10,17,1,8,5,5,9,1,12,-4,11,-7,7,-9,3,-11,0,-10,-5]],[7,[212,415,-20,5,-10,-40,21,-5]],[2,[-275,289,10,0,0,5,13,0,0,22,-23,0]],[12,[-531,508,-61,14,-7,-42,-23,2,-10,-13,-4,-21,3,-18,6,-10,24,-2,1,-42,62,4,1,-15,5,1,1,-11,-5,-7,-9,6,-2,-2,25,-15,15,-4,31,2,29,14,15,16,-2,2,-7,-8,-6,6,-1,10,71,9,32,-4,52,-12,5,30,2,-1,4,5,7,23,-2,20,-4,10,-2,0,-2,32,-53,-6,-26,1,-99,25,9,33,-37,9,-8,-33,-27,7]],[61,[-788,438,-69,-24,25,-65,-19,-13,24,-38,-42,-27,25,-39,35,23,6,-9,42,4,35,23,-1,13,42,4,-6,43,-50,-4,1,36,10,52,-46,12,-5,-8]],[3,[-1246,205,-6,15,-45,-21,9,-20,25,12,-2,5]],[7,[-1841,477,-35,49,-88,-63,12,-17,6,-2,8,6,11,-16,11,9,10,-14]],[7,[-1510,161,-42,61,-120,-81,41,-60,-64,-43,37,-53,62,42,7,-9,35,24,-18,26,37,25,24,-36,52,35,-46,67]],[7,[-1748,65,-33,39,-69,-58,108,-128,69,57,9,17,-10,4,1,5,-11,3,-1,-6,-3,6,-7,-6,-12,17,-29,-24,-41,49]],[10,[-1763,-103,-39,51,-221,-166,36,-47,9,-8,8,0,40,25,28,15,65,43,23,26,50,41,5,9]],[22,[-2688,-724,78,-30,32,81,-78,30]],[7,[-2309,-575,-102,111,-84,-75,85,-104,8,-6,10,-5,83,69]],[7,[-2322,-360,-59,-45,93,-123,21,16,7,-9,19,14,-7,9,19,15]],[7,[-2344,-455,-8,11,-18,-13,8,-11]],[7,[-2563,-521,111,100,-109,120,-111,-100]],[3,[-2583,-186,98,70,-18,24,-5,-3,-87,121,-165,-117,31,-43,27,19,-7,10,24,17,55,-76,-32,-23,21,-30,53,37]],[7,[-2509,-54,55,39,-68,93,-63,-46,10,-14,2,2,50,-68,6,4]],[7,[-2497,-46,40,-56,99,71,-34,47,-9,-6,-7,10,6,4,-66,92,-54,-38,26,-35,11,8,-2,3,5,4,10,-2,3,-4,-4,-3,45,-61,3,3,6,-7,-3,-9,-21,-16,-9,2,-12,17]],[5,[-2355,24,23,-33,31,21,-24,33]],[7,[-2381,-405,59,45,-88,113,-59,-44]],[11,[-2225,-355,-44,-32,71,-97,29,21,-3,4,7,5,-6,9,13,-4,16,-1,13,4,11,7,7,11,2,11,-6,19,16,10,-2,4,-16,-3,-4,10,2,1,-47,64,-32,-22,6,-8,-5,-3,-2,2,-12,-8,5,-6,-11,-8]],[6,[-2350,169,-36,-26,25,-35,42,30,4,-5,23,16,4,-5,41,29,-4,6,23,16,-2,3,30,22,-30,41,-23,-17,-9,14,-8,-6,-3,5,-89,-63,14,-20,-4,-2]],[6,[-2165,114,4,-7,37,23,-25,38,-38,-25,20,-30]],[5,[-1948,249,-27,38,-44,-31,28,-38]],[6,[-2048,239,-80,-56,26,-37,61,42,1,-3,23,16,-23,32,-2,-1]],[6,[-1941,312,-28,-21,27,-38,29,21]],[7,[-2255,386,70,50,-23,32,-13,-7,-1,2,-48,-34,2,-3,-6,-4,2,-2,-5,-4]],[9,[-2506,261,-13,-9,65,-88,86,63,-8,10,8,6,8,-10,90,66,-54,72,-16,-11,-5,6,-15,-11,4,-5,-3,-2,26,-36,3,2,2,-3,-1,-6,-3,-2,-1,2,-49,-34,6,-9,-14,-10,-6,8,-48,-34,1,-3,-3,-2,-5,1,-2,3,2,2,-25,35,-4,-2,-3,4,-16,-12]],[5,[-2537,216,-24,-14,9,-16,10,6,3,-5,15,9]],[7,[-2635,39,-18,24,-13,-9,17,-25]],[4,[-2666,18,11,8,-22,31,-14,-10,14,-19,3,2]],[11,[-2524,435,-86,-61,61,-86,15,10,-6,7,16,12,-3,5,3,2,-26,37,-3,-2,-1,2,0,6,3,2,2,-3,49,35,-6,8,13,10,6,-9,59,43,3,-4,14,10,-3,4,14,10,-3,5,6,5,-6,9,-5,-3,-4,5,-3,-2,-10,13,-88,-62,8,-10,-12,-8]],[11,[-2722,529,196,140,-23,32,-78,-56,-38,52,-39,-29,36,-50,-45,-32,-33,45,-33,-24]],[5,[-2532,478,51,37,-32,46,-23,-17,-37,52,-55,-40,37,-51,26,18]],[3,[-2472,611,-25,-17,29,-42,10,7,9,-12,15,10]],[7,[-2392,712,-14,-10,13,-23,2,1,4,-5,15,10]],[4,[-2416,694,-15,-11,20,-26,15,11,-5,6,2,1,-12,16,-1,-2]],[7,[-2427,647,-27,-19,11,-14,26,20]],[7,[-2450,676,-25,-18,9,-12,25,18]],[7,[-2312,1379,10,-2,14,6,1,4,-12,3,-2,-7,-28,7,-8,-3,-4,1,3,7,-10,5,-4,-6,-15,6,-9,-3,-3,1,3,7,-11,5,-3,-7,-16,7,-7,-5,-3,1,3,7,-12,4,-2,-7,-20,6,-5,-6,-2,0,1,7,-12,2,-1,-7,-23,5,-7,-4,2,7,-12,4,-2,-7,-21,6,-8,-4,2,7,-12,3,-2,-6,-20,6,-7,-6,-3,1,2,7,-12,4,-1,-7,-21,6,-7,-6,-3,1,2,8,-11,3,-2,-7,-24,7,-3,-13,11,-3,2,6,29,-8,7,5,6,-2,-2,-6,11,-3,2,6,19,-5,6,5,4,-1,-2,-7,11,-4,2,7,19,-5,6,4,3,-1,-2,-7,11,-3,2,7,20,-6,6,4,3,0,-2,-7,11,-2,1,7,24,-6,5,7,2,-1,-2,-7,11,-3,3,7,20,-7,6,5,3,-1,-3,-6,11,-5,2,6,17,-7,9,3,4,-1,-3,-7,11,-4,3,6,16,-7,7,4,5,-2,-4,-6,10,-6]],[6,[-2394,1371,-36,9,-11,-40,37,-9]],[7,[-2348,1329,9,15,-12,3,-3,-7,-1,-9]],[8,[-2324,1240,-26,1,-1,-22,3,0,0,3,23,-1]],[10,[-2468,1138,-37,9,-38,-149,9,-2,-7,-30,44,-11,2,11,93,-24,-3,-11,124,-31,19,74,65,-16,1,5,15,-3,6,2,4,5,12,44,5,-1,32,125,-6,2,11,42,-2,10,-5,4,-77,20,-9,-36,-73,18,-14,-52,-54,14,-5,-18,-95,23,-4,-18,-11,3]],[12,[-2305,1232,-6,-23,26,-6,6,22]],[14,[-2348,1304,23,-6,5,14,11,19,20,17,16,7,33,4,27,-6,12,-7,17,27,-15,9,-31,8,-34,0,-24,-7,-27,-14,-23,-22,-13,-24,-6,-20,8,-2]],[9,[-2137,594,13,10,-56,73,-86,-60,7,-10,-10,-7,-6,8,-88,-61,54,-76,14,9,2,-2,17,12,-4,4,4,3,-26,37,-2,-2,-3,3,1,5,3,2,2,-2,49,34,-6,9,12,8,5,-7,50,34,-2,3,3,3,5,-1,3,-4,-3,-2,26,-35,3,2,4,-5,17,12]],[13,[-1595,884,-323,99,-41,-131,82,-25,1,3,17,-5,4,12,111,-35,3,10,71,-22,5,16,13,-4,2,6,28,-9,10,31,47,-15,15,46,-4,6,-42,13]],[1,[-1535,807,17,-3,4,21,-17,4]],[3,[-1399,1024,-75,17,-2,-6,-14,3,-3,-12,15,-4,-2,-5,75,-17,2,5,14,-3,3,12,-14,4]],[11,[-1462,1148,5,23,-39,9,-70,-41,-12,-39,25,-7,1,5,29,-9,22,1,18,12,7,10,9,37]],[4,[-1225,1260,11,44,-64,15,-11,-44]],[6,[-1335,1267,16,65,-124,31,-10,-40,6,-1,-17,-71,-11,3,-4,-2,-2,-8,7,-8,101,-25,16,62]],[6,[-1508,1284,21,87,-122,30,-31,-121,39,-9,8,33]],[7,[-1681,1356,57,-14,5,20,-15,4,10,40,-42,10]],[10,[-1694,1e3,-5,-18,95,-28,2,7,15,-4,-2,-8,104,-31,-1,-6,11,-3,8,27,-6,2,11,38,4,-1,7,22,-41,12,-13,-44,-53,16,-1,-2,-6,2,-3,5,2,7,3,-1,11,34,-38,11,-11,-34,2,-1,-2,-6,-6,-3,-6,2,1,2,-38,11,14,44,-39,12,-7,-21,3,-1,-13,-43]],[7,[-1598,1042,-30,9,-5,-20,29,-8]],[11,[-1802,1014,38,-12,5,18,-6,2,1,4,5,-2,12,40,2,-1,6,20,-22,8,-1,-4,-17,5,-12,-39,-141,43,10,33,-5,2,2,6,-33,10,-17,-58,6,-2,-1,-3,-7,2,-6,-18,53,-15,1,2,14,-5,114,-34]],[7,[-1785,1383,-16,-63,62,-15,8,31,-40,10,8,32]],[7,[-1863,1336,62,-16,16,63,-62,15]],[7,[-1892,1343,29,-7,15,58,-29,8]],[7,[-1711,1533,-64,15,-15,-62,64,-15]],[6,[-1837,1592,-20,-76,19,-5,-2,-5,13,-3,3,9,23,-6,15,60,-13,4,3,12,54,-14,5,18,14,-4,-1,-4,12,-3,4,14,-13,3,-2,-5,-5,2,2,9,-5,1,1,5,-57,14,-12,1,-12,-4,-11,-7,-6,-9,-2,-9]],[7,[-1620,1748,-168,42,-11,-44,118,-29,-20,-81,49,-12]],[6,[-1615,1790,25,105,-73,18,-26,-105]],[7,[-1531,1822,-25,7,-12,-48,25,-6]],[6,[-1566,1726,-15,4,-3,-10,-3,1,-9,-34,-5,1,-6,-22,5,-1,-10,-36,4,-1,-3,-11,16,-4,3,11,22,-6,8,36,12,-3,5,21,-12,3,10,37,-21,5]],[7,[-1589,1435,49,-13,31,126,-27,7,-16,-62,-21,5]],[7,[-1480,1474,-45,12,-15,-64,62,-15,16,60,-19,5]],[5,[-1297,1489,-33,9,-16,-60,73,-20,5,16,-41,12]],[8,[-1184,1581,-6,-25,-16,-10,-72,18,-10,-37,95,-26,34,22,13,48]],[4,[-1166,1619,0,-9,15,0,1,8]],[3,[-1188,1626,0,-9,14,-1,0,9]],[6,[-1345,1800,-36,9,-10,-45,-2,1,-5,-20,2,0,-3,-13,57,-13,0,-2,27,-7,1,2,53,-15,9,35,-27,7,0,3,-54,11,1,2,-13,4,-6,6]],[7,[-1198,1734,-19,6,-14,-51,20,-5]],[9,[-1177,1740,12,54,-31,7,-12,-54]],[4,[-1487,1805,-29,8,-11,-41,29,-8]],[4,[-1464,1805,-14,3,-13,-54,14,-4]],[7,[-1375,2109,-110,29,-28,-107,112,-29,-22,-85,42,-11,22,85,103,-26,13,50,-22,6,3,8,-21,6,13,48,-62,16,23,89,-59,15,-14,-55,17,-4]],[1,[-1219,1903,-28,0,0,-9,28,-1]],[7,[-1621,2022,-13,-62,56,-13,22,102,-43,9,1,5,-15,4,-2,-6,-7,1,5,20,-31,6,-13,-57]],[4,[-1846,2252,-3,-48,24,-1,2,47]],[5,[-2067,1960,7,27,-82,21,-7,-28]],[7,[-2003,1839,-84,20,-28,-116,83,-19,10,40,18,-4,9,36,-17,4]],[7,[-2075,1692,-50,13,-5,-21,49,-12]],[7,[-2038,1611,16,65,-20,5,-17,-65]],[7,[-2009,1545,30,120,-20,5,-30,-120]],[7,[-1918,1565,-33,8,-3,-11,33,-9]],[7,[-2225,1624,-66,16,-5,-20,66,-16]],[7,[-2215,1662,-65,16,-5,-20,65,-16]],[7,[-2198,1723,-66,17,-5,-20,66,-17]],[7,[-2208,1687,-66,16,-5,-20,66,-17]],[7,[-2129,1706,-65,16,-5,-20,65,-17]],[4,[-2299,1750,-62,15,-15,-61,61,-16]],[8,[-2375,1482,13,45,-113,30,-12,-44]],[6,[-2634,2215,-14,1,-2,-24,11,-1]],[4,[-2654,2219,-17,2,-4,-29,16,-1,0,4,2,-1]],[7,[-2651,2282,-1,-35,16,0,0,35]],[6,[-2600,2226,0,47,-24,0,0,5,-7,0,-1,-50]],[3,[-2605,2370,-10,-30,18,-5,7,30]],[7,[-2525,2427,-4,-12,12,-4,4,12]],[7,[-2498,2632,20,-11,0,-20,-10,-41,2,-3,-2,-9,6,1,-12,-54,-6,2,-3,-11,-4,0,-6,-27,88,-20,7,30,-27,6,2,8,-6,1,13,57,-10,2,1,5,26,-7,2,-17,6,-4,1,-6,28,4,3,10,-1,18,5,0,4,11,9,43,-5,1,3,12,6,4,-1,4,5,2,-13,26,-5,-3,-2,4,-5,-3,-13,5,2,6,-48,21,-20,-16,-12,7,-2,-4,-5,3]],[3,[-2481,2429,-6,-27,28,-7,7,27]],[8,[-2389,3053,240,-64,8,30,-3,1,32,119,12,-3,7,24,-13,3,1,2,9,-2,23,89,-9,2,1,3,13,-3,10,37,-13,3,6,21,-16,5,8,30,-16,5,2,5,-195,52,-10,-37,-45,12,-2,-9,-12,3,-2,-8,12,-3,-6,-22,-9,3,-4,-15,9,-2,-3,-12,35,-10,-5,-19,-33,9,-40,-149,6,-1,-11,-42,-16,5,-12,-44,43,-11]],[7,[-2375,2914,-17,-36,17,-8,17,36]],[7,[-2545,3162,-4,-10,23,-10,5,11]],[7,[-2522,3177,-17,7,-7,-18,26,-9,4,10,-9,3]],[7,[-2467,3377,-9,-30,12,-4,7,27,-2,4]],[7,[-2466,3482,31,-13,4,8,-4,2,1,2,-9,4,-1,-2,-19,8]],[7,[-2432,3482,4,9,-27,12,-4,-9]],[7,[-2412,3563,6,15,-32,14,-6,-15]],[7,[-2424,3508,4,11,-27,12,-5,-12]],[7,[-2441,3500,13,-3,4,9,-29,12,-4,-9,17,-7]],[6,[-2290,3703,-30,13,-9,-21,30,-13]],[7,[-2551,3715,-9,-19,13,-6,9,19]],[6,[-2673,3630,-31,-115,87,-40,51,192,-45,12,-2,-7,-41,9,-6,-24,11,-3,-7,-28]],[7,[-2385,3937,-1,-17,211,-12,2,37,-24,1,-57,38,-7,-9,-27,2,-37,23]],[7,[-2043,3976,0,-12,30,0,0,12]],[7,[-2013,3978,0,13,-29,0,0,-13]],[7,[-1929,3876,-37,-1,0,-11,37,1]],[7,[-1947,3601,-34,2,-8,-121,133,-9,8,113,-14,1,1,6,-27,2,-5,-78,-7,1,0,6,-39,2,-1,-6,-8,0,5,74,-5,1]],[6,[-2124,3538,5,19,-37,7,-3,-17,12,-4,-5,-1,-13,8,-17,-20,39,-30,4,8,8,-7,5,6,-5,5,6,8,-7,6]],[7,[-1743,3749,-90,6,0,5,10,0,0,10,-40,2,-1,-10,9,0,0,-5,-61,4,1,8,-18,1,1,11,-69,5,-3,-39,9,0,-1,-8,14,-1,-8,-104,-15,3,-2,-39,9,-1,1,5,5,0,1,10,-6,0,1,16,244,-17]],[7,[-1810,3858,26,0,0,9,-26,0]],[7,[-1811,3940,24,-1,0,6,-24,0]],[7,[-1748,3972,0,-12,30,0,0,12]],[7,[-1217,3956,16,0,0,43,-17,0]],[8,[-1250,3898,-10,-4,10,-23,24,10,-10,23,-11,-4,2,-6,-2,-1]],[12,[-1167,3521,-94,23,-19,-74,94,-23,1,4,26,-6,-1,-4,94,-23,18,74,-93,23,-1,-5,-26,6]],[6,[-1383,3376,-82,0,0,-75,-6,0,0,-61,88,1,-1,97,10,0,0,27,-9,-1]],[12,[-1134,3180,-1,69,-168,0,0,-70]],[8,[-1441,3113,-56,0,-1,-41,-6,0,0,-17,5,0,0,-10,2,0,0,-29,57,0,0,31,6,0,0,35,-7,0]],[11,[-1586,2987,-6,5,-39,-46,35,-28,39,46,-7,6,-5,-6,-21,17]],[6,[-1541,2943,-10,8,-56,-67,43,-35,56,67,-10,7,5,5,-24,20]],[7,[-1610,2514,-7,-35,12,-2,5,20,-4,1,3,14]],[7,[-1577,2518,-10,-47,19,-4,10,47]],[10,[-1562,2301,-2,-6,49,-12,2,7,6,-2,7,31,4,-1,9,32,-4,1,7,29,-6,2,2,7,-48,12,-2,-6,-7,2,-8,-30,-3,1,-9,-35,4,-1,-7,-30]],[6,[-1280,2597,-1,13,3,12,-6,2,14,53,2,-1,5,20,-93,23,-30,-119,96,-24,3,12]],[5,[-1281,2522,-57,15,-10,-40,57,-15]],[7,[-982,2627,-110,28,-17,-67,50,-13,-6,-21,18,-5,7,28,8,-2,3,14,35,-9]],[4,[-820,2585,-37,11,-8,-31,42,-12,9,32,-5,2]],[6,[-829,2539,-9,-33,18,-5,-13,-44,25,-7,22,78]],[5,[-856,2495,-23,5,-6,-29,23,-5,3,12,3,0,3,12,-4,1]],[6,[-834,2398,-6,2,-10,-40,103,-28,11,40,-22,6,2,5,-59,16,-2,-6,-6,2,3,11,-12,3]],[7,[-676,2515,-36,9,-2,-10,8,-2,-2,-9,27,-7]],[3,[-589,2433,-15,4,-8,-34,15,-4]],[4,[-618,2350,-14,3,-4,-14,-14,3,-4,-18,40,-10,0,-2,9,-3,5,21,-22,5]],[5,[-448,2489,-52,-3,-3,-15,55,-4,3,17]],[2,[-474,2501,-35,10,-5,-19,38,1]],[11,[-430,2722,-60,14,-14,-59,19,-4,-5,-21,19,-4,-5,-19,60,-15,15,59,-19,5,3,15,-3,6,-15,3]],[12,[-741,2817,-14,3,-20,-78,101,-25,19,79,-14,3,-3,-13,-73,18]],[6,[-529,3126,-42,10,-6,-25,42,-10]],[10,[-550,3258,-78,19,-3,-13,-6,2,-4,-18,6,-1,-3,-13,78,-19,3,13,6,-2,5,17,-7,2]],[10,[-949,2770,-48,11,-8,-31,90,-22,29,118,-53,13,-7,-30,10,-3]],[7,[-1056,3249,-50,0,-1,-50,51,0]],[7,[-953,3470,-44,11,-15,-62,44,-10]],[11,[-929,3186,1,211,-77,0,-1,-210]],[6,[-863,3503,-6,2,-9,-35,6,-2,-1,-4,19,-5,2,5,34,-8,9,34,-35,9,1,5,-19,5]],[6,[-984,3992,-8,8,-17,-17,18,-18,17,17,-8,8,-5,-5,-2,2]],[7,[-913,3989,-10,-5,10,-21,18,6,-1,2,6,3,-11,22,-10,-5,4,-7,-3,-1]],[7,[-832,3782,-11,-22,19,-8,6,9,4,12]],[8,[-408,3839,9,-2,3,9,-4,4,-8,-3,0,29,-62,0,0,-30,-6,0,-2,3,-3,-2,1,-10,10,2,0,-27,62,0]],[6,[-329,3375,7,5,18,-5,5,17,-15,4,4,13,-49,12,-3,-12,-28,7,-16,-61,3,-1,-4,-16,11,-3,-2,-7,23,-4,14,6,9,15,17,-5,9,31,-9,2,2,3]],[7,[-190,3553,-18,4,-4,-17,11,-3,1,6,7,-2]],[6,[-256,3479,17,-2,10,61,-24,4,-4,-45,-3,1,-2,-14,7,-1]],[7,[219,3985,-30,2,0,-17,30,-2]],[6,[351,3994,-13,2,-2,-27,16,-1,2,20,-4,0]],[6,[352,3910,-2,-27,3,0,-1,-7,14,-1,3,34]],[7,[327,3900,-3,-39,18,-2,4,39]],[6,[281,3897,-2,-23,18,-2,2,19,-4,0,0,9,-11,1,0,-4]],[7,[324,3899,-21,2,-2,-30,3,0,-1,-5,17,-2]],[6,[278,3902,-21,2,-2,-24,21,-2]],[7,[238,3918,-1,-16,12,0,1,15]],[7,[365,3752,-33,3,2,18,-37,4,-10,-105,58,-6,3,34,11,-1,0,20,11,-1,1,10,33,-3,6,68,-40,4]],[7,[363,3575,5,-8,10,-1,7,6,1,9,-5,7,-9,2,-8,-6]],[7,[282,3578,7,-11,11,7,-7,11]],[7,[128,3335,-5,-18,21,-6,3,13,9,-2,8,27,-10,3,3,12,-23,7,-10,-35]],[9,[214,3252,1,6,13,-3,4,17,-13,3,2,7,-35,8,1,5,-13,4,-1,-6,-88,21,-17,-76,-5,1,-3,-13,5,-1,-3,-12,29,-6,2,11,23,-5,-1,-6,8,-2,3,5,3,0,5,25,-35,8,8,34]],[7,[192,3254,-27,6,-2,-8,27,-6]],[7,[220,3220,59,-13,3,12,3,0,14,60,-3,1,3,12,-55,13,-3,-13,-4,1]],[8,[284,3012,-122,30,-8,-35,-4,1,-1,-12,5,-2,1,-28,5,-11,11,-19,13,-14,23,-12,32,-8,1,3,23,-5,5,21,6,-2,8,32,10,-2,-3,-15,3,0,-8,-36,18,-4,-2,-9,11,-2,4,15,11,0,3,-4,9,-4,11,4,1,13,-1,4,2,1,7,22,-5,1,6,22,-4,1,2,6,13,8,2,7,-8,12,-12,3,-10,-8,-4,2,1,9,-27,7,-4,-12,-27,7]],[6,[56,3138,-3,-12,61,-15,2,10,25,-6,14,58,-26,7,1,2,-8,2,-1,-4,-45,11,1,4,-8,2,-2,-10,-8,2,-7,-22,3,-1,-7,-26]],[7,[-57,3254,-48,11,-18,-75,3,-1,-3,-14,24,-5,1,7,17,10,7,-2,6,23,-3,5,2,6,3,-1]],[10,[-174,2701,8,30,-93,23,15,62,-14,4,5,20,15,-4,23,89,-16,4,2,7,-76,19,-23,-88,42,-11,-6,-26,-21,5,-14,-57,16,-5,-20,-78,15,-4,5,22,46,-11,-5,-23,84,-21,6,23,9,-2,5,20]],[6,[-97,2713,-18,-73,198,-48,18,73]],[6,[-392,2394,30,-8,19,76,-30,8]],[3,[-238,2382,-40,9,-4,-19,41,-8]],[6,[-204,2338,-7,-29,44,-10,2,8,6,-2,4,3,2,6,10,-3,4,16,20,-5,-6,-24,23,-6,7,26,-9,2,6,21,-12,3,5,19,-33,8,-4,-25,-63,15,-5,-21]],[11,[-188,2431,-9,-32,63,-17,8,33]],[3,[-77,2403,-6,-26,14,-3,6,26]],[10,[109,2350,-70,18,-9,-38,69,-18]],[9,[270,2508,-393,98,-16,-63,35,-9,-11,-43,127,-32,11,45,32,-8,-12,-49,11,-3,-2,-8,9,-2,2,6,19,-5,10,32,88,-21,3,20,72,-19]],[6,[202,2201,1,6,29,-7,-2,-6,12,-3,31,127,-13,3,-2,-6,-26,6,2,7,-12,3,-11,-43,-10,3,9,38,-11,3,-10,-38,-11,3,9,37,-11,3,-29,-116,11,-3,8,29,10,-2,-7,-30,13,-3,7,29,10,-2,-9,-35]],[7,[225,2303,-19,-76,32,-8,19,76]],[4,[124,2275,-20,4,-11,-49,20,-5]],[2,[50,2302,-24,6,-5,-18,24,-6]],[2,[63,2242,20,-4,3,15,-20,5]],[11,[151,2050,27,107,-181,45,-26,-108]],[5,[-2,1948,-12,-46,23,-6,12,47]],[9,[52,1885,32,-8,16,64,-33,7]],[7,[84,1877,29,-7,15,63,-28,8]],[7,[161,1874,7,-2,3,3,22,-7,20,0,24,6,22,15,12,16,7,-3,4,7,10,27,2,24,-98,21,-10,-7]],[12,[227,2152,-29,-116,6,-10,170,-43,9,5,29,118]],[7,[341,1815,31,126,-64,14,-8,-31,-11,3,-11,-25,-7,3,-12,-16,-22,-15,27,-42]],[7,[236,1663,61,-16,32,125,-63,15]],[7,[266,1787,-63,15,-16,-65,10,-2,-11,-43,-5,2,-4,-17,59,-14]],[7,[316,1533,-15,-61,59,-14,8,31,6,-1,4,16,-4,1,3,13]],[14,[106,1652,-32,-125,102,-27,0,2,81,-21,32,125]],[8,[9,1375,14,-3,4,17,8,-2,20,77,-9,2,5,17,-14,4,-5,-18,-7,2,-20,-76,8,-2]],[15,[52,1632,8,32,-52,14,-8,-32]],[9,[-2,1723,74,-18,15,62,-74,18]],[7,[178,1741,-50,12,-5,-21,4,-1,-9,-39,46,-11]],[7,[203,1802,-59,15,-16,-64,60,-13]],[7,[34,1812,61,-15,8,32,-61,14]],[7,[24,1782,63,-15,8,30,-63,15]],[14,[-51,1746,26,107,-45,11,-5,-21,-2,0,-19,-86]],[15,[-149,1840,-52,13,-8,-34,52,-13,2,9,9,-3,4,17,-9,3]],[7,[-25,1684,-14,-52,28,-7,14,52]],[1,[-43,1561,-14,3,5,20,-6,2,-7,-29,20,-5]],[14,[29,1549,11,43,-40,10,3,8,-38,10,-7,-28,19,-5,-9,-36,28,-7,3,13]],[27,[-73,1496,-1,21,-80,18,-9,-13,-8,1,-21,-83,8,-3,0,-16,79,-20,13,19,9,-2,0,-9,6,-2,17,45,5,24,0,24,-5,1,-5,-7]],[22,[-96,1569,19,76,-30,8,12,48,-30,7,-31,-123]],[7,[-274,1680,-16,-59,92,-24,12,44,-61,16,4,15]],[20,[-249,1453,5,-1,23,89,-4,1,3,14,-149,38,-6,-24,16,-4,-19,-71,-14,3,-6,-21,148,-38]],[7,[-185,1649,18,70,-60,15,-18,-69]],[7,[-233,1960,30,118,-66,17,-29,-119]],[16,[-186,1987,-10,-40,81,-20,10,41]],[4,[20,2028,-62,15,-12,-49,62,-15]],[12,[-223,2256,-27,-108,179,-45,27,109]],[4,[-274,2230,-48,12,-5,-19,48,-12]],[5,[-557,2228,36,-9,3,15,-5,1,6,24,7,-1,9,34,-38,10]],[18,[-349,1942,-92,24,-14,-56,31,-8,4,15,29,-8,-3,-14,31,-8]],[10,[-707,2148,-10,-37,141,-37,10,37,-56,15,10,39,-28,8,-11,-40]],[5,[-626,2297,-16,-61,31,-8,16,61]],[11,[-725,2319,-26,7,-16,-57,27,-7]],[7,[-883,2334,-9,-32,91,-24,9,32]],[7,[-797,2164,-17,-62,32,-9,16,63]],[7,[-842,2109,28,-7,16,57,-29,8,-4,-15,-10,3,1,5,-17,5,-5,-17,18,-5,1,6,10,-3]],[7,[-964,2021,-28,7,-2,-11,28,-7]],[7,[-970,2004,-27,7,-3,-12,27,-7]],[4,[-1119,1960,-29,8,-14,-53,29,-7]],[5,[-1115,1952,-12,-45,20,-5,4,17,13,-3,8,28]],[7,[-1001,1993,-3,-11,29,-8,3,11]],[6,[-979,2099,-5,-18,52,-13,4,18]],[5,[-832,1890,-37,10,-15,-59,36,-10]],[7,[-909,1715,-1,-3,30,-7,6,21,-59,16,-5,-19]],[7,[-891,1663,11,42,-35,9,-7,-26,-27,7,-4,-16]],[10,[-849,1825,-42,11,-15,-59,42,-11]],[7,[-942,1848,-20,5,-14,-52,20,-6]],[4,[-1018,1812,9,35,18,-4,4,15,-33,10,-2,-8,-14,3,-11,-44]],[3,[-1130,1889,-12,-46,32,-8,7,28,-13,3,4,18]],[6,[-1145,1746,27,-8,3,2,3,13,-30,7]],[7,[-1150,1727,28,-9,5,16,-30,6]],[6,[-936,1671,-101,27,-4,-14,13,-3,-5,-22,44,-12,-2,-6,14,-4,-1,-3,30,-8]],[5,[-1136,1447,-8,-4,-13,-51,62,-17,15,57]],[7,[-930,1513,-57,16,-4,-14,57,-16]],[14,[-832,1552,10,-3,-2,-10,2,-12,12,-17,11,-8,-1,-5,17,-5,1,4,35,-9,-1,-4,18,-4,8,32,31,-8,-9,-36,49,-13,10,37,32,-9,-8,-32,17,-4,1,3,36,-9,-2,-4,19,-4,1,4,10,1,20,9,6,7,6,13,10,-2,5,20,33,-9,31,123,-72,18,-5,-19,-46,11,6,25,-158,39,-6,-22,-56,14,5,21,-74,18,-31,-125,33,-7]],[7,[-635,1758,-119,29,-11,-43,119,-30]],[22,[-393,1775,-173,47,-17,-62,114,-30,-3,-12,60,-16]],[32,[-366,1873,-186,48,-15,-56,187,-48]],[7,[-372,1417,-76,17,-34,-119,75,-21]],[7,[-411,1185,-14,-56,26,-6,14,56]],[7,[-433,1187,-14,-52,22,-6,13,52]],[7,[-463,1195,-13,-53,29,-7,14,52]],[129,[-528,1019,-16,-9,15,-25,9,5,5,-9,8,5,3,-6,9,5,5,-9,8,5,5,-8,9,5,5,-9,6,4,5,-8,113,67,-17,28,-7,-5,-4,7,-8,-6,-5,9,-9,-5,-5,8,-8,-5,-4,6,-8,-5,-6,9,-8,-5,-5,8,-14,-8,-9,16,-65,17,-17,-66]],[7,[-495,1210,-15,-60,34,-8,15,60]],[16,[-702,1320,-33,-134,5,-2,-1,-4,132,-33,3,11,36,-9,2,8,5,-1,31,123,-6,2,1,5,-166,41,-2,-9]],[7,[-865,1227,-21,-79,15,1,19,75]],[21,[-900,1207,-15,-59,29,0,21,79,-18,4,-7,-27]],[16,[-906,1277,2,8,-42,11,-8,-31,39,-10,6,23]],[14,[-981,1325,-41,11,-11,-41,41,-11]],[7,[-1019,1415,-21,5,-14,-58,21,-5]],[6,[-1117,1374,-38,9,-15,-59,122,-30,9,37,-83,21]],[4,[-1057,1014,6,23,-51,14,-6,-24]],[7,[-892,982,13,50,-62,-1,-11,-49]],[6,[-875,1037,0,-9,15,0,0,9]],[13,[-805,1109,-186,1,0,-52,9,0,0,-11,172,0,0,7,5,0]],[7,[-825,981,11,46,-67,0,-11,-45]],[16,[-889,737,9,6,34,134,-6,9,-166,42,-8,-5,-35,-135,6,-10]],[4,[-1082,646,-15,-8,18,-30,14,8]],[21,[-956,575,37,21,-48,84,-59,-34,29,-51,-24,-14,6,-10,8,4,4,-7,6,4,6,-9,8,6,4,-6,1,1,20,-34,21,12]],[30,[-628,879,-162,40,-15,-61,162,-40]],[7,[-418,818,-159,40,-18,-70,160,-40]],[11,[-403,881,5,17,-16,4,1,5,-75,20,-1,-6,-16,4,-4,-17,15,-4,-1,-5,75,-19,1,5]],[52,[-418,749,-38,-150,77,-20,8,30,11,7,2,7,14,-3,3,13,63,37,3,15,-46,12,-10,5,-31,32]],[95,[-344,620,31,-53,34,-6,41,26,6,24,-34,56,4,15,-13,3,-3,-15,-63,-37]],[19,[-71,619,16,-4,5,17,-5,1,41,161,-78,19,-2,-11,5,-1,-41,-162,60,-15]],[82,[-204,1024,-28,-119,80,-18,-1,-5,11,-3,7,29,6,-2,22,95]],[2,[-307,1163,15,60,-61,15,-15,-60]],[7,[-277,1276,27,112,-103,25,-30,-123,83,-20]],[7,[-240,1252,86,-21,31,126,-84,22]],[7,[-22,1332,-101,25,-31,-126,100,-25]],[7,[-24,1150,-15,-57,58,-15,16,64,-51,12]],[7,[-65,1167,-60,14,-13,-56,60,-14]],[7,[-125,1181,-34,8,-7,-30,3,0,-6,-25,31,-7]],[13,[-159,1189,-91,22,-30,-122,184,-45,13,52,-9,16,-7,3,-11,1,-6,-2,-58,14]],[7,[-54,1031,63,-15,16,61,-64,16]],[7,[9,1016,35,-9,16,62,-35,8]],[7,[60,1069,-16,-62,89,-22,12,48,-37,9,3,14]],[68,[164,1109,-62,16,-13,-50,25,-6,-6,-27,37,-9]],[7,[70,1080,19,-5,13,50,-26,6,-6,-24,6,-2]],[7,[64,1108,6,-1,6,24,-37,10,-14,-57,31,-8]],[7,[-12,1194,52,-13,14,60,-31,7,1,5,-20,5]],[7,[40,1181,19,-5,13,54,-19,5]],[7,[59,1176,34,-8,14,54,-35,8]],[7,[20,1322,-16,-64,34,-9,16,64]],[7,[127,1233,54,-14,1,5,4,-1,9,44,8,-2,2,9,-10,3,-1,-5,-29,7,1,4,-9,2,-1,-3,-13,3,-8,-32,-3,1]],[7,[125,1228,16,62,-54,13,-16,-61]],[7,[93,1168,38,-9,15,61,-37,9]],[7,[131,1159,43,-11,16,64,-36,9,-6,-25,-7,1]],[7,[240,1239,-9,-36,30,-7,-1,-4,31,-7,9,40]],[7,[243,1255,-3,-16,51,-12,4,16]],[7,[247,1269,-4,-14,52,-12,3,14]],[7,[289,1430,-16,-63,52,-13,5,21,5,-1,11,42]],[7,[329,1249,-31,8,-7,-30,31,-7]],[45,[282,1123,72,-18,15,64,-53,12,-7,-31,-19,4]],[7,[215,1137,61,-14,15,62,-31,7,1,4,-30,7]],[7,[194,1056,-5,-20,52,-12,4,20]],[7,[174,975,42,-10,15,61,-42,10]],[7,[235,1018,-15,-55,30,-7,3,11,-4,1,11,44]],[7,[359,1006,12,53,-41,10,-12,-53]],[7,[297,944,64,-16,15,63,-27,6,-5,13,-8,2,-10,-9,-13,4]],[11,[383,746,15,63,-187,47,-17,-64]],[188,[104,911,7,26,-26,7,-1,-5,-49,12,-6,2,1,4,-97,25,-15,-59,-5,1,-16,-61,42,-11,2,7,5,-1,2,8,57,-15,1,5,53,-14,-1,-5,26,-6,7,26,-6,2,12,48,1,6]],[26,[80,772,-62,16,-18,-70,62,-15]],[7,[133,807,29,-7,17,64,-30,7]],[7,[162,800,32,-8,17,64,-32,8]],[83,[-13,705,-25,-102,67,-17,25,103]],[7,[213,563,-47,12,-5,-21,47,-11]],[163,[124,745,7,-12,-33,-133,-12,-7,5,-8,12,7,171,-44,9,-14,9,6,-8,13,34,133,12,7,-5,8,-11,-8,-175,45,-6,11]],[11,[466,563,-65,16,-11,-44,65,-16]],[20,[450,651,6,24,-45,12,-16,-66,45,-12,7,27,-11,2,4,16]],[7,[474,670,-18,5,-16,-66,18,-5]],[7,[749,535,28,-7,6,26,-27,7]],[7,[755,696,-37,10,-12,-44,38,-9]],[7,[718,706,-25,6,-11,-43,24,-7]],[7,[662,720,-11,-44,31,-7,11,43]],[7,[718,729,-51,13,-4,-15,51,-13]],[7,[667,742,42,-11,8,33,-41,10]],[7,[760,718,15,61,-30,8,-16,-61]],[7,[739,763,6,24,-13,3,-6,-24]],[4,[726,766,6,24,-8,2,-6,-24]],[4,[717,764,7,28,-19,5,-7,-29]],[4,[698,768,7,29,-22,6,-7,-29]],[6,[801,952,-71,20,-5,-3,-8,-29,35,-10,1,3,40,-11]],[17,[550,975,-8,-30,18,-5,-12,-48,105,-26,30,117,-106,27,-10,-39]],[7,[480,967,-16,-65,63,-16,17,65]],[4,[439,749,-2,-11,163,-42,3,11,8,-2,23,92,-9,3,3,9,-162,42,-3,-11,-9,2,-23,-91]],[7,[374,982,-13,-54,63,-16,14,54]],[11,[442,987,12,53,-83,19,-12,-53]],[18,[497,1031,-17,-64,64,-16,17,70,-51,13,-1,-6]],[18,[467,1079,15,63,-113,27,-15,-64]],[7,[434,1220,-106,25,-15,-63,169,-40,17,70,-63,15]],[18,[273,1367,-16,-61,59,-15,0,-2,191,-48,19,73,-15,4,14,56,-176,44,-16,-61,-7,2,-1,-5]],[5,[679,1285,-3,-16,73,-18,15,59,-52,13,-9,-39,-8,2,-1,-5]],[6,[639,1107,68,-17,7,27,-31,8,8,31,-22,5,-8,-31,-15,4]],[7,[602,1049,31,-7,10,43,-10,3,4,16,-21,5]],[7,[633,1042,33,-8,12,50,-33,8]],[7,[679,1091,-13,-57,29,-7,14,57]],[11,[758,1046,-14,3,-8,-29,13,-3,-1,-4,21,-5,1,4,13,-3,7,29,-14,3,2,7,-18,5]],[4,[892,1033,-33,8,-4,-18,32,-9]],[7,[884,1105,-59,15,-15,-59,60,-14]],[7,[779,1128,-12,3,-3,-11,3,-1,-6,-21,4,-2,-2,-9,-5,1,-2,-8,6,-1,-3,-10,-6,2,-3,-12,43,-11,10,39,4,-2,4,16,-6,3,-7,10,0,7,-20,5]],[6,[757,1403,-11,-44,30,-7,13,53,-5,1,-6,-2,-1,-5]],[14,[892,1397,-16,4,-1,9,-7,6,-9,-2,-5,-7,-14,3,-6,-22,8,-2,-8,-28,-7,2,-3,-14,13,-4,0,3,24,-6,4,-4,4,0,3,4,-2,5,8,29,5,-1,1,3,2,0]],[7,[938,1396,-32,8,-7,-25,32,-9]],[6,[928,1263,-28,7,-6,-30,-2,0,-3,-14,28,-7,4,15,-2,0]],[6,[868,1217,-28,8,-2,-8,-3,1,-8,-31,2,-1,-2,-9,104,-27,5,18,-30,7,8,30,-38,10,2,7,-8,2]],[6,[979,1213,-51,12,-5,-19,51,-13]],[6,[992,1248,-20,5,-7,-30,20,-5]],[7,[974,1387,-24,6,-17,-74,72,-17,17,73,-22,5,-10,-40,-26,6]],[7,[1111,1358,-44,10,-4,-18,5,-1,-16,-56,37,-9,13,56,4,-1]],[10,[1153,1322,-39,9,-14,-63,38,-9,2,7,5,-1,-2,-5,27,-6,10,42,-27,6,-6,-25,-4,1]],[7,[1129,1217,-15,4,-9,-38,14,-3]],[7,[1144,1214,-14,3,-15,-58,17,-4,5,21,-2,0]],[7,[1163,1208,-14,4,-15,-57,15,-4]],[7,[988,1036,-3,-13,72,-19,13,51,-73,19,-7,-39]],[7,[1032,968,10,40,-61,16,-11,-41]],[5,[1129,955,-11,-43,32,-8,10,43]],[7,[1087,919,31,-7,9,35,-32,8]],[2,[1065,962,-7,-31,25,-6,7,32]],[7,[939,844,-13,-53,54,-14,4,15,6,-1,-1,-6,63,-15,1,6,9,-2,-5,-16,53,-13,13,53]],[11,[951,851,-3,-10,167,-41,2,8,7,-2,14,57,-7,2,1,5,-166,42,-1,-6,-8,2,-13,-55]],[7,[767,826,20,-5,12,49,-16,6,-1,-2,-3,1]],[7,[802,883,-15,-62,29,-7,16,61]],[25,[775,779,-17,-68,94,-24,18,68]],[7,[970,729,-33,8,-16,-62,32,-9]],[7,[937,737,-27,8,-15,-57,27,-7]],[29,[815,691,-9,-33,37,-9,8,32]],[7,[756,700,-12,-47,32,-8,12,47]],[7,[807,680,-10,3,-10,-41,14,-3,5,19,-4,1]],[7,[786,686,-10,-41,11,-3,10,41]],[7,[811,520,15,61,-62,15,-6,-26,33,-8,-9,-36]],[7,[1013,717,-43,12,-17,-62,44,-11]],[7,[1018,652,16,60,-17,4,-15,-59]],[20,[999,652,-15,-60,81,-21,16,61]],[9,[1096,672,6,22,-39,10,-15,-56,39,-10,6,21,-4,1,3,13]],[7,[1113,558,62,-15,14,57,-62,16]],[7,[1175,543,32,-8,14,58,-32,7]],[7,[1207,535,31,-7,15,60,-32,8]],[7,[1252,584,-14,-56,123,-30,14,56]],[7,[1343,598,-20,5,-3,-13,28,-7,2,9,-8,2]],[12,[1144,683,-13,-52,89,-22,13,52]],[7,[1178,814,-5,-24,60,-17,6,26]],[7,[1230,837,-41,10,-6,-25,50,-11,5,22,-8,2]],[9,[1278,1003,-48,11,-30,-120,48,-12]],[6,[1306,781,-3,-11,16,-4,3,12,6,-2,4,23,-20,6,-8,-23]],[7,[1256,824,-9,2,-13,-54,30,-7,15,61,-21,5]],[7,[1320,713,34,-9,9,34,-35,9]],[7,[1356,780,-21,5,-9,-38,21,-5]],[7,[1395,763,-39,9,-7,-29,38,-10]],[4,[1436,788,-23,6,-9,-36,5,-1,-1,-3,20,-2]],[5,[1539,863,-36,8,-11,-49,35,-8]],[6,[1529,730,-19,4,-11,-42,21,2]],[8,[1384,687,-2,-9,18,-5,8,21,1,10,-18,8,-4,-15,4,-1,-3,-10]],[6,[1392,731,-29,7,-15,-58,30,-7]],[11,[1416,531,-7,-29,74,-18,3,11,42,-11,-3,-10,75,-19,-4,-16,125,-31,4,15,19,-5,-4,-15,46,-11,5,20,18,-4,6,21,-66,16,5,19,15,-4,8,33,-16,4,4,16,-16,4,4,16,-32,8,1,5,-61,15,-1,-5,-16,4,-4,-16,-84,21,4,15,-58,14,-4,-16,-49,12,-16,-64]],[26,[1688,566,229,-57,28,108,-48,12,-24,42,-48,12,-36,-22,-26,7,-2,-8,-21,6,-65,-39,20,-33]],[4,[1764,794,-31,9,-9,-39,31,-6]],[6,[1803,942,-36,9,-6,-25,35,-9]],[6,[1780,844,-30,8,-5,-20,31,-8]],[6,[1663,897,-17,4,-8,-34,14,-3,1,3,3,0,6,17,-2,1]],[5,[1670,872,-2,-12,18,-4,8,32,-19,4,-2,-9,-1,0,-3,-11]],[5,[1692,835,-24,6,-17,-64,24,-6]],[4,[1628,848,-28,6,-7,-27,26,-7]],[7,[1614,896,-5,-19,22,-6,8,34,-20,5,-3,-14]],[5,[1559,934,-39,9,-7,-31,59,-14,5,21,-4,5,0,2,-15,4]],[4,[1575,1018,-32,8,-11,-43,32,-7]],[7,[1642,993,-60,15,-8,-32,11,-3,1,3,30,-7,-1,-4,14,-3,1,2,5,-1]],[3,[1615,1048,-30,8,-3,-13,30,-7]],[4,[1586,1102,-21,5,-8,-33,20,-5]],[9,[1610,1177,-21,5,-5,-24,20,-6]],[6,[1639,1169,-13,3,-6,-23,13,-4]],[7,[1669,1186,-19,5,-5,-21,6,-1,-1,-5,13,-3]],[11,[1618,1029,31,-7,12,48,-6,2,2,8,-21,5,-1,-8,-5,1]],[7,[1635,995,7,28,-20,5,-7,-28]],[6,[1724,983,-32,8,-7,-30,12,-3,0,-2,19,-3]],[5,[1803,962,-31,8,-4,-16,31,-8]],[7,[1905,1102,-6,-23,12,-3,7,23]],[5,[1860,1180,-25,6,-4,-14,26,-7]],[4,[1762,1227,-13,3,-5,-19,13,-3]],[7,[1870,1205,-36,9,-5,-20,36,-9]],[4,[1872,1177,16,-3,4,25,-15,3]],[4,[1908,1243,18,76,-62,14,-18,-76]],[7,[1909,1349,7,29,-37,9,-7,-30]],[5,[1880,1388,63,-14,5,20,-9,2,2,12,-54,12]],[4,[1826,1359,-29,7,-4,-15,29,-7]],[6,[1777,1339,-18,4,-15,-59,19,-4]],[6,[1754,1334,-28,7,-12,-49,28,-6]],[4,[1706,1401,10,-3,5,19,-10,3]],[7,[1644,1420,-5,-22,30,-8,6,22]],[7,[1664,1370,5,20,-30,8,-5,-20]],[4,[1676,1356,-13,4,-13,-52,13,-4]],[5,[1692,1352,-14,3,-13,-51,14,-3]],[4,[1707,1349,-14,3,-12,-49,14,-3]],[7,[1732,1237,-14,4,-9,-33,15,-4]],[6,[1701,1247,-14,4,-11,-45,14,-3]],[4,[1670,1255,-10,-34,13,-4,9,35]],[5,[1666,1256,-13,4,-8,-30,9,-2,1,4,5,-1]],[4,[1632,1261,-25,6,-4,-15,26,-6]],[6,[1637,1221,-43,11,-4,-19,43,-11]],[6,[1632,1200,-35,9,-4,-20,34,-9]],[8,[1573,1355,-70,17,-7,-27,70,-17]],[7,[1589,1408,-26,8,-10,-37,26,-7]],[8,[1487,1376,-71,19,-7,-28,71,-17]],[10,[1386,1274,-25,6,-17,-69,62,-15,17,68,-25,6,-10,-39,-12,2]],[7,[1559,1280,-34,9,-1,-5,-3,1,-18,-75,-73,18,-9,-40,109,-26]],[4,[1466,1027,-32,8,-5,-21,63,-15,11,48,-24,6,-5,-21,-6,1]],[5,[1427,1044,-48,11,-8,-31,48,-12]],[4,[1437,1138,-28,7,-13,-50,29,-7]],[6,[1297,1170,-14,3,-4,-17,10,-2,-6,-25,53,-12,10,41,-50,10]],[5,[1208,1132,16,61,-60,15,-15,-61]],[7,[1291,1241,2,-10,12,-7,9,2,4,4,3,9,-3,10,-9,5,-11,-2]],[8,[1231,1339,-9,-38,-3,1,-8,-31,40,-10,-4,-16,22,-5,4,15,12,-3,1,5,13,-3,6,23,-22,6,5,21,-26,7,-3,-15,-25,7,8,32,77,-19,-8,-33,25,-6,14,56,-45,11,-4,-4,-4,1,2,7,-64,16,-6,-25]],[6,[1183,1472,-18,4,-3,-14,-4,1,-3,-12,4,0,-3,-14,17,-4,3,13,3,-1]],[8,[1182,1510,17,-5,9,34,-12,3,-1,-2,-6,1,0,-2,-9,2,-7,-19,11,-3]],[6,[1211,1463,-17,4,-8,-30,19,-4]],[6,[1331,1633,7,28,-13,3,1,5,-30,7,-3,-16,24,-5,-4,-17,-6,1,-1,-5,5,-1,-3,-14,-2,1,-1,-4,-23,6,-3,-16,29,-7,1,3,14,-3,7,29,-6,2,1,4]],[6,[1178,1554,-17,4,-4,-19,17,-4]],[19,[1219,1691,2,7,-39,9,-1,-7,-11,2,-4,-18,-7,2,-6,-23,7,-2,-5,-19,11,-2,-2,-8,41,-10,2,7,10,-2,15,61]],[7,[1222,1819,17,-4,9,37,-24,6,-5,-17,4,-2,-3,-11,4,-1]],[8,[1183,1791,30,-7,10,43,-39,11,-2,-10,2,0,-11,-36,10,-2]],[7,[1384,1577,-5,-22,22,-5,2,8,8,-2,3,14,-21,7,-1,-3]],[7,[1390,1506,-27,7,-15,-55,27,-6]],[8,[1377,1447,-23,-15,15,-23,2,1,3,-4,-2,-1,15,-24,22,13,-10,15,2,1]],[4,[1482,1425,-27,6,-6,-21,28,-6]],[7,[1495,1479,-80,21,-7,-26,80,-21]],[4,[1536,1533,-13,3,-6,-24,13,-3]],[8,[1599,1452,-89,24,-7,-27,89,-23]],[9,[1614,1562,-143,38,-12,-47,142,-38]],[6,[1864,1492,-63,16,0,-2,-18,4,-2,-7,-9,2,-8,-29,27,-7,-6,-23,62,-16]],[6,[1768,1568,-47,13,-11,-43,-4,1,-9,-34,54,-14,9,35,-3,1]],[10,[1810,1682,2,-1,5,18,-23,6,7,28,-62,16,-28,-106,64,-17,3,10,19,-5]],[7,[1761,1853,17,-4,4,18,-16,4]],[7,[1667,1781,-91,24,-7,-27,-9,2,-17,-62,10,-2,-7,-23,91,-24]],[7,[1560,1859,15,-4,16,62,-15,4]],[7,[1605,1896,-18,4,-12,-45,18,-5]],[7,[1654,1966,-48,13,-15,-62,47,-12]],[7,[1545,1929,46,-12,15,62,-45,12]],[9,[1653,2115,-105,27,-8,-31,-3,1,-2,-7,-2,1,-5,-18,2,0,-1,-7,3,-1,-7,-30,104,-27]],[7,[1626,1907,-10,-39,11,-2,5,20,52,-12,4,18]],[7,[1862,2214,1,19,-43,3,0,-9,11,0,-1,-10]],[4,[1833,2259,-2,-23,45,-4,1,18,-10,0,1,6]],[4,[1909,2285,-80,7,-3,-27,81,-7]],[7,[1900,2309,-12,1,-1,-12,13,-1]],[3,[1870,2317,-31,2,-1,-21,30,-3]],[6,[1756,2315,-106,8,-2,-31,105,-9]],[4,[1724,2262,-79,6,-3,-32,79,-7]],[5,[1613,2329,-67,5,-2,-34,66,-5]],[5,[1420,2165,-28,6,-12,-50,28,-7]],[7,[1531,1933,14,-4,16,62,-77,20,-9,-32,62,-16]],[4,[1513,1924,-34,8,-9,-38,33,-8]],[3,[1327,1965,-7,-28,57,-14,6,23,-26,7,1,4]],[5,[1326,2223,-42,11,-20,-78,36,-9,10,7]],[7,[1240,2249,-71,17,-4,-17,70,-18]],[6,[1157,2270,-104,26,-22,-89,90,-22,4,14,16,-4,8,29,-17,4,7,29,14,-4]],[3,[1110,2169,-3,-19,17,-3,3,19]],[7,[888,2339,-61,16,-10,-36,24,-6,-23,-87,163,-43,33,124,-111,29,-11,-39,28,-7,-13,-49,-42,11]],[5,[848,2174,-25,6,-6,-27,-5,1,-3,-8,5,-2,-6,-26,24,-6]],[4,[964,2111,-59,15,-5,-20,-34,9,-3,-12,93,-23]],[5,[950,2061,-14,3,-13,-43,16,-4]],[2,[785,2009,-7,-30,16,-4,7,30]],[3,[797,1963,-12,-48,18,-5,8,30,11,-3,5,18]],[7,[829,1934,-15,-60,23,-6,15,61]],[7,[897,1941,-39,10,-6,-22,39,-10]],[16,[999,1921,-7,1,-19,-76,11,-2,-2,-6,19,-5,4,14,5,-2,7,28,11,-3,2,11,-10,3,10,37,-14,4,1,5,-15,4]],[13,[1031,2086,-29,7,-10,-42,2,-1,-2,-9,4,-1,-4,-12,-6,1,-5,-22,28,-7]],[4,[1149,1883,-79,19,-6,-22,80,-20]],[7,[1065,1874,-33,8,-7,-29,33,-8]],[7,[1047,1842,-8,2,-5,-18,8,-2]],[4,[1156,1563,-19,4,-7,-28,19,-5]],[6,[1149,1533,-36,9,-5,-18,36,-9]],[3,[1014,1598,-31,10,-17,-63,19,-5,7,26,13,-3]],[15,[943,1572,-35,10,-2,-10,-7,2,-4,-18,6,-2,-4,-15,-7,2,-4,-18,6,-1,-3,-12,34,-9,3,12,8,-2,5,18,-8,2,4,14,8,-2,5,18,-8,2]],[6,[824,1548,-30,8,-9,-32,31,-8]],[11,[987,1785,-50,13,-33,-126,51,-13]],[7,[752,1812,-50,12,-5,-20,-5,1,-5,-18,6,-1,-6,-22,50,-12,5,16,5,-1,7,29,-6,1]],[6,[576,1687,27,-4,4,21,-28,4]],[5,[638,1598,-9,-33,37,-10,2,5,25,-6,-1,-6,38,-10,17,62,-97,26,-8,-29]],[18,[490,1490,-105,26,-16,-61,178,-44,31,122,-73,18]],[7,[331,1594,-15,-61,154,-38,15,60]],[23,[425,1706,-62,16,-22,-87,106,-26,30,124,-42,10]],[7,[425,1706,10,37,-62,16,-10,-37]],[24,[497,1720,-17,-67,71,-18,19,75,-66,17,-2,-8]],[17,[497,1785,27,117,-94,25,-1,-6,-10,2,-9,-32,-1,-29,3,-23,18,-42,11,9,-2,-8,36,-10]],[9,[673,1922,27,108,-246,59,-18,-71,66,-16,-9,-36]],[4,[714,2076,7,29,-36,9,-7,-30]],[4,[602,2135,-37,9,-5,-21,36,-9]],[7,[653,2090,15,58,-47,12,-8,-28,18,-5,-8,-30]],[4,[707,2197,-12,-50,19,-5,12,50]],[6,[729,2361,-23,5,-26,-103,24,-6,2,6,20,-5,2,7,20,-5,27,107,-42,11]],[5,[493,2182,18,-4,15,60,-24,6,-9,-37,-2,1,-3,-12,8,-2]],[3,[787,2588,-27,7,-21,-78,27,-7]],[6,[579,2553,3,-82,81,3,-4,83]],[6,[693,2387,-92,24,-32,-124,62,-16,15,62,32,-8]],[7,[836,2394,30,-9,15,55,-30,8]],[11,[793,2447,-44,12,-9,-35,44,-12]],[10,[943,2437,-62,3,-15,-55,60,-13]],[3,[982,2377,-43,11,-5,-19,44,-11]],[7,[823,2635,-38,-26,22,-33,38,26]],[8,[819,2883,-104,-74,41,-57,104,74]],[7,[1045,3044,-2,-21,-41,3,-2,-23,74,-6,4,44]],[7,[1107,3016,36,-3,4,60,-20,1,-2,-24,-16,1,-1,-16,-2,-2]],[7,[1142,3183,-20,1,-4,-49,20,-2]],[7,[851,3092,-3,-32,12,-1,3,32]],[8,[591,3136,-6,-39,12,-1,1,-14,27,-3,4,14,11,-1,1,14,-2,0,2,24,-7,0,1,10,-38,4,0,-9]],[6,[554,3378,-13,2,0,-4,-5,0,-1,-7,5,0,-2,-15,22,-4,0,2,9,-1,2,26,-2,0,0,5,-15,2]],[6,[601,3377,-4,-41,24,-2,4,41]],[6,[628,3377,-3,-32,29,-2,2,23,-12,1,1,8]],[6,[625,3251,0,7,12,-1,0,-5,11,3,4,4,5,31,-17,1,-1,-6,-11,1,-1,-4,-16,1,-3,-31]],[7,[751,3380,-5,1,-1,-3,-4,0,-1,-12,-7,0,0,-10,-8,1,-1,-6,-3,1,-2,-20,24,-1,4,20,5,0,2,3,1,7,-2,0,0,4,-3,1,12,-1,1,13,-12,0]],[7,[727,3409,-1,-16,37,-2,1,16]],[7,[630,3497,-1,-24,23,-2,0,-4,19,-2,2,29]],[7,[740,3473,26,-2,1,21,-33,1,-2,-17,6,0]],[7,[737,3500,31,-2,2,26,-31,2]],[7,[743,3574,-4,-5,0,-24,6,-3,33,-2,1,14,5,0,0,8,-4,0,0,5,-17,1,1,5]],[6,[675,3697,-13,-1,-1,-10,10,-1,-1,-13,27,-3,2,16,-11,1,0,7,11,-1,1,15,-24,2]],[6,[551,3654,0,-2,18,-1,2,29,-17,2,-3,-1,0,-6,-5,1,-1,-22]],[7,[518,3711,-1,-16,30,-1,1,16]],[6,[493,3657,16,-2,4,34,-10,1,-1,-5,-7,0]],[6,[572,3572,-31,3,-2,-18,22,-4,2,2,1,7,7,0]],[7,[562,3549,-16,0,-2,-27,15,-1,0,-4,7,-3,7,2,1,9,5,4,7,0,2,18,-11,1,0,3,-15,1]],[7,[484,3700,-19,2,-4,-25,2,0,-1,-12,18,-1,1,7,2,0]],[7,[476,3721,-13,1,-1,-17,13,-1]],[7,[493,3707,1,11,-18,2,-1,-12]],[7,[463,3749,-2,-20,47,-5,2,20]],[7,[540,3876,1,8,-44,4,0,8,-24,2,-3,-30,25,-2,1,14,30,-5,4,2]],[6,[361,3868,-3,-27,52,-5,3,26]],[7,[376,3869,46,-5,2,20,-46,5]],[7,[361,3956,70,-7,1,14,-8,0,1,6,-63,8]],[6,[411,3989,-14,1,-1,-16,36,-2,1,16,-5,0,1,6,-18,1]],[7,[484,3975,-3,-28,15,-1,3,28]],[7,[505,3961,-4,0,0,-16,12,0,0,14,3,-1,1,6,-4,0,0,3,-8,1]],[6,[520,3971,-2,-32,26,-1,1,11,3,0,1,7,-4,0,1,8,3,-1,0,7]],[6,[617,3972,-2,-16,-3,0,-2,-14,27,-3,2,11,4,1,1,10,-9,0,1,9]],[7,[823,3823,-15,4,0,-9,3,0,0,-2,11,0]],[7,[840,3794,9,-1,1,21,-8,1]],[7,[838,3785,-1,-18,17,-2,0,10,-4,1,1,8]],[7,[909,3802,0,-10,16,-1,1,8,-3,0,0,3]],[7,[902,3813,-14,1,-1,-12,19,1,1,8,-5,1]],[7,[782,3998,-3,-27,35,-3,1,16,-4,0,1,6,-9,1,1,5]],[7,[1109,3901,0,-8,15,-1,2,21,7,-2,0,-4,10,-1,1,14,-33,4,0,-8,-4,0,-1,-4,-1,-11]],[10,[1067,3662,-6,-70,70,-5,2,21,18,-2,-1,-20,74,-6,3,34,-7,0,0,-7,-49,3,1,11,-19,1,-1,-10,-55,5,2,35,9,0,0,7]],[6,[873,3663,-4,-42,20,-2,4,43]],[7,[875,3677,21,-2,4,55,-21,1]],[7,[754,3647,-2,-23,27,-3,1,6,11,-1,2,22,-10,1,0,3,-16,3,-1,-8]],[6,[848,3659,-18,1,-4,-35,19,-1]],[7,[867,3621,4,36,-21,2,-3,-31,5,-1,0,-5]],[7,[794,3568,-2,-27,17,-1,2,27]],[6,[889,3557,-4,1,-4,-43,21,-2,4,43,-7,0,1,5,-10,1]],[7,[903,3424,0,-9,-4,0,-1,-18,17,1,1,14,-5,2,0,7]],[7,[878,3432,-24,3,0,-7,23,-3]],[7,[789,3404,-16,1,-1,-13,17,0]],[7,[941,3351,19,-1,1,22,-43,2,-2,-24,23,-1]],[7,[1090,3375,-1,-19,14,-2,1,20]],[7,[1089,3378,20,-1,1,24,-7,1,-1,-16,-12,1]],[6,[1280,3395,-47,4,-1,-13,10,-1,-1,-6,14,-2,6,-5,8,-1,0,4,9,1]],[7,[1286,3413,0,10,-4,0,0,5,-16,2,-1,-6,-15,1,-1,-14,32,-3,0,5]],[7,[1272,3441,14,-1,2,20,-14,1]],[7,[1424,3360,-8,0,-1,-15,8,0]],[7,[1420,3323,-4,-43,16,-1,1,8,16,-2,2,22,-23,2,2,13]],[7,[1471,3344,-14,1,-1,-14,14,-1]],[7,[1445,3702,18,-2,1,12,-18,2]],[7,[1425,3596,-34,2,1,18,-6,0,0,5,-11,1,0,-5,-8,0,-2,-38,25,-2,0,2,6,0,0,-7,3,0,0,-7,24,-1]],[7,[1273,3691,-2,-29,15,-1,0,5,19,-2,2,24]],[6,[1282,3646,-9,1,-2,-15,9,-1,0,-2,9,-1,0,-2,18,-2,2,22,-27,2]],[9,[1296,3526,-40,3,-2,-27,11,-1,-1,-4,29,-2]],[8,[1292,3486,-45,4,-2,-21,45,-4]],[7,[1196,3729,-23,2,-1,-12,10,-1,-1,-7,13,-1]],[6,[1161,3818,-1,-23,-4,0,-1,-10,11,-1,-1,-5,10,0,0,6,5,0,1,11,3,2,1,18]],[6,[1278,3739,-2,-22,33,-5,1,15,-23,3,1,8]],[7,[1264,3824,-8,1,-1,-15,9,0]],[7,[1294,3908,-25,2,-2,-14,-3,0,-2,-27,31,-3]],[7,[1289,3961,10,0,1,23,-10,0]],[7,[1389,3876,22,-2,3,33,-22,1]],[7,[1379,3873,-1,-15,48,-3,1,23,-14,1,-1,-8]],[7,[1403,3778,-21,2,-1,-21,27,-2,2,16,-7,0]],[7,[1416,3746,-31,2,-1,-21,31,-4]],[6,[1435,3766,16,-2,4,31,-16,3]],[6,[1483,3760,2,34,-16,2,-3,-35]],[6,[1721,3930,-31,2,-1,-16,31,-2]],[6,[1611,3896,19,-2,1,15,-19,2]],[7,[1628,3982,-34,3,0,-6,-4,0,0,-10,16,-2,0,-2,21,0]],[6,[1726,3994,-33,3,-1,-16,32,-5]],[7,[1919,3874,4,46,-9,1,0,12,-13,1,-1,-19,-13,0,0,-12,6,0,0,-8,4,0,-1,-20]],[6,[1823,3869,-3,-39,16,-1,0,4,4,0,3,32]],[6,[1759,3868,-3,-36,16,-1,3,36]],[7,[1833,3759,-2,-26,19,-4,3,28]],[7,[1826,3673,-2,-17,17,-1,1,17]],[7,[1774,3569,-3,-31,21,-2,3,31]],[7,[1755,3636,-1,-15,12,-3,0,2,3,0,1,22,-5,0,-1,8,-30,2,-2,-14]],[7,[1676,3386,-39,4,-1,-14,38,-5]],[6,[1583,3419,-34,3,-2,-16,34,-4]],[6,[1573,3375,-32,3,-1,-14,-4,0,0,-3,37,-5,0,3,4,1,1,9,-6,1]],[6,[1546,3396,-2,-16,35,-3,2,15,-5,0,0,6,-25,2,-1,-5]],[6,[1569,3311,-34,3,-2,-20,34,-3]],[7,[1618,3285,-4,-43,49,-4,3,26,-23,2,2,16]],[7,[1665,3368,-30,3,-1,-15,29,-3]],[7,[1671,3347,-35,3,-2,-18,35,-4]],[7,[1788,3463,-2,-30,7,0,0,-3,20,-1,2,32]],[7,[1838,3381,36,-3,1,13,-36,4]],[7,[1863,3424,2,15,3,0,3,21,-2,4,-15,1,-7,-39]],[7,[1876,3364,-53,5,-2,-15,54,-5]],[7,[1832,3328,-1,-17,35,-2,1,16]],[6,[1811,3141,-2,-22,40,-3,2,22]],[7,[1845,2986,-59,5,-5,-59,59,-5]],[8,[1647,2993,-2,-20,13,-1,-1,-11,23,-2,3,30,-21,2,-2,-10,1,11]],[6,[1597,2995,-4,-32,24,-3,2,19,-6,1,2,13]],[7,[1640,3039,-31,3,-2,-20,31,-3]],[7,[1665,3101,-49,4,-2,-20,49,-5]],[6,[1644,3192,-25,2,-1,-16,11,-1,-1,-4,29,-3,2,16,-15,1]],[8,[1529,3209,-1,-20,28,-1,0,20]],[7,[1494,3107,-8,1,-1,-19,7,-1]],[6,[1416,3139,-39,4,-2,-21,39,-4]],[6,[1453,3065,-39,4,-3,-22,40,-4]],[6,[1409,3209,-2,-20,39,-4,2,20]],[8,[1238,3091,-39,3,-1,-10,11,-1,-1,-23,23,-1,1,15,5,-1]],[7,[1146,3115,-1,-22,35,-3,2,23]],[7,[1234,2864,-71,6,-4,-48,66,-6,3,31,4,0]],[7,[1356,2828,32,-70,-5,1,-4,-6,2,-6,-13,-19,5,-12,-7,-11,25,0,17,23,5,-10,13,-1,24,36,14,-8,21,28,-5,3,-2,5,-6,1,21,36,-5,10,-9,1,-3,5,-18,2,-11,-15,-23,49,4,5,-2,6,-13,2,-3,-5,10,-22,-42,3]],[6,[1403,2999,-2,-21,39,-4,2,21]],[7,[1174,2782,-60,6,-3,-25,79,-8,2,16,-19,2]],[3,[1179,2598,15,-3,3,19,-14,2]],[9,[1362,2614,-66,6,-2,-20,8,-1,-5,-48,-8,1,-1,-20,66,-6,2,19,17,-1,4,49,-16,2]],[6,[1199,2570,-31,2,-2,-42,13,-1,1,8,17,-1]],[4,[1763,2494,-81,8,-4,-51,80,-7]],[4,[1730,2554,-46,5,-2,-21,46,-4]],[4,[1678,2557,-40,4,-1,-20,39,-3]],[3,[1629,2572,-13,2,-2,-9,13,-2]],[23,[1652,2793,-64,5,-1,-4,-5,0,-1,-14,5,-1,-1,-14,64,-5,1,13,18,-3,0,-3,64,-5,2,19,5,-1,1,12,-5,0,1,5,-65,6,-1,-14,-2,0,2,24,-14,1,-2,-24,-2,0]],[5,[1869,2566,-8,1,-1,-14,67,-7,2,14,-6,1,1,10,-38,3,-1,-6,-5,0,0,6,-10,1]],[6,[1858,2520,-1,-19,32,0,0,-4,11,-1,2,21,-10,0,0,4,-23,1,0,-2]],[5,[1751,2554,-12,1,-2,-21,44,-4,2,21,-12,2,0,-3,-20,2]],[5,[1783,2431,-61,5,-5,-63,61,-5]],[5,[1882,2371,-3,-37,38,-3,1,8,76,-6,-1,29]],[5,[1953,2415,3,-1,2,23,-3,0,2,17,-20,2,-2,-18,4,0,-5,-33,18,-2]],[4,[2093,2435,-2,0,0,-3,2,0,1,-15,10,0,1,32,-12,0]],[4,[2086,2416,1,25,-12,0,-2,-12,2,0,1,-13]],[4,[2069,2434,-1,0,-1,7,-12,0,2,-25,10,0]],[4,[2037,2440,1,-25,11,0,-1,25]],[4,[2067,2490,-27,0,0,-12,27,0]],[7,[2066,2472,-27,-1,1,-10,26,1]],[4,[2106,2551,-12,0,1,-29,12,1]],[7,[2062,2557,-12,0,0,-19,11,-1]],[7,[2068,2509,-29,-2,0,-11,30,1]],[4,[1969,2473,0,37,-20,1,0,-37]],[5,[1923,2498,13,-1,1,20,-10,1,0,3,-12,1,-1,-20,10,0]],[4,[1954,2568,-12,0,-1,-20,11,0,0,-6,10,-1,1,22,-9,1]],[7,[1921,2702,29,0,0,13,-29,0]],[7,[2057,2648,-3,-30,11,-1,2,30]],[7,[2042,2619,1,31,-11,0,-1,-30]],[4,[2276,2531,-24,0,0,-20,25,0]],[2,[2283,2461,-1,-12,11,0,1,12]],[6,[2216,2539,0,-24,25,1,0,23]],[5,[2171,2538,0,-25,33,1,0,17,-17,1,0,6]],[7,[2159,2529,0,19,-11,0,0,-18]],[6,[2142,2547,-12,0,0,-23,12,0]],[6,[2124,2552,-11,0,0,-27,12,1]],[6,[2182,2450,0,-24,24,0,0,24]],[5,[2155,2434,1,-16,10,0,0,33,-16,0,0,-17]],[4,[2133,2451,3,0,0,-6,-3,0,1,-17,3,0,0,-2,-4,0,1,-19,9,1,-1,12,7,1,-1,38,-16,-1]],[5,[2111,2442,-2,0,3,-17,12,0,-1,27,-12,0]],[4,[2243,2448,-27,-1,0,-19,26,-2,2,2]],[4,[2275,2446,-18,0,1,-25,17,1]],[3,[2382,2372,-20,0,1,-25,19,0]],[4,[2316,2445,-26,0,1,-20,26,1]],[5,[2306,2530,-22,-3,0,-23,30,1,-1,22,-7,0]],[5,[2320,2526,1,-25,25,1,-1,25]],[4,[2376,2524,-12,0,0,-31,23,0,0,28,-11,0]],[5,[2392,2460,-30,-1,0,-29,31,1]],[4,[2420,2506,-3,0,0,7,-25,-1,1,-14,4,0,0,-15,21,1]],[4,[2419,2429,0,6,2,0,0,13,-3,0,1,10,-22,0,-1,-29]],[3,[2433,2360,-30,0,0,-21,5,0,0,-17,29,-1,0,17,-4,0]],[4,[2537,2387,-19,0,1,-25,19,1]],[3,[2503,2389,-20,-1,0,-26,20,0]],[7,[2588,2398,-16,-1,2,-32,16,1]],[3,[2637,2387,-18,-1,1,-27,17,0]],[4,[2683,2399,-12,0,0,-40,21,1,0,29,-8,0]],[5,[2665,2394,-18,0,1,-29,18,0]],[4,[2622,2457,-62,0,0,-31,62,0]],[5,[2514,2478,-32,0,1,-59,32,0]],[7,[2353,2774,-10,0,0,-13,10,0]],[7,[2507,2871,1,12,-13,1,-1,-8,3,-1,0,-3]],[7,[2507,2964,44,-4,2,31,8,0,4,38,12,-1,1,10,-12,1,1,9,12,-2,1,10,-12,1,4,42,-61,5,-3,-42,-10,1,0,-7,7,-1,-1,-10,-7,1,-1,-8,9,-1,-3,-40,8,-1]],[7,[2624,3071,-6,1,-2,-19,6,-1]],[7,[2409,3206,0,-36,16,0,1,35]],[7,[2433,3062,-25,0,-1,-15,26,0]],[6,[2429,3030,-26,2,-2,-19,26,-2]],[6,[2428,3122,-3,-32,15,-1,3,32]],[7,[2267,3221,-2,-20,15,-1,1,20]],[7,[2259,3001,-18,1,0,-9,17,-1]],[7,[2198,3028,-3,-42,37,-2,1,10,-8,0,0,9,-19,2,0,5,28,-2,2,17,-6,0,1,4,-13,1,0,-4]],[6,[2219,2981,-30,1,-1,-16,31,0]],[7,[2171,2854,-5,-61,35,-3,5,61]],[6,[2037,2947,-19,1,-1,-9,-4,0,-1,-8,5,0,-1,-15,19,-2]],[7,[1972,2808,-1,-24,25,-2,1,24]],[9,[1957,2843,3,25,-14,1,-2,-25]],[7,[2032,3031,0,-18,16,0,0,18]],[6,[1908,3175,-3,-36,19,-1,2,36]],[7,[1931,3366,36,-2,1,13,-36,3]],[7,[1996,3414,-16,1,-1,-17,16,-1]],[7,[2013,3328,-5,0,-2,-12,35,-4,1,15,-29,4]],[7,[2024,3279,-1,-13,16,-1,1,13]],[6,[2238,3268,-24,2,-2,-17,28,-3,1,13,-4,1]],[7,[2229,3336,-3,0,-1,-8,25,-2,2,16,-22,3]],[7,[2261,3440,-36,2,-3,-42,35,-3]],[8,[2223,3374,-1,-15,30,-1,1,15]],[7,[2185,3446,-39,4,-2,-18,3,-1,-1,-11,36,-4]],[7,[2180,3414,-61,5,-2,-30,61,-6]],[7,[2164,3684,-3,-30,42,-5,3,30]],[6,[1982,3589,-33,3,-2,-22,33,-2]],[6,[1986,3515,20,-2,4,36,-21,2]],[6,[1985,3610,-31,2,-1,-18,30,-2]],[7,[1995,3657,2,15,-32,4,-2,-15]],[7,[1982,3715,-11,1,-2,-17,12,-1]],[8,[2041,3832,-16,1,-3,-28,16,-1]],[7,[2077,3860,15,-1,0,18,-15,0]],[6,[2180,3910,-1,-18,30,-2,0,2,10,0,1,15]],[7,[2205,3802,1,19,-26,2,-1,-12,3,-1,0,-7]],[7,[2178,3801,-1,-17,32,-3,1,19]],[7,[2149,3814,14,-2,2,14,-15,1]],[7,[2296,3814,-29,3,-1,-13,29,-3]],[7,[2334,3800,-14,1,-1,-15,14,-1]],[7,[2332,3812,2,18,-49,5,-1,-19]],[7,[2609,3997,-16,2,-2,-27,15,-1]],[7,[2575,3889,-1,-13,27,-4,0,12,3,3,-1,12,-20,2,0,-12]],[7,[2578,3925,-3,0,-1,-17,22,-1,2,3,6,-1,0,9,-8,0,1,10,-19,1]],[6,[2600,3865,-28,2,-1,-15,27,-2]],[7,[2582,3706,-3,-28,27,-3,3,27]],[7,[2562,3555,10,-1,1,19,-9,1]],[7,[2420,3570,0,-20,23,0,0,21]],[7,[2325,3320,9,-1,4,40,-8,1]],[7,[2549,3387,2,-3,29,-3,2,28,-15,1,-2,-23,-2,0,1,14,-14,2,0,10,-32,3,-1,-10,7,-1,-2,-17,21,-2]],[7,[2915,3337,-21,0,-1,-7,22,-1]],[7,[3036,3577,0,19,-27,0,0,-3,-7,-3,0,-8,7,0,0,-6]],[7,[3034,3617,-33,0,0,-12,33,-1]],[7,[3034,3633,-34,-1,0,-11,34,0]],[7,[2875,3812,-14,1,-1,-8,15,-1]],[7,[2697,3941,-27,3,-1,-11,8,-1,0,-4,2,-1,-12,1,-1,-12,26,-1]],[7,[3003,3827,0,-5,22,0,0,6]],[7,[3029,3788,0,-24,4,0,1,24]],[6,[3398,3695,-32,-1,0,-19,32,1]],[7,[3266,3578,0,-15,31,0,0,14]],[7,[3264,3591,0,-12,33,0,0,12,-14,0,0,3]],[7,[3258,3668,37,2,0,14,-35,-1]],[7,[3077,3513,0,-14,33,0,0,14]],[7,[3214,3579,0,10,-22,0,0,4,-8,0,0,-14]],[7,[3205,3538,0,20,-24,0,1,-20]],[7,[3110,3386,-25,0,0,-12,25,-1]],[7,[3150,3282,-12,1,-1,-11,13,-1]],[7,[3191,3330,0,-8,16,0,1,8]],[7,[3293,3354,-27,1,-1,-18,28,-1]],[7,[3275,3395,-20,-1,0,-10,20,1]],[7,[3352,3393,-3,1,-1,-28,19,0,1,22,-17,1]],[7,[3383,3457,1,-31,24,0,0,31]],[7,[3404,3273,-44,0,0,-13,44,0]],[7,[3366,3127,28,0,0,16,-28,0]],[7,[3347,3229,-10,0,0,-15,11,1]],[7,[3302,3144,-22,0,0,-8,22,1]],[7,[3320,3143,0,-14,16,0,0,14]],[7,[3171,2920,-26,1,1,-13,26,0]],[7,[3228,3090,0,10,-13,-1,0,-10]],[6,[3187,3142,0,-19,31,1,0,18]],[7,[3005,3250,-12,0,1,-12,12,0]],[7,[2923,3138,0,-4,-13,-1,0,-9,32,1,-1,14]],[7,[2936,3045,-27,-1,0,-12,28,0]],[7,[2925,3212,-25,0,0,-6,25,0]],[7,[2900,3183,31,1,0,21,-31,0]],[7,[2907,3004,30,1,-1,13,-30,-1]],[7,[3009,2994,0,2,21,0,0,13,7,0,0,16,-27,-1,0,10,-26,-1,0,-20,9,0,0,-19]],[7,[3018,2785,-32,0,0,-12,32,0]],[7,[2811,2792,-7,1,-34,-183,7,-2]],[7,[2699,2762,-10,-107,31,-3,10,107]],[7,[2788,2764,-14,2,-16,-83,15,-2]],[7,[2776,2680,-24,5,-15,-75,24,-5]],[7,[2724,2696,-6,-66,10,-1,6,66]],[7,[2713,2571,7,81,-31,3,-5,-60,-11,1,-4,-21]],[4,[2723,2593,-4,-22,30,-6,4,22]],[4,[2710,2438,5,0,-1,29,-48,-2,2,-48,43,2]],[7,[2699,2408,-10,0,0,-14,10,0]],[7,[2866,2370,0,33,-19,0,0,-33]],[6,[2898,2372,0,31,-10,0,0,8,-12,0,0,-39]],[7,[2899,2458,0,23,-7,0,0,-23]],[7,[2941,2569,-18,0,0,-52,18,0]],[7,[2928,2485,-11,0,0,-25,11,0]],[7,[2957,2397,0,-35,26,0,0,26,-15,0,0,9]],[7,[3265,2427,-19,-1,2,-33,12,0,0,-3,4,0]],[7,[3105,2438,-1,42,-12,0,2,-42]],[7,[3089,2440,-1,44,-11,0,1,-44]],[7,[3291,2667,27,0,0,17,-27,1]],[7,[3417,2669,-34,-1,1,-58,34,1]],[7,[3335,2262,-67,0,0,-9,-10,0,0,-55,78,0]],[7,[3292,2262,36,0,3,29,-4,0,0,6,-35,0]],[7,[3208,2318,0,-41,11,0,0,41]],[7,[3244,2263,0,14,-13,0,0,-14]],[7,[3202,2317,-13,0,0,-32,13,0]],[7,[3158,2321,2,-27,11,0,-2,27]],[7,[3154,2294,-1,26,-9,0,1,-27]],[7,[3140,2151,-14,0,0,-13,-3,0,0,-38,22,0,0,38,-5,0]],[7,[3247,2044,19,0,0,22,-11,0,0,-12,-8,1]],[7,[3136,2061,0,-32,12,0,-1,32]],[7,[3278,2026,27,1,0,22,-27,-1]],[7,[3347,1733,-2,81,-31,0,1,-11,-7,0,0,-33,7,-1,1,-19,-9,0,0,-18]],[7,[3348,1689,0,29,-30,-1,1,-17,-9,-1,1,-13,33,0]],[7,[3148,1611,11,-3,8,27,-11,3]],[7,[3107,1615,12,-4,7,25,-12,4]],[7,[3107,1614,7,26,-11,3,-8,-26]],[7,[3083,1620,12,-3,8,26,-12,3]],[6,[3109,1779,-14,1,-1,-18,15,0]],[7,[2971,1877,-14,0,0,-18,13,0]],[5,[2696,1553,-11,-42,66,-17,10,43]],[5,[2776,1576,5,-2,8,30,-74,18,-13,-53,68,-17]],[5,[2721,1655,-1,-8,45,-9,13,61,-44,9,-9,-42,-16,4,-3,-12]],[7,[2803,1844,-1,19,13,0,0,9,-11,0,0,-6,-2,4,-13,0,0,-26]],[7,[2681,1886,2,-31,9,1,-2,31]],[3,[2727,1966,-8,0,0,-17,22,0,0,17,-6,0,0,5,-8,0]],[7,[2712,1965,-11,0,-1,-27,11,-1]],[3,[2709,2072,19,1,-2,52,-19,-1]],[7,[2899,1914,-12,0,1,-42,12,0]],[7,[2974,1972,-13,0,0,-35,13,0]],[7,[3e3,2100,-1,-15,26,0,0,15]],[7,[2999,2083,0,-13,27,0,0,13]],[6,[2995,2064,-1,-41,22,-1,2,41]],[7,[2891,2024,11,0,0,24,-11,0]],[7,[3006,2227,24,1,0,11,-24,-1]],[6,[2949,2297,-20,0,0,-25,20,0]],[4,[2798,2130,0,-16,13,0,-1,27,-17,0,1,-11]],[7,[2706,2312,-10,0,1,-25,10,0]],[4,[2671,2304,1,-28,13,0,-1,29]],[4,[2584,2268,13,0,0,29,-12,0]],[4,[2616,2267,28,0,-1,30,-27,-1]],[5,[2489,2295,-1,-21,23,0,0,20]],[4,[2568,2185,-1,36,34,1,-1,18,-67,-2,1,-55,10,1,0,-5,13,0,0,6]],[2,[2515,2109,16,0,0,28,-17,-1]],[4,[2615,2220,1,-24,19,1,-1,23]],[5,[2643,2211,0,-16,27,1,0,25,-19,0,0,-10]],[4,[2616,2055,1,-27,17,1,0,27]],[4,[2685,1969,-25,1,-1,-27,25,-1]],[4,[2591,1964,0,-25,20,0,0,10,-3,0,0,15]],[6,[2569,1961,1,-21,14,1,-1,21]],[5,[2553,1903,2,-64,35,1,17,64]],[2,[2503,1872,15,0,0,24,-15,0]],[6,[2520,1943,-29,0,0,-12,10,0,0,-12,19,0]],[2,[2499,1963,-11,0,0,-11,11,-1]],[3,[2503,2058,-17,0,1,-49,17,0]],[3,[2524,2058,-17,0,0,-33,17,-1]],[4,[2573,2024,19,1,0,17,-3,0,0,13,-16,0]],[3,[2558,2058,-17,0,1,-32,17,0]],[3,[2432,2160,-22,-1,0,-16,28,2,-1,13,-5,0]],[4,[2491,2199,-10,0,0,-16,10,0]],[4,[2482,2200,11,0,-1,22,-11,-1]],[4,[2436,2219,-35,-1,1,-11,34,1]],[4,[2400,2203,0,-14,33,-1,0,17,-18,1,0,-3]],[5,[2436,2263,-40,-1,1,-28,40,1]],[7,[2404,2233,1,-13,31,1,-1,14]],[4,[2409,2286,1,-13,24,0,0,22,-16,0,1,-9]],[5,[1953,2292,11,0,0,-39,32,1,-2,60,-31,0,0,-3,-11,0]],[3,[1940,2280,-14,1,0,-5,-14,1,-2,-20,41,-3,2,20,-13,1]],[3,[1920,2169,20,0,-1,26,-20,-1]],[6,[1998,2089,-1,47,-94,-2,1,-21,-43,-1,0,-5,-7,0,1,-22]],[7,[2075,2212,-18,-1,1,-31,18,0]],[7,[2105,2220,-25,-1,0,-15,26,1]],[6,[1987,2047,0,11,-3,0,0,2,-30,0,0,-12,18,1,0,-7,11,0,0,5]],[5,[1960,2069,17,1,1,-7,11,0,0,5,3,1,0,9,-3,0,-1,2,-28,0]],[5,[1983,2019,-42,-2,0,-17,38,0,0,8,4,0]],[4,[1973,1991,-19,0,0,-10,34,1,0,10,-3,0,-1,7,-11,-1]],[4,[1966,2032,-18,0,0,-11,31,1,-1,17,-12,0]],[4,[1980,1961,12,0,-1,7,4,0,-1,12,-33,-1,1,-13,18,0]],[4,[1979,1919,0,-19,15,0,1,41,-10,0,0,-10,-7,0,-1,-12]],[3,[2255,1754,0,29,-12,0,-1,-29]],[4,[2264,1753,13,1,-1,29,-13,0]],[3,[2160,1790,-15,0,0,-61,16,0]],[5,[2213,1792,-42,-1,1,-26,42,1]],[5,[2431,1508,-10,-43,75,-18,5,22,-7,1,1,6,7,-2,8,32,-8,2,-7,-23,-4,1,-5,-21,-13,3,-2,-9,-14,3,2,7,-13,3,1,3,-10,2,7,28]],[5,[2310,1715,0,-27,76,2,0,35,21,0,0,40,19,1,-1,30,-53,0,0,-22,-4,-1,0,13,-22,0,0,-14,-5,0,1,-57]],[7,[2640,1108,-135,39,-29,-100,135,-38]],[4,[2170,1240,-22,-101,59,-13,22,101]],[3,[1986,1357,5,25,-40,9,-6,-25]],[5,[1982,1292,5,19,-54,13,-5,-19]],[5,[2102,1025,9,45,-19,4,8,37,-20,4,8,37,-30,6,-7,-31,6,-1,-2,-11,-8,2,-15,-68,6,-2,-2,-8]],[5,[2124,1102,-18,-80,70,-16,10,45,-18,4,8,35]],[7,[2186,1062,8,21,-13,4,-7,-20]],[6,[2042,963,-32,-123,-34,9,-17,-65,62,-16,14,53,18,-4,8,33,-18,5,3,11,7,-1,3,9,17,-4,8,32,-16,4,4,16,28,-7,-2,-4,4,-1,6,-10,-11,-43,36,-9,19,73,-53,14,1,6,-13,3,1,3,-17,4,1,6]],[4,[1943,885,10,42,-32,7,-10,-42]],[7,[1960,715,33,4,-3,32,-33,-4]],[6,[2264,526,3,-1,5,12,-22,10,-4,-8,-5,2,-11,-23,13,-6,-2,-6,11,-5]],[11,[2432,963,-48,13,-7,-28,26,-7,-1,-3,25,-3,-3,-11,9,-2,-4,-18,29,-7,3,12,10,-3,3,16,18,-5,7,30,-17,4,4,15,-10,2,4,14,-30,7,-3,-12,-11,2]],[7,[2509,823,-59,15,-8,-29,59,-15]],[7,[2516,771,-14,2,-7,-26,35,-10,7,25,-4,1,1,2,-11,3,1,6,-6,2]],[7,[3074,481,7,26,-51,13,-10,-40,42,-11,4,14]],[17,[2786,749,-17,5,-53,-215,49,-12,-4,-6,213,-56,8,31,21,24,20,41,5,0,24,97,10,-2,8,26,-28,8,-1,-4,-82,21,-25,16,-29,11,-26,3,-22,-2,-40,11,2,-16,-27,7]],[10,[3161,792,53,184,-175,50,-53,-184]],[6,[3201,709,-6,-24,22,-5,3,11,12,-3,3,13]],[7,[3165,653,-9,-33,39,-11,-2,-6,9,-3,-9,-34,34,-9,3,13,-21,5,9,33,-9,2,8,29]],[7,[3146,344,-3,-8,228,-61,1,7,38,-8,8,32,10,-2,57,199,-11,4,-11,-35,-6,1,-10,-34,-38,-56,-5,-19,29,-8,-6,-21,-58,24,-7,-2,-49,6,-109,29,-11,10,-6,17,2,15,58,104,-15,4,-6,-11,-37,9,-3,-12,-40,11,-40,-140,9,-3,-7,-25,12,-19]],[6,[3326,200,12,26,-50,13,-1,-5,-20,6,-13,-52,-19,5,-7,-26,-8,-1,-2,-34,36,-9,-6,-26,18,-4,2,8,25,-7,20,8,3,11,-8,2,14,55,-6,2,8,28]],[10,[2876,490,-21,-77,169,-45,20,73,-74,19,1,6,-19,5,-1,-5,-53,14,1,4]],[3,[2709,300,-3,-20,21,-4,4,20]],[7,[2977,128,11,40,-122,34,-28,-99,13,-4,5,19,3,-1,12,40]],[7,[3335,-11,-14,3,-3,-13,14,-3]],[4,[2572,129,-12,-34,35,-12,10,29,-6,2,1,3,-11,4,1,2]],[7,[2614,246,-25,-69,51,-19,16,44,-6,15,-22,24]],[7,[2108,443,-30,-124,62,-16,4,21,21,47,20,-5,-18,-71,182,-49,28,96,12,-3,5,19,65,-18,4,14,24,-8,-15,-42,49,-18,3,8,53,-18,4,10,-8,11,-6,1,4,10,-28,66,-6,2,-34,52,-27,8,-27,-81,-41,11,11,46,-21,7,-4,-19,-6,1,6,20,-59,16,-10,-34,-15,4,-6,-22,-15,4,14,51,8,1,5,3,2,6,-1,6,-29,6,-9,-33,-44,12,-7,-17,-9,3,-16,-19,-13,-34,-21,5,13,26,-17,6,7,31,-51,14,-4,-15]],[7,[1872,308,-18,5,-16,-60,19,-4]],[7,[1813,99,-6,-14,-32,-113,-15,-96,1,-8,4,3,12,23,24,75,27,119,0,6,-5,5]],[7,[1357,14,-8,-30,13,-1,-1,-2,22,-6,1,2,14,-6,1,4,6,-2,-2,-7,9,-2,0,4,14,-4,0,3,7,-2,-2,-7,8,-2,1,5,7,-2,8,29,-51,15,0,-2,-20,6,1,2,-15,1,1,4,-8,2,-1,-3]],[12,[1504,202,-33,9,-15,-56,-3,1,-3,-9,4,-1,-13,-47,-3,0,-2,-8,3,-1,-6,-20,-3,1,-4,-16,3,-1,-9,-26,34,-9]],[7,[1435,305,-63,16,-7,-28,-4,1,-3,-12,41,-10,-12,-48,-25,6,-2,-11,-13,3,-7,-27,-5,1,-3,-12,6,-2,-25,-97,8,-2,-3,-13,58,-15,2,11,9,-2,28,109,7,-2,4,15,-5,1,25,102,-14,3]],[83,[1536,366,3,13,-100,25,2,10,-25,6,-6,-24,-9,2,-7,-29,9,-2,-5,-20,-8,2,-5,-17,56,-14,9,35,52,-13,1,4,8,-2,1,6,25,-6,6,22]],[68,[969,194,34,135,-181,44,-15,-60,-55,13,17,81,-180,37,-13,-65,-14,3,-2,-8,13,-3,-22,-109,81,-18,-2,-11,-21,5,-5,-22,59,-12,5,22,-20,5,1,10,81,-17,16,71,49,-11,-3,-8,7,-1,-12,-50,86,-19,-2,-7,-3,0,-8,-7,-5,-22,2,-8,24,-7,8,9,5,20,-2,9,-4,2,2,6,61,-15,-2,-8,19,-4,5,19]],[5,[809,503,-36,8,-14,-57,25,-8,13,9]],[7,[483,431,-17,4,-3,-16,16,-4]],[133,[972,-802,-12,1,-4,-104,8,-7,1,-4,20,-1,1,-4,14,-1,2,3,4,0,3,-5,16,0,3,4,6,-1,2,-2,12,-1,3,4,5,0,4,118,-79,15,-1,-6,-5,1]],[90,[929,-813,3,31,-19,1,1,8,-81,18,-11,-125,4,0,0,-7,-3,0,-4,-18,35,-2,-1,-13,32,-2,0,12,21,-1,16,8,4,47,3,0,-1,26,3,-1,1,15]],[18,[828,-696,-89,7,-21,-262,89,-7]],[12,[849,-727,4,23,-9,1,-1,-5,-8,1,-2,-17]],[7,[318,-673,-4,-50,98,-7,0,4,54,-4,3,39,-39,2,1,11,25,-2,1,14,-18,1,6,64,-96,7,-1,-14,-7,0,-5,-61,7,0,0,-6]],[7,[497,-606,-198,16,0,-12,-12,2,-12,-144,12,-1,-1,-10,-18,2,-4,-57,249,-20,4,56,-65,6,1,22,31,-3,5,59,28,-3,2,18,-9,0,4,56,-11,1,0,4,-6,4]],[7,[412,-730,-39,3,-1,-19,38,-3]],[7,[515,-777,-243,20,-4,-50,242,-20]],[132,[591,-767,-7,-82,82,-7,7,83]],[4,[567,-881,45,-4,1,12,4,0,0,5,14,-1,0,-5,4,-1,-1,-12,29,-2,1,9,23,-2,4,44,-7,0,4,44,6,-1,4,45,-10,0,0,-8,-19,1,0,4,10,-1,4,52,-90,7,-5,-51,-19,1,-10,-125,0,-1,9,-1]],[4,[721,-734,-27,2,-1,-17,27,-2]],[19,[637,-1053,-28,0,-1,-95,24,0,0,13,27,0,0,-13,24,0,0,95,-29,0,0,14,-17,0]],[7,[631,-869,-14,1,0,-5,-4,0,-5,-57,22,-2,5,57,-4,1]],[22,[511,-1023,-104,2,-2,-113,101,-1,-2,5,3,0]],[5,[503,-1174,-33,1,-2,-31,33,-1]],[11,[314,-1294,185,-5,1,78,-51,1,1,47,-87,3,0,-14,-28,1,0,-14,-18,1]],[5,[685,-1160,-79,0,0,-9,-16,0,0,-14,16,0,0,-8,79,0,0,8,17,0,0,14,-17,0]],[6,[937,-1252,-42,24,-16,-28,-3,2,-12,-21,5,-3,-6,-9,9,-6,5,9,31,-18]],[7,[904,-1190,-38,12,-4,-19,32,-10,25,-13,10,18]],[75,[865,-1178,71,-22,25,77,-16,5,3,7,-16,4,5,14,-23,7,1,4,-92,29,-2,-8,-23,7,-10,-33,9,-3,-13,-43,0,-16,82,-25]],[7,[837,-944,2,30,-18,1,-3,-30]],[7,[838,-945,-13,1,-1,-9,13,-1]],[5,[1162,-1161,-28,0,0,-13,47,-1,1,27,-20,1]],[7,[1245,-1224,15,15,-5,6,3,3,-18,18,-22,-22,19,-18,3,3]],[4,[1298,-1144,1,25,-16,0,0,-11,-8,0,-6,0,0,11,-46,0,0,-26,19,0,0,13,10,0,1,-14]],[10,[1213,-1373,0,-11,83,-1,0,14,22,0,0,-8,17,-1,0,-8,57,0,17,15,0,17,25,26,34,1,9,9,0,32,12,0,11,11,0,18,-29,0,0,50,-8,0,0,6,-15,0,0,-7,-19,1,0,-31,-46,1,0,19,-9,12,-17,0,-9,-10,-4,7,8,10,0,16,-11,8,-50,0,0,-19,-5,-5,-9,9,-51,-49,12,-10,-9,-9,-8,0,0,6,-9,0,0,-28,67,0,-1,-62,-64,0,0,-17,-7,0,0,-12]],[6,[1550,-1178,0,17,-32,0,0,-15,-20,0,0,-13,21,0,0,-6,16,1,0,16]],[6,[1513,-1166,0,17,-37,-2,0,14,-27,0,1,-17,3,0,0,-10,22,-1,0,-12,17,0,0,11]],[7,[1388,-1144,0,26,-77,0,0,-11,-7,0,-1,-16,33,-1,1,14,16,1,1,-13]],[7,[1184,-1016,-7,1,3,-14,-4,-14,3,-6,6,1,0,-3,-2,-1,2,-7,-2,-15,4,-15,7,-5,30,1,10,-5,1,7,3,-1,1,14,3,1,-7,20,-7,11,4,8,-13,11,-16,9,-18,5]],[7,[1684,-1287,29,0,0,45,2,0,0,16,-2,0,2,28,-1,7,-2,0,0,23,-44,-1,0,-23,6,0,0,-7,-3,0,1,-36,3,0,0,-29,-9,0,0,3,-46,0,0,46,5,0,0,24,-44,0,0,-65,-7,0,0,-30,26,-2,0,7,84,1]],[7,[1600,-1288,-11,0,0,-65,9,0,0,-9,114,1,-1,74,-27,0,0,7,-84,-1]],[20,[1770,-1215,-19,-34,108,-56,37,71,-41,22,-9,-18,-36,17,-8,-19]],[7,[1703,-1369,0,8,-105,-1,0,9,-9,0,0,34,-21,0,-1,-43,2,-7,2,0,0,-7,-3,0,1,-22,2,0,0,-6,-2,0,0,-16,2,0,0,-7,3,0,0,-30,52,-1,0,3,22,-3,0,3,22,-2,0,2,30,0,0,22,4,0,-1,7,3,0,-2,43,2,0,0,14]],[10,[1570,-1535,-22,-41,13,-22,128,0,13,24,-23,39]],[7,[1711,-1928,-6,-162,22,-1,5,149,74,-3,-3,-77,34,-2,13,379,-117,4,-10,-287]],[7,[1806,-1951,-74,3,-5,-139,63,-2,1,14,11,0]],[2,[1176,-2151,0,21,-41,-1,0,-20]],[4,[1179,-2114,0,46,-44,0,0,-46]],[6,[1264,-1682,-49,0,0,-60,49,0]],[7,[1271,-1592,0,31,-57,-1,0,-29]],[7,[1271,-1592,-57,1,0,-31,57,0]],[7,[1215,-1652,0,-30,49,0,-1,14,-28,0,0,10,-8,0,0,6]],[4,[1331,-1745,0,79,-8,0,0,16,-17,0,0,-16,-6,0,0,25,-10,0,0,-208,13,0,-3,104,6,0,0,-16,18,0,0,16]],[5,[1263,-1754,-37,-1,1,-24,4,0,0,-5,33,1]],[11,[1506,-1598,13,22,-23,40,-109,0,-24,-41,13,-22]],[8,[1265,-1500,-53,0,0,-33,54,1]],[7,[989,-1536,0,14,-30,0,0,-6,-8,0,0,-38,25,0,0,29]],[6,[1073,-1501,-42,1,0,-46,13,0,0,-5,11,-1,0,5,17,0]],[5,[1144,-1500,-39,0,0,-55,39,-1]],[5,[1158,-1647,0,55,-53,0,0,-55]],[3,[1109,-1584,20,-1,0,11,-20,0]],[4,[1078,-1573,-46,0,1,-28,45,0]],[7,[1175,-1706,0,44,-26,0,0,-4,-6,0,0,6,-19,0,0,-8,-11,0,0,21,-8,0,-1,-59]],[6,[1104,-1720,0,-67,47,0,0,30,27,0,0,37]],[7,[1104,-1658,-73,0,0,-26,47,0,0,-8,9,0,0,-23,13,0,-1,-5,-32,0,0,-60,37,0]],[5,[995,-1824,0,52,-37,0,0,-52]],[10,[995,-1757,0,21,-40,1,0,-4,-9,1,0,-19]],[12,[994,-1733,1,31,-49,0,-1,-31]],[6,[994,-1667,0,32,-36,0,1,-32]],[6,[946,-1661,1,23,-22,1,-1,-24]],[7,[894,-1779,1,-12,12,0,2,-73,29,0,1,46,-9,0,0,28,7,0,1,87,-20,0,0,-76]],[10,[895,-1789,-1,10,24,0,0,76,-229,1,1,-81,64,0,0,-7]],[6,[839,-1507,-61,-1,0,-76,41,1,0,8,20,0]],[7,[951,-1547,0,40,-15,0,-4,-4,0,-36]],[9,[935,-1418,0,38,-168,0,0,-39,92,1,0,-13,17,0,0,13]],[7,[750,-1581,0,76,-20,0,0,-31,-4,0,-1,-16,5,0,0,-29]],[7,[647,-1543,0,19,-14,0,0,6,-8,0,0,-7,-15,0,0,-17,14,0,0,-22,16,0,0,21]],[11,[689,-1420,0,40,-111,-1,0,-5,-9,0,0,-13,-6,0,0,-13,-17,-17,15,-15,19,19,19,0,0,4]],[7,[490,-1555,50,1,0,18,-18,0,0,31,-14,0,0,-37,-18,-1]],[7,[553,-1514,-8,0,1,-60,23,1,-1,60,-4,0,0,12,-11,-1]],[7,[829,-2376,157,1,-2,286,-12,11,-151,-1,0,-81,7,0]],[7,[759,-1795,0,-68,118,0,0,12,18,0,0,62,-141,-1,0,-5]],[7,[995,-1866,0,42,-48,0,0,-42]],[4,[1104,-1817,-50,0,0,-49,20,0,0,18,4,0,0,18,26,0]],[6,[1128,-2088,-1,20,-22,0,1,-20]],[2,[1037,-2070,1,-42,32,0,0,16,4,0,0,3,4,0,-1,24]],[4,[1069,-2161,-36,0,0,-31,74,0,0,48,-38,0]],[7,[1176,-2187,-1,9,-36,0,0,4,-27,0,0,-14]],[7,[1164,-2188,-52,0,0,-7,19,0,0,4,7,0,1,-15,26,0]],[2,[1113,-2224,40,1,0,11,-41,-1]],[8,[1135,-2303,0,49,-33,0,-11,11,-13,-11,-34,0,0,-15,-11,-10,11,-11,0,-13,36,0,11,-10,11,10]],[7,[985,-2505,0,26,-37,0,0,-27]],[8,[1142,-2490,0,46,-82,-1,0,-46]],[4,[1097,-2497,-51,0,0,-13,20,4,1,-7,30,8]],[6,[1079,-2592,6,-8,8,-6,10,-2,11,0,9,4,8,7,5,9,2,10,-2,10,-4,9,-8,7,-9,5,-10,1,-11,-3,-8,-5,-7,-8,-3,-10,0,-10]],[6,[867,-2605,0,22,-34,0,0,-22]],[4,[968,-2479,0,55,-53,-1,0,-54]],[2,[734,-2375,0,37,-36,1,-1,-15,23,0,0,-9,5,0,-1,-14]],[4,[784,-2365,-48,1,0,-11,17,-11,31,-1]],[7,[482,-2480,22,0,0,20,-22,0]],[4,[528,-2538,0,43,-33,0,0,-43]],[7,[431,-2515,35,0,0,19,-35,0]],[7,[415,-2507,-21,0,0,-33,21,0]],[8,[497,-2723,0,122,-24,0,0,12,-90,0,0,-44,13,0,0,6,9,0,0,10,45,0,0,-10,8,0,0,-21,-39,0,0,-7,-10,0,0,-23,50,0,0,-22,-9,0,0,-9,-31,0,0,-24,54,0,0,10]],[8,[577,-2743,21,0,0,42,-21,0]],[7,[605,-2595,0,21,-29,0,0,-21]],[6,[577,-2535,0,-21,27,0,0,21]],[6,[689,-2806,0,-23,23,0,0,23]],[8,[757,-2825,0,-21,17,0,0,21]],[7,[752,-2870,0,-22,22,0,0,22]],[7,[692,-2855,21,0,0,15,-21,0]],[6,[606,-2828,-22,0,0,-22,22,0]],[7,[642,-2803,0,-22,25,0,0,22]],[8,[416,-2825,15,0,0,24,-14,0]],[6,[484,-2906,1,-22,28,0,-1,23]],[9,[479,-2834,1,-23,37,2,0,22]],[6,[463,-2978,0,-5,-8,0,0,-16,16,1,0,20]],[10,[491,-3107,-1,25,-38,-2,1,-24]],[8,[501,-3102,25,0,0,38,-25,0]],[6,[745,-3003,25,0,0,22,-25,0]],[7,[735,-3069,34,0,0,16,-34,0]],[7,[749,-3114,28,0,1,21,-28,0]],[7,[976,-3044,0,52,-57,0,0,-29,10,0,0,-24]],[6,[833,-2922,33,0,0,16,-33,0]],[7,[900,-2810,0,17,-22,0,0,-17]],[7,[998,-2965,0,30,-70,-1,0,-19,-4,0,0,-11]],[7,[968,-2936,30,1,0,35,-31,0]],[7,[969,-2862,29,0,-1,16,-28,0]],[7,[949,-2901,49,1,0,38,-50,0]],[7,[942,-2846,55,0,0,17,-55,-1]],[7,[998,-2816,0,26,-32,0,0,-25]],[7,[1139,-2924,-35,0,0,-13,35,1]],[7,[998,-3078,0,31,-81,0,0,-35,47,0,0,5]],[6,[1228,-3150,3,-21,31,7,-1,7,-6,-1,-3,13]],[7,[1282,-3140,5,-20,18,6,-5,19]],[6,[1358,-3168,-4,13,-15,-5,3,-13]],[7,[1369,-3134,26,8,-5,15,-26,-8]],[7,[1461,-3101,-6,18,-29,-9,6,-18]],[7,[1188,-2668,6,-9,8,-5,10,-3,11,1,9,4,8,6,5,9,2,10,-2,11,-5,9,-7,7,-9,4,-11,1,-10,-2,-8,-6,-7,-8,-3,-9,-1,-11]],[5,[1279,-2599,-26,18,-9,-13,26,-18]],[4,[1159,-2580,-7,-11,6,-4,-1,-2,23,-17,2,2,7,-5,8,12,-7,5,12,16,-24,16,-13,-17]],[7,[1135,-2268,0,-20,32,0,9,10,-10,10]],[13,[1244,-2267,-24,-1,2,-39,-2,-5,0,-64,2,-5,7,-5,35,1,0,4,3,0,0,-2,19,0,0,3,20,-1,-1,31,-19,1,-30,-2,-2,14,3,0,2,4,0,10,-2,4,-4,0,0,10,35,-1,1,-14,10,0,0,5,6,0,0,9,-5,1,-1,5,7,1,-1,29,-5,1,-1,5,-49,-1,-6,0]],[10,[1337,-2162,2,-273,17,1,0,-6,124,0,0,6,13,0,-1,244,-12,0,0,18,-12,0,0,8,-13,0,0,10,-79,0,0,-8]],[7,[1586,-2617,7,-16,50,18,-9,22,-17,-6,2,-6]],[7,[1654,-2637,-10,20,-44,-21,11,-21,4,3,8,-17,34,17,-8,16]],[4,[1723,-2503,-18,46,-66,-25,12,-30,-3,-2,6,-16]],[7,[1766,-2750,21,10,-22,45,-25,-13,13,-26,4,2]],[7,[1806,-2880,-11,7,-6,-8,19,-13,14,20,-9,5]],[7,[1776,-2844,-23,14,-18,-30,10,-6,-8,-13,12,-7]],[7,[1648,-2941,-55,-38,104,-151,55,38]],[6,[1828,-3199,-17,58,-29,-8,17,-59]],[6,[1967,-3067,-16,3,-4,-27,16,-2]],[6,[2052,-3097,-6,-26,22,-6,7,26]],[6,[2083,-3104,13,-4,4,13,-14,4]],[7,[2197,-3138,-6,-20,20,-7,6,21]],[6,[2368,-3120,9,-13,13,8,-9,13]],[6,[2544,-2742,-18,-19,10,-10,18,20]],[6,[2535,-2624,-15,10,-10,-17,15,-10]],[7,[2601,-2575,-16,11,-15,-21,16,-11,6,8,8,-6,7,10,-9,5]],[5,[2622,-2595,-5,3,-11,-16,10,-7,4,6,5,-4,10,15,-10,8]],[6,[2669,-2592,-9,4,-6,-12,10,-4]],[5,[2658,-2566,19,-13,8,13,-4,2,6,9,-15,10]],[5,[2575,-2526,-19,9,-8,-17,18,-9]],[7,[2567,-2553,-15,-21,13,-9,15,22]],[5,[2539,-2541,-11,-16,22,-16,11,16]],[6,[2490,-2482,-19,-27,19,-13,18,28]],[6,[2545,-2430,-13,7,-14,-30,12,-6]],[5,[2527,-2411,-14,10,-22,-29,16,-11]],[4,[2656,-2383,-15,-5,3,-13,-9,-3,6,-22,9,3,2,-8,21,6,-9,31,-5,-1]],[7,[2578,-2324,-12,8,-17,-24,12,-9]],[7,[2566,-2349,-14,-19,26,-18,14,20]],[5,[2550,-2322,-18,11,-12,-21,18,-11]],[7,[2503,-2301,-8,-12,16,-14,9,14]],[6,[2413,-2333,-10,-16,14,-8,10,16]],[5,[2445,-2353,-20,-26,18,-14,20,26]],[5,[2497,-2393,-18,14,-19,-25,17,-14]],[5,[2458,-2460,-18,13,-17,-25,18,-12]],[9,[2401,-2452,15,-5,4,15,-15,4]],[6,[2361,-2393,-11,-17,8,-5,-3,-6,13,-7,14,22]],[4,[2168,-2344,-26,18,-27,-40,27,-17]],[7,[2193,-2362,-14,9,-34,-51,14,-9]],[3,[2126,-2401,-19,13,-5,-8,19,-13]],[4,[2132,-2423,-13,8,-23,-36,43,-28,11,17,-13,8,3,4,4,-3,18,28,-22,14]],[6,[2155,-2487,10,-8,9,10,-10,8]],[4,[2250,-2491,-25,16,-16,-25,24,-16]],[3,[2296,-2570,-34,23,-11,-16,35,-23]],[3,[2206,-2495,-15,10,-13,-19,15,-10]],[3,[2094,-2407,-15,-22,2,-1,-2,-4,10,-7,2,3,6,-3,15,22]],[8,[1918,-2220,-24,-35,63,-42,13,19,5,-3,13,18,-5,3,13,20,10,-7,29,44,-39,26,3,4,-17,11,-3,-4,-17,12,-9,-13,-15,10,-36,-52]],[2,[1987,-2126,-12,-1,2,-13,12,2]],[6,[2051,-1958,-54,-16,7,-25,54,16,18,-59,45,13,-18,60,54,16,-7,25,-54,-16,-1,4,-11,-4,-1,3,-24,-7,1,-3,-11,-3]],[7,[2527,-2207,-19,-30,19,-12,19,29]],[8,[2552,-2234,-9,-17,19,-10,9,17]],[6,[2591,-2162,8,-1,8,3,6,6,4,8,0,8,-3,8,-5,6,-8,4,-8,0,-8,-3,-7,-6,-3,-7,0,-9,2,-8,6,-6]],[6,[3030,-2086,-4,-12,10,-3,-2,-7,30,-9,6,19]],[7,[3340,-2696,-14,-3,2,-10,14,2]],[6,[3298,-2641,-16,-3,1,-6,-4,-1,1,-9,5,1,1,-7,16,3]],[7,[3138,-2689,-6,29,-16,-3,6,-30]],[6,[3108,-2402,3,-15,15,4,-3,14]],[6,[3225,-2290,-16,-2,5,-26,20,4,-4,23,-5,-1]],[8,[3153,-2340,-21,-4,9,-43,21,4]],[7,[3092,-2254,-18,-5,3,-12,-13,-3,4,-14,31,7]],[5,[2742,-2533,7,-42,27,5,-4,24,-14,-2,-3,17]],[6,[3021,-2648,-9,-4,2,-5,-21,-9,8,-18,37,17,-8,17,-8,-3]],[7,[3032,-2902,-19,-4,3,-15,19,4]],[7,[2899,-2911,1,-21,18,0,-1,21]],[6,[2908,-2870,-19,-4,5,-25,18,3,-1,7,4,1,-2,11,-3,-1]],[7,[2944,-2730,-5,-19,26,-7,6,19]],[12,[2882,-2726,-20,20,-13,-12,8,-8,-4,-4,12,-13]],[7,[2839,-2789,-16,0,1,-8,15,1]],[7,[2811,-2771,-20,-4,4,-21,20,4]],[6,[2800,-2743,-19,-4,4,-22,20,3]],[8,[2745,-2889,-8,-18,12,-5,9,17]],[7,[2832,-2918,-18,-3,3,-20,18,3]],[7,[2958,-3120,-23,1,-2,-18,6,0,-1,-15,17,-1]],[9,[2918,-2941,-18,-3,5,-23,8,1,1,-4,10,2,-3,25,-2,-1]],[8,[2913,-2979,-3,0,6,-31,22,4,-7,33,-19,-4]],[7,[3063,-2950,-15,-3,3,-14,14,3]],[6,[3105,-3152,-20,7,-8,-24,19,-7,5,12,2,-1,3,10]],[9,[3221,-3075,-5,-14,12,-5,5,15]],[6,[3202,-3036,-15,-1,1,-8,-3,0,1,-11,3,1,1,-8,19,2,-2,20,10,1,-1,8,-14,-2]],[7,[3192,-2808,-13,-2,2,-11,13,3]],[7,[3184,-2767,-13,-2,2,-9,13,2]],[7,[3190,-2726,-30,-4,2,-15,30,6]],[6,[3210,-2740,5,-34,25,3,-5,28,-11,-1,-1,6]],[7,[3218,-2848,-13,-3,2,-11,13,3]],[7,[3200,-2850,-12,-2,3,-12,12,2]],[7,[3211,-2896,-12,-2,1,-8,4,1,2,-10,8,1]],[7,[3333,-2932,3,-19,31,5,-1,9,-5,-1,-2,10]],[9,[3361,-2959,-20,-2,2,-26,21,1]],[7,[3385,-3066,-23,-4,3,-13,4,1,3,-15,13,3,-3,15,5,1]],[6,[3369,-3127,19,0,-1,23,-19,0]],[7,[3422,-3134,-15,-1,1,-10,14,1]],[7,[3383,-3188,1,-23,22,1,-1,23]],[6,[3405,-3269,-11,-1,2,-30,21,1,-1,24,-11,0]],[7,[3417,-3317,-22,0,0,-21,4,0,0,-6,9,0,0,6,9,0]],[7,[3414,-3359,-13,2,-4,-22,22,-4,2,14,7,-1,2,15,-15,3]],[7,[3242,-3210,-9,4,-9,-25,9,-3]],[7,[3325,-3519,-14,5,-7,-17,15,-5]],[7,[3394,-3489,-9,-32,19,-6,9,32]],[12,[3264,-3708,20,-6,6,20,-20,6]],[7,[3316,-3792,-17,4,-4,-17,17,-5]],[7,[3249,-3686,-18,5,-6,-22,19,-4]],[7,[3208,-3671,-14,5,-6,-16,6,-2,-1,-2,8,-3]],[7,[2597,-3542,-124,-66,37,-70,123,69]],[7,[2343,-3376,6,-11,19,9,-10,20,-10,-5,4,-8]],[7,[2236,-3218,-21,4,-4,-21,21,-4]],[8,[2234,-3242,-10,1,-1,-13,11,0]],[6,[2188,-3299,-11,26,-35,-14,10,-26]],[7,[2149,-3194,-7,-21,9,-3,2,5,12,-3,5,15]],[8,[2010,-3360,-6,15,6,3,-4,11,-22,-8,10,-27]],[7,[1934,-3381,4,-11,16,5,-9,26,-27,-10,6,-14]],[7,[2024,-3426,23,10,-9,21,-23,-11]],[8,[2054,-3458,-8,15,-11,-5,7,-15]],[6,[1977,-3469,9,-19,19,10,-10,19]],[6,[2036,-3562,-16,31,-36,-18,17,-32]],[6,[1908,-3695,12,-22,21,11,-12,21]],[8,[1972,-3743,-30,-16,8,-15,30,16]],[8,[2592,-3545,-11,20,-363,-190,77,-144,42,22,-54,103,67,35,58,-110,137,72,-5,9,16,8,-28,52,-18,-10,-37,70]],[7,[1234,-3679,-10,35,-36,-10,10,-35]],[7,[1792,-3650,-28,-15,19,-37,28,15]],[7,[1767,-3677,-39,-19,13,-29,42,23,-7,15,-2,-2]],[7,[1558,-3601,6,-20,18,6,-6,19]],[9,[1884,-3206,20,-1,0,11,-20,1]],[6,[1582,-3382,0,-21,12,0,-1,21]],[8,[1541,-3178,-21,-7,9,-27,21,7]],[8,[1477,-3195,-4,16,-16,-4,5,-16]],[7,[1395,-3201,13,-15,15,12,-12,15]],[7,[1401,-3258,3,-12,39,11,-4,14,-5,-1,-2,9,-29,-8,3,-11]],[6,[1459,-3304,8,-18,18,7,-8,18]],[7,[1448,-3430,-36,-11,2,-6,24,6,6,-26,-4,-1,3,-10,22,7,30,-101,-23,-6,2,-8,5,2,10,-36,12,4,-8,31,17,5,-36,123,-17,-5]],[8,[1341,-3499,34,-118,-4,-1,11,-35,26,7,-5,16,54,15,2,-6,-13,-4,10,-34,-25,-7,15,-49,13,4,-2,8,44,12,-6,22,19,5,-4,14,3,1,-9,34,-15,-5,-10,36,-5,-2,-34,118,4,1,-4,16,-30,-9,-1,3,-50,-14,1,-4,-29,-8,5,-17]],[8,[1261,-3581,5,-16,26,8,-5,15]],[7,[1220,-3575,-4,15,-34,-11,7,-26,5,1,4,-13,29,9,-3,15,2,1,-3,9]],[6,[1203,-3442,-20,-6,7,-21,20,6]],[7,[1227,-3444,20,6,-6,19,-20,-7]],[7,[1158,-3397,17,1,-1,26,-18,-1]],[7,[1160,-3294,-17,-4,5,-17,16,4]],[8,[1208,-3353,6,-21,19,5,-6,22]],[6,[1257,-3211,5,-18,26,7,-5,18]],[7,[1104,-3357,5,-10,15,7,-5,10]],[7,[1004,-3402,7,-24,45,12,-7,23]],[7,[981,-3375,-16,-4,7,-24,16,4]],[7,[974,-3368,-5,19,-14,-4,5,-19]],[7,[991,-3204,-18,0,0,-21,18,0]],[6,[954,-3167,0,-37,40,0,0,37]],[6,[839,-3278,26,5,-4,21,-27,-6]],[7,[878,-3301,-6,19,-35,-11,6,-18]],[6,[929,-3363,-16,-3,3,-15,16,3]],[7,[935,-3499,-36,-10,6,-23,36,10]],[7,[1026,-3596,-12,-4,4,-11,12,3]],[7,[944,-3457,13,-58,16,9,-13,53]],[7,[1062,-3435,-6,21,-58,-16,6,-21]],[7,[1062,-3435,-58,-16,5,-20,26,7,4,-10,29,15]],[7,[1111,-3556,-4,15,-22,-6,1,-3,-6,-2,4,-11]],[6,[1045,-3745,-4,-1,4,-11,3,-4,4,0,9,3,-1,2,21,8,-6,18,-32,-7]],[6,[963,-3775,-13,-4,7,-19,26,6,-2,6,3,1,-4,10,-2,-1,-3,8,-12,-5]],[7,[783,-3756,-2,-12,12,-2,2,12]],[7,[902,-3727,-2,-11,9,-2,2,12]],[7,[859,-3723,-33,4,-2,-16,14,-2,-2,-20,20,-2]],[7,[807,-3713,22,-2,2,15,-23,2]],[7,[811,-3739,-19,13,-11,-16,20,-13]],[6,[748,-3682,10,-19,20,10,-11,23,-14,-7,2,-3]],[8,[746,-3742,7,-12,19,11,-7,12]],[8,[642,-3733,5,-9,4,2,8,-16,20,10,-13,25]],[8,[615,-3751,5,-10,-6,-3,6,-11,12,10,3,-6,12,6,-12,24]],[7,[602,-3795,11,-2,2,15,-11,-2]],[7,[714,-3769,-2,-11,25,-4,2,11]],[8,[382,-3754,14,4,-4,13,3,1,-6,14,-14,-3]],[6,[417,-3533,4,-21,19,4,-1,7,12,2,-3,14]],[9,[390,-3411,4,-18,19,5,-4,18]],[8,[475,-3452,6,-20,15,5,-5,19]],[6,[690,-3634,17,5,-4,15,-17,-4]],[7,[751,-3551,19,5,-3,14,-19,-5]],[8,[706,-3446,-13,-4,3,-12,13,4]],[6,[778,-3195,-1,33,-7,0,0,4,-13,0,0,-5,-8,0,1,-24,-8,0,1,-7,-31,-1,1,-20,30,1,1,-9,-32,0,0,-7,-8,0,1,-35,69,1,0,30,-5,0,0,11,15,0,0,28]],[7,[607,-3258,0,15,-17,0,0,-15]],[7,[607,-3298,0,24,-19,0,0,-24]],[7,[527,-3240,-28,1,0,-16,28,0]],[7,[273,-3225,13,0,-1,15,-12,0]],[6,[187,-3168,-1,-30,24,-1,0,30]],[7,[225,-3218,-1,-10,27,0,0,18,-17,0,0,-8]],[7,[204,-3292,16,0,0,27,-16,0]],[7,[270,-3275,-6,11,-10,-6,5,-10]],[7,[308,-3354,2,2,-4,7,-20,-12,10,-18,18,10]],[7,[321,-3420,1,1,-5,11,-32,-16,9,-18,29,16]],[16,[306,-3457,10,-22,16,8,-10,22]],[6,[369,-3626,-29,-7,4,-19,19,5,2,-7,10,2]],[6,[273,-3616,-10,20,-20,-10,8,-22]],[7,[234,-3459,-12,-7,7,-14,13,6]],[9,[287,-3496,15,7,-15,30,-18,-9,8,-17,-3,-2,7,-14,7,3]],[7,[159,-3481,-11,-6,6,-11,11,5]],[7,[187,-3469,-11,-5,5,-10,11,5]],[7,[141,-3630,-9,-5,6,-12,9,4]],[7,[78,-3521,-14,-7,7,-14,14,7]],[7,[74,-3572,7,-14,23,15,-6,12]],[6,[71,-3576,-23,-11,17,-34,23,11]],[7,[78,-3494,-13,-8,10,-17,13,8]],[7,[71,-3292,0,-19,31,0,0,21]],[7,[88,-3338,-5,12,-18,-8,5,-11]],[7,[94,-3321,-8,-5,9,-15,13,7,-7,12,-5,-3]],[8,[179,-3266,-25,0,0,-32,25,0]],[7,[155,-3244,0,-12,24,1,0,19,-17,0,0,-8]],[9,[171,-3205,-16,0,-1,-19,16,0]],[6,[96,-3278,5,0,0,17,-6,-1,0,8,-19,-1,0,-26,20,1]],[7,[22,-3286,0,-19,16,1,-1,18]],[7,[-52,-3226,-31,0,0,-23,31,0]],[7,[-50,-3251,-32,-3,0,-14,13,0,5,-1,0,-2,26,2,0,15]],[6,[-155,-3268,1,17,-36,0,0,-92,38,0,0,19,-15,0,0,56]],[7,[-198,-3269,-21,0,0,-12,21,0]],[6,[-262,-3226,0,-22,33,0,0,22]],[7,[-244,-3198,0,31,-27,-1,1,-31]],[7,[-358,-3312,0,-13,24,0,0,13]],[7,[-423,-3350,8,-23,84,0,5,-12,2,1,5,-13,-2,-1,9,-20,16,6,-24,63]],[9,[-255,-3367,20,1,-2,22,-20,-2]],[6,[-260,-3335,29,0,0,19,-29,0]],[7,[-248,-3373,2,-23,28,3,-1,22]],[8,[-196,-3439,-5,14,-24,-7,5,-17,19,5,0,3]],[6,[-265,-3482,-28,-12,5,-13,6,2,3,-8,23,10]],[7,[-286,-3435,-16,-6,6,-22,3,1,5,-14,15,5]],[9,[-360,-3507,22,8,-49,122,-21,-7,18,-51]],[7,[-294,-3472,-41,-18,6,-14,41,18]],[6,[-245,-3576,-3,14,-12,-3,4,-14]],[7,[-225,-3548,-13,-6,10,-23,11,5,-2,5,3,1,-7,15,13,6,-5,10,-13,-6]],[7,[-240,-3637,-3,-2,11,-17,2,2,2,-3,33,21,-13,21,-33,-20]],[6,[-156,-3469,13,5,-8,21,-5,-2,-4,9,-60,-25,7,-16,51,22]],[6,[-134,-3742,12,-19,28,17,-12,19]],[7,[-138,-3706,-14,-8,15,-24,22,17,-11,19,-11,-6]],[8,[-201,-3650,-29,-16,16,-26,11,7,-4,6,10,7,5,-7,20,13,-14,22,-10,-6]],[7,[121,-3726,12,-23,18,9,-11,23]],[7,[87,-3659,14,-26,21,11,-8,16,9,4,-7,14,-11,-5,2,-3]],[7,[125,-3652,9,-19,11,5,-9,19]],[7,[180,-3649,-14,-10,10,-18,30,16,-9,18,-16,-8]],[7,[190,-3723,-6,11,-11,-5,6,-12]],[7,[156,-3724,12,6,-6,12,-12,-7]],[6,[246,-3788,-8,-7,5,-9,4,2,3,-8,25,14,-9,18]],[7,[252,-3752,-19,-9,10,-15,7,3,1,-3,10,5]],[7,[198,-3781,-12,-6,6,-12,12,6]],[7,[311,-3676,-29,-14,13,-23,14,7,-3,10,3,2,-1,2,9,4]],[7,[382,-3681,-4,22,-20,-4,5,-22]],[6,[363,-3720,27,6,-6,17,-24,-8]],[7,[336,-3764,-4,9,-9,-4,5,-10,-3,-1,3,-5,-3,-1,5,-9,21,11,-7,14]],[7,[-404,-3315,0,-25,22,0,0,4,5,0,0,21]],[8,[-449,-3227,0,-34,86,0,0,34]],[7,[-413,-3205,-41,0,0,-13,41,0]],[6,[3554,-3763,-5,-18,19,-6,6,18]],[6,[3528,-3620,-20,4,-5,-21,19,-5]],[8,[3790,-3432,-13,5,-25,-67,69,-26,25,68,-23,8,-3,-8,-7,3,4,10,-11,4,-3,-10,-15,7]],[6,[3780,-3330,-5,2,-31,-81,48,-18,19,51,78,-29,10,28,-75,28,9,25,-45,16]],[7,[3967,-3210,-52,19,-28,-77,2,-1,-5,-14,46,-17,5,14,3,-2]],[7,[3653,-3290,-24,10,-6,-14,4,-2,-16,-42,20,-8]],[7,[3741,-3344,-42,16,-5,-14,-3,1,-32,-92,9,-3,-3,-6,-4,2,-3,-7,26,-9,2,7,-4,1,2,7,8,-3,1,5,19,-7,6,16,-12,4,9,26,16,-5,2,7,-15,5,7,19,15,-6,3,8,-10,3]],[7,[3724,-2948,-57,-11,5,-25,6,1,10,-54,56,11,-9,48,-6,4]],[7,[3891,-3056,-4,21,-19,-4,11,-53,-3,-1,5,-27,32,6,-12,60]],[7,[3572,-2419,3,-25,9,1,-3,25]],[7,[3650,-2476,-15,-1,1,-13,15,2]],[7,[3616,-2368,6,-30,15,3,-5,30]],[8,[3870,-629,-6,-19,22,-7,6,20]],[7,[3778,-740,-7,-25,56,-14,7,24]],[7,[3516,1592,-1,39,-9,0,0,-4,-8,0,1,-35]],[7,[3538,1689,12,0,1,39,-12,0]],[7,[3485,1732,-26,0,-1,-11,26,-1]],[7,[3458,1717,0,-13,28,0,0,13]],[7,[3622,1798,26,1,0,20,-26,-1]],[7,[3557,1982,-12,0,0,-26,12,0]],[7,[3559,1983,1,-33,11,0,-1,33]],[7,[3579,2074,0,-40,16,0,0,40]],[7,[3637,2054,-40,-1,0,-20,19,0,0,3,21,0]],[7,[3715,2118,-9,1,-1,-13,9,-1]],[7,[3741,1967,-1,23,-15,-1,1,-23]],[7,[3636,1986,-28,0,0,-21,28,0]],[6,[3634,1961,-24,0,0,-15,24,-2]],[7,[3625,1921,13,1,0,19,-13,0,0,-8,8,0,0,-6,-8,0]],[7,[3994,2041,0,3,28,0,0,11,11,0,0,27,-10,0,-1,10,-28,0,0,4,-8,0,0,-9,3,0,0,-6,-10,0,0,-27,10,0,-3,-13]],[6,[3986,1881,29,-1,1,20,-29,1]],[7,[3799,1910,1,-37,11,1,0,36]],[7,[3786,1908,1,-36,11,0,0,36]],[7,[3751,1871,18,1,0,14,-19,0]],[6,[3872,2497,-13,0,1,-29,13,0]],[7,[3919,2408,0,-27,10,1,0,27]],[7,[3778,2277,5,0,1,-55,81,2,-1,31,-61,-2,0,11,8,0,0,17,-9,0,0,13,69,1,-1,31,-93,-2]],[7,[3593,2462,-17,-1,1,-13,16,1]],[7,[3532,2493,-30,-2,1,-39,30,1]],[6,[3462,2496,-14,0,0,-30,6,0,0,3,8,0]],[7,[3496,2581,-10,0,0,-16,13,-1,0,6,-3,0]],[7,[3660,2603,-20,0,0,-6,20,0]],[7,[3843,2546,-1,25,-39,-1,0,-21]],[7,[3879,2571,1,-20,11,0,1,-7,15,0,0,4,11,0,0,24]],[7,[3879,2569,-37,-1,1,-20,11,0,0,-4,26,3]],[7,[3998,2622,-26,0,1,-17,25,1]],[7,[3739,3007,0,26,-19,0,1,-26]],[7,[3707,3012,0,-5,6,0,0,25,-10,0,0,-20]],[7,[3656,3121,-21,0,0,-16,21,0]],[7,[3581,3156,2,26,-36,0,0,-25]],[7,[3568,3208,-34,0,0,-20,34,0]],[7,[3665,3318,-33,-1,0,-9,39,1,0,5,-5,0]],[7,[3771,3277,-47,-1,0,-16,34,0,0,5,13,1]],[7,[3668,3199,-29,-1,0,-13,29,1]],[7,[3641,3143,-15,0,0,-19,11,1,0,6,4,1,17,1,0,10,-7,0,0,21,-10,0]],[7,[3824,3210,1,-16,13,0,1,-4,4,0,0,4,11,0,0,16]],[7,[3849,3275,0,-21,20,1,0,20]],[7,[3955,3264,-36,0,0,-13,36,1]],[7,[3942,3361,-18,0,0,-35,-5,0,0,-9,6,0,0,-5,30,0,0,14,-17,0,0,22,3,0,0,-7,16,0,0,27,-12,0,0,-14,-3,0]],[7,[3998,3126,0,-16,37,0,0,16]],[7,[3954,3080,-30,0,0,-12,30,0]],[7,[3854,3078,-38,0,0,-33,29,0,0,21,9,0]],[7,[3829,3029,0,-20,16,0,0,20]],[7,[3811,3005,18,1,0,28,-19,0]],[7,[3843,2966,0,-31,11,0,0,31]],[7,[3925,3708,27,0,0,14,-27,0]],[7,[3993,3497,0,-17,24,0,0,17]],[7,[3944,3394,-31,1,0,-19,31,0]],[7,[3866,3399,-9,0,-2,-21,2,0,0,-6,9,0]],[7,[3655,3544,-23,0,0,-12,23,0]],[7,[3751,3370,0,30,-12,0,0,-30]],[7,[3716,3400,1,-24,3,0,0,-3,13,0,0,27]],[7,[3713,3400,-11,0,0,-22,11,1]],[7,[3524,3365,10,0,-1,21,-9,0]],[7,[3519,3472,0,-11,13,0,0,11]],[7,[3729,3705,-15,0,1,-29,38,2,0,11,5,0,0,10,-29,-1]],[6,[3482,3757,-31,-1,-1,-17,33,1]],[6,[3522,3913,0,-25,45,-1,4,3,10,0,0,8,-6,1,0,-4,-8,0,0,8,3,0,0,4,5,0,0,-4,6,0,-1,8]],[7,[3750,3974,-31,0,0,-17,31,0]],[7,[3477,3978,0,12,-41,0,0,-12]]],roads:[[2,[-6360,-489,48,-14,100,-22,73,-11,49,-3,498,4,552,10]],[1,[-4834,3881,-145,11]],[1,[-4994,3685,15,207]],[1,[-4979,3892,12,189]],[1,[-5008,3491,14,194]],[2,[-5008,3491,-17,23]],[1,[-4840,1463,-274,79]],[1,[-4796,1620,-273,80]],[3,[-4449,2749,-1e3,-196]],[3,[-5431,2532,1002,195]],[2,[-4896,3345,-112,146]],[1,[-4849,3674,-145,11]],[1,[-4874,3350,-22,-5]],[1,[-4874,3350,25,324]],[2,[-4824,3251,-72,94]],[2,[-4807,475,-195,81]],[1,[-4898,-34,-19,-178,-4,-23,-10,-23]],[1,[-4884,39,-14,-73]],[1,[-4847,245,-37,-206]],[1,[-4704,-1144,-342,-88]],[1,[-4892,-1814,51,-195]],[1,[-4738,-2398,-342,-87]],[1,[-4934,-3031,41,-154]],[1,[-4944,-1620,52,-194]],[1,[-4756,-949,-342,-88]],[1,[-4994,-1425,50,-195]],[2,[-4789,-2204,-342,-87]],[1,[-4977,-2874,43,-157]],[1,[-5028,-2680,51,-194]],[1,[-4934,-3031,-177,-45]],[1,[-4841,-2009,-342,-87]],[1,[-5046,-1232,52,-193]],[1,[-4848,-626,-8,5,-17,3,-171,9,-17,-3,-139,-35]],[2,[-4347,-509,-38,29,-40,26,-43,22,-44,18,-46,15,-47,10,-71,9,-48,2,-49,-2,-71,-9,-294,-63,-65,-13,-62,-10,-151,-12,-242,-6]],[1,[-4806,-754,-343,-88]],[2,[-4898,-34,-152,4]],[2,[-4327,-133,-79,-56,-81,-50,-74,-34,-44,-16,-46,-14,-369,-86,-302,-66,-117,-18,-219,-20]],[1,[-4847,245,-278,7]],[1,[-4825,381,-275,10]],[1,[-4840,1463,-42,-157,-276,80]],[1,[-4970,1054,-91,-239]],[1,[-5078,508,6,5,70,43]],[1,[-4970,1054,-152,5]],[2,[-5002,556,-138,57]],[1,[-5088,499,10,9]],[1,[-5078,508,-8,-19,-14,-98]],[1,[-5061,815,-135,55]],[1,[-5100,391,-25,-139]],[1,[-5061,815,-79,-202]],[2,[-5050,-30,-124,4]],[1,[-5149,-842,51,-195]],[1,[-5050,-30,-27,-266]],[1,[-5098,-1037,52,-195]],[2,[-5234,-1902,342,88]],[1,[-5080,-2485,52,-195]],[1,[-5131,-2291,51,-194]],[2,[-4944,-1620,-342,-87]],[1,[-4994,-1425,-343,-88]],[1,[-5183,-2096,52,-195]],[2,[-4977,-2874,-343,-89]],[1,[-5224,-3073,32,6,21,-6,9,-6,8,-9,8,-21]],[1,[-5234,-3038,95,25]],[1,[-5028,-2680,-343,-87]],[1,[-5224,-3073,13,-52]],[1,[-5234,-1902,51,-194]],[1,[-5046,-1232,-343,-87]],[1,[-5174,-26,-32,-194,-9,-19,-15,-22]],[1,[-5200,-647,51,-195]],[1,[-5125,252,-49,-278]],[1,[-5122,1059,-74,-189]],[1,[-5158,1386,-30,-118]],[2,[-5140,613,-135,57]],[1,[-5069,1700,-276,77]],[2,[-5142,3668,2,30]],[1,[-5025,3514,-34,-35,-100,-91,-91,-80]],[1,[-5114,1542,-44,-156]],[1,[-5069,1700,-45,-158]],[1,[-4994,3685,-146,13]],[2,[-5025,3514,-102,135]],[2,[-5127,3649,-15,19]],[2,[-5140,3698,15,205]],[2,[-5125,3903,14,189]],[1,[-4979,3892,-146,11]],[1,[-5142,3668,-87,116]],[1,[-5125,3903,-146,10]],[1,[-5271,3913,-28,-16]],[1,[-5271,3913,12,190]],[1,[-5229,3784,-70,113]],[2,[-5127,3649,-228,-205]],[1,[-5114,1542,-278,81]],[1,[-5158,1386,-278,79]],[1,[-5250,3308,-105,136]],[1,[-5229,3784,-227,-202]],[1,[-5250,3308,-192,-174]],[1,[-5345,1777,-47,-154]],[1,[-5355,3444,-101,138]],[1,[-5299,3897,-106,141]],[2,[-5355,3444,-212,-191,-45,-52,-14,-22,-32,-65,-24,-35,-101,-80]],[1,[-5392,1623,-273,76]],[1,[-5345,1777,-278,78]],[1,[-5392,1623,-44,-158]],[1,[-5399,263,-25,-158,-16,-78]],[2,[-5339,-433,-69,-12,-47,-6,-83,-3,-37,4,-33,12,-19,14,-11,10,-16,26,-12,38]],[1,[-5379,396,-66,9,-160,4]],[1,[-5353,533,-231,5]],[1,[-5399,263,-41,2,-153,0,-38,3]],[1,[-5337,-1513,-343,-87]],[1,[-5389,-1319,-341,-87]],[1,[-5371,-2767,-342,-88]],[2,[-5320,-2963,-342,-87]],[2,[-5286,-1707,-343,-88]],[1,[-5440,-1125,51,-194]],[2,[-5422,-2573,51,-194]],[2,[-5371,-2767,51,-196]],[1,[-5183,-2096,-343,-88]],[1,[-5389,-1319,52,-194]],[2,[-5577,-1989,343,87]],[1,[-5200,-647,-342,-88]],[1,[-5311,-23,0,25,-129,25]],[2,[-5311,-23,-135,4]],[2,[-5323,689,-85,37]],[1,[-5379,396,-9,-68]],[1,[-5353,533,-26,-137]],[1,[-5323,689,-30,-156]],[4,[-5036,-487,-97,-9,-75,-2,-450,5]],[1,[-5149,-842,-341,-88]],[4,[-5405,-573,219,3]],[2,[-5275,670,-48,19]],[1,[-5196,870,-135,56,-77,-200]],[1,[-5125,252,-274,11]],[1,[-5196,870,-79,-200]],[1,[-5130,528,-223,5]],[2,[-5174,-26,-137,3]],[1,[-5286,-1707,52,-195]],[1,[-5098,-1037,-342,-88]],[1,[-5337,-1513,51,-194]],[2,[-5131,-2291,-343,-88]],[1,[-5320,-2963,31,-114]],[1,[-5289,-3077,5,-19]],[1,[-5284,-3096,19,-73]],[1,[-5284,-3096,53,15,7,8]],[1,[-5224,-3073,-9,4,-19,0,-37,-8]],[1,[-5080,-2485,-342,-88]],[1,[-5262,-3044,28,6]],[1,[-5265,-3169,41,12]],[1,[-5265,-3169,40,-152]],[1,[-5234,-3038,10,-35]],[1,[-4686,-2593,-342,-87]],[1,[-4651,-1338,-343,-87]],[1,[-4841,-2009,52,-195]],[2,[-4601,-1533,-343,-87]],[2,[-4635,-2788,-342,-86]],[1,[-4593,-2946,-341,-85]],[1,[-4789,-2204,51,-194]],[1,[-4553,-3099,-340,-86]],[1,[-4738,-2398,52,-195]],[1,[-4704,-1144,53,-194]],[1,[-4756,-949,52,-195]],[2,[-4892,-1814,343,87]],[2,[-4622,-41,-276,7]],[4,[-4327,-133,-68,-66,-75,-59,-81,-52,-98,-53,-83,-37,-99,-37,-75,-22,-61,-15,-69,-13]],[1,[-4574,379,-251,2]],[1,[-4522,944,-110,84,-20,10,-14,4,-37,5,-267,7]],[1,[-4760,242,-87,3]],[2,[-4734,444,-73,31]],[2,[-4235,-24,-50,-52,-86,-68,-66,-43,-69,-31,-62,-19,-385,-84,-141,-38,-245,-74]],[1,[-4806,-754,50,-195]],[2,[-4551,-389,-80,-29,-95,-24,-116,-20,-194,-25]],[1,[-4760,242,-37,-207,-87,4]],[1,[-4848,-626,12,-16,30,-112]],[4,[-5186,-570,709,7]],[2,[-4347,-509,-49,46,-44,33,-42,25,-87,43,-38,17,-42,14,-32,8,-50,7,-68,0,-48,-7,-297,-70,-195,-40]],[1,[-4825,381,-22,-136]],[1,[-4807,475,-18,-94]],[1,[-4796,1620,-44,-157]],[2,[-4755,3159,-69,92]],[1,[-4703,3663,-146,11]],[1,[-4725,3379,-149,-29]],[1,[-4755,3159,-139,-126]],[1,[-4849,3674,15,207]],[1,[-4834,3881,14,185]],[1,[-4689,3870,-145,11]],[1,[-4703,3663,14,207]],[1,[-4689,3870,16,181]],[2,[-4678,3055,-58,78]],[1,[-4725,3379,22,284]],[2,[-4736,3133,-19,26]],[1,[-4678,3055,-147,-131]],[1,[-4553,1383,-287,80]],[1,[-4515,1541,-281,79]],[2,[-4554,2889,-98,131]],[1,[-4555,3652,-148,11]],[1,[-4574,3410,-151,-31]],[2,[-4652,3020,-26,35]],[1,[-4542,3860,-147,10]],[1,[-4555,3652,9,153,3,15,1,40]],[1,[-4451,3983,-128,8]],[1,[-4424,3440,-150,-30]],[2,[-4449,2749,-105,140]],[1,[-4574,3410,19,242]],[1,[-4515,1541,-38,-158]],[2,[-5040,-525,437,2,71,-9,49,-14,24,-9,42,-20,41,-26,38,-30,36,-33,50,-54,105,-135,52,-62]],[2,[-4553,370,-21,9]],[1,[-4553,370,-18,-132]],[1,[-4553,1383,-22,-76]],[1,[-4522,944,-212,-500]],[1,[-4571,238,-189,4]],[2,[-4574,379,-160,65]],[1,[-4622,-41,-30,-161,-9,-17,-13,-11]],[2,[-5186,-570,640,-43,49,-6,46,-11,45,-17,44,-21,21,-13,39,-28,35,-33,172,-173]],[1,[-4482,-683,-21,3,-10,-2,-293,-72]],[1,[-4571,238,-51,-279]],[1,[-4413,-862,-343,-87]],[1,[-4651,-1338,50,-195]],[1,[-4498,-1921,-343,-88]],[1,[-4578,-2565,-108,-28]],[1,[-4686,-2593,51,-195]],[1,[-4635,-2788,42,-158]],[2,[-4446,-2116,-343,-88]],[1,[-4593,-2946,40,-153]],[2,[-4527,-2760,-108,-28]],[1,[-4527,-2760,-51,195]],[1,[-4395,-2311,-343,-87]],[1,[-4601,-1533,52,-194]],[1,[-4549,-1727,51,-194]],[1,[-4361,-1056,-343,-88]],[1,[-4344,-2506,-234,-59]],[1,[-4498,-1921,52,-195]],[1,[-4310,-1249,-341,-89]],[2,[-4260,-1444,-341,-89]],[1,[-4446,-2116,51,-195]],[1,[-4248,-2858,-345,-88]],[2,[-4292,-2700,-235,-60]],[1,[-4248,-2858,38,-154,-343,-87]],[1,[-4395,-2311,51,-195]],[1,[-4344,-2506,52,-194]],[1,[-4272,-2280,-123,-31]],[1,[-4155,-1835,-343,-86]],[1,[-4351,-1093,41,-156]],[1,[-4361,-1056,10,-37]],[2,[-4549,-1727,341,87]],[1,[-4413,-862,52,-194]],[2,[-5040,-525,145,10,207,23,173,24,76,16,43,13,47,18,45,20,43,23,43,27,40,28,38,31,36,33,53,59,52,71,34,57,25,56,31,87,148,487,75,208]],[1,[-4445,-732,105,-43,16,-9,64,-45,8,-16,0,-8,-4,-11,-95,-229]],[2,[-4240,239,-313,131]],[2,[-4553,370,118,-68,182,-92]],[1,[-4445,-732,32,-130]],[2,[-4253,210,-73,-173,-20,-30,-23,-22,-38,-20,-36,-9,-25,-1,-154,4]],[1,[-4482,-683,17,-10,7,-8,9,-20,4,-11]],[2,[-4429,2727,-20,22]],[1,[-4100,3264,-636,-131]],[1,[-4424,3440,11,202]],[1,[-4125,3391,-699,-140]],[1,[-4413,3642,-142,10]],[1,[-4429,3851,-113,9]],[1,[-4451,3983,-7,72]],[1,[-4429,3851,-12,58,-10,74]],[1,[-4358,3846,-71,5]],[1,[-4353,3733,0,61,-5,52]],[3,[-4429,2727,142,29,60,25]],[3,[-4227,2781,-66,-2,-156,-30]],[1,[-4278,3469,9,125,-1,14,-4,12,-9,8,-12,5,-118,9]],[1,[-4278,3469,-146,-29]],[1,[-4074,3137,-578,-117]],[1,[-3922,1371,-593,170]],[1,[-4045,2991,-509,-102]],[1,[-4215,3836,-143,10]],[1,[-4215,3836,-40,195]],[1,[-4185,3681,-30,155]],[1,[-4125,3391,-22,107]],[1,[-4147,3498,-8,39]],[1,[-4155,3537,-30,144]],[1,[-4147,3498,-131,-29]],[4,[-4027,363,-72,-164,-32,-64,-48,-82,-56,-77]],[2,[-4041,157,-199,82]],[2,[-4477,-563,71,7,47,9,66,19,48,19,64,32,41,24,39,28,54,47,49,53,30,39,25,38,34,64,18,45,15,43,56,187]],[2,[-4253,210,198,-84]],[2,[-3806,565,-176,-408,-29,-55,-35,-59,-39,-57,-35,-45,-38,-46,-61,-63,-42,-39,-71,-56,-45,-32,-72,-45,-44,-23,-58,-26]],[1,[-4135,642,-95,-376,-10,-27]],[2,[-4240,239,-13,-29]],[4,[-4235,-24,-46,-59,-46,-50]],[2,[-4055,126,-53,-96,-35,-57,-68,-91,-34,-36,-68,-62,-121,-98,-74,-52,-43,-23]],[2,[-4207,-1277,-44,-109,-12,-40]],[2,[-4227,-1569,19,-71]],[2,[-4263,-1426,3,-18]],[1,[-4207,-1277,-69,28,-21,3,-13,-3]],[2,[-4260,-1444,33,-125]],[1,[-4310,-1249,47,-177]],[2,[-4105,-2028,-341,-88]],[1,[-4272,-2280,18,-78,-43,-11]],[1,[-4292,-2700,44,-158]],[1,[-4002,-2419,-342,-87]],[2,[-4171,-1187,-36,-90]],[2,[-4119,-1628,-23,16,-54,22,-31,21]],[2,[-4208,-1640,53,-195]],[2,[-4208,-1640,56,12,33,0]],[2,[-4163,-1167,-8,-20]],[2,[-4155,-1835,50,-193]],[1,[-4053,-2223,-219,-57]],[2,[-3950,-2612,-342,-88]],[2,[-4053,-2223,31,-120]],[2,[-4105,-2028,22,-4,15,3]],[2,[-4105,-2028,52,-195]],[2,[-4067,-2010,-17,-6,-21,-12]],[2,[-3942,-1699,-177,71]],[2,[-4068,-2029,1,19]],[1,[-4068,-2029,181,-74]],[2,[-3942,-1699,-125,-311]],[1,[-3887,-2103,-93,-222,-8,-8,-10,-6,-24,-4]],[2,[-4022,-2343,20,-76]],[2,[-4002,-2419,52,-193]],[1,[-3950,-2612,79,-303]],[2,[-3865,-2591,-85,-21]],[2,[-3810,-1371,-132,-328]],[2,[-3755,-1773,-187,74]],[1,[-3755,-1773,-132,-330]],[1,[-3702,-2178,-185,75]],[2,[-3810,-1371,83,212]],[1,[-3622,-1447,-188,76]],[1,[-3702,-2178,-163,-413]],[2,[-3625,-2518,-10,-10,-16,-7,-214,-56]],[1,[-3625,-2518,17,-13,46,-166]],[2,[-3576,-2405,-49,-113]],[1,[-3515,-2253,-187,75]],[2,[-3569,-1848,-186,75]],[1,[-3559,-1280,-63,-167]],[1,[-3569,-1848,-133,-330]],[1,[-3438,-1522,-184,75]],[2,[-3382,-1927,-78,35,-109,44]],[1,[-3438,-1522,-131,-326]],[2,[-3453,-2103,-62,-150]],[2,[-3515,-2253,-61,-152]],[1,[-3541,-2780,15,9,-10,36,-17,3]],[1,[-3541,-2780,9,-34,9,-9]],[1,[-3553,-2732,12,-48]],[1,[-3562,-2697,9,-35]],[1,[-3243,-2539,5,-14,-28,-119,-20,-49,-14,-18,-18,-18,-24,-18,-21,-10,-15,-6,-133,-33,-12,1]],[1,[-3351,-2497,-58,-152,-6,-8,-11,-5,-136,-35]],[1,[-3351,-2497,-225,92]],[1,[-3377,-1363,-15,-44,-46,-115]],[2,[-3382,-1927,-71,-176]],[1,[-3361,-1920,-21,-7]],[2,[-3251,-1597,-16,-27,-32,-69,-39,-97,-40,-105,-4,-32]],[2,[-3382,-1927,16,28,109,272,6,30]],[1,[-3251,-1597,-187,75]],[1,[-3243,-2539,-108,42]],[1,[-3165,-2218,-288,115]],[1,[-3219,-2374,-296,121]],[1,[-3382,-1927,8,-19,12,-6,208,-83,9,0,5,4,3,8,-1,8,-6,6,-217,89]],[1,[-3119,-1267,-186,74]],[2,[-3119,-1267,-132,-330]],[2,[-2530,-1603,-350,158,-60,30,-255,138,-231,110,-148,76,-107,49]],[2,[-3727,-1159,239,-101,61,-29,99,-52,258,-144,66,-32,57,-24,86,-31,129,-35,97,-21,157,-27]],[4,[-3364,-1287,384,-185,132,-58,97,-37,90,-32,183,-56]],[4,[-2530,-1603,-139,44,-136,50,-129,55,-107,50]],[4,[-1725,-1830,-805,227]],[4,[-2478,-1655,743,-209]],[2,[-1735,-1864,247,-95,96,-34,114,-33,95,-18,49,-5,72,-4,274,0,375,-3]],[2,[-408,-1945,-357,5,-461,22,-87,10,-88,13,-324,65]],[4,[-1735,-1864,300,-85,99,-24,134,-25,145,-17,144,-7,950,1,105,3]],[1,[-668,-2352,0,-58]],[1,[-668,-2410,-1,-182]],[1,[-492,-1815,-40,-29,-30,-17,-18,-4,-44,-1]],[1,[-687,-1488,267,1]],[1,[-492,-1815,21,-3,51,0]],[1,[-420,-1796,-46,-1,-13,-6,-13,-12]],[1,[-668,-2410,252,0]],[1,[-669,-2592,253,1]],[1,[-669,-2592,4,-126,7,-38,3,-8,8,-7,10,-5,11,-2,211,1]],[1,[-415,-2777,0,-172]],[1,[-416,-2591,1,-186]],[1,[-415,-2949,0,-15]],[1,[-415,-2964,0,-176]],[2,[-413,-2056,-5,-100,2,-254]],[1,[-416,-2410,0,-181]],[2,[-408,-1945,-5,-111]],[2,[-420,-1796,0,-22]],[2,[-420,-1818,0,-99,2,-13,10,-15]],[2,[-408,-1945,9,9,5,14,1,115]],[1,[-420,-1818,12,3,15,8]],[1,[-393,-1807,-12,8,-15,3]],[2,[-420,-1558,0,-238]],[2,[-420,-1487,27,0]],[2,[-420,-1487,0,-71]],[2,[-420,-1558,8,-12,4,-17,2,-78,4,-12,9,-12]],[2,[-393,-1689,0,202]],[2,[-393,-1807,0,118]],[2,[-413,-2056,228,2]],[2,[-189,-1945,-219,0]],[2,[-357,-986,-18,-1,-15,-5,-17,-12,-8,-12,-6,-17,-1,-16,3,-16,22,-46,68,-117,112,-176]],[2,[-393,-1487,192,0]],[2,[-240,-1420,7,-6,11,-4,16,2,8,5,5,8,2,16,-3,9,-48,84,-73,148,-32,42,-25,50,-6,17,1,29,9,14,5,3,13,2]],[1,[-124,-1807,-269,0]],[1,[-416,-2591,313,1]],[2,[-416,-2410,312,1]],[1,[-415,-2777,311,2]],[1,[-106,-2951,-309,2]],[1,[-415,-2964,309,-2]],[1,[-293,-3141,3,-199,4,-21,20,-55]],[1,[-266,-3416,-57,-20]],[1,[-415,-3140,122,-1]],[1,[-485,-3140,70,0]],[1,[87,-3991,-68,-35,-12,-1,-10,6,-183,302,0,12,5,6,58,39]],[1,[-123,-3662,111,69]],[2,[-58,-3488,6,-28,40,-77]],[2,[-103,-3141,4,-245,13,-47,28,-55]],[1,[-186,-3549,128,61]],[1,[-186,-3549,63,-113]],[1,[-266,-3416,17,-46,63,-87]],[1,[-293,-3141,190,0]],[2,[-240,-1420,39,-67]],[2,[-201,-1487,19,-31,38,-54,22,-52]],[2,[-201,-1487,87,1]],[2,[-155,-1404,-35,89,-26,58,-5,20,1,23,5,15,7,11,7,7,13,9,20,6,15,2,55,1]],[2,[-124,-1888,-12,-30,-8,-11,-15,-9,-30,-7]],[2,[-126,-1946,-63,1]],[2,[-185,-2054,59,0]],[2,[-185,-2054,25,-7,16,-7,11,-10,11,-16]],[2,[-126,-2054,4,-40]],[2,[-126,-1946,0,-108]],[2,[-124,-1888,-2,-58]],[2,[-98,-1953,-28,7]],[2,[-126,-2054,29,1]],[2,[-97,-2053,-1,100]],[2,[-98,-1953,-3,146]],[1,[-101,-1807,-23,0]],[2,[-124,-1807,0,-81]],[2,[-122,-1624,-2,-183]],[2,[-114,-1486,-8,-138]],[2,[-114,-1486,21,0]],[2,[-98,-1163,-16,-323]],[2,[-98,-1163,20,-1]],[2,[-93,-1486,7,183,8,139]],[2,[-101,-1807,0,153,8,168]],[2,[-104,-2303,4,12,3,21,0,217]],[2,[-122,-2094,10,-184,2,-12,6,-13]],[2,[-104,-2303,0,-106]],[2,[-104,-2409,1,-181]],[2,[-103,-2590,1,-161,-2,-24]],[2,[-104,-2775,-2,-22,0,-154]],[2,[-106,-2951,0,-15]],[2,[-106,-2966,1,-158,2,-17]],[1,[-104,-2775,231,1]],[2,[-104,-2409,230,1]],[1,[-97,-2053,227,-2]],[1,[130,-2055,4,6,1,8,-1,9,-5,8,-82,69,-7,2,-138,0]],[2,[-93,-1486,243,1]],[2,[-78,-1164,217,0,27,3]],[4,[-217,-1404,148,-227,149,-218,43,-58,41,-45,39,-36,59,-42,53,-29]],[3,[153,-1425,-3,-60]],[3,[159,-1310,-6,-115]],[3,[166,-1161,-7,-149]],[2,[227,-621,-18,-125,-10,-181,-41,-857,2,-70,4,-29]],[3,[220,-1312,-61,2]],[3,[153,-1425,4,-12,8,-10,7,-4,10,-2,13,2,7,5,9,9,4,9]],[3,[150,-1485,64,0]],[4,[518,-1913,-133,-11,-59,3,-43,9,-24,8,-49,24,-32,21,-38,32,-32,36,-187,270,-76,117]],[2,[150,-1485,-6,-272,7,-72,13,-54]],[1,[130,-2055,-5,-120,2,-128,-1,-105]],[1,[126,-2408,1,-366]],[1,[127,-2774,1,-365]],[1,[128,-3139,1,-161,3,-10,39,-72]],[2,[188,-3914,-14,7,-8,9,-125,243]],[1,[41,-3655,152,78]],[1,[-58,-3488,229,106]],[2,[-103,-3141,231,2]],[2,[41,-3655,-79,145,-20,22]],[2,[-12,-3593,162,-317,8,-22]],[1,[366,-3487,78,-318]],[1,[339,-3138,0,-161]],[1,[339,-3299,3,-91,24,-97]],[1,[171,-3382,168,83]],[1,[193,-3577,173,90]],[1,[193,-3577,144,-282]],[2,[128,-3139,211,1]],[1,[127,-2774,211,0]],[2,[126,-2408,170,0]],[3,[214,-1485,1,57]],[3,[220,-1312,9,164]],[3,[215,-1428,5,116]],[2,[347,-1884,-25,14,-39,29,-21,22,-24,35,-13,26,-15,42,-11,49,-8,51,-3,89,37,790,2,116]],[2,[347,-1884,-31,25,-27,30,-20,30,-13,30,-10,41,-26,147,-6,96]],[3,[214,-1485,298,1]],[1,[296,-2408,2,-115,6,-19,22,-27]],[1,[326,-2569,6,-8,2,-10,2,-170,2,-17]],[1,[338,-2774,1,-16,0,-348]],[1,[338,-2774,213,2]],[1,[326,-2569,36,13,188,-3]],[2,[296,-2408,254,1]],[2,[518,-1913,-68,3,-49,7,-27,8,-27,11]],[1,[528,-1152,-16,-332]],[2,[164,-1883,8,-23,21,-36,19,-25,22,-21,42,-26,53,-25,36,-12,37,-9,65,-8,48,0,47,4,195,27,135,11]],[2,[315,-2059,53,-23,41,-13,51,-10,48,-4,46,1,35,4,178,35,47,7]],[2,[142,-2018,201,-5,132,0,272,7,231,-5]],[3,[512,-1484,162,0]],[4,[315,-2059,42,-14,67,-13,56,-6,50,1,52,6,256,51,54,8]],[1,[548,-2308,2,-99]],[1,[550,-2407,0,-152]],[1,[550,-2559,1,-213]],[1,[551,-2772,2,-366]],[1,[553,-3138,0,-186,5,-28,81,-331,7,-17]],[1,[498,-3777,148,77]],[2,[339,-3138,214,0]],[1,[444,-3805,54,28]],[1,[519,-3827,-10,9,-4,9,-7,32]],[1,[646,-3700,243,126]],[2,[553,-3138,251,0]],[1,[551,-2772,252,1]],[2,[550,-2407,253,1]],[1,[672,-1684,-1,-196]],[1,[674,-1484,-2,-200]],[3,[674,-1484,338,2]],[1,[672,-1684,340,-3]],[1,[1013,-1876,-316,-6,-26,2]],[1,[801,-2095,5,23,8,10]],[1,[803,-2489,0,-282]],[1,[801,-2095,2,-311]],[1,[803,-2771,1,-367]],[1,[803,-2771,213,1]],[2,[803,-2406,212,1]],[3,[814,-2062,81,7,119,1]],[2,[892,-2026,86,5]],[3,[1012,-1482,0,-205]],[2,[1011,-1238,1,-244]],[3,[1012,-1687,1,-189]],[3,[1013,-1876,1,-178]],[3,[1015,-2405,1,-365]],[3,[1014,-2054,1,-351]],[3,[1016,-2770,1,-368]],[1,[889,-3574,213,113]],[2,[804,-3138,213,0]],[1,[804,-3138,1,-125,84,-311]],[1,[889,-3574,1,-21,-1,-28,-26,-260]],[3,[1159,-3643,71,-238,61,-104]],[1,[1260,-3381,-64,244]],[1,[1102,-3461,158,80]],[3,[1102,-3461,9,-18,48,-164]],[1,[1159,-3643,-114,-36,-16,-9,-13,-14,-9,-27,2,-21,40,-122]],[1,[1017,-3138,179,1]],[3,[1017,-3138,1,-64,3,-19,50,-175,31,-65]],[1,[1016,-2770,149,-1]],[2,[1015,-2405,183,1]],[3,[1014,-2054,129,-1,54,-2]],[1,[1196,-1875,-183,-1]],[3,[1125,-1482,-113,0]],[1,[1011,-1238,143,-3]],[3,[1196,-1481,-71,-1]],[3,[1125,-1482,24,-10,14,-11,13,-15,8,-14,12,-32]],[3,[1197,-2057,-1,182]],[3,[1196,-1564,0,-311]],[3,[1196,-1564,0,83]],[1,[1286,-1481,-90,0]],[3,[1197,-2057,1,-347]],[1,[1196,-3137,205,59]],[4,[142,-2018,371,26,173,9,435,9,46,-3,49,-6,70,-15,46,-14,45,-17,66,-31,40,-24,40,-26,56,-44,52,-50,77,-87,227,-240,151,-131,168,-132,52,-49,34,-35,32,-37,56,-80,24,-42,82,-174,76,-144]],[2,[978,-2021,135,-2,94,-7,48,-9,45,-11,70,-25,83,-43,40,-26,38,-29,71,-68,90,-101]],[3,[1198,-2404,3,-21,7,-26,11,-28,20,-30,23,-24,25,-20,154,-83]],[2,[2303,-2681,-113,85,-122,87,-94,75,-71,64,-230,241,-55,50,-51,39,-60,39,-43,23,-45,21,-46,18,-71,22,-73,14,-49,5,-196,-2,-466,-13]],[1,[1401,-3078,48,8,60,16,12,-4,5,-7,13,-30,35,-122]],[1,[1434,-3290,31,16]],[1,[1401,-3078,64,-196]],[1,[1260,-3381,174,91]],[1,[1421,-3916,-46,141,-108,379,-7,15]],[2,[1737,-3746,-106,-58]],[2,[1640,-3822,107,57]],[1,[1574,-3217,138,-481,25,-48]],[1,[1574,-3217,70,35]],[1,[1434,-3290,63,-224,97,-310]],[1,[1465,-3274,109,57]],[3,[1441,-2636,112,-61]],[1,[1441,-2636,201,76]],[1,[1286,-1481,433,1]],[1,[1766,-2183,-103,-119,-17,-27,-17,-39,-5,-20,-7,-51,1,-31,5,-34,19,-56]],[1,[1642,-2560,61,24]],[1,[1756,-2807,-7,-12,-95,-43,-9,-2,-19,2,-76,148,3,17]],[3,[1553,-2697,203,-110]],[1,[1642,-2560,105,-206,7,-16,2,-25]],[3,[1756,-2807,32,-19]],[1,[1703,-2536,49,-24,143,-107]],[1,[1703,-2536,38,16]],[1,[1719,-1480,0,-34,-8,-264]],[1,[1719,-1480,149,-7]],[1,[1862,-1981,-2,-74,-5,-23,-13,-20,-76,-85]],[1,[1967,-1596,-64,-103,-16,-30,-13,-35,-6,-27,-2,-27,-4,-163]],[1,[1862,-1981,67,-37,22,-10,17,-4]],[1,[1766,-2183,99,-105,56,-54,44,-37,79,-59]],[1,[1895,-2667,-107,-159]],[1,[1719,-3143,97,47,13,5,16,0,18,-3,86,-24]],[3,[1788,-2826,177,-118]],[1,[1867,-3675,10,-20]],[1,[1747,-3765,25,-47]],[1,[1737,-3746,10,-19]],[2,[1867,-3675,-130,-71]],[2,[1747,-3765,130,70]],[1,[2087,-3581,32,-61,44,-78]],[2,[2184,-3502,-108,-60]],[1,[2079,-3153,-12,-51,-1,-31,4,-35,4,-14,13,-33,97,-185]],[1,[2079,-3153,116,-31]],[1,[2076,-3562,11,-19]],[1,[1949,-3118,130,-35]],[1,[1949,-3118,-12,-64,-3,-53,3,-24,12,-51,15,-39,112,-213]],[2,[1877,-3695,210,114]],[1,[1877,-3695,110,-213]],[2,[2076,-3562,-209,-113]],[1,[1895,-2667,246,-183,9,-8,3,-8,0,-9,-5,-9,-6,-6,-177,-54]],[2,[1692,-2342,207,-250,71,-77,72,-70,83,-69,58,-44]],[1,[2012,-1506,-22,2,-47,15,-26,5,-31,2,-18,-5]],[1,[1868,-1487,18,-7,46,-5,28,-7,19,-12,10,-15]],[1,[1991,-1544,-5,-16,-19,-36]],[1,[1989,-1533,2,-11]],[1,[1991,-1544,10,-13,19,-5]],[1,[1967,-1596,26,22,14,8,13,4]],[1,[2012,-1506,-11,-5,-6,-5,-6,-17]],[1,[2023,-1504,-11,-2]],[1,[2020,-1562,12,1]],[1,[2032,-1561,16,8,6,9,3,10]],[1,[2057,-1534,-1,9]],[1,[2085,-1463,-36,-29,-26,-12]],[1,[2056,-1525,-5,9,-7,7,-9,4,-12,1]],[1,[2056,-1525,3,20,26,42]],[1,[2032,-1561,18,-4,48,-28]],[1,[2098,-1593,-29,34,-12,25]],[1,[2085,-1463,110,100]],[1,[2044,-2438,176,-130]],[1,[2134,-2304,-90,-134]],[3,[1965,-2944,300,-200,48,-36]],[1,[2146,-2286,-12,-18]],[1,[2134,-2304,40,-25]],[1,[2213,-1328,9,-10]],[1,[2195,-1363,27,25]],[1,[2222,-1338,34,31,2,9,-3,6,-8,3,-9,-3,-26,-24,-2,-4,3,-8]],[1,[2098,-1593,46,-36,59,-38,62,-33,54,-24]],[1,[2293,-1788,-23,-57]],[1,[2195,-1363,56,-45,47,-32,55,-34,55,-29]],[1,[2319,-1724,-26,-64]],[1,[2220,-2568,177,-130]],[1,[2315,-2430,-95,-138]],[4,[2591,-3221,-65,136,-24,45,-52,84,-27,38,-35,44,-32,37,-37,37,-45,41,-155,124]],[3,[2313,-3180,29,-25]],[1,[2302,-3465,74,-141]],[2,[2402,-3384,-111,-60]],[1,[2163,-3720,213,114]],[2,[2196,-3523,106,58]],[1,[2291,-3444,11,-21]],[1,[2195,-3184,89,-24,16,4,13,24]],[1,[2195,-3184,-7,-47,7,-32,96,-181]],[2,[2291,-3444,-107,-58]],[2,[2087,-3581,109,58]],[1,[2184,-3502,12,-21]],[1,[2163,-3720,104,-194]],[1,[2267,-3914,70,35,391,189]],[3,[2500,-3361,22,-33,63,-64,20,-25]],[1,[2376,-3606,229,123]],[3,[2481,-3346,19,-15]],[2,[2183,-2852,37,-39,37,-33,38,-39,69,-84,20,-27,230,-352,55,-72,53,-76,61,-65]],[2,[2481,-3346,-29,-10,-50,-28]],[3,[2342,-3205,139,-141]],[2,[2302,-3465,198,104]],[1,[2342,-3205,-12,-24,-1,-14,31,-54,42,-87]],[2,[2183,-2852,52,-34,55,-46,42,-42,59,-69,48,-62,117,-185,54,-65]],[2,[1692,-2342,234,-240,157,-144,179,-146,210,-166,60,-44,58,-39,70,-41,158,-77,240,-87,60,-23,115,-51]],[1,[2491,-2560,-94,-138]],[1,[2500,-2170,-9,-4,-6,-7,-76,-111]],[1,[2315,-2430,176,-130]],[1,[2409,-2292,-94,-138]],[1,[2408,-1503,-89,-221]],[1,[2319,-1724,65,-23,68,-19,81,-15,60,-6]],[1,[2293,-1788,77,-25,78,-18,55,-9,86,-7]],[1,[2408,-1503,84,-34,50,-17,61,-16,12,-8,3,-6,0,-10,-20,-193]],[1,[2586,-2420,-95,-140]],[1,[2409,-2292,177,-128]],[1,[2397,-2698,178,-129]],[1,[2575,-2827,-33,-52]],[2,[3025,-3288,-60,18,-145,55,-87,40,-42,23,-46,31,-40,31,-52,50,-47,58,-70,102,-27,33,-59,58,-56,46,-89,61,-86,47]],[2,[2857,-3459,-116,142,-45,63,-90,143,-54,99,-69,114,-28,40,-32,39,-69,76,-51,62]],[1,[2667,-2688,-92,-139]],[1,[2575,-2827,171,-128]],[2,[3025,-3288,-56,28,-134,61,-87,56,-35,29,-74,70,-191,224,-51,56,-34,34,-60,49]],[1,[2586,-2420,89,-66,12,-12,9,-12,11,-27,29,-152]],[1,[2491,-2560,31,-21,145,-107]],[1,[2500,-2170,10,-1,8,-3,159,-111,-91,-135]],[1,[2589,-1847,35,-2]],[1,[2593,-1787,5,0]],[1,[2589,-1847,4,60]],[1,[2598,-1787,131,-6,23,4,12,7,11,16,15,38,1,25]],[1,[2667,-2688,79,-54]],[1,[2746,-2955,-39,-63]],[1,[2736,-2689,10,-53]],[1,[2746,-2742,49,-248]],[1,[2746,-2955,49,-35]],[3,[2789,-3182,-25,-7,-47,-19,-27,-13]],[2,[2847,-3796,42,63,18,52,4,30,-3,38,-3,19,-13,36,-19,33,-27,31,-73,61,-65,64,-117,148]],[3,[2728,-3690,63,-132]],[2,[2776,-3271,-19,31,-12,10,-21,9,-16,1,-18,-1]],[3,[2605,-3483,37,-53,14,-23,38,-67,34,-64]],[3,[2772,-3722,-79,148,-14,24,-58,80,-25,30,-57,59,-39,20]],[3,[2500,-3361,94,51,57,21,37,9,37,6,51,3]],[3,[2690,-3221,-32,-18,-112,-69,-65,-38]],[3,[3104,-3286,-162,88,-48,15,-32,5]],[2,[2886,-3424,-32,56,-4,13,-1,16,8,19,10,11,20,13,11,1]],[3,[2811,-3274,49,-9,38,-12]],[2,[2847,-3796,30,24,27,30,15,27,15,39,0,64,-4,21,-10,34,-22,38,-41,60]],[2,[2815,-3808,32,12]],[3,[2815,-3808,-43,86]],[2,[2783,-3639,28,-23,11,-13,9,-15,7,-28,-2,-28,-21,-62]],[2,[2783,-3639,27,-39,8,-15,3,-10,0,-8,-7,-13,-11,-6,-14,0,-17,8]],[2,[2886,-3424,-43,48,-25,35,-42,70]],[1,[2862,-3178,-31,21,-10,14,-5,16,-6,37]],[3,[2862,-3178,-32,0,-41,-4]],[3,[2776,-3271,35,-3]],[3,[2789,-3182,-7,-28,0,-29,3,-9,5,-8,21,-18]],[1,[2810,-3090,-21,-92]],[1,[2795,-2990,14,-81,1,-19]],[1,[2736,-2689,97,16,37,-2,37,-10]],[1,[2810,-3090,54,7,22,1,74,-7]],[1,[2949,-2054,-48,-15,-17,-14,-13,-19,-3,-13,-2,-21,18,-51,95,-193]],[1,[2907,-2685,1,-34,7,-51,41,-180,6,-38,2,-62,-4,-39]],[1,[2907,-2685,107,-30]],[1,[3076,-2657,-11,-25,-12,-14,-16,-11,-23,-8]],[1,[3014,-2715,81,-23]],[1,[2960,-3089,33,-5,72,-17,89,-31]],[1,[3076,-2657,19,-81]],[1,[2979,-2380,20,20,31,23,20,11,32,12,29,4,30,0,22,-4,20,-9]],[1,[2949,-2054,60,6,16,0,29,-5,30,-13,23,-18,17,-19,11,-17,11,-25,8,-29,29,-149]],[1,[2979,-2380,49,-115,22,-66,26,-96]],[1,[3095,-2738,35,-150,26,-155,2,-54,-4,-45]],[2,[3352,-3390,-42,1,-150,51,-135,50]],[1,[3233,-3400,-42,-145]],[1,[3191,-3545,-32,-114,-2,-18,4,-15,7,-7,12,-8,54,-20]],[2,[2847,-3796,45,21,24,1,16,-2,20,-9,23,-20,255,-240,31,-32,28,-33,54,-69,66,-105,51,-56]],[1,[3154,-3142,-4,-20,-46,-124]],[3,[2898,-3295,219,-72,116,-33]],[2,[3251,-3879,-70,73,-324,347]],[4,[3506,-4333,-43,86,-35,61,-80,121,-61,79,-49,56,-89,92,-256,220,-110,116,-64,80,-62,86,-39,64,-27,51]],[4,[2610,-3355,27,-43,41,-55,58,-70,71,-78,91,-87,204,-172,34,-33,76,-78,37,-42,46,-57,42,-60,41,-61,49,-82,33,-67]],[2,[3251,-3879,-44,64,-221,258,-100,133]],[1,[3234,-3727,197,-75]],[1,[3357,-3256,6,-80,-1,-16,-3,-18,-7,-20]],[1,[3191,-3545,282,-104]],[1,[3348,-3161,9,-95]],[1,[3299,-3198,13,1,11,3,10,7,8,10,7,16]],[1,[3299,-3198,15,-11,28,-28,15,-19]],[3,[3233,-3400,153,-58]],[1,[3234,-3810,0,83]],[3,[3352,-3390,-33,19,-100,36,-115,49]],[1,[3154,-3142,128,-47,17,-9]],[1,[3183,-2323,165,-838]],[1,[3454,-2792,19,3]],[1,[3473,-2789,1,17,-7,36,-8,5,-9,1,-7,-3,-3,-7,7,-35,7,-17]],[3,[3615,-3542,42,-16]],[1,[3657,-3558,-39,-141]],[1,[3618,-3699,-43,-154]],[1,[3473,-3649,145,-50]],[1,[3567,-3469,2,-16]],[3,[3514,-3505,101,-37]],[1,[3569,-3485,8,-22,8,-15,30,-20]],[3,[3585,-3476,-18,7]],[1,[3569,-3485,16,9]],[1,[3585,-3476,10,25,1,17,-2,15,-121,630]],[1,[3514,-3505,-41,-144]],[1,[3454,-2792,15,-45,11,-53,16,-90,0,-17,40,-205,35,-227,-4,-40]],[3,[3567,-3469,-215,79]],[3,[3386,-3458,128,-47]],[1,[3386,-3458,56,1,93,-34,18,-1,16,7]],[1,[3473,-3649,-42,-153]],[3,[3657,-3558,329,-121]],[1,[3473,-2789,205,37,48,-6,25,0,131,26,32,16,13,9,11,12,38,56,14,14,15,9,12,6,162,32,23,-1]],[3,[3986,-3679,145,-54]],[1,[3986,-3679,6,-303]],[3,[4230,-3715,-645,239]],[2,[-4027,363,-94,-313,-18,-85,-49,-422,-1,-35,2,-40,11,-83]],[3,[-4015,2844,-55,-14,-157,-49]],[1,[-4100,3264,-25,127]],[1,[-4074,3137,-26,127]],[1,[-4045,2991,-29,146]],[1,[-4015,2844,-30,147]],[4,[-3806,565,-346,-948,-18,-69,-6,-44,-3,-72,3,-47]],[2,[-4041,157,-14,-31]],[2,[-3921,-564,-242,-603]],[2,[-4477,-563,73,4,45,5,45,8,44,12,40,14,451,176,45,20,30,19,27,22,24,27,21,29,14,26,15,37,39,122]],[1,[-3921,-564,-149,61]],[1,[-3866,-429,-55,-135]],[2,[-4135,-535,14,69,13,45,13,39,24,58,54,111,109,195,30,61,19,46,22,58,18,60,79,301,20,67,34,87,21,40,32,56]],[4,[-4135,-535,2,32,6,51,9,46,14,46,347,972,38,91,33,63]],[1,[-3761,1129,-69,22,-138,34]],[1,[-3729,3055,-316,-64]],[1,[-3758,3200,-316,-63]],[1,[-3782,3328,-106,-23,-212,-41]],[1,[-3922,1371,-46,-186]],[1,[-3810,3454,-315,-63]],[1,[-3917,3989,-16,3,-14,8,-8,10]],[1,[-3897,3893,-20,96]],[1,[-3867,3746,-30,147]],[1,[-3806,3975,-111,14]],[1,[-3838,3601,-317,-64]],[1,[-3867,3746,-318,-65]],[1,[-3897,3893,-306,-60,-12,3]],[1,[-3474,3993,-334,149]],[1,[-3535,3376,-247,-48]],[1,[-3537,3852,-269,123]],[1,[-3536,3509,-274,-55]],[1,[-3537,3640,-78,3,-223,-42]],[1,[-3539,3811,-328,-65]],[1,[-3838,3601,-29,145]],[1,[-3810,3454,-28,147]],[1,[-3806,3867,0,108]],[1,[-3806,3975,-2,167]],[1,[-3782,3328,-28,126]],[1,[-3729,3055,-29,145]],[2,[-3051,2363,-29,-6,-190,-10,-792,-38,-31,1,-24,9,-19,19,-293,389]],[1,[-3715,1313,-46,-184]],[1,[-3758,3200,-24,128]],[3,[-3697,2910,-318,-66]],[1,[-3715,1313,-207,58]],[4,[-3584,1047,-68,-64,-77,-84,-59,-76,-45,-66,-38,-62,-33,-64,-32,-65,-91,-203]],[3,[-3583,-4,-128,32,-93,30,-237,99]],[3,[-4055,126,145,-60,79,-31,108,-35,129,-34]],[2,[-3598,947,-54,-48,-36,-40,-52,-70,-40,-67,-51,-99,-210,-466]],[2,[-3734,-639,-187,75]],[1,[-3734,-639,-116,-290,-2,-10,2,-10]],[1,[-3708,-1029,-128,62,-9,7,-5,11]],[4,[-4176,-615,8,-47,13,-49,17,-50,20,-42,33,-54,29,-40,31,-35,35,-33,57,-43,42,-24,527,-255]],[1,[-3761,1129,-39,-160]],[2,[-4095,-915,47,-43,39,-31,61,-43,45,-26,66,-31,473,-198]],[2,[-3594,-34,-41,-141,-15,-29,-19,-24,-25,-19,-17,-7,-17,-5,-36,1,-16,4,-17,8,-22,17,-21,29,-9,24,-4,28,2,48,31,191]],[2,[-3727,-1159,46,117]],[2,[-3041,-1404,-498,268,-128,67,-173,85,-42,24,-61,38,-76,59,-71,65,-33,36,-173,202,-51,51]],[4,[-3598,947,-60,-78,-26,-41,-33,-58,-46,-93,-43,-112]],[4,[-3820,91,50,187,72,302,32,98,33,80]],[1,[-3697,2910,-32,145]],[1,[-3613,1093,-62,13,-86,23]],[1,[-3567,1272,-148,41]],[1,[-3532,3246,-226,-46]],[1,[-3527,3095,-202,-40]],[3,[-3528,2944,-169,-34]],[1,[-3673,169,9,4,16,0,113,-30]],[2,[-3548,-714,-186,75]],[2,[-3681,-1042,133,328]],[4,[-3041,-1404,-124,56,-555,260,-126,64,-41,25,-39,27,-54,49,-32,36,-35,49,-31,53,-28,67,-14,51,-12,68,-3,64]],[1,[-3395,-338,-185,75,-154,-376]],[3,[-3594,-34,30,-8]],[2,[-3583,-4,-11,-30]],[3,[-3557,-11,-26,7]],[2,[-3547,98,-36,-102]],[2,[-3564,-42,7,31]],[2,[-3557,-11,11,68,-1,41]],[1,[-3622,335,125,-34]],[1,[-3458,458,-83,21,-53,15,-17,9,-11,10]],[2,[-3547,98,12,45]],[2,[-3548,-714,153,376]],[2,[-3497,301,7,25]],[2,[-3490,326,32,132]],[2,[-3535,143,38,158]],[1,[-3528,2944,1,151]],[1,[-3527,3095,-5,151]],[1,[-3532,3246,-3,130]],[1,[-3567,1272,-38,-139,-8,-40]],[1,[-3535,3376,-1,133]],[1,[-3536,3509,-1,131]],[1,[-3537,3640,-1,151]],[1,[-3538,3791,-1,20]],[1,[-3539,3811,-1,17,3,24]],[1,[-3537,3852,5,17,58,124]],[1,[-3474,3993,62,141]],[1,[-3289,3636,-248,4]],[1,[-3290,3790,-119,-1,-129,2]],[1,[-3256,3895,-218,98]],[1,[-3242,1180,-325,92]],[1,[-3336,853,-141,39]],[1,[-3379,397,-41,54,-16,13,-18,11]],[1,[-3292,277,-255,-179]],[1,[-3292,1006,-146,38,-17,7,-24,20,-16,8,-17,3,-56,2,-45,9]],[4,[-3633,758,53,90,28,40,43,56,32,37,64,66,120,109]],[2,[-3458,458,4,17]],[1,[-3379,397,-83,-62,-14,-6,-14,-3]],[3,[-3564,-42,129,-38,124,-47]],[2,[-3359,-791,-189,77]],[1,[-3359,-791,-121,-295,-2,-9,0,-10]],[3,[-3292,-98,-89,34,-78,27,-98,26]],[1,[-3305,-1193,-77,32,-86,40,-10,8,-4,8]],[2,[-3454,475,36,145,56,144,26,89]],[1,[-3292,277,-87,120]],[1,[-3205,157,-216,-155,-8,-4,-15,0,-23,14]],[2,[-3395,-338,84,211]],[2,[-3311,-127,19,29]],[1,[-3210,-414,-185,76]],[1,[-3210,-414,-149,-377]],[2,[-3174,-865,-185,74]],[1,[-3155,557,-224,-160]],[2,[-3336,853,44,153]],[3,[-3081,2977,-108,22,-17,2,-32,-1,-290,-56]],[1,[-3071,2714,-247,49,-41,12,-109,37]],[2,[-3292,1006,50,174]],[4,[-2925,1640,-494,-449,-165,-144]],[2,[-3242,1180,12,16,5,13,44,248,0,18,-4,13]],[2,[-3185,1488,-8,-14,-5,-15,-45,-251,-1,-14,2,-14]],[2,[-3292,-98,15,18,28,24,130,93]],[1,[-3205,157,-87,120]],[1,[-3174,-865,-131,-328]],[1,[-3198,-420,-12,6]],[1,[-3067,435,-225,-158]],[1,[-3119,37,-86,120]],[1,[-3020,1099,3,-19,-16,-73,-12,-38,-6,-9,-8,-7,-10,-2,-25,1,-198,54]],[3,[-3311,-127,335,-135]],[3,[-2977,-226,-315,128]],[1,[-3025,-488,-173,68]],[2,[-2995,-938,-179,73]],[1,[-3198,-420,222,158]],[1,[-2982,316,-223,-159]],[1,[-3032,-84,-87,121]],[1,[-3067,435,-88,122]],[1,[-3020,1099,-6,9,-7,6,-31,15,-178,51]],[1,[-3065,1965,-132,36]],[2,[-3144,1647,44,157]],[4,[-2585,2091,-21,-43,-52,-136,-21,-44,-24,-43,-27,-41,-29,-39,-31,-37,-52,-51,-440,-397,-162,-149,-71,-71,-83,-93]],[2,[-2566,1329,-375,184,-40,11,-51,6,-35,-1,-43,-8,-35,-12,-23,-12,-24,-14,-33,-26,-35,-38,-324,-372]],[2,[-3144,1647,146,-38]],[2,[-3100,1804,27,100,7,37,1,24]],[2,[-3071,2714,-12,236,2,27]],[2,[-3185,1488,6,36,35,123]],[1,[-3017,3634,-272,2]],[1,[-3034,3452,-249,1,-6,183]],[1,[-3003,3779,-253,116]],[3,[-2987,3946,-63,34,-54,24,-91,32]],[1,[-3256,3895,58,124,3,17]],[1,[-3290,3790,3,36,31,69]],[1,[-3289,3636,-1,154]],[1,[-2685,3977,-234,-2,-22,-12]],[1,[-2864,3567,29,80,53,195]],[1,[-2765,3326,-138,62]],[3,[-2782,3842,-86,35,-44,22,-75,47]],[2,[-3057,3235,23,217]],[2,[-3034,3452,17,182]],[2,[-3017,3634,14,145]],[2,[-3003,3779,15,138,1,29]],[2,[-2987,3946,-4,168]],[1,[-2864,3567,-153,67]],[2,[-2844,2338,-131,22,-55,6,-21,-3]],[1,[-2827,1904,-238,61]],[4,[-3686,766,50,84,56,79,61,73,69,72,1233,1122]],[2,[-2947,1763,-13,-18,-17,-30,-8,-22,-6,-26,-7,-58]],[3,[-2880,2893,-136,60,-65,24]],[1,[-2955,3192,-102,43]],[2,[-3081,2977,24,258]],[2,[-3051,2363,-20,351]],[2,[-3056,2216,5,147]],[2,[-3059,2115,3,101]],[2,[-3065,1965,6,150]],[4,[-3293,1156,497,449]],[1,[-2947,1763,-153,41]],[2,[-3119,37,225,160]],[1,[-2982,316,-85,119]],[1,[-3032,-84,-30,-22,-10,-12,-5,-14]],[2,[-2995,-938,-82,-201,-42,-128]],[2,[-3119,-1267,21,29,23,40,106,249]],[2,[-2969,-949,-26,11]],[1,[-2808,625,-78,110,-13,6,-256,-184]],[1,[-2808,625,-259,-190]],[1,[-2894,197,-88,119]],[1,[-2928,-192,-18,-9,-31,-25]],[3,[-2932,-243,-45,17]],[1,[-2904,-343,-4,-9,-9,-12,-74,-51,-6,-9,-28,-64]],[2,[-2913,-737,-82,-201]],[2,[-2969,-949,65,171]],[1,[-2842,-562,-183,74]],[1,[-2932,-243,-4,21,0,14,8,16]],[2,[-2913,-737,9,-41]],[2,[-2842,-562,-71,-175]],[3,[-2976,-262,62,-25,41,-21,32,-20,42,-33]],[1,[-2806,78,-226,-162]],[1,[-2955,3192,52,196]],[1,[-2817,3132,-138,60]],[2,[-2827,1904,-120,-141]],[1,[-3059,2115,107,-27,37,-14,48,-13,153,-20]],[2,[-2566,1329,-619,159]],[2,[-3293,1156,339,245,56,30,56,24,60,18,35,7,48,7,46,3,45,-1,49,-5,66,-9,63,-12]],[1,[-2880,2893,63,239]],[3,[-2738,2831,-142,62]],[1,[-2609,2163,-447,53]],[1,[-2806,78,-88,119]],[1,[-2719,504,-263,-188]],[3,[-2793,-323,-28,22,-31,20,-43,22,-37,16]],[2,[-2904,-778,82,207]],[1,[-2771,-1032,-198,83]],[1,[-2822,-571,-20,9]],[1,[-2721,-42,-207,-150]],[2,[-2786,-433,-17,-32,-39,-97]],[2,[-2822,-571,42,102,35,55]],[2,[-2763,-396,-23,-37]],[3,[-2799,-361,36,-35]],[3,[-2799,-361,13,-31,0,-41]],[1,[-2721,-42,-85,120]],[2,[-2894,197,240,171,22,14]],[1,[-2719,504,-89,121]],[3,[-2699,-330,-37,-9,-8,0,-19,3,-30,13]],[3,[-2763,-396,18,-18]],[3,[-2744,-373,-19,-23]],[3,[-2744,-373,-49,50]],[3,[-2726,-391,-18,18]],[3,[-2745,-414,19,23]],[3,[-2699,-330,-45,-43]],[1,[-2545,264,-261,-186]],[1,[-2632,382,-87,122]],[2,[-2998,1609,269,-72,160,-35,139,-39]],[2,[-2435,1982,-18,44,-4,33,3,30,21,68,2,20,-2,19,-6,16,-11,13,-7,4,-16,6,-17,4,-24,-1,-15,-7,-12,-10,-24,-32,-177,-324,-35,-58,-25,-36,-18,-21,-105,-110]],[1,[-2625,3265,-140,61]],[1,[-2738,2831,63,238]],[1,[-2675,3069,-142,63]],[2,[-2700,2313,-144,25]],[2,[-2585,2091,-135,-232,-42,-59,-30,-38,-33,-35,-100,-87]],[2,[-2714,2041,-113,-137]],[1,[-2844,2338,45,226,61,267]],[1,[-2817,3132,52,194]],[1,[-2718,3505,-146,62]],[3,[-2746,3826,-36,16]],[1,[-2765,3326,47,179]],[1,[-2746,3826,61,151]],[1,[-2685,3977,2,11,-3,129]],[1,[-2576,3442,-142,63]],[3,[-2506,3715,-240,111]],[1,[-2625,3265,49,177]],[1,[-2439,3986,-15,-7,-231,-2]],[1,[-2485,3204,-140,61]],[2,[-2598,2769,61,240]],[2,[-2520,2281,-39,-51,-35,-50,-15,-17]],[3,[-2575,2759,-23,10]],[1,[-2537,3009,-138,60]],[2,[-2520,2281,-180,32]],[1,[-2700,2313,125,446]],[1,[-2675,3069,50,196]],[3,[-2598,2769,-140,62]],[2,[-2609,2163,-105,-122]],[1,[-2494,662,-73,95,-9,6,-22,4,-19,-6,-191,-136]],[1,[-2745,-414,156,-159,16,-9,10,1,9,4,-64,66,-108,120]],[3,[-2726,-391,30,27,141,100]],[3,[-2573,-239,-126,-91]],[1,[-2494,662,-225,-158]],[1,[-2545,264,-87,118]],[1,[-2458,142,-263,-184]],[1,[-2555,-264,-18,25]],[1,[-2458,142,-87,122]],[2,[-2632,382,196,140,30,18]],[4,[-2489,2227,-30,-34,-29,-39,-37,-63]],[2,[-2537,3009,52,195]],[3,[-2460,2709,-115,50]],[2,[-2508,2278,-12,3]],[2,[-2796,1605,144,101,239,176,39,22,53,16,49,4,50,-5,66,-16]],[2,[-2796,1605,174,165,236,239,169,187]],[2,[-2485,3204,47,177]],[1,[-2398,2948,-139,61]],[1,[-2460,2709,62,239]],[1,[-2277,1763,-50,6,-62,22,-42,12,-16,0,-15,-7,-90,-71,-14,-14,-9,-19,0,-6,6,-10,22,-11,229,-60]],[1,[-2406,540,-88,122]],[1,[-2426,712,-68,-50]],[3,[-2318,-52,-157,-113,-59,-47,-39,-27]],[1,[-2331,-516,-224,252]],[3,[-2555,-264,257,184]],[1,[-2380,503,-26,37]],[1,[-2318,-52,-140,194]],[1,[-2233,303,-225,-161]],[1,[-2298,-80,-20,28]],[2,[-2406,540,23,14,88,62,51,42,35,35]],[2,[-2435,1982,-9,39,0,22,2,21,10,25,22,30,14,12,25,13,65,22,39,16,86,50]],[1,[-2335,1540,17,65]],[1,[-2318,1605,13,51]],[1,[-2289,1718,12,45]],[1,[-2305,1656,16,62]],[2,[-2105,2609,-311,-246,-38,-32,-54,-53]],[4,[-2105,2609,-82,-92,-39,-41,-84,-82,-100,-91,-79,-76]],[2,[-2074,2193,-434,85]],[1,[-2262,2881,-7,-18,-34,-128]],[1,[-2303,2735,-22,-85]],[2,[-2181,2544,19,-41,4,-29,-1,-19,-4,-20,-8,-19,-10,-17,-15,-20,-19,-17,-22,-12,-90,-22,-40,-17,-122,-84]],[1,[-2262,2881,-18,18,-118,49]],[2,[-2277,1763,-24,9,-25,12,-11,7,-15,17,-83,174]],[1,[-2335,1540,-25,-95]],[2,[-2175,1224,-296,75,-95,30]],[3,[-2430,1463,70,-18]],[3,[-2325,2650,-135,59]],[2,[-2438,3381,48,185,29,80]],[3,[-2361,3646,-31,17,-114,52]],[1,[-2439,3986,4,13,-4,120]],[1,[-2438,3381,-138,61]],[1,[-2576,3442,14,64,56,209]],[1,[-2058,3852,-11,287]],[3,[-2025,3377,-94,76]],[1,[-2119,3453,44,279,13,68,4,30,0,22]],[3,[-2119,3453,-242,193]],[3,[-2104,2586,-103,29]],[1,[-2068,1661,-221,57]],[3,[-2056,1707,-221,56]],[1,[-2084,1599,-221,57]],[1,[-2097,1548,-221,57]],[4,[-2217,2196,36,36]],[2,[-2207,2615,1,-20,4,-10,21,-41]],[1,[-2174,2815,-88,66]],[1,[-2155,2705,-148,30]],[3,[-2207,2615,-90,24,-28,11]],[3,[-2360,1445,222,-54]],[1,[-2155,-277,-143,197]],[3,[-2090,103,-228,-155]],[1,[-2154,192,-79,111]],[3,[-2298,-80,228,155]],[1,[-2065,256,-89,-64]],[2,[-2026,1039,-50,-144,-21,-44,-19,-34,-34,-52,-31,-40,-28,-32]],[1,[-2090,103,-64,89]],[1,[-2028,452,-205,-149]],[1,[-2175,1224,39,154,63,-7]],[1,[-2138,1391,27,104]],[4,[-2181,2232,110,126,77,98]],[1,[-2022,2038,-165,41]],[2,[-2156,1903,97,-24]],[3,[-2138,1391,65,-20]],[1,[-2111,1495,14,53]],[1,[-2097,1548,13,51]],[2,[-1989,1179,-186,45]],[1,[-2084,1599,16,62]],[1,[-2047,1535,-50,13]],[1,[-2068,1661,12,46]],[2,[-2181,2544,28,-38,16,-17,17,-11,22,-8,24,-4,34,3,33,14,18,15,26,27,77,91]],[3,[-2005,1694,-51,13]],[2,[-2074,2193,85,-18]],[1,[-2059,1879,37,159]],[1,[-2111,1495,102,-26,10,0,8,5,2,5,10,39]],[1,[-2047,1535,42,159]],[1,[-2001,1523,-46,12]],[2,[-2019,1060,-7,-21]],[1,[-2070,75,-20,28]],[3,[-1870,244,-220,-141]],[1,[-1870,244,-105,135,-53,73]],[3,[-2070,75,221,143]],[1,[-1826,595,-202,-143]],[1,[-1903,1498,-76,20]],[2,[-2059,1879,238,-60]],[2,[-1943,1338,40,160]],[1,[-1750,1969,-272,69]],[3,[-1864,1657,-97,25]],[4,[-1921,2560,35,56]],[2,[-1886,3097,-5,-122,-10,-57,-10,-37]],[2,[-1934,3283,36,-45,11,-28,3,-33,-2,-80]],[3,[-1934,3283,10,-21,13,-43,4,-26,0,-26,-11,-50,-59,-183,-2,-15,1,-13,4,-13,13,-21,98,-87]],[3,[-1905,3290,-41,32,-79,55]],[3,[-2025,3377,75,-75,16,-19]],[4,[-1994,2456,73,104]],[2,[-1972,1175,33,129,0,17,-4,17]],[2,[-1943,1338,-16,-42,-30,-117]],[2,[-1972,1175,-17,4]],[1,[-1961,1682,-40,-159]],[3,[-1961,1682,-44,12]],[2,[-2019,1060,12,8,7,10,15,48,13,49]],[1,[-1979,1518,-22,5]],[2,[-1989,1179,-30,-101,0,-18]],[3,[-2073,1371,130,-33]],[1,[-2022,2038,33,137]],[4,[-1911,2881,-49,-77,-44,-64,-101,-131]],[3,[-1863,2785,-12,-20,-27,-34,-116,-119,-14,-11,-22,-10,-19,-4,-31,-1]],[1,[-1910,3844,-148,8]],[1,[-1910,3844,-11,297]],[1,[-1765,3837,-145,7]],[1,[-1765,3837,-11,304]],[2,[-1921,2560,174,230,43,66,44,74,49,91,0,15,-7,12]],[2,[-1705,3309,-27,-113,-18,-64,-45,-150,-44,-137]],[3,[-1643,1601,-221,56]],[2,[-1828,1773,14,15,17,9,17,3,27,1]],[2,[-1821,1819,68,-18]],[2,[-1821,1819,18,42,27,28,9,15,17,65]],[2,[-1994,2456,125,119,24,18,26,14,40,13,59,8,59,-1,63,-8]],[4,[-1705,3309,-35,-90,-54,-124,-44,-87,-73,-127]],[2,[-1839,2845,-3,-32,6,-24,58,-64]],[2,[-1745,3152,-33,19,-22,8,-16,2,-24,-5,-20,-12,-10,-13,-10,-24,-6,-30]],[3,[-1745,3152,-66,60,-94,78]],[3,[-1863,2785,85,-60]],[2,[-1839,2845,-24,-60]],[3,[-1638,2462,-165,42,-301,82]],[1,[-1683,2282,-241,46,-10,3,-28,14,-41,9,-12,-1,-10,-5,-7,-11,-42,-144]],[2,[-1989,2175,268,-54]],[2,[-1903,1498,39,159]],[1,[-1860,1487,-43,11]],[2,[-1864,1657,7,8,4,11,25,97]],[2,[-1821,1819,-8,-4,-5,-7,-12,-41,-22,-87,-1,-10,5,-13]],[2,[-1828,1773,8,32,-1,14]],[3,[-1943,1338,218,-56]],[3,[-1816,279,-54,-35]],[1,[-1849,218,-21,26]],[2,[-2026,1039,498,-152]],[2,[-1521,909,-498,151]],[3,[-1849,218,246,177]],[2,[-1750,1969,26,111,3,24,0,17]],[4,[-1886,2616,63,107,42,81,38,80,66,162,37,109,24,83,23,95,28,143,18,144,10,146]],[3,[-1778,2725,50,-38,31,-17,22,-10,81,-26]],[1,[-1721,2121,2,18,36,143]],[2,[-1725,1282,40,162]],[2,[-1685,1444,35,141,7,16]],[2,[-1567,1922,-183,47]],[2,[-1753,1801,150,-39]],[3,[-1618,3048,-127,104]],[1,[-1683,2282,45,180]],[2,[-1721,2121,191,-40]],[2,[-1643,1601,7,15,33,146]],[3,[-1315,822,-55,-165,-17,-32,-29,-39,-37,-33,-232,-187,-43,-31,-88,-56]],[2,[-1521,909,-7,-22]],[3,[-1437,1548,-206,53]],[2,[-1567,1922,37,159]],[2,[-1530,2081,39,163]],[2,[-1603,1762,183,-47]],[3,[-1638,2462,190,-45]],[3,[-1594,2634,96,-29]],[2,[-1598,2619,100,-14]],[1,[-1594,2634,37,153]],[1,[-1491,2244,-192,38]],[1,[-1471,1387,-214,57]],[2,[-1603,1762,36,160]],[3,[-1725,1282,221,-56]],[2,[-1265,1008,-302,65,-405,102]],[1,[-1638,2462,40,157]],[1,[-1557,2787,-34,9,-57,46]],[3,[-1579,3017,-39,31]],[4,[-1594,4757,23,-663,0,-49,-6,-146,-9,-96,-14,-95]],[2,[-1579,3017,-9,12,-6,14,-7,22,-1,19,45,172,14,78,7,55,6,105,-7,272]],[4,[-1537,3766,2,147,-1,95,-22,631]],[1,[-1625,3832,5,12,1,14,-9,284]],[4,[-1600,3708,-24,-120,-23,-94,-27,-94,-31,-91]],[1,[-1625,3832,-22,-4,-118,9]],[2,[-1600,3708,-54,-155,-119,-263,-10,-11,-12,-8,-14,-6,-15,-2,-15,0,-14,4,-52,23]],[2,[-1313,3818,-8,325]],[1,[-1313,3818,-104,4,-40,-1,-6,1,-7,7,-2,8,-10,307]],[2,[-1368,2740,18,70,3,20]],[2,[-1406,2581,38,159]],[3,[-1504,1226,215,-55,59,-9]],[1,[-1420,1715,22,164]],[3,[-1448,2417,42,164]],[3,[-1498,2605,92,-24]],[3,[-1347,2830,-232,187]],[2,[-1491,2244,43,173]],[1,[-1368,2740,-189,47]],[2,[-1398,1879,-169,43]],[1,[-1504,1226,40,159]],[1,[-1464,1385,-7,2]],[1,[-1471,1387,15,60,0,18,19,83]],[2,[-1105,298,-155,231,-34,43,-24,19,-36,19,-38,10,-34,1,-21,-3,-32,-9,-29,-15,-19,-13,-18,-17,-188,-212,-83,-73]],[2,[-1528,887,213,-65]],[2,[-1301,847,-117,31,-103,31]],[3,[-1603,395,481,354]],[2,[-1603,395,111,61,24,10,16,4,26,4,36,-3,24,-6,26,-12,23,-16,30,-27,51,-57,213,-308]],[3,[-1301,847,5,-16,1,-17]],[2,[-1315,822,20,-8]],[3,[-1301,847,-14,-25]],[1,[-1193,1315,-271,70]],[2,[-1347,2830,-1,39,7,136,1,420,26,367,1,26]],[3,[-1406,2581,160,-40]],[3,[-1242,2748,-105,82]],[3,[-1448,2417,283,-71]],[3,[-1154,1471,-283,77]],[2,[-1420,1715,308,-80]],[1,[-1246,2541,39,149]],[2,[-1073,1798,-325,81]],[3,[-1230,1162,-35,-154]],[3,[-1265,1008,-36,-161]],[2,[-1101,767,-91,43,-65,25,-44,12]],[2,[-1295,814,173,-65]],[2,[-1101,767,-95,29,-67,24,-19,1,-13,-7]],[2,[-1295,814,-54,-164,-6,-28,-2,-41,3,-23,7,-24,9,-22,19,-30,16,-18,36,-32,34,-35,43,-57,41,-67,126,-228]],[3,[-1122,749,21,18]],[2,[-1105,298,-126,257,-11,47,-2,25,2,25,7,36,20,46,31,39,63,56,20,23,11,16,9,20,18,59,9,13,11,8]],[2,[-1043,968,-222,40]],[3,[-1112,1635,-20,-72,-22,-92]],[3,[-1230,1162,223,-31]],[1,[-1032,1960,-136,34]],[1,[-1092,2679,-51,1,-35,9,-29,1]],[1,[-1165,2346,28,134]],[3,[-1092,2679,-40,12,-39,17,-34,17,-37,23]],[3,[-1154,1471,-39,-156]],[3,[-1193,1315,-37,-153]],[1,[-1207,2690,-9,25,-26,33]],[1,[-1313,3818,142,0,39,5,31,-8,12,-10,24,-5,66,27,18,-2]],[1,[-1110,3961,-27,-5]],[1,[-1111,4075,1,-114]],[1,[-1110,3961,1,-16,7,-9,13,-7,55,-1]],[3,[-866,2621,-226,58]],[3,[-948,2291,-42,-166]],[2,[-852,1743,-221,55]],[3,[-1007,1131,34,133]],[2,[-1112,1635,219,-57]],[3,[-990,2125,-42,-165]],[3,[-1165,2346,217,-55]],[3,[-1246,2541,338,-87]],[3,[-1073,1798,-39,-163]],[1,[-973,1264,-220,51]],[3,[-936,1410,-218,61]],[3,[-1032,1960,-41,-162]],[2,[-973,71,-132,227]],[2,[-1122,749,102,-32]],[3,[-1101,767,17,23,12,33,29,145]],[2,[-973,71,-93,211,-107,212,-9,24,-6,33,2,43,4,18,9,26,20,34,33,38,14,10,20,6,31,-2,35,-7]],[1,[-921,498,-210,57]],[3,[-1043,968,16,86,20,77]],[2,[-872,699,-229,68]],[1,[-878,677,-43,-179]],[2,[-809,963,-197,1,-37,4]],[2,[-1020,717,142,-40]],[3,[-973,1264,37,146]],[3,[-908,2454,-40,-163]],[2,[-1032,1960,221,-56]],[3,[-936,1410,43,168]],[3,[-1007,1131,239,-2]],[3,[-893,1578,41,165]],[2,[-769,2069,-221,56]],[3,[-866,2621,-42,-167]],[3,[-948,2291,221,-55]],[3,[-852,1743,41,161]],[1,[-750,1203,-223,61]],[1,[-872,699,-6,-22]],[1,[-690,451,-20,-3,-14,2,-197,48]],[1,[-809,963,41,166]],[2,[-878,677,220,-60]],[4,[-1023,45,465,-807]],[4,[-510,-734,-463,805]],[2,[-653,636,-219,63]],[1,[-768,1129,18,74]],[3,[-769,2069,42,167]],[2,[-629,1686,-223,57]],[1,[-750,1203,36,150]],[2,[-811,1904,223,-55]],[3,[-727,2236,42,165]],[2,[-681,3365,-185,-744]],[3,[-707,2582,-159,39]],[3,[-908,2454,223,-53]],[3,[-811,1904,42,165]],[3,[-714,1353,-222,57]],[1,[-785,3712,-2,39]],[1,[-785,3712,-41,-3,-36,9,-40,20]],[1,[-845,4072,0,-103,-5,-16,-14,-14,-33,-16]],[1,[-582,3763,222,-51]],[1,[-600,3689,-73,17,-46,7,-66,-1]],[2,[-600,3689,-81,-324]],[2,[-583,4176,4,-351,-3,-62]],[2,[-582,3763,-18,-74]],[2,[-459,3310,-222,55]],[3,[-685,2401,222,-56]],[1,[-588,1849,42,164]],[1,[-629,1686,41,163]],[3,[-492,1296,-222,57]],[3,[-727,2236,223,-56]],[3,[-588,2553,-17,20,-13,19,-12,34]],[3,[-588,2553,-55,13]],[2,[-643,2566,13,60]],[3,[-685,2401,42,165]],[3,[-643,2566,-64,16]],[3,[-630,2626,-22,-22,-25,-16,-30,-6]],[3,[-768,1129,234,-1]],[2,[-546,2013,-223,56]],[2,[-658,617,5,19]],[1,[-658,617,-36,-143,-1,-10,5,-13]],[2,[-577,959,-232,4]],[1,[-690,451,50,-96]],[2,[-653,636,76,323]],[2,[-658,617,183,-46]],[2,[-470,589,-183,47]],[2,[-577,959,43,169]],[2,[-630,2626,140,554,31,130]],[3,[-420,2510,-168,43]],[1,[-546,2013,42,167]],[2,[-406,1629,-223,57]],[2,[-492,1296,-42,-168]],[2,[-446,1462,-8,-18,-38,-148]],[2,[-588,1849,222,-57]],[1,[-504,2180,41,165]],[1,[-463,2345,43,165]],[2,[-324,1957,-222,56]],[2,[-351,908,-206,49,-20,2]],[2,[-470,589,-5,-18]],[2,[-475,571,62,-15,43,-2]],[2,[-370,554,-37,17,-63,18]],[2,[-558,-762,38,-89,76,-203,18,-40,186,-326]],[4,[-558,-762,142,-240,46,-91,129,-268,24,-43]],[2,[-357,-986,7,-15]],[4,[-155,-1404,-54,84,-26,47,-62,121,-112,229,-101,189]],[2,[-306,-985,-51,-1]],[2,[-350,-1001,47,0]],[2,[-306,-985,3,-16]],[2,[-97,-1143,-98,1,-29,3,-14,3,-18,8,-27,20,-13,15,-11,17,-60,122,-27,48,-116,172]],[2,[-351,908,41,167]],[2,[-324,1957,-42,-165]],[1,[-446,1462,220,-56]],[2,[-324,1957,40,168]],[3,[-267,2472,-153,38]],[3,[-463,2345,152,-39]],[3,[-268,1239,-224,57]],[2,[-366,1792,-38,-146,-2,-17]],[3,[-504,2180,220,-55]],[2,[-406,1629,-2,-18,-38,-149]],[3,[-534,1128,34,-5,190,-48]],[2,[-360,3712,-99,-402]],[2,[-298,3961,-62,-249]],[2,[-298,3961,25,114,0,21,-8,36,-35,81,-7,23,-4,37,1,20]],[2,[-197,2507,-5,-23,4,-29]],[2,[-226,1406,44,166]],[2,[-98,1900,-226,57]],[3,[-197,2507,-15,-15,-18,-11,-19,-8,-18,-1]],[3,[-198,2455,-69,17]],[2,[-198,2455,-8,-17,-36,-148]],[2,[-459,3310,72,-17,38,-15,26,-13,38,-24,73,-52,39,-26,56,-24,75,-21]],[2,[-242,2290,-16,-64]],[2,[-311,2306,33,-26,10,-14,7,-18,3,-22]],[3,[-311,2306,69,-16]],[2,[-182,1572,-224,57]],[2,[-310,1075,42,164]],[2,[-258,2226,-26,-101]],[2,[-366,1792,226,-57]],[2,[-268,1239,42,167]],[2,[-370,554,131,-34,12,0,10,3]],[2,[-303,-1001,92,-1]],[2,[-211,-983,-64,0,-31,-2]],[2,[-211,-983,0,-19]],[2,[-123,849,-228,59]],[2,[-183,620,-20,-79,-5,-10,-9,-8]],[3,[-310,1075,223,-56]],[2,[-211,-1002,78,0,14,-2,9,-4]],[2,[-111,-974,-14,-5,-20,-4,-66,0]],[2,[-110,-1008,6,-5]],[2,[-111,-974,-5,-10,0,-8,6,-16]],[2,[-91,595,-92,25]],[2,[-123,849,-60,-229]],[3,[-46,1185,-222,54]],[2,[-182,1572,42,163]],[3,[-284,2125,226,-57]],[3,[-242,2290,225,-55]],[2,[-198,2455,23,25,112,463]],[2,[-42,3118,-18,-27,-27,-146,-22,-94,-54,-216,-34,-128]],[2,[-140,1735,42,165]],[2,[-226,1406,220,-57]],[2,[36,1517,-218,55]],[2,[-98,1900,40,168]],[3,[24,2400,-222,55]],[2,[-63,2943,27,144,-6,31]],[1,[-87,1019,41,166]],[1,[-123,849,8,21,7,31,1,41,20,77]],[2,[-104,-1013,6,-8,2,-11,-1,-111]],[2,[-97,-1143,-1,-20]],[2,[-65,-975,-11,7,-13,3,-13,-3,-9,-6]],[2,[-77,-1143,-20,0]],[2,[-104,-1013,7,-3,12,-1,11,2,6,3]],[2,[-78,-1164,1,21]],[2,[-77,-1143,1,111,2,11,6,9]],[2,[-68,-1012,4,5]],[2,[-64,-1007,3,17,-4,15]],[2,[36,574,-12,-2,-18,1,-70,19,-27,3]],[2,[-91,595,21,-12,86,-25,21,-10]],[2,[105,790,-228,59]],[2,[167,-1146,-244,3]],[2,[175,-989,-13,4,-26,4,-165,-1,-36,7]],[2,[-64,-1007,11,6,15,3,165,1,28,2,20,6]],[2,[82,568,-9,13]],[1,[105,790,-40,-148]],[2,[70,540,11,12,1,16]],[1,[73,581,-7,20,-1,41]],[2,[37,548,6,-7,9,-4,9,-1,9,4]],[1,[65,642,-13,-45,-7,-14]],[2,[73,581,-11,5,-17,-3]],[2,[36,574,-3,-10,4,-16]],[2,[45,583,-9,-9]],[3,[-87,1019,236,-60]],[3,[-58,2068,220,-54]],[1,[36,1517,42,163]],[3,[192,1125,-238,60]],[2,[-17,2235,41,165]],[2,[120,1845,-218,55]],[1,[-6,1349,42,168]],[1,[-46,1185,40,164]],[2,[-140,1735,218,-55]],[2,[-58,2068,41,167]],[2,[-42,3118,30,113,14,63,93,378,23,83]],[1,[129,3801,-18,31,-22,32,-27,30,-32,28,-35,21,-50,27]],[1,[157,3950,-212,20]],[1,[-55,3970,-48,5,-21,7,-10,12,24,277]],[1,[452,3924,-295,26]],[1,[425,3629,-270,25,-13,5,-6,11,4,66,-22,19]],[2,[118,3755,11,46]],[2,[129,3801,17,50,4,17,7,82]],[2,[157,3950,28,294]],[1,[225,1293,-6,-41,-2,-29,-25,-98]],[2,[78,1680,236,-59]],[1,[162,2014,14,51,37,112]],[2,[-42,3118,460,-113]],[1,[369,2842,-255,63,-165,37,-12,1]],[3,[-17,2235,230,-58]],[1,[78,1680,42,165]],[2,[-6,1349,46,-11,35,-5,66,-16,84,-24]],[1,[120,1845,42,169]],[2,[266,1458,-42,10,-32,4,-71,18,-85,27]],[2,[204,519,-43,16,-60,16,-11,7,-8,10]],[2,[70,540,18,0,70,-16,46,-5]],[1,[149,959,-8,-20,-36,-149]],[3,[167,-1146,-1,-15]],[3,[175,-989,-8,-157]],[1,[192,1125,-37,-147,-6,-19]],[3,[227,-621,-31,-92,-12,-53,-4,-41,0,-61,-5,-121]],[2,[166,-1161,63,13]],[2,[229,-1148,-62,2]],[2,[175,-989,61,2]],[3,[229,-1148,7,161]],[3,[236,-987,9,202,-5,72,-13,92]],[3,[301,285,-74,-906]],[2,[204,519,169,-41]],[2,[401,714,-296,76]],[1,[266,1458,-41,-165]],[2,[355,1786,-235,59]],[3,[480,2288,-456,112]],[3,[162,2014,236,-59]],[1,[314,1621,-27,-104,-13,-26,-8,-33]],[3,[213,2177,225,-55]],[1,[355,1786,-41,-165]],[3,[401,714,-9,-39,-78,-248,-12,-69,-1,-73]],[3,[481,1054,-289,71]],[3,[149,959,291,-73]],[3,[301,285,7,29,15,30]],[1,[528,-1152,-299,4]],[2,[236,-987,298,-5]],[3,[440,886,-20,-79,-19,-93]],[3,[323,344,20,27,23,21,162,116,33,29,14,18,13,22,30,81]],[2,[373,478,35,-4,40,7,19,10,67,48,22,25,19,36,12,44,-1,12,-3,11]],[3,[481,1054,-41,-168]],[2,[314,1621,290,-73]],[2,[480,2288,-42,-166]],[1,[602,2783,-233,59]],[2,[418,3005,126,10]],[1,[492,3327,-105,11]],[1,[369,2842,17,29,32,134]],[2,[438,2122,-40,-167]],[2,[562,1384,-296,74]],[1,[398,1955,-43,-169]],[2,[225,1293,298,-74]],[1,[425,3629,27,295]],[1,[452,3924,27,294]],[1,[518,3621,-93,8]],[1,[492,3327,26,294]],[1,[745,3896,-293,28]],[1,[717,3603,-199,18]],[2,[602,2783,24,97]],[2,[544,3015,118,-2]],[1,[692,3309,-200,18]],[3,[438,2122,291,-72]],[3,[604,1548,-42,-164]],[2,[480,2288,122,495]],[1,[544,3015,19,170,1,21,-2,18,-10,21,-25,22,-30,32,-5,11,0,17]],[2,[646,1714,-291,72]],[3,[523,1219,-42,-165]],[3,[688,1884,-290,71]],[3,[562,1384,-39,-165]],[3,[440,886,226,-58]],[2,[373,478,141,-35,40,0,70,11,24,1,27,-3,49,-15]],[3,[323,344,17,14,22,14,19,9,21,7,247,50,33,2,42,-3]],[2,[583,667,-182,47]],[1,[534,-992,-6,-160]],[3,[710,998,-229,56]],[2,[618,658,-35,9]],[3,[618,658,17,46,31,124]],[1,[521,225,199,-39,26,-10]],[3,[646,1714,-42,-166]],[2,[523,1219,226,-57]],[3,[769,2216,-289,72]],[2,[626,2880,28,116,8,17]],[1,[626,2880,84,-132]],[1,[692,3309,-30,-296]],[3,[688,1884,-42,-170]],[2,[791,1326,-229,58]],[3,[729,2050,-41,-166]],[1,[711,2724,-1,24]],[3,[769,2216,-40,-166]],[2,[604,1548,229,-57]],[2,[851,598,-233,60]],[3,[710,998,39,164]],[3,[666,828,44,170]],[2,[534,-992,265,1,23,-1,38,-8]],[2,[724,437,81,-21]],[2,[666,828,228,-57]],[1,[805,416,-59,-240]],[2,[894,771,-43,-173]],[1,[746,176,203,-74]],[2,[805,416,46,182]],[2,[936,939,-226,59]],[3,[729,2050,228,-59]],[3,[833,1491,42,165]],[2,[749,1162,229,-58]],[3,[902,2696,-65,-215,-27,-102]],[1,[984,3281,-292,28]],[2,[662,3013,307,-28]],[3,[810,2379,-41,-163]],[3,[916,1828,-228,56]],[3,[791,1326,42,165]],[3,[749,1162,42,164]],[2,[875,1656,-229,58]],[1,[710,2748,55,-28,33,-47,14,-28,0,-9,-9,-8,-19,-9,-33,4,-22,14,-12,15,-6,72]],[1,[772,4190,-27,-294]],[1,[1010,3574,-293,29]],[1,[745,3896,-10,-128,-18,-165]],[1,[717,3603,-25,-294]],[3,[1061,3867,27,293]],[1,[1061,3867,-23,2]],[3,[1065,4166,-27,-297]],[3,[1034,3573,27,294]],[3,[1038,3869,-28,-295]],[3,[1007,3279,27,294]],[1,[1038,3869,-293,27]],[3,[1010,3574,-26,-293]],[3,[969,2985,14,34,24,260]],[2,[1019,1268,-41,-164]],[2,[1102,1599,-227,57]],[3,[957,1991,40,167]],[3,[984,3281,-25,-259,10,-37]],[3,[969,2985,-7,-50,-20,-91,-40,-148]],[1,[1038,2321,-228,58]],[3,[997,2158,-228,58]],[3,[875,1656,41,172]],[2,[1019,1268,-228,58]],[3,[916,1828,41,163]],[2,[833,1491,227,-57]],[2,[936,939,-42,-168]],[2,[918,-1027,-8,13,-14,7,-21,9,-15,-2]],[2,[860,-1e3,7,-10,38,-18,13,1]],[2,[918,-1027,31,-26,14,-16,17,-23,16,-31,9,-22,7,-41,-1,-52]],[2,[978,1104,-42,-165]],[2,[1083,539,-232,59]],[1,[1028,326,-12,-39,-41,-166,-11,-11,-15,-8]],[2,[894,771,232,-59]],[1,[1083,539,-55,-213]],[2,[1168,878,-232,61]],[2,[1060,1434,-41,-166]],[2,[1144,1769,-25,9,-203,50]],[1,[997,2158,41,163]],[1,[902,2696,345,-34]],[3,[957,1991,227,-58]],[2,[1102,1599,-42,-165]],[2,[1177,1229,-158,39]],[3,[1226,2098,-229,60]],[2,[969,2985,303,-28]],[2,[1144,1769,-42,-170]],[2,[1060,1434,159,-40]],[2,[1083,539,43,173]],[2,[978,1104,233,-59]],[2,[1126,712,42,166]],[2,[1168,878,43,167]],[1,[1376,469,-52,-218,-296,75]],[2,[1126,712,292,-74]],[2,[1376,469,-293,70]],[2,[1253,1210,-76,19]],[2,[1338,1540,-236,59]],[2,[1211,1045,42,165]],[2,[1219,1394,40,28,23,6,28,0]],[2,[1381,1706,-213,55,-24,8]],[2,[1226,2098,42,165]],[2,[1268,2263,7,37,1,22,-3,21,-36,157]],[2,[1247,2662,-1,18,26,277]],[2,[1237,2500,-1,24,11,138]],[2,[1184,1933,42,165]],[1,[1177,1229,42,165]],[2,[1184,1933,-40,-164]],[1,[1268,2263,-230,58]],[1,[1007,3279,292,-27]],[1,[1034,3573,292,-27]],[1,[1061,3867,292,-27]],[1,[1299,3252,27,294]],[1,[1326,3546,27,294]],[1,[1353,3840,28,293]],[1,[1247,2662,290,-26]],[1,[1237,2500,286,-21]],[1,[1498,2205,-230,58]],[2,[1424,1872,-43,-166]],[2,[1338,1540,43,166]],[1,[1368,1356,-42,-165]],[3,[1464,2037,-238,61]],[1,[1272,2957,27,295]],[3,[1184,1933,240,-61]],[2,[1326,1191,-73,19]],[2,[1310,1428,28,112]],[2,[1310,1428,21,-13,19,-16,11,-21,7,-22]],[2,[1460,801,-292,77]],[2,[1211,1045,294,-75]],[2,[1418,638,-42,-169]],[2,[1460,801,-42,-163]],[2,[1548,1135,-222,56]],[2,[1272,2957,293,-27]],[1,[1299,3252,293,-28]],[2,[1464,2037,-40,-165]],[2,[1368,1356,222,-56]],[2,[1634,1466,-29,9,-267,65]],[2,[1498,2205,-7,-56,-8,-45,-19,-67]],[2,[1511,2361,-13,-156]],[2,[1523,2479,-12,-118]],[2,[1537,2636,-14,-157]],[2,[1381,1706,294,-76]],[2,[1548,1135,-43,-165]],[2,[1505,970,-45,-169]],[2,[1418,638,36,-8,16,0,204,38]],[2,[1691,749,-202,51,-14,2,-15,-1]],[2,[1830,356,-454,113]],[2,[1505,970,229,-57]],[2,[1634,1466,-44,-166]],[3,[1753,1957,-80,27,-209,53]],[2,[1675,1630,-41,-164]],[2,[1776,1075,-228,60]],[1,[1511,2361,294,-24]],[1,[1592,3224,154,-13]],[1,[1565,2930,27,294]],[3,[1424,1872,245,-63,51,-9]],[2,[1590,1300,-42,-165]],[2,[1565,2930,-28,-294]],[1,[1592,3224,27,294]],[1,[1619,3518,28,295]],[1,[1647,3813,13,166,14,128]],[1,[1353,3840,294,-27]],[1,[1326,3546,293,-28]],[2,[1914,3492,27,293]],[2,[1886,3198,28,294]],[1,[1619,3518,295,-26]],[1,[1647,3813,294,-28]],[2,[1829,1942,-37,12,-39,3]],[2,[1776,1075,43,168]],[2,[1675,1630,230,-61]],[2,[1753,1957,52,380]],[2,[1863,1407,-229,59]],[1,[1735,3073,11,138]],[2,[1565,2930,294,-27]],[2,[1720,1800,-45,-170]],[2,[1590,1300,229,-57]],[2,[1753,1957,-14,-85,-19,-72]],[2,[1691,749,43,164]],[2,[1674,668,1,20,16,61]],[2,[1734,913,42,162]],[2,[1674,668,162,30,37,3]],[2,[1873,701,-182,48]],[1,[1830,356,33,132]],[2,[1734,913,225,-57]],[2,[1720,1800,107,-37,14,-10,49,-42]],[1,[1746,3211,140,-13]],[2,[1805,2337,54,566]],[4,[1942,1797,-45,44,-111,85,-33,31]],[2,[1819,1243,44,164]],[2,[1863,1407,42,162]],[2,[1890,1711,14,-20,7,-20,3,-18,0,-30]],[2,[1942,1797,-10,17,-22,58,-9,16,-23,21,-49,33]],[2,[1859,2903,27,295]],[2,[2033,1812,-19,9,-24,15,-40,29,-59,47,-27,15,-35,15]],[2,[1890,1711,48,-33,20,-9]],[2,[1914,1623,-9,-54]],[2,[1958,1669,-16,-8,-19,-16,-5,-7,-4,-15]],[1,[1819,1243,226,-56]],[2,[1873,701,43,-11]],[2,[2002,1022,-199,54,-13,1,-14,-2]],[2,[2051,302,-221,54]],[3,[1418,638,23,10,31,8,338,63,58,7,44,-1,72,-9,184,-32,47,-9,43,-12,52,-18,56,-26,48,-29,51,-36]],[2,[1916,690,43,166]],[2,[1959,856,43,166]],[3,[2521,538,-29,33,-40,41,-38,31,-33,25,-48,29,-35,17,-48,18,-37,11,-64,12,-39,3,-42,0,-320,-28,-62,0,-52,6,-46,12,-105,36,-11,6,-12,11]],[2,[1916,690,220,-55]],[2,[1995,1668,36,23,11,15,9,20,3,22,-2,35,-7,15,-12,14]],[1,[2033,1812,-8,17,-2,17,-4,352,-5,192]],[1,[2002,1022,43,165]],[1,[2045,1187,41,167]],[1,[2014,2390,-5,182,5,15,6,4,9,1,97,-10]],[1,[1886,3198,293,-28]],[1,[2014,2764,-3,9,8,116]],[2,[2033,1812,8,-30,1,-17,-4,-20,-6,-16,-10,-15,-16,-15,-34,-22,-14,-8]],[2,[1958,1669,20,-3,17,2]],[2,[1905,1569,15,34,16,23,16,14,43,28]],[2,[1859,2903,160,-14]],[2,[1941,3785,24,247,2,48]],[1,[1914,3492,293,-28]],[1,[1941,3785,293,-27]],[1,[2179,3170,28,294]],[1,[2152,2876,27,294]],[1,[2141,2750,11,126]],[1,[2126,2582,15,168]],[2,[2019,2889,133,-13]],[1,[2014,2764,7,-4,120,-10]],[1,[2045,1187,83,-22]],[3,[1734,913,23,-22,140,-91,39,-21,33,-16,33,-12,237,-63,61,-22,50,-24,48,-29,33,-27,34,-32]],[1,[2051,302,16,55,69,278]],[3,[2521,538,-54,86,-37,51,-27,33,-64,68,-29,27,-48,41,-37,28,-93,60,-86,45,-75,29,-174,54,-10,5,-11,10]],[2,[2152,2876,139,-13]],[1,[2014,2390,442,10]],[2,[2033,1812,14,-4,15,-2,397,9]],[4,[1720,1800,59,-2,61,-8,57,-18,44,-21,29,-18,37,-31,118,-124,45,-40,66,-47,35,-19,45,-21,45,-17,48,-14,415,-106]],[1,[2291,2863,-18,-158,-7,-14,-4,-37]],[1,[2126,2582,293,-27]],[1,[2179,3170,294,-28]],[2,[2002,1022,160,-56,204,-82,217,-62]],[2,[2613,146,-178,55,-384,101]],[2,[2136,635,56,-15,67,-33,9,-3,15,-2,17,4,15,10,7,11,15,28,9,9,80,33,14,2,13,0,54,-13,30,-5]],[4,[2875,1318,-476,122,-70,23,-43,20,-63,37,-38,29,-36,32,-207,216]],[1,[2419,2555,27,293]],[1,[2461,2158,-3,169]],[1,[2458,2327,-2,73]],[1,[2419,2555,58,-8]],[1,[2446,2848,-1,15,28,279]],[2,[2291,2863,155,-15]],[1,[2207,3464,294,-28]],[1,[2234,3758,293,-27]],[1,[2234,3758,27,295]],[1,[2207,3464,27,294]],[1,[2697,3714,29,294]],[1,[2669,3421,28,293]],[1,[2527,3731,170,-17]],[1,[2501,3436,9,133,17,162]],[1,[2527,3731,17,200,11,94]],[1,[2501,3436,168,-15]],[1,[2473,3142,164,-15,10,11,22,283]],[1,[2473,3142,28,294]],[1,[2456,2400,-2,61,8,47,15,39]],[1,[2466,1985,-5,173]],[1,[2459,1815,7,170]],[1,[2465,1021,162,-41]],[2,[2537,661,46,161]],[2,[2697,800,-32,10,-21,9,-15,10,-9,10,-10,22,-3,16,-1,26]],[2,[2583,822,63,-15,51,-7]],[2,[2606,903,21,77]],[2,[2583,822,23,81]],[2,[2459,1815,309,7]],[1,[2466,1985,71,6,227,7]],[1,[2461,2158,301,7]],[1,[2458,2327,160,2,142,5]],[1,[2477,2547,125,2,83,-17,80,-24,24,-12]],[2,[2446,2848,175,-16,60,-2,47,2,41,8,34,7,54,17]],[1,[2578,1332,138,-38]],[2,[2627,980,89,314]],[1,[2611,1499,154,-44]],[2,[2537,661,114,-30,23,-13,10,-12,6,-17,-1,-23,-16,-67,3,-25,11,-21,18,-17,18,-9,109,-29]],[2,[2613,146,132,-39]],[1,[2745,107,42,134]],[2,[2745,107,123,-109,39,-30,37,-26]],[2,[2697,800,50,0,128,9,54,-1,30,-3]],[1,[2787,241,45,157]],[2,[2806,1604,-6,223]],[1,[2825,2649,14,66,10,67,8,82]],[1,[2810,2584,15,65]],[1,[2789,2496,21,88]],[1,[2762,2165,-2,169]],[1,[2760,2334,2,48,12,62,15,52]],[2,[2768,1822,32,5]],[2,[2765,1455,39,136,2,13]],[1,[2768,1822,-4,176]],[1,[2764,1998,-2,167]],[2,[2716,1294,49,161]],[1,[2669,3421,207,-19]],[1,[2697,3714,174,-9]],[1,[2876,3402,-5,303]],[1,[2876,3402,182,3]],[1,[2871,3705,182,4]],[2,[2883,2875,78,39,46,20,40,13]],[4,[3088,1264,-213,54]],[2,[2985,1401,-25,-53,-20,-20,-29,-10,-36,0]],[2,[2800,1827,267,4]],[1,[2810,2584,122,1,37,-14,73,-1]],[1,[2825,2649,41,-5,171,14]],[1,[2882,2972,117,2]],[1,[2789,2496,261,4]],[1,[2760,2334,294,8]],[1,[2883,2875,-1,97]],[1,[2882,2972,-6,430]],[2,[2857,2864,26,11]],[2,[2765,1455,220,-54]],[2,[2716,1294,355,-92]],[1,[2762,2165,297,6]],[1,[2764,1998,20,-2,279,3]],[1,[3030,1556,-140,37,-38,8,-46,3]],[1,[2787,241,223,-61]],[2,[2745,107,228,-63]],[3,[3239,-133,-69,16,-47,14,-45,18,-43,20,-43,23,-43,28,-40,29,-55,48,-51,52,-45,58,-237,365]],[2,[2832,398,222,-60]],[2,[2973,44,-29,-102]],[3,[2465,554,44,-44,37,-47,171,-265,41,-59,27,-33,37,-39,72,-65,70,-49,45,-26,65,-31,46,-18,87,-24,155,-28,94,-22]],[2,[3010,180,44,158]],[2,[2973,44,37,136]],[1,[2959,805,69,246]],[1,[2985,1401,45,155]],[1,[3037,2658,10,289]],[1,[3042,2570,-5,88]],[1,[3050,2500,-6,25,-2,45]],[1,[3054,2342,-4,158]],[2,[3088,1264,-51,19,-29,15,-11,9,-15,18,-4,11,0,11,7,54]],[1,[3030,1556,34,109]],[2,[2985,1401,135,-32]],[1,[3028,1051,43,151]],[2,[2824,1314,188,-76,154,-40,125,-50]],[2,[3067,1831,9,-1]],[1,[3064,1665,7,29,5,34,0,102]],[1,[3067,1831,-4,168]],[1,[3063,1999,-4,172]],[1,[3059,2171,-5,171]],[2,[3047,2947,19,6]],[1,[3066,2953,-8,452]],[2,[3054,338,95,338,25,79]],[2,[2959,805,65,-13,150,-37]],[2,[3326,-119,-67,21,-40,16,-62,33,-57,41,-31,18,-36,16,-60,18]],[1,[3028,1051,218,-59]],[3,[2944,-58,54,-32,43,-21,66,-27,57,-18,55,-13,53,-9,184,-18]],[1,[3054,338,372,-99]],[2,[3174,755,72,237]],[1,[3059,2171,300,6]],[1,[3063,1999,300,7]],[2,[3120,1369,216,-58]],[2,[3076,1830,290,6]],[1,[3247,2978,-6,430]],[1,[3054,2342,299,6]],[1,[3050,2500,299,9]],[2,[3066,2953,74,16,107,9]],[2,[3071,1202,220,-54]],[1,[3120,1369,85,292]],[1,[3064,1665,141,-4]],[1,[3058,3405,183,3]],[1,[3052,3803,183,1]],[1,[3241,3408,-6,396]],[1,[3235,3804,-5,397]],[1,[3052,3803,-5,397]],[1,[3053,3709,-1,94]],[1,[3058,3405,-5,304]],[1,[3419,3807,182,3]],[1,[3424,3411,182,1]],[2,[3424,3411,-5,396]],[2,[3419,3807,-5,397]],[1,[3235,3804,184,3]],[1,[3241,3408,183,3]],[2,[3359,2177,-6,171]],[2,[3372,1511,-2,152]],[4,[2824,1314,1059,-271]],[2,[3336,1311,31,125,5,39,0,36]],[2,[3370,1663,-4,173]],[2,[3366,1836,-3,170]],[2,[3363,2006,-4,171]],[2,[3353,2348,-4,161]],[2,[3349,2509,-8,472]],[2,[3247,2978,94,3]],[1,[3205,1661,165,2]],[2,[3291,1148,45,163]],[1,[3174,755,192,-51]],[2,[3246,992,45,156]],[3,[3326,-119,-41,-10,-46,-4]],[1,[3246,992,190,-47]],[1,[3326,-119,6,15,94,343]],[3,[3500,-178,-118,25,-143,20]],[3,[3500,-178,-174,59]],[1,[3366,704,70,241]],[2,[3341,2981,91,3]],[1,[3349,2509,169,3]],[2,[3432,2984,-8,427]],[4,[3757,1093,-669,171]],[2,[3336,1311,188,-49]],[1,[3372,1511,111,-1,111,-5]],[2,[3651,2355,-298,-7]],[1,[3363,2006,298,7]],[1,[3366,1836,19,-1,279,9]],[1,[3359,2177,298,7]],[1,[3504,1198,20,64]],[1,[3436,945,153,-41]],[1,[3426,239,174,-47]],[1,[3426,239,120,417]],[1,[3366,704,180,-48]],[1,[3291,1148,365,-96,238,-82]],[2,[3291,1148,133,-26,78,-12,152,-35,229,-32]],[2,[3524,1262,191,-51]],[1,[3594,1505,78,-1]],[1,[3613,2987,-7,425]],[1,[3518,2512,131,2]],[1,[3567,1407,27,98]],[1,[3524,1262,43,145]],[1,[3370,1663,298,8]],[1,[3518,2512,7,77,2,224]],[2,[3432,2984,181,3]],[1,[3601,3810,-5,396]],[1,[3606,3412,-5,398]],[1,[3601,3810,183,2]],[1,[3606,3412,184,4]],[1,[3715,1211,17,59,29,86]],[1,[3672,1504,134,2]],[2,[3613,2987,182,3]],[1,[3651,2355,-2,159]],[1,[3657,2184,-6,171]],[1,[3668,1671,-4,173]],[1,[3661,2013,-4,171]],[1,[3664,1844,-3,169]],[1,[3567,1407,194,-51]],[1,[3672,1504,-4,167]],[1,[3546,656,106,-27,25,-5,94,-8,8,1,8,3,5,7,102,343]],[1,[3761,1356,21,57,18,63,6,30]],[1,[3661,2013,298,7]],[1,[3657,2184,298,8]],[1,[3795,2990,-5,426]],[1,[3649,2514,297,6]],[2,[3952,2362,-301,-7]],[1,[3664,1844,299,5]],[1,[3668,1671,299,9]],[2,[3715,1211,43,-13,93,-33,83,-34]],[2,[3795,2990,143,0]],[1,[3806,1506,176,2]],[4,[3883,1043,48,-12]],[3,[4350,-417,-133,25,-146,36,-571,178]],[3,[3456,-196,136,-37,203,-60,353,-110,58,-16,71,-15,98,-18,203,-26]],[2,[4202,1133,-53,-31,-33,-15,-35,-11,-66,-12,-45,-2,-36,3,-70,10,-107,18]],[1,[3999,1404,-17,104]],[2,[4071,1093,-32,2,-28,6,-77,30]],[2,[3979,2991,100,2]],[1,[3941,2800,117,2]],[1,[3979,2991,-1,43]],[1,[3978,3034,-5,384]],[1,[3978,3034,-40,-44]],[2,[3938,2990,41,1]],[1,[3952,2362,-6,158]],[1,[3955,2192,-3,170]],[1,[3963,1849,-4,171]],[1,[3967,1680,-4,169]],[1,[3982,1508,-5,39,-10,133]],[1,[3934,1131,57,192,8,43,0,38]],[1,[3959,2020,-4,172]],[1,[3946,2520,-5,280]],[1,[3941,2800,-3,190]],[1,[3973,3418,-6,397]],[1,[3967,3815,102,2]],[1,[3973,3418,103,2]],[1,[3790,3416,183,2]],[1,[3784,3812,183,3]],[1,[3790,3416,-6,396]],[1,[3784,3812,-5,398]],[1,[3982,1508,289,8]],[1,[3963,1849,299,7]],[1,[3967,1680,298,6]],[1,[3959,2020,300,7]],[2,[4250,2369,-298,-7]],[1,[3999,1404,149,-51]],[1,[3955,2192,299,7]],[4,[4425,954,-145,20,-144,27,-119,27,-260,65]],[2,[3931,1031,95,-41,52,-28,48,-36,43,-44]],[1,[3894,970,175,-50,20,-11,28,-24,28,-30,35,-45,30,-57,33,-73,19,-26,25,-20,17,-8,92,-25]],[4,[3931,1031,236,-58,95,-20,120,-19,121,-13]]],spans:[[3,"Beaver",[-4767,2686,-452,-88]],[0,"footwa",[-4458,2705,-47,-5,-823,-160,-41,-11,-12,-10,-42,52,-1,2,904,175,15,8]],[3,"Beaver",[-5214,2573,450,88]],[2,"",[-4347,-509,-58,42,-63,35,-67,26,-70,17,-71,9,-72,1,-72,-6,-64,-12]],[4,"",[-4649,-565,172,2]],[2,"",[-4347,-509,-49,46,-44,33,-42,25,-87,43,-38,17,-58,18,-66,11,-68,0,-48,-7]],[2,"",[-4491,-464,52,12,43,13,69,28,44,21,44,25,61,42,38,31,36,33,35,38,33,41,37,51,34,57,33,76,23,67,21,68]],[2,"",[-3761,558,75,208]],[4,"",[-4027,363,-72,-164,-32,-64,-48,-82,-56,-77]],[2,"",[-4477,-563,94,11,47,11,68,22,66,31,41,23,41,27,47,36]],[2,"",[-3844,10,24,81]],[2,"",[-3982,157,-40,-74]],[2,"",[-2530,-1603,-350,158,-60,30,-198,109,-115,58]],[2,"",[-3307,-1353,237,-132,83,-39,79,-32,93,-30,83,-21,97,-21,157,-27]],[4,"Fuller",[-3364,-1287,384,-185,132,-58,97,-37,90,-32,183,-56]],[4,"Fuller",[-2530,-1603,-139,44,-136,50,-129,55,-107,50]],[4,"Fuller",[-1725,-1830,-805,227]],[4,"Fuller",[-2478,-1655,743,-209]],[0,"cyclew",[-437,-2011,-24,-3,-30,-15,-15,-2,-307,-1,-9,-2,-12,-7,-28,-25,-9,-4,-14,-3,-204,-1,-60,4,-70,10,-62,13,-63,17,-305,98,-94,29,-1113,311,-91,34,-275,119,-121,48]],[2,"",[-1735,-1864,317,-120,94,-30,71,-17,70,-13,96,-8,299,-1]],[2,"",[-789,-1939,-408,19,-87,8,-144,22,-297,60]],[4,"Fuller",[-1735,-1864,300,-85,99,-24,134,-25,145,-17,144,-7,950,1,105,3]],[2,"",[-377,-1145,10,-18]],[4,"Acosta",[-217,-1404,148,-227]],[2,"",[227,-621,-17,-114]],[2,"",[199,-927,-29,-599]],[4,"Acosta",[197,-1872,-38,28,-37,36]],[4,"Acosta",[-23,-1600,-56,79,-76,117]],[0,"motorw",[2119,-2635,-110,93,-99,94,-72,74,-185,208,-33,33,-37,30,-37,29,-39,26,-44,26,-43,21,-43,18,-45,16,-74,19,-80,11,-80,2,-426,-12,-139,-7,-339,-25,-97,-5,-1051,-2,-98,6,-98,10,-144,24,-97,23,-334,93]],[2,"",[188,-1527,28,599]],[2,"",[225,-737,2,116]],[2,"",[142,-2018,201,-5]],[4,"",[142,-2018,161,12]],[4,"",[984,-1976,137,2,70,-6,49,-8,46,-10,46,-14,45,-17,43,-20,63,-35,40,-26,37,-28,71,-66,78,-88]],[4,"",[2549,-3241,61,-114]],[2,"",[978,-2021,135,-2,94,-7,48,-9,45,-11,70,-25,83,-43,40,-26,38,-29,71,-68,90,-101]],[0,"footwa",[1354,-2162,0,15,-40,22,1,380]],[2,"",[1772,-2234,-99,105,-71,63,-35,26,-60,39,-43,23,-45,21,-46,18,-48,15,-47,13,-49,8,-74,6,-171,-3]],[0,"footwa",[2902,-1725,-15,37,-12,15,-9,16,-16,17,-2,34,-4,10,-7,9,-128,91,-35,6,-422,220,-15,1,-7,-2,-16,-12,-6,-2,-5,1,-64,37,-8,-1,-38,23,-4,7,-25,11,-23,18,-31,7,-11,1,-22,-6,-24,-10,-9,3,-2,3,0,16,-57,0,-92,26,-155,12,-15,-1,-28,-9,-21,-1,-14,3,-129,43,-132,5,-17,5,-9,6,-6,8,-3,10,0,21,-2,6,-167,149,-10,11,-9,17,-4,17,0,49,-217,48,1,6]],[2,"",[2507,-3265,72,-106]],[2,"",[2530,-3249,26,-41,54,-65]],[2,"",[2262,-2872,210,-166,118,-83,70,-41,158,-77]],[2,"",[2820,-3215,-87,40,-42,23,-46,31,-40,31,-35,32,-33,36,-31,40,-44,66]],[2,"",[2741,-3317,-45,63,-41,62]],[2,"",[2835,-3199,-87,56]],[0,"footwa",[2915,-1738,-7,-6,-3,-20,-29,-30,-41,-93,-42,-11,-20,-13,-25,18,-33,-3,-39,-28,-53,-45,-48,-13,-62,8,-19,21,-47,21,-34,-1,11,34]],[2,"",[2672,-3326,-81,105]],[4,"",[2970,-3686,-77,68,-34,35]],[4,"",[2657,-3336,-39,64,-27,51]],[4,"",[2843,-3636,55,-52,62,-52]],[2,"",[-4027,363,-99,-334,-13,-64,-14,-113]],[4,"",[-3958,147,-29,-78]],[2,"",[-4477,-563,73,4,45,5,45,8,44,12,40,14,409,160]],[2,"",[-3886,27,33,77]],[2,"",[-3727,553,23,67,18,42,21,40,32,56]],[4,"",[-3955,56,27,79]],[4,"",[-3775,560,46,120,43,86]],[4,"",[-3814,784,-57,-89,-33,-64,-32,-65,-91,-203]],[2,"",[-3749,775,-58,-104,-47,-99]],[4,"",[-4077,-869,36,-46,34,-34,36,-31,59,-41,42,-22,506,-244]],[2,"",[-4095,-915,47,-43,39,-31,61,-43,45,-26,66,-31,473,-198]],[2,"",[-3834,5,14,86]],[2,"",[-3041,-1404,-498,268,-128,67,-173,85,-42,24,-61,38,-76,59,-71,65,-33,36,-173,202,-51,51]],[4,"",[-3717,770,-46,-93,-43,-112]],[4,"",[-3705,550,14,53,15,47,27,72,16,36]],[4,"",[-3041,-1404,-124,56,-533,250,-85,41,-84,45,-59,40,-54,49,-45,52,-32,50]],[4,"",[-3452,1007,58,57,101,92]],[2,"Myrtle",[-3422,606,14,42]],[4,"",[-2925,1640,-494,-449,-165,-144]],[4,"",[-2877,1625,-405,-365,-162,-149,-71,-71]],[2,"",[-3098,1524,-35,-10,-24,-11,-35,-20,-33,-26,-35,-38,-324,-372]],[4,"",[-3498,1024,82,82,564,512]],[4,"",[-2483,1956,80,72]],[4,"",[-3293,1156,497,449]],[2,"",[-3293,1156,339,245,56,30,27,13,43,16,46,13]],[2,"",[-2413,1882,39,22]],[2,"",[-2462,1932,76,77]],[2,"",[-2235,2200,54,32]],[2,"",[-2105,2609,-132,-104]],[4,"",[-2105,2609,-82,-92,-39,-41]],[4,"",[-2410,2303,-79,-76]],[2,"",[-2388,2297,-101,-70]],[4,"",[-2217,2196,36,36]],[0,"footwa",[-2018,1009,-8,-9,-27,-75,-32,-72,-35,-61,-44,-61,-39,-45,-44,-42,-47,-38,-96,-70]],[0,"footwa",[-2325,615,-4,6,65,55,67,72,7,5,49,68,18,32,2,7,18,40,32,102,2,16,9,5]],[0,"cyclew",[-2325,615,97,80,40,45,48,66,24,40,24,50,8,26,6,40,13,36,5,25]],[2,"Park S",[-2065,927,-19,-50,-32,-60,-44,-65,-49,-59]],[4,"",[-2095,2329,48,58]],[2,"",[-1963,2525,33,38]],[4,"",[-1948,2520,27,40]],[4,"",[-1911,2881,-49,-77]],[4,"",[-2086,2631,-19,-22]],[0,"footwa",[-2103,3479,57,341,4,8,7,6,31,6,221,-15,282,-14]],[2,"",[-1807,2711,29,40]],[2,"",[-1739,3170,-11,-38]],[2,"",[-1931,2515,38,37]],[4,"",[-1755,3183,-15,-36]],[3,"Rivers",[-1641,368,38,27]],[4,"",[-1823,2723,24,45]],[4,"",[-1677,3046,27,78]],[0,"footwa",[-1862,271,89,58,34,32,39,45,19,-16,234,189,19,18,27,35,19,38,40,123,0,18,-649,206,-12,-1,-15,-7,-4,1]],[0,"footwa",[-1285,159,-211,-117,-5,-3,-2,4,-68,-39,-30,-8,-30,-1,-15,-7,-50,-73,-21,-19,-37,-23,-51,-54,-140,-104,-17,-19,-13,-28,-18,-28,-17,-17,-41,-27]],[3,"Rivers",[-1359,690,-11,-33,-11,-22,-19,-30,-25,-28,-232,-189]],[2,"",[-1105,298,-155,231,-27,36,-22,20,-17,11,-28,14,-28,8,-33,3,-32,-3,-41,-13,-30,-17,-27,-24,-134,-152]],[3,"Rivers",[-1603,395,404,297]],[2,"",[-1603,395,111,61,24,10,16,4,26,4,36,-3,24,-6,26,-12,23,-16,30,-27,51,-57,213,-308]],[2,"",[-1357,593,1,-23,9,-36,9,-22,13,-21,14,-19,44,-40,34,-35,43,-57,41,-67,126,-228]],[0,"footwa",[-1818,232,2,-1,181,128,137,82,20,10,21,8,40,4,24,-2,19,-4,36,-18,49,-41,31,-33,31,-41,183,-281,496,-861,29,-61,71,-194,20,-41,36,-63]],[2,"",[-1105,298,-121,245,-12,36,-6,48,4,38,5,23,20,46,31,39,63,56,26,31]],[2,"",[-973,71,-132,227]],[2,"",[-973,71,-93,211,-104,204,-10,24,-7,33,-1,33,6,36,13,34]],[4,"Acosta",[-1023,45,465,-807]],[4,"Acosta",[-510,-734,-463,805]],[0,"footwa",[-125,337,-281,-35,-107,-18,-84,-22,-405,-145,-95,148,-193,-109]],[0,"footwa",[-118,-1128,0,-4,-8,-2,-66,-1,-32,6,-20,8,-22,13,-14,12,-13,18,-64,129,-25,46,-111,179,-455,789,-124,252,-93,184,-9,29,-4,29,1,27,6,30,11,25,14,23,41,46,15,6,17,0,180,-51]],[2,"",[-558,-762,38,-89,81,-216,20,-41,35,-64]],[4,"Acosta",[-558,-762,129,-218,35,-65,63,-129]],[4,"Acosta",[-297,-1152,-112,229,-101,189]],[2,"",[-267,-1121,-21,18,-16,21,-63,128,-27,48,-116,172]],[0,"footwa",[-350,3845,8,11,46,182,5,25,1,16,-1,25,-8,26,-35,82,-8,33,-3,30]],[2,"Broad ",[-298,3961,15,64]],[2,"North ",[47,3476,22,90]],[0,"footwa",[-16,3130,37,147,20,94,-3,2,73,294,-34,10]],[0,"footwa",[224,4878,-92,-1e3,-7,-43,-16,-16,-32,-127,0,-23,-77,-310,-17,-51,-12,-43,-20,-54,-17,-68]],[3,"Main S",[227,-621,-37,-113]],[3,"Main S",[242,-738,-15,117]],[3,"Main S",[301,285,-74,-906]],[0,"footwa",[345,565,-39,-122,-14,-69,-79,-982,-4,-34,-7,-33,-20,-59]],[3,"Main S",[355,562,-38,-120,-7,-31,-9,-62,0,-64]],[3,"",[301,285,7,29,15,30]],[0,"footwa",[-131,-589,247,21,13,29,9,10,63,53,89,-7,71,-83,179,-31,81,-18,237,-74,6,-10,-8,-45]],[3,"",[323,344,20,27,23,21,162,116]],[2,"West 1",[482,3011,37,3]],[2,"Laura ",[610,2817,9,36]],[0,"footwa",[679,3001,-5,-5,-13,-49,-125,-510,-39,-168,-3,-5,-40,-161]],[3,"",[323,344,24,19,34,18,21,7,64,13]],[0,"footwa",[258,-958,-6,0,-5,6,6,155,-5,71,0,33,10,135,-3,89,63,753,2,16,6,20,11,19,10,11,15,13,21,12,19,5,182,38,68,13,11,0,48,-8,63,-16]],[3,"North ",[837,2481,-10,-39]],[2,"Hubbar",[1275,2300,1,22]],[2,"North ",[1504,2271,-3,-29]],[0,"footwa",[1841,2889,-2,-2,-26,-283,-27,-275,-13,-89,1,-9,-8,-66,-24,-164,-12,-15]],[2,"North ",[1770,2082,9,65]],[0,"footwa",[2042,1826,-39,17,-134,93,-54,26,-26,10,-9,6,-5,9,57,419,0,28,2,10,7,68,-2,10,3,5,6,50,-1,4,28,302]],[3,"Commod",[1634,686,210,38,57,2,83,-10,215,-38,45,-11,42,-13,47,-19,44,-22,37,-23,51,-36]],[3,"Commod",[2521,538,-29,33,-40,41,-38,31,-44,32,-37,22,-46,22,-37,13,-49,14,-64,10,-69,2,-330,-29,-52,1,-42,5]],[3,"Commod",[1897,800,39,-21,56,-24,247,-67,61,-22,50,-24,48,-29,33,-27,34,-32]],[3,"Commod",[2521,538,-45,72,-62,86,-75,80,-53,48,-73,57,-95,59,-72,37,-92,35]],[0,"footwa",[2144,643,49,-14,32,-16,50,-21,13,0,12,5,11,7,14,30,9,12,25,16,54,23,29,7,42,1,45,-11,37,128,-7,6,-169,46,-232,93,-149,47,-75,-297]],[4,"Arling",[1978,1727,29,-25,41,-43]],[4,"Arling",[2236,1491,56,-30,69,-27,48,-14,149,-38]],[4,"Arling",[2689,1348,83,-21]],[0,"footwa",[2052,1170,-33,-131,0,-6,7,-5,174,-60,148,-62,51,-17,168,-46,11,8,34,118]],[2,"East D",[2071,998,91,-32,150,-61,83,-30]],[2,"East A",[2365,652,36,15]],[0,"footwa",[2943,17,-14,-49,-5,-21,-7,-14,-81,62,-20,33,-45,38,-28,18,-37,17,-198,58,-654,171,-2,-7,-39,10]],[0,"servic",[2095,471,108,-20,14,1,14,6,41,24,11,13,12,19,12,4,15,-1,82,-42,11,-11,10,-17,3,-10,4,-37,0,-26,-14,-83,103,-29,186,-5,31,-4,49,-12]],[4,"Arling",[2776,1344,-82,21]],[4,"Arling",[2562,1398,-163,42,-45,14,-47,19,-62,33]],[4,"Arling",[2062,1670,-68,72]],[0,"footwa",[2952,65,-181,50,-6,7,-29,10,-14,-1,-103,29,-7,5,-118,42,-429,114]],[2,"East B",[2613,146,83,-24]],[3,"Commod",[2969,-27,-60,42,-37,32,-53,50,-32,37,-43,58,-223,346]],[3,"Commod",[2465,554,44,-44,37,-47,171,-265,57,-78,48,-53,53,-49,44,-34,45,-31]],[4,"Arling",[3260,1202,89,-23]],[4,"Arling",[3354,1196,-89,23]]],water:[[[-6834,-4334,44,-16,252,-226,268,288,14,40,-8,52,6,16,100,120,76,-66,296,296,252,226,18,30,4,68,10,22,80,48,246,126,162,66,138,46,1494,382,62,28,44,42,30,56,100,456,18,164,10,38,80,196,80,164,24,44,36,44,36,0,56,138,36,46,20,10,136,340,54,78,6,46,-8,38,0,20,20,56,38,28,66,26,26,30,-24,30,8,20,10,6,8,-2,28,-28,26,6,36,28,28,38,22,40,14,-6,46,14,38,28,44,22,62,46,18,18,4,12,-4,18,34,32,60,64,14,30,12,14,26,16,18,4,34,16,126,74,24,24,12,30,6,46,28,46,12,10,12,0,10,-8,178,100,8,10,-2,24,22,14,16,-18,6,0,44,24,-32,56,46,24,32,-56,72,40,26,52,24,20,24,6,28,2,40,-18,84,-128,384,132,8,-20,20,-8,20,10,6,20,-6,16,70,18,46,6,2,-10,32,-4,28,12,-2,10,108,16,0,-12,10,-18,22,-4,18,10,4,30,76,6,70,0,812,-168,264,-94,62,238,248,-62,-50,-192,-8,0,-14,-52,230,-66,2,4,6,-2,16,62,48,182,-8,2,10,40,44,-12,-2,-4,208,-54,-2,-6,192,-48,50,-22,74,-10,104,-26,40,-44,-60,-240,122,-30,-40,-112,34,-12,42,114,24,-6,86,238,14,-4,14,38,-14,4,4,8,22,22,32,12,20,-2,4,-6,22,-16,8,0,10,10,2,18,8,6,4,10,2,16,58,146,-6,16,-22,22,-14,6,-20,40,-42,64,-8,24,-6,2,-40,66,-70,96,-110,206,-16,114,48,256,4,82,-6,62,-24,72,-12,24,-18,20,-22,16,-126,34,-24,14,-42,38,-44,52,-50,74,-26,20,38,24,46,-76,64,-78,50,-40,138,-52,38,-46,36,-58,18,-74,-4,-26,0,-98,-50,-254,2,-36,22,-78,132,-244,50,-54,24,-12,42,-38,104,-164,-2,-36,-22,-40,-60,-184,8,-8,4,-58,-16,-206,-10,-4,-12,-20,10,-22,136,-26,94,-26,36,-16,54,184,264,-74,-58,-208,-4,0,-14,-46,22,-10,12,10,22,-2,0,-8,10,-6,8,4,18,-26,188,-76,-2,-4,24,-8,18,14,24,94,436,-120,22,78,6,6,10,-2,22,-12,18,-32,60,-168,192,-40,274,-32,30,4,14,-10,50,-4,4,10,36,0,14,-6,-2,-12,226,-18,242,-30,94,-20,36,0,490,-56,18,6,-34,86,32,12,34,-86,234,98,224,208,130,282,120,904,-42,6,-2,-8,-208,32,-32,10,-12,12,-12,40,-16,10,-20,4,-4,24,8,10,12,58,32,48,16,38,34,140,-14,8,-56,-4,-116,0,-254,18,554,10,2,-16,16,-12,32,-4,34,6,32,16,38,52,0,10,68,0,12,64,-344,50,12,106,280,-46,32,178,-278,50,8,58,-86,10,6,48,54,4,22,22,16,40,-4,40,-16,8,-58,12,-10,80,8,34,12,10,10,30,-6,28,14,24,14,10,18,60,-2,32,28,54,42,38,-6,26,2,16,8,16,0,22,12,40,-40,76,-8,8,-18,42,-22,270,0,24,6,4,-12,278,14,200,24,244,10,254,14,26,34,16,148,-16,0,18,50,32,56,24,28,58,6,34,10,30,42,56,0,-6266,-4,8,-4,-4,-36,-6,-4,-10,-20,18,-14,-28,10,-26,10,-10,-2,-10,-60,10,-20,20,-10,-4,-16,2,-6,6,-40,4,-30,-2,-20,-8,-68,-10,-54,2,-14,10,-20,6,-20,-4,-64,-28,-78,-16,-26,-24,-40,-12,-2,6,-144,-52,-46,-58,-8,-70,-4,0,-8,-20,-2,-40,22,-34,4,-16,-4,-2,6,-20,12,2,24,-14,38,8,4,-16,-26,-28,-10,-2,10,-42,6,2,8,-10,8,-18,16,-76,-8,-2,24,-62,10,-2,14,-34,18,-78,6,2,2,-8,-6,0,4,-32,28,-96,10,-162,-26,-88,-26,-64,-26,-2,-8,-26,0,-30,6,-30,38,-58,10,-32,48,-80,16,-18,-12,-6,-14,12,-42,72,-14,42,-32,48,-12,8,-6,-10,8,0,0,-6,-8,-4,6,0,-2,-28,10,2,4,-8,-12,-6,-6,-26,-10,-6,8,-4,34,10,4,-16,-34,-34,2,-4,24,-4,4,-6,2,-32,8,-16,28,-2,6,-2,2,-14,-4,0,-8,12,-30,2,-6,12,-2,34,-4,6,-28,4,0,14,32,36,-2,4,-30,-10,-10,0,-4,4,0,10,16,22,-2,32,-10,-2,-10,4,-6,-4,14,16,10,-4,-4,10,6,26,-8,98,-12,74,6,6,16,2,18,18,-18,26,12,16,6,102,-14,56,-14,2,-36,-32,-42,-16,-22,0,-16,6,-24,22,-2,4,4,2,-4,30,2,32,34,56,0,74,-20,22,-20,98,-40,-8,0,26,14,2,0,-12,30,2,0,24,-10,2,14,58,-6,26,-34,20,-162,30,-84,26,-6,14,-32,28,-4,24,-14,24,-34,14,6,36,-72,36,-8,34,-98,28,-68,14,-134,12,-128,26,-62,-2,-156,50,-54,4,-72,16,-58,8,-72,24,-6,8,6,18,-6,20,-76,22,-16,-30,-4,4,14,34,-2,8,-100,36,-14,12,-14,26,-60,22,-26,0,-40,12,2,6,-76,22,-40,-36,-26,12,-18,-8,-20,6,-26,-12,-4,8,-12,2,-20,18,-10,-12,-218,154,-48,76,-102,-14,-340,142,-82,38,-12,-2,-50,28,-54,10,-124,-46,-132,-70,0,-40,-44,30,-62,2,-78,-4,-42,6,-26,10,-50,30,-46,4,-40,18,-30,0,-10,8,4,8,20,4,40,-10,24,-14,44,-8,20,-8,30,-22,20,0,28,-14,28,0,76,14,12,-4,26,6,4,-8,26,-18,18,38,22,18,244,112,-2,28,18,18,-20,20,-58,46,-2,52,6,42,-14,24,-24,20,-160,102,-40,6,2,4,-10,6,-18,-6,-400,204,-26,42,26,48,-84,42,-34,-58,-116,36,-22,2,-24,-8,-26,-22,-140,4,-14,14,-56,2,-12,6,-64,10,-26,-10,-16,-16,-38,2,-116,44,-30,2,-72,18,-122,2,4,64,-106,92,-86,40,4,110,-20,18,-196,42,8,40,-280,86,-310,56,-18,-168,-66,2,12,168,-328,-26,-138,-68,0,-76,4,0,2,-48,-10,0,0,-16,-32,0,-4,44,-88,0,-10,22,-22,-10,8,-18,-6,-6,-30,-10,-58,-38,-24,-28,20,-66,-14,-56,4,-16,30,-4,-4,-4,-20,0,-10,4,-20,20,-14,6,-6,12,-48,4,-274,-344,-62,-228,-124,-116,-56,-202,42,-106,18,-26,200,-80,8,-8,-2,-20,6,-8,16,-2,20,12,20,2,4,-16,14,-14,4,-634,252,-434,28,-60,10,0,44,-94,18,-24,68,-186,34,14,344,-572,362,-700,226,114,12,12,-8,26,-42,26,-26,44,-56,48,-12,28,-2,24,-14,28,-26,26,-8,26,-50,58,-36,72,-4,32,6,16,14,10,30,2,34,-10,68,-36,44,-44,-6,-14,2,-12,4,-12,12,-8,10,-4,18,4,14,14,18,-10,44,-34,50,-66,24,-38,22,-62,12,-12,18,-10,24,-6,86,-6,6,-6,-14,-50,0,-36,-22,-32,-54,-22,-30,8,-16,12,-24,32,-16,8,-14,-2,-310,-160,114,-214,42,-52,36,-30,-7630,0,358,364,28,14,110,112,-254,228,-22,42]],[[-4062,-1476,24,-60,-2,-28,-18,-16,-12,-4,-24,6,-12,12,-30,46,-22,56,2,26,24,18,24,0,12,-10]],[[-4218,-448,2,-12,-8,-94,2,-40,-8,-22,-14,-8,-26,6,-98,74,-82,48,-14,56,2,18,12,20,120,76,72,60,34,34,16,4,16,-12,2,-16]],[[-6192,-392,4,16,44,34,60,14,24,-16,8,-16,6,-18,-4,-22,-16,-8,-40,0]],[[-4534,-2,2,16,8,2,106,-2,10,-6,-4,-6,-40,-12,-72,0]],[[-4104,238,-34,10,-30,20,-12,24,74,272,12,2,128,-58,2,-8,-112,-254]],[[-6802,704,-36,14,-30,4,-2,56,8,6,80,12,6,-86,-4,-4]],[[-7092,918,-6,-34,-20,-18,-238,-46,-18,4,-8,18,0,38,4,12,24,16,120,36,74,18,24,2,24,-4,18,-20]],[[-6706,948,-22,-18,-38,-10,-78,-10,-38,-2,-20,4,-94,-26,-26,4,-12,16,-4,22,6,48,12,8,86,22,40,2,164,-30,20,-8,6,-14]],[[-7580,1502,-12,-24,-96,-10,0,302,10,-2,14,-20]],[[-6044,2196,0,38,4,6,24,2,6,-8,6,-32,-6,-12,-24,-4]],[[-4872,2364,0,-10,-64,-128,-14,-14,-18,100,20,10,4,12,-26,132,18,8,16,0,32,-38]],[[-6362,2510,6,10,26,12,58,-78,-2,-4,-72,-12]],[[-4798,2616,14,14,284,60,2,-6,-82,-42,-66,-28,-68,-12,-50,2]],[[-4876,2726,-22,6,-42,38,30,38,52,44,6,0,4,-8,20,-94,-20,-18]],[[-3886,2826,-86,-14,-42,-14,-76,-12,-2,8,202,52,6,-6]],[[-6150,2994,0,10,34,22,16,-2,20,-20,-42,-32,-6,0,-12,6]],[[-5024,3022,-6,10,30,20,26,-36,-28,-20,-6,8,-20,-14,-12,18]],[[-5280,3180,12,-2,-8,-64,-50,-56,-18,10,-12,18,-4,12,6,14]],[[-6946,3320,2,-8,-66,-14,-12,64,12,0,16,-20,34,-18]],[[-5652,3330,190,174,16,12,12,2,4,-8,0,-14,-252,-218,-6,2,-18,18,0,8,28,18]],[[-6048,3632,56,-14,6,-56,-4,-4,-206,196,8,2,64,-8,4,-6,4,-26,12,-30]],[[-6910,4762,10,-6,0,-20,-2,-6,-326,6,-18,6,-2,18,6,6,66,-6,184,4]],[[-7308,4816,-8,0,-64,62,74,0]],[[-712,-2228,4,-12,0,-10,-16,-20,2,-20,-48,-2,-4,8,4,28,26,30,10,2]],[[-2674,-1006,-14,0,-4,14,4,20,42,74,34,102,16,20,12,26,8,4,6,-4,4,-28,-28,-82,-10,-54,-32,-94,-14,-10]],[[-2696,-268,-20,-12,-46,-6,-28,8,-20,14,-16,18,-12,28,-4,20,6,32,28,40,20,12,30,8,36,-50,-6,-16,4,-6,6,-6,14,4,36,-52]],[[-1720,-158,0,-10,-6,-8,-82,-36,48,56,14,24,16,-10]],[[-3654,-96,0,-10,-30,-48,-52,-28,-16,0,-16,8,-6,10,-4,36,10,70,14,8,94,-32]],[[-3726,138,10,-12,32,-16,28,4,12,-10,-4,-30,-4,-6,-38,2,-66,24,-8,4,0,10,66,264,6,10,20,2,6,-6,2,-8,-8,-42,-54,-158]],[[-1790,644,18,-16,84,-114,-22,-16,-48,84,-12,2,-16,28,-28,20,-138,16,-96,34,-162,40,-222,24,-60,14,-122,36,-192,44,-42,0,-46,-10,-144,-54,-238,-132,-88,-40,-32,0,-16,10,-36,8,-98,-8,-92,16,-46,16,-76,2,-80,24,-60,-10,-66,6,-26,6,-42,22,-4,-6,0,-26,-14,-12,-14,0,-28,10,-6,10,0,28,-8,8,-66,12,-32,12,-32,22,-16,18,-18,54,8,52,-4,12,-22,30,-78,38,-12,14,-28,-16,-68,34,-20,-6,-8,4,-2,18,-18,24,-2,18,6,12,10,4,30,-2,24,4,10,22,16,0,24,-10,8,-26,-6,-10,-22,-16,0,-18,8,-6,96,-18,40,-16,28,-24,26,-46,18,-88,10,-14,18,-12,58,-18,96,-4,150,-62,156,-18,66,-16,166,-14,72,-14,76,-2,44,20,54,46,48,28,74,34,220,86,40,12,34,4,54,-6,78,-24,274,-58,260,-36,48,-18,180,-44,56,-4,66,-20]],[[-2810,1482,-16,0,-50,20,-40,34,16,16,24,-8,28,-24,16,18,12,2,98,-28,2,-10]],[[-3194,1626,-22,-68,-8,-16,-6,-2,-20,8,-2,18,20,70,16,0]],[[-1882,1782,4,-16,-12,-46,-8,-8,-14,-4,-28,8,-14,16,8,42,10,22,8,4,22,-2]],[[-1906,1872,-72,26,-8,6,-4,28,-14,20,4,28,14,8,188,-42,8,-8,-10,-32,-42,-38]],[[-1988,2210,-14,-6,-38,14,-2,18,32,94,14,4,36,-10,-8,-50]],[[-1680,2556,12,26,8,4,12,-6,2,-6,-8,-46,-12,-16,-120,30,-16,8,6,12,40,10,62,-18]],[[8,3012,-30,16,10,48,12,2,48,-10,14,-8,-10,-18,-16,-16]],[[-126,2988,-10,-4,-14,0,-130,34,-24,12,-10,14,2,30,6,16,6,6,22,44,14,20,38,-10,54,-32,62,-26,6,-8,-2,-12,-12,-72]],[[-1408,3100,44,0,2,-50,-24,6,-8,24]],[[-1946,3434,26,-8,-8,-76,-6,-2,-52,36,-50,40,22,-2,8,12,12,4]],[[-1806,3404,-8,14,4,24,8,2,12,-6,14,-22,-10,-20]],[[-890,3636,54,18,84,20,66,-10,14,-18,-30,-118,-12,-8,-532,132,2,14,126,30,36,-10,50,-32,34,-16,48,-8]],[[-2878,3822,30,-8,24,16,16,-6,-14,-56,-66,28]],[[-640,4036,0,-6,-94,0,0,68,94,2,0,-4,12,0,0,-14,4,0,2,-32,-4,0,0,-14]],[[-426,4184,8,-46,-2,-12,-14,-14,-24,-2,-48,8,-2,12,10,22,18,24,4,20,-2,40,4,8,18,6,6,-4]],[[-534,4330,-14,18,-4,20,-4,152,6,20,6,4,8,-4,12,-36,14,-96,32,-86,-10,-6]],[[-1384,4774,2,-44,-18,-4,-16,6,-2,44,10,4]],[[-1258,4734,-20,-10,-18,4,-8,18,2,36,32,10,12,-8]],[[-1384,4878,4,-14,-4,-16,-34,-8,-4,38]],[[1476,-2896,52,-18,14,-12,18,-36,24,-34,-2,-2]],[[1298,-2934,-6,10,-22,10,-8,8,2,14,44,0,8,-4,2,-64,-6,-14,-12,2]],[[1304,-2664,-2,8,26,36,10,2,34,-20,-4,-14,-42,-18,-14,-2]],[[1468,-2456,24,-6,16,-60,-6,-46,-44,-26,-18,2,-106,54,-42,26,-24,26,-18,28,0,12,6,6,16,0,104,-20]],[[1078,-2382,-32,0,-8,8,4,52,28,0,-4,-26,12,-4]],[[1622,-2258,2,-26,-18,-16,-24,-62,-24,-8,-36,8,-10,24,0,88,8,64,12,4,10,-6]],[[482,-2158,-26,8,-4,6,2,8,108,-4,158,32,22,0,10,-14,0,-178,-4,-8,-20,-4,-36,4]],[[2256,-1182,-22,-42,-38,20,22,42]],[[2192,-1202,-22,12,8,46,38,-18]],[[66,-716,-20,-8,-20,0,-20,8,-16,12,-10,18,-6,20,2,20,10,18,14,16,18,8,20,4,20,-4,16,-10,14,-14,8,-18,2,-20,-4,-20,-10,-18]],[[2078,568,-60,16,-4,8,4,34,6,2,72,-16,4,-6,-16,-34]],[[1178,2036,-42,22,0,30,40,-14,6,-12]],[[990,2488,-6,12,0,14,12,20,24,4,18,-6,88,-56,30,-36,0,-16,-10,-14,-22,-4,-66,30]],[[4670,-5012,-4,-12,-10,-4,-50,4,-6,52,-34,60,-6,44,10,8,18,2,68,-20,16,-44]],[[3254,-4406,0,12,70,12,12,12,6,8,-2,18,-8,26,10,8,14,2,22,-16,82,-160,40,-66,20,-48,36,-40,4,-14,-6,-10,-18,-4,-4,6,-4,40,-12,12,-14,4,-46,-12,-10,6,-96,190,-14,16,-14,2]],[[3714,-4384,28,-22,10,-30,2,-28,-4,-32,-6,-4,-42,-10,-20,4,-4,14,12,20,0,12,-8,8,-22,0,-6,6,-50,86,10,6,40,-20,8,-8,0,-10,4,-8,18,2]],[[3132,-4094,-90,-48,-8,-2,-4,4,-12,16,-146,286,2,12,30,16,20,-2,24,-16,250,-232,0,-16,-44,-20]],[[2656,-3762,8,-4,10,-20,-2,-10,-48,-22,-14,10,-2,16,16,14]],[[2346,-3832,-46,88,4,12,32,16,12,-6,48,-88,-4,-10,-32,-16]],[[2978,-3482,-26,52,-52,66,6,14,40,-8,216,-68,10,-14,-42,-162,-10,-22,-22,-6]],[[4032,-3102,54,6,14,-8,2,-22,-10,-10,-50,-2,-18,6,-6,18]],[[3756,-2654,4,10,18,12,48,2,16,-20,0,-20,-6,-4,-58,-10,-12,8]],[[6162,-2556,22,14,18,-10,14,-52,-8,-22,-22,-4,-10,6]],[[6326,-2546,12,-8,0,-26,-10,-14,-10,0,-8,10,-8,26,10,12]],[[6368,-2524,6,-4,10,-50,-10,-14,-14,8,-12,50,8,10]],[[2194,-2298,0,16,38,56,20,0,102,-70,2,-14,-98,-144,-12,-2,-34,28,-2,10,44,58,-2,18]],[[4998,-662,-106,-60,-180,22,-14,26,-2,136,32,12,256,-2,0,-12,38,-28,4,-12]],[[3160,-14,-48,42,-60,28,-28,18,-2,6,4,6,34,10,110,0,10,-2,4,-8,0,-38,0,-10,8,-2,16,0,56,28,10,-4,18,-66,-24,-52,-14,-8,-14,2]],[[3608,126,-26,0,-20,-8,-10,-6,-2,-12,0,-12,10,-12,6,-2,36,16,10,-10,2,-8,-12,-52,-34,-104,0,-14,32,-16,2,-8,-12,-40,-8,-6,-14,2,-200,64,-6,18,6,34,70,246,12,4,72,-18,78,-26,16,-16]],[[2286,706,18,-16,0,-14,-20,-42,-18,-18,-10,0,-90,38,-6,8,4,12,42,4,16,6,30,22,16,4]],[[2520,1302,72,-16,50,-16,8,-6,2,-14,-14,-44,-24,-22,-2,-38,-16,-22,-92,26,-24,-78,-28,14,-2,22,52,188]],[[5262,2098,-12,-12,-50,2,-10,6,6,60,58,0,10,-8]],[[4142,2646,-2,56,44,4,14,-60,-4,-6,-40,-2]],[[3588,2862,-8,-28,-12,-6,-8,4,-6,28,-2,82,8,8,16,4,12,-4,4,-12]],[[2540,2936,-4,-46,-52,4,2,28,26,-2,2,20]],[[5160,3346,-14,-12,-388,0,-8,2,-4,10,-2,160,10,124,-10,532,4,30,14,0,6,-8,392,-828]],[[6354,4134,-6,4,16,14,14,4,24,-4,62,-26,220,-58,12,4,30,-12,0,-22,-244,74,-52,8,-24,20,-26,4]],[[2764,4324,-82,10,0,22,64,-2,4,60,14,-2]]],parks:[[[-7074,-4968,14,12,68,-76,-14,-14]],[[-6884,-4390,44,50,22,-42,94,-84,-32,-44,-52,40]],[[-6908,-4352,-6,6,-102,144,20,28,124,-128]],[[-7054,-4042,34,46,86,-76,-90,-118,-64,88,-382,338,44,56]],[[-7346,-3736,-46,38,96,120,44,-38]],[[-5538,-3582,10,34,2,50,14,26,134,80,114,54,24,12,4,8,8,-16,-120,-62,-154,-88,-10,-22,-4,-68,-18,-30,-240,-204,-38,38,10,6,32,-28,58,46,52,58,72,60]],[[-7230,-3592,-46,42,88,108,46,-38]],[[-7688,-3318,156,180,212,-180,122,-98,-284,-332,-90,72,-42,22,-46,6,-28,-6]],[[-6978,-3300,-6,-6,32,-28,8,6,38,-34,-54,-60,-118,106,52,58]],[[-3856,-2936,-78,312,320,82,80,-312]],[[-3402,-2672,8,-34,-76,-18,-8,34]],[[-7356,-2650,-2,90,138,0,2,-2]],[[-3152,-1796,16,2,2,6,-6,2,6,16,-4,2,14,32,6,0,30,70,36,-12,14,36,80,-30,-44,-84,-72,-168,-104,40,12,34,6,-2,2,6,-10,14,6,24]],[[-3764,-1856,22,50,142,-58,-20,-48]],[[-3562,-1680,-28,12,18,48,28,-12]],[[-3618,-1666,-48,20,28,66,46,-18]],[[-3028,-1350,-74,30,6,18,20,-16,230,-94,20,52,12,-6,32,76,-8,12,2,12,4,8,18,10,12,32,-8,26,4,14,12,8,16,-2,18,-26,6,-2,24,18,6,14,-18,6,22,52,26,36,4,46,-8,8,14,10,24,66,14,50,4,32,28,82,-4,28,-20,6,42,104,-10,4,4,8,-36,14,8,12,14,6,54,50,104,-112,10,-6,16,2,40,32,44,44,-2,18,-30,36,10,2,6,12,12,10,16,-20,22,16,6,-10,20,14,-8,10,32,24,40,-54,88,60,10,20,-8,4,8,42,-10,0,-86,104,26,0,12,8,2,24,82,-112,26,10,28,24,22,44,6,28,134,82,22,26,50,42,4,8,-2,10,18,14,12,-2,10,-8,80,94,66,14,76,42,8,-18,-128,-72,-10,8,-12,0,-12,-10,-28,-46,-6,-46,-12,-30,-24,-24,-126,-74,-34,-16,-18,-4,-26,-16,-12,-14,-14,-30,-60,-64,-34,-32,4,-18,-4,-12,-18,-18,-62,-46,-44,-22,-38,-28,-46,-14,-14,6,-22,-40,-28,-38,-36,-28,-26,-6,-28,28,-8,2,-10,-6,-8,-20,24,-30,-26,-30,-66,-26,-38,-28,-20,-56,0,-20,8,-38,-6,-46,-54,-78,-136,-340,-20,-10,-36,-46,-56,-138,-36,0,-130,56,14,26,58,-22,16,36,-34,16,-10,-2,-10,-10,-6,4,48,92]],[[-3928,-1068,182,-74,-210,-528,-228,96,-12,10,-8,10,-30,120,118,316,58,140,76,-60]],[[-5892,-1310,-134,10,12,82,152,4,18,-88]],[[-2916,-192,150,108,36,-50,28,20,-6,8,24,18,54,-76,-32,-22,24,-40,-14,-34,-10,-12,-74,-52,-20,2,-72,52,-80,40,-14,12,-2,8]],[[-3656,-198,-24,-30,-72,-18,-42,14,-18,14,-18,26,-8,16,-6,36,2,32,28,110,44,-18,154,-40,2,-24],[-3654,-96,-6,14,-94,32,-6,-2,-8,-6,-8,-34,-2,-36,4,-36,6,-10,16,-8,38,8,30,20,30,48]],[[-2966,500,158,114,78,-108,-112,-80,-30,42,-46,-34]],[[-3436,494,30,110,52,-10,36,-50,-104,-72]],[[-2810,640,-128,172,44,18,46,10,42,0,192,-44,16,-16,-200,-142]],[[-7422,916,4,-182,-270,-46,0,50,42,30,4,374,70,26,92,10,0,-148,8,-46]],[[-2562,2304,-128,16,88,320,116,-36]],[[-5080,3576,56,-74,-168,-162,-66,76]],[[-7148,3452,-2,160,268,0,-4,-130,-14,-2,4,-28]],[[-4646,4180,2,-124,-82,6,2,64,-22,2,2,62,94,-2]],[[-2670,4846,-6,-4,-8,0,-10,12,-2,24,234,0,0,-28,-4,-8,-18,4,-74,-4,-6,6,-8,-6]],[[-2446,4878,230,0,2,-32,-94,-2,0,4,-6,4,-8,-8,-114,-2,-6,4]],[[18,-4046,-24,-12,-214,356,28,14,4,-8,-8,-14,4,-14,176,-296,12,-10,16,-6]],[[-428,-3158,-112,-2,-20,36,132,2]],[[-752,-2794,-22,38,90,-2,0,-34]],[[-480,-2212,6,-8,0,-22,-4,-10,-18,-14,-22,2,-18,12,-4,12,2,22,16,16,24,2]],[[-812,-1798,12,8,0,-42,54,0,0,-12,38,0,-54,-6,-46,12]],[[-622,-1576,-40,0,6,70,34,0]],[[-694,-1526,-18,-8,-82,20,96,4]],[[-372,-1366,-4,2,6,36,-4,36,98,-168,-40,-6,-58,2,-8,52,2,30,6,0]],[[-788,-1216,-12,10,36,42,28,-22,-4,-4,6,-4,-6,-6,6,-4,-12,-14,-12,2,-4,-4,-6,4,-4,-4,-12,10]],[[-144,-970,-138,-2,0,8,148,2,-2,4,20,4,-8,-10]],[[-1302,758,12,32,120,-44,8,-10,-38,-30,-2,14]],[[-960,974,-46,0,-14,10,-2,8,10,54,68,0]],[[-472,1426,-24,-100,-12,2,-4,-4,-178,46,14,54,50,-10,40,0,52,12,46,22,24,-6]],[[-632,1430,-6,18,20,-4,0,6,54,-10,0,-4,18,-4,0,4,30,10,14,20,8,-2,-4,-14,-30,-16,-42,-12,-46,-2,-32,2,-2,6]],[[-794,1478,26,-20,24,-12,52,-20,-14,-52,-184,48,-14,-2,-18,10,34,132,40,-12,22,-36]],[[-822,1550,0,-22,12,-18,12,-8,-2,-4,54,-10,-2,-4,18,-4,-2,-6,18,-6,-14,-12,14,-12,-2,-2,-36,14,-44,34,-46,62]],[[-1930,1524,-2,-4,-52,12,34,126,56,-14,-30,-120]],[[-1888,1682,-96,26,32,122,96,-24,-22,-94],[-1902,1710,12,10,12,52,-4,10,-14,12,-32,6,-14,-14,-12,-54,8,-12,26,-10]],[[-536,2686,32,-8,6,-28,22,-22,60,-14,14,60,18,2,14,18,190,-48,-34,-140,-26,-12,-22,-2,-176,44,-26,16,-94,22,-26,0,-26,34,0,12,40,150,20,-4,-6,-20,2,-24,18,-14,-2,-8,4,-2]],[[-1444,2684,14,56,46,-12,-14,-56]],[[-588,3820,-238,-2,-8,346,244,4]],[[-408,4642,34,-10,56,-36,-28,-284,0,-58,8,-40,36,-96,4,-28,-2,-28,-16,-74,-40,32,-44,2,-2,8,-8,0,0,64,-164,-2,0,80,84,2,-6,124,-80,4,-2,276,18,64]],[[-1774,4878,4,-170,-188,-6,10,-276,-182,0,-62,-10,-4,462]],[[-478,4842,-16,-166,-48,0,-6,8,12,42,2,70,14,82,62,0,-2,-38]],[[236,-4110,-58,-32,-74,148,30,18,22,6,28,-4,44,-38,40,-26]],[[260,-4016,-48,38,6,4,46,-34,70,-36,52,-14,86,-14,-10,-8,-76,12,-58,16]],[[160,-3900,-8,-4,-198,390,40,-76,18,-22]],[[326,-2634,-194,0,0,114,88,0,0,-22,76,0,26,-42]],[[510,-1298,-18,-168,-70,0,-4,-6,-108,0,-4,6,-74,0,8,174]],[[492,-942,6,0,2,72,-10,14,6,6,26,0,-4,-108,-30,1]],[[16,-880,-2,26,10,6,28,-2,8,-8,0,-30,-4,-4,-28,0,-6,-6,-12,12]],[[294,-586,-2,-8,-20,0,-6,-6,-10,-146,8,0,-6,-64,36,-2,-2,-6,-28,2,-4,-112,8,-2,0,-14,134,-6,2,4,6,-10,-160,4,6,140,-8,84,18,168,174,-34,-98,12,-6,-6]],[[-142,-656,10,34,-2,38,328,26,-12,-168,-38,0,-16,-46,-20,-34,-74,-38,-26,-8,-152,-10]],[[570,-670,-18,-2,-16,6,-6,24,4,34,72,-18,14,-30,2,-30,-2,-4,-14,-2,-8,6,-2,18,-12,-10]],[[478,310,-6,-36,-80,18]],[[74,1500,30,-14,130,-28,16,-8,-34,-140,-6,-4,-204,48,-2,4,36,140,6,6]],[[-154,4252,12,-4,10,-12,0,-52,-22,-218,60,-8,68,-22,74,-50,44,-52,14,-24,-42,-162,404,-38,18,-10,4,-16,-14,-280,72,-74,6,-32,-20,-152,-6,-10,-76,-8,-52,4,-106,26,26,134,6,8,6,44,-10,6,4,28,-18,30,-78,36,-154,90,-16,-34,-60,18,-56,6,-22,68,50,74,-50,48,-106,82,6,144,-116,30,46,190,0,44,-46,122,-8,36,2,6,16,2]],[[944,-4956,10,4,8,-2,70,-146,-28,0,-64,132]],[[942,-4422,-16,-10,-36,-2,-62,18,-28,22,0,14,12,6,126,-32,6,-6]],[[862,-4132,56,-8,68,8,6,6,14,2,6,-4,46,6,40,12,4,8,18,4,16,-12,12,-46,-10,-26,6,-2,-8,-12,-22,-6,-116,30,-22,0,-4,6,-88,22,-22,0]],[[790,-4122,0,-8,-314,48,46,-4,10,4]],[[1178,-2786,44,-10,32,-24,42,0,190,-160,42,-46,-184,-52,-22,80,-46,-12,-58,0,-10,-10,-30,6,-148,2,0,162,150,2]],[[1024,-1206,4,4,-10,64,-16,30,8,12,32,18,8,14,4,122,4,6,6,0,2,22,80,-38,26,-20,-12,-14,-70,52,-8,-8,-8,6,-8,-8,8,-8,-12,-2,-16,-270,-18,4]],[[1172,-1002,-6,8,14,14,72,-64,-4,-60,-46,-2,-16,10,4,4,28,0,16,-6,8,24,-14,28,4,8,-14,12,-34,12,-6,0,-2,-32,10,-4,-14,-20]],[[990,-952,42,-2,8,-8,-4,-96,-4,-8,-22,-12,-38,50,12,70]],[[624,-932,6,0,2,32,8,6,44,-6,-6,-60,-38,0,-12,6,-4,10]],[[674,-646,26,-8,-26,-42,-16,2,-2,10]],[[610,238,-4,-12,-62,14,10,22,66,-16,-2,-10]],[[836,808,16,62,44,-10,-16,-64]],[[642,1342,-16,-62,62,-16,-14,-60,-120,28,30,124]],[[650,1866,-16,-68,-90,20,16,68]],[[1232,2652,-12,-156,8,-46,34,-112,2,-34,-6,-20,-10,-4,-218,56,22,66,-96,36,-106,12,24,98,52,134]],[[2176,-4718,314,194,340,-556,-8,-20,-430,0]],[[1990,-4468,-232,-164,-24,-8,-56,92,34,26,232,128,30,2,26,-12,10,-30,-6,-18]],[[2188,-3864,-18,84,82,-130,-28,-20]],[[1860,-3964,-96,194,114,62,98,-196]],[[1644,-3572,-50,-18,-18,52,52,16]],[[2548,-3374,0,16,4,6,160,-232,88,-100,10,-16,-6,-14,-6,0,-16,8,-36,46,-52,94,-86,126]],[[1708,-3570,-60,208,96,30,60,-212]],[[2406,-3368,-68,128,12,4,96,-100,0,-8]],[[2488,-3296,-40,104,70,-108,-28,-14,-16,2]],[[2630,-3186,24,-38,-26,-14,-22,40]],[[2224,-3176,8,34,56,-40,0,-12]],[[2754,-3176,-36,20,-60,38,-52,42,-76,136,4,4,142,-160,94,-74]],[[1888,-2322,58,-52,262,-194,-4,-8,354,-248,-36,-58,268,-194,0,-40,4,-10,-14,-30,-46,34,-72,66,-268,312,-42,42,-108,90,-246,180,-144,136,-84,92,4,0]],[[2318,-2452,152,-112,-74,-112,-158,110]],[[2044,-2764,-68,42,-224,182,-24,78,-54,44,-36,38,16,40,262,-300]],[[1856,-2244,32,44,30,-20,-24,-36,146,-104,2,-8,-10,-16,-14,-10,-26,18,-8,-6,-74,62,-54,56]],[[2662,-2242,10,-14,0,-16,-72,52,38,58,-20,80,16,-20,14,-8,34,18,16,2,-10,-44,-2,-66,-14,-8]],[[1948,-2072,0,-8,-4,-6,-12,8,-42,-62,-24,-36,12,-8,-36,-48,-16,2,-20,22,-22,10,16,32,58,58,16,22,4,20,36,2]],[[1940,-2050,-62,2,0,36,8,6,82,-42,44,10,96,-50,34,10,-26,-70,76,-34,-34,-46,-58,42,-18,38,-22,26,-26,24]],[[2076,-1840,100,-2,96,-52,-24,-12,-42,26,-36,-4,-14,-20,-146,-42,-22,-20,-2,-20,8,-28,14,-6,-22,-4,-14,14,-34,-4,-62,36,0,12,28,-16,12,-2,16,40,0,58,-48,22,2,28,66,-4,10,10,32,2]],[[2344,-1920,-36,4,-34,18,16,30,4,32,92,-26,36,14,30,-6,-36,-90,-32,4]],[[2350,-1336,-72,36,16,16,366,-188,18,6,10,-6,-6,-10,32,-8,172,-116,12,-28,-2,-38,-10,-24,-58,34,8,16,-132,92,-44,-60,-26,20,62,92,-32,4,-82,42,-38,-86,-116,44,-130,72]],[[2238,-1230,-12,-20,26,-12,-46,-42,-170,104,-72,4,-6,-4,-8,-14,-22,10,2,18,24,0,50,12,116,-26,2,4,16,-8,14,22]],[[2526,76,14,-22,-26,6,-14,10,-4,-6,-42,18,-28,-12,-122,-332,-78,26,-10,18,46,196,-16,4,26,100,-138,38,-6,-10,-110,28,-10,-40,-236,62,4,12,34,-6,8,16,-8,18,34,130,666,-176,74,-110,-4,-8,-76,76,-6,0,-4,-14]],[[2440,1828,-122,-4,-2,142,128,2,2,-58]],[[1494,2054,28,130,234,-52,-22,-134]],[[1294,2266,-4,8,6,38,-46,164,0,14,262,-18,-26,-256]],[[2280,2688,4,32,48,-4,-2,-34]],[[2658,3142,134,-10,-2,-32,-32,-128,-40,-86,-26,-42,-236,18,26,272,152,-14,18,2]],[[3598,-5100,-4,48,26,-2,16,-26,4,-20]],[[3710,-4908,-8,-4,-18,66,-40,-12,6,-68,-50,-16,-12,72,-28,-10,-4,78,88,24,0,8,-82,-18,-4,16,-2,86,-8,0,0,-108,-100,-28,-20,84,82,22,-12,94,-96,-40,-28,100,-72,134,-62,-26,-44,82,120,20,-28,56,82,26,-74,110,-54,64,-218,-92,-14,6,-50,96,-6,28,-108,226,2,10,22,24,20,10,24,2,24,-6,20,-10,266,-254,90,-104,70,-108,388,-708,72,-124,-78,0,0,112,-24,60,-10,18,-4,-4],[3416,-4402,-38,78,-22,16,-14,-2,-10,-8,8,-26,2,-18,-6,-8,-12,-12,-70,-12,-2,-4,2,-8,10,-2,58,6,14,-2,14,-16,96,-190,10,-6,46,12,14,-4,12,-12,4,-40,4,-6,18,4,6,10,-4,14,-36,40,-20,48,-40,66,-34,70],[3198,-4076,0,16,-250,232,-24,16,-20,2,-30,-16,-2,-12,146,-286,12,-16,4,-4,8,2,90,48,22,-2]],[[3260,-4646,82,22,16,-52,-74,-20]],[[2948,-4182,-132,-58,-44,86,2,6,92,46,34,12]],[[3352,-3944,20,12,12,-6,-14,-58,-70,90,30,-10,0,-14,10,-12]],[[2854,-3736,-2,28,-8,24,-18,24,50,-44,-2,-8,6,-6,-24,-40,-4,-4,-4,4]],[[3158,-3700,10,-8,62,-24,-4,-90,-214,250,-56,74,-30,58,-54,70,-4,22,8,18,34,6,44,-4,258,-88,4,-16,-22,-78,-6,-4,-10,2,-2,-12,8,-2,2,-8,-32,-124,-2,-26],[3130,-3602,42,162,-10,14,-216,68,-40,8,-6,-14,52,-66,26,-52,112,-138,8,-10,22,6]],[[2742,-3286,34,-2,48,-78,54,-74,-10,-6]],[[2670,-3300,32,8,48,-68,-18,-18]],[[2830,-3344,-32,52,18,2,30,-4,4,-4,-18,-26]],[[2754,-3254,2,-10,-102,-16,-10,18,18,16,40,12,22,-2,22,-8]],[[3418,-2698,-8,56,30,4,8,-56]],[[3444,-2638,30,4,8,-54,-30,-6]],[[3338,-2434,14,44,186,34,30,-22,28,-190,-34,-26,-50,-16,-62,4,-32,14,-28,18,-24,28,-18,32,-10,36]],[[3744,-2274,36,-208,-90,-14,-36,206]],[[3332,-2340,-18,18,-38,204,8,8,60,4,64,-8,46,-20,42,-28,40,-52,20,-74,-10,-16]],[[3672,150,-10,-4,-8,-8,-12,2,-4,-6,4,-6,-60,-216,28,-12,6,-12,-20,-72,-4,-6,-250,80,42,174,42,148,12,2],[3362,-84,0,-10,10,-12,196,-60,14,-2,8,6,12,40,-2,8,-32,16,0,14,34,104,12,52,-2,8,-10,10,-36,-16,-6,2,-10,12,0,12,2,12,10,6,20,8,26,0,8,14,-4,8,-12,8,-78,26,-72,18,-12,-4,-60,-204]],[[3752,234,26,-8,36,2,14,-12,-22,-6,-28,-2,-44,16]],[[3834,218,-14,14,30,20,14,20,8,24,-2,32,18,-4,-4,-48,-12,-24]],[[3802,248,8,8,-6,2,20,36,8,32,10,-2,0,-12,8,2,-2,10,18,4,2,-32,-8,-22,-12,-20,-30,-20]],[[3766,282,-32,30,8,30,10,10,40,-10,-22,-38]],[[3442,526,6,-40,-12,-40,-38,-60,-8,-26,-94,30,-20,-8,-64,20,-12,10,0,20,30,54,20,14,42,90,10,4,94,-26,22,-12]],[[3406,608,-4,-28,-100,26,-16,-2,-24,-56,-12,2,-4,-12,-14,4,12,46,14,-4,18,52,16,4,12,-8]],[[3956,740,-64,-220,-94,28,62,218]],[[3868,970,8,-12,-44,-162,-8,-16,-46,-152,-4,-2,-108,12,-108,26,-26,14,-328,84,-8,8,-2,10,30,80,76,264,8,8,10,0,154,-40,208,-58]],[[3250,1846,-2,70,102,0,2,-68]],[[3266,2698,6,-186,-220,-4,-6,148,2,102,66,2,0,190,94,12,106,0,10,-6,8,-258]],[[3580,2600,-8,196,34,-2,0,186,160,0,2,-68,162,6,6,-316]],[[3942,-4414,32,0,14,-6,4,-10,-2,-60,-12,-20,-42,-14,-2,66]],[[4580,-4054,62,26,18,-44,-66,-28]],[[4884,-3980,0,4,-6,-2,-64,28,78,6,2,-14,96,-42,6,-6,-8,-2]],[[4758,-3956,16,2,70,-34,54,-20,-2,-2,-50,14,-88,34]],[[4118,-3980,-22,-2,-6,6,0,100,8,0,10,-46,26,-52]],[[4548,-3856,128,-48,10,20,114,-40,0,-10,-54,-2,-56,10,-226,84,-24,12,3,5]],[[4268,-3812,-42,-112,-26,76,-72,4,-18,8,10,42,10,30]],[[4008,-3712,76,-28,28,-18,-8,-24,-106,34]],[[4290,-3772,-50,12,-576,216,-78,36,-4,10,10,6,372,-136,364,-138,40,-24,-8,-8]],[[4066,-3600,-32,168,122,24,32,-170]],[[4160,-3370,-168,-34,-26,122,168,34]],[[3948,-2872,98,14,26,-168,-100,-14]],[[3884,-2746,50,32,68,16,10,-4,22,-60,12,-62,-34,-8,-22,0,-46,14,-42,36]],[[4954,-2606,32,-6,22,-142,-32,-6]],[[3926,-626,-6,-6,-22,-78,-70,20,40,138,34,146,32,10,44,-12,-2,-10,298,-80,10,-4,-8,-22,14,-6,-12,-32,54,-80,-10,-28,-8,-10,18,2,28,-8,-8,-18,22,-14,46,-12,0,-14,48,-10,-20,-136,58,-6,-6,-16,-272,32,-192,40,-60,168,-18,32]],[[4498,-98,-6,16,14,22,18,4,14,-10,8,-14,-4,-18,-22,-12]],[[4054,20,-12,10,-4,24,12,14,18,2,8,-2,12,-14,0,-16,-12,-16]],[[4312,84,2,2,-44,12,-6,8,-2,68,4,0,8,52,20,46,-6,2,44,60,108,-30,8,-16,0,-60,-4,0,-8,-48,-18,-48,4,-2,-44,-60]],[[4468,520,-12,8,-22,54,54,-12,10,-10,4,-12,-2,-14,-10,-12]],[[4064,708,-64,-218,-94,26,64,220]],[[4220,622,-10,2,-6,12,16,58,4,0,10,-36]],[[4262,738,-36,64,66,-78,32,-26,30,-16,64,-18,56,6,0,-6,26,-6,2,22,16,-72,-152,38,-56,36]],[[4138,878,-60,48,-260,76,-148,56,-188,50,162,-36,132,-18,72,-16,144,-46,74,-34,54,-34,34,-36,38,-50,62,-116,40,-46,40,-30,34,-16,146,-42,12,-12,26,-82,-12,8,-10,18,-12,4,4,30,-10,20,-8,10,-194,52,-34,22,-30,36,-54,114]],[[4476,1234,0,22,18,6,-20,20,16,406,10,-12,8,-152,-6,-138,2,-178]],[[4398,1792,-14,52,-12,116,14,-52,50,-130,-8,-22,24,4,6,10,2,12,-6,28,-14,8,-14,30,-30,100,-14,94,-2,96,8,70,30,148,34,2,0,-234,14,-446,-52,80]],[[4364,2360,8,0,0,-4,26,0,-30,-154,-8,-80,-4,48,-6,10,6,170]],[[4460,2594,-8,-204,-28,0]],[[3984,4230,-2,98,62,0,2,-98]],[[3978,4360,-2,74,70,0,2,-74]]],route:[6,-600,-11,-11,-11,-11,-9,-13,-8,-13,-6,-15,-3,-15,-2,-16,-1,-15,-3,-14,-4,-13,-9,-12,-9,-11,-8,-11,-5,-12,0,-13,3,-12,4,-14,0,-14,-1,-14,-3,-15,-1,-15,1,-16,3,-15,2,-14,-1,-13,-6,-8,-10,-6,-13,-5,-14,-6,-11,-8,-8,-10,-2,-11,3,-11,7,-10,9,-10,6,-11,4,-14,2,-16,1,-16,-1,-15,-2,-15,-5,-11,-10,-8,-13,-4,-15,-2,-16,0,-16,1,-16,2,-15,3,-15,5,-15,6,-13,8,-12,10,-11,11,-10,13,-8,13,-8,14,-7,15,-8,14,-7,14,-7,14,-7,15,-7,14,-8,14,-7,15,-7,14,-8,14,-8,14,-8,13,-8,14,-9,14,-8,13,-9,14,-8,14,-9,13,-8,14,-8,13,-9,14,-8,14,-9,13,-8,14,-8,14,-8,14,-8,14,-8,13,-8,14,-8,14,-8,14,-8,14,-8,14,-8,14,-8,14,-8,13,-8,14,-8,14,-8,14,-8,14,-8,14,-8,14,-8,14,-8,13,-8,14,-8,14,-8,14,-8,14,-8,14,-8,14,-8,14,-8,13,-8,14,-8,14,-8,14,-8,14,-8,14,-8,14,-8,14,-8,13,-8,14,-8,14,-8,14,-8,14,-8,14,-8,14,-8,13,-8,14,-8,14,-8,14,-8,14,-8,14,-8,14,-8,14,-8,13,-8,14,-8,14,-8,14,-8,14,-7,14,-8,14,-7,14,-7,15,-7,14,-7,14,-8,15,-7,14,-7,15,-7,14,-7,14,-7,15,-7,14,-7,15,-7,14,-7,14,-7,15,-7,14,-7,14,-7,15,-7,14,-8,14,-7,15,-7,14,-8,14,-7,14,-7,15,-7,14,-8,14,-7,15,-6,14,-5,15,-4,15,-4,16,-1,16,-1,15,1,16,3,16,4,15,6,15,7,14,8,14,9,13,10,12,11,11,12,8,14,6,15,2,15,-2,16,-3,15,-4,16,-4,15,-4,16,-4,15,-5,15,-4,16,-4,15,-5,16,-4,15,-4,15,-4,16,-5,15,-4,16,-4,15,-5,16,-4,15,-4,15,-5,16,-4,15,-4,15,-6,13,-6,10,-10,6,-12,1,-14,-1,-15,-4,-16,-3,-15,-4,-16,-3,-15,-3,-16,0,-15,2,-15,5,-15,6,-14,6,-15,7,-14,7,-15,6,-15,7,-14,7,-15,7,-14,6,-15,6,-14,5,-14,1,-12,-4,-10,-9,-8,-14,-6,-14,-6,-15,-5,-15,-5,-15,-6,-15,-5,-16,-5,-15,-6,-15,-5,-15,-5,-15,-6,-15,-5,-15,-6,-15,-5,-15,-5,-15,-6,-15,-5,-15,-6,-16,-5,-15,-6,-15,-5,-14,-4,-14,-3,-13,2,-11,7,-9,11,-9,13,-9,14,-8,13,-9,14,-9,13,-8,13,-9,13,-10,10,-11,5,-12,-1,-13,-5,-14,-7,-14,-8,-14,-8,-14,-8,-14,-8,-14,-7,-14,-8,-14,-8,-14,-8,-14,-8,-14,-7,-14,-8,-14,-8,-14,-8,-14,-8,-14,-8,-14,-7,-14,-8,-13,-8,-14,-8,-14,-8,-14,-8,-14,-7,-14,-8,-14,-7,-14,-7,-13,-6,-14,-6,-14,-7,-14,-8,-14,-7,-14,-6,-15,-5,-15,-4,-15,-4,-14,-6,-13,-8,-11,-10,-11,-12,-10,-13,-10,-12,-10,-12,-11,-12,-11,-11,-12,-10,-13,-10,-12,-10,-12,-10,-11,-11,-12,-12,-11,-11,-12,-11,-12,-10,-13,-10,-13,-9,-12,-10,-13,-10,-13,-10,-12,-9,-13,-10,-13,-10,-12,-10,-11,-11,-10,-12,-9,-13,-9,-14,-9,-13,-9,-12,-11,-11,-12,-11,-12,-10,-12,-11,-9,-12,-7,-13,-5,-14,-6,-14,-8,-13,-10,-11,-12,-10,-13,-9,-13,-9,-13,-9,-14,-9,-13,-9,-13,-9,-13,-9,-14,-7,-14,-6,-15,-3,-16,-2,-14,-3,-13,-6,-10,-9,-8,-13,-8,-13,-9,-13,-11,-12,-11,-11,-12,-11,-13,-8,-14,-6,-14,-2,-14,1,-14,4,-13,4,-12,0,-9,-5,-4,-10,0,-13,1,-14,-1,-13,-6,-12,-11,-9,-13,-7,-15,-7,-14,-6,-14,-7,-13,-9,-10,-10,-8,-12,-7,-15,-6,-14,-4,-15,-3,-15,0,-15,1,-15,-1,-15,-2,-15,-4,-15,-6,-15,-5,-15,-6,-15,-6,-15,-5,-15,-6,-15,-6,-15,-5,-15,-6,-15,-6,-15,-5,-15,-6,-15,-6,-15,-5,-15,-7,-14,-7,-14,-9,-13,-9,-12,-7,-14,-5,-14,-4,-15,-2,-15,-4,-15,-5,-15,-6,-15,-6,-14,-6,-15,-7,-15,-7,-13,-8,-12,-11,-9,-13,-4,-14,-3,-13,-3,-11,-6,-11,-7,-12,-4,-14,0,-14,4,-15,4,-15,4,-14,4,-15,4,-14,6,-15,6,-14,7,-15,7,-14,7,-15,6,-14,7,-15,7,-14,7,-14,7,-12,8,-7,9,-1,10,5,13,6,13,7,15,7,14,6,15,6,15,6,14,6,15,6,15,6,15,6,15,6,15,6,15,6,14,6,15,6,15,6,15,6,15,6,15,6,15,6,14,6,15,6,15,6,15,6,15,6,15,6,15,6,14,6,15,6,15,6,15,6,15,5,15,6,15,6,14,6,15,6,15,6,15,6,15,6,15,6,15,6,15,6,14,6,15,6,15,6,15,6,15,6,15,6,15,6,14,6,15,6,15,6,15,7,14,8,14,8,13,10,13,9,13,10,13,10,12,10,13,10,12,11,11,12,11,13,9,13,10,13,9,13,9,13,10,13,9,13,9,13,9,13,10,13,9,13,9,14,9,13,10,13,9,13,9,13,9,13,10,13,9,13,9,13,10,13,9,13,9,13,9,13,10,13,9,13,9,14,9,13,9,13,8,14,9,12,9,13,10,13,10,13,9,13,9,13,8,14,9,13,9,14,9,13,8,13,9,14,9,13,9,14,8,13,9,14,9,13,9,13,8,14,9,13,9,14,9,13,8,13,9,14,9,13,9,14,8,13,9,13,9,14,9,12,9,9,11,4,11,-1,13,-6,13,-6,12,-3,12,2,11,9,10,11,9,14,9,13,8,14,9,13,8,14,9,13,9,13,9,12,11,11,11,11,11,11,11,11,10,12,6,11,3,12,3,13,4,12,8,12,9,13,10,12,11,12,10,13,10,12,10,12,10,13,11,12,10,12,10,13,10,12,11,12,10,13,10,12,10,12,10,12,11,12,10,11,12,10,12,9,14,8,13,7,14,7,15,6,14,5,15,6,16,5,15,4,15,5,15,5,15,5,12,7,8,11,3,13,-3,14,-4,15,-5,15,-6,15,-5,15,-6,16,-5,15,-5,14,-6,15,-6,14,-7,15,-7,14,-6,15,-6,15,-5,15,-3,15,-3,16,-3,15,-4,16,-4,15,-5,15,-4,16,-4,15,-5,16,-4,15,-4,15,-5,16,-4,15,-4,16,-5,15,-4,16,-4,15,-4,15,-5,16,-4,15,-4,16,-4,15,-4,16,-5,15,-4,15,-5,15,-5,15,-4,15,-3,14,-2,15,-2,15,-2,15,-4,16,-4,15,-4,16,-4,15,-4,16,-4,15,-4,15,-3,13,0,11,4,8,7,9,8,10,4,14,0,14,-2,16,-3,15,-4,16,-4,16,-4,15,-3,16,-4,15,-4,16,-4,15,-3,15,-3,14,-1,11,4,9,8,6,12,7,12,8,8,11,5,11,4,11,4,11,3,13,0,15,-3,15,-5,15,-4,15,-5,15,-5,16,-5,15,-5,15,-4,15,-5,15,-6,15,-6,15,-6,14,-5,15,-3,14,0,12,3,7,8,0,10,-4,12,-6,14,-5,14,-2,15,1,15,3,16,5,15,4,15,4,16,5,15,4,16,5,15,4,15,5,15,5,14,7,10,11,5,12,1,15,-2,15,-4,16,-4,15,-4,16,-4,15,-4,16,-4,15,-4,16,-4,15,-4,16,-4,15,-5,14,-5,11,-7,7,-10,3,-13,2,-14,1,-15,-1,-15,-3,-15,-4,-15,-5,-15,-5,-16,-5,-15,-5,-15,-4,-15,-5,-16,-5,-15,-5,-15,-5,-15,-5,-15,-5,-16,-4,-15,-4,-16,-4,-15,-3,-16,-3,-16,-3,-15,-3,-16,-1,-16,-2,-16,-1,-16,-2,-16,-1,-16,-1,-16,-1,-16,-2,-16,-1,-16,-1,-16,-2,-16,-1,-15,-1,-16,-1,-16,-2,-16,-1,-16,-1,-16,-2,-16,-1,-16,-1,-16,-1,-16,-2,-16,-1,-16,-1,-16,-2,-16,-1,-16,-1,-16,-1,-16,-2,-16,-1,-16,-1,-16,-2,-16,-1,-16,-1,-16,-1,-16,-2,-16,-1,-16,-1,-15,-2,-16,-1,-16,-1,-16,-1,-16,-2,-16,-1,-16,-1,-16,-2,-16,-1,-16,-1,-16,-1,-16,-2,-16,-1,-16,-1,-16,-2,-16,-1,-16,-1,-16,-2,-16,-2,-14,-5,-13,-8,-9,-12,-4,-14,-3,-16,-1,-16,-1,-16,-2,-15,-3,-16,-4,-15,-4,-16,-3,-15,-3,-16,-3,-15,-2,-16,-3],cross:[[77,141],[806,857]],len:6720.13688447507};var li=i=>{let t=[],e=0,n=0;for(let s=0;s<i.length;s+=2)e+=i[s],n+=i[s+1],t.push([e/2,n/2]);return t},e1=(i,t=0,e=1)=>Math.max(t,Math.min(e,i)),wn=i=>(i=e1(i),i*i*i*(i*(i*6-15)+10)),ge=(i,t,e)=>i+(t-i)*e,Ea=Math.PI/180;function Mf(i,t){let e=new wr({canvas:i,antialias:!0,powerPreference:"high-performance"}),n=new Ar,s=new Ce(38,1,2,2e4);s.up.set(0,0,1),i.addEventListener("webglcontextrestored",()=>setTimeout(t,50)),n.background=new Wt("#05050a"),n.fog=new Er("#0b0910",1,2);let r=new ue(new Br(9e3,32,24),new Le({side:we,depthTest:!1,depthWrite:!1,fog:!1,vertexShader:"varying float h;void main(){h=normalize(position).z;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying float h;void main(){vec3 c=mix(vec3(.030,.022,.040),vec3(.10,.036,.030),exp(-max(h,0.)*26.));c=mix(c,vec3(.004,.005,.014),smoothstep(0.,.32,h));gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`}));r.renderOrder=-30,r.frustumCulled=!1,n.add(r);let o=li(bn.route),a=o.length-1,c=[{a:[-120,-560],b:[-600,330],h:22,w:60},{a:[95,-420],b:[172,330],h:13,w:45}].map(z=>{let q=z.b[0]-z.a[0],X=z.b[1]-z.a[1],L=Math.hypot(q,X);return{...z,x:q/L,y:X/L,l:L}}),l=(z,q,X)=>X*wn(z/(q*.36))*wn((q-z)/(q*.36)),h=(z,q=0)=>{for(let X of c){let L=z[0]-X.a[0],k=z[1]-X.a[1],b=L*X.x+k*X.y;if(b>0&&b<X.l&&Math.abs(L*X.y-k*X.x)<X.w+q)return l(b,X.l,X.h)}return 0},u=[0];for(let z=1;z<=a;z++)u.push(u[z-1]+Math.hypot(o[z][0]-o[z-1][0],o[z][1]-o[z-1][1]));let d=u[a],p=o.map((z,q)=>{let X=0;return bn.cross.forEach(([L,k],b)=>{let at=b?2:12,K=b?1:12;if(q>=L-(b?20:at)&&q<=k+K){let J=u[q]-u[L-(b?20:at)],ct=u[Math.min(a,k+K)]-u[L-(b?20:at)];X=Math.max(X,Math.min(h(z,20)||0,J*.16,Math.max(0,ct-J)*(b?.6:.16)))}}),X});{let q=X=>{let L=X.slice(0,-1);X.splice(0,X.length,...L.slice(450),...L.slice(0,451))};q(o),q(p);for(let X=1;X<=a;X++)u[X]=u[X-1]+Math.hypot(o[X][0]-o[X-1][0],o[X][1]-o[X-1][1])}let g=z=>{let q=e1(z)*d,X=1,L=a;for(;X<L;){let b=X+L>>1;u[b]<q?X=b+1:L=b}let k=(q-u[X-1])/(u[X]-u[X-1]||1);return[ge(o[X-1][0],o[X][0],k),ge(o[X-1][1],o[X][1],k),ge(p[X-1],p[X],k),X-1+k]},x=(z,q,X)=>{let L=new ue(ws(z),new ni({color:q,depthTest:!1,depthWrite:!1,side:Ve}));return L.renderOrder=X,L.frustumCulled=!1,n.add(L),L},m=z=>new gt(z[0],z[1]);{let z=new ki(3e4,3e4);x([z],"#0d0e11",-20)}let f=z=>{let q=new ii(li(z[0]).map(m));for(let L of z.slice(1))q.holes.push(new Hi(li(L).map(m)));let X=new Or(q);return X.deleteAttribute("uv"),X.deleteAttribute("normal"),X};x(bn.parks.map(f),"#141b17",-19),x(bn.water.map(f),"#050d18",-18);{let z=[];for(let L of bn.water)for(let k of L){let b=li(k);for(let at=0;at<b.length;at++){let K=b[at],J=b[(at+1)%b.length];Math.abs(K[0])<4e3&&Math.hypot(K[0]-J[0],K[1]-J[1])<500&&z.push(K[0],K[1],.2,J[0],J[1],.2)}}let q=new he;q.setAttribute("position",new ee(z,3));let X=new Ir(q,new _s({color:"#2c3342",depthTest:!1}));X.renderOrder=-17,X.frustumCulled=!1,n.add(X)}let A=(z,q,X)=>{let L=[],k=[];z.forEach((at,K)=>{let J=z[Math.max(0,K-1)],ct=z[Math.min(z.length-1,K+1)],Tt=ct[0]-J[0],dt=ct[1]-J[1],S=Math.hypot(Tt,dt)||1,_=-dt/S*q/2,D=Tt/S*q/2,j=X?X(at):0;if(L.push(at[0]+_,at[1]+D,j,at[0]-_,at[1]-D,j),K){let O=K*2;k.push(O-2,O-1,O,O-1,O+1,O)}});let b=new he;return b.setAttribute("position",new ee(L,3)),b.setIndex(k),b},w=z=>{let q=[z[0]];for(let X=1;X<z.length;X++){let L=z[X-1],k=z[X],b=Math.max(1,Math.ceil(Math.hypot(L[0]-k[0],L[1]-k[1])/15));for(let at=1;at<=b;at++)q.push([ge(L[0],k[0],at/b),ge(L[1],k[1],at/b)])}return q},y=bn.roads.map(([z,q])=>[z,li(q)]),B=[0,7,10,13,15],R=["","#24252a","#2f3036","#3d3f46","#474952"];for(let z of[1,2,3,4])x(y.filter(q=>q[0]==z).map(q=>A(q[1],B[z])),R[z],-16+z);x(y.filter(z=>z[0]>1).map(z=>A(z[1],.5)),"#6a6c75",-10),n.add(new Hr("#cfd6ff",.75));let I=new Ss("#fff",2.3);I.position.set(-3,-2,3),n.add(I);let F=new Ss("#ff8a4a",.5);F.position.set(3,2,.6),n.add(F);let E={value:1},M={value:new T},C={value:new T},et={value:0};{let z=[];for(let[L,k]of bn.build){let b=li(k),at=o.reduce((dt,S,_)=>_%6?dt:Math.min(dt,Math.hypot(S[0]-b[0][0],S[1]-b[0][1])),1e9),K=Math.min(1,Math.hypot(b[0][0],b[0][1])/2200),J=new Fr(new ii(b.map(m)),{depth:L,bevelEnabled:!1});J.deleteAttribute("uv");let ct=J.attributes.position.count,Tt=new Float32Array(ct*2);for(let dt=0;dt<ct;dt++)Tt[dt*2]=L,Tt[dt*2+1]=K;J.setAttribute("bi",new _e(Tt,2)),z.push(J)}let q=new Gi({color:"#454750"});q.onBeforeCompile=L=>{L.uniforms.up=E,L.uniforms.ca=M,L.uniforms.ru=C,L.uniforms.cut=et,L.vertexShader=`attribute vec2 bi;uniform float up;varying vec3 wp;varying vec3 wn;varying float bh;
`+L.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
wp=position;wn=normal;bh=bi.x;float e_=clamp((up*1.6-bi.y)/.6,0.,1.);transformed.z*=1.-pow(1.-e_,3.);`),L.fragmentShader=`uniform vec3 ca,ru;uniform float cut;varying vec3 wp;varying vec3 wn;varying float bh;
`+L.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
{vec3 ab=ru-ca;float t=clamp(dot(wp-ca,ab)/dot(ab,ab),0.,.96);float q=distance(wp,ca+ab*t);float o=smoothstep(.10,.24,q/cut);if(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))>=o)discard;}
diffuseColor.rgb*=.5+.5*clamp(wp.z/max(bh,18.),0.,1.);diffuseColor.rgb*=1.+.5*smoothstep(40.,150.,bh);`).replace("#include <opaque_fragment>",`if(abs(wn.z)<.5&&bh>9.){float u=abs(wn.x)>abs(wn.y)?wp.y:wp.x;vec2 g=vec2(u/3.4,wp.z/3.7),f=fract(g),c=floor(g),fw=fwidth(g);float aa=1.-smoothstep(.22,.6,max(fw.x,fw.y));
float pane=smoothstep(.12,.2,f.x)*(1.-smoothstep(.8,.88,f.x))*smoothstep(.2,.28,f.y)*(1.-smoothstep(.78,.86,f.y));float h=fract(sin(dot(c,vec2(12.98,78.23))+floor(bh)*3.1)*43758.5);
outgoingLight*=1.-.45*pane*aa;outgoingLight+=vec3(1.,.72,.42)*pane*aa*step(.86,h)*(.28+.5*fract(h*37.))*step(3.,wp.z);}
#include <opaque_fragment>`)};let X=new ue(ws(z),q);X.frustumCulled=!1,n.add(X)}let W=(z,q,X,L,k,b,at=0,K=0)=>{let J=new kn(L,k,b);return K&&J.rotateX(K),J.rotateZ(at),J.translate(z,q,X),J.deleteAttribute("uv"),J};{let z=[],q=[],X=[];for(let[O,V,ft]of bn.spans){let rt=w(li(ft)),ot=O?B[O]:4,Ct=rt.some(ht=>h(ht)>3),nt=Ct?h:()=>O==4?9:5;if(!(!Ct&&(!O||rt.length<4))){z.push(A(rt,ot,ht=>nt(ht)+.1));for(let ht of[-1,1]){let Lt=rt.map((Ft,Xt)=>{let P=rt[Math.max(0,Xt-1)],_t=rt[Math.min(rt.length-1,Xt+1)],$=_t[0]-P[0],it=_t[1]-P[1],St=Math.hypot($,it)||1;return[Ft[0]-it/St*ot/2*ht,Ft[1]+$/St*ot/2*ht]}),Nt=[],Mt=[];Lt.forEach((Ft,Xt)=>{let P=nt(rt[Xt]);if(Nt.push(Ft[0],Ft[1],P+1,Ft[0],Ft[1],P-1.6),Xt){let _t=Xt*2;Mt.push(_t-2,_t-1,_t,_t-1,_t+1,_t)}});let zt=new he;zt.setAttribute("position",new ee(Nt,3)),zt.setIndex(Mt),X.push(zt)}for(let ht=3;ht<rt.length-1;ht+=4){let Lt=nt(rt[ht])-1.6;Lt>2&&O&&q.push(W(rt[ht][0],rt[ht][1],Lt/2,Math.min(5,ot*.4),Math.min(5,ot*.4),Lt))}}}let L=(O,V,ft)=>{let rt=new ue(ws(O),ft?new ni({color:V,side:Ve}):new Gi({color:V}));rt.frustumCulled=!1,n.add(rt)};L(z,"#3a3c44",1),L(X,"#70737e",1),L(q,"#4a4c55");let k=c[1],b=[],at=Math.atan2(k.y,k.x),K=(O,V)=>[k.a[0]+k.x*O-k.y*V,k.a[1]+k.y*O+k.x*V],J=9.5,ct=-6,Tt=k.l*.56,dt=[Tt-56,Tt+56],S=(O,V,ft)=>{let rt=new T(...O),ot=new T(...V),Ct=ot.clone().sub(rt),nt=new kn(ft,ft,Ct.length());nt.deleteAttribute("uv"),nt.applyQuaternion(new en().setFromUnitVectors(new T(0,0,1),Ct.clone().normalize()));let ht=rt.add(ot).multiplyScalar(.5);return nt.translate(ht.x,ht.y,ht.z),nt},_=O=>l(O,k.l,k.h),D=(O,V,ft)=>[...K(O,V+ct),ft];for(let O of dt)for(let V of[-J,J]){for(let ft of[-4,4])b.push(S(D(O+ft,V,0),D(O+ft,V,62),1.3));for(let ft=_(O);ft<60;ft+=8)b.push(S(D(O-4,V,ft),D(O+4,V,ft+8>62?62:ft+8),.6)),b.push(S(D(O+4,V,ft),D(O-4,V,ft+8>62?62:ft+8),.6))}for(let O of dt){for(let V of[-4,4]){for(let ft of[_(O)+9,36,50,61])b.push(S(D(O+V,-J,ft),D(O+V,J,ft),1.1));b.push(S(D(O+V,-J,50),D(O+V,J,61),.6),S(D(O+V,J,50),D(O+V,-J,61),.6))}b.push(W(...K(O,ct),64,11,2*J+2,2.4,at))}for(let[O,V]of[[dt[0]-112,dt[0]-4],[dt[0]+4,dt[1]-4],[dt[1]+4,dt[1]+112]]){let ft=Math.round((V-O)/11);for(let rt of[-J,J])for(let ot=0;ot<ft;ot++){let Ct=ge(O,V,ot/ft),nt=ge(O,V,(ot+1)/ft),ht=(Ct+nt)/2,Lt=_(Ct),Nt=_(nt),Mt=9*Math.min(1,.45+Math.sin((ht-O)/(V-O)*Math.PI));if(b.push(S(D(Ct,rt,Lt),D(ht,rt,_(ht)+Mt),.7),S(D(ht,rt,_(ht)+Mt),D(nt,rt,Nt),.7),S(D(Ct,rt,Lt),D(nt,rt,Nt),.9)),ot){let zt=ge(O,V,(ot-.5)/ft),Ft=9*Math.min(1,.45+Math.sin((zt-O)/(V-O)*Math.PI));b.push(S(D(zt,rt,_(zt)+Ft),D(ht,rt,_(ht)+Mt),.9)),rt<0&&b.push(S(D(ht,-J,_(ht)+Mt),D(ht,J,_(ht)+Mt),.5))}}}let j=new ue(ws(b),new Gi({color:"#3f86c9",emissive:"#0e2a45"}));j.frustumCulled=!1,n.add(j)}let Q=o.flatMap((z,q)=>[z[0],z[1],p[q]+3]),st=(z,q,X,L,k)=>{let b=new Zi;b.setPositions(Q);let at=new Hn({color:q,linewidth:z,transparent:!0,opacity:X,depthTest:L,depthWrite:!1,fog:!1,worldUnits:!0}),K=new t1(b,at);return K.renderOrder=k,K.frustumCulled=!1,n.add(K),{g:b,m:at,w:z}},Y=[st(3.4,"#FF6B2C",.16,!0,5),st(1.5,"#000",.7,!0,6),st(1,"#8a3f1c",.95,!0,7),st(1,"#FF6B2C",.38,!1,8),st(1,"#FF6B2C",1,!0,9)],ut=(z,q,X)=>{let L=document.createElement("canvas");L.width=L.height=128;let k=L.getContext("2d"),b=k.createRadialGradient(64,64,0,64,64,64);z.forEach(([J,ct])=>b.addColorStop(J,ct)),k.fillStyle=b,k.fillRect(0,0,128,128);let at=new Pr(L);at.colorSpace=Pe;let K=new Tr(new gs({map:at,depthTest:!1,fog:!1,blending:q?lr:Fn}));return K.renderOrder=X,n.add(K),K},Z=ut([[0,"rgba(255,120,50,.75)"],[.35,"rgba(255,107,44,.28)"],[1,"rgba(255,107,44,0)"]],1,19),vt=ut([[0,"#fff"],[.42,"#fff"],[.46,"#FF6B2C"],[.7,"#FF6B2C"],[.76,"rgba(255,107,44,0)"],[1,"rgba(255,107,44,0)"]],0,20),yt=[];{let z=0;for(let q=0;q<=400;q++){let X=g(q/400-.012),L=g(q/400+.03),k=Math.atan2(L[0]-X[0],L[1]-X[1])/Ea;if(q)for(;k-z>180;)k-=360;if(q)for(;k-z<-180;)k+=360;yt.push(z=k)}for(let q=0;q<14;q++)for(let X=1;X<400;X++)yt[X]=(yt[X-1]+2*yt[X]+yt[X+1])/4}let At=z=>{let q=e1(z)*400,X=Math.min(399,q|0);return ge(yt[X],yt[X+1],q-X)},Ot=[[0,0],[.13,.02],[.21,.2],[.34,.375],[.375,.3855],[.49,.4833],[.545,.5457],[.69,.6671],[.87,.995],[.9,1],[1,1]],Yt=z=>{for(let q=1;q<Ot.length;q++)if(z<=Ot[q][0]){let X=Ot[q-1],L=Ot[q];return ge(X[1],L[1],(z-X[0])/(L[0]-X[0]))}return 1},tt=[[.13,330,70,26,10],[.2,300,70,12,10],[.27,190,77,-10,14],[.34,170,76,-34,14],[.43,210,77,24,20],[.52,380,70,20,10],[.58,150,77,18,8],[.67,170,76,-24,8],[.76,420,66,-30,0],[.87,520,62,30,0]],pt=z=>{let q=1;for(;q<tt.length-1&&z>tt[q][0];)q++;let X=tt[q-1],L=tt[q],k=wn((z-X[0])/(L[0]-X[0]));return X.map((b,at)=>at==1?Math.exp(ge(Math.log(b),Math.log(L[at]),k)):ge(b,L[at],k))},bt=0,lt=0,Ut=()=>{let z=i.clientWidth,q=i.clientHeight;if(!(z==bt&&q==lt)){bt=z,lt=q,e.setPixelRatio(Math.min(devicePixelRatio,bt<700?2:1.6)),e.setSize(bt,lt,!1),s.aspect=bt/lt;for(let X of Y)X.m.resolution.set(bt,lt)}};return z=>{Ut();let q=lt>bt,X=Yt(z),L=g(X),k=pt(z),b=At(X)+k[3],at={x:-560,y:-90,z:0,D:q?6900:4700,P:52,h:-14},K={x:-620,y:-150,z:0,D:q?6600:4300,P:38,h:At(1)+0},J={x:L[0],y:L[1],z:L[2]+k[4],D:k[1]*(q?1.25:1),P:k[2],h:b},ct=(ot,Ct,nt)=>({x:ge(ot.x,Ct.x,nt),y:ge(ot.y,Ct.y,nt),z:ge(ot.z,Ct.z,nt),D:Math.exp(ge(Math.log(ot.D),Math.log(Ct.D),nt)),P:ge(ot.P,Ct.P,nt),h:ge(ot.h,Ct.h,nt)}),Tt=(ot,Ct)=>{for(;ot-Ct>180;)ot-=360;for(;ot-Ct<-180;)ot+=360;return ot};z<.17&&(at.h=Tt(-14+z*60,b),J=ct(at,J,wn((z-.05)/.12))),z>.84&&(K.h=Tt(-8,b)+(z-.84)*40,J=ct(J,K,wn((z-.84)/.1)));let dt=J.P*Ea,S=J.h*Ea,_=Math.cos(dt)*J.D+J.z;s.position.set(J.x-Math.sin(S)*Math.sin(dt)*J.D,J.y-Math.cos(S)*Math.sin(dt)*J.D,_),s.lookAt(J.x,J.y,J.z),r.position.copy(s.position),s.near=Math.max(1.5,J.D*.02),s.far=J.D*6+12e3;let D=q?0:-.12*wn(1-Math.abs(0)),j=q?.12:0;s.setViewOffset(bt,lt,D*bt,j*lt,bt,lt),s.updateProjectionMatrix(),n.fog.near=Math.max(300,J.D*1.05),n.fog.far=Math.max(3400,J.D*2.6),Y[0].m.opacity=.16*wn((J.D-500)/2200),Y[3].m.opacity=.1+.6*wn((J.D-500)/2200),E.value=wn((z+.02)/.09);let O=e1(5+900/J.D,5,q?8:11);for(let ot of Y)ot.m.linewidth=(ot.w==1?O:O*ot.w+(ot.w<2?1:0))*.689*J.D/lt;M.value.copy(s.position),C.value.set(L[0],L[1],L[2]+4),et.value=z<.1||z>.9?.001:J.D;let V=Math.max(1,Math.ceil(L[3])),ft=z<.06?0:1;Y[3].g.instanceCount=Y[4].g.instanceCount=Y[0].g.instanceCount=z<.05?a:V;let rt=J.D*(q?.02:.017);for(let[ot,Ct]of[[vt,1],[Z,4.2]])ot.position.set(L[0],L[1],L[2]+2.5),ot.scale.setScalar(rt*Ct*1.5),ot.visible=z>.05&&z<.93;return e.render(n,s),X}}return Uc(Sf);})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
