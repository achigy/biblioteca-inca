(function(){const S=document.createElement("link").relList;if(S&&S.supports&&S.supports("modulepreload"))return;for(const O of document.querySelectorAll('link[rel="modulepreload"]'))f(O);new MutationObserver(O=>{for(const j of O)if(j.type==="childList")for(const k of j.addedNodes)k.tagName==="LINK"&&k.rel==="modulepreload"&&f(k)}).observe(document,{childList:!0,subtree:!0});function T(O){const j={};return O.integrity&&(j.integrity=O.integrity),O.referrerPolicy&&(j.referrerPolicy=O.referrerPolicy),O.crossOrigin==="use-credentials"?j.credentials="include":O.crossOrigin==="anonymous"?j.credentials="omit":j.credentials="same-origin",j}function f(O){if(O.ep)return;O.ep=!0;const j=T(O);fetch(O.href,j)}})();function sv(v){return v&&v.__esModule&&Object.prototype.hasOwnProperty.call(v,"default")?v.default:v}var Ts={exports:{}},si={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var f0;function rv(){if(f0)return si;f0=1;var v=Symbol.for("react.transitional.element"),S=Symbol.for("react.fragment");function T(f,O,j){var k=null;if(j!==void 0&&(k=""+j),O.key!==void 0&&(k=""+O.key),"key"in O){j={};for(var Y in O)Y!=="key"&&(j[Y]=O[Y])}else j=O;return O=j.ref,{$$typeof:v,type:f,key:k,ref:O!==void 0?O:null,props:j}}return si.Fragment=S,si.jsx=T,si.jsxs=T,si}var d0;function fv(){return d0||(d0=1,Ts.exports=rv()),Ts.exports}var u=fv(),As={exports:{}},J={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var m0;function dv(){if(m0)return J;m0=1;var v=Symbol.for("react.transitional.element"),S=Symbol.for("react.portal"),T=Symbol.for("react.fragment"),f=Symbol.for("react.strict_mode"),O=Symbol.for("react.profiler"),j=Symbol.for("react.consumer"),k=Symbol.for("react.context"),Y=Symbol.for("react.forward_ref"),Q=Symbol.for("react.suspense"),_e=Symbol.for("react.memo"),U=Symbol.for("react.lazy"),x=Symbol.for("react.activity"),H=Symbol.for("react.view_transition"),be=Symbol.iterator;function ce(d){return d===null||typeof d!="object"?null:(d=be&&d[be]||d["@@iterator"],typeof d=="function"?d:null)}var fe={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},K=Object.assign,Me={};function Ce(d,N,B){this.props=d,this.context=N,this.refs=Me,this.updater=B||fe}Ce.prototype.isReactComponent={},Ce.prototype.setState=function(d,N){if(typeof d!="object"&&typeof d!="function"&&d!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,d,N,"setState")},Ce.prototype.forceUpdate=function(d){this.updater.enqueueForceUpdate(this,d,"forceUpdate")};function na(){}na.prototype=Ce.prototype;function ta(d,N,B){this.props=d,this.context=N,this.refs=Me,this.updater=B||fe}var sa=ta.prototype=new na;sa.constructor=ta,K(sa,Ce.prototype),sa.isPureReactComponent=!0;var Xe=Array.isArray;function C(){}var w={H:null,A:null,T:null,S:null},Ye=Object.prototype.hasOwnProperty;function pe(d,N,B){var q=B.ref;return{$$typeof:v,type:d,key:N,ref:q!==void 0?q:null,props:B}}function Re(d,N){return pe(d.type,N,d.props)}function Ue(d){return typeof d=="object"&&d!==null&&d.$$typeof===v}function ra(d){var N={"=":"=0",":":"=2"};return"$"+d.replace(/[=:]/g,function(B){return N[B]})}var Ve=/\/+/g;function xe(d,N){return typeof d=="object"&&d!==null&&d.key!=null?ra(""+d.key):N.toString(36)}function A(d){switch(d.status){case"fulfilled":return d.value;case"rejected":throw d.reason;default:switch(typeof d.status=="string"?d.then(C,C):(d.status="pending",d.then(function(N){d.status==="pending"&&(d.status="fulfilled",d.value=N)},function(N){d.status==="pending"&&(d.status="rejected",d.reason=N)})),d.status){case"fulfilled":return d.value;case"rejected":throw d.reason}}throw d}function X(d,N,B,q,ie){var ue=typeof d;(ue==="undefined"||ue==="boolean")&&(d=null);var se=!1;if(d===null)se=!0;else switch(ue){case"bigint":case"string":case"number":se=!0;break;case"object":switch(d.$$typeof){case v:case S:se=!0;break;case U:return se=d._init,X(se(d._payload),N,B,q,ie)}}if(se)return ie=ie(d),se=q===""?"."+xe(d,0):q,Xe(ie)?(B="",se!=null&&(B=se.replace(Ve,"$&/")+"/"),X(ie,N,B,"",function(ct){return ct})):ie!=null&&(Ue(ie)&&(ie=Re(ie,B+(ie.key==null||d&&d.key===ie.key?"":(""+ie.key).replace(Ve,"$&/")+"/")+se)),N.push(ie)),1;se=0;var R=q===""?".":q+":";if(Xe(d))for(var Z=0;Z<d.length;Z++)q=d[Z],ue=R+xe(q,Z),se+=X(q,N,B,ue,ie);else if(Z=ce(d),typeof Z=="function")for(d=Z.call(d),Z=0;!(q=d.next()).done;)q=q.value,ue=R+xe(q,Z++),se+=X(q,N,B,ue,ie);else if(ue==="object"){if(typeof d.then=="function")return X(A(d),N,B,q,ie);throw N=String(d),Error("Objects are not valid as a React child (found: "+(N==="[object Object]"?"object with keys {"+Object.keys(d).join(", ")+"}":N)+"). If you meant to render a collection of children, use an array instead.")}return se}function V(d,N,B){if(d==null)return d;var q=[],ie=0;return X(d,q,"","",function(ue){return N.call(B,ue,ie++)}),q}function Se(d){if(d._status===-1){var N=d._result,B=N();B.then(function(q){(d._status===0||d._status===-1)&&(d._status=1,d._result=q,B.status===void 0&&(B.status="fulfilled",B.value=q))},function(q){(d._status===0||d._status===-1)&&(d._status=2,d._result=q,B.status===void 0&&(B.status="rejected",B.reason=q))}),d._status===-1&&(d._status=0,d._result=B)}if(d._status===1)return d._result.default;throw d._result}var de=typeof reportError=="function"?reportError:function(d){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var N=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof d=="object"&&d!==null&&typeof d.message=="string"?String(d.message):String(d),error:d});if(!window.dispatchEvent(N))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",d);return}console.error(d)};function Ba(d){var N=w.T,B={};B.types=N!==null?N.types:null,w.T=B;try{var q=d(),ie=w.S;ie!==null&&ie(B,q),typeof q=="object"&&q!==null&&typeof q.then=="function"&&q.then(C,de)}catch(ue){de(ue)}finally{N!==null&&B.types!==null&&(N.types=B.types),w.T=N}}function it(d){var N=w.T;if(N!==null){var B=N.types;B===null?N.types=[d]:B.indexOf(d)===-1&&B.push(d)}else Ba(it.bind(null,d))}var Wt={map:V,forEach:function(d,N,B){V(d,function(){N.apply(this,arguments)},B)},count:function(d){var N=0;return V(d,function(){N++}),N},toArray:function(d){return V(d,function(N){return N})||[]},only:function(d){if(!Ue(d))throw Error("React.Children.only expected to receive a single React element child.");return d}};return J.Activity=x,J.Children=Wt,J.Component=Ce,J.Fragment=T,J.Profiler=O,J.PureComponent=ta,J.StrictMode=f,J.Suspense=Q,J.ViewTransition=H,J.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=w,J.__COMPILER_RUNTIME={__proto__:null,c:function(d){return w.H.useMemoCache(d)}},J.addTransitionType=it,J.cache=function(d){return function(){return d.apply(null,arguments)}},J.cacheSignal=function(){return null},J.cloneElement=function(d,N,B){if(d==null)throw Error("The argument must be a React element, but you passed "+d+".");var q=K({},d.props),ie=d.key;if(N!=null)for(ue in N.key!==void 0&&(ie=""+N.key),N)!Ye.call(N,ue)||ue==="key"||ue==="__self"||ue==="__source"||ue==="ref"&&N.ref===void 0||(q[ue]=N[ue]);var ue=arguments.length-2;if(ue===1)q.children=B;else if(1<ue){for(var se=Array(ue),R=0;R<ue;R++)se[R]=arguments[R+2];q.children=se}return pe(d.type,ie,q)},J.createContext=function(d){return d={$$typeof:k,_currentValue:d,_currentValue2:d,_threadCount:0,Provider:null,Consumer:null},d.Provider=d,d.Consumer={$$typeof:j,_context:d},d},J.createElement=function(d,N,B){var q,ie={},ue=null;if(N!=null)for(q in N.key!==void 0&&(ue=""+N.key),N)Ye.call(N,q)&&q!=="key"&&q!=="__self"&&q!=="__source"&&(ie[q]=N[q]);var se=arguments.length-2;if(se===1)ie.children=B;else if(1<se){for(var R=Array(se),Z=0;Z<se;Z++)R[Z]=arguments[Z+2];ie.children=R}if(d&&d.defaultProps)for(q in se=d.defaultProps,se)ie[q]===void 0&&(ie[q]=se[q]);return pe(d,ue,ie)},J.createRef=function(){return{current:null}},J.forwardRef=function(d){return{$$typeof:Y,render:d}},J.isValidElement=Ue,J.lazy=function(d){return{$$typeof:U,_payload:{_status:-1,_result:d},_init:Se}},J.memo=function(d,N){return{$$typeof:_e,type:d,compare:N===void 0?null:N}},J.startTransition=Ba,J.unstable_useCacheRefresh=function(){return w.H.useCacheRefresh()},J.use=function(d){return w.H.use(d)},J.useActionState=function(d,N,B){return w.H.useActionState(d,N,B)},J.useCallback=function(d,N){return w.H.useCallback(d,N)},J.useContext=function(d){return w.H.useContext(d)},J.useDebugValue=function(){},J.useDeferredValue=function(d,N){return w.H.useDeferredValue(d,N)},J.useEffect=function(d,N){return w.H.useEffect(d,N)},J.useEffectEvent=function(d){return w.H.useEffectEvent(d)},J.useId=function(){return w.H.useId()},J.useImperativeHandle=function(d,N,B){return w.H.useImperativeHandle(d,N,B)},J.useInsertionEffect=function(d,N){return w.H.useInsertionEffect(d,N)},J.useLayoutEffect=function(d,N){return w.H.useLayoutEffect(d,N)},J.useMemo=function(d,N){return w.H.useMemo(d,N)},J.useOptimistic=function(d,N){return w.H.useOptimistic(d,N)},J.useReducer=function(d,N,B){return w.H.useReducer(d,N,B)},J.useRef=function(d){return w.H.useRef(d)},J.useState=function(d){return w.H.useState(d)},J.useSyncExternalStore=function(d,N,B){return w.H.useSyncExternalStore(d,N,B)},J.useTransition=function(){return w.H.useTransition()},J.version="19.3.1",J}var h0;function Bs(){return h0||(h0=1,As.exports=dv()),As.exports}var I=Bs();const mv=sv(I);var Cs={exports:{}},ri={},Ds={exports:{}},Os={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var g0;function hv(){return g0||(g0=1,(function(v){function S(A,X){var V=A.length;A.push(X);e:for(;0<V;){var Se=V-1>>>1,de=A[Se];if(0<O(de,X))A[Se]=X,A[V]=de,V=Se;else break e}}function T(A){return A.length===0?null:A[0]}function f(A){if(A.length===0)return null;var X=A[0],V=A.pop();if(V!==X){A[0]=V;e:for(var Se=0,de=A.length,Ba=de>>>1;Se<Ba;){var it=2*(Se+1)-1,Wt=A[it],d=it+1,N=A[d];if(0>O(Wt,V))d<de&&0>O(N,Wt)?(A[Se]=N,A[d]=V,Se=d):(A[Se]=Wt,A[it]=V,Se=it);else if(d<de&&0>O(N,V))A[Se]=N,A[d]=V,Se=d;else break e}}return X}function O(A,X){var V=A.sortIndex-X.sortIndex;return V!==0?V:A.id-X.id}if(v.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var j=performance;v.unstable_now=function(){return j.now()}}else{var k=Date,Y=k.now();v.unstable_now=function(){return k.now()-Y}}var Q=[],_e=[],U=1,x=null,H=3,be=!1,ce=!1,fe=!1,K=!1,Me=typeof setTimeout=="function"?setTimeout:null,Ce=typeof clearTimeout=="function"?clearTimeout:null,na=typeof setImmediate<"u"?setImmediate:null;function ta(A){for(var X=T(_e);X!==null;){if(X.callback===null)f(_e);else if(X.startTime<=A)f(_e),X.sortIndex=X.expirationTime,S(Q,X);else break;X=T(_e)}}function sa(A){if(fe=!1,ta(A),!ce)if(T(Q)!==null)ce=!0,Xe||(Xe=!0,Ue());else{var X=T(_e);X!==null&&xe(sa,X.startTime-A)}}var Xe=!1,C=-1,w=5,Ye=-1;function pe(){return K?!0:!(v.unstable_now()-Ye<w)}function Re(){if(K=!1,Xe){var A=v.unstable_now();Ye=A;var X=!0;try{e:{ce=!1,fe&&(fe=!1,Ce(C),C=-1),be=!0;var V=H;try{a:{for(ta(A),x=T(Q);x!==null&&!(x.expirationTime>A&&pe());){var Se=x.callback;if(typeof Se=="function"){x.callback=null,H=x.priorityLevel;var de=Se(x.expirationTime<=A);if(A=v.unstable_now(),typeof de=="function"){x.callback=de,ta(A),X=!0;break a}x===T(Q)&&f(Q),ta(A)}else f(Q);x=T(Q)}if(x!==null)X=!0;else{var Ba=T(_e);Ba!==null&&xe(sa,Ba.startTime-A),X=!1}}break e}finally{x=null,H=V,be=!1}X=void 0}}finally{X?Ue():Xe=!1}}}var Ue;if(typeof na=="function")Ue=function(){na(Re)};else if(typeof MessageChannel<"u"){var ra=new MessageChannel,Ve=ra.port2;ra.port1.onmessage=Re,Ue=function(){Ve.postMessage(null)}}else Ue=function(){Me(Re,0)};function xe(A,X){C=Me(function(){A(v.unstable_now())},X)}v.unstable_IdlePriority=5,v.unstable_ImmediatePriority=1,v.unstable_LowPriority=4,v.unstable_NormalPriority=3,v.unstable_Profiling=null,v.unstable_UserBlockingPriority=2,v.unstable_cancelCallback=function(A){A.callback=null},v.unstable_forceFrameRate=function(A){0>A||125<A?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):w=0<A?Math.floor(1e3/A):5},v.unstable_getCurrentPriorityLevel=function(){return H},v.unstable_next=function(A){switch(H){case 1:case 2:case 3:var X=3;break;default:X=H}var V=H;H=X;try{return A()}finally{H=V}},v.unstable_requestPaint=function(){K=!0},v.unstable_runWithPriority=function(A,X){switch(A){case 1:case 2:case 3:case 4:case 5:break;default:A=3}var V=H;H=A;try{return X()}finally{H=V}},v.unstable_scheduleCallback=function(A,X,V){var Se=v.unstable_now();switch(typeof V=="object"&&V!==null?(V=V.delay,V=typeof V=="number"&&0<V?Se+V:Se):V=Se,A){case 1:var de=-1;break;case 2:de=250;break;case 5:de=1073741823;break;case 4:de=1e4;break;default:de=5e3}return de=V+de,A={id:U++,callback:X,priorityLevel:A,startTime:V,expirationTime:de,sortIndex:-1},V>Se?(A.sortIndex=V,S(_e,A),T(Q)===null&&A===T(_e)&&(fe?(Ce(C),C=-1):fe=!0,xe(sa,V-Se))):(A.sortIndex=de,S(Q,A),ce||be||(ce=!0,Xe||(Xe=!0,Ue()))),A},v.unstable_shouldYield=pe,v.unstable_wrapCallback=function(A){var X=H;return function(){var V=H;H=X;try{return A.apply(this,arguments)}finally{H=V}}}})(Os)),Os}var v0;function gv(){return v0||(v0=1,Ds.exports=hv()),Ds.exports}var Ms={exports:{}},aa={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var b0;function vv(){if(b0)return aa;b0=1;var v=Bs();function S(U){var x="https://react.dev/errors/"+U;if(1<arguments.length){x+="?args[]="+encodeURIComponent(arguments[1]);for(var H=2;H<arguments.length;H++)x+="&args[]="+encodeURIComponent(arguments[H])}return"Minified React error #"+U+"; visit "+x+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function T(){}var f={d:{f:T,r:function(){throw Error(S(522))},D:T,C:T,L:T,m:T,X:T,S:T,M:T},p:0,findDOMNode:null},O=Symbol.for("react.portal"),j=Symbol.for("react.recoverable"),k=Symbol.for("react.optimistic_key");function Y(U,x,H){var be=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:O,key:be==null?null:be===k?k:""+be,children:U,containerInfo:x,implementation:H}}var Q=v.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function _e(U,x){if(U==="font")return"";if(typeof x=="string")return x==="use-credentials"?x:""}return aa.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=f,aa.browser=function(U){return{$$typeof:j,_reason:U}},aa.createPortal=function(U,x){var H=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!x||x.nodeType!==1&&x.nodeType!==9&&x.nodeType!==11)throw Error(S(299));return Y(U,x,null,H)},aa.flushSync=function(U){var x=Q.T,H=f.p;try{if(Q.T=null,f.p=2,U)return U()}finally{Q.T=x,f.p=H,f.d.f()}},aa.preconnect=function(U,x){typeof U=="string"&&(x?(x=x.crossOrigin,x=typeof x=="string"?x==="use-credentials"?x:"":void 0):x=null,f.d.C(U,x))},aa.prefetchDNS=function(U){typeof U=="string"&&f.d.D(U)},aa.preinit=function(U,x){if(typeof U=="string"&&x&&typeof x.as=="string"){var H=x.as,be=_e(H,x.crossOrigin),ce=typeof x.integrity=="string"?x.integrity:void 0,fe=typeof x.fetchPriority=="string"?x.fetchPriority:void 0;H==="style"?f.d.S(U,typeof x.precedence=="string"?x.precedence:void 0,{crossOrigin:be,integrity:ce,fetchPriority:fe}):H==="script"&&f.d.X(U,{crossOrigin:be,integrity:ce,fetchPriority:fe,nonce:typeof x.nonce=="string"?x.nonce:void 0})}},aa.preinitModule=function(U,x){if(typeof U=="string")if(typeof x=="object"&&x!==null){if(x.as==null||x.as==="script"){var H=_e(x.as,x.crossOrigin);f.d.M(U,{crossOrigin:H,integrity:typeof x.integrity=="string"?x.integrity:void 0,nonce:typeof x.nonce=="string"?x.nonce:void 0,fetchPriority:typeof x.fetchPriority=="string"?x.fetchPriority:void 0})}}else x==null&&f.d.M(U)},aa.preload=function(U,x){if(typeof U=="string"&&typeof x=="object"&&x!==null&&typeof x.as=="string"){var H=x.as,be=_e(H,x.crossOrigin);f.d.L(U,H,{crossOrigin:be,integrity:typeof x.integrity=="string"?x.integrity:void 0,nonce:typeof x.nonce=="string"?x.nonce:void 0,type:typeof x.type=="string"?x.type:void 0,fetchPriority:typeof x.fetchPriority=="string"?x.fetchPriority:void 0,referrerPolicy:typeof x.referrerPolicy=="string"?x.referrerPolicy:void 0,imageSrcSet:typeof x.imageSrcSet=="string"?x.imageSrcSet:void 0,imageSizes:typeof x.imageSizes=="string"?x.imageSizes:void 0,media:typeof x.media=="string"?x.media:void 0})}},aa.preloadModule=function(U,x){if(typeof U=="string")if(x){var H=_e(x.as,x.crossOrigin);f.d.m(U,{as:typeof x.as=="string"&&x.as!=="script"?x.as:void 0,crossOrigin:H,integrity:typeof x.integrity=="string"?x.integrity:void 0,nonce:typeof x.nonce=="string"?x.nonce:void 0,fetchPriority:typeof x.fetchPriority=="string"?x.fetchPriority:void 0})}else f.d.m(U)},aa.requestFormReset=function(U){f.d.r(U)},aa.unstable_batchedUpdates=function(U,x){return U(x)},aa.useFormState=function(U,x,H){return Q.H.useFormState(U,x,H)},aa.useFormStatus=function(){return Q.H.useHostTransitionStatus()},aa.version="19.3.1",aa}var p0;function bv(){if(p0)return Ms.exports;p0=1;function v(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(v)}catch(S){console.error(S)}}return v(),Ms.exports=vv(),Ms.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var y0;function pv(){if(y0)return ri;y0=1;var v=gv(),S=Bs(),T=bv();function f(e){var a="https://react.dev/errors/"+e;if(1<arguments.length){a+="?args[]="+encodeURIComponent(arguments[1]);for(var t=2;t<arguments.length;t++)a+="&args[]="+encodeURIComponent(arguments[t])}return"Minified React error #"+e+"; visit "+a+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function O(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function j(e){for(var a=e,t=a;t&&!t.alternate;)a=t,(a.flags&4098)!==0&&(e=a.return),t=a.return;for(;a.return;)a=a.return;return a.tag===3?e:null}function k(e){if(e.tag===13){var a=e.memoizedState;if(a===null&&(e=e.alternate,e!==null&&(a=e.memoizedState)),a!==null)return a.dehydrated}return null}function Y(e){if(e.tag===31){var a=e.memoizedState;if(a===null&&(e=e.alternate,e!==null&&(a=e.memoizedState)),a!==null)return a.dehydrated}return null}function Q(e){if(j(e)!==e)throw Error(f(188))}function _e(e){var a=e.alternate;if(!a){if(a=j(e),a===null)throw Error(f(188));return a!==e?null:e}for(var t=e,l=a;;){var n=t.return;if(n===null)break;var i=n.alternate;if(i===null){if(l=n.return,l!==null){t=l;continue}break}if(n.child===i.child){for(i=n.child;i;){if(i===t)return Q(n),e;if(i===l)return Q(n),a;i=i.sibling}throw Error(f(188))}if(t.return!==l.return)t=n,l=i;else{for(var c=!1,o=n.child;o;){if(o===t){c=!0,t=n,l=i;break}if(o===l){c=!0,l=n,t=i;break}o=o.sibling}if(!c){for(o=i.child;o;){if(o===t){c=!0,t=i,l=n;break}if(o===l){c=!0,l=i,t=n;break}o=o.sibling}if(!c)throw Error(f(189))}}if(t.alternate!==l)throw Error(f(190))}if(t.tag!==3)throw Error(f(188));return t.stateNode.current===t?e:a}function U(e){var a=e.tag;if(a===5||a===26||a===27||a===6)return e;for(e=e.child;e!==null;){if(a=U(e),a!==null)return a;e=e.sibling}return null}function x(e,a,t,l,n,i){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&t(e,l,n,i)||(e.tag!==22||e.memoizedState===null)&&(a||e.tag!==5&&e.tag!==27)&&x(e.child,a,t,l,n,i))return!0;e=e.sibling}return!1}function H(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function be(e){var a=!1;for(e=e.return;e!==null&&(e.tag===4&&(a=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return a}function ce(e){var a=[null,null],t=H(e);return t===null||fe(a,e,t.child,{foundSelf:!1}),a}function fe(e,a,t,l){for(;t!==null;){if(t===a)l.foundSelf=!0;else if(t.tag===5||t.tag===27||t.tag===6){if(l.foundSelf)return e[1]=t,!0;e[0]=t}else if((t.tag!==22||t.memoizedState===null)&&fe(e,a,t.child,l))return!0;t=t.sibling}return!1}function K(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(f(559))}}var Me=null,Ce=null;function na(e,a,t){return e===t?!0:e===a?(Me=e,!0):!1}function ta(e,a,t){return e===t?(Ce=e,!1):e===a?(Ce!==null&&(Me=e),!0):!1}function sa(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function Xe(e,a,t){for(var l=0,n=e;n;n=t(n))l++;n=0;for(var i=a;i;i=t(i))n++;for(;0<l-n;)e=t(e),l--;for(;0<n-l;)a=t(a),n--;for(;l--;){if(e===a||a!==null&&e===a.alternate)return e;e=t(e),a=t(a)}return null}var C=Object.assign,w=Symbol.for("react.element"),Ye=Symbol.for("react.transitional.element"),pe=Symbol.for("react.portal"),Re=Symbol.for("react.fragment"),Ue=Symbol.for("react.strict_mode"),ra=Symbol.for("react.profiler"),Ve=Symbol.for("react.consumer"),xe=Symbol.for("react.context"),A=Symbol.for("react.forward_ref"),X=Symbol.for("react.suspense"),V=Symbol.for("react.suspense_list"),Se=Symbol.for("react.memo"),de=Symbol.for("react.lazy"),Ba=Symbol.for("react.activity"),it=Symbol.for("react.legacy_hidden"),Wt=Symbol.for("react.memo_cache_sentinel"),d=Symbol.for("react.view_transition"),N=Symbol.for("react.recoverable"),B=Symbol.iterator;function q(e){return e===null||typeof e!="object"?null:(e=B&&e[B]||e["@@iterator"],typeof e=="function"?e:null)}var ie=Symbol.for("react.client.reference");function ue(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===ie?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Re:return"Fragment";case ra:return"Profiler";case Ue:return"StrictMode";case X:return"Suspense";case V:return"SuspenseList";case Ba:return"Activity";case d:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case pe:return"Portal";case xe:return e.displayName||"Context";case Ve:return(e._context.displayName||"Context")+".Consumer";case A:var a=e.render;return e=e.displayName,e||(e=a.displayName||a.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Se:return a=e.displayName||null,a!==null?a:ue(e.type)||"Memo";case de:a=e._payload,e=e._init;try{return ue(e(a))}catch{}}return null}var se=Array.isArray,R=S.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Z=T.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ct={pending:!1,data:null,method:null,action:null},Zc=[],zl=-1;function Ja(e){return{current:e}}function ke(e){0>zl||(e.current=Zc[zl],Zc[zl]=null,zl--)}function Ne(e,a){zl++,Zc[zl]=e.current,e.current=a}var Ka=Ja(null),gn=Ja(null),zt=Ja(null),mi=Ja(null);function hi(e,a){switch(Ne(zt,a),Ne(gn,e),Ne(Ka,null),a.nodeType){case 9:case 11:e=(e=a.documentElement)&&(e=e.namespaceURI)?xm(e):0;break;default:if(e=a.tagName,a=a.namespaceURI)a=xm(a),e=Sm(a,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}ke(Ka),Ne(Ka,e)}function _l(){ke(Ka),ke(gn),ke(zt)}function Jc(e){var a=e.memoizedState;a!==null&&(fn._currentValue=a.memoizedState,Ne(mi,e)),a=Ka.current;var t=Sm(a,e.type);a!==t&&(Ne(gn,e),Ne(Ka,t))}function gi(e){gn.current===e&&(ke(Ka),ke(gn)),mi.current===e&&(ke(mi),fn._currentValue=ct)}var Kc,Ys;function _t(e){if(Kc===void 0)try{throw Error()}catch(t){var a=t.stack.trim().match(/\n( *(at )?)/);Kc=a&&a[1]||"",Ys=-1<t.stack.indexOf(`
    at`)?" (<anonymous>)":-1<t.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Kc+e+Ys}var kc=!1;function $c(e,a){if(!e||kc)return"";kc=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var l={DetermineComponentFrameRoot:function(){try{if(a){var _=function(){throw Error()};if(Object.defineProperty(_.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(_,[])}catch(E){var m=E}Reflect.construct(e,[],_)}else{try{_.call()}catch(E){m=E}_=!1;try{var p=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),_=!0,new e}finally{_&&(p!==void 0?Object.defineProperty(e.prototype,"props",p):delete e.prototype.props)}}}else{try{throw Error()}catch(E){m=E}(_=e())&&typeof _.catch=="function"&&_.catch(function(){})}}catch(E){if(E&&m&&typeof E.stack=="string")return[E.stack,m.stack]}return[null,null]}};l.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var n=Object.getOwnPropertyDescriptor(l.DetermineComponentFrameRoot,"name");n&&n.configurable&&Object.defineProperty(l.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var i=l.DetermineComponentFrameRoot(),c=i[0],o=i[1];if(c&&o){var s=c.split(`
`),g=o.split(`
`);for(n=l=0;l<s.length&&!s[l].includes("DetermineComponentFrameRoot");)l++;for(;n<g.length&&!g[n].includes("DetermineComponentFrameRoot");)n++;if(l===s.length||n===g.length)for(l=s.length-1,n=g.length-1;1<=l&&0<=n&&s[l]!==g[n];)n--;for(;1<=l&&0<=n;l--,n--)if(s[l]!==g[n]){if(l!==1||n!==1)do if(l--,n--,0>n||s[l]!==g[n]){var y=`
`+s[l].replace(" at new "," at ");return e.displayName&&y.includes("<anonymous>")&&(y=y.replace("<anonymous>",e.displayName)),y}while(1<=l&&0<=n);break}}}finally{kc=!1,Error.prepareStackTrace=t}return(t=e?e.displayName||e.name:"")?_t(t):""}function mh(e,a){switch(e.tag){case 26:case 27:case 5:return _t(e.type);case 16:return _t("Lazy");case 13:return e.child!==a&&a!==null?_t("Suspense Fallback"):_t("Suspense");case 19:return _t("SuspenseList");case 0:case 15:return $c(e.type,!1);case 11:return $c(e.type.render,!1);case 1:return $c(e.type,!0);case 31:return _t("Activity");case 30:return _t("ViewTransition");default:return""}}function Ls(e){try{var a="",t=null;do a+=mh(e,t),t=e,e=e.return;while(e);return a}catch(l){return`
Error generating stack: `+l.message+`
`+l.stack}}var Fc=Object.prototype.hasOwnProperty,Wc=v.unstable_scheduleCallback,Ic=v.unstable_cancelCallback,hh=v.unstable_shouldYield,gh=v.unstable_requestPaint,pa=v.unstable_now,vh=v.unstable_getCurrentPriorityLevel,Xs=v.unstable_ImmediatePriority,Vs=v.unstable_UserBlockingPriority,vi=v.unstable_NormalPriority,bh=v.unstable_LowPriority,Qs=v.unstable_IdlePriority,ph=v.log,yh=v.unstable_setDisableYieldValue,vn=null,ya=null;function Nt(e){if(typeof ph=="function"&&yh(e),ya&&typeof ya.setStrictMode=="function")try{ya.setStrictMode(vn,e)}catch{}}var xa=Math.clz32?Math.clz32:zh,xh=Math.log,Sh=Math.LN2;function zh(e){return e>>>=0,e===0?32:31-(xh(e)/Sh|0)|0}var bi=256,pi=262144,yi=4194304;function It(e){var a=e&42;if(a!==0)return a;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function xi(e,a,t){var l=e.pendingLanes;if(l===0)return 0;var n=0,i=e.suspendedLanes,c=e.pingedLanes;e=e.warmLanes;var o=l&134217727;return o!==0?(l=o&~i,l!==0?n=It(l):(c&=o,c!==0?n=It(c):t||(t=o&~e,t!==0&&(n=It(t))))):(o=l&~i,o!==0?n=It(o):c!==0?n=It(c):t||(t=l&~e,t!==0&&(n=It(t)))),n===0?0:a!==0&&a!==n&&(a&i)===0&&(i=n&-n,t=a&-a,i>=t||i===32&&(t&4194048)!==0)?a:n}function bn(e,a){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&a)===0}function Zs(e,a){(a&8)!==0&&(a|=a&32);var t=e.entangledLanes;if(t!==0)for(e=e.entanglements,t&=a;0<t;){var l=31-xa(t),n=1<<l;a|=e[l],t&=~n}return a}function _h(e,a){switch(e){case 1:case 2:case 4:case 8:case 64:return a+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return a+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Js(){var e=yi;return yi<<=1,(yi&62914560)===0&&(yi=4194304),e}function Pc(e){for(var a=[],t=0;31>t;t++)a.push(e);return a}function pn(e,a){e.pendingLanes|=a,a!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Nh(e,a,t,l,n,i){var c=e.pendingLanes;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=t,e.entangledLanes&=t,e.errorRecoveryDisabledLanes&=t,e.shellSuspendCounter=0;var o=e.entanglements,s=e.expirationTimes,g=e.hiddenUpdates;for(t=c&~t;0<t;){var y=31-xa(t),_=1<<y;o[y]=0,s[y]=-1;var m=g[y];if(m!==null)for(g[y]=null,y=0;y<m.length;y++){var p=m[y];p!==null&&(p.lane&=-536870913)}t&=~_}l!==0&&Ks(e,l,0),i!==0&&n===0&&e.tag!==0&&(e.suspendedLanes|=i&~(c&~a))}function Ks(e,a,t){e.pendingLanes|=a,e.suspendedLanes&=~a;var l=31-xa(a);e.entangledLanes|=a,e.entanglements[l]=e.entanglements[l]|1073741824|t&261930}function ks(e,a){var t=e.entangledLanes|=a;for(e=e.entanglements;t;){var l=31-xa(t),n=1<<l;n&a|e[l]&a&&(e[l]|=a),t&=~n}}function $s(e,a){var t=a&-a;return t=(t&42)!==0?1:eu(t),(t&(e.suspendedLanes|a))!==0?0:t}function eu(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function au(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function Fs(){var e=Z.p;return e!==0?e:(e=window.event,e===void 0?32:n0(e.type))}function Ws(e,a){var t=Z.p;try{return Z.p=e,a()}finally{Z.p=t}}var ut=Math.random().toString(36).slice(2),$e="__reactFiber$"+ut,fa="__reactProps$"+ut,Nl="__reactContainer$"+ut,Is="__reactEvents$"+ut,jh="__reactListeners$"+ut,Eh="__reactHandles$"+ut,Ps="__reactResources$"+ut,yn="__reactMarker$"+ut,Si="__reactLoad$"+ut;function zi(e){delete e[$e],delete e[fa],delete e[jh],delete e[Eh]}function Pt(e){var a;if(a=e[$e])return a;for(var t=e.parentNode;t;){if(a=t[Nl]||t[$e]){if(t=a.alternate,a.child!==null||t!==null&&t.child!==null)for(e=Bm(e);e!==null;){if(t=e[$e])return t;e=Bm(e)}return a}e=t,t=e.parentNode}return null}function jl(e){if(e=e[$e]||e[Nl]){var a=e.tag;if(a===5||a===6||a===13||a===31||a===26||a===27||a===3)return e}return null}function xn(e){var a=e.tag;if(a===5||a===26||a===27||a===6)return e.stateNode;throw Error(f(33))}function El(e){var a=e[Ps];return a||(a=e[Ps]={hoistableStyles:new Map,hoistableScripts:new Map}),a}function Qe(e){e[yn]=!0}function er(e){e[Si]=void 0}var ar=new Set,tr={};function el(e,a){Tl(e,a),Tl(e+"Capture",a)}function Tl(e,a){for(tr[e]=a,e=0;e<a.length;e++)ar.add(a[e])}var Th=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),lr={},nr={};function Ah(e){return Fc.call(nr,e)?!0:Fc.call(lr,e)?!1:Th.test(e)?nr[e]=!0:(lr[e]=!0,!1)}var oe=!1;function ir(){var e=oe;return oe=!1,e}function _i(e,a,t){if(Ah(a))if(t===null)e.removeAttribute(a);else{switch(typeof t){case"undefined":case"function":case"symbol":e.removeAttribute(a);return;case"boolean":var l=a.toLowerCase().slice(0,5);if(l!=="data-"&&l!=="aria-"){e.removeAttribute(a);return}}e.setAttribute(a,t)}}function Ni(e,a,t){if(t===null)e.removeAttribute(a);else{switch(typeof t){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttribute(a,t)}}function ot(e,a,t,l){if(l===null)e.removeAttribute(t);else{switch(typeof l){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttributeNS(a,t,l)}}function Sa(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function cr(e){var a=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(a==="checkbox"||a==="radio")}function Ch(e,a,t){var l=Object.getOwnPropertyDescriptor(e.constructor.prototype,a);if(!e.hasOwnProperty(a)&&typeof l<"u"&&typeof l.get=="function"&&typeof l.set=="function"){var n=l.get,i=l.set;return Object.defineProperty(e,a,{configurable:!0,get:function(){return n.call(this)},set:function(c){t=""+c,i.call(this,c)}}),Object.defineProperty(e,a,{enumerable:l.enumerable}),{getValue:function(){return t},setValue:function(c){t=""+c},stopTracking:function(){e._valueTracker=null,delete e[a]}}}}function tu(e){if(!e._valueTracker){var a=cr(e)?"checked":"value";e._valueTracker=Ch(e,a,""+e[a])}}function ur(e){if(!e)return!1;var a=e._valueTracker;if(!a)return!0;var t=a.getValue(),l="";return e&&(l=cr(e)?e.checked?"true":"false":e.value),e=l,e!==t?(a.setValue(e),!0):!1}var Dh=/[\n"\\]/g;function Ca(e){return e.replace(Dh,function(a){return"\\"+a.charCodeAt(0).toString(16)+" "})}function lu(e,a,t,l,n,i,c,o){e.name="",c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"?e.type=c:e.removeAttribute("type"),a!=null?c==="number"?(a===0&&e.value===""||e.value!=a)&&(e.value=""+Sa(a)):e.value!==""+Sa(a)&&(e.value=""+Sa(a)):c!=="submit"&&c!=="reset"||e.removeAttribute("value"),a!=null?c==="number"&&e.value==a?nu(e,Sa(e.value)):nu(e,Sa(a)):t!=null?nu(e,Sa(t)):l!=null&&e.removeAttribute("value"),n==null&&i!=null&&(e.defaultChecked=!!i),n!=null&&(e.checked=n&&typeof n!="function"&&typeof n!="symbol"),o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"?e.name=""+Sa(o):e.removeAttribute("name")}function or(e,a,t,l,n,i,c,o){if(i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"&&(e.type=i),a!=null||t!=null){if(!(i!=="submit"&&i!=="reset"||a!=null)){tu(e);return}t=t!=null?""+Sa(t):"",a=a!=null?""+Sa(a):t,o||a===e.value||(e.value=a),e.defaultValue=a}l=l??n,l=typeof l!="function"&&typeof l!="symbol"&&!!l,e.checked=o?e.checked:!!l,e.defaultChecked=!!l,c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"&&(e.name=c),tu(e)}function nu(e,a){e.defaultValue!==""+a&&(e.defaultValue=""+a)}function Al(e,a,t,l){if(e=e.options,a){a={};for(var n=0;n<t.length;n++)a["$"+t[n]]=!0;for(t=0;t<e.length;t++)n=a.hasOwnProperty("$"+e[t].value),e[t].selected!==n&&(e[t].selected=n),n&&l&&(e[t].defaultSelected=!0)}else{for(t=""+Sa(t),a=null,n=0;n<e.length;n++){if(e[n].value===t){e[n].selected=!0,l&&(e[n].defaultSelected=!0);return}a!==null||e[n].disabled||(a=e[n])}a!==null&&(a.selected=!0)}}function sr(e,a,t){if(a!=null&&(a=""+Sa(a),a!==e.value&&(e.value=a),t==null)){e.defaultValue!==a&&(e.defaultValue=a);return}e.defaultValue=t!=null?""+Sa(t):""}function rr(e,a,t,l){if(a==null){if(l!=null){if(t!=null)throw Error(f(92));if(se(l)){if(1<l.length)throw Error(f(93));l=l[0]}t=l}t==null&&(t=""),a=t}t=Sa(a),e.defaultValue=t,l=e.textContent,l===t&&l!==""&&l!==null&&(e.value=l),tu(e)}function Cl(e,a){if(a){var t=e.firstChild;if(t&&t===e.lastChild&&t.nodeType===3){t.nodeValue=a;return}}e.textContent=a}var Oh=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function fr(e,a,t){var l=a.indexOf("--")===0;t==null||typeof t=="boolean"||t===""?l?e.setProperty(a,""):a==="float"?e.cssFloat="":e[a]="":l?e.setProperty(a,t):typeof t!="number"||t===0||Oh.has(a)?a==="float"?e.cssFloat=t:e[a]=(""+t).trim():e[a]=t+"px"}function dr(e,a,t){if(a!=null&&typeof a!="object")throw Error(f(62));if(e=e.style,t!=null){for(var l in t)!t.hasOwnProperty(l)||a!=null&&a.hasOwnProperty(l)||(l.indexOf("--")===0?e.setProperty(l,""):l==="float"?e.cssFloat="":e[l]="",oe=!0);for(var n in a)l=a[n],a.hasOwnProperty(n)&&t[n]!==l&&(fr(e,n,l),oe=!0)}else for(var i in a)a.hasOwnProperty(i)&&fr(e,i,a[i])}function iu(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Mh=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Rh=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function ji(e){return Rh.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function ka(){}var cu=null;function uu(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Dl=null,Ol=null;function mr(e){var a=jl(e);if(a&&(e=a.stateNode)){var t=e[fa]||null;e:switch(e=a.stateNode,a.type){case"input":if(lu(e,t.value,t.defaultValue,t.defaultValue,t.checked,t.defaultChecked,t.type,t.name),a=t.name,t.type==="radio"&&a!=null){for(t=e;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll('input[name="'+Ca(""+a)+'"][type="radio"]'),a=0;a<t.length;a++){var l=t[a];if(l!==e&&l.form===e.form){var n=l[fa]||null;if(!n)throw Error(f(90));lu(l,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name)}}for(a=0;a<t.length;a++)l=t[a],l.form===e.form&&ur(l)}break e;case"textarea":sr(e,t.value,t.defaultValue);break e;case"select":a=t.value,a!=null&&Al(e,!!t.multiple,a,!1)}}}var ou=!1;function hr(e,a,t){if(ou)return e(a,t);ou=!0;try{var l=e(a);return l}finally{if(ou=!1,(Dl!==null||Ol!==null)&&(jc(),Dl&&(a=Dl,e=Ol,Ol=Dl=null,mr(a),e)))for(a=0;a<e.length;a++)mr(e[a])}}function Sn(e,a){var t=e.stateNode;if(t===null)return null;var l=t[fa]||null;if(l===null)return null;t=l[a];e:switch(a){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(l=!l.disabled)||(e=e.type,l=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!l;break e;default:e=!1}if(e)return null;if(t&&typeof t!="function")throw Error(f(231,a,typeof t));return t}var st=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),su=!1;if(st)try{var zn={};Object.defineProperty(zn,"passive",{get:function(){su=!0}}),window.addEventListener("test",zn,zn),window.removeEventListener("test",zn,zn)}catch{su=!1}var jt=null,ru=null,Ei=null;function gr(){if(Ei)return Ei;var e,a=ru,t=a.length,l,n="value"in jt?jt.value:jt.textContent,i=n.length;for(e=0;e<t&&a[e]===n[e];e++);var c=t-e;for(l=1;l<=c&&a[t-l]===n[i-l];l++);return Ei=n.slice(e,1<l?1-l:void 0)}function Ti(e){var a=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&a===13&&(e=13)):e=a,e===10&&(e=13),32<=e||e===13?e:0}function Ai(){return!0}function vr(){return!1}function ia(e){function a(t,l,n,i,c){this._reactName=t,this._targetInst=n,this.type=l,this.nativeEvent=i,this.target=c,this.currentTarget=null;for(var o in e)e.hasOwnProperty(o)&&(t=e[o],this[o]=t?t(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?Ai:vr,this.isPropagationStopped=vr,this}return C(a.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=Ai)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=Ai)},persist:function(){},isPersistent:Ai}),a}var Et={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Ci=ia(Et),_n=C({},Et,{view:0,detail:0}),Uh=ia(_n),fu,du,Nn,Di=C({},_n,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:hu,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Nn&&(Nn&&e.type==="mousemove"?(fu=e.screenX-Nn.screenX,du=e.screenY-Nn.screenY):du=fu=0,Nn=e),fu)},movementY:function(e){return"movementY"in e?e.movementY:du}}),br=ia(Di),Hh=C({},Di,{dataTransfer:0}),wh=ia(Hh),Gh=C({},_n,{relatedTarget:0}),mu=ia(Gh),Bh=C({},Et,{animationName:0,elapsedTime:0,pseudoElement:0}),qh=ia(Bh),Yh=C({},Et,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Lh=ia(Yh),Xh=C({},Et,{data:0}),pr=ia(Xh),Vh={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Qh={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Zh={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Jh(e){var a=this.nativeEvent;return a.getModifierState?a.getModifierState(e):(e=Zh[e])?!!a[e]:!1}function hu(){return Jh}var Kh=C({},_n,{key:function(e){if(e.key){var a=Vh[e.key]||e.key;if(a!=="Unidentified")return a}return e.type==="keypress"?(e=Ti(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Qh[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:hu,charCode:function(e){return e.type==="keypress"?Ti(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Ti(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),kh=ia(Kh),$h=C({},Di,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),yr=ia($h),Fh=C({},Et,{submitter:0}),Wh=ia(Fh),Ih=C({},_n,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:hu}),Ph=ia(Ih),e1=C({},Et,{propertyName:0,elapsedTime:0,pseudoElement:0}),a1=ia(e1),t1=C({},Di,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),l1=ia(t1),n1=C({},Et,{newState:0,oldState:0,source:0}),i1=ia(n1),c1=[9,13,27,32],gu=st&&"CompositionEvent"in window,jn=null;st&&"documentMode"in document&&(jn=document.documentMode);var u1=st&&"TextEvent"in window&&!jn,xr=st&&(!gu||jn&&8<jn&&11>=jn),Sr=" ",zr=!1;function _r(e,a){switch(e){case"keyup":return c1.indexOf(a.keyCode)!==-1;case"keydown":return a.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Nr(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Ml=!1;function o1(e,a){switch(e){case"compositionend":return Nr(a);case"keypress":return a.which!==32?null:(zr=!0,Sr);case"textInput":return e=a.data,e===Sr&&zr?null:e;default:return null}}function s1(e,a){if(Ml)return e==="compositionend"||!gu&&_r(e,a)?(e=gr(),Ei=ru=jt=null,Ml=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(a.ctrlKey||a.altKey||a.metaKey)||a.ctrlKey&&a.altKey){if(a.char&&1<a.char.length)return a.char;if(a.which)return String.fromCharCode(a.which)}return null;case"compositionend":return xr&&a.locale!=="ko"?null:a.data;default:return null}}var r1={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function jr(e){var a=e&&e.nodeName&&e.nodeName.toLowerCase();return a==="input"?!!r1[e.type]:a==="textarea"}function Er(e,a,t,l){Dl?Ol?Ol.push(l):Ol=[l]:Dl=l,a=Oc(a,"onChange"),0<a.length&&(t=new Ci("onChange","change",null,t,l),e.push({event:t,listeners:a}))}var En=null,Tn=null;function f1(e){hm(e,0)}function Oi(e){var a=xn(e);if(ur(a))return e}function Tr(e,a){if(e==="change")return a}var Ar=!1;if(st){var vu;if(st){var bu="oninput"in document;if(!bu){var Cr=document.createElement("div");Cr.setAttribute("oninput","return;"),bu=typeof Cr.oninput=="function"}vu=bu}else vu=!1;Ar=vu&&(!document.documentMode||9<document.documentMode)}function Dr(){En&&(En.detachEvent("onpropertychange",Or),Tn=En=null)}function Or(e){if(e.propertyName==="value"&&Oi(Tn)){var a=[];Er(a,Tn,e,uu(e)),hr(f1,a)}}function d1(e,a,t){e==="focusin"?(Dr(),En=a,Tn=t,En.attachEvent("onpropertychange",Or)):e==="focusout"&&Dr()}function m1(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Oi(Tn)}function h1(e,a){if(e==="click")return Oi(a)}function g1(e,a){if(e==="input"||e==="change")return Oi(a)}function v1(e,a){return e===a&&(e!==0||1/e===1/a)||e!==e&&a!==a}var za=typeof Object.is=="function"?Object.is:v1;function An(e,a){if(za(e,a))return!0;if(typeof e!="object"||e===null||typeof a!="object"||a===null)return!1;var t=Object.keys(e),l=Object.keys(a);if(t.length!==l.length)return!1;for(l=0;l<t.length;l++){var n=t[l];if(!Fc.call(a,n)||!za(e[n],a[n]))return!1}return!0}function pu(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Mr(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Rr(e,a){var t=Mr(e);e=0;for(var l;t;){if(t.nodeType===3){if(l=e+t.textContent.length,e<=a&&l>=a)return{node:t,offset:a-e};e=l}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=Mr(t)}}function Ur(e,a){return e&&a?e===a?!0:e&&e.nodeType===3?!1:a&&a.nodeType===3?Ur(e,a.parentNode):"contains"in e?e.contains(a):e.compareDocumentPosition?!!(e.compareDocumentPosition(a)&16):!1:!1}function Hr(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var a=pu(e.document);a instanceof e.HTMLIFrameElement;){try{var t=typeof a.contentWindow.location.href=="string"}catch{t=!1}if(t)e=a.contentWindow;else break;a=pu(e.document)}return a}function yu(e){var a=e&&e.nodeName&&e.nodeName.toLowerCase();return a&&(a==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||a==="textarea"||e.contentEditable==="true")}var b1=st&&"documentMode"in document&&11>=document.documentMode,Rl=null,xu=null,Cn=null,Su=!1;function wr(e,a,t){var l=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;Su||Rl==null||Rl!==pu(l)||(l=Rl,"selectionStart"in l&&yu(l)?l={start:l.selectionStart,end:l.selectionEnd}:(l=(l.ownerDocument&&l.ownerDocument.defaultView||window).getSelection(),l={anchorNode:l.anchorNode,anchorOffset:l.anchorOffset,focusNode:l.focusNode,focusOffset:l.focusOffset}),Cn&&An(Cn,l)||(Cn=l,l=Oc(xu,"onSelect"),0<l.length&&(a=new Ci("onSelect","select",null,a,t),e.push({event:a,listeners:l}),a.target=Rl)))}function al(e,a){var t={};return t[e.toLowerCase()]=a.toLowerCase(),t["Webkit"+e]="webkit"+a,t["Moz"+e]="moz"+a,t}var Ul={animationend:al("Animation","AnimationEnd"),animationiteration:al("Animation","AnimationIteration"),animationstart:al("Animation","AnimationStart"),transitionrun:al("Transition","TransitionRun"),transitionstart:al("Transition","TransitionStart"),transitioncancel:al("Transition","TransitionCancel"),transitionend:al("Transition","TransitionEnd")},zu={},Gr={};st&&(Gr=document.createElement("div").style,"AnimationEvent"in window||(delete Ul.animationend.animation,delete Ul.animationiteration.animation,delete Ul.animationstart.animation),"TransitionEvent"in window||delete Ul.transitionend.transition);function tl(e){if(zu[e])return zu[e];if(!Ul[e])return e;var a=Ul[e],t;for(t in a)if(a.hasOwnProperty(t)&&t in Gr)return zu[e]=a[t];return e}var Br=tl("animationend"),qr=tl("animationiteration"),Yr=tl("animationstart"),p1=tl("transitionrun"),y1=tl("transitionstart"),x1=tl("transitioncancel"),Lr=tl("transitionend"),Xr=new Map,_u="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");_u.push("scrollEnd");function qa(e,a){Xr.set(e,a),el(a,[e])}var S1=0;function rt(e,a){if(e.name!=null&&e.name!=="auto")return e.name;if(a.autoName!==null)return a.autoName;e=Va.identifierPrefix;var t=S1++;return e="_"+e+"t_"+t.toString(32)+"_",a.autoName=e}function Vr(e){if(e==null||typeof e=="string")return e;var a=null,t=en;if(t!==null)for(var l=0;l<t.length;l++){var n=e[t[l]];if(n!=null){if(n==="none")return"none";a=a==null?n:a+(" "+n)}}return a??e.default}function ft(e,a){return e=Vr(e),a=Vr(a),a==null?e==="auto"?null:e:a==="auto"?null:a}var Mi=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var a=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(a))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Da=[],Hl=0,Nu=0;function Ri(){for(var e=Hl,a=Nu=Hl=0;a<e;){var t=Da[a];Da[a++]=null;var l=Da[a];Da[a++]=null;var n=Da[a];Da[a++]=null;var i=Da[a];if(Da[a++]=null,l!==null&&n!==null){var c=l.pending;c===null?n.next=n:(n.next=c.next,c.next=n),l.pending=n}i!==0&&Qr(t,n,i)}}function Ui(e,a,t,l){Da[Hl++]=e,Da[Hl++]=a,Da[Hl++]=t,Da[Hl++]=l,Nu|=l,e.lanes|=l,e=e.alternate,e!==null&&(e.lanes|=l)}function ju(e,a,t,l){return Ui(e,a,t,l),Hi(e)}function ll(e,a){return Ui(e,null,null,a),Hi(e)}function Qr(e,a,t){e.lanes|=t;var l=e.alternate;l!==null&&(l.lanes|=t);for(var n=!1,i=e.return;i!==null;)i.childLanes|=t,l=i.alternate,l!==null&&(l.childLanes|=t),i.tag===22&&(e=i.stateNode,e===null||e._visibility&1||(n=!0)),e=i,i=i.return;return e.tag===3?(i=e.stateNode,n&&a!==null&&(n=31-xa(t),e=i.hiddenUpdates,l=e[n],l===null?e[n]=[a]:l.push(a),a.lane=t|536870912),i):null}function Hi(e){if(50<Wn)throw Wn=0,Nc=null,Error(f(185));for(var a=e.return;a!==null;)e=a,a=e.return;return e.tag===3?e.stateNode:null}var wl={};function z1(e,a,t,l){this.tag=e,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=a,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=l,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function da(e,a,t,l){return new z1(e,a,t,l)}function Eu(e){return e=e.prototype,!(!e||!e.isReactComponent)}function dt(e,a){var t=e.alternate;return t===null?(t=da(e.tag,a,e.key,e.mode),t.elementType=e.elementType,t.type=e.type,t.stateNode=e.stateNode,t.alternate=e,e.alternate=t):(t.pendingProps=a,t.type=e.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=e.flags&1206910976,t.childLanes=e.childLanes,t.lanes=e.lanes,t.child=e.child,t.memoizedProps=e.memoizedProps,t.memoizedState=e.memoizedState,t.updateQueue=e.updateQueue,a=e.dependencies,t.dependencies=a===null?null:{lanes:a.lanes,firstContext:a.firstContext},t.sibling=e.sibling,t.index=e.index,t.ref=e.ref,t.refCleanup=e.refCleanup,t}function Zr(e,a){e.flags&=1206910978;var t=e.alternate;return t===null?(e.childLanes=0,e.lanes=a,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=t.childLanes,e.lanes=t.lanes,e.child=t.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=t.memoizedProps,e.memoizedState=t.memoizedState,e.updateQueue=t.updateQueue,e.type=t.type,a=t.dependencies,e.dependencies=a===null?null:{lanes:a.lanes,firstContext:a.firstContext}),e}function wi(e,a,t,l,n,i){var c=0;if(l=e,typeof l=="function")Eu(l)&&(c=1);else if(typeof l=="string")c=Fg(e,t,Ka.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(l){case Ba:return e=da(31,t,a,n),e.elementType=Ba,e.lanes=i,e;case Re:return nl(t.children,n,i,a);case Ue:c=8,n|=24;break;case ra:return e=da(12,t,a,n|2),e.elementType=ra,e.lanes=i,e;case X:return e=da(13,t,a,n),e.elementType=X,e.lanes=i,e;case V:return e=da(19,t,a,n),e.elementType=V,e.lanes=i,e;case it:case d:return e=n|32,e=da(30,t,a,e),e.elementType=d,e.lanes=i,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof l=="object"&&l!==null)switch(l.$$typeof){case xe:c=10;break e;case Ve:c=9;break e;case A:c=11;break e;case Se:c=14;break e;case de:c=16,l=null;break e}c=29,t=Error(f(130,e===null?"null":typeof e,"")),l=null}return a=da(c,t,a,n),a.elementType=e,a.type=l,a.lanes=i,a}function nl(e,a,t,l){return e=da(7,e,l,a),e.lanes=t,e}function Tu(e,a,t){return e=da(6,e,null,a),e.lanes=t,e}function Jr(e){var a=da(18,null,null,0);return a.stateNode=e,a}function Au(e,a,t){return a=da(4,e.children!==null?e.children:[],e.key,a),a.lanes=t,a.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},a}var Kr=new WeakMap;function Oa(e,a){if(typeof e=="object"&&e!==null){var t=Kr.get(e);return t!==void 0?t:(a={value:e,source:a,stack:Ls(a)},Kr.set(e,a),a)}return{value:e,source:a,stack:Ls(a)}}var Gl=[],Bl=0,Gi=null,Dn=0,Ma=[],Ra=0,Tt=null,$a=1,Fa="";function mt(e,a){Gl[Bl++]=Dn,Gl[Bl++]=Gi,Gi=e,Dn=a}function kr(e,a,t){Ma[Ra++]=$a,Ma[Ra++]=Fa,Ma[Ra++]=Tt,Tt=e;var l=$a;e=Fa;var n=32-xa(l)-1;l&=~(1<<n),t+=1;var i=32-xa(a)+n;if(30<i){var c=n-n%5;i=(l&(1<<c)-1).toString(32),l>>=c,n-=c,$a=1<<32-xa(a)+n|t<<n|l,Fa=i+e}else $a=1<<i|t<<n|l,Fa=e}function Bi(e){e.return!==null&&(mt(e,1),kr(e,1,0))}function Cu(e){for(;e===Gi;)Gi=Gl[--Bl],Gl[Bl]=null,Dn=Gl[--Bl],Gl[Bl]=null;for(;e===Tt;)Tt=Ma[--Ra],Ma[Ra]=null,Fa=Ma[--Ra],Ma[Ra]=null,$a=Ma[--Ra],Ma[Ra]=null}function $r(e,a){Ma[Ra++]=$a,Ma[Ra++]=Fa,Ma[Ra++]=Tt,$a=a.id,Fa=a.overflow,Tt=e}var Ze=null,je=null,W=!1,At=null,Ua=!1,Du=Error(f(519));function Ct(e){var a=Error(f(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw On(Oa(a,e)),Du}function Fr(e){var a=e.stateNode,t=e.type,l=e.memoizedProps;switch(a[$e]=e,a[fa]=l,t){case"dialog":ee("cancel",a),ee("close",a);break;case"iframe":case"object":case"embed":ee("load",a);break;case"video":case"audio":for(t=0;t<Pn.length;t++)ee(Pn[t],a);break;case"source":ee("error",a);break;case"img":case"image":case"link":ee("error",a),ee("load",a);break;case"details":ee("toggle",a);break;case"input":ee("invalid",a),or(a,l.value,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name,!0);break;case"select":ee("invalid",a);break;case"textarea":ee("invalid",a),rr(a,l.value,l.defaultValue,l.children)}t=l.children,typeof t!="string"&&typeof t!="number"&&typeof t!="bigint"||a.textContent===""+t||l.suppressHydrationWarning===!0||pm(a.textContent,t)?(l.popover!=null&&(ee("beforetoggle",a),ee("toggle",a)),l.onScroll!=null&&ee("scroll",a),l.onScrollEnd!=null&&ee("scrollend",a),l.onClick!=null&&(a.onclick=ka),a=!0):a=!1,a||Ct(e,!0)}function qi(e){for(Ze=e.return;Ze;)switch(Ze.tag){case 5:case 31:case 13:Ua=!1;return;case 27:case 3:Ua=!0;return;default:Ze=Ze.return}}function ql(e){if(e!==Ze)return!1;if(!W)return qi(e),W=!0,!1;var a=e.tag,t;if((t=a!==3&&a!==27)&&((t=a===5)&&(t=e.type,t=!(t!=="form"&&t!=="button")||us(e.type,e.memoizedProps)),t=!t),t&&je&&Ct(e),qi(e),a===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(f(317));je=Gm(e)}else if(a===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(f(317));je=Gm(e)}else a===27?(a=je,Zt(e.type)?(e=vs,vs=null,je=e):je=a):je=Ze?wa(e.stateNode.nextSibling):null;return!0}function il(){je=Ze=null,W=!1}function Ou(){var e=At;return e!==null&&(ga===null?ga=e:ga.push.apply(ga,e),At=null),e}function On(e){At===null?At=[e]:At.push(e)}var Mu=Ja(null),cl=null,ht=null;function Dt(e,a,t){Ne(Mu,a._currentValue),a._currentValue=t}function gt(e){e._currentValue=Mu.current,ke(Mu)}function Yi(e,a,t){for(;e!==null;){var l=e.alternate;if((e.childLanes&a)!==a?(e.childLanes|=a,l!==null&&(l.childLanes|=a)):l!==null&&(l.childLanes&a)!==a&&(l.childLanes|=a),e===t)break;e=e.return}}function Ru(e,a,t,l){var n=e.child;for(n!==null&&(n.return=e);n!==null;){var i=n.dependencies;if(i!==null){var c=n.child;i=i.firstContext;e:for(;i!==null;){var o=i;i=n;for(var s=0;s<a.length;s++)if(o.context===a[s]){i.lanes|=t,o=i.alternate,o!==null&&(o.lanes|=t),Yi(i.return,t,e),l||(c=null);break e}i=o.next}}else if(n.tag===18){if(c=n.return,c===null)throw Error(f(341));c.lanes|=t,i=c.alternate,i!==null&&(i.lanes|=t),Yi(c,t,e),c=null}else n.tag===13&&n.memoizedState!==null&&n.memoizedState.dehydrated===null?(n.lanes|=t,c=n.alternate,c!==null&&(c.lanes|=t),Yi(n.return,t,e),c=n.child,c=c!==null?c.sibling:null):c=n.child;if(c!==null)c.return=n;else for(c=n;c!==null;){if(c===e){c=null;break}if(n=c.sibling,n!==null){n.return=c.return,c=n;break}c=c.return}n=c}}function ul(e,a,t,l){e=null;for(var n=a,i=!1;n!==null;){if(!i){if((n.flags&524288)!==0)i=!0;else if((n.flags&262144)!==0)break}if(n.tag===10){var c=n.alternate;if(c===null)throw Error(f(387));if(c=c.memoizedProps,c!==null){var o=n.type;za(n.pendingProps.value,c.value)||(e!==null?e.push(o):e=[o])}}else if(n===mi.current){if(c=n.alternate,c===null)throw Error(f(387));c.memoizedState.memoizedState!==n.memoizedState.memoizedState&&(e!==null?e.push(fn):e=[fn])}n=n.return}return e!==null&&Ru(a,e,t,l),a.flags|=262144,e!==null}function Li(e){for(e=e.firstContext;e!==null;){if(!za(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function ol(e){cl=e,ht=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Fe(e){return Wr(cl,e)}function Xi(e,a){return cl===null&&ol(e),Wr(e,a)}function Wr(e,a){var t=a._currentValue;if(a={context:a,memoizedValue:t,next:null},ht===null){if(e===null)throw Error(f(308));ht=a,e.dependencies={lanes:0,firstContext:a},e.flags|=524288}else ht=ht.next=a;return t}var _1=typeof AbortController<"u"?AbortController:function(){var e=[],a=this.signal={aborted:!1,addEventListener:function(t,l){e.push(l)}};this.abort=function(){a.aborted=!0,e.forEach(function(t){return t()})}},N1=v.unstable_scheduleCallback,j1=v.unstable_NormalPriority,we={$$typeof:xe,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Uu(){return{controller:new _1,data:new Map,refCount:0}}function Mn(e){e.refCount--,e.refCount===0&&N1(j1,function(){e.controller.abort()})}function Ir(e,a){if((e.pendingLanes&4194048)!==0){var t=e.transitionTypes;for(t===null&&(t=e.transitionTypes=[]),e=0;e<a.length;e++){var l=a[e];t.indexOf(l)===-1&&t.push(l)}}}var Rn=null;function E1(e){var a=e.transitionTypes;return e.transitionTypes=null,a}var Un=null,Hu=0,sl=0,Yl=null;function T1(e,a){if(Un===null){var t=Un=[];Hu=0,sl=Io(),Yl={status:"pending",value:void 0,then:function(l){t.push(l)}}}return Hu++,a.then(Pr,Pr),a}function Pr(){if(--Hu===0&&(Rn=null,Un!==null)){Yl!==null&&(Yl.status="fulfilled");var e=Un;Un=null,sl=0,Yl=null;for(var a=0;a<e.length;a++)(0,e[a])()}}function A1(e,a){var t=[],l={status:"pending",value:null,reason:null,then:function(n){t.push(n)}};return e.then(function(){l.status="fulfilled",l.value=a;for(var n=0;n<t.length;n++)(0,t[n])(a)},function(n){for(l.status="rejected",l.reason=n,n=0;n<t.length;n++)(0,t[n])(void 0)}),l}var ef=R.S;R.S=function(e,a){if(Kd=pa(),typeof a=="object"&&a!==null&&typeof a.then=="function"&&T1(e,a),Rn!==null)for(var t=nn;t!==null;)Ir(t,Rn),t=t.next;if(t=e.types,t!==null){for(var l=nn;l!==null;)Ir(l,t),l=l.next;if(sl!==0){l=Rn,l===null&&(l=Rn=[]);for(var n=0;n<t.length;n++){var i=t[n];l.indexOf(i)===-1&&l.push(i)}}}ef!==null&&ef(e,a)};var rl=Ja(null);function wu(){var e=rl.current;return e!==null?e:ze.pooledCache}function Vi(e,a){a===null?Ne(rl,rl.current):Ne(rl,a.pool)}function af(){var e=wu();return e===null?null:{parent:we._currentValue,pool:e}}var Ll=Error(f(460)),Gu=Error(f(474)),Qi=Error(f(542)),Zi={then:function(){}};function tf(e){return e=e.status,e==="fulfilled"||e==="rejected"}function lf(e,a,t){switch(t=e[t],t===void 0?e.push(a):t!==a&&(a.then(ka,ka),a=t),a.status){case"fulfilled":return a.value;case"rejected":throw e=a.reason,cf(e),e===void 0&&!("reason"in a)?Error(f(600)):e;default:if(typeof a.status=="string")a.then(ka,ka);else{if(e=ze,e!==null&&100<e.shellSuspendCounter)throw Error(f(482));e=a,e.status="pending",e.then(function(l){if(a.status==="pending"){var n=a;n.status="fulfilled",n.value=l}},function(l){if(a.status==="pending"){var n=a;n.status="rejected",n.reason=l}})}switch(a.status){case"fulfilled":return a.value;case"rejected":throw e=a.reason,cf(e),e}throw dl=a,Ll}}function fl(e){try{var a=e._init;return a(e._payload)}catch(t){throw t!==null&&typeof t=="object"&&typeof t.then=="function"?(dl=t,Ll):t}}var dl=null;function nf(){if(dl===null)throw Error(f(459));var e=dl;return dl=null,e}function cf(e){if(e===Ll||e===Qi)throw Error(f(483))}var Xl=null,Hn=0;function Ji(e){var a=Hn;return Hn+=1,Xl===null&&(Xl=[]),lf(Xl,e,a)}function Ot(e,a){a=a.props.ref,e.ref=a!==void 0?a:null}function Ki(e,a){throw a.$$typeof===w?Error(f(525)):(e=Object.prototype.toString.call(a),Error(f(31,e==="[object Object]"?"object with keys {"+Object.keys(a).join(", ")+"}":e)))}function uf(e){function a(h,r){if(e){var b=h.deletions;b===null?(h.deletions=[r],h.flags|=16):b.push(r)}}function t(h,r){if(!e)return null;for(;r!==null;)a(h,r),r=r.sibling;return null}function l(h){for(var r=new Map;h!==null;)h.key===null?r.set(h.index,h):r.set(h.key,h),h=h.sibling;return r}function n(h,r){return h=dt(h,r),h.index=0,h.sibling=null,h}function i(h,r,b){return h.index=b,e?(b=h.alternate,b!==null?(b=b.index,b<r?(h.flags|=2,r):b):(h.flags|=134217730,r)):(h.flags|=1048576,r)}function c(h){return e&&h.alternate===null&&(h.flags|=134217730),h}function o(h,r,b,z){return r===null||r.tag!==6?(r=Tu(b,h.mode,z),r.return=h,r):(r=n(r,b),r.return=h,r)}function s(h,r,b,z){var D=b.type;return D===Re?(h=y(h,r,b.props.children,z,b.key),Ot(h,b),h):r!==null&&(r.elementType===D||typeof D=="object"&&D!==null&&D.$$typeof===de&&fl(D)===r.type)?(r=n(r,b.props),Ot(r,b),r.return=h,r):(r=wi(b.type,b.key,b.props,null,h.mode,z),Ot(r,b),r.return=h,r)}function g(h,r,b,z){return r===null||r.tag!==4||r.stateNode.containerInfo!==b.containerInfo||r.stateNode.implementation!==b.implementation?(r=Au(b,h.mode,z),r.return=h,r):(r=n(r,b.children||[]),r.return=h,r)}function y(h,r,b,z,D){return r===null||r.tag!==7?(r=nl(b,h.mode,z,D),r.return=h,r):(r=n(r,b),r.return=h,r)}function _(h,r,b){if(typeof r=="string"&&r!==""||typeof r=="number"||typeof r=="bigint")return r=Tu(""+r,h.mode,b),r.return=h,r;if(typeof r=="object"&&r!==null){switch(r.$$typeof){case Ye:return b=wi(r.type,r.key,r.props,null,h.mode,b),Ot(b,r),b.return=h,b;case pe:return r=Au(r,h.mode,b),r.return=h,r;case de:return r=fl(r),_(h,r,b)}if(se(r)||q(r))return r=nl(r,h.mode,b,null),r.return=h,r;if(typeof r.then=="function")return _(h,Ji(r),b);if(r.$$typeof===xe)return _(h,Xi(h,r),b);Ki(h,r)}return null}function m(h,r,b,z){var D=r!==null?r.key:null;if(typeof b=="string"&&b!==""||typeof b=="number"||typeof b=="bigint")return D!==null?null:o(h,r,""+b,z);if(typeof b=="object"&&b!==null){switch(b.$$typeof){case Ye:return b.key===D?s(h,r,b,z):null;case pe:return b.key===D?g(h,r,b,z):null;case de:return b=fl(b),m(h,r,b,z)}if(se(b)||q(b))return D!==null?null:y(h,r,b,z,null);if(typeof b.then=="function")return m(h,r,Ji(b),z);if(b.$$typeof===xe)return m(h,r,Xi(h,b),z);Ki(h,b)}return null}function p(h,r,b,z,D){if(typeof z=="string"&&z!==""||typeof z=="number"||typeof z=="bigint")return h=h.get(b)||null,o(r,h,""+z,D);if(typeof z=="object"&&z!==null){switch(z.$$typeof){case Ye:return h=h.get(z.key===null?b:z.key)||null,s(r,h,z,D);case pe:return h=h.get(z.key===null?b:z.key)||null,g(r,h,z,D);case de:return z=fl(z),p(h,r,b,z,D)}if(se(z)||q(z))return h=h.get(b)||null,y(r,h,z,D,null);if(typeof z.then=="function")return p(h,r,b,Ji(z),D);if(z.$$typeof===xe)return p(h,r,b,Xi(r,z),D);Ki(r,z)}return null}function E(h,r,b,z){for(var D=null,te=null,G=r,L=r=0,qe=null;G!==null&&L<b.length;L++){G.index>L?(qe=G,G=null):qe=G.sibling;var ne=m(h,G,b[L],z);if(ne===null){G===null&&(G=qe);break}e&&G&&ne.alternate===null&&a(h,G),r=i(ne,r,L),te===null?D=ne:te.sibling=ne,te=ne,G=qe}if(L===b.length)return t(h,G),W&&mt(h,L),D;if(G===null){for(;L<b.length;L++)G=_(h,b[L],z),G!==null&&(r=i(G,r,L),te===null?D=G:te.sibling=G,te=G);return W&&mt(h,L),D}for(G=l(G);L<b.length;L++)qe=p(G,h,L,b[L],z),qe!==null&&(e&&(ne=qe.alternate,ne!==null&&G.delete(ne.key===null?L:ne.key)),r=i(qe,r,L),te===null?D=qe:te.sibling=qe,te=qe);return e&&G.forEach(function(Ft){return a(h,Ft)}),W&&mt(h,L),D}function M(h,r,b,z){if(b==null)throw Error(f(151));for(var D=null,te=null,G=r,L=r=0,qe=null,ne=b.next();G!==null&&!ne.done;L++,ne=b.next()){G.index>L?(qe=G,G=null):qe=G.sibling;var Ft=m(h,G,ne.value,z);if(Ft===null){G===null&&(G=qe);break}e&&G&&Ft.alternate===null&&a(h,G),r=i(Ft,r,L),te===null?D=Ft:te.sibling=Ft,te=Ft,G=qe}if(ne.done)return t(h,G),W&&mt(h,L),D;if(G===null){for(;!ne.done;L++,ne=b.next())ne=_(h,ne.value,z),ne!==null&&(r=i(ne,r,L),te===null?D=ne:te.sibling=ne,te=ne);return W&&mt(h,L),D}for(G=l(G);!ne.done;L++,ne=b.next())ne=p(G,h,L,ne.value,z),ne!==null&&(e&&(qe=ne.alternate,qe!==null&&G.delete(qe.key===null?L:qe.key)),r=i(ne,r,L),te===null?D=ne:te.sibling=ne,te=ne);return e&&G.forEach(function(ov){return a(h,ov)}),W&&mt(h,L),D}function F(h,r,b,z){if(typeof b=="object"&&b!==null&&b.type===Re&&b.key===null&&b.props.ref===void 0&&(b=b.props.children),typeof b=="object"&&b!==null){switch(b.$$typeof){case Ye:e:{for(var D=b.key;r!==null;){if(r.key===D){if(D=b.type,D===Re){if(r.tag===7){t(h,r.sibling),z=n(r,b.props.children),Ot(z,b),z.return=h,h=z;break e}}else if(r.elementType===D||typeof D=="object"&&D!==null&&D.$$typeof===de&&fl(D)===r.type){t(h,r.sibling),z=n(r,b.props),Ot(z,b),z.return=h,h=z;break e}t(h,r);break}else a(h,r);r=r.sibling}b.type===Re?(z=nl(b.props.children,h.mode,z,b.key),Ot(z,b),z.return=h,h=z):(z=wi(b.type,b.key,b.props,null,h.mode,z),Ot(z,b),z.return=h,h=z)}return c(h);case pe:e:{for(D=b.key;r!==null;){if(r.key===D)if(r.tag===4&&r.stateNode.containerInfo===b.containerInfo&&r.stateNode.implementation===b.implementation){t(h,r.sibling),z=n(r,b.children||[]),z.return=h,h=z;break e}else{t(h,r);break}else a(h,r);r=r.sibling}z=Au(b,h.mode,z),z.return=h,h=z}return c(h);case de:return b=fl(b),F(h,r,b,z)}if(se(b))return E(h,r,b,z);if(q(b)){if(D=q(b),typeof D!="function")throw Error(f(150));return b=D.call(b),M(h,r,b,z)}if(typeof b.then=="function")return F(h,r,Ji(b),z);if(b.$$typeof===xe)return F(h,r,Xi(h,b),z);Ki(h,b)}return typeof b=="string"&&b!==""||typeof b=="number"||typeof b=="bigint"?(b=""+b,r!==null&&r.tag===6?(t(h,r.sibling),z=n(r,b),z.return=h,h=z):(t(h,r),z=Tu(b,h.mode,z),z.return=h,h=z),c(h)):t(h,r)}return function(h,r,b,z){try{Hn=0;var D=F(h,r,b,z);return Xl=null,D}catch(G){if(G===Ll||G===Qi)throw G;var te=da(29,G,null,h.mode);return te.lanes=z,te.return=h,te}finally{}}}var ml=uf(!0),of=uf(!1),Mt=!1;function Bu(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function qu(e,a){e=e.updateQueue,a.updateQueue===e&&(a.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Rt(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Ut(e,a,t){var l=e.updateQueue;if(l===null)return null;if(l=l.shared,(re&2)!==0){var n=l.pending;return n===null?a.next=a:(a.next=n.next,n.next=a),l.pending=a,a=Hi(e),Qr(e,null,t),a}return Ui(e,l,a,t),Hi(e)}function wn(e,a,t){if(a=a.updateQueue,a!==null&&(a=a.shared,(t&4194048)!==0)){var l=a.lanes;l&=e.pendingLanes,t|=l,a.lanes=t,ks(e,t)}}function Yu(e,a){var t=e.updateQueue,l=e.alternate;if(l!==null&&(l=l.updateQueue,t===l)){var n=null,i=null;if(t=t.firstBaseUpdate,t!==null){do{var c={lane:t.lane,tag:t.tag,payload:t.payload,callback:null,next:null};i===null?n=i=c:i=i.next=c,t=t.next}while(t!==null);i===null?n=i=a:i=i.next=a}else n=i=a;t={baseState:l.baseState,firstBaseUpdate:n,lastBaseUpdate:i,shared:l.shared,callbacks:l.callbacks},e.updateQueue=t;return}e=t.lastBaseUpdate,e===null?t.firstBaseUpdate=a:e.next=a,t.lastBaseUpdate=a}var Lu=!1;function Gn(){if(Lu){var e=Yl;if(e!==null)throw e}}function Bn(e,a,t,l){Lu=!1;var n=e.updateQueue;Mt=!1;var i=n.firstBaseUpdate,c=n.lastBaseUpdate,o=n.shared.pending;if(o!==null){n.shared.pending=null;var s=o,g=s.next;s.next=null,c===null?i=g:c.next=g,c=s;var y=e.alternate;y!==null&&(y=y.updateQueue,o=y.lastBaseUpdate,o!==c&&(o===null?y.firstBaseUpdate=g:o.next=g,y.lastBaseUpdate=s))}if(i!==null){var _=n.baseState;c=0,y=g=s=null,o=i;do{var m=o.lane&-536870913,p=m!==o.lane;if(p?(ae&m)===m:(l&m)===m){m!==0&&m===sl&&(Lu=!0),y!==null&&(y=y.next={lane:0,tag:o.tag,payload:o.payload,callback:null,next:null});e:{var E=e,M=o;m=a;var F=t;switch(M.tag){case 1:if(E=M.payload,typeof E=="function"){_=E.call(F,_,m);break e}_=E;break e;case 3:E.flags=E.flags&-65537|128;case 0:if(E=M.payload,m=typeof E=="function"?E.call(F,_,m):E,m==null)break e;_=C({},_,m);break e;case 2:Mt=!0}}m=o.callback,m!==null&&(e.flags|=64,p&&(e.flags|=8192),p=n.callbacks,p===null?n.callbacks=[m]:p.push(m))}else p={lane:m,tag:o.tag,payload:o.payload,callback:o.callback,next:null},y===null?(g=y=p,s=_):y=y.next=p,c|=m;if(o=o.next,o===null){if(o=n.shared.pending,o===null)break;p=o,o=p.next,p.next=null,n.lastBaseUpdate=p,n.shared.pending=null}}while(!0);y===null&&(s=_),n.baseState=s,n.firstBaseUpdate=g,n.lastBaseUpdate=y,i===null&&(n.shared.lanes=0),Lt|=c,e.lanes=c,e.memoizedState=_}}function sf(e,a){if(typeof e!="function")throw Error(f(191,e));e.call(a)}function rf(e,a){var t=e.callbacks;if(t!==null)for(e.callbacks=null,e=0;e<t.length;e++)sf(t[e],a)}var Ht=Ja(null),ki=Ja(0);function ff(e,a){e=xt,Ne(ki,e),Ne(Ht,a),xt=e|a.baseLanes}function Xu(){Ne(ki,xt),Ne(Ht,Ht.current)}function Vu(){xt=ki.current,ke(Ht),ke(ki)}var We=Ja(null),la=null;function wt(e){var a=e.alternate;Ne(Ie,Ie.current&1),Ne(We,e),la===null&&(a===null||Ht.current!==null||a.memoizedState!==null)&&(la=e)}function Qu(e){Ne(Ie,Ie.current),Ne(We,e),la===null&&(la=e)}function df(e){e.tag===22?(Ne(Ie,Ie.current),Ne(We,e),la===null&&(la=e)):Gt()}function Gt(){Ne(Ie,Ie.current),Ne(We,We.current)}function _a(e){ke(We),la===e&&(la=null),ke(Ie)}var Ie=Ja(0);function qn(e,a){Ne(We,We.current),Ne(Ie,a)}function Zu(e){ke(Ie),ke(We),la===e&&(la=null)}function $i(e){for(var a=e;a!==null;){if(a.tag===13){var t=a.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||hs(t)||gs(t)))return a}else if(a.tag===19&&a.memoizedProps.revealOrder!=="independent"){if((a.flags&128)!==0)return a}else if(a.child!==null){a.child.return=a,a=a.child;continue}if(a===e)break;for(;a.sibling===null;){if(a.return===null||a.return===e)return null;a=a.return}a.sibling.return=a.return,a=a.sibling}return null}var vt=0,$=null,ye=null,Ge=null,Fi=!1,Vl=!1,hl=!1,Wi=0,Yn=0,Ql=null,C1=0;function De(){throw Error(f(321))}function Ju(e,a){if(a===null)return!1;for(var t=0;t<a.length&&t<e.length;t++)if(!za(e[t],a[t]))return!1;return!0}function Ku(e,a,t,l,n,i){return vt=i,$=a,a.memoizedState=null,a.updateQueue=null,a.lanes=0,R.H=e===null||e.memoizedState===null?$f:Ff,hl=!1,i=t(l,n),hl=!1,Vl&&(i=hf(a,t,l,n)),mf(e),i}function mf(e){R.H=nc;var a=ye!==null&&ye.next!==null;if(vt=0,Ge=ye=$=null,Fi=!1,Yn=0,Ql=null,a)throw Error(f(300));e===null||Be||(e=e.dependencies,e!==null&&Li(e)&&(Be=!0))}function hf(e,a,t,l){$=e;var n=0;do{if(Vl&&(Ql=null),Yn=0,Vl=!1,25<=n)throw Error(f(301));if(n+=1,Ge=ye=null,e.updateQueue!=null){var i=e.updateQueue;i.lastEffect=null,i.events=null,i.stores=null,i.memoCache!=null&&(i.memoCache.index=0)}R.H=G1,i=a(t,l)}while(Vl);return i}function D1(){var e=R.H,a=e.useState()[0];return a=typeof a.then=="function"?Ln(a):a,e=e.useState()[0],(ye!==null?ye.memoizedState:null)!==e&&($.flags|=1024),a}function ku(){var e=Wi!==0;return Wi=0,e}function $u(e,a,t){a.updateQueue=e.updateQueue,a.flags&=-2053,e.lanes&=~t}function Fu(e){if(Fi){for(e=e.memoizedState;e!==null;){var a=e.queue;a!==null&&(a.pending=null),e=e.next}Fi=!1}vt=0,Ge=ye=$=null,Vl=!1,Yn=Wi=0,Ql=null}function ca(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Ge===null?$.memoizedState=Ge=e:Ge=Ge.next=e,Ge}function He(){if(ye===null){var e=$.alternate;e=e!==null?e.memoizedState:null}else e=ye.next;var a=Ge===null?$.memoizedState:Ge.next;if(a!==null)Ge=a,ye=e;else{if(e===null)throw $.alternate===null?Error(f(467)):Error(f(310));ye=e,e={memoizedState:ye.memoizedState,baseState:ye.baseState,baseQueue:ye.baseQueue,queue:ye.queue,next:null},Ge===null?$.memoizedState=Ge=e:Ge=Ge.next=e}return Ge}function Ii(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Ln(e){var a=Yn;return Yn+=1,Ql===null&&(Ql=[]),e=lf(Ql,e,a),a=$,(Ge===null?a.memoizedState:Ge.next)===null&&(a=a.alternate,R.H=a===null||a.memoizedState===null?$f:Ff),e}function Pi(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Ln(e);if(e.$$typeof===N)return;if(e.$$typeof===xe)return Fe(e)}throw Error(f(438,String(e)))}function Wu(e){var a=null,t=$.updateQueue;if(t!==null&&(a=t.memoCache),a==null){var l=$.alternate;l!==null&&(l=l.updateQueue,l!==null&&(l=l.memoCache,l!=null&&(a={data:l.data.map(function(n){return n.slice()}),index:0})))}if(a==null&&(a={data:[],index:0}),t===null&&(t=Ii(),$.updateQueue=t),t.memoCache=a,t=a.data[a.index],t===void 0)for(t=a.data[a.index]=Array(e),l=0;l<e;l++)t[l]=Wt;return a.index++,t}function bt(e,a){return typeof a=="function"?a(e):a}function ec(e){var a=He();return Iu(a,ye,e)}function Iu(e,a,t){var l=e.queue;if(l===null)throw Error(f(311));l.lastRenderedReducer=t;var n=e.baseQueue,i=l.pending;if(i!==null){if(n!==null){var c=n.next;n.next=i.next,i.next=c}a.baseQueue=n=i,l.pending=null}if(i=e.baseState,n===null)e.memoizedState=i;else{a=n.next;var o=c=null,s=null,g=a,y=!1;do{var _=g.lane&-536870913;if(_!==g.lane?(ae&_)===_:(vt&_)===_){var m=g.revertLane;if(m===0)s!==null&&(s=s.next={lane:0,revertLane:0,gesture:null,action:g.action,hasEagerState:g.hasEagerState,eagerState:g.eagerState,next:null}),_===sl&&(y=!0);else if((vt&m)===m){g=g.next,m===sl&&(y=!0);continue}else _={lane:0,revertLane:g.revertLane,gesture:null,action:g.action,hasEagerState:g.hasEagerState,eagerState:g.eagerState,next:null},s===null?(o=s=_,c=i):s=s.next=_,$.lanes|=m,Lt|=m;_=g.action,hl&&t(i,_),i=g.hasEagerState?g.eagerState:t(i,_)}else m={lane:_,revertLane:g.revertLane,gesture:g.gesture,action:g.action,hasEagerState:g.hasEagerState,eagerState:g.eagerState,next:null},s===null?(o=s=m,c=i):s=s.next=m,$.lanes|=_,Lt|=_;g=g.next}while(g!==null&&g!==a);if(s===null?c=i:s.next=o,!za(i,e.memoizedState)&&(Be=!0,y&&(t=Yl,t!==null)))throw t;e.memoizedState=i,e.baseState=c,e.baseQueue=s,l.lastRenderedState=i}return n===null&&(l.lanes=0),[e.memoizedState,l.dispatch]}function Pu(e){var a=He(),t=a.queue;if(t===null)throw Error(f(311));t.lastRenderedReducer=e;var l=t.dispatch,n=t.pending,i=a.memoizedState;if(n!==null){t.pending=null;var c=n=n.next;do i=e(i,c.action),c=c.next;while(c!==n);za(i,a.memoizedState)||(Be=!0),a.memoizedState=i,a.baseQueue===null&&(a.baseState=i),t.lastRenderedState=i}return[i,l]}function gf(e,a,t){var l=$,n=He(),i=W;if(i){if(t===void 0)throw Error(f(407));t=t()}else t=a();var c=!za((ye||n).memoizedState,t);if(c&&(n.memoizedState=t,Be=!0),n=n.queue,to(pf.bind(null,l,n,e),[e]),e=n.getSnapshot!==a||c||Ge!==null&&(Ge.memoizedState.tag&1)!==0,Zl(e?9:8,{destroy:void 0},bf.bind(null,l,n,t,a),null),e){if(l.flags|=2048,ze===null)throw Error(f(349));i||(vt&127)!==0||vf(l,a,t)}return t}function vf(e,a,t){e.flags|=16384,e={getSnapshot:a,value:t},a=$.updateQueue,a===null?(a=Ii(),$.updateQueue=a,a.stores=[e]):(t=a.stores,t===null?a.stores=[e]:t.push(e))}function bf(e,a,t,l){a.value=t,a.getSnapshot=l,yf(a)&&xf(e)}function pf(e,a,t){return t(function(){yf(a)&&xf(e)})}function yf(e){var a=e.getSnapshot;e=e.value;try{var t=a();return!za(e,t)}catch{return!0}}function xf(e){var a=ll(e,2);a!==null&&va(a,e,2)}function eo(e){var a=ca();if(typeof e=="function"){var t=e;if(e=t(),hl){Nt(!0);try{t()}finally{Nt(!1)}}}return a.memoizedState=a.baseState=e,a.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:bt,lastRenderedState:e},a}function Sf(e,a,t,l){return e.baseState=t,Iu(e,ye,typeof l=="function"?l:bt)}function O1(e,a,t,l,n){if(lc(e))throw Error(f(485));if(e=a.action,e!==null){var i={payload:n,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(c){i.listeners.push(c)}};R.T!==null?t(!0):i.isTransition=!1,l(i),t=a.pending,t===null?(i.next=a.pending=i,zf(a,i)):(i.next=t.next,a.pending=t.next=i)}}function zf(e,a){var t=a.action,l=a.payload,n=e.state;if(a.isTransition){var i=R.T,c={};c.types=i!==null?i.types:null,R.T=c;try{var o=t(n,l),s=R.S;s!==null&&s(c,o),_f(e,a,o)}catch(g){ao(e,a,g)}finally{i!==null&&c.types!==null&&(i.types=c.types),R.T=i}}else try{i=t(n,l),_f(e,a,i)}catch(g){ao(e,a,g)}}function _f(e,a,t){t!==null&&typeof t=="object"&&typeof t.then=="function"?t.then(function(l){Nf(e,a,l)},function(l){return ao(e,a,l)}):Nf(e,a,t)}function Nf(e,a,t){a.status="fulfilled",a.value=t,jf(a),e.state=t,a=e.pending,a!==null&&(t=a.next,t===a?e.pending=null:(t=t.next,a.next=t,zf(e,t)))}function ao(e,a,t){var l=e.pending;if(e.pending=null,l!==null){l=l.next;do a.status="rejected",a.reason=t,jf(a),a=a.next;while(a!==l)}e.action=null}function jf(e){e=e.listeners;for(var a=0;a<e.length;a++)(0,e[a])()}function Ef(e,a){return a}function Tf(e,a){if(W){var t=ze.formState;if(t!==null){e:{var l=$;if(W){if(je){a:{for(var n=je,i=Ua;n.nodeType!==8;){if(!i){n=null;break a}if(n=wa(n.nextSibling),n===null){n=null;break a}}i=n.data,n=i==="F!"||i==="F"?n:null}if(n){je=wa(n.nextSibling),l=n.data==="F!";break e}}Ct(l)}l=!1}l&&(a=t[0])}}return t=ca(),t.memoizedState=t.baseState=a,l={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ef,lastRenderedState:a},t.queue=l,t=Jf.bind(null,$,l),l.dispatch=t,l=eo(!1),i=uo.bind(null,$,!1,l.queue),l=ca(),n={state:a,dispatch:null,action:e,pending:null},l.queue=n,t=O1.bind(null,$,n,i,t),n.dispatch=t,l.memoizedState=e,[a,t,!1]}function Af(e){var a=He();return Cf(a,ye,e)}function Cf(e,a,t){if(a=Iu(e,a,Ef)[0],e=ec(bt)[0],typeof a=="object"&&a!==null&&typeof a.then=="function")try{var l=Ln(a)}catch(c){throw c===Ll?Qi:c}else l=a;a=He();var n=a.queue,i=n.dispatch;return t!==a.memoizedState&&($.flags|=2048,Zl(9,{destroy:void 0},M1.bind(null,n,t),null)),[l,i,e]}function M1(e,a){e.action=a}function Df(e){var a=He(),t=ye;if(t!==null)return Cf(a,t,e);He(),a=a.memoizedState,t=He();var l=t.queue.dispatch;return t.memoizedState=e,[a,l,!1]}function Zl(e,a,t,l){return e={tag:e,create:t,deps:l,inst:a,next:null},a=$.updateQueue,a===null&&(a=Ii(),$.updateQueue=a),t=a.lastEffect,t===null?a.lastEffect=e.next=e:(l=t.next,t.next=e,e.next=l,a.lastEffect=e),e}function Of(){return He().memoizedState}function ac(e,a,t,l){var n=ca();$.flags|=e,n.memoizedState=Zl(1|a,{destroy:void 0},t,l===void 0?null:l)}function tc(e,a,t,l){var n=He();l=l===void 0?null:l;var i=n.memoizedState.inst;ye!==null&&l!==null&&Ju(l,ye.memoizedState.deps)?n.memoizedState=Zl(a,i,t,l):($.flags|=e,n.memoizedState=Zl(1|a,i,t,l))}function Mf(e,a){ac(8390656,8,e,a)}function to(e,a){tc(2048,8,e,a)}function R1(e){$.flags|=4;var a=$.updateQueue;if(a===null)a=Ii(),$.updateQueue=a,a.events=[e];else{var t=a.events;t===null?a.events=[e]:t.push(e)}}function Rf(e){var a=He().memoizedState;return R1({ref:a,nextImpl:e}),function(){if((re&2)!==0)throw Error(f(440));return a.impl.apply(void 0,arguments)}}function Uf(e,a){return tc(4,2,e,a)}function Hf(e,a){return tc(4,4,e,a)}function wf(e,a){if(typeof a=="function"){e=e();var t=a(e);return function(){typeof t=="function"?t():a(null)}}if(a!=null)return e=e(),a.current=e,function(){a.current=null}}function Gf(e,a,t){t=t!=null?t.concat([e]):null,tc(4,4,wf.bind(null,a,e),t)}function lo(){}function Bf(e,a){var t=He();a=a===void 0?null:a;var l=t.memoizedState;return a!==null&&Ju(a,l[1])?l[0]:(t.memoizedState=[e,a],e)}function qf(e,a){var t=He();a=a===void 0?null:a;var l=t.memoizedState;if(a!==null&&Ju(a,l[1]))return l[0];if(l=e(),hl){Nt(!0);try{e()}finally{Nt(!1)}}return t.memoizedState=[l,a],l}function no(e,a,t){return t===void 0||(vt&1073741824)!==0&&(ae&261930)===0?e.memoizedState=a:(e.memoizedState=t,e=$d(),$.lanes|=e,Lt|=e,t)}function Yf(e,a,t,l){return za(t,a)?t:Ht.current!==null?(e=no(e,t,l),za(e,a)||(Be=!0),e):(vt&106)===0||(vt&1073741824)!==0&&(ae&261930)===0?(Be=!0,e.memoizedState=t):(e=$d(),$.lanes|=e,Lt|=e,a)}function Lf(e,a,t,l,n){var i=Z.p;Z.p=i!==0&&8>i?i:8;var c=R.T,o={};o.types=c!==null?c.types:null,R.T=o,uo(e,!1,a,t);try{var s=n(),g=R.S;if(g!==null&&g(o,s),s!==null&&typeof s=="object"&&typeof s.then=="function"){var y=A1(s,l);Xn(e,a,y,Ta(e))}else Xn(e,a,l,Ta(e))}catch(_){Xn(e,a,{then:function(){},status:"rejected",reason:_},Ta())}finally{Z.p=i,c!==null&&o.types!==null&&(c.types=o.types),R.T=c}}function U1(){}function io(e,a,t,l){if(e.tag!==5)throw Error(f(476));var n=Xf(e).queue;Lf(e,n,a,ct,t===null?U1:function(){return Vf(e),t(l)})}function Xf(e){var a=e.memoizedState;if(a!==null)return a;a={memoizedState:ct,baseState:ct,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:bt,lastRenderedState:ct},next:null};var t={};return a.next={memoizedState:t,baseState:t,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:bt,lastRenderedState:t},next:null},e.memoizedState=a,e=e.alternate,e!==null&&(e.memoizedState=a),a}function Vf(e){var a=Xf(e);a.next===null&&(a=e.alternate.memoizedState),Xn(e,a.next.queue,{},Ta())}function co(){return Fe(fn)}function Qf(){return He().memoizedState}function Zf(){return He().memoizedState}function H1(e){for(var a=e.return;a!==null;){switch(a.tag){case 24:case 3:var t=Ta();e=Rt(t);var l=Ut(a,e,t);l!==null&&(va(l,a,t),wn(l,a,t)),a={cache:Uu()},e.payload=a;return}a=a.return}}function w1(e,a,t){var l=Ta();t={lane:l,revertLane:0,gesture:null,action:t,hasEagerState:!1,eagerState:null,next:null},lc(e)?Kf(a,t):(t=ju(e,a,t,l),t!==null&&(va(t,e,l),kf(t,a,l)))}function Jf(e,a,t){var l=Ta();Xn(e,a,t,l)}function Xn(e,a,t,l){var n={lane:l,revertLane:0,gesture:null,action:t,hasEagerState:!1,eagerState:null,next:null};if(lc(e))Kf(a,n);else{var i=e.alternate;if(e.lanes===0&&(i===null||i.lanes===0)&&(i=a.lastRenderedReducer,i!==null))try{var c=a.lastRenderedState,o=i(c,t);if(n.hasEagerState=!0,n.eagerState=o,za(o,c))return Ui(e,a,n,0),ze===null&&Ri(),!1}catch{}finally{}if(t=ju(e,a,n,l),t!==null)return va(t,e,l),kf(t,a,l),!0}return!1}function uo(e,a,t,l){if(l={lane:2,revertLane:Io(),gesture:null,action:l,hasEagerState:!1,eagerState:null,next:null},lc(e)){if(a)throw Error(f(479))}else a=ju(e,t,l,2),a!==null&&va(a,e,2)}function lc(e){var a=e.alternate;return e===$||a!==null&&a===$}function Kf(e,a){Vl=Fi=!0;var t=e.pending;t===null?a.next=a:(a.next=t.next,t.next=a),e.pending=a}function kf(e,a,t){if((t&4194048)!==0){var l=a.lanes;l&=e.pendingLanes,t|=l,a.lanes=t,ks(e,t)}}var nc={readContext:Fe,use:Pi,useCallback:De,useContext:De,useEffect:De,useImperativeHandle:De,useLayoutEffect:De,useInsertionEffect:De,useMemo:De,useReducer:De,useRef:De,useState:De,useDebugValue:De,useDeferredValue:De,useTransition:De,useSyncExternalStore:De,useId:De,useHostTransitionStatus:De,useFormState:De,useActionState:De,useOptimistic:De,useMemoCache:De,useCacheRefresh:De,useEffectEvent:De},$f={readContext:Fe,use:Pi,useCallback:function(e,a){return ca().memoizedState=[e,a===void 0?null:a],e},useContext:Fe,useEffect:Mf,useImperativeHandle:function(e,a,t){t=t!=null?t.concat([e]):null,ac(4194308,4,wf.bind(null,a,e),t)},useLayoutEffect:function(e,a){return ac(4194308,4,e,a)},useInsertionEffect:function(e,a){ac(4,2,e,a)},useMemo:function(e,a){var t=ca();a=a===void 0?null:a;var l=e();if(hl){Nt(!0);try{e()}finally{Nt(!1)}}return t.memoizedState=[l,a],l},useReducer:function(e,a,t){var l=ca();if(t!==void 0){var n=t(a);if(hl){Nt(!0);try{t(a)}finally{Nt(!1)}}}else n=a;return l.memoizedState=l.baseState=n,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:n},l.queue=e,e=e.dispatch=w1.bind(null,$,e),[l.memoizedState,e]},useRef:function(e){var a=ca();return e={current:e},a.memoizedState=e},useState:function(e){e=eo(e);var a=e.queue,t=Jf.bind(null,$,a);return a.dispatch=t,[e.memoizedState,t]},useDebugValue:lo,useDeferredValue:function(e,a){var t=ca();return no(t,e,a)},useTransition:function(){var e=eo(!1);return e=Lf.bind(null,$,e.queue,!0,!1),ca().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,a,t){var l=$,n=ca();if(W){if(t===void 0)throw Error(f(407));t=t()}else{if(t=a(),ze===null)throw Error(f(349));(ae&127)!==0||vf(l,a,t)}n.memoizedState=t;var i={value:t,getSnapshot:a};return n.queue=i,Mf(pf.bind(null,l,i,e),[e]),l.flags|=2048,Zl(9,{destroy:void 0},bf.bind(null,l,i,t,a),null),t},useId:function(){var e=ca(),a=ze.identifierPrefix;if(W){var t=Fa,l=$a;t=(l&~(1<<32-xa(l)-1)).toString(32)+t,a="_"+a+"R_"+t,t=Wi++,0<t&&(a+="H"+t.toString(32)),a+="_"}else t=C1++,a="_"+a+"r_"+t.toString(32)+"_";return e.memoizedState=a},useHostTransitionStatus:co,useFormState:Tf,useActionState:Tf,useOptimistic:function(e){var a=ca();a.memoizedState=a.baseState=e;var t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return a.queue=t,a=uo.bind(null,$,!0,t),t.dispatch=a,[e,a]},useMemoCache:Wu,useCacheRefresh:function(){return ca().memoizedState=H1.bind(null,$)},useEffectEvent:function(e){var a=ca(),t={impl:e};return a.memoizedState=t,function(){if((re&2)!==0)throw Error(f(440));return t.impl.apply(void 0,arguments)}}},Ff={readContext:Fe,use:Pi,useCallback:Bf,useContext:Fe,useEffect:to,useImperativeHandle:Gf,useInsertionEffect:Uf,useLayoutEffect:Hf,useMemo:qf,useReducer:ec,useRef:Of,useState:function(){return ec(bt)},useDebugValue:lo,useDeferredValue:function(e,a){var t=He();return Yf(t,ye.memoizedState,e,a)},useTransition:function(){var e=ec(bt)[0],a=He().memoizedState;return[typeof e=="boolean"?e:Ln(e),a]},useSyncExternalStore:gf,useId:Qf,useHostTransitionStatus:co,useFormState:Af,useActionState:Af,useOptimistic:function(e,a){var t=He();return Sf(t,ye,e,a)},useMemoCache:Wu,useCacheRefresh:Zf,useEffectEvent:Rf},G1={readContext:Fe,use:Pi,useCallback:Bf,useContext:Fe,useEffect:to,useImperativeHandle:Gf,useInsertionEffect:Uf,useLayoutEffect:Hf,useMemo:qf,useReducer:Pu,useRef:Of,useState:function(){return Pu(bt)},useDebugValue:lo,useDeferredValue:function(e,a){var t=He();return ye===null?no(t,e,a):Yf(t,ye.memoizedState,e,a)},useTransition:function(){var e=Pu(bt)[0],a=He().memoizedState;return[typeof e=="boolean"?e:Ln(e),a]},useSyncExternalStore:gf,useId:Qf,useHostTransitionStatus:co,useFormState:Df,useActionState:Df,useOptimistic:function(e,a){var t=He();return ye!==null?Sf(t,ye,e,a):(t.baseState=e,[e,t.queue.dispatch])},useMemoCache:Wu,useCacheRefresh:Zf,useEffectEvent:Rf};function oo(e,a,t,l){a=e.memoizedState,t=t(l,a),t=t==null?a:C({},a,t),e.memoizedState=t,e.lanes===0&&(e.updateQueue.baseState=t)}var so={enqueueSetState:function(e,a,t){e=e._reactInternals;var l=Ta(),n=Rt(l);n.payload=a,t!=null&&(n.callback=t),a=Ut(e,n,l),a!==null&&(va(a,e,l),wn(a,e,l))},enqueueReplaceState:function(e,a,t){e=e._reactInternals;var l=Ta(),n=Rt(l);n.tag=1,n.payload=a,t!=null&&(n.callback=t),a=Ut(e,n,l),a!==null&&(va(a,e,l),wn(a,e,l))},enqueueForceUpdate:function(e,a){e=e._reactInternals;var t=Ta(),l=Rt(t);l.tag=2,a!=null&&(l.callback=a),a=Ut(e,l,t),a!==null&&(va(a,e,t),wn(a,e,t))}};function Wf(e,a,t,l,n,i,c){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(l,i,c):a.prototype&&a.prototype.isPureReactComponent?!An(t,l)||!An(n,i):!0}function If(e,a,t,l){e=a.state,typeof a.componentWillReceiveProps=="function"&&a.componentWillReceiveProps(t,l),typeof a.UNSAFE_componentWillReceiveProps=="function"&&a.UNSAFE_componentWillReceiveProps(t,l),a.state!==e&&so.enqueueReplaceState(a,a.state,null)}function gl(e,a){var t=a;if("ref"in a){t={};for(var l in a)l!=="ref"&&(t[l]=a[l])}if(e=e.defaultProps){t===a&&(t=C({},t));for(var n in e)t[n]===void 0&&(t[n]=e[n])}return t}function Pf(e){Mi(e)}function ed(e){console.error(e)}function ad(e){Mi(e)}function ic(e,a){try{var t=e.onUncaughtError;t(a.value,{componentStack:a.stack})}catch(l){setTimeout(function(){throw l})}}function td(e,a,t){try{var l=e.onCaughtError;l(t.value,{componentStack:t.stack,errorBoundary:a.tag===1?a.stateNode:null})}catch(n){setTimeout(function(){throw n})}}function ro(e,a,t){return t=Rt(t),t.tag=3,t.payload={element:null},t.callback=function(){ic(e,a)},t}function ld(e){return e=Rt(e),e.tag=3,e}function nd(e,a,t,l){var n=t.type.getDerivedStateFromError;if(typeof n=="function"){var i=l.value;e.payload=function(){return n(i)},e.callback=function(){td(a,t,l)}}var c=t.stateNode;c!==null&&typeof c.componentDidCatch=="function"&&(e.callback=function(){td(a,t,l),typeof n!="function"&&(Xt===null?Xt=new Set([this]):Xt.add(this));var o=l.stack;this.componentDidCatch(l.value,{componentStack:o!==null?o:""})})}function B1(e,a,t,l,n){if(t.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){if(a=t.alternate,a!==null&&ul(a,t,n,!0),t=We.current,t!==null){switch(t.tag){case 31:case 13:case 19:return la===null?Ec():t.alternate===null&&Oe===0&&(Oe=3),t.flags&=-257,t.flags|=65536,t.lanes=n,l===Zi?t.flags|=16384:(a=t.updateQueue,a===null?t.updateQueue=new Set([l]):a.add(l),$o(e,l,n)),!1;case 22:return t.flags|=65536,l===Zi?t.flags|=16384:(a=t.updateQueue,a===null?(a={transitions:null,markerInstances:null,retryQueue:new Set([l])},t.updateQueue=a):(t=a.retryQueue,t===null?a.retryQueue=new Set([l]):t.add(l)),$o(e,l,n)),!1}throw Error(f(435,t.tag))}return $o(e,l,n),Ec(),!1}if(W)return a=We.current,a!==null?((a.flags&65536)===0&&(a.flags|=256),a.flags|=65536,a.lanes=n,l!==Du&&(e=Error(f(422),{cause:l}),On(Oa(e,t)))):(l!==Du&&(a=Error(f(423),{cause:l}),On(Oa(a,t))),e=e.current.alternate,e.flags|=65536,n&=-n,e.lanes|=n,l=Oa(l,t),n=ro(e.stateNode,l,n),Yu(e,n),Oe!==4&&(Oe=2)),!1;var i=Error(f(520),{cause:l});if(i=Oa(i,t),Fn===null?Fn=[i]:Fn.push(i),Oe!==4&&(Oe=2),a===null)return!0;l=Oa(l,t),t=a;do{switch(t.tag){case 3:return t.flags|=65536,e=n&-n,t.lanes|=e,e=ro(t.stateNode,l,e),Yu(t,e),!1;case 1:if(a=t.type,i=t.stateNode,(t.flags&128)===0&&(typeof a.getDerivedStateFromError=="function"||i!==null&&typeof i.componentDidCatch=="function"&&(Xt===null||!Xt.has(i))))return t.flags|=65536,n&=-n,t.lanes|=n,n=ld(n),nd(n,e,t,l),Yu(t,n),!1;break;case 22:if(t.memoizedState!==null)return t.flags|=65536,!1}t=t.return}while(t!==null);return!1}var fo=Error(f(461)),Be=!1;function Le(e,a,t,l){a.child=e===null?of(a,null,t,l):ml(a,e.child,t,l)}function id(e,a,t,l,n){t=t.render;var i=a.ref;if("ref"in l){var c={};for(var o in l)o!=="ref"&&(c[o]=l[o])}else c=l;return ol(a),l=Ku(e,a,t,c,i,n),o=ku(),e!==null&&!Be?($u(e,a,n),pt(e,a,n)):(W&&o&&Bi(a),a.flags|=1,Le(e,a,l,n),a.child)}function cd(e,a,t,l,n){if(e===null){var i=t.type;return typeof i=="function"&&!Eu(i)&&i.defaultProps===void 0&&t.compare===null?(a.tag=15,a.type=i,ud(e,a,i,l,n)):(e=wi(t.type,null,l,a,a.mode,n),e.ref=a.ref,e.return=a,a.child=e)}if(i=e.child,!xo(e,n)){var c=i.memoizedProps;if(t=t.compare,t=t!==null?t:An,t(c,l)&&e.ref===a.ref)return pt(e,a,n)}return a.flags|=1,e=dt(i,l),e.ref=a.ref,e.return=a,a.child=e}function ud(e,a,t,l,n){if(e!==null){var i=e.memoizedProps;if(An(i,l)&&e.ref===a.ref)if(Be=!1,a.pendingProps=l=i,xo(e,n))(e.flags&131072)!==0&&(Be=!0);else return a.lanes=e.lanes,pt(e,a,n)}return mo(e,a,t,l,n)}function od(e,a,t,l){var n=l.children,i=e!==null?e.memoizedState:null;if(e===null&&a.stateNode===null&&(a.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),l.mode==="hidden"){if((a.flags&128)!==0){if(i=i!==null?i.baseLanes|t:t,e!==null){for(l=a.child=e.child,n=0;l!==null;)n=n|l.lanes|l.childLanes,l=l.sibling;l=n&~i}else l=0,a.child=null;return sd(e,a,i,t,l)}if((t&536870912)!==0)a.memoizedState={baseLanes:0,cachePool:null},e!==null&&Vi(a,i!==null?i.cachePool:null),i!==null?ff(a,i):Xu(),df(a);else return l=a.lanes=536870912,sd(e,a,i!==null?i.baseLanes|t:t,t,l)}else i!==null?(Vi(a,i.cachePool),ff(a,i),Gt(),a.memoizedState=null):(e!==null&&Vi(a,null),Xu(),Gt());return Le(e,a,n,t),a.child}function Vn(e,a){return e!==null&&e.tag===22||a.stateNode!==null||(a.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),a.sibling}function sd(e,a,t,l,n){var i=wu();return i=i===null?null:{parent:we._currentValue,pool:i},a.memoizedState={baseLanes:t,cachePool:i},e!==null&&Vi(a,null),Xu(),df(a),e!==null&&ul(e,a,l,!0),a.childLanes=n,null}function cc(e,a){return a=uc({mode:a.mode,children:a.children},e.mode),a.ref=e.ref,e.child=a,a.return=e,a}function rd(e,a,t){return ml(a,e.child,null,t),e=cc(a,a.pendingProps),e.flags|=2,_a(a),a.memoizedState=null,e}function q1(e,a,t){var l=a.pendingProps,n=(a.flags&128)!==0;if(a.flags&=-129,e===null){if(W){if(l.mode==="hidden")return e=cc(a,l),a.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Vn(null,e);if(Qu(a),(e=je)?(e=wm(e,Ua),e=e!==null&&e.data==="&"?e:null,e!==null&&(a.memoizedState={dehydrated:e,treeContext:Tt!==null?{id:$a,overflow:Fa}:null,retryLane:536870912,hydrationErrors:null},t=Jr(e),t.return=a,a.child=t,Ze=a,je=null)):e=null,e===null)throw Ct(a);return a.lanes=536870912,null}return cc(a,l)}var i=e.memoizedState;if(i!==null){var c=i.dehydrated;if(Qu(a),n)if(a.flags&256)a.flags&=-257,a=rd(e,a,t);else if(a.memoizedState!==null)a.child=e.child,a.flags|=128,a=null;else throw Error(f(558));else if(Be||ul(e,a,t,!1),n=(t&e.childLanes)!==0,Be||n){if(Ht.current===null){if(l=ze,l!==null&&(c=$s(l,t),c!==0&&c!==i.retryLane))throw i.retryLane=c,ll(e,c),va(l,e,c),fo;Ec()}a=rd(e,a,t)}else e=i.treeContext,je=wa(c.nextSibling),Ze=a,W=!0,At=null,Ua=!1,e!==null&&$r(a,e),a=cc(a,l),a.flags|=134221824;return a}return e=dt(e.child,{mode:l.mode,children:l.children}),e.ref=a.ref,a.child=e,e.return=a,e}function Jl(e,a){var t=a.ref;if(t===null)e!==null&&e.ref!==null&&(a.flags|=4194816);else{if(typeof t!="function"&&typeof t!="object")throw Error(f(284));(e===null||e.ref!==t)&&(a.flags|=4194816)}}function mo(e,a,t,l,n){return ol(a),t=Ku(e,a,t,l,void 0,n),l=ku(),e!==null&&!Be?($u(e,a,n),pt(e,a,n)):(W&&l&&Bi(a),a.flags|=1,Le(e,a,t,n),a.child)}function fd(e,a,t,l,n,i){return ol(a),a.updateQueue=null,t=hf(a,l,t,n),mf(e),l=ku(),e!==null&&!Be?($u(e,a,i),pt(e,a,i)):(W&&l&&Bi(a),a.flags|=1,Le(e,a,t,i),a.child)}function dd(e,a,t,l,n){if(ol(a),a.stateNode===null){var i=wl,c=t.contextType;typeof c=="object"&&c!==null&&(i=Fe(c)),i=new t(l,i),a.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=so,a.stateNode=i,i._reactInternals=a,i=a.stateNode,i.props=l,i.state=a.memoizedState,i.refs={},Bu(a),c=t.contextType,i.context=typeof c=="object"&&c!==null?Fe(c):wl,i.state=a.memoizedState,c=t.getDerivedStateFromProps,typeof c=="function"&&(oo(a,t,c,l),i.state=a.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof i.getSnapshotBeforeUpdate=="function"||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(c=i.state,typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount(),c!==i.state&&so.enqueueReplaceState(i,i.state,null),Bn(a,l,i,n),Gn(),i.state=a.memoizedState),typeof i.componentDidMount=="function"&&(a.flags|=4194308),l=!0}else if(e===null){i=a.stateNode;var o=a.memoizedProps,s=gl(t,o);i.props=s;var g=i.context,y=t.contextType;c=wl,typeof y=="object"&&y!==null&&(c=Fe(y));var _=t.getDerivedStateFromProps;y=typeof _=="function"||typeof i.getSnapshotBeforeUpdate=="function",o=a.pendingProps!==o,y||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(o||g!==c)&&If(a,i,l,c),Mt=!1;var m=a.memoizedState;i.state=m,Bn(a,l,i,n),Gn(),g=a.memoizedState,o||m!==g||Mt?(typeof _=="function"&&(oo(a,t,_,l),g=a.memoizedState),(s=Mt||Wf(a,t,s,l,m,g,c))?(y||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount()),typeof i.componentDidMount=="function"&&(a.flags|=4194308)):(typeof i.componentDidMount=="function"&&(a.flags|=4194308),a.memoizedProps=l,a.memoizedState=g),i.props=l,i.state=g,i.context=c,l=s):(typeof i.componentDidMount=="function"&&(a.flags|=4194308),l=!1)}else{i=a.stateNode,qu(e,a),c=a.memoizedProps,y=gl(t,c),i.props=y,_=a.pendingProps,m=i.context,g=t.contextType,s=wl,typeof g=="object"&&g!==null&&(s=Fe(g)),o=t.getDerivedStateFromProps,(g=typeof o=="function"||typeof i.getSnapshotBeforeUpdate=="function")||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(c!==_||m!==s)&&If(a,i,l,s),Mt=!1,m=a.memoizedState,i.state=m,Bn(a,l,i,n),Gn();var p=a.memoizedState;c!==_||m!==p||Mt||e!==null&&e.dependencies!==null&&Li(e.dependencies)?(typeof o=="function"&&(oo(a,t,o,l),p=a.memoizedState),(y=Mt||Wf(a,t,y,l,m,p,s)||e!==null&&e.dependencies!==null&&Li(e.dependencies))?(g||typeof i.UNSAFE_componentWillUpdate!="function"&&typeof i.componentWillUpdate!="function"||(typeof i.componentWillUpdate=="function"&&i.componentWillUpdate(l,p,s),typeof i.UNSAFE_componentWillUpdate=="function"&&i.UNSAFE_componentWillUpdate(l,p,s)),typeof i.componentDidUpdate=="function"&&(a.flags|=4),typeof i.getSnapshotBeforeUpdate=="function"&&(a.flags|=1024)):(typeof i.componentDidUpdate!="function"||c===e.memoizedProps&&m===e.memoizedState||(a.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||c===e.memoizedProps&&m===e.memoizedState||(a.flags|=1024),a.memoizedProps=l,a.memoizedState=p),i.props=l,i.state=p,i.context=s,l=y):(typeof i.componentDidUpdate!="function"||c===e.memoizedProps&&m===e.memoizedState||(a.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||c===e.memoizedProps&&m===e.memoizedState||(a.flags|=1024),l=!1)}return i=l,Jl(e,a),l=(a.flags&128)!==0,i||l?(i=a.stateNode,t=l&&typeof t.getDerivedStateFromError!="function"?null:i.render(),a.flags|=1,e!==null&&l?(a.child=ml(a,e.child,null,n),a.child=ml(a,null,t,n)):Le(e,a,t,n),a.memoizedState=i.state,e=a.child):e=pt(e,a,n),e}function md(e,a,t,l){return il(),a.flags|=256,Le(e,a,t,l),a.child}var ho={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function go(e){return{baseLanes:e,cachePool:af()}}function vo(e,a,t){return e=e!==null?e.childLanes&~t:0,a&&(e|=Ea),e}function hd(e,a,t){var l=a.pendingProps,n=!1,i=(a.flags&128)!==0,c;if((c=i)||(c=e!==null&&e.memoizedState===null?!1:(Ie.current&2)!==0),c&&(n=!0,a.flags&=-129),c=(a.flags&32)!==0,a.flags&=-33,e===null){if(W){if(n?wt(a):Gt(),(e=je)?(e=wm(e,Ua),e=e!==null&&e.data!=="&"?e:null,e!==null&&(a.memoizedState={dehydrated:e,treeContext:Tt!==null?{id:$a,overflow:Fa}:null,retryLane:536870912,hydrationErrors:null},t=Jr(e),t.return=a,a.child=t,Ze=a,je=null)):e=null,e===null)throw Ct(a);return gs(e)?a.lanes=32:a.lanes=536870912,null}return i=l.children,l=l.fallback,n?(Gt(),n=a.mode,i=uc({mode:"hidden",children:i},n),l=nl(l,n,t,null),i.return=a,l.return=a,i.sibling=l,a.child=i,l=a.child,l.memoizedState=go(t),l.childLanes=vo(e,c,t),a.memoizedState=ho,Vn(null,l)):(wt(a),bo(a,i))}var o=e.memoizedState;if(o!==null){var s=o.dehydrated;if(s!==null)return Y1(e,a,i,c,l,s,o,t)}return n?(Gt(),n=l.fallback,i=a.mode,o=e.child,s=o.sibling,l=dt(o,{mode:"hidden",children:l.children}),l.subtreeFlags=o.subtreeFlags&1206910976,s!==null?n=dt(s,n):(n=nl(n,i,t,null),n.flags|=2),n.return=a,l.return=a,l.sibling=n,a.child=l,Vn(null,l),l=a.child,n=e.child.memoizedState,n===null?n=go(t):(i=n.cachePool,i!==null?(o=we._currentValue,i=i.parent!==o?{parent:o,pool:o}:i):i=af(),n={baseLanes:n.baseLanes|t,cachePool:i}),l.memoizedState=n,l.childLanes=vo(e,c,t),a.memoizedState=ho,Vn(e.child,l)):(wt(a),t=e.child,e=t.sibling,t=dt(t,{mode:"visible",children:l.children}),t.return=a,t.sibling=null,e!==null&&(c=a.deletions,c===null?(a.deletions=[e],a.flags|=16):c.push(e)),a.child=t,a.memoizedState=null,t)}function bo(e,a){return a=uc({mode:"visible",children:a},e.mode),a.return=e,e.child=a}function uc(e,a){return e=da(22,e,null,a),e.lanes=0,e}function oc(e,a,t){return ml(a,e.child,null,t),e=bo(a,a.pendingProps.children),e.flags|=2,a.memoizedState=null,e}function Y1(e,a,t,l,n,i,c,o){if(t)return a.flags&256?(wt(a),a.flags&=-257,oc(e,a,o)):a.memoizedState!==null?(Gt(),a.child=e.child,a.flags|=128,null):(Gt(),i=n.fallback,c=a.mode,n=uc({mode:"visible",children:n.children},c),i=nl(i,c,o,null),i.flags|=2,n.return=a,i.return=a,n.sibling=i,a.child=n,ml(a,e.child,null,o),n=a.child,n.memoizedState=go(o),n.childLanes=vo(e,l,o),a.memoizedState=ho,Vn(null,n));if(wt(a),gs(i)){if(l=i.nextSibling&&i.nextSibling.dataset,l)var s=l.dgst;return l=s,l!==""&&(n=Error(f(419)),n.stack="",n.digest=l,On({value:n,source:null,stack:null})),oc(e,a,o)}if(Be||ul(e,a,o,!1),l=(o&e.childLanes)!==0,Be||l){if(Ht.current!==null)return oc(e,a,o);if(l=ze,l!==null&&(n=$s(l,o),n!==0&&n!==c.retryLane))throw c.retryLane=n,ll(e,n),va(l,e,n),fo;return hs(i)||Ec(),oc(e,a,o)}return hs(i)?(a.flags|=192,a.child=e.child,null):(e=c.treeContext,je=wa(i.nextSibling),Ze=a,W=!0,At=null,Ua=!1,e!==null&&$r(a,e),a=bo(a,n.children),a.flags|=134221824,a)}function gd(e,a,t){e.lanes|=a;var l=e.alternate;l!==null&&(l.lanes|=a),Yi(e.return,a,t)}function vd(e){for(var a=null;e!==null;){var t=e.alternate;t!==null&&$i(t)===null&&(a=e),e=e.sibling}return a}function sc(e,a,t,l,n,i){var c=e.memoizedState;c===null?e.memoizedState={isBackwards:a,rendering:null,renderingStartTime:0,last:l,tail:t,tailMode:n,treeForkCount:i}:(c.isBackwards=a,c.rendering=null,c.renderingStartTime=0,c.last=l,c.tail=t,c.tailMode=n,c.treeForkCount=i)}function po(e){var a=e.child;for(e.child=null;a!==null;){var t=a.sibling;a.sibling=e.child,e.child=a,a=t}}function yo(e,a,t){var l=a.pendingProps,n=l.revealOrder,i=l.tail;l=l.children;var c=Ie.current;if(a.flags&128)return qn(a,c),null;var o=(c&2)!==0;if(o?(c=c&1|2,a.flags|=128):c&=1,qn(a,c),n==="backwards"&&e!==null?(po(e),Le(e,a,l,t),po(e)):Le(e,a,l,t),l=W?Dn:0,!o&&e!==null&&(e.flags&128)!==0)e:for(e=a.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&gd(e,t,a);else if(e.tag===19)gd(e,t,a);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===a)break e;for(;e.sibling===null;){if(e.return===null||e.return===a)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(n){case"backwards":t=vd(a.child),t===null?(n=a.child,a.child=null):(n=t.sibling,t.sibling=null,po(a)),sc(a,!0,n,null,i,l);break;case"unstable_legacy-backwards":for(t=null,n=a.child,a.child=null;n!==null;){if(e=n.alternate,e!==null&&$i(e)===null){a.child=n;break}e=n.sibling,n.sibling=t,t=n,n=e}sc(a,!0,t,null,i,l);break;case"together":sc(a,!1,null,null,void 0,l);break;case"independent":a.memoizedState=null;break;default:t=vd(a.child),t===null?(n=a.child,a.child=null):(n=t.sibling,t.sibling=null),sc(a,!1,n,t,i,l)}return a.child}function bd(e,a,t){var l=a.pendingProps;return Dt(a,a.type,l.value),Le(e,a,l.children,t),a.child}function pt(e,a,t){if(e!==null&&(a.dependencies=e.dependencies),Lt|=a.lanes,(t&a.childLanes)===0)if(e!==null){if(ul(e,a,t,!1),(t&a.childLanes)===0)return null}else return null;if(e!==null&&a.child!==e.child)throw Error(f(153));if(a.child!==null){for(e=a.child,t=dt(e,e.pendingProps),a.child=t,t.return=a;e.sibling!==null;)e=e.sibling,t=t.sibling=dt(e,e.pendingProps),t.return=a;t.sibling=null}return a.child}function xo(e,a){return(e.lanes&a)!==0?!0:(e=e.dependencies,!!(e!==null&&Li(e)))}function L1(e,a,t){switch(a.tag){case 3:hi(a,a.stateNode.containerInfo),Dt(a,we,e.memoizedState.cache),il();break;case 27:case 5:Jc(a);break;case 4:hi(a,a.stateNode.containerInfo);break;case 10:Dt(a,a.type,a.memoizedProps.value);break;case 31:if(a.memoizedState!==null)return a.flags|=128,Qu(a),null;break;case 13:var l=a.memoizedState;if(l!==null){if(l.dehydrated!==null)return wt(a),a.flags|=128,null;l=ul(e,a,t,!1);var n=a.child.childLanes;return l||(t&n)!==0?hd(e,a,t):(wt(a),e=pt(e,a,t),e!==null?e.sibling:null)}wt(a);break;case 19:if(a.flags&128)return yo(e,a,t);if(n=(e.flags&128)!==0,l=(t&a.childLanes)!==0,l||(ul(e,a,t,!1),l=(t&a.childLanes)!==0),n){if(l)return yo(e,a,t);a.flags|=128}if(n=a.memoizedState,n!==null&&(n.rendering=null,n.tail=null,n.lastEffect=null),qn(a,Ie.current),l)break;return null;case 22:return a.lanes=0,od(e,a,t,a.pendingProps);case 24:Dt(a,we,e.memoizedState.cache)}return pt(e,a,t)}function pd(e,a,t){if(e!==null)if(e.memoizedProps!==a.pendingProps)Be=!0;else{if(!xo(e,t)&&(a.flags&128)===0)return Be=!1,L1(e,a,t);Be=(e.flags&131072)!==0}else Be=!1,W&&(a.flags&1048576)!==0&&kr(a,Dn,a.index);switch(a.lanes=0,a.tag){case 16:e:{var l=a.pendingProps;if(e=fl(a.elementType),a.type=e,typeof e=="function")Eu(e)?(l=gl(e,l),a.tag=1,a=dd(null,a,e,l,t)):(a.tag=0,a=mo(null,a,e,l,t));else{if(e!=null){var n=e.$$typeof;if(n===A){a.tag=11,a=id(null,a,e,l,t);break e}else if(n===Se){a.tag=14,a=cd(null,a,e,l,t);break e}else if(n===xe){a.tag=10,a.type=e,a=bd(null,a,t);break e}}throw a=ue(e)||e,Error(f(306,a,""))}}return a;case 0:return mo(e,a,a.type,a.pendingProps,t);case 1:return l=a.type,n=gl(l,a.pendingProps),dd(e,a,l,n,t);case 3:e:{if(hi(a,a.stateNode.containerInfo),e===null)throw Error(f(387));l=a.pendingProps;var i=a.memoizedState;n=i.element,qu(e,a),Bn(a,l,null,t);var c=a.memoizedState;if(l=c.cache,Dt(a,we,l),l!==i.cache&&Ru(a,[we],t,!0),Gn(),l=c.element,i.isDehydrated)if(i={element:l,isDehydrated:!1,cache:c.cache},a.updateQueue.baseState=i,a.memoizedState=i,a.flags&256){a=md(e,a,l,t);break e}else if(l!==n){n=Oa(Error(f(424)),a),On(n),a=md(e,a,l,t);break e}else{switch(e=a.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(je=wa(e.firstChild),Ze=a,W=!0,At=null,Ua=!0,t=of(a,null,l,t),a.child=t;t;)t.flags=t.flags&-3|134221824,t=t.sibling}else{if(il(),l===n){a=pt(e,a,t);break e}Le(e,a,l,t)}a=a.child}return a;case 26:return Jl(e,a),e===null?(t=Vm(a.type,null,a.pendingProps,null))?a.memoizedState=t:W||(a.stateNode=zm(a.type,a.pendingProps,zt.current,a)):a.memoizedState=Vm(a.type,e.memoizedProps,a.pendingProps,e.memoizedState),null;case 27:return Jc(a),e===null&&W&&(l=a.stateNode=qm(a.type,a.pendingProps,zt.current),Ze=a,Ua=!0,n=je,Zt(a.type)?(vs=n,je=wa(l.firstChild)):je=n),Le(e,a,a.pendingProps.children,t),Jl(e,a),e===null&&(a.flags|=4194304),a.child;case 5:return e===null&&W&&((n=l=je)&&(l=Hg(l,a.type,a.pendingProps,Ua),l!==null?(a.stateNode=l,Ze=a,je=wa(l.firstChild),Ua=!1,n=!0):n=!1),n||Ct(a)),Jc(a),n=a.type,i=a.pendingProps,c=e!==null?e.memoizedProps:null,l=i.children,us(n,i)?l=null:c!==null&&us(n,c)&&(a.flags|=32),a.memoizedState!==null&&(n=Ku(e,a,D1,null,null,t),fn._currentValue=n),Jl(e,a),Le(e,a,l,t),a.child;case 6:return e===null&&W&&((e=t=je)&&(t=wg(t,a.pendingProps,Ua),t!==null?(a.stateNode=t,Ze=a,je=null,e=!0):e=!1),e||Ct(a)),null;case 13:return hd(e,a,t);case 4:return hi(a,a.stateNode.containerInfo),l=a.pendingProps,e===null?a.child=ml(a,null,l,t):Le(e,a,l,t),a.child;case 11:return id(e,a,a.type,a.pendingProps,t);case 7:return l=a.pendingProps,Jl(e,a),Le(e,a,l,t),a.child;case 8:return Le(e,a,a.pendingProps.children,t),a.child;case 12:return Le(e,a,a.pendingProps.children,t),a.child;case 10:return bd(e,a,t);case 9:return n=a.type._context,l=a.pendingProps.children,ol(a),n=Fe(n),l=l(n),a.flags|=1,Le(e,a,l,t),a.child;case 14:return cd(e,a,a.type,a.pendingProps,t);case 15:return ud(e,a,a.type,a.pendingProps,t);case 19:return yo(e,a,t);case 31:return q1(e,a,t);case 22:return od(e,a,t,a.pendingProps);case 24:return ol(a),l=Fe(we),e===null?(n=wu(),n===null&&(n=ze,i=Uu(),n.pooledCache=i,i.refCount++,i!==null&&(n.pooledCacheLanes|=t),n=i),a.memoizedState={parent:l,cache:n},Bu(a),Dt(a,we,n)):((e.lanes&t)!==0&&(qu(e,a),Bn(a,null,null,t),Gn()),n=e.memoizedState,i=a.memoizedState,n.parent!==l?(n={parent:l,cache:l},a.memoizedState=n,a.lanes===0&&(a.memoizedState=a.updateQueue.baseState=n),Dt(a,we,l)):(l=i.cache,Dt(a,we,l),l!==n.cache&&Ru(a,[we],t,!0))),Le(e,a,a.pendingProps.children,t),a.child;case 30:return a.stateNode===null&&(a.stateNode={autoName:null,paired:null,clones:null,ref:null}),l=a.pendingProps,l.name!=null&&l.name!=="auto"?a.flags|=e===null?18882560:18874368:W&&Bi(a),e!==null&&e.memoizedProps.name!==l.name?a.flags|=4194816:Jl(e,a),Le(e,a,l.children,t),a.child;case 29:throw a.pendingProps}throw Error(f(156,a.tag))}function yt(e){e.flags|=4}function So(e,a,t,l,n){var i;if((i=(e.mode&32)!==0)&&(i=t===null?Km(a,l):Km(a,l)&&(l.src!==t.src||l.srcSet!==t.srcSet)),i){if(e.flags|=16777216,(n&335544128)===n)if(e.stateNode.complete)e.flags|=8192;else if(Pd())e.flags|=8192;else throw dl=Zi,Gu}else e.flags&=-16777217}function yd(e,a){if(a.type!=="stylesheet"||(a.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!km(a))if(Pd())e.flags|=8192;else throw dl=Zi,Gu}function rc(e,a){a!==null&&(e.flags|=4),e.flags&16384&&(a=e.tag!==22?Js():536870912,e.lanes|=a,Wl|=a)}function Qn(e,a){if(!W)switch(e.tailMode){case"visible":break;case"collapsed":for(var t=e.tail,l=null;t!==null;)t.alternate!==null&&(l=t),t=t.sibling;l===null?a||e.tail===null?e.tail=null:e.tail.sibling=null:l.sibling=null;break;default:for(a=e.tail,t=null;a!==null;)a.alternate!==null&&(t=a),a=a.sibling;t===null?e.tail=null:t.sibling=null}}function Ee(e){var a=e.alternate!==null&&e.alternate.child===e.child,t=0,l=0;if(a)for(var n=e.child;n!==null;)t|=n.lanes|n.childLanes,l|=n.subtreeFlags&1206910976,l|=n.flags&1206910976,n.return=e,n=n.sibling;else for(n=e.child;n!==null;)t|=n.lanes|n.childLanes,l|=n.subtreeFlags,l|=n.flags,n.return=e,n=n.sibling;return e.subtreeFlags|=l,e.childLanes=t,a}function X1(e,a,t){var l=a.pendingProps;switch(Cu(a),a.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ee(a),null;case 1:return Ee(a),null;case 3:return t=a.stateNode,l=null,e!==null&&(l=e.memoizedState.cache),a.memoizedState.cache!==l&&(a.flags|=2048),gt(we),_l(),t.pendingContext&&(t.context=t.pendingContext,t.pendingContext=null),(e===null||e.child===null)&&(ql(a)?yt(a):e===null||e.memoizedState.isDehydrated&&(a.flags&256)===0||(a.flags|=1024,Ou())),Ee(a),null;case 26:var n=a.type,i=a.memoizedState;return e===null?(yt(a),i!==null?(Ee(a),yd(a,i)):(Ee(a),So(a,n,null,l,t))):i?i!==e.memoizedState?(yt(a),Ee(a),yd(a,i)):(Ee(a),a.flags&=-16777217):(e=e.memoizedProps,e!==l&&yt(a),Ee(a),So(a,n,e,l,t)),null;case 27:if(gi(a),t=zt.current,n=a.type,e!==null&&a.stateNode!=null)e.memoizedProps!==l&&yt(a);else{if(!l){if(a.stateNode===null)throw Error(f(166));return Ee(a),a.subtreeFlags&=-33554433,null}e=Ka.current,ql(a)?Fr(a):(e=qm(n,l,t),a.stateNode=e,yt(a))}return Ee(a),a.subtreeFlags&=-33554433,null;case 5:if(gi(a),n=a.type,e!==null&&a.stateNode!=null)e.memoizedProps!==l&&yt(a);else{if(!l){if(a.stateNode===null)throw Error(f(166));return Ee(a),a.subtreeFlags&=-33554433,null}if(i=Ka.current,ql(a))Fr(a);else{var c=ai(zt.current);switch(i){case 1:i=c.createElementNS("http://www.w3.org/2000/svg",n);break;case 2:i=c.createElementNS("http://www.w3.org/1998/Math/MathML",n);break;default:switch(n){case"svg":i=c.createElementNS("http://www.w3.org/2000/svg",n);break;case"math":i=c.createElementNS("http://www.w3.org/1998/Math/MathML",n);break;case"script":i=c.createElement("div"),i.innerHTML="<script><\/script>",i=i.removeChild(i.firstChild);break;case"select":i=typeof l.is=="string"?c.createElement("select",{is:l.is}):c.createElement("select"),l.multiple?i.multiple=!0:l.size&&(i.size=l.size);break;default:i=typeof l.is=="string"?c.createElement(n,{is:l.is}):c.createElement(n)}}i[$e]=a,i[fa]=l;e:for(c=a.child;c!==null;){if(c.tag===5||c.tag===6)i.appendChild(c.stateNode);else if(c.tag!==4&&c.tag!==27&&c.child!==null){c.child.return=c,c=c.child;continue}if(c===a)break e;for(;c.sibling===null;){if(c.return===null||c.return===a)break e;c=c.return}c.sibling.return=c.return,c=c.sibling}a.stateNode=i;e:switch(ea(i,n,l),n){case"button":case"input":case"select":case"textarea":l=!!l.autoFocus;break e;case"img":l=!0;break e;default:l=!1}l&&yt(a)}}return Ee(a),a.subtreeFlags&=-33554433,So(a,a.type,e===null?null:e.memoizedProps,a.pendingProps,t),null;case 6:if(e&&a.stateNode!=null)e.memoizedProps!==l&&yt(a);else{if(typeof l!="string"&&a.stateNode===null)throw Error(f(166));if(e=zt.current,ql(a)){if(e=a.stateNode,t=a.memoizedProps,l=null,n=Ze,n!==null)switch(n.tag){case 27:case 5:l=n.memoizedProps}e[$e]=a,e=!!(e.nodeValue===t||l!==null&&l.suppressHydrationWarning===!0||pm(e.nodeValue,t)),e||Ct(a,!0)}else e=ai(e).createTextNode(l),e[$e]=a,a.stateNode=e}return Ee(a),null;case 31:if(t=a.memoizedState,e===null||e.memoizedState!==null){if(l=ql(a),t!==null){if(e===null){if(!l)throw Error(f(318));if(e=a.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(f(557));e[$e]=a}else il(),(a.flags&128)===0&&(a.memoizedState=null),a.flags|=4;Ee(a),e=!1}else t=Ou(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=t),e=!0;if(!e)return a.flags&256?(_a(a),a):(_a(a),null);if((a.flags&128)!==0)throw Error(f(558))}return Ee(a),null;case 13:if(l=a.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(n=ql(a),l!==null&&l.dehydrated!==null){if(e===null){if(!n)throw Error(f(318));if(n=a.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(f(317));n[$e]=a}else il(),(a.flags&128)===0&&(a.memoizedState=null),a.flags|=4;Ee(a),n=!1}else n=Ou(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),n=!0;if(!n)return a.flags&256?(_a(a),a):(_a(a),null)}return _a(a),(a.flags&128)!==0?(a.lanes=t,a):(t=l!==null,e=e!==null&&e.memoizedState!==null,t&&(l=a.child,n=null,l.alternate!==null&&l.alternate.memoizedState!==null&&l.alternate.memoizedState.cachePool!==null&&(n=l.alternate.memoizedState.cachePool.pool),i=null,l.memoizedState!==null&&l.memoizedState.cachePool!==null&&(i=l.memoizedState.cachePool.pool),i!==n&&(l.flags|=2048)),t!==e&&t&&(a.child.flags|=8192),rc(a,a.updateQueue),Ee(a),null);case 4:return _l(),e===null&&ts(a.stateNode.containerInfo),a.flags|=67108864,Ee(a),null;case 10:return gt(a.type),Ee(a),null;case 19:if(Zu(a),l=a.memoizedState,l===null)return Ee(a),null;if(n=(a.flags&128)!==0,i=l.rendering,i===null)if(n)Qn(l,!1);else{if(Oe!==0||e!==null&&(e.flags&128)!==0)for(e=a.child;e!==null;){if(i=$i(e),i!==null){for(a.flags|=128,Qn(l,!1),e=i.updateQueue,a.updateQueue=e,rc(a,e),a.subtreeFlags=0,e=t,t=a.child;t!==null;)Zr(t,e),t=t.sibling;return qn(a,Ie.current&1|2),W&&mt(a,l.treeForkCount),a.child}e=e.sibling}l.tail!==null&&pa()>zc&&(a.flags|=128,n=!0,Qn(l,!1),a.lanes=4194304)}else{if(!n)if(e=$i(i),e!==null){if(a.flags|=128,n=!0,e=e.updateQueue,a.updateQueue=e,rc(a,e),Qn(l,!0),l.tail===null&&l.tailMode!=="collapsed"&&l.tailMode!=="visible"&&!i.alternate&&!W)return Ee(a),null}else 2*pa()-l.renderingStartTime>zc&&t!==536870912&&(a.flags|=128,n=!0,Qn(l,!1),a.lanes=4194304);l.isBackwards?(i.sibling=a.child,a.child=i):(e=l.last,e!==null?e.sibling=i:a.child=i,l.last=i)}if(l.tail!==null){e=l.tail;e:{for(t=e;t!==null;){if(t.alternate!==null){t=!1;break e}t=t.sibling}t=!0}return l.rendering=e,l.tail=e.sibling,l.renderingStartTime=pa(),e.sibling=null,i=Ie.current,i=n?i&1|2:i&1,l.tailMode==="visible"||l.tailMode==="collapsed"||!t||W?qn(a,i):(t=i,Ne(We,a),Ne(Ie,t),la===null&&(la=a)),W&&mt(a,l.treeForkCount),e}return Ee(a),null;case 22:case 23:return _a(a),Vu(),l=a.memoizedState!==null,e!==null?e.memoizedState!==null!==l&&(a.flags|=8192):l&&(a.flags|=8192),l?(t&536870912)!==0&&(a.flags&128)===0&&(Ee(a),a.subtreeFlags&6&&(a.flags|=8192)):Ee(a),t=a.updateQueue,t!==null&&rc(a,t.retryQueue),t=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),l=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(l=a.memoizedState.cachePool.pool),l!==t&&(a.flags|=2048),e!==null&&ke(rl),null;case 24:return t=null,e!==null&&(t=e.memoizedState.cache),a.memoizedState.cache!==t&&(a.flags|=2048),gt(we),Ee(a),null;case 25:return null;case 30:return a.flags|=33554432,Ee(a),null}throw Error(f(156,a.tag))}function V1(e,a){switch(Cu(a),a.tag){case 1:return e=a.flags,e&65536?(a.flags=e&-65537|128,a):null;case 3:return gt(we),_l(),e=a.flags,(e&65536)!==0&&(e&128)===0?(a.flags=e&-65537|128,a):null;case 26:case 27:case 5:return gi(a),null;case 31:if(a.memoizedState!==null){if(_a(a),a.alternate===null)throw Error(f(340));il()}return e=a.flags,e&65536?(a.flags=e&-65537|128,a):null;case 13:if(_a(a),e=a.memoizedState,e!==null&&e.dehydrated!==null){if(a.alternate===null)throw Error(f(340));il()}return e=a.flags,e&65536?(a.flags=e&-65537|128,a):null;case 19:return Zu(a),e=a.flags,e&65536?(a.flags=e&-65537|128,e=a.memoizedState,e!==null&&(e.rendering=null,e.tail=null),a.flags|=4,a):null;case 4:return _l(),null;case 10:return gt(a.type),null;case 22:case 23:return _a(a),Vu(),e!==null&&ke(rl),e=a.flags,e&65536?(a.flags=e&-65537|128,a):null;case 24:return gt(we),null;case 25:return null;default:return null}}function xd(e,a){switch(Cu(a),a.tag){case 3:gt(we),_l();break;case 26:case 27:case 5:gi(a);break;case 4:_l();break;case 31:a.memoizedState!==null&&_a(a);break;case 13:_a(a);break;case 19:Zu(a);break;case 10:gt(a.type);break;case 22:case 23:_a(a),Vu(),e!==null&&ke(rl);break;case 24:gt(we)}}function Zn(e,a){try{var t=a.updateQueue,l=t!==null?t.lastEffect:null;if(l!==null){var n=l.next;t=n;do{if((t.tag&e)===e){l=void 0;var i=t.create,c=t.inst;l=i(),c.destroy=l}t=t.next}while(t!==n)}}catch(o){ge(a,a.return,o)}}function Bt(e,a,t){try{var l=a.updateQueue,n=l!==null?l.lastEffect:null;if(n!==null){var i=n.next;l=i;do{if((l.tag&e)===e){var c=l.inst,o=c.destroy;if(o!==void 0){c.destroy=void 0,n=a;var s=t,g=o;try{g()}catch(y){ge(n,s,y)}}}l=l.next}while(l!==i)}}catch(y){ge(a,a.return,y)}}function Sd(e){var a=e.updateQueue;if(a!==null){var t=e.stateNode;try{rf(a,t)}catch(l){ge(e,e.return,l)}}}function zd(e,a,t){t.props=gl(e.type,e.memoizedProps),t.state=e.memoizedState;try{t.componentWillUnmount()}catch(l){ge(e,a,l)}}function Wa(e,a){try{var t=e.ref;if(t!==null){switch(e.tag){case 26:case 27:case 5:var l=e.stateNode;break;case 30:var n=e.stateNode,i=rt(e.memoizedProps,n);(n.ref===null||n.ref.name!==i)&&(n.ref=Cm(i)),l=n.ref;break;case 7:if(e.stateNode===null){var c=new Aa(e);x(e.child,!1,Rg,c,void 0,void 0),e.stateNode=c}l=e.stateNode;break;default:l=e.stateNode}typeof t=="function"?e.refCleanup=t(l):t.current=l}}catch(o){ge(e,a,o)}}function Pe(e,a){var t=e.ref,l=e.refCleanup;if(t!==null)if(typeof l=="function")try{l()}catch(n){ge(e,a,n)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof t=="function")try{t(null)}catch(n){ge(e,a,n)}else t.current=null}function fc(e,a){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&a!==null)for(var t=0;t<a.length;t++)Hm(e.stateNode,a[t])}function _d(e){for(var a=e.return;a!==null&&(_o(a)&&Hm(e.stateNode,a.stateNode),!zo(a));)a=a.return}function Jn(e){for(var a=e.return;a!==null&&(_o(a)&&Ug(e.stateNode,a.stateNode),!zo(a));)a=a.return}function zo(e){return e.tag===5||e.tag===3||e.tag===27}function _o(e){return e&&e.tag===7&&e.stateNode!==null}function No(e){var a=e.type,t=e.memoizedProps,l=e.stateNode;try{e:switch(a){case"button":case"input":case"select":case"textarea":t.autoFocus&&l.focus();break e;case"img":t.src?l.src=t.src:t.srcSet&&(l.srcset=t.srcSet)}}catch(n){ge(e,e.return,n)}}function jo(e,a,t){try{var l=e.stateNode;gg(l,e.type,t,a),l[fa]=a}catch(n){ge(e,e.return,n)}}function Nd(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Zt(e.type)||e.tag===4}function Eo(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Nd(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Zt(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function To(e,a,t,l){var n=e.tag;if(n===5||n===6)n=e.stateNode,a?(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t).insertBefore(n,a):(a=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.appendChild(n),t=t._reactRootContainer,t!=null||a.onclick!==null||(a.onclick=ka)),fc(e,l),oe=!0;else if(n!==4&&(n===27&&(fc(e,l),l=null,Zt(e.type)&&(t=e.stateNode,a=null)),e=e.child,e!==null))for(To(e,a,t,l),e=e.sibling;e!==null;)To(e,a,t,l),e=e.sibling}function dc(e,a,t,l){var n=e.tag;if(n===5||n===6)n=e.stateNode,a?t.insertBefore(n,a):t.appendChild(n),fc(e,l),oe=!0;else if(n!==4&&(n===27&&(fc(e,l),l=null,Zt(e.type)&&(t=e.stateNode)),e=e.child,e!==null))for(dc(e,a,t,l),e=e.sibling;e!==null;)dc(e,a,t,l),e=e.sibling}function jd(e){var a=e.stateNode,t=e.memoizedProps;try{for(var l=e.type,n=a.attributes;n.length;)a.removeAttributeNode(n[0]);ea(a,l,t),a[$e]=e,a[fa]=t}catch(i){ge(e,e.return,i)}}var mc=!1,Na=null;function Ed(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(mc=!0)}var Ia=null;function Td(){var e=Ia;return Ia=null,e}var ma=0;function Kl(e,a,t,l,n){return ma=0,Ad(e.child,a,t,l,n)}function Ad(e,a,t,l,n){for(var i=!1;e!==null;){if(e.tag===5){var c=e.stateNode;if(l!==null){var o=rs(c);l.push(o),o.view&&(i=!0)}else i||rs(c).view&&(i=!0);mc=!0,Tm(c,ma===0?a:a+"_"+ma,t),ma++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&n||Ad(e.child,a,t,l,n)&&(i=!0));e=e.sibling}return i}function Pa(e,a){for(;e!==null;)e.tag===5?Am(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&a||Pa(e.child,a)),e=e.sibling}function hc(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(hc(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var a=e.memoizedProps;if(a.name==null||a.name==="auto")throw Error(f(544));var t=a.name;a=ft(a.default,a.share),a!=="none"&&(Kl(e,t,a,null,!1)||Pa(e.child,!1))}e=e.sibling}}function Ao(e,a){if(e.tag===30){var t=e.stateNode,l=e.memoizedProps,n=rt(l,t),i=ft(l.default,t.paired?l.share:l.enter);i!=="none"?Kl(e,n,i,null,!1)?(hc(e),t.paired||a||an(e,l.onEnter)):Pa(e.child,!1):hc(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Ao(e,a),e=e.sibling;else hc(e)}function Co(e){if(Na!==null&&Na.size!==0){var a=Na;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var t=e.memoizedProps,l=t.name;if(l!=null&&l!=="auto"){var n=a.get(l);if(n!==void 0){var i=ft(t.default,t.share);if(i!=="none"&&(Kl(e,l,i,null,!1)?(i=e.stateNode,n.paired=i,i.paired=n,an(e,t.onShare)):Pa(e.child,!1)),a.delete(l),a.size===0)break}}}Co(e)}e=e.sibling}}}function Do(e){if(e.tag===30){var a=e.memoizedProps,t=rt(a,e.stateNode),l=Na!==null?Na.get(t):void 0,n=ft(a.default,l!==void 0?a.share:a.exit);n!=="none"&&(Kl(e,t,n,null,!1)?l!==void 0?(n=e.stateNode,l.paired=n,n.paired=l,Na.delete(t),an(e,a.onShare)):an(e,a.onExit):Pa(e.child,!1)),Na!==null&&Co(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Do(e),e=e.sibling;else Na!==null&&Co(e)}function Cd(e){for(e=e.child;e!==null;){if(e.tag===30){var a=e.memoizedProps,t=rt(a,e.stateNode);a=ft(a.default,a.update),e.flags&=-5,a!=="none"&&Kl(e,t,a,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&Cd(e);e=e.sibling}}function Oo(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var a=e.stateNode;a.paired!==null&&(a.paired=null,Pa(e.child,!1))}Oo(e)}e=e.sibling}}function gc(e){if(e.tag===30)e.stateNode.paired=null,Pa(e.child,!1),Oo(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)gc(e),e=e.sibling;else Oo(e)}function Dd(e){for(e=e.child;e!==null;)e.tag===30?Pa(e.child,!1):(e.subtreeFlags&33554432)!==0&&Dd(e),e=e.sibling}function Mo(e,a,t,l,n,i,c){for(var o=!1;a!==null;){if(a.tag===5){var s=a.stateNode;if(i!==null&&ma<i.length){var g=i[ma],y=rs(s);(g.view||y.view)&&(o=!0);var _;if(_=(e.flags&4)===0)if(y.clip)_=!0;else{_=g.rect;var m=y.rect;_=_.y!==m.y||_.x!==m.x||_.height!==m.height||_.width!==m.width}_&&(e.flags|=4),y.abs?y=!g.abs:(g=g.rect,y=y.rect,y=g.height!==y.height||g.width!==y.width),y&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&Tm(s,ma===0?t:t+"_"+ma,n),o&&(e.flags&4)!==0||(Ia===null&&(Ia=[]),Ia.push(s,ma===0?l:l+"_"+ma,a.memoizedProps)),ma++}else(a.tag!==22||a.memoizedState===null)&&(a.tag===30&&c?e.flags|=a.flags&32:Mo(e,a.child,t,l,n,i,c)&&(o=!0));a=a.sibling}return o}function Od(e,a){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,l=e.stateNode,n=rt(t,l),i=ft(t.default,t.update),c;c=e.memoizedState,e.memoizedState=null,l=e;var o=e.child;ma=0,n=Mo(l,o,n,n,i,c,!1),(e.flags&4)!==0&&n&&an(e,t.onUpdate)}else(e.subtreeFlags&33554432)!==0&&Od(e);e=e.sibling}}var Je=!1,me=!1,et=!1,Ro=!1,Md=typeof WeakSet=="function"?WeakSet:Set,Ke=null,at=!1,Kn=!1,vc=!1,Uo=!1;function Q1(e,a,t){if(e=e.containerInfo,is=dn,e=Hr(e),yu(e)){if("selectionStart"in e)var l={start:e.selectionStart,end:e.selectionEnd};else e:{l=(l=e.ownerDocument)&&l.defaultView||window;var n=l.getSelection&&l.getSelection();if(n&&n.rangeCount!==0){l=n.anchorNode;var i=n.anchorOffset,c=n.focusNode;n=n.focusOffset;try{l.nodeType,c.nodeType}catch{l=null;break e}var o=0,s=-1,g=-1,y=0,_=0,m=e,p=null;a:for(;;){for(var E;m!==l||i!==0&&m.nodeType!==3||(s=o+i),m!==c||n!==0&&m.nodeType!==3||(g=o+n),m.nodeType===3&&(o+=m.nodeValue.length),(E=m.firstChild)!==null;)p=m,m=E;for(;;){if(m===e)break a;if(p===l&&++y===i&&(s=o),p===c&&++_===n&&(g=o),(E=m.nextSibling)!==null)break;m=p,p=m.parentNode}m=E}l=s===-1||g===-1?null:{start:s,end:g}}else l=null}l=l||{start:0,end:0}}else l=null;for(cs={focusedElem:e,selectionRange:l},dn=!1,t=(t&335544064)===t,Ke=a,a=t?9270:1024;Ke!==null;){if(e=Ke,t&&(l=e.deletions,l!==null))for(i=0;i<l.length;i++)t&&Do(l[i]);if(e.alternate===null&&(e.flags&2)!==0)t&&Ed(e),bc(t);else{if(e.tag===22){if(l=e.alternate,e.memoizedState!==null){l!==null&&l.memoizedState===null&&t&&Do(l),bc(t);continue}else if(l!==null&&l.memoizedState!==null){t&&Ed(e),bc(t);continue}}l=e.child,(e.subtreeFlags&a)!==0&&l!==null?(l.return=e,Ke=l):(t&&Cd(e),bc(t))}}Na=null}function bc(e){for(;Ke!==null;){var a=Ke,t=e,l=a.alternate,n=a.flags;switch(a.tag){case 0:case 11:case 15:break;case 1:if((n&1024)!==0&&l!==null){t=void 0,n=l.memoizedProps,l=l.memoizedState;var i=a.stateNode;try{var c=gl(a.type,n);t=i.getSnapshotBeforeUpdate(c,l),i.__reactInternalSnapshotBeforeUpdate=t}catch(o){ge(a,a.return,o)}}break;case 3:if((n&1024)!==0){if(l=a.stateNode.containerInfo,t=l.nodeType,t===9)ms(l);else if(t===1)switch(l.nodeName){case"HEAD":case"HTML":case"BODY":ms(l);break;default:l.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:t&&l!==null&&(t=rt(l.memoizedProps,l.stateNode),n=a.memoizedProps,n=ft(n.default,n.update),n!=="none"&&Kl(l,t,n,l.memoizedState=[],!0));break;default:if((n&1024)!==0)throw Error(f(163))}if(l=a.sibling,l!==null){l.return=a.return,Ke=l;break}Ke=a.return}}function Rd(e,a,t){var l=t.flags;switch(t.tag){case 0:case 11:case 15:tt(e,t),l&4&&Zn(5,t);break;case 1:if(tt(e,t),l&4)if(e=t.stateNode,a===null)try{e.componentDidMount()}catch(c){ge(t,t.return,c)}else{var n=gl(t.type,a.memoizedProps);a=a.memoizedState;try{e.componentDidUpdate(n,a,e.__reactInternalSnapshotBeforeUpdate)}catch(c){ge(t,t.return,c)}}l&64&&Sd(t),l&512&&Wa(t,t.return);break;case 3:if(tt(e,t),l&64&&(e=t.updateQueue,e!==null)){if(a=null,t.child!==null)switch(t.child.tag){case 27:case 5:a=t.child.stateNode;break;case 1:a=t.child.stateNode}try{rf(e,a)}catch(c){ge(t,t.return,c)}}break;case 27:a===null&&l&4&&jd(t);case 26:case 5:tt(e,t),a===null&&l&4&&No(t),l&512&&Wa(t,t.return);break;case 12:tt(e,t);break;case 31:tt(e,t),l&4&&Gd(e,t);break;case 13:tt(e,t),l&4&&Bd(e,t),l&64&&(e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(t=tg.bind(null,t),Gg(e,t))));break;case 22:if(l=t.memoizedState!==null||Je,!l){var i=a!==null&&a.memoizedState!==null||me;a=Je,n=me,Je=l,(me=i)&&!n?(l=2,(t.subtreeFlags&8772)!==0&&(l|=1),Xa(e,t,l)):tt(e,t),Je=a,me=n}break;case 30:tt(e,t),l&512&&Wa(t,t.return);break;case 7:l&512&&Wa(t,t.return);default:tt(e,t)}}function Ho(e,a){for(e=e.child;e!==null;)Ud(e,a),e=e.sibling}function Ud(e,a){switch(e.tag){case 5:case 26:try{var t=e.stateNode;if(a){var l=t.style;typeof l.setProperty=="function"?l.setProperty("display","none","important"):l.display="none"}else{var n=e.stateNode,i=e.memoizedProps.style,c=i!=null&&i.hasOwnProperty("display")?i.display:null;n.style.display=c==null||typeof c=="boolean"?"":(""+c).trim()}}catch(s){ge(e,e.return,s)}wo(e,a);break;case 6:try{e.stateNode.nodeValue=a?"":e.memoizedProps,oe=!0}catch(s){ge(e,e.return,s)}break;case 18:try{var o=e.stateNode;a?Em(o,!0):Em(e.stateNode,!1)}catch(s){ge(e,e.return,s)}break;case 22:case 23:e.memoizedState===null&&Ho(e,a);break;default:Ho(e,a)}}function wo(e,a){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var t=e,l=a;switch(t.tag){case 4:Ud(t,l);break e;case 22:t.memoizedState===null&&wo(t,l);break e;default:wo(t,l)}}e=e.sibling}}function Hd(e){var a=e.alternate;a!==null&&(e.alternate=null,Hd(a)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(a=e.stateNode,a!==null&&zi(a)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Te=null,ha=!1;function Ya(e,a,t){for(t=t.child;t!==null;)wd(e,a,t),t=t.sibling}function wd(e,a,t){if(ya&&typeof ya.onCommitFiberUnmount=="function")try{ya.onCommitFiberUnmount(vn,t)}catch{}switch(t.tag){case 26:me||Pe(t,a),Ya(e,a,t),t.memoizedState?t.memoizedState.count--:t.stateNode&&!me&&(t=t.stateNode,t.parentNode.removeChild(t));break;case 27:me||Pe(t,a),Jn(t);var l=Te,n=ha;Zt(t.type)&&(Te=t.stateNode,ha=!1),Ya(e,a,t),Ym(t.stateNode,t.type,t.memoizedProps),Te=l,ha=n;break;case 5:me||Pe(t,a),Jn(t);case 6:if(t.tag===6&&Jn(t),l=Te,n=ha,Te=null,Ya(e,a,t),Te=l,ha=n,Te!==null)if(ha)try{(Te.nodeType===9?Te.body:Te.nodeName==="HTML"?Te.ownerDocument.body:Te).removeChild(t.stateNode),oe=!0}catch(i){ge(t,a,i)}else try{Te.removeChild(t.stateNode),oe=!0}catch(i){ge(t,a,i)}break;case 18:Te!==null&&(ha?(e=Te,jm(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,t.stateNode),mn(e)):jm(Te,t.stateNode));break;case 4:l=Te,n=ha,Te=t.stateNode.containerInfo,ha=!0,Ya(e,a,t),Te=l,ha=n;break;case 0:case 11:case 14:case 15:Bt(2,t,a),me||Bt(4,t,a),Ya(e,a,t);break;case 1:me||(Pe(t,a),l=t.stateNode,typeof l.componentWillUnmount=="function"&&zd(t,a,l)),Ya(e,a,t);break;case 21:Ya(e,a,t);break;case 22:me=(l=me)||t.memoizedState!==null,Ya(e,a,t),me=l;break;case 30:Pe(t,a),Ya(e,a,t);break;case 7:me||Pe(t,a),Ya(e,a,t);break;default:Ya(e,a,t)}}function Gd(e,a){if(a.memoizedState===null&&(e=a.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{mn(e)}catch(t){ge(a,a.return,t)}}}function Bd(e,a){if(a.memoizedState===null&&(e=a.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{mn(e)}catch(t){ge(a,a.return,t)}}function Z1(e){switch(e.tag){case 31:case 13:case 19:var a=e.stateNode;return a===null&&(a=e.stateNode=new Md),a;case 22:return e=e.stateNode,a=e._retryCache,a===null&&(a=e._retryCache=new Md),a;default:throw Error(f(435,e.tag))}}function pc(e,a){var t=Z1(e);a.forEach(function(l){if(!t.has(l)){t.add(l);var n=lg.bind(null,e,l);l.then(n,n)}})}function ua(e,a,t){var l=a.deletions;if(l!==null)for(var n=0;n<l.length;n++){var i=l[n],c=e,o=a,s=o;e:for(;s!==null;){switch(s.tag){case 27:if(Zt(s.type)){Te=s.stateNode,ha=!1;break e}break;case 5:Te=s.stateNode,ha=!1;break e;case 3:case 4:Te=s.stateNode.containerInfo,ha=!0;break e}s=s.return}if(Te===null)throw Error(f(160));wd(c,o,i),Te=null,ha=!1,c=i.alternate,c!==null&&(c.return=null),i.return=null}if(a.subtreeFlags&13886)for(a=a.child;a!==null;)qd(a,e,t),a=a.sibling}var La=null;function qd(e,a,t){var l=e.alternate,n=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(n&4&&(l=e.updateQueue,l=l!==null?l.events:null,l!==null))for(var i=0;i<l.length;i++){var c=l[i];c.ref.impl=c.nextImpl}ua(a,e,t),oa(e),n&4&&(Bt(3,e,e.return),Zn(3,e),Bt(5,e,e.return));break;case 1:ua(a,e,t),oa(e),n&512&&(me||l===null||Pe(l,l.return)),n&64&&Je&&(e=e.updateQueue,e!==null&&(a=e.callbacks,a!==null&&(t=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=t===null?a:t.concat(a))));break;case 26:if(i=La,ua(a,e,t),oa(e),n&512&&(me||l===null||Pe(l,l.return)),n&4)if(n=l!==null?l.memoizedState:null,t=e.memoizedState,l===null)if(t===null)if(e.stateNode===null)if(Je)e.stateNode=zm(e.type,e.memoizedProps,a.containerInfo,e);else{e:{a=e.type,t=e.memoizedProps,n=i.ownerDocument||i;a:switch(a){case"title":l=n.getElementsByTagName("title")[0],(!l||l[yn]||l[$e]||l.namespaceURI==="http://www.w3.org/2000/svg"||l.hasAttribute("itemprop"))&&(l=n.createElement(a),n.head.insertBefore(l,n.querySelector("head > title"))),ea(l,a,t),l[$e]=e,Qe(l),a=l;break e;case"link":if(i=Jm("link","href",n).get(a+(t.href||""))){for(c=0;c<i.length;c++)if(l=i[c],l.getAttribute("href")===(t.href==null||t.href===""?null:t.href)&&l.getAttribute("rel")===(t.rel==null?null:t.rel)&&l.getAttribute("title")===(t.title==null?null:t.title)&&l.getAttribute("crossorigin")===(t.crossOrigin==null?null:t.crossOrigin)){i.splice(c,1);break a}}l=n.createElement(a),ea(l,a,t),n.head.appendChild(l);break;case"meta":if(i=Jm("meta","content",n).get(a+(t.content||""))){for(c=0;c<i.length;c++)if(l=i[c],l.getAttribute("content")===(t.content==null?null:""+t.content)&&l.getAttribute("name")===(t.name==null?null:t.name)&&l.getAttribute("property")===(t.property==null?null:t.property)&&l.getAttribute("http-equiv")===(t.httpEquiv==null?null:t.httpEquiv)&&l.getAttribute("charset")===(t.charSet==null?null:t.charSet)){i.splice(c,1);break a}}l=n.createElement(a),ea(l,a,t),n.head.appendChild(l);break;default:throw Error(f(468,a))}l[$e]=e,Qe(l),a=l}e.stateNode=a}else Je||xs(i,e.type,e.stateNode);else e.stateNode=Zm(i,t,e.memoizedProps);else n!==t?(n===null?(a=l.stateNode,a===null||me||a.parentNode.removeChild(a)):n.count--,t===null?Je||xs(i,e.type,e.stateNode):Zm(i,t,e.memoizedProps)):t===null&&e.stateNode!==null&&jo(e,e.memoizedProps,l.memoizedProps);break;case 27:ua(a,e,t),oa(e),n&512&&(me||l===null||Pe(l,l.return)),l!==null&&n&4&&jo(e,e.memoizedProps,l.memoizedProps);break;case 5:if(i=et,et=!1,ua(a,e,t),et=i,oa(e),n&512&&(me||l===null||Pe(l,l.return)),e.flags&32){a=e.stateNode;try{Cl(a,""),oe=!0}catch(y){ge(e,e.return,y)}}n&4&&e.stateNode!=null&&(a=e.memoizedProps,jo(e,a,l!==null?l.memoizedProps:a)),n&1024&&(Ro=!0);break;case 6:if(ua(a,e,t),oa(e),n&4){if(e.stateNode===null)throw Error(f(162));a=e.memoizedProps,t=e.stateNode;try{t.nodeValue=a,oe=!0}catch(y){ge(e,e.return,y)}}break;case 3:if(oe=!1,Rc=null,i=La,La=ti(a.containerInfo),ua(a,e,t),La=i,oa(e),n&4&&l!==null&&l.memoizedState.isDehydrated)try{mn(a.containerInfo)}catch(y){ge(e,e.return,y)}Ro&&(Ro=!1,Yd(e)),oe=!1;break;case 4:n=et,et=Je,l=ir(),i=La,La=ti(e.stateNode.containerInfo),ua(a,e,t),oa(e),La=i,oe&&Kn&&(vc=!0),oe=l,et=n;break;case 12:ua(a,e,t),oa(e);break;case 31:ua(a,e,t),oa(e),n&4&&(a=e.updateQueue,a!==null&&(e.updateQueue=null,pc(e,a)));break;case 13:ua(a,e,t),oa(e),e.child.flags&8192&&e.memoizedState!==null!=(l!==null&&l.memoizedState!==null)&&(Sc=pa()),n&4&&(a=e.updateQueue,a!==null&&(e.updateQueue=null,pc(e,a)));break;case 22:i=e.memoizedState!==null,c=l!==null&&l.memoizedState!==null;var o=Je,s=me,g=et;Je=o||i,et=g||i,me=s||c,ua(a,e,t),me=s,et=g,Je=o,oa(e),n&8192&&(a=e.stateNode,a._visibility=i?a._visibility&-2:a._visibility|1,!i||l===null||c||Je||me||(a=c||me,t=Je,l=me,Je=i||Je,me=a,qt(e,2),Je=t,me=l),!i&&et||Ho(e,i)),n&4&&(a=e.updateQueue,a!==null&&(t=a.retryQueue,t!==null&&(a.retryQueue=null,pc(e,t))));break;case 19:ua(a,e,t),oa(e),n&4&&(a=e.updateQueue,a!==null&&(e.updateQueue=null,pc(e,a)));break;case 30:n&512&&(me||l===null||Pe(l,l.return)),n=ir(),i=Kn,c=(t&335544064)===t,o=e.memoizedProps,Kn=c&&ft(o.default,o.update)!=="none",ua(a,e,t),oa(e),c&&l!==null&&oe&&(e.flags|=4),Kn=i,oe=n;break;case 21:break;case 7:n&512&&(me||l===null||Pe(l,l.return)),l&&l.stateNode!==null&&(l.stateNode._fragmentFiber=e);default:ua(a,e,t),oa(e)}}function oa(e){var a=e.flags;if(a&2){try{for(var t,l=e.return;l!==null;){if(Nd(l)){t=l;break}l=l.return}l=null;for(var n=e.return;n!==null;){if(_o(n)){var i=n.stateNode;l===null?l=[i]:l.push(i)}if(zo(n))break;n=n.return}var c=l;if(t==null)throw Error(f(160));switch(t.tag){case 27:var o=t.stateNode,s=Eo(e);dc(e,s,o,c);break;case 5:var g=t.stateNode;t.flags&32&&(Cl(g,""),t.flags&=-33);var y=Eo(e);dc(e,y,g,c);break;case 3:case 4:var _=t.stateNode.containerInfo,m=Eo(e);To(e,m,_,c);break;default:throw Error(f(161))}}catch(p){ge(e,e.return,p)}e.flags&=-3}a&4096&&(e.flags&=-4097)}function Yd(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var a=e;Yd(a),a.tag===5&&a.flags&1024&&(a=a.stateNode,dn=!0,a.reset(),dn=!1),e=e.sibling}}function kl(e,a){if(a.subtreeFlags&9270)for(a=a.child;a!==null;)Ld(a,e),a=a.sibling;else Od(a)}function Ld(e,a){var t=e.alternate;if(t===null)Ao(e,!1);else switch(e.tag){case 3:if(Uo=at=!1,Td(),kl(a,e),!at&&!vc){if(e=Ia,e!==null)for(var l=0;l<e.length;l+=3){t=e[l];var n=e[l+1];Am(t,e[l+2]),t=t.ownerDocument.documentElement,t!==null&&t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+n+")"})}e=a.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Uo=!0}Ia=null;break;case 5:kl(a,e);break;case 4:l=at,at=!1,kl(a,e),at&&(vc=!0),at=l;break;case 22:e.memoizedState===null&&(t.memoizedState!==null?Ao(e,!1):kl(a,e));break;case 30:l=at,n=Td(),at=!1,kl(a,e),at&&(e.flags|=4);var i=e.memoizedProps,c=e.stateNode;a=rt(i,c),c=rt(t.memoizedProps,c);var o=ft(i.default,i.update);o==="none"?a=!1:(i=t.memoizedState,t.memoizedState=null,t=e.child,ma=0,a=Mo(e,t,a,c,o,i,!0),ma!==(i===null?0:i.length)&&(e.flags|=32)),(e.flags&4)!==0&&a?(an(e,e.memoizedProps.onUpdate),Ia=n):n!==null&&(n.push.apply(n,Ia),Ia=n),at=(e.flags&32)!==0?!0:l;break;default:kl(a,e)}}function tt(e,a){if(a.subtreeFlags&8772)for(a=a.child;a!==null;)Rd(e,a.alternate,a),a=a.sibling}function qt(e,a){for(e=e.child;e!==null;){var t=e,l=a;switch(t.tag){case 0:case 11:case 14:case 15:Bt(4,t,t.return),qt(t,l);break;case 1:Pe(t,t.return);var n=t.stateNode;typeof n.componentWillUnmount=="function"&&zd(t,t.return,n),qt(t,l);break;case 27:(l&2)!==0&&Ym(t.stateNode,t.type,t.memoizedProps);case 5:Pe(t,t.return),t.tag!==5&&t.tag!==27||Jn(t),qt(t,l);break;case 6:Jn(t);break;case 26:Pe(t,t.return),n=t.stateNode,t.memoizedState!==null||n===null||me||n.parentNode.removeChild(n),qt(t,l);break;case 22:t.memoizedState===null&&qt(t,l);break;case 30:Pe(t,t.return),qt(t,l);break;case 7:Pe(t,t.return);default:qt(t,l)}e=e.sibling}}function Xa(e,a,t){for(t=(a.subtreeFlags&8772)!==0?t:t&-2,a=a.child;a!==null;){var l=a.alternate,n=e,i=a,c=i.flags,o=(t&1)!==0;switch(i.tag){case 0:case 11:case 15:Xa(n,i,t),Zn(4,i);break;case 1:if(Xa(n,i,t),l=i,n=l.stateNode,typeof n.componentDidMount=="function")try{n.componentDidMount()}catch(y){ge(l,l.return,y)}if(l=i,n=l.updateQueue,n!==null){var s=l.stateNode;try{var g=n.shared.hiddenCallbacks;if(g!==null)for(n.shared.hiddenCallbacks=null,n=0;n<g.length;n++)sf(g[n],s)}catch(y){ge(l,l.return,y)}}o&&c&64&&Sd(i),Wa(i,i.return);break;case 27:(t&2)!==0&&jd(i);case 5:i.tag!==5&&i.tag!==27||_d(i),Xa(n,i,t),o&&l===null&&c&4&&No(i),Wa(i,i.return);break;case 6:_d(i);break;case 26:s=i.stateNode,i.memoizedState!==null||s===null||Je||xs(ti(s.ownerDocument),i.type,s),Xa(n,i,t),o&&l===null&&c&4&&No(i),Wa(i,i.return);break;case 12:Xa(n,i,t);break;case 31:Xa(n,i,t),o&&c&4&&Gd(n,i);break;case 13:Xa(n,i,t),o&&c&4&&Bd(n,i);break;case 22:i.memoizedState===null&&Xa(n,i,t),Wa(i,i.return);break;case 30:Xa(n,i,t),Wa(i,i.return);break;case 7:Wa(i,i.return);default:Xa(n,i,t)}a=a.sibling}}function Go(e,a){var t=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),e=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(e=a.memoizedState.cachePool.pool),e!==t&&(e!=null&&e.refCount++,t!=null&&Mn(t))}function Bo(e,a){e=null,a.alternate!==null&&(e=a.alternate.memoizedState.cache),a=a.memoizedState.cache,a!==e&&(a.refCount++,e!=null&&Mn(e))}function Ha(e,a,t,l){var n=(t&335544064)===t;if(a.subtreeFlags&(n?10262:10256))for(a=a.child;a!==null;)Xd(e,a,t,l),a=a.sibling;else n&&Dd(a)}function Xd(e,a,t,l){var n=(t&335544064)===t;n&&a.alternate===null&&a.return!==null&&a.return.alternate!==null&&gc(a);var i=a.flags;switch(a.tag){case 0:case 11:case 15:Ha(e,a,t,l),i&2048&&Zn(9,a);break;case 1:Ha(e,a,t,l);break;case 3:Ha(e,a,t,l),n&&Uo&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),i&2048&&(i=null,a.alternate!==null&&(i=a.alternate.memoizedState.cache),a=a.memoizedState.cache,a!==i&&(a.refCount++,i!=null&&Mn(i)));break;case 12:if(i&2048){Ha(e,a,t,l),i=a.stateNode;try{var c=a.memoizedProps,o=c.id,s=c.onPostCommit;typeof s=="function"&&s(o,a.alternate===null?"mount":"update",i.passiveEffectDuration,-0)}catch(g){ge(a,a.return,g)}}else Ha(e,a,t,l);break;case 31:Ha(e,a,t,l);break;case 13:Ha(e,a,t,l);break;case 23:break;case 22:c=a.stateNode,o=a.alternate,a.memoizedState!==null?(n&&o!==null&&o.memoizedState===null&&gc(o),c._visibility&2?Ha(e,a,t,l):kn(e,a)):(n&&o!==null&&o.memoizedState!==null&&gc(a),c._visibility&2?Ha(e,a,t,l):(c._visibility|=2,$l(e,a,t,l,(a.subtreeFlags&10256)!==0||!1))),i&2048&&Go(o,a);break;case 24:Ha(e,a,t,l),i&2048&&Bo(a.alternate,a);break;case 30:n&&(i=a.alternate,i!==null&&(Pa(i.child,!0),Pa(a.child,!0))),Ha(e,a,t,l);break;default:Ha(e,a,t,l)}}function $l(e,a,t,l,n){for(n=n&&((a.subtreeFlags&10256)!==0||!1),a=a.child;a!==null;){var i=e,c=a,o=t,s=l,g=c.flags;switch(c.tag){case 0:case 11:case 15:$l(i,c,o,s,n),Zn(8,c);break;case 23:break;case 22:var y=c.stateNode;c.memoizedState!==null?y._visibility&2?$l(i,c,o,s,n):kn(i,c):(y._visibility|=2,$l(i,c,o,s,n)),n&&g&2048&&Go(c.alternate,c);break;case 24:$l(i,c,o,s,n),n&&g&2048&&Bo(c.alternate,c);break;default:$l(i,c,o,s,n)}a=a.sibling}}function kn(e,a){if(a.subtreeFlags&10256)for(a=a.child;a!==null;){var t=e,l=a,n=l.flags;switch(l.tag){case 22:kn(t,l),n&2048&&Go(l.alternate,l);break;case 24:kn(t,l),n&2048&&Bo(l.alternate,l);break;default:kn(t,l)}a=a.sibling}}var vl=8192;function bl(e,a,t){if(e.subtreeFlags&vl)for(e=e.child;e!==null;)Vd(e,a,t),e=e.sibling}function Vd(e,a,t){switch(e.tag){case 26:bl(e,a,t),e.flags&vl&&(e.memoizedState!==null?Wg(t,La,e.memoizedState,e.memoizedProps):(e=e.stateNode,(a&335544128)===a&&Fm(t,e)));break;case 5:bl(e,a,t),e.flags&vl&&(e=e.stateNode,(a&335544128)===a&&Fm(t,e));break;case 3:case 4:var l=La;La=ti(e.stateNode.containerInfo),bl(e,a,t),La=l;break;case 22:e.memoizedState===null&&(l=e.alternate,l!==null&&l.memoizedState!==null?(l=vl,vl=16777216,bl(e,a,t),vl=l):bl(e,a,t));break;case 30:if((e.flags&vl)!==0&&(l=e.memoizedProps.name,l!=null&&l!=="auto")){var n=e.stateNode;n.paired=null,Na===null&&(Na=new Map),Na.set(l,n)}bl(e,a,t);break;default:bl(e,a,t)}}function Qd(e){var a=e.alternate;if(a!==null&&(e=a.child,e!==null)){a.child=null;do a=e.sibling,e.sibling=null,e=a;while(e!==null)}}function $n(e){var a=e.deletions;if((e.flags&16)!==0){if(a!==null)for(var t=0;t<a.length;t++){var l=a[t];Ke=l,Jd(l,e)}Qd(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Zd(e),e=e.sibling}function Zd(e){switch(e.tag){case 0:case 11:case 15:$n(e),e.flags&2048&&Bt(9,e,e.return);break;case 3:$n(e);break;case 12:$n(e);break;case 22:var a=e.stateNode;e.memoizedState!==null&&a._visibility&2&&(e.return===null||e.return.tag!==13)?(a._visibility&=-3,yc(e)):$n(e);break;default:$n(e)}}function yc(e){var a=e.deletions;if((e.flags&16)!==0){if(a!==null)for(var t=0;t<a.length;t++){var l=a[t];Ke=l,Jd(l,e)}Qd(e)}for(e=e.child;e!==null;){switch(a=e,a.tag){case 0:case 11:case 15:Bt(8,a,a.return),yc(a);break;case 22:t=a.stateNode,t._visibility&2&&(t._visibility&=-3,yc(a));break;default:yc(a)}e=e.sibling}}function Jd(e,a){for(;Ke!==null;){var t=Ke;switch(t.tag){case 0:case 11:case 15:Bt(8,t,a);break;case 23:case 22:if(t.memoizedState!==null&&t.memoizedState.cachePool!==null){var l=t.memoizedState.cachePool.pool;l!=null&&l.refCount++}break;case 24:Mn(t.memoizedState.cache)}if(l=t.child,l!==null)l.return=t,Ke=l;else e:for(t=e;Ke!==null;){l=Ke;var n=l.sibling,i=l.return;if(Hd(l),l===t){Ke=null;break e}if(n!==null){n.return=i,Ke=n;break e}Ke=i}}}var J1={getCacheForType:function(e){var a=Fe(we),t=a.data.get(e);return t===void 0&&(t=e(),a.data.set(e,t)),t},cacheSignal:function(){return Fe(we).controller.signal}},K1=typeof WeakMap=="function"?WeakMap:Map,re=0,ze=null,P=null,ae=0,he=0,ja=null,Yt=!1,Fl=!1,qo=!1,xt=0,Oe=0,Lt=0,pl=0,xc=0,Ea=0,Wl=0,Fn=null,ga=null,Yo=!1,Sc=0,Kd=0,zc=1/0,_c=null,Xt=null,Ae=0,Va=null,yl=null,lt=0,Lo=0,Xo=null,kd=null,Il=null,Pl=null,en=null,Wn=0,Nc=null;function Ta(){return(re&2)!==0&&ae!==0?ae&-ae:R.T!==null?Io():Fs()}function $d(){if(Ea===0)if((ae&536870912)===0||W){var e=pi;pi<<=1,(pi&3932160)===0&&(pi=262144),Ea=e}else Ea=536870912;return e=We.current,e!==null&&(e.flags|=32),Ea}function an(e,a){if(a!=null){var t=e.stateNode,l=t.ref;l===null&&(l=t.ref=Cm(rt(e.memoizedProps,t))),Pl===null&&(Pl=[]),Pl.push(a.bind(null,l))}}function va(e,a,t){(e===ze&&(he===2||he===9)||e.cancelPendingCommit!==null)&&(tn(e,0),Vt(e,ae,Ea,!1)),pn(e,t),((re&2)===0||e!==ze)&&(e===ze&&((re&2)===0&&(pl|=t),Oe===4&&Vt(e,ae,Ea,!1)),nt(e))}function Fd(e,a,t){if((re&6)!==0)throw Error(f(327));var l=!t&&(a&127)===0&&(a&e.expiredLanes)===0||bn(e,a),n=l?F1(e,a):Qo(e,a,!0),i=l;do{if(n===0){Fl&&!l&&Vt(e,a,0,!1);break}else{if(t=e.current.alternate,i&&!k1(t)){n=Qo(e,a,!1),i=!1;continue}if(n===2){if(i=a,e.errorRecoveryDisabledLanes&i)var c=0;else c=e.pendingLanes&-536870913,c=c!==0?c:c&536870912?536870912:0;if(c!==0){a=c;e:{var o=e;n=Fn;var s=o.current.memoizedState.isDehydrated;if(s&&(tn(o,c).flags|=256),c=Qo(o,c,!1),c!==2&&c!==6){if(qo&&!s){o.errorRecoveryDisabledLanes|=i,pl|=i,n=4;break e}i=ga,ga=n,i!==null&&(ga===null?ga=i:ga.push.apply(ga,i))}n=c}if(i=!1,n!==2)continue}}if(n===1){tn(e,0),Vt(e,a,0,!0);break}e:{switch(l=e,i=n,i){case 0:case 1:throw Error(f(345));case 4:if((a&4194048)!==a&&(a&62914560)!==a)break;case 6:Vt(l,a,Ea,!Yt);break e;case 2:ga=null;break;case 3:case 5:break;default:throw Error(f(329))}if((a&62914560)===a&&(n=Sc+300-pa(),10<n)){if(Vt(l,a,Ea,!Yt),xi(l,0,!0)!==0)break e;lt=a,l.timeoutHandle=ss(Wd.bind(null,l,t,ga,_c,Yo,a,Ea,pl,Wl,Yt,i,"Throttled",-0,0),n);break e}Wd(l,t,ga,_c,Yo,a,Ea,pl,Wl,Yt,i,null,-0,0)}}break}while(!0);nt(e)}function Wd(e,a,t,l,n,i,c,o,s,g,y,_,m,p){e.timeoutHandle=-1;var E=a.subtreeFlags,M=(i&335544064)===i;if(_=null,(M||E&8192||(E&16785408)===16785408)&&(_={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:ka},Na=null,Vd(a,i,_),M&&(E=_,M=e.containerInfo,M=(M.nodeType===9?M:M.ownerDocument).__reactViewTransition,M!=null&&(E.count++,E.waitingForViewTransition=!0,E=ii.bind(E),M.finished.then(E,E))),E=(i&62914560)===i?Sc-pa():(i&4194048)===i?Kd-pa():0,E=Ig(_,E),E!==null)){lt=i,e.cancelPendingCommit=E(im.bind(null,e,a,i,t,l,n,c,o,s,g,y,_,null,m,p)),Vt(e,i,c,!g);return}im(e,a,i,t,l,n,c,o,s,g,y,_)}function k1(e){for(var a=e;;){var t=a.tag;if((t===0||t===11||t===15)&&a.flags&16384&&(t=a.updateQueue,t!==null&&(t=t.stores,t!==null)))for(var l=0;l<t.length;l++){var n=t[l],i=n.getSnapshot;n=n.value;try{if(!za(i(),n))return!1}catch{return!1}}if(t=a.child,a.subtreeFlags&16384&&t!==null)t.return=a,a=t;else{if(a===e)break;for(;a.sibling===null;){if(a.return===null||a.return===e)return!0;a=a.return}a.sibling.return=a.return,a=a.sibling}}return!0}function Vt(e,a,t,l){a=Zs(e,a),a&=~xc,a&=~pl,e.suspendedLanes|=a,e.pingedLanes&=~a,l&&(e.warmLanes|=a),l=e.expirationTimes;for(var n=a;0<n;){var i=31-xa(n),c=1<<i;l[i]=-1,n&=~c}t!==0&&Ks(e,t,a)}function jc(){return(re&6)===0?(In(0),!1):!0}function Vo(){if(P!==null){if(he===0)var e=P.return;else e=P,ht=cl=null,Fu(e),Xl=null,Hn=0,e=P;for(;e!==null;)xd(e.alternate,e),e=e.return;P=null}}function tn(e,a){var t=e.timeoutHandle;return t!==-1&&(e.timeoutHandle=-1,pg(t)),t=e.cancelPendingCommit,t!==null&&(e.cancelPendingCommit=null,t()),lt=0,Vo(),ze=e,P=t=dt(e.current,null),ae=a,he=0,ja=null,Yt=!1,Fl=bn(e,a),qo=!1,Wl=Ea=xc=pl=Lt=Oe=0,ga=Fn=null,Yo=!1,xt=Zs(e,a),Ri(),t}function Id(e,a){$=null,R.H=nc,a===Ll||a===Qi?(a=nf(),he=3):a===Gu?(a=nf(),he=4):he=a===fo?8:a!==null&&typeof a=="object"&&typeof a.then=="function"?6:1,ja=a,P===null&&(Oe=1,ic(e,Oa(a,e.current)))}function Pd(){var e=We.current;return e===null?!0:(ae&4194048)===ae?la===null:(ae&62914560)===ae||(ae&536870912)!==0?e===la:!1}function em(){var e=R.H;return R.H=nc,e===null?nc:e}function am(){var e=R.A;return R.A=J1,e}function Ec(){Oe=4,Yt||(ae&4194048)!==ae&&We.current!==null||(Fl=!0),(Lt&134217727)===0&&(pl&134217727)===0||ze===null||Vt(ze,ae,Ea,!1)}function Qo(e,a,t){var l=re;re|=2;var n=em(),i=am();(ze!==e||ae!==a)&&(_c=null,tn(e,a)),a=!1;var c=Oe;e:do try{if(he!==0&&P!==null){var o=P,s=ja;switch(he){case 8:Vo(),c=6;break e;case 3:case 2:case 9:case 6:We.current===null&&(a=!0);var g=he;if(he=0,ja=null,ln(e,o,s,g),t&&Fl){c=0;break e}break;default:g=he,he=0,ja=null,ln(e,o,s,g)}}$1(),c=Oe;break}catch(y){Id(e,y)}while(!0);return a&&e.shellSuspendCounter++,ht=cl=null,re=l,R.H=n,R.A=i,P===null&&(ze=null,ae=0,Ri()),c}function $1(){for(;P!==null;)tm(P)}function F1(e,a){var t=re;re|=2;var l=em(),n=am();ze!==e||ae!==a?(_c=null,zc=pa()+500,tn(e,a)):Fl=bn(e,a);e:do try{if(he!==0&&P!==null){a=P;var i=ja;a:switch(he){case 1:he=0,ja=null,ln(e,a,i,1);break;case 2:case 9:if(tf(i)){he=0,ja=null,lm(a);break}a=function(){he!==2&&he!==9||ze!==e||(he=7),nt(e)},i.then(a,a);break e;case 3:he=7;break e;case 4:he=5;break e;case 7:tf(i)?(he=0,ja=null,lm(a)):(he=0,ja=null,ln(e,a,i,7));break;case 5:var c=null;switch(P.tag){case 26:c=P.memoizedState;case 5:case 27:var o=P;if(c?km(c):o.stateNode.complete){he=0,ja=null;var s=o.sibling;if(s!==null)P=s;else{var g=o.return;g!==null?(P=g,Tc(g)):P=null}break a}}he=0,ja=null,ln(e,a,i,5);break;case 6:he=0,ja=null,ln(e,a,i,6);break;case 8:Vo(),Oe=6;break e;default:throw Error(f(462))}}W1();break}catch(y){Id(e,y)}while(!0);return ht=cl=null,R.H=l,R.A=n,re=t,P!==null?0:(ze=null,ae=0,Ri(),Oe)}function W1(){for(;P!==null&&!hh();)tm(P)}function tm(e){var a=pd(e.alternate,e,xt);e.memoizedProps=e.pendingProps,a===null?Tc(e):P=a}function lm(e){var a=e,t=a.alternate;switch(a.tag){case 15:case 0:a=fd(t,a,a.pendingProps,a.type,void 0,ae);break;case 11:a=fd(t,a,a.pendingProps,a.type.render,a.ref,ae);break;case 5:Fu(a);var l=a;l===Ze&&(W?(qi(l),l.tag===5&&l.stateNode!=null&&(je=l.stateNode)):(qi(l),W=!0));default:xd(t,a),a=P=Zr(a,xt),a=pd(t,a,xt)}e.memoizedProps=e.pendingProps,a===null?Tc(e):P=a}function ln(e,a,t,l){ht=cl=null,Fu(a),Xl=null,Hn=0;var n=a.return;try{if(B1(e,n,a,t,ae)){Oe=1,ic(e,Oa(t,e.current)),P=null;return}}catch(i){if(n!==null)throw P=n,i;Oe=1,ic(e,Oa(t,e.current)),P=null;return}a.flags&32768?(W||l===1?e=!0:Fl||(ae&536870912)!==0?e=!1:(Yt=e=!0,(l===2||l===9||l===3||l===6)&&(l=We.current,l!==null&&l.tag===13&&(l.flags|=16384))),nm(a,e)):Tc(a)}function Tc(e){var a=e;do{if((a.flags&32768)!==0){nm(a,Yt);return}e=a.return;var t=X1(a.alternate,a,xt);if(t!==null){P=t;return}if(a=a.sibling,a!==null){P=a;return}P=a=e}while(a!==null);Oe===0&&(Oe=5)}function nm(e,a){do{var t=V1(e.alternate,e);if(t!==null){t.flags&=32767,P=t;return}if(t=e.return,t!==null&&(t.flags|=32768,t.subtreeFlags=0,t.deletions=null),!a&&(e=e.sibling,e!==null)){P=e;return}P=e=t}while(e!==null);Oe=6,P=null}function im(e,a,t,l,n,i,c,o,s,g,y,_){e.cancelPendingCommit=null;do Ac();while(Ae!==0);if((re&6)!==0)throw Error(f(327));if(a!==null){if(a===e.current)throw Error(f(177));e===ze&&(P=ze=null,ae=0),yl=a,Va=e,lt=t,Xo=n,kd=l,I1(e,a,t,c,o,s,_)}}function I1(e,a,t,l,n,i,c){var o=a.lanes|a.childLanes;if(Lo=o,o|=Nu,Nh(e,t,o,l,n,i),Pl=null,(t&335544064)===t?(en=E1(e),l=10262):(en=null,l=10256),(a.subtreeFlags&l)!==0||(a.flags&l)!==0?(e.callbackNode=null,e.callbackPriority=0,ng(vi,function(){return ko(),null})):(e.callbackNode=null,e.callbackPriority=0),mc=!1,l=(a.flags&13878)!==0,(a.subtreeFlags&13878)!==0||l){l=R.T,R.T=null,n=Z.p,Z.p=2,i=re,re|=4;try{Q1(e,a,t)}finally{re=i,Z.p=n,R.T=l}}Ae=1,mc?Il=Ng(c,e.containerInfo,en,Zo,Jo,eg,Ko,ko,P1):(Zo(),Jo(),Ko())}function P1(e){if(Ae!==0){var a=Va.onRecoverableError;a(e,{componentStack:null})}}function eg(){Ae===3&&(Ae=0,Ld(yl,Va),Ae=4)}function Zo(){if(Ae===1){Ae=0;var e=Va,a=yl,t=lt,l=(a.flags&13878)!==0;if((a.subtreeFlags&13878)!==0||l){l=R.T,R.T=null;var n=Z.p;Z.p=2;var i=re;re|=4;try{Kn=vc=!1,qd(a,e,t),t=cs;var c=Hr(e.containerInfo),o=t.focusedElem,s=t.selectionRange;if(c!==o&&o&&o.ownerDocument&&Ur(o.ownerDocument.documentElement,o)){if(s!==null&&yu(o)){var g=s.start,y=s.end;if(y===void 0&&(y=g),"selectionStart"in o)o.selectionStart=g,o.selectionEnd=Math.min(y,o.value.length);else{var _=o.ownerDocument||document,m=_&&_.defaultView||window;if(m.getSelection){var p=m.getSelection(),E=o.textContent.length,M=Math.min(s.start,E),F=s.end===void 0?M:Math.min(s.end,E);!p.extend&&M>F&&(c=F,F=M,M=c);var h=Rr(o,M),r=Rr(o,F);if(h&&r&&(p.rangeCount!==1||p.anchorNode!==h.node||p.anchorOffset!==h.offset||p.focusNode!==r.node||p.focusOffset!==r.offset)){var b=_.createRange();b.setStart(h.node,h.offset),p.removeAllRanges(),M>F?(p.addRange(b),p.extend(r.node,r.offset)):(b.setEnd(r.node,r.offset),p.addRange(b))}}}}for(_=[],p=o;p=p.parentNode;)p.nodeType===1&&_.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<_.length;o++){var z=_[o];z.element.scrollLeft=z.left,z.element.scrollTop=z.top}}dn=!!is,cs=is=null}finally{re=i,Z.p=n,R.T=l}}e.current=a,Ae=2}}function Jo(){if(Ae===2){Ae=0;var e=Va,a=yl,t=(a.flags&8772)!==0;if((a.subtreeFlags&8772)!==0||t){t=R.T,R.T=null;var l=Z.p;Z.p=2;var n=re;re|=4;try{Rd(e,a.alternate,a)}finally{re=n,Z.p=l,R.T=t}}Ae=3}}function Ko(){if(Ae===4||Ae===3){Ae=0;var e=Il;Il=null,gh();var a=Va,t=yl,l=lt,n=kd,i=(l&335544064)===l?10262:10256;if((t.subtreeFlags&i)!==0||(t.flags&i)!==0?Ae=5:(Ae=0,yl=Va=null,cm(a,a.pendingLanes)),i=a.pendingLanes,i===0&&(Xt=null),au(l),t=t.stateNode,ya&&typeof ya.onCommitFiberRoot=="function")try{ya.onCommitFiberRoot(vn,t,void 0,(t.current.flags&128)===128)}catch{}if(n!==null){t=R.T,i=Z.p,Z.p=2,R.T=null;try{for(var c=a.onRecoverableError,o=0;o<n.length;o++){var s=n[o];c(s.value,{componentStack:s.stack})}}finally{R.T=t,Z.p=i}}if(n=Pl,c=en,en=null,n!==null&&(Pl=null,c===null&&(c=[]),e!==null))for(s=0;s<n.length;s++)t=(0,n[s])(c),t!==void 0&&e.finished.finally(t);(lt&3)!==0&&Ac(),nt(a),i=a.pendingLanes,(l&261930)!==0&&(i&42)!==0?a===Nc?Wn++:(Wn=0,Nc=a):(Wn=0,Nc=null),In(0)}}function cm(e,a){(e.pooledCacheLanes&=a)===0&&(a=e.pooledCache,a!=null&&(e.pooledCache=null,Mn(a)))}function Ac(){return Il!==null&&(Il.skipTransition(),Il=null),Zo(),Jo(),Ko(),ko()}function ko(){if(Ae!==5)return!1;var e=Va,a=Lo;Lo=0;var t=au(lt),l=R.T,n=Z.p;try{Z.p=32>t?32:t,R.T=null,t=Xo,Xo=null;var i=Va,c=lt;if(Ae=0,yl=Va=null,lt=0,(re&6)!==0)throw Error(f(331));var o=re;if(re|=4,Zd(i.current),Xd(i,i.current,c,t),re=o,In(0,!1),ya&&typeof ya.onPostCommitFiberRoot=="function")try{ya.onPostCommitFiberRoot(vn,i)}catch{}return!0}finally{Z.p=n,R.T=l,cm(e,a)}}function um(e,a,t){a=Oa(t,a),a=ro(e.stateNode,a,2),e=Ut(e,a,2),e!==null&&(pn(e,2),nt(e))}function ge(e,a,t){if(e.tag===3)um(e,e,t);else for(;a!==null;){if(a.tag===3){um(a,e,t);break}else if(a.tag===1){var l=a.stateNode;if(typeof a.type.getDerivedStateFromError=="function"||typeof l.componentDidCatch=="function"&&(Xt===null||!Xt.has(l))){e=Oa(t,e),t=ld(2),l=Ut(a,t,2),l!==null&&(nd(t,l,a,e),pn(l,2),nt(l));break}}a=a.return}}function $o(e,a,t){var l=e.pingCache;if(l===null){l=e.pingCache=new K1;var n=new Set;l.set(a,n)}else n=l.get(a),n===void 0&&(n=new Set,l.set(a,n));n.has(t)||(qo=!0,n.add(t),e=ag.bind(null,e,a,t),a.then(e,e))}function ag(e,a,t){var l=e.pingCache;l!==null&&l.delete(a),e.pingedLanes|=e.suspendedLanes&t,e.warmLanes&=~t,ze===e&&(ae&t)===t&&((Oe===4||Oe===3&&(ae&62914560)===ae&&300>pa()-Sc)&&(re&2)===0?tn(e,0):xc|=t,Wl===ae&&(Wl=0)),nt(e)}function om(e,a){a===0&&(a=Js()),e=ll(e,a),e!==null&&(pn(e,a),nt(e))}function tg(e){var a=e.memoizedState,t=0;a!==null&&(t=a.retryLane),om(e,t)}function lg(e,a){var t=0;switch(e.tag){case 31:case 13:var l=e.stateNode,n=e.memoizedState;n!==null&&(t=n.retryLane);break;case 19:l=e.stateNode;break;case 22:l=e.stateNode._retryCache;break;default:throw Error(f(314))}l!==null&&l.delete(a),om(e,t)}function ng(e,a){return Wc(e,a)}var nn=null,cn=null,Fo=!1,Cc=!1,Wo=!1,Qt=0;function nt(e){e!==cn&&e.next===null&&(cn===null?nn=cn=e:cn=cn.next=e),Cc=!0,Fo||(Fo=!0,cg())}function In(e,a){if(!Wo&&Cc){Wo=!0;do for(var t=!1,l=nn;l!==null;){if(e!==0){var n=l.pendingLanes;if(n===0)var i=0;else{var c=l.suspendedLanes,o=l.pingedLanes;i=(1<<31-xa(42|e)+1)-1,i&=n&~(c&~o),i=i&201326741?i&201326741|1:i?i|2:0}i!==0&&(t=!0,dm(l,i))}else i=ae,i=xi(l,l===ze?i:0,l.cancelPendingCommit!==null||l.timeoutHandle!==-1),(i&3)===0||bn(l,i)||(t=!0,dm(l,i));l=l.next}while(t);Wo=!1}}function ig(){sm()}function sm(){Cc=Fo=!1;var e=0;Qt!==0&&bg()&&(e=Qt);for(var a=pa(),t=null,l=nn;l!==null;){var n=l.next,i=rm(l,a);i===0?(l.next=null,t===null?nn=n:t.next=n,n===null&&(cn=t)):(t=l,(e!==0||(i&3)!==0)&&(Cc=!0)),l=n}Ae!==0&&Ae!==5||In(e),Qt!==0&&(Qt=0)}function rm(e,a){for(var t=e.suspendedLanes,l=e.pingedLanes,n=e.expirationTimes,i=e.pendingLanes&-62914561;0<i;){var c=31-xa(i),o=1<<c,s=n[c];s===-1?((o&t)===0||(o&l)!==0)&&(n[c]=_h(o,a)):s<=a&&(e.expiredLanes|=o),i&=~o}if(a=ze,t=ae,t=xi(e,e===a?t:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),l=e.callbackNode,t===0||e===a&&(he===2||he===9)||e.cancelPendingCommit!==null)return l!==null&&l!==null&&Ic(l),e.callbackNode=null,e.callbackPriority=0;if((t&3)===0||bn(e,t)){if(a=t&-t,a===e.callbackPriority)return a;switch(l!==null&&Ic(l),au(t)){case 2:case 8:t=Vs;break;case 32:t=vi;break;case 268435456:t=Qs;break;default:t=vi}return l=fm.bind(null,e),t=Wc(t,l),e.callbackPriority=a,e.callbackNode=t,a}return l!==null&&l!==null&&Ic(l),e.callbackPriority=2,e.callbackNode=null,2}function fm(e,a){if(Ae!==0&&Ae!==5)return e.callbackNode=null,e.callbackPriority=0,null;var t=e.callbackNode;if(Ac()&&e.callbackNode!==t)return null;var l=ae;return l=xi(e,e===ze?l:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),l===0?null:(Fd(e,l,a),rm(e,pa()),e.callbackNode!=null&&e.callbackNode===t?fm.bind(null,e):null)}function dm(e,a){if(Ac())return null;Fd(e,a,!0)}function cg(){yg(function(){(re&6)!==0?Wc(Xs,ig):sm()})}function Io(){if(Qt===0){var e=sl;e===0&&(e=bi,bi<<=1,(bi&261888)===0&&(bi=256)),Qt=e}return Qt}function mm(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:ji(e)}function ug(e,a,t,l,n){if(a==="submit"&&t&&t.stateNode===n){var i=mm((n[fa]||null).action),c=l.submitter;c&&(a=(a=c[fa]||null)?mm(a.formAction):c.getAttribute("formAction"),a!==null&&(i=a,c=null));var o=new Ci("action","action",null,l,n);e.push({event:o,listeners:[{instance:null,listener:function(){if(l.defaultPrevented){if(Qt!==0){var s=new FormData(n,c);io(t,{pending:!0,data:s,method:n.method,action:i},null,s)}}else typeof i=="function"&&(o.preventDefault(),s=new FormData(n,c),io(t,{pending:!0,data:s,method:n.method,action:i},i,s))},currentTarget:n}]})}}for(var Po=0;Po<_u.length;Po++){var es=_u[Po],og=es.toLowerCase(),sg=es[0].toUpperCase()+es.slice(1);qa(og,"on"+sg)}qa(Br,"onAnimationEnd"),qa(qr,"onAnimationIteration"),qa(Yr,"onAnimationStart"),qa("dblclick","onDoubleClick"),qa("focusin","onFocus"),qa("focusout","onBlur"),qa(p1,"onTransitionRun"),qa(y1,"onTransitionStart"),qa(x1,"onTransitionCancel"),qa(Lr,"onTransitionEnd"),Tl("onMouseEnter",["mouseout","mouseover"]),Tl("onMouseLeave",["mouseout","mouseover"]),Tl("onPointerEnter",["pointerout","pointerover"]),Tl("onPointerLeave",["pointerout","pointerover"]),el("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),el("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),el("onBeforeInput",["compositionend","keypress","textInput","paste"]),el("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),el("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),el("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Pn="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),rg=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Pn));function hm(e,a){a=(a&4)!==0;for(var t=0;t<e.length;t++){var l=e[t],n=l.event;l=l.listeners;e:{var i=void 0;if(a)for(var c=l.length-1;0<=c;c--){var o=l[c],s=o.instance,g=o.currentTarget;if(o=o.listener,s!==i&&n.isPropagationStopped())break e;i=o,n.currentTarget=g;try{i(n)}catch(y){Mi(y)}n.currentTarget=null,i=s}else for(c=0;c<l.length;c++){if(o=l[c],s=o.instance,g=o.currentTarget,o=o.listener,s!==i&&n.isPropagationStopped())break e;i=o,n.currentTarget=g;try{i(n)}catch(y){Mi(y)}n.currentTarget=null,i=s}}}}function ee(e,a){var t=a[Is];t===void 0&&(t=a[Is]=new Set);var l=e+"__bubble";t.has(l)||(gm(a,e,2,!1),t.add(l))}function as(e,a,t){var l=0;a&&(l|=4),gm(t,e,l,a)}var Dc="_reactListening"+Math.random().toString(36).slice(2);function ts(e){if(!e[Dc]){e[Dc]=!0,ar.forEach(function(t){t!=="selectionchange"&&(rg.has(t)||as(t,!1,e),as(t,!0,e))});var a=e.nodeType===9?e:e.ownerDocument;a===null||a[Dc]||(a[Dc]=!0,as("selectionchange",!1,a))}}function gm(e,a,t,l){switch(n0(a)){case 2:var n=tv;break;case 8:n=lv;break;default:n=zs}t=n.bind(null,a,t,e),n=void 0,!su||a!=="touchstart"&&a!=="touchmove"&&a!=="wheel"||(n=!0),l?n!==void 0?e.addEventListener(a,t,{capture:!0,passive:n}):e.addEventListener(a,t,!0):n!==void 0?e.addEventListener(a,t,{passive:n}):e.addEventListener(a,t,!1)}function ls(e,a,t,l,n){var i=l;if((a&1)===0&&(a&2)===0&&l!==null)e:for(;;){if(l===null)return;var c=l.tag;if(c===3||c===4){var o=l.stateNode.containerInfo;if(o===n)break;if(c===4)for(c=l.return;c!==null;){var s=c.tag;if((s===3||s===4)&&c.stateNode.containerInfo===n)return;c=c.return}for(;o!==null;){if(c=Pt(o),c===null)return;if(s=c.tag,s===5||s===6||s===26||s===27){l=i=c;continue e}o=o.parentNode}}l=l.return}hr(function(){var g=i,y=uu(t),_=[];e:{var m=Xr.get(e);if(m!==void 0){var p=Ci,E=e;switch(e){case"keypress":if(Ti(t)===0)break e;case"keydown":case"keyup":p=kh;break;case"focusin":E="focus",p=mu;break;case"focusout":E="blur",p=mu;break;case"beforeblur":case"afterblur":p=mu;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=br;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=wh;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=Ph;break;case Br:case qr:case Yr:p=qh;break;case Lr:p=a1;break;case"scroll":case"scrollend":p=Uh;break;case"wheel":p=l1;break;case"copy":case"cut":case"paste":p=Lh;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=yr;break;case"submit":p=Wh;break;case"toggle":case"beforetoggle":p=i1}var M=(a&4)!==0,F=!M&&(e==="scroll"||e==="scrollend"),h=M?m!==null?m+"Capture":null:m;M=[];for(var r=g,b;r!==null;){var z=r;if(b=z.stateNode,z=z.tag,z!==5&&z!==26&&z!==27||b===null||h===null||(z=Sn(r,h),z!=null&&M.push(ei(r,z,b))),F)break;r=r.return}0<M.length&&(m=new p(m,E,null,t,y),_.push({event:m,listeners:M}))}}if((a&7)===0){e:{if(p=e==="mouseover"||e==="pointerover",m=e==="mouseout"||e==="pointerout",p&&t!==cu&&(E=t.relatedTarget||t.fromElement)&&(Pt(E)||E[Nl]))break e;(m||p)&&(E=y.window===y?y:(p=y.ownerDocument)?p.defaultView||p.parentWindow:window,m?(p=t.relatedTarget||t.toElement,m=g,p=p?Pt(p):null,p!==null&&(F=j(p),M=p.tag,p!==F||M!==5&&M!==27&&M!==6)&&(p=null)):(m=null,p=g),m!==p&&(M=br,z="onMouseLeave",h="onMouseEnter",r="mouse",(e==="pointerout"||e==="pointerover")&&(M=yr,z="onPointerLeave",h="onPointerEnter",r="pointer"),F=m==null?E:xn(m),b=p==null?E:xn(p),E=new M(z,r+"leave",m,t,y),E.target=F,E.relatedTarget=b,z=null,Pt(y)===g&&(M=new M(h,r+"enter",p,t,y),M.target=b,M.relatedTarget=F,z=M),F=z,M=m&&p?Xe(m,p,fg):null,m!==null&&vm(_,E,m,M,!1),p!==null&&F!==null&&vm(_,F,p,M,!0)))}e:{if(m=g?xn(g):window,p=m.nodeName&&m.nodeName.toLowerCase(),p==="select"||p==="input"&&m.type==="file")var D=Tr;else if(jr(m))if(Ar)D=g1;else{D=m1;var te=d1}else p=m.nodeName,!p||p.toLowerCase()!=="input"||m.type!=="checkbox"&&m.type!=="radio"?g&&iu(g.elementType)&&(D=Tr):D=h1;if(D&&(D=D(e,g))){Er(_,D,t,y);break e}te&&te(e,m,g)}switch(te=g?xn(g):window,e){case"focusin":(jr(te)||te.contentEditable==="true")&&(Rl=te,xu=g,Cn=null);break;case"focusout":Cn=xu=Rl=null;break;case"mousedown":Su=!0;break;case"contextmenu":case"mouseup":case"dragend":Su=!1,wr(_,t,y);break;case"selectionchange":if(b1)break;case"keydown":case"keyup":wr(_,t,y)}var G;if(gu)e:{switch(e){case"compositionstart":var L="onCompositionStart";break e;case"compositionend":L="onCompositionEnd";break e;case"compositionupdate":L="onCompositionUpdate";break e}L=void 0}else Ml?_r(e,t)&&(L="onCompositionEnd"):e==="keydown"&&t.keyCode===229&&(L="onCompositionStart");L&&(xr&&t.locale!=="ko"&&(Ml||L!=="onCompositionStart"?L==="onCompositionEnd"&&Ml&&(G=gr()):(jt=y,ru="value"in jt?jt.value:jt.textContent,Ml=!0)),te=Oc(g,L),0<te.length&&(L=new pr(L,e,null,t,y),_.push({event:L,listeners:te}),G?L.data=G:(G=Nr(t),G!==null&&(L.data=G)))),(G=u1?o1(e,t):s1(e,t))&&(L=Oc(g,"onBeforeInput"),0<L.length&&(te=new pr("onBeforeInput","beforeinput",null,t,y),_.push({event:te,listeners:L}),te.data=G)),ug(_,e,g,t,y)}hm(_,a)})}function ei(e,a,t){return{instance:e,listener:a,currentTarget:t}}function Oc(e,a){for(var t=a+"Capture",l=[];e!==null;){var n=e,i=n.stateNode;if(n=n.tag,n!==5&&n!==26&&n!==27||i===null||(n=Sn(e,t),n!=null&&l.unshift(ei(e,n,i)),n=Sn(e,a),n!=null&&l.push(ei(e,n,i))),e.tag===3)return l;e=e.return}return[]}function fg(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function vm(e,a,t,l,n){for(var i=a._reactName,c=[];t!==null&&t!==l;){var o=t,s=o.alternate,g=o.stateNode;if(o=o.tag,s!==null&&s===l)break;o!==5&&o!==26&&o!==27||g===null||(s=g,n?(g=Sn(t,i),g!=null&&c.unshift(ei(t,g,s))):n||(g=Sn(t,i),g!=null&&c.push(ei(t,g,s)))),t=t.return}c.length!==0&&e.push({event:a,listeners:c})}var dg=/\r\n?/g,mg=/\u0000|\uFFFD/g;function bm(e){return(typeof e=="string"?e:""+e).replace(dg,`
`).replace(mg,"")}function pm(e,a){return a=bm(a),bm(e)===a}function ve(e,a,t,l,n,i){switch(t){case"children":if(typeof l=="string")a==="body"||a==="textarea"&&l===""||Cl(e,l);else if(typeof l=="number"||typeof l=="bigint")a!=="body"&&Cl(e,""+l);else return;break;case"className":Ni(e,"class",l);break;case"tabIndex":Ni(e,"tabindex",l);break;case"dir":case"role":case"viewBox":case"width":case"height":Ni(e,t,l);break;case"style":dr(e,l,i);return;case"data":if(a!=="object"){Ni(e,"data",l);break}case"src":case"href":if(l===""&&(a!=="a"||t!=="href")){e.removeAttribute(t);break}if(l==null||typeof l=="function"||typeof l=="symbol"||typeof l=="boolean"){e.removeAttribute(t);break}l=ji(l),e.setAttribute(t,l);break;case"action":case"formAction":if(typeof l=="function"){e.setAttribute(t,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof i=="function"&&(t==="formAction"?(a!=="input"&&ve(e,a,"name",n.name,n,null),ve(e,a,"formEncType",n.formEncType,n,null),ve(e,a,"formMethod",n.formMethod,n,null),ve(e,a,"formTarget",n.formTarget,n,null)):(ve(e,a,"encType",n.encType,n,null),ve(e,a,"method",n.method,n,null),ve(e,a,"target",n.target,n,null)));if(l==null||typeof l=="symbol"||typeof l=="boolean"){e.removeAttribute(t);break}l=ji(l),e.setAttribute(t,l);break;case"onClick":l!=null&&(e.onclick=ka);return;case"onScroll":l!=null&&ee("scroll",e);return;case"onScrollEnd":l!=null&&ee("scrollend",e);return;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(f(61));if(t=l.__html,t!=null){if(n.children!=null)throw Error(f(60));(i!=null?i.__html:void 0)!==t&&(e.innerHTML=t)}}break;case"multiple":e.multiple=l&&typeof l!="function"&&typeof l!="symbol";break;case"muted":e.muted=l&&typeof l!="function"&&typeof l!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(l==null||typeof l=="function"||typeof l=="boolean"||typeof l=="symbol"){e.removeAttribute("xlink:href");break}t=ji(l),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",t);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":l!=null&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(t,l):e.removeAttribute(t);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":l&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(t,""):e.removeAttribute(t);break;case"capture":case"download":l===!0?e.setAttribute(t,""):l!==!1&&l!=null&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(t,l):e.removeAttribute(t);break;case"cols":case"rows":case"size":case"span":l!=null&&typeof l!="function"&&typeof l!="symbol"&&!isNaN(l)&&1<=l?e.setAttribute(t,l):e.removeAttribute(t);break;case"rowSpan":case"start":l==null||typeof l=="function"||typeof l=="symbol"||isNaN(l)?e.removeAttribute(t):e.setAttribute(t,l);break;case"popover":ee("beforetoggle",e),ee("toggle",e),_i(e,"popover",l);break;case"xlinkActuate":ot(e,"http://www.w3.org/1999/xlink","xlink:actuate",l);break;case"xlinkArcrole":ot(e,"http://www.w3.org/1999/xlink","xlink:arcrole",l);break;case"xlinkRole":ot(e,"http://www.w3.org/1999/xlink","xlink:role",l);break;case"xlinkShow":ot(e,"http://www.w3.org/1999/xlink","xlink:show",l);break;case"xlinkTitle":ot(e,"http://www.w3.org/1999/xlink","xlink:title",l);break;case"xlinkType":ot(e,"http://www.w3.org/1999/xlink","xlink:type",l);break;case"xmlBase":ot(e,"http://www.w3.org/XML/1998/namespace","xml:base",l);break;case"xmlLang":ot(e,"http://www.w3.org/XML/1998/namespace","xml:lang",l);break;case"xmlSpace":ot(e,"http://www.w3.org/XML/1998/namespace","xml:space",l);break;case"is":_i(e,"is",l);break;case"innerText":case"textContent":return;default:if(!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")t=Mh.get(t)||t,_i(e,t,l);else return}oe=!0}function ns(e,a,t,l,n,i){switch(t){case"style":dr(e,l,i);return;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(f(61));if(t=l.__html,t!=null){if(n.children!=null)throw Error(f(60));(i!=null?i.__html:void 0)!==t&&(e.innerHTML=t)}}break;case"children":if(typeof l=="string")Cl(e,l);else if(typeof l=="number"||typeof l=="bigint")Cl(e,""+l);else return;break;case"onScroll":l!=null&&ee("scroll",e);return;case"onScrollEnd":l!=null&&ee("scrollend",e);return;case"onClick":l!=null&&(e.onclick=ka);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!tr.hasOwnProperty(t))e:{if(t[0]==="o"&&t[1]==="n"&&(n=t.endsWith("Capture"),i=t.slice(2,n?t.length-7:void 0),a=e[fa]||null,a=a!=null?a[t]:null,typeof a=="function"&&e.removeEventListener(i,a,n),typeof l=="function")){typeof a!="function"&&a!==null&&(t in e?e[t]=null:e.hasAttribute(t)&&e.removeAttribute(t)),e.addEventListener(i,l,n);break e}oe=!0,t in e?e[t]=l:l===!0?e.setAttribute(t,""):_i(e,t,l)}return}oe=!0}function ea(e,a,t){switch(a){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":ee("error",e),ee("load",e);var l=!1,n=!1,i;for(i in t)if(t.hasOwnProperty(i)){var c=t[i];if(c!=null)switch(i){case"src":l=!0;break;case"srcSet":n=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(f(137,a));default:ve(e,a,i,c,t,null)}}n&&ve(e,a,"srcSet",t.srcSet,t,null),l&&ve(e,a,"src",t.src,t,null);return;case"input":ee("invalid",e);var o=i=c=n=null,s=null,g=null;for(l in t)if(t.hasOwnProperty(l)){var y=t[l];if(y!=null)switch(l){case"name":n=y;break;case"type":c=y;break;case"checked":s=y;break;case"defaultChecked":g=y;break;case"value":i=y;break;case"defaultValue":o=y;break;case"children":case"dangerouslySetInnerHTML":if(y!=null)throw Error(f(137,a));break;default:ve(e,a,l,y,t,null)}}or(e,i,o,s,g,c,n,!1);return;case"select":ee("invalid",e),l=c=i=null;for(n in t)if(t.hasOwnProperty(n)&&(o=t[n],o!=null))switch(n){case"value":i=o;break;case"defaultValue":c=o;break;case"multiple":l=o;default:ve(e,a,n,o,t,null)}a=i,t=c,e.multiple=!!l,a!=null?Al(e,!!l,a,!1):t!=null&&Al(e,!!l,t,!0);return;case"textarea":ee("invalid",e),i=n=l=null;for(c in t)if(t.hasOwnProperty(c)&&(o=t[c],o!=null))switch(c){case"value":l=o;break;case"defaultValue":n=o;break;case"children":i=o;break;case"dangerouslySetInnerHTML":if(o!=null)throw Error(f(91));break;default:ve(e,a,c,o,t,null)}rr(e,l,n,i);return;case"option":for(s in t)if(t.hasOwnProperty(s)&&(l=t[s],l!=null))switch(s){case"selected":e.selected=l&&typeof l!="function"&&typeof l!="symbol";break;default:ve(e,a,s,l,t,null)}return;case"dialog":ee("beforetoggle",e),ee("toggle",e),ee("cancel",e),ee("close",e);break;case"iframe":case"object":ee("load",e);break;case"video":case"audio":for(l=0;l<Pn.length;l++)ee(Pn[l],e);break;case"image":ee("error",e),ee("load",e);break;case"details":ee("toggle",e);break;case"embed":case"source":case"link":ee("error",e),ee("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(g in t)if(t.hasOwnProperty(g)&&(l=t[g],l!=null))switch(g){case"children":case"dangerouslySetInnerHTML":throw Error(f(137,a));default:ve(e,a,g,l,t,null)}return;default:if(iu(a)){for(y in t)t.hasOwnProperty(y)&&(l=t[y],l!==void 0&&ns(e,a,y,l,t,void 0));return}}for(o in t)t.hasOwnProperty(o)&&(l=t[o],l!=null&&ve(e,a,o,l,t,null))}var hg={};function gg(e,a,t,l){switch(a){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var n=null,i=null,c=null,o=null,s=null,g=null,y=null;for(p in t){var _=t[p];if(t.hasOwnProperty(p)&&_!=null)switch(p){case"checked":break;case"value":break;case"defaultValue":s=_;default:l.hasOwnProperty(p)||ve(e,a,p,null,l,_)}}for(var m in l){var p=l[m];if(_=t[m],l.hasOwnProperty(m)&&(p!=null||_!=null))switch(m){case"type":p!==_&&(oe=!0),i=p;break;case"name":p!==_&&(oe=!0),n=p;break;case"checked":p!==_&&(oe=!0),g=p;break;case"defaultChecked":p!==_&&(oe=!0),y=p;break;case"value":p!==_&&(oe=!0),c=p;break;case"defaultValue":p!==_&&(oe=!0),o=p;break;case"children":case"dangerouslySetInnerHTML":if(p!=null)throw Error(f(137,a));break;default:p!==_&&ve(e,a,m,p,l,_)}}lu(e,c,o,s,g,y,i,n);return;case"select":p=c=o=m=null;for(i in t)if(s=t[i],t.hasOwnProperty(i)&&s!=null)switch(i){case"value":break;case"multiple":p=s;default:l.hasOwnProperty(i)||ve(e,a,i,null,l,s)}for(n in l)if(i=l[n],s=t[n],l.hasOwnProperty(n)&&(i!=null||s!=null))switch(n){case"value":i!==s&&(oe=!0),m=i;break;case"defaultValue":i!==s&&(oe=!0),o=i;break;case"multiple":i!==s&&(oe=!0),c=i;default:i!==s&&ve(e,a,n,i,l,s)}a=o,t=c,l=p,m!=null?Al(e,!!t,m,!1):!!l!=!!t&&(a!=null?Al(e,!!t,a,!0):Al(e,!!t,t?[]:"",!1));return;case"textarea":p=m=null;for(o in t)if(n=t[o],t.hasOwnProperty(o)&&n!=null&&!l.hasOwnProperty(o))switch(o){case"value":break;case"children":break;default:ve(e,a,o,null,l,n)}for(c in l)if(n=l[c],i=t[c],l.hasOwnProperty(c)&&(n!=null||i!=null))switch(c){case"value":n!==i&&(oe=!0),m=n;break;case"defaultValue":n!==i&&(oe=!0),p=n;break;case"children":break;case"dangerouslySetInnerHTML":if(n!=null)throw Error(f(91));break;default:n!==i&&ve(e,a,c,n,l,i)}sr(e,m,p);return;case"option":for(var E in t)if(m=t[E],t.hasOwnProperty(E)&&m!=null&&!l.hasOwnProperty(E))switch(E){case"selected":e.selected=!1;break;default:ve(e,a,E,null,l,m)}for(s in l)if(m=l[s],p=t[s],l.hasOwnProperty(s)&&m!==p&&(m!=null||p!=null))switch(s){case"selected":m!==p&&(oe=!0),e.selected=m&&typeof m!="function"&&typeof m!="symbol";break;default:ve(e,a,s,m,l,p)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var M in t)m=t[M],t.hasOwnProperty(M)&&m!=null&&!l.hasOwnProperty(M)&&ve(e,a,M,null,l,m);for(g in l)if(m=l[g],p=t[g],l.hasOwnProperty(g)&&m!==p&&(m!=null||p!=null))switch(g){case"children":case"dangerouslySetInnerHTML":if(m!=null)throw Error(f(137,a));break;default:ve(e,a,g,m,l,p)}return;default:if(iu(a)){for(var F in t)m=t[F],t.hasOwnProperty(F)&&m!==void 0&&!l.hasOwnProperty(F)&&ns(e,a,F,void 0,l,m);for(y in l)m=l[y],p=t[y],!l.hasOwnProperty(y)||m===p||m===void 0&&p===void 0||ns(e,a,y,m,l,p);return}}for(var h in t)m=t[h],t.hasOwnProperty(h)&&m!=null&&!l.hasOwnProperty(h)&&ve(e,a,h,null,l,m);for(_ in l)m=l[_],p=t[_],!l.hasOwnProperty(_)||m===p||m==null&&p==null||ve(e,a,_,m,l,p)}function ym(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function vg(){if(typeof performance.getEntriesByType=="function"){for(var e=0,a=0,t=performance.getEntriesByType("resource"),l=0;l<t.length;l++){var n=t[l],i=n.transferSize,c=n.initiatorType,o=n.duration;if(i&&o&&ym(c)){for(c=0,o=n.responseEnd,l+=1;l<t.length;l++){var s=t[l],g=s.startTime;if(g>o)break;var y=s.transferSize,_=s.initiatorType;y&&ym(_)&&(s=s.responseEnd,c+=y*(s<o?1:(o-g)/(s-g)))}if(--l,a+=8*(i+c)/(n.duration/1e3),e++,10<e)break}}if(0<e)return a/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var is=null,cs=null;function ai(e){return e.nodeType===9?e:e.ownerDocument}function xm(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Sm(e,a){if(e===0)switch(a){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&a==="foreignObject"?0:e}function zm(e,a,t,l){return t=ai(t).createElement(e),t[$e]=l,t[fa]=a,ea(t,e,a),Qe(t),t}function us(e,a){return e==="textarea"||e==="noscript"||typeof a.children=="string"||typeof a.children=="number"||typeof a.children=="bigint"||typeof a.dangerouslySetInnerHTML=="object"&&a.dangerouslySetInnerHTML!==null&&a.dangerouslySetInnerHTML.__html!=null}var os=null;function bg(){var e=window.event;return e&&e.type==="popstate"?e===os?!1:(os=e,!0):(os=null,!1)}var ss=typeof setTimeout=="function"?setTimeout:void 0,pg=typeof clearTimeout=="function"?clearTimeout:void 0,_m=typeof Promise=="function"?Promise:void 0,Nm=typeof requestAnimationFrame=="function"?requestAnimationFrame:ss,yg=typeof queueMicrotask=="function"?queueMicrotask:typeof _m<"u"?function(e){return _m.resolve(null).then(e).catch(xg)}:ss;function xg(e){setTimeout(function(){throw e})}function Zt(e){return e==="head"}function jm(e,a){var t=a,l=0;do{var n=t.nextSibling;if(e.removeChild(t),n&&n.nodeType===8)if(t=n.data,t==="/$"||t==="/&"){if(l===0){e.removeChild(n),mn(a);return}l--}else if(t==="$"||t==="$?"||t==="$~"||t==="$!"||t==="&")l++;else if(t==="html")bs(e.ownerDocument.documentElement);else if(t==="head"){t=e.ownerDocument.head,bs(t);for(var i=t.firstChild;i;){var c=i.nextSibling,o=i.nodeName;i[yn]||o==="SCRIPT"||o==="STYLE"||o==="LINK"&&i.rel.toLowerCase()==="stylesheet"||t.removeChild(i),i=c}}else t==="body"&&bs(e.ownerDocument.body);t=n}while(t);mn(a)}function Em(e,a){var t=e;e=0;do{var l=t.nextSibling;if(t.nodeType===1?a?(t._stashedDisplay=t.style.display,t.style.display="none"):(t.style.display=t._stashedDisplay||"",t.getAttribute("style")===""&&t.removeAttribute("style")):t.nodeType===3&&(a?(t._stashedText=t.nodeValue,t.nodeValue=""):t.nodeValue=t._stashedText||""),l&&l.nodeType===8)if(t=l.data,t==="/$"){if(e===0)break;e--}else t!=="$"&&t!=="$?"&&t!=="$~"&&t!=="$!"||e++;t=l}while(t)}function Tm(e,a,t){if(a=CSS.escape(a)!==a?"r-"+btoa(a).replace(/=/g,""):a,e.style.viewTransitionName=a,t!=null&&(e.style.viewTransitionClass=t),t=getComputedStyle(e),t.display==="inline"){if(a=e.getClientRects(),a.length===1)var l=1;else for(var n=l=0;n<a.length;n++){var i=a[n];0<i.width&&0<i.height&&l++}l===1&&(e=e.style,e.display=a.length===1?"inline-block":"block",e.marginTop="-"+t.paddingTop,e.marginBottom="-"+t.paddingBottom)}}function Am(e,a){e=e.style,a=a.style;var t=a!=null?a.hasOwnProperty("viewTransitionName")?a.viewTransitionName:a.hasOwnProperty("view-transition-name")?a["view-transition-name"]:null:null;e.viewTransitionName=t==null||typeof t=="boolean"?"":(""+t).trim(),t=a!=null?a.hasOwnProperty("viewTransitionClass")?a.viewTransitionClass:a.hasOwnProperty("view-transition-class")?a["view-transition-class"]:null:null,e.viewTransitionClass=t==null||typeof t=="boolean"?"":(""+t).trim(),e.display==="inline-block"&&(a==null?e.display=e.margin="":(t=a.display,e.display=t==null||typeof t=="boolean"?"":t,t=a.margin,t!=null?e.margin=t:(t=a.hasOwnProperty("marginTop")?a.marginTop:a["margin-top"],e.marginTop=t==null||typeof t=="boolean"?"":t,a=a.hasOwnProperty("marginBottom")?a.marginBottom:a["margin-bottom"],e.marginBottom=a==null||typeof a=="boolean"?"":a)))}function Sg(e,a,t){return t=t.ownerDocument.defaultView,{rect:e,abs:a.position==="absolute"||a.position==="fixed",clip:a.clipPath!=="none"||a.overflow!=="visible"||a.filter!=="none"||a.mask!=="none"||a.mask!=="none"||a.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=t.innerHeight&&e.left<=t.innerWidth}}function rs(e){var a=e.getBoundingClientRect(),t=getComputedStyle(e);return Sg(a,t,e)}function zg(e){return e.documentElement.clientHeight}function _g(e){this.addEventListener("load",e),this.addEventListener("error",e)}function Ng(e,a,t,l,n,i,c,o,s){var g=a.nodeType===9?a:a.ownerDocument;try{var y=g.startViewTransition({update:function(){var m=g.defaultView,p=m.navigation&&m.navigation.transition,E=g.fonts.status;l();var M=[];if(E==="loaded"&&(zg(g),g.fonts.status==="loading"&&M.push(g.fonts.ready)),E=M.length,e!==null)for(var F=e.suspenseyImages,h=0,r=0;r<F.length;r++){var b=F[r];if(!b.complete){var z=b.getBoundingClientRect();if(0<z.bottom&&0<z.right&&z.top<m.innerHeight&&z.left<m.innerWidth){if(h+=$m(b),h>Uc){M.length=E;break}b=new Promise(_g.bind(b)),M.push(b)}}}if(0<M.length)return m=Promise.race([Promise.all(M),new Promise(function(D){return setTimeout(D,500)})]).then(n,n),(p?Promise.allSettled([p.finished,m]):m).then(i,i);if(n(),p)return p.finished.then(i,i);i()},types:t});g.__reactViewTransition=y;var _=[];return y.ready.then(function(){for(var m=g.documentElement.getAnimations({subtree:!0}),p=0;p<m.length;p++){var E=m[p],M=E.effect,F=M.pseudoElement;if(F!=null&&F.startsWith("::view-transition")){_.push(E),E=M.getKeyframes();for(var h=F=void 0,r=!0,b=0;b<E.length;b++){var z=E[b],D=z.width;if(F===void 0)F=D;else if(F!==D){r=!1;break}if(D=z.height,h===void 0)h=D;else if(h!==D){r=!1;break}delete z.width,delete z.height,z.transform==="none"&&delete z.transform}r&&F!==void 0&&h!==void 0&&(M.setKeyframes(E),r=getComputedStyle(M.target,M.pseudoElement),r.width!==F||r.height!==h)&&(r=E[0],r.width=F,r.height=h,r=E[E.length-1],r.width=F,r.height=h,M.setKeyframes(E))}}c()},function(m){g.__reactViewTransition===y&&(g.__reactViewTransition=null);try{if(typeof m=="object"&&m!==null)switch(m.name){case"InvalidStateError":(m.message==="View transition was skipped because document visibility state is hidden."||m.message==="Skipping view transition because document visibility state has become hidden."||m.message==="Skipping view transition because viewport size changed."||m.message==="Transition was aborted because of invalid state")&&(m=null)}m!==null&&s(m)}finally{l(),n(),c()}}),y.finished.finally(function(){for(var m=0;m<_.length;m++)_[m].cancel();g.__reactViewTransition===y&&(g.__reactViewTransition=null),o()}),y}catch{return l(),n(),c(),null}}function xl(e,a){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+a+")"}xl.prototype.animate=function(e,a){return a=typeof a=="number"?{duration:a}:C({},a),a.pseudoElement=this._selector,this._scope.animate(e,a)},xl.prototype.getAnimations=function(){for(var e=this._scope,a=this._selector,t=e.getAnimations({subtree:!0}),l=[],n=0;n<t.length;n++){var i=t[n].effect;i!==null&&i.target===e&&i.pseudoElement===a&&l.push(t[n])}return l},xl.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Cm(e){return{name:e,group:new xl("group",e),imagePair:new xl("image-pair",e),old:new xl("old",e),new:new xl("new",e)}}function Aa(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Aa.prototype.addEventListener=function(e,a,t){var l=null,n=null;if(!(t!=null&&typeof t!="boolean"&&(l=t.signal||null,l!==null&&l.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var i=this._eventListeners;if(Om(i,e,a,t)===-1){var c=this,o=a;t!=null&&typeof t!="boolean"&&t.once===!0&&(o=function(s){c.removeEventListener(e,a,t),typeof a=="function"?a.call(this,s):a.handleEvent(s)}),l!==null&&(n=c.removeEventListener.bind(c,e,a,t),l.addEventListener("abort",n,{once:!0}),n=l.removeEventListener.bind(l,"abort",n)),l=un(t),i.push({type:e,listener:a,optionsOrUseCapture:t,attachedListener:o,cleanup:n}),x(this._fragmentFiber.child,!1,jg,e,o,l)}this._eventListeners=i}};function jg(e,a,t,l){return K(e).addEventListener(a,t,l),!1}Aa.prototype.removeEventListener=function(e,a,t){var l=this._eventListeners;if(l!==null&&(a=Om(l,e,a,t),a!==-1)){var n=l[a];t=n.attachedListener;var i=n.cleanup;n=un(n.optionsOrUseCapture),x(this._fragmentFiber.child,!1,Eg,e,t,n),l.splice(a,1),i!==null&&i()}};function Eg(e,a,t,l){return K(e).removeEventListener(a,t,l),!1}function un(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function Dm(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function Om(e,a,t,l){if(e.length===0)return-1;l=Dm(l);for(var n=0;n<e.length;n++){var i=e[n];if(i.type===a&&i.listener===t&&Dm(i.optionsOrUseCapture)===l)return n}return-1}Aa.prototype.dispatchEvent=function(e){var a=H(this._fragmentFiber);if(a===null)return!0;a=K(a);var t=this._eventListeners;if(t!==null&&0<t.length||!e.bubbles){var l=a.nodeType===9?a.createComment(""):document.createTextNode("");if(t)for(var n=0;n<t.length;n++){var i=t[n];l.addEventListener(i.type,i.attachedListener,un(i.optionsOrUseCapture))}if(a.appendChild(l),e=l.dispatchEvent(e),t)for(n=0;n<t.length;n++)i=t[n],l.removeEventListener(i.type,i.attachedListener,un(i.optionsOrUseCapture));return a.removeChild(l),e}return a.dispatchEvent(e)},Aa.prototype.focus=function(e){x(this._fragmentFiber.child,!0,Mm,e,void 0,void 0)};function Mm(e,a){return e.tag===6?!1:(e=K(e),Bg(e,a))}Aa.prototype.focusLast=function(e){var a=[];x(this._fragmentFiber.child,!0,fs,a,void 0,void 0);for(var t=a.length-1;0<=t&&!Mm(a[t],e);t--);};function fs(e,a){return a.push(e),!1}Aa.prototype.blur=function(){var e=H(this._fragmentFiber);e!==null&&(e=K(e),e=ai(e).activeElement,e!==null&&x(this._fragmentFiber.child,!1,Tg,e,void 0,void 0))};function Tg(e,a){return e.tag===6?!1:(e=K(e),e===a||e.contains(a)?(a.blur(),!0):!1)}Aa.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),x(this._fragmentFiber.child,!1,Ag,e,void 0,void 0)};function Ag(e,a){return e.tag===6||(e=K(e),a.observe(e)),!1}Aa.prototype.unobserveUsing=function(e){var a=this._observers;if(a!==null&&a.has(e)){a.delete(e),x(this._fragmentFiber.child,!1,Cg,e,void 0,void 0);for(var t=a=0;t<Qa.length;t++){var l=Qa[t];l.fragmentInstance===this&&l.observer===e?e.unobserve(l.instance):Qa[a++]=l}Qa.length=a}};function Cg(e,a){return e.tag===6||(e=K(e),a.unobserve(e)),!1}var Qa=[],ds=!1;function Dg(e,a,t){Qa.push({fragmentInstance:e,observer:a,instance:t}),ds||(ds=!0,qg(function(){ds=!1;var l=Qa;Qa=[];for(var n=0;n<l.length;n++){var i=l[n];i.observer.unobserve(i.instance)}}))}Aa.prototype.getClientRects=function(){var e=[];return x(this._fragmentFiber.child,!1,Og,e,void 0,void 0),e};function Og(e,a){if(e.tag===6){e=e.stateNode;var t=e.ownerDocument.createRange();t.selectNodeContents(e),a.push.apply(a,t.getClientRects())}else e=K(e),a.push.apply(a,e.getClientRects());return!1}Aa.prototype.getRootNode=function(e){var a=H(this._fragmentFiber);return a===null?this:K(a).getRootNode(e)},Aa.prototype.compareDocumentPosition=function(e){var a=H(this._fragmentFiber);if(a===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var t=[];x(this._fragmentFiber.child,!1,fs,t,void 0,void 0);var l=K(a);if(t.length===0){if(t=l,be(this._fragmentFiber)){e:{for(a=this._fragmentFiber.return;a!==null;){if(a.tag===4){a=a.stateNode.containerInfo;break e}if(a.tag===3||a.tag===5||a.tag===27)break;a=a.return}a=null}a!=null&&(t=a)}a=this._fragmentFiber;var n=l=t.compareDocumentPosition(e);return t===e?n=Node.DOCUMENT_POSITION_CONTAINS:l&Node.DOCUMENT_POSITION_CONTAINED_BY&&(t=ce(a)[1],t===null?n=Node.DOCUMENT_POSITION_PRECEDING:(e=K(t).compareDocumentPosition(e),n=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),n|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}a=K(t[0]),n=K(t[t.length-1]);var i=be(this._fragmentFiber)?a.parentElement:l;if(i==null)return Node.DOCUMENT_POSITION_DISCONNECTED;l=i.compareDocumentPosition(a)&Node.DOCUMENT_POSITION_CONTAINED_BY,i=i.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY;var c=a.compareDocumentPosition(e),o=n.compareDocumentPosition(e),s=c&Node.DOCUMENT_POSITION_CONTAINED_BY||o&Node.DOCUMENT_POSITION_CONTAINED_BY;return o=l&&i&&c&Node.DOCUMENT_POSITION_FOLLOWING&&o&Node.DOCUMENT_POSITION_PRECEDING,a=l&&a===e||i&&n===e||s||o?Node.DOCUMENT_POSITION_CONTAINED_BY:!l&&a===e||!i&&n===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:c,a&Node.DOCUMENT_POSITION_DISCONNECTED||a&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Mg(a,this._fragmentFiber,t[0],t[t.length-1],e)?a:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Mg(e,a,t,l,n){var i=Pt(n);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(t=!!i)e:{for(;i!==null;){if(i.tag===7&&(i===a||i.alternate===a)){t=!0;break e}i=i.return}t=!1}return t}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(i===null)return i=n.ownerDocument,n===i||n===i.documentElement||n===i.body;e:{for(i=a,a=H(a);i!==null;){if(!(i.tag!==5&&i.tag!==3&&i.tag!==27||i!==a&&i.alternate!==a)){i=!0;break e}i=i.return}i=!1}return i}return e&Node.DOCUMENT_POSITION_PRECEDING?((a=!!i)&&!(a=i===t)&&(a=Xe(t,i,sa),a===null?a=!1:(x(a,!0,na,i,t),i=Me,Me=null,a=i!==null)),a):e&Node.DOCUMENT_POSITION_FOLLOWING?((a=!!i)&&!(a=i===l)&&(a=Xe(l,i,sa),a===null?a=!1:(x(a,!0,ta,i,l),i=Me,Ce=Me=null,a=i!==null)),a):!1}function Rm(e,a){var t=e.ownerDocument.createRange();t.selectNodeContents(e),e=t.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,a?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Aa.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(f(566));var a=[];x(this._fragmentFiber.child,!1,fs,a,void 0,void 0);var t=e!==!1;if(a.length===0){var l=ce(this._fragmentFiber);if(l=t?l[1]||l[0]||H(this._fragmentFiber):l[0]||l[1],l===null)return;if(l.tag===6){e=K(l),Rm(e,t);return}if(l=K(l),l.nodeType!==9){if(l.nodeType===11){t="host"in l?l.host:null,t!==null&&t.scrollIntoView(e);return}l.scrollIntoView(e)}}for(l=t?a.length-1:0;l!==(t?-1:a.length);){var n=a[l];n.tag===6?(n=K(n),Rm(n,t)):K(n).scrollIntoView(e),l+=t?-1:1}};function Rg(e,a){return e=K(e),Um(e,a),!1}function Um(e,a){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(a)}function Hm(e,a){var t=a._eventListeners;if(t!==null)for(var l=0;l<t.length;l++){var n=t[l];e.addEventListener(n.type,n.attachedListener,un(n.optionsOrUseCapture))}e.nodeType!==3&&(t=a._observers,t!==null&&t.forEach(function(i){for(var c=0,o=0;o<Qa.length;o++){var s=Qa[o];(s.fragmentInstance!==a||s.observer!==i||s.instance!==e)&&(Qa[c++]=s)}Qa.length=c,i.observe(e)}),Um(e,a))}function Ug(e,a){var t=a._eventListeners;if(t!==null)for(var l=0;l<t.length;l++){var n=t[l];e.removeEventListener(n.type,n.attachedListener,un(n.optionsOrUseCapture))}e.nodeType!==3&&(t=a._observers,t!==null&&t.forEach(function(i){typeof i.rootMargin=="string"?Dg(a,i,e):i.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(a))}function ms(e){var a=e.firstChild;for(a&&a.nodeType===10&&(a=a.nextSibling);a;){var t=a;switch(a=a.nextSibling,t.nodeName){case"HTML":case"HEAD":case"BODY":ms(t),zi(t);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(t.rel.toLowerCase()==="stylesheet")continue}e.removeChild(t)}}function Hg(e,a,t,l){for(;e.nodeType===1;){var n=t;if(e.nodeName.toLowerCase()!==a.toLowerCase()){if(!l&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(l){if(!e[yn])switch(a){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(i=e.getAttribute("rel"),i==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(i!==n.rel||e.getAttribute("href")!==(n.href==null||n.href===""?null:n.href)||e.getAttribute("crossorigin")!==(n.crossOrigin==null?null:n.crossOrigin)||e.getAttribute("title")!==(n.title==null?null:n.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(i=e.getAttribute("src"),(i!==(n.src==null?null:n.src)||e.getAttribute("type")!==(n.type==null?null:n.type)||e.getAttribute("crossorigin")!==(n.crossOrigin==null?null:n.crossOrigin))&&i&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(a==="input"&&e.type==="hidden"){var i=n.name==null?null:""+n.name;if(n.type==="hidden"&&e.getAttribute("name")===i)return e}else return e;if(e=wa(e.nextSibling),e===null)break}return null}function wg(e,a,t){if(a==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=wa(e.nextSibling),e===null))return null;return e}function wm(e,a){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=wa(e.nextSibling),e===null))return null;return e}function hs(e){return e.data==="$?"||e.data==="$~"}function gs(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function Gg(e,a){var t=e.ownerDocument;if(e.data==="$~")e._reactRetry=a;else if(e.data!=="$?"||t.readyState!=="loading")a();else{var l=function(){a(),t.removeEventListener("DOMContentLoaded",l)};t.addEventListener("DOMContentLoaded",l),e._reactRetry=l}}function wa(e){for(;e!=null;e=e.nextSibling){var a=e.nodeType;if(a===1||a===3)break;if(a===8){if(a=e.data,a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"||a==="F!"||a==="F")break;if(a==="/$"||a==="/&")return null}}return e}var vs=null;function Gm(e){e=e.nextSibling;for(var a=0;e;){if(e.nodeType===8){var t=e.data;if(t==="/$"||t==="/&"){if(a===0)return wa(e.nextSibling);a--}else t!=="$"&&t!=="$!"&&t!=="$?"&&t!=="$~"&&t!=="&"||a++}e=e.nextSibling}return null}function Bm(e){e=e.previousSibling;for(var a=0;e;){if(e.nodeType===8){var t=e.data;if(t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"){if(a===0)return e;a--}else t!=="/$"&&t!=="/&"||a++}e=e.previousSibling}return null}function Bg(e,a){function t(){l=!0}if(e.ownerDocument.activeElement===e)return!0;var l=!1;try{e.ownerDocument.addEventListener("focus",t,!0),(e.focus||HTMLElement.prototype.focus).call(e,a)}finally{e.ownerDocument.removeEventListener("focus",t,!0)}return l}function qg(e){Nm(function(){Nm(function(a){return e(a)})})}function qm(e,a,t){switch(a=ai(t),e){case"html":if(e=a.documentElement,!e)throw Error(f(452));return e;case"head":if(e=a.head,!e)throw Error(f(453));return e;case"body":if(e=a.body,!e)throw Error(f(454));return e;default:throw Error(f(451))}}function Ym(e,a,t){for(var l in t){var n=t[l];t.hasOwnProperty(l)&&n!=null&&ve(e,a,l,null,hg,n)}t.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===ka&&(e.onclick=null),zi(e)}function bs(e){for(var a=e.attributes;a.length;)e.removeAttributeNode(a[0]);zi(e)}var Ga=new Map,Lm=new Set;function ti(e){if(typeof e.getRootNode=="function"){var a=e.getRootNode();if(a.nodeType===9||a.nodeType===11)return a}return e.nodeType===9?e:e.ownerDocument}var St=Z.d;Z.d={f:Yg,r:Lg,D:Xg,C:Vg,L:Qg,m:Zg,X:Kg,S:Jg,M:kg};function Yg(){var e=St.f(),a=jc();return e||a}function Lg(e){var a=jl(e);a!==null&&a.tag===5&&a.type==="form"?Vf(a):St.r(e)}var on=typeof document>"u"?null:document;function Xm(e,a,t){var l=on;if(l&&typeof a=="string"&&a){var n=Ca(a);n='link[rel="'+e+'"][href="'+n+'"]',typeof t=="string"&&(n+='[crossorigin="'+t+'"]'),Lm.has(n)||(Lm.add(n),e={rel:e,crossOrigin:t,href:a},l.querySelector(n)===null&&(a=l.createElement("link"),ea(a,"link",e),Qe(a),l.head.appendChild(a)))}}function Xg(e){St.D(e),Xm("dns-prefetch",e,null)}function Vg(e,a){St.C(e,a),Xm("preconnect",e,a)}function Qg(e,a,t){St.L(e,a,t);var l=on;if(l&&e&&a){var n='link[rel="preload"][as="'+Ca(a)+'"]';a==="image"&&t&&t.imageSrcSet?(n+='[imagesrcset="'+Ca(t.imageSrcSet)+'"]',typeof t.imageSizes=="string"&&(n+='[imagesizes="'+Ca(t.imageSizes)+'"]')):n+='[href="'+Ca(e)+'"]';var i=n;switch(a){case"style":i=sn(e);break;case"script":i=rn(e)}if(!(Ga.has(i)||(e=C({rel:"preload",href:a==="image"&&t&&t.imageSrcSet?void 0:e,as:a},t),Ga.set(i,e),l.querySelector(n)!==null||a==="style"&&l.querySelector(li(i))||a==="script"&&l.querySelector(ni(i))))){var c=l.createElement("link");ea(c,"link",e),a==="style"&&(c[Si]=!0,c.onload=c.onerror=function(){er(c)}),Qe(c),l.head.appendChild(c)}}}function Zg(e,a){St.m(e,a);var t=on;if(t&&e){var l=a&&typeof a.as=="string"?a.as:"script",n='link[rel="modulepreload"][as="'+Ca(l)+'"][href="'+Ca(e)+'"]',i=n;switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":i=rn(e)}if(!Ga.has(i)&&(e=C({rel:"modulepreload",href:e},a),Ga.set(i,e),t.querySelector(n)===null)){switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(t.querySelector(ni(i)))return}l=t.createElement("link"),ea(l,"link",e),Qe(l),t.head.appendChild(l)}}}function Jg(e,a,t){St.S(e,a,t);var l=on;if(l&&e){var n=El(l).hoistableStyles,i=sn(e);a=a||"default";var c=n.get(i);if(!c){var o={loading:0,preload:null};if(c=l.querySelector(li(i)))o.loading=5;else{e=C({rel:"stylesheet",href:e,"data-precedence":a},t),(t=Ga.get(i))&&ps(e,t);var s=c=l.createElement("link");Qe(s),ea(s,"link",e),s._p=new Promise(function(g,y){s.onload=g,s.onerror=y}),s.addEventListener("load",function(){o.loading|=1}),s.addEventListener("error",function(){o.loading|=2}),o.loading|=4,Mc(c,a,l)}c={type:"stylesheet",instance:c,count:1,state:o},n.set(i,c)}}}function Kg(e,a){St.X(e,a);var t=on;if(t&&e){var l=El(t).hoistableScripts,n=rn(e),i=l.get(n);i||(i=t.querySelector(ni(n)),i||(e=C({src:e,async:!0},a),(a=Ga.get(n))&&ys(e,a),i=t.createElement("script"),Qe(i),ea(i,"link",e),t.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},l.set(n,i))}}function kg(e,a){St.M(e,a);var t=on;if(t&&e){var l=El(t).hoistableScripts,n=rn(e),i=l.get(n);i||(i=t.querySelector(ni(n)),i||(e=C({src:e,async:!0,type:"module"},a),(a=Ga.get(n))&&ys(e,a),i=t.createElement("script"),Qe(i),ea(i,"link",e),t.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},l.set(n,i))}}function Vm(e,a,t,l){var n=(n=zt.current)?ti(n):null;if(!n)throw Error(f(446));switch(e){case"meta":case"title":return null;case"style":return typeof t.precedence=="string"&&typeof t.href=="string"?(t=sn(t.href),a=El(n).hoistableStyles,l=a.get(t),l||(l={type:"style",instance:null,count:0,state:null},a.set(t,l)),l):{type:"void",instance:null,count:0,state:null};case"link":if(t.rel==="stylesheet"&&typeof t.href=="string"&&typeof t.precedence=="string"){e=sn(t.href);var i=El(n).hoistableStyles,c=i.get(e);if(c||(n=n.ownerDocument||n,c={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},i.set(e,c),(i=n.querySelector(li(e)))?i._p||(c.instance=i,c.state.loading=5):(i=Ga.get(e),i||(i={rel:"preload",as:"style",href:t.href,crossOrigin:t.crossOrigin,integrity:t.integrity,media:t.media,hrefLang:t.hrefLang,referrerPolicy:t.referrerPolicy},Ga.set(e,i)),$g(n,e,i,c.state))),a&&l===null)throw Error(f(528,""));return c}if(a&&l!==null)throw Error(f(529,""));return null;case"script":return a=t.async,t=t.src,typeof t=="string"&&a&&typeof a!="function"&&typeof a!="symbol"?(t=rn(t),a=El(n).hoistableScripts,l=a.get(t),l||(l={type:"script",instance:null,count:0,state:null},a.set(t,l)),l):{type:"void",instance:null,count:0,state:null};default:throw Error(f(444,e))}}function sn(e){return'href="'+Ca(e)+'"'}function li(e){return'link[rel="stylesheet"]['+e+"]"}function Qm(e){return C({},e,{"data-precedence":e.precedence,precedence:null})}function $g(e,a,t,l){if(a=e.querySelector('link[rel="preload"][as="style"]['+a+"]")){if(a[Si]!==!0){l.loading=1;return}}else a=e.createElement("link"),a[Si]=!0,a.onload=a.onerror=er.bind(null,a),ea(a,"link",t),Qe(a),e.head.appendChild(a);l.preload=a,a.addEventListener("load",function(){return l.loading|=1}),a.addEventListener("error",function(){return l.loading|=2})}function rn(e){return'[src="'+Ca(e)+'"]'}function ni(e){return"script[async]"+e}function Zm(e,a,t){if(a.count++,a.instance===null)switch(a.type){case"style":var l=e.querySelector('style[data-href~="'+Ca(t.href)+'"]');if(l)return a.instance=l,Qe(l),l;var n=C({},t,{"data-href":t.href,"data-precedence":t.precedence,href:null,precedence:null});return l=(e.ownerDocument||e).createElement("style"),Qe(l),ea(l,"style",n),Mc(l,t.precedence,e),a.instance=l;case"stylesheet":n=sn(t.href);var i=e.querySelector(li(n));if(i)return a.state.loading|=4,a.instance=i,Qe(i),i;l=Qm(t),(n=Ga.get(n))&&ps(l,n),i=(e.ownerDocument||e).createElement("link"),Qe(i);var c=i;return c._p=new Promise(function(o,s){c.onload=o,c.onerror=s}),ea(i,"link",l),a.state.loading|=4,Mc(i,t.precedence,e),a.instance=i;case"script":return i=rn(t.src),(n=e.querySelector(ni(i)))?(a.instance=n,Qe(n),n):(l=t,(n=Ga.get(i))&&(l=C({},t),ys(l,n)),e=e.ownerDocument||e,n=e.createElement("script"),Qe(n),ea(n,"link",l),e.head.appendChild(n),a.instance=n);case"void":return null;default:throw Error(f(443,a.type))}else a.type==="stylesheet"&&(a.state.loading&4)===0&&(l=a.instance,a.state.loading|=4,Mc(l,t.precedence,e));return a.instance}function Mc(e,a,t){for(var l=t.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),n=l.length?l[l.length-1]:null,i=n,c=0;c<l.length;c++){var o=l[c];if(o.dataset.precedence===a)i=o;else if(i!==n)break}i?i.parentNode.insertBefore(e,i.nextSibling):(a=t.nodeType===9?t.head:t,a.insertBefore(e,a.firstChild))}function ps(e,a){e.crossOrigin==null&&(e.crossOrigin=a.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=a.referrerPolicy),e.title==null&&(e.title=a.title)}function ys(e,a){e.crossOrigin==null&&(e.crossOrigin=a.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=a.referrerPolicy),e.integrity==null&&(e.integrity=a.integrity)}var Rc=null;function Jm(e,a,t){if(Rc===null){var l=new Map,n=Rc=new Map;n.set(t,l)}else n=Rc,l=n.get(t),l||(l=new Map,n.set(t,l));if(l.has(e))return l;for(l.set(e,null),t=t.getElementsByTagName(e),n=0;n<t.length;n++){var i=t[n];if(!(i[yn]||i[$e]||e==="link"&&i.getAttribute("rel")==="stylesheet")&&i.namespaceURI!=="http://www.w3.org/2000/svg"){var c=i.getAttribute(a)||"";c=e+c;var o=l.get(c);o?o.push(i):l.set(c,[i])}}return l}function xs(e,a,t){e=e.ownerDocument||e,e.head.insertBefore(t,a==="title"?e.querySelector("head > title"):null)}function Fg(e,a,t){if(t===1||a.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof a.precedence!="string"||typeof a.href!="string"||a.href==="")break;return!0;case"link":if(typeof a.rel!="string"||typeof a.href!="string"||a.href===""||a.onLoad||a.onError)break;switch(a.rel){case"stylesheet":return e=a.disabled,typeof a.precedence=="string"&&e==null;default:return!0}case"script":if(a.async&&typeof a.async!="function"&&typeof a.async!="symbol"&&!a.onLoad&&!a.onError&&a.src&&typeof a.src=="string")return!0}return!1}function Km(e,a){return e==="img"&&a.src!=null&&a.src!==""&&a.onLoad==null&&a.loading!=="lazy"}function km(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function $m(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function Fm(e,a){typeof a.decode=="function"&&(e.imgCount++,a.complete||(e.imgBytes+=$m(a),e.suspenseyImages.push(a)),e=Pg.bind(e),a.decode().then(e,e))}function Wg(e,a,t,l){if(t.type==="stylesheet"&&(typeof l.media!="string"||matchMedia(l.media).matches!==!1)&&(t.state.loading&4)===0){if(t.instance===null){var n=sn(l.href),i=a.querySelector(li(n));if(i){a=i._p,a!==null&&typeof a=="object"&&typeof a.then=="function"&&(e.count++,e=ii.bind(e),a.then(e,e)),t.state.loading|=4,t.instance=i,Qe(i);return}i=a.ownerDocument||a,l=Qm(l),(n=Ga.get(n))&&ps(l,n),i=i.createElement("link"),Qe(i);var c=i;c._p=new Promise(function(o,s){c.onload=o,c.onerror=s}),ea(i,"link",l),t.instance=i}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(t,a),(a=t.state.preload)&&(t.state.loading&3)===0&&(e.count++,t=ii.bind(e),a.addEventListener("load",t),a.addEventListener("error",t))}}var Uc=0;function Ig(e,a){return e.stylesheets&&e.count===0&&wc(e,e.stylesheets),0<e.count||0<e.imgCount?function(t){var l=setTimeout(function(){if(e.stylesheets&&wc(e,e.stylesheets),e.unsuspend){var i=e.unsuspend;e.unsuspend=null,i()}},6e4+a);0<e.imgBytes&&Uc===0&&(Uc=62500*vg());var n=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&wc(e,e.stylesheets),e.unsuspend)){var i=e.unsuspend;e.unsuspend=null,i()}},(e.imgBytes>Uc?50:800)+a);return e.unsuspend=t,function(){e.unsuspend=null,clearTimeout(l),clearTimeout(n)}}:null}function Wm(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)wc(e,e.stylesheets);else if(e.unsuspend){var a=e.unsuspend;e.unsuspend=null,a()}}}function ii(){this.count--,Wm(this)}function Pg(){this.imgCount--,Wm(this)}var Hc=null;function wc(e,a){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Hc=new Map,a.forEach(ev,e),Hc=null,ii.call(e))}function ev(e,a){if(!(a.state.loading&4)){var t=Hc.get(e);if(t)var l=t.get(null);else{t=new Map,Hc.set(e,t);for(var n=e.querySelectorAll("link[data-precedence],style[data-precedence]"),i=0;i<n.length;i++){var c=n[i];(c.nodeName==="LINK"||c.getAttribute("media")!=="not all")&&(t.set(c.dataset.precedence,c),l=c)}l&&t.set(null,l)}n=a.instance,c=n.getAttribute("data-precedence"),i=t.get(c)||l,i===l&&t.set(null,n),t.set(c,n),this.count++,l=ii.bind(this),n.addEventListener("load",l),n.addEventListener("error",l),i?i.parentNode.insertBefore(n,i.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(n,e.firstChild)),a.state.loading|=4}}var fn={$$typeof:xe,Provider:null,Consumer:null,_currentValue:ct,_currentValue2:ct,_threadCount:0};function av(e,a,t,l,n,i,c,o,s){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Pc(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Pc(0),this.hiddenUpdates=Pc(null),this.identifierPrefix=l,this.onUncaughtError=n,this.onCaughtError=i,this.onRecoverableError=c,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=s,this.transitionTypes=null,this.incompleteTransitions=new Map}function Im(e,a,t,l,n,i,c,o,s,g,y,_){return e=new av(e,a,t,c,s,g,y,_,o),a=1,i===!0&&(a|=24),i=da(3,null,null,a),e.current=i,i.stateNode=e,a=Uu(),a.refCount++,e.pooledCache=a,a.refCount++,i.memoizedState={element:l,isDehydrated:t,cache:a},Bu(i),e}function Pm(e){return e?(e=wl,e):wl}function e0(e,a,t,l,n,i){n=Pm(n),l.context===null?l.context=n:l.pendingContext=n,l=Rt(a),l.payload={element:t},i=i===void 0?null:i,i!==null&&(l.callback=i),t=Ut(e,l,a),t!==null&&(va(t,e,a),wn(t,e,a))}function a0(e,a){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var t=e.retryLane;e.retryLane=t!==0&&t<a?t:a}}function Ss(e,a){a0(e,a),(e=e.alternate)&&a0(e,a)}function t0(e){if(e.tag===13||e.tag===31){var a=ll(e,67108864);a!==null&&va(a,e,67108864),Ss(e,67108864)}}function l0(e){if(e.tag===13||e.tag===31){var a=Ta();a=eu(a);var t=ll(e,a);t!==null&&va(t,e,a),Ss(e,a)}}var dn=!0;function tv(e,a,t,l){var n=R.T;R.T=null;var i=Z.p;try{Z.p=2,zs(e,a,t,l)}finally{Z.p=i,R.T=n}}function lv(e,a,t,l){var n=R.T;R.T=null;var i=Z.p;try{Z.p=8,zs(e,a,t,l)}finally{Z.p=i,R.T=n}}function zs(e,a,t,l){if(dn){var n=_s(l);if(n===null)ls(e,a,l,Gc,t),i0(e,l);else if(iv(n,e,a,t,l))l.stopPropagation();else if(i0(e,l),a&4&&-1<nv.indexOf(e)){for(;n!==null;){var i=jl(n);if(i!==null)switch(i.tag){case 3:if(i=i.stateNode,i.current.memoizedState.isDehydrated){var c=It(i.pendingLanes);if(c!==0){var o=i;for(o.pendingLanes|=2,o.entangledLanes|=2;c;){var s=1<<31-xa(c);o.entanglements[1]|=s,c&=~s}nt(i),(re&6)===0&&(zc=pa()+500,In(0))}}break;case 31:case 13:o=ll(i,2),o!==null&&va(o,i,2),jc(),Ss(i,2)}if(i=_s(l),i===null&&ls(e,a,l,Gc,t),i===n)break;n=i}n!==null&&l.stopPropagation()}else ls(e,a,l,null,t)}}function _s(e){return e=uu(e),Ns(e)}var Gc=null;function Ns(e){if(Gc=null,e=Pt(e),e!==null){var a=j(e);if(a===null)e=null;else{var t=a.tag;if(t===13){if(e=k(a),e!==null)return e;e=null}else if(t===31){if(e=Y(a),e!==null)return e;e=null}else if(t===3){if(a.stateNode.current.memoizedState.isDehydrated)return a.tag===3?a.stateNode.containerInfo:null;e=null}else a!==e&&(e=null)}}return Gc=e,null}function n0(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(vh()){case Xs:return 2;case Vs:return 8;case vi:case bh:return 32;case Qs:return 268435456;default:return 32}default:return 32}}var js=!1,Jt=null,Kt=null,kt=null,ci=new Map,ui=new Map,$t=[],nv="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function i0(e,a){switch(e){case"focusin":case"focusout":Jt=null;break;case"dragenter":case"dragleave":Kt=null;break;case"mouseover":case"mouseout":kt=null;break;case"pointerover":case"pointerout":ci.delete(a.pointerId);break;case"gotpointercapture":case"lostpointercapture":ui.delete(a.pointerId)}}function oi(e,a,t,l,n,i){return e===null||e.nativeEvent!==i?(e={blockedOn:a,domEventName:t,eventSystemFlags:l,nativeEvent:i,targetContainers:[n]},a!==null&&(a=jl(a),a!==null&&t0(a)),e):(e.eventSystemFlags|=l,a=e.targetContainers,n!==null&&a.indexOf(n)===-1&&a.push(n),e)}function iv(e,a,t,l,n){switch(a){case"focusin":return Jt=oi(Jt,e,a,t,l,n),!0;case"dragenter":return Kt=oi(Kt,e,a,t,l,n),!0;case"mouseover":return kt=oi(kt,e,a,t,l,n),!0;case"pointerover":var i=n.pointerId;return ci.set(i,oi(ci.get(i)||null,e,a,t,l,n)),!0;case"gotpointercapture":return i=n.pointerId,ui.set(i,oi(ui.get(i)||null,e,a,t,l,n)),!0}return!1}function c0(e){var a=Pt(e.target);if(a!==null){var t=j(a);if(t!==null){if(a=t.tag,a===13){if(a=k(t),a!==null){e.blockedOn=a,Ws(e.priority,function(){l0(t)});return}}else if(a===31){if(a=Y(t),a!==null){e.blockedOn=a,Ws(e.priority,function(){l0(t)});return}}else if(a===3&&t.stateNode.current.memoizedState.isDehydrated){e.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Bc(e){if(e.blockedOn!==null)return!1;for(var a=e.targetContainers;0<a.length;){var t=_s(e.nativeEvent);if(t===null){t=e.nativeEvent;var l=new t.constructor(t.type,t);cu=l,t.target.dispatchEvent(l),cu=null}else return a=jl(t),a!==null&&t0(a),e.blockedOn=t,!1;a.shift()}return!0}function u0(e,a,t){Bc(e)&&t.delete(a)}function cv(){js=!1,Jt!==null&&Bc(Jt)&&(Jt=null),Kt!==null&&Bc(Kt)&&(Kt=null),kt!==null&&Bc(kt)&&(kt=null),ci.forEach(u0),ui.forEach(u0)}function qc(e,a){e.blockedOn===a&&(e.blockedOn=null,js||(js=!0,v.unstable_scheduleCallback(v.unstable_NormalPriority,cv)))}var Yc=null;function o0(e){Yc!==e&&(Yc=e,v.unstable_scheduleCallback(v.unstable_NormalPriority,function(){Yc===e&&(Yc=null);for(var a=0;a<e.length;a+=3){var t=e[a],l=e[a+1],n=e[a+2];if(typeof l!="function"){if(Ns(l||t)===null)continue;break}var i=jl(t);i!==null&&(e.splice(a,3),a-=3,io(i,{pending:!0,data:n,method:t.method,action:l},l,n))}}))}function mn(e){function a(s){return qc(s,e)}Jt!==null&&qc(Jt,e),Kt!==null&&qc(Kt,e),kt!==null&&qc(kt,e),ci.forEach(a),ui.forEach(a);for(var t=0;t<$t.length;t++){var l=$t[t];l.blockedOn===e&&(l.blockedOn=null)}for(;0<$t.length&&(t=$t[0],t.blockedOn===null);)c0(t),t.blockedOn===null&&$t.shift();if(t=(e.ownerDocument||e).$$reactFormReplay,t!=null)for(l=0;l<t.length;l+=3){var n=t[l],i=t[l+1],c=n[fa]||null;if(typeof i=="function")c||o0(t);else if(c){var o=null;if(i&&i.hasAttribute("formAction")){if(n=i,c=i[fa]||null)o=c.formAction;else if(Ns(n)!==null)continue}else o=c.action;typeof o=="function"?t[l+1]=o:(t.splice(l,3),l-=3),o0(t)}}}function s0(){function e(i){i.canIntercept&&i.info==="react-transition"&&i.intercept({handler:function(){return new Promise(function(c){return n=c})},focusReset:"manual",scroll:"manual"})}function a(){n!==null&&(n(),n=null),l||setTimeout(t,20)}function t(){if(!l&&!navigation.transition){var i=navigation.currentEntry;i&&i.url!=null&&navigation.navigate(i.url,{state:i.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var l=!1,n=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",a),navigation.addEventListener("navigateerror",a),setTimeout(t,100),function(){l=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",a),navigation.removeEventListener("navigateerror",a),n!==null&&(n(),n=null)}}}function Es(e){this._internalRoot=e}Lc.prototype.render=Es.prototype.render=function(e){var a=this._internalRoot;if(a===null)throw Error(f(409));var t=a.current,l=Ta();e0(t,l,e,a,null,null)},Lc.prototype.unmount=Es.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var a=e.containerInfo;e0(e.current,2,null,e,null,null),jc(),a[Nl]=null}};function Lc(e){this._internalRoot=e}Lc.prototype.unstable_scheduleHydration=function(e){if(e){var a=Fs();e={blockedOn:null,target:e,priority:a};for(var t=0;t<$t.length&&a!==0&&a<$t[t].priority;t++);$t.splice(t,0,e),t===0&&c0(e)}};var r0=S.version;if(r0!=="19.3.1")throw Error(f(527,r0,"19.3.1"));Z.findDOMNode=function(e){var a=e._reactInternals;if(a===void 0)throw typeof e.render=="function"?Error(f(188)):(e=Object.keys(e).join(","),Error(f(268,e)));return e=_e(a),e=e!==null?U(e):null,e=e===null?null:e.stateNode,e};var uv={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:R,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Xc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Xc.isDisabled&&Xc.supportsFiber)try{vn=Xc.inject(uv),ya=Xc}catch{}}return ri.createRoot=function(e,a){if(!O(e))throw Error(f(299));var t=!1,l="",n=Pf,i=ed,c=ad;return a!=null&&(a.unstable_strictMode===!0&&(t=!0),a.identifierPrefix!==void 0&&(l=a.identifierPrefix),a.onUncaughtError!==void 0&&(n=a.onUncaughtError),a.onCaughtError!==void 0&&(i=a.onCaughtError),a.onRecoverableError!==void 0&&(c=a.onRecoverableError)),a=Im(e,1,!1,null,null,t,l,null,n,i,c,s0),e[Nl]=a.current,ts(e),new Es(a)},ri.hydrateRoot=function(e,a,t){if(!O(e))throw Error(f(299));var l=!1,n="",i=Pf,c=ed,o=ad,s=null;return t!=null&&(t.unstable_strictMode===!0&&(l=!0),t.identifierPrefix!==void 0&&(n=t.identifierPrefix),t.onUncaughtError!==void 0&&(i=t.onUncaughtError),t.onCaughtError!==void 0&&(c=t.onCaughtError),t.onRecoverableError!==void 0&&(o=t.onRecoverableError),t.formState!==void 0&&(s=t.formState)),a=Im(e,1,!0,a,t??null,l,n,s,i,c,o,s0),a.context=Pm(null),t=a.current,l=Ta(),l=eu(l),n=Rt(l),n.callback=null,Ut(t,n,l),t=l,a.current.lanes=t,pn(a,t),nt(a),e[Nl]=a.current,ts(e),new Lc(a)},ri.version="19.3.1",ri}var x0;function yv(){if(x0)return Cs.exports;x0=1;function v(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(v)}catch(S){console.error(S)}}return v(),Cs.exports=pv(),Cs.exports}var xv=yv();/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sv=v=>v==null?void 0:v.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase();/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */function zv(v,S,T=[]){if(S==null)throw new Error("[lucide]: iconNode is required when icon name is used");return{name:Sv(v),size:24,node:S,...T.length>0?{aliases:T}:{}}}/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _v=v=>{let S="",T=!1;for(const f of v){if(f==="-"||f==="_"||f<=" "){T=S.length>0;continue}S.length===0?S+=f.toLowerCase():S+=T?f.toUpperCase():f,T=!1}return S};/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nv=v=>{const S=_v(v);return S.charAt(0).toUpperCase()+S.slice(1)};/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hs=(...v)=>v.filter((S,T,f)=>!!S&&S.trim()!==""&&f.indexOf(S)===T).join(" ").trim();/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sl={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */function Rs(v){return v!=null}function jv(v,S={}){var H,be;const T=S.attributeNames??{},f=ce=>T[ce]??ce,O=v.size??v.width??Sl.width,j=v.size??v.height??Sl.height,k=((H=v.aliases)==null?void 0:H.filter(ce=>typeof ce=="string"&&ce.trim()!=="").map(ce=>`lucide-${ce}`))??[],Y=[...v.name?[`lucide-${v.name}`]:[],...k],Q=((be=S.className)==null?void 0:be.split(" ").filter(Boolean))??[],_e=S.includeDefaultClasses===!1?Hs(...Q):Hs("lucide",...Y,...Q),U=S.absoluteStrokeWidth?Number(S.strokeWidth??Sl["stroke-width"])*Number(v.size??v.width??Sl.width)/Number(S.size??S.width??Sl.width):S.strokeWidth??Sl["stroke-width"];return["svg",{...Object.entries(Sl).reduce((ce,[fe,K])=>(ce[f(fe)]=K,ce),{}),..."color"in S&&S.color&&{[f("stroke")]:S.color},..."size"in S&&Rs(S.size)&&{[f("width")]:S.size,[f("height")]:S.size},..."width"in S&&Rs(S.width)&&{[f("width")]:S.width},..."height"in S&&Rs(S.height)&&{[f("height")]:S.height},[f("stroke-width")]:U,..._e&&{[f("class")]:_e},[f("viewBox")]:`0 0 ${O} ${j}`,...S.hasA11yProp===!1?{[f("aria-hidden")]:"true"}:{},..."attributes"in S&&S.attributes},v.node.map(ce=>{const[fe,K,Me]=ce,Ce=S.nonScalingStroke?{[f("vector-effect")]:"non-scaling-stroke",...K}:K;return Me?[fe,Ce,Me]:[fe,Ce]})]}/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */function Ev(v,S={}){return jv(v,{...S,attributeNames:{...S.attributeNames,class:"className","stroke-width":"strokeWidth","stroke-linecap":"strokeLinecap","stroke-linejoin":"strokeLinejoin","vector-effect":"vectorEffect"}})}/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tv=v=>{for(const S in v)if(S.startsWith("aria-")||S==="role"||S==="title")return!0;return!1},Av=I.createContext({}),Cv=()=>I.useContext(Av),Dv=I.forwardRef(({color:v,size:S,width:T,height:f,strokeWidth:O,absoluteStrokeWidth:j,nonScalingStroke:k,className:Y="",children:Q,iconNode:_e=[],icon:U={node:_e,aliases:[],size:24},...x},H)=>{const{size:be=24,strokeWidth:ce=2,absoluteStrokeWidth:fe=!1,nonScalingStroke:K=!1,color:Me="currentColor",className:Ce=""}=Cv()??{},na=!!Q||Tv(x),[ta,sa,Xe=[]]=Ev(U,{color:v??Me,width:T??S??be,height:f??S??be,strokeWidth:O??ce,absoluteStrokeWidth:j??fe,nonScalingStroke:k??K,className:Hs(Ce,Y),hasA11yProp:na,attributes:x});return I.createElement(ta,{ref:H,...sa},[...Xe.map(([C,w])=>I.createElement(C,w)),...Array.isArray(Q)?Q:[Q]])});/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */function le(v,S=[],T=[]){const f=typeof v=="string"?zv(v,S,T):v,O=I.forwardRef(({className:j,...k},Y)=>I.createElement(Dv,{ref:Y,icon:f,className:j,...k}));return f.name&&(O.displayName=Nv(f.name)),O}/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const E0={name:"arrow-down",size:24,node:[["path",{d:"M12 5v14",key:"s699le"}],["path",{d:"m19 12-7 7-7-7",key:"1idqje"}]]};E0.node;const Ov=le(E0);/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const T0={name:"arrow-left",size:24,node:[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]]};T0.node;const S0=le(T0);/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const A0={name:"arrow-right",size:24,node:[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]};A0.node;const Mv=le(A0);/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const C0={name:"arrow-up",size:24,node:[["path",{d:"m5 12 7-7 7 7",key:"hav0vg"}],["path",{d:"M12 19V5",key:"x0mq9r"}]]};C0.node;const Rv=le(C0);/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const D0={name:"book-bookmark",size:24,node:[["path",{d:"M10 2v7.751a.25.25 0 00.407.195l2.28-1.834a.5.5 0 01.627 0l2.28 1.834A.25.25 0 0016 9.751V2",key:"x9x4jl"}],["path",{d:"M4 19.5v-15A2.5 2.5 0 016.5 2H19a1 1 0 011 1v18a1 1 0 01-1 1H6.5a1 1 0 010-5H20",key:"1889un"}]],aliases:["book-marked"]};D0.node;const Uv=le(D0);/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const O0={name:"book-open",size:24,node:[["path",{d:"M12 5v16",key:"1f6ucr"}],["path",{d:"M20.001 19A2 2 0 0022 17V5a2 2 0 00-1.999-2L16 3.002A5 5 0 0012 5a5 5 0 00-4-2H4a2 2 0 00-2 2v12a2 2 0 001.999 2H8a5 5 0 014 2 5 5 0 014-2z",key:"1fyvmf"}]]};O0.node;const Qc=le(O0);/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const M0={name:"bookmark",size:24,node:[["path",{d:"M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z",key:"oz39mx"}]]};M0.node;const Hv=le(M0);/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const R0={name:"calendar-heart",size:24,node:[["path",{d:"M12.127 21H5a2 2 0 01-2-2V5a2 2 0 012-2h14a2 2 0 012 2v5.125",key:"1fsxpc"}],["path",{d:"M14.62 17.8A2.25 2.25 0 1118 14.836a2.25 2.25 0 113.38 2.966l-2.626 2.856a.998.998 0 01-1.507 0z",key:"1gk3ue"}],["path",{d:"M16 2v3",key:"otl347"}],["path",{d:"M3 9h18",key:"1pudct"}],["path",{d:"M8 2v3",key:"1ioesn"}]]};R0.node;const wv=le(R0);/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const U0={name:"check",size:24,node:[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]};U0.node;const Gv=le(U0);/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const H0={name:"chevron-left",size:24,node:[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]]};H0.node;const w0=le(H0);/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const G0={name:"chevron-right",size:24,node:[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]};G0.node;const qs=le(G0);/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const B0={name:"circle-check-big",size:24,node:[["path",{d:"M21.801 10A10 10 0 1 1 17 3.335",key:"yps3ct"}],["path",{d:"m9 11 3 3L22 4",key:"1pflzl"}]],aliases:["check-circle"]};B0.node;const Bv=le(B0);/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const q0={name:"circle-check",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m16 9-5.5 5.5L8 12",key:"xofnsj"}]],aliases:["check-circle-2"]};q0.node;const Y0=le(q0);/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const L0={name:"circle-exclamation-point",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12",key:"1pkeuh"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16",key:"4dfq90"}]],aliases:["alert-circle","circle-alert"]};L0.node;const qv=le(L0);/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const X0={name:"clock",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 6v6l4 2",key:"mmk7yg"}]]};X0.node;const Yv=le(X0);/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const V0={name:"compass",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z",key:"9ktpf1"}]]};V0.node;const Lv=le(V0);/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Q0={name:"external-link",size:24,node:[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"M10 14 21 3",key:"gplh6r"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",key:"a6xqqp"}]]};Q0.node;const di=le(Q0);/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Z0={name:"eye",size:24,node:[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]};Z0.node;const Xv=le(Z0);/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const J0={name:"film",size:24,node:[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M7 3v18",key:"bbkbws"}],["path",{d:"M3 7.5h4",key:"zfgn84"}],["path",{d:"M3 12h18",key:"1i2n21"}],["path",{d:"M3 16.5h4",key:"1230mu"}],["path",{d:"M17 3v18",key:"in4fa5"}],["path",{d:"M17 7.5h4",key:"myr1c1"}],["path",{d:"M17 16.5h4",key:"go4c1d"}]]};J0.node;const Vv=le(J0);/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const K0={name:"globe",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20",key:"13o1zl"}],["path",{d:"M2 12h20",key:"9i4pu4"}]]};K0.node;const k0=le(K0);/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $0={name:"graduation-cap",size:24,node:[["path",{d:"M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z",key:"j76jl0"}],["path",{d:"M22 10v6",key:"1lu8f3"}],["path",{d:"M6 12.5V16a6 3 0 0 0 12 0v-3.5",key:"1r8lef"}]]};$0.node;const Qv=le($0);/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const F0={name:"heart-handshake",size:24,node:[["path",{d:"M19.414 14.414C21 12.828 22 11.5 22 9.5a5.5 5.5 0 0 0-9.591-3.676.6.6 0 0 1-.818.001A5.5 5.5 0 0 0 2 9.5c0 2.3 1.5 4 3 5.5l5.535 5.362a2 2 0 0 0 2.879.052 2.12 2.12 0 0 0-.004-3 2.124 2.124 0 1 0 3-3 2.124 2.124 0 0 0 3.004 0 2 2 0 0 0 0-2.828l-1.881-1.882a2.41 2.41 0 0 0-3.409 0l-1.71 1.71a2 2 0 0 1-2.828 0 2 2 0 0 1 0-2.828l2.823-2.762",key:"17lmqv"}]]};F0.node;const ws=le(F0);/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const W0={name:"heart",size:24,node:[["path",{d:"M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5",key:"mvr1a0"}]]};W0.node;const Us=le(W0);/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const I0={name:"house",size:24,node:[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8",key:"5wwlr5"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",key:"r6nss1"}]],aliases:["home"]};I0.node;const Zv=le(I0);/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const P0={name:"landmark",size:24,node:[["path",{d:"M10 18v-7",key:"wt116b"}],["path",{d:"M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z",key:"yxxwt6"}],["path",{d:"M14 18v-7",key:"vav6t3"}],["path",{d:"M18 18v-7",key:"aexdmj"}],["path",{d:"M3 22h18",key:"8prr45"}],["path",{d:"M6 18v-7",key:"1ivflk"}]]};P0.node;const Jv=le(P0);/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eh={name:"map-pin",size:24,node:[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",key:"1r0f0z"}],["circle",{cx:"12",cy:"10",r:"3",key:"ilqhr7"}]]};eh.node;const Gs=le(eh);/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ah={name:"maximize-2",size:24,node:[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"m21 3-7 7",key:"1l2asr"}],["path",{d:"m3 21 7-7",key:"tjx5ai"}],["path",{d:"M9 21H3v-6",key:"wtvkvv"}]]};ah.node;const Kv=le(ah);/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const th={name:"menu",size:24,node:[["path",{d:"M4 5h16",key:"1tepv9"}],["path",{d:"M4 12h16",key:"1lakjw"}],["path",{d:"M4 19h16",key:"1djgab"}]]};th.node;const kv=le(th);/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lh={name:"message-square",size:24,node:[["path",{d:"M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z",key:"18887p"}]]};lh.node;const $v=le(lh);/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nh={name:"newspaper",size:24,node:[["path",{d:"M15 18h-5",key:"95g1m2"}],["path",{d:"M18 14h-8",key:"sponae"}],["path",{d:"M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-4 0v-9a2 2 0 0 1 2-2h2",key:"39pd36"}],["rect",{width:"8",height:"4",x:"10",y:"6",rx:"1",key:"aywv1n"}]]};nh.node;const z0=le(nh);/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ih={name:"send",size:24,node:[["path",{d:"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",key:"1ffxy3"}],["path",{d:"m21.854 2.147-10.94 10.939",key:"12cjpa"}]]};ih.node;const Fv=le(ih);/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ch={name:"shopping-bag",size:24,node:[["path",{d:"M16 10a4 4 0 0 1-8 0",key:"1ltviw"}],["path",{d:"M3.103 6.034h17.794",key:"awc11p"}],["path",{d:"M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z",key:"o988cm"}]]};ch.node;const uh=le(ch);/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oh={name:"sparkles",size:24,node:[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",key:"1s2grr"}],["path",{d:"M20 2v4",key:"1rf3ol"}],["path",{d:"M22 4h-4",key:"gwowj6"}],["circle",{cx:"4",cy:"20",r:"2",key:"6kqj1y"}]],aliases:["stars"]};oh.node;const Vc=le(oh);/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sh={name:"target",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["circle",{cx:"12",cy:"12",r:"6",key:"1vlfrh"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}]]};sh.node;const Wv=le(sh);/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rh={name:"users-round",size:24,node:[["path",{d:"M18 21a8 8 0 0 0-16 0",key:"3ypg7q"}],["circle",{cx:"10",cy:"8",r:"5",key:"o932ke"}],["path",{d:"M22 20c0-3.37-2-6.5-4-8a5 5 0 0 0-.45-8.3",key:"10s06x"}]],aliases:["users-2"]};rh.node;const Iv=le(rh);/**
 * @license lucide-react v1.73.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fh={name:"x",size:24,node:[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]};fh.node;const dh=le(fh);function Pv({currentPage:v="home"}){const[S,T]=I.useState(!1),[f,O]=I.useState(!1);I.useEffect(()=>{const Y=()=>{O(window.scrollY>80)};return Y(),window.addEventListener("scroll",Y,{passive:!0}),()=>window.removeEventListener("scroll",Y)},[v]);const j=f||S,k=[{name:"Inicio",href:"#inicio"},{name:"Espacios",href:"#/espacios",page:"espacios"},{name:"Nosotros",href:"#nosotros"},{name:"Patrimonio",href:"#patrimonio"},{name:"Cultura",href:"#cultura"},{name:"Impacto Social",href:"#impacto"},{name:"Librería",href:"#libreria"},{name:"Colabora",href:"#colabora"},{name:"Contacto",href:"#contacto"}];return u.jsxs("header",{className:`navbar-wrapper ${j?"is-solid":"is-overlay"}`,children:[j&&u.jsx("div",{className:"inca-pattern-border"}),u.jsxs("div",{className:"container nav-content",children:[u.jsxs("a",{href:"#inicio",className:"brand-logo",children:[u.jsx("div",{className:"brand-icon",children:u.jsx(Qc,{size:24,color:"#fff"})}),u.jsxs("div",{className:"brand-texts",children:[u.jsx("span",{className:"brand-title font-display",children:"BIBLIOTECA INCA"}),u.jsx("span",{className:"brand-sub",children:"Instituto de Cultura Andina"})]})]}),u.jsxs("nav",{className:"desktop-menu",children:[k.map(Y=>u.jsx("a",{href:Y.href,className:`nav-link ${Y.page&&Y.page===v?"is-current":""}`,children:Y.name},Y.name)),u.jsxs("a",{href:"#colabora",className:"btn btn-primary nav-cta",children:[u.jsx(ws,{size:16}),u.jsx("span",{children:"Apoyar Legado"})]})]}),u.jsx("button",{className:"mobile-toggle",onClick:()=>T(!S),"aria-label":"Abrir menú",children:S?u.jsx(dh,{size:26}):u.jsx(kv,{size:26})})]}),S&&u.jsx("div",{className:"mobile-menu",children:u.jsxs("div",{className:"mobile-links",children:[k.map(Y=>u.jsx("a",{href:Y.href,className:"mobile-link",onClick:()=>T(!1),children:Y.name},Y.name)),u.jsxs("a",{href:"#colabora",className:"btn btn-primary",style:{marginTop:"1rem",width:"100%"},onClick:()=>T(!1),children:[u.jsx(ws,{size:18}),u.jsx("span",{children:"Colaborar con la Biblioteca"})]})]})}),u.jsx("style",{children:`
        .navbar-wrapper {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 100;
          transition: background 0.35s ease, border-color 0.35s ease, box-shadow 0.35s ease;
        }
        .navbar-wrapper.is-overlay {
          background: linear-gradient(180deg, rgba(14, 11, 9, 0.62) 0%, rgba(14, 11, 9, 0) 100%);
          border-bottom: 1px solid transparent;
        }
        .navbar-wrapper.is-solid {
          background: rgba(252, 250, 247, 0.96);
          backdrop-filter: blur(8px);
          border-bottom: 1px solid var(--border-subtle);
          box-shadow: 0 4px 20px rgba(28, 25, 23, 0.06);
        }
        .nav-content {
          display: flex;
          align-items: center;
          justify-content: space-between;
          height: 76px;
        }
        .brand-logo {
          display: flex;
          align-items: center;
          gap: 0.85rem;
        }
        .brand-icon {
          width: 44px;
          height: 44px;
          background: linear-gradient(135deg, var(--primary-andina) 0%, #b45309 100%);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 10px rgba(153, 59, 29, 0.25);
        }
        .brand-texts {
          display: flex;
          flex-direction: column;
        }
        .brand-title {
          font-weight: 800;
          font-size: 1.15rem;
          color: #1a1614;
          letter-spacing: 0.08em;
          line-height: 1.1;
          transition: color 0.3s ease;
        }
        .is-overlay .brand-title {
          color: #ffffff;
        }
        .brand-sub {
          font-size: 0.72rem;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.06em;
          font-weight: 500;
          transition: color 0.3s ease;
        }
        .is-overlay .brand-sub {
          color: rgba(255, 255, 255, 0.78);
        }
        .desktop-menu {
          display: none;
          align-items: center;
          gap: 1.15rem;
        }
        @media (min-width: 1024px) {
          .desktop-menu {
            display: flex;
          }
          .mobile-toggle {
            display: none;
          }
        }
        .nav-link {
          font-size: 0.88rem;
          font-weight: 500;
          color: var(--text-dark);
          transition: color 0.2s ease;
          position: relative;
          padding: 0.25rem 0;
        }
        .is-overlay .nav-link {
          color: rgba(255, 255, 255, 0.9);
        }
        .nav-link:hover,
        .nav-link.is-current {
          color: var(--primary-andina);
        }
        .is-overlay .nav-link:hover,
        .is-overlay .nav-link.is-current {
          color: #fbbf24;
        }
        .nav-cta {
          padding: 0.65rem 1.25rem;
          font-size: 0.88rem;
          margin-left: 0.5rem;
        }
        .is-overlay .nav-cta {
          background: rgba(245, 158, 11, 0.92);
          box-shadow: 0 4px 14px rgba(0, 0, 0, 0.25);
        }
        .is-overlay .nav-cta:hover {
          background: #d97706;
        }
        .mobile-toggle {
          color: var(--text-dark);
          padding: 0.5rem;
          transition: color 0.3s ease;
        }
        .is-overlay .mobile-toggle {
          color: #ffffff;
        }
        .mobile-menu {
          background: #ffffff;
          border-bottom: 1px solid var(--border-subtle);
          padding: 1.5rem;
          box-shadow: var(--shadow-md);
        }
        .mobile-links {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }
        .mobile-link {
          font-size: 1.05rem;
          font-weight: 600;
          color: var(--text-dark);
          padding: 0.5rem 0;
          border-bottom: 1px solid #f3f0ea;
        }
      `})]})}const eb="/biblioteca-inca/assets/DSC08156-rgvrRQk3.JPG",ab="/biblioteca-inca/assets/DSC08162-L9ZZ4oNl.JPG",tb="/biblioteca-inca/assets/DSC08164-Dxhg2gdN.JPG",lb="/biblioteca-inca/assets/DSC08165-Cra_1axy.JPG",nb="/biblioteca-inca/assets/DSC08168-Bad18nWk.JPG",ib="/biblioteca-inca/assets/DSC08175-CTgcGQAt.JPG",cb="/biblioteca-inca/assets/DSC08178-5uG6Gkmx.JPG",ub="/biblioteca-inca/assets/DSC08180-DOEaEn8h.JPG",ob="/biblioteca-inca/assets/DSC08181-D7FxKfnz.JPG",sb="/biblioteca-inca/assets/DSC08187-DFl1m90h.JPG",rb="/biblioteca-inca/assets/DSC08189-vAbdz-y9.JPG",fb="/biblioteca-inca/assets/DSC08191-BzN7bf0k.JPG",db="/biblioteca-inca/assets/DSC08195-BByi3mz3.JPG",mb="/biblioteca-inca/assets/DSC08198-D35WqEoU.JPG",hb="/biblioteca-inca/assets/DSC08199-DAe9FpWD.JPG",gb="/biblioteca-inca/assets/DSC08204-CF0WknOp.JPG",vb="/biblioteca-inca/assets/DSC08208-CC0ayg5v.JPG",bb="/biblioteca-inca/assets/DSC08220-D2xuRVNp.JPG",pb="/biblioteca-inca/assets/DSC08224-LO-4_jrK.JPG",yb="/biblioteca-inca/assets/DSC08228-CoSzuvDx.JPG",xb="/biblioteca-inca/assets/DSC08231-DKhdTCpA.JPG",Sb="/biblioteca-inca/assets/DSC08233-DE5vxtx4.JPG",zb="/biblioteca-inca/assets/DSC08237-D9oROJRO.JPG",_b="/biblioteca-inca/assets/DSC08240-CPi1Ug3T.JPG",Nb="/biblioteca-inca/assets/DSC08241-DZScHpvN.JPG",jb="/biblioteca-inca/assets/DSC08245-DZTsGS5X.JPG",Eb="/biblioteca-inca/assets/DSC08248-VC5K-WQr.JPG",Tb="/biblioteca-inca/assets/DSC08251-DBHsuZKO.JPG",Ab="/biblioteca-inca/assets/DSC08254-D7pDjHhb.JPG",Cb="/biblioteca-inca/assets/DSC08255-Bc-k5wH3.JPG",Db="/biblioteca-inca/assets/DSC08256-ayNbzI9v.JPG",Ob="/biblioteca-inca/assets/DSC08257-UWQDSZOv.JPG",Mb="/biblioteca-inca/assets/DSC08260-oERbF4fD.JPG",Rb="/biblioteca-inca/assets/DSC08264-CTWbuyR9.JPG",Ub="/biblioteca-inca/assets/DSC08265-zthp21ES.JPG",Hb="/biblioteca-inca/assets/DSC08275-BgAZIuOZ.JPG",wb="/biblioteca-inca/assets/DSC08277-BcEqe85t.JPG",Gb="/biblioteca-inca/assets/DSC08296-CrEPKhS5.JPG",Bb="/biblioteca-inca/assets/DSC08298-CGC5HU-0.JPG",qb="/biblioteca-inca/assets/DSC08303-BHlRqC12.JPG",Yb="/biblioteca-inca/assets/DSC08304-DKgRxEI2.JPG",Lb="/biblioteca-inca/assets/DSC08306-BK02OGtp.JPG",Xb="/biblioteca-inca/assets/DSC08307-BTgvYEAJ.JPG",Vb="/biblioteca-inca/assets/DSC08309-DyX2HPl_.JPG",Qb="/biblioteca-inca/assets/DSC08315-DyOZ_QYx.JPG",Zb="/biblioteca-inca/assets/DSC08325-Tee4ufbr.JPG",Jb="/biblioteca-inca/assets/DSC08332-Cq3U9f7W.JPG",Kb="/biblioteca-inca/assets/DSC08334-rd8c6iiV.JPG",kb="/biblioteca-inca/assets/historiaAmbientes-Cc4MuB3A.JPG",$b="/biblioteca-inca/assets/portadaAmbientes-BGN2Va10.JPG",Fb=Object.assign({"./fotos/DSC08156.JPG":eb,"./fotos/DSC08162.JPG":ab,"./fotos/DSC08164.JPG":tb,"./fotos/DSC08165.JPG":lb,"./fotos/DSC08168.JPG":nb,"./fotos/DSC08175.JPG":ib,"./fotos/DSC08178.JPG":cb,"./fotos/DSC08180.JPG":ub,"./fotos/DSC08181.JPG":ob,"./fotos/DSC08187.JPG":sb,"./fotos/DSC08189.JPG":rb,"./fotos/DSC08191.JPG":fb,"./fotos/DSC08195.JPG":db,"./fotos/DSC08198.JPG":mb,"./fotos/DSC08199.JPG":hb,"./fotos/DSC08204.JPG":gb,"./fotos/DSC08208.JPG":vb,"./fotos/DSC08220.JPG":bb,"./fotos/DSC08224.JPG":pb,"./fotos/DSC08228.JPG":yb,"./fotos/DSC08231.JPG":xb,"./fotos/DSC08233.JPG":Sb,"./fotos/DSC08237.JPG":zb,"./fotos/DSC08240.JPG":_b,"./fotos/DSC08241.JPG":Nb,"./fotos/DSC08245.JPG":jb,"./fotos/DSC08248.JPG":Eb,"./fotos/DSC08251.JPG":Tb,"./fotos/DSC08254.JPG":Ab,"./fotos/DSC08255.JPG":Cb,"./fotos/DSC08256.JPG":Db,"./fotos/DSC08257.JPG":Ob,"./fotos/DSC08260.JPG":Mb,"./fotos/DSC08264.JPG":Rb,"./fotos/DSC08265.JPG":Ub,"./fotos/DSC08275.JPG":Hb,"./fotos/DSC08277.JPG":wb,"./fotos/DSC08296.JPG":Gb,"./fotos/DSC08298.JPG":Bb,"./fotos/DSC08303.JPG":qb,"./fotos/DSC08304.JPG":Yb,"./fotos/DSC08306.JPG":Lb,"./fotos/DSC08307.JPG":Xb,"./fotos/DSC08309.JPG":Vb,"./fotos/DSC08315.JPG":Qb,"./fotos/DSC08325.JPG":Zb,"./fotos/DSC08332.JPG":Jb,"./fotos/DSC08334.JPG":Kb,"./fotos/historiaAmbientes.JPG":kb,"./fotos/portadaAmbientes.JPG":$b}),Za=Object.fromEntries(Object.entries(Fb).map(([v,S])=>[v.split("/").pop().split(".")[0],S])),hn=[{id:1,location:"Cochabamba · Bolivia",titleLine1:"BIBLIOTECA",titleLine2:"INCA",cardTitle:`NUESTRO
ESPACIO`,description:"Más de cuatro décadas custodiando el pensamiento, la literatura y la memoria viva de las culturas andinas desde el corazón de Bolivia.",ctaText:"EXPLORAR PATRIMONIO",ctaHref:"#/espacios",image:Za.portadaAmbientes},{id:2,location:"Archivo Histórico · +300.000 Ejemplares",titleLine1:"MEMORIA",titleLine2:"ANDINA",cardTitle:`MEMORIA
ANDINA`,description:"Colecciones únicas de historia, filosofía, arte y letras reunidas para investigadores, estudiantes y amantes del libro latinoamericano.",ctaText:"NUESTRA HISTORIA",ctaHref:"#nosotros",image:"https://images.unsplash.com/photo-1572376819224-abcd703bf2bc?auto=format&fit=crop&w=1600&q=85"},{id:3,location:"6 Naciones · Bolivia, Perú, Ecuador, Colombia, Venezuela y Chile",titleLine1:"LEGADO",titleLine2:"CONTINENTAL",cardTitle:`LEGADO
CONTINENTAL`,description:"Un puente bibliográfico entre seis repúblicas hermanas, reconocido internacionalmente por el proyecto LARRP y universidades del mundo.",ctaText:"VER COLECCIÓN",ctaHref:"#patrimonio",image:"https://images.unsplash.com/photo-1770131748972-b1a08d57efbc?auto=format&fit=crop&w=1600&q=85"},{id:4,location:"Cine, Libros y Diálogo · El Frutillar",titleLine1:"CULTURA",titleLine2:"VIVA",cardTitle:`CULTURA
VIVA`,description:"Proyecciones cinematográficas, presentaciones de autores, encuentros de periodistas y actividades inmersivas abiertas a la comunidad.",ctaText:"ACTIVIDADES CULTURALES",ctaHref:"#cultura",image:"https://images.unsplash.com/photo-1762791111002-6e5f5544df0f?auto=format&fit=crop&w=1600&q=85"},{id:5,location:"Fundación 1985 · Don Alfredo Montalvo",titleLine1:"FUTURO",titleLine2:"COMPARTIDO",cardTitle:`FUTURO
COMPARTIDO`,description:"Súmate mediante alianzas institucionales, voluntariado o donaciones para preservar y digitalizar este tesoro cultural para nuevas generaciones.",ctaText:"APOYAR EL LEGADO",ctaHref:"#colabora",image:"https://images.unsplash.com/photo-1769092992534-f2d0210162b9?auto=format&fit=crop&w=1600&q=85"}],_0=6e3,N0=780;function Wb(){const[v,S]=I.useState(0),[T,f]=I.useState(0),[O,j]=I.useState(null),[k,Y]=I.useState(!1),Q=I.useRef(null),_e=I.useRef(null),U=I.useRef(new Map),x=I.useRef(new Map),H=I.useRef("next"),be=I.useRef(!1),ce=I.useRef(null),fe=hn.length,K=hn[v],Me=hn[T],Ce=I.useMemo(()=>{const C=[];for(let w=1;w<fe;w+=1)C.push(hn[(v+w)%fe]);return C},[v,fe]),na=I.useCallback((C,w="next")=>{if(C===v||be.current)return;H.current=w;const Ye=Q.current,pe=hn[C],Re=U.current.get(pe.id),Ue=new Map;U.current.forEach((Ve,xe)=>{Ve&&Ue.set(xe,Ve.getBoundingClientRect())}),x.current=Ue;let ra=null;if(Ye&&Re){const Ve=Ye.getBoundingClientRect(),xe=Re.getBoundingClientRect();xe.width>0&&xe.height>0&&(ra={top:xe.top-Ve.top,left:xe.left-Ve.left,width:xe.width,height:xe.height,heroWidth:Ve.width,heroHeight:Ve.height})}be.current=!0,j({id:pe.id,targetIndex:C,image:pe.image,title:pe.titleLine1,startRect:ra,key:`${pe.id}-${Date.now()}`}),S(C)},[v]),ta=I.useCallback(()=>{na((v+1)%fe,"next")},[v,fe,na]),sa=I.useCallback(()=>{na((v-1+fe)%fe,"prev")},[v,fe,na]);I.useEffect(()=>{if(k)return;const C=setInterval(()=>{ta()},_0);return()=>clearInterval(C)},[ta,k]),I.useLayoutEffect(()=>{if(!O||!_e.current)return;const C=_e.current,{startRect:w,targetIndex:Ye}=O;let pe;w?pe=C.animate([{top:`${w.top}px`,left:`${w.left}px`,width:`${w.width}px`,height:`${w.height}px`,borderRadius:"14px",boxShadow:"0 24px 45px rgba(0,0,0,0.55)"},{top:"0px",left:"0px",width:`${w.heroWidth}px`,height:`${w.heroHeight}px`,borderRadius:"0px",boxShadow:"0 0 0 rgba(0,0,0,0)"}],{duration:N0,easing:"cubic-bezier(0.65, 0, 0.35, 1)",fill:"forwards"}):pe=C.animate([{opacity:0,transform:"scale(1.06)"},{opacity:1,transform:"scale(1)"}],{duration:620,easing:"cubic-bezier(0.22, 1, 0.36, 1)",fill:"forwards"});const Re=()=>{f(Ye),ce.current=requestAnimationFrame(()=>{j(null),be.current=!1})};return pe.onfinish=Re,()=>{ce.current&&cancelAnimationFrame(ce.current),pe.cancel()}},[O]),I.useLayoutEffect(()=>{const C=x.current;!C||C.size===0||(Ce.forEach((w,Ye)=>{const pe=U.current.get(w.id);if(!pe)return;const Re=C.get(w.id);if(Re){const Ue=pe.getBoundingClientRect(),ra=Re.left-Ue.left,Ve=Re.top-Ue.top;(Math.abs(ra)>1||Math.abs(Ve)>1)&&pe.animate([{transform:`translate3d(${ra}px, ${Ve}px, 0)`},{transform:"translate3d(0, 0, 0)"}],{duration:N0-40,easing:"cubic-bezier(0.65, 0, 0.35, 1)"})}else{const Ue=H.current==="prev"?"-36px":"56px";pe.animate([{opacity:0,transform:`translate3d(${Ue}, 0, 0) scale(0.92)`},{opacity:1,transform:"translate3d(0, 0, 0) scale(1)"}],{duration:650,delay:140,easing:"cubic-bezier(0.22, 1, 0.36, 1)",fill:"both"})}}),x.current=new Map)},[Ce]);const Xe=String(v+1).padStart(2,"0");return u.jsxs("section",{id:"inicio",ref:Q,className:"cover-hero","aria-label":"Portada Biblioteca Inca",children:[u.jsx("div",{className:"cover-progress-track","aria-hidden":"true",children:u.jsx("div",{className:`cover-progress-bar ${k?"is-paused":""}`,style:{animationDuration:`${_0}ms`}},`progress-${K.id}`)}),u.jsxs("div",{className:"cover-bg-layer",children:[u.jsx("img",{src:Me.image,alt:`${Me.titleLine1} ${Me.titleLine2}`,className:"cover-bg-img",loading:"eager",decoding:"async"}),u.jsx("div",{className:"cover-bg-scrim"})]}),O&&u.jsxs("div",{ref:_e,className:"cover-expanding-layer","aria-hidden":"true",children:[u.jsx("img",{src:O.image,alt:"",className:"cover-bg-img",loading:"eager"}),u.jsx("div",{className:"cover-bg-scrim"})]},O.key),u.jsxs("div",{className:"container cover-stage",children:[u.jsxs("div",{className:"cover-left",children:[u.jsxs("div",{className:"cover-eyebrow-wrap",children:[u.jsx("span",{className:"cover-accent-line"}),u.jsx("p",{className:"cover-location",children:K.location})]}),u.jsxs("h1",{className:"cover-title",children:[u.jsx("span",{className:"cover-title-line",children:K.titleLine1}),u.jsx("span",{className:"cover-title-line",children:K.titleLine2})]}),u.jsx("p",{className:"cover-desc",children:K.description}),u.jsxs("div",{className:"cover-cta-row",children:[u.jsx("a",{href:K.ctaHref,className:"cover-icon-btn","aria-label":"Guardar o explorar",children:u.jsx(Hv,{size:16,fill:"currentColor"})}),u.jsx("a",{href:K.ctaHref,className:"cover-pill-btn",children:K.ctaText})]})]},`content-${K.id}`),u.jsxs("div",{className:"cover-right",onMouseEnter:()=>Y(!0),onMouseLeave:()=>Y(!1),children:[u.jsx("div",{className:"cover-cards-track",children:Ce.map(C=>u.jsxs("button",{type:"button",ref:w=>{w?U.current.set(C.id,w):U.current.delete(C.id)},className:"cover-card",onClick:()=>na(hn.findIndex(w=>w.id===C.id),"next"),"aria-label":`Ver ${C.titleLine1} ${C.titleLine2}`,children:[u.jsx("img",{src:C.image,alt:`${C.titleLine1} ${C.titleLine2}`,className:"cover-card-img",loading:"eager",decoding:"async"}),u.jsx("div",{className:"cover-card-scrim"}),u.jsxs("div",{className:"cover-card-content",children:[u.jsx("span",{className:"cover-card-bar"}),u.jsx("span",{className:"cover-card-loc",children:C.location}),u.jsx("span",{className:"cover-card-title",children:C.cardTitle.split(`
`).map((w,Ye)=>u.jsxs(mv.Fragment,{children:[w,Ye===0&&u.jsx("br",{})]},Ye))})]})]},C.id))}),u.jsxs("div",{className:"cover-controls-row",children:[u.jsxs("div",{className:"cover-arrows",children:[u.jsx("button",{type:"button",className:"cover-arrow-btn",onClick:sa,"aria-label":"Diapositiva anterior",children:u.jsx(w0,{size:18})}),u.jsx("button",{type:"button",className:"cover-arrow-btn",onClick:ta,"aria-label":"Siguiente diapositiva",children:u.jsx(qs,{size:18})})]}),u.jsx("div",{className:"cover-divider-line"}),u.jsx("div",{className:"cover-counter","aria-live":"polite",children:u.jsx("span",{className:"cover-counter-num",children:Xe},Xe)})]})]})]}),u.jsxs("a",{href:"#presentacion",className:"cover-scroll-cue","aria-label":"Desplazar hacia abajo para explorar la biblioteca",children:[u.jsx(Ov,{size:15}),u.jsx("span",{children:"Explorar sitio"})]}),u.jsx("style",{children:`
        .cover-hero {
          position: relative;
          width: 100%;
          height: 100vh;
          min-height: 640px;
          max-height: 1080px;
          overflow: hidden;
          background: #1a1512;
          color: #ffffff;
          display: flex;
          align-items: flex-end;
        }

        /* Barra de progreso superior */
        .cover-progress-track {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 3.5px;
          background: rgba(255, 255, 255, 0.14);
          z-index: 120;
        }
        .cover-progress-bar {
          height: 100%;
          width: 0%;
          background: linear-gradient(90deg, #eab308 0%, #f59e0b 100%);
          animation-name: coverProgressFill;
          animation-timing-function: linear;
          animation-fill-mode: forwards;
        }
        .cover-progress-bar.is-paused {
          animation-play-state: paused;
        }
        @keyframes coverProgressFill {
          from { width: 0%; }
          to { width: 100%; }
        }

        /* Fondo estático y capa expansiva */
        .cover-bg-layer,
        .cover-expanding-layer {
          position: absolute;
          inset: 0;
          overflow: hidden;
          pointer-events: none;
        }
        .cover-bg-layer {
          z-index: 1;
        }
        .cover-expanding-layer {
          z-index: 2;
          inset: auto;
          will-change: top, left, width, height, border-radius;
        }
        .cover-bg-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
          display: block;
          user-select: none;
        }
        .cover-bg-scrim {
          position: absolute;
          inset: 0;
          background:
            linear-gradient(180deg, rgba(14, 11, 9, 0.58) 0%, rgba(14, 11, 9, 0.12) 28%, rgba(14, 11, 9, 0.45) 100%),
            linear-gradient(95deg, rgba(14, 11, 9, 0.78) 0%, rgba(14, 11, 9, 0.42) 48%, rgba(14, 11, 9, 0.16) 100%);
        }

        /* Escenario principal */
        .cover-stage {
          position: relative;
          z-index: 10;
          width: 100%;
          padding-top: 6.5rem;
          padding-bottom: 3.75rem;
          display: grid;
          grid-template-columns: 1fr;
          gap: 2.5rem;
          align-items: end;
        }
        @media (min-width: 1024px) {
          .cover-stage {
            grid-template-columns: 1fr 1.18fr;
            gap: 3rem;
            padding-bottom: 4.5rem;
          }
        }

        /* Columna izquierda (texto activo) */
        .cover-left {
          padding-bottom: 0.5rem;
        }
        .cover-eyebrow-wrap {
          display: flex;
          flex-direction: column;
          gap: 0.6rem;
          margin-bottom: 0.85rem;
          animation: coverFadeUp 0.65s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        .cover-accent-line {
          width: 24px;
          height: 2.5px;
          background: #f59e0b;
          border-radius: 2px;
        }
        .cover-location {
          font-size: 0.95rem;
          font-weight: 500;
          color: rgba(255, 255, 255, 0.92);
          letter-spacing: 0.02em;
        }
        .cover-title {
          font-family: 'Oswald', var(--font-display), sans-serif;
          font-weight: 700;
          font-size: clamp(2.85rem, 6vw, 5.1rem);
          line-height: 0.95;
          letter-spacing: 0.01em;
          text-transform: uppercase;
          color: #ffffff;
          margin-bottom: 1.25rem;
          display: flex;
          flex-direction: column;
          text-shadow: 0 8px 30px rgba(0, 0, 0, 0.35);
          animation: coverFadeUp 0.72s 0.08s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        .cover-title-line {
          display: block;
        }
        .cover-desc {
          font-size: 0.95rem;
          line-height: 1.65;
          color: rgba(255, 255, 255, 0.84);
          max-width: 430px;
          margin-bottom: 1.75rem;
          animation: coverFadeUp 0.72s 0.16s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        .cover-cta-row {
          display: flex;
          align-items: center;
          gap: 0.9rem;
          animation: coverFadeUp 0.72s 0.24s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        .cover-icon-btn {
          width: 42px;
          height: 42px;
          border-radius: 50%;
          background: #f59e0b;
          color: #ffffff;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 8px 20px rgba(245, 158, 11, 0.38);
          transition: transform 0.25s ease, background 0.25s ease;
        }
        .cover-icon-btn:hover {
          background: #d97706;
          transform: translateY(-2px) scale(1.04);
        }
        .cover-pill-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 0.72rem 1.55rem;
          border-radius: 9999px;
          border: 1px solid rgba(255, 255, 255, 0.45);
          background: rgba(255, 255, 255, 0.06);
          backdrop-filter: blur(6px);
          color: #ffffff;
          font-size: 0.74rem;
          font-weight: 700;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          transition: all 0.25s ease;
        }
        .cover-pill-btn:hover {
          background: #ffffff;
          color: #1c1917;
          border-color: #ffffff;
          transform: translateY(-2px);
        }

        @keyframes coverFadeUp {
          from {
            opacity: 0;
            transform: translate3d(0, 22px, 0);
          }
          to {
            opacity: 1;
            transform: translate3d(0, 0, 0);
          }
        }

        /* Columna derecha (tarjetas + controles) */
        .cover-right {
          position: relative;
          z-index: 12;
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
          min-width: 0;
        }
        .cover-cards-track {
          display: flex;
          gap: 1rem;
          align-items: stretch;
          overflow: visible;
        }
        .cover-card {
          position: relative;
          flex: 0 0 140px;
          height: 205px;
          border-radius: 14px;
          overflow: hidden;
          text-align: left;
          padding: 0;
          box-shadow: 0 18px 36px rgba(0, 0, 0, 0.48);
          transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.35s ease;
          background: #29221e;
        }
        @media (min-width: 640px) {
          .cover-card {
            flex: 0 0 164px;
            height: 245px;
          }
        }
        @media (min-width: 1200px) {
          .cover-card {
            flex: 0 0 176px;
            height: 268px;
          }
        }
        .cover-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 24px 44px rgba(0, 0, 0, 0.62);
        }
        /* En pantallas medianas/chicas limitamos tarjetas visibles para no desbordar */
        @media (max-width: 639px) {
          .cover-card:nth-child(n+3) {
            display: none;
          }
        }
        @media (min-width: 640px) and (max-width: 1023px) {
          .cover-card:nth-child(n+4) {
            display: none;
          }
        }

        .cover-card-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.6s ease;
        }
        .cover-card:hover .cover-card-img {
          transform: scale(1.07);
        }
        .cover-card-scrim {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            180deg,
            rgba(0, 0, 0, 0) 38%,
            rgba(12, 10, 8, 0.88) 100%
          );
        }
        .cover-card-content {
          position: absolute;
          inset: auto 0 0 0;
          padding: 1rem 0.95rem;
          display: flex;
          flex-direction: column;
          gap: 0.28rem;
          z-index: 2;
        }
        .cover-card-bar {
          width: 14px;
          height: 2px;
          background: #f59e0b;
          margin-bottom: 0.15rem;
        }
        .cover-card-loc {
          font-size: 0.66rem;
          color: rgba(255, 255, 255, 0.78);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .cover-card-title {
          font-family: 'Oswald', var(--font-display), sans-serif;
          font-size: 1.08rem;
          font-weight: 700;
          line-height: 1.05;
          letter-spacing: 0.02em;
          text-transform: uppercase;
          color: #ffffff;
        }

        /* Fila inferior: botones, línea divisoria y contador */
        .cover-controls-row {
          display: flex;
          align-items: center;
          gap: 1.25rem;
        }
        .cover-arrows {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }
        .cover-arrow-btn {
          width: 42px;
          height: 42px;
          border-radius: 50%;
          border: 1px solid rgba(255, 255, 255, 0.36);
          background: rgba(20, 16, 13, 0.25);
          backdrop-filter: blur(6px);
          color: #ffffff;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          transition: all 0.25s ease;
        }
        .cover-arrow-btn:hover {
          background: rgba(255, 255, 255, 0.18);
          border-color: #ffffff;
          transform: scale(1.06);
        }
        .cover-divider-line {
          flex: 1;
          height: 1px;
          background: rgba(255, 255, 255, 0.28);
        }
        .cover-counter {
          overflow: hidden;
          min-width: 44px;
          text-align: right;
        }
        .cover-counter-num {
          display: inline-block;
          font-family: 'Oswald', var(--font-display), sans-serif;
          font-size: 2.35rem;
          font-weight: 700;
          line-height: 1;
          letter-spacing: 0.04em;
          color: #ffffff;
          animation: counterSlideIn 0.45s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        @keyframes counterSlideIn {
          from {
            opacity: 0;
            transform: translateY(14px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* Botón sutil para bajar al resto del sitio */
        .cover-scroll-cue {
          position: absolute;
          bottom: 1.15rem;
          left: 50%;
          transform: translateX(-50%);
          z-index: 15;
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          font-size: 0.72rem;
          font-weight: 600;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: rgba(255, 255, 255, 0.72);
          padding: 0.35rem 0.85rem;
          border-radius: 9999px;
          transition: color 0.25s ease, transform 0.25s ease;
        }
        .cover-scroll-cue:hover {
          color: #ffffff;
          transform: translateX(-50%) translateY(2px);
        }
        @media (max-width: 767px) {
          .cover-hero {
            min-height: 100svh;
            height: auto;
          }
          .cover-stage {
            padding-top: 6rem;
            padding-bottom: 3.5rem;
          }
          .cover-scroll-cue {
            display: none;
          }
        }
      `})]})}const ba={tagline:"Preservamos el conocimiento. Compartimos nuestra cultura. Construimos futuro.",heroDesc:"Un espacio cultural fundado en 1985 por Alfredo Montalvo en Cochabamba, Bolivia. Custodio de más de 300.000 ejemplares y del pensamiento de 6 naciones andinas.",location:"Cochabamba, Bolivia",address:"Avenida Segunda Circunvalación, casi calle Roma, zona El Frutillar",linktree:"https://linktr.ee/bibliotecainca",stats:[{value:"+300.000",label:"Ejemplares de colección",desc:"Literatura, filosofía, arte e historia"},{value:"6",label:"Países Andinos",desc:"Bolivia, Perú, Ecuador, Colombia, Venezuela y Chile"},{value:"1985",label:"Año de Fundación",desc:"Más de 4 décadas conservando la memoria"},{value:"ARL / LARRP",label:"Reconocimiento Internacional",desc:"Miembro del Latin Americanist Research Resources Project"}],countries:[{name:"Bolivia",flag:"🇧🇴",desc:"Historia republicana, culturas originarias, sociología y minería andina."},{name:"Perú",flag:"🇵🇪",desc:"Legado incaico, virreinato, literatura y estudios andinos."},{name:"Ecuador",flag:"🇪🇨",desc:"Pensamiento crítico, historia indígena y letras contemporáneas."},{name:"Colombia",flag:"🇨🇴",desc:"Letras universales, periodismo, archivo histórico y poesía."},{name:"Venezuela",flag:"🇻🇪",desc:"Ensayo sociopolítico, historia libertadora y literatura clásica."},{name:"Chile",flag:"🇨🇱",desc:"Poesía cumbre, crónica histórica e investigación latinoamericana."}],activities:[{id:"proyecciones",title:"Proyecciones Cinematográficas",desc:"Ciclos de exhibición audiovisual y cine-debate para acercar la historia, el cine de autor y las expresiones vivas de la región.",icon:"Film",image:"https://images.openai.com/static-rsc-4/ufjeG4CF4nXw5LsnwYHMkz49eE26sP92O_ulb-LTtc-zxtLqX1uxpJntYhGuCuTOe8rOr3W4J3xZUzj0SKxd_EI30EO91U5PcR8jGTtxaAiLzjfrXPe4lrGhoXbAqXlD8ZRLPfMrYUrWJ59IaoxQzbg3zCDnX4zeyjFUoDhDhzE?purpose=inline"},{id:"presentaciones",title:"Presentaciones de Libros",desc:"Encuentros con autores, investigadores y pensadores para dialogar y fomentar el debate constructivo en torno a las nuevas publicaciones.",icon:"BookOpen",image:"https://images.openai.com/static-rsc-4/QSyv5ZT344-lCQmUSbZ_K8hwoaA-2AomO8YM5_St9ELtxTKiCWrgOY2fkLWkbr4MeUOmbpypzOnZs-TfqfFFpJvnTh6uMwzX4OJwi0ucStL_YA1L4aywVA2kYfWVdS3lZP83tC47ij9mG8cmuI7aXANrLgZgi8lSQtWi3KO4LgQ?purpose=inline"},{id:"inmersivas",title:"Actividades Culturales e Inmersivas",desc:"Experiencias participativas que visibilizan el colorido, las tradiciones indígenas y las expresiones vivas de la cosmovisión andina.",icon:"Sparkles",image:"https://images.openai.com/static-rsc-4/izbWWoX_7c4YGmhHVaXCV1o6B9s-OGgEIsvNDJqaE3OfsDxq3Y0hdHzayIp536yLmSKMkIT3B8ZNglqXXkkwQ68LrQ84LzucsIn3R8S66rAachEbP10vr-iVZrj9QaGKYSY3aYeHeP_ww1Ygx4Ha8UMp9BFpbgplju0j8h2YcQ0?purpose=inline"},{id:"periodismo",title:"Encuentros de Periodistas de los Andes",desc:"Mesas de diálogo e intercambio para reflexionar sobre los desafíos de la comunicación y el relato periodístico de América Latina.",icon:"MessageSquare",image:"https://images.openai.com/static-rsc-4/niOBARc5Ory9ApE1qSojYl3Sxz4DcpS6i6HUJKlzcDXyACWRxjaI2qWHsNBFne8yTor6J74_bO2K4rrsWaJVbfZr3vUiFFVbOZvcS-LJ043_M7XC0koQCT7Jnll5pXzbn5JnE4v8mvl3wKVhToS-b0Nq73HXyCXWHeTV6bVGFaI?purpose=inline"},{id:"libreria",title:"Librería y Circulación de Obras",desc:"Un rincón para adquirir volúmenes especiales, libros de ocasión e investigaciones académicas, impulsando la lectura en casa.",icon:"ShoppingBag",image:"https://images.openai.com/static-rsc-4/xG7hZm_uIfPeHmojshuvhgTR5zYNLWbGeGjM3JfoB0KT7nQeLrHvR9vLE1BuOAcoMihmh9OomRNW3DsTK-Vmm8lxsmLIMuBMmg2Acu13nUuC65jKnnXHLiANb2HMvbGlaBF-S5f9XCAuYLf8us2zvzPfIQNamhM5I4ScrDurNgU?purpose=inline"}],socialImpact:[{title:"Acceso Democrático al Conocimiento",desc:"Consulta abierta para estudiantes escolares, universitarios e investigadores nacionales e internacionales.",icon:"GraduationCap"},{title:"Apoyo a la Investigación Global",desc:"Provisión de fuentes primarias y bibliografía andina especializada a universidades e institutos de América y Europa.",icon:"Globe"},{title:"Internado para Investigadores",desc:"Históricamente habilitó residencias donde académicos podían hospedarse in situ para dedicarse a sus tesis y publicaciones.",icon:"Home"},{title:"Atención Médica Solidaria",desc:"A través de la Fundación Biblioteca Inca se impulsó un consultorio de salud solidario subvencionado para familias del entorno.",icon:"Heart"}],audiences:["Estudiantes Universitarios y Escolares","Investigadores Nacionales e Internacionales","Docentes, Historiadores y Académicos","Escritores, Ensayistas y Poetas","Periodistas y Profesionales de la Comunicación","Comunidades y Organizaciones Culturales"],milestones:[{year:"1985",text:"Fundación de la Biblioteca Inca por Don Alfredo Montalvo en Cochabamba."},{year:"2000",text:"Incorporación oficial a la Association of Research Libraries (ARL) - Proyecto LARRP."},{year:"2001",text:"Alfredo Montalvo es distinguido como 'Ciudadano Meritorio de Cochabamba' por su aporte cívico y cultural."},{year:"Presente",text:"Proceso de apertura institucional, preservación digital y articulación de alianzas para la autosustentabilidad."}]};function Ib(){return u.jsxs("section",{id:"presentacion",className:"hero-section",children:[u.jsxs("div",{className:"container hero-container",children:[u.jsxs("div",{className:"hero-content",children:[u.jsxs("div",{className:"section-tag",children:[u.jsx(Vc,{size:14}),u.jsx("span",{children:"Fundada en 1985 · Cochabamba, Bolivia"})]}),u.jsxs("h1",{className:"hero-title",children:["Una puerta viva al ",u.jsx("span",{className:"text-highlight",children:"conocimiento"})," y la cultura latinoamericana"]}),u.jsx("p",{className:"hero-subtitle",children:ba.tagline}),u.jsx("p",{className:"hero-description",children:ba.heroDesc}),u.jsxs("div",{className:"hero-actions",children:[u.jsxs("a",{href:"#patrimonio",className:"btn btn-primary",children:[u.jsx(Qc,{size:18}),u.jsx("span",{children:"Explorar Patrimonio"})]}),u.jsxs("a",{href:"#colabora",className:"btn btn-outline",children:[u.jsx("span",{children:"Alianzas y Donaciones"}),u.jsx(qs,{size:18})]})]}),u.jsx("div",{className:"hero-stats",children:ba.stats.map((v,S)=>u.jsxs("div",{className:"stat-card",children:[u.jsx("span",{className:"stat-number font-serif",children:v.value}),u.jsx("span",{className:"stat-label",children:v.label}),u.jsx("span",{className:"stat-desc",children:v.desc})]},S))})]}),u.jsx("div",{className:"hero-visual",children:u.jsxs("div",{className:"image-frame",children:[u.jsx("img",{src:"https://images.openai.com/static-rsc-4/zN-AqngVZl3YS1MUl-x-t-UaVNNmavMd4Bhm0TK8OXMDYQMH5-s2rtshEZQvm-YDGgYqppQMRlS1j-l8IkdGCMR0pqrAJAVX2RFYSl4c1PAbdfDa1AdI0R9TH9ZLespxXtrXRbI9izx745UNgK177BdMXSQ4xPmpR4_Ccuz6Bt8?purpose=inline",alt:"Instalaciones y colecciones de la Biblioteca Inca",className:"main-hero-img"}),u.jsxs("div",{className:"image-badge",children:[u.jsx("div",{className:"badge-bullet"}),u.jsx("span",{children:"Custodia de la Memoria Andina"})]})]})})]}),u.jsx("style",{children:`
        .hero-section {
          padding: 4rem 0 5rem 0;
          background: linear-gradient(180deg, #fcfaf7 0%, #f7f2ea 100%);
          position: relative;
          overflow: hidden;
        }
        .hero-container {
          display: grid;
          grid-template-columns: 1fr;
          gap: 3.5rem;
          align-items: center;
        }
        @media (min-width: 1024px) {
          .hero-container {
            grid-template-columns: 1.15fr 0.85fr;
          }
        }
        .hero-title {
          font-size: clamp(2.4rem, 4.2vw, 3.6rem);
          line-height: 1.15;
          margin-bottom: 1.25rem;
          color: #1a1614;
        }
        .text-highlight {
          color: var(--primary-andina);
          font-style: italic;
          position: relative;
        }
        .hero-subtitle {
          font-size: 1.25rem;
          font-weight: 600;
          color: var(--gold-inca);
          margin-bottom: 1rem;
          font-family: var(--font-serif);
        }
        .hero-description {
          font-size: 1.1rem;
          color: var(--text-muted);
          line-height: 1.7;
          margin-bottom: 2rem;
          max-width: 620px;
        }
        .hero-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 1rem;
          margin-bottom: 3rem;
        }
        .hero-stats {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1.25rem;
          padding-top: 2rem;
          border-top: 1px solid var(--border-subtle);
        }
        @media (min-width: 640px) {
          .hero-stats {
            grid-template-columns: repeat(4, 1fr);
          }
        }
        .stat-card {
          display: flex;
          flex-direction: column;
        }
        .stat-number {
          font-size: 1.85rem;
          font-weight: 700;
          color: var(--primary-andina);
          line-height: 1;
          margin-bottom: 0.35rem;
        }
        .stat-label {
          font-size: 0.82rem;
          font-weight: 700;
          color: var(--text-dark);
          text-transform: uppercase;
          letter-spacing: 0.05em;
          margin-bottom: 0.2rem;
        }
        .stat-desc {
          font-size: 0.75rem;
          color: var(--text-muted);
          line-height: 1.35;
        }
        .hero-visual {
          position: relative;
        }
        .image-frame {
          position: relative;
          border-radius: var(--radius-lg);
          overflow: hidden;
          box-shadow: var(--shadow-lg);
          border: 4px solid #ffffff;
        }
        .main-hero-img {
          width: 100%;
          height: 480px;
          object-fit: cover;
          transition: transform 0.6s ease;
        }
        .image-frame:hover .main-hero-img {
          transform: scale(1.03);
        }
        .image-badge {
          position: absolute;
          bottom: 1.5rem;
          left: 1.5rem;
          background: rgba(28, 25, 23, 0.88);
          backdrop-filter: blur(8px);
          color: #ffffff;
          padding: 0.6rem 1.1rem;
          border-radius: 9999px;
          display: flex;
          align-items: center;
          gap: 0.6rem;
          font-size: 0.82rem;
          font-weight: 600;
          border: 1px solid rgba(255, 255, 255, 0.2);
        }
        .badge-bullet {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: var(--gold-inca);
        }
      `})]})}function Pb(){return u.jsxs("section",{id:"nosotros",className:"section about-section",children:[u.jsxs("div",{className:"container",children:[u.jsxs("div",{className:"about-header text-center",children:[u.jsxs("div",{className:"section-tag",children:[u.jsx(Jv,{size:14}),u.jsx("span",{children:"Nuestra Identidad y Legado"})]}),u.jsx("h2",{className:"section-title",children:"Una historia construida a través del conocimiento"}),u.jsxs("p",{className:"section-desc mx-auto",children:["Fundada en 1985 por ",u.jsx("strong",{children:"Don Alfredo Montalvo"}),", la Biblioteca Inca nació de una pasión inquebrantable por recopilar la memoria viva del continente y proyectar iniciativas de impacto educativo y social."]})]}),u.jsxs("div",{className:"history-grid",children:[u.jsxs("div",{className:"history-text",children:[u.jsx("h3",{className:"history-subtitle",children:"El legado de Don Alfredo Montalvo"}),u.jsx("p",{children:"Su trabajo no se limitó a reunir publicaciones: también estuvo íntimamente vinculado con iniciativas sociales y culturales que buscaban aportar al desarrollo de la sociedad cochabambina y boliviana."}),u.jsx("p",{children:"Esta dedicación tenaz durante décadas permitió construir un patrimonio bibliográfico de incalculable valor para quienes buscan conocer, estudiar y descubrir la historia profunda, el pensamiento crítico y la identidad latinoamericana."}),u.jsxs("div",{className:"meaning-box",children:[u.jsx("span",{className:"meaning-title font-display",children:'¿QUÉ SIGNIFICA "INCA"?'}),u.jsxs("p",{children:["Las siglas ",u.jsx("strong",{children:"INCA"})," corresponden a ",u.jsx("strong",{children:"Instituto de Cultura Andina"}),", en homenaje y referencia directa al patrimonio histórico y sabiduría milenaria del Tahuantinsuyo."]})]})]}),u.jsxs("div",{className:"history-image-card",children:[u.jsx("img",{src:"https://images.openai.com/static-rsc-4/NZ8Clz5Oi4m9ka7I8VSWYUFFnzkRHi_gkxItHUzgIHFcycUcE2XPWrpxy49E_QTKYiRgVHY0DFnBn74K7g03lCWHgCQw4V0FsAV5v_UN5NvbMGWNozlmqqQLuzHaTQOCp_E0DM_t9DGV2o3BTKtyhZW7Hqr2YCENnJ3VsJ6UhmM?purpose=inline",alt:"Herencia y arquitectura colonial e histórica",className:"about-img"}),u.jsxs("div",{className:"about-quote",children:[u.jsx("p",{children:'"El conocimiento y la memoria andina pertenecen a las futuras generaciones."'}),u.jsx("cite",{children:"— Don Alfredo Montalvo, Ciudadano Meritorio de Cochabamba (2001)"})]})]})]}),u.jsxs("div",{className:"mv-cards-grid",children:[u.jsxs("div",{className:"mv-card",children:[u.jsx("div",{className:"mv-icon-wrapper mission",children:u.jsx(Wv,{size:28})}),u.jsx("h3",{className:"mv-title",children:"Nuestra Misión"}),u.jsxs("p",{className:"mv-text",children:["Aportar a la cultura mediante la ",u.jsx("strong",{children:"preservación, promoción y difusión"})," del conocimiento, los libros y las expresiones culturales latinoamericanas, asegurando el acceso libre a la investigación y el debate plural."]})]}),u.jsxs("div",{className:"mv-card",children:[u.jsx("div",{className:"mv-icon-wrapper vision",children:u.jsx(Xv,{size:28})}),u.jsx("h3",{className:"mv-title",children:"Nuestra Visión"}),u.jsxs("p",{className:"mv-text",children:["Ser una ",u.jsx("strong",{children:"institución autosustentable"}),", capaz de proyectar y difundir la riqueza intelectual latinoamericana a todo el mundo, generando oportunidades de encuentro fraterno, aprendizaje continuo y participación cultural activa."]})]})]}),u.jsxs("div",{className:"milestones-section",children:[u.jsx("h3",{className:"text-center font-serif",style:{fontSize:"1.6rem",marginBottom:"2rem"},children:"Hitos y Reconocimientos"}),u.jsx("div",{className:"timeline-grid",children:ba.milestones.map((v,S)=>u.jsxs("div",{className:"timeline-item",children:[u.jsx("div",{className:"timeline-badge font-serif",children:v.year}),u.jsx("p",{className:"timeline-content",children:v.text})]},S))})]})]}),u.jsx("style",{children:`
        .about-section {
          background-color: #ffffff;
        }
        .text-center {
          text-align: center;
        }
        .mx-auto {
          margin-left: auto;
          margin-right: auto;
        }
        .about-header {
          margin-bottom: 3.5rem;
        }
        .history-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 3rem;
          align-items: center;
          margin-bottom: 4rem;
        }
        @media (min-width: 1024px) {
          .history-grid {
            grid-template-columns: 1.1fr 0.9fr;
          }
        }
        .history-subtitle {
          font-size: 1.85rem;
          margin-bottom: 1.25rem;
          color: var(--primary-andina);
        }
        .history-text p {
          font-size: 1.05rem;
          color: var(--text-muted);
          margin-bottom: 1.25rem;
          line-height: 1.7;
        }
        .meaning-box {
          background: #fcfaf7;
          border-left: 4px solid var(--gold-inca);
          padding: 1.25rem 1.5rem;
          border-radius: 0 var(--radius-md) var(--radius-md) 0;
          margin-top: 1.5rem;
        }
        .meaning-title {
          font-size: 0.85rem;
          font-weight: 700;
          color: var(--primary-andina);
          display: block;
          margin-bottom: 0.4rem;
        }
        .meaning-box p {
          font-size: 0.95rem;
          margin-bottom: 0;
        }
        .history-image-card {
          position: relative;
          border-radius: var(--radius-lg);
          overflow: hidden;
          box-shadow: var(--shadow-md);
        }
        .about-img {
          width: 100%;
          height: 380px;
          object-fit: cover;
        }
        .about-quote {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          background: linear-gradient(180deg, transparent 0%, rgba(20, 15, 12, 0.9) 100%);
          color: #ffffff;
          padding: 2.5rem 1.5rem 1.5rem 1.5rem;
        }
        .about-quote p {
          font-style: italic;
          font-family: var(--font-serif);
          font-size: 1.05rem;
          margin-bottom: 0.4rem;
        }
        .about-quote cite {
          font-size: 0.82rem;
          color: #d6d3d1;
          display: block;
        }
        .mv-cards-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 2rem;
          margin-bottom: 4rem;
        }
        @media (min-width: 768px) {
          .mv-cards-grid {
            grid-template-columns: 1fr 1fr;
          }
        }
        .mv-card {
          background: #fdfaf7;
          border: 1px solid var(--border-subtle);
          padding: 2.5rem 2rem;
          border-radius: var(--radius-lg);
          transition: transform 0.3s ease;
        }
        .mv-card:hover {
          transform: translateY(-4px);
          box-shadow: var(--shadow-md);
        }
        .mv-icon-wrapper {
          width: 56px;
          height: 56px;
          border-radius: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 1.5rem;
        }
        .mv-icon-wrapper.mission {
          background: rgba(153, 59, 29, 0.12);
          color: var(--primary-andina);
        }
        .mv-icon-wrapper.vision {
          background: rgba(201, 130, 43, 0.15);
          color: var(--gold-inca);
        }
        .mv-title {
          font-size: 1.5rem;
          margin-bottom: 0.85rem;
        }
        .mv-text {
          color: var(--text-muted);
          font-size: 1.02rem;
          line-height: 1.7;
        }
        .timeline-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1.5rem;
        }
        @media (min-width: 768px) {
          .timeline-grid {
            grid-template-columns: repeat(4, 1fr);
          }
        }
        .timeline-item {
          background: #ffffff;
          border: 1px solid var(--border-subtle);
          padding: 1.5rem;
          border-radius: var(--radius-md);
          position: relative;
        }
        .timeline-badge {
          display: inline-block;
          font-size: 1.15rem;
          font-weight: 700;
          color: var(--primary-andina);
          background: rgba(153, 59, 29, 0.08);
          padding: 0.2rem 0.75rem;
          border-radius: 6px;
          margin-bottom: 0.75rem;
        }
        .timeline-content {
          font-size: 0.9rem;
          color: var(--text-muted);
          line-height: 1.5;
        }
      `})]})}function ep(){return u.jsxs("section",{id:"patrimonio",className:"section heritage-section",children:[u.jsxs("div",{className:"container",children:[u.jsxs("div",{className:"text-center heritage-header",children:[u.jsxs("div",{className:"section-tag",children:[u.jsx(Uv,{size:14}),u.jsx("span",{children:"Patrimonio Bibliográfico"})]}),u.jsx("h2",{className:"section-title",children:"Un legado de más de 300.000 ejemplares"}),u.jsx("p",{className:"section-desc mx-auto",children:"Una de las colecciones privadas y culturales más voluminosas e importantes de Sudamérica, dedicada a preservar el pensamiento crítico, la memoria histórica y la producción intelectual de los países andinos."})]}),u.jsxs("div",{className:"heritage-hero-card",children:[u.jsxs("div",{className:"heritage-card-content",children:[u.jsx("span",{className:"heritage-badge font-display",children:"COBERTURA REGIONAL ESPECIALIZADA"}),u.jsx("h3",{className:"font-serif",style:{fontSize:"2rem",color:"#fff",marginBottom:"1rem"},children:"6 Países Andinos Conectados por la Memoria"}),u.jsx("p",{style:{color:"#e7e5e4",fontSize:"1.05rem",lineHeight:1.7,maxWidth:"680px"},children:"La colección reúne libros, tesis, documentos inéditos, investigaciones académicas, publicaciones gubernamentales y folletos de valor histórico incalculable provenientes de las naciones que integraron o limitaron con el mundo andino."})]}),u.jsxs("div",{className:"heritage-card-numbers",children:[u.jsxs("div",{className:"big-stat",children:[u.jsx("span",{className:"big-num font-serif",children:"+300.000"}),u.jsx("span",{className:"big-label",children:"Ejemplares Registrados"})]}),u.jsxs("div",{className:"big-stat",children:[u.jsx("span",{className:"big-num font-serif",children:"6"}),u.jsx("span",{className:"big-label",children:"Naciones Hermenadas"})]})]})]}),u.jsx("div",{className:"countries-grid",children:ba.countries.map((v,S)=>u.jsxs("div",{className:"country-card",children:[u.jsxs("div",{className:"country-header",children:[u.jsx("span",{className:"country-flag",children:v.flag}),u.jsx("h4",{className:"country-name font-serif",children:v.name})]}),u.jsx("p",{className:"country-desc",children:v.desc})]},S))}),u.jsxs("div",{className:"disciplines-box",children:[u.jsx("h3",{className:"font-serif text-center",style:{fontSize:"1.5rem",marginBottom:"1.5rem"},children:"Principales Áreas y Disciplinas de Consulta"}),u.jsx("div",{className:"disciplines-chips",children:["Historia Colonial y Republicana","Arqueología y Culturas Originarias","Filosofía y Ensayística Latinoamericana","Literatura, Narrativa y Poesía Andina","Sociología, Indigenismo y Movimientos Sociales","Minería, Economía y Recursos Naturales","Derecho, Geopolítica y Periodismo Histórico"].map((v,S)=>u.jsxs("div",{className:"discipline-chip",children:[u.jsx(Gv,{size:16,className:"chip-icon"}),u.jsx("span",{children:v})]},S))})]})]}),u.jsx("style",{children:`
        .heritage-section {
          background-color: #f7f3ed;
        }
        .text-center {
          text-align: center;
        }
        .mx-auto {
          margin-left: auto;
          margin-right: auto;
        }
        .heritage-header {
          margin-bottom: 3.5rem;
        }
        .heritage-hero-card {
          background: linear-gradient(135deg, #1c1917 0%, #3a2216 100%);
          border-radius: var(--radius-lg);
          padding: 3rem 2.5rem;
          margin-bottom: 3rem;
          box-shadow: var(--shadow-lg);
          display: grid;
          grid-template-columns: 1fr;
          gap: 2.5rem;
          align-items: center;
          border-left: 6px solid var(--gold-inca);
        }
        @media (min-width: 1024px) {
          .heritage-hero-card {
            grid-template-columns: 1.6fr 1fr;
          }
        }
        .heritage-badge {
          display: inline-block;
          font-size: 0.78rem;
          font-weight: 700;
          color: var(--gold-inca);
          letter-spacing: 0.1em;
          margin-bottom: 0.75rem;
        }
        .heritage-card-numbers {
          display: flex;
          gap: 2rem;
          justify-content: flex-start;
          border-top: 1px solid rgba(255, 255, 255, 0.15);
          padding-top: 1.5rem;
        }
        @media (min-width: 640px) {
          .heritage-card-numbers {
            border-top: none;
            border-left: 1px solid rgba(255, 255, 255, 0.15);
            padding-top: 0;
            padding-left: 2rem;
          }
        }
        .big-stat {
          display: flex;
          flex-direction: column;
        }
        .big-num {
          font-size: 2.5rem;
          font-weight: 700;
          color: var(--gold-inca);
          line-height: 1.1;
        }
        .big-label {
          color: #d6d3d1;
          font-size: 0.85rem;
          font-weight: 500;
        }
        .countries-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1.5rem;
          margin-bottom: 3.5rem;
        }
        @media (min-width: 640px) {
          .countries-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (min-width: 1024px) {
          .countries-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }
        .country-card {
          background: #ffffff;
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-md);
          padding: 1.75rem;
          transition: transform 0.25s ease, box-shadow 0.25s ease;
        }
        .country-card:hover {
          transform: translateY(-4px);
          box-shadow: var(--shadow-md);
          border-color: var(--primary-andina);
        }
        .country-header {
          display: flex;
          align-items: center;
          gap: 0.85rem;
          margin-bottom: 0.75rem;
        }
        .country-flag {
          font-size: 1.8rem;
          line-height: 1;
        }
        .country-name {
          font-size: 1.3rem;
          color: var(--text-dark);
        }
        .country-desc {
          font-size: 0.95rem;
          color: var(--text-muted);
          line-height: 1.5;
        }
        .disciplines-box {
          background: #ffffff;
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-lg);
          padding: 2.5rem 2rem;
        }
        .disciplines-chips {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 0.85rem;
        }
        .discipline-chip {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          background: #fdfaf7;
          border: 1px solid #ebdcd2;
          padding: 0.6rem 1.15rem;
          border-radius: 9999px;
          font-size: 0.92rem;
          font-weight: 500;
          color: #382d27;
        }
        .chip-icon {
          color: var(--primary-andina);
        }
      `})]})}function ap(){const v=S=>{switch(S){case"Film":return u.jsx(Vv,{size:24});case"BookOpen":return u.jsx(Qc,{size:24});case"MessageSquare":return u.jsx($v,{size:24});case"ShoppingBag":return u.jsx(uh,{size:24});default:return u.jsx(Vc,{size:24})}};return u.jsxs("section",{id:"cultura",className:"section culture-section",children:[u.jsxs("div",{className:"container",children:[u.jsxs("div",{className:"text-center culture-header",children:[u.jsxs("div",{className:"section-tag",children:[u.jsx(Vc,{size:14}),u.jsx("span",{children:"Actividades y Encuentros"})]}),u.jsx("h2",{className:"section-title",children:"Un espacio vivo para compartir conocimiento"}),u.jsx("p",{className:"section-desc mx-auto",children:"La Biblioteca Inca trasciende la consulta pasiva de libros: es una plataforma activa para la tertulia, la apreciación artística y el intercambio multidisciplinario."})]}),u.jsx("div",{className:"activities-grid",children:ba.activities.map(S=>u.jsxs("div",{className:"activity-card",children:[u.jsxs("div",{className:"activity-img-wrapper",children:[u.jsx("img",{src:S.image,alt:S.title,className:"activity-img"}),u.jsx("div",{className:"activity-icon-badge",children:v(S.icon)})]}),u.jsxs("div",{className:"activity-body",children:[u.jsx("h3",{className:"activity-title font-serif",children:S.title}),u.jsx("p",{className:"activity-text",children:S.desc})]})]},S.id))})]}),u.jsx("style",{children:`
        .culture-section {
          background-color: #ffffff;
        }
        .text-center {
          text-align: center;
        }
        .mx-auto {
          margin-left: auto;
          margin-right: auto;
        }
        .culture-header {
          margin-bottom: 3.5rem;
        }
        .activities-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 2rem;
        }
        @media (min-width: 640px) {
          .activities-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (min-width: 1024px) {
          .activities-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }
        .activity-card {
          background: #ffffff;
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-lg);
          overflow: hidden;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          display: flex;
          flex-direction: column;
        }
        .activity-card:hover {
          transform: translateY(-5px);
          box-shadow: var(--shadow-lg);
          border-color: #dfcfc2;
        }
        .activity-img-wrapper {
          position: relative;
          height: 220px;
          overflow: hidden;
        }
        .activity-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s ease;
        }
        .activity-card:hover .activity-img {
          transform: scale(1.06);
        }
        .activity-icon-badge {
          position: absolute;
          top: 1rem;
          right: 1rem;
          width: 44px;
          height: 44px;
          background: rgba(28, 25, 23, 0.85);
          backdrop-filter: blur(6px);
          color: var(--gold-inca);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .activity-body {
          padding: 1.75rem 1.5rem;
          display: flex;
          flex-direction: column;
          flex-grow: 1;
        }
        .activity-title {
          font-size: 1.35rem;
          margin-bottom: 0.75rem;
          color: #1c1917;
        }
        .activity-text {
          font-size: 0.95rem;
          color: var(--text-muted);
          line-height: 1.6;
        }
      `})]})}function tp(){const v=S=>{switch(S){case"GraduationCap":return u.jsx(Qv,{size:24});case"Globe":return u.jsx(k0,{size:24});case"Home":return u.jsx(Zv,{size:24});case"Heart":return u.jsx(Us,{size:24});default:return u.jsx(Us,{size:24})}};return u.jsxs("section",{id:"impacto",className:"section impact-section",children:[u.jsxs("div",{className:"container",children:[u.jsxs("div",{className:"text-center impact-header",children:[u.jsxs("div",{className:"section-tag",children:[u.jsx(Us,{size:14}),u.jsx("span",{children:"Compromiso Comunitario"})]}),u.jsx("h2",{className:"section-title",children:"El conocimiento también transforma vidas"}),u.jsx("p",{className:"section-desc mx-auto",children:"La trayectoria de la Biblioteca Inca ha demostrado que la cultura es una herramienta potente de desarrollo humano. Sus acciones han trascendido los anaqueles para tocar directamente a la comunidad y a la investigación global."})]}),u.jsx("div",{className:"impact-grid",children:ba.socialImpact.map((S,T)=>u.jsxs("div",{className:"impact-card",children:[u.jsx("div",{className:"impact-icon-box",children:v(S.icon)}),u.jsx("h3",{className:"impact-card-title",children:S.title}),u.jsx("p",{className:"impact-card-desc",children:S.desc})]},T))}),u.jsx("div",{className:"audiences-banner",children:u.jsxs("div",{className:"audiences-content",children:[u.jsxs("div",{className:"audiences-left",children:[u.jsxs("span",{className:"section-tag",style:{background:"rgba(255,255,255,0.12)",color:"#fed7aa"},children:[u.jsx(Iv,{size:14}),u.jsx("span",{children:"Comunidad Diversa"})]}),u.jsx("h3",{className:"font-serif",style:{fontSize:"1.85rem",color:"#fff",margin:"0.75rem 0"},children:"Un espacio de puertas abiertas"}),u.jsx("p",{style:{color:"#e7e5e4",fontSize:"1rem",lineHeight:1.6},children:"Diseñada para acoger y nutrir las inquietudes intelectuales de múltiples disciplinas, generando sinergia entre el saber académico riguroso y el amor ciudadano por los libros."})]}),u.jsx("div",{className:"audiences-list",children:ba.audiences.map((S,T)=>u.jsxs("div",{className:"audience-item",children:[u.jsx(Y0,{size:18,color:"#f59e0b"}),u.jsx("span",{children:S})]},T))})]})})]}),u.jsx("style",{children:`
        .impact-section {
          background-color: #fcfaf7;
        }
        .text-center {
          text-align: center;
        }
        .mx-auto {
          margin-left: auto;
          margin-right: auto;
        }
        .impact-header {
          margin-bottom: 3.5rem;
        }
        .impact-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 2rem;
          margin-bottom: 4rem;
        }
        @media (min-width: 640px) {
          .impact-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (min-width: 1024px) {
          .impact-grid {
            grid-template-columns: repeat(4, 1fr);
          }
        }
        .impact-card {
          background: #ffffff;
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-lg);
          padding: 2.25rem 1.75rem;
          transition: all 0.3s ease;
          display: flex;
          flex-direction: column;
        }
        .impact-card:hover {
          transform: translateY(-4px);
          box-shadow: var(--shadow-md);
          border-color: var(--primary-andina);
        }
        .impact-icon-box {
          width: 52px;
          height: 52px;
          border-radius: 12px;
          background: rgba(153, 59, 29, 0.08);
          color: var(--primary-andina);
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 1.25rem;
        }
        .impact-card-title {
          font-size: 1.25rem;
          font-family: var(--font-serif);
          margin-bottom: 0.75rem;
          color: #1a1614;
        }
        .impact-card-desc {
          font-size: 0.92rem;
          color: var(--text-muted);
          line-height: 1.6;
        }
        .audiences-banner {
          background: linear-gradient(135deg, #292524 0%, #1c1917 100%);
          border-radius: var(--radius-lg);
          padding: 3rem 2.5rem;
          box-shadow: var(--shadow-lg);
        }
        .audiences-content {
          display: grid;
          grid-template-columns: 1fr;
          gap: 2.5rem;
          align-items: center;
        }
        @media (min-width: 1024px) {
          .audiences-content {
            grid-template-columns: 1fr 1.2fr;
          }
        }
        .audiences-list {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1rem;
        }
        @media (min-width: 640px) {
          .audiences-list {
            grid-template-columns: 1fr 1fr;
          }
        }
        .audience-item {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          color: #f5f5f4;
          font-size: 0.95rem;
          font-weight: 500;
          background: rgba(255, 255, 255, 0.05);
          padding: 0.75rem 1rem;
          border-radius: var(--radius-sm);
          border: 1px solid rgba(255, 255, 255, 0.1);
        }
      `})]})}function lp(){return u.jsxs("section",{id:"libreria",className:"section bookstore-section",children:[u.jsx("div",{className:"container",children:u.jsxs("div",{className:"bookstore-grid",children:[u.jsxs("div",{className:"bookstore-content",children:[u.jsxs("div",{className:"section-tag",children:[u.jsx(uh,{size:14}),u.jsx("span",{children:"Espacio de Circulación"})]}),u.jsx("h2",{className:"section-title",children:"Descubre, encuentra y conserva conocimiento"}),u.jsxs("p",{className:"bookstore-desc",children:["Además de ser un repositorio patrimonial para consulta e investigación, la Biblioteca Inca cuenta con un ",u.jsx("strong",{children:"espacio de librería"})," donde lectores, coleccionistas y estudiantes pueden adquirir obras selectas y títulos especializados."]}),u.jsxs("div",{className:"bookstore-features",children:[u.jsxs("div",{className:"b-feature",children:[u.jsx("span",{className:"b-dot"}),u.jsxs("div",{children:[u.jsx("strong",{children:"Obras Especializadas:"})," Títulos de historia, antropología, sociología y letras latinoamericanas."]})]}),u.jsxs("div",{className:"b-feature",children:[u.jsx("span",{className:"b-dot"}),u.jsxs("div",{children:[u.jsx("strong",{children:"Conservación y Fomento:"})," Cada adquisición contribuye directamente a mantener activa la circulación de libros y el cuidado del acervo."]})]}),u.jsxs("div",{className:"b-feature",children:[u.jsx("span",{className:"b-dot"}),u.jsxs("div",{children:[u.jsx("strong",{children:"Visitas y Catálogo:"})," Consulta las modalidades de visita y disponibilidad de títulos para coleccionistas."]})]})]}),u.jsx("div",{className:"bookstore-action",children:u.jsxs("a",{href:ba.linktree,target:"_blank",rel:"noopener noreferrer",className:"btn btn-primary",children:[u.jsx("span",{children:"Consultar Obras y Novedades"}),u.jsx(di,{size:17})]})})]}),u.jsx("div",{className:"bookstore-visual",children:u.jsxs("div",{className:"bookstore-img-box",children:[u.jsx("img",{src:"https://images.openai.com/static-rsc-4/xG7hZm_uIfPeHmojshuvhgTR5zYNLWbGeGjM3JfoB0KT7nQeLrHvR9vLE1BuOAcoMihmh9OomRNW3DsTK-Vmm8lxsmLIMuBMmg2Acu13nUuC65jKnnXHLiANb2HMvbGlaBF-S5f9XCAuYLf8us2zvzPfIQNamhM5I4ScrDurNgU?purpose=inline",alt:"Ambiente de librería y café literario",className:"bookstore-img"}),u.jsxs("div",{className:"bookstore-badge",children:[u.jsx(Vc,{size:16,color:"#c9822b"}),u.jsx("span",{children:"Libros de Ocasión y Joyas Editoriales"})]})]})})]})}),u.jsx("style",{children:`
        .bookstore-section {
          background-color: #ffffff;
        }
        .bookstore-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 3.5rem;
          align-items: center;
        }
        @media (min-width: 1024px) {
          .bookstore-grid {
            grid-template-columns: 1.15fr 0.85fr;
          }
        }
        .bookstore-desc {
          font-size: 1.1rem;
          color: var(--text-muted);
          line-height: 1.7;
          margin-bottom: 2rem;
        }
        .bookstore-features {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
          margin-bottom: 2.5rem;
        }
        .b-feature {
          display: flex;
          align-items: flex-start;
          gap: 0.85rem;
          font-size: 0.98rem;
          color: #374151;
        }
        .b-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: var(--gold-inca);
          margin-top: 0.5rem;
          flex-shrink: 0;
        }
        .bookstore-visual {
          position: relative;
        }
        .bookstore-img-box {
          position: relative;
          border-radius: var(--radius-lg);
          overflow: hidden;
          box-shadow: var(--shadow-lg);
        }
        .bookstore-img {
          width: 100%;
          height: 420px;
          object-fit: cover;
        }
        .bookstore-badge {
          position: absolute;
          bottom: 1.5rem;
          left: 1.5rem;
          background: rgba(28, 25, 23, 0.9);
          backdrop-filter: blur(8px);
          color: #ffffff;
          padding: 0.65rem 1.15rem;
          border-radius: 9999px;
          display: flex;
          align-items: center;
          gap: 0.6rem;
          font-size: 0.85rem;
          font-weight: 600;
        }
      `})]})}function np(){const v=[{title:"Patrimonio que merece preservarse",desc:"Protección física, catalogación moderna y conservación preventiva de una colección única de +300.000 ejemplares.",icon:"ShieldCheck"},{title:"Cultura que merece difundirse",desc:"Digitalización de archivos raros y fomento del conocimiento andino hacia colegios, universidades y la sociedad civil.",icon:"Sparkles"},{title:"Alianzas Internacionales",desc:"Convenios con fundaciones, universidades e institutos de investigación interesados en la memoria andina.",icon:"Building2"},{title:"Hacia la Autosustentabilidad",desc:"Construcción de un modelo institucional sólido que garantice el futuro del legado a largo plazo.",icon:"HeartHandshake"}];return u.jsxs("section",{id:"colabora",className:"section collaborate-section",children:[u.jsx("div",{className:"container",children:u.jsxs("div",{className:"collaborate-box",children:[u.jsxs("div",{className:"text-center",children:[u.jsxs("div",{className:"section-tag",style:{background:"rgba(201, 130, 43, 0.15)",color:"var(--gold-inca)"},children:[u.jsx(ws,{size:14}),u.jsx("span",{children:"Colaboración y Futuro"})]}),u.jsx("h2",{className:"section-title",style:{color:"#ffffff"},children:"Sé parte de nuestro legado"}),u.jsx("p",{className:"collaborate-intro mx-auto",children:"La conservación del patrimonio cultural es una responsabilidad compartida. Buscamos establecer alianzas estratégicas y vínculos institucionales con entidades, fundaciones y personas que valoren la riqueza intelectual de América Latina."})]}),u.jsx("div",{className:"pillars-grid",children:v.map((S,T)=>u.jsxs("div",{className:"pillar-item",children:[u.jsxs("div",{className:"pillar-badge",children:["0",T+1]}),u.jsx("h3",{className:"pillar-title font-serif",children:S.title}),u.jsx("p",{className:"pillar-desc",children:S.desc})]},T))}),u.jsxs("div",{className:"collaborate-action-card",children:[u.jsxs("div",{className:"action-text",children:[u.jsx("h3",{className:"font-serif",style:{fontSize:"1.6rem",color:"#1c1917",marginBottom:"0.6rem"},children:"¿Representas a una universidad, fundación o deseas colaborar?"}),u.jsx("p",{style:{color:"var(--text-muted)",fontSize:"0.98rem",lineHeight:1.6},children:"Estamos abiertos a iniciativas de conservación, investigación conjunta, pasantías académicas y apoyo institucional."})]}),u.jsx("div",{className:"action-button-wrap",children:u.jsxs("a",{href:"#contacto",className:"btn btn-primary",style:{padding:"0.95rem 2rem"},children:[u.jsx("span",{children:"Iniciar Diálogo Institucional"}),u.jsx(Mv,{size:18})]})})]})]})}),u.jsx("style",{children:`
        .collaborate-section {
          background-color: #f7f3ed;
        }
        .text-center {
          text-align: center;
        }
        .mx-auto {
          margin-left: auto;
          margin-right: auto;
        }
        .collaborate-box {
          background: linear-gradient(145deg, #1c1917 0%, #291c14 100%);
          border-radius: var(--radius-lg);
          padding: 4.5rem 2.5rem;
          color: #ffffff;
          box-shadow: var(--shadow-lg);
          border: 1px solid rgba(255, 255, 255, 0.08);
        }
        @media (max-width: 640px) {
          .collaborate-box {
            padding: 3rem 1.5rem;
          }
        }
        .collaborate-intro {
          font-size: 1.12rem;
          color: #d6d3d1;
          max-width: 720px;
          line-height: 1.7;
          margin-bottom: 3.5rem;
        }
        .pillars-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1.75rem;
          margin-bottom: 3.5rem;
        }
        @media (min-width: 640px) {
          .pillars-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (min-width: 1024px) {
          .pillars-grid {
            grid-template-columns: repeat(4, 1fr);
          }
        }
        .pillar-item {
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(255, 255, 255, 0.1);
          padding: 2rem 1.5rem;
          border-radius: var(--radius-md);
          position: relative;
          transition: transform 0.25s ease, background 0.25s ease;
        }
        .pillar-item:hover {
          transform: translateY(-3px);
          background: rgba(255, 255, 255, 0.07);
          border-color: var(--gold-inca);
        }
        .pillar-badge {
          font-size: 1.25rem;
          font-weight: 800;
          color: var(--gold-inca);
          margin-bottom: 1rem;
          font-family: var(--font-display);
        }
        .pillar-title {
          font-size: 1.2rem;
          color: #ffffff;
          margin-bottom: 0.75rem;
        }
        .pillar-desc {
          font-size: 0.92rem;
          color: #a8a29e;
          line-height: 1.6;
        }
        .collaborate-action-card {
          background: #ffffff;
          border-radius: var(--radius-md);
          padding: 2.25rem;
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
          justify-content: space-between;
          align-items: center;
        }
        @media (min-width: 768px) {
          .collaborate-action-card {
            flex-direction: row;
          }
        }
        .action-text {
          max-width: 620px;
        }
      `})]})}function ip(){const[v,S]=I.useState({nombre:"",email:"",interes:"visita",mensaje:""}),[T,f]=I.useState(!1),O=j=>{j.preventDefault(),f(!0)};return u.jsxs("section",{id:"contacto",className:"section contact-section",children:[u.jsx("div",{className:"container",children:u.jsxs("div",{className:"contact-grid",children:[u.jsxs("div",{className:"contact-info",children:[u.jsxs("div",{className:"section-tag",children:[u.jsx(Gs,{size:14}),u.jsx("span",{children:"Visítanos y Conecta"})]}),u.jsx("h2",{className:"section-title",children:"Encuéntranos en Cochabamba"}),u.jsx("p",{className:"contact-desc",children:"Un rincón histórico de encuentro con las letras andinas en el corazón de Bolivia."}),u.jsxs("div",{className:"info-cards",children:[u.jsxs("div",{className:"info-card",children:[u.jsx("div",{className:"info-icon",children:u.jsx(Gs,{size:22})}),u.jsxs("div",{className:"info-details",children:[u.jsx("span",{className:"info-label",children:"Dirección"}),u.jsx("p",{className:"info-val",children:ba.address}),u.jsx("span",{className:"info-sub",children:ba.location})]})]}),u.jsxs("div",{className:"info-card",children:[u.jsx("div",{className:"info-icon",children:u.jsx(k0,{size:22})}),u.jsxs("div",{className:"info-details",children:[u.jsx("span",{className:"info-label",children:"Canales Oficiales y Redes"}),u.jsxs("a",{href:ba.linktree,target:"_blank",rel:"noopener noreferrer",className:"info-link",children:[u.jsx("span",{children:"linktr.ee/bibliotecainca"}),u.jsx(di,{size:14})]})]})]}),u.jsxs("div",{className:"schedule-alert",children:[u.jsx(qv,{size:20,className:"alert-icon"}),u.jsxs("div",{children:[u.jsx("strong",{children:"Modalidad de Visita y Horarios:"}),u.jsx("p",{children:"Las visitas a las salas y colecciones se gestionan con modalidades especiales y eventos programados. Recomendamos consultar previamente a través de sus canales oficiales para coordinar su visita."})]})]}),u.jsxs("div",{className:"press-links-box",children:[u.jsx("span",{className:"press-title font-display",children:"COBERTURA PERIODÍSTICA:"}),u.jsxs("div",{className:"press-links",children:[u.jsxs("a",{href:"https://www.lostiempos.com/oh/actualidad/20251117/biblioteca-inca-mas-300-mil-libros-seis-paises-y-un-legado-historico",target:"_blank",rel:"noopener noreferrer",className:"press-tag",children:[u.jsx(z0,{size:14}),u.jsx("span",{children:"Reportaje Los Tiempos"})]}),u.jsxs("a",{href:"https://www.opinion.com.bo/cultura/biblioteca-inca-abre-puertas-visitas-ventas/20251006140116981218.amp.html",target:"_blank",rel:"noopener noreferrer",className:"press-tag",children:[u.jsx(z0,{size:14}),u.jsx("span",{children:"Artículo Diario Opinión"})]})]})]})]})]}),u.jsxs("div",{className:"contact-form-card",children:[u.jsx("h3",{className:"font-serif",style:{fontSize:"1.75rem",marginBottom:"0.5rem"},children:"Envíanos un mensaje"}),u.jsx("p",{style:{color:"var(--text-muted)",fontSize:"0.95rem",marginBottom:"2rem"},children:"Para coordinar visitas académicas, consultas bibliográficas, propuestas de donación o alianzas culturales."}),T?u.jsxs("div",{className:"form-success",children:[u.jsx(Bv,{size:48,color:"#16a34a"}),u.jsx("h4",{className:"font-serif",style:{fontSize:"1.35rem",marginTop:"1rem",marginBottom:"0.5rem"},children:"¡Mensaje Enviado!"}),u.jsx("p",{style:{color:"var(--text-muted)",fontSize:"0.95rem"},children:"Gracias por tu interés en la Biblioteca Inca. También puedes contactar directamente a través del enlace de Linktree."}),u.jsx("button",{type:"button",onClick:()=>f(!1),className:"btn btn-outline",style:{marginTop:"1.5rem"},children:"Enviar otra consulta"})]}):u.jsxs("form",{onSubmit:O,className:"actual-form",children:[u.jsxs("div",{className:"form-group",children:[u.jsx("label",{htmlFor:"nombre",children:"Nombre Completo *"}),u.jsx("input",{type:"text",id:"nombre",required:!0,placeholder:"Ej. Dra. Carmen Mendoza",value:v.nombre,onChange:j=>S({...v,nombre:j.target.value})})]}),u.jsxs("div",{className:"form-group",children:[u.jsx("label",{htmlFor:"email",children:"Correo Electrónico *"}),u.jsx("input",{type:"email",id:"email",required:!0,placeholder:"ejemplo@universidad.edu",value:v.email,onChange:j=>S({...v,email:j.target.value})})]}),u.jsxs("div",{className:"form-group",children:[u.jsx("label",{htmlFor:"interes",children:"Motivo de Contacto"}),u.jsxs("select",{id:"interes",value:v.interes,onChange:j=>S({...v,interes:j.target.value}),children:[u.jsx("option",{value:"visita",children:"Coordinar Visita / Lectura"}),u.jsx("option",{value:"investigacion",children:"Investigación Académica / Tesis"}),u.jsx("option",{value:"alianza",children:"Alianza Institucional o Donación"}),u.jsx("option",{value:"libreria",children:"Consulta sobre Librería y Ejemplares"}),u.jsx("option",{value:"otro",children:"Otro Motivo"})]})]}),u.jsxs("div",{className:"form-group",children:[u.jsx("label",{htmlFor:"mensaje",children:"Mensaje o Detalle"}),u.jsx("textarea",{id:"mensaje",rows:"4",required:!0,placeholder:"Escribe brevemente tu consulta o interés institucional...",value:v.mensaje,onChange:j=>S({...v,mensaje:j.target.value})})]}),u.jsxs("button",{type:"submit",className:"btn btn-primary",style:{width:"100%",marginTop:"0.5rem"},children:[u.jsx(Fv,{size:18}),u.jsx("span",{children:"Enviar Mensaje"})]})]})]})]})}),u.jsx("style",{children:`
        .contact-section {
          background-color: #ffffff;
        }
        .contact-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 4rem;
          align-items: flex-start;
        }
        @media (min-width: 1024px) {
          .contact-grid {
            grid-template-columns: 1fr 1fr;
          }
        }
        .contact-desc {
          font-size: 1.1rem;
          color: var(--text-muted);
          line-height: 1.7;
          margin-bottom: 2.5rem;
        }
        .info-cards {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }
        .info-card {
          display: flex;
          align-items: flex-start;
          gap: 1.25rem;
          background: #fdfaf7;
          border: 1px solid var(--border-subtle);
          padding: 1.5rem;
          border-radius: var(--radius-md);
        }
        .info-icon {
          width: 44px;
          height: 44px;
          border-radius: 10px;
          background: rgba(153, 59, 29, 0.1);
          color: var(--primary-andina);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .info-details {
          display: flex;
          flex-direction: column;
        }
        .info-label {
          font-size: 0.8rem;
          font-weight: 700;
          text-transform: uppercase;
          color: var(--primary-andina);
          letter-spacing: 0.05em;
          margin-bottom: 0.25rem;
        }
        .info-val {
          font-size: 1.05rem;
          font-weight: 600;
          color: var(--text-dark);
          line-height: 1.4;
        }
        .info-sub {
          font-size: 0.9rem;
          color: var(--text-muted);
        }
        .info-link {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          color: var(--primary-andina);
          font-weight: 600;
          margin-top: 0.25rem;
        }
        .info-link:hover {
          text-decoration: underline;
        }
        .schedule-alert {
          background: #fffbeb;
          border-left: 4px solid #f59e0b;
          padding: 1.25rem;
          border-radius: 0 var(--radius-md) var(--radius-md) 0;
          display: flex;
          gap: 1rem;
          font-size: 0.92rem;
          color: #92400e;
          line-height: 1.55;
        }
        .alert-icon {
          flex-shrink: 0;
          color: #d97706;
          margin-top: 0.1rem;
        }
        .schedule-alert strong {
          display: block;
          margin-bottom: 0.35rem;
        }
        .press-links-box {
          margin-top: 1rem;
        }
        .press-title {
          font-size: 0.8rem;
          font-weight: 700;
          color: var(--text-muted);
          display: block;
          margin-bottom: 0.75rem;
        }
        .press-links {
          display: flex;
          flex-wrap: wrap;
          gap: 0.75rem;
        }
        .press-tag {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background: #f5f5f4;
          border: 1px solid #e7e5e4;
          padding: 0.45rem 0.9rem;
          border-radius: 9999px;
          font-size: 0.85rem;
          color: var(--text-dark);
          transition: background 0.2s ease;
        }
        .press-tag:hover {
          background: #e7e5e4;
          color: var(--primary-andina);
        }
        .contact-form-card {
          background: #fdfaf7;
          border: 1px solid var(--border-subtle);
          padding: 2.75rem 2.25rem;
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow-sm);
        }
        .actual-form {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }
        .form-group {
          display: flex;
          flex-direction: column;
          gap: 0.4rem;
        }
        .form-group label {
          font-size: 0.88rem;
          font-weight: 600;
          color: #374151;
        }
        .form-group input,
        .form-group select,
        .form-group textarea {
          width: 100%;
          padding: 0.8rem 1rem;
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-sm);
          font-family: inherit;
          font-size: 0.95rem;
          background: #ffffff;
          transition: border-color 0.2s ease;
        }
        .form-group input:focus,
        .form-group select:focus,
        .form-group textarea:focus {
          outline: none;
          border-color: var(--primary-andina);
        }
        .form-success {
          text-align: center;
          padding: 2.5rem 1rem;
        }
      `})]})}function cp(){const v=()=>{window.scrollTo({top:0,behavior:"smooth"})};return u.jsxs("footer",{className:"site-footer",children:[u.jsx("div",{className:"inca-pattern-border"}),u.jsxs("div",{className:"container footer-content",children:[u.jsxs("div",{className:"footer-top",children:[u.jsxs("div",{className:"footer-brand",children:[u.jsxs("div",{className:"brand-header",children:[u.jsx("div",{className:"footer-icon",children:u.jsx(Qc,{size:24,color:"#fff"})}),u.jsxs("div",{children:[u.jsx("h3",{className:"font-display",style:{fontSize:"1.25rem",color:"#fff",letterSpacing:"0.08em"},children:"BIBLIOTECA INCA"}),u.jsx("span",{style:{fontSize:"0.75rem",color:"#a8a29e",textTransform:"uppercase"},children:"Instituto de Cultura Andina"})]})]}),u.jsx("p",{className:"footer-motto",children:ba.tagline}),u.jsx("p",{className:"footer-loc",children:"Cochabamba, Bolivia · Desde 1985"})]}),u.jsxs("div",{className:"footer-links-group",children:[u.jsx("span",{className:"footer-col-title font-display",children:"SECCIONES"}),u.jsxs("div",{className:"footer-nav",children:[u.jsx("a",{href:"#inicio",children:"Inicio"}),u.jsx("a",{href:"#/espacios",children:"Nuestros Espacios"}),u.jsx("a",{href:"#nosotros",children:"Nosotros e Historia"}),u.jsx("a",{href:"#patrimonio",children:"Patrimonio (+300.000 libros)"}),u.jsx("a",{href:"#cultura",children:"Actividades Culturales"}),u.jsx("a",{href:"#impacto",children:"Impacto Social"}),u.jsx("a",{href:"#libreria",children:"Librería"}),u.jsx("a",{href:"#colabora",children:"Alianzas y Donaciones"})]})]}),u.jsxs("div",{className:"footer-links-group",children:[u.jsx("span",{className:"footer-col-title font-display",children:"PAÍSES DE COLECCIÓN"}),u.jsxs("div",{className:"footer-nav",children:[u.jsx("span",{children:"🇧🇴 Bolivia"}),u.jsx("span",{children:"🇵🇪 Perú"}),u.jsx("span",{children:"🇪🇨 Ecuador"}),u.jsx("span",{children:"🇨🇴 Colombia"}),u.jsx("span",{children:"🇻🇪 Venezuela"}),u.jsx("span",{children:"🇨🇱 Chile"})]})]}),u.jsxs("div",{className:"footer-links-group",children:[u.jsx("span",{className:"footer-col-title font-display",children:"OFICIAL"}),u.jsxs("div",{className:"footer-nav",children:[u.jsxs("a",{href:ba.linktree,target:"_blank",rel:"noopener noreferrer",className:"external-item",children:[u.jsx("span",{children:"Linktree Institucional"}),u.jsx(di,{size:14})]}),u.jsxs("a",{href:"https://www.lostiempos.com/oh/actualidad/20251117/biblioteca-inca-mas-300-mil-libros-seis-paises-y-un-legado-historico",target:"_blank",rel:"noopener noreferrer",className:"external-item",children:[u.jsx("span",{children:"Reportaje Los Tiempos"}),u.jsx(di,{size:14})]}),u.jsxs("a",{href:"https://www.opinion.com.bo/cultura/biblioteca-inca-abre-puertas-visitas-ventas/20251006140116981218.amp.html",target:"_blank",rel:"noopener noreferrer",className:"external-item",children:[u.jsx("span",{children:"Nota Diario Opinión"}),u.jsx(di,{size:14})]})]})]})]}),u.jsxs("div",{className:"footer-bottom",children:[u.jsxs("p",{className:"copy-text",children:["© ",new Date().getFullYear()," Biblioteca Inca — Instituto de Cultura Andina. Preservando el legado de Don Alfredo Montalvo."]}),u.jsxs("button",{onClick:v,className:"scroll-top-btn","aria-label":"Volver arriba",children:[u.jsx("span",{children:"Volver arriba"}),u.jsx(Rv,{size:16})]})]})]}),u.jsx("style",{children:`
        .site-footer {
          background-color: #171412;
          color: #a8a29e;
          padding-top: 0;
        }
        .footer-content {
          padding-top: 4.5rem;
          padding-bottom: 3rem;
        }
        .footer-top {
          display: grid;
          grid-template-columns: 1fr;
          gap: 3rem;
          margin-bottom: 3.5rem;
        }
        @media (min-width: 640px) {
          .footer-top {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (min-width: 1024px) {
          .footer-top {
            grid-template-columns: 1.5fr 1fr 1fr 1.2fr;
          }
        }
        .brand-header {
          display: flex;
          align-items: center;
          gap: 0.85rem;
          margin-bottom: 1.25rem;
        }
        .footer-icon {
          width: 40px;
          height: 40px;
          border-radius: 10px;
          background: var(--primary-andina);
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .footer-motto {
          color: #e7e5e4;
          font-style: italic;
          font-size: 0.95rem;
          margin-bottom: 0.75rem;
          line-height: 1.5;
        }
        .footer-loc {
          font-size: 0.85rem;
          color: #78716c;
        }
        .footer-col-title {
          font-size: 0.8rem;
          font-weight: 700;
          color: #f5f5f4;
          letter-spacing: 0.1em;
          display: block;
          margin-bottom: 1.25rem;
        }
        .footer-nav {
          display: flex;
          flex-direction: column;
          gap: 0.7rem;
          font-size: 0.9rem;
        }
        .footer-nav a {
          transition: color 0.2s ease;
        }
        .footer-nav a:hover {
          color: #ffffff;
        }
        .external-item {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
        }
        .footer-bottom {
          padding-top: 2rem;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
          display: flex;
          flex-direction: column;
          gap: 1rem;
          justify-content: space-between;
          align-items: center;
          font-size: 0.85rem;
        }
        @media (min-width: 640px) {
          .footer-bottom {
            flex-direction: row;
          }
        }
        .scroll-top-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          color: #d6d3d1;
          font-size: 0.85rem;
          transition: color 0.2s ease;
        }
        .scroll-top-btn:hover {
          color: #ffffff;
        }
      `})]})}const fi=[{id:"salon-montalvo",number:"01",name:"Salón Montalvo",tag:"Auditorio y Diálogo Cultural",subtitle:"Escenario principal para presentaciones, conferencias y cine-debate",description:"Nombrado en homenaje a Don Alfredo Montalvo, fundador de la institución en 1985. Es un recinto cálido y versátil diseñado para acoger presentaciones de libros, coloquios académicos, mesas de periodismo andino y ciclos de proyecciones cinematográficas.",highlights:["Presentaciones de obras e investigaciones recientes","Ciclos de cine de autor y cine-debate comunitario","Encuentros de periodistas, escritores e historiadores","Acústica e iluminación preparadas para eventos culturales"],schedule:"Eventos programados y reservas institucionales",coverImage:Za.historiaAmbientes||Za.portadaAmbientes,gallery:[Za.historiaAmbientes||Za.portadaAmbientes,"https://images.unsplash.com/photo-1513705215874-6888a1801116?auto=format&fit=crop&w=1400&q=85","https://images.unsplash.com/photo-1762791111002-6e5f5544df0f?auto=format&fit=crop&w=1400&q=85"]},{id:"jatata-frutillar",number:"02",name:"Jatata Frutillar",tag:"Encuentro Comunitario y Tradición",subtitle:"Ambiente techado en armonía con la arquitectura tradicional boliviana",description:"Un espacio distintivo dentro del predio de El Frutillar que evoca la hospitalidad andino-amazónica bajo su cubierta característica de jatata. Ideal para talleres participativos, tertulias literarias, actividades inmersivas y convivencia cultural.",highlights:["Arquitectura tradicional con cubierta artesanal de jatata","Talleres culturales, círculos de lectura y actividades inmersivas","Espacio abierto y ventilado en contacto directo con los jardines","Punto de reunión para delegaciones estudiantiles y visitantes"],schedule:"Actividades culturales, talleres y visitas guiadas",coverImage:Za.portadaAmbientes,gallery:[Za.portadaAmbientes,"https://images.unsplash.com/photo-1572376819224-abcd703bf2bc?auto=format&fit=crop&w=1400&q=85","https://images.unsplash.com/photo-1769092992534-f2d0210162b9?auto=format&fit=crop&w=1400&q=85"]},{id:"jardines",number:"03",name:"Jardines",tag:"Naturaleza y Lectura al Aire Libre",subtitle:"Pulmón verde de calma, contemplación y encuentro en El Frutillar",description:"Rodeando los pabellones de la biblioteca, los jardines ofrecen un remanso silencioso entre árboles y vegetación cochabambina. Invitan a la lectura pausada al aire libre, ferias del libro en el patio y jornadas culturales bajo el sol del valle.",highlights:["Áreas verdes para lectura tranquila e intercambio entre lectores","Escenario natural para ferias de libros, recitales y música","Recorridos paisajísticos que conectan todos los ambientes del predio","Entorno sereno alejado del ruido urbano en la zona El Frutillar"],schedule:"Acceso durante el horario de atención y jornadas especiales",coverImage:"https://images.unsplash.com/photo-1572376819224-abcd703bf2bc?auto=format&fit=crop&w=1600&q=85",gallery:["https://images.unsplash.com/photo-1572376819224-abcd703bf2bc?auto=format&fit=crop&w=1400&q=85",Za.portadaAmbientes,"https://images.unsplash.com/photo-1770131748972-b1a08d57efbc?auto=format&fit=crop&w=1400&q=85"]},{id:"biblioteca",number:"04",name:"Biblioteca",tag:"Archivo y Consulta Especializada",subtitle:"Corazón patrimonial con más de 300.000 ejemplares de seis países andinos",description:"Las salas de lectura y estanterías resguardan una de las colecciones latinoamericanas más importantes de la región: historia, sociología, literatura, minería, antropología y publicaciones periódicas de Bolivia, Perú, Ecuador, Colombia, Venezuela y Chile.",highlights:["Más de 300.000 volúmenes y colecciones de 6 repúblicas andinas","Mesas de estudio para investigadores, tesistas y universitarios","Fondos reconocidos por ARL y el proyecto internacional LARRP","Orientación bibliográfica y consulta de fuentes primarias"],schedule:"Consulta en sala previa coordinación y horarios de atención",coverImage:"https://images.unsplash.com/photo-1513705215874-6888a1801116?auto=format&fit=crop&w=1600&q=85",gallery:["https://images.unsplash.com/photo-1513705215874-6888a1801116?auto=format&fit=crop&w=1400&q=85","https://images.unsplash.com/photo-1770131748972-b1a08d57efbc?auto=format&fit=crop&w=1400&q=85",Za.historiaAmbientes||Za.portadaAmbientes]},{id:"libreria",number:"05",name:"Librería",tag:"Publicaciones y Libros de Ocasión",subtitle:"Obras andinas, ejemplares especiales y ediciones para llevar a casa",description:"Un rincón dedicado a la circulación viva del libro. Quienes nos visitan pueden descubrir volúmenes históricos duplicados, libros de ocasión, ensayos latinoamericanos y publicaciones culturales cuyo aporte sostiene la preservación del archivo.",highlights:["Selección curada de literatura boliviana y pensamiento andino","Libros de ocasión, primeras ediciones y títulos difíciles de hallar","Adquisición solidaria que apoya el mantenimiento de la institución","Asesoramiento personalizado para lectores y coleccionistas"],schedule:"Abierta durante visitas, eventos y atención al público",coverImage:"https://images.unsplash.com/photo-1769092992534-f2d0210162b9?auto=format&fit=crop&w=1600&q=85",gallery:["https://images.unsplash.com/photo-1769092992534-f2d0210162b9?auto=format&fit=crop&w=1400&q=85","https://images.unsplash.com/photo-1762791111002-6e5f5544df0f?auto=format&fit=crop&w=1400&q=85","https://images.unsplash.com/photo-1513705215874-6888a1801116?auto=format&fit=crop&w=1400&q=85"]}];function up({space:v,reversed:S,onOpenLightbox:T}){const f=v.gallery&&v.gallery.length>0?v.gallery:[v.coverImage],[O,j]=I.useState(0),k=f[O]||v.coverImage;return u.jsxs("article",{id:v.id,className:`space-showcase ${S?"is-reversed":""}`,children:[u.jsxs("div",{className:"space-media",children:[u.jsxs("div",{className:"space-main-frame",children:[u.jsx("img",{src:k,alt:`${v.name} - Biblioteca Inca`,className:"space-main-img",onClick:()=>T(v,O)}),u.jsxs("div",{className:"space-frame-overlay",children:[u.jsx("span",{className:"space-num-pill font-display",children:v.number}),u.jsxs("button",{type:"button",className:"space-zoom-btn",onClick:()=>T(v,O),"aria-label":`Ampliar fotografía de ${v.name}`,children:[u.jsx(Kv,{size:16}),u.jsx("span",{children:"Ampliar"})]})]})]}),f.length>1&&u.jsx("div",{className:"space-thumbs","aria-label":`Galería de ${v.name}`,children:f.map((Y,Q)=>u.jsx("button",{type:"button",className:`space-thumb-btn ${Q===O?"is-active":""}`,onClick:()=>j(Q),"aria-label":`Ver imagen ${Q+1} de ${v.name}`,children:u.jsx("img",{src:Y,alt:`${v.name} vista ${Q+1}`})},Q))})]}),u.jsxs("div",{className:"space-info",children:[u.jsx("div",{className:"space-meta-row",children:u.jsx("span",{className:"space-tag",children:v.tag})}),u.jsx("h2",{className:"space-title",children:v.name}),u.jsx("p",{className:"space-subtitle",children:v.subtitle}),u.jsx("p",{className:"space-desc",children:v.description}),u.jsx("ul",{className:"space-highlights",children:v.highlights.map((Y,Q)=>u.jsxs("li",{className:"space-highlight-item",children:[u.jsx(Y0,{size:17,className:"highlight-icon"}),u.jsx("span",{children:Y})]},Q))}),u.jsxs("div",{className:"space-footer-row",children:[u.jsxs("div",{className:"space-schedule",children:[u.jsx(Yv,{size:15}),u.jsx("span",{children:v.schedule})]}),u.jsxs("a",{href:"#contacto",className:"btn btn-outline space-action-btn",children:[u.jsx(wv,{size:16}),u.jsx("span",{children:"Coordinar visita"})]})]})]})]})}function op(){const[v,S]=I.useState("todos"),[T,f]=I.useState(null),O=v==="todos"?fi:fi.filter(j=>j.id===v);return I.useEffect(()=>{if(!T)return;const j=k=>{k.key==="Escape"&&f(null),k.key==="ArrowRight"&&f(Y=>{if(!Y)return null;const Q=Y.space.gallery.length;return{...Y,index:(Y.index+1)%Q}}),k.key==="ArrowLeft"&&f(Y=>{if(!Y)return null;const Q=Y.space.gallery.length;return{...Y,index:(Y.index-1+Q)%Q}})};return window.addEventListener("keydown",j),()=>window.removeEventListener("keydown",j)},[T]),u.jsxs("div",{className:"spaces-page",children:[u.jsxs("section",{className:"spaces-hero",children:[u.jsxs("div",{className:"spaces-hero-bg",children:[u.jsx("img",{src:Za.portadaAmbientes||fi[0].coverImage,alt:"Espacios de la Biblioteca Inca en Cochabamba"}),u.jsx("div",{className:"spaces-hero-scrim"})]}),u.jsxs("div",{className:"container spaces-hero-content",children:[u.jsxs("a",{href:"#inicio",className:"spaces-back-link",children:[u.jsx(S0,{size:16}),u.jsx("span",{children:"Volver a la portada"})]}),u.jsxs("div",{className:"spaces-eyebrow",children:[u.jsx(Lv,{size:14}),u.jsx("span",{children:"Recorrido por la Casona · Zona El Frutillar, Cochabamba"})]}),u.jsx("h1",{className:"spaces-hero-title",children:"Nuestros Espacios Culturales"}),u.jsx("p",{className:"spaces-hero-desc",children:"Descubre los cinco ambientes que dan vida a la Biblioteca Inca: salones para el diálogo, arquitectura tradicional, jardines serenos, archivo patrimonial y librería abierta al público."})]})]}),u.jsx("section",{className:"spaces-filter-bar",children:u.jsxs("div",{className:"container spaces-filter-inner",children:[u.jsxs("button",{type:"button",className:`filter-pill ${v==="todos"?"is-active":""}`,onClick:()=>S("todos"),children:["Todos los espacios (",fi.length,")"]}),fi.map(j=>u.jsxs("button",{type:"button",className:`filter-pill ${v===j.id?"is-active":""}`,onClick:()=>S(j.id),children:[u.jsx("span",{className:"pill-num",children:j.number}),u.jsx("span",{children:j.name})]},j.id))]})}),u.jsx("section",{className:"spaces-list-section",children:u.jsx("div",{className:"container spaces-list-container",children:O.map((j,k)=>u.jsx(up,{space:j,reversed:k%2===1,onOpenLightbox:(Y,Q)=>f({space:Y,index:Q})},j.id))})}),u.jsx("section",{className:"spaces-cta-section",children:u.jsx("div",{className:"container",children:u.jsxs("div",{className:"spaces-cta-box",children:[u.jsxs("div",{className:"spaces-cta-text",children:[u.jsxs("div",{className:"spaces-location-tag",children:[u.jsx(Gs,{size:15}),u.jsx("span",{children:"Av. Segunda Circunvalación, casi calle Roma · El Frutillar"})]}),u.jsx("h2",{children:"¿Deseas visitar nuestros espacios o coordinar un evento cultural?"}),u.jsx("p",{children:"Recibimos a estudiantes, investigadores, colegios, colectivos culturales y lectores interesados en recorrer la biblioteca y su patrimonio."})]}),u.jsxs("div",{className:"spaces-cta-actions",children:[u.jsx("a",{href:"#contacto",className:"btn btn-primary",children:u.jsx("span",{children:"Contacto y Ubicación"})}),u.jsxs("a",{href:"#inicio",className:"btn btn-outline",children:[u.jsx(S0,{size:16}),u.jsx("span",{children:"Volver al inicio"})]})]})]})})}),T&&u.jsx("div",{className:"spaces-lightbox",role:"dialog","aria-modal":"true","aria-label":`Galería de ${T.space.name}`,onClick:()=>f(null),children:u.jsxs("div",{className:"lightbox-inner",onClick:j=>j.stopPropagation(),children:[u.jsx("button",{type:"button",className:"lightbox-close",onClick:()=>f(null),"aria-label":"Cerrar vista ampliada",children:u.jsx(dh,{size:22})}),u.jsx("img",{src:T.space.gallery[T.index],alt:`${T.space.name} foto ${T.index+1}`,className:"lightbox-img"}),u.jsxs("div",{className:"lightbox-caption",children:[u.jsxs("div",{children:[u.jsx("strong",{children:T.space.name}),u.jsxs("span",{children:[" · ",T.space.tag]})]}),u.jsxs("span",{className:"lightbox-count",children:[T.index+1," / ",T.space.gallery.length]})]}),T.space.gallery.length>1&&u.jsxs(u.Fragment,{children:[u.jsx("button",{type:"button",className:"lightbox-nav is-prev",onClick:()=>f(j=>({...j,index:(j.index-1+j.space.gallery.length)%j.space.gallery.length})),"aria-label":"Foto anterior",children:u.jsx(w0,{size:24})}),u.jsx("button",{type:"button",className:"lightbox-nav is-next",onClick:()=>f(j=>({...j,index:(j.index+1)%j.space.gallery.length})),"aria-label":"Foto siguiente",children:u.jsx(qs,{size:24})})]})]})}),u.jsx("style",{children:`
        .spaces-page {
          background: var(--bg-sand);
          min-height: 100vh;
        }

        /* Hero Banner */
        .spaces-hero {
          position: relative;
          min-height: 58vh;
          display: flex;
          align-items: flex-end;
          padding: 8.5rem 0 4rem 0;
          overflow: hidden;
          color: #ffffff;
          background: #1a1512;
        }
        .spaces-hero-bg {
          position: absolute;
          inset: 0;
          z-index: 1;
        }
        .spaces-hero-bg img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .spaces-hero-scrim {
          position: absolute;
          inset: 0;
          background:
            linear-gradient(180deg, rgba(16, 13, 10, 0.72) 0%, rgba(16, 13, 10, 0.45) 45%, rgba(16, 13, 10, 0.88) 100%);
        }
        .spaces-hero-content {
          position: relative;
          z-index: 5;
          max-width: 820px;
        }
        .spaces-back-link {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          color: rgba(255, 255, 255, 0.86);
          font-size: 0.88rem;
          font-weight: 600;
          padding: 0.45rem 1rem;
          border-radius: 9999px;
          border: 1px solid rgba(255, 255, 255, 0.28);
          background: rgba(255, 255, 255, 0.08);
          backdrop-filter: blur(6px);
          margin-bottom: 1.5rem;
          transition: all 0.25s ease;
        }
        .spaces-back-link:hover {
          background: #ffffff;
          color: #1c1917;
          border-color: #ffffff;
        }
        .spaces-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.78rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.12em;
          color: #fbbf24;
          margin-bottom: 0.85rem;
        }
        .spaces-hero-title {
          font-family: 'Oswald', var(--font-display), sans-serif;
          font-size: clamp(2.4rem, 5vw, 4.1rem);
          font-weight: 700;
          text-transform: uppercase;
          line-height: 1.02;
          color: #ffffff;
          margin-bottom: 1rem;
        }
        .spaces-hero-desc {
          font-size: 1.08rem;
          line-height: 1.68;
          color: rgba(255, 255, 255, 0.86);
          max-width: 660px;
        }

        /* Barra de filtros */
        .spaces-filter-bar {
          position: sticky;
          top: 76px;
          z-index: 40;
          background: rgba(252, 250, 247, 0.94);
          backdrop-filter: blur(8px);
          border-bottom: 1px solid var(--border-subtle);
          padding: 1rem 0;
        }
        .spaces-filter-inner {
          display: flex;
          flex-wrap: wrap;
          gap: 0.65rem;
          align-items: center;
        }
        .filter-pill {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          padding: 0.52rem 1.05rem;
          border-radius: 9999px;
          font-size: 0.86rem;
          font-weight: 600;
          color: var(--text-muted);
          background: #ffffff;
          border: 1px solid var(--border-subtle);
          transition: all 0.22s ease;
        }
        .filter-pill:hover {
          border-color: var(--primary-andina);
          color: var(--primary-andina);
        }
        .filter-pill.is-active {
          background: var(--primary-andina);
          border-color: var(--primary-andina);
          color: #ffffff;
          box-shadow: 0 4px 12px rgba(153, 59, 29, 0.22);
        }
        .pill-num {
          font-size: 0.72rem;
          opacity: 0.75;
          font-weight: 700;
        }

        /* Listado de espacios */
        .spaces-list-section {
          padding: 4.5rem 0;
        }
        .spaces-list-container {
          display: flex;
          flex-direction: column;
          gap: 5rem;
        }
        .space-showcase {
          display: grid;
          grid-template-columns: 1fr;
          gap: 2.5rem;
          align-items: center;
          background: #ffffff;
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-lg);
          padding: 1.5rem;
          box-shadow: var(--shadow-md);
        }
        @media (min-width: 1024px) {
          .space-showcase {
            grid-template-columns: 1.08fr 0.92fr;
            gap: 3.25rem;
            padding: 2.25rem;
          }
          .space-showcase.is-reversed .space-media {
            order: 2;
          }
          .space-showcase.is-reversed .space-info {
            order: 1;
          }
        }

        .space-media {
          display: flex;
          flex-direction: column;
          gap: 0.85rem;
        }
        .space-main-frame {
          position: relative;
          border-radius: var(--radius-md);
          overflow: hidden;
          aspect-ratio: 16 / 10;
          background: #1c1917;
        }
        .space-main-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          cursor: zoom-in;
          transition: transform 0.55s ease;
        }
        .space-main-frame:hover .space-main-img {
          transform: scale(1.03);
        }
        .space-frame-overlay {
          position: absolute;
          inset: 1rem 1rem auto 1rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
          pointer-events: none;
        }
        .space-num-pill {
          background: rgba(24, 20, 17, 0.82);
          backdrop-filter: blur(6px);
          color: #fbbf24;
          padding: 0.35rem 0.8rem;
          border-radius: 9999px;
          font-size: 0.85rem;
          font-weight: 700;
          border: 1px solid rgba(255, 255, 255, 0.16);
        }
        .space-zoom-btn {
          pointer-events: auto;
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          background: rgba(24, 20, 17, 0.82);
          backdrop-filter: blur(6px);
          color: #ffffff;
          padding: 0.42rem 0.85rem;
          border-radius: 9999px;
          font-size: 0.78rem;
          font-weight: 600;
          border: 1px solid rgba(255, 255, 255, 0.22);
          transition: background 0.2s ease;
        }
        .space-zoom-btn:hover {
          background: var(--primary-andina);
        }

        .space-thumbs {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 0.75rem;
        }
        .space-thumb-btn {
          border-radius: var(--radius-sm);
          overflow: hidden;
          aspect-ratio: 16 / 10;
          border: 2px solid transparent;
          opacity: 0.68;
          transition: all 0.22s ease;
          padding: 0;
        }
        .space-thumb-btn img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .space-thumb-btn:hover,
        .space-thumb-btn.is-active {
          opacity: 1;
          border-color: var(--primary-andina);
          transform: translateY(-2px);
        }

        /* Info del espacio */
        .space-meta-row {
          margin-bottom: 0.75rem;
        }
        .space-tag {
          display: inline-block;
          font-size: 0.76rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: var(--primary-andina);
          background: rgba(153, 59, 29, 0.08);
          padding: 0.32rem 0.85rem;
          border-radius: 9999px;
        }
        .space-title {
          font-size: clamp(1.8rem, 3vw, 2.4rem);
          color: #1c1917;
          margin-bottom: 0.5rem;
        }
        .space-subtitle {
          font-family: var(--font-serif);
          font-size: 1.08rem;
          font-weight: 600;
          color: var(--gold-inca);
          margin-bottom: 1rem;
        }
        .space-desc {
          font-size: 0.98rem;
          line-height: 1.72;
          color: var(--text-muted);
          margin-bottom: 1.4rem;
        }
        .space-highlights {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 0.65rem;
          margin-bottom: 1.75rem;
          padding-top: 1.1rem;
          border-top: 1px solid #f0ebe3;
        }
        .space-highlight-item {
          display: flex;
          align-items: flex-start;
          gap: 0.6rem;
          font-size: 0.92rem;
          color: var(--text-dark);
        }
        .highlight-icon {
          color: var(--primary-andina);
          flex-shrink: 0;
          margin-top: 0.2rem;
        }
        .space-footer-row {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
          padding-top: 1.15rem;
          border-top: 1px solid #f0ebe3;
        }
        .space-schedule {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          font-size: 0.84rem;
          color: var(--text-muted);
          font-weight: 500;
        }
        .space-action-btn {
          padding: 0.65rem 1.25rem;
          font-size: 0.86rem;
        }

        /* CTA Inferior */
        .spaces-cta-section {
          padding: 0 0 5.5rem 0;
        }
        .spaces-cta-box {
          background: linear-gradient(135deg, #271b16 0%, #3d2317 100%);
          color: #ffffff;
          border-radius: var(--radius-lg);
          padding: 2.75rem 2.25rem;
          display: flex;
          flex-direction: column;
          gap: 2rem;
          justify-content: space-between;
          box-shadow: var(--shadow-lg);
        }
        @media (min-width: 1024px) {
          .spaces-cta-box {
            flex-direction: row;
            align-items: center;
            padding: 3.25rem 3.5rem;
          }
        }
        .spaces-location-tag {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          font-size: 0.8rem;
          font-weight: 600;
          color: #fbbf24;
          margin-bottom: 0.65rem;
        }
        .spaces-cta-text h2 {
          color: #ffffff;
          font-size: clamp(1.5rem, 2.6vw, 2.05rem);
          margin-bottom: 0.65rem;
        }
        .spaces-cta-text p {
          color: rgba(255, 255, 255, 0.82);
          max-width: 600px;
        }
        .spaces-cta-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 0.9rem;
          flex-shrink: 0;
        }

        /* Lightbox */
        .spaces-lightbox {
          position: fixed;
          inset: 0;
          z-index: 200;
          background: rgba(12, 10, 8, 0.92);
          backdrop-filter: blur(6px);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 1.5rem;
        }
        .lightbox-inner {
          position: relative;
          max-width: 1040px;
          width: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1rem;
        }
        .lightbox-img {
          max-height: 78vh;
          width: auto;
          max-width: 100%;
          border-radius: var(--radius-md);
          object-fit: contain;
          box-shadow: 0 24px 60px rgba(0, 0, 0, 0.65);
        }
        .lightbox-caption {
          width: 100%;
          display: flex;
          justify-content: space-between;
          align-items: center;
          color: rgba(255, 255, 255, 0.9);
          font-size: 0.95rem;
        }
        .lightbox-count {
          color: #fbbf24;
          font-weight: 700;
        }
        .lightbox-close {
          position: absolute;
          top: -2.8rem;
          right: 0;
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.14);
          color: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .lightbox-close:hover {
          background: var(--primary-andina);
        }
        .lightbox-nav {
          position: absolute;
          top: 46%;
          transform: translateY(-50%);
          width: 46px;
          height: 46px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.14);
          color: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .lightbox-nav:hover {
          background: var(--primary-andina);
        }
        .lightbox-nav.is-prev { left: 0.75rem; }
        .lightbox-nav.is-next { right: 0.75rem; }
      `})]})}function j0(){const v=window.location.hash||"";return v==="#/espacios"||v.startsWith("#/espacios/")?"espacios":"home"}function sp(){const[v,S]=I.useState(()=>j0());return I.useEffect(()=>{const T=()=>{const f=j0();if(S(f),f==="espacios"){window.scrollTo({top:0,behavior:"auto"});return}const O=window.location.hash;if(!O||O==="#"||O==="#inicio"){window.scrollTo({top:0,behavior:"smooth"});return}const j=O.replace("#","");requestAnimationFrame(()=>{const k=document.getElementById(j);k&&k.scrollIntoView({behavior:"smooth"})})};return window.addEventListener("hashchange",T),()=>window.removeEventListener("hashchange",T)},[]),u.jsxs("div",{className:"app-container",children:[u.jsx(Pv,{currentPage:v}),v==="espacios"?u.jsx("main",{children:u.jsx(op,{})}):u.jsxs("main",{children:[u.jsx(Wb,{}),u.jsx(Ib,{}),u.jsx(Pb,{}),u.jsx(ep,{}),u.jsx(ap,{}),u.jsx(tp,{}),u.jsx(lp,{}),u.jsx(np,{}),u.jsx(ip,{})]}),u.jsx(cp,{})]})}xv.createRoot(document.getElementById("root")).render(u.jsx(I.StrictMode,{children:u.jsx(sp,{})}));
