(()=>{var ed=0,kf=1,td=2;var ja=1,nd=2,ai=3,Si=0,Vt=1,en=2,Ei=0,hr=1,Vf=2,Hf=3,Gf=4,id=5,Wi=100,rd=101,ad=102,sd=103,od=104,ld=200,fd=201,cd=202,ud=203,to=204,no=205,dd=206,hd=207,pd=208,md=209,xd=210,gd=211,_d=212,vd=213,yd=214,Ro=0,na=1,Po=2,pr=3,Io=4,Lo=5,Do=6,Uo=7,Fo=0,Md=1,Sd=2,Ci=0,bd=1,wd=2,Td=3,Ad=4,Ed=5,Cd=6,Rd=7;var Wf=300,yr=301,Mr=302,No=303,Bo=304,Qa=306,io=1e3,Gi=1001,ro=1002,mn=1003,Pd=1004;var es=1005;var Hn=1006,Oo=1007;var Ki=1008;var Wn=1009,qf=1010,Xf=1011,ia=1012,zo=1013,$i=1014,qn=1015,ra=1016,ko=1017,Vo=1018,aa=1020,Yf=35902,Zf=35899,Jf=1021,Kf=1022,Un=1023,$r=1026,sa=1027,Ho=1028,Go=1029,$f=1030,Wo=1031;var qo=1033,ts=33776,ns=33777,is=33778,rs=33779,Xo=35840,Yo=35841,Zo=35842,Jo=35843,Ko=36196,$o=37492,jo=37496,Qo=37808,el=37809,tl=37810,nl=37811,il=37812,rl=37813,al=37814,sl=37815,ol=37816,ll=37817,fl=37818,cl=37819,ul=37820,dl=37821,hl=36492,pl=36494,ml=36495,xl=36283,gl=36284,_l=36285,vl=36286;var Pa=2300,ao=2301,eo=2302,Lf=2400,Df=2401,Uf=2402;var Id=3200,Ld=3201;var jf=0,Dd=1,Ri="",Zt="srgb",mr="srgb-linear",Ia="linear",ct="srgb";var dr=7680;var Ff=519,Ud=512,Fd=513,Nd=514,Qf=515,Bd=516,Od=517,zd=518,kd=519,Nf=35044,ec=35048;var tc="300 es",Vn=2e3,La=2001;var bi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let a=r.indexOf(t);a!==-1&&r.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let a=0,s=r.length;a<s;a++)r[a].call(this,e);e.target=null}}},$t=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var of=Math.PI/180,so=180/Math.PI;function as(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return($t[n&255]+$t[n>>8&255]+$t[n>>16&255]+$t[n>>24&255]+"-"+$t[e&255]+$t[e>>8&255]+"-"+$t[e>>16&15|64]+$t[e>>24&255]+"-"+$t[t&63|128]+$t[t>>8&255]+"-"+$t[t>>16&255]+$t[t>>24&255]+$t[i&255]+$t[i>>8&255]+$t[i>>16&255]+$t[i>>24&255]).toLowerCase()}function et(n,e,t){return Math.max(e,Math.min(t,n))}function Sp(n,e){return(n%e+e)%e}function lf(n,e,t){return(1-t)*n+t*e}function Sa(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function hn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Ze=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),a=this.x-e.x,s=this.y-e.y;return this.x=a*i-s*r+e.x,this.y=a*r+s*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Gn=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,a,s,o){let f=i[r+0],l=i[r+1],c=i[r+2],u=i[r+3],d=a[s+0],p=a[s+1],x=a[s+2],g=a[s+3];if(o===0){e[t+0]=f,e[t+1]=l,e[t+2]=c,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=p,e[t+2]=x,e[t+3]=g;return}if(u!==g||f!==d||l!==p||c!==x){let m=1-o,h=f*d+l*p+c*x+u*g,S=h>=0?1:-1,b=1-h*h;if(b>Number.EPSILON){let R=Math.sqrt(b),C=Math.atan2(R,h*S);m=Math.sin(m*C)/R,o=Math.sin(o*C)/R}let y=o*S;if(f=f*m+d*y,l=l*m+p*y,c=c*m+x*y,u=u*m+g*y,m===1-o){let R=1/Math.sqrt(f*f+l*l+c*c+u*u);f*=R,l*=R,c*=R,u*=R}}e[t]=f,e[t+1]=l,e[t+2]=c,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,r,a,s){let o=i[r],f=i[r+1],l=i[r+2],c=i[r+3],u=a[s],d=a[s+1],p=a[s+2],x=a[s+3];return e[t]=o*x+c*u+f*p-l*d,e[t+1]=f*x+c*d+l*u-o*p,e[t+2]=l*x+c*p+o*d-f*u,e[t+3]=c*x-o*u-f*d-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,a=e._z,s=e._order,o=Math.cos,f=Math.sin,l=o(i/2),c=o(r/2),u=o(a/2),d=f(i/2),p=f(r/2),x=f(a/2);switch(s){case"XYZ":this._x=d*c*u+l*p*x,this._y=l*p*u-d*c*x,this._z=l*c*x+d*p*u,this._w=l*c*u-d*p*x;break;case"YXZ":this._x=d*c*u+l*p*x,this._y=l*p*u-d*c*x,this._z=l*c*x-d*p*u,this._w=l*c*u+d*p*x;break;case"ZXY":this._x=d*c*u-l*p*x,this._y=l*p*u+d*c*x,this._z=l*c*x+d*p*u,this._w=l*c*u-d*p*x;break;case"ZYX":this._x=d*c*u-l*p*x,this._y=l*p*u+d*c*x,this._z=l*c*x-d*p*u,this._w=l*c*u+d*p*x;break;case"YZX":this._x=d*c*u+l*p*x,this._y=l*p*u+d*c*x,this._z=l*c*x-d*p*u,this._w=l*c*u-d*p*x;break;case"XZY":this._x=d*c*u-l*p*x,this._y=l*p*u-d*c*x,this._z=l*c*x+d*p*u,this._w=l*c*u+d*p*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],a=t[8],s=t[1],o=t[5],f=t[9],l=t[2],c=t[6],u=t[10],d=i+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(c-f)*p,this._y=(a-l)*p,this._z=(s-r)*p}else if(i>o&&i>u){let p=2*Math.sqrt(1+i-o-u);this._w=(c-f)/p,this._x=.25*p,this._y=(r+s)/p,this._z=(a+l)/p}else if(o>u){let p=2*Math.sqrt(1+o-i-u);this._w=(a-l)/p,this._x=(r+s)/p,this._y=.25*p,this._z=(f+c)/p}else{let p=2*Math.sqrt(1+u-i-o);this._w=(s-r)/p,this._x=(a+l)/p,this._y=(f+c)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,a=e._z,s=e._w,o=t._x,f=t._y,l=t._z,c=t._w;return this._x=i*c+s*o+r*l-a*f,this._y=r*c+s*f+a*o-i*l,this._z=a*c+s*l+i*f-r*o,this._w=s*c-i*o-r*f-a*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,a=this._z,s=this._w,o=s*e._w+i*e._x+r*e._y+a*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=s,this._x=i,this._y=r,this._z=a,this;let f=1-o*o;if(f<=Number.EPSILON){let p=1-t;return this._w=p*s+t*this._w,this._x=p*i+t*this._x,this._y=p*r+t*this._y,this._z=p*a+t*this._z,this.normalize(),this}let l=Math.sqrt(f),c=Math.atan2(l,o),u=Math.sin((1-t)*c)/l,d=Math.sin(t*c)/l;return this._w=s*u+this._w*d,this._x=i*u+this._x*d,this._y=r*u+this._y*d,this._z=a*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Lu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Lu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*r,this.y=a[1]*t+a[4]*i+a[7]*r,this.z=a[2]*t+a[5]*i+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=e.elements,s=1/(a[3]*t+a[7]*i+a[11]*r+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*r+a[12])*s,this.y=(a[1]*t+a[5]*i+a[9]*r+a[13])*s,this.z=(a[2]*t+a[6]*i+a[10]*r+a[14])*s,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,a=e.x,s=e.y,o=e.z,f=e.w,l=2*(s*r-o*i),c=2*(o*t-a*r),u=2*(a*i-s*t);return this.x=t+f*l+s*u-o*c,this.y=i+f*c+o*l-a*u,this.z=r+f*u+a*c-s*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r,this.y=a[1]*t+a[5]*i+a[9]*r,this.z=a[2]*t+a[6]*i+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,a=e.z,s=t.x,o=t.y,f=t.z;return this.x=r*f-a*o,this.y=a*s-i*f,this.z=i*o-r*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ff.copy(this).projectOnVector(e),this.sub(ff)}reflect(e){return this.sub(ff.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ff=new U,Lu=new Gn,Ge=class n{constructor(e,t,i,r,a,s,o,f,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,o,f,l)}set(e,t,i,r,a,s,o,f,l){let c=this.elements;return c[0]=e,c[1]=r,c[2]=o,c[3]=t,c[4]=a,c[5]=f,c[6]=i,c[7]=s,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,s=i[0],o=i[3],f=i[6],l=i[1],c=i[4],u=i[7],d=i[2],p=i[5],x=i[8],g=r[0],m=r[3],h=r[6],S=r[1],b=r[4],y=r[7],R=r[2],C=r[5],T=r[8];return a[0]=s*g+o*S+f*R,a[3]=s*m+o*b+f*C,a[6]=s*h+o*y+f*T,a[1]=l*g+c*S+u*R,a[4]=l*m+c*b+u*C,a[7]=l*h+c*y+u*T,a[2]=d*g+p*S+x*R,a[5]=d*m+p*b+x*C,a[8]=d*h+p*y+x*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],f=e[6],l=e[7],c=e[8];return t*s*c-t*o*l-i*a*c+i*o*f+r*a*l-r*s*f}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],f=e[6],l=e[7],c=e[8],u=c*s-o*l,d=o*f-c*a,p=l*a-s*f,x=t*u+i*d+r*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/x;return e[0]=u*g,e[1]=(r*l-c*i)*g,e[2]=(o*i-r*s)*g,e[3]=d*g,e[4]=(c*t-r*f)*g,e[5]=(r*a-o*t)*g,e[6]=p*g,e[7]=(i*f-l*t)*g,e[8]=(s*t-i*a)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,a,s,o){let f=Math.cos(a),l=Math.sin(a);return this.set(i*f,i*l,-i*(f*s+l*o)+s+e,-r*l,r*f,-r*(-l*s+f*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(cf.makeScale(e,t)),this}rotate(e){return this.premultiply(cf.makeRotation(-e)),this}translate(e,t){return this.premultiply(cf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},cf=new Ge;function nc(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Da(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Vd(){let n=Da("canvas");return n.style.display="block",n}var Du={};function jr(n){n in Du||(Du[n]=!0,console.warn(n))}function Hd(n,e,t){return new Promise(function(i,r){function a(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:i()}}setTimeout(a,t)})}var Uu=new Ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fu=new Ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function bp(){let n={enabled:!0,workingColorSpace:mr,spaces:{},convert:function(r,a,s){return this.enabled===!1||a===s||!a||!s||(this.spaces[a].transfer===ct&&(r.r=Mi(r.r),r.g=Mi(r.g),r.b=Mi(r.b)),this.spaces[a].primaries!==this.spaces[s].primaries&&(r.applyMatrix3(this.spaces[a].toXYZ),r.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===ct&&(r.r=Kr(r.r),r.g=Kr(r.g),r.b=Kr(r.b))),r},workingToColorSpace:function(r,a){return this.convert(r,this.workingColorSpace,a)},colorSpaceToWorking:function(r,a){return this.convert(r,a,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ri?Ia:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,a=this.workingColorSpace){return r.fromArray(this.spaces[a].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,a,s){return r.copy(this.spaces[a].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,a){return jr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,a)},toWorkingColorSpace:function(r,a){return jr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,a)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[mr]:{primaries:e,whitePoint:i,transfer:Ia,toXYZ:Uu,fromXYZ:Fu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Zt},outputColorSpaceConfig:{drawingBufferColorSpace:Zt}},[Zt]:{primaries:e,whitePoint:i,transfer:ct,toXYZ:Uu,fromXYZ:Fu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Zt}}}),n}var it=bp();function Mi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Kr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Br,oo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Br===void 0&&(Br=Da("canvas")),Br.width=e.width,Br.height=e.height;let r=Br.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Br}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Da("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let s=0;s<a.length;s++)a[s]=Mi(a[s]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Mi(t[i]/255)*255):t[i]=Mi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},wp=0,Qr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:wp++}),this.uuid=as(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let s=0,o=r.length;s<o;s++)r[s].isDataTexture?a.push(uf(r[s].image)):a.push(uf(r[s]))}else a=uf(r);i.url=a}return t||(e.images[this.uuid]=i),i}};function uf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?oo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Tp=0,df=new U,ln=class n extends bi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Gi,r=Gi,a=Hn,s=Ki,o=Un,f=Wn,l=n.DEFAULT_ANISOTROPY,c=Ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Tp++}),this.uuid=as(),this.name="",this.source=new Qr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=a,this.minFilter=s,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=f,this.offset=new Ze(0,0),this.repeat=new Ze(1,1),this.center=new Ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ge,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(df).x}get height(){return this.source.getSize(df).y}get depth(){return this.source.getSize(df).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Wf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case io:e.x=e.x-Math.floor(e.x);break;case Gi:e.x=e.x<0?0:1;break;case ro:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case io:e.y=e.y-Math.floor(e.y);break;case Gi:e.y=e.y<0?0:1;break;case ro:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ln.DEFAULT_IMAGE=null;ln.DEFAULT_MAPPING=Wf;ln.DEFAULT_ANISOTROPY=1;var ft=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=this.w,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r+s[12]*a,this.y=s[1]*t+s[5]*i+s[9]*r+s[13]*a,this.z=s[2]*t+s[6]*i+s[10]*r+s[14]*a,this.w=s[3]*t+s[7]*i+s[11]*r+s[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,a,f=e.elements,l=f[0],c=f[4],u=f[8],d=f[1],p=f[5],x=f[9],g=f[2],m=f[6],h=f[10];if(Math.abs(c-d)<.01&&Math.abs(u-g)<.01&&Math.abs(x-m)<.01){if(Math.abs(c+d)<.1&&Math.abs(u+g)<.1&&Math.abs(x+m)<.1&&Math.abs(l+p+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(l+1)/2,y=(p+1)/2,R=(h+1)/2,C=(c+d)/4,T=(u+g)/4,I=(x+m)/4;return b>y&&b>R?b<.01?(i=0,r=.707106781,a=.707106781):(i=Math.sqrt(b),r=C/i,a=T/i):y>R?y<.01?(i=.707106781,r=0,a=.707106781):(r=Math.sqrt(y),i=C/r,a=I/r):R<.01?(i=.707106781,r=.707106781,a=0):(a=Math.sqrt(R),i=T/a,r=I/a),this.set(i,r,a,t),this}let S=Math.sqrt((m-x)*(m-x)+(u-g)*(u-g)+(d-c)*(d-c));return Math.abs(S)<.001&&(S=1),this.x=(m-x)/S,this.y=(u-g)/S,this.z=(d-c)/S,this.w=Math.acos((l+p+h-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this.w=et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this.w=et(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},lo=class extends bi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Hn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new ft(0,0,e,t),this.scissorTest=!1,this.viewport=new ft(0,0,e,t);let r={width:e,height:t,depth:i.depth},a=new ln(r);this.textures=[];let s=i.count;for(let o=0;o<s;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:Hn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Qr(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Dn=class extends lo{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Ua=class extends ln{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=mn,this.minFilter=mn,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var fo=class extends ln{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=mn,this.minFilter=mn,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Qn=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(On.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(On.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=On.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let s=0,o=a.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,On):On.fromBufferAttribute(a,s),On.applyMatrix4(e.matrixWorld),this.expandByPoint(On);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Fs.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Fs.copy(i.boundingBox)),Fs.applyMatrix4(e.matrixWorld),this.union(Fs)}let r=e.children;for(let a=0,s=r.length;a<s;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,On),On.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ba),Ns.subVectors(this.max,ba),Or.subVectors(e.a,ba),zr.subVectors(e.b,ba),kr.subVectors(e.c,ba),Ni.subVectors(zr,Or),Bi.subVectors(kr,zr),lr.subVectors(Or,kr);let t=[0,-Ni.z,Ni.y,0,-Bi.z,Bi.y,0,-lr.z,lr.y,Ni.z,0,-Ni.x,Bi.z,0,-Bi.x,lr.z,0,-lr.x,-Ni.y,Ni.x,0,-Bi.y,Bi.x,0,-lr.y,lr.x,0];return!hf(t,Or,zr,kr,Ns)||(t=[1,0,0,0,1,0,0,0,1],!hf(t,Or,zr,kr,Ns))?!1:(Bs.crossVectors(Ni,Bi),t=[Bs.x,Bs.y,Bs.z],hf(t,Or,zr,kr,Ns))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,On).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(On).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(xi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},xi=[new U,new U,new U,new U,new U,new U,new U,new U],On=new U,Fs=new Qn,Or=new U,zr=new U,kr=new U,Ni=new U,Bi=new U,lr=new U,ba=new U,Ns=new U,Bs=new U,fr=new U;function hf(n,e,t,i,r){for(let a=0,s=n.length-3;a<=s;a+=3){fr.fromArray(n,a);let o=r.x*Math.abs(fr.x)+r.y*Math.abs(fr.y)+r.z*Math.abs(fr.z),f=e.dot(fr),l=t.dot(fr),c=i.dot(fr);if(Math.max(-Math.max(f,l,c),Math.min(f,l,c))>o)return!1}return!0}var Ap=new Qn,wa=new U,pf=new U,ei=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Ap.setFromPoints(e).getCenter(i);let r=0;for(let a=0,s=e.length;a<s;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;wa.subVectors(e,this.center);let t=wa.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(wa,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(pf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(wa.copy(e.center).add(pf)),this.expandByPoint(wa.copy(e.center).sub(pf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},gi=new U,mf=new U,Os=new U,Oi=new U,xf=new U,zs=new U,gf=new U,co=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,gi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=gi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(gi.copy(this.origin).addScaledVector(this.direction,t),gi.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){mf.copy(e).add(t).multiplyScalar(.5),Os.copy(t).sub(e).normalize(),Oi.copy(this.origin).sub(mf);let a=e.distanceTo(t)*.5,s=-this.direction.dot(Os),o=Oi.dot(this.direction),f=-Oi.dot(Os),l=Oi.lengthSq(),c=Math.abs(1-s*s),u,d,p,x;if(c>0)if(u=s*f-o,d=s*o-f,x=a*c,u>=0)if(d>=-x)if(d<=x){let g=1/c;u*=g,d*=g,p=u*(u+s*d+2*o)+d*(s*u+d+2*f)+l}else d=a,u=Math.max(0,-(s*d+o)),p=-u*u+d*(d+2*f)+l;else d=-a,u=Math.max(0,-(s*d+o)),p=-u*u+d*(d+2*f)+l;else d<=-x?(u=Math.max(0,-(-s*a+o)),d=u>0?-a:Math.min(Math.max(-a,-f),a),p=-u*u+d*(d+2*f)+l):d<=x?(u=0,d=Math.min(Math.max(-a,-f),a),p=d*(d+2*f)+l):(u=Math.max(0,-(s*a+o)),d=u>0?a:Math.min(Math.max(-a,-f),a),p=-u*u+d*(d+2*f)+l);else d=s>0?-a:a,u=Math.max(0,-(s*d+o)),p=-u*u+d*(d+2*f)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(mf).addScaledVector(Os,d),p}intersectSphere(e,t){gi.subVectors(e.center,this.origin);let i=gi.dot(this.direction),r=gi.dot(gi)-i*i,a=e.radius*e.radius;if(r>a)return null;let s=Math.sqrt(a-r),o=i-s,f=i+s;return f<0?null:o<0?this.at(f,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,a,s,o,f,l=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,r=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,r=(e.min.x-d.x)*l),c>=0?(a=(e.min.y-d.y)*c,s=(e.max.y-d.y)*c):(a=(e.max.y-d.y)*c,s=(e.min.y-d.y)*c),i>s||a>r||((a>i||isNaN(i))&&(i=a),(s<r||isNaN(r))&&(r=s),u>=0?(o=(e.min.z-d.z)*u,f=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,f=(e.min.z-d.z)*u),i>f||o>r)||((o>i||i!==i)&&(i=o),(f<r||r!==r)&&(r=f),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,gi)!==null}intersectTriangle(e,t,i,r,a){xf.subVectors(t,e),zs.subVectors(i,e),gf.crossVectors(xf,zs);let s=this.direction.dot(gf),o;if(s>0){if(r)return null;o=1}else if(s<0)o=-1,s=-s;else return null;Oi.subVectors(this.origin,e);let f=o*this.direction.dot(zs.crossVectors(Oi,zs));if(f<0)return null;let l=o*this.direction.dot(xf.cross(Oi));if(l<0||f+l>s)return null;let c=-o*Oi.dot(gf);return c<0?null:this.at(c/s,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ot=class n{constructor(e,t,i,r,a,s,o,f,l,c,u,d,p,x,g,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,o,f,l,c,u,d,p,x,g,m)}set(e,t,i,r,a,s,o,f,l,c,u,d,p,x,g,m){let h=this.elements;return h[0]=e,h[4]=t,h[8]=i,h[12]=r,h[1]=a,h[5]=s,h[9]=o,h[13]=f,h[2]=l,h[6]=c,h[10]=u,h[14]=d,h[3]=p,h[7]=x,h[11]=g,h[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/Vr.setFromMatrixColumn(e,0).length(),a=1/Vr.setFromMatrixColumn(e,1).length(),s=1/Vr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*s,t[9]=i[9]*s,t[10]=i[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,a=e.z,s=Math.cos(i),o=Math.sin(i),f=Math.cos(r),l=Math.sin(r),c=Math.cos(a),u=Math.sin(a);if(e.order==="XYZ"){let d=s*c,p=s*u,x=o*c,g=o*u;t[0]=f*c,t[4]=-f*u,t[8]=l,t[1]=p+x*l,t[5]=d-g*l,t[9]=-o*f,t[2]=g-d*l,t[6]=x+p*l,t[10]=s*f}else if(e.order==="YXZ"){let d=f*c,p=f*u,x=l*c,g=l*u;t[0]=d+g*o,t[4]=x*o-p,t[8]=s*l,t[1]=s*u,t[5]=s*c,t[9]=-o,t[2]=p*o-x,t[6]=g+d*o,t[10]=s*f}else if(e.order==="ZXY"){let d=f*c,p=f*u,x=l*c,g=l*u;t[0]=d-g*o,t[4]=-s*u,t[8]=x+p*o,t[1]=p+x*o,t[5]=s*c,t[9]=g-d*o,t[2]=-s*l,t[6]=o,t[10]=s*f}else if(e.order==="ZYX"){let d=s*c,p=s*u,x=o*c,g=o*u;t[0]=f*c,t[4]=x*l-p,t[8]=d*l+g,t[1]=f*u,t[5]=g*l+d,t[9]=p*l-x,t[2]=-l,t[6]=o*f,t[10]=s*f}else if(e.order==="YZX"){let d=s*f,p=s*l,x=o*f,g=o*l;t[0]=f*c,t[4]=g-d*u,t[8]=x*u+p,t[1]=u,t[5]=s*c,t[9]=-o*c,t[2]=-l*c,t[6]=p*u+x,t[10]=d-g*u}else if(e.order==="XZY"){let d=s*f,p=s*l,x=o*f,g=o*l;t[0]=f*c,t[4]=-u,t[8]=l*c,t[1]=d*u+g,t[5]=s*c,t[9]=p*u-x,t[2]=x*u-p,t[6]=o*c,t[10]=g*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ep,e,Cp)}lookAt(e,t,i){let r=this.elements;return yn.subVectors(e,t),yn.lengthSq()===0&&(yn.z=1),yn.normalize(),zi.crossVectors(i,yn),zi.lengthSq()===0&&(Math.abs(i.z)===1?yn.x+=1e-4:yn.z+=1e-4,yn.normalize(),zi.crossVectors(i,yn)),zi.normalize(),ks.crossVectors(yn,zi),r[0]=zi.x,r[4]=ks.x,r[8]=yn.x,r[1]=zi.y,r[5]=ks.y,r[9]=yn.y,r[2]=zi.z,r[6]=ks.z,r[10]=yn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,s=i[0],o=i[4],f=i[8],l=i[12],c=i[1],u=i[5],d=i[9],p=i[13],x=i[2],g=i[6],m=i[10],h=i[14],S=i[3],b=i[7],y=i[11],R=i[15],C=r[0],T=r[4],I=r[8],_=r[12],v=r[1],E=r[5],P=r[9],O=r[13],F=r[2],G=r[6],V=r[10],k=r[14],B=r[3],te=r[7],oe=r[11],ee=r[15];return a[0]=s*C+o*v+f*F+l*B,a[4]=s*T+o*E+f*G+l*te,a[8]=s*I+o*P+f*V+l*oe,a[12]=s*_+o*O+f*k+l*ee,a[1]=c*C+u*v+d*F+p*B,a[5]=c*T+u*E+d*G+p*te,a[9]=c*I+u*P+d*V+p*oe,a[13]=c*_+u*O+d*k+p*ee,a[2]=x*C+g*v+m*F+h*B,a[6]=x*T+g*E+m*G+h*te,a[10]=x*I+g*P+m*V+h*oe,a[14]=x*_+g*O+m*k+h*ee,a[3]=S*C+b*v+y*F+R*B,a[7]=S*T+b*E+y*G+R*te,a[11]=S*I+b*P+y*V+R*oe,a[15]=S*_+b*O+y*k+R*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],a=e[12],s=e[1],o=e[5],f=e[9],l=e[13],c=e[2],u=e[6],d=e[10],p=e[14],x=e[3],g=e[7],m=e[11],h=e[15];return x*(+a*f*u-r*l*u-a*o*d+i*l*d+r*o*p-i*f*p)+g*(+t*f*p-t*l*d+a*s*d-r*s*p+r*l*c-a*f*c)+m*(+t*l*u-t*o*p-a*s*u+i*s*p+a*o*c-i*l*c)+h*(-r*o*c-t*f*u+t*o*d+r*s*u-i*s*d+i*f*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],f=e[6],l=e[7],c=e[8],u=e[9],d=e[10],p=e[11],x=e[12],g=e[13],m=e[14],h=e[15],S=u*m*l-g*d*l+g*f*p-o*m*p-u*f*h+o*d*h,b=x*d*l-c*m*l-x*f*p+s*m*p+c*f*h-s*d*h,y=c*g*l-x*u*l+x*o*p-s*g*p-c*o*h+s*u*h,R=x*u*f-c*g*f-x*o*d+s*g*d+c*o*m-s*u*m,C=t*S+i*b+r*y+a*R;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/C;return e[0]=S*T,e[1]=(g*d*a-u*m*a-g*r*p+i*m*p+u*r*h-i*d*h)*T,e[2]=(o*m*a-g*f*a+g*r*l-i*m*l-o*r*h+i*f*h)*T,e[3]=(u*f*a-o*d*a-u*r*l+i*d*l+o*r*p-i*f*p)*T,e[4]=b*T,e[5]=(c*m*a-x*d*a+x*r*p-t*m*p-c*r*h+t*d*h)*T,e[6]=(x*f*a-s*m*a-x*r*l+t*m*l+s*r*h-t*f*h)*T,e[7]=(s*d*a-c*f*a+c*r*l-t*d*l-s*r*p+t*f*p)*T,e[8]=y*T,e[9]=(x*u*a-c*g*a-x*i*p+t*g*p+c*i*h-t*u*h)*T,e[10]=(s*g*a-x*o*a+x*i*l-t*g*l-s*i*h+t*o*h)*T,e[11]=(c*o*a-s*u*a-c*i*l+t*u*l+s*i*p-t*o*p)*T,e[12]=R*T,e[13]=(c*g*r-x*u*r+x*i*d-t*g*d-c*i*m+t*u*m)*T,e[14]=(x*o*r-s*g*r-x*i*f+t*g*f+s*i*m-t*o*m)*T,e[15]=(s*u*r-c*o*r+c*i*f-t*u*f-s*i*d+t*o*d)*T,this}scale(e){let t=this.elements,i=e.x,r=e.y,a=e.z;return t[0]*=i,t[4]*=r,t[8]*=a,t[1]*=i,t[5]*=r,t[9]*=a,t[2]*=i,t[6]*=r,t[10]*=a,t[3]*=i,t[7]*=r,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),a=1-i,s=e.x,o=e.y,f=e.z,l=a*s,c=a*o;return this.set(l*s+i,l*o-r*f,l*f+r*o,0,l*o+r*f,c*o+i,c*f-r*s,0,l*f-r*o,c*f+r*s,a*f*f+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,a,s){return this.set(1,i,a,0,e,1,s,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,a=t._x,s=t._y,o=t._z,f=t._w,l=a+a,c=s+s,u=o+o,d=a*l,p=a*c,x=a*u,g=s*c,m=s*u,h=o*u,S=f*l,b=f*c,y=f*u,R=i.x,C=i.y,T=i.z;return r[0]=(1-(g+h))*R,r[1]=(p+y)*R,r[2]=(x-b)*R,r[3]=0,r[4]=(p-y)*C,r[5]=(1-(d+h))*C,r[6]=(m+S)*C,r[7]=0,r[8]=(x+b)*T,r[9]=(m-S)*T,r[10]=(1-(d+g))*T,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,a=Vr.set(r[0],r[1],r[2]).length(),s=Vr.set(r[4],r[5],r[6]).length(),o=Vr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(a=-a),e.x=r[12],e.y=r[13],e.z=r[14],zn.copy(this);let l=1/a,c=1/s,u=1/o;return zn.elements[0]*=l,zn.elements[1]*=l,zn.elements[2]*=l,zn.elements[4]*=c,zn.elements[5]*=c,zn.elements[6]*=c,zn.elements[8]*=u,zn.elements[9]*=u,zn.elements[10]*=u,t.setFromRotationMatrix(zn),i.x=a,i.y=s,i.z=o,this}makePerspective(e,t,i,r,a,s,o=Vn,f=!1){let l=this.elements,c=2*a/(t-e),u=2*a/(i-r),d=(t+e)/(t-e),p=(i+r)/(i-r),x,g;if(f)x=a/(s-a),g=s*a/(s-a);else if(o===Vn)x=-(s+a)/(s-a),g=-2*s*a/(s-a);else if(o===La)x=-s/(s-a),g=-s*a/(s-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,a,s,o=Vn,f=!1){let l=this.elements,c=2/(t-e),u=2/(i-r),d=-(t+e)/(t-e),p=-(i+r)/(i-r),x,g;if(f)x=1/(s-a),g=s/(s-a);else if(o===Vn)x=-2/(s-a),g=-(s+a)/(s-a);else if(o===La)x=-1/(s-a),g=-a/(s-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=x,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Vr=new U,zn=new ot,Ep=new U(0,0,0),Cp=new U(1,1,1),zi=new U,ks=new U,yn=new U,Nu=new ot,Bu=new Gn,Sn=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,a=r[0],s=r[4],o=r[8],f=r[1],l=r[5],c=r[9],u=r[2],d=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,p),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-et(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(f,l)):(this._y=Math.atan2(-u,a),this._z=0);break;case"ZXY":this._x=Math.asin(et(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-s,l)):(this._y=0,this._z=Math.atan2(f,a));break;case"ZYX":this._y=Math.asin(-et(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(f,a)):(this._x=0,this._z=Math.atan2(-s,l));break;case"YZX":this._z=Math.asin(et(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(-c,l),this._y=Math.atan2(-u,a)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-et(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-c,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Nu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Nu,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Bu.setFromEuler(this),this.setFromQuaternion(Bu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Sn.DEFAULT_ORDER="XYZ";var Fa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Rp=0,Ou=new U,Hr=new Gn,_i=new ot,Vs=new U,Ta=new U,Pp=new U,Ip=new Gn,zu=new U(1,0,0),ku=new U(0,1,0),Vu=new U(0,0,1),Hu={type:"added"},Lp={type:"removed"},Gr={type:"childadded",child:null},_f={type:"childremoved",child:null},Qt=class n extends bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Rp++}),this.uuid=as(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new U,t=new Sn,i=new Gn,r=new U(1,1,1);function a(){i.setFromEuler(t,!1)}function s(){t.setFromQuaternion(i,void 0,!1)}t._onChange(a),i._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ot},normalMatrix:{value:new Ge}}),this.matrix=new ot,this.matrixWorld=new ot,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Hr.setFromAxisAngle(e,t),this.quaternion.multiply(Hr),this}rotateOnWorldAxis(e,t){return Hr.setFromAxisAngle(e,t),this.quaternion.premultiply(Hr),this}rotateX(e){return this.rotateOnAxis(zu,e)}rotateY(e){return this.rotateOnAxis(ku,e)}rotateZ(e){return this.rotateOnAxis(Vu,e)}translateOnAxis(e,t){return Ou.copy(e).applyQuaternion(this.quaternion),this.position.add(Ou.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(zu,e)}translateY(e){return this.translateOnAxis(ku,e)}translateZ(e){return this.translateOnAxis(Vu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(_i.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Vs.copy(e):Vs.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Ta.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_i.lookAt(Ta,Vs,this.up):_i.lookAt(Vs,Ta,this.up),this.quaternion.setFromRotationMatrix(_i),r&&(_i.extractRotation(r.matrixWorld),Hr.setFromRotationMatrix(_i),this.quaternion.premultiply(Hr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Hu),Gr.child=e,this.dispatchEvent(Gr),Gr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Lp),_f.child=e,this.dispatchEvent(_f),_f.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),_i.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),_i.multiply(e.parent.matrixWorld)),e.applyMatrix4(_i),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Hu),Gr.child=e,this.dispatchEvent(Gr),Gr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let s=this.children[i].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ta,e,Pp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ta,Ip,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function a(o,f){return o[f.uuid]===void 0&&(o[f.uuid]=f.toJSON(e)),f.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let f=o.shapes;if(Array.isArray(f))for(let l=0,c=f.length;l<c;l++){let u=f[l];a(e.shapes,u)}else a(e.shapes,f)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let f=0,l=this.material.length;f<l;f++)o.push(a(e.materials,this.material[f]));r.material=o}else r.material=a(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let f=this.animations[o];r.animations.push(a(e.animations,f))}}if(t){let o=s(e.geometries),f=s(e.materials),l=s(e.textures),c=s(e.images),u=s(e.shapes),d=s(e.skeletons),p=s(e.animations),x=s(e.nodes);o.length>0&&(i.geometries=o),f.length>0&&(i.materials=f),l.length>0&&(i.textures=l),c.length>0&&(i.images=c),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),x.length>0&&(i.nodes=x)}return i.object=r,i;function s(o){let f=[];for(let l in o){let c=o[l];delete c.metadata,f.push(c)}return f}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};Qt.DEFAULT_UP=new U(0,1,0);Qt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var kn=new U,vi=new U,vf=new U,yi=new U,Wr=new U,qr=new U,Gu=new U,yf=new U,Mf=new U,Sf=new U,bf=new ft,wf=new ft,Tf=new ft,Hi=class n{constructor(e=new U,t=new U,i=new U){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),kn.subVectors(e,t),r.cross(kn);let a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(e,t,i,r,a){kn.subVectors(r,t),vi.subVectors(i,t),vf.subVectors(e,t);let s=kn.dot(kn),o=kn.dot(vi),f=kn.dot(vf),l=vi.dot(vi),c=vi.dot(vf),u=s*l-o*o;if(u===0)return a.set(0,0,0),null;let d=1/u,p=(l*f-o*c)*d,x=(s*c-o*f)*d;return a.set(1-p-x,x,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,yi)===null?!1:yi.x>=0&&yi.y>=0&&yi.x+yi.y<=1}static getInterpolation(e,t,i,r,a,s,o,f){return this.getBarycoord(e,t,i,r,yi)===null?(f.x=0,f.y=0,"z"in f&&(f.z=0),"w"in f&&(f.w=0),null):(f.setScalar(0),f.addScaledVector(a,yi.x),f.addScaledVector(s,yi.y),f.addScaledVector(o,yi.z),f)}static getInterpolatedAttribute(e,t,i,r,a,s){return bf.setScalar(0),wf.setScalar(0),Tf.setScalar(0),bf.fromBufferAttribute(e,t),wf.fromBufferAttribute(e,i),Tf.fromBufferAttribute(e,r),s.setScalar(0),s.addScaledVector(bf,a.x),s.addScaledVector(wf,a.y),s.addScaledVector(Tf,a.z),s}static isFrontFacing(e,t,i,r){return kn.subVectors(i,t),vi.subVectors(e,t),kn.cross(vi).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return kn.subVectors(this.c,this.b),vi.subVectors(this.a,this.b),kn.cross(vi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,a){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,a)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,a=this.c,s,o;Wr.subVectors(r,i),qr.subVectors(a,i),yf.subVectors(e,i);let f=Wr.dot(yf),l=qr.dot(yf);if(f<=0&&l<=0)return t.copy(i);Mf.subVectors(e,r);let c=Wr.dot(Mf),u=qr.dot(Mf);if(c>=0&&u<=c)return t.copy(r);let d=f*u-c*l;if(d<=0&&f>=0&&c<=0)return s=f/(f-c),t.copy(i).addScaledVector(Wr,s);Sf.subVectors(e,a);let p=Wr.dot(Sf),x=qr.dot(Sf);if(x>=0&&p<=x)return t.copy(a);let g=p*l-f*x;if(g<=0&&l>=0&&x<=0)return o=l/(l-x),t.copy(i).addScaledVector(qr,o);let m=c*x-p*u;if(m<=0&&u-c>=0&&p-x>=0)return Gu.subVectors(a,r),o=(u-c)/(u-c+(p-x)),t.copy(r).addScaledVector(Gu,o);let h=1/(m+g+d);return s=g*h,o=d*h,t.copy(i).addScaledVector(Wr,s).addScaledVector(qr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Gd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ki={h:0,s:0,l:0},Hs={h:0,s:0,l:0};function Af(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ve=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=it.workingColorSpace){return this.r=e,this.g=t,this.b=i,it.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=it.workingColorSpace){if(e=Sp(e,1),t=et(t,0,1),i=et(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,s=2*i-a;this.r=Af(s,a,e+1/3),this.g=Af(s,a,e),this.b=Af(s,a,e-1/3)}return it.colorSpaceToWorking(this,r),this}setStyle(e,t=Zt){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,s=r[1],o=r[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Zt){let i=Gd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Mi(e.r),this.g=Mi(e.g),this.b=Mi(e.b),this}copyLinearToSRGB(e){return this.r=Kr(e.r),this.g=Kr(e.g),this.b=Kr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Zt){return it.workingToColorSpace(jt.copy(this),e),Math.round(et(jt.r*255,0,255))*65536+Math.round(et(jt.g*255,0,255))*256+Math.round(et(jt.b*255,0,255))}getHexString(e=Zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.workingToColorSpace(jt.copy(this),t);let i=jt.r,r=jt.g,a=jt.b,s=Math.max(i,r,a),o=Math.min(i,r,a),f,l,c=(o+s)/2;if(o===s)f=0,l=0;else{let u=s-o;switch(l=c<=.5?u/(s+o):u/(2-s-o),s){case i:f=(r-a)/u+(r<a?6:0);break;case r:f=(a-i)/u+2;break;case a:f=(i-r)/u+4;break}f/=6}return e.h=f,e.s=l,e.l=c,e}getRGB(e,t=it.workingColorSpace){return it.workingToColorSpace(jt.copy(this),t),e.r=jt.r,e.g=jt.g,e.b=jt.b,e}getStyle(e=Zt){it.workingToColorSpace(jt.copy(this),e);let t=jt.r,i=jt.g,r=jt.b;return e!==Zt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(ki),this.setHSL(ki.h+e,ki.s+t,ki.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ki),e.getHSL(Hs);let i=lf(ki.h,Hs.h,t),r=lf(ki.s,Hs.s,t),a=lf(ki.l,Hs.l,t);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*r,this.g=a[1]*t+a[4]*i+a[7]*r,this.b=a[2]*t+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},jt=new Ve;Ve.NAMES=Gd;var Dp=0,qi=class extends bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Dp++}),this.uuid=as(),this.name="",this.type="Material",this.blending=hr,this.side=Si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=to,this.blendDst=no,this.blendEquation=Wi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ve(0,0,0),this.blendAlpha=0,this.depthFunc=pr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ff,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=dr,this.stencilZFail=dr,this.stencilZPass=dr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==hr&&(i.blending=this.blending),this.side!==Si&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==to&&(i.blendSrc=this.blendSrc),this.blendDst!==no&&(i.blendDst=this.blendDst),this.blendEquation!==Wi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==pr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ff&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==dr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==dr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==dr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(a){let s=[];for(let o in a){let f=a[o];delete f.metadata,s.push(f)}return s}if(t){let a=r(e.textures),s=r(e.images);a.length>0&&(i.textures=a),s.length>0&&(i.images=s)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ti=class extends qi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=Fo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Nt=new U,Gs=new Ze,Up=0,pn=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Up++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Nf,this.updateRanges=[],this.gpuType=qn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Gs.fromBufferAttribute(this,t),Gs.applyMatrix3(e),this.setXY(t,Gs.x,Gs.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix3(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix4(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.applyNormalMatrix(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.transformDirection(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Sa(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=hn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Sa(t,this.array)),t}setX(e,t){return this.normalized&&(t=hn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Sa(t,this.array)),t}setY(e,t){return this.normalized&&(t=hn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Sa(t,this.array)),t}setZ(e,t){return this.normalized&&(t=hn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Sa(t,this.array)),t}setW(e,t){return this.normalized&&(t=hn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=hn(t,this.array),i=hn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=hn(t,this.array),i=hn(i,this.array),r=hn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=hn(t,this.array),i=hn(i,this.array),r=hn(r,this.array),a=hn(a,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Nf&&(e.usage=this.usage),e}};var Na=class extends pn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Ba=class extends pn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var ut=class extends pn{constructor(e,t,i){super(new Float32Array(e),t,i)}},Fp=0,In=new ot,Ef=new Qt,Xr=new U,Mn=new Qn,Aa=new Qn,Xt=new U,fn=class n extends bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fp++}),this.uuid=as(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(nc(e)?Ba:Na)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new Ge().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return In.makeRotationFromQuaternion(e),this.applyMatrix4(In),this}rotateX(e){return In.makeRotationX(e),this.applyMatrix4(In),this}rotateY(e){return In.makeRotationY(e),this.applyMatrix4(In),this}rotateZ(e){return In.makeRotationZ(e),this.applyMatrix4(In),this}translate(e,t,i){return In.makeTranslation(e,t,i),this.applyMatrix4(In),this}scale(e,t,i){return In.makeScale(e,t,i),this.applyMatrix4(In),this}lookAt(e){return Ef.lookAt(e),Ef.updateMatrix(),this.applyMatrix4(Ef.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xr).negate(),this.translate(Xr.x,Xr.y,Xr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,a=e.length;r<a;r++){let s=e[r];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new ut(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let a=e[r];t.setXYZ(r,a.x,a.y,a.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let a=t[i];Mn.setFromBufferAttribute(a),this.morphTargetsRelative?(Xt.addVectors(this.boundingBox.min,Mn.min),this.boundingBox.expandByPoint(Xt),Xt.addVectors(this.boundingBox.max,Mn.max),this.boundingBox.expandByPoint(Xt)):(this.boundingBox.expandByPoint(Mn.min),this.boundingBox.expandByPoint(Mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ei);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let i=this.boundingSphere.center;if(Mn.setFromBufferAttribute(e),t)for(let a=0,s=t.length;a<s;a++){let o=t[a];Aa.setFromBufferAttribute(o),this.morphTargetsRelative?(Xt.addVectors(Mn.min,Aa.min),Mn.expandByPoint(Xt),Xt.addVectors(Mn.max,Aa.max),Mn.expandByPoint(Xt)):(Mn.expandByPoint(Aa.min),Mn.expandByPoint(Aa.max))}Mn.getCenter(i);let r=0;for(let a=0,s=e.count;a<s;a++)Xt.fromBufferAttribute(e,a),r=Math.max(r,i.distanceToSquared(Xt));if(t)for(let a=0,s=t.length;a<s;a++){let o=t[a],f=this.morphTargetsRelative;for(let l=0,c=o.count;l<c;l++)Xt.fromBufferAttribute(o,l),f&&(Xr.fromBufferAttribute(e,l),Xt.add(Xr)),r=Math.max(r,i.distanceToSquared(Xt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,a=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new pn(new Float32Array(4*i.count),4));let s=this.getAttribute("tangent"),o=[],f=[];for(let I=0;I<i.count;I++)o[I]=new U,f[I]=new U;let l=new U,c=new U,u=new U,d=new Ze,p=new Ze,x=new Ze,g=new U,m=new U;function h(I,_,v){l.fromBufferAttribute(i,I),c.fromBufferAttribute(i,_),u.fromBufferAttribute(i,v),d.fromBufferAttribute(a,I),p.fromBufferAttribute(a,_),x.fromBufferAttribute(a,v),c.sub(l),u.sub(l),p.sub(d),x.sub(d);let E=1/(p.x*x.y-x.x*p.y);isFinite(E)&&(g.copy(c).multiplyScalar(x.y).addScaledVector(u,-p.y).multiplyScalar(E),m.copy(u).multiplyScalar(p.x).addScaledVector(c,-x.x).multiplyScalar(E),o[I].add(g),o[_].add(g),o[v].add(g),f[I].add(m),f[_].add(m),f[v].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let I=0,_=S.length;I<_;++I){let v=S[I],E=v.start,P=v.count;for(let O=E,F=E+P;O<F;O+=3)h(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let b=new U,y=new U,R=new U,C=new U;function T(I){R.fromBufferAttribute(r,I),C.copy(R);let _=o[I];b.copy(_),b.sub(R.multiplyScalar(R.dot(_))).normalize(),y.crossVectors(C,_);let E=y.dot(f[I])<0?-1:1;s.setXYZW(I,b.x,b.y,b.z,E)}for(let I=0,_=S.length;I<_;++I){let v=S[I],E=v.start,P=v.count;for(let O=E,F=E+P;O<F;O+=3)T(e.getX(O+0)),T(e.getX(O+1)),T(e.getX(O+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new pn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let r=new U,a=new U,s=new U,o=new U,f=new U,l=new U,c=new U,u=new U;if(e)for(let d=0,p=e.count;d<p;d+=3){let x=e.getX(d+0),g=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,g),s.fromBufferAttribute(t,m),c.subVectors(s,a),u.subVectors(r,a),c.cross(u),o.fromBufferAttribute(i,x),f.fromBufferAttribute(i,g),l.fromBufferAttribute(i,m),o.add(c),f.add(c),l.add(c),i.setXYZ(x,o.x,o.y,o.z),i.setXYZ(g,f.x,f.y,f.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,p=t.count;d<p;d+=3)r.fromBufferAttribute(t,d+0),a.fromBufferAttribute(t,d+1),s.fromBufferAttribute(t,d+2),c.subVectors(s,a),u.subVectors(r,a),c.cross(u),i.setXYZ(d+0,c.x,c.y,c.z),i.setXYZ(d+1,c.x,c.y,c.z),i.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Xt.fromBufferAttribute(e,t),Xt.normalize(),e.setXYZ(t,Xt.x,Xt.y,Xt.z)}toNonIndexed(){function e(o,f){let l=o.array,c=o.itemSize,u=o.normalized,d=new l.constructor(f.length*c),p=0,x=0;for(let g=0,m=f.length;g<m;g++){o.isInterleavedBufferAttribute?p=f[g]*o.data.stride+o.offset:p=f[g]*c;for(let h=0;h<c;h++)d[x++]=l[p++]}return new pn(d,c,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let o in r){let f=r[o],l=e(f,i);t.setAttribute(o,l)}let a=this.morphAttributes;for(let o in a){let f=[],l=a[o];for(let c=0,u=l.length;c<u;c++){let d=l[c],p=e(d,i);f.push(p)}t.morphAttributes[o]=f}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,f=s.length;o<f;o++){let l=s[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let f=this.parameters;for(let l in f)f[l]!==void 0&&(e[l]=f[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let f in i){let l=i[f];e.data.attributes[f]=l.toJSON(e.data)}let r={},a=!1;for(let f in this.morphAttributes){let l=this.morphAttributes[f],c=[];for(let u=0,d=l.length;u<d;u++){let p=l[u];c.push(p.toJSON(e.data))}c.length>0&&(r[f]=c,a=!0)}a&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let l in r){let c=r[l];this.setAttribute(l,c.clone(t))}let a=e.morphAttributes;for(let l in a){let c=[],u=a[l];for(let d=0,p=u.length;d<p;d++)c.push(u[d].clone(t));this.morphAttributes[l]=c}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let l=0,c=s.length;l<c;l++){let u=s[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let f=e.boundingSphere;return f!==null&&(this.boundingSphere=f.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wu=new ot,cr=new co,Ws=new ei,qu=new U,qs=new U,Xs=new U,Ys=new U,Cf=new U,Zs=new U,Xu=new U,Js=new U,Ct=class extends Qt{constructor(e=new fn,t=new ti){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,s=r.length;a<s;a++){let o=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,a=i.morphAttributes.position,s=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(a&&o){Zs.set(0,0,0);for(let f=0,l=a.length;f<l;f++){let c=o[f],u=a[f];c!==0&&(Cf.fromBufferAttribute(u,e),s?Zs.addScaledVector(Cf,c):Zs.addScaledVector(Cf.sub(t),c))}t.add(Zs)}return t}raycast(e,t){let i=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ws.copy(i.boundingSphere),Ws.applyMatrix4(a),cr.copy(e.ray).recast(e.near),!(Ws.containsPoint(cr.origin)===!1&&(cr.intersectSphere(Ws,qu)===null||cr.origin.distanceToSquared(qu)>(e.far-e.near)**2))&&(Wu.copy(a).invert(),cr.copy(e.ray).applyMatrix4(Wu),!(i.boundingBox!==null&&cr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,cr)))}_computeIntersections(e,t,i){let r,a=this.geometry,s=this.material,o=a.index,f=a.attributes.position,l=a.attributes.uv,c=a.attributes.uv1,u=a.attributes.normal,d=a.groups,p=a.drawRange;if(o!==null)if(Array.isArray(s))for(let x=0,g=d.length;x<g;x++){let m=d[x],h=s[m.materialIndex],S=Math.max(m.start,p.start),b=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let y=S,R=b;y<R;y+=3){let C=o.getX(y),T=o.getX(y+1),I=o.getX(y+2);r=Ks(this,h,e,i,l,c,u,C,T,I),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let x=Math.max(0,p.start),g=Math.min(o.count,p.start+p.count);for(let m=x,h=g;m<h;m+=3){let S=o.getX(m),b=o.getX(m+1),y=o.getX(m+2);r=Ks(this,s,e,i,l,c,u,S,b,y),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(f!==void 0)if(Array.isArray(s))for(let x=0,g=d.length;x<g;x++){let m=d[x],h=s[m.materialIndex],S=Math.max(m.start,p.start),b=Math.min(f.count,Math.min(m.start+m.count,p.start+p.count));for(let y=S,R=b;y<R;y+=3){let C=y,T=y+1,I=y+2;r=Ks(this,h,e,i,l,c,u,C,T,I),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let x=Math.max(0,p.start),g=Math.min(f.count,p.start+p.count);for(let m=x,h=g;m<h;m+=3){let S=m,b=m+1,y=m+2;r=Ks(this,s,e,i,l,c,u,S,b,y),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function Np(n,e,t,i,r,a,s,o){let f;if(e.side===Vt?f=i.intersectTriangle(s,a,r,!0,o):f=i.intersectTriangle(r,a,s,e.side===Si,o),f===null)return null;Js.copy(o),Js.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Js);return l<t.near||l>t.far?null:{distance:l,point:Js.clone(),object:n}}function Ks(n,e,t,i,r,a,s,o,f,l){n.getVertexPosition(o,qs),n.getVertexPosition(f,Xs),n.getVertexPosition(l,Ys);let c=Np(n,e,t,i,qs,Xs,Ys,Xu);if(c){let u=new U;Hi.getBarycoord(Xu,qs,Xs,Ys,u),r&&(c.uv=Hi.getInterpolatedAttribute(r,o,f,l,u,new Ze)),a&&(c.uv1=Hi.getInterpolatedAttribute(a,o,f,l,u,new Ze)),s&&(c.normal=Hi.getInterpolatedAttribute(s,o,f,l,u,new U),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));let d={a:o,b:f,c:l,normal:new U,materialIndex:0};Hi.getNormal(qs,Xs,Ys,d.normal),c.face=d,c.barycoord=u}return c}var ni=class n extends fn{constructor(e=1,t=1,i=1,r=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:a,depthSegments:s};let o=this;r=Math.floor(r),a=Math.floor(a),s=Math.floor(s);let f=[],l=[],c=[],u=[],d=0,p=0;x("z","y","x",-1,-1,i,t,e,s,a,0),x("z","y","x",1,-1,i,t,-e,s,a,1),x("x","z","y",1,1,e,i,t,r,s,2),x("x","z","y",1,-1,e,i,-t,r,s,3),x("x","y","z",1,-1,e,t,i,r,a,4),x("x","y","z",-1,-1,e,t,-i,r,a,5),this.setIndex(f),this.setAttribute("position",new ut(l,3)),this.setAttribute("normal",new ut(c,3)),this.setAttribute("uv",new ut(u,2));function x(g,m,h,S,b,y,R,C,T,I,_){let v=y/T,E=R/I,P=y/2,O=R/2,F=C/2,G=T+1,V=I+1,k=0,B=0,te=new U;for(let oe=0;oe<V;oe++){let ee=oe*E-O;for(let ye=0;ye<G;ye++){let K=ye*v-P;te[g]=K*S,te[m]=ee*b,te[h]=F,l.push(te.x,te.y,te.z),te[g]=0,te[m]=0,te[h]=C>0?1:-1,c.push(te.x,te.y,te.z),u.push(ye/T),u.push(1-oe/I),k+=1}}for(let oe=0;oe<I;oe++)for(let ee=0;ee<T;ee++){let ye=d+ee+G*oe,K=d+ee+G*(oe+1),le=d+(ee+1)+G*(oe+1),ce=d+(ee+1)+G*oe;f.push(ye,K,ce),f.push(K,le,ce),B+=6}o.addGroup(p,B,_),p+=B,d+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Sr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function tn(n){let e={};for(let t=0;t<n.length;t++){let i=Sr(n[t]);for(let r in i)e[r]=i[r]}return e}function Bp(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function ic(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}var Wd={clone:Sr,merge:tn},Op=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Yt=class extends qi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Op,this.fragmentShader=zp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Sr(e.uniforms),this.uniformsGroups=Bp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let s=this.uniforms[r].value;s&&s.isTexture?t.uniforms[r]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[r]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[r]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[r]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[r]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[r]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[r]={type:"m4",value:s.toArray()}:t.uniforms[r]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},xr=class extends Qt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ot,this.projectionMatrix=new ot,this.projectionMatrixInverse=new ot,this.coordinateSystem=Vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Vi=new U,Yu=new Ze,Zu=new Ze,kt=class extends xr{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=so*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(of*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return so*2*Math.atan(Math.tan(of*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Vi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Vi.x,Vi.y).multiplyScalar(-e/Vi.z),Vi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Vi.x,Vi.y).multiplyScalar(-e/Vi.z)}getViewSize(e,t){return this.getViewBounds(e,Yu,Zu),t.subVectors(Zu,Yu)}setViewOffset(e,t,i,r,a,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(of*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,a=-.5*r,s=this.view;if(this.view!==null&&this.view.enabled){let f=s.fullWidth,l=s.fullHeight;a+=s.offsetX*r/f,t-=s.offsetY*i/l,r*=s.width/f,i*=s.height/l}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Yr=-90,Zr=1,uo=class extends Qt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new kt(Yr,Zr,e,t);r.layers=this.layers,this.add(r);let a=new kt(Yr,Zr,e,t);a.layers=this.layers,this.add(a);let s=new kt(Yr,Zr,e,t);s.layers=this.layers,this.add(s);let o=new kt(Yr,Zr,e,t);o.layers=this.layers,this.add(o);let f=new kt(Yr,Zr,e,t);f.layers=this.layers,this.add(f);let l=new kt(Yr,Zr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,a,s,o,f]=t;for(let l of t)this.remove(l);if(e===Vn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),f.up.set(0,1,0),f.lookAt(0,0,-1);else if(e===La)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),f.up.set(0,-1,0),f.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,s,o,f,l,c]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,a),e.setRenderTarget(i,1,r),e.render(t,s),e.setRenderTarget(i,2,r),e.render(t,o),e.setRenderTarget(i,3,r),e.render(t,f),e.setRenderTarget(i,4,r),e.render(t,l),i.texture.generateMipmaps=g,e.setRenderTarget(i,5,r),e.render(t,c),e.setRenderTarget(u,d,p),e.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},Oa=class extends ln{constructor(e=[],t=yr,i,r,a,s,o,f,l,c){super(e,t,i,r,a,s,o,f,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ho=class extends Dn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Oa(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ni(5,5,5),a=new Yt({name:"CubemapFromEquirect",uniforms:Sr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Vt,blending:Ei});a.uniforms.tEquirect.value=t;let s=new Ct(r,a),o=t.minFilter;return t.minFilter===Ki&&(t.minFilter=Hn),new uo(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,i,r);e.setRenderTarget(a)}},Ln=class extends Qt{constructor(){super(),this.isGroup=!0,this.type="Group"}},kp={type:"move"},ea=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ln,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ln,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ln,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,a=null,s=null,o=this._targetRay,f=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){s=!0;for(let g of e.hand.values()){let m=t.getJointPose(g,i),h=this._getHandJoint(l,g);m!==null&&(h.matrix.fromArray(m.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=m.radius),h.visible=m!==null}let c=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=c.position.distanceTo(u.position),p=.02,x=.005;l.inputState.pinching&&d>p+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=p-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else f!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(f.matrix.fromArray(a.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,a.linearVelocity?(f.hasLinearVelocity=!0,f.linearVelocity.copy(a.linearVelocity)):f.hasLinearVelocity=!1,a.angularVelocity?(f.hasAngularVelocity=!0,f.angularVelocity.copy(a.angularVelocity)):f.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(kp)))}return o!==null&&(o.visible=r!==null),f!==null&&(f.visible=a!==null),l!==null&&(l.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Ln;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},za=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ve(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},ka=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ve(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ii=class extends Qt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Sn,this.environmentIntensity=1,this.environmentRotation=new Sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var po=class extends ln{constructor(e=null,t=1,i=1,r,a,s,o,f,l=mn,c=mn,u,d){super(null,s,o,f,l,c,r,a,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Va=class extends pn{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Jr=new ot,Ju=new ot,$s=[],Ku=new Qn,Vp=new ot,Ea=new Ct,Ca=new ei,Ha=class extends Ct{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Va(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Vp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Qn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Jr),Ku.copy(e.boundingBox).applyMatrix4(Jr),this.boundingBox.union(Ku)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ei),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Jr),Ca.copy(e.boundingSphere).applyMatrix4(Jr),this.boundingSphere.union(Ca)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,a=i.length+1,s=e*a+1;for(let o=0;o<i.length;o++)i[o]=r[s+o]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(Ea.geometry=this.geometry,Ea.material=this.material,Ea.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ca.copy(this.boundingSphere),Ca.applyMatrix4(i),e.ray.intersectsSphere(Ca)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,Jr),Ju.multiplyMatrices(i,Jr),Ea.matrixWorld=Ju,Ea.raycast(e,$s);for(let s=0,o=$s.length;s<o;s++){let f=$s[s];f.instanceId=a,f.object=this,t.push(f)}$s.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Va(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new po(new Float32Array(r*this.count),r,this.count,Ho,qn));let a=this.morphTexture.source.data.data,s=0;for(let l=0;l<i.length;l++)s+=i[l];let o=this.geometry.morphTargetsRelative?1:1-s,f=r*e;a[f]=o,a.set(i,f+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Rf=new U,Hp=new U,Gp=new Ge,jn=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Rf.subVectors(i,t).cross(Hp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Rf),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return a<0||a>1?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Gp.getNormalMatrix(e),r=this.coplanarPoint(Rf).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ur=new ei,Wp=new Ze(.5,.5),js=new U,Xi=class{constructor(e=new jn,t=new jn,i=new jn,r=new jn,a=new jn,s=new jn){this.planes=[e,t,i,r,a,s]}set(e,t,i,r,a,s){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(a),o[5].copy(s),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Vn,i=!1){let r=this.planes,a=e.elements,s=a[0],o=a[1],f=a[2],l=a[3],c=a[4],u=a[5],d=a[6],p=a[7],x=a[8],g=a[9],m=a[10],h=a[11],S=a[12],b=a[13],y=a[14],R=a[15];if(r[0].setComponents(l-s,p-c,h-x,R-S).normalize(),r[1].setComponents(l+s,p+c,h+x,R+S).normalize(),r[2].setComponents(l+o,p+u,h+g,R+b).normalize(),r[3].setComponents(l-o,p-u,h-g,R-b).normalize(),i)r[4].setComponents(f,d,m,y).normalize(),r[5].setComponents(l-f,p-d,h-m,R-y).normalize();else if(r[4].setComponents(l-f,p-d,h-m,R-y).normalize(),t===Vn)r[5].setComponents(l+f,p+d,h+m,R+y).normalize();else if(t===La)r[5].setComponents(f,d,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ur.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ur.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ur)}intersectsSprite(e){ur.center.set(0,0,0);let t=Wp.distanceTo(e.center);return ur.radius=.7071067811865476+t,ur.applyMatrix4(e.matrixWorld),this.intersectsSphere(ur)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(js.x=r.normal.x>0?e.max.x:e.min.x,js.y=r.normal.y>0?e.max.y:e.min.y,js.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(js)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ga=class extends ln{constructor(e,t,i,r,a,s,o,f,l){super(e,t,i,r,a,s,o,f,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},gr=class extends ln{constructor(e,t,i=$i,r,a,s,o=mn,f=mn,l,c=$r,u=1){if(c!==$r&&c!==sa)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,r,a,s,o,f,c,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Qr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Wa=class extends ln{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var qa=class n extends fn{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);let a=[],s=[],o=[],f=[],l=new U,c=new Ze;s.push(0,0,0),o.push(0,0,1),f.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let p=i+u/t*r;l.x=e*Math.cos(p),l.y=e*Math.sin(p),s.push(l.x,l.y,l.z),o.push(0,0,1),c.x=(s[d]/e+1)/2,c.y=(s[d+1]/e+1)/2,f.push(c.x,c.y)}for(let u=1;u<=t;u++)a.push(u,u+1,0);this.setIndex(a),this.setAttribute("position",new ut(s,3)),this.setAttribute("normal",new ut(o,3)),this.setAttribute("uv",new ut(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Yi=class n extends fn{constructor(e=1,t=1,i=1,r=32,a=1,s=!1,o=0,f=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:a,openEnded:s,thetaStart:o,thetaLength:f};let l=this;r=Math.floor(r),a=Math.floor(a);let c=[],u=[],d=[],p=[],x=0,g=[],m=i/2,h=0;S(),s===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(c),this.setAttribute("position",new ut(u,3)),this.setAttribute("normal",new ut(d,3)),this.setAttribute("uv",new ut(p,2));function S(){let y=new U,R=new U,C=0,T=(t-e)/i;for(let I=0;I<=a;I++){let _=[],v=I/a,E=v*(t-e)+e;for(let P=0;P<=r;P++){let O=P/r,F=O*f+o,G=Math.sin(F),V=Math.cos(F);R.x=E*G,R.y=-v*i+m,R.z=E*V,u.push(R.x,R.y,R.z),y.set(G,T,V).normalize(),d.push(y.x,y.y,y.z),p.push(O,1-v),_.push(x++)}g.push(_)}for(let I=0;I<r;I++)for(let _=0;_<a;_++){let v=g[_][I],E=g[_+1][I],P=g[_+1][I+1],O=g[_][I+1];(e>0||_!==0)&&(c.push(v,E,O),C+=3),(t>0||_!==a-1)&&(c.push(E,P,O),C+=3)}l.addGroup(h,C,0),h+=C}function b(y){let R=x,C=new Ze,T=new U,I=0,_=y===!0?e:t,v=y===!0?1:-1;for(let P=1;P<=r;P++)u.push(0,m*v,0),d.push(0,v,0),p.push(.5,.5),x++;let E=x;for(let P=0;P<=r;P++){let F=P/r*f+o,G=Math.cos(F),V=Math.sin(F);T.x=_*V,T.y=m*v,T.z=_*G,u.push(T.x,T.y,T.z),d.push(0,v,0),C.x=G*.5+.5,C.y=V*.5*v+.5,p.push(C.x,C.y),x++}for(let P=0;P<r;P++){let O=R+P,F=E+P;y===!0?c.push(F,F+1,O):c.push(F+1,F,O),I+=3}l.addGroup(h,I,y===!0?1:2),h+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Xa=class n extends Yi{constructor(e=1,t=1,i=32,r=1,a=!1,s=0,o=Math.PI*2){super(0,e,t,i,r,a,s,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:s,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},mo=class n extends fn{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let a=[],s=[];o(r),l(i),c(),this.setAttribute("position",new ut(a,3)),this.setAttribute("normal",new ut(a.slice(),3)),this.setAttribute("uv",new ut(s,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(S){let b=new U,y=new U,R=new U;for(let C=0;C<t.length;C+=3)p(t[C+0],b),p(t[C+1],y),p(t[C+2],R),f(b,y,R,S)}function f(S,b,y,R){let C=R+1,T=[];for(let I=0;I<=C;I++){T[I]=[];let _=S.clone().lerp(y,I/C),v=b.clone().lerp(y,I/C),E=C-I;for(let P=0;P<=E;P++)P===0&&I===C?T[I][P]=_:T[I][P]=_.clone().lerp(v,P/E)}for(let I=0;I<C;I++)for(let _=0;_<2*(C-I)-1;_++){let v=Math.floor(_/2);_%2===0?(d(T[I][v+1]),d(T[I+1][v]),d(T[I][v])):(d(T[I][v+1]),d(T[I+1][v+1]),d(T[I+1][v]))}}function l(S){let b=new U;for(let y=0;y<a.length;y+=3)b.x=a[y+0],b.y=a[y+1],b.z=a[y+2],b.normalize().multiplyScalar(S),a[y+0]=b.x,a[y+1]=b.y,a[y+2]=b.z}function c(){let S=new U;for(let b=0;b<a.length;b+=3){S.x=a[b+0],S.y=a[b+1],S.z=a[b+2];let y=m(S)/2/Math.PI+.5,R=h(S)/Math.PI+.5;s.push(y,1-R)}x(),u()}function u(){for(let S=0;S<s.length;S+=6){let b=s[S+0],y=s[S+2],R=s[S+4],C=Math.max(b,y,R),T=Math.min(b,y,R);C>.9&&T<.1&&(b<.2&&(s[S+0]+=1),y<.2&&(s[S+2]+=1),R<.2&&(s[S+4]+=1))}}function d(S){a.push(S.x,S.y,S.z)}function p(S,b){let y=S*3;b.x=e[y+0],b.y=e[y+1],b.z=e[y+2]}function x(){let S=new U,b=new U,y=new U,R=new U,C=new Ze,T=new Ze,I=new Ze;for(let _=0,v=0;_<a.length;_+=9,v+=6){S.set(a[_+0],a[_+1],a[_+2]),b.set(a[_+3],a[_+4],a[_+5]),y.set(a[_+6],a[_+7],a[_+8]),C.set(s[v+0],s[v+1]),T.set(s[v+2],s[v+3]),I.set(s[v+4],s[v+5]),R.copy(S).add(b).add(y).divideScalar(3);let E=m(R);g(C,v+0,S,E),g(T,v+2,b,E),g(I,v+4,y,E)}}function g(S,b,y,R){R<0&&S.x===1&&(s[b]=S.x-1),y.x===0&&y.z===0&&(s[b]=R/2/Math.PI+.5)}function m(S){return Math.atan2(S.z,-S.x)}function h(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var Ya=class n extends mo{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,a,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var wi=class n extends fn{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let a=e/2,s=t/2,o=Math.floor(i),f=Math.floor(r),l=o+1,c=f+1,u=e/o,d=t/f,p=[],x=[],g=[],m=[];for(let h=0;h<c;h++){let S=h*d-s;for(let b=0;b<l;b++){let y=b*u-a;x.push(y,-S,0),g.push(0,0,1),m.push(b/o),m.push(1-h/f)}}for(let h=0;h<f;h++)for(let S=0;S<o;S++){let b=S+l*h,y=S+l*(h+1),R=S+1+l*(h+1),C=S+1+l*h;p.push(b,y,C),p.push(y,R,C)}this.setIndex(p),this.setAttribute("position",new ut(x,3)),this.setAttribute("normal",new ut(g,3)),this.setAttribute("uv",new ut(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var ri=class n extends fn{constructor(e=1,t=32,i=16,r=0,a=Math.PI*2,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:a,thetaStart:s,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let f=Math.min(s+o,Math.PI),l=0,c=[],u=new U,d=new U,p=[],x=[],g=[],m=[];for(let h=0;h<=i;h++){let S=[],b=h/i,y=0;h===0&&s===0?y=.5/t:h===i&&f===Math.PI&&(y=-.5/t);for(let R=0;R<=t;R++){let C=R/t;u.x=-e*Math.cos(r+C*a)*Math.sin(s+b*o),u.y=e*Math.cos(s+b*o),u.z=e*Math.sin(r+C*a)*Math.sin(s+b*o),x.push(u.x,u.y,u.z),d.copy(u).normalize(),g.push(d.x,d.y,d.z),m.push(C+y,1-b),S.push(l++)}c.push(S)}for(let h=0;h<i;h++)for(let S=0;S<t;S++){let b=c[h][S+1],y=c[h][S],R=c[h+1][S],C=c[h+1][S+1];(h!==0||s>0)&&p.push(b,y,C),(h!==i-1||f<Math.PI)&&p.push(y,R,C)}this.setIndex(p),this.setAttribute("position",new ut(x,3)),this.setAttribute("normal",new ut(g,3)),this.setAttribute("uv",new ut(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Za=class n extends fn{constructor(e=1,t=.4,i=12,r=48,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:a},i=Math.floor(i),r=Math.floor(r);let s=[],o=[],f=[],l=[],c=new U,u=new U,d=new U;for(let p=0;p<=i;p++)for(let x=0;x<=r;x++){let g=x/r*a,m=p/i*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(g),u.y=(e+t*Math.cos(m))*Math.sin(g),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),c.x=e*Math.cos(g),c.y=e*Math.sin(g),d.subVectors(u,c).normalize(),f.push(d.x,d.y,d.z),l.push(x/r),l.push(p/i)}for(let p=1;p<=i;p++)for(let x=1;x<=r;x++){let g=(r+1)*p+x-1,m=(r+1)*(p-1)+x-1,h=(r+1)*(p-1)+x,S=(r+1)*p+x;s.push(g,m,S),s.push(m,h,S)}this.setIndex(s),this.setAttribute("position",new ut(o,3)),this.setAttribute("normal",new ut(f,3)),this.setAttribute("uv",new ut(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var _r=class extends qi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=jf,this.normalScale=new Ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=Fo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},xo=class extends qi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Id,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},go=class extends qi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Qs(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function qp(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var vr=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],a=t[i-1];n:{e:{let s;t:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<a)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=r,r=t[++i],e<r)break e}s=t.length;break t}if(!(e>=a)){let o=t[1];e<o&&(i=2,a=o);for(let f=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===f)break;if(r=a,a=t[--i-1],e>=a)break e}s=i,i=0;break t}break n}for(;i<s;){let o=i+s>>>1;e<t[o]?s=o:i=o+1}if(r=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,r)}return this.interpolate_(i,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=e*r;for(let s=0;s!==r;++s)t[s]=i[a+s];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},_o=class extends vr{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Lf,endingEnd:Lf}}intervalChanged_(e,t,i){let r=this.parameterPositions,a=e-2,s=e+1,o=r[a],f=r[s];if(o===void 0)switch(this.getSettings_().endingStart){case Df:a=e,o=2*t-i;break;case Uf:a=r.length-2,o=t+r[a]-r[a+1];break;default:a=e,o=i}if(f===void 0)switch(this.getSettings_().endingEnd){case Df:s=e,f=2*i-t;break;case Uf:s=1,f=i+r[1]-r[0];break;default:s=e-1,f=t}let l=(i-t)*.5,c=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(f-i),this._offsetPrev=a*c,this._offsetNext=s*c}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,f=e*o,l=f-o,c=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,x=(i-t)/(r-t),g=x*x,m=g*x,h=-d*m+2*d*g-d*x,S=(1+d)*m+(-1.5-2*d)*g+(-.5+d)*x+1,b=(-1-p)*m+(1.5+p)*g+.5*x,y=p*m-p*g;for(let R=0;R!==o;++R)a[R]=h*s[c+R]+S*s[l+R]+b*s[f+R]+y*s[u+R];return a}},vo=class extends vr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,f=e*o,l=f-o,c=(i-t)/(r-t),u=1-c;for(let d=0;d!==o;++d)a[d]=s[l+d]*u+s[f+d]*c;return a}},yo=class extends vr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},bn=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Qs(t,this.TimeBufferType),this.values=Qs(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Qs(e.times,Array),values:Qs(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new yo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new vo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new _o(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Pa:t=this.InterpolantFactoryMethodDiscrete;break;case ao:t=this.InterpolantFactoryMethodLinear;break;case eo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Pa;case this.InterpolantFactoryMethodLinear:return ao;case this.InterpolantFactoryMethodSmooth:return eo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,a=0,s=r-1;for(;a!==r&&i[a]<e;)++a;for(;s!==-1&&i[s]>t;)--s;if(++s,a!==0||s!==r){a>=s&&(s=Math.max(s,1),a=s-1);let o=this.getValueSize();this.times=i.slice(a,s),this.values=this.values.slice(a*o,s*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,a=i.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let o=0;o!==a;o++){let f=i[o];if(typeof f=="number"&&isNaN(f)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,f),e=!1;break}if(s!==null&&s>f){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,f,s),e=!1;break}s=f}if(r!==void 0&&qp(r))for(let o=0,f=r.length;o!==f;++o){let l=r[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===eo,a=e.length-1,s=1;for(let o=1;o<a;++o){let f=!1,l=e[o],c=e[o+1];if(l!==c&&(o!==1||l!==e[0]))if(r)f=!0;else{let u=o*i,d=u-i,p=u+i;for(let x=0;x!==i;++x){let g=t[u+x];if(g!==t[d+x]||g!==t[p+x]){f=!0;break}}}if(f){if(o!==s){e[s]=e[o];let u=o*i,d=s*i;for(let p=0;p!==i;++p)t[d+p]=t[u+p]}++s}}if(a>0){e[s]=e[a];for(let o=a*i,f=s*i,l=0;l!==i;++l)t[f+l]=t[o+l];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};bn.prototype.ValueTypeName="";bn.prototype.TimeBufferType=Float32Array;bn.prototype.ValueBufferType=Float32Array;bn.prototype.DefaultInterpolation=ao;var Zi=class extends bn{constructor(e,t,i){super(e,t,i)}};Zi.prototype.ValueTypeName="bool";Zi.prototype.ValueBufferType=Array;Zi.prototype.DefaultInterpolation=Pa;Zi.prototype.InterpolantFactoryMethodLinear=void 0;Zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Mo=class extends bn{constructor(e,t,i,r){super(e,t,i,r)}};Mo.prototype.ValueTypeName="color";var So=class extends bn{constructor(e,t,i,r){super(e,t,i,r)}};So.prototype.ValueTypeName="number";var bo=class extends vr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,f=(i-t)/(r-t),l=e*o;for(let c=l+o;l!==c;l+=4)Gn.slerpFlat(a,0,s,l-o,s,l,f);return a}},Ja=class extends bn{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new bo(this.times,this.values,this.getValueSize(),e)}};Ja.prototype.ValueTypeName="quaternion";Ja.prototype.InterpolantFactoryMethodSmooth=void 0;var Ji=class extends bn{constructor(e,t,i){super(e,t,i)}};Ji.prototype.ValueTypeName="string";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=Pa;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var wo=class extends bn{constructor(e,t,i,r){super(e,t,i,r)}};wo.prototype.ValueTypeName="vector";var To=class{constructor(e,t,i){let r=this,a=!1,s=0,o=0,f,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(c){o++,a===!1&&r.onStart!==void 0&&r.onStart(c,s,o),a=!0},this.itemEnd=function(c){s++,r.onProgress!==void 0&&r.onProgress(c,s,o),s===o&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(c){r.onError!==void 0&&r.onError(c)},this.resolveURL=function(c){return f?f(c):c},this.setURLModifier=function(c){return f=c,this},this.addHandler=function(c,u){return l.push(c,u),this},this.removeHandler=function(c){let u=l.indexOf(c);return u!==-1&&l.splice(u,2),this},this.getHandler=function(c){for(let u=0,d=l.length;u<d;u+=2){let p=l[u],x=l[u+1];if(p.global&&(p.lastIndex=0),p.test(c))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},qd=new To,Ao=class{constructor(e){this.manager=e!==void 0?e:qd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,a){i.load(e,r,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Ao.DEFAULT_MATERIAL_NAME="__DEFAULT";var ta=class extends Qt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ve(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ti=class extends ta{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Qt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ve(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Pf=new ot,$u=new U,ju=new U,Eo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ze(512,512),this.mapType=Wn,this.map=null,this.mapPass=null,this.matrix=new ot,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xi,this._frameExtents=new Ze(1,1),this._viewportCount=1,this._viewports=[new ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;$u.setFromMatrixPosition(e.matrixWorld),t.position.copy($u),ju.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ju),t.updateMatrixWorld(),Pf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Pf,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Pf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Qu=new ot,Ra=new U,If=new U,Bf=class extends Eo{constructor(){super(new kt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ze(4,2),this._viewportCount=6,this._viewports=[new ft(2,1,1,1),new ft(0,1,1,1),new ft(3,1,1,1),new ft(1,1,1,1),new ft(3,0,1,1),new ft(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,r=this.matrix,a=e.distance||i.far;a!==i.far&&(i.far=a,i.updateProjectionMatrix()),Ra.setFromMatrixPosition(e.matrixWorld),i.position.copy(Ra),If.copy(i.position),If.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(If),i.updateMatrixWorld(),r.makeTranslation(-Ra.x,-Ra.y,-Ra.z),Qu.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Qu,i.coordinateSystem,i.reversedDepth)}},Ka=class extends ta{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Bf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},$a=class extends xr{constructor(e=-1,t=1,i=1,r=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=i-e,s=i+e,o=r+t,f=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,s=a+l*this.view.width,o-=c*this.view.offsetY,f=o-c*this.view.height}this.projectionMatrix.makeOrthographic(a,s,o,f,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Of=class extends Eo{constructor(){super(new $a(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ai=class extends ta{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Qt.DEFAULT_UP),this.updateMatrix(),this.target=new Qt,this.shadow=new Of}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Co=class extends kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var rc="\\[\\]\\.:\\/",Xp=new RegExp("["+rc+"]","g"),ac="[^"+rc+"]",Yp="[^"+rc.replace("\\.","")+"]",Zp=/((?:WC+[\/:])*)/.source.replace("WC",ac),Jp=/(WCOD+)?/.source.replace("WCOD",Yp),Kp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ac),$p=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ac),jp=new RegExp("^"+Zp+Jp+Kp+$p+"$"),Qp=["material","materials","bones","map"],zf=class{constructor(e,t,i){let r=i||Mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=i.length;r!==a;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Mt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Xp,"")}static parseTrackName(e){let t=jp.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let a=i.nodeName.substring(r+1);Qp.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(a){for(let s=0;s<a.length;s++){let o=a[s];if(o.name===t||o.uuid===t)return o;let f=i(o.children);if(f)return f}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,a=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===l){l=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let s=e[r];if(s===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let f=this.BindingType.Direct;if(a!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}f=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=a}else s.fromArray!==void 0&&s.toArray!==void 0?(f=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(f=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=r;this.getValue=this.GetterByBindingType[f],this.setValue=this.SetterByBindingTypeAndVersioning[f][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Mt.Composite=zf;Mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Mt.prototype.GetterByBindingType=[Mt.prototype._getValue_direct,Mt.prototype._getValue_array,Mt.prototype._getValue_arrayElement,Mt.prototype._getValue_toArray];Mt.prototype.SetterByBindingTypeAndVersioning=[[Mt.prototype._setValue_direct,Mt.prototype._setValue_direct_setNeedsUpdate,Mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_array,Mt.prototype._setValue_array_setNeedsUpdate,Mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_arrayElement,Mt.prototype._setValue_arrayElement_setNeedsUpdate,Mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_fromArray,Mt.prototype._setValue_fromArray_setNeedsUpdate,Mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var A_=new Float32Array(1);function sc(n,e,t,i){let r=em(i);switch(t){case Jf:return n*e;case Ho:return n*e/r.components*r.byteLength;case Go:return n*e/r.components*r.byteLength;case $f:return n*e*2/r.components*r.byteLength;case Wo:return n*e*2/r.components*r.byteLength;case Kf:return n*e*3/r.components*r.byteLength;case Un:return n*e*4/r.components*r.byteLength;case qo:return n*e*4/r.components*r.byteLength;case ts:case ns:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case is:case rs:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Yo:case Jo:return Math.max(n,16)*Math.max(e,8)/4;case Xo:case Zo:return Math.max(n,8)*Math.max(e,8)/2;case Ko:case $o:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case jo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Qo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case el:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case tl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case nl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case il:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case rl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case al:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case sl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case ol:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case ll:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case fl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case cl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case ul:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case dl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case hl:case pl:case ml:return Math.ceil(n/4)*Math.ceil(e/4)*16;case xl:case gl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case _l:case vl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function em(n){switch(n){case Wn:case qf:return{byteLength:1,components:1};case ia:case Xf:case ra:return{byteLength:2,components:1};case ko:case Vo:return{byteLength:2,components:4};case $i:case zo:case qn:return{byteLength:4,components:1};case Yf:case Zf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function mh(){let n=null,e=!1,t=null,i=null;function r(a,s){t(a,s),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){n=a}}}function nm(n){let e=new WeakMap;function t(o,f){let l=o.array,c=o.usage,u=l.byteLength,d=n.createBuffer();n.bindBuffer(f,d),n.bufferData(f,l,c),o.onUploadCallback();let p;if(l instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=n.SHORT;else if(l instanceof Uint32Array)p=n.UNSIGNED_INT;else if(l instanceof Int32Array)p=n.INT;else if(l instanceof Int8Array)p=n.BYTE;else if(l instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,f,l){let c=f.array,u=f.updateRanges;if(n.bindBuffer(l,o),u.length===0)n.bufferSubData(l,0,c);else{u.sort((p,x)=>p.start-x.start);let d=0;for(let p=1;p<u.length;p++){let x=u[d],g=u[p];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++d,u[d]=g)}u.length=d+1;for(let p=0,x=u.length;p<x;p++){let g=u[p];n.bufferSubData(l,g.start*c.BYTES_PER_ELEMENT,c,g.start,g.count)}f.clearUpdateRanges()}f.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let f=e.get(o);f&&(n.deleteBuffer(f.buffer),e.delete(o))}function s(o,f){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let c=e.get(o);(!c||c.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,f));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,f),l.version=o.version}}return{get:r,remove:a,update:s}}var im=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,rm=`#ifdef USE_ALPHAHASH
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
#endif`,am=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,sm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,om=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,lm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,fm=`#ifdef USE_AOMAP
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
#endif`,cm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,um=`#ifdef USE_BATCHING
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
#endif`,dm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,hm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,pm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,mm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,xm=`#ifdef USE_IRIDESCENCE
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
#endif`,gm=`#ifdef USE_BUMPMAP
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
#endif`,_m=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,vm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ym=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Mm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Sm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,bm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,wm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Tm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Am=`#define PI 3.141592653589793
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
} // validated`,Em=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Cm=`vec3 transformedNormal = objectNormal;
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
#endif`,Rm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Pm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Im=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Lm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Dm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Um=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Fm=`#ifdef USE_ENVMAP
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
#endif`,Nm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Bm=`#ifdef USE_ENVMAP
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
#endif`,Om=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zm=`#ifdef USE_ENVMAP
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
#endif`,km=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Vm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Hm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Gm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Wm=`#ifdef USE_GRADIENTMAP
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
}`,qm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Xm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ym=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Zm=`uniform bool receiveShadow;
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
#endif`,Jm=`#ifdef USE_ENVMAP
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
#endif`,Km=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$m=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,jm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Qm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ex=`PhysicalMaterial material;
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
#endif`,tx=`struct PhysicalMaterial {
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
}`,nx=`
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
#endif`,ix=`#if defined( RE_IndirectDiffuse )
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
#endif`,rx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ax=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,sx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ox=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,fx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,cx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ux=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,dx=`#if defined( USE_POINTS_UV )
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
#endif`,hx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,px=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,mx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,xx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,gx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_x=`#ifdef USE_MORPHTARGETS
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
#endif`,vx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Mx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Sx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Tx=`#ifdef USE_NORMALMAP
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
#endif`,Ax=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ex=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Cx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Rx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Px=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ix=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Lx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Dx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ux=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Fx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Nx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Bx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ox=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Vx=`float getShadowMask() {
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
}`,Hx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Gx=`#ifdef USE_SKINNING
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
#endif`,Wx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,qx=`#ifdef USE_SKINNING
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
#endif`,Xx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Yx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Zx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Jx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Kx=`#ifdef USE_TRANSMISSION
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
#endif`,$x=`#ifdef USE_TRANSMISSION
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
#endif`,jx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,e0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,t0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,n0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,i0=`uniform sampler2D t2D;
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
}`,r0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,a0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,s0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,o0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,l0=`#include <common>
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
}`,f0=`#if DEPTH_PACKING == 3200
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
}`,c0=`#define DISTANCE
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
}`,u0=`#define DISTANCE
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
}`,d0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,h0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,p0=`uniform float scale;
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
}`,m0=`uniform vec3 diffuse;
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
}`,x0=`#include <common>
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
}`,g0=`uniform vec3 diffuse;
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
}`,_0=`#define LAMBERT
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
}`,v0=`#define LAMBERT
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
}`,y0=`#define MATCAP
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
}`,M0=`#define MATCAP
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
}`,S0=`#define NORMAL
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
}`,b0=`#define NORMAL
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
}`,w0=`#define PHONG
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
}`,T0=`#define PHONG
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
}`,A0=`#define STANDARD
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
}`,E0=`#define STANDARD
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
}`,C0=`#define TOON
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
}`,R0=`#define TOON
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
}`,P0=`uniform float size;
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
}`,I0=`uniform vec3 diffuse;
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
}`,L0=`#include <common>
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
}`,D0=`uniform vec3 color;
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
}`,U0=`uniform float rotation;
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
}`,F0=`uniform vec3 diffuse;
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
}`,Je={alphahash_fragment:im,alphahash_pars_fragment:rm,alphamap_fragment:am,alphamap_pars_fragment:sm,alphatest_fragment:om,alphatest_pars_fragment:lm,aomap_fragment:fm,aomap_pars_fragment:cm,batching_pars_vertex:um,batching_vertex:dm,begin_vertex:hm,beginnormal_vertex:pm,bsdfs:mm,iridescence_fragment:xm,bumpmap_pars_fragment:gm,clipping_planes_fragment:_m,clipping_planes_pars_fragment:vm,clipping_planes_pars_vertex:ym,clipping_planes_vertex:Mm,color_fragment:Sm,color_pars_fragment:bm,color_pars_vertex:wm,color_vertex:Tm,common:Am,cube_uv_reflection_fragment:Em,defaultnormal_vertex:Cm,displacementmap_pars_vertex:Rm,displacementmap_vertex:Pm,emissivemap_fragment:Im,emissivemap_pars_fragment:Lm,colorspace_fragment:Dm,colorspace_pars_fragment:Um,envmap_fragment:Fm,envmap_common_pars_fragment:Nm,envmap_pars_fragment:Bm,envmap_pars_vertex:Om,envmap_physical_pars_fragment:Jm,envmap_vertex:zm,fog_vertex:km,fog_pars_vertex:Vm,fog_fragment:Hm,fog_pars_fragment:Gm,gradientmap_pars_fragment:Wm,lightmap_pars_fragment:qm,lights_lambert_fragment:Xm,lights_lambert_pars_fragment:Ym,lights_pars_begin:Zm,lights_toon_fragment:Km,lights_toon_pars_fragment:$m,lights_phong_fragment:jm,lights_phong_pars_fragment:Qm,lights_physical_fragment:ex,lights_physical_pars_fragment:tx,lights_fragment_begin:nx,lights_fragment_maps:ix,lights_fragment_end:rx,logdepthbuf_fragment:ax,logdepthbuf_pars_fragment:sx,logdepthbuf_pars_vertex:ox,logdepthbuf_vertex:lx,map_fragment:fx,map_pars_fragment:cx,map_particle_fragment:ux,map_particle_pars_fragment:dx,metalnessmap_fragment:hx,metalnessmap_pars_fragment:px,morphinstance_vertex:mx,morphcolor_vertex:xx,morphnormal_vertex:gx,morphtarget_pars_vertex:_x,morphtarget_vertex:vx,normal_fragment_begin:yx,normal_fragment_maps:Mx,normal_pars_fragment:Sx,normal_pars_vertex:bx,normal_vertex:wx,normalmap_pars_fragment:Tx,clearcoat_normal_fragment_begin:Ax,clearcoat_normal_fragment_maps:Ex,clearcoat_pars_fragment:Cx,iridescence_pars_fragment:Rx,opaque_fragment:Px,packing:Ix,premultiplied_alpha_fragment:Lx,project_vertex:Dx,dithering_fragment:Ux,dithering_pars_fragment:Fx,roughnessmap_fragment:Nx,roughnessmap_pars_fragment:Bx,shadowmap_pars_fragment:Ox,shadowmap_pars_vertex:zx,shadowmap_vertex:kx,shadowmask_pars_fragment:Vx,skinbase_vertex:Hx,skinning_pars_vertex:Gx,skinning_vertex:Wx,skinnormal_vertex:qx,specularmap_fragment:Xx,specularmap_pars_fragment:Yx,tonemapping_fragment:Zx,tonemapping_pars_fragment:Jx,transmission_fragment:Kx,transmission_pars_fragment:$x,uv_pars_fragment:jx,uv_pars_vertex:Qx,uv_vertex:e0,worldpos_vertex:t0,background_vert:n0,background_frag:i0,backgroundCube_vert:r0,backgroundCube_frag:a0,cube_vert:s0,cube_frag:o0,depth_vert:l0,depth_frag:f0,distanceRGBA_vert:c0,distanceRGBA_frag:u0,equirect_vert:d0,equirect_frag:h0,linedashed_vert:p0,linedashed_frag:m0,meshbasic_vert:x0,meshbasic_frag:g0,meshlambert_vert:_0,meshlambert_frag:v0,meshmatcap_vert:y0,meshmatcap_frag:M0,meshnormal_vert:S0,meshnormal_frag:b0,meshphong_vert:w0,meshphong_frag:T0,meshphysical_vert:A0,meshphysical_frag:E0,meshtoon_vert:C0,meshtoon_frag:R0,points_vert:P0,points_frag:I0,shadow_vert:L0,shadow_frag:D0,sprite_vert:U0,sprite_frag:F0},pe={common:{diffuse:{value:new Ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ge}},envmap:{envMap:{value:null},envMapRotation:{value:new Ge},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ge},normalScale:{value:new Ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ve(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0},uvTransform:{value:new Ge}},sprite:{diffuse:{value:new Ve(16777215)},opacity:{value:1},center:{value:new Ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}}},si={basic:{uniforms:tn([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:tn([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new Ve(0)}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:tn([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new Ve(0)},specular:{value:new Ve(1118481)},shininess:{value:30}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:tn([pe.common,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.roughnessmap,pe.metalnessmap,pe.fog,pe.lights,{emissive:{value:new Ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:tn([pe.common,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.gradientmap,pe.fog,pe.lights,{emissive:{value:new Ve(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:tn([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:tn([pe.points,pe.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:tn([pe.common,pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:tn([pe.common,pe.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:tn([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:tn([pe.sprite,pe.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ge}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distanceRGBA:{uniforms:tn([pe.common,pe.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distanceRGBA_vert,fragmentShader:Je.distanceRGBA_frag},shadow:{uniforms:tn([pe.lights,pe.fog,{color:{value:new Ve(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};si.physical={uniforms:tn([si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ge},clearcoatNormalScale:{value:new Ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ge},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ge},sheen:{value:0},sheenColor:{value:new Ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ge},transmissionSamplerSize:{value:new Ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ge},attenuationDistance:{value:0},attenuationColor:{value:new Ve(0)},specularColor:{value:new Ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ge},anisotropyVector:{value:new Ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ge}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};var yl={r:0,b:0,g:0},br=new Sn,N0=new ot;function B0(n,e,t,i,r,a,s){let o=new Ve(0),f=a===!0?0:1,l,c,u=null,d=0,p=null;function x(b){let y=b.isScene===!0?b.background:null;return y&&y.isTexture&&(y=(b.backgroundBlurriness>0?t:e).get(y)),y}function g(b){let y=!1,R=x(b);R===null?h(o,f):R&&R.isColor&&(h(R,1),y=!0);let C=n.xr.getEnvironmentBlendMode();C==="additive"?i.buffers.color.setClear(0,0,0,1,s):C==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,s),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(b,y){let R=x(y);R&&(R.isCubeTexture||R.mapping===Qa)?(c===void 0&&(c=new Ct(new ni(1,1,1),new Yt({name:"BackgroundCubeMaterial",uniforms:Sr(si.backgroundCube.uniforms),vertexShader:si.backgroundCube.vertexShader,fragmentShader:si.backgroundCube.fragmentShader,side:Vt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(C,T,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(c)),br.copy(y.backgroundRotation),br.x*=-1,br.y*=-1,br.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(br.y*=-1,br.z*=-1),c.material.uniforms.envMap.value=R,c.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(N0.makeRotationFromEuler(br)),c.material.toneMapped=it.getTransfer(R.colorSpace)!==ct,(u!==R||d!==R.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,u=R,d=R.version,p=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):R&&R.isTexture&&(l===void 0&&(l=new Ct(new wi(2,2),new Yt({name:"BackgroundMaterial",uniforms:Sr(si.background.uniforms),vertexShader:si.background.vertexShader,fragmentShader:si.background.fragmentShader,side:Si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=R,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=it.getTransfer(R.colorSpace)!==ct,R.matrixAutoUpdate===!0&&R.updateMatrix(),l.material.uniforms.uvTransform.value.copy(R.matrix),(u!==R||d!==R.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,u=R,d=R.version,p=n.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function h(b,y){b.getRGB(yl,ic(n)),i.buffers.color.setClear(yl.r,yl.g,yl.b,y,s)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(b,y=1){o.set(b),f=y,h(o,f)},getClearAlpha:function(){return f},setClearAlpha:function(b){f=b,h(o,f)},render:g,addToRenderList:m,dispose:S}}function O0(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null),a=r,s=!1;function o(v,E,P,O,F){let G=!1,V=u(O,P,E);a!==V&&(a=V,l(a.object)),G=p(v,O,P,F),G&&x(v,O,P,F),F!==null&&e.update(F,n.ELEMENT_ARRAY_BUFFER),(G||s)&&(s=!1,y(v,E,P,O),F!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function f(){return n.createVertexArray()}function l(v){return n.bindVertexArray(v)}function c(v){return n.deleteVertexArray(v)}function u(v,E,P){let O=P.wireframe===!0,F=i[v.id];F===void 0&&(F={},i[v.id]=F);let G=F[E.id];G===void 0&&(G={},F[E.id]=G);let V=G[O];return V===void 0&&(V=d(f()),G[O]=V),V}function d(v){let E=[],P=[],O=[];for(let F=0;F<t;F++)E[F]=0,P[F]=0,O[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:P,attributeDivisors:O,object:v,attributes:{},index:null}}function p(v,E,P,O){let F=a.attributes,G=E.attributes,V=0,k=P.getAttributes();for(let B in k)if(k[B].location>=0){let oe=F[B],ee=G[B];if(ee===void 0&&(B==="instanceMatrix"&&v.instanceMatrix&&(ee=v.instanceMatrix),B==="instanceColor"&&v.instanceColor&&(ee=v.instanceColor)),oe===void 0||oe.attribute!==ee||ee&&oe.data!==ee.data)return!0;V++}return a.attributesNum!==V||a.index!==O}function x(v,E,P,O){let F={},G=E.attributes,V=0,k=P.getAttributes();for(let B in k)if(k[B].location>=0){let oe=G[B];oe===void 0&&(B==="instanceMatrix"&&v.instanceMatrix&&(oe=v.instanceMatrix),B==="instanceColor"&&v.instanceColor&&(oe=v.instanceColor));let ee={};ee.attribute=oe,oe&&oe.data&&(ee.data=oe.data),F[B]=ee,V++}a.attributes=F,a.attributesNum=V,a.index=O}function g(){let v=a.newAttributes;for(let E=0,P=v.length;E<P;E++)v[E]=0}function m(v){h(v,0)}function h(v,E){let P=a.newAttributes,O=a.enabledAttributes,F=a.attributeDivisors;P[v]=1,O[v]===0&&(n.enableVertexAttribArray(v),O[v]=1),F[v]!==E&&(n.vertexAttribDivisor(v,E),F[v]=E)}function S(){let v=a.newAttributes,E=a.enabledAttributes;for(let P=0,O=E.length;P<O;P++)E[P]!==v[P]&&(n.disableVertexAttribArray(P),E[P]=0)}function b(v,E,P,O,F,G,V){V===!0?n.vertexAttribIPointer(v,E,P,F,G):n.vertexAttribPointer(v,E,P,O,F,G)}function y(v,E,P,O){g();let F=O.attributes,G=P.getAttributes(),V=E.defaultAttributeValues;for(let k in G){let B=G[k];if(B.location>=0){let te=F[k];if(te===void 0&&(k==="instanceMatrix"&&v.instanceMatrix&&(te=v.instanceMatrix),k==="instanceColor"&&v.instanceColor&&(te=v.instanceColor)),te!==void 0){let oe=te.normalized,ee=te.itemSize,ye=e.get(te);if(ye===void 0)continue;let K=ye.buffer,le=ye.type,ce=ye.bytesPerElement,W=le===n.INT||le===n.UNSIGNED_INT||te.gpuType===zo;if(te.isInterleavedBufferAttribute){let q=te.data,j=q.stride,Me=te.offset;if(q.isInstancedInterleavedBuffer){for(let ve=0;ve<B.locationSize;ve++)h(B.location+ve,q.meshPerAttribute);v.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let ve=0;ve<B.locationSize;ve++)m(B.location+ve);n.bindBuffer(n.ARRAY_BUFFER,K);for(let ve=0;ve<B.locationSize;ve++)b(B.location+ve,ee/B.locationSize,le,oe,j*ce,(Me+ee/B.locationSize*ve)*ce,W)}else{if(te.isInstancedBufferAttribute){for(let q=0;q<B.locationSize;q++)h(B.location+q,te.meshPerAttribute);v.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let q=0;q<B.locationSize;q++)m(B.location+q);n.bindBuffer(n.ARRAY_BUFFER,K);for(let q=0;q<B.locationSize;q++)b(B.location+q,ee/B.locationSize,le,oe,ee*ce,ee/B.locationSize*q*ce,W)}}else if(V!==void 0){let oe=V[k];if(oe!==void 0)switch(oe.length){case 2:n.vertexAttrib2fv(B.location,oe);break;case 3:n.vertexAttrib3fv(B.location,oe);break;case 4:n.vertexAttrib4fv(B.location,oe);break;default:n.vertexAttrib1fv(B.location,oe)}}}}S()}function R(){I();for(let v in i){let E=i[v];for(let P in E){let O=E[P];for(let F in O)c(O[F].object),delete O[F];delete E[P]}delete i[v]}}function C(v){if(i[v.id]===void 0)return;let E=i[v.id];for(let P in E){let O=E[P];for(let F in O)c(O[F].object),delete O[F];delete E[P]}delete i[v.id]}function T(v){for(let E in i){let P=i[E];if(P[v.id]===void 0)continue;let O=P[v.id];for(let F in O)c(O[F].object),delete O[F];delete P[v.id]}}function I(){_(),s=!0,a!==r&&(a=r,l(a.object))}function _(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:I,resetDefaultState:_,dispose:R,releaseStatesOfGeometry:C,releaseStatesOfProgram:T,initAttributes:g,enableAttribute:m,disableUnusedAttributes:S}}function z0(n,e,t){let i;function r(l){i=l}function a(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function s(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let p=0;for(let x=0;x<u;x++)p+=c[x];t.update(p,i,1)}function f(l,c,u,d){if(u===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let x=0;x<l.length;x++)s(l[x],c[x],d[x]);else{p.multiDrawArraysInstancedWEBGL(i,l,0,c,0,d,0,u);let x=0;for(let g=0;g<u;g++)x+=c[g]*d[g];t.update(x,i,1)}}this.setMode=r,this.render=a,this.renderInstances=s,this.renderMultiDraw=o,this.renderMultiDrawInstances=f}function k0(n,e,t,i){let r;function a(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function s(T){return!(T!==Un&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){let I=T===ra&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==Wn&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==qn&&!I)}function f(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",c=f(l);c!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",c,"instead."),l=c);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),h=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=x>0,C=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:f,textureFormatReadable:s,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:x,maxTextureSize:g,maxCubemapSize:m,maxAttributes:h,maxVertexUniforms:S,maxVaryings:b,maxFragmentUniforms:y,vertexTextures:R,maxSamples:C}}function V0(n){let e=this,t=null,i=0,r=!1,a=!1,s=new jn,o=new Ge,f={value:null,needsUpdate:!1};this.uniform=f,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||i!==0||r;return r=d,i=u.length,p},this.beginShadows=function(){a=!0,c(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(u,d){t=c(u,d,0)},this.setState=function(u,d,p){let x=u.clippingPlanes,g=u.clipIntersection,m=u.clipShadows,h=n.get(u);if(!r||x===null||x.length===0||a&&!m)a?c(null):l();else{let S=a?0:i,b=S*4,y=h.clippingState||null;f.value=y,y=c(x,d,b,p);for(let R=0;R!==b;++R)y[R]=t[R];h.clippingState=y,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=S}};function l(){f.value!==t&&(f.value=t,f.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function c(u,d,p,x){let g=u!==null?u.length:0,m=null;if(g!==0){if(m=f.value,x!==!0||m===null){let h=p+g*4,S=d.matrixWorldInverse;o.getNormalMatrix(S),(m===null||m.length<h)&&(m=new Float32Array(h));for(let b=0,y=p;b!==g;++b,y+=4)s.copy(u[b]).applyMatrix4(S,o),s.normal.toArray(m,y),m[y+3]=s.constant}f.value=m,f.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}function H0(n){let e=new WeakMap;function t(s,o){return o===No?s.mapping=yr:o===Bo&&(s.mapping=Mr),s}function i(s){if(s&&s.isTexture){let o=s.mapping;if(o===No||o===Bo)if(e.has(s)){let f=e.get(s).texture;return t(f,s.mapping)}else{let f=s.image;if(f&&f.height>0){let l=new ho(f.height);return l.fromEquirectangularTexture(n,s),e.set(s,l),s.addEventListener("dispose",r),t(l.texture,s.mapping)}else return null}}return s}function r(s){let o=s.target;o.removeEventListener("dispose",r);let f=e.get(o);f!==void 0&&(e.delete(o),f.dispose())}function a(){e=new WeakMap}return{get:i,dispose:a}}var la=4,Xd=[.125,.215,.35,.446,.526,.582],Ar=20,oc=new $a,Yd=new Ve,lc=null,fc=0,cc=0,uc=!1,Tr=(1+Math.sqrt(5))/2,oa=1/Tr,Zd=[new U(-Tr,oa,0),new U(Tr,oa,0),new U(-oa,0,Tr),new U(oa,0,Tr),new U(0,Tr,-oa),new U(0,Tr,oa),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],G0=new U,bl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,a={}){let{size:s=256,position:o=G0}=a;lc=this._renderer.getRenderTarget(),fc=this._renderer.getActiveCubeFace(),cc=this._renderer.getActiveMipmapLevel(),uc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(s);let f=this._allocateTargets();return f.depthBuffer=!0,this._sceneToCubeUV(e,i,r,f,o),t>0&&this._blur(f,0,0,t),this._applyPMREM(f),this._cleanup(f),f}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$d(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Kd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(lc,fc,cc),this._renderer.xr.enabled=uc,e.scissorTest=!1,Ml(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===yr||e.mapping===Mr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),lc=this._renderer.getRenderTarget(),fc=this._renderer.getActiveCubeFace(),cc=this._renderer.getActiveMipmapLevel(),uc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Hn,minFilter:Hn,generateMipmaps:!1,type:ra,format:Un,colorSpace:mr,depthBuffer:!1},r=Jd(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Jd(e,t,i);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=W0(a)),this._blurMaterial=q0(a,e,t)}return r}_compileMaterial(e){let t=new Ct(this._lodPlanes[0],e);this._renderer.compile(t,oc)}_sceneToCubeUV(e,t,i,r,a){let f=new kt(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,p=u.toneMapping;u.getClearColor(Yd),u.toneMapping=Ci,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null));let g=new ti({name:"PMREM.Background",side:Vt,depthWrite:!1,depthTest:!1}),m=new Ct(new ni,g),h=!1,S=e.background;S?S.isColor&&(g.color.copy(S),e.background=null,h=!0):(g.color.copy(Yd),h=!0);for(let b=0;b<6;b++){let y=b%3;y===0?(f.up.set(0,l[b],0),f.position.set(a.x,a.y,a.z),f.lookAt(a.x+c[b],a.y,a.z)):y===1?(f.up.set(0,0,l[b]),f.position.set(a.x,a.y,a.z),f.lookAt(a.x,a.y+c[b],a.z)):(f.up.set(0,l[b],0),f.position.set(a.x,a.y,a.z),f.lookAt(a.x,a.y,a.z+c[b]));let R=this._cubeSize;Ml(r,y*R,b>2?R:0,R,R),u.setRenderTarget(r),h&&u.render(m,f),u.render(e,f)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=p,u.autoClear=d,e.background=S}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===yr||e.mapping===Mr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=$d()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Kd());let a=r?this._cubemapMaterial:this._equirectMaterial,s=new Ct(this._lodPlanes[0],a),o=a.uniforms;o.envMap.value=e;let f=this._cubeSize;Ml(t,0,0,3*f,2*f),i.setRenderTarget(t),i.render(s,oc)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let a=1;a<r;a++){let s=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=Zd[(r-a-1)%Zd.length];this._blur(e,a-1,a,s,o)}t.autoClear=i}_blur(e,t,i,r,a){let s=this._pingPongRenderTarget;this._halfBlur(e,s,t,i,r,"latitudinal",a),this._halfBlur(s,e,i,i,r,"longitudinal",a)}_halfBlur(e,t,i,r,a,s,o){let f=this._renderer,l=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=3,u=new Ct(this._lodPlanes[r],l),d=l.uniforms,p=this._sizeLods[i]-1,x=isFinite(a)?Math.PI/(2*p):2*Math.PI/(2*Ar-1),g=a/x,m=isFinite(a)?1+Math.floor(c*g):Ar;m>Ar&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ar}`);let h=[],S=0;for(let T=0;T<Ar;++T){let I=T/g,_=Math.exp(-I*I/2);h.push(_),T===0?S+=_:T<m&&(S+=2*_)}for(let T=0;T<h.length;T++)h[T]=h[T]/S;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=h,d.latitudinal.value=s==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:b}=this;d.dTheta.value=x,d.mipInt.value=b-i;let y=this._sizeLods[r],R=3*y*(r>b-la?r-b+la:0),C=4*(this._cubeSize-y);Ml(t,R,C,3*y,2*y),f.setRenderTarget(t),f.render(u,oc)}};function W0(n){let e=[],t=[],i=[],r=n,a=n-la+1+Xd.length;for(let s=0;s<a;s++){let o=Math.pow(2,r);t.push(o);let f=1/o;s>n-la?f=Xd[s-n+la-1]:s===0&&(f=0),i.push(f);let l=1/(o-2),c=-l,u=1+l,d=[c,c,u,c,u,u,c,c,u,u,c,u],p=6,x=6,g=3,m=2,h=1,S=new Float32Array(g*x*p),b=new Float32Array(m*x*p),y=new Float32Array(h*x*p);for(let C=0;C<p;C++){let T=C%3*2/3-1,I=C>2?0:-1,_=[T,I,0,T+2/3,I,0,T+2/3,I+1,0,T,I,0,T+2/3,I+1,0,T,I+1,0];S.set(_,g*x*C),b.set(d,m*x*C);let v=[C,C,C,C,C,C];y.set(v,h*x*C)}let R=new fn;R.setAttribute("position",new pn(S,g)),R.setAttribute("uv",new pn(b,m)),R.setAttribute("faceIndex",new pn(y,h)),e.push(R),r>la&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Jd(n,e,t){let i=new Dn(n,e,t);return i.texture.mapping=Qa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ml(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function q0(n,e,t){let i=new Float32Array(Ar),r=new U(0,1,0);return new Yt({name:"SphericalGaussianBlur",defines:{n:Ar,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Mc(),fragmentShader:`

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
		`,blending:Ei,depthTest:!1,depthWrite:!1})}function Kd(){return new Yt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Mc(),fragmentShader:`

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
		`,blending:Ei,depthTest:!1,depthWrite:!1})}function $d(){return new Yt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Mc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ei,depthTest:!1,depthWrite:!1})}function Mc(){return`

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
	`}function X0(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let f=o.mapping,l=f===No||f===Bo,c=f===yr||f===Mr;if(l||c){let u=e.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new bl(n)),u=l?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let p=o.image;return l&&p&&p.height>0||c&&p&&r(p)?(t===null&&(t=new bl(n)),u=l?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",a),u.texture):null}}}return o}function r(o){let f=0,l=6;for(let c=0;c<l;c++)o[c]!==void 0&&f++;return f===l}function a(o){let f=o.target;f.removeEventListener("dispose",a);let l=e.get(f);l!==void 0&&(e.delete(f),l.dispose())}function s(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:s}}function Y0(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&jr("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Z0(n,e,t,i){let r={},a=new WeakMap;function s(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let x in d.attributes)e.remove(d.attributes[x]);d.removeEventListener("dispose",s),delete r[d.id];let p=a.get(d);p&&(e.remove(p),a.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return r[d.id]===!0||(d.addEventListener("dispose",s),r[d.id]=!0,t.memory.geometries++),d}function f(u){let d=u.attributes;for(let p in d)e.update(d[p],n.ARRAY_BUFFER)}function l(u){let d=[],p=u.index,x=u.attributes.position,g=0;if(p!==null){let S=p.array;g=p.version;for(let b=0,y=S.length;b<y;b+=3){let R=S[b+0],C=S[b+1],T=S[b+2];d.push(R,C,C,T,T,R)}}else if(x!==void 0){let S=x.array;g=x.version;for(let b=0,y=S.length/3-1;b<y;b+=3){let R=b+0,C=b+1,T=b+2;d.push(R,C,C,T,T,R)}}else return;let m=new(nc(d)?Ba:Na)(d,1);m.version=g;let h=a.get(u);h&&e.remove(h),a.set(u,m)}function c(u){let d=a.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&l(u)}else l(u);return a.get(u)}return{get:o,update:f,getWireframeAttribute:c}}function J0(n,e,t){let i;function r(d){i=d}let a,s;function o(d){a=d.type,s=d.bytesPerElement}function f(d,p){n.drawElements(i,p,a,d*s),t.update(p,i,1)}function l(d,p,x){x!==0&&(n.drawElementsInstanced(i,p,a,d*s,x),t.update(p,i,x))}function c(d,p,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,a,d,0,x);let m=0;for(let h=0;h<x;h++)m+=p[h];t.update(m,i,1)}function u(d,p,x,g){if(x===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let h=0;h<d.length;h++)l(d[h]/s,p[h],g[h]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,a,d,0,g,0,x);let h=0;for(let S=0;S<x;S++)h+=p[S]*g[S];t.update(h,i,1)}}this.setMode=r,this.setIndex=o,this.render=f,this.renderInstances=l,this.renderMultiDraw=c,this.renderMultiDrawInstances=u}function K0(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,s,o){switch(t.calls++,s){case n.TRIANGLES:t.triangles+=o*(a/3);break;case n.LINES:t.lines+=o*(a/2);break;case n.LINE_STRIP:t.lines+=o*(a-1);break;case n.LINE_LOOP:t.lines+=o*a;break;case n.POINTS:t.points+=o*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",s);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function $0(n,e,t){let i=new WeakMap,r=new ft;function a(s,o,f){let l=s.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=c!==void 0?c.length:0,d=i.get(o);if(d===void 0||d.count!==u){let _=function(){T.dispose(),i.delete(o),o.removeEventListener("dispose",_)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],h=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],b=0;p===!0&&(b=1),x===!0&&(b=2),g===!0&&(b=3);let y=o.attributes.position.count*b,R=1;y>e.maxTextureSize&&(R=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let C=new Float32Array(y*R*4*u),T=new Ua(C,y,R,u);T.type=qn,T.needsUpdate=!0;let I=b*4;for(let v=0;v<u;v++){let E=m[v],P=h[v],O=S[v],F=y*R*4*v;for(let G=0;G<E.count;G++){let V=G*I;p===!0&&(r.fromBufferAttribute(E,G),C[F+V+0]=r.x,C[F+V+1]=r.y,C[F+V+2]=r.z,C[F+V+3]=0),x===!0&&(r.fromBufferAttribute(P,G),C[F+V+4]=r.x,C[F+V+5]=r.y,C[F+V+6]=r.z,C[F+V+7]=0),g===!0&&(r.fromBufferAttribute(O,G),C[F+V+8]=r.x,C[F+V+9]=r.y,C[F+V+10]=r.z,C[F+V+11]=O.itemSize===4?r.w:1)}}d={count:u,texture:T,size:new Ze(y,R)},i.set(o,d),o.addEventListener("dispose",_)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)f.getUniforms().setValue(n,"morphTexture",s.morphTexture,t);else{let p=0;for(let g=0;g<l.length;g++)p+=l[g];let x=o.morphTargetsRelative?1:1-p;f.getUniforms().setValue(n,"morphTargetBaseInfluence",x),f.getUniforms().setValue(n,"morphTargetInfluences",l)}f.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),f.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:a}}function j0(n,e,t,i){let r=new WeakMap;function a(f){let l=i.render.frame,c=f.geometry,u=e.get(f,c);if(r.get(u)!==l&&(e.update(u),r.set(u,l)),f.isInstancedMesh&&(f.hasEventListener("dispose",o)===!1&&f.addEventListener("dispose",o),r.get(f)!==l&&(t.update(f.instanceMatrix,n.ARRAY_BUFFER),f.instanceColor!==null&&t.update(f.instanceColor,n.ARRAY_BUFFER),r.set(f,l))),f.isSkinnedMesh){let d=f.skeleton;r.get(d)!==l&&(d.update(),r.set(d,l))}return u}function s(){r=new WeakMap}function o(f){let l=f.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:a,dispose:s}}var xh=new ln,jd=new gr(1,1),gh=new Ua,_h=new fo,vh=new Oa,Qd=[],eh=[],th=new Float32Array(16),nh=new Float32Array(9),ih=new Float32Array(4);function ca(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,a=Qd[r];if(a===void 0&&(a=new Float32Array(r),Qd[r]=a),e!==0){i.toArray(a,0);for(let s=1,o=0;s!==e;++s)o+=t,n[s].toArray(a,o)}return a}function Ht(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Gt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Tl(n,e){let t=eh[e];t===void 0&&(t=new Int32Array(e),eh[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Q0(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function eg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;n.uniform2fv(this.addr,e),Gt(t,e)}}function tg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ht(t,e))return;n.uniform3fv(this.addr,e),Gt(t,e)}}function ng(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;n.uniform4fv(this.addr,e),Gt(t,e)}}function ig(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ht(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Gt(t,e)}else{if(Ht(t,i))return;ih.set(i),n.uniformMatrix2fv(this.addr,!1,ih),Gt(t,i)}}function rg(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ht(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Gt(t,e)}else{if(Ht(t,i))return;nh.set(i),n.uniformMatrix3fv(this.addr,!1,nh),Gt(t,i)}}function ag(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ht(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Gt(t,e)}else{if(Ht(t,i))return;th.set(i),n.uniformMatrix4fv(this.addr,!1,th),Gt(t,i)}}function sg(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function og(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;n.uniform2iv(this.addr,e),Gt(t,e)}}function lg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;n.uniform3iv(this.addr,e),Gt(t,e)}}function fg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;n.uniform4iv(this.addr,e),Gt(t,e)}}function cg(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function ug(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;n.uniform2uiv(this.addr,e),Gt(t,e)}}function dg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;n.uniform3uiv(this.addr,e),Gt(t,e)}}function hg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;n.uniform4uiv(this.addr,e),Gt(t,e)}}function pg(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let a;this.type===n.SAMPLER_2D_SHADOW?(jd.compareFunction=Qf,a=jd):a=xh,t.setTexture2D(e||a,r)}function mg(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||_h,r)}function xg(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||vh,r)}function gg(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||gh,r)}function _g(n){switch(n){case 5126:return Q0;case 35664:return eg;case 35665:return tg;case 35666:return ng;case 35674:return ig;case 35675:return rg;case 35676:return ag;case 5124:case 35670:return sg;case 35667:case 35671:return og;case 35668:case 35672:return lg;case 35669:case 35673:return fg;case 5125:return cg;case 36294:return ug;case 36295:return dg;case 36296:return hg;case 35678:case 36198:case 36298:case 36306:case 35682:return pg;case 35679:case 36299:case 36307:return mg;case 35680:case 36300:case 36308:case 36293:return xg;case 36289:case 36303:case 36311:case 36292:return gg}}function vg(n,e){n.uniform1fv(this.addr,e)}function yg(n,e){let t=ca(e,this.size,2);n.uniform2fv(this.addr,t)}function Mg(n,e){let t=ca(e,this.size,3);n.uniform3fv(this.addr,t)}function Sg(n,e){let t=ca(e,this.size,4);n.uniform4fv(this.addr,t)}function bg(n,e){let t=ca(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function wg(n,e){let t=ca(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Tg(n,e){let t=ca(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Ag(n,e){n.uniform1iv(this.addr,e)}function Eg(n,e){n.uniform2iv(this.addr,e)}function Cg(n,e){n.uniform3iv(this.addr,e)}function Rg(n,e){n.uniform4iv(this.addr,e)}function Pg(n,e){n.uniform1uiv(this.addr,e)}function Ig(n,e){n.uniform2uiv(this.addr,e)}function Lg(n,e){n.uniform3uiv(this.addr,e)}function Dg(n,e){n.uniform4uiv(this.addr,e)}function Ug(n,e,t){let i=this.cache,r=e.length,a=Tl(t,r);Ht(i,a)||(n.uniform1iv(this.addr,a),Gt(i,a));for(let s=0;s!==r;++s)t.setTexture2D(e[s]||xh,a[s])}function Fg(n,e,t){let i=this.cache,r=e.length,a=Tl(t,r);Ht(i,a)||(n.uniform1iv(this.addr,a),Gt(i,a));for(let s=0;s!==r;++s)t.setTexture3D(e[s]||_h,a[s])}function Ng(n,e,t){let i=this.cache,r=e.length,a=Tl(t,r);Ht(i,a)||(n.uniform1iv(this.addr,a),Gt(i,a));for(let s=0;s!==r;++s)t.setTextureCube(e[s]||vh,a[s])}function Bg(n,e,t){let i=this.cache,r=e.length,a=Tl(t,r);Ht(i,a)||(n.uniform1iv(this.addr,a),Gt(i,a));for(let s=0;s!==r;++s)t.setTexture2DArray(e[s]||gh,a[s])}function Og(n){switch(n){case 5126:return vg;case 35664:return yg;case 35665:return Mg;case 35666:return Sg;case 35674:return bg;case 35675:return wg;case 35676:return Tg;case 5124:case 35670:return Ag;case 35667:case 35671:return Eg;case 35668:case 35672:return Cg;case 35669:case 35673:return Rg;case 5125:return Pg;case 36294:return Ig;case 36295:return Lg;case 36296:return Dg;case 35678:case 36198:case 36298:case 36306:case 35682:return Ug;case 35679:case 36299:case 36307:return Fg;case 35680:case 36300:case 36308:case 36293:return Ng;case 36289:case 36303:case 36311:case 36292:return Bg}}var hc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=_g(t.type)}},pc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Og(t.type)}},mc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let a=0,s=r.length;a!==s;++a){let o=r[a];o.setValue(e,t[o.id],i)}}},dc=/(\w+)(\])?(\[|\.)?/g;function rh(n,e){n.seq.push(e),n.map[e.id]=e}function zg(n,e,t){let i=n.name,r=i.length;for(dc.lastIndex=0;;){let a=dc.exec(i),s=dc.lastIndex,o=a[1],f=a[2]==="]",l=a[3];if(f&&(o=o|0),l===void 0||l==="["&&s+2===r){rh(t,l===void 0?new hc(o,n,e):new pc(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new mc(o),rh(t,u)),t=u}}}var fa=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let a=e.getActiveUniform(t,r),s=e.getUniformLocation(t,a.name);zg(a,s,this)}}setValue(e,t,i,r){let a=this.map[t];a!==void 0&&a.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let a=0,s=t.length;a!==s;++a){let o=t[a],f=i[o.id];f.needsUpdate!==!1&&o.setValue(e,f.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,a=e.length;r!==a;++r){let s=e[r];s.id in t&&i.push(s)}return i}};function ah(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var kg=37297,Vg=0;function Hg(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let s=r;s<a;s++){let o=s+1;i.push(`${o===e?">":" "} ${o}: ${t[s]}`)}return i.join(`
`)}var sh=new Ge;function Gg(n){it._getMatrix(sh,it.workingColorSpace,n);let e=`mat3( ${sh.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(n)){case Ia:return[e,"LinearTransferOETF"];case ct:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function oh(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),a=(n.getShaderInfoLog(e)||"").trim();if(i&&a==="")return"";let s=/ERROR: 0:(\d+)/.exec(a);if(s){let o=parseInt(s[1]);return t.toUpperCase()+`

`+a+`

`+Hg(n.getShaderSource(e),o)}else return a}function Wg(n,e){let t=Gg(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function qg(n,e){let t;switch(e){case bd:t="Linear";break;case wd:t="Reinhard";break;case Td:t="Cineon";break;case Ad:t="ACESFilmic";break;case Cd:t="AgX";break;case Rd:t="Neutral";break;case Ed:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Sl=new U;function Xg(){it.getLuminanceCoefficients(Sl);let n=Sl.x.toFixed(4),e=Sl.y.toFixed(4),t=Sl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Yg(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ss).join(`
`)}function Zg(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Jg(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let a=n.getActiveAttrib(e,r),s=a.name,o=1;a.type===n.FLOAT_MAT2&&(o=2),a.type===n.FLOAT_MAT3&&(o=3),a.type===n.FLOAT_MAT4&&(o=4),t[s]={type:a.type,location:n.getAttribLocation(e,s),locationSize:o}}return t}function ss(n){return n!==""}function lh(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function fh(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Kg=/^[ \t]*#include +<([\w\d./]+)>/gm;function xc(n){return n.replace(Kg,jg)}var $g=new Map;function jg(n,e){let t=Je[e];if(t===void 0){let i=$g.get(e);if(i!==void 0)t=Je[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return xc(t)}var Qg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ch(n){return n.replace(Qg,e1)}function e1(n,e,t,i){let r="";for(let a=parseInt(e);a<parseInt(t);a++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function uh(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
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
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function t1(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===ja?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===nd?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ai&&(e="SHADOWMAP_TYPE_VSM"),e}function n1(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case yr:case Mr:e="ENVMAP_TYPE_CUBE";break;case Qa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function i1(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Mr&&(e="ENVMAP_MODE_REFRACTION"),e}function r1(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Fo:e="ENVMAP_BLENDING_MULTIPLY";break;case Md:e="ENVMAP_BLENDING_MIX";break;case Sd:e="ENVMAP_BLENDING_ADD";break}return e}function a1(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function s1(n,e,t,i){let r=n.getContext(),a=t.defines,s=t.vertexShader,o=t.fragmentShader,f=t1(t),l=n1(t),c=i1(t),u=r1(t),d=a1(t),p=Yg(t),x=Zg(a),g=r.createProgram(),m,h,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(ss).join(`
`),m.length>0&&(m+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(ss).join(`
`),h.length>0&&(h+=`
`)):(m=[uh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ss).join(`
`),h=[uh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ci?"#define TONE_MAPPING":"",t.toneMapping!==Ci?Je.tonemapping_pars_fragment:"",t.toneMapping!==Ci?qg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,Wg("linearToOutputTexel",t.outputColorSpace),Xg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ss).join(`
`)),s=xc(s),s=lh(s,t),s=fh(s,t),o=xc(o),o=lh(o,t),o=fh(o,t),s=ch(s),o=ch(o),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,h=["#define varying in",t.glslVersion===tc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===tc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);let b=S+m+s,y=S+h+o,R=ah(r,r.VERTEX_SHADER,b),C=ah(r,r.FRAGMENT_SHADER,y);r.attachShader(g,R),r.attachShader(g,C),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function T(E){if(n.debug.checkShaderErrors){let P=r.getProgramInfoLog(g)||"",O=r.getShaderInfoLog(R)||"",F=r.getShaderInfoLog(C)||"",G=P.trim(),V=O.trim(),k=F.trim(),B=!0,te=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(B=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,g,R,C);else{let oe=oh(r,R,"vertex"),ee=oh(r,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+G+`
`+oe+`
`+ee)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(V===""||k==="")&&(te=!1);te&&(E.diagnostics={runnable:B,programLog:G,vertexShader:{log:V,prefix:m},fragmentShader:{log:k,prefix:h}})}r.deleteShader(R),r.deleteShader(C),I=new fa(r,g),_=Jg(r,g)}let I;this.getUniforms=function(){return I===void 0&&T(this),I};let _;this.getAttributes=function(){return _===void 0&&T(this),_};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=r.getProgramParameter(g,kg)),v},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Vg++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=R,this.fragmentShader=C,this}var o1=0,gc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),a=this._getShaderStage(i),s=this._getShaderCacheForMaterial(e);return s.has(r)===!1&&(s.add(r),r.usedTimes++),s.has(a)===!1&&(s.add(a),a.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new _c(e),t.set(e,i)),i}},_c=class{constructor(e){this.id=o1++,this.code=e,this.usedTimes=0}};function l1(n,e,t,i,r,a,s){let o=new Fa,f=new gc,l=new Set,c=[],u=r.logarithmicDepthBuffer,d=r.vertexTextures,p=r.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,v,E,P,O){let F=P.fog,G=O.geometry,V=_.isMeshStandardMaterial?P.environment:null,k=(_.isMeshStandardMaterial?t:e).get(_.envMap||V),B=k&&k.mapping===Qa?k.image.height:null,te=x[_.type];_.precision!==null&&(p=r.getMaxPrecision(_.precision),p!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",p,"instead."));let oe=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,ee=oe!==void 0?oe.length:0,ye=0;G.morphAttributes.position!==void 0&&(ye=1),G.morphAttributes.normal!==void 0&&(ye=2),G.morphAttributes.color!==void 0&&(ye=3);let K,le,ce,W;if(te){let lt=si[te];K=lt.vertexShader,le=lt.fragmentShader}else K=_.vertexShader,le=_.fragmentShader,f.update(_),ce=f.getVertexShaderID(_),W=f.getFragmentShaderID(_);let q=n.getRenderTarget(),j=n.state.buffers.depth.getReversed(),Me=O.isInstancedMesh===!0,ve=O.isBatchedMesh===!0,Ue=!!_.map,xt=!!_.matcap,L=!!k,nt=!!_.aoMap,Ce=!!_.lightMap,Se=!!_.bumpMap,de=!!_.normalMap,Qe=!!_.displacementMap,he=!!_.emissiveMap,Re=!!_.metalnessMap,Pt=!!_.roughnessMap,vt=_.anisotropy>0,A=_.clearcoat>0,M=_.dispersion>0,H=_.iridescence>0,J=_.sheen>0,Q=_.transmission>0,Z=vt&&!!_.anisotropyMap,Le=A&&!!_.clearcoatMap,fe=A&&!!_.clearcoatNormalMap,Ee=A&&!!_.clearcoatRoughnessMap,Pe=H&&!!_.iridescenceMap,ae=H&&!!_.iridescenceThicknessMap,_e=J&&!!_.sheenColorMap,ze=J&&!!_.sheenRoughnessMap,Ie=!!_.specularMap,me=!!_.specularColorMap,We=!!_.specularIntensityMap,D=Q&&!!_.transmissionMap,se=Q&&!!_.thicknessMap,ue=!!_.gradientMap,we=!!_.alphaMap,ne=_.alphaTest>0,$=!!_.alphaHash,Ae=!!_.extensions,He=Ci;_.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(He=n.toneMapping);let gt={shaderID:te,shaderType:_.type,shaderName:_.name,vertexShader:K,fragmentShader:le,defines:_.defines,customVertexShaderID:ce,customFragmentShaderID:W,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:p,batching:ve,batchingColor:ve&&O._colorsTexture!==null,instancing:Me,instancingColor:Me&&O.instanceColor!==null,instancingMorph:Me&&O.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:q===null?n.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:mr,alphaToCoverage:!!_.alphaToCoverage,map:Ue,matcap:xt,envMap:L,envMapMode:L&&k.mapping,envMapCubeUVHeight:B,aoMap:nt,lightMap:Ce,bumpMap:Se,normalMap:de,displacementMap:d&&Qe,emissiveMap:he,normalMapObjectSpace:de&&_.normalMapType===Dd,normalMapTangentSpace:de&&_.normalMapType===jf,metalnessMap:Re,roughnessMap:Pt,anisotropy:vt,anisotropyMap:Z,clearcoat:A,clearcoatMap:Le,clearcoatNormalMap:fe,clearcoatRoughnessMap:Ee,dispersion:M,iridescence:H,iridescenceMap:Pe,iridescenceThicknessMap:ae,sheen:J,sheenColorMap:_e,sheenRoughnessMap:ze,specularMap:Ie,specularColorMap:me,specularIntensityMap:We,transmission:Q,transmissionMap:D,thicknessMap:se,gradientMap:ue,opaque:_.transparent===!1&&_.blending===hr&&_.alphaToCoverage===!1,alphaMap:we,alphaTest:ne,alphaHash:$,combine:_.combine,mapUv:Ue&&g(_.map.channel),aoMapUv:nt&&g(_.aoMap.channel),lightMapUv:Ce&&g(_.lightMap.channel),bumpMapUv:Se&&g(_.bumpMap.channel),normalMapUv:de&&g(_.normalMap.channel),displacementMapUv:Qe&&g(_.displacementMap.channel),emissiveMapUv:he&&g(_.emissiveMap.channel),metalnessMapUv:Re&&g(_.metalnessMap.channel),roughnessMapUv:Pt&&g(_.roughnessMap.channel),anisotropyMapUv:Z&&g(_.anisotropyMap.channel),clearcoatMapUv:Le&&g(_.clearcoatMap.channel),clearcoatNormalMapUv:fe&&g(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ee&&g(_.clearcoatRoughnessMap.channel),iridescenceMapUv:Pe&&g(_.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&g(_.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&g(_.sheenColorMap.channel),sheenRoughnessMapUv:ze&&g(_.sheenRoughnessMap.channel),specularMapUv:Ie&&g(_.specularMap.channel),specularColorMapUv:me&&g(_.specularColorMap.channel),specularIntensityMapUv:We&&g(_.specularIntensityMap.channel),transmissionMapUv:D&&g(_.transmissionMap.channel),thicknessMapUv:se&&g(_.thicknessMap.channel),alphaMapUv:we&&g(_.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(de||vt),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!G.attributes.uv&&(Ue||we),fog:!!F,useFog:_.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:_.flatShading===!0&&_.wireframe===!1,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:j,skinning:O.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:ye,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&E.length>0,shadowMapType:n.shadowMap.type,toneMapping:He,decodeVideoTexture:Ue&&_.map.isVideoTexture===!0&&it.getTransfer(_.map.colorSpace)===ct,decodeVideoTextureEmissive:he&&_.emissiveMap.isVideoTexture===!0&&it.getTransfer(_.emissiveMap.colorSpace)===ct,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===en,flipSided:_.side===Vt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Ae&&_.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ae&&_.extensions.multiDraw===!0||ve)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return gt.vertexUv1s=l.has(1),gt.vertexUv2s=l.has(2),gt.vertexUv3s=l.has(3),l.clear(),gt}function h(_){let v=[];if(_.shaderID?v.push(_.shaderID):(v.push(_.customVertexShaderID),v.push(_.customFragmentShaderID)),_.defines!==void 0)for(let E in _.defines)v.push(E),v.push(_.defines[E]);return _.isRawShaderMaterial===!1&&(S(v,_),b(v,_),v.push(n.outputColorSpace)),v.push(_.customProgramCacheKey),v.join()}function S(_,v){_.push(v.precision),_.push(v.outputColorSpace),_.push(v.envMapMode),_.push(v.envMapCubeUVHeight),_.push(v.mapUv),_.push(v.alphaMapUv),_.push(v.lightMapUv),_.push(v.aoMapUv),_.push(v.bumpMapUv),_.push(v.normalMapUv),_.push(v.displacementMapUv),_.push(v.emissiveMapUv),_.push(v.metalnessMapUv),_.push(v.roughnessMapUv),_.push(v.anisotropyMapUv),_.push(v.clearcoatMapUv),_.push(v.clearcoatNormalMapUv),_.push(v.clearcoatRoughnessMapUv),_.push(v.iridescenceMapUv),_.push(v.iridescenceThicknessMapUv),_.push(v.sheenColorMapUv),_.push(v.sheenRoughnessMapUv),_.push(v.specularMapUv),_.push(v.specularColorMapUv),_.push(v.specularIntensityMapUv),_.push(v.transmissionMapUv),_.push(v.thicknessMapUv),_.push(v.combine),_.push(v.fogExp2),_.push(v.sizeAttenuation),_.push(v.morphTargetsCount),_.push(v.morphAttributeCount),_.push(v.numDirLights),_.push(v.numPointLights),_.push(v.numSpotLights),_.push(v.numSpotLightMaps),_.push(v.numHemiLights),_.push(v.numRectAreaLights),_.push(v.numDirLightShadows),_.push(v.numPointLightShadows),_.push(v.numSpotLightShadows),_.push(v.numSpotLightShadowsWithMaps),_.push(v.numLightProbes),_.push(v.shadowMapType),_.push(v.toneMapping),_.push(v.numClippingPlanes),_.push(v.numClipIntersection),_.push(v.depthPacking)}function b(_,v){o.disableAll(),v.supportsVertexTextures&&o.enable(0),v.instancing&&o.enable(1),v.instancingColor&&o.enable(2),v.instancingMorph&&o.enable(3),v.matcap&&o.enable(4),v.envMap&&o.enable(5),v.normalMapObjectSpace&&o.enable(6),v.normalMapTangentSpace&&o.enable(7),v.clearcoat&&o.enable(8),v.iridescence&&o.enable(9),v.alphaTest&&o.enable(10),v.vertexColors&&o.enable(11),v.vertexAlphas&&o.enable(12),v.vertexUv1s&&o.enable(13),v.vertexUv2s&&o.enable(14),v.vertexUv3s&&o.enable(15),v.vertexTangents&&o.enable(16),v.anisotropy&&o.enable(17),v.alphaHash&&o.enable(18),v.batching&&o.enable(19),v.dispersion&&o.enable(20),v.batchingColor&&o.enable(21),v.gradientMap&&o.enable(22),_.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),_.push(o.mask)}function y(_){let v=x[_.type],E;if(v){let P=si[v];E=Wd.clone(P.uniforms)}else E=_.uniforms;return E}function R(_,v){let E;for(let P=0,O=c.length;P<O;P++){let F=c[P];if(F.cacheKey===v){E=F,++E.usedTimes;break}}return E===void 0&&(E=new s1(n,v,_,a),c.push(E)),E}function C(_){if(--_.usedTimes===0){let v=c.indexOf(_);c[v]=c[c.length-1],c.pop(),_.destroy()}}function T(_){f.remove(_)}function I(){f.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:y,acquireProgram:R,releaseProgram:C,releaseShaderCache:T,programs:c,dispose:I}}function f1(){let n=new WeakMap;function e(s){return n.has(s)}function t(s){let o=n.get(s);return o===void 0&&(o={},n.set(s,o)),o}function i(s){n.delete(s)}function r(s,o,f){n.get(s)[o]=f}function a(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:a}}function c1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function dh(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function hh(){let n=[],e=0,t=[],i=[],r=[];function a(){e=0,t.length=0,i.length=0,r.length=0}function s(u,d,p,x,g,m){let h=n[e];return h===void 0?(h={id:u.id,object:u,geometry:d,material:p,groupOrder:x,renderOrder:u.renderOrder,z:g,group:m},n[e]=h):(h.id=u.id,h.object=u,h.geometry=d,h.material=p,h.groupOrder=x,h.renderOrder=u.renderOrder,h.z=g,h.group=m),e++,h}function o(u,d,p,x,g,m){let h=s(u,d,p,x,g,m);p.transmission>0?i.push(h):p.transparent===!0?r.push(h):t.push(h)}function f(u,d,p,x,g,m){let h=s(u,d,p,x,g,m);p.transmission>0?i.unshift(h):p.transparent===!0?r.unshift(h):t.unshift(h)}function l(u,d){t.length>1&&t.sort(u||c1),i.length>1&&i.sort(d||dh),r.length>1&&r.sort(d||dh)}function c(){for(let u=e,d=n.length;u<d;u++){let p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:r,init:a,push:o,unshift:f,finish:c,sort:l}}function u1(){let n=new WeakMap;function e(i,r){let a=n.get(i),s;return a===void 0?(s=new hh,n.set(i,[s])):r>=a.length?(s=new hh,a.push(s)):s=a[r],s}function t(){n=new WeakMap}return{get:e,dispose:t}}function d1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new Ve};break;case"SpotLight":t={position:new U,direction:new U,color:new Ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new Ve,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new Ve,groundColor:new Ve};break;case"RectAreaLight":t={color:new Ve,position:new U,halfWidth:new U,halfHeight:new U};break}return n[e.id]=t,t}}}function h1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var p1=0;function m1(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function x1(n){let e=new d1,t=h1(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new U);let r=new U,a=new ot,s=new ot;function o(l){let c=0,u=0,d=0;for(let _=0;_<9;_++)i.probe[_].set(0,0,0);let p=0,x=0,g=0,m=0,h=0,S=0,b=0,y=0,R=0,C=0,T=0;l.sort(m1);for(let _=0,v=l.length;_<v;_++){let E=l[_],P=E.color,O=E.intensity,F=E.distance,G=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)c+=P.r*O,u+=P.g*O,d+=P.b*O;else if(E.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(E.sh.coefficients[V],O);T++}else if(E.isDirectionalLight){let V=e.get(E);if(V.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let k=E.shadow,B=t.get(E);B.shadowIntensity=k.intensity,B.shadowBias=k.bias,B.shadowNormalBias=k.normalBias,B.shadowRadius=k.radius,B.shadowMapSize=k.mapSize,i.directionalShadow[p]=B,i.directionalShadowMap[p]=G,i.directionalShadowMatrix[p]=E.shadow.matrix,S++}i.directional[p]=V,p++}else if(E.isSpotLight){let V=e.get(E);V.position.setFromMatrixPosition(E.matrixWorld),V.color.copy(P).multiplyScalar(O),V.distance=F,V.coneCos=Math.cos(E.angle),V.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),V.decay=E.decay,i.spot[g]=V;let k=E.shadow;if(E.map&&(i.spotLightMap[R]=E.map,R++,k.updateMatrices(E),E.castShadow&&C++),i.spotLightMatrix[g]=k.matrix,E.castShadow){let B=t.get(E);B.shadowIntensity=k.intensity,B.shadowBias=k.bias,B.shadowNormalBias=k.normalBias,B.shadowRadius=k.radius,B.shadowMapSize=k.mapSize,i.spotShadow[g]=B,i.spotShadowMap[g]=G,y++}g++}else if(E.isRectAreaLight){let V=e.get(E);V.color.copy(P).multiplyScalar(O),V.halfWidth.set(E.width*.5,0,0),V.halfHeight.set(0,E.height*.5,0),i.rectArea[m]=V,m++}else if(E.isPointLight){let V=e.get(E);if(V.color.copy(E.color).multiplyScalar(E.intensity),V.distance=E.distance,V.decay=E.decay,E.castShadow){let k=E.shadow,B=t.get(E);B.shadowIntensity=k.intensity,B.shadowBias=k.bias,B.shadowNormalBias=k.normalBias,B.shadowRadius=k.radius,B.shadowMapSize=k.mapSize,B.shadowCameraNear=k.camera.near,B.shadowCameraFar=k.camera.far,i.pointShadow[x]=B,i.pointShadowMap[x]=G,i.pointShadowMatrix[x]=E.shadow.matrix,b++}i.point[x]=V,x++}else if(E.isHemisphereLight){let V=e.get(E);V.skyColor.copy(E.color).multiplyScalar(O),V.groundColor.copy(E.groundColor).multiplyScalar(O),i.hemi[h]=V,h++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=pe.LTC_FLOAT_1,i.rectAreaLTC2=pe.LTC_FLOAT_2):(i.rectAreaLTC1=pe.LTC_HALF_1,i.rectAreaLTC2=pe.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=u,i.ambient[2]=d;let I=i.hash;(I.directionalLength!==p||I.pointLength!==x||I.spotLength!==g||I.rectAreaLength!==m||I.hemiLength!==h||I.numDirectionalShadows!==S||I.numPointShadows!==b||I.numSpotShadows!==y||I.numSpotMaps!==R||I.numLightProbes!==T)&&(i.directional.length=p,i.spot.length=g,i.rectArea.length=m,i.point.length=x,i.hemi.length=h,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=S,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=y+R-C,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=T,I.directionalLength=p,I.pointLength=x,I.spotLength=g,I.rectAreaLength=m,I.hemiLength=h,I.numDirectionalShadows=S,I.numPointShadows=b,I.numSpotShadows=y,I.numSpotMaps=R,I.numLightProbes=T,i.version=p1++)}function f(l,c){let u=0,d=0,p=0,x=0,g=0,m=c.matrixWorldInverse;for(let h=0,S=l.length;h<S;h++){let b=l[h];if(b.isDirectionalLight){let y=i.directional[u];y.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),u++}else if(b.isSpotLight){let y=i.spot[p];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),p++}else if(b.isRectAreaLight){let y=i.rectArea[x];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),s.identity(),a.copy(b.matrixWorld),a.premultiply(m),s.extractRotation(a),y.halfWidth.set(b.width*.5,0,0),y.halfHeight.set(0,b.height*.5,0),y.halfWidth.applyMatrix4(s),y.halfHeight.applyMatrix4(s),x++}else if(b.isPointLight){let y=i.point[d];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),d++}else if(b.isHemisphereLight){let y=i.hemi[g];y.direction.setFromMatrixPosition(b.matrixWorld),y.direction.transformDirection(m),g++}}}return{setup:o,setupView:f,state:i}}function ph(n){let e=new x1(n),t=[],i=[];function r(c){l.camera=c,t.length=0,i.length=0}function a(c){t.push(c)}function s(c){i.push(c)}function o(){e.setup(t)}function f(c){e.setupView(t,c)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:o,setupLightsView:f,pushLight:a,pushShadow:s}}function g1(n){let e=new WeakMap;function t(r,a=0){let s=e.get(r),o;return s===void 0?(o=new ph(n),e.set(r,[o])):a>=s.length?(o=new ph(n),s.push(o)):o=s[a],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var _1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,v1=`uniform sampler2D shadow_pass;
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
}`;function y1(n,e,t){let i=new Xi,r=new Ze,a=new Ze,s=new ft,o=new xo({depthPacking:Ld}),f=new go,l={},c=t.maxTextureSize,u={[Si]:Vt,[Vt]:Si,[en]:en},d=new Yt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ze},radius:{value:4}},vertexShader:_1,fragmentShader:v1}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let x=new fn;x.setAttribute("position",new pn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Ct(x,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ja;let h=this.type;this.render=function(C,T,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;let _=n.getRenderTarget(),v=n.getActiveCubeFace(),E=n.getActiveMipmapLevel(),P=n.state;P.setBlending(Ei),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let O=h!==ai&&this.type===ai,F=h===ai&&this.type!==ai;for(let G=0,V=C.length;G<V;G++){let k=C[G],B=k.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",k,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;r.copy(B.mapSize);let te=B.getFrameExtents();if(r.multiply(te),a.copy(B.mapSize),(r.x>c||r.y>c)&&(r.x>c&&(a.x=Math.floor(c/te.x),r.x=a.x*te.x,B.mapSize.x=a.x),r.y>c&&(a.y=Math.floor(c/te.y),r.y=a.y*te.y,B.mapSize.y=a.y)),B.map===null||O===!0||F===!0){let ee=this.type!==ai?{minFilter:mn,magFilter:mn}:{};B.map!==null&&B.map.dispose(),B.map=new Dn(r.x,r.y,ee),B.map.texture.name=k.name+".shadowMap",B.camera.updateProjectionMatrix()}n.setRenderTarget(B.map),n.clear();let oe=B.getViewportCount();for(let ee=0;ee<oe;ee++){let ye=B.getViewport(ee);s.set(a.x*ye.x,a.y*ye.y,a.x*ye.z,a.y*ye.w),P.viewport(s),B.updateMatrices(k,ee),i=B.getFrustum(),y(T,I,B.camera,k,this.type)}B.isPointLightShadow!==!0&&this.type===ai&&S(B,I),B.needsUpdate=!1}h=this.type,m.needsUpdate=!1,n.setRenderTarget(_,v,E)};function S(C,T){let I=e.update(g);d.defines.VSM_SAMPLES!==C.blurSamples&&(d.defines.VSM_SAMPLES=C.blurSamples,p.defines.VSM_SAMPLES=C.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new Dn(r.x,r.y)),d.uniforms.shadow_pass.value=C.map.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,n.setRenderTarget(C.mapPass),n.clear(),n.renderBufferDirect(T,null,I,d,g,null),p.uniforms.shadow_pass.value=C.mapPass.texture,p.uniforms.resolution.value=C.mapSize,p.uniforms.radius.value=C.radius,n.setRenderTarget(C.map),n.clear(),n.renderBufferDirect(T,null,I,p,g,null)}function b(C,T,I,_){let v=null,E=I.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(E!==void 0)v=E;else if(v=I.isPointLight===!0?f:o,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let P=v.uuid,O=T.uuid,F=l[P];F===void 0&&(F={},l[P]=F);let G=F[O];G===void 0&&(G=v.clone(),F[O]=G,T.addEventListener("dispose",R)),v=G}if(v.visible=T.visible,v.wireframe=T.wireframe,_===ai?v.side=T.shadowSide!==null?T.shadowSide:T.side:v.side=T.shadowSide!==null?T.shadowSide:u[T.side],v.alphaMap=T.alphaMap,v.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,v.map=T.map,v.clipShadows=T.clipShadows,v.clippingPlanes=T.clippingPlanes,v.clipIntersection=T.clipIntersection,v.displacementMap=T.displacementMap,v.displacementScale=T.displacementScale,v.displacementBias=T.displacementBias,v.wireframeLinewidth=T.wireframeLinewidth,v.linewidth=T.linewidth,I.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let P=n.properties.get(v);P.light=I}return v}function y(C,T,I,_,v){if(C.visible===!1)return;if(C.layers.test(T.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&v===ai)&&(!C.frustumCulled||i.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,C.matrixWorld);let O=e.update(C),F=C.material;if(Array.isArray(F)){let G=O.groups;for(let V=0,k=G.length;V<k;V++){let B=G[V],te=F[B.materialIndex];if(te&&te.visible){let oe=b(C,te,_,v);C.onBeforeShadow(n,C,T,I,O,oe,B),n.renderBufferDirect(I,null,O,oe,C,B),C.onAfterShadow(n,C,T,I,O,oe,B)}}}else if(F.visible){let G=b(C,F,_,v);C.onBeforeShadow(n,C,T,I,O,G,null),n.renderBufferDirect(I,null,O,G,C,null),C.onAfterShadow(n,C,T,I,O,G,null)}}let P=C.children;for(let O=0,F=P.length;O<F;O++)y(P[O],T,I,_,v)}function R(C){C.target.removeEventListener("dispose",R);for(let I in l){let _=l[I],v=C.target.uuid;v in _&&(_[v].dispose(),delete _[v])}}}var M1={[Ro]:na,[Po]:Do,[Io]:Uo,[pr]:Lo,[na]:Ro,[Do]:Po,[Uo]:Io,[Lo]:pr};function S1(n,e){function t(){let D=!1,se=new ft,ue=null,we=new ft(0,0,0,0);return{setMask:function(ne){ue!==ne&&!D&&(n.colorMask(ne,ne,ne,ne),ue=ne)},setLocked:function(ne){D=ne},setClear:function(ne,$,Ae,He,gt){gt===!0&&(ne*=He,$*=He,Ae*=He),se.set(ne,$,Ae,He),we.equals(se)===!1&&(n.clearColor(ne,$,Ae,He),we.copy(se))},reset:function(){D=!1,ue=null,we.set(-1,0,0,0)}}}function i(){let D=!1,se=!1,ue=null,we=null,ne=null;return{setReversed:function($){if(se!==$){let Ae=e.get("EXT_clip_control");$?Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.ZERO_TO_ONE_EXT):Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.NEGATIVE_ONE_TO_ONE_EXT),se=$;let He=ne;ne=null,this.setClear(He)}},getReversed:function(){return se},setTest:function($){$?q(n.DEPTH_TEST):j(n.DEPTH_TEST)},setMask:function($){ue!==$&&!D&&(n.depthMask($),ue=$)},setFunc:function($){if(se&&($=M1[$]),we!==$){switch($){case Ro:n.depthFunc(n.NEVER);break;case na:n.depthFunc(n.ALWAYS);break;case Po:n.depthFunc(n.LESS);break;case pr:n.depthFunc(n.LEQUAL);break;case Io:n.depthFunc(n.EQUAL);break;case Lo:n.depthFunc(n.GEQUAL);break;case Do:n.depthFunc(n.GREATER);break;case Uo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}we=$}},setLocked:function($){D=$},setClear:function($){ne!==$&&(se&&($=1-$),n.clearDepth($),ne=$)},reset:function(){D=!1,ue=null,we=null,ne=null,se=!1}}}function r(){let D=!1,se=null,ue=null,we=null,ne=null,$=null,Ae=null,He=null,gt=null;return{setTest:function(lt){D||(lt?q(n.STENCIL_TEST):j(n.STENCIL_TEST))},setMask:function(lt){se!==lt&&!D&&(n.stencilMask(lt),se=lt)},setFunc:function(lt,mi,$n){(ue!==lt||we!==mi||ne!==$n)&&(n.stencilFunc(lt,mi,$n),ue=lt,we=mi,ne=$n)},setOp:function(lt,mi,$n){($!==lt||Ae!==mi||He!==$n)&&(n.stencilOp(lt,mi,$n),$=lt,Ae=mi,He=$n)},setLocked:function(lt){D=lt},setClear:function(lt){gt!==lt&&(n.clearStencil(lt),gt=lt)},reset:function(){D=!1,se=null,ue=null,we=null,ne=null,$=null,Ae=null,He=null,gt=null}}}let a=new t,s=new i,o=new r,f=new WeakMap,l=new WeakMap,c={},u={},d=new WeakMap,p=[],x=null,g=!1,m=null,h=null,S=null,b=null,y=null,R=null,C=null,T=new Ve(0,0,0),I=0,_=!1,v=null,E=null,P=null,O=null,F=null,G=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,k=0,B=n.getParameter(n.VERSION);B.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(B)[1]),V=k>=1):B.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),V=k>=2);let te=null,oe={},ee=n.getParameter(n.SCISSOR_BOX),ye=n.getParameter(n.VIEWPORT),K=new ft().fromArray(ee),le=new ft().fromArray(ye);function ce(D,se,ue,we){let ne=new Uint8Array(4),$=n.createTexture();n.bindTexture(D,$),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ae=0;Ae<ue;Ae++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(se,0,n.RGBA,1,1,we,0,n.RGBA,n.UNSIGNED_BYTE,ne):n.texImage2D(se+Ae,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ne);return $}let W={};W[n.TEXTURE_2D]=ce(n.TEXTURE_2D,n.TEXTURE_2D,1),W[n.TEXTURE_CUBE_MAP]=ce(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),W[n.TEXTURE_2D_ARRAY]=ce(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),W[n.TEXTURE_3D]=ce(n.TEXTURE_3D,n.TEXTURE_3D,1,1),a.setClear(0,0,0,1),s.setClear(1),o.setClear(0),q(n.DEPTH_TEST),s.setFunc(pr),Se(!1),de(kf),q(n.CULL_FACE),nt(Ei);function q(D){c[D]!==!0&&(n.enable(D),c[D]=!0)}function j(D){c[D]!==!1&&(n.disable(D),c[D]=!1)}function Me(D,se){return u[D]!==se?(n.bindFramebuffer(D,se),u[D]=se,D===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=se),D===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=se),!0):!1}function ve(D,se){let ue=p,we=!1;if(D){ue=d.get(se),ue===void 0&&(ue=[],d.set(se,ue));let ne=D.textures;if(ue.length!==ne.length||ue[0]!==n.COLOR_ATTACHMENT0){for(let $=0,Ae=ne.length;$<Ae;$++)ue[$]=n.COLOR_ATTACHMENT0+$;ue.length=ne.length,we=!0}}else ue[0]!==n.BACK&&(ue[0]=n.BACK,we=!0);we&&n.drawBuffers(ue)}function Ue(D){return x!==D?(n.useProgram(D),x=D,!0):!1}let xt={[Wi]:n.FUNC_ADD,[rd]:n.FUNC_SUBTRACT,[ad]:n.FUNC_REVERSE_SUBTRACT};xt[sd]=n.MIN,xt[od]=n.MAX;let L={[ld]:n.ZERO,[fd]:n.ONE,[cd]:n.SRC_COLOR,[to]:n.SRC_ALPHA,[xd]:n.SRC_ALPHA_SATURATE,[pd]:n.DST_COLOR,[dd]:n.DST_ALPHA,[ud]:n.ONE_MINUS_SRC_COLOR,[no]:n.ONE_MINUS_SRC_ALPHA,[md]:n.ONE_MINUS_DST_COLOR,[hd]:n.ONE_MINUS_DST_ALPHA,[gd]:n.CONSTANT_COLOR,[_d]:n.ONE_MINUS_CONSTANT_COLOR,[vd]:n.CONSTANT_ALPHA,[yd]:n.ONE_MINUS_CONSTANT_ALPHA};function nt(D,se,ue,we,ne,$,Ae,He,gt,lt){if(D===Ei){g===!0&&(j(n.BLEND),g=!1);return}if(g===!1&&(q(n.BLEND),g=!0),D!==id){if(D!==m||lt!==_){if((h!==Wi||y!==Wi)&&(n.blendEquation(n.FUNC_ADD),h=Wi,y=Wi),lt)switch(D){case hr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Vf:n.blendFunc(n.ONE,n.ONE);break;case Hf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Gf:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case hr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Vf:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Hf:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Gf:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}S=null,b=null,R=null,C=null,T.set(0,0,0),I=0,m=D,_=lt}return}ne=ne||se,$=$||ue,Ae=Ae||we,(se!==h||ne!==y)&&(n.blendEquationSeparate(xt[se],xt[ne]),h=se,y=ne),(ue!==S||we!==b||$!==R||Ae!==C)&&(n.blendFuncSeparate(L[ue],L[we],L[$],L[Ae]),S=ue,b=we,R=$,C=Ae),(He.equals(T)===!1||gt!==I)&&(n.blendColor(He.r,He.g,He.b,gt),T.copy(He),I=gt),m=D,_=!1}function Ce(D,se){D.side===en?j(n.CULL_FACE):q(n.CULL_FACE);let ue=D.side===Vt;se&&(ue=!ue),Se(ue),D.blending===hr&&D.transparent===!1?nt(Ei):nt(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),s.setFunc(D.depthFunc),s.setTest(D.depthTest),s.setMask(D.depthWrite),a.setMask(D.colorWrite);let we=D.stencilWrite;o.setTest(we),we&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),he(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?q(n.SAMPLE_ALPHA_TO_COVERAGE):j(n.SAMPLE_ALPHA_TO_COVERAGE)}function Se(D){v!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),v=D)}function de(D){D!==ed?(q(n.CULL_FACE),D!==E&&(D===kf?n.cullFace(n.BACK):D===td?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):j(n.CULL_FACE),E=D}function Qe(D){D!==P&&(V&&n.lineWidth(D),P=D)}function he(D,se,ue){D?(q(n.POLYGON_OFFSET_FILL),(O!==se||F!==ue)&&(n.polygonOffset(se,ue),O=se,F=ue)):j(n.POLYGON_OFFSET_FILL)}function Re(D){D?q(n.SCISSOR_TEST):j(n.SCISSOR_TEST)}function Pt(D){D===void 0&&(D=n.TEXTURE0+G-1),te!==D&&(n.activeTexture(D),te=D)}function vt(D,se,ue){ue===void 0&&(te===null?ue=n.TEXTURE0+G-1:ue=te);let we=oe[ue];we===void 0&&(we={type:void 0,texture:void 0},oe[ue]=we),(we.type!==D||we.texture!==se)&&(te!==ue&&(n.activeTexture(ue),te=ue),n.bindTexture(D,se||W[D]),we.type=D,we.texture=se)}function A(){let D=oe[te];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function M(){try{n.compressedTexImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function H(){try{n.compressedTexImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function J(){try{n.texSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Q(){try{n.texSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Z(){try{n.compressedTexSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Le(){try{n.compressedTexSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function fe(){try{n.texStorage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ee(){try{n.texStorage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Pe(){try{n.texImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ae(){try{n.texImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function _e(D){K.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),K.copy(D))}function ze(D){le.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),le.copy(D))}function Ie(D,se){let ue=l.get(se);ue===void 0&&(ue=new WeakMap,l.set(se,ue));let we=ue.get(D);we===void 0&&(we=n.getUniformBlockIndex(se,D.name),ue.set(D,we))}function me(D,se){let we=l.get(se).get(D);f.get(se)!==we&&(n.uniformBlockBinding(se,we,D.__bindingPointIndex),f.set(se,we))}function We(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),s.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),c={},te=null,oe={},u={},d=new WeakMap,p=[],x=null,g=!1,m=null,h=null,S=null,b=null,y=null,R=null,C=null,T=new Ve(0,0,0),I=0,_=!1,v=null,E=null,P=null,O=null,F=null,K.set(0,0,n.canvas.width,n.canvas.height),le.set(0,0,n.canvas.width,n.canvas.height),a.reset(),s.reset(),o.reset()}return{buffers:{color:a,depth:s,stencil:o},enable:q,disable:j,bindFramebuffer:Me,drawBuffers:ve,useProgram:Ue,setBlending:nt,setMaterial:Ce,setFlipSided:Se,setCullFace:de,setLineWidth:Qe,setPolygonOffset:he,setScissorTest:Re,activeTexture:Pt,bindTexture:vt,unbindTexture:A,compressedTexImage2D:M,compressedTexImage3D:H,texImage2D:Pe,texImage3D:ae,updateUBOMapping:Ie,uniformBlockBinding:me,texStorage2D:fe,texStorage3D:Ee,texSubImage2D:J,texSubImage3D:Q,compressedTexSubImage2D:Z,compressedTexSubImage3D:Le,scissor:_e,viewport:ze,reset:We}}function b1(n,e,t,i,r,a,s){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,f=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ze,c=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(A,M){return p?new OffscreenCanvas(A,M):Da("canvas")}function g(A,M,H){let J=1,Q=vt(A);if((Q.width>H||Q.height>H)&&(J=H/Math.max(Q.width,Q.height)),J<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let Z=Math.floor(J*Q.width),Le=Math.floor(J*Q.height);u===void 0&&(u=x(Z,Le));let fe=M?x(Z,Le):u;return fe.width=Z,fe.height=Le,fe.getContext("2d").drawImage(A,0,0,Z,Le),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+Z+"x"+Le+")."),fe}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),A;return A}function m(A){return A.generateMipmaps}function h(A){n.generateMipmap(A)}function S(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(A,M,H,J,Q=!1){if(A!==null){if(n[A]!==void 0)return n[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let Z=M;if(M===n.RED&&(H===n.FLOAT&&(Z=n.R32F),H===n.HALF_FLOAT&&(Z=n.R16F),H===n.UNSIGNED_BYTE&&(Z=n.R8)),M===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(Z=n.R8UI),H===n.UNSIGNED_SHORT&&(Z=n.R16UI),H===n.UNSIGNED_INT&&(Z=n.R32UI),H===n.BYTE&&(Z=n.R8I),H===n.SHORT&&(Z=n.R16I),H===n.INT&&(Z=n.R32I)),M===n.RG&&(H===n.FLOAT&&(Z=n.RG32F),H===n.HALF_FLOAT&&(Z=n.RG16F),H===n.UNSIGNED_BYTE&&(Z=n.RG8)),M===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(Z=n.RG8UI),H===n.UNSIGNED_SHORT&&(Z=n.RG16UI),H===n.UNSIGNED_INT&&(Z=n.RG32UI),H===n.BYTE&&(Z=n.RG8I),H===n.SHORT&&(Z=n.RG16I),H===n.INT&&(Z=n.RG32I)),M===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),H===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),H===n.UNSIGNED_INT&&(Z=n.RGB32UI),H===n.BYTE&&(Z=n.RGB8I),H===n.SHORT&&(Z=n.RGB16I),H===n.INT&&(Z=n.RGB32I)),M===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),H===n.UNSIGNED_INT&&(Z=n.RGBA32UI),H===n.BYTE&&(Z=n.RGBA8I),H===n.SHORT&&(Z=n.RGBA16I),H===n.INT&&(Z=n.RGBA32I)),M===n.RGB&&(H===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),H===n.UNSIGNED_INT_10F_11F_11F_REV&&(Z=n.R11F_G11F_B10F)),M===n.RGBA){let Le=Q?Ia:it.getTransfer(J);H===n.FLOAT&&(Z=n.RGBA32F),H===n.HALF_FLOAT&&(Z=n.RGBA16F),H===n.UNSIGNED_BYTE&&(Z=Le===ct?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function y(A,M){let H;return A?M===null||M===$i||M===aa?H=n.DEPTH24_STENCIL8:M===qn?H=n.DEPTH32F_STENCIL8:M===ia&&(H=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===$i||M===aa?H=n.DEPTH_COMPONENT24:M===qn?H=n.DEPTH_COMPONENT32F:M===ia&&(H=n.DEPTH_COMPONENT16),H}function R(A,M){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==mn&&A.minFilter!==Hn?Math.log2(Math.max(M.width,M.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?M.mipmaps.length:1}function C(A){let M=A.target;M.removeEventListener("dispose",C),I(M),M.isVideoTexture&&c.delete(M)}function T(A){let M=A.target;M.removeEventListener("dispose",T),v(M)}function I(A){let M=i.get(A);if(M.__webglInit===void 0)return;let H=A.source,J=d.get(H);if(J){let Q=J[M.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&_(A),Object.keys(J).length===0&&d.delete(H)}i.remove(A)}function _(A){let M=i.get(A);n.deleteTexture(M.__webglTexture);let H=A.source,J=d.get(H);delete J[M.__cacheKey],s.memory.textures--}function v(A){let M=i.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),i.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(M.__webglFramebuffer[J]))for(let Q=0;Q<M.__webglFramebuffer[J].length;Q++)n.deleteFramebuffer(M.__webglFramebuffer[J][Q]);else n.deleteFramebuffer(M.__webglFramebuffer[J]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[J])}else{if(Array.isArray(M.__webglFramebuffer))for(let J=0;J<M.__webglFramebuffer.length;J++)n.deleteFramebuffer(M.__webglFramebuffer[J]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let J=0;J<M.__webglColorRenderbuffer.length;J++)M.__webglColorRenderbuffer[J]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[J]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let H=A.textures;for(let J=0,Q=H.length;J<Q;J++){let Z=i.get(H[J]);Z.__webglTexture&&(n.deleteTexture(Z.__webglTexture),s.memory.textures--),i.remove(H[J])}i.remove(A)}let E=0;function P(){E=0}function O(){let A=E;return A>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+r.maxTextures),E+=1,A}function F(A){let M=[];return M.push(A.wrapS),M.push(A.wrapT),M.push(A.wrapR||0),M.push(A.magFilter),M.push(A.minFilter),M.push(A.anisotropy),M.push(A.internalFormat),M.push(A.format),M.push(A.type),M.push(A.generateMipmaps),M.push(A.premultiplyAlpha),M.push(A.flipY),M.push(A.unpackAlignment),M.push(A.colorSpace),M.join()}function G(A,M){let H=i.get(A);if(A.isVideoTexture&&Re(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&H.__version!==A.version){let J=A.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W(H,A,M);return}}else A.isExternalTexture&&(H.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+M)}function V(A,M){let H=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&H.__version!==A.version){W(H,A,M);return}t.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+M)}function k(A,M){let H=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&H.__version!==A.version){W(H,A,M);return}t.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+M)}function B(A,M){let H=i.get(A);if(A.version>0&&H.__version!==A.version){q(H,A,M);return}t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+M)}let te={[io]:n.REPEAT,[Gi]:n.CLAMP_TO_EDGE,[ro]:n.MIRRORED_REPEAT},oe={[mn]:n.NEAREST,[Pd]:n.NEAREST_MIPMAP_NEAREST,[es]:n.NEAREST_MIPMAP_LINEAR,[Hn]:n.LINEAR,[Oo]:n.LINEAR_MIPMAP_NEAREST,[Ki]:n.LINEAR_MIPMAP_LINEAR},ee={[Ud]:n.NEVER,[kd]:n.ALWAYS,[Fd]:n.LESS,[Qf]:n.LEQUAL,[Nd]:n.EQUAL,[zd]:n.GEQUAL,[Bd]:n.GREATER,[Od]:n.NOTEQUAL};function ye(A,M){if(M.type===qn&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Hn||M.magFilter===Oo||M.magFilter===es||M.magFilter===Ki||M.minFilter===Hn||M.minFilter===Oo||M.minFilter===es||M.minFilter===Ki)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,te[M.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,te[M.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,te[M.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,oe[M.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,oe[M.minFilter]),M.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,ee[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===mn||M.minFilter!==es&&M.minFilter!==Ki||M.type===qn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");n.texParameterf(A,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,r.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function K(A,M){let H=!1;A.__webglInit===void 0&&(A.__webglInit=!0,M.addEventListener("dispose",C));let J=M.source,Q=d.get(J);Q===void 0&&(Q={},d.set(J,Q));let Z=F(M);if(Z!==A.__cacheKey){Q[Z]===void 0&&(Q[Z]={texture:n.createTexture(),usedTimes:0},s.memory.textures++,H=!0),Q[Z].usedTimes++;let Le=Q[A.__cacheKey];Le!==void 0&&(Q[A.__cacheKey].usedTimes--,Le.usedTimes===0&&_(M)),A.__cacheKey=Z,A.__webglTexture=Q[Z].texture}return H}function le(A,M,H){return Math.floor(Math.floor(A/H)/M)}function ce(A,M,H,J){let Z=A.updateRanges;if(Z.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,H,J,M.data);else{Z.sort((ae,_e)=>ae.start-_e.start);let Le=0;for(let ae=1;ae<Z.length;ae++){let _e=Z[Le],ze=Z[ae],Ie=_e.start+_e.count,me=le(ze.start,M.width,4),We=le(_e.start,M.width,4);ze.start<=Ie+1&&me===We&&le(ze.start+ze.count-1,M.width,4)===me?_e.count=Math.max(_e.count,ze.start+ze.count-_e.start):(++Le,Z[Le]=ze)}Z.length=Le+1;let fe=n.getParameter(n.UNPACK_ROW_LENGTH),Ee=n.getParameter(n.UNPACK_SKIP_PIXELS),Pe=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,M.width);for(let ae=0,_e=Z.length;ae<_e;ae++){let ze=Z[ae],Ie=Math.floor(ze.start/4),me=Math.ceil(ze.count/4),We=Ie%M.width,D=Math.floor(Ie/M.width),se=me,ue=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,We),n.pixelStorei(n.UNPACK_SKIP_ROWS,D),t.texSubImage2D(n.TEXTURE_2D,0,We,D,se,ue,H,J,M.data)}A.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,fe),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ee),n.pixelStorei(n.UNPACK_SKIP_ROWS,Pe)}}function W(A,M,H){let J=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(J=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(J=n.TEXTURE_3D);let Q=K(A,M),Z=M.source;t.bindTexture(J,A.__webglTexture,n.TEXTURE0+H);let Le=i.get(Z);if(Z.version!==Le.__version||Q===!0){t.activeTexture(n.TEXTURE0+H);let fe=it.getPrimaries(it.workingColorSpace),Ee=M.colorSpace===Ri?null:it.getPrimaries(M.colorSpace),Pe=M.colorSpace===Ri||fe===Ee?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);let ae=g(M.image,!1,r.maxTextureSize);ae=Pt(M,ae);let _e=a.convert(M.format,M.colorSpace),ze=a.convert(M.type),Ie=b(M.internalFormat,_e,ze,M.colorSpace,M.isVideoTexture);ye(J,M);let me,We=M.mipmaps,D=M.isVideoTexture!==!0,se=Le.__version===void 0||Q===!0,ue=Z.dataReady,we=R(M,ae);if(M.isDepthTexture)Ie=y(M.format===sa,M.type),se&&(D?t.texStorage2D(n.TEXTURE_2D,1,Ie,ae.width,ae.height):t.texImage2D(n.TEXTURE_2D,0,Ie,ae.width,ae.height,0,_e,ze,null));else if(M.isDataTexture)if(We.length>0){D&&se&&t.texStorage2D(n.TEXTURE_2D,we,Ie,We[0].width,We[0].height);for(let ne=0,$=We.length;ne<$;ne++)me=We[ne],D?ue&&t.texSubImage2D(n.TEXTURE_2D,ne,0,0,me.width,me.height,_e,ze,me.data):t.texImage2D(n.TEXTURE_2D,ne,Ie,me.width,me.height,0,_e,ze,me.data);M.generateMipmaps=!1}else D?(se&&t.texStorage2D(n.TEXTURE_2D,we,Ie,ae.width,ae.height),ue&&ce(M,ae,_e,ze)):t.texImage2D(n.TEXTURE_2D,0,Ie,ae.width,ae.height,0,_e,ze,ae.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){D&&se&&t.texStorage3D(n.TEXTURE_2D_ARRAY,we,Ie,We[0].width,We[0].height,ae.depth);for(let ne=0,$=We.length;ne<$;ne++)if(me=We[ne],M.format!==Un)if(_e!==null)if(D){if(ue)if(M.layerUpdates.size>0){let Ae=sc(me.width,me.height,M.format,M.type);for(let He of M.layerUpdates){let gt=me.data.subarray(He*Ae/me.data.BYTES_PER_ELEMENT,(He+1)*Ae/me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,He,me.width,me.height,1,_e,gt)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,0,me.width,me.height,ae.depth,_e,me.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ne,Ie,me.width,me.height,ae.depth,0,me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else D?ue&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,0,me.width,me.height,ae.depth,_e,ze,me.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ne,Ie,me.width,me.height,ae.depth,0,_e,ze,me.data)}else{D&&se&&t.texStorage2D(n.TEXTURE_2D,we,Ie,We[0].width,We[0].height);for(let ne=0,$=We.length;ne<$;ne++)me=We[ne],M.format!==Un?_e!==null?D?ue&&t.compressedTexSubImage2D(n.TEXTURE_2D,ne,0,0,me.width,me.height,_e,me.data):t.compressedTexImage2D(n.TEXTURE_2D,ne,Ie,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):D?ue&&t.texSubImage2D(n.TEXTURE_2D,ne,0,0,me.width,me.height,_e,ze,me.data):t.texImage2D(n.TEXTURE_2D,ne,Ie,me.width,me.height,0,_e,ze,me.data)}else if(M.isDataArrayTexture)if(D){if(se&&t.texStorage3D(n.TEXTURE_2D_ARRAY,we,Ie,ae.width,ae.height,ae.depth),ue)if(M.layerUpdates.size>0){let ne=sc(ae.width,ae.height,M.format,M.type);for(let $ of M.layerUpdates){let Ae=ae.data.subarray($*ne/ae.data.BYTES_PER_ELEMENT,($+1)*ne/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,$,ae.width,ae.height,1,_e,ze,Ae)}M.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,_e,ze,ae.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ie,ae.width,ae.height,ae.depth,0,_e,ze,ae.data);else if(M.isData3DTexture)D?(se&&t.texStorage3D(n.TEXTURE_3D,we,Ie,ae.width,ae.height,ae.depth),ue&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,_e,ze,ae.data)):t.texImage3D(n.TEXTURE_3D,0,Ie,ae.width,ae.height,ae.depth,0,_e,ze,ae.data);else if(M.isFramebufferTexture){if(se)if(D)t.texStorage2D(n.TEXTURE_2D,we,Ie,ae.width,ae.height);else{let ne=ae.width,$=ae.height;for(let Ae=0;Ae<we;Ae++)t.texImage2D(n.TEXTURE_2D,Ae,Ie,ne,$,0,_e,ze,null),ne>>=1,$>>=1}}else if(We.length>0){if(D&&se){let ne=vt(We[0]);t.texStorage2D(n.TEXTURE_2D,we,Ie,ne.width,ne.height)}for(let ne=0,$=We.length;ne<$;ne++)me=We[ne],D?ue&&t.texSubImage2D(n.TEXTURE_2D,ne,0,0,_e,ze,me):t.texImage2D(n.TEXTURE_2D,ne,Ie,_e,ze,me);M.generateMipmaps=!1}else if(D){if(se){let ne=vt(ae);t.texStorage2D(n.TEXTURE_2D,we,Ie,ne.width,ne.height)}ue&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,_e,ze,ae)}else t.texImage2D(n.TEXTURE_2D,0,Ie,_e,ze,ae);m(M)&&h(J),Le.__version=Z.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function q(A,M,H){if(M.image.length!==6)return;let J=K(A,M),Q=M.source;t.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+H);let Z=i.get(Q);if(Q.version!==Z.__version||J===!0){t.activeTexture(n.TEXTURE0+H);let Le=it.getPrimaries(it.workingColorSpace),fe=M.colorSpace===Ri?null:it.getPrimaries(M.colorSpace),Ee=M.colorSpace===Ri||Le===fe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);let Pe=M.isCompressedTexture||M.image[0].isCompressedTexture,ae=M.image[0]&&M.image[0].isDataTexture,_e=[];for(let $=0;$<6;$++)!Pe&&!ae?_e[$]=g(M.image[$],!0,r.maxCubemapSize):_e[$]=ae?M.image[$].image:M.image[$],_e[$]=Pt(M,_e[$]);let ze=_e[0],Ie=a.convert(M.format,M.colorSpace),me=a.convert(M.type),We=b(M.internalFormat,Ie,me,M.colorSpace),D=M.isVideoTexture!==!0,se=Z.__version===void 0||J===!0,ue=Q.dataReady,we=R(M,ze);ye(n.TEXTURE_CUBE_MAP,M);let ne;if(Pe){D&&se&&t.texStorage2D(n.TEXTURE_CUBE_MAP,we,We,ze.width,ze.height);for(let $=0;$<6;$++){ne=_e[$].mipmaps;for(let Ae=0;Ae<ne.length;Ae++){let He=ne[Ae];M.format!==Un?Ie!==null?D?ue&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ae,0,0,He.width,He.height,Ie,He.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ae,We,He.width,He.height,0,He.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ae,0,0,He.width,He.height,Ie,me,He.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ae,We,He.width,He.height,0,Ie,me,He.data)}}}else{if(ne=M.mipmaps,D&&se){ne.length>0&&we++;let $=vt(_e[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,we,We,$.width,$.height)}for(let $=0;$<6;$++)if(ae){D?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,_e[$].width,_e[$].height,Ie,me,_e[$].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,We,_e[$].width,_e[$].height,0,Ie,me,_e[$].data);for(let Ae=0;Ae<ne.length;Ae++){let gt=ne[Ae].image[$].image;D?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ae+1,0,0,gt.width,gt.height,Ie,me,gt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ae+1,We,gt.width,gt.height,0,Ie,me,gt.data)}}else{D?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,Ie,me,_e[$]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,We,Ie,me,_e[$]);for(let Ae=0;Ae<ne.length;Ae++){let He=ne[Ae];D?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ae+1,0,0,Ie,me,He.image[$]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ae+1,We,Ie,me,He.image[$])}}}m(M)&&h(n.TEXTURE_CUBE_MAP),Z.__version=Q.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function j(A,M,H,J,Q,Z){let Le=a.convert(H.format,H.colorSpace),fe=a.convert(H.type),Ee=b(H.internalFormat,Le,fe,H.colorSpace),Pe=i.get(M),ae=i.get(H);if(ae.__renderTarget=M,!Pe.__hasExternalTextures){let _e=Math.max(1,M.width>>Z),ze=Math.max(1,M.height>>Z);Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?t.texImage3D(Q,Z,Ee,_e,ze,M.depth,0,Le,fe,null):t.texImage2D(Q,Z,Ee,_e,ze,0,Le,fe,null)}t.bindFramebuffer(n.FRAMEBUFFER,A),he(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,J,Q,ae.__webglTexture,0,Qe(M)):(Q===n.TEXTURE_2D||Q>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,J,Q,ae.__webglTexture,Z),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Me(A,M,H){if(n.bindRenderbuffer(n.RENDERBUFFER,A),M.depthBuffer){let J=M.depthTexture,Q=J&&J.isDepthTexture?J.type:null,Z=y(M.stencilBuffer,Q),Le=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=Qe(M);he(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,fe,Z,M.width,M.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,fe,Z,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,Z,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Le,n.RENDERBUFFER,A)}else{let J=M.textures;for(let Q=0;Q<J.length;Q++){let Z=J[Q],Le=a.convert(Z.format,Z.colorSpace),fe=a.convert(Z.type),Ee=b(Z.internalFormat,Le,fe,Z.colorSpace),Pe=Qe(M);H&&he(M)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Pe,Ee,M.width,M.height):he(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Pe,Ee,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,Ee,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ve(A,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,A),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=i.get(M.depthTexture);J.__renderTarget=M,(!J.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),G(M.depthTexture,0);let Q=J.__webglTexture,Z=Qe(M);if(M.depthTexture.format===$r)he(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Q,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Q,0);else if(M.depthTexture.format===sa)he(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Q,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Ue(A){let M=i.get(A),H=A.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==A.depthTexture){let J=A.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),J){let Q=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,J.removeEventListener("dispose",Q)};J.addEventListener("dispose",Q),M.__depthDisposeCallback=Q}M.__boundDepthTexture=J}if(A.depthTexture&&!M.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");let J=A.texture.mipmaps;J&&J.length>0?ve(M.__webglFramebuffer[0],A):ve(M.__webglFramebuffer,A)}else if(H){M.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[J]),M.__webglDepthbuffer[J]===void 0)M.__webglDepthbuffer[J]=n.createRenderbuffer(),Me(M.__webglDepthbuffer[J],A,!1);else{let Q=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=M.__webglDepthbuffer[J];n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,Z)}}else{let J=A.texture.mipmaps;if(J&&J.length>0?t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),Me(M.__webglDepthbuffer,A,!1);else{let Q=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,Z)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function xt(A,M,H){let J=i.get(A);M!==void 0&&j(J.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&Ue(A)}function L(A){let M=A.texture,H=i.get(A),J=i.get(M);A.addEventListener("dispose",T);let Q=A.textures,Z=A.isWebGLCubeRenderTarget===!0,Le=Q.length>1;if(Le||(J.__webglTexture===void 0&&(J.__webglTexture=n.createTexture()),J.__version=M.version,s.memory.textures++),Z){H.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(M.mipmaps&&M.mipmaps.length>0){H.__webglFramebuffer[fe]=[];for(let Ee=0;Ee<M.mipmaps.length;Ee++)H.__webglFramebuffer[fe][Ee]=n.createFramebuffer()}else H.__webglFramebuffer[fe]=n.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){H.__webglFramebuffer=[];for(let fe=0;fe<M.mipmaps.length;fe++)H.__webglFramebuffer[fe]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(Le)for(let fe=0,Ee=Q.length;fe<Ee;fe++){let Pe=i.get(Q[fe]);Pe.__webglTexture===void 0&&(Pe.__webglTexture=n.createTexture(),s.memory.textures++)}if(A.samples>0&&he(A)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let fe=0;fe<Q.length;fe++){let Ee=Q[fe];H.__webglColorRenderbuffer[fe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[fe]);let Pe=a.convert(Ee.format,Ee.colorSpace),ae=a.convert(Ee.type),_e=b(Ee.internalFormat,Pe,ae,Ee.colorSpace,A.isXRRenderTarget===!0),ze=Qe(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,ze,_e,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,H.__webglColorRenderbuffer[fe])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),Me(H.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Z){t.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture),ye(n.TEXTURE_CUBE_MAP,M);for(let fe=0;fe<6;fe++)if(M.mipmaps&&M.mipmaps.length>0)for(let Ee=0;Ee<M.mipmaps.length;Ee++)j(H.__webglFramebuffer[fe][Ee],A,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ee);else j(H.__webglFramebuffer[fe],A,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);m(M)&&h(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Le){for(let fe=0,Ee=Q.length;fe<Ee;fe++){let Pe=Q[fe],ae=i.get(Pe),_e=n.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(_e=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(_e,ae.__webglTexture),ye(_e,Pe),j(H.__webglFramebuffer,A,Pe,n.COLOR_ATTACHMENT0+fe,_e,0),m(Pe)&&h(_e)}t.unbindTexture()}else{let fe=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(fe=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(fe,J.__webglTexture),ye(fe,M),M.mipmaps&&M.mipmaps.length>0)for(let Ee=0;Ee<M.mipmaps.length;Ee++)j(H.__webglFramebuffer[Ee],A,M,n.COLOR_ATTACHMENT0,fe,Ee);else j(H.__webglFramebuffer,A,M,n.COLOR_ATTACHMENT0,fe,0);m(M)&&h(fe),t.unbindTexture()}A.depthBuffer&&Ue(A)}function nt(A){let M=A.textures;for(let H=0,J=M.length;H<J;H++){let Q=M[H];if(m(Q)){let Z=S(A),Le=i.get(Q).__webglTexture;t.bindTexture(Z,Le),h(Z),t.unbindTexture()}}}let Ce=[],Se=[];function de(A){if(A.samples>0){if(he(A)===!1){let M=A.textures,H=A.width,J=A.height,Q=n.COLOR_BUFFER_BIT,Z=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Le=i.get(A),fe=M.length>1;if(fe)for(let Pe=0;Pe<M.length;Pe++)t.bindFramebuffer(n.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Le.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Le.__webglMultisampledFramebuffer);let Ee=A.texture.mipmaps;Ee&&Ee.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Le.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let Pe=0;Pe<M.length;Pe++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(Q|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(Q|=n.STENCIL_BUFFER_BIT)),fe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Le.__webglColorRenderbuffer[Pe]);let ae=i.get(M[Pe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ae,0)}n.blitFramebuffer(0,0,H,J,0,0,H,J,Q,n.NEAREST),f===!0&&(Ce.length=0,Se.length=0,Ce.push(n.COLOR_ATTACHMENT0+Pe),A.depthBuffer&&A.resolveDepthBuffer===!1&&(Ce.push(Z),Se.push(Z),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Se)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ce))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),fe)for(let Pe=0;Pe<M.length;Pe++){t.bindFramebuffer(n.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.RENDERBUFFER,Le.__webglColorRenderbuffer[Pe]);let ae=i.get(M[Pe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Le.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.TEXTURE_2D,ae,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Le.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&f){let M=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function Qe(A){return Math.min(r.maxSamples,A.samples)}function he(A){let M=i.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Re(A){let M=s.render.frame;c.get(A)!==M&&(c.set(A,M),A.update())}function Pt(A,M){let H=A.colorSpace,J=A.format,Q=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||H!==mr&&H!==Ri&&(it.getTransfer(H)===ct?(J!==Un||Q!==Wn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),M}function vt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=O,this.resetTextureUnits=P,this.setTexture2D=G,this.setTexture2DArray=V,this.setTexture3D=k,this.setTextureCube=B,this.rebindTextures=xt,this.setupRenderTarget=L,this.updateRenderTargetMipmap=nt,this.updateMultisampleRenderTarget=de,this.setupDepthRenderbuffer=Ue,this.setupFrameBufferTexture=j,this.useMultisampledRTT=he}function w1(n,e){function t(i,r=Ri){let a,s=it.getTransfer(r);if(i===Wn)return n.UNSIGNED_BYTE;if(i===ko)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Vo)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Yf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Zf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===qf)return n.BYTE;if(i===Xf)return n.SHORT;if(i===ia)return n.UNSIGNED_SHORT;if(i===zo)return n.INT;if(i===$i)return n.UNSIGNED_INT;if(i===qn)return n.FLOAT;if(i===ra)return n.HALF_FLOAT;if(i===Jf)return n.ALPHA;if(i===Kf)return n.RGB;if(i===Un)return n.RGBA;if(i===$r)return n.DEPTH_COMPONENT;if(i===sa)return n.DEPTH_STENCIL;if(i===Ho)return n.RED;if(i===Go)return n.RED_INTEGER;if(i===$f)return n.RG;if(i===Wo)return n.RG_INTEGER;if(i===qo)return n.RGBA_INTEGER;if(i===ts||i===ns||i===is||i===rs)if(s===ct)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===ts)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ns)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===is)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===rs)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===ts)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ns)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===is)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===rs)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Xo||i===Yo||i===Zo||i===Jo)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===Xo)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Yo)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Zo)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Jo)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ko||i===$o||i===jo)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(i===Ko||i===$o)return s===ct?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===jo)return s===ct?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Qo||i===el||i===tl||i===nl||i===il||i===rl||i===al||i===sl||i===ol||i===ll||i===fl||i===cl||i===ul||i===dl)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(i===Qo)return s===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===el)return s===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===tl)return s===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===nl)return s===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===il)return s===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===rl)return s===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===al)return s===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===sl)return s===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ol)return s===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ll)return s===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===fl)return s===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===cl)return s===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ul)return s===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===dl)return s===ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===hl||i===pl||i===ml)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(i===hl)return s===ct?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===pl)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ml)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===xl||i===gl||i===_l||i===vl)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(i===xl)return a.COMPRESSED_RED_RGTC1_EXT;if(i===gl)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===_l)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===vl)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===aa?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var T1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,A1=`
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

}`,vc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Wa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Yt({vertexShader:T1,fragmentShader:A1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ct(new wi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},yc=class extends bi{constructor(e,t){super();let i=this,r=null,a=1,s=null,o="local-floor",f=1,l=null,c=null,u=null,d=null,p=null,x=null,g=typeof XRWebGLBinding<"u",m=new vc,h={},S=t.getContextAttributes(),b=null,y=null,R=[],C=[],T=new Ze,I=null,_=new kt;_.viewport=new ft;let v=new kt;v.viewport=new ft;let E=[_,v],P=new Co,O=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let q=R[W];return q===void 0&&(q=new ea,R[W]=q),q.getTargetRaySpace()},this.getControllerGrip=function(W){let q=R[W];return q===void 0&&(q=new ea,R[W]=q),q.getGripSpace()},this.getHand=function(W){let q=R[W];return q===void 0&&(q=new ea,R[W]=q),q.getHandSpace()};function G(W){let q=C.indexOf(W.inputSource);if(q===-1)return;let j=R[q];j!==void 0&&(j.update(W.inputSource,W.frame,l||s),j.dispatchEvent({type:W.type,data:W.inputSource}))}function V(){r.removeEventListener("select",G),r.removeEventListener("selectstart",G),r.removeEventListener("selectend",G),r.removeEventListener("squeeze",G),r.removeEventListener("squeezestart",G),r.removeEventListener("squeezeend",G),r.removeEventListener("end",V),r.removeEventListener("inputsourceschange",k);for(let W=0;W<R.length;W++){let q=C[W];q!==null&&(C[W]=null,R[W].disconnect(q))}O=null,F=null,m.reset();for(let W in h)delete h[W];e.setRenderTarget(b),p=null,d=null,u=null,r=null,y=null,ce.stop(),i.isPresenting=!1,e.setPixelRatio(I),e.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){a=W,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||s},this.setReferenceSpace=function(W){l=W},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return x},this.getSession=function(){return r},this.setSession=async function(W){if(r=W,r!==null){if(b=e.getRenderTarget(),r.addEventListener("select",G),r.addEventListener("selectstart",G),r.addEventListener("selectend",G),r.addEventListener("squeeze",G),r.addEventListener("squeezestart",G),r.addEventListener("squeezeend",G),r.addEventListener("end",V),r.addEventListener("inputsourceschange",k),S.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(T),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let j=null,Me=null,ve=null;S.depth&&(ve=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,j=S.stencil?sa:$r,Me=S.stencil?aa:$i);let Ue={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:a};u=this.getBinding(),d=u.createProjectionLayer(Ue),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Dn(d.textureWidth,d.textureHeight,{format:Un,type:Wn,depthTexture:new gr(d.textureWidth,d.textureHeight,Me,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let j={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(r,t,j),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new Dn(p.framebufferWidth,p.framebufferHeight,{format:Un,type:Wn,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(f),l=null,s=await r.requestReferenceSpace(o),ce.setContext(r),ce.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function k(W){for(let q=0;q<W.removed.length;q++){let j=W.removed[q],Me=C.indexOf(j);Me>=0&&(C[Me]=null,R[Me].disconnect(j))}for(let q=0;q<W.added.length;q++){let j=W.added[q],Me=C.indexOf(j);if(Me===-1){for(let Ue=0;Ue<R.length;Ue++)if(Ue>=C.length){C.push(j),Me=Ue;break}else if(C[Ue]===null){C[Ue]=j,Me=Ue;break}if(Me===-1)break}let ve=R[Me];ve&&ve.connect(j)}}let B=new U,te=new U;function oe(W,q,j){B.setFromMatrixPosition(q.matrixWorld),te.setFromMatrixPosition(j.matrixWorld);let Me=B.distanceTo(te),ve=q.projectionMatrix.elements,Ue=j.projectionMatrix.elements,xt=ve[14]/(ve[10]-1),L=ve[14]/(ve[10]+1),nt=(ve[9]+1)/ve[5],Ce=(ve[9]-1)/ve[5],Se=(ve[8]-1)/ve[0],de=(Ue[8]+1)/Ue[0],Qe=xt*Se,he=xt*de,Re=Me/(-Se+de),Pt=Re*-Se;if(q.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(Pt),W.translateZ(Re),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),ve[10]===-1)W.projectionMatrix.copy(q.projectionMatrix),W.projectionMatrixInverse.copy(q.projectionMatrixInverse);else{let vt=xt+Re,A=L+Re,M=Qe-Pt,H=he+(Me-Pt),J=nt*L/A*vt,Q=Ce*L/A*vt;W.projectionMatrix.makePerspective(M,H,J,Q,vt,A),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function ee(W,q){q===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(q.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(r===null)return;let q=W.near,j=W.far;m.texture!==null&&(m.depthNear>0&&(q=m.depthNear),m.depthFar>0&&(j=m.depthFar)),P.near=v.near=_.near=q,P.far=v.far=_.far=j,(O!==P.near||F!==P.far)&&(r.updateRenderState({depthNear:P.near,depthFar:P.far}),O=P.near,F=P.far),P.layers.mask=W.layers.mask|6,_.layers.mask=P.layers.mask&3,v.layers.mask=P.layers.mask&5;let Me=W.parent,ve=P.cameras;ee(P,Me);for(let Ue=0;Ue<ve.length;Ue++)ee(ve[Ue],Me);ve.length===2?oe(P,_,v):P.projectionMatrix.copy(_.projectionMatrix),ye(W,P,Me)};function ye(W,q,j){j===null?W.matrix.copy(q.matrixWorld):(W.matrix.copy(j.matrixWorld),W.matrix.invert(),W.matrix.multiply(q.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(q.projectionMatrix),W.projectionMatrixInverse.copy(q.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=so*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(d===null&&p===null))return f},this.setFoveation=function(W){f=W,d!==null&&(d.fixedFoveation=W),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=W)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(P)},this.getCameraTexture=function(W){return h[W]};let K=null;function le(W,q){if(c=q.getViewerPose(l||s),x=q,c!==null){let j=c.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let Me=!1;j.length!==P.cameras.length&&(P.cameras.length=0,Me=!0);for(let L=0;L<j.length;L++){let nt=j[L],Ce=null;if(p!==null)Ce=p.getViewport(nt);else{let de=u.getViewSubImage(d,nt);Ce=de.viewport,L===0&&(e.setRenderTargetTextures(y,de.colorTexture,de.depthStencilTexture),e.setRenderTarget(y))}let Se=E[L];Se===void 0&&(Se=new kt,Se.layers.enable(L),Se.viewport=new ft,E[L]=Se),Se.matrix.fromArray(nt.transform.matrix),Se.matrix.decompose(Se.position,Se.quaternion,Se.scale),Se.projectionMatrix.fromArray(nt.projectionMatrix),Se.projectionMatrixInverse.copy(Se.projectionMatrix).invert(),Se.viewport.set(Ce.x,Ce.y,Ce.width,Ce.height),L===0&&(P.matrix.copy(Se.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Me===!0&&P.cameras.push(Se)}let ve=r.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&g){u=i.getBinding();let L=u.getDepthInformation(j[0]);L&&L.isValid&&L.texture&&m.init(L,r.renderState)}if(ve&&ve.includes("camera-access")&&g){e.state.unbindTexture(),u=i.getBinding();for(let L=0;L<j.length;L++){let nt=j[L].camera;if(nt){let Ce=h[nt];Ce||(Ce=new Wa,h[nt]=Ce);let Se=u.getCameraImage(nt);Ce.sourceTexture=Se}}}}for(let j=0;j<R.length;j++){let Me=C[j],ve=R[j];Me!==null&&ve!==void 0&&ve.update(Me,q,l||s)}K&&K(W,q),q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:q}),x=null}let ce=new mh;ce.setAnimationLoop(le),this.setAnimationLoop=function(W){K=W},this.dispose=function(){}}},wr=new Sn,E1=new ot;function C1(n,e){function t(m,h){m.matrixAutoUpdate===!0&&m.updateMatrix(),h.value.copy(m.matrix)}function i(m,h){h.color.getRGB(m.fogColor.value,ic(n)),h.isFog?(m.fogNear.value=h.near,m.fogFar.value=h.far):h.isFogExp2&&(m.fogDensity.value=h.density)}function r(m,h,S,b,y){h.isMeshBasicMaterial||h.isMeshLambertMaterial?a(m,h):h.isMeshToonMaterial?(a(m,h),u(m,h)):h.isMeshPhongMaterial?(a(m,h),c(m,h)):h.isMeshStandardMaterial?(a(m,h),d(m,h),h.isMeshPhysicalMaterial&&p(m,h,y)):h.isMeshMatcapMaterial?(a(m,h),x(m,h)):h.isMeshDepthMaterial?a(m,h):h.isMeshDistanceMaterial?(a(m,h),g(m,h)):h.isMeshNormalMaterial?a(m,h):h.isLineBasicMaterial?(s(m,h),h.isLineDashedMaterial&&o(m,h)):h.isPointsMaterial?f(m,h,S,b):h.isSpriteMaterial?l(m,h):h.isShadowMaterial?(m.color.value.copy(h.color),m.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function a(m,h){m.opacity.value=h.opacity,h.color&&m.diffuse.value.copy(h.color),h.emissive&&m.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(m.map.value=h.map,t(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.bumpMap&&(m.bumpMap.value=h.bumpMap,t(h.bumpMap,m.bumpMapTransform),m.bumpScale.value=h.bumpScale,h.side===Vt&&(m.bumpScale.value*=-1)),h.normalMap&&(m.normalMap.value=h.normalMap,t(h.normalMap,m.normalMapTransform),m.normalScale.value.copy(h.normalScale),h.side===Vt&&m.normalScale.value.negate()),h.displacementMap&&(m.displacementMap.value=h.displacementMap,t(h.displacementMap,m.displacementMapTransform),m.displacementScale.value=h.displacementScale,m.displacementBias.value=h.displacementBias),h.emissiveMap&&(m.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,m.emissiveMapTransform)),h.specularMap&&(m.specularMap.value=h.specularMap,t(h.specularMap,m.specularMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest);let S=e.get(h),b=S.envMap,y=S.envMapRotation;b&&(m.envMap.value=b,wr.copy(y),wr.x*=-1,wr.y*=-1,wr.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(wr.y*=-1,wr.z*=-1),m.envMapRotation.value.setFromMatrix4(E1.makeRotationFromEuler(wr)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=h.reflectivity,m.ior.value=h.ior,m.refractionRatio.value=h.refractionRatio),h.lightMap&&(m.lightMap.value=h.lightMap,m.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,m.lightMapTransform)),h.aoMap&&(m.aoMap.value=h.aoMap,m.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,m.aoMapTransform))}function s(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,h.map&&(m.map.value=h.map,t(h.map,m.mapTransform))}function o(m,h){m.dashSize.value=h.dashSize,m.totalSize.value=h.dashSize+h.gapSize,m.scale.value=h.scale}function f(m,h,S,b){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.size.value=h.size*S,m.scale.value=b*.5,h.map&&(m.map.value=h.map,t(h.map,m.uvTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function l(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.rotation.value=h.rotation,h.map&&(m.map.value=h.map,t(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function c(m,h){m.specular.value.copy(h.specular),m.shininess.value=Math.max(h.shininess,1e-4)}function u(m,h){h.gradientMap&&(m.gradientMap.value=h.gradientMap)}function d(m,h){m.metalness.value=h.metalness,h.metalnessMap&&(m.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,m.metalnessMapTransform)),m.roughness.value=h.roughness,h.roughnessMap&&(m.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,m.roughnessMapTransform)),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)}function p(m,h,S){m.ior.value=h.ior,h.sheen>0&&(m.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),m.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(m.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,m.sheenColorMapTransform)),h.sheenRoughnessMap&&(m.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,m.sheenRoughnessMapTransform))),h.clearcoat>0&&(m.clearcoat.value=h.clearcoat,m.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(m.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,m.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(m.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Vt&&m.clearcoatNormalScale.value.negate())),h.dispersion>0&&(m.dispersion.value=h.dispersion),h.iridescence>0&&(m.iridescence.value=h.iridescence,m.iridescenceIOR.value=h.iridescenceIOR,m.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(m.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,m.iridescenceMapTransform)),h.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),h.transmission>0&&(m.transmission.value=h.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),h.transmissionMap&&(m.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,m.transmissionMapTransform)),m.thickness.value=h.thickness,h.thicknessMap&&(m.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=h.attenuationDistance,m.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(m.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(m.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=h.specularIntensity,m.specularColor.value.copy(h.specularColor),h.specularColorMap&&(m.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,m.specularColorMapTransform)),h.specularIntensityMap&&(m.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,h){h.matcap&&(m.matcap.value=h.matcap)}function g(m,h){let S=e.get(h).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function R1(n,e,t,i){let r={},a={},s=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function f(S,b){let y=b.program;i.uniformBlockBinding(S,y)}function l(S,b){let y=r[S.id];y===void 0&&(x(S),y=c(S),r[S.id]=y,S.addEventListener("dispose",m));let R=b.program;i.updateUBOMapping(S,R);let C=e.render.frame;a[S.id]!==C&&(d(S),a[S.id]=C)}function c(S){let b=u();S.__bindingPointIndex=b;let y=n.createBuffer(),R=S.__size,C=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,R,C),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,y),y}function u(){for(let S=0;S<o;S++)if(s.indexOf(S)===-1)return s.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(S){let b=r[S.id],y=S.uniforms,R=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let C=0,T=y.length;C<T;C++){let I=Array.isArray(y[C])?y[C]:[y[C]];for(let _=0,v=I.length;_<v;_++){let E=I[_];if(p(E,C,_,R)===!0){let P=E.__offset,O=Array.isArray(E.value)?E.value:[E.value],F=0;for(let G=0;G<O.length;G++){let V=O[G],k=g(V);typeof V=="number"||typeof V=="boolean"?(E.__data[0]=V,n.bufferSubData(n.UNIFORM_BUFFER,P+F,E.__data)):V.isMatrix3?(E.__data[0]=V.elements[0],E.__data[1]=V.elements[1],E.__data[2]=V.elements[2],E.__data[3]=0,E.__data[4]=V.elements[3],E.__data[5]=V.elements[4],E.__data[6]=V.elements[5],E.__data[7]=0,E.__data[8]=V.elements[6],E.__data[9]=V.elements[7],E.__data[10]=V.elements[8],E.__data[11]=0):(V.toArray(E.__data,F),F+=k.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,P,E.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(S,b,y,R){let C=S.value,T=b+"_"+y;if(R[T]===void 0)return typeof C=="number"||typeof C=="boolean"?R[T]=C:R[T]=C.clone(),!0;{let I=R[T];if(typeof C=="number"||typeof C=="boolean"){if(I!==C)return R[T]=C,!0}else if(I.equals(C)===!1)return I.copy(C),!0}return!1}function x(S){let b=S.uniforms,y=0,R=16;for(let T=0,I=b.length;T<I;T++){let _=Array.isArray(b[T])?b[T]:[b[T]];for(let v=0,E=_.length;v<E;v++){let P=_[v],O=Array.isArray(P.value)?P.value:[P.value];for(let F=0,G=O.length;F<G;F++){let V=O[F],k=g(V),B=y%R,te=B%k.boundary,oe=B+te;y+=te,oe!==0&&R-oe<k.storage&&(y+=R-oe),P.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=y,y+=k.storage}}}let C=y%R;return C>0&&(y+=R-C),S.__size=y,S.__cache={},this}function g(S){let b={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(b.boundary=4,b.storage=4):S.isVector2?(b.boundary=8,b.storage=8):S.isVector3||S.isColor?(b.boundary=16,b.storage=12):S.isVector4?(b.boundary=16,b.storage=16):S.isMatrix3?(b.boundary=48,b.storage=48):S.isMatrix4?(b.boundary=64,b.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),b}function m(S){let b=S.target;b.removeEventListener("dispose",m);let y=s.indexOf(b.__bindingPointIndex);s.splice(y,1),n.deleteBuffer(r[b.id]),delete r[b.id],delete a[b.id]}function h(){for(let S in r)n.deleteBuffer(r[S]);s=[],r={},a={}}return{bind:f,update:l,dispose:h}}var wl=class{constructor(e={}){let{canvas:t=Vd(),context:i=null,depth:r=!0,stencil:a=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:f=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=s;let x=new Uint32Array(4),g=new Int32Array(4),m=null,h=null,S=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ci,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,R=!1;this._outputColorSpace=Zt;let C=0,T=0,I=null,_=-1,v=null,E=new ft,P=new ft,O=null,F=new Ve(0),G=0,V=t.width,k=t.height,B=1,te=null,oe=null,ee=new ft(0,0,V,k),ye=new ft(0,0,V,k),K=!1,le=new Xi,ce=!1,W=!1,q=new ot,j=new U,Me=new ft,ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ue=!1;function xt(){return I===null?B:1}let L=i;function nt(w,N){return t.getContext(w,N)}try{let w={alpha:!0,depth:r,stencil:a,antialias:o,premultipliedAlpha:f,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ue,!1),t.addEventListener("webglcontextrestored",we,!1),t.addEventListener("webglcontextcreationerror",ne,!1),L===null){let N="webgl2";if(L=nt(N,w),L===null)throw nt(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Ce,Se,de,Qe,he,Re,Pt,vt,A,M,H,J,Q,Z,Le,fe,Ee,Pe,ae,_e,ze,Ie,me,We;function D(){Ce=new Y0(L),Ce.init(),Ie=new w1(L,Ce),Se=new k0(L,Ce,e,Ie),de=new S1(L,Ce),Se.reversedDepthBuffer&&d&&de.buffers.depth.setReversed(!0),Qe=new K0(L),he=new f1,Re=new b1(L,Ce,de,he,Se,Ie,Qe),Pt=new H0(y),vt=new X0(y),A=new nm(L),me=new O0(L,A),M=new Z0(L,A,Qe,me),H=new j0(L,M,A,Qe),ae=new $0(L,Se,Re),fe=new V0(he),J=new l1(y,Pt,vt,Ce,Se,me,fe),Q=new C1(y,he),Z=new u1,Le=new g1(Ce),Pe=new B0(y,Pt,vt,de,H,p,f),Ee=new y1(y,H,Se),We=new R1(L,Qe,Se,de),_e=new z0(L,Ce,Qe),ze=new J0(L,Ce,Qe),Qe.programs=J.programs,y.capabilities=Se,y.extensions=Ce,y.properties=he,y.renderLists=Z,y.shadowMap=Ee,y.state=de,y.info=Qe}D();let se=new yc(y,L);this.xr=se,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let w=Ce.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Ce.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(w){w!==void 0&&(B=w,this.setSize(V,k,!1))},this.getSize=function(w){return w.set(V,k)},this.setSize=function(w,N,X=!0){if(se.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=w,k=N,t.width=Math.floor(w*B),t.height=Math.floor(N*B),X===!0&&(t.style.width=w+"px",t.style.height=N+"px"),this.setViewport(0,0,w,N)},this.getDrawingBufferSize=function(w){return w.set(V*B,k*B).floor()},this.setDrawingBufferSize=function(w,N,X){V=w,k=N,B=X,t.width=Math.floor(w*X),t.height=Math.floor(N*X),this.setViewport(0,0,w,N)},this.getCurrentViewport=function(w){return w.copy(E)},this.getViewport=function(w){return w.copy(ee)},this.setViewport=function(w,N,X,Y){w.isVector4?ee.set(w.x,w.y,w.z,w.w):ee.set(w,N,X,Y),de.viewport(E.copy(ee).multiplyScalar(B).round())},this.getScissor=function(w){return w.copy(ye)},this.setScissor=function(w,N,X,Y){w.isVector4?ye.set(w.x,w.y,w.z,w.w):ye.set(w,N,X,Y),de.scissor(P.copy(ye).multiplyScalar(B).round())},this.getScissorTest=function(){return K},this.setScissorTest=function(w){de.setScissorTest(K=w)},this.setOpaqueSort=function(w){te=w},this.setTransparentSort=function(w){oe=w},this.getClearColor=function(w){return w.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor(...arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha(...arguments)},this.clear=function(w=!0,N=!0,X=!0){let Y=0;if(w){let z=!1;if(I!==null){let re=I.texture.format;z=re===qo||re===Wo||re===Go}if(z){let re=I.texture.type,ge=re===Wn||re===$i||re===ia||re===aa||re===ko||re===Vo,Te=Pe.getClearColor(),be=Pe.getClearAlpha(),Be=Te.r,ke=Te.g,De=Te.b;ge?(x[0]=Be,x[1]=ke,x[2]=De,x[3]=be,L.clearBufferuiv(L.COLOR,0,x)):(g[0]=Be,g[1]=ke,g[2]=De,g[3]=be,L.clearBufferiv(L.COLOR,0,g))}else Y|=L.COLOR_BUFFER_BIT}N&&(Y|=L.DEPTH_BUFFER_BIT),X&&(Y|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ue,!1),t.removeEventListener("webglcontextrestored",we,!1),t.removeEventListener("webglcontextcreationerror",ne,!1),Pe.dispose(),Z.dispose(),Le.dispose(),he.dispose(),Pt.dispose(),vt.dispose(),H.dispose(),me.dispose(),We.dispose(),J.dispose(),se.dispose(),se.removeEventListener("sessionstart",$n),se.removeEventListener("sessionend",Au),sr.stop()};function ue(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function we(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let w=Qe.autoReset,N=Ee.enabled,X=Ee.autoUpdate,Y=Ee.needsUpdate,z=Ee.type;D(),Qe.autoReset=w,Ee.enabled=N,Ee.autoUpdate=X,Ee.needsUpdate=Y,Ee.type=z}function ne(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function $(w){let N=w.target;N.removeEventListener("dispose",$),Ae(N)}function Ae(w){He(w),he.remove(w)}function He(w){let N=he.get(w).programs;N!==void 0&&(N.forEach(function(X){J.releaseProgram(X)}),w.isShaderMaterial&&J.releaseShaderCache(w))}this.renderBufferDirect=function(w,N,X,Y,z,re){N===null&&(N=ve);let ge=z.isMesh&&z.matrixWorld.determinant()<0,Te=xp(w,N,X,Y,z);de.setMaterial(Y,ge);let be=X.index,Be=1;if(Y.wireframe===!0){if(be=M.getWireframeAttribute(X),be===void 0)return;Be=2}let ke=X.drawRange,De=X.attributes.position,$e=ke.start*Be,pt=(ke.start+ke.count)*Be;re!==null&&($e=Math.max($e,re.start*Be),pt=Math.min(pt,(re.start+re.count)*Be)),be!==null?($e=Math.max($e,0),pt=Math.min(pt,be.count)):De!=null&&($e=Math.max($e,0),pt=Math.min(pt,De.count));let It=pt-$e;if(It<0||It===1/0)return;me.setup(z,Y,Te,X,be);let yt,mt=_e;if(be!==null&&(yt=A.get(be),mt=ze,mt.setIndex(yt)),z.isMesh)Y.wireframe===!0?(de.setLineWidth(Y.wireframeLinewidth*xt()),mt.setMode(L.LINES)):mt.setMode(L.TRIANGLES);else if(z.isLine){let Fe=Y.linewidth;Fe===void 0&&(Fe=1),de.setLineWidth(Fe*xt()),z.isLineSegments?mt.setMode(L.LINES):z.isLineLoop?mt.setMode(L.LINE_LOOP):mt.setMode(L.LINE_STRIP)}else z.isPoints?mt.setMode(L.POINTS):z.isSprite&&mt.setMode(L.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)jr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),mt.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(Ce.get("WEBGL_multi_draw"))mt.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let Fe=z._multiDrawStarts,At=z._multiDrawCounts,at=z._multiDrawCount,_n=be?A.get(be).bytesPerElement:1,Nr=he.get(Y).currentProgram.getUniforms();for(let vn=0;vn<at;vn++)Nr.setValue(L,"_gl_DrawID",vn),mt.render(Fe[vn]/_n,At[vn])}else if(z.isInstancedMesh)mt.renderInstances($e,It,z.count);else if(X.isInstancedBufferGeometry){let Fe=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,At=Math.min(X.instanceCount,Fe);mt.renderInstances($e,It,At)}else mt.render($e,It)};function gt(w,N,X){w.transparent===!0&&w.side===en&&w.forceSinglePass===!1?(w.side=Vt,w.needsUpdate=!0,Us(w,N,X),w.side=Si,w.needsUpdate=!0,Us(w,N,X),w.side=en):Us(w,N,X)}this.compile=function(w,N,X=null){X===null&&(X=w),h=Le.get(X),h.init(N),b.push(h),X.traverseVisible(function(z){z.isLight&&z.layers.test(N.layers)&&(h.pushLight(z),z.castShadow&&h.pushShadow(z))}),w!==X&&w.traverseVisible(function(z){z.isLight&&z.layers.test(N.layers)&&(h.pushLight(z),z.castShadow&&h.pushShadow(z))}),h.setupLights();let Y=new Set;return w.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let re=z.material;if(re)if(Array.isArray(re))for(let ge=0;ge<re.length;ge++){let Te=re[ge];gt(Te,X,z),Y.add(Te)}else gt(re,X,z),Y.add(re)}),h=b.pop(),Y},this.compileAsync=function(w,N,X=null){let Y=this.compile(w,N,X);return new Promise(z=>{function re(){if(Y.forEach(function(ge){he.get(ge).currentProgram.isReady()&&Y.delete(ge)}),Y.size===0){z(w);return}setTimeout(re,10)}Ce.get("KHR_parallel_shader_compile")!==null?re():setTimeout(re,10)})};let lt=null;function mi(w){lt&&lt(w)}function $n(){sr.stop()}function Au(){sr.start()}let sr=new mh;sr.setAnimationLoop(mi),typeof self<"u"&&sr.setContext(self),this.setAnimationLoop=function(w){lt=w,se.setAnimationLoop(w),w===null?sr.stop():sr.start()},se.addEventListener("sessionstart",$n),se.addEventListener("sessionend",Au),this.render=function(w,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(se.cameraAutoUpdate===!0&&se.updateCamera(N),N=se.getCamera()),w.isScene===!0&&w.onBeforeRender(y,w,N,I),h=Le.get(w,b.length),h.init(N),b.push(h),q.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),le.setFromProjectionMatrix(q,Vn,N.reversedDepth),W=this.localClippingEnabled,ce=fe.init(this.clippingPlanes,W),m=Z.get(w,S.length),m.init(),S.push(m),se.enabled===!0&&se.isPresenting===!0){let re=y.xr.getDepthSensingMesh();re!==null&&af(re,N,-1/0,y.sortObjects)}af(w,N,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(te,oe),Ue=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,Ue&&Pe.addToRenderList(m,w),this.info.render.frame++,ce===!0&&fe.beginShadows();let X=h.state.shadowsArray;Ee.render(X,w,N),ce===!0&&fe.endShadows(),this.info.autoReset===!0&&this.info.reset();let Y=m.opaque,z=m.transmissive;if(h.setupLights(),N.isArrayCamera){let re=N.cameras;if(z.length>0)for(let ge=0,Te=re.length;ge<Te;ge++){let be=re[ge];Cu(Y,z,w,be)}Ue&&Pe.render(w);for(let ge=0,Te=re.length;ge<Te;ge++){let be=re[ge];Eu(m,w,be,be.viewport)}}else z.length>0&&Cu(Y,z,w,N),Ue&&Pe.render(w),Eu(m,w,N);I!==null&&T===0&&(Re.updateMultisampleRenderTarget(I),Re.updateRenderTargetMipmap(I)),w.isScene===!0&&w.onAfterRender(y,w,N),me.resetDefaultState(),_=-1,v=null,b.pop(),b.length>0?(h=b[b.length-1],ce===!0&&fe.setGlobalState(y.clippingPlanes,h.state.camera)):h=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function af(w,N,X,Y){if(w.visible===!1)return;if(w.layers.test(N.layers)){if(w.isGroup)X=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(N);else if(w.isLight)h.pushLight(w),w.castShadow&&h.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||le.intersectsSprite(w)){Y&&Me.setFromMatrixPosition(w.matrixWorld).applyMatrix4(q);let ge=H.update(w),Te=w.material;Te.visible&&m.push(w,ge,Te,X,Me.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||le.intersectsObject(w))){let ge=H.update(w),Te=w.material;if(Y&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Me.copy(w.boundingSphere.center)):(ge.boundingSphere===null&&ge.computeBoundingSphere(),Me.copy(ge.boundingSphere.center)),Me.applyMatrix4(w.matrixWorld).applyMatrix4(q)),Array.isArray(Te)){let be=ge.groups;for(let Be=0,ke=be.length;Be<ke;Be++){let De=be[Be],$e=Te[De.materialIndex];$e&&$e.visible&&m.push(w,ge,$e,X,Me.z,De)}}else Te.visible&&m.push(w,ge,Te,X,Me.z,null)}}let re=w.children;for(let ge=0,Te=re.length;ge<Te;ge++)af(re[ge],N,X,Y)}function Eu(w,N,X,Y){let z=w.opaque,re=w.transmissive,ge=w.transparent;h.setupLightsView(X),ce===!0&&fe.setGlobalState(y.clippingPlanes,X),Y&&de.viewport(E.copy(Y)),z.length>0&&Ds(z,N,X),re.length>0&&Ds(re,N,X),ge.length>0&&Ds(ge,N,X),de.buffers.depth.setTest(!0),de.buffers.depth.setMask(!0),de.buffers.color.setMask(!0),de.setPolygonOffset(!1)}function Cu(w,N,X,Y){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[Y.id]===void 0&&(h.state.transmissionRenderTarget[Y.id]=new Dn(1,1,{generateMipmaps:!0,type:Ce.has("EXT_color_buffer_half_float")||Ce.has("EXT_color_buffer_float")?ra:Wn,minFilter:Ki,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:it.workingColorSpace}));let re=h.state.transmissionRenderTarget[Y.id],ge=Y.viewport||E;re.setSize(ge.z*y.transmissionResolutionScale,ge.w*y.transmissionResolutionScale);let Te=y.getRenderTarget(),be=y.getActiveCubeFace(),Be=y.getActiveMipmapLevel();y.setRenderTarget(re),y.getClearColor(F),G=y.getClearAlpha(),G<1&&y.setClearColor(16777215,.5),y.clear(),Ue&&Pe.render(X);let ke=y.toneMapping;y.toneMapping=Ci;let De=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),h.setupLightsView(Y),ce===!0&&fe.setGlobalState(y.clippingPlanes,Y),Ds(w,X,Y),Re.updateMultisampleRenderTarget(re),Re.updateRenderTargetMipmap(re),Ce.has("WEBGL_multisampled_render_to_texture")===!1){let $e=!1;for(let pt=0,It=N.length;pt<It;pt++){let yt=N[pt],mt=yt.object,Fe=yt.geometry,At=yt.material,at=yt.group;if(At.side===en&&mt.layers.test(Y.layers)){let _n=At.side;At.side=Vt,At.needsUpdate=!0,Ru(mt,X,Y,Fe,At,at),At.side=_n,At.needsUpdate=!0,$e=!0}}$e===!0&&(Re.updateMultisampleRenderTarget(re),Re.updateRenderTargetMipmap(re))}y.setRenderTarget(Te,be,Be),y.setClearColor(F,G),De!==void 0&&(Y.viewport=De),y.toneMapping=ke}function Ds(w,N,X){let Y=N.isScene===!0?N.overrideMaterial:null;for(let z=0,re=w.length;z<re;z++){let ge=w[z],Te=ge.object,be=ge.geometry,Be=ge.group,ke=ge.material;ke.allowOverride===!0&&Y!==null&&(ke=Y),Te.layers.test(X.layers)&&Ru(Te,N,X,be,ke,Be)}}function Ru(w,N,X,Y,z,re){w.onBeforeRender(y,N,X,Y,z,re),w.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),z.onBeforeRender(y,N,X,Y,w,re),z.transparent===!0&&z.side===en&&z.forceSinglePass===!1?(z.side=Vt,z.needsUpdate=!0,y.renderBufferDirect(X,N,Y,z,w,re),z.side=Si,z.needsUpdate=!0,y.renderBufferDirect(X,N,Y,z,w,re),z.side=en):y.renderBufferDirect(X,N,Y,z,w,re),w.onAfterRender(y,N,X,Y,z,re)}function Us(w,N,X){N.isScene!==!0&&(N=ve);let Y=he.get(w),z=h.state.lights,re=h.state.shadowsArray,ge=z.state.version,Te=J.getParameters(w,z.state,re,N,X),be=J.getProgramCacheKey(Te),Be=Y.programs;Y.environment=w.isMeshStandardMaterial?N.environment:null,Y.fog=N.fog,Y.envMap=(w.isMeshStandardMaterial?vt:Pt).get(w.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&w.envMap===null?N.environmentRotation:w.envMapRotation,Be===void 0&&(w.addEventListener("dispose",$),Be=new Map,Y.programs=Be);let ke=Be.get(be);if(ke!==void 0){if(Y.currentProgram===ke&&Y.lightsStateVersion===ge)return Iu(w,Te),ke}else Te.uniforms=J.getUniforms(w),w.onBeforeCompile(Te,y),ke=J.acquireProgram(Te,be),Be.set(be,ke),Y.uniforms=Te.uniforms;let De=Y.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(De.clippingPlanes=fe.uniform),Iu(w,Te),Y.needsLights=_p(w),Y.lightsStateVersion=ge,Y.needsLights&&(De.ambientLightColor.value=z.state.ambient,De.lightProbe.value=z.state.probe,De.directionalLights.value=z.state.directional,De.directionalLightShadows.value=z.state.directionalShadow,De.spotLights.value=z.state.spot,De.spotLightShadows.value=z.state.spotShadow,De.rectAreaLights.value=z.state.rectArea,De.ltc_1.value=z.state.rectAreaLTC1,De.ltc_2.value=z.state.rectAreaLTC2,De.pointLights.value=z.state.point,De.pointLightShadows.value=z.state.pointShadow,De.hemisphereLights.value=z.state.hemi,De.directionalShadowMap.value=z.state.directionalShadowMap,De.directionalShadowMatrix.value=z.state.directionalShadowMatrix,De.spotShadowMap.value=z.state.spotShadowMap,De.spotLightMatrix.value=z.state.spotLightMatrix,De.spotLightMap.value=z.state.spotLightMap,De.pointShadowMap.value=z.state.pointShadowMap,De.pointShadowMatrix.value=z.state.pointShadowMatrix),Y.currentProgram=ke,Y.uniformsList=null,ke}function Pu(w){if(w.uniformsList===null){let N=w.currentProgram.getUniforms();w.uniformsList=fa.seqWithValue(N.seq,w.uniforms)}return w.uniformsList}function Iu(w,N){let X=he.get(w);X.outputColorSpace=N.outputColorSpace,X.batching=N.batching,X.batchingColor=N.batchingColor,X.instancing=N.instancing,X.instancingColor=N.instancingColor,X.instancingMorph=N.instancingMorph,X.skinning=N.skinning,X.morphTargets=N.morphTargets,X.morphNormals=N.morphNormals,X.morphColors=N.morphColors,X.morphTargetsCount=N.morphTargetsCount,X.numClippingPlanes=N.numClippingPlanes,X.numIntersection=N.numClipIntersection,X.vertexAlphas=N.vertexAlphas,X.vertexTangents=N.vertexTangents,X.toneMapping=N.toneMapping}function xp(w,N,X,Y,z){N.isScene!==!0&&(N=ve),Re.resetTextureUnits();let re=N.fog,ge=Y.isMeshStandardMaterial?N.environment:null,Te=I===null?y.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:mr,be=(Y.isMeshStandardMaterial?vt:Pt).get(Y.envMap||ge),Be=Y.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,ke=!!X.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),De=!!X.morphAttributes.position,$e=!!X.morphAttributes.normal,pt=!!X.morphAttributes.color,It=Ci;Y.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(It=y.toneMapping);let yt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,mt=yt!==void 0?yt.length:0,Fe=he.get(Y),At=h.state.lights;if(ce===!0&&(W===!0||w!==v)){let on=w===v&&Y.id===_;fe.setState(Y,w,on)}let at=!1;Y.version===Fe.__version?(Fe.needsLights&&Fe.lightsStateVersion!==At.state.version||Fe.outputColorSpace!==Te||z.isBatchedMesh&&Fe.batching===!1||!z.isBatchedMesh&&Fe.batching===!0||z.isBatchedMesh&&Fe.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Fe.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Fe.instancing===!1||!z.isInstancedMesh&&Fe.instancing===!0||z.isSkinnedMesh&&Fe.skinning===!1||!z.isSkinnedMesh&&Fe.skinning===!0||z.isInstancedMesh&&Fe.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Fe.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Fe.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Fe.instancingMorph===!1&&z.morphTexture!==null||Fe.envMap!==be||Y.fog===!0&&Fe.fog!==re||Fe.numClippingPlanes!==void 0&&(Fe.numClippingPlanes!==fe.numPlanes||Fe.numIntersection!==fe.numIntersection)||Fe.vertexAlphas!==Be||Fe.vertexTangents!==ke||Fe.morphTargets!==De||Fe.morphNormals!==$e||Fe.morphColors!==pt||Fe.toneMapping!==It||Fe.morphTargetsCount!==mt)&&(at=!0):(at=!0,Fe.__version=Y.version);let _n=Fe.currentProgram;at===!0&&(_n=Us(Y,N,z));let Nr=!1,vn=!1,Ma=!1,Et=_n.getUniforms(),Rn=Fe.uniforms;if(de.useProgram(_n.program)&&(Nr=!0,vn=!0,Ma=!0),Y.id!==_&&(_=Y.id,vn=!0),Nr||v!==w){de.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Et.setValue(L,"projectionMatrix",w.projectionMatrix),Et.setValue(L,"viewMatrix",w.matrixWorldInverse);let dn=Et.map.cameraPosition;dn!==void 0&&dn.setValue(L,j.setFromMatrixPosition(w.matrixWorld)),Se.logarithmicDepthBuffer&&Et.setValue(L,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Et.setValue(L,"isOrthographic",w.isOrthographicCamera===!0),v!==w&&(v=w,vn=!0,Ma=!0)}if(z.isSkinnedMesh){Et.setOptional(L,z,"bindMatrix"),Et.setOptional(L,z,"bindMatrixInverse");let on=z.skeleton;on&&(on.boneTexture===null&&on.computeBoneTexture(),Et.setValue(L,"boneTexture",on.boneTexture,Re))}z.isBatchedMesh&&(Et.setOptional(L,z,"batchingTexture"),Et.setValue(L,"batchingTexture",z._matricesTexture,Re),Et.setOptional(L,z,"batchingIdTexture"),Et.setValue(L,"batchingIdTexture",z._indirectTexture,Re),Et.setOptional(L,z,"batchingColorTexture"),z._colorsTexture!==null&&Et.setValue(L,"batchingColorTexture",z._colorsTexture,Re));let Pn=X.morphAttributes;if((Pn.position!==void 0||Pn.normal!==void 0||Pn.color!==void 0)&&ae.update(z,X,_n),(vn||Fe.receiveShadow!==z.receiveShadow)&&(Fe.receiveShadow=z.receiveShadow,Et.setValue(L,"receiveShadow",z.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(Rn.envMap.value=be,Rn.flipEnvMap.value=be.isCubeTexture&&be.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&N.environment!==null&&(Rn.envMapIntensity.value=N.environmentIntensity),vn&&(Et.setValue(L,"toneMappingExposure",y.toneMappingExposure),Fe.needsLights&&gp(Rn,Ma),re&&Y.fog===!0&&Q.refreshFogUniforms(Rn,re),Q.refreshMaterialUniforms(Rn,Y,B,k,h.state.transmissionRenderTarget[w.id]),fa.upload(L,Pu(Fe),Rn,Re)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(fa.upload(L,Pu(Fe),Rn,Re),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Et.setValue(L,"center",z.center),Et.setValue(L,"modelViewMatrix",z.modelViewMatrix),Et.setValue(L,"normalMatrix",z.normalMatrix),Et.setValue(L,"modelMatrix",z.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let on=Y.uniformsGroups;for(let dn=0,sf=on.length;dn<sf;dn++){let or=on[dn];We.update(or,_n),We.bind(or,_n)}}return _n}function gp(w,N){w.ambientLightColor.needsUpdate=N,w.lightProbe.needsUpdate=N,w.directionalLights.needsUpdate=N,w.directionalLightShadows.needsUpdate=N,w.pointLights.needsUpdate=N,w.pointLightShadows.needsUpdate=N,w.spotLights.needsUpdate=N,w.spotLightShadows.needsUpdate=N,w.rectAreaLights.needsUpdate=N,w.hemisphereLights.needsUpdate=N}function _p(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(w,N,X){let Y=he.get(w);Y.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),he.get(w.texture).__webglTexture=N,he.get(w.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:X,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,N){let X=he.get(w);X.__webglFramebuffer=N,X.__useDefaultFramebuffer=N===void 0};let vp=L.createFramebuffer();this.setRenderTarget=function(w,N=0,X=0){I=w,C=N,T=X;let Y=!0,z=null,re=!1,ge=!1;if(w){let be=he.get(w);if(be.__useDefaultFramebuffer!==void 0)de.bindFramebuffer(L.FRAMEBUFFER,null),Y=!1;else if(be.__webglFramebuffer===void 0)Re.setupRenderTarget(w);else if(be.__hasExternalTextures)Re.rebindTextures(w,he.get(w.texture).__webglTexture,he.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let De=w.depthTexture;if(be.__boundDepthTexture!==De){if(De!==null&&he.has(De)&&(w.width!==De.image.width||w.height!==De.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Re.setupDepthRenderbuffer(w)}}let Be=w.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(ge=!0);let ke=he.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(ke[N])?z=ke[N][X]:z=ke[N],re=!0):w.samples>0&&Re.useMultisampledRTT(w)===!1?z=he.get(w).__webglMultisampledFramebuffer:Array.isArray(ke)?z=ke[X]:z=ke,E.copy(w.viewport),P.copy(w.scissor),O=w.scissorTest}else E.copy(ee).multiplyScalar(B).floor(),P.copy(ye).multiplyScalar(B).floor(),O=K;if(X!==0&&(z=vp),de.bindFramebuffer(L.FRAMEBUFFER,z)&&Y&&de.drawBuffers(w,z),de.viewport(E),de.scissor(P),de.setScissorTest(O),re){let be=he.get(w.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+N,be.__webglTexture,X)}else if(ge){let be=N;for(let Be=0;Be<w.textures.length;Be++){let ke=he.get(w.textures[Be]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Be,ke.__webglTexture,X,be)}}else if(w!==null&&X!==0){let be=he.get(w.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,be.__webglTexture,X)}_=-1},this.readRenderTargetPixels=function(w,N,X,Y,z,re,ge,Te=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=he.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ge!==void 0&&(be=be[ge]),be){de.bindFramebuffer(L.FRAMEBUFFER,be);try{let Be=w.textures[Te],ke=Be.format,De=Be.type;if(!Se.textureFormatReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Se.textureTypeReadable(De)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=w.width-Y&&X>=0&&X<=w.height-z&&(w.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Te),L.readPixels(N,X,Y,z,Ie.convert(ke),Ie.convert(De),re))}finally{let Be=I!==null?he.get(I).__webglFramebuffer:null;de.bindFramebuffer(L.FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(w,N,X,Y,z,re,ge,Te=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=he.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ge!==void 0&&(be=be[ge]),be)if(N>=0&&N<=w.width-Y&&X>=0&&X<=w.height-z){de.bindFramebuffer(L.FRAMEBUFFER,be);let Be=w.textures[Te],ke=Be.format,De=Be.type;if(!Se.textureFormatReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Se.textureTypeReadable(De))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let $e=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,$e),L.bufferData(L.PIXEL_PACK_BUFFER,re.byteLength,L.STREAM_READ),w.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Te),L.readPixels(N,X,Y,z,Ie.convert(ke),Ie.convert(De),0);let pt=I!==null?he.get(I).__webglFramebuffer:null;de.bindFramebuffer(L.FRAMEBUFFER,pt);let It=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Hd(L,It,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,$e),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,re),L.deleteBuffer($e),L.deleteSync(It),re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,N=null,X=0){let Y=Math.pow(2,-X),z=Math.floor(w.image.width*Y),re=Math.floor(w.image.height*Y),ge=N!==null?N.x:0,Te=N!==null?N.y:0;Re.setTexture2D(w,0),L.copyTexSubImage2D(L.TEXTURE_2D,X,0,0,ge,Te,z,re),de.unbindTexture()};let yp=L.createFramebuffer(),Mp=L.createFramebuffer();this.copyTextureToTexture=function(w,N,X=null,Y=null,z=0,re=null){re===null&&(z!==0?(jr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),re=z,z=0):re=0);let ge,Te,be,Be,ke,De,$e,pt,It,yt=w.isCompressedTexture?w.mipmaps[re]:w.image;if(X!==null)ge=X.max.x-X.min.x,Te=X.max.y-X.min.y,be=X.isBox3?X.max.z-X.min.z:1,Be=X.min.x,ke=X.min.y,De=X.isBox3?X.min.z:0;else{let Pn=Math.pow(2,-z);ge=Math.floor(yt.width*Pn),Te=Math.floor(yt.height*Pn),w.isDataArrayTexture?be=yt.depth:w.isData3DTexture?be=Math.floor(yt.depth*Pn):be=1,Be=0,ke=0,De=0}Y!==null?($e=Y.x,pt=Y.y,It=Y.z):($e=0,pt=0,It=0);let mt=Ie.convert(N.format),Fe=Ie.convert(N.type),At;N.isData3DTexture?(Re.setTexture3D(N,0),At=L.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Re.setTexture2DArray(N,0),At=L.TEXTURE_2D_ARRAY):(Re.setTexture2D(N,0),At=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,N.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,N.unpackAlignment);let at=L.getParameter(L.UNPACK_ROW_LENGTH),_n=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Nr=L.getParameter(L.UNPACK_SKIP_PIXELS),vn=L.getParameter(L.UNPACK_SKIP_ROWS),Ma=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,yt.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,yt.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Be),L.pixelStorei(L.UNPACK_SKIP_ROWS,ke),L.pixelStorei(L.UNPACK_SKIP_IMAGES,De);let Et=w.isDataArrayTexture||w.isData3DTexture,Rn=N.isDataArrayTexture||N.isData3DTexture;if(w.isDepthTexture){let Pn=he.get(w),on=he.get(N),dn=he.get(Pn.__renderTarget),sf=he.get(on.__renderTarget);de.bindFramebuffer(L.READ_FRAMEBUFFER,dn.__webglFramebuffer),de.bindFramebuffer(L.DRAW_FRAMEBUFFER,sf.__webglFramebuffer);for(let or=0;or<be;or++)Et&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,he.get(w).__webglTexture,z,De+or),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,he.get(N).__webglTexture,re,It+or)),L.blitFramebuffer(Be,ke,ge,Te,$e,pt,ge,Te,L.DEPTH_BUFFER_BIT,L.NEAREST);de.bindFramebuffer(L.READ_FRAMEBUFFER,null),de.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(z!==0||w.isRenderTargetTexture||he.has(w)){let Pn=he.get(w),on=he.get(N);de.bindFramebuffer(L.READ_FRAMEBUFFER,yp),de.bindFramebuffer(L.DRAW_FRAMEBUFFER,Mp);for(let dn=0;dn<be;dn++)Et?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Pn.__webglTexture,z,De+dn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Pn.__webglTexture,z),Rn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,on.__webglTexture,re,It+dn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,on.__webglTexture,re),z!==0?L.blitFramebuffer(Be,ke,ge,Te,$e,pt,ge,Te,L.COLOR_BUFFER_BIT,L.NEAREST):Rn?L.copyTexSubImage3D(At,re,$e,pt,It+dn,Be,ke,ge,Te):L.copyTexSubImage2D(At,re,$e,pt,Be,ke,ge,Te);de.bindFramebuffer(L.READ_FRAMEBUFFER,null),de.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Rn?w.isDataTexture||w.isData3DTexture?L.texSubImage3D(At,re,$e,pt,It,ge,Te,be,mt,Fe,yt.data):N.isCompressedArrayTexture?L.compressedTexSubImage3D(At,re,$e,pt,It,ge,Te,be,mt,yt.data):L.texSubImage3D(At,re,$e,pt,It,ge,Te,be,mt,Fe,yt):w.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,re,$e,pt,ge,Te,mt,Fe,yt.data):w.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,re,$e,pt,yt.width,yt.height,mt,yt.data):L.texSubImage2D(L.TEXTURE_2D,re,$e,pt,ge,Te,mt,Fe,yt);L.pixelStorei(L.UNPACK_ROW_LENGTH,at),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,_n),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Nr),L.pixelStorei(L.UNPACK_SKIP_ROWS,vn),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Ma),re===0&&N.generateMipmaps&&L.generateMipmap(At),de.unbindTexture()},this.initRenderTarget=function(w){he.get(w).__webglFramebuffer===void 0&&Re.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Re.setTextureCube(w,0):w.isData3DTexture?Re.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Re.setTexture2DArray(w,0):Re.setTexture2D(w,0),de.unbindTexture()},this.resetState=function(){C=0,T=0,I=null,de.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}};var ls=new U;function Fn(n,e,t,i,r,a){let s=2*Math.PI*r/4,o=Math.max(a-2*r,0),f=Math.PI/4;ls.copy(e),ls[i]=0,ls.normalize();let l=.5*s/(s+o),c=1-ls.angleTo(n)/f;return Math.sign(ls[t])===1?c*l:o/(s+o)+l+l*(1-c)}var Al=class n extends ni{constructor(e=1,t=1,i=1,r=2,a=.1){let s=r*2+1;if(a=Math.min(e/2,t/2,i/2,a),super(1,1,1,s,s,s),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:r,radius:a},s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let f=new U,l=new U,c=new U(e,t,i).divideScalar(2).subScalar(a),u=this.attributes.position.array,d=this.attributes.normal.array,p=this.attributes.uv.array,x=u.length/6,g=new U,m=.5/s;for(let h=0,S=0;h<u.length;h+=3,S+=2)switch(f.fromArray(u,h),l.copy(f),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),u[h+0]=c.x*Math.sign(f.x)+l.x*a,u[h+1]=c.y*Math.sign(f.y)+l.y*a,u[h+2]=c.z*Math.sign(f.z)+l.z*a,d[h+0]=l.x,d[h+1]=l.y,d[h+2]=l.z,Math.floor(h/x)){case 0:g.set(1,0,0),p[S+0]=Fn(g,l,"z","y",a,i),p[S+1]=1-Fn(g,l,"y","z",a,t);break;case 1:g.set(-1,0,0),p[S+0]=1-Fn(g,l,"z","y",a,i),p[S+1]=1-Fn(g,l,"y","z",a,t);break;case 2:g.set(0,1,0),p[S+0]=1-Fn(g,l,"x","z",a,e),p[S+1]=Fn(g,l,"z","x",a,i);break;case 3:g.set(0,-1,0),p[S+0]=1-Fn(g,l,"x","z",a,e),p[S+1]=1-Fn(g,l,"z","x",a,i);break;case 4:g.set(0,0,1),p[S+0]=1-Fn(g,l,"x","y",a,e),p[S+1]=1-Fn(g,l,"y","x",a,t);break;case 5:g.set(0,0,-1),p[S+0]=Fn(g,l,"x","y",a,e),p[S+1]=1-Fn(g,l,"y","x",a,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};var{sin:Ke,cos:St,PI:Ne}=Math,us=2*Ne,P1=(n,e=0,t=1)=>Math.max(e,Math.min(t,n));function bt(n,e,t){return t=P1((t-n)/(e-n)),t*t*(3-2*t)}var Xn=(n,e)=>n-e*Math.floor(n/e),qe=n=>Xn(Ke(n*12.682+2.35)*4758.239,1),yh={b:new ni,r:new Al(1,1,1,1,.115),orb:new ri(.5,24,16),o:new ri(.5,9,7),c:new Yi(.5,.5,1,12),w:new Yi(.5,.34,1,10),t:new Yi(.33,.5,1,10),p:new Xa(.5,1,10),l:new Ya(.55,0),ring:new Za(.446,.054,5,20),s:new qa(.5,14).rotateX(-Ne/2)},I1=new _r({flatShading:!0,side:en}),L1=new ti({transparent:!0,opacity:.27,depthWrite:!1}),D1=new ti,Mh=new Ve,U1=new U(0,1,0),ua=new U,El=new U,Cl=new Gn,Sc=new ot,Sh=new Sn,fi=class{constructor(e,t=!1){this.root=new Ln,e.add(this.root),this.parts={},this.shadow=t,this.stack=[new ot],this.depth=0}reset(){for(let e of Object.values(this.parts))e.count=0;this.depth=0}push(e,t,i,r=0,a=1,s=0,o=0){let f=this.stack[this.depth];(this.stack[++this.depth]??=new ot).compose(El.set(e,t,i),Cl.setFromEuler(Sh.set(o,r,s,"YXZ")),ua.setScalar(a)).premultiply(f)}pop(){this.depth--}add(e,t){let i=this.parts[e];if(!i||i.count===i.instanceMatrix.count){let r=i,a=r?r.count*2:64;i=this.parts[e]=new Ha(yh[e]||yh.b,e==="s"?L1:e==="lit"||e==="orb"?D1:I1,a),i.count=0,i.frustumCulled=!1,i.castShadow=this.shadow&&e!=="s"&&e!=="lit",i.receiveShadow=i.castShadow,i.instanceMatrix.setUsage(ec),this.root.add(i),r&&(i.instanceMatrix.array.set(r.instanceMatrix.array),i.setColorAt(0,Mh),i.instanceColor.array.set(r.instanceColor.array),i.count=r.count,r.removeFromParent(),r.dispose())}i.setMatrixAt(i.count,Sc.premultiply(this.stack[this.depth])),i.setColorAt(i.count++,Mh.set(t))}part(e,t,i,r,a,s,o,f,l=0,c=0,u=0){Sc.compose(El.set(t,i,r),Cl.setFromEuler(Sh.set(u,c,l,"YXZ")),ua.set(a,s,o)),this.add(e,f)}box(...e){this.part("b",...e)}egg(...e){this.part("o",...e)}rod(e,t,i,r,a="c"){ua.set(t[0]-e[0],t[1]-e[1],t[2]-e[2]);let s=ua.length();s<1e-4||(El.set((e[0]+t[0])/2,(e[1]+t[1])/2,(e[2]+t[2])/2),Cl.setFromUnitVectors(U1,ua.multiplyScalar(1/s)),Sc.compose(El,Cl,ua.set(i,s,i)),this.add(a,r))}shade(e,t,i,r,a=.018){this.part("s",e,a,t,i,1,r,3678751)}end(){for(let e of Object.values(this.parts))if(e.visible=e.count>0,!!e.visible)for(let t of[e.instanceMatrix,e.instanceColor])t.clearUpdateRanges(),t.addUpdateRange(0,t.itemSize*e.count),t.needsUpdate=!0}dispose(){this.root.removeFromParent();for(let e of Object.values(this.parts))e.dispose()}},Wt=16772035,Pi=16101965,oi=2367013,li=5649706,fs=3680566,bh=[10892327,13732909,2513764,4680082,16641484,6571612,5006406,12868663,9860166,4418933,8857663],wh=[2121846,13521971,15517027,4089486,15000780,11746386,3700319,2636105],Th=[15246453,12351313,15383692,13405027,10183236,15115126],Jt=[-1,1];function Er(n,e,t,i,r=null,a="",s=!0){let o=t<1930,f=t<1800,l=t>=1930&&t<1992,c=e%3===1&&a!=="guard"&&a!=="climb"&&a!=="work",u=c&&(o||l||e%2===1),d=f||o&&e%2===0,p=Th[(e*7+1)%Th.length],x=[3416862,5451811,12022583,2760738,7357999][e%5],g=a==="guard"?10433841:a==="film"?3889505:a==="work"?15386773:(o?bh:wh)[e%(o?bh:wh).length],m=o?4339251:e%2?3159623:4480887,h=e%2?Pi:8857639,S=r===null?0:r*us/1.38+e*1.72,b=a==="climb",y=a==="sit",R=i*1.6+e*5.6,C=(y?.52:.89)+(r===null?.007*Ke(R):-.023*St(2*S)),T=r!==null||b;!y&&!b&&n.shade(0,0,.8,.42);for(let _ of Jt){let v=S+(_>0?0:Ne),E=Math.max(0,Ke(v)),P=[y?.43:b?.22:T?-.302*St(v):_*.041,y?.1:b?.28+.24*Ke(v):.092+.125*E*E,_*.099],O=P[0],F=C-P[1],G=Math.sqrt(Math.max(.001,.431**2-(F*F+O*O)/4)),V=[P[0]*.5+G,(C+P[1])*.5+G*O/.82,_*.104];n.rod([0,C,_*.087],V,.17,m,"t"),n.rod(V,P,.14,o?fs:m,"t"),n.part("r",P[0]+.052,P[1]-.035,P[2],.247,.111,.145,fs,T?-.2*E:0)}let I=a==="work"?-.32-.22*St(4*i):a==="bow"?-.23+.2*St(2*i):T?-.055:.014*St(R);if(n.push(0,C,0,0,1,I),u||d){let _=u?o?.76:.44:.37;n.part("t",0,.12-_*.5,0,u?.61:.46,_,.52,u&&e%2===0?6895689:g),s&&n.part("c",0,.15-_,0,u?.61:.46,.03,.515,h)}if(n.part("w",0,.286,0,.31,.52,.45,g),n.part("t",0,.555,0,.29,.118,.426,g),n.part("c",0,.096,0,.31,.077,.374,f?h:li),n.part("c",.015,.626,0,.139,.118,.148,p),n.push(.02,.74,0,.18*Ke(R*.67),1,Ke(R)*.038),n.egg(0,.01,0,.255,.313,.232,p),n.egg(-.028,.084,0,.267,.217,.254,x),s){n.egg(.116,-.001,0,.068,.071,.058,p);for(let _ of Jt)n.egg(.104,.033,_*.056,.021,.022,.021,oi);!c&&o&&e%4!==1&&n.part("w",.077,-.085,0,.135,.178,.208,x)}c?(n.egg(-.117,.02,0,.145,.164,.174,x),o&&(n.egg(-.042,.117,0,.294,.2,.29,Wt),n.part("t",-.135,-.028,0,.18,.311,.257,Wt,-.28))):(o||e%4===0)&&(f?(n.egg(0,.172,0,.268,.209,.266,h),n.part("c",0,.124,0,.297,.078,.297,e%3?fs:Wt)):(n.part("c",0,.175,0,.274,o?.15:.086,.253,o?fs:g),n.part("c",o?0:.064,.113,0,o?.419:.317,.028,o?.42:.253,fs))),n.pop(),s&&(n.rod([.13,.53,-.01],[.142,.3,0],.022,o?Pi:Wt),n.part("c",.006,.595,0,.211,.052,.25,e%2?Wt:h));for(let _ of Jt){let v=_*St(S)*.31,E=[T?v:.062,-.058+Math.abs(v)*.4,.267*_],P=[-.075+E[0]*.47,.233+Math.abs(v)*.2,_*.268];b&&(E=[.35,.67+.25*_*St(S),.24*_],P=[.17,.57+.14*_*St(S),.33*_]),a==="wave"&&_>0&&(E=[.28,.97,_*(.36+.19*Ke(4*i))],P=[.16,.64,_*.42]),(a==="trade"||a==="film"||a==="work"||a==="bow"||a==="row"||y||a==="guard"&&_===1)&&(E=[.43+.06*Ke(R),a==="film"?.56:a==="work"?.32+.27*St(i*4):.33+.045*Ke(R),_*.137],P=[.134,.221,_*.304]),a==="carry"&&(E=[.405,.22,_*.196],P=[.103,.183,_*.29]),n.rod([0,.508,.175*_],P,.132,g,"t"),n.rod(P,E,.106,g,"t"),n.egg(...E,.103,.119,.099,p)}a==="guard"&&(n.rod([.43,-.875,.145],[.43,1.48,.145],.037,li),n.part("p",.43,1.586,.145,.089,.29,.09,12503490)),a==="carry"&&(n.box(.388,.362,0,.38,.32,.5,11166259),n.box(.388,.366,0,.4,.06,.52,6961441)),n.pop()}function ji(n,e,t,i,r=null,a=!0){let s=t==="camel",o=t==="dog",f=!o&&!s,l=o?[15977348,9654567,7094832,14992539][e%4]:s?e%2?12814929:14396529:[8930087,11233602,6961192,13344888,6308151][e%5],c=s?8803640:3810593,u=o?Wt:c;o&&n.push(0,0,0,0,.355);let d=o?.77:s?2.45:1.9,p=r==null?0:r*us/d+e*2.7,x=r==null?.016*Ke(i*2):.035*Ke(p*2),g=(s?1.49:o?1.19:1.29)+x;n.shade(0,0,s?2.65:2.33,.79,.032),n.egg(0,g,0,s?2.27:2.01,s?.86:.811,.737,l),n.egg(-.664,g+.042,0,.823,.765,.769,l);for(let h of Jt)for(let S of Jt){let b=p+(S===1?Ne:0)+(h>0?s?.35:Ne-.25:0),y=Math.max(0,Ke(b)),R=h*.641,C=r===null?0:-St(b)*(s?.392:.315),T=[R+C,.097+y*y*.19,S*.206],I=[R+.38*C+h*(.07+.13*y),g*.489+.085*y,S*.219];n.rod([R,g,.212*S],I,h>0?.253:.301,l,"t"),n.rod(I,T,.111,h>0?l:c,"t"),n.egg(...I,.174,.196,.163,l),n.part("t",T[0]+.029,T[1]-.022,T[2],o?.261:.201,.146,.155,o?Wt:c)}n.push(.59,g+.037,0,0,1,Ke(p*2)*.034+.032*St(i*2.4+e)),s?(n.rod([.095,.13,0],[.58,-.157,0],.456,l,"t"),n.egg(.58,-.086,0,.376,.41,.38,l),n.rod([.58,-.15,0],[.876,1.036,0],.347,l,"t"),n.egg(.947,1.038,0,.46,.36,.33,l),n.egg(1.191,.96,0,.362,.185,.255,11103041),n.egg(.938,1.196,0,.283,.122,.252,c)):(n.rod([0,0,0],[.442,.793,0],.541,l,"t"),n.rod([-.078,.234,0],[.317,.873,0],.194,u),n.egg(.55,.801,0,.56,.45,.36,l),n.rod([.64,.786,0],[.941,o?.704:.503,0],.34,l,"t"),n.egg(.958,o?.69:.493,0,.243,.211,.243,c),o&&(n.egg(.415,.164,0,.389,.635,.408,Wt),n.egg(.97,.564,0,.15,.23,.112,12075835)));for(let h of Jt)n.part("p",s?.809:.44,s?1.212:1.062,h*.106,.139,s?.168:.29,.12,l,.27,0,.28*h),n.egg(s?1.023:.668,s?1.085:.865,h*.156,.055,.059,.044,oi),a&&!o&&n.rod([s?.86:.45,s?1.16:.949,h*.17],[s?1.133:.875,s?.925:.571,h*.14],.032,li);if(n.pop(),s){for(let h of[-.472,.387])n.egg(h,g+.404,0,.73,.752,.656,l);n.part("r",-.016,g+.373,0,.583,.287,.946,9775908);for(let h of Jt){n.part("r",0,g+.164,h*.417,.895,.632,.328,10696232);for(let S of[-.354,0,.354])n.box(S,g+.171,h*.429,.056,.643,.338,Pi);n.box(0,g+.181,h*.592,.875,.062,.025,2314331),n.rod([-.35,g+.545,h*.33],[.356,g+.545,h*.33],.28,Wt)}}else if(f){n.part("r",-.064,g+.264,0,.9,.253,.826,2183258),n.box(-.064,g+.205,0,.923,.059,.825,Pi),n.egg(-.054,g+.395,0,.681,.279,.733,li);for(let h of Jt)n.rod([.204,g+.53,h*.23],[1.44,g+.604,h*.13],.034,li)}else n.part("c",.863,g+.46,0,.521,.123,.515,11611687,.46);let m=o?[-1.42,g+.727,.31*Ke(11*i)]:[-1.285,g-.858,.23*Ke(i*3)];n.rod([-.829,g+.238,0],[-1.16,g+(o?.42:-.04),0],.205,u),n.rod([-1.16,g+(o?.42:-.04),0],m,.173,u,"t"),o&&n.pop()}function Rl(n,e,t,i,r,a,s=!1){let o=i<0?-1:1;if(n.push(e,t,i,0,1,-a),s){n.part("ring",0,0,0,r*2,r*2,1,li);for(let f=0;f<6;f++)n.box(0,0,0,r*1.83,.038,.045,9983794,f*Ne/6)}else n.part("c",0,0,0,r*2,.213,r*2,2368811,0,0,Ne/2),n.part("c",0,0,.108*o,r*1.29,.032,r*1.29,12040365,0,0,Ne/2),n.box(0,0,.129*o,r*.96,.058,.018,5526355);n.egg(0,0,.137*o,.174,.174,.09,s?Pi:8946811),n.pop()}function Ii(n,e,t,i,r,a=!0,s=!0){n.shade(-.24,0,3.8,1.52),n.box(-.25,.737,0,2.52,.164,1.153,10180653);for(let f of Jt){n.box(-.22,.907,f*.565,2.458,.246,.086,10180653),n.box(1.84,.92,f*.55,2.583,.081,.072,10180653);for(let l of[-1.02,.64])Rl(n,l,.474,f*.687,.475,r/.475,!0)}if(a)for(let f=0;f<4;f++)n.egg(-1.07+f%2*.632,1.105,Math.floor(f/2)*.43-.215,.872,.568,.569,f%2?13935953:15122296);else{n.part("r",-.548,1.394,0,1.65,1.215,1.2,3552823),n.part("r",-.546,2,0,1.71,.122,1.28,li);for(let f of Jt)n.box(-.54,1.544,.607*f,1.339,.663,.033,Pi),n.box(-.54,1.544,.631*f,1.23,.579,.035,4411484)}if(n.box(.673,1.051,0,.4,.455,.956,li),!!s){n.push(.703,1.025,0,0,.97),Er(n,e*3,t,i,null,"sit"),n.pop(),n.push(2.57,0,0),ji(n,e,"horse",i,r),n.pop();for(let f of Jt)n.rod([1.13,1.847,f*.113],[3.991,1.912,f*.126],.026,li)}}var Ah=[14012340,11026730,3496299,15181609,5405297,15589321,5650758,9287611,4080465],cs=2966864;function Pl(n,e,t,i,r=!1){let a=t<1940,s=t>1999,o=a?3163192:Ah[e%Ah.length];if(r){n.shade(0,0,7.45,2.71),n.part("r",0,1.615,0,7.23,2.494,2.212,s?4297370:14655545),n.box(0,1.938,0,7.208,1.118,2.24,cs);for(let f=-3;f<=3;f++)n.box(f,1.971,0,.094,1.167,2.27,Wt);n.part("r",0,2.717,0,7.18,.324,2.28,Wt);for(let f of Jt){for(let l of[-2.26,2.3])Rl(n,l,.441,f*1.103,.44,i/.44);n.part("lit",3.615,.864,.74*f,.05,.22,.35,Wt),n.box(0,1.239,1.105*f,7.1,.103,.071,Wt)}return}n.shade(0,0,4.811,2.02),n.part("r",0,.729,0,4.432,.775,1.811,o),n.part("r",-.196,1.271,0,2.54,.794,1.678,o),n.part("r",-.209,1.35,0,2.408,.515,1.714,cs),n.part("r",-.194,1.627,0,2.389,.137,1.652,o),a&&(n.box(1.509,1.056,0,1.26,.741,1.242,o),n.box(2.132,.987,0,.088,.824,1.088,1448738),n.part("c",-2.186,.961,0,.795,.236,.795,oi,Ne/2),n.box(-.223,1.667,0,2.604,.13,1.788,oi));for(let f of Jt){n.box(-.271,1.323,.867*f,.095,.621,.038,o),n.box(.838,1.259,.986*f,.184,.128,.234,o),s||n.box(-.03,.86,.906*f,4.115,.046,.026,Wt);for(let l of Jt){let c=l*1.385;Rl(n,c,.367,.851*f,.365,i/.365),a&&n.part("r",c,.8,.813*f,1.24,.132,.467,oi)}n.part("lit",2.219,.862,.608*f,.045,.19,s?.463:.262,Wt),n.part("lit",-2.22,.851,.606*f,.046,.161,.368,16406328)}for(let f of[-2.17,2.17])n.box(f,.512,0,.213,.096,1.797,s?oi:14275518);n.box(2.219,.821,0,.052,.281,.756,cs),n.box(2.251,.613,0,.046,.143,.402,Wt)}function Il(n,e,t){let i=e>1950?12996138:9580325,r=3819841;n.shade(0,0,8.885,2.77),n.box(0,.616,0,8.194,.384,2.022,oi),n.part("r",0,1.258,0,8.53,1.032,2.26,i),n.box(0,2.37,0,8.453,1.236,2.22,Wt),n.box(0,2.389,0,8.479,1.061,2.25,cs),n.part("r",0,3.044,0,8.827,.257,2.482,r),n.box(0,3.239,0,5.997,.276,1.298,7623992),n.box(0,3.394,0,6.226,.095,1.501,r);for(let a=-5;a<=5;a++)n.box(a*.824,2.37,0,.086,1.259,2.303,Wt);for(let a of Jt){n.box(0,1.68,1.139*a,8.46,.133,.036,Pi),n.box(0,.968,1.139*a,8.46,.066,.036,Pi),n.box(4.246*a,2.33,0,.057,1.24,.085,Wt),n.part("c",4.26*a,1.31,0,.361,.132,.361,Pi,Ne/2),n.part("lit",4.344*a,1.31,0,.08,.23,.234,16772018),n.rod([-.934,3.4,.51*a],[-2.81,5.188,.51*a],.056,oi);for(let s of Jt)Rl(n,1.971*s,.393,.876*a,.394,t/.394),n.box(3.289*s,1.801,1.143*a,.916,2.24,.05,li),n.box(3.289*s,2.218,1.176*a,.694,1.115,.057,cs),n.box(3.289*s,.651,1.166*a,1.098,.114,.327,oi)}n.box(-2.81,5.19,0,.065,.057,1.66,oi)}function Ll(n,e,t=!0){for(let i of Jt){let r=t?16773587:2565937,a=.38*Ke(4*e),s=a+.214*Ke(4*e-.96);n.rod([0,0,0],[.041,a,.511*i],.148,r,"t"),n.rod([.04,a,.511*i],[-.094,s,.956*i],.084,r,"p")}n.egg(0,0,0,.44,.121,.149,t?15460051:3485232)}var Bt=16113587,dt=16773587,Dl=13606509,_t=8868141,Lt=5454123,st=2634296,ds=3232097,Cr=2650215,da=11815729,Li=15115325,je=[-1,1],Eh=[15383427,16177313,15124380,12482656,16770758,12826780,13867109];function Ch(n,e,t,i,r,a,s,o="#fff1c7",f="#264438",l=0){let c=document.createElement("canvas");c.width=960,c.height=160;let u=c.getContext("2d");u.fillStyle=f,u.fillRect(0,0,960,160),u.strokeStyle=o,u.lineWidth=4,u.strokeRect(9,9,942,142),u.font="bold 92px Georgia, serif",u.fillStyle=o,u.textAlign="center",u.fillText(e,480,112,872);let d=new Ga(c);d.colorSpace=Zt;let p=new Ct(new wi(a,s),new ti({map:d}));return p.position.set(t,i,r),p.rotation.y=l,n.add(p),p}function hs(n,e,t,i=6,r=!1){let a=i*.285;n.push(e,0,t),n.part("t",0,i*.268,0,a*.192,i*.535,a*.191,Lt);for(let s=0;s<10;s++){let o=s*2.39,f=qe(s+3*e+t),l=St(o)*a*f,c=Ke(o)*a*f,u=i*.62+(1-f)*a*1.35;if(n.rod([0,i*.31,0],[l,u,c],a*.119,_t,"t"),n.part("l",l,u,c,a*1.57,r?a*2.09:a*1.52,a*1.43,[6651975,4481854,10198608,8885838,5535307][s%5],s*.31),r)for(let d=1;d<=4;d++){let p=o+d*.5;n.part("p",l+St(p)*a*.64,u-a*.85,c+Ke(p)*a*.64,a*.32,a*(1.9+f),a*.38,6848583,Ne+.05*d)}}n.pop()}function Ul(n,e,t,i=3.82){n.push(e,0,t,0,i/3.82),n.part("t",0,.47,0,.26,.95,.26,st),n.part("c",0,1.96,0,.098,2.4,.098,st);for(let r of[.12,.78,1.01,2.84,3.04])n.part("c",0,r,0,.21,.067,.21,st);n.box(0,3.165,0,.46,.115,.46,st),n.part("lit",0,3.447,0,.346,.474,.346,16767619);for(let r of je)for(let a of je)n.box(r*.18,3.447,a*.18,.038,.51,.038,st);n.box(0,3.703,0,.52,.064,.52,st),n.part("p",0,3.824,0,.58,.209,.58,st),n.pop()}function bc(n,e,t,i=0,r=1,a=!1){if(n.push(e,i,t,.114*Ke(e*t),r),a){n.part("w",0,.218,0,.715,.438,.715,_t),n.part("t",0,.636,0,.711,.403,.711,_t);for(let[s,o]of[[.105,.568],[.41,.74],[.729,.577]])n.part("c",0,s,0,o,.072,o,st)}else{n.box(0,.334,0,.91,.666,.68,11828297);for(let s of[.063,.614])n.box(0,s,0,.96,.092,.73,_t);n.box(0,.337,.359,1.038,.081,.043,_t,.55)}n.pop()}function Ft(n,e,t,i,r=6,a="plain",s=1,o=1){n.push(e,0,t,i,o);let f=a==="library",l=a==="arcade",c=a==="shop",u=a==="corner",d=a==="low",p=Eh[s%Eh.length],x=s%2?5858395:8606788,g=u?3:d?1:2,m=g*3.59+.42,h=2.27*r;n.box(0,m/2,-3.62,h,m,7.24,p),n.box(0,.253,-3.56,h+.177,.502,7.366,12098688);for(let S of je){n.part("b",0,m+.573,-3.62+S*1.891,h+.562,.195,4.145,x,0,0,S*.269),n.box(0,m-.145,-3.58,h+.618,.218,7.76,dt),n.box(0,m-.427,.11,h+.267,.158,.281,Bt),n.box(S*(h/2-.224),m/2,.055,.447,m,.204,dt);for(let b=.653;b<3.6;b+=.398)n.box(S*(h/2-.221),b,.162,.502,.338,.106,Bt)}for(let S=0;S<r;S++){let b=(S-(r-1)/2)*2.27;for(let y=0;y<g;y++){let R=y*3.59,C=y===0&&l,T=y===0&&(c||u||d);if(C){n.box(b,1.308,.034,1.776,2.61,.12,Lt),n.part("c",b,2.512,.09,1.777,.124,1.777,Lt,0,0,Ne/2),n.part("ring",b,2.521,.167,1.977,1.977,.55,dt),n.box(b,1.434,.197,1.8,2.262,.12,7622972);for(let P of je)n.box(b+P*.965,1.331,.17,.258,2.654,.31,Bt),n.box(b+P*.965,2.572,.23,.369,.202,.456,dt);continue}let I=T?1.64:1.04,_=T?2.54:1.945,v=R+(T?1.343:1.928),E=T?Lt:dt;if(n.box(b,v,.059,I+.25,_+.274,.137,E),n.box(b,v,.146,I,_,.079,ds),n.box(b,v,.197,.068,_,.053,E),n.box(b,v+_*.196,.197,I,.056,.055,E),n.box(b,v-_/2-.092,.16,I+.414,.147,.326,Bt),!T&&(n.box(b,v+_/2+.18,.155,I+.382,.146,.271,dt),u||c)){n.box(b,v+_/2+.317,.197,.349,.144,.146,dt);for(let P of je)n.box(b+P*.662,v,.157,.111,_,.114,Bt)}}(c||f||u)&&n.box(b,m-.585,.154,.194,.23,.22,dt)}for(let S=1;S<g;S++)n.box(0,3.63*S,.109,h,.25,.314,dt),n.box(0,3.63*S-.197,.123,h,.076,.279,Dl);if(f){let S=h*.217;n.box(0,m+.204,-.25,S*1.85,1.07,1.44,Bt);for(let b of je)n.box(b*S/2,m+.488,.506,Math.hypot(S,1.147),.262,.336,dt,-b*Math.atan2(1.147,S));n.box(0,m-.09,.497,S*2,.24,.374,dt)}if(u||c){n.box(0,m+.283,.088,h+.31,.559,.317,p);for(let S=0;S<=r;S++)n.box(S*2.27-h/2,m+.402,.096,.326,.907,.382,dt);n.box(0,m+.586,.1,h+.256,.156,.429,Bt),n.box(0,3.89,.668,h*.46,.18,1.41,dt);for(let S=-h*.218;S<=h*.218;S+=.28)n.box(S,4.32,1.288,.044,.74,.056,st);n.box(0,4.699,1.287,h*.46,.076,.09,st)}n.pop()}function wc(n,e=!1,t=!1){Ft(n,-7.5,-14,0,13,"library",1),Ft(n,7.37,-14,0,3,"corner",2),Ft(n,20.012,-14,0,8,"arcade",4),Ft(n,-22.29,-3,Ne/2,10,"plain",3),Ft(n,-22.29,17,Ne/2,7,"plain",2),Ft(n,29,-1,-Ne/2,9,"plain",1),n.box(0,.01,-12.216,52,.042,2.82,14400651),n.box(0,.001,8,22,.046,10.8,9542474);for(let i of je){n.box(0,.027,8,24,.056,.918,15320979,0,i*.44);for(let r=-5;r<=5;r++)n.box(r*2,.41,8+i*5.4,.073,.761,.084,Lt),r%2!==0&&(!t||Math.abs(r)>=4)&&hs(n,r*2,8+i*4.4,e?5.08:2.41);n.box(0,.637,8+i*5.4,20,.068,.071,Lt)}}function Rh(n){for(let e of[-1,1])Ft(n,e*20,-8,0,8,"corner",e>0?2:3),Ft(n,e*29,-8,0,4,"shop",1);Ft(n,-5.151,-8,0,5,"shop",1),Ft(n,5.932,-8,0,5,"arcade",2)}function ps(n,e,t,i=10305067){n.push(e,0,t);for(let r of je)for(let a of je)n.box(1.743*r,1.38,a*.69,.081,2.762,.081,_t);for(let r=0;r<11;r++){let a=r%2?Bt:i;n.box((r-5)*.371,2.766,0,.373,.068,2.48,a,0,0,.261),n.box((r-5)*.371,2.334,1.172,.374,.256,.054,a)}n.box(0,.454,0,3.816,.892,1.422,_t),n.box(0,.909,0,3.883,.108,1.554,Bt);for(let r=0;r<48;r++){let a=Math.floor(r/16);n.egg((a-1)*1.214+qe(r+7)*.878-.446,1.055+qe(r)*.148,qe(r*3+2)-.5,.274,.251,.269,[13138468,12008737,6387781][a])}for(let r=0;r<3;r++)n.box(r*.95-.901,.487,.725,.678,.876,.041,[Cr,da,Li][r]),n.box(r*.95-.901,.171,.75,.66,.058,.022,dt);n.pop()}function Ph(n){for(let e=0;e<52;e++){let t=e*2.52-64;n.box(t,-.239,2.3,2.495,.454,4.26,e%2?12223573:12027734),n.part("c",t,-.4,.356,.277,1.75,.277,_t),n.part("c",t,.362,.356,.29,.122,.29,Lt)}}function Ih(n,e,t,i=0){n.push(e,0,t,i),n.box(0,1.891,0,38,.282,4.21,_t);for(let r=-3;r<=3;r++)for(let a of je){for(let s of je)n.box(r*5.563+s*.161,.167,1.771*a,.286,3.38,.29,Lt),n.rod([r*5.563,.164,a*1.771],[r*5.563+2.113*s,1.797,a*1.771],.232,_t),n.rod([r*5.563,2.11,a*2],[r*5.563+s*2.651,3,a*2],.096,Lt);n.box(r*5.563,2.535,2*a,.127,1.114,.144,Lt)}for(let r of je)n.box(0,3.051,2*r,38,.098,.128,Lt);n.pop()}function Fl(n,e=!1){if(e){for(let t=-80;t<=80;t++){let i=t*.302,r=4.16+.189*qe(t);n.part("c",i,r*.5,-4,.326,r,.326,t%2?9921339:12157262),n.part("p",i,r+.245,-4,.327,.497,.327,13935720)}for(let t of[.65,2.926])n.box(0,t,-3.831,46,.259,.166,_t)}else{n.box(0,3.174,-4.951,63,6.348,1.86,15254427);for(let t of[.347,5.871,6.203])n.box(0,t,-3.999,61,.162,.237,dt);for(let t=-28;t<=28;t+=1.611)n.box(t,6.851,-4.272,1.088,1.088,.84,16243378),n.box(t,7.44,-4.266,1.208,.133,1,dt),t%4>1.8&&n.box(t,4.05,-4,.173,1.146,.053,st);for(let t=0;t<140;t++)n.box(qe(t)*40-20,.73+qe(t*2+9)*4.857,-4,.177+qe(t+82)*.24,.103,.071,13145452)}for(let t of[-10.45,13.221]){n.push(t,0,-4,Ne/8);let i=e?_t:Bt;n.part("c",0,4.571,0,6.4,9.14,6.4,i);for(let r of[.48,6.634,8.886])n.part("c",0,r,0,6.817,.256,6.817,e?Lt:dt);n.part("p",0,12.201,0,7.519,6.217,7.519,e?Lt:Cr),n.part("c",0,15.389,0,.136,1.569,.136,Li);for(let r=0;r<12;r++){let a=r*Ne/6;n.box(Ke(a)*3.175,7.872,St(a)*3.175,.402,1.252,.158,st,0,a)}n.pop()}}function Lh(n,e){e>=1838&&e<1900&&(n.push(370,0,10,-.086,3.16),wc(n,e>=1864),n.pop()),e>=1896&&e<=1925&&(n.push(0,0,-385,-.58,1.444),Ft(n,0,0,0,7,"corner",3),n.pop())}var Tc=[[-335,209],[-258,95],[5,-61],[222,-136],[200,36],[182,195],[-70,208],[-335,209]],wn=[[222,-136],[386,-216],[537,-220,1],[677,-210],[812,-179,1],[960,-122],[1136,-58],[1110,55,1],[1084,189],[920,230,1],[748,255],[593,279,1],[441,291,1],[306,299,1],[219,281],[182,195]],ci=n=>n>=1636&&n<1793,Bl=[[-1350,-260,-280,-980,390,-1030,210,-375,50,-182,-207,-22,-480,170,-900,370],[227,514,281,443,368,389,459,391,505,426,505,566,449,627,371,655,275,620],[492,463,509,399,622,342,726,357,782,414,790,484,716,531,598,554,501,532]];function Ol(n,e){if(n>=1817)return e.r;let t=[[4,!1,[-151,152,-8,140,121,68,200,36]],[4,!1,[77,-15,94,76,108,193]]];return n>=1582&&t.push([10,!1,[225,41,435,62,549,75,672,84,846,102,1110,55]],[8,!1,[244,-112,225,41,212,162,306,299]]),n>=1636&&t.push([8,!1,[246,-60,450,-69,715,-58,942,-30,1110,55]],[8,!1,[255,165,475,185,701,171,905,142,1090,118]],[7,!1,[537,-220,519,-67,471,66,441,291]],[7,!1,[812,-179,800,97,920,230]],[7,!1,[655,-199,640,80,593,279]],[6,!1,[306,299,350,55,368,-184]]),t}function Nl(n,e,t){let i=1/0;for(let r=1;r<t.length;r++){let[a,s]=t[r-1],o=t[r][0]-a,f=t[r][1]-s,l=Math.min(1,Math.max(0,((n-a)*o+(e-s)*f)/(o*o+f*f)));i=Math.min(i,(n-a-l*o)**2+(e-s-l*f)**2)}return Math.sqrt(i)}function F1(n,e,t){let i=!1;for(let r=0,a=t.length-1;r<t.length;a=r++){let[s,o]=t[r],[f,l]=t[a];o>e!=l>e&&n<s+(e-o)*(f-s)/(l-o)&&(i=!i)}return i}function zl(n,e){let t=e.map(([,,r])=>r.flatMap((a,s)=>s%2?[]:[[a,r[s+1]]])),i=[];for(let r=0;r<20;r++)for(let a=0;a<48;a++){let s=a*263+r*317,o=258+a*18+3*Math.sin(s),f=-196+r*25+Math.cos(s*25)*4;!F1(o,f,wn)||Nl(o,f,wn)<20||t.some(l=>Nl(o,f,l)<14)||n===1582&&(o>505||f<-70||f>183)||n<1582||Math.sin(s*.059)>(n<1670?.65:.94)||i.push([o,f,s])}return i}function kl(n,e,t){if(e&&n<1817)return!1;let[i,r]=t[0];return!(n<1975&&i>-415&&i<195&&r>220&&r<319&&t[0].length<40)}function Dh(n,e,t,i){let r=null,a="",s=0,o=!1,f=[],l=0,c=0,u=new ii,d=new xr,p=new Yt({uniforms:{rgb:{value:null},depth:{value:null}},depthFunc:na,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"varying vec2 v; uniform sampler2D rgb,depth;void main(){gl_FragColor=texture2D(rgb,v);gl_FragDepth=texture2D(depth,v).x;}"});u.add(new Ct(new wi(2,2),p));let x=new ii,g=new Ai,m=new Ti;g.position.set(-2,6,5),x.add(m,g);let h=new fi(x),S=new fi(x),b=new Ze,y=Math.atan2(249,34);function R(I,_,v,E){a="",s=I,f=[],l=c=0;for(let[P,O,F]of E)if(!(O||P<3||s<1817&&!_(F[0],F[1])||s<1975&&Math.hypot(F[0],F[1])>v*1.05))for(let G=2;G<F.length;G+=2){let V=F[G-2],k=F[G-1],B=F[G]-V,te=F[G+1]-k,oe=Math.hypot(B,te);if(oe<(P<6?28:40))continue;let ee=Math.atan2(-te,B),ye=V===225&&k===41&&B===210,K=s>=1900&&s<=2006&&V>200&&V<235&&Math.abs(te)>72&&Math.abs(B)<32&&k<=124&&k>0;f.push({x:V,z:k,len:oe,dx:B/oe,dz:te/oe,az:ee,w:P*(I<1817?.52:1),walk:P<6,rail:K,central:ye,seed:f.length+1})}if(S.reset(),s>=1900&&s<=2006){S.push(215,0,124,y);for(let P of[-.774,.774])S.box(125.5,.008,P,251,.036,.094,4341309);for(let P=0;P<251;P+=27)S.box(P,2.699,4.36,.097,5.45,.097,3361611),S.box(P,5.37,1.98,.079,.084,4.86,3361611);S.box(125.5,5.19,0,251,.033,.036,2565667),S.pop()}S.end()}function C(I,_,v){v&&c&&(l+=Math.min(.11,Math.max(0,_-c)/1e3)),c=_;let E=l,P=I.position,O=new Xi().setFromProjectionMatrix(new ot().multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse)),F=new ei(new U,4.9);h.reset();let G=P.x,V=P.z,k=P.y<10?110:285,B=[];for(let ee of f){let ye=Math.max(0,Math.min(ee.len,(G-ee.x)*ee.dx+(V-ee.z)*ee.dz)),K=(ee.x+ee.dx*ye-G)**2+(ee.z+ee.dz*ye-V)**2;K>k*k||(ee.near=K,B.push(ee))}B.sort((ee,ye)=>ee.near-ye.near);let te=0;for(let ee of B){let{x:ye,z:K,az:le,dx:ce,dz:W,w:q,len:j,walk:Me,rail:ve,central:Ue,seed:xt}=ee,L=(Ce,Se,de=1,Qe=1)=>{if(Ce<1||Ce>j-1)return!1;let he=ye+ce*Ce-W*Se,Re=K+W*Ce+ce*Se;return!O.intersectsSphere(F.set(F.center.set(he,1.44,Re),4.9))||s<1817&&(Re<-.67*he-110||s<1710&&Re>341)||Math.hypot(he-G,Re-V)<(P.y<3?.74:0)?!1:(h.push(he,.008,Re,le+(de<0?Ne:0),Qe),te++,!0)};if(!Me&&!ve){let Ce=s>=1925;for(let Se of q>=6.8?[1,-1]:[1]){let de=Ce?s>=1970?31:65:54,Qe=Ce?s>1950?8.3:5.7:2.02;for(let he=0;he<Math.ceil(j/de);he++){let Re=xt*39+he*3+Se,Pt=Ue?Se>0?12:19:qe(xt*Se)*de,vt=Xn(he*de+Pt+Se*Qe*E,Math.ceil(j/de)*de);if(L(vt,q<6.8?0:Se*q*.217,Se,1)){if(Ce&&!(s<1940&&Re%3===0))Pl(h,Re,s,E*Qe,s>=1970&&q>=9&&Re%6===0);else if(s>=1636&&s<1900&&(Ue&&he%2===1||Re%7===1)){ji(h,Re,"camel",E,E*Qe);for(let A=1;A<3;A++)vt-Se*A*3.79>2&&vt-Se*A*3.79<j-2&&(h.push(-A*3.79,0,0),ji(h,Re+A,"camel",E,E*Qe+A*.39),h.pop())}else Ii(h,Re,s,E,E*Qe,s<1790||Re%2===1);h.pop()}}}}let nt=Ue?10:Me?21:q>=7?13:18;for(let Ce of[-1,1])for(let Se=0;Se<Math.ceil(j/nt);Se++){let de=xt*137+Se*7+Ce,Qe=Ce,he=E*(1.17+.115*Ce),Re=Xn(Se*nt+qe(de)*nt*.77+Qe*he,Math.ceil(j/nt)*nt),Pt=Ce*(Me?q*.25:q/2+.63+qe(de*3)*.51);L(Re,Pt,Qe,.927+.089*qe(de))&&(Er(h,de,s,E,he,"",ee.near<52**2),de%7===0||Ue&&Se%4===2?(h.push(1.02,0,.62*Math.sign(Ce)),ji(h,de,"dog",E,he),h.pop()):de%4===0&&(h.push(.29,0,.68,0,.953),Er(h,de+1,s,E,he,"",ee.near<52**2),h.pop()),h.pop())}if(te>158)break}if(s>=1900&&s<=2006){let ee=Xn(61+E*4.2,458),ye=ee>229;h.push(215,0,124,y),h.push(10+(ye?458-ee:ee),0,0,ye?Ne:0),Il(h,s,E*4.2),h.pop(),h.pop()}let oe=[[12,140,151,140],[-162,152,-29,150],[108,27,178,32],[44,56,94,58]];for(let[ee,[ye,K,le,ce]]of oe.entries())for(let W=0;W<11;W++){let q=W%2?-1:1,j=E*1.29,Me=Xn(qe(200*ee+W)+q*j/(le-ye),1),ve=ye+(le-ye)*Me,Ue=K+(ce-K)*Me+q*(W%3+.45);O.intersectsSphere(F.set(F.center.set(ve,1,Ue),4))&&(h.push(ve,.023,Ue,q>0?0:Ne),Er(h,77*ee+W,s,E,j,"",!1),h.pop())}for(let ee=0;ee<19;ee++){let ye=E*.165+ee*.117,K=114+Math.sin(ye)*79+ee%4*7,le=40+Math.cos(ye)*47+ee%3*8;h.push(K,53+7*Math.sin(E*.42+ee*.48)+ee%5*2,le,ye,1.04),Ll(h,E+ee*4),h.pop()}h.end()}function T(I,_,v,E,P,O){let F=[v.x,v.z,v.angle,v.d,v.h,v.yaw,v.walk,v.map,O,innerWidth,innerHeight].join("|");if(v.map||v.d>850){a="",n.render(I,_);return}a!==F&&(n.getDrawingBufferSize(b),r||(r=new Dn(b.x,b.y,{samples:Math.min(4,n.capabilities.maxSamples),depthTexture:new gr(b.x,b.y)}),r.texture.colorSpace=Zt,p.uniforms.rgb.value=r.texture,p.uniforms.depth.value=r.depthTexture,p.fragmentShader=p.fragmentShader.replace("gl_FragDepth=","gl_FragColor=linearToOutputTexel(gl_FragColor);gl_FragDepth=")),(r.width!==b.x||r.height!==b.y)&&r.setSize(b.x,b.y),n.setRenderTarget(r),n.render(I,_),n.setRenderTarget(null),g.color.setHex(O?12045055:16769460),m.color.setHex(O?7442143:16575446),m.groundColor.setHex(O?5391746:15520434),g.intensity=O?.9:2.68,m.intensity=O?1.12:1.75,x.fog=I.fog,a=F),C(_,E,P),n.render(u,d),n.autoClear=!1,n.render(x,_),n.autoClear=!0}return{set:R,render:T,invalidate:()=>{a="",c=0}}}var gs=new Set,Ac=[],Ec=!1,Oh=0,Dc=0;function ql(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length;gs.size&&gs.clear(),Oh=Dc=0;let a=zh(n,0,r,t,!0),s=[];if(!a||a.next===a.prev)return s;let o=0,f=0,l=0;if(i&&(a=V1(n,e,a,t)),n.length>80*t){o=n[0],f=n[1];let c=o,u=f;for(let d=t;d<r;d+=t){let p=n[d],x=n[d+1];p<o&&(o=p),x<f&&(f=x),p>c&&(c=p),x>u&&(u=x)}l=Math.max(c-o,u-f),l=l!==0?32767/l:0}for(Uh(a,s,o,f,l);Ac.length;)Uh(Ac.pop(),s,o,f,l);return s}function zh(n,e,t,i,r){let a=null,s=e_(n,e,t,i);if(Oh+=r?Math.abs(s):-Math.abs(s),r===s>0)for(let o=e;o<t;o+=i)a=Bh(o/i|0,n[o],n[o+1],a);else for(let o=t-i;o>=e;o-=i)a=Bh(o/i|0,n[o],n[o+1],a);return a&&_s(a,a.next)&&(ys(a),a=a.next),a}function Pr(n,e=n){let t=e===n,i=n,r;do r=!1,i!==i.next&&(gs.size===0||!gs.has(i))&&(_s(i,i.next)||Rt(i.prev,i,i.next)===0)?((t||i===e)&&(e=i.prev),Ec=!0,ys(i),i=i.prev,r=!0):(t||i!==e)&&(i=i.next,r=!t);while(r||i!==e);return e}function Uh(n,e,t,i,r){r&&Z1(n,t,i,r);let a=n,s=!1,o=r?N1(n):!1,f=0;for(;n.prev!==n.next;){let l=n.prev,c=n.next,u=Rt(l,n,c);if(u<0&&(o||(r?O1(n,t,i,r):B1(n)))){e.push(l.i,n.i,c.i),f-=u,ys(n),n=c,a=c;continue}if(o=!1,n=c,n===a){if(Ec=!1,n=Pr(n),Ec){a=n;continue}if(!s){n=z1(n,e),a=n,s=!0;continue}k1(n);break}}Dc+=f}function N1(n){let e=n;do{if(Rt(e.prev,e,e.next)>=0)return!1;e=e.next}while(e!==n);return!0}function B1(n){let e=n.prev,t=n,i=n.next,r=e.x,a=t.x,s=i.x,o=e.y,f=t.y,l=i.y,c=Math.min(r,a,s),u=Math.min(o,f,l),d=Math.max(r,a,s),p=Math.max(o,f,l),x=i.next;for(;x!==e;){if(x.x>=c&&x.x<=d&&x.y>=u&&x.y<=p&&!(r===x.x&&o===x.y)&&Wl(r,o,a,f,s,l,x.x,x.y)&&Rt(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function O1(n,e,t,i){let r=n.prev,a=n,s=n.next,o=r.x,f=a.x,l=s.x,c=r.y,u=a.y,d=s.y,p=Math.min(o,f,l),x=Math.min(c,u,d),g=Math.max(o,f,l),m=Math.max(c,u,d),h=Ic(p,x,e,t,i),S=Ic(g,m,e,t,i),b=n.prevZ;for(;b&&b.z>=h;){if(b.x>=p&&b.x<=g&&b.y>=x&&b.y<=m&&b!==s&&!(o===b.x&&c===b.y)&&Wl(o,c,f,u,l,d,b.x,b.y)&&Rt(b.prev,b,b.next)>=0)return!1;b=b.prevZ}let y=n.nextZ;for(;y&&y.z<=S;){if(y.x>=p&&y.x<=g&&y.y>=x&&y.y<=m&&y!==s&&!(o===y.x&&c===y.y)&&Wl(o,c,f,u,l,d,y.x,y.y)&&Rt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function z1(n,e){let t=n,i=!1;do{let r=t.prev,a=t.next.next;Hh(r,t,t.next,a,!1)&&vs(r,a)&&vs(a,r)&&(e.push(r.i,t.i,a.i),Dc+=Math.abs(Rt(r,t,a)),ys(t),ys(t.next),t=n=a,i=!0),t=t.next}while(t!==n);return i?Pr(t):t}function k1(n){let e=n;do{let t=e.next.next;for(;t!==e.prev;){if(e.i!==t.i&&$1(e,t)){let i=Gh(e,t);e=Pr(e,e.next),i=Pr(i,i.next),Ac.push(i,e);return}t=t.next}e=e.next}while(e!==n)}var Cc=!1;function V1(n,e,t,i){let r=[];for(let a=0,s=e.length;a<s;a++){let o=e[a]*i,f=a<s-1?e[a+1]*i:n.length,l=zh(n,o,f,i,!1);l===l.next&&gs.add(l),r.push(K1(l))}r.sort(H1),W1(n.length/i,e.length),Vh(t,t),Cc=!0;for(let a=0;a<r.length;a++)t=G1(r[a],t);return Cc=!1,Pr(t)}function H1(n,e){return n.x-e.x||n.y-e.y||(n.next.y-n.y)/(n.next.x-n.x)-(e.next.y-e.y)/(e.next.x-e.x)}function G1(n,e){let t=X1(n,e);if(!t)return e;let i=Gh(t,n),r=i.next;Vh(t,r.next),Pr(i.prev,i);let a=t.prev;return Rt(a,t,n)===0&&(a.x-t.x)*(n.x-t.x)+(a.y-t.y)*(n.y-t.y)<0?t:Pr(t,t.next)}var kh=16,Dt=new Float64Array(0),Gl=0,Rc=[],Pc=[];function W1(n,e){let t=Math.ceil((n+2*e)/kh)+e+2;Dt.length<t*4&&(Dt=new Float64Array(t*4)),Gl=0}function Vh(n,e){let t=n;do{let i=Gl++;Rc[i]=t;let r=t.x,a=t.y,s=t.x,o=t.y,f=0;do{let c=t.next;t.z=i,c.x<r&&(r=c.x),c.x>s&&(s=c.x),c.y<a&&(a=c.y),c.y>o&&(o=c.y),t=c}while(++f<kh&&t!==e);Pc[i]=t;let l=i*4;Dt[l]=r,Dt[l+1]=a,Dt[l+2]=s,Dt[l+3]=o}while(t!==e)}function q1(n,e){let t=n.z*4;e.x<Dt[t]&&(Dt[t]=e.x),e.y<Dt[t+1]&&(Dt[t+1]=e.y),e.x>Dt[t+2]&&(Dt[t+2]=e.x),e.y>Dt[t+3]&&(Dt[t+3]=e.y)}function Fh(n){let e=Pc[n];for(;e.prev.next!==e;)e=e.next;return Pc[n]=e,e}function Nh(n){let e=Rc[n];for(;e.prev.next!==e;)e=e.next;return Rc[n]=e,e}function X1(n,e){let t=e,i=n.x,r=n.y,a=-1/0,s;if(_s(n,t))return t;for(let d=0,p=0;d<Gl;d++,p+=4){if(r<Dt[p+1]||r>Dt[p+3]||Dt[p]>i||Dt[p+2]<=a)continue;let x=Fh(d);t=Nh(d);do{if(_s(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let g=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(g<=i&&g>a&&(a=g,s=t.x<t.next.x?t:t.next,g===i))return s}t=t.next}while(t!==x)}if(!s)return null;let o=s.x,f=s.y,l=Math.min(r,f),c=Math.max(r,f),u=1/0;for(let d=0,p=0;d<Gl;d++,p+=4){if(Dt[p+2]<o||Dt[p]>i||Dt[p+3]<l||Dt[p+1]>c)continue;let x=Fh(d);t=Nh(d);do{if(i>=t.x&&t.x>=o&&i!==t.x&&Wl(r<f?i:a,r,o,f,r<f?a:i,r,t.x,t.y)){let g=Math.abs(r-t.y)/(i-t.x);(vs(t,n)||t.y===r&&t.next.y===r&&t.next.x>i)&&(g<u||g===u&&(t.x>s.x||t.x===s.x&&Y1(s,t)))&&(s=t,u=g)}t=t.next}while(t!==x)}return s}function Y1(n,e){return Rt(n.prev,n,e.prev)<0&&Rt(e.next,n,n.next)<0}var Tn=[],ha=[],Rr=new Uint32Array(0),ms=new Uint32Array(0),xs=new Uint32Array(256);function Z1(n,e,t,i){let r=n,a=0;do r.z=Ic(r.x,r.y,e,t,i),Tn[a++]=r,r=r.next;while(r!==n);J1(a);let s=null;for(let o=0;o<a;o++){let f=Tn[o];f.prevZ=s,s&&(s.nextZ=f),s=f}s.nextZ=null,Tn.fill(null,0,a),ha.fill(null,0,a)}function J1(n){if(n<=32){for(let e=1;e<n;e++){let t=Tn[e],i=t.z,r=e-1;for(;r>=0&&Tn[r].z>i;)Tn[r+1]=Tn[r],r--;Tn[r+1]=t}return}Rr.length<n&&(Rr=new Uint32Array(n),ms=new Uint32Array(n),ha=new Array(n));for(let e=0;e<n;e++)Rr[e]=Tn[e].z;Vl(n,Tn,Rr,ha,ms,0),Vl(n,ha,ms,Tn,Rr,8),Vl(n,Tn,Rr,ha,ms,16),Vl(n,ha,ms,Tn,Rr,24)}function Vl(n,e,t,i,r,a){xs.fill(0);for(let o=0;o<n;o++)xs[t[o]>>>a&255]++;let s=0;for(let o=0;o<256;o++){let f=xs[o];xs[o]=s,s+=f}for(let o=0;o<n;o++){let f=t[o],l=xs[f>>>a&255]++;i[l]=e[o],r[l]=f}}function Ic(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function K1(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Wl(n,e,t,i,r,a,s,o){return(r-s)*(e-o)>=(n-s)*(a-o)&&(n-s)*(i-o)>=(t-s)*(e-o)&&(t-s)*(a-o)>=(r-s)*(i-o)}function $1(n,e){let t=_s(n,e)&&Rt(n.prev,n,n.next)>0&&Rt(e.prev,e,e.next)>0;return n.next.i!==e.i&&(t||vs(n,e)&&vs(e,n)&&(Rt(n.prev,n,e.prev)!==0||Rt(n,e.prev,e)!==0))&&!j1(n,e)&&(t||Q1(n,e))}function Rt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function _s(n,e){return n.x===e.x&&n.y===e.y}function Hh(n,e,t,i,r=!0){let a=Rt(n,e,t),s=Rt(n,e,i),o=Rt(t,i,n),f=Rt(t,i,e);return(a>0&&s<0||a<0&&s>0)&&(o>0&&f<0||o<0&&f>0)?!0:r?!!(a===0&&Hl(n,t,e)||s===0&&Hl(n,i,e)||o===0&&Hl(t,n,i)||f===0&&Hl(t,e,i)):!1}function Hl(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function j1(n,e){let t=Math.min(n.x,e.x),i=Math.max(n.x,e.x),r=Math.min(n.y,e.y),a=Math.max(n.y,e.y),s=n;do{let o=s.next;if(s.x>i&&o.x>i||s.x<t&&o.x<t||s.y>a&&o.y>a||s.y<r&&o.y<r){s=o;continue}if(s.i!==n.i&&o.i!==n.i&&s.i!==e.i&&o.i!==e.i&&Hh(s,o,n,e))return!0;s=o}while(s!==n);return!1}function vs(n,e){return Rt(n.prev,n,n.next)<0?Rt(n,e,n.next)>=0&&Rt(n,n.prev,e)>=0:Rt(n,e,n.prev)<0||Rt(n,n.next,e)<0}function Q1(n,e){let t=n,i=!1,r=(n.x+e.x)/2,a=(n.y+e.y)/2;do{let s=t.next;t.y>a!=s.y>a&&r<(s.x-t.x)*(a-t.y)/(s.y-t.y)+t.x&&(i=!i),t=s}while(t!==n);return i}function Gh(n,e){let t=Lc(n.i,n.x,n.y),i=Lc(e.i,e.x,e.y),r=n.next,a=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,a.next=i,i.prev=a,i}function Bh(n,e,t,i){let r=Lc(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function ys(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ),Cc&&q1(n.prev,n.next)}function Lc(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null}}function e_(n,e,t,i){let r=n[e+1],a=0;for(let s=e,o=t-i;s<t;s+=i)a+=(n[o]-n[s])*(n[s+1]-r+(n[o+1]-r)),o=s;return a}var tt=Math.PI,Xe=Math.sin,Ye=Math.cos,Ut=()=>(Uc=Math.imul(Uc,1664525)+1013904223>>>0)/4294967296,Qi=n=>n[Math.floor(Ut()*n.length)],Uc=47,wt=16772819,rt=16775398,Nn=14134916,Bc=10319970,di=2246232,ma=1935225,Ir=2387557,ui=16760127,Yl=3156529,Wh={};function t_(n){return Wh[n]||(Wh[n]=new Ve(n).toArray())}var Jl=new _r({vertexColors:!0,side:en,flatShading:!0});Jl.shadowSide=en;var Zl=Jl.clone();Zl.onBeforeCompile=n=>{n.fragmentShader=n.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
if(vUv.y>0.){vec2 f=fract(vUv);float w=smoothstep(.04,.0,max(abs(f.x-.5)-.20,abs(f.y-.52)-.28));float line=step(abs(f.x-.5),.016)+step(abs(f.y-.60),.023);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.047,.094,.119),w*(1.-.6*min(1.,line))*.91);diffuseColor.rgb*=.72+.28*smoothstep(.01,.17,f.y);}`)};Zl.defines={USE_UV:1};var An=class{constructor(){this.p=[],this.c=[],this.u=[]}tri(e,t,i,r,a){this.p.push(...e,...t,...i);let s=t_(r);this.c.push(...s,...s,...s),a&&this.u.push(...a)}quad(e,t,i,r,a){this.tri(e,t,i,a),this.tri(e,i,r,a)}mesh(e=Jl){if(!this.p.length)return null;let t=new fn;t.setAttribute("position",new ut(this.p,3)),t.setAttribute("color",new ut(this.c,3)),this.u.length&&t.setAttribute("uv",new ut(this.u,2)),t.computeVertexNormals();let i=new Ct(t,e);return i.receiveShadow=i.castShadow=!0,i}},Kt=new An;function Oe(n,e,t,i,r,a,s,o=0){let f=i/2*Ye(o),l=i/2*Xe(o),c=-r/2*Xe(o),u=r/2*Ye(o),d=[[n-f-c,t,e-l-u],[n+f-c,t,e+l-u],[n+f+c,t,e+l+u],[n-f+c,t,e-l+u]],p=d.map(([x,g,m])=>[x,g+a,m]);for(let x=0;x<4;x++){let g=(x+1)%4;Kt.quad(d[g],d[x],p[x],p[g],s)}Kt.quad(...p,s)}function Ot(n,e,t,i,r,a=12,s=0,o=1){let f;i.forEach(([l,c,u])=>{let d=Array.from({length:a},(p,x)=>[n+c*Ye(s+x*2*tt/a),t+l,e+c*Xe(s+x*2*tt/a)*o]);f&&d.forEach((p,x)=>{let g=(x+1)%a;Kt.quad(p,d[g],f[g],f[x],u||r)}),f=d})}var zt=(n,e,t,i,r,a,s=12)=>Ot(n,e,t,[[0,i],[r,i],[r,0]],a,s);function Ms(n,e,t,i,r,a,s,o){Oe((n+t)/2,(e+i)/2,r,Math.hypot(t-n,i-e),a,s,o,Math.atan2(i-e,t-n))}function Zh(n,e,t,i){zt(n,e,t,.29*i,4*i,ui,8),Oe(n,e,t+2.35*i,.37*i,2.7*i,.37*i,ui),Oe(n,e,t+3.42*i,.34*i,1.44*i,.32*i,ui),Oe(n,e,t+1*i,.4*i,1.55*i,.31*i,ui)}function er(n,e,t,i,r=ma){Ot(n,e,t,[[0,i*.62],[.11*i,i*.81],[.36*i,i*.98],[.61*i,i],[.91*i,i*.89],[1.24*i,i*.56],[1.52*i,i*.22],[1.92*i,.24]],r,24),Ot(n,e,t+i*1.86,[[0,.2],[.12*i,.17*i],[.22*i,.15*i],[.3*i,.03*i]],ui),Zh(n,e,t+i*2.08,i*.22)}function nn(n,e,t,i,r,a,s=Yl){let o=i/2,f=(l,c)=>[n-l*Xe(a),t+c,e+l*Ye(a)];Kt.quad(f(-o,0),f(o,0),f(o,r-o),f(-o,r-o),s);for(let l=0;l<9;l++)Kt.tri(f(0,r-o),f(o*Ye(l*tt/9),r-o+o*Xe(l*tt/9)),f(o*Ye((l+1)*tt/9),r-o+o*Xe((l+1)*tt/9)),s)}function Fc(n,e,t,i,r,a=12){zt(n,e,t,i,r,wt,24),zt(n,e,t,i*1.09,.45,rt,24),zt(n,e,t+r-1,i*1.13,1.1,rt,24),zt(n,e,t+r-1.6,i*1.09,.33,Nn,24);for(let s=0;s<a;s++){let o=s*tt*2/a;nn(n+Ye(o)*(i+.04),e+Xe(o)*(i+.04),t+.9,i*.38,r-3,o,di),zt(n+Ye(o+tt/a)*i,e+Xe(o+tt/a)*i,t+.5,.24,r-1,rt,6)}}function Nc(n,e,t,i){let r=i;for(let[a,s,o,f]of[[0,16,2,Nn],[2,15,9,wt],[10,15.7,1.6,rt],[11.6,15,17,wt],[28.6,15.9,1,rt],[29.6,15,.8,Nn],[30.4,15.9,1.3,rt],[31.7,15.3,1.3,ma]])Oe(n,e,t+a*r,2*s*r,2*s*r,o*r,f);for(let a=0;a<4;a++){let o=function(f,l){return[n+r*(Ye(s)*l-Xe(s)*f),e+r*(Xe(s)*l+Ye(s)*f)]},s=a*tt/2;for(let f of[-14.45,-13.1,-5.7,-4.5,4.5,5.7,13.1,14.45]){zt(...o(f,15.1),t+r*2,r*.6,26*r,rt,8);for(let l of[2,8,12,25,27])Oe(...o(f,15.25),t+l*r,1.6*r,1.6*r,.9*r,Nn)}for(let f of[-9.3,0,9.3]){for(let[l,c,u]of[[2.3,6,3.8],[13,9,3.7],[23.8,3.4,3.4]])nn(...o(f,15.05),t+r*(l-.4),r*(u+1.6),r*(c+1.45),s,Nn),nn(...o(f,15.12),t+r*(l-.12),r*(u+.87),r*(c+.8),s,rt),nn(...o(f,15.17),t+r*l,r*u,r*c,s,di),Oe(...o(f,15.24),t+l*r,.19*r,.21*r,c*r,rt,s),Oe(...o(f,15.27),t+(l+.6*c)*r,.2*r,u*r,.24*r,rt,s),Oe(...o(f,15.38),t+r*(l-.4),r*1.1,r*(u+1.7),.58*r,rt,s);nn(...o(f,15),t+28*r,r*8.6,r*6.8,s,rt),nn(...o(f,15.1),t+29.7*r,r*6.8,r*4.4,s,ma)}}for(let a of[-10,0,10]){let s=n+14*r,o=e+a*r;zt(s,o,t,5*r,r*24,wt,16);for(let f of[9,20,23])zt(s,o,t+f*r,5.3*r,.85*r,rt,16);for(let f=-1;f<=1;f++)for(let l of[2,12])nn(s+5.1*r*Ye(f*.78),o+5.1*r*Xe(f*.78),t+l*r,1.8*r,6*r,f*.78,di);Ot(s,o,t+24*r,[[0,5.6*r],[3*r,4*r],[5*r,.1]],Ir,16)}for(let a of[-9,9])for(let s of[-9,9])Fc(n+a*r,e+s*r,t+33*r,3.75*r,10*r,8),er(n+a*r,e+s*r,t+43*r,4.65*r);Fc(n,e,t+33*r,5.7*r,14*r),er(n,e,t+47*r,6.6*r)}function qh(n,e,t,i,r){function a(s,o,f){let l=(c,u)=>[n+f*Ye(i)-c*Xe(i),t+u,e+f*Xe(i)+c*Ye(i)];for(let c=0;c<32;c++)Kt.tri(l(0,0),l(s*Ye(c*tt/16),s*Xe(c*tt/16)),l(s*Ye((c+1)*tt/16),s*Xe((c+1)*tt/16)),o)}a(r*1.15,ui,.04),a(r,Yl,.08);for(let s=0;s<12;s++){let o=Xe(s*tt/6)*r*.82;Oe(n-o*Xe(i)+.11*Ye(i),e+o*Ye(i)+.11*Xe(i),t+r*.82*Ye(s*tt/6),.14,.11,.21,rt,i)}Oe(n+.16*Ye(i),e+.16*Xe(i),t,.09,.13,r*.78,rt,i),Oe(n+.16*Ye(i)-.3*r*Xe(i),e+.16*Xe(i)+.3*r*Ye(i),t,.1,r*.67,.13,rt,i)}function Jh(n,e,t){if(t===1793)return;if(t<1710){Oe(n,e,0,8,23,14,wt),Oe(n,e,14,9,24,1,Ir);for(let a of[-1,1]){nn(n+a*4.06,e,.04,9.13,10.43,0,Nn),nn(n+a*4.14,e,.04,7.36,9.74,0,Yl);for(let s of[-7,7])nn(n+a*4.16,e+s,8,1.48,3.98,0,di)}t>=1636?er(n,e,15,2.7):Ot(n,e,15,[[0,8],[9,.19]],Ir,4,tt/4,2);return}let i=t>=1910;for(let[a,s,o]of i?[[0,22,17],[17,17.4,14],[31,14,13],[44,11,11]]:[[0,21,15],[15,15,13],[28,11,11]]){let f=s/2;Oe(n,e,a,s,s,o,wt);for(let[l,c,u,d]of[[0,1.5,.9,Nn],[1,1,.6,rt],[o-3,.9,.45,Nn],[o-2.2,1.4,.65,rt],[o-1.5,2.1,.8,rt],[o-.7,2.55,.7,Ir]])Oe(n,e,a+l,s+c,s+c,u,d);for(let l=0;l<4;l++){let c=l*tt/2,u=(p,x)=>[n+x*Ye(c)-p*Xe(c),e+x*Xe(c)+p*Ye(c)],d=s*.39;nn(...u(0,f+.01),a+.3,d+1.8,o-2.8,c,Nn),nn(...u(0,f+.08),a+.4,d+1,o-3.5,c,rt),nn(...u(0,f+.13),a+.45,d,o-4.1,c,a>1?Yl:5850680),a>1&&Ot(...u(0,f+.18),a+3,[[0,d*.26],[.55,d*.21],[3,d*.14],[3.3,0]],10516550,10);for(let p of[-.9,-.65,.65,.9]){zt(...u(p*f,f+.12),a+.5,f*.076,o-2.8,rt,8);for(let x of[1,o-4.1])Oe(...u(p*f,f+.19),a+x,f*.22,f*.22,1.3,Nn)}for(let p of[-.9,.9])Ot(...u(p*f,f),a+o,[[0,.9],[1.1,.83],[3,.08]],rt,6)}}if(t<1765){Oe(n,e,39,9.21,9.21,5.21,wt);for(let a=0;a<4;a++)qh(n+4.622*Ye(a*tt/2),e+4.622*Xe(a*tt/2),41.63,a*tt/2,1.94);Ot(n,e,44.21,[[0,7],[1,7],[9,1.295]],ma,8),er(n,e,53.21,2.034);return}if(!i){Ot(n,e,39,[[0,6.1],[1,6.1],[4,2.4],[5,1.9]],Ir,12),zt(n,e,44,1.55,3.8,wt),er(n,e,47.8,2.18);return}let r=55;Oe(n,e,r,9.4,9.4,6,wt);for(let a=0;a<4;a++)qh(n+4.71*Ye(a*tt/2),e+4.71*Xe(a*tt/2),r+3,a*tt/2,2.1);Ot(n,e,r+6,[[0,7],[1,6.2],[3,4.7],[5,4],[6,3],[7,2.6],[7.3,3,ui],[8,2.4],[14,.75],[16,.5,ui]],ma,8,tt/8),Zh(n,e,r+22,1.3)}function Kh(n,e){let t=Kt;Kt=new An,n==="church"?Nc(0,0,0,1):Jh(0,0,e);let i=Kt.mesh();return Kt=t,i}function n_(){for(let n=1;n<wn.length;n++){let[e,t,i]=wn[n-1],[r,a,s]=wn[n],o=Math.atan2(a-t,r-e),f=Ye(o),l=Xe(o),c=Math.hypot(r-e,a-t)-(s?5:0),u=i?5:0;for(let[d,p,x,g]of[[0,3.7,6.7,15914405],[0,4,.9,Bc],[6.55,4.1,.63,rt]])Ms(e+f*u,t+l*u,e+c*f,t+c*l,d,p,x,g);for(let d=u+1.6;d<c;d+=3.75)Oe(e+f*d,t+l*d,7.15,2.31,3.45,1.44,wt,o),d%9<3.75&&Oe(e+f*d,t+l*d,3.9,.46,3.83,1.44,di,o);if(n!==wn.length-1)if(s){for(let d of[-1,1])Oe(r+d*5*f,a+d*5*l,0,3.51,12,7,wt,o);Oe(r,a,6.61,13.4,12,8.35,wt,o);for(let d of[6.9,13.2,14.7])Oe(r,a,d,14.16,12.69,.55,rt,o);for(let d of[-4,0,4])Oe(r+d*f,a+d*l,9.3,.96,12.3,2.65,di,o);Ot(r,a,15,[[0,10.7],[1,10.2],[11,.38]],6833201,4,o+tt/4),zt(r,a,26,.17,2.4,ui,6)}else{Ot(r,a,0,[[0,6.9],[1,6.8],[10,6],[11,7],[12,7],[12,0]],wt,8),Ot(r,a,12,[[0,7.3],[1,7.3],[9,.23]],7622714,8);for(let d=0;d<8;d++){let p=(d+.5)*tt/4;Oe(r+5.88*Ye(p),a+5.88*Xe(p),6.2,.39,.69,2.17,di,p)}}}}function i_(n){Kt=new An;let e=n===1558,t=Tc;if(ci(n)&&n_(),n>=1636&&n<1817){for(let[i,r]of[[679,21],[414,127],[843,16]])for(let a of[-1,1]){for(let[s,o,f,l]of[[i,r+a*23,62,11],[i+a*26,r,10,37]])Oe(s,o,0,f,l,7,wt),Oe(s,o,7,f+1,l+1,1.27,8801842);for(let s=-4;s<=4;s++)nn(i+s*6.66,r+a*28.62,.1,4.87,5.66,tt/2,7356714)}for(let i=0;i<34;i++){let r=1141+i%7*11+Xe(i)*3,a=82+Math.floor(i/7)*12;Ot(r,a,0,[[0,3.54],[2.12,3.51],[3.79,.81],[3.81,.06,3155743]],i%2?13942680:16375729,10)}for(let i=0;i<3;i++)for(let r=0;r<8;r++){let a=1051-i*9,s=241+13*r;Oe(a,s,0,6,9,3,12027989),Oe(a,s,3,7,10,1,8210485)}}for(let i=1;i<t.length;i++){let[r,a]=t[i-1],[s,o]=t[i],f=Math.hypot(s-r,o-a),l=Math.atan2(o-a,s-r),c=e?6:9.2;if(i===4||i===5){let u=i===5?4.51:0,d=f-(i===4?4.51:0);if(Ms(r+Ye(l)*u,a+Xe(l)*u,r+Ye(l)*d,a+Xe(l)*d,0,4,c,e?8671798:wt),n===1793){Ms(r+Ye(l)*u,a+Xe(l)*u,r+Ye(l)*d,a+Xe(l)*d,c-.7,4.4,.7,rt);for(let p=u+1;p<d;p+=3.3)Oe(r+Ye(l)*p,a+Xe(l)*p,c,2.1,4,1.76,rt,l);continue}}else Ms(r,a,s,o,0,4,c,e?8671798:wt);Ms(r,a,s,o,c-1,4.4,1,e?5782320:rt);for(let u=0;u<f;u+=e?1.5:3.3){let d=r+u*Ye(l),p=a+u*Xe(l);if(e){Oe(d,p,0,1.1,4.3,c+.35,9856317,l);continue}Oe(d,p,c,2.05,3.96,1.65,rt,l),Oe(d,p,c+1.65,2.17,4,.21,Nn,l),u%2<1&&Oe(d,p,5,.46,4.09,1.48,Bc,l),u%7<3.3&&nn(d-2.05*Xe(l),p+2.05*Ye(l),.2,4.8,6.2,l+tt/2,13940892)}}for(let[i,r,a]of[[0,15,8.3],[1,17,10],[3,16,8],[5,13,6.6],[6,14,6.5],[2,13,7.8]]){let[s,o]=t[i],f=i===1?12:4;e&&(r=9,a=6);let l=tt/f;Ot(s,o,0,[[0,a*1.1],[2,a],[r-2,a],[r-1,a*1.12],[r,a*1.12],[r,0]],e?10778188:wt,f,l);for(let c of[r-2,r-.3])Ot(s,o,c,[[0,a*1.15],[.5,a*1.15]],e?6638390:rt,f,l);for(let c=0;c<f;c++)for(let u of f===4?[-2.8,0,2.8]:[0])for(let d of[.39,.73]){let p=c*2*tt/f,x=a*Ye(l)+.07;Oe(s+Ye(p)*x-Xe(p)*u,o+Xe(p)*x+Ye(p)*u,r*d,.2,.77,1.9,di,p)}i===2&&n>=1710?(Fc(s,o,r,4,8,8),er(s,o,r+8,4.2)):(i!==5||e||n<1793)&&(Ot(s,o,r,[[0,a*1.28],[.6,a*1.29],[a*.7,a*.58],[a*1.95,.28]],e?6896680:Ir,f,l),zt(s,o,r+a*1.94,.18,2.8,ui,6))}if(e?(Oe(200,36,6.14,9,16,5.48,12092500),Ot(200,36,11.62,[[0,7.511],[7,.18]],6833197,4,tt/4,1.55)):Jh(200,36,n),n>=1710?Nc(155,67,0,1):(Oe(156,65,0,20,17,14,e?11830609:wt),Oe(156,65,14,22,18,1,Ir),zt(155,65,15,3.5,5,wt),er(155,65,20,3.4)),n>=1636){Nc(84,-21,0,.62),Oe(55,-22,0,43,17,10,wt),Oe(55,-22,10,45,19,1,ma);for(let i=0;i<9;i++)nn(37+4.2*i,-13.4,2,2,5.7,tt/2,di);n>=1793&&(zt(42,-2,0,4,7,wt),er(42,-2,7,3.6))}if(n>=1710){zt(120,69,0,9,7,wt,16),zt(120,69,7,9.4,.75,rt,16);for(let i=0;i<15;i++)Oe(102+i,69,0,1,6,i*.5+.25,Nn)}return Kt.mesh()}function pa(n,e,t,i){let r=e.flat(),a=[],s=0;for(let l=0;l<e.length-1;l++)s+=e[l].length/2,a.push(s);let o=ql(r,a),f=l=>[r[l*2],t,r[l*2+1]];for(let l=0;l<o.length;l+=3)n.tri(f(o[l]),f(o[l+1]),f(o[l+2]),i)}var Xh=[15717030,12812897,15916968,14920314,15918539,15379590,15319697,16180156,13029037,14992297],r_=[9916734,8407360,10641478,6649974,6387061,8863538,12615e3,8410186,4813676];function Yh(n,e,t,i,r,a){let s=e.length;for(let l=0;l<s;l+=2){let c=e[l],u=e[l+1],d=e[(l+2)%s],p=e[(l+3)%s],x=Math.max(1,Math.round(Math.hypot(c-d,u-p)/3.6)),g=Math.max(1,Math.round(t/3.6)),m=[c,0,u],h=[d,0,p],S=[d,t,p],b=[c,t,u];n.tri(m,h,S,r,[0,0,x,0,x,g]),n.tri(S,b,m,r,[x,g,0,g,0,0])}let o=ql(e),f=l=>[e[l*2],t,e[l*2+1]];if(s===8&&t<15){let l=f(0),c=f(1),u=f(2),d=f(3),p=n,x=(g,m,h,S)=>{let b=C=>[(g[0]+m[0])*(1-C)*.5+(h[0]+S[0])*C*.5,t+i,(g[2]+m[2])*(1-C)*.5+(h[2]+S[2])*C*.5],y=b(.17),R=b(.83);for(let C of[[g,m,y],[h,S,R],[m,h,R],[m,R,y],[S,g,y],[S,y,R]])p.tri(...C,a,[0,0,0,0,0,0])};Math.hypot(l[0]-c[0],l[2]-c[2])<Math.hypot(l[0]-d[0],l[2]-d[2])?x(l,c,u,d):x(c,u,d,l)}else for(let l=0;l<o.length;l+=3)n.tri(f(o[l]),f(o[l+1]),f(o[l+2]),a,[0,0,0,0,0,0])}function Xl(n,e,t,i,r,a,s,o){let f=a/2/(Math.hypot(i-e,r-t)||1),l=(r-t)*f,c=(e-i)*f;n.quad([e-l,s,t-c],[e+l,s,t+c],[i+l,s,r+c],[i-l,s,r-c],o)}function $h(n,e){let t=new wl({canvas:n,antialias:!0,alpha:!1,powerPreference:"high-performance"});t.shadowMap.enabled=!0,t.shadowMap.type=ja,t.shadowMap.autoUpdate=!1;let i=new ii,r=new kt(49,1,.65,14e3),a=16175018;i.background=new Ve(a),i.fog=new za(a,48e-5);let s=new Ai(16768682,3.55);s.position.set(-165,380,650),s.castShadow=!0,s.shadow.mapSize.set(1536,1536),Object.assign(s.shadow.camera,{left:-410,right:410,top:410,bottom:-410,near:10,far:1510}),s.shadow.camera.updateProjectionMatrix(),s.shadow.normalBias=.56,s.shadow.bias=-22e-5;let o=new Ti(14609407,13941679,1.16);i.add(s,s.target,o);let f=new Ct(new ri(9800,28,18),new Yt({side:Vt,depthWrite:!1,uniforms:{night:{value:0}},vertexShader:"varying vec3 ray;void main(){ray=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`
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
 `}));i.add(f);let l=new Yt({side:en,uniforms:{night:{value:0}},vertexShader:"varying vec3 P;void main(){P=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`
 varying vec3 P;uniform float night;
 void main(){vec3 V=P-cameraPosition;float d=length(V);vec3 v=normalize(V);vec2 p=P.xz;
 float waves=sin(p.x*.27+p.y*.745+sin(p.y*.35))+sin(p.y*.45+cos(p.x*.337))+sin(p.x*.53+p.y*.273);
 float g=pow(max(0.,dot(normalize(v.xz),normalize(vec2(-.84,-.42)))),18.);
 vec3 w=mix(vec3(.157,.405,.47),vec3(.7,.803,.78),pow(1.+v.y,3.))+waves*.021;
 w=mix(w,vec3(1.,.699,.395),g*.72)+vec3(1.,.89,.58)*g*smoothstep(1.1,2.9,waves);
 gl_FragColor=vec4(mix(mix(w,vec3(.10,.19,.28)+.011*waves,night),mix(vec3(.98,.81,.67),vec3(.23,.25,.36),night),1.-exp(-.00000023*d*d*pow(max(0.,1.+v.y),3.))),1.);}
 `}),c=Dh(t,e,f,l),u=!1,d=!1,p=new Ln,x=0,g=[],m=new Ln;i.add(p,m);function h(_){if(_===x)return;x=_,Uc=248134,p.traverse(K=>K.isInstancedMesh?K.dispose():K.geometry?.dispose()),p.clear(),g=[],m.traverse(K=>K.geometry?.dispose()),m.clear();let v=(K,le,ce=!1)=>{let W=K.mesh(le);return W&&(W.castShadow=ce,p.add(W)),W},E=new An,P=new An,O=new An,F=new An;pa(E,[[-9200,-9200,9200,-9200,9200,9200,-9200,9200]],-.14,_<1710?11381617:13152390),v(E);for(let[K,le]of e.w)kl(_,K,le)&&pa(O,le,.02,16777215);if(_<1817)for(let K of Bl)pa(O,[K],.1,16777215);v(O,l);let G={1558:360,1636:820,1670:1040,1710:1350,1793:1840,1858:2220,1912:3020,1925:3580,1975:5270}[_]||(_<1636?620:_<1670?950:_<1858?2070:_<1912?2700:_<2e3?6050:9700);function V(K,le){return Math.hypot(K-125,le-50)<G&&!(_<1817&&le<-.67*K-116)&&!(_<1710&&le>342)}let k=Ol(_,e);if(c.set(_,V,G,k),_<1817){_>=1582&&pa(P,[wn.flatMap(([K,le])=>[K,le])],-.071,12821367);for(let[K,le]of[[300,520],[645,448],[778,483],[433,360],[567,598],[200,626]])for(let ce=0;ce<25;ce++){let W=K+Ut()*200-100,q=le+Ut()*97-48;Xl(P,W,q,W+19+Ut()*42,q-7,3+Ut()*15,-.09,Qi([10590818,9673041,11251814]))}}if(_>=1817)for(let K of e.g)pa(P,[K],-.07,Qi([9610600,7574855,11256172,10988386]));pa(P,[[-334,209,-254,97,5,-60,222,-135,181,192,-70,208]],-.04,_<1858?13347705:10595684),v(P);for(let[K,le,ce]of k){if(_<1817&&le||_<1975&&Math.hypot(ce[0],ce[1])>G*1.05)continue;let W=K*(_<1817?.52:1);for(let q=2;q<ce.length;q+=2){let j=ce[q-2],Me=ce[q-1],ve=ce[q],Ue=ce[q+1],xt=le?.5:_<1817?-.025:K>4?-.024:-.032;Xl(F,j,Me,ve,Ue,W+(K>6?4:.3),xt,K<5?14994850:15324344),K>5&&Xl(F,j,Me,ve,Ue,W,xt+.012,_<1912?12032377:9799549),K>=10&&_>=1975&&Xl(F,j,Me,ve,Ue,.22,xt+.032,16248009)}}v(F);let B=new Map,te=(K,le)=>_>=1838&&_<1900&&K>264&&K<487&&le>-76&&le<82||_>=1896&&_<=1925&&Math.abs(le+385)<19&&Math.abs(K)<20;for(let[K,le,ce]of e.b){let W=ce[0],q=ce[1],j=Math.hypot(W,q),Me=Math.floor(W/500),ve=Math.floor(q/500),Ue=Me+" "+ve;if(_<1817||!V(W,q)||le>_||ce.some((L,nt)=>!(nt%2)&&te(L,ce[nt+1]))||_<1858&&W<220&&q<210&&q>-.5*W-50||_<1912&&(K>23||Ut()>.83)||_<1975&&K>30)continue;B.has(Ue)||B.set(Ue,{arr:[],x:Me*500+250,z:ve*500+250});let xt=_<1912?Math.min(K,12):K;B.get(Ue).arr.push([ce,xt,1.5+Ut()*2,Qi(Xh),Qi(r_)])}g=[...B.values()],p.add(i_(_));let oe=new fi(p,!0);if(Lh(oe,_),oe.end(),_<1817){let K=new An;for(let[le,ce,W]of zl(_,k)){if([[679,21],[414,127],[843,16]].some(([ve,Ue])=>Math.abs(le-ve)<40&&Math.abs(ce-Ue)<35))continue;let q=4+Ut()*3,j=3.3+Ut()*2.9,Me=_>=1710&&W%13===0;Yh(K,[le-q,ce-j,le+q,ce-j,le+q,ce+j,le-q,ce+j],Me?7:3.37+Ut()*1.75,2+Ut()*1.35,Qi(Me?Xh:[12091474,13014629,11499856,11763273,13412215]),Qi([8668716,7819840,10776131,9200701]))}v(K,Zl,!0)}Kt=new An;let ee=[[2707001,4945981],[5797177,9019202],[5398834,7965753],[3957054,6127698],[6784066,9544774],[7636541,12627264]];function ye(K,le,ce){if(te(K,le)||_<1900&&Nl(K,le,Tc)<32)return;let[W,q]=Qi(ee),j=ce||5+Ut()*7,Me=j*(.24+Ut()*.21);K>202&&K<317&&Math.abs(le-42)<11||Math.hypot(K-180,le-56)<49||Math.hypot(K-80,le+18)<27||(Math.abs(K)+Math.abs(le)<840&&zt(K,le,0,.24,j*.51,5654328,5),Ot(K,le,0,[[j*.13,.19],[j*.44,Me*.91],[j*.68,Me,q],[j*.92,Me*.61,q],[j*1.04,.01,q]],W,6,Ut(),.72+Ut()*.34))}for(let K=0;K<e.t.length;K+=2)_>=1858&&Math.hypot(e.t[K],e.t[K+1])<1130&&ye(e.t[K],e.t[K+1]);for(let K=0;K<670;K++){let le=-2250+Ut()*3e3,ce=-2930-.76*le+Ut()*955;ye(le,ce,7+Ut()*10)}if(_>1925)for(let[K,le,ce,W]of[[244,-131,210,198],[260,-130,224,202],[-305,227,144,222],[-275,271,178,260],[-242,50,157,-158],[7,-236,-339,-94],[204,-586,-621,-101]]){let q=Math.hypot(ce-K,W-le);for(let j=0;j<q;j+=6.5)ye(K+(ce-K)*j/q+Ut()*3,le+(W-le)*j/q+Ut()*3)}if(_<1817)for(let K=0;K<4;K++)for(let le=0;le<9;le++){let ce=-135+le*31,W=65+K*32;Math.abs(ce-90)<23||Math.abs(W-143)<17||W<-.56*ce-12||Ut()<.22||(Oe(ce,W,0,10,7,4,13081448),Ot(ce,W,4,[[0,8],[4,.3]],7816754,4,tt/4,.7))}v(Kt,Jl,!0);for(let[K,le]of[[-650,-315],[-510,-590],[-1050,-105],[-311,-632],[15,-874],[-837,-290],[-710,-488],[-1145,101]]){Kt=new An;let ce=-.64,W=Ut()>.52?1:-1;if(Oe(0,0,.14,43,9,2.45,3685953,ce),Oe(0,0,2.6,40,9.3,.57,rt,ce),_>=1858){Oe(0,0,3.15,31,7.4,2.4,wt,ce),Oe(0,0,5.55,32,8.3,.35,rt,ce),Oe(0,0,5.94,14,5,2.8,wt,ce),zt(4,-3,8.7,1.4,3.4,9977646);for(let j=-13;j<14;j+=2.3)Oe(j*Ye(ce),j*Xe(ce),3.7,1.5,7.55,1.2,di,ce)}else zt(0,0,2.6,.4,23,Bc,6),Kt.tri([0,24,0],[0,6,0],[-13,6,9],rt);let q=Kt.mesh();q.position.set(K,0,le),m.add(q)}t.shadowMap.needsUpdate=!0}function S(_){let v=_.mesh(Zl);return v&&p.add(v),v}let b=0,y=0;function R(_,v=0,E=!0){let{x:P,z:O,yaw:F,angle:G,d:V,walk:k,map:B}=_;r.fov=k?71:B?40:48,r.aspect=innerWidth/innerHeight;let te=V*Ye(G);r.near=k?.21:Math.max(.52,V/210),r.position.set(P+Xe(F)*te,k?1.72:Xe(G)*V+_.h,O+Ye(F)*te),r.lookAt(P-Xe(F)*(k?22:0),k?1.72+22*Math.tan(-G):_.h,O-Ye(F)*(k?22:0)),r.updateProjectionMatrix(),f.position.copy(r.position),i.fog.density=B?48e-6:Math.min(91e-5,(G>.5?.34:.64)/V);for(let oe of g){let ee=Math.hypot(oe.x-P,oe.z-O),ye=ee<Math.max(1460,V*1.18+480);if(ye&&!oe.m){let K=new An;for(let le of oe.arr)Yh(K,...le);oe.m=S(K)}oe.m&&(oe.m.visible=ye,oe.m.castShadow=ee<890)}(Math.abs(b-P)+Math.abs(y-O)>145||u!==B)&&(b=P,y=O,s.position.set(P-165,380,O+650),s.target.position.set(P,0,O),t.shadowMap.needsUpdate=!0,u=B),c.render(i,r,_,v,E,d)}function C(_){d=_,f.material.uniforms.night.value=l.uniforms.night.value=+_,o.intensity=_?.8:1.16,o.color.setHex(_?8232424:14609407),s.intensity=_?.58:3.55,s.color.setHex(_?10205183:16768682),i.fog.color.setHex(_?4736871:a)}function T(){t.setPixelRatio(Math.min(window.devicePixelRatio,1.6)),t.setSize(innerWidth,innerHeight,!1)}T();function I(_,v,E){let P=new U(_,E,v).project(r);return P.z>1||P.z<-1?null:[(P.x+1)*innerWidth/2,(1-P.y)*innerHeight/2]}return{setYear:h,light:C,render:R,resize:T,pos:I,rend:t,invalidate:c.invalidate}}var Qh={wood:["\u041D\u0430 \u0417\u0430\u044F\u0447\u044C\u0435\u043C \u0431\u0443\u0433\u0440\u0435 \u0432\u044B\u0431\u0438\u0440\u0430\u044E\u0442 \u043C\u0435\u0441\u0442\u043E \u0434\u043B\u044F \u0441\u0442\u0435\u043D","\u041D\u0430\u0434 \u0432\u044B\u0441\u043E\u043A\u0438\u043C \u0431\u0435\u0440\u0435\u0433\u043E\u043C \u0432\u0441\u0442\u0430\u0451\u0442 \u0447\u0430\u0441\u0442\u043E\u043A\u043E\u043B","\u0417\u0430 \u0434\u0435\u0440\u0435\u0432\u044F\u043D\u043D\u044B\u043C\u0438 \u0441\u0442\u0435\u043D\u0430\u043C\u0438 \u0440\u0430\u0441\u0442\u0451\u0442 \u0433\u043E\u0440\u043E\u0434"],stone:["\u041D\u0430 \u0441\u043C\u0435\u043D\u0443 \u0434\u0435\u0440\u0435\u0432\u0443 \u043F\u0440\u0438\u0445\u043E\u0434\u0438\u0442 \u043A\u0438\u0440\u043F\u0438\u0447","\u041A \u0432\u0435\u0440\u0445\u043D\u0435\u043C\u0443 \u044F\u0440\u0443\u0441\u0443 \u043F\u043E\u0434\u043D\u0438\u043C\u0430\u044E\u0442 \u043D\u043E\u0432\u0443\u044E \u043F\u0430\u0440\u0442\u0438\u044E","\u0411\u0430\u0448\u043D\u0438 \u043F\u0440\u0438\u043A\u0440\u044B\u0432\u0430\u044E\u0442 \u043F\u043E\u0434\u0441\u0442\u0443\u043F\u044B \u0441 \u0440\u0435\u043A\u0438"],salute:["\u041D\u0430 \u0431\u0435\u0440\u0435\u0433\u0443 \u0441\u043E\u0431\u0438\u0440\u0430\u044E\u0442\u0441\u044F \u0437\u0440\u0438\u0442\u0435\u043B\u0438","\u0421 \u043F\u043E\u0441\u043E\u043B\u044C\u0441\u043A\u043E\u0433\u043E \u043A\u043E\u0440\u0430\u0431\u043B\u044F \u0434\u0430\u044E\u0442 \u0441\u0430\u043B\u044E\u0442","\u0414\u044B\u043C \u0440\u0430\u0441\u0445\u043E\u0434\u0438\u0442\u0441\u044F \u043D\u0430\u0434 \u0412\u043E\u043B\u0433\u043E\u0439"],trade:["\u041A\u0430\u0437\u0430\u043A\u0438 \u0432\u0435\u0440\u043D\u0443\u043B\u0438\u0441\u044C \u0438\u0437 \u043F\u0435\u0440\u0441\u0438\u0434\u0441\u043A\u043E\u0433\u043E \u043F\u043E\u0445\u043E\u0434\u0430","\u0414\u043E\u0431\u044B\u0447\u0443 \u0432\u044B\u0433\u0440\u0443\u0436\u0430\u044E\u0442 \u043D\u0430 \u0431\u0435\u0440\u0435\u0433","\u0423 \u043F\u0440\u0438\u0441\u0442\u0430\u043D\u0438 \u043D\u0430\u0447\u0438\u043D\u0430\u0435\u0442\u0441\u044F \u0442\u043E\u0440\u0433"],razin:["\u041D\u043E\u0447\u044C \u043D\u0430 22 \u0438\u044E\u043D\u044F. \u0420\u0430\u0437\u0438\u043D\u0446\u044B \u0443 \u0441\u0442\u0435\u043D\u044B","\u0421\u0432\u0435\u0440\u0445\u0443 \u043F\u0440\u0438\u043D\u0438\u043C\u0430\u044E\u0442 \u043B\u0435\u0441\u0442\u043D\u0438\u0446\u044B","\u0427\u0430\u0441\u0442\u044C \u0441\u0442\u0440\u0435\u043B\u044C\u0446\u043E\u0432 \u043F\u0440\u043E\u043F\u0443\u0441\u043A\u0430\u0435\u0442 \u043E\u0442\u0440\u044F\u0434 \u0432 \u043A\u0440\u0435\u043C\u043B\u044C"],domes:["\u041D\u0430 \u043F\u043B\u043E\u0449\u0430\u0434\u0438 \u0437\u0430\u043A\u0430\u043D\u0447\u0438\u0432\u0430\u044E\u0442 \u0440\u0430\u0431\u043E\u0442\u0443 \u043C\u0430\u0441\u0442\u0435\u0440\u0430","\u0412\u043C\u0435\u0441\u0442\u043E \u043E\u0434\u043D\u043E\u0433\u043E \u043A\u0443\u043F\u043E\u043B\u0430 \u043D\u0430\u0434 \u0441\u043E\u0431\u043E\u0440\u043E\u043C \u043F\u043E\u0434\u043D\u0438\u043C\u0430\u044E\u0442\u0441\u044F \u043F\u044F\u0442\u044C","1710 \u0433\u043E\u0434. \u0421\u0442\u0440\u043E\u0438\u0442\u0435\u043B\u044C\u0441\u0442\u0432\u043E \u0437\u0430\u0432\u0435\u0440\u0448\u0435\u043D\u043E"],white:["\u041F\u0440\u0435\u0447\u0438\u0441\u0442\u0435\u043D\u0441\u043A\u0438\u0435 \u0432\u043E\u0440\u043E\u0442\u0430 \u0432\u0435\u0434\u0443\u0442 \u0432 \u0411\u0435\u043B\u044B\u0439 \u0433\u043E\u0440\u043E\u0434","\u0421\u0442\u0435\u043D\u0430 \u043E\u0445\u0432\u0430\u0442\u044B\u0432\u0430\u0435\u0442 \u0442\u043E\u0440\u0433\u043E\u0432\u044B\u0435 \u0434\u0432\u043E\u0440\u044B \u0438 \u0441\u043B\u043E\u0431\u043E\u0434\u044B","\u0421\u0435\u043C\u044C \u0432\u043E\u0440\u043E\u0442 \u0441\u043E\u0435\u0434\u0438\u043D\u044F\u044E\u0442 \u043F\u043E\u0441\u0430\u0434 \u0441 \u043E\u043A\u0440\u0435\u0441\u0442\u043D\u043E\u0441\u0442\u044F\u043C\u0438"],india:["\u041A\u0443\u043F\u0446\u044B \u0438\u0437 \u041C\u0443\u043B\u0442\u0430\u043D\u0430 \u0441\u043E\u0431\u0438\u0440\u0430\u044E\u0442\u0441\u044F \u043A \u0432\u0435\u0447\u0435\u0440\u0443","\u0412 \u043A\u043E\u043C\u043D\u0430\u0442\u0435 \u0437\u0430\u0436\u0438\u0433\u0430\u044E\u0442 \u0441\u0432\u0435\u0442\u0438\u043B\u044C\u043D\u0438\u043A\u0438","\u0423 \u0430\u043B\u0442\u0430\u0440\u044F \u043D\u0430\u0447\u0438\u043D\u0430\u0435\u0442\u0441\u044F \u0441\u043B\u0443\u0436\u0431\u0430"],river:["\u041F\u0440\u043E\u0442\u043E\u043A\u0438 \u043E\u0433\u0438\u0431\u0430\u044E\u0442 \u0433\u043E\u0440\u043E\u0434 \u0441 \u0441\u0435\u0432\u0435\u0440\u0430","\u0421 \u043C\u0435\u043B\u043A\u043E\u0432\u043E\u0434\u044C\u044F \u043B\u043E\u0434\u043A\u0430 \u0432\u044B\u0445\u043E\u0434\u0438\u0442 \u043D\u0430 \u043F\u0440\u043E\u0441\u0442\u043E\u0440","\u041F\u0430\u043B\u043B\u0430\u0441 \u0440\u0430\u0437\u043B\u0438\u0447\u0430\u0435\u0442 \u0421\u0442\u0430\u0440\u044B\u0439 \u0438 \u041D\u043E\u0432\u044B\u0439 \u041A\u0443\u0442\u0443\u043C"],canal:["\u0421\u0435\u043C\u044C \u043B\u0435\u0442 \u0440\u0430\u0431\u043E\u0442 \u0432 \u043D\u0438\u0437\u0438\u043D\u0435 \u043A \u044E\u0433\u0443 \u043E\u0442 \u043A\u0440\u0435\u043C\u043B\u044F","\u0412\u0434\u043E\u043B\u044C \u043D\u043E\u0432\u043E\u0433\u043E \u043A\u0430\u043D\u0430\u043B\u0430 \u0443\u043A\u0440\u0435\u043F\u043B\u044F\u044E\u0442 \u0431\u0435\u0440\u0435\u0433\u0430","\u041E\u0442\u043A\u0440\u044B\u043B\u0441\u044F \u043F\u0443\u0442\u044C \u043E\u0442 \u0412\u043E\u043B\u0433\u0438 \u043A \u041A\u0443\u0442\u0443\u043C\u0443"],square:["\u041F\u043B\u0430\u0446-\u043F\u0430\u0440\u0430\u0434\u043D\u0430\u044F \u043F\u043B\u043E\u0449\u0430\u0434\u044C \u0432 1838 \u0433\u043E\u0434\u0443","\u0412 \u0446\u0435\u043D\u0442\u0440\u0435 \u0440\u0430\u0437\u0431\u0438\u0442 \u043D\u0435\u0431\u043E\u043B\u044C\u0448\u043E\u0439 \u0441\u0430\u0434","\u041D\u0430 \u043A\u0440\u0430\u044E \u043F\u043B\u043E\u0449\u0430\u0434\u0438 \u0432\u0438\u0434\u043D\u0435\u044E\u0442\u0441\u044F \u0442\u043E\u0440\u0433\u043E\u0432\u044B\u0435 \u0440\u044F\u0434\u044B"],bees:["\u041A \u0447\u0435\u0442\u044B\u0440\u0451\u043C \u0447\u0430\u0441\u0430\u043C \u0436\u0430\u0440\u0430 \u0441\u043F\u0430\u0434\u0430\u0435\u0442","\u041E\u0442\u043A\u0440\u044B\u0432\u0430\u044E\u0442\u0441\u044F \u043B\u0430\u0432\u043A\u0438 \u0438 \u0441\u0442\u0430\u0432\u043D\u0438","\u0414\u043E\u043C\u0430 \u043D\u0430\u043F\u043E\u043C\u0438\u043D\u0430\u044E\u0442 \u0414\u044E\u043C\u0430 \u043F\u0447\u0435\u043B\u0438\u043D\u044B\u0435 \u0443\u043B\u044C\u0438"],moon:["\u0422\u0430\u0440\u0430\u043D\u0442\u0430\u0441 \u0443\u0436\u0435 \u043D\u0430 \u0431\u043E\u0440\u0442\u0443","\u0413\u0440\u0435\u0431\u0446\u044B \u0432\u044B\u0432\u043E\u0434\u044F\u0442 \u0441\u0443\u0434\u043D\u043E \u043D\u0430 \u0412\u043E\u043B\u0433\u0443","\u0412 \u043B\u0443\u043D\u043D\u043E\u043C \u0441\u0432\u0435\u0442\u0435 \u0432\u043E\u0434\u0430 \u043F\u043E\u0445\u043E\u0436\u0430 \u043D\u0430 \u0441\u0435\u0440\u0435\u0431\u0440\u043E"],photo:["\u0412 \u043E\u0431\u044A\u0435\u043A\u0442\u0438\u0432\u0435 \u041F\u043B\u0430\u0446-\u043F\u0430\u0440\u0430\u0434\u043D\u0430\u044F \u043F\u043B\u043E\u0449\u0430\u0434\u044C","\u0421\u043B\u0435\u0432\u0430 \u0437\u0430 \u0434\u0435\u0440\u0435\u0432\u044C\u044F\u043C\u0438 \u0432\u0438\u0434\u0435\u043D \u0434\u043B\u0438\u043D\u043D\u044B\u0439 \u0444\u0430\u0441\u0430\u0434","\u041D\u0430 \u0432\u0442\u043E\u0440\u043E\u043C \u044D\u0442\u0430\u0436\u0435 \u2014 \u043E\u0431\u0449\u0435\u0441\u0442\u0432\u0435\u043D\u043D\u0430\u044F \u0431\u0438\u0431\u043B\u0438\u043E\u0442\u0435\u043A\u0430"],pier:["\u041F\u0430\u0441\u0441\u0430\u0436\u0438\u0440\u044B \u0441\u043E\u0431\u0438\u0440\u0430\u044E\u0442\u0441\u044F \u043D\u0430 \u043F\u0440\u0438\u0441\u0442\u0430\u043D\u0438","\u041F\u0430\u0440\u043E\u0445\u043E\u0434 \u043F\u043E\u0434\u0445\u043E\u0434\u0438\u0442 \u043A \u0431\u0435\u0440\u0435\u0433\u0443","\u041D\u043E\u0441\u0438\u043B\u044C\u0449\u0438\u043A\u0438 \u0441\u043F\u0435\u0448\u0430\u0442 \u0441 \u0431\u0430\u0433\u0430\u0436\u043E\u043C"],kutum1894:["\u0420\u044B\u0431\u0430\u0446\u043A\u0438\u0435 \u0441\u0443\u0434\u0430 \u0443 \u0431\u0435\u0440\u0435\u0433\u0430 \u041A\u0443\u0442\u0443\u043C\u0430","\u041B\u043E\u0434\u043E\u0447\u043D\u0438\u043A \u0432\u044B\u0445\u043E\u0434\u0438\u0442 \u043D\u0430 \u0441\u0435\u0440\u0435\u0434\u0438\u043D\u0443 \u0440\u0435\u043A\u0438","\u0417\u0430 \u043C\u0430\u0447\u0442\u0430\u043C\u0438 \u0432\u0438\u0434\u043D\u044B \u0433\u043E\u0440\u043E\u0434\u0441\u043A\u0438\u0435 \u043A\u0440\u044B\u0448\u0438"],nik:["\u041D\u0438\u043A\u043E\u043B\u044C\u0441\u043A\u0430\u044F \u0432\u044B\u0445\u043E\u0434\u0438\u0442 \u043D\u0430 \u042D\u0441\u043F\u043B\u0430\u043D\u0430\u0434\u043D\u0443\u044E","\u041D\u0430 \u043F\u0435\u0440\u0435\u043A\u0440\u0451\u0441\u0442\u043A\u0435 \u0440\u0430\u0441\u0445\u043E\u0434\u044F\u0442\u0441\u044F \u044D\u043A\u0438\u043F\u0430\u0436\u0438","\u041F\u043E\u0434 \u043E\u043A\u043D\u0430\u043C\u0438 \u0432\u0442\u043E\u0440\u043E\u0433\u043E \u044D\u0442\u0430\u0436\u0430 \u0442\u044F\u043D\u0443\u0442\u0441\u044F \u043B\u0430\u0432\u043A\u0438"],tram:["\u041D\u0430 \u0421\u043E\u0431\u043E\u0440\u043D\u043E\u0439 \u0436\u0434\u0443\u0442 \u044D\u043B\u0435\u043A\u0442\u0440\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u0432\u0430\u0433\u043E\u043D","\u0422\u0440\u0430\u043C\u0432\u0430\u0439 \u043E\u0441\u0442\u0430\u043D\u0430\u0432\u043B\u0438\u0432\u0430\u0435\u0442\u0441\u044F \u0443 \u043A\u0440\u0435\u043C\u043B\u044F","\u0412 \u043F\u0435\u0440\u0432\u044B\u0439 \u0433\u043E\u0434 \u043D\u0430 \u043B\u0438\u043D\u0438\u0438 \u0432\u044B\u0448\u043B\u043E \u043F\u044F\u0442\u043D\u0430\u0434\u0446\u0430\u0442\u044C \u0432\u0430\u0433\u043E\u043D\u043E\u0432"],clock:["\u041F\u0440\u0435\u0447\u0438\u0441\u0442\u0435\u043D\u0441\u043A\u0438\u0435 \u0432\u043E\u0440\u043E\u0442\u0430 \u0432 \u043D\u0430\u0447\u0430\u043B\u0435 XX \u0432\u0435\u043A\u0430","\u0413\u043E\u0440\u043E\u0436\u0430\u043D\u0435 \u0441\u0432\u0435\u0440\u044F\u044E\u0442 \u0432\u0440\u0435\u043C\u044F \u043F\u043E \u043D\u043E\u0432\u044B\u043C \u0447\u0430\u0441\u0430\u043C","\u0427\u0430\u0441\u044B \u0438\u0437\u0433\u043E\u0442\u043E\u0432\u0438\u043B\u0430 \u0444\u0430\u0431\u0440\u0438\u043A\u0430 \u0424. \u0412\u0438\u043D\u0442\u0435\u0440\u0430"],nansen:["\u0418\u044E\u043B\u044C 1925 \u0433\u043E\u0434\u0430. \u0423\u043B\u0438\u0446\u0430 \u0443 \u043A\u0440\u0435\u043C\u043B\u044F","\u0417\u0430 \u0441\u0442\u0435\u043D\u0430\u043C\u0438 \u0434\u043E\u043C\u043E\u0432 \u0432\u0438\u0434\u043D\u0430 \u043A\u043E\u043B\u043E\u043A\u043E\u043B\u044C\u043D\u044F","\u0423 \u0432\u043E\u0440\u043E\u0442 \u0435\u0449\u0451 \u043B\u0435\u0436\u0430\u0442 \u043E\u0431\u043B\u043E\u043C\u043A\u0438 \u043A\u043B\u0430\u0434\u043A\u0438"],advert:["\u0412 \u0441\u043F\u0440\u0430\u0432\u043E\u0447\u043D\u0438\u043A\u0435 \u0438\u0449\u0443\u0442 \u0437\u043D\u0430\u043A\u043E\u043C\u044B\u0439 \u0430\u0434\u0440\u0435\u0441","\u0423\u043B\u0438\u0446\u0430 \u0420\u043E\u0437\u044B \u041B\u044E\u043A\u0441\u0435\u043C\u0431\u0443\u0440\u0433, 11/8","\u0414\u043E \u043F\u0435\u0440\u0435\u0438\u043C\u0435\u043D\u043E\u0432\u0430\u043D\u0438\u044F \u0443\u043B\u0438\u0446\u0430 \u043D\u0430\u0437\u044B\u0432\u0430\u043B\u0430\u0441\u044C \u041D\u0438\u043A\u043E\u043B\u044C\u0441\u043A\u043E\u0439"],bridge:["\u0411\u0435\u0440\u0435\u0433 \u041A\u0443\u0442\u0443\u043C\u0430 \u0432 1925 \u0433\u043E\u0434\u0443","\u041B\u043E\u0434\u043A\u0430 \u043F\u0440\u043E\u0445\u043E\u0434\u0438\u0442 \u043F\u043E\u0434 \u0430\u0440\u043A\u043E\u0439","\u0417\u0430 \u043C\u043E\u0441\u0442\u043E\u043C \u0440\u0435\u043A\u0430 \u0443\u0445\u043E\u0434\u0438\u0442 \u0432\u0434\u043E\u043B\u044C \u0434\u043E\u043C\u043E\u0432"],film:["\u0421\u044A\u0451\u043C\u043E\u0447\u043D\u0430\u044F \u0433\u0440\u0443\u043F\u043F\u0430 \u043D\u0430 \u0443\u043B\u0438\u0446\u0435 \u0420\u043E\u0437\u044B \u041B\u044E\u043A\u0441\u0435\u043C\u0431\u0443\u0440\u0433","\u0423\u0433\u043B\u043E\u0432\u043E\u0439 \u0434\u043E\u043C \u043F\u043E\u043F\u0430\u0434\u0430\u0435\u0442 \u0432 \u043A\u0430\u0434\u0440","\u0412 1975 \u0433\u043E\u0434\u0443 \u043A\u043E\u043C\u0435\u0434\u0438\u044F \u0432\u044B\u0445\u043E\u0434\u0438\u0442 \u043D\u0430 \u044D\u043A\u0440\u0430\u043D"],lapshin:["\u0410\u0441\u0442\u0440\u0430\u0445\u0430\u043D\u044C \u043D\u0430 \u0441\u044A\u0451\u043C\u043A\u0430\u0445 \xAB\u041C\u043E\u0435\u0433\u043E \u0434\u0440\u0443\u0433\u0430 \u0418\u0432\u0430\u043D\u0430 \u041B\u0430\u043F\u0448\u0438\u043D\u0430\xBB","\u0414\u043B\u044F \u043A\u0430\u043C\u0435\u0440\u044B \u0443\u043B\u0438\u0446\u0430 \u0432\u043E\u0437\u0432\u0440\u0430\u0449\u0430\u0435\u0442\u0441\u044F \u0432 1930-\u0435","\u0412 \u043A\u0438\u043D\u043E \u044D\u0442\u043E\u0442 \u0433\u043E\u0440\u043E\u0434 \u043D\u0430\u0437\u043E\u0432\u0443\u0442 \u0423\u043D\u0447\u0430\u043D\u0441\u043A\u043E\u043C"],opera:["\u0412\u0435\u0447\u0435\u0440 27 \u043E\u043A\u0442\u044F\u0431\u0440\u044F 2011 \u0433\u043E\u0434\u0430","\u041F\u0443\u0431\u043B\u0438\u043A\u0430 \u043F\u043E\u0434\u043D\u0438\u043C\u0430\u0435\u0442\u0441\u044F \u043A\u043E \u0432\u0445\u043E\u0434\u0443","\u0412 \u043D\u043E\u0432\u043E\u043C \u0437\u0434\u0430\u043D\u0438\u0438 \u0442\u0435\u0430\u0442\u0440\u0430 \u0434\u0430\u044E\u0442 \u043F\u0435\u0440\u0432\u044B\u0439 \u043A\u043E\u043D\u0446\u0435\u0440\u0442"]},a_=["salute","trade","river","moon","canal","pier","kutum1894","bridge"],ep=13938046;function Oc(n,e,t,i,r){for(let a of je)for(let s=-i/2;s<=i/2+.1;s+=i/3)n.box(e+s,r/2,t+a*.65,.12,r,.135,_t),s<i/2-.2&&n.rod([e+s,.1,t+a*.65],[e+s+i/3,r-.45,t+a*.65],.107,_t);for(let a=1.96;a<r;a+=2)n.box(e,a,t,i+.56,.12,1.51,_t)}function s_(n,e,t,i){let r=.24+(t-1.6)*bt(1,12,i);n.box(e-.82,t+.34,-2,3.8,.198,.23,_t),n.part("ring",e,t,-2,.67,.67,.76,st),n.box(e,r,-2,1.02,.16,.86,Lt);for(let a=0;a<3;a++)for(let s=-1;s<=1;s++)n.box(e+s*.286,r+.15+a*.142,-2,.27,.132,.634,a%2?10898478:12872513);for(let a of je)n.rod([e+a*.46,r,-2],[e,r+.81,-2],.042,st);n.rod([e,r+.81,-2],[e,t,-2],.052,Lt),n.rod([e-.28,t,-2],[e-1.19,.47,-1.7],.047,Lt)}function jh(n,e,t,i,r){n.rod([e,t,i],[e,t+.77,i],.086,Lt),n.part("w",e,t+.69,i,.23,.195,.23,st),n.part("lit",e,t+.89,i,.144,.33+.076*Ke(r*16),.171,16750632,Ke(r*12)*.15),n.part("lit",e,t+.832,i+.052,.1,.152,.106,16777143);for(let a=0;a<5;a++){let s=Xn(r*1.28+a*.21,1);n.part("lit",e+.27*s*Ke(a+r*2),t+.908+s,i,.026,.057*(1-s),.025,16764271)}}function o_(n,e,t){for(let[i,r,a]of[[-1.18,-1.58,0],[4.12,-1.61,2.4],[-5.7,-1.65,4.6]]){let o=(1-bt(.4+a,6+a,e))*1.01,f=Math.sin(o),l=Math.cos(o),c=7.65;n.push(i,0,r,0,1,-o,-.287);for(let u of je)n.box(u*.421,c*.5,0,.098,c,.129,12679746);for(let u=.22;u<c;u+=.38)n.box(0,u,0,.87,.084,.093,13739629);n.pop(),t(12,i+1.35*f-.5,.04,r+.25,1.05,"work");for(let u=0;u<2;u++){let d=Math.min(6.36,Math.max(0,(e-6.1-a-u*3.8)*.884)),p=bt(13.35+a+u*3.8,14.56+a+u*3.8,e);t(9+u*2,i+.08+u*.75*(1-bt(2+a,6+a,e)),d,r+.36-d*.298-p*1.57+(d?0:u*.8),Ne/2,d===0||p>.06?"":"climb",d===0?null:d*1.58)}t(3,i-.58,6.35,-4.75,-1.08,e>11?"wave":"work"),t(6,i+1.14,6.35,-5.17,-1.84,"guard"),jh(n,i+1.63,7.13,-4.49,e+i)}for(let i=0;i<7;i++){let r=-6.93+i*2.186,a=2.19+.44*Ke(i);t(20+i,r,0,a,1.61,i%2?"wave":"guard"),i%3===0&&jh(n,r-.42,1.12,a-.44,e+i)}}function Ss(n,e,t,i,r,a=!0,s=!1,o=0){n.push(e,-.426+.049*Ke(r),t,o,i,.008*St(r),.023*Ke(r));let f=s?2441803:6306087;n.part("r",0,.198,0,6.1,.676,1.847,f),n.box(0,.499,0,6,.086,1.71,12354641);for(let l of je){n.box(0,.536,l*.93,6.09,.257,.122,f),n.box(0,.693,l*.93,6.102,.068,.134,s?dt:15246420),n.part("t",l*3.08,.41,0,1.859,.677,1.894,f,l*.144);for(let c of je)n.rod([l*3,.68,c*.936],[l*4,.874,0],.103,Dl)}if(a){n.part("t",-.35,3.663,0,.121,6.321,.122,_t);for(let l of je)n.rod([-.35,6.71,0],[l*3.37,.77,0],.024,Lt);n.rod([-2.29,5.367,0],[1.68,5.75,0],.089,Lt);for(let l=0;l<10;l++){let c=(l+.5)/10;n.box(-.281,5.45-3.68*c,.083+.328*Ke(Ne*c),3.7-.58*c,.397,.069,l%3?Bt:dt,.093)}n.box(.134,6.648,0,1,.367,.056,da,.018,.154*Ke(r))}if(s){for(let l of[1.124,2.029]){n.box(-.12,l,0,5.723,.86,1.557,dt);for(let c=-6;c<=6;c++)n.box(c*.405-.13,l,0,.246,.457,1.594,ds);n.box(0,l+.406,0,6.07,.103,2.242,Bt);for(let c of je){for(let u=-7;u<=7;u++)n.box(u*.401,l,c*1.02,.044,.85,.047,_t);n.box(0,l-.089,c*1.024,5.81,.056,.053,_t)}}n.part("c",-.66,3.29,0,.513,1.673,.514,st),n.part("c",-.66,3.853,0,.53,.242,.53,da),n.box(1.462,2.838,0,1.416,.689,1.142,dt),n.box(1.46,2.916,0,1.51,.261,1.215,ds),n.box(1.462,3.21,0,1.658,.105,1.38,Cr);for(let l of je){n.part("c",-.6,.668,l*1.168,1.69,.294,1.69,dt,0,0,Ne/2);for(let c=-4;c<=4;c++)n.box(-.6,.668,l*1.333,.05,1.388,.054,da,c*.332)}}n.pop()}function l_(n,e,t,i,r){Ph(n),n.box(0,-.988,-21,360,1.04,164,e==="moon"?3627385:4359052),n.box(0,-.42,14,140,.809,20,ep);let a=e==="bridge"||e==="kutum1894"||e==="canal",s=a?-27:-49;if(n.box(0,-.867,s-12,175,2.076,27,11442534),e==="bridge")for(let o of je){n.box(o*22,.199,-11,21,2.06,5.49,10191211);for(let f=0;f<18;f++){let l=f*.68,c=o*(l+.34),u=1.376+1.32*(1-(l/12)**2);n.box(c,u-.313,-11,.764,.724+l*.021,4.55,13742467,0,0),n.box(c,u+.51,-8.84,.054,1.04,.061,st),n.box(c,u+1,-8.84,.746,.077,.071,st,-o*.0187*l)}}else e==="canal"&&Ih(n,-4,-16);if(e==="river")for(let o=0;o<18;o++)hs(n,o*4-37,s,4+qe(o)*4,!0);else if(t>=1817){for(let o=-6;o<=6;o++)Ft(n,o*12,s,0,5,o%3===0?"low":"plain",o+7);if(e==="moon"||e==="pier")r("church",-17,s-18,.33),r("bell",-7,s-15,.34);else for(let o=-4;o<=4;o++)hs(n,o*7,s-6,7+qe(o)*3)}else(t===1793||t===1669)&&(n.push(0,0,s,0,2),Fl(n),n.pop());if(e==="pier"&&(Ul(n,-4,1),Ul(n,5,1),i("\u0417 \u0415 \u0412 \u0415 \u041A \u0415",-4,2.3,1.17,2.36,.45)),e==="trade"&&ps(n,5.9,1.841),e!=="river"&&e!=="moon")for(let o=0;o<7;o++)bc(n,o*.808-6.2,1.407+o%2*.69,0,.87+qe(o)*.27,o%3===0);if(e==="river"||e==="canal"||e==="bridge")for(let o=0;o<90;o++){let f=qe(o)*4-8,l=-1.118-qe(o*5)*3;n.rod([f,-.48,l],[f+.26*qe(o*7),.472+qe(o),l],.029,8225851)}}function f_(n,e,t,i,r){let a=e==="bridge"||e==="kutum1894"||e==="canal",s=e==="moon";for(let o=0;o<320;o++){let f=-.12-qe(o*4.53)*(a?25:44),l=qe(o)*66-33,c=s?Math.abs(l-3)<1.9+qe(o+6)*3:qe(o)>.73;n.part(s&&c?"lit":"b",l+.2*St(o+i),-.427+.033*Ke(i*2+o),f,.12+qe(o+7)*2,.025,.077,s?c?11393004:5007746:c?16376227:8107451)}for(let o=0;o<(e==="kutum1894"?11:3);o++){let f=o*7-(e==="kutum1894"?33:11);Ss(n,f,(a?-21:-34)+qe(o)*2,.95+qe(o+5)*.51,i+o,!0,!1,o%2?-.68:.45)}if(e==="salute"){let o=-4+4.4*bt(-3,6,i);Ss(n,o,-16,2.38,i,!0);for(let f=0;f<6;f++){let l=o-5+f*2;n.part("c",l,.413,-13.647,.39,1,.39,st,0,0,Ne/2);let c=i-5-f*.517;if(c>=0&&c<6)for(let u=0;u<7;u++){let d=(.465+Math.sqrt(c)*.508)*(1-bt(3.2,6,c)),p=c<.182?16758863:u%2?14537926:15329759;n.part("l",l+Ke(u)*d+c*.44,.65+St(u)*d+c*.72,-13.126+c*.77,1.3*d,d,1.35*d,p)}}for(let f=0;f<23;f++)r(f,-9+f*.798,0,1.06+qe(f)*1.95,1.422+qe(f)*.41,f%3===0&&i>4?"wave":"")}else if(e==="pier"){let o=bt(-4,13,i),f=-19+21*o,l=-11+6.6*o;Ss(n,f,l,2.58,i,!1,!0);for(let c=0;c<15;c++){let u=Xn(i*.169+c*.071,1),d=.531+u;n.part("l",f-1.752-6*u,10+u*6,l,d,d,d,9734779)}r(13,2,0,1.218,1.75,"wave"),r(8,3,0,1.452,1.7),r(12,9-i*.95,0,2.6,Ne,"carry",i*.95)}else if(e==="trade")Ss(n,-2,-2.36,1.291,i,!1),r(9,-2,.218,-2.36,-1.69,"work"),r(2,1.55,0,1.47,-.351,"trade"),r(12,2.69,0,1.804,2.94,"trade"),r(6,-1.63+9*bt(1,13,i),0,3.187,0,"carry",i>1&&i<13?i:null);else{let o=bt(-5,23,i),f=e==="bridge"?-.6:-6+11*o,l=e==="bridge"?-22+20*o:s?-4-8*o:-5.32,c=e==="bridge"?-1.534:s?.46:-.062;n.push(f,0,l,c),Ss(n,0,0,s?1.249:.88,i,!1);let u=s?.228:.049;s&&(n.push(-.81,u,0,0,.787),Ii(n,8,t,i,null,!1,!1),n.pop()),r(2,s?3.14:0,u,0,Ne,"row");for(let d of je){let p=s?2.74:-.32,x=[p+1.01*Ke(i*2.7),-.349-.251*St(i*2.7),d*2.184];n.rod([p,1.236+u,d*.13],x,.083,_t),n.egg(...x,.254,.138,.755,Lt)}n.pop(),e==="canal"?(r(9,1,0,1.41,1.16,"work"),r(11,-1,0,1.19,.114,"carry"),Oc(n,6,.962,4.2,2.38)):e==="bridge"?r(3,i-9,2.76-((i-9)/12)**2*1.29,-10,0,"",i):s||(r(10,3.37,0,1.447,1.8,"wave"),r(3,-2.721,0,1.26,.981,"trade"))}}function c_(n){n.box(0,2.822,-5.43,18,6,.26,11103560),n.box(0,5.78,1,18,.24,16,8798509);for(let e of je){n.box(e*6.8,2.72,0,.32,6,12,8930353),n.egg(e*3.86,5.78,-1.58,9,2.63,1.92,9185572);for(let t=0;t<11;t++)n.part("c",e*(4.82+t*.16),3,-4.41,.331,6,.41,t%2?11484199:8987931);for(let t=0;t<12;t++)n.box(e*(2.1+t*.267),.512,1.543,.068,1.03,.076,Lt);for(let t of[.123,.938])n.box(e*3.59,t,1.541,3.166,.072,.126,_t);for(let t of[.74,3.53,4.624])n.box(0,t,-5.26,14,.126,.07,Li)}n.box(.31,.041,-1.95,4.439,.048,6.99,10895911);for(let e of[3.786,4.084])for(let t of je)n.box(.31+t*e/2,.081,-1.95,.069,.023,6.984,Li);n.push(.81,0,-3.126),n.box(0,.554,0,2.61,1.108,1.581,7879719),n.box(0,1.152,0,2.881,.133,1.796,Li);for(let e of je)for(let t of je)n.part("c",e*1.19,2.312,t*.668,.112,2.316,.11,Li);n.box(0,3.491,0,2.843,.187,1.771,da);for(let e=0;e<9;e++)n.part("p",(e-4)*.322,3.23,.814,.327,.342,.308,Li,Ne);for(let e=0;e<3;e++)n.part("w",0,1.393+e*.237,0,.962-e*.217,.221,.886-e*.21,Li);n.pop()}function tp(n,e,t,i){n.push(e,0,t);for(let r=0;r<3;r++)n.rod([0,1.33,0],[St(r*us/3)*.614,0,Ke(r*us/3)*.614],.051,i?st:_t);if(n.box(0,1.551,0,.533,.43,.733,i?st:_t),n.part("c",0,1.592,-.484,.269,.374,.269,st,0,0,Ne/2),i){for(let r of je)n.part("c",0,1.984,r*.213,.47,.26,.47,st,Ne/2),n.part("c",0,1.984,r*.213,.364,.27,.364,ds,Ne/2);n.rod([.16,1.61,.12],[.36,1.191,.823],.055,st)}else n.part("t",0,1.456,.482,.838,.644,.578,st);n.pop()}function u_(n,e,t,i){let r=e==="opera";if(r){Ft(n,0,-9,0,19,"arcade",4,1.36);for(let a of je){n.part("c",a*10.91,7,-9,5.46,14,5.46,Bt),n.part("p",a*10.91,16,-9,6.43,5.13,6.43,Cr);for(let s of[1,6,11,14])n.part("c",a*10.91,s,-9,5.82,.33,5.81,dt);n.box(a*3,9,-7.41,6.88,.372,.398,Bt,-a*.46)}for(let a=-3;a<=3;a++)n.part("lit",a*3.09,1.879,-8.589,1.869,3.21,.114,16767371);n.box(0,.014,-3.899,5.89,.038,9,10231841),t("\u0422\u0415\u0410\u0422\u0420 \u041E\u041F\u0415\u0420\u042B \u0418 \u0411\u0410\u041B\u0415\u0422\u0410",0,5.248,-8.31,9.419,1.02)}else if(e==="tram"){n.push(3.91,0,-4,0,.875),Fl(n),n.pop(),i("church",-5,-23,.291);for(let a of je)n.box(0,.028,-1.7+a*.774,95,.044,.08,st),n.box(a*6,2.624,-4.71,.126,5.287,.127,st),n.box(a*6,5.247,-2.8,.086,.117,4.66,st);n.box(0,5.2,-1.7,99,.036,.034,st)}else if(e==="clock"||e==="nansen"){i("bell",0,-32,.388),i("church",-9.77,-37,.317),n.box(0,1.72,-33,87,3.4,1,Bt);for(let a=-30;a<30;a++)n.box(a,3.61,-33,.524,.489,1,dt);for(let a of je){for(let s=0;s<3;s++)Ft(n,a*8.371,-3-s*10,-a*Ne/2,5,s%2?"plain":"shop",s+1);if(e==="nansen")for(let s=0;s<57;s++)n.part("l",a*(4.1+qe(s)*4),qe(s+3)*.391,-10+qe(s+10)*11,.67,.67,.61,s%2?Dl:Bt,s)}}else{Ft(n,-11.92,-6,.004,7,e==="lapshin"?"plain":"corner",e==="lapshin"?5:0),Ft(n,11.541,-6,0,7,"shop",4),Ft(n,-4,-14,Ne/2,7,"plain",2),Ft(n,3.63,-15,-Ne/2,8,"shop",2),Ft(n,0,-31,0,13,"plain",5);for(let a of je)Ft(n,a*25,-6,0,5,"shop",3);(e==="nik"||e==="advert")&&t(e==="nik"?"\u041D\u0418\u041A\u041E\u041B\u042C\u0421\u041A\u0410\u042F":"\u0443\u043B. \u0420\u041E\u0417\u042B \u041B\u042E\u041A\u0421\u0415\u041C\u0411\u0423\u0420\u0413",5.51,3.19,-5.67,3.413,.51),e==="advert"&&ps(n,7.877,-3.625,Cr),(e==="film"||e==="lapshin")&&tp(n,-1.129,1.466,!0)}for(let a of je)e!=="tram"&&hs(n,a*(r?11:7.23),e==="nansen"?-13:-3.24,5.69),Ul(n,a*5.58,e==="nansen"?-4.87:.766)}function d_(n,e,t,i){i(6,-1.242,0,2.32,1.451,"film"),i(7,-2.366,0,1.828,.72,t>3?"wave":"");let r=bt(4,9,t)*7;if(i(14,.548+r,0,.247,r?-.157:-1.355,r?"carry":"film",r||null),r<.3){n.push(.586+r,1.266,.703,-.281),n.box(0,0,0,.587,.398,.064,st),n.box(0,.044,.039,.517,.028,.019,dt),n.push(-.291,.209,0,0,1,.74*(1-bt(2.4,2.76,t)));for(let s=0;s<8;s++)n.box(.038+.075*s,0,0,.077,.076,.067,s%2?st:dt);n.pop(),n.pop()}let a=bt(4,16,t)*24;n.push((e==="film"?-1:1)*(11-a),0,-2.85,e==="film"?0:Ne),e==="film"?Ii(n,3,1925,t,a||null,!1):Pl(n,3,1935,a),n.pop(),i(10,-10+1.008*t,0,-4.745,0,"",t)}function np(n,{id:e,y:t}){let i=["razin","moon","opera"].includes(e),r=e==="india",a=a_.includes(e),s=e==="square"||e==="photo",o=new ii,f=new kt(42,1,.083,270),l=new fi(o,!0),c=new fi(o,!0),u=[],d=[],p=new Ti(i?10795775:15332095,i?9661042:15844769,i?1.18:1.55),x=new Ai(i?9811455:16769460,i?1.09:2.41);x.position.set(-18,26,16),x.castShadow=!0,x.shadow.mapSize.set(1024,1024),Object.assign(x.shadow.camera,{left:-15,right:15,top:15,bottom:-15,near:.4,far:87}),x.shadow.camera.updateProjectionMatrix(),x.shadow.normalBias=.021,x.shadow.bias=-34e-5,o.add(p,x);let g=i?1913429:10144477,m=i?3490662:16309168;o.background=new Ve(g),o.fog=new ka(m,18,98);let h=new Ct(new ri(160,28,21),new Yt({side:Vt,depthWrite:!1,uniforms:{high:{value:new Ve(i?1056321:3771076)},low:{value:new Ve(m)}},vertexShader:"varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 v;uniform vec3 high,low;void main(){float h=normalize(v).y;gl_FragColor=vec4(mix(low,high,pow(smoothstep(-.05,.51,h),.55)),1.);
#include <colorspace_fragment>
}`}));o.add(h);function S(T,I,_,v){let E=Kh(T,t);E.scale.setScalar(v),E.position.set(I,0,_),E.rotation.y=-Ne/2,d.push(E),o.add(E)}let b=(...T)=>u.push(Ch(o,...T)),y=l,R;if(i){y.part("orb",13,15,-58,4.585,4.585,4.585,dt);for(let T=0;T<122;T++)y.part("lit",qe(T)*96-48,qe(T+6)*29+6,-62,.089,.092,.09,Bt)}if(i&&e!=="moon"||r)for(let T of je)R=new Ka(16748846,27,15,1.39),R.position.set(T*3.54,3.073,e==="razin"?-.178:0),o.add(R);if(!a&&!r){y.box(0,-.441,0,180,.871,160,t>=1970&&e!=="lapshin"?11379085:ep);for(let T=0;T<280;T++)y.part("s",qe(T)*35-18,.002,qe(T+75)*24-17,.042+qe(T+12)*.294,.04,.067,7820098)}if(a)l_(y,e,t,b,S);else if(r)c_(y);else if(e==="wood"||e==="stone"||e==="razin"){Fl(y,e==="wood"),e==="stone"&&Oc(y,-3.41,-2.74,5.625,6.53);for(let T=0;T<5;T++)if(e==="wood")y.part("c",-4.25,.182+(T>2?.314:0),1.01+T%3*.361,.392,4.27,.392,_t,Ne/2);else if(e==="stone")for(let I=0;I<4;I++)y.box(3.1+T*.429,.126+.214*I,-1.47,.412,.197,1.124,I%2?10896681:12874572)}else if(e==="domes"){S("church",.55,-18,.32),Oc(y,-4.73,-10,5.09,8.243),y.box(0,1.938,-23,76,3.88,1.93,Bt);for(let T=0;T<10;T++)bc(y,3.02+T*.844,-2+T%3)}else s?(wc(y,e==="photo",!0),e==="photo"&&tp(y,-2.8,-.81,!1),S("church",14,-28,.352)):e==="bees"?(Rh(y),ps(y,3.54,-4.421),ps(y,-6.76,-4.57,Cr),b("\u041B \u0410 \u0412 \u041A \u0410",-3,3.13,-7.622,2.52,.46)):u_(y,e,b,S);y.end();function C(T,I,_){c.reset();let v=(k,B,te,oe,ee,ye="",K=null,le=1)=>{c.push(B,te,oe,ee,le),Er(c,k,t,T,K,ye),c.pop()},E=0,P=1.94,O=-1,F=10.4,G=2.57,V=.211;if(a)f_(c,e,t,T,v),E=0,O=-3.471,F=13.12,G=3.186,P=1.631,e==="salute"&&(G=4.026,P=3.58,F=16),e==="pier"&&(P=3.251,G=4.2,F=15.04),e==="moon"&&(G=2.151,O=-6.22,P=1.51,V=-.047),(e==="bridge"||e==="kutum1894"||e==="river")&&(O=-5.813,P=1.55,G=5.019,F=15);else if(e==="razin")o_(c,T,v),P=3.443+bt(4,17,T)*1.48,O=-2,G=1.784+3.33*bt(3,18,T),F=15.17,V=-.32;else if(e==="wood"){let k=bt(1,13,T)*Ne/2;c.push(-1.11,0,-1.41,0,1,k),c.part("c",2.24,0,0,.323,4.48,.324,11828297,Ne/2),c.part("p",4.72,0,0,.326,.56,.326,13935720,-Ne/2),c.pop();for(let B=0;B<2;B++)v(B*3,-1.32+(1.042+B*.837)*St(k),0,-.943-B*.871,B?-1.42:1.54,k>1?"wave":"work");v(5,-4,0,.262,-1.298,"work"),P=2.166,F=9.818,G=1.518}else if(e==="stone"||e==="domes")e==="stone"?(s_(c,.94,6.71,T),v(8,-.516,0,-1.686,.221,"work"),v(3,-1.124,4.03,-2.051,-.32,"trade"),v(6,-2.55,2.021,-2.478,1.57,"work"),P=2.817+bt(1,13,T)*1.051,F=11.77,G=2.561):(v(9,-3.434,4.031,-9.613,1.7,"work"),v(4,-2,0,.256,.873,"wave"),v(3,-3,0,.614,.161),P=2.873+2.31*bt(1,14,T),F=14.75,G=1.14,V=-.316),v(11,7-1.024*T,0,1.51,Ne,"carry",1.024*T);else if(r){for(let k of je)for(let B=0;B<10;B++)v(B*3+3,k*(2.727+B%2*.82),0,-3.723+Math.floor(B/2)*.999,(k>0?Ne:0)+.16*Ke(B),T>9?"bow":"trade");v(14,-.393,0,-1.731,.641,"trade");for(let k=0;k<5;k++)c.part("c",k*.418,1.369,-2.584,.091,.337,.09,dt),T>k*1.139&&c.part("lit",k*.418,1.607,-2.584,.068,.168+.059*St(T*12+k),.067,16766808);R.intensity=15+bt(1,6,T)*25+Ke(T*12),V=-.161,P=1.736,F=7.956,G=2.024}else if(s){let k=e==="photo";G=k?5.07:4.29,P=3.013,O=-5.74,F=k?14.21:16.98,V=k?-.12:.34,c.push(T*1.729-15,0,-6.257),Ii(c,8,t,T,T*1.729,!1),c.pop(),k&&v(3,-2.944,0,.162,1.44,"film"),v(5,2.13,0,-.982,.352,"trade"),v(10,3.37,0,-.737,Ne,"trade")}else if(e==="bees"){for(let k=0;k<4;k++)c.push(5.446+k*3.944-T*1.177,0,-1.38,Ne),ji(c,4+k,"camel",T,T*1.177),c.pop();for(let k of je){let B=k===1?3.57:-6.63;v(3,B,0,-5.51,-1.23,"trade"),v(7,B+1,0,-3.217,1.68,"trade")}for(let k=0;k<4;k++){let B=1-bt(k*.56,5+k*.66,T);B>.015&&c.box(-8.57+k*2.27,2.768-1.348*B,-7.618,1.79,2.685*B,.103,_t)}v(16,-4.362,3.986,-7.347,-1.44,"wave"),v(2,2.181,0,1.434,Ne,"trade"),P=2.23,F=11.66}else if(e==="tram"){let k=-12+11.15*bt(-2,7,T)+16*bt(11,20,T);c.push(k,0,-1.7),Il(c,t,k),c.pop(),v(1,3.026,0,1.348-.64*bt(6,10,T),2.262,"wave"),v(5,4.093,0,1.83,2.163,"trade"),v(3,-2.814,0,1.567,1.45),G=1.713,F=11.523,P=1.95,V=.517}else if(e==="film"||e==="lapshin")d_(c,e,T,v),V=.473,F=8.23,G=2.041,P=1.564,O=.198;else if(e==="opera"){for(let k=0;k<23;k++)v(k,qe(k)*5-2.5,0,8-Xn(k*2.282+T*.876,16),Ne/2,"",T*.876);P=3.149,G=2.317,F=12.4}else if(e==="clock"||e==="nansen"){let k=e==="clock";P=k?3.63+3.426*bt(2,13,T):3.972,F=k?12.243:11.807,G=1.987,O=-2,V=-.019,v(7,-2.457,0,-1.016,1.25,"wave"),v(6,-1.45,0,-.51,1.63),k?(c.push(3.09,0,10-1.833*T,1.57),Ii(c,8,t,T,T*1.833,!1),c.pop()):v(8,.162,0,3.89-1.23*T,1.606,"carry",1.23*T)}else e==="advert"?(v(14,3.69,0,-2.446,-2.141,"trade"),v(4,2.57,0,-1.4,.613,"trade"),c.box(3.2,1.346,-2.16,.41,.534,.029,Bt,0,-.476,-.532),E=3.197,O=-1.52,F=7.451,G=1.936):(c.push(-12+T*1.922,0,-1.475),Ii(c,3,t,T,T*1.922,!1),c.pop(),c.push(12-T*1.732,0,-4.047,Ne),Ii(c,6,t,T,T*1.732,!0),c.pop(),P=3.68,G=2.794,F=14.081,O=-1.339,V=.161);if(["square","photo","bees","nik","advert","tram","nansen","clock","opera"].includes(e)){for(let k=0;k<6;k++){let B=k%2?1:-1,te=k%2?2.459:-5.33;e==="tram"&&te<0||v(10+k,(Xn(12.261*k+T*1.171,24)-12)*B,0,te,B===1?0:Ne,"",T*1.171)}c.push(7-T*1.576,0,2.236,Ne),ji(c,3,"dog",T,T*1.576),c.pop()}if(!r&&!i)for(let k=0;k<7;k++)c.push(-26+k*2.75+T*3.531,7+2.31*St(k*.823+T*.512),-14-k*.743,.16,.751),Ll(c,T+k*2.431),c.pop();c.end(),V+=_.yaw+.167*(T/18-.5),G+=_.height*F,F*=_.zoom*(1.053-.148*bt(0,18,T))*Math.max(1,1.32*I.h/I.w),f.position.set(E+Ke(V)*F,G,O+St(V)*F),f.lookAt(E,P,O),f.setViewOffset(I.w,I.h,-I.x,-I.y,innerWidth,innerHeight),n.shadowMap.needsUpdate=!0,n.render(o,f)}return{render:C,dispose(){y.dispose(),c.dispose(),x.shadow.dispose(),h.material.dispose(),h.geometry.dispose();for(let T of d)T.geometry.dispose();for(let T of u)T.material.map.dispose(),T.material.dispose(),T.geometry.dispose()}}}function ip(n,e){let t=n.getContext("2d"),i,r=1,a,s=!1;function o(){n.width=innerWidth,n.height=innerHeight}o();function f(d,p){return[innerWidth/2+(d-i.x)*r,innerHeight/2+(p-i.z)*r]}function l(d,p=!0){for(let x=0;x<d.length;x+=2)x?t.lineTo(d[x],d[x+1]):t.moveTo(d[x],d[x+1]);p&&t.closePath()}function c(d,p){t.fillStyle=p,t.beginPath(),l(d),t.fill()}function u(d){if(i=d,r=n.height/i.d,t.setTransform(1,0,0,1,0,0),t.fillStyle=s?"#354657":"#e5d7b4",t.fillRect(0,0,n.width,n.height),t.translate(n.width/2,n.height/2),t.scale(r,r),t.translate(-i.x,-i.z),a>=1817)for(let g of e.g)c(g,s?"#204342":"#aaba88");for(let[g,m]of e.w)kl(a,g,m)&&(t.fillStyle=s?"#143144":"#5e999f",t.beginPath(),m.forEach(h=>l(h)),t.fill("evenodd"));if(a<1817)for(let g of Bl)c(g,s?"#143144":"#5e999f");let p=Ol(a,e);if(a<1817)for(let[g,m]of zl(a,p))c([g-6,m-4,g+6,m-4,g+6,m+4,g-6,m+4],s?"#ac8661":"#97694a");if(ci(a)){t.beginPath(),l(wn.flatMap(([g,m])=>[g,m]),!1),t.lineWidth=7,t.strokeStyle="#81472b",t.stroke();for(let[g,m,h]of wn){let S=h?11:7;t.fillStyle=h?"#af3a1c":"#81472b",t.fillRect(g-S,m-S,S*2,S*2)}}for(let[g,m,h]of p)t.beginPath(),l(h,!1),t.lineWidth=g,t.strokeStyle=s?"#5c6872":"#fff7dd",t.stroke();let x=a>=2e3?9600:a<1700?900:a<1820?1800:a<1900?2400:4400;for(let[,g,m]of e.b)a>=1817&&g<=a&&Math.hypot(m[0],m[1])<x&&Math.abs(i.x-m[0])<n.width/r+100&&Math.abs(i.z-m[1])<i.d+100&&c(m,s?"#ae9283":"#b8825c");c([-335,209,-258,95,5,-61,222,-136,182,195,-70,208],s?"#437663":"#a4b671"),t.lineWidth=7,t.strokeStyle=a===1558?"#68422d":"#fffbe8",t.stroke(),c([130,50,175,50,175,86,130,86],"#2a756b")}return{resize:o,render:u,pos:f,setYear:d=>a=d,light:d=>s=d}}var En=[[1558,"\u041A\u0440\u0435\u043F\u043E\u0441\u0442\u044C \u043D\u0430 \u0445\u043E\u043B\u043C\u0435","\u041D\u0430 \u043B\u0435\u0432\u043E\u043C \u0431\u0435\u0440\u0435\u0433\u0443 \u0412\u043E\u043B\u0433\u0438 \u0437\u0430\u043A\u043B\u0430\u0434\u044B\u0432\u0430\u044E\u0442 \u0434\u0435\u0440\u0435\u0432\u044F\u043D\u043D\u0443\u044E \u043A\u0440\u0435\u043F\u043E\u0441\u0442\u044C.","wood"],[1636,"\u0412\u0441\u0442\u0440\u0435\u0447\u0430 \u043D\u0430 \u0412\u043E\u043B\u0433\u0435","\u041D\u0430 \u0431\u0435\u0440\u0435\u0433\u0443 \u0441\u043E\u0431\u0438\u0440\u0430\u044E\u0442\u0441\u044F \u0437\u0440\u0438\u0442\u0435\u043B\u0438. \u041A \u0433\u043E\u0440\u043E\u0434\u0443 \u043F\u043E\u0434\u0445\u043E\u0434\u0438\u0442 \u043A\u043E\u0440\u0430\u0431\u043B\u044C \u043F\u043E\u0441\u043E\u043B\u044C\u0441\u0442\u0432\u0430.","salute"],[1670,"\u041D\u043E\u0447\u044C \u0443 \u0441\u0442\u0435\u043D \u043A\u0440\u0435\u043C\u043B\u044F","\u0427\u0430\u0441\u0442\u044C \u0437\u0430\u0449\u0438\u0442\u043D\u0438\u043A\u043E\u0432 \u043F\u043E\u043C\u043E\u0433\u0430\u0435\u0442 \u0440\u0430\u0437\u0438\u043D\u0446\u0430\u043C \u043F\u043E\u0434\u043D\u044F\u0442\u044C\u0441\u044F \u043D\u0430 \u0441\u0442\u0435\u043D\u044B.","razin"],[1710,"\u041F\u044F\u0442\u044C \u043A\u0443\u043F\u043E\u043B\u043E\u0432 \u043D\u0430\u0434 \u0433\u043E\u0440\u043E\u0434\u043E\u043C","\u0421\u0442\u0440\u043E\u0438\u0442\u0435\u043B\u044C\u0441\u0442\u0432\u043E \u043D\u043E\u0432\u043E\u0433\u043E \u0423\u0441\u043F\u0435\u043D\u0441\u043A\u043E\u0433\u043E \u0441\u043E\u0431\u043E\u0440\u0430 \u043F\u043E\u0434\u0445\u043E\u0434\u0438\u0442 \u043A \u043A\u043E\u043D\u0446\u0443.","domes"],[1793,"\u0412 \u0433\u043E\u0441\u0442\u044F\u0445 \u0443 \u043A\u0443\u043F\u0446\u043E\u0432","\u041F\u0430\u043B\u043B\u0430\u0441 \u043E\u043F\u0438\u0441\u044B\u0432\u0430\u0435\u0442 \u0432\u0435\u0447\u0435\u0440 \u0432 \u0418\u043D\u0434\u0438\u0439\u0441\u043A\u043E\u043C \u043F\u043E\u0434\u0432\u043E\u0440\u044C\u0435.","india"],[1858,"\u0413\u043E\u0440\u043E\u0434 \u0433\u043B\u0430\u0437\u0430\u043C\u0438 \u0414\u044E\u043C\u0430","\u041F\u043E\u0434 \u0432\u0435\u0447\u0435\u0440 \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u044E\u0442\u0441\u044F \u043B\u0430\u0432\u043A\u0438, \u0443\u043B\u0438\u0446\u044B \u043D\u0430\u043F\u043E\u043B\u043D\u044F\u044E\u0442\u0441\u044F \u043B\u044E\u0434\u044C\u043C\u0438.","bees"],[1912,"\u0412\u0440\u0435\u043C\u044F \u043F\u043E \u0431\u0430\u0448\u0435\u043D\u043D\u044B\u043C \u0447\u0430\u0441\u0430\u043C","\u0413\u043B\u0430\u0432\u043D\u044B\u0439 \u0432\u0445\u043E\u0434 \u0432 \u043A\u0440\u0435\u043C\u043B\u044C \u043F\u043E\u043B\u0443\u0447\u0430\u0435\u0442 \u043D\u043E\u0432\u044B\u0439 \u043E\u0440\u0438\u0435\u043D\u0442\u0438\u0440.","clock"],[1925,"\u0410\u0441\u0442\u0440\u0430\u0445\u0430\u043D\u044C \u0432 \u043E\u0431\u044A\u0435\u043A\u0442\u0438\u0432\u0435","\u0423\u043B\u0438\u0446\u044B, \u0440\u044B\u043D\u043A\u0438 \u0438 \u043A\u0440\u0435\u043C\u043B\u044C \u043D\u0430 \u0444\u043E\u0442\u043E\u0433\u0440\u0430\u0444\u0438\u044F\u0445 \u0438\u0437 \u0430\u0440\u0445\u0438\u0432\u0430 \u041D\u0430\u043D\u0441\u0435\u043D\u0430.","nansen"],[1975,"\u0413\u043E\u0440\u043E\u0434 \u0432 \u043A\u0430\u0434\u0440\u0435","\u041D\u0430 \u044D\u043A\u0440\u0430\u043D \u0432\u044B\u0445\u043E\u0434\u0438\u0442 \u043A\u043E\u043C\u0435\u0434\u0438\u044F \u0413\u0430\u0439\u0434\u0430\u044F \xAB\u041D\u0435 \u043C\u043E\u0436\u0435\u0442 \u0431\u044B\u0442\u044C!\xBB.","film"],[2026,"\u0410\u0441\u0442\u0440\u0430\u0445\u0430\u043D\u0441\u043A\u0438\u0439 \u043A\u0440\u0435\u043C\u043B\u044C","\u041F\u0443\u0442\u0435\u0448\u0435\u0441\u0442\u0432\u0438\u0435 \u043F\u043E \u0433\u043E\u0440\u043E\u0434\u0443 \u043E\u0442 \u0434\u0435\u0440\u0435\u0432\u044F\u043D\u043D\u043E\u0439 \u043A\u0440\u0435\u043F\u043E\u0441\u0442\u0438 \u0434\u043E \u043D\u0430\u0448\u0438\u0445 \u0434\u043D\u0435\u0439.","opera"]],Yn=[["wood",1558,"\u041A\u0440\u0435\u043C\u043B\u044C","\u0413\u043E\u0440\u043E\u0434","\u041A\u0440\u0435\u043F\u043E\u0441\u0442\u044C \u043D\u0430 \u043B\u0435\u0432\u043E\u043C \u0431\u0435\u0440\u0435\u0433\u0443",-115,117,6,"\u0417\u0430\u044F\u0447\u0438\u0439 \u0431\u0443\u0433\u043E\u0440","\u041C\u0435\u0441\u0442\u043E \u043A\u0440\u0435\u043F\u043E\u0441\u0442\u0438","\u0423 \u043A\u0440\u0435\u043F\u043E\u0441\u0442\u0438, \u043A\u043E\u0442\u043E\u0440\u0443\u044E \u043D\u0430\u0447\u0430\u043B\u0438 \u0441\u0442\u0440\u043E\u0438\u0442\u044C \u043F\u043E\u0434 \u0440\u0443\u043A\u043E\u0432\u043E\u0434\u0441\u0442\u0432\u043E\u043C \u0418\u0432\u0430\u043D\u0430 \u0412\u044B\u0440\u043E\u0434\u043A\u043E\u0432\u0430, \u0431\u044B\u043B\u043E \u0441\u0440\u0430\u0437\u0443 \u043D\u0435\u0441\u043A\u043E\u043B\u044C\u043A\u043E \u0440\u0443\u0431\u0435\u0436\u0435\u0439 \u0437\u0430\u0449\u0438\u0442\u044B. \u0412\u044B\u0441\u043E\u043A\u0438\u0439 \u0431\u0435\u0440\u0435\u0433, \u0440\u0435\u043A\u0438 \u0438 \u0437\u0430\u0431\u043E\u043B\u043E\u0447\u0435\u043D\u043D\u044B\u0435 \u043D\u0438\u0437\u0438\u043D\u044B \u0437\u0430\u0442\u0440\u0443\u0434\u043D\u044F\u043B\u0438 \u043F\u043E\u0434\u0445\u043E\u0434 \u043A \u0441\u0442\u0435\u043D\u0430\u043C. \u0421\u0432\u0435\u0440\u0445\u0443 \u0432\u0438\u0434\u043D\u043E, \u043A\u0430\u043A \u043E\u0447\u0435\u0440\u0442\u0430\u043D\u0438\u044F \u0445\u043E\u043B\u043C\u0430 \u0437\u0430\u0434\u0430\u043B\u0438 \u0432\u044B\u0442\u044F\u043D\u0443\u0442\u0443\u044E \u0444\u043E\u0440\u043C\u0443 \u043A\u0440\u0435\u043C\u043B\u044F. \u041F\u0435\u0440\u0432\u044B\u0435 \u0441\u0442\u0435\u043D\u044B \u0437\u0434\u0435\u0441\u044C \u0431\u044B\u043B\u0438 \u0434\u0435\u0440\u0435\u0432\u044F\u043D\u043D\u044B\u043C\u0438.",["kremmuseum","krem","sh48","b1ee43cada"],"b1ee43cada","\u041F\u043B\u0430\u043D 1744 \u0433\u043E\u0434\u0430 \u043F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0435\u0442 \u043A\u0440\u0435\u043F\u043E\u0441\u0442\u044C \u0441\u043F\u0443\u0441\u0442\u044F \u043F\u043E\u0447\u0442\u0438 \u0434\u0432\u0430 \u0441\u0442\u043E\u043B\u0435\u0442\u0438\u044F \u043F\u043E\u0441\u043B\u0435 \u043E\u0441\u043D\u043E\u0432\u0430\u043D\u0438\u044F."],["stone",1582,"\u041A\u0440\u0435\u043C\u043B\u044C","\u0413\u043E\u0440\u043E\u0434","\u041A\u043E\u0433\u0434\u0430 \u0441\u0442\u0435\u043D\u044B \u0441\u0442\u0430\u043B\u0438 \u043A\u0430\u043C\u0435\u043D\u043D\u044B\u043C\u0438",-254,98,19,"\u041A\u0440\u0430\u0441\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430","\u0423\u0447\u0430\u0441\u0442\u043E\u043A \u0441\u0442\u0435\u043D\u044B","\u0412 1582\u20131589 \u0433\u043E\u0434\u0430\u0445 \u0432\u043E\u043A\u0440\u0443\u0433 \u043A\u0440\u0435\u043F\u043E\u0441\u0442\u0438 \u0432\u044B\u0440\u043E\u0441 \u043F\u043E\u044F\u0441 \u043A\u0438\u0440\u043F\u0438\u0447\u043D\u044B\u0445 \u0441\u0442\u0435\u043D \u0441 \u0431\u0430\u0448\u043D\u044F\u043C\u0438. \u041F\u043E\u0441\u043C\u043E\u0442\u0440\u0438\u0442\u0435, \u043A\u0430\u043A \u043E\u0441\u0442\u0440\u044B\u0439 \u0437\u0430\u043F\u0430\u0434\u043D\u044B\u0439 \u0443\u0433\u043E\u043B \u0432\u044B\u0445\u043E\u0434\u0438\u0442 \u043A \u0432\u043E\u0434\u0435. \u0421 \u044D\u0442\u043E\u0439 \u0441\u0442\u043E\u0440\u043E\u043D\u044B \u043E\u0441\u043E\u0431\u0435\u043D\u043D\u043E \u0445\u043E\u0440\u043E\u0448\u043E \u0432\u0438\u0434\u043D\u043E, \u043F\u043E\u0447\u0435\u043C\u0443 \u0443 \u043A\u0440\u0435\u043C\u043B\u044F \u043D\u0435\u0442 \u043F\u0440\u0430\u0432\u0438\u043B\u044C\u043D\u043E\u0433\u043E \u043F\u0440\u044F\u043C\u043E\u0443\u0433\u043E\u043B\u044C\u043D\u043E\u0433\u043E \u043F\u043B\u0430\u043D\u0430.",["krem","kremmuseum","sh45"],"f69cf095eb","\u041A\u0440\u0435\u043C\u043B\u044C \u0441\u043E \u0441\u0442\u043E\u0440\u043E\u043D\u044B \u0440\u0435\u043A\u0438. \u0413\u0440\u0430\u0432\u044E\u0440\u0430 \u0438\u0437 \u0438\u0437\u0434\u0430\u043D\u0438\u044F \u0421\u0442\u0440\u0435\u0439\u0441\u0430, 1681 \u0433\u043E\u0434."],["salute",1636,"\u0412\u043E\u043B\u0433\u0430","\u0421\u0432\u0438\u0434\u0435\u0442\u0435\u043B\u0438","\u0421\u0430\u043B\u044E\u0442 \u043F\u043E\u0441\u0440\u0435\u0434\u0438 \u0412\u043E\u043B\u0433\u0438",-535,-405,8,"\u0412\u043E\u043B\u0433\u0430 \u0443 \u043A\u0440\u0435\u043F\u043E\u0441\u0442\u0438","\u041C\u0435\u0441\u0442\u043E \u0443\u0441\u043B\u043E\u0432\u043D\u043E","\u041A\u043E\u0433\u0434\u0430 \u043F\u043E\u0441\u043E\u043B\u044C\u0441\u043A\u0438\u0439 \u043A\u043E\u0440\u0430\u0431\u043B\u044C \u043E\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u043B\u0441\u044F \u043F\u043E\u0441\u0440\u0435\u0434\u0438 \u0440\u0435\u043A\u0438, \u043D\u0430 \u0431\u0435\u0440\u0435\u0433 \u0432\u044B\u0448\u043B\u043E, \u043F\u043E \u043E\u0446\u0435\u043D\u043A\u0435 \u0410\u0434\u0430\u043C\u0430 \u041E\u043B\u0435\u0430\u0440\u0438\u044F, \u0431\u043E\u043B\u044C\u0448\u0435 \u0442\u044B\u0441\u044F\u0447\u0438 \u0447\u0435\u043B\u043E\u0432\u0435\u043A. \u0421 \u0441\u0443\u0434\u043D\u0430 \u0434\u0430\u043B\u0438 \u0441\u0430\u043B\u044E\u0442. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439\u0442\u0435 \u043F\u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u043D\u0430 \u043A\u0440\u0435\u043F\u043E\u0441\u0442\u044C \u0441\u043E \u0441\u0442\u043E\u0440\u043E\u043D\u044B \u0412\u043E\u043B\u0433\u0438. \u0414\u043B\u044F \u043F\u0443\u0442\u0435\u0448\u0435\u0441\u0442\u0432\u0435\u043D\u043D\u0438\u043A\u0430 XVII \u0432\u0435\u043A\u0430 \u0438\u043C\u0435\u043D\u043D\u043E \u0441 \u044D\u0442\u043E\u0433\u043E \u0440\u0430\u043A\u0443\u0440\u0441\u0430 \u043D\u0430\u0447\u0438\u043D\u0430\u043B\u043E\u0441\u044C \u0437\u043D\u0430\u043A\u043E\u043C\u0441\u0442\u0432\u043E \u0441 \u0410\u0441\u0442\u0440\u0430\u0445\u0430\u043D\u044C\u044E.",["ol11","e16362132e","sh45","ol6"],"e16362132e","\u041A\u043E\u0440\u043D\u0435\u043B\u0438\u0439 \u0434\u0435 \u0411\u0440\u0443\u0438\u043D \u043F\u043E \u0440\u0438\u0441\u0443\u043D\u043A\u0443 \u0410\u0434\u0430\u043C\u0430 \u041E\u043B\u0435\u0430\u0440\u0438\u044F. \u0418\u0437\u0434\u0430\u043D\u0438\u0435 \u043D\u0430\u0447\u0430\u043B\u0430 XVIII \u0432\u0435\u043A\u0430."],["trade",1669,"\u0412\u043E\u043B\u0433\u0430","\u0421\u0432\u0438\u0434\u0435\u0442\u0435\u043B\u0438","\u041F\u0435\u0440\u0432\u044B\u0439 \u043F\u0440\u0438\u0445\u043E\u0434 \u0440\u0430\u0437\u0438\u043D\u0446\u0435\u0432",-360,-170,6,"\u0411\u0435\u0440\u0435\u0433 \u0412\u043E\u043B\u0433\u0438","\u041C\u0435\u0441\u0442\u043E \u0443\u0441\u043B\u043E\u0432\u043D\u043E","\u0417\u0430 \u0433\u043E\u0434 \u0434\u043E \u0448\u0442\u0443\u0440\u043C\u0430 \u0421\u0442\u0435\u043F\u0430\u043D \u0420\u0430\u0437\u0438\u043D \u0443\u0436\u0435 \u0431\u044B\u043B \u0437\u0434\u0435\u0441\u044C. \u0412 \u0437\u0430\u043F\u0438\u0441\u043A\u0430\u0445 \u041B\u044E\u0434\u0432\u0438\u0433\u0430 \u0424\u0430\u0431\u0440\u0438\u0446\u0438\u0443\u0441\u0430 \u0434\u0432\u0430 \u043F\u0440\u0438\u0445\u043E\u0434\u0430 \u043B\u0435\u0433\u043A\u043E \u0440\u0430\u0437\u043B\u0438\u0447\u0438\u0442\u044C. \u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u043A\u0430\u0437\u0430\u043A\u0438 \u0432\u043E\u0437\u0432\u0440\u0430\u0449\u0430\u044E\u0442\u0441\u044F \u0438\u0437 \u043F\u0435\u0440\u0441\u0438\u0434\u0441\u043A\u043E\u0433\u043E \u043F\u043E\u0445\u043E\u0434\u0430 \u0438 \u0442\u043E\u0440\u0433\u0443\u044E\u0442 \u0434\u043E\u0431\u044B\u0447\u0435\u0439. \u0410\u0432\u0442\u043E\u0440 \u043E\u043F\u0438\u0441\u044B\u0432\u0430\u0435\u0442 \u0432 \u0442\u043E\u043C \u0447\u0438\u0441\u043B\u0435 \u043F\u0440\u043E\u0434\u0430\u0436\u0443 \u043F\u043B\u0435\u043D\u043D\u0438\u043A\u043E\u0432. \u0412 \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0435\u043C \u0433\u043E\u0434\u0443 \u043E\u0442\u0440\u044F\u0434 \u0432\u0435\u0440\u043D\u0451\u0442\u0441\u044F \u043A \u0441\u0442\u0435\u043D\u0430\u043C \u0441 \u043B\u0435\u0441\u0442\u043D\u0438\u0446\u0430\u043C\u0438.",["fab","stre","raz"],null],["razin",1670,"\u041A\u0440\u0435\u043C\u043B\u044C","\u0421\u043E\u0431\u044B\u0442\u0438\u044F","\u041A\u0430\u043A \u0440\u0430\u0437\u0438\u043D\u0446\u044B \u0432\u0437\u044F\u043B\u0438 \u043A\u0440\u0435\u043C\u043B\u044C",-105,3,14,"\u0421\u0442\u0435\u043D\u044B \u043A\u0440\u0435\u043C\u043B\u044F","\u0422\u043E\u0447\u043D\u0430\u044F \u0431\u0430\u0448\u043D\u044F \u043D\u0435\u0438\u0437\u0432\u0435\u0441\u0442\u043D\u0430","\u0412 \u043D\u043E\u0447\u044C \u043D\u0430 22 \u0438\u044E\u043D\u044F \u043F\u043E \u0441\u0442\u0430\u0440\u043E\u043C\u0443 \u0441\u0442\u0438\u043B\u044E \u0440\u0430\u0437\u0438\u043D\u0446\u044B \u043F\u043E\u0434\u043E\u0448\u043B\u0438 \u043A \u0441\u0442\u0435\u043D\u0430\u043C. \u0427\u0430\u0441\u0442\u044C \u0441\u0442\u0440\u0435\u043B\u044C\u0446\u043E\u0432 \u043F\u0435\u0440\u0435\u0448\u043B\u0430 \u043D\u0430 \u0438\u0445 \u0441\u0442\u043E\u0440\u043E\u043D\u0443. \xAB\u041F\u0440\u0435\u0436\u0434\u0435 \u0432\u0441\u0435\u0433\u043E \u0431\u044B\u043B \u0432\u0437\u044F\u0442 \u041A\u0440\u0435\u043C\u043B\u044C\xBB, \u2014 \u043F\u0438\u0448\u0435\u0442 \u041B\u044E\u0434\u0432\u0438\u0433 \u0424\u0430\u0431\u0440\u0438\u0446\u0438\u0443\u0441. \u0412\u043E\u0435\u0432\u043E\u0434\u0430 \u0418\u0432\u0430\u043D \u041F\u0440\u043E\u0437\u043E\u0440\u043E\u0432\u0441\u043A\u0438\u0439 \u043F\u043E\u0433\u0438\u0431. \u0421\u0430\u043C \u0424\u0430\u0431\u0440\u0438\u0446\u0438\u0443\u0441 \u043D\u0430\u0445\u043E\u0434\u0438\u043B\u0441\u044F \u0432 \u043F\u043B\u0435\u043D\u0443, \u043F\u043E\u044D\u0442\u043E\u043C\u0443 \u0447\u0430\u0441\u0442\u044C \u0434\u0435\u0442\u0430\u043B\u0435\u0439 \u043E\u043D \u043C\u043E\u0433 \u0437\u043D\u0430\u0442\u044C \u0441\u043E \u0441\u043B\u043E\u0432 \u0434\u0440\u0443\u0433\u0438\u0445.",["fab","book2a13","4691a74daa","0520501a5f","raz"],"4691a74daa","\u0412\u0437\u044F\u0442\u0438\u0435 \u0410\u0441\u0442\u0440\u0430\u0445\u0430\u043D\u0438 \u0440\u0430\u0437\u0438\u043D\u0446\u0430\u043C\u0438. \u0413\u0440\u0430\u0432\u044E\u0440\u0430 \u043E\u043A\u043E\u043B\u043E 1719 \u0433\u043E\u0434\u0430, \u0441\u043F\u0443\u0441\u0442\u044F \u043F\u043E\u043B\u0432\u0435\u043A\u0430 \u043F\u043E\u0441\u043B\u0435 \u0448\u0442\u0443\u0440\u043C\u0430."],["domes",1710,"\u041A\u0440\u0435\u043C\u043B\u044C","\u0413\u043E\u0440\u043E\u0434","\u041F\u043E\u0447\u0435\u043C\u0443 \u0443 \u0441\u043E\u0431\u043E\u0440\u0430 \u043F\u044F\u0442\u044C \u0433\u043B\u0430\u0432",155,67,48,"\u0423\u0441\u043F\u0435\u043D\u0441\u043A\u0438\u0439 \u0441\u043E\u0431\u043E\u0440","\u0417\u0434\u0430\u043D\u0438\u0435","\u041F\u043E \u043F\u0435\u0440\u0432\u043E\u043C\u0443 \u0437\u0430\u043C\u044B\u0441\u043B\u0443 \u0441\u043E\u0431\u043E\u0440 \u0434\u043E\u043B\u0436\u0435\u043D \u0431\u044B\u043B \u0432\u0435\u043D\u0447\u0430\u0442\u044C \u043E\u0434\u0438\u043D \u0431\u043E\u043B\u044C\u0448\u043E\u0439 \u043A\u0443\u043F\u043E\u043B. \u0412 1702 \u0433\u043E\u0434\u0443 \u0441\u0432\u043E\u0434\u044B \u0440\u0443\u0445\u043D\u0443\u043B\u0438. \u041C\u0430\u0441\u0442\u0435\u0440 \u0414\u043E\u0440\u043E\u0444\u0435\u0439 \u041C\u044F\u043A\u0438\u0448\u0435\u0432 \u0438\u0437\u043C\u0435\u043D\u0438\u043B \u043F\u0440\u043E\u0435\u043A\u0442, \u0438 \u043D\u0430\u0434 \u0445\u0440\u0430\u043C\u043E\u043C \u043F\u043E\u0434\u043D\u044F\u043B\u0438\u0441\u044C \u043F\u044F\u0442\u044C \u0433\u043B\u0430\u0432. \u0421\u0442\u0440\u043E\u0438\u0442\u0435\u043B\u044C\u0441\u0442\u0432\u043E, \u043D\u0430\u0447\u0430\u0442\u043E\u0435 \u0432 1699 \u0433\u043E\u0434\u0443, \u0437\u0430\u0432\u0435\u0440\u0448\u0438\u043B\u043E\u0441\u044C \u0432 1710-\u043C.",["cat","kremmuseum","sh61"],"leaf3a27-72","\u0421\u043E\u0431\u043E\u0440 \u0438 \u043F\u0440\u0435\u0436\u043D\u044F\u044F \u043A\u043E\u043B\u043E\u043A\u043E\u043B\u044C\u043D\u044F \u043D\u0430 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0435 \u043F\u0443\u0442\u0435\u0432\u043E\u0434\u0438\u0442\u0435\u043B\u044F 1890 \u0433\u043E\u0434\u0430."],["white",1722,"\u0411\u0435\u043B\u044B\u0439 \u0433\u043E\u0440\u043E\u0434","\u0413\u043E\u0440\u043E\u0434","\u0421\u0435\u043C\u044C \u0432\u043E\u0440\u043E\u0442 \u0411\u0435\u043B\u043E\u0433\u043E \u0433\u043E\u0440\u043E\u0434\u0430",536,-220,12,"\u041E\u0442 \u043A\u0440\u0435\u043C\u043B\u044F \u0432\u0434\u043E\u043B\u044C \u042D\u0441\u043F\u043B\u0430\u043D\u0430\u0434\u043D\u043E\u0439","\u0423\u043A\u0440\u0435\u043F\u043B\u0435\u043D\u0438\u044F \u043F\u043E\u0441\u0430\u0434\u0430","\u0415\u0441\u043B\u0438 \u0431\u044B \u0432\u044B \u0432\u044B\u0448\u043B\u0438 \u0438\u0437 \u043A\u0440\u0435\u043C\u043B\u044F \u0447\u0435\u0440\u0435\u0437 \u041F\u0440\u0435\u0447\u0438\u0441\u0442\u0435\u043D\u0441\u043A\u0438\u0435 \u0432\u043E\u0440\u043E\u0442\u0430 \u0432 \u0433\u043E\u0434 \u043F\u0440\u0438\u0435\u0437\u0434\u0430 \u041F\u0435\u0442\u0440\u0430 I, \u0432\u044B \u0431\u044B \u0432\u0441\u0451 \u0435\u0449\u0451 \u043E\u0441\u0442\u0430\u0432\u0430\u043B\u0438\u0441\u044C \u0432\u043D\u0443\u0442\u0440\u0438 \u043A\u0440\u0435\u043F\u043E\u0441\u0442\u043D\u044B\u0445 \u0441\u0442\u0435\u043D. \u041A \u0432\u043E\u0441\u0442\u043E\u043A\u0443 \u043B\u0435\u0436\u0430\u043B \u0411\u0435\u043B\u044B\u0439 \u0433\u043E\u0440\u043E\u0434. \u0415\u0433\u043E \u043A\u0430\u043C\u0435\u043D\u043D\u0430\u044F \u0441\u0442\u0435\u043D\u0430 \u043D\u0430\u0447\u0438\u043D\u0430\u043B\u0430\u0441\u044C \u0443 \u0441\u0435\u0432\u0435\u0440\u043E-\u0432\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u0433\u043E \u0443\u0433\u043B\u0430 \u043A\u0440\u0435\u043C\u043B\u044F, \u043E\u0433\u0438\u0431\u0430\u043B\u0430 \u0442\u043E\u0440\u0433\u043E\u0432\u044B\u0435 \u0434\u0432\u043E\u0440\u044B \u0438 \u0441\u043B\u043E\u0431\u043E\u0434\u044B \u0438 \u0432\u043E\u0437\u0432\u0440\u0430\u0449\u0430\u043B\u0430\u0441\u044C \u043A \u044E\u0433\u043E-\u0432\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u043C\u0443 \u0443\u0433\u043B\u0443. \u0412 \u043D\u0435\u0439 \u0431\u044B\u043B\u043E \u0441\u0435\u043C\u044C \u0432\u043E\u0440\u043E\u0442 \u0441 \u0431\u0430\u0448\u043D\u044F\u043C\u0438. \u0417\u0430 \u0441\u0442\u0435\u043D\u043E\u0439 \u0442\u043E\u0440\u0433\u043E\u0432\u0430\u043B\u0438 \u0440\u044B\u0431\u043E\u0439 \u0438 \u043F\u043E\u0441\u0443\u0434\u043E\u0439.",["book2a13","b1ee43cada","ol11","c692391692"],"b1ee43cada","\u041A\u0440\u0435\u043C\u043B\u044C \u0438 \u043F\u0440\u0438\u043C\u044B\u043A\u0430\u044E\u0449\u0438\u0435 \u043A \u043D\u0435\u043C\u0443 \u043A\u0432\u0430\u0440\u0442\u0430\u043B\u044B \u043D\u0430 \u043F\u043B\u0430\u043D\u0435 1744 \u0433\u043E\u0434\u0430."],["india",1793,"\u0411\u0435\u043B\u044B\u0439 \u0433\u043E\u0440\u043E\u0434","\u0421\u0432\u0438\u0434\u0435\u0442\u0435\u043B\u0438","\u0412\u0435\u0447\u0435\u0440 \u0432 \u0418\u043D\u0434\u0438\u0439\u0441\u043A\u043E\u043C \u043F\u043E\u0434\u0432\u043E\u0440\u044C\u0435",666,9,10,"\u0412\u043E\u043B\u043E\u0434\u0430\u0440\u0441\u043A\u043E\u0433\u043E, 14","\u041F\u043E\u0434\u0432\u043E\u0440\u044C\u0435 \u043F\u0435\u0440\u0435\u0441\u0442\u0440\u043E\u0435\u043D\u043E","\u041F\u043E\u0441\u043B\u0435 \u043E\u043C\u043E\u0432\u0435\u043D\u0438\u044F \u0432 \u0412\u043E\u043B\u0433\u0435 \u043A\u0443\u043F\u0446\u044B \u0438\u0437 \u041C\u0443\u043B\u0442\u0430\u043D\u0430 \u0441\u043E\u0431\u0440\u0430\u043B\u0438\u0441\u044C \u0432 \u043A\u043E\u043C\u043D\u0430\u0442\u0435 \u0441\u0432\u044F\u0449\u0435\u043D\u043D\u043E\u0441\u043B\u0443\u0436\u0438\u0442\u0435\u043B\u044F. \u041F\u0451\u0442\u0440 \u0421\u0438\u043C\u043E\u043D \u041F\u0430\u043B\u043B\u0430\u0441 \u0437\u0430\u043F\u043E\u043C\u043D\u0438\u043B, \u0433\u0434\u0435 \u0441\u0442\u043E\u044F\u043B \u0430\u043B\u0442\u0430\u0440\u044C \u0438 \u043A\u0430\u043A \u0431\u044B\u043B\u0438 \u0440\u0430\u0441\u043F\u0438\u0441\u0430\u043D\u044B \u0441\u0442\u0435\u043D\u044B. \u0412 \u043A\u043D\u0438\u0433\u0435 \u0440\u044F\u0434\u043E\u043C \u0441 \u043E\u043F\u0438\u0441\u0430\u043D\u0438\u0435\u043C \u043F\u043E\u043C\u0435\u0449\u0435\u043D\u044B \u0434\u0432\u0435 \u0442\u0430\u0431\u043B\u0438\u0446\u044B. \u041D\u0430 \u043E\u0434\u043D\u043E\u0439 \u043C\u043E\u0436\u043D\u043E \u0440\u0430\u0441\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u0443\u0431\u0440\u0430\u043D\u0441\u0442\u0432\u043E, \u043D\u0430 \u0434\u0440\u0443\u0433\u043E\u0439 \u2014 \u0440\u0430\u0441\u043F\u043E\u043B\u043E\u0436\u0435\u043D\u0438\u0435 \u043B\u044E\u0434\u0435\u0439 \u0432 \u043A\u043E\u043C\u043D\u0430\u0442\u0435.",["indian","ind","leafpallas-303","leafpallas-305","book60"],"leafpallas-305","\u0422\u0430\u0431\u043B\u0438\u0446\u0430 IX \u043A \u043F\u0443\u0442\u0435\u0448\u0435\u0441\u0442\u0432\u0438\u044E \u041F\u0430\u043B\u043B\u0430\u0441\u0430. \u041B\u043E\u043D\u0434\u043E\u043D\u0441\u043A\u043E\u0435 \u0438\u0437\u0434\u0430\u043D\u0438\u0435 1812 \u0433\u043E\u0434\u0430."],["river",1793,"\u041A\u0443\u0442\u0443\u043C","\u0421\u0432\u0438\u0434\u0435\u0442\u0435\u043B\u0438","\u0421\u0442\u0430\u0440\u044B\u0439 \u0438 \u041D\u043E\u0432\u044B\u0439 \u041A\u0443\u0442\u0443\u043C",922,-414,3,"\u041D\u0430\u0431\u0435\u0440\u0435\u0436\u043D\u0430\u044F \u041A\u0443\u0442\u0443\u043C\u0430","\u041C\u0430\u0440\u0448\u0440\u0443\u0442 \u043F\u0440\u0438\u0431\u043B\u0438\u0437\u0438\u0442\u0435\u043B\u044C\u043D\u044B\u0439","\u0412 \u043E\u043F\u0438\u0441\u0430\u043D\u0438\u0438 \u043F\u043E\u0435\u0437\u0434\u043A\u0438 \u041F\u0430\u043B\u043B\u0430\u0441 \u0440\u0430\u0437\u043B\u0438\u0447\u0430\u0435\u0442 \u0421\u0442\u0430\u0440\u044B\u0439 \u0438 \u041D\u043E\u0432\u044B\u0439 \u041A\u0443\u0442\u0443\u043C, \u0443\u043F\u043E\u043C\u0438\u043D\u0430\u0435\u0442 \u0411\u043E\u043B\u0434\u0443 \u0438 \u0432\u043B\u0430\u0434\u0435\u043D\u0438\u044F \u0411\u0435\u043A\u0435\u0442\u043E\u0432\u0430. \u042D\u0442\u0438 \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u044F \u043F\u043E\u043C\u043E\u0433\u0430\u044E\u0442 \u0447\u0438\u0442\u0430\u0442\u044C \u0441\u0442\u0430\u0440\u044B\u0435 \u043A\u0430\u0440\u0442\u044B. \u041D\u0430\u0439\u0434\u0438\u0442\u0435 \u043D\u0430 \u043F\u043B\u0430\u043D\u0435 1777 \u0433\u043E\u0434\u0430 \u0438\u0437\u0433\u0438\u0431\u044B \u043F\u0440\u043E\u0442\u043E\u043A \u0438 \u0441\u0440\u0430\u0432\u043D\u0438\u0442\u0435 \u0438\u0445 \u0441 \u0442\u0435\u043C, \u043A\u0430\u043A \u0440\u0435\u043A\u0430 \u043E\u0433\u0438\u0431\u0430\u0435\u0442 \u0446\u0435\u043D\u0442\u0440 \u0441\u0435\u0433\u043E\u0434\u043D\u044F.",["kutum","c692391692","sh88"],"c692391692","\u041F\u043B\u0430\u043D \u0410\u0441\u0442\u0440\u0430\u0445\u0430\u043D\u0438 1777 \u0433\u043E\u0434\u0430, \u0437\u0430 16 \u043B\u0435\u0442 \u0434\u043E \u043F\u043E\u0435\u0437\u0434\u043A\u0438 \u041F\u0430\u043B\u043B\u0430\u0441\u0430."],["canal",1817,"\u041A\u0430\u043D\u0430\u043B","\u0413\u043E\u0440\u043E\u0434","\u041F\u0443\u0442\u044C \u043E\u0442 \u0412\u043E\u043B\u0433\u0438 \u043A \u041A\u0443\u0442\u0443\u043C\u0443",100,644,3,"\u041A\u0430\u043D\u0430\u043B \u0438\u043C\u0435\u043D\u0438 \u0412\u0430\u0440\u0432\u0430\u0446\u0438\u044F","\u0412\u043E\u0434\u043D\u044B\u0439 \u043F\u0443\u0442\u044C","\u041F\u043E \u043D\u0438\u0437\u0438\u043D\u0435 \u043A \u044E\u0433\u0443 \u043E\u0442 \u043A\u0440\u0435\u043C\u043B\u044F \u043F\u0440\u043E\u043B\u043E\u0436\u0438\u043B\u0438 \u0441\u0443\u0434\u043E\u0445\u043E\u0434\u043D\u044B\u0439 \u043A\u0430\u043D\u0430\u043B. \u0420\u0430\u0431\u043E\u0442\u044B \u0448\u043B\u0438 \u0441 1810 \u043F\u043E 1817 \u0433\u043E\u0434 \u043F\u0440\u0438 \u0443\u0447\u0430\u0441\u0442\u0438\u0438 \u043A\u0443\u043F\u0446\u0430 \u0418\u0432\u0430\u043D\u0430 \u0412\u0430\u0440\u0432\u0430\u0446\u0438\u044F. \u0421 \u0432\u043E\u0434\u044B \u0433\u043E\u0440\u043E\u0434 \u0441\u0442\u0430\u043B \u0432\u044B\u0433\u043B\u044F\u0434\u0435\u0442\u044C \u0438\u043D\u0430\u0447\u0435. \u041D\u0430 \u043F\u043B\u0430\u043D\u0435 1871 \u0433\u043E\u0434\u0430 \u043C\u043E\u0436\u043D\u043E \u043F\u0440\u043E\u0441\u043B\u0435\u0434\u0438\u0442\u044C, \u043A\u0430\u043A \u0446\u0435\u043D\u0442\u0440 \u043E\u043A\u0430\u0437\u0430\u043B\u0441\u044F \u043E\u043A\u0440\u0443\u0436\u0451\u043D \u0432\u043E\u0434\u043E\u0439.",["can","a403a67366","sh119"],"a403a67366","\u041F\u043B\u0430\u043D \u0433\u043E\u0440\u043E\u0434\u0430 \u0438\u0437\u0434\u0430\u043D\u0438\u044F \u0410. \u0418\u043B\u044C\u0438\u043D\u0430, 1871 \u0433\u043E\u0434."],["square",1838,"\u041F\u043B\u043E\u0449\u0430\u0434\u044C","\u0413\u043E\u0440\u043E\u0434","\u041F\u043B\u043E\u0449\u0430\u0434\u044C \u043D\u0430 \u0430\u043A\u0432\u0430\u0440\u0435\u043B\u0438",370,8,2,"\u041D\u044B\u043D\u0435\u0448\u043D\u0438\u0439 \u0411\u0440\u0430\u0442\u0441\u043A\u0438\u0439 \u0441\u0430\u0434","\u041F\u043B\u043E\u0449\u0430\u0434\u044C","\u0411\u0440\u0430\u0442\u044C\u044F \u0427\u0435\u0440\u043D\u0435\u0446\u043E\u0432\u044B \u0438\u0437\u043E\u0431\u0440\u0430\u0437\u0438\u043B\u0438 \u041F\u043B\u0430\u0446-\u043F\u0430\u0440\u0430\u0434\u043D\u0443\u044E \u043F\u043B\u043E\u0449\u0430\u0434\u044C \u0435\u0449\u0451 \u043E\u0442\u043A\u0440\u044B\u0442\u043E\u0439. \u0421\u0440\u0435\u0434\u0438 \u0434\u043E\u043C\u043E\u0432 \u043D\u0430 \u0435\u0451 \u043A\u0440\u0430\u044E \u0441\u0442\u043E\u0438\u0442 \u0437\u0434\u0430\u043D\u0438\u0435, \u0433\u0434\u0435 \u0440\u0430\u0437\u043C\u0435\u0441\u0442\u0438\u043B\u0430\u0441\u044C \u043E\u0431\u0449\u0435\u0441\u0442\u0432\u0435\u043D\u043D\u0430\u044F \u0431\u0438\u0431\u043B\u0438\u043E\u0442\u0435\u043A\u0430. \u0427\u0435\u0440\u0435\u0437 26 \u043B\u0435\u0442 \u043D\u0430 \u043F\u043B\u043E\u0449\u0430\u0434\u0438 \u0441\u0434\u0435\u043B\u0430\u044E\u0442 \u0444\u043E\u0442\u043E\u0433\u0440\u0430\u0444\u0438\u044E. \u0421\u043E\u043F\u043E\u0441\u0442\u0430\u0432\u044C\u0442\u0435 \u0444\u0430\u0441\u0430\u0434\u044B \u043F\u043E \u043E\u0431\u0435 \u0441\u0442\u043E\u0440\u043E\u043D\u044B \u043F\u043B\u043E\u0449\u0430\u0434\u0438 \u0438 \u043D\u0430\u0439\u0434\u0438\u0442\u0435 \u0431\u0438\u0431\u043B\u0438\u043E\u0442\u0435\u043A\u0443 \u043D\u0430 \u043E\u0431\u043E\u0438\u0445 \u0432\u0438\u0434\u0430\u0445.",["300f6e8fb5","0bd505af28"],"300f6e8fb5","\u0413\u0440\u0438\u0433\u043E\u0440\u0438\u0439 \u0438 \u041D\u0438\u043A\u0430\u043D\u043E\u0440 \u0427\u0435\u0440\u043D\u0435\u0446\u043E\u0432\u044B. \u041F\u043B\u0430\u0446-\u043F\u0430\u0440\u0430\u0434\u043D\u0430\u044F \u043F\u043B\u043E\u0449\u0430\u0434\u044C, 1838 \u0433\u043E\u0434."],["bees",1858,"\u0411\u0435\u043B\u044B\u0439 \u0433\u043E\u0440\u043E\u0434","\u0421\u0432\u0438\u0434\u0435\u0442\u0435\u043B\u0438","\u041A\u043E\u0433\u0434\u0430 \u0434\u043E\u043C\u0430 \u043F\u043E\u0445\u043E\u0436\u0438 \u043D\u0430 \u0443\u043B\u044C\u0438",420,126,9,"\u0422\u043E\u0440\u0433\u043E\u0432\u044B\u0435 \u043A\u0432\u0430\u0440\u0442\u0430\u043B\u044B","\u0414\u044E\u043C\u0430 \u043D\u0435 \u043D\u0430\u0437\u0432\u0430\u043B \u0443\u043B\u0438\u0446\u0443","\u041C\u0435\u0436\u0434\u0443 \u0447\u0435\u0442\u044B\u0440\u044C\u043C\u044F \u0438 \u043F\u044F\u0442\u044C\u044E \u0447\u0430\u0441\u0430\u043C\u0438 \u0433\u043E\u0440\u043E\u0434 \u0441\u043B\u043E\u0432\u043D\u043E \u043F\u0440\u043E\u0441\u044B\u043F\u0430\u0435\u0442\u0441\u044F. \u041B\u0430\u0432\u043A\u0438 \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u044E\u0442\u0441\u044F, \u0436\u0438\u0442\u0435\u043B\u0438 \u0432\u044B\u0445\u043E\u0434\u044F\u0442 \u043A \u0434\u0432\u0435\u0440\u044F\u043C, \u0438\u0437 \u043E\u043A\u043E\u043D \u0441\u043C\u043E\u0442\u0440\u044F\u0442 \u043D\u0430 \u043F\u0440\u043E\u0445\u043E\u0436\u0438\u0445. \u0410\u043B\u0435\u043A\u0441\u0430\u043D\u0434\u0440\u0443 \u0414\u044E\u043C\u0430 \u0434\u043E\u043C\u0430 \u043D\u0430\u043F\u043E\u043C\u043D\u0438\u043B\u0438 \u043F\u0447\u0435\u043B\u0438\u043D\u044B\u0435 \u0443\u043B\u044C\u0438. \u0422\u0430\u043A \u043E\u043D \u043E\u043F\u0438\u0441\u0430\u043B \u0432\u0435\u0447\u0435\u0440\u043D\u044E\u044E \u0410\u0441\u0442\u0440\u0430\u0445\u0430\u043D\u044C \u0432 \u0433\u043B\u0430\u0432\u0435 \xABAstrakan\xBB.",["dumas_street","0ba69a78c6","sh71","sh75"],"0ba69a78c6","\u0412\u0438\u0434 \u0410\u0441\u0442\u0440\u0430\u0445\u0430\u043D\u0438. \u0420\u0438\u0441\u0443\u043D\u043E\u043A \u0441\u043F\u0443\u0442\u043D\u0438\u043A\u0430 \u0414\u044E\u043C\u0430 \u0416\u0430\u043D-\u041F\u044C\u0435\u0440\u0430 \u041C\u0443\u0430\u043D\u0435, \u043E\u043F\u0443\u0431\u043B\u0438\u043A\u043E\u0432\u0430\u043D \u0432 1860 \u0433\u043E\u0434\u0443."],["moon",1858,"\u0412\u043E\u043B\u0433\u0430","\u0421\u0432\u0438\u0434\u0435\u0442\u0435\u043B\u0438","\u041F\u0435\u0440\u0435\u043F\u0440\u0430\u0432\u0430 \u043F\u0440\u0438 \u043B\u0443\u043D\u0435",-790,40,4,"\u0412\u043E\u043B\u0433\u0430","\u041F\u0440\u0438\u0441\u0442\u0430\u043D\u044C \u043D\u0435\u0438\u0437\u0432\u0435\u0441\u0442\u043D\u0430","\u0422\u0430\u0440\u0430\u043D\u0442\u0430\u0441 \u043F\u043E\u0433\u0440\u0443\u0437\u0438\u043B\u0438 \u043D\u0430 \u0441\u0443\u0434\u043D\u043E. \u0421 \u043A\u0430\u0436\u0434\u044B\u043C \u0432\u0437\u043C\u0430\u0445\u043E\u043C \u0432\u0451\u0441\u0435\u043B \u043A\u0443\u043F\u043E\u043B\u0430 \u0437\u0430 \u0441\u043F\u0438\u043D\u043E\u0439 \u043F\u0443\u0442\u043D\u0438\u043A\u043E\u0432 \u0441\u0442\u0430\u043D\u043E\u0432\u0438\u043B\u0438\u0441\u044C \u0432\u0441\u0451 \u043C\u0435\u043D\u0435\u0435 \u0440\u0430\u0437\u043B\u0438\u0447\u0438\u043C\u044B. \u0412 \u043B\u0443\u043D\u043D\u043E\u043C \u0441\u0432\u0435\u0442\u0435 \u0412\u043E\u043B\u0433\u0430 \u043D\u0430\u043F\u043E\u043C\u0438\u043D\u0430\u043B\u0430 \u0414\u044E\u043C\u0430 \u0440\u0430\u0441\u043F\u043B\u0430\u0432\u043B\u0435\u043D\u043D\u043E\u0435 \u0441\u0435\u0440\u0435\u0431\u0440\u043E.",["dumas_lune","0ba69a78c6"],"dumas_lune","\u0410\u043B\u0435\u043A\u0441\u0430\u043D\u0434\u0440 \u0414\u044E\u043C\u0430. \u0413\u043B\u0430\u0432\u0430 LXXIII, \u0441. 102. \u0418\u0437\u0434\u0430\u043D\u0438\u0435 1866 \u0433\u043E\u0434\u0430."],["photo",1864,"\u041F\u043B\u043E\u0449\u0430\u0434\u044C","\u0424\u043E\u0442\u043E\u0433\u0440\u0430\u0444\u0438\u0438","\u0411\u0438\u0431\u043B\u0438\u043E\u0442\u0435\u043A\u0430 \u043D\u0430 \u0441\u0442\u0430\u0440\u043E\u043C \u0441\u043D\u0438\u043C\u043A\u0435",370,8,2,"\u041D\u044B\u043D\u0435\u0448\u043D\u0438\u0439 \u0411\u0440\u0430\u0442\u0441\u043A\u0438\u0439 \u0441\u0430\u0434","\u041F\u043B\u043E\u0449\u0430\u0434\u044C","\u041D\u0430 \u0444\u043E\u0442\u043E\u0433\u0440\u0430\u0444\u0438\u0438 \u041F\u043B\u0430\u0446-\u043F\u0430\u0440\u0430\u0434\u043D\u043E\u0439 \u043F\u043B\u043E\u0449\u0430\u0434\u0438 \u0441\u043B\u0435\u0432\u0430 \u0442\u044F\u043D\u0435\u0442\u0441\u044F \u0434\u043B\u0438\u043D\u043D\u043E\u0435 \u0441\u0432\u0435\u0442\u043B\u043E\u0435 \u0437\u0434\u0430\u043D\u0438\u0435. \u041D\u0430 \u0432\u0442\u043E\u0440\u043E\u043C \u044D\u0442\u0430\u0436\u0435 \u0440\u0430\u0441\u043F\u043E\u043B\u0430\u0433\u0430\u043B\u0430\u0441\u044C \u043E\u0431\u0449\u0435\u0441\u0442\u0432\u0435\u043D\u043D\u0430\u044F \u0431\u0438\u0431\u043B\u0438\u043E\u0442\u0435\u043A\u0430. \u0412 \u0433\u043B\u0443\u0431\u0438\u043D\u0435 \u0441\u043F\u0440\u0430\u0432\u0430 \u043C\u043E\u0436\u043D\u043E \u0440\u0430\u0437\u0433\u043B\u044F\u0434\u0435\u0442\u044C \u0413\u043E\u0441\u0442\u0438\u043D\u043E-\u041D\u0438\u043A\u043E\u043B\u0430\u0435\u0432\u0441\u043A\u0443\u044E \u0446\u0435\u0440\u043A\u043E\u0432\u044C, \u0434\u043B\u044F \u043A\u043E\u0442\u043E\u0440\u043E\u0439 \u0441\u0442\u0440\u043E\u044F\u0442 \u043A\u043E\u043B\u043E\u043A\u043E\u043B\u044C\u043D\u044E. \u041E\u0431\u0440\u0430\u0442\u0438\u0442\u0435 \u0432\u043D\u0438\u043C\u0430\u043D\u0438\u0435, \u0447\u0442\u043E \u043D\u0430 \u0430\u043A\u0432\u0430\u0440\u0435\u043B\u0438 1838 \u0433\u043E\u0434\u0430 \u0437\u0434\u0430\u043D\u0438\u0435 \u043D\u0430\u0445\u043E\u0434\u0438\u0442\u0441\u044F \u0441 \u0434\u0440\u0443\u0433\u043E\u0439 \u0441\u0442\u043E\u0440\u043E\u043D\u044B.",["0bd505af28","300f6e8fb5"],"0bd505af28","\u041F\u043B\u0430\u0446-\u043F\u0430\u0440\u0430\u0434\u043D\u0430\u044F \u043F\u043B\u043E\u0449\u0430\u0434\u044C, 1864 \u0433\u043E\u0434."],["pier",1890,"\u0412\u043E\u043B\u0433\u0430","\u0413\u043E\u0440\u043E\u0434","\u041D\u0430 \u043F\u0430\u0440\u043E\u0445\u043E\u0434\u043D\u043E\u0439 \u043F\u0440\u0438\u0441\u0442\u0430\u043D\u0438",-419,-495,6,"\u0412\u043E\u043B\u0436\u0441\u043A\u0430\u044F \u043D\u0430\u0431\u0435\u0440\u0435\u0436\u043D\u0430\u044F","\u0423\u0447\u0430\u0441\u0442\u043E\u043A \u0431\u0435\u0440\u0435\u0433\u0430","\u0412 \u043F\u0443\u0442\u0435\u0432\u043E\u0434\u0438\u0442\u0435\u043B\u0435 \u043F\u043E \u0412\u043E\u043B\u0433\u0435 \u0435\u0441\u0442\u044C \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u044B\u0439 \u0432\u0438\u0434 \u0430\u0441\u0442\u0440\u0430\u0445\u0430\u043D\u0441\u043A\u043E\u0439 \u043F\u0440\u0438\u0441\u0442\u0430\u043D\u0438 \u0417\u0435\u0432\u0435\u043A\u0435. \u0421\u043E\u043F\u043E\u0441\u0442\u0430\u0432\u044C\u0442\u0435 \u0435\u0433\u043E \u0441 \u043F\u0440\u0438\u0441\u0442\u0430\u043D\u044F\u043C\u0438 \u043E\u0431\u0449\u0435\u0441\u0442\u0432 \xAB\u0421\u0430\u043C\u043E\u043B\u0451\u0442\xBB \u0438 \xAB\u041A\u0430\u0432\u043A\u0430\u0437 \u0438 \u041C\u0435\u0440\u043A\u0443\u0440\u0438\u0439\xBB \u0432 \u043A\u043D\u0438\u0433\u0435 \u0428\u0442\u044B\u043B\u044C\u043A\u043E. \u041A\u0430\u0436\u0434\u0430\u044F \u043A\u043E\u043C\u043F\u0430\u043D\u0438\u044F \u0432\u0441\u0442\u0440\u0435\u0447\u0430\u043B\u0430 \u043F\u0430\u0441\u0441\u0430\u0436\u0438\u0440\u043E\u0432 \u043D\u0430 \u0441\u043E\u0431\u0441\u0442\u0432\u0435\u043D\u043D\u043E\u0439 \u043F\u0440\u0438\u0441\u0442\u0430\u043D\u0438.",["leaf3a27-79","leaf3a27-78","sh105","sh106"],"leaf3a27-79","\u041F\u0440\u0438\u0441\u0442\u0430\u043D\u044C \u0417\u0435\u0432\u0435\u043A\u0435 \u0432 \u043F\u0443\u0442\u0435\u0432\u043E\u0434\u0438\u0442\u0435\u043B\u0435, 1890 \u0433\u043E\u0434."],["kutum1894",1894,"\u041A\u0443\u0442\u0443\u043C","\u0424\u043E\u0442\u043E\u0433\u0440\u0430\u0444\u0438\u0438","\u041C\u0430\u0447\u0442\u044B \u043D\u0430\u0434 \u041A\u0443\u0442\u0443\u043C\u043E\u043C",825,-392,4,"\u0411\u0435\u0440\u0435\u0433 \u041A\u0443\u0442\u0443\u043C\u0430","\u0423\u0447\u0430\u0441\u0442\u043E\u043A \u0440\u0435\u043A\u0438","\u0417\u0430 \u0440\u044B\u0431\u0430\u0446\u043A\u0438\u043C\u0438 \u0441\u0443\u0434\u0430\u043C\u0438 \u043F\u043E\u0447\u0442\u0438 \u043D\u0435 \u0432\u0438\u0434\u043D\u043E \u0431\u0435\u0440\u0435\u0433\u0430. \u041C\u0430\u0447\u0442\u044B \u0442\u044F\u043D\u0443\u0442\u0441\u044F \u0432 \u0440\u044F\u0434 \u043D\u0430\u0434 \u043D\u0438\u0437\u043A\u0438\u043C\u0438 \u043A\u0440\u044B\u0448\u0430\u043C\u0438, \u0430 \u043F\u043E\u0441\u0435\u0440\u0435\u0434\u0438\u043D\u0435 \u0440\u0435\u043A\u0438 \u043E\u0441\u0442\u0430\u0451\u0442\u0441\u044F \u0443\u0437\u043A\u0438\u0439 \u043F\u0440\u043E\u0445\u043E\u0434 \u0434\u043B\u044F \u043B\u043E\u0434\u043E\u043A. \u041D\u0430 \u0441\u043D\u0438\u043C\u043A\u0435 1894 \u0433\u043E\u0434\u0430 \u043E\u0434\u043D\u0430 \u0438\u0437 \u043D\u0438\u0445 \u043A\u0430\u043A \u0440\u0430\u0437 \u0432\u044B\u0448\u043B\u0430 \u043D\u0430 \u043E\u0442\u043A\u0440\u044B\u0442\u0443\u044E \u0432\u043E\u0434\u0443.",["8ad35e2cd6","sh94"],"8ad35e2cd6","\u0420\u044B\u0431\u0430\u0446\u043A\u0438\u0435 \u0441\u0443\u0434\u0430 \u043D\u0430 \u041A\u0443\u0442\u0443\u043C\u0435, 1894 \u0433\u043E\u0434."],["nik",1896,"\u041D\u0438\u043A\u043E\u043B\u044C\u0441\u043A\u0430\u044F","\u0413\u043E\u0440\u043E\u0434","\u0423\u043B\u0438\u0446\u0430 \u043D\u0430 \u041A\u043E\u0441\u0435",-69,-373,9,"\u041D\u0438\u043A\u043E\u043B\u044C\u0441\u043A\u0430\u044F \u0443\u043B\u0438\u0446\u0430","\u0423\u043B\u0438\u0446\u0430","\u0412 \xAB\u0418\u043B\u043B\u044E\u0441\u0442\u0440\u0438\u0440\u043E\u0432\u0430\u043D\u043D\u043E\u0439 \u0410\u0441\u0442\u0440\u0430\u0445\u0430\u043D\u0438\xBB \u0410. \u041D. \u0428\u0442\u044B\u043B\u044C\u043A\u043E \u0435\u0441\u0442\u044C \u0432\u0438\u0434 \u041D\u0438\u043A\u043E\u043B\u044C\u0441\u043A\u043E\u0439 \u043D\u0430 \u041A\u043E\u0441\u0435. \u041D\u0430\u0434 \u043B\u0430\u0432\u043A\u0430\u043C\u0438 \u0442\u044F\u043D\u0435\u0442\u0441\u044F \u0432\u0442\u043E\u0440\u043E\u0439 \u044D\u0442\u0430\u0436, \u043D\u0430 \u0443\u0433\u043B\u0430\u0445 \u0432\u0438\u0434\u043D\u044B \u0432\u044B\u0441\u043E\u043A\u0438\u0435 \u043F\u0430\u0440\u0430\u043F\u0435\u0442\u044B. \u0421\u043F\u0443\u0441\u0442\u044F \u0442\u0440\u0438 \u0434\u0435\u0441\u044F\u0442\u0438\u043B\u0435\u0442\u0438\u044F \u0432 \u0430\u0434\u0440\u0435\u0441\u0430\u0445 \u043D\u0430 \u044D\u0442\u043E\u0439 \u0443\u043B\u0438\u0446\u0435 \u043F\u043E\u044F\u0432\u0438\u0442\u0441\u044F \u043D\u043E\u0432\u043E\u0435 \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u2014 \u0443\u043B\u0438\u0446\u0430 \u0420\u043E\u0437\u044B \u041B\u044E\u043A\u0441\u0435\u043C\u0431\u0443\u0440\u0433.",["sh102","71e2653094","sh101","3d6d267a27"],"71e2653094","\u0423\u0433\u043E\u043B \u041D\u0438\u043A\u043E\u043B\u044C\u0441\u043A\u043E\u0439 \u0438 \u042D\u0441\u043F\u043B\u0430\u043D\u0430\u0434\u043D\u043E\u0439 \u043D\u0430 \u0441\u0442\u0430\u0440\u043E\u0439 \u043E\u0442\u043A\u0440\u044B\u0442\u043A\u0435. \u0414\u043E 1917 \u0433\u043E\u0434\u0430."],["tram",1900,"\u041A\u0440\u0435\u043C\u043B\u044C","\u0413\u043E\u0440\u043E\u0434","\u041F\u044F\u0442\u043D\u0430\u0434\u0446\u0430\u0442\u044C \u043C\u043E\u0442\u043E\u0440\u043D\u044B\u0445 \u0432\u0430\u0433\u043E\u043D\u043E\u0432",230,144,3,"\u0423\u043B\u0438\u0446\u0430 \u0422\u0440\u0435\u0434\u0438\u0430\u043A\u043E\u0432\u0441\u043A\u043E\u0433\u043E","\u0423\u0447\u0430\u0441\u0442\u043E\u043A \u043C\u0430\u0440\u0448\u0440\u0443\u0442\u0430","\u0420\u044F\u0434\u043E\u043C \u0441\u043E \u0441\u0442\u0435\u043D\u043E\u0439 \u043F\u043E \u0421\u043E\u0431\u043E\u0440\u043D\u043E\u0439 \u0443\u043B\u0438\u0446\u0435 \u0448\u0451\u043B \u043E\u0434\u0438\u043D \u0438\u0437 \u043F\u0435\u0440\u0432\u044B\u0445 \u0442\u0440\u0430\u043C\u0432\u0430\u0439\u043D\u044B\u0445 \u043C\u0430\u0440\u0448\u0440\u0443\u0442\u043E\u0432. \u0421\u0435\u0433\u043E\u0434\u043D\u044F \u044D\u0442\u043E \u0443\u043B\u0438\u0446\u0430 \u0422\u0440\u0435\u0434\u0438\u0430\u043A\u043E\u0432\u0441\u043A\u043E\u0433\u043E. \u041F\u043E \u0434\u0430\u043D\u043D\u044B\u043C \u043C\u0443\u0437\u0435\u044F, \u0432 \u043F\u0435\u0440\u0432\u044B\u0439 \u0433\u043E\u0434 \u0432 \u0433\u043E\u0440\u043E\u0434\u0435 \u043F\u043E\u0441\u0442\u0440\u043E\u0438\u043B\u0438 \u043E\u043A\u043E\u043B\u043E \u0434\u0435\u0441\u044F\u0442\u0438 \u043A\u0438\u043B\u043E\u043C\u0435\u0442\u0440\u043E\u0432 \u043F\u0443\u0442\u0435\u0439. \u041D\u0430 \u043B\u0438\u043D\u0438\u044F\u0445 \u0440\u0430\u0431\u043E\u0442\u0430\u043B\u0438 \u043F\u044F\u0442\u043D\u0430\u0434\u0446\u0430\u0442\u044C \u043C\u043E\u0442\u043E\u0440\u043D\u044B\u0445 \u0432\u0430\u0433\u043E\u043D\u043E\u0432.",["tram","t1","d82e1dae4d"],"d82e1dae4d","\u0423\u043B\u0438\u0446\u044B \u0446\u0435\u043D\u0442\u0440\u0430 \u043D\u0430 \u043F\u043B\u0430\u043D\u0435 1903 \u0433\u043E\u0434\u0430."],["clock",1912,"\u041A\u0440\u0435\u043C\u043B\u044C","\u0413\u043E\u0440\u043E\u0434","\u0427\u0430\u0441\u044B \u043D\u0430\u0434 \u0432\u043E\u0440\u043E\u0442\u0430\u043C\u0438",200,36,72,"\u041F\u0440\u0435\u0447\u0438\u0441\u0442\u0435\u043D\u0441\u043A\u0438\u0435 \u0432\u043E\u0440\u043E\u0442\u0430","\u0411\u0430\u0448\u043D\u044F","\u041D\u0430\u0434 \u041F\u0440\u0435\u0447\u0438\u0441\u0442\u0435\u043D\u0441\u043A\u0438\u043C\u0438 \u0432\u043E\u0440\u043E\u0442\u0430\u043C\u0438 \u0441\u043C\u0435\u043D\u0438\u043B\u0438\u0441\u044C \u0442\u0440\u0438 \u043A\u043E\u043B\u043E\u043A\u043E\u043B\u044C\u043D\u0438. \u041D\u0430 \u0441\u0442\u0430\u0440\u044B\u0445 \u0441\u043D\u0438\u043C\u043A\u0430\u0445 \u0440\u044F\u0434\u043E\u043C \u0441 \u0441\u043E\u0431\u043E\u0440\u043E\u043C \u0432\u0438\u0434\u043D\u0430 \u0435\u0449\u0451 \u0432\u0442\u043E\u0440\u0430\u044F, \u0441 \u043D\u0435\u0431\u043E\u043B\u044C\u0448\u043E\u0439 \u0433\u043B\u0430\u0432\u043A\u043E\u0439. \u041D\u0430 \u0442\u0440\u0435\u0442\u044C\u0435\u0439, \u043D\u044B\u043D\u0435\u0448\u043D\u0435\u0439, \u0432 1912 \u0433\u043E\u0434\u0443 \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u043B\u0438 \u0447\u0430\u0441\u044B \u0444\u0430\u0431\u0440\u0438\u043A\u0438 \u0424. \u0412\u0438\u043D\u0442\u0435\u0440\u0430.",["krem","208d35a3f1","sh61","leaf3a27-72"],"208d35a3f1","\u0423\u0441\u043F\u0435\u043D\u0441\u043A\u0438\u0439 \u0441\u043E\u0431\u043E\u0440 \u0434\u043E \u043F\u043E\u044F\u0432\u043B\u0435\u043D\u0438\u044F \u043D\u044B\u043D\u0435\u0448\u043D\u0435\u0439 \u043A\u043E\u043B\u043E\u043A\u043E\u043B\u044C\u043D\u0438, 1894 \u0433\u043E\u0434."],["nansen",1925,"\u041A\u0440\u0435\u043C\u043B\u044C","\u0424\u043E\u0442\u043E\u0433\u0440\u0430\u0444\u0438\u0438","\u0413\u043E\u0440\u043E\u0434 \u0432 \u0444\u043E\u0442\u043E\u0430\u0440\u0445\u0438\u0432\u0435 \u041D\u0430\u043D\u0441\u0435\u043D\u0430",257,33,6,"\u041F\u043E\u0434\u0445\u043E\u0434 \u043A \u043A\u0440\u0435\u043C\u043B\u044E","\u0420\u0430\u043A\u0443\u0440\u0441 \u043F\u0440\u0438\u0431\u043B\u0438\u0437\u0438\u0442\u0435\u043B\u044C\u043D\u044B\u0439","\u0412 \u041D\u0430\u0446\u0438\u043E\u043D\u0430\u043B\u044C\u043D\u043E\u0439 \u0431\u0438\u0431\u043B\u0438\u043E\u0442\u0435\u043A\u0435 \u041D\u043E\u0440\u0432\u0435\u0433\u0438\u0438 \u0441\u043E\u0445\u0440\u0430\u043D\u0438\u043B\u0438\u0441\u044C \u0434\u0432\u0430 \u0438\u044E\u043B\u044C\u0441\u043A\u0438\u0445 \u0441\u043D\u0438\u043C\u043A\u0430. \u041D\u0430 \u043E\u0434\u043D\u043E\u043C \u043A\u043E\u043B\u043E\u043A\u043E\u043B\u044C\u043D\u044F \u0437\u0430\u043C\u044B\u043A\u0430\u0435\u0442 \u043F\u0435\u0440\u0441\u043F\u0435\u043A\u0442\u0438\u0432\u0443 \u0443\u043B\u0438\u0446\u044B, \u043D\u0430 \u0434\u0440\u0443\u0433\u043E\u043C \u0432\u0438\u0434\u043D\u044B \u0432\u043E\u0440\u043E\u0442\u0430, \u0441\u043E\u0431\u043E\u0440 \u0438 \u0440\u0443\u0438\u043D\u044B. \u0412 \u043F\u0440\u043E\u0441\u0432\u0435\u0442\u0435 \u043C\u0435\u0436\u0434\u0443 \u0434\u043E\u043C\u0430\u043C\u0438 \u0432\u044B\u0434\u0435\u043B\u044F\u0435\u0442\u0441\u044F \u0441\u0432\u0435\u0442\u043B\u044B\u0439 \u0441\u0438\u043B\u0443\u044D\u0442 \u0431\u0430\u0448\u043D\u0438.",["9eea9b1c4c","04def568fd","003337d281"],"9eea9b1c4c","\u0423\u043B\u0438\u0446\u0430 \u0441 \u0432\u0438\u0434\u043E\u043C \u043D\u0430 \u043A\u043E\u043B\u043E\u043A\u043E\u043B\u044C\u043D\u044E. \u0424\u043E\u0442\u043E\u0430\u0440\u0445\u0438\u0432 \u041D\u0430\u043D\u0441\u0435\u043D\u0430, \u0438\u044E\u043B\u044C 1925 \u0433\u043E\u0434\u0430."],["advert",1925,"\u041D\u0438\u043A\u043E\u043B\u044C\u0441\u043A\u0430\u044F","\u0421\u043E\u0431\u044B\u0442\u0438\u044F","\u0421\u0442\u0430\u0440\u044B\u0439 \u0430\u0434\u0440\u0435\u0441 \u0432 \u043E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u0438",-65,-370,7,"\u0423\u043B\u0438\u0446\u0430 \u0420\u043E\u0437\u044B \u041B\u044E\u043A\u0441\u0435\u043C\u0431\u0443\u0440\u0433","\u0421\u043E\u0432\u0440\u0435\u043C\u0435\u043D\u043D\u044B\u0439 \u043D\u043E\u043C\u0435\u0440 \u043D\u0435 \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D","\u041E\u0431\u044B\u0447\u043D\u043E\u0435 \u043E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u0435 \u0432 \u0441\u043F\u0440\u0430\u0432\u043E\u0447\u043D\u0438\u043A\u0435 \xAB\u0410\u0441\u0442\u0440\u0430\u0445\u0430\u043D\u044C \u0432 \u043A\u0430\u0440\u043C\u0430\u043D\u0435\xBB \u0441\u043E\u0445\u0440\u0430\u043D\u0438\u043B\u043E \u0430\u0434\u0440\u0435\u0441 \u043D\u0430 \u0443\u043B\u0438\u0446\u0435 \u0420\u043E\u0437\u044B \u041B\u044E\u043A\u0441\u0435\u043C\u0431\u0443\u0440\u0433, 11/8. \u0422\u0430\u043A \u0432 \u0441\u043E\u0432\u0435\u0442\u0441\u043A\u043E\u0435 \u0432\u0440\u0435\u043C\u044F \u043D\u0430\u0437\u044B\u0432\u0430\u043B\u0430\u0441\u044C \u041D\u0438\u043A\u043E\u043B\u044C\u0441\u043A\u0430\u044F.",["leaf3-396","nik","leaf3-399","sh102"],"leaf3-396","\u0420\u0435\u043A\u043B\u0430\u043C\u0430 \u0438\u0437 \u0441\u043F\u0440\u0430\u0432\u043E\u0447\u043D\u0438\u043A\u0430 \xAB\u0410\u0441\u0442\u0440\u0430\u0445\u0430\u043D\u044C \u0432 \u043A\u0430\u0440\u043C\u0430\u043D\u0435\xBB, 1925 \u0433\u043E\u0434."],["bridge",1925,"\u041A\u0443\u0442\u0443\u043C","\u0424\u043E\u0442\u043E\u0433\u0440\u0430\u0444\u0438\u0438","\u041F\u043E\u0434 \u043C\u043E\u0441\u0442\u043E\u043C \u043D\u0430 \u041A\u0443\u0442\u0443\u043C\u0435",820,-395,3,"\u041A\u0443\u0442\u0443\u043C","\u0422\u043E\u0447\u043A\u0430 \u0441\u044A\u0451\u043C\u043A\u0438 \u043D\u0435 \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D\u0430","\u041E\u0442 \u043F\u043E\u043B\u043E\u0433\u043E\u0433\u043E \u0431\u0435\u0440\u0435\u0433\u0430 \u0434\u043E\u0440\u043E\u0433\u0430 \u043F\u043E\u0434\u043D\u0438\u043C\u0430\u0435\u0442\u0441\u044F \u043A \u043C\u043E\u0441\u0442\u0443. \u0417\u0430 \u0435\u0433\u043E \u0430\u0440\u043A\u043E\u0439 \u043D\u0430 \u0444\u043E\u0442\u043E\u0433\u0440\u0430\u0444\u0438\u0438 1925 \u0433\u043E\u0434\u0430 \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u0434\u043B\u0438\u043D\u043D\u0430\u044F \u043F\u043E\u043B\u043E\u0441\u0430 \u0432\u043E\u0434\u044B. \u0415\u0449\u0451 \u0437\u0430 \u0442\u0440\u0438 \u0434\u0435\u0441\u044F\u0442\u0438\u043B\u0435\u0442\u0438\u044F \u0434\u043E \u044D\u0442\u043E\u0433\u043E \u0444\u043E\u0442\u043E\u0433\u0440\u0430\u0444\u044B \u0437\u0430\u043F\u0435\u0447\u0430\u0442\u043B\u0435\u043B\u0438 \u0434\u0440\u0443\u0433\u0443\u044E \u043F\u0440\u0438\u043C\u0435\u0442\u0443 \u041A\u0443\u0442\u0443\u043C\u0430 \u2014 \u0446\u0435\u043B\u044B\u0439 \u043B\u0435\u0441 \u0440\u044B\u0431\u0430\u0446\u043A\u0438\u0445 \u043C\u0430\u0447\u0442.",["leaf3-181","8ad35e2cd6","leaf3-183","sh94"],"leaf3-181","\u0412\u0438\u0434 \u043D\u0430 \u043C\u043E\u0441\u0442. \u0421\u043F\u0440\u0430\u0432\u043E\u0447\u043D\u0438\u043A \xAB\u0410\u0441\u0442\u0440\u0430\u0445\u0430\u043D\u044C \u0432 \u043A\u0430\u0440\u043C\u0430\u043D\u0435\xBB, 1925 \u0433\u043E\u0434."],["film",1975,"\u041D\u0438\u043A\u043E\u043B\u044C\u0441\u043A\u0430\u044F","\u041A\u0438\u043D\u043E","\xAB\u041D\u0435 \u043C\u043E\u0436\u0435\u0442 \u0431\u044B\u0442\u044C!\xBB",4,-366,11,"\u0424\u0438\u043E\u043B\u0435\u0442\u043E\u0432\u0430 / \u041D\u0438\u043A\u043E\u043B\u044C\u0441\u043A\u0430\u044F, 12/7","\u0423\u0437\u043D\u0430\u0432\u0430\u0435\u043C\u044B\u0439 \u0444\u0430\u0441\u0430\u0434","\u0412 \u043D\u043E\u0432\u0435\u043B\u043B\u0435 \xAB\u0417\u0430\u0431\u0430\u0432\u043D\u043E\u0435 \u043F\u0440\u0438\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435\xBB \u0410\u043D\u0430\u0442\u043E\u043B\u044C \u0438\u0434\u0451\u0442 \u043D\u0430 \u0442\u0430\u0439\u043D\u043E\u0435 \u0441\u0432\u0438\u0434\u0430\u043D\u0438\u0435. \u0417\u0430 \u0435\u0433\u043E \u0441\u043F\u0438\u043D\u043E\u0439 \u043F\u043E\u044F\u0432\u043B\u044F\u0435\u0442\u0441\u044F \u0443\u0433\u043B\u043E\u0432\u043E\u0439 \u0444\u0430\u0441\u0430\u0434 \u0431\u044B\u0432\u0448\u0438\u0445 \u0434\u043E\u0445\u043E\u0434\u043D\u044B\u0445 \u0434\u043E\u043C\u043E\u0432 \u0413\u0440\u0438\u0433\u043E\u0440\u044C\u0435\u0432\u0430. \u0421\u0435\u0433\u043E\u0434\u043D\u044F \u0437\u0434\u0435\u0441\u044C \u0442\u0435\u0430\u0442\u0440 \u043A\u0443\u043A\u043E\u043B. \u041D\u0430 \u043C\u043E\u043C\u0435\u043D\u0442 \u0441\u044A\u0451\u043C\u043E\u043A \u041D\u0438\u043A\u043E\u043B\u044C\u0441\u043A\u0430\u044F \u043D\u043E\u0441\u0438\u043B\u0430 \u0438\u043C\u044F \u0420\u043E\u0437\u044B \u041B\u044E\u043A\u0441\u0435\u043C\u0431\u0443\u0440\u0433. \u041A\u043E\u043C\u0435\u0434\u0438\u044F \u041B\u0435\u043E\u043D\u0438\u0434\u0430 \u0413\u0430\u0439\u0434\u0430\u044F \u0432\u044B\u0448\u043B\u0430 \u0432 1975 \u0433\u043E\u0434\u0443.",["localfilm","nik","71e2653094","sh102","leaf3-396"],"71e2653094","\u0422\u0430 \u0436\u0435 \u0443\u043B\u0438\u0446\u0430 \u0434\u043E 1917 \u0433\u043E\u0434\u0430. \u041D\u0430 \u043E\u0442\u043A\u0440\u044B\u0442\u043A\u0435 \u0434\u0440\u0443\u0433\u043E\u0439 \u043F\u0435\u0440\u0435\u043A\u0440\u0451\u0441\u0442\u043E\u043A, \u0441 \u042D\u0441\u043F\u043B\u0430\u043D\u0430\u0434\u043D\u043E\u0439."],["lapshin",1984,"\u0412\u0435\u0441\u044C \u0433\u043E\u0440\u043E\u0434","\u041A\u0438\u043D\u043E","\u0413\u0434\u0435 \u043D\u0430\u0445\u043E\u0434\u0438\u0442\u0441\u044F \u0423\u043D\u0447\u0430\u043D\u0441\u043A",null,null,0,"\u0410\u0441\u0442\u0440\u0430\u0445\u0430\u043D\u044C","\u0411\u0435\u0437 \u0442\u043E\u0447\u043D\u043E\u0439 \u043C\u0435\u0442\u043A\u0438","\u0412 \u0444\u0438\u043B\u044C\u043C\u0435 \u0410\u043B\u0435\u043A\u0441\u0435\u044F \u0413\u0435\u0440\u043C\u0430\u043D\u0430 \xAB\u041C\u043E\u0439 \u0434\u0440\u0443\u0433 \u0418\u0432\u0430\u043D \u041B\u0430\u043F\u0448\u0438\u043D\xBB \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0435 \u043F\u0440\u043E\u0438\u0441\u0445\u043E\u0434\u0438\u0442 \u0432 \u0432\u044B\u043C\u044B\u0448\u043B\u0435\u043D\u043D\u043E\u043C \u0423\u043D\u0447\u0430\u043D\u0441\u043A\u0435 1930-\u0445 \u0433\u043E\u0434\u043E\u0432. \u0417\u043D\u0430\u0447\u0438\u0442\u0435\u043B\u044C\u043D\u0443\u044E \u0447\u0430\u0441\u0442\u044C \u0444\u0438\u043B\u044C\u043C\u0430 \u0441\u043D\u044F\u043B\u0438 \u0432 \u0410\u0441\u0442\u0440\u0430\u0445\u0430\u043D\u0438. \u0414\u043E\u043C\u0430, \u0434\u0432\u043E\u0440\u044B \u0438 \u043F\u0435\u0440\u0435\u0443\u043B\u043A\u0438 \u043D\u0430 \u044D\u043A\u0440\u0430\u043D\u0435 \u0441\u0442\u0430\u043B\u0438 \u0443\u043B\u0438\u0446\u0430\u043C\u0438 \u0434\u0440\u0443\u0433\u043E\u0433\u043E \u0433\u043E\u0440\u043E\u0434\u0430.",["lap"],null],["opera",2011,"\u0422\u0435\u0430\u0442\u0440","\u0421\u043E\u0431\u044B\u0442\u0438\u044F","\u041F\u0435\u0440\u0432\u044B\u0439 \u043A\u043E\u043D\u0446\u0435\u0440\u0442 \u043D\u043E\u0432\u043E\u0433\u043E \u0442\u0435\u0430\u0442\u0440\u0430",1010,-1138,26,"\u041C\u0430\u0440\u0438\u0438 \u041C\u0430\u043A\u0441\u0430\u043A\u043E\u0432\u043E\u0439, 2","\u0417\u0434\u0430\u043D\u0438\u0435","27 \u043E\u043A\u0442\u044F\u0431\u0440\u044F 2011 \u0433\u043E\u0434\u0430 \u0432 \u043D\u043E\u0432\u043E\u043C \u0437\u0434\u0430\u043D\u0438\u0438 \u0410\u0441\u0442\u0440\u0430\u0445\u0430\u043D\u0441\u043A\u043E\u0433\u043E \u0442\u0435\u0430\u0442\u0440\u0430 \u043E\u043F\u0435\u0440\u044B \u0438 \u0431\u0430\u043B\u0435\u0442\u0430 \u0441\u043E\u0441\u0442\u043E\u044F\u043B\u0441\u044F \u043F\u0435\u0440\u0432\u044B\u0439 \u043A\u043E\u043D\u0446\u0435\u0440\u0442. \u0421\u0440\u0430\u0432\u043D\u0438\u0442\u0435 \u0435\u0433\u043E \u043F\u043E\u043B\u043E\u0436\u0435\u043D\u0438\u0435 \u0441 \u0438\u0441\u0442\u043E\u0440\u0438\u0447\u0435\u0441\u043A\u0438\u043C \u0446\u0435\u043D\u0442\u0440\u043E\u043C. \u041C\u0435\u0436\u0434\u0443 \u0442\u0435\u0430\u0442\u0440\u043E\u043C \u0438 \u043A\u0440\u0435\u043C\u043B\u0451\u043C \u043F\u0440\u043E\u0445\u043E\u0434\u0438\u0442 \u041A\u0443\u0442\u0443\u043C, \u043D\u0430 \u043A\u043E\u0442\u043E\u0440\u044B\u0439 \u043C\u044B \u0443\u0436\u0435 \u0441\u043C\u043E\u0442\u0440\u0435\u043B\u0438 \u0433\u043B\u0430\u0437\u0430\u043C\u0438 \u041F\u0430\u043B\u043B\u0430\u0441\u0430.",["new","kutum"],null]].map(([n,e,t,i,r,a,s,o,f,l,c,u,d,p])=>({id:n,y:e,place:t,tag:i,title:r,x:a,z:s,h:o,where:f,precision:l,text:c,refs:u,pic:d,legend:p}));var xa={ol11:["\u041F\u043E\u0441\u043E\u043B\u044C\u0441\u043A\u0438\u0439 \u043A\u043E\u0440\u0430\u0431\u043B\u044C \u043F\u0435\u0440\u0435\u0434 \u0410\u0441\u0442\u0440\u0430\u0445\u0430\u043D\u044C\u044E","\u0410\u0434\u0430\u043C \u041E\u043B\u0435\u0430\u0440\u0438\u0439",0,""],ol6:["\u0411\u0430\u043D\u0438 \u0438 \u043F\u043E\u0432\u0441\u0435\u0434\u043D\u0435\u0432\u043D\u043E\u0441\u0442\u044C \u043D\u0430 \u0412\u043E\u043B\u0433\u0435","\u0410\u0434\u0430\u043C \u041E\u043B\u0435\u0430\u0440\u0438\u0439",0,""],stre:["\u0410\u0441\u0442\u0440\u0430\u0445\u0430\u043D\u044C \u0433\u043B\u0430\u0437\u0430\u043C\u0438 \u043F\u0430\u0440\u0443\u0441\u043D\u043E\u0433\u043E \u043C\u0430\u0441\u0442\u0435\u0440\u0430","\u042F\u043D \u042F\u043D\u0441\u0435\u043D \u0421\u0442\u0440\u0435\u0439\u0441",0,""],fab:["\u0417\u0430\u043F\u0438\u0441\u043A\u0438 \u043E \u043F\u043E\u0445\u043E\u0434\u0435 \u0421\u0442\u0435\u043F\u0430\u043D\u0430 \u0420\u0430\u0437\u0438\u043D\u0430","\u041B\u044E\u0434\u0432\u0438\u0433 \u0424\u0430\u0431\u0440\u0438\u0446\u0438\u0443\u0441",0,""],indian:["\u0412 \u0433\u043E\u0441\u0442\u044F\u0445 \u0443 \u043A\u0443\u043F\u0446\u043E\u0432 \u0438\u0437 \u041C\u0443\u043B\u0442\u0430\u043D\u0430","\u041F\u0451\u0442\u0440 \u0421\u0438\u043C\u043E\u043D \u041F\u0430\u043B\u043B\u0430\u0441",302,"img/indian.webp"],kutum:["\u041F\u043E\u0435\u0437\u0434\u043A\u0430 \u0432\u0434\u043E\u043B\u044C \u041A\u0443\u0442\u0443\u043C\u0430","\u041F\u0451\u0442\u0440 \u0421\u0438\u043C\u043E\u043D \u041F\u0430\u043B\u043B\u0430\u0441",285,"img/kutum.webp"],dumas_street:["\u041A\u0430\u043A \u043A \u0432\u0435\u0447\u0435\u0440\u0443 \u043E\u0436\u0438\u0432\u0430\u043B\u0438 \u0443\u043B\u0438\u0446\u044B","\u0410\u043B\u0435\u043A\u0441\u0430\u043D\u0434\u0440 \u0414\u044E\u043C\u0430",343,"img/dumas_street.webp"],dumas_lune:["\u041F\u0435\u0440\u0435\u043F\u0440\u0430\u0432\u0430 \u043F\u0440\u0438 \u043B\u0443\u043D\u0435","\u0410\u043B\u0435\u043A\u0441\u0430\u043D\u0434\u0440 \u0414\u044E\u043C\u0430",422,"img/dumas_lune.webp"],book60:["\u041E \u0438\u043D\u0434\u0438\u0439\u0446\u0430\u0445, \u0432\u043E\u0434\u0432\u043E\u0440\u0438\u0432\u0448\u0438\u0445\u0441\u044F \u0432 \u0410\u0441\u0442\u0440\u0430\u0445\u0430\u043D\u0438","\u0410. \u041C. \u041F\u0430\u0432\u043B\u043E\u0432",0,"img/book60.webp"],book2a13:["\u041E \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0438 \u041F\u0435\u0442\u0440\u0430 \u0412\u0435\u043B\u0438\u043A\u043E\u0433\u043E \u0434\u043B\u044F \u0410\u0441\u0442\u0440\u0430\u0445\u0430\u043D\u0441\u043A\u043E\u0433\u043E \u043A\u0440\u0430\u044F","\u041D. \u0424. \u041B\u0435\u043E\u043D\u0442\u044C\u0435\u0432",0,"img/book2a13.webp"],kremmuseum:["\u0418\u0441\u0442\u043E\u0440\u0438\u044F \u043A\u0440\u0435\u043C\u043B\u044F","\u0410\u0441\u0442\u0440\u0430\u0445\u0430\u043D\u0441\u043A\u0438\u0439 \u043C\u0443\u0437\u0435\u0439-\u0437\u0430\u043F\u043E\u0432\u0435\u0434\u043D\u0438\u043A",0,""],tram:["\u0418\u0437 \u0438\u0441\u0442\u043E\u0440\u0438\u0438 \u044D\u043B\u0435\u043A\u0442\u0440\u043E\u0442\u0440\u0430\u043D\u0441\u043F\u043E\u0440\u0442\u0430","\u0410\u0441\u0442\u0440\u0430\u0445\u0430\u043D\u0441\u043A\u0438\u0439 \u043C\u0443\u0437\u0435\u0439-\u0437\u0430\u043F\u043E\u0432\u0435\u0434\u043D\u0438\u043A",0,""],localfilm:["\u0413\u0434\u0435 \u0441\u043D\u0438\u043C\u0430\u043B\u0438 \xAB\u041D\u0435 \u043C\u043E\u0436\u0435\u0442 \u0431\u044B\u0442\u044C!\xBB","\u0410\u0441\u0442\u0440\u0430\u0445\u0430\u043D\u0441\u043A\u0438\u0435 \u043D\u043E\u0432\u043E\u0441\u0442\u0438",0,""],lap:["\xAB\u041C\u043E\u0439 \u0434\u0440\u0443\u0433 \u0418\u0432\u0430\u043D \u041B\u0430\u043F\u0448\u0438\u043D\xBB","\u0421\u043F\u0440\u0430\u0432\u043E\u0447\u043D\u0430\u044F \u0441\u0442\u0430\u0442\u044C\u044F",0,""],raz:["\u0412\u043E\u0441\u0441\u0442\u0430\u043D\u0438\u0435 \u0420\u0430\u0437\u0438\u043D\u0430","\u0421\u043F\u0440\u0430\u0432\u043E\u0447\u043D\u0430\u044F \u0441\u0442\u0430\u0442\u044C\u044F",0,""],nik:["\u041D\u0438\u043A\u043E\u043B\u044C\u0441\u043A\u0430\u044F \u0443\u043B\u0438\u0446\u0430","\u0421\u043F\u0440\u0430\u0432\u043E\u0447\u043D\u0430\u044F \u0441\u0442\u0430\u0442\u044C\u044F",0,""],cat:["\u0423\u0441\u043F\u0435\u043D\u0441\u043A\u0438\u0439 \u0441\u043E\u0431\u043E\u0440","\u0421\u043F\u0440\u0430\u0432\u043E\u0447\u043D\u0430\u044F \u0441\u0442\u0430\u0442\u044C\u044F",0,""],krem:["\u0410\u0441\u0442\u0440\u0430\u0445\u0430\u043D\u0441\u043A\u0438\u0439 \u043A\u0440\u0435\u043C\u043B\u044C","\u0421\u043F\u0440\u0430\u0432\u043E\u0447\u043D\u0430\u044F \u0441\u0442\u0430\u0442\u044C\u044F",0,""],ind:["\u0418\u043D\u0434\u0438\u0439\u0441\u043A\u043E\u0435 \u0442\u043E\u0440\u0433\u043E\u0432\u043E\u0435 \u043F\u043E\u0434\u0432\u043E\u0440\u044C\u0435","\u0421\u043F\u0440\u0430\u0432\u043E\u0447\u043D\u0430\u044F \u0441\u0442\u0430\u0442\u044C\u044F",0,""],can:["\u041A\u0430\u043D\u0430\u043B \u0438\u043C\u0435\u043D\u0438 \u0412\u0430\u0440\u0432\u0430\u0446\u0438\u044F","\u0421\u043F\u0440\u0430\u0432\u043E\u0447\u043D\u0430\u044F \u0441\u0442\u0430\u0442\u044C\u044F",0,""],t1:["\u0410\u0441\u0442\u0440\u0430\u0445\u0430\u043D\u0441\u043A\u0438\u0439 \u0442\u0440\u0430\u043C\u0432\u0430\u0439","\u0421\u043F\u0440\u0430\u0432\u043E\u0447\u043D\u0430\u044F \u0441\u0442\u0430\u0442\u044C\u044F",0,""],new:["\u0422\u0435\u0430\u0442\u0440 \u043E\u043F\u0435\u0440\u044B \u0438 \u0431\u0430\u043B\u0435\u0442\u0430","\u0421\u043F\u0440\u0430\u0432\u043E\u0447\u043D\u0430\u044F \u0441\u0442\u0430\u0442\u044C\u044F",0,""],"0520501a5f":["\u0412\u043E\u0441\u0441\u0442\u0430\u043D\u0438\u0435 \u0420\u0430\u0437\u0438\u043D\u0430. \u041B\u0438\u0441\u0442 \u0438\u0437 \u0438\u0437\u0434\u0430\u043D\u0438\u044F \u0421\u0442\u0440\u0435\u0439\u0441\u0430","\u0410\u0432\u0442\u043E\u0440 \u043D\u0435 \u0443\u043A\u0430\u0437\u0430\u043D",0,"img/0520501a5f.webp"],f69cf095eb:["\u0410\u0441\u0442\u0440\u0430\u0445\u0430\u043D\u044C \u0441 \u0440\u0435\u043A\u0438. \u0418\u0437\u0434\u0430\u043D\u0438\u0435 \u0421\u0442\u0440\u0435\u0439\u0441\u0430","\u0410\u0432\u0442\u043E\u0440 \u043D\u0435 \u0443\u043A\u0430\u0437\u0430\u043D",0,"img/f69cf095eb.webp"],b1ee43cada:["\u041F\u043B\u0430\u043D \u0410\u0441\u0442\u0440\u0430\u0445\u0430\u043D\u0441\u043A\u043E\u0439 \u043A\u0440\u0435\u043F\u043E\u0441\u0442\u0438 \u0438 \u043E\u043A\u0440\u0435\u0441\u0442\u043D\u043E\u0441\u0442\u0435\u0439","\u0410\u0432\u0442\u043E\u0440 \u043D\u0435 \u0443\u043A\u0430\u0437\u0430\u043D",0,"img/b1ee43cada.webp"],c692391692:["\u041F\u043B\u0430\u043D \u0433\u043E\u0440\u043E\u0434\u0430 \u0410\u0441\u0442\u0440\u0430\u0445\u0430\u043D\u0438 1777 \u0433","\u0410\u0432\u0442\u043E\u0440 \u043D\u0435 \u0443\u043A\u0430\u0437\u0430\u043D",0,"img/c692391692.webp"],a403a67366:["\u041F\u043B\u0430\u043D \u0433\u043E\u0440\u043E\u0434\u0430. \u0418\u0437\u0434\u0430\u043D\u0438\u0435 \u0410. \u0418\u043B\u044C\u0438\u043D\u0430","\u0410. \u0410. \u0418\u043B\u044C\u0438\u043D",0,"img/a403a67366.webp"],d82e1dae4d:["\u041F\u043B\u0430\u043D \u0446\u0435\u043D\u0442\u0440\u0430\u043B\u044C\u043D\u043E\u0439 \u0447\u0430\u0441\u0442\u0438 \u0410\u0441\u0442\u0440\u0430\u0445\u0430\u043D\u0438","\u0413. \u0413. \u041C\u043E\u0441\u043A\u0432\u0438\u0447, \u0433\u0440\u0430\u0432\u0435\u0440. \u0437\u0430\u0432\u0435\u0434\u0435\u043D\u0438\u0435 \u0410. \u041D\u043E\u0432\u0430\u043A",0,"img/d82e1dae4d.webp"],"0ba69a78c6":["\u0416\u0430\u043D-\u041F\u044C\u0435\u0440 \u041C\u0443\u0430\u043D\u0435. \u0412\u0438\u0434 \u0410\u0441\u0442\u0440\u0430\u0445\u0430\u043D\u0438","Jean-Pierre Moynet",0,"img/0ba69a78c6.webp"],"04def568fd":["\u041A\u0440\u0435\u043C\u043B\u044C. \u0412\u043E\u0440\u043E\u0442\u0430, \u0441\u043E\u0431\u043E\u0440 \u0438 \u0440\u0443\u0438\u043D\u044B","\u0424\u0440\u0438\u0442\u044C\u043E\u0444 \u041D\u0430\u043D\u0441\u0435\u043D",0,"img/04def568fd.webp"],"9eea9b1c4c":["\u0423\u043B\u0438\u0446\u0430 \u0441 \u0432\u0438\u0434\u043E\u043C \u043D\u0430 \u043A\u043E\u043B\u043E\u043A\u043E\u043B\u044C\u043D\u044E","\u0424\u0440\u0438\u0442\u044C\u043E\u0444 \u041D\u0430\u043D\u0441\u0435\u043D",0,"img/9eea9b1c4c.webp"],"003337d281":["\u041D\u0430 \u0440\u044B\u043D\u043A\u0435","\u0424\u0440\u0438\u0442\u044C\u043E\u0444 \u041D\u0430\u043D\u0441\u0435\u043D",0,"img/003337d281.webp"],"71e2653094":["\u041F\u0435\u0440\u0435\u043A\u0440\u0435\u0441\u0442\u043E\u043A \u042D\u0441\u043F\u043B\u0430\u043D\u0430\u0434\u043D\u043E\u0439 \u0443\u043B \u041D\u0438\u043A\u043E\u043B\u044C\u0441\u043A\u043E\u0439 \u0443\u043B","\u0410\u0432\u0442\u043E\u0440 \u043D\u0435 \u0443\u043A\u0430\u0437\u0430\u043D",0,"img/71e2653094.webp"],"300f6e8fb5":["\u041F\u043B\u0430\u0446-\u043F\u0430\u0440\u0430\u0434\u043D\u0430\u044F \u043F\u043B\u043E\u0449\u0430\u0434\u044C","\u0425\u0443\u0434\u043E\u0436\u043D\u0438\u043A\u0438 \u0431\u0440\u0430\u0442\u044C\u044F \u0413. \u041D. \u0438 \u041D. \u041D. \u0427\u0435\u0440\u043D\u0435\u0446\u043E\u0432\u044B",0,"img/300f6e8fb5.webp"],"0bd505af28":["\u041F\u043B\u0430\u0446-\u043F\u0430\u0440\u0430\u0434\u043D\u0430\u044F \u043F\u043B\u043E\u0449\u0430\u0434\u044C 1864","\u0410\u0432\u0442\u043E\u0440 \u043D\u0435 \u0443\u043A\u0430\u0437\u0430\u043D",0,"img/0bd505af28.webp"],"4691a74daa":["\u0412\u0437\u044F\u0442\u0438\u0435 \u0410\u0441\u0442\u0440\u0430\u0445\u0430\u043D\u0438 \u0440\u0430\u0437\u0438\u043D\u0446\u0430\u043C\u0438 \u0432 1670 \u0433\u043E\u0434\u0443","Decker",0,"img/4691a74daa.webp"],e16362132e:["\u0410\u0441\u0442\u0440\u0430\u0445\u0430\u043D\u044C \u043F\u043E \u043E\u0440\u0438\u0433\u0438\u043D\u0430\u043B\u0443 \u0410\u0434\u0430\u043C\u0430 \u041E\u043B\u0435\u0430\u0440\u0438\u044F","\u041A\u043E\u0440\u043D\u0435\u043B\u0438\u0439 \u0434\u0435 \u0411\u0440\u0443\u0438\u043D (\u043F\u043E \u043E\u0440\u0438\u0433. \u0410\u0434\u0430\u043C\u0430 \u041E\u043B\u0435\u0430\u0440\u0438\u044F)",0,"img/e16362132e.webp"],"8ad35e2cd6":["\u0420\u044B\u0431\u0430\u0446\u043A\u0438\u0435 \u0441\u0443\u0434\u0430 \u043D\u0430 \u0440\u0435\u043A\u0435 \u041A\u0443\u0442\u0443\u043C\u0435. 1894 \u0433. \u0410\u0441\u0442\u0440\u0430\u0445\u0430\u043D\u044C.","\u0410\u0432\u0442\u043E\u0440 \u043D\u0435 \u0443\u043A\u0430\u0437\u0430\u043D",0,"img/8ad35e2cd6.webp"],"208d35a3f1":["\u0423\u0441\u043F\u0435\u043D\u0441\u043A\u0438\u0439 \u0441\u043E\u0431\u043E\u0440 \u0432 \u0410\u0441\u0442\u0440\u0430\u0445\u0430\u043D\u0438 (1894)","\u0410\u0432\u0442\u043E\u0440 \u043D\u0435 \u0443\u043A\u0430\u0437\u0430\u043D",0,"img/208d35a3f1.webp"],"3d6d267a27":["\u0418\u043B\u043B\u044E\u0441\u0442\u0440\u0438\u0440\u043E\u0432\u0430\u043D\u043D\u0430\u044F \u0410\u0441\u0442\u0440\u0430\u0445\u0430\u043D\u044C. \u041E\u0447\u0435\u0440\u043A\u0438 \u043F\u0440\u043E\u0448\u043B\u043E\u0433\u043E \u0438 \u043D\u0430\u0441\u0442\u043E\u044F\u0449\u0435\u0433\u043E","\u0410. \u041D. \u0428\u0442\u044B\u043B\u044C\u043A\u043E",0,""],"leaf3-181":["\u0420\u0435\u043A\u0430 \u041A\u0443\u0442\u0443\u043C. \u0412\u0438\u0434 \u043D\u0430 \u043C\u043E\u0441\u0442","\xAB\u0410\u0441\u0442\u0440\u0430\u0445\u0430\u043D\u044C \u0432 \u043A\u0430\u0440\u043C\u0430\u043D\u0435\xBB",181,"img/leaf3-181.webp"],"leaf3-183":["\u0412\u0430\u0440\u0432\u0430\u0446\u0438\u0435\u0432\u0441\u043A\u0438\u0439 \u043A\u0430\u043D\u0430\u043B \u0441 \u043B\u043E\u0434\u043A\u043E\u0439","\xAB\u0410\u0441\u0442\u0440\u0430\u0445\u0430\u043D\u044C \u0432 \u043A\u0430\u0440\u043C\u0430\u043D\u0435\xBB",183,"img/leaf3-183.webp"],"leaf3-396":["\u0420\u0435\u043A\u043B\u0430\u043C\u0430 \u043D\u0430 \u0443\u043B\u0438\u0446\u0435 \u0420\u043E\u0437\u044B \u041B\u044E\u043A\u0441\u0435\u043C\u0431\u0443\u0440\u0433, 11/8","\xAB\u0410\u0441\u0442\u0440\u0430\u0445\u0430\u043D\u044C \u0432 \u043A\u0430\u0440\u043C\u0430\u043D\u0435\xBB",396,"img/leaf3-396.webp"],"leaf3-399":["\u0421\u0445\u0435\u043C\u0430\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u043F\u043B\u0430\u043D \u0410\u0441\u0442\u0440\u0430\u0445\u0430\u043D\u0438 \u0441 \u0446\u0432\u0435\u0442\u043D\u043E\u0439 \u043B\u0435\u0433\u0435\u043D\u0434\u043E\u0439","\xAB\u0410\u0441\u0442\u0440\u0430\u0445\u0430\u043D\u044C \u0432 \u043A\u0430\u0440\u043C\u0430\u043D\u0435\xBB",399,"img/leaf3-399.webp"],"leaf3a27-72":["\u0421\u043E\u0431\u043E\u0440 \u0438 \u043A\u043E\u043B\u043E\u043A\u043E\u043B\u044C\u043D\u044F \u0432 \u043F\u0443\u0442\u0435\u0432\u043E\u0434\u0438\u0442\u0435\u043B\u0435","\u0410\u043B\u044C\u0431\u043E\u043C-\u043F\u0443\u0442\u0435\u0432\u043E\u0434\u0438\u0442\u0435\u043B\u044C \u041B. \u0414\u0435\u043A\u0440\u043E\u0437",72,"img/leaf3a27-72.webp"],"leaf3a27-78":["\u041F\u0430\u0440\u043E\u0445\u043E\u0434\u044B \u0410. \u0410. \u0417\u0435\u0432\u0435\u043A\u0435","\u0410\u043B\u044C\u0431\u043E\u043C-\u043F\u0443\u0442\u0435\u0432\u043E\u0434\u0438\u0442\u0435\u043B\u044C \u041B. \u0414\u0435\u043A\u0440\u043E\u0437",78,"img/leaf3a27-78.webp"],"leaf3a27-79":["\u041D\u0430 \u043F\u0440\u0438\u0441\u0442\u0430\u043D\u0438 \u0417\u0435\u0432\u0435\u043A\u0435 \u0432 \u0410\u0441\u0442\u0440\u0430\u0445\u0430\u043D\u0438","\u0410\u043B\u044C\u0431\u043E\u043C-\u043F\u0443\u0442\u0435\u0432\u043E\u0434\u0438\u0442\u0435\u043B\u044C \u041B. \u0414\u0435\u043A\u0440\u043E\u0437",79,"img/leaf3a27-79.webp"],"leafpallas-303":["\u0418\u043D\u0434\u0438\u0439\u0441\u043A\u0438\u0439 \u0434\u0432\u043E\u0440. \u0410\u043B\u0442\u0430\u0440\u044C, \u0442\u0430\u0431\u043B\u0438\u0446\u0430 VIII","\u041F. \u0421. \u041F\u0430\u043B\u043B\u0430\u0441. Travels\u2026, \u0442. I",303,"img/leafpallas-303.webp"],"leafpallas-305":["\u0418\u043D\u0434\u0438\u0439\u0441\u043A\u0438\u0439 \u0434\u0432\u043E\u0440. \u0421\u043E\u0431\u0440\u0430\u043D\u0438\u0435 \u043A\u0443\u043F\u0446\u043E\u0432, \u0442\u0430\u0431\u043B\u0438\u0446\u0430 IX","\u041F. \u0421. \u041F\u0430\u043B\u043B\u0430\u0441. Travels\u2026, \u0442. I",305,"img/leafpallas-305.webp"],sh45:["\u0412\u0438\u0434 \u043F\u043E \u0440\u0438\u0441\u0443\u043D\u043A\u0443 \u0410\u0434\u0430\u043C\u0430 \u041E\u043B\u0435\u0430\u0440\u0438\u044F, 1636","\u0410. \u041D. \u0428\u0442\u044B\u043B\u044C\u043A\u043E",45,""],sh48:["\u041F\u043B\u0430\u043D \u0433\u043E\u0440\u043E\u0434\u0430 \u0441 \u044D\u043A\u0441\u043F\u043B\u0438\u043A\u0430\u0446\u0438\u0435\u0439","\u0410. \u041D. \u0428\u0442\u044B\u043B\u044C\u043A\u043E",48,""],sh61:["\u0423\u0441\u043F\u0435\u043D\u0441\u043A\u0438\u0439 \u0441\u043E\u0431\u043E\u0440 \u0441 \u043F\u0440\u0435\u0436\u043D\u0435\u0439 \u043A\u043E\u043B\u043E\u043A\u043E\u043B\u044C\u043D\u0435\u0439","\u0410. \u041D. \u0428\u0442\u044B\u043B\u044C\u043A\u043E",61,""],sh71:["\u0413\u043E\u0441\u0442\u0438\u043D\u044B\u0439 \u0434\u0432\u043E\u0440 \u0441\u043E \u0441\u0442\u043E\u0440\u043E\u043D\u044B \u043A\u0440\u0435\u043C\u043B\u044F","\u0410. \u041D. \u0428\u0442\u044B\u043B\u044C\u043A\u043E",71,""],sh75:["\u041C\u043E\u0441\u043A\u043E\u0432\u0441\u043A\u0430\u044F \u0443\u043B\u0438\u0446\u0430 \u0438 \u0434\u043E\u043C \u0433\u0443\u0431\u0435\u0440\u043D\u0430\u0442\u043E\u0440\u0430","\u0410. \u041D. \u0428\u0442\u044B\u043B\u044C\u043A\u043E",75,""],sh88:["\u041A\u0443\u0442\u0443\u043C \u0438 \u0412\u043E\u0437\u0434\u0432\u0438\u0436\u0435\u043D\u0441\u043A\u0438\u0439 \u043C\u043E\u0441\u0442","\u0410. \u041D. \u0428\u0442\u044B\u043B\u044C\u043A\u043E",88,""],sh94:["\u041D\u0430\u0431\u0435\u0440\u0435\u0436\u043D\u0430\u044F \u041A\u0443\u0442\u0443\u043C\u0430. \u0412\u0438\u0434 \u0441 \u0421\u0430\u043F\u043E\u0436\u043D\u0438\u043A\u043E\u0432\u0430 \u043C\u043E\u0441\u0442\u0430","\u0410. \u041D. \u0428\u0442\u044B\u043B\u044C\u043A\u043E",94,""],sh101:["\u0421\u0442\u0440\u0435\u043B\u043A\u0430. \u0412\u0438\u0434 \u0441 \u041A\u043E\u043C\u043C\u0435\u0440\u0447\u0435\u0441\u043A\u043E\u0433\u043E \u043C\u043E\u0441\u0442\u0430","\u0410. \u041D. \u0428\u0442\u044B\u043B\u044C\u043A\u043E",101,""],sh102:["\u041D\u0438\u043A\u043E\u043B\u044C\u0441\u043A\u0430\u044F \u0443\u043B\u0438\u0446\u0430 \u043D\u0430 \u041A\u043E\u0441\u0435","\u0410. \u041D. \u0428\u0442\u044B\u043B\u044C\u043A\u043E",102,""],sh105:["\u041F\u0440\u0438\u0441\u0442\u0430\u043D\u044C \u043E\u0431\u0449\u0435\u0441\u0442\u0432\u0430 \xAB\u0421\u0430\u043C\u043E\u043B\u0451\u0442\xBB","\u0410. \u041D. \u0428\u0442\u044B\u043B\u044C\u043A\u043E",105,""],sh106:["\u041F\u0440\u0438\u0441\u0442\u0430\u043D\u044C \u043E\u0431\u0449\u0435\u0441\u0442\u0432\u0430 \xAB\u041A\u0430\u0432\u043A\u0430\u0437 \u0438 \u041C\u0435\u0440\u043A\u0443\u0440\u0438\u0439\xBB","\u0410. \u041D. \u0428\u0442\u044B\u043B\u044C\u043A\u043E",106,""],sh119:["\u0412\u0430\u0440\u0432\u0430\u0446\u0438\u0435\u0432\u0441\u043A\u0438\u0439 \u043A\u0430\u043D\u0430\u043B","\u0410. \u041D. \u0428\u0442\u044B\u043B\u044C\u043A\u043E",119,""]};var zc=[["path",{d:"M12 5v14"}],["path",{d:"m19 12-7 7-7-7"}]];var kc=[["path",{d:"m12 19-7-7 7-7"}],["path",{d:"M19 12H5"}]];var Vc=[["path",{d:"M5 12h14"}],["path",{d:"m12 5 7 7-7 7"}]];var Hc=[["path",{d:"m5 12 7-7 7 7"}],["path",{d:"M12 19V5"}]];var Gc=[["path",{d:"M12 5v16"}],["path",{d:"M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z"}]];var Wc=[["path",{d:"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z"}],["circle",{cx:"12",cy:"13",r:"3"}]];var qc=[["path",{d:"M10 5V3"}],["path",{d:"M14 5V3"}],["path",{d:"M15 21v-3a3 3 0 0 0-6 0v3"}],["path",{d:"M18 3v8"}],["path",{d:"M18 5H6"}],["path",{d:"M22 11H2"}],["path",{d:"M22 9v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9"}],["path",{d:"M6 3v8"}]];var Xc=[["path",{d:"m15 18-6-6 6-6"}]];var Yc=[["path",{d:"m9 18 6-6-6-6"}]];var Zc=[["path",{d:"M10 9h4"}],["path",{d:"M12 7v5"}],["path",{d:"M14 21v-3a2 2 0 0 0-4 0v3"}],["path",{d:"m18 9 3.52 2.147a1 1 0 0 1 .48.854V19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-6.999a1 1 0 0 1 .48-.854L6 9"}],["path",{d:"M6 21V7a1 1 0 0 1 .376-.782l5-3.999a1 1 0 0 1 1.249.001l5 4A1 1 0 0 1 18 7v14"}]];var bs=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5"}],["path",{d:"M12 17h.01"}]];var Jc=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 6v6h4"}]];var Kc=[["path",{d:"M14.086 18.412A2 2 0 0 1 12.67 19H5v-7.672a2 2 0 0 1 .586-1.414L11.75 3.75a6 6 0 1 1 8.49 8.49z"}],["path",{d:"M16 8 2 22"}],["path",{d:"M17.488 15H9"}]];var $c=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M7 3v18"}],["path",{d:"M3 7.5h4"}],["path",{d:"M3 12h18"}],["path",{d:"M3 16.5h4"}],["path",{d:"M17 3v18"}],["path",{d:"M17 7.5h4"}],["path",{d:"M17 16.5h4"}]];var jc=[["path",{d:"M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0"}],["path",{d:"M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0"}],["path",{d:"M16 17h4"}],["path",{d:"M4 13h4"}]];var Qc=[["path",{d:"M2 7v10"}],["path",{d:"M6 5v14"}],["rect",{width:"12",height:"18",x:"10",y:"3",rx:"2"}]];var eu=[["path",{d:"M10 18v-7"}],["path",{d:"M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z"}],["path",{d:"M14 18v-7"}],["path",{d:"M18 18v-7"}],["path",{d:"M3 22h18"}],["path",{d:"M6 18v-7"}]];var tu=[["path",{d:"M13 13.74a2 2 0 0 1-2 0L2.5 8.87a1 1 0 0 1 0-1.74L11 2.26a2 2 0 0 1 2 0l8.5 4.87a1 1 0 0 1 0 1.74z"}],["path",{d:"m20 14.285 1.5.845a1 1 0 0 1 0 1.74L13 21.74a2 2 0 0 1-2 0l-8.5-4.87a1 1 0 0 1 0-1.74l1.5-.845"}]];var nu=[["path",{d:"m16 6 4 14"}],["path",{d:"M12 6v14"}],["path",{d:"M8 8v12"}],["path",{d:"M4 4v16"}]];var iu=[["line",{x1:"2",x2:"5",y1:"12",y2:"12"}],["line",{x1:"19",x2:"22",y1:"12",y2:"12"}],["line",{x1:"12",x2:"12",y1:"2",y2:"5"}],["line",{x1:"12",x2:"12",y1:"19",y2:"22"}],["circle",{cx:"12",cy:"12",r:"7"}],["circle",{cx:"12",cy:"12",r:"3"}]];var ru=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"}],["circle",{cx:"12",cy:"10",r:"3"}]];var au=[["path",{d:"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"}],["path",{d:"M15 5.764v15"}],["path",{d:"M9 3.236v15"}]];var su=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]];var ou=[["path",{d:"M8 3v3a2 2 0 0 1-2 2H3"}],["path",{d:"M21 8h-3a2 2 0 0 1-2-2V3"}],["path",{d:"M3 16h3a2 2 0 0 1 2 2v3"}],["path",{d:"M16 21v-3a2 2 0 0 1 2-2h3"}]];var lu=[["path",{d:"M5 12h14"}]];var fu=[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"}]];var cu=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1"}]];var uu=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"}]];var du=[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]];var hu=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]];var pu=[["path",{d:"M15 12h-5"}],["path",{d:"M15 8h-5"}],["path",{d:"M19 17V5a2 2 0 0 0-2-2H4"}],["path",{d:"M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3"}]];var mu=[["path",{d:"m21 21-4.34-4.34"}],["circle",{cx:"11",cy:"11",r:"8"}]];var xu=[["path",{d:"M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04z"}],["path",{d:"M20.7 3.3 9.34 14.66"}]];var gu=[["path",{d:"M12 2v2"}],["path",{d:"M12 9.189V13"}],["path",{d:"M19 12V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6"}],["path",{d:"M19.38 19A11.6 11.6 0 0 0 21 13l-8.188-3.639a2 2 0 0 0-1.624 0L3 13.001a11.6 11.6 0 0 0 2.81 7.76"}],["path",{d:"M2 20c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1s1.2 1 2.5 1c2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"}]];var _u=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 2v2"}],["path",{d:"M12 20v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"m17.66 17.66 1.41 1.41"}],["path",{d:"M2 12h2"}],["path",{d:"M20 12h2"}],["path",{d:"m6.34 17.66-1.41 1.41"}],["path",{d:"m19.07 4.93-1.41 1.41"}]];var Kl=[["rect",{width:"16",height:"16",x:"4",y:"3",rx:"2"}],["path",{d:"M4 11h16"}],["path",{d:"M12 3v8"}],["path",{d:"m8 19-2 3"}],["path",{d:"m18 22-2-3"}],["path",{d:"M8 15h.01"}],["path",{d:"M16 15h.01"}]];var vu=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]];var Dr=window.cityData,p_={Maximize:su,Minimize:ou,RotateCcw:hu,Send:xu,Footprints:jc,Map:au,BookOpen:Gc,Library:nu,Search:mu,Plus:du,Minus:lu,Moon:fu,Sun:_u,LocateFixed:iu,CircleHelp:bs,ArrowUp:Hc,ArrowDown:zc,ArrowLeft:kc,ArrowRight:Vc,Play:uu,Pause:cu,X:vu,ChevronRight:Yc,ChevronLeft:Xc,Clock3:Jc,Layers2:tu,Castle:qc,Film:$c,Camera:Wc,Feather:Kc,Church:Zc,Ship:gu,TramFront:Kl,Landmark:eu,MapPin:ru,ScrollText:pu,GalleryHorizontalEnd:Qc};function ht(n,e=18){return'<svg width="'+e+'" height="'+e+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+p_[n].map(([t,i])=>"<"+t+" "+Object.entries(i).map(([r,a])=>r+'="'+a+'"').join(" ")+" />").join("")+"</svg>"}var xe=n=>document.querySelector(n),ya=n=>[...document.querySelectorAll(n)],ir=(n,e)=>xe(n).innerHTML=e,Cn=(n,e,t)=>Math.max(e,Math.min(t,n)),Di=n=>Yn.find(e=>e.id===(n==="painting"?"kutum1894":n)),rr=()=>innerWidth<=800,Es=matchMedia("(prefers-reduced-motion: reduce)").matches;for(let n of ya("[data-i]"))n.outerHTML=ht(n.dataset.i);var cn=xe("#city"),Bn,un=!1;try{Bn=$h(cn,Dr)}catch{un=!0;let e=cn.cloneNode();cn.replaceWith(e),cn=e,Bn=ip(cn,Dr);for(let t of ya('[data-mode]:not([data-mode="map"]),#compass'))t.hidden=!0}var Cs=()=>un?{x:0,z:30,yaw:0,angle:1.5707,d:1280,h:0,map:!0}:{x:rr()?151:134,z:rr()?25:39,yaw:.71,angle:.238,d:Math.max(260,185*innerHeight/innerWidth),h:28,walk:!1,map:!1},ie=Cs(),qt=2026,sn=null,yu=1858,$l=!1,Ts=null;var Zn="\u0412\u0441\u0435",pi=xe("#panel"),Mu=xe("#content"),ar="",ef=!0,ws=null,ga=!Es,jl=0,rn=null,tr,Jn=!1,xn=0,nr=0;function Rs(){return{x:rr()?539:400,z:83,yaw:-.065,angle:ie.map?1.57075:.716,d:Math.max(1180,(ie.map&&!un?2640:rr()?2090:1920)*innerHeight/innerWidth),h:0,walk:!1,map:ie.map}}function _a(n){xe("#marks").hidden=!0,rn&&(rn.dispose(),Bn.invalidate(),rn=null),document.body.classList.remove("wide-screen"),Jn=!1,nr=0,xn=0,n&&!un&&(Kn(),an=null,va.clear(),Ur=0,tr={yaw:0,height:0,zoom:1},sn.id==="white"&&(Bn.setYear(qt),Es&&(xn=18)),rn=sn.id==="white"?{render:g_,dispose(){}}:np(Bn.rend,sn),Jn=!Es,xe("#hint").hidden=!0),xe("#watch").hidden=!rn,document.body.classList.toggle("showing",!!rn),xe("#watchAgain")&&(xe("#watchAgain").hidden=!!rn),Ps(),Tt()}var tf=document.createElement("div");tf.id="marks";document.querySelector(".vignette").after(tf);var m_=[[-34,99,"\u041A\u0440\u0435\u043C\u043B\u044C"],[633,30,"\u0411\u0435\u043B\u044B\u0439 \u0433\u043E\u0440\u043E\u0434"],...wn.filter(n=>n[2]).map(([n,e])=>[n,e,""])],x_=m_.map(([n,e,t])=>{let i=document.createElement("span");return i.textContent=t,i.className=t?"district":"tower",tf.append(i),{el:i,x:n,z:e,label:t}});function op(n,e=18){if(tf.hidden=!n,!!n)for(let[t,{el:i,x:r,z:a,label:s}]of x_.entries()){let o=Bn.pos(r,a,s?9:24);i.hidden=!o||t>1&&e<10+(t-2)*.704||t===1&&e<3,i.hidden||(i.style.left=o[0]+"px",i.style.top=o[1]+"px")}}function g_(n,e,t){let i=e.w,r=e.h,a=i/r,s=-.28+n*.018+t.yaw,o=Cn(.612+t.height,.18,1.42),f=Cn(n/16,0,1);f=f*f*(3-2*f);let l=t.zoom*(640+(Math.max(1010,1940/a)-640)*f)*innerHeight/r,c=(innerWidth/2-e.x-i/2)*l*.89/innerHeight,u=(innerHeight/2-e.y-r/2)*l*.89/innerHeight/Math.sin(o);Bn.render({x:180+218*f+Math.cos(s)*c+Math.sin(s)*u,z:41-Math.sin(s)*c+Math.cos(s)*u,d:l,yaw:s,angle:o,h:6,map:!1,walk:!1},n*1e3,!1),op(!0,n)}function Ps(){let n=document.body.classList.contains("wide-screen");function e(t,i,r){let a=xe(t);a.innerHTML=ht(i),a.title=r,a.setAttribute("aria-label",r)}e("#expand",n?"Minimize":"Maximize",n?"\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u0440\u0430\u0441\u0441\u043A\u0430\u0437":"\u0421\u043A\u0440\u044B\u0442\u044C \u0440\u0430\u0441\u0441\u043A\u0430\u0437"),e("#replay",Jn?"Pause":xn>=18?"RotateCcw":"Play",Jn?"\u041F\u0430\u0443\u0437\u0430":xn>=18?"\u0421\u043D\u0430\u0447\u0430\u043B\u0430":"\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C")}function __(n){if(document.hidden||!xe("#library").hidden){nr=0;return}Jn&&nr&&(xn=Math.min(18,xn+Math.min(.65,Math.max(0,n-nr)/1e3))),nr=n,xn>=18&&Jn&&(Jn=!1,Ps());let e=xe("#screen").getBoundingClientRect();rn.render(xn,{x:e.left,y:e.top,w:e.width,h:e.height},tr);let t=Qh[sn.id][Math.min(2,Math.floor(xn/6))];xe("#caption").textContent!==t&&(xe("#caption").textContent=t),xe("#seconds").textContent="0:"+String(Math.floor(xn)).padStart(2,"0")+" / 0:18",xe("#seek").value=xn,Jn&&(jl=setTimeout(Tt,Math.max(5,38-(performance.now()-n))))}xe("#seek").oninput=n=>{xn=+n.target.value,Jn=!1,nr=0,Ps(),Tt()};xe("#replay").onclick=()=>{xn>=18&&(xn=0),Jn=!Jn,nr=0,Ps(),Tt()};xe("#leave").onclick=()=>_a(!1);xe("#expand").onclick=()=>{document.body.classList.toggle("wide-screen"),Ps(),Tt()};var Ql=()=>ci(qt)&&ie.d>=990&&Math.hypot(ie.x-400,ie.z-83)<600;xe("#walls").onclick=()=>{Kn(),Ql()?Fr(Di("white")):gn(Rs())};var lp=!1,Ur=0,Su=0,rp=0,va=new Set,an=null,hi=new Map,ap,sp=n=>n===2026?"\u0421\u0435\u0433\u043E\u0434\u043D\u044F":n,v_={white:"Castle",kutum1894:"Camera",lapshin:"Film",wood:"Castle",stone:"Castle",salute:"Ship",trade:"Ship",razin:"ScrollText",domes:"Church",india:"Landmark",bees:"Feather",river:"Feather",canal:"Ship",square:"Landmark",moon:"Feather",photo:"Camera",pier:"Ship",nik:"BookOpen",tram:"TramFront",clock:"Clock3",nansen:"Camera",bridge:"Camera",advert:"ScrollText",film:"Film",opera:"Landmark"},fp={white:"\u0411\u0435\u043B\u044B\u0439 \u0433\u043E\u0440\u043E\u0434 \xB7 1722",kutum1894:"\u041A\u0443\u0442\u0443\u043C \xB7 1894",razin:"\u0420\u0430\u0437\u0438\u043D\u0446\u044B \xB7 1670",film:"\xAB\u041D\u0435 \u043C\u043E\u0436\u0435\u0442 \u0431\u044B\u0442\u044C!\xBB",domes:"\u0423\u0441\u043F\u0435\u043D\u0441\u043A\u0438\u0439 \u0441\u043E\u0431\u043E\u0440",bees:"\u0414\u044E\u043C\u0430 \xB7 1858",nansen:"\u0424\u043E\u0442\u043E \xB7 1925",salute:"\u041E\u043B\u0435\u0430\u0440\u0438\u0439 \xB7 1636",india:"\u041F\u0430\u043B\u043B\u0430\u0441 \xB7 1793",clock:"\u0427\u0430\u0441\u044B \xB7 1912",stone:"\u041A\u0440\u0430\u0441\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430",tram:"\u0422\u0440\u0430\u043C\u0432\u0430\u0439 \xB7 1900",pier:"\u041F\u0440\u0438\u0441\u0442\u0430\u043D\u044C \xB7 1890",photo:"\u041F\u043B\u043E\u0449\u0430\u0434\u044C \xB7 1864",wood:"\u041A\u0440\u0435\u043F\u043E\u0441\u0442\u044C \xB7 1558",moon:"\u041D\u0430 \u0412\u043E\u043B\u0433\u0435 \xB7 1858",bridge:"\u041A\u0443\u0442\u0443\u043C \xB7 1925",nik:"\u041D\u0438\u043A\u043E\u043B\u044C\u0441\u043A\u0430\u044F \xB7 1896"},y_=Yn.filter(n=>n.x!=null).map(n=>{let e=document.createElement("button");return e.title=n.title+" \xB7 "+n.y,e.className="pin",e.setAttribute("aria-label",e.title),e.innerHTML=ht(v_[n.id]||"MapPin",17)+"<span></span>",e.lastChild.textContent=fp[n.id]||n.title,e.onclick=()=>Fr(n),xe("#points").append(e),{s:n,b:e}});function M_(){let n=xe("#walls"),e=Ql()?"\u0421\u0435\u043C\u044C \u0432\u043E\u0440\u043E\u0442":"\u0412\u0441\u044F \u043A\u0440\u0435\u043F\u043E\u0441\u0442\u044C";!n.hidden&&n.dataset.action!==e&&(n.dataset.action=e,n.innerHTML=ht("Castle",17)+e);let t=[],i=innerWidth,r=innerHeight,a=rr(),s=a&&r>550?140:110,o=[sn?.id,En.find(l=>l[0]===qt)?.[3],"razin","film","bees","nansen","stone","pier","clock","tram","domes","india","bridge","moon"],f=l=>o.includes(l.id)?o.indexOf(l.id):100;for(let{s:l,b:c}of y_.sort((u,d)=>f(u.s)-f(d.s))){let S=function(){c.hidden=!0};if(ie.walk&&Math.hypot(l.x-ie.x,l.z-ie.z)>130){c.hidden=!0;continue}if(Ql()&&!sn&&l.place!=="\u0412\u043E\u043B\u0433\u0430"){c.hidden=!0;continue}let u=Bn.pos(l.x,l.z,ie.map?0:l.h),d=sn===l;if(!u||l.y>qt||t.length>=(a?3:ie.map?14:7)||!ef&&!d){c.hidden=!0;continue}let p=u[0],x=u[1]-45;!d&&!a&&!ie.map&&l.id==="film"&&Math.abs(p/i-.68)<.06&&Math.abs(ie.d-260)<40?(p+=i*.105,c.style.setProperty("--shift",-i*.105+"px")):c.style.removeProperty("--shift");let g=d||(!a||t.length===0)&&t.length<(ie.map?6:3)&&fp[l.id],m=g?c.lastChild.textContent.length*3.4+29:20,h=pi.hidden?xe("#era").getBoundingClientRect().top-54:a?pi.offsetTop-49:r-180;!d&&!ie.map&&Math.abs(p/i-.53)<.108&&x/r>.27&&x/r<.66&&ie.d<410&&qt>=1710||p<m+9||p>i-m-(x>r*.25&&x<r*.6?70:12)||x<s||x>h||t.some(([b,y,R])=>Math.abs(b-p)<R+m+24&&Math.abs(x-y)<76)?S():(c.hidden=!1,c.classList.toggle("chosen",d),c.classList.toggle("wide",!!g),c.lastChild.hidden=!g,c.style.left=p+"px",c.style.top=u[1]+"px",t.push([p,x,m]))}xe("#compass svg").style.transform="rotate("+-ie.yaw+"rad)"}function wu(n,e=3300){clearTimeout(ap),xe("#hint").textContent=n,xe("#hint").hidden=!1,ap=setTimeout(()=>xe("#hint").hidden=!0,e)}function Tt(){Su||(Su=requestAnimationFrame(S_))}function S_(n){Su=0;let e=Math.min(.09,(n-rp)/1e3);if(rp=n,clearTimeout(jl),rn){__(n);return}if(an){let t=Cn((n-an.t)/an.duration,0,1);t=t*t*(3-2*t);for(let i of["x","z","yaw","angle","d","h"])ie[i]=an.from[i]*(1-t)+an.to[i]*t;t<1?Tt():an=null}if(va.size||Ur){let t=(...s)=>+s.some(o=>va.has(o)),i=e*(ie.walk?12:ie.d*.57),r=Ur+t("KeyW","ArrowUp")-t("KeyS","ArrowDown"),a=t("KeyD","ArrowRight")-t("KeyA","ArrowLeft");ie.x+=(Math.cos(ie.yaw)*a-Math.sin(ie.yaw)*r)*i,ie.z-=(Math.sin(ie.yaw)*a+Math.cos(ie.yaw)*r)*i,Tt()}ie.x=Cn(ie.x,-4900,5500),ie.z=Cn(ie.z,-5300,5900),Bn.setYear(qt),Bn.render(ie,n,ga),M_(),op(ci(qt)&&ie.d>=990&&(pi.hidden||sn?.id==="white")&&Math.hypot(ie.x-400,ie.z-83)<1100),clearTimeout(jl),ga&&!un&&!ie.map&&ie.d<=850&&!document.hidden&&xe("#library").hidden&&(jl=setTimeout(Tt,Math.max(1,38-(performance.now()-n))))}function gn(n,e=!0){let t={...ie,...n},i={...ie};t.yaw=i.yaw+Math.atan2(Math.sin(t.yaw-i.yaw),Math.cos(t.yaw-i.yaw)),!e||ie.map!==t.map||ie.walk!==t.walk||Es||un?(ie=t,an=null):an={to:t,from:i,t:performance.now(),duration:580},cp(),Tt()}function cp(){let n=ie.map?"map":ie.walk?"walk":"fly";ya("nav button").forEach(e=>{e.classList.toggle("active",e.dataset.mode===n),e.setAttribute("aria-pressed",String(e.dataset.mode===n))}),xe("#steps").hidden=!ie.walk,Ur=0}function b_(n){if(Kn(),an&&(ie=an.to),an=null,n==="map"&&gn({...ie,map:!0,walk:!1,angle:1.57078,h:0,d:Math.max(ie.d,1570),yaw:0},!1),n==="fly"&&gn({...ie,map:!1,walk:!1,h:16,angle:.39,d:Cn(ie.d*.46,260,850),yaw:.75},!1),n==="walk"){let e=Ql()||Math.hypot(ie.x-130,ie.z-39)<145||qt<1817&&Math.hypot(ie.x-100,ie.z)<770?{x:298,z:42.6,yaw:1.56}:{x:ie.x+Math.sin(ie.yaw)*45,z:ie.z+Math.cos(ie.yaw)*45,yaw:ie.yaw};gn({...e,angle:-.114,d:0,h:0,map:!1,walk:!0},!1),wu("\u0421\u043C\u043E\u0442\u0440\u0438\u0442\u0435 \u0432\u043E\u043A\u0440\u0443\u0433 \u043F\u0430\u043B\u044C\u0446\u0435\u043C \u0438\u043B\u0438 \u043C\u044B\u0448\u044C\u044E. \u0428\u0430\u0433\u0430\u0439\u0442\u0435 \u0441\u0442\u0440\u0435\u043B\u043A\u0430\u043C\u0438 \u0438\u043B\u0438 WASD.")}}function Is(n){if(rn){tr.zoom=Cn(tr.zoom*n,.57,1.67),Tt();return}an=null,Kn(),ie.walk?(ie.x+=Math.sin(ie.yaw)*(n>1?6:-6),ie.z+=Math.cos(ie.yaw)*(n>1?6:-6)):ie.d=Cn(ie.d*n,ie.map?170:55,ie.map?8200:4400),Tt()}function Kn(){Ts&&(clearInterval(Ts),Ts=null,ir("#play",ht("Play")),xe("#play").title="\u0421\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u0441\u043C\u0435\u043D\u0443 \u044D\u043F\u043E\u0445",xe("#play").setAttribute("aria-label",xe("#play").title))}function Tu(n,e=!0){let t=qt;qt=n,n!==2026&&(yu=n);let i=En.find(s=>s[0]===n),r=En.findLastIndex(s=>s[0]<=n);ir("#eyebrow",n===2026?"\u0421\u0435\u0433\u043E\u0434\u043D\u044F \xB7 \u0410\u0441\u0442\u0440\u0430\u0445\u0430\u043D\u044C":n+" \u0433\u043E\u0434 \xB7 "+(sn?.tag||"\u0418\u0441\u0442\u043E\u0440\u0438\u044F \u0433\u043E\u0440\u043E\u0434\u0430")),xe("h1").textContent=i?.[1]||sn?.title||"\u0410\u0441\u0442\u0440\u0430\u0445\u0430\u043D\u044C",xe("#subtitle").textContent=i?.[2]||sn?.where||Yn.find(s=>s.y===n)?.title||"";let a=i?r:r+.5;xe("#scale").dataset.middle=i?"":String(n),xe("#scale").style.setProperty("--pct",a*100/(En.length-1)+"%"),ya("#scale button").forEach((s,o)=>{if(s.dataset.current=String(n),s.className=o===r&&i?"active":o<=r?"past":"",s.setAttribute("aria-pressed",String(s.className==="active")),e&&o===r){let f=xe("#scroller");f.scrollTo({left:s.offsetLeft+46-f.clientWidth/2,behavior:t===n||Es?"instant":"smooth"})}}),xe("#walls").hidden=!ci(n),ir("#read",un?"\u0427\u0438\u0442\u0430\u0442\u044C \u0438\u0441\u0442\u043E\u0440\u0438\u044E"+ht("ArrowRight",17):ht("Play",15)+(n===2026?"\u0421\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u0438\u0441\u0442\u043E\u0440\u0438\u0438":"\u0421\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u0441\u0446\u0435\u043D\u0443")),ir("#swap",ht("Layers2",16)+(n===2026?"\u0421\u0440\u0430\u0432\u043D\u0438\u0442\u044C \u0441 "+yu:"\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u0441\u0435\u0433\u043E\u0434\u043D\u044F")),Tt()}function nf(n){try{history.replaceState(null,"",location.pathname+location.search+(n?"#"+n:""))}catch{}}function Ui(n,e=!1,t=!1){e||Kn();let i=qt===2026&&Math.abs(ie.d-Cs().d)<1&&Math.abs(ie.x-Cs().x)<1;Fi(!1),Tu(n),nf(n===2026?"":n),ci(n)&&i&&!e&&!t&&gn(Rs(),!1)}for(let[n,e]of En){let t=document.createElement("button");t.innerHTML="<span>"+sp(n)+"</span>",t.title=e,t.setAttribute("aria-label",sp(n)+" \xB7 "+e),t.onclick=()=>Ui(n),xe("#scale").append(t)}xe("#play").onclick=()=>{if(Ts){Kn();return}let n=En.findLastIndex(t=>t[0]<=qt);function e(){n=(n+1)%En.length,Ui(En[n][0],!0),n===En.length-1&&Kn()}Ts=setInterval(e,4700),ir("#play",ht("Pause")),xe("#play").title="\u041E\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C \u043F\u043E\u043A\u0430\u0437",xe("#play").setAttribute("aria-label",xe("#play").title),e()};xe("#swap").onclick=()=>Ui(qt===2026?yu:2026,!1,!0);xe("#read").onclick=()=>{Zn="\u0412\u0441\u0435",Fr(qt===2026?Yn[0]:Di(En.find(n=>n[0]===qt)?.[3])||Yn.find(n=>n.y===qt))};for(let n of ya("[data-mode]"))n.onclick=()=>b_(n.dataset.mode);xe("#home").onclick=()=>{Kn(),Fi(),gn(Cs())};xe("#brand").onclick=()=>{Ui(2026),gn(Cs())};xe("#night").onclick=()=>{$l=!$l,ir("#night",ht($l?"Sun":"Moon")),Bn.light($l),Tt()};xe("#zoomIn").onclick=()=>Is(.75);xe("#zoomOut").onclick=()=>Is(1.33);xe("#compass").onclick=()=>gn({yaw:0});function Fi(n=!0){if(rn&&_a(!1),sn?.id==="white"&&n&&gn(Rs(),!1),(sn||ar==="list")&&nf(qt===2026?"":qt),pi.hidden=!0,document.body.classList.remove("panel-open"),sn=null,ar="",ef=!0,n&&ws&&ws.y===qt){let e=ws.view;ws=null,gn(e)}ws=null,Tt()}function rf(n,e,t){rn&&_a(!1),Kn(),ar=n,pi.hidden=!1,pi.classList.toggle("tall",n!=="story"),document.body.classList.add("panel-open"),ir("#backList",e),Mu.innerHTML=t,Mu.scrollTop=0,Tt()}var As=n=>String(n??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;"),up=n=>'<button class="item" data-story="'+n.id+'"><b>'+n.y+"</b><span>"+n.title+"<small>"+n.place+" \xB7 "+n.tag+"</small></span>"+ht("ChevronRight",16)+"</button>",dp=()=>Yn.filter(n=>Zn==="\u0412\u0441\u0435"||n.tag===Zn);function Ls(){nf("stories"),sn=null,ef=!0,rf("list",ht("BookOpen")+" \u0418\u0441\u0442\u043E\u0440\u0438\u0438 \u0433\u043E\u0440\u043E\u0434\u0430",'<h2>\u041F\u0440\u043E\u0433\u0443\u043B\u043A\u0430 \u0432\u043E \u0432\u0440\u0435\u043C\u0435\u043D\u0438</h2><p class="minor">\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0442\u0435\u043C\u0443 \u0438\u043B\u0438 \u043F\u0440\u043E\u0439\u0434\u0438\u0442\u0435 \u0432\u0435\u0441\u044C \u043F\u0443\u0442\u044C \u043E\u0442 \u043F\u0435\u0440\u0432\u043E\u0439 \u043A\u0440\u0435\u043F\u043E\u0441\u0442\u0438 \u0434\u043E \u043E\u0442\u043A\u0440\u044B\u0442\u0438\u044F \u0442\u0435\u0430\u0442\u0440\u0430.</p><div class="options">'+["\u0412\u0441\u0435","\u0421\u0432\u0438\u0434\u0435\u0442\u0435\u043B\u0438","\u0424\u043E\u0442\u043E\u0433\u0440\u0430\u0444\u0438\u0438","\u0413\u043E\u0440\u043E\u0434","\u0421\u043E\u0431\u044B\u0442\u0438\u044F","\u041A\u0438\u043D\u043E"].map(n=>'<button data-tag="'+n+'" class="'+(n===Zn?"active":"")+'">'+n+"</button>").join("")+'</div><div style="margin-top:10px">'+dp().map(up).join("")+'</div><button class="cta" data-lib="">\u0412\u0435\u0441\u044C \u0430\u0440\u0445\u0438\u0432 '+ht("ArrowRight")+"</button>")}function w_(n){if(n.id==="white"){let c=Rs();if(rr())c.z+=c.d*(c.map?.16:.33);else{let u=innerWidth-pi.getBoundingClientRect().right-88;c.d=Math.max(1070,(c.map&&!un?2420:1830)*innerHeight/Math.max(310,u)),c.x=400-(pi.getBoundingClientRect().right-70)*.5*c.d*(c.map&&!un?.73:un?1:.89)/innerHeight}gn(c,!1);return}let e=ie.map,t=rr(),i=e?Cn(ie.d,640,2460):n.x==null?2350:n.id==="wood"||n.id==="stone"?680:n.place==="\u0412\u043E\u043B\u0433\u0430"?580:t?340:311,r=e?0:n.place==="\u0412\u043E\u043B\u0433\u0430"?-2.13:.76,a=e?1.57077:n.h>35?.25:.47,s=t?0:pi.offsetWidth*.53/innerHeight*i*.913,o=t?i*(e?.16:.33):0,f=(n.x??0)-Math.cos(r)*s+Math.sin(r)*o,l=(n.z??0)+Math.sin(r)*s+Math.cos(r)*o;gn({x:f,z:l,yaw:r,angle:a,d:i,h:e?0:n.h*.56,map:e,walk:!1},!1)}function Fr(n){if(!n)return;Zn!=="\u0412\u0441\u0435"&&Zn!==n.tag&&(Zn="\u0412\u0441\u0435"),sn=n,ef=!1,nf(n.id);let e=dp(),t=e.indexOf(n),i=Yn.filter(f=>f.place===n.place),r=i.length>1&&n.x!=null?'<h3>\u0417\u0434\u0435\u0441\u044C \u0432 \u0434\u0440\u0443\u0433\u0438\u0435 \u0433\u043E\u0434\u044B</h3><div class="options">'+i.map(f=>'<button title="'+f.title+'" data-story="'+f.id+'" class="'+(f===n?"active":"")+'">'+f.y+"</button>").join("")+"</div>":"",a=f=>{let[l,c,u]=xa[f];return'<button class="item ref" data-lib="'+f+'">'+ht("BookOpen",16)+"<span>"+As(l)+"<small>"+As(c)+(u?" \xB7 \u043B\u0438\u0441\u0442 "+u:"")+"</small></span>"+ht("ChevronRight",16)+"</button>"},s=n.pic&&xa[n.pic]?.[3]?'<figure><button data-lib="'+n.pic+'"><img alt="'+n.legend+'" src="'+xa[n.pic][3]+'"></button><figcaption>'+n.legend+"</figcaption></figure>":"",o='<div class="next"><button data-story="'+e[(t+e.length-1)%e.length].id+'">'+ht("ArrowLeft",15)+' \u041D\u0430\u0437\u0430\u0434</button><button data-story="'+e[(t+1)%e.length].id+'">'+(t===e.length-1?"\u0421 \u043D\u0430\u0447\u0430\u043B\u0430":"\u0414\u0430\u043B\u044C\u0448\u0435")+" "+ht("ArrowRight",15)+"</button></div>";rf("story",ht("ChevronLeft",15)+(Zn==="\u0412\u0441\u0435"?"\u0412\u0441\u0435 \u0438\u0441\u0442\u043E\u0440\u0438\u0438":Zn)+" \xB7 "+(t+1)+" \u0438\u0437 "+e.length,'<div class="label">'+n.y+" \xB7 "+n.tag+(un?"":" \xB7 \u0420\u0435\u043A\u043E\u043D\u0441\u0442\u0440\u0443\u043A\u0446\u0438\u044F")+"</div><h2>"+n.title+'</h2><div class="minor">'+ht("MapPin",14)+" "+n.where+"</div>"+(un?"":'<button id="watchAgain" class="cta">'+ht("Play",14)+" \u0421\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u0441\u0446\u0435\u043D\u0443</button>")+"<p>"+n.text+'</p><button class="source" data-lib="'+n.refs[0]+'">'+ht("BookOpen",15)+" "+As(xa[n.refs[0]][0])+"</button>"+o+r+s+"<h3>\u041E\u0442\u043A\u0443\u0434\u0430 \u043C\u044B \u044D\u0442\u043E \u0437\u043D\u0430\u0435\u043C</h3>"+n.refs.map(a).join("")+(n.pic&&!xa[n.pic]?.[3]&&!n.refs.includes(n.pic)?a(n.pic):"")+'<button class="cta" id="compare">'+ht("Layers2",15)+" \u0421\u0440\u0430\u0432\u043D\u0438\u0442\u044C \u0441 \u0441\u0435\u0433\u043E\u0434\u043D\u044F\u0448\u043D\u0438\u043C \u0432\u0438\u0434\u043E\u043C</button>"),Tu(n.y),w_(n),un||(xe("#watchAgain").onclick=()=>_a(!0),_a(!0)),xe("#compare").onclick=()=>{Ui(2026),wu("\u0421\u0435\u0433\u043E\u0434\u043D\u044F \xB7 "+n.where)}}xe("#backList").onclick=()=>ar==="story"?Ls():Fi();xe("#stories").onclick=()=>{ar==="list"?Fi():(Zn="\u0412\u0441\u0435",Ls())};xe("#close").onclick=()=>Fi();Mu.addEventListener("click",n=>{if(n.target.id==="geo-save"){n.preventDefault();let t=document.createElement("a");t.href=URL.createObjectURL(new Blob([JSON.stringify(Dr)],{type:"application/json"})),t.download="Astrakhan-OSM-ODbL.json",t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),2e3);return}let e=n.target.closest("button")?.dataset;if(e){if(e.story)Fr(Di(e.story));else if(e.tag)Zn=e.tag,Ls();else if("lib"in e)hp(e.lib);else if(e.pos){let[t,i]=e.pos.split(",").map(Number);Ui(2026),gn({x:t,z:i,d:ie.map?980:275,walk:!1,h:ie.map?0:7,angle:ie.map?1.57078:.64}),wu(e.label,4600)}}});function hp(n=""){Kn(),nr=0;let e=xe("#library");e.hidden=!1;let t=e.querySelector("iframe");t?t.contentWindow.postMessage({openRecord:n},"*"):(t=document.createElement("iframe"),t.title="\u0418\u0441\u0442\u043E\u0440\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u0430\u0440\u0445\u0438\u0432 \u0410\u0441\u0442\u0440\u0430\u0445\u0430\u043D\u0438",e.append(t),t.src="archive.html#"+encodeURIComponent(n)),t.focus()}xe("#archive").onclick=()=>hp();window.addEventListener("message",n=>{n.source===xe("#library iframe")?.contentWindow&&(n.data==="close-archive"&&(xe("#library").hidden=!0,cn.focus(),Tt()),n.data?.goStory&&(xe("#library").hidden=!0,Fr(Di(n.data.goStory))))});var bu=n=>n.toLowerCase().replaceAll("\u0451","\u0435").replace(/[^a-zа-я0-9]+/g," ").replace(/\b(улица|ул)\b/g,"").trim(),T_=[...Dr.n,...Dr.s,...Dr.a.map(([n,e,t,i])=>[Dr.q[n]+" "+e,t,i])].map(([n,e,t])=>[n,e,t,bu(n)]);function pp(){if(ar==="search"){Fi();return}rf("search",ht("Search")+" \u041D\u0430\u0439\u0442\u0438 \u0432 \u0433\u043E\u0440\u043E\u0434\u0435",'<input type="search" aria-label="\u0410\u0434\u0440\u0435\u0441, \u043C\u0435\u0441\u0442\u043E \u0438\u043B\u0438 \u0441\u043E\u0431\u044B\u0442\u0438\u0435" id="term" placeholder="\u041D\u0430\u043F\u0440\u0438\u043C\u0435\u0440, \u041D\u0438\u043A\u043E\u043B\u044C\u0441\u043A\u0430\u044F, 7"><div id="results"></div>');let n=xe("#term");n.oninput=()=>{let e=bu(n.value),t=e.split(" ").filter(s=>!["\u0443\u043B\u0438\u0446\u0430","\u0443\u043B","\u0434\u043E\u043C","\u0434"].includes(s)),i=e?Yn.filter(s=>t.every(o=>bu(s.title+" "+s.where+" "+s.place+" "+s.text+" "+s.y).includes(o))):["razin","india","bees","film"].map(Di),r=[],a=new Set;if(e.length>1)for(let[s,o,f,l]of T_)!a.has(s)&&t.every(c=>/^\d+$/.test(c)?l.split(" ").includes(c):l.includes(c))&&(r.push([s,o,f]),a.add(s));r.sort((s,o)=>s[0].length-o[0].length),ir("#results",(i.length?"<h3>"+(e?"\u0418\u0441\u0442\u043E\u0440\u0438\u0438":"\u041F\u043E\u043F\u0443\u043B\u044F\u0440\u043D\u044B\u0435 \u0438\u0441\u0442\u043E\u0440\u0438\u0438")+"</h3>"+i.slice(0,6).map(up).join(""):"")+(r.length?"<h3>\u041D\u0430 \u0441\u043E\u0432\u0440\u0435\u043C\u0435\u043D\u043D\u043E\u0439 \u043A\u0430\u0440\u0442\u0435</h3>"+r.slice(0,30).map(([s,o,f])=>'<button class="item" data-label="'+As(s)+'" data-pos="'+o+","+f+'">'+ht("MapPin")+As(s)+"</button>").join(""):"")+(!r.length&&!i.length?"<p>\u0421\u043E\u0432\u043F\u0430\u0434\u0435\u043D\u0438\u0439 \u043D\u0435\u0442. \u041C\u043E\u0436\u043D\u043E \u043F\u0440\u043E\u0432\u0435\u0440\u0438\u0442\u044C \u0441\u0442\u0430\u0440\u043E\u0435 \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u0432 \u043A\u043D\u0438\u0433\u0430\u0445.</p>":"")+'<button class="cta" data-lib="">\u041F\u043E\u0438\u0441\u043A \u0432 \u0430\u0440\u0445\u0438\u0432\u0435 '+ht("ArrowRight",16)+"</button>")},n.oninput(),n.focus()}xe("#search").onclick=pp;xe("#help").onclick=xe("#accuracy").onclick=()=>{if(ar==="help"){Fi();return}rf("help",ht("CircleHelp")+" \u041E \u043F\u0440\u043E\u0435\u043A\u0442\u0435",'<h2>\u041A\u0430\u043A \u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u0433\u043E\u0440\u043E\u0434</h2><h3>\u041E\u0434\u0438\u043D \u0440\u0430\u043A\u0443\u0440\u0441, \u0440\u0430\u0437\u043D\u044B\u0435 \u0433\u043E\u0434\u044B</h3><p>\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0433\u043E\u0434 \u043D\u0430 \u0448\u043A\u0430\u043B\u0435. \u041A\u043D\u043E\u043F\u043A\u0430 \u0441\u0440\u0430\u0432\u043D\u0435\u043D\u0438\u044F \u043F\u0435\u0440\u0435\u043A\u043B\u044E\u0447\u0430\u0435\u0442 \u043C\u0435\u0436\u0434\u0443 \u043F\u0440\u043E\u0448\u043B\u044B\u043C \u0438 \u0441\u0435\u0433\u043E\u0434\u043D\u044F\u0448\u043D\u0438\u043C \u0432\u0438\u0434\u043E\u043C. \u0422\u0440\u0435\u0443\u0433\u043E\u043B\u044C\u043D\u0438\u043A \u0437\u0430\u043F\u0443\u0441\u043A\u0430\u0435\u0442 \u0441\u043C\u0435\u043D\u0443 \u044D\u043F\u043E\u0445 \u0441 \u043F\u0430\u0443\u0437\u043E\u0439 \u0432 \u043D\u0435\u0441\u043A\u043E\u043B\u044C\u043A\u043E \u0441\u0435\u043A\u0443\u043D\u0434. \u0420\u0430\u0441\u0441\u0442\u043E\u044F\u043D\u0438\u044F \u043C\u0435\u0436\u0434\u0443 \u0434\u0430\u0442\u0430\u043C\u0438 \u0443\u0441\u043B\u043E\u0432\u043D\u044B.</p><h3>\u0418\u0441\u0442\u043E\u0440\u0438\u0438</h3><p>\u041E\u0442\u043A\u0440\u043E\u0439\u0442\u0435 \u043C\u0435\u0442\u043A\u0443 \u0438\u043B\u0438 \u0432\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0440\u0430\u0441\u0441\u043A\u0430\u0437 \u0438\u0437 \u0441\u043F\u0438\u0441\u043A\u0430. \u041E\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u0435 \u0441\u0446\u0435\u043D\u0443 \u0438 \u043F\u043E\u0432\u0435\u0440\u043D\u0438\u0442\u0435 \u0435\u0451 \u043F\u0430\u043B\u044C\u0446\u0435\u043C \u0438\u043B\u0438 \u043C\u044B\u0448\u044C\u044E. \u041A\u043D\u043E\u043F\u043A\u0430 \xAB\u041A \u043C\u0435\u0441\u0442\u0443\xBB \u0432\u043E\u0437\u0432\u0440\u0430\u0449\u0430\u0435\u0442 \u043D\u0430 \u0443\u043B\u0438\u0446\u0443. \u041F\u043E\u0434 \u0440\u0430\u0441\u0441\u043A\u0430\u0437\u043E\u043C \u0432\u044B \u043D\u0430\u0439\u0434\u0451\u0442\u0435 \u0441\u0442\u0430\u0440\u044B\u0435 \u0432\u0438\u0434\u044B \u0433\u043E\u0440\u043E\u0434\u0430 \u0438 \u0437\u0430\u043F\u0438\u0441\u0438 \u043E\u0447\u0435\u0432\u0438\u0434\u0446\u0435\u0432.</p><button class="cta" data-lib="\u0424\u043E\u0442\u043E\u0433\u0440\u0430\u0444\u0438\u0438">\u0421\u0442\u0430\u0440\u044B\u0435 \u0444\u043E\u0442\u043E\u0433\u0440\u0430\u0444\u0438\u0438 '+ht("ArrowRight",16)+"</button><h3>\u041D\u0430\u0432\u0438\u0433\u0430\u0446\u0438\u044F</h3><p>"+(un?"\u041E\u0442\u043A\u0440\u044B\u0442\u0430 \u043F\u043B\u043E\u0441\u043A\u0430\u044F \u0441\u0445\u0435\u043C\u0430, \u0442\u0430\u043A \u043A\u0430\u043A WebGL 2 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D. ":"")+'\u041F\u043E\u0442\u044F\u043D\u0438\u0442\u0435 \u043C\u044B\u0448\u044C\u044E \u0434\u043B\u044F \u043F\u043E\u0432\u043E\u0440\u043E\u0442\u0430, \u0437\u0430\u0436\u043C\u0438\u0442\u0435 Shift \u0434\u043B\u044F \u043F\u0435\u0440\u0435\u043C\u0435\u0449\u0435\u043D\u0438\u044F. \u0412 \u0440\u0435\u0436\u0438\u043C\u0435 \xAB\u041A\u0430\u0440\u0442\u0430\xBB \u043F\u0440\u043E\u0441\u0442\u043E \u0442\u044F\u043D\u0438\u0442\u0435 \u0437\u0430 \u043F\u043B\u0430\u043D. \u041F\u0440\u0438\u0431\u043B\u0438\u0436\u0430\u0439\u0442\u0435 \u043A\u043E\u043B\u0451\u0441\u0438\u043A\u043E\u043C \u0438\u043B\u0438 \u0434\u0432\u0443\u043C\u044F \u043F\u0430\u043B\u044C\u0446\u0430\u043C\u0438. \u0414\u043B\u044F \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u044F \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0439\u0442\u0435 \u0441\u0442\u0440\u0435\u043B\u043A\u0438 \u0438\u043B\u0438 WASD. \u041A\u043D\u043E\u043F\u043A\u0430 \u0441 \u043F\u0440\u0438\u0446\u0435\u043B\u043E\u043C \u0432\u0435\u0440\u043D\u0451\u0442 \u043A \u043A\u0440\u0435\u043C\u043B\u044E.</p><button class="cta" data-lib="\u041A\u0430\u0440\u0442\u044B">\u041F\u043B\u0430\u043D\u044B \u0433\u043E\u0440\u043E\u0434\u0430 '+ht("ArrowRight",16)+'</button><p class="minor">\u0414\u0430\u043D\u043D\u044B\u0435 \xA9 <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">\u0443\u0447\u0430\u0441\u0442\u043D\u0438\u043A\u0438 OpenStreetMap</a>, ODbL. \u0412\u044B\u0433\u0440\u0443\u0437\u043A\u0430 <a href="https://download.geofabrik.de/russia/south-fed-district/" target="_blank" rel="noopener">Geofabrik</a>. <a href="#" id="geo-save">\u0421\u043A\u0430\u0447\u0430\u0442\u044C \u043F\u0440\u043E\u0438\u0437\u0432\u043E\u0434\u043D\u0443\u044E \u0431\u0430\u0437\u0443</a>. \u0413\u0440\u0430\u0444\u0438\u043A\u0430 Three.js, Earcut \u0438 Lucide. \u0428\u0440\u0438\u0444\u0442\u044B Lora \u0438 Manrope.</p>')};cn.onpointerdown=n=>{rr()&&!pi.hidden&&ar!=="story"&&Fi(),Kn(),an=null,cn.setPointerCapture(n.pointerId),hi.set(n.pointerId,[n.clientX,n.clientY]),lp=n.shiftKey||n.button!==0};cn.onpointermove=n=>{let e=hi.get(n.pointerId);if(!e)return;let t=n.clientX-e[0],i=n.clientY-e[1];if(hi.set(n.pointerId,[n.clientX,n.clientY]),hi.size>1){let[r,a]=[...hi].find(([f])=>f!==n.pointerId)[1],s=Math.hypot(r-e[0],a-e[1]),o=Math.hypot(r-n.clientX,a-n.clientY);s>5&&o>5&&(rn||!ie.walk)&&Is(s/o)}if(rn){hi.size===1&&(tr.yaw=Cn(tr.yaw-t*.004,-.82,.82),tr.height=Cn(tr.height+i*.002,-.09,.61)),Tt();return}if(lp||ie.map||hi.size>1){let r=(ie.walk?26:ie.d)*.9/innerHeight/hi.size,a=i/Math.max(.4,Math.sin(ie.angle));ie.x-=(t*Math.cos(ie.yaw)+a*Math.sin(ie.yaw))*r,ie.z-=(-t*Math.sin(ie.yaw)+a*Math.cos(ie.yaw))*r}else ie.yaw+=t*(ie.walk?.005:-.005),ie.angle=Cn(ie.angle+i*(ie.walk?-.004:.004),ie.walk?-1.15:.048,1.42);Tt()};cn.onpointerup=cn.onlostpointercapture=cn.onpointercancel=n=>hi.delete(n.pointerId);cn.oncontextmenu=n=>n.preventDefault();cn.addEventListener("wheel",n=>{n.preventDefault(),Is(Math.exp(Cn(n.deltaY*.00125,-.48,.48)))},{passive:!1});cn.ondblclick=()=>Is(.67);for(let n of ya("[data-dir]"))n.onpointerdown=e=>{an=null,n.setPointerCapture(e.pointerId),Ur=+n.dataset.dir,Tt()},n.onpointerup=n.onpointercancel=n.onlostpointercapture=()=>Ur=0;window.addEventListener("keydown",n=>{if(n.key==="Escape"){xe("#library").hidden?rn?_a(!1):Fi():(xe("#library").hidden=!0,Tt());return}if(!(n.target.tagName==="INPUT"||!xe("#library").hidden)){if(n.code==="Slash"){n.preventDefault(),pp();return}if(rn){n.code==="Space"&&n.target.tagName!=="BUTTON"&&(n.preventDefault(),xe("#replay").click());return}["KeyW","KeyS","KeyA","KeyD","ArrowUp","ArrowDown","ArrowRight","ArrowLeft"].includes(n.code)&&(n.preventDefault(),an=null,va.add(n.code),Tt())}});window.addEventListener("keyup",n=>va.delete(n.code));window.onblur=()=>{Ur=0,va.clear(),hi.clear()};window.addEventListener("resize",()=>{Bn.resize(),Tt()});document.addEventListener("visibilitychange",Tt);xe("#live").hidden=un;xe("#live").onclick=()=>{ga=!ga,mp(),Tt()};function mp(){let n=xe("#live");n.innerHTML=ht(ga?"Pause":"Play",17),n.title=ga?"\u041E\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u0435 \u043D\u0430 \u0443\u043B\u0438\u0446\u0430\u0445":"\u041E\u0436\u0438\u0432\u0438\u0442\u044C \u0443\u043B\u0438\u0446\u044B",n.setAttribute("aria-label",n.title)}mp();cp();Tu(2026);var Lr=decodeURIComponent(location.hash.slice(1));Di(Lr)?Fr(Di(Lr)):En.some(n=>n[0]===+Lr)||Yn.some(n=>n.y===+Lr)?(Ui(+Lr),ci(+Lr)&&gn(Rs(),!1)):Lr==="stories"&&Ls();window.addEventListener("hashchange",()=>{let n=decodeURIComponent(location.hash.slice(1));Di(n)?Fr(Di(n)):n==="stories"?Ls():En.some(e=>e[0]===+n)||Yn.some(e=>e.y===+n)?Ui(+n):Ui(2026)});})();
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
lucide/dist/esm/icons/maximize.mjs:
lucide/dist/esm/icons/minimize.mjs:
lucide/dist/esm/icons/minus.mjs:
lucide/dist/esm/icons/moon.mjs:
lucide/dist/esm/icons/pause.mjs:
lucide/dist/esm/icons/play.mjs:
lucide/dist/esm/icons/plus.mjs:
lucide/dist/esm/icons/rotate-ccw.mjs:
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
