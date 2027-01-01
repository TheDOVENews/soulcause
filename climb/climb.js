function er(r){if(r===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return r}function rm(r,t){r.prototype=Object.create(t.prototype),r.prototype.constructor=r,r.__proto__=t}var ii={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},_a={duration:.5,overwrite:!1,delay:0},cu,Mn,He,vi=1e8,Pe=1/vi,eu=Math.PI*2,Rx=eu/4,Px=0,sm=Math.sqrt,Ix=Math.cos,Dx=Math.sin,un=function(t){return typeof t=="string"},Qe=function(t){return typeof t=="function"},ir=function(t){return typeof t=="number"},Fl=function(t){return typeof t>"u"},Hi=function(t){return typeof t=="object"},ni=function(t){return t!==!1},hu=function(){return typeof window<"u"},El=function(t){return Qe(t)||un(t)},om=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},An=Array.isArray,Lx=/random\([^)]+\)/g,Ux=/,\s*/g,Jp=/(?:-?\.?\d|\.)+/gi,uu=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,gs=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,$h=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,fu=/[+-]=-?[.\d]+/,Nx=/[^,'"\[\]\s]+/gi,Ox=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,$e,zi,nu,du,hi={},Pl={},am,lm=function(t){return(Pl=eo(t,hi))&&Cn},Bl=function(t,e){return console.warn("Invalid property",t,"set to",e,"Missing plugin? gsap.registerPlugin()")},xa=function(t,e){return!e&&console.warn(t)},cm=function(t,e){return t&&(hi[t]=e)&&Pl&&(Pl[t]=e)||hi},ya=function(){return 0},Fx={suppressEvents:!0,isStart:!0,kill:!1},Al={suppressEvents:!0,kill:!1},Bx={suppressEvents:!0},pu={},Nr=[],iu={},hm,ti={},Zh={},Kp=30,Cl=[],mu="",gu=function(t){var e=t[0],n,i;if(Hi(e)||Qe(e)||(t=[t]),!(n=(e._gsap||{}).harness)){for(i=Cl.length;i--&&!Cl[i].targetTest(e););n=Cl[i]}for(i=t.length;i--;)t[i]&&(t[i]._gsap||(t[i]._gsap=new vu(t[i],n)))||t.splice(i,1);return t},Or=function(t){return t._gsap||gu(Mi(t))[0]._gsap},_u=function(t,e,n){return(n=t[e])&&Qe(n)?t[e]():Fl(n)&&t.getAttribute&&t.getAttribute(e)||n},Hn=function(t,e){return(t=t.split(",")).forEach(e)||t},je=function(t){return Math.round(t*1e5)/1e5||0},qe=function(t){return Math.round(t*1e7)/1e7||0},_s=function(t,e){var n=e.charAt(0),i=parseFloat(e.substr(2));return t=parseFloat(t),n==="+"?t+i:n==="-"?t-i:n==="*"?t*i:t/i},kx=function(t,e){for(var n=e.length,i=0;t.indexOf(e[i])<0&&++i<n;);return i<n},Il=function(){var t=Nr.length,e=Nr.slice(0),n,i;for(iu={},Nr.length=0,n=0;n<t;n++)i=e[n],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},xu=function(t){return!!(t._initted||t._startAt||t.add)},um=function(t,e,n,i){Nr.length&&!Mn&&Il(),t.render(e,n,i||!!(Mn&&e<0&&xu(t))),Nr.length&&!Mn&&Il()},fm=function(t){var e=parseFloat(t);return(e||e===0)&&(t+"").match(Nx).length<2?e:un(t)?t.trim():t},dm=function(t){return t},ui=function(t,e){for(var n in e)n in t||(t[n]=e[n]);return t},zx=function(t){return function(e,n){for(var i in n)i in e||i==="duration"&&t||i==="ease"||(e[i]=n[i])}},eo=function(t,e){for(var n in e)t[n]=e[n];return t},Qp=function r(t,e){for(var n in e)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(t[n]=Hi(e[n])?r(t[n]||(t[n]={}),e[n]):e[n]);return t},Dl=function(t,e){var n={},i;for(i in t)i in e||(n[i]=t[i]);return n},pa=function(t){var e=t.parent||$e,n=t.keyframes?zx(An(t.keyframes)):ui;if(ni(t.inherit))for(;e;)n(t,e.vars.defaults),e=e.parent||e._dp;return t},Vx=function(t,e){for(var n=t.length,i=n===e.length;i&&n--&&t[n]===e[n];);return n<0},pm=function(t,e,n,i,s){n===void 0&&(n="_first"),i===void 0&&(i="_last");var o=t[i],a;if(s)for(a=e[s];o&&o[s]>a;)o=o._prev;return o?(e._next=o._next,o._next=e):(e._next=t[n],t[n]=e),e._next?e._next._prev=e:t[i]=e,e._prev=o,e.parent=e._dp=t,e},kl=function(t,e,n,i){n===void 0&&(n="_first"),i===void 0&&(i="_last");var s=e._prev,o=e._next;s?s._next=o:t[n]===e&&(t[n]=o),o?o._prev=s:t[i]===e&&(t[i]=s),e._next=e._prev=e.parent=null},Fr=function(t,e){t.parent&&(!e||t.parent.autoRemoveChildren)&&t.parent.remove&&t.parent.remove(t),t._act=0},ds=function(t,e){if(t&&(!e||e._end>t._dur||e._start<0))for(var n=t;n;)n._dirty=1,n=n.parent;return t},Hx=function(t){for(var e=t.parent;e&&e.parent;)e._dirty=1,e.totalDuration(),e=e.parent;return t},ru=function(t,e,n,i){return t._startAt&&(Mn?t._startAt.revert(Al):t.vars.immediateRender&&!t.vars.autoRevert||t._startAt.render(e,!0,i))},Gx=function r(t){return!t||t._ts&&r(t.parent)},jp=function(t){return t._repeat?no(t._tTime,t=t.duration()+t._rDelay)*t:0},no=function(t,e){var n=Math.floor(t=qe(t/e));return t&&n===t?n-1:n},Ll=function(t,e){return(t-e._start)*e._ts+(e._ts>=0?0:e._dirty?e.totalDuration():e._tDur)},zl=function(t){return t._end=qe(t._start+(t._tDur/Math.abs(t._ts||t._rts||Pe)||0))},Vl=function(t,e){var n=t._dp;return n&&n.smoothChildTiming&&t._ts&&(t._start=qe(n._time-(t._ts>0?e/t._ts:((t._dirty?t.totalDuration():t._tDur)-e)/-t._ts)),zl(t),n._dirty||ds(n,t)),t},mm=function(t,e){var n;if((e._time||!e._dur&&e._initted||e._start<t._time&&(e._dur||!e.add))&&(n=Ll(t.rawTime(),e),(!e._dur||Sa(0,e.totalDuration(),n)-e._tTime>Pe)&&e.render(n,!0)),ds(t,e)._dp&&t._initted&&t._time>=t._dur&&t._ts){if(t._dur<t.duration())for(n=t;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;t._zTime=-Pe}},Vi=function(t,e,n,i){return e.parent&&Fr(e),e._start=qe((ir(n)?n:!n&&Ul(e)&&(!t._last||t._last._start>=t._time)?t._last?t._last._start:t._time:n||t!==$e?yi(t,n,e):t._time)+e._delay),e._end=qe(e._start+(e.totalDuration()/Math.abs(e.timeScale())||0)),pm(t,e,"_first","_last",t._sort?"_start":0),Ul(e)||(t._recent=e),i||mm(t,e),t._ts<0&&Vl(t,t._tTime),t},gm=function(t,e){return(hi.ScrollTrigger||Bl("scrollTrigger",e))&&hi.ScrollTrigger.create(e,t)},_m=function(t,e,n,i,s){if(Su(t,e,s),!t._initted)return 1;if(!n&&t._pt&&!Mn&&(t._dur&&t.vars.lazy!==!1||!t._dur&&t.vars.lazy)&&hm!==ei.frame)return Nr.push(t),t._lazy=[s,i],1},Wx=function r(t){var e=t.parent;return e&&e._ts&&e._initted&&!e._lock&&(e.rawTime()<0||r(e))},Ul=function(t){var e=t.data;return e==="isFromStart"||e==="isStart"},Xx=function(t,e,n,i){var s=t.ratio,o=e<0||!e&&(!t._start&&Wx(t)&&!(!t._initted&&Ul(t))||(t._ts<0||t._dp._ts<0)&&!Ul(t))?0:1,a=t._rDelay,l=0,c,h,u;if(a&&t._repeat&&(l=Sa(0,t._tDur,e),h=no(l,a),t._yoyo&&h&1&&(o=1-o),h!==no(t._tTime,a)&&(s=1-o,t.vars.repeatRefresh&&t._initted&&t.invalidate())),o!==s||Mn||i||t._zTime===Pe||!e&&t._zTime){if(!t._initted&&_m(t,e,i,n,l))return;for(u=t._zTime,t._zTime=e||(n?Pe:0),n||(n=e&&!u),t.ratio=o,t._from&&(o=1-o),t._time=0,t._tTime=l,c=t._pt;c;)c.r(o,c.d),c=c._next;e<0&&ru(t,e,n,!0),t._onUpdate&&!n&&ci(t,"onUpdate"),l&&t._repeat&&!n&&t.parent&&ci(t,"onRepeat"),(e>=t._tDur||e<0)&&t.ratio===o&&(o&&Fr(t,1),!n&&!Mn&&(ci(t,o?"onComplete":"onReverseComplete",!0),t._prom&&t._prom()))}else t._zTime||(t._zTime=e)},Yx=function(t,e,n){var i;if(n>e)for(i=t._first;i&&i._start<=n;){if(i.data==="isPause"&&i._start>e)return i;i=i._next}else for(i=t._last;i&&i._start>=n;){if(i.data==="isPause"&&i._start<e)return i;i=i._prev}},io=function(t,e,n,i){var s=t._repeat,o=qe(e)||0,a=t._tTime/t._tDur;return a&&!i&&(t._time*=o/t._dur),t._dur=o,t._tDur=s?s<0?1e10:qe(o*(s+1)+t._rDelay*s):o,a>0&&!i&&Vl(t,t._tTime=t._tDur*a),t.parent&&zl(t),n||ds(t.parent,t),t},tm=function(t){return t instanceof En?ds(t):io(t,t._dur)},qx={_start:0,endTime:ya,totalDuration:ya},yi=function r(t,e,n){var i=t.labels,s=t._recent||qx,o=t.duration()>=vi?s.endTime(!1):t._dur,a,l,c;return un(e)&&(isNaN(e)||e in i)?(l=e.charAt(0),c=e.substr(-1)==="%",a=e.indexOf("="),l==="<"||l===">"?(a>=0&&(e=e.replace(/=/,"")),(l==="<"?s._start:s.endTime(s._repeat>=0))+(parseFloat(e.substr(1))||0)*(c?(a<0?s:n).totalDuration()/100:1)):a<0?(e in i||(i[e]=o),i[e]):(l=parseFloat(e.charAt(a-1)+e.substr(a+1)),c&&n&&(l=l/100*(An(n)?n[0]:n).totalDuration()),a>1?r(t,e.substr(0,a-1),n)+l:o+l)):e==null?o:+e},ma=function(t,e,n){var i=ir(e[1]),s=(i?2:1)+(t<2?0:1),o=e[s],a,l;if(i&&(o.duration=e[1]),o.parent=n,t){for(a=o,l=n;l&&!("immediateRender"in a);)a=l.vars.defaults||{},l=ni(l.vars.inherit)&&l.parent;o.immediateRender=ni(a.immediateRender),t<2?o.runBackwards=1:o.startAt=e[s-1]}return new en(e[0],o,e[s+1])},Br=function(t,e){return t||t===0?e(t):e},Sa=function(t,e,n){return n<t?t:n>e?e:n},bn=function(t,e){return!un(t)||!(e=Ox.exec(t))?"":e[1]},$x=function(t,e,n){return Br(n,function(i){return Sa(t,e,i)})},su=[].slice,xm=function(t,e){return t&&Hi(t)&&"length"in t&&(!e&&!t.length||t.length-1 in t&&Hi(t[0]))&&!t.nodeType&&t!==zi},Zx=function(t,e,n){return n===void 0&&(n=[]),t.forEach(function(i){var s;return un(i)&&!e||xm(i,1)?(s=n).push.apply(s,Mi(i)):n.push(i)})||n},Mi=function(t,e,n){return He&&!e&&He.selector?He.selector(t):un(t)&&!n&&(nu||!ro())?su.call((e||du).querySelectorAll(t),0):An(t)?Zx(t,n):xm(t)?su.call(t,0):t?[t]:[]},ou=function(t){return t=Mi(t)[0]||xa("Invalid scope")||{},function(e){var n=t.current||t.nativeElement||t;return Mi(e,n.querySelectorAll?n:n===t?xa("Invalid scope")||du.createElement("div"):t)}},ym=function(t){return t.sort(function(){return .5-Math.random()})},vm=function(t){if(Qe(t))return t;var e=Hi(t)?t:{each:t},n=ps(e.ease),i=e.from||0,s=parseFloat(e.base)||0,o={},a=i>0&&i<1,l=isNaN(i)||a,c=e.axis,h=i,u=i;return un(i)?h=u={center:.5,edges:.5,end:1}[i]||0:!a&&l&&(h=i[0],u=i[1]),function(d,f,g){var _=(g||e).length,m=o[_],p,b,v,x,A,E,T,P,M;if(!m){if(M=e.grid==="auto"?0:(e.grid||[1,vi])[1],!M){for(T=-vi;T<(T=g[M++].getBoundingClientRect().left)&&M<_;);M<_&&M--}for(m=o[_]=[],p=l?Math.min(M,_)*h-.5:i%M,b=M===vi?0:l?_*u/M-.5:i/M|0,T=0,P=vi,E=0;E<_;E++)v=E%M-p,x=b-(E/M|0),m[E]=A=c?Math.abs(c==="y"?x:v):sm(v*v+x*x),A>T&&(T=A),A<P&&(P=A);i==="random"&&ym(m),m.max=T-P,m.min=P,m.v=_=(parseFloat(e.amount)||parseFloat(e.each)*(M>_?_-1:c?c==="y"?_/M:M:Math.max(M,_/M))||0)*(i==="edges"?-1:1),m.b=_<0?s-_:s,m.u=bn(e.amount||e.each)||0,n=n&&_<0?ly(n):n}return _=(m[d]-m.min)/m.max||0,qe(m.b+(n?n(_):_)*m.v)+m.u}},au=function(t){var e=Math.pow(10,((t+"").split(".")[1]||"").length);return function(n){var i=qe(Math.round(parseFloat(n)/t)*t*e);return(i-i%1)/e+(ir(n)?0:bn(n))}},Mm=function(t,e){var n=An(t),i,s;return!n&&Hi(t)&&(i=n=t.radius||vi,t.values?(t=Mi(t.values),(s=!ir(t[0]))&&(i*=i)):t=au(t.increment)),Br(e,n?Qe(t)?function(o){return s=t(o),Math.abs(s-o)<=i?s:o}:function(o){for(var a=parseFloat(s?o.x:o),l=parseFloat(s?o.y:0),c=vi,h=0,u=t.length,d,f;u--;)s?(d=t[u].x-a,f=t[u].y-l,d=d*d+f*f):d=Math.abs(t[u]-a),d<c&&(c=d,h=u);return h=!i||c<=i?t[h]:o,s||h===o||ir(o)?h:h+bn(o)}:au(t))},bm=function(t,e,n,i){return Br(An(t)?!e:n===!0?!!(n=0):!i,function(){return An(t)?t[~~(Math.random()*t.length)]:(n=n||1e-5)&&(i=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((t-n/2+Math.random()*(e-t+n*.99))/n)*n*i)/i})},Jx=function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];return function(i){return e.reduce(function(s,o){return o(s)},i)}},Kx=function(t,e){return function(n){return t(parseFloat(n))+(e||bn(n))}},Qx=function(t,e,n){return wm(t,e,0,1,n)},Sm=function(t,e,n){return Br(n,function(i){return t[~~e(i)]})},jx=function r(t,e,n){var i=e-t;return An(t)?Sm(t,r(0,t.length),e):Br(n,function(s){return(i+(s-t)%i)%i+t})},ty=function r(t,e,n){var i=e-t,s=i*2;return An(t)?Sm(t,r(0,t.length-1),e):Br(n,function(o){return o=(s+(o-t)%s)%s||0,t+(o>i?s-o:o)})},so=function(t){return t.replace(Lx,function(e){var n=e.indexOf("[")+1,i=e.substring(n||7,n?e.indexOf("]"):e.length-1).split(Ux);return bm(n?i:+i[0],n?0:+i[1],+i[2]||1e-5)})},wm=function(t,e,n,i,s){var o=e-t,a=i-n;return Br(s,function(l){return n+((l-t)/o*a||0)})},ey=function r(t,e,n,i){var s=isNaN(t+e)?0:function(f){return(1-f)*t+f*e};if(!s){var o=un(t),a={},l,c,h,u,d;if(n===!0&&(i=1)&&(n=null),o)t={p:t},e={p:e};else if(An(t)&&!An(e)){for(h=[],u=t.length,d=u-2,c=1;c<u;c++)h.push(r(t[c-1],t[c]));u--,s=function(g){g*=u;var _=Math.min(d,~~g);return h[_](g-_)},n=e}else i||(t=eo(An(t)?[]:{},t));if(!h){for(l in e)Mu.call(a,t,l,"get",e[l]);s=function(g){return Eu(g,a)||(o?t.p:t)}}}return Br(n,s)},em=function(t,e,n){var i=t.labels,s=vi,o,a,l;for(o in i)a=i[o]-e,a<0==!!n&&a&&s>(a=Math.abs(a))&&(l=o,s=a);return l},ci=function(t,e,n){var i=t.vars,s=i[e],o=He,a=t._ctx,l,c,h;if(s)return l=i[e+"Params"],c=i.callbackScope||t,n&&Nr.length&&Il(),a&&(He=a),h=l?s.apply(c,l):s.call(c),He=o,h},fa=function(t){return Fr(t),t.scrollTrigger&&t.scrollTrigger.kill(!!Mn),t.progress()<1&&ci(t,"onInterrupt"),t},to,Tm=[],Em=function(t){if(t)if(t=!t.name&&t.default||t,hu()||t.headless){var e=t.name,n=Qe(t),i=e&&!n&&t.init?function(){this._props=[]}:t,s={init:ya,render:Eu,add:Mu,kill:xy,modifier:_y,rawVars:0},o={targetTest:0,get:0,getSetter:Hl,aliases:{},register:0};if(ro(),t!==i){if(ti[e])return;ui(i,ui(Dl(t,s),o)),eo(i.prototype,eo(s,Dl(t,o))),ti[i.prop=e]=i,t.targetTest&&(Cl.push(i),pu[e]=1),e=(e==="css"?"CSS":e.charAt(0).toUpperCase()+e.substr(1))+"Plugin"}cm(e,i),t.register&&t.register(Cn,i,Gn)}else Tm.push(t)},Oe=255,da={aqua:[0,Oe,Oe],lime:[0,Oe,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Oe],navy:[0,0,128],white:[Oe,Oe,Oe],olive:[128,128,0],yellow:[Oe,Oe,0],orange:[Oe,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Oe,0,0],pink:[Oe,192,203],cyan:[0,Oe,Oe],transparent:[Oe,Oe,Oe,0]},Jh=function(t,e,n){return t+=t<0?1:t>1?-1:0,(t*6<1?e+(n-e)*t*6:t<.5?n:t*3<2?e+(n-e)*(2/3-t)*6:e)*Oe+.5|0},Am=function(t,e,n){var i=t?ir(t)?[t>>16,t>>8&Oe,t&Oe]:0:da.black,s,o,a,l,c,h,u,d,f,g;if(!i){if(t.substr(-1)===","&&(t=t.substr(0,t.length-1)),da[t])i=da[t];else if(t.charAt(0)==="#"){if(t.length<6&&(s=t.charAt(1),o=t.charAt(2),a=t.charAt(3),t="#"+s+s+o+o+a+a+(t.length===5?t.charAt(4)+t.charAt(4):"")),t.length===9)return i=parseInt(t.substr(1,6),16),[i>>16,i>>8&Oe,i&Oe,parseInt(t.substr(7),16)/255];t=parseInt(t.substr(1),16),i=[t>>16,t>>8&Oe,t&Oe]}else if(t.substr(0,3)==="hsl"){if(i=g=t.match(Jp),!e)l=+i[0]%360/360,c=+i[1]/100,h=+i[2]/100,o=h<=.5?h*(c+1):h+c-h*c,s=h*2-o,i.length>3&&(i[3]*=1),i[0]=Jh(l+1/3,s,o),i[1]=Jh(l,s,o),i[2]=Jh(l-1/3,s,o);else if(~t.indexOf("="))return i=t.match(uu),n&&i.length<4&&(i[3]=1),i}else i=t.match(Jp)||da.transparent;i=i.map(Number)}return e&&!g&&(s=i[0]/Oe,o=i[1]/Oe,a=i[2]/Oe,u=Math.max(s,o,a),d=Math.min(s,o,a),h=(u+d)/2,u===d?l=c=0:(f=u-d,c=h>.5?f/(2-u-d):f/(u+d),l=u===s?(o-a)/f+(o<a?6:0):u===o?(a-s)/f+2:(s-o)/f+4,l*=60),i[0]=~~(l+.5),i[1]=~~(c*100+.5),i[2]=~~(h*100+.5)),n&&i.length<4&&(i[3]=1),i},Cm=function(t){var e=[],n=[],i=-1;return t.split(nr).forEach(function(s){var o=s.match(gs)||[];e.push.apply(e,o),n.push(i+=o.length+1)}),e.c=n,e},nm=function(t,e,n){var i="",s=(t+i).match(nr),o=e?"hsla(":"rgba(",a=0,l,c,h,u;if(!s)return t;if(s=s.map(function(d){return(d=Am(d,e,1))&&o+(e?d[0]+","+d[1]+"%,"+d[2]+"%,"+d[3]:d.join(","))+")"}),n&&(h=Cm(t),l=n.c,l.join(i)!==h.c.join(i)))for(c=t.replace(nr,"1").split(gs),u=c.length-1;a<u;a++)i+=c[a]+(~l.indexOf(a)?s.shift()||o+"0,0,0,0)":(h.length?h:s.length?s:n).shift());if(!c)for(c=t.split(nr),u=c.length-1;a<u;a++)i+=c[a]+s[a];return i+c[u]},nr=(function(){var r="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",t;for(t in da)r+="|"+t+"\\b";return new RegExp(r+")","gi")})(),ny=/hsl[a]?\(/,yu=function(t){var e=t.join(" "),n;if(nr.lastIndex=0,nr.test(e))return n=ny.test(e),t[1]=nm(t[1],n),t[0]=nm(t[0],n,Cm(t[1])),!0},va,ei=(function(){var r=Date.now,t=500,e=33,n=r(),i=n,s=1e3/240,o=s,a=[],l,c,h,u,d,f,g=function _(m){var p=r()-i,b=m===!0,v,x,A,E;if((p>t||p<0)&&(n+=p-e),i+=p,A=i-n,v=A-o,(v>0||b)&&(E=++u.frame,d=A-u.time*1e3,u.time=A=A/1e3,o+=v+(v>=s?0:s-v),x=1),b||(l=c(_)),x)for(f=0;f<a.length;f++)a[f](A,d,E,m)};return u={time:0,frame:0,tick:function(){g(!0)},deltaRatio:function(m){return d/(1e3/(m||60))},wake:function(){am&&(!nu&&hu()&&(zi=nu=window,du=zi.document||{},hi.gsap=Cn,(zi.gsapVersions||(zi.gsapVersions=[])).push(Cn.version),lm(Pl||zi.GreenSockGlobals||!zi.gsap&&zi||{}),Tm.forEach(Em)),h=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&u.sleep(),c=h||function(m){return setTimeout(m,o-u.time*1e3+1|0)},va=1,g(2))},sleep:function(){(h?cancelAnimationFrame:clearTimeout)(l),va=0,c=ya},lagSmoothing:function(m,p){t=m||1/0,e=Math.min(p||33,t)},fps:function(m){s=1e3/(m||240),o=u.time*1e3+s},add:function(m,p,b){var v=p?function(x,A,E,T){m(x,A,E,T),u.remove(v)}:m;return u.remove(m),a[b?"unshift":"push"](v),ro(),v},remove:function(m,p){~(p=a.indexOf(m))&&a.splice(p,1)&&f>=p&&f--},_listeners:a},u})(),ro=function(){return!va&&ei.wake()},_e={},iy=/^[\d.\-M][\d.\-,\s]/,ry=/["']/g,sy=function(t){for(var e={},n=t.substr(1,t.length-3).split(":"),i=n[0],s=1,o=n.length,a,l,c;s<o;s++)l=n[s],a=s!==o-1?l.lastIndexOf(","):l.length,c=l.substr(0,a),e[i]=isNaN(c)?c.replace(ry,"").trim():+c,i=l.substr(a+1).trim();return e},oy=function(t){var e=t.indexOf("(")+1,n=t.indexOf(")"),i=t.indexOf("(",e);return t.substring(e,~i&&i<n?t.indexOf(")",n+1):n)},ay=function(t){var e=(t+"").split("("),n=_e[e[0]];return n&&e.length>1&&n.config?n.config.apply(null,~t.indexOf("{")?[sy(e[1])]:oy(t).split(",").map(fm)):_e._CE&&iy.test(t)?_e._CE("",t):n},ly=function(t){return function(e){return 1-t(1-e)}},ps=function(t,e){return t&&(Qe(t)?t:_e[t]||ay(t))||e},xs=function(t,e,n,i){n===void 0&&(n=function(l){return 1-e(1-l)}),i===void 0&&(i=function(l){return l<.5?e(l*2)/2:1-e((1-l)*2)/2});var s={easeIn:e,easeOut:n,easeInOut:i},o;return Hn(t,function(a){_e[a]=hi[a]=s,_e[o=a.toLowerCase()]=n;for(var l in s)_e[o+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=_e[a+"."+l]=s[l]}),s},Rm=function(t){return function(e){return e<.5?(1-t(1-e*2))/2:.5+t((e-.5)*2)/2}},Kh=function r(t,e,n){var i=e>=1?e:1,s=(n||(t?.3:.45))/(e<1?e:1),o=s/eu*(Math.asin(1/i)||0),a=function(h){return h===1?1:i*Math.pow(2,-10*h)*Dx((h-o)*s)+1},l=t==="out"?a:t==="in"?function(c){return 1-a(1-c)}:Rm(a);return s=eu/s,l.config=function(c,h){return r(t,c,h)},l},Qh=function r(t,e){e===void 0&&(e=1.70158);var n=function(o){return o?--o*o*((e+1)*o+e)+1:0},i=t==="out"?n:t==="in"?function(s){return 1-n(1-s)}:Rm(n);return i.config=function(s){return r(t,s)},i};Hn("Linear,Quad,Cubic,Quart,Quint,Strong",function(r,t){var e=t<5?t+1:t;xs(r+",Power"+(e-1),t?function(n){return Math.pow(n,e)}:function(n){return n},function(n){return 1-Math.pow(1-n,e)},function(n){return n<.5?Math.pow(n*2,e)/2:1-Math.pow((1-n)*2,e)/2})});_e.Linear.easeNone=_e.none=_e.Linear.easeIn;xs("Elastic",Kh("in"),Kh("out"),Kh());(function(r,t){var e=1/t,n=2*e,i=2.5*e,s=function(a){return a<e?r*a*a:a<n?r*Math.pow(a-1.5/t,2)+.75:a<i?r*(a-=2.25/t)*a+.9375:r*Math.pow(a-2.625/t,2)+.984375};xs("Bounce",function(o){return 1-s(1-o)},s)})(7.5625,2.75);xs("Expo",function(r){return Math.pow(2,10*(r-1))*r+r*r*r*r*r*r*(1-r)});xs("Circ",function(r){return-(sm(1-r*r)-1)});xs("Sine",function(r){return r===1?1:-Ix(r*Rx)+1});xs("Back",Qh("in"),Qh("out"),Qh());_e.SteppedEase=_e.steps=hi.SteppedEase={config:function(t,e){t===void 0&&(t=1);var n=1/t,i=t+(e?0:1),s=e?1:0,o=1-Pe;return function(a){return((i*Sa(0,o,a)|0)+s)*n}}};_a.ease=_e["quad.out"];Hn("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(r){return mu+=r+","+r+"Params,"});var vu=function(t,e){this.id=Px++,t._gsap=this,this.target=t,this.harness=e,this.get=e?e.get:_u,this.set=e?e.getSetter:Hl},Ma=(function(){function r(e){this.vars=e,this._delay=+e.delay||0,(this._repeat=e.repeat===1/0?-2:e.repeat||0)&&(this._rDelay=e.repeatDelay||0,this._yoyo=!!e.yoyo||!!e.yoyoEase),this._ts=1,io(this,+e.duration,1,1),this.data=e.data,He&&(this._ctx=He,He.data.push(this)),va||ei.wake()}var t=r.prototype;return t.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},t.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},t.totalDuration=function(n){return arguments.length?(this._dirty=0,io(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(n,i){if(ro(),!arguments.length)return this._tTime;var s=this._dp;if(s&&s.smoothChildTiming&&this._ts){for(Vl(this,n),!s._dp||s.parent||mm(s,this);s&&s.parent;)s.parent._time!==s._start+(s._ts>=0?s._tTime/s._ts:(s.totalDuration()-s._tTime)/-s._ts)&&s.totalTime(s._tTime,!0),s=s.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&Vi(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===Pe||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),um(this,n,i)),this},t.time=function(n,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+jp(this))%(this._dur+this._rDelay)||(n?this._dur:0),i):this._time},t.totalProgress=function(n,i){return arguments.length?this.totalTime(this.totalDuration()*n,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},t.progress=function(n,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+jp(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},t.iteration=function(n,i){var s=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*s,i):this._repeat?no(this._tTime,s)+1:1},t.timeScale=function(n,i){if(!arguments.length)return this._rts===-Pe?0:this._rts;if(this._rts===n)return this;var s=this.parent&&this._ts?Ll(this.parent._time,this):this._tTime,o=this._rts<0;this._rts=+n||0,this._ts=this._ps||n===-Pe?0:this._rts;var a=this.totalDuration();return(o!==this._rts<0||s>0&&s<a)&&this.totalTime(Sa(-Math.abs(this._delay),a,s),i!==!1),zl(this),Hx(this)},t.paused=function(n){if(!arguments.length)return this._ps;if(this._ps!==n)if(this._ps=n,n)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{ro(),this._ts=this._rts;var i=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,s=this.progress()===1&&Math.abs(this._zTime)!==Pe,o;if(s)for(this._tTime-=Pe,o=this._first;o;){if(!o._dur&&o._zTime<0&&o._ts&&o._start<=i+Pe){s=!1;break}o=o._next}this.totalTime(i,s)}return this},t.startTime=function(n){if(arguments.length){this._start=qe(n);var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&Vi(i,this,this._start-this._delay),this}return this._start},t.endTime=function(n){return this._start+(ni(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(n){var i=this.parent||this._dp;return i?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Ll(i.rawTime(n),this):this._tTime:this._tTime},t.revert=function(n){n===void 0&&(n=Bx);var i=Mn;return Mn=n,xu(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),Mn=i,this},t.globalTime=function(n){for(var i=this,s=arguments.length?n:i.rawTime();i;)s=i._start+s/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(n):s},t.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,tm(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(n){if(arguments.length){var i=this._time;return this._rDelay=n,tm(this),i?this.time(i):this}return this._rDelay},t.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},t.seek=function(n,i){return this.totalTime(yi(this,n),ni(i))},t.restart=function(n,i){return this.play().totalTime(n?-this._delay:0,ni(i)),this._dur||(this._zTime=-Pe),this},t.play=function(n,i){return n!=null&&this.seek(n,i),this.reversed(!1).paused(!1)},t.reverse=function(n,i){return n!=null&&this.seek(n||this.totalDuration(),i),this.reversed(!0).paused(!1)},t.pause=function(n,i){return n!=null&&this.seek(n,i),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-Pe:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-Pe,this},t.isActive=function(){var n=this.parent||this._dp,i=this._start,s;return!!(!n||this._ts&&this._initted&&n.isActive()&&(s=n.rawTime(!0))>=i&&s<this.endTime(!0)-Pe)},t.eventCallback=function(n,i,s){var o=this.vars;return arguments.length>1?(i?(o[n]=i,s&&(o[n+"Params"]=s),n==="onUpdate"&&(this._onUpdate=i)):delete o[n],this):o[n]},t.then=function(n){var i=this,s=i._prom;return new Promise(function(o){var a=Qe(n)?n:dm,l=function(){var h=i.then;i.then=null,s&&s(),Qe(a)&&(a=a(i))&&(a.then||a===i)&&(i.then=h),o(a),i.then=h};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?l():i._prom=l})},t.kill=function(){fa(this)},r})();ui(Ma.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-Pe,_prom:0,_ps:!1,_rts:1});var En=(function(r){rm(t,r);function t(n,i){var s;return n===void 0&&(n={}),s=r.call(this,n)||this,s.labels={},s.smoothChildTiming=!!n.smoothChildTiming,s.autoRemoveChildren=!!n.autoRemoveChildren,s._sort=ni(n.sortChildren),$e&&Vi(n.parent||$e,er(s),i),n.reversed&&s.reverse(),n.paused&&s.paused(!0),n.scrollTrigger&&gm(er(s),n.scrollTrigger),s}var e=t.prototype;return e.to=function(i,s,o){return ma(0,arguments,this),this},e.from=function(i,s,o){return ma(1,arguments,this),this},e.fromTo=function(i,s,o,a){return ma(2,arguments,this),this},e.set=function(i,s,o){return s.duration=0,s.parent=this,pa(s).repeatDelay||(s.repeat=0),s.immediateRender=!!s.immediateRender,new en(i,s,yi(this,o),1),this},e.call=function(i,s,o){return Vi(this,en.delayedCall(0,i,s),o)},e.staggerTo=function(i,s,o,a,l,c,h){return o.duration=s,o.stagger=o.stagger||a,o.onComplete=c,o.onCompleteParams=h,o.parent=this,new en(i,o,yi(this,l)),this},e.staggerFrom=function(i,s,o,a,l,c,h){return o.runBackwards=1,pa(o).immediateRender=ni(o.immediateRender),this.staggerTo(i,s,o,a,l,c,h)},e.staggerFromTo=function(i,s,o,a,l,c,h,u){return a.startAt=o,pa(a).immediateRender=ni(a.immediateRender),this.staggerTo(i,s,a,l,c,h,u)},e.render=function(i,s,o){var a=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,h=i<=0?0:qe(i),u=this._zTime<0!=i<0&&(this._initted||!c),d,f,g,_,m,p,b,v,x,A,E,T;if(this!==$e&&h>l&&i>=0&&(h=l),h!==this._tTime||o||u){if(a!==this._time&&c&&(h+=this._time-a,i+=this._time-a),d=h,x=this._start,v=this._ts,p=!v,u&&(c||(a=this._zTime),(i||!s)&&(this._zTime=i)),this._repeat){if(E=this._yoyo,m=c+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(m*100+i,s,o);if(d=qe(h%m),h===l?(_=this._repeat,d=c):(A=qe(h/m),_=~~A,_&&_===A&&(d=c,_--),d>c&&(d=c)),A=no(this._tTime,m),!a&&this._tTime&&A!==_&&this._tTime-A*m-this._dur<=0&&(A=_),E&&_&1&&(d=c-d,T=1),_!==A&&!this._lock){var P=E&&A&1,M=P===(E&&_&1);if(_<A&&(P=!P),a=P?0:h%c?c:h,this._lock=1,this.render(a||(T?0:qe(_*m)),s,!c)._lock=0,this._tTime=h,!s&&this.parent&&ci(this,"onRepeat"),this.vars.repeatRefresh&&!T&&(this.invalidate()._lock=1,A=_),a&&a!==this._time||p!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,M&&(this._lock=2,a=P?c:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!T&&this.invalidate()),this._lock=0,!this._ts&&!p)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(b=Yx(this,qe(a),qe(d)),b&&(h-=d-(d=b._start))),this._tTime=h,this._time=d,this._act=!!v,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,a=0),!a&&h&&c&&!s&&!A&&(ci(this,"onStart"),this._tTime!==h))return this;if(d>=a&&i>=0)for(f=this._first;f;){if(g=f._next,(f._act||d>=f._start)&&f._ts&&b!==f){if(f.parent!==this)return this.render(i,s,o);if(f.render(f._ts>0?(d-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(d-f._start)*f._ts,s,o),d!==this._time||!this._ts&&!p){b=0,g&&(h+=this._zTime=-Pe);break}}f=g}else{f=this._last;for(var y=i<0?i:d;f;){if(g=f._prev,(f._act||y<=f._end)&&f._ts&&b!==f){if(f.parent!==this)return this.render(i,s,o);if(f.render(f._ts>0?(y-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(y-f._start)*f._ts,s,o||Mn&&xu(f)),d!==this._time||!this._ts&&!p){b=0,g&&(h+=this._zTime=y?-Pe:Pe);break}}f=g}}if(b&&!s&&(this.pause(),b.render(d>=a?0:-Pe)._zTime=d>=a?1:-1,this._ts))return this._start=x,zl(this),this.render(i,s,o);this._onUpdate&&!s&&ci(this,"onUpdate",!0),(h===l&&this._tTime>=this.totalDuration()||!h&&a)&&(x===this._start||Math.abs(v)!==Math.abs(this._ts))&&(this._lock||((i||!c)&&(h===l&&this._ts>0||!h&&this._ts<0)&&Fr(this,1),!s&&!(i<0&&!a)&&(h||a||!l)&&(ci(this,h===l&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(h<l&&this.timeScale()>0)&&this._prom())))}return this},e.add=function(i,s){var o=this;if(ir(s)||(s=yi(this,s,i)),!(i instanceof Ma)){if(An(i))return i.forEach(function(a){return o.add(a,s)}),this;if(un(i))return this.addLabel(i,s);if(Qe(i))i=en.delayedCall(0,i);else return this}return this!==i?Vi(this,i,s):this},e.getChildren=function(i,s,o,a){i===void 0&&(i=!0),s===void 0&&(s=!0),o===void 0&&(o=!0),a===void 0&&(a=-vi);for(var l=[],c=this._first;c;)c._start>=a&&(c instanceof en?s&&l.push(c):(o&&l.push(c),i&&l.push.apply(l,c.getChildren(!0,s,o)))),c=c._next;return l},e.getById=function(i){for(var s=this.getChildren(1,1,1),o=s.length;o--;)if(s[o].vars.id===i)return s[o]},e.remove=function(i){return un(i)?this.removeLabel(i):Qe(i)?this.killTweensOf(i):(i.parent===this&&kl(this,i),i===this._recent&&(this._recent=this._last),ds(this))},e.totalTime=function(i,s){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=qe(ei.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),r.prototype.totalTime.call(this,i,s),this._forcing=0,this):this._tTime},e.addLabel=function(i,s){return this.labels[i]=yi(this,s),this},e.removeLabel=function(i){return delete this.labels[i],this},e.addPause=function(i,s,o){var a=en.delayedCall(0,s||ya,o);return a.data="isPause",this._hasPause=1,Vi(this,a,yi(this,i))},e.removePause=function(i){var s=this._first;for(i=yi(this,i);s;)s._start===i&&s.data==="isPause"&&Fr(s),s=s._next},e.killTweensOf=function(i,s,o){for(var a=this.getTweensOf(i,o),l=a.length;l--;)Ur!==a[l]&&a[l].kill(i,s);return this},e.getTweensOf=function(i,s){for(var o=[],a=Mi(i),l=this._first,c=ir(s),h;l;)l instanceof en?kx(l._targets,a)&&(c?(!Ur||l._initted&&l._ts)&&l.globalTime(0)<=s&&l.globalTime(l.totalDuration())>s:!s||l.isActive())&&o.push(l):(h=l.getTweensOf(a,s)).length&&o.push.apply(o,h),l=l._next;return o},e.tweenTo=function(i,s){s=s||{};var o=this,a=yi(o,i),l=s,c=l.startAt,h=l.onStart,u=l.onStartParams,d=l.immediateRender,f,g=en.to(o,ui({ease:s.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale())||Pe,onStart:function(){if(o.pause(),!f){var m=s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale());g._dur!==m&&io(g,m,0,1).render(g._time,!0,!0),f=1}h&&h.apply(g,u||[])}},s));return d?g.render(0):g},e.tweenFromTo=function(i,s,o){return this.tweenTo(s,ui({startAt:{time:yi(this,i)}},o))},e.recent=function(){return this._recent},e.nextLabel=function(i){return i===void 0&&(i=this._time),em(this,yi(this,i))},e.previousLabel=function(i){return i===void 0&&(i=this._time),em(this,yi(this,i),1)},e.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+Pe)},e.shiftChildren=function(i,s,o){o===void 0&&(o=0);var a=this._first,l=this.labels,c;for(i=qe(i);a;)a._start>=o&&(a._start+=i,a._end+=i),a=a._next;if(s)for(c in l)l[c]>=o&&(l[c]+=i);return ds(this)},e.invalidate=function(i){var s=this._first;for(this._lock=0;s;)s.invalidate(i),s=s._next;return r.prototype.invalidate.call(this,i)},e.clear=function(i){i===void 0&&(i=!0);for(var s=this._first,o;s;)o=s._next,this.remove(s),s=o;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),ds(this)},e.totalDuration=function(i){var s=0,o=this,a=o._last,l=vi,c,h,u;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-i:i));if(o._dirty){for(u=o.parent;a;)c=a._prev,a._dirty&&a.totalDuration(),h=a._start,h>l&&o._sort&&a._ts&&!o._lock?(o._lock=1,Vi(o,a,h-a._delay,1)._lock=0):l=h,h<0&&a._ts&&(s-=h,(!u&&!o._dp||u&&u.smoothChildTiming)&&(o._start+=qe(h/o._ts),o._time-=h,o._tTime-=h),o.shiftChildren(-h,!1,-1/0),l=0),a._end>s&&a._ts&&(s=a._end),a=c;io(o,o===$e&&o._time>s?o._time:s,1,1),o._dirty=0}return o._tDur},t.updateRoot=function(i){if($e._ts&&(um($e,Ll(i,$e)),hm=ei.frame),ei.frame>=Kp){Kp+=ii.autoSleep||120;var s=$e._first;if((!s||!s._ts)&&ii.autoSleep&&ei._listeners.length<2){for(;s&&!s._ts;)s=s._next;s||ei.sleep()}}},t})(Ma);ui(En.prototype,{_lock:0,_hasPause:0,_forcing:0});var cy=function(t,e,n,i,s,o,a){var l=new Gn(this._pt,t,e,0,1,Tu,null,s),c=0,h=0,u,d,f,g,_,m,p,b;for(l.b=n,l.e=i,n+="",i+="",(p=~i.indexOf("random("))&&(i=so(i)),o&&(b=[n,i],o(b,t,e),n=b[0],i=b[1]),d=n.match($h)||[];u=$h.exec(i);)g=u[0],_=i.substring(c,u.index),f?f=(f+1)%5:_.substr(-5)==="rgba("&&(f=1),g!==d[h++]&&(m=parseFloat(d[h-1])||0,l._pt={_next:l._pt,p:_||h===1?_:",",s:m,c:g.charAt(1)==="="?_s(m,g)-m:parseFloat(g)-m,m:f&&f<4?Math.round:0},c=$h.lastIndex);return l.c=c<i.length?i.substring(c,i.length):"",l.fp=a,(fu.test(i)||p)&&(l.e=0),this._pt=l,l},Mu=function(t,e,n,i,s,o,a,l,c,h){Qe(i)&&(i=i(s||0,t,o));var u=t[e],d=n!=="get"?n:Qe(u)?c?t[e.indexOf("set")||!Qe(t["get"+e.substr(3)])?e:"get"+e.substr(3)](c):t[e]():u,f=Qe(u)?c?py:Im:wu,g;if(un(i)&&(~i.indexOf("random(")&&(i=so(i)),i.charAt(1)==="="&&(g=_s(d,i)+(bn(d)||0),(g||g===0)&&(i=g))),!h||d!==i||lu)return!isNaN(d*i)&&i!==""?(g=new Gn(this._pt,t,e,+d||0,i-(d||0),typeof u=="boolean"?gy:Dm,0,f),c&&(g.fp=c),a&&g.modifier(a,this,t),this._pt=g):(!u&&!(e in t)&&Bl(e,i),cy.call(this,t,e,d,i,f,l||ii.stringFilter,c))},hy=function(t,e,n,i,s){if(Qe(t)&&(t=ga(t,s,e,n,i)),!Hi(t)||t.style&&t.nodeType||An(t)||om(t))return un(t)?ga(t,s,e,n,i):t;var o={},a;for(a in t)o[a]=ga(t[a],s,e,n,i);return o},bu=function(t,e,n,i,s,o){var a,l,c,h;if(ti[t]&&(a=new ti[t]).init(s,a.rawVars?e[t]:hy(e[t],i,s,o,n),n,i,o)!==!1&&(n._pt=l=new Gn(n._pt,s,t,0,1,a.render,a,0,a.priority),n!==to))for(c=n._ptLookup[n._targets.indexOf(s)],h=a._props.length;h--;)c[a._props[h]]=l;return a},Ur,lu,Su=function r(t,e,n){var i=t.vars,s=i.ease,o=i.startAt,a=i.immediateRender,l=i.lazy,c=i.onUpdate,h=i.runBackwards,u=i.yoyoEase,d=i.keyframes,f=i.autoRevert,g=t._dur,_=t._startAt,m=t._targets,p=t.parent,b=p&&p.data==="nested"?p.vars.targets:m,v=t._overwrite==="auto"&&!cu,x=t.timeline,A=i.easeReverse||u,E,T,P,M,y,I,L,k,z,Z,B,J,W;if(x&&(!d||!s)&&(s="none"),t._ease=ps(s,_a.ease),t._rEase=A&&(ps(A)||t._ease),t._from=!x&&!!i.runBackwards,t._from&&(t.ratio=1),!x||d&&!i.stagger){if(k=m[0]?Or(m[0]).harness:0,J=k&&i[k.prop],E=Dl(i,pu),_&&(_._zTime<0&&_.progress(1),e<0&&h&&a&&!f?_.render(-1,!0):_.revert(h&&g?Al:Fx),_._lazy=0),o){if(Fr(t._startAt=en.set(m,ui({data:"isStart",overwrite:!1,parent:p,immediateRender:!0,lazy:!_&&ni(l),startAt:null,delay:0,onUpdate:c&&function(){return ci(t,"onUpdate")},stagger:0},o))),t._startAt._dp=0,t._startAt._sat=t,e<0&&(Mn||!a&&!f)&&t._startAt.revert(Al),a&&g&&e<=0&&n<=0){e&&(t._zTime=e);return}}else if(h&&g&&!_){if(e&&(a=!1),P=ui({overwrite:!1,data:"isFromStart",lazy:a&&!_&&ni(l),immediateRender:a,stagger:0,parent:p},E),J&&(P[k.prop]=J),Fr(t._startAt=en.set(m,P)),t._startAt._dp=0,t._startAt._sat=t,e<0&&(Mn?t._startAt.revert(Al):t._startAt.render(-1,!0)),t._zTime=e,!a)r(t._startAt,Pe,Pe);else if(!e)return}for(t._pt=t._ptCache=0,l=g&&ni(l)||l&&!g,T=0;T<m.length;T++){if(y=m[T],L=y._gsap||gu(m)[T]._gsap,t._ptLookup[T]=Z={},iu[L.id]&&Nr.length&&Il(),B=b===m?T:b.indexOf(y),k&&(z=new k).init(y,J||E,t,B,b)!==!1&&(t._pt=M=new Gn(t._pt,y,z.name,0,1,z.render,z,0,z.priority),z._props.forEach(function(it){Z[it]=M}),z.priority&&(I=1)),!k||J)for(P in E)ti[P]&&(z=bu(P,E,t,B,y,b))?z.priority&&(I=1):Z[P]=M=Mu.call(t,y,P,"get",E[P],B,b,0,i.stringFilter);t._op&&t._op[T]&&t.kill(y,t._op[T]),v&&t._pt&&(Ur=t,$e.killTweensOf(y,Z,t.globalTime(e)),W=!t.parent,Ur=0),t._pt&&l&&(iu[L.id]=1)}I&&Au(t),t._onInit&&t._onInit(t)}t._onUpdate=c,t._initted=(!t._op||t._pt)&&!W,d&&e<=0&&x.render(vi,!0,!0)},uy=function(t,e,n,i,s,o,a,l){var c=(t._pt&&t._ptCache||(t._ptCache={}))[e],h,u,d,f;if(!c)for(c=t._ptCache[e]=[],d=t._ptLookup,f=t._targets.length;f--;){if(h=d[f][e],h&&h.d&&h.d._pt)for(h=h.d._pt;h&&h.p!==e&&h.fp!==e;)h=h._next;if(!h)return lu=1,t.vars[e]="+=0",Su(t,a),lu=0,l?xa(e+" not eligible for reset. Try splitting into individual properties"):1;c.push(h)}for(f=c.length;f--;)u=c[f],h=u._pt||u,h.s=(i||i===0)&&!s?i:h.s+(i||0)+o*h.c,h.c=n-h.s,u.e&&(u.e=je(n)+bn(u.e)),u.b&&(u.b=h.s+bn(u.b))},fy=function(t,e){var n=t[0]?Or(t[0]).harness:0,i=n&&n.aliases,s,o,a,l;if(!i)return e;s=eo({},e);for(o in i)if(o in s)for(l=i[o].split(","),a=l.length;a--;)s[l[a]]=s[o];return s},dy=function(t,e,n,i){var s=e.ease||i||"power1.inOut",o,a;if(An(e))a=n[t]||(n[t]=[]),e.forEach(function(l,c){return a.push({t:c/(e.length-1)*100,v:l,e:s})});else for(o in e)a=n[o]||(n[o]=[]),o==="ease"||a.push({t:parseFloat(t),v:e[o],e:s})},ga=function(t,e,n,i,s){return Qe(t)?t.call(e,n,i,s):un(t)&&~t.indexOf("random(")?so(t):t},Nl=mu+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",Pm={};Hn(Nl+",id,stagger,delay,duration,paused,scrollTrigger",function(r){return Pm[r]=1});Nl=Nl.split(",");var en=(function(r){rm(t,r);function t(n,i,s,o){var a;typeof i=="number"&&(s.duration=i,i=s,s=null),a=r.call(this,o?i:pa(i))||this;var l=a.vars,c=l.duration,h=l.delay,u=l.immediateRender,d=l.stagger,f=l.overwrite,g=l.keyframes,_=l.defaults,m=l.scrollTrigger,p=i.parent||$e,b=(An(n)||om(n)?ir(n[0]):"length"in i)?[n]:Mi(n),v,x,A,E,T,P,M,y;if(a._targets=b.length?gu(b):xa("GSAP target "+n+" not found. https://gsap.com",!ii.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=f,g||d||El(c)||El(h)){i=a.vars;var I=i.easeReverse||i.yoyoEase;if(v=a.timeline=new En({data:"nested",defaults:_||{},targets:p&&p.data==="nested"?p.vars.targets:b}),v.kill(),v.parent=v._dp=er(a),v._start=0,d||El(c)||El(h)){if(E=b.length,M=d&&vm(d),Hi(d))for(T in d)~Nl.indexOf(T)&&(y||(y={}),y[T]=d[T]);for(x=0;x<E;x++)A=Dl(i,Pm),A.stagger=0,I&&(A.easeReverse=I),y&&eo(A,y),P=b[x],A.duration=+ga(c,er(a),x,P,b),A.delay=(+ga(h,er(a),x,P,b)||0)-a._delay,!d&&E===1&&A.delay&&(a._delay=h=A.delay,a._start+=h,A.delay=0),v.to(P,A,M?M(x,P,b):0),v._ease=_e.none;v.duration()?c=h=0:a.timeline=0}else if(g){pa(ui(v.vars.defaults,{ease:"none"})),v._ease=ps(g.ease||i.ease||"none");var L=0,k,z,Z;if(An(g))g.forEach(function(B){return v.to(b,B,">")}),v.duration();else{A={};for(T in g)T==="ease"||T==="easeEach"||dy(T,g[T],A,g.easeEach);for(T in A)for(k=A[T].sort(function(B,J){return B.t-J.t}),L=0,x=0;x<k.length;x++)z=k[x],Z={ease:z.e,duration:(z.t-(x?k[x-1].t:0))/100*c},Z[T]=z.v,v.to(b,Z,L),L+=Z.duration;v.duration()<c&&v.to({},{duration:c-v.duration()})}}c||a.duration(c=v.duration())}else a.timeline=0;return f===!0&&!cu&&(Ur=er(a),$e.killTweensOf(b),Ur=0),Vi(p,er(a),s),i.reversed&&a.reverse(),i.paused&&a.paused(!0),(u||!c&&!g&&a._start===qe(p._time)&&ni(u)&&Gx(er(a))&&p.data!=="nested")&&(a._tTime=-Pe,a.render(Math.max(0,-h)||0)),m&&gm(er(a),m),a}var e=t.prototype;return e.render=function(i,s,o){var a=this._time,l=this._tDur,c=this._dur,h=i<0,u=i>l-Pe&&!h?l:i<Pe?0:i,d,f,g,_,m,p,b,v;if(!c)Xx(this,i,s,o);else if(u!==this._tTime||!i||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==h||this._lazy){if(d=u,v=this.timeline,this._repeat){if(_=c+this._rDelay,this._repeat<-1&&h)return this.totalTime(_*100+i,s,o);if(d=qe(u%_),u===l?(g=this._repeat,d=c):(m=qe(u/_),g=~~m,g&&g===m?(d=c,g--):d>c&&(d=c)),p=this._yoyo&&g&1,p&&(d=c-d),m=no(this._tTime,_),d===a&&!o&&this._initted&&g===m)return this._tTime=u,this;g!==m&&this.vars.repeatRefresh&&!p&&!this._lock&&d!==_&&this._initted&&(this._lock=o=1,this.render(qe(_*g),!0).invalidate()._lock=0)}if(!this._initted){if(_m(this,h?i:d,o,s,u))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&g!==m))return this;if(c!==this._dur)return this.render(i,s,o)}if(this._rEase){var x=d<a;if(x!==this._inv){var A=x?a:c-a;this._inv=x,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=a,this._invRecip=A?(x?-1:1)/A:0,this._invScale=x?-this.ratio:1-this.ratio,this._invEase=x?this._rEase:this._ease}this.ratio=b=this._invRatio+this._invScale*this._invEase((d-this._invTime)*this._invRecip)}else this.ratio=b=this._ease(d/c);if(this._from&&(this.ratio=b=1-b),this._tTime=u,this._time=d,!this._act&&this._ts&&(this._act=1,this._lazy=0),!a&&u&&!s&&!m&&(ci(this,"onStart"),this._tTime!==u))return this;for(f=this._pt;f;)f.r(b,f.d),f=f._next;v&&v.render(i<0?i:v._dur*v._ease(d/this._dur),s,o)||this._startAt&&(this._zTime=i),this._onUpdate&&!s&&(h&&ru(this,i,s,o),ci(this,"onUpdate")),this._repeat&&g!==m&&this.vars.onRepeat&&!s&&this.parent&&ci(this,"onRepeat"),(u===this._tDur||!u)&&this._tTime===u&&(h&&!this._onUpdate&&ru(this,i,!0,!0),(i||!c)&&(u===this._tDur&&this._ts>0||!u&&this._ts<0)&&Fr(this,1),!s&&!(h&&!a)&&(u||a||p)&&(ci(this,u===l?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom()))}return this},e.targets=function(){return this._targets},e.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),r.prototype.invalidate.call(this,i)},e.resetTo=function(i,s,o,a,l){va||ei.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),h;return this._initted||Su(this,c),h=this._ease(c/this._dur),uy(this,i,s,o,a,h,c,l)?this.resetTo(i,s,o,a,1):(Vl(this,0),this.parent||pm(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},e.kill=function(i,s){if(s===void 0&&(s="all"),!i&&(!s||s==="all"))return this._lazy=this._pt=0,this.parent?fa(this):this.scrollTrigger&&this.scrollTrigger.kill(!!Mn),this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(i,s,Ur&&Ur.vars.overwrite!==!0)._first||fa(this),this.parent&&o!==this.timeline.totalDuration()&&io(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,l=i?Mi(i):a,c=this._ptLookup,h=this._pt,u,d,f,g,_,m,p;if((!s||s==="all")&&Vx(a,l))return s==="all"&&(this._pt=0),fa(this);for(u=this._op=this._op||[],s!=="all"&&(un(s)&&(_={},Hn(s,function(b){return _[b]=1}),s=_),s=fy(a,s)),p=a.length;p--;)if(~l.indexOf(a[p])){d=c[p],s==="all"?(u[p]=s,g=d,f={}):(f=u[p]=u[p]||{},g=s);for(_ in g)m=d&&d[_],m&&((!("kill"in m.d)||m.d.kill(_)===!0)&&kl(this,m,"_pt"),delete d[_]),f!=="all"&&(f[_]=1)}return this._initted&&!this._pt&&h&&fa(this),this},t.to=function(i,s){return new t(i,s,arguments[2])},t.from=function(i,s){return ma(1,arguments)},t.delayedCall=function(i,s,o,a){return new t(s,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:s,onReverseComplete:s,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},t.fromTo=function(i,s,o){return ma(2,arguments)},t.set=function(i,s){return s.duration=0,s.repeatDelay||(s.repeat=0),new t(i,s)},t.killTweensOf=function(i,s,o){return $e.killTweensOf(i,s,o)},t})(Ma);ui(en.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});Hn("staggerTo,staggerFrom,staggerFromTo",function(r){en[r]=function(){var t=new En,e=su.call(arguments,0);return e.splice(r==="staggerFromTo"?5:4,0,0),t[r].apply(t,e)}});var wu=function(t,e,n){return t[e]=n},Im=function(t,e,n){return t[e](n)},py=function(t,e,n,i){return t[e](i.fp,n)},my=function(t,e,n){return t.setAttribute(e,n)},Hl=function(t,e){return Qe(t[e])?Im:Fl(t[e])&&t.setAttribute?my:wu},Dm=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e6)/1e6,e)},gy=function(t,e){return e.set(e.t,e.p,!!(e.s+e.c*t),e)},Tu=function(t,e){var n=e._pt,i="";if(!t&&e.b)i=e.b;else if(t===1&&e.e)i=e.e;else{for(;n;)i=n.p+(n.m?n.m(n.s+n.c*t):Math.round((n.s+n.c*t)*1e4)/1e4)+i,n=n._next;i+=e.c}e.set(e.t,e.p,i,e)},Eu=function(t,e){for(var n=e._pt;n;)n.r(t,n.d),n=n._next},_y=function(t,e,n,i){for(var s=this._pt,o;s;)o=s._next,s.p===i&&s.modifier(t,e,n),s=o},xy=function(t){for(var e=this._pt,n,i;e;)i=e._next,e.p===t&&!e.op||e.op===t?kl(this,e,"_pt"):e.dep||(n=1),e=i;return!n},yy=function(t,e,n,i){i.mSet(t,e,i.m.call(i.tween,n,i.mt),i)},Au=function(t){for(var e=t._pt,n,i,s,o;e;){for(n=e._next,i=s;i&&i.pr>e.pr;)i=i._next;(e._prev=i?i._prev:o)?e._prev._next=e:s=e,(e._next=i)?i._prev=e:o=e,e=n}t._pt=s},Gn=(function(){function r(e,n,i,s,o,a,l,c,h){this.t=n,this.s=s,this.c=o,this.p=i,this.r=a||Dm,this.d=l||this,this.set=c||wu,this.pr=h||0,this._next=e,e&&(e._prev=this)}var t=r.prototype;return t.modifier=function(n,i,s){this.mSet=this.mSet||this.set,this.set=yy,this.m=n,this.mt=s,this.tween=i},r})();Hn(mu+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(r){return pu[r]=1});hi.TweenMax=hi.TweenLite=en;hi.TimelineLite=hi.TimelineMax=En;$e=new En({sortChildren:!1,defaults:_a,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});ii.stringFilter=yu;var ms=[],Rl={},vy=[],im=0,My=0,jh=function(t){return(Rl[t]||vy).map(function(e){return e()})},ba=function(){var t=Date.now(),e=[];t-im>2&&(jh("matchMediaInit"),ms.forEach(function(n){var i=n.queries,s=n.conditions,o,a,l,c;for(a in i)o=zi.matchMedia(i[a]).matches,o&&(l=1),o!==s[a]&&(s[a]=o,c=1);c&&(n.revert(),l&&e.push(n))}),jh("matchMediaRevert"),e.forEach(function(n){return n.onMatch(n,function(i){return n.add(null,i)})}),im=t,jh("matchMedia"))},Lm=(function(){function r(e,n){this.selector=n&&ou(n),this.data=[],this._r=[],this.isReverted=!1,this.id=My++,e&&this.add(e)}var t=r.prototype;return t.add=function(n,i,s){Qe(n)&&(s=i,i=n,n=Qe);var o=this,a=function(){var c=He,h=o.selector,u;return c&&c!==o&&c.data.push(o),s&&(o.selector=ou(s)),He=o,u=i.apply(o,arguments),Qe(u)&&o._r.push(u),He=c,o.selector=h,o.isReverted=!1,u};return o.last=a,n===Qe?a(o,function(l){return o.add(null,l)}):n?o[n]=a:a},t.ignore=function(n){var i=He;He=null,n(this),He=i},t.getTweens=function(){var n=[];return this.data.forEach(function(i){return i instanceof r?n.push.apply(n,i.getTweens()):i instanceof en&&!(i.parent&&i.parent.data==="nested")&&n.push(i)}),n},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(n,i){var s=this;if(n?(function(){for(var a=s.getTweens(),l=s.data.length,c;l--;)c=s.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(h){return a.splice(a.indexOf(h),1)}));for(a.map(function(h){return{g:h._dur||h._delay||h._sat&&!h._sat.vars.immediateRender?h.globalTime(0):-1/0,t:h}}).sort(function(h,u){return u.g-h.g||-1/0}).forEach(function(h){return h.t.revert(n)}),l=s.data.length;l--;)c=s.data[l],c instanceof En?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof en)&&c.revert&&c.revert(n);s._r.forEach(function(h){return h(n,s)}),s.isReverted=!0})():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),i){for(var o=ms.length;o--;)ms[o].id===this.id&&ms.splice(o,1);this._mqs&&this._mqs.forEach(function(a){return a.removeListener?a.removeListener(ba):a.removeEventListener("change",ba)}),this._mqs=null}},t.revert=function(n){this.kill(n||{})},r})(),by=(function(){function r(e){this.contexts=[],this.scope=e,He&&He.data.push(this)}var t=r.prototype;return t.add=function(n,i,s){Hi(n)||(n={matches:n});var o=new Lm(0,s||this.scope),a=o.conditions={},l,c,h;He&&!o.selector&&(o.selector=He.selector),this.contexts.push(o),i=o.add("onMatch",i),o.queries=n;for(c in n)c==="all"?h=1:(l=zi.matchMedia(n[c]),l&&(ms.indexOf(o)<0&&ms.push(o),(a[c]=l.matches)&&(h=1),l.addListener?l.addListener(ba):l.addEventListener("change",ba),(o._mqs||(o._mqs=[])).push(l)));return h&&i(o,function(u){return o.add(null,u)}),this},t.revert=function(n){this.kill(n||{})},t.kill=function(n){this.contexts.forEach(function(i){return i.kill(n,!0)})},r})(),Ol={registerPlugin:function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];e.forEach(function(i){return Em(i)})},timeline:function(t){return new En(t)},getTweensOf:function(t,e){return $e.getTweensOf(t,e)},getProperty:function(t,e,n,i){un(t)&&(t=Mi(t)[0]);var s=Or(t||{}).get,o=n?dm:fm;return n==="native"&&(n=""),t&&(e?o((ti[e]&&ti[e].get||s)(t,e,n,i)):function(a,l,c){return o((ti[a]&&ti[a].get||s)(t,a,l,c))})},quickSetter:function(t,e,n){if(t=Mi(t),t.length>1){var i=t.map(function(h){return Cn.quickSetter(h,e,n)}),s=i.length;return function(h){for(var u=s;u--;)i[u](h)}}t=t[0]||{};var o=ti[e],a=Or(t),l=a.harness&&(a.harness.aliases||{})[e]||e,c=o?function(h){var u=new o;to._pt=0,u.init(t,n?h+n:h,to,0,[t]),u.render(1,u),to._pt&&Eu(1,to)}:a.set(t,l);return o?c:function(h){return c(t,l,n?h+n:h,a,1)}},quickTo:function(t,e,n){var i,s=Cn.to(t,ui((i={},i[e]="+=0.1",i.paused=!0,i.stagger=0,i),n||{})),o=function(l,c,h){return s.resetTo(e,l,c,h)};return o.tween=s,o},isTweening:function(t){return $e.getTweensOf(t,!0).length>0},defaults:function(t){return t&&t.ease&&(t.ease=ps(t.ease,_a.ease)),Qp(_a,t||{})},config:function(t){return Qp(ii,t||{})},registerEffect:function(t){var e=t.name,n=t.effect,i=t.plugins,s=t.defaults,o=t.extendTimeline;(i||"").split(",").forEach(function(a){return a&&!ti[a]&&!hi[a]&&xa(e+" effect requires "+a+" plugin.")}),Zh[e]=function(a,l,c){return n(Mi(a),ui(l||{},s),c)},o&&(En.prototype[e]=function(a,l,c){return this.add(Zh[e](a,Hi(l)?l:(c=l)&&{},this),c)})},registerEase:function(t,e){_e[t]=ps(e)},parseEase:function(t,e){return arguments.length?ps(t,e):_e},getById:function(t){return $e.getById(t)},exportRoot:function(t,e){t===void 0&&(t={});var n=new En(t),i,s;for(n.smoothChildTiming=ni(t.smoothChildTiming),$e.remove(n),n._dp=0,n._time=n._tTime=$e._time,i=$e._first;i;)s=i._next,(e||!(!i._dur&&i instanceof en&&i.vars.onComplete===i._targets[0]))&&Vi(n,i,i._start-i._delay),i=s;return Vi($e,n,0),n},context:function(t,e){return t?new Lm(t,e):He},matchMedia:function(t){return new by(t)},matchMediaRefresh:function(){return ms.forEach(function(t){var e=t.conditions,n,i;for(i in e)e[i]&&(e[i]=!1,n=1);n&&t.revert()})||ba()},addEventListener:function(t,e){var n=Rl[t]||(Rl[t]=[]);~n.indexOf(e)||n.push(e)},removeEventListener:function(t,e){var n=Rl[t],i=n&&n.indexOf(e);i>=0&&n.splice(i,1)},utils:{wrap:jx,wrapYoyo:ty,distribute:vm,random:bm,snap:Mm,normalize:Qx,getUnit:bn,clamp:$x,splitColor:Am,toArray:Mi,selector:ou,mapRange:wm,pipe:Jx,unitize:Kx,interpolate:ey,shuffle:ym},install:lm,effects:Zh,ticker:ei,updateRoot:En.updateRoot,plugins:ti,globalTimeline:$e,core:{PropTween:Gn,globals:cm,Tween:en,Timeline:En,Animation:Ma,getCache:Or,_removeLinkedListItem:kl,reverting:function(){return Mn},context:function(t){return t&&He&&(He.data.push(t),t._ctx=He),He},suppressOverwrites:function(t){return cu=t}}};Hn("to,from,fromTo,delayedCall,set,killTweensOf",function(r){return Ol[r]=en[r]});ei.add(En.updateRoot);to=Ol.to({},{duration:0});var Sy=function(t,e){for(var n=t._pt;n&&n.p!==e&&n.op!==e&&n.fp!==e;)n=n._next;return n},wy=function(t,e){var n=t._targets,i,s,o;for(i in e)for(s=n.length;s--;)o=t._ptLookup[s][i],o&&(o=o.d)&&(o._pt&&(o=Sy(o,i)),o&&o.modifier&&o.modifier(e[i],t,n[s],i))},tu=function(t,e){return{name:t,headless:1,rawVars:1,init:function(i,s,o){o._onInit=function(a){var l,c;if(un(s)&&(l={},Hn(s,function(h){return l[h]=1}),s=l),e){l={};for(c in s)l[c]=e(s[c]);s=l}wy(a,s)}}}},Cn=Ol.registerPlugin({name:"attr",init:function(t,e,n,i,s){var o,a,l;this.tween=n;for(o in e)l=t.getAttribute(o)||"",a=this.add(t,"setAttribute",(l||0)+"",e[o],i,s,0,0,o),a.op=o,a.b=l,this._props.push(o)},render:function(t,e){for(var n=e._pt;n;)Mn?n.set(n.t,n.p,n.b,n):n.r(t,n.d),n=n._next}},{name:"endArray",headless:1,init:function(t,e){for(var n=e.length;n--;)this.add(t,n,t[n]||0,e[n],0,0,0,0,0,1)}},tu("roundProps",au),tu("modifiers"),tu("snap",Mm))||Ol;en.version=En.version=Cn.version="3.15.1";am=1;hu()&&ro();var Ty=_e.Power0,Ey=_e.Power1,Ay=_e.Power2,Cy=_e.Power3,Ry=_e.Power4,Py=_e.Linear,Iy=_e.Quad,Dy=_e.Cubic,Ly=_e.Quart,Uy=_e.Quint,Ny=_e.Strong,Oy=_e.Elastic,Fy=_e.Back,By=_e.SteppedEase,ky=_e.Bounce,zy=_e.Sine,Vy=_e.Expo,Hy=_e.Circ;var Um,kr,ao,Lu,bs,Gy,Nm,Uu,Wy=function(){return typeof window<"u"},sr={},Ms=180/Math.PI,lo=Math.PI/180,oo=Math.atan2,Om=1e8,Nu=/([A-Z])/g,Xy=/(left|right|width|margin|padding|x)/i,Yy=/[\s,\(]\S/,Gi={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},Ru=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},qy=function(t,e){return e.set(e.t,e.p,t===1?e.e:Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},$y=function(t,e){return e.set(e.t,e.p,t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},Zy=function(t,e){return e.set(e.t,e.p,t===1?e.e:t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},Jy=function(t,e){var n=e.s+e.c*t;e.set(e.t,e.p,~~(n+(n<0?-.5:.5))+e.u,e)},Wm=function(t,e){return e.set(e.t,e.p,t?e.e:e.b,e)},Xm=function(t,e){return e.set(e.t,e.p,t!==1?e.b:e.e,e)},Ky=function(t,e,n){return t.style[e]=n},Qy=function(t,e,n){return t.style.setProperty(e,n)},jy=function(t,e,n){return t._gsap[e]=n},tv=function(t,e,n){return t._gsap.scaleX=t._gsap.scaleY=n},ev=function(t,e,n,i,s){var o=t._gsap;o.scaleX=o.scaleY=n,o.renderTransform(s,o)},nv=function(t,e,n,i,s){var o=t._gsap;o[e]=n,o.renderTransform(s,o)},Ze="transform",ri=Ze+"Origin",iv=function r(t,e){var n=this,i=this.target,s=i.style,o=i._gsap;if(t in sr&&s){if(this.tfm=this.tfm||{},t!=="transform")t=Gi[t]||t,~t.indexOf(",")?t.split(",").forEach(function(a){return n.tfm[a]=rr(i,a)}):this.tfm[t]=o.x?o[t]:rr(i,t),t===ri&&(this.tfm.zOrigin=o.zOrigin);else return Gi.transform.split(",").forEach(function(a){return r.call(n,a,e)});if(this.props.indexOf(Ze)>=0)return;o.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(ri,e,"")),t=Ze}(s||e)&&this.props.push(t,e,s[t])},Ym=function(t){t.translate&&(t.removeProperty("translate"),t.removeProperty("scale"),t.removeProperty("rotate"))},rv=function(){var t=this.props,e=this.target,n=e.style,i=e._gsap,s,o;for(s=0;s<t.length;s+=3)t[s+1]?t[s+1]===2?e[t[s]](t[s+2]):e[t[s]]=t[s+2]:t[s+2]?n[t[s]]=t[s+2]:n.removeProperty(t[s].substr(0,2)==="--"?t[s]:t[s].replace(Nu,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)i[o]=this.tfm[o];i.svg&&(i.renderTransform(),e.setAttribute("data-svg-origin",this.svgo||"")),s=Uu(),(!s||!s.isStart)&&!n[Ze]&&(Ym(n),i.zOrigin&&n[ri]&&(n[ri]+=" "+i.zOrigin+"px",i.zOrigin=0,i.renderTransform()),i.uncache=1)}},qm=function(t,e){var n={target:t,props:[],revert:rv,save:iv};return t._gsap||Cn.core.getCache(t),e&&t.style&&t.nodeType&&e.split(",").forEach(function(i){return n.save(i)}),n},$m,Pu=function(t,e){var n=kr.createElementNS?kr.createElementNS((e||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),t):kr.createElement(t);return n&&n.style?n:kr.createElement(t)},fi=function r(t,e,n){var i=getComputedStyle(t);return i[e]||i.getPropertyValue(e.replace(Nu,"-$1").toLowerCase())||i.getPropertyValue(e)||!n&&r(t,co(e)||e,1)||""},Fm="O,Moz,ms,Ms,Webkit".split(","),co=function(t,e,n){var i=e||bs,s=i.style,o=5;if(t in s&&!n)return t;for(t=t.charAt(0).toUpperCase()+t.substr(1);o--&&!(Fm[o]+t in s););return o<0?null:(o===3?"ms":o>=0?Fm[o]:"")+t},Iu=function(){Wy()&&window.document&&(Um=window,kr=Um.document,ao=kr.documentElement,bs=Pu("div")||{style:{}},Gy=Pu("div"),Ze=co(Ze),ri=Ze+"Origin",bs.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",$m=!!co("perspective"),Uu=Cn.core.reverting,Lu=1)},Bm=function(t){var e=t.ownerSVGElement,n=Pu("svg",e&&e.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),i=t.cloneNode(!0),s;i.style.display="block",n.appendChild(i),ao.appendChild(n);try{s=i.getBBox()}catch{}return n.removeChild(i),ao.removeChild(n),s},km=function(t,e){for(var n=e.length;n--;)if(t.hasAttribute(e[n]))return t.getAttribute(e[n])},Zm=function(t){var e,n;try{e=t.getBBox()}catch{e=Bm(t),n=1}return e&&(e.width||e.height)||n||(e=Bm(t)),e&&!e.width&&!e.x&&!e.y?{x:+km(t,["x","cx","x1"])||0,y:+km(t,["y","cy","y1"])||0,width:0,height:0}:e},Jm=function(t){return!!(t.getCTM&&(!t.parentNode||t.ownerSVGElement)&&Zm(t))},Vr=function(t,e){if(e){var n=t.style,i;e in sr&&e!==ri&&(e=Ze),n.removeProperty?(i=e.substr(0,2),(i==="ms"||e.substr(0,6)==="webkit")&&(e="-"+e),n.removeProperty(i==="--"?e:e.replace(Nu,"-$1").toLowerCase())):n.removeAttribute(e)}},zr=function(t,e,n,i,s,o){var a=new Gn(t._pt,e,n,0,1,o?Xm:Wm);return t._pt=a,a.b=i,a.e=s,t._props.push(n),a},zm={deg:1,rad:1,turn:1},sv={grid:1,flex:1},Hr=function r(t,e,n,i){var s=parseFloat(n)||0,o=(n+"").trim().substr((s+"").length)||"px",a=bs.style,l=Xy.test(e),c=t.tagName.toLowerCase()==="svg",h=(c?"client":"offset")+(l?"Width":"Height"),u=100,d=i==="px",f=i==="%",g,_,m,p;if(i===o||!s||zm[i]||zm[o])return s;if(o!=="px"&&!d&&(s=r(t,e,n,"px")),p=t.getCTM&&Jm(t),(f||o==="%")&&(sr[e]||~e.indexOf("adius")))return g=p?t.getBBox()[l?"width":"height"]:t[h],je(f?s/g*u:s/100*g);if(a[l?"width":"height"]=u+(d?o:i),_=i!=="rem"&&~e.indexOf("adius")||i==="em"&&t.appendChild&&!c?t:t.parentNode,p&&(_=(t.ownerSVGElement||{}).parentNode),(!_||_===kr||!_.appendChild)&&(_=kr.body),m=_._gsap,m&&f&&m.width&&l&&m.time===ei.time&&!m.uncache)return je(s/m.width*u);if(f&&(e==="height"||e==="width")){var b=t.style[e];t.style[e]=u+i,g=t[h],b?t.style[e]=b:Vr(t,e)}else(f||o==="%")&&!sv[fi(_,"display")]&&(a.position=fi(t,"position")),_===t&&(a.position="static"),_.appendChild(bs),g=bs[h],_.removeChild(bs),a.position="absolute";return l&&f&&(m=Or(_),m.time=ei.time,m.width=_[h]),je(d?g*s/u:g&&s?u/g*s:0)},rr=function(t,e,n,i){var s;return Lu||Iu(),e in Gi&&e!=="transform"&&(e=Gi[e],~e.indexOf(",")&&(e=e.split(",")[0])),sr[e]&&e!=="transform"?(s=Ea(t,i),s=e!=="transformOrigin"?s[e]:s.svg?s.origin:Wl(fi(t,ri))+" "+s.zOrigin+"px"):(s=t.style[e],(!s||s==="auto"||i||~(s+"").indexOf("calc("))&&(s=Gl[e]&&Gl[e](t,e,n)||fi(t,e)||_u(t,e)||(e==="opacity"?1:0))),n&&!~(s+"").trim().indexOf(" ")?Hr(t,e,s,n)+n:s},ov=function(t,e,n,i){if(!n||n==="none"){var s=co(e,t,1),o=s&&fi(t,s,1);o&&o!==n?(e=s,n=o):e==="borderColor"&&(n=fi(t,"borderTopColor"))}var a=new Gn(this._pt,t.style,e,0,1,Tu),l=0,c=0,h,u,d,f,g,_,m,p,b,v,x,A;if(a.b=n,a.e=i,n+="",i+="",i.substring(0,6)==="var(--"&&(i=fi(t,i.substring(4,i.indexOf(")")))),i==="auto"&&(_=t.style[e],t.style[e]=i,i=fi(t,e)||i,_?t.style[e]=_:Vr(t,e)),h=[n,i],yu(h),n=h[0],i=h[1],d=n.match(gs)||[],A=i.match(gs)||[],A.length){for(;u=gs.exec(i);)m=u[0],b=i.substring(l,u.index),g?g=(g+1)%5:(b.substr(-5)==="rgba("||b.substr(-5)==="hsla(")&&(g=1),m!==(_=d[c++]||"")&&(f=parseFloat(_)||0,x=_.substr((f+"").length),m.charAt(1)==="="&&(m=_s(f,m)+x),p=parseFloat(m),v=m.substr((p+"").length),l=gs.lastIndex-v.length,v||(v=v||ii.units[e]||x,l===i.length&&(i+=v,a.e+=v)),x!==v&&(f=Hr(t,e,_,v)||0),a._pt={_next:a._pt,p:b||c===1?b:",",s:f,c:p-f,m:g&&g<4||e==="zIndex"?Math.round:0});a.c=l<i.length?i.substring(l,i.length):""}else a.r=e==="display"&&i==="none"?Xm:Wm;return fu.test(i)&&(a.e=0),this._pt=a,a},Vm={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},av=function(t){var e=t.split(" "),n=e[0],i=e[1]||"50%";return(n==="top"||n==="bottom"||i==="left"||i==="right")&&(t=n,n=i,i=t),e[0]=Vm[n]||n,e[1]=Vm[i]||i,e.join(" ")},lv=function(t,e){if(e.tween&&e.tween._time===e.tween._dur){var n=e.t,i=n.style,s=e.u,o=n._gsap,a,l,c;if(s==="all"||s===!0)i.cssText="",l=1;else for(s=s.split(","),c=s.length;--c>-1;)a=s[c],sr[a]&&(l=1,a=a==="transformOrigin"?ri:Ze),Vr(n,a);l&&(Vr(n,Ze),o&&(o.svg&&n.removeAttribute("transform"),i.scale=i.rotate=i.translate="none",Ea(n,1),o.uncache=1,Ym(i)))}},Gl={clearProps:function(t,e,n,i,s){if(s.data!=="isFromStart"){var o=t._pt=new Gn(t._pt,e,n,0,0,lv);return o.u=i,o.pr=-10,o.tween=s,t._props.push(n),1}}},Ta=[1,0,0,1,0,0],Km={},Qm=function(t){return t==="matrix(1, 0, 0, 1, 0, 0)"||t==="none"||!t},Hm=function(t){var e=fi(t,Ze);return Qm(e)?Ta:e.substr(7).match(uu).map(je)},Ou=function(t,e){var n=t._gsap||Or(t),i=t.style,s=Hm(t),o,a,l,c;return n.svg&&t.getAttribute("transform")?(l=t.transform.baseVal.consolidate().matrix,s=[l.a,l.b,l.c,l.d,l.e,l.f],s.join(",")==="1,0,0,1,0,0"?Ta:s):(s===Ta&&!t.offsetParent&&t!==ao&&!n.svg&&(l=i.display,i.display="block",o=t.parentNode,(!o||!t.offsetParent&&!t.getBoundingClientRect().width)&&(c=1,a=t.nextElementSibling,ao.appendChild(t)),s=Hm(t),l?i.display=l:Vr(t,"display"),c&&(a?o.insertBefore(t,a):o?o.appendChild(t):ao.removeChild(t))),e&&s.length>6?[s[0],s[1],s[4],s[5],s[12],s[13]]:s)},Du=function(t,e,n,i,s,o){var a=t._gsap,l=s||Ou(t,!0),c=a.xOrigin||0,h=a.yOrigin||0,u=a.xOffset||0,d=a.yOffset||0,f=l[0],g=l[1],_=l[2],m=l[3],p=l[4],b=l[5],v=e.split(" "),x=parseFloat(v[0])||0,A=parseFloat(v[1])||0,E,T,P,M;n?l!==Ta&&(T=f*m-g*_)&&(P=x*(m/T)+A*(-_/T)+(_*b-m*p)/T,M=x*(-g/T)+A*(f/T)-(f*b-g*p)/T,x=P,A=M):(E=Zm(t),x=E.x+(~v[0].indexOf("%")?x/100*E.width:x),A=E.y+(~(v[1]||v[0]).indexOf("%")?A/100*E.height:A)),i||i!==!1&&a.smooth?(p=x-c,b=A-h,a.xOffset=u+(p*f+b*_)-p,a.yOffset=d+(p*g+b*m)-b):a.xOffset=a.yOffset=0,a.xOrigin=x,a.yOrigin=A,a.smooth=!!i,a.origin=e,a.originIsAbsolute=!!n,t.style[ri]="0px 0px",o&&(zr(o,a,"xOrigin",c,x),zr(o,a,"yOrigin",h,A),zr(o,a,"xOffset",u,a.xOffset),zr(o,a,"yOffset",d,a.yOffset)),t.setAttribute("data-svg-origin",x+" "+A)},Ea=function(t,e){var n=t._gsap||new vu(t);if("x"in n&&!e&&!n.uncache)return n;var i=t.style,s=n.scaleX<0,o="px",a="deg",l=getComputedStyle(t),c=fi(t,ri)||"0",h,u,d,f,g,_,m,p,b,v,x,A,E,T,P,M,y,I,L,k,z,Z,B,J,W,it,D,mt,At,Gt,j,ot;return h=u=d=_=m=p=b=v=x=0,f=g=1,n.svg=!!(t.getCTM&&Jm(t)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(i[Ze]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[Ze]!=="none"?l[Ze]:"")),i.scale=i.rotate=i.translate="none"),T=Ou(t,n.svg),n.svg&&(n.uncache?(W=t.getBBox(),c=n.xOrigin-W.x+"px "+(n.yOrigin-W.y)+"px",J=""):J=!e&&t.getAttribute("data-svg-origin"),Du(t,J||c,!!J||n.originIsAbsolute,n.smooth!==!1,T)),A=n.xOrigin||0,E=n.yOrigin||0,T!==Ta&&(I=T[0],L=T[1],k=T[2],z=T[3],h=Z=T[4],u=B=T[5],T.length===6?(f=Math.sqrt(I*I+L*L),g=Math.sqrt(z*z+k*k),_=I||L?oo(L,I)*Ms:0,b=k||z?oo(k,z)*Ms+_:0,b&&(g*=Math.abs(Math.cos(b*lo))),n.svg&&(h-=A-(A*I+E*k),u-=E-(A*L+E*z))):(ot=T[6],Gt=T[7],D=T[8],mt=T[9],At=T[10],j=T[11],h=T[12],u=T[13],d=T[14],P=oo(ot,At),m=P*Ms,P&&(M=Math.cos(-P),y=Math.sin(-P),J=Z*M+D*y,W=B*M+mt*y,it=ot*M+At*y,D=Z*-y+D*M,mt=B*-y+mt*M,At=ot*-y+At*M,j=Gt*-y+j*M,Z=J,B=W,ot=it),P=oo(-k,At),p=P*Ms,P&&(M=Math.cos(-P),y=Math.sin(-P),J=I*M-D*y,W=L*M-mt*y,it=k*M-At*y,j=z*y+j*M,I=J,L=W,k=it),P=oo(L,I),_=P*Ms,P&&(M=Math.cos(P),y=Math.sin(P),J=I*M+L*y,W=Z*M+B*y,L=L*M-I*y,B=B*M-Z*y,I=J,Z=W),m&&Math.abs(m)+Math.abs(_)>359.9&&(m=_=0,p=180-p),f=je(Math.sqrt(I*I+L*L+k*k)),g=je(Math.sqrt(B*B+ot*ot)),P=oo(Z,B),b=Math.abs(P)>2e-4?P*Ms:0,x=j?1/(j<0?-j:j):0),n.svg&&(J=t.getAttribute("transform"),n.forceCSS=t.setAttribute("transform","")||!Qm(fi(t,Ze)),J&&t.setAttribute("transform",J))),Math.abs(b)>90&&Math.abs(b)<270&&(s?(f*=-1,b+=_<=0?180:-180,_+=_<=0?180:-180):(g*=-1,b+=b<=0?180:-180)),e=e||n.uncache,n.x=h-((n.xPercent=h&&(!e&&n.xPercent||(Math.round(t.offsetWidth/2)===Math.round(-h)?-50:0)))?t.offsetWidth*n.xPercent/100:0)+o,n.y=u-((n.yPercent=u&&(!e&&n.yPercent||(Math.round(t.offsetHeight/2)===Math.round(-u)?-50:0)))?t.offsetHeight*n.yPercent/100:0)+o,n.z=d+o,n.scaleX=je(f),n.scaleY=je(g),n.rotation=je(_)+a,n.rotationX=je(m)+a,n.rotationY=je(p)+a,n.skewX=b+a,n.skewY=v+a,n.transformPerspective=x+o,(n.zOrigin=parseFloat(c.split(" ")[2])||!e&&n.zOrigin||0)&&(i[ri]=Wl(c)),n.xOffset=n.yOffset=0,n.force3D=ii.force3D,n.renderTransform=n.svg?hv:$m?jm:cv,n.uncache=0,n},Wl=function(t){return(t=t.split(" "))[0]+" "+t[1]},Cu=function(t,e,n){var i=bn(e);return je(parseFloat(e)+parseFloat(Hr(t,"x",n+"px",i)))+i},cv=function(t,e){e.z="0px",e.rotationY=e.rotationX="0deg",e.force3D=0,jm(t,e)},ys="0deg",wa="0px",vs=") ",jm=function(t,e){var n=e||this,i=n.xPercent,s=n.yPercent,o=n.x,a=n.y,l=n.z,c=n.rotation,h=n.rotationY,u=n.rotationX,d=n.skewX,f=n.skewY,g=n.scaleX,_=n.scaleY,m=n.transformPerspective,p=n.force3D,b=n.target,v=n.zOrigin,x="",A=p==="auto"&&t&&t!==1||p===!0;if(v&&(u!==ys||h!==ys)){var E=parseFloat(h)*lo,T=Math.sin(E),P=Math.cos(E),M;E=parseFloat(u)*lo,M=Math.cos(E),o=Cu(b,o,T*M*-v),a=Cu(b,a,-Math.sin(E)*-v),l=Cu(b,l,P*M*-v+v)}m!==wa&&(x+="perspective("+m+vs),(i||s)&&(x+="translate("+i+"%, "+s+"%) "),(A||o!==wa||a!==wa||l!==wa)&&(x+=l!==wa||A?"translate3d("+o+", "+a+", "+l+") ":"translate("+o+", "+a+vs),c!==ys&&(x+="rotate("+c+vs),h!==ys&&(x+="rotateY("+h+vs),u!==ys&&(x+="rotateX("+u+vs),(d!==ys||f!==ys)&&(x+="skew("+d+", "+f+vs),(g!==1||_!==1)&&(x+="scale("+g+", "+_+vs),b.style[Ze]=x||"translate(0, 0)"},hv=function(t,e){var n=e||this,i=n.xPercent,s=n.yPercent,o=n.x,a=n.y,l=n.rotation,c=n.skewX,h=n.skewY,u=n.scaleX,d=n.scaleY,f=n.target,g=n.xOrigin,_=n.yOrigin,m=n.xOffset,p=n.yOffset,b=n.forceCSS,v=parseFloat(o),x=parseFloat(a),A,E,T,P,M;l=parseFloat(l),c=parseFloat(c),h=parseFloat(h),h&&(h=parseFloat(h),c+=h,l+=h),l||c?(l*=lo,c*=lo,A=Math.cos(l)*u,E=Math.sin(l)*u,T=Math.sin(l-c)*-d,P=Math.cos(l-c)*d,c&&(h*=lo,M=Math.tan(c-h),M=Math.sqrt(1+M*M),T*=M,P*=M,h&&(M=Math.tan(h),M=Math.sqrt(1+M*M),A*=M,E*=M)),A=je(A),E=je(E),T=je(T),P=je(P)):(A=u,P=d,E=T=0),(v&&!~(o+"").indexOf("px")||x&&!~(a+"").indexOf("px"))&&(v=Hr(f,"x",o,"px"),x=Hr(f,"y",a,"px")),(g||_||m||p)&&(v=je(v+g-(g*A+_*T)+m),x=je(x+_-(g*E+_*P)+p)),(i||s)&&(M=f.getBBox(),v=je(v+i/100*M.width),x=je(x+s/100*M.height)),M="matrix("+A+","+E+","+T+","+P+","+v+","+x+")",f.setAttribute("transform",M),b&&(f.style[Ze]=M)},uv=function(t,e,n,i,s){var o=360,a=un(s),l=parseFloat(s)*(a&&~s.indexOf("rad")?Ms:1),c=l-i,h=i+c+"deg",u,d;return a&&(u=s.split("_")[1],u==="short"&&(c%=o,c!==c%(o/2)&&(c+=c<0?o:-o)),u==="cw"&&c<0?c=(c+o*Om)%o-~~(c/o)*o:u==="ccw"&&c>0&&(c=(c-o*Om)%o-~~(c/o)*o)),t._pt=d=new Gn(t._pt,e,n,i,c,qy),d.e=h,d.u="deg",t._props.push(n),d},Gm=function(t,e){for(var n in e)t[n]=e[n];return t},fv=function(t,e,n){var i=Gm({},n._gsap),s="perspective,force3D,transformOrigin,svgOrigin",o=n.style,a,l,c,h,u,d,f,g;i.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),o[Ze]=e,a=Ea(n,1),Vr(n,Ze),n.setAttribute("transform",c)):(c=getComputedStyle(n)[Ze],o[Ze]=e,a=Ea(n,1),o[Ze]=c);for(l in sr)c=i[l],h=a[l],c!==h&&s.indexOf(l)<0&&(f=bn(c),g=bn(h),u=f!==g?Hr(n,l,c,g):parseFloat(c),d=parseFloat(h),t._pt=new Gn(t._pt,a,l,u,d-u,Ru),t._pt.u=g||0,t._props.push(l));Gm(a,i)};Hn("padding,margin,Width,Radius",function(r,t){var e="Top",n="Right",i="Bottom",s="Left",o=(t<3?[e,n,i,s]:[e+s,e+n,i+n,i+s]).map(function(a){return t<2?r+a:"border"+a+r});Gl[t>1?"border"+r:r]=function(a,l,c,h,u){var d,f;if(arguments.length<4)return d=o.map(function(g){return rr(a,g,c)}),f=d.join(" "),f.split(d[0]).length===5?d[0]:f;d=(h+"").split(" "),f={},o.forEach(function(g,_){return f[g]=d[_]=d[_]||d[(_-1)/2|0]}),a.init(l,f,u)}});var Fu={name:"css",register:Iu,targetTest:function(t){return t.style&&t.nodeType},init:function(t,e,n,i,s){var o=this._props,a=t.style,l=n.vars.startAt,c,h,u,d,f,g,_,m,p,b,v,x,A,E,T,P,M;Lu||Iu(),this.styles=this.styles||qm(t),P=this.styles.props,this.tween=n;for(_ in e)if(_!=="autoRound"&&(h=e[_],!(ti[_]&&bu(_,e,n,i,t,s)))){if(f=typeof h,g=Gl[_],f==="function"&&(h=h.call(n,i,t,s),f=typeof h),f==="string"&&~h.indexOf("random(")&&(h=so(h)),g)g(this,t,_,h,n)&&(T=1);else if(_.substr(0,2)==="--")c=(getComputedStyle(t).getPropertyValue(_)+"").trim(),h+="",nr.lastIndex=0,nr.test(c)||(m=bn(c),p=bn(h),p?m!==p&&(c=Hr(t,_,c,p)+p):m&&(h+=m)),this.add(a,"setProperty",c,h,i,s,0,0,_),o.push(_),P.push(_,0,a[_]);else if(f!=="undefined"){if(l&&_ in l?(c=typeof l[_]=="function"?l[_].call(n,i,t,s):l[_],un(c)&&~c.indexOf("random(")&&(c=so(c)),bn(c+"")||c==="auto"||(c+=ii.units[_]||bn(rr(t,_))||""),(c+"").charAt(1)==="="&&(c=rr(t,_))):c=rr(t,_),d=parseFloat(c),b=f==="string"&&h.charAt(1)==="="&&h.substr(0,2),b&&(h=h.substr(2)),u=parseFloat(h),_ in Gi&&(_==="autoAlpha"&&(d===1&&rr(t,"visibility")==="hidden"&&u&&(d=0),P.push("visibility",0,a.visibility),zr(this,a,"visibility",d?"inherit":"hidden",u?"inherit":"hidden",!u)),_!=="scale"&&_!=="transform"&&(_=Gi[_],~_.indexOf(",")&&(_=_.split(",")[0]))),v=_ in sr,v){if(this.styles.save(_),M=h,f==="string"&&h.substring(0,6)==="var(--"){if(h=fi(t,h.substring(4,h.indexOf(")"))),h.substring(0,5)==="calc("){var y=t.style.perspective;t.style.perspective=h,h=fi(t,"perspective"),y?t.style.perspective=y:Vr(t,"perspective")}u=parseFloat(h)}if(x||(A=t._gsap,A.renderTransform&&!e.parseTransform||Ea(t,e.parseTransform),E=e.smoothOrigin!==!1&&A.smooth,x=this._pt=new Gn(this._pt,a,Ze,0,1,A.renderTransform,A,0,-1),x.dep=1),_==="scale")this._pt=new Gn(this._pt,A,"scaleY",A.scaleY,(b?_s(A.scaleY,b+u):u)-A.scaleY||0,Ru),this._pt.u=0,o.push("scaleY",_),_+="X";else if(_==="transformOrigin"){P.push(ri,0,a[ri]),h=av(h),A.svg?Du(t,h,0,E,0,this):(p=parseFloat(h.split(" ")[2])||0,p!==A.zOrigin&&zr(this,A,"zOrigin",A.zOrigin,p),zr(this,a,_,Wl(c),Wl(h)));continue}else if(_==="svgOrigin"){Du(t,h,1,E,0,this);continue}else if(_ in Km){uv(this,A,_,d,b?_s(d,b+h):h);continue}else if(_==="smoothOrigin"){zr(this,A,"smooth",A.smooth,h);continue}else if(_==="force3D"){A[_]=h;continue}else if(_==="transform"){fv(this,h,t);continue}}else _ in a||(_=co(_)||_);if(v||(u||u===0)&&(d||d===0)&&!Yy.test(h)&&_ in a)m=(c+"").substr((d+"").length),u||(u=0),p=bn(h)||(_ in ii.units?ii.units[_]:m),m!==p&&(d=Hr(t,_,c,p)),this._pt=new Gn(this._pt,v?A:a,_,d,(b?_s(d,b+u):u)-d,!v&&(p==="px"||_==="zIndex")&&e.autoRound!==!1?Jy:Ru),this._pt.u=p||0,v&&M!==h?(this._pt.b=c,this._pt.e=M,this._pt.r=Zy):m!==p&&p!=="%"&&(this._pt.b=c,this._pt.r=$y);else if(_ in a)ov.call(this,t,_,c,b?b+h:h);else if(_ in t)this.add(t,_,c||t[_],b?b+h:h,i,s);else if(_!=="parseTransform"){Bl(_,h);continue}v||(_ in a?P.push(_,0,a[_]):typeof t[_]=="function"?P.push(_,2,t[_]()):P.push(_,1,c||t[_])),o.push(_)}}T&&Au(this)},render:function(t,e){if(e.tween._time||!Uu())for(var n=e._pt;n;)n.r(t,n.d),n=n._next;else e.styles.revert()},get:rr,aliases:Gi,getSetter:function(t,e,n){var i=Gi[e];return i&&i.indexOf(",")<0&&(e=i),e in sr&&e!==ri&&(t._gsap.x||rr(t,"x"))?n&&Nm===n?e==="scale"?tv:jy:(Nm=n||{})&&(e==="scale"?ev:nv):t.style&&!Fl(t.style[e])?Ky:~e.indexOf("-")?Qy:Hl(t,e)},core:{_removeProperty:Vr,_getMatrix:Ou}};Cn.utils.checkPrefix=co;Cn.core.getStyleSaver=qm;(function(r,t,e,n){var i=Hn(r+","+t+","+e,function(s){sr[s]=1});Hn(t,function(s){ii.units[s]="deg",Km[s]=1}),Gi[i[13]]=r+","+t,Hn(n,function(s){var o=s.split(":");Gi[o[1]]=i[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");Hn("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(r){ii.units[r]="px"});Cn.registerPlugin(Fu);var Vt=Cn.registerPlugin(Fu)||Cn,uE=Vt.core.Tween;function tg(r,t){for(var e=0;e<t.length;e++){var n=t[e];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(r,n.key,n)}}function dv(r,t,e){return t&&tg(r.prototype,t),e&&tg(r,e),r}var Sn,ql,pv,si,Gr,Wr,uo,ng,Ss,fo,ig,or,Ri,rg,sg=function(){return Sn||typeof window<"u"&&(Sn=window.gsap)&&Sn.registerPlugin&&Sn},og=1,ho=[],ue=[],Pi=[],Ca=Date.now,Bu=function(t,e){return e},mv=function(){var t=fo.core,e=t.bridge||{},n=t._scrollers,i=t._proxies;n.push.apply(n,ue),i.push.apply(i,Pi),ue=n,Pi=i,Bu=function(o,a){return e[o](a)}},lr=function(t,e){return~Pi.indexOf(t)&&Pi[Pi.indexOf(t)+1][e]},Ra=function(t){return!!~ig.indexOf(t)},Xn=function(t,e,n,i,s){return t.addEventListener(e,n,{passive:i!==!1,capture:!!s})},Wn=function(t,e,n,i){return t.removeEventListener(e,n,!!i)},Xl="scrollLeft",Yl="scrollTop",ku=function(){return or&&or.isPressed||ue.cache++},$l=function(t,e){var n=function i(s){if(s||s===0){og&&si.history.scrollRestoration!=="manual"&&(si.history.scrollRestoration="manual");var o=or&&or.isPressed;s=i.v=Math.round(s)||(or&&or.iOS?1:0),t(s),i.cacheID=ue.cache,o&&Bu("ss",s)}else(e||ue.cache!==i.cacheID||Bu("ref"))&&(i.cacheID=ue.cache,i.v=t());return i.v+i.offset};return n.offset=0,t&&n},Rn={s:Xl,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:$l(function(r){return arguments.length?si.scrollTo(r,on.sc()):si.pageXOffset||Gr[Xl]||Wr[Xl]||uo[Xl]||0})},on={s:Yl,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:Rn,sc:$l(function(r){return arguments.length?si.scrollTo(Rn.sc(),r):si.pageYOffset||Gr[Yl]||Wr[Yl]||uo[Yl]||0})},Yn=function(t,e){return(e&&e._ctx&&e._ctx.selector||Sn.utils.toArray)(t)[0]||(typeof t=="string"&&Sn.config().nullTargetWarn!==!1?console.warn("Element not found:",t):null)},gv=function(t,e){for(var n=e.length;n--;)if(e[n]===t||e[n].contains(t))return!0;return!1},ar=function(t,e){var n=e.s,i=e.sc;Ra(t)&&(t=Gr.scrollingElement||Wr);var s=ue.indexOf(t),o=i===on.sc?1:2;!~s&&(s=ue.push(t)-1),ue[s+o]||Xn(t,"scroll",ku);var a=ue[s+o],l=a||(ue[s+o]=$l(lr(t,n),!0)||(Ra(t)?i:$l(function(c){return arguments.length?t[n]=c:t[n]})));return l.target=t,a||(l.smooth=Sn.getProperty(t,"scrollBehavior")==="smooth"),l},Zl=function(t,e,n){var i=t,s=t,o=Ca(),a=o,l=e||50,c=Math.max(500,l*3),h=function(g,_){var m=Ca();_||m-o>l?(s=i,i=g,a=o,o=m):n?i+=g:i=s+(g-s)/(m-a)*(o-a)},u=function(){s=i=n?0:i,a=o=0},d=function(g){var _=a,m=s,p=Ca();return(g||g===0)&&g!==i&&h(g),o===a||p-a>c?0:(i+(n?m:-m))/((n?p:o)-_)*1e3};return{update:h,reset:u,getVelocity:d}},Aa=function(t,e){return e&&!t._gsapAllow&&t.cancelable!==!1&&t.preventDefault(),t.changedTouches?t.changedTouches[0]:t},eg=function(t){var e=Math.max.apply(Math,t),n=Math.min.apply(Math,t);return Math.abs(e)>=Math.abs(n)?e:n},ag=function(){fo=Sn.core.globals().ScrollTrigger,fo&&fo.core&&mv()},lg=function(t){return Sn=t||sg(),!ql&&Sn&&typeof document<"u"&&document.body&&(si=window,Gr=document,Wr=Gr.documentElement,uo=Gr.body,ig=[si,Gr,Wr,uo],pv=Sn.utils.clamp,rg=Sn.core.context||function(){},Ss="onpointerenter"in uo?"pointer":"mouse",ng=tn.isTouch=si.matchMedia&&si.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in si||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,Ri=tn.eventTypes=("ontouchstart"in Wr?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in Wr?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return og=0},500),ql=1),fo||ag(),ql};Rn.op=on;ue.cache=0;var tn=(function(){function r(e){this.init(e)}var t=r.prototype;return t.init=function(n){ql||lg(Sn)||console.warn("Please gsap.registerPlugin(Observer)"),fo||ag();var i=n.tolerance,s=n.dragMinimum,o=n.type,a=n.target,l=n.lineHeight,c=n.debounce,h=n.preventDefault,u=n.onStop,d=n.onStopDelay,f=n.ignore,g=n.wheelSpeed,_=n.event,m=n.onDragStart,p=n.onDragEnd,b=n.onDrag,v=n.onPress,x=n.onRelease,A=n.onRight,E=n.onLeft,T=n.onUp,P=n.onDown,M=n.onChangeX,y=n.onChangeY,I=n.onChange,L=n.onToggleX,k=n.onToggleY,z=n.onHover,Z=n.onHoverEnd,B=n.onMove,J=n.ignoreCheck,W=n.isNormalizer,it=n.onGestureStart,D=n.onGestureEnd,mt=n.onWheel,At=n.onEnable,Gt=n.onDisable,j=n.onClick,ot=n.scrollSpeed,at=n.capture,rt=n.allowClicks,bt=n.lockAxis,Ct=n.onLockAxis;this.target=a=Yn(a)||Wr,this.vars=n,f&&(f=Sn.utils.toArray(f)),i=i||1e-9,s=s||0,g=g||1,ot=ot||1,o=o||"wheel,touch,pointer",c=c!==!1,l||(l=parseFloat(si.getComputedStyle(uo).lineHeight)||22);var kt,H,q,K,R,Lt,Rt,G=this,vt=0,Qt=0,wt=n.passive||!h&&n.passive!==!1,C=ar(a,Rn),S=ar(a,on),N=C(),nt=S(),$=~o.indexOf("touch")&&!~o.indexOf("pointer")&&Ri[0]==="pointerdown",et=Ra(a),dt=a.ownerDocument||Gr,pt=[0,0,0],_t=[0,0,0],$t=0,ct=function(){return $t=Ca()},gt=function(Ot,ne){return(G.event=Ot)&&f&&gv(Ot.target,f)||ne&&$&&Ot.pointerType!=="touch"||J&&J(Ot,ne)},Xt=function(){G._vx.reset(),G._vy.reset(),H.pause(),u&&u(G)},Ht=function(){var Ot=G.deltaX=eg(pt),ne=G.deltaY=eg(_t),Tt=Math.abs(Ot)>=i,jt=Math.abs(ne)>=i;I&&(Tt||jt)&&I(G,Ot,ne,pt,_t),Tt&&(A&&G.deltaX>0&&A(G),E&&G.deltaX<0&&E(G),M&&M(G),L&&G.deltaX<0!=vt<0&&L(G),vt=G.deltaX,pt[0]=pt[1]=pt[2]=0),jt&&(P&&G.deltaY>0&&P(G),T&&G.deltaY<0&&T(G),y&&y(G),k&&G.deltaY<0!=Qt<0&&k(G),Qt=G.deltaY,_t[0]=_t[1]=_t[2]=0),(K||q)&&(B&&B(G),q&&(m&&q===1&&m(G),b&&b(G),q=0),K=!1),Lt&&!(Lt=!1)&&Ct&&Ct(G),R&&(mt(G),R=!1),kt=0},Pt=function(Ot,ne,Tt){pt[Tt]+=Ot,_t[Tt]+=ne,G._vx.update(Ot),G._vy.update(ne),c?kt||(kt=requestAnimationFrame(Ht)):Ht()},se=function(Ot,ne){bt&&!Rt&&(G.axis=Rt=Math.abs(Ot)>Math.abs(ne)?"x":"y",Lt=!0),Rt!=="y"&&(pt[2]+=Ot,G._vx.update(Ot,!0)),Rt!=="x"&&(_t[2]+=ne,G._vy.update(ne,!0)),c?kt||(kt=requestAnimationFrame(Ht)):Ht()},Zt=function(Ot){if(!gt(Ot,1)){Ot=Aa(Ot,h);var ne=Ot.clientX,Tt=Ot.clientY,jt=ne-G.x,Bt=Tt-G.y,Wt=G.isDragging;G.x=ne,G.y=Tt,(Wt||(jt||Bt)&&(Math.abs(G.startX-ne)>=s||Math.abs(G.startY-Tt)>=s))&&(q||(q=Wt?2:1),Wt||(G.isDragging=!0),se(jt,Bt))}},ae=G.onPress=function(It){gt(It,1)||It&&It.button||(G.axis=Rt=null,H.pause(),G.isPressed=!0,It=Aa(It),vt=Qt=0,G.startX=G.x=It.clientX,G.startY=G.y=It.clientY,G._vx.reset(),G._vy.reset(),Xn(W?a:dt,Ri[1],Zt,wt,!0),G.deltaX=G.deltaY=0,v&&v(G))},U=G.onRelease=function(It){if(!gt(It,1)){Wn(W?a:dt,Ri[1],Zt,!0);var Ot=!isNaN(G.y-G.startY),ne=G.isDragging,Tt=ne&&(Math.abs(G.x-G.startX)>3||Math.abs(G.y-G.startY)>3),jt=Aa(It);!Tt&&Ot&&(G._vx.reset(),G._vy.reset(),h&&rt&&Sn.delayedCall(.08,function(){if(Ca()-$t>300&&!It.defaultPrevented){if(It.target.click)It.target.click();else if(dt.createEvent){var Bt=dt.createEvent("MouseEvents");Bt.initMouseEvent("click",!0,!0,si,1,jt.screenX,jt.screenY,jt.clientX,jt.clientY,!1,!1,!1,!1,0,null),It.target.dispatchEvent(Bt)}}})),G.isDragging=G.isGesturing=G.isPressed=!1,u&&ne&&!W&&H.restart(!0),q&&Ht(),p&&ne&&p(G),x&&x(G,Tt)}},St=function(Ot){return Ot.touches&&Ot.touches.length>1&&(G.isGesturing=!0)&&it(Ot,G.isDragging)},tt=function(){return(G.isGesturing=!1)||D(G)},st=function(Ot){if(!gt(Ot)){var ne=C(),Tt=S();Pt((ne-N)*ot,(Tt-nt)*ot,1),N=ne,nt=Tt,u&&H.restart(!0)}},yt=function(Ot){if(!gt(Ot)){Ot=Aa(Ot,h),mt&&(R=!0);var ne=(Ot.deltaMode===1?l:Ot.deltaMode===2?si.innerHeight:1)*g;Pt(Ot.deltaX*ne,Ot.deltaY*ne,0),u&&!W&&H.restart(!0)}},xt=function(Ot){if(!gt(Ot)){var ne=Ot.clientX,Tt=Ot.clientY,jt=ne-G.x,Bt=Tt-G.y;G.x=ne,G.y=Tt,K=!0,u&&H.restart(!0),(jt||Bt)&&se(jt,Bt)}},zt=function(Ot){G.event=Ot,z(G)},me=function(Ot){G.event=Ot,Z(G)},Fe=function(Ot){return gt(Ot)||Aa(Ot,h)&&j(G)};H=G._dc=Sn.delayedCall(d||.25,Xt).pause(),G.deltaX=G.deltaY=0,G._vx=Zl(0,50,!0),G._vy=Zl(0,50,!0),G.scrollX=C,G.scrollY=S,G.isDragging=G.isGesturing=G.isPressed=!1,rg(this),G.enable=function(It){return G.isEnabled||(Xn(et?dt:a,"scroll",ku),o.indexOf("scroll")>=0&&Xn(et?dt:a,"scroll",st,wt,at),o.indexOf("wheel")>=0&&Xn(a,"wheel",yt,wt,at),(o.indexOf("touch")>=0&&ng||o.indexOf("pointer")>=0)&&(Xn(a,Ri[0],ae,wt,at),Xn(dt,Ri[2],U),Xn(dt,Ri[3],U),rt&&Xn(a,"click",ct,!0,!0),j&&Xn(a,"click",Fe),it&&Xn(dt,"gesturestart",St),D&&Xn(dt,"gestureend",tt),z&&Xn(a,Ss+"enter",zt),Z&&Xn(a,Ss+"leave",me),B&&Xn(a,Ss+"move",xt)),G.isEnabled=!0,G.isDragging=G.isGesturing=G.isPressed=K=q=!1,G._vx.reset(),G._vy.reset(),N=C(),nt=S(),It&&It.type&&ae(It),At&&At(G)),G},G.disable=function(){G.isEnabled&&(ho.filter(function(It){return It!==G&&Ra(It.target)}).length||Wn(et?dt:a,"scroll",ku),G.isPressed&&(G._vx.reset(),G._vy.reset(),Wn(W?a:dt,Ri[1],Zt,!0)),Wn(et?dt:a,"scroll",st,at),Wn(a,"wheel",yt,at),Wn(a,Ri[0],ae,at),Wn(dt,Ri[2],U),Wn(dt,Ri[3],U),Wn(a,"click",ct,!0),Wn(a,"click",Fe),Wn(dt,"gesturestart",St),Wn(dt,"gestureend",tt),Wn(a,Ss+"enter",zt),Wn(a,Ss+"leave",me),Wn(a,Ss+"move",xt),G.isEnabled=G.isPressed=G.isDragging=!1,Gt&&Gt(G))},G.kill=G.revert=function(){G.disable();var It=ho.indexOf(G);It>=0&&ho.splice(It,1),or===G&&(or=0)},ho.push(G),W&&Ra(a)&&(or=G),G.enable(_)},dv(r,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),r})();tn.version="3.15.1";tn.create=function(r){return new tn(r)};tn.register=lg;tn.getAll=function(){return ho.slice()};tn.getById=function(r){return ho.filter(function(t){return t.vars.id===r})[0]};sg()&&Sn.registerPlugin(tn);var Ft,_o,pe,Re,mi,Ee,ju,uc,Ha,Oa,Ia,Jl,Pn,pc,Yu,$n,cg,hg,xo,Eg,zu,Ag,qn,qu,Cg,Rg,Xr,$u,tf,yo,ef,Yr,Zu,Vu,Kl=1,In=Date.now,Hu=In(),wi=0,Da=0,ug=function(t,e,n){var i=pi(t)&&(t.substr(0,6)==="clamp("||t.indexOf("max")>-1);return n["_"+e+"Clamp"]=i,i?t.substr(6,t.length-7):t},fg=function(t,e){return e&&(!pi(t)||t.substr(0,6)!=="clamp(")?"clamp("+t+")":t},_v=function r(){return Da&&requestAnimationFrame(r)},dg=function(){return pc=1},pg=function(){return pc=0},Wi=function(t){return t},La=function(t){return Math.round(t*1e5)/1e5||0},Pg=function(){return typeof window<"u"},Ig=function(){return Ft||Pg()&&(Ft=window.gsap)&&Ft.registerPlugin&&Ft},Rs=function(t){return!!~ju.indexOf(t)},Dg=function(t){return(t==="Height"?ef:pe["inner"+t])||mi["client"+t]||Ee["client"+t]},Lg=function(t){return lr(t,"getBoundingClientRect")||(Rs(t)?function(){return hc.width=pe.innerWidth,hc.height=ef,hc}:function(){return cr(t)})},xv=function(t,e,n){var i=n.d,s=n.d2,o=n.a;return(o=lr(t,"getBoundingClientRect"))?function(){return o()[i]}:function(){return(e?Dg(s):t["client"+s])||0}},yv=function(t,e){return!e||~Pi.indexOf(t)?Lg(t):function(){return hc}},Xi=function(t,e){var n=e.s,i=e.d2,s=e.d,o=e.a;return Math.max(0,(n="scroll"+i)&&(o=lr(t,n))?o()-Lg(t)()[s]:Rs(t)?(mi[n]||Ee[n])-Dg(i):t[n]-t["offset"+i])},Ql=function(t,e){for(var n=0;n<xo.length;n+=3)(!e||~e.indexOf(xo[n+1]))&&t(xo[n],xo[n+1],xo[n+2])},pi=function(t){return typeof t=="string"},Dn=function(t){return typeof t=="function"},Ua=function(t){return typeof t=="number"},ws=function(t){return typeof t=="object"},Pa=function(t,e,n){return t&&t.progress(e?0:1)&&n&&t.pause()},po=function(t,e,n){if(t.enabled){var i=t._ctx?t._ctx.add(function(){return e(t,n)}):e(t,n);i&&i.totalTime&&(t.callbackAnimation=i)}},mo=Math.abs,Ug="left",Ng="top",nf="right",rf="bottom",Es="width",As="height",Fa="Right",Ba="Left",ka="Top",za="Bottom",an="padding",bi="margin",Mo="Width",sf="Height",fn="px",Si=function(t){return pe.getComputedStyle(t.nodeType===Node.DOCUMENT_NODE?t.scrollingElement:t)},vv=function(t){var e=Si(t).position;t.style.position=e==="absolute"||e==="fixed"?e:"relative"},mg=function(t,e){for(var n in e)n in t||(t[n]=e[n]);return t},cr=function(t,e){var n=e&&Si(t)[Yu]!=="matrix(1, 0, 0, 1, 0, 0)"&&Ft.to(t,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),i=t.getBoundingClientRect?t.getBoundingClientRect():t.scrollingElement.getBoundingClientRect();return n&&n.progress(0).kill(),i},fc=function(t,e){var n=e.d2;return t["offset"+n]||t["client"+n]||0},Og=function(t){var e=[],n=t.labels,i=t.duration(),s;for(s in n)e.push(n[s]/i);return e},Mv=function(t){return function(e){return Ft.utils.snap(Og(t),e)}},of=function(t){var e=Ft.utils.snap(t),n=Array.isArray(t)&&t.slice(0).sort(function(i,s){return i-s});return n?function(i,s,o){o===void 0&&(o=.001);var a;if(!s)return e(i);if(s>0){for(i-=o,a=0;a<n.length;a++)if(n[a]>=i)return n[a];return n[a-1]}else for(a=n.length,i+=o;a--;)if(n[a]<=i)return n[a];return n[0]}:function(i,s,o){o===void 0&&(o=.001);var a=e(i);return!s||Math.abs(a-i)<o||a-i<0==s<0?a:e(s<0?i-t:i+t)}},bv=function(t){return function(e,n){return of(Og(t))(e,n.direction)}},jl=function(t,e,n,i){return n.split(",").forEach(function(s){return t(e,s,i)})},_n=function(t,e,n,i,s){return t.addEventListener(e,n,{passive:!i,capture:!!s})},gn=function(t,e,n,i){return t.removeEventListener(e,n,!!i)},tc=function(t,e,n){n=n&&n.wheelHandler,n&&(t(e,"wheel",n),t(e,"touchmove",n))},gg={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},ec={toggleActions:"play",anticipatePin:0},dc={top:0,left:0,center:.5,bottom:1,right:1},oc=function(t,e){if(pi(t)){var n=t.indexOf("="),i=~n?+(t.charAt(n-1)+1)*parseFloat(t.substr(n+1)):0;~n&&(t.indexOf("%")>n&&(i*=e/100),t=t.substr(0,n-1)),t=i+(t in dc?dc[t]*e:~t.indexOf("%")?parseFloat(t)*e/100:parseFloat(t)||0)}return t},nc=function(t,e,n,i,s,o,a,l){var c=s.startColor,h=s.endColor,u=s.fontSize,d=s.indent,f=s.fontWeight,g=Re.createElement("div"),_=Rs(n)||lr(n,"pinType")==="fixed",m=t.indexOf("scroller")!==-1,p=_?Ee:n.tagName==="IFRAME"?n.contentDocument.body:n,b=t.indexOf("start")!==-1,v=b?c:h,x="border-color:"+v+";font-size:"+u+";color:"+v+";font-weight:"+f+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return x+="position:"+((m||l)&&_?"fixed;":"absolute;"),(m||l||!_)&&(x+=(i===on?nf:rf)+":"+(o+parseFloat(d))+"px;"),a&&(x+="box-sizing:border-box;text-align:left;width:"+a.offsetWidth+"px;"),g._isStart=b,g.setAttribute("class","gsap-marker-"+t+(e?" marker-"+e:"")),g.style.cssText=x,g.innerText=e||e===0?t+"-"+e:t,p.children[0]?p.insertBefore(g,p.children[0]):p.appendChild(g),g._offset=g["offset"+i.op.d2],ac(g,0,i,b),g},ac=function(t,e,n,i){var s={display:"block"},o=n[i?"os2":"p2"],a=n[i?"p2":"os2"];t._isFlipped=i,s[n.a+"Percent"]=i?-100:0,s[n.a]=i?"1px":0,s["border"+o+Mo]=1,s["border"+a+Mo]=0,s[n.p]=e+"px",Ft.set(t,s)},de=[],Ju={},Ga,_g=function(){return In()-wi>34&&(Ga||(Ga=requestAnimationFrame(hr)))},go=function(){(!qn||!qn.isPressed||qn.startX>Ee.clientWidth)&&(ue.cache++,qn?Ga||(Ga=requestAnimationFrame(hr)):hr(),wi||Is("scrollStart"),wi=In())},Gu=function(){Rg=pe.innerWidth,Cg=pe.innerHeight},Na=function(t){ue.cache++,(t===!0||!Pn&&!Ag&&!Re.fullscreenElement&&!Re.webkitFullscreenElement&&(!qu||Rg!==pe.innerWidth||Math.abs(pe.innerHeight-Cg)>pe.innerHeight*.25))&&uc.restart(!0)},Ps={},Sv=[],Fg=function r(){return gn(oe,"scrollEnd",r)||Ts(!0)},Is=function(t){return Ps[t]&&Ps[t].map(function(e){return e()})||Sv},di=[],Bg=function(t){for(var e=0;e<di.length;e+=5)(!t||di[e+4]&&di[e+4].query===t)&&(di[e].style.cssText=di[e+1],di[e].getBBox&&di[e].setAttribute("transform",di[e+2]||""),di[e+3].uncache=1)},kg=function(){ue.cache++,ue.forEach(function(t){return Dn(t)&&(t.rec=t())})},af=function(t,e){var n;for($n=0;$n<de.length;$n++)n=de[$n],n&&(!e||n._ctx===e)&&(t?n.kill(1):n.revert(!0,!0));Yr=!0,e&&Bg(e),e||Is("revert")},zg=function(t,e){ue.cache++,(e||!Zn)&&ue.forEach(function(n){return Dn(n)&&n.cacheID++&&(n.rec=0)}),pi(t)&&(tf=t,pe.history.scrollRestoration!==t&&(pe.history.scrollRestoration=t))},Zn,Cs=0,xg,wv=function(){if(xg!==Cs){var t=xg=Cs;requestAnimationFrame(function(){return t===Cs&&Ts(!0)})}},Vg=function(){Ee.appendChild(yo),ef=!qn&&yo.offsetHeight||pe.innerHeight,Ee.removeChild(yo)},yg=function(t){return Ha(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(e){return e.style.display=t?"none":"block"})},Ts=function(t,e){if(mi=Re.documentElement,Ee=Re.body,ju=[pe,Re,mi,Ee],wi&&!t&&!Yr){_n(oe,"scrollEnd",Fg);return}Vg(),Zn=oe.isRefreshing=!0,Yr||kg();var n=Is("refreshInit");Eg&&oe.sort(),e||af(),ue.forEach(function(i){Dn(i)&&(i.smooth&&(i.target.style.scrollBehavior="auto"),i(0))}),de.slice(0).forEach(function(i){return i.refresh()}),Yr=!1,de.forEach(function(i){if(i._subPinOffset&&i.pin){var s=i.vars.horizontal?"offsetWidth":"offsetHeight",o=i.pin[s];i.revert(!0,1),i.adjustPinSpacing(i.pin[s]-o),i.refresh()}}),Zu=1,yg(!0),de.forEach(function(i){var s=Xi(i.scroller,i._dir),o=i.vars.end==="max"||i._endClamp&&i.end>s,a=i._startClamp&&i.start>=s;(o||a)&&i.setPositions(a?s-1:i.start,o?Math.max(a?s:i.start+1,s):i.end,!0)}),yg(!1),Zu=0,n.forEach(function(i){return i&&i.render&&i.render(-1)}),ue.forEach(function(i){Dn(i)&&(i.smooth&&requestAnimationFrame(function(){return i.target.style.scrollBehavior="smooth"}),i.rec&&i(i.rec))}),zg(tf,1),uc.pause(),Cs++,Zn=2,hr(2),de.forEach(function(i){return Dn(i.vars.onRefresh)&&i.vars.onRefresh(i)}),Zn=oe.isRefreshing=!1,Is("refresh")},Ku=0,lc=1,Va,hr=function(t){if(t===2||!Zn&&!Yr){oe.isUpdating=!0,Va&&Va.update(0);var e=de.length,n=In(),i=n-Hu>=50,s=e&&de[0].scroll();if(lc=Ku>s?-1:1,Zn||(Ku=s),i&&(wi&&!pc&&n-wi>200&&(wi=0,Is("scrollEnd")),Ia=Hu,Hu=n),lc<0){for($n=e;$n-- >0;)de[$n]&&de[$n].update(0,i);lc=1}else for($n=0;$n<e;$n++)de[$n]&&de[$n].update(0,i);oe.isUpdating=!1}Ga=0},Qu=[Ug,Ng,rf,nf,bi+za,bi+Fa,bi+ka,bi+Ba,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],cc=Qu.concat([Es,As,"boxSizing","max"+Mo,"max"+sf,"position",bi,an,an+ka,an+Fa,an+za,an+Ba]),Tv=function(t,e,n){vo(n);var i=t._gsap;if(i.spacerIsNative)vo(i.spacerState);else if(t._gsap.swappedIn){var s=e.parentNode;s&&(s.insertBefore(t,e),s.removeChild(e))}t._gsap.swappedIn=!1},Wu=function(t,e,n,i){if(!t._gsap.swappedIn){for(var s=Qu.length,o=e.style,a=t.style,l;s--;)l=Qu[s],o[l]=n[l];o.position=n.position==="absolute"?"absolute":"relative",n.display==="inline"&&(o.display="inline-block"),a[rf]=a[nf]="auto",o.flexBasis=n.flexBasis||"auto",o.overflow="visible",o.boxSizing="border-box",o[Es]=fc(t,Rn)+fn,o[As]=fc(t,on)+fn,o[an]=a[bi]=a[Ng]=a[Ug]="0",vo(i),a[Es]=a["max"+Mo]=n[Es],a[As]=a["max"+sf]=n[As],a[an]=n[an],t.parentNode!==e&&(t.parentNode.insertBefore(e,t),e.appendChild(t)),t._gsap.swappedIn=!0}},Ev=/([A-Z])/g,vo=function(t){if(t){var e=t.t.style,n=t.length,i=0,s,o;for((t.t._gsap||Ft.core.getCache(t.t)).uncache=1;i<n;i+=2)o=t[i+1],s=t[i],o?e[s]=o:e[s]&&e.removeProperty(s.replace(Ev,"-$1").toLowerCase())}},ic=function(t){for(var e=cc.length,n=t.style,i=[],s=0;s<e;s++)i.push(cc[s],n[cc[s]]);return i.t=t,i},Av=function(t,e,n){for(var i=[],s=t.length,o=n?8:0,a;o<s;o+=2)a=t[o],i.push(a,a in e?e[a]:t[o+1]);return i.t=t.t,i},hc={left:0,top:0},vg=function(t,e,n,i,s,o,a,l,c,h,u,d,f,g){Dn(t)&&(t=t(l)),pi(t)&&t.substr(0,3)==="max"&&(t=d+(t.charAt(4)==="="?oc("0"+t.substr(3),n):0));var _=f?f.time():0,m,p,b;if(f&&f.seek(0),isNaN(t)||(t=+t),Ua(t))f&&(t=Ft.utils.mapRange(f.scrollTrigger.start,f.scrollTrigger.end,0,d,t)),a&&ac(a,n,i,!0);else{Dn(e)&&(e=e(l));var v=(t||"0").split(" "),x,A,E,T;b=Yn(e,l)||Ee,x=cr(b)||{},(!x||!x.left&&!x.top)&&Si(b).display==="none"&&(T=b.style.display,b.style.display="block",x=cr(b),T?b.style.display=T:b.style.removeProperty("display")),A=oc(v[0],x[i.d]),E=oc(v[1]||"0",n),t=x[i.p]-c[i.p]-h+A+s-E,a&&ac(a,E,i,n-E<20||a._isStart&&E>20),n-=n-E}if(g&&(l[g]=t||-.001,t<0&&(t=0)),o){var P=t+n,M=o._isStart;m="scroll"+i.d2,ac(o,P,i,M&&P>20||!M&&(u?Math.max(Ee[m],mi[m]):o.parentNode[m])<=P+1),u&&(c=cr(a),u&&(o.style[i.op.p]=c[i.op.p]-i.op.m-o._offset+fn))}return f&&b&&(m=cr(b),f.seek(d),p=cr(b),f._caScrollDist=m[i.p]-p[i.p],t=t/f._caScrollDist*d),f&&f.seek(_),f?t:Math.round(t)},Cv=/(webkit|moz|length|cssText|inset)/i,Mg=function(t,e,n,i){if(t.parentNode!==e){var s=t.style,o,a;if(e===Ee){t._stOrig=s.cssText,a=Si(t);for(o in a)!+o&&!Cv.test(o)&&a[o]&&typeof s[o]=="string"&&o!=="0"&&(s[o]=a[o]);s.top=n,s.left=i}else s.cssText=t._stOrig;Ft.core.getCache(t).uncache=1,e.appendChild(t)}},Hg=function(t,e,n){var i=e,s=i;return function(o){var a=Math.round(t());return a!==i&&a!==s&&Math.abs(a-i)>3&&Math.abs(a-s)>3&&(o=a,n&&n()),s=i,i=Math.round(o),i}},rc=function(t,e,n){var i={};i[e.p]="+="+n,Ft.set(t,i)},bg=function(t,e){var n=ar(t,e),i="_scroll"+e.p2,s=function o(a,l,c,h,u){var d=o.tween,f=l.onComplete,g={};c=c||n();var _=Hg(n,c,function(){d.kill(),o.tween=0});return u=h&&u||0,h=h||a-c,d&&d.kill(),l[i]=a,l.inherit=!1,l.modifiers=g,g[i]=function(){return _(c+h*d.ratio+u*d.ratio*d.ratio)},l.onUpdate=function(){ue.cache++,o.tween&&hr()},l.onComplete=function(){o.tween=0,f&&f.call(d)},d=o.tween=Ft.to(t,l),d};return t[i]=n,n.wheelHandler=function(){return s.tween&&s.tween.kill()&&(s.tween=0)},_n(t,"wheel",n.wheelHandler),oe.isTouch&&_n(t,"touchmove",n.wheelHandler),s},oe=(function(){function r(e,n){_o||r.register(Ft)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),$u(this),this.init(e,n)}var t=r.prototype;return t.init=function(n,i){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!Da){this.update=this.refresh=this.kill=Wi;return}n=mg(pi(n)||Ua(n)||n.nodeType?{trigger:n}:n,ec);var s=n,o=s.onUpdate,a=s.toggleClass,l=s.id,c=s.onToggle,h=s.onRefresh,u=s.scrub,d=s.trigger,f=s.pin,g=s.pinSpacing,_=s.invalidateOnRefresh,m=s.anticipatePin,p=s.onScrubComplete,b=s.onSnapComplete,v=s.once,x=s.snap,A=s.pinReparent,E=s.pinSpacer,T=s.containerAnimation,P=s.fastScrollEnd,M=s.preventOverlaps,y=n.horizontal||n.containerAnimation&&n.horizontal!==!1?Rn:on,I=!u&&u!==0,L=Yn(n.scroller||pe),k=Ft.core.getCache(L),z=Rs(L),Z=("pinType"in n?n.pinType:lr(L,"pinType")||z&&"fixed")==="fixed",B=[n.onEnter,n.onLeave,n.onEnterBack,n.onLeaveBack],J=I&&n.toggleActions.split(" "),W="markers"in n?n.markers:ec.markers,it=z?0:parseFloat(Si(L)["border"+y.p2+Mo])||0,D=this,mt=n.onRefreshInit&&function(){return n.onRefreshInit(D)},At=xv(L,z,y),Gt=yv(L,z),j=0,ot=0,at=0,rt=ar(L,y),bt,Ct,kt,H,q,K,R,Lt,Rt,G,vt,Qt,wt,C,S,N,nt,$,et,dt,pt,_t,$t,ct,gt,Xt,Ht,Pt,se,Zt,ae,U,St,tt,st,yt,xt,zt,me;if(D._startClamp=D._endClamp=!1,D._dir=y,m*=45,D.scroller=L,D.scroll=T?T.time.bind(T):rt,H=rt(),Yr&&rt.rec==null&&(rt.rec=H),D.vars=n,i=i||n.animation,"refreshPriority"in n&&(Eg=1,n.refreshPriority===-9999&&(Va=D)),k.tweenScroll=k.tweenScroll||{top:bg(L,on),left:bg(L,Rn)},D.tweenTo=bt=k.tweenScroll[y.p],D.scrubDuration=function(Tt){St=Ua(Tt)&&Tt,St?U?U.duration(Tt):U=Ft.to(i,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:St,paused:!0,onComplete:function(){return p&&p(D)}}):(U&&U.progress(1).kill(),U=0)},i&&(i.vars.lazy=!1,i._initted&&!D.isReverted||i.vars.immediateRender!==!1&&n.immediateRender!==!1&&i.duration()&&i.render(0,!0,!0),D.animation=i.pause(),i.scrollTrigger=D,D.scrubDuration(u),Zt=0,l||(l=i.vars.id)),x&&((!ws(x)||x.push)&&(x={snapTo:x}),"scrollBehavior"in Ee.style&&Ft.set(z?[Ee,mi]:L,{scrollBehavior:"auto"}),ue.forEach(function(Tt){return Dn(Tt)&&Tt.target===(z?Re.scrollingElement||mi:L)&&(Tt.smooth=!1)}),kt=Dn(x.snapTo)?x.snapTo:x.snapTo==="labels"?Mv(i):x.snapTo==="labelsDirectional"?bv(i):x.directional!==!1?function(Tt,jt){return of(x.snapTo)(Tt,In()-ot<500?0:jt.direction)}:Ft.utils.snap(x.snapTo),tt=x.duration||{min:.1,max:2},tt=ws(tt)?Oa(tt.min,tt.max):Oa(tt,tt),st=Ft.delayedCall(x.delay||St/2||.1,function(){var Tt=rt(),jt=In()-ot<500,Bt=bt.tween;if((jt||Math.abs(D.getVelocity())<10)&&!Bt&&!pc&&j!==Tt){var Wt=(Tt-K)/C,Ve=i&&!I?i.totalProgress():Wt,le=jt?0:(Ve-ae)/(In()-Ia)*1e3||0,Ae=Ft.utils.clamp(-Wt,1-Wt,mo(le/2)*le/.185),Xe=Wt+(x.inertia===!1?0:Ae),we,Me,xe=x,cn=xe.onStart,Ce=xe.onInterrupt,rn=xe.onComplete;if(we=kt(Xe,D),Ua(we)||(we=Xe),Me=Math.max(0,Math.round(K+we*C)),Tt<=R&&Tt>=K&&Me!==Tt){if(Bt&&!Bt._initted&&Bt.data<=mo(Me-Tt))return;x.inertia===!1&&(Ae=we-Wt),bt(Me,{duration:tt(mo(Math.max(mo(Xe-Ve),mo(we-Ve))*.185/le/.05||0)),ease:x.ease||"power3",data:mo(Me-Tt),onInterrupt:function(){return st.restart(!0)&&Ce&&po(D,Ce)},onComplete:function(){D.update(),j=rt(),i&&!I&&(U?U.resetTo("totalProgress",we,i._tTime/i._tDur):i.progress(we)),Zt=ae=i&&!I?i.totalProgress():D.progress,b&&b(D),rn&&po(D,rn)}},Tt,Ae*C,Me-Tt-Ae*C),cn&&po(D,cn,bt.tween)}}else D.isActive&&j!==Tt&&st.restart(!0)}).pause()),l&&(Ju[l]=D),d=D.trigger=Yn(d||f!==!0&&f),me=d&&d._gsap&&d._gsap.stRevert,me&&(me=me(D)),f=f===!0?d:Yn(f),pi(a)&&(a={targets:d,className:a}),f&&(g===!1||g===bi||(g=!g&&f.parentNode&&f.parentNode.style&&Si(f.parentNode).display==="flex"?!1:an),D.pin=f,Ct=Ft.core.getCache(f),Ct.spacer?S=Ct.pinState:(E&&(E=Yn(E),E&&!E.nodeType&&(E=E.current||E.nativeElement),Ct.spacerIsNative=!!E,E&&(Ct.spacerState=ic(E))),Ct.spacer=$=E||Re.createElement("div"),$.classList.add("pin-spacer"),l&&$.classList.add("pin-spacer-"+l),Ct.pinState=S=ic(f)),n.force3D!==!1&&Ft.set(f,{force3D:!0}),D.spacer=$=Ct.spacer,se=Si(f),ct=se[g+y.os2],dt=Ft.getProperty(f),pt=Ft.quickSetter(f,y.a,fn),Wu(f,$,se),nt=ic(f)),W){Qt=ws(W)?mg(W,gg):gg,G=nc("scroller-start",l,L,y,Qt,0),vt=nc("scroller-end",l,L,y,Qt,0,G),et=G["offset"+y.op.d2];var Fe=Yn(lr(L,"content")||L);Lt=this.markerStart=nc("start",l,Fe,y,Qt,et,0,T),Rt=this.markerEnd=nc("end",l,Fe,y,Qt,et,0,T),T&&(zt=Ft.quickSetter([Lt,Rt],y.a,fn)),!Z&&!(Pi.length&&lr(L,"fixedMarkers")===!0)&&(vv(z?Ee:L),Ft.set([G,vt],{force3D:!0}),Xt=Ft.quickSetter(G,y.a,fn),Pt=Ft.quickSetter(vt,y.a,fn))}if(T){var It=T.vars.onUpdate,Ot=T.vars.onUpdateParams;T.eventCallback("onUpdate",function(){D.update(0,0,1),It&&It.apply(T,Ot||[])})}if(D.previous=function(){return de[de.indexOf(D)-1]},D.next=function(){return de[de.indexOf(D)+1]},D.revert=function(Tt,jt){if(!jt)return D.kill(!0);var Bt=Tt!==!1||!D.enabled,Wt=Pn;Bt!==D.isReverted&&(Bt&&(yt=Math.max(rt(),D.scroll.rec||0),at=D.progress,xt=i&&i.progress()),Lt&&[Lt,Rt,G,vt].forEach(function(Ve){return Ve.style.display=Bt?"none":"block"}),Bt&&(Pn=D,D.update(Bt)),f&&(!A||!D.isActive)&&(Bt?Tv(f,$,S):Wu(f,$,Si(f),gt)),Bt||D.update(Bt),Pn=Wt,D.isReverted=Bt)},D.refresh=function(Tt,jt,Bt,Wt){if(!((Pn||!D.enabled)&&!jt)){if(f&&Tt&&wi){_n(r,"scrollEnd",Fg);return}!Zn&&mt&&mt(D),Pn=D,bt.tween&&!Bt&&(bt.tween.kill(),bt.tween=0),U&&U.pause(),_&&i&&(i.revert({kill:!1}).invalidate(),i.getChildren?i.getChildren(!0,!0,!1).forEach(function(ke){return ke.vars.immediateRender&&ke.render(0,!0,!0)}):i.vars.immediateRender&&i.render(0,!0,!0)),D.isReverted||D.revert(!0,!0),D._subPinOffset=!1;var Ve=At(),le=Gt(),Ae=T?T.duration():Xi(L,y),Xe=C<=.01||!C,we=0,Me=Wt||0,xe=ws(Bt)?Bt.end:n.end,cn=n.endTrigger||d,Ce=ws(Bt)?Bt.start:n.start||(n.start===0||!d?0:f?"0 0":"0 100%"),rn=D.pinnedContainer=n.pinnedContainer&&Yn(n.pinnedContainer,D),w=d&&Math.max(0,de.indexOf(D))||0,F=w,Y,X,V,ht,lt,Mt,Et,Jt,Kt,Ut,ie,ye,ve;for(W&&ws(Bt)&&(ye=Ft.getProperty(G,y.p),ve=Ft.getProperty(vt,y.p));F-- >0;)Mt=de[F],Mt.end||Mt.refresh(0,1)||(Pn=D),Et=Mt.pin,Et&&(Et===d||Et===f||Et===rn)&&!Mt.isReverted&&(Ut||(Ut=[]),Ut.unshift(Mt),Mt.revert(!0,!0)),Mt!==de[F]&&(w--,F--);for(Dn(Ce)&&(Ce=Ce(D)),Ce=ug(Ce,"start",D),K=vg(Ce,d,Ve,y,rt(),Lt,G,D,le,it,Z,Ae,T,D._startClamp&&"_startClamp")||(f?-.001:0),Dn(xe)&&(xe=xe(D)),pi(xe)&&!xe.indexOf("+=")&&(~xe.indexOf(" ")?xe=(pi(Ce)?Ce.split(" ")[0]:"")+xe:(we=oc(xe.substr(2),Ve),xe=pi(Ce)?Ce:(T?Ft.utils.mapRange(0,T.duration(),T.scrollTrigger.start,T.scrollTrigger.end,K):K)+we,cn=d)),xe=ug(xe,"end",D),R=Math.max(K,vg(xe||(cn?"100% 0":Ae),cn,Ve,y,rt()+we,Rt,vt,D,le,it,Z,Ae,T,D._endClamp&&"_endClamp"))||-.001,we=0,F=w;F--;)Mt=de[F]||{},Et=Mt.pin,Et&&Mt.start-Mt._pinPush<=K&&!T&&Mt.end>0&&(Y=Mt.end-(D._startClamp?Math.max(0,Mt.start):Mt.start),(Et===d&&Mt.start-Mt._pinPush<K||Et===rn)&&isNaN(Ce)&&(we+=Y*(1-Mt.progress)),Et===f&&(Me+=Y));if(K+=we,R+=we,D._startClamp&&(D._startClamp+=we),D._endClamp&&!Zn&&(D._endClamp=R||-.001,R=Math.min(R,Xi(L,y))),C=R-K||(K-=.01)&&.001,Xe&&(at=Ft.utils.clamp(0,1,Ft.utils.normalize(K,R,yt))),D._pinPush=Me,Lt&&we&&(Y={},Y[y.a]="+="+we,rn&&(Y[y.p]="-="+rt()),Ft.set([Lt,Rt],Y)),f&&!(Zu&&D.end>=Xi(L,y)))Y=Si(f),ht=y===on,V=rt(),_t=parseFloat(dt(y.a))+Me,!Ae&&R>1&&(ie=(z?Re.scrollingElement||mi:L).style,ie={style:ie,value:ie["overflow"+y.a.toUpperCase()]},z&&Si(Ee)["overflow"+y.a.toUpperCase()]!=="scroll"&&(ie.style["overflow"+y.a.toUpperCase()]="scroll")),Wu(f,$,Y),nt=ic(f),X=cr(f,!0),Jt=Z&&ar(L,ht?Rn:on)(),g?(gt=[g+y.os2,C+Me+fn],gt.t=$,F=g===an?fc(f,y)+C+Me:0,F&&(gt.push(y.d,F+fn),$.style.flexBasis!=="auto"&&($.style.flexBasis=F+fn)),vo(gt),rn&&de.forEach(function(ke){ke.pin===rn&&ke.vars.pinSpacing!==!1&&(ke._subPinOffset=!0)}),Z&&rt(yt)):(F=fc(f,y),F&&$.style.flexBasis!=="auto"&&($.style.flexBasis=F+fn)),Z&&(lt={top:X.top+(ht?V-K:Jt)+fn,left:X.left+(ht?Jt:V-K)+fn,boxSizing:"border-box",position:"fixed"},lt[Es]=lt["max"+Mo]=Math.ceil(X.width)+fn,lt[As]=lt["max"+sf]=Math.ceil(X.height)+fn,lt[bi]=lt[bi+ka]=lt[bi+Fa]=lt[bi+za]=lt[bi+Ba]="0",lt[an]=Y[an],lt[an+ka]=Y[an+ka],lt[an+Fa]=Y[an+Fa],lt[an+za]=Y[an+za],lt[an+Ba]=Y[an+Ba],N=Av(S,lt,A),Zn&&rt(0)),i?(Kt=i._initted,zu(1),i.render(i.duration(),!0,!0),$t=dt(y.a)-_t+C+Me,Ht=Math.abs(C-$t)>1,Z&&Ht&&N.splice(N.length-2,2),i.render(0,!0,!0),Kt||i.invalidate(!0),i.parent||i.totalTime(i.totalTime()),zu(0)):$t=C,ie&&(ie.value?ie.style["overflow"+y.a.toUpperCase()]=ie.value:ie.style.removeProperty("overflow-"+y.a));else if(d&&rt()&&!T)for(X=d.parentNode;X&&X!==Ee;)X._pinOffset&&(K-=X._pinOffset,R-=X._pinOffset),X=X.parentNode;Ut&&Ut.forEach(function(ke){return ke.revert(!1,!0)}),D.start=K,D.end=R,H=q=Zn?yt:rt(),!T&&!Zn&&!Yr&&(H<yt&&rt(yt),D.scroll.rec=0),D.revert(!1,!0),ot=In(),st&&(j=-1,st.restart(!0)),Pn=0,i&&I&&(i._initted||xt)&&i.progress()!==xt&&i.progress(xt||0,!0).render(i.time(),!0,!0),(Xe||at!==D.progress||T||_||i&&!i._initted)&&(i&&!I&&(i._initted||at||i.vars.immediateRender!==!1)&&i.totalProgress(T&&K<-.001&&!at?Ft.utils.normalize(K,R,0):at,!0),D.progress=Xe||(H-K)/C===at?0:at),f&&g&&($._pinOffset=Math.round(D.progress*$t)),U&&U.invalidate(),isNaN(ye)||(ye-=Ft.getProperty(G,y.p),ve-=Ft.getProperty(vt,y.p),rc(G,y,ye),rc(Lt,y,ye-(Wt||0)),rc(vt,y,ve),rc(Rt,y,ve-(Wt||0))),Xe&&!Zn&&D.update(),h&&!Zn&&!wt&&(wt=!0,h(D),wt=!1)}},D.getVelocity=function(){return(rt()-q)/(In()-Ia)*1e3||0},D.endAnimation=function(){Pa(D.callbackAnimation),i&&(U?U.progress(1):i.paused()?I||Pa(i,D.direction<0,1):Pa(i,i.reversed()))},D.labelToScroll=function(Tt){return i&&i.labels&&(K||D.refresh()||K)+i.labels[Tt]/i.duration()*C||0},D.getTrailing=function(Tt){var jt=de.indexOf(D),Bt=D.direction>0?de.slice(0,jt).reverse():de.slice(jt+1);return(pi(Tt)?Bt.filter(function(Wt){return Wt.vars.preventOverlaps===Tt}):Bt).filter(function(Wt){return D.direction>0?Wt.end<=K:Wt.start>=R})},D.update=function(Tt,jt,Bt){if(!(T&&!Bt&&!Tt)){var Wt=Zn===!0?yt:D.scroll(),Ve=Tt?0:(Wt-K)/C,le=Ve<0?0:Ve>1?1:Ve||0,Ae=D.progress,Xe,we,Me,xe,cn,Ce,rn,w;if(jt&&(q=H,H=T?rt():Wt,x&&(ae=Zt,Zt=i&&!I?i.totalProgress():le)),m&&f&&!Pn&&!Kl&&wi&&(!le&&K<Wt+(Wt-q)/(In()-Ia)*m?le=1e-4:le===1&&R>Wt+(Wt-q)/(In()-Ia)*m&&(le=.9999)),le!==Ae&&D.enabled){if(Xe=D.isActive=!!le&&le<1,we=!!Ae&&Ae<1,Ce=Xe!==we,cn=Ce||!!le!=!!Ae,D.direction=le>Ae?1:-1,D.progress=le,cn&&!Pn&&(Me=le&&!Ae?0:le===1?1:Ae===1?2:3,I&&(xe=!Ce&&J[Me+1]!=="none"&&J[Me+1]||J[Me],w=i&&(xe==="complete"||xe==="reset"||xe in i))),M&&(Ce||w)&&(w||u||!i)&&(Dn(M)?M(D):D.getTrailing(M).forEach(function(V){return V.endAnimation()})),I||(U&&!Pn&&!Kl?(U._dp._time-U._start!==U._time&&U.render(U._dp._time-U._start),U.resetTo?U.resetTo("totalProgress",le,i._tTime/i._tDur):(U.vars.totalProgress=le,U.invalidate().restart())):i&&i.totalProgress(le,!!(Pn&&(ot||Tt)))),f){if(Tt&&g&&($.style[g+y.os2]=ct),!Z)pt(La(_t+$t*le));else if(cn){if(rn=!Tt&&le>Ae&&R+1>Wt&&Wt+1>=Xi(L,y),A)if(!Tt&&(Xe||rn)){var F=cr(f,!0),Y=Wt-K;Mg(f,Ee,F.top+(y===on?Y:0)+fn,F.left+(y===on?0:Y)+fn)}else Mg(f,$);vo(Xe||rn?N:nt),Ht&&le<1&&Xe||pt(_t+(le===1&&!rn?$t:0))}}x&&!bt.tween&&!Pn&&!Kl&&st.restart(!0),a&&(Ce||v&&le&&(le<1||!Vu))&&Ha(a.targets).forEach(function(V){return V.classList[Xe||v?"add":"remove"](a.className)}),o&&!I&&!Tt&&o(D),cn&&!Pn?(I&&(w&&(xe==="complete"?i.pause().totalProgress(1):xe==="reset"?i.restart(!0).pause():xe==="restart"?i.restart(!0):i[xe]()),o&&o(D)),(Ce||!Vu)&&(c&&Ce&&po(D,c),B[Me]&&po(D,B[Me]),v&&(le===1?D.kill(!1,1):B[Me]=0),Ce||(Me=le===1?1:3,B[Me]&&po(D,B[Me]))),P&&!Xe&&Math.abs(D.getVelocity())>(Ua(P)?P:2500)&&(Pa(D.callbackAnimation),U?U.progress(1):Pa(i,xe==="reverse"?1:!le,1))):I&&o&&!Pn&&o(D)}if(Pt){var X=T?Wt/T.duration()*(T._caScrollDist||0):Wt;Xt(X+(G._isFlipped?1:0)),Pt(X)}zt&&zt(-Wt/T.duration()*(T._caScrollDist||0))}},D.enable=function(Tt,jt){D.enabled||(D.enabled=!0,_n(L,"resize",Na),z||_n(L,"scroll",go),mt&&_n(r,"refreshInit",mt),Tt!==!1&&(D.progress=at=0,H=q=j=rt()),jt!==!1&&D.refresh())},D.getTween=function(Tt){return Tt&&bt?bt.tween:U},D.setPositions=function(Tt,jt,Bt,Wt){if(T){var Ve=T.scrollTrigger,le=T.duration(),Ae=Ve.end-Ve.start;Tt=Ve.start+Ae*Tt/le,jt=Ve.start+Ae*jt/le}D.refresh(!1,!1,{start:fg(Tt,Bt&&!!D._startClamp),end:fg(jt,Bt&&!!D._endClamp)},Wt),D.update()},D.adjustPinSpacing=function(Tt){if(gt&&Tt){var jt=gt.indexOf(y.d)+1;gt[jt]=parseFloat(gt[jt])+Tt+fn,gt[1]=parseFloat(gt[1])+Tt+fn,vo(gt)}},D.disable=function(Tt,jt){if(Tt!==!1&&D.revert(!0,!0),D.enabled&&(D.enabled=D.isActive=!1,jt||U&&U.pause(),yt=0,Ct&&(Ct.uncache=1),mt&&gn(r,"refreshInit",mt),st&&(st.pause(),bt.tween&&bt.tween.kill()&&(bt.tween=0)),!z)){for(var Bt=de.length;Bt--;)if(de[Bt].scroller===L&&de[Bt]!==D)return;gn(L,"resize",Na),z||gn(L,"scroll",go)}},D.kill=function(Tt,jt){D.disable(Tt,jt),U&&!jt&&U.kill(),l&&delete Ju[l];var Bt=de.indexOf(D);Bt>=0&&de.splice(Bt,1),Bt===$n&&lc>0&&$n--,Bt=0,de.forEach(function(Wt){return Wt.scroller===D.scroller&&(Bt=1)}),Bt||Zn||Yr||(D.scroll.rec=0),i&&(i.scrollTrigger=null,Tt&&i.revert({kill:!1}),jt||i.kill()),Lt&&[Lt,Rt,G,vt].forEach(function(Wt){return Wt.parentNode&&Wt.parentNode.removeChild(Wt)}),Va===D&&(Va=0),f&&(Ct&&(Ct.uncache=1),Bt=0,de.forEach(function(Wt){return Wt.pin===f&&Bt++}),Bt||(Ct.spacer=0)),n.onKill&&n.onKill(D)},de.push(D),D.enable(!1,!1),me&&me(D),i&&i.add&&!C){var ne=D.update;D.update=function(){D.update=ne,ue.cache++,K||R||D.refresh()},Ft.delayedCall(.01,D.update),C=.01,K=R=0}else D.refresh();f&&wv()},r.register=function(n){return _o||(Ft=n||Ig(),Pg()&&window.document&&r.enable(),_o=Da),_o},r.defaults=function(n){if(n)for(var i in n)ec[i]=n[i];return ec},r.disable=function(n,i){Da=0,de.forEach(function(o){return o[i?"kill":"disable"](n)}),gn(pe,"wheel",go),gn(Re,"scroll",go),clearInterval(Jl),gn(Re,"touchcancel",Wi),gn(Ee,"touchstart",Wi),jl(gn,Re,"pointerdown,touchstart,mousedown",dg),jl(gn,Re,"pointerup,touchend,mouseup",pg),uc.kill(),Ql(gn);for(var s=0;s<ue.length;s+=3)tc(gn,ue[s],ue[s+1]),tc(gn,ue[s],ue[s+2])},r.enable=function(){if(pe=window,Re=document,mi=Re.documentElement,Ee=Re.body,Ft){if(Ha=Ft.utils.toArray,Oa=Ft.utils.clamp,$u=Ft.core.context||Wi,zu=Ft.core.suppressOverwrites||Wi,tf=pe.history.scrollRestoration||"auto",Ku=pe.pageYOffset||0,Ft.core.globals("ScrollTrigger",r),Ee){Da=1,yo=document.createElement("div"),yo.style.height="100vh",yo.style.position="absolute",Vg(),_v(),tn.register(Ft),r.isTouch=tn.isTouch,Xr=tn.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),qu=tn.isTouch===1,_n(pe,"wheel",go),ju=[pe,Re,mi,Ee],Ft.matchMedia?(r.matchMedia=function(h){var u=Ft.matchMedia(),d;for(d in h)u.add(d,h[d]);return u},Ft.addEventListener("matchMediaInit",function(){kg(),af()}),Ft.addEventListener("matchMediaRevert",function(){return Bg()}),Ft.addEventListener("matchMedia",function(){Ts(0,1),Is("matchMedia")}),Ft.matchMedia().add("(orientation: portrait)",function(){return Gu(),Gu})):console.warn("Requires GSAP 3.11.0 or later"),Gu(),_n(Re,"scroll",go);var n=Ee.hasAttribute("style"),i=Ee.style,s=i.borderTopStyle,o=Ft.core.Animation.prototype,a,l;for(o.revert||Object.defineProperty(o,"revert",{value:function(){return this.time(-.01,!0)}}),i.borderTopStyle="solid",a=cr(Ee),on.m=Math.round(a.top+on.sc())||0,Rn.m=Math.round(a.left+Rn.sc())||0,s?i.borderTopStyle=s:i.removeProperty("border-top-style"),n||(Ee.setAttribute("style",""),Ee.removeAttribute("style")),Jl=setInterval(_g,250),Ft.delayedCall(.5,function(){return Kl=0}),_n(Re,"touchcancel",Wi),_n(Ee,"touchstart",Wi),jl(_n,Re,"pointerdown,touchstart,mousedown",dg),jl(_n,Re,"pointerup,touchend,mouseup",pg),Yu=Ft.utils.checkPrefix("transform"),cc.push(Yu),_o=In(),uc=Ft.delayedCall(.2,Ts).pause(),xo=[Re,"visibilitychange",function(){var h=pe.innerWidth,u=pe.innerHeight;Re.hidden?(cg=h,hg=u):(cg!==h||hg!==u)&&Na()},Re,"DOMContentLoaded",Ts,pe,"load",Ts,pe,"resize",Na],Ql(_n),de.forEach(function(h){return h.enable(0,1)}),l=0;l<ue.length;l+=3)tc(gn,ue[l],ue[l+1]),tc(gn,ue[l],ue[l+2])}else if(Re){var c=function h(){r.enable(),Re.removeEventListener("DOMContentLoaded",h)};Re.addEventListener("DOMContentLoaded",c)}}},r.config=function(n){"limitCallbacks"in n&&(Vu=!!n.limitCallbacks);var i=n.syncInterval;i&&clearInterval(Jl)||(Jl=i)&&setInterval(_g,i),"ignoreMobileResize"in n&&(qu=r.isTouch===1&&n.ignoreMobileResize),"autoRefreshEvents"in n&&(Ql(gn)||Ql(_n,n.autoRefreshEvents||"none"),Ag=(n.autoRefreshEvents+"").indexOf("resize")===-1)},r.scrollerProxy=function(n,i){var s=Yn(n),o=ue.indexOf(s),a=Rs(s);~o&&ue.splice(o,a?6:2),i&&(a?Pi.unshift(pe,i,Ee,i,mi,i):Pi.unshift(s,i))},r.clearMatchMedia=function(n){de.forEach(function(i){return i._ctx&&i._ctx.query===n&&i._ctx.kill(!0,!0)})},r.isInViewport=function(n,i,s){var o=(pi(n)?Yn(n):n).getBoundingClientRect(),a=o[s?Es:As]*i||0;return s?o.right-a>0&&o.left+a<pe.innerWidth:o.bottom-a>0&&o.top+a<pe.innerHeight},r.positionInViewport=function(n,i,s){pi(n)&&(n=Yn(n));var o=n.getBoundingClientRect(),a=o[s?Es:As],l=i==null?a/2:i in dc?dc[i]*a:~i.indexOf("%")?parseFloat(i)*a/100:parseFloat(i)||0;return s?(o.left+l)/pe.innerWidth:(o.top+l)/pe.innerHeight},r.killAll=function(n){if(de.slice(0).forEach(function(s){return s.vars.id!=="ScrollSmoother"&&s.kill()}),n!==!0){var i=Ps.killAll||[];Ps={},i.forEach(function(s){return s()})}},r})();oe.version="3.15.1";oe.saveStyles=function(r){return r?Ha(r).forEach(function(t){if(t&&t.style){var e=di.indexOf(t);e>=0&&di.splice(e,5),di.push(t,t.style.cssText,t.getBBox&&t.getAttribute("transform"),Ft.core.getCache(t),$u())}}):di};oe.revert=function(r,t){return af(!r,t)};oe.create=function(r,t){return new oe(r,t)};oe.refresh=function(r){return r?Na(!0):(_o||oe.register())&&Ts(!0)};oe.update=function(r){return++ue.cache&&hr(r===!0?2:0)};oe.clearScrollMemory=zg;oe.maxScroll=function(r,t){return Xi(r,t?Rn:on)};oe.getScrollFunc=function(r,t){return ar(Yn(r),t?Rn:on)};oe.getById=function(r){return Ju[r]};oe.getAll=function(){return de.filter(function(r){return r.vars.id!=="ScrollSmoother"})};oe.isScrolling=function(){return!!wi};oe.snapDirectional=of;oe.addEventListener=function(r,t){var e=Ps[r]||(Ps[r]=[]);~e.indexOf(t)||e.push(t)};oe.removeEventListener=function(r,t){var e=Ps[r],n=e&&e.indexOf(t);n>=0&&e.splice(n,1)};oe.batch=function(r,t){var e=[],n={},i=t.interval||.016,s=t.batchMax||1e9,o=function(c,h){var u=[],d=[],f=Ft.delayedCall(i,function(){h(u,d),u=[],d=[]}).pause();return function(g){u.length||f.restart(!0),u.push(g.trigger),d.push(g),s<=u.length&&f.progress(1)}},a;for(a in t)n[a]=a.substr(0,2)==="on"&&Dn(t[a])&&a!=="onRefreshInit"?o(a,t[a]):t[a];return Dn(s)&&(s=s(),_n(oe,"refresh",function(){return s=t.batchMax()})),Ha(r).forEach(function(l){var c={};for(a in n)c[a]=n[a];c.trigger=l,e.push(oe.create(c))}),e};var Sg=function(t,e,n,i){return e>i?t(i):e<0&&t(0),n>i?(i-e)/(n-e):n<0?e/(e-n):1},Xu=function r(t,e){e===!0?t.style.removeProperty("touch-action"):t.style.touchAction=e===!0?"auto":e?"pan-"+e+(tn.isTouch?" pinch-zoom":""):"none",t===mi&&r(Ee,e)},sc={auto:1,scroll:1},Rv=function(t){var e=t.event,n=t.target,i=t.axis,s=(e.changedTouches?e.changedTouches[0]:e).target,o=s._gsap||Ft.core.getCache(s),a=In(),l;if(!o._isScrollT||a-o._isScrollT>2e3){for(;s&&s!==Ee&&(s.scrollHeight<=s.clientHeight&&s.scrollWidth<=s.clientWidth||!(sc[(l=Si(s)).overflowY]||sc[l.overflowX]));)s=s.parentNode;o._isScroll=s&&s!==n&&!Rs(s)&&(sc[(l=Si(s)).overflowY]||sc[l.overflowX]),o._isScrollT=a}(o._isScroll||i==="x")&&(e.stopPropagation(),e._gsapAllow=!0)},Gg=function(t,e,n,i){return tn.create({target:t,capture:!0,debounce:!1,lockAxis:!0,type:e,onWheel:i=i&&Rv,onPress:i,onDrag:i,onScroll:i,onEnable:function(){return n&&_n(Re,tn.eventTypes[0],Tg,!1,!0)},onDisable:function(){return gn(Re,tn.eventTypes[0],Tg,!0)}})},Pv=/(input|label|select|textarea)/i,wg,Tg=function(t){var e=Pv.test(t.target.tagName);(e||wg)&&(t._gsapAllow=!0,wg=e)},Iv=function(t){ws(t)||(t={}),t.preventDefault=t.isNormalizer=t.allowClicks=!0,t.type||(t.type="wheel,touch"),t.debounce=!!t.debounce,t.id=t.id||"normalizer";var e=t,n=e.normalizeScrollX,i=e.momentum,s=e.allowNestedScroll,o=e.onRelease,a,l,c=Yn(t.target)||mi,h=Ft.core.globals().ScrollSmoother,u=h&&h.get(),d=Xr&&(t.content&&Yn(t.content)||u&&t.content!==!1&&!u.smooth()&&u.content()),f=ar(c,on),g=ar(c,Rn),_=1,m=(tn.isTouch&&pe.visualViewport?pe.visualViewport.scale*pe.visualViewport.width:pe.outerWidth)/pe.innerWidth,p=0,b=Dn(i)?function(){return i(a)}:function(){return i||2.8},v,x,A=Gg(c,t.type,!0,s),E=function(){return x=!1},T=Wi,P=Wi,M=function(){l=Xi(c,on),P=Oa(Xr?1:0,l),n&&(T=Oa(0,Xi(c,Rn))),v=Cs},y=function(){d._gsap.y=La(parseFloat(d._gsap.y)+f.offset)+"px",d.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(d._gsap.y)+", 0, 1)",f.offset=f.cacheID=0},I=function(){if(x){requestAnimationFrame(E);var W=La(a.deltaY/2),it=P(f.v-W);if(d&&it!==f.v+f.offset){f.offset=it-f.v;var D=La((parseFloat(d&&d._gsap.y)||0)-f.offset);d.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+D+", 0, 1)",d._gsap.y=D+"px",f.cacheID=ue.cache,hr()}return!0}f.offset&&y(),x=!0},L,k,z,Z,B=function(){M(),L.isActive()&&L.vars.scrollY>l&&(f()>l?L.progress(1)&&f(l):L.resetTo("scrollY",l))};return d&&Ft.set(d,{y:"+=0"}),t.ignoreCheck=function(J){return Xr&&J.type==="touchmove"&&I(J)||_>1.05&&J.type!=="touchstart"||a.isGesturing||J.touches&&J.touches.length>1},t.onPress=function(){x=!1;var J=_;_=La((pe.visualViewport&&pe.visualViewport.scale||1)/m),L.pause(),J!==_&&Xu(c,_>1.01?!0:n?!1:"x"),k=g(),z=f(),M(),v=Cs},t.onRelease=t.onGestureStart=function(J,W){if(f.offset&&y(),!W)Z.restart(!0);else{ue.cache++;var it=b(),D,mt;n&&(D=g(),mt=D+it*.05*-J.velocityX/.227,it*=Sg(g,D,mt,Xi(c,Rn)),L.vars.scrollX=T(mt)),D=f(),mt=D+it*.05*-J.velocityY/.227,it*=Sg(f,D,mt,Xi(c,on)),L.vars.scrollY=P(mt),L.invalidate().duration(it).play(.01),(Xr&&L.vars.scrollY>=l||D>=l-1)&&Ft.to({},{onUpdate:B,duration:it})}o&&o(J)},t.onWheel=function(){L._ts&&L.pause(),In()-p>1e3&&(v=0,p=In())},t.onChange=function(J,W,it,D,mt){if(Cs!==v&&M(),W&&n&&g(T(D[2]===W?k+(J.startX-J.x):g()+W-D[1])),it){f.offset&&y();var At=mt[2]===it,Gt=At?z+J.startY-J.y:f()+it-mt[1],j=P(Gt);At&&Gt!==j&&(z+=j-Gt),f(j)}(it||W)&&hr()},t.onEnable=function(){Xu(c,n?!1:"x"),oe.addEventListener("refresh",B),_n(pe,"resize",B),f.smooth&&(f.target.style.scrollBehavior="auto",f.smooth=g.smooth=!1),A.enable()},t.onDisable=function(){Xu(c,!0),gn(pe,"resize",B),oe.removeEventListener("refresh",B),A.kill()},t.lockAxis=t.lockAxis!==!1,a=new tn(t),a.iOS=Xr,Xr&&!f()&&f(1),Xr&&Ft.ticker.add(Wi),Z=a._dc,L=Ft.to(a,{ease:"power4",paused:!0,inherit:!1,scrollX:n?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:Hg(f,f(),function(){return L.pause()})},onUpdate:hr,onComplete:Z.vars.onComplete}),a};oe.sort=function(r){if(Dn(r))return de.sort(r);var t=pe.pageYOffset||0;return oe.getAll().forEach(function(e){return e._sortY=e.trigger?t+e.trigger.getBoundingClientRect().top:e.start+pe.innerHeight}),de.sort(r||function(e,n){return(e.vars.refreshPriority||0)*-1e6+(e.vars.containerAnimation?1e6:e._sortY)-((n.vars.containerAnimation?1e6:n._sortY)+(n.vars.refreshPriority||0)*-1e6)})};oe.observe=function(r){return new tn(r)};oe.normalizeScroll=function(r){if(typeof r>"u")return qn;if(r===!0&&qn)return qn.enable();if(r===!1){qn&&qn.kill(),qn=r;return}var t=r instanceof tn?r:Iv(r);return qn&&qn.target===t.target&&qn.kill(),Rs(t.target)&&(qn=t),t};oe.core={_getVelocityProp:Zl,_inputObserver:Gg,_scrollers:ue,_proxies:Pi,bridge:{ss:function(){wi||Is("scrollStart"),wi=In()},ref:function(){return Pn}}};Ig()&&Ft.registerPlugin(oe);var Ln,Yg,ur,Yi,qr,qg,bo,mc,$g=function(){return typeof window<"u"},Zg=function(){return Ln||$g()&&(Ln=window.gsap)&&Ln.registerPlugin&&Ln},Jg=function(t){return typeof t=="string"},Wg=function(t){return typeof t=="function"},Wa=function(t,e){var n=e==="x"?"Width":"Height",i="scroll"+n,s="client"+n;return t===ur||t===Yi||t===qr?Math.max(Yi[i],qr[i])-(ur["inner"+n]||Yi[s]||qr[s]):t[i]-t["offset"+n]},Xa=function(t,e){var n="scroll"+(e==="x"?"Left":"Top");return t===ur&&(t.pageXOffset!=null?n="page"+e.toUpperCase()+"Offset":t=Yi[n]!=null?Yi:qr),function(){return t[n]}},Dv=function(t,e,n,i){if(Wg(t)&&(t=t(e,n,i)),typeof t!="object")return Jg(t)&&t!=="max"&&t.charAt(1)!=="="?{x:t,y:t}:{y:t};if(t.nodeType)return{y:t,x:t};var s={},o;for(o in t)s[o]=o!=="onAutoKill"&&Wg(t[o])?t[o](e,n,i):t[o];return s},Kg=function(t,e){if(t=qg(t)[0],!t||!t.getBoundingClientRect)return console.warn("scrollTo target doesn't exist. Using 0")||{x:0,y:0};var n=t.getBoundingClientRect(),i=!e||e===ur||e===qr,s=i?{top:Yi.clientTop-(ur.pageYOffset||Yi.scrollTop||qr.scrollTop||0),left:Yi.clientLeft-(ur.pageXOffset||Yi.scrollLeft||qr.scrollLeft||0)}:e.getBoundingClientRect(),o={x:n.left-s.left,y:n.top-s.top};return!i&&e&&(o.x+=Xa(e,"x")(),o.y+=Xa(e,"y")()),o},Xg=function(t,e,n,i,s){return!isNaN(t)&&typeof t!="object"?parseFloat(t)-s:Jg(t)&&t.charAt(1)==="="?parseFloat(t.substr(2))*(t.charAt(0)==="-"?-1:1)+i-s:t==="max"?Wa(e,n)-s:Math.min(Wa(e,n),Kg(t,e)[n]-s)},lf=function(){Ln=Zg(),$g()&&Ln&&typeof document<"u"&&document.body&&(ur=window,qr=document.body,Yi=document.documentElement,qg=Ln.utils.toArray,Ln.config({autoKillThreshold:7}),bo=Ln.config(),Yg=1)},Ds={version:"3.15.1",name:"scrollTo",rawVars:1,register:function(t){Ln=t,lf()},init:function(t,e,n,i,s){Yg||lf();var o=this,a=Ln.getProperty(t,"scrollSnapType");o.isWin=t===ur,o.target=t,o.tween=n,e=Dv(e,i,t,s),o.vars=e,o.autoKill=!!("autoKill"in e?e:bo).autoKill,o.getX=Xa(t,"x"),o.getY=Xa(t,"y"),o.x=o.xPrev=o.getX(),o.y=o.yPrev=o.getY(),mc||(mc=Ln.core.globals().ScrollTrigger),Ln.getProperty(t,"scrollBehavior")==="smooth"&&Ln.set(t,{scrollBehavior:"auto"}),a&&a!=="none"&&(o.snap=1,o.snapInline=t.style.scrollSnapType,t.style.scrollSnapType="none"),e.x!=null?(o.add(o,"x",o.x,Xg(e.x,t,"x",o.x,e.offsetX||0),i,s),o._props.push("scrollTo_x")):o.skipX=1,e.y!=null?(o.add(o,"y",o.y,Xg(e.y,t,"y",o.y,e.offsetY||0),i,s),o._props.push("scrollTo_y")):o.skipY=1},render:function(t,e){for(var n=e._pt,i=e.target,s=e.tween,o=e.autoKill,a=e.xPrev,l=e.yPrev,c=e.isWin,h=e.snap,u=e.snapInline,d,f,g,_,m;n;)n.r(t,n.d),n=n._next;d=c||!e.skipX?e.getX():a,f=c||!e.skipY?e.getY():l,g=f-l,_=d-a,m=bo.autoKillThreshold,e.x<0&&(e.x=0),e.y<0&&(e.y=0),o&&(!e.skipX&&(_>m||_<-m)&&d<Wa(i,"x")&&(e.skipX=1),!e.skipY&&(g>m||g<-m)&&f<Wa(i,"y")&&(e.skipY=1),e.skipX&&e.skipY&&(s.kill(),e.vars.onAutoKill&&e.vars.onAutoKill.apply(s,e.vars.onAutoKillParams||[]))),c?ur.scrollTo(e.skipX?d:e.x,e.skipY?f:e.y):(e.skipY||(i.scrollTop=e.y),e.skipX||(i.scrollLeft=e.x)),h&&(t===1||t===0)&&(f=i.scrollTop,d=i.scrollLeft,u?i.style.scrollSnapType=u:i.style.removeProperty("scroll-snap-type"),i.scrollTop=f+1,i.scrollLeft=d+1,i.scrollTop=f,i.scrollLeft=d),e.xPrev=e.x,e.yPrev=e.y,mc&&mc.update()},kill:function(t){var e=t==="scrollTo",n=this._props.indexOf(t);return(e||t==="scrollTo_x")&&(this.skipX=1),(e||t==="scrollTo_y")&&(this.skipY=1),n>-1&&this._props.splice(n,1),!this._props.length}};Ds.max=Wa;Ds.getOffset=Kg;Ds.buildGetter=Xa;Ds.config=function(r){bo||lf()||(bo=Ln.config());for(var t in r)bo[t]=r[t]};Zg()&&Ln.registerPlugin(Ds);var fr,Ls,ff,xc,Ya,gc,_c,qa,Ii="transform",uf=Ii+"Origin",Qg,yc=function(t){var e=t.ownerDocument||t;for(!(Ii in t.style)&&("msTransform"in t.style)&&(Ii="msTransform",uf=Ii+"Origin");e.parentNode&&(e=e.parentNode););if(Ls=window,_c=new $r,e){fr=e,ff=e.documentElement,xc=e.body,qa=fr.createElementNS("http://www.w3.org/2000/svg","g"),qa.style.transform="none";var n=e.createElement("div"),i=e.createElement("div"),s=e&&(e.body||e.firstElementChild);s&&s.appendChild&&(s.appendChild(n),n.appendChild(i),n.style.position="static",n.style.transform="translate3d(0,0,1px)",Qg=i.offsetParent!==n,s.removeChild(n))}return e},Lv=function(t){for(var e,n;t&&t!==xc;)n=t._gsap,n&&n.uncache&&n.get(t,"x"),n&&!n.scaleX&&!n.scaleY&&n.renderTransform&&(n.scaleX=n.scaleY=1e-4,n.renderTransform(1,n),e?e.push(n):e=[n]),t=t.parentNode;return e},jg=[],t_=[],vc=function(){return Ls.pageYOffset||fr.scrollTop||ff.scrollTop||xc.scrollTop||0},Mc=function(){return Ls.pageXOffset||fr.scrollLeft||ff.scrollLeft||xc.scrollLeft||0},df=function(t){return t.ownerSVGElement||((t.tagName+"").toLowerCase()==="svg"?t:null)},Uv=function r(t){if(Ls.getComputedStyle(t).position==="fixed")return!0;if(t=t.parentNode,t&&t.nodeType===1)return r(t)},cf=function r(t,e){if(t.parentNode&&(fr||yc(t))){var n=df(t),i=n?n.getAttribute("xmlns")||"http://www.w3.org/2000/svg":"http://www.w3.org/1999/xhtml",s=n?e?"rect":"g":"div",o=e!==2?0:100,a=e===3?100:0,l={position:"absolute",display:"block",pointerEvents:"none",margin:"0",padding:"0"},c=fr.createElementNS?fr.createElementNS(i.replace(/^https/,"http"),s):fr.createElement(s);return e&&(n?(gc||(gc=r(t)),c.setAttribute("width",.01),c.setAttribute("height",.01),c.setAttribute("transform","translate("+o+","+a+")"),c.setAttribute("fill","transparent"),gc.appendChild(c)):(Ya||(Ya=r(t),Object.assign(Ya.style,l)),Object.assign(c.style,l,{width:"0.1px",height:"0.1px",top:a+"px",left:o+"px"}),Ya.appendChild(c))),c}throw"Need document and parent."},Nv=function(t){for(var e=new $r,n=0;n<t.numberOfItems;n++)e.multiply(t.getItem(n).matrix);return e},pf=function(t){var e=t.getCTM(),n;return e||(n=t.style[Ii],t.style[Ii]="none",t.appendChild(qa),e=qa.getCTM(),t.removeChild(qa),n?t.style[Ii]=n:t.style.removeProperty(Ii.replace(/([A-Z])/g,"-$1").toLowerCase())),e||_c.clone()},Ov=function(t,e){var n=df(t),i=t===n,s=n?jg:t_,o=t.parentNode,a=o&&!n&&o.shadowRoot&&o.shadowRoot.appendChild?o.shadowRoot:o,l,c,h,u,d,f;if(t===Ls)return t;if(s.length||s.push(cf(t,1),cf(t,2),cf(t,3)),l=n?gc:Ya,n)i?(h=pf(t),u=-h.e/h.a,d=-h.f/h.d,c=_c):t.getBBox?(h=t.getBBox(),c=t.transform?t.transform.baseVal:{},c=c.numberOfItems?c.numberOfItems>1?Nv(c):c.getItem(0).matrix:_c,u=c.a*h.x+c.c*h.y,d=c.b*h.x+c.d*h.y):(c=new $r,u=d=0),e&&t.tagName.toLowerCase()==="g"&&(u=d=0),(i||!t.getBoundingClientRect().width?n:o).appendChild(l),l.setAttribute("transform","matrix("+c.a+","+c.b+","+c.c+","+c.d+","+(c.e+u)+","+(c.f+d)+")");else{if(u=d=0,Qg)for(c=t.offsetParent,h=t;h&&(h=h.parentNode)&&h!==c&&h.parentNode;)(Ls.getComputedStyle(h)[Ii]+"").length>4&&(u=h.offsetLeft,d=h.offsetTop,h=0);if(f=Ls.getComputedStyle(t),f.position!=="absolute"&&f.position!=="fixed")for(c=t.offsetParent;o&&o!==c;)u+=o.scrollLeft||0,d+=o.scrollTop||0,o=o.parentNode;h=l.style,h.top=t.offsetTop-d+"px",h.left=t.offsetLeft-u+"px",h[Ii]=f[Ii],h[uf]=f[uf],h.position=f.position==="fixed"?"fixed":"absolute",a.appendChild(l)}return l},hf=function(t,e,n,i,s,o,a){return t.a=e,t.b=n,t.c=i,t.d=s,t.e=o,t.f=a,t},$r=(function(){function r(e,n,i,s,o,a){e===void 0&&(e=1),n===void 0&&(n=0),i===void 0&&(i=0),s===void 0&&(s=1),o===void 0&&(o=0),a===void 0&&(a=0),hf(this,e,n,i,s,o,a)}var t=r.prototype;return t.inverse=function(){var n=this.a,i=this.b,s=this.c,o=this.d,a=this.e,l=this.f,c=n*o-i*s||1e-10;return hf(this,o/c,-i/c,-s/c,n/c,(s*l-o*a)/c,-(n*l-i*a)/c)},t.multiply=function(n){var i=this.a,s=this.b,o=this.c,a=this.d,l=this.e,c=this.f,h=n.a,u=n.c,d=n.b,f=n.d,g=n.e,_=n.f;return hf(this,h*i+d*o,h*s+d*a,u*i+f*o,u*s+f*a,l+g*i+_*o,c+g*s+_*a)},t.clone=function(){return new r(this.a,this.b,this.c,this.d,this.e,this.f)},t.equals=function(n){var i=this.a,s=this.b,o=this.c,a=this.d,l=this.e,c=this.f;return i===n.a&&s===n.b&&o===n.c&&a===n.d&&l===n.e&&c===n.f},t.apply=function(n,i){i===void 0&&(i={});var s=n.x,o=n.y,a=this.a,l=this.b,c=this.c,h=this.d,u=this.e,d=this.f;return i.x=s*a+o*c+u||0,i.y=s*l+o*h+d||0,i},r})();function Di(r,t,e,n){if(!r||!r.parentNode||(fr||yc(r)).documentElement===r)return new $r;var i=Lv(r),s=df(r),o=s?jg:t_,a=Ov(r,e),l=o[0].getBoundingClientRect(),c=o[1].getBoundingClientRect(),h=o[2].getBoundingClientRect(),u=a.parentNode,d=!n&&Uv(r),f=new $r((c.left-l.left)/100,(c.top-l.top)/100,(h.left-l.left)/100,(h.top-l.top)/100,l.left+(d?0:Mc()),l.top+(d?0:vc()));if(u.removeChild(a),i)for(l=i.length;l--;)c=i[l],c.scaleX=c.scaleY=0,c.renderTransform(1,c);return t?f.inverse():f}var Fv=1,Eo,wn,ze,$a,Zr,dr,Mf,e_=function(t,e){return t.actions.forEach(function(n){return n.vars[e]&&n.vars[e](n)})},bf={},n_=180/Math.PI,Bv=Math.PI/180,wc={},i_={},Ac={},wf=function(t){return typeof t=="string"?t.split(" ").join("").split(","):t},kv=wf("onStart,onUpdate,onComplete,onReverseComplete,onInterrupt"),Cc=wf("transform,transformOrigin,width,height,position,top,left,opacity,zIndex,maxWidth,maxHeight,minWidth,minHeight"),Za=function(t){return Eo(t)[0]||console.warn("Element not found:",t)},So=function(t){return Math.round(t*1e4)/1e4||0},mf=function(t,e,n){return t.forEach(function(i){return i.classList[n](e)})},r_={zIndex:1,kill:1,simple:1,spin:1,clearProps:1,targets:1,toggleClass:1,onComplete:1,onUpdate:1,onInterrupt:1,onStart:1,delay:1,repeat:1,repeatDelay:1,yoyo:1,scale:1,fade:1,absolute:1,props:1,onEnter:1,onLeave:1,custom:1,paused:1,nested:1,prune:1,absoluteOnLeave:1,scrollTrigger:1},h_={zIndex:1,simple:1,clearProps:1,scale:1,absolute:1,fitChild:1,getVars:1,props:1},u_=function(t){return t.replace(/([A-Z])/g,"-$1").toLowerCase()},wo=function(t,e){var n={},i;for(i in t)e[i]||(n[i]=t[i]);return n},Tf={},f_=function(t){var e=Tf[t]=wf(t);return Ac[t]=e.concat(Cc),e},zv=function(t){var e=t._gsap||wn.core.getCache(t);return e.gmCache===wn.ticker.frame?e.gMatrix:(e.gmCache=wn.ticker.frame,e.gMatrix=Di(t,!0,!1,!0))},Vv=function r(t,e,n){n===void 0&&(n=0);for(var i=t.parentNode,s=1e3*Math.pow(10,n)*(e?-1:1),o=e?-s*900:0;t;)o+=s,t=t.previousSibling;return i?o+r(i,e,n+1):o},Tc=function(t,e,n){return t.forEach(function(i){return i.d=Vv(n?i.element:i.t,e)}),t.sort(function(i,s){return i.d-s.d}),t},Ja=function(t,e){for(var n=t.element.style,i=t.css=t.css||[],s=e.length,o,a;s--;)o=e[s],a=n[o]||n.getPropertyValue(o),i.push(a?o:i_[o]||(i_[o]=u_(o)),a);return n},Ec=function(t){var e=t.css,n=t.element.style,i=0;for(t.cache.uncache=1;i<e.length;i+=2)e[i+1]?n[e[i]]=e[i+1]:n.removeProperty(e[i]);!e[e.indexOf("transform")+1]&&n.translate&&(n.removeProperty("translate"),n.removeProperty("scale"),n.removeProperty("rotate"))},s_=function(t,e){t.forEach(function(n){return n.a.cache.uncache=1}),e||t.finalStates.forEach(Ec)},gf="paddingTop,paddingRight,paddingBottom,paddingLeft,gridArea,transition".split(","),Ef=function(t,e,n){var i=t.element,s=t.width,o=t.height,a=t.uncache,l=t.getProp,c=i.style,h=4,u,d,f;if(typeof e!="object"&&(e=t),ze&&n!==1)return ze._abs.push({t:i,b:t,a:t,sd:0}),ze._final.push(function(){return(t.cache.uncache=1)&&Ec(t)}),i;for(d=l("display")==="none",(!t.isVisible||d)&&(d&&(Ja(t,["display"]).display=e.display),t.matrix=e.matrix,t.width=s=t.width||e.width,t.height=o=t.height||e.height),Ja(t,gf),f=window.getComputedStyle(i);h--;)c[gf[h]]=f[gf[h]];if(c.gridArea="1 / 1 / 1 / 1",c.transition="none",c.position="absolute",c.width=s+"px",c.height=o+"px",c.top||(c.top="0px"),c.left||(c.left="0px"),a)u=new Us(i);else if(u=wo(t,wc),u.position="absolute",t.simple){var g=i.getBoundingClientRect();u.matrix=new $r(1,0,0,1,g.left+Mc(),g.top+vc())}else u.matrix=Di(i,!1,!1,!0);return u=To(u,t,!0),t.x=dr(u.x,.01),t.y=dr(u.y,.01),i},o_=function(t,e){return e!==!0&&(e=Eo(e),t=t.filter(function(n){if(e.indexOf((n.sd<0?n.b:n.a).element)!==-1)return!0;n.t._gsap.renderTransform(1),n.b.isVisible&&(n.t.style.width=n.b.width+"px",n.t.style.height=n.b.height+"px")})),t},d_=function(t){return Tc(t,!0).forEach(function(e){return(e.a.isVisible||e.b.isVisible)&&Ef(e.sd<0?e.b:e.a,e.b,1)})},Hv=function(t,e){return e&&t.idLookup[Sf(e).id]||t.elementStates[0]},Sf=function(t,e,n,i){return t instanceof Us?t:t instanceof Li?Hv(t,i):new Us(typeof t=="string"?Za(t)||console.warn(t+" not found"):t,e,n)},Gv=function(t,e){for(var n=wn.getProperty(t.element,null,"native"),i=t.props={},s=e.length;s--;)i[e[s]]=(n(e[s])+"").trim();return i.zIndex&&(i.zIndex=parseFloat(i.zIndex)||0),t},p_=function(t,e){var n=t.style||t,i;for(i in e)n[i]=e[i]},Wv=function(t){var e=t.getAttribute("data-flip-id");return e||t.setAttribute("data-flip-id",e="auto-"+Fv++),e},m_=function(t){return t.map(function(e){return e.element})},a_=function(t,e,n){return t&&e.length&&n.add(t(m_(e),n,new Li(e,0,!0)),0)},To=function(t,e,n,i,s,o){var a=t.element,l=t.cache,c=t.parent,h=t.x,u=t.y,d=e.width,f=e.height,g=e.scaleX,_=e.scaleY,m=e.rotation,p=e.bounds,b=o&&Mf&&Mf(a,"transform,width,height"),v=t,x=e.matrix,A=x.e,E=x.f,T=t.bounds.width!==p.width||t.bounds.height!==p.height||t.scaleX!==g||t.scaleY!==_||t.rotation!==m,P=!T&&t.simple&&e.simple&&!s,M,y,I,L,k,z,Z;return P||!c?(g=_=1,m=M=0):(k=zv(c),z=k.clone().multiply(e.ctm?e.matrix.clone().multiply(e.ctm):e.matrix),m=So(Math.atan2(z.b,z.a)*n_),M=So(Math.atan2(z.c,z.d)*n_+m)%360,g=Math.sqrt(Math.pow(z.a,2)+Math.pow(z.b,2)),_=Math.sqrt(Math.pow(z.c,2)+Math.pow(z.d,2))*Math.cos(M*Bv),s&&(s=Eo(s)[0],L=wn.getProperty(s),Z=s.getBBox&&typeof s.getBBox=="function"&&s.getBBox(),v={scaleX:L("scaleX"),scaleY:L("scaleY"),width:Z?Z.width:Math.ceil(parseFloat(L("width","px"))),height:Z?Z.height:parseFloat(L("height","px"))}),l.rotation=m+"deg",l.skewX=M+"deg"),n?(g*=d===v.width||!v.width?1:d/v.width,_*=f===v.height||!v.height?1:f/v.height,l.scaleX=g,l.scaleY=_):(d=dr(d*g/v.scaleX,0),f=dr(f*_/v.scaleY,0),a.style.width=d+"px",a.style.height=f+"px"),i&&p_(a,e.props),P||!c?(h+=A-t.matrix.e,u+=E-t.matrix.f):T||c!==e.parent?(l.x=h+"px",l.y=u+"px",l.renderTransform(1,l),z=Di(s||a,!1,!1,!0),y=k.apply({x:z.e,y:z.f}),I=k.apply({x:A,y:E}),h+=I.x-y.x,u+=I.y-y.y):(k.e=k.f=0,I=k.apply({x:A-t.matrix.e,y:E-t.matrix.f}),h+=I.x,u+=I.y),h=dr(h,.02),u=dr(u,.02),o&&!(o instanceof Us)?b&&b.revert():(l.x=h+"px",l.y=u+"px",l.renderTransform(1,l)),o&&(o.x=h,o.y=u,o.rotation=m,o.skewX=M,n?(o.scaleX=g,o.scaleY=_):(o.width=d,o.height=f)),o||l},_f=function(t,e){return t instanceof Li?t:new Li(t,e)},g_=function(t,e,n){var i=t.idLookup[n],s=t.alt[n];return s.isVisible&&(!(e.getElementState(s.element)||s).isVisible||!i.isVisible)?s:i},xf=[],yf="width,height,overflowX,overflowY".split(","),bc,l_=function(t){if(t!==bc){var e=Zr.style,n=Zr.clientWidth===window.outerWidth,i=Zr.clientHeight===window.outerHeight,s=4;if(t&&(n||i)){for(;s--;)xf[s]=e[yf[s]];n&&(e.width=Zr.clientWidth+"px",e.overflowY="hidden"),i&&(e.height=Zr.clientHeight+"px",e.overflowX="hidden"),bc=t}else if(bc){for(;s--;)xf[s]?e[yf[s]]=xf[s]:e.removeProperty(u_(yf[s]));bc=t}}},c_=function(t,e){for(var n=0;n<t.length;n+=3)wn.set(t[n],{clearProps:!0}),t[n].setAttribute("style",t[n+e]),t[n]._gsap.gmCache=-1},vf=function(t,e,n,i){t instanceof Li&&e instanceof Li||console.warn("Not a valid state object."),n=n||{};var s=n,o=s.clearProps,a=s.onEnter,l=s.onLeave,c=s.absolute,h=s.absoluteOnLeave,u=s.custom,d=s.delay,f=s.paused,g=s.repeat,_=s.repeatDelay,m=s.yoyo,p=s.toggleClass,b=s.nested,v=s.zIndex,x=s.scale,A=s.fade,E=s.stagger,T=s.spin,P=s.prune,M=s.scrollTrigger,y=("props"in n?n:t).props,I=wo(n,r_),L=wn.timeline({delay:d,paused:f,repeat:g,repeatDelay:_,yoyo:m,scrollTrigger:M,data:"isFlip"}),k=I,z=[],Z=[],B=[],J=[],W=T===!0?1:T||0,it=typeof T=="function"?T:function(){return W},D=t.interrupted||e.interrupted,mt=L[i!==1?"to":"from"],At,Gt,j,ot,at,rt,bt,Ct,kt,H,q,K,R,Lt;for(Gt in e.idLookup)q=e.alt[Gt]?g_(e,t,Gt):e.idLookup[Gt],at=q.element,H=t.idLookup[Gt],t.alt[Gt]&&at===H.element&&(t.alt[Gt].isVisible||!q.isVisible)&&(H=t.alt[Gt]),H?(rt={t:at,b:H,a:q,sd:H.element===at?0:q.isVisible?1:-1},B.push(rt),rt.sd&&(rt.sd<0&&(rt.b=q,rt.a=H),D&&Ja(rt.b,y?Ac[y]:Cc),A&&B.push(rt.swap={t:H.element,b:rt.b,a:rt.a,sd:-rt.sd,swap:rt})),at._flip=H.element._flip=ze?ze.timeline:L):q.isVisible&&(B.push({t:at,b:wo(q,{isVisible:1}),a:q,sd:0,entering:1}),at._flip=ze?ze.timeline:L);if(y&&(Tf[y]||f_(y)).forEach(function(vt){return I[vt]=function(Qt){return B[Qt].a.props[vt]}}),B.finalStates=kt=[],K=function(){Tc(B),l_(!0);var Qt=[];for(ot=0;ot<B.length;ot++)rt=B[ot],R=rt.a,Lt=rt.b,P&&!R.isDifferent(Lt)&&!rt.entering?B.splice(ot--,1):(at=rt.t,b&&!(rt.sd<0)&&ot&&(R=rt.a=R.clone({matrix:Di(at,!1,!1,!0)})),Lt.isVisible&&R.isVisible?(rt.sd<0?(b&&c_(Qt,1),bt=new Us(at,y,t.simple),To(bt,R,x,0,0,bt),bt.matrix=Di(at,!1,!1,!0),bt.bounds=at.getBoundingClientRect(),bt.css=rt.b.css,rt.a=R=bt,A&&(at.style.opacity=D?Lt.opacity:R.opacity),E&&J.push(at),b&&(c_(Qt,2),Qt.push(at,at.getAttribute("style")))):rt.sd>0&&A&&(at.style.opacity=D?R.opacity-Lt.opacity:"0"),To(R,Lt,x,y),b&&rt.sd<0&&Qt.push(at.getAttribute("style"))):Lt.isVisible!==R.isVisible&&(Lt.isVisible?R.isVisible||(Lt.css=R.css,Z.push(Lt),B.splice(ot--,1),c&&b&&To(R,Lt,x,y)):(R.isVisible&&z.push(R),B.splice(ot--,1))),x||(at.style.maxWidth=Math.max(R.width,Lt.width)+"px",at.style.maxHeight=Math.max(R.height,Lt.height)+"px",at.style.minWidth=Math.min(R.width,Lt.width)+"px",at.style.minHeight=Math.min(R.height,Lt.height)+"px"),b&&p&&at.classList.add(p)),kt.push(R);var wt;if(p&&(wt=kt.map(function(N){return N.element}),b&&wt.forEach(function(N){return N.classList.remove(p)})),l_(!1),x?(I.scaleX=function(N){return B[N].a.scaleX},I.scaleY=function(N){return B[N].a.scaleY}):(I.width=function(N){return B[N].a.width+"px"},I.height=function(N){return B[N].a.height+"px"},I.autoRound=n.autoRound||!1),I.x=function(N){return B[N].a.x+"px"},I.y=function(N){return B[N].a.y+"px"},I.rotation=function(N){return B[N].a.rotation+(T?it(N,Ct[N],Ct)*360:0)},I.skewX=function(N){return B[N].a.skewX},Ct=B.map(function(N){return N.t}),(v||v===0)&&(I.modifiers={zIndex:function(){return v}},I.zIndex=v,I.immediateRender=n.immediateRender!==!1),A&&(I.opacity=function(N){return B[N].sd<0?0:B[N].sd>0?B[N].a.opacity:"+=0"}),J.length){E=wn.utils.distribute(E);var C=Ct.slice(J.length);I.stagger=function(N,nt){return E(~J.indexOf(nt)?Ct.indexOf(B[N].swap.t):N,nt,C)}}if(kv.forEach(function(N){return n[N]&&L.eventCallback(N,n[N],n[N+"Params"])}),u&&Ct.length){k=wo(I,r_),"scale"in u&&(u.scaleX=u.scaleY=u.scale,delete u.scale);for(Gt in u)At=wo(u[Gt],h_),At[Gt]=I[Gt],!("duration"in At)&&"duration"in I&&(At.duration=I.duration),At.stagger=I.stagger,mt.call(L,Ct,At,0),delete k[Gt]}(Ct.length||Z.length||z.length)&&(p&&L.add(function(){return mf(wt,p,L._zTime<0?"remove":"add")},0)&&!f&&mf(wt,p,"add"),Ct.length&&mt.call(L,Ct,k,0)),a_(a,z,L),a_(l,Z,L);var S=ze&&ze.timeline;S&&(S.add(L,0),ze._final.push(function(){return s_(B,!o)})),j=L.duration(),L.call(function(){var N=L.time()>=j;N&&!S&&s_(B,!o),p&&mf(wt,p,N?"remove":"add")})},h&&(c=B.filter(function(vt){return!vt.sd&&!vt.a.isVisible&&vt.b.isVisible}).map(function(vt){return vt.a.element})),ze){var Rt;c&&(Rt=ze._abs).push.apply(Rt,o_(B,c)),ze._run.push(K)}else c&&d_(o_(B,c)),K();var G=ze?ze.timeline:L;return G.revert=function(){return Af(G,1,1)},G},Xv=function r(t){t.vars.onInterrupt&&t.vars.onInterrupt.apply(t,t.vars.onInterruptParams||[]),t.getChildren(!0,!1,!0).forEach(r)},Af=function(t,e,n){if(t&&t.progress()<1&&(!t.paused()||n))return e&&(Xv(t),e<2&&t.progress(1),t.kill()),!0},Sc=function(t){for(var e=t.idLookup={},n=t.alt={},i=t.elementStates,s=i.length,o;s--;)o=i[s],e[o.id]?n[o.id]=o:e[o.id]=o},Li=(function(){function r(e,n,i){if(this.props=n&&n.props,this.simple=!!(n&&n.simple),i)this.targets=m_(e),this.elementStates=e,Sc(this);else{this.targets=Eo(e);var s=n&&(n.kill===!1||n.batch&&!n.kill);ze&&!s&&ze._kill.push(this),this.update(s||!!ze)}}var t=r.prototype;return t.update=function(n){var i=this;return this.elementStates=this.targets.map(function(s){return new Us(s,i.props,i.simple)}),Sc(this),this.interrupt(n),this.recordInlineStyles(),this},t.clear=function(){return this.targets.length=this.elementStates.length=0,Sc(this),this},t.fit=function(n,i,s){for(var o=Tc(this.elementStates.slice(0),!1,!0),a=(n||this).idLookup,l=0,c,h;l<o.length;l++)c=o[l],s&&(c.matrix=Di(c.element,!1,!1,!0)),h=a[c.id],h&&To(c,h,i,!0,0,c),c.matrix=Di(c.element,!1,!1,!0);return this},t.getProperty=function(n,i){var s=this.getElementState(n)||wc;return(i in s?s:s.props||wc)[i]},t.add=function(n){for(var i=n.targets.length,s=this.idLookup,o=this.alt,a,l,c;i--;)l=n.elementStates[i],c=s[l.id],c&&(l.element===c.element||o[l.id]&&o[l.id].element===l.element)?(a=this.elementStates.indexOf(l.element===c.element?c:o[l.id]),this.targets.splice(a,1,n.targets[i]),this.elementStates.splice(a,1,l)):(this.targets.push(n.targets[i]),this.elementStates.push(l));return n.interrupted&&(this.interrupted=!0),n.simple||(this.simple=!1),Sc(this),this},t.compare=function(n){var i=n.idLookup,s=this.idLookup,o=[],a=[],l=[],c=[],h=[],u=n.alt,d=this.alt,f=function(P,M,y){return(P.isVisible!==M.isVisible?P.isVisible?l:c:P.isVisible?a:o).push(y)&&h.push(y)},g=function(P,M,y){return h.indexOf(y)<0&&f(P,M,y)},_,m,p,b,v,x,A,E;for(p in i)v=u[p],x=d[p],_=v?g_(n,this,p):i[p],b=_.element,m=s[p],x?(E=m.isVisible||!x.isVisible&&b===m.element?m:x,A=v&&!_.isVisible&&!v.isVisible&&E.element===v.element?v:_,A.isVisible&&E.isVisible&&A.element!==E.element?((A.isDifferent(E)?a:o).push(A.element,E.element),h.push(A.element,E.element)):f(A,E,A.element),v&&A.element===v.element&&(v=i[p]),g(A.element!==m.element&&v?v:A,m,m.element),g(v&&v.element===x.element?v:A,x,x.element),v&&g(v,x.element===v.element?x:m,v.element)):(m?m.isDifferent(_)?f(_,m,b):o.push(b):l.push(b),v&&g(v,m,v.element));for(p in s)i[p]||(c.push(s[p].element),d[p]&&c.push(d[p].element));return{changed:a,unchanged:o,enter:l,leave:c}},t.recordInlineStyles=function(){for(var n=Ac[this.props]||Cc,i=this.elementStates.length;i--;)Ja(this.elementStates[i],n)},t.interrupt=function(n){var i=this,s=[];this.targets.forEach(function(o){var a=o._flip,l=Af(a,n?0:1);n&&l&&s.indexOf(a)<0&&a.add(function(){return i.updateVisibility()}),l&&s.push(a)}),!n&&s.length&&this.updateVisibility(),this.interrupted||(this.interrupted=!!s.length)},t.updateVisibility=function(){this.elementStates.forEach(function(n){var i=n.element.getBoundingClientRect();n.isVisible=!!(i.width||i.height||i.top||i.left),n.uncache=1})},t.getElementState=function(n){return this.elementStates[this.targets.indexOf(Za(n))]},t.makeAbsolute=function(){return Tc(this.elementStates.slice(0),!0,!0).map(Ef)},r})(),Us=(function(){function r(e,n,i){e instanceof r?Object.assign(this,e,n||{}):(this.element=e,this.update(n,i))}var t=r.prototype;return t.isDifferent=function(n){var i=this.bounds,s=n.bounds;return i.top!==s.top||i.left!==s.left||i.width!==s.width||i.height!==s.height||!this.matrix.equals(n.matrix)||this.opacity!==n.opacity||this.props&&n.props&&JSON.stringify(this.props)!==JSON.stringify(n.props)},t.clone=function(n){return new r(this,n)},t.update=function(n,i){var s=this,o=s.element,a=wn.getProperty(o),l=wn.core.getCache(o),c=o.getBoundingClientRect(),h=o.getBBox&&typeof o.getBBox=="function"&&o.nodeName.toLowerCase()!=="svg"&&o.getBBox(),u=i?new $r(1,0,0,1,c.left+Mc(),c.top+vc()):Di(o,!1,!1,!0);l.uncache=1,s.getProp=a,s.element=o,s.id=Wv(o),s.matrix=u,s.cache=l,s.bounds=c,s.isVisible=!!(c.width||c.height||c.left||c.top),s.display=a("display"),s.position=a("position"),s.parent=o.parentNode,s.x=a("x","px"),s.y=a("y","px"),s.scaleX=l.scaleX,s.scaleY=l.scaleY,s.rotation=a("rotation"),s.skewX=a("skewX"),s.opacity=a("opacity"),s.width=h?h.width:dr(a("width","px"),.04),s.height=h?h.height:dr(a("height","px"),.04),n&&Gv(s,Tf[n]||f_(n)),s.ctm=o.getCTM&&o.nodeName.toLowerCase()==="svg"&&pf(o).inverse(),s.simple=i||So(u.a)===1&&!So(u.b)&&!So(u.c)&&So(u.d)===1,s.uncache=0},r})(),Yv=(function(){function r(e,n){this.vars=e,this.batch=n,this.states=[],this.timeline=n.timeline}var t=r.prototype;return t.getStateById=function(n){for(var i=this.states.length;i--;)if(this.states[i].idLookup[n])return this.states[i]},t.kill=function(){this.batch.remove(this)},r})(),qv=(function(){function r(e){this.id=e,this.actions=[],this._kill=[],this._final=[],this._abs=[],this._run=[],this.data={},this.state=new Li,this.timeline=wn.timeline()}var t=r.prototype;return t.add=function(n){var i=this.actions.filter(function(s){return s.vars===n});return i.length?i[0]:(i=new Yv(typeof n=="function"?{animate:n}:n,this),this.actions.push(i),i)},t.remove=function(n){var i=this.actions.indexOf(n);return i>=0&&this.actions.splice(i,1),this},t.getState=function(n){var i=this,s=ze,o=$a;return ze=this,this.state.clear(),this._kill.length=0,this.actions.forEach(function(a){a.vars.getState&&(a.states.length=0,$a=a,a.state=a.vars.getState(a)),n&&a.states.forEach(function(l){return i.state.add(l)})}),$a=o,ze=s,this.killConflicts(),this},t.animate=function(){var n=this,i=ze,s=this.timeline,o=this.actions.length,a,l;for(ze=this,s.clear(),this._abs.length=this._final.length=this._run.length=0,this.actions.forEach(function(c){c.vars.animate&&c.vars.animate(c);var h=c.vars.onEnter,u=c.vars.onLeave,d=c.targets,f,g;d&&d.length&&(h||u)&&(f=new Li,c.states.forEach(function(_){return f.add(_)}),g=f.compare(Jr.getState(d)),g.enter.length&&h&&h(g.enter),g.leave.length&&u&&u(g.leave))}),d_(this._abs),this._run.forEach(function(c){return c()}),l=s.duration(),a=this._final.slice(0),s.add(function(){l<=s.time()&&(a.forEach(function(c){return c()}),e_(n,"onComplete"))}),ze=i;o--;)this.actions[o].vars.once&&this.actions[o].kill();return e_(this,"onStart"),s.restart(),this},t.loadState=function(n){n||(n=function(){return 0});var i=[];return this.actions.forEach(function(s){if(s.vars.loadState){var o,a=function l(c){c&&(s.targets=c),o=i.indexOf(l),~o&&(i.splice(o,1),i.length||n())};i.push(a),s.vars.loadState(a)}}),i.length||n(),this},t.setState=function(){return this.actions.forEach(function(n){return n.targets=n.vars.setState&&n.vars.setState(n)}),this},t.killConflicts=function(n){return this.state.interrupt(n),this._kill.forEach(function(i){return i.interrupt(n)}),this},t.run=function(n,i){var s=this;return this!==ze&&(n||this.getState(i),this.loadState(function(){s._killed||(s.setState(),s.animate())})),this},t.clear=function(n){this.state.clear(),n||(this.actions.length=0)},t.getStateById=function(n){for(var i=this.actions.length,s;i--;)if(s=this.actions[i].getStateById(n),s)return s;return this.state.idLookup[n]&&this.state},t.kill=function(){this._killed=1,this.clear(),delete bf[this.id]},r})(),Jr=(function(){function r(){}return r.getState=function(e,n){var i=_f(e,n);return $a&&$a.states.push(i),n&&n.batch&&r.batch(n.batch).state.add(i),i},r.from=function(e,n){return n=n||{},"clearProps"in n||(n.clearProps=!0),vf(e,_f(n.targets||e.targets,{props:n.props||e.props,simple:n.simple,kill:!!n.kill}),n,-1)},r.to=function(e,n){return vf(e,_f(n.targets||e.targets,{props:n.props||e.props,simple:n.simple,kill:!!n.kill}),n,1)},r.fromTo=function(e,n,i){return vf(e,n,i)},r.fit=function(e,n,i){var s=i?wo(i,h_):{},o=i||s,a=o.absolute,l=o.scale,c=o.getVars,h=o.props,u=o.runBackwards,d=o.onComplete,f=o.simple,g=i&&i.fitChild&&Za(i.fitChild),_=Sf(n,h,f,e),m=Sf(e,0,f,_),p=h?Ac[h]:Cc,b=wn.context();return h&&p_(s,_.props),Ja(m,p),u&&("immediateRender"in s||(s.immediateRender=!0),s.onComplete=function(){Ec(m),d&&d.apply(this,arguments)}),a&&Ef(m,_),s=To(m,_,l||g,!s.duration&&h,g,s.duration||c?s:0),typeof i=="object"&&"zIndex"in i&&(s.zIndex=i.zIndex),b&&!c&&b.add(function(){return function(){return Ec(m)}}),c?s:s.duration?wn.to(m.element,s):null},r.makeAbsolute=function(e,n){return(e instanceof Li?e:new Li(e,n)).makeAbsolute()},r.batch=function(e){return e||(e="default"),bf[e]||(bf[e]=new qv(e))},r.killFlipsOf=function(e,n){(e instanceof Li?e.targets:Eo(e)).forEach(function(i){return i&&Af(i._flip,n!==!1?1:2)})},r.isFlipping=function(e){var n=r.getByTarget(e);return!!n&&n.isActive()},r.getByTarget=function(e){return(Za(e)||wc)._flip},r.getElementState=function(e,n){return new Us(Za(e),n)},r.convertCoordinates=function(e,n,i){var s=Di(n,!0,!0).multiply(Di(e));return i?s.apply(i):s},r.register=function(e){if(Zr=typeof document<"u"&&document.body,Zr){wn=e,yc(Zr),Eo=wn.utils.toArray,Mf=wn.core.getStyleSaver;var n=wn.utils.snap(.1);dr=function(s,o){return n(parseFloat(s)+o)}}},r})();Jr.version="3.15.1";typeof window<"u"&&window.gsap&&window.gsap.registerPlugin(Jr);var qi,Pf,$v,Dc,S_,w_,__,Rf,T_,E_=function(){return typeof window<"u"},A_=function(){return qi||E_()&&(qi=window.gsap)&&qi.registerPlugin&&qi},Zv=/[-+=\.]*\d+[\.e\-\+]*\d*[e\-\+]*\d*/gi,Cf={rect:["width","height"],circle:["r","r"],ellipse:["rx","ry"],line:["x2","y2"]},Ns=function(t){return Math.round(t*1e4)/1e4},pr=function(t){return parseFloat(t)||0},x_=function(t,e){var n=pr(t);return~t.indexOf("%")?n/100*e:n},Rc=function(t,e){return pr(t.getAttribute(e))},Pc=Math.sqrt,y_=function(t,e,n,i,s,o){return Pc(Math.pow((pr(n)-pr(t))*s,2)+Math.pow((pr(i)-pr(e))*o,2))},v_=function(t){return console.warn(t)},C_=function(t){return t.getAttribute("vector-effect")==="non-scaling-stroke"},Jv=1,Kv=function(t,e,n){var i=t.indexOf(" "),s,o;return i<0?(s=n!==void 0?n+"":t,o=t):(s=t.substr(0,i),o=t.substr(i+1)),s=x_(s,e),o=x_(o,e),s>o?[o,s]:[s,o]},Ic=function(t){if(t=Pf(t)[0],!t)return 0;var e=t.tagName.toLowerCase(),n=t.style,i=1,s=1,o,a,l,c,h,u,d;C_(t)&&(s=t.getScreenCTM(),i=Pc(s.a*s.a+s.b*s.b),s=Pc(s.d*s.d+s.c*s.c));try{a=t.getBBox()}catch{v_("Some browsers won't measure invisible elements (like display:none or masks inside defs).")}var f=a||{x:0,y:0,width:0,height:0},g=f.x,_=f.y,m=f.width,p=f.height;if((!a||!m&&!p)&&Cf[e]&&(m=Rc(t,Cf[e][0]),p=Rc(t,Cf[e][1]),e!=="rect"&&e!=="line"&&(m*=2,p*=2),e==="line"&&(g=Rc(t,"x1"),_=Rc(t,"y1"),m=Math.abs(m-g),p=Math.abs(p-_))),e==="path")c=n.strokeDasharray,n.strokeDasharray="none",o=t.getTotalLength()||0,Ns(i)!==Ns(s)&&!__&&(__=1)&&v_("Warning: <path> length cannot be measured when vector-effect is non-scaling-stroke and the element isn't proportionally scaled."),o*=(i+s)/2,n.strokeDasharray=c;else if(e==="rect")o=m*2*i+p*2*s;else if(e==="line")o=y_(g,_,g+m,_+p,i,s);else if(e==="polyline"||e==="polygon")for(l=t.getAttribute("points").match(Zv)||[],e==="polygon"&&l.push(l[0],l[1]),o=0,h=2;h<l.length;h+=2)o+=y_(l[h-2],l[h-1],l[h],l[h+1],i,s)||0;else(e==="circle"||e==="ellipse")&&(u=m/2*i,d=p/2*s,o=Math.PI*(3*(u+d)-Pc((3*u+d)*(u+3*d))));return o||0},M_=function(t,e){if(t=Pf(t)[0],!t)return[0,0];e||(e=Ic(t)+1);var n=Dc.getComputedStyle(t),i=n.strokeDasharray||"",s=pr(n.strokeDashoffset),o=i.indexOf(",");return o<0&&(o=i.indexOf(" ")),i=o<0?e:pr(i.substr(0,o)),i>e&&(i=e),[-s||0,i-s||0]},b_=function(){E_()&&($v=document,Dc=window,w_=qi=A_(),Pf=qi.utils.toArray,Rf=qi.core.getStyleSaver,T_=qi.core.reverting||function(){},S_=((Dc.navigator||{}).userAgent||"").indexOf("Edge")!==-1)},If={version:"3.15.1",name:"drawSVG",register:function(t){qi=t,b_()},init:function(t,e,n,i,s){if(!t.getBBox)return!1;w_||b_();var o=Ic(t),a,l,c;return this.styles=Rf&&Rf(t,"strokeDashoffset,strokeDasharray,strokeMiterlimit"),this.tween=n,this._style=t.style,this._target=t,e+""=="true"?e="0 100%":e?(e+"").indexOf(" ")===-1&&(e="0 "+e):e="0 0",a=M_(t,o),l=Kv(e,o,a[0]),this._length=Ns(o),this._dash=Ns(a[1]-a[0]),this._offset=Ns(-a[0]),this._dashPT=this.add(this,"_dash",this._dash,Ns(l[1]-l[0]),0,0,0,0,0,1),this._offsetPT=this.add(this,"_offset",this._offset,Ns(-l[0]),0,0,0,0,0,1),S_&&(c=Dc.getComputedStyle(t),c.strokeLinecap!==c.strokeLinejoin&&(l=pr(c.strokeMiterlimit),this.add(t.style,"strokeMiterlimit",l,l+.01))),this._live=C_(t)||~(e+"").indexOf("live"),this._nowrap=~(e+"").indexOf("nowrap"),this._props.push("drawSVG"),Jv},render:function(t,e){if(e.tween._time||!T_()){var n=e._pt,i=e._style,s,o,a,l;if(n){for(e._live&&(s=Ic(e._target),s!==e._length&&(o=s/e._length,e._length=s,e._offsetPT&&(e._offsetPT.s*=o,e._offsetPT.c*=o),e._dashPT?(e._dashPT.s*=o,e._dashPT.c*=o):e._dash*=o));n;)n.r(t,n.d),n=n._next;a=e._dash||t&&t!==1&&1e-4||0,s=e._length-a+.1,l=e._offset,a&&l&&a+Math.abs(l%e._length)>e._length-.05&&(l+=l<0?.005:-.005)&&(s+=.005),i.strokeDashoffset=a?l:l+.001,i.strokeDasharray=s<.1?"none":a?a+"px,"+(e._nowrap?999999:s)+"px":"0px, 999999px"}}else e.styles.revert()},getLength:Ic,getPosition:M_};A_()&&qi.registerPlugin(If);var Qv=0,R_=1,jv=2;var O0=1,tM=2,vr=3,ls=0,Bn=1,br=2,ss=0,qo=1,dh=2,P_=3,I_=4,eM=5,Gs=100,nM=101,iM=102,rM=103,sM=104,oM=200,aM=201,lM=202,cM=203,pd=204,md=205,hM=206,uM=207,fM=208,dM=209,pM=210,mM=211,gM=212,_M=213,xM=214,gd=0,_d=1,xd=2,Ko=3,yd=4,vd=5,Md=6,bd=7,F0=0,yM=1,vM=2,os=0,MM=1,bM=2,SM=3,wM=4,TM=5,EM=6,AM=7;var B0=300,Qo=301,jo=302,Sd=303,wd=304,Vh=306,Td=1e3,Xs=1001,Ed=1002,xi=1003,CM=1004;var Lc=1005;var Ji=1006,Df=1007;var Ys=1008;var Tr=1009,k0=1010,z0=1011,hl=1012,Up=1013,qs=1014,Ki=1015,_l=1016,Np=1017,Op=1018,ta=1020,V0=35902,H0=1021,G0=1022,Fi=1023,W0=1024,X0=1025,$o=1026,ea=1027,Fp=1028,Bp=1029,Y0=1030,kp=1031;var zp=1033,lh=33776,ch=33777,hh=33778,uh=33779,Ad=35840,Cd=35841,Rd=35842,Pd=35843,Id=36196,Dd=37492,Ld=37496,Ud=37808,Nd=37809,Od=37810,Fd=37811,Bd=37812,kd=37813,zd=37814,Vd=37815,Hd=37816,Gd=37817,Wd=37818,Xd=37819,Yd=37820,qd=37821,fh=36492,$d=36494,Zd=36495,q0=36283,Jd=36284,Kd=36285,Qd=36286;var ph=2300,jd=2301,Lf=2302,D_=2400,L_=2401,U_=2402;var RM=3200,PM=3201;var $0=0,IM=1,is="",oi="srgb",sa="srgb-linear",Hh="linear",Ie="srgb";var Ao=7680;var N_=519,DM=512,LM=513,UM=514,Z0=515,NM=516,OM=517,FM=518,BM=519,tp=35044;var O_="300 es",Sr=2e3,mh=2001,cs=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let i=this._listeners[t];if(i!==void 0){let s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,t);t.target=null}}},Un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Uf=Math.PI/180,ep=180/Math.PI;function as(){let r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Un[r&255]+Un[r>>8&255]+Un[r>>16&255]+Un[r>>24&255]+"-"+Un[t&255]+Un[t>>8&255]+"-"+Un[t>>16&15|64]+Un[t>>24&255]+"-"+Un[e&63|128]+Un[e>>8&255]+"-"+Un[e>>16&255]+Un[e>>24&255]+Un[n&255]+Un[n>>8&255]+Un[n>>16&255]+Un[n>>24&255]).toLowerCase()}function On(r,t,e){return Math.max(t,Math.min(e,r))}function kM(r,t){return(r%t+t)%t}function Nf(r,t,e){return(1-e)*r+e*t}function Zi(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function De(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}var he=class r{constructor(t=0,e=0){r.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(On(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*i+t.x,this.y=s*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ce=class r{constructor(t,e,n,i,s,o,a,l,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c)}set(t,e,n,i,s,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],_=i[0],m=i[3],p=i[6],b=i[1],v=i[4],x=i[7],A=i[2],E=i[5],T=i[8];return s[0]=o*_+a*b+l*A,s[3]=o*m+a*v+l*E,s[6]=o*p+a*x+l*T,s[1]=c*_+h*b+u*A,s[4]=c*m+h*v+u*E,s[7]=c*p+h*x+u*T,s[2]=d*_+f*b+g*A,s[5]=d*m+f*v+g*E,s[8]=d*p+f*x+g*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*s*h+n*a*l+i*s*c-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*s,f=c*s-o*l,g=e*u+n*d+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=u*_,t[1]=(i*c-h*n)*_,t[2]=(a*n-i*o)*_,t[3]=d*_,t[4]=(h*e-i*l)*_,t[5]=(i*s-a*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*s)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Of.makeScale(t,e)),this}rotate(t){return this.premultiply(Of.makeRotation(-t)),this}translate(t,e){return this.premultiply(Of.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Of=new ce;function J0(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function gh(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function zM(){let r=gh("canvas");return r.style.display="block",r}var F_={};function al(r){r in F_||(F_[r]=!0,console.warn(r))}function VM(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function HM(r){let t=r.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function GM(r){let t=r.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var be={enabled:!0,workingColorSpace:sa,spaces:{},convert:function(r,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Ie&&(r.r=wr(r.r),r.g=wr(r.g),r.b=wr(r.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(r.applyMatrix3(this.spaces[t].toXYZ),r.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Ie&&(r.r=Zo(r.r),r.g=Zo(r.g),r.b=Zo(r.b))),r},fromWorkingColorSpace:function(r,t){return this.convert(r,this.workingColorSpace,t)},toWorkingColorSpace:function(r,t){return this.convert(r,t,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===is?Hh:this.spaces[r].transfer},getLuminanceCoefficients:function(r,t=this.workingColorSpace){return r.fromArray(this.spaces[t].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,t,e){return r.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}};function wr(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Zo(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var B_=[.64,.33,.3,.6,.15,.06],k_=[.2126,.7152,.0722],z_=[.3127,.329],V_=new ce().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),H_=new ce().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);be.define({[sa]:{primaries:B_,whitePoint:z_,transfer:Hh,toXYZ:V_,fromXYZ:H_,luminanceCoefficients:k_,workingColorSpaceConfig:{unpackColorSpace:oi},outputColorSpaceConfig:{drawingBufferColorSpace:oi}},[oi]:{primaries:B_,whitePoint:z_,transfer:Ie,toXYZ:V_,fromXYZ:H_,luminanceCoefficients:k_,outputColorSpaceConfig:{drawingBufferColorSpace:oi}}});var Co,np=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Co===void 0&&(Co=gh("canvas")),Co.width=t.width,Co.height=t.height;let n=Co.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Co}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=gh("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=wr(s[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(wr(e[n]/255)*255):e[n]=wr(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},WM=0,_h=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:WM++}),this.uuid=as(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(Ff(i[o].image)):s.push(Ff(i[o]))}else s=Ff(i);n.url=s}return e||(t.images[this.uuid]=n),n}};function Ff(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?np.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var XM=0,li=class r extends cs{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,n=Xs,i=Xs,s=Ji,o=Ys,a=Fi,l=Tr,c=r.DEFAULT_ANISOTROPY,h=is){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:XM++}),this.uuid=as(),this.name="",this.source=new _h(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ce,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==B0)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Td:t.x=t.x-Math.floor(t.x);break;case Xs:t.x=t.x<0?0:1;break;case Ed:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Td:t.y=t.y-Math.floor(t.y);break;case Xs:t.y=t.y<0?0:1;break;case Ed:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};li.DEFAULT_IMAGE=null;li.DEFAULT_MAPPING=B0;li.DEFAULT_ANISOTROPY=1;var Le=class r{constructor(t=0,e=0,n=0,i=1){r.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,x=(f+1)/2,A=(p+1)/2,E=(h+d)/4,T=(u+_)/4,P=(g+m)/4;return v>x&&v>A?v<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(v),i=E/n,s=T/n):x>A?x<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(x),n=E/i,s=P/i):A<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(A),n=T/s,i=P/s),this.set(n,i,s,e),this}let b=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(u-_)/b,this.z=(d-h)/b,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ip=class extends cs{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Le(0,0,t,e),this.scissorTest=!1,this.viewport=new Le(0,0,t,e);let i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ji,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new li(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new _h(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Er=class extends ip{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},xh=class extends li{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=xi,this.minFilter=xi,this.wrapR=Xs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var rp=class extends li{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=xi,this.minFilter=xi,this.wrapR=Xs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var hs=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=s[o+0],f=s[o+1],g=s[o+2],_=s[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=_;return}if(u!==_||l!==d||c!==f||h!==g){let m=1-a,p=l*d+c*f+h*g+u*_,b=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let A=Math.sqrt(v),E=Math.atan2(A,p*b);m=Math.sin(m*E)/A,a=Math.sin(a*E)/A}let x=a*b;if(l=l*m+d*x,c=c*m+f*x,h=h*m+g*x,u=u*m+_*x,m===1-a){let A=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=A,c*=A,h*=A,u*=A}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,s,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=s[o],d=s[o+1],f=s[o+2],g=s[o+3];return t[e]=a*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-a*f,t[e+2]=c*g+h*f+a*d-l*u,t[e+3]=h*g-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(s/2),d=l(n/2),f=l(i/2),g=l(s/2);switch(o){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(o-i)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(s+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(s-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(On(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-s*l,this._y=i*h+o*l+s*a-n*c,this._z=s*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,s=this._z,o=this._w,a=o*t._w+n*t._x+i*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class r{constructor(t=0,e=0,n=0){r.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(G_.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(G_.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-s*i),u=2*(s*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-s*u,this.z=i+l*u+s*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-s*a,this.y=s*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Bf.copy(this).projectOnVector(t),this.sub(Bf)}reflect(t){return this.sub(Bf.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(On(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Bf=new O,G_=new hs,Ar=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ui.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ui.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ui.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ui):Ui.fromBufferAttribute(s,o),Ui.applyMatrix4(t.matrixWorld),this.expandByPoint(Ui);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Uc.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Uc.copy(n.boundingBox)),Uc.applyMatrix4(t.matrixWorld),this.union(Uc)}let i=t.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ui),Ui.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ka),Nc.subVectors(this.max,Ka),Ro.subVectors(t.a,Ka),Po.subVectors(t.b,Ka),Io.subVectors(t.c,Ka),Kr.subVectors(Po,Ro),Qr.subVectors(Io,Po),Os.subVectors(Ro,Io);let e=[0,-Kr.z,Kr.y,0,-Qr.z,Qr.y,0,-Os.z,Os.y,Kr.z,0,-Kr.x,Qr.z,0,-Qr.x,Os.z,0,-Os.x,-Kr.y,Kr.x,0,-Qr.y,Qr.x,0,-Os.y,Os.x,0];return!kf(e,Ro,Po,Io,Nc)||(e=[1,0,0,0,1,0,0,0,1],!kf(e,Ro,Po,Io,Nc))?!1:(Oc.crossVectors(Kr,Qr),e=[Oc.x,Oc.y,Oc.z],kf(e,Ro,Po,Io,Nc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ui).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ui).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(mr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),mr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),mr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),mr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),mr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),mr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),mr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),mr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(mr),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},mr=[new O,new O,new O,new O,new O,new O,new O,new O],Ui=new O,Uc=new Ar,Ro=new O,Po=new O,Io=new O,Kr=new O,Qr=new O,Os=new O,Ka=new O,Nc=new O,Oc=new O,Fs=new O;function kf(r,t,e,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){Fs.fromArray(r,s);let a=i.x*Math.abs(Fs.x)+i.y*Math.abs(Fs.y)+i.z*Math.abs(Fs.z),l=t.dot(Fs),c=e.dot(Fs),h=n.dot(Fs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var YM=new Ar,Qa=new O,zf=new O,us=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):YM.setFromPoints(t).getCenter(n);let i=0;for(let s=0,o=t.length;s<o;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Qa.subVectors(t,this.center);let e=Qa.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Qa,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(zf.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Qa.copy(t.center).add(zf)),this.expandByPoint(Qa.copy(t.center).sub(zf))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},gr=new O,Vf=new O,Fc=new O,jr=new O,Hf=new O,Bc=new O,Gf=new O,yh=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,gr)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=gr.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(gr.copy(this.origin).addScaledVector(this.direction,e),gr.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Vf.copy(t).add(e).multiplyScalar(.5),Fc.copy(e).sub(t).normalize(),jr.copy(this.origin).sub(Vf);let s=t.distanceTo(e)*.5,o=-this.direction.dot(Fc),a=jr.dot(this.direction),l=-jr.dot(Fc),c=jr.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*l-a,d=o*a-l,g=s*h,u>=0)if(d>=-g)if(d<=g){let _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*s+a)),d=u>0?-s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(u=Math.max(0,-(o*s+a)),d=u>0?s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c);else d=o>0?-s:s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Vf).addScaledVector(Fc,d),f}intersectSphere(t,e){gr.subVectors(t.center,this.origin);let n=gr.dot(this.direction),i=gr.dot(gr)-n*n,s=t.radius*t.radius;if(i>s)return null;let o=Math.sqrt(s-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(s=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(s=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,gr)!==null}intersectTriangle(t,e,n,i,s){Hf.subVectors(e,t),Bc.subVectors(n,t),Gf.crossVectors(Hf,Bc);let o=this.direction.dot(Gf),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;jr.subVectors(this.origin,t);let l=a*this.direction.dot(Bc.crossVectors(jr,Bc));if(l<0)return null;let c=a*this.direction.dot(Hf.cross(jr));if(c<0||l+c>o)return null;let h=-a*jr.dot(Gf);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ue=class r{constructor(t,e,n,i,s,o,a,l,c,h,u,d,f,g,_,m){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c,h,u,d,f,g,_,m)}set(t,e,n,i,s,o,a,l,c,h,u,d,f,g,_,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/Do.setFromMatrixColumn(t,0).length(),s=1/Do.setFromMatrixColumn(t,1).length(),o=1/Do.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let d=o*h,f=o*u,g=a*h,_=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-_*c,e[9]=-a*l,e[2]=_-d*c,e[6]=g+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,g=c*h,_=c*u;e[0]=d+_*a,e[4]=g*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=_+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,g=c*h,_=c*u;e[0]=d-_*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=_-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,f=o*u,g=a*h,_=a*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+_,e[1]=l*u,e[5]=_*c+d,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=_-d*u,e[8]=g*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-_*u}else if(t.order==="XZY"){let d=o*l,f=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+_,e[5]=o*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(qM,t,$M)}lookAt(t,e,n){let i=this.elements;return gi.subVectors(t,e),gi.lengthSq()===0&&(gi.z=1),gi.normalize(),ts.crossVectors(n,gi),ts.lengthSq()===0&&(Math.abs(n.z)===1?gi.x+=1e-4:gi.z+=1e-4,gi.normalize(),ts.crossVectors(n,gi)),ts.normalize(),kc.crossVectors(gi,ts),i[0]=ts.x,i[4]=kc.x,i[8]=gi.x,i[1]=ts.y,i[5]=kc.y,i[9]=gi.y,i[2]=ts.z,i[6]=kc.z,i[10]=gi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],b=n[3],v=n[7],x=n[11],A=n[15],E=i[0],T=i[4],P=i[8],M=i[12],y=i[1],I=i[5],L=i[9],k=i[13],z=i[2],Z=i[6],B=i[10],J=i[14],W=i[3],it=i[7],D=i[11],mt=i[15];return s[0]=o*E+a*y+l*z+c*W,s[4]=o*T+a*I+l*Z+c*it,s[8]=o*P+a*L+l*B+c*D,s[12]=o*M+a*k+l*J+c*mt,s[1]=h*E+u*y+d*z+f*W,s[5]=h*T+u*I+d*Z+f*it,s[9]=h*P+u*L+d*B+f*D,s[13]=h*M+u*k+d*J+f*mt,s[2]=g*E+_*y+m*z+p*W,s[6]=g*T+_*I+m*Z+p*it,s[10]=g*P+_*L+m*B+p*D,s[14]=g*M+_*k+m*J+p*mt,s[3]=b*E+v*y+x*z+A*W,s[7]=b*T+v*I+x*Z+A*it,s[11]=b*P+v*L+x*B+A*D,s[15]=b*M+v*k+x*J+A*mt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+s*l*u-i*c*u-s*a*d+n*c*d+i*a*f-n*l*f)+_*(+e*l*f-e*c*d+s*o*d-i*o*f+i*c*h-s*l*h)+m*(+e*c*u-e*a*f-s*o*u+n*o*f+s*a*h-n*c*h)+p*(-i*a*h-e*l*u+e*a*d+i*o*u-n*o*d+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],_=t[13],m=t[14],p=t[15],b=u*m*c-_*d*c+_*l*f-a*m*f-u*l*p+a*d*p,v=g*d*c-h*m*c-g*l*f+o*m*f+h*l*p-o*d*p,x=h*_*c-g*u*c+g*a*f-o*_*f-h*a*p+o*u*p,A=g*u*l-h*_*l-g*a*d+o*_*d+h*a*m-o*u*m,E=e*b+n*v+i*x+s*A;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/E;return t[0]=b*T,t[1]=(_*d*s-u*m*s-_*i*f+n*m*f+u*i*p-n*d*p)*T,t[2]=(a*m*s-_*l*s+_*i*c-n*m*c-a*i*p+n*l*p)*T,t[3]=(u*l*s-a*d*s-u*i*c+n*d*c+a*i*f-n*l*f)*T,t[4]=v*T,t[5]=(h*m*s-g*d*s+g*i*f-e*m*f-h*i*p+e*d*p)*T,t[6]=(g*l*s-o*m*s-g*i*c+e*m*c+o*i*p-e*l*p)*T,t[7]=(o*d*s-h*l*s+h*i*c-e*d*c-o*i*f+e*l*f)*T,t[8]=x*T,t[9]=(g*u*s-h*_*s-g*n*f+e*_*f+h*n*p-e*u*p)*T,t[10]=(o*_*s-g*a*s+g*n*c-e*_*c-o*n*p+e*a*p)*T,t[11]=(h*a*s-o*u*s-h*n*c+e*u*c+o*n*f-e*a*f)*T,t[12]=A*T,t[13]=(h*_*i-g*u*i+g*n*d-e*_*d-h*n*m+e*u*m)*T,t[14]=(g*a*i-o*_*i-g*n*l+e*_*l+o*n*m-e*a*m)*T,t[15]=(o*u*i-h*a*i+h*n*l-e*u*l-o*n*d+e*a*d)*T,this}scale(t){let e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,o=t.x,a=t.y,l=t.z,c=s*o,h=s*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,o){return this.set(1,n,s,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,h=o+o,u=a+a,d=s*c,f=s*h,g=s*u,_=o*h,m=o*u,p=a*u,b=l*c,v=l*h,x=l*u,A=n.x,E=n.y,T=n.z;return i[0]=(1-(_+p))*A,i[1]=(f+x)*A,i[2]=(g-v)*A,i[3]=0,i[4]=(f-x)*E,i[5]=(1-(d+p))*E,i[6]=(m+b)*E,i[7]=0,i[8]=(g+v)*T,i[9]=(m-b)*T,i[10]=(1-(d+_))*T,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,s=Do.set(i[0],i[1],i[2]).length(),o=Do.set(i[4],i[5],i[6]).length(),a=Do.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],Ni.copy(this);let c=1/s,h=1/o,u=1/a;return Ni.elements[0]*=c,Ni.elements[1]*=c,Ni.elements[2]*=c,Ni.elements[4]*=h,Ni.elements[5]*=h,Ni.elements[6]*=h,Ni.elements[8]*=u,Ni.elements[9]*=u,Ni.elements[10]*=u,e.setFromRotationMatrix(Ni),n.x=s,n.y=o,n.z=a,this}makePerspective(t,e,n,i,s,o,a=Sr){let l=this.elements,c=2*s/(e-t),h=2*s/(n-i),u=(e+t)/(e-t),d=(n+i)/(n-i),f,g;if(a===Sr)f=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===mh)f=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,s,o,a=Sr){let l=this.elements,c=1/(e-t),h=1/(n-i),u=1/(o-s),d=(e+t)*c,f=(n+i)*h,g,_;if(a===Sr)g=(o+s)*u,_=-2*u;else if(a===mh)g=s*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Do=new O,Ni=new Ue,qM=new O(0,0,0),$M=new O(1,1,1),ts=new O,kc=new O,gi=new O,W_=new Ue,X_=new hs,Qi=class r{constructor(t=0,e=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(On(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-On(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(On(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-On(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(On(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-On(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return W_.makeRotationFromQuaternion(t),this.setFromRotationMatrix(W_,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return X_.setFromEuler(this),this.setFromQuaternion(X_,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qi.DEFAULT_ORDER="XYZ";var vh=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ZM=0,Y_=new O,Lo=new hs,_r=new Ue,zc=new O,ja=new O,JM=new O,KM=new hs,q_=new O(1,0,0),$_=new O(0,1,0),Z_=new O(0,0,1),J_={type:"added"},QM={type:"removed"},Uo={type:"childadded",child:null},Wf={type:"childremoved",child:null},dn=class r extends cs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ZM++}),this.uuid=as(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new O,e=new Qi,n=new hs,i=new O(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ue},normalMatrix:{value:new ce}}),this.matrix=new Ue,this.matrixWorld=new Ue,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new vh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Lo.setFromAxisAngle(t,e),this.quaternion.multiply(Lo),this}rotateOnWorldAxis(t,e){return Lo.setFromAxisAngle(t,e),this.quaternion.premultiply(Lo),this}rotateX(t){return this.rotateOnAxis(q_,t)}rotateY(t){return this.rotateOnAxis($_,t)}rotateZ(t){return this.rotateOnAxis(Z_,t)}translateOnAxis(t,e){return Y_.copy(t).applyQuaternion(this.quaternion),this.position.add(Y_.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(q_,t)}translateY(t){return this.translateOnAxis($_,t)}translateZ(t){return this.translateOnAxis(Z_,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(_r.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?zc.copy(t):zc.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),ja.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_r.lookAt(ja,zc,this.up):_r.lookAt(zc,ja,this.up),this.quaternion.setFromRotationMatrix(_r),i&&(_r.extractRotation(i.matrixWorld),Lo.setFromRotationMatrix(_r),this.quaternion.premultiply(Lo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(J_),Uo.child=t,this.dispatchEvent(Uo),Uo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(QM),Wf.child=t,this.dispatchEvent(Wf),Wf.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),_r.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),_r.multiply(t.parent.matrixWorld)),t.applyMatrix4(_r),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(J_),Uo.child=t,this.dispatchEvent(Uo),Uo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ja,t,JM),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ja,KM,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(s(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};dn.DEFAULT_UP=new O(0,1,0);dn.DEFAULT_MATRIX_AUTO_UPDATE=!0;dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Oi=new O,xr=new O,Xf=new O,yr=new O,No=new O,Oo=new O,K_=new O,Yf=new O,qf=new O,$f=new O,Zf=new Le,Jf=new Le,Kf=new Le,rs=class r{constructor(t=new O,e=new O,n=new O){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Oi.subVectors(t,e),i.cross(Oi);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){Oi.subVectors(i,e),xr.subVectors(n,e),Xf.subVectors(t,e);let o=Oi.dot(Oi),a=Oi.dot(xr),l=Oi.dot(Xf),c=xr.dot(xr),h=xr.dot(Xf),u=o*c-a*a;if(u===0)return s.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,g=(o*h-a*l)*d;return s.set(1-f-g,g,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,yr)===null?!1:yr.x>=0&&yr.y>=0&&yr.x+yr.y<=1}static getInterpolation(t,e,n,i,s,o,a,l){return this.getBarycoord(t,e,n,i,yr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,yr.x),l.addScaledVector(o,yr.y),l.addScaledVector(a,yr.z),l)}static getInterpolatedAttribute(t,e,n,i,s,o){return Zf.setScalar(0),Jf.setScalar(0),Kf.setScalar(0),Zf.fromBufferAttribute(t,e),Jf.fromBufferAttribute(t,n),Kf.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(Zf,s.x),o.addScaledVector(Jf,s.y),o.addScaledVector(Kf,s.z),o}static isFrontFacing(t,e,n,i){return Oi.subVectors(n,e),xr.subVectors(t,e),Oi.cross(xr).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Oi.subVectors(this.c,this.b),xr.subVectors(this.a,this.b),Oi.cross(xr).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return r.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,o,a;No.subVectors(i,n),Oo.subVectors(s,n),Yf.subVectors(t,n);let l=No.dot(Yf),c=Oo.dot(Yf);if(l<=0&&c<=0)return e.copy(n);qf.subVectors(t,i);let h=No.dot(qf),u=Oo.dot(qf);if(h>=0&&u<=h)return e.copy(i);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(No,o);$f.subVectors(t,s);let f=No.dot($f),g=Oo.dot($f);if(g>=0&&f<=g)return e.copy(s);let _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Oo,a);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return K_.subVectors(s,i),a=(u-h)/(u-h+(f-g)),e.copy(i).addScaledVector(K_,a);let p=1/(m+_+d);return o=_*p,a=d*p,e.copy(n).addScaledVector(No,o).addScaledVector(Oo,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},K0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},es={h:0,s:0,l:0},Vc={h:0,s:0,l:0};function Qf(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}var qt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=oi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,be.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=be.workingColorSpace){return this.r=t,this.g=e,this.b=n,be.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=be.workingColorSpace){if(t=kM(t,1),e=On(e,0,1),n=On(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=Qf(o,s,t+1/3),this.g=Qf(o,s,t),this.b=Qf(o,s,t-1/3)}return be.toWorkingColorSpace(this,i),this}setStyle(t,e=oi){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=oi){let n=K0[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=wr(t.r),this.g=wr(t.g),this.b=wr(t.b),this}copyLinearToSRGB(t){return this.r=Zo(t.r),this.g=Zo(t.g),this.b=Zo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=oi){return be.fromWorkingColorSpace(Nn.copy(this),t),Math.round(On(Nn.r*255,0,255))*65536+Math.round(On(Nn.g*255,0,255))*256+Math.round(On(Nn.b*255,0,255))}getHexString(t=oi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=be.workingColorSpace){be.fromWorkingColorSpace(Nn.copy(this),e);let n=Nn.r,i=Nn.g,s=Nn.b,o=Math.max(n,i,s),a=Math.min(n,i,s),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-s)/u+(i<s?6:0);break;case i:l=(s-n)/u+2;break;case s:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=be.workingColorSpace){return be.fromWorkingColorSpace(Nn.copy(this),e),t.r=Nn.r,t.g=Nn.g,t.b=Nn.b,t}getStyle(t=oi){be.fromWorkingColorSpace(Nn.copy(this),t);let e=Nn.r,n=Nn.g,i=Nn.b;return t!==oi?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(es),this.setHSL(es.h+t,es.s+e,es.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(es),t.getHSL(Vc);let n=Nf(es.h,Vc.h,e),i=Nf(es.s,Vc.s,e),s=Nf(es.l,Vc.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Nn=new qt;qt.NAMES=K0;var jM=0,Cr=class extends cs{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:jM++}),this.uuid=as(),this.name="",this.blending=qo,this.side=ls,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=pd,this.blendDst=md,this.blendEquation=Gs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qt(0,0,0),this.blendAlpha=0,this.depthFunc=Ko,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=N_,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ao,this.stencilZFail=Ao,this.stencilZPass=Ao,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==qo&&(n.blending=this.blending),this.side!==ls&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==pd&&(n.blendSrc=this.blendSrc),this.blendDst!==md&&(n.blendDst=this.blendDst),this.blendEquation!==Gs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ko&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==N_&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ao&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ao&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ao&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(e){let s=i(t.textures),o=i(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Rr=class extends Cr{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qi,this.combine=F0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var ln=new O,Hc=new he,ai=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=tp,this.updateRanges=[],this.gpuType=Ki,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Hc.fromBufferAttribute(this,e),Hc.applyMatrix3(t),this.setXY(e,Hc.x,Hc.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.applyMatrix3(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.applyMatrix4(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.applyNormalMatrix(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.transformDirection(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Zi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=De(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Zi(e,this.array)),e}setX(t,e){return this.normalized&&(e=De(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Zi(e,this.array)),e}setY(t,e){return this.normalized&&(e=De(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Zi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=De(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Zi(e,this.array)),e}setW(t,e){return this.normalized&&(e=De(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=De(e,this.array),n=De(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=De(e,this.array),n=De(n,this.array),i=De(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=De(e,this.array),n=De(n,this.array),i=De(i,this.array),s=De(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==tp&&(t.usage=this.usage),t}};var Mh=class extends ai{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var bh=class extends ai{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Je=class extends ai{constructor(t,e,n){super(new Float32Array(t),e,n)}},tb=0,Ti=new Ue,jf=new dn,Fo=new O,_i=new Ar,tl=new Ar,xn=new O,kn=class r extends cs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:tb++}),this.uuid=as(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(J0(t)?bh:Mh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new ce().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ti.makeRotationFromQuaternion(t),this.applyMatrix4(Ti),this}rotateX(t){return Ti.makeRotationX(t),this.applyMatrix4(Ti),this}rotateY(t){return Ti.makeRotationY(t),this.applyMatrix4(Ti),this}rotateZ(t){return Ti.makeRotationZ(t),this.applyMatrix4(Ti),this}translate(t,e,n){return Ti.makeTranslation(t,e,n),this.applyMatrix4(Ti),this}scale(t,e,n){return Ti.makeScale(t,e,n),this.applyMatrix4(Ti),this}lookAt(t){return jf.lookAt(t),jf.updateMatrix(),this.applyMatrix4(jf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fo).negate(),this.translate(Fo.x,Fo.y,Fo.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Je(n,3))}else{for(let n=0,i=e.count;n<i;n++){let s=t[n];e.setXYZ(n,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ar);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];_i.setFromBufferAttribute(s),this.morphTargetsRelative?(xn.addVectors(this.boundingBox.min,_i.min),this.boundingBox.expandByPoint(xn),xn.addVectors(this.boundingBox.max,_i.max),this.boundingBox.expandByPoint(xn)):(this.boundingBox.expandByPoint(_i.min),this.boundingBox.expandByPoint(_i.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new us);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let n=this.boundingSphere.center;if(_i.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];tl.setFromBufferAttribute(a),this.morphTargetsRelative?(xn.addVectors(_i.min,tl.min),_i.expandByPoint(xn),xn.addVectors(_i.max,tl.max),_i.expandByPoint(xn)):(_i.expandByPoint(tl.min),_i.expandByPoint(tl.max))}_i.getCenter(n);let i=0;for(let s=0,o=t.count;s<o;s++)xn.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(xn));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)xn.fromBufferAttribute(a,c),l&&(Fo.fromBufferAttribute(t,c),xn.add(Fo)),i=Math.max(i,n.distanceToSquared(xn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ai(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<n.count;P++)a[P]=new O,l[P]=new O;let c=new O,h=new O,u=new O,d=new he,f=new he,g=new he,_=new O,m=new O;function p(P,M,y){c.fromBufferAttribute(n,P),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,y),d.fromBufferAttribute(s,P),f.fromBufferAttribute(s,M),g.fromBufferAttribute(s,y),h.sub(c),u.sub(c),f.sub(d),g.sub(d);let I=1/(f.x*g.y-g.x*f.y);isFinite(I)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(I),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(I),a[P].add(_),a[M].add(_),a[y].add(_),l[P].add(m),l[M].add(m),l[y].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let P=0,M=b.length;P<M;++P){let y=b[P],I=y.start,L=y.count;for(let k=I,z=I+L;k<z;k+=3)p(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let v=new O,x=new O,A=new O,E=new O;function T(P){A.fromBufferAttribute(i,P),E.copy(A);let M=a[P];v.copy(M),v.sub(A.multiplyScalar(A.dot(M))).normalize(),x.crossVectors(E,M);let I=x.dot(l[P])<0?-1:1;o.setXYZW(P,v.x,v.y,v.z,I)}for(let P=0,M=b.length;P<M;++P){let y=b[P],I=y.start,L=y.count;for(let k=I,z=I+L;k<z;k+=3)T(t.getX(k+0)),T(t.getX(k+1)),T(t.getX(k+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ai(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new O,s=new O,o=new O,a=new O,l=new O,c=new O,h=new O,u=new O;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);i.fromBufferAttribute(e,g),s.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)xn.fromBufferAttribute(t,e),xn.normalize(),t.setXYZ(e,xn.x,xn.y,xn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new ai(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=t(l,n);e.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let s=t.morphAttributes;for(let c in s){let h=[],u=s[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Q_=new Ue,Bs=new yh,Gc=new us,j_=new O,Wc=new O,Xc=new O,Yc=new O,td=new O,qc=new O,t0=new O,$c=new O,Be=class extends dn{constructor(t=new kn,e=new Rr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(s&&a){qc.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=a[l],u=s[l];h!==0&&(td.fromBufferAttribute(u,t),o?qc.addScaledVector(td,h):qc.addScaledVector(td.sub(e),h))}e.add(qc)}return e}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Gc.copy(n.boundingSphere),Gc.applyMatrix4(s),Bs.copy(t.ray).recast(t.near),!(Gc.containsPoint(Bs.origin)===!1&&(Bs.intersectSphere(Gc,j_)===null||Bs.origin.distanceToSquared(j_)>(t.far-t.near)**2))&&(Q_.copy(s).invert(),Bs.copy(t.ray).applyMatrix4(Q_),!(n.boundingBox!==null&&Bs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Bs)))}_computeIntersections(t,e,n){let i,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let m=d[g],p=o[m.materialIndex],b=Math.max(m.start,f.start),v=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let x=b,A=v;x<A;x+=3){let E=a.getX(x),T=a.getX(x+1),P=a.getX(x+2);i=Zc(this,p,t,n,c,h,u,E,T,P),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let b=a.getX(m),v=a.getX(m+1),x=a.getX(m+2);i=Zc(this,o,t,n,c,h,u,b,v,x),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let m=d[g],p=o[m.materialIndex],b=Math.max(m.start,f.start),v=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let x=b,A=v;x<A;x+=3){let E=x,T=x+1,P=x+2;i=Zc(this,p,t,n,c,h,u,E,T,P),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let b=m,v=m+1,x=m+2;i=Zc(this,o,t,n,c,h,u,b,v,x),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function eb(r,t,e,n,i,s,o,a){let l;if(t.side===Bn?l=n.intersectTriangle(o,s,i,!0,a):l=n.intersectTriangle(i,s,o,t.side===ls,a),l===null)return null;$c.copy(a),$c.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo($c);return c<e.near||c>e.far?null:{distance:c,point:$c.clone(),object:r}}function Zc(r,t,e,n,i,s,o,a,l,c){r.getVertexPosition(a,Wc),r.getVertexPosition(l,Xc),r.getVertexPosition(c,Yc);let h=eb(r,t,e,n,Wc,Xc,Yc,t0);if(h){let u=new O;rs.getBarycoord(t0,Wc,Xc,Yc,u),i&&(h.uv=rs.getInterpolatedAttribute(i,a,l,c,u,new he)),s&&(h.uv1=rs.getInterpolatedAttribute(s,a,l,c,u,new he)),o&&(h.normal=rs.getInterpolatedAttribute(o,a,l,c,u,new O),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new O,materialIndex:0};rs.getNormal(Wc,Xc,Yc,d.normal),h.face=d,h.barycoord=u}return h}var Tn=class r extends kn{constructor(t=1,e=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};let a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,e,t,o,s,0),g("z","y","x",1,-1,n,e,-t,o,s,1),g("x","z","y",1,1,t,n,e,i,o,2),g("x","z","y",1,-1,t,n,-e,i,o,3),g("x","y","z",1,-1,t,e,n,i,s,4),g("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new Je(c,3)),this.setAttribute("normal",new Je(h,3)),this.setAttribute("uv",new Je(u,2));function g(_,m,p,b,v,x,A,E,T,P,M){let y=x/T,I=A/P,L=x/2,k=A/2,z=E/2,Z=T+1,B=P+1,J=0,W=0,it=new O;for(let D=0;D<B;D++){let mt=D*I-k;for(let At=0;At<Z;At++){let Gt=At*y-L;it[_]=Gt*b,it[m]=mt*v,it[p]=z,c.push(it.x,it.y,it.z),it[_]=0,it[m]=0,it[p]=E>0?1:-1,h.push(it.x,it.y,it.z),u.push(At/T),u.push(1-D/P),J+=1}}for(let D=0;D<P;D++)for(let mt=0;mt<T;mt++){let At=d+mt+Z*D,Gt=d+mt+Z*(D+1),j=d+(mt+1)+Z*(D+1),ot=d+(mt+1)+Z*D;l.push(At,Gt,ot),l.push(Gt,j,ot),W+=6}a.addGroup(f,W,M),f+=W,d+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function na(r){let t={};for(let e in r){t[e]={};for(let n in r[e]){let i=r[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Kn(r){let t={};for(let e=0;e<r.length;e++){let n=na(r[e]);for(let i in n)t[i]=n[i]}return t}function nb(r){let t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function Q0(r){let t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:be.workingColorSpace}var ib={clone:na,merge:Kn},rb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,sb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ei=class extends Cr{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=rb,this.fragmentShader=sb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=na(t.uniforms),this.uniformsGroups=nb(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Sh=class extends dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ue,this.projectionMatrix=new Ue,this.projectionMatrixInverse=new Ue,this.coordinateSystem=Sr}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ns=new O,e0=new he,n0=new he,Fn=class extends Sh{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ep*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Uf*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ep*2*Math.atan(Math.tan(Uf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ns.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ns.x,ns.y).multiplyScalar(-t/ns.z),ns.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ns.x,ns.y).multiplyScalar(-t/ns.z)}getViewSize(t,e){return this.getViewBounds(t,e0,n0),e.subVectors(n0,e0)}setViewOffset(t,e,n,i,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Uf*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Bo=-90,ko=1,sp=class extends dn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Fn(Bo,ko,t,e);i.layers=this.layers,this.add(i);let s=new Fn(Bo,ko,t,e);s.layers=this.layers,this.add(s);let o=new Fn(Bo,ko,t,e);o.layers=this.layers,this.add(o);let a=new Fn(Bo,ko,t,e);a.layers=this.layers,this.add(a);let l=new Fn(Bo,ko,t,e);l.layers=this.layers,this.add(l);let c=new Fn(Bo,ko,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,s,o,a,l]=e;for(let c of e)this.remove(c);if(t===Sr)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===mh)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},wh=class extends li{constructor(t,e,n,i,s,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Qo,super(t,e,n,i,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},op=class extends Er{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new wh(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ji}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Tn(5,5,5),s=new Ei({name:"CubemapFromEquirect",uniforms:na(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Bn,blending:ss});s.uniforms.tEquirect.value=e;let o=new Be(i,s),a=e.minFilter;return e.minFilter===Ys&&(e.minFilter=Ji),new sp(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(s)}},ed=new O,ob=new O,ab=new ce,Mr=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=ed.subVectors(n,e).cross(ob.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(ed),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||ab.getNormalMatrix(t),i=this.coplanarPoint(ed).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ks=new us,Jc=new O,ul=class{constructor(t=new Mr,e=new Mr,n=new Mr,i=new Mr,s=new Mr,o=new Mr){this.planes=[t,e,n,i,s,o]}set(t,e,n,i,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Sr){let n=this.planes,i=t.elements,s=i[0],o=i[1],a=i[2],l=i[3],c=i[4],h=i[5],u=i[6],d=i[7],f=i[8],g=i[9],_=i[10],m=i[11],p=i[12],b=i[13],v=i[14],x=i[15];if(n[0].setComponents(l-s,d-c,m-f,x-p).normalize(),n[1].setComponents(l+s,d+c,m+f,x+p).normalize(),n[2].setComponents(l+o,d+h,m+g,x+b).normalize(),n[3].setComponents(l-o,d-h,m-g,x-b).normalize(),n[4].setComponents(l-a,d-u,m-_,x-v).normalize(),e===Sr)n[5].setComponents(l+a,d+u,m+_,x+v).normalize();else if(e===mh)n[5].setComponents(a,u,_,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ks.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ks.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ks)}intersectsSprite(t){return ks.center.set(0,0,0),ks.radius=.7071067811865476,ks.applyMatrix4(t.matrixWorld),this.intersectsSphere(ks)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Jc.x=i.normal.x>0?t.max.x:t.min.x,Jc.y=i.normal.y>0?t.max.y:t.min.y,Jc.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Jc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function j0(){let r=null,t=!1,e=null,n=null;function i(s,o){e(s,o),n=r.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function lb(r){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=r.createBuffer();r.bindBuffer(l,d),r.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=r.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=r.HALF_FLOAT:f=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=r.SHORT;else if(c instanceof Uint32Array)f=r.UNSIGNED_INT;else if(c instanceof Int32Array)f=r.INT;else if(c instanceof Int8Array)f=r.BYTE;else if(c instanceof Uint8Array)f=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(r.bindBuffer(c,a),u.length===0)r.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],_=u[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let _=u[f];r.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(r.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:s,update:o}}var Th=class r extends kn{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let s=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=t/a,d=e/l,f=[],g=[],_=[],m=[];for(let p=0;p<h;p++){let b=p*d-o;for(let v=0;v<c;v++){let x=v*u-s;g.push(x,-b,0),_.push(0,0,1),m.push(v/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<a;b++){let v=b+c*p,x=b+c*(p+1),A=b+1+c*(p+1),E=b+1+c*p;f.push(v,x,E),f.push(x,A,E)}this.setIndex(f),this.setAttribute("position",new Je(g,3)),this.setAttribute("normal",new Je(_,3)),this.setAttribute("uv",new Je(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.widthSegments,t.heightSegments)}},cb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hb=`#ifdef USE_ALPHAHASH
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
#endif`,ub=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,fb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,db=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,pb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,mb=`#ifdef USE_AOMAP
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
#endif`,gb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_b=`#ifdef USE_BATCHING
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
#endif`,xb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,yb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Mb=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,bb=`#ifdef USE_IRIDESCENCE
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
#endif`,Sb=`#ifdef USE_BUMPMAP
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
#endif`,wb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Tb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Eb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ab=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Cb=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Rb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Pb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ib=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Db=`#define PI 3.141592653589793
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
} // validated`,Lb=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ub=`vec3 transformedNormal = objectNormal;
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
#endif`,Nb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ob=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Fb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Bb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,kb="gl_FragColor = linearToOutputTexel( gl_FragColor );",zb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Vb=`#ifdef USE_ENVMAP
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
#endif`,Hb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Gb=`#ifdef USE_ENVMAP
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
#endif`,Wb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Xb=`#ifdef USE_ENVMAP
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
#endif`,Yb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,qb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$b=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Zb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Jb=`#ifdef USE_GRADIENTMAP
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
}`,Kb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Qb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,jb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,tS=`uniform bool receiveShadow;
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
#endif`,eS=`#ifdef USE_ENVMAP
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
#endif`,nS=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,iS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,rS=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,oS=`PhysicalMaterial material;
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
#endif`,aS=`struct PhysicalMaterial {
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
}`,lS=`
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
#endif`,cS=`#if defined( RE_IndirectDiffuse )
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
#endif`,hS=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,uS=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,fS=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dS=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pS=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,mS=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,gS=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_S=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,xS=`#if defined( USE_POINTS_UV )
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
#endif`,yS=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,vS=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,MS=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,bS=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,SS=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wS=`#ifdef USE_MORPHTARGETS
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
#endif`,TS=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ES=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,AS=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,CS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,RS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,PS=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,IS=`#ifdef USE_NORMALMAP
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
#endif`,DS=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,LS=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,US=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,NS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,OS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,FS=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,BS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,kS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,VS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,HS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,GS=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,WS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,XS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,YS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,qS=`float getShadowMask() {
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
}`,$S=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ZS=`#ifdef USE_SKINNING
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
#endif`,JS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,KS=`#ifdef USE_SKINNING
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
#endif`,QS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,jS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,t1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,e1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,n1=`#ifdef USE_TRANSMISSION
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
#endif`,i1=`#ifdef USE_TRANSMISSION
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
#endif`,r1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,s1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,o1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,a1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,l1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,c1=`uniform sampler2D t2D;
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
}`,h1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,u1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,f1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,d1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,p1=`#include <common>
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
}`,m1=`#if DEPTH_PACKING == 3200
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
}`,g1=`#define DISTANCE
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
}`,_1=`#define DISTANCE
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
}`,x1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,y1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,v1=`uniform float scale;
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
}`,M1=`uniform vec3 diffuse;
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
}`,b1=`#include <common>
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
}`,S1=`uniform vec3 diffuse;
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
}`,w1=`#define LAMBERT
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
}`,T1=`#define LAMBERT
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
}`,E1=`#define MATCAP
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
}`,A1=`#define MATCAP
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
}`,C1=`#define NORMAL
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
}`,R1=`#define NORMAL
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
}`,P1=`#define PHONG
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
}`,I1=`#define PHONG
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
}`,D1=`#define STANDARD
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
}`,L1=`#define STANDARD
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
}`,U1=`#define TOON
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
}`,N1=`#define TOON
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
}`,O1=`uniform float size;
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
}`,F1=`uniform vec3 diffuse;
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
}`,B1=`#include <common>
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
}`,k1=`uniform vec3 color;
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
}`,z1=`uniform float rotation;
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
}`,V1=`uniform vec3 diffuse;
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
}`,fe={alphahash_fragment:cb,alphahash_pars_fragment:hb,alphamap_fragment:ub,alphamap_pars_fragment:fb,alphatest_fragment:db,alphatest_pars_fragment:pb,aomap_fragment:mb,aomap_pars_fragment:gb,batching_pars_vertex:_b,batching_vertex:xb,begin_vertex:yb,beginnormal_vertex:vb,bsdfs:Mb,iridescence_fragment:bb,bumpmap_pars_fragment:Sb,clipping_planes_fragment:wb,clipping_planes_pars_fragment:Tb,clipping_planes_pars_vertex:Eb,clipping_planes_vertex:Ab,color_fragment:Cb,color_pars_fragment:Rb,color_pars_vertex:Pb,color_vertex:Ib,common:Db,cube_uv_reflection_fragment:Lb,defaultnormal_vertex:Ub,displacementmap_pars_vertex:Nb,displacementmap_vertex:Ob,emissivemap_fragment:Fb,emissivemap_pars_fragment:Bb,colorspace_fragment:kb,colorspace_pars_fragment:zb,envmap_fragment:Vb,envmap_common_pars_fragment:Hb,envmap_pars_fragment:Gb,envmap_pars_vertex:Wb,envmap_physical_pars_fragment:eS,envmap_vertex:Xb,fog_vertex:Yb,fog_pars_vertex:qb,fog_fragment:$b,fog_pars_fragment:Zb,gradientmap_pars_fragment:Jb,lightmap_pars_fragment:Kb,lights_lambert_fragment:Qb,lights_lambert_pars_fragment:jb,lights_pars_begin:tS,lights_toon_fragment:nS,lights_toon_pars_fragment:iS,lights_phong_fragment:rS,lights_phong_pars_fragment:sS,lights_physical_fragment:oS,lights_physical_pars_fragment:aS,lights_fragment_begin:lS,lights_fragment_maps:cS,lights_fragment_end:hS,logdepthbuf_fragment:uS,logdepthbuf_pars_fragment:fS,logdepthbuf_pars_vertex:dS,logdepthbuf_vertex:pS,map_fragment:mS,map_pars_fragment:gS,map_particle_fragment:_S,map_particle_pars_fragment:xS,metalnessmap_fragment:yS,metalnessmap_pars_fragment:vS,morphinstance_vertex:MS,morphcolor_vertex:bS,morphnormal_vertex:SS,morphtarget_pars_vertex:wS,morphtarget_vertex:TS,normal_fragment_begin:ES,normal_fragment_maps:AS,normal_pars_fragment:CS,normal_pars_vertex:RS,normal_vertex:PS,normalmap_pars_fragment:IS,clearcoat_normal_fragment_begin:DS,clearcoat_normal_fragment_maps:LS,clearcoat_pars_fragment:US,iridescence_pars_fragment:NS,opaque_fragment:OS,packing:FS,premultiplied_alpha_fragment:BS,project_vertex:kS,dithering_fragment:zS,dithering_pars_fragment:VS,roughnessmap_fragment:HS,roughnessmap_pars_fragment:GS,shadowmap_pars_fragment:WS,shadowmap_pars_vertex:XS,shadowmap_vertex:YS,shadowmask_pars_fragment:qS,skinbase_vertex:$S,skinning_pars_vertex:ZS,skinning_vertex:JS,skinnormal_vertex:KS,specularmap_fragment:QS,specularmap_pars_fragment:jS,tonemapping_fragment:t1,tonemapping_pars_fragment:e1,transmission_fragment:n1,transmission_pars_fragment:i1,uv_pars_fragment:r1,uv_pars_vertex:s1,uv_vertex:o1,worldpos_vertex:a1,background_vert:l1,background_frag:c1,backgroundCube_vert:h1,backgroundCube_frag:u1,cube_vert:f1,cube_frag:d1,depth_vert:p1,depth_frag:m1,distanceRGBA_vert:g1,distanceRGBA_frag:_1,equirect_vert:x1,equirect_frag:y1,linedashed_vert:v1,linedashed_frag:M1,meshbasic_vert:b1,meshbasic_frag:S1,meshlambert_vert:w1,meshlambert_frag:T1,meshmatcap_vert:E1,meshmatcap_frag:A1,meshnormal_vert:C1,meshnormal_frag:R1,meshphong_vert:P1,meshphong_frag:I1,meshphysical_vert:D1,meshphysical_frag:L1,meshtoon_vert:U1,meshtoon_frag:N1,points_vert:O1,points_frag:F1,shadow_vert:B1,shadow_frag:k1,sprite_vert:z1,sprite_frag:V1},Dt={common:{diffuse:{value:new qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ce}},envmap:{envMap:{value:null},envMapRotation:{value:new ce},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ce}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ce}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ce},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ce},normalScale:{value:new he(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ce},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ce}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ce}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ce}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0},uvTransform:{value:new ce}},sprite:{diffuse:{value:new qt(16777215)},opacity:{value:1},center:{value:new he(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}}},$i={basic:{uniforms:Kn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.fog]),vertexShader:fe.meshbasic_vert,fragmentShader:fe.meshbasic_frag},lambert:{uniforms:Kn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new qt(0)}}]),vertexShader:fe.meshlambert_vert,fragmentShader:fe.meshlambert_frag},phong:{uniforms:Kn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new qt(0)},specular:{value:new qt(1118481)},shininess:{value:30}}]),vertexShader:fe.meshphong_vert,fragmentShader:fe.meshphong_frag},standard:{uniforms:Kn([Dt.common,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.roughnessmap,Dt.metalnessmap,Dt.fog,Dt.lights,{emissive:{value:new qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag},toon:{uniforms:Kn([Dt.common,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.gradientmap,Dt.fog,Dt.lights,{emissive:{value:new qt(0)}}]),vertexShader:fe.meshtoon_vert,fragmentShader:fe.meshtoon_frag},matcap:{uniforms:Kn([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,{matcap:{value:null}}]),vertexShader:fe.meshmatcap_vert,fragmentShader:fe.meshmatcap_frag},points:{uniforms:Kn([Dt.points,Dt.fog]),vertexShader:fe.points_vert,fragmentShader:fe.points_frag},dashed:{uniforms:Kn([Dt.common,Dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:fe.linedashed_vert,fragmentShader:fe.linedashed_frag},depth:{uniforms:Kn([Dt.common,Dt.displacementmap]),vertexShader:fe.depth_vert,fragmentShader:fe.depth_frag},normal:{uniforms:Kn([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,{opacity:{value:1}}]),vertexShader:fe.meshnormal_vert,fragmentShader:fe.meshnormal_frag},sprite:{uniforms:Kn([Dt.sprite,Dt.fog]),vertexShader:fe.sprite_vert,fragmentShader:fe.sprite_frag},background:{uniforms:{uvTransform:{value:new ce},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:fe.background_vert,fragmentShader:fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ce}},vertexShader:fe.backgroundCube_vert,fragmentShader:fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:fe.cube_vert,fragmentShader:fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:fe.equirect_vert,fragmentShader:fe.equirect_frag},distanceRGBA:{uniforms:Kn([Dt.common,Dt.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:fe.distanceRGBA_vert,fragmentShader:fe.distanceRGBA_frag},shadow:{uniforms:Kn([Dt.lights,Dt.fog,{color:{value:new qt(0)},opacity:{value:1}}]),vertexShader:fe.shadow_vert,fragmentShader:fe.shadow_frag}};$i.physical={uniforms:Kn([$i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ce},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ce},clearcoatNormalScale:{value:new he(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ce},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ce},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ce},sheen:{value:0},sheenColor:{value:new qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ce},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ce},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ce},transmissionSamplerSize:{value:new he},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ce},attenuationDistance:{value:0},attenuationColor:{value:new qt(0)},specularColor:{value:new qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ce},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ce},anisotropyVector:{value:new he},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ce}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag};var Kc={r:0,b:0,g:0},zs=new Qi,H1=new Ue;function G1(r,t,e,n,i,s,o){let a=new qt(0),l=s===!0?0:1,c,h,u=null,d=0,f=null;function g(b){let v=b.isScene===!0?b.background:null;return v&&v.isTexture&&(v=(b.backgroundBlurriness>0?e:t).get(v)),v}function _(b){let v=!1,x=g(b);x===null?p(a,l):x&&x.isColor&&(p(x,1),v=!0);let A=r.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(r.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function m(b,v){let x=g(v);x&&(x.isCubeTexture||x.mapping===Vh)?(h===void 0&&(h=new Be(new Tn(1,1,1),new Ei({name:"BackgroundCubeMaterial",uniforms:na($i.backgroundCube.uniforms),vertexShader:$i.backgroundCube.vertexShader,fragmentShader:$i.backgroundCube.fragmentShader,side:Bn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,E,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),zs.copy(v.backgroundRotation),zs.x*=-1,zs.y*=-1,zs.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(zs.y*=-1,zs.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(H1.makeRotationFromEuler(zs)),h.material.toneMapped=be.getTransfer(x.colorSpace)!==Ie,(u!==x||d!==x.version||f!==r.toneMapping)&&(h.material.needsUpdate=!0,u=x,d=x.version,f=r.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new Be(new Th(2,2),new Ei({name:"BackgroundMaterial",uniforms:na($i.background.uniforms),vertexShader:$i.background.vertexShader,fragmentShader:$i.background.fragmentShader,side:ls,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=be.getTransfer(x.colorSpace)!==Ie,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||d!==x.version||f!==r.toneMapping)&&(c.material.needsUpdate=!0,u=x,d=x.version,f=r.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function p(b,v){b.getRGB(Kc,Q0(r)),n.buffers.color.setClear(Kc.r,Kc.g,Kc.b,v,o)}return{getClearColor:function(){return a},setClearColor:function(b,v=1){a.set(b),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,p(a,l)},render:_,addToRenderList:m}}function W1(r,t){let e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=d(null),s=i,o=!1;function a(y,I,L,k,z){let Z=!1,B=u(k,L,I);s!==B&&(s=B,c(s.object)),Z=f(y,k,L,z),Z&&g(y,k,L,z),z!==null&&t.update(z,r.ELEMENT_ARRAY_BUFFER),(Z||o)&&(o=!1,x(y,I,L,k),z!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return r.createVertexArray()}function c(y){return r.bindVertexArray(y)}function h(y){return r.deleteVertexArray(y)}function u(y,I,L){let k=L.wireframe===!0,z=n[y.id];z===void 0&&(z={},n[y.id]=z);let Z=z[I.id];Z===void 0&&(Z={},z[I.id]=Z);let B=Z[k];return B===void 0&&(B=d(l()),Z[k]=B),B}function d(y){let I=[],L=[],k=[];for(let z=0;z<e;z++)I[z]=0,L[z]=0,k[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:L,attributeDivisors:k,object:y,attributes:{},index:null}}function f(y,I,L,k){let z=s.attributes,Z=I.attributes,B=0,J=L.getAttributes();for(let W in J)if(J[W].location>=0){let D=z[W],mt=Z[W];if(mt===void 0&&(W==="instanceMatrix"&&y.instanceMatrix&&(mt=y.instanceMatrix),W==="instanceColor"&&y.instanceColor&&(mt=y.instanceColor)),D===void 0||D.attribute!==mt||mt&&D.data!==mt.data)return!0;B++}return s.attributesNum!==B||s.index!==k}function g(y,I,L,k){let z={},Z=I.attributes,B=0,J=L.getAttributes();for(let W in J)if(J[W].location>=0){let D=Z[W];D===void 0&&(W==="instanceMatrix"&&y.instanceMatrix&&(D=y.instanceMatrix),W==="instanceColor"&&y.instanceColor&&(D=y.instanceColor));let mt={};mt.attribute=D,D&&D.data&&(mt.data=D.data),z[W]=mt,B++}s.attributes=z,s.attributesNum=B,s.index=k}function _(){let y=s.newAttributes;for(let I=0,L=y.length;I<L;I++)y[I]=0}function m(y){p(y,0)}function p(y,I){let L=s.newAttributes,k=s.enabledAttributes,z=s.attributeDivisors;L[y]=1,k[y]===0&&(r.enableVertexAttribArray(y),k[y]=1),z[y]!==I&&(r.vertexAttribDivisor(y,I),z[y]=I)}function b(){let y=s.newAttributes,I=s.enabledAttributes;for(let L=0,k=I.length;L<k;L++)I[L]!==y[L]&&(r.disableVertexAttribArray(L),I[L]=0)}function v(y,I,L,k,z,Z,B){B===!0?r.vertexAttribIPointer(y,I,L,z,Z):r.vertexAttribPointer(y,I,L,k,z,Z)}function x(y,I,L,k){_();let z=k.attributes,Z=L.getAttributes(),B=I.defaultAttributeValues;for(let J in Z){let W=Z[J];if(W.location>=0){let it=z[J];if(it===void 0&&(J==="instanceMatrix"&&y.instanceMatrix&&(it=y.instanceMatrix),J==="instanceColor"&&y.instanceColor&&(it=y.instanceColor)),it!==void 0){let D=it.normalized,mt=it.itemSize,At=t.get(it);if(At===void 0)continue;let Gt=At.buffer,j=At.type,ot=At.bytesPerElement,at=j===r.INT||j===r.UNSIGNED_INT||it.gpuType===Up;if(it.isInterleavedBufferAttribute){let rt=it.data,bt=rt.stride,Ct=it.offset;if(rt.isInstancedInterleavedBuffer){for(let kt=0;kt<W.locationSize;kt++)p(W.location+kt,rt.meshPerAttribute);y.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let kt=0;kt<W.locationSize;kt++)m(W.location+kt);r.bindBuffer(r.ARRAY_BUFFER,Gt);for(let kt=0;kt<W.locationSize;kt++)v(W.location+kt,mt/W.locationSize,j,D,bt*ot,(Ct+mt/W.locationSize*kt)*ot,at)}else{if(it.isInstancedBufferAttribute){for(let rt=0;rt<W.locationSize;rt++)p(W.location+rt,it.meshPerAttribute);y.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let rt=0;rt<W.locationSize;rt++)m(W.location+rt);r.bindBuffer(r.ARRAY_BUFFER,Gt);for(let rt=0;rt<W.locationSize;rt++)v(W.location+rt,mt/W.locationSize,j,D,mt*ot,mt/W.locationSize*rt*ot,at)}}else if(B!==void 0){let D=B[J];if(D!==void 0)switch(D.length){case 2:r.vertexAttrib2fv(W.location,D);break;case 3:r.vertexAttrib3fv(W.location,D);break;case 4:r.vertexAttrib4fv(W.location,D);break;default:r.vertexAttrib1fv(W.location,D)}}}}b()}function A(){P();for(let y in n){let I=n[y];for(let L in I){let k=I[L];for(let z in k)h(k[z].object),delete k[z];delete I[L]}delete n[y]}}function E(y){if(n[y.id]===void 0)return;let I=n[y.id];for(let L in I){let k=I[L];for(let z in k)h(k[z].object),delete k[z];delete I[L]}delete n[y.id]}function T(y){for(let I in n){let L=n[I];if(L[y.id]===void 0)continue;let k=L[y.id];for(let z in k)h(k[z].object),delete k[z];delete L[y.id]}}function P(){M(),o=!0,s!==i&&(s=i,c(s.object))}function M(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:P,resetDefaultState:M,dispose:A,releaseStatesOfGeometry:E,releaseStatesOfProgram:T,initAttributes:_,enableAttribute:m,disableUnusedAttributes:b}}function X1(r,t,e){let n;function i(c){n=c}function s(c,h){r.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(r.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,n,1)}function l(c,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*d[_];e.update(g,n,1)}}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Y1(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(T){return!(T!==Fi&&n.convert(T)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let P=T===_l&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==Tr&&n.convert(T)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Ki&&!P)}function l(T){if(T==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),b=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),v=r.getParameter(r.MAX_VARYING_VECTORS),x=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,E=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:v,maxFragmentUniforms:x,vertexTextures:A,maxSamples:E}}function q1(r){let t=this,e=null,n=0,i=!1,s=!1,o=new Mr,a=new ce,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=r.get(u);if(!i||g===null||g.length===0||s&&!m)s?h(null):c();else{let b=s?0:n,v=b*4,x=p.clippingState||null;l.value=x,x=h(g,d,v,f);for(let A=0;A!==v;++A)x[A]=e[A];p.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let p=f+_*4,b=d.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,x=f;v!==_;++v,x+=4)o.copy(u[v]).applyMatrix4(b,a),o.normal.toArray(m,x),m[x+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function $1(r){let t=new WeakMap;function e(o,a){return a===Sd?o.mapping=Qo:a===wd&&(o.mapping=jo),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Sd||a===wd)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new op(l.height);return c.fromEquirectangularTexture(r,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}var Eh=class extends Sh{constructor(t=-1,e=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Yo=4,i0=[.125,.215,.35,.446,.526,.582],Ws=20,nd=new Eh,r0=new qt,id=null,rd=0,sd=0,od=!1,Hs=(1+Math.sqrt(5))/2,zo=1/Hs,s0=[new O(-Hs,zo,0),new O(Hs,zo,0),new O(-zo,0,Hs),new O(zo,0,Hs),new O(0,Hs,-zo),new O(0,Hs,zo),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],Ah=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){id=this._renderer.getRenderTarget(),rd=this._renderer.getActiveCubeFace(),sd=this._renderer.getActiveMipmapLevel(),od=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,n,i,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=l0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=a0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(id,rd,sd),this._renderer.xr.enabled=od,t.scissorTest=!1,Qc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Qo||t.mapping===jo?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),id=this._renderer.getRenderTarget(),rd=this._renderer.getActiveCubeFace(),sd=this._renderer.getActiveMipmapLevel(),od=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ji,minFilter:Ji,generateMipmaps:!1,type:_l,format:Fi,colorSpace:sa,depthBuffer:!1},i=o0(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=o0(t,e,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Z1(s)),this._blurMaterial=J1(s,t,e)}return i}_compileMaterial(t){let e=new Be(this._lodPlanes[0],t);this._renderer.compile(e,nd)}_sceneToCubeUV(t,e,n,i){let a=new Fn(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(r0),h.toneMapping=os,h.autoClear=!1;let f=new Rr({name:"PMREM.Background",side:Bn,depthWrite:!1,depthTest:!1}),g=new Be(new Tn,f),_=!1,m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,_=!0):(f.color.copy(r0),_=!0);for(let p=0;p<6;p++){let b=p%3;b===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):b===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let v=this._cubeSize;Qc(i,b*v,p>2?v:0,v,v),h.setRenderTarget(i),_&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===Qo||t.mapping===jo;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=l0()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=a0());let s=i?this._cubemapMaterial:this._equirectMaterial,o=new Be(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;let l=this._cubeSize;Qc(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,nd)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=s0[(i-s-1)%s0.length];this._blur(t,s-1,s,o,a)}e.autoClear=n}_blur(t,e,n,i,s){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",s),this._halfBlur(o,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Be(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*Ws-1),_=s/g,m=isFinite(s)?1+Math.floor(h*_):Ws;m>Ws&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ws}`);let p=[],b=0;for(let T=0;T<Ws;++T){let P=T/_,M=Math.exp(-P*P/2);p.push(M),T===0?b+=M:T<m&&(b+=2*M)}for(let T=0;T<p.length;T++)p[T]=p[T]/b;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:v}=this;d.dTheta.value=g,d.mipInt.value=v-n;let x=this._sizeLods[i],A=3*x*(i>v-Yo?i-v+Yo:0),E=4*(this._cubeSize-x);Qc(e,A,E,3*x,2*x),l.setRenderTarget(e),l.render(u,nd)}};function Z1(r){let t=[],e=[],n=[],i=r,s=r-Yo+1+i0.length;for(let o=0;o<s;o++){let a=Math.pow(2,i);e.push(a);let l=1/a;o>r-Yo?l=i0[o-r+Yo-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,_=3,m=2,p=1,b=new Float32Array(_*g*f),v=new Float32Array(m*g*f),x=new Float32Array(p*g*f);for(let E=0;E<f;E++){let T=E%3*2/3-1,P=E>2?0:-1,M=[T,P,0,T+2/3,P,0,T+2/3,P+1,0,T,P,0,T+2/3,P+1,0,T,P+1,0];b.set(M,_*g*E),v.set(d,m*g*E);let y=[E,E,E,E,E,E];x.set(y,p*g*E)}let A=new kn;A.setAttribute("position",new ai(b,_)),A.setAttribute("uv",new ai(v,m)),A.setAttribute("faceIndex",new ai(x,p)),t.push(A),i>Yo&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function o0(r,t,e){let n=new Er(r,t,e);return n.texture.mapping=Vh,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Qc(r,t,e,n,i){r.viewport.set(t,e,n,i),r.scissor.set(t,e,n,i)}function J1(r,t,e){let n=new Float32Array(Ws),i=new O(0,1,0);return new Ei({name:"SphericalGaussianBlur",defines:{n:Ws,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Vp(),fragmentShader:`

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
		`,blending:ss,depthTest:!1,depthWrite:!1})}function a0(){return new Ei({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Vp(),fragmentShader:`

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
		`,blending:ss,depthTest:!1,depthWrite:!1})}function l0(){return new Ei({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Vp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ss,depthTest:!1,depthWrite:!1})}function Vp(){return`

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
	`}function K1(r){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Sd||l===wd,h=l===Qo||l===jo;if(c||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Ah(r)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&i(f)?(e===null&&(e=new Ah(r)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function i(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Q1(r){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&al("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function j1(r,t,e,n){let i={},s=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let _=d.morphAttributes[g];for(let m=0,p=_.length;m<p;m++)t.remove(_[m])}d.removeEventListener("dispose",o),delete i[d.id];let f=s.get(d);f&&(t.remove(f),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let g in d)t.update(d[g],r.ARRAY_BUFFER);let f=u.morphAttributes;for(let g in f){let _=f[g];for(let m=0,p=_.length;m<p;m++)t.update(_[m],r.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,g=u.attributes.position,_=0;if(f!==null){let b=f.array;_=f.version;for(let v=0,x=b.length;v<x;v+=3){let A=b[v+0],E=b[v+1],T=b[v+2];d.push(A,E,E,T,T,A)}}else if(g!==void 0){let b=g.array;_=g.version;for(let v=0,x=b.length/3-1;v<x;v+=3){let A=v+0,E=v+1,T=v+2;d.push(A,E,E,T,T,A)}}else return;let m=new(J0(d)?bh:Mh)(d,1);m.version=_;let p=s.get(u);p&&t.remove(p),s.set(u,m)}function h(u){let d=s.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function tw(r,t,e){let n;function i(d){n=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,f){r.drawElements(n,f,s,d*o),e.update(f,n,1)}function c(d,f,g){g!==0&&(r.drawElementsInstanced(n,f,s,d*o,g),e.update(f,n,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function u(d,f,g,_){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,s,d,0,_,0,g);let p=0;for(let b=0;b<g;b++)p+=f[b]*_[b];e.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function ew(r){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case r.TRIANGLES:e.triangles+=a*(s/3);break;case r.LINES:e.lines+=a*(s/2);break;case r.LINE_STRIP:e.lines+=a*(s-1);break;case r.LINE_LOOP:e.lines+=a*s;break;case r.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function nw(r,t,e){let n=new WeakMap,i=new Le;function s(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let M=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],v=0;f===!0&&(v=1),g===!0&&(v=2),_===!0&&(v=3);let x=a.attributes.position.count*v,A=1;x>t.maxTextureSize&&(A=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let E=new Float32Array(x*A*4*u),T=new xh(E,x,A,u);T.type=Ki,T.needsUpdate=!0;let P=v*4;for(let y=0;y<u;y++){let I=m[y],L=p[y],k=b[y],z=x*A*4*y;for(let Z=0;Z<I.count;Z++){let B=Z*P;f===!0&&(i.fromBufferAttribute(I,Z),E[z+B+0]=i.x,E[z+B+1]=i.y,E[z+B+2]=i.z,E[z+B+3]=0),g===!0&&(i.fromBufferAttribute(L,Z),E[z+B+4]=i.x,E[z+B+5]=i.y,E[z+B+6]=i.z,E[z+B+7]=0),_===!0&&(i.fromBufferAttribute(k,Z),E[z+B+8]=i.x,E[z+B+9]=i.y,E[z+B+10]=i.z,E[z+B+11]=k.itemSize===4?i.w:1)}}d={count:u,texture:T,size:new he(x,A)},n.set(a,d),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(r,"morphTargetBaseInfluence",g),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}return{update:s}}function iw(r,t,e,n){let i=new WeakMap;function s(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,r.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function o(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:o}}var Ch=class extends li{constructor(t,e,n,i,s,o,a,l,c,h=$o){if(h!==$o&&h!==ea)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===$o&&(n=qs),n===void 0&&h===ea&&(n=ta),super(null,i,s,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:xi,this.minFilter=l!==void 0?l:xi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},tx=new li,c0=new Ch(1,1),ex=new xh,nx=new rp,ix=new wh,h0=[],u0=[],f0=new Float32Array(16),d0=new Float32Array(9),p0=new Float32Array(4);function oa(r,t,e){let n=r[0];if(n<=0||n>0)return r;let i=t*e,s=h0[i];if(s===void 0&&(s=new Float32Array(i),h0[i]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,r[o].toArray(s,a)}return s}function pn(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function mn(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function Gh(r,t){let e=u0[t];e===void 0&&(e=new Int32Array(t),u0[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function rw(r,t){let e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function sw(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pn(e,t))return;r.uniform2fv(this.addr,t),mn(e,t)}}function ow(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(pn(e,t))return;r.uniform3fv(this.addr,t),mn(e,t)}}function aw(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pn(e,t))return;r.uniform4fv(this.addr,t),mn(e,t)}}function lw(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(pn(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),mn(e,t)}else{if(pn(e,n))return;p0.set(n),r.uniformMatrix2fv(this.addr,!1,p0),mn(e,n)}}function cw(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(pn(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),mn(e,t)}else{if(pn(e,n))return;d0.set(n),r.uniformMatrix3fv(this.addr,!1,d0),mn(e,n)}}function hw(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(pn(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),mn(e,t)}else{if(pn(e,n))return;f0.set(n),r.uniformMatrix4fv(this.addr,!1,f0),mn(e,n)}}function uw(r,t){let e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function fw(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pn(e,t))return;r.uniform2iv(this.addr,t),mn(e,t)}}function dw(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pn(e,t))return;r.uniform3iv(this.addr,t),mn(e,t)}}function pw(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pn(e,t))return;r.uniform4iv(this.addr,t),mn(e,t)}}function mw(r,t){let e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function gw(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pn(e,t))return;r.uniform2uiv(this.addr,t),mn(e,t)}}function _w(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pn(e,t))return;r.uniform3uiv(this.addr,t),mn(e,t)}}function xw(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pn(e,t))return;r.uniform4uiv(this.addr,t),mn(e,t)}}function yw(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(c0.compareFunction=Z0,s=c0):s=tx,e.setTexture2D(t||s,i)}function vw(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||nx,i)}function Mw(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||ix,i)}function bw(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||ex,i)}function Sw(r){switch(r){case 5126:return rw;case 35664:return sw;case 35665:return ow;case 35666:return aw;case 35674:return lw;case 35675:return cw;case 35676:return hw;case 5124:case 35670:return uw;case 35667:case 35671:return fw;case 35668:case 35672:return dw;case 35669:case 35673:return pw;case 5125:return mw;case 36294:return gw;case 36295:return _w;case 36296:return xw;case 35678:case 36198:case 36298:case 36306:case 35682:return yw;case 35679:case 36299:case 36307:return vw;case 35680:case 36300:case 36308:case 36293:return Mw;case 36289:case 36303:case 36311:case 36292:return bw}}function ww(r,t){r.uniform1fv(this.addr,t)}function Tw(r,t){let e=oa(t,this.size,2);r.uniform2fv(this.addr,e)}function Ew(r,t){let e=oa(t,this.size,3);r.uniform3fv(this.addr,e)}function Aw(r,t){let e=oa(t,this.size,4);r.uniform4fv(this.addr,e)}function Cw(r,t){let e=oa(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function Rw(r,t){let e=oa(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function Pw(r,t){let e=oa(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function Iw(r,t){r.uniform1iv(this.addr,t)}function Dw(r,t){r.uniform2iv(this.addr,t)}function Lw(r,t){r.uniform3iv(this.addr,t)}function Uw(r,t){r.uniform4iv(this.addr,t)}function Nw(r,t){r.uniform1uiv(this.addr,t)}function Ow(r,t){r.uniform2uiv(this.addr,t)}function Fw(r,t){r.uniform3uiv(this.addr,t)}function Bw(r,t){r.uniform4uiv(this.addr,t)}function kw(r,t,e){let n=this.cache,i=t.length,s=Gh(e,i);pn(n,s)||(r.uniform1iv(this.addr,s),mn(n,s));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||tx,s[o])}function zw(r,t,e){let n=this.cache,i=t.length,s=Gh(e,i);pn(n,s)||(r.uniform1iv(this.addr,s),mn(n,s));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||nx,s[o])}function Vw(r,t,e){let n=this.cache,i=t.length,s=Gh(e,i);pn(n,s)||(r.uniform1iv(this.addr,s),mn(n,s));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||ix,s[o])}function Hw(r,t,e){let n=this.cache,i=t.length,s=Gh(e,i);pn(n,s)||(r.uniform1iv(this.addr,s),mn(n,s));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||ex,s[o])}function Gw(r){switch(r){case 5126:return ww;case 35664:return Tw;case 35665:return Ew;case 35666:return Aw;case 35674:return Cw;case 35675:return Rw;case 35676:return Pw;case 5124:case 35670:return Iw;case 35667:case 35671:return Dw;case 35668:case 35672:return Lw;case 35669:case 35673:return Uw;case 5125:return Nw;case 36294:return Ow;case 36295:return Fw;case 36296:return Bw;case 35678:case 36198:case 36298:case 36306:case 35682:return kw;case 35679:case 36299:case 36307:return zw;case 35680:case 36300:case 36308:case 36293:return Vw;case 36289:case 36303:case 36311:case 36292:return Hw}}var ap=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Sw(e.type)}},lp=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Gw(e.type)}},cp=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let s=0,o=i.length;s!==o;++s){let a=i[s];a.setValue(t,e[a.id],n)}}},ad=/(\w+)(\])?(\[|\.)?/g;function m0(r,t){r.seq.push(t),r.map[t.id]=t}function Ww(r,t,e){let n=r.name,i=n.length;for(ad.lastIndex=0;;){let s=ad.exec(n),o=ad.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){m0(e,c===void 0?new ap(a,r,t):new lp(a,r,t));break}else{let u=e.map[a];u===void 0&&(u=new cp(a),m0(e,u)),e=u}}}var Jo=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=t.getActiveUniform(e,i),o=t.getUniformLocation(e,s.name);Ww(s,o,this)}}setValue(t,e,n,i){let s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,o=e.length;s!==o;++s){let a=e[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,s=t.length;i!==s;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function g0(r,t,e){let n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}var Xw=37297,Yw=0;function qw(r,t){let e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=i;o<s;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var _0=new ce;function $w(r){be._getMatrix(_0,be.workingColorSpace,r);let t=`mat3( ${_0.elements.map(e=>e.toFixed(4))} )`;switch(be.getTransfer(r)){case Hh:return[t,"LinearTransferOETF"];case Ie:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function x0(r,t,e){let n=r.getShaderParameter(t,r.COMPILE_STATUS),i=r.getShaderInfoLog(t).trim();if(n&&i==="")return"";let s=/ERROR: 0:(\d+)/.exec(i);if(s){let o=parseInt(s[1]);return e.toUpperCase()+`

`+i+`

`+qw(r.getShaderSource(t),o)}else return i}function Zw(r,t){let e=$w(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Jw(r,t){let e;switch(t){case MM:e="Linear";break;case bM:e="Reinhard";break;case SM:e="Cineon";break;case wM:e="ACESFilmic";break;case EM:e="AgX";break;case AM:e="Neutral";break;case TM:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var jc=new O;function Kw(){be.getLuminanceCoefficients(jc);let r=jc.x.toFixed(4),t=jc.y.toFixed(4),e=jc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Qw(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ll).join(`
`)}function jw(r){let t=[];for(let e in r){let n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function tT(r,t){let e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(t,i),o=s.name,a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:r.getAttribLocation(t,o),locationSize:a}}return e}function ll(r){return r!==""}function y0(r,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function v0(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var eT=/^[ \t]*#include +<([\w\d./]+)>/gm;function hp(r){return r.replace(eT,iT)}var nT=new Map;function iT(r,t){let e=fe[t];if(e===void 0){let n=nT.get(t);if(n!==void 0)e=fe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return hp(e)}var rT=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function M0(r){return r.replace(rT,sT)}function sT(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function b0(r){let t=`precision ${r.precision} float;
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
#define LOW_PRECISION`),t}function oT(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===O0?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===tM?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===vr&&(t="SHADOWMAP_TYPE_VSM"),t}function aT(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case Qo:case jo:t="ENVMAP_TYPE_CUBE";break;case Vh:t="ENVMAP_TYPE_CUBE_UV";break}return t}function lT(r){let t="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case jo:t="ENVMAP_MODE_REFRACTION";break}return t}function cT(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case F0:t="ENVMAP_BLENDING_MULTIPLY";break;case yM:t="ENVMAP_BLENDING_MIX";break;case vM:t="ENVMAP_BLENDING_ADD";break}return t}function hT(r){let t=r.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function uT(r,t,e,n){let i=r.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,l=oT(e),c=aT(e),h=lT(e),u=cT(e),d=hT(e),f=Qw(e),g=jw(s),_=i.createProgram(),m,p,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ll).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ll).join(`
`),p.length>0&&(p+=`
`)):(m=[b0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ll).join(`
`),p=[b0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==os?"#define TONE_MAPPING":"",e.toneMapping!==os?fe.tonemapping_pars_fragment:"",e.toneMapping!==os?Jw("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",fe.colorspace_pars_fragment,Zw("linearToOutputTexel",e.outputColorSpace),Kw(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ll).join(`
`)),o=hp(o),o=y0(o,e),o=v0(o,e),a=hp(a),a=y0(a,e),a=v0(a,e),o=M0(o),a=M0(a),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===O_?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===O_?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=b+m+o,x=b+p+a,A=g0(i,i.VERTEX_SHADER,v),E=g0(i,i.FRAGMENT_SHADER,x);i.attachShader(_,A),i.attachShader(_,E),e.index0AttributeName!==void 0?i.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function T(I){if(r.debug.checkShaderErrors){let L=i.getProgramInfoLog(_).trim(),k=i.getShaderInfoLog(A).trim(),z=i.getShaderInfoLog(E).trim(),Z=!0,B=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(Z=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,_,A,E);else{let J=x0(i,A,"vertex"),W=x0(i,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+L+`
`+J+`
`+W)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(k===""||z==="")&&(B=!1);B&&(I.diagnostics={runnable:Z,programLog:L,vertexShader:{log:k,prefix:m},fragmentShader:{log:z,prefix:p}})}i.deleteShader(A),i.deleteShader(E),P=new Jo(i,_),M=tT(i,_)}let P;this.getUniforms=function(){return P===void 0&&T(this),P};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=i.getProgramParameter(_,Xw)),y},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Yw++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=A,this.fragmentShader=E,this}var fT=0,up=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new fp(t),e.set(t,n)),n}},fp=class{constructor(t){this.id=fT++,this.code=t,this.usedTimes=0}};function dT(r,t,e,n,i,s,o){let a=new vh,l=new up,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures,f=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,y,I,L,k){let z=L.fog,Z=k.geometry,B=M.isMeshStandardMaterial?L.environment:null,J=(M.isMeshStandardMaterial?e:t).get(M.envMap||B),W=J&&J.mapping===Vh?J.image.height:null,it=g[M.type];M.precision!==null&&(f=i.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));let D=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,mt=D!==void 0?D.length:0,At=0;Z.morphAttributes.position!==void 0&&(At=1),Z.morphAttributes.normal!==void 0&&(At=2),Z.morphAttributes.color!==void 0&&(At=3);let Gt,j,ot,at;if(it){let It=$i[it];Gt=It.vertexShader,j=It.fragmentShader}else Gt=M.vertexShader,j=M.fragmentShader,l.update(M),ot=l.getVertexShaderID(M),at=l.getFragmentShaderID(M);let rt=r.getRenderTarget(),bt=r.state.buffers.depth.getReversed(),Ct=k.isInstancedMesh===!0,kt=k.isBatchedMesh===!0,H=!!M.map,q=!!M.matcap,K=!!J,R=!!M.aoMap,Lt=!!M.lightMap,Rt=!!M.bumpMap,G=!!M.normalMap,vt=!!M.displacementMap,Qt=!!M.emissiveMap,wt=!!M.metalnessMap,C=!!M.roughnessMap,S=M.anisotropy>0,N=M.clearcoat>0,nt=M.dispersion>0,$=M.iridescence>0,et=M.sheen>0,dt=M.transmission>0,pt=S&&!!M.anisotropyMap,_t=N&&!!M.clearcoatMap,$t=N&&!!M.clearcoatNormalMap,ct=N&&!!M.clearcoatRoughnessMap,gt=$&&!!M.iridescenceMap,Xt=$&&!!M.iridescenceThicknessMap,Ht=et&&!!M.sheenColorMap,Pt=et&&!!M.sheenRoughnessMap,se=!!M.specularMap,Zt=!!M.specularColorMap,ae=!!M.specularIntensityMap,U=dt&&!!M.transmissionMap,St=dt&&!!M.thicknessMap,tt=!!M.gradientMap,st=!!M.alphaMap,yt=M.alphaTest>0,xt=!!M.alphaHash,zt=!!M.extensions,me=os;M.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(me=r.toneMapping);let Fe={shaderID:it,shaderType:M.type,shaderName:M.name,vertexShader:Gt,fragmentShader:j,defines:M.defines,customVertexShaderID:ot,customFragmentShaderID:at,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:kt,batchingColor:kt&&k._colorsTexture!==null,instancing:Ct,instancingColor:Ct&&k.instanceColor!==null,instancingMorph:Ct&&k.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:rt===null?r.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:sa,alphaToCoverage:!!M.alphaToCoverage,map:H,matcap:q,envMap:K,envMapMode:K&&J.mapping,envMapCubeUVHeight:W,aoMap:R,lightMap:Lt,bumpMap:Rt,normalMap:G,displacementMap:d&&vt,emissiveMap:Qt,normalMapObjectSpace:G&&M.normalMapType===IM,normalMapTangentSpace:G&&M.normalMapType===$0,metalnessMap:wt,roughnessMap:C,anisotropy:S,anisotropyMap:pt,clearcoat:N,clearcoatMap:_t,clearcoatNormalMap:$t,clearcoatRoughnessMap:ct,dispersion:nt,iridescence:$,iridescenceMap:gt,iridescenceThicknessMap:Xt,sheen:et,sheenColorMap:Ht,sheenRoughnessMap:Pt,specularMap:se,specularColorMap:Zt,specularIntensityMap:ae,transmission:dt,transmissionMap:U,thicknessMap:St,gradientMap:tt,opaque:M.transparent===!1&&M.blending===qo&&M.alphaToCoverage===!1,alphaMap:st,alphaTest:yt,alphaHash:xt,combine:M.combine,mapUv:H&&_(M.map.channel),aoMapUv:R&&_(M.aoMap.channel),lightMapUv:Lt&&_(M.lightMap.channel),bumpMapUv:Rt&&_(M.bumpMap.channel),normalMapUv:G&&_(M.normalMap.channel),displacementMapUv:vt&&_(M.displacementMap.channel),emissiveMapUv:Qt&&_(M.emissiveMap.channel),metalnessMapUv:wt&&_(M.metalnessMap.channel),roughnessMapUv:C&&_(M.roughnessMap.channel),anisotropyMapUv:pt&&_(M.anisotropyMap.channel),clearcoatMapUv:_t&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:$t&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ct&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:gt&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:Xt&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ht&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:Pt&&_(M.sheenRoughnessMap.channel),specularMapUv:se&&_(M.specularMap.channel),specularColorMapUv:Zt&&_(M.specularColorMap.channel),specularIntensityMapUv:ae&&_(M.specularIntensityMap.channel),transmissionMapUv:U&&_(M.transmissionMap.channel),thicknessMapUv:St&&_(M.thicknessMap.channel),alphaMapUv:st&&_(M.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(G||S),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!Z.attributes.uv&&(H||st),fog:!!z,useFog:M.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:bt,skinning:k.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:mt,morphTextureStride:At,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:r.shadowMap.enabled&&I.length>0,shadowMapType:r.shadowMap.type,toneMapping:me,decodeVideoTexture:H&&M.map.isVideoTexture===!0&&be.getTransfer(M.map.colorSpace)===Ie,decodeVideoTextureEmissive:Qt&&M.emissiveMap.isVideoTexture===!0&&be.getTransfer(M.emissiveMap.colorSpace)===Ie,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===br,flipSided:M.side===Bn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:zt&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(zt&&M.extensions.multiDraw===!0||kt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Fe.vertexUv1s=c.has(1),Fe.vertexUv2s=c.has(2),Fe.vertexUv3s=c.has(3),c.clear(),Fe}function p(M){let y=[];if(M.shaderID?y.push(M.shaderID):(y.push(M.customVertexShaderID),y.push(M.customFragmentShaderID)),M.defines!==void 0)for(let I in M.defines)y.push(I),y.push(M.defines[I]);return M.isRawShaderMaterial===!1&&(b(y,M),v(y,M),y.push(r.outputColorSpace)),y.push(M.customProgramCacheKey),y.join()}function b(M,y){M.push(y.precision),M.push(y.outputColorSpace),M.push(y.envMapMode),M.push(y.envMapCubeUVHeight),M.push(y.mapUv),M.push(y.alphaMapUv),M.push(y.lightMapUv),M.push(y.aoMapUv),M.push(y.bumpMapUv),M.push(y.normalMapUv),M.push(y.displacementMapUv),M.push(y.emissiveMapUv),M.push(y.metalnessMapUv),M.push(y.roughnessMapUv),M.push(y.anisotropyMapUv),M.push(y.clearcoatMapUv),M.push(y.clearcoatNormalMapUv),M.push(y.clearcoatRoughnessMapUv),M.push(y.iridescenceMapUv),M.push(y.iridescenceThicknessMapUv),M.push(y.sheenColorMapUv),M.push(y.sheenRoughnessMapUv),M.push(y.specularMapUv),M.push(y.specularColorMapUv),M.push(y.specularIntensityMapUv),M.push(y.transmissionMapUv),M.push(y.thicknessMapUv),M.push(y.combine),M.push(y.fogExp2),M.push(y.sizeAttenuation),M.push(y.morphTargetsCount),M.push(y.morphAttributeCount),M.push(y.numDirLights),M.push(y.numPointLights),M.push(y.numSpotLights),M.push(y.numSpotLightMaps),M.push(y.numHemiLights),M.push(y.numRectAreaLights),M.push(y.numDirLightShadows),M.push(y.numPointLightShadows),M.push(y.numSpotLightShadows),M.push(y.numSpotLightShadowsWithMaps),M.push(y.numLightProbes),M.push(y.shadowMapType),M.push(y.toneMapping),M.push(y.numClippingPlanes),M.push(y.numClipIntersection),M.push(y.depthPacking)}function v(M,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),M.push(a.mask)}function x(M){let y=g[M.type],I;if(y){let L=$i[y];I=ib.clone(L.uniforms)}else I=M.uniforms;return I}function A(M,y){let I;for(let L=0,k=h.length;L<k;L++){let z=h[L];if(z.cacheKey===y){I=z,++I.usedTimes;break}}return I===void 0&&(I=new uT(r,y,M,s),h.push(I)),I}function E(M){if(--M.usedTimes===0){let y=h.indexOf(M);h[y]=h[h.length-1],h.pop(),M.destroy()}}function T(M){l.remove(M)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:A,releaseProgram:E,releaseShaderCache:T,programs:h,dispose:P}}function pT(){let r=new WeakMap;function t(o){return r.has(o)}function e(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,l){r.get(o)[a]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function mT(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function S0(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function w0(){let r=[],t=0,e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function o(u,d,f,g,_,m){let p=r[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},r[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),t++,p}function a(u,d,f,g,_,m){let p=o(u,d,f,g,_,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):e.push(p)}function l(u,d,f,g,_,m){let p=o(u,d,f,g,_,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||mT),n.length>1&&n.sort(d||S0),i.length>1&&i.sort(d||S0)}function h(){for(let u=t,d=r.length;u<d;u++){let f=r[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:a,unshift:l,finish:h,sort:c}}function gT(){let r=new WeakMap;function t(n,i){let s=r.get(n),o;return s===void 0?(o=new w0,r.set(n,[o])):i>=s.length?(o=new w0,s.push(o)):o=s[i],o}function e(){r=new WeakMap}return{get:t,dispose:e}}function _T(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new O,color:new qt};break;case"SpotLight":e={position:new O,direction:new O,color:new qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new qt,groundColor:new qt};break;case"RectAreaLight":e={color:new qt,position:new O,halfWidth:new O,halfHeight:new O};break}return r[t.id]=e,e}}}function xT(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}var yT=0;function vT(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function MT(r){let t=new _T,e=xT(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new O);let i=new O,s=new Ue,o=new Ue;function a(c){let h=0,u=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,b=0,v=0,x=0,A=0,E=0,T=0;c.sort(vT);for(let M=0,y=c.length;M<y;M++){let I=c[M],L=I.color,k=I.intensity,z=I.distance,Z=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=L.r*k,u+=L.g*k,d+=L.b*k;else if(I.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(I.sh.coefficients[B],k);T++}else if(I.isDirectionalLight){let B=t.get(I);if(B.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let J=I.shadow,W=e.get(I);W.shadowIntensity=J.intensity,W.shadowBias=J.bias,W.shadowNormalBias=J.normalBias,W.shadowRadius=J.radius,W.shadowMapSize=J.mapSize,n.directionalShadow[f]=W,n.directionalShadowMap[f]=Z,n.directionalShadowMatrix[f]=I.shadow.matrix,b++}n.directional[f]=B,f++}else if(I.isSpotLight){let B=t.get(I);B.position.setFromMatrixPosition(I.matrixWorld),B.color.copy(L).multiplyScalar(k),B.distance=z,B.coneCos=Math.cos(I.angle),B.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),B.decay=I.decay,n.spot[_]=B;let J=I.shadow;if(I.map&&(n.spotLightMap[A]=I.map,A++,J.updateMatrices(I),I.castShadow&&E++),n.spotLightMatrix[_]=J.matrix,I.castShadow){let W=e.get(I);W.shadowIntensity=J.intensity,W.shadowBias=J.bias,W.shadowNormalBias=J.normalBias,W.shadowRadius=J.radius,W.shadowMapSize=J.mapSize,n.spotShadow[_]=W,n.spotShadowMap[_]=Z,x++}_++}else if(I.isRectAreaLight){let B=t.get(I);B.color.copy(L).multiplyScalar(k),B.halfWidth.set(I.width*.5,0,0),B.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=B,m++}else if(I.isPointLight){let B=t.get(I);if(B.color.copy(I.color).multiplyScalar(I.intensity),B.distance=I.distance,B.decay=I.decay,I.castShadow){let J=I.shadow,W=e.get(I);W.shadowIntensity=J.intensity,W.shadowBias=J.bias,W.shadowNormalBias=J.normalBias,W.shadowRadius=J.radius,W.shadowMapSize=J.mapSize,W.shadowCameraNear=J.camera.near,W.shadowCameraFar=J.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=Z,n.pointShadowMatrix[g]=I.shadow.matrix,v++}n.point[g]=B,g++}else if(I.isHemisphereLight){let B=t.get(I);B.skyColor.copy(I.color).multiplyScalar(k),B.groundColor.copy(I.groundColor).multiplyScalar(k),n.hemi[p]=B,p++}}m>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Dt.LTC_FLOAT_1,n.rectAreaLTC2=Dt.LTC_FLOAT_2):(n.rectAreaLTC1=Dt.LTC_HALF_1,n.rectAreaLTC2=Dt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let P=n.hash;(P.directionalLength!==f||P.pointLength!==g||P.spotLength!==_||P.rectAreaLength!==m||P.hemiLength!==p||P.numDirectionalShadows!==b||P.numPointShadows!==v||P.numSpotShadows!==x||P.numSpotMaps!==A||P.numLightProbes!==T)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=x+A-E,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=T,P.directionalLength=f,P.pointLength=g,P.spotLength=_,P.rectAreaLength=m,P.hemiLength=p,P.numDirectionalShadows=b,P.numPointShadows=v,P.numSpotShadows=x,P.numSpotMaps=A,P.numLightProbes=T,n.version=yT++)}function l(c,h){let u=0,d=0,f=0,g=0,_=0,m=h.matrixWorldInverse;for(let p=0,b=c.length;p<b;p++){let v=c[p];if(v.isDirectionalLight){let x=n.directional[u];x.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),u++}else if(v.isSpotLight){let x=n.spot[f];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),f++}else if(v.isRectAreaLight){let x=n.rectArea[g];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),o.identity(),s.copy(v.matrixWorld),s.premultiply(m),o.extractRotation(s),x.halfWidth.set(v.width*.5,0,0),x.halfHeight.set(0,v.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let x=n.point[d];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),d++}else if(v.isHemisphereLight){let x=n.hemi[_];x.direction.setFromMatrixPosition(v.matrixWorld),x.direction.transformDirection(m),_++}}}return{setup:a,setupView:l,state:n}}function T0(r){let t=new MT(r),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function s(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function bT(r){let t=new WeakMap;function e(i,s=0){let o=t.get(i),a;return o===void 0?(a=new T0(r),t.set(i,[a])):s>=o.length?(a=new T0(r),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var dp=class extends Cr{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=RM,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},pp=class extends Cr{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},ST=`void main() {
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
}`;function TT(r,t,e){let n=new ul,i=new he,s=new he,o=new Le,a=new dp({depthPacking:PM}),l=new pp,c={},h=e.maxTextureSize,u={[ls]:Bn,[Bn]:ls,[br]:br},d=new Ei({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new he},radius:{value:4}},vertexShader:ST,fragmentShader:wT}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new kn;g.setAttribute("position",new ai(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Be(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=O0;let p=this.type;this.render=function(E,T,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let M=r.getRenderTarget(),y=r.getActiveCubeFace(),I=r.getActiveMipmapLevel(),L=r.state;L.setBlending(ss),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let k=p!==vr&&this.type===vr,z=p===vr&&this.type!==vr;for(let Z=0,B=E.length;Z<B;Z++){let J=E[Z],W=J.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;i.copy(W.mapSize);let it=W.getFrameExtents();if(i.multiply(it),s.copy(W.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/it.x),i.x=s.x*it.x,W.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/it.y),i.y=s.y*it.y,W.mapSize.y=s.y)),W.map===null||k===!0||z===!0){let mt=this.type!==vr?{minFilter:xi,magFilter:xi}:{};W.map!==null&&W.map.dispose(),W.map=new Er(i.x,i.y,mt),W.map.texture.name=J.name+".shadowMap",W.camera.updateProjectionMatrix()}r.setRenderTarget(W.map),r.clear();let D=W.getViewportCount();for(let mt=0;mt<D;mt++){let At=W.getViewport(mt);o.set(s.x*At.x,s.y*At.y,s.x*At.z,s.y*At.w),L.viewport(o),W.updateMatrices(J,mt),n=W.getFrustum(),x(T,P,W.camera,J,this.type)}W.isPointLightShadow!==!0&&this.type===vr&&b(W,P),W.needsUpdate=!1}p=this.type,m.needsUpdate=!1,r.setRenderTarget(M,y,I)};function b(E,T){let P=t.update(_);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Er(i.x,i.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,r.setRenderTarget(E.mapPass),r.clear(),r.renderBufferDirect(T,null,P,d,_,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,r.setRenderTarget(E.map),r.clear(),r.renderBufferDirect(T,null,P,f,_,null)}function v(E,T,P,M){let y=null,I=P.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(I!==void 0)y=I;else if(y=P.isPointLight===!0?l:a,r.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let L=y.uuid,k=T.uuid,z=c[L];z===void 0&&(z={},c[L]=z);let Z=z[k];Z===void 0&&(Z=y.clone(),z[k]=Z,T.addEventListener("dispose",A)),y=Z}if(y.visible=T.visible,y.wireframe=T.wireframe,M===vr?y.side=T.shadowSide!==null?T.shadowSide:T.side:y.side=T.shadowSide!==null?T.shadowSide:u[T.side],y.alphaMap=T.alphaMap,y.alphaTest=T.alphaTest,y.map=T.map,y.clipShadows=T.clipShadows,y.clippingPlanes=T.clippingPlanes,y.clipIntersection=T.clipIntersection,y.displacementMap=T.displacementMap,y.displacementScale=T.displacementScale,y.displacementBias=T.displacementBias,y.wireframeLinewidth=T.wireframeLinewidth,y.linewidth=T.linewidth,P.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let L=r.properties.get(y);L.light=P}return y}function x(E,T,P,M,y){if(E.visible===!1)return;if(E.layers.test(T.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&y===vr)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,E.matrixWorld);let k=t.update(E),z=E.material;if(Array.isArray(z)){let Z=k.groups;for(let B=0,J=Z.length;B<J;B++){let W=Z[B],it=z[W.materialIndex];if(it&&it.visible){let D=v(E,it,M,y);E.onBeforeShadow(r,E,T,P,k,D,W),r.renderBufferDirect(P,null,k,D,E,W),E.onAfterShadow(r,E,T,P,k,D,W)}}}else if(z.visible){let Z=v(E,z,M,y);E.onBeforeShadow(r,E,T,P,k,Z,null),r.renderBufferDirect(P,null,k,Z,E,null),E.onAfterShadow(r,E,T,P,k,Z,null)}}let L=E.children;for(let k=0,z=L.length;k<z;k++)x(L[k],T,P,M,y)}function A(E){E.target.removeEventListener("dispose",A);for(let P in c){let M=c[P],y=E.target.uuid;y in M&&(M[y].dispose(),delete M[y])}}}var ET={[gd]:_d,[xd]:Md,[yd]:bd,[Ko]:vd,[_d]:gd,[Md]:xd,[bd]:yd,[vd]:Ko};function AT(r,t){function e(){let U=!1,St=new Le,tt=null,st=new Le(0,0,0,0);return{setMask:function(yt){tt!==yt&&!U&&(r.colorMask(yt,yt,yt,yt),tt=yt)},setLocked:function(yt){U=yt},setClear:function(yt,xt,zt,me,Fe){Fe===!0&&(yt*=me,xt*=me,zt*=me),St.set(yt,xt,zt,me),st.equals(St)===!1&&(r.clearColor(yt,xt,zt,me),st.copy(St))},reset:function(){U=!1,tt=null,st.set(-1,0,0,0)}}}function n(){let U=!1,St=!1,tt=null,st=null,yt=null;return{setReversed:function(xt){if(St!==xt){let zt=t.get("EXT_clip_control");St?zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.ZERO_TO_ONE_EXT):zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.NEGATIVE_ONE_TO_ONE_EXT);let me=yt;yt=null,this.setClear(me)}St=xt},getReversed:function(){return St},setTest:function(xt){xt?rt(r.DEPTH_TEST):bt(r.DEPTH_TEST)},setMask:function(xt){tt!==xt&&!U&&(r.depthMask(xt),tt=xt)},setFunc:function(xt){if(St&&(xt=ET[xt]),st!==xt){switch(xt){case gd:r.depthFunc(r.NEVER);break;case _d:r.depthFunc(r.ALWAYS);break;case xd:r.depthFunc(r.LESS);break;case Ko:r.depthFunc(r.LEQUAL);break;case yd:r.depthFunc(r.EQUAL);break;case vd:r.depthFunc(r.GEQUAL);break;case Md:r.depthFunc(r.GREATER);break;case bd:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}st=xt}},setLocked:function(xt){U=xt},setClear:function(xt){yt!==xt&&(St&&(xt=1-xt),r.clearDepth(xt),yt=xt)},reset:function(){U=!1,tt=null,st=null,yt=null,St=!1}}}function i(){let U=!1,St=null,tt=null,st=null,yt=null,xt=null,zt=null,me=null,Fe=null;return{setTest:function(It){U||(It?rt(r.STENCIL_TEST):bt(r.STENCIL_TEST))},setMask:function(It){St!==It&&!U&&(r.stencilMask(It),St=It)},setFunc:function(It,Ot,ne){(tt!==It||st!==Ot||yt!==ne)&&(r.stencilFunc(It,Ot,ne),tt=It,st=Ot,yt=ne)},setOp:function(It,Ot,ne){(xt!==It||zt!==Ot||me!==ne)&&(r.stencilOp(It,Ot,ne),xt=It,zt=Ot,me=ne)},setLocked:function(It){U=It},setClear:function(It){Fe!==It&&(r.clearStencil(It),Fe=It)},reset:function(){U=!1,St=null,tt=null,st=null,yt=null,xt=null,zt=null,me=null,Fe=null}}}let s=new e,o=new n,a=new i,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,b=null,v=null,x=null,A=null,E=null,T=new qt(0,0,0),P=0,M=!1,y=null,I=null,L=null,k=null,z=null,Z=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,J=0,W=r.getParameter(r.VERSION);W.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(W)[1]),B=J>=1):W.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),B=J>=2);let it=null,D={},mt=r.getParameter(r.SCISSOR_BOX),At=r.getParameter(r.VIEWPORT),Gt=new Le().fromArray(mt),j=new Le().fromArray(At);function ot(U,St,tt,st){let yt=new Uint8Array(4),xt=r.createTexture();r.bindTexture(U,xt),r.texParameteri(U,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(U,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let zt=0;zt<tt;zt++)U===r.TEXTURE_3D||U===r.TEXTURE_2D_ARRAY?r.texImage3D(St,0,r.RGBA,1,1,st,0,r.RGBA,r.UNSIGNED_BYTE,yt):r.texImage2D(St+zt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,yt);return xt}let at={};at[r.TEXTURE_2D]=ot(r.TEXTURE_2D,r.TEXTURE_2D,1),at[r.TEXTURE_CUBE_MAP]=ot(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),at[r.TEXTURE_2D_ARRAY]=ot(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),at[r.TEXTURE_3D]=ot(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),rt(r.DEPTH_TEST),o.setFunc(Ko),Rt(!1),G(R_),rt(r.CULL_FACE),R(ss);function rt(U){h[U]!==!0&&(r.enable(U),h[U]=!0)}function bt(U){h[U]!==!1&&(r.disable(U),h[U]=!1)}function Ct(U,St){return u[U]!==St?(r.bindFramebuffer(U,St),u[U]=St,U===r.DRAW_FRAMEBUFFER&&(u[r.FRAMEBUFFER]=St),U===r.FRAMEBUFFER&&(u[r.DRAW_FRAMEBUFFER]=St),!0):!1}function kt(U,St){let tt=f,st=!1;if(U){tt=d.get(St),tt===void 0&&(tt=[],d.set(St,tt));let yt=U.textures;if(tt.length!==yt.length||tt[0]!==r.COLOR_ATTACHMENT0){for(let xt=0,zt=yt.length;xt<zt;xt++)tt[xt]=r.COLOR_ATTACHMENT0+xt;tt.length=yt.length,st=!0}}else tt[0]!==r.BACK&&(tt[0]=r.BACK,st=!0);st&&r.drawBuffers(tt)}function H(U){return g!==U?(r.useProgram(U),g=U,!0):!1}let q={[Gs]:r.FUNC_ADD,[nM]:r.FUNC_SUBTRACT,[iM]:r.FUNC_REVERSE_SUBTRACT};q[rM]=r.MIN,q[sM]=r.MAX;let K={[oM]:r.ZERO,[aM]:r.ONE,[lM]:r.SRC_COLOR,[pd]:r.SRC_ALPHA,[pM]:r.SRC_ALPHA_SATURATE,[fM]:r.DST_COLOR,[hM]:r.DST_ALPHA,[cM]:r.ONE_MINUS_SRC_COLOR,[md]:r.ONE_MINUS_SRC_ALPHA,[dM]:r.ONE_MINUS_DST_COLOR,[uM]:r.ONE_MINUS_DST_ALPHA,[mM]:r.CONSTANT_COLOR,[gM]:r.ONE_MINUS_CONSTANT_COLOR,[_M]:r.CONSTANT_ALPHA,[xM]:r.ONE_MINUS_CONSTANT_ALPHA};function R(U,St,tt,st,yt,xt,zt,me,Fe,It){if(U===ss){_===!0&&(bt(r.BLEND),_=!1);return}if(_===!1&&(rt(r.BLEND),_=!0),U!==eM){if(U!==m||It!==M){if((p!==Gs||x!==Gs)&&(r.blendEquation(r.FUNC_ADD),p=Gs,x=Gs),It)switch(U){case qo:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case dh:r.blendFunc(r.ONE,r.ONE);break;case P_:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case I_:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case qo:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case dh:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case P_:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case I_:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}b=null,v=null,A=null,E=null,T.set(0,0,0),P=0,m=U,M=It}return}yt=yt||St,xt=xt||tt,zt=zt||st,(St!==p||yt!==x)&&(r.blendEquationSeparate(q[St],q[yt]),p=St,x=yt),(tt!==b||st!==v||xt!==A||zt!==E)&&(r.blendFuncSeparate(K[tt],K[st],K[xt],K[zt]),b=tt,v=st,A=xt,E=zt),(me.equals(T)===!1||Fe!==P)&&(r.blendColor(me.r,me.g,me.b,Fe),T.copy(me),P=Fe),m=U,M=!1}function Lt(U,St){U.side===br?bt(r.CULL_FACE):rt(r.CULL_FACE);let tt=U.side===Bn;St&&(tt=!tt),Rt(tt),U.blending===qo&&U.transparent===!1?R(ss):R(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),s.setMask(U.colorWrite);let st=U.stencilWrite;a.setTest(st),st&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Qt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?rt(r.SAMPLE_ALPHA_TO_COVERAGE):bt(r.SAMPLE_ALPHA_TO_COVERAGE)}function Rt(U){y!==U&&(U?r.frontFace(r.CW):r.frontFace(r.CCW),y=U)}function G(U){U!==Qv?(rt(r.CULL_FACE),U!==I&&(U===R_?r.cullFace(r.BACK):U===jv?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):bt(r.CULL_FACE),I=U}function vt(U){U!==L&&(B&&r.lineWidth(U),L=U)}function Qt(U,St,tt){U?(rt(r.POLYGON_OFFSET_FILL),(k!==St||z!==tt)&&(r.polygonOffset(St,tt),k=St,z=tt)):bt(r.POLYGON_OFFSET_FILL)}function wt(U){U?rt(r.SCISSOR_TEST):bt(r.SCISSOR_TEST)}function C(U){U===void 0&&(U=r.TEXTURE0+Z-1),it!==U&&(r.activeTexture(U),it=U)}function S(U,St,tt){tt===void 0&&(it===null?tt=r.TEXTURE0+Z-1:tt=it);let st=D[tt];st===void 0&&(st={type:void 0,texture:void 0},D[tt]=st),(st.type!==U||st.texture!==St)&&(it!==tt&&(r.activeTexture(tt),it=tt),r.bindTexture(U,St||at[U]),st.type=U,st.texture=St)}function N(){let U=D[it];U!==void 0&&U.type!==void 0&&(r.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function nt(){try{r.compressedTexImage2D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function $(){try{r.compressedTexImage3D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function et(){try{r.texSubImage2D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function dt(){try{r.texSubImage3D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function pt(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function _t(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function $t(){try{r.texStorage2D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ct(){try{r.texStorage3D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function gt(){try{r.texImage2D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Xt(){try{r.texImage3D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ht(U){Gt.equals(U)===!1&&(r.scissor(U.x,U.y,U.z,U.w),Gt.copy(U))}function Pt(U){j.equals(U)===!1&&(r.viewport(U.x,U.y,U.z,U.w),j.copy(U))}function se(U,St){let tt=c.get(St);tt===void 0&&(tt=new WeakMap,c.set(St,tt));let st=tt.get(U);st===void 0&&(st=r.getUniformBlockIndex(St,U.name),tt.set(U,st))}function Zt(U,St){let st=c.get(St).get(U);l.get(St)!==st&&(r.uniformBlockBinding(St,st,U.__bindingPointIndex),l.set(St,st))}function ae(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},it=null,D={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,b=null,v=null,x=null,A=null,E=null,T=new qt(0,0,0),P=0,M=!1,y=null,I=null,L=null,k=null,z=null,Gt.set(0,0,r.canvas.width,r.canvas.height),j.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:rt,disable:bt,bindFramebuffer:Ct,drawBuffers:kt,useProgram:H,setBlending:R,setMaterial:Lt,setFlipSided:Rt,setCullFace:G,setLineWidth:vt,setPolygonOffset:Qt,setScissorTest:wt,activeTexture:C,bindTexture:S,unbindTexture:N,compressedTexImage2D:nt,compressedTexImage3D:$,texImage2D:gt,texImage3D:Xt,updateUBOMapping:se,uniformBlockBinding:Zt,texStorage2D:$t,texStorage3D:ct,texSubImage2D:et,texSubImage3D:dt,compressedTexSubImage2D:pt,compressedTexSubImage3D:_t,scissor:Ht,viewport:Pt,reset:ae}}function E0(r,t,e,n){let i=CT(n);switch(e){case H0:return r*t;case W0:return r*t;case X0:return r*t*2;case Fp:return r*t/i.components*i.byteLength;case Bp:return r*t/i.components*i.byteLength;case Y0:return r*t*2/i.components*i.byteLength;case kp:return r*t*2/i.components*i.byteLength;case G0:return r*t*3/i.components*i.byteLength;case Fi:return r*t*4/i.components*i.byteLength;case zp:return r*t*4/i.components*i.byteLength;case lh:case ch:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case hh:case uh:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Cd:case Pd:return Math.max(r,16)*Math.max(t,8)/4;case Ad:case Rd:return Math.max(r,8)*Math.max(t,8)/2;case Id:case Dd:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Ld:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Ud:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Nd:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case Od:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case Fd:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case Bd:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case kd:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case zd:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case Vd:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case Hd:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case Gd:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case Wd:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case Xd:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case Yd:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case qd:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case fh:case $d:case Zd:return Math.ceil(r/4)*Math.ceil(t/4)*16;case q0:case Jd:return Math.ceil(r/4)*Math.ceil(t/4)*8;case Kd:case Qd:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function CT(r){switch(r){case Tr:case k0:return{byteLength:1,components:1};case hl:case z0:case _l:return{byteLength:2,components:1};case Np:case Op:return{byteLength:2,components:4};case qs:case Up:case Ki:return{byteLength:4,components:1};case V0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}function RT(r,t,e,n,i,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new he,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,S){return f?new OffscreenCanvas(C,S):gh("canvas")}function _(C,S,N){let nt=1,$=wt(C);if(($.width>N||$.height>N)&&(nt=N/Math.max($.width,$.height)),nt<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let et=Math.floor(nt*$.width),dt=Math.floor(nt*$.height);u===void 0&&(u=g(et,dt));let pt=S?g(et,dt):u;return pt.width=et,pt.height=dt,pt.getContext("2d").drawImage(C,0,0,et,dt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+et+"x"+dt+")."),pt}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),C;return C}function m(C){return C.generateMipmaps}function p(C){r.generateMipmap(C)}function b(C){return C.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?r.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function v(C,S,N,nt,$=!1){if(C!==null){if(r[C]!==void 0)return r[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let et=S;if(S===r.RED&&(N===r.FLOAT&&(et=r.R32F),N===r.HALF_FLOAT&&(et=r.R16F),N===r.UNSIGNED_BYTE&&(et=r.R8)),S===r.RED_INTEGER&&(N===r.UNSIGNED_BYTE&&(et=r.R8UI),N===r.UNSIGNED_SHORT&&(et=r.R16UI),N===r.UNSIGNED_INT&&(et=r.R32UI),N===r.BYTE&&(et=r.R8I),N===r.SHORT&&(et=r.R16I),N===r.INT&&(et=r.R32I)),S===r.RG&&(N===r.FLOAT&&(et=r.RG32F),N===r.HALF_FLOAT&&(et=r.RG16F),N===r.UNSIGNED_BYTE&&(et=r.RG8)),S===r.RG_INTEGER&&(N===r.UNSIGNED_BYTE&&(et=r.RG8UI),N===r.UNSIGNED_SHORT&&(et=r.RG16UI),N===r.UNSIGNED_INT&&(et=r.RG32UI),N===r.BYTE&&(et=r.RG8I),N===r.SHORT&&(et=r.RG16I),N===r.INT&&(et=r.RG32I)),S===r.RGB_INTEGER&&(N===r.UNSIGNED_BYTE&&(et=r.RGB8UI),N===r.UNSIGNED_SHORT&&(et=r.RGB16UI),N===r.UNSIGNED_INT&&(et=r.RGB32UI),N===r.BYTE&&(et=r.RGB8I),N===r.SHORT&&(et=r.RGB16I),N===r.INT&&(et=r.RGB32I)),S===r.RGBA_INTEGER&&(N===r.UNSIGNED_BYTE&&(et=r.RGBA8UI),N===r.UNSIGNED_SHORT&&(et=r.RGBA16UI),N===r.UNSIGNED_INT&&(et=r.RGBA32UI),N===r.BYTE&&(et=r.RGBA8I),N===r.SHORT&&(et=r.RGBA16I),N===r.INT&&(et=r.RGBA32I)),S===r.RGB&&N===r.UNSIGNED_INT_5_9_9_9_REV&&(et=r.RGB9_E5),S===r.RGBA){let dt=$?Hh:be.getTransfer(nt);N===r.FLOAT&&(et=r.RGBA32F),N===r.HALF_FLOAT&&(et=r.RGBA16F),N===r.UNSIGNED_BYTE&&(et=dt===Ie?r.SRGB8_ALPHA8:r.RGBA8),N===r.UNSIGNED_SHORT_4_4_4_4&&(et=r.RGBA4),N===r.UNSIGNED_SHORT_5_5_5_1&&(et=r.RGB5_A1)}return(et===r.R16F||et===r.R32F||et===r.RG16F||et===r.RG32F||et===r.RGBA16F||et===r.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function x(C,S){let N;return C?S===null||S===qs||S===ta?N=r.DEPTH24_STENCIL8:S===Ki?N=r.DEPTH32F_STENCIL8:S===hl&&(N=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===qs||S===ta?N=r.DEPTH_COMPONENT24:S===Ki?N=r.DEPTH_COMPONENT32F:S===hl&&(N=r.DEPTH_COMPONENT16),N}function A(C,S){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==xi&&C.minFilter!==Ji?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function E(C){let S=C.target;S.removeEventListener("dispose",E),P(S),S.isVideoTexture&&h.delete(S)}function T(C){let S=C.target;S.removeEventListener("dispose",T),y(S)}function P(C){let S=n.get(C);if(S.__webglInit===void 0)return;let N=C.source,nt=d.get(N);if(nt){let $=nt[S.__cacheKey];$.usedTimes--,$.usedTimes===0&&M(C),Object.keys(nt).length===0&&d.delete(N)}n.remove(C)}function M(C){let S=n.get(C);r.deleteTexture(S.__webglTexture);let N=C.source,nt=d.get(N);delete nt[S.__cacheKey],o.memory.textures--}function y(C){let S=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(S.__webglFramebuffer[nt]))for(let $=0;$<S.__webglFramebuffer[nt].length;$++)r.deleteFramebuffer(S.__webglFramebuffer[nt][$]);else r.deleteFramebuffer(S.__webglFramebuffer[nt]);S.__webglDepthbuffer&&r.deleteRenderbuffer(S.__webglDepthbuffer[nt])}else{if(Array.isArray(S.__webglFramebuffer))for(let nt=0;nt<S.__webglFramebuffer.length;nt++)r.deleteFramebuffer(S.__webglFramebuffer[nt]);else r.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&r.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&r.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let nt=0;nt<S.__webglColorRenderbuffer.length;nt++)S.__webglColorRenderbuffer[nt]&&r.deleteRenderbuffer(S.__webglColorRenderbuffer[nt]);S.__webglDepthRenderbuffer&&r.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let N=C.textures;for(let nt=0,$=N.length;nt<$;nt++){let et=n.get(N[nt]);et.__webglTexture&&(r.deleteTexture(et.__webglTexture),o.memory.textures--),n.remove(N[nt])}n.remove(C)}let I=0;function L(){I=0}function k(){let C=I;return C>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+i.maxTextures),I+=1,C}function z(C){let S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function Z(C,S){let N=n.get(C);if(C.isVideoTexture&&vt(C),C.isRenderTargetTexture===!1&&C.version>0&&N.__version!==C.version){let nt=C.image;if(nt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(N,C,S);return}}e.bindTexture(r.TEXTURE_2D,N.__webglTexture,r.TEXTURE0+S)}function B(C,S){let N=n.get(C);if(C.version>0&&N.__version!==C.version){j(N,C,S);return}e.bindTexture(r.TEXTURE_2D_ARRAY,N.__webglTexture,r.TEXTURE0+S)}function J(C,S){let N=n.get(C);if(C.version>0&&N.__version!==C.version){j(N,C,S);return}e.bindTexture(r.TEXTURE_3D,N.__webglTexture,r.TEXTURE0+S)}function W(C,S){let N=n.get(C);if(C.version>0&&N.__version!==C.version){ot(N,C,S);return}e.bindTexture(r.TEXTURE_CUBE_MAP,N.__webglTexture,r.TEXTURE0+S)}let it={[Td]:r.REPEAT,[Xs]:r.CLAMP_TO_EDGE,[Ed]:r.MIRRORED_REPEAT},D={[xi]:r.NEAREST,[CM]:r.NEAREST_MIPMAP_NEAREST,[Lc]:r.NEAREST_MIPMAP_LINEAR,[Ji]:r.LINEAR,[Df]:r.LINEAR_MIPMAP_NEAREST,[Ys]:r.LINEAR_MIPMAP_LINEAR},mt={[DM]:r.NEVER,[BM]:r.ALWAYS,[LM]:r.LESS,[Z0]:r.LEQUAL,[UM]:r.EQUAL,[FM]:r.GEQUAL,[NM]:r.GREATER,[OM]:r.NOTEQUAL};function At(C,S){if(S.type===Ki&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Ji||S.magFilter===Df||S.magFilter===Lc||S.magFilter===Ys||S.minFilter===Ji||S.minFilter===Df||S.minFilter===Lc||S.minFilter===Ys)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(C,r.TEXTURE_WRAP_S,it[S.wrapS]),r.texParameteri(C,r.TEXTURE_WRAP_T,it[S.wrapT]),(C===r.TEXTURE_3D||C===r.TEXTURE_2D_ARRAY)&&r.texParameteri(C,r.TEXTURE_WRAP_R,it[S.wrapR]),r.texParameteri(C,r.TEXTURE_MAG_FILTER,D[S.magFilter]),r.texParameteri(C,r.TEXTURE_MIN_FILTER,D[S.minFilter]),S.compareFunction&&(r.texParameteri(C,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(C,r.TEXTURE_COMPARE_FUNC,mt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===xi||S.minFilter!==Lc&&S.minFilter!==Ys||S.type===Ki&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let N=t.get("EXT_texture_filter_anisotropic");r.texParameterf(C,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Gt(C,S){let N=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",E));let nt=S.source,$=d.get(nt);$===void 0&&($={},d.set(nt,$));let et=z(S);if(et!==C.__cacheKey){$[et]===void 0&&($[et]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,N=!0),$[et].usedTimes++;let dt=$[C.__cacheKey];dt!==void 0&&($[C.__cacheKey].usedTimes--,dt.usedTimes===0&&M(S)),C.__cacheKey=et,C.__webglTexture=$[et].texture}return N}function j(C,S,N){let nt=r.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(nt=r.TEXTURE_2D_ARRAY),S.isData3DTexture&&(nt=r.TEXTURE_3D);let $=Gt(C,S),et=S.source;e.bindTexture(nt,C.__webglTexture,r.TEXTURE0+N);let dt=n.get(et);if(et.version!==dt.__version||$===!0){e.activeTexture(r.TEXTURE0+N);let pt=be.getPrimaries(be.workingColorSpace),_t=S.colorSpace===is?null:be.getPrimaries(S.colorSpace),$t=S.colorSpace===is||pt===_t?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,S.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,S.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,$t);let ct=_(S.image,!1,i.maxTextureSize);ct=Qt(S,ct);let gt=s.convert(S.format,S.colorSpace),Xt=s.convert(S.type),Ht=v(S.internalFormat,gt,Xt,S.colorSpace,S.isVideoTexture);At(nt,S);let Pt,se=S.mipmaps,Zt=S.isVideoTexture!==!0,ae=dt.__version===void 0||$===!0,U=et.dataReady,St=A(S,ct);if(S.isDepthTexture)Ht=x(S.format===ea,S.type),ae&&(Zt?e.texStorage2D(r.TEXTURE_2D,1,Ht,ct.width,ct.height):e.texImage2D(r.TEXTURE_2D,0,Ht,ct.width,ct.height,0,gt,Xt,null));else if(S.isDataTexture)if(se.length>0){Zt&&ae&&e.texStorage2D(r.TEXTURE_2D,St,Ht,se[0].width,se[0].height);for(let tt=0,st=se.length;tt<st;tt++)Pt=se[tt],Zt?U&&e.texSubImage2D(r.TEXTURE_2D,tt,0,0,Pt.width,Pt.height,gt,Xt,Pt.data):e.texImage2D(r.TEXTURE_2D,tt,Ht,Pt.width,Pt.height,0,gt,Xt,Pt.data);S.generateMipmaps=!1}else Zt?(ae&&e.texStorage2D(r.TEXTURE_2D,St,Ht,ct.width,ct.height),U&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,ct.width,ct.height,gt,Xt,ct.data)):e.texImage2D(r.TEXTURE_2D,0,Ht,ct.width,ct.height,0,gt,Xt,ct.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Zt&&ae&&e.texStorage3D(r.TEXTURE_2D_ARRAY,St,Ht,se[0].width,se[0].height,ct.depth);for(let tt=0,st=se.length;tt<st;tt++)if(Pt=se[tt],S.format!==Fi)if(gt!==null)if(Zt){if(U)if(S.layerUpdates.size>0){let yt=E0(Pt.width,Pt.height,S.format,S.type);for(let xt of S.layerUpdates){let zt=Pt.data.subarray(xt*yt/Pt.data.BYTES_PER_ELEMENT,(xt+1)*yt/Pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,tt,0,0,xt,Pt.width,Pt.height,1,gt,zt)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,tt,0,0,0,Pt.width,Pt.height,ct.depth,gt,Pt.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,tt,Ht,Pt.width,Pt.height,ct.depth,0,Pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Zt?U&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,tt,0,0,0,Pt.width,Pt.height,ct.depth,gt,Xt,Pt.data):e.texImage3D(r.TEXTURE_2D_ARRAY,tt,Ht,Pt.width,Pt.height,ct.depth,0,gt,Xt,Pt.data)}else{Zt&&ae&&e.texStorage2D(r.TEXTURE_2D,St,Ht,se[0].width,se[0].height);for(let tt=0,st=se.length;tt<st;tt++)Pt=se[tt],S.format!==Fi?gt!==null?Zt?U&&e.compressedTexSubImage2D(r.TEXTURE_2D,tt,0,0,Pt.width,Pt.height,gt,Pt.data):e.compressedTexImage2D(r.TEXTURE_2D,tt,Ht,Pt.width,Pt.height,0,Pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Zt?U&&e.texSubImage2D(r.TEXTURE_2D,tt,0,0,Pt.width,Pt.height,gt,Xt,Pt.data):e.texImage2D(r.TEXTURE_2D,tt,Ht,Pt.width,Pt.height,0,gt,Xt,Pt.data)}else if(S.isDataArrayTexture)if(Zt){if(ae&&e.texStorage3D(r.TEXTURE_2D_ARRAY,St,Ht,ct.width,ct.height,ct.depth),U)if(S.layerUpdates.size>0){let tt=E0(ct.width,ct.height,S.format,S.type);for(let st of S.layerUpdates){let yt=ct.data.subarray(st*tt/ct.data.BYTES_PER_ELEMENT,(st+1)*tt/ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,st,ct.width,ct.height,1,gt,Xt,yt)}S.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,ct.width,ct.height,ct.depth,gt,Xt,ct.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,Ht,ct.width,ct.height,ct.depth,0,gt,Xt,ct.data);else if(S.isData3DTexture)Zt?(ae&&e.texStorage3D(r.TEXTURE_3D,St,Ht,ct.width,ct.height,ct.depth),U&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,ct.width,ct.height,ct.depth,gt,Xt,ct.data)):e.texImage3D(r.TEXTURE_3D,0,Ht,ct.width,ct.height,ct.depth,0,gt,Xt,ct.data);else if(S.isFramebufferTexture){if(ae)if(Zt)e.texStorage2D(r.TEXTURE_2D,St,Ht,ct.width,ct.height);else{let tt=ct.width,st=ct.height;for(let yt=0;yt<St;yt++)e.texImage2D(r.TEXTURE_2D,yt,Ht,tt,st,0,gt,Xt,null),tt>>=1,st>>=1}}else if(se.length>0){if(Zt&&ae){let tt=wt(se[0]);e.texStorage2D(r.TEXTURE_2D,St,Ht,tt.width,tt.height)}for(let tt=0,st=se.length;tt<st;tt++)Pt=se[tt],Zt?U&&e.texSubImage2D(r.TEXTURE_2D,tt,0,0,gt,Xt,Pt):e.texImage2D(r.TEXTURE_2D,tt,Ht,gt,Xt,Pt);S.generateMipmaps=!1}else if(Zt){if(ae){let tt=wt(ct);e.texStorage2D(r.TEXTURE_2D,St,Ht,tt.width,tt.height)}U&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,gt,Xt,ct)}else e.texImage2D(r.TEXTURE_2D,0,Ht,gt,Xt,ct);m(S)&&p(nt),dt.__version=et.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function ot(C,S,N){if(S.image.length!==6)return;let nt=Gt(C,S),$=S.source;e.bindTexture(r.TEXTURE_CUBE_MAP,C.__webglTexture,r.TEXTURE0+N);let et=n.get($);if($.version!==et.__version||nt===!0){e.activeTexture(r.TEXTURE0+N);let dt=be.getPrimaries(be.workingColorSpace),pt=S.colorSpace===is?null:be.getPrimaries(S.colorSpace),_t=S.colorSpace===is||dt===pt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,S.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,S.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,_t);let $t=S.isCompressedTexture||S.image[0].isCompressedTexture,ct=S.image[0]&&S.image[0].isDataTexture,gt=[];for(let st=0;st<6;st++)!$t&&!ct?gt[st]=_(S.image[st],!0,i.maxCubemapSize):gt[st]=ct?S.image[st].image:S.image[st],gt[st]=Qt(S,gt[st]);let Xt=gt[0],Ht=s.convert(S.format,S.colorSpace),Pt=s.convert(S.type),se=v(S.internalFormat,Ht,Pt,S.colorSpace),Zt=S.isVideoTexture!==!0,ae=et.__version===void 0||nt===!0,U=$.dataReady,St=A(S,Xt);At(r.TEXTURE_CUBE_MAP,S);let tt;if($t){Zt&&ae&&e.texStorage2D(r.TEXTURE_CUBE_MAP,St,se,Xt.width,Xt.height);for(let st=0;st<6;st++){tt=gt[st].mipmaps;for(let yt=0;yt<tt.length;yt++){let xt=tt[yt];S.format!==Fi?Ht!==null?Zt?U&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+st,yt,0,0,xt.width,xt.height,Ht,xt.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+st,yt,se,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Zt?U&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+st,yt,0,0,xt.width,xt.height,Ht,Pt,xt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+st,yt,se,xt.width,xt.height,0,Ht,Pt,xt.data)}}}else{if(tt=S.mipmaps,Zt&&ae){tt.length>0&&St++;let st=wt(gt[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,St,se,st.width,st.height)}for(let st=0;st<6;st++)if(ct){Zt?U&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,gt[st].width,gt[st].height,Ht,Pt,gt[st].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,se,gt[st].width,gt[st].height,0,Ht,Pt,gt[st].data);for(let yt=0;yt<tt.length;yt++){let zt=tt[yt].image[st].image;Zt?U&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+st,yt+1,0,0,zt.width,zt.height,Ht,Pt,zt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+st,yt+1,se,zt.width,zt.height,0,Ht,Pt,zt.data)}}else{Zt?U&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,Ht,Pt,gt[st]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,se,Ht,Pt,gt[st]);for(let yt=0;yt<tt.length;yt++){let xt=tt[yt];Zt?U&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+st,yt+1,0,0,Ht,Pt,xt.image[st]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+st,yt+1,se,Ht,Pt,xt.image[st])}}}m(S)&&p(r.TEXTURE_CUBE_MAP),et.__version=$.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function at(C,S,N,nt,$,et){let dt=s.convert(N.format,N.colorSpace),pt=s.convert(N.type),_t=v(N.internalFormat,dt,pt,N.colorSpace),$t=n.get(S),ct=n.get(N);if(ct.__renderTarget=S,!$t.__hasExternalTextures){let gt=Math.max(1,S.width>>et),Xt=Math.max(1,S.height>>et);$===r.TEXTURE_3D||$===r.TEXTURE_2D_ARRAY?e.texImage3D($,et,_t,gt,Xt,S.depth,0,dt,pt,null):e.texImage2D($,et,_t,gt,Xt,0,dt,pt,null)}e.bindFramebuffer(r.FRAMEBUFFER,C),G(S)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,nt,$,ct.__webglTexture,0,Rt(S)):($===r.TEXTURE_2D||$>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,nt,$,ct.__webglTexture,et),e.bindFramebuffer(r.FRAMEBUFFER,null)}function rt(C,S,N){if(r.bindRenderbuffer(r.RENDERBUFFER,C),S.depthBuffer){let nt=S.depthTexture,$=nt&&nt.isDepthTexture?nt.type:null,et=x(S.stencilBuffer,$),dt=S.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,pt=Rt(S);G(S)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,pt,et,S.width,S.height):N?r.renderbufferStorageMultisample(r.RENDERBUFFER,pt,et,S.width,S.height):r.renderbufferStorage(r.RENDERBUFFER,et,S.width,S.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,dt,r.RENDERBUFFER,C)}else{let nt=S.textures;for(let $=0;$<nt.length;$++){let et=nt[$],dt=s.convert(et.format,et.colorSpace),pt=s.convert(et.type),_t=v(et.internalFormat,dt,pt,et.colorSpace),$t=Rt(S);N&&G(S)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,$t,_t,S.width,S.height):G(S)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,$t,_t,S.width,S.height):r.renderbufferStorage(r.RENDERBUFFER,_t,S.width,S.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function bt(C,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let nt=n.get(S.depthTexture);nt.__renderTarget=S,(!nt.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),Z(S.depthTexture,0);let $=nt.__webglTexture,et=Rt(S);if(S.depthTexture.format===$o)G(S)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,$,0,et):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,$,0);else if(S.depthTexture.format===ea)G(S)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,$,0,et):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,$,0);else throw new Error("Unknown depthTexture format")}function Ct(C){let S=n.get(C),N=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){let nt=C.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),nt){let $=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,nt.removeEventListener("dispose",$)};nt.addEventListener("dispose",$),S.__depthDisposeCallback=$}S.__boundDepthTexture=nt}if(C.depthTexture&&!S.__autoAllocateDepthBuffer){if(N)throw new Error("target.depthTexture not supported in Cube render targets");bt(S.__webglFramebuffer,C)}else if(N){S.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(r.FRAMEBUFFER,S.__webglFramebuffer[nt]),S.__webglDepthbuffer[nt]===void 0)S.__webglDepthbuffer[nt]=r.createRenderbuffer(),rt(S.__webglDepthbuffer[nt],C,!1);else{let $=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,et=S.__webglDepthbuffer[nt];r.bindRenderbuffer(r.RENDERBUFFER,et),r.framebufferRenderbuffer(r.FRAMEBUFFER,$,r.RENDERBUFFER,et)}}else if(e.bindFramebuffer(r.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=r.createRenderbuffer(),rt(S.__webglDepthbuffer,C,!1);else{let nt=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,$=S.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,$),r.framebufferRenderbuffer(r.FRAMEBUFFER,nt,r.RENDERBUFFER,$)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function kt(C,S,N){let nt=n.get(C);S!==void 0&&at(nt.__webglFramebuffer,C,C.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),N!==void 0&&Ct(C)}function H(C){let S=C.texture,N=n.get(C),nt=n.get(S);C.addEventListener("dispose",T);let $=C.textures,et=C.isWebGLCubeRenderTarget===!0,dt=$.length>1;if(dt||(nt.__webglTexture===void 0&&(nt.__webglTexture=r.createTexture()),nt.__version=S.version,o.memory.textures++),et){N.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(S.mipmaps&&S.mipmaps.length>0){N.__webglFramebuffer[pt]=[];for(let _t=0;_t<S.mipmaps.length;_t++)N.__webglFramebuffer[pt][_t]=r.createFramebuffer()}else N.__webglFramebuffer[pt]=r.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){N.__webglFramebuffer=[];for(let pt=0;pt<S.mipmaps.length;pt++)N.__webglFramebuffer[pt]=r.createFramebuffer()}else N.__webglFramebuffer=r.createFramebuffer();if(dt)for(let pt=0,_t=$.length;pt<_t;pt++){let $t=n.get($[pt]);$t.__webglTexture===void 0&&($t.__webglTexture=r.createTexture(),o.memory.textures++)}if(C.samples>0&&G(C)===!1){N.__webglMultisampledFramebuffer=r.createFramebuffer(),N.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let pt=0;pt<$.length;pt++){let _t=$[pt];N.__webglColorRenderbuffer[pt]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,N.__webglColorRenderbuffer[pt]);let $t=s.convert(_t.format,_t.colorSpace),ct=s.convert(_t.type),gt=v(_t.internalFormat,$t,ct,_t.colorSpace,C.isXRRenderTarget===!0),Xt=Rt(C);r.renderbufferStorageMultisample(r.RENDERBUFFER,Xt,gt,C.width,C.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+pt,r.RENDERBUFFER,N.__webglColorRenderbuffer[pt])}r.bindRenderbuffer(r.RENDERBUFFER,null),C.depthBuffer&&(N.__webglDepthRenderbuffer=r.createRenderbuffer(),rt(N.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(et){e.bindTexture(r.TEXTURE_CUBE_MAP,nt.__webglTexture),At(r.TEXTURE_CUBE_MAP,S);for(let pt=0;pt<6;pt++)if(S.mipmaps&&S.mipmaps.length>0)for(let _t=0;_t<S.mipmaps.length;_t++)at(N.__webglFramebuffer[pt][_t],C,S,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+pt,_t);else at(N.__webglFramebuffer[pt],C,S,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);m(S)&&p(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(dt){for(let pt=0,_t=$.length;pt<_t;pt++){let $t=$[pt],ct=n.get($t);e.bindTexture(r.TEXTURE_2D,ct.__webglTexture),At(r.TEXTURE_2D,$t),at(N.__webglFramebuffer,C,$t,r.COLOR_ATTACHMENT0+pt,r.TEXTURE_2D,0),m($t)&&p(r.TEXTURE_2D)}e.unbindTexture()}else{let pt=r.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(pt=C.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(pt,nt.__webglTexture),At(pt,S),S.mipmaps&&S.mipmaps.length>0)for(let _t=0;_t<S.mipmaps.length;_t++)at(N.__webglFramebuffer[_t],C,S,r.COLOR_ATTACHMENT0,pt,_t);else at(N.__webglFramebuffer,C,S,r.COLOR_ATTACHMENT0,pt,0);m(S)&&p(pt),e.unbindTexture()}C.depthBuffer&&Ct(C)}function q(C){let S=C.textures;for(let N=0,nt=S.length;N<nt;N++){let $=S[N];if(m($)){let et=b(C),dt=n.get($).__webglTexture;e.bindTexture(et,dt),p(et),e.unbindTexture()}}}let K=[],R=[];function Lt(C){if(C.samples>0){if(G(C)===!1){let S=C.textures,N=C.width,nt=C.height,$=r.COLOR_BUFFER_BIT,et=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,dt=n.get(C),pt=S.length>1;if(pt)for(let _t=0;_t<S.length;_t++)e.bindFramebuffer(r.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+_t,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,dt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+_t,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,dt.__webglMultisampledFramebuffer),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,dt.__webglFramebuffer);for(let _t=0;_t<S.length;_t++){if(C.resolveDepthBuffer&&(C.depthBuffer&&($|=r.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&($|=r.STENCIL_BUFFER_BIT)),pt){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,dt.__webglColorRenderbuffer[_t]);let $t=n.get(S[_t]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,$t,0)}r.blitFramebuffer(0,0,N,nt,0,0,N,nt,$,r.NEAREST),l===!0&&(K.length=0,R.length=0,K.push(r.COLOR_ATTACHMENT0+_t),C.depthBuffer&&C.resolveDepthBuffer===!1&&(K.push(et),R.push(et),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,R)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,K))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),pt)for(let _t=0;_t<S.length;_t++){e.bindFramebuffer(r.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+_t,r.RENDERBUFFER,dt.__webglColorRenderbuffer[_t]);let $t=n.get(S[_t]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,dt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+_t,r.TEXTURE_2D,$t,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,dt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){let S=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[S])}}}function Rt(C){return Math.min(i.maxSamples,C.samples)}function G(C){let S=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function vt(C){let S=o.render.frame;h.get(C)!==S&&(h.set(C,S),C.update())}function Qt(C,S){let N=C.colorSpace,nt=C.format,$=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||N!==sa&&N!==is&&(be.getTransfer(N)===Ie?(nt!==Fi||$!==Tr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",N)),S}function wt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=L,this.setTexture2D=Z,this.setTexture2DArray=B,this.setTexture3D=J,this.setTextureCube=W,this.rebindTextures=kt,this.setupRenderTarget=H,this.updateRenderTargetMipmap=q,this.updateMultisampleRenderTarget=Lt,this.setupDepthRenderbuffer=Ct,this.setupFrameBufferTexture=at,this.useMultisampledRTT=G}function PT(r,t){function e(n,i=is){let s,o=be.getTransfer(i);if(n===Tr)return r.UNSIGNED_BYTE;if(n===Np)return r.UNSIGNED_SHORT_4_4_4_4;if(n===Op)return r.UNSIGNED_SHORT_5_5_5_1;if(n===V0)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===k0)return r.BYTE;if(n===z0)return r.SHORT;if(n===hl)return r.UNSIGNED_SHORT;if(n===Up)return r.INT;if(n===qs)return r.UNSIGNED_INT;if(n===Ki)return r.FLOAT;if(n===_l)return r.HALF_FLOAT;if(n===H0)return r.ALPHA;if(n===G0)return r.RGB;if(n===Fi)return r.RGBA;if(n===W0)return r.LUMINANCE;if(n===X0)return r.LUMINANCE_ALPHA;if(n===$o)return r.DEPTH_COMPONENT;if(n===ea)return r.DEPTH_STENCIL;if(n===Fp)return r.RED;if(n===Bp)return r.RED_INTEGER;if(n===Y0)return r.RG;if(n===kp)return r.RG_INTEGER;if(n===zp)return r.RGBA_INTEGER;if(n===lh||n===ch||n===hh||n===uh)if(o===Ie)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===lh)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ch)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===hh)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===uh)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===lh)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ch)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===hh)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===uh)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ad||n===Cd||n===Rd||n===Pd)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Ad)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Cd)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Rd)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Pd)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Id||n===Dd||n===Ld)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Id||n===Dd)return o===Ie?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Ld)return o===Ie?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ud||n===Nd||n===Od||n===Fd||n===Bd||n===kd||n===zd||n===Vd||n===Hd||n===Gd||n===Wd||n===Xd||n===Yd||n===qd)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Ud)return o===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Nd)return o===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Od)return o===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Fd)return o===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Bd)return o===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===kd)return o===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===zd)return o===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Vd)return o===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Hd)return o===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Gd)return o===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Wd)return o===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Xd)return o===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Yd)return o===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===qd)return o===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===fh||n===$d||n===Zd)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===fh)return o===Ie?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===$d)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Zd)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===q0||n===Jd||n===Kd||n===Qd)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===fh)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Jd)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Kd)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Qd)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ta?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}var mp=class extends Fn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Bi=class extends dn{constructor(){super(),this.isGroup=!0,this.type="Group"}},IT={type:"move"},cl=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Bi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Bi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Bi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(IT)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Bi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},DT=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,LT=`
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

}`,gp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let i=new li,s=t.properties.get(i);s.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ei({vertexShader:DT,fragmentShader:LT,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Be(new Th(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},_p=class extends cs{constructor(t,e){super();let n=this,i=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,_=new gp,m=e.getContextAttributes(),p=null,b=null,v=[],x=[],A=new he,E=null,T=new Fn;T.viewport=new Le;let P=new Fn;P.viewport=new Le;let M=[T,P],y=new mp,I=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ot=v[j];return ot===void 0&&(ot=new cl,v[j]=ot),ot.getTargetRaySpace()},this.getControllerGrip=function(j){let ot=v[j];return ot===void 0&&(ot=new cl,v[j]=ot),ot.getGripSpace()},this.getHand=function(j){let ot=v[j];return ot===void 0&&(ot=new cl,v[j]=ot),ot.getHandSpace()};function k(j){let ot=x.indexOf(j.inputSource);if(ot===-1)return;let at=v[ot];at!==void 0&&(at.update(j.inputSource,j.frame,c||o),at.dispatchEvent({type:j.type,data:j.inputSource}))}function z(){i.removeEventListener("select",k),i.removeEventListener("selectstart",k),i.removeEventListener("selectend",k),i.removeEventListener("squeeze",k),i.removeEventListener("squeezestart",k),i.removeEventListener("squeezeend",k),i.removeEventListener("end",z),i.removeEventListener("inputsourceschange",Z);for(let j=0;j<v.length;j++){let ot=x[j];ot!==null&&(x[j]=null,v[j].disconnect(ot))}I=null,L=null,_.reset(),t.setRenderTarget(p),f=null,d=null,u=null,i=null,b=null,Gt.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){s=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(j){if(i=j,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",k),i.addEventListener("selectstart",k),i.addEventListener("selectend",k),i.addEventListener("squeeze",k),i.addEventListener("squeezestart",k),i.addEventListener("squeezeend",k),i.addEventListener("end",z),i.addEventListener("inputsourceschange",Z),m.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(A),i.renderState.layers===void 0){let ot={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,e,ot),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new Er(f.framebufferWidth,f.framebufferHeight,{format:Fi,type:Tr,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let ot=null,at=null,rt=null;m.depth&&(rt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ot=m.stencil?ea:$o,at=m.stencil?ta:qs);let bt={colorFormat:e.RGBA8,depthFormat:rt,scaleFactor:s};u=new XRWebGLBinding(i,e),d=u.createProjectionLayer(bt),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),b=new Er(d.textureWidth,d.textureHeight,{format:Fi,type:Tr,depthTexture:new Ch(d.textureWidth,d.textureHeight,at,void 0,void 0,void 0,void 0,void 0,void 0,ot),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Gt.setContext(i),Gt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function Z(j){for(let ot=0;ot<j.removed.length;ot++){let at=j.removed[ot],rt=x.indexOf(at);rt>=0&&(x[rt]=null,v[rt].disconnect(at))}for(let ot=0;ot<j.added.length;ot++){let at=j.added[ot],rt=x.indexOf(at);if(rt===-1){for(let Ct=0;Ct<v.length;Ct++)if(Ct>=x.length){x.push(at),rt=Ct;break}else if(x[Ct]===null){x[Ct]=at,rt=Ct;break}if(rt===-1)break}let bt=v[rt];bt&&bt.connect(at)}}let B=new O,J=new O;function W(j,ot,at){B.setFromMatrixPosition(ot.matrixWorld),J.setFromMatrixPosition(at.matrixWorld);let rt=B.distanceTo(J),bt=ot.projectionMatrix.elements,Ct=at.projectionMatrix.elements,kt=bt[14]/(bt[10]-1),H=bt[14]/(bt[10]+1),q=(bt[9]+1)/bt[5],K=(bt[9]-1)/bt[5],R=(bt[8]-1)/bt[0],Lt=(Ct[8]+1)/Ct[0],Rt=kt*R,G=kt*Lt,vt=rt/(-R+Lt),Qt=vt*-R;if(ot.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(Qt),j.translateZ(vt),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),bt[10]===-1)j.projectionMatrix.copy(ot.projectionMatrix),j.projectionMatrixInverse.copy(ot.projectionMatrixInverse);else{let wt=kt+vt,C=H+vt,S=Rt-Qt,N=G+(rt-Qt),nt=q*H/C*wt,$=K*H/C*wt;j.projectionMatrix.makePerspective(S,N,nt,$,wt,C),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function it(j,ot){ot===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(ot.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(i===null)return;let ot=j.near,at=j.far;_.texture!==null&&(_.depthNear>0&&(ot=_.depthNear),_.depthFar>0&&(at=_.depthFar)),y.near=P.near=T.near=ot,y.far=P.far=T.far=at,(I!==y.near||L!==y.far)&&(i.updateRenderState({depthNear:y.near,depthFar:y.far}),I=y.near,L=y.far),T.layers.mask=j.layers.mask|2,P.layers.mask=j.layers.mask|4,y.layers.mask=T.layers.mask|P.layers.mask;let rt=j.parent,bt=y.cameras;it(y,rt);for(let Ct=0;Ct<bt.length;Ct++)it(bt[Ct],rt);bt.length===2?W(y,T,P):y.projectionMatrix.copy(T.projectionMatrix),D(j,y,rt)};function D(j,ot,at){at===null?j.matrix.copy(ot.matrixWorld):(j.matrix.copy(at.matrixWorld),j.matrix.invert(),j.matrix.multiply(ot.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(ot.projectionMatrix),j.projectionMatrixInverse.copy(ot.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=ep*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(j){l=j,d!==null&&(d.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(y)};let mt=null;function At(j,ot){if(h=ot.getViewerPose(c||o),g=ot,h!==null){let at=h.views;f!==null&&(t.setRenderTargetFramebuffer(b,f.framebuffer),t.setRenderTarget(b));let rt=!1;at.length!==y.cameras.length&&(y.cameras.length=0,rt=!0);for(let Ct=0;Ct<at.length;Ct++){let kt=at[Ct],H=null;if(f!==null)H=f.getViewport(kt);else{let K=u.getViewSubImage(d,kt);H=K.viewport,Ct===0&&(t.setRenderTargetTextures(b,K.colorTexture,d.ignoreDepthValues?void 0:K.depthStencilTexture),t.setRenderTarget(b))}let q=M[Ct];q===void 0&&(q=new Fn,q.layers.enable(Ct),q.viewport=new Le,M[Ct]=q),q.matrix.fromArray(kt.transform.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale),q.projectionMatrix.fromArray(kt.projectionMatrix),q.projectionMatrixInverse.copy(q.projectionMatrix).invert(),q.viewport.set(H.x,H.y,H.width,H.height),Ct===0&&(y.matrix.copy(q.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),rt===!0&&y.cameras.push(q)}let bt=i.enabledFeatures;if(bt&&bt.includes("depth-sensing")){let Ct=u.getDepthInformation(at[0]);Ct&&Ct.isValid&&Ct.texture&&_.init(t,Ct,i.renderState)}}for(let at=0;at<v.length;at++){let rt=x[at],bt=v[at];rt!==null&&bt!==void 0&&bt.update(rt,ot,c||o)}mt&&mt(j,ot),ot.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ot}),g=null}let Gt=new j0;Gt.setAnimationLoop(At),this.setAnimationLoop=function(j){mt=j},this.dispose=function(){}}},Vs=new Qi,UT=new Ue;function NT(r,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Q0(r)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,b,v,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,x)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),_(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,b,v):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Bn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Bn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let b=t.get(p),v=b.envMap,x=b.envMapRotation;v&&(m.envMap.value=v,Vs.copy(x),Vs.x*=-1,Vs.y*=-1,Vs.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Vs.y*=-1,Vs.z*=-1),m.envMapRotation.value.setFromMatrix4(UT.makeRotationFromEuler(Vs)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,b,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=v*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,b){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Bn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let b=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function OT(r,t,e,n){let i={},s={},o=[],a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,v){let x=v.program;n.uniformBlockBinding(b,x)}function c(b,v){let x=i[b.id];x===void 0&&(g(b),x=h(b),i[b.id]=x,b.addEventListener("dispose",m));let A=v.program;n.updateUBOMapping(b,A);let E=t.render.frame;s[b.id]!==E&&(d(b),s[b.id]=E)}function h(b){let v=u();b.__bindingPointIndex=v;let x=r.createBuffer(),A=b.__size,E=b.usage;return r.bindBuffer(r.UNIFORM_BUFFER,x),r.bufferData(r.UNIFORM_BUFFER,A,E),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,v,x),x}function u(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(b){let v=i[b.id],x=b.uniforms,A=b.__cache;r.bindBuffer(r.UNIFORM_BUFFER,v);for(let E=0,T=x.length;E<T;E++){let P=Array.isArray(x[E])?x[E]:[x[E]];for(let M=0,y=P.length;M<y;M++){let I=P[M];if(f(I,E,M,A)===!0){let L=I.__offset,k=Array.isArray(I.value)?I.value:[I.value],z=0;for(let Z=0;Z<k.length;Z++){let B=k[Z],J=_(B);typeof B=="number"||typeof B=="boolean"?(I.__data[0]=B,r.bufferSubData(r.UNIFORM_BUFFER,L+z,I.__data)):B.isMatrix3?(I.__data[0]=B.elements[0],I.__data[1]=B.elements[1],I.__data[2]=B.elements[2],I.__data[3]=0,I.__data[4]=B.elements[3],I.__data[5]=B.elements[4],I.__data[6]=B.elements[5],I.__data[7]=0,I.__data[8]=B.elements[6],I.__data[9]=B.elements[7],I.__data[10]=B.elements[8],I.__data[11]=0):(B.toArray(I.__data,z),z+=J.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,L,I.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function f(b,v,x,A){let E=b.value,T=v+"_"+x;if(A[T]===void 0)return typeof E=="number"||typeof E=="boolean"?A[T]=E:A[T]=E.clone(),!0;{let P=A[T];if(typeof E=="number"||typeof E=="boolean"){if(P!==E)return A[T]=E,!0}else if(P.equals(E)===!1)return P.copy(E),!0}return!1}function g(b){let v=b.uniforms,x=0,A=16;for(let T=0,P=v.length;T<P;T++){let M=Array.isArray(v[T])?v[T]:[v[T]];for(let y=0,I=M.length;y<I;y++){let L=M[y],k=Array.isArray(L.value)?L.value:[L.value];for(let z=0,Z=k.length;z<Z;z++){let B=k[z],J=_(B),W=x%A,it=W%J.boundary,D=W+it;x+=it,D!==0&&A-D<J.storage&&(x+=A-D),L.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=x,x+=J.storage}}}let E=x%A;return E>0&&(x+=A-E),b.__size=x,b.__cache={},this}function _(b){let v={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(v.boundary=4,v.storage=4):b.isVector2?(v.boundary=8,v.storage=8):b.isVector3||b.isColor?(v.boundary=16,v.storage=12):b.isVector4?(v.boundary=16,v.storage=16):b.isMatrix3?(v.boundary=48,v.storage=48):b.isMatrix4?(v.boundary=64,v.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),v}function m(b){let v=b.target;v.removeEventListener("dispose",m);let x=o.indexOf(v.__bindingPointIndex);o.splice(x,1),r.deleteBuffer(i[v.id]),delete i[v.id],delete s[v.id]}function p(){for(let b in i)r.deleteBuffer(i[b]);o=[],i={},s={}}return{bind:l,update:c,dispose:p}}var Rh=class{constructor(t={}){let{canvas:e=zM(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),_=new Int32Array(4),m=null,p=null,b=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=oi,this.toneMapping=os,this.toneMappingExposure=1;let x=this,A=!1,E=0,T=0,P=null,M=-1,y=null,I=new Le,L=new Le,k=null,z=new qt(0),Z=0,B=e.width,J=e.height,W=1,it=null,D=null,mt=new Le(0,0,B,J),At=new Le(0,0,B,J),Gt=!1,j=new ul,ot=!1,at=!1,rt=new Ue,bt=new Ue,Ct=new O,kt=new Le,H={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},q=!1;function K(){return P===null?W:1}let R=n;function Lt(w,F){return e.getContext(w,F)}try{let w={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",st,!1),e.addEventListener("webglcontextrestored",yt,!1),e.addEventListener("webglcontextcreationerror",xt,!1),R===null){let F="webgl2";if(R=Lt(F,w),R===null)throw Lt(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Rt,G,vt,Qt,wt,C,S,N,nt,$,et,dt,pt,_t,$t,ct,gt,Xt,Ht,Pt,se,Zt,ae,U;function St(){Rt=new Q1(R),Rt.init(),Zt=new PT(R,Rt),G=new Y1(R,Rt,t,Zt),vt=new AT(R,Rt),G.reverseDepthBuffer&&d&&vt.buffers.depth.setReversed(!0),Qt=new ew(R),wt=new pT,C=new RT(R,Rt,vt,wt,G,Zt,Qt),S=new $1(x),N=new K1(x),nt=new lb(R),ae=new W1(R,nt),$=new j1(R,nt,Qt,ae),et=new iw(R,$,nt,Qt),Ht=new nw(R,G,C),ct=new q1(wt),dt=new dT(x,S,N,Rt,G,ae,ct),pt=new NT(x,wt),_t=new gT,$t=new bT(Rt),Xt=new G1(x,S,N,vt,et,f,l),gt=new TT(x,et,G),U=new OT(R,Qt,G,vt),Pt=new X1(R,Rt,Qt),se=new tw(R,Rt,Qt),Qt.programs=dt.programs,x.capabilities=G,x.extensions=Rt,x.properties=wt,x.renderLists=_t,x.shadowMap=gt,x.state=vt,x.info=Qt}St();let tt=new _p(x,R);this.xr=tt,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let w=Rt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Rt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(w){w!==void 0&&(W=w,this.setSize(B,J,!1))},this.getSize=function(w){return w.set(B,J)},this.setSize=function(w,F,Y=!0){if(tt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=w,J=F,e.width=Math.floor(w*W),e.height=Math.floor(F*W),Y===!0&&(e.style.width=w+"px",e.style.height=F+"px"),this.setViewport(0,0,w,F)},this.getDrawingBufferSize=function(w){return w.set(B*W,J*W).floor()},this.setDrawingBufferSize=function(w,F,Y){B=w,J=F,W=Y,e.width=Math.floor(w*Y),e.height=Math.floor(F*Y),this.setViewport(0,0,w,F)},this.getCurrentViewport=function(w){return w.copy(I)},this.getViewport=function(w){return w.copy(mt)},this.setViewport=function(w,F,Y,X){w.isVector4?mt.set(w.x,w.y,w.z,w.w):mt.set(w,F,Y,X),vt.viewport(I.copy(mt).multiplyScalar(W).round())},this.getScissor=function(w){return w.copy(At)},this.setScissor=function(w,F,Y,X){w.isVector4?At.set(w.x,w.y,w.z,w.w):At.set(w,F,Y,X),vt.scissor(L.copy(At).multiplyScalar(W).round())},this.getScissorTest=function(){return Gt},this.setScissorTest=function(w){vt.setScissorTest(Gt=w)},this.setOpaqueSort=function(w){it=w},this.setTransparentSort=function(w){D=w},this.getClearColor=function(w){return w.copy(Xt.getClearColor())},this.setClearColor=function(){Xt.setClearColor.apply(Xt,arguments)},this.getClearAlpha=function(){return Xt.getClearAlpha()},this.setClearAlpha=function(){Xt.setClearAlpha.apply(Xt,arguments)},this.clear=function(w=!0,F=!0,Y=!0){let X=0;if(w){let V=!1;if(P!==null){let ht=P.texture.format;V=ht===zp||ht===kp||ht===Bp}if(V){let ht=P.texture.type,lt=ht===Tr||ht===qs||ht===hl||ht===ta||ht===Np||ht===Op,Mt=Xt.getClearColor(),Et=Xt.getClearAlpha(),Jt=Mt.r,Kt=Mt.g,Ut=Mt.b;lt?(g[0]=Jt,g[1]=Kt,g[2]=Ut,g[3]=Et,R.clearBufferuiv(R.COLOR,0,g)):(_[0]=Jt,_[1]=Kt,_[2]=Ut,_[3]=Et,R.clearBufferiv(R.COLOR,0,_))}else X|=R.COLOR_BUFFER_BIT}F&&(X|=R.DEPTH_BUFFER_BIT),Y&&(X|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",st,!1),e.removeEventListener("webglcontextrestored",yt,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),_t.dispose(),$t.dispose(),wt.dispose(),S.dispose(),N.dispose(),et.dispose(),ae.dispose(),U.dispose(),dt.dispose(),tt.dispose(),tt.removeEventListener("sessionstart",Tt),tt.removeEventListener("sessionend",jt),Bt.stop()};function st(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function yt(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let w=Qt.autoReset,F=gt.enabled,Y=gt.autoUpdate,X=gt.needsUpdate,V=gt.type;St(),Qt.autoReset=w,gt.enabled=F,gt.autoUpdate=Y,gt.needsUpdate=X,gt.type=V}function xt(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function zt(w){let F=w.target;F.removeEventListener("dispose",zt),me(F)}function me(w){Fe(w),wt.remove(w)}function Fe(w){let F=wt.get(w).programs;F!==void 0&&(F.forEach(function(Y){dt.releaseProgram(Y)}),w.isShaderMaterial&&dt.releaseShaderCache(w))}this.renderBufferDirect=function(w,F,Y,X,V,ht){F===null&&(F=H);let lt=V.isMesh&&V.matrixWorld.determinant()<0,Mt=cn(w,F,Y,X,V);vt.setMaterial(X,lt);let Et=Y.index,Jt=1;if(X.wireframe===!0){if(Et=$.getWireframeAttribute(Y),Et===void 0)return;Jt=2}let Kt=Y.drawRange,Ut=Y.attributes.position,ie=Kt.start*Jt,ye=(Kt.start+Kt.count)*Jt;ht!==null&&(ie=Math.max(ie,ht.start*Jt),ye=Math.min(ye,(ht.start+ht.count)*Jt)),Et!==null?(ie=Math.max(ie,0),ye=Math.min(ye,Et.count)):Ut!=null&&(ie=Math.max(ie,0),ye=Math.min(ye,Ut.count));let ve=ye-ie;if(ve<0||ve===1/0)return;ae.setup(V,X,Mt,Y,Et);let ke,Se=Pt;if(Et!==null&&(ke=nt.get(Et),Se=se,Se.setIndex(ke)),V.isMesh)X.wireframe===!0?(vt.setLineWidth(X.wireframeLinewidth*K()),Se.setMode(R.LINES)):Se.setMode(R.TRIANGLES);else if(V.isLine){let Q=X.linewidth;Q===void 0&&(Q=1),vt.setLineWidth(Q*K()),V.isLineSegments?Se.setMode(R.LINES):V.isLineLoop?Se.setMode(R.LINE_LOOP):Se.setMode(R.LINE_STRIP)}else V.isPoints?Se.setMode(R.POINTS):V.isSprite&&Se.setMode(R.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)Se.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(Rt.get("WEBGL_multi_draw"))Se.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let Q=V._multiDrawStarts,ut=V._multiDrawCounts,ft=V._multiDrawCount,Nt=Et?nt.get(Et).bytesPerElement:1,re=wt.get(X).currentProgram.getUniforms();for(let ee=0;ee<ft;ee++)re.setValue(R,"_gl_DrawID",ee),Se.render(Q[ee]/Nt,ut[ee])}else if(V.isInstancedMesh)Se.renderInstances(ie,ve,V.count);else if(Y.isInstancedBufferGeometry){let Q=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,ut=Math.min(Y.instanceCount,Q);Se.renderInstances(ie,ve,ut)}else Se.render(ie,ve)};function It(w,F,Y){w.transparent===!0&&w.side===br&&w.forceSinglePass===!1?(w.side=Bn,w.needsUpdate=!0,we(w,F,Y),w.side=ls,w.needsUpdate=!0,we(w,F,Y),w.side=br):we(w,F,Y)}this.compile=function(w,F,Y=null){Y===null&&(Y=w),p=$t.get(Y),p.init(F),v.push(p),Y.traverseVisible(function(V){V.isLight&&V.layers.test(F.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),w!==Y&&w.traverseVisible(function(V){V.isLight&&V.layers.test(F.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),p.setupLights();let X=new Set;return w.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let ht=V.material;if(ht)if(Array.isArray(ht))for(let lt=0;lt<ht.length;lt++){let Mt=ht[lt];It(Mt,Y,V),X.add(Mt)}else It(ht,Y,V),X.add(ht)}),v.pop(),p=null,X},this.compileAsync=function(w,F,Y=null){let X=this.compile(w,F,Y);return new Promise(V=>{function ht(){if(X.forEach(function(lt){wt.get(lt).currentProgram.isReady()&&X.delete(lt)}),X.size===0){V(w);return}setTimeout(ht,10)}Rt.get("KHR_parallel_shader_compile")!==null?ht():setTimeout(ht,10)})};let Ot=null;function ne(w){Ot&&Ot(w)}function Tt(){Bt.stop()}function jt(){Bt.start()}let Bt=new j0;Bt.setAnimationLoop(ne),typeof self<"u"&&Bt.setContext(self),this.setAnimationLoop=function(w){Ot=w,tt.setAnimationLoop(w),w===null?Bt.stop():Bt.start()},tt.addEventListener("sessionstart",Tt),tt.addEventListener("sessionend",jt),this.render=function(w,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),tt.enabled===!0&&tt.isPresenting===!0&&(tt.cameraAutoUpdate===!0&&tt.updateCamera(F),F=tt.getCamera()),w.isScene===!0&&w.onBeforeRender(x,w,F,P),p=$t.get(w,v.length),p.init(F),v.push(p),bt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),j.setFromProjectionMatrix(bt),at=this.localClippingEnabled,ot=ct.init(this.clippingPlanes,at),m=_t.get(w,b.length),m.init(),b.push(m),tt.enabled===!0&&tt.isPresenting===!0){let ht=x.xr.getDepthSensingMesh();ht!==null&&Wt(ht,F,-1/0,x.sortObjects)}Wt(w,F,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(it,D),q=tt.enabled===!1||tt.isPresenting===!1||tt.hasDepthSensing()===!1,q&&Xt.addToRenderList(m,w),this.info.render.frame++,ot===!0&&ct.beginShadows();let Y=p.state.shadowsArray;gt.render(Y,w,F),ot===!0&&ct.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=m.opaque,V=m.transmissive;if(p.setupLights(),F.isArrayCamera){let ht=F.cameras;if(V.length>0)for(let lt=0,Mt=ht.length;lt<Mt;lt++){let Et=ht[lt];le(X,V,w,Et)}q&&Xt.render(w);for(let lt=0,Mt=ht.length;lt<Mt;lt++){let Et=ht[lt];Ve(m,w,Et,Et.viewport)}}else V.length>0&&le(X,V,w,F),q&&Xt.render(w),Ve(m,w,F);P!==null&&(C.updateMultisampleRenderTarget(P),C.updateRenderTargetMipmap(P)),w.isScene===!0&&w.onAfterRender(x,w,F),ae.resetDefaultState(),M=-1,y=null,v.pop(),v.length>0?(p=v[v.length-1],ot===!0&&ct.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function Wt(w,F,Y,X){if(w.visible===!1)return;if(w.layers.test(F.layers)){if(w.isGroup)Y=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(F);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||j.intersectsSprite(w)){X&&kt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(bt);let lt=et.update(w),Mt=w.material;Mt.visible&&m.push(w,lt,Mt,Y,kt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||j.intersectsObject(w))){let lt=et.update(w),Mt=w.material;if(X&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),kt.copy(w.boundingSphere.center)):(lt.boundingSphere===null&&lt.computeBoundingSphere(),kt.copy(lt.boundingSphere.center)),kt.applyMatrix4(w.matrixWorld).applyMatrix4(bt)),Array.isArray(Mt)){let Et=lt.groups;for(let Jt=0,Kt=Et.length;Jt<Kt;Jt++){let Ut=Et[Jt],ie=Mt[Ut.materialIndex];ie&&ie.visible&&m.push(w,lt,ie,Y,kt.z,Ut)}}else Mt.visible&&m.push(w,lt,Mt,Y,kt.z,null)}}let ht=w.children;for(let lt=0,Mt=ht.length;lt<Mt;lt++)Wt(ht[lt],F,Y,X)}function Ve(w,F,Y,X){let V=w.opaque,ht=w.transmissive,lt=w.transparent;p.setupLightsView(Y),ot===!0&&ct.setGlobalState(x.clippingPlanes,Y),X&&vt.viewport(I.copy(X)),V.length>0&&Ae(V,F,Y),ht.length>0&&Ae(ht,F,Y),lt.length>0&&Ae(lt,F,Y),vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),vt.setPolygonOffset(!1)}function le(w,F,Y,X){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new Er(1,1,{generateMipmaps:!0,type:Rt.has("EXT_color_buffer_half_float")||Rt.has("EXT_color_buffer_float")?_l:Tr,minFilter:Ys,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:be.workingColorSpace}));let ht=p.state.transmissionRenderTarget[X.id],lt=X.viewport||I;ht.setSize(lt.z,lt.w);let Mt=x.getRenderTarget();x.setRenderTarget(ht),x.getClearColor(z),Z=x.getClearAlpha(),Z<1&&x.setClearColor(16777215,.5),x.clear(),q&&Xt.render(Y);let Et=x.toneMapping;x.toneMapping=os;let Jt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),ot===!0&&ct.setGlobalState(x.clippingPlanes,X),Ae(w,Y,X),C.updateMultisampleRenderTarget(ht),C.updateRenderTargetMipmap(ht),Rt.has("WEBGL_multisampled_render_to_texture")===!1){let Kt=!1;for(let Ut=0,ie=F.length;Ut<ie;Ut++){let ye=F[Ut],ve=ye.object,ke=ye.geometry,Se=ye.material,Q=ye.group;if(Se.side===br&&ve.layers.test(X.layers)){let ut=Se.side;Se.side=Bn,Se.needsUpdate=!0,Xe(ve,Y,X,ke,Se,Q),Se.side=ut,Se.needsUpdate=!0,Kt=!0}}Kt===!0&&(C.updateMultisampleRenderTarget(ht),C.updateRenderTargetMipmap(ht))}x.setRenderTarget(Mt),x.setClearColor(z,Z),Jt!==void 0&&(X.viewport=Jt),x.toneMapping=Et}function Ae(w,F,Y){let X=F.isScene===!0?F.overrideMaterial:null;for(let V=0,ht=w.length;V<ht;V++){let lt=w[V],Mt=lt.object,Et=lt.geometry,Jt=X===null?lt.material:X,Kt=lt.group;Mt.layers.test(Y.layers)&&Xe(Mt,F,Y,Et,Jt,Kt)}}function Xe(w,F,Y,X,V,ht){w.onBeforeRender(x,F,Y,X,V,ht),w.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),V.onBeforeRender(x,F,Y,X,w,ht),V.transparent===!0&&V.side===br&&V.forceSinglePass===!1?(V.side=Bn,V.needsUpdate=!0,x.renderBufferDirect(Y,F,X,V,w,ht),V.side=ls,V.needsUpdate=!0,x.renderBufferDirect(Y,F,X,V,w,ht),V.side=br):x.renderBufferDirect(Y,F,X,V,w,ht),w.onAfterRender(x,F,Y,X,V,ht)}function we(w,F,Y){F.isScene!==!0&&(F=H);let X=wt.get(w),V=p.state.lights,ht=p.state.shadowsArray,lt=V.state.version,Mt=dt.getParameters(w,V.state,ht,F,Y),Et=dt.getProgramCacheKey(Mt),Jt=X.programs;X.environment=w.isMeshStandardMaterial?F.environment:null,X.fog=F.fog,X.envMap=(w.isMeshStandardMaterial?N:S).get(w.envMap||X.environment),X.envMapRotation=X.environment!==null&&w.envMap===null?F.environmentRotation:w.envMapRotation,Jt===void 0&&(w.addEventListener("dispose",zt),Jt=new Map,X.programs=Jt);let Kt=Jt.get(Et);if(Kt!==void 0){if(X.currentProgram===Kt&&X.lightsStateVersion===lt)return xe(w,Mt),Kt}else Mt.uniforms=dt.getUniforms(w),w.onBeforeCompile(Mt,x),Kt=dt.acquireProgram(Mt,Et),Jt.set(Et,Kt),X.uniforms=Mt.uniforms;let Ut=X.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ut.clippingPlanes=ct.uniform),xe(w,Mt),X.needsLights=rn(w),X.lightsStateVersion=lt,X.needsLights&&(Ut.ambientLightColor.value=V.state.ambient,Ut.lightProbe.value=V.state.probe,Ut.directionalLights.value=V.state.directional,Ut.directionalLightShadows.value=V.state.directionalShadow,Ut.spotLights.value=V.state.spot,Ut.spotLightShadows.value=V.state.spotShadow,Ut.rectAreaLights.value=V.state.rectArea,Ut.ltc_1.value=V.state.rectAreaLTC1,Ut.ltc_2.value=V.state.rectAreaLTC2,Ut.pointLights.value=V.state.point,Ut.pointLightShadows.value=V.state.pointShadow,Ut.hemisphereLights.value=V.state.hemi,Ut.directionalShadowMap.value=V.state.directionalShadowMap,Ut.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Ut.spotShadowMap.value=V.state.spotShadowMap,Ut.spotLightMatrix.value=V.state.spotLightMatrix,Ut.spotLightMap.value=V.state.spotLightMap,Ut.pointShadowMap.value=V.state.pointShadowMap,Ut.pointShadowMatrix.value=V.state.pointShadowMatrix),X.currentProgram=Kt,X.uniformsList=null,Kt}function Me(w){if(w.uniformsList===null){let F=w.currentProgram.getUniforms();w.uniformsList=Jo.seqWithValue(F.seq,w.uniforms)}return w.uniformsList}function xe(w,F){let Y=wt.get(w);Y.outputColorSpace=F.outputColorSpace,Y.batching=F.batching,Y.batchingColor=F.batchingColor,Y.instancing=F.instancing,Y.instancingColor=F.instancingColor,Y.instancingMorph=F.instancingMorph,Y.skinning=F.skinning,Y.morphTargets=F.morphTargets,Y.morphNormals=F.morphNormals,Y.morphColors=F.morphColors,Y.morphTargetsCount=F.morphTargetsCount,Y.numClippingPlanes=F.numClippingPlanes,Y.numIntersection=F.numClipIntersection,Y.vertexAlphas=F.vertexAlphas,Y.vertexTangents=F.vertexTangents,Y.toneMapping=F.toneMapping}function cn(w,F,Y,X,V){F.isScene!==!0&&(F=H),C.resetTextureUnits();let ht=F.fog,lt=X.isMeshStandardMaterial?F.environment:null,Mt=P===null?x.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:sa,Et=(X.isMeshStandardMaterial?N:S).get(X.envMap||lt),Jt=X.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Kt=!!Y.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Ut=!!Y.morphAttributes.position,ie=!!Y.morphAttributes.normal,ye=!!Y.morphAttributes.color,ve=os;X.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(ve=x.toneMapping);let ke=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Se=ke!==void 0?ke.length:0,Q=wt.get(X),ut=p.state.lights;if(ot===!0&&(at===!0||w!==y)){let vn=w===y&&X.id===M;ct.setState(X,w,vn)}let ft=!1;X.version===Q.__version?(Q.needsLights&&Q.lightsStateVersion!==ut.state.version||Q.outputColorSpace!==Mt||V.isBatchedMesh&&Q.batching===!1||!V.isBatchedMesh&&Q.batching===!0||V.isBatchedMesh&&Q.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&Q.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&Q.instancing===!1||!V.isInstancedMesh&&Q.instancing===!0||V.isSkinnedMesh&&Q.skinning===!1||!V.isSkinnedMesh&&Q.skinning===!0||V.isInstancedMesh&&Q.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Q.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Q.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Q.instancingMorph===!1&&V.morphTexture!==null||Q.envMap!==Et||X.fog===!0&&Q.fog!==ht||Q.numClippingPlanes!==void 0&&(Q.numClippingPlanes!==ct.numPlanes||Q.numIntersection!==ct.numIntersection)||Q.vertexAlphas!==Jt||Q.vertexTangents!==Kt||Q.morphTargets!==Ut||Q.morphNormals!==ie||Q.morphColors!==ye||Q.toneMapping!==ve||Q.morphTargetsCount!==Se)&&(ft=!0):(ft=!0,Q.__version=X.version);let Nt=Q.currentProgram;ft===!0&&(Nt=we(X,F,V));let re=!1,ee=!1,Ne=!1,te=Nt.getUniforms(),Te=Q.uniforms;if(vt.useProgram(Nt.program)&&(re=!0,ee=!0,Ne=!0),X.id!==M&&(M=X.id,ee=!0),re||y!==w){vt.buffers.depth.getReversed()?(rt.copy(w.projectionMatrix),HM(rt),GM(rt),te.setValue(R,"projectionMatrix",rt)):te.setValue(R,"projectionMatrix",w.projectionMatrix),te.setValue(R,"viewMatrix",w.matrixWorldInverse);let hn=te.map.cameraPosition;hn!==void 0&&hn.setValue(R,Ct.setFromMatrixPosition(w.matrixWorld)),G.logarithmicDepthBuffer&&te.setValue(R,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&te.setValue(R,"isOrthographic",w.isOrthographicCamera===!0),y!==w&&(y=w,ee=!0,Ne=!0)}if(V.isSkinnedMesh){te.setOptional(R,V,"bindMatrix"),te.setOptional(R,V,"bindMatrixInverse");let vn=V.skeleton;vn&&(vn.boneTexture===null&&vn.computeBoneTexture(),te.setValue(R,"boneTexture",vn.boneTexture,C))}V.isBatchedMesh&&(te.setOptional(R,V,"batchingTexture"),te.setValue(R,"batchingTexture",V._matricesTexture,C),te.setOptional(R,V,"batchingIdTexture"),te.setValue(R,"batchingIdTexture",V._indirectTexture,C),te.setOptional(R,V,"batchingColorTexture"),V._colorsTexture!==null&&te.setValue(R,"batchingColorTexture",V._colorsTexture,C));let sn=Y.morphAttributes;if((sn.position!==void 0||sn.normal!==void 0||sn.color!==void 0)&&Ht.update(V,Y,Nt),(ee||Q.receiveShadow!==V.receiveShadow)&&(Q.receiveShadow=V.receiveShadow,te.setValue(R,"receiveShadow",V.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(Te.envMap.value=Et,Te.flipEnvMap.value=Et.isCubeTexture&&Et.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&F.environment!==null&&(Te.envMapIntensity.value=F.environmentIntensity),ee&&(te.setValue(R,"toneMappingExposure",x.toneMappingExposure),Q.needsLights&&Ce(Te,Ne),ht&&X.fog===!0&&pt.refreshFogUniforms(Te,ht),pt.refreshMaterialUniforms(Te,X,W,J,p.state.transmissionRenderTarget[w.id]),Jo.upload(R,Me(Q),Te,C)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Jo.upload(R,Me(Q),Te,C),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&te.setValue(R,"center",V.center),te.setValue(R,"modelViewMatrix",V.modelViewMatrix),te.setValue(R,"normalMatrix",V.normalMatrix),te.setValue(R,"modelMatrix",V.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let vn=X.uniformsGroups;for(let hn=0,Vn=vn.length;hn<Vn;hn++){let Ai=vn[hn];U.update(Ai,Nt),U.bind(Ai,Nt)}}return Nt}function Ce(w,F){w.ambientLightColor.needsUpdate=F,w.lightProbe.needsUpdate=F,w.directionalLights.needsUpdate=F,w.directionalLightShadows.needsUpdate=F,w.pointLights.needsUpdate=F,w.pointLightShadows.needsUpdate=F,w.spotLights.needsUpdate=F,w.spotLightShadows.needsUpdate=F,w.rectAreaLights.needsUpdate=F,w.hemisphereLights.needsUpdate=F}function rn(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(w,F,Y){wt.get(w.texture).__webglTexture=F,wt.get(w.depthTexture).__webglTexture=Y;let X=wt.get(w);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=Y===void 0,X.__autoAllocateDepthBuffer||Rt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,F){let Y=wt.get(w);Y.__webglFramebuffer=F,Y.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(w,F=0,Y=0){P=w,E=F,T=Y;let X=!0,V=null,ht=!1,lt=!1;if(w){let Et=wt.get(w);if(Et.__useDefaultFramebuffer!==void 0)vt.bindFramebuffer(R.FRAMEBUFFER,null),X=!1;else if(Et.__webglFramebuffer===void 0)C.setupRenderTarget(w);else if(Et.__hasExternalTextures)C.rebindTextures(w,wt.get(w.texture).__webglTexture,wt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Ut=w.depthTexture;if(Et.__boundDepthTexture!==Ut){if(Ut!==null&&wt.has(Ut)&&(w.width!==Ut.image.width||w.height!==Ut.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(w)}}let Jt=w.texture;(Jt.isData3DTexture||Jt.isDataArrayTexture||Jt.isCompressedArrayTexture)&&(lt=!0);let Kt=wt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Kt[F])?V=Kt[F][Y]:V=Kt[F],ht=!0):w.samples>0&&C.useMultisampledRTT(w)===!1?V=wt.get(w).__webglMultisampledFramebuffer:Array.isArray(Kt)?V=Kt[Y]:V=Kt,I.copy(w.viewport),L.copy(w.scissor),k=w.scissorTest}else I.copy(mt).multiplyScalar(W).floor(),L.copy(At).multiplyScalar(W).floor(),k=Gt;if(vt.bindFramebuffer(R.FRAMEBUFFER,V)&&X&&vt.drawBuffers(w,V),vt.viewport(I),vt.scissor(L),vt.setScissorTest(k),ht){let Et=wt.get(w.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+F,Et.__webglTexture,Y)}else if(lt){let Et=wt.get(w.texture),Jt=F||0;R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,Et.__webglTexture,Y||0,Jt)}M=-1},this.readRenderTargetPixels=function(w,F,Y,X,V,ht,lt){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=wt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&lt!==void 0&&(Mt=Mt[lt]),Mt){vt.bindFramebuffer(R.FRAMEBUFFER,Mt);try{let Et=w.texture,Jt=Et.format,Kt=Et.type;if(!G.textureFormatReadable(Jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!G.textureTypeReadable(Kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=w.width-X&&Y>=0&&Y<=w.height-V&&R.readPixels(F,Y,X,V,Zt.convert(Jt),Zt.convert(Kt),ht)}finally{let Et=P!==null?wt.get(P).__webglFramebuffer:null;vt.bindFramebuffer(R.FRAMEBUFFER,Et)}}},this.readRenderTargetPixelsAsync=async function(w,F,Y,X,V,ht,lt){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=wt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&lt!==void 0&&(Mt=Mt[lt]),Mt){let Et=w.texture,Jt=Et.format,Kt=Et.type;if(!G.textureFormatReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!G.textureTypeReadable(Kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=w.width-X&&Y>=0&&Y<=w.height-V){vt.bindFramebuffer(R.FRAMEBUFFER,Mt);let Ut=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,Ut),R.bufferData(R.PIXEL_PACK_BUFFER,ht.byteLength,R.STREAM_READ),R.readPixels(F,Y,X,V,Zt.convert(Jt),Zt.convert(Kt),0);let ie=P!==null?wt.get(P).__webglFramebuffer:null;vt.bindFramebuffer(R.FRAMEBUFFER,ie);let ye=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await VM(R,ye,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,Ut),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,ht),R.deleteBuffer(Ut),R.deleteSync(ye),ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,F=null,Y=0){w.isTexture!==!0&&(al("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,w=arguments[1]);let X=Math.pow(2,-Y),V=Math.floor(w.image.width*X),ht=Math.floor(w.image.height*X),lt=F!==null?F.x:0,Mt=F!==null?F.y:0;C.setTexture2D(w,0),R.copyTexSubImage2D(R.TEXTURE_2D,Y,0,0,lt,Mt,V,ht),vt.unbindTexture()},this.copyTextureToTexture=function(w,F,Y=null,X=null,V=0){w.isTexture!==!0&&(al("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,w=arguments[1],F=arguments[2],V=arguments[3]||0,Y=null);let ht,lt,Mt,Et,Jt,Kt,Ut,ie,ye,ve=w.isCompressedTexture?w.mipmaps[V]:w.image;Y!==null?(ht=Y.max.x-Y.min.x,lt=Y.max.y-Y.min.y,Mt=Y.isBox3?Y.max.z-Y.min.z:1,Et=Y.min.x,Jt=Y.min.y,Kt=Y.isBox3?Y.min.z:0):(ht=ve.width,lt=ve.height,Mt=ve.depth||1,Et=0,Jt=0,Kt=0),X!==null?(Ut=X.x,ie=X.y,ye=X.z):(Ut=0,ie=0,ye=0);let ke=Zt.convert(F.format),Se=Zt.convert(F.type),Q;F.isData3DTexture?(C.setTexture3D(F,0),Q=R.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(C.setTexture2DArray(F,0),Q=R.TEXTURE_2D_ARRAY):(C.setTexture2D(F,0),Q=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,F.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,F.unpackAlignment);let ut=R.getParameter(R.UNPACK_ROW_LENGTH),ft=R.getParameter(R.UNPACK_IMAGE_HEIGHT),Nt=R.getParameter(R.UNPACK_SKIP_PIXELS),re=R.getParameter(R.UNPACK_SKIP_ROWS),ee=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,ve.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,ve.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Et),R.pixelStorei(R.UNPACK_SKIP_ROWS,Jt),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Kt);let Ne=w.isDataArrayTexture||w.isData3DTexture,te=F.isDataArrayTexture||F.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){let Te=wt.get(w),sn=wt.get(F),vn=wt.get(Te.__renderTarget),hn=wt.get(sn.__renderTarget);vt.bindFramebuffer(R.READ_FRAMEBUFFER,vn.__webglFramebuffer),vt.bindFramebuffer(R.DRAW_FRAMEBUFFER,hn.__webglFramebuffer);for(let Vn=0;Vn<Mt;Vn++)Ne&&R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,wt.get(w).__webglTexture,V,Kt+Vn),w.isDepthTexture?(te&&R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,wt.get(F).__webglTexture,V,ye+Vn),R.blitFramebuffer(Et,Jt,ht,lt,Ut,ie,ht,lt,R.DEPTH_BUFFER_BIT,R.NEAREST)):te?R.copyTexSubImage3D(Q,V,Ut,ie,ye+Vn,Et,Jt,ht,lt):R.copyTexSubImage2D(Q,V,Ut,ie,ye+Vn,Et,Jt,ht,lt);vt.bindFramebuffer(R.READ_FRAMEBUFFER,null),vt.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else te?w.isDataTexture||w.isData3DTexture?R.texSubImage3D(Q,V,Ut,ie,ye,ht,lt,Mt,ke,Se,ve.data):F.isCompressedArrayTexture?R.compressedTexSubImage3D(Q,V,Ut,ie,ye,ht,lt,Mt,ke,ve.data):R.texSubImage3D(Q,V,Ut,ie,ye,ht,lt,Mt,ke,Se,ve):w.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,V,Ut,ie,ht,lt,ke,Se,ve.data):w.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,V,Ut,ie,ve.width,ve.height,ke,ve.data):R.texSubImage2D(R.TEXTURE_2D,V,Ut,ie,ht,lt,ke,Se,ve);R.pixelStorei(R.UNPACK_ROW_LENGTH,ut),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,ft),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Nt),R.pixelStorei(R.UNPACK_SKIP_ROWS,re),R.pixelStorei(R.UNPACK_SKIP_IMAGES,ee),V===0&&F.generateMipmaps&&R.generateMipmap(Q),vt.unbindTexture()},this.copyTextureToTexture3D=function(w,F,Y=null,X=null,V=0){return w.isTexture!==!0&&(al("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Y=arguments[0]||null,X=arguments[1]||null,w=arguments[2],F=arguments[3],V=arguments[4]||0),al('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,F,Y,X,V)},this.initRenderTarget=function(w){wt.get(w).__webglFramebuffer===void 0&&C.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?C.setTextureCube(w,0):w.isData3DTexture?C.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?C.setTexture2DArray(w,0):C.setTexture2D(w,0),vt.unbindTexture()},this.resetState=function(){E=0,T=0,P=null,vt.reset(),ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Sr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=be._getDrawingBufferColorSpace(t),e.unpackColorSpace=be._getUnpackColorSpace()}},Ph=class r{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new qt(t),this.density=e}clone(){return new r(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ih=class extends dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qi,this.environmentIntensity=1,this.environmentRotation=new Qi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},xp=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=tp,this.updateRanges=[],this.version=0,this.uuid=as()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,s=this.stride;i<s;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=as()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=as()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Jn=new O,Dh=class r{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Jn.fromBufferAttribute(this,e),Jn.applyMatrix4(t),this.setXYZ(e,Jn.x,Jn.y,Jn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Jn.fromBufferAttribute(this,e),Jn.applyNormalMatrix(t),this.setXYZ(e,Jn.x,Jn.y,Jn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Jn.fromBufferAttribute(this,e),Jn.transformDirection(t),this.setXYZ(e,Jn.x,Jn.y,Jn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Zi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=De(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=De(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=De(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=De(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=De(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Zi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Zi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Zi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Zi(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=De(e,this.array),n=De(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=De(e,this.array),n=De(n,this.array),i=De(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=De(e,this.array),n=De(n,this.array),i=De(i,this.array),s=De(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return new ai(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new r(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},fl=class extends Cr{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new qt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Vo,el=new O,Ho=new O,Go=new O,Wo=new he,nl=new he,rx=new Ue,th=new O,il=new O,eh=new O,A0=new he,ld=new he,C0=new he,Lh=class extends dn{constructor(t=new fl){if(super(),this.isSprite=!0,this.type="Sprite",Vo===void 0){Vo=new kn;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new xp(e,5);Vo.setIndex([0,1,2,0,2,3]),Vo.setAttribute("position",new Dh(n,3,0,!1)),Vo.setAttribute("uv",new Dh(n,2,3,!1))}this.geometry=Vo,this.material=t,this.center=new he(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ho.setFromMatrixScale(this.matrixWorld),rx.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Go.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ho.multiplyScalar(-Go.z);let n=this.material.rotation,i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));let o=this.center;nh(th.set(-.5,-.5,0),Go,o,Ho,i,s),nh(il.set(.5,-.5,0),Go,o,Ho,i,s),nh(eh.set(.5,.5,0),Go,o,Ho,i,s),A0.set(0,0),ld.set(1,0),C0.set(1,1);let a=t.ray.intersectTriangle(th,il,eh,!1,el);if(a===null&&(nh(il.set(-.5,.5,0),Go,o,Ho,i,s),ld.set(0,1),a=t.ray.intersectTriangle(th,eh,il,!1,el),a===null))return;let l=t.ray.origin.distanceTo(el);l<t.near||l>t.far||e.push({distance:l,point:el.clone(),uv:rs.getInterpolation(el,th,il,eh,A0,ld,C0,new he),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function nh(r,t,e,n,i,s){Wo.subVectors(r,e).addScalar(.5).multiply(n),i!==void 0?(nl.x=s*Wo.x-i*Wo.y,nl.y=i*Wo.x+s*Wo.y):nl.copy(Wo),r.copy(t),r.x+=nl.x,r.y+=nl.y,r.applyMatrix4(rx)}var yp=class extends li{constructor(t=null,e=1,n=1,i,s,o,a,l,c=xi,h=xi,u,d){super(null,o,a,l,c,h,i,s,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Uh=class extends ai{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Xo=new Ue,R0=new Ue,ih=[],P0=new Ar,FT=new Ue,rl=new Be,sl=new us,ji=class extends Be{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Uh(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,FT)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ar),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Xo),P0.copy(t.boundingBox).applyMatrix4(Xo),this.boundingBox.union(P0)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new us),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Xo),sl.copy(t.boundingSphere).applyMatrix4(Xo),this.boundingSphere.union(sl)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(rl.geometry=this.geometry,rl.material=this.material,rl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),sl.copy(this.boundingSphere),sl.applyMatrix4(n),t.ray.intersectsSphere(sl)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Xo),R0.multiplyMatrices(n,Xo),rl.matrixWorld=R0,rl.raycast(t,ih);for(let o=0,a=ih.length;o<a;o++){let l=ih[o];l.instanceId=s,l.object=this,e.push(l)}ih.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Uh(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new yp(new Float32Array(i*this.count),i,this.count,Fp,Ki));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var ia=class extends Cr{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new qt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},I0=new Ue,vp=new yh,rh=new us,sh=new O,dl=class extends dn{constructor(t=new kn,e=new ia){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),rh.copy(n.boundingSphere),rh.applyMatrix4(i),rh.radius+=s,t.ray.intersectsSphere(rh)===!1)return;I0.copy(i).invert(),vp.copy(t.ray).applyMatrix4(I0);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=d,_=f;g<_;g++){let m=c.getX(g);sh.fromBufferAttribute(u,m),D0(sh,m,l,i,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,_=f;g<_;g++)sh.fromBufferAttribute(u,g),D0(sh,g,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function D0(r,t,e,n,i,s,o){let a=vp.distanceSqToPoint(r);if(a<e){let l=new O;vp.closestPointToPoint(r,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Nh=class extends li{constructor(t,e,n,i,s,o,a,l,c){super(t,e,n,i,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Mp=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),i=0,s=n.length,o;e?o=e:o=t*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(s-1);let h=n[i],d=n[i+1]-h,f=(o-h)/d;return(i+f)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);let o=this.getPoint(i),a=this.getPoint(s),l=e||(o.isVector2?new he:new O);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new O,i=[],s=[],o=[],a=new O,l=new Ue;for(let f=0;f<=t;f++){let g=f/t;i[f]=this.getTangentAt(g,new O)}s[0]=new O,o[0]=new O;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),o[0].crossVectors(i[0],s[0]);for(let f=1;f<=t;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(On(i[f-1].dot(i[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(i[f],s[f])}if(e===!0){let f=Math.acos(On(s[0].dot(s[t]),-1,1));f/=t,i[0].dot(a.crossVectors(s[0],s[t]))>0&&(f=-f);for(let g=1;g<=t;g++)s[g].applyMatrix4(l.makeRotationAxis(i[g],f*g)),o[g].crossVectors(i[g],s[g])}return{tangents:i,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}};function Hp(){let r=0,t=0,e=0,n=0;function i(s,o,a,l){r=s,t=a,e=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){i(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,h,u){let d=(o-s)/c-(a-s)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,i(o,a,d,f)},calc:function(s){let o=s*s,a=o*s;return r+t*s+e*o+n*a}}}var oh=new O,cd=new Hp,hd=new Hp,ud=new Hp,pl=class extends Mp{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new O){let n=e,i=this.points,s=i.length,o=(s-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%s]:(oh.subVectors(i[0],i[1]).add(i[0]),c=oh);let u=i[a%s],d=i[(a+1)%s];if(this.closed||a+2<s?h=i[(a+2)%s]:(oh.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=oh),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),cd.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,_,m),hd.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,_,m),ud.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(cd.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),hd.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),ud.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(cd.calc(l),hd.calc(l),ud.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new O().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};var Oh=class r extends kn{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let s=[],o=[],a=[],l=[],c=new O,h=new he;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*i;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Je(o,3)),this.setAttribute("normal",new Je(a,3)),this.setAttribute("uv",new Je(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.segments,t.thetaStart,t.thetaLength)}},$s=class r extends kn{constructor(t=1,e=1,n=1,i=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),s=Math.floor(s);let h=[],u=[],d=[],f=[],g=0,_=[],m=n/2,p=0;b(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Je(u,3)),this.setAttribute("normal",new Je(d,3)),this.setAttribute("uv",new Je(f,2));function b(){let x=new O,A=new O,E=0,T=(e-t)/n;for(let P=0;P<=s;P++){let M=[],y=P/s,I=y*(e-t)+t;for(let L=0;L<=i;L++){let k=L/i,z=k*l+a,Z=Math.sin(z),B=Math.cos(z);A.x=I*Z,A.y=-y*n+m,A.z=I*B,u.push(A.x,A.y,A.z),x.set(Z,T,B).normalize(),d.push(x.x,x.y,x.z),f.push(k,1-y),M.push(g++)}_.push(M)}for(let P=0;P<i;P++)for(let M=0;M<s;M++){let y=_[M][P],I=_[M+1][P],L=_[M+1][P+1],k=_[M][P+1];(t>0||M!==0)&&(h.push(y,I,k),E+=3),(e>0||M!==s-1)&&(h.push(I,L,k),E+=3)}c.addGroup(p,E,0),p+=E}function v(x){let A=g,E=new he,T=new O,P=0,M=x===!0?t:e,y=x===!0?1:-1;for(let L=1;L<=i;L++)u.push(0,m*y,0),d.push(0,y,0),f.push(.5,.5),g++;let I=g;for(let L=0;L<=i;L++){let z=L/i*l+a,Z=Math.cos(z),B=Math.sin(z);T.x=M*B,T.y=m*y,T.z=M*Z,u.push(T.x,T.y,T.z),d.push(0,y,0),E.x=Z*.5+.5,E.y=B*.5*y+.5,f.push(E.x,E.y),g++}for(let L=0;L<i;L++){let k=A+L,z=I+L;x===!0?h.push(z,z+1,k):h.push(z+1,z,k),P+=3}c.addGroup(p,P,x===!0?1:2),p+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Zs=class r extends $s{constructor(t=1,e=1,n=32,i=1,s=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,s,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(t){return new r(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var fs=class r extends kn{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new O,d=new O,f=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){let b=[],v=p/n,x=0;p===0&&o===0?x=.5/e:p===n&&l===Math.PI&&(x=-.5/e);for(let A=0;A<=e;A++){let E=A/e;u.x=-t*Math.cos(i+E*s)*Math.sin(o+v*a),u.y=t*Math.cos(o+v*a),u.z=t*Math.sin(i+E*s)*Math.sin(o+v*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(E+x,1-v),b.push(c++)}h.push(b)}for(let p=0;p<n;p++)for(let b=0;b<e;b++){let v=h[p][b+1],x=h[p][b],A=h[p+1][b],E=h[p+1][b+1];(p!==0||o>0)&&f.push(v,x,E),(p!==n-1||l<Math.PI)&&f.push(x,A,E)}this.setIndex(f),this.setAttribute("position",new Je(g,3)),this.setAttribute("normal",new Je(_,3)),this.setAttribute("uv",new Je(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var yn=class extends Cr{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new qt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$0,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function ah(r,t,e){return!r||!e&&r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function BT(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}var ra=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=e[--n-1],t>=s)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let o=0;o!==i;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},bp=class extends ra{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:D_,endingEnd:D_}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,o=t+1,a=i[s],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case L_:s=t,a=2*e-n;break;case U_:s=i.length-2,a=e+i[s]-i[s+1];break;default:s=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case L_:o=t,l=2*n-e;break;case U_:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-e)/(i-e),_=g*g,m=_*g,p=-d*m+2*d*_-d*g,b=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*g+1,v=(-1-f)*m+(1.5+f)*_+.5*g,x=f*m-f*_;for(let A=0;A!==a;++A)s[A]=p*o[h+A]+b*o[c+A]+v*o[l+A]+x*o[u+A];return s}},Sp=class extends ra{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(i-e),u=1-h;for(let d=0;d!==a;++d)s[d]=o[c+d]*u+o[l+d]*h;return s}},wp=class extends ra{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},ki=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ah(e,this.TimeBufferType),this.values=ah(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ah(t.times,Array),values:ah(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new wp(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Sp(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new bp(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ph:e=this.InterpolantFactoryMethodDiscrete;break;case jd:e=this.InterpolantFactoryMethodLinear;break;case Lf:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ph;case this.InterpolantFactoryMethodLinear:return jd;case this.InterpolantFactoryMethodSmooth:return Lf}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,s=0,o=i-1;for(;s!==i&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&BT(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Lf,s=t.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(i)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let _=e[u+g];if(_!==e[d+g]||_!==e[f+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(s>0){t[o]=t[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};ki.prototype.TimeBufferType=Float32Array;ki.prototype.ValueBufferType=Float32Array;ki.prototype.DefaultInterpolation=jd;var Js=class extends ki{constructor(t,e,n){super(t,e,n)}};Js.prototype.ValueTypeName="bool";Js.prototype.ValueBufferType=Array;Js.prototype.DefaultInterpolation=ph;Js.prototype.InterpolantFactoryMethodLinear=void 0;Js.prototype.InterpolantFactoryMethodSmooth=void 0;var Tp=class extends ki{};Tp.prototype.ValueTypeName="color";var Ep=class extends ki{};Ep.prototype.ValueTypeName="number";var Ap=class extends ra{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let h=c+a;c!==h;c+=4)hs.slerpFlat(s,0,o,c-a,o,c,l);return s}},Fh=class extends ki{InterpolantFactoryMethodLinear(t){return new Ap(this.times,this.values,this.getValueSize(),t)}};Fh.prototype.ValueTypeName="quaternion";Fh.prototype.InterpolantFactoryMethodSmooth=void 0;var Ks=class extends ki{constructor(t,e,n){super(t,e,n)}};Ks.prototype.ValueTypeName="string";Ks.prototype.ValueBufferType=Array;Ks.prototype.DefaultInterpolation=ph;Ks.prototype.InterpolantFactoryMethodLinear=void 0;Ks.prototype.InterpolantFactoryMethodSmooth=void 0;var Cp=class extends ki{};Cp.prototype.ValueTypeName="vector";var Rp=class{constructor(t,e,n){let i=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,s===!1&&i.onStart!==void 0&&i.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},kT=new Rp,Pp=class{constructor(t){this.manager=t!==void 0?t:kT,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Pp.DEFAULT_MATERIAL_NAME="__DEFAULT";var ml=class extends dn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new qt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Bh=class extends ml{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},fd=new Ue,L0=new O,U0=new O,kh=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new he(512,512),this.map=null,this.mapPass=null,this.matrix=new Ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ul,this._frameExtents=new he(1,1),this._viewportCount=1,this._viewports=[new Le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;L0.setFromMatrixPosition(t.matrixWorld),e.position.copy(L0),U0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(U0),e.updateMatrixWorld(),fd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(fd),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(fd)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var N0=new Ue,ol=new O,dd=new O,Ip=class extends kh{constructor(){super(new Fn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new he(4,2),this._viewportCount=6,this._viewports=[new Le(2,1,1,1),new Le(0,1,1,1),new Le(3,1,1,1),new Le(1,1,1,1),new Le(3,0,1,1),new Le(1,0,1,1)],this._cubeDirections=[new O(1,0,0),new O(-1,0,0),new O(0,0,1),new O(0,0,-1),new O(0,1,0),new O(0,-1,0)],this._cubeUps=[new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,0,1),new O(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,i=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),ol.setFromMatrixPosition(t.matrixWorld),n.position.copy(ol),dd.copy(n.position),dd.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(dd),n.updateMatrixWorld(),i.makeTranslation(-ol.x,-ol.y,-ol.z),N0.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(N0)}},zh=class extends ml{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Ip}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Dp=class extends kh{constructor(){super(new Eh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},gl=class extends ml{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.target=new dn,this.shadow=new Dp}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Gp="\\[\\]\\.:\\/",zT=new RegExp("["+Gp+"]","g"),Wp="[^"+Gp+"]",VT="[^"+Gp.replace("\\.","")+"]",HT=/((?:WC+[\/:])*)/.source.replace("WC",Wp),GT=/(WCOD+)?/.source.replace("WCOD",VT),WT=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Wp),XT=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Wp),YT=new RegExp("^"+HT+GT+WT+XT+"$"),qT=["material","materials","bones","map"],Lp=class{constructor(t,e,n){let i=n||Ge.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ge=class r{constructor(t,e,n){this.path=e,this.parsedPath=n||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,n):new r(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(zT,"")}static parseTrackName(t){let e=YT.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);qT.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[i];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ge.Composite=Lp;Ge.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ge.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ge.prototype.GetterByBindingType=[Ge.prototype._getValue_direct,Ge.prototype._getValue_array,Ge.prototype._getValue_arrayElement,Ge.prototype._getValue_toArray];Ge.prototype.SetterByBindingTypeAndVersioning=[[Ge.prototype._setValue_direct,Ge.prototype._setValue_direct_setNeedsUpdate,Ge.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_array,Ge.prototype._setValue_array_setNeedsUpdate,Ge.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_arrayElement,Ge.prototype._setValue_arrayElement_setNeedsUpdate,Ge.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_fromArray,Ge.prototype._setValue_fromArray_setNeedsUpdate,Ge.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ME=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Qs=84,tr=(r,t=0,e=1)=>Math.min(e,Math.max(t,r)),ge=(r,t,e)=>r+(t-r)*e,Ke=(r,t,e)=>{let n=tr((e-r)/(t-r));return n*n*(3-2*n)},We=(r,t)=>{let e=Math.sin(r*127.1+t*311.7)*43758.5453;return e-Math.floor(e)};function Wh(r,t){let e=Math.floor(r),n=Math.floor(t),i=r-e,s=t-n,o=i*i*(3-2*i),a=s*s*(3-2*s);return ge(ge(We(e,n),We(e+1,n),o),ge(We(e,n+1),We(e+1,n+1),o),a)}var sx=(r,t)=>{let e=0,n=.55,i=1;for(let s=0;s<4;s++)e+=n*(1-Math.abs(Wh(r*i+s*17,t*i-s*9)*2-1)),n*=.48,i*=2.05;return e},$T=[[-25,-15,8,9],[-15,-29,9.5,10],[5,-33,7,10],[24,-22,9,10],[33,-4,6,9],[-34,2,6,9]];function ZT(r,t){let e=Math.hypot(r,t),n=tr(1-e/15),i=12.5*Math.pow(n,1.42)+(sx(r*.2+4,t*.2)-.55)*3.9*Ke(0,.22,n)*(1-Ke(.8,1,n));for(let[s,o,a,l]of $T){let c=Math.hypot(r-s,t-o),h=tr(1-c/l);i+=a*Math.pow(h,1.35)+(sx(r*.24,t*.24)-.5)*3*Ke(0,.4,h)}return i+(Wh(r*.32,t*.32)-.5)*.9}var ox=[{top:"#090b14",hor:"#27283c",sun:"#8d9cd6",si:.9,hi:.5,disc:0,stars:1,sy:-6,fog:.0125},{top:"#0d0f1b",hor:"#332f45",sun:"#93a0d6",si:.95,hi:.55,disc:0,stars:1,sy:-5,fog:.016},{top:"#1b2340",hor:"#85606c",sun:"#a7a6d2",si:1.1,hi:.75,disc:.15,stars:.55,sy:-2,fog:.017},{top:"#3b2040",hor:"#d2573f",sun:"#ff9468",si:1.6,hi:.85,disc:.7,stars:.12,sy:1.5,fog:.015},{top:"#7385aa",hor:"#ffc765",sun:"#ffd590",si:2.4,hi:1.15,disc:1,stars:0,sy:9,fog:.01},{top:"#5f9ac6",hor:"#f4e8cb",sun:"#fff2d6",si:2.9,hi:1.5,disc:.5,stars:0,sy:20,fog:.011},{top:"#4f76a3",hor:"#ffd093",sun:"#ffdca6",si:2.7,hi:1.35,disc:1,stars:0,sy:3,fog:.012}].map(r=>({...r,top:new qt(r.top),hor:new qt(r.hor),sun:new qt(r.sun)})),ax=[0,.03,.27,.5,.68,1,1],JT=[[8.5,10.9],[8.6,13.5],[6.2,16.5],[6.8,19.5],[3.4,22.5],[3.8,25.5],[2.6,29.2]];function lx(r,t){let e=matchMedia("(max-width:800px)").matches,n=new Rh({canvas:r,antialias:!e||devicePixelRatio<2,powerPreference:"high-performance"});n.outputColorSpace=oi;let i=new Ih,s=new Fn(42,1,.1,220);i.fog=new Ph("#27283c",.013);let o=e?150:190,a=Qs/o,l=new Float32Array((o+1)*(o+1));for(let Q=0;Q<=o;Q++)for(let ut=0;ut<=o;ut++)l[Q*(o+1)+ut]=ZT(-Qs/2+ut*a,-Qs/2+Q*a);let c=(Q,ut)=>l[tr(ut,0,o)*(o+1)+tr(Q,0,o)],h=(Q,ut)=>{let ft=(Q+Qs/2)/a,Nt=(ut+Qs/2)/a,re=Math.floor(ft),ee=Math.floor(Nt),Ne=ft-re,te=Nt-ee;return ge(ge(c(re,ee),c(re+1,ee),Ne),ge(c(re,ee+1),c(re+1,ee+1),Ne),te)},u=[],d=[],f=new qt("#5c7446"),g=new qt("#83756c"),_=new qt("#574d4c"),m=new qt("#f5f1ea"),p=new qt("#c9932f"),b=new qt,v=new O,x=new O,A=new O,E=new O,T=new O,P=(...Q)=>{v.set(...Q[0]),x.set(...Q[1]),A.set(...Q[2]),E.subVectors(x,v).cross(T.subVectors(A,v)).normalize();let ut=(v.y+x.y+A.y)/3,ft=We(v.x*3.1,v.z*2.7);if(b.copy(f).lerp(g,Ke(1.1,3,ut+(1-E.y)*3+ft*.5)).lerp(_,Ke(.25,.6,1-E.y)*.75),b.lerp(m,Ke(5.6,7.6,ut+ft*1.1)*Ke(.3,.62,E.y)),v.z>13&&Math.hypot(v.x,v.z)>15){let Nt=We(Math.floor((v.x+60+v.z*.25)/5),Math.floor(v.z/4));b.lerp(p,Nt>.32?.8:.12)}b.multiplyScalar(.9+ft*.2);for(let Nt of[v,x,A])u.push(Nt.x,Nt.y,Nt.z),d.push(b.r,b.g,b.b)};for(let Q=0;Q<o;Q++)for(let ut=0;ut<o;ut++){let ft=-Qs/2+ut*a,Nt=-Qs/2+Q*a,re=ft+a,ee=Nt+a,Ne=[ft,c(ut,Q),Nt],te=[re,c(ut+1,Q),Nt],Te=[ft,c(ut,Q+1),ee],sn=[re,c(ut+1,Q+1),ee];P(Ne,Te,te),P(te,Te,sn)}let M=new kn;M.setAttribute("position",new Je(u,3)),M.setAttribute("color",new Je(d,3)),M.computeVertexNormals(),i.add(new Be(M,new yn({vertexColors:!0,flatShading:!0,roughness:.95})));let y=[],I=Q=>Q*Math.PI/180,L=[[13.6,106],[12.2,90],[10.8,76],[9.4,92],[8.2,112],[7,98],[5.7,72],[4.5,78],[3.4,108],[2.2,100],[1,80],[.15,80],[1.4,42],[3.6,30],[6,44],[8.4,34],[10.8,48],[13.8,52]];for(let[Q,ut]of L)y.push(new O(Math.cos(I(ut))*Q,0,Math.sin(I(ut))*Q));let k=new pl(y,!1,"catmullrom",.5),z=11/17,Z=Q=>Q<.68?Q/.68*z:z+(Q-.68)/.32*(1-z),B=(Q,ut)=>(k.getPoint(tr(Z(Q)),ut),ut.y=h(ut.x,ut.z)+.16,ut),J=230,W=new ji(new fs(.052,8,6),new Rr({fog:!1}),J),it=new dn,D=new O;for(let Q=0;Q<J;Q++)B(Q/(J-1),D),it.position.copy(D),it.updateMatrix(),W.setMatrixAt(Q,it.matrix),W.setColorAt(Q,b.set("#8b7a5a"));i.add(W);let mt=e?260:460,At=new ji(new Zs(.19,.74,6),new yn({color:"#34492f",flatShading:!0,roughness:1}),mt),Gt=[];for(let Q=0;Q<90;Q++)Gt.push(B(Q/89,new O));for(let Q=0,ut=0;Q<mt&&ut<9e3;ut++){let ft=We(ut,1)*6.283,Nt=8.5+We(ut,2)*15,re=Math.cos(ft)*Nt,ee=Math.sin(ft)*Nt,Ne=h(re,ee);if(Ne>2.7||ee>11.5&&Math.abs(re-5)<11||Wh(re*.35,ee*.35)<.38||Gt.some(Te=>Math.hypot(Te.x-re,Te.z-ee)<1))continue;let te=.7+We(ut,3)*.9;it.position.set(re,Ne+.3*te,ee),it.scale.setScalar(te),it.rotation.y=ft,it.updateMatrix(),At.setMatrixAt(Q++,it.matrix)}i.add(At);let j=document.createElement("canvas");j.width=j.height=128;let ot=j.getContext("2d"),at=ot.createRadialGradient(64,64,0,64,64,64);at.addColorStop(0,"rgba(255,255,255,1)"),at.addColorStop(.16,"rgba(255,255,255,.62)"),at.addColorStop(.45,"rgba(255,255,255,.14)"),at.addColorStop(1,"rgba(255,255,255,0)"),ot.fillStyle=at,ot.fillRect(0,0,128,128);let rt=new Nh(j),bt=(Q,ut)=>{let ft=new Lh(new fl({map:rt,color:Q,blending:dh,depthWrite:!1,transparent:!0,fog:!1}));return ft.scale.setScalar(ut),i.add(ft),ft},Ct=[.03,.27,.5].map(Q=>{let ut=B(Q,new O),ft=new Be(new Zs(.36,.56,4),new yn({color:"#e0a94a",emissive:"#e8922a",emissiveIntensity:.8,flatShading:!0})),Nt=new O(ut.x+.62,0,ut.z-.05);Nt.y=h(Nt.x,Nt.z),ft.position.set(Nt.x,Nt.y+.22,Nt.z),ft.rotation.y=.5,i.add(ft);let re=bt("#ffae4a",2);return re.position.set(Nt.x,Nt.y+.3,Nt.z+.1),{m:ft,w:re}}),kt=B(.68,new O),H=new yn({color:"#4a2f1c",roughness:1}),q=new Bi,K=new Be(new Tn(.075,1.15,.075),H),R=new Be(new Tn(.6,.075,.075),H);K.position.y=.5,R.position.y=.74,q.add(K,R),q.position.set(kt.x-.02,kt.y-.1,kt.z-.25),i.add(q);let Lt=B(1,new O),Rt=new Bi,G=new Be(new Tn(.95,.6,.75),new yn({color:"#fff4df",flatShading:!0})),vt=new Be(new $s(.001,.82,.5,4),new yn({color:"#8e0019",flatShading:!0})),Qt=new Be(new Tn(.2,.36,.03),new yn({color:"#f6b64a",emissive:"#f6a12a",emissiveIntensity:1}));G.position.y=.3,vt.position.y=.84,vt.rotation.y=Math.PI/4,Qt.position.set(0,.18,.39),Rt.add(G,vt,Qt);let wt=Lt.x+1.15,C=Lt.z-.1;Rt.position.set(wt,h(wt,C)-.06,C),Rt.rotation.y=.5,i.add(Rt);let S=bt("#ffb347",1.8);S.position.set(wt,Rt.position.y+.3,C+.5);let N=new Bi;i.add(N);let nt=new Be(new Oh(150,48),new yn({color:"#8f8b45",roughness:1}));nt.rotation.x=-Math.PI/2,nt.position.y=-.12,i.add(nt);let $=new pl(JT.map(([Q,ut])=>new O(Q,0,ut)),!1,"catmullrom",.5),et=(Q,ut)=>($.getPoint(tr(Q),ut),ut.y=h(ut.x,ut.z)+.16,ut),dt=[];for(let Q=0;Q<70;Q++)dt.push(et(Q/69,new O));let pt=new ji(new fs(.07,8,6),new Rr({color:"#fff6dc",fog:!1}),70);dt.forEach((Q,ut)=>{it.position.copy(Q),it.scale.setScalar(1),it.rotation.set(0,0,0),it.updateMatrix(),pt.setMatrixAt(ut,it.matrix)}),N.add(pt);let _t=e?2400:4600,$t=new ji(new Zs(.045,.7,4),new yn({color:"#ffffff",flatShading:!0,roughness:1}),_t);for(let Q=0,ut=0;Q<_t&&ut<6e4;ut++){let ft=-9+We(ut,21)*27,Nt=12.5+We(ut,22)*13.5;if(dt.some(ee=>Math.abs(ee.x-ft)<.6&&Math.abs(ee.z-Nt)<.6)||Math.hypot(ft-wt,Nt-C)<2||Math.hypot(ft,Nt)<15.4||Wh(ft*.5,Nt*.5)<.3)continue;let re=h(ft,Nt);it.position.set(ft,re+.3,Nt),it.scale.setScalar(.75+We(ut,23)*.6),it.rotation.set((We(ut,24)-.5)*.35,ut,(We(ut,25)-.5)*.35),it.updateMatrix(),$t.setMatrixAt(Q,it.matrix),$t.setColorAt(Q++,b.set("#e2ad45").lerp(_,We(ut,26)*.3))}N.add($t);let ct=[];for(let Q=0;ct.length<24&&Q<4e3;Q++){let ut=We(Q,31)*6.283,ft=Math.sqrt(We(Q,32)),Nt=3+Math.cos(ut)*ft*13,re=31.5+Math.sin(ut)*ft*5.2;Math.hypot(Nt-2.6,re-31.4)<2.6||ct.some(ee=>Math.hypot(ee.x-Nt,ee.z-re)<1.9)||dt.some(ee=>Math.hypot(ee.x-Nt,ee.z-re)<1)||ct.push(new O(Nt,h(Nt,re)-.05,re))}let gt=new ji(new Tn(1,.66,.8),new yn({color:"#fff3dd",flatShading:!0}),24),Xt=new ji(new $s(.001,.88,.55,4),new yn({color:"#ffffff",flatShading:!0}),24),Ht=new ji(new Tn(.24,.26,.84),new yn({color:"#6b5335",emissive:"#ffb13d",emissiveIntensity:0}),24);ct.forEach((Q,ut)=>{let ft=1+We(ut,33)*.5,Nt=(We(ut,34)-.5)*.9,re=(ee,Ne,te)=>{it.position.set(Q.x,Q.y+Ne*ft,Q.z),it.scale.setScalar(ft),it.rotation.set(0,te,0),it.updateMatrix(),ee.setMatrixAt(ut,it.matrix)};re(gt,.33,Nt),re(Xt,.93,Nt+Math.PI/4),re(Ht,.3,Nt),Xt.setColorAt(ut,b.set(ut%3?"#8e0019":"#4a3826"))}),N.add(gt,Xt,Ht);let Pt=new Bi,se=new yn({color:"#fffaf0",flatShading:!0}),Zt=new yn({color:"#4a3826",flatShading:!0}),ae=(Q,ut,ft,Nt,re,ee=0)=>{let Ne=new Be(Q,ut);return Ne.position.set(ft,Nt,re),Ne.rotation.y=ee,Pt.add(Ne),Ne};ae(new Tn(1.5,1.2,2.4),se,0,.6,.5);let U=ae(new $s(.95,.95,2.5,3),Zt,0,1.45,.5);U.rotation.set(Math.PI/2,Math.PI,0),U.scale.set(1,1,.8),ae(new Tn(.72,2.1,.72),se,0,1.05,-.9),ae(new Zs(.6,1.5,4),Zt,0,2.85,-.9,Math.PI/4),ae(new Tn(.07,.7,.07),Zt,0,3.85,-.9),ae(new Tn(.4,.07,.07),Zt,0,3.95,-.9);let St=ae(new Tn(.34,.62,.04),new yn({color:"#8a5a1c",emissive:"#ffb13d",emissiveIntensity:.8}),0,.32,-1.28);Pt.position.set(2.6,h(2.6,31.4)-.05,31.4),Pt.scale.setScalar(1.25),N.add(Pt);let tt=ct.map(()=>bt("#ffcf7a",.9)),st=ct.map(Q=>{let ut=bt("#ffb347",2.2);return ut.position.set(Q.x,Q.y+.5,Q.z-.6),ut}),yt=bt("#ffc978",4);yt.position.set(2.6,Pt.position.y+1,29.6);let xt=new O,zt=new O,me=new zh("#ffb85c",12,7,1.7),Fe=bt("#ffc978",1.5),It=new Be(new fs(.07,12,10),new Rr({color:"#fff3d4",fog:!1}));i.add(me,It);let Ot=bt("#ff5b46",1.5),ne=new Be(new fs(.06,12,10),new Rr({color:"#ffd0c4",fog:!1}));i.add(ne);let Tt=B(.655,new O),jt=new qt("#ff5b46"),Bt=new qt("#ffc978"),Wt={top:{value:new qt},hor:{value:new qt},sun:{value:new qt},dir:{value:new O},disc:{value:0}},Ve=new Be(new fs(160,32,20),new Ei({side:Bn,depthWrite:!1,fog:!1,uniforms:Wt,vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform vec3 top,hor,sun,dir;uniform float disc;varying vec3 d;void main(){vec3 n=normalize(d);float h=smoothstep(-.02,.55,n.y);vec3 c=mix(hor,top,h);float s=max(dot(n,normalize(dir)),0.);c+=sun*disc*(pow(s,7.)*.22+pow(s,60.)*.45+smoothstep(.9975,.9986,s)*.9);gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`}));i.add(Ve);let le=[];for(let Q=0;Q<900;Q++){let ut=We(Q,7)*6.283,ft=.04+We(Q,8)*.96,Nt=Math.sqrt(1-ft*ft*.98);le.push(Math.cos(ut)*Nt*140,ft*140,Math.sin(ut)*Nt*140)}let Ae=new kn;Ae.setAttribute("position",new Je(le,3));let Xe=new dl(Ae,new ia({color:"#fff6e3",size:e?2.6:2,sizeAttenuation:!1,transparent:!0,fog:!1,depthWrite:!1}));i.add(Xe);let we=420,Me=new Float32Array(we*3);for(let Q=0;Q<we*3;Q++)Me[Q]=We(Q,5)*14;let xe=new kn;xe.setAttribute("position",new Je(Me,3));let cn=new dl(xe,new ia({color:"#ffffff",size:.055,map:rt,transparent:!0,depthWrite:!1}));i.add(cn);let Ce=new Bh("#ffffff","#54483c",.5),rn=new gl("#ffffff",1),w=new gl("#aeb4e0",.3);w.position.set(-8,7,14),i.add(Ce,rn,w);let F=1,Y=1,X=!0;function V(){F=r.clientWidth||1,Y=r.clientHeight||1,X=F/Y<.95,n.setPixelRatio(Math.min(devicePixelRatio,e?1.75:2)),n.setSize(F,Y,!1),s.aspect=F/Y,s.fov=X?54:42,s.setViewOffset(F,Y,X?0:-F*.2,X?Y*.17:0,F,Y),s.updateProjectionMatrix()}let ht=new O,lt=new O,Mt=new O,Et=new O,Jt=new O,Kt=new O,Ut=new qt,ie=new qt("#ffd27a"),ye=new qt("#8d7c63"),ve=new qt("#fffaf0"),ke=(Q,ut,ft,Nt)=>{B(Q,ht);let re=Math.hypot(ht.x,ht.z)||1,ee=tr(re/2.5),Ne=ge(.12,ht.x/re,ee),te=ge(1,ht.z/re,ee),Te=Ke(4.2,5,ut),sn=1-Math.min(1,Math.abs(ut-4)),vn=ge(6.2,8.5,Te)+sn*1.2+(X?1:0),hn=ge(2.1,1.7,Te)-sn*.9;ft.set(ht.x+Ne*vn,ht.y+hn,ht.z+te*vn),ft.y=Math.max(ft.y,h(ft.x,ft.z)+1.1),Nt.set(ht.x*.86,ht.y+ge(.9,1.7,Te),ht.z*.86)};function Se(Q,ut){let ft=tr(Q)*6,Nt=Math.min(5,Math.floor(ft)),re=ft-Nt,ee=Ke(.12,.88,re),Ne=ge(ax[Nt],ax[Nt+1],ee),te=ox[Nt],Te=ox[Nt+1],sn=Ke(.1,.9,re);Wt.top.value.copy(te.top).lerp(Te.top,sn),Wt.hor.value.copy(te.hor).lerp(Te.hor,sn),Wt.sun.value.copy(te.sun).lerp(Te.sun,sn),Wt.disc.value=ge(te.disc,Te.disc,sn);let vn=ge(te.sy,Te.sy,sn),hn=Ke(4.1,5,ft),Vn=Ke(2,3.2,ft),Ai=Ke(5.12,5.9,ft);Wt.dir.value.set(ge(ge(9,30,hn),20,Ai),vn+3+Math.sin(Ai*Math.PI)*30,ge(-46,46,Ai)),i.fog.color.copy(Wt.hor.value).lerp(Wt.top.value,.22),i.fog.density=ge(te.fog,Te.fog,sn),Ce.intensity=ge(te.hi,Te.hi,sn),Ce.color.copy(Wt.hor.value).lerp(ve,.45),rn.color.copy(Wt.sun.value),rn.intensity=ge(te.si,Te.si,sn),rn.position.set(ge(ge(-10,12,Vn),12,hn),ge(10,8,Vn)+hn*8,ge(ge(8,-4,Vn),14,hn)),w.intensity=ge(.25,.75,Vn),Xe.material.opacity=ge(te.stars,Te.stars,sn),ke(Ne,ft,lt,Mt);let ua=1-Ke(0,.85,ft),Ax=t?0:Math.sin(ut*.12)*1.6;if(ua>0&&(Et.set(Ax,X?5:4.6,X?31:29),Jt.set(0,X?5.2:4.8,0),lt.lerp(Et,ua),Mt.lerp(Jt,ua),lt.y=Math.max(lt.y,h(lt.x,lt.z)+1.1)),N.visible=nt.visible=ft>4.55,Ai>0){zt.subVectors(Mt,lt);let Ye=Math.atan2(zt.x,zt.z),jn=Math.atan2(zt.y,Math.hypot(zt.x,zt.z));Et.set(X?10.4:12.4,5.6,X?7.4:8.2),Jt.set(X?3:2.4,1.2,30),zt.subVectors(Jt,Et);let Ci=Math.atan2(zt.x,zt.z),Dr=Math.atan2(zt.y,Math.hypot(zt.x,zt.z));for(;Ci-Ye>Math.PI;)Ci-=6.28318;for(;Ye-Ci>Math.PI;)Ci+=6.28318;let Lr=ge(Ye,Ci,Ai),qh=ge(jn,Dr,Ai);lt.lerp(Et,Ai),lt.y+=Math.sin(Ai*Math.PI)*2.4,lt.y=Math.max(lt.y,h(lt.x,lt.z)+1.3),Mt.set(lt.x+Math.sin(Lr)*Math.cos(qh)*10,lt.y+Math.sin(qh)*10,lt.z+Math.cos(Lr)*Math.cos(qh)*10)}s.position.copy(lt),t||(s.position.x+=Math.sin(ut*.4)*.06,s.position.y+=Math.sin(ut*.55)*.04),s.lookAt(Mt);let $p=t?1:1+Math.sin(ut*9)*.05+Math.sin(ut*23)*.035,wl=Ke(5.35,6,ft)*.34;wl>0?et(wl,D):B(Ne,D),It.position.copy(D).y+=.1,Fe.position.copy(It.position),Fe.scale.setScalar((1.5+ua*.9)*$p),Fe.material.opacity=ge(1,.55,hn),me.position.set(D.x,D.y+.55,D.z+.25),me.intensity=ge(7.5,3,Vn)*$p;let Tl=Ke(3.55,3.95,ft);wl>0?et(wl,Kt):B(Math.max(.655,Ne-.012),Kt),Kt.x+=.34,Kt.y=h(Kt.x,Kt.z)+.16,Et.copy(Tt).lerp(Kt,Tl),ne.position.copy(Et).y+=.1,Ot.position.copy(ne.position),Ut.copy(jt).lerp(Bt,Tl),Ot.material.color.copy(Ut);let Cx=t?.8:.55+.45*Math.pow(.5+.5*Math.sin(ut*2.1),2);Ot.material.opacity=ge(Cx,ge(1,.55,hn),Tl),Ot.scale.setScalar(ge(1.1+ua*1.9,1.35,Tl));let Zp=Ne*(J-1)+2;for(let Ye=0;Ye<J;Ye++)b.copy(ye).lerp(ve,Vn*.5).lerp(Ye<=Zp?hn>.5?ve:ie:b,Ye<=Zp?1:0),W.setColorAt(Ye,b);if(W.instanceColor.needsUpdate=!0,Ct.forEach((Ye,jn)=>{Ye.w.material.opacity=(1-Ke(3,4.2,ft))*(t?.8:.72+Math.sin(ut*3+jn*2)*.1),Ye.m.material.emissiveIntensity=ge(.85,.1,Ke(2.8,4.2,ft))}),S.material.opacity=.5+.3*(1-hn),ft>5){let Ye=Ke(5.45,6,ft);ct.forEach((jn,Ci)=>{let Dr=tr(Ye*1.9-.15-We(Ci,41)*.75),Lr=Dr*Dr*(3-2*Dr);et(.34*(1-Lr)+Lr,xt),xt.lerp(jn,Lr*Lr),xt.y=Math.max(xt.y,h(xt.x,xt.z))+.35+Math.sin(Lr*Math.PI)*.9,tt[Ci].position.copy(xt),tt[Ci].material.opacity=Dr>0&&Dr<1?1:0,st[Ci].material.opacity=Ke(.9,1,Dr)*(t?.8:.72+Math.sin(ut*2+Ci)*.1)}),Ht.material.emissiveIntensity=ge(.1,1.5,Ke(.5,1,Ye)),yt.material.opacity=.25+Ye*.5}else tt.forEach(Ye=>Ye.material.opacity=0),st.forEach(Ye=>Ye.material.opacity=0),yt.material.opacity=0;if(cn.visible=!t&&ft>1.3&&ft<4.6,cn.visible){cn.material.opacity=Math.min(Ke(1.3,2,ft),1-Ke(4,4.6,ft))*.8;let Ye=xe.attributes.position;for(let jn=0;jn<we;jn++)Ye.setXYZ(jn,(Me[jn*3]+ut*.7+Math.sin(ut+jn)*.15)%14,14-(Me[jn*3+1]+ut*(.5+We(jn,9)*.4))%14,Me[jn*3+2]);Ye.needsUpdate=!0,cn.position.set(s.position.x-7,s.position.y-7,s.position.z-13)}Ve.position.copy(s.position),Xe.position.copy(s.position),n.render(i,s)}return V(),{draw:Se,resize:V}}var KT=[.3,.36,.62,.85,.42,.14,.1],QT=[.5,.52,.56,.62,.8,.66,.78];function cx(r){let t=r.createGain(),e=r.createGain();t.gain.value=0,e.connect(t).connect(r.destination);let n=r.sampleRate*4,i=r.createBuffer(2,n,r.sampleRate);for(let f=0;f<2;f++){let g=i.getChannelData(f),_=0;for(let m=0;m<n;m++)_=(_+.03*(Math.random()*2-1))/1.03,g[m]=_*3.2;for(let m=0;m<9e3;m++){let p=m/9e3;g[m]=g[m]*p+g[n-9e3+m]*(1-p)}}let s=r.createBufferSource();s.buffer=i,s.loop=!0,s.loopEnd=(n-9e3)/r.sampleRate;let o=r.createBiquadFilter();o.type="bandpass",o.frequency.value=420,o.Q.value=.7;let a=r.createGain();a.gain.value=.2;let l=r.createOscillator(),c=r.createGain(),h=r.createGain();l.frequency.value=.09,c.gain.value=.07,h.gain.value=170,l.connect(c).connect(a.gain),l.connect(h).connect(o.frequency),s.connect(o).connect(a).connect(e),s.start(),l.start();let u=new Audio("/climb/summit-swell.m4a");u.loop=!0,u.preload="auto";let d=r.createGain();return d.gain.value=.5,r.createMediaElementSource(u).connect(d).connect(e),{song:u,set(f){let g=Math.round(f),_=r.currentTime;a.gain.setTargetAtTime(KT[g]*.7,_,1.6),d.gain.setTargetAtTime(QT[g],_,1.8)},play(){u.play().catch(()=>{})},pause(){u.pause()},fade(f,g=1.5){t.gain.cancelScheduledValues(r.currentTime),t.gain.setTargetAtTime(f,r.currentTime,g/3)},quiet(f){e.gain.setTargetAtTime(f?.45:1,r.currentTime,.5)}}}var Yt=(r,t=document)=>t.querySelector(r),zn=(r,t=document)=>[...t.querySelectorAll(r)],hx=r=>{try{return JSON.parse(localStorage.getItem(r)||"{}")}catch{return{}}},xl=(r,t)=>`<p class="verse">${r} <cite>${t}</cite></p>`,ux=r=>`<div class="checks">${r.map(t=>`<label><input type="checkbox">${t}</label>`).join("")}</div>`,fx='<p class="fine">Your notes are saved only on this device. <button type="button" class="link erase">Erase my notes</button></p><p class="fine">In danger now, call 911. In crisis in the U.S., call or text 988.</p>',dx=(r,t,e,n)=>{let i=document.createElement("dialog");return i.id=r,i.className="lesson",i.setAttribute("aria-labelledby",r+"T"),i.innerHTML=`<div class="sheet"><header><div class="bar"><h2 id="${r}T">${t}</h2><button class="x" type="button" data-close aria-label="Close ${t}"></button></div><nav class="tabs" aria-label="Steps in ${t}"><i class="line"><b></b></i>${e.map(s=>`<button type="button">${s}</button>`).join("")}</nav></header><div class="view">${n.map(([s,o])=>`<section class="pane"><div>${s}</div><div>${o}</div></section>`).join("")}</div><footer><button class="btn ink back" type="button">Back</button><button class="btn red next" type="button">Next</button></footer></div>`,document.body.append(i),i},js=(r,t,e="")=>`<label>${t}<input data-n="${r}" autocomplete="off" placeholder="${e}"></label>`,Xp=(r,t,e=3)=>`<label>${t}<textarea data-n="${r}" rows="${e}"></textarea></label>`,Pr=r=>String(r).padStart(2,"0");function px(r,t){let e=o=>`${o.getFullYear()}${Pr(o.getMonth()+1)}${Pr(o.getDate())}`,n=new Date().toISOString().replace(/[-:]|\.\d+/g,""),i=r.map((o,a)=>["BEGIN:VEVENT",`UID:${Date.now()}-${a}@outwardnow.com`,`DTSTAMP:${n}`,...o.time?[`DTSTART:${e(o.at)}T${Pr(o.at.getHours())}${Pr(o.at.getMinutes())}00`,"DURATION:PT1H"]:[`DTSTART;VALUE=DATE:${e(o.at)}`],`SUMMARY:${o.title}`,`DESCRIPTION:${o.note}`,"END:VEVENT"].join(`\r
`)).join(`\r
`),s=document.createElement("a");s.href=URL.createObjectURL(new Blob([`BEGIN:VCALENDAR\r
VERSION:2.0\r
PRODID:-//OutwardNow//Rescue Climb//EN\r
${i}\r
END:VCALENDAR\r
`],{type:"text/calendar"})),s.download=t,document.body.append(s),s.click(),s.remove(),setTimeout(()=>URL.revokeObjectURL(s.href),4e3)}function mx({pop:r,shut:t,go:e,still:n}){let i=null,s=Yt("#reveal");function o(H){Yt(".rv > p",s).textContent=H.from,Yt("#rvT").textContent=H.say;let q=document.createElement("cite");q.textContent=H.ref,Yt(".rv .verse").replaceChildren(H.verse+" ",q),Yt("#onward").textContent=H.go,Yt(".rv [data-close]").textContent=H.stay,i=H.then,r("reveal")}Yt("#onward").onclick=()=>t("reveal",i);function a(H){let q=Yt("#"+H.id),K={step:0,notes:{},done:[],...hx(H.key)};K.notes||(K.notes={}),K.done||(K.done=[]);let R=()=>{try{localStorage.setItem(H.key,JSON.stringify(K))}catch{}},Lt=zn(".pane",q),Rt=zn(".tabs button",q),G=zn(".checks input",q),vt=Yt(".again",q),Qt=zn("[data-n]",q),wt={d:q,mem:K,save:R,fields:Qt},C=-1,S=()=>G.every($=>$.checked);function N($,et){if($===C||$<0||$>3)return;let dt=$>C?1:-1,pt=Lt[C],_t=Lt[$];C=K.step=$,R(),Lt.forEach($t=>{Vt.killTweensOf($t),$t!==pt&&$t!==_t&&Vt.set($t,{autoAlpha:0})}),_t.scrollTop=0,pt&&!et?(Vt.to(pt,{xPercent:-28*dt,autoAlpha:0,duration:.45,ease:"power3.inOut"}),Vt.fromTo(_t,{xPercent:100*dt,autoAlpha:1},{xPercent:0,duration:.6,ease:"power3.inOut"}),Vt.fromTo(zn(":scope > div > *",_t),{y:24,opacity:0},{y:0,opacity:1,duration:.55,delay:.28,stagger:.045,ease:"power2.out",clearProps:"transform,opacity"})):(pt&&Vt.set(pt,{autoAlpha:0}),Vt.set(_t,{autoAlpha:1,xPercent:0})),Vt.to(Yt(".tabs b",q),{scaleX:($+1)/4,duration:et?0:.6,ease:"power3.inOut"}),Rt.forEach(($t,ct)=>ct===$?$t.setAttribute("aria-current","step"):$t.removeAttribute("aria-current")),Yt(".back",q).hidden=$===0,Yt(".next",q).textContent=$<3?"Next: "+H.names[$+1]:"Done for now",H.enter&&H.enter($,wt)}Rt.forEach(($,et)=>$.onclick=()=>N(et)),Yt(".back",q).onclick=()=>N(C-1),Yt(".next",q).onclick=()=>C<3?N(C+1):t(H.id),Qt.forEach($=>{$.value=K.notes[$.dataset.n]||"",$.addEventListener("input",()=>{K.notes[$.dataset.n]=$.value,R(),H.typed&&H.typed($.dataset.n,wt)})}),G.forEach(($,et)=>{$.checked=!!K.done[et],$.onchange=()=>{K.done[et]=$.checked,R(),vt.hidden=!S(),S()&&setTimeout(()=>o(H.reveal),450)}}),vt.hidden=!S(),vt.onclick=()=>o(H.reveal);let nt=0;return Yt(".erase",q).onclick=$=>{let et=$.target;if(!nt){nt=1,et.textContent="Tap again to erase",setTimeout(()=>{nt=0,et.textContent.startsWith("Tap")&&(et.textContent="Erase my notes")},4e3);return}nt=0,Object.assign(K,{step:3,notes:{},done:[]}),H.wipe&&H.wipe(wt);try{localStorage.removeItem(H.key)}catch{}Qt.forEach(dt=>dt.value=""),G.forEach(dt=>dt.checked=!1),vt.hidden=!0,H.typed&&Qt.forEach(dt=>H.typed(dt.dataset.n,wt)),et.textContent="Erased"},wt.to=N,wt.open=()=>{r(H.id);let $=K.step||0;C=-1,N($,!0)},H.ready&&H.ready(wt),wt}let l=H=>H.trim().split(/\s+/).map(q=>q[0]).slice(0,2).join("").toUpperCase(),c=null;function h(H,q){let K=H.notes.e||"",R=!!K.trim();Yt("#pn").textContent=R?l(K):"?",!(R===c&&!q)&&(c=R,Vt.to("#pc",{attr:{fill:R?"#8E0019":"#FFFDF8"},duration:.4}),Yt("#pc").style.strokeDasharray=R?"none":"",Yt("#pn").setAttribute("fill",R?"#FFF6E3":"#2A241C"),Vt.killTweensOf("#rope"),R?Vt.timeline().set("#rope",{attr:{d:"M66 58 C130 130 230 130 294 58"}}).fromTo("#rope",{drawSVG:"0%"},{drawSVG:"100%",duration:.8,ease:"power2.inOut"}).to("#rope",{attr:{d:"M66 50 C130 56 230 56 294 50"},duration:1,ease:"elastic.out(1,.35)"}):Vt.set("#rope",{drawSVG:"0% 16%",attr:{d:"M66 58 C130 130 230 130 294 58"}}))}function u(){Vt.fromTo(".flock i:not(.one)",{scale:0},{scale:1,duration:.4,stagger:.006,delay:.5,ease:"back.out(2)"}),Vt.killTweensOf(".flock .one"),Vt.timeline().fromTo(".flock .one",{scale:0},{scale:0,duration:1.5}).to(".flock .one",{scale:1.5,duration:.8,ease:"elastic.out(1,.4)"})}Yt(".flock").innerHTML="<i></i>".repeat(99)+'<i class="one"></i>';let d=["Pride","Resentment","Hurry","Tiredness","Fear","Something else"],f=Yt("#inpack"),g=Yt("#laid"),_=H=>{Yt("#packline").textContent=H.laid.length?"He already knows, and He still called you. Give it to Him now.":"Nobody else sees this. Or just name it to God."},m=a({id:"base",key:"rescue-climb-base",names:["The Call","Heart","Partnership","Camp check"],reveal:{from:"What Base Camp shows you",say:"He came looking for me first.",verse:"\u201CWe love him, because he first loved us.\u201D",ref:"1 John 4:19",go:"Climb on to Camp One",stay:"Stay at Base Camp",then:()=>t("base",()=>e(2))},enter:(H,{mem:q})=>{H===0&&u(),H===2&&h(q,!0)},typed:(H,{mem:q})=>{H==="e"&&h(q)},wipe:({mem:H})=>{H.laid=[],zn("button",g).forEach(q=>{q.setAttribute("aria-pressed",!1),f.append(q)}),_(H)},ready:({mem:H,save:q})=>{H.laid||(H.laid=[]),d.forEach(K=>{let R=document.createElement("button");R.type="button",R.textContent=K;let Lt=()=>{let Rt=H.laid.includes(K);R.setAttribute("aria-pressed",Rt),(Rt?g:f).append(R)};Lt(),R.onclick=()=>{let Rt=Jr.getState(".stones button"),G=H.laid.includes(K);H.laid=G?H.laid.filter(vt=>vt!==K):[...H.laid,K],q(),Lt(),_(H),R.focus({preventScroll:!0}),Jr.from(Rt,{duration:.7,ease:G?"power3.out":"bounce.out",nested:!0,stagger:.015}),G||Vt.fromTo(".pack",{y:0},{y:-7,duration:.22,yoyo:!0,repeat:1,ease:"power2.out"})}}),_(H)}}),p=[["Day 1",1,"Thank them. Ask how they are.","\u201CI\u2019m glad we talked. How are you today?\u201D"],["Day 7",7,"Offer a meal or a good talk.","\u201CWant to grab lunch this week? My treat.\u201D"],["Day 30",30,"Ask if they\u2019d like to keep meeting.","\u201CI\u2019ve loved this. Would you like to keep going?\u201D"]];dx("home","The Way Home",["Home","Story","Days","Check"],[['<h3 class="big">The rescue isn\u2019t over</h3><p>Real rescue teams guard a person on the way down as carefully as they climbed up. Tired legs still have a long way to go.</p>'+xl("\u201CAnd when he hath found it, he layeth it on his shoulders, rejoicing.\u201D","Luke 15:5")+"<p>The shepherd didn\u2019t point at the trail. He carried the sheep home.</p>","<h4>Leave the porch light on</h4>"+'<svg class="porch" viewBox="0 0 360 210" role="img" aria-label="A house at night. The porch light comes on when you write a name."><defs><radialGradient id="pg"><stop offset="0" stop-color="#FFE3A0"/><stop offset=".35" stop-color="#FFC765" stop-opacity=".55"/><stop offset="1" stop-color="#FFC765" stop-opacity="0"/></radialGradient></defs><rect width="360" height="210" rx="14" fill="#17181F"/><g fill="#FFF6E3"><circle cx="40" cy="36" r="1.6"/><circle cx="92" cy="22" r="1.2"/><circle cx="300" cy="30" r="1.6"/><circle cx="334" cy="66" r="1.2"/><circle cx="60" cy="80" r="1.2"/></g><path d="M0 172 C90 156 250 156 360 172 V196 Q360 210 346 210 H14 Q0 210 0 196Z" fill="#25302A"/><path class="lit" d="M168 168 L120 210 H262 L214 168Z" fill="#FFC765" opacity=".0"/><path d="M110 96 L191 40 L272 96Z" fill="#6d1020"/><rect x="122" y="96" width="138" height="74" fill="#5a5248"/><rect class="wall" x="122" y="96" width="138" height="74" fill="#FFE9C2" opacity="0"/><rect x="176" y="118" width="30" height="52" fill="#3a2414"/><rect class="win" x="138" y="116" width="24" height="24" fill="#2b2b30"/><rect class="win" x="220" y="116" width="24" height="24" fill="#2b2b30"/><circle class="halo" cx="191" cy="107" r="70" fill="url(#pg)" opacity="0"/><circle class="bulb" cx="191" cy="107" r="5" fill="#77706a"/></svg>'+js("a","One person to walk home","Initials are fine")+js("b","Who will share a meal with them?")+js("c","Who will sit beside them?")+"<p><b>Ask them first:</b> \u201CWould it help if I introduced you to a couple of friends?\u201D They choose who, when and how much.</p>"],['<h3 class="big">Tell your story</h3>'+xl("\u201CGo home to thy friends, and tell them how great things the Lord hath done for thee\u2026\u201D","Mark 5:19")+"<p>Jesus sent him home with a story. Keep yours to two minutes. Don\u2019t make it bigger than it was. Plain is powerful.</p>",Xp("d","My life before")+Xp("e","How I met Jesus")+Xp("f","What\u2019s different now")+'<p id="len" role="status"></p><button class="btn ink" type="button" id="hear">Put my story together</button>'],['<h3 class="big">Day 1, Day 7, Day 30</h3><p>Big promises fade. Small ones, kept, hold a person steady. Agree together on how to stay in touch.</p><div class="days">'+p.map(([H,,q,K])=>`<div class="day"><button type="button" aria-expanded="false"><b>${H}</b><span>${q}</span></button><div class="more"><p>Try saying: ${K}</p></div></div>`).join("")+"</div>",'<h4>Keep your word</h4><label>When does Day 1 begin?<input type="date" id="start"></label><p id="dates" role="status"></p><button class="btn ink" type="button" id="cal">Add all three to my calendar</button><p class="fine">The reminders say \u201CCheck in with a friend.\u201D No names.</p><p><b>If they\u2019d rather not:</b> \u201COf course. Thank you for telling me. I\u2019m still here if you ever want to talk.\u201D Then mean it, and keep praying.</p>'],['<h3 class="big">Camp check</h3><p>Tick these before you leave the mountain.</p>'+ux(["I have one name on a home team.","I know what I\u2019ll do on Day 1.","I can tell my story in two minutes.","I know who could climb next."])+'<button class="btn ink again" type="button" hidden>See what the Way Home shows you</button>','<h4>For the next climber</h4><div class="note" id="past"></div>'+js("g","Who could start the climb next?","Initials are fine")+fx]]);let v=document.createElement("dialog");v.id="story",v.setAttribute("aria-labelledby","storyT"),v.innerHTML='<div class="card"><button class="x" type="button" data-close aria-label="Close"></button><h2 id="storyT">My story</h2><div id="storyB"></div><div class="timer"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="52" fill="none" stroke="#E6D9BE" stroke-width="9"/><circle id="ring" cx="60" cy="60" r="52" fill="none" stroke="#8E0019" stroke-width="9" stroke-linecap="round" transform="rotate(-90 60 60)"/></svg><b id="clock">2:00</b></div><div class="row"><button class="btn red" type="button" id="prac">Practice out loud</button><button class="btn ink" type="button" id="copy">Copy my story</button></div></div>',document.body.append(v);let x=0,A=120,E=()=>{Yt("#clock").textContent=`${Math.floor(A/60)}:${Pr(A%60)}`,Vt.to("#ring",{drawSVG:`0% ${A/1.2}%`,duration:.5})},T=()=>{clearInterval(x),x=0,Yt("#prac").textContent="Practice out loud"};Yt("#prac").onclick=()=>{if(x){T();return}A=120,E(),Yt("#prac").textContent="Stop",x=setInterval(()=>{A--,E(),A<=0&&(T(),Yt("#prac").textContent="Well done. Again?")},1e3)},v.addEventListener("close",()=>{T(),A=120});let P=H=>["d","e","f"].map(q=>(H.notes[q]||"").trim());Yt("#copy").onclick=async()=>{let H=P(Z.mem).filter(Boolean).join(`

`);try{await navigator.clipboard.writeText(H),Yt("#copy").textContent="Copied"}catch{Yt("#copy").textContent="Hold the text to copy"}setTimeout(()=>Yt("#copy").textContent="Copy my story",2500)};let M=H=>{let q=P(H).join(" ").split(/\s+/).filter(Boolean).length,K=Math.round(q/130*60);Yt("#hear").disabled=!q,Yt("#len").textContent=q?K>120?`About ${Math.floor(K/60)}:${Pr(K%60)} out loud. See what you can leave out.`:`About ${Math.floor(K/60)}:${Pr(K%60)} out loud.`:"A few plain sentences in each is plenty."},y=null,I=(H,q)=>{let K=!!(H.notes.a||"").trim();if(K===y&&!q)return;y=K;let R={duration:K?.9:.4,ease:K?"rough({strength:2,points:8})":"power2.out"};R.ease="power2.out",Vt.to(".porch .halo",{opacity:K?.9:0,...R}),Vt.to(".porch .lit",{opacity:K?.5:0,...R}),Vt.to(".porch .wall",{opacity:K?.75:0,...R}),Vt.to(".porch .bulb",{fill:K?"#FFF3CF":"#77706a",scale:K?1.5:1,transformOrigin:"center",...R}),Vt.to(".porch .win",{fill:K?"#FFC765":"#2b2b30",stagger:.15,delay:K?.35:0,...R})},L=()=>{let H=Yt("#start").value;return H?new Date(H+"T12:00"):new Date},k=(H,q)=>{let K=new Date(H);return K.setDate(K.getDate()+q-1),K},z=()=>{Yt("#dates").textContent=p.map(([H,q])=>`${H}: ${k(L(),q).toLocaleDateString(void 0,{weekday:"short",month:"short",day:"numeric"})}`).join("  \xB7  ")},Z=a({id:"home",key:"rescue-climb-home",names:["Home","Tell your story","The first month","Camp check"],reveal:{from:"What the Way Home shows you",say:"God can use my story to bring someone home.",verse:"\u201CCome and hear, all ye that fear God, and I will declare what he hath done for my soul.\u201D",ref:"Psalm 66:16",go:"Go outward",stay:"Stay a little longer",then:()=>t("home",()=>e(6))},enter:(H,{mem:q})=>{if(H===0&&I(q,!0),H===1&&M(q),H===2&&z(),H===3){let K=(hx("rescue-climb-base").notes||{}).g,R=Yt("#past");R.replaceChildren();let Lt=document.createElement("p");if(Lt.textContent=K?"At Base Camp, you wrote this for today:":"At Base Camp, you can write one sentence for the next climber. It will be waiting for you here.",R.append(Lt),K){let Rt=document.createElement("p");Rt.className="verse",Rt.textContent=K,R.append(Rt)}}},typed:(H,{mem:q})=>{H==="a"&&I(q),"def".includes(H)&&M(q)}}),B=new Date;Yt("#start").value=`${B.getFullYear()}-${Pr(B.getMonth()+1)}-${Pr(B.getDate())}`,Yt("#start").onchange=z,Yt("#cal").onclick=()=>px(p.map(([H,q,K])=>({at:k(L(),q),title:"Check in with a friend",note:`${H}. ${K}`})),"check-ins.ics"),Yt("#hear").onclick=()=>{Yt("#storyB").replaceChildren(...P(Z.mem).filter(Boolean).map(H=>{let q=document.createElement("p");return q.textContent=H,q})),A=120,r("story"),Vt.set("#ring",{drawSVG:"0% 100%"}),E()},zn(".day > button").forEach(H=>H.onclick=()=>{let q=H.getAttribute("aria-expanded")!=="true";zn(".day > button").forEach(K=>{let R=K===H&&q;K.setAttribute("aria-expanded",R),Vt.to(K.nextElementSibling,{height:R?"auto":0,autoAlpha:R?1:0,duration:.45,ease:"power3.inOut"})})}),Vt.set(".day .more",{height:0,autoAlpha:0});let J=[["All of us are lost","\u201CFor all have sinned, and come short of the glory of God.\u201D","Romans 3:23"],["God came looking","\u201C\u2026while we were yet sinners, Christ died for us.\u201D","Romans 5:8"],["Life is a gift","\u201C\u2026the gift of God is eternal life through Jesus Christ our Lord.\u201D","Romans 6:23"],["We believe and say so","\u201C\u2026confess with thy mouth the Lord Jesus, and\u2026 believe in thine heart that God hath raised him from the dead\u2026\u201D","Romans 10:9"],["Anyone can call","\u201CFor whosoever shall call upon the name of the Lord shall be saved.\u201D","Romans 10:13"]],W=[["a","Home",60],["b","Street",105],["c","Work or school",150],["d","Town",195]],it=[[200,140],[305,200],[62,256],[290,372]],D={yes:[["them","Yes, I\u2019d like that."],["you","Share your two-minute story, then the good news. Ask, \u201CWould you like to talk more, or pray together?\u201D Then wait. Let it be quiet."]],later:[["them","Maybe another time."],["you","\u201COf course. Is it all right if I ask you again sometime?\u201D Then talk about their day, and mean it."]],no:[["them","No, thanks."],["you","\u201COf course. Thank you for telling me. I\u2019m still here if you ever want to talk.\u201D You haven\u2019t failed. You loved them."]]};dx("out","OutwardNow",["Look","News","Ask","Go"],[['<h3 class="big">Lift up your eyes</h3>'+xl("\u201CWhen he was come down from the mountain, great multitudes followed him.\u201D","Matthew 8:1")+"<p>The mountain was never the point. People are. Look at the fields God has already put you in.</p>"+xl("\u201CLift up your eyes, and look on the fields; for they are white already to harvest.\u201D","John 4:35"),'<h4>Tap a place. Who comes to mind?</h4><svg class="rings" viewBox="0 0 400 400" aria-hidden="true">'+[...W].reverse().map(([,,H],q)=>`<circle cx="200" cy="200" r="${H}" fill="${["#F8EFD9","#F1DFB3","#E8C983","#DDB056"][q]}"/>`).join("")+'<circle cx="200" cy="200" r="24" fill="#8E0019"/><text x="200" y="205" fill="#FFF6E3">You</text></svg><div class="places">'+W.map(([H,q])=>`<button type="button" data-p="${H}"><i></i><span>${q}</span><em></em></button>`).join("")+'</div><label id="who">At home<input id="whoI" autocomplete="off" placeholder="A name or initials"></label>'],['<h3 class="big">The news we carry</h3><p>You don\u2019t need a speech. Five short verses can hold the whole story. Tap a card to turn it over.</p><p class="fine">Practice until you can say them like news.</p>','<div class="deck" id="deck">'+J.map(([H,q,K],R)=>`<button type="button" class="flip" aria-label="Card ${R+1}: ${H}"><span class="in"><span class="f"><b>${R+1}</b>${H}</span><span class="r"><q>${q}</q><small>${K}</small></span></span></button>`).join("")+'</div><div class="pn"><button type="button" id="dp">Last card</button><span id="dc" role="status">1 of 5</span><button type="button" id="dn">Next card</button></div>'],['<h3 class="big">Ask first</h3><p>Nobody likes a speech they didn\u2019t ask for. So we ask, and we honor the answer.</p>'+xl("\u201CI have planted, Apollos watered; but God gave the increase.\u201D","1 Corinthians 3:6")+"<p>We carry the news. Jesus saves. That takes the weight off you, and off them.</p>",'<h4>Try it. What might they say?</h4><div class="talk" id="talk" role="log"><p class="b you">\u201CWould it be all right if I shared what has given me hope?\u201D</p></div><div class="row answers"><button class="btn ink" type="button" data-t="yes">Yes</button><button class="btn ink" type="button" data-t="later">Not now</button><button class="btn ink" type="button" data-t="no">No, thanks</button></div><p class="fine">Meet in an open, public place. Go in twos (Luke 10:1). Talk with children only alongside their parents.</p>'],['<h3 class="big">One name. One partner. One next step.</h3>'+js("e","One name","Initials are fine")+js("f","One partner who\u2019ll go or pray with me")+js("g","One next step","Coffee, a ride, a seat saved on Sunday")+'<label>The day and time<input type="datetime-local" data-n="h"></label><button class="btn ink" type="button" id="calo">Add it to my calendar</button><p id="calm" class="fine" role="status"></p>',"<h4>Ready to go?</h4>"+ux(["I have one name.","I have one partner.","I have one next step, with a day and time.","I can ask before I share."])+'<button class="btn ink again" type="button" hidden>See what OutwardNow shows you</button>'+fx]]);let mt="a",At=0,Gt={a:"At home",b:"On my street",c:"At work or school",d:"In my town"},j=H=>zn(".places button").forEach(q=>{let K=(H.notes[q.dataset.p]||"").trim();q.classList.toggle("on",!!K),q.setAttribute("aria-pressed",q.dataset.p===mt),Yt("em",q).textContent=K}),ot=(H,q,K)=>{mt=H,Yt("#who").firstChild.textContent=Gt[H];let R=Yt("#whoI");R.value=q.notes[H]||"",j(q);let Lt=W.findIndex(Rt=>Rt[0]===H);Vt.fromTo(zn(".rings circle")[3-Lt],{scale:.93,transformOrigin:"center"},{scale:1,duration:.9,ease:"elastic.out(1,.4)"}),K&&R.focus({preventScroll:!0})},at=zn(".flip"),rt=H=>{at.forEach((q,K)=>{let R=K-At,Lt={xPercent:R<0?-125:0,y:R>0?R*11:0,scale:R>0?1-R*.045:1,rotation:R<0?-9:0,autoAlpha:R<0||R>2?0:1,zIndex:10-K};q.tabIndex=R?-1:0,R&&(q.classList.remove("on"),Vt.set(Yt(".in",q),{rotationY:0})),H?Vt.set(q,Lt):Vt.to(q,{...Lt,duration:.55,ease:"power3.out"})}),Yt("#dc").textContent=`${At+1} of 5`,Yt("#dp").disabled=!At,Yt("#dn").disabled=At===4},bt=H=>{let q=H.classList.toggle("on");Vt.to(Yt(".in",H),{rotationY:q?180:0,duration:.75,ease:"power3.inOut"}),H.setAttribute("aria-label",q?J[At].join(". "):`Card ${At+1}: ${J[At][0]}`)},Ct=H=>{At=Math.min(4,Math.max(0,H)),rt()},kt=a({id:"out",key:"rescue-climb-out",names:["Look","The news","Ask first","Go"],reveal:{from:"What OutwardNow shows you",say:"Now He sends me.",verse:"\u201C\u2026as my Father hath sent me, even so send I you.\u201D",ref:"John 20:21",go:"Start the climb with someone new",stay:"Amen",then:()=>t("out",()=>e(0))},enter:(H,{mem:q})=>{if(H===0&&(ot(mt,q),Vt.fromTo([...zn(".rings circle")].reverse(),{scale:0,transformOrigin:"center"},{scale:1,duration:.9,stagger:.12,delay:.3,ease:"back.out(1.4)"})),H===1&&rt(!0),H===3){let K=Yt("#out [data-n=e]");if(!K.value){let R=["a","b","c","d"].map(Lt=>q.notes[Lt]).find(Boolean);R&&(K.placeholder=`Maybe ${R}?`)}}},typed:(H,{mem:q})=>j(q)});return zn(".places button").forEach(H=>H.onclick=()=>ot(H.dataset.p,kt.mem,!0)),Yt("#whoI").oninput=H=>{kt.mem.notes[mt]=H.target.value,kt.save(),j(kt.mem)},at.forEach((H,q)=>{let K=null,R=!1;H.onclick=()=>{!R&&q===At&&bt(H)},H.onpointerdown=Lt=>{K=Lt.clientX,R=!1},H.onpointermove=Lt=>{K!==null&&Math.abs(Lt.clientX-K)>45&&!R&&(R=!0,Ct(At+(Lt.clientX<K?1:-1)))},H.onpointerup=H.onpointercancel=()=>{K=null,setTimeout(()=>R=!1,0)}}),Yt("#dp").onclick=()=>Ct(At-1),Yt("#dn").onclick=()=>Ct(At+1),zn("[data-t]").forEach(H=>H.onclick=()=>{let q=Yt("#talk");zn(".b",q).slice(1).forEach(K=>K.remove()),zn("[data-t]").forEach(K=>K.setAttribute("aria-pressed",K===H)),D[H.dataset.t].forEach(([K,R],Lt)=>{let Rt=document.createElement("p");Rt.className="b "+K,Rt.textContent=R,q.append(Rt),Vt.fromTo(Rt,{y:22,scale:.92,autoAlpha:0,transformOrigin:K==="you"?"100% 100%":"0% 100%"},{y:0,scale:1,autoAlpha:1,duration:.5,delay:Lt*(n?0:.9),ease:"back.out(1.6)"})})}),Yt("#calo").onclick=()=>{let H=kt.mem.notes.h;if(!H){Yt("#calm").textContent="Choose a day and time first.";return}px([{at:new Date(H),time:!0,title:"One next step",note:"One name. One partner. One next step."}],"one-next-step.ics"),Yt("#calm").textContent="Your calendar file is ready. Open it to save the day."},{base:m,home:Z,out:kt}}Vt.registerPlugin(oe,Ds,Jr,If);oe.config({ignoreMobileResize:!0});var nn=(r,t=document)=>t.querySelector(r),ca=(r,t=document)=>[...t.querySelectorAll(r)],Yh=document.documentElement,ha=matchMedia("(prefers-reduced-motion:reduce)").matches;ha&&(Yh.classList.add("still"),Vt.globalTimeline.timeScale(1e3));var xx=[["Base Camp","C1","Ready your heart. Lay down what weighs you down. Find the one who will climb with you.","Honesty","Who came looking for you","\u201C\u2026go after that which is lost, until he find it?\u201D","Luke 15:4"],["Camp One","C2","Pray first. Learn your tools. Take steady steps. Listen before you speak.","Practice","You never climb alone","\u201C\u2026lo, I am with you alway, even unto the end of the world.\u201D","Matthew 28:20"],["High Camp","C3","Set the route, find the one, and go to them where they are.","Patience","God got there first","\u201CMy Father worketh hitherto, and I work.\u201D","John 5:17"],["The Summit","C4","Stay with them. Care for them. Share Christ.","Courage","What God came to do","\u201C\u2026he humbled himself, and became obedient unto death, even the death of the cross.\u201D","Philippians 2:8"],["The Way Home","C5","Walk them home. Tell your story. Then go back for the next climber.","Faithfulness","Why your story matters","\u201CGo home to thy friends, and tell them how great things the Lord hath done for thee\u2026\u201D","Mark 5:19"],["OutwardNow","C6","Leave the mountain. Take the good news to your home, your street and your town.","Willingness","He sends you now","\u201C\u2026as my Father hath sent me, even so send I you.\u201D","John 20:21"]],yx={0:["base","Begin Base Camp","base-camp-booklet"],4:["home","Begin The Way Home","the-way-home-booklet"],5:["out","Begin OutwardNow","outwardnow-booklet"]},Ir=null,Qn=null,qp=!1,gx=0;function jT(r){qp=r,clearTimeout(gx),r?(Ir||(Ir=new(window.AudioContext||window.webkitAudioContext),Qn=cx(Ir)),Ir.resume(),Qn.set(Math.max(0,vl)),Qn.quiet(Sl>0),Qn.play(),Qn.fade(.9)):Ir&&(Qn.fade(0,.8),gx=setTimeout(()=>{Qn.pause(),Ir.suspend()},1400)),ca("[data-sound]").forEach(t=>{t.setAttribute("aria-pressed",r),t.dataset.sound&&(t.textContent=r?"Sound is on":"Turn sound on")})}document.addEventListener("visibilitychange",()=>{!Ir||!qp||(document.hidden?(Qn.pause(),Ir.suspend()):(Ir.resume(),Qn.play()))});var Xh=nn("#climb"),Yp=ca(".beat"),tE=ca(".camps button"),eE=nn(".rail i"),la=null,aa=0,yl=0,vx=!0,vl=-1,Sl=0;try{la=lx(nn("#mountain"),ha),requestAnimationFrame(()=>Yh.classList.add("ready"))}catch(r){console.warn("3D is not available here",r)}function Mx(r){if(r===vl)return;Qn&&Qn.set(r);let t=Yp[vl],e=Yp[r],n=r>vl?1:-1;vl=r,Yp.forEach(i=>{i!==t&&i!==e&&(Vt.killTweensOf([i,...i.children]),Vt.set(i,{autoAlpha:0}))}),t&&(Vt.killTweensOf([t,...t.children]),Vt.to(t.children,{y:-26*n,autoAlpha:0,duration:.3,stagger:.03,ease:"power2.in"}),Vt.set(t,{autoAlpha:0,delay:.42})),Vt.killTweensOf([e,...e.children]),Vt.set(e,{autoAlpha:1}),Vt.fromTo(e.children,{y:40*n,autoAlpha:0},{y:0,autoAlpha:1,duration:.8,delay:t?.32:.2,stagger:.09,ease:"power3.out"}),tE.forEach(i=>{let s=+i.dataset.go;i.classList.toggle("past",s<r),s===r?i.setAttribute("aria-current","step"):i.removeAttribute("aria-current")})}oe.create({trigger:Xh,start:"top top",end:"bottom bottom",onUpdate:r=>{aa=r.progress,Mx(Math.round(aa*6)),Vt.set(eE,{scaleY:Vt.utils.clamp(0,1,(aa*6-1)/5)})},onRefresh:r=>{aa=r.progress}});oe.create({trigger:Xh,start:"top bottom",end:"bottom top",onToggle:r=>{vx=r.isActive}});Mx(0);var bx=r=>Vt.to(window,{scrollTo:{y:Xh.offsetTop+(Xh.offsetHeight-innerHeight)*r/6,autoKill:!0},duration:ha?0:2.2,ease:"power2.inOut"}),_x=performance.now();Vt.ticker.add(()=>{let r=performance.now(),t=Math.min(.1,(r-_x)/1e3);if(_x=r,!la||!vx||Sl>0||document.hidden)return;let e=ha?Math.round(aa*6)/6:aa;yl=ha?e:yl+(e-yl)*(1-Math.exp(-t*4.5)),la.draw(yl,r/1e3)});la&&new ResizeObserver(()=>{la.resize(),la.draw(yl,performance.now()/1e3)}).observe(nn("#mountain"));oe.create({trigger:".take",start:"top 70px",end:"max",onToggle:r=>nn(".top").classList.toggle("solid",r.isActive)});function nE(r,t){r.open||(r.showModal(),Sl++,Qn&&Qn.quiet(!0),Yh.classList.add("lock"),Vt.fromTo(r,{"--b":0},{"--b":1,duration:.35}),t())}function iE(r,t,e){if(!r.open||r.closing)return;r.closing=!0;let n=()=>{r.closing=!1,r.close(),Sl--,Sl||(Yh.classList.remove("lock"),Qn&&Qn.quiet(!1)),e&&e()};Vt.to(r,{"--b":0,duration:.3}),t(n)}var Sx={camp:{in:()=>Vt.fromTo("#camp .card",{y:innerHeight*.5,autoAlpha:0},{y:0,autoAlpha:1,duration:.6,ease:"power4.out"}),out:r=>Vt.to("#camp .card",{y:innerHeight*.4,autoAlpha:0,duration:.3,ease:"power2.in",onComplete:r})},...Object.fromEntries(["base","home","out"].map(r=>[r,{in:()=>Vt.fromTo(`#${r} .sheet`,{clipPath:"inset(100% 0% 0% 0% round 40px)"},{clipPath:"inset(0% 0% 0% 0% round 0px)",duration:.75,ease:"power4.inOut"}),out:t=>Vt.to(`#${r} .sheet`,{clipPath:"inset(100% 0% 0% 0% round 40px)",duration:.55,ease:"power3.inOut",onComplete:t})}])),story:{in:()=>Vt.fromTo("#story .card",{y:innerHeight*.5,autoAlpha:0},{y:0,autoAlpha:1,duration:.6,ease:"power4.out"}),out:r=>Vt.to("#story .card",{y:innerHeight*.4,autoAlpha:0,duration:.3,ease:"power2.in",onComplete:r})},reveal:{in:()=>{Vt.timeline().fromTo(".rv",{autoAlpha:0},{autoAlpha:1,duration:.5}).fromTo(".sun",{scale:.05,autoAlpha:0},{scale:1,autoAlpha:1,duration:1.8,ease:"power2.out"},.1).fromTo(".rv > :not(.sun)",{y:36,autoAlpha:0},{y:0,autoAlpha:1,duration:.9,stagger:.16,ease:"power3.out"},.45)},out:r=>Vt.to(".rv",{autoAlpha:0,duration:.35,onComplete:r})}},wx=r=>nE(nn("#"+r),Sx[r].in),Ml=(r,t)=>iE(nn("#"+r),Sx[r].out,t),bl=mx({pop:wx,shut:Ml,go:bx,still:ha});ca("dialog").forEach(r=>{r.addEventListener("cancel",t=>{t.preventDefault(),Ml(r.id)}),r.addEventListener("click",t=>{t.target===r&&Ml(r.id)}),ca("[data-close]",r).forEach(t=>t.addEventListener("click",()=>Ml(r.id)))});var Tx=0;function Ex(r){Tx=r;let[t,e,n,i,s,o,a]=xx[r];nn("#campT").textContent=t,nn("#campT").classList.toggle("long",t.length>9),nn("#campI").src=`/climb/img/${e}.webp`,nn("#campD").textContent=n,nn("#campA").textContent=i,nn("#campS").textContent=s;let l=document.createElement("cite");l.textContent=a,nn("#campV").replaceChildren(o,l);let c=nn("#campR"),h=yx[r];if(h){let u=document.createElement("button");u.className="btn red",u.type="button",u.textContent=h[1],u.onclick=()=>Ml("camp",bl[h[0]].open);let d=document.createElement("a");d.className="btn",d.href=`/climb/${h[2]}.pdf`,d.download="",d.textContent="Print booklet",c.replaceChildren(u,d)}else{let u=document.createElement("p");u.textContent="This booklet is being written.",c.replaceChildren(u)}nn('[data-step="-1"]').disabled=r===0,nn('[data-step="1"]').disabled=r===5,nn('[data-step="1"]').textContent=r>2?"Next":"Camp above",nn('[data-step="-1"]').textContent=r>3?"Before this":"Camp below"}ca("[data-step]").forEach(r=>r.onclick=()=>{let t=+r.dataset.step,e=["#campI","#campT","#campD","#camp dl","#campV","#campR"];Vt.timeline().to(e,{y:22*t,autoAlpha:0,duration:.2,ease:"power2.in"}).call(()=>{Ex(Tx+t),nn("#camp .card").scrollTop=0}).fromTo(e,{y:-30*t,autoAlpha:0},{y:0,autoAlpha:1,duration:.45,stagger:.05,ease:"power3.out"})});xx.forEach(([r,t,,,e],n)=>{let i=document.createElement("button");i.type="button",i.dataset.camp=n,i.innerHTML=`<img src="/climb/img/${t}.webp" alt="" width="528" height="816" loading="lazy">${r}<small>${yx[n]?"Ready now":"Coming next"}</small>`,nn("#books").append(i)});oe.create({trigger:"#books",start:"top 88%",once:!0,onEnter:()=>Vt.from("#books button",{y:60,autoAlpha:0,duration:.8,stagger:.09,ease:"power3.out"})});document.addEventListener("click",r=>{if(r.target.closest("[data-sound]"))return jT(!qp);let t=r.target.closest("[data-go],[data-camp],[data-open]");t&&(t.dataset.go?bx(+t.dataset.go):t.dataset.camp?(Ex(+t.dataset.camp),wx("camp")):bl[t.dataset.open].open())});({"#base-camp":bl.base,"#way-home":bl.home,"#outward":bl.out})[location.hash]?.open();
/*! For license information please see climb.js.LEGAL.txt */
