(()=>{var lc=0,il=1,fc=2;var Zr=1,cc=2,wn=3,Fn=0,Tt=1,zt=2,On=0,yi=1,rl=2,sl=3,al=4,uc=5,ni=100,dc=101,hc=102,pc=103,mc=104,xc=200,gc=201,_c=202,vc=203,Gs=204,Ws=205,yc=206,Sc=207,Mc=208,bc=209,wc=210,Ac=211,Tc=212,Ec=213,Cc=214,ha=0,pa=1,ma=2,Si=3,xa=4,ga=5,_a=6,va=7,ya=0,Rc=1,Pc=2,kn=0,Ic=1,Lc=2,Dc=3,Uc=4,Fc=5,Nc=6,Bc=7;var ol=300,wi=301,Ai=302,Sa=303,Ma=304,Jr=306,qs=1e3,ti=1001,Xs=1002,rn=1003,Oc=1004;var Kr=1005;var hn=1006,ba=1007;var oi=1008;var xn=1009,ll=1010,fl=1011,ir=1012,wa=1013,li=1014,An=1015,rr=1016,Aa=1017,Ta=1018,sr=1020,cl=35902,ul=35899,dl=1021,hl=1022,sn=1023,Ki=1026,ar=1027,pl=1028,Ea=1029,ml=1030,Ca=1031;var Ra=1033,$r=33776,Qr=33777,jr=33778,es=33779,Pa=35840,Ia=35841,La=35842,Da=35843,Ua=36196,Fa=37492,Na=37496,Ba=37808,Oa=37809,ka=37810,za=37811,Va=37812,Ha=37813,Ga=37814,Wa=37815,qa=37816,Xa=37817,Ya=37818,Za=37819,Ja=37820,Ka=37821,$a=36492,Qa=36494,ja=36495,eo=36283,to=36284,no=36285,io=36286;var Ar=2300,Ys=2301,Hs=2302,Jo=2400,Ko=2401,$o=2402;var kc=3200,zc=3201;var xl=0,Vc=1,zn="",qt="srgb",Mi="srgb-linear",Tr="linear",je="srgb";var vi=7680;var Qo=519,Hc=512,Gc=513,Wc=514,gl=515,qc=516,Xc=517,Yc=518,Zc=519,jo=35044;var _l="300 es",dn=2e3,Er=2001;var Nn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},Ct=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ao=Math.PI/180,Zs=180/Math.PI;function ts(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ct[i&255]+Ct[i>>8&255]+Ct[i>>16&255]+Ct[i>>24&255]+"-"+Ct[e&255]+Ct[e>>8&255]+"-"+Ct[e>>16&15|64]+Ct[e>>24&255]+"-"+Ct[t&63|128]+Ct[t>>8&255]+"-"+Ct[t>>16&255]+Ct[t>>24&255]+Ct[n&255]+Ct[n>>8&255]+Ct[n>>16&255]+Ct[n>>24&255]).toLowerCase()}function We(i,e,t){return Math.max(e,Math.min(t,i))}function ld(i,e){return(i%e+e)%e}function To(i,e,t){return(1-t)*i+t*e}function yr(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ot(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ke=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(We(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(We(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Bn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let f=n[r+0],l=n[r+1],c=n[r+2],u=n[r+3],d=s[a+0],p=s[a+1],x=s[a+2],_=s[a+3];if(o===0){e[t+0]=f,e[t+1]=l,e[t+2]=c,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=p,e[t+2]=x,e[t+3]=_;return}if(u!==_||f!==d||l!==p||c!==x){let m=1-o,h=f*d+l*p+c*x+u*_,A=h>=0?1:-1,w=1-h*h;if(w>Number.EPSILON){let R=Math.sqrt(w),E=Math.atan2(R,h*A);m=Math.sin(m*E)/R,o=Math.sin(o*E)/R}let M=o*A;if(f=f*m+d*M,l=l*m+p*M,c=c*m+x*M,u=u*m+_*M,m===1-o){let R=1/Math.sqrt(f*f+l*l+c*c+u*u);f*=R,l*=R,c*=R,u*=R}}e[t]=f,e[t+1]=l,e[t+2]=c,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,s,a){let o=n[r],f=n[r+1],l=n[r+2],c=n[r+3],u=s[a],d=s[a+1],p=s[a+2],x=s[a+3];return e[t]=o*x+c*u+f*p-l*d,e[t+1]=f*x+c*d+l*u-o*p,e[t+2]=l*x+c*p+o*d-f*u,e[t+3]=c*x-o*u-f*d-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,f=Math.sin,l=o(n/2),c=o(r/2),u=o(s/2),d=f(n/2),p=f(r/2),x=f(s/2);switch(a){case"XYZ":this._x=d*c*u+l*p*x,this._y=l*p*u-d*c*x,this._z=l*c*x+d*p*u,this._w=l*c*u-d*p*x;break;case"YXZ":this._x=d*c*u+l*p*x,this._y=l*p*u-d*c*x,this._z=l*c*x-d*p*u,this._w=l*c*u+d*p*x;break;case"ZXY":this._x=d*c*u-l*p*x,this._y=l*p*u+d*c*x,this._z=l*c*x+d*p*u,this._w=l*c*u-d*p*x;break;case"ZYX":this._x=d*c*u-l*p*x,this._y=l*p*u+d*c*x,this._z=l*c*x-d*p*u,this._w=l*c*u+d*p*x;break;case"YZX":this._x=d*c*u+l*p*x,this._y=l*p*u+d*c*x,this._z=l*c*x-d*p*u,this._w=l*c*u-d*p*x;break;case"XZY":this._x=d*c*u-l*p*x,this._y=l*p*u-d*c*x,this._z=l*c*x+d*p*u,this._w=l*c*u+d*p*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],f=t[9],l=t[2],c=t[6],u=t[10],d=n+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(c-f)*p,this._y=(s-l)*p,this._z=(a-r)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(c-f)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+l)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(s-l)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(f+c)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-r)/p,this._x=(s+l)/p,this._y=(f+c)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(We(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,f=t._y,l=t._z,c=t._w;return this._x=n*c+a*o+r*l-s*f,this._y=r*c+a*f+s*o-n*l,this._z=s*c+a*l+n*f-r*o,this._w=a*c-n*o-r*f-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;let f=1-o*o;if(f<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let l=Math.sqrt(f),c=Math.atan2(l,o),u=Math.sin((1-t)*c)/l,d=Math.sin(t*c)/l;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=r*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Gf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Gf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,f=e.w,l=2*(a*r-o*n),c=2*(o*t-s*r),u=2*(s*n-a*t);return this.x=t+f*l+a*u-o*c,this.y=n+f*c+o*l-s*u,this.z=r+f*u+s*c-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this.z=We(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this.z=We(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(We(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,f=t.z;return this.x=r*f-s*o,this.y=s*a-n*f,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Eo.copy(this).projectOnVector(e),this.sub(Eo)}reflect(e){return this.sub(Eo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(We(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Eo=new N,Gf=new Bn,Be=class i{constructor(e,t,n,r,s,a,o,f,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,f,l)}set(e,t,n,r,s,a,o,f,l){let c=this.elements;return c[0]=e,c[1]=r,c[2]=o,c[3]=t,c[4]=s,c[5]=f,c[6]=n,c[7]=a,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],f=n[6],l=n[1],c=n[4],u=n[7],d=n[2],p=n[5],x=n[8],_=r[0],m=r[3],h=r[6],A=r[1],w=r[4],M=r[7],R=r[2],E=r[5],L=r[8];return s[0]=a*_+o*A+f*R,s[3]=a*m+o*w+f*E,s[6]=a*h+o*M+f*L,s[1]=l*_+c*A+u*R,s[4]=l*m+c*w+u*E,s[7]=l*h+c*M+u*L,s[2]=d*_+p*A+x*R,s[5]=d*m+p*w+x*E,s[8]=d*h+p*M+x*L,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],f=e[6],l=e[7],c=e[8];return t*a*c-t*o*l-n*s*c+n*o*f+r*s*l-r*a*f}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],f=e[6],l=e[7],c=e[8],u=c*a-o*l,d=o*f-c*s,p=l*s-a*f,x=t*u+n*d+r*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/x;return e[0]=u*_,e[1]=(r*l-c*n)*_,e[2]=(o*n-r*a)*_,e[3]=d*_,e[4]=(c*t-r*f)*_,e[5]=(r*s-o*t)*_,e[6]=p*_,e[7]=(n*f-l*t)*_,e[8]=(a*t-n*s)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){let f=Math.cos(s),l=Math.sin(s);return this.set(n*f,n*l,-n*(f*a+l*o)+a+e,-r*l,r*f,-r*(-l*a+f*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Co.makeScale(e,t)),this}rotate(e){return this.premultiply(Co.makeRotation(-e)),this}translate(e,t){return this.premultiply(Co.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Co=new Be;function vl(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Cr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Jc(){let i=Cr("canvas");return i.style.display="block",i}var Wf={};function $i(i){i in Wf||(Wf[i]=!0,console.warn(i))}function Kc(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var qf=new Be().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xf=new Be().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function fd(){let i={enabled:!0,workingColorSpace:Mi,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===je&&(r.r=Un(r.r),r.g=Un(r.g),r.b=Un(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===je&&(r.r=Ji(r.r),r.g=Ji(r.g),r.b=Ji(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===zn?Tr:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return $i("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return $i("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Mi]:{primaries:e,whitePoint:n,transfer:Tr,toXYZ:qf,fromXYZ:Xf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:qt},outputColorSpaceConfig:{drawingBufferColorSpace:qt}},[qt]:{primaries:e,whitePoint:n,transfer:je,toXYZ:qf,fromXYZ:Xf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:qt}}}),i}var Ye=fd();function Un(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ji(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Bi,Js=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Bi===void 0&&(Bi=Cr("canvas")),Bi.width=e.width,Bi.height=e.height;let r=Bi.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Bi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Cr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Un(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Un(t[n]/255)*255):t[n]=Un(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},cd=0,Qi=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:cd++}),this.uuid=ts(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Ro(r[a].image)):s.push(Ro(r[a]))}else s=Ro(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function Ro(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Js.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var ud=0,Po=new N,Yt=class i extends Nn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ti,r=ti,s=hn,a=oi,o=sn,f=xn,l=i.DEFAULT_ANISOTROPY,c=zn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ud++}),this.uuid=ts(),this.name="",this.source=new Qi(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=f,this.offset=new Ke(0,0),this.repeat=new Ke(1,1),this.center=new Ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Be,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Po).x}get height(){return this.source.getSize(Po).y}get depth(){return this.source.getSize(Po).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ol)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case qs:e.x=e.x-Math.floor(e.x);break;case ti:e.x=e.x<0?0:1;break;case Xs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case qs:e.y=e.y-Math.floor(e.y);break;case ti:e.y=e.y<0?0:1;break;case Xs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Yt.DEFAULT_IMAGE=null;Yt.DEFAULT_MAPPING=ol;Yt.DEFAULT_ANISOTROPY=1;var dt=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,f=e.elements,l=f[0],c=f[4],u=f[8],d=f[1],p=f[5],x=f[9],_=f[2],m=f[6],h=f[10];if(Math.abs(c-d)<.01&&Math.abs(u-_)<.01&&Math.abs(x-m)<.01){if(Math.abs(c+d)<.1&&Math.abs(u+_)<.1&&Math.abs(x+m)<.1&&Math.abs(l+p+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(l+1)/2,M=(p+1)/2,R=(h+1)/2,E=(c+d)/4,L=(u+_)/4,C=(x+m)/4;return w>M&&w>R?w<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(w),r=E/n,s=L/n):M>R?M<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),n=E/r,s=C/r):R<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(R),n=L/s,r=C/s),this.set(n,r,s,t),this}let A=Math.sqrt((m-x)*(m-x)+(u-_)*(u-_)+(d-c)*(d-c));return Math.abs(A)<.001&&(A=1),this.x=(m-x)/A,this.y=(u-_)/A,this.z=(d-c)/A,this.w=Math.acos((l+p+h-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this.z=We(this.z,e.z,t.z),this.w=We(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this.z=We(this.z,e,t),this.w=We(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(We(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ks=class extends Nn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new dt(0,0,e,t),this.scissorTest=!1,this.viewport=new dt(0,0,e,t);let r={width:e,height:t,depth:n.depth},s=new Yt(r);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:hn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Qi(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},bn=class extends Ks{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Rr=class extends Yt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=rn,this.minFilter=rn,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var $s=class extends Yt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=rn,this.minFilter=rn,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ii=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(fn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(fn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=fn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,fn):fn.fromBufferAttribute(s,a),fn.applyMatrix4(e.matrixWorld),this.expandByPoint(fn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ws.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ws.copy(n.boundingBox)),ws.applyMatrix4(e.matrixWorld),this.union(ws)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,fn),fn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Sr),As.subVectors(this.max,Sr),Oi.subVectors(e.a,Sr),ki.subVectors(e.b,Sr),zi.subVectors(e.c,Sr),Zn.subVectors(ki,Oi),Jn.subVectors(zi,ki),mi.subVectors(Oi,zi);let t=[0,-Zn.z,Zn.y,0,-Jn.z,Jn.y,0,-mi.z,mi.y,Zn.z,0,-Zn.x,Jn.z,0,-Jn.x,mi.z,0,-mi.x,-Zn.y,Zn.x,0,-Jn.y,Jn.x,0,-mi.y,mi.x,0];return!Io(t,Oi,ki,zi,As)||(t=[1,0,0,0,1,0,0,0,1],!Io(t,Oi,ki,zi,As))?!1:(Ts.crossVectors(Zn,Jn),t=[Ts.x,Ts.y,Ts.z],Io(t,Oi,ki,zi,As))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,fn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(fn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Rn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Rn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Rn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Rn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Rn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Rn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Rn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Rn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Rn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Rn=[new N,new N,new N,new N,new N,new N,new N,new N],fn=new N,ws=new ii,Oi=new N,ki=new N,zi=new N,Zn=new N,Jn=new N,mi=new N,Sr=new N,As=new N,Ts=new N,xi=new N;function Io(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){xi.fromArray(i,s);let o=r.x*Math.abs(xi.x)+r.y*Math.abs(xi.y)+r.z*Math.abs(xi.z),f=e.dot(xi),l=t.dot(xi),c=n.dot(xi);if(Math.max(-Math.max(f,l,c),Math.min(f,l,c))>o)return!1}return!0}var dd=new ii,Mr=new N,Lo=new N,ji=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):dd.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Mr.subVectors(e,this.center);let t=Mr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Mr,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Lo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Mr.copy(e.center).add(Lo)),this.expandByPoint(Mr.copy(e.center).sub(Lo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Pn=new N,Do=new N,Es=new N,Kn=new N,Uo=new N,Cs=new N,Fo=new N,Qs=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Pn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Pn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Pn.copy(this.origin).addScaledVector(this.direction,t),Pn.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Do.copy(e).add(t).multiplyScalar(.5),Es.copy(t).sub(e).normalize(),Kn.copy(this.origin).sub(Do);let s=e.distanceTo(t)*.5,a=-this.direction.dot(Es),o=Kn.dot(this.direction),f=-Kn.dot(Es),l=Kn.lengthSq(),c=Math.abs(1-a*a),u,d,p,x;if(c>0)if(u=a*f-o,d=a*o-f,x=s*c,u>=0)if(d>=-x)if(d<=x){let _=1/c;u*=_,d*=_,p=u*(u+a*d+2*o)+d*(a*u+d+2*f)+l}else d=s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*f)+l;else d=-s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*f)+l;else d<=-x?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-f),s),p=-u*u+d*(d+2*f)+l):d<=x?(u=0,d=Math.min(Math.max(-s,-f),s),p=d*(d+2*f)+l):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-f),s),p=-u*u+d*(d+2*f)+l);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*f)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Do).addScaledVector(Es,d),p}intersectSphere(e,t){Pn.subVectors(e.center,this.origin);let n=Pn.dot(this.direction),r=Pn.dot(Pn)-n*n,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,f=n+a;return f<0?null:o<0?this.at(f,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,f,l=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,r=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,r=(e.min.x-d.x)*l),c>=0?(s=(e.min.y-d.y)*c,a=(e.max.y-d.y)*c):(s=(e.max.y-d.y)*c,a=(e.min.y-d.y)*c),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,f=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,f=(e.min.z-d.z)*u),n>f||o>r)||((o>n||n!==n)&&(n=o),(f<r||r!==r)&&(r=f),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Pn)!==null}intersectTriangle(e,t,n,r,s){Uo.subVectors(t,e),Cs.subVectors(n,e),Fo.crossVectors(Uo,Cs);let a=this.direction.dot(Fo),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Kn.subVectors(this.origin,e);let f=o*this.direction.dot(Cs.crossVectors(Kn,Cs));if(f<0)return null;let l=o*this.direction.dot(Uo.cross(Kn));if(l<0||f+l>a)return null;let c=-o*Kn.dot(Fo);return c<0?null:this.at(c/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},gt=class i{constructor(e,t,n,r,s,a,o,f,l,c,u,d,p,x,_,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,f,l,c,u,d,p,x,_,m)}set(e,t,n,r,s,a,o,f,l,c,u,d,p,x,_,m){let h=this.elements;return h[0]=e,h[4]=t,h[8]=n,h[12]=r,h[1]=s,h[5]=a,h[9]=o,h[13]=f,h[2]=l,h[6]=c,h[10]=u,h[14]=d,h[3]=p,h[7]=x,h[11]=_,h[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/Vi.setFromMatrixColumn(e,0).length(),s=1/Vi.setFromMatrixColumn(e,1).length(),a=1/Vi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),f=Math.cos(r),l=Math.sin(r),c=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let d=a*c,p=a*u,x=o*c,_=o*u;t[0]=f*c,t[4]=-f*u,t[8]=l,t[1]=p+x*l,t[5]=d-_*l,t[9]=-o*f,t[2]=_-d*l,t[6]=x+p*l,t[10]=a*f}else if(e.order==="YXZ"){let d=f*c,p=f*u,x=l*c,_=l*u;t[0]=d+_*o,t[4]=x*o-p,t[8]=a*l,t[1]=a*u,t[5]=a*c,t[9]=-o,t[2]=p*o-x,t[6]=_+d*o,t[10]=a*f}else if(e.order==="ZXY"){let d=f*c,p=f*u,x=l*c,_=l*u;t[0]=d-_*o,t[4]=-a*u,t[8]=x+p*o,t[1]=p+x*o,t[5]=a*c,t[9]=_-d*o,t[2]=-a*l,t[6]=o,t[10]=a*f}else if(e.order==="ZYX"){let d=a*c,p=a*u,x=o*c,_=o*u;t[0]=f*c,t[4]=x*l-p,t[8]=d*l+_,t[1]=f*u,t[5]=_*l+d,t[9]=p*l-x,t[2]=-l,t[6]=o*f,t[10]=a*f}else if(e.order==="YZX"){let d=a*f,p=a*l,x=o*f,_=o*l;t[0]=f*c,t[4]=_-d*u,t[8]=x*u+p,t[1]=u,t[5]=a*c,t[9]=-o*c,t[2]=-l*c,t[6]=p*u+x,t[10]=d-_*u}else if(e.order==="XZY"){let d=a*f,p=a*l,x=o*f,_=o*l;t[0]=f*c,t[4]=-u,t[8]=l*c,t[1]=d*u+_,t[5]=a*c,t[9]=p*u-x,t[2]=x*u-p,t[6]=o*c,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(hd,e,pd)}lookAt(e,t,n){let r=this.elements;return Gt.subVectors(e,t),Gt.lengthSq()===0&&(Gt.z=1),Gt.normalize(),$n.crossVectors(n,Gt),$n.lengthSq()===0&&(Math.abs(n.z)===1?Gt.x+=1e-4:Gt.z+=1e-4,Gt.normalize(),$n.crossVectors(n,Gt)),$n.normalize(),Rs.crossVectors(Gt,$n),r[0]=$n.x,r[4]=Rs.x,r[8]=Gt.x,r[1]=$n.y,r[5]=Rs.y,r[9]=Gt.y,r[2]=$n.z,r[6]=Rs.z,r[10]=Gt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],f=n[8],l=n[12],c=n[1],u=n[5],d=n[9],p=n[13],x=n[2],_=n[6],m=n[10],h=n[14],A=n[3],w=n[7],M=n[11],R=n[15],E=r[0],L=r[4],C=r[8],S=r[12],y=r[1],P=r[5],B=r[9],V=r[13],q=r[2],Z=r[6],W=r[10],j=r[14],z=r[3],H=r[7],$=r[11],ee=r[15];return s[0]=a*E+o*y+f*q+l*z,s[4]=a*L+o*P+f*Z+l*H,s[8]=a*C+o*B+f*W+l*$,s[12]=a*S+o*V+f*j+l*ee,s[1]=c*E+u*y+d*q+p*z,s[5]=c*L+u*P+d*Z+p*H,s[9]=c*C+u*B+d*W+p*$,s[13]=c*S+u*V+d*j+p*ee,s[2]=x*E+_*y+m*q+h*z,s[6]=x*L+_*P+m*Z+h*H,s[10]=x*C+_*B+m*W+h*$,s[14]=x*S+_*V+m*j+h*ee,s[3]=A*E+w*y+M*q+R*z,s[7]=A*L+w*P+M*Z+R*H,s[11]=A*C+w*B+M*W+R*$,s[15]=A*S+w*V+M*j+R*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],f=e[9],l=e[13],c=e[2],u=e[6],d=e[10],p=e[14],x=e[3],_=e[7],m=e[11],h=e[15];return x*(+s*f*u-r*l*u-s*o*d+n*l*d+r*o*p-n*f*p)+_*(+t*f*p-t*l*d+s*a*d-r*a*p+r*l*c-s*f*c)+m*(+t*l*u-t*o*p-s*a*u+n*a*p+s*o*c-n*l*c)+h*(-r*o*c-t*f*u+t*o*d+r*a*u-n*a*d+n*f*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],f=e[6],l=e[7],c=e[8],u=e[9],d=e[10],p=e[11],x=e[12],_=e[13],m=e[14],h=e[15],A=u*m*l-_*d*l+_*f*p-o*m*p-u*f*h+o*d*h,w=x*d*l-c*m*l-x*f*p+a*m*p+c*f*h-a*d*h,M=c*_*l-x*u*l+x*o*p-a*_*p-c*o*h+a*u*h,R=x*u*f-c*_*f-x*o*d+a*_*d+c*o*m-a*u*m,E=t*A+n*w+r*M+s*R;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/E;return e[0]=A*L,e[1]=(_*d*s-u*m*s-_*r*p+n*m*p+u*r*h-n*d*h)*L,e[2]=(o*m*s-_*f*s+_*r*l-n*m*l-o*r*h+n*f*h)*L,e[3]=(u*f*s-o*d*s-u*r*l+n*d*l+o*r*p-n*f*p)*L,e[4]=w*L,e[5]=(c*m*s-x*d*s+x*r*p-t*m*p-c*r*h+t*d*h)*L,e[6]=(x*f*s-a*m*s-x*r*l+t*m*l+a*r*h-t*f*h)*L,e[7]=(a*d*s-c*f*s+c*r*l-t*d*l-a*r*p+t*f*p)*L,e[8]=M*L,e[9]=(x*u*s-c*_*s-x*n*p+t*_*p+c*n*h-t*u*h)*L,e[10]=(a*_*s-x*o*s+x*n*l-t*_*l-a*n*h+t*o*h)*L,e[11]=(c*o*s-a*u*s-c*n*l+t*u*l+a*n*p-t*o*p)*L,e[12]=R*L,e[13]=(c*_*r-x*u*r+x*n*d-t*_*d-c*n*m+t*u*m)*L,e[14]=(x*o*r-a*_*r-x*n*f+t*_*f+a*n*m-t*o*m)*L,e[15]=(a*u*r-c*o*r+c*n*f-t*u*f-a*n*d+t*o*d)*L,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,f=e.z,l=s*a,c=s*o;return this.set(l*a+n,l*o-r*f,l*f+r*o,0,l*o+r*f,c*o+n,c*f-r*a,0,l*f-r*o,c*f+r*a,s*f*f+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,a=t._y,o=t._z,f=t._w,l=s+s,c=a+a,u=o+o,d=s*l,p=s*c,x=s*u,_=a*c,m=a*u,h=o*u,A=f*l,w=f*c,M=f*u,R=n.x,E=n.y,L=n.z;return r[0]=(1-(_+h))*R,r[1]=(p+M)*R,r[2]=(x-w)*R,r[3]=0,r[4]=(p-M)*E,r[5]=(1-(d+h))*E,r[6]=(m+A)*E,r[7]=0,r[8]=(x+w)*L,r[9]=(m-A)*L,r[10]=(1-(d+_))*L,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=Vi.set(r[0],r[1],r[2]).length(),a=Vi.set(r[4],r[5],r[6]).length(),o=Vi.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],cn.copy(this);let l=1/s,c=1/a,u=1/o;return cn.elements[0]*=l,cn.elements[1]*=l,cn.elements[2]*=l,cn.elements[4]*=c,cn.elements[5]*=c,cn.elements[6]*=c,cn.elements[8]*=u,cn.elements[9]*=u,cn.elements[10]*=u,t.setFromRotationMatrix(cn),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,r,s,a,o=dn,f=!1){let l=this.elements,c=2*s/(t-e),u=2*s/(n-r),d=(t+e)/(t-e),p=(n+r)/(n-r),x,_;if(f)x=s/(a-s),_=a*s/(a-s);else if(o===dn)x=-(a+s)/(a-s),_=-2*a*s/(a-s);else if(o===Er)x=-a/(a-s),_=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=dn,f=!1){let l=this.elements,c=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),p=-(n+r)/(n-r),x,_;if(f)x=1/(a-s),_=a/(a-s);else if(o===dn)x=-2/(a-s),_=-(a+s)/(a-s);else if(o===Er)x=-1/(a-s),_=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=x,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Vi=new N,cn=new gt,hd=new N(0,0,0),pd=new N(1,1,1),$n=new N,Rs=new N,Gt=new N,Yf=new gt,Zf=new Bn,pn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],f=r[1],l=r[5],c=r[9],u=r[2],d=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(We(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-We(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(f,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(We(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(f,s));break;case"ZYX":this._y=Math.asin(-We(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(f,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(We(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(-c,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-We(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-c,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Yf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Yf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Zf.setFromEuler(this),this.setFromQuaternion(Zf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};pn.DEFAULT_ORDER="XYZ";var Pr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},md=0,Jf=new N,Hi=new Bn,In=new gt,Ps=new N,br=new N,xd=new N,gd=new Bn,Kf=new N(1,0,0),$f=new N(0,1,0),Qf=new N(0,0,1),jf={type:"added"},_d={type:"removed"},Gi={type:"childadded",child:null},No={type:"childremoved",child:null},It=class i extends Nn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:md++}),this.uuid=ts(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new N,t=new pn,n=new Bn,r=new N(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new gt},normalMatrix:{value:new Be}}),this.matrix=new gt,this.matrixWorld=new gt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Pr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Hi.setFromAxisAngle(e,t),this.quaternion.multiply(Hi),this}rotateOnWorldAxis(e,t){return Hi.setFromAxisAngle(e,t),this.quaternion.premultiply(Hi),this}rotateX(e){return this.rotateOnAxis(Kf,e)}rotateY(e){return this.rotateOnAxis($f,e)}rotateZ(e){return this.rotateOnAxis(Qf,e)}translateOnAxis(e,t){return Jf.copy(e).applyQuaternion(this.quaternion),this.position.add(Jf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Kf,e)}translateY(e){return this.translateOnAxis($f,e)}translateZ(e){return this.translateOnAxis(Qf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(In.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ps.copy(e):Ps.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),br.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?In.lookAt(br,Ps,this.up):In.lookAt(Ps,br,this.up),this.quaternion.setFromRotationMatrix(In),r&&(In.extractRotation(r.matrixWorld),Hi.setFromRotationMatrix(In),this.quaternion.premultiply(Hi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(jf),Gi.child=e,this.dispatchEvent(Gi),Gi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(_d),No.child=e,this.dispatchEvent(No),No.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),In.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),In.multiply(e.parent.matrixWorld)),e.applyMatrix4(In),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(jf),Gi.child=e,this.dispatchEvent(Gi),Gi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(br,e,xd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(br,gd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,f){return o[f.uuid]===void 0&&(o[f.uuid]=f.toJSON(e)),f.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let f=o.shapes;if(Array.isArray(f))for(let l=0,c=f.length;l<c;l++){let u=f[l];s(e.shapes,u)}else s(e.shapes,f)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let f=0,l=this.material.length;f<l;f++)o.push(s(e.materials,this.material[f]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let f=this.animations[o];r.animations.push(s(e.animations,f))}}if(t){let o=a(e.geometries),f=a(e.materials),l=a(e.textures),c=a(e.images),u=a(e.shapes),d=a(e.skeletons),p=a(e.animations),x=a(e.nodes);o.length>0&&(n.geometries=o),f.length>0&&(n.materials=f),l.length>0&&(n.textures=l),c.length>0&&(n.images=c),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),x.length>0&&(n.nodes=x)}return n.object=r,n;function a(o){let f=[];for(let l in o){let c=o[l];delete c.metadata,f.push(c)}return f}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};It.DEFAULT_UP=new N(0,1,0);It.DEFAULT_MATRIX_AUTO_UPDATE=!0;It.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var un=new N,Ln=new N,Bo=new N,Dn=new N,Wi=new N,qi=new N,ec=new N,Oo=new N,ko=new N,zo=new N,Vo=new dt,Ho=new dt,Go=new dt,ei=class i{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),un.subVectors(e,t),r.cross(un);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){un.subVectors(r,t),Ln.subVectors(n,t),Bo.subVectors(e,t);let a=un.dot(un),o=un.dot(Ln),f=un.dot(Bo),l=Ln.dot(Ln),c=Ln.dot(Bo),u=a*l-o*o;if(u===0)return s.set(0,0,0),null;let d=1/u,p=(l*f-o*c)*d,x=(a*c-o*f)*d;return s.set(1-p-x,x,p)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Dn)===null?!1:Dn.x>=0&&Dn.y>=0&&Dn.x+Dn.y<=1}static getInterpolation(e,t,n,r,s,a,o,f){return this.getBarycoord(e,t,n,r,Dn)===null?(f.x=0,f.y=0,"z"in f&&(f.z=0),"w"in f&&(f.w=0),null):(f.setScalar(0),f.addScaledVector(s,Dn.x),f.addScaledVector(a,Dn.y),f.addScaledVector(o,Dn.z),f)}static getInterpolatedAttribute(e,t,n,r,s,a){return Vo.setScalar(0),Ho.setScalar(0),Go.setScalar(0),Vo.fromBufferAttribute(e,t),Ho.fromBufferAttribute(e,n),Go.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Vo,s.x),a.addScaledVector(Ho,s.y),a.addScaledVector(Go,s.z),a}static isFrontFacing(e,t,n,r){return un.subVectors(n,t),Ln.subVectors(e,t),un.cross(Ln).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return un.subVectors(this.c,this.b),Ln.subVectors(this.a,this.b),un.cross(Ln).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,a,o;Wi.subVectors(r,n),qi.subVectors(s,n),Oo.subVectors(e,n);let f=Wi.dot(Oo),l=qi.dot(Oo);if(f<=0&&l<=0)return t.copy(n);ko.subVectors(e,r);let c=Wi.dot(ko),u=qi.dot(ko);if(c>=0&&u<=c)return t.copy(r);let d=f*u-c*l;if(d<=0&&f>=0&&c<=0)return a=f/(f-c),t.copy(n).addScaledVector(Wi,a);zo.subVectors(e,s);let p=Wi.dot(zo),x=qi.dot(zo);if(x>=0&&p<=x)return t.copy(s);let _=p*l-f*x;if(_<=0&&l>=0&&x<=0)return o=l/(l-x),t.copy(n).addScaledVector(qi,o);let m=c*x-p*u;if(m<=0&&u-c>=0&&p-x>=0)return ec.subVectors(s,r),o=(u-c)/(u-c+(p-x)),t.copy(r).addScaledVector(ec,o);let h=1/(m+_+d);return a=_*h,o=d*h,t.copy(n).addScaledVector(Wi,a).addScaledVector(qi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},$c={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qn={h:0,s:0,l:0},Is={h:0,s:0,l:0};function Wo(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var He=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=qt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ye.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Ye.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ye.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Ye.workingColorSpace){if(e=ld(e,1),t=We(t,0,1),n=We(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=Wo(a,s,e+1/3),this.g=Wo(a,s,e),this.b=Wo(a,s,e-1/3)}return Ye.colorSpaceToWorking(this,r),this}setStyle(e,t=qt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=qt){let n=$c[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Un(e.r),this.g=Un(e.g),this.b=Un(e.b),this}copyLinearToSRGB(e){return this.r=Ji(e.r),this.g=Ji(e.g),this.b=Ji(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=qt){return Ye.workingToColorSpace(Rt.copy(this),e),Math.round(We(Rt.r*255,0,255))*65536+Math.round(We(Rt.g*255,0,255))*256+Math.round(We(Rt.b*255,0,255))}getHexString(e=qt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ye.workingColorSpace){Ye.workingToColorSpace(Rt.copy(this),t);let n=Rt.r,r=Rt.g,s=Rt.b,a=Math.max(n,r,s),o=Math.min(n,r,s),f,l,c=(o+a)/2;if(o===a)f=0,l=0;else{let u=a-o;switch(l=c<=.5?u/(a+o):u/(2-a-o),a){case n:f=(r-s)/u+(r<s?6:0);break;case r:f=(s-n)/u+2;break;case s:f=(n-r)/u+4;break}f/=6}return e.h=f,e.s=l,e.l=c,e}getRGB(e,t=Ye.workingColorSpace){return Ye.workingToColorSpace(Rt.copy(this),t),e.r=Rt.r,e.g=Rt.g,e.b=Rt.b,e}getStyle(e=qt){Ye.workingToColorSpace(Rt.copy(this),e);let t=Rt.r,n=Rt.g,r=Rt.b;return e!==qt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Qn),this.setHSL(Qn.h+e,Qn.s+t,Qn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Qn),e.getHSL(Is);let n=To(Qn.h,Is.h,t),r=To(Qn.s,Is.s,t),s=To(Qn.l,Is.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Rt=new He;He.NAMES=$c;var vd=0,ri=class extends Nn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vd++}),this.uuid=ts(),this.name="",this.type="Material",this.blending=yi,this.side=Fn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Gs,this.blendDst=Ws,this.blendEquation=ni,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new He(0,0,0),this.blendAlpha=0,this.depthFunc=Si,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qo,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vi,this.stencilZFail=vi,this.stencilZPass=vi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==yi&&(n.blending=this.blending),this.side!==Fn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Gs&&(n.blendSrc=this.blendSrc),this.blendDst!==Ws&&(n.blendDst=this.blendDst),this.blendEquation!==ni&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Si&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Qo&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==vi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==vi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==vi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let a=[];for(let o in s){let f=s[o];delete f.metadata,a.push(f)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ir=class extends ri{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.combine=ya,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var _t=new N,Ls=new Ke,yd=0,Xt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:yd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=jo,this.updateRanges=[],this.gpuType=An,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ls.fromBufferAttribute(this,t),Ls.applyMatrix3(e),this.setXY(t,Ls.x,Ls.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)_t.fromBufferAttribute(this,t),_t.applyMatrix3(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)_t.fromBufferAttribute(this,t),_t.applyMatrix4(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)_t.fromBufferAttribute(this,t),_t.applyNormalMatrix(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)_t.fromBufferAttribute(this,t),_t.transformDirection(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=yr(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ot(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=yr(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=yr(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=yr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=yr(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ot(t,this.array),n=Ot(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Ot(t,this.array),n=Ot(n,this.array),r=Ot(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=Ot(t,this.array),n=Ot(n,this.array),r=Ot(r,this.array),s=Ot(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==jo&&(e.usage=this.usage),e}};var Lr=class extends Xt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Dr=class extends Xt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var At=class extends Xt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Sd=0,nn=new gt,qo=new It,Xi=new N,Wt=new ii,wr=new ii,bt=new N,mn=class i extends Nn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Sd++}),this.uuid=ts(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(vl(e)?Dr:Lr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Be().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return nn.makeRotationFromQuaternion(e),this.applyMatrix4(nn),this}rotateX(e){return nn.makeRotationX(e),this.applyMatrix4(nn),this}rotateY(e){return nn.makeRotationY(e),this.applyMatrix4(nn),this}rotateZ(e){return nn.makeRotationZ(e),this.applyMatrix4(nn),this}translate(e,t,n){return nn.makeTranslation(e,t,n),this.applyMatrix4(nn),this}scale(e,t,n){return nn.makeScale(e,t,n),this.applyMatrix4(nn),this}lookAt(e){return qo.lookAt(e),qo.updateMatrix(),this.applyMatrix4(qo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xi).negate(),this.translate(Xi.x,Xi.y,Xi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new At(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ii);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];Wt.setFromBufferAttribute(s),this.morphTargetsRelative?(bt.addVectors(this.boundingBox.min,Wt.min),this.boundingBox.expandByPoint(bt),bt.addVectors(this.boundingBox.max,Wt.max),this.boundingBox.expandByPoint(bt)):(this.boundingBox.expandByPoint(Wt.min),this.boundingBox.expandByPoint(Wt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ji);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let n=this.boundingSphere.center;if(Wt.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];wr.setFromBufferAttribute(o),this.morphTargetsRelative?(bt.addVectors(Wt.min,wr.min),Wt.expandByPoint(bt),bt.addVectors(Wt.max,wr.max),Wt.expandByPoint(bt)):(Wt.expandByPoint(wr.min),Wt.expandByPoint(wr.max))}Wt.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)bt.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(bt));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],f=this.morphTargetsRelative;for(let l=0,c=o.count;l<c;l++)bt.fromBufferAttribute(o,l),f&&(Xi.fromBufferAttribute(e,l),bt.add(Xi)),r=Math.max(r,n.distanceToSquared(bt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Xt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],f=[];for(let C=0;C<n.count;C++)o[C]=new N,f[C]=new N;let l=new N,c=new N,u=new N,d=new Ke,p=new Ke,x=new Ke,_=new N,m=new N;function h(C,S,y){l.fromBufferAttribute(n,C),c.fromBufferAttribute(n,S),u.fromBufferAttribute(n,y),d.fromBufferAttribute(s,C),p.fromBufferAttribute(s,S),x.fromBufferAttribute(s,y),c.sub(l),u.sub(l),p.sub(d),x.sub(d);let P=1/(p.x*x.y-x.x*p.y);isFinite(P)&&(_.copy(c).multiplyScalar(x.y).addScaledVector(u,-p.y).multiplyScalar(P),m.copy(u).multiplyScalar(p.x).addScaledVector(c,-x.x).multiplyScalar(P),o[C].add(_),o[S].add(_),o[y].add(_),f[C].add(m),f[S].add(m),f[y].add(m))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let C=0,S=A.length;C<S;++C){let y=A[C],P=y.start,B=y.count;for(let V=P,q=P+B;V<q;V+=3)h(e.getX(V+0),e.getX(V+1),e.getX(V+2))}let w=new N,M=new N,R=new N,E=new N;function L(C){R.fromBufferAttribute(r,C),E.copy(R);let S=o[C];w.copy(S),w.sub(R.multiplyScalar(R.dot(S))).normalize(),M.crossVectors(E,S);let P=M.dot(f[C])<0?-1:1;a.setXYZW(C,w.x,w.y,w.z,P)}for(let C=0,S=A.length;C<S;++C){let y=A[C],P=y.start,B=y.count;for(let V=P,q=P+B;V<q;V+=3)L(e.getX(V+0)),L(e.getX(V+1)),L(e.getX(V+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Xt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let r=new N,s=new N,a=new N,o=new N,f=new N,l=new N,c=new N,u=new N;if(e)for(let d=0,p=e.count;d<p;d+=3){let x=e.getX(d+0),_=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,x),s.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),c.subVectors(a,s),u.subVectors(r,s),c.cross(u),o.fromBufferAttribute(n,x),f.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),o.add(c),f.add(c),l.add(c),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(_,f.x,f.y,f.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,p=t.count;d<p;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),c.subVectors(a,s),u.subVectors(r,s),c.cross(u),n.setXYZ(d+0,c.x,c.y,c.z),n.setXYZ(d+1,c.x,c.y,c.z),n.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)bt.fromBufferAttribute(e,t),bt.normalize(),e.setXYZ(t,bt.x,bt.y,bt.z)}toNonIndexed(){function e(o,f){let l=o.array,c=o.itemSize,u=o.normalized,d=new l.constructor(f.length*c),p=0,x=0;for(let _=0,m=f.length;_<m;_++){o.isInterleavedBufferAttribute?p=f[_]*o.data.stride+o.offset:p=f[_]*c;for(let h=0;h<c;h++)d[x++]=l[p++]}return new Xt(d,c,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let f=r[o],l=e(f,n);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let f=[],l=s[o];for(let c=0,u=l.length;c<u;c++){let d=l[c],p=e(d,n);f.push(p)}t.morphAttributes[o]=f}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,f=a.length;o<f;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let f=this.parameters;for(let l in f)f[l]!==void 0&&(e[l]=f[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let f in n){let l=n[f];e.data.attributes[f]=l.toJSON(e.data)}let r={},s=!1;for(let f in this.morphAttributes){let l=this.morphAttributes[f],c=[];for(let u=0,d=l.length;u<d;u++){let p=l[u];c.push(p.toJSON(e.data))}c.length>0&&(r[f]=c,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let l in r){let c=r[l];this.setAttribute(l,c.clone(t))}let s=e.morphAttributes;for(let l in s){let c=[],u=s[l];for(let d=0,p=u.length;d<p;d++)c.push(u[d].clone(t));this.morphAttributes[l]=c}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,c=a.length;l<c;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let f=e.boundingSphere;return f!==null&&(this.boundingSphere=f.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},tc=new gt,gi=new Qs,Ds=new ji,nc=new N,Us=new N,Fs=new N,Ns=new N,Xo=new N,Bs=new N,ic=new N,Os=new N,Ft=class extends It{constructor(e=new mn,t=new Ir){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){Bs.set(0,0,0);for(let f=0,l=s.length;f<l;f++){let c=o[f],u=s[f];c!==0&&(Xo.fromBufferAttribute(u,e),a?Bs.addScaledVector(Xo,c):Bs.addScaledVector(Xo.sub(t),c))}t.add(Bs)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ds.copy(n.boundingSphere),Ds.applyMatrix4(s),gi.copy(e.ray).recast(e.near),!(Ds.containsPoint(gi.origin)===!1&&(gi.intersectSphere(Ds,nc)===null||gi.origin.distanceToSquared(nc)>(e.far-e.near)**2))&&(tc.copy(s).invert(),gi.copy(e.ray).applyMatrix4(tc),!(n.boundingBox!==null&&gi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,gi)))}_computeIntersections(e,t,n){let r,s=this.geometry,a=this.material,o=s.index,f=s.attributes.position,l=s.attributes.uv,c=s.attributes.uv1,u=s.attributes.normal,d=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,_=d.length;x<_;x++){let m=d[x],h=a[m.materialIndex],A=Math.max(m.start,p.start),w=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let M=A,R=w;M<R;M+=3){let E=o.getX(M),L=o.getX(M+1),C=o.getX(M+2);r=ks(this,h,e,n,l,c,u,E,L,C),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let x=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let m=x,h=_;m<h;m+=3){let A=o.getX(m),w=o.getX(m+1),M=o.getX(m+2);r=ks(this,a,e,n,l,c,u,A,w,M),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(f!==void 0)if(Array.isArray(a))for(let x=0,_=d.length;x<_;x++){let m=d[x],h=a[m.materialIndex],A=Math.max(m.start,p.start),w=Math.min(f.count,Math.min(m.start+m.count,p.start+p.count));for(let M=A,R=w;M<R;M+=3){let E=M,L=M+1,C=M+2;r=ks(this,h,e,n,l,c,u,E,L,C),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let x=Math.max(0,p.start),_=Math.min(f.count,p.start+p.count);for(let m=x,h=_;m<h;m+=3){let A=m,w=m+1,M=m+2;r=ks(this,a,e,n,l,c,u,A,w,M),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function Md(i,e,t,n,r,s,a,o){let f;if(e.side===Tt?f=n.intersectTriangle(a,s,r,!0,o):f=n.intersectTriangle(r,s,a,e.side===Fn,o),f===null)return null;Os.copy(o),Os.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Os);return l<t.near||l>t.far?null:{distance:l,point:Os.clone(),object:i}}function ks(i,e,t,n,r,s,a,o,f,l){i.getVertexPosition(o,Us),i.getVertexPosition(f,Fs),i.getVertexPosition(l,Ns);let c=Md(i,e,t,n,Us,Fs,Ns,ic);if(c){let u=new N;ei.getBarycoord(ic,Us,Fs,Ns,u),r&&(c.uv=ei.getInterpolatedAttribute(r,o,f,l,u,new Ke)),s&&(c.uv1=ei.getInterpolatedAttribute(s,o,f,l,u,new Ke)),a&&(c.normal=ei.getInterpolatedAttribute(a,o,f,l,u,new N),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let d={a:o,b:f,c:l,normal:new N,materialIndex:0};ei.getNormal(Us,Fs,Ns,d.normal),c.face=d,c.barycoord=u}return c}var er=class i extends mn{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let f=[],l=[],c=[],u=[],d=0,p=0;x("z","y","x",-1,-1,n,t,e,a,s,0),x("z","y","x",1,-1,n,t,-e,a,s,1),x("x","z","y",1,1,e,n,t,r,a,2),x("x","z","y",1,-1,e,n,-t,r,a,3),x("x","y","z",1,-1,e,t,n,r,s,4),x("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(f),this.setAttribute("position",new At(l,3)),this.setAttribute("normal",new At(c,3)),this.setAttribute("uv",new At(u,2));function x(_,m,h,A,w,M,R,E,L,C,S){let y=M/L,P=R/C,B=M/2,V=R/2,q=E/2,Z=L+1,W=C+1,j=0,z=0,H=new N;for(let $=0;$<W;$++){let ee=$*P-V;for(let ye=0;ye<Z;ye++){let Ee=ye*y-B;H[_]=Ee*A,H[m]=ee*w,H[h]=q,l.push(H.x,H.y,H.z),H[_]=0,H[m]=0,H[h]=E>0?1:-1,c.push(H.x,H.y,H.z),u.push(ye/L),u.push(1-$/C),j+=1}}for(let $=0;$<C;$++)for(let ee=0;ee<L;ee++){let ye=d+ee+Z*$,Ee=d+ee+Z*($+1),Ie=d+(ee+1)+Z*($+1),Oe=d+(ee+1)+Z*$;f.push(ye,Ee,Oe),f.push(Ee,Ie,Oe),z+=6}o.addGroup(p,z,S),p+=z,d+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ti(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Lt(i){let e={};for(let t=0;t<i.length;t++){let n=Ti(i[t]);for(let r in n)e[r]=n[r]}return e}function bd(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function yl(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ye.workingColorSpace}var Qc={clone:Ti,merge:Lt},wd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ad=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,kt=class extends ri{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wd,this.fragmentShader=Ad,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ti(e.uniforms),this.uniformsGroups=bd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ur=class extends It{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new gt,this.projectionMatrix=new gt,this.projectionMatrixInverse=new gt,this.coordinateSystem=dn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},jn=new N,rc=new Ke,sc=new Ke,Pt=class extends Ur{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Zs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ao*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Zs*2*Math.atan(Math.tan(Ao*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){jn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(jn.x,jn.y).multiplyScalar(-e/jn.z),jn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(jn.x,jn.y).multiplyScalar(-e/jn.z)}getViewSize(e,t){return this.getViewBounds(e,rc,sc),t.subVectors(sc,rc)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ao*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let f=a.fullWidth,l=a.fullHeight;s+=a.offsetX*r/f,t-=a.offsetY*n/l,r*=a.width/f,n*=a.height/l}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Yi=-90,Zi=1,js=class extends It{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Pt(Yi,Zi,e,t);r.layers=this.layers,this.add(r);let s=new Pt(Yi,Zi,e,t);s.layers=this.layers,this.add(s);let a=new Pt(Yi,Zi,e,t);a.layers=this.layers,this.add(a);let o=new Pt(Yi,Zi,e,t);o.layers=this.layers,this.add(o);let f=new Pt(Yi,Zi,e,t);f.layers=this.layers,this.add(f);let l=new Pt(Yi,Zi,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,f]=t;for(let l of t)this.remove(l);if(e===dn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),f.up.set(0,1,0),f.lookAt(0,0,-1);else if(e===Er)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),f.up.set(0,-1,0),f.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,f,l,c]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,f),e.setRenderTarget(n,4,r),e.render(t,l),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,r),e.render(t,c),e.setRenderTarget(u,d,p),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Fr=class extends Yt{constructor(e=[],t=wi,n,r,s,a,o,f,l,c){super(e,t,n,r,s,a,o,f,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ea=class extends bn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Fr(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new er(5,5,5),s=new kt({name:"CubemapFromEquirect",uniforms:Ti(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Tt,blending:On});s.uniforms.tEquirect.value=t;let a=new Ft(r,s),o=t.minFilter;return t.minFilter===oi&&(t.minFilter=hn),new js(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}},Mn=class extends It{constructor(){super(),this.isGroup=!0,this.type="Group"}},Td={type:"move"},tr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Mn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Mn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Mn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null,o=this._targetRay,f=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),h=this._getHandJoint(l,_);m!==null&&(h.matrix.fromArray(m.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=m.radius),h.visible=m!==null}let c=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=c.position.distanceTo(u.position),p=.02,x=.005;l.inputState.pinching&&d>p+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=p-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else f!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(f.matrix.fromArray(s.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,s.linearVelocity?(f.hasLinearVelocity=!0,f.linearVelocity.copy(s.linearVelocity)):f.hasLinearVelocity=!1,s.angularVelocity?(f.hasAngularVelocity=!0,f.angularVelocity.copy(s.angularVelocity)):f.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Td)))}return o!==null&&(o.visible=r!==null),f!==null&&(f.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Mn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Nr=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new He(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Br=class extends It{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pn,this.environmentIntensity=1,this.environmentRotation=new pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Yo=new N,Ed=new N,Cd=new Be,Sn=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Yo.subVectors(n,t).cross(Ed.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Yo),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Cd.getNormalMatrix(e),r=this.coplanarPoint(Yo).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},_i=new ji,Rd=new Ke(.5,.5),zs=new N,nr=class{constructor(e=new Sn,t=new Sn,n=new Sn,r=new Sn,s=new Sn,a=new Sn){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=dn,n=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],f=s[2],l=s[3],c=s[4],u=s[5],d=s[6],p=s[7],x=s[8],_=s[9],m=s[10],h=s[11],A=s[12],w=s[13],M=s[14],R=s[15];if(r[0].setComponents(l-a,p-c,h-x,R-A).normalize(),r[1].setComponents(l+a,p+c,h+x,R+A).normalize(),r[2].setComponents(l+o,p+u,h+_,R+w).normalize(),r[3].setComponents(l-o,p-u,h-_,R-w).normalize(),n)r[4].setComponents(f,d,m,M).normalize(),r[5].setComponents(l-f,p-d,h-m,R-M).normalize();else if(r[4].setComponents(l-f,p-d,h-m,R-M).normalize(),t===dn)r[5].setComponents(l+f,p+d,h+m,R+M).normalize();else if(t===Er)r[5].setComponents(f,d,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),_i.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),_i.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(_i)}intersectsSprite(e){_i.center.set(0,0,0);let t=Rd.distanceTo(e.center);return _i.radius=.7071067811865476+t,_i.applyMatrix4(e.matrixWorld),this.intersectsSphere(_i)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(zs.x=r.normal.x>0?e.max.x:e.min.x,zs.y=r.normal.y>0?e.max.y:e.min.y,zs.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(zs)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Or=class extends Yt{constructor(e,t,n=li,r,s,a,o=rn,f=rn,l,c=Ki,u=1){if(c!==Ki&&c!==ar)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,r,s,a,o,f,c,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Qi(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},kr=class extends Yt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var zr=class i extends mn{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(n),f=Math.floor(r),l=o+1,c=f+1,u=e/o,d=t/f,p=[],x=[],_=[],m=[];for(let h=0;h<c;h++){let A=h*d-a;for(let w=0;w<l;w++){let M=w*u-s;x.push(M,-A,0),_.push(0,0,1),m.push(w/o),m.push(1-h/f)}}for(let h=0;h<f;h++)for(let A=0;A<o;A++){let w=A+l*h,M=A+l*(h+1),R=A+1+l*(h+1),E=A+1+l*h;p.push(w,M,E),p.push(M,R,E)}this.setIndex(p),this.setAttribute("position",new At(x,3)),this.setAttribute("normal",new At(_,3)),this.setAttribute("uv",new At(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Vr=class i extends mn{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let f=Math.min(a+o,Math.PI),l=0,c=[],u=new N,d=new N,p=[],x=[],_=[],m=[];for(let h=0;h<=n;h++){let A=[],w=h/n,M=0;h===0&&a===0?M=.5/t:h===n&&f===Math.PI&&(M=-.5/t);for(let R=0;R<=t;R++){let E=R/t;u.x=-e*Math.cos(r+E*s)*Math.sin(a+w*o),u.y=e*Math.cos(a+w*o),u.z=e*Math.sin(r+E*s)*Math.sin(a+w*o),x.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(E+M,1-w),A.push(l++)}c.push(A)}for(let h=0;h<n;h++)for(let A=0;A<t;A++){let w=c[h][A+1],M=c[h][A],R=c[h+1][A],E=c[h+1][A+1];(h!==0||a>0)&&p.push(w,M,E),(h!==n-1||f<Math.PI)&&p.push(M,R,E)}this.setIndex(p),this.setAttribute("position",new At(x,3)),this.setAttribute("normal",new At(_,3)),this.setAttribute("uv",new At(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Hr=class extends ri{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xl,this.normalScale=new Ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.combine=ya,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ta=class extends ri{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=kc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},na=class extends ri{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Vs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Pd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var bi=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=t[++n],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let f=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===f)break;if(r=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ia=class extends bi{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Jo,endingEnd:Jo}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],f=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ko:s=e,o=2*t-n;break;case $o:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=n}if(f===void 0)switch(this.getSettings_().endingEnd){case Ko:a=e,f=2*n-t;break;case $o:a=1,f=n+r[1]-r[0];break;default:a=e-1,f=t}let l=(n-t)*.5,c=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(f-n),this._offsetPrev=s*c,this._offsetNext=a*c}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,f=e*o,l=f-o,c=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,x=(n-t)/(r-t),_=x*x,m=_*x,h=-d*m+2*d*_-d*x,A=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*x+1,w=(-1-p)*m+(1.5+p)*_+.5*x,M=p*m-p*_;for(let R=0;R!==o;++R)s[R]=h*a[c+R]+A*a[l+R]+w*a[f+R]+M*a[u+R];return s}},ra=class extends bi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,f=e*o,l=f-o,c=(n-t)/(r-t),u=1-c;for(let d=0;d!==o;++d)s[d]=a[l+d]*u+a[f+d]*c;return s}},sa=class extends bi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Zt=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Vs(t,this.TimeBufferType),this.values=Vs(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Vs(e.times,Array),values:Vs(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new sa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ra(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ia(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ar:t=this.InterpolantFactoryMethodDiscrete;break;case Ys:t=this.InterpolantFactoryMethodLinear;break;case Hs:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ar;case this.InterpolantFactoryMethodLinear:return Ys;case this.InterpolantFactoryMethodSmooth:return Hs}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let f=n[o];if(typeof f=="number"&&isNaN(f)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,f),e=!1;break}if(a!==null&&a>f){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,f,a),e=!1;break}a=f}if(r!==void 0&&Pd(r))for(let o=0,f=r.length;o!==f;++o){let l=r[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Hs,s=e.length-1,a=1;for(let o=1;o<s;++o){let f=!1,l=e[o],c=e[o+1];if(l!==c&&(o!==1||l!==e[0]))if(r)f=!0;else{let u=o*n,d=u-n,p=u+n;for(let x=0;x!==n;++x){let _=t[u+x];if(_!==t[d+x]||_!==t[p+x]){f=!0;break}}}if(f){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let p=0;p!==n;++p)t[d+p]=t[u+p]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,f=a*n,l=0;l!==n;++l)t[f+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Zt.prototype.ValueTypeName="";Zt.prototype.TimeBufferType=Float32Array;Zt.prototype.ValueBufferType=Float32Array;Zt.prototype.DefaultInterpolation=Ys;var si=class extends Zt{constructor(e,t,n){super(e,t,n)}};si.prototype.ValueTypeName="bool";si.prototype.ValueBufferType=Array;si.prototype.DefaultInterpolation=Ar;si.prototype.InterpolantFactoryMethodLinear=void 0;si.prototype.InterpolantFactoryMethodSmooth=void 0;var aa=class extends Zt{constructor(e,t,n,r){super(e,t,n,r)}};aa.prototype.ValueTypeName="color";var oa=class extends Zt{constructor(e,t,n,r){super(e,t,n,r)}};oa.prototype.ValueTypeName="number";var la=class extends bi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,f=(n-t)/(r-t),l=e*o;for(let c=l+o;l!==c;l+=4)Bn.slerpFlat(s,0,a,l-o,a,l,f);return s}},Gr=class extends Zt{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new la(this.times,this.values,this.getValueSize(),e)}};Gr.prototype.ValueTypeName="quaternion";Gr.prototype.InterpolantFactoryMethodSmooth=void 0;var ai=class extends Zt{constructor(e,t,n){super(e,t,n)}};ai.prototype.ValueTypeName="string";ai.prototype.ValueBufferType=Array;ai.prototype.DefaultInterpolation=Ar;ai.prototype.InterpolantFactoryMethodLinear=void 0;ai.prototype.InterpolantFactoryMethodSmooth=void 0;var fa=class extends Zt{constructor(e,t,n,r){super(e,t,n,r)}};fa.prototype.ValueTypeName="vector";var ca=class{constructor(e,t,n){let r=this,s=!1,a=0,o=0,f,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(c){o++,s===!1&&r.onStart!==void 0&&r.onStart(c,a,o),s=!0},this.itemEnd=function(c){a++,r.onProgress!==void 0&&r.onProgress(c,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(c){r.onError!==void 0&&r.onError(c)},this.resolveURL=function(c){return f?f(c):c},this.setURLModifier=function(c){return f=c,this},this.addHandler=function(c,u){return l.push(c,u),this},this.removeHandler=function(c){let u=l.indexOf(c);return u!==-1&&l.splice(u,2),this},this.getHandler=function(c){for(let u=0,d=l.length;u<d;u+=2){let p=l[u],x=l[u+1];if(p.global&&(p.lastIndex=0),p.test(c))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},jc=new ca,ua=class{constructor(e){this.manager=e!==void 0?e:jc,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};ua.DEFAULT_MATERIAL_NAME="__DEFAULT";var Wr=class extends It{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new He(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},qr=class extends Wr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.groundColor=new He(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Zo=new gt,ac=new N,oc=new N,el=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ke(512,512),this.mapType=xn,this.map=null,this.mapPass=null,this.matrix=new gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new nr,this._frameExtents=new Ke(1,1),this._viewportCount=1,this._viewports=[new dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;ac.setFromMatrixPosition(e.matrixWorld),t.position.copy(ac),oc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(oc),t.updateMatrixWorld(),Zo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Zo,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Zo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Xr=class extends Ur{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,a=n+e,o=r+t,f=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=c*this.view.offsetY,f=o-c*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,f,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},tl=class extends el{constructor(){super(new Xr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Yr=class extends Wr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.target=new It,this.shadow=new tl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var da=class extends Pt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Sl="\\[\\]\\.:\\/",Id=new RegExp("["+Sl+"]","g"),Ml="[^"+Sl+"]",Ld="[^"+Sl.replace("\\.","")+"]",Dd=/((?:WC+[\/:])*)/.source.replace("WC",Ml),Ud=/(WCOD+)?/.source.replace("WCOD",Ld),Fd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ml),Nd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ml),Bd=new RegExp("^"+Dd+Ud+Fd+Nd+"$"),Od=["material","materials","bones","map"],nl=class{constructor(e,t,n){let r=n||at.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},at=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Id,"")}static parseTrackName(e){let t=Bd.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);Od.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let f=n(o.children);if(f)return f}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===l){l=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[r];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let f=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}f=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(f=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(f=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[f],this.setValue=this.SetterByBindingTypeAndVersioning[f][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};at.Composite=nl;at.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};at.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};at.prototype.GetterByBindingType=[at.prototype._getValue_direct,at.prototype._getValue_array,at.prototype._getValue_arrayElement,at.prototype._getValue_toArray];at.prototype.SetterByBindingTypeAndVersioning=[[at.prototype._setValue_direct,at.prototype._setValue_direct_setNeedsUpdate,at.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[at.prototype._setValue_array,at.prototype._setValue_array_setNeedsUpdate,at.prototype._setValue_array_setMatrixWorldNeedsUpdate],[at.prototype._setValue_arrayElement,at.prototype._setValue_arrayElement_setNeedsUpdate,at.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[at.prototype._setValue_fromArray,at.prototype._setValue_fromArray_setNeedsUpdate,at.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var $g=new Float32Array(1);function bl(i,e,t,n){let r=kd(n);switch(t){case dl:return i*e;case pl:return i*e/r.components*r.byteLength;case Ea:return i*e/r.components*r.byteLength;case ml:return i*e*2/r.components*r.byteLength;case Ca:return i*e*2/r.components*r.byteLength;case hl:return i*e*3/r.components*r.byteLength;case sn:return i*e*4/r.components*r.byteLength;case Ra:return i*e*4/r.components*r.byteLength;case $r:case Qr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case jr:case es:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ia:case Da:return Math.max(i,16)*Math.max(e,8)/4;case Pa:case La:return Math.max(i,8)*Math.max(e,8)/2;case Ua:case Fa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Na:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ba:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Oa:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ka:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case za:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Va:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ha:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ga:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Wa:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case qa:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Xa:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ya:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Za:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ja:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ka:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case $a:case Qa:case ja:return Math.ceil(i/4)*Math.ceil(e/4)*16;case eo:case to:return Math.ceil(i/4)*Math.ceil(e/4)*8;case no:case io:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function kd(i){switch(i){case xn:case ll:return{byteLength:1,components:1};case ir:case fl:case rr:return{byteLength:2,components:1};case Aa:case Ta:return{byteLength:2,components:4};case li:case wa:case An:return{byteLength:4,components:1};case cl:case ul:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function bu(){let i=null,e=!1,t=null,n=null;function r(s,a){t(s,a),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Vd(i){let e=new WeakMap;function t(o,f){let l=o.array,c=o.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(f,d),i.bufferData(f,l,c),o.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,f,l){let c=f.array,u=f.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,c);else{u.sort((p,x)=>p.start-x.start);let d=0;for(let p=1;p<u.length;p++){let x=u[d],_=u[p];_.start<=x.start+x.count+1?x.count=Math.max(x.count,_.start+_.count-x.start):(++d,u[d]=_)}u.length=d+1;for(let p=0,x=u.length;p<x;p++){let _=u[p];i.bufferSubData(l,_.start*c.BYTES_PER_ELEMENT,c,_.start,_.count)}f.clearUpdateRanges()}f.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let f=e.get(o);f&&(i.deleteBuffer(f.buffer),e.delete(o))}function a(o,f){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let c=e.get(o);(!c||c.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,f));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,f),l.version=o.version}}return{get:r,remove:s,update:a}}var Hd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Gd=`#ifdef USE_ALPHAHASH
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
#endif`,Wd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,qd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Yd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Zd=`#ifdef USE_AOMAP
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
#endif`,Jd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Kd=`#ifdef USE_BATCHING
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
#endif`,$d=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Qd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,jd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,eh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,th=`#ifdef USE_IRIDESCENCE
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
#endif`,nh=`#ifdef USE_BUMPMAP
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
#endif`,ih=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,rh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ah=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,oh=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,lh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,fh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ch=`#if defined( USE_COLOR_ALPHA )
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
#endif`,uh=`#define PI 3.141592653589793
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
} // validated`,dh=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,hh=`vec3 transformedNormal = objectNormal;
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
#endif`,ph=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,mh=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,xh=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gh=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_h="gl_FragColor = linearToOutputTexel( gl_FragColor );",vh=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,yh=`#ifdef USE_ENVMAP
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
#endif`,Sh=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Mh=`#ifdef USE_ENVMAP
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
#endif`,bh=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wh=`#ifdef USE_ENVMAP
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
#endif`,Ah=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Th=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Eh=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ch=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Rh=`#ifdef USE_GRADIENTMAP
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
}`,Ph=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ih=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Lh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Dh=`uniform bool receiveShadow;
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
#endif`,Uh=`#ifdef USE_ENVMAP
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
#endif`,Fh=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Nh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Bh=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Oh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,kh=`PhysicalMaterial material;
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
#endif`,zh=`struct PhysicalMaterial {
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
}`,Vh=`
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
#endif`,Hh=`#if defined( RE_IndirectDiffuse )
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
#endif`,Gh=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Wh=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,qh=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xh=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yh=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Zh=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Jh=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Kh=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$h=`#if defined( USE_POINTS_UV )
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
#endif`,Qh=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,jh=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ep=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,tp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,np=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ip=`#ifdef USE_MORPHTARGETS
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
#endif`,rp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ap=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,op=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,cp=`#ifdef USE_NORMALMAP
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
#endif`,up=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,dp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,hp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,pp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,mp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,xp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,gp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_p=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,vp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,yp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Sp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Mp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,bp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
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
#endif`,wp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ap=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Tp=`float getShadowMask() {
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
}`,Ep=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Cp=`#ifdef USE_SKINNING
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
#endif`,Rp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Pp=`#ifdef USE_SKINNING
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
#endif`,Ip=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Lp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Dp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Up=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Fp=`#ifdef USE_TRANSMISSION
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
#endif`,Np=`#ifdef USE_TRANSMISSION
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
#endif`,Bp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Op=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Vp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Hp=`uniform sampler2D t2D;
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
}`,Gp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,qp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yp=`#include <common>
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
}`,Zp=`#if DEPTH_PACKING == 3200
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
}`,Jp=`#define DISTANCE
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
}`,Kp=`#define DISTANCE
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
}`,$p=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Qp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jp=`uniform float scale;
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
}`,em=`uniform vec3 diffuse;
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
}`,tm=`#include <common>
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
}`,nm=`uniform vec3 diffuse;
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
}`,im=`#define LAMBERT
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
}`,rm=`#define LAMBERT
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
}`,sm=`#define MATCAP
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
}`,am=`#define MATCAP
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
}`,om=`#define NORMAL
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
}`,lm=`#define NORMAL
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
}`,fm=`#define PHONG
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
}`,cm=`#define PHONG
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
}`,um=`#define STANDARD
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
}`,dm=`#define STANDARD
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
}`,hm=`#define TOON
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
}`,pm=`#define TOON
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
}`,mm=`uniform float size;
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
}`,xm=`uniform vec3 diffuse;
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
}`,gm=`#include <common>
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
}`,_m=`uniform vec3 color;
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
}`,vm=`uniform float rotation;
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
}`,ym=`uniform vec3 diffuse;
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
}`,Ve={alphahash_fragment:Hd,alphahash_pars_fragment:Gd,alphamap_fragment:Wd,alphamap_pars_fragment:qd,alphatest_fragment:Xd,alphatest_pars_fragment:Yd,aomap_fragment:Zd,aomap_pars_fragment:Jd,batching_pars_vertex:Kd,batching_vertex:$d,begin_vertex:Qd,beginnormal_vertex:jd,bsdfs:eh,iridescence_fragment:th,bumpmap_pars_fragment:nh,clipping_planes_fragment:ih,clipping_planes_pars_fragment:rh,clipping_planes_pars_vertex:sh,clipping_planes_vertex:ah,color_fragment:oh,color_pars_fragment:lh,color_pars_vertex:fh,color_vertex:ch,common:uh,cube_uv_reflection_fragment:dh,defaultnormal_vertex:hh,displacementmap_pars_vertex:ph,displacementmap_vertex:mh,emissivemap_fragment:xh,emissivemap_pars_fragment:gh,colorspace_fragment:_h,colorspace_pars_fragment:vh,envmap_fragment:yh,envmap_common_pars_fragment:Sh,envmap_pars_fragment:Mh,envmap_pars_vertex:bh,envmap_physical_pars_fragment:Uh,envmap_vertex:wh,fog_vertex:Ah,fog_pars_vertex:Th,fog_fragment:Eh,fog_pars_fragment:Ch,gradientmap_pars_fragment:Rh,lightmap_pars_fragment:Ph,lights_lambert_fragment:Ih,lights_lambert_pars_fragment:Lh,lights_pars_begin:Dh,lights_toon_fragment:Fh,lights_toon_pars_fragment:Nh,lights_phong_fragment:Bh,lights_phong_pars_fragment:Oh,lights_physical_fragment:kh,lights_physical_pars_fragment:zh,lights_fragment_begin:Vh,lights_fragment_maps:Hh,lights_fragment_end:Gh,logdepthbuf_fragment:Wh,logdepthbuf_pars_fragment:qh,logdepthbuf_pars_vertex:Xh,logdepthbuf_vertex:Yh,map_fragment:Zh,map_pars_fragment:Jh,map_particle_fragment:Kh,map_particle_pars_fragment:$h,metalnessmap_fragment:Qh,metalnessmap_pars_fragment:jh,morphinstance_vertex:ep,morphcolor_vertex:tp,morphnormal_vertex:np,morphtarget_pars_vertex:ip,morphtarget_vertex:rp,normal_fragment_begin:sp,normal_fragment_maps:ap,normal_pars_fragment:op,normal_pars_vertex:lp,normal_vertex:fp,normalmap_pars_fragment:cp,clearcoat_normal_fragment_begin:up,clearcoat_normal_fragment_maps:dp,clearcoat_pars_fragment:hp,iridescence_pars_fragment:pp,opaque_fragment:mp,packing:xp,premultiplied_alpha_fragment:gp,project_vertex:_p,dithering_fragment:vp,dithering_pars_fragment:yp,roughnessmap_fragment:Sp,roughnessmap_pars_fragment:Mp,shadowmap_pars_fragment:bp,shadowmap_pars_vertex:wp,shadowmap_vertex:Ap,shadowmask_pars_fragment:Tp,skinbase_vertex:Ep,skinning_pars_vertex:Cp,skinning_vertex:Rp,skinnormal_vertex:Pp,specularmap_fragment:Ip,specularmap_pars_fragment:Lp,tonemapping_fragment:Dp,tonemapping_pars_fragment:Up,transmission_fragment:Fp,transmission_pars_fragment:Np,uv_pars_fragment:Bp,uv_pars_vertex:Op,uv_vertex:kp,worldpos_vertex:zp,background_vert:Vp,background_frag:Hp,backgroundCube_vert:Gp,backgroundCube_frag:Wp,cube_vert:qp,cube_frag:Xp,depth_vert:Yp,depth_frag:Zp,distanceRGBA_vert:Jp,distanceRGBA_frag:Kp,equirect_vert:$p,equirect_frag:Qp,linedashed_vert:jp,linedashed_frag:em,meshbasic_vert:tm,meshbasic_frag:nm,meshlambert_vert:im,meshlambert_frag:rm,meshmatcap_vert:sm,meshmatcap_frag:am,meshnormal_vert:om,meshnormal_frag:lm,meshphong_vert:fm,meshphong_frag:cm,meshphysical_vert:um,meshphysical_frag:dm,meshtoon_vert:hm,meshtoon_frag:pm,points_vert:mm,points_frag:xm,shadow_vert:gm,shadow_frag:_m,sprite_vert:vm,sprite_frag:ym},oe={common:{diffuse:{value:new He(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Be}},envmap:{envMap:{value:null},envMapRotation:{value:new Be},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Be}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Be}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Be},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Be},normalScale:{value:new Ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Be},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Be}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Be}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Be}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new He(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new He(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0},uvTransform:{value:new Be}},sprite:{diffuse:{value:new He(16777215)},opacity:{value:1},center:{value:new Ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}}},Tn={basic:{uniforms:Lt([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.fog]),vertexShader:Ve.meshbasic_vert,fragmentShader:Ve.meshbasic_frag},lambert:{uniforms:Lt([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new He(0)}}]),vertexShader:Ve.meshlambert_vert,fragmentShader:Ve.meshlambert_frag},phong:{uniforms:Lt([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new He(0)},specular:{value:new He(1118481)},shininess:{value:30}}]),vertexShader:Ve.meshphong_vert,fragmentShader:Ve.meshphong_frag},standard:{uniforms:Lt([oe.common,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.roughnessmap,oe.metalnessmap,oe.fog,oe.lights,{emissive:{value:new He(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag},toon:{uniforms:Lt([oe.common,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.gradientmap,oe.fog,oe.lights,{emissive:{value:new He(0)}}]),vertexShader:Ve.meshtoon_vert,fragmentShader:Ve.meshtoon_frag},matcap:{uniforms:Lt([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,{matcap:{value:null}}]),vertexShader:Ve.meshmatcap_vert,fragmentShader:Ve.meshmatcap_frag},points:{uniforms:Lt([oe.points,oe.fog]),vertexShader:Ve.points_vert,fragmentShader:Ve.points_frag},dashed:{uniforms:Lt([oe.common,oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ve.linedashed_vert,fragmentShader:Ve.linedashed_frag},depth:{uniforms:Lt([oe.common,oe.displacementmap]),vertexShader:Ve.depth_vert,fragmentShader:Ve.depth_frag},normal:{uniforms:Lt([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,{opacity:{value:1}}]),vertexShader:Ve.meshnormal_vert,fragmentShader:Ve.meshnormal_frag},sprite:{uniforms:Lt([oe.sprite,oe.fog]),vertexShader:Ve.sprite_vert,fragmentShader:Ve.sprite_frag},background:{uniforms:{uvTransform:{value:new Be},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ve.background_vert,fragmentShader:Ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Be}},vertexShader:Ve.backgroundCube_vert,fragmentShader:Ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ve.cube_vert,fragmentShader:Ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ve.equirect_vert,fragmentShader:Ve.equirect_frag},distanceRGBA:{uniforms:Lt([oe.common,oe.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ve.distanceRGBA_vert,fragmentShader:Ve.distanceRGBA_frag},shadow:{uniforms:Lt([oe.lights,oe.fog,{color:{value:new He(0)},opacity:{value:1}}]),vertexShader:Ve.shadow_vert,fragmentShader:Ve.shadow_frag}};Tn.physical={uniforms:Lt([Tn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Be},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Be},clearcoatNormalScale:{value:new Ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Be},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Be},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Be},sheen:{value:0},sheenColor:{value:new He(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Be},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Be},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Be},transmissionSamplerSize:{value:new Ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Be},attenuationDistance:{value:0},attenuationColor:{value:new He(0)},specularColor:{value:new He(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Be},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Be},anisotropyVector:{value:new Ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Be}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag};var ro={r:0,b:0,g:0},Ei=new pn,Sm=new gt;function Mm(i,e,t,n,r,s,a){let o=new He(0),f=s===!0?0:1,l,c,u=null,d=0,p=null;function x(w){let M=w.isScene===!0?w.background:null;return M&&M.isTexture&&(M=(w.backgroundBlurriness>0?t:e).get(M)),M}function _(w){let M=!1,R=x(w);R===null?h(o,f):R&&R.isColor&&(h(R,1),M=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(w,M){let R=x(M);R&&(R.isCubeTexture||R.mapping===Jr)?(c===void 0&&(c=new Ft(new er(1,1,1),new kt({name:"BackgroundCubeMaterial",uniforms:Ti(Tn.backgroundCube.uniforms),vertexShader:Tn.backgroundCube.vertexShader,fragmentShader:Tn.backgroundCube.fragmentShader,side:Tt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,L,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(c)),Ei.copy(M.backgroundRotation),Ei.x*=-1,Ei.y*=-1,Ei.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(Ei.y*=-1,Ei.z*=-1),c.material.uniforms.envMap.value=R,c.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Sm.makeRotationFromEuler(Ei)),c.material.toneMapped=Ye.getTransfer(R.colorSpace)!==je,(u!==R||d!==R.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=R,d=R.version,p=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):R&&R.isTexture&&(l===void 0&&(l=new Ft(new zr(2,2),new kt({name:"BackgroundMaterial",uniforms:Ti(Tn.background.uniforms),vertexShader:Tn.background.vertexShader,fragmentShader:Tn.background.fragmentShader,side:Fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=R,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=Ye.getTransfer(R.colorSpace)!==je,R.matrixAutoUpdate===!0&&R.updateMatrix(),l.material.uniforms.uvTransform.value.copy(R.matrix),(u!==R||d!==R.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,u=R,d=R.version,p=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function h(w,M){w.getRGB(ro,yl(i)),n.buffers.color.setClear(ro.r,ro.g,ro.b,M,a)}function A(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(w,M=1){o.set(w),f=M,h(o,f)},getClearAlpha:function(){return f},setClearAlpha:function(w){f=w,h(o,f)},render:_,addToRenderList:m,dispose:A}}function bm(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=d(null),s=r,a=!1;function o(y,P,B,V,q){let Z=!1,W=u(V,B,P);s!==W&&(s=W,l(s.object)),Z=p(y,V,B,q),Z&&x(y,V,B,q),q!==null&&e.update(q,i.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,M(y,P,B,V),q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function f(){return i.createVertexArray()}function l(y){return i.bindVertexArray(y)}function c(y){return i.deleteVertexArray(y)}function u(y,P,B){let V=B.wireframe===!0,q=n[y.id];q===void 0&&(q={},n[y.id]=q);let Z=q[P.id];Z===void 0&&(Z={},q[P.id]=Z);let W=Z[V];return W===void 0&&(W=d(f()),Z[V]=W),W}function d(y){let P=[],B=[],V=[];for(let q=0;q<t;q++)P[q]=0,B[q]=0,V[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:B,attributeDivisors:V,object:y,attributes:{},index:null}}function p(y,P,B,V){let q=s.attributes,Z=P.attributes,W=0,j=B.getAttributes();for(let z in j)if(j[z].location>=0){let $=q[z],ee=Z[z];if(ee===void 0&&(z==="instanceMatrix"&&y.instanceMatrix&&(ee=y.instanceMatrix),z==="instanceColor"&&y.instanceColor&&(ee=y.instanceColor)),$===void 0||$.attribute!==ee||ee&&$.data!==ee.data)return!0;W++}return s.attributesNum!==W||s.index!==V}function x(y,P,B,V){let q={},Z=P.attributes,W=0,j=B.getAttributes();for(let z in j)if(j[z].location>=0){let $=Z[z];$===void 0&&(z==="instanceMatrix"&&y.instanceMatrix&&($=y.instanceMatrix),z==="instanceColor"&&y.instanceColor&&($=y.instanceColor));let ee={};ee.attribute=$,$&&$.data&&(ee.data=$.data),q[z]=ee,W++}s.attributes=q,s.attributesNum=W,s.index=V}function _(){let y=s.newAttributes;for(let P=0,B=y.length;P<B;P++)y[P]=0}function m(y){h(y,0)}function h(y,P){let B=s.newAttributes,V=s.enabledAttributes,q=s.attributeDivisors;B[y]=1,V[y]===0&&(i.enableVertexAttribArray(y),V[y]=1),q[y]!==P&&(i.vertexAttribDivisor(y,P),q[y]=P)}function A(){let y=s.newAttributes,P=s.enabledAttributes;for(let B=0,V=P.length;B<V;B++)P[B]!==y[B]&&(i.disableVertexAttribArray(B),P[B]=0)}function w(y,P,B,V,q,Z,W){W===!0?i.vertexAttribIPointer(y,P,B,q,Z):i.vertexAttribPointer(y,P,B,V,q,Z)}function M(y,P,B,V){_();let q=V.attributes,Z=B.getAttributes(),W=P.defaultAttributeValues;for(let j in Z){let z=Z[j];if(z.location>=0){let H=q[j];if(H===void 0&&(j==="instanceMatrix"&&y.instanceMatrix&&(H=y.instanceMatrix),j==="instanceColor"&&y.instanceColor&&(H=y.instanceColor)),H!==void 0){let $=H.normalized,ee=H.itemSize,ye=e.get(H);if(ye===void 0)continue;let Ee=ye.buffer,Ie=ye.type,Oe=ye.bytesPerElement,X=Ie===i.INT||Ie===i.UNSIGNED_INT||H.gpuType===wa;if(H.isInterleavedBufferAttribute){let K=H.data,de=K.stride,Ue=H.offset;if(K.isInstancedInterleavedBuffer){for(let we=0;we<z.locationSize;we++)h(z.location+we,K.meshPerAttribute);y.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let we=0;we<z.locationSize;we++)m(z.location+we);i.bindBuffer(i.ARRAY_BUFFER,Ee);for(let we=0;we<z.locationSize;we++)w(z.location+we,ee/z.locationSize,Ie,$,de*Oe,(Ue+ee/z.locationSize*we)*Oe,X)}else{if(H.isInstancedBufferAttribute){for(let K=0;K<z.locationSize;K++)h(z.location+K,H.meshPerAttribute);y.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let K=0;K<z.locationSize;K++)m(z.location+K);i.bindBuffer(i.ARRAY_BUFFER,Ee);for(let K=0;K<z.locationSize;K++)w(z.location+K,ee/z.locationSize,Ie,$,ee*Oe,ee/z.locationSize*K*Oe,X)}}else if(W!==void 0){let $=W[j];if($!==void 0)switch($.length){case 2:i.vertexAttrib2fv(z.location,$);break;case 3:i.vertexAttrib3fv(z.location,$);break;case 4:i.vertexAttrib4fv(z.location,$);break;default:i.vertexAttrib1fv(z.location,$)}}}}A()}function R(){C();for(let y in n){let P=n[y];for(let B in P){let V=P[B];for(let q in V)c(V[q].object),delete V[q];delete P[B]}delete n[y]}}function E(y){if(n[y.id]===void 0)return;let P=n[y.id];for(let B in P){let V=P[B];for(let q in V)c(V[q].object),delete V[q];delete P[B]}delete n[y.id]}function L(y){for(let P in n){let B=n[P];if(B[y.id]===void 0)continue;let V=B[y.id];for(let q in V)c(V[q].object),delete V[q];delete B[y.id]}}function C(){S(),a=!0,s!==r&&(s=r,l(s.object))}function S(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:C,resetDefaultState:S,dispose:R,releaseStatesOfGeometry:E,releaseStatesOfProgram:L,initAttributes:_,enableAttribute:m,disableUnusedAttributes:A}}function wm(i,e,t){let n;function r(l){n=l}function s(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let p=0;for(let x=0;x<u;x++)p+=c[x];t.update(p,n,1)}function f(l,c,u,d){if(u===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let x=0;x<l.length;x++)a(l[x],c[x],d[x]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,c,0,d,0,u);let x=0;for(let _=0;_<u;_++)x+=c[_]*d[_];t.update(x,n,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=f}function Am(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let L=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(L){return!(L!==sn&&n.convert(L)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(L){let C=L===rr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(L!==xn&&n.convert(L)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==An&&!C)}function f(L){if(L==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",c=f(l);c!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",c,"instead."),l=c);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),h=i.getParameter(i.MAX_VERTEX_ATTRIBS),A=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=x>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:f,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:x,maxTextureSize:_,maxCubemapSize:m,maxAttributes:h,maxVertexUniforms:A,maxVaryings:w,maxFragmentUniforms:M,vertexTextures:R,maxSamples:E}}function Tm(i){let e=this,t=null,n=0,r=!1,s=!1,a=new Sn,o=new Be,f={value:null,needsUpdate:!1};this.uniform=f,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||n!==0||r;return r=d,n=u.length,p},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){t=c(u,d,0)},this.setState=function(u,d,p){let x=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,h=i.get(u);if(!r||x===null||x.length===0||s&&!m)s?c(null):l();else{let A=s?0:n,w=A*4,M=h.clippingState||null;f.value=M,M=c(x,d,w,p);for(let R=0;R!==w;++R)M[R]=t[R];h.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=A}};function l(){f.value!==t&&(f.value=t,f.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function c(u,d,p,x){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=f.value,x!==!0||m===null){let h=p+_*4,A=d.matrixWorldInverse;o.getNormalMatrix(A),(m===null||m.length<h)&&(m=new Float32Array(h));for(let w=0,M=p;w!==_;++w,M+=4)a.copy(u[w]).applyMatrix4(A,o),a.normal.toArray(m,M),m[M+3]=a.constant}f.value=m,f.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function Em(i){let e=new WeakMap;function t(a,o){return o===Sa?a.mapping=wi:o===Ma&&(a.mapping=Ai),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Sa||o===Ma)if(e.has(a)){let f=e.get(a).texture;return t(f,a.mapping)}else{let f=a.image;if(f&&f.height>0){let l=new ea(f.height);return l.fromEquirectangularTexture(i,a),e.set(a,l),a.addEventListener("dispose",r),t(l.texture,a.mapping)}else return null}}return a}function r(a){let o=a.target;o.removeEventListener("dispose",r);let f=e.get(o);f!==void 0&&(e.delete(o),f.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var lr=4,eu=[.125,.215,.35,.446,.526,.582],Pi=20,wl=new Xr,tu=new He,Al=null,Tl=0,El=0,Cl=!1,Ri=(1+Math.sqrt(5))/2,or=1/Ri,nu=[new N(-Ri,or,0),new N(Ri,or,0),new N(-or,0,Ri),new N(or,0,Ri),new N(0,Ri,-or),new N(0,Ri,or),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],Cm=new N,oo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){let{size:a=256,position:o=Cm}=s;Al=this._renderer.getRenderTarget(),Tl=this._renderer.getActiveCubeFace(),El=this._renderer.getActiveMipmapLevel(),Cl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let f=this._allocateTargets();return f.depthBuffer=!0,this._sceneToCubeUV(e,n,r,f,o),t>0&&this._blur(f,0,0,t),this._applyPMREM(f),this._cleanup(f),f}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=su(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ru(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Al,Tl,El),this._renderer.xr.enabled=Cl,e.scissorTest=!1,so(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===wi||e.mapping===Ai?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Al=this._renderer.getRenderTarget(),Tl=this._renderer.getActiveCubeFace(),El=this._renderer.getActiveMipmapLevel(),Cl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:hn,minFilter:hn,generateMipmaps:!1,type:rr,format:sn,colorSpace:Mi,depthBuffer:!1},r=iu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=iu(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Rm(s)),this._blurMaterial=Pm(s,e,t)}return r}_compileMaterial(e){let t=new Ft(this._lodPlanes[0],e);this._renderer.compile(t,wl)}_sceneToCubeUV(e,t,n,r,s){let f=new Pt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,p=u.toneMapping;u.getClearColor(tu),u.toneMapping=kn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null));let _=new Ir({name:"PMREM.Background",side:Tt,depthWrite:!1,depthTest:!1}),m=new Ft(new er,_),h=!1,A=e.background;A?A.isColor&&(_.color.copy(A),e.background=null,h=!0):(_.color.copy(tu),h=!0);for(let w=0;w<6;w++){let M=w%3;M===0?(f.up.set(0,l[w],0),f.position.set(s.x,s.y,s.z),f.lookAt(s.x+c[w],s.y,s.z)):M===1?(f.up.set(0,0,l[w]),f.position.set(s.x,s.y,s.z),f.lookAt(s.x,s.y+c[w],s.z)):(f.up.set(0,l[w],0),f.position.set(s.x,s.y,s.z),f.lookAt(s.x,s.y,s.z+c[w]));let R=this._cubeSize;so(r,M*R,w>2?R:0,R,R),u.setRenderTarget(r),h&&u.render(m,f),u.render(e,f)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=p,u.autoClear=d,e.background=A}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===wi||e.mapping===Ai;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=su()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ru());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new Ft(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let f=this._cubeSize;so(t,0,0,3*f,2*f),n.setRenderTarget(t),n.render(a,wl)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=nu[(r-s-1)%nu.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,"latitudinal",s),this._halfBlur(a,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,a,o){let f=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=3,u=new Ft(this._lodPlanes[r],l),d=l.uniforms,p=this._sizeLods[n]-1,x=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*Pi-1),_=s/x,m=isFinite(s)?1+Math.floor(c*_):Pi;m>Pi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Pi}`);let h=[],A=0;for(let L=0;L<Pi;++L){let C=L/_,S=Math.exp(-C*C/2);h.push(S),L===0?A+=S:L<m&&(A+=2*S)}for(let L=0;L<h.length;L++)h[L]=h[L]/A;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=h,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:w}=this;d.dTheta.value=x,d.mipInt.value=w-n;let M=this._sizeLods[r],R=3*M*(r>w-lr?r-w+lr:0),E=4*(this._cubeSize-M);so(t,R,E,3*M,2*M),f.setRenderTarget(t),f.render(u,wl)}};function Rm(i){let e=[],t=[],n=[],r=i,s=i-lr+1+eu.length;for(let a=0;a<s;a++){let o=Math.pow(2,r);t.push(o);let f=1/o;a>i-lr?f=eu[a-i+lr-1]:a===0&&(f=0),n.push(f);let l=1/(o-2),c=-l,u=1+l,d=[c,c,u,c,u,u,c,c,u,u,c,u],p=6,x=6,_=3,m=2,h=1,A=new Float32Array(_*x*p),w=new Float32Array(m*x*p),M=new Float32Array(h*x*p);for(let E=0;E<p;E++){let L=E%3*2/3-1,C=E>2?0:-1,S=[L,C,0,L+2/3,C,0,L+2/3,C+1,0,L,C,0,L+2/3,C+1,0,L,C+1,0];A.set(S,_*x*E),w.set(d,m*x*E);let y=[E,E,E,E,E,E];M.set(y,h*x*E)}let R=new mn;R.setAttribute("position",new Xt(A,_)),R.setAttribute("uv",new Xt(w,m)),R.setAttribute("faceIndex",new Xt(M,h)),e.push(R),r>lr&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function iu(i,e,t){let n=new bn(i,e,t);return n.texture.mapping=Jr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function so(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function Pm(i,e,t){let n=new Float32Array(Pi),r=new N(0,1,0);return new kt({name:"SphericalGaussianBlur",defines:{n:Pi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Ol(),fragmentShader:`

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
		`,blending:On,depthTest:!1,depthWrite:!1})}function ru(){return new kt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ol(),fragmentShader:`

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
		`,blending:On,depthTest:!1,depthWrite:!1})}function su(){return new kt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ol(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:On,depthTest:!1,depthWrite:!1})}function Ol(){return`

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
	`}function Im(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let f=o.mapping,l=f===Sa||f===Ma,c=f===wi||f===Ai;if(l||c){let u=e.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new oo(i)),u=l?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let p=o.image;return l&&p&&p.height>0||c&&p&&r(p)?(t===null&&(t=new oo(i)),u=l?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",s),u.texture):null}}}return o}function r(o){let f=0,l=6;for(let c=0;c<l;c++)o[c]!==void 0&&f++;return f===l}function s(o){let f=o.target;f.removeEventListener("dispose",s);let l=e.get(f);l!==void 0&&(e.delete(f),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Lm(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&$i("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function Dm(i,e,t,n){let r={},s=new WeakMap;function a(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let x in d.attributes)e.remove(d.attributes[x]);d.removeEventListener("dispose",a),delete r[d.id];let p=s.get(d);p&&(e.remove(p),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return r[d.id]===!0||(d.addEventListener("dispose",a),r[d.id]=!0,t.memory.geometries++),d}function f(u){let d=u.attributes;for(let p in d)e.update(d[p],i.ARRAY_BUFFER)}function l(u){let d=[],p=u.index,x=u.attributes.position,_=0;if(p!==null){let A=p.array;_=p.version;for(let w=0,M=A.length;w<M;w+=3){let R=A[w+0],E=A[w+1],L=A[w+2];d.push(R,E,E,L,L,R)}}else if(x!==void 0){let A=x.array;_=x.version;for(let w=0,M=A.length/3-1;w<M;w+=3){let R=w+0,E=w+1,L=w+2;d.push(R,E,E,L,L,R)}}else return;let m=new(vl(d)?Dr:Lr)(d,1);m.version=_;let h=s.get(u);h&&e.remove(h),s.set(u,m)}function c(u){let d=s.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&l(u)}else l(u);return s.get(u)}return{get:o,update:f,getWireframeAttribute:c}}function Um(i,e,t){let n;function r(d){n=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function f(d,p){i.drawElements(n,p,s,d*a),t.update(p,n,1)}function l(d,p,x){x!==0&&(i.drawElementsInstanced(n,p,s,d*a,x),t.update(p,n,x))}function c(d,p,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,s,d,0,x);let m=0;for(let h=0;h<x;h++)m+=p[h];t.update(m,n,1)}function u(d,p,x,_){if(x===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let h=0;h<d.length;h++)l(d[h]/a,p[h],_[h]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,s,d,0,_,0,x);let h=0;for(let A=0;A<x;A++)h+=p[A]*_[A];t.update(h,n,1)}}this.setMode=r,this.setIndex=o,this.render=f,this.renderInstances=l,this.renderMultiDraw=c,this.renderMultiDrawInstances=u}function Fm(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function Nm(i,e,t){let n=new WeakMap,r=new dt;function s(a,o,f){let l=a.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=c!==void 0?c.length:0,d=n.get(o);if(d===void 0||d.count!==u){let S=function(){L.dispose(),n.delete(o),o.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],h=o.morphAttributes.normal||[],A=o.morphAttributes.color||[],w=0;p===!0&&(w=1),x===!0&&(w=2),_===!0&&(w=3);let M=o.attributes.position.count*w,R=1;M>e.maxTextureSize&&(R=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let E=new Float32Array(M*R*4*u),L=new Rr(E,M,R,u);L.type=An,L.needsUpdate=!0;let C=w*4;for(let y=0;y<u;y++){let P=m[y],B=h[y],V=A[y],q=M*R*4*y;for(let Z=0;Z<P.count;Z++){let W=Z*C;p===!0&&(r.fromBufferAttribute(P,Z),E[q+W+0]=r.x,E[q+W+1]=r.y,E[q+W+2]=r.z,E[q+W+3]=0),x===!0&&(r.fromBufferAttribute(B,Z),E[q+W+4]=r.x,E[q+W+5]=r.y,E[q+W+6]=r.z,E[q+W+7]=0),_===!0&&(r.fromBufferAttribute(V,Z),E[q+W+8]=r.x,E[q+W+9]=r.y,E[q+W+10]=r.z,E[q+W+11]=V.itemSize===4?r.w:1)}}d={count:u,texture:L,size:new Ke(M,R)},n.set(o,d),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)f.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let _=0;_<l.length;_++)p+=l[_];let x=o.morphTargetsRelative?1:1-p;f.getUniforms().setValue(i,"morphTargetBaseInfluence",x),f.getUniforms().setValue(i,"morphTargetInfluences",l)}f.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),f.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:s}}function Bm(i,e,t,n){let r=new WeakMap;function s(f){let l=n.render.frame,c=f.geometry,u=e.get(f,c);if(r.get(u)!==l&&(e.update(u),r.set(u,l)),f.isInstancedMesh&&(f.hasEventListener("dispose",o)===!1&&f.addEventListener("dispose",o),r.get(f)!==l&&(t.update(f.instanceMatrix,i.ARRAY_BUFFER),f.instanceColor!==null&&t.update(f.instanceColor,i.ARRAY_BUFFER),r.set(f,l))),f.isSkinnedMesh){let d=f.skeleton;r.get(d)!==l&&(d.update(),r.set(d,l))}return u}function a(){r=new WeakMap}function o(f){let l=f.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:a}}var wu=new Yt,au=new Or(1,1),Au=new Rr,Tu=new $s,Eu=new Fr,ou=[],lu=[],fu=new Float32Array(16),cu=new Float32Array(9),uu=new Float32Array(4);function cr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=ou[r];if(s===void 0&&(s=new Float32Array(r),ou[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function vt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function yt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function fo(i,e){let t=lu[e];t===void 0&&(t=new Int32Array(e),lu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Om(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function km(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vt(t,e))return;i.uniform2fv(this.addr,e),yt(t,e)}}function zm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(vt(t,e))return;i.uniform3fv(this.addr,e),yt(t,e)}}function Vm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vt(t,e))return;i.uniform4fv(this.addr,e),yt(t,e)}}function Hm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(vt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),yt(t,e)}else{if(vt(t,n))return;uu.set(n),i.uniformMatrix2fv(this.addr,!1,uu),yt(t,n)}}function Gm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(vt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),yt(t,e)}else{if(vt(t,n))return;cu.set(n),i.uniformMatrix3fv(this.addr,!1,cu),yt(t,n)}}function Wm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(vt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),yt(t,e)}else{if(vt(t,n))return;fu.set(n),i.uniformMatrix4fv(this.addr,!1,fu),yt(t,n)}}function qm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Xm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vt(t,e))return;i.uniform2iv(this.addr,e),yt(t,e)}}function Ym(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vt(t,e))return;i.uniform3iv(this.addr,e),yt(t,e)}}function Zm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vt(t,e))return;i.uniform4iv(this.addr,e),yt(t,e)}}function Jm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Km(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vt(t,e))return;i.uniform2uiv(this.addr,e),yt(t,e)}}function $m(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vt(t,e))return;i.uniform3uiv(this.addr,e),yt(t,e)}}function Qm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vt(t,e))return;i.uniform4uiv(this.addr,e),yt(t,e)}}function jm(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(au.compareFunction=gl,s=au):s=wu,t.setTexture2D(e||s,r)}function ex(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Tu,r)}function tx(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||Eu,r)}function nx(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Au,r)}function ix(i){switch(i){case 5126:return Om;case 35664:return km;case 35665:return zm;case 35666:return Vm;case 35674:return Hm;case 35675:return Gm;case 35676:return Wm;case 5124:case 35670:return qm;case 35667:case 35671:return Xm;case 35668:case 35672:return Ym;case 35669:case 35673:return Zm;case 5125:return Jm;case 36294:return Km;case 36295:return $m;case 36296:return Qm;case 35678:case 36198:case 36298:case 36306:case 35682:return jm;case 35679:case 36299:case 36307:return ex;case 35680:case 36300:case 36308:case 36293:return tx;case 36289:case 36303:case 36311:case 36292:return nx}}function rx(i,e){i.uniform1fv(this.addr,e)}function sx(i,e){let t=cr(e,this.size,2);i.uniform2fv(this.addr,t)}function ax(i,e){let t=cr(e,this.size,3);i.uniform3fv(this.addr,t)}function ox(i,e){let t=cr(e,this.size,4);i.uniform4fv(this.addr,t)}function lx(i,e){let t=cr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function fx(i,e){let t=cr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function cx(i,e){let t=cr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function ux(i,e){i.uniform1iv(this.addr,e)}function dx(i,e){i.uniform2iv(this.addr,e)}function hx(i,e){i.uniform3iv(this.addr,e)}function px(i,e){i.uniform4iv(this.addr,e)}function mx(i,e){i.uniform1uiv(this.addr,e)}function xx(i,e){i.uniform2uiv(this.addr,e)}function gx(i,e){i.uniform3uiv(this.addr,e)}function _x(i,e){i.uniform4uiv(this.addr,e)}function vx(i,e,t){let n=this.cache,r=e.length,s=fo(t,r);vt(n,s)||(i.uniform1iv(this.addr,s),yt(n,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||wu,s[a])}function yx(i,e,t){let n=this.cache,r=e.length,s=fo(t,r);vt(n,s)||(i.uniform1iv(this.addr,s),yt(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Tu,s[a])}function Sx(i,e,t){let n=this.cache,r=e.length,s=fo(t,r);vt(n,s)||(i.uniform1iv(this.addr,s),yt(n,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||Eu,s[a])}function Mx(i,e,t){let n=this.cache,r=e.length,s=fo(t,r);vt(n,s)||(i.uniform1iv(this.addr,s),yt(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Au,s[a])}function bx(i){switch(i){case 5126:return rx;case 35664:return sx;case 35665:return ax;case 35666:return ox;case 35674:return lx;case 35675:return fx;case 35676:return cx;case 5124:case 35670:return ux;case 35667:case 35671:return dx;case 35668:case 35672:return hx;case 35669:case 35673:return px;case 5125:return mx;case 36294:return xx;case 36295:return gx;case 36296:return _x;case 35678:case 36198:case 36298:case 36306:case 35682:return vx;case 35679:case 36299:case 36307:return yx;case 35680:case 36300:case 36308:case 36293:return Sx;case 36289:case 36303:case 36311:case 36292:return Mx}}var Pl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ix(t.type)}},Il=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=bx(t.type)}},Ll=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],n)}}},Rl=/(\w+)(\])?(\[|\.)?/g;function du(i,e){i.seq.push(e),i.map[e.id]=e}function wx(i,e,t){let n=i.name,r=n.length;for(Rl.lastIndex=0;;){let s=Rl.exec(n),a=Rl.lastIndex,o=s[1],f=s[2]==="]",l=s[3];if(f&&(o=o|0),l===void 0||l==="["&&a+2===r){du(t,l===void 0?new Pl(o,i,e):new Il(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new Ll(o),du(t,u)),t=u}}}var fr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);wx(s,a,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],f=n[o.id];f.needsUpdate!==!1&&o.setValue(e,f.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&n.push(a)}return n}};function hu(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Ax=37297,Tx=0;function Ex(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var pu=new Be;function Cx(i){Ye._getMatrix(pu,Ye.workingColorSpace,i);let e=`mat3( ${pu.elements.map(t=>t.toFixed(4))} )`;switch(Ye.getTransfer(i)){case Tr:return[e,"LinearTransferOETF"];case je:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function mu(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+Ex(i.getShaderSource(e),o)}else return s}function Rx(i,e){let t=Cx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Px(i,e){let t;switch(e){case Ic:t="Linear";break;case Lc:t="Reinhard";break;case Dc:t="Cineon";break;case Uc:t="ACESFilmic";break;case Nc:t="AgX";break;case Bc:t="Neutral";break;case Fc:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ao=new N;function Ix(){Ye.getLuminanceCoefficients(ao);let i=ao.x.toFixed(4),e=ao.y.toFixed(4),t=ao.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Lx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ns).join(`
`)}function Dx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Ux(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),a=s.name,o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function ns(i){return i!==""}function xu(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function gu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Fx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Dl(i){return i.replace(Fx,Bx)}var Nx=new Map;function Bx(i,e){let t=Ve[e];if(t===void 0){let n=Nx.get(e);if(n!==void 0)t=Ve[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Dl(t)}var Ox=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _u(i){return i.replace(Ox,kx)}function kx(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function vu(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function zx(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Zr?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===cc?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===wn&&(e="SHADOWMAP_TYPE_VSM"),e}function Vx(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case wi:case Ai:e="ENVMAP_TYPE_CUBE";break;case Jr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Hx(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Ai&&(e="ENVMAP_MODE_REFRACTION"),e}function Gx(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ya:e="ENVMAP_BLENDING_MULTIPLY";break;case Rc:e="ENVMAP_BLENDING_MIX";break;case Pc:e="ENVMAP_BLENDING_ADD";break}return e}function Wx(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function qx(i,e,t,n){let r=i.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,f=zx(t),l=Vx(t),c=Hx(t),u=Gx(t),d=Wx(t),p=Lx(t),x=Dx(s),_=r.createProgram(),m,h,A=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(ns).join(`
`),m.length>0&&(m+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(ns).join(`
`),h.length>0&&(h+=`
`)):(m=[vu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ns).join(`
`),h=[vu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==kn?"#define TONE_MAPPING":"",t.toneMapping!==kn?Ve.tonemapping_pars_fragment:"",t.toneMapping!==kn?Px("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ve.colorspace_pars_fragment,Rx("linearToOutputTexel",t.outputColorSpace),Ix(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ns).join(`
`)),a=Dl(a),a=xu(a,t),a=gu(a,t),o=Dl(o),o=xu(o,t),o=gu(o,t),a=_u(a),o=_u(o),t.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,h=["#define varying in",t.glslVersion===_l?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===_l?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);let w=A+m+a,M=A+h+o,R=hu(r,r.VERTEX_SHADER,w),E=hu(r,r.FRAGMENT_SHADER,M);r.attachShader(_,R),r.attachShader(_,E),t.index0AttributeName!==void 0?r.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function L(P){if(i.debug.checkShaderErrors){let B=r.getProgramInfoLog(_)||"",V=r.getShaderInfoLog(R)||"",q=r.getShaderInfoLog(E)||"",Z=B.trim(),W=V.trim(),j=q.trim(),z=!0,H=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,_,R,E);else{let $=mu(r,R,"vertex"),ee=mu(r,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+Z+`
`+$+`
`+ee)}else Z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Z):(W===""||j==="")&&(H=!1);H&&(P.diagnostics={runnable:z,programLog:Z,vertexShader:{log:W,prefix:m},fragmentShader:{log:j,prefix:h}})}r.deleteShader(R),r.deleteShader(E),C=new fr(r,_),S=Ux(r,_)}let C;this.getUniforms=function(){return C===void 0&&L(this),C};let S;this.getAttributes=function(){return S===void 0&&L(this),S};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=r.getProgramParameter(_,Ax)),y},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Tx++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=R,this.fragmentShader=E,this}var Xx=0,Ul=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Fl(e),t.set(e,n)),n}},Fl=class{constructor(e){this.id=Xx++,this.code=e,this.usedTimes=0}};function Yx(i,e,t,n,r,s,a){let o=new Pr,f=new Ul,l=new Set,c=[],u=r.logarithmicDepthBuffer,d=r.vertexTextures,p=r.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,y,P,B,V){let q=B.fog,Z=V.geometry,W=S.isMeshStandardMaterial?B.environment:null,j=(S.isMeshStandardMaterial?t:e).get(S.envMap||W),z=j&&j.mapping===Jr?j.image.height:null,H=x[S.type];S.precision!==null&&(p=r.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));let $=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,ee=$!==void 0?$.length:0,ye=0;Z.morphAttributes.position!==void 0&&(ye=1),Z.morphAttributes.normal!==void 0&&(ye=2),Z.morphAttributes.color!==void 0&&(ye=3);let Ee,Ie,Oe,X;if(H){let Qe=Tn[H];Ee=Qe.vertexShader,Ie=Qe.fragmentShader}else Ee=S.vertexShader,Ie=S.fragmentShader,f.update(S),Oe=f.getVertexShaderID(S),X=f.getFragmentShaderID(S);let K=i.getRenderTarget(),de=i.state.buffers.depth.getReversed(),Ue=V.isInstancedMesh===!0,we=V.isBatchedMesh===!0,Xe=!!S.map,Et=!!S.matcap,T=!!j,ot=!!S.aoMap,Ne=!!S.lightMap,Le=!!S.bumpMap,ge=!!S.normalMap,lt=!!S.displacementMap,_e=!!S.emissiveMap,ze=!!S.metalnessMap,Mt=!!S.roughnessMap,xt=S.anisotropy>0,b=S.clearcoat>0,g=S.dispersion>0,F=S.iridescence>0,Y=S.sheen>0,Q=S.transmission>0,G=xt&&!!S.anisotropyMap,be=b&&!!S.clearcoatMap,se=b&&!!S.clearcoatNormalMap,ve=b&&!!S.clearcoatRoughnessMap,Se=F&&!!S.iridescenceMap,ie=F&&!!S.iridescenceThicknessMap,ue=Y&&!!S.sheenColorMap,Re=Y&&!!S.sheenRoughnessMap,Me=!!S.specularMap,le=!!S.specularColorMap,ke=!!S.specularIntensityMap,I=Q&&!!S.transmissionMap,re=Q&&!!S.thicknessMap,ae=!!S.gradientMap,pe=!!S.alphaMap,te=S.alphaTest>0,J=!!S.alphaHash,xe=!!S.extensions,Fe=kn;S.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Fe=i.toneMapping);let it={shaderID:H,shaderType:S.type,shaderName:S.name,vertexShader:Ee,fragmentShader:Ie,defines:S.defines,customVertexShaderID:Oe,customFragmentShaderID:X,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:we,batchingColor:we&&V._colorsTexture!==null,instancing:Ue,instancingColor:Ue&&V.instanceColor!==null,instancingMorph:Ue&&V.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:K===null?i.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Mi,alphaToCoverage:!!S.alphaToCoverage,map:Xe,matcap:Et,envMap:T,envMapMode:T&&j.mapping,envMapCubeUVHeight:z,aoMap:ot,lightMap:Ne,bumpMap:Le,normalMap:ge,displacementMap:d&&lt,emissiveMap:_e,normalMapObjectSpace:ge&&S.normalMapType===Vc,normalMapTangentSpace:ge&&S.normalMapType===xl,metalnessMap:ze,roughnessMap:Mt,anisotropy:xt,anisotropyMap:G,clearcoat:b,clearcoatMap:be,clearcoatNormalMap:se,clearcoatRoughnessMap:ve,dispersion:g,iridescence:F,iridescenceMap:Se,iridescenceThicknessMap:ie,sheen:Y,sheenColorMap:ue,sheenRoughnessMap:Re,specularMap:Me,specularColorMap:le,specularIntensityMap:ke,transmission:Q,transmissionMap:I,thicknessMap:re,gradientMap:ae,opaque:S.transparent===!1&&S.blending===yi&&S.alphaToCoverage===!1,alphaMap:pe,alphaTest:te,alphaHash:J,combine:S.combine,mapUv:Xe&&_(S.map.channel),aoMapUv:ot&&_(S.aoMap.channel),lightMapUv:Ne&&_(S.lightMap.channel),bumpMapUv:Le&&_(S.bumpMap.channel),normalMapUv:ge&&_(S.normalMap.channel),displacementMapUv:lt&&_(S.displacementMap.channel),emissiveMapUv:_e&&_(S.emissiveMap.channel),metalnessMapUv:ze&&_(S.metalnessMap.channel),roughnessMapUv:Mt&&_(S.roughnessMap.channel),anisotropyMapUv:G&&_(S.anisotropyMap.channel),clearcoatMapUv:be&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:se&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ve&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Se&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:ie&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:Re&&_(S.sheenRoughnessMap.channel),specularMapUv:Me&&_(S.specularMap.channel),specularColorMapUv:le&&_(S.specularColorMap.channel),specularIntensityMapUv:ke&&_(S.specularIntensityMap.channel),transmissionMapUv:I&&_(S.transmissionMap.channel),thicknessMapUv:re&&_(S.thicknessMap.channel),alphaMapUv:pe&&_(S.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(ge||xt),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!Z.attributes.uv&&(Xe||pe),fog:!!q,useFog:S.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:de,skinning:V.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:ye,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:Fe,decodeVideoTexture:Xe&&S.map.isVideoTexture===!0&&Ye.getTransfer(S.map.colorSpace)===je,decodeVideoTextureEmissive:_e&&S.emissiveMap.isVideoTexture===!0&&Ye.getTransfer(S.emissiveMap.colorSpace)===je,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===zt,flipSided:S.side===Tt,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:xe&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(xe&&S.extensions.multiDraw===!0||we)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return it.vertexUv1s=l.has(1),it.vertexUv2s=l.has(2),it.vertexUv3s=l.has(3),l.clear(),it}function h(S){let y=[];if(S.shaderID?y.push(S.shaderID):(y.push(S.customVertexShaderID),y.push(S.customFragmentShaderID)),S.defines!==void 0)for(let P in S.defines)y.push(P),y.push(S.defines[P]);return S.isRawShaderMaterial===!1&&(A(y,S),w(y,S),y.push(i.outputColorSpace)),y.push(S.customProgramCacheKey),y.join()}function A(S,y){S.push(y.precision),S.push(y.outputColorSpace),S.push(y.envMapMode),S.push(y.envMapCubeUVHeight),S.push(y.mapUv),S.push(y.alphaMapUv),S.push(y.lightMapUv),S.push(y.aoMapUv),S.push(y.bumpMapUv),S.push(y.normalMapUv),S.push(y.displacementMapUv),S.push(y.emissiveMapUv),S.push(y.metalnessMapUv),S.push(y.roughnessMapUv),S.push(y.anisotropyMapUv),S.push(y.clearcoatMapUv),S.push(y.clearcoatNormalMapUv),S.push(y.clearcoatRoughnessMapUv),S.push(y.iridescenceMapUv),S.push(y.iridescenceThicknessMapUv),S.push(y.sheenColorMapUv),S.push(y.sheenRoughnessMapUv),S.push(y.specularMapUv),S.push(y.specularColorMapUv),S.push(y.specularIntensityMapUv),S.push(y.transmissionMapUv),S.push(y.thicknessMapUv),S.push(y.combine),S.push(y.fogExp2),S.push(y.sizeAttenuation),S.push(y.morphTargetsCount),S.push(y.morphAttributeCount),S.push(y.numDirLights),S.push(y.numPointLights),S.push(y.numSpotLights),S.push(y.numSpotLightMaps),S.push(y.numHemiLights),S.push(y.numRectAreaLights),S.push(y.numDirLightShadows),S.push(y.numPointLightShadows),S.push(y.numSpotLightShadows),S.push(y.numSpotLightShadowsWithMaps),S.push(y.numLightProbes),S.push(y.shadowMapType),S.push(y.toneMapping),S.push(y.numClippingPlanes),S.push(y.numClipIntersection),S.push(y.depthPacking)}function w(S,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),y.gradientMap&&o.enable(22),S.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),S.push(o.mask)}function M(S){let y=x[S.type],P;if(y){let B=Tn[y];P=Qc.clone(B.uniforms)}else P=S.uniforms;return P}function R(S,y){let P;for(let B=0,V=c.length;B<V;B++){let q=c[B];if(q.cacheKey===y){P=q,++P.usedTimes;break}}return P===void 0&&(P=new qx(i,y,S,s),c.push(P)),P}function E(S){if(--S.usedTimes===0){let y=c.indexOf(S);c[y]=c[c.length-1],c.pop(),S.destroy()}}function L(S){f.remove(S)}function C(){f.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:M,acquireProgram:R,releaseProgram:E,releaseShaderCache:L,programs:c,dispose:C}}function Zx(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,f){i.get(a)[o]=f}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function Jx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function yu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Su(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(u,d,p,x,_,m){let h=i[e];return h===void 0?(h={id:u.id,object:u,geometry:d,material:p,groupOrder:x,renderOrder:u.renderOrder,z:_,group:m},i[e]=h):(h.id=u.id,h.object=u,h.geometry=d,h.material=p,h.groupOrder=x,h.renderOrder=u.renderOrder,h.z=_,h.group=m),e++,h}function o(u,d,p,x,_,m){let h=a(u,d,p,x,_,m);p.transmission>0?n.push(h):p.transparent===!0?r.push(h):t.push(h)}function f(u,d,p,x,_,m){let h=a(u,d,p,x,_,m);p.transmission>0?n.unshift(h):p.transparent===!0?r.unshift(h):t.unshift(h)}function l(u,d){t.length>1&&t.sort(u||Jx),n.length>1&&n.sort(d||yu),r.length>1&&r.sort(d||yu)}function c(){for(let u=e,d=i.length;u<d;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:o,unshift:f,finish:c,sort:l}}function Kx(){let i=new WeakMap;function e(n,r){let s=i.get(n),a;return s===void 0?(a=new Su,i.set(n,[a])):r>=s.length?(a=new Su,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function $x(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new N,color:new He};break;case"SpotLight":t={position:new N,direction:new N,color:new He,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new He,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new He,groundColor:new He};break;case"RectAreaLight":t={color:new He,position:new N,halfWidth:new N,halfHeight:new N};break}return i[e.id]=t,t}}}function Qx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var jx=0;function eg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function tg(i){let e=new $x,t=Qx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new N);let r=new N,s=new gt,a=new gt;function o(l){let c=0,u=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let p=0,x=0,_=0,m=0,h=0,A=0,w=0,M=0,R=0,E=0,L=0;l.sort(eg);for(let S=0,y=l.length;S<y;S++){let P=l[S],B=P.color,V=P.intensity,q=P.distance,Z=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)c+=B.r*V,u+=B.g*V,d+=B.b*V;else if(P.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(P.sh.coefficients[W],V);L++}else if(P.isDirectionalLight){let W=e.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let j=P.shadow,z=t.get(P);z.shadowIntensity=j.intensity,z.shadowBias=j.bias,z.shadowNormalBias=j.normalBias,z.shadowRadius=j.radius,z.shadowMapSize=j.mapSize,n.directionalShadow[p]=z,n.directionalShadowMap[p]=Z,n.directionalShadowMatrix[p]=P.shadow.matrix,A++}n.directional[p]=W,p++}else if(P.isSpotLight){let W=e.get(P);W.position.setFromMatrixPosition(P.matrixWorld),W.color.copy(B).multiplyScalar(V),W.distance=q,W.coneCos=Math.cos(P.angle),W.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),W.decay=P.decay,n.spot[_]=W;let j=P.shadow;if(P.map&&(n.spotLightMap[R]=P.map,R++,j.updateMatrices(P),P.castShadow&&E++),n.spotLightMatrix[_]=j.matrix,P.castShadow){let z=t.get(P);z.shadowIntensity=j.intensity,z.shadowBias=j.bias,z.shadowNormalBias=j.normalBias,z.shadowRadius=j.radius,z.shadowMapSize=j.mapSize,n.spotShadow[_]=z,n.spotShadowMap[_]=Z,M++}_++}else if(P.isRectAreaLight){let W=e.get(P);W.color.copy(B).multiplyScalar(V),W.halfWidth.set(P.width*.5,0,0),W.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=W,m++}else if(P.isPointLight){let W=e.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),W.distance=P.distance,W.decay=P.decay,P.castShadow){let j=P.shadow,z=t.get(P);z.shadowIntensity=j.intensity,z.shadowBias=j.bias,z.shadowNormalBias=j.normalBias,z.shadowRadius=j.radius,z.shadowMapSize=j.mapSize,z.shadowCameraNear=j.camera.near,z.shadowCameraFar=j.camera.far,n.pointShadow[x]=z,n.pointShadowMap[x]=Z,n.pointShadowMatrix[x]=P.shadow.matrix,w++}n.point[x]=W,x++}else if(P.isHemisphereLight){let W=e.get(P);W.skyColor.copy(P.color).multiplyScalar(V),W.groundColor.copy(P.groundColor).multiplyScalar(V),n.hemi[h]=W,h++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=oe.LTC_FLOAT_1,n.rectAreaLTC2=oe.LTC_FLOAT_2):(n.rectAreaLTC1=oe.LTC_HALF_1,n.rectAreaLTC2=oe.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=u,n.ambient[2]=d;let C=n.hash;(C.directionalLength!==p||C.pointLength!==x||C.spotLength!==_||C.rectAreaLength!==m||C.hemiLength!==h||C.numDirectionalShadows!==A||C.numPointShadows!==w||C.numSpotShadows!==M||C.numSpotMaps!==R||C.numLightProbes!==L)&&(n.directional.length=p,n.spot.length=_,n.rectArea.length=m,n.point.length=x,n.hemi.length=h,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=A,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=M+R-E,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=L,C.directionalLength=p,C.pointLength=x,C.spotLength=_,C.rectAreaLength=m,C.hemiLength=h,C.numDirectionalShadows=A,C.numPointShadows=w,C.numSpotShadows=M,C.numSpotMaps=R,C.numLightProbes=L,n.version=jx++)}function f(l,c){let u=0,d=0,p=0,x=0,_=0,m=c.matrixWorldInverse;for(let h=0,A=l.length;h<A;h++){let w=l[h];if(w.isDirectionalLight){let M=n.directional[u];M.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(m),u++}else if(w.isSpotLight){let M=n.spot[p];M.position.setFromMatrixPosition(w.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(m),p++}else if(w.isRectAreaLight){let M=n.rectArea[x];M.position.setFromMatrixPosition(w.matrixWorld),M.position.applyMatrix4(m),a.identity(),s.copy(w.matrixWorld),s.premultiply(m),a.extractRotation(s),M.halfWidth.set(w.width*.5,0,0),M.halfHeight.set(0,w.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),x++}else if(w.isPointLight){let M=n.point[d];M.position.setFromMatrixPosition(w.matrixWorld),M.position.applyMatrix4(m),d++}else if(w.isHemisphereLight){let M=n.hemi[_];M.direction.setFromMatrixPosition(w.matrixWorld),M.direction.transformDirection(m),_++}}}return{setup:o,setupView:f,state:n}}function Mu(i){let e=new tg(i),t=[],n=[];function r(c){l.camera=c,t.length=0,n.length=0}function s(c){t.push(c)}function a(c){n.push(c)}function o(){e.setup(t)}function f(c){e.setupView(t,c)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:o,setupLightsView:f,pushLight:s,pushShadow:a}}function ng(i){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new Mu(i),e.set(r,[o])):s>=a.length?(o=new Mu(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var ig=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,rg=`uniform sampler2D shadow_pass;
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
}`;function sg(i,e,t){let n=new nr,r=new Ke,s=new Ke,a=new dt,o=new ta({depthPacking:zc}),f=new na,l={},c=t.maxTextureSize,u={[Fn]:Tt,[Tt]:Fn,[zt]:zt},d=new kt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ke},radius:{value:4}},vertexShader:ig,fragmentShader:rg}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let x=new mn;x.setAttribute("position",new Xt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ft(x,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zr;let h=this.type;this.render=function(E,L,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let S=i.getRenderTarget(),y=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),B=i.state;B.setBlending(On),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let V=h!==wn&&this.type===wn,q=h===wn&&this.type!==wn;for(let Z=0,W=E.length;Z<W;Z++){let j=E[Z],z=j.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;r.copy(z.mapSize);let H=z.getFrameExtents();if(r.multiply(H),s.copy(z.mapSize),(r.x>c||r.y>c)&&(r.x>c&&(s.x=Math.floor(c/H.x),r.x=s.x*H.x,z.mapSize.x=s.x),r.y>c&&(s.y=Math.floor(c/H.y),r.y=s.y*H.y,z.mapSize.y=s.y)),z.map===null||V===!0||q===!0){let ee=this.type!==wn?{minFilter:rn,magFilter:rn}:{};z.map!==null&&z.map.dispose(),z.map=new bn(r.x,r.y,ee),z.map.texture.name=j.name+".shadowMap",z.camera.updateProjectionMatrix()}i.setRenderTarget(z.map),i.clear();let $=z.getViewportCount();for(let ee=0;ee<$;ee++){let ye=z.getViewport(ee);a.set(s.x*ye.x,s.y*ye.y,s.x*ye.z,s.y*ye.w),B.viewport(a),z.updateMatrices(j,ee),n=z.getFrustum(),M(L,C,z.camera,j,this.type)}z.isPointLightShadow!==!0&&this.type===wn&&A(z,C),z.needsUpdate=!1}h=this.type,m.needsUpdate=!1,i.setRenderTarget(S,y,P)};function A(E,L){let C=e.update(_);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new bn(r.x,r.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(L,null,C,d,_,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(L,null,C,p,_,null)}function w(E,L,C,S){let y=null,P=C.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(P!==void 0)y=P;else if(y=C.isPointLight===!0?f:o,i.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0||L.alphaToCoverage===!0){let B=y.uuid,V=L.uuid,q=l[B];q===void 0&&(q={},l[B]=q);let Z=q[V];Z===void 0&&(Z=y.clone(),q[V]=Z,L.addEventListener("dispose",R)),y=Z}if(y.visible=L.visible,y.wireframe=L.wireframe,S===wn?y.side=L.shadowSide!==null?L.shadowSide:L.side:y.side=L.shadowSide!==null?L.shadowSide:u[L.side],y.alphaMap=L.alphaMap,y.alphaTest=L.alphaToCoverage===!0?.5:L.alphaTest,y.map=L.map,y.clipShadows=L.clipShadows,y.clippingPlanes=L.clippingPlanes,y.clipIntersection=L.clipIntersection,y.displacementMap=L.displacementMap,y.displacementScale=L.displacementScale,y.displacementBias=L.displacementBias,y.wireframeLinewidth=L.wireframeLinewidth,y.linewidth=L.linewidth,C.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let B=i.properties.get(y);B.light=C}return y}function M(E,L,C,S,y){if(E.visible===!1)return;if(E.layers.test(L.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&y===wn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,E.matrixWorld);let V=e.update(E),q=E.material;if(Array.isArray(q)){let Z=V.groups;for(let W=0,j=Z.length;W<j;W++){let z=Z[W],H=q[z.materialIndex];if(H&&H.visible){let $=w(E,H,S,y);E.onBeforeShadow(i,E,L,C,V,$,z),i.renderBufferDirect(C,null,V,$,E,z),E.onAfterShadow(i,E,L,C,V,$,z)}}}else if(q.visible){let Z=w(E,q,S,y);E.onBeforeShadow(i,E,L,C,V,Z,null),i.renderBufferDirect(C,null,V,Z,E,null),E.onAfterShadow(i,E,L,C,V,Z,null)}}let B=E.children;for(let V=0,q=B.length;V<q;V++)M(B[V],L,C,S,y)}function R(E){E.target.removeEventListener("dispose",R);for(let C in l){let S=l[C],y=E.target.uuid;y in S&&(S[y].dispose(),delete S[y])}}}var ag={[ha]:pa,[ma]:_a,[xa]:va,[Si]:ga,[pa]:ha,[_a]:ma,[va]:xa,[ga]:Si};function og(i,e){function t(){let I=!1,re=new dt,ae=null,pe=new dt(0,0,0,0);return{setMask:function(te){ae!==te&&!I&&(i.colorMask(te,te,te,te),ae=te)},setLocked:function(te){I=te},setClear:function(te,J,xe,Fe,it){it===!0&&(te*=Fe,J*=Fe,xe*=Fe),re.set(te,J,xe,Fe),pe.equals(re)===!1&&(i.clearColor(te,J,xe,Fe),pe.copy(re))},reset:function(){I=!1,ae=null,pe.set(-1,0,0,0)}}}function n(){let I=!1,re=!1,ae=null,pe=null,te=null;return{setReversed:function(J){if(re!==J){let xe=e.get("EXT_clip_control");J?xe.clipControlEXT(xe.LOWER_LEFT_EXT,xe.ZERO_TO_ONE_EXT):xe.clipControlEXT(xe.LOWER_LEFT_EXT,xe.NEGATIVE_ONE_TO_ONE_EXT),re=J;let Fe=te;te=null,this.setClear(Fe)}},getReversed:function(){return re},setTest:function(J){J?K(i.DEPTH_TEST):de(i.DEPTH_TEST)},setMask:function(J){ae!==J&&!I&&(i.depthMask(J),ae=J)},setFunc:function(J){if(re&&(J=ag[J]),pe!==J){switch(J){case ha:i.depthFunc(i.NEVER);break;case pa:i.depthFunc(i.ALWAYS);break;case ma:i.depthFunc(i.LESS);break;case Si:i.depthFunc(i.LEQUAL);break;case xa:i.depthFunc(i.EQUAL);break;case ga:i.depthFunc(i.GEQUAL);break;case _a:i.depthFunc(i.GREATER);break;case va:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}pe=J}},setLocked:function(J){I=J},setClear:function(J){te!==J&&(re&&(J=1-J),i.clearDepth(J),te=J)},reset:function(){I=!1,ae=null,pe=null,te=null,re=!1}}}function r(){let I=!1,re=null,ae=null,pe=null,te=null,J=null,xe=null,Fe=null,it=null;return{setTest:function(Qe){I||(Qe?K(i.STENCIL_TEST):de(i.STENCIL_TEST))},setMask:function(Qe){re!==Qe&&!I&&(i.stencilMask(Qe),re=Qe)},setFunc:function(Qe,Cn,yn){(ae!==Qe||pe!==Cn||te!==yn)&&(i.stencilFunc(Qe,Cn,yn),ae=Qe,pe=Cn,te=yn)},setOp:function(Qe,Cn,yn){(J!==Qe||xe!==Cn||Fe!==yn)&&(i.stencilOp(Qe,Cn,yn),J=Qe,xe=Cn,Fe=yn)},setLocked:function(Qe){I=Qe},setClear:function(Qe){it!==Qe&&(i.clearStencil(Qe),it=Qe)},reset:function(){I=!1,re=null,ae=null,pe=null,te=null,J=null,xe=null,Fe=null,it=null}}}let s=new t,a=new n,o=new r,f=new WeakMap,l=new WeakMap,c={},u={},d=new WeakMap,p=[],x=null,_=!1,m=null,h=null,A=null,w=null,M=null,R=null,E=null,L=new He(0,0,0),C=0,S=!1,y=null,P=null,B=null,V=null,q=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,j=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(z)[1]),W=j>=1):z.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),W=j>=2);let H=null,$={},ee=i.getParameter(i.SCISSOR_BOX),ye=i.getParameter(i.VIEWPORT),Ee=new dt().fromArray(ee),Ie=new dt().fromArray(ye);function Oe(I,re,ae,pe){let te=new Uint8Array(4),J=i.createTexture();i.bindTexture(I,J),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let xe=0;xe<ae;xe++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(re,0,i.RGBA,1,1,pe,0,i.RGBA,i.UNSIGNED_BYTE,te):i.texImage2D(re+xe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,te);return J}let X={};X[i.TEXTURE_2D]=Oe(i.TEXTURE_2D,i.TEXTURE_2D,1),X[i.TEXTURE_CUBE_MAP]=Oe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[i.TEXTURE_2D_ARRAY]=Oe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),X[i.TEXTURE_3D]=Oe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),K(i.DEPTH_TEST),a.setFunc(Si),Le(!1),ge(il),K(i.CULL_FACE),ot(On);function K(I){c[I]!==!0&&(i.enable(I),c[I]=!0)}function de(I){c[I]!==!1&&(i.disable(I),c[I]=!1)}function Ue(I,re){return u[I]!==re?(i.bindFramebuffer(I,re),u[I]=re,I===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=re),I===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=re),!0):!1}function we(I,re){let ae=p,pe=!1;if(I){ae=d.get(re),ae===void 0&&(ae=[],d.set(re,ae));let te=I.textures;if(ae.length!==te.length||ae[0]!==i.COLOR_ATTACHMENT0){for(let J=0,xe=te.length;J<xe;J++)ae[J]=i.COLOR_ATTACHMENT0+J;ae.length=te.length,pe=!0}}else ae[0]!==i.BACK&&(ae[0]=i.BACK,pe=!0);pe&&i.drawBuffers(ae)}function Xe(I){return x!==I?(i.useProgram(I),x=I,!0):!1}let Et={[ni]:i.FUNC_ADD,[dc]:i.FUNC_SUBTRACT,[hc]:i.FUNC_REVERSE_SUBTRACT};Et[pc]=i.MIN,Et[mc]=i.MAX;let T={[xc]:i.ZERO,[gc]:i.ONE,[_c]:i.SRC_COLOR,[Gs]:i.SRC_ALPHA,[wc]:i.SRC_ALPHA_SATURATE,[Mc]:i.DST_COLOR,[yc]:i.DST_ALPHA,[vc]:i.ONE_MINUS_SRC_COLOR,[Ws]:i.ONE_MINUS_SRC_ALPHA,[bc]:i.ONE_MINUS_DST_COLOR,[Sc]:i.ONE_MINUS_DST_ALPHA,[Ac]:i.CONSTANT_COLOR,[Tc]:i.ONE_MINUS_CONSTANT_COLOR,[Ec]:i.CONSTANT_ALPHA,[Cc]:i.ONE_MINUS_CONSTANT_ALPHA};function ot(I,re,ae,pe,te,J,xe,Fe,it,Qe){if(I===On){_===!0&&(de(i.BLEND),_=!1);return}if(_===!1&&(K(i.BLEND),_=!0),I!==uc){if(I!==m||Qe!==S){if((h!==ni||M!==ni)&&(i.blendEquation(i.FUNC_ADD),h=ni,M=ni),Qe)switch(I){case yi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case rl:i.blendFunc(i.ONE,i.ONE);break;case sl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case al:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case yi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case rl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case sl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case al:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}A=null,w=null,R=null,E=null,L.set(0,0,0),C=0,m=I,S=Qe}return}te=te||re,J=J||ae,xe=xe||pe,(re!==h||te!==M)&&(i.blendEquationSeparate(Et[re],Et[te]),h=re,M=te),(ae!==A||pe!==w||J!==R||xe!==E)&&(i.blendFuncSeparate(T[ae],T[pe],T[J],T[xe]),A=ae,w=pe,R=J,E=xe),(Fe.equals(L)===!1||it!==C)&&(i.blendColor(Fe.r,Fe.g,Fe.b,it),L.copy(Fe),C=it),m=I,S=!1}function Ne(I,re){I.side===zt?de(i.CULL_FACE):K(i.CULL_FACE);let ae=I.side===Tt;re&&(ae=!ae),Le(ae),I.blending===yi&&I.transparent===!1?ot(On):ot(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),s.setMask(I.colorWrite);let pe=I.stencilWrite;o.setTest(pe),pe&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),_e(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?K(i.SAMPLE_ALPHA_TO_COVERAGE):de(i.SAMPLE_ALPHA_TO_COVERAGE)}function Le(I){y!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),y=I)}function ge(I){I!==lc?(K(i.CULL_FACE),I!==P&&(I===il?i.cullFace(i.BACK):I===fc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):de(i.CULL_FACE),P=I}function lt(I){I!==B&&(W&&i.lineWidth(I),B=I)}function _e(I,re,ae){I?(K(i.POLYGON_OFFSET_FILL),(V!==re||q!==ae)&&(i.polygonOffset(re,ae),V=re,q=ae)):de(i.POLYGON_OFFSET_FILL)}function ze(I){I?K(i.SCISSOR_TEST):de(i.SCISSOR_TEST)}function Mt(I){I===void 0&&(I=i.TEXTURE0+Z-1),H!==I&&(i.activeTexture(I),H=I)}function xt(I,re,ae){ae===void 0&&(H===null?ae=i.TEXTURE0+Z-1:ae=H);let pe=$[ae];pe===void 0&&(pe={type:void 0,texture:void 0},$[ae]=pe),(pe.type!==I||pe.texture!==re)&&(H!==ae&&(i.activeTexture(ae),H=ae),i.bindTexture(I,re||X[I]),pe.type=I,pe.texture=re)}function b(){let I=$[H];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function g(){try{i.compressedTexImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function F(){try{i.compressedTexImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Y(){try{i.texSubImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Q(){try{i.texSubImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function G(){try{i.compressedTexSubImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function be(){try{i.compressedTexSubImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function se(){try{i.texStorage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ve(){try{i.texStorage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Se(){try{i.texImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ie(){try{i.texImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ue(I){Ee.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),Ee.copy(I))}function Re(I){Ie.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),Ie.copy(I))}function Me(I,re){let ae=l.get(re);ae===void 0&&(ae=new WeakMap,l.set(re,ae));let pe=ae.get(I);pe===void 0&&(pe=i.getUniformBlockIndex(re,I.name),ae.set(I,pe))}function le(I,re){let pe=l.get(re).get(I);f.get(re)!==pe&&(i.uniformBlockBinding(re,pe,I.__bindingPointIndex),f.set(re,pe))}function ke(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),c={},H=null,$={},u={},d=new WeakMap,p=[],x=null,_=!1,m=null,h=null,A=null,w=null,M=null,R=null,E=null,L=new He(0,0,0),C=0,S=!1,y=null,P=null,B=null,V=null,q=null,Ee.set(0,0,i.canvas.width,i.canvas.height),Ie.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:K,disable:de,bindFramebuffer:Ue,drawBuffers:we,useProgram:Xe,setBlending:ot,setMaterial:Ne,setFlipSided:Le,setCullFace:ge,setLineWidth:lt,setPolygonOffset:_e,setScissorTest:ze,activeTexture:Mt,bindTexture:xt,unbindTexture:b,compressedTexImage2D:g,compressedTexImage3D:F,texImage2D:Se,texImage3D:ie,updateUBOMapping:Me,uniformBlockBinding:le,texStorage2D:se,texStorage3D:ve,texSubImage2D:Y,texSubImage3D:Q,compressedTexSubImage2D:G,compressedTexSubImage3D:be,scissor:ue,viewport:Re,reset:ke}}function lg(i,e,t,n,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,f=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ke,c=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(b,g){return p?new OffscreenCanvas(b,g):Cr("canvas")}function _(b,g,F){let Y=1,Q=xt(b);if((Q.width>F||Q.height>F)&&(Y=F/Math.max(Q.width,Q.height)),Y<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){let G=Math.floor(Y*Q.width),be=Math.floor(Y*Q.height);u===void 0&&(u=x(G,be));let se=g?x(G,be):u;return se.width=G,se.height=be,se.getContext("2d").drawImage(b,0,0,G,be),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+G+"x"+be+")."),se}else return"data"in b&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),b;return b}function m(b){return b.generateMipmaps}function h(b){i.generateMipmap(b)}function A(b){return b.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?i.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(b,g,F,Y,Q=!1){if(b!==null){if(i[b]!==void 0)return i[b];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let G=g;if(g===i.RED&&(F===i.FLOAT&&(G=i.R32F),F===i.HALF_FLOAT&&(G=i.R16F),F===i.UNSIGNED_BYTE&&(G=i.R8)),g===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(G=i.R8UI),F===i.UNSIGNED_SHORT&&(G=i.R16UI),F===i.UNSIGNED_INT&&(G=i.R32UI),F===i.BYTE&&(G=i.R8I),F===i.SHORT&&(G=i.R16I),F===i.INT&&(G=i.R32I)),g===i.RG&&(F===i.FLOAT&&(G=i.RG32F),F===i.HALF_FLOAT&&(G=i.RG16F),F===i.UNSIGNED_BYTE&&(G=i.RG8)),g===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(G=i.RG8UI),F===i.UNSIGNED_SHORT&&(G=i.RG16UI),F===i.UNSIGNED_INT&&(G=i.RG32UI),F===i.BYTE&&(G=i.RG8I),F===i.SHORT&&(G=i.RG16I),F===i.INT&&(G=i.RG32I)),g===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(G=i.RGB8UI),F===i.UNSIGNED_SHORT&&(G=i.RGB16UI),F===i.UNSIGNED_INT&&(G=i.RGB32UI),F===i.BYTE&&(G=i.RGB8I),F===i.SHORT&&(G=i.RGB16I),F===i.INT&&(G=i.RGB32I)),g===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(G=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(G=i.RGBA16UI),F===i.UNSIGNED_INT&&(G=i.RGBA32UI),F===i.BYTE&&(G=i.RGBA8I),F===i.SHORT&&(G=i.RGBA16I),F===i.INT&&(G=i.RGBA32I)),g===i.RGB&&(F===i.UNSIGNED_INT_5_9_9_9_REV&&(G=i.RGB9_E5),F===i.UNSIGNED_INT_10F_11F_11F_REV&&(G=i.R11F_G11F_B10F)),g===i.RGBA){let be=Q?Tr:Ye.getTransfer(Y);F===i.FLOAT&&(G=i.RGBA32F),F===i.HALF_FLOAT&&(G=i.RGBA16F),F===i.UNSIGNED_BYTE&&(G=be===je?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT_4_4_4_4&&(G=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(G=i.RGB5_A1)}return(G===i.R16F||G===i.R32F||G===i.RG16F||G===i.RG32F||G===i.RGBA16F||G===i.RGBA32F)&&e.get("EXT_color_buffer_float"),G}function M(b,g){let F;return b?g===null||g===li||g===sr?F=i.DEPTH24_STENCIL8:g===An?F=i.DEPTH32F_STENCIL8:g===ir&&(F=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):g===null||g===li||g===sr?F=i.DEPTH_COMPONENT24:g===An?F=i.DEPTH_COMPONENT32F:g===ir&&(F=i.DEPTH_COMPONENT16),F}function R(b,g){return m(b)===!0||b.isFramebufferTexture&&b.minFilter!==rn&&b.minFilter!==hn?Math.log2(Math.max(g.width,g.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?g.mipmaps.length:1}function E(b){let g=b.target;g.removeEventListener("dispose",E),C(g),g.isVideoTexture&&c.delete(g)}function L(b){let g=b.target;g.removeEventListener("dispose",L),y(g)}function C(b){let g=n.get(b);if(g.__webglInit===void 0)return;let F=b.source,Y=d.get(F);if(Y){let Q=Y[g.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&S(b),Object.keys(Y).length===0&&d.delete(F)}n.remove(b)}function S(b){let g=n.get(b);i.deleteTexture(g.__webglTexture);let F=b.source,Y=d.get(F);delete Y[g.__cacheKey],a.memory.textures--}function y(b){let g=n.get(b);if(b.depthTexture&&(b.depthTexture.dispose(),n.remove(b.depthTexture)),b.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(g.__webglFramebuffer[Y]))for(let Q=0;Q<g.__webglFramebuffer[Y].length;Q++)i.deleteFramebuffer(g.__webglFramebuffer[Y][Q]);else i.deleteFramebuffer(g.__webglFramebuffer[Y]);g.__webglDepthbuffer&&i.deleteRenderbuffer(g.__webglDepthbuffer[Y])}else{if(Array.isArray(g.__webglFramebuffer))for(let Y=0;Y<g.__webglFramebuffer.length;Y++)i.deleteFramebuffer(g.__webglFramebuffer[Y]);else i.deleteFramebuffer(g.__webglFramebuffer);if(g.__webglDepthbuffer&&i.deleteRenderbuffer(g.__webglDepthbuffer),g.__webglMultisampledFramebuffer&&i.deleteFramebuffer(g.__webglMultisampledFramebuffer),g.__webglColorRenderbuffer)for(let Y=0;Y<g.__webglColorRenderbuffer.length;Y++)g.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(g.__webglColorRenderbuffer[Y]);g.__webglDepthRenderbuffer&&i.deleteRenderbuffer(g.__webglDepthRenderbuffer)}let F=b.textures;for(let Y=0,Q=F.length;Y<Q;Y++){let G=n.get(F[Y]);G.__webglTexture&&(i.deleteTexture(G.__webglTexture),a.memory.textures--),n.remove(F[Y])}n.remove(b)}let P=0;function B(){P=0}function V(){let b=P;return b>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+r.maxTextures),P+=1,b}function q(b){let g=[];return g.push(b.wrapS),g.push(b.wrapT),g.push(b.wrapR||0),g.push(b.magFilter),g.push(b.minFilter),g.push(b.anisotropy),g.push(b.internalFormat),g.push(b.format),g.push(b.type),g.push(b.generateMipmaps),g.push(b.premultiplyAlpha),g.push(b.flipY),g.push(b.unpackAlignment),g.push(b.colorSpace),g.join()}function Z(b,g){let F=n.get(b);if(b.isVideoTexture&&ze(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&F.__version!==b.version){let Y=b.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(F,b,g);return}}else b.isExternalTexture&&(F.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+g)}function W(b,g){let F=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&F.__version!==b.version){X(F,b,g);return}t.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+g)}function j(b,g){let F=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&F.__version!==b.version){X(F,b,g);return}t.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+g)}function z(b,g){let F=n.get(b);if(b.version>0&&F.__version!==b.version){K(F,b,g);return}t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+g)}let H={[qs]:i.REPEAT,[ti]:i.CLAMP_TO_EDGE,[Xs]:i.MIRRORED_REPEAT},$={[rn]:i.NEAREST,[Oc]:i.NEAREST_MIPMAP_NEAREST,[Kr]:i.NEAREST_MIPMAP_LINEAR,[hn]:i.LINEAR,[ba]:i.LINEAR_MIPMAP_NEAREST,[oi]:i.LINEAR_MIPMAP_LINEAR},ee={[Hc]:i.NEVER,[Zc]:i.ALWAYS,[Gc]:i.LESS,[gl]:i.LEQUAL,[Wc]:i.EQUAL,[Yc]:i.GEQUAL,[qc]:i.GREATER,[Xc]:i.NOTEQUAL};function ye(b,g){if(g.type===An&&e.has("OES_texture_float_linear")===!1&&(g.magFilter===hn||g.magFilter===ba||g.magFilter===Kr||g.magFilter===oi||g.minFilter===hn||g.minFilter===ba||g.minFilter===Kr||g.minFilter===oi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(b,i.TEXTURE_WRAP_S,H[g.wrapS]),i.texParameteri(b,i.TEXTURE_WRAP_T,H[g.wrapT]),(b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY)&&i.texParameteri(b,i.TEXTURE_WRAP_R,H[g.wrapR]),i.texParameteri(b,i.TEXTURE_MAG_FILTER,$[g.magFilter]),i.texParameteri(b,i.TEXTURE_MIN_FILTER,$[g.minFilter]),g.compareFunction&&(i.texParameteri(b,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(b,i.TEXTURE_COMPARE_FUNC,ee[g.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(g.magFilter===rn||g.minFilter!==Kr&&g.minFilter!==oi||g.type===An&&e.has("OES_texture_float_linear")===!1)return;if(g.anisotropy>1||n.get(g).__currentAnisotropy){let F=e.get("EXT_texture_filter_anisotropic");i.texParameterf(b,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(g.anisotropy,r.getMaxAnisotropy())),n.get(g).__currentAnisotropy=g.anisotropy}}}function Ee(b,g){let F=!1;b.__webglInit===void 0&&(b.__webglInit=!0,g.addEventListener("dispose",E));let Y=g.source,Q=d.get(Y);Q===void 0&&(Q={},d.set(Y,Q));let G=q(g);if(G!==b.__cacheKey){Q[G]===void 0&&(Q[G]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,F=!0),Q[G].usedTimes++;let be=Q[b.__cacheKey];be!==void 0&&(Q[b.__cacheKey].usedTimes--,be.usedTimes===0&&S(g)),b.__cacheKey=G,b.__webglTexture=Q[G].texture}return F}function Ie(b,g,F){return Math.floor(Math.floor(b/F)/g)}function Oe(b,g,F,Y){let G=b.updateRanges;if(G.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,g.width,g.height,F,Y,g.data);else{G.sort((ie,ue)=>ie.start-ue.start);let be=0;for(let ie=1;ie<G.length;ie++){let ue=G[be],Re=G[ie],Me=ue.start+ue.count,le=Ie(Re.start,g.width,4),ke=Ie(ue.start,g.width,4);Re.start<=Me+1&&le===ke&&Ie(Re.start+Re.count-1,g.width,4)===le?ue.count=Math.max(ue.count,Re.start+Re.count-ue.start):(++be,G[be]=Re)}G.length=be+1;let se=i.getParameter(i.UNPACK_ROW_LENGTH),ve=i.getParameter(i.UNPACK_SKIP_PIXELS),Se=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,g.width);for(let ie=0,ue=G.length;ie<ue;ie++){let Re=G[ie],Me=Math.floor(Re.start/4),le=Math.ceil(Re.count/4),ke=Me%g.width,I=Math.floor(Me/g.width),re=le,ae=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,ke),i.pixelStorei(i.UNPACK_SKIP_ROWS,I),t.texSubImage2D(i.TEXTURE_2D,0,ke,I,re,ae,F,Y,g.data)}b.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,se),i.pixelStorei(i.UNPACK_SKIP_PIXELS,ve),i.pixelStorei(i.UNPACK_SKIP_ROWS,Se)}}function X(b,g,F){let Y=i.TEXTURE_2D;(g.isDataArrayTexture||g.isCompressedArrayTexture)&&(Y=i.TEXTURE_2D_ARRAY),g.isData3DTexture&&(Y=i.TEXTURE_3D);let Q=Ee(b,g),G=g.source;t.bindTexture(Y,b.__webglTexture,i.TEXTURE0+F);let be=n.get(G);if(G.version!==be.__version||Q===!0){t.activeTexture(i.TEXTURE0+F);let se=Ye.getPrimaries(Ye.workingColorSpace),ve=g.colorSpace===zn?null:Ye.getPrimaries(g.colorSpace),Se=g.colorSpace===zn||se===ve?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,g.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,g.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);let ie=_(g.image,!1,r.maxTextureSize);ie=Mt(g,ie);let ue=s.convert(g.format,g.colorSpace),Re=s.convert(g.type),Me=w(g.internalFormat,ue,Re,g.colorSpace,g.isVideoTexture);ye(Y,g);let le,ke=g.mipmaps,I=g.isVideoTexture!==!0,re=be.__version===void 0||Q===!0,ae=G.dataReady,pe=R(g,ie);if(g.isDepthTexture)Me=M(g.format===ar,g.type),re&&(I?t.texStorage2D(i.TEXTURE_2D,1,Me,ie.width,ie.height):t.texImage2D(i.TEXTURE_2D,0,Me,ie.width,ie.height,0,ue,Re,null));else if(g.isDataTexture)if(ke.length>0){I&&re&&t.texStorage2D(i.TEXTURE_2D,pe,Me,ke[0].width,ke[0].height);for(let te=0,J=ke.length;te<J;te++)le=ke[te],I?ae&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,le.width,le.height,ue,Re,le.data):t.texImage2D(i.TEXTURE_2D,te,Me,le.width,le.height,0,ue,Re,le.data);g.generateMipmaps=!1}else I?(re&&t.texStorage2D(i.TEXTURE_2D,pe,Me,ie.width,ie.height),ae&&Oe(g,ie,ue,Re)):t.texImage2D(i.TEXTURE_2D,0,Me,ie.width,ie.height,0,ue,Re,ie.data);else if(g.isCompressedTexture)if(g.isCompressedArrayTexture){I&&re&&t.texStorage3D(i.TEXTURE_2D_ARRAY,pe,Me,ke[0].width,ke[0].height,ie.depth);for(let te=0,J=ke.length;te<J;te++)if(le=ke[te],g.format!==sn)if(ue!==null)if(I){if(ae)if(g.layerUpdates.size>0){let xe=bl(le.width,le.height,g.format,g.type);for(let Fe of g.layerUpdates){let it=le.data.subarray(Fe*xe/le.data.BYTES_PER_ELEMENT,(Fe+1)*xe/le.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,Fe,le.width,le.height,1,ue,it)}g.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,le.width,le.height,ie.depth,ue,le.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,te,Me,le.width,le.height,ie.depth,0,le.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else I?ae&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,le.width,le.height,ie.depth,ue,Re,le.data):t.texImage3D(i.TEXTURE_2D_ARRAY,te,Me,le.width,le.height,ie.depth,0,ue,Re,le.data)}else{I&&re&&t.texStorage2D(i.TEXTURE_2D,pe,Me,ke[0].width,ke[0].height);for(let te=0,J=ke.length;te<J;te++)le=ke[te],g.format!==sn?ue!==null?I?ae&&t.compressedTexSubImage2D(i.TEXTURE_2D,te,0,0,le.width,le.height,ue,le.data):t.compressedTexImage2D(i.TEXTURE_2D,te,Me,le.width,le.height,0,le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):I?ae&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,le.width,le.height,ue,Re,le.data):t.texImage2D(i.TEXTURE_2D,te,Me,le.width,le.height,0,ue,Re,le.data)}else if(g.isDataArrayTexture)if(I){if(re&&t.texStorage3D(i.TEXTURE_2D_ARRAY,pe,Me,ie.width,ie.height,ie.depth),ae)if(g.layerUpdates.size>0){let te=bl(ie.width,ie.height,g.format,g.type);for(let J of g.layerUpdates){let xe=ie.data.subarray(J*te/ie.data.BYTES_PER_ELEMENT,(J+1)*te/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,J,ie.width,ie.height,1,ue,Re,xe)}g.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,ue,Re,ie.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Me,ie.width,ie.height,ie.depth,0,ue,Re,ie.data);else if(g.isData3DTexture)I?(re&&t.texStorage3D(i.TEXTURE_3D,pe,Me,ie.width,ie.height,ie.depth),ae&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,ue,Re,ie.data)):t.texImage3D(i.TEXTURE_3D,0,Me,ie.width,ie.height,ie.depth,0,ue,Re,ie.data);else if(g.isFramebufferTexture){if(re)if(I)t.texStorage2D(i.TEXTURE_2D,pe,Me,ie.width,ie.height);else{let te=ie.width,J=ie.height;for(let xe=0;xe<pe;xe++)t.texImage2D(i.TEXTURE_2D,xe,Me,te,J,0,ue,Re,null),te>>=1,J>>=1}}else if(ke.length>0){if(I&&re){let te=xt(ke[0]);t.texStorage2D(i.TEXTURE_2D,pe,Me,te.width,te.height)}for(let te=0,J=ke.length;te<J;te++)le=ke[te],I?ae&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,ue,Re,le):t.texImage2D(i.TEXTURE_2D,te,Me,ue,Re,le);g.generateMipmaps=!1}else if(I){if(re){let te=xt(ie);t.texStorage2D(i.TEXTURE_2D,pe,Me,te.width,te.height)}ae&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ue,Re,ie)}else t.texImage2D(i.TEXTURE_2D,0,Me,ue,Re,ie);m(g)&&h(Y),be.__version=G.version,g.onUpdate&&g.onUpdate(g)}b.__version=g.version}function K(b,g,F){if(g.image.length!==6)return;let Y=Ee(b,g),Q=g.source;t.bindTexture(i.TEXTURE_CUBE_MAP,b.__webglTexture,i.TEXTURE0+F);let G=n.get(Q);if(Q.version!==G.__version||Y===!0){t.activeTexture(i.TEXTURE0+F);let be=Ye.getPrimaries(Ye.workingColorSpace),se=g.colorSpace===zn?null:Ye.getPrimaries(g.colorSpace),ve=g.colorSpace===zn||be===se?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,g.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,g.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve);let Se=g.isCompressedTexture||g.image[0].isCompressedTexture,ie=g.image[0]&&g.image[0].isDataTexture,ue=[];for(let J=0;J<6;J++)!Se&&!ie?ue[J]=_(g.image[J],!0,r.maxCubemapSize):ue[J]=ie?g.image[J].image:g.image[J],ue[J]=Mt(g,ue[J]);let Re=ue[0],Me=s.convert(g.format,g.colorSpace),le=s.convert(g.type),ke=w(g.internalFormat,Me,le,g.colorSpace),I=g.isVideoTexture!==!0,re=G.__version===void 0||Y===!0,ae=Q.dataReady,pe=R(g,Re);ye(i.TEXTURE_CUBE_MAP,g);let te;if(Se){I&&re&&t.texStorage2D(i.TEXTURE_CUBE_MAP,pe,ke,Re.width,Re.height);for(let J=0;J<6;J++){te=ue[J].mipmaps;for(let xe=0;xe<te.length;xe++){let Fe=te[xe];g.format!==sn?Me!==null?I?ae&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,xe,0,0,Fe.width,Fe.height,Me,Fe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,xe,ke,Fe.width,Fe.height,0,Fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):I?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,xe,0,0,Fe.width,Fe.height,Me,le,Fe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,xe,ke,Fe.width,Fe.height,0,Me,le,Fe.data)}}}else{if(te=g.mipmaps,I&&re){te.length>0&&pe++;let J=xt(ue[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,pe,ke,J.width,J.height)}for(let J=0;J<6;J++)if(ie){I?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,ue[J].width,ue[J].height,Me,le,ue[J].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,ke,ue[J].width,ue[J].height,0,Me,le,ue[J].data);for(let xe=0;xe<te.length;xe++){let it=te[xe].image[J].image;I?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,xe+1,0,0,it.width,it.height,Me,le,it.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,xe+1,ke,it.width,it.height,0,Me,le,it.data)}}else{I?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Me,le,ue[J]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,ke,Me,le,ue[J]);for(let xe=0;xe<te.length;xe++){let Fe=te[xe];I?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,xe+1,0,0,Me,le,Fe.image[J]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,xe+1,ke,Me,le,Fe.image[J])}}}m(g)&&h(i.TEXTURE_CUBE_MAP),G.__version=Q.version,g.onUpdate&&g.onUpdate(g)}b.__version=g.version}function de(b,g,F,Y,Q,G){let be=s.convert(F.format,F.colorSpace),se=s.convert(F.type),ve=w(F.internalFormat,be,se,F.colorSpace),Se=n.get(g),ie=n.get(F);if(ie.__renderTarget=g,!Se.__hasExternalTextures){let ue=Math.max(1,g.width>>G),Re=Math.max(1,g.height>>G);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?t.texImage3D(Q,G,ve,ue,Re,g.depth,0,be,se,null):t.texImage2D(Q,G,ve,ue,Re,0,be,se,null)}t.bindFramebuffer(i.FRAMEBUFFER,b),_e(g)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,Q,ie.__webglTexture,0,lt(g)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Y,Q,ie.__webglTexture,G),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ue(b,g,F){if(i.bindRenderbuffer(i.RENDERBUFFER,b),g.depthBuffer){let Y=g.depthTexture,Q=Y&&Y.isDepthTexture?Y.type:null,G=M(g.stencilBuffer,Q),be=g.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=lt(g);_e(g)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,se,G,g.width,g.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,se,G,g.width,g.height):i.renderbufferStorage(i.RENDERBUFFER,G,g.width,g.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,be,i.RENDERBUFFER,b)}else{let Y=g.textures;for(let Q=0;Q<Y.length;Q++){let G=Y[Q],be=s.convert(G.format,G.colorSpace),se=s.convert(G.type),ve=w(G.internalFormat,be,se,G.colorSpace),Se=lt(g);F&&_e(g)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Se,ve,g.width,g.height):_e(g)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Se,ve,g.width,g.height):i.renderbufferStorage(i.RENDERBUFFER,ve,g.width,g.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function we(b,g){if(g&&g.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,b),!(g.depthTexture&&g.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Y=n.get(g.depthTexture);Y.__renderTarget=g,(!Y.__webglTexture||g.depthTexture.image.width!==g.width||g.depthTexture.image.height!==g.height)&&(g.depthTexture.image.width=g.width,g.depthTexture.image.height=g.height,g.depthTexture.needsUpdate=!0),Z(g.depthTexture,0);let Q=Y.__webglTexture,G=lt(g);if(g.depthTexture.format===Ki)_e(g)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0,G):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0);else if(g.depthTexture.format===ar)_e(g)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0,G):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Xe(b){let g=n.get(b),F=b.isWebGLCubeRenderTarget===!0;if(g.__boundDepthTexture!==b.depthTexture){let Y=b.depthTexture;if(g.__depthDisposeCallback&&g.__depthDisposeCallback(),Y){let Q=()=>{delete g.__boundDepthTexture,delete g.__depthDisposeCallback,Y.removeEventListener("dispose",Q)};Y.addEventListener("dispose",Q),g.__depthDisposeCallback=Q}g.__boundDepthTexture=Y}if(b.depthTexture&&!g.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");let Y=b.texture.mipmaps;Y&&Y.length>0?we(g.__webglFramebuffer[0],b):we(g.__webglFramebuffer,b)}else if(F){g.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer[Y]),g.__webglDepthbuffer[Y]===void 0)g.__webglDepthbuffer[Y]=i.createRenderbuffer(),Ue(g.__webglDepthbuffer[Y],b,!1);else{let Q=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,G=g.__webglDepthbuffer[Y];i.bindRenderbuffer(i.RENDERBUFFER,G),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,G)}}else{let Y=b.texture.mipmaps;if(Y&&Y.length>0?t.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer),g.__webglDepthbuffer===void 0)g.__webglDepthbuffer=i.createRenderbuffer(),Ue(g.__webglDepthbuffer,b,!1);else{let Q=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,G=g.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,G),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,G)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Et(b,g,F){let Y=n.get(b);g!==void 0&&de(Y.__webglFramebuffer,b,b.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&Xe(b)}function T(b){let g=b.texture,F=n.get(b),Y=n.get(g);b.addEventListener("dispose",L);let Q=b.textures,G=b.isWebGLCubeRenderTarget===!0,be=Q.length>1;if(be||(Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture()),Y.__version=g.version,a.memory.textures++),G){F.__webglFramebuffer=[];for(let se=0;se<6;se++)if(g.mipmaps&&g.mipmaps.length>0){F.__webglFramebuffer[se]=[];for(let ve=0;ve<g.mipmaps.length;ve++)F.__webglFramebuffer[se][ve]=i.createFramebuffer()}else F.__webglFramebuffer[se]=i.createFramebuffer()}else{if(g.mipmaps&&g.mipmaps.length>0){F.__webglFramebuffer=[];for(let se=0;se<g.mipmaps.length;se++)F.__webglFramebuffer[se]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(be)for(let se=0,ve=Q.length;se<ve;se++){let Se=n.get(Q[se]);Se.__webglTexture===void 0&&(Se.__webglTexture=i.createTexture(),a.memory.textures++)}if(b.samples>0&&_e(b)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let se=0;se<Q.length;se++){let ve=Q[se];F.__webglColorRenderbuffer[se]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[se]);let Se=s.convert(ve.format,ve.colorSpace),ie=s.convert(ve.type),ue=w(ve.internalFormat,Se,ie,ve.colorSpace,b.isXRRenderTarget===!0),Re=lt(b);i.renderbufferStorageMultisample(i.RENDERBUFFER,Re,ue,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.RENDERBUFFER,F.__webglColorRenderbuffer[se])}i.bindRenderbuffer(i.RENDERBUFFER,null),b.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),Ue(F.__webglDepthRenderbuffer,b,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(G){t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),ye(i.TEXTURE_CUBE_MAP,g);for(let se=0;se<6;se++)if(g.mipmaps&&g.mipmaps.length>0)for(let ve=0;ve<g.mipmaps.length;ve++)de(F.__webglFramebuffer[se][ve],b,g,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+se,ve);else de(F.__webglFramebuffer[se],b,g,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);m(g)&&h(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(be){for(let se=0,ve=Q.length;se<ve;se++){let Se=Q[se],ie=n.get(Se),ue=i.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(ue=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ue,ie.__webglTexture),ye(ue,Se),de(F.__webglFramebuffer,b,Se,i.COLOR_ATTACHMENT0+se,ue,0),m(Se)&&h(ue)}t.unbindTexture()}else{let se=i.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(se=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(se,Y.__webglTexture),ye(se,g),g.mipmaps&&g.mipmaps.length>0)for(let ve=0;ve<g.mipmaps.length;ve++)de(F.__webglFramebuffer[ve],b,g,i.COLOR_ATTACHMENT0,se,ve);else de(F.__webglFramebuffer,b,g,i.COLOR_ATTACHMENT0,se,0);m(g)&&h(se),t.unbindTexture()}b.depthBuffer&&Xe(b)}function ot(b){let g=b.textures;for(let F=0,Y=g.length;F<Y;F++){let Q=g[F];if(m(Q)){let G=A(b),be=n.get(Q).__webglTexture;t.bindTexture(G,be),h(G),t.unbindTexture()}}}let Ne=[],Le=[];function ge(b){if(b.samples>0){if(_e(b)===!1){let g=b.textures,F=b.width,Y=b.height,Q=i.COLOR_BUFFER_BIT,G=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=n.get(b),se=g.length>1;if(se)for(let Se=0;Se<g.length;Se++)t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,be.__webglMultisampledFramebuffer);let ve=b.texture.mipmaps;ve&&ve.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let Se=0;Se<g.length;Se++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),se){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,be.__webglColorRenderbuffer[Se]);let ie=n.get(g[Se]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ie,0)}i.blitFramebuffer(0,0,F,Y,0,0,F,Y,Q,i.NEAREST),f===!0&&(Ne.length=0,Le.length=0,Ne.push(i.COLOR_ATTACHMENT0+Se),b.depthBuffer&&b.resolveDepthBuffer===!1&&(Ne.push(G),Le.push(G),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Le)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ne))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),se)for(let Se=0;Se<g.length;Se++){t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,be.__webglColorRenderbuffer[Se]);let ie=n.get(g[Se]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,ie,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.resolveDepthBuffer===!1&&f){let g=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[g])}}}function lt(b){return Math.min(r.maxSamples,b.samples)}function _e(b){let g=n.get(b);return b.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&g.__useRenderToTexture!==!1}function ze(b){let g=a.render.frame;c.get(b)!==g&&(c.set(b,g),b.update())}function Mt(b,g){let F=b.colorSpace,Y=b.format,Q=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||F!==Mi&&F!==zn&&(Ye.getTransfer(F)===je?(Y!==sn||Q!==xn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),g}function xt(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(l.width=b.naturalWidth||b.width,l.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(l.width=b.displayWidth,l.height=b.displayHeight):(l.width=b.width,l.height=b.height),l}this.allocateTextureUnit=V,this.resetTextureUnits=B,this.setTexture2D=Z,this.setTexture2DArray=W,this.setTexture3D=j,this.setTextureCube=z,this.rebindTextures=Et,this.setupRenderTarget=T,this.updateRenderTargetMipmap=ot,this.updateMultisampleRenderTarget=ge,this.setupDepthRenderbuffer=Xe,this.setupFrameBufferTexture=de,this.useMultisampledRTT=_e}function fg(i,e){function t(n,r=zn){let s,a=Ye.getTransfer(r);if(n===xn)return i.UNSIGNED_BYTE;if(n===Aa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ta)return i.UNSIGNED_SHORT_5_5_5_1;if(n===cl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ul)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ll)return i.BYTE;if(n===fl)return i.SHORT;if(n===ir)return i.UNSIGNED_SHORT;if(n===wa)return i.INT;if(n===li)return i.UNSIGNED_INT;if(n===An)return i.FLOAT;if(n===rr)return i.HALF_FLOAT;if(n===dl)return i.ALPHA;if(n===hl)return i.RGB;if(n===sn)return i.RGBA;if(n===Ki)return i.DEPTH_COMPONENT;if(n===ar)return i.DEPTH_STENCIL;if(n===pl)return i.RED;if(n===Ea)return i.RED_INTEGER;if(n===ml)return i.RG;if(n===Ca)return i.RG_INTEGER;if(n===Ra)return i.RGBA_INTEGER;if(n===$r||n===Qr||n===jr||n===es)if(a===je)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===$r)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Qr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===jr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===es)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===$r)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Qr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===jr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===es)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Pa||n===Ia||n===La||n===Da)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Pa)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ia)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===La)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Da)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ua||n===Fa||n===Na)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Ua||n===Fa)return a===je?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Na)return a===je?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ba||n===Oa||n===ka||n===za||n===Va||n===Ha||n===Ga||n===Wa||n===qa||n===Xa||n===Ya||n===Za||n===Ja||n===Ka)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Ba)return a===je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Oa)return a===je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ka)return a===je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===za)return a===je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Va)return a===je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ha)return a===je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ga)return a===je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Wa)return a===je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===qa)return a===je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Xa)return a===je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ya)return a===je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Za)return a===je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ja)return a===je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ka)return a===je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===$a||n===Qa||n===ja)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===$a)return a===je?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Qa)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ja)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===eo||n===to||n===no||n===io)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===eo)return s.COMPRESSED_RED_RGTC1_EXT;if(n===to)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===no)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===io)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===sr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var cg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ug=`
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

}`,Nl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new kr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new kt({vertexShader:cg,fragmentShader:ug,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ft(new zr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Bl=class extends Nn{constructor(e,t){super();let n=this,r=null,s=1,a=null,o="local-floor",f=1,l=null,c=null,u=null,d=null,p=null,x=null,_=typeof XRWebGLBinding<"u",m=new Nl,h={},A=t.getContextAttributes(),w=null,M=null,R=[],E=[],L=new Ke,C=null,S=new Pt;S.viewport=new dt;let y=new Pt;y.viewport=new dt;let P=[S,y],B=new da,V=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let K=R[X];return K===void 0&&(K=new tr,R[X]=K),K.getTargetRaySpace()},this.getControllerGrip=function(X){let K=R[X];return K===void 0&&(K=new tr,R[X]=K),K.getGripSpace()},this.getHand=function(X){let K=R[X];return K===void 0&&(K=new tr,R[X]=K),K.getHandSpace()};function Z(X){let K=E.indexOf(X.inputSource);if(K===-1)return;let de=R[K];de!==void 0&&(de.update(X.inputSource,X.frame,l||a),de.dispatchEvent({type:X.type,data:X.inputSource}))}function W(){r.removeEventListener("select",Z),r.removeEventListener("selectstart",Z),r.removeEventListener("selectend",Z),r.removeEventListener("squeeze",Z),r.removeEventListener("squeezestart",Z),r.removeEventListener("squeezeend",Z),r.removeEventListener("end",W),r.removeEventListener("inputsourceschange",j);for(let X=0;X<R.length;X++){let K=E[X];K!==null&&(E[X]=null,R[X].disconnect(K))}V=null,q=null,m.reset();for(let X in h)delete h[X];e.setRenderTarget(w),p=null,d=null,u=null,r=null,M=null,Oe.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){s=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return x},this.getSession=function(){return r},this.setSession=async function(X){if(r=X,r!==null){if(w=e.getRenderTarget(),r.addEventListener("select",Z),r.addEventListener("selectstart",Z),r.addEventListener("selectend",Z),r.addEventListener("squeeze",Z),r.addEventListener("squeezestart",Z),r.addEventListener("squeezeend",Z),r.addEventListener("end",W),r.addEventListener("inputsourceschange",j),A.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(L),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let de=null,Ue=null,we=null;A.depth&&(we=A.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,de=A.stencil?ar:Ki,Ue=A.stencil?sr:li);let Xe={colorFormat:t.RGBA8,depthFormat:we,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(Xe),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new bn(d.textureWidth,d.textureHeight,{format:sn,type:xn,depthTexture:new Or(d.textureWidth,d.textureHeight,Ue,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:A.stencil,colorSpace:e.outputColorSpace,samples:A.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let de={antialias:A.antialias,alpha:!0,depth:A.depth,stencil:A.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,de),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new bn(p.framebufferWidth,p.framebufferHeight,{format:sn,type:xn,colorSpace:e.outputColorSpace,stencilBuffer:A.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(f),l=null,a=await r.requestReferenceSpace(o),Oe.setContext(r),Oe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function j(X){for(let K=0;K<X.removed.length;K++){let de=X.removed[K],Ue=E.indexOf(de);Ue>=0&&(E[Ue]=null,R[Ue].disconnect(de))}for(let K=0;K<X.added.length;K++){let de=X.added[K],Ue=E.indexOf(de);if(Ue===-1){for(let Xe=0;Xe<R.length;Xe++)if(Xe>=E.length){E.push(de),Ue=Xe;break}else if(E[Xe]===null){E[Xe]=de,Ue=Xe;break}if(Ue===-1)break}let we=R[Ue];we&&we.connect(de)}}let z=new N,H=new N;function $(X,K,de){z.setFromMatrixPosition(K.matrixWorld),H.setFromMatrixPosition(de.matrixWorld);let Ue=z.distanceTo(H),we=K.projectionMatrix.elements,Xe=de.projectionMatrix.elements,Et=we[14]/(we[10]-1),T=we[14]/(we[10]+1),ot=(we[9]+1)/we[5],Ne=(we[9]-1)/we[5],Le=(we[8]-1)/we[0],ge=(Xe[8]+1)/Xe[0],lt=Et*Le,_e=Et*ge,ze=Ue/(-Le+ge),Mt=ze*-Le;if(K.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Mt),X.translateZ(ze),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),we[10]===-1)X.projectionMatrix.copy(K.projectionMatrix),X.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{let xt=Et+ze,b=T+ze,g=lt-Mt,F=_e+(Ue-Mt),Y=ot*T/b*xt,Q=Ne*T/b*xt;X.projectionMatrix.makePerspective(g,F,Y,Q,xt,b),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function ee(X,K){K===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(K.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(r===null)return;let K=X.near,de=X.far;m.texture!==null&&(m.depthNear>0&&(K=m.depthNear),m.depthFar>0&&(de=m.depthFar)),B.near=y.near=S.near=K,B.far=y.far=S.far=de,(V!==B.near||q!==B.far)&&(r.updateRenderState({depthNear:B.near,depthFar:B.far}),V=B.near,q=B.far),B.layers.mask=X.layers.mask|6,S.layers.mask=B.layers.mask&3,y.layers.mask=B.layers.mask&5;let Ue=X.parent,we=B.cameras;ee(B,Ue);for(let Xe=0;Xe<we.length;Xe++)ee(we[Xe],Ue);we.length===2?$(B,S,y):B.projectionMatrix.copy(S.projectionMatrix),ye(X,B,Ue)};function ye(X,K,de){de===null?X.matrix.copy(K.matrixWorld):(X.matrix.copy(de.matrixWorld),X.matrix.invert(),X.matrix.multiply(K.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(K.projectionMatrix),X.projectionMatrixInverse.copy(K.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Zs*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(d===null&&p===null))return f},this.setFoveation=function(X){f=X,d!==null&&(d.fixedFoveation=X),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=X)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(B)},this.getCameraTexture=function(X){return h[X]};let Ee=null;function Ie(X,K){if(c=K.getViewerPose(l||a),x=K,c!==null){let de=c.views;p!==null&&(e.setRenderTargetFramebuffer(M,p.framebuffer),e.setRenderTarget(M));let Ue=!1;de.length!==B.cameras.length&&(B.cameras.length=0,Ue=!0);for(let T=0;T<de.length;T++){let ot=de[T],Ne=null;if(p!==null)Ne=p.getViewport(ot);else{let ge=u.getViewSubImage(d,ot);Ne=ge.viewport,T===0&&(e.setRenderTargetTextures(M,ge.colorTexture,ge.depthStencilTexture),e.setRenderTarget(M))}let Le=P[T];Le===void 0&&(Le=new Pt,Le.layers.enable(T),Le.viewport=new dt,P[T]=Le),Le.matrix.fromArray(ot.transform.matrix),Le.matrix.decompose(Le.position,Le.quaternion,Le.scale),Le.projectionMatrix.fromArray(ot.projectionMatrix),Le.projectionMatrixInverse.copy(Le.projectionMatrix).invert(),Le.viewport.set(Ne.x,Ne.y,Ne.width,Ne.height),T===0&&(B.matrix.copy(Le.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),Ue===!0&&B.cameras.push(Le)}let we=r.enabledFeatures;if(we&&we.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let T=u.getDepthInformation(de[0]);T&&T.isValid&&T.texture&&m.init(T,r.renderState)}if(we&&we.includes("camera-access")&&_){e.state.unbindTexture(),u=n.getBinding();for(let T=0;T<de.length;T++){let ot=de[T].camera;if(ot){let Ne=h[ot];Ne||(Ne=new kr,h[ot]=Ne);let Le=u.getCameraImage(ot);Ne.sourceTexture=Le}}}}for(let de=0;de<R.length;de++){let Ue=E[de],we=R[de];Ue!==null&&we!==void 0&&we.update(Ue,K,l||a)}Ee&&Ee(X,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),x=null}let Oe=new bu;Oe.setAnimationLoop(Ie),this.setAnimationLoop=function(X){Ee=X},this.dispose=function(){}}},Ci=new pn,dg=new gt;function hg(i,e){function t(m,h){m.matrixAutoUpdate===!0&&m.updateMatrix(),h.value.copy(m.matrix)}function n(m,h){h.color.getRGB(m.fogColor.value,yl(i)),h.isFog?(m.fogNear.value=h.near,m.fogFar.value=h.far):h.isFogExp2&&(m.fogDensity.value=h.density)}function r(m,h,A,w,M){h.isMeshBasicMaterial||h.isMeshLambertMaterial?s(m,h):h.isMeshToonMaterial?(s(m,h),u(m,h)):h.isMeshPhongMaterial?(s(m,h),c(m,h)):h.isMeshStandardMaterial?(s(m,h),d(m,h),h.isMeshPhysicalMaterial&&p(m,h,M)):h.isMeshMatcapMaterial?(s(m,h),x(m,h)):h.isMeshDepthMaterial?s(m,h):h.isMeshDistanceMaterial?(s(m,h),_(m,h)):h.isMeshNormalMaterial?s(m,h):h.isLineBasicMaterial?(a(m,h),h.isLineDashedMaterial&&o(m,h)):h.isPointsMaterial?f(m,h,A,w):h.isSpriteMaterial?l(m,h):h.isShadowMaterial?(m.color.value.copy(h.color),m.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function s(m,h){m.opacity.value=h.opacity,h.color&&m.diffuse.value.copy(h.color),h.emissive&&m.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(m.map.value=h.map,t(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.bumpMap&&(m.bumpMap.value=h.bumpMap,t(h.bumpMap,m.bumpMapTransform),m.bumpScale.value=h.bumpScale,h.side===Tt&&(m.bumpScale.value*=-1)),h.normalMap&&(m.normalMap.value=h.normalMap,t(h.normalMap,m.normalMapTransform),m.normalScale.value.copy(h.normalScale),h.side===Tt&&m.normalScale.value.negate()),h.displacementMap&&(m.displacementMap.value=h.displacementMap,t(h.displacementMap,m.displacementMapTransform),m.displacementScale.value=h.displacementScale,m.displacementBias.value=h.displacementBias),h.emissiveMap&&(m.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,m.emissiveMapTransform)),h.specularMap&&(m.specularMap.value=h.specularMap,t(h.specularMap,m.specularMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest);let A=e.get(h),w=A.envMap,M=A.envMapRotation;w&&(m.envMap.value=w,Ci.copy(M),Ci.x*=-1,Ci.y*=-1,Ci.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Ci.y*=-1,Ci.z*=-1),m.envMapRotation.value.setFromMatrix4(dg.makeRotationFromEuler(Ci)),m.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=h.reflectivity,m.ior.value=h.ior,m.refractionRatio.value=h.refractionRatio),h.lightMap&&(m.lightMap.value=h.lightMap,m.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,m.lightMapTransform)),h.aoMap&&(m.aoMap.value=h.aoMap,m.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,m.aoMapTransform))}function a(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,h.map&&(m.map.value=h.map,t(h.map,m.mapTransform))}function o(m,h){m.dashSize.value=h.dashSize,m.totalSize.value=h.dashSize+h.gapSize,m.scale.value=h.scale}function f(m,h,A,w){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.size.value=h.size*A,m.scale.value=w*.5,h.map&&(m.map.value=h.map,t(h.map,m.uvTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function l(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.rotation.value=h.rotation,h.map&&(m.map.value=h.map,t(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function c(m,h){m.specular.value.copy(h.specular),m.shininess.value=Math.max(h.shininess,1e-4)}function u(m,h){h.gradientMap&&(m.gradientMap.value=h.gradientMap)}function d(m,h){m.metalness.value=h.metalness,h.metalnessMap&&(m.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,m.metalnessMapTransform)),m.roughness.value=h.roughness,h.roughnessMap&&(m.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,m.roughnessMapTransform)),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)}function p(m,h,A){m.ior.value=h.ior,h.sheen>0&&(m.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),m.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(m.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,m.sheenColorMapTransform)),h.sheenRoughnessMap&&(m.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,m.sheenRoughnessMapTransform))),h.clearcoat>0&&(m.clearcoat.value=h.clearcoat,m.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(m.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,m.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(m.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Tt&&m.clearcoatNormalScale.value.negate())),h.dispersion>0&&(m.dispersion.value=h.dispersion),h.iridescence>0&&(m.iridescence.value=h.iridescence,m.iridescenceIOR.value=h.iridescenceIOR,m.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(m.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,m.iridescenceMapTransform)),h.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),h.transmission>0&&(m.transmission.value=h.transmission,m.transmissionSamplerMap.value=A.texture,m.transmissionSamplerSize.value.set(A.width,A.height),h.transmissionMap&&(m.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,m.transmissionMapTransform)),m.thickness.value=h.thickness,h.thicknessMap&&(m.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=h.attenuationDistance,m.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(m.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(m.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=h.specularIntensity,m.specularColor.value.copy(h.specularColor),h.specularColorMap&&(m.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,m.specularColorMapTransform)),h.specularIntensityMap&&(m.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,h){h.matcap&&(m.matcap.value=h.matcap)}function _(m,h){let A=e.get(h).light;m.referencePosition.value.setFromMatrixPosition(A.matrixWorld),m.nearDistance.value=A.shadow.camera.near,m.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function pg(i,e,t,n){let r={},s={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function f(A,w){let M=w.program;n.uniformBlockBinding(A,M)}function l(A,w){let M=r[A.id];M===void 0&&(x(A),M=c(A),r[A.id]=M,A.addEventListener("dispose",m));let R=w.program;n.updateUBOMapping(A,R);let E=e.render.frame;s[A.id]!==E&&(d(A),s[A.id]=E)}function c(A){let w=u();A.__bindingPointIndex=w;let M=i.createBuffer(),R=A.__size,E=A.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,R,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,w,M),M}function u(){for(let A=0;A<o;A++)if(a.indexOf(A)===-1)return a.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(A){let w=r[A.id],M=A.uniforms,R=A.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let E=0,L=M.length;E<L;E++){let C=Array.isArray(M[E])?M[E]:[M[E]];for(let S=0,y=C.length;S<y;S++){let P=C[S];if(p(P,E,S,R)===!0){let B=P.__offset,V=Array.isArray(P.value)?P.value:[P.value],q=0;for(let Z=0;Z<V.length;Z++){let W=V[Z],j=_(W);typeof W=="number"||typeof W=="boolean"?(P.__data[0]=W,i.bufferSubData(i.UNIFORM_BUFFER,B+q,P.__data)):W.isMatrix3?(P.__data[0]=W.elements[0],P.__data[1]=W.elements[1],P.__data[2]=W.elements[2],P.__data[3]=0,P.__data[4]=W.elements[3],P.__data[5]=W.elements[4],P.__data[6]=W.elements[5],P.__data[7]=0,P.__data[8]=W.elements[6],P.__data[9]=W.elements[7],P.__data[10]=W.elements[8],P.__data[11]=0):(W.toArray(P.__data,q),q+=j.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,B,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(A,w,M,R){let E=A.value,L=w+"_"+M;if(R[L]===void 0)return typeof E=="number"||typeof E=="boolean"?R[L]=E:R[L]=E.clone(),!0;{let C=R[L];if(typeof E=="number"||typeof E=="boolean"){if(C!==E)return R[L]=E,!0}else if(C.equals(E)===!1)return C.copy(E),!0}return!1}function x(A){let w=A.uniforms,M=0,R=16;for(let L=0,C=w.length;L<C;L++){let S=Array.isArray(w[L])?w[L]:[w[L]];for(let y=0,P=S.length;y<P;y++){let B=S[y],V=Array.isArray(B.value)?B.value:[B.value];for(let q=0,Z=V.length;q<Z;q++){let W=V[q],j=_(W),z=M%R,H=z%j.boundary,$=z+H;M+=H,$!==0&&R-$<j.storage&&(M+=R-$),B.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=M,M+=j.storage}}}let E=M%R;return E>0&&(M+=R-E),A.__size=M,A.__cache={},this}function _(A){let w={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(w.boundary=4,w.storage=4):A.isVector2?(w.boundary=8,w.storage=8):A.isVector3||A.isColor?(w.boundary=16,w.storage=12):A.isVector4?(w.boundary=16,w.storage=16):A.isMatrix3?(w.boundary=48,w.storage=48):A.isMatrix4?(w.boundary=64,w.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),w}function m(A){let w=A.target;w.removeEventListener("dispose",m);let M=a.indexOf(w.__bindingPointIndex);a.splice(M,1),i.deleteBuffer(r[w.id]),delete r[w.id],delete s[w.id]}function h(){for(let A in r)i.deleteBuffer(r[A]);a=[],r={},s={}}return{bind:f,update:l,dispose:h}}var lo=class{constructor(e={}){let{canvas:t=Jc(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:f=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let x=new Uint32Array(4),_=new Int32Array(4),m=null,h=null,A=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=kn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,R=!1;this._outputColorSpace=qt;let E=0,L=0,C=null,S=-1,y=null,P=new dt,B=new dt,V=null,q=new He(0),Z=0,W=t.width,j=t.height,z=1,H=null,$=null,ee=new dt(0,0,W,j),ye=new dt(0,0,W,j),Ee=!1,Ie=new nr,Oe=!1,X=!1,K=new gt,de=new N,Ue=new dt,we={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Xe=!1;function Et(){return C===null?z:1}let T=n;function ot(v,D){return t.getContext(v,D)}try{let v={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:f,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ae,!1),t.addEventListener("webglcontextrestored",pe,!1),t.addEventListener("webglcontextcreationerror",te,!1),T===null){let D="webgl2";if(T=ot(D,v),T===null)throw ot(D)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(v){throw console.error("THREE.WebGLRenderer: "+v.message),v}let Ne,Le,ge,lt,_e,ze,Mt,xt,b,g,F,Y,Q,G,be,se,ve,Se,ie,ue,Re,Me,le,ke;function I(){Ne=new Lm(T),Ne.init(),Me=new fg(T,Ne),Le=new Am(T,Ne,e,Me),ge=new og(T,Ne),Le.reversedDepthBuffer&&d&&ge.buffers.depth.setReversed(!0),lt=new Fm(T),_e=new Zx,ze=new lg(T,Ne,ge,_e,Le,Me,lt),Mt=new Em(M),xt=new Im(M),b=new Vd(T),le=new bm(T,b),g=new Dm(T,b,lt,le),F=new Bm(T,g,b,lt),ie=new Nm(T,Le,ze),se=new Tm(_e),Y=new Yx(M,Mt,xt,Ne,Le,le,se),Q=new hg(M,_e),G=new Kx,be=new ng(Ne),Se=new Mm(M,Mt,xt,ge,F,p,f),ve=new sg(M,F,Le),ke=new pg(T,lt,Le,ge),ue=new wm(T,Ne,lt),Re=new Um(T,Ne,lt),lt.programs=Y.programs,M.capabilities=Le,M.extensions=Ne,M.properties=_e,M.renderLists=G,M.shadowMap=ve,M.state=ge,M.info=lt}I();let re=new Bl(M,T);this.xr=re,this.getContext=function(){return T},this.getContextAttributes=function(){return T.getContextAttributes()},this.forceContextLoss=function(){let v=Ne.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=Ne.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(v){v!==void 0&&(z=v,this.setSize(W,j,!1))},this.getSize=function(v){return v.set(W,j)},this.setSize=function(v,D,O=!0){if(re.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=v,j=D,t.width=Math.floor(v*z),t.height=Math.floor(D*z),O===!0&&(t.style.width=v+"px",t.style.height=D+"px"),this.setViewport(0,0,v,D)},this.getDrawingBufferSize=function(v){return v.set(W*z,j*z).floor()},this.setDrawingBufferSize=function(v,D,O){W=v,j=D,z=O,t.width=Math.floor(v*O),t.height=Math.floor(D*O),this.setViewport(0,0,v,D)},this.getCurrentViewport=function(v){return v.copy(P)},this.getViewport=function(v){return v.copy(ee)},this.setViewport=function(v,D,O,k){v.isVector4?ee.set(v.x,v.y,v.z,v.w):ee.set(v,D,O,k),ge.viewport(P.copy(ee).multiplyScalar(z).round())},this.getScissor=function(v){return v.copy(ye)},this.setScissor=function(v,D,O,k){v.isVector4?ye.set(v.x,v.y,v.z,v.w):ye.set(v,D,O,k),ge.scissor(B.copy(ye).multiplyScalar(z).round())},this.getScissorTest=function(){return Ee},this.setScissorTest=function(v){ge.setScissorTest(Ee=v)},this.setOpaqueSort=function(v){H=v},this.setTransparentSort=function(v){$=v},this.getClearColor=function(v){return v.copy(Se.getClearColor())},this.setClearColor=function(){Se.setClearColor(...arguments)},this.getClearAlpha=function(){return Se.getClearAlpha()},this.setClearAlpha=function(){Se.setClearAlpha(...arguments)},this.clear=function(v=!0,D=!0,O=!0){let k=0;if(v){let U=!1;if(C!==null){let ne=C.texture.format;U=ne===Ra||ne===Ca||ne===Ea}if(U){let ne=C.texture.type,fe=ne===xn||ne===li||ne===ir||ne===sr||ne===Aa||ne===Ta,me=Se.getClearColor(),he=Se.getClearAlpha(),Ce=me.r,De=me.g,Ae=me.b;fe?(x[0]=Ce,x[1]=De,x[2]=Ae,x[3]=he,T.clearBufferuiv(T.COLOR,0,x)):(_[0]=Ce,_[1]=De,_[2]=Ae,_[3]=he,T.clearBufferiv(T.COLOR,0,_))}else k|=T.COLOR_BUFFER_BIT}D&&(k|=T.DEPTH_BUFFER_BIT),O&&(k|=T.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),T.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ae,!1),t.removeEventListener("webglcontextrestored",pe,!1),t.removeEventListener("webglcontextcreationerror",te,!1),Se.dispose(),G.dispose(),be.dispose(),_e.dispose(),Mt.dispose(),xt.dispose(),F.dispose(),le.dispose(),ke.dispose(),Y.dispose(),re.dispose(),re.removeEventListener("sessionstart",yn),re.removeEventListener("sessionend",Bf),hi.stop()};function ae(v){v.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function pe(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let v=lt.autoReset,D=ve.enabled,O=ve.autoUpdate,k=ve.needsUpdate,U=ve.type;I(),lt.autoReset=v,ve.enabled=D,ve.autoUpdate=O,ve.needsUpdate=k,ve.type=U}function te(v){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function J(v){let D=v.target;D.removeEventListener("dispose",J),xe(D)}function xe(v){Fe(v),_e.remove(v)}function Fe(v){let D=_e.get(v).programs;D!==void 0&&(D.forEach(function(O){Y.releaseProgram(O)}),v.isShaderMaterial&&Y.releaseShaderCache(v))}this.renderBufferDirect=function(v,D,O,k,U,ne){D===null&&(D=we);let fe=U.isMesh&&U.matrixWorld.determinant()<0,me=nd(v,D,O,k,U);ge.setMaterial(k,fe);let he=O.index,Ce=1;if(k.wireframe===!0){if(he=g.getWireframeAttribute(O),he===void 0)return;Ce=2}let De=O.drawRange,Ae=O.attributes.position,Ge=De.start*Ce,tt=(De.start+De.count)*Ce;ne!==null&&(Ge=Math.max(Ge,ne.start*Ce),tt=Math.min(tt,(ne.start+ne.count)*Ce)),he!==null?(Ge=Math.max(Ge,0),tt=Math.min(tt,he.count)):Ae!=null&&(Ge=Math.max(Ge,0),tt=Math.min(tt,Ae.count));let pt=tt-Ge;if(pt<0||pt===1/0)return;le.setup(U,k,me,O,he);let st,nt=ue;if(he!==null&&(st=b.get(he),nt=Re,nt.setIndex(st)),U.isMesh)k.wireframe===!0?(ge.setLineWidth(k.wireframeLinewidth*Et()),nt.setMode(T.LINES)):nt.setMode(T.TRIANGLES);else if(U.isLine){let Te=k.linewidth;Te===void 0&&(Te=1),ge.setLineWidth(Te*Et()),U.isLineSegments?nt.setMode(T.LINES):U.isLineLoop?nt.setMode(T.LINE_LOOP):nt.setMode(T.LINE_STRIP)}else U.isPoints?nt.setMode(T.POINTS):U.isSprite&&nt.setMode(T.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)$i("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),nt.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(Ne.get("WEBGL_multi_draw"))nt.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{let Te=U._multiDrawStarts,ct=U._multiDrawCounts,Je=U._multiDrawCount,Vt=he?b.get(he).bytesPerElement:1,Ni=_e.get(k).currentProgram.getUniforms();for(let Ht=0;Ht<Je;Ht++)Ni.setValue(T,"_gl_DrawID",Ht),nt.render(Te[Ht]/Vt,ct[Ht])}else if(U.isInstancedMesh)nt.renderInstances(Ge,pt,U.count);else if(O.isInstancedBufferGeometry){let Te=O._maxInstanceCount!==void 0?O._maxInstanceCount:1/0,ct=Math.min(O.instanceCount,Te);nt.renderInstances(Ge,pt,ct)}else nt.render(Ge,pt)};function it(v,D,O){v.transparent===!0&&v.side===zt&&v.forceSinglePass===!1?(v.side=Tt,v.needsUpdate=!0,bs(v,D,O),v.side=Fn,v.needsUpdate=!0,bs(v,D,O),v.side=zt):bs(v,D,O)}this.compile=function(v,D,O=null){O===null&&(O=v),h=be.get(O),h.init(D),w.push(h),O.traverseVisible(function(U){U.isLight&&U.layers.test(D.layers)&&(h.pushLight(U),U.castShadow&&h.pushShadow(U))}),v!==O&&v.traverseVisible(function(U){U.isLight&&U.layers.test(D.layers)&&(h.pushLight(U),U.castShadow&&h.pushShadow(U))}),h.setupLights();let k=new Set;return v.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;let ne=U.material;if(ne)if(Array.isArray(ne))for(let fe=0;fe<ne.length;fe++){let me=ne[fe];it(me,O,U),k.add(me)}else it(ne,O,U),k.add(ne)}),h=w.pop(),k},this.compileAsync=function(v,D,O=null){let k=this.compile(v,D,O);return new Promise(U=>{function ne(){if(k.forEach(function(fe){_e.get(fe).currentProgram.isReady()&&k.delete(fe)}),k.size===0){U(v);return}setTimeout(ne,10)}Ne.get("KHR_parallel_shader_compile")!==null?ne():setTimeout(ne,10)})};let Qe=null;function Cn(v){Qe&&Qe(v)}function yn(){hi.stop()}function Bf(){hi.start()}let hi=new bu;hi.setAnimationLoop(Cn),typeof self<"u"&&hi.setContext(self),this.setAnimationLoop=function(v){Qe=v,re.setAnimationLoop(v),v===null?hi.stop():hi.start()},re.addEventListener("sessionstart",yn),re.addEventListener("sessionend",Bf),this.render=function(v,D){if(D!==void 0&&D.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(re.cameraAutoUpdate===!0&&re.updateCamera(D),D=re.getCamera()),v.isScene===!0&&v.onBeforeRender(M,v,D,C),h=be.get(v,w.length),h.init(D),w.push(h),K.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),Ie.setFromProjectionMatrix(K,dn,D.reversedDepth),X=this.localClippingEnabled,Oe=se.init(this.clippingPlanes,X),m=G.get(v,A.length),m.init(),A.push(m),re.enabled===!0&&re.isPresenting===!0){let ne=M.xr.getDepthSensingMesh();ne!==null&&bo(ne,D,-1/0,M.sortObjects)}bo(v,D,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(H,$),Xe=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,Xe&&Se.addToRenderList(m,v),this.info.render.frame++,Oe===!0&&se.beginShadows();let O=h.state.shadowsArray;ve.render(O,v,D),Oe===!0&&se.endShadows(),this.info.autoReset===!0&&this.info.reset();let k=m.opaque,U=m.transmissive;if(h.setupLights(),D.isArrayCamera){let ne=D.cameras;if(U.length>0)for(let fe=0,me=ne.length;fe<me;fe++){let he=ne[fe];kf(k,U,v,he)}Xe&&Se.render(v);for(let fe=0,me=ne.length;fe<me;fe++){let he=ne[fe];Of(m,v,he,he.viewport)}}else U.length>0&&kf(k,U,v,D),Xe&&Se.render(v),Of(m,v,D);C!==null&&L===0&&(ze.updateMultisampleRenderTarget(C),ze.updateRenderTargetMipmap(C)),v.isScene===!0&&v.onAfterRender(M,v,D),le.resetDefaultState(),S=-1,y=null,w.pop(),w.length>0?(h=w[w.length-1],Oe===!0&&se.setGlobalState(M.clippingPlanes,h.state.camera)):h=null,A.pop(),A.length>0?m=A[A.length-1]:m=null};function bo(v,D,O,k){if(v.visible===!1)return;if(v.layers.test(D.layers)){if(v.isGroup)O=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(D);else if(v.isLight)h.pushLight(v),v.castShadow&&h.pushShadow(v);else if(v.isSprite){if(!v.frustumCulled||Ie.intersectsSprite(v)){k&&Ue.setFromMatrixPosition(v.matrixWorld).applyMatrix4(K);let fe=F.update(v),me=v.material;me.visible&&m.push(v,fe,me,O,Ue.z,null)}}else if((v.isMesh||v.isLine||v.isPoints)&&(!v.frustumCulled||Ie.intersectsObject(v))){let fe=F.update(v),me=v.material;if(k&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),Ue.copy(v.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),Ue.copy(fe.boundingSphere.center)),Ue.applyMatrix4(v.matrixWorld).applyMatrix4(K)),Array.isArray(me)){let he=fe.groups;for(let Ce=0,De=he.length;Ce<De;Ce++){let Ae=he[Ce],Ge=me[Ae.materialIndex];Ge&&Ge.visible&&m.push(v,fe,Ge,O,Ue.z,Ae)}}else me.visible&&m.push(v,fe,me,O,Ue.z,null)}}let ne=v.children;for(let fe=0,me=ne.length;fe<me;fe++)bo(ne[fe],D,O,k)}function Of(v,D,O,k){let U=v.opaque,ne=v.transmissive,fe=v.transparent;h.setupLightsView(O),Oe===!0&&se.setGlobalState(M.clippingPlanes,O),k&&ge.viewport(P.copy(k)),U.length>0&&Ms(U,D,O),ne.length>0&&Ms(ne,D,O),fe.length>0&&Ms(fe,D,O),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function kf(v,D,O,k){if((O.isScene===!0?O.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[k.id]===void 0&&(h.state.transmissionRenderTarget[k.id]=new bn(1,1,{generateMipmaps:!0,type:Ne.has("EXT_color_buffer_half_float")||Ne.has("EXT_color_buffer_float")?rr:xn,minFilter:oi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ye.workingColorSpace}));let ne=h.state.transmissionRenderTarget[k.id],fe=k.viewport||P;ne.setSize(fe.z*M.transmissionResolutionScale,fe.w*M.transmissionResolutionScale);let me=M.getRenderTarget(),he=M.getActiveCubeFace(),Ce=M.getActiveMipmapLevel();M.setRenderTarget(ne),M.getClearColor(q),Z=M.getClearAlpha(),Z<1&&M.setClearColor(16777215,.5),M.clear(),Xe&&Se.render(O);let De=M.toneMapping;M.toneMapping=kn;let Ae=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),h.setupLightsView(k),Oe===!0&&se.setGlobalState(M.clippingPlanes,k),Ms(v,O,k),ze.updateMultisampleRenderTarget(ne),ze.updateRenderTargetMipmap(ne),Ne.has("WEBGL_multisampled_render_to_texture")===!1){let Ge=!1;for(let tt=0,pt=D.length;tt<pt;tt++){let st=D[tt],nt=st.object,Te=st.geometry,ct=st.material,Je=st.group;if(ct.side===zt&&nt.layers.test(k.layers)){let Vt=ct.side;ct.side=Tt,ct.needsUpdate=!0,zf(nt,O,k,Te,ct,Je),ct.side=Vt,ct.needsUpdate=!0,Ge=!0}}Ge===!0&&(ze.updateMultisampleRenderTarget(ne),ze.updateRenderTargetMipmap(ne))}M.setRenderTarget(me,he,Ce),M.setClearColor(q,Z),Ae!==void 0&&(k.viewport=Ae),M.toneMapping=De}function Ms(v,D,O){let k=D.isScene===!0?D.overrideMaterial:null;for(let U=0,ne=v.length;U<ne;U++){let fe=v[U],me=fe.object,he=fe.geometry,Ce=fe.group,De=fe.material;De.allowOverride===!0&&k!==null&&(De=k),me.layers.test(O.layers)&&zf(me,D,O,he,De,Ce)}}function zf(v,D,O,k,U,ne){v.onBeforeRender(M,D,O,k,U,ne),v.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),U.onBeforeRender(M,D,O,k,v,ne),U.transparent===!0&&U.side===zt&&U.forceSinglePass===!1?(U.side=Tt,U.needsUpdate=!0,M.renderBufferDirect(O,D,k,U,v,ne),U.side=Fn,U.needsUpdate=!0,M.renderBufferDirect(O,D,k,U,v,ne),U.side=zt):M.renderBufferDirect(O,D,k,U,v,ne),v.onAfterRender(M,D,O,k,U,ne)}function bs(v,D,O){D.isScene!==!0&&(D=we);let k=_e.get(v),U=h.state.lights,ne=h.state.shadowsArray,fe=U.state.version,me=Y.getParameters(v,U.state,ne,D,O),he=Y.getProgramCacheKey(me),Ce=k.programs;k.environment=v.isMeshStandardMaterial?D.environment:null,k.fog=D.fog,k.envMap=(v.isMeshStandardMaterial?xt:Mt).get(v.envMap||k.environment),k.envMapRotation=k.environment!==null&&v.envMap===null?D.environmentRotation:v.envMapRotation,Ce===void 0&&(v.addEventListener("dispose",J),Ce=new Map,k.programs=Ce);let De=Ce.get(he);if(De!==void 0){if(k.currentProgram===De&&k.lightsStateVersion===fe)return Hf(v,me),De}else me.uniforms=Y.getUniforms(v),v.onBeforeCompile(me,M),De=Y.acquireProgram(me,he),Ce.set(he,De),k.uniforms=me.uniforms;let Ae=k.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(Ae.clippingPlanes=se.uniform),Hf(v,me),k.needsLights=rd(v),k.lightsStateVersion=fe,k.needsLights&&(Ae.ambientLightColor.value=U.state.ambient,Ae.lightProbe.value=U.state.probe,Ae.directionalLights.value=U.state.directional,Ae.directionalLightShadows.value=U.state.directionalShadow,Ae.spotLights.value=U.state.spot,Ae.spotLightShadows.value=U.state.spotShadow,Ae.rectAreaLights.value=U.state.rectArea,Ae.ltc_1.value=U.state.rectAreaLTC1,Ae.ltc_2.value=U.state.rectAreaLTC2,Ae.pointLights.value=U.state.point,Ae.pointLightShadows.value=U.state.pointShadow,Ae.hemisphereLights.value=U.state.hemi,Ae.directionalShadowMap.value=U.state.directionalShadowMap,Ae.directionalShadowMatrix.value=U.state.directionalShadowMatrix,Ae.spotShadowMap.value=U.state.spotShadowMap,Ae.spotLightMatrix.value=U.state.spotLightMatrix,Ae.spotLightMap.value=U.state.spotLightMap,Ae.pointShadowMap.value=U.state.pointShadowMap,Ae.pointShadowMatrix.value=U.state.pointShadowMatrix),k.currentProgram=De,k.uniformsList=null,De}function Vf(v){if(v.uniformsList===null){let D=v.currentProgram.getUniforms();v.uniformsList=fr.seqWithValue(D.seq,v.uniforms)}return v.uniformsList}function Hf(v,D){let O=_e.get(v);O.outputColorSpace=D.outputColorSpace,O.batching=D.batching,O.batchingColor=D.batchingColor,O.instancing=D.instancing,O.instancingColor=D.instancingColor,O.instancingMorph=D.instancingMorph,O.skinning=D.skinning,O.morphTargets=D.morphTargets,O.morphNormals=D.morphNormals,O.morphColors=D.morphColors,O.morphTargetsCount=D.morphTargetsCount,O.numClippingPlanes=D.numClippingPlanes,O.numIntersection=D.numClipIntersection,O.vertexAlphas=D.vertexAlphas,O.vertexTangents=D.vertexTangents,O.toneMapping=D.toneMapping}function nd(v,D,O,k,U){D.isScene!==!0&&(D=we),ze.resetTextureUnits();let ne=D.fog,fe=k.isMeshStandardMaterial?D.environment:null,me=C===null?M.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Mi,he=(k.isMeshStandardMaterial?xt:Mt).get(k.envMap||fe),Ce=k.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,De=!!O.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Ae=!!O.morphAttributes.position,Ge=!!O.morphAttributes.normal,tt=!!O.morphAttributes.color,pt=kn;k.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(pt=M.toneMapping);let st=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,nt=st!==void 0?st.length:0,Te=_e.get(k),ct=h.state.lights;if(Oe===!0&&(X===!0||v!==y)){let Ut=v===y&&k.id===S;se.setState(k,v,Ut)}let Je=!1;k.version===Te.__version?(Te.needsLights&&Te.lightsStateVersion!==ct.state.version||Te.outputColorSpace!==me||U.isBatchedMesh&&Te.batching===!1||!U.isBatchedMesh&&Te.batching===!0||U.isBatchedMesh&&Te.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&Te.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&Te.instancing===!1||!U.isInstancedMesh&&Te.instancing===!0||U.isSkinnedMesh&&Te.skinning===!1||!U.isSkinnedMesh&&Te.skinning===!0||U.isInstancedMesh&&Te.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&Te.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&Te.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&Te.instancingMorph===!1&&U.morphTexture!==null||Te.envMap!==he||k.fog===!0&&Te.fog!==ne||Te.numClippingPlanes!==void 0&&(Te.numClippingPlanes!==se.numPlanes||Te.numIntersection!==se.numIntersection)||Te.vertexAlphas!==Ce||Te.vertexTangents!==De||Te.morphTargets!==Ae||Te.morphNormals!==Ge||Te.morphColors!==tt||Te.toneMapping!==pt||Te.morphTargetsCount!==nt)&&(Je=!0):(Je=!0,Te.__version=k.version);let Vt=Te.currentProgram;Je===!0&&(Vt=bs(k,D,U));let Ni=!1,Ht=!1,vr=!1,ut=Vt.getUniforms(),en=Te.uniforms;if(ge.useProgram(Vt.program)&&(Ni=!0,Ht=!0,vr=!0),k.id!==S&&(S=k.id,Ht=!0),Ni||y!==v){ge.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),ut.setValue(T,"projectionMatrix",v.projectionMatrix),ut.setValue(T,"viewMatrix",v.matrixWorldInverse);let Bt=ut.map.cameraPosition;Bt!==void 0&&Bt.setValue(T,de.setFromMatrixPosition(v.matrixWorld)),Le.logarithmicDepthBuffer&&ut.setValue(T,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&ut.setValue(T,"isOrthographic",v.isOrthographicCamera===!0),y!==v&&(y=v,Ht=!0,vr=!0)}if(U.isSkinnedMesh){ut.setOptional(T,U,"bindMatrix"),ut.setOptional(T,U,"bindMatrixInverse");let Ut=U.skeleton;Ut&&(Ut.boneTexture===null&&Ut.computeBoneTexture(),ut.setValue(T,"boneTexture",Ut.boneTexture,ze))}U.isBatchedMesh&&(ut.setOptional(T,U,"batchingTexture"),ut.setValue(T,"batchingTexture",U._matricesTexture,ze),ut.setOptional(T,U,"batchingIdTexture"),ut.setValue(T,"batchingIdTexture",U._indirectTexture,ze),ut.setOptional(T,U,"batchingColorTexture"),U._colorsTexture!==null&&ut.setValue(T,"batchingColorTexture",U._colorsTexture,ze));let tn=O.morphAttributes;if((tn.position!==void 0||tn.normal!==void 0||tn.color!==void 0)&&ie.update(U,O,Vt),(Ht||Te.receiveShadow!==U.receiveShadow)&&(Te.receiveShadow=U.receiveShadow,ut.setValue(T,"receiveShadow",U.receiveShadow)),k.isMeshGouraudMaterial&&k.envMap!==null&&(en.envMap.value=he,en.flipEnvMap.value=he.isCubeTexture&&he.isRenderTargetTexture===!1?-1:1),k.isMeshStandardMaterial&&k.envMap===null&&D.environment!==null&&(en.envMapIntensity.value=D.environmentIntensity),Ht&&(ut.setValue(T,"toneMappingExposure",M.toneMappingExposure),Te.needsLights&&id(en,vr),ne&&k.fog===!0&&Q.refreshFogUniforms(en,ne),Q.refreshMaterialUniforms(en,k,z,j,h.state.transmissionRenderTarget[v.id]),fr.upload(T,Vf(Te),en,ze)),k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(fr.upload(T,Vf(Te),en,ze),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&ut.setValue(T,"center",U.center),ut.setValue(T,"modelViewMatrix",U.modelViewMatrix),ut.setValue(T,"normalMatrix",U.normalMatrix),ut.setValue(T,"modelMatrix",U.matrixWorld),k.isShaderMaterial||k.isRawShaderMaterial){let Ut=k.uniformsGroups;for(let Bt=0,wo=Ut.length;Bt<wo;Bt++){let pi=Ut[Bt];ke.update(pi,Vt),ke.bind(pi,Vt)}}return Vt}function id(v,D){v.ambientLightColor.needsUpdate=D,v.lightProbe.needsUpdate=D,v.directionalLights.needsUpdate=D,v.directionalLightShadows.needsUpdate=D,v.pointLights.needsUpdate=D,v.pointLightShadows.needsUpdate=D,v.spotLights.needsUpdate=D,v.spotLightShadows.needsUpdate=D,v.rectAreaLights.needsUpdate=D,v.hemisphereLights.needsUpdate=D}function rd(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(v,D,O){let k=_e.get(v);k.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),_e.get(v.texture).__webglTexture=D,_e.get(v.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:O,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,D){let O=_e.get(v);O.__webglFramebuffer=D,O.__useDefaultFramebuffer=D===void 0};let sd=T.createFramebuffer();this.setRenderTarget=function(v,D=0,O=0){C=v,E=D,L=O;let k=!0,U=null,ne=!1,fe=!1;if(v){let he=_e.get(v);if(he.__useDefaultFramebuffer!==void 0)ge.bindFramebuffer(T.FRAMEBUFFER,null),k=!1;else if(he.__webglFramebuffer===void 0)ze.setupRenderTarget(v);else if(he.__hasExternalTextures)ze.rebindTextures(v,_e.get(v.texture).__webglTexture,_e.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let Ae=v.depthTexture;if(he.__boundDepthTexture!==Ae){if(Ae!==null&&_e.has(Ae)&&(v.width!==Ae.image.width||v.height!==Ae.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ze.setupDepthRenderbuffer(v)}}let Ce=v.texture;(Ce.isData3DTexture||Ce.isDataArrayTexture||Ce.isCompressedArrayTexture)&&(fe=!0);let De=_e.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(De[D])?U=De[D][O]:U=De[D],ne=!0):v.samples>0&&ze.useMultisampledRTT(v)===!1?U=_e.get(v).__webglMultisampledFramebuffer:Array.isArray(De)?U=De[O]:U=De,P.copy(v.viewport),B.copy(v.scissor),V=v.scissorTest}else P.copy(ee).multiplyScalar(z).floor(),B.copy(ye).multiplyScalar(z).floor(),V=Ee;if(O!==0&&(U=sd),ge.bindFramebuffer(T.FRAMEBUFFER,U)&&k&&ge.drawBuffers(v,U),ge.viewport(P),ge.scissor(B),ge.setScissorTest(V),ne){let he=_e.get(v.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_CUBE_MAP_POSITIVE_X+D,he.__webglTexture,O)}else if(fe){let he=D;for(let Ce=0;Ce<v.textures.length;Ce++){let De=_e.get(v.textures[Ce]);T.framebufferTextureLayer(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0+Ce,De.__webglTexture,O,he)}}else if(v!==null&&O!==0){let he=_e.get(v.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,he.__webglTexture,O)}S=-1},this.readRenderTargetPixels=function(v,D,O,k,U,ne,fe,me=0){if(!(v&&v.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let he=_e.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&fe!==void 0&&(he=he[fe]),he){ge.bindFramebuffer(T.FRAMEBUFFER,he);try{let Ce=v.textures[me],De=Ce.format,Ae=Ce.type;if(!Le.textureFormatReadable(De)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Le.textureTypeReadable(Ae)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=v.width-k&&O>=0&&O<=v.height-U&&(v.textures.length>1&&T.readBuffer(T.COLOR_ATTACHMENT0+me),T.readPixels(D,O,k,U,Me.convert(De),Me.convert(Ae),ne))}finally{let Ce=C!==null?_e.get(C).__webglFramebuffer:null;ge.bindFramebuffer(T.FRAMEBUFFER,Ce)}}},this.readRenderTargetPixelsAsync=async function(v,D,O,k,U,ne,fe,me=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let he=_e.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&fe!==void 0&&(he=he[fe]),he)if(D>=0&&D<=v.width-k&&O>=0&&O<=v.height-U){ge.bindFramebuffer(T.FRAMEBUFFER,he);let Ce=v.textures[me],De=Ce.format,Ae=Ce.type;if(!Le.textureFormatReadable(De))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Le.textureTypeReadable(Ae))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ge=T.createBuffer();T.bindBuffer(T.PIXEL_PACK_BUFFER,Ge),T.bufferData(T.PIXEL_PACK_BUFFER,ne.byteLength,T.STREAM_READ),v.textures.length>1&&T.readBuffer(T.COLOR_ATTACHMENT0+me),T.readPixels(D,O,k,U,Me.convert(De),Me.convert(Ae),0);let tt=C!==null?_e.get(C).__webglFramebuffer:null;ge.bindFramebuffer(T.FRAMEBUFFER,tt);let pt=T.fenceSync(T.SYNC_GPU_COMMANDS_COMPLETE,0);return T.flush(),await Kc(T,pt,4),T.bindBuffer(T.PIXEL_PACK_BUFFER,Ge),T.getBufferSubData(T.PIXEL_PACK_BUFFER,0,ne),T.deleteBuffer(Ge),T.deleteSync(pt),ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,D=null,O=0){let k=Math.pow(2,-O),U=Math.floor(v.image.width*k),ne=Math.floor(v.image.height*k),fe=D!==null?D.x:0,me=D!==null?D.y:0;ze.setTexture2D(v,0),T.copyTexSubImage2D(T.TEXTURE_2D,O,0,0,fe,me,U,ne),ge.unbindTexture()};let ad=T.createFramebuffer(),od=T.createFramebuffer();this.copyTextureToTexture=function(v,D,O=null,k=null,U=0,ne=null){ne===null&&(U!==0?($i("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ne=U,U=0):ne=0);let fe,me,he,Ce,De,Ae,Ge,tt,pt,st=v.isCompressedTexture?v.mipmaps[ne]:v.image;if(O!==null)fe=O.max.x-O.min.x,me=O.max.y-O.min.y,he=O.isBox3?O.max.z-O.min.z:1,Ce=O.min.x,De=O.min.y,Ae=O.isBox3?O.min.z:0;else{let tn=Math.pow(2,-U);fe=Math.floor(st.width*tn),me=Math.floor(st.height*tn),v.isDataArrayTexture?he=st.depth:v.isData3DTexture?he=Math.floor(st.depth*tn):he=1,Ce=0,De=0,Ae=0}k!==null?(Ge=k.x,tt=k.y,pt=k.z):(Ge=0,tt=0,pt=0);let nt=Me.convert(D.format),Te=Me.convert(D.type),ct;D.isData3DTexture?(ze.setTexture3D(D,0),ct=T.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(ze.setTexture2DArray(D,0),ct=T.TEXTURE_2D_ARRAY):(ze.setTexture2D(D,0),ct=T.TEXTURE_2D),T.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,D.flipY),T.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),T.pixelStorei(T.UNPACK_ALIGNMENT,D.unpackAlignment);let Je=T.getParameter(T.UNPACK_ROW_LENGTH),Vt=T.getParameter(T.UNPACK_IMAGE_HEIGHT),Ni=T.getParameter(T.UNPACK_SKIP_PIXELS),Ht=T.getParameter(T.UNPACK_SKIP_ROWS),vr=T.getParameter(T.UNPACK_SKIP_IMAGES);T.pixelStorei(T.UNPACK_ROW_LENGTH,st.width),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,st.height),T.pixelStorei(T.UNPACK_SKIP_PIXELS,Ce),T.pixelStorei(T.UNPACK_SKIP_ROWS,De),T.pixelStorei(T.UNPACK_SKIP_IMAGES,Ae);let ut=v.isDataArrayTexture||v.isData3DTexture,en=D.isDataArrayTexture||D.isData3DTexture;if(v.isDepthTexture){let tn=_e.get(v),Ut=_e.get(D),Bt=_e.get(tn.__renderTarget),wo=_e.get(Ut.__renderTarget);ge.bindFramebuffer(T.READ_FRAMEBUFFER,Bt.__webglFramebuffer),ge.bindFramebuffer(T.DRAW_FRAMEBUFFER,wo.__webglFramebuffer);for(let pi=0;pi<he;pi++)ut&&(T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,_e.get(v).__webglTexture,U,Ae+pi),T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,_e.get(D).__webglTexture,ne,pt+pi)),T.blitFramebuffer(Ce,De,fe,me,Ge,tt,fe,me,T.DEPTH_BUFFER_BIT,T.NEAREST);ge.bindFramebuffer(T.READ_FRAMEBUFFER,null),ge.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else if(U!==0||v.isRenderTargetTexture||_e.has(v)){let tn=_e.get(v),Ut=_e.get(D);ge.bindFramebuffer(T.READ_FRAMEBUFFER,ad),ge.bindFramebuffer(T.DRAW_FRAMEBUFFER,od);for(let Bt=0;Bt<he;Bt++)ut?T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,tn.__webglTexture,U,Ae+Bt):T.framebufferTexture2D(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,tn.__webglTexture,U),en?T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Ut.__webglTexture,ne,pt+Bt):T.framebufferTexture2D(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,Ut.__webglTexture,ne),U!==0?T.blitFramebuffer(Ce,De,fe,me,Ge,tt,fe,me,T.COLOR_BUFFER_BIT,T.NEAREST):en?T.copyTexSubImage3D(ct,ne,Ge,tt,pt+Bt,Ce,De,fe,me):T.copyTexSubImage2D(ct,ne,Ge,tt,Ce,De,fe,me);ge.bindFramebuffer(T.READ_FRAMEBUFFER,null),ge.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else en?v.isDataTexture||v.isData3DTexture?T.texSubImage3D(ct,ne,Ge,tt,pt,fe,me,he,nt,Te,st.data):D.isCompressedArrayTexture?T.compressedTexSubImage3D(ct,ne,Ge,tt,pt,fe,me,he,nt,st.data):T.texSubImage3D(ct,ne,Ge,tt,pt,fe,me,he,nt,Te,st):v.isDataTexture?T.texSubImage2D(T.TEXTURE_2D,ne,Ge,tt,fe,me,nt,Te,st.data):v.isCompressedTexture?T.compressedTexSubImage2D(T.TEXTURE_2D,ne,Ge,tt,st.width,st.height,nt,st.data):T.texSubImage2D(T.TEXTURE_2D,ne,Ge,tt,fe,me,nt,Te,st);T.pixelStorei(T.UNPACK_ROW_LENGTH,Je),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,Vt),T.pixelStorei(T.UNPACK_SKIP_PIXELS,Ni),T.pixelStorei(T.UNPACK_SKIP_ROWS,Ht),T.pixelStorei(T.UNPACK_SKIP_IMAGES,vr),ne===0&&D.generateMipmaps&&T.generateMipmap(ct),ge.unbindTexture()},this.initRenderTarget=function(v){_e.get(v).__webglFramebuffer===void 0&&ze.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?ze.setTextureCube(v,0):v.isData3DTexture?ze.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?ze.setTexture2DArray(v,0):ze.setTexture2D(v,0),ge.unbindTexture()},this.resetState=function(){E=0,L=0,C=null,ge.reset(),le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return dn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ye._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ye._getUnpackColorSpace()}};var ss=new Set,kl=[],zl=!1,Lu=0,Xl=0;function mo(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length;ss.size&&ss.clear(),Lu=Xl=0;let s=Du(i,0,r,t,!0),a=[];if(!s||s.next===s.prev)return a;let o=0,f=0,l=0;if(n&&(s=Sg(i,e,s,t)),i.length>80*t){o=i[0],f=i[1];let c=o,u=f;for(let d=t;d<r;d+=t){let p=i[d],x=i[d+1];p<o&&(o=p),x<f&&(f=x),p>c&&(c=p),x>u&&(u=x)}l=Math.max(c-o,u-f),l=l!==0?32767/l:0}for(Cu(s,a,o,f,l);kl.length;)Cu(kl.pop(),a,o,f,l);return a}function Du(i,e,t,n,r){let s=null,a=Ug(i,e,t,n);if(Lu+=r?Math.abs(a):-Math.abs(a),r===a>0)for(let o=e;o<t;o+=n)s=Iu(o/n|0,i[o],i[o+1],s);else for(let o=t-n;o>=e;o-=n)s=Iu(o/n|0,i[o],i[o+1],s);return s&&as(s,s.next)&&(ls(s),s=s.next),s}function Li(i,e=i){let t=e===i,n=i,r;do r=!1,n!==n.next&&(ss.size===0||!ss.has(n))&&(as(n,n.next)||ht(n.prev,n,n.next)===0)?((t||n===e)&&(e=n.prev),zl=!0,ls(n),n=n.prev,r=!0):(t||n!==e)&&(n=n.next,r=!t);while(r||n!==e);return e}function Cu(i,e,t,n,r){r&&Cg(i,t,n,r);let s=i,a=!1,o=r?xg(i):!1,f=0;for(;i.prev!==i.next;){let l=i.prev,c=i.next,u=ht(l,i,c);if(u<0&&(o||(r?_g(i,t,n,r):gg(i)))){e.push(l.i,i.i,c.i),f-=u,ls(i),i=c,s=c;continue}if(o=!1,i=c,i===s){if(zl=!1,i=Li(i),zl){s=i;continue}if(!a){i=vg(i,e),s=i,a=!0;continue}yg(i);break}}Xl+=f}function xg(i){let e=i;do{if(ht(e.prev,e,e.next)>=0)return!1;e=e.next}while(e!==i);return!0}function gg(i){let e=i.prev,t=i,n=i.next,r=e.x,s=t.x,a=n.x,o=e.y,f=t.y,l=n.y,c=Math.min(r,s,a),u=Math.min(o,f,l),d=Math.max(r,s,a),p=Math.max(o,f,l),x=n.next;for(;x!==e;){if(x.x>=c&&x.x<=d&&x.y>=u&&x.y<=p&&!(r===x.x&&o===x.y)&&po(r,o,s,f,a,l,x.x,x.y)&&ht(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function _g(i,e,t,n){let r=i.prev,s=i,a=i.next,o=r.x,f=s.x,l=a.x,c=r.y,u=s.y,d=a.y,p=Math.min(o,f,l),x=Math.min(c,u,d),_=Math.max(o,f,l),m=Math.max(c,u,d),h=Wl(p,x,e,t,n),A=Wl(_,m,e,t,n),w=i.prevZ;for(;w&&w.z>=h;){if(w.x>=p&&w.x<=_&&w.y>=x&&w.y<=m&&w!==a&&!(o===w.x&&c===w.y)&&po(o,c,f,u,l,d,w.x,w.y)&&ht(w.prev,w,w.next)>=0)return!1;w=w.prevZ}let M=i.nextZ;for(;M&&M.z<=A;){if(M.x>=p&&M.x<=_&&M.y>=x&&M.y<=m&&M!==a&&!(o===M.x&&c===M.y)&&po(o,c,f,u,l,d,M.x,M.y)&&ht(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function vg(i,e){let t=i,n=!1;do{let r=t.prev,s=t.next.next;Nu(r,t,t.next,s,!1)&&os(r,s)&&os(s,r)&&(e.push(r.i,t.i,s.i),Xl+=Math.abs(ht(r,t,s)),ls(t),ls(t.next),t=i=s,n=!0),t=t.next}while(t!==i);return n?Li(t):t}function yg(i){let e=i;do{let t=e.next.next;for(;t!==e.prev;){if(e.i!==t.i&&Ig(e,t)){let n=Bu(e,t);e=Li(e,e.next),n=Li(n,n.next),kl.push(n,e);return}t=t.next}e=e.next}while(e!==i)}var Vl=!1;function Sg(i,e,t,n){let r=[];for(let s=0,a=e.length;s<a;s++){let o=e[s]*n,f=s<a-1?e[s+1]*n:i.length,l=Du(i,o,f,n,!1);l===l.next&&ss.add(l),r.push(Pg(l))}r.sort(Mg),wg(i.length/n,e.length),Fu(t,t),Vl=!0;for(let s=0;s<r.length;s++)t=bg(r[s],t);return Vl=!1,Li(t)}function Mg(i,e){return i.x-e.x||i.y-e.y||(i.next.y-i.y)/(i.next.x-i.x)-(e.next.y-e.y)/(e.next.x-e.x)}function bg(i,e){let t=Tg(i,e);if(!t)return e;let n=Bu(t,i),r=n.next;Fu(t,r.next),Li(n.prev,n);let s=t.prev;return ht(s,t,i)===0&&(s.x-t.x)*(i.x-t.x)+(s.y-t.y)*(i.y-t.y)<0?t:Li(t,t.next)}var Uu=16,mt=new Float64Array(0),ho=0,Hl=[],Gl=[];function wg(i,e){let t=Math.ceil((i+2*e)/Uu)+e+2;mt.length<t*4&&(mt=new Float64Array(t*4)),ho=0}function Fu(i,e){let t=i;do{let n=ho++;Hl[n]=t;let r=t.x,s=t.y,a=t.x,o=t.y,f=0;do{let c=t.next;t.z=n,c.x<r&&(r=c.x),c.x>a&&(a=c.x),c.y<s&&(s=c.y),c.y>o&&(o=c.y),t=c}while(++f<Uu&&t!==e);Gl[n]=t;let l=n*4;mt[l]=r,mt[l+1]=s,mt[l+2]=a,mt[l+3]=o}while(t!==e)}function Ag(i,e){let t=i.z*4;e.x<mt[t]&&(mt[t]=e.x),e.y<mt[t+1]&&(mt[t+1]=e.y),e.x>mt[t+2]&&(mt[t+2]=e.x),e.y>mt[t+3]&&(mt[t+3]=e.y)}function Ru(i){let e=Gl[i];for(;e.prev.next!==e;)e=e.next;return Gl[i]=e,e}function Pu(i){let e=Hl[i];for(;e.prev.next!==e;)e=e.next;return Hl[i]=e,e}function Tg(i,e){let t=e,n=i.x,r=i.y,s=-1/0,a;if(as(i,t))return t;for(let d=0,p=0;d<ho;d++,p+=4){if(r<mt[p+1]||r>mt[p+3]||mt[p]>n||mt[p+2]<=s)continue;let x=Ru(d);t=Pu(d);do{if(as(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let _=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(_<=n&&_>s&&(s=_,a=t.x<t.next.x?t:t.next,_===n))return a}t=t.next}while(t!==x)}if(!a)return null;let o=a.x,f=a.y,l=Math.min(r,f),c=Math.max(r,f),u=1/0;for(let d=0,p=0;d<ho;d++,p+=4){if(mt[p+2]<o||mt[p]>n||mt[p+3]<l||mt[p+1]>c)continue;let x=Ru(d);t=Pu(d);do{if(n>=t.x&&t.x>=o&&n!==t.x&&po(r<f?n:s,r,o,f,r<f?s:n,r,t.x,t.y)){let _=Math.abs(r-t.y)/(n-t.x);(os(t,i)||t.y===r&&t.next.y===r&&t.next.x>n)&&(_<u||_===u&&(t.x>a.x||t.x===a.x&&Eg(a,t)))&&(a=t,u=_)}t=t.next}while(t!==x)}return a}function Eg(i,e){return ht(i.prev,i,e.prev)<0&&ht(e.next,i,i.next)<0}var Jt=[],ur=[],Ii=new Uint32Array(0),is=new Uint32Array(0),rs=new Uint32Array(256);function Cg(i,e,t,n){let r=i,s=0;do r.z=Wl(r.x,r.y,e,t,n),Jt[s++]=r,r=r.next;while(r!==i);Rg(s);let a=null;for(let o=0;o<s;o++){let f=Jt[o];f.prevZ=a,a&&(a.nextZ=f),a=f}a.nextZ=null,Jt.fill(null,0,s),ur.fill(null,0,s)}function Rg(i){if(i<=32){for(let e=1;e<i;e++){let t=Jt[e],n=t.z,r=e-1;for(;r>=0&&Jt[r].z>n;)Jt[r+1]=Jt[r],r--;Jt[r+1]=t}return}Ii.length<i&&(Ii=new Uint32Array(i),is=new Uint32Array(i),ur=new Array(i));for(let e=0;e<i;e++)Ii[e]=Jt[e].z;co(i,Jt,Ii,ur,is,0),co(i,ur,is,Jt,Ii,8),co(i,Jt,Ii,ur,is,16),co(i,ur,is,Jt,Ii,24)}function co(i,e,t,n,r,s){rs.fill(0);for(let o=0;o<i;o++)rs[t[o]>>>s&255]++;let a=0;for(let o=0;o<256;o++){let f=rs[o];rs[o]=a,a+=f}for(let o=0;o<i;o++){let f=t[o],l=rs[f>>>s&255]++;n[l]=e[o],r[l]=f}}function Wl(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Pg(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function po(i,e,t,n,r,s,a,o){return(r-a)*(e-o)>=(i-a)*(s-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(r-a)*(n-o)}function Ig(i,e){let t=as(i,e)&&ht(i.prev,i,i.next)>0&&ht(e.prev,e,e.next)>0;return i.next.i!==e.i&&(t||os(i,e)&&os(e,i)&&(ht(i.prev,i,e.prev)!==0||ht(i,e.prev,e)!==0))&&!Lg(i,e)&&(t||Dg(i,e))}function ht(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function as(i,e){return i.x===e.x&&i.y===e.y}function Nu(i,e,t,n,r=!0){let s=ht(i,e,t),a=ht(i,e,n),o=ht(t,n,i),f=ht(t,n,e);return(s>0&&a<0||s<0&&a>0)&&(o>0&&f<0||o<0&&f>0)?!0:r?!!(s===0&&uo(i,t,e)||a===0&&uo(i,n,e)||o===0&&uo(t,i,n)||f===0&&uo(t,e,n)):!1}function uo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Lg(i,e){let t=Math.min(i.x,e.x),n=Math.max(i.x,e.x),r=Math.min(i.y,e.y),s=Math.max(i.y,e.y),a=i;do{let o=a.next;if(a.x>n&&o.x>n||a.x<t&&o.x<t||a.y>s&&o.y>s||a.y<r&&o.y<r){a=o;continue}if(a.i!==i.i&&o.i!==i.i&&a.i!==e.i&&o.i!==e.i&&Nu(a,o,i,e))return!0;a=o}while(a!==i);return!1}function os(i,e){return ht(i.prev,i,i.next)<0?ht(i,e,i.next)>=0&&ht(i,i.prev,e)>=0:ht(i,e,i.prev)<0||ht(i,i.next,e)<0}function Dg(i,e){let t=i,n=!1,r=(i.x+e.x)/2,s=(i.y+e.y)/2;do{let a=t.next;t.y>s!=a.y>s&&r<(a.x-t.x)*(s-t.y)/(a.y-t.y)+t.x&&(n=!n),t=a}while(t!==i);return n}function Bu(i,e){let t=ql(i.i,i.x,i.y),n=ql(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Iu(i,e,t,n){let r=ql(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function ls(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ),Vl&&Ag(i.prev,i.next)}function ql(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null}}function Ug(i,e,t,n){let r=i[e+1],s=0;for(let a=e,o=t-n;a<t;a+=n)s+=(i[o]-i[a])*(i[a+1]-r+(i[o+1]-r)),o=a;return s}var rt=Math.PI,$e=Math.sin,Ze=Math.cos,St=()=>(Zl=Math.imul(Zl,1664525)+1013904223>>>0)/4294967296,fs=i=>i[Math.floor(St()*i.length)],Zl=47,Dt=16772819,et=16775398,_n=14134916,Vu=10319970,hr=2246232,us=1935225,ds=2387557,Vn=16760127,Kl=3156529,Ou={};function Fg(i){return Ou[i]||(Ou[i]=new He(i).toArray())}var xo=new Hr({vertexColors:!0,side:zt,flatShading:!0});xo.shadowSide=zt;var $l=xo.clone();$l.onBeforeCompile=i=>{i.fragmentShader=i.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
if(vUv.y>0.){vec2 f=fract(vUv);float w=smoothstep(.04,.0,max(abs(f.x-.5)-.20,abs(f.y-.52)-.28));float line=step(abs(f.x-.5),.016)+step(abs(f.y-.60),.023);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.047,.094,.119),w*(1.-.6*min(1.,line))*.91);diffuseColor.rgb*=.72+.28*smoothstep(.01,.17,f.y);}`)};$l.defines={USE_UV:1};var gn=class{constructor(){this.p=[],this.c=[],this.u=[]}tri(e,t,n,r,s){this.p.push(...e,...t,...n);let a=Fg(r);this.c.push(...a,...a,...a),s&&this.u.push(...s)}quad(e,t,n,r,s){this.tri(e,t,n,s),this.tri(e,n,r,s)}mesh(e=xo){if(!this.p.length)return null;let t=new mn;t.setAttribute("position",new At(this.p,3)),t.setAttribute("color",new At(this.c,3)),this.u.length&&t.setAttribute("uv",new At(this.u,2)),t.computeVertexNormals();let n=new Ft(t,e);return n.receiveShadow=n.castShadow=!0,n}},Kt=new gn;function qe(i,e,t,n,r,s,a,o=0){let f=n/2*Ze(o),l=n/2*$e(o),c=-r/2*$e(o),u=r/2*Ze(o),d=[[i-f-c,t,e-l-u],[i+f-c,t,e+l-u],[i+f+c,t,e+l+u],[i-f+c,t,e-l+u]],p=d.map(([x,_,m])=>[x,_+s,m]);for(let x=0;x<4;x++){let _=(x+1)%4;Kt.quad(d[_],d[x],p[x],p[_],a)}Kt.quad(...p,a)}function on(i,e,t,n,r,s=12,a=0,o=1){let f;n.forEach(([l,c,u])=>{let d=Array.from({length:s},(p,x)=>[i+c*Ze(a+x*2*rt/s),t+l,e+c*$e(a+x*2*rt/s)*o]);f&&d.forEach((p,x)=>{let _=(x+1)%s;Kt.quad(p,d[_],f[_],f[x],u||r)}),f=d})}var wt=(i,e,t,n,r,s,a=12)=>on(i,e,t,[[0,n],[r,n],[r,0]],s,a);function ku(i,e,t,n,r,s,a,o){qe((i+t)/2,(e+n)/2,r,Math.hypot(t-i,n-e),s,a,o,Math.atan2(n-e,t-i))}function Hu(i,e,t,n){wt(i,e,t,.29*n,4*n,Vn,8),qe(i,e,t+2.35*n,.37*n,2.7*n,.37*n,Vn),qe(i,e,t+3.42*n,.34*n,1.44*n,.32*n,Vn),qe(i,e,t+1*n,.4*n,1.55*n,.31*n,Vn)}function dr(i,e,t,n,r=us){on(i,e,t,[[0,n*.62],[.11*n,n*.81],[.36*n,n*.98],[.61*n,n],[.91*n,n*.89],[1.24*n,n*.56],[1.52*n,n*.22],[1.92*n,.24]],r,24),on(i,e,t+n*1.86,[[0,.2],[.12*n,.17*n],[.22*n,.15*n],[.3*n,.03*n]],Vn),Hu(i,e,t+n*2.08,n*.22)}function an(i,e,t,n,r,s,a=Kl){let o=n/2,f=(l,c)=>[i-l*$e(s),t+c,e+l*Ze(s)];Kt.quad(f(-o,0),f(o,0),f(o,r-o),f(-o,r-o),a);for(let l=0;l<9;l++)Kt.tri(f(0,r-o),f(o*Ze(l*rt/9),r-o+o*$e(l*rt/9)),f(o*Ze((l+1)*rt/9),r-o+o*$e((l+1)*rt/9)),a)}function Jl(i,e,t,n,r,s=12){wt(i,e,t,n,r,Dt,24),wt(i,e,t,n*1.09,.45,et,24),wt(i,e,t+r-1,n*1.13,1.1,et,24),wt(i,e,t+r-1.6,n*1.09,.33,_n,24);for(let a=0;a<s;a++){let o=a*rt*2/s;an(i+Ze(o)*(n+.04),e+$e(o)*(n+.04),t+.9,n*.38,r-3,o,hr),wt(i+Ze(o+rt/s)*n,e+$e(o+rt/s)*n,t+.5,.24,r-1,et,6)}}function zu(i,e,t,n){let r=n;for(let[s,a,o,f]of[[0,16,2,_n],[2,15,9,Dt],[10,15.7,1.6,et],[11.6,15,17,Dt],[28.6,15.9,1,et],[29.6,15,.8,_n],[30.4,15.9,1.3,et],[31.7,15.3,1.3,us]])qe(i,e,t+s*r,2*a*r,2*a*r,o*r,f);for(let s=0;s<4;s++){let o=function(f,l){return[i+r*(Ze(a)*l-$e(a)*f),e+r*($e(a)*l+Ze(a)*f)]},a=s*rt/2;for(let f of[-14.45,-13.1,-5.7,-4.5,4.5,5.7,13.1,14.45]){wt(...o(f,15.1),t+r*2,r*.6,26*r,et,8);for(let l of[2,8,12,25,27])qe(...o(f,15.25),t+l*r,1.6*r,1.6*r,.9*r,_n)}for(let f of[-9.3,0,9.3]){for(let[l,c,u]of[[2.3,6,3.8],[13,9,3.7],[23.8,3.4,3.4]])an(...o(f,15.05),t+r*(l-.4),r*(u+1.6),r*(c+1.45),a,_n),an(...o(f,15.12),t+r*(l-.12),r*(u+.87),r*(c+.8),a,et),an(...o(f,15.17),t+r*l,r*u,r*c,a,hr),qe(...o(f,15.24),t+l*r,.19*r,.21*r,c*r,et,a),qe(...o(f,15.27),t+(l+.6*c)*r,.2*r,u*r,.24*r,et,a),qe(...o(f,15.38),t+r*(l-.4),r*1.1,r*(u+1.7),.58*r,et,a);an(...o(f,15),t+28*r,r*8.6,r*6.8,a,et),an(...o(f,15.1),t+29.7*r,r*6.8,r*4.4,a,us)}}for(let s of[-10,0,10]){let a=i+14*r,o=e+s*r;wt(a,o,t,5*r,r*24,Dt,16);for(let f of[9,20,23])wt(a,o,t+f*r,5.3*r,.85*r,et,16);for(let f=-1;f<=1;f++)for(let l of[2,12])an(a+5.1*r*Ze(f*.78),o+5.1*r*$e(f*.78),t+l*r,1.8*r,6*r,f*.78,hr);on(a,o,t+24*r,[[0,5.6*r],[3*r,4*r],[5*r,.1]],ds,16)}for(let s of[-9,9])for(let a of[-9,9])Jl(i+s*r,e+a*r,t+33*r,3.75*r,10*r,8),dr(i+s*r,e+a*r,t+43*r,4.65*r);Jl(i,e,t+33*r,5.7*r,14*r),dr(i,e,t+47*r,6.6*r)}function Ng(i,e,t,n,r){function s(a,o,f){let l=(c,u)=>[i+f*Ze(n)-c*$e(n),t+u,e+f*$e(n)+c*Ze(n)];for(let c=0;c<32;c++)Kt.tri(l(0,0),l(a*Ze(c*rt/16),a*$e(c*rt/16)),l(a*Ze((c+1)*rt/16),a*$e((c+1)*rt/16)),o)}s(r*1.15,Vn,.04),s(r,Kl,.08);for(let a=0;a<12;a++){let o=$e(a*rt/6)*r*.82;qe(i-o*$e(n)+.11*Ze(n),e+o*Ze(n)+.11*$e(n),t+r*.82*Ze(a*rt/6),.14,.11,.21,et,n)}qe(i+.16*Ze(n),e+.16*$e(n),t,.09,.13,r*.78,et,n),qe(i+.16*Ze(n)-.3*r*$e(n),e+.16*$e(n)+.3*r*Ze(n),t,.1,r*.67,.13,et,n)}function Bg(i,e,t){if(t<1710||t===1793){qe(i,e,0,8,23,14,Dt),qe(i,e,14,9,24,1,ds),dr(i,e,15,2.7);return}let n=t>=1910;for(let[s,a,o]of n?[[0,22,17],[17,17.4,14],[31,14,13],[44,11,11]]:[[0,21,15],[15,15,13],[28,11,11]]){let f=a/2;qe(i,e,s,a,a,o,Dt);for(let[l,c,u,d]of[[0,1.5,.9,_n],[1,1,.6,et],[o-3,.9,.45,_n],[o-2.2,1.4,.65,et],[o-1.5,2.1,.8,et],[o-.7,2.55,.7,ds]])qe(i,e,s+l,a+c,a+c,u,d);for(let l=0;l<4;l++){let c=l*rt/2,u=(p,x)=>[i+x*Ze(c)-p*$e(c),e+x*$e(c)+p*Ze(c)],d=a*.39;an(...u(0,f+.01),s+.3,d+1.8,o-2.8,c,_n),an(...u(0,f+.08),s+.4,d+1,o-3.5,c,et),an(...u(0,f+.13),s+.45,d,o-4.1,c,s>1?Kl:5850680),s>1&&on(...u(0,f+.18),s+3,[[0,d*.26],[.55,d*.21],[3,d*.14],[3.3,0]],10516550,10);for(let p of[-.9,-.65,.65,.9]){wt(...u(p*f,f+.12),s+.5,f*.076,o-2.8,et,8);for(let x of[1,o-4.1])qe(...u(p*f,f+.19),s+x,f*.22,f*.22,1.3,_n)}for(let p of[-.9,.9])on(...u(p*f,f),s+o,[[0,.9],[1.1,.83],[3,.08]],et,6)}}let r=n?55:39;qe(i,e,r,9.4,9.4,6,Dt);for(let s=0;s<4;s++)Ng(i+4.71*Ze(s*rt/2),e+4.71*$e(s*rt/2),r+3,s*rt/2,2.1);on(i,e,r+6,[[0,7],[1,6.2],[3,4.7],[5,4],[6,3],[7,2.6],[7.3,3,Vn],[8,2.4],[14,.75],[16,.5,Vn]],us,8,rt/8),Hu(i,e,r+22,1.3)}function Og(i){Kt=new gn;let e=i===1558,t=[[-335,209],[-258,95],[5,-61],[222,-136],[200,36],[182,195],[-70,208],[-335,209]];for(let n=1;n<t.length;n++){let[r,s]=t[n-1],[a,o]=t[n],f=Math.hypot(a-r,o-s),l=Math.atan2(o-s,a-r),c=e?6:9.2;ku(r,s,a,o,0,4,c,e?8671798:Dt),ku(r,s,a,o,c-1,4.4,1,e?5782320:et);for(let u=0;u<f;u+=e?1.5:3.3){let d=r+u*Ze(l),p=s+u*$e(l);if(e){qe(d,p,0,1.1,4.3,c+.35,9856317,l);continue}qe(d,p,c,2.05,3.96,1.65,et,l),qe(d,p,c+1.65,2.17,4,.21,_n,l),u%2<1&&qe(d,p,5,.46,4.09,1.48,Vu,l),u%7<3.3&&an(d-2.05*$e(l),p+2.05*Ze(l),.2,4.8,6.2,l+rt/2,13940892)}}for(let[n,r,s]of[[0,15,8.3],[1,17,10],[3,16,8],[5,13,6.6],[6,14,6.5],[2,13,7.8]]){let[a,o]=t[n],f=n===1?12:4;e&&(r=9,s=6);let l=rt/f;on(a,o,0,[[0,s*1.1],[2,s],[r-2,s],[r-1,s*1.12],[r,s*1.12],[r,0]],e?10778188:Dt,f,l);for(let c of[r-2,r-.3])on(a,o,c,[[0,s*1.15],[.5,s*1.15]],e?6638390:et,f,l);for(let c=0;c<f;c++)for(let u of f===4?[-2.8,0,2.8]:[0])for(let d of[.39,.73]){let p=c*2*rt/f,x=s*Ze(l)+.07;qe(a+Ze(p)*x-$e(p)*u,o+$e(p)*x+Ze(p)*u,r*d,.2,.77,1.9,hr,p)}n===2&&!e?(Jl(a,o,r,4,8,8),dr(a,o,r+8,4.2)):(n!==5||e)&&(on(a,o,r,[[0,s*1.28],[.6,s*1.29],[s*.7,s*.58],[s*1.95,.28]],e?6896680:ds,f,l),wt(a,o,r+s*1.94,.18,2.8,Vn,6))}if(e||Bg(200,36,i),i>=1710?zu(155,67,0,1):(qe(156,65,0,20,17,14,e?11830609:Dt),qe(156,65,14,22,18,1,ds),wt(155,65,15,3.5,5,Dt),dr(155,65,20,3.4)),i>=1636){zu(84,-21,0,.62),qe(55,-22,0,43,17,10,Dt),qe(55,-22,10,45,19,1,us);for(let n=0;n<9;n++)an(37+4.2*n,-13.4,2,2,5.7,rt/2,hr);i>=1793&&(wt(42,-2,0,4,7,Dt),dr(42,-2,7,3.6))}if(i>=1710){wt(120,69,0,9,7,Dt,16),wt(120,69,7,9.4,.75,et,16);for(let n=0;n<15;n++)qe(102+n,69,0,1,6,n*.5+.25,_n)}return Kt.mesh()}function cs(i,e,t,n){let r=e.flat(),s=[],a=0;for(let l=0;l<e.length-1;l++)a+=e[l].length/2,s.push(a);let o=mo(r,s),f=l=>[r[l*2],t,r[l*2+1]];for(let l=0;l<o.length;l+=3)i.tri(f(o[l]),f(o[l+1]),f(o[l+2]),n)}var kg=[15717030,12812897,15916968,14920314,15918539,15379590,15319697,16180156,13029037,14992297],zg=[9916734,8407360,10641478,6649974,6387061,8863538,12615e3,8410186,4813676];function Vg(i,e,t,n,r,s){let a=e.length;for(let l=0;l<a;l+=2){let c=e[l],u=e[l+1],d=e[(l+2)%a],p=e[(l+3)%a],x=Math.max(1,Math.round(Math.hypot(c-d,u-p)/3.6)),_=Math.max(1,Math.round(t/3.6)),m=[c,0,u],h=[d,0,p],A=[d,t,p],w=[c,t,u];i.tri(m,h,A,r,[0,0,x,0,x,_]),i.tri(A,w,m,r,[x,_,0,_,0,0])}let o=mo(e),f=l=>[e[l*2],t,e[l*2+1]];if(a===8&&t<15){let l=f(0),c=f(1),u=f(2),d=f(3),p=i,x=(_,m,h,A)=>{let w=E=>[(_[0]+m[0])*(1-E)*.5+(h[0]+A[0])*E*.5,t+n,(_[2]+m[2])*(1-E)*.5+(h[2]+A[2])*E*.5],M=w(.17),R=w(.83);for(let E of[[_,m,M],[h,A,R],[m,h,R],[m,R,M],[A,_,M],[A,M,R]])p.tri(...E,s,[0,0,0,0,0,0])};Math.hypot(l[0]-c[0],l[2]-c[2])<Math.hypot(l[0]-d[0],l[2]-d[2])?x(l,c,u,d):x(c,u,d,l)}else for(let l=0;l<o.length;l+=3)i.tri(f(o[l]),f(o[l+1]),f(o[l+2]),s,[0,0,0,0,0,0])}function Yl(i,e,t,n,r,s,a,o){let f=s/2/(Math.hypot(n-e,r-t)||1),l=(r-t)*f,c=(e-n)*f;i.quad([e-l,a,t-c],[e+l,a,t+c],[n+l,a,r+c],[n-l,a,r-c],o)}function Gu(i,e){let t=new lo({canvas:i,antialias:!0,alpha:!1,powerPreference:"high-performance"});t.shadowMap.enabled=!0,t.shadowMap.type=Zr,t.shadowMap.autoUpdate=!1;let n=new Br,r=new Pt(49,1,.65,14e3),s=16175018;n.background=new He(s),n.fog=new Nr(s,48e-5);let a=new Yr(16768682,3.55);a.position.set(-165,380,650),a.castShadow=!0,a.shadow.mapSize.set(1536,1536),Object.assign(a.shadow.camera,{left:-410,right:410,top:410,bottom:-410,near:10,far:1510}),a.shadow.camera.updateProjectionMatrix(),a.shadow.normalBias=.56,a.shadow.bias=-22e-5;let o=new qr(14609407,13941679,1.16);n.add(a,a.target,o);let f=new Ft(new Vr(9800,28,18),new kt({side:Tt,depthWrite:!1,uniforms:{night:{value:0}},vertexShader:"varying vec3 ray;void main(){ray=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`
 varying vec3 ray;uniform float night;
 float hash(vec2 p){return fract(sin(dot(mod(p,300.),vec2(23.12,78.95)))*4834.15);}
 float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
 void main(){vec3 v=normalize(ray);float y=max(.001,v.y);vec2 p=v.xz/(y+.092)*vec2(1.2,1.9);
 vec3 toSun=normalize(vec3(-.861,.127,-.44));float s=distance(v,toSun);
 vec3 color=mix(vec3(1.,.802,.645),vec3(.27,.57,.76),pow(smoothstep(-.025,.34,y),.6));
 float n=.5*noise(p)+.25*noise(p*2.35)+.14*noise(p*5.)+.08*noise(p*9.);
 color=mix(color,vec3(1.,.814,.71),.81*smoothstep(.445,.72,n)*smoothstep(.0,.08,y));
 color=mix(color,vec3(1.,.72,.42),.59*exp(-s*4.))+vec3(1,.72,.44)*(.61*exp(-s*9.)+.52*exp(-s*38.));
 color+=vec3(.7,.57,.45)*(1.-smoothstep(.028,.031,s));
 color=mix(color,vec3(.059,.102,.193)+vec3(.4,.25,.23)*pow(1.-y,8.)+.7*step(.998,hash(floor(v.xy*980.))),night);
 gl_FragColor=vec4(color,1.);}
 `}));n.add(f);let l=new kt({side:zt,uniforms:{night:{value:0}},vertexShader:"varying vec3 P;void main(){P=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`
 varying vec3 P;uniform float night;
 void main(){vec3 V=P-cameraPosition;float d=length(V);vec3 v=normalize(V);vec2 p=P.xz;
 float waves=sin(p.x*.27+p.y*.745+sin(p.y*.35))+sin(p.y*.45+cos(p.x*.337))+sin(p.x*.53+p.y*.273);
 float g=pow(max(0.,dot(normalize(v.xz),normalize(vec2(-.84,-.42)))),18.);
 vec3 w=mix(vec3(.157,.405,.47),vec3(.7,.803,.78),pow(1.+v.y,3.))+waves*.021;
 w=mix(w,vec3(1.,.699,.395),g*.72)+vec3(1.,.89,.58)*g*smoothstep(1.1,2.9,waves);
 gl_FragColor=vec4(mix(mix(w,vec3(.10,.19,.28)+.011*waves,night),mix(vec3(.98,.81,.67),vec3(.23,.25,.36),night),1.-exp(-.00000060*d*d)),1.);}
 `}),c=!1,u=!1,d=new Mn,p=0,x=[],_=new Mn;n.add(d,_);function m(C){if(C===p)return;p=C,Zl=248134,d.traverse(H=>H.geometry?.dispose()),d.clear(),x=[],_.traverse(H=>H.geometry?.dispose()),_.clear();let S=(H,$,ee=!1)=>{let ye=H.mesh($);return ye&&(ye.castShadow=ee,d.add(ye)),ye},y=new gn,P=new gn,B=new gn,V=new gn;cs(y,[[-9200,-9200,9200,-9200,9200,9200,-9200,9200]],-.14,C<1710?11381617:13152390),S(y);for(let[H,$]of e.w)(!H||C>=1817)&&cs(B,$,.02,16777215);C<1817&&cs(B,[[-1350,-260,-280,-980,390,-1030,210,-375,50,-182,-207,-22,-480,170,-900,370]],.1,16777215),S(B,l);let q={1558:360,1636:820,1670:1040,1710:1350,1793:1840,1858:2220,1912:3020,1925:3580,1975:5270}[C]||(C<1636?620:C<1670?950:C<1858?2070:C<1912?2700:C<2e3?6050:9700);function Z(H,$){return Math.hypot(H-125,$-50)<q&&!(C<1817&&$<-.67*H-116)&&!(C<1710&&$>342)}if(C>=1817)for(let H of e.g)cs(P,[H],-.07,fs([9610600,7574855,11256172,10988386]));C>=1558&&cs(P,[[-334,209,-254,97,5,-60,222,-135,181,192,-70,208]],-.04,10595684),S(P);for(let[H,$,ee]of e.r){if(C<1817&&(!Z(ee[0],ee[1])||$)||C<1975&&Math.hypot(ee[0],ee[1])>q*1.05)continue;let ye=H*(C<1817?.52:1);for(let Ee=2;Ee<ee.length;Ee+=2){let Ie=ee[Ee-2],Oe=ee[Ee-1],X=ee[Ee],K=ee[Ee+1],de=$?.5:C<1817?-.025:H>4?-.024:-.032;Yl(V,Ie,Oe,X,K,ye+(H>6?4:.3),de,H<5?14994850:15324344),H>5&&Yl(V,Ie,Oe,X,K,ye,de+.012,C<1912?12032377:9799549),H>=10&&C>=1975&&Yl(V,Ie,Oe,X,K,.22,de+.032,16248009)}}S(V);let W=new Map;for(let[H,$,ee]of e.b){let ye=ee[0],Ee=ee[1],Ie=Math.hypot(ye,Ee),Oe=Math.floor(ye/500),X=Math.floor(Ee/500),K=Oe+" "+X;if(!Z(ye,Ee)||$>C||C<1636||C<1858&&ye<220&&Ee<210&&Ee>-.5*ye-50||C<1817&&St()>.49||C<1912&&(H>23||St()>.83)||C<1975&&H>30)continue;W.has(K)||W.set(K,{arr:[],x:Oe*500+250,z:X*500+250});let de=C<1817?3+St()*3:C<1912?Math.min(H,12):H;W.get(K).arr.push([ee,de,1.5+St()*2,C<1710?fs([12161631,9001016]):fs(kg),fs(zg)])}x=[...W.values()],d.add(Og(C)),Kt=new gn;let j=[[2707001,4945981],[5797177,9019202],[5398834,7965753],[3957054,6127698],[6784066,9544774],[7636541,12627264]];function z(H,$,ee){let[ye,Ee]=fs(j),Ie=ee||5+St()*7,Oe=Ie*(.24+St()*.21);H>202&&H<317&&Math.abs($-42)<11||Math.hypot(H-180,$-56)<49||Math.hypot(H-80,$+18)<27||(Math.abs(H)+Math.abs($)<840&&wt(H,$,0,.24,Ie*.51,5654328,5),on(H,$,0,[[Ie*.13,.19],[Ie*.44,Oe*.91],[Ie*.68,Oe,Ee],[Ie*.92,Oe*.61,Ee],[Ie*1.04,.01,Ee]],ye,6,St(),.72+St()*.34))}for(let H=0;H<e.t.length;H+=2)(C>=1817||Z(e.t[H],e.t[H+1]))&&Math.hypot(e.t[H],e.t[H+1])<1130&&z(e.t[H],e.t[H+1]);for(let H=0;H<670;H++){let $=-2250+St()*3e3,ee=-2930-.76*$+St()*955;z($,ee,7+St()*10)}if(C>=1817)for(let[H,$,ee,ye]of[[244,-131,210,198],[260,-130,224,202],[-305,227,144,222],[-275,271,178,260],[-242,50,157,-158],[7,-236,-339,-94],[204,-586,-621,-101]]){let Ee=Math.hypot(ee-H,ye-$);for(let Ie=0;Ie<Ee;Ie+=6.5)z(H+(ee-H)*Ie/Ee+St()*3,$+(ye-$)*Ie/Ee+St()*3)}if(C<1817)for(let H=0;H<(C===1558?24:130);H++){let $=C===1558?St()*230-115:220+St()*430,ee=C===1558?36+St()*128:-90+St()*305;qe($,ee,0,10,7,4,13081448),on($,ee,4,[[0,8],[4,.3]],7816754,4,rt/4,.7)}S(Kt,xo,!0);for(let[H,$]of[[-650,-315],[-510,-590],[-1050,-105],[-311,-632],[15,-874],[-837,-290],[-710,-488],[-1145,101]]){Kt=new gn;let ee=-.64,ye=St()>.52?1:-1;if(qe(0,0,.14,43,9,2.45,3685953,ee),qe(0,0,2.6,40,9.3,.57,et,ee),C>=1858){qe(0,0,3.15,31,7.4,2.4,Dt,ee),qe(0,0,5.55,32,8.3,.35,et,ee),qe(0,0,5.94,14,5,2.8,Dt,ee),wt(4,-3,8.7,1.4,3.4,9977646);for(let Ie=-13;Ie<14;Ie+=2.3)qe(Ie*Ze(ee),Ie*$e(ee),3.7,1.5,7.55,1.2,hr,ee)}else wt(0,0,2.6,.4,23,Vu,6),Kt.tri([0,24,0],[0,6,0],[-13,6,9],et);let Ee=Kt.mesh();Ee.position.set(H,0,$),_.add(Ee)}t.shadowMap.needsUpdate=!0}function h(C){let S=C.mesh($l);return S&&d.add(S),S}let A=0,w=0;function M(C){let{x:S,z:y,yaw:P,angle:B,d:V,walk:q,map:Z}=C;r.fov=q?71:Z?40:48,r.aspect=innerWidth/innerHeight;let W=V*Ze(B);r.near=q?.21:Math.max(.52,V/210),r.position.set(S+$e(P)*W,q?2.45:$e(B)*V+C.h,y+Ze(P)*W),r.lookAt(S-$e(P)*(q?22:0),q?2.45+22*Math.tan(-B):C.h,y-Ze(P)*(q?22:0)),r.updateProjectionMatrix(),f.position.copy(r.position),n.fog.density=Z?48e-6:Math.min(91e-5,.64/V);for(let j of x){let z=Math.hypot(j.x-S,j.z-y),H=z<Math.max(1460,V*1.18+480);if(H&&!j.m){let $=new gn;for(let ee of j.arr)Vg($,...ee);j.m=h($)}j.m&&(j.m.visible=H,j.m.castShadow=z<890)}(Math.abs(A-S)+Math.abs(w-y)>145||c!==Z)&&(A=S,w=y,a.position.set(S-165,380,y+650),a.target.position.set(S,0,y),t.shadowMap.needsUpdate=!0,c=Z),t.render(n,r)}function R(C){u=C,f.material.uniforms.night.value=l.uniforms.night.value=+C,o.intensity=C?.8:1.16,o.color.setHex(C?8232424:14609407),a.intensity=C?.58:3.55,a.color.setHex(C?10205183:16768682),n.fog.color.setHex(C?4736871:s)}function E(){t.setPixelRatio(Math.min(window.devicePixelRatio,1.6)),t.setSize(innerWidth,innerHeight,!1)}E();function L(C,S,y){let P=new N(C,y,S).project(r);return P.z>1||P.z<-1?null:[(P.x+1)*innerWidth/2,(1-P.y)*innerHeight/2]}return{setYear:m,light:R,render:M,resize:E,pos:L}}function Wu(i,e){let t=i.getContext("2d"),n,r=1,s,a=!1;function o(){i.width=innerWidth,i.height=innerHeight}o();function f(d,p){return[innerWidth/2+(d-n.x)*r,innerHeight/2+(p-n.z)*r]}function l(d,p=!0){for(let x=0;x<d.length;x+=2)x?t.lineTo(d[x],d[x+1]):t.moveTo(d[x],d[x+1]);p&&t.closePath()}function c(d,p){t.fillStyle=p,t.beginPath(),l(d),t.fill()}function u(d){n=d,r=i.height/n.d,t.setTransform(1,0,0,1,0,0),t.fillStyle=a?"#354657":"#e5d7b4",t.fillRect(0,0,i.width,i.height),t.translate(i.width/2,i.height/2),t.scale(r,r),t.translate(-n.x,-n.z);for(let x of e.g)c(x,a?"#204342":"#aaba88");for(let[x,_]of e.w)(!x||s>=1817)&&(t.fillStyle=a?"#143144":"#5e999f",t.beginPath(),_.forEach(m=>l(m)),t.fill("evenodd"));for(let[x,_,m]of e.r)t.beginPath(),l(m,!1),t.lineWidth=x,t.strokeStyle=a?"#5c6872":"#fff7dd",t.stroke();let p=s>=2e3?9600:s<1700?900:s<1820?1800:s<1900?2400:4400;for(let[,x,_]of e.b)s>=1636&&x<=s&&Math.hypot(_[0],_[1])<p&&Math.abs(n.x-_[0])<i.width/r+100&&Math.abs(n.z-_[1])<n.d+100&&c(_,a?"#ae9283":"#b8825c");c([-335,209,-258,95,5,-61,222,-136,182,195,-70,208],a?"#437663":"#a4b671"),t.lineWidth=7,t.strokeStyle=s===1558?"#68422d":"#fffbe8",t.stroke(),c([130,50,175,50,175,86,130,86],"#2a756b")}return{resize:o,render:u,pos:f,setYear:d=>s=d,light:d=>a=d}}var $t=[[1558,"\u041A\u0440\u0435\u043F\u043E\u0441\u0442\u044C \u043D\u0430 \u0445\u043E\u043B\u043C\u0435","\u041D\u0430 \u043B\u0435\u0432\u043E\u043C \u0431\u0435\u0440\u0435\u0433\u0443 \u0412\u043E\u043B\u0433\u0438 \u0437\u0430\u043A\u043B\u0430\u0434\u044B\u0432\u0430\u044E\u0442 \u0434\u0435\u0440\u0435\u0432\u044F\u043D\u043D\u0443\u044E \u043A\u0440\u0435\u043F\u043E\u0441\u0442\u044C.","wood"],[1636,"\u0412\u0441\u0442\u0440\u0435\u0447\u0430 \u043D\u0430 \u0412\u043E\u043B\u0433\u0435","\u041D\u0430 \u0431\u0435\u0440\u0435\u0433\u0443 \u0441\u043E\u0431\u0438\u0440\u0430\u044E\u0442\u0441\u044F \u0437\u0440\u0438\u0442\u0435\u043B\u0438. \u041A \u0433\u043E\u0440\u043E\u0434\u0443 \u043F\u043E\u0434\u0445\u043E\u0434\u0438\u0442 \u043A\u043E\u0440\u0430\u0431\u043B\u044C \u043F\u043E\u0441\u043E\u043B\u044C\u0441\u0442\u0432\u0430.","salute"],[1670,"\u041D\u043E\u0447\u044C \u0443 \u0441\u0442\u0435\u043D \u043A\u0440\u0435\u043C\u043B\u044F","\u0427\u0430\u0441\u0442\u044C \u0437\u0430\u0449\u0438\u0442\u043D\u0438\u043A\u043E\u0432 \u043F\u043E\u043C\u043E\u0433\u0430\u0435\u0442 \u0440\u0430\u0437\u0438\u043D\u0446\u0430\u043C \u043F\u043E\u0434\u043D\u044F\u0442\u044C\u0441\u044F \u043D\u0430 \u0441\u0442\u0435\u043D\u044B.","razin"],[1710,"\u041F\u044F\u0442\u044C \u043A\u0443\u043F\u043E\u043B\u043E\u0432 \u043D\u0430\u0434 \u0433\u043E\u0440\u043E\u0434\u043E\u043C","\u0421\u0442\u0440\u043E\u0438\u0442\u0435\u043B\u044C\u0441\u0442\u0432\u043E \u043D\u043E\u0432\u043E\u0433\u043E \u0423\u0441\u043F\u0435\u043D\u0441\u043A\u043E\u0433\u043E \u0441\u043E\u0431\u043E\u0440\u0430 \u043F\u043E\u0434\u0445\u043E\u0434\u0438\u0442 \u043A \u043A\u043E\u043D\u0446\u0443.","domes"],[1793,"\u0412 \u0433\u043E\u0441\u0442\u044F\u0445 \u0443 \u043A\u0443\u043F\u0446\u043E\u0432","\u041F\u0430\u043B\u043B\u0430\u0441 \u043E\u043F\u0438\u0441\u044B\u0432\u0430\u0435\u0442 \u0432\u0435\u0447\u0435\u0440 \u0432 \u0418\u043D\u0434\u0438\u0439\u0441\u043A\u043E\u043C \u043F\u043E\u0434\u0432\u043E\u0440\u044C\u0435.","india"],[1858,"\u0413\u043E\u0440\u043E\u0434 \u0433\u043B\u0430\u0437\u0430\u043C\u0438 \u0414\u044E\u043C\u0430","\u041F\u043E\u0434 \u0432\u0435\u0447\u0435\u0440 \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u044E\u0442\u0441\u044F \u043B\u0430\u0432\u043A\u0438, \u0443\u043B\u0438\u0446\u044B \u043D\u0430\u043F\u043E\u043B\u043D\u044F\u044E\u0442\u0441\u044F \u043B\u044E\u0434\u044C\u043C\u0438.","bees"],[1912,"\u0412\u0440\u0435\u043C\u044F \u043F\u043E \u0431\u0430\u0448\u0435\u043D\u043D\u044B\u043C \u0447\u0430\u0441\u0430\u043C","\u0413\u043B\u0430\u0432\u043D\u044B\u0439 \u0432\u0445\u043E\u0434 \u0432 \u043A\u0440\u0435\u043C\u043B\u044C \u043F\u043E\u043B\u0443\u0447\u0430\u0435\u0442 \u043D\u043E\u0432\u044B\u0439 \u043E\u0440\u0438\u0435\u043D\u0442\u0438\u0440.","clock"],[1925,"\u0410\u0441\u0442\u0440\u0430\u0445\u0430\u043D\u044C \u0432 \u043E\u0431\u044A\u0435\u043A\u0442\u0438\u0432\u0435","\u0423\u043B\u0438\u0446\u044B, \u0440\u044B\u043D\u043A\u0438 \u0438 \u043A\u0440\u0435\u043C\u043B\u044C \u043D\u0430 \u0444\u043E\u0442\u043E\u0433\u0440\u0430\u0444\u0438\u044F\u0445 \u0438\u0437 \u0430\u0440\u0445\u0438\u0432\u0430 \u041D\u0430\u043D\u0441\u0435\u043D\u0430.","nansen"],[1975,"\u0413\u043E\u0440\u043E\u0434 \u0432 \u043A\u0430\u0434\u0440\u0435","\u041D\u0430 \u044D\u043A\u0440\u0430\u043D \u0432\u044B\u0445\u043E\u0434\u0438\u0442 \u043A\u043E\u043C\u0435\u0434\u0438\u044F \u0413\u0430\u0439\u0434\u0430\u044F \xAB\u041D\u0435 \u043C\u043E\u0436\u0435\u0442 \u0431\u044B\u0442\u044C!\xBB.","film"],[2026,"\u0410\u0441\u0442\u0440\u0430\u0445\u0430\u043D\u0441\u043A\u0438\u0439 \u043A\u0440\u0435\u043C\u043B\u044C","\u041F\u0443\u0442\u0435\u0448\u0435\u0441\u0442\u0432\u0438\u0435 \u043F\u043E \u0433\u043E\u0440\u043E\u0434\u0443 \u043E\u0442 \u0434\u0435\u0440\u0435\u0432\u044F\u043D\u043D\u043E\u0439 \u043A\u0440\u0435\u043F\u043E\u0441\u0442\u0438 \u0434\u043E \u043D\u0430\u0448\u0438\u0445 \u0434\u043D\u0435\u0439.","opera"]],En=[["wood",1558,"\u041A\u0440\u0435\u043C\u043B\u044C","\u0413\u043E\u0440\u043E\u0434","\u041A\u0440\u0435\u043F\u043E\u0441\u0442\u044C \u043D\u0430 \u043B\u0435\u0432\u043E\u043C \u0431\u0435\u0440\u0435\u0433\u0443",-115,117,6,"\u0417\u0430\u044F\u0447\u0438\u0439 \u0431\u0443\u0433\u043E\u0440","\u041C\u0435\u0441\u0442\u043E \u043A\u0440\u0435\u043F\u043E\u0441\u0442\u0438","\u0423 \u043A\u0440\u0435\u043F\u043E\u0441\u0442\u0438, \u043A\u043E\u0442\u043E\u0440\u0443\u044E \u043D\u0430\u0447\u0430\u043B\u0438 \u0441\u0442\u0440\u043E\u0438\u0442\u044C \u043F\u043E\u0434 \u0440\u0443\u043A\u043E\u0432\u043E\u0434\u0441\u0442\u0432\u043E\u043C \u0418\u0432\u0430\u043D\u0430 \u0412\u044B\u0440\u043E\u0434\u043A\u043E\u0432\u0430, \u0431\u044B\u043B\u043E \u0441\u0440\u0430\u0437\u0443 \u043D\u0435\u0441\u043A\u043E\u043B\u044C\u043A\u043E \u0440\u0443\u0431\u0435\u0436\u0435\u0439 \u0437\u0430\u0449\u0438\u0442\u044B. \u0412\u044B\u0441\u043E\u043A\u0438\u0439 \u0431\u0435\u0440\u0435\u0433, \u0440\u0435\u043A\u0438 \u0438 \u0437\u0430\u0431\u043E\u043B\u043E\u0447\u0435\u043D\u043D\u044B\u0435 \u043D\u0438\u0437\u0438\u043D\u044B \u0437\u0430\u0442\u0440\u0443\u0434\u043D\u044F\u043B\u0438 \u043F\u043E\u0434\u0445\u043E\u0434 \u043A \u0441\u0442\u0435\u043D\u0430\u043C. \u0421\u0432\u0435\u0440\u0445\u0443 \u0432\u0438\u0434\u043D\u043E, \u043A\u0430\u043A \u043E\u0447\u0435\u0440\u0442\u0430\u043D\u0438\u044F \u0445\u043E\u043B\u043C\u0430 \u0437\u0430\u0434\u0430\u043B\u0438 \u0432\u044B\u0442\u044F\u043D\u0443\u0442\u0443\u044E \u0444\u043E\u0440\u043C\u0443 \u043A\u0440\u0435\u043C\u043B\u044F. \u041F\u0435\u0440\u0432\u044B\u0435 \u0441\u0442\u0435\u043D\u044B \u0437\u0434\u0435\u0441\u044C \u0431\u044B\u043B\u0438 \u0434\u0435\u0440\u0435\u0432\u044F\u043D\u043D\u044B\u043C\u0438.",["kremmuseum","krem","sh48","b1ee43cada"],"b1ee43cada","\u041F\u043B\u0430\u043D 1744 \u0433\u043E\u0434\u0430 \u043F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0435\u0442 \u043A\u0440\u0435\u043F\u043E\u0441\u0442\u044C \u0441\u043F\u0443\u0441\u0442\u044F \u043F\u043E\u0447\u0442\u0438 \u0434\u0432\u0430 \u0441\u0442\u043E\u043B\u0435\u0442\u0438\u044F \u043F\u043E\u0441\u043B\u0435 \u043E\u0441\u043D\u043E\u0432\u0430\u043D\u0438\u044F."],["stone",1582,"\u041A\u0440\u0435\u043C\u043B\u044C","\u0413\u043E\u0440\u043E\u0434","\u041A\u043E\u0433\u0434\u0430 \u0441\u0442\u0435\u043D\u044B \u0441\u0442\u0430\u043B\u0438 \u043A\u0430\u043C\u0435\u043D\u043D\u044B\u043C\u0438",-254,98,19,"\u041A\u0440\u0430\u0441\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430","\u0423\u0447\u0430\u0441\u0442\u043E\u043A \u0441\u0442\u0435\u043D\u044B","\u0412 1582\u20131589 \u0433\u043E\u0434\u0430\u0445 \u0432\u043E\u043A\u0440\u0443\u0433 \u043A\u0440\u0435\u043F\u043E\u0441\u0442\u0438 \u0432\u044B\u0440\u043E\u0441 \u043F\u043E\u044F\u0441 \u043A\u0438\u0440\u043F\u0438\u0447\u043D\u044B\u0445 \u0441\u0442\u0435\u043D \u0441 \u0431\u0430\u0448\u043D\u044F\u043C\u0438. \u041F\u043E\u0441\u043C\u043E\u0442\u0440\u0438\u0442\u0435, \u043A\u0430\u043A \u043E\u0441\u0442\u0440\u044B\u0439 \u0437\u0430\u043F\u0430\u0434\u043D\u044B\u0439 \u0443\u0433\u043E\u043B \u0432\u044B\u0445\u043E\u0434\u0438\u0442 \u043A \u0432\u043E\u0434\u0435. \u0421 \u044D\u0442\u043E\u0439 \u0441\u0442\u043E\u0440\u043E\u043D\u044B \u043E\u0441\u043E\u0431\u0435\u043D\u043D\u043E \u0445\u043E\u0440\u043E\u0448\u043E \u0432\u0438\u0434\u043D\u043E, \u043F\u043E\u0447\u0435\u043C\u0443 \u0443 \u043A\u0440\u0435\u043C\u043B\u044F \u043D\u0435\u0442 \u043F\u0440\u0430\u0432\u0438\u043B\u044C\u043D\u043E\u0433\u043E \u043F\u0440\u044F\u043C\u043E\u0443\u0433\u043E\u043B\u044C\u043D\u043E\u0433\u043E \u043F\u043B\u0430\u043D\u0430.",["krem","kremmuseum","sh45"],"f69cf095eb","\u041A\u0440\u0435\u043C\u043B\u044C \u0441\u043E \u0441\u0442\u043E\u0440\u043E\u043D\u044B \u0440\u0435\u043A\u0438. \u0413\u0440\u0430\u0432\u044E\u0440\u0430 \u0438\u0437 \u0438\u0437\u0434\u0430\u043D\u0438\u044F \u0421\u0442\u0440\u0435\u0439\u0441\u0430, 1681 \u0433\u043E\u0434."],["salute",1636,"\u0412\u043E\u043B\u0433\u0430","\u0421\u0432\u0438\u0434\u0435\u0442\u0435\u043B\u0438","\u0421\u0430\u043B\u044E\u0442 \u043F\u043E\u0441\u0440\u0435\u0434\u0438 \u0412\u043E\u043B\u0433\u0438",-535,-405,8,"\u0412\u043E\u043B\u0433\u0430 \u0443 \u043A\u0440\u0435\u043F\u043E\u0441\u0442\u0438","\u041C\u0435\u0441\u0442\u043E \u0443\u0441\u043B\u043E\u0432\u043D\u043E","\u041A\u043E\u0433\u0434\u0430 \u043F\u043E\u0441\u043E\u043B\u044C\u0441\u043A\u0438\u0439 \u043A\u043E\u0440\u0430\u0431\u043B\u044C \u043E\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u043B\u0441\u044F \u043F\u043E\u0441\u0440\u0435\u0434\u0438 \u0440\u0435\u043A\u0438, \u043D\u0430 \u0431\u0435\u0440\u0435\u0433 \u0432\u044B\u0448\u043B\u043E, \u043F\u043E \u043E\u0446\u0435\u043D\u043A\u0435 \u0410\u0434\u0430\u043C\u0430 \u041E\u043B\u0435\u0430\u0440\u0438\u044F, \u0431\u043E\u043B\u044C\u0448\u0435 \u0442\u044B\u0441\u044F\u0447\u0438 \u0447\u0435\u043B\u043E\u0432\u0435\u043A. \u0421 \u0441\u0443\u0434\u043D\u0430 \u0434\u0430\u043B\u0438 \u0441\u0430\u043B\u044E\u0442. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439\u0442\u0435 \u043F\u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u043D\u0430 \u043A\u0440\u0435\u043F\u043E\u0441\u0442\u044C \u0441\u043E \u0441\u0442\u043E\u0440\u043E\u043D\u044B \u0412\u043E\u043B\u0433\u0438. \u0414\u043B\u044F \u043F\u0443\u0442\u0435\u0448\u0435\u0441\u0442\u0432\u0435\u043D\u043D\u0438\u043A\u0430 XVII \u0432\u0435\u043A\u0430 \u0438\u043C\u0435\u043D\u043D\u043E \u0441 \u044D\u0442\u043E\u0433\u043E \u0440\u0430\u043A\u0443\u0440\u0441\u0430 \u043D\u0430\u0447\u0438\u043D\u0430\u043B\u043E\u0441\u044C \u0437\u043D\u0430\u043A\u043E\u043C\u0441\u0442\u0432\u043E \u0441 \u0410\u0441\u0442\u0440\u0430\u0445\u0430\u043D\u044C\u044E.",["ol11","e16362132e","sh45","ol6"],"e16362132e","\u041A\u043E\u0440\u043D\u0435\u043B\u0438\u0439 \u0434\u0435 \u0411\u0440\u0443\u0438\u043D \u043F\u043E \u0440\u0438\u0441\u0443\u043D\u043A\u0443 \u0410\u0434\u0430\u043C\u0430 \u041E\u043B\u0435\u0430\u0440\u0438\u044F. \u0418\u0437\u0434\u0430\u043D\u0438\u0435 \u043D\u0430\u0447\u0430\u043B\u0430 XVIII \u0432\u0435\u043A\u0430."],["trade",1669,"\u0412\u043E\u043B\u0433\u0430","\u0421\u0432\u0438\u0434\u0435\u0442\u0435\u043B\u0438","\u041F\u0435\u0440\u0432\u044B\u0439 \u043F\u0440\u0438\u0445\u043E\u0434 \u0440\u0430\u0437\u0438\u043D\u0446\u0435\u0432",-360,-170,6,"\u0411\u0435\u0440\u0435\u0433 \u0412\u043E\u043B\u0433\u0438","\u041C\u0435\u0441\u0442\u043E \u0443\u0441\u043B\u043E\u0432\u043D\u043E","\u0417\u0430 \u0433\u043E\u0434 \u0434\u043E \u0448\u0442\u0443\u0440\u043C\u0430 \u0421\u0442\u0435\u043F\u0430\u043D \u0420\u0430\u0437\u0438\u043D \u0443\u0436\u0435 \u0431\u044B\u043B \u0437\u0434\u0435\u0441\u044C. \u0412 \u0437\u0430\u043F\u0438\u0441\u043A\u0430\u0445 \u041B\u044E\u0434\u0432\u0438\u0433\u0430 \u0424\u0430\u0431\u0440\u0438\u0446\u0438\u0443\u0441\u0430 \u0434\u0432\u0430 \u043F\u0440\u0438\u0445\u043E\u0434\u0430 \u043B\u0435\u0433\u043A\u043E \u0440\u0430\u0437\u043B\u0438\u0447\u0438\u0442\u044C. \u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u043A\u0430\u0437\u0430\u043A\u0438 \u0432\u043E\u0437\u0432\u0440\u0430\u0449\u0430\u044E\u0442\u0441\u044F \u0438\u0437 \u043F\u0435\u0440\u0441\u0438\u0434\u0441\u043A\u043E\u0433\u043E \u043F\u043E\u0445\u043E\u0434\u0430 \u0438 \u0442\u043E\u0440\u0433\u0443\u044E\u0442 \u0434\u043E\u0431\u044B\u0447\u0435\u0439. \u0410\u0432\u0442\u043E\u0440 \u043E\u043F\u0438\u0441\u044B\u0432\u0430\u0435\u0442 \u0432 \u0442\u043E\u043C \u0447\u0438\u0441\u043B\u0435 \u043F\u0440\u043E\u0434\u0430\u0436\u0443 \u043F\u043B\u0435\u043D\u043D\u0438\u043A\u043E\u0432. \u0412 \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0435\u043C \u0433\u043E\u0434\u0443 \u043E\u0442\u0440\u044F\u0434 \u0432\u0435\u0440\u043D\u0451\u0442\u0441\u044F \u043A \u0441\u0442\u0435\u043D\u0430\u043C \u0441 \u043B\u0435\u0441\u0442\u043D\u0438\u0446\u0430\u043C\u0438.",["fab","stre","raz"],null],["razin",1670,"\u041A\u0440\u0435\u043C\u043B\u044C","\u0421\u043E\u0431\u044B\u0442\u0438\u044F","\u041A\u0430\u043A \u0440\u0430\u0437\u0438\u043D\u0446\u044B \u0432\u0437\u044F\u043B\u0438 \u043A\u0440\u0435\u043C\u043B\u044C",-105,3,14,"\u0421\u0442\u0435\u043D\u044B \u043A\u0440\u0435\u043C\u043B\u044F","\u0422\u043E\u0447\u043D\u0430\u044F \u0431\u0430\u0448\u043D\u044F \u043D\u0435\u0438\u0437\u0432\u0435\u0441\u0442\u043D\u0430","\u0412 \u043D\u043E\u0447\u044C \u043D\u0430 22 \u0438\u044E\u043D\u044F \u043F\u043E \u0441\u0442\u0430\u0440\u043E\u043C\u0443 \u0441\u0442\u0438\u043B\u044E \u0440\u0430\u0437\u0438\u043D\u0446\u044B \u043F\u043E\u0434\u043E\u0448\u043B\u0438 \u043A \u0441\u0442\u0435\u043D\u0430\u043C. \u0427\u0430\u0441\u0442\u044C \u0441\u0442\u0440\u0435\u043B\u044C\u0446\u043E\u0432 \u043F\u0435\u0440\u0435\u0448\u043B\u0430 \u043D\u0430 \u0438\u0445 \u0441\u0442\u043E\u0440\u043E\u043D\u0443. \xAB\u041F\u0440\u0435\u0436\u0434\u0435 \u0432\u0441\u0435\u0433\u043E \u0431\u044B\u043B \u0432\u0437\u044F\u0442 \u041A\u0440\u0435\u043C\u043B\u044C\xBB, \u2014 \u043F\u0438\u0448\u0435\u0442 \u041B\u044E\u0434\u0432\u0438\u0433 \u0424\u0430\u0431\u0440\u0438\u0446\u0438\u0443\u0441. \u0412\u043E\u0435\u0432\u043E\u0434\u0430 \u0418\u0432\u0430\u043D \u041F\u0440\u043E\u0437\u043E\u0440\u043E\u0432\u0441\u043A\u0438\u0439 \u043F\u043E\u0433\u0438\u0431. \u0421\u0430\u043C \u0424\u0430\u0431\u0440\u0438\u0446\u0438\u0443\u0441 \u043D\u0430\u0445\u043E\u0434\u0438\u043B\u0441\u044F \u0432 \u043F\u043B\u0435\u043D\u0443, \u043F\u043E\u044D\u0442\u043E\u043C\u0443 \u0447\u0430\u0441\u0442\u044C \u0434\u0435\u0442\u0430\u043B\u0435\u0439 \u043E\u043D \u043C\u043E\u0433 \u0437\u043D\u0430\u0442\u044C \u0441\u043E \u0441\u043B\u043E\u0432 \u0434\u0440\u0443\u0433\u0438\u0445.",["fab","4691a74daa","0520501a5f","raz"],"4691a74daa","\u0412\u0437\u044F\u0442\u0438\u0435 \u0410\u0441\u0442\u0440\u0430\u0445\u0430\u043D\u0438 \u0440\u0430\u0437\u0438\u043D\u0446\u0430\u043C\u0438. \u0413\u0440\u0430\u0432\u044E\u0440\u0430 \u043E\u043A\u043E\u043B\u043E 1719 \u0433\u043E\u0434\u0430, \u0441\u043F\u0443\u0441\u0442\u044F \u043F\u043E\u043B\u0432\u0435\u043A\u0430 \u043F\u043E\u0441\u043B\u0435 \u0448\u0442\u0443\u0440\u043C\u0430."],["domes",1710,"\u041A\u0440\u0435\u043C\u043B\u044C","\u0413\u043E\u0440\u043E\u0434","\u041F\u043E\u0447\u0435\u043C\u0443 \u0443 \u0441\u043E\u0431\u043E\u0440\u0430 \u043F\u044F\u0442\u044C \u0433\u043B\u0430\u0432",155,67,48,"\u0423\u0441\u043F\u0435\u043D\u0441\u043A\u0438\u0439 \u0441\u043E\u0431\u043E\u0440","\u0417\u0434\u0430\u043D\u0438\u0435","\u041F\u043E \u043F\u0435\u0440\u0432\u043E\u043C\u0443 \u0437\u0430\u043C\u044B\u0441\u043B\u0443 \u0441\u043E\u0431\u043E\u0440 \u0434\u043E\u043B\u0436\u0435\u043D \u0431\u044B\u043B \u0432\u0435\u043D\u0447\u0430\u0442\u044C \u043E\u0434\u0438\u043D \u0431\u043E\u043B\u044C\u0448\u043E\u0439 \u043A\u0443\u043F\u043E\u043B. \u0412 1702 \u0433\u043E\u0434\u0443 \u0441\u0432\u043E\u0434\u044B \u0440\u0443\u0445\u043D\u0443\u043B\u0438. \u041C\u0430\u0441\u0442\u0435\u0440 \u0414\u043E\u0440\u043E\u0444\u0435\u0439 \u041C\u044F\u043A\u0438\u0448\u0435\u0432 \u0438\u0437\u043C\u0435\u043D\u0438\u043B \u043F\u0440\u043E\u0435\u043A\u0442, \u0438 \u043D\u0430\u0434 \u0445\u0440\u0430\u043C\u043E\u043C \u043F\u043E\u0434\u043D\u044F\u043B\u0438\u0441\u044C \u043F\u044F\u0442\u044C \u0433\u043B\u0430\u0432. \u0421\u0442\u0440\u043E\u0438\u0442\u0435\u043B\u044C\u0441\u0442\u0432\u043E, \u043D\u0430\u0447\u0430\u0442\u043E\u0435 \u0432 1699 \u0433\u043E\u0434\u0443, \u0437\u0430\u0432\u0435\u0440\u0448\u0438\u043B\u043E\u0441\u044C \u0432 1710-\u043C.",["cat","kremmuseum","sh61"],"leaf3a27-72","\u0421\u043E\u0431\u043E\u0440 \u0438 \u043F\u0440\u0435\u0436\u043D\u044F\u044F \u043A\u043E\u043B\u043E\u043A\u043E\u043B\u044C\u043D\u044F \u043D\u0430 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0435 \u043F\u0443\u0442\u0435\u0432\u043E\u0434\u0438\u0442\u0435\u043B\u044F 1890 \u0433\u043E\u0434\u0430."],["india",1793,"\u0411\u0435\u043B\u044B\u0439 \u0433\u043E\u0440\u043E\u0434","\u0421\u0432\u0438\u0434\u0435\u0442\u0435\u043B\u0438","\u0412\u0435\u0447\u0435\u0440 \u0432 \u0418\u043D\u0434\u0438\u0439\u0441\u043A\u043E\u043C \u043F\u043E\u0434\u0432\u043E\u0440\u044C\u0435",666,9,10,"\u0412\u043E\u043B\u043E\u0434\u0430\u0440\u0441\u043A\u043E\u0433\u043E, 14","\u041F\u043E\u0434\u0432\u043E\u0440\u044C\u0435 \u043F\u0435\u0440\u0435\u0441\u0442\u0440\u043E\u0435\u043D\u043E","\u041F\u043E\u0441\u043B\u0435 \u043E\u043C\u043E\u0432\u0435\u043D\u0438\u044F \u0432 \u0412\u043E\u043B\u0433\u0435 \u043A\u0443\u043F\u0446\u044B \u0438\u0437 \u041C\u0443\u043B\u0442\u0430\u043D\u0430 \u0441\u043E\u0431\u0440\u0430\u043B\u0438\u0441\u044C \u0432 \u043A\u043E\u043C\u043D\u0430\u0442\u0435 \u0441\u0432\u044F\u0449\u0435\u043D\u043D\u043E\u0441\u043B\u0443\u0436\u0438\u0442\u0435\u043B\u044F. \u041F\u0451\u0442\u0440 \u0421\u0438\u043C\u043E\u043D \u041F\u0430\u043B\u043B\u0430\u0441 \u0437\u0430\u043F\u043E\u043C\u043D\u0438\u043B, \u0433\u0434\u0435 \u0441\u0442\u043E\u044F\u043B \u0430\u043B\u0442\u0430\u0440\u044C \u0438 \u043A\u0430\u043A \u0431\u044B\u043B\u0438 \u0440\u0430\u0441\u043F\u0438\u0441\u0430\u043D\u044B \u0441\u0442\u0435\u043D\u044B. \u0412 \u043A\u043D\u0438\u0433\u0435 \u0440\u044F\u0434\u043E\u043C \u0441 \u043E\u043F\u0438\u0441\u0430\u043D\u0438\u0435\u043C \u043F\u043E\u043C\u0435\u0449\u0435\u043D\u044B \u0434\u0432\u0435 \u0442\u0430\u0431\u043B\u0438\u0446\u044B. \u041D\u0430 \u043E\u0434\u043D\u043E\u0439 \u043C\u043E\u0436\u043D\u043E \u0440\u0430\u0441\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u0443\u0431\u0440\u0430\u043D\u0441\u0442\u0432\u043E, \u043D\u0430 \u0434\u0440\u0443\u0433\u043E\u0439 \u2014 \u0440\u0430\u0441\u043F\u043E\u043B\u043E\u0436\u0435\u043D\u0438\u0435 \u043B\u044E\u0434\u0435\u0439 \u0432 \u043A\u043E\u043C\u043D\u0430\u0442\u0435.",["indian","ind","leafpallas-303","leafpallas-305","book60"],"leafpallas-305","\u0422\u0430\u0431\u043B\u0438\u0446\u0430 IX \u043A \u043F\u0443\u0442\u0435\u0448\u0435\u0441\u0442\u0432\u0438\u044E \u041F\u0430\u043B\u043B\u0430\u0441\u0430. \u041B\u043E\u043D\u0434\u043E\u043D\u0441\u043A\u043E\u0435 \u0438\u0437\u0434\u0430\u043D\u0438\u0435 1812 \u0433\u043E\u0434\u0430."],["river",1793,"\u041A\u0443\u0442\u0443\u043C","\u0421\u0432\u0438\u0434\u0435\u0442\u0435\u043B\u0438","\u0421\u0442\u0430\u0440\u044B\u0439 \u0438 \u041D\u043E\u0432\u044B\u0439 \u041A\u0443\u0442\u0443\u043C",922,-414,3,"\u041D\u0430\u0431\u0435\u0440\u0435\u0436\u043D\u0430\u044F \u041A\u0443\u0442\u0443\u043C\u0430","\u041C\u0430\u0440\u0448\u0440\u0443\u0442 \u043F\u0440\u0438\u0431\u043B\u0438\u0437\u0438\u0442\u0435\u043B\u044C\u043D\u044B\u0439","\u0412 \u043E\u043F\u0438\u0441\u0430\u043D\u0438\u0438 \u043F\u043E\u0435\u0437\u0434\u043A\u0438 \u041F\u0430\u043B\u043B\u0430\u0441 \u0440\u0430\u0437\u043B\u0438\u0447\u0430\u0435\u0442 \u0421\u0442\u0430\u0440\u044B\u0439 \u0438 \u041D\u043E\u0432\u044B\u0439 \u041A\u0443\u0442\u0443\u043C, \u0443\u043F\u043E\u043C\u0438\u043D\u0430\u0435\u0442 \u0411\u043E\u043B\u0434\u0443 \u0438 \u0432\u043B\u0430\u0434\u0435\u043D\u0438\u044F \u0411\u0435\u043A\u0435\u0442\u043E\u0432\u0430. \u042D\u0442\u0438 \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u044F \u043F\u043E\u043C\u043E\u0433\u0430\u044E\u0442 \u0447\u0438\u0442\u0430\u0442\u044C \u0441\u0442\u0430\u0440\u044B\u0435 \u043A\u0430\u0440\u0442\u044B. \u041D\u0430\u0439\u0434\u0438\u0442\u0435 \u043D\u0430 \u043F\u043B\u0430\u043D\u0435 1777 \u0433\u043E\u0434\u0430 \u0438\u0437\u0433\u0438\u0431\u044B \u043F\u0440\u043E\u0442\u043E\u043A \u0438 \u0441\u0440\u0430\u0432\u043D\u0438\u0442\u0435 \u0438\u0445 \u0441 \u0442\u0435\u043C, \u043A\u0430\u043A \u0440\u0435\u043A\u0430 \u043E\u0433\u0438\u0431\u0430\u0435\u0442 \u0446\u0435\u043D\u0442\u0440 \u0441\u0435\u0433\u043E\u0434\u043D\u044F.",["kutum","c692391692","sh88"],"c692391692","\u041F\u043B\u0430\u043D \u0410\u0441\u0442\u0440\u0430\u0445\u0430\u043D\u0438 1777 \u0433\u043E\u0434\u0430, \u0437\u0430 16 \u043B\u0435\u0442 \u0434\u043E \u043F\u043E\u0435\u0437\u0434\u043A\u0438 \u041F\u0430\u043B\u043B\u0430\u0441\u0430."],["canal",1817,"\u041A\u0430\u043D\u0430\u043B","\u0413\u043E\u0440\u043E\u0434","\u041F\u0443\u0442\u044C \u043E\u0442 \u0412\u043E\u043B\u0433\u0438 \u043A \u041A\u0443\u0442\u0443\u043C\u0443",100,644,3,"\u041A\u0430\u043D\u0430\u043B \u0438\u043C\u0435\u043D\u0438 \u0412\u0430\u0440\u0432\u0430\u0446\u0438\u044F","\u0412\u043E\u0434\u043D\u044B\u0439 \u043F\u0443\u0442\u044C","\u041F\u043E \u043D\u0438\u0437\u0438\u043D\u0435 \u043A \u044E\u0433\u0443 \u043E\u0442 \u043A\u0440\u0435\u043C\u043B\u044F \u043F\u0440\u043E\u043B\u043E\u0436\u0438\u043B\u0438 \u0441\u0443\u0434\u043E\u0445\u043E\u0434\u043D\u044B\u0439 \u043A\u0430\u043D\u0430\u043B. \u0420\u0430\u0431\u043E\u0442\u044B \u0448\u043B\u0438 \u0441 1810 \u043F\u043E 1817 \u0433\u043E\u0434 \u043F\u0440\u0438 \u0443\u0447\u0430\u0441\u0442\u0438\u0438 \u043A\u0443\u043F\u0446\u0430 \u0418\u0432\u0430\u043D\u0430 \u0412\u0430\u0440\u0432\u0430\u0446\u0438\u044F. \u0421 \u0432\u043E\u0434\u044B \u0433\u043E\u0440\u043E\u0434 \u0441\u0442\u0430\u043B \u0432\u044B\u0433\u043B\u044F\u0434\u0435\u0442\u044C \u0438\u043D\u0430\u0447\u0435. \u041D\u0430 \u043F\u043B\u0430\u043D\u0435 1871 \u0433\u043E\u0434\u0430 \u043C\u043E\u0436\u043D\u043E \u043F\u0440\u043E\u0441\u043B\u0435\u0434\u0438\u0442\u044C, \u043A\u0430\u043A \u0446\u0435\u043D\u0442\u0440 \u043E\u043A\u0430\u0437\u0430\u043B\u0441\u044F \u043E\u043A\u0440\u0443\u0436\u0451\u043D \u0432\u043E\u0434\u043E\u0439.",["can","a403a67366","sh119"],"a403a67366","\u041F\u043B\u0430\u043D \u0433\u043E\u0440\u043E\u0434\u0430 \u0438\u0437\u0434\u0430\u043D\u0438\u044F \u0410. \u0418\u043B\u044C\u0438\u043D\u0430, 1871 \u0433\u043E\u0434."],["square",1838,"\u041F\u043B\u043E\u0449\u0430\u0434\u044C","\u0413\u043E\u0440\u043E\u0434","\u041F\u043B\u043E\u0449\u0430\u0434\u044C \u043D\u0430 \u0430\u043A\u0432\u0430\u0440\u0435\u043B\u0438",370,8,2,"\u041D\u044B\u043D\u0435\u0448\u043D\u0438\u0439 \u0411\u0440\u0430\u0442\u0441\u043A\u0438\u0439 \u0441\u0430\u0434","\u041F\u043B\u043E\u0449\u0430\u0434\u044C","\u0411\u0440\u0430\u0442\u044C\u044F \u0427\u0435\u0440\u043D\u0435\u0446\u043E\u0432\u044B \u0438\u0437\u043E\u0431\u0440\u0430\u0437\u0438\u043B\u0438 \u041F\u043B\u0430\u0446-\u043F\u0430\u0440\u0430\u0434\u043D\u0443\u044E \u043F\u043B\u043E\u0449\u0430\u0434\u044C \u0435\u0449\u0451 \u043E\u0442\u043A\u0440\u044B\u0442\u043E\u0439. \u0421\u0440\u0435\u0434\u0438 \u0434\u043E\u043C\u043E\u0432 \u043D\u0430 \u0435\u0451 \u043A\u0440\u0430\u044E \u0441\u0442\u043E\u0438\u0442 \u0437\u0434\u0430\u043D\u0438\u0435, \u0433\u0434\u0435 \u0440\u0430\u0437\u043C\u0435\u0441\u0442\u0438\u043B\u0430\u0441\u044C \u043E\u0431\u0449\u0435\u0441\u0442\u0432\u0435\u043D\u043D\u0430\u044F \u0431\u0438\u0431\u043B\u0438\u043E\u0442\u0435\u043A\u0430. \u0427\u0435\u0440\u0435\u0437 26 \u043B\u0435\u0442 \u043D\u0430 \u043F\u043B\u043E\u0449\u0430\u0434\u0438 \u0441\u0434\u0435\u043B\u0430\u044E\u0442 \u0444\u043E\u0442\u043E\u0433\u0440\u0430\u0444\u0438\u044E. \u0421\u043E\u043F\u043E\u0441\u0442\u0430\u0432\u044C\u0442\u0435 \u0444\u0430\u0441\u0430\u0434\u044B \u043F\u043E \u043E\u0431\u0435 \u0441\u0442\u043E\u0440\u043E\u043D\u044B \u043F\u043B\u043E\u0449\u0430\u0434\u0438 \u0438 \u043D\u0430\u0439\u0434\u0438\u0442\u0435 \u0431\u0438\u0431\u043B\u0438\u043E\u0442\u0435\u043A\u0443 \u043D\u0430 \u043E\u0431\u043E\u0438\u0445 \u0432\u0438\u0434\u0430\u0445.",["300f6e8fb5","0bd505af28"],"300f6e8fb5","\u0413\u0440\u0438\u0433\u043E\u0440\u0438\u0439 \u0438 \u041D\u0438\u043A\u0430\u043D\u043E\u0440 \u0427\u0435\u0440\u043D\u0435\u0446\u043E\u0432\u044B. \u041F\u043B\u0430\u0446-\u043F\u0430\u0440\u0430\u0434\u043D\u0430\u044F \u043F\u043B\u043E\u0449\u0430\u0434\u044C, 1838 \u0433\u043E\u0434."],["bees",1858,"\u0411\u0435\u043B\u044B\u0439 \u0433\u043E\u0440\u043E\u0434","\u0421\u0432\u0438\u0434\u0435\u0442\u0435\u043B\u0438","\u041A\u043E\u0433\u0434\u0430 \u0434\u043E\u043C\u0430 \u043F\u043E\u0445\u043E\u0436\u0438 \u043D\u0430 \u0443\u043B\u044C\u0438",420,126,9,"\u0422\u043E\u0440\u0433\u043E\u0432\u044B\u0435 \u043A\u0432\u0430\u0440\u0442\u0430\u043B\u044B","\u0414\u044E\u043C\u0430 \u043D\u0435 \u043D\u0430\u0437\u0432\u0430\u043B \u0443\u043B\u0438\u0446\u0443","\u041C\u0435\u0436\u0434\u0443 \u0447\u0435\u0442\u044B\u0440\u044C\u043C\u044F \u0438 \u043F\u044F\u0442\u044C\u044E \u0447\u0430\u0441\u0430\u043C\u0438 \u0433\u043E\u0440\u043E\u0434 \u0441\u043B\u043E\u0432\u043D\u043E \u043F\u0440\u043E\u0441\u044B\u043F\u0430\u0435\u0442\u0441\u044F. \u041B\u0430\u0432\u043A\u0438 \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u044E\u0442\u0441\u044F, \u0436\u0438\u0442\u0435\u043B\u0438 \u0432\u044B\u0445\u043E\u0434\u044F\u0442 \u043A \u0434\u0432\u0435\u0440\u044F\u043C, \u0438\u0437 \u043E\u043A\u043E\u043D \u0441\u043C\u043E\u0442\u0440\u044F\u0442 \u043D\u0430 \u043F\u0440\u043E\u0445\u043E\u0436\u0438\u0445. \u0410\u043B\u0435\u043A\u0441\u0430\u043D\u0434\u0440\u0443 \u0414\u044E\u043C\u0430 \u0434\u043E\u043C\u0430 \u043D\u0430\u043F\u043E\u043C\u043D\u0438\u043B\u0438 \u043F\u0447\u0435\u043B\u0438\u043D\u044B\u0435 \u0443\u043B\u044C\u0438. \u0422\u0430\u043A \u043E\u043D \u043E\u043F\u0438\u0441\u0430\u043B \u0432\u0435\u0447\u0435\u0440\u043D\u044E\u044E \u0410\u0441\u0442\u0440\u0430\u0445\u0430\u043D\u044C \u0432 \u0433\u043B\u0430\u0432\u0435 \xABAstrakan\xBB. \u041C\u0435\u0442\u043A\u0430 \u043F\u043E\u0441\u0442\u0430\u0432\u043B\u0435\u043D\u0430 \u0443 \u0442\u043E\u0440\u0433\u043E\u0432\u044B\u0445 \u0440\u044F\u0434\u043E\u0432 \u0434\u043B\u044F \u043E\u0440\u0438\u0435\u043D\u0442\u0438\u0440\u0430.",["dumas_street","0ba69a78c6","sh71","sh75"],"0ba69a78c6","\u0412\u0438\u0434 \u0410\u0441\u0442\u0440\u0430\u0445\u0430\u043D\u0438. \u0420\u0438\u0441\u0443\u043D\u043E\u043A \u0441\u043F\u0443\u0442\u043D\u0438\u043A\u0430 \u0414\u044E\u043C\u0430 \u0416\u0430\u043D-\u041F\u044C\u0435\u0440\u0430 \u041C\u0443\u0430\u043D\u0435, \u043E\u043F\u0443\u0431\u043B\u0438\u043A\u043E\u0432\u0430\u043D \u0432 1860 \u0433\u043E\u0434\u0443."],["moon",1858,"\u0412\u043E\u043B\u0433\u0430","\u0421\u0432\u0438\u0434\u0435\u0442\u0435\u043B\u0438","\u041F\u0435\u0440\u0435\u043F\u0440\u0430\u0432\u0430 \u043F\u0440\u0438 \u043B\u0443\u043D\u0435",-790,40,4,"\u0412\u043E\u043B\u0433\u0430","\u041F\u0440\u0438\u0441\u0442\u0430\u043D\u044C \u043D\u0435\u0438\u0437\u0432\u0435\u0441\u0442\u043D\u0430","\u0422\u0430\u0440\u0430\u043D\u0442\u0430\u0441 \u043F\u043E\u0433\u0440\u0443\u0437\u0438\u043B\u0438 \u043D\u0430 \u0441\u0443\u0434\u043D\u043E. \u0421 \u043A\u0430\u0436\u0434\u044B\u043C \u0432\u0437\u043C\u0430\u0445\u043E\u043C \u0432\u0451\u0441\u0435\u043B \u043A\u0443\u043F\u043E\u043B\u0430 \u0437\u0430 \u0441\u043F\u0438\u043D\u043E\u0439 \u043F\u0443\u0442\u043D\u0438\u043A\u043E\u0432 \u0441\u0442\u0430\u043D\u043E\u0432\u0438\u043B\u0438\u0441\u044C \u0432\u0441\u0451 \u043C\u0435\u043D\u0435\u0435 \u0440\u0430\u0437\u043B\u0438\u0447\u0438\u043C\u044B. \u0412 \u043B\u0443\u043D\u043D\u043E\u043C \u0441\u0432\u0435\u0442\u0435 \u0412\u043E\u043B\u0433\u0430 \u043D\u0430\u043F\u043E\u043C\u0438\u043D\u0430\u043B\u0430 \u0414\u044E\u043C\u0430 \u0440\u0430\u0441\u043F\u043B\u0430\u0432\u043B\u0435\u043D\u043D\u043E\u0435 \u0441\u0435\u0440\u0435\u0431\u0440\u043E. \u041F\u0435\u0440\u0435\u043A\u043B\u044E\u0447\u0438\u0442\u0435 \u043E\u0441\u0432\u0435\u0449\u0435\u043D\u0438\u0435 \u0438 \u043F\u043E\u0441\u043C\u043E\u0442\u0440\u0438\u0442\u0435 \u043D\u0430 \u0433\u043E\u0440\u043E\u0434 \u0441 \u0440\u0435\u043A\u0438.",["dumas_lune","0ba69a78c6"],"dumas_lune","\u0410\u043B\u0435\u043A\u0441\u0430\u043D\u0434\u0440 \u0414\u044E\u043C\u0430. \u0413\u043B\u0430\u0432\u0430 LXXIII, \u0441. 102. \u0418\u0437\u0434\u0430\u043D\u0438\u0435 1866 \u0433\u043E\u0434\u0430."],["photo",1864,"\u041F\u043B\u043E\u0449\u0430\u0434\u044C","\u0424\u043E\u0442\u043E\u0433\u0440\u0430\u0444\u0438\u0438","\u0411\u0438\u0431\u043B\u0438\u043E\u0442\u0435\u043A\u0430 \u043D\u0430 \u0441\u0442\u0430\u0440\u043E\u043C \u0441\u043D\u0438\u043C\u043A\u0435",370,8,2,"\u041D\u044B\u043D\u0435\u0448\u043D\u0438\u0439 \u0411\u0440\u0430\u0442\u0441\u043A\u0438\u0439 \u0441\u0430\u0434","\u041F\u043B\u043E\u0449\u0430\u0434\u044C","\u041D\u0430 \u0444\u043E\u0442\u043E\u0433\u0440\u0430\u0444\u0438\u0438 \u041F\u043B\u0430\u0446-\u043F\u0430\u0440\u0430\u0434\u043D\u043E\u0439 \u043F\u043B\u043E\u0449\u0430\u0434\u0438 \u0441\u043B\u0435\u0432\u0430 \u0442\u044F\u043D\u0435\u0442\u0441\u044F \u0434\u043B\u0438\u043D\u043D\u043E\u0435 \u0441\u0432\u0435\u0442\u043B\u043E\u0435 \u0437\u0434\u0430\u043D\u0438\u0435. \u041D\u0430 \u0432\u0442\u043E\u0440\u043E\u043C \u044D\u0442\u0430\u0436\u0435 \u0440\u0430\u0441\u043F\u043E\u043B\u0430\u0433\u0430\u043B\u0430\u0441\u044C \u043E\u0431\u0449\u0435\u0441\u0442\u0432\u0435\u043D\u043D\u0430\u044F \u0431\u0438\u0431\u043B\u0438\u043E\u0442\u0435\u043A\u0430. \u0412 \u0433\u043B\u0443\u0431\u0438\u043D\u0435 \u0441\u043F\u0440\u0430\u0432\u0430 \u043C\u043E\u0436\u043D\u043E \u0440\u0430\u0437\u0433\u043B\u044F\u0434\u0435\u0442\u044C \u0413\u043E\u0441\u0442\u0438\u043D\u043E-\u041D\u0438\u043A\u043E\u043B\u0430\u0435\u0432\u0441\u043A\u0443\u044E \u0446\u0435\u0440\u043A\u043E\u0432\u044C, \u0434\u043B\u044F \u043A\u043E\u0442\u043E\u0440\u043E\u0439 \u0441\u0442\u0440\u043E\u044F\u0442 \u043A\u043E\u043B\u043E\u043A\u043E\u043B\u044C\u043D\u044E. \u041E\u0431\u0440\u0430\u0442\u0438\u0442\u0435 \u0432\u043D\u0438\u043C\u0430\u043D\u0438\u0435, \u0447\u0442\u043E \u043D\u0430 \u0430\u043A\u0432\u0430\u0440\u0435\u043B\u0438 1838 \u0433\u043E\u0434\u0430 \u0437\u0434\u0430\u043D\u0438\u0435 \u043D\u0430\u0445\u043E\u0434\u0438\u0442\u0441\u044F \u0441 \u0434\u0440\u0443\u0433\u043E\u0439 \u0441\u0442\u043E\u0440\u043E\u043D\u044B.",["0bd505af28","300f6e8fb5"],"0bd505af28","\u041F\u043B\u0430\u0446-\u043F\u0430\u0440\u0430\u0434\u043D\u0430\u044F \u043F\u043B\u043E\u0449\u0430\u0434\u044C, 1864 \u0433\u043E\u0434."],["pier",1890,"\u0412\u043E\u043B\u0433\u0430","\u0413\u043E\u0440\u043E\u0434","\u041D\u0430 \u043F\u0430\u0440\u043E\u0445\u043E\u0434\u043D\u043E\u0439 \u043F\u0440\u0438\u0441\u0442\u0430\u043D\u0438",-419,-495,6,"\u0412\u043E\u043B\u0436\u0441\u043A\u0430\u044F \u043D\u0430\u0431\u0435\u0440\u0435\u0436\u043D\u0430\u044F","\u0423\u0447\u0430\u0441\u0442\u043E\u043A \u0431\u0435\u0440\u0435\u0433\u0430","\u0412 \u043F\u0443\u0442\u0435\u0432\u043E\u0434\u0438\u0442\u0435\u043B\u0435 \u043F\u043E \u0412\u043E\u043B\u0433\u0435 \u0435\u0441\u0442\u044C \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u044B\u0439 \u0432\u0438\u0434 \u0430\u0441\u0442\u0440\u0430\u0445\u0430\u043D\u0441\u043A\u043E\u0439 \u043F\u0440\u0438\u0441\u0442\u0430\u043D\u0438 \u0417\u0435\u0432\u0435\u043A\u0435. \u0421\u043E\u043F\u043E\u0441\u0442\u0430\u0432\u044C\u0442\u0435 \u0435\u0433\u043E \u0441 \u043F\u0440\u0438\u0441\u0442\u0430\u043D\u044F\u043C\u0438 \u043E\u0431\u0449\u0435\u0441\u0442\u0432 \xAB\u0421\u0430\u043C\u043E\u043B\u0451\u0442\xBB \u0438 \xAB\u041A\u0430\u0432\u043A\u0430\u0437 \u0438 \u041C\u0435\u0440\u043A\u0443\u0440\u0438\u0439\xBB \u0432 \u043A\u043D\u0438\u0433\u0435 \u0428\u0442\u044B\u043B\u044C\u043A\u043E. \u041A\u0430\u0436\u0434\u0430\u044F \u043A\u043E\u043C\u043F\u0430\u043D\u0438\u044F \u0432\u0441\u0442\u0440\u0435\u0447\u0430\u043B\u0430 \u043F\u0430\u0441\u0441\u0430\u0436\u0438\u0440\u043E\u0432 \u043D\u0430 \u0441\u043E\u0431\u0441\u0442\u0432\u0435\u043D\u043D\u043E\u0439 \u043F\u0440\u0438\u0441\u0442\u0430\u043D\u0438.",["leaf3a27-79","leaf3a27-78","sh105","sh106"],"leaf3a27-79","\u041F\u0440\u0438\u0441\u0442\u0430\u043D\u044C \u0417\u0435\u0432\u0435\u043A\u0435 \u0432 \u043F\u0443\u0442\u0435\u0432\u043E\u0434\u0438\u0442\u0435\u043B\u0435, 1890 \u0433\u043E\u0434."],["nik",1896,"\u041D\u0438\u043A\u043E\u043B\u044C\u0441\u043A\u0430\u044F","\u0413\u043E\u0440\u043E\u0434","\u0423\u043B\u0438\u0446\u0430 \u043D\u0430 \u041A\u043E\u0441\u0435",-69,-373,9,"\u041D\u0438\u043A\u043E\u043B\u044C\u0441\u043A\u0430\u044F \u0443\u043B\u0438\u0446\u0430","\u0423\u043B\u0438\u0446\u0430","\u0412 \xAB\u0418\u043B\u043B\u044E\u0441\u0442\u0440\u0438\u0440\u043E\u0432\u0430\u043D\u043D\u043E\u0439 \u0410\u0441\u0442\u0440\u0430\u0445\u0430\u043D\u0438\xBB \u0410. \u041D. \u0428\u0442\u044B\u043B\u044C\u043A\u043E \u0435\u0441\u0442\u044C \u0432\u0438\u0434 \u041D\u0438\u043A\u043E\u043B\u044C\u0441\u043A\u043E\u0439 \u043D\u0430 \u041A\u043E\u0441\u0435. \u041E\u0442\u043A\u0440\u043E\u0439\u0442\u0435 \u043B\u0438\u0441\u0442 102 \u0438 \u043F\u0440\u0438\u0441\u043C\u043E\u0442\u0440\u0438\u0442\u0435\u0441\u044C \u043A \u043B\u0438\u043D\u0438\u0438 \u0437\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438. \u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0439 \u0441\u043B\u0435\u0434 \u044D\u0442\u043E\u0439 \u0443\u043B\u0438\u0446\u044B \u0432 \u043D\u0430\u0448\u0435\u0439 \u043F\u043E\u0434\u0431\u043E\u0440\u043A\u0435 \u2014 \u043E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u0435 1925 \u0433\u043E\u0434\u0430. \u0422\u0430\u043C \u0443 \u043D\u0435\u0451 \u0443\u0436\u0435 \u0434\u0440\u0443\u0433\u043E\u0435 \u0438\u043C\u044F.",["sh102","71e2653094","sh101","3d6d267a27"],"71e2653094","\u0423\u0433\u043E\u043B \u041D\u0438\u043A\u043E\u043B\u044C\u0441\u043A\u043E\u0439 \u0438 \u042D\u0441\u043F\u043B\u0430\u043D\u0430\u0434\u043D\u043E\u0439 \u043D\u0430 \u0441\u0442\u0430\u0440\u043E\u0439 \u043E\u0442\u043A\u0440\u044B\u0442\u043A\u0435. \u0414\u043E 1917 \u0433\u043E\u0434\u0430."],["tram",1900,"\u041A\u0440\u0435\u043C\u043B\u044C","\u0413\u043E\u0440\u043E\u0434","\u041F\u044F\u0442\u043D\u0430\u0434\u0446\u0430\u0442\u044C \u043C\u043E\u0442\u043E\u0440\u043D\u044B\u0445 \u0432\u0430\u0433\u043E\u043D\u043E\u0432",230,144,3,"\u0423\u043B\u0438\u0446\u0430 \u0422\u0440\u0435\u0434\u0438\u0430\u043A\u043E\u0432\u0441\u043A\u043E\u0433\u043E","\u0423\u0447\u0430\u0441\u0442\u043E\u043A \u043C\u0430\u0440\u0448\u0440\u0443\u0442\u0430","\u0420\u044F\u0434\u043E\u043C \u0441\u043E \u0441\u0442\u0435\u043D\u043E\u0439 \u043F\u043E \u0421\u043E\u0431\u043E\u0440\u043D\u043E\u0439 \u0443\u043B\u0438\u0446\u0435 \u0448\u0451\u043B \u043E\u0434\u0438\u043D \u0438\u0437 \u043F\u0435\u0440\u0432\u044B\u0445 \u0442\u0440\u0430\u043C\u0432\u0430\u0439\u043D\u044B\u0445 \u043C\u0430\u0440\u0448\u0440\u0443\u0442\u043E\u0432. \u0421\u0435\u0433\u043E\u0434\u043D\u044F \u044D\u0442\u043E \u0443\u043B\u0438\u0446\u0430 \u0422\u0440\u0435\u0434\u0438\u0430\u043A\u043E\u0432\u0441\u043A\u043E\u0433\u043E. \u041F\u043E \u0434\u0430\u043D\u043D\u044B\u043C \u043C\u0443\u0437\u0435\u044F, \u0432 \u043F\u0435\u0440\u0432\u044B\u0439 \u0433\u043E\u0434 \u0432 \u0433\u043E\u0440\u043E\u0434\u0435 \u043F\u043E\u0441\u0442\u0440\u043E\u0438\u043B\u0438 \u043E\u043A\u043E\u043B\u043E \u0434\u0435\u0441\u044F\u0442\u0438 \u043A\u0438\u043B\u043E\u043C\u0435\u0442\u0440\u043E\u0432 \u043F\u0443\u0442\u0435\u0439. \u041D\u0430 \u043B\u0438\u043D\u0438\u044F\u0445 \u0440\u0430\u0431\u043E\u0442\u0430\u043B\u0438 \u043F\u044F\u0442\u043D\u0430\u0434\u0446\u0430\u0442\u044C \u043C\u043E\u0442\u043E\u0440\u043D\u044B\u0445 \u0432\u0430\u0433\u043E\u043D\u043E\u0432.",["tram","t1","d82e1dae4d"],"d82e1dae4d","\u0423\u043B\u0438\u0446\u044B \u0446\u0435\u043D\u0442\u0440\u0430 \u043D\u0430 \u043F\u043B\u0430\u043D\u0435 1903 \u0433\u043E\u0434\u0430."],["clock",1912,"\u041A\u0440\u0435\u043C\u043B\u044C","\u0413\u043E\u0440\u043E\u0434","\u0427\u0430\u0441\u044B \u043D\u0430\u0434 \u0432\u043E\u0440\u043E\u0442\u0430\u043C\u0438",200,36,72,"\u041F\u0440\u0435\u0447\u0438\u0441\u0442\u0435\u043D\u0441\u043A\u0438\u0435 \u0432\u043E\u0440\u043E\u0442\u0430","\u0411\u0430\u0448\u043D\u044F","\u0421 \u043D\u044B\u043D\u0435\u0448\u043D\u0435\u0439 \u043A\u043E\u043B\u043E\u043A\u043E\u043B\u044C\u043D\u0435\u0439 \u043B\u0435\u0433\u043A\u043E \u043E\u0448\u0438\u0431\u0438\u0442\u044C\u0441\u044F \u043F\u0440\u0438 \u0434\u0430\u0442\u0438\u0440\u043E\u0432\u043A\u0435 \u0441\u0442\u0430\u0440\u044B\u0445 \u0432\u0438\u0434\u043E\u0432. \u0414\u043E \u043D\u0435\u0451 \u043D\u0430\u0434 \u0432\u043E\u0440\u043E\u0442\u0430\u043C\u0438 \u0441\u0442\u043E\u044F\u043B\u0438 \u0435\u0449\u0451 \u0434\u0432\u0435. \u0421\u0440\u0430\u0432\u043D\u0438\u0442\u0435 \u043E\u0447\u0435\u0440\u0442\u0430\u043D\u0438\u044F \u0431\u0430\u0448\u043D\u0438 \u043D\u0430 \u0440\u0438\u0441\u0443\u043D\u043A\u0435 1890 \u0433\u043E\u0434\u0430 \u0441 \u0441\u0435\u0433\u043E\u0434\u043D\u044F\u0448\u043D\u0438\u043C\u0438. \u041D\u0430 \u043D\u043E\u0432\u043E\u0439 \u043A\u043E\u043B\u043E\u043A\u043E\u043B\u044C\u043D\u0435 \u0432 1912 \u0433\u043E\u0434\u0443 \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u043B\u0438 \u0447\u0430\u0441\u044B \u0444\u0430\u0431\u0440\u0438\u043A\u0438 \u0424. \u0412\u0438\u043D\u0442\u0435\u0440\u0430.",["krem","208d35a3f1","sh61","leaf3a27-72"],"208d35a3f1","\u0423\u0441\u043F\u0435\u043D\u0441\u043A\u0438\u0439 \u0441\u043E\u0431\u043E\u0440 \u0434\u043E \u043F\u043E\u044F\u0432\u043B\u0435\u043D\u0438\u044F \u043D\u044B\u043D\u0435\u0448\u043D\u0435\u0439 \u043A\u043E\u043B\u043E\u043A\u043E\u043B\u044C\u043D\u0438, 1894 \u0433\u043E\u0434."],["painting",1918,"\u0412\u0435\u0441\u044C \u0433\u043E\u0440\u043E\u0434","\u0416\u0438\u0432\u043E\u043F\u0438\u0441\u044C","\u041C\u043E\u0441\u0442 \u0433\u043B\u0430\u0437\u0430\u043C\u0438 \u041A\u0443\u0441\u0442\u043E\u0434\u0438\u0435\u0432\u0430",null,null,0,"\u0410\u0441\u0442\u0440\u0430\u0445\u0430\u043D\u044C","\u0422\u043E\u0447\u043A\u0430 \u043D\u0435 \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D\u0430","\u0411\u043E\u0440\u0438\u0441 \u041A\u0443\u0441\u0442\u043E\u0434\u0438\u0435\u0432 \u043D\u0430\u0437\u0432\u0430\u043B \u044D\u0442\u0443 \u0440\u0430\u0431\u043E\u0442\u0443 \xAB\u041C\u043E\u0441\u0442. \u0410\u0441\u0442\u0440\u0430\u0445\u0430\u043D\u044C\xBB. \u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u043F\u043E\u0441\u043C\u043E\u0442\u0440\u0438\u0442\u0435, \u043A\u0430\u043A \u0445\u0443\u0434\u043E\u0436\u043D\u0438\u043A \u0432\u044B\u0441\u0442\u0440\u043E\u0438\u043B \u043F\u0440\u043E\u0441\u0442\u0440\u0430\u043D\u0441\u0442\u0432\u043E \u0432\u0434\u043E\u043B\u044C \u0432\u043E\u0434\u044B. \u0417\u0430\u0442\u0435\u043C \u043E\u0442\u043A\u0440\u043E\u0439\u0442\u0435 \u0441\u043D\u0438\u043C\u043E\u043A \u0440\u044B\u0431\u0430\u0446\u043A\u0438\u0445 \u0441\u0443\u0434\u043E\u0432 \u043D\u0430 \u041A\u0443\u0442\u0443\u043C\u0435 1894 \u0433\u043E\u0434\u0430. \u0412 \u0430\u0440\u0445\u0438\u0432\u0435 \u043E\u0431\u0435 \u0440\u0430\u0431\u043E\u0442\u044B \u043C\u043E\u0436\u043D\u043E \u0441\u043E\u043F\u043E\u0441\u0442\u0430\u0432\u0438\u0442\u044C \u043F\u043E \u043B\u043E\u0434\u043A\u0430\u043C \u0438 \u0437\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0435. \u041E\u0441\u043D\u043E\u0432\u0430\u043D\u0438\u0439 \u043E\u0442\u043E\u0436\u0434\u0435\u0441\u0442\u0432\u043B\u044F\u0442\u044C \u0434\u0432\u0430 \u0431\u0435\u0440\u0435\u0433\u0430 \u043F\u043E\u043A\u0430 \u043D\u0435\u0442.",["954d3234e0","8ad35e2cd6"],"954d3234e0","\u0411\u043E\u0440\u0438\u0441 \u041A\u0443\u0441\u0442\u043E\u0434\u0438\u0435\u0432. \xAB\u041C\u043E\u0441\u0442. \u0410\u0441\u0442\u0440\u0430\u0445\u0430\u043D\u044C\xBB, 1918 \u0433\u043E\u0434."],["nansen",1925,"\u041A\u0440\u0435\u043C\u043B\u044C","\u0424\u043E\u0442\u043E\u0433\u0440\u0430\u0444\u0438\u0438","\u0413\u043E\u0440\u043E\u0434 \u0432 \u0444\u043E\u0442\u043E\u0430\u0440\u0445\u0438\u0432\u0435 \u041D\u0430\u043D\u0441\u0435\u043D\u0430",257,33,6,"\u041F\u043E\u0434\u0445\u043E\u0434 \u043A \u043A\u0440\u0435\u043C\u043B\u044E","\u0420\u0430\u043A\u0443\u0440\u0441 \u043F\u0440\u0438\u0431\u043B\u0438\u0437\u0438\u0442\u0435\u043B\u044C\u043D\u044B\u0439","\u0412 \u041D\u0430\u0446\u0438\u043E\u043D\u0430\u043B\u044C\u043D\u043E\u0439 \u0431\u0438\u0431\u043B\u0438\u043E\u0442\u0435\u043A\u0435 \u041D\u043E\u0440\u0432\u0435\u0433\u0438\u0438 \u0441\u043E\u0445\u0440\u0430\u043D\u0438\u043B\u0438\u0441\u044C \u0434\u0432\u0430 \u0438\u044E\u043B\u044C\u0441\u043A\u0438\u0445 \u0441\u043D\u0438\u043C\u043A\u0430. \u041D\u0430 \u043E\u0434\u043D\u043E\u043C \u043A\u043E\u043B\u043E\u043A\u043E\u043B\u044C\u043D\u044F \u0437\u0430\u043C\u044B\u043A\u0430\u0435\u0442 \u043F\u0435\u0440\u0441\u043F\u0435\u043A\u0442\u0438\u0432\u0443 \u0443\u043B\u0438\u0446\u044B, \u043D\u0430 \u0434\u0440\u0443\u0433\u043E\u043C \u0432\u0438\u0434\u043D\u044B \u0432\u043E\u0440\u043E\u0442\u0430, \u0441\u043E\u0431\u043E\u0440 \u0438 \u0440\u0443\u0438\u043D\u044B. \u0421\u0432\u0435\u0440\u044C\u0442\u0435 \u043F\u043E\u043B\u043E\u0436\u0435\u043D\u0438\u0435 \u0431\u0430\u0448\u043D\u0438 \u043E\u0442\u043D\u043E\u0441\u0438\u0442\u0435\u043B\u044C\u043D\u043E \u043A\u0443\u043F\u043E\u043B\u043E\u0432. \u0422\u0430\u043A \u043C\u043E\u0436\u043D\u043E \u0438\u0441\u043A\u0430\u0442\u044C \u0442\u043E\u0447\u043A\u0443 \u0441\u044A\u0451\u043C\u043A\u0438 \u0434\u0430\u0436\u0435 \u0431\u0435\u0437 \u0442\u043E\u0447\u043D\u043E\u0433\u043E \u0430\u0434\u0440\u0435\u0441\u0430.",["9eea9b1c4c","04def568fd","003337d281"],"9eea9b1c4c","\u0423\u043B\u0438\u0446\u0430 \u0441 \u0432\u0438\u0434\u043E\u043C \u043D\u0430 \u043A\u043E\u043B\u043E\u043A\u043E\u043B\u044C\u043D\u044E. \u0424\u043E\u0442\u043E\u0430\u0440\u0445\u0438\u0432 \u041D\u0430\u043D\u0441\u0435\u043D\u0430, \u0438\u044E\u043B\u044C 1925 \u0433\u043E\u0434\u0430."],["advert",1925,"\u041D\u0438\u043A\u043E\u043B\u044C\u0441\u043A\u0430\u044F","\u0421\u043E\u0431\u044B\u0442\u0438\u044F","\u0421\u0442\u0430\u0440\u044B\u0439 \u0430\u0434\u0440\u0435\u0441 \u0432 \u043E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u0438",-65,-370,7,"\u0423\u043B\u0438\u0446\u0430 \u0420\u043E\u0437\u044B \u041B\u044E\u043A\u0441\u0435\u043C\u0431\u0443\u0440\u0433","\u0421\u043E\u0432\u0440\u0435\u043C\u0435\u043D\u043D\u044B\u0439 \u043D\u043E\u043C\u0435\u0440 \u043D\u0435 \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D","\u041E\u0431\u044B\u0447\u043D\u043E\u0435 \u043E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u0435 \u0432 \u0441\u043F\u0440\u0430\u0432\u043E\u0447\u043D\u0438\u043A\u0435 \xAB\u0410\u0441\u0442\u0440\u0430\u0445\u0430\u043D\u044C \u0432 \u043A\u0430\u0440\u043C\u0430\u043D\u0435\xBB \u0441\u043E\u0445\u0440\u0430\u043D\u0438\u043B\u043E \u0430\u0434\u0440\u0435\u0441 \u043D\u0430 \u0443\u043B\u0438\u0446\u0435 \u0420\u043E\u0437\u044B \u041B\u044E\u043A\u0441\u0435\u043C\u0431\u0443\u0440\u0433, 11/8. \u0422\u0430\u043A \u0432 \u0441\u043E\u0432\u0435\u0442\u0441\u043A\u043E\u0435 \u0432\u0440\u0435\u043C\u044F \u043D\u0430\u0437\u044B\u0432\u0430\u043B\u0430\u0441\u044C \u041D\u0438\u043A\u043E\u043B\u044C\u0441\u043A\u0430\u044F. \u041F\u043E \u043E\u0434\u043D\u043E\u043C\u0443 \u043D\u043E\u043C\u0435\u0440\u0443 \u043D\u0435\u043B\u044C\u0437\u044F \u0443\u0432\u0435\u0440\u0435\u043D\u043D\u043E \u0432\u044B\u0431\u0440\u0430\u0442\u044C \u0441\u0435\u0433\u043E\u0434\u043D\u044F\u0448\u043D\u0438\u0439 \u0434\u043E\u043C. \u041D\u0430 \u043A\u0430\u0440\u0442\u0435 \u043E\u0442\u043C\u0435\u0447\u0435\u043D\u0430 \u0441\u0430\u043C\u0430 \u0443\u043B\u0438\u0446\u0430.",["leaf3-396","nik","leaf3-399","sh102"],"leaf3-396","\u0420\u0435\u043A\u043B\u0430\u043C\u0430 \u0438\u0437 \u0441\u043F\u0440\u0430\u0432\u043E\u0447\u043D\u0438\u043A\u0430 \xAB\u0410\u0441\u0442\u0440\u0430\u0445\u0430\u043D\u044C \u0432 \u043A\u0430\u0440\u043C\u0430\u043D\u0435\xBB, 1925 \u0433\u043E\u0434."],["bridge",1925,"\u041A\u0443\u0442\u0443\u043C","\u0424\u043E\u0442\u043E\u0433\u0440\u0430\u0444\u0438\u0438","\u041A\u0430\u043A \u0443\u0437\u043D\u0430\u0442\u044C \u043C\u043E\u0441\u0442 \u043D\u0430 \u0441\u043D\u0438\u043C\u043A\u0435",820,-395,3,"\u041A\u0443\u0442\u0443\u043C","\u0422\u043E\u0447\u043A\u0430 \u0441\u044A\u0451\u043C\u043A\u0438 \u043D\u0435 \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D\u0430","\u0412 \u0441\u043F\u0440\u0430\u0432\u043E\u0447\u043D\u0438\u043A\u0435 \xAB\u0410\u0441\u0442\u0440\u0430\u0445\u0430\u043D\u044C \u0432 \u043A\u0430\u0440\u043C\u0430\u043D\u0435\xBB \u0435\u0441\u0442\u044C \u0441\u043D\u0438\u043C\u043E\u043A \u0441 \u043F\u043E\u0434\u043F\u0438\u0441\u044C\u044E \xAB\u0420\u0435\u043A\u0430 \u041A\u0443\u0442\u0443\u043C\xBB. \u0423 \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0435\u0433\u043E \u0432\u0438\u0434\u0430 \u0441 \u043B\u043E\u0434\u043A\u043E\u0439 \u043F\u043E\u0434\u043F\u0438\u0441\u0438 \u0432 \u0438\u0437\u0434\u0430\u043D\u0438\u044F\u0445 1896 \u0438 1925 \u0433\u043E\u0434\u043E\u0432 \u0440\u0430\u0441\u0445\u043E\u0434\u044F\u0442\u0441\u044F. \u0412 \u043E\u0434\u043D\u043E\u043C \u0443\u043A\u0430\u0437\u0430\u043D \u041A\u0443\u0442\u0443\u043C, \u0432 \u0434\u0440\u0443\u0433\u043E\u043C \u2014 \u0412\u0430\u0440\u0432\u0430\u0446\u0438\u0435\u0432\u0441\u043A\u0438\u0439 \u043A\u0430\u043D\u0430\u043B. \u041E\u0431\u0435 \u0432\u0435\u0440\u0441\u0438\u0438 \u043E\u0441\u0442\u0430\u0432\u043B\u0435\u043D\u044B \u0432 \u0430\u0440\u0445\u0438\u0432\u0435 \u0434\u043B\u044F \u0441\u0440\u0430\u0432\u043D\u0435\u043D\u0438\u044F.",["leaf3-181","8ad35e2cd6","leaf3-183","sh94"],"leaf3-181","\u0412\u0438\u0434 \u043D\u0430 \u043C\u043E\u0441\u0442. \u0421\u043F\u0440\u0430\u0432\u043E\u0447\u043D\u0438\u043A \xAB\u0410\u0441\u0442\u0440\u0430\u0445\u0430\u043D\u044C \u0432 \u043A\u0430\u0440\u043C\u0430\u043D\u0435\xBB, 1925 \u0433\u043E\u0434."],["film",1975,"\u041D\u0438\u043A\u043E\u043B\u044C\u0441\u043A\u0430\u044F","\u041A\u0438\u043D\u043E","\xAB\u041D\u0435 \u043C\u043E\u0436\u0435\u0442 \u0431\u044B\u0442\u044C!\xBB",4,-366,11,"\u0424\u0438\u043E\u043B\u0435\u0442\u043E\u0432\u0430 / \u041D\u0438\u043A\u043E\u043B\u044C\u0441\u043A\u0430\u044F, 12/7","\u0423\u0437\u043D\u0430\u0432\u0430\u0435\u043C\u044B\u0439 \u0444\u0430\u0441\u0430\u0434","\u0412 \u043D\u043E\u0432\u0435\u043B\u043B\u0435 \xAB\u0417\u0430\u0431\u0430\u0432\u043D\u043E\u0435 \u043F\u0440\u0438\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435\xBB \u0410\u043D\u0430\u0442\u043E\u043B\u044C \u0438\u0434\u0451\u0442 \u043D\u0430 \u0442\u0430\u0439\u043D\u043E\u0435 \u0441\u0432\u0438\u0434\u0430\u043D\u0438\u0435. \u0417\u0430 \u0435\u0433\u043E \u0441\u043F\u0438\u043D\u043E\u0439 \u043F\u043E\u044F\u0432\u043B\u044F\u0435\u0442\u0441\u044F \u0443\u0433\u043B\u043E\u0432\u043E\u0439 \u0444\u0430\u0441\u0430\u0434 \u0431\u044B\u0432\u0448\u0438\u0445 \u0434\u043E\u0445\u043E\u0434\u043D\u044B\u0445 \u0434\u043E\u043C\u043E\u0432 \u0413\u0440\u0438\u0433\u043E\u0440\u044C\u0435\u0432\u0430. \u0421\u0435\u0433\u043E\u0434\u043D\u044F \u0437\u0434\u0435\u0441\u044C \u0442\u0435\u0430\u0442\u0440 \u043A\u0443\u043A\u043E\u043B. \u041D\u0430 \u043C\u043E\u043C\u0435\u043D\u0442 \u0441\u044A\u0451\u043C\u043E\u043A \u041D\u0438\u043A\u043E\u043B\u044C\u0441\u043A\u0430\u044F \u043D\u043E\u0441\u0438\u043B\u0430 \u0438\u043C\u044F \u0420\u043E\u0437\u044B \u041B\u044E\u043A\u0441\u0435\u043C\u0431\u0443\u0440\u0433. \u0413\u043E\u0434 \u043D\u0430 \u0448\u043A\u0430\u043B\u0435 \u2014 \u0433\u043E\u0434 \u0432\u044B\u0445\u043E\u0434\u0430 \u043A\u043E\u043C\u0435\u0434\u0438\u0438 \u041B\u0435\u043E\u043D\u0438\u0434\u0430 \u0413\u0430\u0439\u0434\u0430\u044F.",["localfilm","nik","71e2653094","sh102","leaf3-396"],"71e2653094","\u0422\u0430 \u0436\u0435 \u0443\u043B\u0438\u0446\u0430 \u0434\u043E 1917 \u0433\u043E\u0434\u0430. \u041D\u0430 \u043E\u0442\u043A\u0440\u044B\u0442\u043A\u0435 \u0434\u0440\u0443\u0433\u043E\u0439 \u043F\u0435\u0440\u0435\u043A\u0440\u0451\u0441\u0442\u043E\u043A, \u0441 \u042D\u0441\u043F\u043B\u0430\u043D\u0430\u0434\u043D\u043E\u0439."],["lapshin",1984,"\u0412\u0435\u0441\u044C \u0433\u043E\u0440\u043E\u0434","\u041A\u0438\u043D\u043E","\u0413\u0434\u0435 \u043D\u0430\u0445\u043E\u0434\u0438\u0442\u0441\u044F \u0423\u043D\u0447\u0430\u043D\u0441\u043A",null,null,0,"\u0410\u0441\u0442\u0440\u0430\u0445\u0430\u043D\u044C","\u0411\u0435\u0437 \u0442\u043E\u0447\u043D\u043E\u0439 \u043C\u0435\u0442\u043A\u0438","\u0412 \u0444\u0438\u043B\u044C\u043C\u0435 \u0410\u043B\u0435\u043A\u0441\u0435\u044F \u0413\u0435\u0440\u043C\u0430\u043D\u0430 \xAB\u041C\u043E\u0439 \u0434\u0440\u0443\u0433 \u0418\u0432\u0430\u043D \u041B\u0430\u043F\u0448\u0438\u043D\xBB \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0435 \u043F\u0440\u043E\u0438\u0441\u0445\u043E\u0434\u0438\u0442 \u0432 \u0432\u044B\u043C\u044B\u0448\u043B\u0435\u043D\u043D\u043E\u043C \u0423\u043D\u0447\u0430\u043D\u0441\u043A\u0435 1930-\u0445 \u0433\u043E\u0434\u043E\u0432. \u0417\u043D\u0430\u0447\u0438\u0442\u0435\u043B\u044C\u043D\u0443\u044E \u0447\u0430\u0441\u0442\u044C \u0444\u0438\u043B\u044C\u043C\u0430 \u0441\u043D\u044F\u043B\u0438 \u0432 \u0410\u0441\u0442\u0440\u0430\u0445\u0430\u043D\u0438. \u0414\u043B\u044F \u043F\u0440\u0438\u0432\u044F\u0437\u043A\u0438 \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u044B\u0445 \u0441\u0446\u0435\u043D \u043A \u0434\u043E\u043C\u0430\u043C \u0435\u0449\u0451 \u043D\u0443\u0436\u043D\u043E \u0441\u043E\u043F\u043E\u0441\u0442\u0430\u0432\u0438\u0442\u044C \u043A\u0430\u0434\u0440\u044B \u0441 \u0444\u043E\u0442\u043E\u0433\u0440\u0430\u0444\u0438\u044F\u043C\u0438 \u0443\u043B\u0438\u0446.",["lap"],null],["opera",2011,"\u0422\u0435\u0430\u0442\u0440","\u0421\u043E\u0431\u044B\u0442\u0438\u044F","\u041F\u0435\u0440\u0432\u044B\u0439 \u043A\u043E\u043D\u0446\u0435\u0440\u0442 \u043D\u043E\u0432\u043E\u0433\u043E \u0442\u0435\u0430\u0442\u0440\u0430",1010,-1138,26,"\u041C\u0430\u0440\u0438\u0438 \u041C\u0430\u043A\u0441\u0430\u043A\u043E\u0432\u043E\u0439, 2","\u0417\u0434\u0430\u043D\u0438\u0435","27 \u043E\u043A\u0442\u044F\u0431\u0440\u044F 2011 \u0433\u043E\u0434\u0430 \u0432 \u043D\u043E\u0432\u043E\u043C \u0437\u0434\u0430\u043D\u0438\u0438 \u0410\u0441\u0442\u0440\u0430\u0445\u0430\u043D\u0441\u043A\u043E\u0433\u043E \u0442\u0435\u0430\u0442\u0440\u0430 \u043E\u043F\u0435\u0440\u044B \u0438 \u0431\u0430\u043B\u0435\u0442\u0430 \u0441\u043E\u0441\u0442\u043E\u044F\u043B\u0441\u044F \u043F\u0435\u0440\u0432\u044B\u0439 \u043A\u043E\u043D\u0446\u0435\u0440\u0442. \u0421\u0440\u0430\u0432\u043D\u0438\u0442\u0435 \u0435\u0433\u043E \u043F\u043E\u043B\u043E\u0436\u0435\u043D\u0438\u0435 \u0441 \u0438\u0441\u0442\u043E\u0440\u0438\u0447\u0435\u0441\u043A\u0438\u043C \u0446\u0435\u043D\u0442\u0440\u043E\u043C. \u041C\u0435\u0436\u0434\u0443 \u0442\u0435\u0430\u0442\u0440\u043E\u043C \u0438 \u043A\u0440\u0435\u043C\u043B\u0451\u043C \u043F\u0440\u043E\u0445\u043E\u0434\u0438\u0442 \u041A\u0443\u0442\u0443\u043C, \u043D\u0430 \u043A\u043E\u0442\u043E\u0440\u044B\u0439 \u043C\u044B \u0443\u0436\u0435 \u0441\u043C\u043E\u0442\u0440\u0435\u043B\u0438 \u0433\u043B\u0430\u0437\u0430\u043C\u0438 \u041F\u0430\u043B\u043B\u0430\u0441\u0430.",["new","kutum"],null]].map(([i,e,t,n,r,s,a,o,f,l,c,u,d,p])=>({id:i,y:e,place:t,tag:n,title:r,x:s,z:a,h:o,where:f,precision:l,text:c,refs:u,pic:d,legend:p}));var pr={ol11:["\u041F\u043E\u0441\u043E\u043B\u044C\u0441\u043A\u0438\u0439 \u043A\u043E\u0440\u0430\u0431\u043B\u044C \u043F\u0435\u0440\u0435\u0434 \u0410\u0441\u0442\u0440\u0430\u0445\u0430\u043D\u044C\u044E","\u0410\u0434\u0430\u043C \u041E\u043B\u0435\u0430\u0440\u0438\u0439",0,""],ol6:["\u0411\u0430\u043D\u0438 \u0438 \u043F\u043E\u0432\u0441\u0435\u0434\u043D\u0435\u0432\u043D\u043E\u0441\u0442\u044C \u043D\u0430 \u0412\u043E\u043B\u0433\u0435","\u0410\u0434\u0430\u043C \u041E\u043B\u0435\u0430\u0440\u0438\u0439",0,""],stre:["\u0410\u0441\u0442\u0440\u0430\u0445\u0430\u043D\u044C \u0433\u043B\u0430\u0437\u0430\u043C\u0438 \u043F\u0430\u0440\u0443\u0441\u043D\u043E\u0433\u043E \u043C\u0430\u0441\u0442\u0435\u0440\u0430","\u042F\u043D \u042F\u043D\u0441\u0435\u043D \u0421\u0442\u0440\u0435\u0439\u0441",0,""],fab:["\u0417\u0430\u043F\u0438\u0441\u043A\u0438 \u043E \u043F\u043E\u0445\u043E\u0434\u0435 \u0421\u0442\u0435\u043F\u0430\u043D\u0430 \u0420\u0430\u0437\u0438\u043D\u0430","\u041B\u044E\u0434\u0432\u0438\u0433 \u0424\u0430\u0431\u0440\u0438\u0446\u0438\u0443\u0441",0,""],indian:["\u0412 \u0433\u043E\u0441\u0442\u044F\u0445 \u0443 \u043A\u0443\u043F\u0446\u043E\u0432 \u0438\u0437 \u041C\u0443\u043B\u0442\u0430\u043D\u0430","\u041F\u0451\u0442\u0440 \u0421\u0438\u043C\u043E\u043D \u041F\u0430\u043B\u043B\u0430\u0441",302,"img/indian.webp"],kutum:["\u041F\u043E\u0435\u0437\u0434\u043A\u0430 \u0432\u0434\u043E\u043B\u044C \u041A\u0443\u0442\u0443\u043C\u0430","\u041F\u0451\u0442\u0440 \u0421\u0438\u043C\u043E\u043D \u041F\u0430\u043B\u043B\u0430\u0441",285,"img/kutum.webp"],dumas_street:["\u041A\u0430\u043A \u043A \u0432\u0435\u0447\u0435\u0440\u0443 \u043E\u0436\u0438\u0432\u0430\u043B\u0438 \u0443\u043B\u0438\u0446\u044B","\u0410\u043B\u0435\u043A\u0441\u0430\u043D\u0434\u0440 \u0414\u044E\u043C\u0430",343,"img/dumas_street.webp"],dumas_lune:["\u041F\u0435\u0440\u0435\u043F\u0440\u0430\u0432\u0430 \u043F\u0440\u0438 \u043B\u0443\u043D\u0435","\u0410\u043B\u0435\u043A\u0441\u0430\u043D\u0434\u0440 \u0414\u044E\u043C\u0430",422,"img/dumas_lune.webp"],book60:["\u041E \u0438\u043D\u0434\u0438\u0439\u0446\u0430\u0445, \u0432\u043E\u0434\u0432\u043E\u0440\u0438\u0432\u0448\u0438\u0445\u0441\u044F \u0432 \u0410\u0441\u0442\u0440\u0430\u0445\u0430\u043D\u0438","\u0410. \u041C. \u041F\u0430\u0432\u043B\u043E\u0432",0,"img/book60.webp"],kremmuseum:["\u0418\u0441\u0442\u043E\u0440\u0438\u044F \u043A\u0440\u0435\u043C\u043B\u044F","\u0410\u0441\u0442\u0440\u0430\u0445\u0430\u043D\u0441\u043A\u0438\u0439 \u043C\u0443\u0437\u0435\u0439-\u0437\u0430\u043F\u043E\u0432\u0435\u0434\u043D\u0438\u043A",0,""],tram:["\u0418\u0437 \u0438\u0441\u0442\u043E\u0440\u0438\u0438 \u044D\u043B\u0435\u043A\u0442\u0440\u043E\u0442\u0440\u0430\u043D\u0441\u043F\u043E\u0440\u0442\u0430","\u0410\u0441\u0442\u0440\u0430\u0445\u0430\u043D\u0441\u043A\u0438\u0439 \u043C\u0443\u0437\u0435\u0439-\u0437\u0430\u043F\u043E\u0432\u0435\u0434\u043D\u0438\u043A",0,""],localfilm:["\u0413\u0434\u0435 \u0441\u043D\u0438\u043C\u0430\u043B\u0438 \xAB\u041D\u0435 \u043C\u043E\u0436\u0435\u0442 \u0431\u044B\u0442\u044C!\xBB","\u0410\u0441\u0442\u0440\u0430\u0445\u0430\u043D\u0441\u043A\u0438\u0435 \u043D\u043E\u0432\u043E\u0441\u0442\u0438",0,""],lap:["\xAB\u041C\u043E\u0439 \u0434\u0440\u0443\u0433 \u0418\u0432\u0430\u043D \u041B\u0430\u043F\u0448\u0438\u043D\xBB","\u0421\u043F\u0440\u0430\u0432\u043E\u0447\u043D\u0430\u044F \u0441\u0442\u0430\u0442\u044C\u044F",0,""],raz:["\u0412\u043E\u0441\u0441\u0442\u0430\u043D\u0438\u0435 \u0420\u0430\u0437\u0438\u043D\u0430","\u0421\u043F\u0440\u0430\u0432\u043E\u0447\u043D\u0430\u044F \u0441\u0442\u0430\u0442\u044C\u044F",0,""],nik:["\u041D\u0438\u043A\u043E\u043B\u044C\u0441\u043A\u0430\u044F \u0443\u043B\u0438\u0446\u0430","\u0421\u043F\u0440\u0430\u0432\u043E\u0447\u043D\u0430\u044F \u0441\u0442\u0430\u0442\u044C\u044F",0,""],cat:["\u0423\u0441\u043F\u0435\u043D\u0441\u043A\u0438\u0439 \u0441\u043E\u0431\u043E\u0440","\u0421\u043F\u0440\u0430\u0432\u043E\u0447\u043D\u0430\u044F \u0441\u0442\u0430\u0442\u044C\u044F",0,""],krem:["\u0410\u0441\u0442\u0440\u0430\u0445\u0430\u043D\u0441\u043A\u0438\u0439 \u043A\u0440\u0435\u043C\u043B\u044C","\u0421\u043F\u0440\u0430\u0432\u043E\u0447\u043D\u0430\u044F \u0441\u0442\u0430\u0442\u044C\u044F",0,""],ind:["\u0418\u043D\u0434\u0438\u0439\u0441\u043A\u043E\u0435 \u0442\u043E\u0440\u0433\u043E\u0432\u043E\u0435 \u043F\u043E\u0434\u0432\u043E\u0440\u044C\u0435","\u0421\u043F\u0440\u0430\u0432\u043E\u0447\u043D\u0430\u044F \u0441\u0442\u0430\u0442\u044C\u044F",0,""],can:["\u041A\u0430\u043D\u0430\u043B \u0438\u043C\u0435\u043D\u0438 \u0412\u0430\u0440\u0432\u0430\u0446\u0438\u044F","\u0421\u043F\u0440\u0430\u0432\u043E\u0447\u043D\u0430\u044F \u0441\u0442\u0430\u0442\u044C\u044F",0,""],t1:["\u0410\u0441\u0442\u0440\u0430\u0445\u0430\u043D\u0441\u043A\u0438\u0439 \u0442\u0440\u0430\u043C\u0432\u0430\u0439","\u0421\u043F\u0440\u0430\u0432\u043E\u0447\u043D\u0430\u044F \u0441\u0442\u0430\u0442\u044C\u044F",0,""],new:["\u0422\u0435\u0430\u0442\u0440 \u043E\u043F\u0435\u0440\u044B \u0438 \u0431\u0430\u043B\u0435\u0442\u0430","\u0421\u043F\u0440\u0430\u0432\u043E\u0447\u043D\u0430\u044F \u0441\u0442\u0430\u0442\u044C\u044F",0,""],"954d3234e0":["\u041C\u043E\u0441\u0442. \u0410\u0441\u0442\u0440\u0430\u0445\u0430\u043D\u044C","Boris Kustodiev",0,"img/954d3234e0.webp"],"0520501a5f":["\u0412\u043E\u0441\u0441\u0442\u0430\u043D\u0438\u0435 \u0420\u0430\u0437\u0438\u043D\u0430. \u041B\u0438\u0441\u0442 \u0438\u0437 \u0438\u0437\u0434\u0430\u043D\u0438\u044F \u0421\u0442\u0440\u0435\u0439\u0441\u0430","\u0410\u0432\u0442\u043E\u0440 \u043D\u0435 \u0443\u043A\u0430\u0437\u0430\u043D",0,"img/0520501a5f.webp"],f69cf095eb:["\u0410\u0441\u0442\u0440\u0430\u0445\u0430\u043D\u044C \u0441 \u0440\u0435\u043A\u0438. \u0418\u0437\u0434\u0430\u043D\u0438\u0435 \u0421\u0442\u0440\u0435\u0439\u0441\u0430","\u0410\u0432\u0442\u043E\u0440 \u043D\u0435 \u0443\u043A\u0430\u0437\u0430\u043D",0,"img/f69cf095eb.webp"],b1ee43cada:["\u041F\u043B\u0430\u043D \u0410\u0441\u0442\u0440\u0430\u0445\u0430\u043D\u0441\u043A\u043E\u0439 \u043A\u0440\u0435\u043F\u043E\u0441\u0442\u0438 \u0438 \u043E\u043A\u0440\u0435\u0441\u0442\u043D\u043E\u0441\u0442\u0435\u0439","\u0410\u0432\u0442\u043E\u0440 \u043D\u0435 \u0443\u043A\u0430\u0437\u0430\u043D",0,"img/b1ee43cada.webp"],c692391692:["\u041F\u043B\u0430\u043D \u0433\u043E\u0440\u043E\u0434\u0430 \u0410\u0441\u0442\u0440\u0430\u0445\u0430\u043D\u0438 1777 \u0433","\u0410\u0432\u0442\u043E\u0440 \u043D\u0435 \u0443\u043A\u0430\u0437\u0430\u043D",0,"img/c692391692.webp"],a403a67366:["\u041F\u043B\u0430\u043D \u0433\u043E\u0440\u043E\u0434\u0430. \u0418\u0437\u0434\u0430\u043D\u0438\u0435 \u0410. \u0418\u043B\u044C\u0438\u043D\u0430","\u0410. \u0410. \u0418\u043B\u044C\u0438\u043D",0,"img/a403a67366.webp"],d82e1dae4d:["\u041F\u043B\u0430\u043D \u0446\u0435\u043D\u0442\u0440\u0430\u043B\u044C\u043D\u043E\u0439 \u0447\u0430\u0441\u0442\u0438 \u0410\u0441\u0442\u0440\u0430\u0445\u0430\u043D\u0438","\u0413. \u0413. \u041C\u043E\u0441\u043A\u0432\u0438\u0447, \u0433\u0440\u0430\u0432\u0435\u0440. \u0437\u0430\u0432\u0435\u0434\u0435\u043D\u0438\u0435 \u0410. \u041D\u043E\u0432\u0430\u043A",0,"img/d82e1dae4d.webp"],"0ba69a78c6":["\u0416\u0430\u043D-\u041F\u044C\u0435\u0440 \u041C\u0443\u0430\u043D\u0435. \u0412\u0438\u0434 \u0410\u0441\u0442\u0440\u0430\u0445\u0430\u043D\u0438","Jean-Pierre Moynet",0,"img/0ba69a78c6.webp"],"04def568fd":["\u041A\u0440\u0435\u043C\u043B\u044C. \u0412\u043E\u0440\u043E\u0442\u0430, \u0441\u043E\u0431\u043E\u0440 \u0438 \u0440\u0443\u0438\u043D\u044B","\u0424\u0440\u0438\u0442\u044C\u043E\u0444 \u041D\u0430\u043D\u0441\u0435\u043D",0,"img/04def568fd.webp"],"9eea9b1c4c":["\u0423\u043B\u0438\u0446\u0430 \u0441 \u0432\u0438\u0434\u043E\u043C \u043D\u0430 \u043A\u043E\u043B\u043E\u043A\u043E\u043B\u044C\u043D\u044E","\u0424\u0440\u0438\u0442\u044C\u043E\u0444 \u041D\u0430\u043D\u0441\u0435\u043D",0,"img/9eea9b1c4c.webp"],"003337d281":["\u041D\u0430 \u0440\u044B\u043D\u043A\u0435","\u0424\u0440\u0438\u0442\u044C\u043E\u0444 \u041D\u0430\u043D\u0441\u0435\u043D",0,"img/003337d281.webp"],"71e2653094":["\u041F\u0435\u0440\u0435\u043A\u0440\u0435\u0441\u0442\u043E\u043A \u042D\u0441\u043F\u043B\u0430\u043D\u0430\u0434\u043D\u043E\u0439 \u0443\u043B \u041D\u0438\u043A\u043E\u043B\u044C\u0441\u043A\u043E\u0439 \u0443\u043B","\u0410\u0432\u0442\u043E\u0440 \u043D\u0435 \u0443\u043A\u0430\u0437\u0430\u043D",0,"img/71e2653094.webp"],"300f6e8fb5":["\u041F\u043B\u0430\u0446-\u043F\u0430\u0440\u0430\u0434\u043D\u0430\u044F \u043F\u043B\u043E\u0449\u0430\u0434\u044C","\u0425\u0443\u0434\u043E\u0436\u043D\u0438\u043A\u0438 \u0431\u0440\u0430\u0442\u044C\u044F \u0413. \u041D. \u0438 \u041D. \u041D. \u0427\u0435\u0440\u043D\u0435\u0446\u043E\u0432\u044B",0,"img/300f6e8fb5.webp"],"0bd505af28":["\u041F\u043B\u0430\u0446-\u043F\u0430\u0440\u0430\u0434\u043D\u0430\u044F \u043F\u043B\u043E\u0449\u0430\u0434\u044C 1864","\u0410\u0432\u0442\u043E\u0440 \u043D\u0435 \u0443\u043A\u0430\u0437\u0430\u043D",0,"img/0bd505af28.webp"],"4691a74daa":["\u0412\u0437\u044F\u0442\u0438\u0435 \u0410\u0441\u0442\u0440\u0430\u0445\u0430\u043D\u0438 \u0440\u0430\u0437\u0438\u043D\u0446\u0430\u043C\u0438 \u0432 1670 \u0433\u043E\u0434\u0443","Decker",0,"img/4691a74daa.webp"],e16362132e:["\u0410\u0441\u0442\u0440\u0430\u0445\u0430\u043D\u044C \u043F\u043E \u043E\u0440\u0438\u0433\u0438\u043D\u0430\u043B\u0443 \u0410\u0434\u0430\u043C\u0430 \u041E\u043B\u0435\u0430\u0440\u0438\u044F","\u041A\u043E\u0440\u043D\u0435\u043B\u0438\u0439 \u0434\u0435 \u0411\u0440\u0443\u0438\u043D (\u043F\u043E \u043E\u0440\u0438\u0433. \u0410\u0434\u0430\u043C\u0430 \u041E\u043B\u0435\u0430\u0440\u0438\u044F)",0,"img/e16362132e.webp"],"8ad35e2cd6":["\u0420\u044B\u0431\u0430\u0446\u043A\u0438\u0435 \u0441\u0443\u0434\u0430 \u043D\u0430 \u0440\u0435\u043A\u0435 \u041A\u0443\u0442\u0443\u043C\u0435. 1894 \u0433. \u0410\u0441\u0442\u0440\u0430\u0445\u0430\u043D\u044C.","\u0410\u0432\u0442\u043E\u0440 \u043D\u0435 \u0443\u043A\u0430\u0437\u0430\u043D",0,"img/8ad35e2cd6.webp"],"208d35a3f1":["\u0423\u0441\u043F\u0435\u043D\u0441\u043A\u0438\u0439 \u0441\u043E\u0431\u043E\u0440 \u0432 \u0410\u0441\u0442\u0440\u0430\u0445\u0430\u043D\u0438 (1894)","\u0410\u0432\u0442\u043E\u0440 \u043D\u0435 \u0443\u043A\u0430\u0437\u0430\u043D",0,"img/208d35a3f1.webp"],"3d6d267a27":["\u0418\u043B\u043B\u044E\u0441\u0442\u0440\u0438\u0440\u043E\u0432\u0430\u043D\u043D\u0430\u044F \u0410\u0441\u0442\u0440\u0430\u0445\u0430\u043D\u044C. \u041E\u0447\u0435\u0440\u043A\u0438 \u043F\u0440\u043E\u0448\u043B\u043E\u0433\u043E \u0438 \u043D\u0430\u0441\u0442\u043E\u044F\u0449\u0435\u0433\u043E","\u0410. \u041D. \u0428\u0442\u044B\u043B\u044C\u043A\u043E",0,""],"leaf3-181":["\u0420\u0435\u043A\u0430 \u041A\u0443\u0442\u0443\u043C. \u0412\u0438\u0434 \u043D\u0430 \u043C\u043E\u0441\u0442","\xAB\u0410\u0441\u0442\u0440\u0430\u0445\u0430\u043D\u044C \u0432 \u043A\u0430\u0440\u043C\u0430\u043D\u0435\xBB",181,"img/leaf3-181.webp"],"leaf3-183":["\u0412\u0430\u0440\u0432\u0430\u0446\u0438\u0435\u0432\u0441\u043A\u0438\u0439 \u043A\u0430\u043D\u0430\u043B \u0441 \u043B\u043E\u0434\u043A\u043E\u0439","\xAB\u0410\u0441\u0442\u0440\u0430\u0445\u0430\u043D\u044C \u0432 \u043A\u0430\u0440\u043C\u0430\u043D\u0435\xBB",183,"img/leaf3-183.webp"],"leaf3-396":["\u0420\u0435\u043A\u043B\u0430\u043C\u0430 \u043D\u0430 \u0443\u043B\u0438\u0446\u0435 \u0420\u043E\u0437\u044B \u041B\u044E\u043A\u0441\u0435\u043C\u0431\u0443\u0440\u0433, 11/8","\xAB\u0410\u0441\u0442\u0440\u0430\u0445\u0430\u043D\u044C \u0432 \u043A\u0430\u0440\u043C\u0430\u043D\u0435\xBB",396,"img/leaf3-396.webp"],"leaf3-399":["\u0421\u0445\u0435\u043C\u0430\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u043F\u043B\u0430\u043D \u0410\u0441\u0442\u0440\u0430\u0445\u0430\u043D\u0438 \u0441 \u0446\u0432\u0435\u0442\u043D\u043E\u0439 \u043B\u0435\u0433\u0435\u043D\u0434\u043E\u0439","\xAB\u0410\u0441\u0442\u0440\u0430\u0445\u0430\u043D\u044C \u0432 \u043A\u0430\u0440\u043C\u0430\u043D\u0435\xBB",399,"img/leaf3-399.webp"],"leaf3a27-72":["\u0421\u043E\u0431\u043E\u0440 \u0438 \u043A\u043E\u043B\u043E\u043A\u043E\u043B\u044C\u043D\u044F \u0432 \u043F\u0443\u0442\u0435\u0432\u043E\u0434\u0438\u0442\u0435\u043B\u0435","\u0410\u043B\u044C\u0431\u043E\u043C-\u043F\u0443\u0442\u0435\u0432\u043E\u0434\u0438\u0442\u0435\u043B\u044C \u041B. \u0414\u0435\u043A\u0440\u043E\u0437",72,"img/leaf3a27-72.webp"],"leaf3a27-78":["\u041F\u0430\u0440\u043E\u0445\u043E\u0434\u044B \u0410. \u0410. \u0417\u0435\u0432\u0435\u043A\u0435","\u0410\u043B\u044C\u0431\u043E\u043C-\u043F\u0443\u0442\u0435\u0432\u043E\u0434\u0438\u0442\u0435\u043B\u044C \u041B. \u0414\u0435\u043A\u0440\u043E\u0437",78,"img/leaf3a27-78.webp"],"leaf3a27-79":["\u041D\u0430 \u043F\u0440\u0438\u0441\u0442\u0430\u043D\u0438 \u0417\u0435\u0432\u0435\u043A\u0435 \u0432 \u0410\u0441\u0442\u0440\u0430\u0445\u0430\u043D\u0438","\u0410\u043B\u044C\u0431\u043E\u043C-\u043F\u0443\u0442\u0435\u0432\u043E\u0434\u0438\u0442\u0435\u043B\u044C \u041B. \u0414\u0435\u043A\u0440\u043E\u0437",79,"img/leaf3a27-79.webp"],"leafpallas-303":["\u0418\u043D\u0434\u0438\u0439\u0441\u043A\u0438\u0439 \u0434\u0432\u043E\u0440. \u0410\u043B\u0442\u0430\u0440\u044C, \u0442\u0430\u0431\u043B\u0438\u0446\u0430 VIII","\u041F. \u0421. \u041F\u0430\u043B\u043B\u0430\u0441. Travels\u2026, \u0442. I",303,"img/leafpallas-303.webp"],"leafpallas-305":["\u0418\u043D\u0434\u0438\u0439\u0441\u043A\u0438\u0439 \u0434\u0432\u043E\u0440. \u0421\u043E\u0431\u0440\u0430\u043D\u0438\u0435 \u043A\u0443\u043F\u0446\u043E\u0432, \u0442\u0430\u0431\u043B\u0438\u0446\u0430 IX","\u041F. \u0421. \u041F\u0430\u043B\u043B\u0430\u0441. Travels\u2026, \u0442. I",305,"img/leafpallas-305.webp"],sh45:["\u0412\u0438\u0434 \u043F\u043E \u0440\u0438\u0441\u0443\u043D\u043A\u0443 \u0410\u0434\u0430\u043C\u0430 \u041E\u043B\u0435\u0430\u0440\u0438\u044F, 1636","\u0410. \u041D. \u0428\u0442\u044B\u043B\u044C\u043A\u043E",45,""],sh48:["\u041F\u043B\u0430\u043D \u0433\u043E\u0440\u043E\u0434\u0430 \u0441 \u044D\u043A\u0441\u043F\u043B\u0438\u043A\u0430\u0446\u0438\u0435\u0439","\u0410. \u041D. \u0428\u0442\u044B\u043B\u044C\u043A\u043E",48,""],sh61:["\u0423\u0441\u043F\u0435\u043D\u0441\u043A\u0438\u0439 \u0441\u043E\u0431\u043E\u0440 \u0441 \u043F\u0440\u0435\u0436\u043D\u0435\u0439 \u043A\u043E\u043B\u043E\u043A\u043E\u043B\u044C\u043D\u0435\u0439","\u0410. \u041D. \u0428\u0442\u044B\u043B\u044C\u043A\u043E",61,""],sh71:["\u0413\u043E\u0441\u0442\u0438\u043D\u044B\u0439 \u0434\u0432\u043E\u0440 \u0441\u043E \u0441\u0442\u043E\u0440\u043E\u043D\u044B \u043A\u0440\u0435\u043C\u043B\u044F","\u0410. \u041D. \u0428\u0442\u044B\u043B\u044C\u043A\u043E",71,""],sh75:["\u041C\u043E\u0441\u043A\u043E\u0432\u0441\u043A\u0430\u044F \u0443\u043B\u0438\u0446\u0430 \u0438 \u0434\u043E\u043C \u0433\u0443\u0431\u0435\u0440\u043D\u0430\u0442\u043E\u0440\u0430","\u0410. \u041D. \u0428\u0442\u044B\u043B\u044C\u043A\u043E",75,""],sh88:["\u041A\u0443\u0442\u0443\u043C \u0438 \u0412\u043E\u0437\u0434\u0432\u0438\u0436\u0435\u043D\u0441\u043A\u0438\u0439 \u043C\u043E\u0441\u0442","\u0410. \u041D. \u0428\u0442\u044B\u043B\u044C\u043A\u043E",88,""],sh94:["\u041D\u0430\u0431\u0435\u0440\u0435\u0436\u043D\u0430\u044F \u041A\u0443\u0442\u0443\u043C\u0430. \u0412\u0438\u0434 \u0441 \u0421\u0430\u043F\u043E\u0436\u043D\u0438\u043A\u043E\u0432\u0430 \u043C\u043E\u0441\u0442\u0430","\u0410. \u041D. \u0428\u0442\u044B\u043B\u044C\u043A\u043E",94,""],sh101:["\u0421\u0442\u0440\u0435\u043B\u043A\u0430. \u0412\u0438\u0434 \u0441 \u041A\u043E\u043C\u043C\u0435\u0440\u0447\u0435\u0441\u043A\u043E\u0433\u043E \u043C\u043E\u0441\u0442\u0430","\u0410. \u041D. \u0428\u0442\u044B\u043B\u044C\u043A\u043E",101,""],sh102:["\u041D\u0438\u043A\u043E\u043B\u044C\u0441\u043A\u0430\u044F \u0443\u043B\u0438\u0446\u0430 \u043D\u0430 \u041A\u043E\u0441\u0435","\u0410. \u041D. \u0428\u0442\u044B\u043B\u044C\u043A\u043E",102,""],sh105:["\u041F\u0440\u0438\u0441\u0442\u0430\u043D\u044C \u043E\u0431\u0449\u0435\u0441\u0442\u0432\u0430 \xAB\u0421\u0430\u043C\u043E\u043B\u0451\u0442\xBB","\u0410. \u041D. \u0428\u0442\u044B\u043B\u044C\u043A\u043E",105,""],sh106:["\u041F\u0440\u0438\u0441\u0442\u0430\u043D\u044C \u043E\u0431\u0449\u0435\u0441\u0442\u0432\u0430 \xAB\u041A\u0430\u0432\u043A\u0430\u0437 \u0438 \u041C\u0435\u0440\u043A\u0443\u0440\u0438\u0439\xBB","\u0410. \u041D. \u0428\u0442\u044B\u043B\u044C\u043A\u043E",106,""],sh119:["\u0412\u0430\u0440\u0432\u0430\u0446\u0438\u0435\u0432\u0441\u043A\u0438\u0439 \u043A\u0430\u043D\u0430\u043B","\u0410. \u041D. \u0428\u0442\u044B\u043B\u044C\u043A\u043E",119,""]};var Ql=[["path",{d:"M12 5v14"}],["path",{d:"m19 12-7 7-7-7"}]];var jl=[["path",{d:"m12 19-7-7 7-7"}],["path",{d:"M19 12H5"}]];var ef=[["path",{d:"M5 12h14"}],["path",{d:"m12 5 7 7-7 7"}]];var tf=[["path",{d:"m5 12 7-7 7 7"}],["path",{d:"M12 19V5"}]];var nf=[["path",{d:"M12 5v16"}],["path",{d:"M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z"}]];var rf=[["path",{d:"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z"}],["circle",{cx:"12",cy:"13",r:"3"}]];var sf=[["path",{d:"M10 5V3"}],["path",{d:"M14 5V3"}],["path",{d:"M15 21v-3a3 3 0 0 0-6 0v3"}],["path",{d:"M18 3v8"}],["path",{d:"M18 5H6"}],["path",{d:"M22 11H2"}],["path",{d:"M22 9v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9"}],["path",{d:"M6 3v8"}]];var af=[["path",{d:"m15 18-6-6 6-6"}]];var of=[["path",{d:"m9 18 6-6-6-6"}]];var lf=[["path",{d:"M10 9h4"}],["path",{d:"M12 7v5"}],["path",{d:"M14 21v-3a2 2 0 0 0-4 0v3"}],["path",{d:"m18 9 3.52 2.147a1 1 0 0 1 .48.854V19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-6.999a1 1 0 0 1 .48-.854L6 9"}],["path",{d:"M6 21V7a1 1 0 0 1 .376-.782l5-3.999a1 1 0 0 1 1.249.001l5 4A1 1 0 0 1 18 7v14"}]];var hs=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5"}],["path",{d:"M12 17h.01"}]];var ff=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 6v6h4"}]];var cf=[["path",{d:"M14.086 18.412A2 2 0 0 1 12.67 19H5v-7.672a2 2 0 0 1 .586-1.414L11.75 3.75a6 6 0 1 1 8.49 8.49z"}],["path",{d:"M16 8 2 22"}],["path",{d:"M17.488 15H9"}]];var uf=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M7 3v18"}],["path",{d:"M3 7.5h4"}],["path",{d:"M3 12h18"}],["path",{d:"M3 16.5h4"}],["path",{d:"M17 3v18"}],["path",{d:"M17 7.5h4"}],["path",{d:"M17 16.5h4"}]];var df=[["path",{d:"M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0"}],["path",{d:"M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0"}],["path",{d:"M16 17h4"}],["path",{d:"M4 13h4"}]];var hf=[["path",{d:"M2 7v10"}],["path",{d:"M6 5v14"}],["rect",{width:"12",height:"18",x:"10",y:"3",rx:"2"}]];var pf=[["path",{d:"M10 18v-7"}],["path",{d:"M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z"}],["path",{d:"M14 18v-7"}],["path",{d:"M18 18v-7"}],["path",{d:"M3 22h18"}],["path",{d:"M6 18v-7"}]];var mf=[["path",{d:"M13 13.74a2 2 0 0 1-2 0L2.5 8.87a1 1 0 0 1 0-1.74L11 2.26a2 2 0 0 1 2 0l8.5 4.87a1 1 0 0 1 0 1.74z"}],["path",{d:"m20 14.285 1.5.845a1 1 0 0 1 0 1.74L13 21.74a2 2 0 0 1-2 0l-8.5-4.87a1 1 0 0 1 0-1.74l1.5-.845"}]];var xf=[["path",{d:"m16 6 4 14"}],["path",{d:"M12 6v14"}],["path",{d:"M8 8v12"}],["path",{d:"M4 4v16"}]];var gf=[["line",{x1:"2",x2:"5",y1:"12",y2:"12"}],["line",{x1:"19",x2:"22",y1:"12",y2:"12"}],["line",{x1:"12",x2:"12",y1:"2",y2:"5"}],["line",{x1:"12",x2:"12",y1:"19",y2:"22"}],["circle",{cx:"12",cy:"12",r:"7"}],["circle",{cx:"12",cy:"12",r:"3"}]];var _f=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"}],["circle",{cx:"12",cy:"10",r:"3"}]];var vf=[["path",{d:"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"}],["path",{d:"M15 5.764v15"}],["path",{d:"M9 3.236v15"}]];var yf=[["path",{d:"M5 12h14"}]];var Sf=[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"}]];var Mf=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1"}]];var bf=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"}]];var wf=[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]];var Af=[["path",{d:"M15 12h-5"}],["path",{d:"M15 8h-5"}],["path",{d:"M19 17V5a2 2 0 0 0-2-2H4"}],["path",{d:"M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3"}]];var Tf=[["path",{d:"m21 21-4.34-4.34"}],["circle",{cx:"11",cy:"11",r:"8"}]];var Ef=[["path",{d:"M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04z"}],["path",{d:"M20.7 3.3 9.34 14.66"}]];var Cf=[["path",{d:"M12 2v2"}],["path",{d:"M12 9.189V13"}],["path",{d:"M19 12V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6"}],["path",{d:"M19.38 19A11.6 11.6 0 0 0 21 13l-8.188-3.639a2 2 0 0 0-1.624 0L3 13.001a11.6 11.6 0 0 0 2.81 7.76"}],["path",{d:"M2 20c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1s1.2 1 2.5 1c2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"}]];var Rf=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 2v2"}],["path",{d:"M12 20v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"m17.66 17.66 1.41 1.41"}],["path",{d:"M2 12h2"}],["path",{d:"M20 12h2"}],["path",{d:"m6.34 17.66-1.41 1.41"}],["path",{d:"m19.07 4.93-1.41 1.41"}]];var go=[["rect",{width:"16",height:"16",x:"4",y:"3",rx:"2"}],["path",{d:"M4 11h16"}],["path",{d:"M12 3v8"}],["path",{d:"m8 19-2 3"}],["path",{d:"m18 22-2-3"}],["path",{d:"M8 15h.01"}],["path",{d:"M16 15h.01"}]];var Pf=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]];var Di=window.cityData,Gg={Send:Ef,Footprints:df,Map:vf,BookOpen:nf,Library:xf,Search:Tf,Plus:wf,Minus:yf,Moon:Sf,Sun:Rf,LocateFixed:gf,CircleHelp:hs,ArrowUp:tf,ArrowDown:Ql,ArrowLeft:jl,ArrowRight:ef,Play:bf,Pause:Mf,X:Pf,ChevronRight:of,ChevronLeft:af,Clock3:ff,Layers2:mf,Castle:sf,Film:uf,Camera:rf,Feather:cf,Church:lf,Ship:Cf,TramFront:go,Landmark:pf,MapPin:_f,ScrollText:Af,GalleryHorizontalEnd:hf};function ft(i,e=18){return'<svg width="'+e+'" height="'+e+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+Gg[i].map(([t,n])=>"<"+t+" "+Object.entries(n).map(([r,s])=>r+'="'+s+'"').join(" ")+" />").join("")+"</svg>"}var Pe=i=>document.querySelector(i),gr=i=>[...document.querySelectorAll(i)],fi=(i,e)=>Pe(i).innerHTML=e,ci=(i,e,t)=>Math.max(e,Math.min(t,i)),ui=i=>En.find(e=>e.id===i),gs=()=>innerWidth<=800,Zu=matchMedia("(prefers-reduced-motion: reduce)").matches;for(let i of gr("[data-i]"))i.outerHTML=ft(i.dataset.i);var Nt=Pe("#city"),Ui,vs=!1;try{Ui=Gu(Nt,Di)}catch{vs=!0;let e=Nt.cloneNode();Nt.replaceWith(e),Nt=e,Ui=Wu(Nt,Di);for(let t of gr('[data-mode]:not([data-mode="map"]),#compass'))t.hidden=!0}var Ff=()=>vs?{x:0,z:30,yaw:0,angle:1.5707,d:1280,h:0,map:!0}:{x:gs()?151:134,z:gs()?25:39,yaw:.71,angle:.238,d:Math.max(260,185*innerHeight/innerWidth),h:28,walk:!1,map:!1},ce=Ff(),jt=2026,Gn=null,If=1858,_o=!1,ms=null;var vn="\u0412\u0441\u0435",Fi=Pe("#panel"),Lf=Pe("#content"),di="",vo=!0,ps=null,Ju=!1,xr=0,Df=0,qu=0,_s=new Set,Qt=null,Hn=new Map,Xu,Yu=i=>i===2026?"\u0421\u0435\u0433\u043E\u0434\u043D\u044F":i,Wg={wood:"Castle",stone:"Castle",salute:"Ship",trade:"Ship",razin:"ScrollText",domes:"Church",india:"Landmark",bees:"Feather",river:"Feather",canal:"Ship",square:"Landmark",moon:"Feather",photo:"Camera",pier:"Ship",nik:"BookOpen",tram:"TramFront",clock:"Clock3",nansen:"Camera",bridge:"Camera",advert:"ScrollText",film:"Film",opera:"Landmark"},Ku={razin:"\u0420\u0430\u0437\u0438\u043D\u0446\u044B \xB7 1670",film:"\xAB\u041D\u0435 \u043C\u043E\u0436\u0435\u0442 \u0431\u044B\u0442\u044C!\xBB",domes:"\u0423\u0441\u043F\u0435\u043D\u0441\u043A\u0438\u0439 \u0441\u043E\u0431\u043E\u0440",bees:"\u0414\u044E\u043C\u0430 \xB7 1858",nansen:"\u0424\u043E\u0442\u043E \xB7 1925",salute:"\u041E\u043B\u0435\u0430\u0440\u0438\u0439 \xB7 1636",india:"\u041F\u0430\u043B\u043B\u0430\u0441 \xB7 1793",clock:"\u0427\u0430\u0441\u044B \xB7 1912",stone:"\u041A\u0440\u0430\u0441\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430",tram:"\u0422\u0440\u0430\u043C\u0432\u0430\u0439 \xB7 1900",pier:"\u041F\u0440\u0438\u0441\u0442\u0430\u043D\u044C \xB7 1890",photo:"\u041F\u043B\u043E\u0449\u0430\u0434\u044C \xB7 1864",wood:"\u041A\u0440\u0435\u043F\u043E\u0441\u0442\u044C \xB7 1558",moon:"\u041D\u0430 \u0412\u043E\u043B\u0433\u0435 \xB7 1858",bridge:"\u041A\u0443\u0442\u0443\u043C \xB7 1925",nik:"\u041D\u0438\u043A\u043E\u043B\u044C\u0441\u043A\u0430\u044F \xB7 1896"},qg=En.filter(i=>i.x!=null).map(i=>{let e=document.createElement("button");return e.title=i.title+" \xB7 "+i.y,e.className="pin",e.setAttribute("aria-label",e.title),e.innerHTML=ft(Wg[i.id]||"MapPin",17)+"<span></span>",e.lastChild.textContent=Ku[i.id]||i.title,e.onclick=()=>_r(i),Pe("#points").append(e),{s:i,b:e}});function Xg(){let i=[],e=innerWidth,t=innerHeight,n=gs(),r=n&&t>550?140:110,s=[Gn?.id,$t.find(o=>o[0]===jt)?.[3],"razin","film","bees","nansen","stone","pier","clock","tram","domes","india","bridge","moon"],a=o=>s.includes(o.id)?s.indexOf(o.id):100;for(let{s:o,b:f}of qg.sort((l,c)=>a(l.s)-a(c.s))){let m=function(){f.hidden=!0},l=Ui.pos(o.x,o.z,ce.map?0:o.h),c=Gn===o;if(!l||o.y>jt||i.length>=(n?3:ce.map?14:7)||!vo&&!c){f.hidden=!0;continue}let u=l[0],d=l[1]-45;!c&&!n&&!ce.map&&o.id==="film"&&Math.abs(u/e-.68)<.06&&Math.abs(ce.d-260)<40?(u+=e*.105,f.style.setProperty("--shift",-e*.105+"px")):f.style.removeProperty("--shift");let p=c||(!n||i.length===0)&&i.length<(ce.map?6:3)&&Ku[o.id],x=p?f.lastChild.textContent.length*3.4+29:20,_=Fi.hidden?Pe("#era").getBoundingClientRect().top-54:n?Fi.offsetTop-49:t-180;!c&&!ce.map&&Math.abs(u/e-.53)<.108&&d/t>.27&&d/t<.66&&ce.d<410&&jt>=1710||u<x+9||u>e-x-(d>t*.25&&d<t*.6?70:12)||d<r||d>_||i.some(([h,A,w])=>Math.abs(h-u)<w+x+24&&Math.abs(d-A)<76)?m():(f.hidden=!1,f.classList.toggle("chosen",c),f.classList.toggle("wide",!!p),f.lastChild.hidden=!p,f.style.left=u+"px",f.style.top=l[1]+"px",i.push([u,d,x]))}Pe("#compass svg").style.transform="rotate("+-ce.yaw+"rad)"}function yo(i,e=3300){clearTimeout(Xu),Pe("#hint").textContent=i,Pe("#hint").hidden=!1,Xu=setTimeout(()=>Pe("#hint").hidden=!0,e)}function ln(){Df||(Df=requestAnimationFrame(Yg))}function Yg(i){Df=0;let e=Math.min(.09,(i-qu)/1e3);if(qu=i,Qt){let t=ci((i-Qt.t)/Qt.duration,0,1);t=t*t*(3-2*t);for(let n of["x","z","yaw","angle","d","h"])ce[n]=Qt.from[n]*(1-t)+Qt.to[n]*t;t<1?ln():Qt=null}if(_s.size||xr){let t=(...a)=>+a.some(o=>_s.has(o)),n=e*(ce.walk?12:ce.d*.57),r=xr+t("KeyW","ArrowUp")-t("KeyS","ArrowDown"),s=t("KeyD","ArrowRight")-t("KeyA","ArrowLeft");ce.x+=(Math.cos(ce.yaw)*s-Math.sin(ce.yaw)*r)*n,ce.z-=(Math.sin(ce.yaw)*s+Math.cos(ce.yaw)*r)*n,ln()}ce.x=ci(ce.x,-4900,5500),ce.z=ci(ce.z,-5300,5900),Ui.render(ce),Xg()}function Wn(i,e=!0){let t={...ce,...i},n={...ce};t.yaw=n.yaw+Math.atan2(Math.sin(t.yaw-n.yaw),Math.cos(t.yaw-n.yaw)),!e||ce.map!==t.map||ce.walk!==t.walk||Zu||vs?(ce=t,Qt=null):Qt={to:t,from:n,t:performance.now(),duration:580},$u(),ln()}function $u(){let i=ce.map?"map":ce.walk?"walk":"fly";gr("nav button").forEach(e=>{e.classList.toggle("active",e.dataset.mode===i),e.setAttribute("aria-pressed",String(e.dataset.mode===i))}),Pe("#steps").hidden=!ce.walk,xr=0}function Zg(i){if(qn(),Qt=null,i==="map"&&Wn({...ce,map:!0,walk:!1,angle:1.57078,h:0,d:Math.max(ce.d,1570),yaw:0},!1),i==="fly"&&Wn({...ce,map:!1,walk:!1,h:16,angle:.39,d:ci(ce.d*.46,260,850),yaw:.75},!1),i==="walk"){let e=Math.hypot(ce.x-130,ce.z-39)<145?{x:298,z:48,yaw:1.45}:{x:ce.x+Math.sin(ce.yaw)*45,z:ce.z+Math.cos(ce.yaw)*45,yaw:ce.yaw};Wn({...e,angle:-.305,d:0,h:0,map:!1,walk:!0},!1),yo("\u0421\u043C\u043E\u0442\u0440\u0438\u0442\u0435 \u0432\u043E\u043A\u0440\u0443\u0433 \u043F\u0430\u043B\u044C\u0446\u0435\u043C \u0438\u043B\u0438 \u043C\u044B\u0448\u044C\u044E. \u0428\u0430\u0433\u0430\u0439\u0442\u0435 \u0441\u0442\u0440\u0435\u043B\u043A\u0430\u043C\u0438 \u0438\u043B\u0438 WASD.")}}function ys(i){Qt=null,qn(),ce.walk?(ce.x+=Math.sin(ce.yaw)*(i>1?6:-6),ce.z+=Math.cos(ce.yaw)*(i>1?6:-6)):ce.d=ci(ce.d*i,ce.map?170:55,ce.map?8200:4400),ln()}function qn(){ms&&(clearInterval(ms),ms=null,fi("#play",ft("Play")),Pe("#play").title="\u0421\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u0441\u043C\u0435\u043D\u0443 \u044D\u043F\u043E\u0445",Pe("#play").setAttribute("aria-label",Pe("#play").title))}function Nf(i,e=!0){let t=jt;jt=i,Ui.setYear(i),i!==2026&&(If=i);let n=$t.find(a=>a[0]===i),r=$t.findLastIndex(a=>a[0]<=i);fi("#eyebrow",i===2026?"\u0421\u0435\u0433\u043E\u0434\u043D\u044F \xB7 \u0410\u0441\u0442\u0440\u0430\u0445\u0430\u043D\u044C":i+" \u0433\u043E\u0434 \xB7 "+(Gn?.tag||"\u0418\u0441\u0442\u043E\u0440\u0438\u044F \u0433\u043E\u0440\u043E\u0434\u0430")),Pe("h1").textContent=n?.[1]||Gn?.title||"\u0410\u0441\u0442\u0440\u0430\u0445\u0430\u043D\u044C",Pe("#subtitle").textContent=n?.[2]||Gn?.where||"";let s=n?r:r+.5;Pe("#scale").dataset.middle=n?"":String(i),Pe("#scale").style.setProperty("--pct",s*100/($t.length-1)+"%"),gr("#scale button").forEach((a,o)=>{if(a.dataset.current=String(i),a.className=o===r&&n?"active":o<=r?"past":"",a.setAttribute("aria-pressed",String(a.className==="active")),e&&o===r){let f=Pe("#scroller");f.scrollTo({left:a.offsetLeft+46-f.clientWidth/2,behavior:t===i||Zu?"instant":"smooth"})}}),fi("#read",(i===2026?"\u041D\u0430\u0447\u0430\u0442\u044C \u043F\u0440\u043E\u0433\u0443\u043B\u043A\u0443":"\u0427\u0438\u0442\u0430\u0442\u044C \u0438\u0441\u0442\u043E\u0440\u0438\u044E")+ft("ArrowRight",17)),fi("#swap",ft("Layers2",16)+(i===2026?"\u0421\u0440\u0430\u0432\u043D\u0438\u0442\u044C \u0441 "+If:"\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u0441\u0435\u0433\u043E\u0434\u043D\u044F")),ln()}function So(i){try{history.replaceState(null,"",location.pathname+location.search+(i?"#"+i:""))}catch{}}function Xn(i,e=!1){e||qn(),Yn(!1),Nf(i),So(i===2026?"":i)}for(let[i,e]of $t){let t=document.createElement("button");t.innerHTML="<span>"+Yu(i)+"</span>",t.title=e,t.setAttribute("aria-label",Yu(i)+" \xB7 "+e),t.onclick=()=>Xn(i),Pe("#scale").append(t)}Pe("#play").onclick=()=>{if(ms){qn();return}let i=$t.findLastIndex(t=>t[0]<=jt);function e(){i=(i+1)%$t.length,Xn($t[i][0],!0),i===$t.length-1&&qn()}ms=setInterval(e,4700),fi("#play",ft("Pause")),Pe("#play").title="\u041E\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C \u043F\u043E\u043A\u0430\u0437",Pe("#play").setAttribute("aria-label",Pe("#play").title),e()};Pe("#swap").onclick=()=>Xn(jt===2026?If:2026);Pe("#read").onclick=()=>{vn="\u0412\u0441\u0435",_r(jt===2026?En[0]:ui($t.find(i=>i[0]===jt)?.[3])||En.find(i=>i.y===jt))};for(let i of gr("[data-mode]"))i.onclick=()=>Zg(i.dataset.mode);Pe("#home").onclick=()=>{qn(),Yn(),Wn(Ff())};Pe("#brand").onclick=()=>{Xn(2026),Wn(Ff())};Pe("#night").onclick=()=>{_o=!_o,fi("#night",ft(_o?"Sun":"Moon")),Ui.light(_o),ln()};Pe("#zoomIn").onclick=()=>ys(.75);Pe("#zoomOut").onclick=()=>ys(1.33);Pe("#compass").onclick=()=>Wn({yaw:0});function Yn(i=!0){if((Gn||di==="list")&&So(jt===2026?"":jt),Fi.hidden=!0,document.body.classList.remove("panel-open"),Gn=null,di="",vo=!0,i&&ps&&ps.y===jt){let e=ps.view;ps=null,Wn(e)}ps=null,ln()}function Mo(i,e,t){qn(),di=i,Fi.hidden=!1,Fi.classList.toggle("tall",i!=="story"),document.body.classList.add("panel-open"),fi("#backList",e),Lf.innerHTML=t,Lf.scrollTop=0,ln()}var xs=i=>String(i??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;"),Qu=i=>'<button class="item" data-story="'+i.id+'"><b>'+i.y+"</b><span>"+i.title+"<small>"+i.place+" \xB7 "+i.tag+"</small></span>"+ft("ChevronRight",16)+"</button>",ju=()=>En.filter(i=>vn==="\u0412\u0441\u0435"||i.tag===vn);function Ss(){So("stories"),Gn=null,vo=!0,Mo("list",ft("BookOpen")+" \u0418\u0441\u0442\u043E\u0440\u0438\u0438 \u0433\u043E\u0440\u043E\u0434\u0430",'<h2>\u041F\u0440\u043E\u0433\u0443\u043B\u043A\u0430 \u0432\u043E \u0432\u0440\u0435\u043C\u0435\u043D\u0438</h2><p class="minor">\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0442\u0435\u043C\u0443 \u0438\u043B\u0438 \u043E\u0442\u043A\u0440\u043E\u0439\u0442\u0435 \u043B\u044E\u0431\u043E\u0439 \u0433\u043E\u0434. \u0423 \u043A\u0430\u0436\u0434\u043E\u0439 \u0438\u0441\u0442\u043E\u0440\u0438\u0438 \u0435\u0441\u0442\u044C \u043C\u0435\u0441\u0442\u043E \u0438 \u0441\u0441\u044B\u043B\u043A\u0430 \u043D\u0430 \u0438\u0441\u0442\u043E\u0447\u043D\u0438\u043A.</p><div class="options">'+["\u0412\u0441\u0435","\u0421\u0432\u0438\u0434\u0435\u0442\u0435\u043B\u0438","\u0424\u043E\u0442\u043E\u0433\u0440\u0430\u0444\u0438\u0438","\u0413\u043E\u0440\u043E\u0434","\u0421\u043E\u0431\u044B\u0442\u0438\u044F","\u041A\u0438\u043D\u043E","\u0416\u0438\u0432\u043E\u043F\u0438\u0441\u044C"].map(i=>'<button data-tag="'+i+'" class="'+(i===vn?"active":"")+'">'+i+"</button>").join("")+'</div><div style="margin-top:10px">'+ju().map(Qu).join("")+'</div><button class="cta" data-lib="">\u0412\u0435\u0441\u044C \u0430\u0440\u0445\u0438\u0432 '+ft("ArrowRight")+"</button>")}function Jg(i){let e=ce.map,t=gs(),n=e?ci(ce.d,640,2460):i.x==null?2350:i.id==="wood"||i.id==="stone"?680:i.place==="\u0412\u043E\u043B\u0433\u0430"?580:t?340:311,r=e?0:i.place==="\u0412\u043E\u043B\u0433\u0430"?-2.13:.76,s=e?1.57077:i.h>35?.25:.47,a=t?0:Fi.offsetWidth*.53/innerHeight*n*.913,o=t?n*(e?.16:.33):0,f=(i.x??0)-Math.cos(r)*a+Math.sin(r)*o,l=(i.z??0)+Math.sin(r)*a+Math.cos(r)*o;Wn({x:f,z:l,yaw:r,angle:s,d:n,h:e?0:i.h*.56,map:e,walk:!1})}function _r(i){if(!i)return;vn!=="\u0412\u0441\u0435"&&vn!==i.tag&&(vn="\u0412\u0441\u0435"),Gn=i,vo=!1,So(i.id);let e=ju(),t=e.indexOf(i),n=En.filter(f=>f.place===i.place),r=n.length>1&&i.x!=null?'<h3>\u0417\u0434\u0435\u0441\u044C \u0432 \u0434\u0440\u0443\u0433\u0438\u0435 \u0433\u043E\u0434\u044B</h3><div class="options">'+n.map(f=>'<button title="'+f.title+'" data-story="'+f.id+'" class="'+(f===i?"active":"")+'">'+f.y+"</button>").join("")+"</div>":"",s=f=>{let[l,c,u]=pr[f];return'<button class="item ref" data-lib="'+f+'">'+ft("BookOpen",16)+"<span>"+xs(l)+"<small>"+xs(c)+(u?" \xB7 \u043B\u0438\u0441\u0442 "+u:"")+"</small></span>"+ft("ChevronRight",16)+"</button>"},a=i.pic&&pr[i.pic]?.[3]?'<figure><button data-lib="'+i.pic+'"><img alt="'+i.legend+'" src="'+pr[i.pic][3]+'"></button><figcaption>'+i.legend+"</figcaption></figure>":"",o='<div class="next"><button data-story="'+e[(t+e.length-1)%e.length].id+'">'+ft("ArrowLeft",15)+' \u041D\u0430\u0437\u0430\u0434</button><button data-story="'+e[(t+1)%e.length].id+'">'+(t===e.length-1?"\u0421 \u043D\u0430\u0447\u0430\u043B\u0430":"\u0414\u0430\u043B\u044C\u0448\u0435")+" "+ft("ArrowRight",15)+"</button></div>";Mo("story",ft("ChevronLeft",15)+(vn==="\u0412\u0441\u0435"?"\u0412\u0441\u0435 \u0438\u0441\u0442\u043E\u0440\u0438\u0438":vn)+" \xB7 "+(t+1)+" \u0438\u0437 "+e.length,'<div class="label">'+i.y+" \xB7 "+i.tag+"</div><h2>"+i.title+'</h2><div class="minor">'+ft("MapPin",14)+" "+i.where+" \xB7 "+i.precision+"</div><p>"+i.text+'</p><button class="source" data-lib="'+i.refs[0]+'">'+ft("BookOpen",15)+" "+xs(pr[i.refs[0]][0])+"</button>"+o+r+a+"<h3>\u041E\u0442\u043A\u0443\u0434\u0430 \u043C\u044B \u044D\u0442\u043E \u0437\u043D\u0430\u0435\u043C</h3>"+i.refs.map(s).join("")+(i.pic&&!pr[i.pic]?.[3]&&!i.refs.includes(i.pic)?s(i.pic):"")+'<button class="cta" id="compare">'+ft("Layers2",15)+" \u0421\u0440\u0430\u0432\u043D\u0438\u0442\u044C \u0441 \u0441\u0435\u0433\u043E\u0434\u043D\u044F\u0448\u043D\u0438\u043C \u0432\u0438\u0434\u043E\u043C</button>"),Nf(i.y),Jg(i),Pe("#compare").onclick=()=>{Xn(2026),yo("\u0421\u0435\u0433\u043E\u0434\u043D\u044F \xB7 "+i.where)}}Pe("#backList").onclick=()=>di==="story"?Ss():Yn();Pe("#stories").onclick=()=>{di==="list"?Yn():(vn="\u0412\u0441\u0435",Ss())};Pe("#close").onclick=()=>Yn();Lf.addEventListener("click",i=>{if(i.target.id==="geo-save"){i.preventDefault();let t=document.createElement("a");t.href=URL.createObjectURL(new Blob([JSON.stringify(Di)],{type:"application/json"})),t.download="Astrakhan-OSM-ODbL.json",t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),2e3);return}let e=i.target.closest("button")?.dataset;if(e){if(e.story)_r(ui(e.story));else if(e.tag)vn=e.tag,Ss();else if("lib"in e)ed(e.lib);else if(e.pos){let[t,n]=e.pos.split(",").map(Number);Xn(2026),Wn({x:t,z:n,d:ce.map?980:275,walk:!1,h:ce.map?0:7,angle:ce.map?1.57078:.64}),yo(e.label,4600)}}});function ed(i=""){qn();let e=Pe("#library");e.hidden=!1;let t=e.querySelector("iframe");t?t.contentWindow.postMessage({openRecord:i},"*"):(t=document.createElement("iframe"),t.title="\u0418\u0441\u0442\u043E\u0440\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u0430\u0440\u0445\u0438\u0432 \u0410\u0441\u0442\u0440\u0430\u0445\u0430\u043D\u0438",e.append(t),t.src="archive.html#"+encodeURIComponent(i)),t.focus()}Pe("#archive").onclick=()=>ed();window.addEventListener("message",i=>{i.source===Pe("#library iframe")?.contentWindow&&(i.data==="close-archive"&&(Pe("#library").hidden=!0,Nt.focus()),i.data?.goStory&&(Pe("#library").hidden=!0,_r(ui(i.data.goStory))))});var Uf=i=>i.toLowerCase().replaceAll("\u0451","\u0435").replace(/[^a-zа-я0-9]+/g," ").replace(/\b(улица|ул)\b/g,"").trim(),Kg=[...Di.n,...Di.s,...Di.a.map(([i,e,t,n])=>[Di.q[i]+" "+e,t,n])].map(([i,e,t])=>[i,e,t,Uf(i)]);function td(){if(di==="search"){Yn();return}Mo("search",ft("Search")+" \u041D\u0430\u0439\u0442\u0438 \u0432 \u0433\u043E\u0440\u043E\u0434\u0435",'<input type="search" aria-label="\u0410\u0434\u0440\u0435\u0441, \u043C\u0435\u0441\u0442\u043E \u0438\u043B\u0438 \u0441\u043E\u0431\u044B\u0442\u0438\u0435" id="term" placeholder="\u041D\u0430\u043F\u0440\u0438\u043C\u0435\u0440, \u041D\u0438\u043A\u043E\u043B\u044C\u0441\u043A\u0430\u044F, 7"><div id="results"></div>');let i=Pe("#term");i.oninput=()=>{let e=Uf(i.value),t=e.split(" ").filter(a=>!["\u0443\u043B\u0438\u0446\u0430","\u0443\u043B","\u0434\u043E\u043C","\u0434"].includes(a)),n=e?En.filter(a=>t.every(o=>Uf(a.title+" "+a.where+" "+a.place+" "+a.text+" "+a.y).includes(o))):["razin","india","bees","film"].map(ui),r=[],s=new Set;if(e.length>1)for(let[a,o,f,l]of Kg)!s.has(a)&&t.every(c=>/^\d+$/.test(c)?l.split(" ").includes(c):l.includes(c))&&(r.push([a,o,f]),s.add(a));r.sort((a,o)=>a[0].length-o[0].length),fi("#results",(n.length?"<h3>"+(e?"\u0418\u0441\u0442\u043E\u0440\u0438\u0438":"\u041F\u043E\u043F\u0443\u043B\u044F\u0440\u043D\u044B\u0435 \u0438\u0441\u0442\u043E\u0440\u0438\u0438")+"</h3>"+n.slice(0,6).map(Qu).join(""):"")+(r.length?"<h3>\u041D\u0430 \u0441\u043E\u0432\u0440\u0435\u043C\u0435\u043D\u043D\u043E\u0439 \u043A\u0430\u0440\u0442\u0435</h3>"+r.slice(0,30).map(([a,o,f])=>'<button class="item" data-label="'+xs(a)+'" data-pos="'+o+","+f+'">'+ft("MapPin")+xs(a)+"</button>").join(""):"")+(!r.length&&!n.length?"<p>\u0421\u043E\u0432\u043F\u0430\u0434\u0435\u043D\u0438\u0439 \u043D\u0435\u0442. \u041C\u043E\u0436\u043D\u043E \u043F\u0440\u043E\u0432\u0435\u0440\u0438\u0442\u044C \u0441\u0442\u0430\u0440\u043E\u0435 \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u0432 \u043A\u043D\u0438\u0433\u0430\u0445.</p>":"")+'<button class="cta" data-lib="">\u041F\u043E\u0438\u0441\u043A \u0432 \u0430\u0440\u0445\u0438\u0432\u0435 '+ft("ArrowRight",16)+"</button>")},i.oninput(),i.focus()}Pe("#search").onclick=td;Pe("#help").onclick=Pe("#accuracy").onclick=()=>{if(di==="help"){Yn();return}Mo("help",ft("CircleHelp")+" \u041E \u043F\u0440\u043E\u0435\u043A\u0442\u0435",'<h2>\u041A\u0430\u043A \u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u0433\u043E\u0440\u043E\u0434</h2><h3>\u041E\u0434\u0438\u043D \u0440\u0430\u043A\u0443\u0440\u0441, \u0440\u0430\u0437\u043D\u044B\u0435 \u0433\u043E\u0434\u044B</h3><p>\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0433\u043E\u0434 \u043D\u0430 \u0448\u043A\u0430\u043B\u0435. \u041A\u043D\u043E\u043F\u043A\u0430 \u0441\u0440\u0430\u0432\u043D\u0435\u043D\u0438\u044F \u043F\u0435\u0440\u0435\u043A\u043B\u044E\u0447\u0430\u0435\u0442 \u043C\u0435\u0436\u0434\u0443 \u043F\u0440\u043E\u0448\u043B\u044B\u043C \u0438 \u0441\u0435\u0433\u043E\u0434\u043D\u044F\u0448\u043D\u0438\u043C \u0432\u0438\u0434\u043E\u043C. \u0422\u0440\u0435\u0443\u0433\u043E\u043B\u044C\u043D\u0438\u043A \u0437\u0430\u043F\u0443\u0441\u043A\u0430\u0435\u0442 \u0441\u043C\u0435\u043D\u0443 \u044D\u043F\u043E\u0445 \u0441 \u043F\u0430\u0443\u0437\u043E\u0439 \u0432 \u043D\u0435\u0441\u043A\u043E\u043B\u044C\u043A\u043E \u0441\u0435\u043A\u0443\u043D\u0434. \u0420\u0430\u0441\u0441\u0442\u043E\u044F\u043D\u0438\u044F \u043C\u0435\u0436\u0434\u0443 \u0434\u0430\u0442\u0430\u043C\u0438 \u0443\u0441\u043B\u043E\u0432\u043D\u044B.</p><h3>\u0418\u0441\u0442\u043E\u0440\u0438\u0438</h3><p>\u041E\u0442\u043A\u0440\u043E\u0439\u0442\u0435 \u043C\u0435\u0442\u043A\u0443 \u0438\u043B\u0438 \u0441\u043F\u0438\u0441\u043E\u043A \u0438\u0441\u0442\u043E\u0440\u0438\u0439. \u041F\u0435\u0440\u0435\u043A\u043B\u044E\u0447\u0430\u0439\u0442\u0435\u0441\u044C \u043C\u0435\u0436\u0434\u0443 \u0434\u0430\u0442\u0430\u043C\u0438 \u043E\u0434\u043D\u043E\u0433\u043E \u043C\u0435\u0441\u0442\u0430 \u0438\u043B\u0438 \u0441\u043B\u0435\u0434\u0443\u0439\u0442\u0435 \u043F\u043E \u043F\u043E\u0440\u044F\u0434\u043A\u0443. \u0412\u043D\u0438\u0437\u0443 \u043A\u0430\u0436\u0434\u043E\u0439 \u0438\u0441\u0442\u043E\u0440\u0438\u0438 \u0435\u0441\u0442\u044C \u0438\u0441\u0442\u043E\u0447\u043D\u0438\u043A\u0438. \u0414\u043B\u044F \u0447\u0430\u0441\u0442\u0438 \u0441\u043D\u0438\u043C\u043A\u043E\u0432 \u0438 \u0441\u043E\u0431\u044B\u0442\u0438\u0439 \u0438\u0437\u0432\u0435\u0441\u0442\u0435\u043D \u0442\u043E\u043B\u044C\u043A\u043E \u0440\u0430\u0439\u043E\u043D, \u044D\u0442\u043E \u0443\u043A\u0430\u0437\u0430\u043D\u043E \u0432 \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0435.</p><button class="cta" data-lib="\u0424\u043E\u0442\u043E\u0433\u0440\u0430\u0444\u0438\u0438">\u0421\u0442\u0430\u0440\u044B\u0435 \u0444\u043E\u0442\u043E\u0433\u0440\u0430\u0444\u0438\u0438 '+ft("ArrowRight",16)+"</button><h3>\u041D\u0430\u0432\u0438\u0433\u0430\u0446\u0438\u044F</h3><p>"+(vs?"\u041E\u0442\u043A\u0440\u044B\u0442\u0430 \u043F\u043B\u043E\u0441\u043A\u0430\u044F \u0441\u0445\u0435\u043C\u0430, \u0442\u0430\u043A \u043A\u0430\u043A WebGL 2 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D. ":"")+'\u041F\u043E\u0442\u044F\u043D\u0438\u0442\u0435 \u043C\u044B\u0448\u044C\u044E \u0434\u043B\u044F \u043F\u043E\u0432\u043E\u0440\u043E\u0442\u0430, \u0437\u0430\u0436\u043C\u0438\u0442\u0435 Shift \u0434\u043B\u044F \u043F\u0435\u0440\u0435\u043C\u0435\u0449\u0435\u043D\u0438\u044F. \u0412 \u0440\u0435\u0436\u0438\u043C\u0435 \xAB\u041A\u0430\u0440\u0442\u0430\xBB \u043F\u0440\u043E\u0441\u0442\u043E \u0442\u044F\u043D\u0438\u0442\u0435 \u0437\u0430 \u043F\u043B\u0430\u043D. \u041F\u0440\u0438\u0431\u043B\u0438\u0436\u0430\u0439\u0442\u0435 \u043A\u043E\u043B\u0451\u0441\u0438\u043A\u043E\u043C \u0438\u043B\u0438 \u0434\u0432\u0443\u043C\u044F \u043F\u0430\u043B\u044C\u0446\u0430\u043C\u0438. \u0414\u043B\u044F \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u044F \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0439\u0442\u0435 \u0441\u0442\u0440\u0435\u043B\u043A\u0438 \u0438\u043B\u0438 WASD. \u0412 \u0440\u0435\u0436\u0438\u043C\u0435 \xAB\u041F\u0435\u0448\u043A\u043E\u043C\xBB \u043C\u043E\u0436\u043D\u043E \u043F\u0440\u043E\u0445\u043E\u0434\u0438\u0442\u044C \u0441\u043A\u0432\u043E\u0437\u044C \u0437\u0434\u0430\u043D\u0438\u044F. \u041A\u043D\u043E\u043F\u043A\u0430 \u0441 \u043F\u0440\u0438\u0446\u0435\u043B\u043E\u043C \u0432\u0435\u0440\u043D\u0451\u0442 \u043A \u043A\u0440\u0435\u043C\u043B\u044E.</p><h3>\u0422\u043E\u0447\u043D\u043E\u0441\u0442\u044C \u0440\u0435\u043A\u043E\u043D\u0441\u0442\u0440\u0443\u043A\u0446\u0438\u0438</h3><p>\u042D\u0442\u043E \u0438\u043B\u043B\u044E\u0441\u0442\u0440\u0430\u0446\u0438\u044F \u0440\u0430\u0437\u0432\u0438\u0442\u0438\u044F \u0438\u0441\u0442\u043E\u0440\u0438\u0447\u0435\u0441\u043A\u043E\u0433\u043E \u0446\u0435\u043D\u0442\u0440\u0430. \u0421\u043E\u0432\u0440\u0435\u043C\u0435\u043D\u043D\u044B\u0435 \u043A\u043E\u043D\u0442\u0443\u0440\u044B \u0434\u043E\u043C\u043E\u0432 \u0438 \u0443\u043B\u0438\u0446\u044B \u0432\u0437\u044F\u0442\u044B \u0438\u0437 OpenStreetMap. \u0420\u0430\u0437\u043C\u0435\u0440\u044B, \u043E\u0431\u043B\u0438\u043A \u043F\u043E\u0441\u0442\u0440\u043E\u0435\u043A, \u0440\u0430\u0441\u0442\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0441\u0442\u044C, \u043B\u0438\u043D\u0438\u0438 \u0431\u0435\u0440\u0435\u0433\u043E\u0432 \u0438 \u0433\u0440\u0430\u043D\u0438\u0446\u044B \u0437\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 \u0432 \u043F\u0440\u043E\u0448\u043B\u043E\u043C \u043F\u043E\u043A\u0430\u0437\u0430\u043D\u044B \u0443\u0441\u043B\u043E\u0432\u043D\u043E. \u0424\u043E\u0440\u043C\u0430 \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u044B\u0445 \u0437\u0434\u0430\u043D\u0438\u0439 \u0438 \u0434\u0430\u0442\u0430 \u043F\u043E\u044F\u0432\u043B\u0435\u043D\u0438\u044F \u043A\u0430\u0436\u0434\u043E\u0433\u043E \u0434\u043E\u043C\u0430 \u043D\u0435 \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D\u044B. \u0421\u0432\u0435\u0440\u044F\u0439\u0442\u0435 \u0438\u0437\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u0438\u0435 \u0441 \u043F\u043B\u0430\u043D\u0430\u043C\u0438 \u0432 \u0430\u0440\u0445\u0438\u0432\u0435.</p><button class="cta" data-lib="\u041A\u0430\u0440\u0442\u044B">\u041F\u043B\u0430\u043D\u044B \u0433\u043E\u0440\u043E\u0434\u0430 '+ft("ArrowRight",16)+'</button><p class="minor">\u0414\u0430\u043D\u043D\u044B\u0435 \xA9 <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">\u0443\u0447\u0430\u0441\u0442\u043D\u0438\u043A\u0438 OpenStreetMap</a>, ODbL. \u0412\u044B\u0433\u0440\u0443\u0437\u043A\u0430 <a href="https://download.geofabrik.de/russia/south-fed-district/" target="_blank" rel="noopener">Geofabrik</a>. <a href="#" id="geo-save">\u0421\u043A\u0430\u0447\u0430\u0442\u044C \u043F\u0440\u043E\u0438\u0437\u0432\u043E\u0434\u043D\u0443\u044E \u0431\u0430\u0437\u0443</a>. \u0413\u0440\u0430\u0444\u0438\u043A\u0430 Three.js, Earcut \u0438 Lucide. \u0428\u0440\u0438\u0444\u0442\u044B Lora \u0438 Manrope.</p>')};Nt.onpointerdown=i=>{gs()&&!Fi.hidden&&di!=="story"&&Yn(),qn(),Qt=null,Nt.setPointerCapture(i.pointerId),Hn.set(i.pointerId,[i.clientX,i.clientY]),Ju=i.shiftKey||i.button!==0};Nt.onpointermove=i=>{let e=Hn.get(i.pointerId);if(!e)return;let t=i.clientX-e[0],n=i.clientY-e[1];if(Hn.set(i.pointerId,[i.clientX,i.clientY]),Hn.size>1){let[r,s]=[...Hn].find(([f])=>f!==i.pointerId)[1],a=Math.hypot(r-e[0],s-e[1]),o=Math.hypot(r-i.clientX,s-i.clientY);a>5&&o>5&&!ce.walk&&ys(a/o)}if(Ju||ce.map||Hn.size>1){let r=(ce.walk?26:ce.d)*.9/innerHeight/Hn.size,s=n/Math.max(.4,Math.sin(ce.angle));ce.x-=(t*Math.cos(ce.yaw)+s*Math.sin(ce.yaw))*r,ce.z-=(-t*Math.sin(ce.yaw)+s*Math.cos(ce.yaw))*r}else ce.yaw+=t*(ce.walk?.005:-.005),ce.angle=ci(ce.angle+n*(ce.walk?-.004:.004),ce.walk?-1.15:.048,1.42);ln()};Nt.onpointerup=Nt.onlostpointercapture=Nt.onpointercancel=i=>Hn.delete(i.pointerId);Nt.oncontextmenu=i=>i.preventDefault();Nt.addEventListener("wheel",i=>{i.preventDefault(),ys(Math.exp(ci(i.deltaY*.00125,-.48,.48)))},{passive:!1});Nt.ondblclick=()=>ys(.67);for(let i of gr("[data-dir]"))i.onpointerdown=e=>{Qt=null,i.setPointerCapture(e.pointerId),xr=+i.dataset.dir,ln()},i.onpointerup=i.onpointercancel=i.onlostpointercapture=()=>xr=0;window.addEventListener("keydown",i=>{if(i.key==="Escape"){Pe("#library").hidden?Yn():Pe("#library").hidden=!0;return}if(!(i.target.tagName==="INPUT"||!Pe("#library").hidden)){if(i.code==="Slash"){i.preventDefault(),td();return}["KeyW","KeyS","KeyA","KeyD","ArrowUp","ArrowDown","ArrowRight","ArrowLeft"].includes(i.code)&&(i.preventDefault(),Qt=null,_s.add(i.code),ln())}});window.addEventListener("keyup",i=>_s.delete(i.code));window.onblur=()=>{xr=0,_s.clear(),Hn.clear()};window.addEventListener("resize",()=>{Ui.resize(),ln()});$u();Nf(2026);vs&&yo("WebGL 2 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D. \u041E\u0442\u043A\u0440\u044B\u0442\u0430 \u043F\u043B\u043E\u0441\u043A\u0430\u044F \u043A\u0430\u0440\u0442\u0430.",5100);var mr=decodeURIComponent(location.hash.slice(1));ui(mr)?_r(ui(mr)):$t.some(i=>i[0]===+mr)||En.some(i=>i.y===+mr)?Xn(+mr):mr==="stories"&&Ss();window.addEventListener("hashchange",()=>{let i=decodeURIComponent(location.hash.slice(1));ui(i)?_r(ui(i)):i==="stories"?Ss():$t.some(e=>e[0]===+i)||En.some(e=>e.y===+i)?Xn(+i):Xn(2026)});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

lucide/dist/esm/icons/arrow-down.mjs:
lucide/dist/esm/icons/arrow-left.mjs:
lucide/dist/esm/icons/arrow-right.mjs:
lucide/dist/esm/icons/arrow-up.mjs:
lucide/dist/esm/icons/book-open.mjs:
lucide/dist/esm/icons/camera.mjs:
lucide/dist/esm/icons/castle.mjs:
lucide/dist/esm/icons/chevron-left.mjs:
lucide/dist/esm/icons/chevron-right.mjs:
lucide/dist/esm/icons/church.mjs:
lucide/dist/esm/icons/circle-question-mark.mjs:
lucide/dist/esm/icons/clock-3.mjs:
lucide/dist/esm/icons/feather.mjs:
lucide/dist/esm/icons/film.mjs:
lucide/dist/esm/icons/footprints.mjs:
lucide/dist/esm/icons/gallery-horizontal-end.mjs:
lucide/dist/esm/icons/landmark.mjs:
lucide/dist/esm/icons/layers-2.mjs:
lucide/dist/esm/icons/library.mjs:
lucide/dist/esm/icons/locate-fixed.mjs:
lucide/dist/esm/icons/map-pin.mjs:
lucide/dist/esm/icons/map.mjs:
lucide/dist/esm/icons/minus.mjs:
lucide/dist/esm/icons/moon.mjs:
lucide/dist/esm/icons/pause.mjs:
lucide/dist/esm/icons/play.mjs:
lucide/dist/esm/icons/plus.mjs:
lucide/dist/esm/icons/scroll-text.mjs:
lucide/dist/esm/icons/search.mjs:
lucide/dist/esm/icons/send.mjs:
lucide/dist/esm/icons/ship.mjs:
lucide/dist/esm/icons/sun.mjs:
lucide/dist/esm/icons/tram-front.mjs:
lucide/dist/esm/icons/x.mjs:
lucide/dist/esm/lucide.mjs:
  (**
   * @license lucide v1.96.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)
*/
