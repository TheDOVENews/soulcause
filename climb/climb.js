function lr(r){if(r===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return r}function fm(r,t){r.prototype=Object.create(t.prototype),r.prototype.constructor=r,r.__proto__=t}var si={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},Ma={duration:.5,overwrite:!1,delay:0},gu,wn,Ye,Ti=1e8,Ne=1/Ti,lu=Math.PI*2,Iy=lu/4,Dy=0,dm=Math.sqrt,Ly=Math.cos,Ny=Math.sin,dn=function(t){return typeof t=="string"},nn=function(t){return typeof t=="function"},hr=function(t){return typeof t=="number"},Gl=function(t){return typeof t>"u"},$i=function(t){return typeof t=="object"},ri=function(t){return t!==!1},_u=function(){return typeof window<"u"},Dl=function(t){return nn(t)||dn(t)},pm=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},Rn=Array.isArray,Uy=/random\([^)]+\)/g,Oy=/,\s*/g,rm=/(?:-?\.?\d|\.)+/gi,yu=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Ms=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,eu=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,xu=/[+-]=-?[.\d]+/,Fy=/[^,'"\[\]\s]+/gi,ky=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Ke,Yi,cu,vu,di={},Ol={},mm,gm=function(t){return(Ol=oo(t,di))&&Pn},Wl=function(t,e){return console.warn("Invalid property",t,"set to",e,"Missing plugin? gsap.registerPlugin()")},wa=function(t,e){return!e&&console.warn(t)},_m=function(t,e){return t&&(di[t]=e)&&Ol&&(Ol[t]=e)||di},Sa=function(){return 0},By={suppressEvents:!0,isStart:!0,kill:!1},Ll={suppressEvents:!0,kill:!1},zy={suppressEvents:!0},bu={},Hr=[],hu={},ym,ni={},nu={},sm=30,Nl=[],Mu="",wu=function(t){var e=t[0],n,i;if($i(e)||nn(e)||(t=[t]),!(n=(e._gsap||{}).harness)){for(i=Nl.length;i--&&!Nl[i].targetTest(e););n=Nl[i]}for(i=t.length;i--;)t[i]&&(t[i]._gsap||(t[i]._gsap=new Au(t[i],n)))||t.splice(i,1);return t},Gr=function(t){return t._gsap||wu(Ei(t))[0]._gsap},Su=function(t,e,n){return(n=t[e])&&nn(n)?t[e]():Gl(n)&&t.getAttribute&&t.getAttribute(e)||n},Wn=function(t,e){return(t=t.split(",")).forEach(e)||t},rn=function(t){return Math.round(t*1e5)/1e5||0},Je=function(t){return Math.round(t*1e7)/1e7||0},ws=function(t,e){var n=e.charAt(0),i=parseFloat(e.substr(2));return t=parseFloat(t),n==="+"?t+i:n==="-"?t-i:n==="*"?t*i:t/i},Vy=function(t,e){for(var n=e.length,i=0;t.indexOf(e[i])<0&&++i<n;);return i<n},Fl=function(){var t=Hr.length,e=Hr.slice(0),n,i;for(hu={},Hr.length=0,n=0;n<t;n++)i=e[n],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},Tu=function(t){return!!(t._initted||t._startAt||t.add)},xm=function(t,e,n,i){Hr.length&&!wn&&Fl(),t.render(e,n,i||!!(wn&&e<0&&Tu(t))),Hr.length&&!wn&&Fl()},vm=function(t){var e=parseFloat(t);return(e||e===0)&&(t+"").match(Fy).length<2?e:dn(t)?t.trim():t},bm=function(t){return t},pi=function(t,e){for(var n in e)n in t||(t[n]=e[n]);return t},Hy=function(t){return function(e,n){for(var i in n)i in e||i==="duration"&&t||i==="ease"||(e[i]=n[i])}},oo=function(t,e){for(var n in e)t[n]=e[n];return t},om=function r(t,e){for(var n in e)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(t[n]=$i(e[n])?r(t[n]||(t[n]={}),e[n]):e[n]);return t},kl=function(t,e){var n={},i;for(i in t)i in e||(n[i]=t[i]);return n},xa=function(t){var e=t.parent||Ke,n=t.keyframes?Hy(Rn(t.keyframes)):pi;if(ri(t.inherit))for(;e;)n(t,e.vars.defaults),e=e.parent||e._dp;return t},Gy=function(t,e){for(var n=t.length,i=n===e.length;i&&n--&&t[n]===e[n];);return n<0},Mm=function(t,e,n,i,s){n===void 0&&(n="_first"),i===void 0&&(i="_last");var o=t[i],a;if(s)for(a=e[s];o&&o[s]>a;)o=o._prev;return o?(e._next=o._next,o._next=e):(e._next=t[n],t[n]=e),e._next?e._next._prev=e:t[i]=e,e._prev=o,e.parent=e._dp=t,e},Xl=function(t,e,n,i){n===void 0&&(n="_first"),i===void 0&&(i="_last");var s=e._prev,o=e._next;s?s._next=o:t[n]===e&&(t[n]=o),o?o._prev=s:t[i]===e&&(t[i]=s),e._next=e._prev=e.parent=null},Wr=function(t,e){t.parent&&(!e||t.parent.autoRemoveChildren)&&t.parent.remove&&t.parent.remove(t),t._act=0},xs=function(t,e){if(t&&(!e||e._end>t._dur||e._start<0))for(var n=t;n;)n._dirty=1,n=n.parent;return t},Wy=function(t){for(var e=t.parent;e&&e.parent;)e._dirty=1,e.totalDuration(),e=e.parent;return t},uu=function(t,e,n,i){return t._startAt&&(wn?t._startAt.revert(Ll):t.vars.immediateRender&&!t.vars.autoRevert||t._startAt.render(e,!0,i))},Xy=function r(t){return!t||t._ts&&r(t.parent)},am=function(t){return t._repeat?ao(t._tTime,t=t.duration()+t._rDelay)*t:0},ao=function(t,e){var n=Math.floor(t=Je(t/e));return t&&n===t?n-1:n},Bl=function(t,e){return(t-e._start)*e._ts+(e._ts>=0?0:e._dirty?e.totalDuration():e._tDur)},Yl=function(t){return t._end=Je(t._start+(t._tDur/Math.abs(t._ts||t._rts||Ne)||0))},ql=function(t,e){var n=t._dp;return n&&n.smoothChildTiming&&t._ts&&(t._start=Je(n._time-(t._ts>0?e/t._ts:((t._dirty?t.totalDuration():t._tDur)-e)/-t._ts)),Yl(t),n._dirty||xs(n,t)),t},wm=function(t,e){var n;if((e._time||!e._dur&&e._initted||e._start<t._time&&(e._dur||!e.add))&&(n=Bl(t.rawTime(),e),(!e._dur||Ca(0,e.totalDuration(),n)-e._tTime>Ne)&&e.render(n,!0)),xs(t,e)._dp&&t._initted&&t._time>=t._dur&&t._ts){if(t._dur<t.duration())for(n=t;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;t._zTime=-Ne}},qi=function(t,e,n,i){return e.parent&&Wr(e),e._start=Je((hr(n)?n:!n&&zl(e)&&(!t._last||t._last._start>=t._time)?t._last?t._last._start:t._time:n||t!==Ke?Si(t,n,e):t._time)+e._delay),e._end=Je(e._start+(e.totalDuration()/Math.abs(e.timeScale())||0)),Mm(t,e,"_first","_last",t._sort?"_start":0),zl(e)||(t._recent=e),i||wm(t,e),t._ts<0&&ql(t,t._tTime),t},Sm=function(t,e){return(di.ScrollTrigger||Wl("scrollTrigger",e))&&di.ScrollTrigger.create(e,t)},Tm=function(t,e,n,i,s){if(Pu(t,e,s),!t._initted)return 1;if(!n&&t._pt&&!wn&&(t._dur&&t.vars.lazy!==!1||!t._dur&&t.vars.lazy)&&ym!==ii.frame)return Hr.push(t),t._lazy=[s,i],1},Yy=function r(t){var e=t.parent;return e&&e._ts&&e._initted&&!e._lock&&(e.rawTime()<0||r(e))},zl=function(t){var e=t.data;return e==="isFromStart"||e==="isStart"},qy=function(t,e,n,i){var s=t.ratio,o=e<0||!e&&(!t._start&&Yy(t)&&!(!t._initted&&zl(t))||(t._ts<0||t._dp._ts<0)&&!zl(t))?0:1,a=t._rDelay,l=0,c,h,u;if(a&&t._repeat&&(l=Ca(0,t._tDur,e),h=ao(l,a),t._yoyo&&h&1&&(o=1-o),h!==ao(t._tTime,a)&&(s=1-o,t.vars.repeatRefresh&&t._initted&&t.invalidate())),o!==s||wn||i||t._zTime===Ne||!e&&t._zTime){if(!t._initted&&Tm(t,e,i,n,l))return;for(u=t._zTime,t._zTime=e||(n?Ne:0),n||(n=e&&!u),t.ratio=o,t._from&&(o=1-o),t._time=0,t._tTime=l,c=t._pt;c;)c.r(o,c.d),c=c._next;e<0&&uu(t,e,n,!0),t._onUpdate&&!n&&fi(t,"onUpdate"),l&&t._repeat&&!n&&t.parent&&fi(t,"onRepeat"),(e>=t._tDur||e<0)&&t.ratio===o&&(o&&Wr(t,1),!n&&!wn&&(fi(t,o?"onComplete":"onReverseComplete",!0),t._prom&&t._prom()))}else t._zTime||(t._zTime=e)},$y=function(t,e,n){var i;if(n>e)for(i=t._first;i&&i._start<=n;){if(i.data==="isPause"&&i._start>e)return i;i=i._next}else for(i=t._last;i&&i._start>=n;){if(i.data==="isPause"&&i._start<e)return i;i=i._prev}},lo=function(t,e,n,i){var s=t._repeat,o=Je(e)||0,a=t._tTime/t._tDur;return a&&!i&&(t._time*=o/t._dur),t._dur=o,t._tDur=s?s<0?1e10:Je(o*(s+1)+t._rDelay*s):o,a>0&&!i&&ql(t,t._tTime=t._tDur*a),t.parent&&Yl(t),n||xs(t.parent,t),t},lm=function(t){return t instanceof Cn?xs(t):lo(t,t._dur)},Zy={_start:0,endTime:Sa,totalDuration:Sa},Si=function r(t,e,n){var i=t.labels,s=t._recent||Zy,o=t.duration()>=Ti?s.endTime(!1):t._dur,a,l,c;return dn(e)&&(isNaN(e)||e in i)?(l=e.charAt(0),c=e.substr(-1)==="%",a=e.indexOf("="),l==="<"||l===">"?(a>=0&&(e=e.replace(/=/,"")),(l==="<"?s._start:s.endTime(s._repeat>=0))+(parseFloat(e.substr(1))||0)*(c?(a<0?s:n).totalDuration()/100:1)):a<0?(e in i||(i[e]=o),i[e]):(l=parseFloat(e.charAt(a-1)+e.substr(a+1)),c&&n&&(l=l/100*(Rn(n)?n[0]:n).totalDuration()),a>1?r(t,e.substr(0,a-1),n)+l:o+l)):e==null?o:+e},va=function(t,e,n){var i=hr(e[1]),s=(i?2:1)+(t<2?0:1),o=e[s],a,l;if(i&&(o.duration=e[1]),o.parent=n,t){for(a=o,l=n;l&&!("immediateRender"in a);)a=l.vars.defaults||{},l=ri(l.vars.inherit)&&l.parent;o.immediateRender=ri(a.immediateRender),t<2?o.runBackwards=1:o.startAt=e[s-1]}return new on(e[0],o,e[s+1])},Xr=function(t,e){return t||t===0?e(t):e},Ca=function(t,e,n){return n<t?t:n>e?e:n},Sn=function(t,e){return!dn(t)||!(e=ky.exec(t))?"":e[1]},Jy=function(t,e,n){return Xr(n,function(i){return Ca(t,e,i)})},fu=[].slice,Em=function(t,e){return t&&$i(t)&&"length"in t&&(!e&&!t.length||t.length-1 in t&&$i(t[0]))&&!t.nodeType&&t!==Yi},Ky=function(t,e,n){return n===void 0&&(n=[]),t.forEach(function(i){var s;return dn(i)&&!e||Em(i,1)?(s=n).push.apply(s,Ei(i)):n.push(i)})||n},Ei=function(t,e,n){return Ye&&!e&&Ye.selector?Ye.selector(t):dn(t)&&!n&&(cu||!co())?fu.call((e||vu).querySelectorAll(t),0):Rn(t)?Ky(t,n):Em(t)?fu.call(t,0):t?[t]:[]},du=function(t){return t=Ei(t)[0]||wa("Invalid scope")||{},function(e){var n=t.current||t.nativeElement||t;return Ei(e,n.querySelectorAll?n:n===t?wa("Invalid scope")||vu.createElement("div"):t)}},Am=function(t){return t.sort(function(){return .5-Math.random()})},Cm=function(t){if(nn(t))return t;var e=$i(t)?t:{each:t},n=vs(e.ease),i=e.from||0,s=parseFloat(e.base)||0,o={},a=i>0&&i<1,l=isNaN(i)||a,c=e.axis,h=i,u=i;return dn(i)?h=u={center:.5,edges:.5,end:1}[i]||0:!a&&l&&(h=i[0],u=i[1]),function(d,f,g){var _=(g||e).length,m=o[_],p,w,M,v,P,A,E,T,b;if(!m){if(b=e.grid==="auto"?0:(e.grid||[1,Ti])[1],!b){for(E=-Ti;E<(E=g[b++].getBoundingClientRect().left)&&b<_;);b<_&&b--}for(m=o[_]=[],p=l?Math.min(b,_)*h-.5:i%b,w=b===Ti?0:l?_*u/b-.5:i/b|0,E=0,T=Ti,A=0;A<_;A++)M=A%b-p,v=w-(A/b|0),m[A]=P=c?Math.abs(c==="y"?v:M):dm(M*M+v*v),P>E&&(E=P),P<T&&(T=P);i==="random"&&Am(m),m.max=E-T,m.min=T,m.v=_=(parseFloat(e.amount)||parseFloat(e.each)*(b>_?_-1:c?c==="y"?_/b:b:Math.max(b,_/b))||0)*(i==="edges"?-1:1),m.b=_<0?s-_:s,m.u=Sn(e.amount||e.each)||0,n=n&&_<0?hx(n):n}return _=(m[d]-m.min)/m.max||0,Je(m.b+(n?n(_):_)*m.v)+m.u}},pu=function(t){var e=Math.pow(10,((t+"").split(".")[1]||"").length);return function(n){var i=Je(Math.round(parseFloat(n)/t)*t*e);return(i-i%1)/e+(hr(n)?0:Sn(n))}},Rm=function(t,e){var n=Rn(t),i,s;return!n&&$i(t)&&(i=n=t.radius||Ti,t.values?(t=Ei(t.values),(s=!hr(t[0]))&&(i*=i)):t=pu(t.increment)),Xr(e,n?nn(t)?function(o){return s=t(o),Math.abs(s-o)<=i?s:o}:function(o){for(var a=parseFloat(s?o.x:o),l=parseFloat(s?o.y:0),c=Ti,h=0,u=t.length,d,f;u--;)s?(d=t[u].x-a,f=t[u].y-l,d=d*d+f*f):d=Math.abs(t[u]-a),d<c&&(c=d,h=u);return h=!i||c<=i?t[h]:o,s||h===o||hr(o)?h:h+Sn(o)}:pu(t))},Pm=function(t,e,n,i){return Xr(Rn(t)?!e:n===!0?!!(n=0):!i,function(){return Rn(t)?t[~~(Math.random()*t.length)]:(n=n||1e-5)&&(i=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((t-n/2+Math.random()*(e-t+n*.99))/n)*n*i)/i})},jy=function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];return function(i){return e.reduce(function(s,o){return o(s)},i)}},Qy=function(t,e){return function(n){return t(parseFloat(n))+(e||Sn(n))}},tx=function(t,e,n){return Dm(t,e,0,1,n)},Im=function(t,e,n){return Xr(n,function(i){return t[~~e(i)]})},ex=function r(t,e,n){var i=e-t;return Rn(t)?Im(t,r(0,t.length),e):Xr(n,function(s){return(i+(s-t)%i)%i+t})},nx=function r(t,e,n){var i=e-t,s=i*2;return Rn(t)?Im(t,r(0,t.length-1),e):Xr(n,function(o){return o=(s+(o-t)%s)%s||0,t+(o>i?s-o:o)})},ho=function(t){return t.replace(Uy,function(e){var n=e.indexOf("[")+1,i=e.substring(n||7,n?e.indexOf("]"):e.length-1).split(Oy);return Pm(n?i:+i[0],n?0:+i[1],+i[2]||1e-5)})},Dm=function(t,e,n,i,s){var o=e-t,a=i-n;return Xr(s,function(l){return n+((l-t)/o*a||0)})},ix=function r(t,e,n,i){var s=isNaN(t+e)?0:function(f){return(1-f)*t+f*e};if(!s){var o=dn(t),a={},l,c,h,u,d;if(n===!0&&(i=1)&&(n=null),o)t={p:t},e={p:e};else if(Rn(t)&&!Rn(e)){for(h=[],u=t.length,d=u-2,c=1;c<u;c++)h.push(r(t[c-1],t[c]));u--,s=function(g){g*=u;var _=Math.min(d,~~g);return h[_](g-_)},n=e}else i||(t=oo(Rn(t)?[]:{},t));if(!h){for(l in e)Cu.call(a,t,l,"get",e[l]);s=function(g){return Lu(g,a)||(o?t.p:t)}}}return Xr(n,s)},cm=function(t,e,n){var i=t.labels,s=Ti,o,a,l;for(o in i)a=i[o]-e,a<0==!!n&&a&&s>(a=Math.abs(a))&&(l=o,s=a);return l},fi=function(t,e,n){var i=t.vars,s=i[e],o=Ye,a=t._ctx,l,c,h;if(s)return l=i[e+"Params"],c=i.callbackScope||t,n&&Hr.length&&Fl(),a&&(Ye=a),h=l?s.apply(c,l):s.call(c),Ye=o,h},_a=function(t){return Wr(t),t.scrollTrigger&&t.scrollTrigger.kill(!!wn),t.progress()<1&&fi(t,"onInterrupt"),t},so,Lm=[],Nm=function(t){if(t)if(t=!t.name&&t.default||t,_u()||t.headless){var e=t.name,n=nn(t),i=e&&!n&&t.init?function(){this._props=[]}:t,s={init:Sa,render:Lu,add:Cu,kill:vx,modifier:xx,rawVars:0},o={targetTest:0,get:0,getSetter:$l,aliases:{},register:0};if(co(),t!==i){if(ni[e])return;pi(i,pi(kl(t,s),o)),oo(i.prototype,oo(s,kl(t,o))),ni[i.prop=e]=i,t.targetTest&&(Nl.push(i),bu[e]=1),e=(e==="css"?"CSS":e.charAt(0).toUpperCase()+e.substr(1))+"Plugin"}_m(e,i),t.register&&t.register(Pn,i,Xn)}else Lm.push(t)},He=255,ya={aqua:[0,He,He],lime:[0,He,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,He],navy:[0,0,128],white:[He,He,He],olive:[128,128,0],yellow:[He,He,0],orange:[He,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[He,0,0],pink:[He,192,203],cyan:[0,He,He],transparent:[He,He,He,0]},iu=function(t,e,n){return t+=t<0?1:t>1?-1:0,(t*6<1?e+(n-e)*t*6:t<.5?n:t*3<2?e+(n-e)*(2/3-t)*6:e)*He+.5|0},Um=function(t,e,n){var i=t?hr(t)?[t>>16,t>>8&He,t&He]:0:ya.black,s,o,a,l,c,h,u,d,f,g;if(!i){if(t.substr(-1)===","&&(t=t.substr(0,t.length-1)),ya[t])i=ya[t];else if(t.charAt(0)==="#"){if(t.length<6&&(s=t.charAt(1),o=t.charAt(2),a=t.charAt(3),t="#"+s+s+o+o+a+a+(t.length===5?t.charAt(4)+t.charAt(4):"")),t.length===9)return i=parseInt(t.substr(1,6),16),[i>>16,i>>8&He,i&He,parseInt(t.substr(7),16)/255];t=parseInt(t.substr(1),16),i=[t>>16,t>>8&He,t&He]}else if(t.substr(0,3)==="hsl"){if(i=g=t.match(rm),!e)l=+i[0]%360/360,c=+i[1]/100,h=+i[2]/100,o=h<=.5?h*(c+1):h+c-h*c,s=h*2-o,i.length>3&&(i[3]*=1),i[0]=iu(l+1/3,s,o),i[1]=iu(l,s,o),i[2]=iu(l-1/3,s,o);else if(~t.indexOf("="))return i=t.match(yu),n&&i.length<4&&(i[3]=1),i}else i=t.match(rm)||ya.transparent;i=i.map(Number)}return e&&!g&&(s=i[0]/He,o=i[1]/He,a=i[2]/He,u=Math.max(s,o,a),d=Math.min(s,o,a),h=(u+d)/2,u===d?l=c=0:(f=u-d,c=h>.5?f/(2-u-d):f/(u+d),l=u===s?(o-a)/f+(o<a?6:0):u===o?(a-s)/f+2:(s-o)/f+4,l*=60),i[0]=~~(l+.5),i[1]=~~(c*100+.5),i[2]=~~(h*100+.5)),n&&i.length<4&&(i[3]=1),i},Om=function(t){var e=[],n=[],i=-1;return t.split(cr).forEach(function(s){var o=s.match(Ms)||[];e.push.apply(e,o),n.push(i+=o.length+1)}),e.c=n,e},hm=function(t,e,n){var i="",s=(t+i).match(cr),o=e?"hsla(":"rgba(",a=0,l,c,h,u;if(!s)return t;if(s=s.map(function(d){return(d=Um(d,e,1))&&o+(e?d[0]+","+d[1]+"%,"+d[2]+"%,"+d[3]:d.join(","))+")"}),n&&(h=Om(t),l=n.c,l.join(i)!==h.c.join(i)))for(c=t.replace(cr,"1").split(Ms),u=c.length-1;a<u;a++)i+=c[a]+(~l.indexOf(a)?s.shift()||o+"0,0,0,0)":(h.length?h:s.length?s:n).shift());if(!c)for(c=t.split(cr),u=c.length-1;a<u;a++)i+=c[a]+s[a];return i+c[u]},cr=(function(){var r="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",t;for(t in ya)r+="|"+t+"\\b";return new RegExp(r+")","gi")})(),rx=/hsl[a]?\(/,Eu=function(t){var e=t.join(" "),n;if(cr.lastIndex=0,cr.test(e))return n=rx.test(e),t[1]=hm(t[1],n),t[0]=hm(t[0],n,Om(t[1])),!0},Ta,ii=(function(){var r=Date.now,t=500,e=33,n=r(),i=n,s=1e3/240,o=s,a=[],l,c,h,u,d,f,g=function _(m){var p=r()-i,w=m===!0,M,v,P,A;if((p>t||p<0)&&(n+=p-e),i+=p,P=i-n,M=P-o,(M>0||w)&&(A=++u.frame,d=P-u.time*1e3,u.time=P=P/1e3,o+=M+(M>=s?0:s-M),v=1),w||(l=c(_)),v)for(f=0;f<a.length;f++)a[f](P,d,A,m)};return u={time:0,frame:0,tick:function(){g(!0)},deltaRatio:function(m){return d/(1e3/(m||60))},wake:function(){mm&&(!cu&&_u()&&(Yi=cu=window,vu=Yi.document||{},di.gsap=Pn,(Yi.gsapVersions||(Yi.gsapVersions=[])).push(Pn.version),gm(Ol||Yi.GreenSockGlobals||!Yi.gsap&&Yi||{}),Lm.forEach(Nm)),h=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&u.sleep(),c=h||function(m){return setTimeout(m,o-u.time*1e3+1|0)},Ta=1,g(2))},sleep:function(){(h?cancelAnimationFrame:clearTimeout)(l),Ta=0,c=Sa},lagSmoothing:function(m,p){t=m||1/0,e=Math.min(p||33,t)},fps:function(m){s=1e3/(m||240),o=u.time*1e3+s},add:function(m,p,w){var M=p?function(v,P,A,E){m(v,P,A,E),u.remove(M)}:m;return u.remove(m),a[w?"unshift":"push"](M),co(),M},remove:function(m,p){~(p=a.indexOf(m))&&a.splice(p,1)&&f>=p&&f--},_listeners:a},u})(),co=function(){return!Ta&&ii.wake()},Ae={},sx=/^[\d.\-M][\d.\-,\s]/,ox=/["']/g,ax=function(t){for(var e={},n=t.substr(1,t.length-3).split(":"),i=n[0],s=1,o=n.length,a,l,c;s<o;s++)l=n[s],a=s!==o-1?l.lastIndexOf(","):l.length,c=l.substr(0,a),e[i]=isNaN(c)?c.replace(ox,"").trim():+c,i=l.substr(a+1).trim();return e},lx=function(t){var e=t.indexOf("(")+1,n=t.indexOf(")"),i=t.indexOf("(",e);return t.substring(e,~i&&i<n?t.indexOf(")",n+1):n)},cx=function(t){var e=(t+"").split("("),n=Ae[e[0]];return n&&e.length>1&&n.config?n.config.apply(null,~t.indexOf("{")?[ax(e[1])]:lx(t).split(",").map(vm)):Ae._CE&&sx.test(t)?Ae._CE("",t):n},hx=function(t){return function(e){return 1-t(1-e)}},vs=function(t,e){return t&&(nn(t)?t:Ae[t]||cx(t))||e},Ss=function(t,e,n,i){n===void 0&&(n=function(l){return 1-e(1-l)}),i===void 0&&(i=function(l){return l<.5?e(l*2)/2:1-e((1-l)*2)/2});var s={easeIn:e,easeOut:n,easeInOut:i},o;return Wn(t,function(a){Ae[a]=di[a]=s,Ae[o=a.toLowerCase()]=n;for(var l in s)Ae[o+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=Ae[a+"."+l]=s[l]}),s},Fm=function(t){return function(e){return e<.5?(1-t(1-e*2))/2:.5+t((e-.5)*2)/2}},ru=function r(t,e,n){var i=e>=1?e:1,s=(n||(t?.3:.45))/(e<1?e:1),o=s/lu*(Math.asin(1/i)||0),a=function(h){return h===1?1:i*Math.pow(2,-10*h)*Ny((h-o)*s)+1},l=t==="out"?a:t==="in"?function(c){return 1-a(1-c)}:Fm(a);return s=lu/s,l.config=function(c,h){return r(t,c,h)},l},su=function r(t,e){e===void 0&&(e=1.70158);var n=function(o){return o?--o*o*((e+1)*o+e)+1:0},i=t==="out"?n:t==="in"?function(s){return 1-n(1-s)}:Fm(n);return i.config=function(s){return r(t,s)},i};Wn("Linear,Quad,Cubic,Quart,Quint,Strong",function(r,t){var e=t<5?t+1:t;Ss(r+",Power"+(e-1),t?function(n){return Math.pow(n,e)}:function(n){return n},function(n){return 1-Math.pow(1-n,e)},function(n){return n<.5?Math.pow(n*2,e)/2:1-Math.pow((1-n)*2,e)/2})});Ae.Linear.easeNone=Ae.none=Ae.Linear.easeIn;Ss("Elastic",ru("in"),ru("out"),ru());(function(r,t){var e=1/t,n=2*e,i=2.5*e,s=function(a){return a<e?r*a*a:a<n?r*Math.pow(a-1.5/t,2)+.75:a<i?r*(a-=2.25/t)*a+.9375:r*Math.pow(a-2.625/t,2)+.984375};Ss("Bounce",function(o){return 1-s(1-o)},s)})(7.5625,2.75);Ss("Expo",function(r){return Math.pow(2,10*(r-1))*r+r*r*r*r*r*r*(1-r)});Ss("Circ",function(r){return-(dm(1-r*r)-1)});Ss("Sine",function(r){return r===1?1:-Ly(r*Iy)+1});Ss("Back",su("in"),su("out"),su());Ae.SteppedEase=Ae.steps=di.SteppedEase={config:function(t,e){t===void 0&&(t=1);var n=1/t,i=t+(e?0:1),s=e?1:0,o=1-Ne;return function(a){return((i*Ca(0,o,a)|0)+s)*n}}};Ma.ease=Ae["quad.out"];Wn("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(r){return Mu+=r+","+r+"Params,"});var Au=function(t,e){this.id=Dy++,t._gsap=this,this.target=t,this.harness=e,this.get=e?e.get:Su,this.set=e?e.getSetter:$l},Ea=(function(){function r(e){this.vars=e,this._delay=+e.delay||0,(this._repeat=e.repeat===1/0?-2:e.repeat||0)&&(this._rDelay=e.repeatDelay||0,this._yoyo=!!e.yoyo||!!e.yoyoEase),this._ts=1,lo(this,+e.duration,1,1),this.data=e.data,Ye&&(this._ctx=Ye,Ye.data.push(this)),Ta||ii.wake()}var t=r.prototype;return t.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},t.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},t.totalDuration=function(n){return arguments.length?(this._dirty=0,lo(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(n,i){if(co(),!arguments.length)return this._tTime;var s=this._dp;if(s&&s.smoothChildTiming&&this._ts){for(ql(this,n),!s._dp||s.parent||wm(s,this);s&&s.parent;)s.parent._time!==s._start+(s._ts>=0?s._tTime/s._ts:(s.totalDuration()-s._tTime)/-s._ts)&&s.totalTime(s._tTime,!0),s=s.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&qi(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===Ne||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),xm(this,n,i)),this},t.time=function(n,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+am(this))%(this._dur+this._rDelay)||(n?this._dur:0),i):this._time},t.totalProgress=function(n,i){return arguments.length?this.totalTime(this.totalDuration()*n,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},t.progress=function(n,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+am(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},t.iteration=function(n,i){var s=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*s,i):this._repeat?ao(this._tTime,s)+1:1},t.timeScale=function(n,i){if(!arguments.length)return this._rts===-Ne?0:this._rts;if(this._rts===n)return this;var s=this.parent&&this._ts?Bl(this.parent._time,this):this._tTime,o=this._rts<0;this._rts=+n||0,this._ts=this._ps||n===-Ne?0:this._rts;var a=this.totalDuration();return(o!==this._rts<0||s>0&&s<a)&&this.totalTime(Ca(-Math.abs(this._delay),a,s),i!==!1),Yl(this),Wy(this)},t.paused=function(n){if(!arguments.length)return this._ps;if(this._ps!==n)if(this._ps=n,n)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{co(),this._ts=this._rts;var i=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,s=this.progress()===1&&Math.abs(this._zTime)!==Ne,o;if(s)for(this._tTime-=Ne,o=this._first;o;){if(!o._dur&&o._zTime<0&&o._ts&&o._start<=i+Ne){s=!1;break}o=o._next}this.totalTime(i,s)}return this},t.startTime=function(n){if(arguments.length){this._start=Je(n);var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&qi(i,this,this._start-this._delay),this}return this._start},t.endTime=function(n){return this._start+(ri(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(n){var i=this.parent||this._dp;return i?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Bl(i.rawTime(n),this):this._tTime:this._tTime},t.revert=function(n){n===void 0&&(n=zy);var i=wn;return wn=n,Tu(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),wn=i,this},t.globalTime=function(n){for(var i=this,s=arguments.length?n:i.rawTime();i;)s=i._start+s/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(n):s},t.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,lm(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(n){if(arguments.length){var i=this._time;return this._rDelay=n,lm(this),i?this.time(i):this}return this._rDelay},t.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},t.seek=function(n,i){return this.totalTime(Si(this,n),ri(i))},t.restart=function(n,i){return this.play().totalTime(n?-this._delay:0,ri(i)),this._dur||(this._zTime=-Ne),this},t.play=function(n,i){return n!=null&&this.seek(n,i),this.reversed(!1).paused(!1)},t.reverse=function(n,i){return n!=null&&this.seek(n||this.totalDuration(),i),this.reversed(!0).paused(!1)},t.pause=function(n,i){return n!=null&&this.seek(n,i),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-Ne:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-Ne,this},t.isActive=function(){var n=this.parent||this._dp,i=this._start,s;return!!(!n||this._ts&&this._initted&&n.isActive()&&(s=n.rawTime(!0))>=i&&s<this.endTime(!0)-Ne)},t.eventCallback=function(n,i,s){var o=this.vars;return arguments.length>1?(i?(o[n]=i,s&&(o[n+"Params"]=s),n==="onUpdate"&&(this._onUpdate=i)):delete o[n],this):o[n]},t.then=function(n){var i=this,s=i._prom;return new Promise(function(o){var a=nn(n)?n:bm,l=function(){var h=i.then;i.then=null,s&&s(),nn(a)&&(a=a(i))&&(a.then||a===i)&&(i.then=h),o(a),i.then=h};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?l():i._prom=l})},t.kill=function(){_a(this)},r})();pi(Ea.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-Ne,_prom:0,_ps:!1,_rts:1});var Cn=(function(r){fm(t,r);function t(n,i){var s;return n===void 0&&(n={}),s=r.call(this,n)||this,s.labels={},s.smoothChildTiming=!!n.smoothChildTiming,s.autoRemoveChildren=!!n.autoRemoveChildren,s._sort=ri(n.sortChildren),Ke&&qi(n.parent||Ke,lr(s),i),n.reversed&&s.reverse(),n.paused&&s.paused(!0),n.scrollTrigger&&Sm(lr(s),n.scrollTrigger),s}var e=t.prototype;return e.to=function(i,s,o){return va(0,arguments,this),this},e.from=function(i,s,o){return va(1,arguments,this),this},e.fromTo=function(i,s,o,a){return va(2,arguments,this),this},e.set=function(i,s,o){return s.duration=0,s.parent=this,xa(s).repeatDelay||(s.repeat=0),s.immediateRender=!!s.immediateRender,new on(i,s,Si(this,o),1),this},e.call=function(i,s,o){return qi(this,on.delayedCall(0,i,s),o)},e.staggerTo=function(i,s,o,a,l,c,h){return o.duration=s,o.stagger=o.stagger||a,o.onComplete=c,o.onCompleteParams=h,o.parent=this,new on(i,o,Si(this,l)),this},e.staggerFrom=function(i,s,o,a,l,c,h){return o.runBackwards=1,xa(o).immediateRender=ri(o.immediateRender),this.staggerTo(i,s,o,a,l,c,h)},e.staggerFromTo=function(i,s,o,a,l,c,h,u){return a.startAt=o,xa(a).immediateRender=ri(a.immediateRender),this.staggerTo(i,s,a,l,c,h,u)},e.render=function(i,s,o){var a=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,h=i<=0?0:Je(i),u=this._zTime<0!=i<0&&(this._initted||!c),d,f,g,_,m,p,w,M,v,P,A,E;if(this!==Ke&&h>l&&i>=0&&(h=l),h!==this._tTime||o||u){if(a!==this._time&&c&&(h+=this._time-a,i+=this._time-a),d=h,v=this._start,M=this._ts,p=!M,u&&(c||(a=this._zTime),(i||!s)&&(this._zTime=i)),this._repeat){if(A=this._yoyo,m=c+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(m*100+i,s,o);if(d=Je(h%m),h===l?(_=this._repeat,d=c):(P=Je(h/m),_=~~P,_&&_===P&&(d=c,_--),d>c&&(d=c)),P=ao(this._tTime,m),!a&&this._tTime&&P!==_&&this._tTime-P*m-this._dur<=0&&(P=_),A&&_&1&&(d=c-d,E=1),_!==P&&!this._lock){var T=A&&P&1,b=T===(A&&_&1);if(_<P&&(T=!T),a=T?0:h%c?c:h,this._lock=1,this.render(a||(E?0:Je(_*m)),s,!c)._lock=0,this._tTime=h,!s&&this.parent&&fi(this,"onRepeat"),this.vars.repeatRefresh&&!E&&(this.invalidate()._lock=1,P=_),a&&a!==this._time||p!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,b&&(this._lock=2,a=T?c:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!E&&this.invalidate()),this._lock=0,!this._ts&&!p)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(w=$y(this,Je(a),Je(d)),w&&(h-=d-(d=w._start))),this._tTime=h,this._time=d,this._act=!!M,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,a=0),!a&&h&&c&&!s&&!P&&(fi(this,"onStart"),this._tTime!==h))return this;if(d>=a&&i>=0)for(f=this._first;f;){if(g=f._next,(f._act||d>=f._start)&&f._ts&&w!==f){if(f.parent!==this)return this.render(i,s,o);if(f.render(f._ts>0?(d-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(d-f._start)*f._ts,s,o),d!==this._time||!this._ts&&!p){w=0,g&&(h+=this._zTime=-Ne);break}}f=g}else{f=this._last;for(var y=i<0?i:d;f;){if(g=f._prev,(f._act||y<=f._end)&&f._ts&&w!==f){if(f.parent!==this)return this.render(i,s,o);if(f.render(f._ts>0?(y-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(y-f._start)*f._ts,s,o||wn&&Tu(f)),d!==this._time||!this._ts&&!p){w=0,g&&(h+=this._zTime=y?-Ne:Ne);break}}f=g}}if(w&&!s&&(this.pause(),w.render(d>=a?0:-Ne)._zTime=d>=a?1:-1,this._ts))return this._start=v,Yl(this),this.render(i,s,o);this._onUpdate&&!s&&fi(this,"onUpdate",!0),(h===l&&this._tTime>=this.totalDuration()||!h&&a)&&(v===this._start||Math.abs(M)!==Math.abs(this._ts))&&(this._lock||((i||!c)&&(h===l&&this._ts>0||!h&&this._ts<0)&&Wr(this,1),!s&&!(i<0&&!a)&&(h||a||!l)&&(fi(this,h===l&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(h<l&&this.timeScale()>0)&&this._prom())))}return this},e.add=function(i,s){var o=this;if(hr(s)||(s=Si(this,s,i)),!(i instanceof Ea)){if(Rn(i))return i.forEach(function(a){return o.add(a,s)}),this;if(dn(i))return this.addLabel(i,s);if(nn(i))i=on.delayedCall(0,i);else return this}return this!==i?qi(this,i,s):this},e.getChildren=function(i,s,o,a){i===void 0&&(i=!0),s===void 0&&(s=!0),o===void 0&&(o=!0),a===void 0&&(a=-Ti);for(var l=[],c=this._first;c;)c._start>=a&&(c instanceof on?s&&l.push(c):(o&&l.push(c),i&&l.push.apply(l,c.getChildren(!0,s,o)))),c=c._next;return l},e.getById=function(i){for(var s=this.getChildren(1,1,1),o=s.length;o--;)if(s[o].vars.id===i)return s[o]},e.remove=function(i){return dn(i)?this.removeLabel(i):nn(i)?this.killTweensOf(i):(i.parent===this&&Xl(this,i),i===this._recent&&(this._recent=this._last),xs(this))},e.totalTime=function(i,s){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=Je(ii.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),r.prototype.totalTime.call(this,i,s),this._forcing=0,this):this._tTime},e.addLabel=function(i,s){return this.labels[i]=Si(this,s),this},e.removeLabel=function(i){return delete this.labels[i],this},e.addPause=function(i,s,o){var a=on.delayedCall(0,s||Sa,o);return a.data="isPause",this._hasPause=1,qi(this,a,Si(this,i))},e.removePause=function(i){var s=this._first;for(i=Si(this,i);s;)s._start===i&&s.data==="isPause"&&Wr(s),s=s._next},e.killTweensOf=function(i,s,o){for(var a=this.getTweensOf(i,o),l=a.length;l--;)Vr!==a[l]&&a[l].kill(i,s);return this},e.getTweensOf=function(i,s){for(var o=[],a=Ei(i),l=this._first,c=hr(s),h;l;)l instanceof on?Vy(l._targets,a)&&(c?(!Vr||l._initted&&l._ts)&&l.globalTime(0)<=s&&l.globalTime(l.totalDuration())>s:!s||l.isActive())&&o.push(l):(h=l.getTweensOf(a,s)).length&&o.push.apply(o,h),l=l._next;return o},e.tweenTo=function(i,s){s=s||{};var o=this,a=Si(o,i),l=s,c=l.startAt,h=l.onStart,u=l.onStartParams,d=l.immediateRender,f,g=on.to(o,pi({ease:s.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale())||Ne,onStart:function(){if(o.pause(),!f){var m=s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale());g._dur!==m&&lo(g,m,0,1).render(g._time,!0,!0),f=1}h&&h.apply(g,u||[])}},s));return d?g.render(0):g},e.tweenFromTo=function(i,s,o){return this.tweenTo(s,pi({startAt:{time:Si(this,i)}},o))},e.recent=function(){return this._recent},e.nextLabel=function(i){return i===void 0&&(i=this._time),cm(this,Si(this,i))},e.previousLabel=function(i){return i===void 0&&(i=this._time),cm(this,Si(this,i),1)},e.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+Ne)},e.shiftChildren=function(i,s,o){o===void 0&&(o=0);var a=this._first,l=this.labels,c;for(i=Je(i);a;)a._start>=o&&(a._start+=i,a._end+=i),a=a._next;if(s)for(c in l)l[c]>=o&&(l[c]+=i);return xs(this)},e.invalidate=function(i){var s=this._first;for(this._lock=0;s;)s.invalidate(i),s=s._next;return r.prototype.invalidate.call(this,i)},e.clear=function(i){i===void 0&&(i=!0);for(var s=this._first,o;s;)o=s._next,this.remove(s),s=o;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),xs(this)},e.totalDuration=function(i){var s=0,o=this,a=o._last,l=Ti,c,h,u;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-i:i));if(o._dirty){for(u=o.parent;a;)c=a._prev,a._dirty&&a.totalDuration(),h=a._start,h>l&&o._sort&&a._ts&&!o._lock?(o._lock=1,qi(o,a,h-a._delay,1)._lock=0):l=h,h<0&&a._ts&&(s-=h,(!u&&!o._dp||u&&u.smoothChildTiming)&&(o._start+=Je(h/o._ts),o._time-=h,o._tTime-=h),o.shiftChildren(-h,!1,-1/0),l=0),a._end>s&&a._ts&&(s=a._end),a=c;lo(o,o===Ke&&o._time>s?o._time:s,1,1),o._dirty=0}return o._tDur},t.updateRoot=function(i){if(Ke._ts&&(xm(Ke,Bl(i,Ke)),ym=ii.frame),ii.frame>=sm){sm+=si.autoSleep||120;var s=Ke._first;if((!s||!s._ts)&&si.autoSleep&&ii._listeners.length<2){for(;s&&!s._ts;)s=s._next;s||ii.sleep()}}},t})(Ea);pi(Cn.prototype,{_lock:0,_hasPause:0,_forcing:0});var ux=function(t,e,n,i,s,o,a){var l=new Xn(this._pt,t,e,0,1,Du,null,s),c=0,h=0,u,d,f,g,_,m,p,w;for(l.b=n,l.e=i,n+="",i+="",(p=~i.indexOf("random("))&&(i=ho(i)),o&&(w=[n,i],o(w,t,e),n=w[0],i=w[1]),d=n.match(eu)||[];u=eu.exec(i);)g=u[0],_=i.substring(c,u.index),f?f=(f+1)%5:_.substr(-5)==="rgba("&&(f=1),g!==d[h++]&&(m=parseFloat(d[h-1])||0,l._pt={_next:l._pt,p:_||h===1?_:",",s:m,c:g.charAt(1)==="="?ws(m,g)-m:parseFloat(g)-m,m:f&&f<4?Math.round:0},c=eu.lastIndex);return l.c=c<i.length?i.substring(c,i.length):"",l.fp=a,(xu.test(i)||p)&&(l.e=0),this._pt=l,l},Cu=function(t,e,n,i,s,o,a,l,c,h){nn(i)&&(i=i(s||0,t,o));var u=t[e],d=n!=="get"?n:nn(u)?c?t[e.indexOf("set")||!nn(t["get"+e.substr(3)])?e:"get"+e.substr(3)](c):t[e]():u,f=nn(u)?c?gx:Bm:Iu,g;if(dn(i)&&(~i.indexOf("random(")&&(i=ho(i)),i.charAt(1)==="="&&(g=ws(d,i)+(Sn(d)||0),(g||g===0)&&(i=g))),!h||d!==i||mu)return!isNaN(d*i)&&i!==""?(g=new Xn(this._pt,t,e,+d||0,i-(d||0),typeof u=="boolean"?yx:zm,0,f),c&&(g.fp=c),a&&g.modifier(a,this,t),this._pt=g):(!u&&!(e in t)&&Wl(e,i),ux.call(this,t,e,d,i,f,l||si.stringFilter,c))},fx=function(t,e,n,i,s){if(nn(t)&&(t=ba(t,s,e,n,i)),!$i(t)||t.style&&t.nodeType||Rn(t)||pm(t))return dn(t)?ba(t,s,e,n,i):t;var o={},a;for(a in t)o[a]=ba(t[a],s,e,n,i);return o},Ru=function(t,e,n,i,s,o){var a,l,c,h;if(ni[t]&&(a=new ni[t]).init(s,a.rawVars?e[t]:fx(e[t],i,s,o,n),n,i,o)!==!1&&(n._pt=l=new Xn(n._pt,s,t,0,1,a.render,a,0,a.priority),n!==so))for(c=n._ptLookup[n._targets.indexOf(s)],h=a._props.length;h--;)c[a._props[h]]=l;return a},Vr,mu,Pu=function r(t,e,n){var i=t.vars,s=i.ease,o=i.startAt,a=i.immediateRender,l=i.lazy,c=i.onUpdate,h=i.runBackwards,u=i.yoyoEase,d=i.keyframes,f=i.autoRevert,g=t._dur,_=t._startAt,m=t._targets,p=t.parent,w=p&&p.data==="nested"?p.vars.targets:m,M=t._overwrite==="auto"&&!gu,v=t.timeline,P=i.easeReverse||u,A,E,T,b,y,R,N,G,X,K,z,Z,$;if(v&&(!d||!s)&&(s="none"),t._ease=vs(s,Ma.ease),t._rEase=P&&(vs(P)||t._ease),t._from=!v&&!!i.runBackwards,t._from&&(t.ratio=1),!v||d&&!i.stagger){if(G=m[0]?Gr(m[0]).harness:0,Z=G&&i[G.prop],A=kl(i,bu),_&&(_._zTime<0&&_.progress(1),e<0&&h&&a&&!f?_.render(-1,!0):_.revert(h&&g?Ll:By),_._lazy=0),o){if(Wr(t._startAt=on.set(m,pi({data:"isStart",overwrite:!1,parent:p,immediateRender:!0,lazy:!_&&ri(l),startAt:null,delay:0,onUpdate:c&&function(){return fi(t,"onUpdate")},stagger:0},o))),t._startAt._dp=0,t._startAt._sat=t,e<0&&(wn||!a&&!f)&&t._startAt.revert(Ll),a&&g&&e<=0&&n<=0){e&&(t._zTime=e);return}}else if(h&&g&&!_){if(e&&(a=!1),T=pi({overwrite:!1,data:"isFromStart",lazy:a&&!_&&ri(l),immediateRender:a,stagger:0,parent:p},A),Z&&(T[G.prop]=Z),Wr(t._startAt=on.set(m,T)),t._startAt._dp=0,t._startAt._sat=t,e<0&&(wn?t._startAt.revert(Ll):t._startAt.render(-1,!0)),t._zTime=e,!a)r(t._startAt,Ne,Ne);else if(!e)return}for(t._pt=t._ptCache=0,l=g&&ri(l)||l&&!g,E=0;E<m.length;E++){if(y=m[E],N=y._gsap||wu(m)[E]._gsap,t._ptLookup[E]=K={},hu[N.id]&&Hr.length&&Fl(),z=w===m?E:w.indexOf(y),G&&(X=new G).init(y,Z||A,t,z,w)!==!1&&(t._pt=b=new Xn(t._pt,y,X.name,0,1,X.render,X,0,X.priority),X._props.forEach(function(tt){K[tt]=b}),X.priority&&(R=1)),!G||Z)for(T in A)ni[T]&&(X=Ru(T,A,t,z,y,w))?X.priority&&(R=1):K[T]=b=Cu.call(t,y,T,"get",A[T],z,w,0,i.stringFilter);t._op&&t._op[E]&&t.kill(y,t._op[E]),M&&t._pt&&(Vr=t,Ke.killTweensOf(y,K,t.globalTime(e)),$=!t.parent,Vr=0),t._pt&&l&&(hu[N.id]=1)}R&&Nu(t),t._onInit&&t._onInit(t)}t._onUpdate=c,t._initted=(!t._op||t._pt)&&!$,d&&e<=0&&v.render(Ti,!0,!0)},dx=function(t,e,n,i,s,o,a,l){var c=(t._pt&&t._ptCache||(t._ptCache={}))[e],h,u,d,f;if(!c)for(c=t._ptCache[e]=[],d=t._ptLookup,f=t._targets.length;f--;){if(h=d[f][e],h&&h.d&&h.d._pt)for(h=h.d._pt;h&&h.p!==e&&h.fp!==e;)h=h._next;if(!h)return mu=1,t.vars[e]="+=0",Pu(t,a),mu=0,l?wa(e+" not eligible for reset. Try splitting into individual properties"):1;c.push(h)}for(f=c.length;f--;)u=c[f],h=u._pt||u,h.s=(i||i===0)&&!s?i:h.s+(i||0)+o*h.c,h.c=n-h.s,u.e&&(u.e=rn(n)+Sn(u.e)),u.b&&(u.b=h.s+Sn(u.b))},px=function(t,e){var n=t[0]?Gr(t[0]).harness:0,i=n&&n.aliases,s,o,a,l;if(!i)return e;s=oo({},e);for(o in i)if(o in s)for(l=i[o].split(","),a=l.length;a--;)s[l[a]]=s[o];return s},mx=function(t,e,n,i){var s=e.ease||i||"power1.inOut",o,a;if(Rn(e))a=n[t]||(n[t]=[]),e.forEach(function(l,c){return a.push({t:c/(e.length-1)*100,v:l,e:s})});else for(o in e)a=n[o]||(n[o]=[]),o==="ease"||a.push({t:parseFloat(t),v:e[o],e:s})},ba=function(t,e,n,i,s){return nn(t)?t.call(e,n,i,s):dn(t)&&~t.indexOf("random(")?ho(t):t},Vl=Mu+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",km={};Wn(Vl+",id,stagger,delay,duration,paused,scrollTrigger",function(r){return km[r]=1});Vl=Vl.split(",");var on=(function(r){fm(t,r);function t(n,i,s,o){var a;typeof i=="number"&&(s.duration=i,i=s,s=null),a=r.call(this,o?i:xa(i))||this;var l=a.vars,c=l.duration,h=l.delay,u=l.immediateRender,d=l.stagger,f=l.overwrite,g=l.keyframes,_=l.defaults,m=l.scrollTrigger,p=i.parent||Ke,w=(Rn(n)||pm(n)?hr(n[0]):"length"in i)?[n]:Ei(n),M,v,P,A,E,T,b,y;if(a._targets=w.length?wu(w):wa("GSAP target "+n+" not found. https://gsap.com",!si.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=f,g||d||Dl(c)||Dl(h)){i=a.vars;var R=i.easeReverse||i.yoyoEase;if(M=a.timeline=new Cn({data:"nested",defaults:_||{},targets:p&&p.data==="nested"?p.vars.targets:w}),M.kill(),M.parent=M._dp=lr(a),M._start=0,d||Dl(c)||Dl(h)){if(A=w.length,b=d&&Cm(d),$i(d))for(E in d)~Vl.indexOf(E)&&(y||(y={}),y[E]=d[E]);for(v=0;v<A;v++)P=kl(i,km),P.stagger=0,R&&(P.easeReverse=R),y&&oo(P,y),T=w[v],P.duration=+ba(c,lr(a),v,T,w),P.delay=(+ba(h,lr(a),v,T,w)||0)-a._delay,!d&&A===1&&P.delay&&(a._delay=h=P.delay,a._start+=h,P.delay=0),M.to(T,P,b?b(v,T,w):0),M._ease=Ae.none;M.duration()?c=h=0:a.timeline=0}else if(g){xa(pi(M.vars.defaults,{ease:"none"})),M._ease=vs(g.ease||i.ease||"none");var N=0,G,X,K;if(Rn(g))g.forEach(function(z){return M.to(w,z,">")}),M.duration();else{P={};for(E in g)E==="ease"||E==="easeEach"||mx(E,g[E],P,g.easeEach);for(E in P)for(G=P[E].sort(function(z,Z){return z.t-Z.t}),N=0,v=0;v<G.length;v++)X=G[v],K={ease:X.e,duration:(X.t-(v?G[v-1].t:0))/100*c},K[E]=X.v,M.to(w,K,N),N+=K.duration;M.duration()<c&&M.to({},{duration:c-M.duration()})}}c||a.duration(c=M.duration())}else a.timeline=0;return f===!0&&!gu&&(Vr=lr(a),Ke.killTweensOf(w),Vr=0),qi(p,lr(a),s),i.reversed&&a.reverse(),i.paused&&a.paused(!0),(u||!c&&!g&&a._start===Je(p._time)&&ri(u)&&Xy(lr(a))&&p.data!=="nested")&&(a._tTime=-Ne,a.render(Math.max(0,-h)||0)),m&&Sm(lr(a),m),a}var e=t.prototype;return e.render=function(i,s,o){var a=this._time,l=this._tDur,c=this._dur,h=i<0,u=i>l-Ne&&!h?l:i<Ne?0:i,d,f,g,_,m,p,w,M;if(!c)qy(this,i,s,o);else if(u!==this._tTime||!i||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==h||this._lazy){if(d=u,M=this.timeline,this._repeat){if(_=c+this._rDelay,this._repeat<-1&&h)return this.totalTime(_*100+i,s,o);if(d=Je(u%_),u===l?(g=this._repeat,d=c):(m=Je(u/_),g=~~m,g&&g===m?(d=c,g--):d>c&&(d=c)),p=this._yoyo&&g&1,p&&(d=c-d),m=ao(this._tTime,_),d===a&&!o&&this._initted&&g===m)return this._tTime=u,this;g!==m&&this.vars.repeatRefresh&&!p&&!this._lock&&d!==_&&this._initted&&(this._lock=o=1,this.render(Je(_*g),!0).invalidate()._lock=0)}if(!this._initted){if(Tm(this,h?i:d,o,s,u))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&g!==m))return this;if(c!==this._dur)return this.render(i,s,o)}if(this._rEase){var v=d<a;if(v!==this._inv){var P=v?a:c-a;this._inv=v,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=a,this._invRecip=P?(v?-1:1)/P:0,this._invScale=v?-this.ratio:1-this.ratio,this._invEase=v?this._rEase:this._ease}this.ratio=w=this._invRatio+this._invScale*this._invEase((d-this._invTime)*this._invRecip)}else this.ratio=w=this._ease(d/c);if(this._from&&(this.ratio=w=1-w),this._tTime=u,this._time=d,!this._act&&this._ts&&(this._act=1,this._lazy=0),!a&&u&&!s&&!m&&(fi(this,"onStart"),this._tTime!==u))return this;for(f=this._pt;f;)f.r(w,f.d),f=f._next;M&&M.render(i<0?i:M._dur*M._ease(d/this._dur),s,o)||this._startAt&&(this._zTime=i),this._onUpdate&&!s&&(h&&uu(this,i,s,o),fi(this,"onUpdate")),this._repeat&&g!==m&&this.vars.onRepeat&&!s&&this.parent&&fi(this,"onRepeat"),(u===this._tDur||!u)&&this._tTime===u&&(h&&!this._onUpdate&&uu(this,i,!0,!0),(i||!c)&&(u===this._tDur&&this._ts>0||!u&&this._ts<0)&&Wr(this,1),!s&&!(h&&!a)&&(u||a||p)&&(fi(this,u===l?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom()))}return this},e.targets=function(){return this._targets},e.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),r.prototype.invalidate.call(this,i)},e.resetTo=function(i,s,o,a,l){Ta||ii.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),h;return this._initted||Pu(this,c),h=this._ease(c/this._dur),dx(this,i,s,o,a,h,c,l)?this.resetTo(i,s,o,a,1):(ql(this,0),this.parent||Mm(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},e.kill=function(i,s){if(s===void 0&&(s="all"),!i&&(!s||s==="all"))return this._lazy=this._pt=0,this.parent?_a(this):this.scrollTrigger&&this.scrollTrigger.kill(!!wn),this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(i,s,Vr&&Vr.vars.overwrite!==!0)._first||_a(this),this.parent&&o!==this.timeline.totalDuration()&&lo(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,l=i?Ei(i):a,c=this._ptLookup,h=this._pt,u,d,f,g,_,m,p;if((!s||s==="all")&&Gy(a,l))return s==="all"&&(this._pt=0),_a(this);for(u=this._op=this._op||[],s!=="all"&&(dn(s)&&(_={},Wn(s,function(w){return _[w]=1}),s=_),s=px(a,s)),p=a.length;p--;)if(~l.indexOf(a[p])){d=c[p],s==="all"?(u[p]=s,g=d,f={}):(f=u[p]=u[p]||{},g=s);for(_ in g)m=d&&d[_],m&&((!("kill"in m.d)||m.d.kill(_)===!0)&&Xl(this,m,"_pt"),delete d[_]),f!=="all"&&(f[_]=1)}return this._initted&&!this._pt&&h&&_a(this),this},t.to=function(i,s){return new t(i,s,arguments[2])},t.from=function(i,s){return va(1,arguments)},t.delayedCall=function(i,s,o,a){return new t(s,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:s,onReverseComplete:s,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},t.fromTo=function(i,s,o){return va(2,arguments)},t.set=function(i,s){return s.duration=0,s.repeatDelay||(s.repeat=0),new t(i,s)},t.killTweensOf=function(i,s,o){return Ke.killTweensOf(i,s,o)},t})(Ea);pi(on.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});Wn("staggerTo,staggerFrom,staggerFromTo",function(r){on[r]=function(){var t=new Cn,e=fu.call(arguments,0);return e.splice(r==="staggerFromTo"?5:4,0,0),t[r].apply(t,e)}});var Iu=function(t,e,n){return t[e]=n},Bm=function(t,e,n){return t[e](n)},gx=function(t,e,n,i){return t[e](i.fp,n)},_x=function(t,e,n){return t.setAttribute(e,n)},$l=function(t,e){return nn(t[e])?Bm:Gl(t[e])&&t.setAttribute?_x:Iu},zm=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e6)/1e6,e)},yx=function(t,e){return e.set(e.t,e.p,!!(e.s+e.c*t),e)},Du=function(t,e){var n=e._pt,i="";if(!t&&e.b)i=e.b;else if(t===1&&e.e)i=e.e;else{for(;n;)i=n.p+(n.m?n.m(n.s+n.c*t):Math.round((n.s+n.c*t)*1e4)/1e4)+i,n=n._next;i+=e.c}e.set(e.t,e.p,i,e)},Lu=function(t,e){for(var n=e._pt;n;)n.r(t,n.d),n=n._next},xx=function(t,e,n,i){for(var s=this._pt,o;s;)o=s._next,s.p===i&&s.modifier(t,e,n),s=o},vx=function(t){for(var e=this._pt,n,i;e;)i=e._next,e.p===t&&!e.op||e.op===t?Xl(this,e,"_pt"):e.dep||(n=1),e=i;return!n},bx=function(t,e,n,i){i.mSet(t,e,i.m.call(i.tween,n,i.mt),i)},Nu=function(t){for(var e=t._pt,n,i,s,o;e;){for(n=e._next,i=s;i&&i.pr>e.pr;)i=i._next;(e._prev=i?i._prev:o)?e._prev._next=e:s=e,(e._next=i)?i._prev=e:o=e,e=n}t._pt=s},Xn=(function(){function r(e,n,i,s,o,a,l,c,h){this.t=n,this.s=s,this.c=o,this.p=i,this.r=a||zm,this.d=l||this,this.set=c||Iu,this.pr=h||0,this._next=e,e&&(e._prev=this)}var t=r.prototype;return t.modifier=function(n,i,s){this.mSet=this.mSet||this.set,this.set=bx,this.m=n,this.mt=s,this.tween=i},r})();Wn(Mu+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(r){return bu[r]=1});di.TweenMax=di.TweenLite=on;di.TimelineLite=di.TimelineMax=Cn;Ke=new Cn({sortChildren:!1,defaults:Ma,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});si.stringFilter=Eu;var bs=[],Ul={},Mx=[],um=0,wx=0,ou=function(t){return(Ul[t]||Mx).map(function(e){return e()})},Aa=function(){var t=Date.now(),e=[];t-um>2&&(ou("matchMediaInit"),bs.forEach(function(n){var i=n.queries,s=n.conditions,o,a,l,c;for(a in i)o=Yi.matchMedia(i[a]).matches,o&&(l=1),o!==s[a]&&(s[a]=o,c=1);c&&(n.revert(),l&&e.push(n))}),ou("matchMediaRevert"),e.forEach(function(n){return n.onMatch(n,function(i){return n.add(null,i)})}),um=t,ou("matchMedia"))},Vm=(function(){function r(e,n){this.selector=n&&du(n),this.data=[],this._r=[],this.isReverted=!1,this.id=wx++,e&&this.add(e)}var t=r.prototype;return t.add=function(n,i,s){nn(n)&&(s=i,i=n,n=nn);var o=this,a=function(){var c=Ye,h=o.selector,u;return c&&c!==o&&c.data.push(o),s&&(o.selector=du(s)),Ye=o,u=i.apply(o,arguments),nn(u)&&o._r.push(u),Ye=c,o.selector=h,o.isReverted=!1,u};return o.last=a,n===nn?a(o,function(l){return o.add(null,l)}):n?o[n]=a:a},t.ignore=function(n){var i=Ye;Ye=null,n(this),Ye=i},t.getTweens=function(){var n=[];return this.data.forEach(function(i){return i instanceof r?n.push.apply(n,i.getTweens()):i instanceof on&&!(i.parent&&i.parent.data==="nested")&&n.push(i)}),n},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(n,i){var s=this;if(n?(function(){for(var a=s.getTweens(),l=s.data.length,c;l--;)c=s.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(h){return a.splice(a.indexOf(h),1)}));for(a.map(function(h){return{g:h._dur||h._delay||h._sat&&!h._sat.vars.immediateRender?h.globalTime(0):-1/0,t:h}}).sort(function(h,u){return u.g-h.g||-1/0}).forEach(function(h){return h.t.revert(n)}),l=s.data.length;l--;)c=s.data[l],c instanceof Cn?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof on)&&c.revert&&c.revert(n);s._r.forEach(function(h){return h(n,s)}),s.isReverted=!0})():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),i){for(var o=bs.length;o--;)bs[o].id===this.id&&bs.splice(o,1);this._mqs&&this._mqs.forEach(function(a){return a.removeListener?a.removeListener(Aa):a.removeEventListener("change",Aa)}),this._mqs=null}},t.revert=function(n){this.kill(n||{})},r})(),Sx=(function(){function r(e){this.contexts=[],this.scope=e,Ye&&Ye.data.push(this)}var t=r.prototype;return t.add=function(n,i,s){$i(n)||(n={matches:n});var o=new Vm(0,s||this.scope),a=o.conditions={},l,c,h;Ye&&!o.selector&&(o.selector=Ye.selector),this.contexts.push(o),i=o.add("onMatch",i),o.queries=n;for(c in n)c==="all"?h=1:(l=Yi.matchMedia(n[c]),l&&(bs.indexOf(o)<0&&bs.push(o),(a[c]=l.matches)&&(h=1),l.addListener?l.addListener(Aa):l.addEventListener("change",Aa),(o._mqs||(o._mqs=[])).push(l)));return h&&i(o,function(u){return o.add(null,u)}),this},t.revert=function(n){this.kill(n||{})},t.kill=function(n){this.contexts.forEach(function(i){return i.kill(n,!0)})},r})(),Hl={registerPlugin:function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];e.forEach(function(i){return Nm(i)})},timeline:function(t){return new Cn(t)},getTweensOf:function(t,e){return Ke.getTweensOf(t,e)},getProperty:function(t,e,n,i){dn(t)&&(t=Ei(t)[0]);var s=Gr(t||{}).get,o=n?bm:vm;return n==="native"&&(n=""),t&&(e?o((ni[e]&&ni[e].get||s)(t,e,n,i)):function(a,l,c){return o((ni[a]&&ni[a].get||s)(t,a,l,c))})},quickSetter:function(t,e,n){if(t=Ei(t),t.length>1){var i=t.map(function(h){return Pn.quickSetter(h,e,n)}),s=i.length;return function(h){for(var u=s;u--;)i[u](h)}}t=t[0]||{};var o=ni[e],a=Gr(t),l=a.harness&&(a.harness.aliases||{})[e]||e,c=o?function(h){var u=new o;so._pt=0,u.init(t,n?h+n:h,so,0,[t]),u.render(1,u),so._pt&&Lu(1,so)}:a.set(t,l);return o?c:function(h){return c(t,l,n?h+n:h,a,1)}},quickTo:function(t,e,n){var i,s=Pn.to(t,pi((i={},i[e]="+=0.1",i.paused=!0,i.stagger=0,i),n||{})),o=function(l,c,h){return s.resetTo(e,l,c,h)};return o.tween=s,o},isTweening:function(t){return Ke.getTweensOf(t,!0).length>0},defaults:function(t){return t&&t.ease&&(t.ease=vs(t.ease,Ma.ease)),om(Ma,t||{})},config:function(t){return om(si,t||{})},registerEffect:function(t){var e=t.name,n=t.effect,i=t.plugins,s=t.defaults,o=t.extendTimeline;(i||"").split(",").forEach(function(a){return a&&!ni[a]&&!di[a]&&wa(e+" effect requires "+a+" plugin.")}),nu[e]=function(a,l,c){return n(Ei(a),pi(l||{},s),c)},o&&(Cn.prototype[e]=function(a,l,c){return this.add(nu[e](a,$i(l)?l:(c=l)&&{},this),c)})},registerEase:function(t,e){Ae[t]=vs(e)},parseEase:function(t,e){return arguments.length?vs(t,e):Ae},getById:function(t){return Ke.getById(t)},exportRoot:function(t,e){t===void 0&&(t={});var n=new Cn(t),i,s;for(n.smoothChildTiming=ri(t.smoothChildTiming),Ke.remove(n),n._dp=0,n._time=n._tTime=Ke._time,i=Ke._first;i;)s=i._next,(e||!(!i._dur&&i instanceof on&&i.vars.onComplete===i._targets[0]))&&qi(n,i,i._start-i._delay),i=s;return qi(Ke,n,0),n},context:function(t,e){return t?new Vm(t,e):Ye},matchMedia:function(t){return new Sx(t)},matchMediaRefresh:function(){return bs.forEach(function(t){var e=t.conditions,n,i;for(i in e)e[i]&&(e[i]=!1,n=1);n&&t.revert()})||Aa()},addEventListener:function(t,e){var n=Ul[t]||(Ul[t]=[]);~n.indexOf(e)||n.push(e)},removeEventListener:function(t,e){var n=Ul[t],i=n&&n.indexOf(e);i>=0&&n.splice(i,1)},utils:{wrap:ex,wrapYoyo:nx,distribute:Cm,random:Pm,snap:Rm,normalize:tx,getUnit:Sn,clamp:Jy,splitColor:Um,toArray:Ei,selector:du,mapRange:Dm,pipe:jy,unitize:Qy,interpolate:ix,shuffle:Am},install:gm,effects:nu,ticker:ii,updateRoot:Cn.updateRoot,plugins:ni,globalTimeline:Ke,core:{PropTween:Xn,globals:_m,Tween:on,Timeline:Cn,Animation:Ea,getCache:Gr,_removeLinkedListItem:Xl,reverting:function(){return wn},context:function(t){return t&&Ye&&(Ye.data.push(t),t._ctx=Ye),Ye},suppressOverwrites:function(t){return gu=t}}};Wn("to,from,fromTo,delayedCall,set,killTweensOf",function(r){return Hl[r]=on[r]});ii.add(Cn.updateRoot);so=Hl.to({},{duration:0});var Tx=function(t,e){for(var n=t._pt;n&&n.p!==e&&n.op!==e&&n.fp!==e;)n=n._next;return n},Ex=function(t,e){var n=t._targets,i,s,o;for(i in e)for(s=n.length;s--;)o=t._ptLookup[s][i],o&&(o=o.d)&&(o._pt&&(o=Tx(o,i)),o&&o.modifier&&o.modifier(e[i],t,n[s],i))},au=function(t,e){return{name:t,headless:1,rawVars:1,init:function(i,s,o){o._onInit=function(a){var l,c;if(dn(s)&&(l={},Wn(s,function(h){return l[h]=1}),s=l),e){l={};for(c in s)l[c]=e(s[c]);s=l}Ex(a,s)}}}},Pn=Hl.registerPlugin({name:"attr",init:function(t,e,n,i,s){var o,a,l;this.tween=n;for(o in e)l=t.getAttribute(o)||"",a=this.add(t,"setAttribute",(l||0)+"",e[o],i,s,0,0,o),a.op=o,a.b=l,this._props.push(o)},render:function(t,e){for(var n=e._pt;n;)wn?n.set(n.t,n.p,n.b,n):n.r(t,n.d),n=n._next}},{name:"endArray",headless:1,init:function(t,e){for(var n=e.length;n--;)this.add(t,n,t[n]||0,e[n],0,0,0,0,0,1)}},au("roundProps",pu),au("modifiers"),au("snap",Rm))||Hl;on.version=Cn.version=Pn.version="3.15.1";mm=1;_u()&&co();var Ax=Ae.Power0,Cx=Ae.Power1,Rx=Ae.Power2,Px=Ae.Power3,Ix=Ae.Power4,Dx=Ae.Linear,Lx=Ae.Quad,Nx=Ae.Cubic,Ux=Ae.Quart,Ox=Ae.Quint,Fx=Ae.Strong,kx=Ae.Elastic,Bx=Ae.Back,zx=Ae.SteppedEase,Vx=Ae.Bounce,Hx=Ae.Sine,Gx=Ae.Expo,Wx=Ae.Circ;var Hm,Yr,fo,zu,Cs,Xx,Gm,Vu,Yx=function(){return typeof window<"u"},fr={},As=180/Math.PI,po=Math.PI/180,uo=Math.atan2,Wm=1e8,Hu=/([A-Z])/g,qx=/(left|right|width|margin|padding|x)/i,$x=/[\s,\(]\S/,Zi={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},Ou=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},Zx=function(t,e){return e.set(e.t,e.p,t===1?e.e:Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},Jx=function(t,e){return e.set(e.t,e.p,t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},Kx=function(t,e){return e.set(e.t,e.p,t===1?e.e:t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},jx=function(t,e){var n=e.s+e.c*t;e.set(e.t,e.p,~~(n+(n<0?-.5:.5))+e.u,e)},jm=function(t,e){return e.set(e.t,e.p,t?e.e:e.b,e)},Qm=function(t,e){return e.set(e.t,e.p,t!==1?e.b:e.e,e)},Qx=function(t,e,n){return t.style[e]=n},tv=function(t,e,n){return t.style.setProperty(e,n)},ev=function(t,e,n){return t._gsap[e]=n},nv=function(t,e,n){return t._gsap.scaleX=t._gsap.scaleY=n},iv=function(t,e,n,i,s){var o=t._gsap;o.scaleX=o.scaleY=n,o.renderTransform(s,o)},rv=function(t,e,n,i,s){var o=t._gsap;o[e]=n,o.renderTransform(s,o)},je="transform",oi=je+"Origin",sv=function r(t,e){var n=this,i=this.target,s=i.style,o=i._gsap;if(t in fr&&s){if(this.tfm=this.tfm||{},t!=="transform")t=Zi[t]||t,~t.indexOf(",")?t.split(",").forEach(function(a){return n.tfm[a]=ur(i,a)}):this.tfm[t]=o.x?o[t]:ur(i,t),t===oi&&(this.tfm.zOrigin=o.zOrigin);else return Zi.transform.split(",").forEach(function(a){return r.call(n,a,e)});if(this.props.indexOf(je)>=0)return;o.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(oi,e,"")),t=je}(s||e)&&this.props.push(t,e,s[t])},tg=function(t){t.translate&&(t.removeProperty("translate"),t.removeProperty("scale"),t.removeProperty("rotate"))},ov=function(){var t=this.props,e=this.target,n=e.style,i=e._gsap,s,o;for(s=0;s<t.length;s+=3)t[s+1]?t[s+1]===2?e[t[s]](t[s+2]):e[t[s]]=t[s+2]:t[s+2]?n[t[s]]=t[s+2]:n.removeProperty(t[s].substr(0,2)==="--"?t[s]:t[s].replace(Hu,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)i[o]=this.tfm[o];i.svg&&(i.renderTransform(),e.setAttribute("data-svg-origin",this.svgo||"")),s=Vu(),(!s||!s.isStart)&&!n[je]&&(tg(n),i.zOrigin&&n[oi]&&(n[oi]+=" "+i.zOrigin+"px",i.zOrigin=0,i.renderTransform()),i.uncache=1)}},eg=function(t,e){var n={target:t,props:[],revert:ov,save:sv};return t._gsap||Pn.core.getCache(t),e&&t.style&&t.nodeType&&e.split(",").forEach(function(i){return n.save(i)}),n},ng,Fu=function(t,e){var n=Yr.createElementNS?Yr.createElementNS((e||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),t):Yr.createElement(t);return n&&n.style?n:Yr.createElement(t)},_i=function r(t,e,n){var i=getComputedStyle(t);return i[e]||i.getPropertyValue(e.replace(Hu,"-$1").toLowerCase())||i.getPropertyValue(e)||!n&&r(t,mo(e)||e,1)||""},Xm="O,Moz,ms,Ms,Webkit".split(","),mo=function(t,e,n){var i=e||Cs,s=i.style,o=5;if(t in s&&!n)return t;for(t=t.charAt(0).toUpperCase()+t.substr(1);o--&&!(Xm[o]+t in s););return o<0?null:(o===3?"ms":o>=0?Xm[o]:"")+t},ku=function(){Yx()&&window.document&&(Hm=window,Yr=Hm.document,fo=Yr.documentElement,Cs=Fu("div")||{style:{}},Xx=Fu("div"),je=mo(je),oi=je+"Origin",Cs.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",ng=!!mo("perspective"),Vu=Pn.core.reverting,zu=1)},Ym=function(t){var e=t.ownerSVGElement,n=Fu("svg",e&&e.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),i=t.cloneNode(!0),s;i.style.display="block",n.appendChild(i),fo.appendChild(n);try{s=i.getBBox()}catch{}return n.removeChild(i),fo.removeChild(n),s},qm=function(t,e){for(var n=e.length;n--;)if(t.hasAttribute(e[n]))return t.getAttribute(e[n])},ig=function(t){var e,n;try{e=t.getBBox()}catch{e=Ym(t),n=1}return e&&(e.width||e.height)||n||(e=Ym(t)),e&&!e.width&&!e.x&&!e.y?{x:+qm(t,["x","cx","x1"])||0,y:+qm(t,["y","cy","y1"])||0,width:0,height:0}:e},rg=function(t){return!!(t.getCTM&&(!t.parentNode||t.ownerSVGElement)&&ig(t))},$r=function(t,e){if(e){var n=t.style,i;e in fr&&e!==oi&&(e=je),n.removeProperty?(i=e.substr(0,2),(i==="ms"||e.substr(0,6)==="webkit")&&(e="-"+e),n.removeProperty(i==="--"?e:e.replace(Hu,"-$1").toLowerCase())):n.removeAttribute(e)}},qr=function(t,e,n,i,s,o){var a=new Xn(t._pt,e,n,0,1,o?Qm:jm);return t._pt=a,a.b=i,a.e=s,t._props.push(n),a},$m={deg:1,rad:1,turn:1},av={grid:1,flex:1},Zr=function r(t,e,n,i){var s=parseFloat(n)||0,o=(n+"").trim().substr((s+"").length)||"px",a=Cs.style,l=qx.test(e),c=t.tagName.toLowerCase()==="svg",h=(c?"client":"offset")+(l?"Width":"Height"),u=100,d=i==="px",f=i==="%",g,_,m,p;if(i===o||!s||$m[i]||$m[o])return s;if(o!=="px"&&!d&&(s=r(t,e,n,"px")),p=t.getCTM&&rg(t),(f||o==="%")&&(fr[e]||~e.indexOf("adius")))return g=p?t.getBBox()[l?"width":"height"]:t[h],rn(f?s/g*u:s/100*g);if(a[l?"width":"height"]=u+(d?o:i),_=i!=="rem"&&~e.indexOf("adius")||i==="em"&&t.appendChild&&!c?t:t.parentNode,p&&(_=(t.ownerSVGElement||{}).parentNode),(!_||_===Yr||!_.appendChild)&&(_=Yr.body),m=_._gsap,m&&f&&m.width&&l&&m.time===ii.time&&!m.uncache)return rn(s/m.width*u);if(f&&(e==="height"||e==="width")){var w=t.style[e];t.style[e]=u+i,g=t[h],w?t.style[e]=w:$r(t,e)}else(f||o==="%")&&!av[_i(_,"display")]&&(a.position=_i(t,"position")),_===t&&(a.position="static"),_.appendChild(Cs),g=Cs[h],_.removeChild(Cs),a.position="absolute";return l&&f&&(m=Gr(_),m.time=ii.time,m.width=_[h]),rn(d?g*s/u:g&&s?u/g*s:0)},ur=function(t,e,n,i){var s;return zu||ku(),e in Zi&&e!=="transform"&&(e=Zi[e],~e.indexOf(",")&&(e=e.split(",")[0])),fr[e]&&e!=="transform"?(s=Ia(t,i),s=e!=="transformOrigin"?s[e]:s.svg?s.origin:Jl(_i(t,oi))+" "+s.zOrigin+"px"):(s=t.style[e],(!s||s==="auto"||i||~(s+"").indexOf("calc("))&&(s=Zl[e]&&Zl[e](t,e,n)||_i(t,e)||Su(t,e)||(e==="opacity"?1:0))),n&&!~(s+"").trim().indexOf(" ")?Zr(t,e,s,n)+n:s},lv=function(t,e,n,i){if(!n||n==="none"){var s=mo(e,t,1),o=s&&_i(t,s,1);o&&o!==n?(e=s,n=o):e==="borderColor"&&(n=_i(t,"borderTopColor"))}var a=new Xn(this._pt,t.style,e,0,1,Du),l=0,c=0,h,u,d,f,g,_,m,p,w,M,v,P;if(a.b=n,a.e=i,n+="",i+="",i.substring(0,6)==="var(--"&&(i=_i(t,i.substring(4,i.indexOf(")")))),i==="auto"&&(_=t.style[e],t.style[e]=i,i=_i(t,e)||i,_?t.style[e]=_:$r(t,e)),h=[n,i],Eu(h),n=h[0],i=h[1],d=n.match(Ms)||[],P=i.match(Ms)||[],P.length){for(;u=Ms.exec(i);)m=u[0],w=i.substring(l,u.index),g?g=(g+1)%5:(w.substr(-5)==="rgba("||w.substr(-5)==="hsla(")&&(g=1),m!==(_=d[c++]||"")&&(f=parseFloat(_)||0,v=_.substr((f+"").length),m.charAt(1)==="="&&(m=ws(f,m)+v),p=parseFloat(m),M=m.substr((p+"").length),l=Ms.lastIndex-M.length,M||(M=M||si.units[e]||v,l===i.length&&(i+=M,a.e+=M)),v!==M&&(f=Zr(t,e,_,M)||0),a._pt={_next:a._pt,p:w||c===1?w:",",s:f,c:p-f,m:g&&g<4||e==="zIndex"?Math.round:0});a.c=l<i.length?i.substring(l,i.length):""}else a.r=e==="display"&&i==="none"?Qm:jm;return xu.test(i)&&(a.e=0),this._pt=a,a},Zm={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},cv=function(t){var e=t.split(" "),n=e[0],i=e[1]||"50%";return(n==="top"||n==="bottom"||i==="left"||i==="right")&&(t=n,n=i,i=t),e[0]=Zm[n]||n,e[1]=Zm[i]||i,e.join(" ")},hv=function(t,e){if(e.tween&&e.tween._time===e.tween._dur){var n=e.t,i=n.style,s=e.u,o=n._gsap,a,l,c;if(s==="all"||s===!0)i.cssText="",l=1;else for(s=s.split(","),c=s.length;--c>-1;)a=s[c],fr[a]&&(l=1,a=a==="transformOrigin"?oi:je),$r(n,a);l&&($r(n,je),o&&(o.svg&&n.removeAttribute("transform"),i.scale=i.rotate=i.translate="none",Ia(n,1),o.uncache=1,tg(i)))}},Zl={clearProps:function(t,e,n,i,s){if(s.data!=="isFromStart"){var o=t._pt=new Xn(t._pt,e,n,0,0,hv);return o.u=i,o.pr=-10,o.tween=s,t._props.push(n),1}}},Pa=[1,0,0,1,0,0],sg={},og=function(t){return t==="matrix(1, 0, 0, 1, 0, 0)"||t==="none"||!t},Jm=function(t){var e=_i(t,je);return og(e)?Pa:e.substr(7).match(yu).map(rn)},Gu=function(t,e){var n=t._gsap||Gr(t),i=t.style,s=Jm(t),o,a,l,c;return n.svg&&t.getAttribute("transform")?(l=t.transform.baseVal.consolidate().matrix,s=[l.a,l.b,l.c,l.d,l.e,l.f],s.join(",")==="1,0,0,1,0,0"?Pa:s):(s===Pa&&!t.offsetParent&&t!==fo&&!n.svg&&(l=i.display,i.display="block",o=t.parentNode,(!o||!t.offsetParent&&!t.getBoundingClientRect().width)&&(c=1,a=t.nextElementSibling,fo.appendChild(t)),s=Jm(t),l?i.display=l:$r(t,"display"),c&&(a?o.insertBefore(t,a):o?o.appendChild(t):fo.removeChild(t))),e&&s.length>6?[s[0],s[1],s[4],s[5],s[12],s[13]]:s)},Bu=function(t,e,n,i,s,o){var a=t._gsap,l=s||Gu(t,!0),c=a.xOrigin||0,h=a.yOrigin||0,u=a.xOffset||0,d=a.yOffset||0,f=l[0],g=l[1],_=l[2],m=l[3],p=l[4],w=l[5],M=e.split(" "),v=parseFloat(M[0])||0,P=parseFloat(M[1])||0,A,E,T,b;n?l!==Pa&&(E=f*m-g*_)&&(T=v*(m/E)+P*(-_/E)+(_*w-m*p)/E,b=v*(-g/E)+P*(f/E)-(f*w-g*p)/E,v=T,P=b):(A=ig(t),v=A.x+(~M[0].indexOf("%")?v/100*A.width:v),P=A.y+(~(M[1]||M[0]).indexOf("%")?P/100*A.height:P)),i||i!==!1&&a.smooth?(p=v-c,w=P-h,a.xOffset=u+(p*f+w*_)-p,a.yOffset=d+(p*g+w*m)-w):a.xOffset=a.yOffset=0,a.xOrigin=v,a.yOrigin=P,a.smooth=!!i,a.origin=e,a.originIsAbsolute=!!n,t.style[oi]="0px 0px",o&&(qr(o,a,"xOrigin",c,v),qr(o,a,"yOrigin",h,P),qr(o,a,"xOffset",u,a.xOffset),qr(o,a,"yOffset",d,a.yOffset)),t.setAttribute("data-svg-origin",v+" "+P)},Ia=function(t,e){var n=t._gsap||new Au(t);if("x"in n&&!e&&!n.uncache)return n;var i=t.style,s=n.scaleX<0,o="px",a="deg",l=getComputedStyle(t),c=_i(t,oi)||"0",h,u,d,f,g,_,m,p,w,M,v,P,A,E,T,b,y,R,N,G,X,K,z,Z,$,tt,L,bt,kt,Kt,j,at;return h=u=d=_=m=p=w=M=v=0,f=g=1,n.svg=!!(t.getCTM&&rg(t)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(i[je]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[je]!=="none"?l[je]:"")),i.scale=i.rotate=i.translate="none"),E=Gu(t,n.svg),n.svg&&(n.uncache?($=t.getBBox(),c=n.xOrigin-$.x+"px "+(n.yOrigin-$.y)+"px",Z=""):Z=!e&&t.getAttribute("data-svg-origin"),Bu(t,Z||c,!!Z||n.originIsAbsolute,n.smooth!==!1,E)),P=n.xOrigin||0,A=n.yOrigin||0,E!==Pa&&(R=E[0],N=E[1],G=E[2],X=E[3],h=K=E[4],u=z=E[5],E.length===6?(f=Math.sqrt(R*R+N*N),g=Math.sqrt(X*X+G*G),_=R||N?uo(N,R)*As:0,w=G||X?uo(G,X)*As+_:0,w&&(g*=Math.abs(Math.cos(w*po))),n.svg&&(h-=P-(P*R+A*G),u-=A-(P*N+A*X))):(at=E[6],Kt=E[7],L=E[8],bt=E[9],kt=E[10],j=E[11],h=E[12],u=E[13],d=E[14],T=uo(at,kt),m=T*As,T&&(b=Math.cos(-T),y=Math.sin(-T),Z=K*b+L*y,$=z*b+bt*y,tt=at*b+kt*y,L=K*-y+L*b,bt=z*-y+bt*b,kt=at*-y+kt*b,j=Kt*-y+j*b,K=Z,z=$,at=tt),T=uo(-G,kt),p=T*As,T&&(b=Math.cos(-T),y=Math.sin(-T),Z=R*b-L*y,$=N*b-bt*y,tt=G*b-kt*y,j=X*y+j*b,R=Z,N=$,G=tt),T=uo(N,R),_=T*As,T&&(b=Math.cos(T),y=Math.sin(T),Z=R*b+N*y,$=K*b+z*y,N=N*b-R*y,z=z*b-K*y,R=Z,K=$),m&&Math.abs(m)+Math.abs(_)>359.9&&(m=_=0,p=180-p),f=rn(Math.sqrt(R*R+N*N+G*G)),g=rn(Math.sqrt(z*z+at*at)),T=uo(K,z),w=Math.abs(T)>2e-4?T*As:0,v=j?1/(j<0?-j:j):0),n.svg&&(Z=t.getAttribute("transform"),n.forceCSS=t.setAttribute("transform","")||!og(_i(t,je)),Z&&t.setAttribute("transform",Z))),Math.abs(w)>90&&Math.abs(w)<270&&(s?(f*=-1,w+=_<=0?180:-180,_+=_<=0?180:-180):(g*=-1,w+=w<=0?180:-180)),e=e||n.uncache,n.x=h-((n.xPercent=h&&(!e&&n.xPercent||(Math.round(t.offsetWidth/2)===Math.round(-h)?-50:0)))?t.offsetWidth*n.xPercent/100:0)+o,n.y=u-((n.yPercent=u&&(!e&&n.yPercent||(Math.round(t.offsetHeight/2)===Math.round(-u)?-50:0)))?t.offsetHeight*n.yPercent/100:0)+o,n.z=d+o,n.scaleX=rn(f),n.scaleY=rn(g),n.rotation=rn(_)+a,n.rotationX=rn(m)+a,n.rotationY=rn(p)+a,n.skewX=w+a,n.skewY=M+a,n.transformPerspective=v+o,(n.zOrigin=parseFloat(c.split(" ")[2])||!e&&n.zOrigin||0)&&(i[oi]=Jl(c)),n.xOffset=n.yOffset=0,n.force3D=si.force3D,n.renderTransform=n.svg?fv:ng?ag:uv,n.uncache=0,n},Jl=function(t){return(t=t.split(" "))[0]+" "+t[1]},Uu=function(t,e,n){var i=Sn(e);return rn(parseFloat(e)+parseFloat(Zr(t,"x",n+"px",i)))+i},uv=function(t,e){e.z="0px",e.rotationY=e.rotationX="0deg",e.force3D=0,ag(t,e)},Ts="0deg",Ra="0px",Es=") ",ag=function(t,e){var n=e||this,i=n.xPercent,s=n.yPercent,o=n.x,a=n.y,l=n.z,c=n.rotation,h=n.rotationY,u=n.rotationX,d=n.skewX,f=n.skewY,g=n.scaleX,_=n.scaleY,m=n.transformPerspective,p=n.force3D,w=n.target,M=n.zOrigin,v="",P=p==="auto"&&t&&t!==1||p===!0;if(M&&(u!==Ts||h!==Ts)){var A=parseFloat(h)*po,E=Math.sin(A),T=Math.cos(A),b;A=parseFloat(u)*po,b=Math.cos(A),o=Uu(w,o,E*b*-M),a=Uu(w,a,-Math.sin(A)*-M),l=Uu(w,l,T*b*-M+M)}m!==Ra&&(v+="perspective("+m+Es),(i||s)&&(v+="translate("+i+"%, "+s+"%) "),(P||o!==Ra||a!==Ra||l!==Ra)&&(v+=l!==Ra||P?"translate3d("+o+", "+a+", "+l+") ":"translate("+o+", "+a+Es),c!==Ts&&(v+="rotate("+c+Es),h!==Ts&&(v+="rotateY("+h+Es),u!==Ts&&(v+="rotateX("+u+Es),(d!==Ts||f!==Ts)&&(v+="skew("+d+", "+f+Es),(g!==1||_!==1)&&(v+="scale("+g+", "+_+Es),w.style[je]=v||"translate(0, 0)"},fv=function(t,e){var n=e||this,i=n.xPercent,s=n.yPercent,o=n.x,a=n.y,l=n.rotation,c=n.skewX,h=n.skewY,u=n.scaleX,d=n.scaleY,f=n.target,g=n.xOrigin,_=n.yOrigin,m=n.xOffset,p=n.yOffset,w=n.forceCSS,M=parseFloat(o),v=parseFloat(a),P,A,E,T,b;l=parseFloat(l),c=parseFloat(c),h=parseFloat(h),h&&(h=parseFloat(h),c+=h,l+=h),l||c?(l*=po,c*=po,P=Math.cos(l)*u,A=Math.sin(l)*u,E=Math.sin(l-c)*-d,T=Math.cos(l-c)*d,c&&(h*=po,b=Math.tan(c-h),b=Math.sqrt(1+b*b),E*=b,T*=b,h&&(b=Math.tan(h),b=Math.sqrt(1+b*b),P*=b,A*=b)),P=rn(P),A=rn(A),E=rn(E),T=rn(T)):(P=u,T=d,A=E=0),(M&&!~(o+"").indexOf("px")||v&&!~(a+"").indexOf("px"))&&(M=Zr(f,"x",o,"px"),v=Zr(f,"y",a,"px")),(g||_||m||p)&&(M=rn(M+g-(g*P+_*E)+m),v=rn(v+_-(g*A+_*T)+p)),(i||s)&&(b=f.getBBox(),M=rn(M+i/100*b.width),v=rn(v+s/100*b.height)),b="matrix("+P+","+A+","+E+","+T+","+M+","+v+")",f.setAttribute("transform",b),w&&(f.style[je]=b)},dv=function(t,e,n,i,s){var o=360,a=dn(s),l=parseFloat(s)*(a&&~s.indexOf("rad")?As:1),c=l-i,h=i+c+"deg",u,d;return a&&(u=s.split("_")[1],u==="short"&&(c%=o,c!==c%(o/2)&&(c+=c<0?o:-o)),u==="cw"&&c<0?c=(c+o*Wm)%o-~~(c/o)*o:u==="ccw"&&c>0&&(c=(c-o*Wm)%o-~~(c/o)*o)),t._pt=d=new Xn(t._pt,e,n,i,c,Zx),d.e=h,d.u="deg",t._props.push(n),d},Km=function(t,e){for(var n in e)t[n]=e[n];return t},pv=function(t,e,n){var i=Km({},n._gsap),s="perspective,force3D,transformOrigin,svgOrigin",o=n.style,a,l,c,h,u,d,f,g;i.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),o[je]=e,a=Ia(n,1),$r(n,je),n.setAttribute("transform",c)):(c=getComputedStyle(n)[je],o[je]=e,a=Ia(n,1),o[je]=c);for(l in fr)c=i[l],h=a[l],c!==h&&s.indexOf(l)<0&&(f=Sn(c),g=Sn(h),u=f!==g?Zr(n,l,c,g):parseFloat(c),d=parseFloat(h),t._pt=new Xn(t._pt,a,l,u,d-u,Ou),t._pt.u=g||0,t._props.push(l));Km(a,i)};Wn("padding,margin,Width,Radius",function(r,t){var e="Top",n="Right",i="Bottom",s="Left",o=(t<3?[e,n,i,s]:[e+s,e+n,i+n,i+s]).map(function(a){return t<2?r+a:"border"+a+r});Zl[t>1?"border"+r:r]=function(a,l,c,h,u){var d,f;if(arguments.length<4)return d=o.map(function(g){return ur(a,g,c)}),f=d.join(" "),f.split(d[0]).length===5?d[0]:f;d=(h+"").split(" "),f={},o.forEach(function(g,_){return f[g]=d[_]=d[_]||d[(_-1)/2|0]}),a.init(l,f,u)}});var Wu={name:"css",register:ku,targetTest:function(t){return t.style&&t.nodeType},init:function(t,e,n,i,s){var o=this._props,a=t.style,l=n.vars.startAt,c,h,u,d,f,g,_,m,p,w,M,v,P,A,E,T,b;zu||ku(),this.styles=this.styles||eg(t),T=this.styles.props,this.tween=n;for(_ in e)if(_!=="autoRound"&&(h=e[_],!(ni[_]&&Ru(_,e,n,i,t,s)))){if(f=typeof h,g=Zl[_],f==="function"&&(h=h.call(n,i,t,s),f=typeof h),f==="string"&&~h.indexOf("random(")&&(h=ho(h)),g)g(this,t,_,h,n)&&(E=1);else if(_.substr(0,2)==="--")c=(getComputedStyle(t).getPropertyValue(_)+"").trim(),h+="",cr.lastIndex=0,cr.test(c)||(m=Sn(c),p=Sn(h),p?m!==p&&(c=Zr(t,_,c,p)+p):m&&(h+=m)),this.add(a,"setProperty",c,h,i,s,0,0,_),o.push(_),T.push(_,0,a[_]);else if(f!=="undefined"){if(l&&_ in l?(c=typeof l[_]=="function"?l[_].call(n,i,t,s):l[_],dn(c)&&~c.indexOf("random(")&&(c=ho(c)),Sn(c+"")||c==="auto"||(c+=si.units[_]||Sn(ur(t,_))||""),(c+"").charAt(1)==="="&&(c=ur(t,_))):c=ur(t,_),d=parseFloat(c),w=f==="string"&&h.charAt(1)==="="&&h.substr(0,2),w&&(h=h.substr(2)),u=parseFloat(h),_ in Zi&&(_==="autoAlpha"&&(d===1&&ur(t,"visibility")==="hidden"&&u&&(d=0),T.push("visibility",0,a.visibility),qr(this,a,"visibility",d?"inherit":"hidden",u?"inherit":"hidden",!u)),_!=="scale"&&_!=="transform"&&(_=Zi[_],~_.indexOf(",")&&(_=_.split(",")[0]))),M=_ in fr,M){if(this.styles.save(_),b=h,f==="string"&&h.substring(0,6)==="var(--"){if(h=_i(t,h.substring(4,h.indexOf(")"))),h.substring(0,5)==="calc("){var y=t.style.perspective;t.style.perspective=h,h=_i(t,"perspective"),y?t.style.perspective=y:$r(t,"perspective")}u=parseFloat(h)}if(v||(P=t._gsap,P.renderTransform&&!e.parseTransform||Ia(t,e.parseTransform),A=e.smoothOrigin!==!1&&P.smooth,v=this._pt=new Xn(this._pt,a,je,0,1,P.renderTransform,P,0,-1),v.dep=1),_==="scale")this._pt=new Xn(this._pt,P,"scaleY",P.scaleY,(w?ws(P.scaleY,w+u):u)-P.scaleY||0,Ou),this._pt.u=0,o.push("scaleY",_),_+="X";else if(_==="transformOrigin"){T.push(oi,0,a[oi]),h=cv(h),P.svg?Bu(t,h,0,A,0,this):(p=parseFloat(h.split(" ")[2])||0,p!==P.zOrigin&&qr(this,P,"zOrigin",P.zOrigin,p),qr(this,a,_,Jl(c),Jl(h)));continue}else if(_==="svgOrigin"){Bu(t,h,1,A,0,this);continue}else if(_ in sg){dv(this,P,_,d,w?ws(d,w+h):h);continue}else if(_==="smoothOrigin"){qr(this,P,"smooth",P.smooth,h);continue}else if(_==="force3D"){P[_]=h;continue}else if(_==="transform"){pv(this,h,t);continue}}else _ in a||(_=mo(_)||_);if(M||(u||u===0)&&(d||d===0)&&!$x.test(h)&&_ in a)m=(c+"").substr((d+"").length),u||(u=0),p=Sn(h)||(_ in si.units?si.units[_]:m),m!==p&&(d=Zr(t,_,c,p)),this._pt=new Xn(this._pt,M?P:a,_,d,(w?ws(d,w+u):u)-d,!M&&(p==="px"||_==="zIndex")&&e.autoRound!==!1?jx:Ou),this._pt.u=p||0,M&&b!==h?(this._pt.b=c,this._pt.e=b,this._pt.r=Kx):m!==p&&p!=="%"&&(this._pt.b=c,this._pt.r=Jx);else if(_ in a)lv.call(this,t,_,c,w?w+h:h);else if(_ in t)this.add(t,_,c||t[_],w?w+h:h,i,s);else if(_!=="parseTransform"){Wl(_,h);continue}M||(_ in a?T.push(_,0,a[_]):typeof t[_]=="function"?T.push(_,2,t[_]()):T.push(_,1,c||t[_])),o.push(_)}}E&&Nu(this)},render:function(t,e){if(e.tween._time||!Vu())for(var n=e._pt;n;)n.r(t,n.d),n=n._next;else e.styles.revert()},get:ur,aliases:Zi,getSetter:function(t,e,n){var i=Zi[e];return i&&i.indexOf(",")<0&&(e=i),e in fr&&e!==oi&&(t._gsap.x||ur(t,"x"))?n&&Gm===n?e==="scale"?nv:ev:(Gm=n||{})&&(e==="scale"?iv:rv):t.style&&!Gl(t.style[e])?Qx:~e.indexOf("-")?tv:$l(t,e)},core:{_removeProperty:$r,_getMatrix:Gu}};Pn.utils.checkPrefix=mo;Pn.core.getStyleSaver=eg;(function(r,t,e,n){var i=Wn(r+","+t+","+e,function(s){fr[s]=1});Wn(t,function(s){si.units[s]="deg",sg[s]=1}),Zi[i[13]]=r+","+t,Wn(n,function(s){var o=s.split(":");Zi[o[1]]=i[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");Wn("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(r){si.units[r]="px"});Pn.registerPlugin(Wu);var gt=Pn.registerPlugin(Wu)||Pn,vE=gt.core.Tween;function lg(r,t){for(var e=0;e<t.length;e++){var n=t[e];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(r,n.key,n)}}function mv(r,t,e){return t&&lg(r.prototype,t),e&&lg(r,e),r}var Tn,Ql,gv,ai,Jr,Kr,_o,hg,Rs,yo,ug,dr,Ui,fg,dg=function(){return Tn||typeof window<"u"&&(Tn=window.gsap)&&Tn.registerPlugin&&Tn},pg=1,go=[],_e=[],Oi=[],La=Date.now,Xu=function(t,e){return e},_v=function(){var t=yo.core,e=t.bridge||{},n=t._scrollers,i=t._proxies;n.push.apply(n,_e),i.push.apply(i,Oi),_e=n,Oi=i,Xu=function(o,a){return e[o](a)}},mr=function(t,e){return~Oi.indexOf(t)&&Oi[Oi.indexOf(t)+1][e]},Na=function(t){return!!~ug.indexOf(t)},qn=function(t,e,n,i,s){return t.addEventListener(e,n,{passive:i!==!1,capture:!!s})},Yn=function(t,e,n,i){return t.removeEventListener(e,n,!!i)},Kl="scrollLeft",jl="scrollTop",Yu=function(){return dr&&dr.isPressed||_e.cache++},tc=function(t,e){var n=function i(s){if(s||s===0){pg&&ai.history.scrollRestoration!=="manual"&&(ai.history.scrollRestoration="manual");var o=dr&&dr.isPressed;s=i.v=Math.round(s)||(dr&&dr.iOS?1:0),t(s),i.cacheID=_e.cache,o&&Xu("ss",s)}else(e||_e.cache!==i.cacheID||Xu("ref"))&&(i.cacheID=_e.cache,i.v=t());return i.v+i.offset};return n.offset=0,t&&n},In={s:Kl,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:tc(function(r){return arguments.length?ai.scrollTo(r,ln.sc()):ai.pageXOffset||Jr[Kl]||Kr[Kl]||_o[Kl]||0})},ln={s:jl,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:In,sc:tc(function(r){return arguments.length?ai.scrollTo(In.sc(),r):ai.pageYOffset||Jr[jl]||Kr[jl]||_o[jl]||0})},$n=function(t,e){return(e&&e._ctx&&e._ctx.selector||Tn.utils.toArray)(t)[0]||(typeof t=="string"&&Tn.config().nullTargetWarn!==!1?console.warn("Element not found:",t):null)},yv=function(t,e){for(var n=e.length;n--;)if(e[n]===t||e[n].contains(t))return!0;return!1},pr=function(t,e){var n=e.s,i=e.sc;Na(t)&&(t=Jr.scrollingElement||Kr);var s=_e.indexOf(t),o=i===ln.sc?1:2;!~s&&(s=_e.push(t)-1),_e[s+o]||qn(t,"scroll",Yu);var a=_e[s+o],l=a||(_e[s+o]=tc(mr(t,n),!0)||(Na(t)?i:tc(function(c){return arguments.length?t[n]=c:t[n]})));return l.target=t,a||(l.smooth=Tn.getProperty(t,"scrollBehavior")==="smooth"),l},ec=function(t,e,n){var i=t,s=t,o=La(),a=o,l=e||50,c=Math.max(500,l*3),h=function(g,_){var m=La();_||m-o>l?(s=i,i=g,a=o,o=m):n?i+=g:i=s+(g-s)/(m-a)*(o-a)},u=function(){s=i=n?0:i,a=o=0},d=function(g){var _=a,m=s,p=La();return(g||g===0)&&g!==i&&h(g),o===a||p-a>c?0:(i+(n?m:-m))/((n?p:o)-_)*1e3};return{update:h,reset:u,getVelocity:d}},Da=function(t,e){return e&&!t._gsapAllow&&t.cancelable!==!1&&t.preventDefault(),t.changedTouches?t.changedTouches[0]:t},cg=function(t){var e=Math.max.apply(Math,t),n=Math.min.apply(Math,t);return Math.abs(e)>=Math.abs(n)?e:n},mg=function(){yo=Tn.core.globals().ScrollTrigger,yo&&yo.core&&_v()},gg=function(t){return Tn=t||dg(),!Ql&&Tn&&typeof document<"u"&&document.body&&(ai=window,Jr=document,Kr=Jr.documentElement,_o=Jr.body,ug=[ai,Jr,Kr,_o],gv=Tn.utils.clamp,fg=Tn.core.context||function(){},Rs="onpointerenter"in _o?"pointer":"mouse",hg=sn.isTouch=ai.matchMedia&&ai.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in ai||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,Ui=sn.eventTypes=("ontouchstart"in Kr?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in Kr?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return pg=0},500),Ql=1),yo||mg(),Ql};In.op=ln;_e.cache=0;var sn=(function(){function r(e){this.init(e)}var t=r.prototype;return t.init=function(n){Ql||gg(Tn)||console.warn("Please gsap.registerPlugin(Observer)"),yo||mg();var i=n.tolerance,s=n.dragMinimum,o=n.type,a=n.target,l=n.lineHeight,c=n.debounce,h=n.preventDefault,u=n.onStop,d=n.onStopDelay,f=n.ignore,g=n.wheelSpeed,_=n.event,m=n.onDragStart,p=n.onDragEnd,w=n.onDrag,M=n.onPress,v=n.onRelease,P=n.onRight,A=n.onLeft,E=n.onUp,T=n.onDown,b=n.onChangeX,y=n.onChangeY,R=n.onChange,N=n.onToggleX,G=n.onToggleY,X=n.onHover,K=n.onHoverEnd,z=n.onMove,Z=n.ignoreCheck,$=n.isNormalizer,tt=n.onGestureStart,L=n.onGestureEnd,bt=n.onWheel,kt=n.onEnable,Kt=n.onDisable,j=n.onClick,at=n.scrollSpeed,ut=n.capture,st=n.allowClicks,Et=n.lockAxis,Dt=n.onLockAxis;this.target=a=$n(a)||Kr,this.vars=n,f&&(f=Tn.utils.toArray(f)),i=i||1e-9,s=s||0,g=g||1,at=at||1,o=o||"wheel,touch,pointer",c=c!==!1,l||(l=parseFloat(ai.getComputedStyle(_o).lineHeight)||22);var Zt,Yt,Ut,Bt,O,se,qt,q=this,Rt=0,ee=0,Lt=n.passive||!h&&n.passive!==!1,I=pr(a,In),S=pr(a,ln),k=I(),nt=S(),ot=~o.indexOf("touch")&&!~o.indexOf("pointer")&&Ui[0]==="pointerdown",et=Na(a),wt=a.ownerDocument||Jr,yt=[0,0,0],Tt=[0,0,0],re=0,pt=function(){return re=La()},_t=function(It,ae){return(q.event=It)&&f&&yv(It.target,f)||ae&&ot&&It.pointerType!=="touch"||Z&&Z(It,ae)},$t=function(){q._vx.reset(),q._vy.reset(),Yt.pause(),u&&u(q)},Xt=function(){var It=q.deltaX=cg(yt),ae=q.deltaY=cg(Tt),At=Math.abs(It)>=i,te=Math.abs(ae)>=i;R&&(At||te)&&R(q,It,ae,yt,Tt),At&&(P&&q.deltaX>0&&P(q),A&&q.deltaX<0&&A(q),b&&b(q),N&&q.deltaX<0!=Rt<0&&N(q),Rt=q.deltaX,yt[0]=yt[1]=yt[2]=0),te&&(T&&q.deltaY>0&&T(q),E&&q.deltaY<0&&E(q),y&&y(q),G&&q.deltaY<0!=ee<0&&G(q),ee=q.deltaY,Tt[0]=Tt[1]=Tt[2]=0),(Bt||Ut)&&(z&&z(q),Ut&&(m&&Ut===1&&m(q),w&&w(q),Ut=0),Bt=!1),se&&!(se=!1)&&Dt&&Dt(q),O&&(bt(q),O=!1),Zt=0},Ct=function(It,ae,At){yt[At]+=It,Tt[At]+=ae,q._vx.update(It),q._vy.update(ae),c?Zt||(Zt=requestAnimationFrame(Xt)):Xt()},oe=function(It,ae){Et&&!qt&&(q.axis=qt=Math.abs(It)>Math.abs(ae)?"x":"y",se=!0),qt!=="y"&&(yt[2]+=It,q._vx.update(It,!0)),qt!=="x"&&(Tt[2]+=ae,q._vy.update(ae,!0)),c?Zt||(Zt=requestAnimationFrame(Xt)):Xt()},Qt=function(It){if(!_t(It,1)){It=Da(It,h);var ae=It.clientX,At=It.clientY,te=ae-q.x,zt=At-q.y,Wt=q.isDragging;q.x=ae,q.y=At,(Wt||(te||zt)&&(Math.abs(q.startX-ae)>=s||Math.abs(q.startY-At)>=s))&&(Ut||(Ut=Wt?2:1),Wt||(q.isDragging=!0),oe(te,zt))}},he=q.onPress=function(St){_t(St,1)||St&&St.button||(q.axis=qt=null,Yt.pause(),q.isPressed=!0,St=Da(St),Rt=ee=0,q.startX=q.x=St.clientX,q.startY=q.y=St.clientY,q._vx.reset(),q._vy.reset(),qn($?a:wt,Ui[1],Qt,Lt,!0),q.deltaX=q.deltaY=0,M&&M(q))},U=q.onRelease=function(St){if(!_t(St,1)){Yn($?a:wt,Ui[1],Qt,!0);var It=!isNaN(q.y-q.startY),ae=q.isDragging,At=ae&&(Math.abs(q.x-q.startX)>3||Math.abs(q.y-q.startY)>3),te=Da(St);!At&&It&&(q._vx.reset(),q._vy.reset(),h&&st&&Tn.delayedCall(.08,function(){if(La()-re>300&&!St.defaultPrevented){if(St.target.click)St.target.click();else if(wt.createEvent){var zt=wt.createEvent("MouseEvents");zt.initMouseEvent("click",!0,!0,ai,1,te.screenX,te.screenY,te.clientX,te.clientY,!1,!1,!1,!1,0,null),St.target.dispatchEvent(zt)}}})),q.isDragging=q.isGesturing=q.isPressed=!1,u&&ae&&!$&&Yt.restart(!0),Ut&&Xt(),p&&ae&&p(q),v&&v(q,At)}},mt=function(It){return It.touches&&It.touches.length>1&&(q.isGesturing=!0)&&tt(It,q.isDragging)},Q=function(){return(q.isGesturing=!1)||L(q)},it=function(It){if(!_t(It)){var ae=I(),At=S();Ct((ae-k)*at,(At-nt)*at,1),k=ae,nt=At,u&&Yt.restart(!0)}},Mt=function(It){if(!_t(It)){It=Da(It,h),bt&&(O=!0);var ae=(It.deltaMode===1?l:It.deltaMode===2?ai.innerHeight:1)*g;Ct(It.deltaX*ae,It.deltaY*ae,0),u&&!$&&Yt.restart(!0)}},xt=function(It){if(!_t(It)){var ae=It.clientX,At=It.clientY,te=ae-q.x,zt=At-q.y;q.x=ae,q.y=At,Bt=!0,u&&Yt.restart(!0),(te||zt)&&oe(te,zt)}},Gt=function(It){q.event=It,X(q)},Me=function(It){q.event=It,K(q)},Pe=function(It){return _t(It)||Da(It,h)&&j(q)};Yt=q._dc=Tn.delayedCall(d||.25,$t).pause(),q.deltaX=q.deltaY=0,q._vx=ec(0,50,!0),q._vy=ec(0,50,!0),q.scrollX=I,q.scrollY=S,q.isDragging=q.isGesturing=q.isPressed=!1,fg(this),q.enable=function(St){return q.isEnabled||(qn(et?wt:a,"scroll",Yu),o.indexOf("scroll")>=0&&qn(et?wt:a,"scroll",it,Lt,ut),o.indexOf("wheel")>=0&&qn(a,"wheel",Mt,Lt,ut),(o.indexOf("touch")>=0&&hg||o.indexOf("pointer")>=0)&&(qn(a,Ui[0],he,Lt,ut),qn(wt,Ui[2],U),qn(wt,Ui[3],U),st&&qn(a,"click",pt,!0,!0),j&&qn(a,"click",Pe),tt&&qn(wt,"gesturestart",mt),L&&qn(wt,"gestureend",Q),X&&qn(a,Rs+"enter",Gt),K&&qn(a,Rs+"leave",Me),z&&qn(a,Rs+"move",xt)),q.isEnabled=!0,q.isDragging=q.isGesturing=q.isPressed=Bt=Ut=!1,q._vx.reset(),q._vy.reset(),k=I(),nt=S(),St&&St.type&&he(St),kt&&kt(q)),q},q.disable=function(){q.isEnabled&&(go.filter(function(St){return St!==q&&Na(St.target)}).length||Yn(et?wt:a,"scroll",Yu),q.isPressed&&(q._vx.reset(),q._vy.reset(),Yn($?a:wt,Ui[1],Qt,!0)),Yn(et?wt:a,"scroll",it,ut),Yn(a,"wheel",Mt,ut),Yn(a,Ui[0],he,ut),Yn(wt,Ui[2],U),Yn(wt,Ui[3],U),Yn(a,"click",pt,!0),Yn(a,"click",Pe),Yn(wt,"gesturestart",mt),Yn(wt,"gestureend",Q),Yn(a,Rs+"enter",Gt),Yn(a,Rs+"leave",Me),Yn(a,Rs+"move",xt),q.isEnabled=q.isPressed=q.isDragging=!1,Kt&&Kt(q))},q.kill=q.revert=function(){q.disable();var St=go.indexOf(q);St>=0&&go.splice(St,1),dr===q&&(dr=0)},go.push(q),$&&Na(a)&&(dr=q),q.enable(_)},mv(r,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),r})();sn.version="3.15.1";sn.create=function(r){return new sn(r)};sn.register=gg;sn.getAll=function(){return go.slice()};sn.getById=function(r){return go.filter(function(t){return t.vars.id===r})[0]};dg()&&Tn.registerPlugin(sn);var Ht,Mo,be,Le,vi,De,af,_c,qa,Va,Oa,nc,Dn,vc,Qu,Jn,_g,yg,wo,Ng,qu,Ug,Zn,tf,Og,Fg,jr,ef,lf,So,cf,Qr,nf,$u,ic=1,Ln=Date.now,Zu=Ln(),Ri=0,Fa=0,xg=function(t,e,n){var i=xi(t)&&(t.substr(0,6)==="clamp("||t.indexOf("max")>-1);return n["_"+e+"Clamp"]=i,i?t.substr(6,t.length-7):t},vg=function(t,e){return e&&(!xi(t)||t.substr(0,6)!=="clamp(")?"clamp("+t+")":t},xv=function r(){return Fa&&requestAnimationFrame(r)},bg=function(){return vc=1},Mg=function(){return vc=0},Ji=function(t){return t},ka=function(t){return Math.round(t*1e5)/1e5||0},kg=function(){return typeof window<"u"},Bg=function(){return Ht||kg()&&(Ht=window.gsap)&&Ht.registerPlugin&&Ht},Us=function(t){return!!~af.indexOf(t)},zg=function(t){return(t==="Height"?cf:be["inner"+t])||vi["client"+t]||De["client"+t]},Vg=function(t){return mr(t,"getBoundingClientRect")||(Us(t)?function(){return gc.width=be.innerWidth,gc.height=cf,gc}:function(){return gr(t)})},vv=function(t,e,n){var i=n.d,s=n.d2,o=n.a;return(o=mr(t,"getBoundingClientRect"))?function(){return o()[i]}:function(){return(e?zg(s):t["client"+s])||0}},bv=function(t,e){return!e||~Oi.indexOf(t)?Vg(t):function(){return gc}},Ki=function(t,e){var n=e.s,i=e.d2,s=e.d,o=e.a;return Math.max(0,(n="scroll"+i)&&(o=mr(t,n))?o()-Vg(t)()[s]:Us(t)?(vi[n]||De[n])-zg(i):t[n]-t["offset"+i])},rc=function(t,e){for(var n=0;n<wo.length;n+=3)(!e||~e.indexOf(wo[n+1]))&&t(wo[n],wo[n+1],wo[n+2])},xi=function(t){return typeof t=="string"},Nn=function(t){return typeof t=="function"},Ba=function(t){return typeof t=="number"},Ps=function(t){return typeof t=="object"},Ua=function(t,e,n){return t&&t.progress(e?0:1)&&n&&t.pause()},xo=function(t,e,n){if(t.enabled){var i=t._ctx?t._ctx.add(function(){return e(t,n)}):e(t,n);i&&i.totalTime&&(t.callbackAnimation=i)}},vo=Math.abs,Hg="left",Gg="top",hf="right",uf="bottom",Ds="width",Ls="height",Ha="Right",Ga="Left",Wa="Top",Xa="Bottom",cn="padding",Ai="margin",Eo="Width",ff="Height",pn="px",Ci=function(t){return be.getComputedStyle(t.nodeType===Node.DOCUMENT_NODE?t.scrollingElement:t)},Mv=function(t){var e=Ci(t).position;t.style.position=e==="absolute"||e==="fixed"?e:"relative"},wg=function(t,e){for(var n in e)n in t||(t[n]=e[n]);return t},gr=function(t,e){var n=e&&Ci(t)[Qu]!=="matrix(1, 0, 0, 1, 0, 0)"&&Ht.to(t,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),i=t.getBoundingClientRect?t.getBoundingClientRect():t.scrollingElement.getBoundingClientRect();return n&&n.progress(0).kill(),i},yc=function(t,e){var n=e.d2;return t["offset"+n]||t["client"+n]||0},Wg=function(t){var e=[],n=t.labels,i=t.duration(),s;for(s in n)e.push(n[s]/i);return e},wv=function(t){return function(e){return Ht.utils.snap(Wg(t),e)}},df=function(t){var e=Ht.utils.snap(t),n=Array.isArray(t)&&t.slice(0).sort(function(i,s){return i-s});return n?function(i,s,o){o===void 0&&(o=.001);var a;if(!s)return e(i);if(s>0){for(i-=o,a=0;a<n.length;a++)if(n[a]>=i)return n[a];return n[a-1]}else for(a=n.length,i+=o;a--;)if(n[a]<=i)return n[a];return n[0]}:function(i,s,o){o===void 0&&(o=.001);var a=e(i);return!s||Math.abs(a-i)<o||a-i<0==s<0?a:e(s<0?i-t:i+t)}},Sv=function(t){return function(e,n){return df(Wg(t))(e,n.direction)}},sc=function(t,e,n,i){return n.split(",").forEach(function(s){return t(e,s,i)})},xn=function(t,e,n,i,s){return t.addEventListener(e,n,{passive:!i,capture:!!s})},yn=function(t,e,n,i){return t.removeEventListener(e,n,!!i)},oc=function(t,e,n){n=n&&n.wheelHandler,n&&(t(e,"wheel",n),t(e,"touchmove",n))},Sg={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},ac={toggleActions:"play",anticipatePin:0},xc={top:0,left:0,center:.5,bottom:1,right:1},fc=function(t,e){if(xi(t)){var n=t.indexOf("="),i=~n?+(t.charAt(n-1)+1)*parseFloat(t.substr(n+1)):0;~n&&(t.indexOf("%")>n&&(i*=e/100),t=t.substr(0,n-1)),t=i+(t in xc?xc[t]*e:~t.indexOf("%")?parseFloat(t)*e/100:parseFloat(t)||0)}return t},lc=function(t,e,n,i,s,o,a,l){var c=s.startColor,h=s.endColor,u=s.fontSize,d=s.indent,f=s.fontWeight,g=Le.createElement("div"),_=Us(n)||mr(n,"pinType")==="fixed",m=t.indexOf("scroller")!==-1,p=_?De:n.tagName==="IFRAME"?n.contentDocument.body:n,w=t.indexOf("start")!==-1,M=w?c:h,v="border-color:"+M+";font-size:"+u+";color:"+M+";font-weight:"+f+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return v+="position:"+((m||l)&&_?"fixed;":"absolute;"),(m||l||!_)&&(v+=(i===ln?hf:uf)+":"+(o+parseFloat(d))+"px;"),a&&(v+="box-sizing:border-box;text-align:left;width:"+a.offsetWidth+"px;"),g._isStart=w,g.setAttribute("class","gsap-marker-"+t+(e?" marker-"+e:"")),g.style.cssText=v,g.innerText=e||e===0?t+"-"+e:t,p.children[0]?p.insertBefore(g,p.children[0]):p.appendChild(g),g._offset=g["offset"+i.op.d2],dc(g,0,i,w),g},dc=function(t,e,n,i){var s={display:"block"},o=n[i?"os2":"p2"],a=n[i?"p2":"os2"];t._isFlipped=i,s[n.a+"Percent"]=i?-100:0,s[n.a]=i?"1px":0,s["border"+o+Eo]=1,s["border"+a+Eo]=0,s[n.p]=e+"px",Ht.set(t,s)},ve=[],rf={},$a,Tg=function(){return Ln()-Ri>34&&($a||($a=requestAnimationFrame(_r)))},bo=function(){(!Zn||!Zn.isPressed||Zn.startX>De.clientWidth)&&(_e.cache++,Zn?$a||($a=requestAnimationFrame(_r)):_r(),Ri||Fs("scrollStart"),Ri=Ln())},Ju=function(){Fg=be.innerWidth,Og=be.innerHeight},za=function(t){_e.cache++,(t===!0||!Dn&&!Ug&&!Le.fullscreenElement&&!Le.webkitFullscreenElement&&(!tf||Fg!==be.innerWidth||Math.abs(be.innerHeight-Og)>be.innerHeight*.25))&&_c.restart(!0)},Os={},Tv=[],Xg=function r(){return yn(de,"scrollEnd",r)||Is(!0)},Fs=function(t){return Os[t]&&Os[t].map(function(e){return e()})||Tv},yi=[],Yg=function(t){for(var e=0;e<yi.length;e+=5)(!t||yi[e+4]&&yi[e+4].query===t)&&(yi[e].style.cssText=yi[e+1],yi[e].getBBox&&yi[e].setAttribute("transform",yi[e+2]||""),yi[e+3].uncache=1)},qg=function(){_e.cache++,_e.forEach(function(t){return Nn(t)&&(t.rec=t())})},pf=function(t,e){var n;for(Jn=0;Jn<ve.length;Jn++)n=ve[Jn],n&&(!e||n._ctx===e)&&(t?n.kill(1):n.revert(!0,!0));Qr=!0,e&&Yg(e),e||Fs("revert")},$g=function(t,e){_e.cache++,(e||!Kn)&&_e.forEach(function(n){return Nn(n)&&n.cacheID++&&(n.rec=0)}),xi(t)&&(lf=t,be.history.scrollRestoration!==t&&(be.history.scrollRestoration=t))},Kn,Ns=0,Eg,Ev=function(){if(Eg!==Ns){var t=Eg=Ns;requestAnimationFrame(function(){return t===Ns&&Is(!0)})}},Zg=function(){De.appendChild(So),cf=!Zn&&So.offsetHeight||be.innerHeight,De.removeChild(So)},Ag=function(t){return qa(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(e){return e.style.display=t?"none":"block"})},Is=function(t,e){if(vi=Le.documentElement,De=Le.body,af=[be,Le,vi,De],Ri&&!t&&!Qr){xn(de,"scrollEnd",Xg);return}Zg(),Kn=de.isRefreshing=!0,Qr||qg();var n=Fs("refreshInit");Ng&&de.sort(),e||pf(),_e.forEach(function(i){Nn(i)&&(i.smooth&&(i.target.style.scrollBehavior="auto"),i(0))}),ve.slice(0).forEach(function(i){return i.refresh()}),Qr=!1,ve.forEach(function(i){if(i._subPinOffset&&i.pin){var s=i.vars.horizontal?"offsetWidth":"offsetHeight",o=i.pin[s];i.revert(!0,1),i.adjustPinSpacing(i.pin[s]-o),i.refresh()}}),nf=1,Ag(!0),ve.forEach(function(i){var s=Ki(i.scroller,i._dir),o=i.vars.end==="max"||i._endClamp&&i.end>s,a=i._startClamp&&i.start>=s;(o||a)&&i.setPositions(a?s-1:i.start,o?Math.max(a?s:i.start+1,s):i.end,!0)}),Ag(!1),nf=0,n.forEach(function(i){return i&&i.render&&i.render(-1)}),_e.forEach(function(i){Nn(i)&&(i.smooth&&requestAnimationFrame(function(){return i.target.style.scrollBehavior="smooth"}),i.rec&&i(i.rec))}),$g(lf,1),_c.pause(),Ns++,Kn=2,_r(2),ve.forEach(function(i){return Nn(i.vars.onRefresh)&&i.vars.onRefresh(i)}),Kn=de.isRefreshing=!1,Fs("refresh")},sf=0,pc=1,Ya,_r=function(t){if(t===2||!Kn&&!Qr){de.isUpdating=!0,Ya&&Ya.update(0);var e=ve.length,n=Ln(),i=n-Zu>=50,s=e&&ve[0].scroll();if(pc=sf>s?-1:1,Kn||(sf=s),i&&(Ri&&!vc&&n-Ri>200&&(Ri=0,Fs("scrollEnd")),Oa=Zu,Zu=n),pc<0){for(Jn=e;Jn-- >0;)ve[Jn]&&ve[Jn].update(0,i);pc=1}else for(Jn=0;Jn<e;Jn++)ve[Jn]&&ve[Jn].update(0,i);de.isUpdating=!1}$a=0},of=[Hg,Gg,uf,hf,Ai+Xa,Ai+Ha,Ai+Wa,Ai+Ga,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],mc=of.concat([Ds,Ls,"boxSizing","max"+Eo,"max"+ff,"position",Ai,cn,cn+Wa,cn+Ha,cn+Xa,cn+Ga]),Av=function(t,e,n){To(n);var i=t._gsap;if(i.spacerIsNative)To(i.spacerState);else if(t._gsap.swappedIn){var s=e.parentNode;s&&(s.insertBefore(t,e),s.removeChild(e))}t._gsap.swappedIn=!1},Ku=function(t,e,n,i){if(!t._gsap.swappedIn){for(var s=of.length,o=e.style,a=t.style,l;s--;)l=of[s],o[l]=n[l];o.position=n.position==="absolute"?"absolute":"relative",n.display==="inline"&&(o.display="inline-block"),a[uf]=a[hf]="auto",o.flexBasis=n.flexBasis||"auto",o.overflow="visible",o.boxSizing="border-box",o[Ds]=yc(t,In)+pn,o[Ls]=yc(t,ln)+pn,o[cn]=a[Ai]=a[Gg]=a[Hg]="0",To(i),a[Ds]=a["max"+Eo]=n[Ds],a[Ls]=a["max"+ff]=n[Ls],a[cn]=n[cn],t.parentNode!==e&&(t.parentNode.insertBefore(e,t),e.appendChild(t)),t._gsap.swappedIn=!0}},Cv=/([A-Z])/g,To=function(t){if(t){var e=t.t.style,n=t.length,i=0,s,o;for((t.t._gsap||Ht.core.getCache(t.t)).uncache=1;i<n;i+=2)o=t[i+1],s=t[i],o?e[s]=o:e[s]&&e.removeProperty(s.replace(Cv,"-$1").toLowerCase())}},cc=function(t){for(var e=mc.length,n=t.style,i=[],s=0;s<e;s++)i.push(mc[s],n[mc[s]]);return i.t=t,i},Rv=function(t,e,n){for(var i=[],s=t.length,o=n?8:0,a;o<s;o+=2)a=t[o],i.push(a,a in e?e[a]:t[o+1]);return i.t=t.t,i},gc={left:0,top:0},Cg=function(t,e,n,i,s,o,a,l,c,h,u,d,f,g){Nn(t)&&(t=t(l)),xi(t)&&t.substr(0,3)==="max"&&(t=d+(t.charAt(4)==="="?fc("0"+t.substr(3),n):0));var _=f?f.time():0,m,p,w;if(f&&f.seek(0),isNaN(t)||(t=+t),Ba(t))f&&(t=Ht.utils.mapRange(f.scrollTrigger.start,f.scrollTrigger.end,0,d,t)),a&&dc(a,n,i,!0);else{Nn(e)&&(e=e(l));var M=(t||"0").split(" "),v,P,A,E;w=$n(e,l)||De,v=gr(w)||{},(!v||!v.left&&!v.top)&&Ci(w).display==="none"&&(E=w.style.display,w.style.display="block",v=gr(w),E?w.style.display=E:w.style.removeProperty("display")),P=fc(M[0],v[i.d]),A=fc(M[1]||"0",n),t=v[i.p]-c[i.p]-h+P+s-A,a&&dc(a,A,i,n-A<20||a._isStart&&A>20),n-=n-A}if(g&&(l[g]=t||-.001,t<0&&(t=0)),o){var T=t+n,b=o._isStart;m="scroll"+i.d2,dc(o,T,i,b&&T>20||!b&&(u?Math.max(De[m],vi[m]):o.parentNode[m])<=T+1),u&&(c=gr(a),u&&(o.style[i.op.p]=c[i.op.p]-i.op.m-o._offset+pn))}return f&&w&&(m=gr(w),f.seek(d),p=gr(w),f._caScrollDist=m[i.p]-p[i.p],t=t/f._caScrollDist*d),f&&f.seek(_),f?t:Math.round(t)},Pv=/(webkit|moz|length|cssText|inset)/i,Rg=function(t,e,n,i){if(t.parentNode!==e){var s=t.style,o,a;if(e===De){t._stOrig=s.cssText,a=Ci(t);for(o in a)!+o&&!Pv.test(o)&&a[o]&&typeof s[o]=="string"&&o!=="0"&&(s[o]=a[o]);s.top=n,s.left=i}else s.cssText=t._stOrig;Ht.core.getCache(t).uncache=1,e.appendChild(t)}},Jg=function(t,e,n){var i=e,s=i;return function(o){var a=Math.round(t());return a!==i&&a!==s&&Math.abs(a-i)>3&&Math.abs(a-s)>3&&(o=a,n&&n()),s=i,i=Math.round(o),i}},hc=function(t,e,n){var i={};i[e.p]="+="+n,Ht.set(t,i)},Pg=function(t,e){var n=pr(t,e),i="_scroll"+e.p2,s=function o(a,l,c,h,u){var d=o.tween,f=l.onComplete,g={};c=c||n();var _=Jg(n,c,function(){d.kill(),o.tween=0});return u=h&&u||0,h=h||a-c,d&&d.kill(),l[i]=a,l.inherit=!1,l.modifiers=g,g[i]=function(){return _(c+h*d.ratio+u*d.ratio*d.ratio)},l.onUpdate=function(){_e.cache++,o.tween&&_r()},l.onComplete=function(){o.tween=0,f&&f.call(d)},d=o.tween=Ht.to(t,l),d};return t[i]=n,n.wheelHandler=function(){return s.tween&&s.tween.kill()&&(s.tween=0)},xn(t,"wheel",n.wheelHandler),de.isTouch&&xn(t,"touchmove",n.wheelHandler),s},de=(function(){function r(e,n){Mo||r.register(Ht)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),ef(this),this.init(e,n)}var t=r.prototype;return t.init=function(n,i){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!Fa){this.update=this.refresh=this.kill=Ji;return}n=wg(xi(n)||Ba(n)||n.nodeType?{trigger:n}:n,ac);var s=n,o=s.onUpdate,a=s.toggleClass,l=s.id,c=s.onToggle,h=s.onRefresh,u=s.scrub,d=s.trigger,f=s.pin,g=s.pinSpacing,_=s.invalidateOnRefresh,m=s.anticipatePin,p=s.onScrubComplete,w=s.onSnapComplete,M=s.once,v=s.snap,P=s.pinReparent,A=s.pinSpacer,E=s.containerAnimation,T=s.fastScrollEnd,b=s.preventOverlaps,y=n.horizontal||n.containerAnimation&&n.horizontal!==!1?In:ln,R=!u&&u!==0,N=$n(n.scroller||be),G=Ht.core.getCache(N),X=Us(N),K=("pinType"in n?n.pinType:mr(N,"pinType")||X&&"fixed")==="fixed",z=[n.onEnter,n.onLeave,n.onEnterBack,n.onLeaveBack],Z=R&&n.toggleActions.split(" "),$="markers"in n?n.markers:ac.markers,tt=X?0:parseFloat(Ci(N)["border"+y.p2+Eo])||0,L=this,bt=n.onRefreshInit&&function(){return n.onRefreshInit(L)},kt=vv(N,X,y),Kt=bv(N,X),j=0,at=0,ut=0,st=pr(N,y),Et,Dt,Zt,Yt,Ut,Bt,O,se,qt,q,Rt,ee,Lt,I,S,k,nt,ot,et,wt,yt,Tt,re,pt,_t,$t,Xt,Ct,oe,Qt,he,U,mt,Q,it,Mt,xt,Gt,Me;if(L._startClamp=L._endClamp=!1,L._dir=y,m*=45,L.scroller=N,L.scroll=E?E.time.bind(E):st,Yt=st(),Qr&&st.rec==null&&(st.rec=Yt),L.vars=n,i=i||n.animation,"refreshPriority"in n&&(Ng=1,n.refreshPriority===-9999&&(Ya=L)),G.tweenScroll=G.tweenScroll||{top:Pg(N,ln),left:Pg(N,In)},L.tweenTo=Et=G.tweenScroll[y.p],L.scrubDuration=function(At){mt=Ba(At)&&At,mt?U?U.duration(At):U=Ht.to(i,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:mt,paused:!0,onComplete:function(){return p&&p(L)}}):(U&&U.progress(1).kill(),U=0)},i&&(i.vars.lazy=!1,i._initted&&!L.isReverted||i.vars.immediateRender!==!1&&n.immediateRender!==!1&&i.duration()&&i.render(0,!0,!0),L.animation=i.pause(),i.scrollTrigger=L,L.scrubDuration(u),Qt=0,l||(l=i.vars.id)),v&&((!Ps(v)||v.push)&&(v={snapTo:v}),"scrollBehavior"in De.style&&Ht.set(X?[De,vi]:N,{scrollBehavior:"auto"}),_e.forEach(function(At){return Nn(At)&&At.target===(X?Le.scrollingElement||vi:N)&&(At.smooth=!1)}),Zt=Nn(v.snapTo)?v.snapTo:v.snapTo==="labels"?wv(i):v.snapTo==="labelsDirectional"?Sv(i):v.directional!==!1?function(At,te){return df(v.snapTo)(At,Ln()-at<500?0:te.direction)}:Ht.utils.snap(v.snapTo),Q=v.duration||{min:.1,max:2},Q=Ps(Q)?Va(Q.min,Q.max):Va(Q,Q),it=Ht.delayedCall(v.delay||mt/2||.1,function(){var At=st(),te=Ln()-at<500,zt=Et.tween;if((te||Math.abs(L.getVelocity())<10)&&!zt&&!vc&&j!==At){var Wt=(At-Bt)/I,Be=i&&!R?i.totalProgress():Wt,ue=te?0:(Be-he)/(Ln()-Oa)*1e3||0,Ce=Ht.utils.clamp(-Wt,1-Wt,vo(ue/2)*ue/.185),ze=Wt+(v.inertia===!1?0:Ce),Te,Ee,we=v,C=we.onStart,B=we.onInterrupt,Y=we.onComplete;if(Te=Zt(ze,L),Ba(Te)||(Te=ze),Ee=Math.max(0,Math.round(Bt+Te*I)),At<=O&&At>=Bt&&Ee!==At){if(zt&&!zt._initted&&zt.data<=vo(Ee-At))return;v.inertia===!1&&(Ce=Te-Wt),Et(Ee,{duration:Q(vo(Math.max(vo(ze-Be),vo(Te-Be))*.185/ue/.05||0)),ease:v.ease||"power3",data:vo(Ee-At),onInterrupt:function(){return it.restart(!0)&&B&&xo(L,B)},onComplete:function(){L.update(),j=st(),i&&!R&&(U?U.resetTo("totalProgress",Te,i._tTime/i._tDur):i.progress(Te)),Qt=he=i&&!R?i.totalProgress():L.progress,w&&w(L),Y&&xo(L,Y)}},At,Ce*I,Ee-At-Ce*I),C&&xo(L,C,Et.tween)}}else L.isActive&&j!==At&&it.restart(!0)}).pause()),l&&(rf[l]=L),d=L.trigger=$n(d||f!==!0&&f),Me=d&&d._gsap&&d._gsap.stRevert,Me&&(Me=Me(L)),f=f===!0?d:$n(f),xi(a)&&(a={targets:d,className:a}),f&&(g===!1||g===Ai||(g=!g&&f.parentNode&&f.parentNode.style&&Ci(f.parentNode).display==="flex"?!1:cn),L.pin=f,Dt=Ht.core.getCache(f),Dt.spacer?S=Dt.pinState:(A&&(A=$n(A),A&&!A.nodeType&&(A=A.current||A.nativeElement),Dt.spacerIsNative=!!A,A&&(Dt.spacerState=cc(A))),Dt.spacer=ot=A||Le.createElement("div"),ot.classList.add("pin-spacer"),l&&ot.classList.add("pin-spacer-"+l),Dt.pinState=S=cc(f)),n.force3D!==!1&&Ht.set(f,{force3D:!0}),L.spacer=ot=Dt.spacer,oe=Ci(f),pt=oe[g+y.os2],wt=Ht.getProperty(f),yt=Ht.quickSetter(f,y.a,pn),Ku(f,ot,oe),nt=cc(f)),$){ee=Ps($)?wg($,Sg):Sg,q=lc("scroller-start",l,N,y,ee,0),Rt=lc("scroller-end",l,N,y,ee,0,q),et=q["offset"+y.op.d2];var Pe=$n(mr(N,"content")||N);se=this.markerStart=lc("start",l,Pe,y,ee,et,0,E),qt=this.markerEnd=lc("end",l,Pe,y,ee,et,0,E),E&&(Gt=Ht.quickSetter([se,qt],y.a,pn)),!K&&!(Oi.length&&mr(N,"fixedMarkers")===!0)&&(Mv(X?De:N),Ht.set([q,Rt],{force3D:!0}),$t=Ht.quickSetter(q,y.a,pn),Ct=Ht.quickSetter(Rt,y.a,pn))}if(E){var St=E.vars.onUpdate,It=E.vars.onUpdateParams;E.eventCallback("onUpdate",function(){L.update(0,0,1),St&&St.apply(E,It||[])})}if(L.previous=function(){return ve[ve.indexOf(L)-1]},L.next=function(){return ve[ve.indexOf(L)+1]},L.revert=function(At,te){if(!te)return L.kill(!0);var zt=At!==!1||!L.enabled,Wt=Dn;zt!==L.isReverted&&(zt&&(Mt=Math.max(st(),L.scroll.rec||0),ut=L.progress,xt=i&&i.progress()),se&&[se,qt,q,Rt].forEach(function(Be){return Be.style.display=zt?"none":"block"}),zt&&(Dn=L,L.update(zt)),f&&(!P||!L.isActive)&&(zt?Av(f,ot,S):Ku(f,ot,Ci(f),_t)),zt||L.update(zt),Dn=Wt,L.isReverted=zt)},L.refresh=function(At,te,zt,Wt){if(!((Dn||!L.enabled)&&!te)){if(f&&At&&Ri){xn(r,"scrollEnd",Xg);return}!Kn&&bt&&bt(L),Dn=L,Et.tween&&!zt&&(Et.tween.kill(),Et.tween=0),U&&U.pause(),_&&i&&(i.revert({kill:!1}).invalidate(),i.getChildren?i.getChildren(!0,!0,!1).forEach(function(pe){return pe.vars.immediateRender&&pe.render(0,!0,!0)}):i.vars.immediateRender&&i.render(0,!0,!0)),L.isReverted||L.revert(!0,!0),L._subPinOffset=!1;var Be=kt(),ue=Kt(),Ce=E?E.duration():Ki(N,y),ze=I<=.01||!I,Te=0,Ee=Wt||0,we=Ps(zt)?zt.end:n.end,C=n.endTrigger||d,B=Ps(zt)?zt.start:n.start||(n.start===0||!d?0:f?"0 0":"0 100%"),Y=L.pinnedContainer=n.pinnedContainer&&$n(n.pinnedContainer,L),x=d&&Math.max(0,ve.indexOf(L))||0,D=x,F,W,V,lt,rt,dt,vt,Ft,Jt,Pt,ne,xe,Vt;for($&&Ps(zt)&&(xe=Ht.getProperty(q,y.p),Vt=Ht.getProperty(Rt,y.p));D-- >0;)dt=ve[D],dt.end||dt.refresh(0,1)||(Dn=L),vt=dt.pin,vt&&(vt===d||vt===f||vt===Y)&&!dt.isReverted&&(Pt||(Pt=[]),Pt.unshift(dt),dt.revert(!0,!0)),dt!==ve[D]&&(x--,D--);for(Nn(B)&&(B=B(L)),B=xg(B,"start",L),Bt=Cg(B,d,Be,y,st(),se,q,L,ue,tt,K,Ce,E,L._startClamp&&"_startClamp")||(f?-.001:0),Nn(we)&&(we=we(L)),xi(we)&&!we.indexOf("+=")&&(~we.indexOf(" ")?we=(xi(B)?B.split(" ")[0]:"")+we:(Te=fc(we.substr(2),Be),we=xi(B)?B:(E?Ht.utils.mapRange(0,E.duration(),E.scrollTrigger.start,E.scrollTrigger.end,Bt):Bt)+Te,C=d)),we=xg(we,"end",L),O=Math.max(Bt,Cg(we||(C?"100% 0":Ce),C,Be,y,st()+Te,qt,Rt,L,ue,tt,K,Ce,E,L._endClamp&&"_endClamp"))||-.001,Te=0,D=x;D--;)dt=ve[D]||{},vt=dt.pin,vt&&dt.start-dt._pinPush<=Bt&&!E&&dt.end>0&&(F=dt.end-(L._startClamp?Math.max(0,dt.start):dt.start),(vt===d&&dt.start-dt._pinPush<Bt||vt===Y)&&isNaN(B)&&(Te+=F*(1-dt.progress)),vt===f&&(Ee+=F));if(Bt+=Te,O+=Te,L._startClamp&&(L._startClamp+=Te),L._endClamp&&!Kn&&(L._endClamp=O||-.001,O=Math.min(O,Ki(N,y))),I=O-Bt||(Bt-=.01)&&.001,ze&&(ut=Ht.utils.clamp(0,1,Ht.utils.normalize(Bt,O,Mt))),L._pinPush=Ee,se&&Te&&(F={},F[y.a]="+="+Te,Y&&(F[y.p]="-="+st()),Ht.set([se,qt],F)),f&&!(nf&&L.end>=Ki(N,y)))F=Ci(f),lt=y===ln,V=st(),Tt=parseFloat(wt(y.a))+Ee,!Ce&&O>1&&(ne=(X?Le.scrollingElement||vi:N).style,ne={style:ne,value:ne["overflow"+y.a.toUpperCase()]},X&&Ci(De)["overflow"+y.a.toUpperCase()]!=="scroll"&&(ne.style["overflow"+y.a.toUpperCase()]="scroll")),Ku(f,ot,F),nt=cc(f),W=gr(f,!0),Ft=K&&pr(N,lt?In:ln)(),g?(_t=[g+y.os2,I+Ee+pn],_t.t=ot,D=g===cn?yc(f,y)+I+Ee:0,D&&(_t.push(y.d,D+pn),ot.style.flexBasis!=="auto"&&(ot.style.flexBasis=D+pn)),To(_t),Y&&ve.forEach(function(pe){pe.pin===Y&&pe.vars.pinSpacing!==!1&&(pe._subPinOffset=!0)}),K&&st(Mt)):(D=yc(f,y),D&&ot.style.flexBasis!=="auto"&&(ot.style.flexBasis=D+pn)),K&&(rt={top:W.top+(lt?V-Bt:Ft)+pn,left:W.left+(lt?Ft:V-Bt)+pn,boxSizing:"border-box",position:"fixed"},rt[Ds]=rt["max"+Eo]=Math.ceil(W.width)+pn,rt[Ls]=rt["max"+ff]=Math.ceil(W.height)+pn,rt[Ai]=rt[Ai+Wa]=rt[Ai+Ha]=rt[Ai+Xa]=rt[Ai+Ga]="0",rt[cn]=F[cn],rt[cn+Wa]=F[cn+Wa],rt[cn+Ha]=F[cn+Ha],rt[cn+Xa]=F[cn+Xa],rt[cn+Ga]=F[cn+Ga],k=Rv(S,rt,P),Kn&&st(0)),i?(Jt=i._initted,qu(1),i.render(i.duration(),!0,!0),re=wt(y.a)-Tt+I+Ee,Xt=Math.abs(I-re)>1,K&&Xt&&k.splice(k.length-2,2),i.render(0,!0,!0),Jt||i.invalidate(!0),i.parent||i.totalTime(i.totalTime()),qu(0)):re=I,ne&&(ne.value?ne.style["overflow"+y.a.toUpperCase()]=ne.value:ne.style.removeProperty("overflow-"+y.a));else if(d&&st()&&!E)for(W=d.parentNode;W&&W!==De;)W._pinOffset&&(Bt-=W._pinOffset,O-=W._pinOffset),W=W.parentNode;Pt&&Pt.forEach(function(pe){return pe.revert(!1,!0)}),L.start=Bt,L.end=O,Yt=Ut=Kn?Mt:st(),!E&&!Kn&&!Qr&&(Yt<Mt&&st(Mt),L.scroll.rec=0),L.revert(!1,!0),at=Ln(),it&&(j=-1,it.restart(!0)),Dn=0,i&&R&&(i._initted||xt)&&i.progress()!==xt&&i.progress(xt||0,!0).render(i.time(),!0,!0),(ze||ut!==L.progress||E||_||i&&!i._initted)&&(i&&!R&&(i._initted||ut||i.vars.immediateRender!==!1)&&i.totalProgress(E&&Bt<-.001&&!ut?Ht.utils.normalize(Bt,O,0):ut,!0),L.progress=ze||(Yt-Bt)/I===ut?0:ut),f&&g&&(ot._pinOffset=Math.round(L.progress*re)),U&&U.invalidate(),isNaN(xe)||(xe-=Ht.getProperty(q,y.p),Vt-=Ht.getProperty(Rt,y.p),hc(q,y,xe),hc(se,y,xe-(Wt||0)),hc(Rt,y,Vt),hc(qt,y,Vt-(Wt||0))),ze&&!Kn&&L.update(),h&&!Kn&&!Lt&&(Lt=!0,h(L),Lt=!1)}},L.getVelocity=function(){return(st()-Ut)/(Ln()-Oa)*1e3||0},L.endAnimation=function(){Ua(L.callbackAnimation),i&&(U?U.progress(1):i.paused()?R||Ua(i,L.direction<0,1):Ua(i,i.reversed()))},L.labelToScroll=function(At){return i&&i.labels&&(Bt||L.refresh()||Bt)+i.labels[At]/i.duration()*I||0},L.getTrailing=function(At){var te=ve.indexOf(L),zt=L.direction>0?ve.slice(0,te).reverse():ve.slice(te+1);return(xi(At)?zt.filter(function(Wt){return Wt.vars.preventOverlaps===At}):zt).filter(function(Wt){return L.direction>0?Wt.end<=Bt:Wt.start>=O})},L.update=function(At,te,zt){if(!(E&&!zt&&!At)){var Wt=Kn===!0?Mt:L.scroll(),Be=At?0:(Wt-Bt)/I,ue=Be<0?0:Be>1?1:Be||0,Ce=L.progress,ze,Te,Ee,we,C,B,Y,x;if(te&&(Ut=Yt,Yt=E?st():Wt,v&&(he=Qt,Qt=i&&!R?i.totalProgress():ue)),m&&f&&!Dn&&!ic&&Ri&&(!ue&&Bt<Wt+(Wt-Ut)/(Ln()-Oa)*m?ue=1e-4:ue===1&&O>Wt+(Wt-Ut)/(Ln()-Oa)*m&&(ue=.9999)),ue!==Ce&&L.enabled){if(ze=L.isActive=!!ue&&ue<1,Te=!!Ce&&Ce<1,B=ze!==Te,C=B||!!ue!=!!Ce,L.direction=ue>Ce?1:-1,L.progress=ue,C&&!Dn&&(Ee=ue&&!Ce?0:ue===1?1:Ce===1?2:3,R&&(we=!B&&Z[Ee+1]!=="none"&&Z[Ee+1]||Z[Ee],x=i&&(we==="complete"||we==="reset"||we in i))),b&&(B||x)&&(x||u||!i)&&(Nn(b)?b(L):L.getTrailing(b).forEach(function(V){return V.endAnimation()})),R||(U&&!Dn&&!ic?(U._dp._time-U._start!==U._time&&U.render(U._dp._time-U._start),U.resetTo?U.resetTo("totalProgress",ue,i._tTime/i._tDur):(U.vars.totalProgress=ue,U.invalidate().restart())):i&&i.totalProgress(ue,!!(Dn&&(at||At)))),f){if(At&&g&&(ot.style[g+y.os2]=pt),!K)yt(ka(Tt+re*ue));else if(C){if(Y=!At&&ue>Ce&&O+1>Wt&&Wt+1>=Ki(N,y),P)if(!At&&(ze||Y)){var D=gr(f,!0),F=Wt-Bt;Rg(f,De,D.top+(y===ln?F:0)+pn,D.left+(y===ln?0:F)+pn)}else Rg(f,ot);To(ze||Y?k:nt),Xt&&ue<1&&ze||yt(Tt+(ue===1&&!Y?re:0))}}v&&!Et.tween&&!Dn&&!ic&&it.restart(!0),a&&(B||M&&ue&&(ue<1||!$u))&&qa(a.targets).forEach(function(V){return V.classList[ze||M?"add":"remove"](a.className)}),o&&!R&&!At&&o(L),C&&!Dn?(R&&(x&&(we==="complete"?i.pause().totalProgress(1):we==="reset"?i.restart(!0).pause():we==="restart"?i.restart(!0):i[we]()),o&&o(L)),(B||!$u)&&(c&&B&&xo(L,c),z[Ee]&&xo(L,z[Ee]),M&&(ue===1?L.kill(!1,1):z[Ee]=0),B||(Ee=ue===1?1:3,z[Ee]&&xo(L,z[Ee]))),T&&!ze&&Math.abs(L.getVelocity())>(Ba(T)?T:2500)&&(Ua(L.callbackAnimation),U?U.progress(1):Ua(i,we==="reverse"?1:!ue,1))):R&&o&&!Dn&&o(L)}if(Ct){var W=E?Wt/E.duration()*(E._caScrollDist||0):Wt;$t(W+(q._isFlipped?1:0)),Ct(W)}Gt&&Gt(-Wt/E.duration()*(E._caScrollDist||0))}},L.enable=function(At,te){L.enabled||(L.enabled=!0,xn(N,"resize",za),X||xn(N,"scroll",bo),bt&&xn(r,"refreshInit",bt),At!==!1&&(L.progress=ut=0,Yt=Ut=j=st()),te!==!1&&L.refresh())},L.getTween=function(At){return At&&Et?Et.tween:U},L.setPositions=function(At,te,zt,Wt){if(E){var Be=E.scrollTrigger,ue=E.duration(),Ce=Be.end-Be.start;At=Be.start+Ce*At/ue,te=Be.start+Ce*te/ue}L.refresh(!1,!1,{start:vg(At,zt&&!!L._startClamp),end:vg(te,zt&&!!L._endClamp)},Wt),L.update()},L.adjustPinSpacing=function(At){if(_t&&At){var te=_t.indexOf(y.d)+1;_t[te]=parseFloat(_t[te])+At+pn,_t[1]=parseFloat(_t[1])+At+pn,To(_t)}},L.disable=function(At,te){if(At!==!1&&L.revert(!0,!0),L.enabled&&(L.enabled=L.isActive=!1,te||U&&U.pause(),Mt=0,Dt&&(Dt.uncache=1),bt&&yn(r,"refreshInit",bt),it&&(it.pause(),Et.tween&&Et.tween.kill()&&(Et.tween=0)),!X)){for(var zt=ve.length;zt--;)if(ve[zt].scroller===N&&ve[zt]!==L)return;yn(N,"resize",za),X||yn(N,"scroll",bo)}},L.kill=function(At,te){L.disable(At,te),U&&!te&&U.kill(),l&&delete rf[l];var zt=ve.indexOf(L);zt>=0&&ve.splice(zt,1),zt===Jn&&pc>0&&Jn--,zt=0,ve.forEach(function(Wt){return Wt.scroller===L.scroller&&(zt=1)}),zt||Kn||Qr||(L.scroll.rec=0),i&&(i.scrollTrigger=null,At&&i.revert({kill:!1}),te||i.kill()),se&&[se,qt,q,Rt].forEach(function(Wt){return Wt.parentNode&&Wt.parentNode.removeChild(Wt)}),Ya===L&&(Ya=0),f&&(Dt&&(Dt.uncache=1),zt=0,ve.forEach(function(Wt){return Wt.pin===f&&zt++}),zt||(Dt.spacer=0)),n.onKill&&n.onKill(L)},ve.push(L),L.enable(!1,!1),Me&&Me(L),i&&i.add&&!I){var ae=L.update;L.update=function(){L.update=ae,_e.cache++,Bt||O||L.refresh()},Ht.delayedCall(.01,L.update),I=.01,Bt=O=0}else L.refresh();f&&Ev()},r.register=function(n){return Mo||(Ht=n||Bg(),kg()&&window.document&&r.enable(),Mo=Fa),Mo},r.defaults=function(n){if(n)for(var i in n)ac[i]=n[i];return ac},r.disable=function(n,i){Fa=0,ve.forEach(function(o){return o[i?"kill":"disable"](n)}),yn(be,"wheel",bo),yn(Le,"scroll",bo),clearInterval(nc),yn(Le,"touchcancel",Ji),yn(De,"touchstart",Ji),sc(yn,Le,"pointerdown,touchstart,mousedown",bg),sc(yn,Le,"pointerup,touchend,mouseup",Mg),_c.kill(),rc(yn);for(var s=0;s<_e.length;s+=3)oc(yn,_e[s],_e[s+1]),oc(yn,_e[s],_e[s+2])},r.enable=function(){if(be=window,Le=document,vi=Le.documentElement,De=Le.body,Ht){if(qa=Ht.utils.toArray,Va=Ht.utils.clamp,ef=Ht.core.context||Ji,qu=Ht.core.suppressOverwrites||Ji,lf=be.history.scrollRestoration||"auto",sf=be.pageYOffset||0,Ht.core.globals("ScrollTrigger",r),De){Fa=1,So=document.createElement("div"),So.style.height="100vh",So.style.position="absolute",Zg(),xv(),sn.register(Ht),r.isTouch=sn.isTouch,jr=sn.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),tf=sn.isTouch===1,xn(be,"wheel",bo),af=[be,Le,vi,De],Ht.matchMedia?(r.matchMedia=function(h){var u=Ht.matchMedia(),d;for(d in h)u.add(d,h[d]);return u},Ht.addEventListener("matchMediaInit",function(){qg(),pf()}),Ht.addEventListener("matchMediaRevert",function(){return Yg()}),Ht.addEventListener("matchMedia",function(){Is(0,1),Fs("matchMedia")}),Ht.matchMedia().add("(orientation: portrait)",function(){return Ju(),Ju})):console.warn("Requires GSAP 3.11.0 or later"),Ju(),xn(Le,"scroll",bo);var n=De.hasAttribute("style"),i=De.style,s=i.borderTopStyle,o=Ht.core.Animation.prototype,a,l;for(o.revert||Object.defineProperty(o,"revert",{value:function(){return this.time(-.01,!0)}}),i.borderTopStyle="solid",a=gr(De),ln.m=Math.round(a.top+ln.sc())||0,In.m=Math.round(a.left+In.sc())||0,s?i.borderTopStyle=s:i.removeProperty("border-top-style"),n||(De.setAttribute("style",""),De.removeAttribute("style")),nc=setInterval(Tg,250),Ht.delayedCall(.5,function(){return ic=0}),xn(Le,"touchcancel",Ji),xn(De,"touchstart",Ji),sc(xn,Le,"pointerdown,touchstart,mousedown",bg),sc(xn,Le,"pointerup,touchend,mouseup",Mg),Qu=Ht.utils.checkPrefix("transform"),mc.push(Qu),Mo=Ln(),_c=Ht.delayedCall(.2,Is).pause(),wo=[Le,"visibilitychange",function(){var h=be.innerWidth,u=be.innerHeight;Le.hidden?(_g=h,yg=u):(_g!==h||yg!==u)&&za()},Le,"DOMContentLoaded",Is,be,"load",Is,be,"resize",za],rc(xn),ve.forEach(function(h){return h.enable(0,1)}),l=0;l<_e.length;l+=3)oc(yn,_e[l],_e[l+1]),oc(yn,_e[l],_e[l+2])}else if(Le){var c=function h(){r.enable(),Le.removeEventListener("DOMContentLoaded",h)};Le.addEventListener("DOMContentLoaded",c)}}},r.config=function(n){"limitCallbacks"in n&&($u=!!n.limitCallbacks);var i=n.syncInterval;i&&clearInterval(nc)||(nc=i)&&setInterval(Tg,i),"ignoreMobileResize"in n&&(tf=r.isTouch===1&&n.ignoreMobileResize),"autoRefreshEvents"in n&&(rc(yn)||rc(xn,n.autoRefreshEvents||"none"),Ug=(n.autoRefreshEvents+"").indexOf("resize")===-1)},r.scrollerProxy=function(n,i){var s=$n(n),o=_e.indexOf(s),a=Us(s);~o&&_e.splice(o,a?6:2),i&&(a?Oi.unshift(be,i,De,i,vi,i):Oi.unshift(s,i))},r.clearMatchMedia=function(n){ve.forEach(function(i){return i._ctx&&i._ctx.query===n&&i._ctx.kill(!0,!0)})},r.isInViewport=function(n,i,s){var o=(xi(n)?$n(n):n).getBoundingClientRect(),a=o[s?Ds:Ls]*i||0;return s?o.right-a>0&&o.left+a<be.innerWidth:o.bottom-a>0&&o.top+a<be.innerHeight},r.positionInViewport=function(n,i,s){xi(n)&&(n=$n(n));var o=n.getBoundingClientRect(),a=o[s?Ds:Ls],l=i==null?a/2:i in xc?xc[i]*a:~i.indexOf("%")?parseFloat(i)*a/100:parseFloat(i)||0;return s?(o.left+l)/be.innerWidth:(o.top+l)/be.innerHeight},r.killAll=function(n){if(ve.slice(0).forEach(function(s){return s.vars.id!=="ScrollSmoother"&&s.kill()}),n!==!0){var i=Os.killAll||[];Os={},i.forEach(function(s){return s()})}},r})();de.version="3.15.1";de.saveStyles=function(r){return r?qa(r).forEach(function(t){if(t&&t.style){var e=yi.indexOf(t);e>=0&&yi.splice(e,5),yi.push(t,t.style.cssText,t.getBBox&&t.getAttribute("transform"),Ht.core.getCache(t),ef())}}):yi};de.revert=function(r,t){return pf(!r,t)};de.create=function(r,t){return new de(r,t)};de.refresh=function(r){return r?za(!0):(Mo||de.register())&&Is(!0)};de.update=function(r){return++_e.cache&&_r(r===!0?2:0)};de.clearScrollMemory=$g;de.maxScroll=function(r,t){return Ki(r,t?In:ln)};de.getScrollFunc=function(r,t){return pr($n(r),t?In:ln)};de.getById=function(r){return rf[r]};de.getAll=function(){return ve.filter(function(r){return r.vars.id!=="ScrollSmoother"})};de.isScrolling=function(){return!!Ri};de.snapDirectional=df;de.addEventListener=function(r,t){var e=Os[r]||(Os[r]=[]);~e.indexOf(t)||e.push(t)};de.removeEventListener=function(r,t){var e=Os[r],n=e&&e.indexOf(t);n>=0&&e.splice(n,1)};de.batch=function(r,t){var e=[],n={},i=t.interval||.016,s=t.batchMax||1e9,o=function(c,h){var u=[],d=[],f=Ht.delayedCall(i,function(){h(u,d),u=[],d=[]}).pause();return function(g){u.length||f.restart(!0),u.push(g.trigger),d.push(g),s<=u.length&&f.progress(1)}},a;for(a in t)n[a]=a.substr(0,2)==="on"&&Nn(t[a])&&a!=="onRefreshInit"?o(a,t[a]):t[a];return Nn(s)&&(s=s(),xn(de,"refresh",function(){return s=t.batchMax()})),qa(r).forEach(function(l){var c={};for(a in n)c[a]=n[a];c.trigger=l,e.push(de.create(c))}),e};var Ig=function(t,e,n,i){return e>i?t(i):e<0&&t(0),n>i?(i-e)/(n-e):n<0?e/(e-n):1},ju=function r(t,e){e===!0?t.style.removeProperty("touch-action"):t.style.touchAction=e===!0?"auto":e?"pan-"+e+(sn.isTouch?" pinch-zoom":""):"none",t===vi&&r(De,e)},uc={auto:1,scroll:1},Iv=function(t){var e=t.event,n=t.target,i=t.axis,s=(e.changedTouches?e.changedTouches[0]:e).target,o=s._gsap||Ht.core.getCache(s),a=Ln(),l;if(!o._isScrollT||a-o._isScrollT>2e3){for(;s&&s!==De&&(s.scrollHeight<=s.clientHeight&&s.scrollWidth<=s.clientWidth||!(uc[(l=Ci(s)).overflowY]||uc[l.overflowX]));)s=s.parentNode;o._isScroll=s&&s!==n&&!Us(s)&&(uc[(l=Ci(s)).overflowY]||uc[l.overflowX]),o._isScrollT=a}(o._isScroll||i==="x")&&(e.stopPropagation(),e._gsapAllow=!0)},Kg=function(t,e,n,i){return sn.create({target:t,capture:!0,debounce:!1,lockAxis:!0,type:e,onWheel:i=i&&Iv,onPress:i,onDrag:i,onScroll:i,onEnable:function(){return n&&xn(Le,sn.eventTypes[0],Lg,!1,!0)},onDisable:function(){return yn(Le,sn.eventTypes[0],Lg,!0)}})},Dv=/(input|label|select|textarea)/i,Dg,Lg=function(t){var e=Dv.test(t.target.tagName);(e||Dg)&&(t._gsapAllow=!0,Dg=e)},Lv=function(t){Ps(t)||(t={}),t.preventDefault=t.isNormalizer=t.allowClicks=!0,t.type||(t.type="wheel,touch"),t.debounce=!!t.debounce,t.id=t.id||"normalizer";var e=t,n=e.normalizeScrollX,i=e.momentum,s=e.allowNestedScroll,o=e.onRelease,a,l,c=$n(t.target)||vi,h=Ht.core.globals().ScrollSmoother,u=h&&h.get(),d=jr&&(t.content&&$n(t.content)||u&&t.content!==!1&&!u.smooth()&&u.content()),f=pr(c,ln),g=pr(c,In),_=1,m=(sn.isTouch&&be.visualViewport?be.visualViewport.scale*be.visualViewport.width:be.outerWidth)/be.innerWidth,p=0,w=Nn(i)?function(){return i(a)}:function(){return i||2.8},M,v,P=Kg(c,t.type,!0,s),A=function(){return v=!1},E=Ji,T=Ji,b=function(){l=Ki(c,ln),T=Va(jr?1:0,l),n&&(E=Va(0,Ki(c,In))),M=Ns},y=function(){d._gsap.y=ka(parseFloat(d._gsap.y)+f.offset)+"px",d.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(d._gsap.y)+", 0, 1)",f.offset=f.cacheID=0},R=function(){if(v){requestAnimationFrame(A);var $=ka(a.deltaY/2),tt=T(f.v-$);if(d&&tt!==f.v+f.offset){f.offset=tt-f.v;var L=ka((parseFloat(d&&d._gsap.y)||0)-f.offset);d.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+L+", 0, 1)",d._gsap.y=L+"px",f.cacheID=_e.cache,_r()}return!0}f.offset&&y(),v=!0},N,G,X,K,z=function(){b(),N.isActive()&&N.vars.scrollY>l&&(f()>l?N.progress(1)&&f(l):N.resetTo("scrollY",l))};return d&&Ht.set(d,{y:"+=0"}),t.ignoreCheck=function(Z){return jr&&Z.type==="touchmove"&&R(Z)||_>1.05&&Z.type!=="touchstart"||a.isGesturing||Z.touches&&Z.touches.length>1},t.onPress=function(){v=!1;var Z=_;_=ka((be.visualViewport&&be.visualViewport.scale||1)/m),N.pause(),Z!==_&&ju(c,_>1.01?!0:n?!1:"x"),G=g(),X=f(),b(),M=Ns},t.onRelease=t.onGestureStart=function(Z,$){if(f.offset&&y(),!$)K.restart(!0);else{_e.cache++;var tt=w(),L,bt;n&&(L=g(),bt=L+tt*.05*-Z.velocityX/.227,tt*=Ig(g,L,bt,Ki(c,In)),N.vars.scrollX=E(bt)),L=f(),bt=L+tt*.05*-Z.velocityY/.227,tt*=Ig(f,L,bt,Ki(c,ln)),N.vars.scrollY=T(bt),N.invalidate().duration(tt).play(.01),(jr&&N.vars.scrollY>=l||L>=l-1)&&Ht.to({},{onUpdate:z,duration:tt})}o&&o(Z)},t.onWheel=function(){N._ts&&N.pause(),Ln()-p>1e3&&(M=0,p=Ln())},t.onChange=function(Z,$,tt,L,bt){if(Ns!==M&&b(),$&&n&&g(E(L[2]===$?G+(Z.startX-Z.x):g()+$-L[1])),tt){f.offset&&y();var kt=bt[2]===tt,Kt=kt?X+Z.startY-Z.y:f()+tt-bt[1],j=T(Kt);kt&&Kt!==j&&(X+=j-Kt),f(j)}(tt||$)&&_r()},t.onEnable=function(){ju(c,n?!1:"x"),de.addEventListener("refresh",z),xn(be,"resize",z),f.smooth&&(f.target.style.scrollBehavior="auto",f.smooth=g.smooth=!1),P.enable()},t.onDisable=function(){ju(c,!0),yn(be,"resize",z),de.removeEventListener("refresh",z),P.kill()},t.lockAxis=t.lockAxis!==!1,a=new sn(t),a.iOS=jr,jr&&!f()&&f(1),jr&&Ht.ticker.add(Ji),K=a._dc,N=Ht.to(a,{ease:"power4",paused:!0,inherit:!1,scrollX:n?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:Jg(f,f(),function(){return N.pause()})},onUpdate:_r,onComplete:K.vars.onComplete}),a};de.sort=function(r){if(Nn(r))return ve.sort(r);var t=be.pageYOffset||0;return de.getAll().forEach(function(e){return e._sortY=e.trigger?t+e.trigger.getBoundingClientRect().top:e.start+be.innerHeight}),ve.sort(r||function(e,n){return(e.vars.refreshPriority||0)*-1e6+(e.vars.containerAnimation?1e6:e._sortY)-((n.vars.containerAnimation?1e6:n._sortY)+(n.vars.refreshPriority||0)*-1e6)})};de.observe=function(r){return new sn(r)};de.normalizeScroll=function(r){if(typeof r>"u")return Zn;if(r===!0&&Zn)return Zn.enable();if(r===!1){Zn&&Zn.kill(),Zn=r;return}var t=r instanceof sn?r:Lv(r);return Zn&&Zn.target===t.target&&Zn.kill(),Us(t.target)&&(Zn=t),t};de.core={_getVelocityProp:ec,_inputObserver:Kg,_scrollers:_e,_proxies:Oi,bridge:{ss:function(){Ri||Fs("scrollStart"),Ri=Ln()},ref:function(){return Dn}}};Bg()&&Ht.registerPlugin(de);var Un,t_,yr,ji,ts,e_,Ao,bc,n_=function(){return typeof window<"u"},i_=function(){return Un||n_()&&(Un=window.gsap)&&Un.registerPlugin&&Un},r_=function(t){return typeof t=="string"},jg=function(t){return typeof t=="function"},Za=function(t,e){var n=e==="x"?"Width":"Height",i="scroll"+n,s="client"+n;return t===yr||t===ji||t===ts?Math.max(ji[i],ts[i])-(yr["inner"+n]||ji[s]||ts[s]):t[i]-t["offset"+n]},Ja=function(t,e){var n="scroll"+(e==="x"?"Left":"Top");return t===yr&&(t.pageXOffset!=null?n="page"+e.toUpperCase()+"Offset":t=ji[n]!=null?ji:ts),function(){return t[n]}},Nv=function(t,e,n,i){if(jg(t)&&(t=t(e,n,i)),typeof t!="object")return r_(t)&&t!=="max"&&t.charAt(1)!=="="?{x:t,y:t}:{y:t};if(t.nodeType)return{y:t,x:t};var s={},o;for(o in t)s[o]=o!=="onAutoKill"&&jg(t[o])?t[o](e,n,i):t[o];return s},s_=function(t,e){if(t=e_(t)[0],!t||!t.getBoundingClientRect)return console.warn("scrollTo target doesn't exist. Using 0")||{x:0,y:0};var n=t.getBoundingClientRect(),i=!e||e===yr||e===ts,s=i?{top:ji.clientTop-(yr.pageYOffset||ji.scrollTop||ts.scrollTop||0),left:ji.clientLeft-(yr.pageXOffset||ji.scrollLeft||ts.scrollLeft||0)}:e.getBoundingClientRect(),o={x:n.left-s.left,y:n.top-s.top};return!i&&e&&(o.x+=Ja(e,"x")(),o.y+=Ja(e,"y")()),o},Qg=function(t,e,n,i,s){return!isNaN(t)&&typeof t!="object"?parseFloat(t)-s:r_(t)&&t.charAt(1)==="="?parseFloat(t.substr(2))*(t.charAt(0)==="-"?-1:1)+i-s:t==="max"?Za(e,n)-s:Math.min(Za(e,n),s_(t,e)[n]-s)},mf=function(){Un=i_(),n_()&&Un&&typeof document<"u"&&document.body&&(yr=window,ts=document.body,ji=document.documentElement,e_=Un.utils.toArray,Un.config({autoKillThreshold:7}),Ao=Un.config(),t_=1)},ks={version:"3.15.1",name:"scrollTo",rawVars:1,register:function(t){Un=t,mf()},init:function(t,e,n,i,s){t_||mf();var o=this,a=Un.getProperty(t,"scrollSnapType");o.isWin=t===yr,o.target=t,o.tween=n,e=Nv(e,i,t,s),o.vars=e,o.autoKill=!!("autoKill"in e?e:Ao).autoKill,o.getX=Ja(t,"x"),o.getY=Ja(t,"y"),o.x=o.xPrev=o.getX(),o.y=o.yPrev=o.getY(),bc||(bc=Un.core.globals().ScrollTrigger),Un.getProperty(t,"scrollBehavior")==="smooth"&&Un.set(t,{scrollBehavior:"auto"}),a&&a!=="none"&&(o.snap=1,o.snapInline=t.style.scrollSnapType,t.style.scrollSnapType="none"),e.x!=null?(o.add(o,"x",o.x,Qg(e.x,t,"x",o.x,e.offsetX||0),i,s),o._props.push("scrollTo_x")):o.skipX=1,e.y!=null?(o.add(o,"y",o.y,Qg(e.y,t,"y",o.y,e.offsetY||0),i,s),o._props.push("scrollTo_y")):o.skipY=1},render:function(t,e){for(var n=e._pt,i=e.target,s=e.tween,o=e.autoKill,a=e.xPrev,l=e.yPrev,c=e.isWin,h=e.snap,u=e.snapInline,d,f,g,_,m;n;)n.r(t,n.d),n=n._next;d=c||!e.skipX?e.getX():a,f=c||!e.skipY?e.getY():l,g=f-l,_=d-a,m=Ao.autoKillThreshold,e.x<0&&(e.x=0),e.y<0&&(e.y=0),o&&(!e.skipX&&(_>m||_<-m)&&d<Za(i,"x")&&(e.skipX=1),!e.skipY&&(g>m||g<-m)&&f<Za(i,"y")&&(e.skipY=1),e.skipX&&e.skipY&&(s.kill(),e.vars.onAutoKill&&e.vars.onAutoKill.apply(s,e.vars.onAutoKillParams||[]))),c?yr.scrollTo(e.skipX?d:e.x,e.skipY?f:e.y):(e.skipY||(i.scrollTop=e.y),e.skipX||(i.scrollLeft=e.x)),h&&(t===1||t===0)&&(f=i.scrollTop,d=i.scrollLeft,u?i.style.scrollSnapType=u:i.style.removeProperty("scroll-snap-type"),i.scrollTop=f+1,i.scrollLeft=d+1,i.scrollTop=f,i.scrollLeft=d),e.xPrev=e.x,e.yPrev=e.y,bc&&bc.update()},kill:function(t){var e=t==="scrollTo",n=this._props.indexOf(t);return(e||t==="scrollTo_x")&&(this.skipX=1),(e||t==="scrollTo_y")&&(this.skipY=1),n>-1&&this._props.splice(n,1),!this._props.length}};ks.max=Za;ks.getOffset=s_;ks.buildGetter=Ja;ks.config=function(r){Ao||mf()||(Ao=Un.config());for(var t in r)Ao[t]=r[t]};i_()&&Un.registerPlugin(ks);var xr,Bs,xf,Sc,Ka,Mc,wc,ja,Fi="transform",yf=Fi+"Origin",o_,Tc=function(t){var e=t.ownerDocument||t;for(!(Fi in t.style)&&("msTransform"in t.style)&&(Fi="msTransform",yf=Fi+"Origin");e.parentNode&&(e=e.parentNode););if(Bs=window,wc=new es,e){xr=e,xf=e.documentElement,Sc=e.body,ja=xr.createElementNS("http://www.w3.org/2000/svg","g"),ja.style.transform="none";var n=e.createElement("div"),i=e.createElement("div"),s=e&&(e.body||e.firstElementChild);s&&s.appendChild&&(s.appendChild(n),n.appendChild(i),n.style.position="static",n.style.transform="translate3d(0,0,1px)",o_=i.offsetParent!==n,s.removeChild(n))}return e},Uv=function(t){for(var e,n;t&&t!==Sc;)n=t._gsap,n&&n.uncache&&n.get(t,"x"),n&&!n.scaleX&&!n.scaleY&&n.renderTransform&&(n.scaleX=n.scaleY=1e-4,n.renderTransform(1,n),e?e.push(n):e=[n]),t=t.parentNode;return e},a_=[],l_=[],Ec=function(){return Bs.pageYOffset||xr.scrollTop||xf.scrollTop||Sc.scrollTop||0},Ac=function(){return Bs.pageXOffset||xr.scrollLeft||xf.scrollLeft||Sc.scrollLeft||0},vf=function(t){return t.ownerSVGElement||((t.tagName+"").toLowerCase()==="svg"?t:null)},Ov=function r(t){if(Bs.getComputedStyle(t).position==="fixed")return!0;if(t=t.parentNode,t&&t.nodeType===1)return r(t)},gf=function r(t,e){if(t.parentNode&&(xr||Tc(t))){var n=vf(t),i=n?n.getAttribute("xmlns")||"http://www.w3.org/2000/svg":"http://www.w3.org/1999/xhtml",s=n?e?"rect":"g":"div",o=e!==2?0:100,a=e===3?100:0,l={position:"absolute",display:"block",pointerEvents:"none",margin:"0",padding:"0"},c=xr.createElementNS?xr.createElementNS(i.replace(/^https/,"http"),s):xr.createElement(s);return e&&(n?(Mc||(Mc=r(t)),c.setAttribute("width",.01),c.setAttribute("height",.01),c.setAttribute("transform","translate("+o+","+a+")"),c.setAttribute("fill","transparent"),Mc.appendChild(c)):(Ka||(Ka=r(t),Object.assign(Ka.style,l)),Object.assign(c.style,l,{width:"0.1px",height:"0.1px",top:a+"px",left:o+"px"}),Ka.appendChild(c))),c}throw"Need document and parent."},Fv=function(t){for(var e=new es,n=0;n<t.numberOfItems;n++)e.multiply(t.getItem(n).matrix);return e},bf=function(t){var e=t.getCTM(),n;return e||(n=t.style[Fi],t.style[Fi]="none",t.appendChild(ja),e=ja.getCTM(),t.removeChild(ja),n?t.style[Fi]=n:t.style.removeProperty(Fi.replace(/([A-Z])/g,"-$1").toLowerCase())),e||wc.clone()},kv=function(t,e){var n=vf(t),i=t===n,s=n?a_:l_,o=t.parentNode,a=o&&!n&&o.shadowRoot&&o.shadowRoot.appendChild?o.shadowRoot:o,l,c,h,u,d,f;if(t===Bs)return t;if(s.length||s.push(gf(t,1),gf(t,2),gf(t,3)),l=n?Mc:Ka,n)i?(h=bf(t),u=-h.e/h.a,d=-h.f/h.d,c=wc):t.getBBox?(h=t.getBBox(),c=t.transform?t.transform.baseVal:{},c=c.numberOfItems?c.numberOfItems>1?Fv(c):c.getItem(0).matrix:wc,u=c.a*h.x+c.c*h.y,d=c.b*h.x+c.d*h.y):(c=new es,u=d=0),e&&t.tagName.toLowerCase()==="g"&&(u=d=0),(i||!t.getBoundingClientRect().width?n:o).appendChild(l),l.setAttribute("transform","matrix("+c.a+","+c.b+","+c.c+","+c.d+","+(c.e+u)+","+(c.f+d)+")");else{if(u=d=0,o_)for(c=t.offsetParent,h=t;h&&(h=h.parentNode)&&h!==c&&h.parentNode;)(Bs.getComputedStyle(h)[Fi]+"").length>4&&(u=h.offsetLeft,d=h.offsetTop,h=0);if(f=Bs.getComputedStyle(t),f.position!=="absolute"&&f.position!=="fixed")for(c=t.offsetParent;o&&o!==c;)u+=o.scrollLeft||0,d+=o.scrollTop||0,o=o.parentNode;h=l.style,h.top=t.offsetTop-d+"px",h.left=t.offsetLeft-u+"px",h[Fi]=f[Fi],h[yf]=f[yf],h.position=f.position==="fixed"?"fixed":"absolute",a.appendChild(l)}return l},_f=function(t,e,n,i,s,o,a){return t.a=e,t.b=n,t.c=i,t.d=s,t.e=o,t.f=a,t},es=(function(){function r(e,n,i,s,o,a){e===void 0&&(e=1),n===void 0&&(n=0),i===void 0&&(i=0),s===void 0&&(s=1),o===void 0&&(o=0),a===void 0&&(a=0),_f(this,e,n,i,s,o,a)}var t=r.prototype;return t.inverse=function(){var n=this.a,i=this.b,s=this.c,o=this.d,a=this.e,l=this.f,c=n*o-i*s||1e-10;return _f(this,o/c,-i/c,-s/c,n/c,(s*l-o*a)/c,-(n*l-i*a)/c)},t.multiply=function(n){var i=this.a,s=this.b,o=this.c,a=this.d,l=this.e,c=this.f,h=n.a,u=n.c,d=n.b,f=n.d,g=n.e,_=n.f;return _f(this,h*i+d*o,h*s+d*a,u*i+f*o,u*s+f*a,l+g*i+_*o,c+g*s+_*a)},t.clone=function(){return new r(this.a,this.b,this.c,this.d,this.e,this.f)},t.equals=function(n){var i=this.a,s=this.b,o=this.c,a=this.d,l=this.e,c=this.f;return i===n.a&&s===n.b&&o===n.c&&a===n.d&&l===n.e&&c===n.f},t.apply=function(n,i){i===void 0&&(i={});var s=n.x,o=n.y,a=this.a,l=this.b,c=this.c,h=this.d,u=this.e,d=this.f;return i.x=s*a+o*c+u||0,i.y=s*l+o*h+d||0,i},r})();function ki(r,t,e,n){if(!r||!r.parentNode||(xr||Tc(r)).documentElement===r)return new es;var i=Uv(r),s=vf(r),o=s?a_:l_,a=kv(r,e),l=o[0].getBoundingClientRect(),c=o[1].getBoundingClientRect(),h=o[2].getBoundingClientRect(),u=a.parentNode,d=!n&&Ov(r),f=new es((c.left-l.left)/100,(c.top-l.top)/100,(h.left-l.left)/100,(h.top-l.top)/100,l.left+(d?0:Ac()),l.top+(d?0:Ec()));if(u.removeChild(a),i)for(l=i.length;l--;)c=i[l],c.scaleX=c.scaleY=0,c.renderTransform(1,c);return t?f.inverse():f}var Bv=1,Io,En,Xe,Qa,ns,vr,Cf,c_=function(t,e){return t.actions.forEach(function(n){return n.vars[e]&&n.vars[e](n)})},Rf={},h_=180/Math.PI,zv=Math.PI/180,Pc={},u_={},Lc={},If=function(t){return typeof t=="string"?t.split(" ").join("").split(","):t},Vv=If("onStart,onUpdate,onComplete,onReverseComplete,onInterrupt"),Nc=If("transform,transformOrigin,width,height,position,top,left,opacity,zIndex,maxWidth,maxHeight,minWidth,minHeight"),tl=function(t){return Io(t)[0]||console.warn("Element not found:",t)},Co=function(t){return Math.round(t*1e4)/1e4||0},Mf=function(t,e,n){return t.forEach(function(i){return i.classList[n](e)})},f_={zIndex:1,kill:1,simple:1,spin:1,clearProps:1,targets:1,toggleClass:1,onComplete:1,onUpdate:1,onInterrupt:1,onStart:1,delay:1,repeat:1,repeatDelay:1,yoyo:1,scale:1,fade:1,absolute:1,props:1,onEnter:1,onLeave:1,custom:1,paused:1,nested:1,prune:1,absoluteOnLeave:1,scrollTrigger:1},y_={zIndex:1,simple:1,clearProps:1,scale:1,absolute:1,fitChild:1,getVars:1,props:1},x_=function(t){return t.replace(/([A-Z])/g,"-$1").toLowerCase()},Ro=function(t,e){var n={},i;for(i in t)e[i]||(n[i]=t[i]);return n},Df={},v_=function(t){var e=Df[t]=If(t);return Lc[t]=e.concat(Nc),e},Hv=function(t){var e=t._gsap||En.core.getCache(t);return e.gmCache===En.ticker.frame?e.gMatrix:(e.gmCache=En.ticker.frame,e.gMatrix=ki(t,!0,!1,!0))},Gv=function r(t,e,n){n===void 0&&(n=0);for(var i=t.parentNode,s=1e3*Math.pow(10,n)*(e?-1:1),o=e?-s*900:0;t;)o+=s,t=t.previousSibling;return i?o+r(i,e,n+1):o},Ic=function(t,e,n){return t.forEach(function(i){return i.d=Gv(n?i.element:i.t,e)}),t.sort(function(i,s){return i.d-s.d}),t},el=function(t,e){for(var n=t.element.style,i=t.css=t.css||[],s=e.length,o,a;s--;)o=e[s],a=n[o]||n.getPropertyValue(o),i.push(a?o:u_[o]||(u_[o]=x_(o)),a);return n},Dc=function(t){var e=t.css,n=t.element.style,i=0;for(t.cache.uncache=1;i<e.length;i+=2)e[i+1]?n[e[i]]=e[i+1]:n.removeProperty(e[i]);!e[e.indexOf("transform")+1]&&n.translate&&(n.removeProperty("translate"),n.removeProperty("scale"),n.removeProperty("rotate"))},d_=function(t,e){t.forEach(function(n){return n.a.cache.uncache=1}),e||t.finalStates.forEach(Dc)},wf="paddingTop,paddingRight,paddingBottom,paddingLeft,gridArea,transition".split(","),Lf=function(t,e,n){var i=t.element,s=t.width,o=t.height,a=t.uncache,l=t.getProp,c=i.style,h=4,u,d,f;if(typeof e!="object"&&(e=t),Xe&&n!==1)return Xe._abs.push({t:i,b:t,a:t,sd:0}),Xe._final.push(function(){return(t.cache.uncache=1)&&Dc(t)}),i;for(d=l("display")==="none",(!t.isVisible||d)&&(d&&(el(t,["display"]).display=e.display),t.matrix=e.matrix,t.width=s=t.width||e.width,t.height=o=t.height||e.height),el(t,wf),f=window.getComputedStyle(i);h--;)c[wf[h]]=f[wf[h]];if(c.gridArea="1 / 1 / 1 / 1",c.transition="none",c.position="absolute",c.width=s+"px",c.height=o+"px",c.top||(c.top="0px"),c.left||(c.left="0px"),a)u=new zs(i);else if(u=Ro(t,Pc),u.position="absolute",t.simple){var g=i.getBoundingClientRect();u.matrix=new es(1,0,0,1,g.left+Ac(),g.top+Ec())}else u.matrix=ki(i,!1,!1,!0);return u=Po(u,t,!0),t.x=vr(u.x,.01),t.y=vr(u.y,.01),i},p_=function(t,e){return e!==!0&&(e=Io(e),t=t.filter(function(n){if(e.indexOf((n.sd<0?n.b:n.a).element)!==-1)return!0;n.t._gsap.renderTransform(1),n.b.isVisible&&(n.t.style.width=n.b.width+"px",n.t.style.height=n.b.height+"px")})),t},b_=function(t){return Ic(t,!0).forEach(function(e){return(e.a.isVisible||e.b.isVisible)&&Lf(e.sd<0?e.b:e.a,e.b,1)})},Wv=function(t,e){return e&&t.idLookup[Pf(e).id]||t.elementStates[0]},Pf=function(t,e,n,i){return t instanceof zs?t:t instanceof Bi?Wv(t,i):new zs(typeof t=="string"?tl(t)||console.warn(t+" not found"):t,e,n)},Xv=function(t,e){for(var n=En.getProperty(t.element,null,"native"),i=t.props={},s=e.length;s--;)i[e[s]]=(n(e[s])+"").trim();return i.zIndex&&(i.zIndex=parseFloat(i.zIndex)||0),t},M_=function(t,e){var n=t.style||t,i;for(i in e)n[i]=e[i]},Yv=function(t){var e=t.getAttribute("data-flip-id");return e||t.setAttribute("data-flip-id",e="auto-"+Bv++),e},w_=function(t){return t.map(function(e){return e.element})},m_=function(t,e,n){return t&&e.length&&n.add(t(w_(e),n,new Bi(e,0,!0)),0)},Po=function(t,e,n,i,s,o){var a=t.element,l=t.cache,c=t.parent,h=t.x,u=t.y,d=e.width,f=e.height,g=e.scaleX,_=e.scaleY,m=e.rotation,p=e.bounds,w=o&&Cf&&Cf(a,"transform,width,height"),M=t,v=e.matrix,P=v.e,A=v.f,E=t.bounds.width!==p.width||t.bounds.height!==p.height||t.scaleX!==g||t.scaleY!==_||t.rotation!==m,T=!E&&t.simple&&e.simple&&!s,b,y,R,N,G,X,K;return T||!c?(g=_=1,m=b=0):(G=Hv(c),X=G.clone().multiply(e.ctm?e.matrix.clone().multiply(e.ctm):e.matrix),m=Co(Math.atan2(X.b,X.a)*h_),b=Co(Math.atan2(X.c,X.d)*h_+m)%360,g=Math.sqrt(Math.pow(X.a,2)+Math.pow(X.b,2)),_=Math.sqrt(Math.pow(X.c,2)+Math.pow(X.d,2))*Math.cos(b*zv),s&&(s=Io(s)[0],N=En.getProperty(s),K=s.getBBox&&typeof s.getBBox=="function"&&s.getBBox(),M={scaleX:N("scaleX"),scaleY:N("scaleY"),width:K?K.width:Math.ceil(parseFloat(N("width","px"))),height:K?K.height:parseFloat(N("height","px"))}),l.rotation=m+"deg",l.skewX=b+"deg"),n?(g*=d===M.width||!M.width?1:d/M.width,_*=f===M.height||!M.height?1:f/M.height,l.scaleX=g,l.scaleY=_):(d=vr(d*g/M.scaleX,0),f=vr(f*_/M.scaleY,0),a.style.width=d+"px",a.style.height=f+"px"),i&&M_(a,e.props),T||!c?(h+=P-t.matrix.e,u+=A-t.matrix.f):E||c!==e.parent?(l.x=h+"px",l.y=u+"px",l.renderTransform(1,l),X=ki(s||a,!1,!1,!0),y=G.apply({x:X.e,y:X.f}),R=G.apply({x:P,y:A}),h+=R.x-y.x,u+=R.y-y.y):(G.e=G.f=0,R=G.apply({x:P-t.matrix.e,y:A-t.matrix.f}),h+=R.x,u+=R.y),h=vr(h,.02),u=vr(u,.02),o&&!(o instanceof zs)?w&&w.revert():(l.x=h+"px",l.y=u+"px",l.renderTransform(1,l)),o&&(o.x=h,o.y=u,o.rotation=m,o.skewX=b,n?(o.scaleX=g,o.scaleY=_):(o.width=d,o.height=f)),o||l},Sf=function(t,e){return t instanceof Bi?t:new Bi(t,e)},S_=function(t,e,n){var i=t.idLookup[n],s=t.alt[n];return s.isVisible&&(!(e.getElementState(s.element)||s).isVisible||!i.isVisible)?s:i},Tf=[],Ef="width,height,overflowX,overflowY".split(","),Cc,g_=function(t){if(t!==Cc){var e=ns.style,n=ns.clientWidth===window.outerWidth,i=ns.clientHeight===window.outerHeight,s=4;if(t&&(n||i)){for(;s--;)Tf[s]=e[Ef[s]];n&&(e.width=ns.clientWidth+"px",e.overflowY="hidden"),i&&(e.height=ns.clientHeight+"px",e.overflowX="hidden"),Cc=t}else if(Cc){for(;s--;)Tf[s]?e[Ef[s]]=Tf[s]:e.removeProperty(x_(Ef[s]));Cc=t}}},__=function(t,e){for(var n=0;n<t.length;n+=3)En.set(t[n],{clearProps:!0}),t[n].setAttribute("style",t[n+e]),t[n]._gsap.gmCache=-1},Af=function(t,e,n,i){t instanceof Bi&&e instanceof Bi||console.warn("Not a valid state object."),n=n||{};var s=n,o=s.clearProps,a=s.onEnter,l=s.onLeave,c=s.absolute,h=s.absoluteOnLeave,u=s.custom,d=s.delay,f=s.paused,g=s.repeat,_=s.repeatDelay,m=s.yoyo,p=s.toggleClass,w=s.nested,M=s.zIndex,v=s.scale,P=s.fade,A=s.stagger,E=s.spin,T=s.prune,b=s.scrollTrigger,y=("props"in n?n:t).props,R=Ro(n,f_),N=En.timeline({delay:d,paused:f,repeat:g,repeatDelay:_,yoyo:m,scrollTrigger:b,data:"isFlip"}),G=R,X=[],K=[],z=[],Z=[],$=E===!0?1:E||0,tt=typeof E=="function"?E:function(){return $},L=t.interrupted||e.interrupted,bt=N[i!==1?"to":"from"],kt,Kt,j,at,ut,st,Et,Dt,Zt,Yt,Ut,Bt,O,se;for(Kt in e.idLookup)Ut=e.alt[Kt]?S_(e,t,Kt):e.idLookup[Kt],ut=Ut.element,Yt=t.idLookup[Kt],t.alt[Kt]&&ut===Yt.element&&(t.alt[Kt].isVisible||!Ut.isVisible)&&(Yt=t.alt[Kt]),Yt?(st={t:ut,b:Yt,a:Ut,sd:Yt.element===ut?0:Ut.isVisible?1:-1},z.push(st),st.sd&&(st.sd<0&&(st.b=Ut,st.a=Yt),L&&el(st.b,y?Lc[y]:Nc),P&&z.push(st.swap={t:Yt.element,b:st.b,a:st.a,sd:-st.sd,swap:st})),ut._flip=Yt.element._flip=Xe?Xe.timeline:N):Ut.isVisible&&(z.push({t:ut,b:Ro(Ut,{isVisible:1}),a:Ut,sd:0,entering:1}),ut._flip=Xe?Xe.timeline:N);if(y&&(Df[y]||v_(y)).forEach(function(Rt){return R[Rt]=function(ee){return z[ee].a.props[Rt]}}),z.finalStates=Zt=[],Bt=function(){Ic(z),g_(!0);var ee=[];for(at=0;at<z.length;at++)st=z[at],O=st.a,se=st.b,T&&!O.isDifferent(se)&&!st.entering?z.splice(at--,1):(ut=st.t,w&&!(st.sd<0)&&at&&(O=st.a=O.clone({matrix:ki(ut,!1,!1,!0)})),se.isVisible&&O.isVisible?(st.sd<0?(w&&__(ee,1),Et=new zs(ut,y,t.simple),Po(Et,O,v,0,0,Et),Et.matrix=ki(ut,!1,!1,!0),Et.bounds=ut.getBoundingClientRect(),Et.css=st.b.css,st.a=O=Et,P&&(ut.style.opacity=L?se.opacity:O.opacity),A&&Z.push(ut),w&&(__(ee,2),ee.push(ut,ut.getAttribute("style")))):st.sd>0&&P&&(ut.style.opacity=L?O.opacity-se.opacity:"0"),Po(O,se,v,y),w&&st.sd<0&&ee.push(ut.getAttribute("style"))):se.isVisible!==O.isVisible&&(se.isVisible?O.isVisible||(se.css=O.css,K.push(se),z.splice(at--,1),c&&w&&Po(O,se,v,y)):(O.isVisible&&X.push(O),z.splice(at--,1))),v||(ut.style.maxWidth=Math.max(O.width,se.width)+"px",ut.style.maxHeight=Math.max(O.height,se.height)+"px",ut.style.minWidth=Math.min(O.width,se.width)+"px",ut.style.minHeight=Math.min(O.height,se.height)+"px"),w&&p&&ut.classList.add(p)),Zt.push(O);var Lt;if(p&&(Lt=Zt.map(function(k){return k.element}),w&&Lt.forEach(function(k){return k.classList.remove(p)})),g_(!1),v?(R.scaleX=function(k){return z[k].a.scaleX},R.scaleY=function(k){return z[k].a.scaleY}):(R.width=function(k){return z[k].a.width+"px"},R.height=function(k){return z[k].a.height+"px"},R.autoRound=n.autoRound||!1),R.x=function(k){return z[k].a.x+"px"},R.y=function(k){return z[k].a.y+"px"},R.rotation=function(k){return z[k].a.rotation+(E?tt(k,Dt[k],Dt)*360:0)},R.skewX=function(k){return z[k].a.skewX},Dt=z.map(function(k){return k.t}),(M||M===0)&&(R.modifiers={zIndex:function(){return M}},R.zIndex=M,R.immediateRender=n.immediateRender!==!1),P&&(R.opacity=function(k){return z[k].sd<0?0:z[k].sd>0?z[k].a.opacity:"+=0"}),Z.length){A=En.utils.distribute(A);var I=Dt.slice(Z.length);R.stagger=function(k,nt){return A(~Z.indexOf(nt)?Dt.indexOf(z[k].swap.t):k,nt,I)}}if(Vv.forEach(function(k){return n[k]&&N.eventCallback(k,n[k],n[k+"Params"])}),u&&Dt.length){G=Ro(R,f_),"scale"in u&&(u.scaleX=u.scaleY=u.scale,delete u.scale);for(Kt in u)kt=Ro(u[Kt],y_),kt[Kt]=R[Kt],!("duration"in kt)&&"duration"in R&&(kt.duration=R.duration),kt.stagger=R.stagger,bt.call(N,Dt,kt,0),delete G[Kt]}(Dt.length||K.length||X.length)&&(p&&N.add(function(){return Mf(Lt,p,N._zTime<0?"remove":"add")},0)&&!f&&Mf(Lt,p,"add"),Dt.length&&bt.call(N,Dt,G,0)),m_(a,X,N),m_(l,K,N);var S=Xe&&Xe.timeline;S&&(S.add(N,0),Xe._final.push(function(){return d_(z,!o)})),j=N.duration(),N.call(function(){var k=N.time()>=j;k&&!S&&d_(z,!o),p&&Mf(Lt,p,k?"remove":"add")})},h&&(c=z.filter(function(Rt){return!Rt.sd&&!Rt.a.isVisible&&Rt.b.isVisible}).map(function(Rt){return Rt.a.element})),Xe){var qt;c&&(qt=Xe._abs).push.apply(qt,p_(z,c)),Xe._run.push(Bt)}else c&&b_(p_(z,c)),Bt();var q=Xe?Xe.timeline:N;return q.revert=function(){return Nf(q,1,1)},q},qv=function r(t){t.vars.onInterrupt&&t.vars.onInterrupt.apply(t,t.vars.onInterruptParams||[]),t.getChildren(!0,!1,!0).forEach(r)},Nf=function(t,e,n){if(t&&t.progress()<1&&(!t.paused()||n))return e&&(qv(t),e<2&&t.progress(1),t.kill()),!0},Rc=function(t){for(var e=t.idLookup={},n=t.alt={},i=t.elementStates,s=i.length,o;s--;)o=i[s],e[o.id]?n[o.id]=o:e[o.id]=o},Bi=(function(){function r(e,n,i){if(this.props=n&&n.props,this.simple=!!(n&&n.simple),i)this.targets=w_(e),this.elementStates=e,Rc(this);else{this.targets=Io(e);var s=n&&(n.kill===!1||n.batch&&!n.kill);Xe&&!s&&Xe._kill.push(this),this.update(s||!!Xe)}}var t=r.prototype;return t.update=function(n){var i=this;return this.elementStates=this.targets.map(function(s){return new zs(s,i.props,i.simple)}),Rc(this),this.interrupt(n),this.recordInlineStyles(),this},t.clear=function(){return this.targets.length=this.elementStates.length=0,Rc(this),this},t.fit=function(n,i,s){for(var o=Ic(this.elementStates.slice(0),!1,!0),a=(n||this).idLookup,l=0,c,h;l<o.length;l++)c=o[l],s&&(c.matrix=ki(c.element,!1,!1,!0)),h=a[c.id],h&&Po(c,h,i,!0,0,c),c.matrix=ki(c.element,!1,!1,!0);return this},t.getProperty=function(n,i){var s=this.getElementState(n)||Pc;return(i in s?s:s.props||Pc)[i]},t.add=function(n){for(var i=n.targets.length,s=this.idLookup,o=this.alt,a,l,c;i--;)l=n.elementStates[i],c=s[l.id],c&&(l.element===c.element||o[l.id]&&o[l.id].element===l.element)?(a=this.elementStates.indexOf(l.element===c.element?c:o[l.id]),this.targets.splice(a,1,n.targets[i]),this.elementStates.splice(a,1,l)):(this.targets.push(n.targets[i]),this.elementStates.push(l));return n.interrupted&&(this.interrupted=!0),n.simple||(this.simple=!1),Rc(this),this},t.compare=function(n){var i=n.idLookup,s=this.idLookup,o=[],a=[],l=[],c=[],h=[],u=n.alt,d=this.alt,f=function(T,b,y){return(T.isVisible!==b.isVisible?T.isVisible?l:c:T.isVisible?a:o).push(y)&&h.push(y)},g=function(T,b,y){return h.indexOf(y)<0&&f(T,b,y)},_,m,p,w,M,v,P,A;for(p in i)M=u[p],v=d[p],_=M?S_(n,this,p):i[p],w=_.element,m=s[p],v?(A=m.isVisible||!v.isVisible&&w===m.element?m:v,P=M&&!_.isVisible&&!M.isVisible&&A.element===M.element?M:_,P.isVisible&&A.isVisible&&P.element!==A.element?((P.isDifferent(A)?a:o).push(P.element,A.element),h.push(P.element,A.element)):f(P,A,P.element),M&&P.element===M.element&&(M=i[p]),g(P.element!==m.element&&M?M:P,m,m.element),g(M&&M.element===v.element?M:P,v,v.element),M&&g(M,v.element===M.element?v:m,M.element)):(m?m.isDifferent(_)?f(_,m,w):o.push(w):l.push(w),M&&g(M,m,M.element));for(p in s)i[p]||(c.push(s[p].element),d[p]&&c.push(d[p].element));return{changed:a,unchanged:o,enter:l,leave:c}},t.recordInlineStyles=function(){for(var n=Lc[this.props]||Nc,i=this.elementStates.length;i--;)el(this.elementStates[i],n)},t.interrupt=function(n){var i=this,s=[];this.targets.forEach(function(o){var a=o._flip,l=Nf(a,n?0:1);n&&l&&s.indexOf(a)<0&&a.add(function(){return i.updateVisibility()}),l&&s.push(a)}),!n&&s.length&&this.updateVisibility(),this.interrupted||(this.interrupted=!!s.length)},t.updateVisibility=function(){this.elementStates.forEach(function(n){var i=n.element.getBoundingClientRect();n.isVisible=!!(i.width||i.height||i.top||i.left),n.uncache=1})},t.getElementState=function(n){return this.elementStates[this.targets.indexOf(tl(n))]},t.makeAbsolute=function(){return Ic(this.elementStates.slice(0),!0,!0).map(Lf)},r})(),zs=(function(){function r(e,n,i){e instanceof r?Object.assign(this,e,n||{}):(this.element=e,this.update(n,i))}var t=r.prototype;return t.isDifferent=function(n){var i=this.bounds,s=n.bounds;return i.top!==s.top||i.left!==s.left||i.width!==s.width||i.height!==s.height||!this.matrix.equals(n.matrix)||this.opacity!==n.opacity||this.props&&n.props&&JSON.stringify(this.props)!==JSON.stringify(n.props)},t.clone=function(n){return new r(this,n)},t.update=function(n,i){var s=this,o=s.element,a=En.getProperty(o),l=En.core.getCache(o),c=o.getBoundingClientRect(),h=o.getBBox&&typeof o.getBBox=="function"&&o.nodeName.toLowerCase()!=="svg"&&o.getBBox(),u=i?new es(1,0,0,1,c.left+Ac(),c.top+Ec()):ki(o,!1,!1,!0);l.uncache=1,s.getProp=a,s.element=o,s.id=Yv(o),s.matrix=u,s.cache=l,s.bounds=c,s.isVisible=!!(c.width||c.height||c.left||c.top),s.display=a("display"),s.position=a("position"),s.parent=o.parentNode,s.x=a("x","px"),s.y=a("y","px"),s.scaleX=l.scaleX,s.scaleY=l.scaleY,s.rotation=a("rotation"),s.skewX=a("skewX"),s.opacity=a("opacity"),s.width=h?h.width:vr(a("width","px"),.04),s.height=h?h.height:vr(a("height","px"),.04),n&&Xv(s,Df[n]||v_(n)),s.ctm=o.getCTM&&o.nodeName.toLowerCase()==="svg"&&bf(o).inverse(),s.simple=i||Co(u.a)===1&&!Co(u.b)&&!Co(u.c)&&Co(u.d)===1,s.uncache=0},r})(),$v=(function(){function r(e,n){this.vars=e,this.batch=n,this.states=[],this.timeline=n.timeline}var t=r.prototype;return t.getStateById=function(n){for(var i=this.states.length;i--;)if(this.states[i].idLookup[n])return this.states[i]},t.kill=function(){this.batch.remove(this)},r})(),Zv=(function(){function r(e){this.id=e,this.actions=[],this._kill=[],this._final=[],this._abs=[],this._run=[],this.data={},this.state=new Bi,this.timeline=En.timeline()}var t=r.prototype;return t.add=function(n){var i=this.actions.filter(function(s){return s.vars===n});return i.length?i[0]:(i=new $v(typeof n=="function"?{animate:n}:n,this),this.actions.push(i),i)},t.remove=function(n){var i=this.actions.indexOf(n);return i>=0&&this.actions.splice(i,1),this},t.getState=function(n){var i=this,s=Xe,o=Qa;return Xe=this,this.state.clear(),this._kill.length=0,this.actions.forEach(function(a){a.vars.getState&&(a.states.length=0,Qa=a,a.state=a.vars.getState(a)),n&&a.states.forEach(function(l){return i.state.add(l)})}),Qa=o,Xe=s,this.killConflicts(),this},t.animate=function(){var n=this,i=Xe,s=this.timeline,o=this.actions.length,a,l;for(Xe=this,s.clear(),this._abs.length=this._final.length=this._run.length=0,this.actions.forEach(function(c){c.vars.animate&&c.vars.animate(c);var h=c.vars.onEnter,u=c.vars.onLeave,d=c.targets,f,g;d&&d.length&&(h||u)&&(f=new Bi,c.states.forEach(function(_){return f.add(_)}),g=f.compare(Qi.getState(d)),g.enter.length&&h&&h(g.enter),g.leave.length&&u&&u(g.leave))}),b_(this._abs),this._run.forEach(function(c){return c()}),l=s.duration(),a=this._final.slice(0),s.add(function(){l<=s.time()&&(a.forEach(function(c){return c()}),c_(n,"onComplete"))}),Xe=i;o--;)this.actions[o].vars.once&&this.actions[o].kill();return c_(this,"onStart"),s.restart(),this},t.loadState=function(n){n||(n=function(){return 0});var i=[];return this.actions.forEach(function(s){if(s.vars.loadState){var o,a=function l(c){c&&(s.targets=c),o=i.indexOf(l),~o&&(i.splice(o,1),i.length||n())};i.push(a),s.vars.loadState(a)}}),i.length||n(),this},t.setState=function(){return this.actions.forEach(function(n){return n.targets=n.vars.setState&&n.vars.setState(n)}),this},t.killConflicts=function(n){return this.state.interrupt(n),this._kill.forEach(function(i){return i.interrupt(n)}),this},t.run=function(n,i){var s=this;return this!==Xe&&(n||this.getState(i),this.loadState(function(){s._killed||(s.setState(),s.animate())})),this},t.clear=function(n){this.state.clear(),n||(this.actions.length=0)},t.getStateById=function(n){for(var i=this.actions.length,s;i--;)if(s=this.actions[i].getStateById(n),s)return s;return this.state.idLookup[n]&&this.state},t.kill=function(){this._killed=1,this.clear(),delete Rf[this.id]},r})(),Qi=(function(){function r(){}return r.getState=function(e,n){var i=Sf(e,n);return Qa&&Qa.states.push(i),n&&n.batch&&r.batch(n.batch).state.add(i),i},r.from=function(e,n){return n=n||{},"clearProps"in n||(n.clearProps=!0),Af(e,Sf(n.targets||e.targets,{props:n.props||e.props,simple:n.simple,kill:!!n.kill}),n,-1)},r.to=function(e,n){return Af(e,Sf(n.targets||e.targets,{props:n.props||e.props,simple:n.simple,kill:!!n.kill}),n,1)},r.fromTo=function(e,n,i){return Af(e,n,i)},r.fit=function(e,n,i){var s=i?Ro(i,y_):{},o=i||s,a=o.absolute,l=o.scale,c=o.getVars,h=o.props,u=o.runBackwards,d=o.onComplete,f=o.simple,g=i&&i.fitChild&&tl(i.fitChild),_=Pf(n,h,f,e),m=Pf(e,0,f,_),p=h?Lc[h]:Nc,w=En.context();return h&&M_(s,_.props),el(m,p),u&&("immediateRender"in s||(s.immediateRender=!0),s.onComplete=function(){Dc(m),d&&d.apply(this,arguments)}),a&&Lf(m,_),s=Po(m,_,l||g,!s.duration&&h,g,s.duration||c?s:0),typeof i=="object"&&"zIndex"in i&&(s.zIndex=i.zIndex),w&&!c&&w.add(function(){return function(){return Dc(m)}}),c?s:s.duration?En.to(m.element,s):null},r.makeAbsolute=function(e,n){return(e instanceof Bi?e:new Bi(e,n)).makeAbsolute()},r.batch=function(e){return e||(e="default"),Rf[e]||(Rf[e]=new Zv(e))},r.killFlipsOf=function(e,n){(e instanceof Bi?e.targets:Io(e)).forEach(function(i){return i&&Nf(i._flip,n!==!1?1:2)})},r.isFlipping=function(e){var n=r.getByTarget(e);return!!n&&n.isActive()},r.getByTarget=function(e){return(tl(e)||Pc)._flip},r.getElementState=function(e,n){return new zs(tl(e),n)},r.convertCoordinates=function(e,n,i){var s=ki(n,!0,!0).multiply(ki(e));return i?s.apply(i):s},r.register=function(e){if(ns=typeof document<"u"&&document.body,ns){En=e,Tc(ns),Io=En.utils.toArray,Cf=En.core.getStyleSaver;var n=En.utils.snap(.1);vr=function(s,o){return n(parseFloat(s)+o)}}},r})();Qi.version="3.15.1";typeof window<"u"&&window.gsap&&window.gsap.registerPlugin(Qi);var tr,Ff,Jv,kc,I_,D_,T_,Of,L_,N_=function(){return typeof window<"u"},U_=function(){return tr||N_()&&(tr=window.gsap)&&tr.registerPlugin&&tr},Kv=/[-+=\.]*\d+[\.e\-\+]*\d*[e\-\+]*\d*/gi,Uf={rect:["width","height"],circle:["r","r"],ellipse:["rx","ry"],line:["x2","y2"]},Vs=function(t){return Math.round(t*1e4)/1e4},br=function(t){return parseFloat(t)||0},E_=function(t,e){var n=br(t);return~t.indexOf("%")?n/100*e:n},Uc=function(t,e){return br(t.getAttribute(e))},Oc=Math.sqrt,A_=function(t,e,n,i,s,o){return Oc(Math.pow((br(n)-br(t))*s,2)+Math.pow((br(i)-br(e))*o,2))},C_=function(t){return console.warn(t)},O_=function(t){return t.getAttribute("vector-effect")==="non-scaling-stroke"},jv=1,Qv=function(t,e,n){var i=t.indexOf(" "),s,o;return i<0?(s=n!==void 0?n+"":t,o=t):(s=t.substr(0,i),o=t.substr(i+1)),s=E_(s,e),o=E_(o,e),s>o?[o,s]:[s,o]},Fc=function(t){if(t=Ff(t)[0],!t)return 0;var e=t.tagName.toLowerCase(),n=t.style,i=1,s=1,o,a,l,c,h,u,d;O_(t)&&(s=t.getScreenCTM(),i=Oc(s.a*s.a+s.b*s.b),s=Oc(s.d*s.d+s.c*s.c));try{a=t.getBBox()}catch{C_("Some browsers won't measure invisible elements (like display:none or masks inside defs).")}var f=a||{x:0,y:0,width:0,height:0},g=f.x,_=f.y,m=f.width,p=f.height;if((!a||!m&&!p)&&Uf[e]&&(m=Uc(t,Uf[e][0]),p=Uc(t,Uf[e][1]),e!=="rect"&&e!=="line"&&(m*=2,p*=2),e==="line"&&(g=Uc(t,"x1"),_=Uc(t,"y1"),m=Math.abs(m-g),p=Math.abs(p-_))),e==="path")c=n.strokeDasharray,n.strokeDasharray="none",o=t.getTotalLength()||0,Vs(i)!==Vs(s)&&!T_&&(T_=1)&&C_("Warning: <path> length cannot be measured when vector-effect is non-scaling-stroke and the element isn't proportionally scaled."),o*=(i+s)/2,n.strokeDasharray=c;else if(e==="rect")o=m*2*i+p*2*s;else if(e==="line")o=A_(g,_,g+m,_+p,i,s);else if(e==="polyline"||e==="polygon")for(l=t.getAttribute("points").match(Kv)||[],e==="polygon"&&l.push(l[0],l[1]),o=0,h=2;h<l.length;h+=2)o+=A_(l[h-2],l[h-1],l[h],l[h+1],i,s)||0;else(e==="circle"||e==="ellipse")&&(u=m/2*i,d=p/2*s,o=Math.PI*(3*(u+d)-Oc((3*u+d)*(u+3*d))));return o||0},R_=function(t,e){if(t=Ff(t)[0],!t)return[0,0];e||(e=Fc(t)+1);var n=kc.getComputedStyle(t),i=n.strokeDasharray||"",s=br(n.strokeDashoffset),o=i.indexOf(",");return o<0&&(o=i.indexOf(" ")),i=o<0?e:br(i.substr(0,o)),i>e&&(i=e),[-s||0,i-s||0]},P_=function(){N_()&&(Jv=document,kc=window,D_=tr=U_(),Ff=tr.utils.toArray,Of=tr.core.getStyleSaver,L_=tr.core.reverting||function(){},I_=((kc.navigator||{}).userAgent||"").indexOf("Edge")!==-1)},kf={version:"3.15.1",name:"drawSVG",register:function(t){tr=t,P_()},init:function(t,e,n,i,s){if(!t.getBBox)return!1;D_||P_();var o=Fc(t),a,l,c;return this.styles=Of&&Of(t,"strokeDashoffset,strokeDasharray,strokeMiterlimit"),this.tween=n,this._style=t.style,this._target=t,e+""=="true"?e="0 100%":e?(e+"").indexOf(" ")===-1&&(e="0 "+e):e="0 0",a=R_(t,o),l=Qv(e,o,a[0]),this._length=Vs(o),this._dash=Vs(a[1]-a[0]),this._offset=Vs(-a[0]),this._dashPT=this.add(this,"_dash",this._dash,Vs(l[1]-l[0]),0,0,0,0,0,1),this._offsetPT=this.add(this,"_offset",this._offset,Vs(-l[0]),0,0,0,0,0,1),I_&&(c=kc.getComputedStyle(t),c.strokeLinecap!==c.strokeLinejoin&&(l=br(c.strokeMiterlimit),this.add(t.style,"strokeMiterlimit",l,l+.01))),this._live=O_(t)||~(e+"").indexOf("live"),this._nowrap=~(e+"").indexOf("nowrap"),this._props.push("drawSVG"),jv},render:function(t,e){if(e.tween._time||!L_()){var n=e._pt,i=e._style,s,o,a,l;if(n){for(e._live&&(s=Fc(e._target),s!==e._length&&(o=s/e._length,e._length=s,e._offsetPT&&(e._offsetPT.s*=o,e._offsetPT.c*=o),e._dashPT?(e._dashPT.s*=o,e._dashPT.c*=o):e._dash*=o));n;)n.r(t,n.d),n=n._next;a=e._dash||t&&t!==1&&1e-4||0,s=e._length-a+.1,l=e._offset,a&&l&&a+Math.abs(l%e._length)>e._length-.05&&(l+=l<0?.005:-.005)&&(s+=.005),i.strokeDashoffset=a?l:l+.001,i.strokeDasharray=s<.1?"none":a?a+"px,"+(e._nowrap?999999:s)+"px":"0px, 999999px"}}else e.styles.revert()},getLength:Fc,getPosition:R_};U_()&&tr.registerPlugin(kf);var tb=0,F_=1,eb=2;var W0=1,nb=2,Ar=3,ps=0,zn=1,Rr=2,us=0,jo=1,xh=2,k_=3,B_=4,ib=5,Zs=100,rb=101,sb=102,ob=103,ab=104,lb=200,cb=201,hb=202,ub=203,bd=204,Md=205,fb=206,db=207,pb=208,mb=209,gb=210,_b=211,yb=212,xb=213,vb=214,wd=0,Sd=1,Td=2,na=3,Ed=4,Ad=5,Cd=6,Rd=7,X0=0,bb=1,Mb=2,fs=0,wb=1,Sb=2,Tb=3,Eb=4,Ab=5,Cb=6,Rb=7;var Y0=300,ia=301,ra=302,Pd=303,Id=304,qh=306,Dd=1e3,Ks=1001,Ld=1002,wi=1003,Pb=1004;var Bc=1005;var ir=1006,Bf=1007;var js=1008;var Dr=1009,q0=1010,$0=1011,ml=1012,Vp=1013,Qs=1014,rr=1015,Ml=1016,Hp=1017,Gp=1018,sa=1020,Z0=35902,J0=1021,K0=1022,Gi=1023,j0=1024,Q0=1025,Qo=1026,oa=1027,Wp=1028,Xp=1029,ty=1030,Yp=1031;var qp=1033,ph=33776,mh=33777,gh=33778,_h=33779,Nd=35840,Ud=35841,Od=35842,Fd=35843,kd=36196,Bd=37492,zd=37496,Vd=37808,Hd=37809,Gd=37810,Wd=37811,Xd=37812,Yd=37813,qd=37814,$d=37815,Zd=37816,Jd=37817,Kd=37818,jd=37819,Qd=37820,tp=37821,yh=36492,ep=36494,np=36495,ey=36283,ip=36284,rp=36285,sp=36286;var vh=2300,op=2301,zf=2302,z_=2400,V_=2401,H_=2402;var Ib=3200,Db=3201;var ny=0,Lb=1,cs="",li="srgb",ha="srgb-linear",$h="linear",Ue="srgb";var Do=7680;var G_=519,Nb=512,Ub=513,Ob=514,iy=515,Fb=516,kb=517,Bb=518,zb=519,ap=35044;var W_="300 es",Pr=2e3,bh=2001,ms=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let i=this._listeners[t];if(i!==void 0){let s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,t);t.target=null}}},On=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Vf=Math.PI/180,lp=180/Math.PI;function ds(){let r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(On[r&255]+On[r>>8&255]+On[r>>16&255]+On[r>>24&255]+"-"+On[t&255]+On[t>>8&255]+"-"+On[t>>16&15|64]+On[t>>24&255]+"-"+On[e&63|128]+On[e>>8&255]+"-"+On[e>>16&255]+On[e>>24&255]+On[n&255]+On[n>>8&255]+On[n>>16&255]+On[n>>24&255]).toLowerCase()}function kn(r,t,e){return Math.max(t,Math.min(e,r))}function Vb(r,t){return(r%t+t)%t}function Hf(r,t,e){return(1-e)*r+e*t}function nr(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Oe(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}var ge=class r{constructor(t=0,e=0){r.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(kn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*i+t.x,this.y=s*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},me=class r{constructor(t,e,n,i,s,o,a,l,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c)}set(t,e,n,i,s,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],_=i[0],m=i[3],p=i[6],w=i[1],M=i[4],v=i[7],P=i[2],A=i[5],E=i[8];return s[0]=o*_+a*w+l*P,s[3]=o*m+a*M+l*A,s[6]=o*p+a*v+l*E,s[1]=c*_+h*w+u*P,s[4]=c*m+h*M+u*A,s[7]=c*p+h*v+u*E,s[2]=d*_+f*w+g*P,s[5]=d*m+f*M+g*A,s[8]=d*p+f*v+g*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*s*h+n*a*l+i*s*c-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*s,f=c*s-o*l,g=e*u+n*d+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=u*_,t[1]=(i*c-h*n)*_,t[2]=(a*n-i*o)*_,t[3]=d*_,t[4]=(h*e-i*l)*_,t[5]=(i*s-a*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*s)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Gf.makeScale(t,e)),this}rotate(t){return this.premultiply(Gf.makeRotation(-t)),this}translate(t,e){return this.premultiply(Gf.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Gf=new me;function ry(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function Mh(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Hb(){let r=Mh("canvas");return r.style.display="block",r}var X_={};function fl(r){r in X_||(X_[r]=!0,console.warn(r))}function Gb(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function Wb(r){let t=r.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Xb(r){let t=r.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Re={enabled:!0,workingColorSpace:ha,spaces:{},convert:function(r,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Ue&&(r.r=Ir(r.r),r.g=Ir(r.g),r.b=Ir(r.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(r.applyMatrix3(this.spaces[t].toXYZ),r.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Ue&&(r.r=ta(r.r),r.g=ta(r.g),r.b=ta(r.b))),r},fromWorkingColorSpace:function(r,t){return this.convert(r,this.workingColorSpace,t)},toWorkingColorSpace:function(r,t){return this.convert(r,t,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===cs?$h:this.spaces[r].transfer},getLuminanceCoefficients:function(r,t=this.workingColorSpace){return r.fromArray(this.spaces[t].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,t,e){return r.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}};function Ir(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function ta(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var Y_=[.64,.33,.3,.6,.15,.06],q_=[.2126,.7152,.0722],$_=[.3127,.329],Z_=new me().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),J_=new me().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Re.define({[ha]:{primaries:Y_,whitePoint:$_,transfer:$h,toXYZ:Z_,fromXYZ:J_,luminanceCoefficients:q_,workingColorSpaceConfig:{unpackColorSpace:li},outputColorSpaceConfig:{drawingBufferColorSpace:li}},[li]:{primaries:Y_,whitePoint:$_,transfer:Ue,toXYZ:Z_,fromXYZ:J_,luminanceCoefficients:q_,outputColorSpaceConfig:{drawingBufferColorSpace:li}}});var Lo,cp=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Lo===void 0&&(Lo=Mh("canvas")),Lo.width=t.width,Lo.height=t.height;let n=Lo.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Lo}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Mh("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=Ir(s[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ir(e[n]/255)*255):e[n]=Ir(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Yb=0,wh=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Yb++}),this.uuid=ds(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(Wf(i[o].image)):s.push(Wf(i[o]))}else s=Wf(i);n.url=s}return e||(t.images[this.uuid]=n),n}};function Wf(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?cp.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var qb=0,hi=class r extends ms{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,n=Ks,i=Ks,s=ir,o=js,a=Gi,l=Dr,c=r.DEFAULT_ANISOTROPY,h=cs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qb++}),this.uuid=ds(),this.name="",this.source=new wh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ge(0,0),this.repeat=new ge(1,1),this.center=new ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new me,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Y0)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Dd:t.x=t.x-Math.floor(t.x);break;case Ks:t.x=t.x<0?0:1;break;case Ld:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Dd:t.y=t.y-Math.floor(t.y);break;case Ks:t.y=t.y<0?0:1;break;case Ld:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};hi.DEFAULT_IMAGE=null;hi.DEFAULT_MAPPING=Y0;hi.DEFAULT_ANISOTROPY=1;var Fe=class r{constructor(t=0,e=0,n=0,i=1){r.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,v=(f+1)/2,P=(p+1)/2,A=(h+d)/4,E=(u+_)/4,T=(g+m)/4;return M>v&&M>P?M<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(M),i=A/n,s=E/n):v>P?v<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(v),n=A/i,s=T/i):P<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(P),n=E/s,i=T/s),this.set(n,i,s,e),this}let w=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(u-_)/w,this.z=(d-h)/w,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},hp=class extends ms{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Fe(0,0,t,e),this.scissorTest=!1,this.viewport=new Fe(0,0,t,e);let i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ir,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new hi(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new wh(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Lr=class extends hp{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Sh=class extends hi{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=wi,this.minFilter=wi,this.wrapR=Ks,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var up=class extends hi{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=wi,this.minFilter=wi,this.wrapR=Ks,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var gs=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=s[o+0],f=s[o+1],g=s[o+2],_=s[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=_;return}if(u!==_||l!==d||c!==f||h!==g){let m=1-a,p=l*d+c*f+h*g+u*_,w=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){let P=Math.sqrt(M),A=Math.atan2(P,p*w);m=Math.sin(m*A)/P,a=Math.sin(a*A)/P}let v=a*w;if(l=l*m+d*v,c=c*m+f*v,h=h*m+g*v,u=u*m+_*v,m===1-a){let P=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=P,c*=P,h*=P,u*=P}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,s,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=s[o],d=s[o+1],f=s[o+2],g=s[o+3];return t[e]=a*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-a*f,t[e+2]=c*g+h*f+a*d-l*u,t[e+3]=h*g-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(s/2),d=l(n/2),f=l(i/2),g=l(s/2);switch(o){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(o-i)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(s+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(s-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(kn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-s*l,this._y=i*h+o*l+s*a-n*c,this._z=s*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,s=this._z,o=this._w,a=o*t._w+n*t._x+i*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class r{constructor(t=0,e=0,n=0){r.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(K_.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(K_.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-s*i),u=2*(s*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-s*u,this.z=i+l*u+s*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-s*a,this.y=s*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Xf.copy(this).projectOnVector(t),this.sub(Xf)}reflect(t){return this.sub(Xf.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(kn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Xf=new H,K_=new gs,Nr=class{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(zi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(zi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=zi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,zi):zi.fromBufferAttribute(s,o),zi.applyMatrix4(t.matrixWorld),this.expandByPoint(zi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),zc.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),zc.copy(n.boundingBox)),zc.applyMatrix4(t.matrixWorld),this.union(zc)}let i=t.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,zi),zi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(nl),Vc.subVectors(this.max,nl),No.subVectors(t.a,nl),Uo.subVectors(t.b,nl),Oo.subVectors(t.c,nl),is.subVectors(Uo,No),rs.subVectors(Oo,Uo),Hs.subVectors(No,Oo);let e=[0,-is.z,is.y,0,-rs.z,rs.y,0,-Hs.z,Hs.y,is.z,0,-is.x,rs.z,0,-rs.x,Hs.z,0,-Hs.x,-is.y,is.x,0,-rs.y,rs.x,0,-Hs.y,Hs.x,0];return!Yf(e,No,Uo,Oo,Vc)||(e=[1,0,0,0,1,0,0,0,1],!Yf(e,No,Uo,Oo,Vc))?!1:(Hc.crossVectors(is,rs),e=[Hc.x,Hc.y,Hc.z],Yf(e,No,Uo,Oo,Vc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,zi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(zi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Mr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Mr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Mr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Mr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Mr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Mr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Mr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Mr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Mr),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Mr=[new H,new H,new H,new H,new H,new H,new H,new H],zi=new H,zc=new Nr,No=new H,Uo=new H,Oo=new H,is=new H,rs=new H,Hs=new H,nl=new H,Vc=new H,Hc=new H,Gs=new H;function Yf(r,t,e,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){Gs.fromArray(r,s);let a=i.x*Math.abs(Gs.x)+i.y*Math.abs(Gs.y)+i.z*Math.abs(Gs.z),l=t.dot(Gs),c=e.dot(Gs),h=n.dot(Gs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var $b=new Nr,il=new H,qf=new H,_s=class{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):$b.setFromPoints(t).getCenter(n);let i=0;for(let s=0,o=t.length;s<o;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;il.subVectors(t,this.center);let e=il.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(il,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(qf.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(il.copy(t.center).add(qf)),this.expandByPoint(il.copy(t.center).sub(qf))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},wr=new H,$f=new H,Gc=new H,ss=new H,Zf=new H,Wc=new H,Jf=new H,Th=class{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,wr)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=wr.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(wr.copy(this.origin).addScaledVector(this.direction,e),wr.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){$f.copy(t).add(e).multiplyScalar(.5),Gc.copy(e).sub(t).normalize(),ss.copy(this.origin).sub($f);let s=t.distanceTo(e)*.5,o=-this.direction.dot(Gc),a=ss.dot(this.direction),l=-ss.dot(Gc),c=ss.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*l-a,d=o*a-l,g=s*h,u>=0)if(d>=-g)if(d<=g){let _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*s+a)),d=u>0?-s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(u=Math.max(0,-(o*s+a)),d=u>0?s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c);else d=o>0?-s:s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy($f).addScaledVector(Gc,d),f}intersectSphere(t,e){wr.subVectors(t.center,this.origin);let n=wr.dot(this.direction),i=wr.dot(wr)-n*n,s=t.radius*t.radius;if(i>s)return null;let o=Math.sqrt(s-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(s=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(s=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,wr)!==null}intersectTriangle(t,e,n,i,s){Zf.subVectors(e,t),Wc.subVectors(n,t),Jf.crossVectors(Zf,Wc);let o=this.direction.dot(Jf),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ss.subVectors(this.origin,t);let l=a*this.direction.dot(Wc.crossVectors(ss,Wc));if(l<0)return null;let c=a*this.direction.dot(Zf.cross(ss));if(c<0||l+c>o)return null;let h=-a*ss.dot(Jf);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ke=class r{constructor(t,e,n,i,s,o,a,l,c,h,u,d,f,g,_,m){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c,h,u,d,f,g,_,m)}set(t,e,n,i,s,o,a,l,c,h,u,d,f,g,_,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/Fo.setFromMatrixColumn(t,0).length(),s=1/Fo.setFromMatrixColumn(t,1).length(),o=1/Fo.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let d=o*h,f=o*u,g=a*h,_=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-_*c,e[9]=-a*l,e[2]=_-d*c,e[6]=g+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,g=c*h,_=c*u;e[0]=d+_*a,e[4]=g*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=_+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,g=c*h,_=c*u;e[0]=d-_*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=_-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,f=o*u,g=a*h,_=a*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+_,e[1]=l*u,e[5]=_*c+d,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=_-d*u,e[8]=g*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-_*u}else if(t.order==="XZY"){let d=o*l,f=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+_,e[5]=o*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Zb,t,Jb)}lookAt(t,e,n){let i=this.elements;return bi.subVectors(t,e),bi.lengthSq()===0&&(bi.z=1),bi.normalize(),os.crossVectors(n,bi),os.lengthSq()===0&&(Math.abs(n.z)===1?bi.x+=1e-4:bi.z+=1e-4,bi.normalize(),os.crossVectors(n,bi)),os.normalize(),Xc.crossVectors(bi,os),i[0]=os.x,i[4]=Xc.x,i[8]=bi.x,i[1]=os.y,i[5]=Xc.y,i[9]=bi.y,i[2]=os.z,i[6]=Xc.z,i[10]=bi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],w=n[3],M=n[7],v=n[11],P=n[15],A=i[0],E=i[4],T=i[8],b=i[12],y=i[1],R=i[5],N=i[9],G=i[13],X=i[2],K=i[6],z=i[10],Z=i[14],$=i[3],tt=i[7],L=i[11],bt=i[15];return s[0]=o*A+a*y+l*X+c*$,s[4]=o*E+a*R+l*K+c*tt,s[8]=o*T+a*N+l*z+c*L,s[12]=o*b+a*G+l*Z+c*bt,s[1]=h*A+u*y+d*X+f*$,s[5]=h*E+u*R+d*K+f*tt,s[9]=h*T+u*N+d*z+f*L,s[13]=h*b+u*G+d*Z+f*bt,s[2]=g*A+_*y+m*X+p*$,s[6]=g*E+_*R+m*K+p*tt,s[10]=g*T+_*N+m*z+p*L,s[14]=g*b+_*G+m*Z+p*bt,s[3]=w*A+M*y+v*X+P*$,s[7]=w*E+M*R+v*K+P*tt,s[11]=w*T+M*N+v*z+P*L,s[15]=w*b+M*G+v*Z+P*bt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+s*l*u-i*c*u-s*a*d+n*c*d+i*a*f-n*l*f)+_*(+e*l*f-e*c*d+s*o*d-i*o*f+i*c*h-s*l*h)+m*(+e*c*u-e*a*f-s*o*u+n*o*f+s*a*h-n*c*h)+p*(-i*a*h-e*l*u+e*a*d+i*o*u-n*o*d+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],_=t[13],m=t[14],p=t[15],w=u*m*c-_*d*c+_*l*f-a*m*f-u*l*p+a*d*p,M=g*d*c-h*m*c-g*l*f+o*m*f+h*l*p-o*d*p,v=h*_*c-g*u*c+g*a*f-o*_*f-h*a*p+o*u*p,P=g*u*l-h*_*l-g*a*d+o*_*d+h*a*m-o*u*m,A=e*w+n*M+i*v+s*P;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/A;return t[0]=w*E,t[1]=(_*d*s-u*m*s-_*i*f+n*m*f+u*i*p-n*d*p)*E,t[2]=(a*m*s-_*l*s+_*i*c-n*m*c-a*i*p+n*l*p)*E,t[3]=(u*l*s-a*d*s-u*i*c+n*d*c+a*i*f-n*l*f)*E,t[4]=M*E,t[5]=(h*m*s-g*d*s+g*i*f-e*m*f-h*i*p+e*d*p)*E,t[6]=(g*l*s-o*m*s-g*i*c+e*m*c+o*i*p-e*l*p)*E,t[7]=(o*d*s-h*l*s+h*i*c-e*d*c-o*i*f+e*l*f)*E,t[8]=v*E,t[9]=(g*u*s-h*_*s-g*n*f+e*_*f+h*n*p-e*u*p)*E,t[10]=(o*_*s-g*a*s+g*n*c-e*_*c-o*n*p+e*a*p)*E,t[11]=(h*a*s-o*u*s-h*n*c+e*u*c+o*n*f-e*a*f)*E,t[12]=P*E,t[13]=(h*_*i-g*u*i+g*n*d-e*_*d-h*n*m+e*u*m)*E,t[14]=(g*a*i-o*_*i-g*n*l+e*_*l+o*n*m-e*a*m)*E,t[15]=(o*u*i-h*a*i+h*n*l-e*u*l-o*n*d+e*a*d)*E,this}scale(t){let e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,o=t.x,a=t.y,l=t.z,c=s*o,h=s*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,o){return this.set(1,n,s,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,h=o+o,u=a+a,d=s*c,f=s*h,g=s*u,_=o*h,m=o*u,p=a*u,w=l*c,M=l*h,v=l*u,P=n.x,A=n.y,E=n.z;return i[0]=(1-(_+p))*P,i[1]=(f+v)*P,i[2]=(g-M)*P,i[3]=0,i[4]=(f-v)*A,i[5]=(1-(d+p))*A,i[6]=(m+w)*A,i[7]=0,i[8]=(g+M)*E,i[9]=(m-w)*E,i[10]=(1-(d+_))*E,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,s=Fo.set(i[0],i[1],i[2]).length(),o=Fo.set(i[4],i[5],i[6]).length(),a=Fo.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],Vi.copy(this);let c=1/s,h=1/o,u=1/a;return Vi.elements[0]*=c,Vi.elements[1]*=c,Vi.elements[2]*=c,Vi.elements[4]*=h,Vi.elements[5]*=h,Vi.elements[6]*=h,Vi.elements[8]*=u,Vi.elements[9]*=u,Vi.elements[10]*=u,e.setFromRotationMatrix(Vi),n.x=s,n.y=o,n.z=a,this}makePerspective(t,e,n,i,s,o,a=Pr){let l=this.elements,c=2*s/(e-t),h=2*s/(n-i),u=(e+t)/(e-t),d=(n+i)/(n-i),f,g;if(a===Pr)f=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===bh)f=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,s,o,a=Pr){let l=this.elements,c=1/(e-t),h=1/(n-i),u=1/(o-s),d=(e+t)*c,f=(n+i)*h,g,_;if(a===Pr)g=(o+s)*u,_=-2*u;else if(a===bh)g=s*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Fo=new H,Vi=new ke,Zb=new H(0,0,0),Jb=new H(1,1,1),os=new H,Xc=new H,bi=new H,j_=new ke,Q_=new gs,sr=class r{constructor(t=0,e=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(kn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-kn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(kn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-kn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(kn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-kn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return j_.makeRotationFromQuaternion(t),this.setFromRotationMatrix(j_,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Q_.setFromEuler(this),this.setFromQuaternion(Q_,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};sr.DEFAULT_ORDER="XYZ";var Eh=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Kb=0,t0=new H,ko=new gs,Sr=new ke,Yc=new H,rl=new H,jb=new H,Qb=new gs,e0=new H(1,0,0),n0=new H(0,1,0),i0=new H(0,0,1),r0={type:"added"},tM={type:"removed"},Bo={type:"childadded",child:null},Kf={type:"childremoved",child:null},mn=class r extends ms{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Kb++}),this.uuid=ds(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new H,e=new sr,n=new gs,i=new H(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ke},normalMatrix:{value:new me}}),this.matrix=new ke,this.matrixWorld=new ke,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Eh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ko.setFromAxisAngle(t,e),this.quaternion.multiply(ko),this}rotateOnWorldAxis(t,e){return ko.setFromAxisAngle(t,e),this.quaternion.premultiply(ko),this}rotateX(t){return this.rotateOnAxis(e0,t)}rotateY(t){return this.rotateOnAxis(n0,t)}rotateZ(t){return this.rotateOnAxis(i0,t)}translateOnAxis(t,e){return t0.copy(t).applyQuaternion(this.quaternion),this.position.add(t0.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(e0,t)}translateY(t){return this.translateOnAxis(n0,t)}translateZ(t){return this.translateOnAxis(i0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Sr.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Yc.copy(t):Yc.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),rl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Sr.lookAt(rl,Yc,this.up):Sr.lookAt(Yc,rl,this.up),this.quaternion.setFromRotationMatrix(Sr),i&&(Sr.extractRotation(i.matrixWorld),ko.setFromRotationMatrix(Sr),this.quaternion.premultiply(ko.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(r0),Bo.child=t,this.dispatchEvent(Bo),Bo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(tM),Kf.child=t,this.dispatchEvent(Kf),Kf.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Sr.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Sr.multiply(t.parent.matrixWorld)),t.applyMatrix4(Sr),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(r0),Bo.child=t,this.dispatchEvent(Bo),Bo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rl,t,jb),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rl,Qb,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(s(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};mn.DEFAULT_UP=new H(0,1,0);mn.DEFAULT_MATRIX_AUTO_UPDATE=!0;mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Hi=new H,Tr=new H,jf=new H,Er=new H,zo=new H,Vo=new H,s0=new H,Qf=new H,td=new H,ed=new H,nd=new Fe,id=new Fe,rd=new Fe,hs=class r{constructor(t=new H,e=new H,n=new H){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Hi.subVectors(t,e),i.cross(Hi);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){Hi.subVectors(i,e),Tr.subVectors(n,e),jf.subVectors(t,e);let o=Hi.dot(Hi),a=Hi.dot(Tr),l=Hi.dot(jf),c=Tr.dot(Tr),h=Tr.dot(jf),u=o*c-a*a;if(u===0)return s.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,g=(o*h-a*l)*d;return s.set(1-f-g,g,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Er)===null?!1:Er.x>=0&&Er.y>=0&&Er.x+Er.y<=1}static getInterpolation(t,e,n,i,s,o,a,l){return this.getBarycoord(t,e,n,i,Er)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Er.x),l.addScaledVector(o,Er.y),l.addScaledVector(a,Er.z),l)}static getInterpolatedAttribute(t,e,n,i,s,o){return nd.setScalar(0),id.setScalar(0),rd.setScalar(0),nd.fromBufferAttribute(t,e),id.fromBufferAttribute(t,n),rd.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(nd,s.x),o.addScaledVector(id,s.y),o.addScaledVector(rd,s.z),o}static isFrontFacing(t,e,n,i){return Hi.subVectors(n,e),Tr.subVectors(t,e),Hi.cross(Tr).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Hi.subVectors(this.c,this.b),Tr.subVectors(this.a,this.b),Hi.cross(Tr).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return r.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,o,a;zo.subVectors(i,n),Vo.subVectors(s,n),Qf.subVectors(t,n);let l=zo.dot(Qf),c=Vo.dot(Qf);if(l<=0&&c<=0)return e.copy(n);td.subVectors(t,i);let h=zo.dot(td),u=Vo.dot(td);if(h>=0&&u<=h)return e.copy(i);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(zo,o);ed.subVectors(t,s);let f=zo.dot(ed),g=Vo.dot(ed);if(g>=0&&f<=g)return e.copy(s);let _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Vo,a);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return s0.subVectors(s,i),a=(u-h)/(u-h+(f-g)),e.copy(i).addScaledVector(s0,a);let p=1/(m+_+d);return o=_*p,a=d*p,e.copy(n).addScaledVector(zo,o).addScaledVector(Vo,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},sy={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},as={h:0,s:0,l:0},qc={h:0,s:0,l:0};function sd(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}var jt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=li){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Re.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=Re.workingColorSpace){return this.r=t,this.g=e,this.b=n,Re.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=Re.workingColorSpace){if(t=Vb(t,1),e=kn(e,0,1),n=kn(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=sd(o,s,t+1/3),this.g=sd(o,s,t),this.b=sd(o,s,t-1/3)}return Re.toWorkingColorSpace(this,i),this}setStyle(t,e=li){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=li){let n=sy[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ir(t.r),this.g=Ir(t.g),this.b=Ir(t.b),this}copyLinearToSRGB(t){return this.r=ta(t.r),this.g=ta(t.g),this.b=ta(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=li){return Re.fromWorkingColorSpace(Fn.copy(this),t),Math.round(kn(Fn.r*255,0,255))*65536+Math.round(kn(Fn.g*255,0,255))*256+Math.round(kn(Fn.b*255,0,255))}getHexString(t=li){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Re.workingColorSpace){Re.fromWorkingColorSpace(Fn.copy(this),e);let n=Fn.r,i=Fn.g,s=Fn.b,o=Math.max(n,i,s),a=Math.min(n,i,s),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-s)/u+(i<s?6:0);break;case i:l=(s-n)/u+2;break;case s:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Re.workingColorSpace){return Re.fromWorkingColorSpace(Fn.copy(this),e),t.r=Fn.r,t.g=Fn.g,t.b=Fn.b,t}getStyle(t=li){Re.fromWorkingColorSpace(Fn.copy(this),t);let e=Fn.r,n=Fn.g,i=Fn.b;return t!==li?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(as),this.setHSL(as.h+t,as.s+e,as.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(as),t.getHSL(qc);let n=Hf(as.h,qc.h,e),i=Hf(as.s,qc.s,e),s=Hf(as.l,qc.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Fn=new jt;jt.NAMES=sy;var eM=0,Ur=class extends ms{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:eM++}),this.uuid=ds(),this.name="",this.blending=jo,this.side=ps,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bd,this.blendDst=Md,this.blendEquation=Zs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new jt(0,0,0),this.blendAlpha=0,this.depthFunc=na,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=G_,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Do,this.stencilZFail=Do,this.stencilZPass=Do,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==jo&&(n.blending=this.blending),this.side!==ps&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==bd&&(n.blendSrc=this.blendSrc),this.blendDst!==Md&&(n.blendDst=this.blendDst),this.blendEquation!==Zs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==na&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==G_&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Do&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Do&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Do&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(e){let s=i(t.textures),o=i(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Or=class extends Ur{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sr,this.combine=X0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var hn=new H,$c=new ge,ci=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ap,this.updateRanges=[],this.gpuType=rr,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)$c.fromBufferAttribute(this,e),$c.applyMatrix3(t),this.setXY(e,$c.x,$c.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.applyMatrix3(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.applyMatrix4(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.applyNormalMatrix(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.transformDirection(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=nr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Oe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=nr(e,this.array)),e}setX(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=nr(e,this.array)),e}setY(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=nr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=nr(e,this.array)),e}setW(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Oe(e,this.array),n=Oe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Oe(e,this.array),n=Oe(n,this.array),i=Oe(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=Oe(e,this.array),n=Oe(n,this.array),i=Oe(i,this.array),s=Oe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ap&&(t.usage=this.usage),t}};var Ah=class extends ci{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ch=class extends ci{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Qe=class extends ci{constructor(t,e,n){super(new Float32Array(t),e,n)}},nM=0,Pi=new ke,od=new mn,Ho=new H,Mi=new Nr,sl=new Nr,vn=new H,Vn=class r extends ms{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:nM++}),this.uuid=ds(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ry(t)?Ch:Ah)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new me().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Pi.makeRotationFromQuaternion(t),this.applyMatrix4(Pi),this}rotateX(t){return Pi.makeRotationX(t),this.applyMatrix4(Pi),this}rotateY(t){return Pi.makeRotationY(t),this.applyMatrix4(Pi),this}rotateZ(t){return Pi.makeRotationZ(t),this.applyMatrix4(Pi),this}translate(t,e,n){return Pi.makeTranslation(t,e,n),this.applyMatrix4(Pi),this}scale(t,e,n){return Pi.makeScale(t,e,n),this.applyMatrix4(Pi),this}lookAt(t){return od.lookAt(t),od.updateMatrix(),this.applyMatrix4(od.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ho).negate(),this.translate(Ho.x,Ho.y,Ho.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Qe(n,3))}else{for(let n=0,i=e.count;n<i;n++){let s=t[n];e.setXYZ(n,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Nr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];Mi.setFromBufferAttribute(s),this.morphTargetsRelative?(vn.addVectors(this.boundingBox.min,Mi.min),this.boundingBox.expandByPoint(vn),vn.addVectors(this.boundingBox.max,Mi.max),this.boundingBox.expandByPoint(vn)):(this.boundingBox.expandByPoint(Mi.min),this.boundingBox.expandByPoint(Mi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _s);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let n=this.boundingSphere.center;if(Mi.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];sl.setFromBufferAttribute(a),this.morphTargetsRelative?(vn.addVectors(Mi.min,sl.min),Mi.expandByPoint(vn),vn.addVectors(Mi.max,sl.max),Mi.expandByPoint(vn)):(Mi.expandByPoint(sl.min),Mi.expandByPoint(sl.max))}Mi.getCenter(n);let i=0;for(let s=0,o=t.count;s<o;s++)vn.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(vn));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)vn.fromBufferAttribute(a,c),l&&(Ho.fromBufferAttribute(t,c),vn.add(Ho)),i=Math.max(i,n.distanceToSquared(vn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ci(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let T=0;T<n.count;T++)a[T]=new H,l[T]=new H;let c=new H,h=new H,u=new H,d=new ge,f=new ge,g=new ge,_=new H,m=new H;function p(T,b,y){c.fromBufferAttribute(n,T),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,y),d.fromBufferAttribute(s,T),f.fromBufferAttribute(s,b),g.fromBufferAttribute(s,y),h.sub(c),u.sub(c),f.sub(d),g.sub(d);let R=1/(f.x*g.y-g.x*f.y);isFinite(R)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(R),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(R),a[T].add(_),a[b].add(_),a[y].add(_),l[T].add(m),l[b].add(m),l[y].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let T=0,b=w.length;T<b;++T){let y=w[T],R=y.start,N=y.count;for(let G=R,X=R+N;G<X;G+=3)p(t.getX(G+0),t.getX(G+1),t.getX(G+2))}let M=new H,v=new H,P=new H,A=new H;function E(T){P.fromBufferAttribute(i,T),A.copy(P);let b=a[T];M.copy(b),M.sub(P.multiplyScalar(P.dot(b))).normalize(),v.crossVectors(A,b);let R=v.dot(l[T])<0?-1:1;o.setXYZW(T,M.x,M.y,M.z,R)}for(let T=0,b=w.length;T<b;++T){let y=w[T],R=y.start,N=y.count;for(let G=R,X=R+N;G<X;G+=3)E(t.getX(G+0)),E(t.getX(G+1)),E(t.getX(G+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ci(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new H,s=new H,o=new H,a=new H,l=new H,c=new H,h=new H,u=new H;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);i.fromBufferAttribute(e,g),s.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)vn.fromBufferAttribute(t,e),vn.normalize(),t.setXYZ(e,vn.x,vn.y,vn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new ci(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=t(l,n);e.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let s=t.morphAttributes;for(let c in s){let h=[],u=s[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},o0=new ke,Ws=new Th,Zc=new _s,a0=new H,Jc=new H,Kc=new H,jc=new H,ad=new H,Qc=new H,l0=new H,th=new H,Ge=class extends mn{constructor(t=new Vn,e=new Or){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(s&&a){Qc.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=a[l],u=s[l];h!==0&&(ad.fromBufferAttribute(u,t),o?Qc.addScaledVector(ad,h):Qc.addScaledVector(ad.sub(e),h))}e.add(Qc)}return e}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Zc.copy(n.boundingSphere),Zc.applyMatrix4(s),Ws.copy(t.ray).recast(t.near),!(Zc.containsPoint(Ws.origin)===!1&&(Ws.intersectSphere(Zc,a0)===null||Ws.origin.distanceToSquared(a0)>(t.far-t.near)**2))&&(o0.copy(s).invert(),Ws.copy(t.ray).applyMatrix4(o0),!(n.boundingBox!==null&&Ws.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ws)))}_computeIntersections(t,e,n){let i,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let m=d[g],p=o[m.materialIndex],w=Math.max(m.start,f.start),M=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let v=w,P=M;v<P;v+=3){let A=a.getX(v),E=a.getX(v+1),T=a.getX(v+2);i=eh(this,p,t,n,c,h,u,A,E,T),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let w=a.getX(m),M=a.getX(m+1),v=a.getX(m+2);i=eh(this,o,t,n,c,h,u,w,M,v),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let m=d[g],p=o[m.materialIndex],w=Math.max(m.start,f.start),M=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let v=w,P=M;v<P;v+=3){let A=v,E=v+1,T=v+2;i=eh(this,p,t,n,c,h,u,A,E,T),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let w=m,M=m+1,v=m+2;i=eh(this,o,t,n,c,h,u,w,M,v),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function iM(r,t,e,n,i,s,o,a){let l;if(t.side===zn?l=n.intersectTriangle(o,s,i,!0,a):l=n.intersectTriangle(i,s,o,t.side===ps,a),l===null)return null;th.copy(a),th.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(th);return c<e.near||c>e.far?null:{distance:c,point:th.clone(),object:r}}function eh(r,t,e,n,i,s,o,a,l,c){r.getVertexPosition(a,Jc),r.getVertexPosition(l,Kc),r.getVertexPosition(c,jc);let h=iM(r,t,e,n,Jc,Kc,jc,l0);if(h){let u=new H;hs.getBarycoord(l0,Jc,Kc,jc,u),i&&(h.uv=hs.getInterpolatedAttribute(i,a,l,c,u,new ge)),s&&(h.uv1=hs.getInterpolatedAttribute(s,a,l,c,u,new ge)),o&&(h.normal=hs.getInterpolatedAttribute(o,a,l,c,u,new H),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new H,materialIndex:0};hs.getNormal(Jc,Kc,jc,d.normal),h.face=d,h.barycoord=u}return h}var An=class r extends Vn{constructor(t=1,e=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};let a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,e,t,o,s,0),g("z","y","x",1,-1,n,e,-t,o,s,1),g("x","z","y",1,1,t,n,e,i,o,2),g("x","z","y",1,-1,t,n,-e,i,o,3),g("x","y","z",1,-1,t,e,n,i,s,4),g("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new Qe(c,3)),this.setAttribute("normal",new Qe(h,3)),this.setAttribute("uv",new Qe(u,2));function g(_,m,p,w,M,v,P,A,E,T,b){let y=v/E,R=P/T,N=v/2,G=P/2,X=A/2,K=E+1,z=T+1,Z=0,$=0,tt=new H;for(let L=0;L<z;L++){let bt=L*R-G;for(let kt=0;kt<K;kt++){let Kt=kt*y-N;tt[_]=Kt*w,tt[m]=bt*M,tt[p]=X,c.push(tt.x,tt.y,tt.z),tt[_]=0,tt[m]=0,tt[p]=A>0?1:-1,h.push(tt.x,tt.y,tt.z),u.push(kt/E),u.push(1-L/T),Z+=1}}for(let L=0;L<T;L++)for(let bt=0;bt<E;bt++){let kt=d+bt+K*L,Kt=d+bt+K*(L+1),j=d+(bt+1)+K*(L+1),at=d+(bt+1)+K*L;l.push(kt,Kt,at),l.push(Kt,j,at),$+=6}a.addGroup(f,$,b),f+=$,d+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function aa(r){let t={};for(let e in r){t[e]={};for(let n in r[e]){let i=r[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Qn(r){let t={};for(let e=0;e<r.length;e++){let n=aa(r[e]);for(let i in n)t[i]=n[i]}return t}function rM(r){let t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function oy(r){let t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Re.workingColorSpace}var sM={clone:aa,merge:Qn},oM=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,aM=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ii=class extends Ur{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=oM,this.fragmentShader=aM,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=aa(t.uniforms),this.uniformsGroups=rM(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Rh=class extends mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ke,this.projectionMatrix=new ke,this.projectionMatrixInverse=new ke,this.coordinateSystem=Pr}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ls=new H,c0=new ge,h0=new ge,Bn=class extends Rh{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=lp*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Vf*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return lp*2*Math.atan(Math.tan(Vf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ls.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ls.x,ls.y).multiplyScalar(-t/ls.z),ls.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ls.x,ls.y).multiplyScalar(-t/ls.z)}getViewSize(t,e){return this.getViewBounds(t,c0,h0),e.subVectors(h0,c0)}setViewOffset(t,e,n,i,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Vf*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Go=-90,Wo=1,fp=class extends mn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Bn(Go,Wo,t,e);i.layers=this.layers,this.add(i);let s=new Bn(Go,Wo,t,e);s.layers=this.layers,this.add(s);let o=new Bn(Go,Wo,t,e);o.layers=this.layers,this.add(o);let a=new Bn(Go,Wo,t,e);a.layers=this.layers,this.add(a);let l=new Bn(Go,Wo,t,e);l.layers=this.layers,this.add(l);let c=new Bn(Go,Wo,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,s,o,a,l]=e;for(let c of e)this.remove(c);if(t===Pr)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===bh)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ph=class extends hi{constructor(t,e,n,i,s,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:ia,super(t,e,n,i,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},dp=class extends Lr{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Ph(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ir}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new An(5,5,5),s=new Ii({name:"CubemapFromEquirect",uniforms:aa(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:zn,blending:us});s.uniforms.tEquirect.value=e;let o=new Ge(i,s),a=e.minFilter;return e.minFilter===js&&(e.minFilter=ir),new fp(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(s)}},ld=new H,lM=new H,cM=new me,Cr=class{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=ld.subVectors(n,e).cross(lM.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(ld),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||cM.getNormalMatrix(t),i=this.coplanarPoint(ld).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Xs=new _s,nh=new H,gl=class{constructor(t=new Cr,e=new Cr,n=new Cr,i=new Cr,s=new Cr,o=new Cr){this.planes=[t,e,n,i,s,o]}set(t,e,n,i,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Pr){let n=this.planes,i=t.elements,s=i[0],o=i[1],a=i[2],l=i[3],c=i[4],h=i[5],u=i[6],d=i[7],f=i[8],g=i[9],_=i[10],m=i[11],p=i[12],w=i[13],M=i[14],v=i[15];if(n[0].setComponents(l-s,d-c,m-f,v-p).normalize(),n[1].setComponents(l+s,d+c,m+f,v+p).normalize(),n[2].setComponents(l+o,d+h,m+g,v+w).normalize(),n[3].setComponents(l-o,d-h,m-g,v-w).normalize(),n[4].setComponents(l-a,d-u,m-_,v-M).normalize(),e===Pr)n[5].setComponents(l+a,d+u,m+_,v+M).normalize();else if(e===bh)n[5].setComponents(a,u,_,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Xs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Xs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Xs)}intersectsSprite(t){return Xs.center.set(0,0,0),Xs.radius=.7071067811865476,Xs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Xs)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(nh.x=i.normal.x>0?t.max.x:t.min.x,nh.y=i.normal.y>0?t.max.y:t.min.y,nh.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(nh)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function ay(){let r=null,t=!1,e=null,n=null;function i(s,o){e(s,o),n=r.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function hM(r){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=r.createBuffer();r.bindBuffer(l,d),r.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=r.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=r.HALF_FLOAT:f=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=r.SHORT;else if(c instanceof Uint32Array)f=r.UNSIGNED_INT;else if(c instanceof Int32Array)f=r.INT;else if(c instanceof Int8Array)f=r.BYTE;else if(c instanceof Uint8Array)f=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(r.bindBuffer(c,a),u.length===0)r.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],_=u[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let _=u[f];r.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(r.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:s,update:o}}var Ih=class r extends Vn{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let s=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=t/a,d=e/l,f=[],g=[],_=[],m=[];for(let p=0;p<h;p++){let w=p*d-o;for(let M=0;M<c;M++){let v=M*u-s;g.push(v,-w,0),_.push(0,0,1),m.push(M/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let w=0;w<a;w++){let M=w+c*p,v=w+c*(p+1),P=w+1+c*(p+1),A=w+1+c*p;f.push(M,v,A),f.push(v,P,A)}this.setIndex(f),this.setAttribute("position",new Qe(g,3)),this.setAttribute("normal",new Qe(_,3)),this.setAttribute("uv",new Qe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.widthSegments,t.heightSegments)}},uM=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,fM=`#ifdef USE_ALPHAHASH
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
#endif`,dM=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,pM=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,mM=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_M=`#ifdef USE_AOMAP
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
#endif`,yM=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,xM=`#ifdef USE_BATCHING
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
#endif`,vM=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,bM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,MM=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wM=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,SM=`#ifdef USE_IRIDESCENCE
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
#endif`,TM=`#ifdef USE_BUMPMAP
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
#endif`,EM=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,AM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,CM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,RM=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,PM=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,IM=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,DM=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,LM=`#if defined( USE_COLOR_ALPHA )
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
#endif`,NM=`#define PI 3.141592653589793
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
} // validated`,UM=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,OM=`vec3 transformedNormal = objectNormal;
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
#endif`,FM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,kM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,BM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,VM="gl_FragColor = linearToOutputTexel( gl_FragColor );",HM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,GM=`#ifdef USE_ENVMAP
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
#endif`,WM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,XM=`#ifdef USE_ENVMAP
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
#endif`,YM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,qM=`#ifdef USE_ENVMAP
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
#endif`,$M=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ZM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,JM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,KM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,jM=`#ifdef USE_GRADIENTMAP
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
}`,QM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,t1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,e1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,n1=`uniform bool receiveShadow;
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
#endif`,i1=`#ifdef USE_ENVMAP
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
#endif`,r1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,s1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,o1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,a1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,l1=`PhysicalMaterial material;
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
#endif`,c1=`struct PhysicalMaterial {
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
}`,h1=`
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
#endif`,u1=`#if defined( RE_IndirectDiffuse )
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
#endif`,f1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,d1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,p1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,m1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,g1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,y1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,x1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,v1=`#if defined( USE_POINTS_UV )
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
#endif`,b1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,M1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,w1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,S1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,T1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,E1=`#ifdef USE_MORPHTARGETS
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
#endif`,A1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,C1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,R1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,P1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,I1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,D1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,L1=`#ifdef USE_NORMALMAP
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
#endif`,N1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,U1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,O1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,F1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,k1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,B1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,z1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,V1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,H1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,G1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,W1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,X1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Y1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,q1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Z1=`float getShadowMask() {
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
}`,J1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,K1=`#ifdef USE_SKINNING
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
#endif`,j1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Q1=`#ifdef USE_SKINNING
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
#endif`,tw=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ew=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,nw=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,iw=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,rw=`#ifdef USE_TRANSMISSION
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
#endif`,sw=`#ifdef USE_TRANSMISSION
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
#endif`,ow=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,aw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cw=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,hw=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,uw=`uniform sampler2D t2D;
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
}`,fw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dw=`#ifdef ENVMAP_TYPE_CUBE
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
}`,pw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mw=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gw=`#include <common>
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
}`,_w=`#if DEPTH_PACKING == 3200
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
}`,yw=`#define DISTANCE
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
}`,xw=`#define DISTANCE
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
}`,vw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,bw=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mw=`uniform float scale;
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
}`,ww=`uniform vec3 diffuse;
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
}`,Sw=`#include <common>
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
}`,Tw=`uniform vec3 diffuse;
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
}`,Ew=`#define LAMBERT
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
}`,Aw=`#define LAMBERT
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
}`,Cw=`#define MATCAP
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
}`,Rw=`#define MATCAP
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
}`,Pw=`#define NORMAL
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
}`,Iw=`#define NORMAL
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
}`,Dw=`#define PHONG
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
}`,Lw=`#define PHONG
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
}`,Nw=`#define STANDARD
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
}`,Uw=`#define STANDARD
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
}`,Ow=`#define TOON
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
}`,Fw=`#define TOON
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
}`,kw=`uniform float size;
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
}`,Bw=`uniform vec3 diffuse;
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
}`,zw=`#include <common>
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
}`,Vw=`uniform vec3 color;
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
}`,Hw=`uniform float rotation;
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
}`,Gw=`uniform vec3 diffuse;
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
}`,ye={alphahash_fragment:uM,alphahash_pars_fragment:fM,alphamap_fragment:dM,alphamap_pars_fragment:pM,alphatest_fragment:mM,alphatest_pars_fragment:gM,aomap_fragment:_M,aomap_pars_fragment:yM,batching_pars_vertex:xM,batching_vertex:vM,begin_vertex:bM,beginnormal_vertex:MM,bsdfs:wM,iridescence_fragment:SM,bumpmap_pars_fragment:TM,clipping_planes_fragment:EM,clipping_planes_pars_fragment:AM,clipping_planes_pars_vertex:CM,clipping_planes_vertex:RM,color_fragment:PM,color_pars_fragment:IM,color_pars_vertex:DM,color_vertex:LM,common:NM,cube_uv_reflection_fragment:UM,defaultnormal_vertex:OM,displacementmap_pars_vertex:FM,displacementmap_vertex:kM,emissivemap_fragment:BM,emissivemap_pars_fragment:zM,colorspace_fragment:VM,colorspace_pars_fragment:HM,envmap_fragment:GM,envmap_common_pars_fragment:WM,envmap_pars_fragment:XM,envmap_pars_vertex:YM,envmap_physical_pars_fragment:i1,envmap_vertex:qM,fog_vertex:$M,fog_pars_vertex:ZM,fog_fragment:JM,fog_pars_fragment:KM,gradientmap_pars_fragment:jM,lightmap_pars_fragment:QM,lights_lambert_fragment:t1,lights_lambert_pars_fragment:e1,lights_pars_begin:n1,lights_toon_fragment:r1,lights_toon_pars_fragment:s1,lights_phong_fragment:o1,lights_phong_pars_fragment:a1,lights_physical_fragment:l1,lights_physical_pars_fragment:c1,lights_fragment_begin:h1,lights_fragment_maps:u1,lights_fragment_end:f1,logdepthbuf_fragment:d1,logdepthbuf_pars_fragment:p1,logdepthbuf_pars_vertex:m1,logdepthbuf_vertex:g1,map_fragment:_1,map_pars_fragment:y1,map_particle_fragment:x1,map_particle_pars_fragment:v1,metalnessmap_fragment:b1,metalnessmap_pars_fragment:M1,morphinstance_vertex:w1,morphcolor_vertex:S1,morphnormal_vertex:T1,morphtarget_pars_vertex:E1,morphtarget_vertex:A1,normal_fragment_begin:C1,normal_fragment_maps:R1,normal_pars_fragment:P1,normal_pars_vertex:I1,normal_vertex:D1,normalmap_pars_fragment:L1,clearcoat_normal_fragment_begin:N1,clearcoat_normal_fragment_maps:U1,clearcoat_pars_fragment:O1,iridescence_pars_fragment:F1,opaque_fragment:k1,packing:B1,premultiplied_alpha_fragment:z1,project_vertex:V1,dithering_fragment:H1,dithering_pars_fragment:G1,roughnessmap_fragment:W1,roughnessmap_pars_fragment:X1,shadowmap_pars_fragment:Y1,shadowmap_pars_vertex:q1,shadowmap_vertex:$1,shadowmask_pars_fragment:Z1,skinbase_vertex:J1,skinning_pars_vertex:K1,skinning_vertex:j1,skinnormal_vertex:Q1,specularmap_fragment:tw,specularmap_pars_fragment:ew,tonemapping_fragment:nw,tonemapping_pars_fragment:iw,transmission_fragment:rw,transmission_pars_fragment:sw,uv_pars_fragment:ow,uv_pars_vertex:aw,uv_vertex:lw,worldpos_vertex:cw,background_vert:hw,background_frag:uw,backgroundCube_vert:fw,backgroundCube_frag:dw,cube_vert:pw,cube_frag:mw,depth_vert:gw,depth_frag:_w,distanceRGBA_vert:yw,distanceRGBA_frag:xw,equirect_vert:vw,equirect_frag:bw,linedashed_vert:Mw,linedashed_frag:ww,meshbasic_vert:Sw,meshbasic_frag:Tw,meshlambert_vert:Ew,meshlambert_frag:Aw,meshmatcap_vert:Cw,meshmatcap_frag:Rw,meshnormal_vert:Pw,meshnormal_frag:Iw,meshphong_vert:Dw,meshphong_frag:Lw,meshphysical_vert:Nw,meshphysical_frag:Uw,meshtoon_vert:Ow,meshtoon_frag:Fw,points_vert:kw,points_frag:Bw,shadow_vert:zw,shadow_frag:Vw,sprite_vert:Hw,sprite_frag:Gw},Nt={common:{diffuse:{value:new jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new me},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new me}},envmap:{envMap:{value:null},envMapRotation:{value:new me},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new me}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new me}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new me},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new me},normalScale:{value:new ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new me},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new me}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new me}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new me}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new jt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0},uvTransform:{value:new me}},sprite:{diffuse:{value:new jt(16777215)},opacity:{value:1},center:{value:new ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new me},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0}}},er={basic:{uniforms:Qn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.fog]),vertexShader:ye.meshbasic_vert,fragmentShader:ye.meshbasic_frag},lambert:{uniforms:Qn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new jt(0)}}]),vertexShader:ye.meshlambert_vert,fragmentShader:ye.meshlambert_frag},phong:{uniforms:Qn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new jt(0)},specular:{value:new jt(1118481)},shininess:{value:30}}]),vertexShader:ye.meshphong_vert,fragmentShader:ye.meshphong_frag},standard:{uniforms:Qn([Nt.common,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.roughnessmap,Nt.metalnessmap,Nt.fog,Nt.lights,{emissive:{value:new jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ye.meshphysical_vert,fragmentShader:ye.meshphysical_frag},toon:{uniforms:Qn([Nt.common,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.gradientmap,Nt.fog,Nt.lights,{emissive:{value:new jt(0)}}]),vertexShader:ye.meshtoon_vert,fragmentShader:ye.meshtoon_frag},matcap:{uniforms:Qn([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,{matcap:{value:null}}]),vertexShader:ye.meshmatcap_vert,fragmentShader:ye.meshmatcap_frag},points:{uniforms:Qn([Nt.points,Nt.fog]),vertexShader:ye.points_vert,fragmentShader:ye.points_frag},dashed:{uniforms:Qn([Nt.common,Nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ye.linedashed_vert,fragmentShader:ye.linedashed_frag},depth:{uniforms:Qn([Nt.common,Nt.displacementmap]),vertexShader:ye.depth_vert,fragmentShader:ye.depth_frag},normal:{uniforms:Qn([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,{opacity:{value:1}}]),vertexShader:ye.meshnormal_vert,fragmentShader:ye.meshnormal_frag},sprite:{uniforms:Qn([Nt.sprite,Nt.fog]),vertexShader:ye.sprite_vert,fragmentShader:ye.sprite_frag},background:{uniforms:{uvTransform:{value:new me},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ye.background_vert,fragmentShader:ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new me}},vertexShader:ye.backgroundCube_vert,fragmentShader:ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ye.cube_vert,fragmentShader:ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ye.equirect_vert,fragmentShader:ye.equirect_frag},distanceRGBA:{uniforms:Qn([Nt.common,Nt.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ye.distanceRGBA_vert,fragmentShader:ye.distanceRGBA_frag},shadow:{uniforms:Qn([Nt.lights,Nt.fog,{color:{value:new jt(0)},opacity:{value:1}}]),vertexShader:ye.shadow_vert,fragmentShader:ye.shadow_frag}};er.physical={uniforms:Qn([er.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new me},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new me},clearcoatNormalScale:{value:new ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new me},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new me},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new me},sheen:{value:0},sheenColor:{value:new jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new me},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new me},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new me},transmissionSamplerSize:{value:new ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new me},attenuationDistance:{value:0},attenuationColor:{value:new jt(0)},specularColor:{value:new jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new me},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new me},anisotropyVector:{value:new ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new me}}]),vertexShader:ye.meshphysical_vert,fragmentShader:ye.meshphysical_frag};var ih={r:0,b:0,g:0},Ys=new sr,Ww=new ke;function Xw(r,t,e,n,i,s,o){let a=new jt(0),l=s===!0?0:1,c,h,u=null,d=0,f=null;function g(w){let M=w.isScene===!0?w.background:null;return M&&M.isTexture&&(M=(w.backgroundBlurriness>0?e:t).get(M)),M}function _(w){let M=!1,v=g(w);v===null?p(a,l):v&&v.isColor&&(p(v,1),M=!0);let P=r.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,o):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(r.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function m(w,M){let v=g(M);v&&(v.isCubeTexture||v.mapping===qh)?(h===void 0&&(h=new Ge(new An(1,1,1),new Ii({name:"BackgroundCubeMaterial",uniforms:aa(er.backgroundCube.uniforms),vertexShader:er.backgroundCube.vertexShader,fragmentShader:er.backgroundCube.fragmentShader,side:zn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,A,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Ys.copy(M.backgroundRotation),Ys.x*=-1,Ys.y*=-1,Ys.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Ys.y*=-1,Ys.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Ww.makeRotationFromEuler(Ys)),h.material.toneMapped=Re.getTransfer(v.colorSpace)!==Ue,(u!==v||d!==v.version||f!==r.toneMapping)&&(h.material.needsUpdate=!0,u=v,d=v.version,f=r.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Ge(new Ih(2,2),new Ii({name:"BackgroundMaterial",uniforms:aa(er.background.uniforms),vertexShader:er.background.vertexShader,fragmentShader:er.background.fragmentShader,side:ps,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=Re.getTransfer(v.colorSpace)!==Ue,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||f!==r.toneMapping)&&(c.material.needsUpdate=!0,u=v,d=v.version,f=r.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function p(w,M){w.getRGB(ih,oy(r)),n.buffers.color.setClear(ih.r,ih.g,ih.b,M,o)}return{getClearColor:function(){return a},setClearColor:function(w,M=1){a.set(w),l=M,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,p(a,l)},render:_,addToRenderList:m}}function Yw(r,t){let e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=d(null),s=i,o=!1;function a(y,R,N,G,X){let K=!1,z=u(G,N,R);s!==z&&(s=z,c(s.object)),K=f(y,G,N,X),K&&g(y,G,N,X),X!==null&&t.update(X,r.ELEMENT_ARRAY_BUFFER),(K||o)&&(o=!1,v(y,R,N,G),X!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function l(){return r.createVertexArray()}function c(y){return r.bindVertexArray(y)}function h(y){return r.deleteVertexArray(y)}function u(y,R,N){let G=N.wireframe===!0,X=n[y.id];X===void 0&&(X={},n[y.id]=X);let K=X[R.id];K===void 0&&(K={},X[R.id]=K);let z=K[G];return z===void 0&&(z=d(l()),K[G]=z),z}function d(y){let R=[],N=[],G=[];for(let X=0;X<e;X++)R[X]=0,N[X]=0,G[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:N,attributeDivisors:G,object:y,attributes:{},index:null}}function f(y,R,N,G){let X=s.attributes,K=R.attributes,z=0,Z=N.getAttributes();for(let $ in Z)if(Z[$].location>=0){let L=X[$],bt=K[$];if(bt===void 0&&($==="instanceMatrix"&&y.instanceMatrix&&(bt=y.instanceMatrix),$==="instanceColor"&&y.instanceColor&&(bt=y.instanceColor)),L===void 0||L.attribute!==bt||bt&&L.data!==bt.data)return!0;z++}return s.attributesNum!==z||s.index!==G}function g(y,R,N,G){let X={},K=R.attributes,z=0,Z=N.getAttributes();for(let $ in Z)if(Z[$].location>=0){let L=K[$];L===void 0&&($==="instanceMatrix"&&y.instanceMatrix&&(L=y.instanceMatrix),$==="instanceColor"&&y.instanceColor&&(L=y.instanceColor));let bt={};bt.attribute=L,L&&L.data&&(bt.data=L.data),X[$]=bt,z++}s.attributes=X,s.attributesNum=z,s.index=G}function _(){let y=s.newAttributes;for(let R=0,N=y.length;R<N;R++)y[R]=0}function m(y){p(y,0)}function p(y,R){let N=s.newAttributes,G=s.enabledAttributes,X=s.attributeDivisors;N[y]=1,G[y]===0&&(r.enableVertexAttribArray(y),G[y]=1),X[y]!==R&&(r.vertexAttribDivisor(y,R),X[y]=R)}function w(){let y=s.newAttributes,R=s.enabledAttributes;for(let N=0,G=R.length;N<G;N++)R[N]!==y[N]&&(r.disableVertexAttribArray(N),R[N]=0)}function M(y,R,N,G,X,K,z){z===!0?r.vertexAttribIPointer(y,R,N,X,K):r.vertexAttribPointer(y,R,N,G,X,K)}function v(y,R,N,G){_();let X=G.attributes,K=N.getAttributes(),z=R.defaultAttributeValues;for(let Z in K){let $=K[Z];if($.location>=0){let tt=X[Z];if(tt===void 0&&(Z==="instanceMatrix"&&y.instanceMatrix&&(tt=y.instanceMatrix),Z==="instanceColor"&&y.instanceColor&&(tt=y.instanceColor)),tt!==void 0){let L=tt.normalized,bt=tt.itemSize,kt=t.get(tt);if(kt===void 0)continue;let Kt=kt.buffer,j=kt.type,at=kt.bytesPerElement,ut=j===r.INT||j===r.UNSIGNED_INT||tt.gpuType===Vp;if(tt.isInterleavedBufferAttribute){let st=tt.data,Et=st.stride,Dt=tt.offset;if(st.isInstancedInterleavedBuffer){for(let Zt=0;Zt<$.locationSize;Zt++)p($.location+Zt,st.meshPerAttribute);y.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let Zt=0;Zt<$.locationSize;Zt++)m($.location+Zt);r.bindBuffer(r.ARRAY_BUFFER,Kt);for(let Zt=0;Zt<$.locationSize;Zt++)M($.location+Zt,bt/$.locationSize,j,L,Et*at,(Dt+bt/$.locationSize*Zt)*at,ut)}else{if(tt.isInstancedBufferAttribute){for(let st=0;st<$.locationSize;st++)p($.location+st,tt.meshPerAttribute);y.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let st=0;st<$.locationSize;st++)m($.location+st);r.bindBuffer(r.ARRAY_BUFFER,Kt);for(let st=0;st<$.locationSize;st++)M($.location+st,bt/$.locationSize,j,L,bt*at,bt/$.locationSize*st*at,ut)}}else if(z!==void 0){let L=z[Z];if(L!==void 0)switch(L.length){case 2:r.vertexAttrib2fv($.location,L);break;case 3:r.vertexAttrib3fv($.location,L);break;case 4:r.vertexAttrib4fv($.location,L);break;default:r.vertexAttrib1fv($.location,L)}}}}w()}function P(){T();for(let y in n){let R=n[y];for(let N in R){let G=R[N];for(let X in G)h(G[X].object),delete G[X];delete R[N]}delete n[y]}}function A(y){if(n[y.id]===void 0)return;let R=n[y.id];for(let N in R){let G=R[N];for(let X in G)h(G[X].object),delete G[X];delete R[N]}delete n[y.id]}function E(y){for(let R in n){let N=n[R];if(N[y.id]===void 0)continue;let G=N[y.id];for(let X in G)h(G[X].object),delete G[X];delete N[y.id]}}function T(){b(),o=!0,s!==i&&(s=i,c(s.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:T,resetDefaultState:b,dispose:P,releaseStatesOfGeometry:A,releaseStatesOfProgram:E,initAttributes:_,enableAttribute:m,disableUnusedAttributes:w}}function qw(r,t,e){let n;function i(c){n=c}function s(c,h){r.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(r.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,n,1)}function l(c,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*d[_];e.update(g,n,1)}}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function $w(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(E){return!(E!==Gi&&n.convert(E)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let T=E===Ml&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==Dr&&n.convert(E)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==rr&&!T)}function l(E){if(E==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),w=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),M=r.getParameter(r.MAX_VARYING_VECTORS),v=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,A=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:w,maxVaryings:M,maxFragmentUniforms:v,vertexTextures:P,maxSamples:A}}function Zw(r){let t=this,e=null,n=0,i=!1,s=!1,o=new Cr,a=new me,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=r.get(u);if(!i||g===null||g.length===0||s&&!m)s?h(null):c();else{let w=s?0:n,M=w*4,v=p.clippingState||null;l.value=v,v=h(g,d,M,f);for(let P=0;P!==M;++P)v[P]=e[P];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let p=f+_*4,w=d.matrixWorldInverse;a.getNormalMatrix(w),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,v=f;M!==_;++M,v+=4)o.copy(u[M]).applyMatrix4(w,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function Jw(r){let t=new WeakMap;function e(o,a){return a===Pd?o.mapping=ia:a===Id&&(o.mapping=ra),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Pd||a===Id)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new dp(l.height);return c.fromEquirectangularTexture(r,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}var Dh=class extends Rh{constructor(t=-1,e=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ko=4,u0=[.125,.215,.35,.446,.526,.582],Js=20,cd=new Dh,f0=new jt,hd=null,ud=0,fd=0,dd=!1,$s=(1+Math.sqrt(5))/2,Xo=1/$s,d0=[new H(-$s,Xo,0),new H($s,Xo,0),new H(-Xo,0,$s),new H(Xo,0,$s),new H(0,$s,-Xo),new H(0,$s,Xo),new H(-1,1,-1),new H(1,1,-1),new H(-1,1,1),new H(1,1,1)],Lh=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){hd=this._renderer.getRenderTarget(),ud=this._renderer.getActiveCubeFace(),fd=this._renderer.getActiveMipmapLevel(),dd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,n,i,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=g0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=m0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(hd,ud,fd),this._renderer.xr.enabled=dd,t.scissorTest=!1,rh(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ia||t.mapping===ra?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),hd=this._renderer.getRenderTarget(),ud=this._renderer.getActiveCubeFace(),fd=this._renderer.getActiveMipmapLevel(),dd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ir,minFilter:ir,generateMipmaps:!1,type:Ml,format:Gi,colorSpace:ha,depthBuffer:!1},i=p0(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=p0(t,e,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Kw(s)),this._blurMaterial=jw(s,t,e)}return i}_compileMaterial(t){let e=new Ge(this._lodPlanes[0],t);this._renderer.compile(e,cd)}_sceneToCubeUV(t,e,n,i){let a=new Bn(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(f0),h.toneMapping=fs,h.autoClear=!1;let f=new Or({name:"PMREM.Background",side:zn,depthWrite:!1,depthTest:!1}),g=new Ge(new An,f),_=!1,m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,_=!0):(f.color.copy(f0),_=!0);for(let p=0;p<6;p++){let w=p%3;w===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):w===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let M=this._cubeSize;rh(i,w*M,p>2?M:0,M,M),h.setRenderTarget(i),_&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===ia||t.mapping===ra;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=g0()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=m0());let s=i?this._cubemapMaterial:this._equirectMaterial,o=new Ge(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;let l=this._cubeSize;rh(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,cd)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=d0[(i-s-1)%d0.length];this._blur(t,s-1,s,o,a)}e.autoClear=n}_blur(t,e,n,i,s){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",s),this._halfBlur(o,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ge(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*Js-1),_=s/g,m=isFinite(s)?1+Math.floor(h*_):Js;m>Js&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Js}`);let p=[],w=0;for(let E=0;E<Js;++E){let T=E/_,b=Math.exp(-T*T/2);p.push(b),E===0?w+=b:E<m&&(w+=2*b)}for(let E=0;E<p.length;E++)p[E]=p[E]/w;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:M}=this;d.dTheta.value=g,d.mipInt.value=M-n;let v=this._sizeLods[i],P=3*v*(i>M-Ko?i-M+Ko:0),A=4*(this._cubeSize-v);rh(e,P,A,3*v,2*v),l.setRenderTarget(e),l.render(u,cd)}};function Kw(r){let t=[],e=[],n=[],i=r,s=r-Ko+1+u0.length;for(let o=0;o<s;o++){let a=Math.pow(2,i);e.push(a);let l=1/a;o>r-Ko?l=u0[o-r+Ko-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,_=3,m=2,p=1,w=new Float32Array(_*g*f),M=new Float32Array(m*g*f),v=new Float32Array(p*g*f);for(let A=0;A<f;A++){let E=A%3*2/3-1,T=A>2?0:-1,b=[E,T,0,E+2/3,T,0,E+2/3,T+1,0,E,T,0,E+2/3,T+1,0,E,T+1,0];w.set(b,_*g*A),M.set(d,m*g*A);let y=[A,A,A,A,A,A];v.set(y,p*g*A)}let P=new Vn;P.setAttribute("position",new ci(w,_)),P.setAttribute("uv",new ci(M,m)),P.setAttribute("faceIndex",new ci(v,p)),t.push(P),i>Ko&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function p0(r,t,e){let n=new Lr(r,t,e);return n.texture.mapping=qh,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function rh(r,t,e,n,i){r.viewport.set(t,e,n,i),r.scissor.set(t,e,n,i)}function jw(r,t,e){let n=new Float32Array(Js),i=new H(0,1,0);return new Ii({name:"SphericalGaussianBlur",defines:{n:Js,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:$p(),fragmentShader:`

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
		`,blending:us,depthTest:!1,depthWrite:!1})}function m0(){return new Ii({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:$p(),fragmentShader:`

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
		`,blending:us,depthTest:!1,depthWrite:!1})}function g0(){return new Ii({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:$p(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:us,depthTest:!1,depthWrite:!1})}function $p(){return`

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
	`}function Qw(r){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Pd||l===Id,h=l===ia||l===ra;if(c||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Lh(r)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&i(f)?(e===null&&(e=new Lh(r)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function i(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function tS(r){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&fl("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function eS(r,t,e,n){let i={},s=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let _=d.morphAttributes[g];for(let m=0,p=_.length;m<p;m++)t.remove(_[m])}d.removeEventListener("dispose",o),delete i[d.id];let f=s.get(d);f&&(t.remove(f),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let g in d)t.update(d[g],r.ARRAY_BUFFER);let f=u.morphAttributes;for(let g in f){let _=f[g];for(let m=0,p=_.length;m<p;m++)t.update(_[m],r.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,g=u.attributes.position,_=0;if(f!==null){let w=f.array;_=f.version;for(let M=0,v=w.length;M<v;M+=3){let P=w[M+0],A=w[M+1],E=w[M+2];d.push(P,A,A,E,E,P)}}else if(g!==void 0){let w=g.array;_=g.version;for(let M=0,v=w.length/3-1;M<v;M+=3){let P=M+0,A=M+1,E=M+2;d.push(P,A,A,E,E,P)}}else return;let m=new(ry(d)?Ch:Ah)(d,1);m.version=_;let p=s.get(u);p&&t.remove(p),s.set(u,m)}function h(u){let d=s.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function nS(r,t,e){let n;function i(d){n=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,f){r.drawElements(n,f,s,d*o),e.update(f,n,1)}function c(d,f,g){g!==0&&(r.drawElementsInstanced(n,f,s,d*o,g),e.update(f,n,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function u(d,f,g,_){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,s,d,0,_,0,g);let p=0;for(let w=0;w<g;w++)p+=f[w]*_[w];e.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function iS(r){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case r.TRIANGLES:e.triangles+=a*(s/3);break;case r.LINES:e.lines+=a*(s/2);break;case r.LINE_STRIP:e.lines+=a*(s-1);break;case r.LINE_LOOP:e.lines+=a*s;break;case r.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function rS(r,t,e){let n=new WeakMap,i=new Fe;function s(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let b=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],M=0;f===!0&&(M=1),g===!0&&(M=2),_===!0&&(M=3);let v=a.attributes.position.count*M,P=1;v>t.maxTextureSize&&(P=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let A=new Float32Array(v*P*4*u),E=new Sh(A,v,P,u);E.type=rr,E.needsUpdate=!0;let T=M*4;for(let y=0;y<u;y++){let R=m[y],N=p[y],G=w[y],X=v*P*4*y;for(let K=0;K<R.count;K++){let z=K*T;f===!0&&(i.fromBufferAttribute(R,K),A[X+z+0]=i.x,A[X+z+1]=i.y,A[X+z+2]=i.z,A[X+z+3]=0),g===!0&&(i.fromBufferAttribute(N,K),A[X+z+4]=i.x,A[X+z+5]=i.y,A[X+z+6]=i.z,A[X+z+7]=0),_===!0&&(i.fromBufferAttribute(G,K),A[X+z+8]=i.x,A[X+z+9]=i.y,A[X+z+10]=i.z,A[X+z+11]=G.itemSize===4?i.w:1)}}d={count:u,texture:E,size:new ge(v,P)},n.set(a,d),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(r,"morphTargetBaseInfluence",g),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}return{update:s}}function sS(r,t,e,n){let i=new WeakMap;function s(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,r.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function o(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:o}}var Nh=class extends hi{constructor(t,e,n,i,s,o,a,l,c,h=Qo){if(h!==Qo&&h!==oa)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Qo&&(n=Qs),n===void 0&&h===oa&&(n=sa),super(null,i,s,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:wi,this.minFilter=l!==void 0?l:wi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},ly=new hi,_0=new Nh(1,1),cy=new Sh,hy=new up,uy=new Ph,y0=[],x0=[],v0=new Float32Array(16),b0=new Float32Array(9),M0=new Float32Array(4);function ua(r,t,e){let n=r[0];if(n<=0||n>0)return r;let i=t*e,s=y0[i];if(s===void 0&&(s=new Float32Array(i),y0[i]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,r[o].toArray(s,a)}return s}function gn(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function _n(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function Zh(r,t){let e=x0[t];e===void 0&&(e=new Int32Array(t),x0[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function oS(r,t){let e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function aS(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;r.uniform2fv(this.addr,t),_n(e,t)}}function lS(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(gn(e,t))return;r.uniform3fv(this.addr,t),_n(e,t)}}function cS(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;r.uniform4fv(this.addr,t),_n(e,t)}}function hS(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(gn(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),_n(e,t)}else{if(gn(e,n))return;M0.set(n),r.uniformMatrix2fv(this.addr,!1,M0),_n(e,n)}}function uS(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(gn(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),_n(e,t)}else{if(gn(e,n))return;b0.set(n),r.uniformMatrix3fv(this.addr,!1,b0),_n(e,n)}}function fS(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(gn(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),_n(e,t)}else{if(gn(e,n))return;v0.set(n),r.uniformMatrix4fv(this.addr,!1,v0),_n(e,n)}}function dS(r,t){let e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function pS(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;r.uniform2iv(this.addr,t),_n(e,t)}}function mS(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(gn(e,t))return;r.uniform3iv(this.addr,t),_n(e,t)}}function gS(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;r.uniform4iv(this.addr,t),_n(e,t)}}function _S(r,t){let e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function yS(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;r.uniform2uiv(this.addr,t),_n(e,t)}}function xS(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(gn(e,t))return;r.uniform3uiv(this.addr,t),_n(e,t)}}function vS(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;r.uniform4uiv(this.addr,t),_n(e,t)}}function bS(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(_0.compareFunction=iy,s=_0):s=ly,e.setTexture2D(t||s,i)}function MS(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||hy,i)}function wS(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||uy,i)}function SS(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||cy,i)}function TS(r){switch(r){case 5126:return oS;case 35664:return aS;case 35665:return lS;case 35666:return cS;case 35674:return hS;case 35675:return uS;case 35676:return fS;case 5124:case 35670:return dS;case 35667:case 35671:return pS;case 35668:case 35672:return mS;case 35669:case 35673:return gS;case 5125:return _S;case 36294:return yS;case 36295:return xS;case 36296:return vS;case 35678:case 36198:case 36298:case 36306:case 35682:return bS;case 35679:case 36299:case 36307:return MS;case 35680:case 36300:case 36308:case 36293:return wS;case 36289:case 36303:case 36311:case 36292:return SS}}function ES(r,t){r.uniform1fv(this.addr,t)}function AS(r,t){let e=ua(t,this.size,2);r.uniform2fv(this.addr,e)}function CS(r,t){let e=ua(t,this.size,3);r.uniform3fv(this.addr,e)}function RS(r,t){let e=ua(t,this.size,4);r.uniform4fv(this.addr,e)}function PS(r,t){let e=ua(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function IS(r,t){let e=ua(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function DS(r,t){let e=ua(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function LS(r,t){r.uniform1iv(this.addr,t)}function NS(r,t){r.uniform2iv(this.addr,t)}function US(r,t){r.uniform3iv(this.addr,t)}function OS(r,t){r.uniform4iv(this.addr,t)}function FS(r,t){r.uniform1uiv(this.addr,t)}function kS(r,t){r.uniform2uiv(this.addr,t)}function BS(r,t){r.uniform3uiv(this.addr,t)}function zS(r,t){r.uniform4uiv(this.addr,t)}function VS(r,t,e){let n=this.cache,i=t.length,s=Zh(e,i);gn(n,s)||(r.uniform1iv(this.addr,s),_n(n,s));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||ly,s[o])}function HS(r,t,e){let n=this.cache,i=t.length,s=Zh(e,i);gn(n,s)||(r.uniform1iv(this.addr,s),_n(n,s));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||hy,s[o])}function GS(r,t,e){let n=this.cache,i=t.length,s=Zh(e,i);gn(n,s)||(r.uniform1iv(this.addr,s),_n(n,s));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||uy,s[o])}function WS(r,t,e){let n=this.cache,i=t.length,s=Zh(e,i);gn(n,s)||(r.uniform1iv(this.addr,s),_n(n,s));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||cy,s[o])}function XS(r){switch(r){case 5126:return ES;case 35664:return AS;case 35665:return CS;case 35666:return RS;case 35674:return PS;case 35675:return IS;case 35676:return DS;case 5124:case 35670:return LS;case 35667:case 35671:return NS;case 35668:case 35672:return US;case 35669:case 35673:return OS;case 5125:return FS;case 36294:return kS;case 36295:return BS;case 36296:return zS;case 35678:case 36198:case 36298:case 36306:case 35682:return VS;case 35679:case 36299:case 36307:return HS;case 35680:case 36300:case 36308:case 36293:return GS;case 36289:case 36303:case 36311:case 36292:return WS}}var pp=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=TS(e.type)}},mp=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=XS(e.type)}},gp=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let s=0,o=i.length;s!==o;++s){let a=i[s];a.setValue(t,e[a.id],n)}}},pd=/(\w+)(\])?(\[|\.)?/g;function w0(r,t){r.seq.push(t),r.map[t.id]=t}function YS(r,t,e){let n=r.name,i=n.length;for(pd.lastIndex=0;;){let s=pd.exec(n),o=pd.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){w0(e,c===void 0?new pp(a,r,t):new mp(a,r,t));break}else{let u=e.map[a];u===void 0&&(u=new gp(a),w0(e,u)),e=u}}}var ea=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=t.getActiveUniform(e,i),o=t.getUniformLocation(e,s.name);YS(s,o,this)}}setValue(t,e,n,i){let s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,o=e.length;s!==o;++s){let a=e[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,s=t.length;i!==s;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function S0(r,t,e){let n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}var qS=37297,$S=0;function ZS(r,t){let e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=i;o<s;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var T0=new me;function JS(r){Re._getMatrix(T0,Re.workingColorSpace,r);let t=`mat3( ${T0.elements.map(e=>e.toFixed(4))} )`;switch(Re.getTransfer(r)){case $h:return[t,"LinearTransferOETF"];case Ue:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function E0(r,t,e){let n=r.getShaderParameter(t,r.COMPILE_STATUS),i=r.getShaderInfoLog(t).trim();if(n&&i==="")return"";let s=/ERROR: 0:(\d+)/.exec(i);if(s){let o=parseInt(s[1]);return e.toUpperCase()+`

`+i+`

`+ZS(r.getShaderSource(t),o)}else return i}function KS(r,t){let e=JS(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function jS(r,t){let e;switch(t){case wb:e="Linear";break;case Sb:e="Reinhard";break;case Tb:e="Cineon";break;case Eb:e="ACESFilmic";break;case Cb:e="AgX";break;case Rb:e="Neutral";break;case Ab:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var sh=new H;function QS(){Re.getLuminanceCoefficients(sh);let r=sh.x.toFixed(4),t=sh.y.toFixed(4),e=sh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function tT(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(dl).join(`
`)}function eT(r){let t=[];for(let e in r){let n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function nT(r,t){let e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(t,i),o=s.name,a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:r.getAttribLocation(t,o),locationSize:a}}return e}function dl(r){return r!==""}function A0(r,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function C0(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var iT=/^[ \t]*#include +<([\w\d./]+)>/gm;function _p(r){return r.replace(iT,sT)}var rT=new Map;function sT(r,t){let e=ye[t];if(e===void 0){let n=rT.get(t);if(n!==void 0)e=ye[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return _p(e)}var oT=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function R0(r){return r.replace(oT,aT)}function aT(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function P0(r){let t=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function lT(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===W0?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===nb?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===Ar&&(t="SHADOWMAP_TYPE_VSM"),t}function cT(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case ia:case ra:t="ENVMAP_TYPE_CUBE";break;case qh:t="ENVMAP_TYPE_CUBE_UV";break}return t}function hT(r){let t="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case ra:t="ENVMAP_MODE_REFRACTION";break}return t}function uT(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case X0:t="ENVMAP_BLENDING_MULTIPLY";break;case bb:t="ENVMAP_BLENDING_MIX";break;case Mb:t="ENVMAP_BLENDING_ADD";break}return t}function fT(r){let t=r.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function dT(r,t,e,n){let i=r.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,l=lT(e),c=cT(e),h=hT(e),u=uT(e),d=fT(e),f=tT(e),g=eT(s),_=i.createProgram(),m,p,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(dl).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(dl).join(`
`),p.length>0&&(p+=`
`)):(m=[P0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(dl).join(`
`),p=[P0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==fs?"#define TONE_MAPPING":"",e.toneMapping!==fs?ye.tonemapping_pars_fragment:"",e.toneMapping!==fs?jS("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ye.colorspace_pars_fragment,KS("linearToOutputTexel",e.outputColorSpace),QS(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(dl).join(`
`)),o=_p(o),o=A0(o,e),o=C0(o,e),a=_p(a),a=A0(a,e),a=C0(a,e),o=R0(o),a=R0(a),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===W_?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===W_?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=w+m+o,v=w+p+a,P=S0(i,i.VERTEX_SHADER,M),A=S0(i,i.FRAGMENT_SHADER,v);i.attachShader(_,P),i.attachShader(_,A),e.index0AttributeName!==void 0?i.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function E(R){if(r.debug.checkShaderErrors){let N=i.getProgramInfoLog(_).trim(),G=i.getShaderInfoLog(P).trim(),X=i.getShaderInfoLog(A).trim(),K=!0,z=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(K=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,_,P,A);else{let Z=E0(i,P,"vertex"),$=E0(i,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+N+`
`+Z+`
`+$)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(G===""||X==="")&&(z=!1);z&&(R.diagnostics={runnable:K,programLog:N,vertexShader:{log:G,prefix:m},fragmentShader:{log:X,prefix:p}})}i.deleteShader(P),i.deleteShader(A),T=new ea(i,_),b=nT(i,_)}let T;this.getUniforms=function(){return T===void 0&&E(this),T};let b;this.getAttributes=function(){return b===void 0&&E(this),b};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=i.getProgramParameter(_,qS)),y},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=$S++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=P,this.fragmentShader=A,this}var pT=0,yp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new xp(t),e.set(t,n)),n}},xp=class{constructor(t){this.id=pT++,this.code=t,this.usedTimes=0}};function mT(r,t,e,n,i,s,o){let a=new Eh,l=new yp,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures,f=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,y,R,N,G){let X=N.fog,K=G.geometry,z=b.isMeshStandardMaterial?N.environment:null,Z=(b.isMeshStandardMaterial?e:t).get(b.envMap||z),$=Z&&Z.mapping===qh?Z.image.height:null,tt=g[b.type];b.precision!==null&&(f=i.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));let L=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,bt=L!==void 0?L.length:0,kt=0;K.morphAttributes.position!==void 0&&(kt=1),K.morphAttributes.normal!==void 0&&(kt=2),K.morphAttributes.color!==void 0&&(kt=3);let Kt,j,at,ut;if(tt){let St=er[tt];Kt=St.vertexShader,j=St.fragmentShader}else Kt=b.vertexShader,j=b.fragmentShader,l.update(b),at=l.getVertexShaderID(b),ut=l.getFragmentShaderID(b);let st=r.getRenderTarget(),Et=r.state.buffers.depth.getReversed(),Dt=G.isInstancedMesh===!0,Zt=G.isBatchedMesh===!0,Yt=!!b.map,Ut=!!b.matcap,Bt=!!Z,O=!!b.aoMap,se=!!b.lightMap,qt=!!b.bumpMap,q=!!b.normalMap,Rt=!!b.displacementMap,ee=!!b.emissiveMap,Lt=!!b.metalnessMap,I=!!b.roughnessMap,S=b.anisotropy>0,k=b.clearcoat>0,nt=b.dispersion>0,ot=b.iridescence>0,et=b.sheen>0,wt=b.transmission>0,yt=S&&!!b.anisotropyMap,Tt=k&&!!b.clearcoatMap,re=k&&!!b.clearcoatNormalMap,pt=k&&!!b.clearcoatRoughnessMap,_t=ot&&!!b.iridescenceMap,$t=ot&&!!b.iridescenceThicknessMap,Xt=et&&!!b.sheenColorMap,Ct=et&&!!b.sheenRoughnessMap,oe=!!b.specularMap,Qt=!!b.specularColorMap,he=!!b.specularIntensityMap,U=wt&&!!b.transmissionMap,mt=wt&&!!b.thicknessMap,Q=!!b.gradientMap,it=!!b.alphaMap,Mt=b.alphaTest>0,xt=!!b.alphaHash,Gt=!!b.extensions,Me=fs;b.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(Me=r.toneMapping);let Pe={shaderID:tt,shaderType:b.type,shaderName:b.name,vertexShader:Kt,fragmentShader:j,defines:b.defines,customVertexShaderID:at,customFragmentShaderID:ut,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:Zt,batchingColor:Zt&&G._colorsTexture!==null,instancing:Dt,instancingColor:Dt&&G.instanceColor!==null,instancingMorph:Dt&&G.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:st===null?r.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:ha,alphaToCoverage:!!b.alphaToCoverage,map:Yt,matcap:Ut,envMap:Bt,envMapMode:Bt&&Z.mapping,envMapCubeUVHeight:$,aoMap:O,lightMap:se,bumpMap:qt,normalMap:q,displacementMap:d&&Rt,emissiveMap:ee,normalMapObjectSpace:q&&b.normalMapType===Lb,normalMapTangentSpace:q&&b.normalMapType===ny,metalnessMap:Lt,roughnessMap:I,anisotropy:S,anisotropyMap:yt,clearcoat:k,clearcoatMap:Tt,clearcoatNormalMap:re,clearcoatRoughnessMap:pt,dispersion:nt,iridescence:ot,iridescenceMap:_t,iridescenceThicknessMap:$t,sheen:et,sheenColorMap:Xt,sheenRoughnessMap:Ct,specularMap:oe,specularColorMap:Qt,specularIntensityMap:he,transmission:wt,transmissionMap:U,thicknessMap:mt,gradientMap:Q,opaque:b.transparent===!1&&b.blending===jo&&b.alphaToCoverage===!1,alphaMap:it,alphaTest:Mt,alphaHash:xt,combine:b.combine,mapUv:Yt&&_(b.map.channel),aoMapUv:O&&_(b.aoMap.channel),lightMapUv:se&&_(b.lightMap.channel),bumpMapUv:qt&&_(b.bumpMap.channel),normalMapUv:q&&_(b.normalMap.channel),displacementMapUv:Rt&&_(b.displacementMap.channel),emissiveMapUv:ee&&_(b.emissiveMap.channel),metalnessMapUv:Lt&&_(b.metalnessMap.channel),roughnessMapUv:I&&_(b.roughnessMap.channel),anisotropyMapUv:yt&&_(b.anisotropyMap.channel),clearcoatMapUv:Tt&&_(b.clearcoatMap.channel),clearcoatNormalMapUv:re&&_(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:pt&&_(b.clearcoatRoughnessMap.channel),iridescenceMapUv:_t&&_(b.iridescenceMap.channel),iridescenceThicknessMapUv:$t&&_(b.iridescenceThicknessMap.channel),sheenColorMapUv:Xt&&_(b.sheenColorMap.channel),sheenRoughnessMapUv:Ct&&_(b.sheenRoughnessMap.channel),specularMapUv:oe&&_(b.specularMap.channel),specularColorMapUv:Qt&&_(b.specularColorMap.channel),specularIntensityMapUv:he&&_(b.specularIntensityMap.channel),transmissionMapUv:U&&_(b.transmissionMap.channel),thicknessMapUv:mt&&_(b.thicknessMap.channel),alphaMapUv:it&&_(b.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(q||S),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!K.attributes.uv&&(Yt||it),fog:!!X,useFog:b.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Et,skinning:G.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:bt,morphTextureStride:kt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:r.shadowMap.enabled&&R.length>0,shadowMapType:r.shadowMap.type,toneMapping:Me,decodeVideoTexture:Yt&&b.map.isVideoTexture===!0&&Re.getTransfer(b.map.colorSpace)===Ue,decodeVideoTextureEmissive:ee&&b.emissiveMap.isVideoTexture===!0&&Re.getTransfer(b.emissiveMap.colorSpace)===Ue,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Rr,flipSided:b.side===zn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Gt&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Gt&&b.extensions.multiDraw===!0||Zt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Pe.vertexUv1s=c.has(1),Pe.vertexUv2s=c.has(2),Pe.vertexUv3s=c.has(3),c.clear(),Pe}function p(b){let y=[];if(b.shaderID?y.push(b.shaderID):(y.push(b.customVertexShaderID),y.push(b.customFragmentShaderID)),b.defines!==void 0)for(let R in b.defines)y.push(R),y.push(b.defines[R]);return b.isRawShaderMaterial===!1&&(w(y,b),M(y,b),y.push(r.outputColorSpace)),y.push(b.customProgramCacheKey),y.join()}function w(b,y){b.push(y.precision),b.push(y.outputColorSpace),b.push(y.envMapMode),b.push(y.envMapCubeUVHeight),b.push(y.mapUv),b.push(y.alphaMapUv),b.push(y.lightMapUv),b.push(y.aoMapUv),b.push(y.bumpMapUv),b.push(y.normalMapUv),b.push(y.displacementMapUv),b.push(y.emissiveMapUv),b.push(y.metalnessMapUv),b.push(y.roughnessMapUv),b.push(y.anisotropyMapUv),b.push(y.clearcoatMapUv),b.push(y.clearcoatNormalMapUv),b.push(y.clearcoatRoughnessMapUv),b.push(y.iridescenceMapUv),b.push(y.iridescenceThicknessMapUv),b.push(y.sheenColorMapUv),b.push(y.sheenRoughnessMapUv),b.push(y.specularMapUv),b.push(y.specularColorMapUv),b.push(y.specularIntensityMapUv),b.push(y.transmissionMapUv),b.push(y.thicknessMapUv),b.push(y.combine),b.push(y.fogExp2),b.push(y.sizeAttenuation),b.push(y.morphTargetsCount),b.push(y.morphAttributeCount),b.push(y.numDirLights),b.push(y.numPointLights),b.push(y.numSpotLights),b.push(y.numSpotLightMaps),b.push(y.numHemiLights),b.push(y.numRectAreaLights),b.push(y.numDirLightShadows),b.push(y.numPointLightShadows),b.push(y.numSpotLightShadows),b.push(y.numSpotLightShadowsWithMaps),b.push(y.numLightProbes),b.push(y.shadowMapType),b.push(y.toneMapping),b.push(y.numClippingPlanes),b.push(y.numClipIntersection),b.push(y.depthPacking)}function M(b,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),b.push(a.mask)}function v(b){let y=g[b.type],R;if(y){let N=er[y];R=sM.clone(N.uniforms)}else R=b.uniforms;return R}function P(b,y){let R;for(let N=0,G=h.length;N<G;N++){let X=h[N];if(X.cacheKey===y){R=X,++R.usedTimes;break}}return R===void 0&&(R=new dT(r,y,b,s),h.push(R)),R}function A(b){if(--b.usedTimes===0){let y=h.indexOf(b);h[y]=h[h.length-1],h.pop(),b.destroy()}}function E(b){l.remove(b)}function T(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:P,releaseProgram:A,releaseShaderCache:E,programs:h,dispose:T}}function gT(){let r=new WeakMap;function t(o){return r.has(o)}function e(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,l){r.get(o)[a]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function _T(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function I0(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function D0(){let r=[],t=0,e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function o(u,d,f,g,_,m){let p=r[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},r[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),t++,p}function a(u,d,f,g,_,m){let p=o(u,d,f,g,_,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):e.push(p)}function l(u,d,f,g,_,m){let p=o(u,d,f,g,_,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||_T),n.length>1&&n.sort(d||I0),i.length>1&&i.sort(d||I0)}function h(){for(let u=t,d=r.length;u<d;u++){let f=r[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:a,unshift:l,finish:h,sort:c}}function yT(){let r=new WeakMap;function t(n,i){let s=r.get(n),o;return s===void 0?(o=new D0,r.set(n,[o])):i>=s.length?(o=new D0,s.push(o)):o=s[i],o}function e(){r=new WeakMap}return{get:t,dispose:e}}function xT(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new H,color:new jt};break;case"SpotLight":e={position:new H,direction:new H,color:new jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new jt,groundColor:new jt};break;case"RectAreaLight":e={color:new jt,position:new H,halfWidth:new H,halfHeight:new H};break}return r[t.id]=e,e}}}function vT(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}var bT=0;function MT(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function wT(r){let t=new xT,e=vT(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new H);let i=new H,s=new ke,o=new ke;function a(c){let h=0,u=0,d=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,w=0,M=0,v=0,P=0,A=0,E=0;c.sort(MT);for(let b=0,y=c.length;b<y;b++){let R=c[b],N=R.color,G=R.intensity,X=R.distance,K=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=N.r*G,u+=N.g*G,d+=N.b*G;else if(R.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(R.sh.coefficients[z],G);E++}else if(R.isDirectionalLight){let z=t.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let Z=R.shadow,$=e.get(R);$.shadowIntensity=Z.intensity,$.shadowBias=Z.bias,$.shadowNormalBias=Z.normalBias,$.shadowRadius=Z.radius,$.shadowMapSize=Z.mapSize,n.directionalShadow[f]=$,n.directionalShadowMap[f]=K,n.directionalShadowMatrix[f]=R.shadow.matrix,w++}n.directional[f]=z,f++}else if(R.isSpotLight){let z=t.get(R);z.position.setFromMatrixPosition(R.matrixWorld),z.color.copy(N).multiplyScalar(G),z.distance=X,z.coneCos=Math.cos(R.angle),z.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),z.decay=R.decay,n.spot[_]=z;let Z=R.shadow;if(R.map&&(n.spotLightMap[P]=R.map,P++,Z.updateMatrices(R),R.castShadow&&A++),n.spotLightMatrix[_]=Z.matrix,R.castShadow){let $=e.get(R);$.shadowIntensity=Z.intensity,$.shadowBias=Z.bias,$.shadowNormalBias=Z.normalBias,$.shadowRadius=Z.radius,$.shadowMapSize=Z.mapSize,n.spotShadow[_]=$,n.spotShadowMap[_]=K,v++}_++}else if(R.isRectAreaLight){let z=t.get(R);z.color.copy(N).multiplyScalar(G),z.halfWidth.set(R.width*.5,0,0),z.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=z,m++}else if(R.isPointLight){let z=t.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),z.distance=R.distance,z.decay=R.decay,R.castShadow){let Z=R.shadow,$=e.get(R);$.shadowIntensity=Z.intensity,$.shadowBias=Z.bias,$.shadowNormalBias=Z.normalBias,$.shadowRadius=Z.radius,$.shadowMapSize=Z.mapSize,$.shadowCameraNear=Z.camera.near,$.shadowCameraFar=Z.camera.far,n.pointShadow[g]=$,n.pointShadowMap[g]=K,n.pointShadowMatrix[g]=R.shadow.matrix,M++}n.point[g]=z,g++}else if(R.isHemisphereLight){let z=t.get(R);z.skyColor.copy(R.color).multiplyScalar(G),z.groundColor.copy(R.groundColor).multiplyScalar(G),n.hemi[p]=z,p++}}m>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Nt.LTC_FLOAT_1,n.rectAreaLTC2=Nt.LTC_FLOAT_2):(n.rectAreaLTC1=Nt.LTC_HALF_1,n.rectAreaLTC2=Nt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let T=n.hash;(T.directionalLength!==f||T.pointLength!==g||T.spotLength!==_||T.rectAreaLength!==m||T.hemiLength!==p||T.numDirectionalShadows!==w||T.numPointShadows!==M||T.numSpotShadows!==v||T.numSpotMaps!==P||T.numLightProbes!==E)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=v+P-A,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=E,T.directionalLength=f,T.pointLength=g,T.spotLength=_,T.rectAreaLength=m,T.hemiLength=p,T.numDirectionalShadows=w,T.numPointShadows=M,T.numSpotShadows=v,T.numSpotMaps=P,T.numLightProbes=E,n.version=bT++)}function l(c,h){let u=0,d=0,f=0,g=0,_=0,m=h.matrixWorldInverse;for(let p=0,w=c.length;p<w;p++){let M=c[p];if(M.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),u++}else if(M.isSpotLight){let v=n.spot[f];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),f++}else if(M.isRectAreaLight){let v=n.rectArea[g];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),o.identity(),s.copy(M.matrixWorld),s.premultiply(m),o.extractRotation(s),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){let v=n.point[d];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){let v=n.hemi[_];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(m),_++}}}return{setup:a,setupView:l,state:n}}function L0(r){let t=new wT(r),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function s(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function ST(r){let t=new WeakMap;function e(i,s=0){let o=t.get(i),a;return o===void 0?(a=new L0(r),t.set(i,[a])):s>=o.length?(a=new L0(r),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var vp=class extends Ur{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Ib,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},bp=class extends Ur{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},TT=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ET=`uniform sampler2D shadow_pass;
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
}`;function AT(r,t,e){let n=new gl,i=new ge,s=new ge,o=new Fe,a=new vp({depthPacking:Db}),l=new bp,c={},h=e.maxTextureSize,u={[ps]:zn,[zn]:ps,[Rr]:Rr},d=new Ii({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ge},radius:{value:4}},vertexShader:TT,fragmentShader:ET}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Vn;g.setAttribute("position",new ci(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ge(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=W0;let p=this.type;this.render=function(A,E,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let b=r.getRenderTarget(),y=r.getActiveCubeFace(),R=r.getActiveMipmapLevel(),N=r.state;N.setBlending(us),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let G=p!==Ar&&this.type===Ar,X=p===Ar&&this.type!==Ar;for(let K=0,z=A.length;K<z;K++){let Z=A[K],$=Z.shadow;if($===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;i.copy($.mapSize);let tt=$.getFrameExtents();if(i.multiply(tt),s.copy($.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/tt.x),i.x=s.x*tt.x,$.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/tt.y),i.y=s.y*tt.y,$.mapSize.y=s.y)),$.map===null||G===!0||X===!0){let bt=this.type!==Ar?{minFilter:wi,magFilter:wi}:{};$.map!==null&&$.map.dispose(),$.map=new Lr(i.x,i.y,bt),$.map.texture.name=Z.name+".shadowMap",$.camera.updateProjectionMatrix()}r.setRenderTarget($.map),r.clear();let L=$.getViewportCount();for(let bt=0;bt<L;bt++){let kt=$.getViewport(bt);o.set(s.x*kt.x,s.y*kt.y,s.x*kt.z,s.y*kt.w),N.viewport(o),$.updateMatrices(Z,bt),n=$.getFrustum(),v(E,T,$.camera,Z,this.type)}$.isPointLightShadow!==!0&&this.type===Ar&&w($,T),$.needsUpdate=!1}p=this.type,m.needsUpdate=!1,r.setRenderTarget(b,y,R)};function w(A,E){let T=t.update(_);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Lr(i.x,i.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,r.setRenderTarget(A.mapPass),r.clear(),r.renderBufferDirect(E,null,T,d,_,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,r.setRenderTarget(A.map),r.clear(),r.renderBufferDirect(E,null,T,f,_,null)}function M(A,E,T,b){let y=null,R=T.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(R!==void 0)y=R;else if(y=T.isPointLight===!0?l:a,r.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let N=y.uuid,G=E.uuid,X=c[N];X===void 0&&(X={},c[N]=X);let K=X[G];K===void 0&&(K=y.clone(),X[G]=K,E.addEventListener("dispose",P)),y=K}if(y.visible=E.visible,y.wireframe=E.wireframe,b===Ar?y.side=E.shadowSide!==null?E.shadowSide:E.side:y.side=E.shadowSide!==null?E.shadowSide:u[E.side],y.alphaMap=E.alphaMap,y.alphaTest=E.alphaTest,y.map=E.map,y.clipShadows=E.clipShadows,y.clippingPlanes=E.clippingPlanes,y.clipIntersection=E.clipIntersection,y.displacementMap=E.displacementMap,y.displacementScale=E.displacementScale,y.displacementBias=E.displacementBias,y.wireframeLinewidth=E.wireframeLinewidth,y.linewidth=E.linewidth,T.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let N=r.properties.get(y);N.light=T}return y}function v(A,E,T,b,y){if(A.visible===!1)return;if(A.layers.test(E.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&y===Ar)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,A.matrixWorld);let G=t.update(A),X=A.material;if(Array.isArray(X)){let K=G.groups;for(let z=0,Z=K.length;z<Z;z++){let $=K[z],tt=X[$.materialIndex];if(tt&&tt.visible){let L=M(A,tt,b,y);A.onBeforeShadow(r,A,E,T,G,L,$),r.renderBufferDirect(T,null,G,L,A,$),A.onAfterShadow(r,A,E,T,G,L,$)}}}else if(X.visible){let K=M(A,X,b,y);A.onBeforeShadow(r,A,E,T,G,K,null),r.renderBufferDirect(T,null,G,K,A,null),A.onAfterShadow(r,A,E,T,G,K,null)}}let N=A.children;for(let G=0,X=N.length;G<X;G++)v(N[G],E,T,b,y)}function P(A){A.target.removeEventListener("dispose",P);for(let T in c){let b=c[T],y=A.target.uuid;y in b&&(b[y].dispose(),delete b[y])}}}var CT={[wd]:Sd,[Td]:Cd,[Ed]:Rd,[na]:Ad,[Sd]:wd,[Cd]:Td,[Rd]:Ed,[Ad]:na};function RT(r,t){function e(){let U=!1,mt=new Fe,Q=null,it=new Fe(0,0,0,0);return{setMask:function(Mt){Q!==Mt&&!U&&(r.colorMask(Mt,Mt,Mt,Mt),Q=Mt)},setLocked:function(Mt){U=Mt},setClear:function(Mt,xt,Gt,Me,Pe){Pe===!0&&(Mt*=Me,xt*=Me,Gt*=Me),mt.set(Mt,xt,Gt,Me),it.equals(mt)===!1&&(r.clearColor(Mt,xt,Gt,Me),it.copy(mt))},reset:function(){U=!1,Q=null,it.set(-1,0,0,0)}}}function n(){let U=!1,mt=!1,Q=null,it=null,Mt=null;return{setReversed:function(xt){if(mt!==xt){let Gt=t.get("EXT_clip_control");mt?Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.ZERO_TO_ONE_EXT):Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.NEGATIVE_ONE_TO_ONE_EXT);let Me=Mt;Mt=null,this.setClear(Me)}mt=xt},getReversed:function(){return mt},setTest:function(xt){xt?st(r.DEPTH_TEST):Et(r.DEPTH_TEST)},setMask:function(xt){Q!==xt&&!U&&(r.depthMask(xt),Q=xt)},setFunc:function(xt){if(mt&&(xt=CT[xt]),it!==xt){switch(xt){case wd:r.depthFunc(r.NEVER);break;case Sd:r.depthFunc(r.ALWAYS);break;case Td:r.depthFunc(r.LESS);break;case na:r.depthFunc(r.LEQUAL);break;case Ed:r.depthFunc(r.EQUAL);break;case Ad:r.depthFunc(r.GEQUAL);break;case Cd:r.depthFunc(r.GREATER);break;case Rd:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}it=xt}},setLocked:function(xt){U=xt},setClear:function(xt){Mt!==xt&&(mt&&(xt=1-xt),r.clearDepth(xt),Mt=xt)},reset:function(){U=!1,Q=null,it=null,Mt=null,mt=!1}}}function i(){let U=!1,mt=null,Q=null,it=null,Mt=null,xt=null,Gt=null,Me=null,Pe=null;return{setTest:function(St){U||(St?st(r.STENCIL_TEST):Et(r.STENCIL_TEST))},setMask:function(St){mt!==St&&!U&&(r.stencilMask(St),mt=St)},setFunc:function(St,It,ae){(Q!==St||it!==It||Mt!==ae)&&(r.stencilFunc(St,It,ae),Q=St,it=It,Mt=ae)},setOp:function(St,It,ae){(xt!==St||Gt!==It||Me!==ae)&&(r.stencilOp(St,It,ae),xt=St,Gt=It,Me=ae)},setLocked:function(St){U=St},setClear:function(St){Pe!==St&&(r.clearStencil(St),Pe=St)},reset:function(){U=!1,mt=null,Q=null,it=null,Mt=null,xt=null,Gt=null,Me=null,Pe=null}}}let s=new e,o=new n,a=new i,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,w=null,M=null,v=null,P=null,A=null,E=new jt(0,0,0),T=0,b=!1,y=null,R=null,N=null,G=null,X=null,K=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,Z=0,$=r.getParameter(r.VERSION);$.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec($)[1]),z=Z>=1):$.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),z=Z>=2);let tt=null,L={},bt=r.getParameter(r.SCISSOR_BOX),kt=r.getParameter(r.VIEWPORT),Kt=new Fe().fromArray(bt),j=new Fe().fromArray(kt);function at(U,mt,Q,it){let Mt=new Uint8Array(4),xt=r.createTexture();r.bindTexture(U,xt),r.texParameteri(U,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(U,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Gt=0;Gt<Q;Gt++)U===r.TEXTURE_3D||U===r.TEXTURE_2D_ARRAY?r.texImage3D(mt,0,r.RGBA,1,1,it,0,r.RGBA,r.UNSIGNED_BYTE,Mt):r.texImage2D(mt+Gt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,Mt);return xt}let ut={};ut[r.TEXTURE_2D]=at(r.TEXTURE_2D,r.TEXTURE_2D,1),ut[r.TEXTURE_CUBE_MAP]=at(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),ut[r.TEXTURE_2D_ARRAY]=at(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),ut[r.TEXTURE_3D]=at(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),st(r.DEPTH_TEST),o.setFunc(na),qt(!1),q(F_),st(r.CULL_FACE),O(us);function st(U){h[U]!==!0&&(r.enable(U),h[U]=!0)}function Et(U){h[U]!==!1&&(r.disable(U),h[U]=!1)}function Dt(U,mt){return u[U]!==mt?(r.bindFramebuffer(U,mt),u[U]=mt,U===r.DRAW_FRAMEBUFFER&&(u[r.FRAMEBUFFER]=mt),U===r.FRAMEBUFFER&&(u[r.DRAW_FRAMEBUFFER]=mt),!0):!1}function Zt(U,mt){let Q=f,it=!1;if(U){Q=d.get(mt),Q===void 0&&(Q=[],d.set(mt,Q));let Mt=U.textures;if(Q.length!==Mt.length||Q[0]!==r.COLOR_ATTACHMENT0){for(let xt=0,Gt=Mt.length;xt<Gt;xt++)Q[xt]=r.COLOR_ATTACHMENT0+xt;Q.length=Mt.length,it=!0}}else Q[0]!==r.BACK&&(Q[0]=r.BACK,it=!0);it&&r.drawBuffers(Q)}function Yt(U){return g!==U?(r.useProgram(U),g=U,!0):!1}let Ut={[Zs]:r.FUNC_ADD,[rb]:r.FUNC_SUBTRACT,[sb]:r.FUNC_REVERSE_SUBTRACT};Ut[ob]=r.MIN,Ut[ab]=r.MAX;let Bt={[lb]:r.ZERO,[cb]:r.ONE,[hb]:r.SRC_COLOR,[bd]:r.SRC_ALPHA,[gb]:r.SRC_ALPHA_SATURATE,[pb]:r.DST_COLOR,[fb]:r.DST_ALPHA,[ub]:r.ONE_MINUS_SRC_COLOR,[Md]:r.ONE_MINUS_SRC_ALPHA,[mb]:r.ONE_MINUS_DST_COLOR,[db]:r.ONE_MINUS_DST_ALPHA,[_b]:r.CONSTANT_COLOR,[yb]:r.ONE_MINUS_CONSTANT_COLOR,[xb]:r.CONSTANT_ALPHA,[vb]:r.ONE_MINUS_CONSTANT_ALPHA};function O(U,mt,Q,it,Mt,xt,Gt,Me,Pe,St){if(U===us){_===!0&&(Et(r.BLEND),_=!1);return}if(_===!1&&(st(r.BLEND),_=!0),U!==ib){if(U!==m||St!==b){if((p!==Zs||v!==Zs)&&(r.blendEquation(r.FUNC_ADD),p=Zs,v=Zs),St)switch(U){case jo:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case xh:r.blendFunc(r.ONE,r.ONE);break;case k_:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case B_:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case jo:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case xh:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case k_:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case B_:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}w=null,M=null,P=null,A=null,E.set(0,0,0),T=0,m=U,b=St}return}Mt=Mt||mt,xt=xt||Q,Gt=Gt||it,(mt!==p||Mt!==v)&&(r.blendEquationSeparate(Ut[mt],Ut[Mt]),p=mt,v=Mt),(Q!==w||it!==M||xt!==P||Gt!==A)&&(r.blendFuncSeparate(Bt[Q],Bt[it],Bt[xt],Bt[Gt]),w=Q,M=it,P=xt,A=Gt),(Me.equals(E)===!1||Pe!==T)&&(r.blendColor(Me.r,Me.g,Me.b,Pe),E.copy(Me),T=Pe),m=U,b=!1}function se(U,mt){U.side===Rr?Et(r.CULL_FACE):st(r.CULL_FACE);let Q=U.side===zn;mt&&(Q=!Q),qt(Q),U.blending===jo&&U.transparent===!1?O(us):O(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),s.setMask(U.colorWrite);let it=U.stencilWrite;a.setTest(it),it&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),ee(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?st(r.SAMPLE_ALPHA_TO_COVERAGE):Et(r.SAMPLE_ALPHA_TO_COVERAGE)}function qt(U){y!==U&&(U?r.frontFace(r.CW):r.frontFace(r.CCW),y=U)}function q(U){U!==tb?(st(r.CULL_FACE),U!==R&&(U===F_?r.cullFace(r.BACK):U===eb?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Et(r.CULL_FACE),R=U}function Rt(U){U!==N&&(z&&r.lineWidth(U),N=U)}function ee(U,mt,Q){U?(st(r.POLYGON_OFFSET_FILL),(G!==mt||X!==Q)&&(r.polygonOffset(mt,Q),G=mt,X=Q)):Et(r.POLYGON_OFFSET_FILL)}function Lt(U){U?st(r.SCISSOR_TEST):Et(r.SCISSOR_TEST)}function I(U){U===void 0&&(U=r.TEXTURE0+K-1),tt!==U&&(r.activeTexture(U),tt=U)}function S(U,mt,Q){Q===void 0&&(tt===null?Q=r.TEXTURE0+K-1:Q=tt);let it=L[Q];it===void 0&&(it={type:void 0,texture:void 0},L[Q]=it),(it.type!==U||it.texture!==mt)&&(tt!==Q&&(r.activeTexture(Q),tt=Q),r.bindTexture(U,mt||ut[U]),it.type=U,it.texture=mt)}function k(){let U=L[tt];U!==void 0&&U.type!==void 0&&(r.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function nt(){try{r.compressedTexImage2D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ot(){try{r.compressedTexImage3D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function et(){try{r.texSubImage2D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function wt(){try{r.texSubImage3D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function yt(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Tt(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function re(){try{r.texStorage2D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function pt(){try{r.texStorage3D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function _t(){try{r.texImage2D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function $t(){try{r.texImage3D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Xt(U){Kt.equals(U)===!1&&(r.scissor(U.x,U.y,U.z,U.w),Kt.copy(U))}function Ct(U){j.equals(U)===!1&&(r.viewport(U.x,U.y,U.z,U.w),j.copy(U))}function oe(U,mt){let Q=c.get(mt);Q===void 0&&(Q=new WeakMap,c.set(mt,Q));let it=Q.get(U);it===void 0&&(it=r.getUniformBlockIndex(mt,U.name),Q.set(U,it))}function Qt(U,mt){let it=c.get(mt).get(U);l.get(mt)!==it&&(r.uniformBlockBinding(mt,it,U.__bindingPointIndex),l.set(mt,it))}function he(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},tt=null,L={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,w=null,M=null,v=null,P=null,A=null,E=new jt(0,0,0),T=0,b=!1,y=null,R=null,N=null,G=null,X=null,Kt.set(0,0,r.canvas.width,r.canvas.height),j.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:st,disable:Et,bindFramebuffer:Dt,drawBuffers:Zt,useProgram:Yt,setBlending:O,setMaterial:se,setFlipSided:qt,setCullFace:q,setLineWidth:Rt,setPolygonOffset:ee,setScissorTest:Lt,activeTexture:I,bindTexture:S,unbindTexture:k,compressedTexImage2D:nt,compressedTexImage3D:ot,texImage2D:_t,texImage3D:$t,updateUBOMapping:oe,uniformBlockBinding:Qt,texStorage2D:re,texStorage3D:pt,texSubImage2D:et,texSubImage3D:wt,compressedTexSubImage2D:yt,compressedTexSubImage3D:Tt,scissor:Xt,viewport:Ct,reset:he}}function N0(r,t,e,n){let i=PT(n);switch(e){case J0:return r*t;case j0:return r*t;case Q0:return r*t*2;case Wp:return r*t/i.components*i.byteLength;case Xp:return r*t/i.components*i.byteLength;case ty:return r*t*2/i.components*i.byteLength;case Yp:return r*t*2/i.components*i.byteLength;case K0:return r*t*3/i.components*i.byteLength;case Gi:return r*t*4/i.components*i.byteLength;case qp:return r*t*4/i.components*i.byteLength;case ph:case mh:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case gh:case _h:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Ud:case Fd:return Math.max(r,16)*Math.max(t,8)/4;case Nd:case Od:return Math.max(r,8)*Math.max(t,8)/2;case kd:case Bd:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case zd:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Vd:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Hd:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case Gd:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case Wd:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case Xd:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case Yd:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case qd:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case $d:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case Zd:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case Jd:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case Kd:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case jd:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case Qd:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case tp:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case yh:case ep:case np:return Math.ceil(r/4)*Math.ceil(t/4)*16;case ey:case ip:return Math.ceil(r/4)*Math.ceil(t/4)*8;case rp:case sp:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function PT(r){switch(r){case Dr:case q0:return{byteLength:1,components:1};case ml:case $0:case Ml:return{byteLength:2,components:1};case Hp:case Gp:return{byteLength:2,components:4};case Qs:case Vp:case rr:return{byteLength:4,components:1};case Z0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}function IT(r,t,e,n,i,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ge,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,S){return f?new OffscreenCanvas(I,S):Mh("canvas")}function _(I,S,k){let nt=1,ot=Lt(I);if((ot.width>k||ot.height>k)&&(nt=k/Math.max(ot.width,ot.height)),nt<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let et=Math.floor(nt*ot.width),wt=Math.floor(nt*ot.height);u===void 0&&(u=g(et,wt));let yt=S?g(et,wt):u;return yt.width=et,yt.height=wt,yt.getContext("2d").drawImage(I,0,0,et,wt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ot.width+"x"+ot.height+") to ("+et+"x"+wt+")."),yt}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ot.width+"x"+ot.height+")."),I;return I}function m(I){return I.generateMipmaps}function p(I){r.generateMipmap(I)}function w(I){return I.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?r.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function M(I,S,k,nt,ot=!1){if(I!==null){if(r[I]!==void 0)return r[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let et=S;if(S===r.RED&&(k===r.FLOAT&&(et=r.R32F),k===r.HALF_FLOAT&&(et=r.R16F),k===r.UNSIGNED_BYTE&&(et=r.R8)),S===r.RED_INTEGER&&(k===r.UNSIGNED_BYTE&&(et=r.R8UI),k===r.UNSIGNED_SHORT&&(et=r.R16UI),k===r.UNSIGNED_INT&&(et=r.R32UI),k===r.BYTE&&(et=r.R8I),k===r.SHORT&&(et=r.R16I),k===r.INT&&(et=r.R32I)),S===r.RG&&(k===r.FLOAT&&(et=r.RG32F),k===r.HALF_FLOAT&&(et=r.RG16F),k===r.UNSIGNED_BYTE&&(et=r.RG8)),S===r.RG_INTEGER&&(k===r.UNSIGNED_BYTE&&(et=r.RG8UI),k===r.UNSIGNED_SHORT&&(et=r.RG16UI),k===r.UNSIGNED_INT&&(et=r.RG32UI),k===r.BYTE&&(et=r.RG8I),k===r.SHORT&&(et=r.RG16I),k===r.INT&&(et=r.RG32I)),S===r.RGB_INTEGER&&(k===r.UNSIGNED_BYTE&&(et=r.RGB8UI),k===r.UNSIGNED_SHORT&&(et=r.RGB16UI),k===r.UNSIGNED_INT&&(et=r.RGB32UI),k===r.BYTE&&(et=r.RGB8I),k===r.SHORT&&(et=r.RGB16I),k===r.INT&&(et=r.RGB32I)),S===r.RGBA_INTEGER&&(k===r.UNSIGNED_BYTE&&(et=r.RGBA8UI),k===r.UNSIGNED_SHORT&&(et=r.RGBA16UI),k===r.UNSIGNED_INT&&(et=r.RGBA32UI),k===r.BYTE&&(et=r.RGBA8I),k===r.SHORT&&(et=r.RGBA16I),k===r.INT&&(et=r.RGBA32I)),S===r.RGB&&k===r.UNSIGNED_INT_5_9_9_9_REV&&(et=r.RGB9_E5),S===r.RGBA){let wt=ot?$h:Re.getTransfer(nt);k===r.FLOAT&&(et=r.RGBA32F),k===r.HALF_FLOAT&&(et=r.RGBA16F),k===r.UNSIGNED_BYTE&&(et=wt===Ue?r.SRGB8_ALPHA8:r.RGBA8),k===r.UNSIGNED_SHORT_4_4_4_4&&(et=r.RGBA4),k===r.UNSIGNED_SHORT_5_5_5_1&&(et=r.RGB5_A1)}return(et===r.R16F||et===r.R32F||et===r.RG16F||et===r.RG32F||et===r.RGBA16F||et===r.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function v(I,S){let k;return I?S===null||S===Qs||S===sa?k=r.DEPTH24_STENCIL8:S===rr?k=r.DEPTH32F_STENCIL8:S===ml&&(k=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Qs||S===sa?k=r.DEPTH_COMPONENT24:S===rr?k=r.DEPTH_COMPONENT32F:S===ml&&(k=r.DEPTH_COMPONENT16),k}function P(I,S){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==wi&&I.minFilter!==ir?Math.log2(Math.max(S.width,S.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?S.mipmaps.length:1}function A(I){let S=I.target;S.removeEventListener("dispose",A),T(S),S.isVideoTexture&&h.delete(S)}function E(I){let S=I.target;S.removeEventListener("dispose",E),y(S)}function T(I){let S=n.get(I);if(S.__webglInit===void 0)return;let k=I.source,nt=d.get(k);if(nt){let ot=nt[S.__cacheKey];ot.usedTimes--,ot.usedTimes===0&&b(I),Object.keys(nt).length===0&&d.delete(k)}n.remove(I)}function b(I){let S=n.get(I);r.deleteTexture(S.__webglTexture);let k=I.source,nt=d.get(k);delete nt[S.__cacheKey],o.memory.textures--}function y(I){let S=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(S.__webglFramebuffer[nt]))for(let ot=0;ot<S.__webglFramebuffer[nt].length;ot++)r.deleteFramebuffer(S.__webglFramebuffer[nt][ot]);else r.deleteFramebuffer(S.__webglFramebuffer[nt]);S.__webglDepthbuffer&&r.deleteRenderbuffer(S.__webglDepthbuffer[nt])}else{if(Array.isArray(S.__webglFramebuffer))for(let nt=0;nt<S.__webglFramebuffer.length;nt++)r.deleteFramebuffer(S.__webglFramebuffer[nt]);else r.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&r.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&r.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let nt=0;nt<S.__webglColorRenderbuffer.length;nt++)S.__webglColorRenderbuffer[nt]&&r.deleteRenderbuffer(S.__webglColorRenderbuffer[nt]);S.__webglDepthRenderbuffer&&r.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let k=I.textures;for(let nt=0,ot=k.length;nt<ot;nt++){let et=n.get(k[nt]);et.__webglTexture&&(r.deleteTexture(et.__webglTexture),o.memory.textures--),n.remove(k[nt])}n.remove(I)}let R=0;function N(){R=0}function G(){let I=R;return I>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+i.maxTextures),R+=1,I}function X(I){let S=[];return S.push(I.wrapS),S.push(I.wrapT),S.push(I.wrapR||0),S.push(I.magFilter),S.push(I.minFilter),S.push(I.anisotropy),S.push(I.internalFormat),S.push(I.format),S.push(I.type),S.push(I.generateMipmaps),S.push(I.premultiplyAlpha),S.push(I.flipY),S.push(I.unpackAlignment),S.push(I.colorSpace),S.join()}function K(I,S){let k=n.get(I);if(I.isVideoTexture&&Rt(I),I.isRenderTargetTexture===!1&&I.version>0&&k.__version!==I.version){let nt=I.image;if(nt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(k,I,S);return}}e.bindTexture(r.TEXTURE_2D,k.__webglTexture,r.TEXTURE0+S)}function z(I,S){let k=n.get(I);if(I.version>0&&k.__version!==I.version){j(k,I,S);return}e.bindTexture(r.TEXTURE_2D_ARRAY,k.__webglTexture,r.TEXTURE0+S)}function Z(I,S){let k=n.get(I);if(I.version>0&&k.__version!==I.version){j(k,I,S);return}e.bindTexture(r.TEXTURE_3D,k.__webglTexture,r.TEXTURE0+S)}function $(I,S){let k=n.get(I);if(I.version>0&&k.__version!==I.version){at(k,I,S);return}e.bindTexture(r.TEXTURE_CUBE_MAP,k.__webglTexture,r.TEXTURE0+S)}let tt={[Dd]:r.REPEAT,[Ks]:r.CLAMP_TO_EDGE,[Ld]:r.MIRRORED_REPEAT},L={[wi]:r.NEAREST,[Pb]:r.NEAREST_MIPMAP_NEAREST,[Bc]:r.NEAREST_MIPMAP_LINEAR,[ir]:r.LINEAR,[Bf]:r.LINEAR_MIPMAP_NEAREST,[js]:r.LINEAR_MIPMAP_LINEAR},bt={[Nb]:r.NEVER,[zb]:r.ALWAYS,[Ub]:r.LESS,[iy]:r.LEQUAL,[Ob]:r.EQUAL,[Bb]:r.GEQUAL,[Fb]:r.GREATER,[kb]:r.NOTEQUAL};function kt(I,S){if(S.type===rr&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===ir||S.magFilter===Bf||S.magFilter===Bc||S.magFilter===js||S.minFilter===ir||S.minFilter===Bf||S.minFilter===Bc||S.minFilter===js)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(I,r.TEXTURE_WRAP_S,tt[S.wrapS]),r.texParameteri(I,r.TEXTURE_WRAP_T,tt[S.wrapT]),(I===r.TEXTURE_3D||I===r.TEXTURE_2D_ARRAY)&&r.texParameteri(I,r.TEXTURE_WRAP_R,tt[S.wrapR]),r.texParameteri(I,r.TEXTURE_MAG_FILTER,L[S.magFilter]),r.texParameteri(I,r.TEXTURE_MIN_FILTER,L[S.minFilter]),S.compareFunction&&(r.texParameteri(I,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(I,r.TEXTURE_COMPARE_FUNC,bt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===wi||S.minFilter!==Bc&&S.minFilter!==js||S.type===rr&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let k=t.get("EXT_texture_filter_anisotropic");r.texParameterf(I,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Kt(I,S){let k=!1;I.__webglInit===void 0&&(I.__webglInit=!0,S.addEventListener("dispose",A));let nt=S.source,ot=d.get(nt);ot===void 0&&(ot={},d.set(nt,ot));let et=X(S);if(et!==I.__cacheKey){ot[et]===void 0&&(ot[et]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,k=!0),ot[et].usedTimes++;let wt=ot[I.__cacheKey];wt!==void 0&&(ot[I.__cacheKey].usedTimes--,wt.usedTimes===0&&b(S)),I.__cacheKey=et,I.__webglTexture=ot[et].texture}return k}function j(I,S,k){let nt=r.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(nt=r.TEXTURE_2D_ARRAY),S.isData3DTexture&&(nt=r.TEXTURE_3D);let ot=Kt(I,S),et=S.source;e.bindTexture(nt,I.__webglTexture,r.TEXTURE0+k);let wt=n.get(et);if(et.version!==wt.__version||ot===!0){e.activeTexture(r.TEXTURE0+k);let yt=Re.getPrimaries(Re.workingColorSpace),Tt=S.colorSpace===cs?null:Re.getPrimaries(S.colorSpace),re=S.colorSpace===cs||yt===Tt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,S.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,S.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);let pt=_(S.image,!1,i.maxTextureSize);pt=ee(S,pt);let _t=s.convert(S.format,S.colorSpace),$t=s.convert(S.type),Xt=M(S.internalFormat,_t,$t,S.colorSpace,S.isVideoTexture);kt(nt,S);let Ct,oe=S.mipmaps,Qt=S.isVideoTexture!==!0,he=wt.__version===void 0||ot===!0,U=et.dataReady,mt=P(S,pt);if(S.isDepthTexture)Xt=v(S.format===oa,S.type),he&&(Qt?e.texStorage2D(r.TEXTURE_2D,1,Xt,pt.width,pt.height):e.texImage2D(r.TEXTURE_2D,0,Xt,pt.width,pt.height,0,_t,$t,null));else if(S.isDataTexture)if(oe.length>0){Qt&&he&&e.texStorage2D(r.TEXTURE_2D,mt,Xt,oe[0].width,oe[0].height);for(let Q=0,it=oe.length;Q<it;Q++)Ct=oe[Q],Qt?U&&e.texSubImage2D(r.TEXTURE_2D,Q,0,0,Ct.width,Ct.height,_t,$t,Ct.data):e.texImage2D(r.TEXTURE_2D,Q,Xt,Ct.width,Ct.height,0,_t,$t,Ct.data);S.generateMipmaps=!1}else Qt?(he&&e.texStorage2D(r.TEXTURE_2D,mt,Xt,pt.width,pt.height),U&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,pt.width,pt.height,_t,$t,pt.data)):e.texImage2D(r.TEXTURE_2D,0,Xt,pt.width,pt.height,0,_t,$t,pt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Qt&&he&&e.texStorage3D(r.TEXTURE_2D_ARRAY,mt,Xt,oe[0].width,oe[0].height,pt.depth);for(let Q=0,it=oe.length;Q<it;Q++)if(Ct=oe[Q],S.format!==Gi)if(_t!==null)if(Qt){if(U)if(S.layerUpdates.size>0){let Mt=N0(Ct.width,Ct.height,S.format,S.type);for(let xt of S.layerUpdates){let Gt=Ct.data.subarray(xt*Mt/Ct.data.BYTES_PER_ELEMENT,(xt+1)*Mt/Ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Q,0,0,xt,Ct.width,Ct.height,1,_t,Gt)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Q,0,0,0,Ct.width,Ct.height,pt.depth,_t,Ct.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,Q,Xt,Ct.width,Ct.height,pt.depth,0,Ct.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Qt?U&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,Q,0,0,0,Ct.width,Ct.height,pt.depth,_t,$t,Ct.data):e.texImage3D(r.TEXTURE_2D_ARRAY,Q,Xt,Ct.width,Ct.height,pt.depth,0,_t,$t,Ct.data)}else{Qt&&he&&e.texStorage2D(r.TEXTURE_2D,mt,Xt,oe[0].width,oe[0].height);for(let Q=0,it=oe.length;Q<it;Q++)Ct=oe[Q],S.format!==Gi?_t!==null?Qt?U&&e.compressedTexSubImage2D(r.TEXTURE_2D,Q,0,0,Ct.width,Ct.height,_t,Ct.data):e.compressedTexImage2D(r.TEXTURE_2D,Q,Xt,Ct.width,Ct.height,0,Ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Qt?U&&e.texSubImage2D(r.TEXTURE_2D,Q,0,0,Ct.width,Ct.height,_t,$t,Ct.data):e.texImage2D(r.TEXTURE_2D,Q,Xt,Ct.width,Ct.height,0,_t,$t,Ct.data)}else if(S.isDataArrayTexture)if(Qt){if(he&&e.texStorage3D(r.TEXTURE_2D_ARRAY,mt,Xt,pt.width,pt.height,pt.depth),U)if(S.layerUpdates.size>0){let Q=N0(pt.width,pt.height,S.format,S.type);for(let it of S.layerUpdates){let Mt=pt.data.subarray(it*Q/pt.data.BYTES_PER_ELEMENT,(it+1)*Q/pt.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,it,pt.width,pt.height,1,_t,$t,Mt)}S.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,pt.width,pt.height,pt.depth,_t,$t,pt.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,Xt,pt.width,pt.height,pt.depth,0,_t,$t,pt.data);else if(S.isData3DTexture)Qt?(he&&e.texStorage3D(r.TEXTURE_3D,mt,Xt,pt.width,pt.height,pt.depth),U&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,pt.width,pt.height,pt.depth,_t,$t,pt.data)):e.texImage3D(r.TEXTURE_3D,0,Xt,pt.width,pt.height,pt.depth,0,_t,$t,pt.data);else if(S.isFramebufferTexture){if(he)if(Qt)e.texStorage2D(r.TEXTURE_2D,mt,Xt,pt.width,pt.height);else{let Q=pt.width,it=pt.height;for(let Mt=0;Mt<mt;Mt++)e.texImage2D(r.TEXTURE_2D,Mt,Xt,Q,it,0,_t,$t,null),Q>>=1,it>>=1}}else if(oe.length>0){if(Qt&&he){let Q=Lt(oe[0]);e.texStorage2D(r.TEXTURE_2D,mt,Xt,Q.width,Q.height)}for(let Q=0,it=oe.length;Q<it;Q++)Ct=oe[Q],Qt?U&&e.texSubImage2D(r.TEXTURE_2D,Q,0,0,_t,$t,Ct):e.texImage2D(r.TEXTURE_2D,Q,Xt,_t,$t,Ct);S.generateMipmaps=!1}else if(Qt){if(he){let Q=Lt(pt);e.texStorage2D(r.TEXTURE_2D,mt,Xt,Q.width,Q.height)}U&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,_t,$t,pt)}else e.texImage2D(r.TEXTURE_2D,0,Xt,_t,$t,pt);m(S)&&p(nt),wt.__version=et.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function at(I,S,k){if(S.image.length!==6)return;let nt=Kt(I,S),ot=S.source;e.bindTexture(r.TEXTURE_CUBE_MAP,I.__webglTexture,r.TEXTURE0+k);let et=n.get(ot);if(ot.version!==et.__version||nt===!0){e.activeTexture(r.TEXTURE0+k);let wt=Re.getPrimaries(Re.workingColorSpace),yt=S.colorSpace===cs?null:Re.getPrimaries(S.colorSpace),Tt=S.colorSpace===cs||wt===yt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,S.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,S.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);let re=S.isCompressedTexture||S.image[0].isCompressedTexture,pt=S.image[0]&&S.image[0].isDataTexture,_t=[];for(let it=0;it<6;it++)!re&&!pt?_t[it]=_(S.image[it],!0,i.maxCubemapSize):_t[it]=pt?S.image[it].image:S.image[it],_t[it]=ee(S,_t[it]);let $t=_t[0],Xt=s.convert(S.format,S.colorSpace),Ct=s.convert(S.type),oe=M(S.internalFormat,Xt,Ct,S.colorSpace),Qt=S.isVideoTexture!==!0,he=et.__version===void 0||nt===!0,U=ot.dataReady,mt=P(S,$t);kt(r.TEXTURE_CUBE_MAP,S);let Q;if(re){Qt&&he&&e.texStorage2D(r.TEXTURE_CUBE_MAP,mt,oe,$t.width,$t.height);for(let it=0;it<6;it++){Q=_t[it].mipmaps;for(let Mt=0;Mt<Q.length;Mt++){let xt=Q[Mt];S.format!==Gi?Xt!==null?Qt?U&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+it,Mt,0,0,xt.width,xt.height,Xt,xt.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+it,Mt,oe,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Qt?U&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+it,Mt,0,0,xt.width,xt.height,Xt,Ct,xt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+it,Mt,oe,xt.width,xt.height,0,Xt,Ct,xt.data)}}}else{if(Q=S.mipmaps,Qt&&he){Q.length>0&&mt++;let it=Lt(_t[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,mt,oe,it.width,it.height)}for(let it=0;it<6;it++)if(pt){Qt?U&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,_t[it].width,_t[it].height,Xt,Ct,_t[it].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,oe,_t[it].width,_t[it].height,0,Xt,Ct,_t[it].data);for(let Mt=0;Mt<Q.length;Mt++){let Gt=Q[Mt].image[it].image;Qt?U&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+it,Mt+1,0,0,Gt.width,Gt.height,Xt,Ct,Gt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+it,Mt+1,oe,Gt.width,Gt.height,0,Xt,Ct,Gt.data)}}else{Qt?U&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,Xt,Ct,_t[it]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,oe,Xt,Ct,_t[it]);for(let Mt=0;Mt<Q.length;Mt++){let xt=Q[Mt];Qt?U&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+it,Mt+1,0,0,Xt,Ct,xt.image[it]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+it,Mt+1,oe,Xt,Ct,xt.image[it])}}}m(S)&&p(r.TEXTURE_CUBE_MAP),et.__version=ot.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function ut(I,S,k,nt,ot,et){let wt=s.convert(k.format,k.colorSpace),yt=s.convert(k.type),Tt=M(k.internalFormat,wt,yt,k.colorSpace),re=n.get(S),pt=n.get(k);if(pt.__renderTarget=S,!re.__hasExternalTextures){let _t=Math.max(1,S.width>>et),$t=Math.max(1,S.height>>et);ot===r.TEXTURE_3D||ot===r.TEXTURE_2D_ARRAY?e.texImage3D(ot,et,Tt,_t,$t,S.depth,0,wt,yt,null):e.texImage2D(ot,et,Tt,_t,$t,0,wt,yt,null)}e.bindFramebuffer(r.FRAMEBUFFER,I),q(S)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,nt,ot,pt.__webglTexture,0,qt(S)):(ot===r.TEXTURE_2D||ot>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&ot<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,nt,ot,pt.__webglTexture,et),e.bindFramebuffer(r.FRAMEBUFFER,null)}function st(I,S,k){if(r.bindRenderbuffer(r.RENDERBUFFER,I),S.depthBuffer){let nt=S.depthTexture,ot=nt&&nt.isDepthTexture?nt.type:null,et=v(S.stencilBuffer,ot),wt=S.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,yt=qt(S);q(S)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,yt,et,S.width,S.height):k?r.renderbufferStorageMultisample(r.RENDERBUFFER,yt,et,S.width,S.height):r.renderbufferStorage(r.RENDERBUFFER,et,S.width,S.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,wt,r.RENDERBUFFER,I)}else{let nt=S.textures;for(let ot=0;ot<nt.length;ot++){let et=nt[ot],wt=s.convert(et.format,et.colorSpace),yt=s.convert(et.type),Tt=M(et.internalFormat,wt,yt,et.colorSpace),re=qt(S);k&&q(S)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,re,Tt,S.width,S.height):q(S)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,re,Tt,S.width,S.height):r.renderbufferStorage(r.RENDERBUFFER,Tt,S.width,S.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Et(I,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,I),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let nt=n.get(S.depthTexture);nt.__renderTarget=S,(!nt.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),K(S.depthTexture,0);let ot=nt.__webglTexture,et=qt(S);if(S.depthTexture.format===Qo)q(S)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,ot,0,et):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,ot,0);else if(S.depthTexture.format===oa)q(S)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,ot,0,et):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,ot,0);else throw new Error("Unknown depthTexture format")}function Dt(I){let S=n.get(I),k=I.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==I.depthTexture){let nt=I.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),nt){let ot=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,nt.removeEventListener("dispose",ot)};nt.addEventListener("dispose",ot),S.__depthDisposeCallback=ot}S.__boundDepthTexture=nt}if(I.depthTexture&&!S.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");Et(S.__webglFramebuffer,I)}else if(k){S.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(r.FRAMEBUFFER,S.__webglFramebuffer[nt]),S.__webglDepthbuffer[nt]===void 0)S.__webglDepthbuffer[nt]=r.createRenderbuffer(),st(S.__webglDepthbuffer[nt],I,!1);else{let ot=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,et=S.__webglDepthbuffer[nt];r.bindRenderbuffer(r.RENDERBUFFER,et),r.framebufferRenderbuffer(r.FRAMEBUFFER,ot,r.RENDERBUFFER,et)}}else if(e.bindFramebuffer(r.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=r.createRenderbuffer(),st(S.__webglDepthbuffer,I,!1);else{let nt=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ot=S.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,ot),r.framebufferRenderbuffer(r.FRAMEBUFFER,nt,r.RENDERBUFFER,ot)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function Zt(I,S,k){let nt=n.get(I);S!==void 0&&ut(nt.__webglFramebuffer,I,I.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),k!==void 0&&Dt(I)}function Yt(I){let S=I.texture,k=n.get(I),nt=n.get(S);I.addEventListener("dispose",E);let ot=I.textures,et=I.isWebGLCubeRenderTarget===!0,wt=ot.length>1;if(wt||(nt.__webglTexture===void 0&&(nt.__webglTexture=r.createTexture()),nt.__version=S.version,o.memory.textures++),et){k.__webglFramebuffer=[];for(let yt=0;yt<6;yt++)if(S.mipmaps&&S.mipmaps.length>0){k.__webglFramebuffer[yt]=[];for(let Tt=0;Tt<S.mipmaps.length;Tt++)k.__webglFramebuffer[yt][Tt]=r.createFramebuffer()}else k.__webglFramebuffer[yt]=r.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){k.__webglFramebuffer=[];for(let yt=0;yt<S.mipmaps.length;yt++)k.__webglFramebuffer[yt]=r.createFramebuffer()}else k.__webglFramebuffer=r.createFramebuffer();if(wt)for(let yt=0,Tt=ot.length;yt<Tt;yt++){let re=n.get(ot[yt]);re.__webglTexture===void 0&&(re.__webglTexture=r.createTexture(),o.memory.textures++)}if(I.samples>0&&q(I)===!1){k.__webglMultisampledFramebuffer=r.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let yt=0;yt<ot.length;yt++){let Tt=ot[yt];k.__webglColorRenderbuffer[yt]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,k.__webglColorRenderbuffer[yt]);let re=s.convert(Tt.format,Tt.colorSpace),pt=s.convert(Tt.type),_t=M(Tt.internalFormat,re,pt,Tt.colorSpace,I.isXRRenderTarget===!0),$t=qt(I);r.renderbufferStorageMultisample(r.RENDERBUFFER,$t,_t,I.width,I.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+yt,r.RENDERBUFFER,k.__webglColorRenderbuffer[yt])}r.bindRenderbuffer(r.RENDERBUFFER,null),I.depthBuffer&&(k.__webglDepthRenderbuffer=r.createRenderbuffer(),st(k.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(et){e.bindTexture(r.TEXTURE_CUBE_MAP,nt.__webglTexture),kt(r.TEXTURE_CUBE_MAP,S);for(let yt=0;yt<6;yt++)if(S.mipmaps&&S.mipmaps.length>0)for(let Tt=0;Tt<S.mipmaps.length;Tt++)ut(k.__webglFramebuffer[yt][Tt],I,S,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Tt);else ut(k.__webglFramebuffer[yt],I,S,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0);m(S)&&p(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(wt){for(let yt=0,Tt=ot.length;yt<Tt;yt++){let re=ot[yt],pt=n.get(re);e.bindTexture(r.TEXTURE_2D,pt.__webglTexture),kt(r.TEXTURE_2D,re),ut(k.__webglFramebuffer,I,re,r.COLOR_ATTACHMENT0+yt,r.TEXTURE_2D,0),m(re)&&p(r.TEXTURE_2D)}e.unbindTexture()}else{let yt=r.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(yt=I.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(yt,nt.__webglTexture),kt(yt,S),S.mipmaps&&S.mipmaps.length>0)for(let Tt=0;Tt<S.mipmaps.length;Tt++)ut(k.__webglFramebuffer[Tt],I,S,r.COLOR_ATTACHMENT0,yt,Tt);else ut(k.__webglFramebuffer,I,S,r.COLOR_ATTACHMENT0,yt,0);m(S)&&p(yt),e.unbindTexture()}I.depthBuffer&&Dt(I)}function Ut(I){let S=I.textures;for(let k=0,nt=S.length;k<nt;k++){let ot=S[k];if(m(ot)){let et=w(I),wt=n.get(ot).__webglTexture;e.bindTexture(et,wt),p(et),e.unbindTexture()}}}let Bt=[],O=[];function se(I){if(I.samples>0){if(q(I)===!1){let S=I.textures,k=I.width,nt=I.height,ot=r.COLOR_BUFFER_BIT,et=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,wt=n.get(I),yt=S.length>1;if(yt)for(let Tt=0;Tt<S.length;Tt++)e.bindFramebuffer(r.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Tt,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,wt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Tt,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let Tt=0;Tt<S.length;Tt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ot|=r.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ot|=r.STENCIL_BUFFER_BIT)),yt){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,wt.__webglColorRenderbuffer[Tt]);let re=n.get(S[Tt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,re,0)}r.blitFramebuffer(0,0,k,nt,0,0,k,nt,ot,r.NEAREST),l===!0&&(Bt.length=0,O.length=0,Bt.push(r.COLOR_ATTACHMENT0+Tt),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Bt.push(et),O.push(et),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,O)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Bt))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),yt)for(let Tt=0;Tt<S.length;Tt++){e.bindFramebuffer(r.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Tt,r.RENDERBUFFER,wt.__webglColorRenderbuffer[Tt]);let re=n.get(S[Tt]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,wt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Tt,r.TEXTURE_2D,re,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let S=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[S])}}}function qt(I){return Math.min(i.maxSamples,I.samples)}function q(I){let S=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Rt(I){let S=o.render.frame;h.get(I)!==S&&(h.set(I,S),I.update())}function ee(I,S){let k=I.colorSpace,nt=I.format,ot=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||k!==ha&&k!==cs&&(Re.getTransfer(k)===Ue?(nt!==Gi||ot!==Dr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),S}function Lt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=G,this.resetTextureUnits=N,this.setTexture2D=K,this.setTexture2DArray=z,this.setTexture3D=Z,this.setTextureCube=$,this.rebindTextures=Zt,this.setupRenderTarget=Yt,this.updateRenderTargetMipmap=Ut,this.updateMultisampleRenderTarget=se,this.setupDepthRenderbuffer=Dt,this.setupFrameBufferTexture=ut,this.useMultisampledRTT=q}function DT(r,t){function e(n,i=cs){let s,o=Re.getTransfer(i);if(n===Dr)return r.UNSIGNED_BYTE;if(n===Hp)return r.UNSIGNED_SHORT_4_4_4_4;if(n===Gp)return r.UNSIGNED_SHORT_5_5_5_1;if(n===Z0)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===q0)return r.BYTE;if(n===$0)return r.SHORT;if(n===ml)return r.UNSIGNED_SHORT;if(n===Vp)return r.INT;if(n===Qs)return r.UNSIGNED_INT;if(n===rr)return r.FLOAT;if(n===Ml)return r.HALF_FLOAT;if(n===J0)return r.ALPHA;if(n===K0)return r.RGB;if(n===Gi)return r.RGBA;if(n===j0)return r.LUMINANCE;if(n===Q0)return r.LUMINANCE_ALPHA;if(n===Qo)return r.DEPTH_COMPONENT;if(n===oa)return r.DEPTH_STENCIL;if(n===Wp)return r.RED;if(n===Xp)return r.RED_INTEGER;if(n===ty)return r.RG;if(n===Yp)return r.RG_INTEGER;if(n===qp)return r.RGBA_INTEGER;if(n===ph||n===mh||n===gh||n===_h)if(o===Ue)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===ph)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===mh)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===gh)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===_h)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===ph)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===mh)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===gh)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===_h)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Nd||n===Ud||n===Od||n===Fd)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Nd)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ud)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Od)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Fd)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===kd||n===Bd||n===zd)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===kd||n===Bd)return o===Ue?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===zd)return o===Ue?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Vd||n===Hd||n===Gd||n===Wd||n===Xd||n===Yd||n===qd||n===$d||n===Zd||n===Jd||n===Kd||n===jd||n===Qd||n===tp)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Vd)return o===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Hd)return o===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Gd)return o===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Wd)return o===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Xd)return o===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Yd)return o===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===qd)return o===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===$d)return o===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Zd)return o===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Jd)return o===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Kd)return o===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===jd)return o===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Qd)return o===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===tp)return o===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===yh||n===ep||n===np)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===yh)return o===Ue?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ep)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===np)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ey||n===ip||n===rp||n===sp)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===yh)return s.COMPRESSED_RED_RGTC1_EXT;if(n===ip)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===rp)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===sp)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===sa?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}var Mp=class extends Bn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Wi=class extends mn{constructor(){super(),this.isGroup=!0,this.type="Group"}},LT={type:"move"},pl=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Wi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Wi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Wi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(LT)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Wi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},NT=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,UT=`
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

}`,wp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let i=new hi,s=t.properties.get(i);s.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ii({vertexShader:NT,fragmentShader:UT,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ge(new Ih(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Sp=class extends ms{constructor(t,e){super();let n=this,i=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,_=new wp,m=e.getContextAttributes(),p=null,w=null,M=[],v=[],P=new ge,A=null,E=new Bn;E.viewport=new Fe;let T=new Bn;T.viewport=new Fe;let b=[E,T],y=new Mp,R=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let at=M[j];return at===void 0&&(at=new pl,M[j]=at),at.getTargetRaySpace()},this.getControllerGrip=function(j){let at=M[j];return at===void 0&&(at=new pl,M[j]=at),at.getGripSpace()},this.getHand=function(j){let at=M[j];return at===void 0&&(at=new pl,M[j]=at),at.getHandSpace()};function G(j){let at=v.indexOf(j.inputSource);if(at===-1)return;let ut=M[at];ut!==void 0&&(ut.update(j.inputSource,j.frame,c||o),ut.dispatchEvent({type:j.type,data:j.inputSource}))}function X(){i.removeEventListener("select",G),i.removeEventListener("selectstart",G),i.removeEventListener("selectend",G),i.removeEventListener("squeeze",G),i.removeEventListener("squeezestart",G),i.removeEventListener("squeezeend",G),i.removeEventListener("end",X),i.removeEventListener("inputsourceschange",K);for(let j=0;j<M.length;j++){let at=v[j];at!==null&&(v[j]=null,M[j].disconnect(at))}R=null,N=null,_.reset(),t.setRenderTarget(p),f=null,d=null,u=null,i=null,w=null,Kt.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){s=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(j){if(i=j,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",G),i.addEventListener("selectstart",G),i.addEventListener("selectend",G),i.addEventListener("squeeze",G),i.addEventListener("squeezestart",G),i.addEventListener("squeezeend",G),i.addEventListener("end",X),i.addEventListener("inputsourceschange",K),m.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(P),i.renderState.layers===void 0){let at={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,e,at),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),w=new Lr(f.framebufferWidth,f.framebufferHeight,{format:Gi,type:Dr,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let at=null,ut=null,st=null;m.depth&&(st=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,at=m.stencil?oa:Qo,ut=m.stencil?sa:Qs);let Et={colorFormat:e.RGBA8,depthFormat:st,scaleFactor:s};u=new XRWebGLBinding(i,e),d=u.createProjectionLayer(Et),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),w=new Lr(d.textureWidth,d.textureHeight,{format:Gi,type:Dr,depthTexture:new Nh(d.textureWidth,d.textureHeight,ut,void 0,void 0,void 0,void 0,void 0,void 0,at),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Kt.setContext(i),Kt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function K(j){for(let at=0;at<j.removed.length;at++){let ut=j.removed[at],st=v.indexOf(ut);st>=0&&(v[st]=null,M[st].disconnect(ut))}for(let at=0;at<j.added.length;at++){let ut=j.added[at],st=v.indexOf(ut);if(st===-1){for(let Dt=0;Dt<M.length;Dt++)if(Dt>=v.length){v.push(ut),st=Dt;break}else if(v[Dt]===null){v[Dt]=ut,st=Dt;break}if(st===-1)break}let Et=M[st];Et&&Et.connect(ut)}}let z=new H,Z=new H;function $(j,at,ut){z.setFromMatrixPosition(at.matrixWorld),Z.setFromMatrixPosition(ut.matrixWorld);let st=z.distanceTo(Z),Et=at.projectionMatrix.elements,Dt=ut.projectionMatrix.elements,Zt=Et[14]/(Et[10]-1),Yt=Et[14]/(Et[10]+1),Ut=(Et[9]+1)/Et[5],Bt=(Et[9]-1)/Et[5],O=(Et[8]-1)/Et[0],se=(Dt[8]+1)/Dt[0],qt=Zt*O,q=Zt*se,Rt=st/(-O+se),ee=Rt*-O;if(at.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(ee),j.translateZ(Rt),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),Et[10]===-1)j.projectionMatrix.copy(at.projectionMatrix),j.projectionMatrixInverse.copy(at.projectionMatrixInverse);else{let Lt=Zt+Rt,I=Yt+Rt,S=qt-ee,k=q+(st-ee),nt=Ut*Yt/I*Lt,ot=Bt*Yt/I*Lt;j.projectionMatrix.makePerspective(S,k,nt,ot,Lt,I),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function tt(j,at){at===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(at.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(i===null)return;let at=j.near,ut=j.far;_.texture!==null&&(_.depthNear>0&&(at=_.depthNear),_.depthFar>0&&(ut=_.depthFar)),y.near=T.near=E.near=at,y.far=T.far=E.far=ut,(R!==y.near||N!==y.far)&&(i.updateRenderState({depthNear:y.near,depthFar:y.far}),R=y.near,N=y.far),E.layers.mask=j.layers.mask|2,T.layers.mask=j.layers.mask|4,y.layers.mask=E.layers.mask|T.layers.mask;let st=j.parent,Et=y.cameras;tt(y,st);for(let Dt=0;Dt<Et.length;Dt++)tt(Et[Dt],st);Et.length===2?$(y,E,T):y.projectionMatrix.copy(E.projectionMatrix),L(j,y,st)};function L(j,at,ut){ut===null?j.matrix.copy(at.matrixWorld):(j.matrix.copy(ut.matrixWorld),j.matrix.invert(),j.matrix.multiply(at.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(at.projectionMatrix),j.projectionMatrixInverse.copy(at.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=lp*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(j){l=j,d!==null&&(d.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(y)};let bt=null;function kt(j,at){if(h=at.getViewerPose(c||o),g=at,h!==null){let ut=h.views;f!==null&&(t.setRenderTargetFramebuffer(w,f.framebuffer),t.setRenderTarget(w));let st=!1;ut.length!==y.cameras.length&&(y.cameras.length=0,st=!0);for(let Dt=0;Dt<ut.length;Dt++){let Zt=ut[Dt],Yt=null;if(f!==null)Yt=f.getViewport(Zt);else{let Bt=u.getViewSubImage(d,Zt);Yt=Bt.viewport,Dt===0&&(t.setRenderTargetTextures(w,Bt.colorTexture,d.ignoreDepthValues?void 0:Bt.depthStencilTexture),t.setRenderTarget(w))}let Ut=b[Dt];Ut===void 0&&(Ut=new Bn,Ut.layers.enable(Dt),Ut.viewport=new Fe,b[Dt]=Ut),Ut.matrix.fromArray(Zt.transform.matrix),Ut.matrix.decompose(Ut.position,Ut.quaternion,Ut.scale),Ut.projectionMatrix.fromArray(Zt.projectionMatrix),Ut.projectionMatrixInverse.copy(Ut.projectionMatrix).invert(),Ut.viewport.set(Yt.x,Yt.y,Yt.width,Yt.height),Dt===0&&(y.matrix.copy(Ut.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),st===!0&&y.cameras.push(Ut)}let Et=i.enabledFeatures;if(Et&&Et.includes("depth-sensing")){let Dt=u.getDepthInformation(ut[0]);Dt&&Dt.isValid&&Dt.texture&&_.init(t,Dt,i.renderState)}}for(let ut=0;ut<M.length;ut++){let st=v[ut],Et=M[ut];st!==null&&Et!==void 0&&Et.update(st,at,c||o)}bt&&bt(j,at),at.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:at}),g=null}let Kt=new ay;Kt.setAnimationLoop(kt),this.setAnimationLoop=function(j){bt=j},this.dispose=function(){}}},qs=new sr,OT=new ke;function FT(r,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,oy(r)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,w,M,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,v)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),_(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,w,M):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===zn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===zn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let w=t.get(p),M=w.envMap,v=w.envMapRotation;M&&(m.envMap.value=M,qs.copy(v),qs.x*=-1,qs.y*=-1,qs.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(qs.y*=-1,qs.z*=-1),m.envMapRotation.value.setFromMatrix4(OT.makeRotationFromEuler(qs)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,w,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*w,m.scale.value=M*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,w){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===zn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let w=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function kT(r,t,e,n){let i={},s={},o=[],a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,M){let v=M.program;n.uniformBlockBinding(w,v)}function c(w,M){let v=i[w.id];v===void 0&&(g(w),v=h(w),i[w.id]=v,w.addEventListener("dispose",m));let P=M.program;n.updateUBOMapping(w,P);let A=t.render.frame;s[w.id]!==A&&(d(w),s[w.id]=A)}function h(w){let M=u();w.__bindingPointIndex=M;let v=r.createBuffer(),P=w.__size,A=w.usage;return r.bindBuffer(r.UNIFORM_BUFFER,v),r.bufferData(r.UNIFORM_BUFFER,P,A),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,M,v),v}function u(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(w){let M=i[w.id],v=w.uniforms,P=w.__cache;r.bindBuffer(r.UNIFORM_BUFFER,M);for(let A=0,E=v.length;A<E;A++){let T=Array.isArray(v[A])?v[A]:[v[A]];for(let b=0,y=T.length;b<y;b++){let R=T[b];if(f(R,A,b,P)===!0){let N=R.__offset,G=Array.isArray(R.value)?R.value:[R.value],X=0;for(let K=0;K<G.length;K++){let z=G[K],Z=_(z);typeof z=="number"||typeof z=="boolean"?(R.__data[0]=z,r.bufferSubData(r.UNIFORM_BUFFER,N+X,R.__data)):z.isMatrix3?(R.__data[0]=z.elements[0],R.__data[1]=z.elements[1],R.__data[2]=z.elements[2],R.__data[3]=0,R.__data[4]=z.elements[3],R.__data[5]=z.elements[4],R.__data[6]=z.elements[5],R.__data[7]=0,R.__data[8]=z.elements[6],R.__data[9]=z.elements[7],R.__data[10]=z.elements[8],R.__data[11]=0):(z.toArray(R.__data,X),X+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,N,R.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function f(w,M,v,P){let A=w.value,E=M+"_"+v;if(P[E]===void 0)return typeof A=="number"||typeof A=="boolean"?P[E]=A:P[E]=A.clone(),!0;{let T=P[E];if(typeof A=="number"||typeof A=="boolean"){if(T!==A)return P[E]=A,!0}else if(T.equals(A)===!1)return T.copy(A),!0}return!1}function g(w){let M=w.uniforms,v=0,P=16;for(let E=0,T=M.length;E<T;E++){let b=Array.isArray(M[E])?M[E]:[M[E]];for(let y=0,R=b.length;y<R;y++){let N=b[y],G=Array.isArray(N.value)?N.value:[N.value];for(let X=0,K=G.length;X<K;X++){let z=G[X],Z=_(z),$=v%P,tt=$%Z.boundary,L=$+tt;v+=tt,L!==0&&P-L<Z.storage&&(v+=P-L),N.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=v,v+=Z.storage}}}let A=v%P;return A>0&&(v+=P-A),w.__size=v,w.__cache={},this}function _(w){let M={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(M.boundary=4,M.storage=4):w.isVector2?(M.boundary=8,M.storage=8):w.isVector3||w.isColor?(M.boundary=16,M.storage=12):w.isVector4?(M.boundary=16,M.storage=16):w.isMatrix3?(M.boundary=48,M.storage=48):w.isMatrix4?(M.boundary=64,M.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),M}function m(w){let M=w.target;M.removeEventListener("dispose",m);let v=o.indexOf(M.__bindingPointIndex);o.splice(v,1),r.deleteBuffer(i[M.id]),delete i[M.id],delete s[M.id]}function p(){for(let w in i)r.deleteBuffer(i[w]);o=[],i={},s={}}return{bind:l,update:c,dispose:p}}var Uh=class{constructor(t={}){let{canvas:e=Hb(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),_=new Int32Array(4),m=null,p=null,w=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=li,this.toneMapping=fs,this.toneMappingExposure=1;let v=this,P=!1,A=0,E=0,T=null,b=-1,y=null,R=new Fe,N=new Fe,G=null,X=new jt(0),K=0,z=e.width,Z=e.height,$=1,tt=null,L=null,bt=new Fe(0,0,z,Z),kt=new Fe(0,0,z,Z),Kt=!1,j=new gl,at=!1,ut=!1,st=new ke,Et=new ke,Dt=new H,Zt=new Fe,Yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ut=!1;function Bt(){return T===null?$:1}let O=n;function se(x,D){return e.getContext(x,D)}try{let x={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",it,!1),e.addEventListener("webglcontextrestored",Mt,!1),e.addEventListener("webglcontextcreationerror",xt,!1),O===null){let D="webgl2";if(O=se(D,x),O===null)throw se(D)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(x){throw console.error("THREE.WebGLRenderer: "+x.message),x}let qt,q,Rt,ee,Lt,I,S,k,nt,ot,et,wt,yt,Tt,re,pt,_t,$t,Xt,Ct,oe,Qt,he,U;function mt(){qt=new tS(O),qt.init(),Qt=new DT(O,qt),q=new $w(O,qt,t,Qt),Rt=new RT(O,qt),q.reverseDepthBuffer&&d&&Rt.buffers.depth.setReversed(!0),ee=new iS(O),Lt=new gT,I=new IT(O,qt,Rt,Lt,q,Qt,ee),S=new Jw(v),k=new Qw(v),nt=new hM(O),he=new Yw(O,nt),ot=new eS(O,nt,ee,he),et=new sS(O,ot,nt,ee),Xt=new rS(O,q,I),pt=new Zw(Lt),wt=new mT(v,S,k,qt,q,he,pt),yt=new FT(v,Lt),Tt=new yT,re=new ST(qt),$t=new Xw(v,S,k,Rt,et,f,l),_t=new AT(v,et,q),U=new kT(O,ee,q,Rt),Ct=new qw(O,qt,ee),oe=new nS(O,qt,ee),ee.programs=wt.programs,v.capabilities=q,v.extensions=qt,v.properties=Lt,v.renderLists=Tt,v.shadowMap=_t,v.state=Rt,v.info=ee}mt();let Q=new Sp(v,O);this.xr=Q,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let x=qt.get("WEBGL_lose_context");x&&x.loseContext()},this.forceContextRestore=function(){let x=qt.get("WEBGL_lose_context");x&&x.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(x){x!==void 0&&($=x,this.setSize(z,Z,!1))},this.getSize=function(x){return x.set(z,Z)},this.setSize=function(x,D,F=!0){if(Q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=x,Z=D,e.width=Math.floor(x*$),e.height=Math.floor(D*$),F===!0&&(e.style.width=x+"px",e.style.height=D+"px"),this.setViewport(0,0,x,D)},this.getDrawingBufferSize=function(x){return x.set(z*$,Z*$).floor()},this.setDrawingBufferSize=function(x,D,F){z=x,Z=D,$=F,e.width=Math.floor(x*F),e.height=Math.floor(D*F),this.setViewport(0,0,x,D)},this.getCurrentViewport=function(x){return x.copy(R)},this.getViewport=function(x){return x.copy(bt)},this.setViewport=function(x,D,F,W){x.isVector4?bt.set(x.x,x.y,x.z,x.w):bt.set(x,D,F,W),Rt.viewport(R.copy(bt).multiplyScalar($).round())},this.getScissor=function(x){return x.copy(kt)},this.setScissor=function(x,D,F,W){x.isVector4?kt.set(x.x,x.y,x.z,x.w):kt.set(x,D,F,W),Rt.scissor(N.copy(kt).multiplyScalar($).round())},this.getScissorTest=function(){return Kt},this.setScissorTest=function(x){Rt.setScissorTest(Kt=x)},this.setOpaqueSort=function(x){tt=x},this.setTransparentSort=function(x){L=x},this.getClearColor=function(x){return x.copy($t.getClearColor())},this.setClearColor=function(){$t.setClearColor.apply($t,arguments)},this.getClearAlpha=function(){return $t.getClearAlpha()},this.setClearAlpha=function(){$t.setClearAlpha.apply($t,arguments)},this.clear=function(x=!0,D=!0,F=!0){let W=0;if(x){let V=!1;if(T!==null){let lt=T.texture.format;V=lt===qp||lt===Yp||lt===Xp}if(V){let lt=T.texture.type,rt=lt===Dr||lt===Qs||lt===ml||lt===sa||lt===Hp||lt===Gp,dt=$t.getClearColor(),vt=$t.getClearAlpha(),Ft=dt.r,Jt=dt.g,Pt=dt.b;rt?(g[0]=Ft,g[1]=Jt,g[2]=Pt,g[3]=vt,O.clearBufferuiv(O.COLOR,0,g)):(_[0]=Ft,_[1]=Jt,_[2]=Pt,_[3]=vt,O.clearBufferiv(O.COLOR,0,_))}else W|=O.COLOR_BUFFER_BIT}D&&(W|=O.DEPTH_BUFFER_BIT),F&&(W|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",it,!1),e.removeEventListener("webglcontextrestored",Mt,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),Tt.dispose(),re.dispose(),Lt.dispose(),S.dispose(),k.dispose(),et.dispose(),he.dispose(),U.dispose(),wt.dispose(),Q.dispose(),Q.removeEventListener("sessionstart",At),Q.removeEventListener("sessionend",te),zt.stop()};function it(x){x.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function Mt(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;let x=ee.autoReset,D=_t.enabled,F=_t.autoUpdate,W=_t.needsUpdate,V=_t.type;mt(),ee.autoReset=x,_t.enabled=D,_t.autoUpdate=F,_t.needsUpdate=W,_t.type=V}function xt(x){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function Gt(x){let D=x.target;D.removeEventListener("dispose",Gt),Me(D)}function Me(x){Pe(x),Lt.remove(x)}function Pe(x){let D=Lt.get(x).programs;D!==void 0&&(D.forEach(function(F){wt.releaseProgram(F)}),x.isShaderMaterial&&wt.releaseShaderCache(x))}this.renderBufferDirect=function(x,D,F,W,V,lt){D===null&&(D=Yt);let rt=V.isMesh&&V.matrixWorld.determinant()<0,dt=C(x,D,F,W,V);Rt.setMaterial(W,rt);let vt=F.index,Ft=1;if(W.wireframe===!0){if(vt=ot.getWireframeAttribute(F),vt===void 0)return;Ft=2}let Jt=F.drawRange,Pt=F.attributes.position,ne=Jt.start*Ft,xe=(Jt.start+Jt.count)*Ft;lt!==null&&(ne=Math.max(ne,lt.start*Ft),xe=Math.min(xe,(lt.start+lt.count)*Ft)),vt!==null?(ne=Math.max(ne,0),xe=Math.min(xe,vt.count)):Pt!=null&&(ne=Math.max(ne,0),xe=Math.min(xe,Pt.count));let Vt=xe-ne;if(Vt<0||Vt===1/0)return;he.setup(V,W,dt,F,vt);let pe,fe=Ct;if(vt!==null&&(pe=nt.get(vt),fe=oe,fe.setIndex(pe)),V.isMesh)W.wireframe===!0?(Rt.setLineWidth(W.wireframeLinewidth*Bt()),fe.setMode(O.LINES)):fe.setMode(O.TRIANGLES);else if(V.isLine){let J=W.linewidth;J===void 0&&(J=1),Rt.setLineWidth(J*Bt()),V.isLineSegments?fe.setMode(O.LINES):V.isLineLoop?fe.setMode(O.LINE_LOOP):fe.setMode(O.LINE_STRIP)}else V.isPoints?fe.setMode(O.POINTS):V.isSprite&&fe.setMode(O.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)fe.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(qt.get("WEBGL_multi_draw"))fe.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let J=V._multiDrawStarts,ht=V._multiDrawCounts,ct=V._multiDrawCount,Ot=vt?nt.get(vt).bytesPerElement:1,ie=Lt.get(W).currentProgram.getUniforms();for(let ce=0;ce<ct;ce++)ie.setValue(O,"_gl_DrawID",ce),fe.render(J[ce]/Ot,ht[ce])}else if(V.isInstancedMesh)fe.renderInstances(ne,Vt,V.count);else if(F.isInstancedBufferGeometry){let J=F._maxInstanceCount!==void 0?F._maxInstanceCount:1/0,ht=Math.min(F.instanceCount,J);fe.renderInstances(ne,Vt,ht)}else fe.render(ne,Vt)};function St(x,D,F){x.transparent===!0&&x.side===Rr&&x.forceSinglePass===!1?(x.side=zn,x.needsUpdate=!0,Te(x,D,F),x.side=ps,x.needsUpdate=!0,Te(x,D,F),x.side=Rr):Te(x,D,F)}this.compile=function(x,D,F=null){F===null&&(F=x),p=re.get(F),p.init(D),M.push(p),F.traverseVisible(function(V){V.isLight&&V.layers.test(D.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),x!==F&&x.traverseVisible(function(V){V.isLight&&V.layers.test(D.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),p.setupLights();let W=new Set;return x.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let lt=V.material;if(lt)if(Array.isArray(lt))for(let rt=0;rt<lt.length;rt++){let dt=lt[rt];St(dt,F,V),W.add(dt)}else St(lt,F,V),W.add(lt)}),M.pop(),p=null,W},this.compileAsync=function(x,D,F=null){let W=this.compile(x,D,F);return new Promise(V=>{function lt(){if(W.forEach(function(rt){Lt.get(rt).currentProgram.isReady()&&W.delete(rt)}),W.size===0){V(x);return}setTimeout(lt,10)}qt.get("KHR_parallel_shader_compile")!==null?lt():setTimeout(lt,10)})};let It=null;function ae(x){It&&It(x)}function At(){zt.stop()}function te(){zt.start()}let zt=new ay;zt.setAnimationLoop(ae),typeof self<"u"&&zt.setContext(self),this.setAnimationLoop=function(x){It=x,Q.setAnimationLoop(x),x===null?zt.stop():zt.start()},Q.addEventListener("sessionstart",At),Q.addEventListener("sessionend",te),this.render=function(x,D){if(D!==void 0&&D.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),Q.enabled===!0&&Q.isPresenting===!0&&(Q.cameraAutoUpdate===!0&&Q.updateCamera(D),D=Q.getCamera()),x.isScene===!0&&x.onBeforeRender(v,x,D,T),p=re.get(x,M.length),p.init(D),M.push(p),Et.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),j.setFromProjectionMatrix(Et),ut=this.localClippingEnabled,at=pt.init(this.clippingPlanes,ut),m=Tt.get(x,w.length),m.init(),w.push(m),Q.enabled===!0&&Q.isPresenting===!0){let lt=v.xr.getDepthSensingMesh();lt!==null&&Wt(lt,D,-1/0,v.sortObjects)}Wt(x,D,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(tt,L),Ut=Q.enabled===!1||Q.isPresenting===!1||Q.hasDepthSensing()===!1,Ut&&$t.addToRenderList(m,x),this.info.render.frame++,at===!0&&pt.beginShadows();let F=p.state.shadowsArray;_t.render(F,x,D),at===!0&&pt.endShadows(),this.info.autoReset===!0&&this.info.reset();let W=m.opaque,V=m.transmissive;if(p.setupLights(),D.isArrayCamera){let lt=D.cameras;if(V.length>0)for(let rt=0,dt=lt.length;rt<dt;rt++){let vt=lt[rt];ue(W,V,x,vt)}Ut&&$t.render(x);for(let rt=0,dt=lt.length;rt<dt;rt++){let vt=lt[rt];Be(m,x,vt,vt.viewport)}}else V.length>0&&ue(W,V,x,D),Ut&&$t.render(x),Be(m,x,D);T!==null&&(I.updateMultisampleRenderTarget(T),I.updateRenderTargetMipmap(T)),x.isScene===!0&&x.onAfterRender(v,x,D),he.resetDefaultState(),b=-1,y=null,M.pop(),M.length>0?(p=M[M.length-1],at===!0&&pt.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function Wt(x,D,F,W){if(x.visible===!1)return;if(x.layers.test(D.layers)){if(x.isGroup)F=x.renderOrder;else if(x.isLOD)x.autoUpdate===!0&&x.update(D);else if(x.isLight)p.pushLight(x),x.castShadow&&p.pushShadow(x);else if(x.isSprite){if(!x.frustumCulled||j.intersectsSprite(x)){W&&Zt.setFromMatrixPosition(x.matrixWorld).applyMatrix4(Et);let rt=et.update(x),dt=x.material;dt.visible&&m.push(x,rt,dt,F,Zt.z,null)}}else if((x.isMesh||x.isLine||x.isPoints)&&(!x.frustumCulled||j.intersectsObject(x))){let rt=et.update(x),dt=x.material;if(W&&(x.boundingSphere!==void 0?(x.boundingSphere===null&&x.computeBoundingSphere(),Zt.copy(x.boundingSphere.center)):(rt.boundingSphere===null&&rt.computeBoundingSphere(),Zt.copy(rt.boundingSphere.center)),Zt.applyMatrix4(x.matrixWorld).applyMatrix4(Et)),Array.isArray(dt)){let vt=rt.groups;for(let Ft=0,Jt=vt.length;Ft<Jt;Ft++){let Pt=vt[Ft],ne=dt[Pt.materialIndex];ne&&ne.visible&&m.push(x,rt,ne,F,Zt.z,Pt)}}else dt.visible&&m.push(x,rt,dt,F,Zt.z,null)}}let lt=x.children;for(let rt=0,dt=lt.length;rt<dt;rt++)Wt(lt[rt],D,F,W)}function Be(x,D,F,W){let V=x.opaque,lt=x.transmissive,rt=x.transparent;p.setupLightsView(F),at===!0&&pt.setGlobalState(v.clippingPlanes,F),W&&Rt.viewport(R.copy(W)),V.length>0&&Ce(V,D,F),lt.length>0&&Ce(lt,D,F),rt.length>0&&Ce(rt,D,F),Rt.buffers.depth.setTest(!0),Rt.buffers.depth.setMask(!0),Rt.buffers.color.setMask(!0),Rt.setPolygonOffset(!1)}function ue(x,D,F,W){if((F.isScene===!0?F.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[W.id]===void 0&&(p.state.transmissionRenderTarget[W.id]=new Lr(1,1,{generateMipmaps:!0,type:qt.has("EXT_color_buffer_half_float")||qt.has("EXT_color_buffer_float")?Ml:Dr,minFilter:js,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Re.workingColorSpace}));let lt=p.state.transmissionRenderTarget[W.id],rt=W.viewport||R;lt.setSize(rt.z,rt.w);let dt=v.getRenderTarget();v.setRenderTarget(lt),v.getClearColor(X),K=v.getClearAlpha(),K<1&&v.setClearColor(16777215,.5),v.clear(),Ut&&$t.render(F);let vt=v.toneMapping;v.toneMapping=fs;let Ft=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),p.setupLightsView(W),at===!0&&pt.setGlobalState(v.clippingPlanes,W),Ce(x,F,W),I.updateMultisampleRenderTarget(lt),I.updateRenderTargetMipmap(lt),qt.has("WEBGL_multisampled_render_to_texture")===!1){let Jt=!1;for(let Pt=0,ne=D.length;Pt<ne;Pt++){let xe=D[Pt],Vt=xe.object,pe=xe.geometry,fe=xe.material,J=xe.group;if(fe.side===Rr&&Vt.layers.test(W.layers)){let ht=fe.side;fe.side=zn,fe.needsUpdate=!0,ze(Vt,F,W,pe,fe,J),fe.side=ht,fe.needsUpdate=!0,Jt=!0}}Jt===!0&&(I.updateMultisampleRenderTarget(lt),I.updateRenderTargetMipmap(lt))}v.setRenderTarget(dt),v.setClearColor(X,K),Ft!==void 0&&(W.viewport=Ft),v.toneMapping=vt}function Ce(x,D,F){let W=D.isScene===!0?D.overrideMaterial:null;for(let V=0,lt=x.length;V<lt;V++){let rt=x[V],dt=rt.object,vt=rt.geometry,Ft=W===null?rt.material:W,Jt=rt.group;dt.layers.test(F.layers)&&ze(dt,D,F,vt,Ft,Jt)}}function ze(x,D,F,W,V,lt){x.onBeforeRender(v,D,F,W,V,lt),x.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),V.onBeforeRender(v,D,F,W,x,lt),V.transparent===!0&&V.side===Rr&&V.forceSinglePass===!1?(V.side=zn,V.needsUpdate=!0,v.renderBufferDirect(F,D,W,V,x,lt),V.side=ps,V.needsUpdate=!0,v.renderBufferDirect(F,D,W,V,x,lt),V.side=Rr):v.renderBufferDirect(F,D,W,V,x,lt),x.onAfterRender(v,D,F,W,V,lt)}function Te(x,D,F){D.isScene!==!0&&(D=Yt);let W=Lt.get(x),V=p.state.lights,lt=p.state.shadowsArray,rt=V.state.version,dt=wt.getParameters(x,V.state,lt,D,F),vt=wt.getProgramCacheKey(dt),Ft=W.programs;W.environment=x.isMeshStandardMaterial?D.environment:null,W.fog=D.fog,W.envMap=(x.isMeshStandardMaterial?k:S).get(x.envMap||W.environment),W.envMapRotation=W.environment!==null&&x.envMap===null?D.environmentRotation:x.envMapRotation,Ft===void 0&&(x.addEventListener("dispose",Gt),Ft=new Map,W.programs=Ft);let Jt=Ft.get(vt);if(Jt!==void 0){if(W.currentProgram===Jt&&W.lightsStateVersion===rt)return we(x,dt),Jt}else dt.uniforms=wt.getUniforms(x),x.onBeforeCompile(dt,v),Jt=wt.acquireProgram(dt,vt),Ft.set(vt,Jt),W.uniforms=dt.uniforms;let Pt=W.uniforms;return(!x.isShaderMaterial&&!x.isRawShaderMaterial||x.clipping===!0)&&(Pt.clippingPlanes=pt.uniform),we(x,dt),W.needsLights=Y(x),W.lightsStateVersion=rt,W.needsLights&&(Pt.ambientLightColor.value=V.state.ambient,Pt.lightProbe.value=V.state.probe,Pt.directionalLights.value=V.state.directional,Pt.directionalLightShadows.value=V.state.directionalShadow,Pt.spotLights.value=V.state.spot,Pt.spotLightShadows.value=V.state.spotShadow,Pt.rectAreaLights.value=V.state.rectArea,Pt.ltc_1.value=V.state.rectAreaLTC1,Pt.ltc_2.value=V.state.rectAreaLTC2,Pt.pointLights.value=V.state.point,Pt.pointLightShadows.value=V.state.pointShadow,Pt.hemisphereLights.value=V.state.hemi,Pt.directionalShadowMap.value=V.state.directionalShadowMap,Pt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Pt.spotShadowMap.value=V.state.spotShadowMap,Pt.spotLightMatrix.value=V.state.spotLightMatrix,Pt.spotLightMap.value=V.state.spotLightMap,Pt.pointShadowMap.value=V.state.pointShadowMap,Pt.pointShadowMatrix.value=V.state.pointShadowMatrix),W.currentProgram=Jt,W.uniformsList=null,Jt}function Ee(x){if(x.uniformsList===null){let D=x.currentProgram.getUniforms();x.uniformsList=ea.seqWithValue(D.seq,x.uniforms)}return x.uniformsList}function we(x,D){let F=Lt.get(x);F.outputColorSpace=D.outputColorSpace,F.batching=D.batching,F.batchingColor=D.batchingColor,F.instancing=D.instancing,F.instancingColor=D.instancingColor,F.instancingMorph=D.instancingMorph,F.skinning=D.skinning,F.morphTargets=D.morphTargets,F.morphNormals=D.morphNormals,F.morphColors=D.morphColors,F.morphTargetsCount=D.morphTargetsCount,F.numClippingPlanes=D.numClippingPlanes,F.numIntersection=D.numClipIntersection,F.vertexAlphas=D.vertexAlphas,F.vertexTangents=D.vertexTangents,F.toneMapping=D.toneMapping}function C(x,D,F,W,V){D.isScene!==!0&&(D=Yt),I.resetTextureUnits();let lt=D.fog,rt=W.isMeshStandardMaterial?D.environment:null,dt=T===null?v.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:ha,vt=(W.isMeshStandardMaterial?k:S).get(W.envMap||rt),Ft=W.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,Jt=!!F.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Pt=!!F.morphAttributes.position,ne=!!F.morphAttributes.normal,xe=!!F.morphAttributes.color,Vt=fs;W.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Vt=v.toneMapping);let pe=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,fe=pe!==void 0?pe.length:0,J=Lt.get(W),ht=p.state.lights;if(at===!0&&(ut===!0||x!==y)){let Mn=x===y&&W.id===b;pt.setState(W,x,Mn)}let ct=!1;W.version===J.__version?(J.needsLights&&J.lightsStateVersion!==ht.state.version||J.outputColorSpace!==dt||V.isBatchedMesh&&J.batching===!1||!V.isBatchedMesh&&J.batching===!0||V.isBatchedMesh&&J.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&J.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&J.instancing===!1||!V.isInstancedMesh&&J.instancing===!0||V.isSkinnedMesh&&J.skinning===!1||!V.isSkinnedMesh&&J.skinning===!0||V.isInstancedMesh&&J.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&J.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&J.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&J.instancingMorph===!1&&V.morphTexture!==null||J.envMap!==vt||W.fog===!0&&J.fog!==lt||J.numClippingPlanes!==void 0&&(J.numClippingPlanes!==pt.numPlanes||J.numIntersection!==pt.numIntersection)||J.vertexAlphas!==Ft||J.vertexTangents!==Jt||J.morphTargets!==Pt||J.morphNormals!==ne||J.morphColors!==xe||J.toneMapping!==Vt||J.morphTargetsCount!==fe)&&(ct=!0):(ct=!0,J.__version=W.version);let Ot=J.currentProgram;ct===!0&&(Ot=Te(W,D,V));let ie=!1,ce=!1,Ve=!1,le=Ot.getUniforms(),Ie=J.uniforms;if(Rt.useProgram(Ot.program)&&(ie=!0,ce=!0,Ve=!0),W.id!==b&&(b=W.id,ce=!0),ie||y!==x){Rt.buffers.depth.getReversed()?(st.copy(x.projectionMatrix),Wb(st),Xb(st),le.setValue(O,"projectionMatrix",st)):le.setValue(O,"projectionMatrix",x.projectionMatrix),le.setValue(O,"viewMatrix",x.matrixWorldInverse);let fn=le.map.cameraPosition;fn!==void 0&&fn.setValue(O,Dt.setFromMatrixPosition(x.matrixWorld)),q.logarithmicDepthBuffer&&le.setValue(O,"logDepthBufFC",2/(Math.log(x.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&le.setValue(O,"isOrthographic",x.isOrthographicCamera===!0),y!==x&&(y=x,ce=!0,Ve=!0)}if(V.isSkinnedMesh){le.setOptional(O,V,"bindMatrix"),le.setOptional(O,V,"bindMatrixInverse");let Mn=V.skeleton;Mn&&(Mn.boneTexture===null&&Mn.computeBoneTexture(),le.setValue(O,"boneTexture",Mn.boneTexture,I))}V.isBatchedMesh&&(le.setOptional(O,V,"batchingTexture"),le.setValue(O,"batchingTexture",V._matricesTexture,I),le.setOptional(O,V,"batchingIdTexture"),le.setValue(O,"batchingIdTexture",V._indirectTexture,I),le.setOptional(O,V,"batchingColorTexture"),V._colorsTexture!==null&&le.setValue(O,"batchingColorTexture",V._colorsTexture,I));let an=F.morphAttributes;if((an.position!==void 0||an.normal!==void 0||an.color!==void 0)&&Xt.update(V,F,Ot),(ce||J.receiveShadow!==V.receiveShadow)&&(J.receiveShadow=V.receiveShadow,le.setValue(O,"receiveShadow",V.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(Ie.envMap.value=vt,Ie.flipEnvMap.value=vt.isCubeTexture&&vt.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&D.environment!==null&&(Ie.envMapIntensity.value=D.environmentIntensity),ce&&(le.setValue(O,"toneMappingExposure",v.toneMappingExposure),J.needsLights&&B(Ie,Ve),lt&&W.fog===!0&&yt.refreshFogUniforms(Ie,lt),yt.refreshMaterialUniforms(Ie,W,$,Z,p.state.transmissionRenderTarget[x.id]),ea.upload(O,Ee(J),Ie,I)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(ea.upload(O,Ee(J),Ie,I),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&le.setValue(O,"center",V.center),le.setValue(O,"modelViewMatrix",V.modelViewMatrix),le.setValue(O,"normalMatrix",V.normalMatrix),le.setValue(O,"modelMatrix",V.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let Mn=W.uniformsGroups;for(let fn=0,Gn=Mn.length;fn<Gn;fn++){let Li=Mn[fn];U.update(Li,Ot),U.bind(Li,Ot)}}return Ot}function B(x,D){x.ambientLightColor.needsUpdate=D,x.lightProbe.needsUpdate=D,x.directionalLights.needsUpdate=D,x.directionalLightShadows.needsUpdate=D,x.pointLights.needsUpdate=D,x.pointLightShadows.needsUpdate=D,x.spotLights.needsUpdate=D,x.spotLightShadows.needsUpdate=D,x.rectAreaLights.needsUpdate=D,x.hemisphereLights.needsUpdate=D}function Y(x){return x.isMeshLambertMaterial||x.isMeshToonMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isShadowMaterial||x.isShaderMaterial&&x.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(x,D,F){Lt.get(x.texture).__webglTexture=D,Lt.get(x.depthTexture).__webglTexture=F;let W=Lt.get(x);W.__hasExternalTextures=!0,W.__autoAllocateDepthBuffer=F===void 0,W.__autoAllocateDepthBuffer||qt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(x,D){let F=Lt.get(x);F.__webglFramebuffer=D,F.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(x,D=0,F=0){T=x,A=D,E=F;let W=!0,V=null,lt=!1,rt=!1;if(x){let vt=Lt.get(x);if(vt.__useDefaultFramebuffer!==void 0)Rt.bindFramebuffer(O.FRAMEBUFFER,null),W=!1;else if(vt.__webglFramebuffer===void 0)I.setupRenderTarget(x);else if(vt.__hasExternalTextures)I.rebindTextures(x,Lt.get(x.texture).__webglTexture,Lt.get(x.depthTexture).__webglTexture);else if(x.depthBuffer){let Pt=x.depthTexture;if(vt.__boundDepthTexture!==Pt){if(Pt!==null&&Lt.has(Pt)&&(x.width!==Pt.image.width||x.height!==Pt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(x)}}let Ft=x.texture;(Ft.isData3DTexture||Ft.isDataArrayTexture||Ft.isCompressedArrayTexture)&&(rt=!0);let Jt=Lt.get(x).__webglFramebuffer;x.isWebGLCubeRenderTarget?(Array.isArray(Jt[D])?V=Jt[D][F]:V=Jt[D],lt=!0):x.samples>0&&I.useMultisampledRTT(x)===!1?V=Lt.get(x).__webglMultisampledFramebuffer:Array.isArray(Jt)?V=Jt[F]:V=Jt,R.copy(x.viewport),N.copy(x.scissor),G=x.scissorTest}else R.copy(bt).multiplyScalar($).floor(),N.copy(kt).multiplyScalar($).floor(),G=Kt;if(Rt.bindFramebuffer(O.FRAMEBUFFER,V)&&W&&Rt.drawBuffers(x,V),Rt.viewport(R),Rt.scissor(N),Rt.setScissorTest(G),lt){let vt=Lt.get(x.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+D,vt.__webglTexture,F)}else if(rt){let vt=Lt.get(x.texture),Ft=D||0;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,vt.__webglTexture,F||0,Ft)}b=-1},this.readRenderTargetPixels=function(x,D,F,W,V,lt,rt){if(!(x&&x.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let dt=Lt.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&rt!==void 0&&(dt=dt[rt]),dt){Rt.bindFramebuffer(O.FRAMEBUFFER,dt);try{let vt=x.texture,Ft=vt.format,Jt=vt.type;if(!q.textureFormatReadable(Ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!q.textureTypeReadable(Jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=x.width-W&&F>=0&&F<=x.height-V&&O.readPixels(D,F,W,V,Qt.convert(Ft),Qt.convert(Jt),lt)}finally{let vt=T!==null?Lt.get(T).__webglFramebuffer:null;Rt.bindFramebuffer(O.FRAMEBUFFER,vt)}}},this.readRenderTargetPixelsAsync=async function(x,D,F,W,V,lt,rt){if(!(x&&x.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let dt=Lt.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&rt!==void 0&&(dt=dt[rt]),dt){let vt=x.texture,Ft=vt.format,Jt=vt.type;if(!q.textureFormatReadable(Ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!q.textureTypeReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(D>=0&&D<=x.width-W&&F>=0&&F<=x.height-V){Rt.bindFramebuffer(O.FRAMEBUFFER,dt);let Pt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Pt),O.bufferData(O.PIXEL_PACK_BUFFER,lt.byteLength,O.STREAM_READ),O.readPixels(D,F,W,V,Qt.convert(Ft),Qt.convert(Jt),0);let ne=T!==null?Lt.get(T).__webglFramebuffer:null;Rt.bindFramebuffer(O.FRAMEBUFFER,ne);let xe=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Gb(O,xe,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Pt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,lt),O.deleteBuffer(Pt),O.deleteSync(xe),lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(x,D=null,F=0){x.isTexture!==!0&&(fl("WebGLRenderer: copyFramebufferToTexture function signature has changed."),D=arguments[0]||null,x=arguments[1]);let W=Math.pow(2,-F),V=Math.floor(x.image.width*W),lt=Math.floor(x.image.height*W),rt=D!==null?D.x:0,dt=D!==null?D.y:0;I.setTexture2D(x,0),O.copyTexSubImage2D(O.TEXTURE_2D,F,0,0,rt,dt,V,lt),Rt.unbindTexture()},this.copyTextureToTexture=function(x,D,F=null,W=null,V=0){x.isTexture!==!0&&(fl("WebGLRenderer: copyTextureToTexture function signature has changed."),W=arguments[0]||null,x=arguments[1],D=arguments[2],V=arguments[3]||0,F=null);let lt,rt,dt,vt,Ft,Jt,Pt,ne,xe,Vt=x.isCompressedTexture?x.mipmaps[V]:x.image;F!==null?(lt=F.max.x-F.min.x,rt=F.max.y-F.min.y,dt=F.isBox3?F.max.z-F.min.z:1,vt=F.min.x,Ft=F.min.y,Jt=F.isBox3?F.min.z:0):(lt=Vt.width,rt=Vt.height,dt=Vt.depth||1,vt=0,Ft=0,Jt=0),W!==null?(Pt=W.x,ne=W.y,xe=W.z):(Pt=0,ne=0,xe=0);let pe=Qt.convert(D.format),fe=Qt.convert(D.type),J;D.isData3DTexture?(I.setTexture3D(D,0),J=O.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(I.setTexture2DArray(D,0),J=O.TEXTURE_2D_ARRAY):(I.setTexture2D(D,0),J=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,D.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,D.unpackAlignment);let ht=O.getParameter(O.UNPACK_ROW_LENGTH),ct=O.getParameter(O.UNPACK_IMAGE_HEIGHT),Ot=O.getParameter(O.UNPACK_SKIP_PIXELS),ie=O.getParameter(O.UNPACK_SKIP_ROWS),ce=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,Vt.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Vt.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,vt),O.pixelStorei(O.UNPACK_SKIP_ROWS,Ft),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Jt);let Ve=x.isDataArrayTexture||x.isData3DTexture,le=D.isDataArrayTexture||D.isData3DTexture;if(x.isRenderTargetTexture||x.isDepthTexture){let Ie=Lt.get(x),an=Lt.get(D),Mn=Lt.get(Ie.__renderTarget),fn=Lt.get(an.__renderTarget);Rt.bindFramebuffer(O.READ_FRAMEBUFFER,Mn.__webglFramebuffer),Rt.bindFramebuffer(O.DRAW_FRAMEBUFFER,fn.__webglFramebuffer);for(let Gn=0;Gn<dt;Gn++)Ve&&O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Lt.get(x).__webglTexture,V,Jt+Gn),x.isDepthTexture?(le&&O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Lt.get(D).__webglTexture,V,xe+Gn),O.blitFramebuffer(vt,Ft,lt,rt,Pt,ne,lt,rt,O.DEPTH_BUFFER_BIT,O.NEAREST)):le?O.copyTexSubImage3D(J,V,Pt,ne,xe+Gn,vt,Ft,lt,rt):O.copyTexSubImage2D(J,V,Pt,ne,xe+Gn,vt,Ft,lt,rt);Rt.bindFramebuffer(O.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else le?x.isDataTexture||x.isData3DTexture?O.texSubImage3D(J,V,Pt,ne,xe,lt,rt,dt,pe,fe,Vt.data):D.isCompressedArrayTexture?O.compressedTexSubImage3D(J,V,Pt,ne,xe,lt,rt,dt,pe,Vt.data):O.texSubImage3D(J,V,Pt,ne,xe,lt,rt,dt,pe,fe,Vt):x.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,V,Pt,ne,lt,rt,pe,fe,Vt.data):x.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,V,Pt,ne,Vt.width,Vt.height,pe,Vt.data):O.texSubImage2D(O.TEXTURE_2D,V,Pt,ne,lt,rt,pe,fe,Vt);O.pixelStorei(O.UNPACK_ROW_LENGTH,ht),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ct),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Ot),O.pixelStorei(O.UNPACK_SKIP_ROWS,ie),O.pixelStorei(O.UNPACK_SKIP_IMAGES,ce),V===0&&D.generateMipmaps&&O.generateMipmap(J),Rt.unbindTexture()},this.copyTextureToTexture3D=function(x,D,F=null,W=null,V=0){return x.isTexture!==!0&&(fl("WebGLRenderer: copyTextureToTexture3D function signature has changed."),F=arguments[0]||null,W=arguments[1]||null,x=arguments[2],D=arguments[3],V=arguments[4]||0),fl('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(x,D,F,W,V)},this.initRenderTarget=function(x){Lt.get(x).__webglFramebuffer===void 0&&I.setupRenderTarget(x)},this.initTexture=function(x){x.isCubeTexture?I.setTextureCube(x,0):x.isData3DTexture?I.setTexture3D(x,0):x.isDataArrayTexture||x.isCompressedArrayTexture?I.setTexture2DArray(x,0):I.setTexture2D(x,0),Rt.unbindTexture()},this.resetState=function(){A=0,E=0,T=null,Rt.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Re._getDrawingBufferColorSpace(t),e.unpackColorSpace=Re._getUnpackColorSpace()}},Oh=class r{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new jt(t),this.density=e}clone(){return new r(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Fh=class extends mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new sr,this.environmentIntensity=1,this.environmentRotation=new sr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Tp=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ap,this.updateRanges=[],this.version=0,this.uuid=ds()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,s=this.stride;i<s;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ds()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ds()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},jn=new H,kh=class r{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)jn.fromBufferAttribute(this,e),jn.applyMatrix4(t),this.setXYZ(e,jn.x,jn.y,jn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)jn.fromBufferAttribute(this,e),jn.applyNormalMatrix(t),this.setXYZ(e,jn.x,jn.y,jn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)jn.fromBufferAttribute(this,e),jn.transformDirection(t),this.setXYZ(e,jn.x,jn.y,jn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=nr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Oe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Oe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=nr(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=nr(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=nr(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=nr(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Oe(e,this.array),n=Oe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Oe(e,this.array),n=Oe(n,this.array),i=Oe(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Oe(e,this.array),n=Oe(n,this.array),i=Oe(i,this.array),s=Oe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return new ci(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new r(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},_l=class extends Ur{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new jt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Yo,ol=new H,qo=new H,$o=new H,Zo=new ge,al=new ge,fy=new ke,oh=new H,ll=new H,ah=new H,U0=new ge,md=new ge,O0=new ge,Bh=class extends mn{constructor(t=new _l){if(super(),this.isSprite=!0,this.type="Sprite",Yo===void 0){Yo=new Vn;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Tp(e,5);Yo.setIndex([0,1,2,0,2,3]),Yo.setAttribute("position",new kh(n,3,0,!1)),Yo.setAttribute("uv",new kh(n,2,3,!1))}this.geometry=Yo,this.material=t,this.center=new ge(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),qo.setFromMatrixScale(this.matrixWorld),fy.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),$o.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&qo.multiplyScalar(-$o.z);let n=this.material.rotation,i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));let o=this.center;lh(oh.set(-.5,-.5,0),$o,o,qo,i,s),lh(ll.set(.5,-.5,0),$o,o,qo,i,s),lh(ah.set(.5,.5,0),$o,o,qo,i,s),U0.set(0,0),md.set(1,0),O0.set(1,1);let a=t.ray.intersectTriangle(oh,ll,ah,!1,ol);if(a===null&&(lh(ll.set(-.5,.5,0),$o,o,qo,i,s),md.set(0,1),a=t.ray.intersectTriangle(oh,ah,ll,!1,ol),a===null))return;let l=t.ray.origin.distanceTo(ol);l<t.near||l>t.far||e.push({distance:l,point:ol.clone(),uv:hs.getInterpolation(ol,oh,ll,ah,U0,md,O0,new ge),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function lh(r,t,e,n,i,s){Zo.subVectors(r,e).addScalar(.5).multiply(n),i!==void 0?(al.x=s*Zo.x-i*Zo.y,al.y=i*Zo.x+s*Zo.y):al.copy(Zo),r.copy(t),r.x+=al.x,r.y+=al.y,r.applyMatrix4(fy)}var Ep=class extends hi{constructor(t=null,e=1,n=1,i,s,o,a,l,c=wi,h=wi,u,d){super(null,o,a,l,c,h,i,s,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var zh=class extends ci{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Jo=new ke,F0=new ke,ch=[],k0=new Nr,BT=new ke,cl=new Ge,hl=new _s,or=class extends Ge{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new zh(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,BT)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Nr),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Jo),k0.copy(t.boundingBox).applyMatrix4(Jo),this.boundingBox.union(k0)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new _s),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Jo),hl.copy(t.boundingSphere).applyMatrix4(Jo),this.boundingSphere.union(hl)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(cl.geometry=this.geometry,cl.material=this.material,cl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),hl.copy(this.boundingSphere),hl.applyMatrix4(n),t.ray.intersectsSphere(hl)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Jo),F0.multiplyMatrices(n,Jo),cl.matrixWorld=F0,cl.raycast(t,ch);for(let o=0,a=ch.length;o<a;o++){let l=ch[o];l.instanceId=s,l.object=this,e.push(l)}ch.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new zh(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ep(new Float32Array(i*this.count),i,this.count,Wp,rr));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var la=class extends Ur{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new jt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},B0=new ke,Ap=new Th,hh=new _s,uh=new H,yl=class extends mn{constructor(t=new Vn,e=new la){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),hh.copy(n.boundingSphere),hh.applyMatrix4(i),hh.radius+=s,t.ray.intersectsSphere(hh)===!1)return;B0.copy(i).invert(),Ap.copy(t.ray).applyMatrix4(B0);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=d,_=f;g<_;g++){let m=c.getX(g);uh.fromBufferAttribute(u,m),z0(uh,m,l,i,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,_=f;g<_;g++)uh.fromBufferAttribute(u,g),z0(uh,g,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function z0(r,t,e,n,i,s,o){let a=Ap.distanceSqToPoint(r);if(a<e){let l=new H;Ap.closestPointToPoint(r,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Vh=class extends hi{constructor(t,e,n,i,s,o,a,l,c){super(t,e,n,i,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Cp=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),i=0,s=n.length,o;e?o=e:o=t*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(s-1);let h=n[i],d=n[i+1]-h,f=(o-h)/d;return(i+f)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);let o=this.getPoint(i),a=this.getPoint(s),l=e||(o.isVector2?new ge:new H);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new H,i=[],s=[],o=[],a=new H,l=new ke;for(let f=0;f<=t;f++){let g=f/t;i[f]=this.getTangentAt(g,new H)}s[0]=new H,o[0]=new H;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),o[0].crossVectors(i[0],s[0]);for(let f=1;f<=t;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(kn(i[f-1].dot(i[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(i[f],s[f])}if(e===!0){let f=Math.acos(kn(s[0].dot(s[t]),-1,1));f/=t,i[0].dot(a.crossVectors(s[0],s[t]))>0&&(f=-f);for(let g=1;g<=t;g++)s[g].applyMatrix4(l.makeRotationAxis(i[g],f*g)),o[g].crossVectors(i[g],s[g])}return{tangents:i,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}};function Zp(){let r=0,t=0,e=0,n=0;function i(s,o,a,l){r=s,t=a,e=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){i(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,h,u){let d=(o-s)/c-(a-s)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,i(o,a,d,f)},calc:function(s){let o=s*s,a=o*s;return r+t*s+e*o+n*a}}}var fh=new H,gd=new Zp,_d=new Zp,yd=new Zp,xl=class extends Cp{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new H){let n=e,i=this.points,s=i.length,o=(s-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%s]:(fh.subVectors(i[0],i[1]).add(i[0]),c=fh);let u=i[a%s],d=i[(a+1)%s];if(this.closed||a+2<s?h=i[(a+2)%s]:(fh.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=fh),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),gd.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,_,m),_d.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,_,m),yd.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(gd.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),_d.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),yd.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(gd.calc(l),_d.calc(l),yd.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new H().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};var Hh=class r extends Vn{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let s=[],o=[],a=[],l=[],c=new H,h=new ge;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*i;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Qe(o,3)),this.setAttribute("normal",new Qe(a,3)),this.setAttribute("uv",new Qe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.segments,t.thetaStart,t.thetaLength)}},to=class r extends Vn{constructor(t=1,e=1,n=1,i=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),s=Math.floor(s);let h=[],u=[],d=[],f=[],g=0,_=[],m=n/2,p=0;w(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Qe(u,3)),this.setAttribute("normal",new Qe(d,3)),this.setAttribute("uv",new Qe(f,2));function w(){let v=new H,P=new H,A=0,E=(e-t)/n;for(let T=0;T<=s;T++){let b=[],y=T/s,R=y*(e-t)+t;for(let N=0;N<=i;N++){let G=N/i,X=G*l+a,K=Math.sin(X),z=Math.cos(X);P.x=R*K,P.y=-y*n+m,P.z=R*z,u.push(P.x,P.y,P.z),v.set(K,E,z).normalize(),d.push(v.x,v.y,v.z),f.push(G,1-y),b.push(g++)}_.push(b)}for(let T=0;T<i;T++)for(let b=0;b<s;b++){let y=_[b][T],R=_[b+1][T],N=_[b+1][T+1],G=_[b][T+1];(t>0||b!==0)&&(h.push(y,R,G),A+=3),(e>0||b!==s-1)&&(h.push(R,N,G),A+=3)}c.addGroup(p,A,0),p+=A}function M(v){let P=g,A=new ge,E=new H,T=0,b=v===!0?t:e,y=v===!0?1:-1;for(let N=1;N<=i;N++)u.push(0,m*y,0),d.push(0,y,0),f.push(.5,.5),g++;let R=g;for(let N=0;N<=i;N++){let X=N/i*l+a,K=Math.cos(X),z=Math.sin(X);E.x=b*z,E.y=m*y,E.z=b*K,u.push(E.x,E.y,E.z),d.push(0,y,0),A.x=K*.5+.5,A.y=z*.5*y+.5,f.push(A.x,A.y),g++}for(let N=0;N<i;N++){let G=P+N,X=R+N;v===!0?h.push(X,X+1,G):h.push(X+1,X,G),T+=3}c.addGroup(p,T,v===!0?1:2),p+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},eo=class r extends to{constructor(t=1,e=1,n=32,i=1,s=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,s,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(t){return new r(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ys=class r extends Vn{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new H,d=new H,f=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){let w=[],M=p/n,v=0;p===0&&o===0?v=.5/e:p===n&&l===Math.PI&&(v=-.5/e);for(let P=0;P<=e;P++){let A=P/e;u.x=-t*Math.cos(i+A*s)*Math.sin(o+M*a),u.y=t*Math.cos(o+M*a),u.z=t*Math.sin(i+A*s)*Math.sin(o+M*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(A+v,1-M),w.push(c++)}h.push(w)}for(let p=0;p<n;p++)for(let w=0;w<e;w++){let M=h[p][w+1],v=h[p][w],P=h[p+1][w],A=h[p+1][w+1];(p!==0||o>0)&&f.push(M,v,A),(p!==n-1||l<Math.PI)&&f.push(v,P,A)}this.setIndex(f),this.setAttribute("position",new Qe(g,3)),this.setAttribute("normal",new Qe(_,3)),this.setAttribute("uv",new Qe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var bn=class extends Ur{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new jt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ny,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function dh(r,t,e){return!r||!e&&r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function zT(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}var ca=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=e[--n-1],t>=s)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let o=0;o!==i;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Rp=class extends ca{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:z_,endingEnd:z_}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,o=t+1,a=i[s],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case V_:s=t,a=2*e-n;break;case H_:s=i.length-2,a=e+i[s]-i[s+1];break;default:s=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case V_:o=t,l=2*n-e;break;case H_:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-e)/(i-e),_=g*g,m=_*g,p=-d*m+2*d*_-d*g,w=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*g+1,M=(-1-f)*m+(1.5+f)*_+.5*g,v=f*m-f*_;for(let P=0;P!==a;++P)s[P]=p*o[h+P]+w*o[c+P]+M*o[l+P]+v*o[u+P];return s}},Pp=class extends ca{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(i-e),u=1-h;for(let d=0;d!==a;++d)s[d]=o[c+d]*u+o[l+d]*h;return s}},Ip=class extends ca{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Xi=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=dh(e,this.TimeBufferType),this.values=dh(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:dh(t.times,Array),values:dh(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ip(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Pp(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Rp(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case vh:e=this.InterpolantFactoryMethodDiscrete;break;case op:e=this.InterpolantFactoryMethodLinear;break;case zf:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return vh;case this.InterpolantFactoryMethodLinear:return op;case this.InterpolantFactoryMethodSmooth:return zf}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,s=0,o=i-1;for(;s!==i&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&zT(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===zf,s=t.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(i)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let _=e[u+g];if(_!==e[d+g]||_!==e[f+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(s>0){t[o]=t[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};Xi.prototype.TimeBufferType=Float32Array;Xi.prototype.ValueBufferType=Float32Array;Xi.prototype.DefaultInterpolation=op;var no=class extends Xi{constructor(t,e,n){super(t,e,n)}};no.prototype.ValueTypeName="bool";no.prototype.ValueBufferType=Array;no.prototype.DefaultInterpolation=vh;no.prototype.InterpolantFactoryMethodLinear=void 0;no.prototype.InterpolantFactoryMethodSmooth=void 0;var Dp=class extends Xi{};Dp.prototype.ValueTypeName="color";var Lp=class extends Xi{};Lp.prototype.ValueTypeName="number";var Np=class extends ca{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let h=c+a;c!==h;c+=4)gs.slerpFlat(s,0,o,c-a,o,c,l);return s}},Gh=class extends Xi{InterpolantFactoryMethodLinear(t){return new Np(this.times,this.values,this.getValueSize(),t)}};Gh.prototype.ValueTypeName="quaternion";Gh.prototype.InterpolantFactoryMethodSmooth=void 0;var io=class extends Xi{constructor(t,e,n){super(t,e,n)}};io.prototype.ValueTypeName="string";io.prototype.ValueBufferType=Array;io.prototype.DefaultInterpolation=vh;io.prototype.InterpolantFactoryMethodLinear=void 0;io.prototype.InterpolantFactoryMethodSmooth=void 0;var Up=class extends Xi{};Up.prototype.ValueTypeName="vector";var Op=class{constructor(t,e,n){let i=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,s===!1&&i.onStart!==void 0&&i.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},VT=new Op,Fp=class{constructor(t){this.manager=t!==void 0?t:VT,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Fp.DEFAULT_MATERIAL_NAME="__DEFAULT";var vl=class extends mn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new jt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Wh=class extends vl{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new jt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},xd=new ke,V0=new H,H0=new H,Xh=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ge(512,512),this.map=null,this.mapPass=null,this.matrix=new ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new gl,this._frameExtents=new ge(1,1),this._viewportCount=1,this._viewports=[new Fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;V0.setFromMatrixPosition(t.matrixWorld),e.position.copy(V0),H0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(H0),e.updateMatrixWorld(),xd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(xd),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(xd)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var G0=new ke,ul=new H,vd=new H,kp=class extends Xh{constructor(){super(new Bn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ge(4,2),this._viewportCount=6,this._viewports=[new Fe(2,1,1,1),new Fe(0,1,1,1),new Fe(3,1,1,1),new Fe(1,1,1,1),new Fe(3,0,1,1),new Fe(1,0,1,1)],this._cubeDirections=[new H(1,0,0),new H(-1,0,0),new H(0,0,1),new H(0,0,-1),new H(0,1,0),new H(0,-1,0)],this._cubeUps=[new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,0,1),new H(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,i=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),ul.setFromMatrixPosition(t.matrixWorld),n.position.copy(ul),vd.copy(n.position),vd.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(vd),n.updateMatrixWorld(),i.makeTranslation(-ul.x,-ul.y,-ul.z),G0.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(G0)}},Yh=class extends vl{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new kp}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Bp=class extends Xh{constructor(){super(new Dh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},bl=class extends vl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.target=new mn,this.shadow=new Bp}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Jp="\\[\\]\\.:\\/",HT=new RegExp("["+Jp+"]","g"),Kp="[^"+Jp+"]",GT="[^"+Jp.replace("\\.","")+"]",WT=/((?:WC+[\/:])*)/.source.replace("WC",Kp),XT=/(WCOD+)?/.source.replace("WCOD",GT),YT=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Kp),qT=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Kp),$T=new RegExp("^"+WT+XT+YT+qT+"$"),ZT=["material","materials","bones","map"],zp=class{constructor(t,e,n){let i=n||qe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},qe=class r{constructor(t,e,n){this.path=e,this.parsedPath=n||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,n):new r(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(HT,"")}static parseTrackName(t){let e=$T.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);ZT.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[i];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};qe.Composite=zp;qe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};qe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};qe.prototype.GetterByBindingType=[qe.prototype._getValue_direct,qe.prototype._getValue_array,qe.prototype._getValue_arrayElement,qe.prototype._getValue_toArray];qe.prototype.SetterByBindingTypeAndVersioning=[[qe.prototype._setValue_direct,qe.prototype._setValue_direct_setNeedsUpdate,qe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[qe.prototype._setValue_array,qe.prototype._setValue_array_setNeedsUpdate,qe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[qe.prototype._setValue_arrayElement,qe.prototype._setValue_arrayElement_setNeedsUpdate,qe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[qe.prototype._setValue_fromArray,qe.prototype._setValue_fromArray_setNeedsUpdate,qe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var WE=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var ro=84,ar=(r,t=0,e=1)=>Math.min(e,Math.max(t,r)),Se=(r,t,e)=>r+(t-r)*e,tn=(r,t,e)=>{let n=ar((e-r)/(t-r));return n*n*(3-2*n)},$e=(r,t)=>{let e=Math.sin(r*127.1+t*311.7)*43758.5453;return e-Math.floor(e)};function Jh(r,t){let e=Math.floor(r),n=Math.floor(t),i=r-e,s=t-n,o=i*i*(3-2*i),a=s*s*(3-2*s);return Se(Se($e(e,n),$e(e+1,n),o),Se($e(e,n+1),$e(e+1,n+1),o),a)}var dy=(r,t)=>{let e=0,n=.55,i=1;for(let s=0;s<4;s++)e+=n*(1-Math.abs(Jh(r*i+s*17,t*i-s*9)*2-1)),n*=.48,i*=2.05;return e},JT=[[-25,-15,8,9],[-15,-29,9.5,10],[5,-33,7,10],[24,-22,9,10],[33,-4,6,9],[-34,2,6,9]];function KT(r,t){let e=Math.hypot(r,t),n=ar(1-e/15),i=12.5*Math.pow(n,1.42)+(dy(r*.2+4,t*.2)-.55)*3.9*tn(0,.22,n)*(1-tn(.8,1,n));for(let[s,o,a,l]of JT){let c=Math.hypot(r-s,t-o),h=ar(1-c/l);i+=a*Math.pow(h,1.35)+(dy(r*.24,t*.24)-.5)*3*tn(0,.4,h)}return i+(Jh(r*.32,t*.32)-.5)*.9}var py=[{top:"#090b14",hor:"#27283c",sun:"#8d9cd6",si:.9,hi:.5,disc:0,stars:1,sy:-6,fog:.0125},{top:"#0d0f1b",hor:"#332f45",sun:"#93a0d6",si:.95,hi:.55,disc:0,stars:1,sy:-5,fog:.016},{top:"#1b2340",hor:"#85606c",sun:"#a7a6d2",si:1.1,hi:.75,disc:.15,stars:.55,sy:-2,fog:.017},{top:"#3b2040",hor:"#d2573f",sun:"#ff9468",si:1.6,hi:.85,disc:.7,stars:.12,sy:1.5,fog:.015},{top:"#7385aa",hor:"#ffc765",sun:"#ffd590",si:2.4,hi:1.15,disc:1,stars:0,sy:9,fog:.01},{top:"#5f9ac6",hor:"#f4e8cb",sun:"#fff2d6",si:2.9,hi:1.5,disc:.5,stars:0,sy:20,fog:.011},{top:"#4f76a3",hor:"#ffd093",sun:"#ffdca6",si:2.7,hi:1.35,disc:1,stars:0,sy:3,fog:.012}].map(r=>({...r,top:new jt(r.top),hor:new jt(r.hor),sun:new jt(r.sun)})),my=[0,.03,.27,.5,.68,1,1],jT=[[8.5,10.9],[8.6,13.5],[6.2,16.5],[6.8,19.5],[3.4,22.5],[3.8,25.5],[2.6,29.2]];function gy(r,t){let e=matchMedia("(max-width:800px)").matches,n=new Uh({canvas:r,antialias:!e||devicePixelRatio<2,powerPreference:"high-performance"});n.outputColorSpace=li;let i=new Fh,s=new Bn(42,1,.1,220);i.fog=new Oh("#27283c",.013);let o=e?150:190,a=ro/o,l=new Float32Array((o+1)*(o+1));for(let J=0;J<=o;J++)for(let ht=0;ht<=o;ht++)l[J*(o+1)+ht]=KT(-ro/2+ht*a,-ro/2+J*a);let c=(J,ht)=>l[ar(ht,0,o)*(o+1)+ar(J,0,o)],h=(J,ht)=>{let ct=(J+ro/2)/a,Ot=(ht+ro/2)/a,ie=Math.floor(ct),ce=Math.floor(Ot),Ve=ct-ie,le=Ot-ce;return Se(Se(c(ie,ce),c(ie+1,ce),Ve),Se(c(ie,ce+1),c(ie+1,ce+1),Ve),le)},u=[],d=[],f=new jt("#5c7446"),g=new jt("#83756c"),_=new jt("#574d4c"),m=new jt("#f5f1ea"),p=new jt("#c9932f"),w=new jt,M=new H,v=new H,P=new H,A=new H,E=new H,T=(...J)=>{M.set(...J[0]),v.set(...J[1]),P.set(...J[2]),A.subVectors(v,M).cross(E.subVectors(P,M)).normalize();let ht=(M.y+v.y+P.y)/3,ct=$e(M.x*3.1,M.z*2.7);if(w.copy(f).lerp(g,tn(1.1,3,ht+(1-A.y)*3+ct*.5)).lerp(_,tn(.25,.6,1-A.y)*.75),w.lerp(m,tn(5.6,7.6,ht+ct*1.1)*tn(.3,.62,A.y)),M.z>13&&Math.hypot(M.x,M.z)>15){let Ot=$e(Math.floor((M.x+60+M.z*.25)/5),Math.floor(M.z/4));w.lerp(p,Ot>.32?.8:.12)}w.multiplyScalar(.9+ct*.2);for(let Ot of[M,v,P])u.push(Ot.x,Ot.y,Ot.z),d.push(w.r,w.g,w.b)};for(let J=0;J<o;J++)for(let ht=0;ht<o;ht++){let ct=-ro/2+ht*a,Ot=-ro/2+J*a,ie=ct+a,ce=Ot+a,Ve=[ct,c(ht,J),Ot],le=[ie,c(ht+1,J),Ot],Ie=[ct,c(ht,J+1),ce],an=[ie,c(ht+1,J+1),ce];T(Ve,Ie,le),T(le,Ie,an)}let b=new Vn;b.setAttribute("position",new Qe(u,3)),b.setAttribute("color",new Qe(d,3)),b.computeVertexNormals(),i.add(new Ge(b,new bn({vertexColors:!0,flatShading:!0,roughness:.95})));let y=[],R=J=>J*Math.PI/180,N=[[13.6,106],[12.2,90],[10.8,76],[9.4,92],[8.2,112],[7,98],[5.7,72],[4.5,78],[3.4,108],[2.2,100],[1,80],[.15,80],[1.4,42],[3.6,30],[6,44],[8.4,34],[10.8,48],[13.8,52]];for(let[J,ht]of N)y.push(new H(Math.cos(R(ht))*J,0,Math.sin(R(ht))*J));let G=new xl(y,!1,"catmullrom",.5),X=11/17,K=J=>J<.68?J/.68*X:X+(J-.68)/.32*(1-X),z=(J,ht)=>(G.getPoint(ar(K(J)),ht),ht.y=h(ht.x,ht.z)+.16,ht),Z=230,$=new or(new ys(.052,8,6),new Or({fog:!1}),Z),tt=new mn,L=new H;for(let J=0;J<Z;J++)z(J/(Z-1),L),tt.position.copy(L),tt.updateMatrix(),$.setMatrixAt(J,tt.matrix),$.setColorAt(J,w.set("#8b7a5a"));i.add($);let bt=e?260:460,kt=new or(new eo(.19,.74,6),new bn({color:"#34492f",flatShading:!0,roughness:1}),bt),Kt=[];for(let J=0;J<90;J++)Kt.push(z(J/89,new H));for(let J=0,ht=0;J<bt&&ht<9e3;ht++){let ct=$e(ht,1)*6.283,Ot=8.5+$e(ht,2)*15,ie=Math.cos(ct)*Ot,ce=Math.sin(ct)*Ot,Ve=h(ie,ce);if(Ve>2.7||ce>11.5&&Math.abs(ie-5)<11||Jh(ie*.35,ce*.35)<.38||Kt.some(Ie=>Math.hypot(Ie.x-ie,Ie.z-ce)<1))continue;let le=.7+$e(ht,3)*.9;tt.position.set(ie,Ve+.3*le,ce),tt.scale.setScalar(le),tt.rotation.y=ct,tt.updateMatrix(),kt.setMatrixAt(J++,tt.matrix)}i.add(kt);let j=document.createElement("canvas");j.width=j.height=128;let at=j.getContext("2d"),ut=at.createRadialGradient(64,64,0,64,64,64);ut.addColorStop(0,"rgba(255,255,255,1)"),ut.addColorStop(.16,"rgba(255,255,255,.62)"),ut.addColorStop(.45,"rgba(255,255,255,.14)"),ut.addColorStop(1,"rgba(255,255,255,0)"),at.fillStyle=ut,at.fillRect(0,0,128,128);let st=new Vh(j),Et=(J,ht)=>{let ct=new Bh(new _l({map:st,color:J,blending:xh,depthWrite:!1,transparent:!0,fog:!1}));return ct.scale.setScalar(ht),i.add(ct),ct},Dt=[.03,.27,.5].map(J=>{let ht=z(J,new H),ct=new Ge(new eo(.36,.56,4),new bn({color:"#e0a94a",emissive:"#e8922a",emissiveIntensity:.8,flatShading:!0})),Ot=new H(ht.x+.62,0,ht.z-.05);Ot.y=h(Ot.x,Ot.z),ct.position.set(Ot.x,Ot.y+.22,Ot.z),ct.rotation.y=.5,i.add(ct);let ie=Et("#ffae4a",2);return ie.position.set(Ot.x,Ot.y+.3,Ot.z+.1),{m:ct,w:ie}}),Zt=z(.68,new H),Yt=new bn({color:"#4a2f1c",roughness:1}),Ut=new Wi,Bt=new Ge(new An(.075,1.15,.075),Yt),O=new Ge(new An(.6,.075,.075),Yt);Bt.position.y=.5,O.position.y=.74,Ut.add(Bt,O),Ut.position.set(Zt.x-.02,Zt.y-.1,Zt.z-.25),i.add(Ut);let se=z(1,new H),qt=new Wi,q=new Ge(new An(.95,.6,.75),new bn({color:"#fff4df",flatShading:!0})),Rt=new Ge(new to(.001,.82,.5,4),new bn({color:"#8e0019",flatShading:!0})),ee=new Ge(new An(.2,.36,.03),new bn({color:"#f6b64a",emissive:"#f6a12a",emissiveIntensity:1}));q.position.y=.3,Rt.position.y=.84,Rt.rotation.y=Math.PI/4,ee.position.set(0,.18,.39),qt.add(q,Rt,ee);let Lt=se.x+1.15,I=se.z-.1;qt.position.set(Lt,h(Lt,I)-.06,I),qt.rotation.y=.5,i.add(qt);let S=Et("#ffb347",1.8);S.position.set(Lt,qt.position.y+.3,I+.5);let k=new Wi;i.add(k);let nt=new Ge(new Hh(150,48),new bn({color:"#8f8b45",roughness:1}));nt.rotation.x=-Math.PI/2,nt.position.y=-.12,i.add(nt);let ot=new xl(jT.map(([J,ht])=>new H(J,0,ht)),!1,"catmullrom",.5),et=(J,ht)=>(ot.getPoint(ar(J),ht),ht.y=h(ht.x,ht.z)+.16,ht),wt=[];for(let J=0;J<70;J++)wt.push(et(J/69,new H));let yt=new or(new ys(.07,8,6),new Or({color:"#fff6dc",fog:!1}),70);wt.forEach((J,ht)=>{tt.position.copy(J),tt.scale.setScalar(1),tt.rotation.set(0,0,0),tt.updateMatrix(),yt.setMatrixAt(ht,tt.matrix)}),k.add(yt);let Tt=e?2400:4600,re=new or(new eo(.045,.7,4),new bn({color:"#ffffff",flatShading:!0,roughness:1}),Tt);for(let J=0,ht=0;J<Tt&&ht<6e4;ht++){let ct=-9+$e(ht,21)*27,Ot=12.5+$e(ht,22)*13.5;if(wt.some(ce=>Math.abs(ce.x-ct)<.6&&Math.abs(ce.z-Ot)<.6)||Math.hypot(ct-Lt,Ot-I)<2||Math.hypot(ct,Ot)<15.4||Jh(ct*.5,Ot*.5)<.3)continue;let ie=h(ct,Ot);tt.position.set(ct,ie+.3,Ot),tt.scale.setScalar(.75+$e(ht,23)*.6),tt.rotation.set(($e(ht,24)-.5)*.35,ht,($e(ht,25)-.5)*.35),tt.updateMatrix(),re.setMatrixAt(J,tt.matrix),re.setColorAt(J++,w.set("#e2ad45").lerp(_,$e(ht,26)*.3))}k.add(re);let pt=[];for(let J=0;pt.length<24&&J<4e3;J++){let ht=$e(J,31)*6.283,ct=Math.sqrt($e(J,32)),Ot=3+Math.cos(ht)*ct*13,ie=31.5+Math.sin(ht)*ct*5.2;Math.hypot(Ot-2.6,ie-31.4)<2.6||pt.some(ce=>Math.hypot(ce.x-Ot,ce.z-ie)<1.9)||wt.some(ce=>Math.hypot(ce.x-Ot,ce.z-ie)<1)||pt.push(new H(Ot,h(Ot,ie)-.05,ie))}let _t=new or(new An(1,.66,.8),new bn({color:"#fff3dd",flatShading:!0}),24),$t=new or(new to(.001,.88,.55,4),new bn({color:"#ffffff",flatShading:!0}),24),Xt=new or(new An(.24,.26,.84),new bn({color:"#6b5335",emissive:"#ffb13d",emissiveIntensity:0}),24);pt.forEach((J,ht)=>{let ct=1+$e(ht,33)*.5,Ot=($e(ht,34)-.5)*.9,ie=(ce,Ve,le)=>{tt.position.set(J.x,J.y+Ve*ct,J.z),tt.scale.setScalar(ct),tt.rotation.set(0,le,0),tt.updateMatrix(),ce.setMatrixAt(ht,tt.matrix)};ie(_t,.33,Ot),ie($t,.93,Ot+Math.PI/4),ie(Xt,.3,Ot),$t.setColorAt(ht,w.set(ht%3?"#8e0019":"#4a3826"))}),k.add(_t,$t,Xt);let Ct=new Wi,oe=new bn({color:"#fffaf0",flatShading:!0}),Qt=new bn({color:"#4a3826",flatShading:!0}),he=(J,ht,ct,Ot,ie,ce=0)=>{let Ve=new Ge(J,ht);return Ve.position.set(ct,Ot,ie),Ve.rotation.y=ce,Ct.add(Ve),Ve};he(new An(1.5,1.2,2.4),oe,0,.6,.5);let U=he(new to(.95,.95,2.5,3),Qt,0,1.45,.5);U.rotation.set(Math.PI/2,Math.PI,0),U.scale.set(1,1,.8),he(new An(.72,2.1,.72),oe,0,1.05,-.9),he(new eo(.6,1.5,4),Qt,0,2.85,-.9,Math.PI/4),he(new An(.07,.7,.07),Qt,0,3.85,-.9),he(new An(.4,.07,.07),Qt,0,3.95,-.9);let mt=he(new An(.34,.62,.04),new bn({color:"#8a5a1c",emissive:"#ffb13d",emissiveIntensity:.8}),0,.32,-1.28);Ct.position.set(2.6,h(2.6,31.4)-.05,31.4),Ct.scale.setScalar(1.25),k.add(Ct);let Q=pt.map(()=>Et("#ffcf7a",.9)),it=pt.map(J=>{let ht=Et("#ffb347",2.2);return ht.position.set(J.x,J.y+.5,J.z-.6),ht}),Mt=Et("#ffc978",4);Mt.position.set(2.6,Ct.position.y+1,29.6);let xt=new H,Gt=new H,Me=new Yh("#ffb85c",12,7,1.7),Pe=Et("#ffc978",1.5),St=new Ge(new ys(.07,12,10),new Or({color:"#fff3d4",fog:!1}));i.add(Me,St);let It=Et("#ff5b46",1.5),ae=new Ge(new ys(.06,12,10),new Or({color:"#ffd0c4",fog:!1}));i.add(ae);let At=z(.655,new H),te=new jt("#ff5b46"),zt=new jt("#ffc978"),Wt={top:{value:new jt},hor:{value:new jt},sun:{value:new jt},dir:{value:new H},disc:{value:0}},Be=new Ge(new ys(160,32,20),new Ii({side:zn,depthWrite:!1,fog:!1,uniforms:Wt,vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform vec3 top,hor,sun,dir;uniform float disc;varying vec3 d;void main(){vec3 n=normalize(d);float h=smoothstep(-.02,.55,n.y);vec3 c=mix(hor,top,h);float s=max(dot(n,normalize(dir)),0.);c+=sun*disc*(pow(s,7.)*.22+pow(s,60.)*.45+smoothstep(.9975,.9986,s)*.9);gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`}));i.add(Be);let ue=[];for(let J=0;J<900;J++){let ht=$e(J,7)*6.283,ct=.04+$e(J,8)*.96,Ot=Math.sqrt(1-ct*ct*.98);ue.push(Math.cos(ht)*Ot*140,ct*140,Math.sin(ht)*Ot*140)}let Ce=new Vn;Ce.setAttribute("position",new Qe(ue,3));let ze=new yl(Ce,new la({color:"#fff6e3",size:e?2.6:2,sizeAttenuation:!1,transparent:!0,fog:!1,depthWrite:!1}));i.add(ze);let Te=420,Ee=new Float32Array(Te*3);for(let J=0;J<Te*3;J++)Ee[J]=$e(J,5)*14;let we=new Vn;we.setAttribute("position",new Qe(Ee,3));let C=new yl(we,new la({color:"#ffffff",size:.055,map:st,transparent:!0,depthWrite:!1}));i.add(C);let B=new Wh("#ffffff","#54483c",.5),Y=new bl("#ffffff",1),x=new bl("#aeb4e0",.3);x.position.set(-8,7,14),i.add(B,Y,x);let D=1,F=1,W=!0;function V(){D=r.clientWidth||1,F=r.clientHeight||1,W=D/F<.95,n.setPixelRatio(Math.min(devicePixelRatio,e?1.75:2)),n.setSize(D,F,!1),s.aspect=D/F,s.fov=W?54:42,s.setViewOffset(D,F,W?0:-D*.2,W?F*.17:0,D,F),s.updateProjectionMatrix()}let lt=new H,rt=new H,dt=new H,vt=new H,Ft=new H,Jt=new H,Pt=new jt,ne=new jt("#ffd27a"),xe=new jt("#8d7c63"),Vt=new jt("#fffaf0"),pe=(J,ht,ct,Ot)=>{z(J,lt);let ie=Math.hypot(lt.x,lt.z)||1,ce=ar(ie/2.5),Ve=Se(.12,lt.x/ie,ce),le=Se(1,lt.z/ie,ce),Ie=tn(4.2,5,ht),an=1-Math.min(1,Math.abs(ht-4)),Mn=Se(6.2,8.5,Ie)+an*1.2+(W?1:0),fn=Se(2.1,1.7,Ie)-an*.9;ct.set(lt.x+Ve*Mn,lt.y+fn,lt.z+le*Mn),ct.y=Math.max(ct.y,h(ct.x,ct.z)+1.1),Ot.set(lt.x*.86,lt.y+Se(.9,1.7,Ie),lt.z*.86)};function fe(J,ht){let ct=ar(J)*6,Ot=Math.min(5,Math.floor(ct)),ie=ct-Ot,ce=tn(.12,.88,ie),Ve=Se(my[Ot],my[Ot+1],ce),le=py[Ot],Ie=py[Ot+1],an=tn(.1,.9,ie);Wt.top.value.copy(le.top).lerp(Ie.top,an),Wt.hor.value.copy(le.hor).lerp(Ie.hor,an),Wt.sun.value.copy(le.sun).lerp(Ie.sun,an),Wt.disc.value=Se(le.disc,Ie.disc,an);let Mn=Se(le.sy,Ie.sy,an),fn=tn(4.1,5,ct),Gn=tn(2,3.2,ct),Li=tn(5.12,5.9,ct);Wt.dir.value.set(Se(Se(9,30,fn),20,Li),Mn+3+Math.sin(Li*Math.PI)*30,Se(-46,46,Li)),i.fog.color.copy(Wt.hor.value).lerp(Wt.top.value,.22),i.fog.density=Se(le.fog,Ie.fog,an),B.intensity=Se(le.hi,Ie.hi,an),B.color.copy(Wt.hor.value).lerp(Vt,.45),Y.color.copy(Wt.sun.value),Y.intensity=Se(le.si,Ie.si,an),Y.position.set(Se(Se(-10,12,Gn),12,fn),Se(10,8,Gn)+fn*8,Se(Se(8,-4,Gn),14,fn)),x.intensity=Se(.25,.75,Gn),ze.material.opacity=Se(le.stars,Ie.stars,an),pe(Ve,ct,rt,dt);let ga=1-tn(0,.85,ct),Ry=t?0:Math.sin(ht*.12)*1.6;if(ga>0&&(vt.set(Ry,W?5:4.6,W?31:29),Ft.set(0,W?5.2:4.8,0),rt.lerp(vt,ga),dt.lerp(Ft,ga),rt.y=Math.max(rt.y,h(rt.x,rt.z)+1.1)),k.visible=nt.visible=ct>4.55,Li>0){Gt.subVectors(dt,rt);let Ze=Math.atan2(Gt.x,Gt.z),ei=Math.atan2(Gt.y,Math.hypot(Gt.x,Gt.z));vt.set(W?10.4:12.4,5.6,W?7.4:8.2),Ft.set(W?3:2.4,1.2,30),Gt.subVectors(Ft,vt);let Ni=Math.atan2(Gt.x,Gt.z),Br=Math.atan2(Gt.y,Math.hypot(Gt.x,Gt.z));for(;Ni-Ze>Math.PI;)Ni-=6.28318;for(;Ze-Ni>Math.PI;)Ni+=6.28318;let zr=Se(Ze,Ni,Li),tu=Se(ei,Br,Li);rt.lerp(vt,Li),rt.y+=Math.sin(Li*Math.PI)*2.4,rt.y=Math.max(rt.y,h(rt.x,rt.z)+1.3),dt.set(rt.x+Math.sin(zr)*Math.cos(tu)*10,rt.y+Math.sin(tu)*10,rt.z+Math.cos(zr)*Math.cos(tu)*10)}s.position.copy(rt),t||(s.position.x+=Math.sin(ht*.4)*.06,s.position.y+=Math.sin(ht*.55)*.04),s.lookAt(dt);let nm=t?1:1+Math.sin(ht*9)*.05+Math.sin(ht*23)*.035,Pl=tn(5.35,6,ct)*.34;Pl>0?et(Pl,L):z(Ve,L),St.position.copy(L).y+=.1,Pe.position.copy(St.position),Pe.scale.setScalar((1.5+ga*.9)*nm),Pe.material.opacity=Se(1,.55,fn),Me.position.set(L.x,L.y+.55,L.z+.25),Me.intensity=Se(7.5,3,Gn)*nm;let Il=tn(3.55,3.95,ct);Pl>0?et(Pl,Jt):z(Math.max(.655,Ve-.012),Jt),Jt.x+=.34,Jt.y=h(Jt.x,Jt.z)+.16,vt.copy(At).lerp(Jt,Il),ae.position.copy(vt).y+=.1,It.position.copy(ae.position),Pt.copy(te).lerp(zt,Il),It.material.color.copy(Pt);let Py=t?.8:.55+.45*Math.pow(.5+.5*Math.sin(ht*2.1),2);It.material.opacity=Se(Py,Se(1,.55,fn),Il),It.scale.setScalar(Se(1.1+ga*1.9,1.35,Il));let im=Ve*(Z-1)+2;for(let Ze=0;Ze<Z;Ze++)w.copy(xe).lerp(Vt,Gn*.5).lerp(Ze<=im?fn>.5?Vt:ne:w,Ze<=im?1:0),$.setColorAt(Ze,w);if($.instanceColor.needsUpdate=!0,Dt.forEach((Ze,ei)=>{Ze.w.material.opacity=(1-tn(3,4.2,ct))*(t?.8:.72+Math.sin(ht*3+ei*2)*.1),Ze.m.material.emissiveIntensity=Se(.85,.1,tn(2.8,4.2,ct))}),S.material.opacity=.5+.3*(1-fn),ct>5){let Ze=tn(5.45,6,ct);pt.forEach((ei,Ni)=>{let Br=ar(Ze*1.9-.15-$e(Ni,41)*.75),zr=Br*Br*(3-2*Br);et(.34*(1-zr)+zr,xt),xt.lerp(ei,zr*zr),xt.y=Math.max(xt.y,h(xt.x,xt.z))+.35+Math.sin(zr*Math.PI)*.9,Q[Ni].position.copy(xt),Q[Ni].material.opacity=Br>0&&Br<1?1:0,it[Ni].material.opacity=tn(.9,1,Br)*(t?.8:.72+Math.sin(ht*2+Ni)*.1)}),Xt.material.emissiveIntensity=Se(.1,1.5,tn(.5,1,Ze)),Mt.material.opacity=.25+Ze*.5}else Q.forEach(Ze=>Ze.material.opacity=0),it.forEach(Ze=>Ze.material.opacity=0),Mt.material.opacity=0;if(C.visible=!t&&ct>1.3&&ct<4.6,C.visible){C.material.opacity=Math.min(tn(1.3,2,ct),1-tn(4,4.6,ct))*.8;let Ze=we.attributes.position;for(let ei=0;ei<Te;ei++)Ze.setXYZ(ei,(Ee[ei*3]+ht*.7+Math.sin(ht+ei)*.15)%14,14-(Ee[ei*3+1]+ht*(.5+$e(ei,9)*.4))%14,Ee[ei*3+2]);Ze.needsUpdate=!0,C.position.set(s.position.x-7,s.position.y-7,s.position.z-13)}Be.position.copy(s.position),ze.position.copy(s.position),n.render(i,s)}return V(),{draw:fe,resize:V}}var QT="/climb/world/a/";var jp={fire:13.1,wind:11.7,birds:13.05,crickets:13.05},tE=Object.keys(jp),eE=["sheep1","sheep2","sheep3","owl1","owl2",...["snow","wood","grass"].flatMap(r=>[0,1,2,3,4].map(t=>r+t))],nE=[.34,.4,.55,1,.2,.24];function _y(r){let t=null,e={},n,i,s,o=null,a=null,l=0,c=0,h={sheep:6,owl:14},u=null,d=null,f=(T,b,y=.4)=>T.setTargetAtTime(b,t.currentTime,y),g=(T,b)=>{let y=t.createGain();return y.gain.value=T,y.connect(b),y},_=(T,b,y=1.3)=>{let R=t.createPanner();return R.panningModel="HRTF",R.distanceModel="inverse",R.refDistance=b,R.rolloffFactor=y,R.maxDistance=90,R.connect(T),R},m=(T,[b,y,R])=>{T.positionX?(T.positionX.value=b,T.positionY.value=y,T.positionZ.value=R):T.setPosition(b,y,R)},p=(T,b,y=0,R=1)=>{let N=t.createBufferSource();return N.buffer=e[T],N.loop=!0,N.loopStart=.25,N.loopEnd=.25+jp[T],N.playbackRate.value=R,N.connect(b),N.start(0,.25+y%jp[T]),N};function w(T,b,y,R=1){if(!e[T])return;let N=t.createBufferSource(),G=g(y,b);N.buffer=e[T],N.playbackRate.value=R,N.connect(G),N.onended=()=>G.disconnect(),N.start()}async function M(){if(t){t.state!=="running"&&t.resume().catch(()=>{});return}let T=window.AudioContext||window.webkitAudioContext;if(!T)return;t=new T({latencyHint:"playback"}),t.resume().catch(()=>{});let b=t.createDynamicsCompressor();b.threshold.value=-10,b.ratio.value=6,b.connect(t.destination),n=g(0,b),i=t.createBiquadFilter(),i.type="lowpass",i.frequency.value=18e3,i.Q.value=.3,i.connect(n),s=t.createBiquadFilter(),s.type="lowpass",s.frequency.value=18e3,s.Q.value=.3,s.connect(n);let y=async R=>{try{let N=await fetch(QT+R+".mp3?v=6");N.ok&&(e[R]=await t.decodeAudioData(await N.arrayBuffer()))}catch{}};d=Promise.all(tE.map(y)).then(()=>(v(),Promise.all(eE.map(y))))}function v(){o={wind:g(0,i),birds:g(0,i),crickets:g(0,i),hearth:_(s,1.1),ring:_(i,1.5),hg:null,rg:null},o.air=t.createBiquadFilter(),o.air.type="lowpass",o.air.frequency.value=700,o.air.connect(o.wind);let T=b=>{if(!t.createStereoPanner)return o.air;let y=t.createStereoPanner();return y.pan.value=b,y.connect(o.air),y};e.wind&&(p("wind",T(-.75)),p("wind",T(.75),5.7,.93)),e.birds&&p("birds",o.birds),e.crickets&&p("crickets",o.crickets),o.hg=g(0,o.hearth),o.rg=g(0,o.ring),e.fire&&(p("fire",o.hg),p("fire",o.rg,6.2,.96)),m(o.hearth,[0,.45,-2.5])}let P=T=>.5+.28*Math.sin(T*.31)+.16*Math.sin(T*.73+1.3)+.1*Math.sin(T*1.71+.4);function A(T,b){if(!t||!o)return;u=T;let y=t.listener,R=Math.hypot(T.fx,T.fz)||1;y.positionX?(f(y.positionX,T.x,.03),f(y.positionY,T.y,.03),f(y.positionZ,T.z,.03),f(y.forwardX,T.fx/R,.03),f(y.forwardY,0,.03),f(y.forwardZ,T.fz/R,.03),y.upY.value=1):(y.setPosition(T.x,T.y,T.z),y.setOrientation(T.fx/R,0,T.fz/R,0,1,0)),f(n.gain,r.on()&&!document.hidden?.9*r.level():0,.25);let N=T.in?Math.max(0,1-Math.hypot(T.x,T.z-3)/3.2):0,G=nE[T.camp],X=P(b);f(i.frequency,T.in?420+N*2600:18e3,.25),f(s.frequency,T.in?18e3:1500,.25),f(o.wind.gain,G*(.35+X*.9)*(T.in?.55:1),.5),f(o.air.frequency,420+G*900*X+(T.camp===3?500:0),.6);let K=T.camp>3;if(f(o.birds.gain,T.night?0:(K?.55:T.camp===3?0:.16)*(T.in?.5:1),1),f(o.crickets.gain,T.night&&K?.5*(T.in?.5:1):0,1),f(o.hg.gain,1.25,.3),T.ring&&m(o.ring,T.ring),f(o.rg.gain,T.ring?1.3:0,.3),a&&a.camp===T.camp){let z=Math.hypot(T.x-a.x,T.z-a.z);if(z<1.4?l+=z:l=0,l>.74){l=0,c++;let Z=T.in||Math.abs(T.x)<2.75&&T.z>2.6&&T.z<4.95,$=Z?"wood":T.camp<4?"snow":"grass";w($+Math.floor(Math.random()*5),n,(Z?.3:$==="snow"?.5:.34)*(.85+Math.random()*.3),.92+Math.random()*.16+c%2*.03)}}if(a={x:T.x,z:T.z,camp:T.camp},T.sheep.length&&(h.sheep-=T.dt)<0){h.sheep=(T.sheep.length>1?7:15)+Math.random()*16;let z=_(i,2.2,1.1);m(z,T.sheep[Math.floor(Math.random()*T.sheep.length)]),w("sheep"+(1+Math.floor(Math.random()*3)),z,.5,.9+Math.random()*.16),setTimeout(()=>z.disconnect(),4e3)}if(T.night&&T.camp!==3&&(h.owl-=T.dt)<0){h.owl=24+Math.random()*40;let z=Math.random()*6.28,Z=_(i,12,1);m(Z,[Math.cos(z)*30,9,Math.sin(z)*30]),w("owl"+(1+Math.floor(Math.random()*2)),Z,.45,.95+Math.random()*.08),setTimeout(()=>Z.disconnect(),8e3)}}let E=()=>{t&&n&&f(n.gain,r.on()&&!document.hidden?.9*r.level():0,.2)};return document.addEventListener("visibilitychange",()=>{t&&(E(),document.hidden?setTimeout(()=>document.hidden&&t.suspend().catch(()=>{}),700):t.resume().catch(()=>{}))}),{start:M,tick:A,quiet:E,get state(){return{ctx:t?.state,loaded:Object.keys(e).length,scene:u,gain:n?.gain.value,wall:i?.frequency.value,wind:o?.wind.gain.value,steps:c,C:t,out:n}}}}var ft=(r,t=document)=>t.querySelector(r),We=(r,t=document)=>[...t.querySelectorAll(r)],Kh=r=>{try{return JSON.parse(localStorage.getItem(r)||"{}")}catch{return{}}},ui=(r,t)=>`<p class="verse">${r} <cite>${t}</cite></p>`,wl=r=>`<div class="checks">${r.map(t=>`<label><input type="checkbox">${t}</label>`).join("")}</div>`,Sl='<p class="fine">Your notes are saved only on this device. <button type="button" class="link erase">Erase my notes</button></p><p class="fine">In danger now, call 911. In crisis in the U.S., call or text 988.</p>',Tl=(r,t,e,n)=>{let i=document.createElement("dialog");return i.id=r,i.className="lesson",i.style.setProperty("--n",e.length),i.setAttribute("aria-labelledby",r+"T"),i.innerHTML=`<div class="sheet"><header><div class="bar"><h2 id="${r}T">${t}</h2><button class="x" type="button" data-close aria-label="Close ${t}"></button></div><nav class="tabs" aria-label="Steps in ${t}"><i class="line"><b></b></i>${e.map(s=>`<button type="button">${s}</button>`).join("")}</nav></header><div class="view">${n.map(([s,o])=>`<section class="pane"><div>${s}</div><div>${o}</div></section>`).join("")}</div><footer><button class="btn ink back" type="button">Back</button><button class="btn red next" type="button">Next</button></footer></div>`,document.body.append(i),i},un=(r,t,e="")=>`<label>${t}<input data-n="${r}" autocomplete="off" placeholder="${e}"></label>`,Hn=(r,t,e=3)=>`<label>${t}<textarea data-n="${r}" rows="${e}"></textarea></label>`,Fr=r=>String(r).padStart(2,"0");function Qp(r,t){let e=o=>`${o.getFullYear()}${Fr(o.getMonth()+1)}${Fr(o.getDate())}`,n=new Date().toISOString().replace(/[-:]|\.\d+/g,""),i=r.map((o,a)=>["BEGIN:VEVENT",`UID:${Date.now()}-${a}@outwardnow.com`,`DTSTAMP:${n}`,...o.time?[`DTSTART:${e(o.at)}T${Fr(o.at.getHours())}${Fr(o.at.getMinutes())}00`,"DURATION:PT1H",...o.rule?[`RRULE:${o.rule}`]:[]]:[`DTSTART;VALUE=DATE:${e(o.at)}`],`SUMMARY:${o.title}`,`DESCRIPTION:${o.note}`,"END:VEVENT"].join(`\r
`)).join(`\r
`),s=document.createElement("a");s.href=URL.createObjectURL(new Blob([`BEGIN:VCALENDAR\r
VERSION:2.0\r
PRODID:-//OutwardNow//Rescue Climb//EN\r
${i}\r
END:VCALENDAR\r
`],{type:"text/calendar"})),s.download=t,document.body.append(s),s.click(),s.remove(),setTimeout(()=>URL.revokeObjectURL(s.href),4e3)}function yy({pop:r,shut:t,go:e,still:n}){let i=null,s=ft("#reveal");function o(C){ft(".rv > p",s).textContent=C.from,ft("#rvT").textContent=C.say;let B=document.createElement("cite");B.textContent=C.ref,ft(".rv .verse").replaceChildren(C.verse+" ",B),ft("#onward").textContent=C.go,ft(".rv [data-close]").textContent=C.stay,i=C.then,r("reveal")}ft("#onward").onclick=()=>t("reveal",i);function a(C){let B=ft("#"+C.id),Y={step:0,notes:{},done:[],...Kh(C.key)};Y.notes||(Y.notes={}),Y.done||(Y.done=[]);let x=()=>{try{localStorage.setItem(C.key,JSON.stringify(Y))}catch{}},D=We(".pane",B),F=We(".tabs button",B),W=We(".checks input",B),V=ft(".again",B),lt=We("[data-n]",B),rt={d:B,mem:Y,save:x,fields:lt},dt=-1,vt=D.length,Ft=document.createElement("span");Ft.className="saved",Ft.textContent="Saved",ft(".bar h2",B).after(Ft);let Jt=()=>gt.timeline({overwrite:!0}).to(Ft,{autoAlpha:1,duration:.2,overwrite:!0}).to(Ft,{autoAlpha:0,duration:.6,delay:1.1}),Pt=()=>W.every(Vt=>Vt.checked);function ne(Vt,pe){if(Vt===dt||Vt<0||Vt>=vt)return;let fe=Vt>dt?1:-1,J=D[dt],ht=D[Vt];dt=Y.step=Vt,x(),D.forEach(ct=>{gt.killTweensOf(ct),ct!==J&&ct!==ht&&gt.set(ct,{autoAlpha:0})}),ht.scrollTop=0,J&&!pe?(gt.to(J,{xPercent:-28*fe,autoAlpha:0,duration:.45,ease:"power3.inOut"}),gt.fromTo(ht,{xPercent:100*fe,autoAlpha:1},{xPercent:0,duration:.6,ease:"power3.inOut"}),gt.fromTo(We(":scope > div > *",ht),{y:24,opacity:0},{y:0,opacity:1,duration:.55,delay:.28,stagger:.045,ease:"power2.out",clearProps:"transform,opacity"})):(J&&gt.set(J,{autoAlpha:0}),gt.set(ht,{autoAlpha:1,xPercent:0})),gt.to(ft(".tabs b",B),{scaleX:(Vt+1)/vt,duration:pe?0:.6,ease:"power3.inOut"}),F.forEach((ct,Ot)=>Ot===Vt?ct.setAttribute("aria-current","step"):ct.removeAttribute("aria-current")),ft(".back",B).hidden=Vt===0,ft(".next",B).textContent=Vt<vt-1?"Next: "+C.names[Vt+1]:"Done for now",C.enter&&C.enter(Vt,rt)}F.forEach((Vt,pe)=>Vt.onclick=()=>ne(pe)),ft(".back",B).onclick=()=>ne(dt-1),ft(".next",B).onclick=()=>dt<vt-1?ne(dt+1):t(C.id),lt.forEach(Vt=>{Vt.value=Y.notes[Vt.dataset.n]||"",Vt.addEventListener("input",()=>{Y.notes[Vt.dataset.n]=Vt.value,x(),Jt(),navigator.storage?.persist?.(),C.typed&&C.typed(Vt.dataset.n,rt)})}),W.forEach((Vt,pe)=>{Vt.checked=!!Y.done[pe],Vt.onchange=()=>{Y.done[pe]=Vt.checked,x(),Jt(),V.hidden=!Pt(),Pt()&&setTimeout(()=>o(C.reveal),450)}}),V.hidden=!Pt(),V.onclick=()=>o(C.reveal);let xe=0;return ft(".erase",B).onclick=Vt=>{let pe=Vt.target;if(!xe){xe=1,pe.textContent="Tap again to erase",setTimeout(()=>{xe=0,pe.textContent.startsWith("Tap")&&(pe.textContent="Erase my notes")},4e3);return}xe=0,Object.assign(Y,{step:vt-1,notes:{},done:[]}),C.wipe&&C.wipe(rt);try{localStorage.removeItem(C.key)}catch{}lt.forEach(fe=>fe.value=""),W.forEach(fe=>fe.checked=!1),V.hidden=!0,C.typed&&lt.forEach(fe=>C.typed(fe.dataset.n,rt)),pe.textContent="Erased"},rt.to=ne,rt.open=()=>{r(C.id);for(let[pe,fe]of Object.entries(C.carry||{}))if(Y.notes[pe]===void 0)for(let[J,ht]of fe){let ct=(Kh("rescue-climb-"+J).notes||{})[ht];if(!ct)continue;Y.notes[pe]=ct;let Ot=lt.find(ie=>ie.dataset.n===pe);if(Ot){Ot.value=ct;let ie=document.createElement("small");ie.className="from",ie.textContent="Carried from "+{base:"Base Camp",camp1:"Camp One",high:"High Camp",summit:"the Summit",home:"the Way Home"}[J],Ot.after(ie)}break}try{localStorage.setItem("rescue-climb-last",C.id)}catch{}x();let Vt=Math.min(Y.step||0,vt-1);dt=-1,ne(Vt,!0)},rt.cfg=C,rt.checks=W,C.ready&&C.ready(rt),rt}let l=C=>C.trim().split(/\s+/).map(B=>B[0]).slice(0,2).join("").toUpperCase(),c=null;function h(C,B){let Y=C.notes.e||"",x=!!Y.trim();ft("#pn").textContent=x?l(Y):"?",!(x===c&&!B)&&(c=x,gt.to("#pc",{attr:{fill:x?"#8E0019":"#FFFDF8"},duration:.4}),ft("#pc").style.strokeDasharray=x?"none":"",ft("#pn").setAttribute("fill",x?"#FFF6E3":"#2A241C"),gt.killTweensOf("#rope"),x?gt.timeline().set("#rope",{attr:{d:"M66 58 C130 130 230 130 294 58"}}).fromTo("#rope",{drawSVG:"0%"},{drawSVG:"100%",duration:.8,ease:"power2.inOut"}).to("#rope",{attr:{d:"M66 50 C130 56 230 56 294 50"},duration:1,ease:"elastic.out(1,.35)"}):gt.set("#rope",{drawSVG:"0% 16%",attr:{d:"M66 58 C130 130 230 130 294 58"}}))}function u(){gt.fromTo(".flock i:not(.one)",{scale:0},{scale:1,duration:.4,stagger:.006,delay:.5,ease:"back.out(2)"}),gt.killTweensOf(".flock .one"),gt.timeline().fromTo(".flock .one",{scale:0},{scale:0,duration:1.5}).to(".flock .one",{scale:1.5,duration:.8,ease:"elastic.out(1,.4)"})}ft(".flock").innerHTML="<i></i>".repeat(99)+'<i class="one"></i>';let d=["Pride","Resentment","Hurry","Tiredness","Fear","Something else"],f=ft("#inpack"),g=ft("#laid"),_=C=>{ft("#packline").textContent=C.laid.length?"He already knows, and He still called you. Give it to Him now.":"Nobody else sees this. Or just name it to God."},m=a({id:"base",key:"rescue-climb-base",names:["The Call","Heart","Partnership","Camp check"],reveal:{from:"What Base Camp shows you",say:"He came looking for me first.",verse:"\u201CWe love him, because he first loved us.\u201D",ref:"1 John 4:19",go:"Climb on to Camp One",stay:"Stay at Base Camp",then:()=>t("base",()=>e(2))},enter:(C,{mem:B})=>{C===0&&u(),C===2&&h(B,!0)},typed:(C,{mem:B})=>{C==="e"&&h(B)},wipe:({mem:C})=>{C.laid=[],We("button",g).forEach(B=>{B.setAttribute("aria-pressed",!1),f.append(B)}),_(C)},ready:({mem:C,save:B})=>{C.laid||(C.laid=[]),d.forEach(Y=>{let x=document.createElement("button");x.type="button",x.textContent=Y;let D=()=>{let F=C.laid.includes(Y);x.setAttribute("aria-pressed",F),(F?g:f).append(x)};D(),x.onclick=()=>{let F=Qi.getState(".stones button"),W=C.laid.includes(Y);C.laid=W?C.laid.filter(V=>V!==Y):[...C.laid,Y],B(),D(),_(C),x.focus({preventScroll:!0}),Qi.from(F,{duration:.7,ease:W?"power3.out":"bounce.out",nested:!0,stagger:.015}),W||gt.fromTo(".pack",{y:0},{y:-7,duration:.22,yoyo:!0,repeat:1,ease:"power2.out"})}}),_(C)}});function p(C,B,Y,x){let D=0,F=(V,lt,rt=0)=>{let dt=document.createElement("p");dt.className="b "+V,dt.textContent=lt,C.append(dt),gt.fromTo(dt,{y:22,scale:.92,autoAlpha:0,transformOrigin:V==="you"?"100% 100%":"0% 100%"},{y:0,scale:1,autoAlpha:1,duration:.5,delay:rt,ease:"back.out(1.6)"})},W=()=>{let V=Y[D];C.replaceChildren(),F("them",V.them),B.replaceChildren(...V.say.map(([lt,rt,dt,vt])=>{let Ft=document.createElement("button");return Ft.type="button",Ft.className="pick",Ft.textContent=lt,Ft.onclick=()=>{B.replaceChildren(),F("you",lt),F("them",rt,n?0:.8);let Jt=document.createElement("p");Jt.className="why "+(dt?"good":"again"),Jt.textContent=vt,C.append(Jt),gt.from(Jt,{autoAlpha:0,y:12,delay:n?0:1.5,duration:.4});let Pt=document.createElement("button");Pt.type="button",Pt.className="btn ink",Pt.textContent=dt?D<Y.length-1?"Next person":"Start over":"Try another answer",Pt.onclick=()=>{dt&&(D=(D+1)%Y.length,D||x&&x()),W()},B.append(Pt)},Ft})),gt.from(B.children,{y:16,autoAlpha:0,duration:.4,stagger:.08,delay:.35})};W()}let w=[["Map","God\u2019s Word shows the way.","\u201CThy word is a lamp unto my feet, and a light unto my path.\u201D","Psalm 119:105"],["Headlamp","The Spirit guides one step at a time.","\u201C\u2026he will guide you into all truth\u2026\u201D","John 16:13"],["Rope","Prayer and a partner.","\u201C\u2026a threefold cord is not quickly broken.\u201D","Ecclesiastes 4:12"],["Helmet","Hope guards a tired mind.","\u201C\u2026and for an helmet, the hope of salvation.\u201D","1 Thessalonians 5:8"],["First aid","Compassion that comes close.","\u201CAnd went to him, and bound up his wounds\u2026\u201D","Luke 10:34"],["Food","A place at your table.","\u201CBe not forgetful to entertain strangers\u2026\u201D","Hebrews 13:2"],["Extra coat","Dignity. Cover people, don\u2019t expose them.","\u201CNaked, and ye clothed me\u2026\u201D","Matthew 25:36"],["Shelter","A church that makes room.","Read how the first believers ate, prayed and shared together.","Acts 2:42\u201347"]],M='<svg class="moses" viewBox="0 0 360 230" role="img" aria-label="Moses on the hill with his arms raised. They sink unless his friends hold them up."><defs><linearGradient id="ms" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2C2C47"/><stop offset="1" stop-color="#D2763F"/></linearGradient><clipPath id="mc"><rect width="360" height="230" rx="14"/></clipPath></defs><g clip-path="url(#mc)"><rect width="360" height="230" fill="url(#ms)"/><circle class="sun2" cx="290" cy="70" r="22" fill="#FFD98A"/><path d="M0 200 Q180 120 360 200 V230 H0Z" fill="#1F181D"/><path d="M130 172 q50 -16 100 0 v18 h-100z" fill="#5b4b45"/><g class="aaron" opacity="0"><circle cx="104" cy="92" r="12" fill="#E8C983"/><path d="M88 176 L96 108 H112 L120 176Z" fill="#8E0019"/><path d="M108 116 L142 84" stroke="#8E0019" stroke-width="10" stroke-linecap="round"/></g><g class="hur" opacity="0"><circle cx="256" cy="92" r="12" fill="#E8C983"/><path d="M240 176 L248 108 H264 L272 176Z" fill="#6E7F4C"/><path d="M252 116 L218 84" stroke="#6E7F4C" stroke-width="10" stroke-linecap="round"/></g><path d="M154 176 L168 106 H192 L206 176Z" fill="#FFF6E3"/><circle cx="180" cy="88" r="15" fill="#E8C983"/><path d="M168 92 q12 30 24 0z" fill="#FFF6E3"/><path class="armL" d="M170 116 L142 72" stroke="#FFF6E3" stroke-width="11" stroke-linecap="round"/><path class="armR" d="M190 116 L218 72" stroke="#FFF6E3" stroke-width="11" stroke-linecap="round"/></g></svg>',v=["A call","A meal","A kindness","A prayer","A visit, if I\u2019m invited"],A=`<svg class="trail" viewBox="0 0 360 150" aria-hidden="true"><path d="M0 150 L70 104 L130 122 L210 78 L270 92 L360 30 V150Z" fill="#E8D5A6"/><path id="tr" d="M38 118 C66 92 88 84 110 84 S156 110 182 104 S226 66 254 62 S300 50 324 34" fill="none" stroke="#B08A45" stroke-width="3" stroke-dasharray="3 9" stroke-linecap="round"/>${[[38,118],[110,84],[182,104],[254,62],[324,34]].map(([C,B])=>`<g class="ft" transform="translate(${C} ${B})"><circle r="17" fill="#FFFDF8" stroke="#2A241C" stroke-width="1.5"/><path d="M-4 7 C-9 1 -7 -9 -1 -10 C5 -10 5 -2 3 2 C2 6 0 10 -4 7Z" fill="#2A241C"/></g>`).join("")}</svg>`;Tl("camp1","Camp One",["Pray","Pack","Walk","Listen","Check"],[['<h3 class="big">Hold the rope</h3><p>When one climber moves, the other holds the rope. It\u2019s called belaying. They can\u2019t climb for you. They can keep a slip from becoming a fall.</p>'+ui("\u201C\u2026and Aaron and Hur stayed up his hands\u2026 and his hands were steady until the going down of the sun.\u201D","Exodus 17:12")+"<p>Prayer isn\u2019t a lever. It won\u2019t make someone say yes. It puts them, and us, in the Father\u2019s hands.</p>","<h4>Moses is getting tired. Who will help?</h4>"+M+'<div class="row"><button class="btn ink" type="button" data-h="aaron" aria-pressed="false">Send Aaron</button><button class="btn ink" type="button" data-h="hur" aria-pressed="false">Send Hur</button></div><p id="arms" role="status"></p>'+un("a","Who I\u2019m praying for","Initials are fine")+un("b","What I\u2019m asking God to do")+'<label>Our first prayer time<input type="datetime-local" data-n="c"></label><button class="btn ink" type="button" id="calp">Add it to my calendar, weekly</button><p class="fine" id="calpm" role="status"></p>'],['<h3 class="big">Pack your tools</h3><p>Nobody packs the night they\u2019re needed. What would you want in reach when someone\u2019s hurting?</p><div class="stones gear" id="shelf" aria-label="On the table"></div><div class="pack"><div class="stones" id="bag" aria-label="In your pack"></div></div><div class="note tool" id="tool" role="status"></div>',"<h4>Your story, first draft</h4><p>The best tool you own is a true story. Don\u2019t polish it. You\u2019ll use it at the Summit, and again on the Way Home.</p>"+Hn("d","My life before",2)+Hn("e","How I met Jesus",2)+Hn("f","What\u2019s different now",2)+"<p>If you\u2019ve known Jesus since you were small, say that. A quiet story is still a rescue.</p>"],['<h3 class="big">Walk steady</h3><p>Work boots take the shape of the person who wears them, a day at a time. Trust is made the same way.</p>'+ui("\u201CAnd your feet shod with the preparation of the gospel of peace.\u201D","Ephesians 6:15")+"<p>If five is too many, choose one, and keep it. If someone has asked for space, your step is prayer.</p>","<h4>Five small steps this week</h4>"+A+'<p class="fine">Write each step. Tap its footprint when it\u2019s done, and come back any day.</p><div class="steps">'+v.map((C,B)=>`<div><button type="button" class="foot" data-f="${B}" aria-pressed="false" aria-label="Step ${B+1} done"></button><input data-n="s${B}" aria-label="Step ${B+1}" autocomplete="off" placeholder="${C}"></div>`).join("")+'</div><p id="walked" role="status"></p>'],['<h3 class="big">Listen first</h3><p>In first aid, you look before you move anyone. With a hurting heart, you listen before you speak.</p>'+ui("\u201C\u2026let every man be swift to hear, slow to speak, slow to wrath.\u201D","James 1:19")+"<p><b>Ask:</b> \u201CWould you like me to listen?\u201D<br><b>Say it back:</b> \u201CIt sounds like\u2026\u201D<br><b>Offer:</b> \u201CWhat would help?\u201D</p>",'<h4>What would you say?</h4><div class="talk" id="aid" role="log"></div><div class="picks" id="aidP"></div>'+un("g","Our church\u2019s care contact","Name and number")+"<p>We\u2019re friends, not counselors. In danger now, call 911. In crisis in the U.S., call or text 988. Never promise to keep a secret about someone\u2019s safety.</p>"],['<h3 class="big">Camp check</h3><p>Take your time. Tick these before High Camp.</p>'+wl(["My partner and I have a prayer time.","I know which tool I need to pack.","I wrote the first draft of my story.","I chose small steps, and I\u2019ll keep them.","I can listen and say back what I heard."])+'<button class="btn ink again" type="button" hidden>See what Camp One shows you</button>',"<h4>Who held you up?</h4>"+Hn("h","Someone who prayed for me when I was tired")+"<p>You could tell them today.</p>"+Sl]]);let E={aaron:!1,hur:!1},T=()=>{let C=E.aaron+E.hur;ft("#arms").textContent=["His arms are heavy, and they\u2019re starting to drop.","One friend helps. The other arm is still sinking.","Steady, until the going down of the sun. Nobody did it alone."][C],[["aaron",".armL","170 116",-1],["hur",".armR","190 116",1]].forEach(([B,Y,x,D])=>{gt.to(".moses ."+B,{opacity:E[B]?1:0,x:E[B]?0:D*40,duration:.7,ease:"power3.out"}),gt.killTweensOf(Y),E[B]?gt.to(Y,{rotation:0,svgOrigin:x,duration:.7,ease:"back.out(1.5)"}):gt.to(Y,{rotation:D*82,svgOrigin:x,duration:n?.1:7,ease:"sine.inOut"})}),gt.to(".sun2",{y:C===2?130:0,duration:C===2?4:1,ease:"sine.inOut"})},b=([C,B,Y,x])=>{let D=ft("#tool");D.innerHTML=`<p><b>${C}.</b> ${B}</p><p class="verse">${Y} <cite>${x}</cite></p>`,gt.fromTo(D,{y:16,autoAlpha:0},{y:0,autoAlpha:1,duration:.45,ease:"power3.out"})},y=C=>{let B=C.steps.filter(Boolean).length;We(".ft").forEach((Y,x)=>{gt.to(Y.children[0],{attr:{fill:C.steps[x]?"#8E0019":"#FFFDF8"},duration:.35}),gt.to(Y.children[1],{attr:{fill:C.steps[x]?"#FFF6E3":"#2A241C"},duration:.35})}),We(".foot").forEach((Y,x)=>Y.setAttribute("aria-pressed",!!C.steps[x])),ft("#walked").textContent=B?`${B} of 5 kept. ${B===5?"That\u2019s a week of steady love.":"One step kept is worth more than five promised."}`:""},R=a({id:"camp1",key:"rescue-climb-camp1",names:["Pray","Pack","Walk","Listen","Camp check"],carry:{a:[["base","a"]]},reveal:{from:"What Camp One shows you",say:"I never climb alone.",verse:"\u201C\u2026lo, I am with you alway, even unto the end of the world.\u201D",ref:"Matthew 28:20",go:"Climb on to High Camp",stay:"Stay at Camp One",then:()=>t("camp1",()=>e(3))},enter:(C,{mem:B})=>{C||T(),C===2&&(gt.fromTo("#tr",{drawSVG:"0%"},{drawSVG:"100%",duration:1.4,ease:"power2.inOut",clearProps:"strokeDashoffset,strokeDasharray"}),y(B))},wipe:({mem:C})=>{C.gear=[],C.steps=[],We("#bag button").forEach(B=>ft("#shelf").append(B)),y(C)},ready:({mem:C,save:B})=>{C.gear||(C.gear=[]),C.steps||(C.steps=[]);let Y=ft("#shelf"),x=ft("#bag");w.forEach(D=>{let F=document.createElement("button");F.type="button",F.textContent=D[0];let W=()=>{let V=C.gear.includes(D[0]);F.setAttribute("aria-pressed",V),(V?x:Y).append(F)};W(),F.onclick=()=>{let V=Qi.getState("#camp1 .stones button");C.gear.includes(D[0])?F.dataset.seen&&(C.gear=C.gear.filter(rt=>rt!==D[0])):C.gear=[...C.gear,D[0]],F.dataset.seen=1,B(),W(),b(D),F.focus({preventScroll:!0}),Qi.from(V,{duration:.7,ease:"power3.inOut",nested:!0})}}),ft("#tool").innerHTML="<p>Tap a tool to pack it and see what it\u2019s for.</p>",p(ft("#aid"),ft("#aidP"),[{them:"\u201CI feel like a failure.\u201D",say:[["\u201CDon\u2019t feel that way.\u201D","\u201COkay. Never mind.\u201D",0,"It was kind, but it closed the door. Try one that stays with them."],["\u201CIt sounds like you\u2019re carrying a lot. Want to tell me about it?\u201D","\u201CYeah. I really do.\u201D",1,"You said it back, and you left the door open."],["\u201CHere\u2019s what I did when that happened to me.\u201D","\u201CHm. Good for you.\u201D",0,"Your story may help later. Theirs comes first."]]},{them:"\u201CI miss my dad.\u201D",say:[["\u201CI\u2019m so sorry. What was he like?\u201D","\u201CHe used to sing in the truck. Badly.\u201D",1,"You gave them room to remember."],["\u201CHe\u2019s in a better place.\u201D","\u201CI guess.\u201D",0,"We can\u2019t always know that, and it ends the talk. Try asking about him."],["\u201CAt least he\u2019s not hurting now.\u201D","\u201CI still want him back.\u201D",0,"\u201CAt least\u201D makes grief feel small. Try again."]]},{them:"\u201CChurch people hurt me.\u201D",say:[["\u201COur church isn\u2019t like that.\u201D","\u201CThat\u2019s what they all say.\u201D",0,"Defending us can sound like doubting them. Try again."],["\u201CYou have to forgive them.\u201D","\u201CI knew you\u2019d say that.\u201D",0,"Too soon. Listen first."],["\u201CThat shouldn\u2019t have happened. Thank you for telling me.\u201D","\u201CI\u2019ve never said that out loud before.\u201D",1,"You believed them. That\u2019s where healing often starts."]]}])}});We("[data-h]").forEach(C=>C.onclick=()=>{E[C.dataset.h]=!E[C.dataset.h],C.setAttribute("aria-pressed",E[C.dataset.h]),T()}),We(".foot").forEach((C,B)=>C.onclick=()=>{R.mem.steps[B]=!R.mem.steps[B],R.save(),y(R.mem),R.mem.steps[B]&&gt.fromTo(We(".ft")[B].children,{scale:.3,transformOrigin:"center"},{scale:1,duration:.7,ease:"elastic.out(1,.45)"})}),ft("#calp").onclick=()=>{let C=R.mem.notes.c;if(!C){ft("#calpm").textContent="Choose a day and time first.";return}Qp([{at:new Date(C),time:!0,rule:"FREQ=WEEKLY;COUNT=10",title:"Pray with my partner",note:"On belay? Belay on."}],"prayer-time.ics"),ft("#calpm").textContent="Your calendar file is ready. It repeats each week for ten weeks."};let N=[["a",40,196],["b",104,160],["c",88,112],["d",170,96],["e",228,124],["f",306,58]],G=`<svg class="route" viewBox="0 0 360 230" role="img" aria-label="A trail map. Each answer lights the next marker."><rect width="360" height="230" rx="14" fill="#F1E4C4"/><g fill="none" stroke="#CDB277" stroke-width="1.5"><path d="M-10 150 C60 90 120 130 190 70 S320 20 380 60"/><path d="M-10 182 C70 122 140 160 210 100 S330 60 380 96"/><path d="M-10 214 C80 158 150 190 230 138 S340 104 380 132"/><path d="M60 250 C130 200 190 214 260 176 S350 150 380 168"/></g><path class="rl" d="M40 196 C64 190 92 180 104 160 S74 130 88 112 S136 92 170 96 S208 128 228 124 S280 84 306 58" fill="none" stroke="#8E0019" stroke-width="4" stroke-linecap="round"/>${N.map(([C,B,Y],x)=>`<g class="wp" data-w="${C}"><circle cx="${B}" cy="${Y}" r="15" fill="#FFFDF8" stroke="#2A241C" stroke-width="2"/><text x="${B}" y="${Y+5}">${x+1}</text></g>`).join("")}</svg>`,X=[["She asks what you did on Sunday.","go","She opened the door. Answer simply, and ask about her weekend too."],["He\u2019s in the middle of an argument.","wait","He needs room first. Check on him tomorrow."],["She\u2019s home sick and alone.","go","Go with soup. Kindness needs no speech."],["He said, \u201CPlease don\u2019t bring that up again.\u201D","pray","Honor his words. Stay his friend, and keep praying."]],K=[["Disappointed in themselves","\u201CI thought I\u2019d be further along by now.\u201D","\u201CWhat were you hoping for?\u201D",22,30],["Disappointed by family","\u201CWe don\u2019t really talk anymore.\u201D","\u201CWhat do you miss most?\u201D",74,22],["Health falling apart","\u201CI can\u2019t keep living like this.\u201D","\u201CWho\u2019s helping you with that?\u201D",36,72],["Desperate for freedom","\u201CI\u2019ve tried to quit so many times.\u201D","\u201CWhat would free look like?\u201D",82,66]];Tl("high","High Camp",["Route","Weather","Search","Check"],[['<h3 class="big">Set the route</h3><p>Good climbers ask for directions before they\u2019re lost. They study the map, watch the sky, and decide ahead of time when they\u2019ll turn around.</p>'+ui("\u201CA man\u2019s heart deviseth his way: but the LORD directeth his steps.\u201D","Proverbs 16:9")+"<p>Plan for someone you already know. If they\u2019ve asked you not to contact them, honor it. Your route is prayer.</p>",G+un("a","1. The one","Initials are fine")+un("b","2. Where we already see each other")+un("c","3. A good day")+un("d","4. One act of kindness")+un("e","5. Who\u2019s praying while I go")+un("f","6. If they say no, I will","Thank them, and stay their friend")],['<h3 class="big">Check the weather</h3><p>A good climber can turn around without feeling like a failure. The mountain will be there tomorrow.</p>'+ui("\u201CWalk in wisdom toward them that are without, redeeming the time.\u201D","Colossians 4:5")+un("g","I\u2019ll know it\u2019s time to wait when"),'<h4>Go, wait or pray?</h4><div class="sky" id="sky"><p id="skyT"></p><p id="skyA" role="status"></p></div><div class="row answers"><button class="btn ink" type="button" data-s="go">Go</button><button class="btn ink" type="button" data-s="wait">Wait</button><button class="btn ink" type="button" data-s="pray">Pray</button></div><div class="pn"><span id="skyC">1 of 4</span><button type="button" id="skyN">Next one</button></div>'],['<h3 class="big">Go and find them</h3><p>Searchers do something surprising. They stop walking and go quiet, because a weak voice is easy to miss.</p>'+ui("\u201CAnd when Jesus came to the place, he looked up, and saw him\u2026\u201D","Luke 19:5")+"<p>The book <i>The Biopsy of a Soul</i> names four signs that someone may be ready for help. They\u2019re ways to listen. They\u2019re never labels.</p>",'<h4>Move your light. Find four people.</h4><div class="dark" id="dark">'+K.map(([C,,,B,Y],x)=>`<button type="button" data-g="${x}" style="left:${B}%;top:${Y}%" aria-label="Someone in the dark"></button>`).join("")+'<i class="veil"></i></div><p id="foundN" role="status">0 of 4 found</p><div class="note" id="sign"><p>Drag slowly across the mountain.</p></div>'+un("h","My first question","\u201CI\u2019ve been thinking about you. How have you been?\u201D")],['<h3 class="big">Camp check</h3><p>Take your time. Tick these before the Summit.</p>'+wl(["I have a route for one person.","I know when I\u2019ll wait or turn around.","I have a first question that sounds like me.","Someone is praying while I go."])+'<button class="btn ink again" type="button" hidden>See what High Camp shows you</button>',"<h4>Look back down the trail</h4>"+Hn("i","Where I can see God was already at work in their life")+Sl]]);let z=C=>{let B=0;N.forEach(([Y],x)=>{let D=!!(C.notes[Y]||"").trim();D&&(B=x);let F=ft(`.wp[data-w=${Y}]`);gt.to(F.children[0],{attr:{fill:D?"#8E0019":"#FFFDF8"},duration:.35}),F.children[1].style.fill=D?"#FFF6E3":"#2A241C"}),gt.to(".rl",{drawSVG:`0% ${[0,19,36,57,74,100][B]}%`,duration:.8,ease:"power2.inOut"})},Z=0,$=C=>{Z=C,ft("#skyT").textContent=X[C][0],ft("#skyA").textContent="",ft("#skyC").textContent=`${C+1} of 4`,We("[data-s]").forEach(B=>B.setAttribute("aria-pressed",!1)),gt.fromTo("#sky",{rotation:3,x:60,autoAlpha:0},{rotation:0,x:0,autoAlpha:1,duration:.5,ease:"power3.out"}),ft("#sky").dataset.w=""},tt=new Set,L=ft("#dark"),bt=ft(".veil"),kt=(C,B,Y)=>{gt.to(bt,{"--x":C+"px","--y":B+"px",duration:Y?.12:1.2,overwrite:!0})},Kt=C=>{if(!tt.has(C)){tt.add(C);let F=ft(`[data-g="${C}"]`);F.classList.add("on"),F.setAttribute("aria-label",K[C][0]),gt.fromTo(F,{scale:.3},{scale:1,duration:.9,ease:"elastic.out(1,.4)"}),ft("#foundN").textContent=tt.size===4?"You found all four. They were there the whole time.":`${tt.size} of 4 found`}let[B,Y,x]=K[C],D=ft("#sign");D.innerHTML=`<p class="verse">${Y}</p><p>They may be feeling <b>${B.toLowerCase()}</b>.</p><p>Ask: <b>${x}</b></p>`,gt.fromTo(D,{y:14,autoAlpha:.2},{y:0,autoAlpha:1,duration:.4})},j=C=>{let B=L.getBoundingClientRect(),Y=C.clientX-B.left,x=C.clientY-B.top;kt(Y,x,!0),K.forEach(([,,,D,F],W)=>{!tt.has(W)&&Math.hypot(D/100*B.width-Y,F/100*B.height-x)<42&&Kt(W)})};L.addEventListener("pointerdown",C=>{L.setPointerCapture&&C.target===L&&L.setPointerCapture(C.pointerId),j(C)}),L.addEventListener("pointermove",j),We("[data-g]").forEach(C=>{C.onfocus=C.onclick=()=>{kt(C.offsetLeft+22,C.offsetTop+22),Kt(+C.dataset.g)}});let at=a({id:"high",key:"rescue-climb-high",names:["Route","Weather","Search","Camp check"],carry:{a:[["camp1","a"],["base","a"]],d:[["base","c"]],e:[["base","e"]]},reveal:{from:"What High Camp shows you",say:"God got there first.",verse:"\u201CMy Father worketh hitherto, and I work.\u201D",ref:"John 5:17",go:"Climb on to the Summit",stay:"Stay at High Camp",then:()=>t("high",()=>e(4))},enter:(C,{mem:B})=>{C||z(B),C===1&&$(Z),C===2&&(gt.set(bt,{"--x":L.clientWidth/2+"px","--y":"380px"}),setTimeout(()=>kt(L.clientWidth*.5,L.clientHeight*.5),600))},typed:(C,{mem:B})=>z(B)});We("[data-s]").forEach(C=>C.onclick=()=>{let[,B,Y]=X[Z],x=B===C.dataset.s;We("[data-s]").forEach(D=>D.setAttribute("aria-pressed",D===C)),ft("#sky").dataset.w=x?B:"",ft("#skyA").textContent=x?Y:"You could. What would love do first? Try another.",gt.fromTo("#skyA",{y:12,autoAlpha:0},{y:0,autoAlpha:1,duration:.4}),x||gt.fromTo("#sky",{x:-8},{x:0,duration:.5,ease:"elastic.out(1,.3)"})}),ft("#skyN").onclick=()=>$((Z+1)%4);let ut=[["\u201C\u2026being in the form of God\u2026\u201D","He was with the Father, in glory."],["\u201C\u2026took upon him the form of a servant\u2026\u201D","The King knelt to wash feet."],["\u201C\u2026was made in the likeness of men\u2026\u201D","He got tired. He got hungry. He wept."],["\u201C\u2026he humbled himself\u2026\u201D","Nobody made Him. He chose it."],["\u201C\u2026even the death of the cross.\u201D","All the way down, for us."],["\u201C\u2026he rose again the third day\u2026\u201D","The way down became the way home."]];Tl("summit","The Summit",["Stay","Cross","Share","Check"],[['<h3 class="big">Stay with them</h3><p>Finding someone isn\u2019t the end of a rescue. The team kneels down. They wrap a blanket around cold shoulders and say, \u201CWe\u2019re here. We\u2019ve got you.\u201D</p>'+ui("\u201CHe brought me up also out of an horrible pit, out of the miry clay, and set my feet upon a rock\u2026\u201D","Psalm 40:2"),'<h4>Ten quiet seconds</h4><p>Press and hold. Think of the one you\u2019re praying for. Don\u2019t fix anything. Just stay.</p><button type="button" class="hold" id="hold"><svg viewBox="0 0 160 160" aria-hidden="true"><circle cx="80" cy="80" r="70" fill="none" stroke="#E6D9BE" stroke-width="9"/><circle id="hr" cx="80" cy="80" r="70" fill="none" stroke="#8E0019" stroke-width="9" stroke-linecap="round" transform="rotate(-90 80 80)"/></svg><span id="ht">Hold</span></button><p id="hm" role="status"></p>'+un("a","The one I\u2019m staying with","Initials are fine")+un("b","How I can stay this week")],['<h3 class="big">He came down</h3><p>We\u2019ve climbed a long way to get here. Now see it from the other side. God didn\u2019t wait at the top.</p><p>We can\u2019t climb up to God. He came all the way down to us.</p><p class="fine">From Philippians 2:6\u20138 and 1 Corinthians 15:4.</p>','<svg class="stair" viewBox="0 0 360 240" role="img" aria-label="A light comes down five steps to a cross. Then the sun rises."><defs><linearGradient id="sg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b3157"/><stop offset="1" stop-color="#4a2a3a"/></linearGradient><radialGradient id="sr"><stop offset="0" stop-color="#FFF3CF"/><stop offset=".3" stop-color="#FFC765" stop-opacity=".8"/><stop offset="1" stop-color="#FFC765" stop-opacity="0"/></radialGradient><clipPath id="sc"><rect width="360" height="240" rx="14"/></clipPath></defs><g clip-path="url(#sc)"><rect width="360" height="240" fill="url(#sg)"/><circle class="rise" cx="306" cy="260" r="190" fill="url(#sr)" opacity="0"/><path d="M0 62 H66 V98 H132 V134 H198 V170 H258 V206 H360 V240 H0Z" fill="#1d1a22"/><path d="M306 206 V140 M286 160 H326" stroke="#6b4a30" stroke-width="8" stroke-linecap="round"/><circle class="orb" cx="33" cy="44" r="38" fill="url(#sr)"/></g></svg>'+'<div class="note" id="dn2" role="status"></div><button class="btn red" type="button" id="dnb">Take the next step down</button>'+Hn("c","Thank Him in my own words",2)],['<h3 class="big">Share the news</h3>'+ui("\u201C\u2026Christ died for our sins according to the scriptures; and that he was buried, and that he rose again the third day\u2026\u201D","1 Corinthians 15:3\u20134")+"<p>That\u2019s the center. Now say it the way you\u2019d tell a friend. Would a twelve-year-old understand it?</p>"+Hn("h","What was wrong",2)+Hn("i","What Jesus did",2)+Hn("j","How a person can come to Him",2)+'<button class="btn ink" type="button" id="whole">Put my story and the news together</button>',"<h4>Your story from Camp One</h4>"+Hn("d","My life before",2)+Hn("e","How I met Jesus",2)+Hn("f","What\u2019s different now",2)+'<h4>Practice: what would you say?</h4><div class="talk" id="role" role="log"></div><div class="picks" id="roleP"></div>'],['<h3 class="big">Camp check</h3><p>Take your time. Tick these before you start home.</p>'+wl(["I can stay quiet and stay close.","I can say the good news in my own words.","I ask before I share.","I can hear no, and still be a friend."])+'<button class="btn ink again" type="button" hidden>See what the Summit shows you</button>',"<h4>What about you?</h4><p>Maybe, somewhere on the way up, you realized the light on the mountain was yours. You don\u2019t have to climb one more step. He\u2019s here.</p>"+ui("\u201CThat if thou shalt confess with thy mouth the Lord Jesus, and shalt believe in thine heart that God hath raised him from the dead, thou shalt be saved.\u201D","Romans 10:9")+Hn("k","What I want to say to God")+"<p>Then tell someone today: your partner, your pastor or the person beside you.</p>"+Sl]]);let Et=0,Dt=(C,B)=>{Et=C;let Y=[[33,44],[99,80],[165,116],[228,152],[306,132],[306,132]][C],x=B?0:1;gt.to(".orb",{attr:{cx:Y[0],cy:Y[1]},duration:x,ease:"power2.inOut"}),gt.to(".rise",{opacity:C===5?1:0,attr:{cy:C===5?150:260},duration:C===5?2.2:.5,ease:"power2.out"});let D=ft("#dn2");D.innerHTML=`<p class="verse">${ut[C][0]}</p><p>${ut[C][1]}</p>`,gt.fromTo(D,{y:14,autoAlpha:0},{y:0,autoAlpha:1,duration:.5,delay:x*.5}),ft("#dnb").textContent=C<4?"Take the next step down":C===4?"And on the third day":"See it again"};ft("#dnb").onclick=()=>Dt((Et+1)%6);let Zt=null,Yt=ft("#hold"),Ut={v:0},Bt=()=>gt.set("#hr",{drawSVG:`0% ${Ut.v*100}%`}),O=()=>{Zt||(gt.killTweensOf(Ut),ft("#hm").textContent="",ft("#ht").textContent="Stay",Zt=gt.to(Ut,{v:1,duration:10*(1-Ut.v)*(n?1e3:1),ease:"none",onUpdate:Bt,onComplete:()=>{Zt=null,ft("#ht").textContent="Amen",ft("#hm").textContent="That was ten seconds. It can feel long. To someone hurting, it feels like love.",gt.fromTo(Yt,{scale:1.08},{scale:1,duration:.8,ease:"elastic.out(1,.4)"})}}))},se=()=>{Zt&&(Zt.kill(),Zt=null,ft("#ht").textContent="Hold",ft("#hm").textContent="You can come back. Press and stay a little longer.",gt.to(Ut,{v:0,duration:1.4*(n?1e3:1),onUpdate:Bt}))};Yt.onpointerdown=C=>{Yt.setPointerCapture(C.pointerId),Ut.v>=1&&(Ut.v=0),O()},Yt.onpointerup=Yt.onpointercancel=se,Yt.oncontextmenu=C=>C.preventDefault(),Yt.onkeydown=C=>{(C.key===" "||C.key==="Enter")&&!C.repeat&&(C.preventDefault(),Ut.v>=1&&(Ut.v=0),O())},Yt.onkeyup=se,Bt();let qt=a({id:"summit",key:"rescue-climb-summit",names:["Stay","The cross","Share","Camp check"],carry:{a:[["high","a"],["camp1","a"],["base","a"]],d:[["camp1","d"]],e:[["camp1","e"]],f:[["camp1","f"]]},reveal:{from:"What the Summit shows you",say:"He came down to bring us home.",verse:"\u201CFor Christ also hath once suffered for sins, the just for the unjust, that he might bring us to God\u2026\u201D",ref:"1 Peter 3:18",go:"Start the way home",stay:"Stay at the Summit",then:()=>t("summit",()=>e(5))},enter:C=>{C===1&&Dt(0,!0)},ready:()=>p(ft("#role"),ft("#roleP"),[{them:"\u201CI don\u2019t know. I\u2019ve had bad experiences with church.\u201D",say:[["\u201CYou should try ours.\u201D","\u201CThat feels like a sales pitch.\u201D",0,"They told you something tender. Ask about it first."],["\u201CI\u2019m sorry. Do you want to tell me what happened?\u201D","\u201CThanks for asking. Nobody ever has.\u201D",1,"You cared more about them than about your point."]]},{them:"\u201COkay. So what gives you hope?\u201D",say:[["Tell your two-minute story, then the good news.","\u201CI never heard it like that.\u201D",1,"Short, true and about Jesus."],["Explain everything you\u2019ve ever learned.","\u201CUh-huh.\u201D They look at the door.",0,"It was all true, and too much. Leave room for a question."]]},{them:"\u201CI need to think about it.\u201D",say:[["\u201CYou might not get another chance.\u201D","\u201CNow I feel pushed.\u201D",0,"Fear isn\u2019t a friend\u2019s tool. Keep your hands clean."],["\u201CTake your time. I\u2019m still here either way.\u201D","\u201CThank you. That means a lot.\u201D",1,"You honored the answer, and the door is still open."]]}])});ft("#whole").onclick=()=>I("My story, and His",["d","e","f","h","i","j"].map(C=>(qt.mem.notes[C]||"").trim()));let q=[["Day 1",1,"Thank them. Ask how they are.","\u201CI\u2019m glad we talked. How are you today?\u201D"],["Day 7",7,"Offer a meal or a good talk.","\u201CWant to grab lunch this week? My treat.\u201D"],["Day 30",30,"Ask if they\u2019d like to keep meeting.","\u201CI\u2019ve loved this. Would you like to keep going?\u201D"]];Tl("home","The Way Home",["Home","Story","Days","Check"],[['<h3 class="big">The rescue isn\u2019t over</h3><p>Real rescue teams guard a person on the way down as carefully as they climbed up. Tired legs still have a long way to go.</p>'+ui("\u201CAnd when he hath found it, he layeth it on his shoulders, rejoicing.\u201D","Luke 15:5")+"<p>The shepherd didn\u2019t point at the trail. He carried the sheep home.</p>","<h4>Leave the porch light on</h4>"+'<svg class="porch" viewBox="0 0 360 210" role="img" aria-label="A house at night. The porch light comes on when you write a name."><defs><radialGradient id="pg"><stop offset="0" stop-color="#FFE3A0"/><stop offset=".35" stop-color="#FFC765" stop-opacity=".55"/><stop offset="1" stop-color="#FFC765" stop-opacity="0"/></radialGradient></defs><rect width="360" height="210" rx="14" fill="#17181F"/><g fill="#FFF6E3"><circle cx="40" cy="36" r="1.6"/><circle cx="92" cy="22" r="1.2"/><circle cx="300" cy="30" r="1.6"/><circle cx="334" cy="66" r="1.2"/><circle cx="60" cy="80" r="1.2"/></g><path d="M0 172 C90 156 250 156 360 172 V196 Q360 210 346 210 H14 Q0 210 0 196Z" fill="#25302A"/><path class="lit" d="M168 168 L120 210 H262 L214 168Z" fill="#FFC765" opacity=".0"/><path d="M110 96 L191 40 L272 96Z" fill="#6d1020"/><rect x="122" y="96" width="138" height="74" fill="#5a5248"/><rect class="wall" x="122" y="96" width="138" height="74" fill="#FFE9C2" opacity="0"/><rect x="176" y="118" width="30" height="52" fill="#3a2414"/><rect class="win" x="138" y="116" width="24" height="24" fill="#2b2b30"/><rect class="win" x="220" y="116" width="24" height="24" fill="#2b2b30"/><circle class="halo" cx="191" cy="107" r="70" fill="url(#pg)" opacity="0"/><circle class="bulb" cx="191" cy="107" r="5" fill="#77706a"/></svg>'+un("a","One person to walk home","Initials are fine")+un("b","Who will share a meal with them?")+un("c","Who will sit beside them?")+"<p><b>Ask them first:</b> \u201CWould it help if I introduced you to a couple of friends?\u201D They choose who, when and how much.</p>"],['<h3 class="big">Tell your story</h3>'+ui("\u201CGo home to thy friends, and tell them how great things the Lord hath done for thee\u2026\u201D","Mark 5:19")+"<p>You drafted this at Camp One. You told it at the Summit. Now make it shorter and truer. Two minutes is plenty.</p>",Hn("d","My life before")+Hn("e","How I met Jesus")+Hn("f","What\u2019s different now")+'<p id="len" role="status"></p><button class="btn ink" type="button" id="hear">Put my story together</button>'],['<h3 class="big">Day 1, Day 7, Day 30</h3><p>Big promises fade. Small ones, kept, hold a person steady. Agree together on how to stay in touch.</p><div class="days">'+q.map(([C,,B,Y])=>`<div class="day"><button type="button" aria-expanded="false"><b>${C}</b><span>${B}</span></button><div class="more"><p>Try saying: ${Y}</p></div></div>`).join("")+"</div>",'<h4>Keep your word</h4><label>When does Day 1 begin?<input type="date" id="start"></label><p id="dates" role="status"></p><button class="btn ink" type="button" id="cal">Add all three to my calendar</button><p class="fine">The reminders say \u201CCheck in with a friend.\u201D No names.</p><p><b>If they\u2019d rather not:</b> \u201COf course. Thank you for telling me. I\u2019m still here if you ever want to talk.\u201D Then mean it, and keep praying.</p>'],['<h3 class="big">Camp check</h3><p>Tick these before you leave the mountain.</p>'+wl(["I have one name on a home team.","I know what I\u2019ll do on Day 1.","I can tell my story in two minutes.","I know who could climb next."])+'<button class="btn ink again" type="button" hidden>See what the Way Home shows you</button>','<h4>For the next climber</h4><div class="note" id="past"></div>'+un("g","Who could start the climb next?","Initials are fine")+Sl]]);let ee=document.createElement("dialog");ee.id="story",ee.setAttribute("aria-labelledby","storyT"),ee.innerHTML='<div class="card"><button class="x" type="button" data-close aria-label="Close"></button><h2 id="storyT">My story</h2><div id="storyB"></div><div class="timer"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="52" fill="none" stroke="#E6D9BE" stroke-width="9"/><circle id="ring" cx="60" cy="60" r="52" fill="none" stroke="#8E0019" stroke-width="9" stroke-linecap="round" transform="rotate(-90 60 60)"/></svg><b id="clock">2:00</b></div><div class="row"><button class="btn red" type="button" id="prac">Practice out loud</button><button class="btn ink" type="button" id="copy">Copy my story</button></div></div>',document.body.append(ee);let Lt=[];function I(C,B){Lt=B.filter(Boolean),ft("#storyT").textContent=C,ft("#storyB").replaceChildren(...(Lt.length?Lt:["Write a few plain sentences first. They\u2019ll show up here."]).map(Y=>{let x=document.createElement("p");return x.textContent=Y,x})),k=120,r("story"),gt.set("#ring",{drawSVG:"0% 100%"}),nt()}let S=0,k=120,nt=()=>{ft("#clock").textContent=`${Math.floor(k/60)}:${Fr(k%60)}`,gt.to("#ring",{drawSVG:`0% ${k/1.2}%`,duration:.5})},ot=()=>{clearInterval(S),S=0,ft("#prac").textContent="Practice out loud"};ft("#prac").onclick=()=>{if(S){ot();return}k=120,nt(),ft("#prac").textContent="Stop",S=setInterval(()=>{k--,nt(),k<=0&&(ot(),ft("#prac").textContent="Well done. Again?")},1e3)},ee.addEventListener("close",()=>{ot(),k=120});let et=C=>["d","e","f"].map(B=>(C.notes[B]||"").trim());ft("#copy").onclick=async()=>{let C=Lt.join(`

`);try{await navigator.clipboard.writeText(C),ft("#copy").textContent="Copied"}catch{ft("#copy").textContent="Hold the text to copy"}setTimeout(()=>ft("#copy").textContent="Copy my story",2500)};let wt=C=>{let B=et(C).join(" ").split(/\s+/).filter(Boolean).length,Y=Math.round(B/130*60);ft("#hear").disabled=!B,ft("#len").textContent=B?Y>120?`About ${Math.floor(Y/60)}:${Fr(Y%60)} out loud. See what you can leave out.`:`About ${Math.floor(Y/60)}:${Fr(Y%60)} out loud.`:"A few plain sentences in each is plenty."},yt=null,Tt=(C,B)=>{let Y=!!(C.notes.a||"").trim();if(Y===yt&&!B)return;yt=Y;let x={duration:Y?.9:.4,ease:Y?"rough({strength:2,points:8})":"power2.out"};x.ease="power2.out",gt.to(".porch .halo",{opacity:Y?.9:0,...x}),gt.to(".porch .lit",{opacity:Y?.5:0,...x}),gt.to(".porch .wall",{opacity:Y?.75:0,...x}),gt.to(".porch .bulb",{fill:Y?"#FFF3CF":"#77706a",scale:Y?1.5:1,transformOrigin:"center",...x}),gt.to(".porch .win",{fill:Y?"#FFC765":"#2b2b30",stagger:.15,delay:Y?.35:0,...x})},re=()=>{let C=ft("#start").value;return C?new Date(C+"T12:00"):new Date},pt=(C,B)=>{let Y=new Date(C);return Y.setDate(Y.getDate()+B-1),Y},_t=()=>{ft("#dates").textContent=q.map(([C,B])=>`${C}: ${pt(re(),B).toLocaleDateString(void 0,{weekday:"short",month:"short",day:"numeric"})}`).join("  \xB7  ")},$t=a({id:"home",key:"rescue-climb-home",carry:{a:[["summit","a"],["high","a"],["base","a"]],d:[["summit","d"],["camp1","d"]],e:[["summit","e"],["camp1","e"]],f:[["summit","f"],["camp1","f"]]},names:["Home","Tell your story","The first month","Camp check"],reveal:{from:"What the Way Home shows you",say:"God can use my story to bring someone home.",verse:"\u201CCome and hear, all ye that fear God, and I will declare what he hath done for my soul.\u201D",ref:"Psalm 66:16",go:"Go outward",stay:"Stay a little longer",then:()=>t("home",()=>e(6))},enter:(C,{mem:B})=>{if(C===0&&Tt(B,!0),C===1&&wt(B),C===2&&_t(),C===3){let Y=(Kh("rescue-climb-base").notes||{}).g,x=ft("#past");x.replaceChildren();let D=document.createElement("p");if(D.textContent=Y?"At Base Camp, you wrote this for today:":"At Base Camp, you can write one sentence for the next climber. It will be waiting for you here.",x.append(D),Y){let F=document.createElement("p");F.className="verse",F.textContent=Y,x.append(F)}}},typed:(C,{mem:B})=>{C==="a"&&Tt(B),"def".includes(C)&&wt(B)}}),Xt=new Date;ft("#start").value=`${Xt.getFullYear()}-${Fr(Xt.getMonth()+1)}-${Fr(Xt.getDate())}`,ft("#start").onchange=_t,ft("#cal").onclick=()=>Qp(q.map(([C,B,Y])=>({at:pt(re(),B),title:"Check in with a friend",note:`${C}. ${Y}`})),"check-ins.ics"),ft("#hear").onclick=()=>I("My story",et($t.mem)),We(".day > button").forEach(C=>C.onclick=()=>{let B=C.getAttribute("aria-expanded")!=="true";We(".day > button").forEach(Y=>{let x=Y===C&&B;Y.setAttribute("aria-expanded",x),gt.to(Y.nextElementSibling,{height:x?"auto":0,autoAlpha:x?1:0,duration:.45,ease:"power3.inOut"})})}),gt.set(".day .more",{height:0,autoAlpha:0});let Ct=[["All of us are lost","\u201CFor all have sinned, and come short of the glory of God.\u201D","Romans 3:23"],["God came looking","\u201C\u2026while we were yet sinners, Christ died for us.\u201D","Romans 5:8"],["Life is a gift","\u201C\u2026the gift of God is eternal life through Jesus Christ our Lord.\u201D","Romans 6:23"],["We believe and say so","\u201C\u2026confess with thy mouth the Lord Jesus, and\u2026 believe in thine heart that God hath raised him from the dead\u2026\u201D","Romans 10:9"],["Anyone can call","\u201CFor whosoever shall call upon the name of the Lord shall be saved.\u201D","Romans 10:13"]],oe=[["a","Home",60],["b","Street",105],["c","Work or school",150],["d","Town",195]],Qt=[[200,140],[305,200],[62,256],[290,372]],he={yes:[["them","Yes, I\u2019d like that."],["you","Share your two-minute story, then the good news. Ask, \u201CWould you like to talk more, or pray together?\u201D Then wait. Let it be quiet."]],later:[["them","Maybe another time."],["you","\u201COf course. Is it all right if I ask you again sometime?\u201D Then talk about their day, and mean it."]],no:[["them","No, thanks."],["you","\u201COf course. Thank you for telling me. I\u2019m still here if you ever want to talk.\u201D You haven\u2019t failed. You loved them."]]};Tl("out","OutwardNow",["Look","News","Ask","Go"],[['<h3 class="big">Lift up your eyes</h3>'+ui("\u201CWhen he was come down from the mountain, great multitudes followed him.\u201D","Matthew 8:1")+"<p>The mountain was never the point. People are. Look at the fields God has already put you in.</p>"+ui("\u201CLift up your eyes, and look on the fields; for they are white already to harvest.\u201D","John 4:35"),'<h4>Tap a place. Who comes to mind?</h4><svg class="rings" viewBox="0 0 400 400" aria-hidden="true">'+[...oe].reverse().map(([,,C],B)=>`<circle cx="200" cy="200" r="${C}" fill="${["#F8EFD9","#F1DFB3","#E8C983","#DDB056"][B]}"/>`).join("")+'<circle cx="200" cy="200" r="24" fill="#8E0019"/><text x="200" y="205" fill="#FFF6E3">You</text></svg><div class="places">'+oe.map(([C,B])=>`<button type="button" data-p="${C}"><i></i><span>${B}</span><em></em></button>`).join("")+'</div><label id="who">At home<input id="whoI" autocomplete="off" placeholder="A name or initials"></label>'],['<h3 class="big">The news we carry</h3><p>You don\u2019t need a speech. Five short verses can hold the whole story. Tap a card to turn it over.</p><p class="fine">Practice until you can say them like news.</p>','<div class="deck" id="deck">'+Ct.map(([C,B,Y],x)=>`<button type="button" class="flip" aria-label="Card ${x+1}: ${C}"><span class="in"><span class="f"><b>${x+1}</b>${C}</span><span class="r"><q>${B}</q><small>${Y}</small></span></span></button>`).join("")+'</div><div class="pn"><button type="button" id="dp">Last card</button><span id="dc" role="status">1 of 5</span><button type="button" id="dn">Next card</button></div>'],['<h3 class="big">Ask first</h3><p>Nobody likes a speech they didn\u2019t ask for. So we ask, and we honor the answer.</p>'+ui("\u201CI have planted, Apollos watered; but God gave the increase.\u201D","1 Corinthians 3:6")+"<p>We carry the news. Jesus saves. That takes the weight off you, and off them.</p>",'<h4>Try it. What might they say?</h4><div class="talk" id="talk" role="log"><p class="b you">\u201CWould it be all right if I shared what has given me hope?\u201D</p></div><div class="row answers"><button class="btn ink" type="button" data-t="yes">Yes</button><button class="btn ink" type="button" data-t="later">Not now</button><button class="btn ink" type="button" data-t="no">No, thanks</button></div><p class="fine">Meet in an open, public place. Go in twos (Luke 10:1). Talk with children only alongside their parents.</p>'],['<h3 class="big">One name. One partner. One next step.</h3>'+un("e","One name","Initials are fine")+un("f","One partner who\u2019ll go or pray with me")+un("g","One next step","Coffee, a ride, a seat saved on Sunday")+'<label>The day and time<input type="datetime-local" data-n="h"></label><button class="btn ink" type="button" id="calo">Add it to my calendar</button><p id="calm" class="fine" role="status"></p>',"<h4>Ready to go?</h4>"+wl(["I have one name.","I have one partner.","I have one next step, with a day and time.","I can ask before I share."])+'<button class="btn ink again" type="button" hidden>See what OutwardNow shows you</button>'+Sl]]);let U="a",mt=0,Q={a:"At home",b:"On my street",c:"At work or school",d:"In my town"},it=C=>We(".places button").forEach(B=>{let Y=(C.notes[B.dataset.p]||"").trim();B.classList.toggle("on",!!Y),B.setAttribute("aria-pressed",B.dataset.p===U),ft("em",B).textContent=Y}),Mt=(C,B,Y)=>{U=C,ft("#who").firstChild.textContent=Q[C];let x=ft("#whoI");x.value=B.notes[C]||"",it(B);let D=oe.findIndex(F=>F[0]===C);gt.fromTo(We(".rings circle")[3-D],{scale:.93,transformOrigin:"center"},{scale:1,duration:.9,ease:"elastic.out(1,.4)"}),Y&&x.focus({preventScroll:!0})},xt=We(".flip"),Gt=C=>{xt.forEach((B,Y)=>{let x=Y-mt,D={xPercent:x<0?-125:0,y:x>0?x*11:0,scale:x>0?1-x*.045:1,rotation:x<0?-9:0,autoAlpha:x<0||x>2?0:1,zIndex:10-Y};B.tabIndex=x?-1:0,x&&(B.classList.remove("on"),gt.set(ft(".in",B),{rotationY:0})),C?gt.set(B,D):gt.to(B,{...D,duration:.55,ease:"power3.out"})}),ft("#dc").textContent=`${mt+1} of 5`,ft("#dp").disabled=!mt,ft("#dn").disabled=mt===4},Me=C=>{let B=C.classList.toggle("on");gt.to(ft(".in",C),{rotationY:B?180:0,duration:.75,ease:"power3.inOut"}),C.setAttribute("aria-label",B?Ct[mt].join(". "):`Card ${mt+1}: ${Ct[mt][0]}`)},Pe=C=>{mt=Math.min(4,Math.max(0,C)),Gt()},St=a({id:"out",key:"rescue-climb-out",carry:{e:[["home","a"],["base","a"]],f:[["base","e"]]},names:["Look","The news","Ask first","Go"],reveal:{from:"What OutwardNow shows you",say:"Now He sends me.",verse:"\u201C\u2026as my Father hath sent me, even so send I you.\u201D",ref:"John 20:21",go:"Start the climb with someone new",stay:"Amen",then:()=>t("out",()=>e(0))},enter:(C,{mem:B})=>{if(C===0&&(Mt(U,B),gt.fromTo([...We(".rings circle")].reverse(),{scale:0,transformOrigin:"center"},{scale:1,duration:.9,stagger:.12,delay:.3,ease:"back.out(1.4)"})),C===1&&Gt(!0),C===3){let Y=ft("#out [data-n=e]");if(!Y.value){let x=["a","b","c","d"].map(D=>B.notes[D]).find(Boolean);x&&(Y.placeholder=`Maybe ${x}?`)}}},typed:(C,{mem:B})=>it(B)});We(".places button").forEach(C=>C.onclick=()=>Mt(C.dataset.p,St.mem,!0)),ft("#whoI").oninput=C=>{St.mem.notes[U]=C.target.value,St.save(),it(St.mem)},xt.forEach((C,B)=>{let Y=null,x=!1;C.onclick=()=>{!x&&B===mt&&Me(C)},C.onpointerdown=D=>{Y=D.clientX,x=!1},C.onpointermove=D=>{Y!==null&&Math.abs(D.clientX-Y)>45&&!x&&(x=!0,Pe(mt+(D.clientX<Y?1:-1)))},C.onpointerup=C.onpointercancel=()=>{Y=null,setTimeout(()=>x=!1,0)}}),ft("#dp").onclick=()=>Pe(mt-1),ft("#dn").onclick=()=>Pe(mt+1),We("[data-t]").forEach(C=>C.onclick=()=>{let B=ft("#talk");We(".b",B).slice(1).forEach(Y=>Y.remove()),We("[data-t]").forEach(Y=>Y.setAttribute("aria-pressed",Y===C)),he[C.dataset.t].forEach(([Y,x],D)=>{let F=document.createElement("p");F.className="b "+Y,F.textContent=x,B.append(F),gt.fromTo(F,{y:22,scale:.92,autoAlpha:0,transformOrigin:Y==="you"?"100% 100%":"0% 100%"},{y:0,scale:1,autoAlpha:1,duration:.5,delay:D*(n?0:.9),ease:"back.out(1.6)"})})}),ft("#calo").onclick=()=>{let C=St.mem.notes.h;if(!C){ft("#calm").textContent="Choose a day and time first.";return}Qp([{at:new Date(C),time:!0,title:"One next step",note:"One name. One partner. One next step."}],"one-next-step.ics"),ft("#calm").textContent="Your calendar file is ready. Open it to save the day."};let It=[["base","Base Camp",m],["camp1","Camp One",R],["high","High Camp",at],["summit","The Summit",qt],["home","The Way Home",$t],["out","OutwardNow",St]],ae=(C,B)=>C.type==="datetime-local"?new Date(B).toLocaleString(void 0,{weekday:"long",month:"long",day:"numeric",hour:"numeric",minute:"2-digit"}):B,At=(C,B)=>{let Y=B.mem,x=[];return C==="out"&&oe.forEach(([D])=>Y.notes[D]&&x.push([Q[D],Y.notes[D]])),B.fields.forEach(D=>{let F=(Y.notes[D.dataset.n]||"").trim();F&&x.push([D.getAttribute("aria-label")||D.closest("label").firstChild.textContent,ae(D,F)])}),Y.laid?.length&&x.push(["What I laid down",Y.laid.join(", ")]),Y.gear?.length&&x.push(["Tools in my pack",Y.gear.join(", ")]),Y.steps?.some(Boolean)&&x.push(["Steps kept this week",`${Y.steps.filter(Boolean).length} of 5`]),x},te=C=>C.checks.every(B=>B.checked),zt=(C,B)=>At(C,B).length||B.checks.some(Y=>Y.checked),Wt=document.createElement("dialog");Wt.id="journal",Wt.className="lesson",Wt.setAttribute("aria-labelledby","journalT"),Wt.innerHTML='<div class="sheet"><header><div class="bar"><h2 id="journalT">My journal</h2><button class="x" type="button" data-close aria-label="Close my journal"></button></div></header><div class="jv"><div class="wrap"><p class="lead" id="jn"></p><div class="six" id="six"></div><section class="keep"><h3>Keep a copy</h3><p>Your notes live only on this device. Phones can clear a page you haven\u2019t opened in a while, so save a copy when you finish a camp.</p><div class="row"><button class="btn red" type="button" id="jp">Print or save as PDF</button><button class="btn" type="button" id="js">Send it to myself</button></div><p class="fine">It may hold private names. Send it only to yourself.</p><details><summary>Move to another phone or computer</summary><p>Save a file here. Then open this page on the other device, come back to My journal, and choose the file.</p><div class="row"><button class="btn" type="button" id="jx">Save a file</button><label class="btn" id="jl">Open a saved file<input type="file" id="ji" accept=".json,application/json"></label></div></details><p id="jm" role="status"></p></section><div id="jb"></div><p class="fine"><button type="button" class="link" id="je">Erase everything on this device</button></p></div></div></div>',document.body.append(Wt);let Be=()=>It.map(([C,B,Y])=>[B,At(C,Y)]).filter(C=>C[1].length).map(([C,B])=>`${C.toUpperCase()}
`+B.map(([Y,x])=>`${Y}: ${x}`).join(`
`)).join(`

`);function ue(){let C=It.filter(Y=>te(Y[2])).length,B=It.find(Y=>!te(Y[2]));ft("#jn").textContent=C===6?"You finished the whole climb. Now go outward.":C?`You\u2019ve finished ${C} of 6. Next is ${B[1]}.`:"Everything you write in the six lessons gathers here.",ft("#six").replaceChildren(...It.map(([Y,x,D],F)=>{let W=document.createElement("button");return W.type="button",W.className=te(D)?"done":zt(Y,D)?"part":"",W.innerHTML=`<i>${F+1}</i><span>${x}<small>${te(D)?"Finished":zt(Y,D)?"Keep going":"Start"}</small></span>`,W.onclick=()=>t("journal",D.open),W})),ft("#jb").replaceChildren(...It.map(([Y,x,D])=>{let F=At(Y,D);if(!F.length)return"";let W=document.createElement("section"),V=document.createElement("h3"),lt=document.createElement("dl");return V.textContent=x,F.forEach(([rt,dt])=>{let vt=document.createElement("dt"),Ft=document.createElement("dd");vt.textContent=rt,Ft.textContent=dt,lt.append(vt,Ft)}),W.append(V,lt),W}).filter(Boolean)),ft("#js").disabled=!Be()}let Ce=C=>{ft("#jm").textContent=C};ft("#jp").onclick=()=>window.print(),ft("#js").onclick=async()=>{let C=`My Rescue Climb journal

`+Be();try{if(navigator.share){await navigator.share({title:"My Rescue Climb journal",text:C});return}await navigator.clipboard.writeText(C),Ce("Copied. Paste it into an email or a note to yourself.")}catch(B){B.name!=="AbortError"&&Ce("Your browser didn\u2019t allow that. Use Print or save as PDF.")}};let ze=It.map(([,,C])=>C.cfg.key);ft("#jx").onclick=()=>{let C=Object.fromEntries(ze.map(Y=>[Y,Kh(Y)])),B=document.createElement("a");B.href=URL.createObjectURL(new Blob([JSON.stringify({app:"rescue-climb",v:1,data:C})],{type:"application/json"})),B.download="my-rescue-climb.json",document.body.append(B),B.click(),B.remove(),setTimeout(()=>URL.revokeObjectURL(B.href),4e3),Ce("Saved as my-rescue-climb.json.")},ft("#ji").onchange=async C=>{let B=C.target.files[0];if(B){try{let Y=JSON.parse(await B.text());if(Y.app!=="rescue-climb"||!Y.data)throw 0;ze.forEach(x=>{let D=Y.data[x];D&&typeof D=="object"&&localStorage.setItem(x,JSON.stringify(D))}),location.hash="journal",location.reload()}catch{Ce("That doesn\u2019t look like a saved climb. Choose the file named my-rescue-climb.json.")}C.target.value=""}};let Te=0;ft("#je").onclick=C=>{let B=C.target;if(!Te){Te=1,B.textContent="Tap again to erase all six",setTimeout(()=>{Te=0,B.textContent="Erase everything on this device"},4e3);return}[...ze,"rescue-climb-last"].forEach(Y=>localStorage.removeItem(Y)),location.hash="",location.reload()};let Ee={open:()=>{ue(),r("journal")}},we={base:m,camp1:R,high:at,summit:qt,home:$t,out:St}[(()=>{try{return localStorage.getItem("rescue-climb-last")}catch{return""}})()];return{base:m,camp1:R,high:at,summit:qt,home:$t,out:St,journal:Ee,last:we,state:C=>te(It[C][2])?"Finished":zt(It[C][0],It[C][2])?"Keep going":"Ready now"}}gt.registerPlugin(de,ks,Qi,kf);de.config({ignoreMobileResize:!0});var en=(r,t=document)=>t.querySelector(r),pa=(r,t=document)=>[...t.querySelectorAll(r)],Qh=document.documentElement,ma=matchMedia("(prefers-reduced-motion:reduce)").matches;ma&&(Qh.classList.add("still"),gt.globalTimeline.timeScale(1e3));var by=[["Base Camp","C1","Ready your heart. Lay down what weighs you down. Find the one who will climb with you.","Honesty","Who came looking for you","\u201C\u2026go after that which is lost, until he find it?\u201D","Luke 15:4"],["Camp One","C2","Pray first. Learn your tools. Take steady steps. Listen before you speak.","Practice","You never climb alone","\u201C\u2026lo, I am with you alway, even unto the end of the world.\u201D","Matthew 28:20"],["High Camp","C3","Set the route, find the one, and go to them where they are.","Patience","God got there first","\u201CMy Father worketh hitherto, and I work.\u201D","John 5:17"],["The Summit","C4","Stay with them. Care for them. Share Christ.","Courage","What God came to do","\u201C\u2026he humbled himself, and became obedient unto death, even the death of the cross.\u201D","Philippians 2:8"],["The Way Home","C5","Walk them home. Tell your story. Then go back for the next climber.","Faithfulness","Why your story matters","\u201CGo home to thy friends, and tell them how great things the Lord hath done for thee\u2026\u201D","Mark 5:19"],["OutwardNow","C6","Leave the mountain. Take the good news to your home, your street and your town.","Willingness","He sends you now","\u201C\u2026as my Father hath sent me, even so send I you.\u201D","John 20:21"]],iE=[["base","Begin Base Camp","base-camp-booklet"],["camp1","Begin Camp One","camp-one-booklet"],["high","Begin High Camp","high-camp-booklet"],["summit","Begin The Summit","the-summit-booklet"],["home","Begin The Way Home","the-way-home-booklet"],["out","Begin OutwardNow","outwardnow-booklet"]],kr=null,ti=null,em=!1,xy=0;function rE(r){em=r,clearTimeout(xy),r?(kr||(kr=new(window.AudioContext||window.webkitAudioContext),ti=_y(kr)),kr.resume(),ti.set(Math.max(0,Al)),ti.quiet(Rl>0),ti.play(),ti.fade(.9)):kr&&(ti.fade(0,.8),xy=setTimeout(()=>{ti.pause(),kr.suspend()},1400)),pa("[data-sound]").forEach(t=>{t.setAttribute("aria-pressed",r),t.dataset.sound&&(t.textContent=r?"Sound is on":"Turn sound on")})}document.addEventListener("visibilitychange",()=>{!kr||!em||(document.hidden?(ti.pause(),kr.suspend()):(kr.resume(),ti.play()))});var jh=en("#climb"),tm=pa(".beat"),sE=pa(".camps button"),oE=en(".rail i"),da=null,fa=0,El=0,My=!0,Al=-1,Rl=0;try{da=gy(en("#mountain"),ma),requestAnimationFrame(()=>Qh.classList.add("ready"))}catch(r){console.warn("3D is not available here",r)}function wy(r){if(r===Al)return;ti&&ti.set(r);let t=tm[Al],e=tm[r],n=r>Al?1:-1;Al=r,tm.forEach(i=>{i!==t&&i!==e&&(gt.killTweensOf([i,...i.children]),gt.set(i,{autoAlpha:0}))}),t&&(gt.killTweensOf([t,...t.children]),gt.to(t.children,{y:-26*n,autoAlpha:0,duration:.3,stagger:.03,ease:"power2.in"}),gt.set(t,{autoAlpha:0,delay:.42})),gt.killTweensOf([e,...e.children]),gt.set(e,{autoAlpha:1}),gt.fromTo(e.children,{y:40*n,autoAlpha:0},{y:0,autoAlpha:1,duration:.8,delay:t?.32:.2,stagger:.09,ease:"power3.out"}),sE.forEach(i=>{let s=+i.dataset.go;i.classList.toggle("past",s<r),s===r?i.setAttribute("aria-current","step"):i.removeAttribute("aria-current")})}de.create({trigger:jh,start:"top top",end:"bottom bottom",onUpdate:r=>{fa=r.progress,wy(Math.round(fa*6)),gt.set(oE,{scaleY:gt.utils.clamp(0,1,(fa*6-1)/5)})},onRefresh:r=>{fa=r.progress}});de.create({trigger:jh,start:"top bottom",end:"bottom top",onToggle:r=>{My=r.isActive}});wy(0);var Sy=r=>gt.to(window,{scrollTo:{y:jh.offsetTop+(jh.offsetHeight-innerHeight)*r/6,autoKill:!0},duration:ma?0:2.2,ease:"power2.inOut"}),vy=performance.now();gt.ticker.add(()=>{let r=performance.now(),t=Math.min(.1,(r-vy)/1e3);if(vy=r,!da||!My||Rl>0||document.hidden)return;let e=ma?Math.round(fa*6)/6:fa;El=ma?e:El+(e-El)*(1-Math.exp(-t*4.5)),da.draw(El,r/1e3)});da&&new ResizeObserver(()=>{da.resize(),da.draw(El,performance.now()/1e3)}).observe(en("#mountain"));de.create({trigger:".take",start:"top 70px",end:"max",onToggle:r=>en(".top").classList.toggle("solid",r.isActive)});function aE(r,t){if(r.open)return;r.showModal();let e=en("h2",r);e.tabIndex=-1,e.focus({preventScroll:!0}),Rl++,ti&&ti.quiet(!0),Qh.classList.add("lock"),gt.fromTo(r,{"--b":0},{"--b":1,duration:.35}),t()}function lE(r,t,e){if(!r.open||r.closing)return;r.closing=!0;let n=()=>{r.closing=!1,r.close(),Rl--,Rl||(Qh.classList.remove("lock"),ti&&ti.quiet(!1)),e&&e()};gt.to(r,{"--b":0,duration:.3}),t(n)}var Ty={camp:{in:()=>gt.fromTo("#camp .card",{y:innerHeight*.5,autoAlpha:0},{y:0,autoAlpha:1,duration:.6,ease:"power4.out"}),out:r=>gt.to("#camp .card",{y:innerHeight*.4,autoAlpha:0,duration:.3,ease:"power2.in",onComplete:r})},...Object.fromEntries(["base","camp1","high","summit","home","out","journal"].map(r=>[r,{in:()=>gt.fromTo(`#${r} .sheet`,{clipPath:"inset(100% 0% 0% 0% round 40px)"},{clipPath:"inset(0% 0% 0% 0% round 0px)",duration:.75,ease:"power4.inOut"}),out:t=>gt.to(`#${r} .sheet`,{clipPath:"inset(100% 0% 0% 0% round 40px)",duration:.55,ease:"power3.inOut",onComplete:t})}])),story:{in:()=>gt.fromTo("#story .card",{y:innerHeight*.5,autoAlpha:0},{y:0,autoAlpha:1,duration:.6,ease:"power4.out"}),out:r=>gt.to("#story .card",{y:innerHeight*.4,autoAlpha:0,duration:.3,ease:"power2.in",onComplete:r})},reveal:{in:()=>{gt.timeline().fromTo(".rv",{autoAlpha:0},{autoAlpha:1,duration:.5}).fromTo(".sun",{scale:.05,autoAlpha:0},{scale:1,autoAlpha:1,duration:1.8,ease:"power2.out"},.1).fromTo(".rv > :not(.sun)",{y:36,autoAlpha:0},{y:0,autoAlpha:1,duration:.9,stagger:.16,ease:"power3.out"},.45)},out:r=>gt.to(".rv",{autoAlpha:0,duration:.35,onComplete:r})}},Ey=r=>aE(en("#"+r),Ty[r].in),Cl=(r,t)=>lE(en("#"+r),Ty[r].out,t),Di=yy({pop:Ey,shut:Cl,go:Sy,still:ma});pa("dialog").forEach(r=>{r.addEventListener("cancel",t=>{t.preventDefault(),Cl(r.id)}),r.addEventListener("click",t=>{t.target===r&&Cl(r.id)}),pa("[data-close]",r).forEach(t=>t.addEventListener("click",()=>Cl(r.id)))});var Ay=0;function Cy(r){Ay=r;let[t,e,n,i,s,o,a]=by[r];en("#campT").textContent=t,en("#campT").classList.toggle("long",t.length>9),en("#campI").src=`/climb/img/${e}.webp`,en("#campD").textContent=n,en("#campA").textContent=i,en("#campS").textContent=s;let l=document.createElement("cite");l.textContent=a,en("#campV").replaceChildren(o,l);let c=en("#campR"),h=iE[r];{let u=document.createElement("button");u.className="btn red",u.type="button",u.textContent=h[1],u.onclick=()=>Cl("camp",Di[h[0]].open);let d=document.createElement("a");d.className="btn",d.href=`/climb/${h[2]}.pdf`,d.download="",d.textContent="Print booklet",c.replaceChildren(u,d)}en('[data-step="-1"]').disabled=r===0,en('[data-step="1"]').disabled=r===5,en('[data-step="1"]').textContent=r>2?"Next":"Camp above",en('[data-step="-1"]').textContent=r>3?"Before this":"Camp below"}pa("[data-step]").forEach(r=>r.onclick=()=>{let t=+r.dataset.step,e=["#campI","#campT","#campD","#camp dl","#campV","#campR"];gt.timeline().to(e,{y:22*t,autoAlpha:0,duration:.2,ease:"power2.in"}).call(()=>{Cy(Ay+t),en("#camp .card").scrollTop=0}).fromTo(e,{y:-30*t,autoAlpha:0},{y:0,autoAlpha:1,duration:.45,stagger:.05,ease:"power3.out"})});by.forEach(([r,t,,,e],n)=>{let i=document.createElement("button");i.type="button",i.dataset.camp=n,i.innerHTML=`<img src="/climb/img/${t}.webp" alt="" width="528" height="816" loading="lazy">${r}<small>${Di.state(n)}</small>`,en("#books").append(i)});de.create({trigger:"#books",start:"top 88%",once:!0,onEnter:()=>gt.from("#books button",{y:60,autoAlpha:0,duration:.8,stagger:.09,ease:"power3.out"})});document.addEventListener("click",r=>{if(r.target.closest("[data-sound]"))return rE(!em);let t=r.target.closest("[data-go],[data-camp],[data-open]");t&&(t.dataset.go?Sy(+t.dataset.go):t.dataset.camp?(Cy(+t.dataset.camp),Ey("camp")):Di[t.dataset.open].open())});if(Di.last){let r=en("#resume");r.hidden=!1,r.onclick=()=>Di.last.open()}({"#base-camp":Di.base,"#camp-one":Di.camp1,"#high-camp":Di.high,"#summit":Di.summit,"#way-home":Di.home,"#outward":Di.out,"#journal":Di.journal})[location.hash]?.open();
/*! For license information please see climb.js.LEGAL.txt */
