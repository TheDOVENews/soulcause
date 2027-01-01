function or(r){if(r===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return r}function cm(r,t){r.prototype=Object.create(t.prototype),r.prototype.constructor=r,r.__proto__=t}var si={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},va={duration:.5,overwrite:!1,delay:0},pu,wn,Ye,wi=1e8,Ne=1/wi,ou=Math.PI*2,Cy=ou/4,Ry=0,hm=Math.sqrt,Py=Math.cos,Iy=Math.sin,dn=function(t){return typeof t=="string"},nn=function(t){return typeof t=="function"},lr=function(t){return typeof t=="number"},Vl=function(t){return typeof t>"u"},Yi=function(t){return typeof t=="object"},ri=function(t){return t!==!1},mu=function(){return typeof window<"u"},Pl=function(t){return nn(t)||dn(t)},um=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},Rn=Array.isArray,Dy=/random\([^)]+\)/g,Ly=/,\s*/g,em=/(?:-?\.?\d|\.)+/gi,gu=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,vs=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,Qh=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,_u=/[+-]=-?[.\d]+/,Ny=/[^,'"\[\]\s]+/gi,Uy=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Ke,Wi,au,yu,di={},Nl={},fm,dm=function(t){return(Nl=ro(t,di))&&Pn},Hl=function(t,e){return console.warn("Invalid property",t,"set to",e,"Missing plugin? gsap.registerPlugin()")},ba=function(t,e){return!e&&console.warn(t)},pm=function(t,e){return t&&(di[t]=e)&&Nl&&(Nl[t]=e)||di},Ma=function(){return 0},Oy={suppressEvents:!0,isStart:!0,kill:!1},Il={suppressEvents:!0,kill:!1},Fy={suppressEvents:!0},xu={},zr=[],lu={},mm,ni={},tu={},nm=30,Dl=[],vu="",bu=function(t){var e=t[0],n,i;if(Yi(e)||nn(e)||(t=[t]),!(n=(e._gsap||{}).harness)){for(i=Dl.length;i--&&!Dl[i].targetTest(e););n=Dl[i]}for(i=t.length;i--;)t[i]&&(t[i]._gsap||(t[i]._gsap=new Tu(t[i],n)))||t.splice(i,1);return t},Vr=function(t){return t._gsap||bu(Si(t))[0]._gsap},Mu=function(t,e,n){return(n=t[e])&&nn(n)?t[e]():Vl(n)&&t.getAttribute&&t.getAttribute(e)||n},Wn=function(t,e){return(t=t.split(",")).forEach(e)||t},rn=function(t){return Math.round(t*1e5)/1e5||0},Je=function(t){return Math.round(t*1e7)/1e7||0},bs=function(t,e){var n=e.charAt(0),i=parseFloat(e.substr(2));return t=parseFloat(t),n==="+"?t+i:n==="-"?t-i:n==="*"?t*i:t/i},ky=function(t,e){for(var n=e.length,i=0;t.indexOf(e[i])<0&&++i<n;);return i<n},Ul=function(){var t=zr.length,e=zr.slice(0),n,i;for(lu={},zr.length=0,n=0;n<t;n++)i=e[n],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},wu=function(t){return!!(t._initted||t._startAt||t.add)},gm=function(t,e,n,i){zr.length&&!wn&&Ul(),t.render(e,n,i||!!(wn&&e<0&&wu(t))),zr.length&&!wn&&Ul()},_m=function(t){var e=parseFloat(t);return(e||e===0)&&(t+"").match(Ny).length<2?e:dn(t)?t.trim():t},ym=function(t){return t},pi=function(t,e){for(var n in e)n in t||(t[n]=e[n]);return t},By=function(t){return function(e,n){for(var i in n)i in e||i==="duration"&&t||i==="ease"||(e[i]=n[i])}},ro=function(t,e){for(var n in e)t[n]=e[n];return t},im=function r(t,e){for(var n in e)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(t[n]=Yi(e[n])?r(t[n]||(t[n]={}),e[n]):e[n]);return t},Ol=function(t,e){var n={},i;for(i in t)i in e||(n[i]=t[i]);return n},_a=function(t){var e=t.parent||Ke,n=t.keyframes?By(Rn(t.keyframes)):pi;if(ri(t.inherit))for(;e;)n(t,e.vars.defaults),e=e.parent||e._dp;return t},zy=function(t,e){for(var n=t.length,i=n===e.length;i&&n--&&t[n]===e[n];);return n<0},xm=function(t,e,n,i,s){n===void 0&&(n="_first"),i===void 0&&(i="_last");var o=t[i],a;if(s)for(a=e[s];o&&o[s]>a;)o=o._prev;return o?(e._next=o._next,o._next=e):(e._next=t[n],t[n]=e),e._next?e._next._prev=e:t[i]=e,e._prev=o,e.parent=e._dp=t,e},Gl=function(t,e,n,i){n===void 0&&(n="_first"),i===void 0&&(i="_last");var s=e._prev,o=e._next;s?s._next=o:t[n]===e&&(t[n]=o),o?o._prev=s:t[i]===e&&(t[i]=s),e._next=e._prev=e.parent=null},Hr=function(t,e){t.parent&&(!e||t.parent.autoRemoveChildren)&&t.parent.remove&&t.parent.remove(t),t._act=0},_s=function(t,e){if(t&&(!e||e._end>t._dur||e._start<0))for(var n=t;n;)n._dirty=1,n=n.parent;return t},Vy=function(t){for(var e=t.parent;e&&e.parent;)e._dirty=1,e.totalDuration(),e=e.parent;return t},cu=function(t,e,n,i){return t._startAt&&(wn?t._startAt.revert(Il):t.vars.immediateRender&&!t.vars.autoRevert||t._startAt.render(e,!0,i))},Hy=function r(t){return!t||t._ts&&r(t.parent)},rm=function(t){return t._repeat?so(t._tTime,t=t.duration()+t._rDelay)*t:0},so=function(t,e){var n=Math.floor(t=Je(t/e));return t&&n===t?n-1:n},Fl=function(t,e){return(t-e._start)*e._ts+(e._ts>=0?0:e._dirty?e.totalDuration():e._tDur)},Wl=function(t){return t._end=Je(t._start+(t._tDur/Math.abs(t._ts||t._rts||Ne)||0))},Xl=function(t,e){var n=t._dp;return n&&n.smoothChildTiming&&t._ts&&(t._start=Je(n._time-(t._ts>0?e/t._ts:((t._dirty?t.totalDuration():t._tDur)-e)/-t._ts)),Wl(t),n._dirty||_s(n,t)),t},vm=function(t,e){var n;if((e._time||!e._dur&&e._initted||e._start<t._time&&(e._dur||!e.add))&&(n=Fl(t.rawTime(),e),(!e._dur||Ea(0,e.totalDuration(),n)-e._tTime>Ne)&&e.render(n,!0)),_s(t,e)._dp&&t._initted&&t._time>=t._dur&&t._ts){if(t._dur<t.duration())for(n=t;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;t._zTime=-Ne}},Xi=function(t,e,n,i){return e.parent&&Hr(e),e._start=Je((lr(n)?n:!n&&kl(e)&&(!t._last||t._last._start>=t._time)?t._last?t._last._start:t._time:n||t!==Ke?Mi(t,n,e):t._time)+e._delay),e._end=Je(e._start+(e.totalDuration()/Math.abs(e.timeScale())||0)),xm(t,e,"_first","_last",t._sort?"_start":0),kl(e)||(t._recent=e),i||vm(t,e),t._ts<0&&Xl(t,t._tTime),t},bm=function(t,e){return(di.ScrollTrigger||Hl("scrollTrigger",e))&&di.ScrollTrigger.create(e,t)},Mm=function(t,e,n,i,s){if(Cu(t,e,s),!t._initted)return 1;if(!n&&t._pt&&!wn&&(t._dur&&t.vars.lazy!==!1||!t._dur&&t.vars.lazy)&&mm!==ii.frame)return zr.push(t),t._lazy=[s,i],1},Gy=function r(t){var e=t.parent;return e&&e._ts&&e._initted&&!e._lock&&(e.rawTime()<0||r(e))},kl=function(t){var e=t.data;return e==="isFromStart"||e==="isStart"},Wy=function(t,e,n,i){var s=t.ratio,o=e<0||!e&&(!t._start&&Gy(t)&&!(!t._initted&&kl(t))||(t._ts<0||t._dp._ts<0)&&!kl(t))?0:1,a=t._rDelay,l=0,c,h,u;if(a&&t._repeat&&(l=Ea(0,t._tDur,e),h=so(l,a),t._yoyo&&h&1&&(o=1-o),h!==so(t._tTime,a)&&(s=1-o,t.vars.repeatRefresh&&t._initted&&t.invalidate())),o!==s||wn||i||t._zTime===Ne||!e&&t._zTime){if(!t._initted&&Mm(t,e,i,n,l))return;for(u=t._zTime,t._zTime=e||(n?Ne:0),n||(n=e&&!u),t.ratio=o,t._from&&(o=1-o),t._time=0,t._tTime=l,c=t._pt;c;)c.r(o,c.d),c=c._next;e<0&&cu(t,e,n,!0),t._onUpdate&&!n&&fi(t,"onUpdate"),l&&t._repeat&&!n&&t.parent&&fi(t,"onRepeat"),(e>=t._tDur||e<0)&&t.ratio===o&&(o&&Hr(t,1),!n&&!wn&&(fi(t,o?"onComplete":"onReverseComplete",!0),t._prom&&t._prom()))}else t._zTime||(t._zTime=e)},Xy=function(t,e,n){var i;if(n>e)for(i=t._first;i&&i._start<=n;){if(i.data==="isPause"&&i._start>e)return i;i=i._next}else for(i=t._last;i&&i._start>=n;){if(i.data==="isPause"&&i._start<e)return i;i=i._prev}},oo=function(t,e,n,i){var s=t._repeat,o=Je(e)||0,a=t._tTime/t._tDur;return a&&!i&&(t._time*=o/t._dur),t._dur=o,t._tDur=s?s<0?1e10:Je(o*(s+1)+t._rDelay*s):o,a>0&&!i&&Xl(t,t._tTime=t._tDur*a),t.parent&&Wl(t),n||_s(t.parent,t),t},sm=function(t){return t instanceof Cn?_s(t):oo(t,t._dur)},Yy={_start:0,endTime:Ma,totalDuration:Ma},Mi=function r(t,e,n){var i=t.labels,s=t._recent||Yy,o=t.duration()>=wi?s.endTime(!1):t._dur,a,l,c;return dn(e)&&(isNaN(e)||e in i)?(l=e.charAt(0),c=e.substr(-1)==="%",a=e.indexOf("="),l==="<"||l===">"?(a>=0&&(e=e.replace(/=/,"")),(l==="<"?s._start:s.endTime(s._repeat>=0))+(parseFloat(e.substr(1))||0)*(c?(a<0?s:n).totalDuration()/100:1)):a<0?(e in i||(i[e]=o),i[e]):(l=parseFloat(e.charAt(a-1)+e.substr(a+1)),c&&n&&(l=l/100*(Rn(n)?n[0]:n).totalDuration()),a>1?r(t,e.substr(0,a-1),n)+l:o+l)):e==null?o:+e},ya=function(t,e,n){var i=lr(e[1]),s=(i?2:1)+(t<2?0:1),o=e[s],a,l;if(i&&(o.duration=e[1]),o.parent=n,t){for(a=o,l=n;l&&!("immediateRender"in a);)a=l.vars.defaults||{},l=ri(l.vars.inherit)&&l.parent;o.immediateRender=ri(a.immediateRender),t<2?o.runBackwards=1:o.startAt=e[s-1]}return new on(e[0],o,e[s+1])},Gr=function(t,e){return t||t===0?e(t):e},Ea=function(t,e,n){return n<t?t:n>e?e:n},Sn=function(t,e){return!dn(t)||!(e=Uy.exec(t))?"":e[1]},qy=function(t,e,n){return Gr(n,function(i){return Ea(t,e,i)})},hu=[].slice,wm=function(t,e){return t&&Yi(t)&&"length"in t&&(!e&&!t.length||t.length-1 in t&&Yi(t[0]))&&!t.nodeType&&t!==Wi},$y=function(t,e,n){return n===void 0&&(n=[]),t.forEach(function(i){var s;return dn(i)&&!e||wm(i,1)?(s=n).push.apply(s,Si(i)):n.push(i)})||n},Si=function(t,e,n){return Ye&&!e&&Ye.selector?Ye.selector(t):dn(t)&&!n&&(au||!ao())?hu.call((e||yu).querySelectorAll(t),0):Rn(t)?$y(t,n):wm(t)?hu.call(t,0):t?[t]:[]},uu=function(t){return t=Si(t)[0]||ba("Invalid scope")||{},function(e){var n=t.current||t.nativeElement||t;return Si(e,n.querySelectorAll?n:n===t?ba("Invalid scope")||yu.createElement("div"):t)}},Sm=function(t){return t.sort(function(){return .5-Math.random()})},Tm=function(t){if(nn(t))return t;var e=Yi(t)?t:{each:t},n=ys(e.ease),i=e.from||0,s=parseFloat(e.base)||0,o={},a=i>0&&i<1,l=isNaN(i)||a,c=e.axis,h=i,u=i;return dn(i)?h=u={center:.5,edges:.5,end:1}[i]||0:!a&&l&&(h=i[0],u=i[1]),function(d,f,g){var _=(g||e).length,m=o[_],p,w,b,v,R,E,T,D,M;if(!m){if(M=e.grid==="auto"?0:(e.grid||[1,wi])[1],!M){for(T=-wi;T<(T=g[M++].getBoundingClientRect().left)&&M<_;);M<_&&M--}for(m=o[_]=[],p=l?Math.min(M,_)*h-.5:i%M,w=M===wi?0:l?_*u/M-.5:i/M|0,T=0,D=wi,E=0;E<_;E++)b=E%M-p,v=w-(E/M|0),m[E]=R=c?Math.abs(c==="y"?v:b):hm(b*b+v*v),R>T&&(T=R),R<D&&(D=R);i==="random"&&Sm(m),m.max=T-D,m.min=D,m.v=_=(parseFloat(e.amount)||parseFloat(e.each)*(M>_?_-1:c?c==="y"?_/M:M:Math.max(M,_/M))||0)*(i==="edges"?-1:1),m.b=_<0?s-_:s,m.u=Sn(e.amount||e.each)||0,n=n&&_<0?ax(n):n}return _=(m[d]-m.min)/m.max||0,Je(m.b+(n?n(_):_)*m.v)+m.u}},fu=function(t){var e=Math.pow(10,((t+"").split(".")[1]||"").length);return function(n){var i=Je(Math.round(parseFloat(n)/t)*t*e);return(i-i%1)/e+(lr(n)?0:Sn(n))}},Em=function(t,e){var n=Rn(t),i,s;return!n&&Yi(t)&&(i=n=t.radius||wi,t.values?(t=Si(t.values),(s=!lr(t[0]))&&(i*=i)):t=fu(t.increment)),Gr(e,n?nn(t)?function(o){return s=t(o),Math.abs(s-o)<=i?s:o}:function(o){for(var a=parseFloat(s?o.x:o),l=parseFloat(s?o.y:0),c=wi,h=0,u=t.length,d,f;u--;)s?(d=t[u].x-a,f=t[u].y-l,d=d*d+f*f):d=Math.abs(t[u]-a),d<c&&(c=d,h=u);return h=!i||c<=i?t[h]:o,s||h===o||lr(o)?h:h+Sn(o)}:fu(t))},Am=function(t,e,n,i){return Gr(Rn(t)?!e:n===!0?!!(n=0):!i,function(){return Rn(t)?t[~~(Math.random()*t.length)]:(n=n||1e-5)&&(i=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((t-n/2+Math.random()*(e-t+n*.99))/n)*n*i)/i})},Zy=function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];return function(i){return e.reduce(function(s,o){return o(s)},i)}},Jy=function(t,e){return function(n){return t(parseFloat(n))+(e||Sn(n))}},Ky=function(t,e,n){return Rm(t,e,0,1,n)},Cm=function(t,e,n){return Gr(n,function(i){return t[~~e(i)]})},jy=function r(t,e,n){var i=e-t;return Rn(t)?Cm(t,r(0,t.length),e):Gr(n,function(s){return(i+(s-t)%i)%i+t})},Qy=function r(t,e,n){var i=e-t,s=i*2;return Rn(t)?Cm(t,r(0,t.length-1),e):Gr(n,function(o){return o=(s+(o-t)%s)%s||0,t+(o>i?s-o:o)})},lo=function(t){return t.replace(Dy,function(e){var n=e.indexOf("[")+1,i=e.substring(n||7,n?e.indexOf("]"):e.length-1).split(Ly);return Am(n?i:+i[0],n?0:+i[1],+i[2]||1e-5)})},Rm=function(t,e,n,i,s){var o=e-t,a=i-n;return Gr(s,function(l){return n+((l-t)/o*a||0)})},tx=function r(t,e,n,i){var s=isNaN(t+e)?0:function(f){return(1-f)*t+f*e};if(!s){var o=dn(t),a={},l,c,h,u,d;if(n===!0&&(i=1)&&(n=null),o)t={p:t},e={p:e};else if(Rn(t)&&!Rn(e)){for(h=[],u=t.length,d=u-2,c=1;c<u;c++)h.push(r(t[c-1],t[c]));u--,s=function(g){g*=u;var _=Math.min(d,~~g);return h[_](g-_)},n=e}else i||(t=ro(Rn(t)?[]:{},t));if(!h){for(l in e)Eu.call(a,t,l,"get",e[l]);s=function(g){return Iu(g,a)||(o?t.p:t)}}}return Gr(n,s)},om=function(t,e,n){var i=t.labels,s=wi,o,a,l;for(o in i)a=i[o]-e,a<0==!!n&&a&&s>(a=Math.abs(a))&&(l=o,s=a);return l},fi=function(t,e,n){var i=t.vars,s=i[e],o=Ye,a=t._ctx,l,c,h;if(s)return l=i[e+"Params"],c=i.callbackScope||t,n&&zr.length&&Ul(),a&&(Ye=a),h=l?s.apply(c,l):s.call(c),Ye=o,h},ma=function(t){return Hr(t),t.scrollTrigger&&t.scrollTrigger.kill(!!wn),t.progress()<1&&fi(t,"onInterrupt"),t},io,Pm=[],Im=function(t){if(t)if(t=!t.name&&t.default||t,mu()||t.headless){var e=t.name,n=nn(t),i=e&&!n&&t.init?function(){this._props=[]}:t,s={init:Ma,render:Iu,add:Eu,kill:_x,modifier:gx,rawVars:0},o={targetTest:0,get:0,getSetter:Yl,aliases:{},register:0};if(ao(),t!==i){if(ni[e])return;pi(i,pi(Ol(t,s),o)),ro(i.prototype,ro(s,Ol(t,o))),ni[i.prop=e]=i,t.targetTest&&(Dl.push(i),xu[e]=1),e=(e==="css"?"CSS":e.charAt(0).toUpperCase()+e.substr(1))+"Plugin"}pm(e,i),t.register&&t.register(Pn,i,Xn)}else Pm.push(t)},He=255,ga={aqua:[0,He,He],lime:[0,He,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,He],navy:[0,0,128],white:[He,He,He],olive:[128,128,0],yellow:[He,He,0],orange:[He,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[He,0,0],pink:[He,192,203],cyan:[0,He,He],transparent:[He,He,He,0]},eu=function(t,e,n){return t+=t<0?1:t>1?-1:0,(t*6<1?e+(n-e)*t*6:t<.5?n:t*3<2?e+(n-e)*(2/3-t)*6:e)*He+.5|0},Dm=function(t,e,n){var i=t?lr(t)?[t>>16,t>>8&He,t&He]:0:ga.black,s,o,a,l,c,h,u,d,f,g;if(!i){if(t.substr(-1)===","&&(t=t.substr(0,t.length-1)),ga[t])i=ga[t];else if(t.charAt(0)==="#"){if(t.length<6&&(s=t.charAt(1),o=t.charAt(2),a=t.charAt(3),t="#"+s+s+o+o+a+a+(t.length===5?t.charAt(4)+t.charAt(4):"")),t.length===9)return i=parseInt(t.substr(1,6),16),[i>>16,i>>8&He,i&He,parseInt(t.substr(7),16)/255];t=parseInt(t.substr(1),16),i=[t>>16,t>>8&He,t&He]}else if(t.substr(0,3)==="hsl"){if(i=g=t.match(em),!e)l=+i[0]%360/360,c=+i[1]/100,h=+i[2]/100,o=h<=.5?h*(c+1):h+c-h*c,s=h*2-o,i.length>3&&(i[3]*=1),i[0]=eu(l+1/3,s,o),i[1]=eu(l,s,o),i[2]=eu(l-1/3,s,o);else if(~t.indexOf("="))return i=t.match(gu),n&&i.length<4&&(i[3]=1),i}else i=t.match(em)||ga.transparent;i=i.map(Number)}return e&&!g&&(s=i[0]/He,o=i[1]/He,a=i[2]/He,u=Math.max(s,o,a),d=Math.min(s,o,a),h=(u+d)/2,u===d?l=c=0:(f=u-d,c=h>.5?f/(2-u-d):f/(u+d),l=u===s?(o-a)/f+(o<a?6:0):u===o?(a-s)/f+2:(s-o)/f+4,l*=60),i[0]=~~(l+.5),i[1]=~~(c*100+.5),i[2]=~~(h*100+.5)),n&&i.length<4&&(i[3]=1),i},Lm=function(t){var e=[],n=[],i=-1;return t.split(ar).forEach(function(s){var o=s.match(vs)||[];e.push.apply(e,o),n.push(i+=o.length+1)}),e.c=n,e},am=function(t,e,n){var i="",s=(t+i).match(ar),o=e?"hsla(":"rgba(",a=0,l,c,h,u;if(!s)return t;if(s=s.map(function(d){return(d=Dm(d,e,1))&&o+(e?d[0]+","+d[1]+"%,"+d[2]+"%,"+d[3]:d.join(","))+")"}),n&&(h=Lm(t),l=n.c,l.join(i)!==h.c.join(i)))for(c=t.replace(ar,"1").split(vs),u=c.length-1;a<u;a++)i+=c[a]+(~l.indexOf(a)?s.shift()||o+"0,0,0,0)":(h.length?h:s.length?s:n).shift());if(!c)for(c=t.split(ar),u=c.length-1;a<u;a++)i+=c[a]+s[a];return i+c[u]},ar=(function(){var r="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",t;for(t in ga)r+="|"+t+"\\b";return new RegExp(r+")","gi")})(),ex=/hsl[a]?\(/,Su=function(t){var e=t.join(" "),n;if(ar.lastIndex=0,ar.test(e))return n=ex.test(e),t[1]=am(t[1],n),t[0]=am(t[0],n,Lm(t[1])),!0},wa,ii=(function(){var r=Date.now,t=500,e=33,n=r(),i=n,s=1e3/240,o=s,a=[],l,c,h,u,d,f,g=function _(m){var p=r()-i,w=m===!0,b,v,R,E;if((p>t||p<0)&&(n+=p-e),i+=p,R=i-n,b=R-o,(b>0||w)&&(E=++u.frame,d=R-u.time*1e3,u.time=R=R/1e3,o+=b+(b>=s?0:s-b),v=1),w||(l=c(_)),v)for(f=0;f<a.length;f++)a[f](R,d,E,m)};return u={time:0,frame:0,tick:function(){g(!0)},deltaRatio:function(m){return d/(1e3/(m||60))},wake:function(){fm&&(!au&&mu()&&(Wi=au=window,yu=Wi.document||{},di.gsap=Pn,(Wi.gsapVersions||(Wi.gsapVersions=[])).push(Pn.version),dm(Nl||Wi.GreenSockGlobals||!Wi.gsap&&Wi||{}),Pm.forEach(Im)),h=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&u.sleep(),c=h||function(m){return setTimeout(m,o-u.time*1e3+1|0)},wa=1,g(2))},sleep:function(){(h?cancelAnimationFrame:clearTimeout)(l),wa=0,c=Ma},lagSmoothing:function(m,p){t=m||1/0,e=Math.min(p||33,t)},fps:function(m){s=1e3/(m||240),o=u.time*1e3+s},add:function(m,p,w){var b=p?function(v,R,E,T){m(v,R,E,T),u.remove(b)}:m;return u.remove(m),a[w?"unshift":"push"](b),ao(),b},remove:function(m,p){~(p=a.indexOf(m))&&a.splice(p,1)&&f>=p&&f--},_listeners:a},u})(),ao=function(){return!wa&&ii.wake()},Ae={},nx=/^[\d.\-M][\d.\-,\s]/,ix=/["']/g,rx=function(t){for(var e={},n=t.substr(1,t.length-3).split(":"),i=n[0],s=1,o=n.length,a,l,c;s<o;s++)l=n[s],a=s!==o-1?l.lastIndexOf(","):l.length,c=l.substr(0,a),e[i]=isNaN(c)?c.replace(ix,"").trim():+c,i=l.substr(a+1).trim();return e},sx=function(t){var e=t.indexOf("(")+1,n=t.indexOf(")"),i=t.indexOf("(",e);return t.substring(e,~i&&i<n?t.indexOf(")",n+1):n)},ox=function(t){var e=(t+"").split("("),n=Ae[e[0]];return n&&e.length>1&&n.config?n.config.apply(null,~t.indexOf("{")?[rx(e[1])]:sx(t).split(",").map(_m)):Ae._CE&&nx.test(t)?Ae._CE("",t):n},ax=function(t){return function(e){return 1-t(1-e)}},ys=function(t,e){return t&&(nn(t)?t:Ae[t]||ox(t))||e},Ms=function(t,e,n,i){n===void 0&&(n=function(l){return 1-e(1-l)}),i===void 0&&(i=function(l){return l<.5?e(l*2)/2:1-e((1-l)*2)/2});var s={easeIn:e,easeOut:n,easeInOut:i},o;return Wn(t,function(a){Ae[a]=di[a]=s,Ae[o=a.toLowerCase()]=n;for(var l in s)Ae[o+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=Ae[a+"."+l]=s[l]}),s},Nm=function(t){return function(e){return e<.5?(1-t(1-e*2))/2:.5+t((e-.5)*2)/2}},nu=function r(t,e,n){var i=e>=1?e:1,s=(n||(t?.3:.45))/(e<1?e:1),o=s/ou*(Math.asin(1/i)||0),a=function(h){return h===1?1:i*Math.pow(2,-10*h)*Iy((h-o)*s)+1},l=t==="out"?a:t==="in"?function(c){return 1-a(1-c)}:Nm(a);return s=ou/s,l.config=function(c,h){return r(t,c,h)},l},iu=function r(t,e){e===void 0&&(e=1.70158);var n=function(o){return o?--o*o*((e+1)*o+e)+1:0},i=t==="out"?n:t==="in"?function(s){return 1-n(1-s)}:Nm(n);return i.config=function(s){return r(t,s)},i};Wn("Linear,Quad,Cubic,Quart,Quint,Strong",function(r,t){var e=t<5?t+1:t;Ms(r+",Power"+(e-1),t?function(n){return Math.pow(n,e)}:function(n){return n},function(n){return 1-Math.pow(1-n,e)},function(n){return n<.5?Math.pow(n*2,e)/2:1-Math.pow((1-n)*2,e)/2})});Ae.Linear.easeNone=Ae.none=Ae.Linear.easeIn;Ms("Elastic",nu("in"),nu("out"),nu());(function(r,t){var e=1/t,n=2*e,i=2.5*e,s=function(a){return a<e?r*a*a:a<n?r*Math.pow(a-1.5/t,2)+.75:a<i?r*(a-=2.25/t)*a+.9375:r*Math.pow(a-2.625/t,2)+.984375};Ms("Bounce",function(o){return 1-s(1-o)},s)})(7.5625,2.75);Ms("Expo",function(r){return Math.pow(2,10*(r-1))*r+r*r*r*r*r*r*(1-r)});Ms("Circ",function(r){return-(hm(1-r*r)-1)});Ms("Sine",function(r){return r===1?1:-Py(r*Cy)+1});Ms("Back",iu("in"),iu("out"),iu());Ae.SteppedEase=Ae.steps=di.SteppedEase={config:function(t,e){t===void 0&&(t=1);var n=1/t,i=t+(e?0:1),s=e?1:0,o=1-Ne;return function(a){return((i*Ea(0,o,a)|0)+s)*n}}};va.ease=Ae["quad.out"];Wn("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(r){return vu+=r+","+r+"Params,"});var Tu=function(t,e){this.id=Ry++,t._gsap=this,this.target=t,this.harness=e,this.get=e?e.get:Mu,this.set=e?e.getSetter:Yl},Sa=(function(){function r(e){this.vars=e,this._delay=+e.delay||0,(this._repeat=e.repeat===1/0?-2:e.repeat||0)&&(this._rDelay=e.repeatDelay||0,this._yoyo=!!e.yoyo||!!e.yoyoEase),this._ts=1,oo(this,+e.duration,1,1),this.data=e.data,Ye&&(this._ctx=Ye,Ye.data.push(this)),wa||ii.wake()}var t=r.prototype;return t.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},t.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},t.totalDuration=function(n){return arguments.length?(this._dirty=0,oo(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(n,i){if(ao(),!arguments.length)return this._tTime;var s=this._dp;if(s&&s.smoothChildTiming&&this._ts){for(Xl(this,n),!s._dp||s.parent||vm(s,this);s&&s.parent;)s.parent._time!==s._start+(s._ts>=0?s._tTime/s._ts:(s.totalDuration()-s._tTime)/-s._ts)&&s.totalTime(s._tTime,!0),s=s.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&Xi(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===Ne||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),gm(this,n,i)),this},t.time=function(n,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+rm(this))%(this._dur+this._rDelay)||(n?this._dur:0),i):this._time},t.totalProgress=function(n,i){return arguments.length?this.totalTime(this.totalDuration()*n,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},t.progress=function(n,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+rm(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},t.iteration=function(n,i){var s=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*s,i):this._repeat?so(this._tTime,s)+1:1},t.timeScale=function(n,i){if(!arguments.length)return this._rts===-Ne?0:this._rts;if(this._rts===n)return this;var s=this.parent&&this._ts?Fl(this.parent._time,this):this._tTime,o=this._rts<0;this._rts=+n||0,this._ts=this._ps||n===-Ne?0:this._rts;var a=this.totalDuration();return(o!==this._rts<0||s>0&&s<a)&&this.totalTime(Ea(-Math.abs(this._delay),a,s),i!==!1),Wl(this),Vy(this)},t.paused=function(n){if(!arguments.length)return this._ps;if(this._ps!==n)if(this._ps=n,n)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{ao(),this._ts=this._rts;var i=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,s=this.progress()===1&&Math.abs(this._zTime)!==Ne,o;if(s)for(this._tTime-=Ne,o=this._first;o;){if(!o._dur&&o._zTime<0&&o._ts&&o._start<=i+Ne){s=!1;break}o=o._next}this.totalTime(i,s)}return this},t.startTime=function(n){if(arguments.length){this._start=Je(n);var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&Xi(i,this,this._start-this._delay),this}return this._start},t.endTime=function(n){return this._start+(ri(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(n){var i=this.parent||this._dp;return i?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Fl(i.rawTime(n),this):this._tTime:this._tTime},t.revert=function(n){n===void 0&&(n=Fy);var i=wn;return wn=n,wu(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),wn=i,this},t.globalTime=function(n){for(var i=this,s=arguments.length?n:i.rawTime();i;)s=i._start+s/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(n):s},t.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,sm(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(n){if(arguments.length){var i=this._time;return this._rDelay=n,sm(this),i?this.time(i):this}return this._rDelay},t.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},t.seek=function(n,i){return this.totalTime(Mi(this,n),ri(i))},t.restart=function(n,i){return this.play().totalTime(n?-this._delay:0,ri(i)),this._dur||(this._zTime=-Ne),this},t.play=function(n,i){return n!=null&&this.seek(n,i),this.reversed(!1).paused(!1)},t.reverse=function(n,i){return n!=null&&this.seek(n||this.totalDuration(),i),this.reversed(!0).paused(!1)},t.pause=function(n,i){return n!=null&&this.seek(n,i),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-Ne:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-Ne,this},t.isActive=function(){var n=this.parent||this._dp,i=this._start,s;return!!(!n||this._ts&&this._initted&&n.isActive()&&(s=n.rawTime(!0))>=i&&s<this.endTime(!0)-Ne)},t.eventCallback=function(n,i,s){var o=this.vars;return arguments.length>1?(i?(o[n]=i,s&&(o[n+"Params"]=s),n==="onUpdate"&&(this._onUpdate=i)):delete o[n],this):o[n]},t.then=function(n){var i=this,s=i._prom;return new Promise(function(o){var a=nn(n)?n:ym,l=function(){var h=i.then;i.then=null,s&&s(),nn(a)&&(a=a(i))&&(a.then||a===i)&&(i.then=h),o(a),i.then=h};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?l():i._prom=l})},t.kill=function(){ma(this)},r})();pi(Sa.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-Ne,_prom:0,_ps:!1,_rts:1});var Cn=(function(r){cm(t,r);function t(n,i){var s;return n===void 0&&(n={}),s=r.call(this,n)||this,s.labels={},s.smoothChildTiming=!!n.smoothChildTiming,s.autoRemoveChildren=!!n.autoRemoveChildren,s._sort=ri(n.sortChildren),Ke&&Xi(n.parent||Ke,or(s),i),n.reversed&&s.reverse(),n.paused&&s.paused(!0),n.scrollTrigger&&bm(or(s),n.scrollTrigger),s}var e=t.prototype;return e.to=function(i,s,o){return ya(0,arguments,this),this},e.from=function(i,s,o){return ya(1,arguments,this),this},e.fromTo=function(i,s,o,a){return ya(2,arguments,this),this},e.set=function(i,s,o){return s.duration=0,s.parent=this,_a(s).repeatDelay||(s.repeat=0),s.immediateRender=!!s.immediateRender,new on(i,s,Mi(this,o),1),this},e.call=function(i,s,o){return Xi(this,on.delayedCall(0,i,s),o)},e.staggerTo=function(i,s,o,a,l,c,h){return o.duration=s,o.stagger=o.stagger||a,o.onComplete=c,o.onCompleteParams=h,o.parent=this,new on(i,o,Mi(this,l)),this},e.staggerFrom=function(i,s,o,a,l,c,h){return o.runBackwards=1,_a(o).immediateRender=ri(o.immediateRender),this.staggerTo(i,s,o,a,l,c,h)},e.staggerFromTo=function(i,s,o,a,l,c,h,u){return a.startAt=o,_a(a).immediateRender=ri(a.immediateRender),this.staggerTo(i,s,a,l,c,h,u)},e.render=function(i,s,o){var a=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,h=i<=0?0:Je(i),u=this._zTime<0!=i<0&&(this._initted||!c),d,f,g,_,m,p,w,b,v,R,E,T;if(this!==Ke&&h>l&&i>=0&&(h=l),h!==this._tTime||o||u){if(a!==this._time&&c&&(h+=this._time-a,i+=this._time-a),d=h,v=this._start,b=this._ts,p=!b,u&&(c||(a=this._zTime),(i||!s)&&(this._zTime=i)),this._repeat){if(E=this._yoyo,m=c+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(m*100+i,s,o);if(d=Je(h%m),h===l?(_=this._repeat,d=c):(R=Je(h/m),_=~~R,_&&_===R&&(d=c,_--),d>c&&(d=c)),R=so(this._tTime,m),!a&&this._tTime&&R!==_&&this._tTime-R*m-this._dur<=0&&(R=_),E&&_&1&&(d=c-d,T=1),_!==R&&!this._lock){var D=E&&R&1,M=D===(E&&_&1);if(_<R&&(D=!D),a=D?0:h%c?c:h,this._lock=1,this.render(a||(T?0:Je(_*m)),s,!c)._lock=0,this._tTime=h,!s&&this.parent&&fi(this,"onRepeat"),this.vars.repeatRefresh&&!T&&(this.invalidate()._lock=1,R=_),a&&a!==this._time||p!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,M&&(this._lock=2,a=D?c:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!T&&this.invalidate()),this._lock=0,!this._ts&&!p)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(w=Xy(this,Je(a),Je(d)),w&&(h-=d-(d=w._start))),this._tTime=h,this._time=d,this._act=!!b,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,a=0),!a&&h&&c&&!s&&!R&&(fi(this,"onStart"),this._tTime!==h))return this;if(d>=a&&i>=0)for(f=this._first;f;){if(g=f._next,(f._act||d>=f._start)&&f._ts&&w!==f){if(f.parent!==this)return this.render(i,s,o);if(f.render(f._ts>0?(d-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(d-f._start)*f._ts,s,o),d!==this._time||!this._ts&&!p){w=0,g&&(h+=this._zTime=-Ne);break}}f=g}else{f=this._last;for(var x=i<0?i:d;f;){if(g=f._prev,(f._act||x<=f._end)&&f._ts&&w!==f){if(f.parent!==this)return this.render(i,s,o);if(f.render(f._ts>0?(x-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(x-f._start)*f._ts,s,o||wn&&wu(f)),d!==this._time||!this._ts&&!p){w=0,g&&(h+=this._zTime=x?-Ne:Ne);break}}f=g}}if(w&&!s&&(this.pause(),w.render(d>=a?0:-Ne)._zTime=d>=a?1:-1,this._ts))return this._start=v,Wl(this),this.render(i,s,o);this._onUpdate&&!s&&fi(this,"onUpdate",!0),(h===l&&this._tTime>=this.totalDuration()||!h&&a)&&(v===this._start||Math.abs(b)!==Math.abs(this._ts))&&(this._lock||((i||!c)&&(h===l&&this._ts>0||!h&&this._ts<0)&&Hr(this,1),!s&&!(i<0&&!a)&&(h||a||!l)&&(fi(this,h===l&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(h<l&&this.timeScale()>0)&&this._prom())))}return this},e.add=function(i,s){var o=this;if(lr(s)||(s=Mi(this,s,i)),!(i instanceof Sa)){if(Rn(i))return i.forEach(function(a){return o.add(a,s)}),this;if(dn(i))return this.addLabel(i,s);if(nn(i))i=on.delayedCall(0,i);else return this}return this!==i?Xi(this,i,s):this},e.getChildren=function(i,s,o,a){i===void 0&&(i=!0),s===void 0&&(s=!0),o===void 0&&(o=!0),a===void 0&&(a=-wi);for(var l=[],c=this._first;c;)c._start>=a&&(c instanceof on?s&&l.push(c):(o&&l.push(c),i&&l.push.apply(l,c.getChildren(!0,s,o)))),c=c._next;return l},e.getById=function(i){for(var s=this.getChildren(1,1,1),o=s.length;o--;)if(s[o].vars.id===i)return s[o]},e.remove=function(i){return dn(i)?this.removeLabel(i):nn(i)?this.killTweensOf(i):(i.parent===this&&Gl(this,i),i===this._recent&&(this._recent=this._last),_s(this))},e.totalTime=function(i,s){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=Je(ii.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),r.prototype.totalTime.call(this,i,s),this._forcing=0,this):this._tTime},e.addLabel=function(i,s){return this.labels[i]=Mi(this,s),this},e.removeLabel=function(i){return delete this.labels[i],this},e.addPause=function(i,s,o){var a=on.delayedCall(0,s||Ma,o);return a.data="isPause",this._hasPause=1,Xi(this,a,Mi(this,i))},e.removePause=function(i){var s=this._first;for(i=Mi(this,i);s;)s._start===i&&s.data==="isPause"&&Hr(s),s=s._next},e.killTweensOf=function(i,s,o){for(var a=this.getTweensOf(i,o),l=a.length;l--;)Br!==a[l]&&a[l].kill(i,s);return this},e.getTweensOf=function(i,s){for(var o=[],a=Si(i),l=this._first,c=lr(s),h;l;)l instanceof on?ky(l._targets,a)&&(c?(!Br||l._initted&&l._ts)&&l.globalTime(0)<=s&&l.globalTime(l.totalDuration())>s:!s||l.isActive())&&o.push(l):(h=l.getTweensOf(a,s)).length&&o.push.apply(o,h),l=l._next;return o},e.tweenTo=function(i,s){s=s||{};var o=this,a=Mi(o,i),l=s,c=l.startAt,h=l.onStart,u=l.onStartParams,d=l.immediateRender,f,g=on.to(o,pi({ease:s.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale())||Ne,onStart:function(){if(o.pause(),!f){var m=s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale());g._dur!==m&&oo(g,m,0,1).render(g._time,!0,!0),f=1}h&&h.apply(g,u||[])}},s));return d?g.render(0):g},e.tweenFromTo=function(i,s,o){return this.tweenTo(s,pi({startAt:{time:Mi(this,i)}},o))},e.recent=function(){return this._recent},e.nextLabel=function(i){return i===void 0&&(i=this._time),om(this,Mi(this,i))},e.previousLabel=function(i){return i===void 0&&(i=this._time),om(this,Mi(this,i),1)},e.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+Ne)},e.shiftChildren=function(i,s,o){o===void 0&&(o=0);var a=this._first,l=this.labels,c;for(i=Je(i);a;)a._start>=o&&(a._start+=i,a._end+=i),a=a._next;if(s)for(c in l)l[c]>=o&&(l[c]+=i);return _s(this)},e.invalidate=function(i){var s=this._first;for(this._lock=0;s;)s.invalidate(i),s=s._next;return r.prototype.invalidate.call(this,i)},e.clear=function(i){i===void 0&&(i=!0);for(var s=this._first,o;s;)o=s._next,this.remove(s),s=o;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),_s(this)},e.totalDuration=function(i){var s=0,o=this,a=o._last,l=wi,c,h,u;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-i:i));if(o._dirty){for(u=o.parent;a;)c=a._prev,a._dirty&&a.totalDuration(),h=a._start,h>l&&o._sort&&a._ts&&!o._lock?(o._lock=1,Xi(o,a,h-a._delay,1)._lock=0):l=h,h<0&&a._ts&&(s-=h,(!u&&!o._dp||u&&u.smoothChildTiming)&&(o._start+=Je(h/o._ts),o._time-=h,o._tTime-=h),o.shiftChildren(-h,!1,-1/0),l=0),a._end>s&&a._ts&&(s=a._end),a=c;oo(o,o===Ke&&o._time>s?o._time:s,1,1),o._dirty=0}return o._tDur},t.updateRoot=function(i){if(Ke._ts&&(gm(Ke,Fl(i,Ke)),mm=ii.frame),ii.frame>=nm){nm+=si.autoSleep||120;var s=Ke._first;if((!s||!s._ts)&&si.autoSleep&&ii._listeners.length<2){for(;s&&!s._ts;)s=s._next;s||ii.sleep()}}},t})(Sa);pi(Cn.prototype,{_lock:0,_hasPause:0,_forcing:0});var lx=function(t,e,n,i,s,o,a){var l=new Xn(this._pt,t,e,0,1,Pu,null,s),c=0,h=0,u,d,f,g,_,m,p,w;for(l.b=n,l.e=i,n+="",i+="",(p=~i.indexOf("random("))&&(i=lo(i)),o&&(w=[n,i],o(w,t,e),n=w[0],i=w[1]),d=n.match(Qh)||[];u=Qh.exec(i);)g=u[0],_=i.substring(c,u.index),f?f=(f+1)%5:_.substr(-5)==="rgba("&&(f=1),g!==d[h++]&&(m=parseFloat(d[h-1])||0,l._pt={_next:l._pt,p:_||h===1?_:",",s:m,c:g.charAt(1)==="="?bs(m,g)-m:parseFloat(g)-m,m:f&&f<4?Math.round:0},c=Qh.lastIndex);return l.c=c<i.length?i.substring(c,i.length):"",l.fp=a,(_u.test(i)||p)&&(l.e=0),this._pt=l,l},Eu=function(t,e,n,i,s,o,a,l,c,h){nn(i)&&(i=i(s||0,t,o));var u=t[e],d=n!=="get"?n:nn(u)?c?t[e.indexOf("set")||!nn(t["get"+e.substr(3)])?e:"get"+e.substr(3)](c):t[e]():u,f=nn(u)?c?dx:Om:Ru,g;if(dn(i)&&(~i.indexOf("random(")&&(i=lo(i)),i.charAt(1)==="="&&(g=bs(d,i)+(Sn(d)||0),(g||g===0)&&(i=g))),!h||d!==i||du)return!isNaN(d*i)&&i!==""?(g=new Xn(this._pt,t,e,+d||0,i-(d||0),typeof u=="boolean"?mx:Fm,0,f),c&&(g.fp=c),a&&g.modifier(a,this,t),this._pt=g):(!u&&!(e in t)&&Hl(e,i),lx.call(this,t,e,d,i,f,l||si.stringFilter,c))},cx=function(t,e,n,i,s){if(nn(t)&&(t=xa(t,s,e,n,i)),!Yi(t)||t.style&&t.nodeType||Rn(t)||um(t))return dn(t)?xa(t,s,e,n,i):t;var o={},a;for(a in t)o[a]=xa(t[a],s,e,n,i);return o},Au=function(t,e,n,i,s,o){var a,l,c,h;if(ni[t]&&(a=new ni[t]).init(s,a.rawVars?e[t]:cx(e[t],i,s,o,n),n,i,o)!==!1&&(n._pt=l=new Xn(n._pt,s,t,0,1,a.render,a,0,a.priority),n!==io))for(c=n._ptLookup[n._targets.indexOf(s)],h=a._props.length;h--;)c[a._props[h]]=l;return a},Br,du,Cu=function r(t,e,n){var i=t.vars,s=i.ease,o=i.startAt,a=i.immediateRender,l=i.lazy,c=i.onUpdate,h=i.runBackwards,u=i.yoyoEase,d=i.keyframes,f=i.autoRevert,g=t._dur,_=t._startAt,m=t._targets,p=t.parent,w=p&&p.data==="nested"?p.vars.targets:m,b=t._overwrite==="auto"&&!pu,v=t.timeline,R=i.easeReverse||u,E,T,D,M,x,I,U,W,X,J,H,K,$;if(v&&(!d||!s)&&(s="none"),t._ease=ys(s,va.ease),t._rEase=R&&(ys(R)||t._ease),t._from=!v&&!!i.runBackwards,t._from&&(t.ratio=1),!v||d&&!i.stagger){if(W=m[0]?Vr(m[0]).harness:0,K=W&&i[W.prop],E=Ol(i,xu),_&&(_._zTime<0&&_.progress(1),e<0&&h&&a&&!f?_.render(-1,!0):_.revert(h&&g?Il:Oy),_._lazy=0),o){if(Hr(t._startAt=on.set(m,pi({data:"isStart",overwrite:!1,parent:p,immediateRender:!0,lazy:!_&&ri(l),startAt:null,delay:0,onUpdate:c&&function(){return fi(t,"onUpdate")},stagger:0},o))),t._startAt._dp=0,t._startAt._sat=t,e<0&&(wn||!a&&!f)&&t._startAt.revert(Il),a&&g&&e<=0&&n<=0){e&&(t._zTime=e);return}}else if(h&&g&&!_){if(e&&(a=!1),D=pi({overwrite:!1,data:"isFromStart",lazy:a&&!_&&ri(l),immediateRender:a,stagger:0,parent:p},E),K&&(D[W.prop]=K),Hr(t._startAt=on.set(m,D)),t._startAt._dp=0,t._startAt._sat=t,e<0&&(wn?t._startAt.revert(Il):t._startAt.render(-1,!0)),t._zTime=e,!a)r(t._startAt,Ne,Ne);else if(!e)return}for(t._pt=t._ptCache=0,l=g&&ri(l)||l&&!g,T=0;T<m.length;T++){if(x=m[T],U=x._gsap||bu(m)[T]._gsap,t._ptLookup[T]=J={},lu[U.id]&&zr.length&&Ul(),H=w===m?T:w.indexOf(x),W&&(X=new W).init(x,K||E,t,H,w)!==!1&&(t._pt=M=new Xn(t._pt,x,X.name,0,1,X.render,X,0,X.priority),X._props.forEach(function(tt){J[tt]=M}),X.priority&&(I=1)),!W||K)for(D in E)ni[D]&&(X=Au(D,E,t,H,x,w))?X.priority&&(I=1):J[D]=M=Eu.call(t,x,D,"get",E[D],H,w,0,i.stringFilter);t._op&&t._op[T]&&t.kill(x,t._op[T]),b&&t._pt&&(Br=t,Ke.killTweensOf(x,J,t.globalTime(e)),$=!t.parent,Br=0),t._pt&&l&&(lu[U.id]=1)}I&&Du(t),t._onInit&&t._onInit(t)}t._onUpdate=c,t._initted=(!t._op||t._pt)&&!$,d&&e<=0&&v.render(wi,!0,!0)},hx=function(t,e,n,i,s,o,a,l){var c=(t._pt&&t._ptCache||(t._ptCache={}))[e],h,u,d,f;if(!c)for(c=t._ptCache[e]=[],d=t._ptLookup,f=t._targets.length;f--;){if(h=d[f][e],h&&h.d&&h.d._pt)for(h=h.d._pt;h&&h.p!==e&&h.fp!==e;)h=h._next;if(!h)return du=1,t.vars[e]="+=0",Cu(t,a),du=0,l?ba(e+" not eligible for reset. Try splitting into individual properties"):1;c.push(h)}for(f=c.length;f--;)u=c[f],h=u._pt||u,h.s=(i||i===0)&&!s?i:h.s+(i||0)+o*h.c,h.c=n-h.s,u.e&&(u.e=rn(n)+Sn(u.e)),u.b&&(u.b=h.s+Sn(u.b))},ux=function(t,e){var n=t[0]?Vr(t[0]).harness:0,i=n&&n.aliases,s,o,a,l;if(!i)return e;s=ro({},e);for(o in i)if(o in s)for(l=i[o].split(","),a=l.length;a--;)s[l[a]]=s[o];return s},fx=function(t,e,n,i){var s=e.ease||i||"power1.inOut",o,a;if(Rn(e))a=n[t]||(n[t]=[]),e.forEach(function(l,c){return a.push({t:c/(e.length-1)*100,v:l,e:s})});else for(o in e)a=n[o]||(n[o]=[]),o==="ease"||a.push({t:parseFloat(t),v:e[o],e:s})},xa=function(t,e,n,i,s){return nn(t)?t.call(e,n,i,s):dn(t)&&~t.indexOf("random(")?lo(t):t},Bl=vu+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",Um={};Wn(Bl+",id,stagger,delay,duration,paused,scrollTrigger",function(r){return Um[r]=1});Bl=Bl.split(",");var on=(function(r){cm(t,r);function t(n,i,s,o){var a;typeof i=="number"&&(s.duration=i,i=s,s=null),a=r.call(this,o?i:_a(i))||this;var l=a.vars,c=l.duration,h=l.delay,u=l.immediateRender,d=l.stagger,f=l.overwrite,g=l.keyframes,_=l.defaults,m=l.scrollTrigger,p=i.parent||Ke,w=(Rn(n)||um(n)?lr(n[0]):"length"in i)?[n]:Si(n),b,v,R,E,T,D,M,x;if(a._targets=w.length?bu(w):ba("GSAP target "+n+" not found. https://gsap.com",!si.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=f,g||d||Pl(c)||Pl(h)){i=a.vars;var I=i.easeReverse||i.yoyoEase;if(b=a.timeline=new Cn({data:"nested",defaults:_||{},targets:p&&p.data==="nested"?p.vars.targets:w}),b.kill(),b.parent=b._dp=or(a),b._start=0,d||Pl(c)||Pl(h)){if(E=w.length,M=d&&Tm(d),Yi(d))for(T in d)~Bl.indexOf(T)&&(x||(x={}),x[T]=d[T]);for(v=0;v<E;v++)R=Ol(i,Um),R.stagger=0,I&&(R.easeReverse=I),x&&ro(R,x),D=w[v],R.duration=+xa(c,or(a),v,D,w),R.delay=(+xa(h,or(a),v,D,w)||0)-a._delay,!d&&E===1&&R.delay&&(a._delay=h=R.delay,a._start+=h,R.delay=0),b.to(D,R,M?M(v,D,w):0),b._ease=Ae.none;b.duration()?c=h=0:a.timeline=0}else if(g){_a(pi(b.vars.defaults,{ease:"none"})),b._ease=ys(g.ease||i.ease||"none");var U=0,W,X,J;if(Rn(g))g.forEach(function(H){return b.to(w,H,">")}),b.duration();else{R={};for(T in g)T==="ease"||T==="easeEach"||fx(T,g[T],R,g.easeEach);for(T in R)for(W=R[T].sort(function(H,K){return H.t-K.t}),U=0,v=0;v<W.length;v++)X=W[v],J={ease:X.e,duration:(X.t-(v?W[v-1].t:0))/100*c},J[T]=X.v,b.to(w,J,U),U+=J.duration;b.duration()<c&&b.to({},{duration:c-b.duration()})}}c||a.duration(c=b.duration())}else a.timeline=0;return f===!0&&!pu&&(Br=or(a),Ke.killTweensOf(w),Br=0),Xi(p,or(a),s),i.reversed&&a.reverse(),i.paused&&a.paused(!0),(u||!c&&!g&&a._start===Je(p._time)&&ri(u)&&Hy(or(a))&&p.data!=="nested")&&(a._tTime=-Ne,a.render(Math.max(0,-h)||0)),m&&bm(or(a),m),a}var e=t.prototype;return e.render=function(i,s,o){var a=this._time,l=this._tDur,c=this._dur,h=i<0,u=i>l-Ne&&!h?l:i<Ne?0:i,d,f,g,_,m,p,w,b;if(!c)Wy(this,i,s,o);else if(u!==this._tTime||!i||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==h||this._lazy){if(d=u,b=this.timeline,this._repeat){if(_=c+this._rDelay,this._repeat<-1&&h)return this.totalTime(_*100+i,s,o);if(d=Je(u%_),u===l?(g=this._repeat,d=c):(m=Je(u/_),g=~~m,g&&g===m?(d=c,g--):d>c&&(d=c)),p=this._yoyo&&g&1,p&&(d=c-d),m=so(this._tTime,_),d===a&&!o&&this._initted&&g===m)return this._tTime=u,this;g!==m&&this.vars.repeatRefresh&&!p&&!this._lock&&d!==_&&this._initted&&(this._lock=o=1,this.render(Je(_*g),!0).invalidate()._lock=0)}if(!this._initted){if(Mm(this,h?i:d,o,s,u))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&g!==m))return this;if(c!==this._dur)return this.render(i,s,o)}if(this._rEase){var v=d<a;if(v!==this._inv){var R=v?a:c-a;this._inv=v,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=a,this._invRecip=R?(v?-1:1)/R:0,this._invScale=v?-this.ratio:1-this.ratio,this._invEase=v?this._rEase:this._ease}this.ratio=w=this._invRatio+this._invScale*this._invEase((d-this._invTime)*this._invRecip)}else this.ratio=w=this._ease(d/c);if(this._from&&(this.ratio=w=1-w),this._tTime=u,this._time=d,!this._act&&this._ts&&(this._act=1,this._lazy=0),!a&&u&&!s&&!m&&(fi(this,"onStart"),this._tTime!==u))return this;for(f=this._pt;f;)f.r(w,f.d),f=f._next;b&&b.render(i<0?i:b._dur*b._ease(d/this._dur),s,o)||this._startAt&&(this._zTime=i),this._onUpdate&&!s&&(h&&cu(this,i,s,o),fi(this,"onUpdate")),this._repeat&&g!==m&&this.vars.onRepeat&&!s&&this.parent&&fi(this,"onRepeat"),(u===this._tDur||!u)&&this._tTime===u&&(h&&!this._onUpdate&&cu(this,i,!0,!0),(i||!c)&&(u===this._tDur&&this._ts>0||!u&&this._ts<0)&&Hr(this,1),!s&&!(h&&!a)&&(u||a||p)&&(fi(this,u===l?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom()))}return this},e.targets=function(){return this._targets},e.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),r.prototype.invalidate.call(this,i)},e.resetTo=function(i,s,o,a,l){wa||ii.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),h;return this._initted||Cu(this,c),h=this._ease(c/this._dur),hx(this,i,s,o,a,h,c,l)?this.resetTo(i,s,o,a,1):(Xl(this,0),this.parent||xm(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},e.kill=function(i,s){if(s===void 0&&(s="all"),!i&&(!s||s==="all"))return this._lazy=this._pt=0,this.parent?ma(this):this.scrollTrigger&&this.scrollTrigger.kill(!!wn),this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(i,s,Br&&Br.vars.overwrite!==!0)._first||ma(this),this.parent&&o!==this.timeline.totalDuration()&&oo(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,l=i?Si(i):a,c=this._ptLookup,h=this._pt,u,d,f,g,_,m,p;if((!s||s==="all")&&zy(a,l))return s==="all"&&(this._pt=0),ma(this);for(u=this._op=this._op||[],s!=="all"&&(dn(s)&&(_={},Wn(s,function(w){return _[w]=1}),s=_),s=ux(a,s)),p=a.length;p--;)if(~l.indexOf(a[p])){d=c[p],s==="all"?(u[p]=s,g=d,f={}):(f=u[p]=u[p]||{},g=s);for(_ in g)m=d&&d[_],m&&((!("kill"in m.d)||m.d.kill(_)===!0)&&Gl(this,m,"_pt"),delete d[_]),f!=="all"&&(f[_]=1)}return this._initted&&!this._pt&&h&&ma(this),this},t.to=function(i,s){return new t(i,s,arguments[2])},t.from=function(i,s){return ya(1,arguments)},t.delayedCall=function(i,s,o,a){return new t(s,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:s,onReverseComplete:s,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},t.fromTo=function(i,s,o){return ya(2,arguments)},t.set=function(i,s){return s.duration=0,s.repeatDelay||(s.repeat=0),new t(i,s)},t.killTweensOf=function(i,s,o){return Ke.killTweensOf(i,s,o)},t})(Sa);pi(on.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});Wn("staggerTo,staggerFrom,staggerFromTo",function(r){on[r]=function(){var t=new Cn,e=hu.call(arguments,0);return e.splice(r==="staggerFromTo"?5:4,0,0),t[r].apply(t,e)}});var Ru=function(t,e,n){return t[e]=n},Om=function(t,e,n){return t[e](n)},dx=function(t,e,n,i){return t[e](i.fp,n)},px=function(t,e,n){return t.setAttribute(e,n)},Yl=function(t,e){return nn(t[e])?Om:Vl(t[e])&&t.setAttribute?px:Ru},Fm=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e6)/1e6,e)},mx=function(t,e){return e.set(e.t,e.p,!!(e.s+e.c*t),e)},Pu=function(t,e){var n=e._pt,i="";if(!t&&e.b)i=e.b;else if(t===1&&e.e)i=e.e;else{for(;n;)i=n.p+(n.m?n.m(n.s+n.c*t):Math.round((n.s+n.c*t)*1e4)/1e4)+i,n=n._next;i+=e.c}e.set(e.t,e.p,i,e)},Iu=function(t,e){for(var n=e._pt;n;)n.r(t,n.d),n=n._next},gx=function(t,e,n,i){for(var s=this._pt,o;s;)o=s._next,s.p===i&&s.modifier(t,e,n),s=o},_x=function(t){for(var e=this._pt,n,i;e;)i=e._next,e.p===t&&!e.op||e.op===t?Gl(this,e,"_pt"):e.dep||(n=1),e=i;return!n},yx=function(t,e,n,i){i.mSet(t,e,i.m.call(i.tween,n,i.mt),i)},Du=function(t){for(var e=t._pt,n,i,s,o;e;){for(n=e._next,i=s;i&&i.pr>e.pr;)i=i._next;(e._prev=i?i._prev:o)?e._prev._next=e:s=e,(e._next=i)?i._prev=e:o=e,e=n}t._pt=s},Xn=(function(){function r(e,n,i,s,o,a,l,c,h){this.t=n,this.s=s,this.c=o,this.p=i,this.r=a||Fm,this.d=l||this,this.set=c||Ru,this.pr=h||0,this._next=e,e&&(e._prev=this)}var t=r.prototype;return t.modifier=function(n,i,s){this.mSet=this.mSet||this.set,this.set=yx,this.m=n,this.mt=s,this.tween=i},r})();Wn(vu+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(r){return xu[r]=1});di.TweenMax=di.TweenLite=on;di.TimelineLite=di.TimelineMax=Cn;Ke=new Cn({sortChildren:!1,defaults:va,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});si.stringFilter=Su;var xs=[],Ll={},xx=[],lm=0,vx=0,ru=function(t){return(Ll[t]||xx).map(function(e){return e()})},Ta=function(){var t=Date.now(),e=[];t-lm>2&&(ru("matchMediaInit"),xs.forEach(function(n){var i=n.queries,s=n.conditions,o,a,l,c;for(a in i)o=Wi.matchMedia(i[a]).matches,o&&(l=1),o!==s[a]&&(s[a]=o,c=1);c&&(n.revert(),l&&e.push(n))}),ru("matchMediaRevert"),e.forEach(function(n){return n.onMatch(n,function(i){return n.add(null,i)})}),lm=t,ru("matchMedia"))},km=(function(){function r(e,n){this.selector=n&&uu(n),this.data=[],this._r=[],this.isReverted=!1,this.id=vx++,e&&this.add(e)}var t=r.prototype;return t.add=function(n,i,s){nn(n)&&(s=i,i=n,n=nn);var o=this,a=function(){var c=Ye,h=o.selector,u;return c&&c!==o&&c.data.push(o),s&&(o.selector=uu(s)),Ye=o,u=i.apply(o,arguments),nn(u)&&o._r.push(u),Ye=c,o.selector=h,o.isReverted=!1,u};return o.last=a,n===nn?a(o,function(l){return o.add(null,l)}):n?o[n]=a:a},t.ignore=function(n){var i=Ye;Ye=null,n(this),Ye=i},t.getTweens=function(){var n=[];return this.data.forEach(function(i){return i instanceof r?n.push.apply(n,i.getTweens()):i instanceof on&&!(i.parent&&i.parent.data==="nested")&&n.push(i)}),n},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(n,i){var s=this;if(n?(function(){for(var a=s.getTweens(),l=s.data.length,c;l--;)c=s.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(h){return a.splice(a.indexOf(h),1)}));for(a.map(function(h){return{g:h._dur||h._delay||h._sat&&!h._sat.vars.immediateRender?h.globalTime(0):-1/0,t:h}}).sort(function(h,u){return u.g-h.g||-1/0}).forEach(function(h){return h.t.revert(n)}),l=s.data.length;l--;)c=s.data[l],c instanceof Cn?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof on)&&c.revert&&c.revert(n);s._r.forEach(function(h){return h(n,s)}),s.isReverted=!0})():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),i){for(var o=xs.length;o--;)xs[o].id===this.id&&xs.splice(o,1);this._mqs&&this._mqs.forEach(function(a){return a.removeListener?a.removeListener(Ta):a.removeEventListener("change",Ta)}),this._mqs=null}},t.revert=function(n){this.kill(n||{})},r})(),bx=(function(){function r(e){this.contexts=[],this.scope=e,Ye&&Ye.data.push(this)}var t=r.prototype;return t.add=function(n,i,s){Yi(n)||(n={matches:n});var o=new km(0,s||this.scope),a=o.conditions={},l,c,h;Ye&&!o.selector&&(o.selector=Ye.selector),this.contexts.push(o),i=o.add("onMatch",i),o.queries=n;for(c in n)c==="all"?h=1:(l=Wi.matchMedia(n[c]),l&&(xs.indexOf(o)<0&&xs.push(o),(a[c]=l.matches)&&(h=1),l.addListener?l.addListener(Ta):l.addEventListener("change",Ta),(o._mqs||(o._mqs=[])).push(l)));return h&&i(o,function(u){return o.add(null,u)}),this},t.revert=function(n){this.kill(n||{})},t.kill=function(n){this.contexts.forEach(function(i){return i.kill(n,!0)})},r})(),zl={registerPlugin:function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];e.forEach(function(i){return Im(i)})},timeline:function(t){return new Cn(t)},getTweensOf:function(t,e){return Ke.getTweensOf(t,e)},getProperty:function(t,e,n,i){dn(t)&&(t=Si(t)[0]);var s=Vr(t||{}).get,o=n?ym:_m;return n==="native"&&(n=""),t&&(e?o((ni[e]&&ni[e].get||s)(t,e,n,i)):function(a,l,c){return o((ni[a]&&ni[a].get||s)(t,a,l,c))})},quickSetter:function(t,e,n){if(t=Si(t),t.length>1){var i=t.map(function(h){return Pn.quickSetter(h,e,n)}),s=i.length;return function(h){for(var u=s;u--;)i[u](h)}}t=t[0]||{};var o=ni[e],a=Vr(t),l=a.harness&&(a.harness.aliases||{})[e]||e,c=o?function(h){var u=new o;io._pt=0,u.init(t,n?h+n:h,io,0,[t]),u.render(1,u),io._pt&&Iu(1,io)}:a.set(t,l);return o?c:function(h){return c(t,l,n?h+n:h,a,1)}},quickTo:function(t,e,n){var i,s=Pn.to(t,pi((i={},i[e]="+=0.1",i.paused=!0,i.stagger=0,i),n||{})),o=function(l,c,h){return s.resetTo(e,l,c,h)};return o.tween=s,o},isTweening:function(t){return Ke.getTweensOf(t,!0).length>0},defaults:function(t){return t&&t.ease&&(t.ease=ys(t.ease,va.ease)),im(va,t||{})},config:function(t){return im(si,t||{})},registerEffect:function(t){var e=t.name,n=t.effect,i=t.plugins,s=t.defaults,o=t.extendTimeline;(i||"").split(",").forEach(function(a){return a&&!ni[a]&&!di[a]&&ba(e+" effect requires "+a+" plugin.")}),tu[e]=function(a,l,c){return n(Si(a),pi(l||{},s),c)},o&&(Cn.prototype[e]=function(a,l,c){return this.add(tu[e](a,Yi(l)?l:(c=l)&&{},this),c)})},registerEase:function(t,e){Ae[t]=ys(e)},parseEase:function(t,e){return arguments.length?ys(t,e):Ae},getById:function(t){return Ke.getById(t)},exportRoot:function(t,e){t===void 0&&(t={});var n=new Cn(t),i,s;for(n.smoothChildTiming=ri(t.smoothChildTiming),Ke.remove(n),n._dp=0,n._time=n._tTime=Ke._time,i=Ke._first;i;)s=i._next,(e||!(!i._dur&&i instanceof on&&i.vars.onComplete===i._targets[0]))&&Xi(n,i,i._start-i._delay),i=s;return Xi(Ke,n,0),n},context:function(t,e){return t?new km(t,e):Ye},matchMedia:function(t){return new bx(t)},matchMediaRefresh:function(){return xs.forEach(function(t){var e=t.conditions,n,i;for(i in e)e[i]&&(e[i]=!1,n=1);n&&t.revert()})||Ta()},addEventListener:function(t,e){var n=Ll[t]||(Ll[t]=[]);~n.indexOf(e)||n.push(e)},removeEventListener:function(t,e){var n=Ll[t],i=n&&n.indexOf(e);i>=0&&n.splice(i,1)},utils:{wrap:jy,wrapYoyo:Qy,distribute:Tm,random:Am,snap:Em,normalize:Ky,getUnit:Sn,clamp:qy,splitColor:Dm,toArray:Si,selector:uu,mapRange:Rm,pipe:Zy,unitize:Jy,interpolate:tx,shuffle:Sm},install:dm,effects:tu,ticker:ii,updateRoot:Cn.updateRoot,plugins:ni,globalTimeline:Ke,core:{PropTween:Xn,globals:pm,Tween:on,Timeline:Cn,Animation:Sa,getCache:Vr,_removeLinkedListItem:Gl,reverting:function(){return wn},context:function(t){return t&&Ye&&(Ye.data.push(t),t._ctx=Ye),Ye},suppressOverwrites:function(t){return pu=t}}};Wn("to,from,fromTo,delayedCall,set,killTweensOf",function(r){return zl[r]=on[r]});ii.add(Cn.updateRoot);io=zl.to({},{duration:0});var Mx=function(t,e){for(var n=t._pt;n&&n.p!==e&&n.op!==e&&n.fp!==e;)n=n._next;return n},wx=function(t,e){var n=t._targets,i,s,o;for(i in e)for(s=n.length;s--;)o=t._ptLookup[s][i],o&&(o=o.d)&&(o._pt&&(o=Mx(o,i)),o&&o.modifier&&o.modifier(e[i],t,n[s],i))},su=function(t,e){return{name:t,headless:1,rawVars:1,init:function(i,s,o){o._onInit=function(a){var l,c;if(dn(s)&&(l={},Wn(s,function(h){return l[h]=1}),s=l),e){l={};for(c in s)l[c]=e(s[c]);s=l}wx(a,s)}}}},Pn=zl.registerPlugin({name:"attr",init:function(t,e,n,i,s){var o,a,l;this.tween=n;for(o in e)l=t.getAttribute(o)||"",a=this.add(t,"setAttribute",(l||0)+"",e[o],i,s,0,0,o),a.op=o,a.b=l,this._props.push(o)},render:function(t,e){for(var n=e._pt;n;)wn?n.set(n.t,n.p,n.b,n):n.r(t,n.d),n=n._next}},{name:"endArray",headless:1,init:function(t,e){for(var n=e.length;n--;)this.add(t,n,t[n]||0,e[n],0,0,0,0,0,1)}},su("roundProps",fu),su("modifiers"),su("snap",Em))||zl;on.version=Cn.version=Pn.version="3.15.1";fm=1;mu()&&ao();var Sx=Ae.Power0,Tx=Ae.Power1,Ex=Ae.Power2,Ax=Ae.Power3,Cx=Ae.Power4,Rx=Ae.Linear,Px=Ae.Quad,Ix=Ae.Cubic,Dx=Ae.Quart,Lx=Ae.Quint,Nx=Ae.Strong,Ux=Ae.Elastic,Ox=Ae.Back,Fx=Ae.SteppedEase,kx=Ae.Bounce,Bx=Ae.Sine,zx=Ae.Expo,Vx=Ae.Circ;var Bm,Wr,ho,ku,Es,Hx,zm,Bu,Gx=function(){return typeof window<"u"},hr={},Ts=180/Math.PI,uo=Math.PI/180,co=Math.atan2,Vm=1e8,zu=/([A-Z])/g,Wx=/(left|right|width|margin|padding|x)/i,Xx=/[\s,\(]\S/,qi={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},Nu=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},Yx=function(t,e){return e.set(e.t,e.p,t===1?e.e:Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},qx=function(t,e){return e.set(e.t,e.p,t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},$x=function(t,e){return e.set(e.t,e.p,t===1?e.e:t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},Zx=function(t,e){var n=e.s+e.c*t;e.set(e.t,e.p,~~(n+(n<0?-.5:.5))+e.u,e)},Zm=function(t,e){return e.set(e.t,e.p,t?e.e:e.b,e)},Jm=function(t,e){return e.set(e.t,e.p,t!==1?e.b:e.e,e)},Jx=function(t,e,n){return t.style[e]=n},Kx=function(t,e,n){return t.style.setProperty(e,n)},jx=function(t,e,n){return t._gsap[e]=n},Qx=function(t,e,n){return t._gsap.scaleX=t._gsap.scaleY=n},tv=function(t,e,n,i,s){var o=t._gsap;o.scaleX=o.scaleY=n,o.renderTransform(s,o)},ev=function(t,e,n,i,s){var o=t._gsap;o[e]=n,o.renderTransform(s,o)},je="transform",oi=je+"Origin",nv=function r(t,e){var n=this,i=this.target,s=i.style,o=i._gsap;if(t in hr&&s){if(this.tfm=this.tfm||{},t!=="transform")t=qi[t]||t,~t.indexOf(",")?t.split(",").forEach(function(a){return n.tfm[a]=cr(i,a)}):this.tfm[t]=o.x?o[t]:cr(i,t),t===oi&&(this.tfm.zOrigin=o.zOrigin);else return qi.transform.split(",").forEach(function(a){return r.call(n,a,e)});if(this.props.indexOf(je)>=0)return;o.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(oi,e,"")),t=je}(s||e)&&this.props.push(t,e,s[t])},Km=function(t){t.translate&&(t.removeProperty("translate"),t.removeProperty("scale"),t.removeProperty("rotate"))},iv=function(){var t=this.props,e=this.target,n=e.style,i=e._gsap,s,o;for(s=0;s<t.length;s+=3)t[s+1]?t[s+1]===2?e[t[s]](t[s+2]):e[t[s]]=t[s+2]:t[s+2]?n[t[s]]=t[s+2]:n.removeProperty(t[s].substr(0,2)==="--"?t[s]:t[s].replace(zu,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)i[o]=this.tfm[o];i.svg&&(i.renderTransform(),e.setAttribute("data-svg-origin",this.svgo||"")),s=Bu(),(!s||!s.isStart)&&!n[je]&&(Km(n),i.zOrigin&&n[oi]&&(n[oi]+=" "+i.zOrigin+"px",i.zOrigin=0,i.renderTransform()),i.uncache=1)}},jm=function(t,e){var n={target:t,props:[],revert:iv,save:nv};return t._gsap||Pn.core.getCache(t),e&&t.style&&t.nodeType&&e.split(",").forEach(function(i){return n.save(i)}),n},Qm,Uu=function(t,e){var n=Wr.createElementNS?Wr.createElementNS((e||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),t):Wr.createElement(t);return n&&n.style?n:Wr.createElement(t)},mi=function r(t,e,n){var i=getComputedStyle(t);return i[e]||i.getPropertyValue(e.replace(zu,"-$1").toLowerCase())||i.getPropertyValue(e)||!n&&r(t,fo(e)||e,1)||""},Hm="O,Moz,ms,Ms,Webkit".split(","),fo=function(t,e,n){var i=e||Es,s=i.style,o=5;if(t in s&&!n)return t;for(t=t.charAt(0).toUpperCase()+t.substr(1);o--&&!(Hm[o]+t in s););return o<0?null:(o===3?"ms":o>=0?Hm[o]:"")+t},Ou=function(){Gx()&&window.document&&(Bm=window,Wr=Bm.document,ho=Wr.documentElement,Es=Uu("div")||{style:{}},Hx=Uu("div"),je=fo(je),oi=je+"Origin",Es.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",Qm=!!fo("perspective"),Bu=Pn.core.reverting,ku=1)},Gm=function(t){var e=t.ownerSVGElement,n=Uu("svg",e&&e.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),i=t.cloneNode(!0),s;i.style.display="block",n.appendChild(i),ho.appendChild(n);try{s=i.getBBox()}catch{}return n.removeChild(i),ho.removeChild(n),s},Wm=function(t,e){for(var n=e.length;n--;)if(t.hasAttribute(e[n]))return t.getAttribute(e[n])},tg=function(t){var e,n;try{e=t.getBBox()}catch{e=Gm(t),n=1}return e&&(e.width||e.height)||n||(e=Gm(t)),e&&!e.width&&!e.x&&!e.y?{x:+Wm(t,["x","cx","x1"])||0,y:+Wm(t,["y","cy","y1"])||0,width:0,height:0}:e},eg=function(t){return!!(t.getCTM&&(!t.parentNode||t.ownerSVGElement)&&tg(t))},Yr=function(t,e){if(e){var n=t.style,i;e in hr&&e!==oi&&(e=je),n.removeProperty?(i=e.substr(0,2),(i==="ms"||e.substr(0,6)==="webkit")&&(e="-"+e),n.removeProperty(i==="--"?e:e.replace(zu,"-$1").toLowerCase())):n.removeAttribute(e)}},Xr=function(t,e,n,i,s,o){var a=new Xn(t._pt,e,n,0,1,o?Jm:Zm);return t._pt=a,a.b=i,a.e=s,t._props.push(n),a},Xm={deg:1,rad:1,turn:1},rv={grid:1,flex:1},qr=function r(t,e,n,i){var s=parseFloat(n)||0,o=(n+"").trim().substr((s+"").length)||"px",a=Es.style,l=Wx.test(e),c=t.tagName.toLowerCase()==="svg",h=(c?"client":"offset")+(l?"Width":"Height"),u=100,d=i==="px",f=i==="%",g,_,m,p;if(i===o||!s||Xm[i]||Xm[o])return s;if(o!=="px"&&!d&&(s=r(t,e,n,"px")),p=t.getCTM&&eg(t),(f||o==="%")&&(hr[e]||~e.indexOf("adius")))return g=p?t.getBBox()[l?"width":"height"]:t[h],rn(f?s/g*u:s/100*g);if(a[l?"width":"height"]=u+(d?o:i),_=i!=="rem"&&~e.indexOf("adius")||i==="em"&&t.appendChild&&!c?t:t.parentNode,p&&(_=(t.ownerSVGElement||{}).parentNode),(!_||_===Wr||!_.appendChild)&&(_=Wr.body),m=_._gsap,m&&f&&m.width&&l&&m.time===ii.time&&!m.uncache)return rn(s/m.width*u);if(f&&(e==="height"||e==="width")){var w=t.style[e];t.style[e]=u+i,g=t[h],w?t.style[e]=w:Yr(t,e)}else(f||o==="%")&&!rv[mi(_,"display")]&&(a.position=mi(t,"position")),_===t&&(a.position="static"),_.appendChild(Es),g=Es[h],_.removeChild(Es),a.position="absolute";return l&&f&&(m=Vr(_),m.time=ii.time,m.width=_[h]),rn(d?g*s/u:g&&s?u/g*s:0)},cr=function(t,e,n,i){var s;return ku||Ou(),e in qi&&e!=="transform"&&(e=qi[e],~e.indexOf(",")&&(e=e.split(",")[0])),hr[e]&&e!=="transform"?(s=Ra(t,i),s=e!=="transformOrigin"?s[e]:s.svg?s.origin:$l(mi(t,oi))+" "+s.zOrigin+"px"):(s=t.style[e],(!s||s==="auto"||i||~(s+"").indexOf("calc("))&&(s=ql[e]&&ql[e](t,e,n)||mi(t,e)||Mu(t,e)||(e==="opacity"?1:0))),n&&!~(s+"").trim().indexOf(" ")?qr(t,e,s,n)+n:s},sv=function(t,e,n,i){if(!n||n==="none"){var s=fo(e,t,1),o=s&&mi(t,s,1);o&&o!==n?(e=s,n=o):e==="borderColor"&&(n=mi(t,"borderTopColor"))}var a=new Xn(this._pt,t.style,e,0,1,Pu),l=0,c=0,h,u,d,f,g,_,m,p,w,b,v,R;if(a.b=n,a.e=i,n+="",i+="",i.substring(0,6)==="var(--"&&(i=mi(t,i.substring(4,i.indexOf(")")))),i==="auto"&&(_=t.style[e],t.style[e]=i,i=mi(t,e)||i,_?t.style[e]=_:Yr(t,e)),h=[n,i],Su(h),n=h[0],i=h[1],d=n.match(vs)||[],R=i.match(vs)||[],R.length){for(;u=vs.exec(i);)m=u[0],w=i.substring(l,u.index),g?g=(g+1)%5:(w.substr(-5)==="rgba("||w.substr(-5)==="hsla(")&&(g=1),m!==(_=d[c++]||"")&&(f=parseFloat(_)||0,v=_.substr((f+"").length),m.charAt(1)==="="&&(m=bs(f,m)+v),p=parseFloat(m),b=m.substr((p+"").length),l=vs.lastIndex-b.length,b||(b=b||si.units[e]||v,l===i.length&&(i+=b,a.e+=b)),v!==b&&(f=qr(t,e,_,b)||0),a._pt={_next:a._pt,p:w||c===1?w:",",s:f,c:p-f,m:g&&g<4||e==="zIndex"?Math.round:0});a.c=l<i.length?i.substring(l,i.length):""}else a.r=e==="display"&&i==="none"?Jm:Zm;return _u.test(i)&&(a.e=0),this._pt=a,a},Ym={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},ov=function(t){var e=t.split(" "),n=e[0],i=e[1]||"50%";return(n==="top"||n==="bottom"||i==="left"||i==="right")&&(t=n,n=i,i=t),e[0]=Ym[n]||n,e[1]=Ym[i]||i,e.join(" ")},av=function(t,e){if(e.tween&&e.tween._time===e.tween._dur){var n=e.t,i=n.style,s=e.u,o=n._gsap,a,l,c;if(s==="all"||s===!0)i.cssText="",l=1;else for(s=s.split(","),c=s.length;--c>-1;)a=s[c],hr[a]&&(l=1,a=a==="transformOrigin"?oi:je),Yr(n,a);l&&(Yr(n,je),o&&(o.svg&&n.removeAttribute("transform"),i.scale=i.rotate=i.translate="none",Ra(n,1),o.uncache=1,Km(i)))}},ql={clearProps:function(t,e,n,i,s){if(s.data!=="isFromStart"){var o=t._pt=new Xn(t._pt,e,n,0,0,av);return o.u=i,o.pr=-10,o.tween=s,t._props.push(n),1}}},Ca=[1,0,0,1,0,0],ng={},ig=function(t){return t==="matrix(1, 0, 0, 1, 0, 0)"||t==="none"||!t},qm=function(t){var e=mi(t,je);return ig(e)?Ca:e.substr(7).match(gu).map(rn)},Vu=function(t,e){var n=t._gsap||Vr(t),i=t.style,s=qm(t),o,a,l,c;return n.svg&&t.getAttribute("transform")?(l=t.transform.baseVal.consolidate().matrix,s=[l.a,l.b,l.c,l.d,l.e,l.f],s.join(",")==="1,0,0,1,0,0"?Ca:s):(s===Ca&&!t.offsetParent&&t!==ho&&!n.svg&&(l=i.display,i.display="block",o=t.parentNode,(!o||!t.offsetParent&&!t.getBoundingClientRect().width)&&(c=1,a=t.nextElementSibling,ho.appendChild(t)),s=qm(t),l?i.display=l:Yr(t,"display"),c&&(a?o.insertBefore(t,a):o?o.appendChild(t):ho.removeChild(t))),e&&s.length>6?[s[0],s[1],s[4],s[5],s[12],s[13]]:s)},Fu=function(t,e,n,i,s,o){var a=t._gsap,l=s||Vu(t,!0),c=a.xOrigin||0,h=a.yOrigin||0,u=a.xOffset||0,d=a.yOffset||0,f=l[0],g=l[1],_=l[2],m=l[3],p=l[4],w=l[5],b=e.split(" "),v=parseFloat(b[0])||0,R=parseFloat(b[1])||0,E,T,D,M;n?l!==Ca&&(T=f*m-g*_)&&(D=v*(m/T)+R*(-_/T)+(_*w-m*p)/T,M=v*(-g/T)+R*(f/T)-(f*w-g*p)/T,v=D,R=M):(E=tg(t),v=E.x+(~b[0].indexOf("%")?v/100*E.width:v),R=E.y+(~(b[1]||b[0]).indexOf("%")?R/100*E.height:R)),i||i!==!1&&a.smooth?(p=v-c,w=R-h,a.xOffset=u+(p*f+w*_)-p,a.yOffset=d+(p*g+w*m)-w):a.xOffset=a.yOffset=0,a.xOrigin=v,a.yOrigin=R,a.smooth=!!i,a.origin=e,a.originIsAbsolute=!!n,t.style[oi]="0px 0px",o&&(Xr(o,a,"xOrigin",c,v),Xr(o,a,"yOrigin",h,R),Xr(o,a,"xOffset",u,a.xOffset),Xr(o,a,"yOffset",d,a.yOffset)),t.setAttribute("data-svg-origin",v+" "+R)},Ra=function(t,e){var n=t._gsap||new Tu(t);if("x"in n&&!e&&!n.uncache)return n;var i=t.style,s=n.scaleX<0,o="px",a="deg",l=getComputedStyle(t),c=mi(t,oi)||"0",h,u,d,f,g,_,m,p,w,b,v,R,E,T,D,M,x,I,U,W,X,J,H,K,$,tt,L,bt,kt,Kt,j,at;return h=u=d=_=m=p=w=b=v=0,f=g=1,n.svg=!!(t.getCTM&&eg(t)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(i[je]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[je]!=="none"?l[je]:"")),i.scale=i.rotate=i.translate="none"),T=Vu(t,n.svg),n.svg&&(n.uncache?($=t.getBBox(),c=n.xOrigin-$.x+"px "+(n.yOrigin-$.y)+"px",K=""):K=!e&&t.getAttribute("data-svg-origin"),Fu(t,K||c,!!K||n.originIsAbsolute,n.smooth!==!1,T)),R=n.xOrigin||0,E=n.yOrigin||0,T!==Ca&&(I=T[0],U=T[1],W=T[2],X=T[3],h=J=T[4],u=H=T[5],T.length===6?(f=Math.sqrt(I*I+U*U),g=Math.sqrt(X*X+W*W),_=I||U?co(U,I)*Ts:0,w=W||X?co(W,X)*Ts+_:0,w&&(g*=Math.abs(Math.cos(w*uo))),n.svg&&(h-=R-(R*I+E*W),u-=E-(R*U+E*X))):(at=T[6],Kt=T[7],L=T[8],bt=T[9],kt=T[10],j=T[11],h=T[12],u=T[13],d=T[14],D=co(at,kt),m=D*Ts,D&&(M=Math.cos(-D),x=Math.sin(-D),K=J*M+L*x,$=H*M+bt*x,tt=at*M+kt*x,L=J*-x+L*M,bt=H*-x+bt*M,kt=at*-x+kt*M,j=Kt*-x+j*M,J=K,H=$,at=tt),D=co(-W,kt),p=D*Ts,D&&(M=Math.cos(-D),x=Math.sin(-D),K=I*M-L*x,$=U*M-bt*x,tt=W*M-kt*x,j=X*x+j*M,I=K,U=$,W=tt),D=co(U,I),_=D*Ts,D&&(M=Math.cos(D),x=Math.sin(D),K=I*M+U*x,$=J*M+H*x,U=U*M-I*x,H=H*M-J*x,I=K,J=$),m&&Math.abs(m)+Math.abs(_)>359.9&&(m=_=0,p=180-p),f=rn(Math.sqrt(I*I+U*U+W*W)),g=rn(Math.sqrt(H*H+at*at)),D=co(J,H),w=Math.abs(D)>2e-4?D*Ts:0,v=j?1/(j<0?-j:j):0),n.svg&&(K=t.getAttribute("transform"),n.forceCSS=t.setAttribute("transform","")||!ig(mi(t,je)),K&&t.setAttribute("transform",K))),Math.abs(w)>90&&Math.abs(w)<270&&(s?(f*=-1,w+=_<=0?180:-180,_+=_<=0?180:-180):(g*=-1,w+=w<=0?180:-180)),e=e||n.uncache,n.x=h-((n.xPercent=h&&(!e&&n.xPercent||(Math.round(t.offsetWidth/2)===Math.round(-h)?-50:0)))?t.offsetWidth*n.xPercent/100:0)+o,n.y=u-((n.yPercent=u&&(!e&&n.yPercent||(Math.round(t.offsetHeight/2)===Math.round(-u)?-50:0)))?t.offsetHeight*n.yPercent/100:0)+o,n.z=d+o,n.scaleX=rn(f),n.scaleY=rn(g),n.rotation=rn(_)+a,n.rotationX=rn(m)+a,n.rotationY=rn(p)+a,n.skewX=w+a,n.skewY=b+a,n.transformPerspective=v+o,(n.zOrigin=parseFloat(c.split(" ")[2])||!e&&n.zOrigin||0)&&(i[oi]=$l(c)),n.xOffset=n.yOffset=0,n.force3D=si.force3D,n.renderTransform=n.svg?cv:Qm?rg:lv,n.uncache=0,n},$l=function(t){return(t=t.split(" "))[0]+" "+t[1]},Lu=function(t,e,n){var i=Sn(e);return rn(parseFloat(e)+parseFloat(qr(t,"x",n+"px",i)))+i},lv=function(t,e){e.z="0px",e.rotationY=e.rotationX="0deg",e.force3D=0,rg(t,e)},ws="0deg",Aa="0px",Ss=") ",rg=function(t,e){var n=e||this,i=n.xPercent,s=n.yPercent,o=n.x,a=n.y,l=n.z,c=n.rotation,h=n.rotationY,u=n.rotationX,d=n.skewX,f=n.skewY,g=n.scaleX,_=n.scaleY,m=n.transformPerspective,p=n.force3D,w=n.target,b=n.zOrigin,v="",R=p==="auto"&&t&&t!==1||p===!0;if(b&&(u!==ws||h!==ws)){var E=parseFloat(h)*uo,T=Math.sin(E),D=Math.cos(E),M;E=parseFloat(u)*uo,M=Math.cos(E),o=Lu(w,o,T*M*-b),a=Lu(w,a,-Math.sin(E)*-b),l=Lu(w,l,D*M*-b+b)}m!==Aa&&(v+="perspective("+m+Ss),(i||s)&&(v+="translate("+i+"%, "+s+"%) "),(R||o!==Aa||a!==Aa||l!==Aa)&&(v+=l!==Aa||R?"translate3d("+o+", "+a+", "+l+") ":"translate("+o+", "+a+Ss),c!==ws&&(v+="rotate("+c+Ss),h!==ws&&(v+="rotateY("+h+Ss),u!==ws&&(v+="rotateX("+u+Ss),(d!==ws||f!==ws)&&(v+="skew("+d+", "+f+Ss),(g!==1||_!==1)&&(v+="scale("+g+", "+_+Ss),w.style[je]=v||"translate(0, 0)"},cv=function(t,e){var n=e||this,i=n.xPercent,s=n.yPercent,o=n.x,a=n.y,l=n.rotation,c=n.skewX,h=n.skewY,u=n.scaleX,d=n.scaleY,f=n.target,g=n.xOrigin,_=n.yOrigin,m=n.xOffset,p=n.yOffset,w=n.forceCSS,b=parseFloat(o),v=parseFloat(a),R,E,T,D,M;l=parseFloat(l),c=parseFloat(c),h=parseFloat(h),h&&(h=parseFloat(h),c+=h,l+=h),l||c?(l*=uo,c*=uo,R=Math.cos(l)*u,E=Math.sin(l)*u,T=Math.sin(l-c)*-d,D=Math.cos(l-c)*d,c&&(h*=uo,M=Math.tan(c-h),M=Math.sqrt(1+M*M),T*=M,D*=M,h&&(M=Math.tan(h),M=Math.sqrt(1+M*M),R*=M,E*=M)),R=rn(R),E=rn(E),T=rn(T),D=rn(D)):(R=u,D=d,E=T=0),(b&&!~(o+"").indexOf("px")||v&&!~(a+"").indexOf("px"))&&(b=qr(f,"x",o,"px"),v=qr(f,"y",a,"px")),(g||_||m||p)&&(b=rn(b+g-(g*R+_*T)+m),v=rn(v+_-(g*E+_*D)+p)),(i||s)&&(M=f.getBBox(),b=rn(b+i/100*M.width),v=rn(v+s/100*M.height)),M="matrix("+R+","+E+","+T+","+D+","+b+","+v+")",f.setAttribute("transform",M),w&&(f.style[je]=M)},hv=function(t,e,n,i,s){var o=360,a=dn(s),l=parseFloat(s)*(a&&~s.indexOf("rad")?Ts:1),c=l-i,h=i+c+"deg",u,d;return a&&(u=s.split("_")[1],u==="short"&&(c%=o,c!==c%(o/2)&&(c+=c<0?o:-o)),u==="cw"&&c<0?c=(c+o*Vm)%o-~~(c/o)*o:u==="ccw"&&c>0&&(c=(c-o*Vm)%o-~~(c/o)*o)),t._pt=d=new Xn(t._pt,e,n,i,c,Yx),d.e=h,d.u="deg",t._props.push(n),d},$m=function(t,e){for(var n in e)t[n]=e[n];return t},uv=function(t,e,n){var i=$m({},n._gsap),s="perspective,force3D,transformOrigin,svgOrigin",o=n.style,a,l,c,h,u,d,f,g;i.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),o[je]=e,a=Ra(n,1),Yr(n,je),n.setAttribute("transform",c)):(c=getComputedStyle(n)[je],o[je]=e,a=Ra(n,1),o[je]=c);for(l in hr)c=i[l],h=a[l],c!==h&&s.indexOf(l)<0&&(f=Sn(c),g=Sn(h),u=f!==g?qr(n,l,c,g):parseFloat(c),d=parseFloat(h),t._pt=new Xn(t._pt,a,l,u,d-u,Nu),t._pt.u=g||0,t._props.push(l));$m(a,i)};Wn("padding,margin,Width,Radius",function(r,t){var e="Top",n="Right",i="Bottom",s="Left",o=(t<3?[e,n,i,s]:[e+s,e+n,i+n,i+s]).map(function(a){return t<2?r+a:"border"+a+r});ql[t>1?"border"+r:r]=function(a,l,c,h,u){var d,f;if(arguments.length<4)return d=o.map(function(g){return cr(a,g,c)}),f=d.join(" "),f.split(d[0]).length===5?d[0]:f;d=(h+"").split(" "),f={},o.forEach(function(g,_){return f[g]=d[_]=d[_]||d[(_-1)/2|0]}),a.init(l,f,u)}});var Hu={name:"css",register:Ou,targetTest:function(t){return t.style&&t.nodeType},init:function(t,e,n,i,s){var o=this._props,a=t.style,l=n.vars.startAt,c,h,u,d,f,g,_,m,p,w,b,v,R,E,T,D,M;ku||Ou(),this.styles=this.styles||jm(t),D=this.styles.props,this.tween=n;for(_ in e)if(_!=="autoRound"&&(h=e[_],!(ni[_]&&Au(_,e,n,i,t,s)))){if(f=typeof h,g=ql[_],f==="function"&&(h=h.call(n,i,t,s),f=typeof h),f==="string"&&~h.indexOf("random(")&&(h=lo(h)),g)g(this,t,_,h,n)&&(T=1);else if(_.substr(0,2)==="--")c=(getComputedStyle(t).getPropertyValue(_)+"").trim(),h+="",ar.lastIndex=0,ar.test(c)||(m=Sn(c),p=Sn(h),p?m!==p&&(c=qr(t,_,c,p)+p):m&&(h+=m)),this.add(a,"setProperty",c,h,i,s,0,0,_),o.push(_),D.push(_,0,a[_]);else if(f!=="undefined"){if(l&&_ in l?(c=typeof l[_]=="function"?l[_].call(n,i,t,s):l[_],dn(c)&&~c.indexOf("random(")&&(c=lo(c)),Sn(c+"")||c==="auto"||(c+=si.units[_]||Sn(cr(t,_))||""),(c+"").charAt(1)==="="&&(c=cr(t,_))):c=cr(t,_),d=parseFloat(c),w=f==="string"&&h.charAt(1)==="="&&h.substr(0,2),w&&(h=h.substr(2)),u=parseFloat(h),_ in qi&&(_==="autoAlpha"&&(d===1&&cr(t,"visibility")==="hidden"&&u&&(d=0),D.push("visibility",0,a.visibility),Xr(this,a,"visibility",d?"inherit":"hidden",u?"inherit":"hidden",!u)),_!=="scale"&&_!=="transform"&&(_=qi[_],~_.indexOf(",")&&(_=_.split(",")[0]))),b=_ in hr,b){if(this.styles.save(_),M=h,f==="string"&&h.substring(0,6)==="var(--"){if(h=mi(t,h.substring(4,h.indexOf(")"))),h.substring(0,5)==="calc("){var x=t.style.perspective;t.style.perspective=h,h=mi(t,"perspective"),x?t.style.perspective=x:Yr(t,"perspective")}u=parseFloat(h)}if(v||(R=t._gsap,R.renderTransform&&!e.parseTransform||Ra(t,e.parseTransform),E=e.smoothOrigin!==!1&&R.smooth,v=this._pt=new Xn(this._pt,a,je,0,1,R.renderTransform,R,0,-1),v.dep=1),_==="scale")this._pt=new Xn(this._pt,R,"scaleY",R.scaleY,(w?bs(R.scaleY,w+u):u)-R.scaleY||0,Nu),this._pt.u=0,o.push("scaleY",_),_+="X";else if(_==="transformOrigin"){D.push(oi,0,a[oi]),h=ov(h),R.svg?Fu(t,h,0,E,0,this):(p=parseFloat(h.split(" ")[2])||0,p!==R.zOrigin&&Xr(this,R,"zOrigin",R.zOrigin,p),Xr(this,a,_,$l(c),$l(h)));continue}else if(_==="svgOrigin"){Fu(t,h,1,E,0,this);continue}else if(_ in ng){hv(this,R,_,d,w?bs(d,w+h):h);continue}else if(_==="smoothOrigin"){Xr(this,R,"smooth",R.smooth,h);continue}else if(_==="force3D"){R[_]=h;continue}else if(_==="transform"){uv(this,h,t);continue}}else _ in a||(_=fo(_)||_);if(b||(u||u===0)&&(d||d===0)&&!Xx.test(h)&&_ in a)m=(c+"").substr((d+"").length),u||(u=0),p=Sn(h)||(_ in si.units?si.units[_]:m),m!==p&&(d=qr(t,_,c,p)),this._pt=new Xn(this._pt,b?R:a,_,d,(w?bs(d,w+u):u)-d,!b&&(p==="px"||_==="zIndex")&&e.autoRound!==!1?Zx:Nu),this._pt.u=p||0,b&&M!==h?(this._pt.b=c,this._pt.e=M,this._pt.r=$x):m!==p&&p!=="%"&&(this._pt.b=c,this._pt.r=qx);else if(_ in a)sv.call(this,t,_,c,w?w+h:h);else if(_ in t)this.add(t,_,c||t[_],w?w+h:h,i,s);else if(_!=="parseTransform"){Hl(_,h);continue}b||(_ in a?D.push(_,0,a[_]):typeof t[_]=="function"?D.push(_,2,t[_]()):D.push(_,1,c||t[_])),o.push(_)}}T&&Du(this)},render:function(t,e){if(e.tween._time||!Bu())for(var n=e._pt;n;)n.r(t,n.d),n=n._next;else e.styles.revert()},get:cr,aliases:qi,getSetter:function(t,e,n){var i=qi[e];return i&&i.indexOf(",")<0&&(e=i),e in hr&&e!==oi&&(t._gsap.x||cr(t,"x"))?n&&zm===n?e==="scale"?Qx:jx:(zm=n||{})&&(e==="scale"?tv:ev):t.style&&!Vl(t.style[e])?Jx:~e.indexOf("-")?Kx:Yl(t,e)},core:{_removeProperty:Yr,_getMatrix:Vu}};Pn.utils.checkPrefix=fo;Pn.core.getStyleSaver=jm;(function(r,t,e,n){var i=Wn(r+","+t+","+e,function(s){hr[s]=1});Wn(t,function(s){si.units[s]="deg",ng[s]=1}),qi[i[13]]=r+","+t,Wn(n,function(s){var o=s.split(":");qi[o[1]]=i[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");Wn("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(r){si.units[r]="px"});Pn.registerPlugin(Hu);var gt=Pn.registerPlugin(Hu)||Pn,uE=gt.core.Tween;function sg(r,t){for(var e=0;e<t.length;e++){var n=t[e];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(r,n.key,n)}}function fv(r,t,e){return t&&sg(r.prototype,t),e&&sg(r,e),r}var Tn,Kl,dv,ai,$r,Zr,mo,ag,As,go,lg,ur,Li,cg,hg=function(){return Tn||typeof window<"u"&&(Tn=window.gsap)&&Tn.registerPlugin&&Tn},ug=1,po=[],_e=[],Ni=[],Ia=Date.now,Gu=function(t,e){return e},pv=function(){var t=go.core,e=t.bridge||{},n=t._scrollers,i=t._proxies;n.push.apply(n,_e),i.push.apply(i,Ni),_e=n,Ni=i,Gu=function(o,a){return e[o](a)}},dr=function(t,e){return~Ni.indexOf(t)&&Ni[Ni.indexOf(t)+1][e]},Da=function(t){return!!~lg.indexOf(t)},qn=function(t,e,n,i,s){return t.addEventListener(e,n,{passive:i!==!1,capture:!!s})},Yn=function(t,e,n,i){return t.removeEventListener(e,n,!!i)},Zl="scrollLeft",Jl="scrollTop",Wu=function(){return ur&&ur.isPressed||_e.cache++},jl=function(t,e){var n=function i(s){if(s||s===0){ug&&ai.history.scrollRestoration!=="manual"&&(ai.history.scrollRestoration="manual");var o=ur&&ur.isPressed;s=i.v=Math.round(s)||(ur&&ur.iOS?1:0),t(s),i.cacheID=_e.cache,o&&Gu("ss",s)}else(e||_e.cache!==i.cacheID||Gu("ref"))&&(i.cacheID=_e.cache,i.v=t());return i.v+i.offset};return n.offset=0,t&&n},In={s:Zl,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:jl(function(r){return arguments.length?ai.scrollTo(r,ln.sc()):ai.pageXOffset||$r[Zl]||Zr[Zl]||mo[Zl]||0})},ln={s:Jl,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:In,sc:jl(function(r){return arguments.length?ai.scrollTo(In.sc(),r):ai.pageYOffset||$r[Jl]||Zr[Jl]||mo[Jl]||0})},$n=function(t,e){return(e&&e._ctx&&e._ctx.selector||Tn.utils.toArray)(t)[0]||(typeof t=="string"&&Tn.config().nullTargetWarn!==!1?console.warn("Element not found:",t):null)},mv=function(t,e){for(var n=e.length;n--;)if(e[n]===t||e[n].contains(t))return!0;return!1},fr=function(t,e){var n=e.s,i=e.sc;Da(t)&&(t=$r.scrollingElement||Zr);var s=_e.indexOf(t),o=i===ln.sc?1:2;!~s&&(s=_e.push(t)-1),_e[s+o]||qn(t,"scroll",Wu);var a=_e[s+o],l=a||(_e[s+o]=jl(dr(t,n),!0)||(Da(t)?i:jl(function(c){return arguments.length?t[n]=c:t[n]})));return l.target=t,a||(l.smooth=Tn.getProperty(t,"scrollBehavior")==="smooth"),l},Ql=function(t,e,n){var i=t,s=t,o=Ia(),a=o,l=e||50,c=Math.max(500,l*3),h=function(g,_){var m=Ia();_||m-o>l?(s=i,i=g,a=o,o=m):n?i+=g:i=s+(g-s)/(m-a)*(o-a)},u=function(){s=i=n?0:i,a=o=0},d=function(g){var _=a,m=s,p=Ia();return(g||g===0)&&g!==i&&h(g),o===a||p-a>c?0:(i+(n?m:-m))/((n?p:o)-_)*1e3};return{update:h,reset:u,getVelocity:d}},Pa=function(t,e){return e&&!t._gsapAllow&&t.cancelable!==!1&&t.preventDefault(),t.changedTouches?t.changedTouches[0]:t},og=function(t){var e=Math.max.apply(Math,t),n=Math.min.apply(Math,t);return Math.abs(e)>=Math.abs(n)?e:n},fg=function(){go=Tn.core.globals().ScrollTrigger,go&&go.core&&pv()},dg=function(t){return Tn=t||hg(),!Kl&&Tn&&typeof document<"u"&&document.body&&(ai=window,$r=document,Zr=$r.documentElement,mo=$r.body,lg=[ai,$r,Zr,mo],dv=Tn.utils.clamp,cg=Tn.core.context||function(){},As="onpointerenter"in mo?"pointer":"mouse",ag=sn.isTouch=ai.matchMedia&&ai.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in ai||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,Li=sn.eventTypes=("ontouchstart"in Zr?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in Zr?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return ug=0},500),Kl=1),go||fg(),Kl};In.op=ln;_e.cache=0;var sn=(function(){function r(e){this.init(e)}var t=r.prototype;return t.init=function(n){Kl||dg(Tn)||console.warn("Please gsap.registerPlugin(Observer)"),go||fg();var i=n.tolerance,s=n.dragMinimum,o=n.type,a=n.target,l=n.lineHeight,c=n.debounce,h=n.preventDefault,u=n.onStop,d=n.onStopDelay,f=n.ignore,g=n.wheelSpeed,_=n.event,m=n.onDragStart,p=n.onDragEnd,w=n.onDrag,b=n.onPress,v=n.onRelease,R=n.onRight,E=n.onLeft,T=n.onUp,D=n.onDown,M=n.onChangeX,x=n.onChangeY,I=n.onChange,U=n.onToggleX,W=n.onToggleY,X=n.onHover,J=n.onHoverEnd,H=n.onMove,K=n.ignoreCheck,$=n.isNormalizer,tt=n.onGestureStart,L=n.onGestureEnd,bt=n.onWheel,kt=n.onEnable,Kt=n.onDisable,j=n.onClick,at=n.scrollSpeed,ut=n.capture,st=n.allowClicks,Et=n.lockAxis,Dt=n.onLockAxis;this.target=a=$n(a)||Zr,this.vars=n,f&&(f=Tn.utils.toArray(f)),i=i||1e-9,s=s||0,g=g||1,at=at||1,o=o||"wheel,touch,pointer",c=c!==!1,l||(l=parseFloat(ai.getComputedStyle(mo).lineHeight)||22);var Zt,Yt,Ut,Bt,O,se,qt,q=this,Rt=0,ee=0,Lt=n.passive||!h&&n.passive!==!1,C=fr(a,In),S=fr(a,ln),k=C(),nt=S(),ot=~o.indexOf("touch")&&!~o.indexOf("pointer")&&Li[0]==="pointerdown",et=Da(a),wt=a.ownerDocument||$r,yt=[0,0,0],Tt=[0,0,0],re=0,pt=function(){return re=Ia()},_t=function(It,ae){return(q.event=It)&&f&&mv(It.target,f)||ae&&ot&&It.pointerType!=="touch"||K&&K(It,ae)},$t=function(){q._vx.reset(),q._vy.reset(),Yt.pause(),u&&u(q)},Xt=function(){var It=q.deltaX=og(yt),ae=q.deltaY=og(Tt),At=Math.abs(It)>=i,te=Math.abs(ae)>=i;I&&(At||te)&&I(q,It,ae,yt,Tt),At&&(R&&q.deltaX>0&&R(q),E&&q.deltaX<0&&E(q),M&&M(q),U&&q.deltaX<0!=Rt<0&&U(q),Rt=q.deltaX,yt[0]=yt[1]=yt[2]=0),te&&(D&&q.deltaY>0&&D(q),T&&q.deltaY<0&&T(q),x&&x(q),W&&q.deltaY<0!=ee<0&&W(q),ee=q.deltaY,Tt[0]=Tt[1]=Tt[2]=0),(Bt||Ut)&&(H&&H(q),Ut&&(m&&Ut===1&&m(q),w&&w(q),Ut=0),Bt=!1),se&&!(se=!1)&&Dt&&Dt(q),O&&(bt(q),O=!1),Zt=0},Ct=function(It,ae,At){yt[At]+=It,Tt[At]+=ae,q._vx.update(It),q._vy.update(ae),c?Zt||(Zt=requestAnimationFrame(Xt)):Xt()},oe=function(It,ae){Et&&!qt&&(q.axis=qt=Math.abs(It)>Math.abs(ae)?"x":"y",se=!0),qt!=="y"&&(yt[2]+=It,q._vx.update(It,!0)),qt!=="x"&&(Tt[2]+=ae,q._vy.update(ae,!0)),c?Zt||(Zt=requestAnimationFrame(Xt)):Xt()},Qt=function(It){if(!_t(It,1)){It=Pa(It,h);var ae=It.clientX,At=It.clientY,te=ae-q.x,zt=At-q.y,Wt=q.isDragging;q.x=ae,q.y=At,(Wt||(te||zt)&&(Math.abs(q.startX-ae)>=s||Math.abs(q.startY-At)>=s))&&(Ut||(Ut=Wt?2:1),Wt||(q.isDragging=!0),oe(te,zt))}},he=q.onPress=function(St){_t(St,1)||St&&St.button||(q.axis=qt=null,Yt.pause(),q.isPressed=!0,St=Pa(St),Rt=ee=0,q.startX=q.x=St.clientX,q.startY=q.y=St.clientY,q._vx.reset(),q._vy.reset(),qn($?a:wt,Li[1],Qt,Lt,!0),q.deltaX=q.deltaY=0,b&&b(q))},N=q.onRelease=function(St){if(!_t(St,1)){Yn($?a:wt,Li[1],Qt,!0);var It=!isNaN(q.y-q.startY),ae=q.isDragging,At=ae&&(Math.abs(q.x-q.startX)>3||Math.abs(q.y-q.startY)>3),te=Pa(St);!At&&It&&(q._vx.reset(),q._vy.reset(),h&&st&&Tn.delayedCall(.08,function(){if(Ia()-re>300&&!St.defaultPrevented){if(St.target.click)St.target.click();else if(wt.createEvent){var zt=wt.createEvent("MouseEvents");zt.initMouseEvent("click",!0,!0,ai,1,te.screenX,te.screenY,te.clientX,te.clientY,!1,!1,!1,!1,0,null),St.target.dispatchEvent(zt)}}})),q.isDragging=q.isGesturing=q.isPressed=!1,u&&ae&&!$&&Yt.restart(!0),Ut&&Xt(),p&&ae&&p(q),v&&v(q,At)}},mt=function(It){return It.touches&&It.touches.length>1&&(q.isGesturing=!0)&&tt(It,q.isDragging)},Q=function(){return(q.isGesturing=!1)||L(q)},it=function(It){if(!_t(It)){var ae=C(),At=S();Ct((ae-k)*at,(At-nt)*at,1),k=ae,nt=At,u&&Yt.restart(!0)}},Mt=function(It){if(!_t(It)){It=Pa(It,h),bt&&(O=!0);var ae=(It.deltaMode===1?l:It.deltaMode===2?ai.innerHeight:1)*g;Ct(It.deltaX*ae,It.deltaY*ae,0),u&&!$&&Yt.restart(!0)}},xt=function(It){if(!_t(It)){var ae=It.clientX,At=It.clientY,te=ae-q.x,zt=At-q.y;q.x=ae,q.y=At,Bt=!0,u&&Yt.restart(!0),(te||zt)&&oe(te,zt)}},Gt=function(It){q.event=It,X(q)},Me=function(It){q.event=It,J(q)},Pe=function(It){return _t(It)||Pa(It,h)&&j(q)};Yt=q._dc=Tn.delayedCall(d||.25,$t).pause(),q.deltaX=q.deltaY=0,q._vx=Ql(0,50,!0),q._vy=Ql(0,50,!0),q.scrollX=C,q.scrollY=S,q.isDragging=q.isGesturing=q.isPressed=!1,cg(this),q.enable=function(St){return q.isEnabled||(qn(et?wt:a,"scroll",Wu),o.indexOf("scroll")>=0&&qn(et?wt:a,"scroll",it,Lt,ut),o.indexOf("wheel")>=0&&qn(a,"wheel",Mt,Lt,ut),(o.indexOf("touch")>=0&&ag||o.indexOf("pointer")>=0)&&(qn(a,Li[0],he,Lt,ut),qn(wt,Li[2],N),qn(wt,Li[3],N),st&&qn(a,"click",pt,!0,!0),j&&qn(a,"click",Pe),tt&&qn(wt,"gesturestart",mt),L&&qn(wt,"gestureend",Q),X&&qn(a,As+"enter",Gt),J&&qn(a,As+"leave",Me),H&&qn(a,As+"move",xt)),q.isEnabled=!0,q.isDragging=q.isGesturing=q.isPressed=Bt=Ut=!1,q._vx.reset(),q._vy.reset(),k=C(),nt=S(),St&&St.type&&he(St),kt&&kt(q)),q},q.disable=function(){q.isEnabled&&(po.filter(function(St){return St!==q&&Da(St.target)}).length||Yn(et?wt:a,"scroll",Wu),q.isPressed&&(q._vx.reset(),q._vy.reset(),Yn($?a:wt,Li[1],Qt,!0)),Yn(et?wt:a,"scroll",it,ut),Yn(a,"wheel",Mt,ut),Yn(a,Li[0],he,ut),Yn(wt,Li[2],N),Yn(wt,Li[3],N),Yn(a,"click",pt,!0),Yn(a,"click",Pe),Yn(wt,"gesturestart",mt),Yn(wt,"gestureend",Q),Yn(a,As+"enter",Gt),Yn(a,As+"leave",Me),Yn(a,As+"move",xt),q.isEnabled=q.isPressed=q.isDragging=!1,Kt&&Kt(q))},q.kill=q.revert=function(){q.disable();var St=po.indexOf(q);St>=0&&po.splice(St,1),ur===q&&(ur=0)},po.push(q),$&&Da(a)&&(ur=q),q.enable(_)},fv(r,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),r})();sn.version="3.15.1";sn.create=function(r){return new sn(r)};sn.register=dg;sn.getAll=function(){return po.slice()};sn.getById=function(r){return po.filter(function(t){return t.vars.id===r})[0]};hg()&&Tn.registerPlugin(sn);var Ht,vo,be,Le,yi,De,sf,mc,Xa,Ba,Na,tc,Dn,yc,Ku,Jn,pg,mg,bo,Ig,Xu,Dg,Zn,ju,Lg,Ng,Jr,Qu,of,Mo,af,Kr,tf,Yu,ec=1,Ln=Date.now,qu=Ln(),Ai=0,Ua=0,gg=function(t,e,n){var i=_i(t)&&(t.substr(0,6)==="clamp("||t.indexOf("max")>-1);return n["_"+e+"Clamp"]=i,i?t.substr(6,t.length-7):t},_g=function(t,e){return e&&(!_i(t)||t.substr(0,6)!=="clamp(")?"clamp("+t+")":t},gv=function r(){return Ua&&requestAnimationFrame(r)},yg=function(){return yc=1},xg=function(){return yc=0},$i=function(t){return t},Oa=function(t){return Math.round(t*1e5)/1e5||0},Ug=function(){return typeof window<"u"},Og=function(){return Ht||Ug()&&(Ht=window.gsap)&&Ht.registerPlugin&&Ht},Ls=function(t){return!!~sf.indexOf(t)},Fg=function(t){return(t==="Height"?af:be["inner"+t])||yi["client"+t]||De["client"+t]},kg=function(t){return dr(t,"getBoundingClientRect")||(Ls(t)?function(){return pc.width=be.innerWidth,pc.height=af,pc}:function(){return pr(t)})},_v=function(t,e,n){var i=n.d,s=n.d2,o=n.a;return(o=dr(t,"getBoundingClientRect"))?function(){return o()[i]}:function(){return(e?Fg(s):t["client"+s])||0}},yv=function(t,e){return!e||~Ni.indexOf(t)?kg(t):function(){return pc}},Zi=function(t,e){var n=e.s,i=e.d2,s=e.d,o=e.a;return Math.max(0,(n="scroll"+i)&&(o=dr(t,n))?o()-kg(t)()[s]:Ls(t)?(yi[n]||De[n])-Fg(i):t[n]-t["offset"+i])},nc=function(t,e){for(var n=0;n<bo.length;n+=3)(!e||~e.indexOf(bo[n+1]))&&t(bo[n],bo[n+1],bo[n+2])},_i=function(t){return typeof t=="string"},Nn=function(t){return typeof t=="function"},Fa=function(t){return typeof t=="number"},Cs=function(t){return typeof t=="object"},La=function(t,e,n){return t&&t.progress(e?0:1)&&n&&t.pause()},_o=function(t,e,n){if(t.enabled){var i=t._ctx?t._ctx.add(function(){return e(t,n)}):e(t,n);i&&i.totalTime&&(t.callbackAnimation=i)}},yo=Math.abs,Bg="left",zg="top",lf="right",cf="bottom",Ps="width",Is="height",za="Right",Va="Left",Ha="Top",Ga="Bottom",cn="padding",Ti="margin",So="Width",hf="Height",pn="px",Ei=function(t){return be.getComputedStyle(t.nodeType===Node.DOCUMENT_NODE?t.scrollingElement:t)},xv=function(t){var e=Ei(t).position;t.style.position=e==="absolute"||e==="fixed"?e:"relative"},vg=function(t,e){for(var n in e)n in t||(t[n]=e[n]);return t},pr=function(t,e){var n=e&&Ei(t)[Ku]!=="matrix(1, 0, 0, 1, 0, 0)"&&Ht.to(t,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),i=t.getBoundingClientRect?t.getBoundingClientRect():t.scrollingElement.getBoundingClientRect();return n&&n.progress(0).kill(),i},gc=function(t,e){var n=e.d2;return t["offset"+n]||t["client"+n]||0},Vg=function(t){var e=[],n=t.labels,i=t.duration(),s;for(s in n)e.push(n[s]/i);return e},vv=function(t){return function(e){return Ht.utils.snap(Vg(t),e)}},uf=function(t){var e=Ht.utils.snap(t),n=Array.isArray(t)&&t.slice(0).sort(function(i,s){return i-s});return n?function(i,s,o){o===void 0&&(o=.001);var a;if(!s)return e(i);if(s>0){for(i-=o,a=0;a<n.length;a++)if(n[a]>=i)return n[a];return n[a-1]}else for(a=n.length,i+=o;a--;)if(n[a]<=i)return n[a];return n[0]}:function(i,s,o){o===void 0&&(o=.001);var a=e(i);return!s||Math.abs(a-i)<o||a-i<0==s<0?a:e(s<0?i-t:i+t)}},bv=function(t){return function(e,n){return uf(Vg(t))(e,n.direction)}},ic=function(t,e,n,i){return n.split(",").forEach(function(s){return t(e,s,i)})},xn=function(t,e,n,i,s){return t.addEventListener(e,n,{passive:!i,capture:!!s})},yn=function(t,e,n,i){return t.removeEventListener(e,n,!!i)},rc=function(t,e,n){n=n&&n.wheelHandler,n&&(t(e,"wheel",n),t(e,"touchmove",n))},bg={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},sc={toggleActions:"play",anticipatePin:0},_c={top:0,left:0,center:.5,bottom:1,right:1},hc=function(t,e){if(_i(t)){var n=t.indexOf("="),i=~n?+(t.charAt(n-1)+1)*parseFloat(t.substr(n+1)):0;~n&&(t.indexOf("%")>n&&(i*=e/100),t=t.substr(0,n-1)),t=i+(t in _c?_c[t]*e:~t.indexOf("%")?parseFloat(t)*e/100:parseFloat(t)||0)}return t},oc=function(t,e,n,i,s,o,a,l){var c=s.startColor,h=s.endColor,u=s.fontSize,d=s.indent,f=s.fontWeight,g=Le.createElement("div"),_=Ls(n)||dr(n,"pinType")==="fixed",m=t.indexOf("scroller")!==-1,p=_?De:n.tagName==="IFRAME"?n.contentDocument.body:n,w=t.indexOf("start")!==-1,b=w?c:h,v="border-color:"+b+";font-size:"+u+";color:"+b+";font-weight:"+f+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return v+="position:"+((m||l)&&_?"fixed;":"absolute;"),(m||l||!_)&&(v+=(i===ln?lf:cf)+":"+(o+parseFloat(d))+"px;"),a&&(v+="box-sizing:border-box;text-align:left;width:"+a.offsetWidth+"px;"),g._isStart=w,g.setAttribute("class","gsap-marker-"+t+(e?" marker-"+e:"")),g.style.cssText=v,g.innerText=e||e===0?t+"-"+e:t,p.children[0]?p.insertBefore(g,p.children[0]):p.appendChild(g),g._offset=g["offset"+i.op.d2],uc(g,0,i,w),g},uc=function(t,e,n,i){var s={display:"block"},o=n[i?"os2":"p2"],a=n[i?"p2":"os2"];t._isFlipped=i,s[n.a+"Percent"]=i?-100:0,s[n.a]=i?"1px":0,s["border"+o+So]=1,s["border"+a+So]=0,s[n.p]=e+"px",Ht.set(t,s)},ve=[],ef={},Ya,Mg=function(){return Ln()-Ai>34&&(Ya||(Ya=requestAnimationFrame(mr)))},xo=function(){(!Zn||!Zn.isPressed||Zn.startX>De.clientWidth)&&(_e.cache++,Zn?Ya||(Ya=requestAnimationFrame(mr)):mr(),Ai||Us("scrollStart"),Ai=Ln())},$u=function(){Ng=be.innerWidth,Lg=be.innerHeight},ka=function(t){_e.cache++,(t===!0||!Dn&&!Dg&&!Le.fullscreenElement&&!Le.webkitFullscreenElement&&(!ju||Ng!==be.innerWidth||Math.abs(be.innerHeight-Lg)>be.innerHeight*.25))&&mc.restart(!0)},Ns={},Mv=[],Hg=function r(){return yn(de,"scrollEnd",r)||Rs(!0)},Us=function(t){return Ns[t]&&Ns[t].map(function(e){return e()})||Mv},gi=[],Gg=function(t){for(var e=0;e<gi.length;e+=5)(!t||gi[e+4]&&gi[e+4].query===t)&&(gi[e].style.cssText=gi[e+1],gi[e].getBBox&&gi[e].setAttribute("transform",gi[e+2]||""),gi[e+3].uncache=1)},Wg=function(){_e.cache++,_e.forEach(function(t){return Nn(t)&&(t.rec=t())})},ff=function(t,e){var n;for(Jn=0;Jn<ve.length;Jn++)n=ve[Jn],n&&(!e||n._ctx===e)&&(t?n.kill(1):n.revert(!0,!0));Kr=!0,e&&Gg(e),e||Us("revert")},Xg=function(t,e){_e.cache++,(e||!Kn)&&_e.forEach(function(n){return Nn(n)&&n.cacheID++&&(n.rec=0)}),_i(t)&&(of=t,be.history.scrollRestoration!==t&&(be.history.scrollRestoration=t))},Kn,Ds=0,wg,wv=function(){if(wg!==Ds){var t=wg=Ds;requestAnimationFrame(function(){return t===Ds&&Rs(!0)})}},Yg=function(){De.appendChild(Mo),af=!Zn&&Mo.offsetHeight||be.innerHeight,De.removeChild(Mo)},Sg=function(t){return Xa(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(e){return e.style.display=t?"none":"block"})},Rs=function(t,e){if(yi=Le.documentElement,De=Le.body,sf=[be,Le,yi,De],Ai&&!t&&!Kr){xn(de,"scrollEnd",Hg);return}Yg(),Kn=de.isRefreshing=!0,Kr||Wg();var n=Us("refreshInit");Ig&&de.sort(),e||ff(),_e.forEach(function(i){Nn(i)&&(i.smooth&&(i.target.style.scrollBehavior="auto"),i(0))}),ve.slice(0).forEach(function(i){return i.refresh()}),Kr=!1,ve.forEach(function(i){if(i._subPinOffset&&i.pin){var s=i.vars.horizontal?"offsetWidth":"offsetHeight",o=i.pin[s];i.revert(!0,1),i.adjustPinSpacing(i.pin[s]-o),i.refresh()}}),tf=1,Sg(!0),ve.forEach(function(i){var s=Zi(i.scroller,i._dir),o=i.vars.end==="max"||i._endClamp&&i.end>s,a=i._startClamp&&i.start>=s;(o||a)&&i.setPositions(a?s-1:i.start,o?Math.max(a?s:i.start+1,s):i.end,!0)}),Sg(!1),tf=0,n.forEach(function(i){return i&&i.render&&i.render(-1)}),_e.forEach(function(i){Nn(i)&&(i.smooth&&requestAnimationFrame(function(){return i.target.style.scrollBehavior="smooth"}),i.rec&&i(i.rec))}),Xg(of,1),mc.pause(),Ds++,Kn=2,mr(2),ve.forEach(function(i){return Nn(i.vars.onRefresh)&&i.vars.onRefresh(i)}),Kn=de.isRefreshing=!1,Us("refresh")},nf=0,fc=1,Wa,mr=function(t){if(t===2||!Kn&&!Kr){de.isUpdating=!0,Wa&&Wa.update(0);var e=ve.length,n=Ln(),i=n-qu>=50,s=e&&ve[0].scroll();if(fc=nf>s?-1:1,Kn||(nf=s),i&&(Ai&&!yc&&n-Ai>200&&(Ai=0,Us("scrollEnd")),Na=qu,qu=n),fc<0){for(Jn=e;Jn-- >0;)ve[Jn]&&ve[Jn].update(0,i);fc=1}else for(Jn=0;Jn<e;Jn++)ve[Jn]&&ve[Jn].update(0,i);de.isUpdating=!1}Ya=0},rf=[Bg,zg,cf,lf,Ti+Ga,Ti+za,Ti+Ha,Ti+Va,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],dc=rf.concat([Ps,Is,"boxSizing","max"+So,"max"+hf,"position",Ti,cn,cn+Ha,cn+za,cn+Ga,cn+Va]),Sv=function(t,e,n){wo(n);var i=t._gsap;if(i.spacerIsNative)wo(i.spacerState);else if(t._gsap.swappedIn){var s=e.parentNode;s&&(s.insertBefore(t,e),s.removeChild(e))}t._gsap.swappedIn=!1},Zu=function(t,e,n,i){if(!t._gsap.swappedIn){for(var s=rf.length,o=e.style,a=t.style,l;s--;)l=rf[s],o[l]=n[l];o.position=n.position==="absolute"?"absolute":"relative",n.display==="inline"&&(o.display="inline-block"),a[cf]=a[lf]="auto",o.flexBasis=n.flexBasis||"auto",o.overflow="visible",o.boxSizing="border-box",o[Ps]=gc(t,In)+pn,o[Is]=gc(t,ln)+pn,o[cn]=a[Ti]=a[zg]=a[Bg]="0",wo(i),a[Ps]=a["max"+So]=n[Ps],a[Is]=a["max"+hf]=n[Is],a[cn]=n[cn],t.parentNode!==e&&(t.parentNode.insertBefore(e,t),e.appendChild(t)),t._gsap.swappedIn=!0}},Tv=/([A-Z])/g,wo=function(t){if(t){var e=t.t.style,n=t.length,i=0,s,o;for((t.t._gsap||Ht.core.getCache(t.t)).uncache=1;i<n;i+=2)o=t[i+1],s=t[i],o?e[s]=o:e[s]&&e.removeProperty(s.replace(Tv,"-$1").toLowerCase())}},ac=function(t){for(var e=dc.length,n=t.style,i=[],s=0;s<e;s++)i.push(dc[s],n[dc[s]]);return i.t=t,i},Ev=function(t,e,n){for(var i=[],s=t.length,o=n?8:0,a;o<s;o+=2)a=t[o],i.push(a,a in e?e[a]:t[o+1]);return i.t=t.t,i},pc={left:0,top:0},Tg=function(t,e,n,i,s,o,a,l,c,h,u,d,f,g){Nn(t)&&(t=t(l)),_i(t)&&t.substr(0,3)==="max"&&(t=d+(t.charAt(4)==="="?hc("0"+t.substr(3),n):0));var _=f?f.time():0,m,p,w;if(f&&f.seek(0),isNaN(t)||(t=+t),Fa(t))f&&(t=Ht.utils.mapRange(f.scrollTrigger.start,f.scrollTrigger.end,0,d,t)),a&&uc(a,n,i,!0);else{Nn(e)&&(e=e(l));var b=(t||"0").split(" "),v,R,E,T;w=$n(e,l)||De,v=pr(w)||{},(!v||!v.left&&!v.top)&&Ei(w).display==="none"&&(T=w.style.display,w.style.display="block",v=pr(w),T?w.style.display=T:w.style.removeProperty("display")),R=hc(b[0],v[i.d]),E=hc(b[1]||"0",n),t=v[i.p]-c[i.p]-h+R+s-E,a&&uc(a,E,i,n-E<20||a._isStart&&E>20),n-=n-E}if(g&&(l[g]=t||-.001,t<0&&(t=0)),o){var D=t+n,M=o._isStart;m="scroll"+i.d2,uc(o,D,i,M&&D>20||!M&&(u?Math.max(De[m],yi[m]):o.parentNode[m])<=D+1),u&&(c=pr(a),u&&(o.style[i.op.p]=c[i.op.p]-i.op.m-o._offset+pn))}return f&&w&&(m=pr(w),f.seek(d),p=pr(w),f._caScrollDist=m[i.p]-p[i.p],t=t/f._caScrollDist*d),f&&f.seek(_),f?t:Math.round(t)},Av=/(webkit|moz|length|cssText|inset)/i,Eg=function(t,e,n,i){if(t.parentNode!==e){var s=t.style,o,a;if(e===De){t._stOrig=s.cssText,a=Ei(t);for(o in a)!+o&&!Av.test(o)&&a[o]&&typeof s[o]=="string"&&o!=="0"&&(s[o]=a[o]);s.top=n,s.left=i}else s.cssText=t._stOrig;Ht.core.getCache(t).uncache=1,e.appendChild(t)}},qg=function(t,e,n){var i=e,s=i;return function(o){var a=Math.round(t());return a!==i&&a!==s&&Math.abs(a-i)>3&&Math.abs(a-s)>3&&(o=a,n&&n()),s=i,i=Math.round(o),i}},lc=function(t,e,n){var i={};i[e.p]="+="+n,Ht.set(t,i)},Ag=function(t,e){var n=fr(t,e),i="_scroll"+e.p2,s=function o(a,l,c,h,u){var d=o.tween,f=l.onComplete,g={};c=c||n();var _=qg(n,c,function(){d.kill(),o.tween=0});return u=h&&u||0,h=h||a-c,d&&d.kill(),l[i]=a,l.inherit=!1,l.modifiers=g,g[i]=function(){return _(c+h*d.ratio+u*d.ratio*d.ratio)},l.onUpdate=function(){_e.cache++,o.tween&&mr()},l.onComplete=function(){o.tween=0,f&&f.call(d)},d=o.tween=Ht.to(t,l),d};return t[i]=n,n.wheelHandler=function(){return s.tween&&s.tween.kill()&&(s.tween=0)},xn(t,"wheel",n.wheelHandler),de.isTouch&&xn(t,"touchmove",n.wheelHandler),s},de=(function(){function r(e,n){vo||r.register(Ht)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),Qu(this),this.init(e,n)}var t=r.prototype;return t.init=function(n,i){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!Ua){this.update=this.refresh=this.kill=$i;return}n=vg(_i(n)||Fa(n)||n.nodeType?{trigger:n}:n,sc);var s=n,o=s.onUpdate,a=s.toggleClass,l=s.id,c=s.onToggle,h=s.onRefresh,u=s.scrub,d=s.trigger,f=s.pin,g=s.pinSpacing,_=s.invalidateOnRefresh,m=s.anticipatePin,p=s.onScrubComplete,w=s.onSnapComplete,b=s.once,v=s.snap,R=s.pinReparent,E=s.pinSpacer,T=s.containerAnimation,D=s.fastScrollEnd,M=s.preventOverlaps,x=n.horizontal||n.containerAnimation&&n.horizontal!==!1?In:ln,I=!u&&u!==0,U=$n(n.scroller||be),W=Ht.core.getCache(U),X=Ls(U),J=("pinType"in n?n.pinType:dr(U,"pinType")||X&&"fixed")==="fixed",H=[n.onEnter,n.onLeave,n.onEnterBack,n.onLeaveBack],K=I&&n.toggleActions.split(" "),$="markers"in n?n.markers:sc.markers,tt=X?0:parseFloat(Ei(U)["border"+x.p2+So])||0,L=this,bt=n.onRefreshInit&&function(){return n.onRefreshInit(L)},kt=_v(U,X,x),Kt=yv(U,X),j=0,at=0,ut=0,st=fr(U,x),Et,Dt,Zt,Yt,Ut,Bt,O,se,qt,q,Rt,ee,Lt,C,S,k,nt,ot,et,wt,yt,Tt,re,pt,_t,$t,Xt,Ct,oe,Qt,he,N,mt,Q,it,Mt,xt,Gt,Me;if(L._startClamp=L._endClamp=!1,L._dir=x,m*=45,L.scroller=U,L.scroll=T?T.time.bind(T):st,Yt=st(),Kr&&st.rec==null&&(st.rec=Yt),L.vars=n,i=i||n.animation,"refreshPriority"in n&&(Ig=1,n.refreshPriority===-9999&&(Wa=L)),W.tweenScroll=W.tweenScroll||{top:Ag(U,ln),left:Ag(U,In)},L.tweenTo=Et=W.tweenScroll[x.p],L.scrubDuration=function(At){mt=Fa(At)&&At,mt?N?N.duration(At):N=Ht.to(i,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:mt,paused:!0,onComplete:function(){return p&&p(L)}}):(N&&N.progress(1).kill(),N=0)},i&&(i.vars.lazy=!1,i._initted&&!L.isReverted||i.vars.immediateRender!==!1&&n.immediateRender!==!1&&i.duration()&&i.render(0,!0,!0),L.animation=i.pause(),i.scrollTrigger=L,L.scrubDuration(u),Qt=0,l||(l=i.vars.id)),v&&((!Cs(v)||v.push)&&(v={snapTo:v}),"scrollBehavior"in De.style&&Ht.set(X?[De,yi]:U,{scrollBehavior:"auto"}),_e.forEach(function(At){return Nn(At)&&At.target===(X?Le.scrollingElement||yi:U)&&(At.smooth=!1)}),Zt=Nn(v.snapTo)?v.snapTo:v.snapTo==="labels"?vv(i):v.snapTo==="labelsDirectional"?bv(i):v.directional!==!1?function(At,te){return uf(v.snapTo)(At,Ln()-at<500?0:te.direction)}:Ht.utils.snap(v.snapTo),Q=v.duration||{min:.1,max:2},Q=Cs(Q)?Ba(Q.min,Q.max):Ba(Q,Q),it=Ht.delayedCall(v.delay||mt/2||.1,function(){var At=st(),te=Ln()-at<500,zt=Et.tween;if((te||Math.abs(L.getVelocity())<10)&&!zt&&!yc&&j!==At){var Wt=(At-Bt)/C,Be=i&&!I?i.totalProgress():Wt,ue=te?0:(Be-he)/(Ln()-Na)*1e3||0,Ce=Ht.utils.clamp(-Wt,1-Wt,yo(ue/2)*ue/.185),ze=Wt+(v.inertia===!1?0:Ce),Te,Ee,we=v,A=we.onStart,B=we.onInterrupt,Y=we.onComplete;if(Te=Zt(ze,L),Fa(Te)||(Te=ze),Ee=Math.max(0,Math.round(Bt+Te*C)),At<=O&&At>=Bt&&Ee!==At){if(zt&&!zt._initted&&zt.data<=yo(Ee-At))return;v.inertia===!1&&(Ce=Te-Wt),Et(Ee,{duration:Q(yo(Math.max(yo(ze-Be),yo(Te-Be))*.185/ue/.05||0)),ease:v.ease||"power3",data:yo(Ee-At),onInterrupt:function(){return it.restart(!0)&&B&&_o(L,B)},onComplete:function(){L.update(),j=st(),i&&!I&&(N?N.resetTo("totalProgress",Te,i._tTime/i._tDur):i.progress(Te)),Qt=he=i&&!I?i.totalProgress():L.progress,w&&w(L),Y&&_o(L,Y)}},At,Ce*C,Ee-At-Ce*C),A&&_o(L,A,Et.tween)}}else L.isActive&&j!==At&&it.restart(!0)}).pause()),l&&(ef[l]=L),d=L.trigger=$n(d||f!==!0&&f),Me=d&&d._gsap&&d._gsap.stRevert,Me&&(Me=Me(L)),f=f===!0?d:$n(f),_i(a)&&(a={targets:d,className:a}),f&&(g===!1||g===Ti||(g=!g&&f.parentNode&&f.parentNode.style&&Ei(f.parentNode).display==="flex"?!1:cn),L.pin=f,Dt=Ht.core.getCache(f),Dt.spacer?S=Dt.pinState:(E&&(E=$n(E),E&&!E.nodeType&&(E=E.current||E.nativeElement),Dt.spacerIsNative=!!E,E&&(Dt.spacerState=ac(E))),Dt.spacer=ot=E||Le.createElement("div"),ot.classList.add("pin-spacer"),l&&ot.classList.add("pin-spacer-"+l),Dt.pinState=S=ac(f)),n.force3D!==!1&&Ht.set(f,{force3D:!0}),L.spacer=ot=Dt.spacer,oe=Ei(f),pt=oe[g+x.os2],wt=Ht.getProperty(f),yt=Ht.quickSetter(f,x.a,pn),Zu(f,ot,oe),nt=ac(f)),$){ee=Cs($)?vg($,bg):bg,q=oc("scroller-start",l,U,x,ee,0),Rt=oc("scroller-end",l,U,x,ee,0,q),et=q["offset"+x.op.d2];var Pe=$n(dr(U,"content")||U);se=this.markerStart=oc("start",l,Pe,x,ee,et,0,T),qt=this.markerEnd=oc("end",l,Pe,x,ee,et,0,T),T&&(Gt=Ht.quickSetter([se,qt],x.a,pn)),!J&&!(Ni.length&&dr(U,"fixedMarkers")===!0)&&(xv(X?De:U),Ht.set([q,Rt],{force3D:!0}),$t=Ht.quickSetter(q,x.a,pn),Ct=Ht.quickSetter(Rt,x.a,pn))}if(T){var St=T.vars.onUpdate,It=T.vars.onUpdateParams;T.eventCallback("onUpdate",function(){L.update(0,0,1),St&&St.apply(T,It||[])})}if(L.previous=function(){return ve[ve.indexOf(L)-1]},L.next=function(){return ve[ve.indexOf(L)+1]},L.revert=function(At,te){if(!te)return L.kill(!0);var zt=At!==!1||!L.enabled,Wt=Dn;zt!==L.isReverted&&(zt&&(Mt=Math.max(st(),L.scroll.rec||0),ut=L.progress,xt=i&&i.progress()),se&&[se,qt,q,Rt].forEach(function(Be){return Be.style.display=zt?"none":"block"}),zt&&(Dn=L,L.update(zt)),f&&(!R||!L.isActive)&&(zt?Sv(f,ot,S):Zu(f,ot,Ei(f),_t)),zt||L.update(zt),Dn=Wt,L.isReverted=zt)},L.refresh=function(At,te,zt,Wt){if(!((Dn||!L.enabled)&&!te)){if(f&&At&&Ai){xn(r,"scrollEnd",Hg);return}!Kn&&bt&&bt(L),Dn=L,Et.tween&&!zt&&(Et.tween.kill(),Et.tween=0),N&&N.pause(),_&&i&&(i.revert({kill:!1}).invalidate(),i.getChildren?i.getChildren(!0,!0,!1).forEach(function(pe){return pe.vars.immediateRender&&pe.render(0,!0,!0)}):i.vars.immediateRender&&i.render(0,!0,!0)),L.isReverted||L.revert(!0,!0),L._subPinOffset=!1;var Be=kt(),ue=Kt(),Ce=T?T.duration():Zi(U,x),ze=C<=.01||!C,Te=0,Ee=Wt||0,we=Cs(zt)?zt.end:n.end,A=n.endTrigger||d,B=Cs(zt)?zt.start:n.start||(n.start===0||!d?0:f?"0 0":"0 100%"),Y=L.pinnedContainer=n.pinnedContainer&&$n(n.pinnedContainer,L),y=d&&Math.max(0,ve.indexOf(L))||0,P=y,F,G,z,lt,rt,dt,vt,Ft,Jt,Pt,ne,xe,Vt;for($&&Cs(zt)&&(xe=Ht.getProperty(q,x.p),Vt=Ht.getProperty(Rt,x.p));P-- >0;)dt=ve[P],dt.end||dt.refresh(0,1)||(Dn=L),vt=dt.pin,vt&&(vt===d||vt===f||vt===Y)&&!dt.isReverted&&(Pt||(Pt=[]),Pt.unshift(dt),dt.revert(!0,!0)),dt!==ve[P]&&(y--,P--);for(Nn(B)&&(B=B(L)),B=gg(B,"start",L),Bt=Tg(B,d,Be,x,st(),se,q,L,ue,tt,J,Ce,T,L._startClamp&&"_startClamp")||(f?-.001:0),Nn(we)&&(we=we(L)),_i(we)&&!we.indexOf("+=")&&(~we.indexOf(" ")?we=(_i(B)?B.split(" ")[0]:"")+we:(Te=hc(we.substr(2),Be),we=_i(B)?B:(T?Ht.utils.mapRange(0,T.duration(),T.scrollTrigger.start,T.scrollTrigger.end,Bt):Bt)+Te,A=d)),we=gg(we,"end",L),O=Math.max(Bt,Tg(we||(A?"100% 0":Ce),A,Be,x,st()+Te,qt,Rt,L,ue,tt,J,Ce,T,L._endClamp&&"_endClamp"))||-.001,Te=0,P=y;P--;)dt=ve[P]||{},vt=dt.pin,vt&&dt.start-dt._pinPush<=Bt&&!T&&dt.end>0&&(F=dt.end-(L._startClamp?Math.max(0,dt.start):dt.start),(vt===d&&dt.start-dt._pinPush<Bt||vt===Y)&&isNaN(B)&&(Te+=F*(1-dt.progress)),vt===f&&(Ee+=F));if(Bt+=Te,O+=Te,L._startClamp&&(L._startClamp+=Te),L._endClamp&&!Kn&&(L._endClamp=O||-.001,O=Math.min(O,Zi(U,x))),C=O-Bt||(Bt-=.01)&&.001,ze&&(ut=Ht.utils.clamp(0,1,Ht.utils.normalize(Bt,O,Mt))),L._pinPush=Ee,se&&Te&&(F={},F[x.a]="+="+Te,Y&&(F[x.p]="-="+st()),Ht.set([se,qt],F)),f&&!(tf&&L.end>=Zi(U,x)))F=Ei(f),lt=x===ln,z=st(),Tt=parseFloat(wt(x.a))+Ee,!Ce&&O>1&&(ne=(X?Le.scrollingElement||yi:U).style,ne={style:ne,value:ne["overflow"+x.a.toUpperCase()]},X&&Ei(De)["overflow"+x.a.toUpperCase()]!=="scroll"&&(ne.style["overflow"+x.a.toUpperCase()]="scroll")),Zu(f,ot,F),nt=ac(f),G=pr(f,!0),Ft=J&&fr(U,lt?In:ln)(),g?(_t=[g+x.os2,C+Ee+pn],_t.t=ot,P=g===cn?gc(f,x)+C+Ee:0,P&&(_t.push(x.d,P+pn),ot.style.flexBasis!=="auto"&&(ot.style.flexBasis=P+pn)),wo(_t),Y&&ve.forEach(function(pe){pe.pin===Y&&pe.vars.pinSpacing!==!1&&(pe._subPinOffset=!0)}),J&&st(Mt)):(P=gc(f,x),P&&ot.style.flexBasis!=="auto"&&(ot.style.flexBasis=P+pn)),J&&(rt={top:G.top+(lt?z-Bt:Ft)+pn,left:G.left+(lt?Ft:z-Bt)+pn,boxSizing:"border-box",position:"fixed"},rt[Ps]=rt["max"+So]=Math.ceil(G.width)+pn,rt[Is]=rt["max"+hf]=Math.ceil(G.height)+pn,rt[Ti]=rt[Ti+Ha]=rt[Ti+za]=rt[Ti+Ga]=rt[Ti+Va]="0",rt[cn]=F[cn],rt[cn+Ha]=F[cn+Ha],rt[cn+za]=F[cn+za],rt[cn+Ga]=F[cn+Ga],rt[cn+Va]=F[cn+Va],k=Ev(S,rt,R),Kn&&st(0)),i?(Jt=i._initted,Xu(1),i.render(i.duration(),!0,!0),re=wt(x.a)-Tt+C+Ee,Xt=Math.abs(C-re)>1,J&&Xt&&k.splice(k.length-2,2),i.render(0,!0,!0),Jt||i.invalidate(!0),i.parent||i.totalTime(i.totalTime()),Xu(0)):re=C,ne&&(ne.value?ne.style["overflow"+x.a.toUpperCase()]=ne.value:ne.style.removeProperty("overflow-"+x.a));else if(d&&st()&&!T)for(G=d.parentNode;G&&G!==De;)G._pinOffset&&(Bt-=G._pinOffset,O-=G._pinOffset),G=G.parentNode;Pt&&Pt.forEach(function(pe){return pe.revert(!1,!0)}),L.start=Bt,L.end=O,Yt=Ut=Kn?Mt:st(),!T&&!Kn&&!Kr&&(Yt<Mt&&st(Mt),L.scroll.rec=0),L.revert(!1,!0),at=Ln(),it&&(j=-1,it.restart(!0)),Dn=0,i&&I&&(i._initted||xt)&&i.progress()!==xt&&i.progress(xt||0,!0).render(i.time(),!0,!0),(ze||ut!==L.progress||T||_||i&&!i._initted)&&(i&&!I&&(i._initted||ut||i.vars.immediateRender!==!1)&&i.totalProgress(T&&Bt<-.001&&!ut?Ht.utils.normalize(Bt,O,0):ut,!0),L.progress=ze||(Yt-Bt)/C===ut?0:ut),f&&g&&(ot._pinOffset=Math.round(L.progress*re)),N&&N.invalidate(),isNaN(xe)||(xe-=Ht.getProperty(q,x.p),Vt-=Ht.getProperty(Rt,x.p),lc(q,x,xe),lc(se,x,xe-(Wt||0)),lc(Rt,x,Vt),lc(qt,x,Vt-(Wt||0))),ze&&!Kn&&L.update(),h&&!Kn&&!Lt&&(Lt=!0,h(L),Lt=!1)}},L.getVelocity=function(){return(st()-Ut)/(Ln()-Na)*1e3||0},L.endAnimation=function(){La(L.callbackAnimation),i&&(N?N.progress(1):i.paused()?I||La(i,L.direction<0,1):La(i,i.reversed()))},L.labelToScroll=function(At){return i&&i.labels&&(Bt||L.refresh()||Bt)+i.labels[At]/i.duration()*C||0},L.getTrailing=function(At){var te=ve.indexOf(L),zt=L.direction>0?ve.slice(0,te).reverse():ve.slice(te+1);return(_i(At)?zt.filter(function(Wt){return Wt.vars.preventOverlaps===At}):zt).filter(function(Wt){return L.direction>0?Wt.end<=Bt:Wt.start>=O})},L.update=function(At,te,zt){if(!(T&&!zt&&!At)){var Wt=Kn===!0?Mt:L.scroll(),Be=At?0:(Wt-Bt)/C,ue=Be<0?0:Be>1?1:Be||0,Ce=L.progress,ze,Te,Ee,we,A,B,Y,y;if(te&&(Ut=Yt,Yt=T?st():Wt,v&&(he=Qt,Qt=i&&!I?i.totalProgress():ue)),m&&f&&!Dn&&!ec&&Ai&&(!ue&&Bt<Wt+(Wt-Ut)/(Ln()-Na)*m?ue=1e-4:ue===1&&O>Wt+(Wt-Ut)/(Ln()-Na)*m&&(ue=.9999)),ue!==Ce&&L.enabled){if(ze=L.isActive=!!ue&&ue<1,Te=!!Ce&&Ce<1,B=ze!==Te,A=B||!!ue!=!!Ce,L.direction=ue>Ce?1:-1,L.progress=ue,A&&!Dn&&(Ee=ue&&!Ce?0:ue===1?1:Ce===1?2:3,I&&(we=!B&&K[Ee+1]!=="none"&&K[Ee+1]||K[Ee],y=i&&(we==="complete"||we==="reset"||we in i))),M&&(B||y)&&(y||u||!i)&&(Nn(M)?M(L):L.getTrailing(M).forEach(function(z){return z.endAnimation()})),I||(N&&!Dn&&!ec?(N._dp._time-N._start!==N._time&&N.render(N._dp._time-N._start),N.resetTo?N.resetTo("totalProgress",ue,i._tTime/i._tDur):(N.vars.totalProgress=ue,N.invalidate().restart())):i&&i.totalProgress(ue,!!(Dn&&(at||At)))),f){if(At&&g&&(ot.style[g+x.os2]=pt),!J)yt(Oa(Tt+re*ue));else if(A){if(Y=!At&&ue>Ce&&O+1>Wt&&Wt+1>=Zi(U,x),R)if(!At&&(ze||Y)){var P=pr(f,!0),F=Wt-Bt;Eg(f,De,P.top+(x===ln?F:0)+pn,P.left+(x===ln?0:F)+pn)}else Eg(f,ot);wo(ze||Y?k:nt),Xt&&ue<1&&ze||yt(Tt+(ue===1&&!Y?re:0))}}v&&!Et.tween&&!Dn&&!ec&&it.restart(!0),a&&(B||b&&ue&&(ue<1||!Yu))&&Xa(a.targets).forEach(function(z){return z.classList[ze||b?"add":"remove"](a.className)}),o&&!I&&!At&&o(L),A&&!Dn?(I&&(y&&(we==="complete"?i.pause().totalProgress(1):we==="reset"?i.restart(!0).pause():we==="restart"?i.restart(!0):i[we]()),o&&o(L)),(B||!Yu)&&(c&&B&&_o(L,c),H[Ee]&&_o(L,H[Ee]),b&&(ue===1?L.kill(!1,1):H[Ee]=0),B||(Ee=ue===1?1:3,H[Ee]&&_o(L,H[Ee]))),D&&!ze&&Math.abs(L.getVelocity())>(Fa(D)?D:2500)&&(La(L.callbackAnimation),N?N.progress(1):La(i,we==="reverse"?1:!ue,1))):I&&o&&!Dn&&o(L)}if(Ct){var G=T?Wt/T.duration()*(T._caScrollDist||0):Wt;$t(G+(q._isFlipped?1:0)),Ct(G)}Gt&&Gt(-Wt/T.duration()*(T._caScrollDist||0))}},L.enable=function(At,te){L.enabled||(L.enabled=!0,xn(U,"resize",ka),X||xn(U,"scroll",xo),bt&&xn(r,"refreshInit",bt),At!==!1&&(L.progress=ut=0,Yt=Ut=j=st()),te!==!1&&L.refresh())},L.getTween=function(At){return At&&Et?Et.tween:N},L.setPositions=function(At,te,zt,Wt){if(T){var Be=T.scrollTrigger,ue=T.duration(),Ce=Be.end-Be.start;At=Be.start+Ce*At/ue,te=Be.start+Ce*te/ue}L.refresh(!1,!1,{start:_g(At,zt&&!!L._startClamp),end:_g(te,zt&&!!L._endClamp)},Wt),L.update()},L.adjustPinSpacing=function(At){if(_t&&At){var te=_t.indexOf(x.d)+1;_t[te]=parseFloat(_t[te])+At+pn,_t[1]=parseFloat(_t[1])+At+pn,wo(_t)}},L.disable=function(At,te){if(At!==!1&&L.revert(!0,!0),L.enabled&&(L.enabled=L.isActive=!1,te||N&&N.pause(),Mt=0,Dt&&(Dt.uncache=1),bt&&yn(r,"refreshInit",bt),it&&(it.pause(),Et.tween&&Et.tween.kill()&&(Et.tween=0)),!X)){for(var zt=ve.length;zt--;)if(ve[zt].scroller===U&&ve[zt]!==L)return;yn(U,"resize",ka),X||yn(U,"scroll",xo)}},L.kill=function(At,te){L.disable(At,te),N&&!te&&N.kill(),l&&delete ef[l];var zt=ve.indexOf(L);zt>=0&&ve.splice(zt,1),zt===Jn&&fc>0&&Jn--,zt=0,ve.forEach(function(Wt){return Wt.scroller===L.scroller&&(zt=1)}),zt||Kn||Kr||(L.scroll.rec=0),i&&(i.scrollTrigger=null,At&&i.revert({kill:!1}),te||i.kill()),se&&[se,qt,q,Rt].forEach(function(Wt){return Wt.parentNode&&Wt.parentNode.removeChild(Wt)}),Wa===L&&(Wa=0),f&&(Dt&&(Dt.uncache=1),zt=0,ve.forEach(function(Wt){return Wt.pin===f&&zt++}),zt||(Dt.spacer=0)),n.onKill&&n.onKill(L)},ve.push(L),L.enable(!1,!1),Me&&Me(L),i&&i.add&&!C){var ae=L.update;L.update=function(){L.update=ae,_e.cache++,Bt||O||L.refresh()},Ht.delayedCall(.01,L.update),C=.01,Bt=O=0}else L.refresh();f&&wv()},r.register=function(n){return vo||(Ht=n||Og(),Ug()&&window.document&&r.enable(),vo=Ua),vo},r.defaults=function(n){if(n)for(var i in n)sc[i]=n[i];return sc},r.disable=function(n,i){Ua=0,ve.forEach(function(o){return o[i?"kill":"disable"](n)}),yn(be,"wheel",xo),yn(Le,"scroll",xo),clearInterval(tc),yn(Le,"touchcancel",$i),yn(De,"touchstart",$i),ic(yn,Le,"pointerdown,touchstart,mousedown",yg),ic(yn,Le,"pointerup,touchend,mouseup",xg),mc.kill(),nc(yn);for(var s=0;s<_e.length;s+=3)rc(yn,_e[s],_e[s+1]),rc(yn,_e[s],_e[s+2])},r.enable=function(){if(be=window,Le=document,yi=Le.documentElement,De=Le.body,Ht){if(Xa=Ht.utils.toArray,Ba=Ht.utils.clamp,Qu=Ht.core.context||$i,Xu=Ht.core.suppressOverwrites||$i,of=be.history.scrollRestoration||"auto",nf=be.pageYOffset||0,Ht.core.globals("ScrollTrigger",r),De){Ua=1,Mo=document.createElement("div"),Mo.style.height="100vh",Mo.style.position="absolute",Yg(),gv(),sn.register(Ht),r.isTouch=sn.isTouch,Jr=sn.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),ju=sn.isTouch===1,xn(be,"wheel",xo),sf=[be,Le,yi,De],Ht.matchMedia?(r.matchMedia=function(h){var u=Ht.matchMedia(),d;for(d in h)u.add(d,h[d]);return u},Ht.addEventListener("matchMediaInit",function(){Wg(),ff()}),Ht.addEventListener("matchMediaRevert",function(){return Gg()}),Ht.addEventListener("matchMedia",function(){Rs(0,1),Us("matchMedia")}),Ht.matchMedia().add("(orientation: portrait)",function(){return $u(),$u})):console.warn("Requires GSAP 3.11.0 or later"),$u(),xn(Le,"scroll",xo);var n=De.hasAttribute("style"),i=De.style,s=i.borderTopStyle,o=Ht.core.Animation.prototype,a,l;for(o.revert||Object.defineProperty(o,"revert",{value:function(){return this.time(-.01,!0)}}),i.borderTopStyle="solid",a=pr(De),ln.m=Math.round(a.top+ln.sc())||0,In.m=Math.round(a.left+In.sc())||0,s?i.borderTopStyle=s:i.removeProperty("border-top-style"),n||(De.setAttribute("style",""),De.removeAttribute("style")),tc=setInterval(Mg,250),Ht.delayedCall(.5,function(){return ec=0}),xn(Le,"touchcancel",$i),xn(De,"touchstart",$i),ic(xn,Le,"pointerdown,touchstart,mousedown",yg),ic(xn,Le,"pointerup,touchend,mouseup",xg),Ku=Ht.utils.checkPrefix("transform"),dc.push(Ku),vo=Ln(),mc=Ht.delayedCall(.2,Rs).pause(),bo=[Le,"visibilitychange",function(){var h=be.innerWidth,u=be.innerHeight;Le.hidden?(pg=h,mg=u):(pg!==h||mg!==u)&&ka()},Le,"DOMContentLoaded",Rs,be,"load",Rs,be,"resize",ka],nc(xn),ve.forEach(function(h){return h.enable(0,1)}),l=0;l<_e.length;l+=3)rc(yn,_e[l],_e[l+1]),rc(yn,_e[l],_e[l+2])}else if(Le){var c=function h(){r.enable(),Le.removeEventListener("DOMContentLoaded",h)};Le.addEventListener("DOMContentLoaded",c)}}},r.config=function(n){"limitCallbacks"in n&&(Yu=!!n.limitCallbacks);var i=n.syncInterval;i&&clearInterval(tc)||(tc=i)&&setInterval(Mg,i),"ignoreMobileResize"in n&&(ju=r.isTouch===1&&n.ignoreMobileResize),"autoRefreshEvents"in n&&(nc(yn)||nc(xn,n.autoRefreshEvents||"none"),Dg=(n.autoRefreshEvents+"").indexOf("resize")===-1)},r.scrollerProxy=function(n,i){var s=$n(n),o=_e.indexOf(s),a=Ls(s);~o&&_e.splice(o,a?6:2),i&&(a?Ni.unshift(be,i,De,i,yi,i):Ni.unshift(s,i))},r.clearMatchMedia=function(n){ve.forEach(function(i){return i._ctx&&i._ctx.query===n&&i._ctx.kill(!0,!0)})},r.isInViewport=function(n,i,s){var o=(_i(n)?$n(n):n).getBoundingClientRect(),a=o[s?Ps:Is]*i||0;return s?o.right-a>0&&o.left+a<be.innerWidth:o.bottom-a>0&&o.top+a<be.innerHeight},r.positionInViewport=function(n,i,s){_i(n)&&(n=$n(n));var o=n.getBoundingClientRect(),a=o[s?Ps:Is],l=i==null?a/2:i in _c?_c[i]*a:~i.indexOf("%")?parseFloat(i)*a/100:parseFloat(i)||0;return s?(o.left+l)/be.innerWidth:(o.top+l)/be.innerHeight},r.killAll=function(n){if(ve.slice(0).forEach(function(s){return s.vars.id!=="ScrollSmoother"&&s.kill()}),n!==!0){var i=Ns.killAll||[];Ns={},i.forEach(function(s){return s()})}},r})();de.version="3.15.1";de.saveStyles=function(r){return r?Xa(r).forEach(function(t){if(t&&t.style){var e=gi.indexOf(t);e>=0&&gi.splice(e,5),gi.push(t,t.style.cssText,t.getBBox&&t.getAttribute("transform"),Ht.core.getCache(t),Qu())}}):gi};de.revert=function(r,t){return ff(!r,t)};de.create=function(r,t){return new de(r,t)};de.refresh=function(r){return r?ka(!0):(vo||de.register())&&Rs(!0)};de.update=function(r){return++_e.cache&&mr(r===!0?2:0)};de.clearScrollMemory=Xg;de.maxScroll=function(r,t){return Zi(r,t?In:ln)};de.getScrollFunc=function(r,t){return fr($n(r),t?In:ln)};de.getById=function(r){return ef[r]};de.getAll=function(){return ve.filter(function(r){return r.vars.id!=="ScrollSmoother"})};de.isScrolling=function(){return!!Ai};de.snapDirectional=uf;de.addEventListener=function(r,t){var e=Ns[r]||(Ns[r]=[]);~e.indexOf(t)||e.push(t)};de.removeEventListener=function(r,t){var e=Ns[r],n=e&&e.indexOf(t);n>=0&&e.splice(n,1)};de.batch=function(r,t){var e=[],n={},i=t.interval||.016,s=t.batchMax||1e9,o=function(c,h){var u=[],d=[],f=Ht.delayedCall(i,function(){h(u,d),u=[],d=[]}).pause();return function(g){u.length||f.restart(!0),u.push(g.trigger),d.push(g),s<=u.length&&f.progress(1)}},a;for(a in t)n[a]=a.substr(0,2)==="on"&&Nn(t[a])&&a!=="onRefreshInit"?o(a,t[a]):t[a];return Nn(s)&&(s=s(),xn(de,"refresh",function(){return s=t.batchMax()})),Xa(r).forEach(function(l){var c={};for(a in n)c[a]=n[a];c.trigger=l,e.push(de.create(c))}),e};var Cg=function(t,e,n,i){return e>i?t(i):e<0&&t(0),n>i?(i-e)/(n-e):n<0?e/(e-n):1},Ju=function r(t,e){e===!0?t.style.removeProperty("touch-action"):t.style.touchAction=e===!0?"auto":e?"pan-"+e+(sn.isTouch?" pinch-zoom":""):"none",t===yi&&r(De,e)},cc={auto:1,scroll:1},Cv=function(t){var e=t.event,n=t.target,i=t.axis,s=(e.changedTouches?e.changedTouches[0]:e).target,o=s._gsap||Ht.core.getCache(s),a=Ln(),l;if(!o._isScrollT||a-o._isScrollT>2e3){for(;s&&s!==De&&(s.scrollHeight<=s.clientHeight&&s.scrollWidth<=s.clientWidth||!(cc[(l=Ei(s)).overflowY]||cc[l.overflowX]));)s=s.parentNode;o._isScroll=s&&s!==n&&!Ls(s)&&(cc[(l=Ei(s)).overflowY]||cc[l.overflowX]),o._isScrollT=a}(o._isScroll||i==="x")&&(e.stopPropagation(),e._gsapAllow=!0)},$g=function(t,e,n,i){return sn.create({target:t,capture:!0,debounce:!1,lockAxis:!0,type:e,onWheel:i=i&&Cv,onPress:i,onDrag:i,onScroll:i,onEnable:function(){return n&&xn(Le,sn.eventTypes[0],Pg,!1,!0)},onDisable:function(){return yn(Le,sn.eventTypes[0],Pg,!0)}})},Rv=/(input|label|select|textarea)/i,Rg,Pg=function(t){var e=Rv.test(t.target.tagName);(e||Rg)&&(t._gsapAllow=!0,Rg=e)},Pv=function(t){Cs(t)||(t={}),t.preventDefault=t.isNormalizer=t.allowClicks=!0,t.type||(t.type="wheel,touch"),t.debounce=!!t.debounce,t.id=t.id||"normalizer";var e=t,n=e.normalizeScrollX,i=e.momentum,s=e.allowNestedScroll,o=e.onRelease,a,l,c=$n(t.target)||yi,h=Ht.core.globals().ScrollSmoother,u=h&&h.get(),d=Jr&&(t.content&&$n(t.content)||u&&t.content!==!1&&!u.smooth()&&u.content()),f=fr(c,ln),g=fr(c,In),_=1,m=(sn.isTouch&&be.visualViewport?be.visualViewport.scale*be.visualViewport.width:be.outerWidth)/be.innerWidth,p=0,w=Nn(i)?function(){return i(a)}:function(){return i||2.8},b,v,R=$g(c,t.type,!0,s),E=function(){return v=!1},T=$i,D=$i,M=function(){l=Zi(c,ln),D=Ba(Jr?1:0,l),n&&(T=Ba(0,Zi(c,In))),b=Ds},x=function(){d._gsap.y=Oa(parseFloat(d._gsap.y)+f.offset)+"px",d.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(d._gsap.y)+", 0, 1)",f.offset=f.cacheID=0},I=function(){if(v){requestAnimationFrame(E);var $=Oa(a.deltaY/2),tt=D(f.v-$);if(d&&tt!==f.v+f.offset){f.offset=tt-f.v;var L=Oa((parseFloat(d&&d._gsap.y)||0)-f.offset);d.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+L+", 0, 1)",d._gsap.y=L+"px",f.cacheID=_e.cache,mr()}return!0}f.offset&&x(),v=!0},U,W,X,J,H=function(){M(),U.isActive()&&U.vars.scrollY>l&&(f()>l?U.progress(1)&&f(l):U.resetTo("scrollY",l))};return d&&Ht.set(d,{y:"+=0"}),t.ignoreCheck=function(K){return Jr&&K.type==="touchmove"&&I(K)||_>1.05&&K.type!=="touchstart"||a.isGesturing||K.touches&&K.touches.length>1},t.onPress=function(){v=!1;var K=_;_=Oa((be.visualViewport&&be.visualViewport.scale||1)/m),U.pause(),K!==_&&Ju(c,_>1.01?!0:n?!1:"x"),W=g(),X=f(),M(),b=Ds},t.onRelease=t.onGestureStart=function(K,$){if(f.offset&&x(),!$)J.restart(!0);else{_e.cache++;var tt=w(),L,bt;n&&(L=g(),bt=L+tt*.05*-K.velocityX/.227,tt*=Cg(g,L,bt,Zi(c,In)),U.vars.scrollX=T(bt)),L=f(),bt=L+tt*.05*-K.velocityY/.227,tt*=Cg(f,L,bt,Zi(c,ln)),U.vars.scrollY=D(bt),U.invalidate().duration(tt).play(.01),(Jr&&U.vars.scrollY>=l||L>=l-1)&&Ht.to({},{onUpdate:H,duration:tt})}o&&o(K)},t.onWheel=function(){U._ts&&U.pause(),Ln()-p>1e3&&(b=0,p=Ln())},t.onChange=function(K,$,tt,L,bt){if(Ds!==b&&M(),$&&n&&g(T(L[2]===$?W+(K.startX-K.x):g()+$-L[1])),tt){f.offset&&x();var kt=bt[2]===tt,Kt=kt?X+K.startY-K.y:f()+tt-bt[1],j=D(Kt);kt&&Kt!==j&&(X+=j-Kt),f(j)}(tt||$)&&mr()},t.onEnable=function(){Ju(c,n?!1:"x"),de.addEventListener("refresh",H),xn(be,"resize",H),f.smooth&&(f.target.style.scrollBehavior="auto",f.smooth=g.smooth=!1),R.enable()},t.onDisable=function(){Ju(c,!0),yn(be,"resize",H),de.removeEventListener("refresh",H),R.kill()},t.lockAxis=t.lockAxis!==!1,a=new sn(t),a.iOS=Jr,Jr&&!f()&&f(1),Jr&&Ht.ticker.add($i),J=a._dc,U=Ht.to(a,{ease:"power4",paused:!0,inherit:!1,scrollX:n?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:qg(f,f(),function(){return U.pause()})},onUpdate:mr,onComplete:J.vars.onComplete}),a};de.sort=function(r){if(Nn(r))return ve.sort(r);var t=be.pageYOffset||0;return de.getAll().forEach(function(e){return e._sortY=e.trigger?t+e.trigger.getBoundingClientRect().top:e.start+be.innerHeight}),ve.sort(r||function(e,n){return(e.vars.refreshPriority||0)*-1e6+(e.vars.containerAnimation?1e6:e._sortY)-((n.vars.containerAnimation?1e6:n._sortY)+(n.vars.refreshPriority||0)*-1e6)})};de.observe=function(r){return new sn(r)};de.normalizeScroll=function(r){if(typeof r>"u")return Zn;if(r===!0&&Zn)return Zn.enable();if(r===!1){Zn&&Zn.kill(),Zn=r;return}var t=r instanceof sn?r:Pv(r);return Zn&&Zn.target===t.target&&Zn.kill(),Ls(t.target)&&(Zn=t),t};de.core={_getVelocityProp:Ql,_inputObserver:$g,_scrollers:_e,_proxies:Ni,bridge:{ss:function(){Ai||Us("scrollStart"),Ai=Ln()},ref:function(){return Dn}}};Og()&&Ht.registerPlugin(de);var Un,Kg,gr,Ji,jr,jg,To,xc,Qg=function(){return typeof window<"u"},t_=function(){return Un||Qg()&&(Un=window.gsap)&&Un.registerPlugin&&Un},e_=function(t){return typeof t=="string"},Zg=function(t){return typeof t=="function"},qa=function(t,e){var n=e==="x"?"Width":"Height",i="scroll"+n,s="client"+n;return t===gr||t===Ji||t===jr?Math.max(Ji[i],jr[i])-(gr["inner"+n]||Ji[s]||jr[s]):t[i]-t["offset"+n]},$a=function(t,e){var n="scroll"+(e==="x"?"Left":"Top");return t===gr&&(t.pageXOffset!=null?n="page"+e.toUpperCase()+"Offset":t=Ji[n]!=null?Ji:jr),function(){return t[n]}},Iv=function(t,e,n,i){if(Zg(t)&&(t=t(e,n,i)),typeof t!="object")return e_(t)&&t!=="max"&&t.charAt(1)!=="="?{x:t,y:t}:{y:t};if(t.nodeType)return{y:t,x:t};var s={},o;for(o in t)s[o]=o!=="onAutoKill"&&Zg(t[o])?t[o](e,n,i):t[o];return s},n_=function(t,e){if(t=jg(t)[0],!t||!t.getBoundingClientRect)return console.warn("scrollTo target doesn't exist. Using 0")||{x:0,y:0};var n=t.getBoundingClientRect(),i=!e||e===gr||e===jr,s=i?{top:Ji.clientTop-(gr.pageYOffset||Ji.scrollTop||jr.scrollTop||0),left:Ji.clientLeft-(gr.pageXOffset||Ji.scrollLeft||jr.scrollLeft||0)}:e.getBoundingClientRect(),o={x:n.left-s.left,y:n.top-s.top};return!i&&e&&(o.x+=$a(e,"x")(),o.y+=$a(e,"y")()),o},Jg=function(t,e,n,i,s){return!isNaN(t)&&typeof t!="object"?parseFloat(t)-s:e_(t)&&t.charAt(1)==="="?parseFloat(t.substr(2))*(t.charAt(0)==="-"?-1:1)+i-s:t==="max"?qa(e,n)-s:Math.min(qa(e,n),n_(t,e)[n]-s)},df=function(){Un=t_(),Qg()&&Un&&typeof document<"u"&&document.body&&(gr=window,jr=document.body,Ji=document.documentElement,jg=Un.utils.toArray,Un.config({autoKillThreshold:7}),To=Un.config(),Kg=1)},Os={version:"3.15.1",name:"scrollTo",rawVars:1,register:function(t){Un=t,df()},init:function(t,e,n,i,s){Kg||df();var o=this,a=Un.getProperty(t,"scrollSnapType");o.isWin=t===gr,o.target=t,o.tween=n,e=Iv(e,i,t,s),o.vars=e,o.autoKill=!!("autoKill"in e?e:To).autoKill,o.getX=$a(t,"x"),o.getY=$a(t,"y"),o.x=o.xPrev=o.getX(),o.y=o.yPrev=o.getY(),xc||(xc=Un.core.globals().ScrollTrigger),Un.getProperty(t,"scrollBehavior")==="smooth"&&Un.set(t,{scrollBehavior:"auto"}),a&&a!=="none"&&(o.snap=1,o.snapInline=t.style.scrollSnapType,t.style.scrollSnapType="none"),e.x!=null?(o.add(o,"x",o.x,Jg(e.x,t,"x",o.x,e.offsetX||0),i,s),o._props.push("scrollTo_x")):o.skipX=1,e.y!=null?(o.add(o,"y",o.y,Jg(e.y,t,"y",o.y,e.offsetY||0),i,s),o._props.push("scrollTo_y")):o.skipY=1},render:function(t,e){for(var n=e._pt,i=e.target,s=e.tween,o=e.autoKill,a=e.xPrev,l=e.yPrev,c=e.isWin,h=e.snap,u=e.snapInline,d,f,g,_,m;n;)n.r(t,n.d),n=n._next;d=c||!e.skipX?e.getX():a,f=c||!e.skipY?e.getY():l,g=f-l,_=d-a,m=To.autoKillThreshold,e.x<0&&(e.x=0),e.y<0&&(e.y=0),o&&(!e.skipX&&(_>m||_<-m)&&d<qa(i,"x")&&(e.skipX=1),!e.skipY&&(g>m||g<-m)&&f<qa(i,"y")&&(e.skipY=1),e.skipX&&e.skipY&&(s.kill(),e.vars.onAutoKill&&e.vars.onAutoKill.apply(s,e.vars.onAutoKillParams||[]))),c?gr.scrollTo(e.skipX?d:e.x,e.skipY?f:e.y):(e.skipY||(i.scrollTop=e.y),e.skipX||(i.scrollLeft=e.x)),h&&(t===1||t===0)&&(f=i.scrollTop,d=i.scrollLeft,u?i.style.scrollSnapType=u:i.style.removeProperty("scroll-snap-type"),i.scrollTop=f+1,i.scrollLeft=d+1,i.scrollTop=f,i.scrollLeft=d),e.xPrev=e.x,e.yPrev=e.y,xc&&xc.update()},kill:function(t){var e=t==="scrollTo",n=this._props.indexOf(t);return(e||t==="scrollTo_x")&&(this.skipX=1),(e||t==="scrollTo_y")&&(this.skipY=1),n>-1&&this._props.splice(n,1),!this._props.length}};Os.max=qa;Os.getOffset=n_;Os.buildGetter=$a;Os.config=function(r){To||df()||(To=Un.config());for(var t in r)To[t]=r[t]};t_()&&Un.registerPlugin(Os);var _r,Fs,_f,Mc,Za,vc,bc,Ja,Ui="transform",gf=Ui+"Origin",i_,wc=function(t){var e=t.ownerDocument||t;for(!(Ui in t.style)&&("msTransform"in t.style)&&(Ui="msTransform",gf=Ui+"Origin");e.parentNode&&(e=e.parentNode););if(Fs=window,bc=new Qr,e){_r=e,_f=e.documentElement,Mc=e.body,Ja=_r.createElementNS("http://www.w3.org/2000/svg","g"),Ja.style.transform="none";var n=e.createElement("div"),i=e.createElement("div"),s=e&&(e.body||e.firstElementChild);s&&s.appendChild&&(s.appendChild(n),n.appendChild(i),n.style.position="static",n.style.transform="translate3d(0,0,1px)",i_=i.offsetParent!==n,s.removeChild(n))}return e},Dv=function(t){for(var e,n;t&&t!==Mc;)n=t._gsap,n&&n.uncache&&n.get(t,"x"),n&&!n.scaleX&&!n.scaleY&&n.renderTransform&&(n.scaleX=n.scaleY=1e-4,n.renderTransform(1,n),e?e.push(n):e=[n]),t=t.parentNode;return e},r_=[],s_=[],Sc=function(){return Fs.pageYOffset||_r.scrollTop||_f.scrollTop||Mc.scrollTop||0},Tc=function(){return Fs.pageXOffset||_r.scrollLeft||_f.scrollLeft||Mc.scrollLeft||0},yf=function(t){return t.ownerSVGElement||((t.tagName+"").toLowerCase()==="svg"?t:null)},Lv=function r(t){if(Fs.getComputedStyle(t).position==="fixed")return!0;if(t=t.parentNode,t&&t.nodeType===1)return r(t)},pf=function r(t,e){if(t.parentNode&&(_r||wc(t))){var n=yf(t),i=n?n.getAttribute("xmlns")||"http://www.w3.org/2000/svg":"http://www.w3.org/1999/xhtml",s=n?e?"rect":"g":"div",o=e!==2?0:100,a=e===3?100:0,l={position:"absolute",display:"block",pointerEvents:"none",margin:"0",padding:"0"},c=_r.createElementNS?_r.createElementNS(i.replace(/^https/,"http"),s):_r.createElement(s);return e&&(n?(vc||(vc=r(t)),c.setAttribute("width",.01),c.setAttribute("height",.01),c.setAttribute("transform","translate("+o+","+a+")"),c.setAttribute("fill","transparent"),vc.appendChild(c)):(Za||(Za=r(t),Object.assign(Za.style,l)),Object.assign(c.style,l,{width:"0.1px",height:"0.1px",top:a+"px",left:o+"px"}),Za.appendChild(c))),c}throw"Need document and parent."},Nv=function(t){for(var e=new Qr,n=0;n<t.numberOfItems;n++)e.multiply(t.getItem(n).matrix);return e},xf=function(t){var e=t.getCTM(),n;return e||(n=t.style[Ui],t.style[Ui]="none",t.appendChild(Ja),e=Ja.getCTM(),t.removeChild(Ja),n?t.style[Ui]=n:t.style.removeProperty(Ui.replace(/([A-Z])/g,"-$1").toLowerCase())),e||bc.clone()},Uv=function(t,e){var n=yf(t),i=t===n,s=n?r_:s_,o=t.parentNode,a=o&&!n&&o.shadowRoot&&o.shadowRoot.appendChild?o.shadowRoot:o,l,c,h,u,d,f;if(t===Fs)return t;if(s.length||s.push(pf(t,1),pf(t,2),pf(t,3)),l=n?vc:Za,n)i?(h=xf(t),u=-h.e/h.a,d=-h.f/h.d,c=bc):t.getBBox?(h=t.getBBox(),c=t.transform?t.transform.baseVal:{},c=c.numberOfItems?c.numberOfItems>1?Nv(c):c.getItem(0).matrix:bc,u=c.a*h.x+c.c*h.y,d=c.b*h.x+c.d*h.y):(c=new Qr,u=d=0),e&&t.tagName.toLowerCase()==="g"&&(u=d=0),(i||!t.getBoundingClientRect().width?n:o).appendChild(l),l.setAttribute("transform","matrix("+c.a+","+c.b+","+c.c+","+c.d+","+(c.e+u)+","+(c.f+d)+")");else{if(u=d=0,i_)for(c=t.offsetParent,h=t;h&&(h=h.parentNode)&&h!==c&&h.parentNode;)(Fs.getComputedStyle(h)[Ui]+"").length>4&&(u=h.offsetLeft,d=h.offsetTop,h=0);if(f=Fs.getComputedStyle(t),f.position!=="absolute"&&f.position!=="fixed")for(c=t.offsetParent;o&&o!==c;)u+=o.scrollLeft||0,d+=o.scrollTop||0,o=o.parentNode;h=l.style,h.top=t.offsetTop-d+"px",h.left=t.offsetLeft-u+"px",h[Ui]=f[Ui],h[gf]=f[gf],h.position=f.position==="fixed"?"fixed":"absolute",a.appendChild(l)}return l},mf=function(t,e,n,i,s,o,a){return t.a=e,t.b=n,t.c=i,t.d=s,t.e=o,t.f=a,t},Qr=(function(){function r(e,n,i,s,o,a){e===void 0&&(e=1),n===void 0&&(n=0),i===void 0&&(i=0),s===void 0&&(s=1),o===void 0&&(o=0),a===void 0&&(a=0),mf(this,e,n,i,s,o,a)}var t=r.prototype;return t.inverse=function(){var n=this.a,i=this.b,s=this.c,o=this.d,a=this.e,l=this.f,c=n*o-i*s||1e-10;return mf(this,o/c,-i/c,-s/c,n/c,(s*l-o*a)/c,-(n*l-i*a)/c)},t.multiply=function(n){var i=this.a,s=this.b,o=this.c,a=this.d,l=this.e,c=this.f,h=n.a,u=n.c,d=n.b,f=n.d,g=n.e,_=n.f;return mf(this,h*i+d*o,h*s+d*a,u*i+f*o,u*s+f*a,l+g*i+_*o,c+g*s+_*a)},t.clone=function(){return new r(this.a,this.b,this.c,this.d,this.e,this.f)},t.equals=function(n){var i=this.a,s=this.b,o=this.c,a=this.d,l=this.e,c=this.f;return i===n.a&&s===n.b&&o===n.c&&a===n.d&&l===n.e&&c===n.f},t.apply=function(n,i){i===void 0&&(i={});var s=n.x,o=n.y,a=this.a,l=this.b,c=this.c,h=this.d,u=this.e,d=this.f;return i.x=s*a+o*c+u||0,i.y=s*l+o*h+d||0,i},r})();function Oi(r,t,e,n){if(!r||!r.parentNode||(_r||wc(r)).documentElement===r)return new Qr;var i=Dv(r),s=yf(r),o=s?r_:s_,a=Uv(r,e),l=o[0].getBoundingClientRect(),c=o[1].getBoundingClientRect(),h=o[2].getBoundingClientRect(),u=a.parentNode,d=!n&&Lv(r),f=new Qr((c.left-l.left)/100,(c.top-l.top)/100,(h.left-l.left)/100,(h.top-l.top)/100,l.left+(d?0:Tc()),l.top+(d?0:Sc()));if(u.removeChild(a),i)for(l=i.length;l--;)c=i[l],c.scaleX=c.scaleY=0,c.renderTransform(1,c);return t?f.inverse():f}var Ov=1,Ro,En,Xe,Ka,ts,yr,Ef,o_=function(t,e){return t.actions.forEach(function(n){return n.vars[e]&&n.vars[e](n)})},Af={},a_=180/Math.PI,Fv=Math.PI/180,Cc={},l_={},Ic={},Rf=function(t){return typeof t=="string"?t.split(" ").join("").split(","):t},kv=Rf("onStart,onUpdate,onComplete,onReverseComplete,onInterrupt"),Dc=Rf("transform,transformOrigin,width,height,position,top,left,opacity,zIndex,maxWidth,maxHeight,minWidth,minHeight"),ja=function(t){return Ro(t)[0]||console.warn("Element not found:",t)},Eo=function(t){return Math.round(t*1e4)/1e4||0},vf=function(t,e,n){return t.forEach(function(i){return i.classList[n](e)})},c_={zIndex:1,kill:1,simple:1,spin:1,clearProps:1,targets:1,toggleClass:1,onComplete:1,onUpdate:1,onInterrupt:1,onStart:1,delay:1,repeat:1,repeatDelay:1,yoyo:1,scale:1,fade:1,absolute:1,props:1,onEnter:1,onLeave:1,custom:1,paused:1,nested:1,prune:1,absoluteOnLeave:1,scrollTrigger:1},m_={zIndex:1,simple:1,clearProps:1,scale:1,absolute:1,fitChild:1,getVars:1,props:1},g_=function(t){return t.replace(/([A-Z])/g,"-$1").toLowerCase()},Ao=function(t,e){var n={},i;for(i in t)e[i]||(n[i]=t[i]);return n},Pf={},__=function(t){var e=Pf[t]=Rf(t);return Ic[t]=e.concat(Dc),e},Bv=function(t){var e=t._gsap||En.core.getCache(t);return e.gmCache===En.ticker.frame?e.gMatrix:(e.gmCache=En.ticker.frame,e.gMatrix=Oi(t,!0,!1,!0))},zv=function r(t,e,n){n===void 0&&(n=0);for(var i=t.parentNode,s=1e3*Math.pow(10,n)*(e?-1:1),o=e?-s*900:0;t;)o+=s,t=t.previousSibling;return i?o+r(i,e,n+1):o},Rc=function(t,e,n){return t.forEach(function(i){return i.d=zv(n?i.element:i.t,e)}),t.sort(function(i,s){return i.d-s.d}),t},Qa=function(t,e){for(var n=t.element.style,i=t.css=t.css||[],s=e.length,o,a;s--;)o=e[s],a=n[o]||n.getPropertyValue(o),i.push(a?o:l_[o]||(l_[o]=g_(o)),a);return n},Pc=function(t){var e=t.css,n=t.element.style,i=0;for(t.cache.uncache=1;i<e.length;i+=2)e[i+1]?n[e[i]]=e[i+1]:n.removeProperty(e[i]);!e[e.indexOf("transform")+1]&&n.translate&&(n.removeProperty("translate"),n.removeProperty("scale"),n.removeProperty("rotate"))},h_=function(t,e){t.forEach(function(n){return n.a.cache.uncache=1}),e||t.finalStates.forEach(Pc)},bf="paddingTop,paddingRight,paddingBottom,paddingLeft,gridArea,transition".split(","),If=function(t,e,n){var i=t.element,s=t.width,o=t.height,a=t.uncache,l=t.getProp,c=i.style,h=4,u,d,f;if(typeof e!="object"&&(e=t),Xe&&n!==1)return Xe._abs.push({t:i,b:t,a:t,sd:0}),Xe._final.push(function(){return(t.cache.uncache=1)&&Pc(t)}),i;for(d=l("display")==="none",(!t.isVisible||d)&&(d&&(Qa(t,["display"]).display=e.display),t.matrix=e.matrix,t.width=s=t.width||e.width,t.height=o=t.height||e.height),Qa(t,bf),f=window.getComputedStyle(i);h--;)c[bf[h]]=f[bf[h]];if(c.gridArea="1 / 1 / 1 / 1",c.transition="none",c.position="absolute",c.width=s+"px",c.height=o+"px",c.top||(c.top="0px"),c.left||(c.left="0px"),a)u=new ks(i);else if(u=Ao(t,Cc),u.position="absolute",t.simple){var g=i.getBoundingClientRect();u.matrix=new Qr(1,0,0,1,g.left+Tc(),g.top+Sc())}else u.matrix=Oi(i,!1,!1,!0);return u=Co(u,t,!0),t.x=yr(u.x,.01),t.y=yr(u.y,.01),i},u_=function(t,e){return e!==!0&&(e=Ro(e),t=t.filter(function(n){if(e.indexOf((n.sd<0?n.b:n.a).element)!==-1)return!0;n.t._gsap.renderTransform(1),n.b.isVisible&&(n.t.style.width=n.b.width+"px",n.t.style.height=n.b.height+"px")})),t},y_=function(t){return Rc(t,!0).forEach(function(e){return(e.a.isVisible||e.b.isVisible)&&If(e.sd<0?e.b:e.a,e.b,1)})},Vv=function(t,e){return e&&t.idLookup[Cf(e).id]||t.elementStates[0]},Cf=function(t,e,n,i){return t instanceof ks?t:t instanceof Fi?Vv(t,i):new ks(typeof t=="string"?ja(t)||console.warn(t+" not found"):t,e,n)},Hv=function(t,e){for(var n=En.getProperty(t.element,null,"native"),i=t.props={},s=e.length;s--;)i[e[s]]=(n(e[s])+"").trim();return i.zIndex&&(i.zIndex=parseFloat(i.zIndex)||0),t},x_=function(t,e){var n=t.style||t,i;for(i in e)n[i]=e[i]},Gv=function(t){var e=t.getAttribute("data-flip-id");return e||t.setAttribute("data-flip-id",e="auto-"+Ov++),e},v_=function(t){return t.map(function(e){return e.element})},f_=function(t,e,n){return t&&e.length&&n.add(t(v_(e),n,new Fi(e,0,!0)),0)},Co=function(t,e,n,i,s,o){var a=t.element,l=t.cache,c=t.parent,h=t.x,u=t.y,d=e.width,f=e.height,g=e.scaleX,_=e.scaleY,m=e.rotation,p=e.bounds,w=o&&Ef&&Ef(a,"transform,width,height"),b=t,v=e.matrix,R=v.e,E=v.f,T=t.bounds.width!==p.width||t.bounds.height!==p.height||t.scaleX!==g||t.scaleY!==_||t.rotation!==m,D=!T&&t.simple&&e.simple&&!s,M,x,I,U,W,X,J;return D||!c?(g=_=1,m=M=0):(W=Bv(c),X=W.clone().multiply(e.ctm?e.matrix.clone().multiply(e.ctm):e.matrix),m=Eo(Math.atan2(X.b,X.a)*a_),M=Eo(Math.atan2(X.c,X.d)*a_+m)%360,g=Math.sqrt(Math.pow(X.a,2)+Math.pow(X.b,2)),_=Math.sqrt(Math.pow(X.c,2)+Math.pow(X.d,2))*Math.cos(M*Fv),s&&(s=Ro(s)[0],U=En.getProperty(s),J=s.getBBox&&typeof s.getBBox=="function"&&s.getBBox(),b={scaleX:U("scaleX"),scaleY:U("scaleY"),width:J?J.width:Math.ceil(parseFloat(U("width","px"))),height:J?J.height:parseFloat(U("height","px"))}),l.rotation=m+"deg",l.skewX=M+"deg"),n?(g*=d===b.width||!b.width?1:d/b.width,_*=f===b.height||!b.height?1:f/b.height,l.scaleX=g,l.scaleY=_):(d=yr(d*g/b.scaleX,0),f=yr(f*_/b.scaleY,0),a.style.width=d+"px",a.style.height=f+"px"),i&&x_(a,e.props),D||!c?(h+=R-t.matrix.e,u+=E-t.matrix.f):T||c!==e.parent?(l.x=h+"px",l.y=u+"px",l.renderTransform(1,l),X=Oi(s||a,!1,!1,!0),x=W.apply({x:X.e,y:X.f}),I=W.apply({x:R,y:E}),h+=I.x-x.x,u+=I.y-x.y):(W.e=W.f=0,I=W.apply({x:R-t.matrix.e,y:E-t.matrix.f}),h+=I.x,u+=I.y),h=yr(h,.02),u=yr(u,.02),o&&!(o instanceof ks)?w&&w.revert():(l.x=h+"px",l.y=u+"px",l.renderTransform(1,l)),o&&(o.x=h,o.y=u,o.rotation=m,o.skewX=M,n?(o.scaleX=g,o.scaleY=_):(o.width=d,o.height=f)),o||l},Mf=function(t,e){return t instanceof Fi?t:new Fi(t,e)},b_=function(t,e,n){var i=t.idLookup[n],s=t.alt[n];return s.isVisible&&(!(e.getElementState(s.element)||s).isVisible||!i.isVisible)?s:i},wf=[],Sf="width,height,overflowX,overflowY".split(","),Ec,d_=function(t){if(t!==Ec){var e=ts.style,n=ts.clientWidth===window.outerWidth,i=ts.clientHeight===window.outerHeight,s=4;if(t&&(n||i)){for(;s--;)wf[s]=e[Sf[s]];n&&(e.width=ts.clientWidth+"px",e.overflowY="hidden"),i&&(e.height=ts.clientHeight+"px",e.overflowX="hidden"),Ec=t}else if(Ec){for(;s--;)wf[s]?e[Sf[s]]=wf[s]:e.removeProperty(g_(Sf[s]));Ec=t}}},p_=function(t,e){for(var n=0;n<t.length;n+=3)En.set(t[n],{clearProps:!0}),t[n].setAttribute("style",t[n+e]),t[n]._gsap.gmCache=-1},Tf=function(t,e,n,i){t instanceof Fi&&e instanceof Fi||console.warn("Not a valid state object."),n=n||{};var s=n,o=s.clearProps,a=s.onEnter,l=s.onLeave,c=s.absolute,h=s.absoluteOnLeave,u=s.custom,d=s.delay,f=s.paused,g=s.repeat,_=s.repeatDelay,m=s.yoyo,p=s.toggleClass,w=s.nested,b=s.zIndex,v=s.scale,R=s.fade,E=s.stagger,T=s.spin,D=s.prune,M=s.scrollTrigger,x=("props"in n?n:t).props,I=Ao(n,c_),U=En.timeline({delay:d,paused:f,repeat:g,repeatDelay:_,yoyo:m,scrollTrigger:M,data:"isFlip"}),W=I,X=[],J=[],H=[],K=[],$=T===!0?1:T||0,tt=typeof T=="function"?T:function(){return $},L=t.interrupted||e.interrupted,bt=U[i!==1?"to":"from"],kt,Kt,j,at,ut,st,Et,Dt,Zt,Yt,Ut,Bt,O,se;for(Kt in e.idLookup)Ut=e.alt[Kt]?b_(e,t,Kt):e.idLookup[Kt],ut=Ut.element,Yt=t.idLookup[Kt],t.alt[Kt]&&ut===Yt.element&&(t.alt[Kt].isVisible||!Ut.isVisible)&&(Yt=t.alt[Kt]),Yt?(st={t:ut,b:Yt,a:Ut,sd:Yt.element===ut?0:Ut.isVisible?1:-1},H.push(st),st.sd&&(st.sd<0&&(st.b=Ut,st.a=Yt),L&&Qa(st.b,x?Ic[x]:Dc),R&&H.push(st.swap={t:Yt.element,b:st.b,a:st.a,sd:-st.sd,swap:st})),ut._flip=Yt.element._flip=Xe?Xe.timeline:U):Ut.isVisible&&(H.push({t:ut,b:Ao(Ut,{isVisible:1}),a:Ut,sd:0,entering:1}),ut._flip=Xe?Xe.timeline:U);if(x&&(Pf[x]||__(x)).forEach(function(Rt){return I[Rt]=function(ee){return H[ee].a.props[Rt]}}),H.finalStates=Zt=[],Bt=function(){Rc(H),d_(!0);var ee=[];for(at=0;at<H.length;at++)st=H[at],O=st.a,se=st.b,D&&!O.isDifferent(se)&&!st.entering?H.splice(at--,1):(ut=st.t,w&&!(st.sd<0)&&at&&(O=st.a=O.clone({matrix:Oi(ut,!1,!1,!0)})),se.isVisible&&O.isVisible?(st.sd<0?(w&&p_(ee,1),Et=new ks(ut,x,t.simple),Co(Et,O,v,0,0,Et),Et.matrix=Oi(ut,!1,!1,!0),Et.bounds=ut.getBoundingClientRect(),Et.css=st.b.css,st.a=O=Et,R&&(ut.style.opacity=L?se.opacity:O.opacity),E&&K.push(ut),w&&(p_(ee,2),ee.push(ut,ut.getAttribute("style")))):st.sd>0&&R&&(ut.style.opacity=L?O.opacity-se.opacity:"0"),Co(O,se,v,x),w&&st.sd<0&&ee.push(ut.getAttribute("style"))):se.isVisible!==O.isVisible&&(se.isVisible?O.isVisible||(se.css=O.css,J.push(se),H.splice(at--,1),c&&w&&Co(O,se,v,x)):(O.isVisible&&X.push(O),H.splice(at--,1))),v||(ut.style.maxWidth=Math.max(O.width,se.width)+"px",ut.style.maxHeight=Math.max(O.height,se.height)+"px",ut.style.minWidth=Math.min(O.width,se.width)+"px",ut.style.minHeight=Math.min(O.height,se.height)+"px"),w&&p&&ut.classList.add(p)),Zt.push(O);var Lt;if(p&&(Lt=Zt.map(function(k){return k.element}),w&&Lt.forEach(function(k){return k.classList.remove(p)})),d_(!1),v?(I.scaleX=function(k){return H[k].a.scaleX},I.scaleY=function(k){return H[k].a.scaleY}):(I.width=function(k){return H[k].a.width+"px"},I.height=function(k){return H[k].a.height+"px"},I.autoRound=n.autoRound||!1),I.x=function(k){return H[k].a.x+"px"},I.y=function(k){return H[k].a.y+"px"},I.rotation=function(k){return H[k].a.rotation+(T?tt(k,Dt[k],Dt)*360:0)},I.skewX=function(k){return H[k].a.skewX},Dt=H.map(function(k){return k.t}),(b||b===0)&&(I.modifiers={zIndex:function(){return b}},I.zIndex=b,I.immediateRender=n.immediateRender!==!1),R&&(I.opacity=function(k){return H[k].sd<0?0:H[k].sd>0?H[k].a.opacity:"+=0"}),K.length){E=En.utils.distribute(E);var C=Dt.slice(K.length);I.stagger=function(k,nt){return E(~K.indexOf(nt)?Dt.indexOf(H[k].swap.t):k,nt,C)}}if(kv.forEach(function(k){return n[k]&&U.eventCallback(k,n[k],n[k+"Params"])}),u&&Dt.length){W=Ao(I,c_),"scale"in u&&(u.scaleX=u.scaleY=u.scale,delete u.scale);for(Kt in u)kt=Ao(u[Kt],m_),kt[Kt]=I[Kt],!("duration"in kt)&&"duration"in I&&(kt.duration=I.duration),kt.stagger=I.stagger,bt.call(U,Dt,kt,0),delete W[Kt]}(Dt.length||J.length||X.length)&&(p&&U.add(function(){return vf(Lt,p,U._zTime<0?"remove":"add")},0)&&!f&&vf(Lt,p,"add"),Dt.length&&bt.call(U,Dt,W,0)),f_(a,X,U),f_(l,J,U);var S=Xe&&Xe.timeline;S&&(S.add(U,0),Xe._final.push(function(){return h_(H,!o)})),j=U.duration(),U.call(function(){var k=U.time()>=j;k&&!S&&h_(H,!o),p&&vf(Lt,p,k?"remove":"add")})},h&&(c=H.filter(function(Rt){return!Rt.sd&&!Rt.a.isVisible&&Rt.b.isVisible}).map(function(Rt){return Rt.a.element})),Xe){var qt;c&&(qt=Xe._abs).push.apply(qt,u_(H,c)),Xe._run.push(Bt)}else c&&y_(u_(H,c)),Bt();var q=Xe?Xe.timeline:U;return q.revert=function(){return Df(q,1,1)},q},Wv=function r(t){t.vars.onInterrupt&&t.vars.onInterrupt.apply(t,t.vars.onInterruptParams||[]),t.getChildren(!0,!1,!0).forEach(r)},Df=function(t,e,n){if(t&&t.progress()<1&&(!t.paused()||n))return e&&(Wv(t),e<2&&t.progress(1),t.kill()),!0},Ac=function(t){for(var e=t.idLookup={},n=t.alt={},i=t.elementStates,s=i.length,o;s--;)o=i[s],e[o.id]?n[o.id]=o:e[o.id]=o},Fi=(function(){function r(e,n,i){if(this.props=n&&n.props,this.simple=!!(n&&n.simple),i)this.targets=v_(e),this.elementStates=e,Ac(this);else{this.targets=Ro(e);var s=n&&(n.kill===!1||n.batch&&!n.kill);Xe&&!s&&Xe._kill.push(this),this.update(s||!!Xe)}}var t=r.prototype;return t.update=function(n){var i=this;return this.elementStates=this.targets.map(function(s){return new ks(s,i.props,i.simple)}),Ac(this),this.interrupt(n),this.recordInlineStyles(),this},t.clear=function(){return this.targets.length=this.elementStates.length=0,Ac(this),this},t.fit=function(n,i,s){for(var o=Rc(this.elementStates.slice(0),!1,!0),a=(n||this).idLookup,l=0,c,h;l<o.length;l++)c=o[l],s&&(c.matrix=Oi(c.element,!1,!1,!0)),h=a[c.id],h&&Co(c,h,i,!0,0,c),c.matrix=Oi(c.element,!1,!1,!0);return this},t.getProperty=function(n,i){var s=this.getElementState(n)||Cc;return(i in s?s:s.props||Cc)[i]},t.add=function(n){for(var i=n.targets.length,s=this.idLookup,o=this.alt,a,l,c;i--;)l=n.elementStates[i],c=s[l.id],c&&(l.element===c.element||o[l.id]&&o[l.id].element===l.element)?(a=this.elementStates.indexOf(l.element===c.element?c:o[l.id]),this.targets.splice(a,1,n.targets[i]),this.elementStates.splice(a,1,l)):(this.targets.push(n.targets[i]),this.elementStates.push(l));return n.interrupted&&(this.interrupted=!0),n.simple||(this.simple=!1),Ac(this),this},t.compare=function(n){var i=n.idLookup,s=this.idLookup,o=[],a=[],l=[],c=[],h=[],u=n.alt,d=this.alt,f=function(D,M,x){return(D.isVisible!==M.isVisible?D.isVisible?l:c:D.isVisible?a:o).push(x)&&h.push(x)},g=function(D,M,x){return h.indexOf(x)<0&&f(D,M,x)},_,m,p,w,b,v,R,E;for(p in i)b=u[p],v=d[p],_=b?b_(n,this,p):i[p],w=_.element,m=s[p],v?(E=m.isVisible||!v.isVisible&&w===m.element?m:v,R=b&&!_.isVisible&&!b.isVisible&&E.element===b.element?b:_,R.isVisible&&E.isVisible&&R.element!==E.element?((R.isDifferent(E)?a:o).push(R.element,E.element),h.push(R.element,E.element)):f(R,E,R.element),b&&R.element===b.element&&(b=i[p]),g(R.element!==m.element&&b?b:R,m,m.element),g(b&&b.element===v.element?b:R,v,v.element),b&&g(b,v.element===b.element?v:m,b.element)):(m?m.isDifferent(_)?f(_,m,w):o.push(w):l.push(w),b&&g(b,m,b.element));for(p in s)i[p]||(c.push(s[p].element),d[p]&&c.push(d[p].element));return{changed:a,unchanged:o,enter:l,leave:c}},t.recordInlineStyles=function(){for(var n=Ic[this.props]||Dc,i=this.elementStates.length;i--;)Qa(this.elementStates[i],n)},t.interrupt=function(n){var i=this,s=[];this.targets.forEach(function(o){var a=o._flip,l=Df(a,n?0:1);n&&l&&s.indexOf(a)<0&&a.add(function(){return i.updateVisibility()}),l&&s.push(a)}),!n&&s.length&&this.updateVisibility(),this.interrupted||(this.interrupted=!!s.length)},t.updateVisibility=function(){this.elementStates.forEach(function(n){var i=n.element.getBoundingClientRect();n.isVisible=!!(i.width||i.height||i.top||i.left),n.uncache=1})},t.getElementState=function(n){return this.elementStates[this.targets.indexOf(ja(n))]},t.makeAbsolute=function(){return Rc(this.elementStates.slice(0),!0,!0).map(If)},r})(),ks=(function(){function r(e,n,i){e instanceof r?Object.assign(this,e,n||{}):(this.element=e,this.update(n,i))}var t=r.prototype;return t.isDifferent=function(n){var i=this.bounds,s=n.bounds;return i.top!==s.top||i.left!==s.left||i.width!==s.width||i.height!==s.height||!this.matrix.equals(n.matrix)||this.opacity!==n.opacity||this.props&&n.props&&JSON.stringify(this.props)!==JSON.stringify(n.props)},t.clone=function(n){return new r(this,n)},t.update=function(n,i){var s=this,o=s.element,a=En.getProperty(o),l=En.core.getCache(o),c=o.getBoundingClientRect(),h=o.getBBox&&typeof o.getBBox=="function"&&o.nodeName.toLowerCase()!=="svg"&&o.getBBox(),u=i?new Qr(1,0,0,1,c.left+Tc(),c.top+Sc()):Oi(o,!1,!1,!0);l.uncache=1,s.getProp=a,s.element=o,s.id=Gv(o),s.matrix=u,s.cache=l,s.bounds=c,s.isVisible=!!(c.width||c.height||c.left||c.top),s.display=a("display"),s.position=a("position"),s.parent=o.parentNode,s.x=a("x","px"),s.y=a("y","px"),s.scaleX=l.scaleX,s.scaleY=l.scaleY,s.rotation=a("rotation"),s.skewX=a("skewX"),s.opacity=a("opacity"),s.width=h?h.width:yr(a("width","px"),.04),s.height=h?h.height:yr(a("height","px"),.04),n&&Hv(s,Pf[n]||__(n)),s.ctm=o.getCTM&&o.nodeName.toLowerCase()==="svg"&&xf(o).inverse(),s.simple=i||Eo(u.a)===1&&!Eo(u.b)&&!Eo(u.c)&&Eo(u.d)===1,s.uncache=0},r})(),Xv=(function(){function r(e,n){this.vars=e,this.batch=n,this.states=[],this.timeline=n.timeline}var t=r.prototype;return t.getStateById=function(n){for(var i=this.states.length;i--;)if(this.states[i].idLookup[n])return this.states[i]},t.kill=function(){this.batch.remove(this)},r})(),Yv=(function(){function r(e){this.id=e,this.actions=[],this._kill=[],this._final=[],this._abs=[],this._run=[],this.data={},this.state=new Fi,this.timeline=En.timeline()}var t=r.prototype;return t.add=function(n){var i=this.actions.filter(function(s){return s.vars===n});return i.length?i[0]:(i=new Xv(typeof n=="function"?{animate:n}:n,this),this.actions.push(i),i)},t.remove=function(n){var i=this.actions.indexOf(n);return i>=0&&this.actions.splice(i,1),this},t.getState=function(n){var i=this,s=Xe,o=Ka;return Xe=this,this.state.clear(),this._kill.length=0,this.actions.forEach(function(a){a.vars.getState&&(a.states.length=0,Ka=a,a.state=a.vars.getState(a)),n&&a.states.forEach(function(l){return i.state.add(l)})}),Ka=o,Xe=s,this.killConflicts(),this},t.animate=function(){var n=this,i=Xe,s=this.timeline,o=this.actions.length,a,l;for(Xe=this,s.clear(),this._abs.length=this._final.length=this._run.length=0,this.actions.forEach(function(c){c.vars.animate&&c.vars.animate(c);var h=c.vars.onEnter,u=c.vars.onLeave,d=c.targets,f,g;d&&d.length&&(h||u)&&(f=new Fi,c.states.forEach(function(_){return f.add(_)}),g=f.compare(Ki.getState(d)),g.enter.length&&h&&h(g.enter),g.leave.length&&u&&u(g.leave))}),y_(this._abs),this._run.forEach(function(c){return c()}),l=s.duration(),a=this._final.slice(0),s.add(function(){l<=s.time()&&(a.forEach(function(c){return c()}),o_(n,"onComplete"))}),Xe=i;o--;)this.actions[o].vars.once&&this.actions[o].kill();return o_(this,"onStart"),s.restart(),this},t.loadState=function(n){n||(n=function(){return 0});var i=[];return this.actions.forEach(function(s){if(s.vars.loadState){var o,a=function l(c){c&&(s.targets=c),o=i.indexOf(l),~o&&(i.splice(o,1),i.length||n())};i.push(a),s.vars.loadState(a)}}),i.length||n(),this},t.setState=function(){return this.actions.forEach(function(n){return n.targets=n.vars.setState&&n.vars.setState(n)}),this},t.killConflicts=function(n){return this.state.interrupt(n),this._kill.forEach(function(i){return i.interrupt(n)}),this},t.run=function(n,i){var s=this;return this!==Xe&&(n||this.getState(i),this.loadState(function(){s._killed||(s.setState(),s.animate())})),this},t.clear=function(n){this.state.clear(),n||(this.actions.length=0)},t.getStateById=function(n){for(var i=this.actions.length,s;i--;)if(s=this.actions[i].getStateById(n),s)return s;return this.state.idLookup[n]&&this.state},t.kill=function(){this._killed=1,this.clear(),delete Af[this.id]},r})(),Ki=(function(){function r(){}return r.getState=function(e,n){var i=Mf(e,n);return Ka&&Ka.states.push(i),n&&n.batch&&r.batch(n.batch).state.add(i),i},r.from=function(e,n){return n=n||{},"clearProps"in n||(n.clearProps=!0),Tf(e,Mf(n.targets||e.targets,{props:n.props||e.props,simple:n.simple,kill:!!n.kill}),n,-1)},r.to=function(e,n){return Tf(e,Mf(n.targets||e.targets,{props:n.props||e.props,simple:n.simple,kill:!!n.kill}),n,1)},r.fromTo=function(e,n,i){return Tf(e,n,i)},r.fit=function(e,n,i){var s=i?Ao(i,m_):{},o=i||s,a=o.absolute,l=o.scale,c=o.getVars,h=o.props,u=o.runBackwards,d=o.onComplete,f=o.simple,g=i&&i.fitChild&&ja(i.fitChild),_=Cf(n,h,f,e),m=Cf(e,0,f,_),p=h?Ic[h]:Dc,w=En.context();return h&&x_(s,_.props),Qa(m,p),u&&("immediateRender"in s||(s.immediateRender=!0),s.onComplete=function(){Pc(m),d&&d.apply(this,arguments)}),a&&If(m,_),s=Co(m,_,l||g,!s.duration&&h,g,s.duration||c?s:0),typeof i=="object"&&"zIndex"in i&&(s.zIndex=i.zIndex),w&&!c&&w.add(function(){return function(){return Pc(m)}}),c?s:s.duration?En.to(m.element,s):null},r.makeAbsolute=function(e,n){return(e instanceof Fi?e:new Fi(e,n)).makeAbsolute()},r.batch=function(e){return e||(e="default"),Af[e]||(Af[e]=new Yv(e))},r.killFlipsOf=function(e,n){(e instanceof Fi?e.targets:Ro(e)).forEach(function(i){return i&&Df(i._flip,n!==!1?1:2)})},r.isFlipping=function(e){var n=r.getByTarget(e);return!!n&&n.isActive()},r.getByTarget=function(e){return(ja(e)||Cc)._flip},r.getElementState=function(e,n){return new ks(ja(e),n)},r.convertCoordinates=function(e,n,i){var s=Oi(n,!0,!0).multiply(Oi(e));return i?s.apply(i):s},r.register=function(e){if(ts=typeof document<"u"&&document.body,ts){En=e,wc(ts),Ro=En.utils.toArray,Ef=En.core.getStyleSaver;var n=En.utils.snap(.1);yr=function(s,o){return n(parseFloat(s)+o)}}},r})();Ki.version="3.15.1";typeof window<"u"&&window.gsap&&window.gsap.registerPlugin(Ki);var ji,Uf,qv,Oc,C_,R_,M_,Nf,P_,I_=function(){return typeof window<"u"},D_=function(){return ji||I_()&&(ji=window.gsap)&&ji.registerPlugin&&ji},$v=/[-+=\.]*\d+[\.e\-\+]*\d*[e\-\+]*\d*/gi,Lf={rect:["width","height"],circle:["r","r"],ellipse:["rx","ry"],line:["x2","y2"]},Bs=function(t){return Math.round(t*1e4)/1e4},xr=function(t){return parseFloat(t)||0},w_=function(t,e){var n=xr(t);return~t.indexOf("%")?n/100*e:n},Lc=function(t,e){return xr(t.getAttribute(e))},Nc=Math.sqrt,S_=function(t,e,n,i,s,o){return Nc(Math.pow((xr(n)-xr(t))*s,2)+Math.pow((xr(i)-xr(e))*o,2))},T_=function(t){return console.warn(t)},L_=function(t){return t.getAttribute("vector-effect")==="non-scaling-stroke"},Zv=1,Jv=function(t,e,n){var i=t.indexOf(" "),s,o;return i<0?(s=n!==void 0?n+"":t,o=t):(s=t.substr(0,i),o=t.substr(i+1)),s=w_(s,e),o=w_(o,e),s>o?[o,s]:[s,o]},Uc=function(t){if(t=Uf(t)[0],!t)return 0;var e=t.tagName.toLowerCase(),n=t.style,i=1,s=1,o,a,l,c,h,u,d;L_(t)&&(s=t.getScreenCTM(),i=Nc(s.a*s.a+s.b*s.b),s=Nc(s.d*s.d+s.c*s.c));try{a=t.getBBox()}catch{T_("Some browsers won't measure invisible elements (like display:none or masks inside defs).")}var f=a||{x:0,y:0,width:0,height:0},g=f.x,_=f.y,m=f.width,p=f.height;if((!a||!m&&!p)&&Lf[e]&&(m=Lc(t,Lf[e][0]),p=Lc(t,Lf[e][1]),e!=="rect"&&e!=="line"&&(m*=2,p*=2),e==="line"&&(g=Lc(t,"x1"),_=Lc(t,"y1"),m=Math.abs(m-g),p=Math.abs(p-_))),e==="path")c=n.strokeDasharray,n.strokeDasharray="none",o=t.getTotalLength()||0,Bs(i)!==Bs(s)&&!M_&&(M_=1)&&T_("Warning: <path> length cannot be measured when vector-effect is non-scaling-stroke and the element isn't proportionally scaled."),o*=(i+s)/2,n.strokeDasharray=c;else if(e==="rect")o=m*2*i+p*2*s;else if(e==="line")o=S_(g,_,g+m,_+p,i,s);else if(e==="polyline"||e==="polygon")for(l=t.getAttribute("points").match($v)||[],e==="polygon"&&l.push(l[0],l[1]),o=0,h=2;h<l.length;h+=2)o+=S_(l[h-2],l[h-1],l[h],l[h+1],i,s)||0;else(e==="circle"||e==="ellipse")&&(u=m/2*i,d=p/2*s,o=Math.PI*(3*(u+d)-Nc((3*u+d)*(u+3*d))));return o||0},E_=function(t,e){if(t=Uf(t)[0],!t)return[0,0];e||(e=Uc(t)+1);var n=Oc.getComputedStyle(t),i=n.strokeDasharray||"",s=xr(n.strokeDashoffset),o=i.indexOf(",");return o<0&&(o=i.indexOf(" ")),i=o<0?e:xr(i.substr(0,o)),i>e&&(i=e),[-s||0,i-s||0]},A_=function(){I_()&&(qv=document,Oc=window,R_=ji=D_(),Uf=ji.utils.toArray,Nf=ji.core.getStyleSaver,P_=ji.core.reverting||function(){},C_=((Oc.navigator||{}).userAgent||"").indexOf("Edge")!==-1)},Of={version:"3.15.1",name:"drawSVG",register:function(t){ji=t,A_()},init:function(t,e,n,i,s){if(!t.getBBox)return!1;R_||A_();var o=Uc(t),a,l,c;return this.styles=Nf&&Nf(t,"strokeDashoffset,strokeDasharray,strokeMiterlimit"),this.tween=n,this._style=t.style,this._target=t,e+""=="true"?e="0 100%":e?(e+"").indexOf(" ")===-1&&(e="0 "+e):e="0 0",a=E_(t,o),l=Jv(e,o,a[0]),this._length=Bs(o),this._dash=Bs(a[1]-a[0]),this._offset=Bs(-a[0]),this._dashPT=this.add(this,"_dash",this._dash,Bs(l[1]-l[0]),0,0,0,0,0,1),this._offsetPT=this.add(this,"_offset",this._offset,Bs(-l[0]),0,0,0,0,0,1),C_&&(c=Oc.getComputedStyle(t),c.strokeLinecap!==c.strokeLinejoin&&(l=xr(c.strokeMiterlimit),this.add(t.style,"strokeMiterlimit",l,l+.01))),this._live=L_(t)||~(e+"").indexOf("live"),this._nowrap=~(e+"").indexOf("nowrap"),this._props.push("drawSVG"),Zv},render:function(t,e){if(e.tween._time||!P_()){var n=e._pt,i=e._style,s,o,a,l;if(n){for(e._live&&(s=Uc(e._target),s!==e._length&&(o=s/e._length,e._length=s,e._offsetPT&&(e._offsetPT.s*=o,e._offsetPT.c*=o),e._dashPT?(e._dashPT.s*=o,e._dashPT.c*=o):e._dash*=o));n;)n.r(t,n.d),n=n._next;a=e._dash||t&&t!==1&&1e-4||0,s=e._length-a+.1,l=e._offset,a&&l&&a+Math.abs(l%e._length)>e._length-.05&&(l+=l<0?.005:-.005)&&(s+=.005),i.strokeDashoffset=a?l:l+.001,i.strokeDasharray=s<.1?"none":a?a+"px,"+(e._nowrap?999999:s)+"px":"0px, 999999px"}}else e.styles.revert()},getLength:Uc,getPosition:E_};D_()&&ji.registerPlugin(Of);var Kv=0,N_=1,jv=2;var V0=1,Qv=2,Tr=3,fs=0,zn=1,Ar=2,cs=0,Jo=1,_h=2,U_=3,O_=4,tb=5,qs=100,eb=101,nb=102,ib=103,rb=104,sb=200,ob=201,ab=202,lb=203,xd=204,vd=205,cb=206,hb=207,ub=208,fb=209,db=210,pb=211,mb=212,gb=213,_b=214,bd=0,Md=1,wd=2,ta=3,Sd=4,Td=5,Ed=6,Ad=7,H0=0,yb=1,xb=2,hs=0,vb=1,bb=2,Mb=3,wb=4,Sb=5,Tb=6,Eb=7;var G0=300,ea=301,na=302,Cd=303,Rd=304,Xh=306,Pd=1e3,Zs=1001,Id=1002,bi=1003,Ab=1004;var Fc=1005;var er=1006,Ff=1007;var Js=1008;var Pr=1009,W0=1010,X0=1011,dl=1012,Bp=1013,Ks=1014,nr=1015,vl=1016,zp=1017,Vp=1018,ia=1020,Y0=35902,q0=1021,$0=1022,Vi=1023,Z0=1024,J0=1025,Ko=1026,ra=1027,Hp=1028,Gp=1029,K0=1030,Wp=1031;var Xp=1033,fh=33776,dh=33777,ph=33778,mh=33779,Dd=35840,Ld=35841,Nd=35842,Ud=35843,Od=36196,Fd=37492,kd=37496,Bd=37808,zd=37809,Vd=37810,Hd=37811,Gd=37812,Wd=37813,Xd=37814,Yd=37815,qd=37816,$d=37817,Zd=37818,Jd=37819,Kd=37820,jd=37821,gh=36492,Qd=36494,tp=36495,j0=36283,ep=36284,np=36285,ip=36286;var yh=2300,rp=2301,kf=2302,F_=2400,k_=2401,B_=2402;var Cb=3200,Rb=3201;var Q0=0,Pb=1,as="",li="srgb",la="srgb-linear",Yh="linear",Ue="srgb";var Po=7680;var z_=519,Ib=512,Db=513,Lb=514,ty=515,Nb=516,Ub=517,Ob=518,Fb=519,sp=35044;var V_="300 es",Cr=2e3,xh=2001,ds=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let i=this._listeners[t];if(i!==void 0){let s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,t);t.target=null}}},On=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Bf=Math.PI/180,op=180/Math.PI;function us(){let r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(On[r&255]+On[r>>8&255]+On[r>>16&255]+On[r>>24&255]+"-"+On[t&255]+On[t>>8&255]+"-"+On[t>>16&15|64]+On[t>>24&255]+"-"+On[e&63|128]+On[e>>8&255]+"-"+On[e>>16&255]+On[e>>24&255]+On[n&255]+On[n>>8&255]+On[n>>16&255]+On[n>>24&255]).toLowerCase()}function kn(r,t,e){return Math.max(t,Math.min(e,r))}function kb(r,t){return(r%t+t)%t}function zf(r,t,e){return(1-e)*r+e*t}function tr(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Oe(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}var ge=class r{constructor(t=0,e=0){r.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(kn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*i+t.x,this.y=s*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},me=class r{constructor(t,e,n,i,s,o,a,l,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c)}set(t,e,n,i,s,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],_=i[0],m=i[3],p=i[6],w=i[1],b=i[4],v=i[7],R=i[2],E=i[5],T=i[8];return s[0]=o*_+a*w+l*R,s[3]=o*m+a*b+l*E,s[6]=o*p+a*v+l*T,s[1]=c*_+h*w+u*R,s[4]=c*m+h*b+u*E,s[7]=c*p+h*v+u*T,s[2]=d*_+f*w+g*R,s[5]=d*m+f*b+g*E,s[8]=d*p+f*v+g*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*s*h+n*a*l+i*s*c-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*s,f=c*s-o*l,g=e*u+n*d+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=u*_,t[1]=(i*c-h*n)*_,t[2]=(a*n-i*o)*_,t[3]=d*_,t[4]=(h*e-i*l)*_,t[5]=(i*s-a*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*s)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Vf.makeScale(t,e)),this}rotate(t){return this.premultiply(Vf.makeRotation(-t)),this}translate(t,e){return this.premultiply(Vf.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Vf=new me;function ey(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function vh(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Bb(){let r=vh("canvas");return r.style.display="block",r}var H_={};function hl(r){r in H_||(H_[r]=!0,console.warn(r))}function zb(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function Vb(r){let t=r.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Hb(r){let t=r.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Re={enabled:!0,workingColorSpace:la,spaces:{},convert:function(r,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Ue&&(r.r=Rr(r.r),r.g=Rr(r.g),r.b=Rr(r.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(r.applyMatrix3(this.spaces[t].toXYZ),r.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Ue&&(r.r=jo(r.r),r.g=jo(r.g),r.b=jo(r.b))),r},fromWorkingColorSpace:function(r,t){return this.convert(r,this.workingColorSpace,t)},toWorkingColorSpace:function(r,t){return this.convert(r,t,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===as?Yh:this.spaces[r].transfer},getLuminanceCoefficients:function(r,t=this.workingColorSpace){return r.fromArray(this.spaces[t].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,t,e){return r.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}};function Rr(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function jo(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var G_=[.64,.33,.3,.6,.15,.06],W_=[.2126,.7152,.0722],X_=[.3127,.329],Y_=new me().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),q_=new me().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Re.define({[la]:{primaries:G_,whitePoint:X_,transfer:Yh,toXYZ:Y_,fromXYZ:q_,luminanceCoefficients:W_,workingColorSpaceConfig:{unpackColorSpace:li},outputColorSpaceConfig:{drawingBufferColorSpace:li}},[li]:{primaries:G_,whitePoint:X_,transfer:Ue,toXYZ:Y_,fromXYZ:q_,luminanceCoefficients:W_,outputColorSpaceConfig:{drawingBufferColorSpace:li}}});var Io,ap=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Io===void 0&&(Io=vh("canvas")),Io.width=t.width,Io.height=t.height;let n=Io.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Io}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=vh("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=Rr(s[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Rr(e[n]/255)*255):e[n]=Rr(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Gb=0,bh=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Gb++}),this.uuid=us(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(Hf(i[o].image)):s.push(Hf(i[o]))}else s=Hf(i);n.url=s}return e||(t.images[this.uuid]=n),n}};function Hf(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?ap.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Wb=0,hi=class r extends ds{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,n=Zs,i=Zs,s=er,o=Js,a=Vi,l=Pr,c=r.DEFAULT_ANISOTROPY,h=as){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wb++}),this.uuid=us(),this.name="",this.source=new bh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ge(0,0),this.repeat=new ge(1,1),this.center=new ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new me,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==G0)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Pd:t.x=t.x-Math.floor(t.x);break;case Zs:t.x=t.x<0?0:1;break;case Id:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Pd:t.y=t.y-Math.floor(t.y);break;case Zs:t.y=t.y<0?0:1;break;case Id:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};hi.DEFAULT_IMAGE=null;hi.DEFAULT_MAPPING=G0;hi.DEFAULT_ANISOTROPY=1;var Fe=class r{constructor(t=0,e=0,n=0,i=1){r.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,v=(f+1)/2,R=(p+1)/2,E=(h+d)/4,T=(u+_)/4,D=(g+m)/4;return b>v&&b>R?b<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(b),i=E/n,s=T/n):v>R?v<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(v),n=E/i,s=D/i):R<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(R),n=T/s,i=D/s),this.set(n,i,s,e),this}let w=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(u-_)/w,this.z=(d-h)/w,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},lp=class extends ds{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Fe(0,0,t,e),this.scissorTest=!1,this.viewport=new Fe(0,0,t,e);let i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:er,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new hi(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new bh(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ir=class extends lp{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Mh=class extends hi{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=bi,this.minFilter=bi,this.wrapR=Zs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var cp=class extends hi{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=bi,this.minFilter=bi,this.wrapR=Zs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ps=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=s[o+0],f=s[o+1],g=s[o+2],_=s[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=_;return}if(u!==_||l!==d||c!==f||h!==g){let m=1-a,p=l*d+c*f+h*g+u*_,w=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){let R=Math.sqrt(b),E=Math.atan2(R,p*w);m=Math.sin(m*E)/R,a=Math.sin(a*E)/R}let v=a*w;if(l=l*m+d*v,c=c*m+f*v,h=h*m+g*v,u=u*m+_*v,m===1-a){let R=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=R,c*=R,h*=R,u*=R}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,s,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=s[o],d=s[o+1],f=s[o+2],g=s[o+3];return t[e]=a*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-a*f,t[e+2]=c*g+h*f+a*d-l*u,t[e+3]=h*g-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(s/2),d=l(n/2),f=l(i/2),g=l(s/2);switch(o){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(o-i)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(s+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(s-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(kn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-s*l,this._y=i*h+o*l+s*a-n*c,this._z=s*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,s=this._z,o=this._w,a=o*t._w+n*t._x+i*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class r{constructor(t=0,e=0,n=0){r.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion($_.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion($_.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-s*i),u=2*(s*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-s*u,this.z=i+l*u+s*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-s*a,this.y=s*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Gf.copy(this).projectOnVector(t),this.sub(Gf)}reflect(t){return this.sub(Gf.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(kn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Gf=new V,$_=new ps,Dr=class{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ki.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ki.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ki.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ki):ki.fromBufferAttribute(s,o),ki.applyMatrix4(t.matrixWorld),this.expandByPoint(ki);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),kc.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),kc.copy(n.boundingBox)),kc.applyMatrix4(t.matrixWorld),this.union(kc)}let i=t.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ki),ki.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(tl),Bc.subVectors(this.max,tl),Do.subVectors(t.a,tl),Lo.subVectors(t.b,tl),No.subVectors(t.c,tl),es.subVectors(Lo,Do),ns.subVectors(No,Lo),zs.subVectors(Do,No);let e=[0,-es.z,es.y,0,-ns.z,ns.y,0,-zs.z,zs.y,es.z,0,-es.x,ns.z,0,-ns.x,zs.z,0,-zs.x,-es.y,es.x,0,-ns.y,ns.x,0,-zs.y,zs.x,0];return!Wf(e,Do,Lo,No,Bc)||(e=[1,0,0,0,1,0,0,0,1],!Wf(e,Do,Lo,No,Bc))?!1:(zc.crossVectors(es,ns),e=[zc.x,zc.y,zc.z],Wf(e,Do,Lo,No,Bc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ki).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ki).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(vr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),vr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),vr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),vr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),vr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),vr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),vr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),vr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(vr),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},vr=[new V,new V,new V,new V,new V,new V,new V,new V],ki=new V,kc=new Dr,Do=new V,Lo=new V,No=new V,es=new V,ns=new V,zs=new V,tl=new V,Bc=new V,zc=new V,Vs=new V;function Wf(r,t,e,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){Vs.fromArray(r,s);let a=i.x*Math.abs(Vs.x)+i.y*Math.abs(Vs.y)+i.z*Math.abs(Vs.z),l=t.dot(Vs),c=e.dot(Vs),h=n.dot(Vs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Xb=new Dr,el=new V,Xf=new V,ms=class{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Xb.setFromPoints(t).getCenter(n);let i=0;for(let s=0,o=t.length;s<o;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;el.subVectors(t,this.center);let e=el.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(el,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Xf.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(el.copy(t.center).add(Xf)),this.expandByPoint(el.copy(t.center).sub(Xf))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},br=new V,Yf=new V,Vc=new V,is=new V,qf=new V,Hc=new V,$f=new V,wh=class{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,br)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=br.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(br.copy(this.origin).addScaledVector(this.direction,e),br.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Yf.copy(t).add(e).multiplyScalar(.5),Vc.copy(e).sub(t).normalize(),is.copy(this.origin).sub(Yf);let s=t.distanceTo(e)*.5,o=-this.direction.dot(Vc),a=is.dot(this.direction),l=-is.dot(Vc),c=is.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*l-a,d=o*a-l,g=s*h,u>=0)if(d>=-g)if(d<=g){let _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*s+a)),d=u>0?-s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(u=Math.max(0,-(o*s+a)),d=u>0?s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c);else d=o>0?-s:s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Yf).addScaledVector(Vc,d),f}intersectSphere(t,e){br.subVectors(t.center,this.origin);let n=br.dot(this.direction),i=br.dot(br)-n*n,s=t.radius*t.radius;if(i>s)return null;let o=Math.sqrt(s-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(s=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(s=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,br)!==null}intersectTriangle(t,e,n,i,s){qf.subVectors(e,t),Hc.subVectors(n,t),$f.crossVectors(qf,Hc);let o=this.direction.dot($f),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;is.subVectors(this.origin,t);let l=a*this.direction.dot(Hc.crossVectors(is,Hc));if(l<0)return null;let c=a*this.direction.dot(qf.cross(is));if(c<0||l+c>o)return null;let h=-a*is.dot($f);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ke=class r{constructor(t,e,n,i,s,o,a,l,c,h,u,d,f,g,_,m){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c,h,u,d,f,g,_,m)}set(t,e,n,i,s,o,a,l,c,h,u,d,f,g,_,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/Uo.setFromMatrixColumn(t,0).length(),s=1/Uo.setFromMatrixColumn(t,1).length(),o=1/Uo.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let d=o*h,f=o*u,g=a*h,_=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-_*c,e[9]=-a*l,e[2]=_-d*c,e[6]=g+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,g=c*h,_=c*u;e[0]=d+_*a,e[4]=g*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=_+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,g=c*h,_=c*u;e[0]=d-_*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=_-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,f=o*u,g=a*h,_=a*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+_,e[1]=l*u,e[5]=_*c+d,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=_-d*u,e[8]=g*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-_*u}else if(t.order==="XZY"){let d=o*l,f=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+_,e[5]=o*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Yb,t,qb)}lookAt(t,e,n){let i=this.elements;return xi.subVectors(t,e),xi.lengthSq()===0&&(xi.z=1),xi.normalize(),rs.crossVectors(n,xi),rs.lengthSq()===0&&(Math.abs(n.z)===1?xi.x+=1e-4:xi.z+=1e-4,xi.normalize(),rs.crossVectors(n,xi)),rs.normalize(),Gc.crossVectors(xi,rs),i[0]=rs.x,i[4]=Gc.x,i[8]=xi.x,i[1]=rs.y,i[5]=Gc.y,i[9]=xi.y,i[2]=rs.z,i[6]=Gc.z,i[10]=xi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],w=n[3],b=n[7],v=n[11],R=n[15],E=i[0],T=i[4],D=i[8],M=i[12],x=i[1],I=i[5],U=i[9],W=i[13],X=i[2],J=i[6],H=i[10],K=i[14],$=i[3],tt=i[7],L=i[11],bt=i[15];return s[0]=o*E+a*x+l*X+c*$,s[4]=o*T+a*I+l*J+c*tt,s[8]=o*D+a*U+l*H+c*L,s[12]=o*M+a*W+l*K+c*bt,s[1]=h*E+u*x+d*X+f*$,s[5]=h*T+u*I+d*J+f*tt,s[9]=h*D+u*U+d*H+f*L,s[13]=h*M+u*W+d*K+f*bt,s[2]=g*E+_*x+m*X+p*$,s[6]=g*T+_*I+m*J+p*tt,s[10]=g*D+_*U+m*H+p*L,s[14]=g*M+_*W+m*K+p*bt,s[3]=w*E+b*x+v*X+R*$,s[7]=w*T+b*I+v*J+R*tt,s[11]=w*D+b*U+v*H+R*L,s[15]=w*M+b*W+v*K+R*bt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+s*l*u-i*c*u-s*a*d+n*c*d+i*a*f-n*l*f)+_*(+e*l*f-e*c*d+s*o*d-i*o*f+i*c*h-s*l*h)+m*(+e*c*u-e*a*f-s*o*u+n*o*f+s*a*h-n*c*h)+p*(-i*a*h-e*l*u+e*a*d+i*o*u-n*o*d+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],_=t[13],m=t[14],p=t[15],w=u*m*c-_*d*c+_*l*f-a*m*f-u*l*p+a*d*p,b=g*d*c-h*m*c-g*l*f+o*m*f+h*l*p-o*d*p,v=h*_*c-g*u*c+g*a*f-o*_*f-h*a*p+o*u*p,R=g*u*l-h*_*l-g*a*d+o*_*d+h*a*m-o*u*m,E=e*w+n*b+i*v+s*R;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/E;return t[0]=w*T,t[1]=(_*d*s-u*m*s-_*i*f+n*m*f+u*i*p-n*d*p)*T,t[2]=(a*m*s-_*l*s+_*i*c-n*m*c-a*i*p+n*l*p)*T,t[3]=(u*l*s-a*d*s-u*i*c+n*d*c+a*i*f-n*l*f)*T,t[4]=b*T,t[5]=(h*m*s-g*d*s+g*i*f-e*m*f-h*i*p+e*d*p)*T,t[6]=(g*l*s-o*m*s-g*i*c+e*m*c+o*i*p-e*l*p)*T,t[7]=(o*d*s-h*l*s+h*i*c-e*d*c-o*i*f+e*l*f)*T,t[8]=v*T,t[9]=(g*u*s-h*_*s-g*n*f+e*_*f+h*n*p-e*u*p)*T,t[10]=(o*_*s-g*a*s+g*n*c-e*_*c-o*n*p+e*a*p)*T,t[11]=(h*a*s-o*u*s-h*n*c+e*u*c+o*n*f-e*a*f)*T,t[12]=R*T,t[13]=(h*_*i-g*u*i+g*n*d-e*_*d-h*n*m+e*u*m)*T,t[14]=(g*a*i-o*_*i-g*n*l+e*_*l+o*n*m-e*a*m)*T,t[15]=(o*u*i-h*a*i+h*n*l-e*u*l-o*n*d+e*a*d)*T,this}scale(t){let e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,o=t.x,a=t.y,l=t.z,c=s*o,h=s*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,o){return this.set(1,n,s,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,h=o+o,u=a+a,d=s*c,f=s*h,g=s*u,_=o*h,m=o*u,p=a*u,w=l*c,b=l*h,v=l*u,R=n.x,E=n.y,T=n.z;return i[0]=(1-(_+p))*R,i[1]=(f+v)*R,i[2]=(g-b)*R,i[3]=0,i[4]=(f-v)*E,i[5]=(1-(d+p))*E,i[6]=(m+w)*E,i[7]=0,i[8]=(g+b)*T,i[9]=(m-w)*T,i[10]=(1-(d+_))*T,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,s=Uo.set(i[0],i[1],i[2]).length(),o=Uo.set(i[4],i[5],i[6]).length(),a=Uo.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],Bi.copy(this);let c=1/s,h=1/o,u=1/a;return Bi.elements[0]*=c,Bi.elements[1]*=c,Bi.elements[2]*=c,Bi.elements[4]*=h,Bi.elements[5]*=h,Bi.elements[6]*=h,Bi.elements[8]*=u,Bi.elements[9]*=u,Bi.elements[10]*=u,e.setFromRotationMatrix(Bi),n.x=s,n.y=o,n.z=a,this}makePerspective(t,e,n,i,s,o,a=Cr){let l=this.elements,c=2*s/(e-t),h=2*s/(n-i),u=(e+t)/(e-t),d=(n+i)/(n-i),f,g;if(a===Cr)f=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===xh)f=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,s,o,a=Cr){let l=this.elements,c=1/(e-t),h=1/(n-i),u=1/(o-s),d=(e+t)*c,f=(n+i)*h,g,_;if(a===Cr)g=(o+s)*u,_=-2*u;else if(a===xh)g=s*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Uo=new V,Bi=new ke,Yb=new V(0,0,0),qb=new V(1,1,1),rs=new V,Gc=new V,xi=new V,Z_=new ke,J_=new ps,ir=class r{constructor(t=0,e=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(kn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-kn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(kn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-kn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(kn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-kn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Z_.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Z_,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return J_.setFromEuler(this),this.setFromQuaternion(J_,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ir.DEFAULT_ORDER="XYZ";var Sh=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},$b=0,K_=new V,Oo=new ps,Mr=new ke,Wc=new V,nl=new V,Zb=new V,Jb=new ps,j_=new V(1,0,0),Q_=new V(0,1,0),t0=new V(0,0,1),e0={type:"added"},Kb={type:"removed"},Fo={type:"childadded",child:null},Zf={type:"childremoved",child:null},mn=class r extends ds{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$b++}),this.uuid=us(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new V,e=new ir,n=new ps,i=new V(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ke},normalMatrix:{value:new me}}),this.matrix=new ke,this.matrixWorld=new ke,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Sh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Oo.setFromAxisAngle(t,e),this.quaternion.multiply(Oo),this}rotateOnWorldAxis(t,e){return Oo.setFromAxisAngle(t,e),this.quaternion.premultiply(Oo),this}rotateX(t){return this.rotateOnAxis(j_,t)}rotateY(t){return this.rotateOnAxis(Q_,t)}rotateZ(t){return this.rotateOnAxis(t0,t)}translateOnAxis(t,e){return K_.copy(t).applyQuaternion(this.quaternion),this.position.add(K_.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(j_,t)}translateY(t){return this.translateOnAxis(Q_,t)}translateZ(t){return this.translateOnAxis(t0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Mr.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Wc.copy(t):Wc.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),nl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mr.lookAt(nl,Wc,this.up):Mr.lookAt(Wc,nl,this.up),this.quaternion.setFromRotationMatrix(Mr),i&&(Mr.extractRotation(i.matrixWorld),Oo.setFromRotationMatrix(Mr),this.quaternion.premultiply(Oo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(e0),Fo.child=t,this.dispatchEvent(Fo),Fo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Kb),Zf.child=t,this.dispatchEvent(Zf),Zf.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Mr.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Mr.multiply(t.parent.matrixWorld)),t.applyMatrix4(Mr),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(e0),Fo.child=t,this.dispatchEvent(Fo),Fo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(nl,t,Zb),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(nl,Jb,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(s(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};mn.DEFAULT_UP=new V(0,1,0);mn.DEFAULT_MATRIX_AUTO_UPDATE=!0;mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var zi=new V,wr=new V,Jf=new V,Sr=new V,ko=new V,Bo=new V,n0=new V,Kf=new V,jf=new V,Qf=new V,td=new Fe,ed=new Fe,nd=new Fe,ls=class r{constructor(t=new V,e=new V,n=new V){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),zi.subVectors(t,e),i.cross(zi);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){zi.subVectors(i,e),wr.subVectors(n,e),Jf.subVectors(t,e);let o=zi.dot(zi),a=zi.dot(wr),l=zi.dot(Jf),c=wr.dot(wr),h=wr.dot(Jf),u=o*c-a*a;if(u===0)return s.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,g=(o*h-a*l)*d;return s.set(1-f-g,g,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Sr)===null?!1:Sr.x>=0&&Sr.y>=0&&Sr.x+Sr.y<=1}static getInterpolation(t,e,n,i,s,o,a,l){return this.getBarycoord(t,e,n,i,Sr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Sr.x),l.addScaledVector(o,Sr.y),l.addScaledVector(a,Sr.z),l)}static getInterpolatedAttribute(t,e,n,i,s,o){return td.setScalar(0),ed.setScalar(0),nd.setScalar(0),td.fromBufferAttribute(t,e),ed.fromBufferAttribute(t,n),nd.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(td,s.x),o.addScaledVector(ed,s.y),o.addScaledVector(nd,s.z),o}static isFrontFacing(t,e,n,i){return zi.subVectors(n,e),wr.subVectors(t,e),zi.cross(wr).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return zi.subVectors(this.c,this.b),wr.subVectors(this.a,this.b),zi.cross(wr).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return r.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,o,a;ko.subVectors(i,n),Bo.subVectors(s,n),Kf.subVectors(t,n);let l=ko.dot(Kf),c=Bo.dot(Kf);if(l<=0&&c<=0)return e.copy(n);jf.subVectors(t,i);let h=ko.dot(jf),u=Bo.dot(jf);if(h>=0&&u<=h)return e.copy(i);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(ko,o);Qf.subVectors(t,s);let f=ko.dot(Qf),g=Bo.dot(Qf);if(g>=0&&f<=g)return e.copy(s);let _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Bo,a);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return n0.subVectors(s,i),a=(u-h)/(u-h+(f-g)),e.copy(i).addScaledVector(n0,a);let p=1/(m+_+d);return o=_*p,a=d*p,e.copy(n).addScaledVector(ko,o).addScaledVector(Bo,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ny={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ss={h:0,s:0,l:0},Xc={h:0,s:0,l:0};function id(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}var jt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=li){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Re.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=Re.workingColorSpace){return this.r=t,this.g=e,this.b=n,Re.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=Re.workingColorSpace){if(t=kb(t,1),e=kn(e,0,1),n=kn(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=id(o,s,t+1/3),this.g=id(o,s,t),this.b=id(o,s,t-1/3)}return Re.toWorkingColorSpace(this,i),this}setStyle(t,e=li){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=li){let n=ny[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Rr(t.r),this.g=Rr(t.g),this.b=Rr(t.b),this}copyLinearToSRGB(t){return this.r=jo(t.r),this.g=jo(t.g),this.b=jo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=li){return Re.fromWorkingColorSpace(Fn.copy(this),t),Math.round(kn(Fn.r*255,0,255))*65536+Math.round(kn(Fn.g*255,0,255))*256+Math.round(kn(Fn.b*255,0,255))}getHexString(t=li){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Re.workingColorSpace){Re.fromWorkingColorSpace(Fn.copy(this),e);let n=Fn.r,i=Fn.g,s=Fn.b,o=Math.max(n,i,s),a=Math.min(n,i,s),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-s)/u+(i<s?6:0);break;case i:l=(s-n)/u+2;break;case s:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Re.workingColorSpace){return Re.fromWorkingColorSpace(Fn.copy(this),e),t.r=Fn.r,t.g=Fn.g,t.b=Fn.b,t}getStyle(t=li){Re.fromWorkingColorSpace(Fn.copy(this),t);let e=Fn.r,n=Fn.g,i=Fn.b;return t!==li?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(ss),this.setHSL(ss.h+t,ss.s+e,ss.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ss),t.getHSL(Xc);let n=zf(ss.h,Xc.h,e),i=zf(ss.s,Xc.s,e),s=zf(ss.l,Xc.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Fn=new jt;jt.NAMES=ny;var jb=0,Lr=class extends ds{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:jb++}),this.uuid=us(),this.name="",this.blending=Jo,this.side=fs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xd,this.blendDst=vd,this.blendEquation=qs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new jt(0,0,0),this.blendAlpha=0,this.depthFunc=ta,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=z_,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Po,this.stencilZFail=Po,this.stencilZPass=Po,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Jo&&(n.blending=this.blending),this.side!==fs&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==xd&&(n.blendSrc=this.blendSrc),this.blendDst!==vd&&(n.blendDst=this.blendDst),this.blendEquation!==qs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ta&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==z_&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Po&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Po&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Po&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(e){let s=i(t.textures),o=i(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Nr=class extends Lr{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ir,this.combine=H0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var hn=new V,Yc=new ge,ci=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=sp,this.updateRanges=[],this.gpuType=nr,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Yc.fromBufferAttribute(this,e),Yc.applyMatrix3(t),this.setXY(e,Yc.x,Yc.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.applyMatrix3(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.applyMatrix4(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.applyNormalMatrix(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.transformDirection(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=tr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Oe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=tr(e,this.array)),e}setX(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=tr(e,this.array)),e}setY(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=tr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=tr(e,this.array)),e}setW(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Oe(e,this.array),n=Oe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Oe(e,this.array),n=Oe(n,this.array),i=Oe(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=Oe(e,this.array),n=Oe(n,this.array),i=Oe(i,this.array),s=Oe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==sp&&(t.usage=this.usage),t}};var Th=class extends ci{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Eh=class extends ci{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Qe=class extends ci{constructor(t,e,n){super(new Float32Array(t),e,n)}},Qb=0,Ci=new ke,rd=new mn,zo=new V,vi=new Dr,il=new Dr,vn=new V,Vn=class r extends ds{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qb++}),this.uuid=us(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ey(t)?Eh:Th)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new me().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ci.makeRotationFromQuaternion(t),this.applyMatrix4(Ci),this}rotateX(t){return Ci.makeRotationX(t),this.applyMatrix4(Ci),this}rotateY(t){return Ci.makeRotationY(t),this.applyMatrix4(Ci),this}rotateZ(t){return Ci.makeRotationZ(t),this.applyMatrix4(Ci),this}translate(t,e,n){return Ci.makeTranslation(t,e,n),this.applyMatrix4(Ci),this}scale(t,e,n){return Ci.makeScale(t,e,n),this.applyMatrix4(Ci),this}lookAt(t){return rd.lookAt(t),rd.updateMatrix(),this.applyMatrix4(rd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zo).negate(),this.translate(zo.x,zo.y,zo.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Qe(n,3))}else{for(let n=0,i=e.count;n<i;n++){let s=t[n];e.setXYZ(n,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Dr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];vi.setFromBufferAttribute(s),this.morphTargetsRelative?(vn.addVectors(this.boundingBox.min,vi.min),this.boundingBox.expandByPoint(vn),vn.addVectors(this.boundingBox.max,vi.max),this.boundingBox.expandByPoint(vn)):(this.boundingBox.expandByPoint(vi.min),this.boundingBox.expandByPoint(vi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ms);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){let n=this.boundingSphere.center;if(vi.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];il.setFromBufferAttribute(a),this.morphTargetsRelative?(vn.addVectors(vi.min,il.min),vi.expandByPoint(vn),vn.addVectors(vi.max,il.max),vi.expandByPoint(vn)):(vi.expandByPoint(il.min),vi.expandByPoint(il.max))}vi.getCenter(n);let i=0;for(let s=0,o=t.count;s<o;s++)vn.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(vn));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)vn.fromBufferAttribute(a,c),l&&(zo.fromBufferAttribute(t,c),vn.add(zo)),i=Math.max(i,n.distanceToSquared(vn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ci(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let D=0;D<n.count;D++)a[D]=new V,l[D]=new V;let c=new V,h=new V,u=new V,d=new ge,f=new ge,g=new ge,_=new V,m=new V;function p(D,M,x){c.fromBufferAttribute(n,D),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,x),d.fromBufferAttribute(s,D),f.fromBufferAttribute(s,M),g.fromBufferAttribute(s,x),h.sub(c),u.sub(c),f.sub(d),g.sub(d);let I=1/(f.x*g.y-g.x*f.y);isFinite(I)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(I),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(I),a[D].add(_),a[M].add(_),a[x].add(_),l[D].add(m),l[M].add(m),l[x].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let D=0,M=w.length;D<M;++D){let x=w[D],I=x.start,U=x.count;for(let W=I,X=I+U;W<X;W+=3)p(t.getX(W+0),t.getX(W+1),t.getX(W+2))}let b=new V,v=new V,R=new V,E=new V;function T(D){R.fromBufferAttribute(i,D),E.copy(R);let M=a[D];b.copy(M),b.sub(R.multiplyScalar(R.dot(M))).normalize(),v.crossVectors(E,M);let I=v.dot(l[D])<0?-1:1;o.setXYZW(D,b.x,b.y,b.z,I)}for(let D=0,M=w.length;D<M;++D){let x=w[D],I=x.start,U=x.count;for(let W=I,X=I+U;W<X;W+=3)T(t.getX(W+0)),T(t.getX(W+1)),T(t.getX(W+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ci(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new V,s=new V,o=new V,a=new V,l=new V,c=new V,h=new V,u=new V;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);i.fromBufferAttribute(e,g),s.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)vn.fromBufferAttribute(t,e),vn.normalize(),t.setXYZ(e,vn.x,vn.y,vn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new ci(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=t(l,n);e.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let s=t.morphAttributes;for(let c in s){let h=[],u=s[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},i0=new ke,Hs=new wh,qc=new ms,r0=new V,$c=new V,Zc=new V,Jc=new V,sd=new V,Kc=new V,s0=new V,jc=new V,Ge=class extends mn{constructor(t=new Vn,e=new Nr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(s&&a){Kc.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=a[l],u=s[l];h!==0&&(sd.fromBufferAttribute(u,t),o?Kc.addScaledVector(sd,h):Kc.addScaledVector(sd.sub(e),h))}e.add(Kc)}return e}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),qc.copy(n.boundingSphere),qc.applyMatrix4(s),Hs.copy(t.ray).recast(t.near),!(qc.containsPoint(Hs.origin)===!1&&(Hs.intersectSphere(qc,r0)===null||Hs.origin.distanceToSquared(r0)>(t.far-t.near)**2))&&(i0.copy(s).invert(),Hs.copy(t.ray).applyMatrix4(i0),!(n.boundingBox!==null&&Hs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Hs)))}_computeIntersections(t,e,n){let i,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let m=d[g],p=o[m.materialIndex],w=Math.max(m.start,f.start),b=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let v=w,R=b;v<R;v+=3){let E=a.getX(v),T=a.getX(v+1),D=a.getX(v+2);i=Qc(this,p,t,n,c,h,u,E,T,D),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let w=a.getX(m),b=a.getX(m+1),v=a.getX(m+2);i=Qc(this,o,t,n,c,h,u,w,b,v),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let m=d[g],p=o[m.materialIndex],w=Math.max(m.start,f.start),b=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let v=w,R=b;v<R;v+=3){let E=v,T=v+1,D=v+2;i=Qc(this,p,t,n,c,h,u,E,T,D),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let w=m,b=m+1,v=m+2;i=Qc(this,o,t,n,c,h,u,w,b,v),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function tM(r,t,e,n,i,s,o,a){let l;if(t.side===zn?l=n.intersectTriangle(o,s,i,!0,a):l=n.intersectTriangle(i,s,o,t.side===fs,a),l===null)return null;jc.copy(a),jc.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(jc);return c<e.near||c>e.far?null:{distance:c,point:jc.clone(),object:r}}function Qc(r,t,e,n,i,s,o,a,l,c){r.getVertexPosition(a,$c),r.getVertexPosition(l,Zc),r.getVertexPosition(c,Jc);let h=tM(r,t,e,n,$c,Zc,Jc,s0);if(h){let u=new V;ls.getBarycoord(s0,$c,Zc,Jc,u),i&&(h.uv=ls.getInterpolatedAttribute(i,a,l,c,u,new ge)),s&&(h.uv1=ls.getInterpolatedAttribute(s,a,l,c,u,new ge)),o&&(h.normal=ls.getInterpolatedAttribute(o,a,l,c,u,new V),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new V,materialIndex:0};ls.getNormal($c,Zc,Jc,d.normal),h.face=d,h.barycoord=u}return h}var An=class r extends Vn{constructor(t=1,e=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};let a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,e,t,o,s,0),g("z","y","x",1,-1,n,e,-t,o,s,1),g("x","z","y",1,1,t,n,e,i,o,2),g("x","z","y",1,-1,t,n,-e,i,o,3),g("x","y","z",1,-1,t,e,n,i,s,4),g("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new Qe(c,3)),this.setAttribute("normal",new Qe(h,3)),this.setAttribute("uv",new Qe(u,2));function g(_,m,p,w,b,v,R,E,T,D,M){let x=v/T,I=R/D,U=v/2,W=R/2,X=E/2,J=T+1,H=D+1,K=0,$=0,tt=new V;for(let L=0;L<H;L++){let bt=L*I-W;for(let kt=0;kt<J;kt++){let Kt=kt*x-U;tt[_]=Kt*w,tt[m]=bt*b,tt[p]=X,c.push(tt.x,tt.y,tt.z),tt[_]=0,tt[m]=0,tt[p]=E>0?1:-1,h.push(tt.x,tt.y,tt.z),u.push(kt/T),u.push(1-L/D),K+=1}}for(let L=0;L<D;L++)for(let bt=0;bt<T;bt++){let kt=d+bt+J*L,Kt=d+bt+J*(L+1),j=d+(bt+1)+J*(L+1),at=d+(bt+1)+J*L;l.push(kt,Kt,at),l.push(Kt,j,at),$+=6}a.addGroup(f,$,M),f+=$,d+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function sa(r){let t={};for(let e in r){t[e]={};for(let n in r[e]){let i=r[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Qn(r){let t={};for(let e=0;e<r.length;e++){let n=sa(r[e]);for(let i in n)t[i]=n[i]}return t}function eM(r){let t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function iy(r){let t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Re.workingColorSpace}var nM={clone:sa,merge:Qn},iM=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,rM=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ri=class extends Lr{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=iM,this.fragmentShader=rM,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=sa(t.uniforms),this.uniformsGroups=eM(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Ah=class extends mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ke,this.projectionMatrix=new ke,this.projectionMatrixInverse=new ke,this.coordinateSystem=Cr}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},os=new V,o0=new ge,a0=new ge,Bn=class extends Ah{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=op*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Bf*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return op*2*Math.atan(Math.tan(Bf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){os.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(os.x,os.y).multiplyScalar(-t/os.z),os.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(os.x,os.y).multiplyScalar(-t/os.z)}getViewSize(t,e){return this.getViewBounds(t,o0,a0),e.subVectors(a0,o0)}setViewOffset(t,e,n,i,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Bf*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Vo=-90,Ho=1,hp=class extends mn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Bn(Vo,Ho,t,e);i.layers=this.layers,this.add(i);let s=new Bn(Vo,Ho,t,e);s.layers=this.layers,this.add(s);let o=new Bn(Vo,Ho,t,e);o.layers=this.layers,this.add(o);let a=new Bn(Vo,Ho,t,e);a.layers=this.layers,this.add(a);let l=new Bn(Vo,Ho,t,e);l.layers=this.layers,this.add(l);let c=new Bn(Vo,Ho,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,s,o,a,l]=e;for(let c of e)this.remove(c);if(t===Cr)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===xh)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ch=class extends hi{constructor(t,e,n,i,s,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:ea,super(t,e,n,i,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},up=class extends Ir{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Ch(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:er}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new An(5,5,5),s=new Ri({name:"CubemapFromEquirect",uniforms:sa(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:zn,blending:cs});s.uniforms.tEquirect.value=e;let o=new Ge(i,s),a=e.minFilter;return e.minFilter===Js&&(e.minFilter=er),new hp(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(s)}},od=new V,sM=new V,oM=new me,Er=class{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=od.subVectors(n,e).cross(sM.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(od),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||oM.getNormalMatrix(t),i=this.coplanarPoint(od).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Gs=new ms,th=new V,pl=class{constructor(t=new Er,e=new Er,n=new Er,i=new Er,s=new Er,o=new Er){this.planes=[t,e,n,i,s,o]}set(t,e,n,i,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Cr){let n=this.planes,i=t.elements,s=i[0],o=i[1],a=i[2],l=i[3],c=i[4],h=i[5],u=i[6],d=i[7],f=i[8],g=i[9],_=i[10],m=i[11],p=i[12],w=i[13],b=i[14],v=i[15];if(n[0].setComponents(l-s,d-c,m-f,v-p).normalize(),n[1].setComponents(l+s,d+c,m+f,v+p).normalize(),n[2].setComponents(l+o,d+h,m+g,v+w).normalize(),n[3].setComponents(l-o,d-h,m-g,v-w).normalize(),n[4].setComponents(l-a,d-u,m-_,v-b).normalize(),e===Cr)n[5].setComponents(l+a,d+u,m+_,v+b).normalize();else if(e===xh)n[5].setComponents(a,u,_,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Gs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Gs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Gs)}intersectsSprite(t){return Gs.center.set(0,0,0),Gs.radius=.7071067811865476,Gs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Gs)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(th.x=i.normal.x>0?t.max.x:t.min.x,th.y=i.normal.y>0?t.max.y:t.min.y,th.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(th)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function ry(){let r=null,t=!1,e=null,n=null;function i(s,o){e(s,o),n=r.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function aM(r){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=r.createBuffer();r.bindBuffer(l,d),r.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=r.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=r.HALF_FLOAT:f=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=r.SHORT;else if(c instanceof Uint32Array)f=r.UNSIGNED_INT;else if(c instanceof Int32Array)f=r.INT;else if(c instanceof Int8Array)f=r.BYTE;else if(c instanceof Uint8Array)f=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(r.bindBuffer(c,a),u.length===0)r.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],_=u[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let _=u[f];r.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(r.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:s,update:o}}var Rh=class r extends Vn{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let s=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=t/a,d=e/l,f=[],g=[],_=[],m=[];for(let p=0;p<h;p++){let w=p*d-o;for(let b=0;b<c;b++){let v=b*u-s;g.push(v,-w,0),_.push(0,0,1),m.push(b/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let w=0;w<a;w++){let b=w+c*p,v=w+c*(p+1),R=w+1+c*(p+1),E=w+1+c*p;f.push(b,v,E),f.push(v,R,E)}this.setIndex(f),this.setAttribute("position",new Qe(g,3)),this.setAttribute("normal",new Qe(_,3)),this.setAttribute("uv",new Qe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.widthSegments,t.heightSegments)}},lM=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,cM=`#ifdef USE_ALPHAHASH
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
#endif`,hM=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,uM=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fM=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,dM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,pM=`#ifdef USE_AOMAP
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
#endif`,mM=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,gM=`#ifdef USE_BATCHING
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
#endif`,_M=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,yM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,xM=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vM=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,bM=`#ifdef USE_IRIDESCENCE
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
#endif`,MM=`#ifdef USE_BUMPMAP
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
#endif`,wM=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,SM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,TM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,EM=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,AM=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,CM=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,RM=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,PM=`#if defined( USE_COLOR_ALPHA )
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
#endif`,IM=`#define PI 3.141592653589793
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
} // validated`,DM=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,LM=`vec3 transformedNormal = objectNormal;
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
#endif`,NM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,UM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,OM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,FM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,kM="gl_FragColor = linearToOutputTexel( gl_FragColor );",BM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zM=`#ifdef USE_ENVMAP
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
#endif`,VM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,HM=`#ifdef USE_ENVMAP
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
#endif`,GM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,WM=`#ifdef USE_ENVMAP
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
#endif`,XM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,YM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,qM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$M=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ZM=`#ifdef USE_GRADIENTMAP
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
}`,JM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,KM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,jM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,QM=`uniform bool receiveShadow;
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
#endif`,t1=`#ifdef USE_ENVMAP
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
#endif`,e1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,n1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,i1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,r1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,s1=`PhysicalMaterial material;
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
#endif`,o1=`struct PhysicalMaterial {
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
}`,a1=`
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
#endif`,l1=`#if defined( RE_IndirectDiffuse )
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
#endif`,c1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,h1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,u1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,f1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,d1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,p1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,m1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,g1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,_1=`#if defined( USE_POINTS_UV )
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
#endif`,y1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,x1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,v1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,b1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,M1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,w1=`#ifdef USE_MORPHTARGETS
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
#endif`,S1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,T1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,E1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,A1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,C1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,R1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,P1=`#ifdef USE_NORMALMAP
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
#endif`,I1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,D1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,L1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,N1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,U1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,O1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,F1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,k1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,B1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,z1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,V1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,H1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,G1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,W1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,X1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Y1=`float getShadowMask() {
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
}`,q1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$1=`#ifdef USE_SKINNING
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
#endif`,Z1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,J1=`#ifdef USE_SKINNING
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
#endif`,K1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,j1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Q1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tw=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ew=`#ifdef USE_TRANSMISSION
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
#endif`,nw=`#ifdef USE_TRANSMISSION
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
#endif`,iw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ow=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,aw=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,lw=`uniform sampler2D t2D;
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
}`,cw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hw=`#ifdef ENVMAP_TYPE_CUBE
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
}`,uw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fw=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dw=`#include <common>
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
}`,pw=`#if DEPTH_PACKING == 3200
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
}`,mw=`#define DISTANCE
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
}`,gw=`#define DISTANCE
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
}`,_w=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,yw=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xw=`uniform float scale;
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
}`,vw=`uniform vec3 diffuse;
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
}`,bw=`#include <common>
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
}`,Mw=`uniform vec3 diffuse;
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
}`,ww=`#define LAMBERT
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
}`,Sw=`#define LAMBERT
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
}`,Tw=`#define MATCAP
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
}`,Ew=`#define MATCAP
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
}`,Aw=`#define NORMAL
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
}`,Cw=`#define NORMAL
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
}`,Rw=`#define PHONG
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
}`,Pw=`#define PHONG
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
}`,Iw=`#define STANDARD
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
}`,Dw=`#define STANDARD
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
}`,Lw=`#define TOON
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
}`,Nw=`#define TOON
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
}`,Uw=`uniform float size;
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
}`,Ow=`uniform vec3 diffuse;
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
}`,Fw=`#include <common>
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
}`,kw=`uniform vec3 color;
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
}`,Bw=`uniform float rotation;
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
}`,zw=`uniform vec3 diffuse;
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
}`,ye={alphahash_fragment:lM,alphahash_pars_fragment:cM,alphamap_fragment:hM,alphamap_pars_fragment:uM,alphatest_fragment:fM,alphatest_pars_fragment:dM,aomap_fragment:pM,aomap_pars_fragment:mM,batching_pars_vertex:gM,batching_vertex:_M,begin_vertex:yM,beginnormal_vertex:xM,bsdfs:vM,iridescence_fragment:bM,bumpmap_pars_fragment:MM,clipping_planes_fragment:wM,clipping_planes_pars_fragment:SM,clipping_planes_pars_vertex:TM,clipping_planes_vertex:EM,color_fragment:AM,color_pars_fragment:CM,color_pars_vertex:RM,color_vertex:PM,common:IM,cube_uv_reflection_fragment:DM,defaultnormal_vertex:LM,displacementmap_pars_vertex:NM,displacementmap_vertex:UM,emissivemap_fragment:OM,emissivemap_pars_fragment:FM,colorspace_fragment:kM,colorspace_pars_fragment:BM,envmap_fragment:zM,envmap_common_pars_fragment:VM,envmap_pars_fragment:HM,envmap_pars_vertex:GM,envmap_physical_pars_fragment:t1,envmap_vertex:WM,fog_vertex:XM,fog_pars_vertex:YM,fog_fragment:qM,fog_pars_fragment:$M,gradientmap_pars_fragment:ZM,lightmap_pars_fragment:JM,lights_lambert_fragment:KM,lights_lambert_pars_fragment:jM,lights_pars_begin:QM,lights_toon_fragment:e1,lights_toon_pars_fragment:n1,lights_phong_fragment:i1,lights_phong_pars_fragment:r1,lights_physical_fragment:s1,lights_physical_pars_fragment:o1,lights_fragment_begin:a1,lights_fragment_maps:l1,lights_fragment_end:c1,logdepthbuf_fragment:h1,logdepthbuf_pars_fragment:u1,logdepthbuf_pars_vertex:f1,logdepthbuf_vertex:d1,map_fragment:p1,map_pars_fragment:m1,map_particle_fragment:g1,map_particle_pars_fragment:_1,metalnessmap_fragment:y1,metalnessmap_pars_fragment:x1,morphinstance_vertex:v1,morphcolor_vertex:b1,morphnormal_vertex:M1,morphtarget_pars_vertex:w1,morphtarget_vertex:S1,normal_fragment_begin:T1,normal_fragment_maps:E1,normal_pars_fragment:A1,normal_pars_vertex:C1,normal_vertex:R1,normalmap_pars_fragment:P1,clearcoat_normal_fragment_begin:I1,clearcoat_normal_fragment_maps:D1,clearcoat_pars_fragment:L1,iridescence_pars_fragment:N1,opaque_fragment:U1,packing:O1,premultiplied_alpha_fragment:F1,project_vertex:k1,dithering_fragment:B1,dithering_pars_fragment:z1,roughnessmap_fragment:V1,roughnessmap_pars_fragment:H1,shadowmap_pars_fragment:G1,shadowmap_pars_vertex:W1,shadowmap_vertex:X1,shadowmask_pars_fragment:Y1,skinbase_vertex:q1,skinning_pars_vertex:$1,skinning_vertex:Z1,skinnormal_vertex:J1,specularmap_fragment:K1,specularmap_pars_fragment:j1,tonemapping_fragment:Q1,tonemapping_pars_fragment:tw,transmission_fragment:ew,transmission_pars_fragment:nw,uv_pars_fragment:iw,uv_pars_vertex:rw,uv_vertex:sw,worldpos_vertex:ow,background_vert:aw,background_frag:lw,backgroundCube_vert:cw,backgroundCube_frag:hw,cube_vert:uw,cube_frag:fw,depth_vert:dw,depth_frag:pw,distanceRGBA_vert:mw,distanceRGBA_frag:gw,equirect_vert:_w,equirect_frag:yw,linedashed_vert:xw,linedashed_frag:vw,meshbasic_vert:bw,meshbasic_frag:Mw,meshlambert_vert:ww,meshlambert_frag:Sw,meshmatcap_vert:Tw,meshmatcap_frag:Ew,meshnormal_vert:Aw,meshnormal_frag:Cw,meshphong_vert:Rw,meshphong_frag:Pw,meshphysical_vert:Iw,meshphysical_frag:Dw,meshtoon_vert:Lw,meshtoon_frag:Nw,points_vert:Uw,points_frag:Ow,shadow_vert:Fw,shadow_frag:kw,sprite_vert:Bw,sprite_frag:zw},Nt={common:{diffuse:{value:new jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new me},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new me}},envmap:{envMap:{value:null},envMapRotation:{value:new me},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new me}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new me}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new me},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new me},normalScale:{value:new ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new me},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new me}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new me}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new me}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new jt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0},uvTransform:{value:new me}},sprite:{diffuse:{value:new jt(16777215)},opacity:{value:1},center:{value:new ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new me},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0}}},Qi={basic:{uniforms:Qn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.fog]),vertexShader:ye.meshbasic_vert,fragmentShader:ye.meshbasic_frag},lambert:{uniforms:Qn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new jt(0)}}]),vertexShader:ye.meshlambert_vert,fragmentShader:ye.meshlambert_frag},phong:{uniforms:Qn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new jt(0)},specular:{value:new jt(1118481)},shininess:{value:30}}]),vertexShader:ye.meshphong_vert,fragmentShader:ye.meshphong_frag},standard:{uniforms:Qn([Nt.common,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.roughnessmap,Nt.metalnessmap,Nt.fog,Nt.lights,{emissive:{value:new jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ye.meshphysical_vert,fragmentShader:ye.meshphysical_frag},toon:{uniforms:Qn([Nt.common,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.gradientmap,Nt.fog,Nt.lights,{emissive:{value:new jt(0)}}]),vertexShader:ye.meshtoon_vert,fragmentShader:ye.meshtoon_frag},matcap:{uniforms:Qn([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,{matcap:{value:null}}]),vertexShader:ye.meshmatcap_vert,fragmentShader:ye.meshmatcap_frag},points:{uniforms:Qn([Nt.points,Nt.fog]),vertexShader:ye.points_vert,fragmentShader:ye.points_frag},dashed:{uniforms:Qn([Nt.common,Nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ye.linedashed_vert,fragmentShader:ye.linedashed_frag},depth:{uniforms:Qn([Nt.common,Nt.displacementmap]),vertexShader:ye.depth_vert,fragmentShader:ye.depth_frag},normal:{uniforms:Qn([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,{opacity:{value:1}}]),vertexShader:ye.meshnormal_vert,fragmentShader:ye.meshnormal_frag},sprite:{uniforms:Qn([Nt.sprite,Nt.fog]),vertexShader:ye.sprite_vert,fragmentShader:ye.sprite_frag},background:{uniforms:{uvTransform:{value:new me},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ye.background_vert,fragmentShader:ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new me}},vertexShader:ye.backgroundCube_vert,fragmentShader:ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ye.cube_vert,fragmentShader:ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ye.equirect_vert,fragmentShader:ye.equirect_frag},distanceRGBA:{uniforms:Qn([Nt.common,Nt.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ye.distanceRGBA_vert,fragmentShader:ye.distanceRGBA_frag},shadow:{uniforms:Qn([Nt.lights,Nt.fog,{color:{value:new jt(0)},opacity:{value:1}}]),vertexShader:ye.shadow_vert,fragmentShader:ye.shadow_frag}};Qi.physical={uniforms:Qn([Qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new me},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new me},clearcoatNormalScale:{value:new ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new me},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new me},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new me},sheen:{value:0},sheenColor:{value:new jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new me},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new me},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new me},transmissionSamplerSize:{value:new ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new me},attenuationDistance:{value:0},attenuationColor:{value:new jt(0)},specularColor:{value:new jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new me},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new me},anisotropyVector:{value:new ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new me}}]),vertexShader:ye.meshphysical_vert,fragmentShader:ye.meshphysical_frag};var eh={r:0,b:0,g:0},Ws=new ir,Vw=new ke;function Hw(r,t,e,n,i,s,o){let a=new jt(0),l=s===!0?0:1,c,h,u=null,d=0,f=null;function g(w){let b=w.isScene===!0?w.background:null;return b&&b.isTexture&&(b=(w.backgroundBlurriness>0?e:t).get(b)),b}function _(w){let b=!1,v=g(w);v===null?p(a,l):v&&v.isColor&&(p(v,1),b=!0);let R=r.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(r.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function m(w,b){let v=g(b);v&&(v.isCubeTexture||v.mapping===Xh)?(h===void 0&&(h=new Ge(new An(1,1,1),new Ri({name:"BackgroundCubeMaterial",uniforms:sa(Qi.backgroundCube.uniforms),vertexShader:Qi.backgroundCube.vertexShader,fragmentShader:Qi.backgroundCube.fragmentShader,side:zn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,E,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Ws.copy(b.backgroundRotation),Ws.x*=-1,Ws.y*=-1,Ws.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Ws.y*=-1,Ws.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Vw.makeRotationFromEuler(Ws)),h.material.toneMapped=Re.getTransfer(v.colorSpace)!==Ue,(u!==v||d!==v.version||f!==r.toneMapping)&&(h.material.needsUpdate=!0,u=v,d=v.version,f=r.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Ge(new Rh(2,2),new Ri({name:"BackgroundMaterial",uniforms:sa(Qi.background.uniforms),vertexShader:Qi.background.vertexShader,fragmentShader:Qi.background.fragmentShader,side:fs,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=Re.getTransfer(v.colorSpace)!==Ue,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||f!==r.toneMapping)&&(c.material.needsUpdate=!0,u=v,d=v.version,f=r.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function p(w,b){w.getRGB(eh,iy(r)),n.buffers.color.setClear(eh.r,eh.g,eh.b,b,o)}return{getClearColor:function(){return a},setClearColor:function(w,b=1){a.set(w),l=b,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,p(a,l)},render:_,addToRenderList:m}}function Gw(r,t){let e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=d(null),s=i,o=!1;function a(x,I,U,W,X){let J=!1,H=u(W,U,I);s!==H&&(s=H,c(s.object)),J=f(x,W,U,X),J&&g(x,W,U,X),X!==null&&t.update(X,r.ELEMENT_ARRAY_BUFFER),(J||o)&&(o=!1,v(x,I,U,W),X!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function l(){return r.createVertexArray()}function c(x){return r.bindVertexArray(x)}function h(x){return r.deleteVertexArray(x)}function u(x,I,U){let W=U.wireframe===!0,X=n[x.id];X===void 0&&(X={},n[x.id]=X);let J=X[I.id];J===void 0&&(J={},X[I.id]=J);let H=J[W];return H===void 0&&(H=d(l()),J[W]=H),H}function d(x){let I=[],U=[],W=[];for(let X=0;X<e;X++)I[X]=0,U[X]=0,W[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:U,attributeDivisors:W,object:x,attributes:{},index:null}}function f(x,I,U,W){let X=s.attributes,J=I.attributes,H=0,K=U.getAttributes();for(let $ in K)if(K[$].location>=0){let L=X[$],bt=J[$];if(bt===void 0&&($==="instanceMatrix"&&x.instanceMatrix&&(bt=x.instanceMatrix),$==="instanceColor"&&x.instanceColor&&(bt=x.instanceColor)),L===void 0||L.attribute!==bt||bt&&L.data!==bt.data)return!0;H++}return s.attributesNum!==H||s.index!==W}function g(x,I,U,W){let X={},J=I.attributes,H=0,K=U.getAttributes();for(let $ in K)if(K[$].location>=0){let L=J[$];L===void 0&&($==="instanceMatrix"&&x.instanceMatrix&&(L=x.instanceMatrix),$==="instanceColor"&&x.instanceColor&&(L=x.instanceColor));let bt={};bt.attribute=L,L&&L.data&&(bt.data=L.data),X[$]=bt,H++}s.attributes=X,s.attributesNum=H,s.index=W}function _(){let x=s.newAttributes;for(let I=0,U=x.length;I<U;I++)x[I]=0}function m(x){p(x,0)}function p(x,I){let U=s.newAttributes,W=s.enabledAttributes,X=s.attributeDivisors;U[x]=1,W[x]===0&&(r.enableVertexAttribArray(x),W[x]=1),X[x]!==I&&(r.vertexAttribDivisor(x,I),X[x]=I)}function w(){let x=s.newAttributes,I=s.enabledAttributes;for(let U=0,W=I.length;U<W;U++)I[U]!==x[U]&&(r.disableVertexAttribArray(U),I[U]=0)}function b(x,I,U,W,X,J,H){H===!0?r.vertexAttribIPointer(x,I,U,X,J):r.vertexAttribPointer(x,I,U,W,X,J)}function v(x,I,U,W){_();let X=W.attributes,J=U.getAttributes(),H=I.defaultAttributeValues;for(let K in J){let $=J[K];if($.location>=0){let tt=X[K];if(tt===void 0&&(K==="instanceMatrix"&&x.instanceMatrix&&(tt=x.instanceMatrix),K==="instanceColor"&&x.instanceColor&&(tt=x.instanceColor)),tt!==void 0){let L=tt.normalized,bt=tt.itemSize,kt=t.get(tt);if(kt===void 0)continue;let Kt=kt.buffer,j=kt.type,at=kt.bytesPerElement,ut=j===r.INT||j===r.UNSIGNED_INT||tt.gpuType===Bp;if(tt.isInterleavedBufferAttribute){let st=tt.data,Et=st.stride,Dt=tt.offset;if(st.isInstancedInterleavedBuffer){for(let Zt=0;Zt<$.locationSize;Zt++)p($.location+Zt,st.meshPerAttribute);x.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let Zt=0;Zt<$.locationSize;Zt++)m($.location+Zt);r.bindBuffer(r.ARRAY_BUFFER,Kt);for(let Zt=0;Zt<$.locationSize;Zt++)b($.location+Zt,bt/$.locationSize,j,L,Et*at,(Dt+bt/$.locationSize*Zt)*at,ut)}else{if(tt.isInstancedBufferAttribute){for(let st=0;st<$.locationSize;st++)p($.location+st,tt.meshPerAttribute);x.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let st=0;st<$.locationSize;st++)m($.location+st);r.bindBuffer(r.ARRAY_BUFFER,Kt);for(let st=0;st<$.locationSize;st++)b($.location+st,bt/$.locationSize,j,L,bt*at,bt/$.locationSize*st*at,ut)}}else if(H!==void 0){let L=H[K];if(L!==void 0)switch(L.length){case 2:r.vertexAttrib2fv($.location,L);break;case 3:r.vertexAttrib3fv($.location,L);break;case 4:r.vertexAttrib4fv($.location,L);break;default:r.vertexAttrib1fv($.location,L)}}}}w()}function R(){D();for(let x in n){let I=n[x];for(let U in I){let W=I[U];for(let X in W)h(W[X].object),delete W[X];delete I[U]}delete n[x]}}function E(x){if(n[x.id]===void 0)return;let I=n[x.id];for(let U in I){let W=I[U];for(let X in W)h(W[X].object),delete W[X];delete I[U]}delete n[x.id]}function T(x){for(let I in n){let U=n[I];if(U[x.id]===void 0)continue;let W=U[x.id];for(let X in W)h(W[X].object),delete W[X];delete U[x.id]}}function D(){M(),o=!0,s!==i&&(s=i,c(s.object))}function M(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:D,resetDefaultState:M,dispose:R,releaseStatesOfGeometry:E,releaseStatesOfProgram:T,initAttributes:_,enableAttribute:m,disableUnusedAttributes:w}}function Ww(r,t,e){let n;function i(c){n=c}function s(c,h){r.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(r.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,n,1)}function l(c,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*d[_];e.update(g,n,1)}}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Xw(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(T){return!(T!==Vi&&n.convert(T)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let D=T===vl&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==Pr&&n.convert(T)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==nr&&!D)}function l(T){if(T==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),w=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),b=r.getParameter(r.MAX_VARYING_VECTORS),v=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,E=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:w,maxVaryings:b,maxFragmentUniforms:v,vertexTextures:R,maxSamples:E}}function Yw(r){let t=this,e=null,n=0,i=!1,s=!1,o=new Er,a=new me,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=r.get(u);if(!i||g===null||g.length===0||s&&!m)s?h(null):c();else{let w=s?0:n,b=w*4,v=p.clippingState||null;l.value=v,v=h(g,d,b,f);for(let R=0;R!==b;++R)v[R]=e[R];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let p=f+_*4,w=d.matrixWorldInverse;a.getNormalMatrix(w),(m===null||m.length<p)&&(m=new Float32Array(p));for(let b=0,v=f;b!==_;++b,v+=4)o.copy(u[b]).applyMatrix4(w,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function qw(r){let t=new WeakMap;function e(o,a){return a===Cd?o.mapping=ea:a===Rd&&(o.mapping=na),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Cd||a===Rd)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new up(l.height);return c.fromEquirectangularTexture(r,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}var Ph=class extends Ah{constructor(t=-1,e=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Zo=4,l0=[.125,.215,.35,.446,.526,.582],$s=20,ad=new Ph,c0=new jt,ld=null,cd=0,hd=0,ud=!1,Ys=(1+Math.sqrt(5))/2,Go=1/Ys,h0=[new V(-Ys,Go,0),new V(Ys,Go,0),new V(-Go,0,Ys),new V(Go,0,Ys),new V(0,Ys,-Go),new V(0,Ys,Go),new V(-1,1,-1),new V(1,1,-1),new V(-1,1,1),new V(1,1,1)],Ih=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){ld=this._renderer.getRenderTarget(),cd=this._renderer.getActiveCubeFace(),hd=this._renderer.getActiveMipmapLevel(),ud=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,n,i,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=d0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=f0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ld,cd,hd),this._renderer.xr.enabled=ud,t.scissorTest=!1,nh(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ea||t.mapping===na?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ld=this._renderer.getRenderTarget(),cd=this._renderer.getActiveCubeFace(),hd=this._renderer.getActiveMipmapLevel(),ud=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:er,minFilter:er,generateMipmaps:!1,type:vl,format:Vi,colorSpace:la,depthBuffer:!1},i=u0(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=u0(t,e,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=$w(s)),this._blurMaterial=Zw(s,t,e)}return i}_compileMaterial(t){let e=new Ge(this._lodPlanes[0],t);this._renderer.compile(e,ad)}_sceneToCubeUV(t,e,n,i){let a=new Bn(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(c0),h.toneMapping=hs,h.autoClear=!1;let f=new Nr({name:"PMREM.Background",side:zn,depthWrite:!1,depthTest:!1}),g=new Ge(new An,f),_=!1,m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,_=!0):(f.color.copy(c0),_=!0);for(let p=0;p<6;p++){let w=p%3;w===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):w===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let b=this._cubeSize;nh(i,w*b,p>2?b:0,b,b),h.setRenderTarget(i),_&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===ea||t.mapping===na;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=d0()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=f0());let s=i?this._cubemapMaterial:this._equirectMaterial,o=new Ge(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;let l=this._cubeSize;nh(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,ad)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=h0[(i-s-1)%h0.length];this._blur(t,s-1,s,o,a)}e.autoClear=n}_blur(t,e,n,i,s){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",s),this._halfBlur(o,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ge(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*$s-1),_=s/g,m=isFinite(s)?1+Math.floor(h*_):$s;m>$s&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${$s}`);let p=[],w=0;for(let T=0;T<$s;++T){let D=T/_,M=Math.exp(-D*D/2);p.push(M),T===0?w+=M:T<m&&(w+=2*M)}for(let T=0;T<p.length;T++)p[T]=p[T]/w;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:b}=this;d.dTheta.value=g,d.mipInt.value=b-n;let v=this._sizeLods[i],R=3*v*(i>b-Zo?i-b+Zo:0),E=4*(this._cubeSize-v);nh(e,R,E,3*v,2*v),l.setRenderTarget(e),l.render(u,ad)}};function $w(r){let t=[],e=[],n=[],i=r,s=r-Zo+1+l0.length;for(let o=0;o<s;o++){let a=Math.pow(2,i);e.push(a);let l=1/a;o>r-Zo?l=l0[o-r+Zo-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,_=3,m=2,p=1,w=new Float32Array(_*g*f),b=new Float32Array(m*g*f),v=new Float32Array(p*g*f);for(let E=0;E<f;E++){let T=E%3*2/3-1,D=E>2?0:-1,M=[T,D,0,T+2/3,D,0,T+2/3,D+1,0,T,D,0,T+2/3,D+1,0,T,D+1,0];w.set(M,_*g*E),b.set(d,m*g*E);let x=[E,E,E,E,E,E];v.set(x,p*g*E)}let R=new Vn;R.setAttribute("position",new ci(w,_)),R.setAttribute("uv",new ci(b,m)),R.setAttribute("faceIndex",new ci(v,p)),t.push(R),i>Zo&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function u0(r,t,e){let n=new Ir(r,t,e);return n.texture.mapping=Xh,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function nh(r,t,e,n,i){r.viewport.set(t,e,n,i),r.scissor.set(t,e,n,i)}function Zw(r,t,e){let n=new Float32Array($s),i=new V(0,1,0);return new Ri({name:"SphericalGaussianBlur",defines:{n:$s,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Yp(),fragmentShader:`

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
		`,blending:cs,depthTest:!1,depthWrite:!1})}function f0(){return new Ri({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Yp(),fragmentShader:`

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
		`,blending:cs,depthTest:!1,depthWrite:!1})}function d0(){return new Ri({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Yp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:cs,depthTest:!1,depthWrite:!1})}function Yp(){return`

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
	`}function Jw(r){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Cd||l===Rd,h=l===ea||l===na;if(c||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Ih(r)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&i(f)?(e===null&&(e=new Ih(r)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function i(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Kw(r){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&hl("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function jw(r,t,e,n){let i={},s=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let _=d.morphAttributes[g];for(let m=0,p=_.length;m<p;m++)t.remove(_[m])}d.removeEventListener("dispose",o),delete i[d.id];let f=s.get(d);f&&(t.remove(f),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let g in d)t.update(d[g],r.ARRAY_BUFFER);let f=u.morphAttributes;for(let g in f){let _=f[g];for(let m=0,p=_.length;m<p;m++)t.update(_[m],r.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,g=u.attributes.position,_=0;if(f!==null){let w=f.array;_=f.version;for(let b=0,v=w.length;b<v;b+=3){let R=w[b+0],E=w[b+1],T=w[b+2];d.push(R,E,E,T,T,R)}}else if(g!==void 0){let w=g.array;_=g.version;for(let b=0,v=w.length/3-1;b<v;b+=3){let R=b+0,E=b+1,T=b+2;d.push(R,E,E,T,T,R)}}else return;let m=new(ey(d)?Eh:Th)(d,1);m.version=_;let p=s.get(u);p&&t.remove(p),s.set(u,m)}function h(u){let d=s.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Qw(r,t,e){let n;function i(d){n=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,f){r.drawElements(n,f,s,d*o),e.update(f,n,1)}function c(d,f,g){g!==0&&(r.drawElementsInstanced(n,f,s,d*o,g),e.update(f,n,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function u(d,f,g,_){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,s,d,0,_,0,g);let p=0;for(let w=0;w<g;w++)p+=f[w]*_[w];e.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function tS(r){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case r.TRIANGLES:e.triangles+=a*(s/3);break;case r.LINES:e.lines+=a*(s/2);break;case r.LINE_STRIP:e.lines+=a*(s-1);break;case r.LINE_LOOP:e.lines+=a*s;break;case r.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function eS(r,t,e){let n=new WeakMap,i=new Fe;function s(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let M=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],b=0;f===!0&&(b=1),g===!0&&(b=2),_===!0&&(b=3);let v=a.attributes.position.count*b,R=1;v>t.maxTextureSize&&(R=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let E=new Float32Array(v*R*4*u),T=new Mh(E,v,R,u);T.type=nr,T.needsUpdate=!0;let D=b*4;for(let x=0;x<u;x++){let I=m[x],U=p[x],W=w[x],X=v*R*4*x;for(let J=0;J<I.count;J++){let H=J*D;f===!0&&(i.fromBufferAttribute(I,J),E[X+H+0]=i.x,E[X+H+1]=i.y,E[X+H+2]=i.z,E[X+H+3]=0),g===!0&&(i.fromBufferAttribute(U,J),E[X+H+4]=i.x,E[X+H+5]=i.y,E[X+H+6]=i.z,E[X+H+7]=0),_===!0&&(i.fromBufferAttribute(W,J),E[X+H+8]=i.x,E[X+H+9]=i.y,E[X+H+10]=i.z,E[X+H+11]=W.itemSize===4?i.w:1)}}d={count:u,texture:T,size:new ge(v,R)},n.set(a,d),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(r,"morphTargetBaseInfluence",g),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}return{update:s}}function nS(r,t,e,n){let i=new WeakMap;function s(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,r.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function o(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:o}}var Dh=class extends hi{constructor(t,e,n,i,s,o,a,l,c,h=Ko){if(h!==Ko&&h!==ra)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ko&&(n=Ks),n===void 0&&h===ra&&(n=ia),super(null,i,s,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:bi,this.minFilter=l!==void 0?l:bi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},sy=new hi,p0=new Dh(1,1),oy=new Mh,ay=new cp,ly=new Ch,m0=[],g0=[],_0=new Float32Array(16),y0=new Float32Array(9),x0=new Float32Array(4);function ca(r,t,e){let n=r[0];if(n<=0||n>0)return r;let i=t*e,s=m0[i];if(s===void 0&&(s=new Float32Array(i),m0[i]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,r[o].toArray(s,a)}return s}function gn(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function _n(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function qh(r,t){let e=g0[t];e===void 0&&(e=new Int32Array(t),g0[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function iS(r,t){let e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function rS(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;r.uniform2fv(this.addr,t),_n(e,t)}}function sS(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(gn(e,t))return;r.uniform3fv(this.addr,t),_n(e,t)}}function oS(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;r.uniform4fv(this.addr,t),_n(e,t)}}function aS(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(gn(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),_n(e,t)}else{if(gn(e,n))return;x0.set(n),r.uniformMatrix2fv(this.addr,!1,x0),_n(e,n)}}function lS(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(gn(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),_n(e,t)}else{if(gn(e,n))return;y0.set(n),r.uniformMatrix3fv(this.addr,!1,y0),_n(e,n)}}function cS(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(gn(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),_n(e,t)}else{if(gn(e,n))return;_0.set(n),r.uniformMatrix4fv(this.addr,!1,_0),_n(e,n)}}function hS(r,t){let e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function uS(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;r.uniform2iv(this.addr,t),_n(e,t)}}function fS(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(gn(e,t))return;r.uniform3iv(this.addr,t),_n(e,t)}}function dS(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;r.uniform4iv(this.addr,t),_n(e,t)}}function pS(r,t){let e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function mS(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;r.uniform2uiv(this.addr,t),_n(e,t)}}function gS(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(gn(e,t))return;r.uniform3uiv(this.addr,t),_n(e,t)}}function _S(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;r.uniform4uiv(this.addr,t),_n(e,t)}}function yS(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(p0.compareFunction=ty,s=p0):s=sy,e.setTexture2D(t||s,i)}function xS(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||ay,i)}function vS(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||ly,i)}function bS(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||oy,i)}function MS(r){switch(r){case 5126:return iS;case 35664:return rS;case 35665:return sS;case 35666:return oS;case 35674:return aS;case 35675:return lS;case 35676:return cS;case 5124:case 35670:return hS;case 35667:case 35671:return uS;case 35668:case 35672:return fS;case 35669:case 35673:return dS;case 5125:return pS;case 36294:return mS;case 36295:return gS;case 36296:return _S;case 35678:case 36198:case 36298:case 36306:case 35682:return yS;case 35679:case 36299:case 36307:return xS;case 35680:case 36300:case 36308:case 36293:return vS;case 36289:case 36303:case 36311:case 36292:return bS}}function wS(r,t){r.uniform1fv(this.addr,t)}function SS(r,t){let e=ca(t,this.size,2);r.uniform2fv(this.addr,e)}function TS(r,t){let e=ca(t,this.size,3);r.uniform3fv(this.addr,e)}function ES(r,t){let e=ca(t,this.size,4);r.uniform4fv(this.addr,e)}function AS(r,t){let e=ca(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function CS(r,t){let e=ca(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function RS(r,t){let e=ca(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function PS(r,t){r.uniform1iv(this.addr,t)}function IS(r,t){r.uniform2iv(this.addr,t)}function DS(r,t){r.uniform3iv(this.addr,t)}function LS(r,t){r.uniform4iv(this.addr,t)}function NS(r,t){r.uniform1uiv(this.addr,t)}function US(r,t){r.uniform2uiv(this.addr,t)}function OS(r,t){r.uniform3uiv(this.addr,t)}function FS(r,t){r.uniform4uiv(this.addr,t)}function kS(r,t,e){let n=this.cache,i=t.length,s=qh(e,i);gn(n,s)||(r.uniform1iv(this.addr,s),_n(n,s));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||sy,s[o])}function BS(r,t,e){let n=this.cache,i=t.length,s=qh(e,i);gn(n,s)||(r.uniform1iv(this.addr,s),_n(n,s));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||ay,s[o])}function zS(r,t,e){let n=this.cache,i=t.length,s=qh(e,i);gn(n,s)||(r.uniform1iv(this.addr,s),_n(n,s));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||ly,s[o])}function VS(r,t,e){let n=this.cache,i=t.length,s=qh(e,i);gn(n,s)||(r.uniform1iv(this.addr,s),_n(n,s));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||oy,s[o])}function HS(r){switch(r){case 5126:return wS;case 35664:return SS;case 35665:return TS;case 35666:return ES;case 35674:return AS;case 35675:return CS;case 35676:return RS;case 5124:case 35670:return PS;case 35667:case 35671:return IS;case 35668:case 35672:return DS;case 35669:case 35673:return LS;case 5125:return NS;case 36294:return US;case 36295:return OS;case 36296:return FS;case 35678:case 36198:case 36298:case 36306:case 35682:return kS;case 35679:case 36299:case 36307:return BS;case 35680:case 36300:case 36308:case 36293:return zS;case 36289:case 36303:case 36311:case 36292:return VS}}var fp=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=MS(e.type)}},dp=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=HS(e.type)}},pp=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let s=0,o=i.length;s!==o;++s){let a=i[s];a.setValue(t,e[a.id],n)}}},fd=/(\w+)(\])?(\[|\.)?/g;function v0(r,t){r.seq.push(t),r.map[t.id]=t}function GS(r,t,e){let n=r.name,i=n.length;for(fd.lastIndex=0;;){let s=fd.exec(n),o=fd.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){v0(e,c===void 0?new fp(a,r,t):new dp(a,r,t));break}else{let u=e.map[a];u===void 0&&(u=new pp(a),v0(e,u)),e=u}}}var Qo=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=t.getActiveUniform(e,i),o=t.getUniformLocation(e,s.name);GS(s,o,this)}}setValue(t,e,n,i){let s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,o=e.length;s!==o;++s){let a=e[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,s=t.length;i!==s;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function b0(r,t,e){let n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}var WS=37297,XS=0;function YS(r,t){let e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=i;o<s;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var M0=new me;function qS(r){Re._getMatrix(M0,Re.workingColorSpace,r);let t=`mat3( ${M0.elements.map(e=>e.toFixed(4))} )`;switch(Re.getTransfer(r)){case Yh:return[t,"LinearTransferOETF"];case Ue:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function w0(r,t,e){let n=r.getShaderParameter(t,r.COMPILE_STATUS),i=r.getShaderInfoLog(t).trim();if(n&&i==="")return"";let s=/ERROR: 0:(\d+)/.exec(i);if(s){let o=parseInt(s[1]);return e.toUpperCase()+`

`+i+`

`+YS(r.getShaderSource(t),o)}else return i}function $S(r,t){let e=qS(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function ZS(r,t){let e;switch(t){case vb:e="Linear";break;case bb:e="Reinhard";break;case Mb:e="Cineon";break;case wb:e="ACESFilmic";break;case Tb:e="AgX";break;case Eb:e="Neutral";break;case Sb:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ih=new V;function JS(){Re.getLuminanceCoefficients(ih);let r=ih.x.toFixed(4),t=ih.y.toFixed(4),e=ih.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function KS(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ul).join(`
`)}function jS(r){let t=[];for(let e in r){let n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function QS(r,t){let e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(t,i),o=s.name,a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:r.getAttribLocation(t,o),locationSize:a}}return e}function ul(r){return r!==""}function S0(r,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function T0(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var tT=/^[ \t]*#include +<([\w\d./]+)>/gm;function mp(r){return r.replace(tT,nT)}var eT=new Map;function nT(r,t){let e=ye[t];if(e===void 0){let n=eT.get(t);if(n!==void 0)e=ye[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return mp(e)}var iT=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function E0(r){return r.replace(iT,rT)}function rT(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function A0(r){let t=`precision ${r.precision} float;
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
#define LOW_PRECISION`),t}function sT(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===V0?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===Qv?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===Tr&&(t="SHADOWMAP_TYPE_VSM"),t}function oT(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case ea:case na:t="ENVMAP_TYPE_CUBE";break;case Xh:t="ENVMAP_TYPE_CUBE_UV";break}return t}function aT(r){let t="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case na:t="ENVMAP_MODE_REFRACTION";break}return t}function lT(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case H0:t="ENVMAP_BLENDING_MULTIPLY";break;case yb:t="ENVMAP_BLENDING_MIX";break;case xb:t="ENVMAP_BLENDING_ADD";break}return t}function cT(r){let t=r.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function hT(r,t,e,n){let i=r.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,l=sT(e),c=oT(e),h=aT(e),u=lT(e),d=cT(e),f=KS(e),g=jS(s),_=i.createProgram(),m,p,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ul).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ul).join(`
`),p.length>0&&(p+=`
`)):(m=[A0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ul).join(`
`),p=[A0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==hs?"#define TONE_MAPPING":"",e.toneMapping!==hs?ye.tonemapping_pars_fragment:"",e.toneMapping!==hs?ZS("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ye.colorspace_pars_fragment,$S("linearToOutputTexel",e.outputColorSpace),JS(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ul).join(`
`)),o=mp(o),o=S0(o,e),o=T0(o,e),a=mp(a),a=S0(a,e),a=T0(a,e),o=E0(o),a=E0(a),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===V_?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===V_?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=w+m+o,v=w+p+a,R=b0(i,i.VERTEX_SHADER,b),E=b0(i,i.FRAGMENT_SHADER,v);i.attachShader(_,R),i.attachShader(_,E),e.index0AttributeName!==void 0?i.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function T(I){if(r.debug.checkShaderErrors){let U=i.getProgramInfoLog(_).trim(),W=i.getShaderInfoLog(R).trim(),X=i.getShaderInfoLog(E).trim(),J=!0,H=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(J=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,_,R,E);else{let K=w0(i,R,"vertex"),$=w0(i,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+U+`
`+K+`
`+$)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(W===""||X==="")&&(H=!1);H&&(I.diagnostics={runnable:J,programLog:U,vertexShader:{log:W,prefix:m},fragmentShader:{log:X,prefix:p}})}i.deleteShader(R),i.deleteShader(E),D=new Qo(i,_),M=QS(i,_)}let D;this.getUniforms=function(){return D===void 0&&T(this),D};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let x=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=i.getProgramParameter(_,WS)),x},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=XS++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=R,this.fragmentShader=E,this}var uT=0,gp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new _p(t),e.set(t,n)),n}},_p=class{constructor(t){this.id=uT++,this.code=t,this.usedTimes=0}};function fT(r,t,e,n,i,s,o){let a=new Sh,l=new gp,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures,f=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,x,I,U,W){let X=U.fog,J=W.geometry,H=M.isMeshStandardMaterial?U.environment:null,K=(M.isMeshStandardMaterial?e:t).get(M.envMap||H),$=K&&K.mapping===Xh?K.image.height:null,tt=g[M.type];M.precision!==null&&(f=i.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));let L=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,bt=L!==void 0?L.length:0,kt=0;J.morphAttributes.position!==void 0&&(kt=1),J.morphAttributes.normal!==void 0&&(kt=2),J.morphAttributes.color!==void 0&&(kt=3);let Kt,j,at,ut;if(tt){let St=Qi[tt];Kt=St.vertexShader,j=St.fragmentShader}else Kt=M.vertexShader,j=M.fragmentShader,l.update(M),at=l.getVertexShaderID(M),ut=l.getFragmentShaderID(M);let st=r.getRenderTarget(),Et=r.state.buffers.depth.getReversed(),Dt=W.isInstancedMesh===!0,Zt=W.isBatchedMesh===!0,Yt=!!M.map,Ut=!!M.matcap,Bt=!!K,O=!!M.aoMap,se=!!M.lightMap,qt=!!M.bumpMap,q=!!M.normalMap,Rt=!!M.displacementMap,ee=!!M.emissiveMap,Lt=!!M.metalnessMap,C=!!M.roughnessMap,S=M.anisotropy>0,k=M.clearcoat>0,nt=M.dispersion>0,ot=M.iridescence>0,et=M.sheen>0,wt=M.transmission>0,yt=S&&!!M.anisotropyMap,Tt=k&&!!M.clearcoatMap,re=k&&!!M.clearcoatNormalMap,pt=k&&!!M.clearcoatRoughnessMap,_t=ot&&!!M.iridescenceMap,$t=ot&&!!M.iridescenceThicknessMap,Xt=et&&!!M.sheenColorMap,Ct=et&&!!M.sheenRoughnessMap,oe=!!M.specularMap,Qt=!!M.specularColorMap,he=!!M.specularIntensityMap,N=wt&&!!M.transmissionMap,mt=wt&&!!M.thicknessMap,Q=!!M.gradientMap,it=!!M.alphaMap,Mt=M.alphaTest>0,xt=!!M.alphaHash,Gt=!!M.extensions,Me=hs;M.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(Me=r.toneMapping);let Pe={shaderID:tt,shaderType:M.type,shaderName:M.name,vertexShader:Kt,fragmentShader:j,defines:M.defines,customVertexShaderID:at,customFragmentShaderID:ut,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:Zt,batchingColor:Zt&&W._colorsTexture!==null,instancing:Dt,instancingColor:Dt&&W.instanceColor!==null,instancingMorph:Dt&&W.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:st===null?r.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:la,alphaToCoverage:!!M.alphaToCoverage,map:Yt,matcap:Ut,envMap:Bt,envMapMode:Bt&&K.mapping,envMapCubeUVHeight:$,aoMap:O,lightMap:se,bumpMap:qt,normalMap:q,displacementMap:d&&Rt,emissiveMap:ee,normalMapObjectSpace:q&&M.normalMapType===Pb,normalMapTangentSpace:q&&M.normalMapType===Q0,metalnessMap:Lt,roughnessMap:C,anisotropy:S,anisotropyMap:yt,clearcoat:k,clearcoatMap:Tt,clearcoatNormalMap:re,clearcoatRoughnessMap:pt,dispersion:nt,iridescence:ot,iridescenceMap:_t,iridescenceThicknessMap:$t,sheen:et,sheenColorMap:Xt,sheenRoughnessMap:Ct,specularMap:oe,specularColorMap:Qt,specularIntensityMap:he,transmission:wt,transmissionMap:N,thicknessMap:mt,gradientMap:Q,opaque:M.transparent===!1&&M.blending===Jo&&M.alphaToCoverage===!1,alphaMap:it,alphaTest:Mt,alphaHash:xt,combine:M.combine,mapUv:Yt&&_(M.map.channel),aoMapUv:O&&_(M.aoMap.channel),lightMapUv:se&&_(M.lightMap.channel),bumpMapUv:qt&&_(M.bumpMap.channel),normalMapUv:q&&_(M.normalMap.channel),displacementMapUv:Rt&&_(M.displacementMap.channel),emissiveMapUv:ee&&_(M.emissiveMap.channel),metalnessMapUv:Lt&&_(M.metalnessMap.channel),roughnessMapUv:C&&_(M.roughnessMap.channel),anisotropyMapUv:yt&&_(M.anisotropyMap.channel),clearcoatMapUv:Tt&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:re&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:pt&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:_t&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:$t&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:Xt&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:Ct&&_(M.sheenRoughnessMap.channel),specularMapUv:oe&&_(M.specularMap.channel),specularColorMapUv:Qt&&_(M.specularColorMap.channel),specularIntensityMapUv:he&&_(M.specularIntensityMap.channel),transmissionMapUv:N&&_(M.transmissionMap.channel),thicknessMapUv:mt&&_(M.thicknessMap.channel),alphaMapUv:it&&_(M.alphaMap.channel),vertexTangents:!!J.attributes.tangent&&(q||S),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!J.attributes.uv&&(Yt||it),fog:!!X,useFog:M.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Et,skinning:W.isSkinnedMesh===!0,morphTargets:J.morphAttributes.position!==void 0,morphNormals:J.morphAttributes.normal!==void 0,morphColors:J.morphAttributes.color!==void 0,morphTargetsCount:bt,morphTextureStride:kt,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:r.shadowMap.enabled&&I.length>0,shadowMapType:r.shadowMap.type,toneMapping:Me,decodeVideoTexture:Yt&&M.map.isVideoTexture===!0&&Re.getTransfer(M.map.colorSpace)===Ue,decodeVideoTextureEmissive:ee&&M.emissiveMap.isVideoTexture===!0&&Re.getTransfer(M.emissiveMap.colorSpace)===Ue,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Ar,flipSided:M.side===zn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Gt&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Gt&&M.extensions.multiDraw===!0||Zt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Pe.vertexUv1s=c.has(1),Pe.vertexUv2s=c.has(2),Pe.vertexUv3s=c.has(3),c.clear(),Pe}function p(M){let x=[];if(M.shaderID?x.push(M.shaderID):(x.push(M.customVertexShaderID),x.push(M.customFragmentShaderID)),M.defines!==void 0)for(let I in M.defines)x.push(I),x.push(M.defines[I]);return M.isRawShaderMaterial===!1&&(w(x,M),b(x,M),x.push(r.outputColorSpace)),x.push(M.customProgramCacheKey),x.join()}function w(M,x){M.push(x.precision),M.push(x.outputColorSpace),M.push(x.envMapMode),M.push(x.envMapCubeUVHeight),M.push(x.mapUv),M.push(x.alphaMapUv),M.push(x.lightMapUv),M.push(x.aoMapUv),M.push(x.bumpMapUv),M.push(x.normalMapUv),M.push(x.displacementMapUv),M.push(x.emissiveMapUv),M.push(x.metalnessMapUv),M.push(x.roughnessMapUv),M.push(x.anisotropyMapUv),M.push(x.clearcoatMapUv),M.push(x.clearcoatNormalMapUv),M.push(x.clearcoatRoughnessMapUv),M.push(x.iridescenceMapUv),M.push(x.iridescenceThicknessMapUv),M.push(x.sheenColorMapUv),M.push(x.sheenRoughnessMapUv),M.push(x.specularMapUv),M.push(x.specularColorMapUv),M.push(x.specularIntensityMapUv),M.push(x.transmissionMapUv),M.push(x.thicknessMapUv),M.push(x.combine),M.push(x.fogExp2),M.push(x.sizeAttenuation),M.push(x.morphTargetsCount),M.push(x.morphAttributeCount),M.push(x.numDirLights),M.push(x.numPointLights),M.push(x.numSpotLights),M.push(x.numSpotLightMaps),M.push(x.numHemiLights),M.push(x.numRectAreaLights),M.push(x.numDirLightShadows),M.push(x.numPointLightShadows),M.push(x.numSpotLightShadows),M.push(x.numSpotLightShadowsWithMaps),M.push(x.numLightProbes),M.push(x.shadowMapType),M.push(x.toneMapping),M.push(x.numClippingPlanes),M.push(x.numClipIntersection),M.push(x.depthPacking)}function b(M,x){a.disableAll(),x.supportsVertexTextures&&a.enable(0),x.instancing&&a.enable(1),x.instancingColor&&a.enable(2),x.instancingMorph&&a.enable(3),x.matcap&&a.enable(4),x.envMap&&a.enable(5),x.normalMapObjectSpace&&a.enable(6),x.normalMapTangentSpace&&a.enable(7),x.clearcoat&&a.enable(8),x.iridescence&&a.enable(9),x.alphaTest&&a.enable(10),x.vertexColors&&a.enable(11),x.vertexAlphas&&a.enable(12),x.vertexUv1s&&a.enable(13),x.vertexUv2s&&a.enable(14),x.vertexUv3s&&a.enable(15),x.vertexTangents&&a.enable(16),x.anisotropy&&a.enable(17),x.alphaHash&&a.enable(18),x.batching&&a.enable(19),x.dispersion&&a.enable(20),x.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reverseDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),M.push(a.mask)}function v(M){let x=g[M.type],I;if(x){let U=Qi[x];I=nM.clone(U.uniforms)}else I=M.uniforms;return I}function R(M,x){let I;for(let U=0,W=h.length;U<W;U++){let X=h[U];if(X.cacheKey===x){I=X,++I.usedTimes;break}}return I===void 0&&(I=new hT(r,x,M,s),h.push(I)),I}function E(M){if(--M.usedTimes===0){let x=h.indexOf(M);h[x]=h[h.length-1],h.pop(),M.destroy()}}function T(M){l.remove(M)}function D(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:R,releaseProgram:E,releaseShaderCache:T,programs:h,dispose:D}}function dT(){let r=new WeakMap;function t(o){return r.has(o)}function e(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,l){r.get(o)[a]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function pT(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function C0(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function R0(){let r=[],t=0,e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function o(u,d,f,g,_,m){let p=r[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},r[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),t++,p}function a(u,d,f,g,_,m){let p=o(u,d,f,g,_,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):e.push(p)}function l(u,d,f,g,_,m){let p=o(u,d,f,g,_,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||pT),n.length>1&&n.sort(d||C0),i.length>1&&i.sort(d||C0)}function h(){for(let u=t,d=r.length;u<d;u++){let f=r[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:a,unshift:l,finish:h,sort:c}}function mT(){let r=new WeakMap;function t(n,i){let s=r.get(n),o;return s===void 0?(o=new R0,r.set(n,[o])):i>=s.length?(o=new R0,s.push(o)):o=s[i],o}function e(){r=new WeakMap}return{get:t,dispose:e}}function gT(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new V,color:new jt};break;case"SpotLight":e={position:new V,direction:new V,color:new jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new jt,groundColor:new jt};break;case"RectAreaLight":e={color:new jt,position:new V,halfWidth:new V,halfHeight:new V};break}return r[t.id]=e,e}}}function _T(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}var yT=0;function xT(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function vT(r){let t=new gT,e=_T(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new V);let i=new V,s=new ke,o=new ke;function a(c){let h=0,u=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,w=0,b=0,v=0,R=0,E=0,T=0;c.sort(xT);for(let M=0,x=c.length;M<x;M++){let I=c[M],U=I.color,W=I.intensity,X=I.distance,J=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=U.r*W,u+=U.g*W,d+=U.b*W;else if(I.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(I.sh.coefficients[H],W);T++}else if(I.isDirectionalLight){let H=t.get(I);if(H.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let K=I.shadow,$=e.get(I);$.shadowIntensity=K.intensity,$.shadowBias=K.bias,$.shadowNormalBias=K.normalBias,$.shadowRadius=K.radius,$.shadowMapSize=K.mapSize,n.directionalShadow[f]=$,n.directionalShadowMap[f]=J,n.directionalShadowMatrix[f]=I.shadow.matrix,w++}n.directional[f]=H,f++}else if(I.isSpotLight){let H=t.get(I);H.position.setFromMatrixPosition(I.matrixWorld),H.color.copy(U).multiplyScalar(W),H.distance=X,H.coneCos=Math.cos(I.angle),H.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),H.decay=I.decay,n.spot[_]=H;let K=I.shadow;if(I.map&&(n.spotLightMap[R]=I.map,R++,K.updateMatrices(I),I.castShadow&&E++),n.spotLightMatrix[_]=K.matrix,I.castShadow){let $=e.get(I);$.shadowIntensity=K.intensity,$.shadowBias=K.bias,$.shadowNormalBias=K.normalBias,$.shadowRadius=K.radius,$.shadowMapSize=K.mapSize,n.spotShadow[_]=$,n.spotShadowMap[_]=J,v++}_++}else if(I.isRectAreaLight){let H=t.get(I);H.color.copy(U).multiplyScalar(W),H.halfWidth.set(I.width*.5,0,0),H.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=H,m++}else if(I.isPointLight){let H=t.get(I);if(H.color.copy(I.color).multiplyScalar(I.intensity),H.distance=I.distance,H.decay=I.decay,I.castShadow){let K=I.shadow,$=e.get(I);$.shadowIntensity=K.intensity,$.shadowBias=K.bias,$.shadowNormalBias=K.normalBias,$.shadowRadius=K.radius,$.shadowMapSize=K.mapSize,$.shadowCameraNear=K.camera.near,$.shadowCameraFar=K.camera.far,n.pointShadow[g]=$,n.pointShadowMap[g]=J,n.pointShadowMatrix[g]=I.shadow.matrix,b++}n.point[g]=H,g++}else if(I.isHemisphereLight){let H=t.get(I);H.skyColor.copy(I.color).multiplyScalar(W),H.groundColor.copy(I.groundColor).multiplyScalar(W),n.hemi[p]=H,p++}}m>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Nt.LTC_FLOAT_1,n.rectAreaLTC2=Nt.LTC_FLOAT_2):(n.rectAreaLTC1=Nt.LTC_HALF_1,n.rectAreaLTC2=Nt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let D=n.hash;(D.directionalLength!==f||D.pointLength!==g||D.spotLength!==_||D.rectAreaLength!==m||D.hemiLength!==p||D.numDirectionalShadows!==w||D.numPointShadows!==b||D.numSpotShadows!==v||D.numSpotMaps!==R||D.numLightProbes!==T)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=v+R-E,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=T,D.directionalLength=f,D.pointLength=g,D.spotLength=_,D.rectAreaLength=m,D.hemiLength=p,D.numDirectionalShadows=w,D.numPointShadows=b,D.numSpotShadows=v,D.numSpotMaps=R,D.numLightProbes=T,n.version=yT++)}function l(c,h){let u=0,d=0,f=0,g=0,_=0,m=h.matrixWorldInverse;for(let p=0,w=c.length;p<w;p++){let b=c[p];if(b.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),u++}else if(b.isSpotLight){let v=n.spot[f];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),f++}else if(b.isRectAreaLight){let v=n.rectArea[g];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),o.identity(),s.copy(b.matrixWorld),s.premultiply(m),o.extractRotation(s),v.halfWidth.set(b.width*.5,0,0),v.halfHeight.set(0,b.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(b.isPointLight){let v=n.point[d];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),d++}else if(b.isHemisphereLight){let v=n.hemi[_];v.direction.setFromMatrixPosition(b.matrixWorld),v.direction.transformDirection(m),_++}}}return{setup:a,setupView:l,state:n}}function P0(r){let t=new vT(r),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function s(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function bT(r){let t=new WeakMap;function e(i,s=0){let o=t.get(i),a;return o===void 0?(a=new P0(r),t.set(i,[a])):s>=o.length?(a=new P0(r),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var yp=class extends Lr{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Cb,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},xp=class extends Lr{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},MT=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,wT=`uniform sampler2D shadow_pass;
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
}`;function ST(r,t,e){let n=new pl,i=new ge,s=new ge,o=new Fe,a=new yp({depthPacking:Rb}),l=new xp,c={},h=e.maxTextureSize,u={[fs]:zn,[zn]:fs,[Ar]:Ar},d=new Ri({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ge},radius:{value:4}},vertexShader:MT,fragmentShader:wT}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Vn;g.setAttribute("position",new ci(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ge(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=V0;let p=this.type;this.render=function(E,T,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let M=r.getRenderTarget(),x=r.getActiveCubeFace(),I=r.getActiveMipmapLevel(),U=r.state;U.setBlending(cs),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let W=p!==Tr&&this.type===Tr,X=p===Tr&&this.type!==Tr;for(let J=0,H=E.length;J<H;J++){let K=E[J],$=K.shadow;if($===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;i.copy($.mapSize);let tt=$.getFrameExtents();if(i.multiply(tt),s.copy($.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/tt.x),i.x=s.x*tt.x,$.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/tt.y),i.y=s.y*tt.y,$.mapSize.y=s.y)),$.map===null||W===!0||X===!0){let bt=this.type!==Tr?{minFilter:bi,magFilter:bi}:{};$.map!==null&&$.map.dispose(),$.map=new Ir(i.x,i.y,bt),$.map.texture.name=K.name+".shadowMap",$.camera.updateProjectionMatrix()}r.setRenderTarget($.map),r.clear();let L=$.getViewportCount();for(let bt=0;bt<L;bt++){let kt=$.getViewport(bt);o.set(s.x*kt.x,s.y*kt.y,s.x*kt.z,s.y*kt.w),U.viewport(o),$.updateMatrices(K,bt),n=$.getFrustum(),v(T,D,$.camera,K,this.type)}$.isPointLightShadow!==!0&&this.type===Tr&&w($,D),$.needsUpdate=!1}p=this.type,m.needsUpdate=!1,r.setRenderTarget(M,x,I)};function w(E,T){let D=t.update(_);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Ir(i.x,i.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,r.setRenderTarget(E.mapPass),r.clear(),r.renderBufferDirect(T,null,D,d,_,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,r.setRenderTarget(E.map),r.clear(),r.renderBufferDirect(T,null,D,f,_,null)}function b(E,T,D,M){let x=null,I=D.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(I!==void 0)x=I;else if(x=D.isPointLight===!0?l:a,r.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let U=x.uuid,W=T.uuid,X=c[U];X===void 0&&(X={},c[U]=X);let J=X[W];J===void 0&&(J=x.clone(),X[W]=J,T.addEventListener("dispose",R)),x=J}if(x.visible=T.visible,x.wireframe=T.wireframe,M===Tr?x.side=T.shadowSide!==null?T.shadowSide:T.side:x.side=T.shadowSide!==null?T.shadowSide:u[T.side],x.alphaMap=T.alphaMap,x.alphaTest=T.alphaTest,x.map=T.map,x.clipShadows=T.clipShadows,x.clippingPlanes=T.clippingPlanes,x.clipIntersection=T.clipIntersection,x.displacementMap=T.displacementMap,x.displacementScale=T.displacementScale,x.displacementBias=T.displacementBias,x.wireframeLinewidth=T.wireframeLinewidth,x.linewidth=T.linewidth,D.isPointLight===!0&&x.isMeshDistanceMaterial===!0){let U=r.properties.get(x);U.light=D}return x}function v(E,T,D,M,x){if(E.visible===!1)return;if(E.layers.test(T.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&x===Tr)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,E.matrixWorld);let W=t.update(E),X=E.material;if(Array.isArray(X)){let J=W.groups;for(let H=0,K=J.length;H<K;H++){let $=J[H],tt=X[$.materialIndex];if(tt&&tt.visible){let L=b(E,tt,M,x);E.onBeforeShadow(r,E,T,D,W,L,$),r.renderBufferDirect(D,null,W,L,E,$),E.onAfterShadow(r,E,T,D,W,L,$)}}}else if(X.visible){let J=b(E,X,M,x);E.onBeforeShadow(r,E,T,D,W,J,null),r.renderBufferDirect(D,null,W,J,E,null),E.onAfterShadow(r,E,T,D,W,J,null)}}let U=E.children;for(let W=0,X=U.length;W<X;W++)v(U[W],T,D,M,x)}function R(E){E.target.removeEventListener("dispose",R);for(let D in c){let M=c[D],x=E.target.uuid;x in M&&(M[x].dispose(),delete M[x])}}}var TT={[bd]:Md,[wd]:Ed,[Sd]:Ad,[ta]:Td,[Md]:bd,[Ed]:wd,[Ad]:Sd,[Td]:ta};function ET(r,t){function e(){let N=!1,mt=new Fe,Q=null,it=new Fe(0,0,0,0);return{setMask:function(Mt){Q!==Mt&&!N&&(r.colorMask(Mt,Mt,Mt,Mt),Q=Mt)},setLocked:function(Mt){N=Mt},setClear:function(Mt,xt,Gt,Me,Pe){Pe===!0&&(Mt*=Me,xt*=Me,Gt*=Me),mt.set(Mt,xt,Gt,Me),it.equals(mt)===!1&&(r.clearColor(Mt,xt,Gt,Me),it.copy(mt))},reset:function(){N=!1,Q=null,it.set(-1,0,0,0)}}}function n(){let N=!1,mt=!1,Q=null,it=null,Mt=null;return{setReversed:function(xt){if(mt!==xt){let Gt=t.get("EXT_clip_control");mt?Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.ZERO_TO_ONE_EXT):Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.NEGATIVE_ONE_TO_ONE_EXT);let Me=Mt;Mt=null,this.setClear(Me)}mt=xt},getReversed:function(){return mt},setTest:function(xt){xt?st(r.DEPTH_TEST):Et(r.DEPTH_TEST)},setMask:function(xt){Q!==xt&&!N&&(r.depthMask(xt),Q=xt)},setFunc:function(xt){if(mt&&(xt=TT[xt]),it!==xt){switch(xt){case bd:r.depthFunc(r.NEVER);break;case Md:r.depthFunc(r.ALWAYS);break;case wd:r.depthFunc(r.LESS);break;case ta:r.depthFunc(r.LEQUAL);break;case Sd:r.depthFunc(r.EQUAL);break;case Td:r.depthFunc(r.GEQUAL);break;case Ed:r.depthFunc(r.GREATER);break;case Ad:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}it=xt}},setLocked:function(xt){N=xt},setClear:function(xt){Mt!==xt&&(mt&&(xt=1-xt),r.clearDepth(xt),Mt=xt)},reset:function(){N=!1,Q=null,it=null,Mt=null,mt=!1}}}function i(){let N=!1,mt=null,Q=null,it=null,Mt=null,xt=null,Gt=null,Me=null,Pe=null;return{setTest:function(St){N||(St?st(r.STENCIL_TEST):Et(r.STENCIL_TEST))},setMask:function(St){mt!==St&&!N&&(r.stencilMask(St),mt=St)},setFunc:function(St,It,ae){(Q!==St||it!==It||Mt!==ae)&&(r.stencilFunc(St,It,ae),Q=St,it=It,Mt=ae)},setOp:function(St,It,ae){(xt!==St||Gt!==It||Me!==ae)&&(r.stencilOp(St,It,ae),xt=St,Gt=It,Me=ae)},setLocked:function(St){N=St},setClear:function(St){Pe!==St&&(r.clearStencil(St),Pe=St)},reset:function(){N=!1,mt=null,Q=null,it=null,Mt=null,xt=null,Gt=null,Me=null,Pe=null}}}let s=new e,o=new n,a=new i,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,w=null,b=null,v=null,R=null,E=null,T=new jt(0,0,0),D=0,M=!1,x=null,I=null,U=null,W=null,X=null,J=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,K=0,$=r.getParameter(r.VERSION);$.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec($)[1]),H=K>=1):$.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),H=K>=2);let tt=null,L={},bt=r.getParameter(r.SCISSOR_BOX),kt=r.getParameter(r.VIEWPORT),Kt=new Fe().fromArray(bt),j=new Fe().fromArray(kt);function at(N,mt,Q,it){let Mt=new Uint8Array(4),xt=r.createTexture();r.bindTexture(N,xt),r.texParameteri(N,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(N,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Gt=0;Gt<Q;Gt++)N===r.TEXTURE_3D||N===r.TEXTURE_2D_ARRAY?r.texImage3D(mt,0,r.RGBA,1,1,it,0,r.RGBA,r.UNSIGNED_BYTE,Mt):r.texImage2D(mt+Gt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,Mt);return xt}let ut={};ut[r.TEXTURE_2D]=at(r.TEXTURE_2D,r.TEXTURE_2D,1),ut[r.TEXTURE_CUBE_MAP]=at(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),ut[r.TEXTURE_2D_ARRAY]=at(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),ut[r.TEXTURE_3D]=at(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),st(r.DEPTH_TEST),o.setFunc(ta),qt(!1),q(N_),st(r.CULL_FACE),O(cs);function st(N){h[N]!==!0&&(r.enable(N),h[N]=!0)}function Et(N){h[N]!==!1&&(r.disable(N),h[N]=!1)}function Dt(N,mt){return u[N]!==mt?(r.bindFramebuffer(N,mt),u[N]=mt,N===r.DRAW_FRAMEBUFFER&&(u[r.FRAMEBUFFER]=mt),N===r.FRAMEBUFFER&&(u[r.DRAW_FRAMEBUFFER]=mt),!0):!1}function Zt(N,mt){let Q=f,it=!1;if(N){Q=d.get(mt),Q===void 0&&(Q=[],d.set(mt,Q));let Mt=N.textures;if(Q.length!==Mt.length||Q[0]!==r.COLOR_ATTACHMENT0){for(let xt=0,Gt=Mt.length;xt<Gt;xt++)Q[xt]=r.COLOR_ATTACHMENT0+xt;Q.length=Mt.length,it=!0}}else Q[0]!==r.BACK&&(Q[0]=r.BACK,it=!0);it&&r.drawBuffers(Q)}function Yt(N){return g!==N?(r.useProgram(N),g=N,!0):!1}let Ut={[qs]:r.FUNC_ADD,[eb]:r.FUNC_SUBTRACT,[nb]:r.FUNC_REVERSE_SUBTRACT};Ut[ib]=r.MIN,Ut[rb]=r.MAX;let Bt={[sb]:r.ZERO,[ob]:r.ONE,[ab]:r.SRC_COLOR,[xd]:r.SRC_ALPHA,[db]:r.SRC_ALPHA_SATURATE,[ub]:r.DST_COLOR,[cb]:r.DST_ALPHA,[lb]:r.ONE_MINUS_SRC_COLOR,[vd]:r.ONE_MINUS_SRC_ALPHA,[fb]:r.ONE_MINUS_DST_COLOR,[hb]:r.ONE_MINUS_DST_ALPHA,[pb]:r.CONSTANT_COLOR,[mb]:r.ONE_MINUS_CONSTANT_COLOR,[gb]:r.CONSTANT_ALPHA,[_b]:r.ONE_MINUS_CONSTANT_ALPHA};function O(N,mt,Q,it,Mt,xt,Gt,Me,Pe,St){if(N===cs){_===!0&&(Et(r.BLEND),_=!1);return}if(_===!1&&(st(r.BLEND),_=!0),N!==tb){if(N!==m||St!==M){if((p!==qs||v!==qs)&&(r.blendEquation(r.FUNC_ADD),p=qs,v=qs),St)switch(N){case Jo:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case _h:r.blendFunc(r.ONE,r.ONE);break;case U_:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case O_:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Jo:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case _h:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case U_:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case O_:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}w=null,b=null,R=null,E=null,T.set(0,0,0),D=0,m=N,M=St}return}Mt=Mt||mt,xt=xt||Q,Gt=Gt||it,(mt!==p||Mt!==v)&&(r.blendEquationSeparate(Ut[mt],Ut[Mt]),p=mt,v=Mt),(Q!==w||it!==b||xt!==R||Gt!==E)&&(r.blendFuncSeparate(Bt[Q],Bt[it],Bt[xt],Bt[Gt]),w=Q,b=it,R=xt,E=Gt),(Me.equals(T)===!1||Pe!==D)&&(r.blendColor(Me.r,Me.g,Me.b,Pe),T.copy(Me),D=Pe),m=N,M=!1}function se(N,mt){N.side===Ar?Et(r.CULL_FACE):st(r.CULL_FACE);let Q=N.side===zn;mt&&(Q=!Q),qt(Q),N.blending===Jo&&N.transparent===!1?O(cs):O(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),s.setMask(N.colorWrite);let it=N.stencilWrite;a.setTest(it),it&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),ee(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?st(r.SAMPLE_ALPHA_TO_COVERAGE):Et(r.SAMPLE_ALPHA_TO_COVERAGE)}function qt(N){x!==N&&(N?r.frontFace(r.CW):r.frontFace(r.CCW),x=N)}function q(N){N!==Kv?(st(r.CULL_FACE),N!==I&&(N===N_?r.cullFace(r.BACK):N===jv?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Et(r.CULL_FACE),I=N}function Rt(N){N!==U&&(H&&r.lineWidth(N),U=N)}function ee(N,mt,Q){N?(st(r.POLYGON_OFFSET_FILL),(W!==mt||X!==Q)&&(r.polygonOffset(mt,Q),W=mt,X=Q)):Et(r.POLYGON_OFFSET_FILL)}function Lt(N){N?st(r.SCISSOR_TEST):Et(r.SCISSOR_TEST)}function C(N){N===void 0&&(N=r.TEXTURE0+J-1),tt!==N&&(r.activeTexture(N),tt=N)}function S(N,mt,Q){Q===void 0&&(tt===null?Q=r.TEXTURE0+J-1:Q=tt);let it=L[Q];it===void 0&&(it={type:void 0,texture:void 0},L[Q]=it),(it.type!==N||it.texture!==mt)&&(tt!==Q&&(r.activeTexture(Q),tt=Q),r.bindTexture(N,mt||ut[N]),it.type=N,it.texture=mt)}function k(){let N=L[tt];N!==void 0&&N.type!==void 0&&(r.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function nt(){try{r.compressedTexImage2D.apply(r,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ot(){try{r.compressedTexImage3D.apply(r,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function et(){try{r.texSubImage2D.apply(r,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function wt(){try{r.texSubImage3D.apply(r,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function yt(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Tt(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function re(){try{r.texStorage2D.apply(r,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function pt(){try{r.texStorage3D.apply(r,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function _t(){try{r.texImage2D.apply(r,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function $t(){try{r.texImage3D.apply(r,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Xt(N){Kt.equals(N)===!1&&(r.scissor(N.x,N.y,N.z,N.w),Kt.copy(N))}function Ct(N){j.equals(N)===!1&&(r.viewport(N.x,N.y,N.z,N.w),j.copy(N))}function oe(N,mt){let Q=c.get(mt);Q===void 0&&(Q=new WeakMap,c.set(mt,Q));let it=Q.get(N);it===void 0&&(it=r.getUniformBlockIndex(mt,N.name),Q.set(N,it))}function Qt(N,mt){let it=c.get(mt).get(N);l.get(mt)!==it&&(r.uniformBlockBinding(mt,it,N.__bindingPointIndex),l.set(mt,it))}function he(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},tt=null,L={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,w=null,b=null,v=null,R=null,E=null,T=new jt(0,0,0),D=0,M=!1,x=null,I=null,U=null,W=null,X=null,Kt.set(0,0,r.canvas.width,r.canvas.height),j.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:st,disable:Et,bindFramebuffer:Dt,drawBuffers:Zt,useProgram:Yt,setBlending:O,setMaterial:se,setFlipSided:qt,setCullFace:q,setLineWidth:Rt,setPolygonOffset:ee,setScissorTest:Lt,activeTexture:C,bindTexture:S,unbindTexture:k,compressedTexImage2D:nt,compressedTexImage3D:ot,texImage2D:_t,texImage3D:$t,updateUBOMapping:oe,uniformBlockBinding:Qt,texStorage2D:re,texStorage3D:pt,texSubImage2D:et,texSubImage3D:wt,compressedTexSubImage2D:yt,compressedTexSubImage3D:Tt,scissor:Xt,viewport:Ct,reset:he}}function I0(r,t,e,n){let i=AT(n);switch(e){case q0:return r*t;case Z0:return r*t;case J0:return r*t*2;case Hp:return r*t/i.components*i.byteLength;case Gp:return r*t/i.components*i.byteLength;case K0:return r*t*2/i.components*i.byteLength;case Wp:return r*t*2/i.components*i.byteLength;case $0:return r*t*3/i.components*i.byteLength;case Vi:return r*t*4/i.components*i.byteLength;case Xp:return r*t*4/i.components*i.byteLength;case fh:case dh:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case ph:case mh:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Ld:case Ud:return Math.max(r,16)*Math.max(t,8)/4;case Dd:case Nd:return Math.max(r,8)*Math.max(t,8)/2;case Od:case Fd:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case kd:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Bd:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case zd:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case Vd:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case Hd:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case Gd:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case Wd:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case Xd:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case Yd:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case qd:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case $d:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case Zd:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case Jd:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case Kd:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case jd:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case gh:case Qd:case tp:return Math.ceil(r/4)*Math.ceil(t/4)*16;case j0:case ep:return Math.ceil(r/4)*Math.ceil(t/4)*8;case np:case ip:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function AT(r){switch(r){case Pr:case W0:return{byteLength:1,components:1};case dl:case X0:case vl:return{byteLength:2,components:1};case zp:case Vp:return{byteLength:2,components:4};case Ks:case Bp:case nr:return{byteLength:4,components:1};case Y0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}function CT(r,t,e,n,i,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ge,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,S){return f?new OffscreenCanvas(C,S):vh("canvas")}function _(C,S,k){let nt=1,ot=Lt(C);if((ot.width>k||ot.height>k)&&(nt=k/Math.max(ot.width,ot.height)),nt<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let et=Math.floor(nt*ot.width),wt=Math.floor(nt*ot.height);u===void 0&&(u=g(et,wt));let yt=S?g(et,wt):u;return yt.width=et,yt.height=wt,yt.getContext("2d").drawImage(C,0,0,et,wt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ot.width+"x"+ot.height+") to ("+et+"x"+wt+")."),yt}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ot.width+"x"+ot.height+")."),C;return C}function m(C){return C.generateMipmaps}function p(C){r.generateMipmap(C)}function w(C){return C.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?r.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function b(C,S,k,nt,ot=!1){if(C!==null){if(r[C]!==void 0)return r[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let et=S;if(S===r.RED&&(k===r.FLOAT&&(et=r.R32F),k===r.HALF_FLOAT&&(et=r.R16F),k===r.UNSIGNED_BYTE&&(et=r.R8)),S===r.RED_INTEGER&&(k===r.UNSIGNED_BYTE&&(et=r.R8UI),k===r.UNSIGNED_SHORT&&(et=r.R16UI),k===r.UNSIGNED_INT&&(et=r.R32UI),k===r.BYTE&&(et=r.R8I),k===r.SHORT&&(et=r.R16I),k===r.INT&&(et=r.R32I)),S===r.RG&&(k===r.FLOAT&&(et=r.RG32F),k===r.HALF_FLOAT&&(et=r.RG16F),k===r.UNSIGNED_BYTE&&(et=r.RG8)),S===r.RG_INTEGER&&(k===r.UNSIGNED_BYTE&&(et=r.RG8UI),k===r.UNSIGNED_SHORT&&(et=r.RG16UI),k===r.UNSIGNED_INT&&(et=r.RG32UI),k===r.BYTE&&(et=r.RG8I),k===r.SHORT&&(et=r.RG16I),k===r.INT&&(et=r.RG32I)),S===r.RGB_INTEGER&&(k===r.UNSIGNED_BYTE&&(et=r.RGB8UI),k===r.UNSIGNED_SHORT&&(et=r.RGB16UI),k===r.UNSIGNED_INT&&(et=r.RGB32UI),k===r.BYTE&&(et=r.RGB8I),k===r.SHORT&&(et=r.RGB16I),k===r.INT&&(et=r.RGB32I)),S===r.RGBA_INTEGER&&(k===r.UNSIGNED_BYTE&&(et=r.RGBA8UI),k===r.UNSIGNED_SHORT&&(et=r.RGBA16UI),k===r.UNSIGNED_INT&&(et=r.RGBA32UI),k===r.BYTE&&(et=r.RGBA8I),k===r.SHORT&&(et=r.RGBA16I),k===r.INT&&(et=r.RGBA32I)),S===r.RGB&&k===r.UNSIGNED_INT_5_9_9_9_REV&&(et=r.RGB9_E5),S===r.RGBA){let wt=ot?Yh:Re.getTransfer(nt);k===r.FLOAT&&(et=r.RGBA32F),k===r.HALF_FLOAT&&(et=r.RGBA16F),k===r.UNSIGNED_BYTE&&(et=wt===Ue?r.SRGB8_ALPHA8:r.RGBA8),k===r.UNSIGNED_SHORT_4_4_4_4&&(et=r.RGBA4),k===r.UNSIGNED_SHORT_5_5_5_1&&(et=r.RGB5_A1)}return(et===r.R16F||et===r.R32F||et===r.RG16F||et===r.RG32F||et===r.RGBA16F||et===r.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function v(C,S){let k;return C?S===null||S===Ks||S===ia?k=r.DEPTH24_STENCIL8:S===nr?k=r.DEPTH32F_STENCIL8:S===dl&&(k=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Ks||S===ia?k=r.DEPTH_COMPONENT24:S===nr?k=r.DEPTH_COMPONENT32F:S===dl&&(k=r.DEPTH_COMPONENT16),k}function R(C,S){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==bi&&C.minFilter!==er?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function E(C){let S=C.target;S.removeEventListener("dispose",E),D(S),S.isVideoTexture&&h.delete(S)}function T(C){let S=C.target;S.removeEventListener("dispose",T),x(S)}function D(C){let S=n.get(C);if(S.__webglInit===void 0)return;let k=C.source,nt=d.get(k);if(nt){let ot=nt[S.__cacheKey];ot.usedTimes--,ot.usedTimes===0&&M(C),Object.keys(nt).length===0&&d.delete(k)}n.remove(C)}function M(C){let S=n.get(C);r.deleteTexture(S.__webglTexture);let k=C.source,nt=d.get(k);delete nt[S.__cacheKey],o.memory.textures--}function x(C){let S=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(S.__webglFramebuffer[nt]))for(let ot=0;ot<S.__webglFramebuffer[nt].length;ot++)r.deleteFramebuffer(S.__webglFramebuffer[nt][ot]);else r.deleteFramebuffer(S.__webglFramebuffer[nt]);S.__webglDepthbuffer&&r.deleteRenderbuffer(S.__webglDepthbuffer[nt])}else{if(Array.isArray(S.__webglFramebuffer))for(let nt=0;nt<S.__webglFramebuffer.length;nt++)r.deleteFramebuffer(S.__webglFramebuffer[nt]);else r.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&r.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&r.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let nt=0;nt<S.__webglColorRenderbuffer.length;nt++)S.__webglColorRenderbuffer[nt]&&r.deleteRenderbuffer(S.__webglColorRenderbuffer[nt]);S.__webglDepthRenderbuffer&&r.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let k=C.textures;for(let nt=0,ot=k.length;nt<ot;nt++){let et=n.get(k[nt]);et.__webglTexture&&(r.deleteTexture(et.__webglTexture),o.memory.textures--),n.remove(k[nt])}n.remove(C)}let I=0;function U(){I=0}function W(){let C=I;return C>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+i.maxTextures),I+=1,C}function X(C){let S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function J(C,S){let k=n.get(C);if(C.isVideoTexture&&Rt(C),C.isRenderTargetTexture===!1&&C.version>0&&k.__version!==C.version){let nt=C.image;if(nt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(k,C,S);return}}e.bindTexture(r.TEXTURE_2D,k.__webglTexture,r.TEXTURE0+S)}function H(C,S){let k=n.get(C);if(C.version>0&&k.__version!==C.version){j(k,C,S);return}e.bindTexture(r.TEXTURE_2D_ARRAY,k.__webglTexture,r.TEXTURE0+S)}function K(C,S){let k=n.get(C);if(C.version>0&&k.__version!==C.version){j(k,C,S);return}e.bindTexture(r.TEXTURE_3D,k.__webglTexture,r.TEXTURE0+S)}function $(C,S){let k=n.get(C);if(C.version>0&&k.__version!==C.version){at(k,C,S);return}e.bindTexture(r.TEXTURE_CUBE_MAP,k.__webglTexture,r.TEXTURE0+S)}let tt={[Pd]:r.REPEAT,[Zs]:r.CLAMP_TO_EDGE,[Id]:r.MIRRORED_REPEAT},L={[bi]:r.NEAREST,[Ab]:r.NEAREST_MIPMAP_NEAREST,[Fc]:r.NEAREST_MIPMAP_LINEAR,[er]:r.LINEAR,[Ff]:r.LINEAR_MIPMAP_NEAREST,[Js]:r.LINEAR_MIPMAP_LINEAR},bt={[Ib]:r.NEVER,[Fb]:r.ALWAYS,[Db]:r.LESS,[ty]:r.LEQUAL,[Lb]:r.EQUAL,[Ob]:r.GEQUAL,[Nb]:r.GREATER,[Ub]:r.NOTEQUAL};function kt(C,S){if(S.type===nr&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===er||S.magFilter===Ff||S.magFilter===Fc||S.magFilter===Js||S.minFilter===er||S.minFilter===Ff||S.minFilter===Fc||S.minFilter===Js)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(C,r.TEXTURE_WRAP_S,tt[S.wrapS]),r.texParameteri(C,r.TEXTURE_WRAP_T,tt[S.wrapT]),(C===r.TEXTURE_3D||C===r.TEXTURE_2D_ARRAY)&&r.texParameteri(C,r.TEXTURE_WRAP_R,tt[S.wrapR]),r.texParameteri(C,r.TEXTURE_MAG_FILTER,L[S.magFilter]),r.texParameteri(C,r.TEXTURE_MIN_FILTER,L[S.minFilter]),S.compareFunction&&(r.texParameteri(C,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(C,r.TEXTURE_COMPARE_FUNC,bt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===bi||S.minFilter!==Fc&&S.minFilter!==Js||S.type===nr&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let k=t.get("EXT_texture_filter_anisotropic");r.texParameterf(C,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Kt(C,S){let k=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",E));let nt=S.source,ot=d.get(nt);ot===void 0&&(ot={},d.set(nt,ot));let et=X(S);if(et!==C.__cacheKey){ot[et]===void 0&&(ot[et]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,k=!0),ot[et].usedTimes++;let wt=ot[C.__cacheKey];wt!==void 0&&(ot[C.__cacheKey].usedTimes--,wt.usedTimes===0&&M(S)),C.__cacheKey=et,C.__webglTexture=ot[et].texture}return k}function j(C,S,k){let nt=r.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(nt=r.TEXTURE_2D_ARRAY),S.isData3DTexture&&(nt=r.TEXTURE_3D);let ot=Kt(C,S),et=S.source;e.bindTexture(nt,C.__webglTexture,r.TEXTURE0+k);let wt=n.get(et);if(et.version!==wt.__version||ot===!0){e.activeTexture(r.TEXTURE0+k);let yt=Re.getPrimaries(Re.workingColorSpace),Tt=S.colorSpace===as?null:Re.getPrimaries(S.colorSpace),re=S.colorSpace===as||yt===Tt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,S.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,S.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);let pt=_(S.image,!1,i.maxTextureSize);pt=ee(S,pt);let _t=s.convert(S.format,S.colorSpace),$t=s.convert(S.type),Xt=b(S.internalFormat,_t,$t,S.colorSpace,S.isVideoTexture);kt(nt,S);let Ct,oe=S.mipmaps,Qt=S.isVideoTexture!==!0,he=wt.__version===void 0||ot===!0,N=et.dataReady,mt=R(S,pt);if(S.isDepthTexture)Xt=v(S.format===ra,S.type),he&&(Qt?e.texStorage2D(r.TEXTURE_2D,1,Xt,pt.width,pt.height):e.texImage2D(r.TEXTURE_2D,0,Xt,pt.width,pt.height,0,_t,$t,null));else if(S.isDataTexture)if(oe.length>0){Qt&&he&&e.texStorage2D(r.TEXTURE_2D,mt,Xt,oe[0].width,oe[0].height);for(let Q=0,it=oe.length;Q<it;Q++)Ct=oe[Q],Qt?N&&e.texSubImage2D(r.TEXTURE_2D,Q,0,0,Ct.width,Ct.height,_t,$t,Ct.data):e.texImage2D(r.TEXTURE_2D,Q,Xt,Ct.width,Ct.height,0,_t,$t,Ct.data);S.generateMipmaps=!1}else Qt?(he&&e.texStorage2D(r.TEXTURE_2D,mt,Xt,pt.width,pt.height),N&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,pt.width,pt.height,_t,$t,pt.data)):e.texImage2D(r.TEXTURE_2D,0,Xt,pt.width,pt.height,0,_t,$t,pt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Qt&&he&&e.texStorage3D(r.TEXTURE_2D_ARRAY,mt,Xt,oe[0].width,oe[0].height,pt.depth);for(let Q=0,it=oe.length;Q<it;Q++)if(Ct=oe[Q],S.format!==Vi)if(_t!==null)if(Qt){if(N)if(S.layerUpdates.size>0){let Mt=I0(Ct.width,Ct.height,S.format,S.type);for(let xt of S.layerUpdates){let Gt=Ct.data.subarray(xt*Mt/Ct.data.BYTES_PER_ELEMENT,(xt+1)*Mt/Ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Q,0,0,xt,Ct.width,Ct.height,1,_t,Gt)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Q,0,0,0,Ct.width,Ct.height,pt.depth,_t,Ct.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,Q,Xt,Ct.width,Ct.height,pt.depth,0,Ct.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Qt?N&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,Q,0,0,0,Ct.width,Ct.height,pt.depth,_t,$t,Ct.data):e.texImage3D(r.TEXTURE_2D_ARRAY,Q,Xt,Ct.width,Ct.height,pt.depth,0,_t,$t,Ct.data)}else{Qt&&he&&e.texStorage2D(r.TEXTURE_2D,mt,Xt,oe[0].width,oe[0].height);for(let Q=0,it=oe.length;Q<it;Q++)Ct=oe[Q],S.format!==Vi?_t!==null?Qt?N&&e.compressedTexSubImage2D(r.TEXTURE_2D,Q,0,0,Ct.width,Ct.height,_t,Ct.data):e.compressedTexImage2D(r.TEXTURE_2D,Q,Xt,Ct.width,Ct.height,0,Ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Qt?N&&e.texSubImage2D(r.TEXTURE_2D,Q,0,0,Ct.width,Ct.height,_t,$t,Ct.data):e.texImage2D(r.TEXTURE_2D,Q,Xt,Ct.width,Ct.height,0,_t,$t,Ct.data)}else if(S.isDataArrayTexture)if(Qt){if(he&&e.texStorage3D(r.TEXTURE_2D_ARRAY,mt,Xt,pt.width,pt.height,pt.depth),N)if(S.layerUpdates.size>0){let Q=I0(pt.width,pt.height,S.format,S.type);for(let it of S.layerUpdates){let Mt=pt.data.subarray(it*Q/pt.data.BYTES_PER_ELEMENT,(it+1)*Q/pt.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,it,pt.width,pt.height,1,_t,$t,Mt)}S.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,pt.width,pt.height,pt.depth,_t,$t,pt.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,Xt,pt.width,pt.height,pt.depth,0,_t,$t,pt.data);else if(S.isData3DTexture)Qt?(he&&e.texStorage3D(r.TEXTURE_3D,mt,Xt,pt.width,pt.height,pt.depth),N&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,pt.width,pt.height,pt.depth,_t,$t,pt.data)):e.texImage3D(r.TEXTURE_3D,0,Xt,pt.width,pt.height,pt.depth,0,_t,$t,pt.data);else if(S.isFramebufferTexture){if(he)if(Qt)e.texStorage2D(r.TEXTURE_2D,mt,Xt,pt.width,pt.height);else{let Q=pt.width,it=pt.height;for(let Mt=0;Mt<mt;Mt++)e.texImage2D(r.TEXTURE_2D,Mt,Xt,Q,it,0,_t,$t,null),Q>>=1,it>>=1}}else if(oe.length>0){if(Qt&&he){let Q=Lt(oe[0]);e.texStorage2D(r.TEXTURE_2D,mt,Xt,Q.width,Q.height)}for(let Q=0,it=oe.length;Q<it;Q++)Ct=oe[Q],Qt?N&&e.texSubImage2D(r.TEXTURE_2D,Q,0,0,_t,$t,Ct):e.texImage2D(r.TEXTURE_2D,Q,Xt,_t,$t,Ct);S.generateMipmaps=!1}else if(Qt){if(he){let Q=Lt(pt);e.texStorage2D(r.TEXTURE_2D,mt,Xt,Q.width,Q.height)}N&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,_t,$t,pt)}else e.texImage2D(r.TEXTURE_2D,0,Xt,_t,$t,pt);m(S)&&p(nt),wt.__version=et.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function at(C,S,k){if(S.image.length!==6)return;let nt=Kt(C,S),ot=S.source;e.bindTexture(r.TEXTURE_CUBE_MAP,C.__webglTexture,r.TEXTURE0+k);let et=n.get(ot);if(ot.version!==et.__version||nt===!0){e.activeTexture(r.TEXTURE0+k);let wt=Re.getPrimaries(Re.workingColorSpace),yt=S.colorSpace===as?null:Re.getPrimaries(S.colorSpace),Tt=S.colorSpace===as||wt===yt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,S.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,S.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);let re=S.isCompressedTexture||S.image[0].isCompressedTexture,pt=S.image[0]&&S.image[0].isDataTexture,_t=[];for(let it=0;it<6;it++)!re&&!pt?_t[it]=_(S.image[it],!0,i.maxCubemapSize):_t[it]=pt?S.image[it].image:S.image[it],_t[it]=ee(S,_t[it]);let $t=_t[0],Xt=s.convert(S.format,S.colorSpace),Ct=s.convert(S.type),oe=b(S.internalFormat,Xt,Ct,S.colorSpace),Qt=S.isVideoTexture!==!0,he=et.__version===void 0||nt===!0,N=ot.dataReady,mt=R(S,$t);kt(r.TEXTURE_CUBE_MAP,S);let Q;if(re){Qt&&he&&e.texStorage2D(r.TEXTURE_CUBE_MAP,mt,oe,$t.width,$t.height);for(let it=0;it<6;it++){Q=_t[it].mipmaps;for(let Mt=0;Mt<Q.length;Mt++){let xt=Q[Mt];S.format!==Vi?Xt!==null?Qt?N&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+it,Mt,0,0,xt.width,xt.height,Xt,xt.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+it,Mt,oe,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Qt?N&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+it,Mt,0,0,xt.width,xt.height,Xt,Ct,xt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+it,Mt,oe,xt.width,xt.height,0,Xt,Ct,xt.data)}}}else{if(Q=S.mipmaps,Qt&&he){Q.length>0&&mt++;let it=Lt(_t[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,mt,oe,it.width,it.height)}for(let it=0;it<6;it++)if(pt){Qt?N&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,_t[it].width,_t[it].height,Xt,Ct,_t[it].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,oe,_t[it].width,_t[it].height,0,Xt,Ct,_t[it].data);for(let Mt=0;Mt<Q.length;Mt++){let Gt=Q[Mt].image[it].image;Qt?N&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+it,Mt+1,0,0,Gt.width,Gt.height,Xt,Ct,Gt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+it,Mt+1,oe,Gt.width,Gt.height,0,Xt,Ct,Gt.data)}}else{Qt?N&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,Xt,Ct,_t[it]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,oe,Xt,Ct,_t[it]);for(let Mt=0;Mt<Q.length;Mt++){let xt=Q[Mt];Qt?N&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+it,Mt+1,0,0,Xt,Ct,xt.image[it]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+it,Mt+1,oe,Xt,Ct,xt.image[it])}}}m(S)&&p(r.TEXTURE_CUBE_MAP),et.__version=ot.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function ut(C,S,k,nt,ot,et){let wt=s.convert(k.format,k.colorSpace),yt=s.convert(k.type),Tt=b(k.internalFormat,wt,yt,k.colorSpace),re=n.get(S),pt=n.get(k);if(pt.__renderTarget=S,!re.__hasExternalTextures){let _t=Math.max(1,S.width>>et),$t=Math.max(1,S.height>>et);ot===r.TEXTURE_3D||ot===r.TEXTURE_2D_ARRAY?e.texImage3D(ot,et,Tt,_t,$t,S.depth,0,wt,yt,null):e.texImage2D(ot,et,Tt,_t,$t,0,wt,yt,null)}e.bindFramebuffer(r.FRAMEBUFFER,C),q(S)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,nt,ot,pt.__webglTexture,0,qt(S)):(ot===r.TEXTURE_2D||ot>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&ot<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,nt,ot,pt.__webglTexture,et),e.bindFramebuffer(r.FRAMEBUFFER,null)}function st(C,S,k){if(r.bindRenderbuffer(r.RENDERBUFFER,C),S.depthBuffer){let nt=S.depthTexture,ot=nt&&nt.isDepthTexture?nt.type:null,et=v(S.stencilBuffer,ot),wt=S.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,yt=qt(S);q(S)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,yt,et,S.width,S.height):k?r.renderbufferStorageMultisample(r.RENDERBUFFER,yt,et,S.width,S.height):r.renderbufferStorage(r.RENDERBUFFER,et,S.width,S.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,wt,r.RENDERBUFFER,C)}else{let nt=S.textures;for(let ot=0;ot<nt.length;ot++){let et=nt[ot],wt=s.convert(et.format,et.colorSpace),yt=s.convert(et.type),Tt=b(et.internalFormat,wt,yt,et.colorSpace),re=qt(S);k&&q(S)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,re,Tt,S.width,S.height):q(S)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,re,Tt,S.width,S.height):r.renderbufferStorage(r.RENDERBUFFER,Tt,S.width,S.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Et(C,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let nt=n.get(S.depthTexture);nt.__renderTarget=S,(!nt.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),J(S.depthTexture,0);let ot=nt.__webglTexture,et=qt(S);if(S.depthTexture.format===Ko)q(S)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,ot,0,et):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,ot,0);else if(S.depthTexture.format===ra)q(S)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,ot,0,et):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,ot,0);else throw new Error("Unknown depthTexture format")}function Dt(C){let S=n.get(C),k=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){let nt=C.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),nt){let ot=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,nt.removeEventListener("dispose",ot)};nt.addEventListener("dispose",ot),S.__depthDisposeCallback=ot}S.__boundDepthTexture=nt}if(C.depthTexture&&!S.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");Et(S.__webglFramebuffer,C)}else if(k){S.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(r.FRAMEBUFFER,S.__webglFramebuffer[nt]),S.__webglDepthbuffer[nt]===void 0)S.__webglDepthbuffer[nt]=r.createRenderbuffer(),st(S.__webglDepthbuffer[nt],C,!1);else{let ot=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,et=S.__webglDepthbuffer[nt];r.bindRenderbuffer(r.RENDERBUFFER,et),r.framebufferRenderbuffer(r.FRAMEBUFFER,ot,r.RENDERBUFFER,et)}}else if(e.bindFramebuffer(r.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=r.createRenderbuffer(),st(S.__webglDepthbuffer,C,!1);else{let nt=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ot=S.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,ot),r.framebufferRenderbuffer(r.FRAMEBUFFER,nt,r.RENDERBUFFER,ot)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function Zt(C,S,k){let nt=n.get(C);S!==void 0&&ut(nt.__webglFramebuffer,C,C.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),k!==void 0&&Dt(C)}function Yt(C){let S=C.texture,k=n.get(C),nt=n.get(S);C.addEventListener("dispose",T);let ot=C.textures,et=C.isWebGLCubeRenderTarget===!0,wt=ot.length>1;if(wt||(nt.__webglTexture===void 0&&(nt.__webglTexture=r.createTexture()),nt.__version=S.version,o.memory.textures++),et){k.__webglFramebuffer=[];for(let yt=0;yt<6;yt++)if(S.mipmaps&&S.mipmaps.length>0){k.__webglFramebuffer[yt]=[];for(let Tt=0;Tt<S.mipmaps.length;Tt++)k.__webglFramebuffer[yt][Tt]=r.createFramebuffer()}else k.__webglFramebuffer[yt]=r.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){k.__webglFramebuffer=[];for(let yt=0;yt<S.mipmaps.length;yt++)k.__webglFramebuffer[yt]=r.createFramebuffer()}else k.__webglFramebuffer=r.createFramebuffer();if(wt)for(let yt=0,Tt=ot.length;yt<Tt;yt++){let re=n.get(ot[yt]);re.__webglTexture===void 0&&(re.__webglTexture=r.createTexture(),o.memory.textures++)}if(C.samples>0&&q(C)===!1){k.__webglMultisampledFramebuffer=r.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let yt=0;yt<ot.length;yt++){let Tt=ot[yt];k.__webglColorRenderbuffer[yt]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,k.__webglColorRenderbuffer[yt]);let re=s.convert(Tt.format,Tt.colorSpace),pt=s.convert(Tt.type),_t=b(Tt.internalFormat,re,pt,Tt.colorSpace,C.isXRRenderTarget===!0),$t=qt(C);r.renderbufferStorageMultisample(r.RENDERBUFFER,$t,_t,C.width,C.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+yt,r.RENDERBUFFER,k.__webglColorRenderbuffer[yt])}r.bindRenderbuffer(r.RENDERBUFFER,null),C.depthBuffer&&(k.__webglDepthRenderbuffer=r.createRenderbuffer(),st(k.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(et){e.bindTexture(r.TEXTURE_CUBE_MAP,nt.__webglTexture),kt(r.TEXTURE_CUBE_MAP,S);for(let yt=0;yt<6;yt++)if(S.mipmaps&&S.mipmaps.length>0)for(let Tt=0;Tt<S.mipmaps.length;Tt++)ut(k.__webglFramebuffer[yt][Tt],C,S,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Tt);else ut(k.__webglFramebuffer[yt],C,S,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0);m(S)&&p(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(wt){for(let yt=0,Tt=ot.length;yt<Tt;yt++){let re=ot[yt],pt=n.get(re);e.bindTexture(r.TEXTURE_2D,pt.__webglTexture),kt(r.TEXTURE_2D,re),ut(k.__webglFramebuffer,C,re,r.COLOR_ATTACHMENT0+yt,r.TEXTURE_2D,0),m(re)&&p(r.TEXTURE_2D)}e.unbindTexture()}else{let yt=r.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(yt=C.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(yt,nt.__webglTexture),kt(yt,S),S.mipmaps&&S.mipmaps.length>0)for(let Tt=0;Tt<S.mipmaps.length;Tt++)ut(k.__webglFramebuffer[Tt],C,S,r.COLOR_ATTACHMENT0,yt,Tt);else ut(k.__webglFramebuffer,C,S,r.COLOR_ATTACHMENT0,yt,0);m(S)&&p(yt),e.unbindTexture()}C.depthBuffer&&Dt(C)}function Ut(C){let S=C.textures;for(let k=0,nt=S.length;k<nt;k++){let ot=S[k];if(m(ot)){let et=w(C),wt=n.get(ot).__webglTexture;e.bindTexture(et,wt),p(et),e.unbindTexture()}}}let Bt=[],O=[];function se(C){if(C.samples>0){if(q(C)===!1){let S=C.textures,k=C.width,nt=C.height,ot=r.COLOR_BUFFER_BIT,et=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,wt=n.get(C),yt=S.length>1;if(yt)for(let Tt=0;Tt<S.length;Tt++)e.bindFramebuffer(r.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Tt,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,wt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Tt,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let Tt=0;Tt<S.length;Tt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ot|=r.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ot|=r.STENCIL_BUFFER_BIT)),yt){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,wt.__webglColorRenderbuffer[Tt]);let re=n.get(S[Tt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,re,0)}r.blitFramebuffer(0,0,k,nt,0,0,k,nt,ot,r.NEAREST),l===!0&&(Bt.length=0,O.length=0,Bt.push(r.COLOR_ATTACHMENT0+Tt),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Bt.push(et),O.push(et),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,O)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Bt))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),yt)for(let Tt=0;Tt<S.length;Tt++){e.bindFramebuffer(r.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Tt,r.RENDERBUFFER,wt.__webglColorRenderbuffer[Tt]);let re=n.get(S[Tt]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,wt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Tt,r.TEXTURE_2D,re,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){let S=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[S])}}}function qt(C){return Math.min(i.maxSamples,C.samples)}function q(C){let S=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Rt(C){let S=o.render.frame;h.get(C)!==S&&(h.set(C,S),C.update())}function ee(C,S){let k=C.colorSpace,nt=C.format,ot=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||k!==la&&k!==as&&(Re.getTransfer(k)===Ue?(nt!==Vi||ot!==Pr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),S}function Lt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=W,this.resetTextureUnits=U,this.setTexture2D=J,this.setTexture2DArray=H,this.setTexture3D=K,this.setTextureCube=$,this.rebindTextures=Zt,this.setupRenderTarget=Yt,this.updateRenderTargetMipmap=Ut,this.updateMultisampleRenderTarget=se,this.setupDepthRenderbuffer=Dt,this.setupFrameBufferTexture=ut,this.useMultisampledRTT=q}function RT(r,t){function e(n,i=as){let s,o=Re.getTransfer(i);if(n===Pr)return r.UNSIGNED_BYTE;if(n===zp)return r.UNSIGNED_SHORT_4_4_4_4;if(n===Vp)return r.UNSIGNED_SHORT_5_5_5_1;if(n===Y0)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===W0)return r.BYTE;if(n===X0)return r.SHORT;if(n===dl)return r.UNSIGNED_SHORT;if(n===Bp)return r.INT;if(n===Ks)return r.UNSIGNED_INT;if(n===nr)return r.FLOAT;if(n===vl)return r.HALF_FLOAT;if(n===q0)return r.ALPHA;if(n===$0)return r.RGB;if(n===Vi)return r.RGBA;if(n===Z0)return r.LUMINANCE;if(n===J0)return r.LUMINANCE_ALPHA;if(n===Ko)return r.DEPTH_COMPONENT;if(n===ra)return r.DEPTH_STENCIL;if(n===Hp)return r.RED;if(n===Gp)return r.RED_INTEGER;if(n===K0)return r.RG;if(n===Wp)return r.RG_INTEGER;if(n===Xp)return r.RGBA_INTEGER;if(n===fh||n===dh||n===ph||n===mh)if(o===Ue)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===fh)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===dh)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ph)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===mh)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===fh)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===dh)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ph)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===mh)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Dd||n===Ld||n===Nd||n===Ud)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Dd)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ld)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Nd)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ud)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Od||n===Fd||n===kd)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Od||n===Fd)return o===Ue?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===kd)return o===Ue?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Bd||n===zd||n===Vd||n===Hd||n===Gd||n===Wd||n===Xd||n===Yd||n===qd||n===$d||n===Zd||n===Jd||n===Kd||n===jd)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Bd)return o===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===zd)return o===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Vd)return o===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Hd)return o===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Gd)return o===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Wd)return o===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Xd)return o===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Yd)return o===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===qd)return o===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===$d)return o===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Zd)return o===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Jd)return o===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Kd)return o===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===jd)return o===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===gh||n===Qd||n===tp)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===gh)return o===Ue?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Qd)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===tp)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===j0||n===ep||n===np||n===ip)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===gh)return s.COMPRESSED_RED_RGTC1_EXT;if(n===ep)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===np)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ip)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ia?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}var vp=class extends Bn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Hi=class extends mn{constructor(){super(),this.isGroup=!0,this.type="Group"}},PT={type:"move"},fl=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Hi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Hi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Hi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(PT)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Hi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},IT=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,DT=`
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

}`,bp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let i=new hi,s=t.properties.get(i);s.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ri({vertexShader:IT,fragmentShader:DT,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ge(new Rh(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Mp=class extends ds{constructor(t,e){super();let n=this,i=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,_=new bp,m=e.getContextAttributes(),p=null,w=null,b=[],v=[],R=new ge,E=null,T=new Bn;T.viewport=new Fe;let D=new Bn;D.viewport=new Fe;let M=[T,D],x=new vp,I=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let at=b[j];return at===void 0&&(at=new fl,b[j]=at),at.getTargetRaySpace()},this.getControllerGrip=function(j){let at=b[j];return at===void 0&&(at=new fl,b[j]=at),at.getGripSpace()},this.getHand=function(j){let at=b[j];return at===void 0&&(at=new fl,b[j]=at),at.getHandSpace()};function W(j){let at=v.indexOf(j.inputSource);if(at===-1)return;let ut=b[at];ut!==void 0&&(ut.update(j.inputSource,j.frame,c||o),ut.dispatchEvent({type:j.type,data:j.inputSource}))}function X(){i.removeEventListener("select",W),i.removeEventListener("selectstart",W),i.removeEventListener("selectend",W),i.removeEventListener("squeeze",W),i.removeEventListener("squeezestart",W),i.removeEventListener("squeezeend",W),i.removeEventListener("end",X),i.removeEventListener("inputsourceschange",J);for(let j=0;j<b.length;j++){let at=v[j];at!==null&&(v[j]=null,b[j].disconnect(at))}I=null,U=null,_.reset(),t.setRenderTarget(p),f=null,d=null,u=null,i=null,w=null,Kt.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){s=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(j){if(i=j,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",W),i.addEventListener("selectstart",W),i.addEventListener("selectend",W),i.addEventListener("squeeze",W),i.addEventListener("squeezestart",W),i.addEventListener("squeezeend",W),i.addEventListener("end",X),i.addEventListener("inputsourceschange",J),m.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(R),i.renderState.layers===void 0){let at={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,e,at),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),w=new Ir(f.framebufferWidth,f.framebufferHeight,{format:Vi,type:Pr,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let at=null,ut=null,st=null;m.depth&&(st=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,at=m.stencil?ra:Ko,ut=m.stencil?ia:Ks);let Et={colorFormat:e.RGBA8,depthFormat:st,scaleFactor:s};u=new XRWebGLBinding(i,e),d=u.createProjectionLayer(Et),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),w=new Ir(d.textureWidth,d.textureHeight,{format:Vi,type:Pr,depthTexture:new Dh(d.textureWidth,d.textureHeight,ut,void 0,void 0,void 0,void 0,void 0,void 0,at),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Kt.setContext(i),Kt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function J(j){for(let at=0;at<j.removed.length;at++){let ut=j.removed[at],st=v.indexOf(ut);st>=0&&(v[st]=null,b[st].disconnect(ut))}for(let at=0;at<j.added.length;at++){let ut=j.added[at],st=v.indexOf(ut);if(st===-1){for(let Dt=0;Dt<b.length;Dt++)if(Dt>=v.length){v.push(ut),st=Dt;break}else if(v[Dt]===null){v[Dt]=ut,st=Dt;break}if(st===-1)break}let Et=b[st];Et&&Et.connect(ut)}}let H=new V,K=new V;function $(j,at,ut){H.setFromMatrixPosition(at.matrixWorld),K.setFromMatrixPosition(ut.matrixWorld);let st=H.distanceTo(K),Et=at.projectionMatrix.elements,Dt=ut.projectionMatrix.elements,Zt=Et[14]/(Et[10]-1),Yt=Et[14]/(Et[10]+1),Ut=(Et[9]+1)/Et[5],Bt=(Et[9]-1)/Et[5],O=(Et[8]-1)/Et[0],se=(Dt[8]+1)/Dt[0],qt=Zt*O,q=Zt*se,Rt=st/(-O+se),ee=Rt*-O;if(at.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(ee),j.translateZ(Rt),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),Et[10]===-1)j.projectionMatrix.copy(at.projectionMatrix),j.projectionMatrixInverse.copy(at.projectionMatrixInverse);else{let Lt=Zt+Rt,C=Yt+Rt,S=qt-ee,k=q+(st-ee),nt=Ut*Yt/C*Lt,ot=Bt*Yt/C*Lt;j.projectionMatrix.makePerspective(S,k,nt,ot,Lt,C),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function tt(j,at){at===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(at.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(i===null)return;let at=j.near,ut=j.far;_.texture!==null&&(_.depthNear>0&&(at=_.depthNear),_.depthFar>0&&(ut=_.depthFar)),x.near=D.near=T.near=at,x.far=D.far=T.far=ut,(I!==x.near||U!==x.far)&&(i.updateRenderState({depthNear:x.near,depthFar:x.far}),I=x.near,U=x.far),T.layers.mask=j.layers.mask|2,D.layers.mask=j.layers.mask|4,x.layers.mask=T.layers.mask|D.layers.mask;let st=j.parent,Et=x.cameras;tt(x,st);for(let Dt=0;Dt<Et.length;Dt++)tt(Et[Dt],st);Et.length===2?$(x,T,D):x.projectionMatrix.copy(T.projectionMatrix),L(j,x,st)};function L(j,at,ut){ut===null?j.matrix.copy(at.matrixWorld):(j.matrix.copy(ut.matrixWorld),j.matrix.invert(),j.matrix.multiply(at.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(at.projectionMatrix),j.projectionMatrixInverse.copy(at.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=op*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(j){l=j,d!==null&&(d.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(x)};let bt=null;function kt(j,at){if(h=at.getViewerPose(c||o),g=at,h!==null){let ut=h.views;f!==null&&(t.setRenderTargetFramebuffer(w,f.framebuffer),t.setRenderTarget(w));let st=!1;ut.length!==x.cameras.length&&(x.cameras.length=0,st=!0);for(let Dt=0;Dt<ut.length;Dt++){let Zt=ut[Dt],Yt=null;if(f!==null)Yt=f.getViewport(Zt);else{let Bt=u.getViewSubImage(d,Zt);Yt=Bt.viewport,Dt===0&&(t.setRenderTargetTextures(w,Bt.colorTexture,d.ignoreDepthValues?void 0:Bt.depthStencilTexture),t.setRenderTarget(w))}let Ut=M[Dt];Ut===void 0&&(Ut=new Bn,Ut.layers.enable(Dt),Ut.viewport=new Fe,M[Dt]=Ut),Ut.matrix.fromArray(Zt.transform.matrix),Ut.matrix.decompose(Ut.position,Ut.quaternion,Ut.scale),Ut.projectionMatrix.fromArray(Zt.projectionMatrix),Ut.projectionMatrixInverse.copy(Ut.projectionMatrix).invert(),Ut.viewport.set(Yt.x,Yt.y,Yt.width,Yt.height),Dt===0&&(x.matrix.copy(Ut.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),st===!0&&x.cameras.push(Ut)}let Et=i.enabledFeatures;if(Et&&Et.includes("depth-sensing")){let Dt=u.getDepthInformation(ut[0]);Dt&&Dt.isValid&&Dt.texture&&_.init(t,Dt,i.renderState)}}for(let ut=0;ut<b.length;ut++){let st=v[ut],Et=b[ut];st!==null&&Et!==void 0&&Et.update(st,at,c||o)}bt&&bt(j,at),at.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:at}),g=null}let Kt=new ry;Kt.setAnimationLoop(kt),this.setAnimationLoop=function(j){bt=j},this.dispose=function(){}}},Xs=new ir,LT=new ke;function NT(r,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,iy(r)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,w,b,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,v)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),_(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,w,b):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===zn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===zn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let w=t.get(p),b=w.envMap,v=w.envMapRotation;b&&(m.envMap.value=b,Xs.copy(v),Xs.x*=-1,Xs.y*=-1,Xs.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Xs.y*=-1,Xs.z*=-1),m.envMapRotation.value.setFromMatrix4(LT.makeRotationFromEuler(Xs)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,w,b){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*w,m.scale.value=b*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,w){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===zn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let w=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function UT(r,t,e,n){let i={},s={},o=[],a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,b){let v=b.program;n.uniformBlockBinding(w,v)}function c(w,b){let v=i[w.id];v===void 0&&(g(w),v=h(w),i[w.id]=v,w.addEventListener("dispose",m));let R=b.program;n.updateUBOMapping(w,R);let E=t.render.frame;s[w.id]!==E&&(d(w),s[w.id]=E)}function h(w){let b=u();w.__bindingPointIndex=b;let v=r.createBuffer(),R=w.__size,E=w.usage;return r.bindBuffer(r.UNIFORM_BUFFER,v),r.bufferData(r.UNIFORM_BUFFER,R,E),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,b,v),v}function u(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(w){let b=i[w.id],v=w.uniforms,R=w.__cache;r.bindBuffer(r.UNIFORM_BUFFER,b);for(let E=0,T=v.length;E<T;E++){let D=Array.isArray(v[E])?v[E]:[v[E]];for(let M=0,x=D.length;M<x;M++){let I=D[M];if(f(I,E,M,R)===!0){let U=I.__offset,W=Array.isArray(I.value)?I.value:[I.value],X=0;for(let J=0;J<W.length;J++){let H=W[J],K=_(H);typeof H=="number"||typeof H=="boolean"?(I.__data[0]=H,r.bufferSubData(r.UNIFORM_BUFFER,U+X,I.__data)):H.isMatrix3?(I.__data[0]=H.elements[0],I.__data[1]=H.elements[1],I.__data[2]=H.elements[2],I.__data[3]=0,I.__data[4]=H.elements[3],I.__data[5]=H.elements[4],I.__data[6]=H.elements[5],I.__data[7]=0,I.__data[8]=H.elements[6],I.__data[9]=H.elements[7],I.__data[10]=H.elements[8],I.__data[11]=0):(H.toArray(I.__data,X),X+=K.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,U,I.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function f(w,b,v,R){let E=w.value,T=b+"_"+v;if(R[T]===void 0)return typeof E=="number"||typeof E=="boolean"?R[T]=E:R[T]=E.clone(),!0;{let D=R[T];if(typeof E=="number"||typeof E=="boolean"){if(D!==E)return R[T]=E,!0}else if(D.equals(E)===!1)return D.copy(E),!0}return!1}function g(w){let b=w.uniforms,v=0,R=16;for(let T=0,D=b.length;T<D;T++){let M=Array.isArray(b[T])?b[T]:[b[T]];for(let x=0,I=M.length;x<I;x++){let U=M[x],W=Array.isArray(U.value)?U.value:[U.value];for(let X=0,J=W.length;X<J;X++){let H=W[X],K=_(H),$=v%R,tt=$%K.boundary,L=$+tt;v+=tt,L!==0&&R-L<K.storage&&(v+=R-L),U.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=v,v+=K.storage}}}let E=v%R;return E>0&&(v+=R-E),w.__size=v,w.__cache={},this}function _(w){let b={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(b.boundary=4,b.storage=4):w.isVector2?(b.boundary=8,b.storage=8):w.isVector3||w.isColor?(b.boundary=16,b.storage=12):w.isVector4?(b.boundary=16,b.storage=16):w.isMatrix3?(b.boundary=48,b.storage=48):w.isMatrix4?(b.boundary=64,b.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),b}function m(w){let b=w.target;b.removeEventListener("dispose",m);let v=o.indexOf(b.__bindingPointIndex);o.splice(v,1),r.deleteBuffer(i[b.id]),delete i[b.id],delete s[b.id]}function p(){for(let w in i)r.deleteBuffer(i[w]);o=[],i={},s={}}return{bind:l,update:c,dispose:p}}var Lh=class{constructor(t={}){let{canvas:e=Bb(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),_=new Int32Array(4),m=null,p=null,w=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=li,this.toneMapping=hs,this.toneMappingExposure=1;let v=this,R=!1,E=0,T=0,D=null,M=-1,x=null,I=new Fe,U=new Fe,W=null,X=new jt(0),J=0,H=e.width,K=e.height,$=1,tt=null,L=null,bt=new Fe(0,0,H,K),kt=new Fe(0,0,H,K),Kt=!1,j=new pl,at=!1,ut=!1,st=new ke,Et=new ke,Dt=new V,Zt=new Fe,Yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ut=!1;function Bt(){return D===null?$:1}let O=n;function se(y,P){return e.getContext(y,P)}try{let y={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",it,!1),e.addEventListener("webglcontextrestored",Mt,!1),e.addEventListener("webglcontextcreationerror",xt,!1),O===null){let P="webgl2";if(O=se(P,y),O===null)throw se(P)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(y){throw console.error("THREE.WebGLRenderer: "+y.message),y}let qt,q,Rt,ee,Lt,C,S,k,nt,ot,et,wt,yt,Tt,re,pt,_t,$t,Xt,Ct,oe,Qt,he,N;function mt(){qt=new Kw(O),qt.init(),Qt=new RT(O,qt),q=new Xw(O,qt,t,Qt),Rt=new ET(O,qt),q.reverseDepthBuffer&&d&&Rt.buffers.depth.setReversed(!0),ee=new tS(O),Lt=new dT,C=new CT(O,qt,Rt,Lt,q,Qt,ee),S=new qw(v),k=new Jw(v),nt=new aM(O),he=new Gw(O,nt),ot=new jw(O,nt,ee,he),et=new nS(O,ot,nt,ee),Xt=new eS(O,q,C),pt=new Yw(Lt),wt=new fT(v,S,k,qt,q,he,pt),yt=new NT(v,Lt),Tt=new mT,re=new bT(qt),$t=new Hw(v,S,k,Rt,et,f,l),_t=new ST(v,et,q),N=new UT(O,ee,q,Rt),Ct=new Ww(O,qt,ee),oe=new Qw(O,qt,ee),ee.programs=wt.programs,v.capabilities=q,v.extensions=qt,v.properties=Lt,v.renderLists=Tt,v.shadowMap=_t,v.state=Rt,v.info=ee}mt();let Q=new Mp(v,O);this.xr=Q,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let y=qt.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=qt.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(y){y!==void 0&&($=y,this.setSize(H,K,!1))},this.getSize=function(y){return y.set(H,K)},this.setSize=function(y,P,F=!0){if(Q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=y,K=P,e.width=Math.floor(y*$),e.height=Math.floor(P*$),F===!0&&(e.style.width=y+"px",e.style.height=P+"px"),this.setViewport(0,0,y,P)},this.getDrawingBufferSize=function(y){return y.set(H*$,K*$).floor()},this.setDrawingBufferSize=function(y,P,F){H=y,K=P,$=F,e.width=Math.floor(y*F),e.height=Math.floor(P*F),this.setViewport(0,0,y,P)},this.getCurrentViewport=function(y){return y.copy(I)},this.getViewport=function(y){return y.copy(bt)},this.setViewport=function(y,P,F,G){y.isVector4?bt.set(y.x,y.y,y.z,y.w):bt.set(y,P,F,G),Rt.viewport(I.copy(bt).multiplyScalar($).round())},this.getScissor=function(y){return y.copy(kt)},this.setScissor=function(y,P,F,G){y.isVector4?kt.set(y.x,y.y,y.z,y.w):kt.set(y,P,F,G),Rt.scissor(U.copy(kt).multiplyScalar($).round())},this.getScissorTest=function(){return Kt},this.setScissorTest=function(y){Rt.setScissorTest(Kt=y)},this.setOpaqueSort=function(y){tt=y},this.setTransparentSort=function(y){L=y},this.getClearColor=function(y){return y.copy($t.getClearColor())},this.setClearColor=function(){$t.setClearColor.apply($t,arguments)},this.getClearAlpha=function(){return $t.getClearAlpha()},this.setClearAlpha=function(){$t.setClearAlpha.apply($t,arguments)},this.clear=function(y=!0,P=!0,F=!0){let G=0;if(y){let z=!1;if(D!==null){let lt=D.texture.format;z=lt===Xp||lt===Wp||lt===Gp}if(z){let lt=D.texture.type,rt=lt===Pr||lt===Ks||lt===dl||lt===ia||lt===zp||lt===Vp,dt=$t.getClearColor(),vt=$t.getClearAlpha(),Ft=dt.r,Jt=dt.g,Pt=dt.b;rt?(g[0]=Ft,g[1]=Jt,g[2]=Pt,g[3]=vt,O.clearBufferuiv(O.COLOR,0,g)):(_[0]=Ft,_[1]=Jt,_[2]=Pt,_[3]=vt,O.clearBufferiv(O.COLOR,0,_))}else G|=O.COLOR_BUFFER_BIT}P&&(G|=O.DEPTH_BUFFER_BIT),F&&(G|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",it,!1),e.removeEventListener("webglcontextrestored",Mt,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),Tt.dispose(),re.dispose(),Lt.dispose(),S.dispose(),k.dispose(),et.dispose(),he.dispose(),N.dispose(),wt.dispose(),Q.dispose(),Q.removeEventListener("sessionstart",At),Q.removeEventListener("sessionend",te),zt.stop()};function it(y){y.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function Mt(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let y=ee.autoReset,P=_t.enabled,F=_t.autoUpdate,G=_t.needsUpdate,z=_t.type;mt(),ee.autoReset=y,_t.enabled=P,_t.autoUpdate=F,_t.needsUpdate=G,_t.type=z}function xt(y){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function Gt(y){let P=y.target;P.removeEventListener("dispose",Gt),Me(P)}function Me(y){Pe(y),Lt.remove(y)}function Pe(y){let P=Lt.get(y).programs;P!==void 0&&(P.forEach(function(F){wt.releaseProgram(F)}),y.isShaderMaterial&&wt.releaseShaderCache(y))}this.renderBufferDirect=function(y,P,F,G,z,lt){P===null&&(P=Yt);let rt=z.isMesh&&z.matrixWorld.determinant()<0,dt=A(y,P,F,G,z);Rt.setMaterial(G,rt);let vt=F.index,Ft=1;if(G.wireframe===!0){if(vt=ot.getWireframeAttribute(F),vt===void 0)return;Ft=2}let Jt=F.drawRange,Pt=F.attributes.position,ne=Jt.start*Ft,xe=(Jt.start+Jt.count)*Ft;lt!==null&&(ne=Math.max(ne,lt.start*Ft),xe=Math.min(xe,(lt.start+lt.count)*Ft)),vt!==null?(ne=Math.max(ne,0),xe=Math.min(xe,vt.count)):Pt!=null&&(ne=Math.max(ne,0),xe=Math.min(xe,Pt.count));let Vt=xe-ne;if(Vt<0||Vt===1/0)return;he.setup(z,G,dt,F,vt);let pe,fe=Ct;if(vt!==null&&(pe=nt.get(vt),fe=oe,fe.setIndex(pe)),z.isMesh)G.wireframe===!0?(Rt.setLineWidth(G.wireframeLinewidth*Bt()),fe.setMode(O.LINES)):fe.setMode(O.TRIANGLES);else if(z.isLine){let Z=G.linewidth;Z===void 0&&(Z=1),Rt.setLineWidth(Z*Bt()),z.isLineSegments?fe.setMode(O.LINES):z.isLineLoop?fe.setMode(O.LINE_LOOP):fe.setMode(O.LINE_STRIP)}else z.isPoints?fe.setMode(O.POINTS):z.isSprite&&fe.setMode(O.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)fe.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(qt.get("WEBGL_multi_draw"))fe.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let Z=z._multiDrawStarts,ht=z._multiDrawCounts,ct=z._multiDrawCount,Ot=vt?nt.get(vt).bytesPerElement:1,ie=Lt.get(G).currentProgram.getUniforms();for(let ce=0;ce<ct;ce++)ie.setValue(O,"_gl_DrawID",ce),fe.render(Z[ce]/Ot,ht[ce])}else if(z.isInstancedMesh)fe.renderInstances(ne,Vt,z.count);else if(F.isInstancedBufferGeometry){let Z=F._maxInstanceCount!==void 0?F._maxInstanceCount:1/0,ht=Math.min(F.instanceCount,Z);fe.renderInstances(ne,Vt,ht)}else fe.render(ne,Vt)};function St(y,P,F){y.transparent===!0&&y.side===Ar&&y.forceSinglePass===!1?(y.side=zn,y.needsUpdate=!0,Te(y,P,F),y.side=fs,y.needsUpdate=!0,Te(y,P,F),y.side=Ar):Te(y,P,F)}this.compile=function(y,P,F=null){F===null&&(F=y),p=re.get(F),p.init(P),b.push(p),F.traverseVisible(function(z){z.isLight&&z.layers.test(P.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),y!==F&&y.traverseVisible(function(z){z.isLight&&z.layers.test(P.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),p.setupLights();let G=new Set;return y.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let lt=z.material;if(lt)if(Array.isArray(lt))for(let rt=0;rt<lt.length;rt++){let dt=lt[rt];St(dt,F,z),G.add(dt)}else St(lt,F,z),G.add(lt)}),b.pop(),p=null,G},this.compileAsync=function(y,P,F=null){let G=this.compile(y,P,F);return new Promise(z=>{function lt(){if(G.forEach(function(rt){Lt.get(rt).currentProgram.isReady()&&G.delete(rt)}),G.size===0){z(y);return}setTimeout(lt,10)}qt.get("KHR_parallel_shader_compile")!==null?lt():setTimeout(lt,10)})};let It=null;function ae(y){It&&It(y)}function At(){zt.stop()}function te(){zt.start()}let zt=new ry;zt.setAnimationLoop(ae),typeof self<"u"&&zt.setContext(self),this.setAnimationLoop=function(y){It=y,Q.setAnimationLoop(y),y===null?zt.stop():zt.start()},Q.addEventListener("sessionstart",At),Q.addEventListener("sessionend",te),this.render=function(y,P){if(P!==void 0&&P.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),Q.enabled===!0&&Q.isPresenting===!0&&(Q.cameraAutoUpdate===!0&&Q.updateCamera(P),P=Q.getCamera()),y.isScene===!0&&y.onBeforeRender(v,y,P,D),p=re.get(y,b.length),p.init(P),b.push(p),Et.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),j.setFromProjectionMatrix(Et),ut=this.localClippingEnabled,at=pt.init(this.clippingPlanes,ut),m=Tt.get(y,w.length),m.init(),w.push(m),Q.enabled===!0&&Q.isPresenting===!0){let lt=v.xr.getDepthSensingMesh();lt!==null&&Wt(lt,P,-1/0,v.sortObjects)}Wt(y,P,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(tt,L),Ut=Q.enabled===!1||Q.isPresenting===!1||Q.hasDepthSensing()===!1,Ut&&$t.addToRenderList(m,y),this.info.render.frame++,at===!0&&pt.beginShadows();let F=p.state.shadowsArray;_t.render(F,y,P),at===!0&&pt.endShadows(),this.info.autoReset===!0&&this.info.reset();let G=m.opaque,z=m.transmissive;if(p.setupLights(),P.isArrayCamera){let lt=P.cameras;if(z.length>0)for(let rt=0,dt=lt.length;rt<dt;rt++){let vt=lt[rt];ue(G,z,y,vt)}Ut&&$t.render(y);for(let rt=0,dt=lt.length;rt<dt;rt++){let vt=lt[rt];Be(m,y,vt,vt.viewport)}}else z.length>0&&ue(G,z,y,P),Ut&&$t.render(y),Be(m,y,P);D!==null&&(C.updateMultisampleRenderTarget(D),C.updateRenderTargetMipmap(D)),y.isScene===!0&&y.onAfterRender(v,y,P),he.resetDefaultState(),M=-1,x=null,b.pop(),b.length>0?(p=b[b.length-1],at===!0&&pt.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function Wt(y,P,F,G){if(y.visible===!1)return;if(y.layers.test(P.layers)){if(y.isGroup)F=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(P);else if(y.isLight)p.pushLight(y),y.castShadow&&p.pushShadow(y);else if(y.isSprite){if(!y.frustumCulled||j.intersectsSprite(y)){G&&Zt.setFromMatrixPosition(y.matrixWorld).applyMatrix4(Et);let rt=et.update(y),dt=y.material;dt.visible&&m.push(y,rt,dt,F,Zt.z,null)}}else if((y.isMesh||y.isLine||y.isPoints)&&(!y.frustumCulled||j.intersectsObject(y))){let rt=et.update(y),dt=y.material;if(G&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Zt.copy(y.boundingSphere.center)):(rt.boundingSphere===null&&rt.computeBoundingSphere(),Zt.copy(rt.boundingSphere.center)),Zt.applyMatrix4(y.matrixWorld).applyMatrix4(Et)),Array.isArray(dt)){let vt=rt.groups;for(let Ft=0,Jt=vt.length;Ft<Jt;Ft++){let Pt=vt[Ft],ne=dt[Pt.materialIndex];ne&&ne.visible&&m.push(y,rt,ne,F,Zt.z,Pt)}}else dt.visible&&m.push(y,rt,dt,F,Zt.z,null)}}let lt=y.children;for(let rt=0,dt=lt.length;rt<dt;rt++)Wt(lt[rt],P,F,G)}function Be(y,P,F,G){let z=y.opaque,lt=y.transmissive,rt=y.transparent;p.setupLightsView(F),at===!0&&pt.setGlobalState(v.clippingPlanes,F),G&&Rt.viewport(I.copy(G)),z.length>0&&Ce(z,P,F),lt.length>0&&Ce(lt,P,F),rt.length>0&&Ce(rt,P,F),Rt.buffers.depth.setTest(!0),Rt.buffers.depth.setMask(!0),Rt.buffers.color.setMask(!0),Rt.setPolygonOffset(!1)}function ue(y,P,F,G){if((F.isScene===!0?F.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[G.id]===void 0&&(p.state.transmissionRenderTarget[G.id]=new Ir(1,1,{generateMipmaps:!0,type:qt.has("EXT_color_buffer_half_float")||qt.has("EXT_color_buffer_float")?vl:Pr,minFilter:Js,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Re.workingColorSpace}));let lt=p.state.transmissionRenderTarget[G.id],rt=G.viewport||I;lt.setSize(rt.z,rt.w);let dt=v.getRenderTarget();v.setRenderTarget(lt),v.getClearColor(X),J=v.getClearAlpha(),J<1&&v.setClearColor(16777215,.5),v.clear(),Ut&&$t.render(F);let vt=v.toneMapping;v.toneMapping=hs;let Ft=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),p.setupLightsView(G),at===!0&&pt.setGlobalState(v.clippingPlanes,G),Ce(y,F,G),C.updateMultisampleRenderTarget(lt),C.updateRenderTargetMipmap(lt),qt.has("WEBGL_multisampled_render_to_texture")===!1){let Jt=!1;for(let Pt=0,ne=P.length;Pt<ne;Pt++){let xe=P[Pt],Vt=xe.object,pe=xe.geometry,fe=xe.material,Z=xe.group;if(fe.side===Ar&&Vt.layers.test(G.layers)){let ht=fe.side;fe.side=zn,fe.needsUpdate=!0,ze(Vt,F,G,pe,fe,Z),fe.side=ht,fe.needsUpdate=!0,Jt=!0}}Jt===!0&&(C.updateMultisampleRenderTarget(lt),C.updateRenderTargetMipmap(lt))}v.setRenderTarget(dt),v.setClearColor(X,J),Ft!==void 0&&(G.viewport=Ft),v.toneMapping=vt}function Ce(y,P,F){let G=P.isScene===!0?P.overrideMaterial:null;for(let z=0,lt=y.length;z<lt;z++){let rt=y[z],dt=rt.object,vt=rt.geometry,Ft=G===null?rt.material:G,Jt=rt.group;dt.layers.test(F.layers)&&ze(dt,P,F,vt,Ft,Jt)}}function ze(y,P,F,G,z,lt){y.onBeforeRender(v,P,F,G,z,lt),y.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),z.onBeforeRender(v,P,F,G,y,lt),z.transparent===!0&&z.side===Ar&&z.forceSinglePass===!1?(z.side=zn,z.needsUpdate=!0,v.renderBufferDirect(F,P,G,z,y,lt),z.side=fs,z.needsUpdate=!0,v.renderBufferDirect(F,P,G,z,y,lt),z.side=Ar):v.renderBufferDirect(F,P,G,z,y,lt),y.onAfterRender(v,P,F,G,z,lt)}function Te(y,P,F){P.isScene!==!0&&(P=Yt);let G=Lt.get(y),z=p.state.lights,lt=p.state.shadowsArray,rt=z.state.version,dt=wt.getParameters(y,z.state,lt,P,F),vt=wt.getProgramCacheKey(dt),Ft=G.programs;G.environment=y.isMeshStandardMaterial?P.environment:null,G.fog=P.fog,G.envMap=(y.isMeshStandardMaterial?k:S).get(y.envMap||G.environment),G.envMapRotation=G.environment!==null&&y.envMap===null?P.environmentRotation:y.envMapRotation,Ft===void 0&&(y.addEventListener("dispose",Gt),Ft=new Map,G.programs=Ft);let Jt=Ft.get(vt);if(Jt!==void 0){if(G.currentProgram===Jt&&G.lightsStateVersion===rt)return we(y,dt),Jt}else dt.uniforms=wt.getUniforms(y),y.onBeforeCompile(dt,v),Jt=wt.acquireProgram(dt,vt),Ft.set(vt,Jt),G.uniforms=dt.uniforms;let Pt=G.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Pt.clippingPlanes=pt.uniform),we(y,dt),G.needsLights=Y(y),G.lightsStateVersion=rt,G.needsLights&&(Pt.ambientLightColor.value=z.state.ambient,Pt.lightProbe.value=z.state.probe,Pt.directionalLights.value=z.state.directional,Pt.directionalLightShadows.value=z.state.directionalShadow,Pt.spotLights.value=z.state.spot,Pt.spotLightShadows.value=z.state.spotShadow,Pt.rectAreaLights.value=z.state.rectArea,Pt.ltc_1.value=z.state.rectAreaLTC1,Pt.ltc_2.value=z.state.rectAreaLTC2,Pt.pointLights.value=z.state.point,Pt.pointLightShadows.value=z.state.pointShadow,Pt.hemisphereLights.value=z.state.hemi,Pt.directionalShadowMap.value=z.state.directionalShadowMap,Pt.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Pt.spotShadowMap.value=z.state.spotShadowMap,Pt.spotLightMatrix.value=z.state.spotLightMatrix,Pt.spotLightMap.value=z.state.spotLightMap,Pt.pointShadowMap.value=z.state.pointShadowMap,Pt.pointShadowMatrix.value=z.state.pointShadowMatrix),G.currentProgram=Jt,G.uniformsList=null,Jt}function Ee(y){if(y.uniformsList===null){let P=y.currentProgram.getUniforms();y.uniformsList=Qo.seqWithValue(P.seq,y.uniforms)}return y.uniformsList}function we(y,P){let F=Lt.get(y);F.outputColorSpace=P.outputColorSpace,F.batching=P.batching,F.batchingColor=P.batchingColor,F.instancing=P.instancing,F.instancingColor=P.instancingColor,F.instancingMorph=P.instancingMorph,F.skinning=P.skinning,F.morphTargets=P.morphTargets,F.morphNormals=P.morphNormals,F.morphColors=P.morphColors,F.morphTargetsCount=P.morphTargetsCount,F.numClippingPlanes=P.numClippingPlanes,F.numIntersection=P.numClipIntersection,F.vertexAlphas=P.vertexAlphas,F.vertexTangents=P.vertexTangents,F.toneMapping=P.toneMapping}function A(y,P,F,G,z){P.isScene!==!0&&(P=Yt),C.resetTextureUnits();let lt=P.fog,rt=G.isMeshStandardMaterial?P.environment:null,dt=D===null?v.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:la,vt=(G.isMeshStandardMaterial?k:S).get(G.envMap||rt),Ft=G.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,Jt=!!F.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Pt=!!F.morphAttributes.position,ne=!!F.morphAttributes.normal,xe=!!F.morphAttributes.color,Vt=hs;G.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Vt=v.toneMapping);let pe=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,fe=pe!==void 0?pe.length:0,Z=Lt.get(G),ht=p.state.lights;if(at===!0&&(ut===!0||y!==x)){let Mn=y===x&&G.id===M;pt.setState(G,y,Mn)}let ct=!1;G.version===Z.__version?(Z.needsLights&&Z.lightsStateVersion!==ht.state.version||Z.outputColorSpace!==dt||z.isBatchedMesh&&Z.batching===!1||!z.isBatchedMesh&&Z.batching===!0||z.isBatchedMesh&&Z.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Z.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Z.instancing===!1||!z.isInstancedMesh&&Z.instancing===!0||z.isSkinnedMesh&&Z.skinning===!1||!z.isSkinnedMesh&&Z.skinning===!0||z.isInstancedMesh&&Z.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Z.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Z.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Z.instancingMorph===!1&&z.morphTexture!==null||Z.envMap!==vt||G.fog===!0&&Z.fog!==lt||Z.numClippingPlanes!==void 0&&(Z.numClippingPlanes!==pt.numPlanes||Z.numIntersection!==pt.numIntersection)||Z.vertexAlphas!==Ft||Z.vertexTangents!==Jt||Z.morphTargets!==Pt||Z.morphNormals!==ne||Z.morphColors!==xe||Z.toneMapping!==Vt||Z.morphTargetsCount!==fe)&&(ct=!0):(ct=!0,Z.__version=G.version);let Ot=Z.currentProgram;ct===!0&&(Ot=Te(G,P,z));let ie=!1,ce=!1,Ve=!1,le=Ot.getUniforms(),Ie=Z.uniforms;if(Rt.useProgram(Ot.program)&&(ie=!0,ce=!0,Ve=!0),G.id!==M&&(M=G.id,ce=!0),ie||x!==y){Rt.buffers.depth.getReversed()?(st.copy(y.projectionMatrix),Vb(st),Hb(st),le.setValue(O,"projectionMatrix",st)):le.setValue(O,"projectionMatrix",y.projectionMatrix),le.setValue(O,"viewMatrix",y.matrixWorldInverse);let fn=le.map.cameraPosition;fn!==void 0&&fn.setValue(O,Dt.setFromMatrixPosition(y.matrixWorld)),q.logarithmicDepthBuffer&&le.setValue(O,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&le.setValue(O,"isOrthographic",y.isOrthographicCamera===!0),x!==y&&(x=y,ce=!0,Ve=!0)}if(z.isSkinnedMesh){le.setOptional(O,z,"bindMatrix"),le.setOptional(O,z,"bindMatrixInverse");let Mn=z.skeleton;Mn&&(Mn.boneTexture===null&&Mn.computeBoneTexture(),le.setValue(O,"boneTexture",Mn.boneTexture,C))}z.isBatchedMesh&&(le.setOptional(O,z,"batchingTexture"),le.setValue(O,"batchingTexture",z._matricesTexture,C),le.setOptional(O,z,"batchingIdTexture"),le.setValue(O,"batchingIdTexture",z._indirectTexture,C),le.setOptional(O,z,"batchingColorTexture"),z._colorsTexture!==null&&le.setValue(O,"batchingColorTexture",z._colorsTexture,C));let an=F.morphAttributes;if((an.position!==void 0||an.normal!==void 0||an.color!==void 0)&&Xt.update(z,F,Ot),(ce||Z.receiveShadow!==z.receiveShadow)&&(Z.receiveShadow=z.receiveShadow,le.setValue(O,"receiveShadow",z.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(Ie.envMap.value=vt,Ie.flipEnvMap.value=vt.isCubeTexture&&vt.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&P.environment!==null&&(Ie.envMapIntensity.value=P.environmentIntensity),ce&&(le.setValue(O,"toneMappingExposure",v.toneMappingExposure),Z.needsLights&&B(Ie,Ve),lt&&G.fog===!0&&yt.refreshFogUniforms(Ie,lt),yt.refreshMaterialUniforms(Ie,G,$,K,p.state.transmissionRenderTarget[y.id]),Qo.upload(O,Ee(Z),Ie,C)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Qo.upload(O,Ee(Z),Ie,C),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&le.setValue(O,"center",z.center),le.setValue(O,"modelViewMatrix",z.modelViewMatrix),le.setValue(O,"normalMatrix",z.normalMatrix),le.setValue(O,"modelMatrix",z.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){let Mn=G.uniformsGroups;for(let fn=0,Gn=Mn.length;fn<Gn;fn++){let Ii=Mn[fn];N.update(Ii,Ot),N.bind(Ii,Ot)}}return Ot}function B(y,P){y.ambientLightColor.needsUpdate=P,y.lightProbe.needsUpdate=P,y.directionalLights.needsUpdate=P,y.directionalLightShadows.needsUpdate=P,y.pointLights.needsUpdate=P,y.pointLightShadows.needsUpdate=P,y.spotLights.needsUpdate=P,y.spotLightShadows.needsUpdate=P,y.rectAreaLights.needsUpdate=P,y.hemisphereLights.needsUpdate=P}function Y(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(y,P,F){Lt.get(y.texture).__webglTexture=P,Lt.get(y.depthTexture).__webglTexture=F;let G=Lt.get(y);G.__hasExternalTextures=!0,G.__autoAllocateDepthBuffer=F===void 0,G.__autoAllocateDepthBuffer||qt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),G.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(y,P){let F=Lt.get(y);F.__webglFramebuffer=P,F.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(y,P=0,F=0){D=y,E=P,T=F;let G=!0,z=null,lt=!1,rt=!1;if(y){let vt=Lt.get(y);if(vt.__useDefaultFramebuffer!==void 0)Rt.bindFramebuffer(O.FRAMEBUFFER,null),G=!1;else if(vt.__webglFramebuffer===void 0)C.setupRenderTarget(y);else if(vt.__hasExternalTextures)C.rebindTextures(y,Lt.get(y.texture).__webglTexture,Lt.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let Pt=y.depthTexture;if(vt.__boundDepthTexture!==Pt){if(Pt!==null&&Lt.has(Pt)&&(y.width!==Pt.image.width||y.height!==Pt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(y)}}let Ft=y.texture;(Ft.isData3DTexture||Ft.isDataArrayTexture||Ft.isCompressedArrayTexture)&&(rt=!0);let Jt=Lt.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Jt[P])?z=Jt[P][F]:z=Jt[P],lt=!0):y.samples>0&&C.useMultisampledRTT(y)===!1?z=Lt.get(y).__webglMultisampledFramebuffer:Array.isArray(Jt)?z=Jt[F]:z=Jt,I.copy(y.viewport),U.copy(y.scissor),W=y.scissorTest}else I.copy(bt).multiplyScalar($).floor(),U.copy(kt).multiplyScalar($).floor(),W=Kt;if(Rt.bindFramebuffer(O.FRAMEBUFFER,z)&&G&&Rt.drawBuffers(y,z),Rt.viewport(I),Rt.scissor(U),Rt.setScissorTest(W),lt){let vt=Lt.get(y.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+P,vt.__webglTexture,F)}else if(rt){let vt=Lt.get(y.texture),Ft=P||0;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,vt.__webglTexture,F||0,Ft)}M=-1},this.readRenderTargetPixels=function(y,P,F,G,z,lt,rt){if(!(y&&y.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let dt=Lt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&rt!==void 0&&(dt=dt[rt]),dt){Rt.bindFramebuffer(O.FRAMEBUFFER,dt);try{let vt=y.texture,Ft=vt.format,Jt=vt.type;if(!q.textureFormatReadable(Ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!q.textureTypeReadable(Jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=y.width-G&&F>=0&&F<=y.height-z&&O.readPixels(P,F,G,z,Qt.convert(Ft),Qt.convert(Jt),lt)}finally{let vt=D!==null?Lt.get(D).__webglFramebuffer:null;Rt.bindFramebuffer(O.FRAMEBUFFER,vt)}}},this.readRenderTargetPixelsAsync=async function(y,P,F,G,z,lt,rt){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let dt=Lt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&rt!==void 0&&(dt=dt[rt]),dt){let vt=y.texture,Ft=vt.format,Jt=vt.type;if(!q.textureFormatReadable(Ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!q.textureTypeReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(P>=0&&P<=y.width-G&&F>=0&&F<=y.height-z){Rt.bindFramebuffer(O.FRAMEBUFFER,dt);let Pt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Pt),O.bufferData(O.PIXEL_PACK_BUFFER,lt.byteLength,O.STREAM_READ),O.readPixels(P,F,G,z,Qt.convert(Ft),Qt.convert(Jt),0);let ne=D!==null?Lt.get(D).__webglFramebuffer:null;Rt.bindFramebuffer(O.FRAMEBUFFER,ne);let xe=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await zb(O,xe,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Pt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,lt),O.deleteBuffer(Pt),O.deleteSync(xe),lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(y,P=null,F=0){y.isTexture!==!0&&(hl("WebGLRenderer: copyFramebufferToTexture function signature has changed."),P=arguments[0]||null,y=arguments[1]);let G=Math.pow(2,-F),z=Math.floor(y.image.width*G),lt=Math.floor(y.image.height*G),rt=P!==null?P.x:0,dt=P!==null?P.y:0;C.setTexture2D(y,0),O.copyTexSubImage2D(O.TEXTURE_2D,F,0,0,rt,dt,z,lt),Rt.unbindTexture()},this.copyTextureToTexture=function(y,P,F=null,G=null,z=0){y.isTexture!==!0&&(hl("WebGLRenderer: copyTextureToTexture function signature has changed."),G=arguments[0]||null,y=arguments[1],P=arguments[2],z=arguments[3]||0,F=null);let lt,rt,dt,vt,Ft,Jt,Pt,ne,xe,Vt=y.isCompressedTexture?y.mipmaps[z]:y.image;F!==null?(lt=F.max.x-F.min.x,rt=F.max.y-F.min.y,dt=F.isBox3?F.max.z-F.min.z:1,vt=F.min.x,Ft=F.min.y,Jt=F.isBox3?F.min.z:0):(lt=Vt.width,rt=Vt.height,dt=Vt.depth||1,vt=0,Ft=0,Jt=0),G!==null?(Pt=G.x,ne=G.y,xe=G.z):(Pt=0,ne=0,xe=0);let pe=Qt.convert(P.format),fe=Qt.convert(P.type),Z;P.isData3DTexture?(C.setTexture3D(P,0),Z=O.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(C.setTexture2DArray(P,0),Z=O.TEXTURE_2D_ARRAY):(C.setTexture2D(P,0),Z=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,P.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,P.unpackAlignment);let ht=O.getParameter(O.UNPACK_ROW_LENGTH),ct=O.getParameter(O.UNPACK_IMAGE_HEIGHT),Ot=O.getParameter(O.UNPACK_SKIP_PIXELS),ie=O.getParameter(O.UNPACK_SKIP_ROWS),ce=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,Vt.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Vt.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,vt),O.pixelStorei(O.UNPACK_SKIP_ROWS,Ft),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Jt);let Ve=y.isDataArrayTexture||y.isData3DTexture,le=P.isDataArrayTexture||P.isData3DTexture;if(y.isRenderTargetTexture||y.isDepthTexture){let Ie=Lt.get(y),an=Lt.get(P),Mn=Lt.get(Ie.__renderTarget),fn=Lt.get(an.__renderTarget);Rt.bindFramebuffer(O.READ_FRAMEBUFFER,Mn.__webglFramebuffer),Rt.bindFramebuffer(O.DRAW_FRAMEBUFFER,fn.__webglFramebuffer);for(let Gn=0;Gn<dt;Gn++)Ve&&O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Lt.get(y).__webglTexture,z,Jt+Gn),y.isDepthTexture?(le&&O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Lt.get(P).__webglTexture,z,xe+Gn),O.blitFramebuffer(vt,Ft,lt,rt,Pt,ne,lt,rt,O.DEPTH_BUFFER_BIT,O.NEAREST)):le?O.copyTexSubImage3D(Z,z,Pt,ne,xe+Gn,vt,Ft,lt,rt):O.copyTexSubImage2D(Z,z,Pt,ne,xe+Gn,vt,Ft,lt,rt);Rt.bindFramebuffer(O.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else le?y.isDataTexture||y.isData3DTexture?O.texSubImage3D(Z,z,Pt,ne,xe,lt,rt,dt,pe,fe,Vt.data):P.isCompressedArrayTexture?O.compressedTexSubImage3D(Z,z,Pt,ne,xe,lt,rt,dt,pe,Vt.data):O.texSubImage3D(Z,z,Pt,ne,xe,lt,rt,dt,pe,fe,Vt):y.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,z,Pt,ne,lt,rt,pe,fe,Vt.data):y.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,z,Pt,ne,Vt.width,Vt.height,pe,Vt.data):O.texSubImage2D(O.TEXTURE_2D,z,Pt,ne,lt,rt,pe,fe,Vt);O.pixelStorei(O.UNPACK_ROW_LENGTH,ht),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ct),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Ot),O.pixelStorei(O.UNPACK_SKIP_ROWS,ie),O.pixelStorei(O.UNPACK_SKIP_IMAGES,ce),z===0&&P.generateMipmaps&&O.generateMipmap(Z),Rt.unbindTexture()},this.copyTextureToTexture3D=function(y,P,F=null,G=null,z=0){return y.isTexture!==!0&&(hl("WebGLRenderer: copyTextureToTexture3D function signature has changed."),F=arguments[0]||null,G=arguments[1]||null,y=arguments[2],P=arguments[3],z=arguments[4]||0),hl('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(y,P,F,G,z)},this.initRenderTarget=function(y){Lt.get(y).__webglFramebuffer===void 0&&C.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?C.setTextureCube(y,0):y.isData3DTexture?C.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?C.setTexture2DArray(y,0):C.setTexture2D(y,0),Rt.unbindTexture()},this.resetState=function(){E=0,T=0,D=null,Rt.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Cr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Re._getDrawingBufferColorSpace(t),e.unpackColorSpace=Re._getUnpackColorSpace()}},Nh=class r{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new jt(t),this.density=e}clone(){return new r(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Uh=class extends mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ir,this.environmentIntensity=1,this.environmentRotation=new ir,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},wp=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=sp,this.updateRanges=[],this.version=0,this.uuid=us()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,s=this.stride;i<s;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=us()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=us()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},jn=new V,Oh=class r{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)jn.fromBufferAttribute(this,e),jn.applyMatrix4(t),this.setXYZ(e,jn.x,jn.y,jn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)jn.fromBufferAttribute(this,e),jn.applyNormalMatrix(t),this.setXYZ(e,jn.x,jn.y,jn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)jn.fromBufferAttribute(this,e),jn.transformDirection(t),this.setXYZ(e,jn.x,jn.y,jn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=tr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Oe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Oe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=tr(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=tr(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=tr(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=tr(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Oe(e,this.array),n=Oe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Oe(e,this.array),n=Oe(n,this.array),i=Oe(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Oe(e,this.array),n=Oe(n,this.array),i=Oe(i,this.array),s=Oe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return new ci(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new r(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ml=class extends Lr{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new jt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Wo,rl=new V,Xo=new V,Yo=new V,qo=new ge,sl=new ge,cy=new ke,rh=new V,ol=new V,sh=new V,D0=new ge,dd=new ge,L0=new ge,Fh=class extends mn{constructor(t=new ml){if(super(),this.isSprite=!0,this.type="Sprite",Wo===void 0){Wo=new Vn;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new wp(e,5);Wo.setIndex([0,1,2,0,2,3]),Wo.setAttribute("position",new Oh(n,3,0,!1)),Wo.setAttribute("uv",new Oh(n,2,3,!1))}this.geometry=Wo,this.material=t,this.center=new ge(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Xo.setFromMatrixScale(this.matrixWorld),cy.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Yo.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Xo.multiplyScalar(-Yo.z);let n=this.material.rotation,i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));let o=this.center;oh(rh.set(-.5,-.5,0),Yo,o,Xo,i,s),oh(ol.set(.5,-.5,0),Yo,o,Xo,i,s),oh(sh.set(.5,.5,0),Yo,o,Xo,i,s),D0.set(0,0),dd.set(1,0),L0.set(1,1);let a=t.ray.intersectTriangle(rh,ol,sh,!1,rl);if(a===null&&(oh(ol.set(-.5,.5,0),Yo,o,Xo,i,s),dd.set(0,1),a=t.ray.intersectTriangle(rh,sh,ol,!1,rl),a===null))return;let l=t.ray.origin.distanceTo(rl);l<t.near||l>t.far||e.push({distance:l,point:rl.clone(),uv:ls.getInterpolation(rl,rh,ol,sh,D0,dd,L0,new ge),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function oh(r,t,e,n,i,s){qo.subVectors(r,e).addScalar(.5).multiply(n),i!==void 0?(sl.x=s*qo.x-i*qo.y,sl.y=i*qo.x+s*qo.y):sl.copy(qo),r.copy(t),r.x+=sl.x,r.y+=sl.y,r.applyMatrix4(cy)}var Sp=class extends hi{constructor(t=null,e=1,n=1,i,s,o,a,l,c=bi,h=bi,u,d){super(null,o,a,l,c,h,i,s,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var kh=class extends ci{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},$o=new ke,N0=new ke,ah=[],U0=new Dr,OT=new ke,al=new Ge,ll=new ms,rr=class extends Ge{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new kh(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,OT)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Dr),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,$o),U0.copy(t.boundingBox).applyMatrix4($o),this.boundingBox.union(U0)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ms),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,$o),ll.copy(t.boundingSphere).applyMatrix4($o),this.boundingSphere.union(ll)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(al.geometry=this.geometry,al.material=this.material,al.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ll.copy(this.boundingSphere),ll.applyMatrix4(n),t.ray.intersectsSphere(ll)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,$o),N0.multiplyMatrices(n,$o),al.matrixWorld=N0,al.raycast(t,ah);for(let o=0,a=ah.length;o<a;o++){let l=ah[o];l.instanceId=s,l.object=this,e.push(l)}ah.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new kh(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Sp(new Float32Array(i*this.count),i,this.count,Hp,nr));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var oa=class extends Lr{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new jt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},O0=new ke,Tp=new wh,lh=new ms,ch=new V,gl=class extends mn{constructor(t=new Vn,e=new oa){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),lh.copy(n.boundingSphere),lh.applyMatrix4(i),lh.radius+=s,t.ray.intersectsSphere(lh)===!1)return;O0.copy(i).invert(),Tp.copy(t.ray).applyMatrix4(O0);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=d,_=f;g<_;g++){let m=c.getX(g);ch.fromBufferAttribute(u,m),F0(ch,m,l,i,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,_=f;g<_;g++)ch.fromBufferAttribute(u,g),F0(ch,g,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function F0(r,t,e,n,i,s,o){let a=Tp.distanceSqToPoint(r);if(a<e){let l=new V;Tp.closestPointToPoint(r,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Bh=class extends hi{constructor(t,e,n,i,s,o,a,l,c){super(t,e,n,i,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ep=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),i=0,s=n.length,o;e?o=e:o=t*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(s-1);let h=n[i],d=n[i+1]-h,f=(o-h)/d;return(i+f)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);let o=this.getPoint(i),a=this.getPoint(s),l=e||(o.isVector2?new ge:new V);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new V,i=[],s=[],o=[],a=new V,l=new ke;for(let f=0;f<=t;f++){let g=f/t;i[f]=this.getTangentAt(g,new V)}s[0]=new V,o[0]=new V;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),o[0].crossVectors(i[0],s[0]);for(let f=1;f<=t;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(kn(i[f-1].dot(i[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(i[f],s[f])}if(e===!0){let f=Math.acos(kn(s[0].dot(s[t]),-1,1));f/=t,i[0].dot(a.crossVectors(s[0],s[t]))>0&&(f=-f);for(let g=1;g<=t;g++)s[g].applyMatrix4(l.makeRotationAxis(i[g],f*g)),o[g].crossVectors(i[g],s[g])}return{tangents:i,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}};function qp(){let r=0,t=0,e=0,n=0;function i(s,o,a,l){r=s,t=a,e=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){i(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,h,u){let d=(o-s)/c-(a-s)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,i(o,a,d,f)},calc:function(s){let o=s*s,a=o*s;return r+t*s+e*o+n*a}}}var hh=new V,pd=new qp,md=new qp,gd=new qp,_l=class extends Ep{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new V){let n=e,i=this.points,s=i.length,o=(s-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%s]:(hh.subVectors(i[0],i[1]).add(i[0]),c=hh);let u=i[a%s],d=i[(a+1)%s];if(this.closed||a+2<s?h=i[(a+2)%s]:(hh.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=hh),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),pd.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,_,m),md.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,_,m),gd.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(pd.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),md.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),gd.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(pd.calc(l),md.calc(l),gd.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new V().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};var zh=class r extends Vn{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let s=[],o=[],a=[],l=[],c=new V,h=new ge;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*i;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Qe(o,3)),this.setAttribute("normal",new Qe(a,3)),this.setAttribute("uv",new Qe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.segments,t.thetaStart,t.thetaLength)}},js=class r extends Vn{constructor(t=1,e=1,n=1,i=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),s=Math.floor(s);let h=[],u=[],d=[],f=[],g=0,_=[],m=n/2,p=0;w(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Qe(u,3)),this.setAttribute("normal",new Qe(d,3)),this.setAttribute("uv",new Qe(f,2));function w(){let v=new V,R=new V,E=0,T=(e-t)/n;for(let D=0;D<=s;D++){let M=[],x=D/s,I=x*(e-t)+t;for(let U=0;U<=i;U++){let W=U/i,X=W*l+a,J=Math.sin(X),H=Math.cos(X);R.x=I*J,R.y=-x*n+m,R.z=I*H,u.push(R.x,R.y,R.z),v.set(J,T,H).normalize(),d.push(v.x,v.y,v.z),f.push(W,1-x),M.push(g++)}_.push(M)}for(let D=0;D<i;D++)for(let M=0;M<s;M++){let x=_[M][D],I=_[M+1][D],U=_[M+1][D+1],W=_[M][D+1];(t>0||M!==0)&&(h.push(x,I,W),E+=3),(e>0||M!==s-1)&&(h.push(I,U,W),E+=3)}c.addGroup(p,E,0),p+=E}function b(v){let R=g,E=new ge,T=new V,D=0,M=v===!0?t:e,x=v===!0?1:-1;for(let U=1;U<=i;U++)u.push(0,m*x,0),d.push(0,x,0),f.push(.5,.5),g++;let I=g;for(let U=0;U<=i;U++){let X=U/i*l+a,J=Math.cos(X),H=Math.sin(X);T.x=M*H,T.y=m*x,T.z=M*J,u.push(T.x,T.y,T.z),d.push(0,x,0),E.x=J*.5+.5,E.y=H*.5*x+.5,f.push(E.x,E.y),g++}for(let U=0;U<i;U++){let W=R+U,X=I+U;v===!0?h.push(X,X+1,W):h.push(X+1,X,W),D+=3}c.addGroup(p,D,v===!0?1:2),p+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Qs=class r extends js{constructor(t=1,e=1,n=32,i=1,s=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,s,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(t){return new r(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var gs=class r extends Vn{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new V,d=new V,f=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){let w=[],b=p/n,v=0;p===0&&o===0?v=.5/e:p===n&&l===Math.PI&&(v=-.5/e);for(let R=0;R<=e;R++){let E=R/e;u.x=-t*Math.cos(i+E*s)*Math.sin(o+b*a),u.y=t*Math.cos(o+b*a),u.z=t*Math.sin(i+E*s)*Math.sin(o+b*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(E+v,1-b),w.push(c++)}h.push(w)}for(let p=0;p<n;p++)for(let w=0;w<e;w++){let b=h[p][w+1],v=h[p][w],R=h[p+1][w],E=h[p+1][w+1];(p!==0||o>0)&&f.push(b,v,E),(p!==n-1||l<Math.PI)&&f.push(v,R,E)}this.setIndex(f),this.setAttribute("position",new Qe(g,3)),this.setAttribute("normal",new Qe(_,3)),this.setAttribute("uv",new Qe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var bn=class extends Lr{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new jt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Q0,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ir,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function uh(r,t,e){return!r||!e&&r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function FT(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}var aa=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=e[--n-1],t>=s)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let o=0;o!==i;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ap=class extends aa{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:F_,endingEnd:F_}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,o=t+1,a=i[s],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case k_:s=t,a=2*e-n;break;case B_:s=i.length-2,a=e+i[s]-i[s+1];break;default:s=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case k_:o=t,l=2*n-e;break;case B_:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-e)/(i-e),_=g*g,m=_*g,p=-d*m+2*d*_-d*g,w=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*g+1,b=(-1-f)*m+(1.5+f)*_+.5*g,v=f*m-f*_;for(let R=0;R!==a;++R)s[R]=p*o[h+R]+w*o[c+R]+b*o[l+R]+v*o[u+R];return s}},Cp=class extends aa{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(i-e),u=1-h;for(let d=0;d!==a;++d)s[d]=o[c+d]*u+o[l+d]*h;return s}},Rp=class extends aa{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Gi=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=uh(e,this.TimeBufferType),this.values=uh(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:uh(t.times,Array),values:uh(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Rp(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Cp(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ap(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case yh:e=this.InterpolantFactoryMethodDiscrete;break;case rp:e=this.InterpolantFactoryMethodLinear;break;case kf:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return yh;case this.InterpolantFactoryMethodLinear:return rp;case this.InterpolantFactoryMethodSmooth:return kf}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,s=0,o=i-1;for(;s!==i&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&FT(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===kf,s=t.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(i)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let _=e[u+g];if(_!==e[d+g]||_!==e[f+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(s>0){t[o]=t[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};Gi.prototype.TimeBufferType=Float32Array;Gi.prototype.ValueBufferType=Float32Array;Gi.prototype.DefaultInterpolation=rp;var to=class extends Gi{constructor(t,e,n){super(t,e,n)}};to.prototype.ValueTypeName="bool";to.prototype.ValueBufferType=Array;to.prototype.DefaultInterpolation=yh;to.prototype.InterpolantFactoryMethodLinear=void 0;to.prototype.InterpolantFactoryMethodSmooth=void 0;var Pp=class extends Gi{};Pp.prototype.ValueTypeName="color";var Ip=class extends Gi{};Ip.prototype.ValueTypeName="number";var Dp=class extends aa{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let h=c+a;c!==h;c+=4)ps.slerpFlat(s,0,o,c-a,o,c,l);return s}},Vh=class extends Gi{InterpolantFactoryMethodLinear(t){return new Dp(this.times,this.values,this.getValueSize(),t)}};Vh.prototype.ValueTypeName="quaternion";Vh.prototype.InterpolantFactoryMethodSmooth=void 0;var eo=class extends Gi{constructor(t,e,n){super(t,e,n)}};eo.prototype.ValueTypeName="string";eo.prototype.ValueBufferType=Array;eo.prototype.DefaultInterpolation=yh;eo.prototype.InterpolantFactoryMethodLinear=void 0;eo.prototype.InterpolantFactoryMethodSmooth=void 0;var Lp=class extends Gi{};Lp.prototype.ValueTypeName="vector";var Np=class{constructor(t,e,n){let i=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,s===!1&&i.onStart!==void 0&&i.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},kT=new Np,Up=class{constructor(t){this.manager=t!==void 0?t:kT,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Up.DEFAULT_MATERIAL_NAME="__DEFAULT";var yl=class extends mn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new jt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Hh=class extends yl{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new jt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},_d=new ke,k0=new V,B0=new V,Gh=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ge(512,512),this.map=null,this.mapPass=null,this.matrix=new ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new pl,this._frameExtents=new ge(1,1),this._viewportCount=1,this._viewports=[new Fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;k0.setFromMatrixPosition(t.matrixWorld),e.position.copy(k0),B0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(B0),e.updateMatrixWorld(),_d.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(_d),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(_d)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var z0=new ke,cl=new V,yd=new V,Op=class extends Gh{constructor(){super(new Bn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ge(4,2),this._viewportCount=6,this._viewports=[new Fe(2,1,1,1),new Fe(0,1,1,1),new Fe(3,1,1,1),new Fe(1,1,1,1),new Fe(3,0,1,1),new Fe(1,0,1,1)],this._cubeDirections=[new V(1,0,0),new V(-1,0,0),new V(0,0,1),new V(0,0,-1),new V(0,1,0),new V(0,-1,0)],this._cubeUps=[new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,0,1),new V(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,i=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),cl.setFromMatrixPosition(t.matrixWorld),n.position.copy(cl),yd.copy(n.position),yd.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(yd),n.updateMatrixWorld(),i.makeTranslation(-cl.x,-cl.y,-cl.z),z0.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(z0)}},Wh=class extends yl{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Op}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Fp=class extends Gh{constructor(){super(new Ph(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},xl=class extends yl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.target=new mn,this.shadow=new Fp}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var $p="\\[\\]\\.:\\/",BT=new RegExp("["+$p+"]","g"),Zp="[^"+$p+"]",zT="[^"+$p.replace("\\.","")+"]",VT=/((?:WC+[\/:])*)/.source.replace("WC",Zp),HT=/(WCOD+)?/.source.replace("WCOD",zT),GT=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Zp),WT=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Zp),XT=new RegExp("^"+VT+HT+GT+WT+"$"),YT=["material","materials","bones","map"],kp=class{constructor(t,e,n){let i=n||qe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},qe=class r{constructor(t,e,n){this.path=e,this.parsedPath=n||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,n):new r(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(BT,"")}static parseTrackName(t){let e=XT.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);YT.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[i];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};qe.Composite=kp;qe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};qe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};qe.prototype.GetterByBindingType=[qe.prototype._getValue_direct,qe.prototype._getValue_array,qe.prototype._getValue_arrayElement,qe.prototype._getValue_toArray];qe.prototype.SetterByBindingTypeAndVersioning=[[qe.prototype._setValue_direct,qe.prototype._setValue_direct_setNeedsUpdate,qe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[qe.prototype._setValue_array,qe.prototype._setValue_array_setNeedsUpdate,qe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[qe.prototype._setValue_arrayElement,qe.prototype._setValue_arrayElement_setNeedsUpdate,qe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[qe.prototype._setValue_fromArray,qe.prototype._setValue_fromArray_setNeedsUpdate,qe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var bE=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var no=84,sr=(r,t=0,e=1)=>Math.min(e,Math.max(t,r)),Se=(r,t,e)=>r+(t-r)*e,tn=(r,t,e)=>{let n=sr((e-r)/(t-r));return n*n*(3-2*n)},$e=(r,t)=>{let e=Math.sin(r*127.1+t*311.7)*43758.5453;return e-Math.floor(e)};function $h(r,t){let e=Math.floor(r),n=Math.floor(t),i=r-e,s=t-n,o=i*i*(3-2*i),a=s*s*(3-2*s);return Se(Se($e(e,n),$e(e+1,n),o),Se($e(e,n+1),$e(e+1,n+1),o),a)}var hy=(r,t)=>{let e=0,n=.55,i=1;for(let s=0;s<4;s++)e+=n*(1-Math.abs($h(r*i+s*17,t*i-s*9)*2-1)),n*=.48,i*=2.05;return e},qT=[[-25,-15,8,9],[-15,-29,9.5,10],[5,-33,7,10],[24,-22,9,10],[33,-4,6,9],[-34,2,6,9]];function $T(r,t){let e=Math.hypot(r,t),n=sr(1-e/15),i=12.5*Math.pow(n,1.42)+(hy(r*.2+4,t*.2)-.55)*3.9*tn(0,.22,n)*(1-tn(.8,1,n));for(let[s,o,a,l]of qT){let c=Math.hypot(r-s,t-o),h=sr(1-c/l);i+=a*Math.pow(h,1.35)+(hy(r*.24,t*.24)-.5)*3*tn(0,.4,h)}return i+($h(r*.32,t*.32)-.5)*.9}var uy=[{top:"#090b14",hor:"#27283c",sun:"#8d9cd6",si:.9,hi:.5,disc:0,stars:1,sy:-6,fog:.0125},{top:"#0d0f1b",hor:"#332f45",sun:"#93a0d6",si:.95,hi:.55,disc:0,stars:1,sy:-5,fog:.016},{top:"#1b2340",hor:"#85606c",sun:"#a7a6d2",si:1.1,hi:.75,disc:.15,stars:.55,sy:-2,fog:.017},{top:"#3b2040",hor:"#d2573f",sun:"#ff9468",si:1.6,hi:.85,disc:.7,stars:.12,sy:1.5,fog:.015},{top:"#7385aa",hor:"#ffc765",sun:"#ffd590",si:2.4,hi:1.15,disc:1,stars:0,sy:9,fog:.01},{top:"#5f9ac6",hor:"#f4e8cb",sun:"#fff2d6",si:2.9,hi:1.5,disc:.5,stars:0,sy:20,fog:.011},{top:"#4f76a3",hor:"#ffd093",sun:"#ffdca6",si:2.7,hi:1.35,disc:1,stars:0,sy:3,fog:.012}].map(r=>({...r,top:new jt(r.top),hor:new jt(r.hor),sun:new jt(r.sun)})),fy=[0,.03,.27,.5,.68,1,1],ZT=[[8.5,10.9],[8.6,13.5],[6.2,16.5],[6.8,19.5],[3.4,22.5],[3.8,25.5],[2.6,29.2]];function dy(r,t){let e=matchMedia("(max-width:800px)").matches,n=new Lh({canvas:r,antialias:!e||devicePixelRatio<2,powerPreference:"high-performance"});n.outputColorSpace=li;let i=new Uh,s=new Bn(42,1,.1,220);i.fog=new Nh("#27283c",.013);let o=e?150:190,a=no/o,l=new Float32Array((o+1)*(o+1));for(let Z=0;Z<=o;Z++)for(let ht=0;ht<=o;ht++)l[Z*(o+1)+ht]=$T(-no/2+ht*a,-no/2+Z*a);let c=(Z,ht)=>l[sr(ht,0,o)*(o+1)+sr(Z,0,o)],h=(Z,ht)=>{let ct=(Z+no/2)/a,Ot=(ht+no/2)/a,ie=Math.floor(ct),ce=Math.floor(Ot),Ve=ct-ie,le=Ot-ce;return Se(Se(c(ie,ce),c(ie+1,ce),Ve),Se(c(ie,ce+1),c(ie+1,ce+1),Ve),le)},u=[],d=[],f=new jt("#5c7446"),g=new jt("#83756c"),_=new jt("#574d4c"),m=new jt("#f5f1ea"),p=new jt("#c9932f"),w=new jt,b=new V,v=new V,R=new V,E=new V,T=new V,D=(...Z)=>{b.set(...Z[0]),v.set(...Z[1]),R.set(...Z[2]),E.subVectors(v,b).cross(T.subVectors(R,b)).normalize();let ht=(b.y+v.y+R.y)/3,ct=$e(b.x*3.1,b.z*2.7);if(w.copy(f).lerp(g,tn(1.1,3,ht+(1-E.y)*3+ct*.5)).lerp(_,tn(.25,.6,1-E.y)*.75),w.lerp(m,tn(5.6,7.6,ht+ct*1.1)*tn(.3,.62,E.y)),b.z>13&&Math.hypot(b.x,b.z)>15){let Ot=$e(Math.floor((b.x+60+b.z*.25)/5),Math.floor(b.z/4));w.lerp(p,Ot>.32?.8:.12)}w.multiplyScalar(.9+ct*.2);for(let Ot of[b,v,R])u.push(Ot.x,Ot.y,Ot.z),d.push(w.r,w.g,w.b)};for(let Z=0;Z<o;Z++)for(let ht=0;ht<o;ht++){let ct=-no/2+ht*a,Ot=-no/2+Z*a,ie=ct+a,ce=Ot+a,Ve=[ct,c(ht,Z),Ot],le=[ie,c(ht+1,Z),Ot],Ie=[ct,c(ht,Z+1),ce],an=[ie,c(ht+1,Z+1),ce];D(Ve,Ie,le),D(le,Ie,an)}let M=new Vn;M.setAttribute("position",new Qe(u,3)),M.setAttribute("color",new Qe(d,3)),M.computeVertexNormals(),i.add(new Ge(M,new bn({vertexColors:!0,flatShading:!0,roughness:.95})));let x=[],I=Z=>Z*Math.PI/180,U=[[13.6,106],[12.2,90],[10.8,76],[9.4,92],[8.2,112],[7,98],[5.7,72],[4.5,78],[3.4,108],[2.2,100],[1,80],[.15,80],[1.4,42],[3.6,30],[6,44],[8.4,34],[10.8,48],[13.8,52]];for(let[Z,ht]of U)x.push(new V(Math.cos(I(ht))*Z,0,Math.sin(I(ht))*Z));let W=new _l(x,!1,"catmullrom",.5),X=11/17,J=Z=>Z<.68?Z/.68*X:X+(Z-.68)/.32*(1-X),H=(Z,ht)=>(W.getPoint(sr(J(Z)),ht),ht.y=h(ht.x,ht.z)+.16,ht),K=230,$=new rr(new gs(.052,8,6),new Nr({fog:!1}),K),tt=new mn,L=new V;for(let Z=0;Z<K;Z++)H(Z/(K-1),L),tt.position.copy(L),tt.updateMatrix(),$.setMatrixAt(Z,tt.matrix),$.setColorAt(Z,w.set("#8b7a5a"));i.add($);let bt=e?260:460,kt=new rr(new Qs(.19,.74,6),new bn({color:"#34492f",flatShading:!0,roughness:1}),bt),Kt=[];for(let Z=0;Z<90;Z++)Kt.push(H(Z/89,new V));for(let Z=0,ht=0;Z<bt&&ht<9e3;ht++){let ct=$e(ht,1)*6.283,Ot=8.5+$e(ht,2)*15,ie=Math.cos(ct)*Ot,ce=Math.sin(ct)*Ot,Ve=h(ie,ce);if(Ve>2.7||ce>11.5&&Math.abs(ie-5)<11||$h(ie*.35,ce*.35)<.38||Kt.some(Ie=>Math.hypot(Ie.x-ie,Ie.z-ce)<1))continue;let le=.7+$e(ht,3)*.9;tt.position.set(ie,Ve+.3*le,ce),tt.scale.setScalar(le),tt.rotation.y=ct,tt.updateMatrix(),kt.setMatrixAt(Z++,tt.matrix)}i.add(kt);let j=document.createElement("canvas");j.width=j.height=128;let at=j.getContext("2d"),ut=at.createRadialGradient(64,64,0,64,64,64);ut.addColorStop(0,"rgba(255,255,255,1)"),ut.addColorStop(.16,"rgba(255,255,255,.62)"),ut.addColorStop(.45,"rgba(255,255,255,.14)"),ut.addColorStop(1,"rgba(255,255,255,0)"),at.fillStyle=ut,at.fillRect(0,0,128,128);let st=new Bh(j),Et=(Z,ht)=>{let ct=new Fh(new ml({map:st,color:Z,blending:_h,depthWrite:!1,transparent:!0,fog:!1}));return ct.scale.setScalar(ht),i.add(ct),ct},Dt=[.03,.27,.5].map(Z=>{let ht=H(Z,new V),ct=new Ge(new Qs(.36,.56,4),new bn({color:"#e0a94a",emissive:"#e8922a",emissiveIntensity:.8,flatShading:!0})),Ot=new V(ht.x+.62,0,ht.z-.05);Ot.y=h(Ot.x,Ot.z),ct.position.set(Ot.x,Ot.y+.22,Ot.z),ct.rotation.y=.5,i.add(ct);let ie=Et("#ffae4a",2);return ie.position.set(Ot.x,Ot.y+.3,Ot.z+.1),{m:ct,w:ie}}),Zt=H(.68,new V),Yt=new bn({color:"#4a2f1c",roughness:1}),Ut=new Hi,Bt=new Ge(new An(.075,1.15,.075),Yt),O=new Ge(new An(.6,.075,.075),Yt);Bt.position.y=.5,O.position.y=.74,Ut.add(Bt,O),Ut.position.set(Zt.x-.02,Zt.y-.1,Zt.z-.25),i.add(Ut);let se=H(1,new V),qt=new Hi,q=new Ge(new An(.95,.6,.75),new bn({color:"#fff4df",flatShading:!0})),Rt=new Ge(new js(.001,.82,.5,4),new bn({color:"#8e0019",flatShading:!0})),ee=new Ge(new An(.2,.36,.03),new bn({color:"#f6b64a",emissive:"#f6a12a",emissiveIntensity:1}));q.position.y=.3,Rt.position.y=.84,Rt.rotation.y=Math.PI/4,ee.position.set(0,.18,.39),qt.add(q,Rt,ee);let Lt=se.x+1.15,C=se.z-.1;qt.position.set(Lt,h(Lt,C)-.06,C),qt.rotation.y=.5,i.add(qt);let S=Et("#ffb347",1.8);S.position.set(Lt,qt.position.y+.3,C+.5);let k=new Hi;i.add(k);let nt=new Ge(new zh(150,48),new bn({color:"#8f8b45",roughness:1}));nt.rotation.x=-Math.PI/2,nt.position.y=-.12,i.add(nt);let ot=new _l(ZT.map(([Z,ht])=>new V(Z,0,ht)),!1,"catmullrom",.5),et=(Z,ht)=>(ot.getPoint(sr(Z),ht),ht.y=h(ht.x,ht.z)+.16,ht),wt=[];for(let Z=0;Z<70;Z++)wt.push(et(Z/69,new V));let yt=new rr(new gs(.07,8,6),new Nr({color:"#fff6dc",fog:!1}),70);wt.forEach((Z,ht)=>{tt.position.copy(Z),tt.scale.setScalar(1),tt.rotation.set(0,0,0),tt.updateMatrix(),yt.setMatrixAt(ht,tt.matrix)}),k.add(yt);let Tt=e?2400:4600,re=new rr(new Qs(.045,.7,4),new bn({color:"#ffffff",flatShading:!0,roughness:1}),Tt);for(let Z=0,ht=0;Z<Tt&&ht<6e4;ht++){let ct=-9+$e(ht,21)*27,Ot=12.5+$e(ht,22)*13.5;if(wt.some(ce=>Math.abs(ce.x-ct)<.6&&Math.abs(ce.z-Ot)<.6)||Math.hypot(ct-Lt,Ot-C)<2||Math.hypot(ct,Ot)<15.4||$h(ct*.5,Ot*.5)<.3)continue;let ie=h(ct,Ot);tt.position.set(ct,ie+.3,Ot),tt.scale.setScalar(.75+$e(ht,23)*.6),tt.rotation.set(($e(ht,24)-.5)*.35,ht,($e(ht,25)-.5)*.35),tt.updateMatrix(),re.setMatrixAt(Z,tt.matrix),re.setColorAt(Z++,w.set("#e2ad45").lerp(_,$e(ht,26)*.3))}k.add(re);let pt=[];for(let Z=0;pt.length<24&&Z<4e3;Z++){let ht=$e(Z,31)*6.283,ct=Math.sqrt($e(Z,32)),Ot=3+Math.cos(ht)*ct*13,ie=31.5+Math.sin(ht)*ct*5.2;Math.hypot(Ot-2.6,ie-31.4)<2.6||pt.some(ce=>Math.hypot(ce.x-Ot,ce.z-ie)<1.9)||wt.some(ce=>Math.hypot(ce.x-Ot,ce.z-ie)<1)||pt.push(new V(Ot,h(Ot,ie)-.05,ie))}let _t=new rr(new An(1,.66,.8),new bn({color:"#fff3dd",flatShading:!0}),24),$t=new rr(new js(.001,.88,.55,4),new bn({color:"#ffffff",flatShading:!0}),24),Xt=new rr(new An(.24,.26,.84),new bn({color:"#6b5335",emissive:"#ffb13d",emissiveIntensity:0}),24);pt.forEach((Z,ht)=>{let ct=1+$e(ht,33)*.5,Ot=($e(ht,34)-.5)*.9,ie=(ce,Ve,le)=>{tt.position.set(Z.x,Z.y+Ve*ct,Z.z),tt.scale.setScalar(ct),tt.rotation.set(0,le,0),tt.updateMatrix(),ce.setMatrixAt(ht,tt.matrix)};ie(_t,.33,Ot),ie($t,.93,Ot+Math.PI/4),ie(Xt,.3,Ot),$t.setColorAt(ht,w.set(ht%3?"#8e0019":"#4a3826"))}),k.add(_t,$t,Xt);let Ct=new Hi,oe=new bn({color:"#fffaf0",flatShading:!0}),Qt=new bn({color:"#4a3826",flatShading:!0}),he=(Z,ht,ct,Ot,ie,ce=0)=>{let Ve=new Ge(Z,ht);return Ve.position.set(ct,Ot,ie),Ve.rotation.y=ce,Ct.add(Ve),Ve};he(new An(1.5,1.2,2.4),oe,0,.6,.5);let N=he(new js(.95,.95,2.5,3),Qt,0,1.45,.5);N.rotation.set(Math.PI/2,Math.PI,0),N.scale.set(1,1,.8),he(new An(.72,2.1,.72),oe,0,1.05,-.9),he(new Qs(.6,1.5,4),Qt,0,2.85,-.9,Math.PI/4),he(new An(.07,.7,.07),Qt,0,3.85,-.9),he(new An(.4,.07,.07),Qt,0,3.95,-.9);let mt=he(new An(.34,.62,.04),new bn({color:"#8a5a1c",emissive:"#ffb13d",emissiveIntensity:.8}),0,.32,-1.28);Ct.position.set(2.6,h(2.6,31.4)-.05,31.4),Ct.scale.setScalar(1.25),k.add(Ct);let Q=pt.map(()=>Et("#ffcf7a",.9)),it=pt.map(Z=>{let ht=Et("#ffb347",2.2);return ht.position.set(Z.x,Z.y+.5,Z.z-.6),ht}),Mt=Et("#ffc978",4);Mt.position.set(2.6,Ct.position.y+1,29.6);let xt=new V,Gt=new V,Me=new Wh("#ffb85c",12,7,1.7),Pe=Et("#ffc978",1.5),St=new Ge(new gs(.07,12,10),new Nr({color:"#fff3d4",fog:!1}));i.add(Me,St);let It=Et("#ff5b46",1.5),ae=new Ge(new gs(.06,12,10),new Nr({color:"#ffd0c4",fog:!1}));i.add(ae);let At=H(.655,new V),te=new jt("#ff5b46"),zt=new jt("#ffc978"),Wt={top:{value:new jt},hor:{value:new jt},sun:{value:new jt},dir:{value:new V},disc:{value:0}},Be=new Ge(new gs(160,32,20),new Ri({side:zn,depthWrite:!1,fog:!1,uniforms:Wt,vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform vec3 top,hor,sun,dir;uniform float disc;varying vec3 d;void main(){vec3 n=normalize(d);float h=smoothstep(-.02,.55,n.y);vec3 c=mix(hor,top,h);float s=max(dot(n,normalize(dir)),0.);c+=sun*disc*(pow(s,7.)*.22+pow(s,60.)*.45+smoothstep(.9975,.9986,s)*.9);gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`}));i.add(Be);let ue=[];for(let Z=0;Z<900;Z++){let ht=$e(Z,7)*6.283,ct=.04+$e(Z,8)*.96,Ot=Math.sqrt(1-ct*ct*.98);ue.push(Math.cos(ht)*Ot*140,ct*140,Math.sin(ht)*Ot*140)}let Ce=new Vn;Ce.setAttribute("position",new Qe(ue,3));let ze=new gl(Ce,new oa({color:"#fff6e3",size:e?2.6:2,sizeAttenuation:!1,transparent:!0,fog:!1,depthWrite:!1}));i.add(ze);let Te=420,Ee=new Float32Array(Te*3);for(let Z=0;Z<Te*3;Z++)Ee[Z]=$e(Z,5)*14;let we=new Vn;we.setAttribute("position",new Qe(Ee,3));let A=new gl(we,new oa({color:"#ffffff",size:.055,map:st,transparent:!0,depthWrite:!1}));i.add(A);let B=new Hh("#ffffff","#54483c",.5),Y=new xl("#ffffff",1),y=new xl("#aeb4e0",.3);y.position.set(-8,7,14),i.add(B,Y,y);let P=1,F=1,G=!0;function z(){P=r.clientWidth||1,F=r.clientHeight||1,G=P/F<.95,n.setPixelRatio(Math.min(devicePixelRatio,e?1.75:2)),n.setSize(P,F,!1),s.aspect=P/F,s.fov=G?54:42,s.setViewOffset(P,F,G?0:-P*.2,G?F*.17:0,P,F),s.updateProjectionMatrix()}let lt=new V,rt=new V,dt=new V,vt=new V,Ft=new V,Jt=new V,Pt=new jt,ne=new jt("#ffd27a"),xe=new jt("#8d7c63"),Vt=new jt("#fffaf0"),pe=(Z,ht,ct,Ot)=>{H(Z,lt);let ie=Math.hypot(lt.x,lt.z)||1,ce=sr(ie/2.5),Ve=Se(.12,lt.x/ie,ce),le=Se(1,lt.z/ie,ce),Ie=tn(4.2,5,ht),an=1-Math.min(1,Math.abs(ht-4)),Mn=Se(6.2,8.5,Ie)+an*1.2+(G?1:0),fn=Se(2.1,1.7,Ie)-an*.9;ct.set(lt.x+Ve*Mn,lt.y+fn,lt.z+le*Mn),ct.y=Math.max(ct.y,h(ct.x,ct.z)+1.1),Ot.set(lt.x*.86,lt.y+Se(.9,1.7,Ie),lt.z*.86)};function fe(Z,ht){let ct=sr(Z)*6,Ot=Math.min(5,Math.floor(ct)),ie=ct-Ot,ce=tn(.12,.88,ie),Ve=Se(fy[Ot],fy[Ot+1],ce),le=uy[Ot],Ie=uy[Ot+1],an=tn(.1,.9,ie);Wt.top.value.copy(le.top).lerp(Ie.top,an),Wt.hor.value.copy(le.hor).lerp(Ie.hor,an),Wt.sun.value.copy(le.sun).lerp(Ie.sun,an),Wt.disc.value=Se(le.disc,Ie.disc,an);let Mn=Se(le.sy,Ie.sy,an),fn=tn(4.1,5,ct),Gn=tn(2,3.2,ct),Ii=tn(5.12,5.9,ct);Wt.dir.value.set(Se(Se(9,30,fn),20,Ii),Mn+3+Math.sin(Ii*Math.PI)*30,Se(-46,46,Ii)),i.fog.color.copy(Wt.hor.value).lerp(Wt.top.value,.22),i.fog.density=Se(le.fog,Ie.fog,an),B.intensity=Se(le.hi,Ie.hi,an),B.color.copy(Wt.hor.value).lerp(Vt,.45),Y.color.copy(Wt.sun.value),Y.intensity=Se(le.si,Ie.si,an),Y.position.set(Se(Se(-10,12,Gn),12,fn),Se(10,8,Gn)+fn*8,Se(Se(8,-4,Gn),14,fn)),y.intensity=Se(.25,.75,Gn),ze.material.opacity=Se(le.stars,Ie.stars,an),pe(Ve,ct,rt,dt);let pa=1-tn(0,.85,ct),Ey=t?0:Math.sin(ht*.12)*1.6;if(pa>0&&(vt.set(Ey,G?5:4.6,G?31:29),Ft.set(0,G?5.2:4.8,0),rt.lerp(vt,pa),dt.lerp(Ft,pa),rt.y=Math.max(rt.y,h(rt.x,rt.z)+1.1)),k.visible=nt.visible=ct>4.55,Ii>0){Gt.subVectors(dt,rt);let Ze=Math.atan2(Gt.x,Gt.z),ei=Math.atan2(Gt.y,Math.hypot(Gt.x,Gt.z));vt.set(G?10.4:12.4,5.6,G?7.4:8.2),Ft.set(G?3:2.4,1.2,30),Gt.subVectors(Ft,vt);let Di=Math.atan2(Gt.x,Gt.z),Fr=Math.atan2(Gt.y,Math.hypot(Gt.x,Gt.z));for(;Di-Ze>Math.PI;)Di-=6.28318;for(;Ze-Di>Math.PI;)Di+=6.28318;let kr=Se(Ze,Di,Ii),jh=Se(ei,Fr,Ii);rt.lerp(vt,Ii),rt.y+=Math.sin(Ii*Math.PI)*2.4,rt.y=Math.max(rt.y,h(rt.x,rt.z)+1.3),dt.set(rt.x+Math.sin(kr)*Math.cos(jh)*10,rt.y+Math.sin(jh)*10,rt.z+Math.cos(kr)*Math.cos(jh)*10)}s.position.copy(rt),t||(s.position.x+=Math.sin(ht*.4)*.06,s.position.y+=Math.sin(ht*.55)*.04),s.lookAt(dt);let Qp=t?1:1+Math.sin(ht*9)*.05+Math.sin(ht*23)*.035,Cl=tn(5.35,6,ct)*.34;Cl>0?et(Cl,L):H(Ve,L),St.position.copy(L).y+=.1,Pe.position.copy(St.position),Pe.scale.setScalar((1.5+pa*.9)*Qp),Pe.material.opacity=Se(1,.55,fn),Me.position.set(L.x,L.y+.55,L.z+.25),Me.intensity=Se(7.5,3,Gn)*Qp;let Rl=tn(3.55,3.95,ct);Cl>0?et(Cl,Jt):H(Math.max(.655,Ve-.012),Jt),Jt.x+=.34,Jt.y=h(Jt.x,Jt.z)+.16,vt.copy(At).lerp(Jt,Rl),ae.position.copy(vt).y+=.1,It.position.copy(ae.position),Pt.copy(te).lerp(zt,Rl),It.material.color.copy(Pt);let Ay=t?.8:.55+.45*Math.pow(.5+.5*Math.sin(ht*2.1),2);It.material.opacity=Se(Ay,Se(1,.55,fn),Rl),It.scale.setScalar(Se(1.1+pa*1.9,1.35,Rl));let tm=Ve*(K-1)+2;for(let Ze=0;Ze<K;Ze++)w.copy(xe).lerp(Vt,Gn*.5).lerp(Ze<=tm?fn>.5?Vt:ne:w,Ze<=tm?1:0),$.setColorAt(Ze,w);if($.instanceColor.needsUpdate=!0,Dt.forEach((Ze,ei)=>{Ze.w.material.opacity=(1-tn(3,4.2,ct))*(t?.8:.72+Math.sin(ht*3+ei*2)*.1),Ze.m.material.emissiveIntensity=Se(.85,.1,tn(2.8,4.2,ct))}),S.material.opacity=.5+.3*(1-fn),ct>5){let Ze=tn(5.45,6,ct);pt.forEach((ei,Di)=>{let Fr=sr(Ze*1.9-.15-$e(Di,41)*.75),kr=Fr*Fr*(3-2*Fr);et(.34*(1-kr)+kr,xt),xt.lerp(ei,kr*kr),xt.y=Math.max(xt.y,h(xt.x,xt.z))+.35+Math.sin(kr*Math.PI)*.9,Q[Di].position.copy(xt),Q[Di].material.opacity=Fr>0&&Fr<1?1:0,it[Di].material.opacity=tn(.9,1,Fr)*(t?.8:.72+Math.sin(ht*2+Di)*.1)}),Xt.material.emissiveIntensity=Se(.1,1.5,tn(.5,1,Ze)),Mt.material.opacity=.25+Ze*.5}else Q.forEach(Ze=>Ze.material.opacity=0),it.forEach(Ze=>Ze.material.opacity=0),Mt.material.opacity=0;if(A.visible=!t&&ct>1.3&&ct<4.6,A.visible){A.material.opacity=Math.min(tn(1.3,2,ct),1-tn(4,4.6,ct))*.8;let Ze=we.attributes.position;for(let ei=0;ei<Te;ei++)Ze.setXYZ(ei,(Ee[ei*3]+ht*.7+Math.sin(ht+ei)*.15)%14,14-(Ee[ei*3+1]+ht*(.5+$e(ei,9)*.4))%14,Ee[ei*3+2]);Ze.needsUpdate=!0,A.position.set(s.position.x-7,s.position.y-7,s.position.z-13)}Be.position.copy(s.position),ze.position.copy(s.position),n.render(i,s)}return z(),{draw:fe,resize:z}}var JT=[.3,.36,.62,.85,.42,.14,.1],KT=[.5,.52,.56,.62,.8,.66,.78];function py(r){let t=r.createGain(),e=r.createGain();t.gain.value=0,e.connect(t).connect(r.destination);let n=r.sampleRate*4,i=r.createBuffer(2,n,r.sampleRate);for(let f=0;f<2;f++){let g=i.getChannelData(f),_=0;for(let m=0;m<n;m++)_=(_+.03*(Math.random()*2-1))/1.03,g[m]=_*3.2;for(let m=0;m<9e3;m++){let p=m/9e3;g[m]=g[m]*p+g[n-9e3+m]*(1-p)}}let s=r.createBufferSource();s.buffer=i,s.loop=!0,s.loopEnd=(n-9e3)/r.sampleRate;let o=r.createBiquadFilter();o.type="bandpass",o.frequency.value=420,o.Q.value=.7;let a=r.createGain();a.gain.value=.2;let l=r.createOscillator(),c=r.createGain(),h=r.createGain();l.frequency.value=.09,c.gain.value=.07,h.gain.value=170,l.connect(c).connect(a.gain),l.connect(h).connect(o.frequency),s.connect(o).connect(a).connect(e),s.start(),l.start();let u=new Audio("/climb/summit-swell.m4a");u.loop=!0,u.preload="auto";let d=r.createGain();return d.gain.value=.5,r.createMediaElementSource(u).connect(d).connect(e),{song:u,set(f){let g=Math.round(f),_=r.currentTime;a.gain.setTargetAtTime(JT[g]*.7,_,1.6),d.gain.setTargetAtTime(KT[g],_,1.8)},play(){u.play().catch(()=>{})},pause(){u.pause()},fade(f,g=1.5){t.gain.cancelScheduledValues(r.currentTime),t.gain.setTargetAtTime(f,r.currentTime,g/3)},quiet(f){e.gain.setTargetAtTime(f?.45:1,r.currentTime,.5)}}}var ft=(r,t=document)=>t.querySelector(r),We=(r,t=document)=>[...t.querySelectorAll(r)],Zh=r=>{try{return JSON.parse(localStorage.getItem(r)||"{}")}catch{return{}}},ui=(r,t)=>`<p class="verse">${r} <cite>${t}</cite></p>`,bl=r=>`<div class="checks">${r.map(t=>`<label><input type="checkbox">${t}</label>`).join("")}</div>`,Ml='<p class="fine">Your notes are saved only on this device. <button type="button" class="link erase">Erase my notes</button></p><p class="fine">In danger now, call 911. In crisis in the U.S., call or text 988.</p>',wl=(r,t,e,n)=>{let i=document.createElement("dialog");return i.id=r,i.className="lesson",i.style.setProperty("--n",e.length),i.setAttribute("aria-labelledby",r+"T"),i.innerHTML=`<div class="sheet"><header><div class="bar"><h2 id="${r}T">${t}</h2><button class="x" type="button" data-close aria-label="Close ${t}"></button></div><nav class="tabs" aria-label="Steps in ${t}"><i class="line"><b></b></i>${e.map(s=>`<button type="button">${s}</button>`).join("")}</nav></header><div class="view">${n.map(([s,o])=>`<section class="pane"><div>${s}</div><div>${o}</div></section>`).join("")}</div><footer><button class="btn ink back" type="button">Back</button><button class="btn red next" type="button">Next</button></footer></div>`,document.body.append(i),i},un=(r,t,e="")=>`<label>${t}<input data-n="${r}" autocomplete="off" placeholder="${e}"></label>`,Hn=(r,t,e=3)=>`<label>${t}<textarea data-n="${r}" rows="${e}"></textarea></label>`,Ur=r=>String(r).padStart(2,"0");function Jp(r,t){let e=o=>`${o.getFullYear()}${Ur(o.getMonth()+1)}${Ur(o.getDate())}`,n=new Date().toISOString().replace(/[-:]|\.\d+/g,""),i=r.map((o,a)=>["BEGIN:VEVENT",`UID:${Date.now()}-${a}@outwardnow.com`,`DTSTAMP:${n}`,...o.time?[`DTSTART:${e(o.at)}T${Ur(o.at.getHours())}${Ur(o.at.getMinutes())}00`,"DURATION:PT1H",...o.rule?[`RRULE:${o.rule}`]:[]]:[`DTSTART;VALUE=DATE:${e(o.at)}`],`SUMMARY:${o.title}`,`DESCRIPTION:${o.note}`,"END:VEVENT"].join(`\r
`)).join(`\r
`),s=document.createElement("a");s.href=URL.createObjectURL(new Blob([`BEGIN:VCALENDAR\r
VERSION:2.0\r
PRODID:-//OutwardNow//Rescue Climb//EN\r
${i}\r
END:VCALENDAR\r
`],{type:"text/calendar"})),s.download=t,document.body.append(s),s.click(),s.remove(),setTimeout(()=>URL.revokeObjectURL(s.href),4e3)}function my({pop:r,shut:t,go:e,still:n}){let i=null,s=ft("#reveal");function o(A){ft(".rv > p",s).textContent=A.from,ft("#rvT").textContent=A.say;let B=document.createElement("cite");B.textContent=A.ref,ft(".rv .verse").replaceChildren(A.verse+" ",B),ft("#onward").textContent=A.go,ft(".rv [data-close]").textContent=A.stay,i=A.then,r("reveal")}ft("#onward").onclick=()=>t("reveal",i);function a(A){let B=ft("#"+A.id),Y={step:0,notes:{},done:[],...Zh(A.key)};Y.notes||(Y.notes={}),Y.done||(Y.done=[]);let y=()=>{try{localStorage.setItem(A.key,JSON.stringify(Y))}catch{}},P=We(".pane",B),F=We(".tabs button",B),G=We(".checks input",B),z=ft(".again",B),lt=We("[data-n]",B),rt={d:B,mem:Y,save:y,fields:lt},dt=-1,vt=P.length,Ft=document.createElement("span");Ft.className="saved",Ft.textContent="Saved",ft(".bar h2",B).after(Ft);let Jt=()=>gt.timeline({overwrite:!0}).to(Ft,{autoAlpha:1,duration:.2,overwrite:!0}).to(Ft,{autoAlpha:0,duration:.6,delay:1.1}),Pt=()=>G.every(Vt=>Vt.checked);function ne(Vt,pe){if(Vt===dt||Vt<0||Vt>=vt)return;let fe=Vt>dt?1:-1,Z=P[dt],ht=P[Vt];dt=Y.step=Vt,y(),P.forEach(ct=>{gt.killTweensOf(ct),ct!==Z&&ct!==ht&&gt.set(ct,{autoAlpha:0})}),ht.scrollTop=0,Z&&!pe?(gt.to(Z,{xPercent:-28*fe,autoAlpha:0,duration:.45,ease:"power3.inOut"}),gt.fromTo(ht,{xPercent:100*fe,autoAlpha:1},{xPercent:0,duration:.6,ease:"power3.inOut"}),gt.fromTo(We(":scope > div > *",ht),{y:24,opacity:0},{y:0,opacity:1,duration:.55,delay:.28,stagger:.045,ease:"power2.out",clearProps:"transform,opacity"})):(Z&&gt.set(Z,{autoAlpha:0}),gt.set(ht,{autoAlpha:1,xPercent:0})),gt.to(ft(".tabs b",B),{scaleX:(Vt+1)/vt,duration:pe?0:.6,ease:"power3.inOut"}),F.forEach((ct,Ot)=>Ot===Vt?ct.setAttribute("aria-current","step"):ct.removeAttribute("aria-current")),ft(".back",B).hidden=Vt===0,ft(".next",B).textContent=Vt<vt-1?"Next: "+A.names[Vt+1]:"Done for now",A.enter&&A.enter(Vt,rt)}F.forEach((Vt,pe)=>Vt.onclick=()=>ne(pe)),ft(".back",B).onclick=()=>ne(dt-1),ft(".next",B).onclick=()=>dt<vt-1?ne(dt+1):t(A.id),lt.forEach(Vt=>{Vt.value=Y.notes[Vt.dataset.n]||"",Vt.addEventListener("input",()=>{Y.notes[Vt.dataset.n]=Vt.value,y(),Jt(),navigator.storage?.persist?.(),A.typed&&A.typed(Vt.dataset.n,rt)})}),G.forEach((Vt,pe)=>{Vt.checked=!!Y.done[pe],Vt.onchange=()=>{Y.done[pe]=Vt.checked,y(),Jt(),z.hidden=!Pt(),Pt()&&setTimeout(()=>o(A.reveal),450)}}),z.hidden=!Pt(),z.onclick=()=>o(A.reveal);let xe=0;return ft(".erase",B).onclick=Vt=>{let pe=Vt.target;if(!xe){xe=1,pe.textContent="Tap again to erase",setTimeout(()=>{xe=0,pe.textContent.startsWith("Tap")&&(pe.textContent="Erase my notes")},4e3);return}xe=0,Object.assign(Y,{step:vt-1,notes:{},done:[]}),A.wipe&&A.wipe(rt);try{localStorage.removeItem(A.key)}catch{}lt.forEach(fe=>fe.value=""),G.forEach(fe=>fe.checked=!1),z.hidden=!0,A.typed&&lt.forEach(fe=>A.typed(fe.dataset.n,rt)),pe.textContent="Erased"},rt.to=ne,rt.open=()=>{r(A.id);for(let[pe,fe]of Object.entries(A.carry||{}))if(Y.notes[pe]===void 0)for(let[Z,ht]of fe){let ct=(Zh("rescue-climb-"+Z).notes||{})[ht];if(!ct)continue;Y.notes[pe]=ct;let Ot=lt.find(ie=>ie.dataset.n===pe);if(Ot){Ot.value=ct;let ie=document.createElement("small");ie.className="from",ie.textContent="Carried from "+{base:"Base Camp",camp1:"Camp One",high:"High Camp",summit:"the Summit",home:"the Way Home"}[Z],Ot.after(ie)}break}try{localStorage.setItem("rescue-climb-last",A.id)}catch{}y();let Vt=Math.min(Y.step||0,vt-1);dt=-1,ne(Vt,!0)},rt.cfg=A,rt.checks=G,A.ready&&A.ready(rt),rt}let l=A=>A.trim().split(/\s+/).map(B=>B[0]).slice(0,2).join("").toUpperCase(),c=null;function h(A,B){let Y=A.notes.e||"",y=!!Y.trim();ft("#pn").textContent=y?l(Y):"?",!(y===c&&!B)&&(c=y,gt.to("#pc",{attr:{fill:y?"#8E0019":"#FFFDF8"},duration:.4}),ft("#pc").style.strokeDasharray=y?"none":"",ft("#pn").setAttribute("fill",y?"#FFF6E3":"#2A241C"),gt.killTweensOf("#rope"),y?gt.timeline().set("#rope",{attr:{d:"M66 58 C130 130 230 130 294 58"}}).fromTo("#rope",{drawSVG:"0%"},{drawSVG:"100%",duration:.8,ease:"power2.inOut"}).to("#rope",{attr:{d:"M66 50 C130 56 230 56 294 50"},duration:1,ease:"elastic.out(1,.35)"}):gt.set("#rope",{drawSVG:"0% 16%",attr:{d:"M66 58 C130 130 230 130 294 58"}}))}function u(){gt.fromTo(".flock i:not(.one)",{scale:0},{scale:1,duration:.4,stagger:.006,delay:.5,ease:"back.out(2)"}),gt.killTweensOf(".flock .one"),gt.timeline().fromTo(".flock .one",{scale:0},{scale:0,duration:1.5}).to(".flock .one",{scale:1.5,duration:.8,ease:"elastic.out(1,.4)"})}ft(".flock").innerHTML="<i></i>".repeat(99)+'<i class="one"></i>';let d=["Pride","Resentment","Hurry","Tiredness","Fear","Something else"],f=ft("#inpack"),g=ft("#laid"),_=A=>{ft("#packline").textContent=A.laid.length?"He already knows, and He still called you. Give it to Him now.":"Nobody else sees this. Or just name it to God."},m=a({id:"base",key:"rescue-climb-base",names:["The Call","Heart","Partnership","Camp check"],reveal:{from:"What Base Camp shows you",say:"He came looking for me first.",verse:"\u201CWe love him, because he first loved us.\u201D",ref:"1 John 4:19",go:"Climb on to Camp One",stay:"Stay at Base Camp",then:()=>t("base",()=>e(2))},enter:(A,{mem:B})=>{A===0&&u(),A===2&&h(B,!0)},typed:(A,{mem:B})=>{A==="e"&&h(B)},wipe:({mem:A})=>{A.laid=[],We("button",g).forEach(B=>{B.setAttribute("aria-pressed",!1),f.append(B)}),_(A)},ready:({mem:A,save:B})=>{A.laid||(A.laid=[]),d.forEach(Y=>{let y=document.createElement("button");y.type="button",y.textContent=Y;let P=()=>{let F=A.laid.includes(Y);y.setAttribute("aria-pressed",F),(F?g:f).append(y)};P(),y.onclick=()=>{let F=Ki.getState(".stones button"),G=A.laid.includes(Y);A.laid=G?A.laid.filter(z=>z!==Y):[...A.laid,Y],B(),P(),_(A),y.focus({preventScroll:!0}),Ki.from(F,{duration:.7,ease:G?"power3.out":"bounce.out",nested:!0,stagger:.015}),G||gt.fromTo(".pack",{y:0},{y:-7,duration:.22,yoyo:!0,repeat:1,ease:"power2.out"})}}),_(A)}});function p(A,B,Y,y){let P=0,F=(z,lt,rt=0)=>{let dt=document.createElement("p");dt.className="b "+z,dt.textContent=lt,A.append(dt),gt.fromTo(dt,{y:22,scale:.92,autoAlpha:0,transformOrigin:z==="you"?"100% 100%":"0% 100%"},{y:0,scale:1,autoAlpha:1,duration:.5,delay:rt,ease:"back.out(1.6)"})},G=()=>{let z=Y[P];A.replaceChildren(),F("them",z.them),B.replaceChildren(...z.say.map(([lt,rt,dt,vt])=>{let Ft=document.createElement("button");return Ft.type="button",Ft.className="pick",Ft.textContent=lt,Ft.onclick=()=>{B.replaceChildren(),F("you",lt),F("them",rt,n?0:.8);let Jt=document.createElement("p");Jt.className="why "+(dt?"good":"again"),Jt.textContent=vt,A.append(Jt),gt.from(Jt,{autoAlpha:0,y:12,delay:n?0:1.5,duration:.4});let Pt=document.createElement("button");Pt.type="button",Pt.className="btn ink",Pt.textContent=dt?P<Y.length-1?"Next person":"Start over":"Try another answer",Pt.onclick=()=>{dt&&(P=(P+1)%Y.length,P||y&&y()),G()},B.append(Pt)},Ft})),gt.from(B.children,{y:16,autoAlpha:0,duration:.4,stagger:.08,delay:.35})};G()}let w=[["Map","God\u2019s Word shows the way.","\u201CThy word is a lamp unto my feet, and a light unto my path.\u201D","Psalm 119:105"],["Headlamp","The Spirit guides one step at a time.","\u201C\u2026he will guide you into all truth\u2026\u201D","John 16:13"],["Rope","Prayer and a partner.","\u201C\u2026a threefold cord is not quickly broken.\u201D","Ecclesiastes 4:12"],["Helmet","Hope guards a tired mind.","\u201C\u2026and for an helmet, the hope of salvation.\u201D","1 Thessalonians 5:8"],["First aid","Compassion that comes close.","\u201CAnd went to him, and bound up his wounds\u2026\u201D","Luke 10:34"],["Food","A place at your table.","\u201CBe not forgetful to entertain strangers\u2026\u201D","Hebrews 13:2"],["Extra coat","Dignity. Cover people, don\u2019t expose them.","\u201CNaked, and ye clothed me\u2026\u201D","Matthew 25:36"],["Shelter","A church that makes room.","Read how the first believers ate, prayed and shared together.","Acts 2:42\u201347"]],b='<svg class="moses" viewBox="0 0 360 230" role="img" aria-label="Moses on the hill with his arms raised. They sink unless his friends hold them up."><defs><linearGradient id="ms" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2C2C47"/><stop offset="1" stop-color="#D2763F"/></linearGradient><clipPath id="mc"><rect width="360" height="230" rx="14"/></clipPath></defs><g clip-path="url(#mc)"><rect width="360" height="230" fill="url(#ms)"/><circle class="sun2" cx="290" cy="70" r="22" fill="#FFD98A"/><path d="M0 200 Q180 120 360 200 V230 H0Z" fill="#1F181D"/><path d="M130 172 q50 -16 100 0 v18 h-100z" fill="#5b4b45"/><g class="aaron" opacity="0"><circle cx="104" cy="92" r="12" fill="#E8C983"/><path d="M88 176 L96 108 H112 L120 176Z" fill="#8E0019"/><path d="M108 116 L142 84" stroke="#8E0019" stroke-width="10" stroke-linecap="round"/></g><g class="hur" opacity="0"><circle cx="256" cy="92" r="12" fill="#E8C983"/><path d="M240 176 L248 108 H264 L272 176Z" fill="#6E7F4C"/><path d="M252 116 L218 84" stroke="#6E7F4C" stroke-width="10" stroke-linecap="round"/></g><path d="M154 176 L168 106 H192 L206 176Z" fill="#FFF6E3"/><circle cx="180" cy="88" r="15" fill="#E8C983"/><path d="M168 92 q12 30 24 0z" fill="#FFF6E3"/><path class="armL" d="M170 116 L142 72" stroke="#FFF6E3" stroke-width="11" stroke-linecap="round"/><path class="armR" d="M190 116 L218 72" stroke="#FFF6E3" stroke-width="11" stroke-linecap="round"/></g></svg>',v=["A call","A meal","A kindness","A prayer","A visit, if I\u2019m invited"],E=`<svg class="trail" viewBox="0 0 360 150" aria-hidden="true"><path d="M0 150 L70 104 L130 122 L210 78 L270 92 L360 30 V150Z" fill="#E8D5A6"/><path id="tr" d="M38 118 C66 92 88 84 110 84 S156 110 182 104 S226 66 254 62 S300 50 324 34" fill="none" stroke="#B08A45" stroke-width="3" stroke-dasharray="3 9" stroke-linecap="round"/>${[[38,118],[110,84],[182,104],[254,62],[324,34]].map(([A,B])=>`<g class="ft" transform="translate(${A} ${B})"><circle r="17" fill="#FFFDF8" stroke="#2A241C" stroke-width="1.5"/><path d="M-4 7 C-9 1 -7 -9 -1 -10 C5 -10 5 -2 3 2 C2 6 0 10 -4 7Z" fill="#2A241C"/></g>`).join("")}</svg>`;wl("camp1","Camp One",["Pray","Pack","Walk","Listen","Check"],[['<h3 class="big">Hold the rope</h3><p>When one climber moves, the other holds the rope. It\u2019s called belaying. They can\u2019t climb for you. They can keep a slip from becoming a fall.</p>'+ui("\u201C\u2026and Aaron and Hur stayed up his hands\u2026 and his hands were steady until the going down of the sun.\u201D","Exodus 17:12")+"<p>Prayer isn\u2019t a lever. It won\u2019t make someone say yes. It puts them, and us, in the Father\u2019s hands.</p>","<h4>Moses is getting tired. Who will help?</h4>"+b+'<div class="row"><button class="btn ink" type="button" data-h="aaron" aria-pressed="false">Send Aaron</button><button class="btn ink" type="button" data-h="hur" aria-pressed="false">Send Hur</button></div><p id="arms" role="status"></p>'+un("a","Who I\u2019m praying for","Initials are fine")+un("b","What I\u2019m asking God to do")+'<label>Our first prayer time<input type="datetime-local" data-n="c"></label><button class="btn ink" type="button" id="calp">Add it to my calendar, weekly</button><p class="fine" id="calpm" role="status"></p>'],['<h3 class="big">Pack your tools</h3><p>Nobody packs the night they\u2019re needed. What would you want in reach when someone\u2019s hurting?</p><div class="stones gear" id="shelf" aria-label="On the table"></div><div class="pack"><div class="stones" id="bag" aria-label="In your pack"></div></div><div class="note tool" id="tool" role="status"></div>',"<h4>Your story, first draft</h4><p>The best tool you own is a true story. Don\u2019t polish it. You\u2019ll use it at the Summit, and again on the Way Home.</p>"+Hn("d","My life before",2)+Hn("e","How I met Jesus",2)+Hn("f","What\u2019s different now",2)+"<p>If you\u2019ve known Jesus since you were small, say that. A quiet story is still a rescue.</p>"],['<h3 class="big">Walk steady</h3><p>Work boots take the shape of the person who wears them, a day at a time. Trust is made the same way.</p>'+ui("\u201CAnd your feet shod with the preparation of the gospel of peace.\u201D","Ephesians 6:15")+"<p>If five is too many, choose one, and keep it. If someone has asked for space, your step is prayer.</p>","<h4>Five small steps this week</h4>"+E+'<p class="fine">Write each step. Tap its footprint when it\u2019s done, and come back any day.</p><div class="steps">'+v.map((A,B)=>`<div><button type="button" class="foot" data-f="${B}" aria-pressed="false" aria-label="Step ${B+1} done"></button><input data-n="s${B}" aria-label="Step ${B+1}" autocomplete="off" placeholder="${A}"></div>`).join("")+'</div><p id="walked" role="status"></p>'],['<h3 class="big">Listen first</h3><p>In first aid, you look before you move anyone. With a hurting heart, you listen before you speak.</p>'+ui("\u201C\u2026let every man be swift to hear, slow to speak, slow to wrath.\u201D","James 1:19")+"<p><b>Ask:</b> \u201CWould you like me to listen?\u201D<br><b>Say it back:</b> \u201CIt sounds like\u2026\u201D<br><b>Offer:</b> \u201CWhat would help?\u201D</p>",'<h4>What would you say?</h4><div class="talk" id="aid" role="log"></div><div class="picks" id="aidP"></div>'+un("g","Our church\u2019s care contact","Name and number")+"<p>We\u2019re friends, not counselors. In danger now, call 911. In crisis in the U.S., call or text 988. Never promise to keep a secret about someone\u2019s safety.</p>"],['<h3 class="big">Camp check</h3><p>Take your time. Tick these before High Camp.</p>'+bl(["My partner and I have a prayer time.","I know which tool I need to pack.","I wrote the first draft of my story.","I chose small steps, and I\u2019ll keep them.","I can listen and say back what I heard."])+'<button class="btn ink again" type="button" hidden>See what Camp One shows you</button>',"<h4>Who held you up?</h4>"+Hn("h","Someone who prayed for me when I was tired")+"<p>You could tell them today.</p>"+Ml]]);let T={aaron:!1,hur:!1},D=()=>{let A=T.aaron+T.hur;ft("#arms").textContent=["His arms are heavy, and they\u2019re starting to drop.","One friend helps. The other arm is still sinking.","Steady, until the going down of the sun. Nobody did it alone."][A],[["aaron",".armL","170 116",-1],["hur",".armR","190 116",1]].forEach(([B,Y,y,P])=>{gt.to(".moses ."+B,{opacity:T[B]?1:0,x:T[B]?0:P*40,duration:.7,ease:"power3.out"}),gt.killTweensOf(Y),T[B]?gt.to(Y,{rotation:0,svgOrigin:y,duration:.7,ease:"back.out(1.5)"}):gt.to(Y,{rotation:P*82,svgOrigin:y,duration:n?.1:7,ease:"sine.inOut"})}),gt.to(".sun2",{y:A===2?130:0,duration:A===2?4:1,ease:"sine.inOut"})},M=([A,B,Y,y])=>{let P=ft("#tool");P.innerHTML=`<p><b>${A}.</b> ${B}</p><p class="verse">${Y} <cite>${y}</cite></p>`,gt.fromTo(P,{y:16,autoAlpha:0},{y:0,autoAlpha:1,duration:.45,ease:"power3.out"})},x=A=>{let B=A.steps.filter(Boolean).length;We(".ft").forEach((Y,y)=>{gt.to(Y.children[0],{attr:{fill:A.steps[y]?"#8E0019":"#FFFDF8"},duration:.35}),gt.to(Y.children[1],{attr:{fill:A.steps[y]?"#FFF6E3":"#2A241C"},duration:.35})}),We(".foot").forEach((Y,y)=>Y.setAttribute("aria-pressed",!!A.steps[y])),ft("#walked").textContent=B?`${B} of 5 kept. ${B===5?"That\u2019s a week of steady love.":"One step kept is worth more than five promised."}`:""},I=a({id:"camp1",key:"rescue-climb-camp1",names:["Pray","Pack","Walk","Listen","Camp check"],carry:{a:[["base","a"]]},reveal:{from:"What Camp One shows you",say:"I never climb alone.",verse:"\u201C\u2026lo, I am with you alway, even unto the end of the world.\u201D",ref:"Matthew 28:20",go:"Climb on to High Camp",stay:"Stay at Camp One",then:()=>t("camp1",()=>e(3))},enter:(A,{mem:B})=>{A||D(),A===2&&(gt.fromTo("#tr",{drawSVG:"0%"},{drawSVG:"100%",duration:1.4,ease:"power2.inOut",clearProps:"strokeDashoffset,strokeDasharray"}),x(B))},wipe:({mem:A})=>{A.gear=[],A.steps=[],We("#bag button").forEach(B=>ft("#shelf").append(B)),x(A)},ready:({mem:A,save:B})=>{A.gear||(A.gear=[]),A.steps||(A.steps=[]);let Y=ft("#shelf"),y=ft("#bag");w.forEach(P=>{let F=document.createElement("button");F.type="button",F.textContent=P[0];let G=()=>{let z=A.gear.includes(P[0]);F.setAttribute("aria-pressed",z),(z?y:Y).append(F)};G(),F.onclick=()=>{let z=Ki.getState("#camp1 .stones button");A.gear.includes(P[0])?F.dataset.seen&&(A.gear=A.gear.filter(rt=>rt!==P[0])):A.gear=[...A.gear,P[0]],F.dataset.seen=1,B(),G(),M(P),F.focus({preventScroll:!0}),Ki.from(z,{duration:.7,ease:"power3.inOut",nested:!0})}}),ft("#tool").innerHTML="<p>Tap a tool to pack it and see what it\u2019s for.</p>",p(ft("#aid"),ft("#aidP"),[{them:"\u201CI feel like a failure.\u201D",say:[["\u201CDon\u2019t feel that way.\u201D","\u201COkay. Never mind.\u201D",0,"It was kind, but it closed the door. Try one that stays with them."],["\u201CIt sounds like you\u2019re carrying a lot. Want to tell me about it?\u201D","\u201CYeah. I really do.\u201D",1,"You said it back, and you left the door open."],["\u201CHere\u2019s what I did when that happened to me.\u201D","\u201CHm. Good for you.\u201D",0,"Your story may help later. Theirs comes first."]]},{them:"\u201CI miss my dad.\u201D",say:[["\u201CI\u2019m so sorry. What was he like?\u201D","\u201CHe used to sing in the truck. Badly.\u201D",1,"You gave them room to remember."],["\u201CHe\u2019s in a better place.\u201D","\u201CI guess.\u201D",0,"We can\u2019t always know that, and it ends the talk. Try asking about him."],["\u201CAt least he\u2019s not hurting now.\u201D","\u201CI still want him back.\u201D",0,"\u201CAt least\u201D makes grief feel small. Try again."]]},{them:"\u201CChurch people hurt me.\u201D",say:[["\u201COur church isn\u2019t like that.\u201D","\u201CThat\u2019s what they all say.\u201D",0,"Defending us can sound like doubting them. Try again."],["\u201CYou have to forgive them.\u201D","\u201CI knew you\u2019d say that.\u201D",0,"Too soon. Listen first."],["\u201CThat shouldn\u2019t have happened. Thank you for telling me.\u201D","\u201CI\u2019ve never said that out loud before.\u201D",1,"You believed them. That\u2019s where healing often starts."]]}])}});We("[data-h]").forEach(A=>A.onclick=()=>{T[A.dataset.h]=!T[A.dataset.h],A.setAttribute("aria-pressed",T[A.dataset.h]),D()}),We(".foot").forEach((A,B)=>A.onclick=()=>{I.mem.steps[B]=!I.mem.steps[B],I.save(),x(I.mem),I.mem.steps[B]&&gt.fromTo(We(".ft")[B].children,{scale:.3,transformOrigin:"center"},{scale:1,duration:.7,ease:"elastic.out(1,.45)"})}),ft("#calp").onclick=()=>{let A=I.mem.notes.c;if(!A){ft("#calpm").textContent="Choose a day and time first.";return}Jp([{at:new Date(A),time:!0,rule:"FREQ=WEEKLY;COUNT=10",title:"Pray with my partner",note:"On belay? Belay on."}],"prayer-time.ics"),ft("#calpm").textContent="Your calendar file is ready. It repeats each week for ten weeks."};let U=[["a",40,196],["b",104,160],["c",88,112],["d",170,96],["e",228,124],["f",306,58]],W=`<svg class="route" viewBox="0 0 360 230" role="img" aria-label="A trail map. Each answer lights the next marker."><rect width="360" height="230" rx="14" fill="#F1E4C4"/><g fill="none" stroke="#CDB277" stroke-width="1.5"><path d="M-10 150 C60 90 120 130 190 70 S320 20 380 60"/><path d="M-10 182 C70 122 140 160 210 100 S330 60 380 96"/><path d="M-10 214 C80 158 150 190 230 138 S340 104 380 132"/><path d="M60 250 C130 200 190 214 260 176 S350 150 380 168"/></g><path class="rl" d="M40 196 C64 190 92 180 104 160 S74 130 88 112 S136 92 170 96 S208 128 228 124 S280 84 306 58" fill="none" stroke="#8E0019" stroke-width="4" stroke-linecap="round"/>${U.map(([A,B,Y],y)=>`<g class="wp" data-w="${A}"><circle cx="${B}" cy="${Y}" r="15" fill="#FFFDF8" stroke="#2A241C" stroke-width="2"/><text x="${B}" y="${Y+5}">${y+1}</text></g>`).join("")}</svg>`,X=[["She asks what you did on Sunday.","go","She opened the door. Answer simply, and ask about her weekend too."],["He\u2019s in the middle of an argument.","wait","He needs room first. Check on him tomorrow."],["She\u2019s home sick and alone.","go","Go with soup. Kindness needs no speech."],["He said, \u201CPlease don\u2019t bring that up again.\u201D","pray","Honor his words. Stay his friend, and keep praying."]],J=[["Disappointed in themselves","\u201CI thought I\u2019d be further along by now.\u201D","\u201CWhat were you hoping for?\u201D",22,30],["Disappointed by family","\u201CWe don\u2019t really talk anymore.\u201D","\u201CWhat do you miss most?\u201D",74,22],["Health falling apart","\u201CI can\u2019t keep living like this.\u201D","\u201CWho\u2019s helping you with that?\u201D",36,72],["Desperate for freedom","\u201CI\u2019ve tried to quit so many times.\u201D","\u201CWhat would free look like?\u201D",82,66]];wl("high","High Camp",["Route","Weather","Search","Check"],[['<h3 class="big">Set the route</h3><p>Good climbers ask for directions before they\u2019re lost. They study the map, watch the sky, and decide ahead of time when they\u2019ll turn around.</p>'+ui("\u201CA man\u2019s heart deviseth his way: but the LORD directeth his steps.\u201D","Proverbs 16:9")+"<p>Plan for someone you already know. If they\u2019ve asked you not to contact them, honor it. Your route is prayer.</p>",W+un("a","1. The one","Initials are fine")+un("b","2. Where we already see each other")+un("c","3. A good day")+un("d","4. One act of kindness")+un("e","5. Who\u2019s praying while I go")+un("f","6. If they say no, I will","Thank them, and stay their friend")],['<h3 class="big">Check the weather</h3><p>A good climber can turn around without feeling like a failure. The mountain will be there tomorrow.</p>'+ui("\u201CWalk in wisdom toward them that are without, redeeming the time.\u201D","Colossians 4:5")+un("g","I\u2019ll know it\u2019s time to wait when"),'<h4>Go, wait or pray?</h4><div class="sky" id="sky"><p id="skyT"></p><p id="skyA" role="status"></p></div><div class="row answers"><button class="btn ink" type="button" data-s="go">Go</button><button class="btn ink" type="button" data-s="wait">Wait</button><button class="btn ink" type="button" data-s="pray">Pray</button></div><div class="pn"><span id="skyC">1 of 4</span><button type="button" id="skyN">Next one</button></div>'],['<h3 class="big">Go and find them</h3><p>Searchers do something surprising. They stop walking and go quiet, because a weak voice is easy to miss.</p>'+ui("\u201CAnd when Jesus came to the place, he looked up, and saw him\u2026\u201D","Luke 19:5")+"<p>The book <i>The Biopsy of a Soul</i> names four signs that someone may be ready for help. They\u2019re ways to listen. They\u2019re never labels.</p>",'<h4>Move your light. Find four people.</h4><div class="dark" id="dark">'+J.map(([A,,,B,Y],y)=>`<button type="button" data-g="${y}" style="left:${B}%;top:${Y}%" aria-label="Someone in the dark"></button>`).join("")+'<i class="veil"></i></div><p id="foundN" role="status">0 of 4 found</p><div class="note" id="sign"><p>Drag slowly across the mountain.</p></div>'+un("h","My first question","\u201CI\u2019ve been thinking about you. How have you been?\u201D")],['<h3 class="big">Camp check</h3><p>Take your time. Tick these before the Summit.</p>'+bl(["I have a route for one person.","I know when I\u2019ll wait or turn around.","I have a first question that sounds like me.","Someone is praying while I go."])+'<button class="btn ink again" type="button" hidden>See what High Camp shows you</button>',"<h4>Look back down the trail</h4>"+Hn("i","Where I can see God was already at work in their life")+Ml]]);let H=A=>{let B=0;U.forEach(([Y],y)=>{let P=!!(A.notes[Y]||"").trim();P&&(B=y);let F=ft(`.wp[data-w=${Y}]`);gt.to(F.children[0],{attr:{fill:P?"#8E0019":"#FFFDF8"},duration:.35}),F.children[1].style.fill=P?"#FFF6E3":"#2A241C"}),gt.to(".rl",{drawSVG:`0% ${[0,19,36,57,74,100][B]}%`,duration:.8,ease:"power2.inOut"})},K=0,$=A=>{K=A,ft("#skyT").textContent=X[A][0],ft("#skyA").textContent="",ft("#skyC").textContent=`${A+1} of 4`,We("[data-s]").forEach(B=>B.setAttribute("aria-pressed",!1)),gt.fromTo("#sky",{rotation:3,x:60,autoAlpha:0},{rotation:0,x:0,autoAlpha:1,duration:.5,ease:"power3.out"}),ft("#sky").dataset.w=""},tt=new Set,L=ft("#dark"),bt=ft(".veil"),kt=(A,B,Y)=>{gt.to(bt,{"--x":A+"px","--y":B+"px",duration:Y?.12:1.2,overwrite:!0})},Kt=A=>{if(!tt.has(A)){tt.add(A);let F=ft(`[data-g="${A}"]`);F.classList.add("on"),F.setAttribute("aria-label",J[A][0]),gt.fromTo(F,{scale:.3},{scale:1,duration:.9,ease:"elastic.out(1,.4)"}),ft("#foundN").textContent=tt.size===4?"You found all four. They were there the whole time.":`${tt.size} of 4 found`}let[B,Y,y]=J[A],P=ft("#sign");P.innerHTML=`<p class="verse">${Y}</p><p>They may be feeling <b>${B.toLowerCase()}</b>.</p><p>Ask: <b>${y}</b></p>`,gt.fromTo(P,{y:14,autoAlpha:.2},{y:0,autoAlpha:1,duration:.4})},j=A=>{let B=L.getBoundingClientRect(),Y=A.clientX-B.left,y=A.clientY-B.top;kt(Y,y,!0),J.forEach(([,,,P,F],G)=>{!tt.has(G)&&Math.hypot(P/100*B.width-Y,F/100*B.height-y)<42&&Kt(G)})};L.addEventListener("pointerdown",A=>{L.setPointerCapture&&A.target===L&&L.setPointerCapture(A.pointerId),j(A)}),L.addEventListener("pointermove",j),We("[data-g]").forEach(A=>{A.onfocus=A.onclick=()=>{kt(A.offsetLeft+22,A.offsetTop+22),Kt(+A.dataset.g)}});let at=a({id:"high",key:"rescue-climb-high",names:["Route","Weather","Search","Camp check"],carry:{a:[["camp1","a"],["base","a"]],d:[["base","c"]],e:[["base","e"]]},reveal:{from:"What High Camp shows you",say:"God got there first.",verse:"\u201CMy Father worketh hitherto, and I work.\u201D",ref:"John 5:17",go:"Climb on to the Summit",stay:"Stay at High Camp",then:()=>t("high",()=>e(4))},enter:(A,{mem:B})=>{A||H(B),A===1&&$(K),A===2&&(gt.set(bt,{"--x":L.clientWidth/2+"px","--y":"380px"}),setTimeout(()=>kt(L.clientWidth*.5,L.clientHeight*.5),600))},typed:(A,{mem:B})=>H(B)});We("[data-s]").forEach(A=>A.onclick=()=>{let[,B,Y]=X[K],y=B===A.dataset.s;We("[data-s]").forEach(P=>P.setAttribute("aria-pressed",P===A)),ft("#sky").dataset.w=y?B:"",ft("#skyA").textContent=y?Y:"You could. What would love do first? Try another.",gt.fromTo("#skyA",{y:12,autoAlpha:0},{y:0,autoAlpha:1,duration:.4}),y||gt.fromTo("#sky",{x:-8},{x:0,duration:.5,ease:"elastic.out(1,.3)"})}),ft("#skyN").onclick=()=>$((K+1)%4);let ut=[["\u201C\u2026being in the form of God\u2026\u201D","He was with the Father, in glory."],["\u201C\u2026took upon him the form of a servant\u2026\u201D","The King knelt to wash feet."],["\u201C\u2026was made in the likeness of men\u2026\u201D","He got tired. He got hungry. He wept."],["\u201C\u2026he humbled himself\u2026\u201D","Nobody made Him. He chose it."],["\u201C\u2026even the death of the cross.\u201D","All the way down, for us."],["\u201C\u2026he rose again the third day\u2026\u201D","The way down became the way home."]];wl("summit","The Summit",["Stay","Cross","Share","Check"],[['<h3 class="big">Stay with them</h3><p>Finding someone isn\u2019t the end of a rescue. The team kneels down. They wrap a blanket around cold shoulders and say, \u201CWe\u2019re here. We\u2019ve got you.\u201D</p>'+ui("\u201CHe brought me up also out of an horrible pit, out of the miry clay, and set my feet upon a rock\u2026\u201D","Psalm 40:2"),'<h4>Ten quiet seconds</h4><p>Press and hold. Think of the one you\u2019re praying for. Don\u2019t fix anything. Just stay.</p><button type="button" class="hold" id="hold"><svg viewBox="0 0 160 160" aria-hidden="true"><circle cx="80" cy="80" r="70" fill="none" stroke="#E6D9BE" stroke-width="9"/><circle id="hr" cx="80" cy="80" r="70" fill="none" stroke="#8E0019" stroke-width="9" stroke-linecap="round" transform="rotate(-90 80 80)"/></svg><span id="ht">Hold</span></button><p id="hm" role="status"></p>'+un("a","The one I\u2019m staying with","Initials are fine")+un("b","How I can stay this week")],['<h3 class="big">He came down</h3><p>We\u2019ve climbed a long way to get here. Now see it from the other side. God didn\u2019t wait at the top.</p><p>We can\u2019t climb up to God. He came all the way down to us.</p><p class="fine">From Philippians 2:6\u20138 and 1 Corinthians 15:4.</p>','<svg class="stair" viewBox="0 0 360 240" role="img" aria-label="A light comes down five steps to a cross. Then the sun rises."><defs><linearGradient id="sg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b3157"/><stop offset="1" stop-color="#4a2a3a"/></linearGradient><radialGradient id="sr"><stop offset="0" stop-color="#FFF3CF"/><stop offset=".3" stop-color="#FFC765" stop-opacity=".8"/><stop offset="1" stop-color="#FFC765" stop-opacity="0"/></radialGradient><clipPath id="sc"><rect width="360" height="240" rx="14"/></clipPath></defs><g clip-path="url(#sc)"><rect width="360" height="240" fill="url(#sg)"/><circle class="rise" cx="306" cy="260" r="190" fill="url(#sr)" opacity="0"/><path d="M0 62 H66 V98 H132 V134 H198 V170 H258 V206 H360 V240 H0Z" fill="#1d1a22"/><path d="M306 206 V140 M286 160 H326" stroke="#6b4a30" stroke-width="8" stroke-linecap="round"/><circle class="orb" cx="33" cy="44" r="38" fill="url(#sr)"/></g></svg>'+'<div class="note" id="dn2" role="status"></div><button class="btn red" type="button" id="dnb">Take the next step down</button>'+Hn("c","Thank Him in my own words",2)],['<h3 class="big">Share the news</h3>'+ui("\u201C\u2026Christ died for our sins according to the scriptures; and that he was buried, and that he rose again the third day\u2026\u201D","1 Corinthians 15:3\u20134")+"<p>That\u2019s the center. Now say it the way you\u2019d tell a friend. Would a twelve-year-old understand it?</p>"+Hn("h","What was wrong",2)+Hn("i","What Jesus did",2)+Hn("j","How a person can come to Him",2)+'<button class="btn ink" type="button" id="whole">Put my story and the news together</button>',"<h4>Your story from Camp One</h4>"+Hn("d","My life before",2)+Hn("e","How I met Jesus",2)+Hn("f","What\u2019s different now",2)+'<h4>Practice: what would you say?</h4><div class="talk" id="role" role="log"></div><div class="picks" id="roleP"></div>'],['<h3 class="big">Camp check</h3><p>Take your time. Tick these before you start home.</p>'+bl(["I can stay quiet and stay close.","I can say the good news in my own words.","I ask before I share.","I can hear no, and still be a friend."])+'<button class="btn ink again" type="button" hidden>See what the Summit shows you</button>',"<h4>What about you?</h4><p>Maybe, somewhere on the way up, you realized the light on the mountain was yours. You don\u2019t have to climb one more step. He\u2019s here.</p>"+ui("\u201CThat if thou shalt confess with thy mouth the Lord Jesus, and shalt believe in thine heart that God hath raised him from the dead, thou shalt be saved.\u201D","Romans 10:9")+Hn("k","What I want to say to God")+"<p>Then tell someone today: your partner, your pastor or the person beside you.</p>"+Ml]]);let Et=0,Dt=(A,B)=>{Et=A;let Y=[[33,44],[99,80],[165,116],[228,152],[306,132],[306,132]][A],y=B?0:1;gt.to(".orb",{attr:{cx:Y[0],cy:Y[1]},duration:y,ease:"power2.inOut"}),gt.to(".rise",{opacity:A===5?1:0,attr:{cy:A===5?150:260},duration:A===5?2.2:.5,ease:"power2.out"});let P=ft("#dn2");P.innerHTML=`<p class="verse">${ut[A][0]}</p><p>${ut[A][1]}</p>`,gt.fromTo(P,{y:14,autoAlpha:0},{y:0,autoAlpha:1,duration:.5,delay:y*.5}),ft("#dnb").textContent=A<4?"Take the next step down":A===4?"And on the third day":"See it again"};ft("#dnb").onclick=()=>Dt((Et+1)%6);let Zt=null,Yt=ft("#hold"),Ut={v:0},Bt=()=>gt.set("#hr",{drawSVG:`0% ${Ut.v*100}%`}),O=()=>{Zt||(gt.killTweensOf(Ut),ft("#hm").textContent="",ft("#ht").textContent="Stay",Zt=gt.to(Ut,{v:1,duration:10*(1-Ut.v)*(n?1e3:1),ease:"none",onUpdate:Bt,onComplete:()=>{Zt=null,ft("#ht").textContent="Amen",ft("#hm").textContent="That was ten seconds. It can feel long. To someone hurting, it feels like love.",gt.fromTo(Yt,{scale:1.08},{scale:1,duration:.8,ease:"elastic.out(1,.4)"})}}))},se=()=>{Zt&&(Zt.kill(),Zt=null,ft("#ht").textContent="Hold",ft("#hm").textContent="You can come back. Press and stay a little longer.",gt.to(Ut,{v:0,duration:1.4*(n?1e3:1),onUpdate:Bt}))};Yt.onpointerdown=A=>{Yt.setPointerCapture(A.pointerId),Ut.v>=1&&(Ut.v=0),O()},Yt.onpointerup=Yt.onpointercancel=se,Yt.oncontextmenu=A=>A.preventDefault(),Yt.onkeydown=A=>{(A.key===" "||A.key==="Enter")&&!A.repeat&&(A.preventDefault(),Ut.v>=1&&(Ut.v=0),O())},Yt.onkeyup=se,Bt();let qt=a({id:"summit",key:"rescue-climb-summit",names:["Stay","The cross","Share","Camp check"],carry:{a:[["high","a"],["camp1","a"],["base","a"]],d:[["camp1","d"]],e:[["camp1","e"]],f:[["camp1","f"]]},reveal:{from:"What the Summit shows you",say:"He came down to bring us home.",verse:"\u201CFor Christ also hath once suffered for sins, the just for the unjust, that he might bring us to God\u2026\u201D",ref:"1 Peter 3:18",go:"Start the way home",stay:"Stay at the Summit",then:()=>t("summit",()=>e(5))},enter:A=>{A===1&&Dt(0,!0)},ready:()=>p(ft("#role"),ft("#roleP"),[{them:"\u201CI don\u2019t know. I\u2019ve had bad experiences with church.\u201D",say:[["\u201CYou should try ours.\u201D","\u201CThat feels like a sales pitch.\u201D",0,"They told you something tender. Ask about it first."],["\u201CI\u2019m sorry. Do you want to tell me what happened?\u201D","\u201CThanks for asking. Nobody ever has.\u201D",1,"You cared more about them than about your point."]]},{them:"\u201COkay. So what gives you hope?\u201D",say:[["Tell your two-minute story, then the good news.","\u201CI never heard it like that.\u201D",1,"Short, true and about Jesus."],["Explain everything you\u2019ve ever learned.","\u201CUh-huh.\u201D They look at the door.",0,"It was all true, and too much. Leave room for a question."]]},{them:"\u201CI need to think about it.\u201D",say:[["\u201CYou might not get another chance.\u201D","\u201CNow I feel pushed.\u201D",0,"Fear isn\u2019t a friend\u2019s tool. Keep your hands clean."],["\u201CTake your time. I\u2019m still here either way.\u201D","\u201CThank you. That means a lot.\u201D",1,"You honored the answer, and the door is still open."]]}])});ft("#whole").onclick=()=>C("My story, and His",["d","e","f","h","i","j"].map(A=>(qt.mem.notes[A]||"").trim()));let q=[["Day 1",1,"Thank them. Ask how they are.","\u201CI\u2019m glad we talked. How are you today?\u201D"],["Day 7",7,"Offer a meal or a good talk.","\u201CWant to grab lunch this week? My treat.\u201D"],["Day 30",30,"Ask if they\u2019d like to keep meeting.","\u201CI\u2019ve loved this. Would you like to keep going?\u201D"]];wl("home","The Way Home",["Home","Story","Days","Check"],[['<h3 class="big">The rescue isn\u2019t over</h3><p>Real rescue teams guard a person on the way down as carefully as they climbed up. Tired legs still have a long way to go.</p>'+ui("\u201CAnd when he hath found it, he layeth it on his shoulders, rejoicing.\u201D","Luke 15:5")+"<p>The shepherd didn\u2019t point at the trail. He carried the sheep home.</p>","<h4>Leave the porch light on</h4>"+'<svg class="porch" viewBox="0 0 360 210" role="img" aria-label="A house at night. The porch light comes on when you write a name."><defs><radialGradient id="pg"><stop offset="0" stop-color="#FFE3A0"/><stop offset=".35" stop-color="#FFC765" stop-opacity=".55"/><stop offset="1" stop-color="#FFC765" stop-opacity="0"/></radialGradient></defs><rect width="360" height="210" rx="14" fill="#17181F"/><g fill="#FFF6E3"><circle cx="40" cy="36" r="1.6"/><circle cx="92" cy="22" r="1.2"/><circle cx="300" cy="30" r="1.6"/><circle cx="334" cy="66" r="1.2"/><circle cx="60" cy="80" r="1.2"/></g><path d="M0 172 C90 156 250 156 360 172 V196 Q360 210 346 210 H14 Q0 210 0 196Z" fill="#25302A"/><path class="lit" d="M168 168 L120 210 H262 L214 168Z" fill="#FFC765" opacity=".0"/><path d="M110 96 L191 40 L272 96Z" fill="#6d1020"/><rect x="122" y="96" width="138" height="74" fill="#5a5248"/><rect class="wall" x="122" y="96" width="138" height="74" fill="#FFE9C2" opacity="0"/><rect x="176" y="118" width="30" height="52" fill="#3a2414"/><rect class="win" x="138" y="116" width="24" height="24" fill="#2b2b30"/><rect class="win" x="220" y="116" width="24" height="24" fill="#2b2b30"/><circle class="halo" cx="191" cy="107" r="70" fill="url(#pg)" opacity="0"/><circle class="bulb" cx="191" cy="107" r="5" fill="#77706a"/></svg>'+un("a","One person to walk home","Initials are fine")+un("b","Who will share a meal with them?")+un("c","Who will sit beside them?")+"<p><b>Ask them first:</b> \u201CWould it help if I introduced you to a couple of friends?\u201D They choose who, when and how much.</p>"],['<h3 class="big">Tell your story</h3>'+ui("\u201CGo home to thy friends, and tell them how great things the Lord hath done for thee\u2026\u201D","Mark 5:19")+"<p>You drafted this at Camp One. You told it at the Summit. Now make it shorter and truer. Two minutes is plenty.</p>",Hn("d","My life before")+Hn("e","How I met Jesus")+Hn("f","What\u2019s different now")+'<p id="len" role="status"></p><button class="btn ink" type="button" id="hear">Put my story together</button>'],['<h3 class="big">Day 1, Day 7, Day 30</h3><p>Big promises fade. Small ones, kept, hold a person steady. Agree together on how to stay in touch.</p><div class="days">'+q.map(([A,,B,Y])=>`<div class="day"><button type="button" aria-expanded="false"><b>${A}</b><span>${B}</span></button><div class="more"><p>Try saying: ${Y}</p></div></div>`).join("")+"</div>",'<h4>Keep your word</h4><label>When does Day 1 begin?<input type="date" id="start"></label><p id="dates" role="status"></p><button class="btn ink" type="button" id="cal">Add all three to my calendar</button><p class="fine">The reminders say \u201CCheck in with a friend.\u201D No names.</p><p><b>If they\u2019d rather not:</b> \u201COf course. Thank you for telling me. I\u2019m still here if you ever want to talk.\u201D Then mean it, and keep praying.</p>'],['<h3 class="big">Camp check</h3><p>Tick these before you leave the mountain.</p>'+bl(["I have one name on a home team.","I know what I\u2019ll do on Day 1.","I can tell my story in two minutes.","I know who could climb next."])+'<button class="btn ink again" type="button" hidden>See what the Way Home shows you</button>','<h4>For the next climber</h4><div class="note" id="past"></div>'+un("g","Who could start the climb next?","Initials are fine")+Ml]]);let ee=document.createElement("dialog");ee.id="story",ee.setAttribute("aria-labelledby","storyT"),ee.innerHTML='<div class="card"><button class="x" type="button" data-close aria-label="Close"></button><h2 id="storyT">My story</h2><div id="storyB"></div><div class="timer"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="52" fill="none" stroke="#E6D9BE" stroke-width="9"/><circle id="ring" cx="60" cy="60" r="52" fill="none" stroke="#8E0019" stroke-width="9" stroke-linecap="round" transform="rotate(-90 60 60)"/></svg><b id="clock">2:00</b></div><div class="row"><button class="btn red" type="button" id="prac">Practice out loud</button><button class="btn ink" type="button" id="copy">Copy my story</button></div></div>',document.body.append(ee);let Lt=[];function C(A,B){Lt=B.filter(Boolean),ft("#storyT").textContent=A,ft("#storyB").replaceChildren(...(Lt.length?Lt:["Write a few plain sentences first. They\u2019ll show up here."]).map(Y=>{let y=document.createElement("p");return y.textContent=Y,y})),k=120,r("story"),gt.set("#ring",{drawSVG:"0% 100%"}),nt()}let S=0,k=120,nt=()=>{ft("#clock").textContent=`${Math.floor(k/60)}:${Ur(k%60)}`,gt.to("#ring",{drawSVG:`0% ${k/1.2}%`,duration:.5})},ot=()=>{clearInterval(S),S=0,ft("#prac").textContent="Practice out loud"};ft("#prac").onclick=()=>{if(S){ot();return}k=120,nt(),ft("#prac").textContent="Stop",S=setInterval(()=>{k--,nt(),k<=0&&(ot(),ft("#prac").textContent="Well done. Again?")},1e3)},ee.addEventListener("close",()=>{ot(),k=120});let et=A=>["d","e","f"].map(B=>(A.notes[B]||"").trim());ft("#copy").onclick=async()=>{let A=Lt.join(`

`);try{await navigator.clipboard.writeText(A),ft("#copy").textContent="Copied"}catch{ft("#copy").textContent="Hold the text to copy"}setTimeout(()=>ft("#copy").textContent="Copy my story",2500)};let wt=A=>{let B=et(A).join(" ").split(/\s+/).filter(Boolean).length,Y=Math.round(B/130*60);ft("#hear").disabled=!B,ft("#len").textContent=B?Y>120?`About ${Math.floor(Y/60)}:${Ur(Y%60)} out loud. See what you can leave out.`:`About ${Math.floor(Y/60)}:${Ur(Y%60)} out loud.`:"A few plain sentences in each is plenty."},yt=null,Tt=(A,B)=>{let Y=!!(A.notes.a||"").trim();if(Y===yt&&!B)return;yt=Y;let y={duration:Y?.9:.4,ease:Y?"rough({strength:2,points:8})":"power2.out"};y.ease="power2.out",gt.to(".porch .halo",{opacity:Y?.9:0,...y}),gt.to(".porch .lit",{opacity:Y?.5:0,...y}),gt.to(".porch .wall",{opacity:Y?.75:0,...y}),gt.to(".porch .bulb",{fill:Y?"#FFF3CF":"#77706a",scale:Y?1.5:1,transformOrigin:"center",...y}),gt.to(".porch .win",{fill:Y?"#FFC765":"#2b2b30",stagger:.15,delay:Y?.35:0,...y})},re=()=>{let A=ft("#start").value;return A?new Date(A+"T12:00"):new Date},pt=(A,B)=>{let Y=new Date(A);return Y.setDate(Y.getDate()+B-1),Y},_t=()=>{ft("#dates").textContent=q.map(([A,B])=>`${A}: ${pt(re(),B).toLocaleDateString(void 0,{weekday:"short",month:"short",day:"numeric"})}`).join("  \xB7  ")},$t=a({id:"home",key:"rescue-climb-home",carry:{a:[["summit","a"],["high","a"],["base","a"]],d:[["summit","d"],["camp1","d"]],e:[["summit","e"],["camp1","e"]],f:[["summit","f"],["camp1","f"]]},names:["Home","Tell your story","The first month","Camp check"],reveal:{from:"What the Way Home shows you",say:"God can use my story to bring someone home.",verse:"\u201CCome and hear, all ye that fear God, and I will declare what he hath done for my soul.\u201D",ref:"Psalm 66:16",go:"Go outward",stay:"Stay a little longer",then:()=>t("home",()=>e(6))},enter:(A,{mem:B})=>{if(A===0&&Tt(B,!0),A===1&&wt(B),A===2&&_t(),A===3){let Y=(Zh("rescue-climb-base").notes||{}).g,y=ft("#past");y.replaceChildren();let P=document.createElement("p");if(P.textContent=Y?"At Base Camp, you wrote this for today:":"At Base Camp, you can write one sentence for the next climber. It will be waiting for you here.",y.append(P),Y){let F=document.createElement("p");F.className="verse",F.textContent=Y,y.append(F)}}},typed:(A,{mem:B})=>{A==="a"&&Tt(B),"def".includes(A)&&wt(B)}}),Xt=new Date;ft("#start").value=`${Xt.getFullYear()}-${Ur(Xt.getMonth()+1)}-${Ur(Xt.getDate())}`,ft("#start").onchange=_t,ft("#cal").onclick=()=>Jp(q.map(([A,B,Y])=>({at:pt(re(),B),title:"Check in with a friend",note:`${A}. ${Y}`})),"check-ins.ics"),ft("#hear").onclick=()=>C("My story",et($t.mem)),We(".day > button").forEach(A=>A.onclick=()=>{let B=A.getAttribute("aria-expanded")!=="true";We(".day > button").forEach(Y=>{let y=Y===A&&B;Y.setAttribute("aria-expanded",y),gt.to(Y.nextElementSibling,{height:y?"auto":0,autoAlpha:y?1:0,duration:.45,ease:"power3.inOut"})})}),gt.set(".day .more",{height:0,autoAlpha:0});let Ct=[["All of us are lost","\u201CFor all have sinned, and come short of the glory of God.\u201D","Romans 3:23"],["God came looking","\u201C\u2026while we were yet sinners, Christ died for us.\u201D","Romans 5:8"],["Life is a gift","\u201C\u2026the gift of God is eternal life through Jesus Christ our Lord.\u201D","Romans 6:23"],["We believe and say so","\u201C\u2026confess with thy mouth the Lord Jesus, and\u2026 believe in thine heart that God hath raised him from the dead\u2026\u201D","Romans 10:9"],["Anyone can call","\u201CFor whosoever shall call upon the name of the Lord shall be saved.\u201D","Romans 10:13"]],oe=[["a","Home",60],["b","Street",105],["c","Work or school",150],["d","Town",195]],Qt=[[200,140],[305,200],[62,256],[290,372]],he={yes:[["them","Yes, I\u2019d like that."],["you","Share your two-minute story, then the good news. Ask, \u201CWould you like to talk more, or pray together?\u201D Then wait. Let it be quiet."]],later:[["them","Maybe another time."],["you","\u201COf course. Is it all right if I ask you again sometime?\u201D Then talk about their day, and mean it."]],no:[["them","No, thanks."],["you","\u201COf course. Thank you for telling me. I\u2019m still here if you ever want to talk.\u201D You haven\u2019t failed. You loved them."]]};wl("out","OutwardNow",["Look","News","Ask","Go"],[['<h3 class="big">Lift up your eyes</h3>'+ui("\u201CWhen he was come down from the mountain, great multitudes followed him.\u201D","Matthew 8:1")+"<p>The mountain was never the point. People are. Look at the fields God has already put you in.</p>"+ui("\u201CLift up your eyes, and look on the fields; for they are white already to harvest.\u201D","John 4:35"),'<h4>Tap a place. Who comes to mind?</h4><svg class="rings" viewBox="0 0 400 400" aria-hidden="true">'+[...oe].reverse().map(([,,A],B)=>`<circle cx="200" cy="200" r="${A}" fill="${["#F8EFD9","#F1DFB3","#E8C983","#DDB056"][B]}"/>`).join("")+'<circle cx="200" cy="200" r="24" fill="#8E0019"/><text x="200" y="205" fill="#FFF6E3">You</text></svg><div class="places">'+oe.map(([A,B])=>`<button type="button" data-p="${A}"><i></i><span>${B}</span><em></em></button>`).join("")+'</div><label id="who">At home<input id="whoI" autocomplete="off" placeholder="A name or initials"></label>'],['<h3 class="big">The news we carry</h3><p>You don\u2019t need a speech. Five short verses can hold the whole story. Tap a card to turn it over.</p><p class="fine">Practice until you can say them like news.</p>','<div class="deck" id="deck">'+Ct.map(([A,B,Y],y)=>`<button type="button" class="flip" aria-label="Card ${y+1}: ${A}"><span class="in"><span class="f"><b>${y+1}</b>${A}</span><span class="r"><q>${B}</q><small>${Y}</small></span></span></button>`).join("")+'</div><div class="pn"><button type="button" id="dp">Last card</button><span id="dc" role="status">1 of 5</span><button type="button" id="dn">Next card</button></div>'],['<h3 class="big">Ask first</h3><p>Nobody likes a speech they didn\u2019t ask for. So we ask, and we honor the answer.</p>'+ui("\u201CI have planted, Apollos watered; but God gave the increase.\u201D","1 Corinthians 3:6")+"<p>We carry the news. Jesus saves. That takes the weight off you, and off them.</p>",'<h4>Try it. What might they say?</h4><div class="talk" id="talk" role="log"><p class="b you">\u201CWould it be all right if I shared what has given me hope?\u201D</p></div><div class="row answers"><button class="btn ink" type="button" data-t="yes">Yes</button><button class="btn ink" type="button" data-t="later">Not now</button><button class="btn ink" type="button" data-t="no">No, thanks</button></div><p class="fine">Meet in an open, public place. Go in twos (Luke 10:1). Talk with children only alongside their parents.</p>'],['<h3 class="big">One name. One partner. One next step.</h3>'+un("e","One name","Initials are fine")+un("f","One partner who\u2019ll go or pray with me")+un("g","One next step","Coffee, a ride, a seat saved on Sunday")+'<label>The day and time<input type="datetime-local" data-n="h"></label><button class="btn ink" type="button" id="calo">Add it to my calendar</button><p id="calm" class="fine" role="status"></p>',"<h4>Ready to go?</h4>"+bl(["I have one name.","I have one partner.","I have one next step, with a day and time.","I can ask before I share."])+'<button class="btn ink again" type="button" hidden>See what OutwardNow shows you</button>'+Ml]]);let N="a",mt=0,Q={a:"At home",b:"On my street",c:"At work or school",d:"In my town"},it=A=>We(".places button").forEach(B=>{let Y=(A.notes[B.dataset.p]||"").trim();B.classList.toggle("on",!!Y),B.setAttribute("aria-pressed",B.dataset.p===N),ft("em",B).textContent=Y}),Mt=(A,B,Y)=>{N=A,ft("#who").firstChild.textContent=Q[A];let y=ft("#whoI");y.value=B.notes[A]||"",it(B);let P=oe.findIndex(F=>F[0]===A);gt.fromTo(We(".rings circle")[3-P],{scale:.93,transformOrigin:"center"},{scale:1,duration:.9,ease:"elastic.out(1,.4)"}),Y&&y.focus({preventScroll:!0})},xt=We(".flip"),Gt=A=>{xt.forEach((B,Y)=>{let y=Y-mt,P={xPercent:y<0?-125:0,y:y>0?y*11:0,scale:y>0?1-y*.045:1,rotation:y<0?-9:0,autoAlpha:y<0||y>2?0:1,zIndex:10-Y};B.tabIndex=y?-1:0,y&&(B.classList.remove("on"),gt.set(ft(".in",B),{rotationY:0})),A?gt.set(B,P):gt.to(B,{...P,duration:.55,ease:"power3.out"})}),ft("#dc").textContent=`${mt+1} of 5`,ft("#dp").disabled=!mt,ft("#dn").disabled=mt===4},Me=A=>{let B=A.classList.toggle("on");gt.to(ft(".in",A),{rotationY:B?180:0,duration:.75,ease:"power3.inOut"}),A.setAttribute("aria-label",B?Ct[mt].join(". "):`Card ${mt+1}: ${Ct[mt][0]}`)},Pe=A=>{mt=Math.min(4,Math.max(0,A)),Gt()},St=a({id:"out",key:"rescue-climb-out",carry:{e:[["home","a"],["base","a"]],f:[["base","e"]]},names:["Look","The news","Ask first","Go"],reveal:{from:"What OutwardNow shows you",say:"Now He sends me.",verse:"\u201C\u2026as my Father hath sent me, even so send I you.\u201D",ref:"John 20:21",go:"Start the climb with someone new",stay:"Amen",then:()=>t("out",()=>e(0))},enter:(A,{mem:B})=>{if(A===0&&(Mt(N,B),gt.fromTo([...We(".rings circle")].reverse(),{scale:0,transformOrigin:"center"},{scale:1,duration:.9,stagger:.12,delay:.3,ease:"back.out(1.4)"})),A===1&&Gt(!0),A===3){let Y=ft("#out [data-n=e]");if(!Y.value){let y=["a","b","c","d"].map(P=>B.notes[P]).find(Boolean);y&&(Y.placeholder=`Maybe ${y}?`)}}},typed:(A,{mem:B})=>it(B)});We(".places button").forEach(A=>A.onclick=()=>Mt(A.dataset.p,St.mem,!0)),ft("#whoI").oninput=A=>{St.mem.notes[N]=A.target.value,St.save(),it(St.mem)},xt.forEach((A,B)=>{let Y=null,y=!1;A.onclick=()=>{!y&&B===mt&&Me(A)},A.onpointerdown=P=>{Y=P.clientX,y=!1},A.onpointermove=P=>{Y!==null&&Math.abs(P.clientX-Y)>45&&!y&&(y=!0,Pe(mt+(P.clientX<Y?1:-1)))},A.onpointerup=A.onpointercancel=()=>{Y=null,setTimeout(()=>y=!1,0)}}),ft("#dp").onclick=()=>Pe(mt-1),ft("#dn").onclick=()=>Pe(mt+1),We("[data-t]").forEach(A=>A.onclick=()=>{let B=ft("#talk");We(".b",B).slice(1).forEach(Y=>Y.remove()),We("[data-t]").forEach(Y=>Y.setAttribute("aria-pressed",Y===A)),he[A.dataset.t].forEach(([Y,y],P)=>{let F=document.createElement("p");F.className="b "+Y,F.textContent=y,B.append(F),gt.fromTo(F,{y:22,scale:.92,autoAlpha:0,transformOrigin:Y==="you"?"100% 100%":"0% 100%"},{y:0,scale:1,autoAlpha:1,duration:.5,delay:P*(n?0:.9),ease:"back.out(1.6)"})})}),ft("#calo").onclick=()=>{let A=St.mem.notes.h;if(!A){ft("#calm").textContent="Choose a day and time first.";return}Jp([{at:new Date(A),time:!0,title:"One next step",note:"One name. One partner. One next step."}],"one-next-step.ics"),ft("#calm").textContent="Your calendar file is ready. Open it to save the day."};let It=[["base","Base Camp",m],["camp1","Camp One",I],["high","High Camp",at],["summit","The Summit",qt],["home","The Way Home",$t],["out","OutwardNow",St]],ae=(A,B)=>A.type==="datetime-local"?new Date(B).toLocaleString(void 0,{weekday:"long",month:"long",day:"numeric",hour:"numeric",minute:"2-digit"}):B,At=(A,B)=>{let Y=B.mem,y=[];return A==="out"&&oe.forEach(([P])=>Y.notes[P]&&y.push([Q[P],Y.notes[P]])),B.fields.forEach(P=>{let F=(Y.notes[P.dataset.n]||"").trim();F&&y.push([P.getAttribute("aria-label")||P.closest("label").firstChild.textContent,ae(P,F)])}),Y.laid?.length&&y.push(["What I laid down",Y.laid.join(", ")]),Y.gear?.length&&y.push(["Tools in my pack",Y.gear.join(", ")]),Y.steps?.some(Boolean)&&y.push(["Steps kept this week",`${Y.steps.filter(Boolean).length} of 5`]),y},te=A=>A.checks.every(B=>B.checked),zt=(A,B)=>At(A,B).length||B.checks.some(Y=>Y.checked),Wt=document.createElement("dialog");Wt.id="journal",Wt.className="lesson",Wt.setAttribute("aria-labelledby","journalT"),Wt.innerHTML='<div class="sheet"><header><div class="bar"><h2 id="journalT">My journal</h2><button class="x" type="button" data-close aria-label="Close my journal"></button></div></header><div class="jv"><div class="wrap"><p class="lead" id="jn"></p><div class="six" id="six"></div><section class="keep"><h3>Keep a copy</h3><p>Your notes live only on this device. Phones can clear a page you haven\u2019t opened in a while, so save a copy when you finish a camp.</p><div class="row"><button class="btn red" type="button" id="jp">Print or save as PDF</button><button class="btn" type="button" id="js">Send it to myself</button></div><p class="fine">It may hold private names. Send it only to yourself.</p><details><summary>Move to another phone or computer</summary><p>Save a file here. Then open this page on the other device, come back to My journal, and choose the file.</p><div class="row"><button class="btn" type="button" id="jx">Save a file</button><label class="btn" id="jl">Open a saved file<input type="file" id="ji" accept=".json,application/json"></label></div></details><p id="jm" role="status"></p></section><div id="jb"></div><p class="fine"><button type="button" class="link" id="je">Erase everything on this device</button></p></div></div></div>',document.body.append(Wt);let Be=()=>It.map(([A,B,Y])=>[B,At(A,Y)]).filter(A=>A[1].length).map(([A,B])=>`${A.toUpperCase()}
`+B.map(([Y,y])=>`${Y}: ${y}`).join(`
`)).join(`

`);function ue(){let A=It.filter(Y=>te(Y[2])).length,B=It.find(Y=>!te(Y[2]));ft("#jn").textContent=A===6?"You finished the whole climb. Now go outward.":A?`You\u2019ve finished ${A} of 6. Next is ${B[1]}.`:"Everything you write in the six lessons gathers here.",ft("#six").replaceChildren(...It.map(([Y,y,P],F)=>{let G=document.createElement("button");return G.type="button",G.className=te(P)?"done":zt(Y,P)?"part":"",G.innerHTML=`<i>${F+1}</i><span>${y}<small>${te(P)?"Finished":zt(Y,P)?"Keep going":"Start"}</small></span>`,G.onclick=()=>t("journal",P.open),G})),ft("#jb").replaceChildren(...It.map(([Y,y,P])=>{let F=At(Y,P);if(!F.length)return"";let G=document.createElement("section"),z=document.createElement("h3"),lt=document.createElement("dl");return z.textContent=y,F.forEach(([rt,dt])=>{let vt=document.createElement("dt"),Ft=document.createElement("dd");vt.textContent=rt,Ft.textContent=dt,lt.append(vt,Ft)}),G.append(z,lt),G}).filter(Boolean)),ft("#js").disabled=!Be()}let Ce=A=>{ft("#jm").textContent=A};ft("#jp").onclick=()=>window.print(),ft("#js").onclick=async()=>{let A=`My Rescue Climb journal

`+Be();try{if(navigator.share){await navigator.share({title:"My Rescue Climb journal",text:A});return}await navigator.clipboard.writeText(A),Ce("Copied. Paste it into an email or a note to yourself.")}catch(B){B.name!=="AbortError"&&Ce("Your browser didn\u2019t allow that. Use Print or save as PDF.")}};let ze=It.map(([,,A])=>A.cfg.key);ft("#jx").onclick=()=>{let A=Object.fromEntries(ze.map(Y=>[Y,Zh(Y)])),B=document.createElement("a");B.href=URL.createObjectURL(new Blob([JSON.stringify({app:"rescue-climb",v:1,data:A})],{type:"application/json"})),B.download="my-rescue-climb.json",document.body.append(B),B.click(),B.remove(),setTimeout(()=>URL.revokeObjectURL(B.href),4e3),Ce("Saved as my-rescue-climb.json.")},ft("#ji").onchange=async A=>{let B=A.target.files[0];if(B){try{let Y=JSON.parse(await B.text());if(Y.app!=="rescue-climb"||!Y.data)throw 0;ze.forEach(y=>{let P=Y.data[y];P&&typeof P=="object"&&localStorage.setItem(y,JSON.stringify(P))}),location.hash="journal",location.reload()}catch{Ce("That doesn\u2019t look like a saved climb. Choose the file named my-rescue-climb.json.")}A.target.value=""}};let Te=0;ft("#je").onclick=A=>{let B=A.target;if(!Te){Te=1,B.textContent="Tap again to erase all six",setTimeout(()=>{Te=0,B.textContent="Erase everything on this device"},4e3);return}[...ze,"rescue-climb-last"].forEach(Y=>localStorage.removeItem(Y)),location.hash="",location.reload()};let Ee={open:()=>{ue(),r("journal")}},we={base:m,camp1:I,high:at,summit:qt,home:$t,out:St}[(()=>{try{return localStorage.getItem("rescue-climb-last")}catch{return""}})()];return{base:m,camp1:I,high:at,summit:qt,home:$t,out:St,journal:Ee,last:we,state:A=>te(It[A][2])?"Finished":zt(It[A][0],It[A][2])?"Keep going":"Ready now"}}gt.registerPlugin(de,Os,Ki,Of);de.config({ignoreMobileResize:!0});var en=(r,t=document)=>t.querySelector(r),fa=(r,t=document)=>[...t.querySelectorAll(r)],Kh=document.documentElement,da=matchMedia("(prefers-reduced-motion:reduce)").matches;da&&(Kh.classList.add("still"),gt.globalTimeline.timeScale(1e3));var yy=[["Base Camp","C1","Ready your heart. Lay down what weighs you down. Find the one who will climb with you.","Honesty","Who came looking for you","\u201C\u2026go after that which is lost, until he find it?\u201D","Luke 15:4"],["Camp One","C2","Pray first. Learn your tools. Take steady steps. Listen before you speak.","Practice","You never climb alone","\u201C\u2026lo, I am with you alway, even unto the end of the world.\u201D","Matthew 28:20"],["High Camp","C3","Set the route, find the one, and go to them where they are.","Patience","God got there first","\u201CMy Father worketh hitherto, and I work.\u201D","John 5:17"],["The Summit","C4","Stay with them. Care for them. Share Christ.","Courage","What God came to do","\u201C\u2026he humbled himself, and became obedient unto death, even the death of the cross.\u201D","Philippians 2:8"],["The Way Home","C5","Walk them home. Tell your story. Then go back for the next climber.","Faithfulness","Why your story matters","\u201CGo home to thy friends, and tell them how great things the Lord hath done for thee\u2026\u201D","Mark 5:19"],["OutwardNow","C6","Leave the mountain. Take the good news to your home, your street and your town.","Willingness","He sends you now","\u201C\u2026as my Father hath sent me, even so send I you.\u201D","John 20:21"]],jT=[["base","Begin Base Camp","base-camp-booklet"],["camp1","Begin Camp One","camp-one-booklet"],["high","Begin High Camp","high-camp-booklet"],["summit","Begin The Summit","the-summit-booklet"],["home","Begin The Way Home","the-way-home-booklet"],["out","Begin OutwardNow","outwardnow-booklet"]],Or=null,ti=null,jp=!1,gy=0;function QT(r){jp=r,clearTimeout(gy),r?(Or||(Or=new(window.AudioContext||window.webkitAudioContext),ti=py(Or)),Or.resume(),ti.set(Math.max(0,Tl)),ti.quiet(Al>0),ti.play(),ti.fade(.9)):Or&&(ti.fade(0,.8),gy=setTimeout(()=>{ti.pause(),Or.suspend()},1400)),fa("[data-sound]").forEach(t=>{t.setAttribute("aria-pressed",r),t.dataset.sound&&(t.textContent=r?"Sound is on":"Turn sound on")})}document.addEventListener("visibilitychange",()=>{!Or||!jp||(document.hidden?(ti.pause(),Or.suspend()):(Or.resume(),ti.play()))});var Jh=en("#climb"),Kp=fa(".beat"),tE=fa(".camps button"),eE=en(".rail i"),ua=null,ha=0,Sl=0,xy=!0,Tl=-1,Al=0;try{ua=dy(en("#mountain"),da),requestAnimationFrame(()=>Kh.classList.add("ready"))}catch(r){console.warn("3D is not available here",r)}function vy(r){if(r===Tl)return;ti&&ti.set(r);let t=Kp[Tl],e=Kp[r],n=r>Tl?1:-1;Tl=r,Kp.forEach(i=>{i!==t&&i!==e&&(gt.killTweensOf([i,...i.children]),gt.set(i,{autoAlpha:0}))}),t&&(gt.killTweensOf([t,...t.children]),gt.to(t.children,{y:-26*n,autoAlpha:0,duration:.3,stagger:.03,ease:"power2.in"}),gt.set(t,{autoAlpha:0,delay:.42})),gt.killTweensOf([e,...e.children]),gt.set(e,{autoAlpha:1}),gt.fromTo(e.children,{y:40*n,autoAlpha:0},{y:0,autoAlpha:1,duration:.8,delay:t?.32:.2,stagger:.09,ease:"power3.out"}),tE.forEach(i=>{let s=+i.dataset.go;i.classList.toggle("past",s<r),s===r?i.setAttribute("aria-current","step"):i.removeAttribute("aria-current")})}de.create({trigger:Jh,start:"top top",end:"bottom bottom",onUpdate:r=>{ha=r.progress,vy(Math.round(ha*6)),gt.set(eE,{scaleY:gt.utils.clamp(0,1,(ha*6-1)/5)})},onRefresh:r=>{ha=r.progress}});de.create({trigger:Jh,start:"top bottom",end:"bottom top",onToggle:r=>{xy=r.isActive}});vy(0);var by=r=>gt.to(window,{scrollTo:{y:Jh.offsetTop+(Jh.offsetHeight-innerHeight)*r/6,autoKill:!0},duration:da?0:2.2,ease:"power2.inOut"}),_y=performance.now();gt.ticker.add(()=>{let r=performance.now(),t=Math.min(.1,(r-_y)/1e3);if(_y=r,!ua||!xy||Al>0||document.hidden)return;let e=da?Math.round(ha*6)/6:ha;Sl=da?e:Sl+(e-Sl)*(1-Math.exp(-t*4.5)),ua.draw(Sl,r/1e3)});ua&&new ResizeObserver(()=>{ua.resize(),ua.draw(Sl,performance.now()/1e3)}).observe(en("#mountain"));de.create({trigger:".take",start:"top 70px",end:"max",onToggle:r=>en(".top").classList.toggle("solid",r.isActive)});function nE(r,t){if(r.open)return;r.showModal();let e=en("h2",r);e.tabIndex=-1,e.focus({preventScroll:!0}),Al++,ti&&ti.quiet(!0),Kh.classList.add("lock"),gt.fromTo(r,{"--b":0},{"--b":1,duration:.35}),t()}function iE(r,t,e){if(!r.open||r.closing)return;r.closing=!0;let n=()=>{r.closing=!1,r.close(),Al--,Al||(Kh.classList.remove("lock"),ti&&ti.quiet(!1)),e&&e()};gt.to(r,{"--b":0,duration:.3}),t(n)}var My={camp:{in:()=>gt.fromTo("#camp .card",{y:innerHeight*.5,autoAlpha:0},{y:0,autoAlpha:1,duration:.6,ease:"power4.out"}),out:r=>gt.to("#camp .card",{y:innerHeight*.4,autoAlpha:0,duration:.3,ease:"power2.in",onComplete:r})},...Object.fromEntries(["base","camp1","high","summit","home","out","journal"].map(r=>[r,{in:()=>gt.fromTo(`#${r} .sheet`,{clipPath:"inset(100% 0% 0% 0% round 40px)"},{clipPath:"inset(0% 0% 0% 0% round 0px)",duration:.75,ease:"power4.inOut"}),out:t=>gt.to(`#${r} .sheet`,{clipPath:"inset(100% 0% 0% 0% round 40px)",duration:.55,ease:"power3.inOut",onComplete:t})}])),story:{in:()=>gt.fromTo("#story .card",{y:innerHeight*.5,autoAlpha:0},{y:0,autoAlpha:1,duration:.6,ease:"power4.out"}),out:r=>gt.to("#story .card",{y:innerHeight*.4,autoAlpha:0,duration:.3,ease:"power2.in",onComplete:r})},reveal:{in:()=>{gt.timeline().fromTo(".rv",{autoAlpha:0},{autoAlpha:1,duration:.5}).fromTo(".sun",{scale:.05,autoAlpha:0},{scale:1,autoAlpha:1,duration:1.8,ease:"power2.out"},.1).fromTo(".rv > :not(.sun)",{y:36,autoAlpha:0},{y:0,autoAlpha:1,duration:.9,stagger:.16,ease:"power3.out"},.45)},out:r=>gt.to(".rv",{autoAlpha:0,duration:.35,onComplete:r})}},wy=r=>nE(en("#"+r),My[r].in),El=(r,t)=>iE(en("#"+r),My[r].out,t),Pi=my({pop:wy,shut:El,go:by,still:da});fa("dialog").forEach(r=>{r.addEventListener("cancel",t=>{t.preventDefault(),El(r.id)}),r.addEventListener("click",t=>{t.target===r&&El(r.id)}),fa("[data-close]",r).forEach(t=>t.addEventListener("click",()=>El(r.id)))});var Sy=0;function Ty(r){Sy=r;let[t,e,n,i,s,o,a]=yy[r];en("#campT").textContent=t,en("#campT").classList.toggle("long",t.length>9),en("#campI").src=`/climb/img/${e}.webp`,en("#campD").textContent=n,en("#campA").textContent=i,en("#campS").textContent=s;let l=document.createElement("cite");l.textContent=a,en("#campV").replaceChildren(o,l);let c=en("#campR"),h=jT[r];{let u=document.createElement("button");u.className="btn red",u.type="button",u.textContent=h[1],u.onclick=()=>El("camp",Pi[h[0]].open);let d=document.createElement("a");d.className="btn",d.href=`/climb/${h[2]}.pdf`,d.download="",d.textContent="Print booklet",c.replaceChildren(u,d)}en('[data-step="-1"]').disabled=r===0,en('[data-step="1"]').disabled=r===5,en('[data-step="1"]').textContent=r>2?"Next":"Camp above",en('[data-step="-1"]').textContent=r>3?"Before this":"Camp below"}fa("[data-step]").forEach(r=>r.onclick=()=>{let t=+r.dataset.step,e=["#campI","#campT","#campD","#camp dl","#campV","#campR"];gt.timeline().to(e,{y:22*t,autoAlpha:0,duration:.2,ease:"power2.in"}).call(()=>{Ty(Sy+t),en("#camp .card").scrollTop=0}).fromTo(e,{y:-30*t,autoAlpha:0},{y:0,autoAlpha:1,duration:.45,stagger:.05,ease:"power3.out"})});yy.forEach(([r,t,,,e],n)=>{let i=document.createElement("button");i.type="button",i.dataset.camp=n,i.innerHTML=`<img src="/climb/img/${t}.webp" alt="" width="528" height="816" loading="lazy">${r}<small>${Pi.state(n)}</small>`,en("#books").append(i)});de.create({trigger:"#books",start:"top 88%",once:!0,onEnter:()=>gt.from("#books button",{y:60,autoAlpha:0,duration:.8,stagger:.09,ease:"power3.out"})});document.addEventListener("click",r=>{if(r.target.closest("[data-sound]"))return QT(!jp);let t=r.target.closest("[data-go],[data-camp],[data-open]");t&&(t.dataset.go?by(+t.dataset.go):t.dataset.camp?(Ty(+t.dataset.camp),wy("camp")):Pi[t.dataset.open].open())});if(Pi.last){let r=en("#resume");r.hidden=!1,r.onclick=()=>Pi.last.open()}({"#base-camp":Pi.base,"#camp-one":Pi.camp1,"#high-camp":Pi.high,"#summit":Pi.summit,"#way-home":Pi.home,"#outward":Pi.out,"#journal":Pi.journal})[location.hash]?.open();
/*! For license information please see climb.js.LEGAL.txt */
